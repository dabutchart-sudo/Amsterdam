(()=>{var Rb=Object.defineProperty;var ys=(n,t)=>{for(var e in t)Rb(n,e,{get:t[e],enumerable:!0})};var uf={};ys(uf,{add:()=>Av,all:()=>Ea,at:()=>D0,boxes:()=>nc,draw:()=>N0,drawMap:()=>F0,has:()=>Eo,index:()=>hf,init:()=>lf,label:()=>I0,labelled:()=>P0,remove:()=>Ev,rename:()=>L0,reset:()=>NT,thing:()=>U0,toggle:()=>Ca});var nx=0,Up=1,ix=2;var Hl=1,sx=2,xa=3,Nr=0,qn=1,oi=2,Mo=0,va=1,Fp=2,kp=3,Op=4,rx=5;var wo=100,ox=101,ax=102,lx=103,cx=104,hx=200,ux=201,fx=202,dx=203,Bp=204,zp=205,px=206,mx=207,gx=208,xx=209,vx=210,yx=211,_x=212,bx=213,Mx=214,Ph=0,Ih=1,Lh=2,oa=3,Nh=4,Dh=5,Uh=6,Fh=7,Gp=0,wx=1,Sx=2,Es=0,Vp=1,Hp=2,Wp=3,qp=4,Xp=5,Yp=6,$p=7;var Zp=300,tr=301,Dr=302,Wl=303,ql=304,kh=1e3,Ms=1001,Oh=1002,$e=1003,du=1004;var Kp=1005;var Rn=1006,Tx=1007;var So=1008;var Ri=1009,Jp=1010,jp=1011,ya=1012,pu=1013,as=1014,Hi=1015,ls=1016,mu=1017,gu=1018,To=1020,Qp=35902,t0=35899,e0=1021,n0=1022,cs=1023,Ss=1026,Cs=1027,_a=1028,xu=1029,Rs=1030,vu=1031;var yu=1033,Xl=33776,Yl=33777,$l=33778,Zl=33779,_u=35840,bu=35841,Mu=35842,wu=35843,Su=36196,Tu=37492,Au=37496,Eu=37488,Cu=37489,Kl=37490,Ru=37491,Pu=37808,Iu=37809,Lu=37810,Nu=37811,Du=37812,Uu=37813,Fu=37814,ku=37815,Ou=37816,Bu=37817,zu=37818,Gu=37819,Vu=37820,Hu=37821,Wu=36492,qu=36494,Xu=36495,Yu=36283,$u=36284,Jl=36285,Zu=36286;var yl=2300,Bh=2301,Ch=2302,Tp=2303,Ap=2400,Ep=2401,Cp=2402;var Ax=3200;var i0=0,Ex=1,er="",Ai="srgb",go="srgb-linear",_l="linear",ze="srgb";var Rh=7680;var Cx=519,Rx=512,Px=513,Ix=514,s0=515,Lx=516,Nx=517,r0=518,o0=519,Dx=35044,a0=35048;var l0="300 es",zi=2e3,bl=2001;function Pb(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var Ib={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Ib.Float16Array=Float16Array);function Lb(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ml(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Ux(){let n=Ml("canvas");return n.style.display="block",n}var Ag={},aa=null;function c0(...n){let t="THREE."+n.shift();aa?aa("log",t,...n):console.log(t,...n)}function Fx(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ne(...n){n=Fx(n);let t="THREE."+n.shift();if(aa)aa("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function te(...n){n=Fx(n);let t="THREE."+n.shift();if(aa)aa("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function ws(...n){let t=n.join(" ");t in Ag||(Ag[t]=!0,ne(...n))}function kx(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Ox={[Ph]:Ph,[Lh]:Uh,[Nh]:Nh,[oa]:Dh,[Ih]:Ih,[Uh]:Lh,[Fh]:Fh,[Dh]:oa},Ts=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},ni=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Qd=Math.PI/180,zh=180/Math.PI;function ba(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ni[n&255]+ni[n>>8&255]+ni[n>>16&255]+ni[n>>24&255]+"-"+ni[t&255]+ni[t>>8&255]+"-"+ni[t>>16&15|64]+ni[t>>24&255]+"-"+ni[e&63|128]+ni[e>>8&255]+"-"+ni[e>>16&255]+ni[e>>24&255]+ni[i&255]+ni[i>>8&255]+ni[i>>16&255]+ni[i>>24&255]).toLowerCase()}function ye(n,t,e){return Math.max(t,Math.min(e,n))}function Nb(n,t){return(n%t+t)%t}function tp(n,t,e){return(1-e)*n+e*t}function Ku(n){return Math.pow(2,Math.floor(Math.log2(n)))}function h0(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Db(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=h0(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Ub(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=h0(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var ct=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ye(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ye(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ln=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],u=r[o+0],d=r[o+1],p=r[o+2],v=r[o+3];if(f!==v||l!==u||c!==d||h!==p){let x=l*u+c*d+h*p+f*v;x<0&&(u=-u,d=-d,p=-p,v=-v,x=-x);let m=1-a;if(x<.9995){let b=Math.acos(x),A=Math.sin(b);m=Math.sin(m*b)/A,a=Math.sin(a*b)/A,l=l*m+u*a,c=c*m+d*a,h=h*m+p*a,f=f*m+v*a}else{l=l*m+u*a,c=c*m+d*a,h=h*m+p*a,f=f*m+v*a;let b=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=b,c*=b,h*=b,f*=b}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[o],u=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+h*f+l*d-c*u,t[e+1]=l*p+h*u+c*f-a*d,t[e+2]=c*p+h*d+a*u-l*f,t[e+3]=h*p-a*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),f=a(r/2),u=l(i/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"YZX":this._x=u*h*f+c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f-u*d*p;break;case"XZY":this._x=u*h*f-c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f+u*d*p;break;default:ne("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=i+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>f){let d=2*Math.sqrt(1+i-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-i-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ye(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Eg.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Eg.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+l*c+o*f-a*h,this.y=i+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this.z=ye(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this.z=ye(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ye(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ep.copy(this).projectOnVector(t),this.sub(ep)}reflect(t){return this.sub(ep.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ye(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ep=new k,Eg=new ln,oe=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],d=i[5],p=i[8],v=s[0],x=s[3],m=s[6],b=s[1],A=s[4],S=s[7],T=s[2],_=s[5],g=s[8];return r[0]=o*v+a*b+l*T,r[3]=o*x+a*A+l*_,r[6]=o*m+a*S+l*g,r[1]=c*v+h*b+f*T,r[4]=c*x+h*A+f*_,r[7]=c*m+h*S+f*g,r[2]=u*v+d*b+p*T,r[5]=u*x+d*A+p*_,r[8]=u*m+d*S+p*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*r,d=c*r-o*l,p=e*f+i*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=f*v,t[1]=(s*c-h*i)*v,t[2]=(a*i-s*o)*v,t[3]=u*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=d*v,t[7]=(i*l-c*e)*v,t[8]=(o*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return ws("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(np.makeScale(t,e)),this}rotate(t){return ws("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(np.makeRotation(-t)),this}translate(t,e){return ws("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(np.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},np=new oe,Cg=new oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Rg=new oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Fb(){let n={enabled:!0,workingColorSpace:go,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ze&&(s.r=Zs(s.r),s.g=Zs(s.g),s.b=Zs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ze&&(s.r=ra(s.r),s.g=ra(s.g),s.b=ra(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===er?_l:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[go]:{primaries:t,whitePoint:i,transfer:_l,toXYZ:Cg,fromXYZ:Rg,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ai},outputColorSpaceConfig:{drawingBufferColorSpace:Ai}},[Ai]:{primaries:t,whitePoint:i,transfer:ze,toXYZ:Cg,fromXYZ:Rg,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ai}}}),n}var Ae=Fb();function Zs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ra(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Xo,Gh=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Xo===void 0&&(Xo=Ml("canvas")),Xo.width=t.width,Xo.height=t.height;let s=Xo.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Xo}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ml("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Zs(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Zs(e[i]/255)*255):e[i]=Zs(e[i]);return{data:e,width:t.width,height:t.height}}else return ne("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},kb=0,la=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:kb++}),this.uuid=ba(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ip(s[o].image)):r.push(ip(s[o]))}else r=ip(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function ip(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Gh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ne("Texture: Unable to serialize Texture."),{})}var Ob=0,sp=new k,di=class n extends Ts{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Ms,s=Ms,r=Rn,o=So,a=cs,l=Ri,c=n.DEFAULT_ANISOTROPY,h=er){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ob++}),this.uuid=ba(),this.name="",this.source=new la(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new oe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(sp).x}get height(){return this.source.getSize(sp).y}get depth(){return this.source.getSize(sp).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){ne(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ne(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Zp)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case kh:t.x=t.x-Math.floor(t.x);break;case Ms:t.x=t.x<0?0:1;break;case Oh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case kh:t.y=t.y-Math.floor(t.y);break;case Ms:t.y=t.y<0?0:1;break;case Oh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};di.DEFAULT_IMAGE=null;di.DEFAULT_MAPPING=Zp;di.DEFAULT_ANISOTROPY=1;var nn=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ye(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],p=l[9],v=l[2],x=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-v)<.01&&Math.abs(p-x)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+v)<.1&&Math.abs(p+x)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(c+1)/2,S=(d+1)/2,T=(m+1)/2,_=(h+u)/4,g=(f+v)/4,y=(p+x)/4;return A>S&&A>T?A<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(A),s=_/i,r=g/i):S>T?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=_/s,r=y/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=g/r,s=y/r),this.set(i,s,r,e),this}let b=Math.sqrt((x-p)*(x-p)+(f-v)*(f-v)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(x-p)/b,this.y=(f-v)/b,this.z=(u-h)/b,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this.z=ye(this.z,t.z,e.z),this.w=ye(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this.z=ye(this.z,t,e),this.w=ye(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ye(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Vh=class extends Ts{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new nn(0,0,t,e),this.scissorTest=!1,this.viewport=new nn(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new di({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Rn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new la(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ri=class extends Vh{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},wl=class extends di{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=Ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Hh=class extends di{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=Ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Bt=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,o,a,l,c,h,f,u,d,p,v,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,f,u,d,p,v,x)}set(t,e,i,s,r,o,a,l,c,h,f,u,d,p,v,x){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=u,m[3]=d,m[7]=p,m[11]=v,m[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Yo.setFromMatrixColumn(t,0).length(),r=1/Yo.setFromMatrixColumn(t,1).length(),o=1/Yo.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,d=o*f,p=a*h,v=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+p*c,e[5]=u-v*c,e[9]=-a*l,e[2]=v-u*c,e[6]=p+d*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,p=c*h,v=c*f;e[0]=u+v*a,e[4]=p*a-d,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-p,e[6]=v+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,p=c*h,v=c*f;e[0]=u-v*a,e[4]=-o*f,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*h,e[9]=v-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,d=o*f,p=a*h,v=a*f;e[0]=l*h,e[4]=p*c-d,e[8]=u*c+v,e[1]=l*f,e[5]=v*c+u,e[9]=d*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,d=o*c,p=a*l,v=a*c;e[0]=l*h,e[4]=v-u*f,e[8]=p*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*f+p,e[10]=u-v*f}else if(t.order==="XZY"){let u=o*l,d=o*c,p=a*l,v=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+v,e[5]=o*h,e[9]=d*f-p,e[2]=p*f-d,e[6]=a*h,e[10]=v*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Bb,t,zb)}lookAt(t,e,i){let s=this.elements;return Si.subVectors(t,e),Si.lengthSq()===0&&(Si.z=1),Si.normalize(),wr.crossVectors(i,Si),wr.lengthSq()===0&&(Math.abs(i.z)===1?Si.x+=1e-4:Si.z+=1e-4,Si.normalize(),wr.crossVectors(i,Si)),wr.normalize(),eh.crossVectors(Si,wr),s[0]=wr.x,s[4]=eh.x,s[8]=Si.x,s[1]=wr.y,s[5]=eh.y,s[9]=Si.y,s[2]=wr.z,s[6]=eh.z,s[10]=Si.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],d=i[13],p=i[2],v=i[6],x=i[10],m=i[14],b=i[3],A=i[7],S=i[11],T=i[15],_=s[0],g=s[4],y=s[8],M=s[12],w=s[1],E=s[5],P=s[9],I=s[13],U=s[2],D=s[6],W=s[10],F=s[14],z=s[3],G=s[7],$=s[11],nt=s[15];return r[0]=o*_+a*w+l*U+c*z,r[4]=o*g+a*E+l*D+c*G,r[8]=o*y+a*P+l*W+c*$,r[12]=o*M+a*I+l*F+c*nt,r[1]=h*_+f*w+u*U+d*z,r[5]=h*g+f*E+u*D+d*G,r[9]=h*y+f*P+u*W+d*$,r[13]=h*M+f*I+u*F+d*nt,r[2]=p*_+v*w+x*U+m*z,r[6]=p*g+v*E+x*D+m*G,r[10]=p*y+v*P+x*W+m*$,r[14]=p*M+v*I+x*F+m*nt,r[3]=b*_+A*w+S*U+T*z,r[7]=b*g+A*E+S*D+T*G,r[11]=b*y+A*P+S*W+T*$,r[15]=b*M+A*I+S*F+T*nt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],p=t[3],v=t[7],x=t[11],m=t[15],b=l*d-c*u,A=a*d-c*f,S=a*u-l*f,T=o*d-c*h,_=o*u-l*h,g=o*f-a*h;return e*(v*b-x*A+m*S)-i*(p*b-x*T+m*_)+s*(p*A-v*T+m*g)-r*(p*S-v*_+x*g)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],p=t[12],v=t[13],x=t[14],m=t[15],b=e*a-i*o,A=e*l-s*o,S=e*c-r*o,T=i*l-s*a,_=i*c-r*a,g=s*c-r*l,y=h*v-f*p,M=h*x-u*p,w=h*m-d*p,E=f*x-u*v,P=f*m-d*v,I=u*m-d*x,U=b*I-A*P+S*E+T*w-_*M+g*y;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/U;return t[0]=(a*I-l*P+c*E)*D,t[1]=(s*P-i*I-r*E)*D,t[2]=(v*g-x*_+m*T)*D,t[3]=(u*_-f*g-d*T)*D,t[4]=(l*w-o*I-c*M)*D,t[5]=(e*I-s*w+r*M)*D,t[6]=(x*S-p*g-m*A)*D,t[7]=(h*g-u*S+d*A)*D,t[8]=(o*P-a*w+c*y)*D,t[9]=(i*w-e*P-r*y)*D,t[10]=(p*_-v*S+m*b)*D,t[11]=(f*S-h*_-d*b)*D,t[12]=(a*M-o*E-l*y)*D,t[13]=(e*E-i*M+s*y)*D,t[14]=(v*A-p*T-x*b)*D,t[15]=(h*T-f*A+u*b)*D,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,u=r*c,d=r*h,p=r*f,v=o*h,x=o*f,m=a*f,b=l*c,A=l*h,S=l*f,T=i.x,_=i.y,g=i.z;return s[0]=(1-(v+m))*T,s[1]=(d+S)*T,s[2]=(p-A)*T,s[3]=0,s[4]=(d-S)*_,s[5]=(1-(u+m))*_,s[6]=(x+b)*_,s[7]=0,s[8]=(p+A)*g,s[9]=(x-b)*g,s[10]=(1-(u+v))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=Yo.set(s[0],s[1],s[2]).length(),a=Yo.set(s[4],s[5],s[6]).length(),l=Yo.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ns.copy(this);let c=1/o,h=1/a,f=1/l;return ns.elements[0]*=c,ns.elements[1]*=c,ns.elements[2]*=c,ns.elements[4]*=h,ns.elements[5]*=h,ns.elements[6]*=h,ns.elements[8]*=f,ns.elements[9]*=f,ns.elements[10]*=f,e.setFromRotationMatrix(ns),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=zi,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s),p,v;if(l)p=r/(o-r),v=o*r/(o-r);else if(a===zi)p=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===bl)p=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=zi,l=!1){let c=this.elements,h=2/(e-t),f=2/(i-s),u=-(e+t)/(e-t),d=-(i+s)/(i-s),p,v;if(l)p=1/(o-r),v=o/(o-r);else if(a===zi)p=-2/(o-r),v=-(o+r)/(o-r);else if(a===bl)p=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Yo=new k,ns=new Bt,Bb=new k(0,0,0),zb=new k(1,1,1),wr=new k,eh=new k,Si=new k,Pg=new Bt,Ig=new ln,Wn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ye(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ye(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:ne("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Pg.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Pg,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ig.setFromEuler(this),this.setFromQuaternion(Ig,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Wn.DEFAULT_ORDER="XYZ";var Sl=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Gb=0,Lg=new k,$o=new ln,Ws=new Bt,nh=new k,fl=new k,Vb=new k,Hb=new ln,Ng=new k(1,0,0),Dg=new k(0,1,0),Ug=new k(0,0,1),Fg={type:"added"},Wb={type:"removed"},Zo={type:"childadded",child:null},rp={type:"childremoved",child:null},op=!0,ap=!0,As=class n extends Ts{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gb++}),this.uuid=ba(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new k,e=new Wn,i=new ln,s=new k(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Bt},normalMatrix:{value:new oe}}),this.matrix=new Bt,this.matrixWorld=new Bt,this.matrixAutoUpdate=op,this.matrixWorldAutoUpdate=ap,this.matrixWorldNeedsUpdate=!1,this.layers=new Sl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return $o.setFromAxisAngle(t,e),this.quaternion.multiply($o),this}rotateOnWorldAxis(t,e){return $o.setFromAxisAngle(t,e),this.quaternion.premultiply($o),this}rotateX(t){return this.rotateOnAxis(Ng,t)}rotateY(t){return this.rotateOnAxis(Dg,t)}rotateZ(t){return this.rotateOnAxis(Ug,t)}translateOnAxis(t,e){return Lg.copy(t).applyQuaternion(this.quaternion),this.position.add(Lg.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ng,t)}translateY(t){return this.translateOnAxis(Dg,t)}translateZ(t){return this.translateOnAxis(Ug,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ws.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?nh.copy(t):nh.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),fl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ws.lookAt(fl,nh,this.up):Ws.lookAt(nh,fl,this.up),this.quaternion.setFromRotationMatrix(Ws),s&&(Ws.extractRotation(s.matrixWorld),$o.setFromRotationMatrix(Ws),this.quaternion.premultiply($o.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(te("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Fg),Zo.child=t,this.dispatchEvent(Zo),Zo.child=null):te("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Wb),rp.child=t,this.dispatchEvent(rp),rp.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ws.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ws.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ws),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Fg),Zo.child=t,this.dispatchEvent(Zo),Zo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fl,t,Vb),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fl,Hb,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ws('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),op}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ws('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),op=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ws('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ap}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ws('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ap=t}};As.DEFAULT_UP=new k(0,1,0);var po=class extends As{constructor(){super(),this.isGroup=!0,this.type="Group"}},qb={type:"move"},ca=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new po,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new po,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new po,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let x=e.getJointPose(v,i),m=this._getHandJoint(c,v);x!==null&&(m.matrix.fromArray(x.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=x.radius),m.visible=x!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&u>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(qb)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new po;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Bx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},is={h:0,s:0,l:0},lo={h:0,s:0,l:0};function lp(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Le=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ai){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ae.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Ae.workingColorSpace){return this.r=t,this.g=e,this.b=i,Ae.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Ae.workingColorSpace){if(t=Nb(t,1),e=ye(e,0,1),i=ye(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=lp(o,r,t+1/3),this.g=lp(o,r,t),this.b=lp(o,r,t-1/3)}return Ae.colorSpaceToWorking(this,s),this}setStyle(t,e=Ai){function i(r){r!==void 0&&parseFloat(r)<1&&ne("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ne("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ne("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ai){let i=Bx[t.toLowerCase()];return i!==void 0?this.setHex(i,e):ne("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Zs(t.r),this.g=Zs(t.g),this.b=Zs(t.b),this}copyLinearToSRGB(t){return this.r=ra(t.r),this.g=ra(t.g),this.b=ra(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ai){return Ae.workingToColorSpace(ii.copy(this),t),Math.round(ye(ii.r*255,0,255))*65536+Math.round(ye(ii.g*255,0,255))*256+Math.round(ye(ii.b*255,0,255))}getHexString(t=Ai){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ae.workingColorSpace){Ae.workingToColorSpace(ii.copy(this),e);let i=ii.r,s=ii.g,r=ii.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ae.workingColorSpace){return Ae.workingToColorSpace(ii.copy(this),e),t.r=ii.r,t.g=ii.g,t.b=ii.b,t}getStyle(t=Ai){Ae.workingToColorSpace(ii.copy(this),t);let e=ii.r,i=ii.g,s=ii.b;return t!==Ai?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(is),this.setHSL(is.h+t,is.s+e,is.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(is),t.getHSL(lo),is.s===0&&(is.h=lo.h),lo.s===0&&(lo.h=is.h);let i=tp(is.h,lo.h,e),s=tp(is.s,lo.s,e),r=tp(is.l,lo.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ii=new Le;Le.NAMES=Bx;var ha=class extends As{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wn,this.environmentIntensity=1,this.environmentRotation=new Wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ss=new k,qs=new k,cp=new k,Xs=new k,Ko=new k,Jo=new k,kg=new k,hp=new k,up=new k,fp=new k,dp=new nn,pp=new nn,mp=new nn,Tl=class n{constructor(t=new k,e=new k,i=new k){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),ss.subVectors(t,e),s.cross(ss);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){ss.subVectors(s,e),qs.subVectors(i,e),cp.subVectors(t,e);let o=ss.dot(ss),a=ss.dot(qs),l=ss.dot(cp),c=qs.dot(qs),h=qs.dot(cp),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-a*h)*u,p=(o*h-a*l)*u;return r.set(1-d-p,p,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Xs)===null?!1:Xs.x>=0&&Xs.y>=0&&Xs.x+Xs.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Xs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Xs.x),l.addScaledVector(o,Xs.y),l.addScaledVector(a,Xs.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return dp.setScalar(0),pp.setScalar(0),mp.setScalar(0),dp.fromBufferAttribute(t,e),pp.fromBufferAttribute(t,i),mp.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(dp,r.x),o.addScaledVector(pp,r.y),o.addScaledVector(mp,r.z),o}static isFrontFacing(t,e,i,s){return ss.subVectors(i,e),qs.subVectors(t,e),ss.cross(qs).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ss.subVectors(this.c,this.b),qs.subVectors(this.a,this.b),ss.cross(qs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Ko.subVectors(s,i),Jo.subVectors(r,i),hp.subVectors(t,i);let l=Ko.dot(hp),c=Jo.dot(hp);if(l<=0&&c<=0)return e.copy(i);up.subVectors(t,s);let h=Ko.dot(up),f=Jo.dot(up);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(i).addScaledVector(Ko,o);fp.subVectors(t,r);let d=Ko.dot(fp),p=Jo.dot(fp);if(p>=0&&d<=p)return e.copy(r);let v=d*c-l*p;if(v<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(i).addScaledVector(Jo,a);let x=h*p-d*f;if(x<=0&&f-h>=0&&d-p>=0)return kg.subVectors(r,s),a=(f-h)/(f-h+(d-p)),e.copy(s).addScaledVector(kg,a);let m=1/(x+v+u);return o=v*m,a=u*m,e.copy(i).addScaledVector(Ko,o).addScaledVector(Jo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},pi=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(rs.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(rs.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=rs.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,rs):rs.fromBufferAttribute(r,o),rs.applyMatrix4(t.matrixWorld),this.expandByPoint(rs);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ih.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ih.copy(i.boundingBox)),ih.applyMatrix4(t.matrixWorld),this.union(ih)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,rs),rs.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(dl),sh.subVectors(this.max,dl),jo.subVectors(t.a,dl),Qo.subVectors(t.b,dl),ta.subVectors(t.c,dl),!gp(Xb,jo,Qo,ta,sh)))return!1;Sr.subVectors(Qo,jo),Tr.subVectors(ta,Qo),co.subVectors(jo,ta);let e=[0,-Sr.z,Sr.y,0,-Tr.z,Tr.y,0,-co.z,co.y,Sr.z,0,-Sr.x,Tr.z,0,-Tr.x,co.z,0,-co.x,-Sr.y,Sr.x,0,-Tr.y,Tr.x,0,-co.y,co.x,0];return gp(e,jo,Qo,ta,sh)?(rh.crossVectors(Sr,Tr),e=[rh.x,rh.y,rh.z],gp(e,jo,Qo,ta,sh)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,rs).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(rs).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ys[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ys[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ys[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ys[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ys[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ys[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ys[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ys[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ys),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ys=[new k,new k,new k,new k,new k,new k,new k,new k],rs=new k,ih=new pi,jo=new k,Qo=new k,ta=new k,Sr=new k,Tr=new k,co=new k,dl=new k,sh=new k,rh=new k,ho=new k,Xb=[1,0,0,0,1,0,0,0,1];function gp(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){ho.fromArray(n,r);let a=s.x*Math.abs(ho.x)+s.y*Math.abs(ho.y)+s.z*Math.abs(ho.z),l=t.dot(ho),c=e.dot(ho),h=i.dot(ho);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var wn=new k,oh=new ct,Yb=0,Hn=class extends Ts{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Yb++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Dx,this.updateRanges=[],this.gpuType=Hi,this.version=0,this._normalizationScale=t!==void 0?h0(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)oh.fromBufferAttribute(this,e),oh.applyMatrix3(t),this.setXY(e,oh.x,oh.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)wn.fromBufferAttribute(this,e),wn.applyMatrix3(t),this.setXYZ(e,wn.x,wn.y,wn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)wn.fromBufferAttribute(this,e),wn.applyMatrix4(t),this.setXYZ(e,wn.x,wn.y,wn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)wn.fromBufferAttribute(this,e),wn.applyNormalMatrix(t),this.setXYZ(e,wn.x,wn.y,wn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)wn.fromBufferAttribute(this,e),wn.transformDirection(t),this.setXYZ(e,wn.x,wn.y,wn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Db(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ub(t,this.array)}};var Al=class extends Hn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var El=class extends Hn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Ot=class extends Hn{constructor(t,e,i){super(new Float32Array(t),e,i)}},$b=new pi,pl=new k,xp=new k,Er=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):$b.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;pl.subVectors(t,this.center);let e=pl.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(pl,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(xp.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(pl.copy(t.center).add(xp)),this.expandByPoint(pl.copy(t.center).sub(xp))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Zb=0,Bi=new Bt,vp=new As,ea=new k,Ti=new pi,ml=new pi,_s=new k,ah=new k,lh=new k,we=class n extends Ts{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zb++}),this.uuid=ba(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Pb(t)?El:Al)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new oe().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Bi.makeRotationFromQuaternion(t),this.applyMatrix4(Bi),this}rotateX(t){return Bi.makeRotationX(t),this.applyMatrix4(Bi),this}rotateY(t){return Bi.makeRotationY(t),this.applyMatrix4(Bi),this}rotateZ(t){return Bi.makeRotationZ(t),this.applyMatrix4(Bi),this}translate(t,e,i){return Bi.makeTranslation(t,e,i),this.applyMatrix4(Bi),this}scale(t,e,i){return Bi.makeScale(t,e,i),this.applyMatrix4(Bi),this}lookAt(t){return vp.lookAt(t),vp.updateMatrix(),this.applyMatrix4(vp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ea).negate(),this.translate(ea.x,ea.y,ea.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ot(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ne("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){te("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Ti.setFromBufferAttribute(r),this.morphTargetsRelative?(ah.addVectors(this.boundingBox.min,Ti.min),lh.addVectors(this.boundingBox.max,Ti.max),this.boundingBox.expandByPoint(ah),this.boundingBox.expandByPoint(lh)):(this.boundingBox.expandByPoint(Ti.min),this.boundingBox.expandByPoint(Ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&te('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Er);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){te("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let i=this.boundingSphere.center;if(Ti.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ml.setFromBufferAttribute(a),this.morphTargetsRelative?(ah.addVectors(Ti.min,ml.min),lh.addVectors(Ti.max,ml.max),Ti.expandByPoint(ah),Ti.expandByPoint(lh)):(Ti.expandByPoint(ml.min),Ti.expandByPoint(ml.max))}Ti.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)_s.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(_s));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)_s.fromBufferAttribute(a,c),l&&(ea.fromBufferAttribute(t,c),_s.add(ea)),s=Math.max(s,i.distanceToSquared(_s))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&te('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){te("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Hn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let M=0;M<i.count;M++)a[M]=new k,l[M]=new k;let h=new k,f=new k,u=new k,d=new ct,p=new ct,v=new ct,x=new k,m=new k;function b(M,w,E){c[M]=c[w]=c[E]=1,h.fromBufferAttribute(i,M),f.fromBufferAttribute(i,w),u.fromBufferAttribute(i,E),d.fromBufferAttribute(r,M),p.fromBufferAttribute(r,w),v.fromBufferAttribute(r,E),f.sub(h),u.sub(h),p.sub(d),v.sub(d);let P=1/(p.x*v.y-v.x*p.y);isFinite(P)&&(x.copy(f).multiplyScalar(v.y).addScaledVector(u,-p.y).multiplyScalar(P),m.copy(u).multiplyScalar(p.x).addScaledVector(f,-v.x).multiplyScalar(P),a[M].add(x),a[w].add(x),a[E].add(x),l[M].add(m),l[w].add(m),l[E].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let M=0,w=A.length;M<w;++M){let E=A[M],P=E.start,I=E.count;for(let U=P,D=Math.min(t.count,P+I);U<D;U+=3)b(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let S=new k,T=new k,_=new k,g=new k;function y(M){_.fromBufferAttribute(s,M),g.copy(_);let w=a[M];S.copy(w),S.sub(_.multiplyScalar(_.dot(w))).normalize(),S.lengthSq()===0&&(Math.abs(g.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(g,S).normalize()),T.crossVectors(g,w);let P=T.dot(l[M])<0?-1:1;o.setXYZW(M,S.x,S.y,S.z,P)}for(let M=0,w=i.count;M<w;++M)c[M]&&y(M);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Hn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new k,r=new k,o=new k,a=new k,l=new k,c=new k,h=new k,f=new k;if(t)for(let u=0,d=t.count;u<d;u+=3){let p=t.getX(u+0),v=t.getX(u+1),x=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,x),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,x),a.add(h),l.add(h),c.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(x,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)_s.fromBufferAttribute(t,e),_s.normalize(),t.setXYZ(e,_s.x,_s.y,_s.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),d=0,p=0;for(let v=0,x=l.length;v<x;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*h;for(let m=0;m<h;m++)u[p++]=c[d++]}return new Hn(u,h,f)}if(this.index===null)return ne("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var yp=new k,Kb=new k,Jb=new oe,os=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=yp.subVectors(i,e).cross(Kb.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(yp),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Jb.getNormalMatrix(t),s=this.coplanarPoint(yp).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},jb=0,xo=class extends Ts{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jb++}),this.uuid=ba(),this.name="",this.type="Material",this.blending=va,this.side=Nr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bp,this.blendDst=zp,this.blendEquation=wo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Le(0,0,0),this.blendAlpha=0,this.depthFunc=oa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cx,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Rh,this.stencilZFail=Rh,this.stencilZPass=Rh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){ne(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ne(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Le().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new os().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ct().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ct().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var $s=new k,_p=new k,ch=new k,hh=new k,Wh=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,$s)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=$s.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):($s.copy(this.origin).addScaledVector(this.direction,e),$s.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){_p.copy(t).add(e).multiplyScalar(.5),ch.copy(e).sub(t).normalize(),hh.copy(this.origin).sub(_p);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ch),a=hh.dot(this.direction),l=-hh.dot(ch),c=hh.lengthSq(),h=Math.abs(1-o*o),f,u,d,p;if(h>0)if(f=o*l-a,u=o*a-l,p=r*h,f>=0)if(u>=-p)if(u<=p){let v=1/h;f*=v,u*=v,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u<=-p?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=p?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(_p).addScaledVector(ch,u),d}intersectSphere(t,e){if(t.radius<0)return null;$s.subVectors(t.center,this.origin);let i=$s.dot(this.direction),s=$s.dot($s)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,$s)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=t.x-o.x,u=t.y-o.y,d=t.z-o.z,p=e.x-o.x,v=e.y-o.y,x=e.z-o.z,m=i.x-o.x,b=i.y-o.y,A=i.z-o.z,S=Math.abs(l),T=Math.abs(c),_=Math.abs(h),g,y,M,w,E,P,I,U,D,W,F,z;if(S>=T&&S>=_?(M=l,P=f,D=p,z=m,l>=0?(g=c,y=h,w=u,E=d,I=v,U=x,W=b,F=A):(g=h,y=c,w=d,E=u,I=x,U=v,W=A,F=b)):T>=_?(M=c,P=u,D=v,z=b,c>=0?(g=h,y=l,w=d,E=f,I=x,U=p,W=A,F=m):(g=l,y=h,w=f,E=d,I=p,U=x,W=m,F=A)):(M=h,P=d,D=x,z=A,h>=0?(g=l,y=c,w=f,E=u,I=p,U=v,W=m,F=b):(g=c,y=l,w=u,E=f,I=v,U=p,W=b,F=m)),M===0)return null;let G=g/M,$=y/M,nt=1/M,ut=w-G*P,Pt=E-$*P,J=I-G*D,vt=U-$*D,It=W-G*z,Wt=F-$*z,wt=It*vt-Wt*J,$t=ut*Wt-Pt*It,qe=J*Pt-vt*ut;if(s){if(wt<0||$t<0||qe<0)return null}else if((wt<0||$t<0||qe<0)&&(wt>0||$t>0||qe>0))return null;let jt=wt+$t+qe;if(jt===0)return null;let ve=nt*(wt*P+$t*D+qe*z);return(jt>0?ve<0:ve>0)?null:this.at(ve/jt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ua=class extends xo{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=Gp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Og=new Bt,uo=new Wh,uh=new Er,Bg=new k,fh=new k,dh=new k,ph=new k,zg=new k,Gg=new k,Vg=new k,mh=new ct,gh=new ct,xh=new ct,bp=new nn,vh=new nn,Hg=new k,yh=new k,ke=class extends As{constructor(t=new we,e=new ua){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){vh.setScalar(0);for(let c=0,h=o.length;c<h;c++){let f=l[c];f!==0&&(bp.fromBufferAttribute(o[c],e),a?vh.addScaledVector(bp,f):vh.addScaledVector(bp.sub(i),f))}i.add(vh)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),uh.copy(i.boundingSphere),uh.applyMatrix4(r),uo.copy(t.ray).recast(t.near),!(uh.containsPoint(uo.origin)===!1&&(uo.intersectSphere(uh,Bg)===null||uo.origin.distanceToSquared(Bg)>(t.far-t.near)**2))&&(Og.copy(r).invert(),uo.copy(t.ray).applyMatrix4(Og),!(i.boundingBox!==null&&uo.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,uo)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=u.length;p<v;p++){let x=u[p],m=o[x.materialIndex],b=Math.max(x.start,d.start),A=Math.min(a.count,Math.min(x.start+x.count,d.start+d.count));for(let S=b,T=A;S<T;S+=3){let _=a.getX(S),g=a.getX(S+1),y=a.getX(S+2);s=_h(this,m,t,i,c,h,f,_,g,y),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let x=p,m=v;x<m;x+=3){let b=a.getX(x),A=a.getX(x+1),S=a.getX(x+2);s=_h(this,o,t,i,c,h,f,b,A,S),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,v=u.length;p<v;p++){let x=u[p],m=o[x.materialIndex],b=Math.max(x.start,d.start),A=Math.min(l.count,Math.min(x.start+x.count,d.start+d.count));for(let S=b,T=A;S<T;S+=3){let _=S,g=S+1,y=S+2;s=_h(this,m,t,i,c,h,f,_,g,y),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let x=p,m=v;x<m;x+=3){let b=x,A=x+1,S=x+2;s=_h(this,o,t,i,c,h,f,b,A,S),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function Qb(n,t,e,i,s,r,o,a){let l;if(t.side===qn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Nr,a),l===null)return null;yh.copy(a),yh.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(yh);return c<e.near||c>e.far?null:{distance:c,point:yh.clone(),object:n}}function _h(n,t,e,i,s,r,o,a,l,c){n.getVertexAttribute("position",a,fh),n.getVertexAttribute("position",l,dh),n.getVertexAttribute("position",c,ph);let h=Qb(n,t,e,i,fh,dh,ph,Hg);if(h){let f=new k;Tl.getBarycoord(Hg,fh,dh,ph,f),s&&(n.getVertexAttribute("uv",a,mh),n.getVertexAttribute("uv",l,gh),n.getVertexAttribute("uv",c,xh),h.uv=new ct().addScaledVector(mh,f.x).addScaledVector(gh,f.y).addScaledVector(xh,f.z)),r&&(n.getVertexAttribute("uv1",a,mh),n.getVertexAttribute("uv1",l,gh),n.getVertexAttribute("uv1",c,xh),h.uv1=new ct().addScaledVector(mh,f.x).addScaledVector(gh,f.y).addScaledVector(xh,f.z)),o&&(n.getVertexAttribute("normal",a,zg),n.getVertexAttribute("normal",l,Gg),n.getVertexAttribute("normal",c,Vg),h.normal=new k().addScaledVector(zg,f.x).addScaledVector(Gg,f.y).addScaledVector(Vg,f.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new k,materialIndex:0};Tl.getNormal(fh,dh,ph,u.normal),h.face=u,h.barycoord=f}return h}var Cr=class extends di{constructor(t=null,e=1,i=1,s,r,o,a,l,c=$e,h=$e,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Rr=class extends Hn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var fo=new Er,t2=new ct(.5,.5),bh=new k,Ks=class{constructor(t=new os,e=new os,i=new os,s=new os,r=new os,o=new os){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=zi,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],p=r[8],v=r[9],x=r[10],m=r[11],b=r[12],A=r[13],S=r[14],T=r[15];if(s[0].setComponents(c-o,d-h,m-p,T-b).normalize(),s[1].setComponents(c+o,d+h,m+p,T+b).normalize(),s[2].setComponents(c+a,d+f,m+v,T+A).normalize(),s[3].setComponents(c-a,d-f,m-v,T-A).normalize(),i)s[4].setComponents(l,u,x,S).normalize(),s[5].setComponents(c-l,d-u,m-x,T-S).normalize();else if(s[4].setComponents(c-l,d-u,m-x,T-S).normalize(),e===zi)s[5].setComponents(c+l,d+u,m+x,T+S).normalize();else if(e===bl)s[5].setComponents(l,u,x,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),fo.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),fo.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(fo)}intersectsSprite(t){fo.center.set(0,0,0);let e=t2.distanceTo(t.center);return fo.radius=.7071067811865476+e,fo.applyMatrix4(t.matrixWorld),this.intersectsSphere(fo)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(bh.x=s.normal.x>0?t.max.x:t.min.x,bh.y=s.normal.y>0?t.max.y:t.min.y,bh.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(bh)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Wg=new Bt,qh=class n{constructor(){this.coordinateSystem=zi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Wg.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ks),i[s].setFromProjectionMatrix(Wg,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ks),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Cl=class extends di{constructor(t=[],e=tr,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Js=class extends di{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var js=class extends di{constructor(t,e,i=as,s,r,o,a=$e,l=$e,c,h=Ss,f=1){if(h!==Ss&&h!==Cs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new la(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Rl=class extends js{constructor(t,e=as,i=tr,s,r,o=$e,a=$e,l,c=Ss){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Pl=class extends di{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},se=class n extends we{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,d=0;p("z","y","x",-1,-1,i,e,t,o,r,0),p("z","y","x",1,-1,i,e,-t,o,r,1),p("x","z","y",1,1,t,i,e,s,o,2),p("x","z","y",1,-1,t,i,-e,s,o,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Ot(c,3)),this.setAttribute("normal",new Ot(h,3)),this.setAttribute("uv",new Ot(f,2));function p(v,x,m,b,A,S,T,_,g,y,M){let w=S/g,E=T/y,P=S/2,I=T/2,U=_/2,D=g+1,W=y+1,F=0,z=0,G=new k;for(let $=0;$<W;$++){let nt=$*E-I;for(let ut=0;ut<D;ut++){let Pt=ut*w-P;G[v]=Pt*b,G[x]=nt*A,G[m]=U,c.push(G.x,G.y,G.z),G[v]=0,G[x]=0,G[m]=_>0?1:-1,h.push(G.x,G.y,G.z),f.push(ut/g),f.push(1-$/y),F+=1}}for(let $=0;$<y;$++)for(let nt=0;nt<g;nt++){let ut=u+nt+D*$,Pt=u+nt+D*($+1),J=u+(nt+1)+D*($+1),vt=u+(nt+1)+D*$;l.push(ut,Pt,vt),l.push(Pt,J,vt),z+=6}a.addGroup(d,z,M),d+=z,u+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var le=class n extends we{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],p=0,v=[],x=i/2,m=0;b(),o===!1&&(t>0&&A(!0),e>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new Ot(f,3)),this.setAttribute("normal",new Ot(u,3)),this.setAttribute("uv",new Ot(d,2));function b(){let S=new k,T=new k,_=0,g=(e-t)/i;for(let y=0;y<=r;y++){let M=[],w=y/r,E=w*(e-t)+t;for(let P=0;P<=s;P++){let I=P/s,U=I*l+a,D=Math.sin(U),W=Math.cos(U);T.x=E*D,T.y=-w*i+x,T.z=E*W,f.push(T.x,T.y,T.z),S.set(D,g,W).normalize(),u.push(S.x,S.y,S.z),d.push(I,1-w),M.push(p++)}v.push(M)}for(let y=0;y<s;y++)for(let M=0;M<r;M++){let w=v[M][y],E=v[M+1][y],P=v[M+1][y+1],I=v[M][y+1];(t>0||M!==0)&&(h.push(w,E,I),_+=3),(e>0||M!==r-1)&&(h.push(E,P,I),_+=3)}c.addGroup(m,_,0),m+=_}function A(S){let T=p,_=new ct,g=new k,y=0,M=S===!0?t:e,w=S===!0?1:-1;for(let P=1;P<=s;P++)f.push(0,x*w,0),u.push(0,w,0),d.push(.5,.5),p++;let E=p;for(let P=0;P<=s;P++){let U=P/s*l+a,D=Math.cos(U),W=Math.sin(U);g.x=M*W,g.y=x*w,g.z=M*D,f.push(g.x,g.y,g.z),u.push(0,w,0),_.x=D*.5+.5,_.y=W*.5*w+.5,d.push(_.x,_.y),p++}for(let P=0;P<s;P++){let I=T+P,U=E+P;S===!0?h.push(U,U+1,I):h.push(U+1,U,I),y+=3}c.addGroup(m,y,S===!0?1:2),m+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},vo=class n extends le{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Xh=class n extends we{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new Ot(r,3)),this.setAttribute("normal",new Ot(r.slice(),3)),this.setAttribute("uv",new Ot(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let A=new k,S=new k,T=new k;for(let _=0;_<e.length;_+=3)d(e[_+0],A),d(e[_+1],S),d(e[_+2],T),l(A,S,T,b)}function l(b,A,S,T){let _=T+1,g=[];for(let y=0;y<=_;y++){g[y]=[];let M=b.clone().lerp(S,y/_),w=A.clone().lerp(S,y/_),E=_-y;for(let P=0;P<=E;P++)P===0&&y===_?g[y][P]=M:g[y][P]=M.clone().lerp(w,P/E)}for(let y=0;y<_;y++)for(let M=0;M<2*(_-y)-1;M++){let w=Math.floor(M/2);M%2===0?(u(g[y][w+1]),u(g[y+1][w]),u(g[y][w])):(u(g[y][w+1]),u(g[y+1][w+1]),u(g[y+1][w]))}}function c(b){let A=new k;for(let S=0;S<r.length;S+=3)A.x=r[S+0],A.y=r[S+1],A.z=r[S+2],A.normalize().multiplyScalar(b),r[S+0]=A.x,r[S+1]=A.y,r[S+2]=A.z}function h(){let b=new k;for(let A=0;A<r.length;A+=3){b.x=r[A+0],b.y=r[A+1],b.z=r[A+2];let S=x(b)/2/Math.PI+.5,T=m(b)/Math.PI+.5;o.push(S,1-T)}p(),f()}function f(){for(let b=0;b<o.length;b+=6){let A=o[b+0],S=o[b+2],T=o[b+4],_=Math.max(A,S,T),g=Math.min(A,S,T);_>.9&&g<.1&&(A<.2&&(o[b+0]+=1),S<.2&&(o[b+2]+=1),T<.2&&(o[b+4]+=1))}}function u(b){r.push(b.x,b.y,b.z)}function d(b,A){let S=b*3;A.x=t[S+0],A.y=t[S+1],A.z=t[S+2]}function p(){let b=new k,A=new k,S=new k,T=new k,_=new ct,g=new ct,y=new ct;for(let M=0,w=0;M<r.length;M+=9,w+=6){b.set(r[M+0],r[M+1],r[M+2]),A.set(r[M+3],r[M+4],r[M+5]),S.set(r[M+6],r[M+7],r[M+8]),_.set(o[w+0],o[w+1]),g.set(o[w+2],o[w+3]),y.set(o[w+4],o[w+5]),T.copy(b).add(A).add(S).divideScalar(3);let E=x(T);v(_,w+0,b,E),v(g,w+2,A,E),v(y,w+4,S,E)}}function v(b,A,S,T){T<0&&b.x===1&&(o[A]=b.x-1),S.x===0&&S.z===0&&(o[A]=T/2/Math.PI+.5)}function x(b){return Math.atan2(b.z,-b.x)}function m(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var Ei=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ne("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],u=i[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new ct:new k);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new k,s=[],r=[],o=[],a=new k,l=new Bt;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new k)}r[0]=new k,o[0]=new k;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),u<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(ye(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ye(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},fa=class extends Ei{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ct){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Yh=class extends fa{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function u0(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,d*=h,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var qg=new k,Xg=new k,Mp=new u0,wp=new u0,Sp=new u0,$h=class extends Ei{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new k){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Xg.subVectors(s[0],s[1]).add(s[0]),c=Xg);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(qg.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=qg),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(h),d);v<1e-4&&(v=1),p<1e-4&&(p=v),x<1e-4&&(x=v),Mp.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,p,v,x),wp.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,p,v,x),Sp.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,p,v,x)}else this.curveType==="catmullrom"&&(Mp.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),wp.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Sp.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return i.set(Mp.calc(l),wp.calc(l),Sp.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new k().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Yg(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function e2(n,t){let e=1-n;return e*e*t}function n2(n,t){return 2*(1-n)*n*t}function i2(n,t){return n*n*t}function xl(n,t,e,i){return e2(n,t)+n2(n,e)+i2(n,i)}function s2(n,t){let e=1-n;return e*e*e*t}function r2(n,t){let e=1-n;return 3*e*e*n*t}function o2(n,t){return 3*(1-n)*n*n*t}function a2(n,t){return n*n*n*t}function vl(n,t,e,i,s){return s2(n,t)+r2(n,e)+o2(n,i)+a2(n,s)}var Il=class extends Ei{constructor(t=new ct,e=new ct,i=new ct,s=new ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new ct){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(vl(t,s.x,r.x,o.x,a.x),vl(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Zh=class extends Ei{constructor(t=new k,e=new k,i=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new k){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(vl(t,s.x,r.x,o.x,a.x),vl(t,s.y,r.y,o.y,a.y),vl(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ll=class extends Ei{constructor(t=new ct,e=new ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ct){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Kh=class extends Ei{constructor(t=new k,e=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new k){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Nl=class extends Ei{constructor(t=new ct,e=new ct,i=new ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ct){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(xl(t,s.x,r.x,o.x),xl(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Jh=class extends Ei{constructor(t=new k,e=new k,i=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new k){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(xl(t,s.x,r.x,o.x),xl(t,s.y,r.y,o.y),xl(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Dl=class extends Ei{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ct){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return i.set(Yg(a,l.x,c.x,h.x,f.x),Yg(a,l.y,c.y,h.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new ct().fromArray(s))}return this}},Rp=Object.freeze({__proto__:null,ArcCurve:Yh,CatmullRomCurve3:$h,CubicBezierCurve:Il,CubicBezierCurve3:Zh,EllipseCurve:fa,LineCurve:Ll,LineCurve3:Kh,QuadraticBezierCurve:Nl,QuadraticBezierCurve3:Jh,SplineCurve:Dl}),jh=class extends Ei{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Rp[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Rp[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ul=class extends jh{constructor(t){super(),this.type="Path",this.currentPoint=new ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Ll(this.currentPoint.clone(),new ct(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Nl(this.currentPoint.clone(),new ct(t,e),new ct(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new Il(this.currentPoint.clone(),new ct(t,e),new ct(i,s),new ct(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Dl(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new fa(t,e,i,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},da=class extends Ul{constructor(t){super(t),this.uuid=ba(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Ul().fromJSON(s))}return this}};function l2(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=zx(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=d2(n,t,r,e)),n.length>80*e){a=n[0],l=n[1];let h=a,f=l;for(let u=e;u<s;u+=e){let d=n[u],p=n[u+1];d<a&&(a=d),p<l&&(l=p),d>h&&(h=d),p>f&&(f=p)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return Fl(r,o,e,a,l,c,0),o}function zx(n,t,e,i,s){let r;if(s===S2(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=$g(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=$g(o/i|0,n[o],n[o+1],r);return r&&pa(r,r.next)&&(Ol(r),r=r.next),r}function yo(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(pa(e,e.next)||hn(e.prev,e,e.next)===0)){if(Ol(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Fl(n,t,e,i,s,r,o){if(!n)return;!o&&r&&v2(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?h2(n,i,s,r):c2(n)){t.push(l.i,n.i,c.i),Ol(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=u2(yo(n),t),Fl(n,t,e,i,s,r,2)):o===2&&f2(n,t,e,i,s,r):Fl(yo(n),t,e,i,s,r,1);break}}}function c2(n){let t=n.prev,e=n,i=n.next;if(hn(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(s,r,o),f=Math.min(a,l,c),u=Math.max(s,r,o),d=Math.max(a,l,c),p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=f&&p.y<=d&&gl(s,a,r,l,o,c,p.x,p.y)&&hn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function h2(n,t,e,i){let s=n.prev,r=n,o=n.next;if(hn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,u=o.y,d=Math.min(a,l,c),p=Math.min(h,f,u),v=Math.max(a,l,c),x=Math.max(h,f,u),m=Pp(d,p,t,e,i),b=Pp(v,x,t,e,i),A=n.prevZ,S=n.nextZ;for(;A&&A.z>=m&&S&&S.z<=b;){if(A.x>=d&&A.x<=v&&A.y>=p&&A.y<=x&&A!==s&&A!==o&&gl(a,h,l,f,c,u,A.x,A.y)&&hn(A.prev,A,A.next)>=0||(A=A.prevZ,S.x>=d&&S.x<=v&&S.y>=p&&S.y<=x&&S!==s&&S!==o&&gl(a,h,l,f,c,u,S.x,S.y)&&hn(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;A&&A.z>=m;){if(A.x>=d&&A.x<=v&&A.y>=p&&A.y<=x&&A!==s&&A!==o&&gl(a,h,l,f,c,u,A.x,A.y)&&hn(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;S&&S.z<=b;){if(S.x>=d&&S.x<=v&&S.y>=p&&S.y<=x&&S!==s&&S!==o&&gl(a,h,l,f,c,u,S.x,S.y)&&hn(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function u2(n,t){let e=n;do{let i=e.prev,s=e.next.next;!pa(i,s)&&Vx(i,e,e.next,s)&&kl(i,s)&&kl(s,i)&&(t.push(i.i,e.i,s.i),Ol(e),Ol(e.next),e=n=s),e=e.next}while(e!==n);return yo(e)}function f2(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&b2(o,a)){let l=Hx(o,a);o=yo(o,o.next),l=yo(l,l.next),Fl(o,t,e,i,s,r,0),Fl(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function d2(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=zx(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(_2(c))}s.sort(p2);for(let r=0;r<s.length;r++)e=m2(s[r],e);return e}function p2(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function m2(n,t){let e=g2(n,t);if(!e)return t;let i=Hx(e,n);return yo(i,i.next),yo(e,e.next)}function g2(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(pa(n,e))return e;do{if(pa(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=i&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Gx(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let f=Math.abs(s-e.y)/(i-e.x);kl(e,n)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&x2(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function x2(n,t){return hn(n.prev,n,t.prev)<0&&hn(t.next,n,n.next)<0}function v2(n,t,e,i){let s=n;do s.z===0&&(s.z=Pp(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,y2(s)}function y2(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function Pp(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function _2(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Gx(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function gl(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&Gx(n,t,e,i,s,r,o,a)}function b2(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!M2(n,t)&&(kl(n,t)&&kl(t,n)&&w2(n,t)&&(hn(n.prev,n,t.prev)||hn(n,t.prev,t))||pa(n,t)&&hn(n.prev,n,n.next)>0&&hn(t.prev,t,t.next)>0)}function hn(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function pa(n,t){return n.x===t.x&&n.y===t.y}function Vx(n,t,e,i){let s=wh(hn(n,t,e)),r=wh(hn(n,t,i)),o=wh(hn(e,i,n)),a=wh(hn(e,i,t));return!!(s!==r&&o!==a||s===0&&Mh(n,e,t)||r===0&&Mh(n,i,t)||o===0&&Mh(e,n,i)||a===0&&Mh(e,t,i))}function Mh(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function wh(n){return n>0?1:n<0?-1:0}function M2(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Vx(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function kl(n,t){return hn(n.prev,n,n.next)<0?hn(n,t,n.next)>=0&&hn(n,n.prev,t)>=0:hn(n,t,n.prev)<0||hn(n,n.next,t)<0}function w2(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Hx(n,t){let e=Ip(n.i,n.x,n.y),i=Ip(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function $g(n,t,e,i){let s=Ip(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Ol(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Ip(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function S2(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Lp=class{static triangulate(t,e,i=2){return l2(t,e,i)}},mo=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Zg(t),Kg(i,t);let o=t.length;e.forEach(Zg);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Kg(i,e[l]);let a=Lp.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Zg(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Kg(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Bl=class n extends we{constructor(t=new da([new ct(.5,.5),new ct(-.5,.5),new ct(-.5,-.5),new ct(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Ot(s,3)),this.setAttribute("uv",new Ot(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,x=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:T2,A,S=!1,T,_,g,y;if(m){A=m.getSpacedPoints(h),S=!0,u=!1;let it=m.isCatmullRomCurve3?m.closed:!1;T=m.computeFrenetFrames(h,it),_=new k,g=new k,y=new k}u||(x=0,d=0,p=0,v=0);let M=a.extractPoints(c),w=M.shape,E=M.holes;!mo.isClockWise(w)&&(w=w.reverse());for(let it=0,gt=E.length;it<gt;it++){let ft=E[it];mo.isClockWise(ft)&&(E[it]=ft.reverse())}function I(it){let ft=10000000000000001e-36,Lt=it[0];for(let Mt=1;Mt<=it.length;Mt++){let he=Mt%it.length,qt=it[he],_e=qt.x-Lt.x,Se=qt.y-Lt.y,Ne=_e*_e+Se*Se,H=Math.max(Math.abs(qt.x),Math.abs(qt.y),Math.abs(Lt.x),Math.abs(Lt.y)),bn=ft*H*H;if(Ne<=bn){it.splice(he,1),Mt--;continue}Lt=qt}}I(w),E.forEach(I);let U=E.length,D=w;for(let it=0;it<U;it++){let gt=E[it];w=w.concat(gt)}function W(it,gt,ft){return gt||te("ExtrudeGeometry: vec does not exist"),it.clone().addScaledVector(gt,ft)}let F=w.length;function z(it,gt,ft){let Lt,Mt,he,qt=it.x-gt.x,_e=it.y-gt.y,Se=ft.x-it.x,Ne=ft.y-it.y,H=qt*qt+_e*_e,bn=qt*Ne-_e*Se;if(Math.abs(bn)>Number.EPSILON){let be=Math.sqrt(H),Xe=Math.sqrt(Se*Se+Ne*Ne),dt=gt.x-_e/be,mn=gt.y+qt/be,Qt=ft.x-Ne/Xe,re=ft.y+Se/Xe,L=((Qt-dt)*Ne-(re-mn)*Se)/(qt*Ne-_e*Se);Lt=dt+qt*L-it.x,Mt=mn+_e*L-it.y;let C=Lt*Lt+Mt*Mt;if(C<=2)return new ct(Lt,Mt);he=Math.sqrt(C/2)}else{let be=!1;qt>Number.EPSILON?Se>Number.EPSILON&&(be=!0):qt<-Number.EPSILON?Se<-Number.EPSILON&&(be=!0):Math.sign(_e)===Math.sign(Ne)&&(be=!0),be?(Lt=-_e,Mt=qt,he=Math.sqrt(H)):(Lt=qt,Mt=_e,he=Math.sqrt(H/2))}return new ct(Lt/he,Mt/he)}let G=[];for(let it=0,gt=D.length,ft=gt-1,Lt=it+1;it<gt;it++,ft++,Lt++)ft===gt&&(ft=0),Lt===gt&&(Lt=0),G[it]=z(D[it],D[ft],D[Lt]);let $=[],nt,ut=G.concat();for(let it=0,gt=U;it<gt;it++){let ft=E[it];nt=[];for(let Lt=0,Mt=ft.length,he=Mt-1,qt=Lt+1;Lt<Mt;Lt++,he++,qt++)he===Mt&&(he=0),qt===Mt&&(qt=0),nt[Lt]=z(ft[Lt],ft[he],ft[qt]);$.push(nt),ut=ut.concat(nt)}let Pt;if(x===0)Pt=mo.triangulateShape(D,E);else{let it=[],gt=[];for(let ft=0;ft<x;ft++){let Lt=ft/x,Mt=d*Math.cos(Lt*Math.PI/2),he=p*Math.sin(Lt*Math.PI/2)+v;for(let qt=0,_e=D.length;qt<_e;qt++){let Se=W(D[qt],G[qt],he);$t(Se.x,Se.y,-Mt),Lt===0&&it.push(Se)}for(let qt=0,_e=U;qt<_e;qt++){let Se=E[qt];nt=$[qt];let Ne=[];for(let H=0,bn=Se.length;H<bn;H++){let be=W(Se[H],nt[H],he);$t(be.x,be.y,-Mt),Lt===0&&Ne.push(be)}Lt===0&&gt.push(Ne)}}Pt=mo.triangulateShape(it,gt)}let J=Pt.length,vt=p+v;for(let it=0;it<F;it++){let gt=u?W(w[it],ut[it],vt):w[it];S?(g.copy(T.normals[0]).multiplyScalar(gt.x),_.copy(T.binormals[0]).multiplyScalar(gt.y),y.copy(A[0]).add(g).add(_),$t(y.x,y.y,y.z)):$t(gt.x,gt.y,0)}for(let it=1;it<=h;it++)for(let gt=0;gt<F;gt++){let ft=u?W(w[gt],ut[gt],vt):w[gt];S?(g.copy(T.normals[it]).multiplyScalar(ft.x),_.copy(T.binormals[it]).multiplyScalar(ft.y),y.copy(A[it]).add(g).add(_),$t(y.x,y.y,y.z)):$t(ft.x,ft.y,f/h*it)}for(let it=x-1;it>=0;it--){let gt=it/x,ft=d*Math.cos(gt*Math.PI/2),Lt=p*Math.sin(gt*Math.PI/2)+v;for(let Mt=0,he=D.length;Mt<he;Mt++){let qt=W(D[Mt],G[Mt],Lt);$t(qt.x,qt.y,f+ft)}for(let Mt=0,he=E.length;Mt<he;Mt++){let qt=E[Mt];nt=$[Mt];for(let _e=0,Se=qt.length;_e<Se;_e++){let Ne=W(qt[_e],nt[_e],Lt);S?$t(Ne.x,Ne.y+A[h-1].y,A[h-1].x+ft):$t(Ne.x,Ne.y,f+ft)}}}It(),Wt();function It(){let it=s.length/3;if(u){let gt=0,ft=F*gt;for(let Lt=0;Lt<J;Lt++){let Mt=Pt[Lt];qe(Mt[2]+ft,Mt[1]+ft,Mt[0]+ft)}gt=h+x*2,ft=F*gt;for(let Lt=0;Lt<J;Lt++){let Mt=Pt[Lt];qe(Mt[0]+ft,Mt[1]+ft,Mt[2]+ft)}}else{for(let gt=0;gt<J;gt++){let ft=Pt[gt];qe(ft[2],ft[1],ft[0])}for(let gt=0;gt<J;gt++){let ft=Pt[gt];qe(ft[0]+F*h,ft[1]+F*h,ft[2]+F*h)}}i.addGroup(it,s.length/3-it,0)}function Wt(){let it=s.length/3,gt=0;wt(D,gt),gt+=D.length;for(let ft=0,Lt=E.length;ft<Lt;ft++){let Mt=E[ft];wt(Mt,gt),gt+=Mt.length}i.addGroup(it,s.length/3-it,1)}function wt(it,gt){let ft=it.length;for(;--ft>=0;){let Lt=ft,Mt=ft-1;Mt<0&&(Mt=it.length-1);for(let he=0,qt=h+x*2;he<qt;he++){let _e=F*he,Se=F*(he+1),Ne=gt+Lt+_e,H=gt+Mt+_e,bn=gt+Mt+Se,be=gt+Lt+Se;jt(Ne,H,bn,be)}}}function $t(it,gt,ft){l.push(it),l.push(gt),l.push(ft)}function qe(it,gt,ft){ve(it),ve(gt),ve(ft);let Lt=s.length/3,Mt=b.generateTopUV(i,s,Lt-3,Lt-2,Lt-1);Pe(Mt[0]),Pe(Mt[1]),Pe(Mt[2])}function jt(it,gt,ft,Lt){ve(it),ve(gt),ve(Lt),ve(gt),ve(ft),ve(Lt);let Mt=s.length/3,he=b.generateSideWallUV(i,s,Mt-6,Mt-3,Mt-2,Mt-1);Pe(he[0]),Pe(he[1]),Pe(he[3]),Pe(he[1]),Pe(he[2]),Pe(he[3])}function ve(it){s.push(l[it*3+0]),s.push(l[it*3+1]),s.push(l[it*3+2])}function Pe(it){r.push(it.x),r.push(it.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return A2(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Rp[s.type]().fromJSON(s)),new n(i,t.options)}},T2={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new ct(r,o),new ct(a,l),new ct(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],f=t[i*3+2],u=t[s*3],d=t[s*3+1],p=t[s*3+2],v=t[r*3],x=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ct(o,1-l),new ct(c,1-f),new ct(u,1-p),new ct(v,1-m)]:[new ct(a,1-l),new ct(h,1-f),new ct(d,1-p),new ct(x,1-m)]}};function A2(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Gi=class n extends Xh{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},zl=class n extends we{constructor(t=[new ct(0,-.5),new ct(.5,0),new ct(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=ye(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,f=new k,u=new ct,d=new k,p=new k,v=new k,x=0,m=0;for(let b=0;b<=t.length-1;b++)switch(b){case 0:x=t[b+1].x-t[b].x,m=t[b+1].y-t[b].y,d.x=m*1,d.y=-x,d.z=m*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:x=t[b+1].x-t[b].x,m=t[b+1].y-t[b].y,d.x=m*1,d.y=-x,d.z=m*0,p.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(p)}for(let b=0;b<=e;b++){let A=i+b*h*s,S=Math.sin(A),T=Math.cos(A);for(let _=0;_<=t.length-1;_++){f.x=t[_].x*S,f.y=t[_].y,f.z=t[_].x*T,o.push(f.x,f.y,f.z),u.x=b/e,u.y=_/(t.length-1),a.push(u.x,u.y);let g=l[3*_+0]*S,y=l[3*_+1],M=l[3*_+0]*T;c.push(g,y,M)}}for(let b=0;b<e;b++)for(let A=0;A<t.length-1;A++){let S=A+b*t.length,T=S,_=S+t.length,g=S+t.length+1,y=S+1;r.push(T,_,y),r.push(g,y,_)}this.setIndex(r),this.setAttribute("position",new Ot(o,3)),this.setAttribute("uv",new Ot(a,2)),this.setAttribute("normal",new Ot(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var Vi=class n extends we{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,f=t/a,u=e/l,d=[],p=[],v=[],x=[];for(let m=0;m<h;m++){let b=m*u-o;for(let A=0;A<c;A++){let S=A*f-r;p.push(S,-b,0),v.push(0,0,1),x.push(A/a),x.push(1-m/l)}}for(let m=0;m<l;m++)for(let b=0;b<a;b++){let A=b+c*m,S=b+c*(m+1),T=b+1+c*(m+1),_=b+1+c*m;d.push(A,S,_),d.push(S,T,_)}this.setIndex(d),this.setAttribute("position",new Ot(p,3)),this.setAttribute("normal",new Ot(v,3)),this.setAttribute("uv",new Ot(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},_o=class n extends we{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],f=t,u=(e-t)/s,d=new k,p=new ct;for(let v=0;v<=s;v++){for(let x=0;x<=i;x++){let m=r+x/i*o;d.x=f*Math.cos(m),d.y=f*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,h.push(p.x,p.y)}f+=u}for(let v=0;v<s;v++){let x=v*(i+1);for(let m=0;m<i;m++){let b=m+x,A=b,S=b+i+1,T=b+i+2,_=b+1;a.push(A,S,_),a.push(S,T,_)}}this.setIndex(a),this.setAttribute("position",new Ot(l,3)),this.setAttribute("normal",new Ot(c,3)),this.setAttribute("uv",new Ot(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Pn=class n extends we{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new k,u=new k,d=[],p=[],v=[],x=[];for(let m=0;m<=i;m++){let b=[],A=m/i,S=o+A*a,T=t*Math.cos(S),_=Math.sqrt(t*t-T*T),g=0;m===0&&o===0?g=.5/e:m===i&&l===Math.PI&&(g=-.5/e);for(let y=0;y<=e;y++){let M=y/e,w=s+M*r;f.x=-_*Math.cos(w),f.y=T,f.z=_*Math.sin(w),p.push(f.x,f.y,f.z),u.copy(f).normalize(),v.push(u.x,u.y,u.z),x.push(M+g,1-A),b.push(c++)}h.push(b)}for(let m=0;m<i;m++)for(let b=0;b<e;b++){let A=h[m][b+1],S=h[m][b],T=h[m+1][b],_=h[m+1][b+1];(m!==0||o>0)&&d.push(A,S,_),(m!==i-1||l<Math.PI)&&d.push(S,T,_)}this.setIndex(d),this.setAttribute("position",new Ot(p,3)),this.setAttribute("normal",new Ot(v,3)),this.setAttribute("uv",new Ot(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Qs=class n extends we{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new k,d=new k,p=new k;for(let v=0;v<=i;v++){let x=o+v/i*a;for(let m=0;m<=s;m++){let b=m/s*r;d.x=(t+e*Math.cos(x))*Math.cos(b),d.y=(t+e*Math.cos(x))*Math.sin(b),d.z=e*Math.sin(x),c.push(d.x,d.y,d.z),u.x=t*Math.cos(b),u.y=t*Math.sin(b),p.subVectors(d,u).normalize(),h.push(p.x,p.y,p.z),f.push(m/s),f.push(v/i)}}for(let v=1;v<=i;v++)for(let x=1;x<=s;x++){let m=(s+1)*v+x-1,b=(s+1)*(v-1)+x-1,A=(s+1)*(v-1)+x,S=(s+1)*v+x;l.push(m,b,S),l.push(b,A,S)}this.setIndex(l),this.setAttribute("position",new Ot(c,3)),this.setAttribute("normal",new Ot(h,3)),this.setAttribute("uv",new Ot(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Ao(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Jg(s))s.isRenderTargetTexture?(ne("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Jg(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function ai(n){let t={};for(let e=0;e<n.length;e++){let i=Ao(n[e]);for(let s in i)t[s]=i[s]}return t}function Jg(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function E2(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function f0(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ae.workingColorSpace}var Wx={clone:Ao,merge:ai},C2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,R2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mi=class extends xo{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=C2,this.fragmentShader=R2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ao(t.uniforms),this.uniformsGroups=E2(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Le().setHex(s.value);break;case"v2":this.uniforms[i].value=new ct().fromArray(s.value);break;case"v3":this.uniforms[i].value=new k().fromArray(s.value);break;case"v4":this.uniforms[i].value=new nn().fromArray(s.value);break;case"m3":this.uniforms[i].value=new oe().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Bt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Qh=class extends mi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var tu=class extends xo{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ax,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},eu=class extends xo{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function na(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Sh(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Pr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},nu=class extends Pr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ap,endingEnd:Ap}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ep:r=t,a=2*e-i;break;case Cp:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Ep:o=t,l=2*i-e;break;case Cp:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(i-e)/(s-e),v=p*p,x=v*p,m=-u*x+2*u*v-u*p,b=(1+u)*x+(-1.5-2*u)*v+(-.5+u)*p+1,A=(-1-d)*x+(1.5+d)*v+.5*p,S=d*x-d*v;for(let T=0;T!==a;++T)r[T]=m*o[h+T]+b*o[c+T]+A*o[l+T]+S*o[f+T];return r}},iu=class extends Pr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},su=class extends Pr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ru=class extends Pr{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(i-e)/(s-e),v=1-p;for(let x=0;x!==a;++x)r[x]=o[c+x]*v+o[l+x]*p;return r}let u=a*2,d=t-1;for(let p=0;p!==a;++p){let v=o[c+p],x=o[l+p],m=d*u+p*2,b=f[m],A=f[m+1],S=t*u+p*2,T=h[S],_=h[S+1],g=I2(i,e,b,T,s);r[p]=qx(g,v,A,_,x)}return r}};function qx(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function P2(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function I2(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=qx(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=P2(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Ci=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=na(e,this.TimeBufferType),this.values=na(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:na(t.times,Array),values:na(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Sh(t.settings)&&(i.settings={inTangents:na(t.settings.inTangents,Array),outTangents:na(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new su(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new iu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new nu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ru(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case yl:e=this.InterpolantFactoryMethodDiscrete;break;case Bh:e=this.InterpolantFactoryMethodLinear;break;case Ch:e=this.InterpolantFactoryMethodSmooth;break;case Tp:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ne("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return yl;case this.InterpolantFactoryMethodLinear:return Bh;case this.InterpolantFactoryMethodSmooth:return Ch;case this.InterpolantFactoryMethodBezier:return Tp}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Sh(this.settings)&&(jg(this.settings.inTangents,t),jg(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Sh(this.settings)&&(Qg(this.settings.inTangents,t),Qg(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(te("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(te("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){te("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){te("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Lb(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){te("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ch,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*i,u=f-i,d=f+i;for(let p=0;p!==i;++p){let v=e[f+p];if(v!==e[u+p]||v!==e[d+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*i,u=o*i;for(let d=0;d!==i;++d)e[u+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Sh(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function jg(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Qg(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Ci.prototype.ValueTypeName="";Ci.prototype.TimeBufferType=Float32Array;Ci.prototype.ValueBufferType=Float32Array;Ci.prototype.DefaultInterpolation=Bh;var Ir=class extends Ci{constructor(t,e,i){super(t,e,i)}};Ir.prototype.ValueTypeName="bool";Ir.prototype.ValueBufferType=Array;Ir.prototype.DefaultInterpolation=yl;Ir.prototype.InterpolantFactoryMethodLinear=void 0;Ir.prototype.InterpolantFactoryMethodSmooth=void 0;var ou=class extends Ci{constructor(t,e,i,s){super(t,e,i,s)}};ou.prototype.ValueTypeName="color";var au=class extends Ci{constructor(t,e,i,s){super(t,e,i,s)}};au.prototype.ValueTypeName="number";var lu=class extends Pr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)ln.slerpFlat(r,0,o,c-a,o,c,l);return r}},Gl=class extends Ci{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new lu(this.times,this.values,this.getValueSize(),t)}};Gl.prototype.ValueTypeName="quaternion";Gl.prototype.InterpolantFactoryMethodSmooth=void 0;var Lr=class extends Ci{constructor(t,e,i){super(t,e,i)}};Lr.prototype.ValueTypeName="string";Lr.prototype.ValueBufferType=Array;Lr.prototype.DefaultInterpolation=yl;Lr.prototype.InterpolantFactoryMethodLinear=void 0;Lr.prototype.InterpolantFactoryMethodSmooth=void 0;var cu=class extends Ci{constructor(t,e,i,s){super(t,e,i,s)}};cu.prototype.ValueTypeName="vector";var hu=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Xx=new hu,uu=class{constructor(t){this.manager=t!==void 0?t:Xx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};uu.DEFAULT_MATERIAL_NAME="__DEFAULT";var Th=new k,Ah=new ln,bs=new k,Vl=class extends As{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Bt,this.projectionMatrix=new Bt,this.projectionMatrixInverse=new Bt,this.coordinateSystem=zi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Th,Ah,bs),bs.x===1&&bs.y===1&&bs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Th,Ah,bs.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Th,Ah,bs),bs.x===1&&bs.y===1&&bs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Th,Ah,bs.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ar=new k,tx=new ct,ex=new ct,si=class extends Vl{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=zh*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Qd*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return zh*2*Math.atan(Math.tan(Qd*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ar.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ar.x,Ar.y).multiplyScalar(-t/Ar.z),Ar.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ar.x,Ar.y).multiplyScalar(-t/Ar.z)}getViewSize(t,e){return this.getViewBounds(t,tx,ex),e.subVectors(ex,tx)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Qd*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ma=class extends Vl{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var bo=class extends we{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var ia=-90,sa=1,ga=class extends As{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new si(ia,sa,t,e);s.layers=this.layers,this.add(s);let r=new si(ia,sa,t,e);r.layers=this.layers,this.add(r);let o=new si(ia,sa,t,e);o.layers=this.layers,this.add(o);let a=new si(ia,sa,t,e);a.layers=this.layers,this.add(a);let l=new si(ia,sa,t,e);l.layers=this.layers,this.add(l);let c=new si(ia,sa,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===zi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===bl)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let x=!1;t.isWebGLRenderer===!0?x=t.state.buffers.depth.getReversed():x=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=v,t.setRenderTarget(i,5,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},fu=class extends si{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var d0="\\[\\]\\.:\\/",L2=new RegExp("["+d0+"]","g"),p0="[^"+d0+"]",N2="[^"+d0.replace("\\.","")+"]",D2=/((?:WC+[\/:])*)/.source.replace("WC",p0),U2=/(WCOD+)?/.source.replace("WCOD",N2),F2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",p0),k2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",p0),O2=new RegExp("^"+D2+U2+F2+k2+"$"),B2=["material","materials","bones","map"],Eh=["__proto__","constructor","prototype"],Np=class{constructor(t,e,i){let s=i||en.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},en=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(L2,"")}static parseTrackName(t){let e=O2.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);B2.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ne("PropertyBinding: No target node found for track: "+this.path+".");return}if(Eh.includes(i)||Eh.includes(e.objectIndex)||Eh.includes(s)||Eh.includes(r)){te("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){te("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){te("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){te("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){te("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){te("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;te("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){te("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};en.Composite=Np;en.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};en.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};en.prototype.GetterByBindingType=[en.prototype._getValue_direct,en.prototype._getValue_array,en.prototype._getValue_arrayElement,en.prototype._getValue_toArray];en.prototype.SetterByBindingTypeAndVersioning=[[en.prototype._setValue_direct,en.prototype._setValue_direct_setNeedsUpdate,en.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[en.prototype._setValue_array,en.prototype._setValue_array_setNeedsUpdate,en.prototype._setValue_array_setMatrixWorldNeedsUpdate],[en.prototype._setValue_arrayElement,en.prototype._setValue_arrayElement_setNeedsUpdate,en.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[en.prototype._setValue_fromArray,en.prototype._setValue_fromArray_setNeedsUpdate,en.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $A=new Float32Array(1);var Dp=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function m0(n,t,e,i){let s=z2(i);switch(e){case e0:return n*t;case _a:return n*t/s.components*s.byteLength;case xu:return n*t/s.components*s.byteLength;case Rs:return n*t*2/s.components*s.byteLength;case vu:return n*t*2/s.components*s.byteLength;case n0:return n*t*3/s.components*s.byteLength;case cs:return n*t*4/s.components*s.byteLength;case yu:return n*t*4/s.components*s.byteLength;case Xl:case Yl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case $l:case Zl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case bu:case wu:return Math.max(n,16)*Math.max(t,8)/4;case _u:case Mu:return Math.max(n,8)*Math.max(t,8)/2;case Su:case Tu:case Eu:case Cu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Au:case Kl:case Ru:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Pu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Iu:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Lu:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Nu:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Du:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Uu:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Fu:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case ku:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Ou:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Bu:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case zu:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Gu:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Vu:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Hu:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Wu:case qu:case Xu:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Yu:case $u:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Jl:case Zu:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function z2(n){switch(n){case Ri:case Jp:return{byteLength:1,components:1};case ya:case jp:case ls:return{byteLength:2,components:1};case mu:case gu:return{byteLength:2,components:4};case as:case pu:case Hi:return{byteLength:4,components:1};case Qp:case t0:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ne("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function pv(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function H2(n){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,u=h.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,h,f),l.onUploadCallback();let p;if(h instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=n.HALF_FLOAT;else if(h instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=n.SHORT;else if(h instanceof Uint32Array)p=n.UNSIGNED_INT;else if(h instanceof Int32Array)p=n.INT;else if(h instanceof Int8Array)p=n.BYTE;else if(h instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let f=c.array,u=c.updateRanges;if(n.bindBuffer(h,l),u.length===0)n.bufferSubData(h,0,f);else{u.sort(s);let d=0;for(let p=1;p<u.length;p++){let v=u[d],x=u[p];x.start<=v.start+v.count+1?v.count=Math.max(v.count,x.start+x.count-v.start):(++d,u[d]=x)}u.length=d+1;for(let p=0,v=u.length;p<v;p++){let x=u[p];n.bufferSubData(h,x.start*f.BYTES_PER_ELEMENT,f,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var W2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,q2=`#ifdef USE_ALPHAHASH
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
#endif`,X2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Y2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Z2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,K2=`#ifdef USE_AOMAP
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
#endif`,J2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,j2=`#ifdef USE_BATCHING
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
#endif`,Q2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,tM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,eM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,nM=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iM=`#ifdef USE_IRIDESCENCE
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
#endif`,sM=`#ifdef USE_BUMPMAP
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
#endif`,rM=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,oM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,aM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,hM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,uM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,fM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,dM=`#define PI 3.141592653589793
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
} // validated`,pM=`vec3 transformedNormal = objectNormal;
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
#endif`,mM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yM="gl_FragColor = linearToOutputTexel( gl_FragColor );",_M=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bM=`#ifdef USE_ENVMAP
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
#endif`,MM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,wM=`#ifdef USE_ENVMAP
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
#endif`,SM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,TM=`#ifdef USE_ENVMAP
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
#endif`,AM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,EM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,CM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,RM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,PM=`#ifdef USE_GRADIENTMAP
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
}`,IM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,LM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,NM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,DM=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,UM=`#ifdef USE_ANISOTROPY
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
#endif`,FM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,kM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,OM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,BM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zM=`PhysicalMaterial material;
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
#endif`,GM=`uniform sampler2D dfgLUT;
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
}`,VM=`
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
#endif`,HM=`#if defined( RE_IndirectDiffuse )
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
#endif`,WM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qM=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,XM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,YM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$M=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ZM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,KM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,JM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,QM=`#if defined( USE_POINTS_UV )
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
#endif`,tw=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ew=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,nw=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,iw=`#if defined( USE_MORPHCOLORS )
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
#endif`,sw=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rw=`#ifdef USE_MORPHTARGETS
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
#endif`,ow=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,aw=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,lw=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,cw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,uw=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,fw=`#ifdef USE_NORMALMAP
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
#endif`,dw=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,pw=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mw=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gw=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xw=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vw=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,yw=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_w=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bw=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Mw=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ww=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Sw=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Tw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Aw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ew=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Cw=`float getShadowMask() {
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
}`,Rw=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Pw=`#ifdef USE_SKINNING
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
#endif`,Iw=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Lw=`#ifdef USE_SKINNING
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
#endif`,Nw=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Dw=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Uw=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Fw=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,kw=`#ifdef USE_TRANSMISSION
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
#endif`,Ow=`#ifdef USE_TRANSMISSION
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
#endif`,Bw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vw=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Hw=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ww=`uniform sampler2D t2D;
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
}`,qw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xw=`uniform float backgroundBlurriness;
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
}`,Yw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$w=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zw=`#include <common>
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
}`,Kw=`#if DEPTH_PACKING == 3200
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
}`,Jw=`#define DISTANCE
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
}`,jw=`#define DISTANCE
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
}`,Qw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,tS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eS=`uniform float scale;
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
}`,nS=`uniform vec3 diffuse;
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
}`,iS=`#include <common>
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
}`,sS=`uniform vec3 diffuse;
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
}`,rS=`#define LAMBERT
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
}`,oS=`#define LAMBERT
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
}`,aS=`#define MATCAP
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
}`,lS=`#define MATCAP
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
}`,cS=`#define NORMAL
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
}`,hS=`#define NORMAL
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
}`,uS=`#define PHONG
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
}`,fS=`#define PHONG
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
}`,dS=`#define STANDARD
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
}`,pS=`#define STANDARD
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
}`,mS=`#define TOON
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
}`,gS=`#define TOON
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
}`,xS=`uniform float size;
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
}`,vS=`uniform vec3 diffuse;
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
}`,yS=`#include <common>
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
}`,_S=`uniform vec3 color;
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
}`,bS=`uniform float rotation;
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
}`,MS=`uniform vec3 diffuse;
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
}`,ge={alphahash_fragment:W2,alphahash_pars_fragment:q2,alphamap_fragment:X2,alphamap_pars_fragment:Y2,alphatest_fragment:$2,alphatest_pars_fragment:Z2,aomap_fragment:K2,aomap_pars_fragment:J2,batching_pars_vertex:j2,batching_vertex:Q2,begin_vertex:tM,beginnormal_vertex:eM,bsdfs:nM,iridescence_fragment:iM,bumpmap_pars_fragment:sM,clipping_planes_fragment:rM,clipping_planes_pars_fragment:oM,clipping_planes_pars_vertex:aM,clipping_planes_vertex:lM,color_fragment:cM,color_pars_fragment:hM,color_pars_vertex:uM,color_vertex:fM,common:dM,defaultnormal_vertex:pM,displacementmap_pars_vertex:mM,displacementmap_vertex:gM,emissivemap_fragment:xM,emissivemap_pars_fragment:vM,colorspace_fragment:yM,colorspace_pars_fragment:_M,envmap_fragment:bM,envmap_common_pars_fragment:MM,envmap_pars_fragment:wM,envmap_pars_vertex:SM,envmap_physical_pars_fragment:UM,envmap_vertex:TM,fog_vertex:AM,fog_pars_vertex:EM,fog_fragment:CM,fog_pars_fragment:RM,gradientmap_pars_fragment:PM,lightmap_pars_fragment:IM,lights_lambert_fragment:LM,lights_lambert_pars_fragment:NM,lights_pars_begin:DM,lights_toon_fragment:FM,lights_toon_pars_fragment:kM,lights_phong_fragment:OM,lights_phong_pars_fragment:BM,lights_physical_fragment:zM,lights_physical_pars_fragment:GM,lights_fragment_begin:VM,lights_fragment_maps:HM,lights_fragment_end:WM,lightprobes_pars_fragment:qM,logdepthbuf_fragment:XM,logdepthbuf_pars_fragment:YM,logdepthbuf_pars_vertex:$M,logdepthbuf_vertex:ZM,map_fragment:KM,map_pars_fragment:JM,map_particle_fragment:jM,map_particle_pars_fragment:QM,metalnessmap_fragment:tw,metalnessmap_pars_fragment:ew,morphinstance_vertex:nw,morphcolor_vertex:iw,morphnormal_vertex:sw,morphtarget_pars_vertex:rw,morphtarget_vertex:ow,normal_fragment_begin:aw,normal_fragment_maps:lw,normal_pars_fragment:cw,normal_pars_vertex:hw,normal_vertex:uw,normalmap_pars_fragment:fw,clearcoat_normal_fragment_begin:dw,clearcoat_normal_fragment_maps:pw,clearcoat_pars_fragment:mw,iridescence_pars_fragment:gw,opaque_fragment:xw,packing:vw,premultiplied_alpha_fragment:yw,project_vertex:_w,dithering_fragment:bw,dithering_pars_fragment:Mw,roughnessmap_fragment:ww,roughnessmap_pars_fragment:Sw,shadowmap_pars_fragment:Tw,shadowmap_pars_vertex:Aw,shadowmap_vertex:Ew,shadowmask_pars_fragment:Cw,skinbase_vertex:Rw,skinning_pars_vertex:Pw,skinning_vertex:Iw,skinnormal_vertex:Lw,specularmap_fragment:Nw,specularmap_pars_fragment:Dw,tonemapping_fragment:Uw,tonemapping_pars_fragment:Fw,transmission_fragment:kw,transmission_pars_fragment:Ow,uv_pars_fragment:Bw,uv_pars_vertex:zw,uv_vertex:Gw,worldpos_vertex:Vw,background_vert:Hw,background_frag:Ww,backgroundCube_vert:qw,backgroundCube_frag:Xw,cube_vert:Yw,cube_frag:$w,depth_vert:Zw,depth_frag:Kw,distance_vert:Jw,distance_frag:jw,equirect_vert:Qw,equirect_frag:tS,linedashed_vert:eS,linedashed_frag:nS,meshbasic_vert:iS,meshbasic_frag:sS,meshlambert_vert:rS,meshlambert_frag:oS,meshmatcap_vert:aS,meshmatcap_frag:lS,meshnormal_vert:cS,meshnormal_frag:hS,meshphong_vert:uS,meshphong_frag:fS,meshphysical_vert:dS,meshphysical_frag:pS,meshtoon_vert:mS,meshtoon_frag:gS,points_vert:xS,points_frag:vS,shadow_vert:yS,shadow_frag:_S,sprite_vert:bS,sprite_frag:MS},tc=class extends ri{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Cl(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new se(5,5,5),r=new mi({name:"CubemapFromEquirect",uniforms:Ao(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:qn,blending:Mo});r.uniforms.tEquirect.value=e;let o=new ke(s,r),a=e.minFilter;return e.minFilter===So&&(e.minFilter=Rn),new ga(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Qu=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new ga(1,10,null),this._boxMesh=new ke(new se(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===tr||t.mapping===Dr?(this._cubemapMaterial===null&&(this._cubemapMaterial=$x(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Yx(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$x(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yx(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function tf(n,t,e){return new tc(n,{minFilter:So,generateMipmaps:t,type:ls,colorSpace:go,depthBuffer:e})}function wa(n,t,e){return new mi({name:n,uniforms:t,vertexShader:ge.cube_vert,fragmentShader:e,side:qn,blending:Mo,depthTest:!1,depthWrite:!1})}function Yx(n){return wa(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function $x(n){return wa(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var wS=256,Zx=256,SS=512,v0=class{constructor(t){this._cubeMapGenerator=new Qu(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Ku(6/r),16),wS),a=Math.min(2*o,Zx),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=tf(o,!1,!1),i.texture.minFilter=Rn);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=TS());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===tr||t.mapping===Dr?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ku(s),Zx),SS);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=tf(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function TS(){return wa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Et={common:{diffuse:{value:new Le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new oe}},envmap:{envMap:{value:null},envMapRotation:{value:new oe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new oe},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Le(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0},uvTransform:{value:new oe}},sprite:{diffuse:{value:new Le(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}}},Is={basic:{uniforms:ai([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:ge.meshbasic_vert,fragmentShader:ge.meshbasic_frag},lambert:{uniforms:ai([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Le(0)},envMapIntensity:{value:1}}]),vertexShader:ge.meshlambert_vert,fragmentShader:ge.meshlambert_frag},phong:{uniforms:ai([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Le(0)},specular:{value:new Le(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ge.meshphong_vert,fragmentShader:ge.meshphong_frag},standard:{uniforms:ai([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new Le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag},toon:{uniforms:ai([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new Le(0)}}]),vertexShader:ge.meshtoon_vert,fragmentShader:ge.meshtoon_frag},matcap:{uniforms:ai([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:ge.meshmatcap_vert,fragmentShader:ge.meshmatcap_frag},points:{uniforms:ai([Et.points,Et.fog]),vertexShader:ge.points_vert,fragmentShader:ge.points_frag},dashed:{uniforms:ai([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ge.linedashed_vert,fragmentShader:ge.linedashed_frag},depth:{uniforms:ai([Et.common,Et.displacementmap]),vertexShader:ge.depth_vert,fragmentShader:ge.depth_frag},normal:{uniforms:ai([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:ge.meshnormal_vert,fragmentShader:ge.meshnormal_frag},sprite:{uniforms:ai([Et.sprite,Et.fog]),vertexShader:ge.sprite_vert,fragmentShader:ge.sprite_frag},background:{uniforms:{uvTransform:{value:new oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ge.background_vert,fragmentShader:ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new oe}},vertexShader:ge.backgroundCube_vert,fragmentShader:ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ge.cube_vert,fragmentShader:ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ge.equirect_vert,fragmentShader:ge.equirect_frag},distance:{uniforms:ai([Et.common,Et.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ge.distance_vert,fragmentShader:ge.distance_frag},shadow:{uniforms:ai([Et.lights,Et.fog,{color:{value:new Le(0)},opacity:{value:1}}]),vertexShader:ge.shadow_vert,fragmentShader:ge.shadow_frag}};Is.physical={uniforms:ai([Is.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new oe},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new oe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new oe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new oe},sheen:{value:0},sheenColor:{value:new Le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new oe},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new oe},attenuationDistance:{value:0},attenuationColor:{value:new Le(0)},specularColor:{value:new Le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new oe},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new oe}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag};var Ju={r:0,b:0,g:0},AS=new Bt,mv=new oe;mv.set(-1,0,0,0,1,0,0,0,1);function ES(n,t,e,i,s,r){let o=new Le(0),a=s===!0?0:1,l,c,h=null,f=0,u=null,d=new WeakMap,p=null;function v(T){let _=T.isScene===!0?T.background:null;if(_&&_.isTexture){let g=_.mapping;(g===tr||g===Dr||g===Wl||g===ql)&&T.backgroundBlurriness>0&&_.isPMREMTexture===!1?_=x(T):_=t.get(_)}return _}function x(T){let _=T.background,g=d.get(T);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},d.set(T,g));let y=T.backgroundBlurriness;if(g.texture!==_||g.version!==_.pmremVersion||g.blurriness!==y){let M=_.image;if(!(M&&(_.isCubeTexture===!0?M.length===6&&M.includes(void 0)===!1:M.height>0)))return null;p===null&&(p=new v0(n)),g.renderTarget=p.fromTexture(_,y,g.renderTarget),g.texture!==_&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),_.addEventListener("dispose",g.onTextureDispose),g.texture=_),g.version=_.pmremVersion,g.blurriness=y}return g.renderTarget.texture}function m(T){let _=!1,g=v(T);g===null?A(o,a):g&&g.isColor&&(A(g,1),_=!0);let y=n.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||_)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function b(T,_){let g=v(_);g&&g.isCubeTexture?(c===void 0&&(c=new ke(new se(1,1,1),new mi({name:"BackgroundCubeMaterial",uniforms:Ao(Is.backgroundCube.uniforms),vertexShader:Is.backgroundCube.vertexShader,fragmentShader:Is.backgroundCube.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,M,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(AS.makeRotationFromEuler(_.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(mv),c.material.toneMapped=Ae.getTransfer(g.colorSpace)!==ze,(h!==g||f!==g.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=g,f=g.version,u=n.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new ke(new Vi(2,2),new mi({name:"BackgroundMaterial",uniforms:Ao(Is.background.uniforms),vertexShader:Is.background.vertexShader,fragmentShader:Is.background.fragmentShader,side:Nr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=Ae.getTransfer(g.colorSpace)!==ze,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||f!==g.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=g,f=g.version,u=n.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function A(T,_){T.getRGB(Ju,f0(n)),e.buffers.color.setClear(Ju.r,Ju.g,Ju.b,_,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(T,_=1){o.set(T),a=_,A(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(T){a=T,A(o,a)},render:m,addToRenderList:b,dispose:S}}function CS(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(E,P,I,U,D){let W=!1,F=f(E,U,I,P);r!==F&&(r=F,c(r.object)),W=d(E,U,I,D),W&&p(E,U,I,D),D!==null&&t.update(D,n.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,S(E,P,I,U),D!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function l(){return n.createVertexArray()}function c(E){return n.bindVertexArray(E)}function h(E){return n.deleteVertexArray(E)}function f(E,P,I,U){let D=U.wireframe===!0,W=i[P.id];W===void 0&&(W={},i[P.id]=W);let F=E.isInstancedMesh===!0?E.id:0,z=W[F];z===void 0&&(z={},W[F]=z);let G=z[I.id];G===void 0&&(G={},z[I.id]=G);let $=G[D];return $===void 0&&($=u(l()),G[D]=$),$}function u(E){let P=[],I=[],U=[];for(let D=0;D<e;D++)P[D]=0,I[D]=0,U[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:I,attributeDivisors:U,object:E,attributes:{},index:null}}function d(E,P,I,U){let D=r.attributes,W=P.attributes,F=0,z=I.getAttributes();for(let G in z)if(z[G].location>=0){let nt=D[G],ut=W[G];if(ut===void 0&&(G==="instanceMatrix"&&E.instanceMatrix&&(ut=E.instanceMatrix),G==="instanceColor"&&E.instanceColor&&(ut=E.instanceColor)),nt===void 0||nt.attribute!==ut||ut&&nt.data!==ut.data)return!0;F++}return r.attributesNum!==F||r.index!==U}function p(E,P,I,U){let D={},W=P.attributes,F=0,z=I.getAttributes();for(let G in z)if(z[G].location>=0){let nt=W[G];nt===void 0&&(G==="instanceMatrix"&&E.instanceMatrix&&(nt=E.instanceMatrix),G==="instanceColor"&&E.instanceColor&&(nt=E.instanceColor));let ut={};ut.attribute=nt,nt&&nt.data&&(ut.data=nt.data),D[G]=ut,F++}r.attributes=D,r.attributesNum=F,r.index=U}function v(){let E=r.newAttributes;for(let P=0,I=E.length;P<I;P++)E[P]=0}function x(E){m(E,0)}function m(E,P){let I=r.newAttributes,U=r.enabledAttributes,D=r.attributeDivisors;I[E]=1,U[E]===0&&(n.enableVertexAttribArray(E),U[E]=1),D[E]!==P&&(n.vertexAttribDivisor(E,P),D[E]=P)}function b(){let E=r.newAttributes,P=r.enabledAttributes;for(let I=0,U=P.length;I<U;I++)P[I]!==E[I]&&(n.disableVertexAttribArray(I),P[I]=0)}function A(E,P,I,U,D,W,F){F===!0?n.vertexAttribIPointer(E,P,I,D,W):n.vertexAttribPointer(E,P,I,U,D,W)}function S(E,P,I,U){v();let D=U.attributes,W=I.getAttributes(),F=P.defaultAttributeValues;for(let z in W){let G=W[z];if(G.location>=0){let $=D[z];if($===void 0&&(z==="instanceMatrix"&&E.instanceMatrix&&($=E.instanceMatrix),z==="instanceColor"&&E.instanceColor&&($=E.instanceColor)),$!==void 0){let nt=$.normalized,ut=$.itemSize,Pt=t.get($);if(Pt===void 0)continue;let J=Pt.buffer,vt=Pt.type,It=Pt.bytesPerElement,Wt=vt===n.INT||vt===n.UNSIGNED_INT||$.gpuType===pu;if($.isInterleavedBufferAttribute){let wt=$.data,$t=wt.isInterleavedBuffer===!0?wt.stride:wt.itemSize,qe=$.offset;if(wt.isInstancedInterleavedBuffer||wt.isInstancedBufferAttribute){for(let jt=0;jt<G.locationSize;jt++)m(G.location+jt,wt.meshPerAttribute);E.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=wt.meshPerAttribute*wt.count)}else for(let jt=0;jt<G.locationSize;jt++)x(G.location+jt);n.bindBuffer(n.ARRAY_BUFFER,J);for(let jt=0;jt<G.locationSize;jt++)A(G.location+jt,ut/G.locationSize,vt,nt,$t*It,(qe+ut/G.locationSize*jt)*It,Wt)}else{if($.isInstancedBufferAttribute){for(let wt=0;wt<G.locationSize;wt++)m(G.location+wt,$.meshPerAttribute);E.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let wt=0;wt<G.locationSize;wt++)x(G.location+wt);n.bindBuffer(n.ARRAY_BUFFER,J);for(let wt=0;wt<G.locationSize;wt++)A(G.location+wt,ut/G.locationSize,vt,nt,ut*It,ut/G.locationSize*wt*It,Wt)}}else if(F!==void 0){let nt=F[z];if(nt!==void 0)switch(nt.length){case 2:n.vertexAttrib2fv(G.location,nt);break;case 3:n.vertexAttrib3fv(G.location,nt);break;case 4:n.vertexAttrib4fv(G.location,nt);break;default:n.vertexAttrib1fv(G.location,nt)}}}}b()}function T(){M();for(let E in i){let P=i[E];for(let I in P){let U=P[I];for(let D in U){let W=U[D];for(let F in W)h(W[F].object),delete W[F];delete U[D]}}delete i[E]}}function _(E){if(i[E.id]===void 0)return;let P=i[E.id];for(let I in P){let U=P[I];for(let D in U){let W=U[D];for(let F in W)h(W[F].object),delete W[F];delete U[D]}}delete i[E.id]}function g(E){for(let P in i){let I=i[P];for(let U in I){let D=I[U];if(D[E.id]===void 0)continue;let W=D[E.id];for(let F in W)h(W[F].object),delete W[F];delete D[E.id]}}}function y(E){for(let P in i){let I=i[P],U=E.isInstancedMesh===!0?E.id:0,D=I[U];if(D!==void 0){for(let W in D){let F=D[W];for(let z in F)h(F[z].object),delete F[z];delete D[W]}delete I[U],Object.keys(I).length===0&&delete i[P]}}}function M(){w(),o=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:M,resetDefaultState:w,dispose:T,releaseStatesOfGeometry:_,releaseStatesOfObject:y,releaseStatesOfProgram:g,initAttributes:v,enableAttribute:x,disableUnusedAttributes:b}}function RS(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];e.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function PS(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(g){return!(g!==cs&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){let y=g===ls&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==Ri&&g!==Hi&&!y&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(ne("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&ne("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&ne("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),A=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),_=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:x,maxAttributes:m,maxVertexUniforms:b,maxVaryings:A,maxFragmentUniforms:S,maxSamples:T,samples:_}}function IS(n){let t=this,e=null,i=0,s=!1,r=!1,o=new os,a=new oe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||i!==0||s;return s=u,i=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,v=f.clipIntersection,x=f.clipShadows,m=n.get(f);if(!s||p===null||p.length===0||r&&!x)r?h(null):c();else{let b=r?0:i,A=b*4,S=m.clippingState||null;l.value=S,S=h(p,u,A,d);for(let T=0;T!==A;++T)S[T]=e[T];m.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,u,d,p){let v=f!==null?f.length:0,x=null;if(v!==0){if(x=l.value,p!==!0||x===null){let m=d+v*4,b=u.matrixWorldInverse;a.getNormalMatrix(b),(x===null||x.length<m)&&(x=new Float32Array(m));for(let A=0,S=d;A!==v;++A,S+=4)o.copy(f[A]).applyMatrix4(b,a),o.normal.toArray(x,S),x[S+3]=o.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,x}}var Kx=256,LS=3,NS=20,gv=256,xv=16,DS=3,US=new k,FS=new Le,ef=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Qu(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=US}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(FS));let x=new ga(i,s,h);return x.position.copy(a),x.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=p,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Kx,Ku(t))}_fromTexture(t,e){t.mapping===tr||t.mapping===Dr?this._setSize(t.image.length===0?Kx:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=tf(t,!1,!1),i=Math.log2(t)-LS;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=tf(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=kS(),this._integrationMaterial=OS());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/xv);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-DS)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(gv*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=BS());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function kS(){return wa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${gv}u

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
	`)}function OS(){return wa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:xv}},`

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
	`)}function BS(){return wa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${NS}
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
	`)}function zS(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,d=!1){return u==null?null:d?o(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===Wl||d===ql)if(t.has(u)){let p=t.get(u).texture;return a(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let v=new tc(p.height);return v.fromEquirectangularTexture(n,u),t.set(u,v),u.addEventListener("dispose",c),a(v.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,p=d===Wl||d===ql,v=d===tr||d===Dr;if(p||v){let x=e.get(u),m=x!==void 0?x.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return i===null&&(i=new ef(n)),x=p?i.fromEquirectangular(u,x):i.fromCubemap(u,x),x.texture.pmremVersion=u.pmremVersion,e.set(u,x),x.texture;if(x!==void 0)return x.texture;{let b=u.image;return p&&b&&b.height>0||v&&b&&l(b)?(i===null&&(i=new ef(n)),x=p?i.fromEquirectangular(u):i.fromCubemap(u),x.texture.pmremVersion=u.pmremVersion,e.set(u,x),u.addEventListener("dispose",h),x.texture):null}}}return u}function a(u,d){return d===Wl?u.mapping=tr:d===ql&&(u.mapping=Dr),u}function l(u){let d=0,p=6;for(let v=0;v<p;v++)u[v]!==void 0&&d++;return d===p}function c(u){let d=u.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function GS(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&ws("WebGLRenderer: "+i+" extension not supported."),s}}}function VS(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let x in p.attributes)t.remove(p.attributes[x]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let v=r.get(p);v&&(t.remove(v),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),e.memory.geometries++),v}function h(p){let v=p.attributes;for(let x in v)t.update(v[x],n.ARRAY_BUFFER)}function f(p){let v=p.index,x=p.attributes.position,m=0;if(x===void 0)return;let b=v!==null?v.count:x.count-1,A=x.count>=65535?El:Al,S=new A(Math.ceil(b/3)*6,1),T=S.array;if(v!==null){let g=v.array;m=v.version;for(let y=0,M=0;y<b;y+=3){let w=g[y+0],E=g[y+1],P=g[y+2];T[M++]=w,T[M++]=E,T[M++]=E,T[M++]=P,T[M++]=P,T[M++]=w}}else{m=x.version;for(let g=0,y=0;g<b;g+=3){let M=g+0,w=g+1,E=g+2;T[y++]=M,T[y++]=w,T[y++]=w,T[y++]=E,T[y++]=E,T[y++]=M}}S.version=m;let _=r.get(p);_&&t.remove(_),r.set(p,S)}function u(p){let v=r.get(p);if(v){let x=p.index;x!==null&&v.version<x.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in s){let v=s[p].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function HS(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){n.drawElements(i,u,r,f*o),e.update(u,i,1)}function c(f,u,d){d!==0&&(n.drawElementsInstanced(i,u,r,f*o,d),e.update(u,i,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,f,0,d);let v=0;for(let x=0;x<d;x++)v+=u[x];e.update(v,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function WS(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:te("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function qS(n,t,e){let i=new WeakMap,s=new nn;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==f){let M=function(){g.dispose(),i.delete(a),a.removeEventListener("dispose",M)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],A=0;d===!0&&(A=1),p===!0&&(A=2),v===!0&&(A=3);let S=a.attributes.position.count*A,T=1;S>t.maxTextureSize&&(T=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let _=new Float32Array(S*T*4*f),g=new wl(_,S,T,f);g.type=Hi,g.needsUpdate=!0;let y=A*4;for(let w=0;w<f;w++){let E=x[w],P=m[w],I=b[w],U=S*T*4*w;for(let D=0;D<E.count;D++){let W=D*y;d===!0&&(s.fromBufferAttribute(E,D),_[U+W+0]=s.x,_[U+W+1]=s.y,_[U+W+2]=s.z,_[U+W+3]=0),p===!0&&(s.fromBufferAttribute(P,D),_[U+W+4]=s.x,_[U+W+5]=s.y,_[U+W+6]=s.z,_[U+W+7]=0),v===!0&&(s.fromBufferAttribute(I,D),_[U+W+8]=s.x,_[U+W+9]=s.y,_[U+W+10]=s.z,_[U+W+11]=I.itemSize===4?s.w:1)}}u={count:f,texture:g,size:new ct(S,T)},i.set(a,u),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function XS(n,t,e,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var YS={[Vp]:"LINEAR_TONE_MAPPING",[Hp]:"REINHARD_TONE_MAPPING",[Wp]:"CINEON_TONE_MAPPING",[qp]:"ACES_FILMIC_TONE_MAPPING",[Yp]:"AGX_TONE_MAPPING",[$p]:"NEUTRAL_TONE_MAPPING",[Xp]:"CUSTOM_TONE_MAPPING"};function $S(n,t,e,i,s,r){let o=new ri(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new we;h.setAttribute("position",new Ot([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ot([0,2,0,0,2,0],2));let f=new Qh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ke(h,f),d=new ma(-1,1,1,-1,0,1),p=null,v=null,x=!1,m,b=null,A=[],S=!1,T=performance.now();this.setSize=function(_,g){o.setSize(_,g),a!==null&&a.setSize(_,g),l!==null&&l.setSize(_,g);for(let y=0;y<A.length;y++){let M=A[y];M.setSize&&M.setSize(_,g)}},this.setEffects=function(_){A=_,S=A.length>0&&A[0].isRenderPass===!0;let g=o.width,y=o.height;A.length>0&&a===null&&(a=new ri(g,y,{type:ls,depthBuffer:!1,stencilBuffer:!1}),l=new ri(g,y,{type:ls,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&A.some(w=>w.needsDepthTexture===!0);M!==(o.depthTexture!==null)&&(M===!0&&c===null&&(c=new js(g,y),r===!0&&(c.format=Cs,c.type=To)),o.dispose(),o.depthTexture=M?c:null,o.resolveDepthBuffer=M,o.storeMultisampledDepthBuffer=M);for(let w=0;w<A.length;w++){let E=A[w];E.setSize&&E.setSize(g,y),M&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(c)}},this.begin=function(_,g){if(x||_.toneMapping===Es&&A.length===0)return!1;if(b=g,g!==null){let y=g.width,M=g.height;(o.width!==y||o.height!==M)&&this.setSize(y,M)}return S===!1&&_.setRenderTarget(o),m=_.toneMapping,_.toneMapping=Es,!0},this.hasRenderPass=function(){return S},this.end=function(_){_.toneMapping=m,x=!0;let g=performance.now(),y=(g-T)/1e3;T=g;let M=o,w=a;for(let E=0;E<A.length;E++){let P=A[E];P.enabled!==!1&&(P.render(_,w,M,y),P.needsSwap!==!1&&(M=w,w=w===a?l:a))}if(p!==_.outputColorSpace||v!==_.toneMapping){p=_.outputColorSpace,v=_.toneMapping,f.defines={},Ae.getTransfer(p)===ze&&(f.defines.SRGB_TRANSFER="");let E=YS[v];E&&(f.defines[E]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=M.texture,_.setRenderTarget(b),_.render(u,d),b=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var vv=new di,yv=new js(1,1),_v=new Rl(1),bv=new wl,Mv=new Hh,wv=new Cl,Jx=[],jx=[],Qx=new Float32Array(16),tv=new Float32Array(9),ev=new Float32Array(4);function Sa(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Jx[s];if(r===void 0&&(r=new Float32Array(s),Jx[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function In(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ln(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function sf(n,t){let e=jx[t];e===void 0&&(e=new Int32Array(t),jx[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function ZS(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function KS(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(In(e,t))return;n.uniform2fv(this.addr,t),Ln(e,t)}}function JS(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(In(e,t))return;n.uniform3fv(this.addr,t),Ln(e,t)}}function jS(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(In(e,t))return;n.uniform4fv(this.addr,t),Ln(e,t)}}function QS(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(In(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ln(e,t)}else{if(In(e,i))return;ev.set(i),n.uniformMatrix2fv(this.addr,!1,ev),Ln(e,i)}}function t3(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(In(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ln(e,t)}else{if(In(e,i))return;tv.set(i),n.uniformMatrix3fv(this.addr,!1,tv),Ln(e,i)}}function e3(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(In(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ln(e,t)}else{if(In(e,i))return;Qx.set(i),n.uniformMatrix4fv(this.addr,!1,Qx),Ln(e,i)}}function n3(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function i3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(In(e,t))return;n.uniform2iv(this.addr,t),Ln(e,t)}}function s3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(In(e,t))return;n.uniform3iv(this.addr,t),Ln(e,t)}}function r3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(In(e,t))return;n.uniform4iv(this.addr,t),Ln(e,t)}}function o3(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function a3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(In(e,t))return;n.uniform2uiv(this.addr,t),Ln(e,t)}}function l3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(In(e,t))return;n.uniform3uiv(this.addr,t),Ln(e,t)}}function c3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(In(e,t))return;n.uniform4uiv(this.addr,t),Ln(e,t)}}function rf(n){return n.version===0&&(n.compareFunction=o0,n.needsUpdate=!0),n}function h3(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=rf(yv):r=vv,e.setTexture2D(t||r,s)}function u3(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Mv,s)}function f3(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=rf(_v):r=wv,e.setTextureCube(t||r,s)}function d3(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||bv,s)}function p3(n){switch(n){case 5126:return ZS;case 35664:return KS;case 35665:return JS;case 35666:return jS;case 35674:return QS;case 35675:return t3;case 35676:return e3;case 5124:case 35670:return n3;case 35667:case 35671:return i3;case 35668:case 35672:return s3;case 35669:case 35673:return r3;case 5125:return o3;case 36294:return a3;case 36295:return l3;case 36296:return c3;case 35678:case 36198:case 36298:case 36306:case 35682:return h3;case 35679:case 36299:case 36307:return u3;case 35680:case 36300:case 36308:case 36293:return f3;case 36289:case 36303:case 36311:case 36292:return d3}}function m3(n,t){n.uniform1fv(this.addr,t)}function g3(n,t){let e=Sa(t,this.size,2);n.uniform2fv(this.addr,e)}function x3(n,t){let e=Sa(t,this.size,3);n.uniform3fv(this.addr,e)}function v3(n,t){let e=Sa(t,this.size,4);n.uniform4fv(this.addr,e)}function y3(n,t){let e=Sa(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function _3(n,t){let e=Sa(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function b3(n,t){let e=Sa(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function M3(n,t){n.uniform1iv(this.addr,t)}function w3(n,t){n.uniform2iv(this.addr,t)}function S3(n,t){n.uniform3iv(this.addr,t)}function T3(n,t){n.uniform4iv(this.addr,t)}function A3(n,t){n.uniform1uiv(this.addr,t)}function E3(n,t){n.uniform2uiv(this.addr,t)}function C3(n,t){n.uniform3uiv(this.addr,t)}function R3(n,t){n.uniform4uiv(this.addr,t)}function P3(n,t,e){let i=this.cache,s=t.length,r=sf(e,s);In(i,r)||(n.uniform1iv(this.addr,r),Ln(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=rf(yv):o=vv;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function I3(n,t,e){let i=this.cache,s=t.length,r=sf(e,s);In(i,r)||(n.uniform1iv(this.addr,r),Ln(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Mv,r[o])}function L3(n,t,e){let i=this.cache,s=t.length,r=sf(e,s);In(i,r)||(n.uniform1iv(this.addr,r),Ln(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=rf(_v):o=wv;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function N3(n,t,e){let i=this.cache,s=t.length,r=sf(e,s);In(i,r)||(n.uniform1iv(this.addr,r),Ln(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||bv,r[o])}function D3(n){switch(n){case 5126:return m3;case 35664:return g3;case 35665:return x3;case 35666:return v3;case 35674:return y3;case 35675:return _3;case 35676:return b3;case 5124:case 35670:return M3;case 35667:case 35671:return w3;case 35668:case 35672:return S3;case 35669:case 35673:return T3;case 5125:return A3;case 36294:return E3;case 36295:return C3;case 36296:return R3;case 35678:case 36198:case 36298:case 36306:case 35682:return P3;case 35679:case 36299:case 36307:return I3;case 35680:case 36300:case 36308:case 36293:return L3;case 36289:case 36303:case 36311:case 36292:return N3}}var y0=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=p3(e.type)}},_0=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=D3(e.type)}},b0=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},g0=/(\w+)(\])?(\[|\.)?/g;function nv(n,t){n.seq.push(t),n.map[t.id]=t}function U3(n,t,e){let i=n.name,s=i.length;for(g0.lastIndex=0;;){let r=g0.exec(i),o=g0.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){nv(e,c===void 0?new y0(a,n,t):new _0(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new b0(a),nv(e,f)),e=f}}}var Ma=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);U3(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function iv(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var F3=37297,k3=0;function O3(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var sv=new oe;function B3(n){Ae._getMatrix(sv,Ae.workingColorSpace,n);let t=`mat3( ${sv.elements.map(e=>e.toFixed(4))} )`;switch(Ae.getTransfer(n)){case _l:return[t,"LinearTransferOETF"];case ze:return[t,"sRGBTransferOETF"];default:return ne("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function rv(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+O3(n.getShaderSource(t),a)}else return r}function z3(n,t){let e=B3(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var G3={[Vp]:"Linear",[Hp]:"Reinhard",[Wp]:"Cineon",[qp]:"ACESFilmic",[Yp]:"AgX",[$p]:"Neutral",[Xp]:"Custom"};function V3(n,t){let e=G3[t];return e===void 0?(ne("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ju=new k;function H3(){Ae.getLuminanceCoefficients(ju);let n=ju.x.toFixed(4),t=ju.y.toFixed(4),e=ju.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function W3(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ql).join(`
`)}function q3(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function X3(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Ql(n){return n!==""}function ov(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function av(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Y3=/^[ \t]*#include +<([\w\d./]+)>/gm;function M0(n){return n.replace(Y3,$3)}function $3(n,t){let e=ge[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return M0(e)}var Z3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lv(n){return n.replace(Z3,K3)}function K3(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function cv(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var J3={[Hl]:"SHADOWMAP_TYPE_PCF",[xa]:"SHADOWMAP_TYPE_VSM"};function j3(n){return J3[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Q3={[Dr]:"ENVMAP_MODE_REFRACTION"};function tT(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Q3[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var eT={[Gp]:"ENVMAP_BLENDING_MULTIPLY",[wx]:"ENVMAP_BLENDING_MIX",[Sx]:"ENVMAP_BLENDING_ADD"};function nT(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":eT[n.combine]||"ENVMAP_BLENDING_NONE"}function iT(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=j3(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=tT(e),f=nT(e),u=W3(e),d=q3(r),p=s.createProgram(),v,x,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Ql).join(`
`),v.length>0&&(v+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Ql).join(`
`),x.length>0&&(x+=`
`)):(v=[cv(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ql).join(`
`),x=[cv(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Es?"#define TONE_MAPPING":"",e.toneMapping!==Es?ge.tonemapping_pars_fragment:"",e.toneMapping!==Es?V3("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ge.colorspace_pars_fragment,z3("linearToOutputTexel",e.outputColorSpace),H3(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ql).join(`
`)),o=M0(o),o=ov(o,e),o=av(o,e),a=M0(a),a=ov(a,e),a=av(a,e),o=lv(o),a=lv(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,x=["#define varying in",e.glslVersion===l0?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===l0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let b=m+v+o,A=m+x+a,S=iv(s,s.VERTEX_SHADER,b),T=iv(s,s.FRAGMENT_SHADER,A);s.attachShader(p,S),s.attachShader(p,T),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function _(w){if(n.debug.checkShaderErrors){let E=s.getProgramInfoLog(p)||"",P=s.getShaderInfoLog(S)||"",I=s.getShaderInfoLog(T)||"",U=E.trim(),D=P.trim(),W=I.trim(),F=!0,z=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(F=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,S,T);else{let G=rv(s,S,"vertex"),$=rv(s,T,"fragment");te("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+U+`
`+G+`
`+$)}else U!==""?ne("WebGLProgram: Program Info Log:",U):(D===""||W==="")&&(z=!1);z&&(w.diagnostics={runnable:F,programLog:U,vertexShader:{log:D,prefix:v},fragmentShader:{log:W,prefix:x}})}s.deleteShader(S),s.deleteShader(T),g=new Ma(s,p),y=X3(s,p)}let g;this.getUniforms=function(){return g===void 0&&_(this),g};let y;this.getAttributes=function(){return y===void 0&&_(this),y};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(p,F3)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=k3++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=T,this}var sT=0,w0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new S0(t),e.set(t,i)),i}},S0=class{constructor(t){this.id=sT++,this.code=t,this.usedTimes=0}};function rT(n){return n===Rs||n===Kl||n===Jl}function oT(n,t,e,i,s,r){let o=new Sl,a=new w0,l=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(g){return l.add(g),g===0?"uv":`uv${g}`}function p(g,y,M,w,E,P){let I=w.fog,U=E.geometry,D=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?w.environment:null,W=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,F=t.get(g.envMap||D,W),z=u[g.type],G=i.precision;g.precision!==null&&(G=i.getMaxPrecision(g.precision),G!==g.precision&&ne("WebGLProgram.getParameters:",g.precision,"not supported, using",G,"instead."));let $=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,nt=$!==void 0?$.length:0,ut=0;U.morphAttributes.position!==void 0&&(ut=1),U.morphAttributes.normal!==void 0&&(ut=2),U.morphAttributes.color!==void 0&&(ut=3);let Pt,J,vt,It;if(z){let At=Is[z];Pt=At.vertexShader,J=At.fragmentShader}else{Pt=g.vertexShader,J=g.fragmentShader;let At=a.getVertexShaderStage(g),me=a.getFragmentShaderStage(g);a.update(g,At,me),vt=At.id,It=me.id}let Wt=n.getRenderTarget(),wt=n.state.buffers.depth.getReversed(),$t=E.isInstancedMesh===!0,qe=E.isBatchedMesh===!0,jt=!!g.map,ve=!!g.matcap,Pe=!!F,it=Pe&&F.isPMREMTexture===!0,gt=!!g.aoMap,ft=!!g.lightMap,Lt=!!g.bumpMap&&g.wireframe===!1,Mt=!!g.normalMap,he=!!g.displacementMap,qt=!!g.emissiveMap,_e=!!g.metalnessMap,Se=!!g.roughnessMap,Ne=g.anisotropy>0,H=g.clearcoat>0,bn=g.diffuseRoughness>0,be=g.dispersion>0,Xe=g.retroreflectivity>0,dt=g.iridescence>0,mn=g.sheen>0,Qt=g.transmission>0,re=Ne&&!!g.anisotropyMap,L=H&&!!g.clearcoatMap,C=H&&!!g.clearcoatNormalMap,X=H&&!!g.clearcoatRoughnessMap,ot=bn&&!!g.diffuseRoughnessMap,et=dt&&!!g.iridescenceMap,pt=dt&&!!g.iridescenceThicknessMap,yt=mn&&!!g.sheenColorMap,Q=mn&&!!g.sheenRoughnessMap,tt=!!g.specularMap,xt=!!g.specularColorMap,Nt=!!g.specularIntensityMap,O=Qt&&!!g.transmissionMap,j=Qt&&!!g.thicknessMap,at=!!g.gradientMap,ht=!!g.alphaMap,St=g.alphaTest>0,Tt=!!g.alphaHash,ee=!!g.extensions,lt=Es;g.toneMapped&&(Wt===null||Wt.isXRRenderTarget===!0)&&(lt=n.toneMapping);let pe=it?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,Ht={shaderID:z,shaderType:g.type,shaderName:g.name,vertexShader:Pt,fragmentShader:J,defines:g.defines,customVertexShaderID:vt,customFragmentShaderID:It,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:G,batching:qe,batchingColor:qe&&E._colorsTexture!==null,instancing:$t,instancingColor:$t&&E.instanceColor!==null,instancingMorph:$t&&E.morphTexture!==null,outputColorSpace:Wt===null?n.outputColorSpace:Wt.isXRRenderTarget===!0?Wt.texture.colorSpace:Ae.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:jt,matcap:ve,envMap:Pe,envMapMode:Pe&&F.mapping,envMapPMREM:it,envMapMaxLod:it?pe.length-1:null,envMapSize:it?pe[0].width:null,aoMap:gt,lightMap:ft,bumpMap:Lt,normalMap:Mt,displacementMap:he,emissiveMap:qt,normalMapObjectSpace:Mt&&g.normalMapType===Ex,normalMapTangentSpace:Mt&&g.normalMapType===i0,packedNormalMap:Mt&&g.normalMapType===i0&&rT(g.normalMap.format),metalnessMap:_e,roughnessMap:Se,anisotropy:Ne,anisotropyMap:re,clearcoat:H,clearcoatMap:L,clearcoatNormalMap:C,clearcoatRoughnessMap:X,diffuseRoughness:bn,diffuseRoughnessMap:ot,dispersion:be,retroreflection:Xe,iridescence:dt,iridescenceMap:et,iridescenceThicknessMap:pt,sheen:mn,sheenColorMap:yt,sheenRoughnessMap:Q,specularMap:tt,specularColorMap:xt,specularIntensityMap:Nt,transmission:Qt,transmissionMap:O,thicknessMap:j,gradientMap:at,opaque:g.transparent===!1&&g.blending===va&&g.alphaToCoverage===!1,alphaMap:ht,alphaTest:St,alphaHash:Tt,combine:g.combine,mapUv:jt&&d(g.map.channel),aoMapUv:gt&&d(g.aoMap.channel),lightMapUv:ft&&d(g.lightMap.channel),bumpMapUv:Lt&&d(g.bumpMap.channel),normalMapUv:Mt&&d(g.normalMap.channel),displacementMapUv:he&&d(g.displacementMap.channel),emissiveMapUv:qt&&d(g.emissiveMap.channel),metalnessMapUv:_e&&d(g.metalnessMap.channel),roughnessMapUv:Se&&d(g.roughnessMap.channel),anisotropyMapUv:re&&d(g.anisotropyMap.channel),clearcoatMapUv:L&&d(g.clearcoatMap.channel),clearcoatNormalMapUv:C&&d(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&d(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ot&&d(g.diffuseRoughnessMap.channel),iridescenceMapUv:et&&d(g.iridescenceMap.channel),iridescenceThicknessMapUv:pt&&d(g.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&d(g.sheenColorMap.channel),sheenRoughnessMapUv:Q&&d(g.sheenRoughnessMap.channel),specularMapUv:tt&&d(g.specularMap.channel),specularColorMapUv:xt&&d(g.specularColorMap.channel),specularIntensityMapUv:Nt&&d(g.specularIntensityMap.channel),transmissionMapUv:O&&d(g.transmissionMap.channel),thicknessMapUv:j&&d(g.thicknessMap.channel),alphaMapUv:ht&&d(g.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Mt||Ne),vertexNormals:!!U.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:E.isPoints===!0&&!!U.attributes.uv&&(jt||ht),fog:!!I,useFog:g.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||U.attributes.normal===void 0&&Mt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:wt,skinning:E.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:ut,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:P.filter(At=>At.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&M.length>0,shadowMapType:n.shadowMap.type,toneMapping:lt,decodeVideoTexture:jt&&g.map.isVideoTexture===!0&&Ae.getTransfer(g.map.colorSpace)===ze,decodeVideoTextureEmissive:qt&&g.emissiveMap.isVideoTexture===!0&&Ae.getTransfer(g.emissiveMap.colorSpace)===ze,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===oi,flipSided:g.side===qn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:ee&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ee&&g.extensions.multiDraw===!0||qe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Ht.vertexUv1s=l.has(1),Ht.vertexUv2s=l.has(2),Ht.vertexUv3s=l.has(3),l.clear(),Ht}function v(g){let y=[];if(g.shaderID?y.push(g.shaderID):(y.push(g.customVertexShaderID),y.push(g.customFragmentShaderID)),g.defines!==void 0)for(let M in g.defines)y.push(M),y.push(g.defines[M]);return g.isRawShaderMaterial===!1&&(x(y,g),m(y,g)),y.push(g.customProgramCacheKey),y.join()}function x(g,y){g.push(y.precision),g.push(y.outputColorSpace),g.push(y.envMapMode),g.push(y.envMapPMREM),g.push(y.envMapMaxLod),g.push(y.envMapSize),g.push(y.mapUv),g.push(y.alphaMapUv),g.push(y.lightMapUv),g.push(y.aoMapUv),g.push(y.bumpMapUv),g.push(y.normalMapUv),g.push(y.displacementMapUv),g.push(y.emissiveMapUv),g.push(y.metalnessMapUv),g.push(y.roughnessMapUv),g.push(y.anisotropyMapUv),g.push(y.clearcoatMapUv),g.push(y.clearcoatNormalMapUv),g.push(y.clearcoatRoughnessMapUv),g.push(y.diffuseRoughnessMapUv),g.push(y.iridescenceMapUv),g.push(y.iridescenceThicknessMapUv),g.push(y.sheenColorMapUv),g.push(y.sheenRoughnessMapUv),g.push(y.specularMapUv),g.push(y.specularColorMapUv),g.push(y.specularIntensityMapUv),g.push(y.transmissionMapUv),g.push(y.thicknessMapUv),g.push(y.combine),g.push(y.fogExp2),g.push(y.sizeAttenuation),g.push(y.morphTargetsCount),g.push(y.numSunLights),g.push(y.numDirLights),g.push(y.numPointLights),g.push(y.numSpotLights),g.push(y.numSpotLightMaps),g.push(y.numHemiLights),g.push(y.numRectAreaLights),g.push(y.numSunLightShadows),g.push(y.numDirLightShadows),g.push(y.numPointLightShadows),g.push(y.numSpotLightShadows),g.push(y.numSpotLightShadowsWithMaps),g.push(y.numLightProbeGrids),g.push(y.shadowMapType),g.push(y.toneMapping),g.push(y.numClippingPlanes),g.push(y.numClipIntersection),g.push(y.depthPacking)}function m(g,y){o.disableAll(),y.instancing&&o.enable(0),y.instancingColor&&o.enable(1),y.instancingMorph&&o.enable(2),y.matcap&&o.enable(3),y.envMap&&o.enable(4),y.normalMapObjectSpace&&o.enable(5),y.normalMapTangentSpace&&o.enable(6),y.clearcoat&&o.enable(7),y.iridescence&&o.enable(8),y.alphaTest&&o.enable(9),y.vertexColors&&o.enable(10),y.vertexAlphas&&o.enable(11),y.vertexUv1s&&o.enable(12),y.vertexUv2s&&o.enable(13),y.vertexUv3s&&o.enable(14),y.vertexTangents&&o.enable(15),y.anisotropy&&o.enable(16),y.alphaHash&&o.enable(17),y.batching&&o.enable(18),y.dispersion&&o.enable(19),y.retroreflection&&o.enable(24),y.diffuseRoughness&&o.enable(25),y.batchingColor&&o.enable(20),y.gradientMap&&o.enable(21),y.packedNormalMap&&o.enable(22),y.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),y.numLightProbeGrids>0&&o.enable(22),y.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function b(g){let y=u[g.type],M;if(y){let w=Is[y];M=Wx.clone(w.uniforms)}else M=g.uniforms;return M}function A(g,y){let M=h.get(y);return M!==void 0?++M.usedTimes:(M=new iT(n,y,g,s),c.push(M),h.set(y,M)),M}function S(g){if(--g.usedTimes===0){let y=c.indexOf(g);c[y]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function T(g){a.remove(g)}function _(){a.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:b,acquireProgram:A,releaseProgram:S,releaseShaderCache:T,programs:c,dispose:_}}function aT(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function lT(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function hv(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function uv(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function a(u,d,p,v,x,m){let b=n[t];return b===void 0?(b={id:u.id,object:u,geometry:d,material:p,materialVariant:o(u),groupOrder:v,renderOrder:u.renderOrder,z:x,group:m},n[t]=b):(b.id=u.id,b.object=u,b.geometry=d,b.material=p,b.materialVariant=o(u),b.groupOrder=v,b.renderOrder=u.renderOrder,b.z=x,b.group=m),t++,b}function l(u,d,p,v,x,m,b){b.reversedDepth===!0&&(x=-x);let A=a(u,d,p,v,x,m);p.transmission>0?i.push(A):p.transparent===!0?s.push(A):e.push(A)}function c(u,d,p,v,x,m){let b=a(u,d,p,v,x,m);p.transmission>0?i.unshift(b):p.transparent===!0?s.unshift(b):e.unshift(b)}function h(u,d){e.length>1&&e.sort(u||lT),i.length>1&&i.sort(d||hv),s.length>1&&s.sort(d||hv)}function f(){for(let u=t,d=n.length;u<d;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function cT(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new uv,n.set(i,[o])):s>=r.length?(o=new uv,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function hT(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new k,color:new Le};break;case"SpotLight":e={position:new k,direction:new k,color:new Le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new Le,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new Le,groundColor:new Le};break;case"RectAreaLight":e={color:new Le,position:new k,halfWidth:new k,halfHeight:new k};break}return n[t.id]=e,e}}}function uT(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var fT=0;function dT(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function pT(n){let t=new hT,e=uT(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new k,r=new Bt,o=new Bt;function a(c){let h=0,f=0,u=0,d=0,p=0,v=0,x=0,m=0,b=0,A=0,S=0,T=0,_=0,g=0,y=0,M=0;c.sort(dT);for(let E=0,P=c.length;E<P;E++){let I=c[E],U=I.color,D=I.intensity,W=I.distance,F=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Rs?F=I.shadow.map.texture:F=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=U.r*D,f+=U.g*D,u+=U.b*D;else if(I.isSunLight){let z=t.get(I);if(z.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let G=I.shadow,$=e.get(I);$.shadowIntensity=G.intensity,$.shadowBias=G.bias,$.shadowNormalBias=G.normalBias,$.shadowRadius=G.radius,$.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),i.sunShadow[p]=$,i.sunShadowMap[p]=F;let nt=G.getViewportCount();for(let ut=0;ut<nt;ut++)i.sunShadowMatrix[v+ut]=G.getMatrix(ut),i.sunShadowCascade[v+ut]=G._cascadeData[ut];v+=nt,p++}i.sun[d]=z,d++}else if(I.isDirectionalLight){let z=t.get(I);if(z.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let G=I.shadow,$=e.get(I);$.shadowIntensity=G.intensity,$.shadowBias=G.bias,$.shadowNormalBias=G.normalBias,$.shadowRadius=G.radius,$.shadowMapSize=G.mapSize,i.directionalShadow[x]=$,i.directionalShadowMap[x]=F,i.directionalShadowMatrix[x]=I.shadow.matrix,T++}i.directional[x]=z,x++}else if(I.isSpotLight){let z=t.get(I);z.position.setFromMatrixPosition(I.matrixWorld),z.color.copy(U).multiplyScalar(D),z.distance=W,z.coneCos=Math.cos(I.angle),z.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),z.decay=I.decay,i.spot[b]=z;let G=I.shadow;if(I.map&&(i.spotLightMap[y]=I.map,y++,G.updateMatrices(I),I.castShadow&&M++),i.spotLightMatrix[b]=G.matrix,I.castShadow){let $=e.get(I);$.shadowIntensity=G.intensity,$.shadowBias=G.bias,$.shadowNormalBias=G.normalBias,$.shadowRadius=G.radius,$.shadowMapSize=G.mapSize,i.spotShadow[b]=$,i.spotShadowMap[b]=F,g++}b++}else if(I.isRectAreaLight){let z=t.get(I);z.color.copy(U).multiplyScalar(D),z.halfWidth.set(I.width*.5,0,0),z.halfHeight.set(0,I.height*.5,0),i.rectArea[A]=z,A++}else if(I.isPointLight){let z=t.get(I);if(z.color.copy(I.color).multiplyScalar(I.intensity),z.distance=I.distance,z.decay=I.decay,I.castShadow){let G=I.shadow,$=e.get(I);$.shadowIntensity=G.intensity,$.shadowBias=G.bias,$.shadowNormalBias=G.normalBias,$.shadowRadius=G.radius,$.shadowMapSize=G.mapSize,$.shadowCameraNear=G.camera.near,$.shadowCameraFar=G.camera.far,i.pointShadow[m]=$,i.pointShadowMap[m]=F,i.pointShadowMatrix[m]=I.shadow.matrix,_++}i.point[m]=z,m++}else if(I.isHemisphereLight){let z=t.get(I);z.skyColor.copy(I.color).multiplyScalar(D),z.groundColor.copy(I.groundColor).multiplyScalar(D),i.hemi[S]=z,S++}}A>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Et.LTC_FLOAT_1,i.rectAreaLTC2=Et.LTC_FLOAT_2):(i.rectAreaLTC1=Et.LTC_HALF_1,i.rectAreaLTC2=Et.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let w=i.hash;(w.sunLength!==d||w.directionalLength!==x||w.pointLength!==m||w.spotLength!==b||w.rectAreaLength!==A||w.hemiLength!==S||w.numSunShadows!==p||w.numDirectionalShadows!==T||w.numPointShadows!==_||w.numSpotShadows!==g||w.numSpotMaps!==y)&&(i.sun.length=d,i.directional.length=x,i.spot.length=b,i.rectArea.length=A,i.point.length=m,i.hemi.length=S,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=_,i.pointShadowMap.length=_,i.pointShadowMatrix.length=_,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+y-M,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=M,w.sunLength=d,w.directionalLength=x,w.pointLength=m,w.spotLength=b,w.rectAreaLength=A,w.hemiLength=S,w.numSunShadows=p,w.numDirectionalShadows=T,w.numPointShadows=_,w.numSpotShadows=g,w.numSpotMaps=y,i.version=fT++)}function l(c,h){let f=0,u=0,d=0,p=0,v=0,x=0,m=h.matrixWorldInverse;for(let b=0,A=c.length;b<A;b++){let S=c[b];if(S.isSunLight){let T=i.sun[f];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(m),f++}else if(S.isDirectionalLight){let T=i.directional[u];T.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),u++}else if(S.isSpotLight){let T=i.spot[p];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),p++}else if(S.isRectAreaLight){let T=i.rectArea[v];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(m),o.identity(),r.copy(S.matrixWorld),r.premultiply(m),o.extractRotation(r),T.halfWidth.set(S.width*.5,0,0),T.halfHeight.set(0,S.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),v++}else if(S.isPointLight){let T=i.point[d];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(m),d++}else if(S.isHemisphereLight){let T=i.hemi[x];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:i}}function fv(n){let t=new pT(n),e=[],i=[],s=[];function r(f){h.camera=f,e.length=0,i.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){i.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function mT(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new fv(n),t.set(s,[a])):r>=o.length?(a=new fv(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var gT=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xT=`uniform sampler2D shadow_pass;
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
}`,vT=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],yT=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],dv=new Bt,jl=new k,x0=new k;function _T(n,t,e){let i=new Ks,s=new ct,r=new ct,o=new nn,a=new tu,l=new eu,c={},h=e.maxTextureSize,f={[Nr]:qn,[qn]:Nr,[oi]:oi},u=new mi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:gT,fragmentShader:xT}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new we;p.setAttribute("position",new Hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ke(p,u),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hl;let m=this.type;this.render=function(_,g,y){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||_.length===0)return;this.type===sx&&(ne("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Hl);let M=n.getRenderTarget(),w=n.getActiveCubeFace(),E=n.getActiveMipmapLevel(),P=n.state;P.setBlending(Mo),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let I=m!==this.type;I&&g.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(D=>D.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,D=_.length;U<D;U++){let W=_[U],F=W.shadow;if(F===void 0){ne("WebGLShadowMap:",W,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let z=F.getFrameExtents();s.multiply(z),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/z.x),s.x=r.x*z.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/z.y),s.y=r.y*z.y,F.mapSize.y=r.y));let G=n.state.buffers.depth.getReversed();if(F.camera._reversedDepth=G,F.map===null||I===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===xa){if(W.isPointLight){ne("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new ri(s.x,s.y,{format:Rs,type:ls,minFilter:Rn,magFilter:Rn,generateMipmaps:!1}),F.map.texture.name=W.name+".shadowMap",F.map.depthTexture=new js(s.x,s.y,Hi),F.map.depthTexture.name=W.name+".shadowMapDepth",F.map.depthTexture.format=Ss,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=$e,F.map.depthTexture.magFilter=$e}else W.isPointLight?(F.map=new tc(s.x),F.map.depthTexture=new Rl(s.x,as)):(F.map=new ri(s.x,s.y),F.map.depthTexture=new js(s.x,s.y,as)),F.map.depthTexture.name=W.name+".shadowMap",F.map.depthTexture.format=Ss,this.type===Hl?(F.map.depthTexture.compareFunction=G?r0:s0,F.map.depthTexture.minFilter=Rn,F.map.depthTexture.magFilter=Rn):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=$e,F.map.depthTexture.magFilter=$e);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);let $=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();W.isPointLight!==!0&&F.updateMatrices(W,y);let nt=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:y.layers;for(let ut=0;ut<$;ut++){let Pt=F.getCamera(ut);if(W.isPointLight){let J=F.camera,vt=F.matrix,It=W.distance||J.far;It!==J.far&&(J.far=It,J.updateProjectionMatrix()),jl.setFromMatrixPosition(W.matrixWorld),J.position.copy(jl),x0.copy(J.position),x0.add(vT[ut]),J.up.copy(yT[ut]),J.lookAt(x0),J.updateMatrixWorld(),vt.makeTranslation(-jl.x,-jl.y,-jl.z),dv.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),F._frustum.setFromProjectionMatrix(dv,J.coordinateSystem,J.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)n.setRenderTarget(F.map,ut),n.clear();else{ut===0&&(n.setRenderTarget(F.map),n.clear());let J=F.getViewport(ut);o.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),P.viewport(o)}i=F.getFrustum(ut),S(g,y,Pt,W,nt,this.type)}F.isPointLightShadow!==!0&&this.type===xa&&b(F,y),F.needsUpdate=!1}m=this.type,x.needsUpdate=!1,n.setRenderTarget(M,w,E)};function b(_,g){let y=t.update(v);u.defines.VSM_SAMPLES!==_.blurSamples&&(u.defines.VSM_SAMPLES=_.blurSamples,d.defines.VSM_SAMPLES=_.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),_.mapPass===null?_.mapPass=new ri(s.x,s.y,{format:Rs,type:ls}):(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)&&_.mapPass.setSize(_.map.width,_.map.height),u.uniforms.shadow_pass.value=_.map.depthTexture,u.uniforms.resolution.value.set(_.map.width,_.map.height),u.uniforms.radius.value=_.radius,n.setRenderTarget(_.mapPass),n.clear(),n.renderBufferDirect(g,null,y,u,v,null),d.uniforms.shadow_pass.value=_.mapPass.texture,d.uniforms.resolution.value.set(_.map.width,_.map.height),d.uniforms.radius.value=_.radius,n.setRenderTarget(_.map),n.clear(),n.renderBufferDirect(g,null,y,d,v,null)}function A(_,g,y,M){let w=null,E=y.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(E!==void 0)w=E;else if(w=y.isPointLight===!0?l:a,n.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let P=w.uuid,I=g.uuid,U=c[P];U===void 0&&(U={},c[P]=U);let D=U[I];D===void 0&&(D=w.clone(),U[I]=D,g.addEventListener("dispose",T)),w=D}if(w.visible=g.visible,w.wireframe=g.wireframe,M===xa?w.side=g.shadowSide!==null?g.shadowSide:g.side:w.side=g.shadowSide!==null?g.shadowSide:f[g.side],w.alphaMap=g.alphaMap,w.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,w.map=g.map,w.clipShadows=g.clipShadows,w.clippingPlanes=g.clippingPlanes,w.clipIntersection=g.clipIntersection,w.displacementMap=g.displacementMap,w.displacementScale=g.displacementScale,w.displacementBias=g.displacementBias,w.wireframeLinewidth=g.wireframeLinewidth,w.linewidth=g.linewidth,y.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let P=n.properties.get(w);P.light=y}return w}function S(_,g,y,M,w,E){if(_.visible===!1)return;if(_.layers.test(w)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&E===xa)&&(!_.frustumCulled||_.intersectsFrustum(i))){_.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,_.matrixWorld);let U=t.update(_),D=_.material;if(Array.isArray(D)){let W=U.groups;for(let F=0,z=W.length;F<z;F++){let G=W[F],$=D[G.materialIndex];if($&&$.visible){let nt=A(_,$,M,E);_.onBeforeShadow(n,_,g,y,U,nt,G),n.renderBufferDirect(y,null,U,nt,_,G),_.onAfterShadow(n,_,g,y,U,nt,G)}}}else if(D.visible){let W=A(_,D,M,E);_.onBeforeShadow(n,_,g,y,U,W,null),n.renderBufferDirect(y,null,U,W,_,null),_.onAfterShadow(n,_,g,y,U,W,null)}}let I=_.children;for(let U=0,D=I.length;U<D;U++)S(I[U],g,y,M,w,E)}function T(_){_.target.removeEventListener("dispose",T);for(let y in c){let M=c[y],w=_.target.uuid;w in M&&(M[w].dispose(),delete M[w])}}}function bT(n,t){function e(){let O=!1,j=new nn,at=null,ht=new nn(0,0,0,0);return{setMask:function(St){at!==St&&!O&&(n.colorMask(St,St,St,St),at=St)},setLocked:function(St){O=St},setClear:function(St,Tt,ee,lt,pe){pe===!0&&(St*=lt,Tt*=lt,ee*=lt),j.set(St,Tt,ee,lt),ht.equals(j)===!1&&(n.clearColor(St,Tt,ee,lt),ht.copy(j))},reset:function(){O=!1,at=null,ht.set(-1,0,0,0)}}}function i(){let O=!1,j=!1,at=null,ht=null,St=null;return{setReversed:function(Tt){if(j!==Tt){let ee=t.get("EXT_clip_control");Tt?ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.ZERO_TO_ONE_EXT):ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.NEGATIVE_ONE_TO_ONE_EXT),j=Tt;let lt=St;St=null,this.setClear(lt)}},getReversed:function(){return j},setTest:function(Tt){Tt?wt(n.DEPTH_TEST):$t(n.DEPTH_TEST)},setMask:function(Tt){at!==Tt&&!O&&(n.depthMask(Tt),at=Tt)},setFunc:function(Tt){if(j&&(Tt=Ox[Tt]),ht!==Tt){switch(Tt){case Ph:n.depthFunc(n.NEVER);break;case Ih:n.depthFunc(n.ALWAYS);break;case Lh:n.depthFunc(n.LESS);break;case oa:n.depthFunc(n.LEQUAL);break;case Nh:n.depthFunc(n.EQUAL);break;case Dh:n.depthFunc(n.GEQUAL);break;case Uh:n.depthFunc(n.GREATER);break;case Fh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ht=Tt}},setLocked:function(Tt){O=Tt},setClear:function(Tt){St!==Tt&&(St=Tt,j&&(Tt=1-Tt),n.clearDepth(Tt))},reset:function(){O=!1,at=null,ht=null,St=null,j=!1}}}function s(){let O=!1,j=null,at=null,ht=null,St=null,Tt=null,ee=null,lt=null,pe=null;return{setTest:function(Ht){O||(Ht?wt(n.STENCIL_TEST):$t(n.STENCIL_TEST))},setMask:function(Ht){j!==Ht&&!O&&(n.stencilMask(Ht),j=Ht)},setFunc:function(Ht,At,me){(at!==Ht||ht!==At||St!==me)&&(n.stencilFunc(Ht,At,me),at=Ht,ht=At,St=me)},setOp:function(Ht,At,me){(Tt!==Ht||ee!==At||lt!==me)&&(n.stencilOp(Ht,At,me),Tt=Ht,ee=At,lt=me)},setLocked:function(Ht){O=Ht},setClear:function(Ht){pe!==Ht&&(n.clearStencil(Ht),pe=Ht)},reset:function(){O=!1,j=null,at=null,ht=null,St=null,Tt=null,ee=null,lt=null,pe=null}}}let r=new e,o=new i,a=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,p=[],v=null,x=!1,m=null,b=null,A=null,S=null,T=null,_=null,g=null,y=new Le(0,0,0),M=0,w=!1,E=null,P=null,I=null,U=null,D=null,W=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,z=0,G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(G)[1]),F=z>=1):G.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),F=z>=2);let $=null,nt={},ut=n.getParameter(n.SCISSOR_BOX),Pt=n.getParameter(n.VIEWPORT),J=new nn().fromArray(ut),vt=new nn().fromArray(Pt);function It(O,j,at,ht){let St=new Uint8Array(4),Tt=n.createTexture();n.bindTexture(O,Tt),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ee=0;ee<at;ee++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(j,0,n.RGBA,1,1,ht,0,n.RGBA,n.UNSIGNED_BYTE,St):n.texImage2D(j+ee,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,St);return Tt}let Wt={};Wt[n.TEXTURE_2D]=It(n.TEXTURE_2D,n.TEXTURE_2D,1),Wt[n.TEXTURE_CUBE_MAP]=It(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Wt[n.TEXTURE_2D_ARRAY]=It(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Wt[n.TEXTURE_3D]=It(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),wt(n.DEPTH_TEST),o.setFunc(oa),Mt(!1),he(Up),wt(n.CULL_FACE),ft(Mo);function wt(O){h[O]!==!0&&(n.enable(O),h[O]=!0)}function $t(O){h[O]!==!1&&(n.disable(O),h[O]=!1)}function qe(O,j){return O===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===j&&u[n.READ_FRAMEBUFFER]===j?!1:(n.bindFramebuffer(n.FRAMEBUFFER,j),u[n.DRAW_FRAMEBUFFER]=j,u[n.READ_FRAMEBUFFER]=j,!0):u[O]===j?!1:(n.bindFramebuffer(O,j),u[O]=j,!0)}function jt(O){return O===n.FRAMEBUFFER&&(O=n.DRAW_FRAMEBUFFER),u[O]||null}function ve(O,j){let at=p,ht=!1;if(O){at=d.get(j),at===void 0&&(at=[],d.set(j,at));let St=O.textures;if(at.length!==St.length||at[0]!==n.COLOR_ATTACHMENT0){for(let Tt=0,ee=St.length;Tt<ee;Tt++)at[Tt]=n.COLOR_ATTACHMENT0+Tt;at.length=St.length,ht=!0}}else at[0]!==n.BACK&&(at[0]=n.BACK,ht=!0);ht&&n.drawBuffers(at)}function Pe(O){return v!==O?(n.useProgram(O),v=O,!0):!1}let it={[wo]:n.FUNC_ADD,[ox]:n.FUNC_SUBTRACT,[ax]:n.FUNC_REVERSE_SUBTRACT};it[lx]=n.MIN,it[cx]=n.MAX;let gt={[hx]:n.ZERO,[ux]:n.ONE,[fx]:n.SRC_COLOR,[Bp]:n.SRC_ALPHA,[vx]:n.SRC_ALPHA_SATURATE,[gx]:n.DST_COLOR,[px]:n.DST_ALPHA,[dx]:n.ONE_MINUS_SRC_COLOR,[zp]:n.ONE_MINUS_SRC_ALPHA,[xx]:n.ONE_MINUS_DST_COLOR,[mx]:n.ONE_MINUS_DST_ALPHA,[yx]:n.CONSTANT_COLOR,[_x]:n.ONE_MINUS_CONSTANT_COLOR,[bx]:n.CONSTANT_ALPHA,[Mx]:n.ONE_MINUS_CONSTANT_ALPHA};function ft(O,j,at,ht,St,Tt,ee,lt,pe,Ht){if(O===Mo){x===!0&&($t(n.BLEND),x=!1);return}if(x===!1&&(wt(n.BLEND),x=!0),O!==rx){if(O!==m||Ht!==w){if((b!==wo||T!==wo)&&(n.blendEquation(n.FUNC_ADD),b=wo,T=wo),Ht)switch(O){case va:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Fp:n.blendFunc(n.ONE,n.ONE);break;case kp:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Op:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:te("WebGLState: Invalid blending: ",O);break}else switch(O){case va:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Fp:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case kp:te("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Op:te("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:te("WebGLState: Invalid blending: ",O);break}A=null,S=null,_=null,g=null,y.set(0,0,0),M=0,m=O,w=Ht}return}St=St||j,Tt=Tt||at,ee=ee||ht,(j!==b||St!==T)&&(n.blendEquationSeparate(it[j],it[St]),b=j,T=St),(at!==A||ht!==S||Tt!==_||ee!==g)&&(n.blendFuncSeparate(gt[at],gt[ht],gt[Tt],gt[ee]),A=at,S=ht,_=Tt,g=ee),(lt.equals(y)===!1||pe!==M)&&(n.blendColor(lt.r,lt.g,lt.b,pe),y.copy(lt),M=pe),m=O,w=!1}function Lt(O,j){O.side===oi?$t(n.CULL_FACE):wt(n.CULL_FACE);let at=O.side===qn;j&&(at=!at),Mt(at),O.blending===va&&O.transparent===!1?ft(Mo):ft(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let ht=O.stencilWrite;a.setTest(ht),ht&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),_e(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?wt(n.SAMPLE_ALPHA_TO_COVERAGE):$t(n.SAMPLE_ALPHA_TO_COVERAGE)}function Mt(O){E!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),E=O)}function he(O){O!==nx?(wt(n.CULL_FACE),O!==P&&(O===Up?n.cullFace(n.BACK):O===ix?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):$t(n.CULL_FACE),P=O}function qt(O){O!==I&&(F&&n.lineWidth(O),I=O)}function _e(O,j,at){O?(wt(n.POLYGON_OFFSET_FILL),(U!==j||D!==at)&&(U=j,D=at,o.getReversed()&&(j=-j,at=-at),n.polygonOffset(j,at))):$t(n.POLYGON_OFFSET_FILL)}function Se(O){O?wt(n.SCISSOR_TEST):$t(n.SCISSOR_TEST)}function Ne(O){O===void 0&&(O=n.TEXTURE0+W-1),$!==O&&(n.activeTexture(O),$=O)}function H(O,j,at){at===void 0&&($===null?at=n.TEXTURE0+W-1:at=$);let ht=nt[at];ht===void 0&&(ht={type:void 0,texture:void 0},nt[at]=ht),(ht.type!==O||ht.texture!==j)&&($!==at&&(n.activeTexture(at),$=at),n.bindTexture(O,j||Wt[O]),ht.type=O,ht.texture=j)}function bn(){let O=nt[$];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function be(){try{n.compressedTexImage2D(...arguments)}catch(O){te("WebGLState:",O)}}function Xe(){try{n.compressedTexImage3D(...arguments)}catch(O){te("WebGLState:",O)}}function dt(){try{n.texSubImage2D(...arguments)}catch(O){te("WebGLState:",O)}}function mn(){try{n.texSubImage3D(...arguments)}catch(O){te("WebGLState:",O)}}function Qt(){try{n.compressedTexSubImage2D(...arguments)}catch(O){te("WebGLState:",O)}}function re(){try{n.compressedTexSubImage3D(...arguments)}catch(O){te("WebGLState:",O)}}function L(){try{n.texStorage2D(...arguments)}catch(O){te("WebGLState:",O)}}function C(){try{n.texStorage3D(...arguments)}catch(O){te("WebGLState:",O)}}function X(){try{n.texImage2D(...arguments)}catch(O){te("WebGLState:",O)}}function ot(){try{n.texImage3D(...arguments)}catch(O){te("WebGLState:",O)}}function et(O){return f[O]!==void 0?f[O]:n.getParameter(O)}function pt(O,j){f[O]!==j&&(n.pixelStorei(O,j),f[O]=j)}function yt(O){J.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),J.copy(O))}function Q(O){vt.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),vt.copy(O))}function tt(O,j){let at=c.get(j);at===void 0&&(at=new WeakMap,c.set(j,at));let ht=at.get(O);ht===void 0&&(ht=n.getUniformBlockIndex(j,O.name),n.uniformBlockBinding(j,ht,ht),at.set(O,ht))}function xt(O,j,at){let St=c.get(j).get(O);l[St]!==at&&(n.bindBufferBase(n.UNIFORM_BUFFER,St,at),l[St]=at)}function Nt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},f={},$=null,nt={},u={},l={},d=new WeakMap,p=[],v=null,x=!1,m=null,b=null,A=null,S=null,T=null,_=null,g=null,y=new Le(0,0,0),M=0,w=!1,E=null,P=null,I=null,U=null,D=null,J.set(0,0,n.canvas.width,n.canvas.height),vt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:wt,disable:$t,bindFramebuffer:qe,getBoundFramebuffer:jt,drawBuffers:ve,useProgram:Pe,setBlending:ft,setMaterial:Lt,setFlipSided:Mt,setCullFace:he,setLineWidth:qt,setPolygonOffset:_e,setScissorTest:Se,activeTexture:Ne,bindTexture:H,unbindTexture:bn,compressedTexImage2D:be,compressedTexImage3D:Xe,texImage2D:X,texImage3D:ot,pixelStorei:pt,getParameter:et,updateUBOMapping:tt,uniformBlockBinding:xt,texStorage2D:L,texStorage3D:C,texSubImage2D:dt,texSubImage3D:mn,compressedTexSubImage2D:Qt,compressedTexSubImage3D:re,scissor:yt,viewport:Q,reset:Nt}}function MT(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ct,h=new WeakMap,f=new Set,u,d=new WeakMap,p=new Set,v=new FinalizationRegistry(L=>p.delete(L)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(L,C){return x?new OffscreenCanvas(L,C):Ml("canvas")}function b(L,C,X){let ot=1,et=re(L);if((et.width>X||et.height>X)&&(ot=X/Math.max(et.width,et.height)),ot<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let pt=Math.floor(ot*et.width),yt=Math.floor(ot*et.height);u===void 0&&(u=m(pt,yt));let Q=C?m(pt,yt):u;return Q.width=pt,Q.height=yt,Q.getContext("2d").drawImage(L,0,0,pt,yt),ne("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+pt+"x"+yt+")."),Q}else return"data"in L&&ne("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),L;return L}function A(L){return L.type===Hi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function S(L){n.generateMipmap(L)}function T(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(L,C,X,ot,et,pt=!1){if(L!==null){if(n[L]!==void 0)return n[L];ne("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let yt;ot&&(yt=t.get("EXT_texture_norm16"),yt||ne("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=C;if(C===n.RED&&(X===n.FLOAT&&(Q=n.R32F),X===n.HALF_FLOAT&&(Q=n.R16F),X===n.UNSIGNED_BYTE&&(Q=n.R8),X===n.UNSIGNED_SHORT&&yt&&(Q=yt.R16_EXT),X===n.SHORT&&yt&&(Q=yt.R16_SNORM_EXT)),C===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(Q=n.R8UI),X===n.UNSIGNED_SHORT&&(Q=n.R16UI),X===n.UNSIGNED_INT&&(Q=n.R32UI),X===n.BYTE&&(Q=n.R8I),X===n.SHORT&&(Q=n.R16I),X===n.INT&&(Q=n.R32I)),C===n.RG&&(X===n.FLOAT&&(Q=n.RG32F),X===n.HALF_FLOAT&&(Q=n.RG16F),X===n.UNSIGNED_BYTE&&(Q=n.RG8),X===n.UNSIGNED_SHORT&&yt&&(Q=yt.RG16_EXT),X===n.SHORT&&yt&&(Q=yt.RG16_SNORM_EXT)),C===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(Q=n.RG8UI),X===n.UNSIGNED_SHORT&&(Q=n.RG16UI),X===n.UNSIGNED_INT&&(Q=n.RG32UI),X===n.BYTE&&(Q=n.RG8I),X===n.SHORT&&(Q=n.RG16I),X===n.INT&&(Q=n.RG32I)),C===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),X===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),X===n.UNSIGNED_INT&&(Q=n.RGB32UI),X===n.BYTE&&(Q=n.RGB8I),X===n.SHORT&&(Q=n.RGB16I),X===n.INT&&(Q=n.RGB32I)),C===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),X===n.UNSIGNED_INT&&(Q=n.RGBA32UI),X===n.BYTE&&(Q=n.RGBA8I),X===n.SHORT&&(Q=n.RGBA16I),X===n.INT&&(Q=n.RGBA32I)),C===n.RGB&&(X===n.UNSIGNED_SHORT&&yt&&(Q=yt.RGB16_EXT),X===n.SHORT&&yt&&(Q=yt.RGB16_SNORM_EXT),X===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),X===n.UNSIGNED_INT_10F_11F_11F_REV&&(Q=n.R11F_G11F_B10F)),C===n.RGBA){let tt=pt?_l:Ae.getTransfer(et);X===n.FLOAT&&(Q=n.RGBA32F),X===n.HALF_FLOAT&&(Q=n.RGBA16F),X===n.UNSIGNED_BYTE&&(Q=tt===ze?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT&&yt&&(Q=yt.RGBA16_EXT),X===n.SHORT&&yt&&(Q=yt.RGBA16_SNORM_EXT),X===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function g(L,C){let X;return L?C===null||C===as||C===To?X=n.DEPTH24_STENCIL8:C===Hi?X=n.DEPTH32F_STENCIL8:C===ya&&(X=n.DEPTH24_STENCIL8,ne("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===as||C===To?X=n.DEPTH_COMPONENT24:C===Hi?X=n.DEPTH_COMPONENT32F:C===ya&&(X=n.DEPTH_COMPONENT16),X}function y(L,C){return A(L)===!0||L.isFramebufferTexture&&L.minFilter!==$e&&L.minFilter!==Rn?Math.log2(Math.max(C.width,C.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?C.mipmaps.length:1}function M(L){let C=new WeakRef(L);i.get(L).__ref=C,p.add(C),v.register(L,C,C)}function w(L){let C=i.get(L).__ref;C!==void 0&&(p.delete(C),v.unregister(C))}function E(L){I(L.target)}function P(L){U(L.target)}function I(L){L.removeEventListener("dispose",E),w(L),W(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&f.delete(L)}function U(L){L.removeEventListener("dispose",P),w(L),z(L)}function D(){for(let L of p){let C=L.deref();C!==void 0&&(C.isRenderTarget===!0?U(C):I(C))}p.clear(),f.clear()}function W(L){let C=i.get(L);if(C.__webglInit===void 0)return;let X=L.source,ot=d.get(X);if(ot){let et=ot[C.__cacheKey];et.usedTimes--,et.usedTimes===0&&F(L),Object.keys(ot).length===0&&d.delete(X)}i.remove(L)}function F(L){let C=i.get(L);n.deleteTexture(C.__webglTexture);let X=L.source,ot=d.get(X);delete ot[C.__cacheKey],o.memory.textures--}function z(L){let C=i.get(L);C.__depthDisposeCallback&&C.__depthDisposeCallback();let X=L.depthTexture;if(X&&X.renderTarget===L&&I(X),L.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(C.__webglFramebuffer[et]))for(let pt=0;pt<C.__webglFramebuffer[et].length;pt++)n.deleteFramebuffer(C.__webglFramebuffer[et][pt]);else n.deleteFramebuffer(C.__webglFramebuffer[et]);C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer[et])}else{if(Array.isArray(C.__webglFramebuffer))for(let et=0;et<C.__webglFramebuffer.length;et++)n.deleteFramebuffer(C.__webglFramebuffer[et]);else n.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&n.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let et=0;et<C.__webglColorRenderbuffer.length;et++)C.__webglColorRenderbuffer[et]&&n.deleteRenderbuffer(C.__webglColorRenderbuffer[et]);C.__webglDepthRenderbuffer&&n.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let ot=L.textures;for(let et=0,pt=ot.length;et<pt;et++){let yt=i.get(ot[et]);yt.__webglTexture&&(n.deleteTexture(yt.__webglTexture),o.memory.textures--),i.remove(ot[et])}i.remove(L)}let G=0;function $(){G=0}function nt(){return G}function ut(L){G=L}function Pt(){let L=G;return L>=s.maxTextures&&ne("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,L}function J(L){let C=[];return C.push(L.wrapS),C.push(L.wrapT),C.push(L.wrapR||0),C.push(L.magFilter),C.push(L.minFilter),C.push(L.anisotropy),C.push(L.internalFormat),C.push(L.format),C.push(L.type),C.push(L.generateMipmaps),C.push(L.mipmapsAutoUpdate),C.push(L.premultiplyAlpha),C.push(L.flipY),C.push(L.unpackAlignment),C.push(L.colorSpace),C.join()}function vt(L,C){let X=i.get(L);if(L.isVideoTexture&&mn(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&X.__version!==L.version){let ot=L.image;if(ot===null)ne("WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)ne("WebGLRenderer: Texture marked for update but image is incomplete");else{ft(X,L,C);return}}else L.isExternalTexture&&(X.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+C)}function It(L,C){let X=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&X.__version!==L.version){ft(X,L,C);return}else L.isExternalTexture&&(X.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+C)}function Wt(L,C){let X=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&X.__version!==L.version){ft(X,L,C);return}e.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+C)}function wt(L,C){let X=i.get(L);if(L.version>0&&X.__version!==L.version){Lt(X,L,C);return}e.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+C)}let $t={[kh]:n.REPEAT,[Ms]:n.CLAMP_TO_EDGE,[Oh]:n.MIRRORED_REPEAT},qe={[$e]:n.NEAREST,[du]:n.NEAREST_MIPMAP_NEAREST,[Kp]:n.NEAREST_MIPMAP_LINEAR,[Rn]:n.LINEAR,[Tx]:n.LINEAR_MIPMAP_NEAREST,[So]:n.LINEAR_MIPMAP_LINEAR},jt={[Rx]:n.NEVER,[o0]:n.ALWAYS,[Px]:n.LESS,[s0]:n.LEQUAL,[Ix]:n.EQUAL,[r0]:n.GEQUAL,[Lx]:n.GREATER,[Nx]:n.NOTEQUAL};function ve(L,C){let X=C.magFilter,ot=C.minFilter;if(C.type===Hi&&C.format!==Ss&&C.format!==Cs&&t.has("OES_texture_float_linear")===!1&&((X!==$e||ot!==$e&&ot!==du)&&ws("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),X=$e,ot=ot!==$e&&ot!==Rn&&C.mipmaps.length>0?du:$e),n.texParameteri(L,n.TEXTURE_WRAP_S,$t[C.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,$t[C.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,$t[C.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,qe[X]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,qe[ot]),C.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,jt[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===$e||C.minFilter!==Kp&&C.minFilter!==So||C.type===Hi&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){let et=t.get("EXT_texture_filter_anisotropic");n.texParameterf(L,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function Pe(L,C){let X=!1;L.__webglInit===void 0&&(L.__webglInit=!0,C.addEventListener("dispose",E),M(C));let ot=C.source,et=d.get(ot);et===void 0&&(et={},d.set(ot,et));let pt=J(C);if(pt!==L.__cacheKey){et[pt]===void 0&&(et[pt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,X=!0),et[pt].usedTimes++;let yt=et[L.__cacheKey];yt!==void 0&&(et[L.__cacheKey].usedTimes--,yt.usedTimes===0&&F(C)),L.__cacheKey=pt,L.__webglTexture=et[pt].texture}return X}function it(L,C,X){return Math.floor(Math.floor(L/X)/C)}function gt(L,C,X,ot){let pt=L.updateRanges;if(pt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,C.width,C.height,X,ot,C.data);else{pt.sort((Nt,O)=>Nt.start-O.start);let yt=0;for(let Nt=1;Nt<pt.length;Nt++){let O=pt[yt],j=pt[Nt],at=O.start+O.count,ht=it(j.start,C.width,4),St=it(O.start,C.width,4);j.start<=at+1&&ht===St&&it(j.start+j.count-1,C.width,4)===ht?O.count=Math.max(O.count,j.start+j.count-O.start):(++yt,pt[yt]=j)}pt.length=yt+1;let Q=e.getParameter(n.UNPACK_ROW_LENGTH),tt=e.getParameter(n.UNPACK_SKIP_PIXELS),xt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,C.width);for(let Nt=0,O=pt.length;Nt<O;Nt++){let j=pt[Nt],at=Math.floor(j.start/4),ht=Math.ceil(j.count/4),St=at%C.width,Tt=Math.floor(at/C.width),ee=ht,lt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,St),e.pixelStorei(n.UNPACK_SKIP_ROWS,Tt),e.texSubImage2D(n.TEXTURE_2D,0,St,Tt,ee,lt,X,ot,C.data)}L.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,Q),e.pixelStorei(n.UNPACK_SKIP_PIXELS,tt),e.pixelStorei(n.UNPACK_SKIP_ROWS,xt)}}function ft(L,C,X){let ot=n.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(ot=n.TEXTURE_2D_ARRAY),C.isData3DTexture&&(ot=n.TEXTURE_3D);let et=Pe(L,C),pt=C.source;e.bindTexture(ot,L.__webglTexture,n.TEXTURE0+X);let yt=i.get(pt);if(pt.version!==yt.__version||et===!0){if(e.activeTexture(n.TEXTURE0+X),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let lt=Ae.getPrimaries(Ae.workingColorSpace),pe=C.colorSpace===er?null:Ae.getPrimaries(C.colorSpace),Ht=C.colorSpace===er||lt===pe?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ht)}e.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment);let tt=b(C.image,!1,s.maxTextureSize);tt=Qt(C,tt);let xt=r.convert(C.format,C.colorSpace),Nt=r.convert(C.type),O=_(C.internalFormat,xt,Nt,C.normalized,C.colorSpace,C.isVideoTexture);ve(ot,C);let j,at=C.mipmaps,ht=C.isVideoTexture!==!0,St=yt.__version===void 0||et===!0,Tt=pt.dataReady,ee=y(C,tt);if(C.isDepthTexture)O=g(C.format===Cs,C.type),St&&(ht?e.texStorage2D(n.TEXTURE_2D,1,O,tt.width,tt.height):e.texImage2D(n.TEXTURE_2D,0,O,tt.width,tt.height,0,xt,Nt,null));else if(C.isDataTexture)if(at.length>0){ht&&St&&e.texStorage2D(n.TEXTURE_2D,ee,O,at[0].width,at[0].height);for(let lt=0,pe=at.length;lt<pe;lt++)j=at[lt],ht?Tt&&e.texSubImage2D(n.TEXTURE_2D,lt,0,0,j.width,j.height,xt,Nt,j.data):e.texImage2D(n.TEXTURE_2D,lt,O,j.width,j.height,0,xt,Nt,j.data);C.generateMipmaps=!1}else ht?(St&&e.texStorage2D(n.TEXTURE_2D,ee,O,tt.width,tt.height),Tt&&gt(C,tt,xt,Nt)):e.texImage2D(n.TEXTURE_2D,0,O,tt.width,tt.height,0,xt,Nt,tt.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){ht&&St&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ee,O,at[0].width,at[0].height,tt.depth);for(let lt=0,pe=at.length;lt<pe;lt++)if(j=at[lt],C.format!==cs)if(xt!==null)if(ht){if(Tt)if(C.layerUpdates.size>0){let Ht=m0(j.width,j.height,C.format,C.type);for(let At of C.layerUpdates){let me=j.data.subarray(At*Ht/j.data.BYTES_PER_ELEMENT,(At+1)*Ht/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,lt,0,0,At,j.width,j.height,1,xt,me)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,lt,0,0,0,j.width,j.height,tt.depth,xt,j.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,lt,O,j.width,j.height,tt.depth,0,j.data,0,0);else ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ht?Tt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,lt,0,0,0,j.width,j.height,tt.depth,xt,Nt,j.data):e.texImage3D(n.TEXTURE_2D_ARRAY,lt,O,j.width,j.height,tt.depth,0,xt,Nt,j.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{ht&&St&&e.texStorage2D(n.TEXTURE_2D,ee,O,at[0].width,at[0].height);for(let lt=0,pe=at.length;lt<pe;lt++)j=at[lt],C.format!==cs?xt!==null?ht?Tt&&e.compressedTexSubImage2D(n.TEXTURE_2D,lt,0,0,j.width,j.height,xt,j.data):e.compressedTexImage2D(n.TEXTURE_2D,lt,O,j.width,j.height,0,j.data):ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ht?Tt&&e.texSubImage2D(n.TEXTURE_2D,lt,0,0,j.width,j.height,xt,Nt,j.data):e.texImage2D(n.TEXTURE_2D,lt,O,j.width,j.height,0,xt,Nt,j.data)}else if(C.isDataArrayTexture)if(ht){if(St&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ee,O,tt.width,tt.height,tt.depth),Tt)if(C.layerUpdates.size>0){let lt=m0(tt.width,tt.height,C.format,C.type);for(let pe of C.layerUpdates){let Ht=tt.data.subarray(pe*lt/tt.data.BYTES_PER_ELEMENT,(pe+1)*lt/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,pe,tt.width,tt.height,1,xt,Nt,Ht)}C.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,xt,Nt,tt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,O,tt.width,tt.height,tt.depth,0,xt,Nt,tt.data);else if(C.isData3DTexture)ht?(St&&e.texStorage3D(n.TEXTURE_3D,ee,O,tt.width,tt.height,tt.depth),Tt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,xt,Nt,tt.data)):e.texImage3D(n.TEXTURE_3D,0,O,tt.width,tt.height,tt.depth,0,xt,Nt,tt.data);else if(C.isFramebufferTexture){if(St)if(ht)e.texStorage2D(n.TEXTURE_2D,ee,O,tt.width,tt.height);else{let lt=tt.width,pe=tt.height;for(let Ht=0;Ht<ee;Ht++)e.texImage2D(n.TEXTURE_2D,Ht,O,lt,pe,0,xt,Nt,null),lt>>=1,pe>>=1}}else if(C.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let lt=n.canvas;if(lt.getAttribute("content")!=="drawable"&&lt.setAttribute("content","drawable"),tt.hasAttribute("drawable")||tt.setAttribute("drawable",""),tt.parentNode!==lt){lt.appendChild(tt),f.add(C),lt.onpaint=me=>{let Mn=me.changedElements;for(let ts of f)Mn.includes(ts.image)&&(ts.needsUpdate=!0)},lt.requestPaint();return}let pe;try{pe=lt.getElementImageDefaultSize(tt)}catch(me){if(me.name!=="InvalidStateError")throw me;lt.requestPaint();return}let Ht=Math.ceil(pe.width),At=Math.ceil(pe.height);if(Ht===0||At===0)return;(St||L.__width!==Ht||L.__height!==At)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ht,At,0,n.RGBA,n.UNSIGNED_BYTE,null),L.__width=Ht,L.__height=At),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,tt,{width:Ht,height:At}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(at.length>0){if(ht&&St){let lt=re(at[0]);e.texStorage2D(n.TEXTURE_2D,ee,O,lt.width,lt.height)}for(let lt=0,pe=at.length;lt<pe;lt++)j=at[lt],ht?Tt&&e.texSubImage2D(n.TEXTURE_2D,lt,0,0,xt,Nt,j):e.texImage2D(n.TEXTURE_2D,lt,O,xt,Nt,j);C.generateMipmaps=!1}else if(ht){if(St){let lt=re(tt);e.texStorage2D(n.TEXTURE_2D,ee,O,lt.width,lt.height)}Tt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,xt,Nt,tt)}else e.texImage2D(n.TEXTURE_2D,0,O,xt,Nt,tt);A(C)&&C.mipmapsAutoUpdate===!0&&S(ot),yt.__version=pt.version,C.onUpdate&&C.onUpdate(C)}L.__version=C.version}function Lt(L,C,X){if(C.image.length!==6)return;let ot=Pe(L,C),et=C.source;e.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+X);let pt=i.get(et);if(et.version!==pt.__version||ot===!0){e.activeTexture(n.TEXTURE0+X);let yt=Ae.getPrimaries(Ae.workingColorSpace),Q=C.colorSpace===er?null:Ae.getPrimaries(C.colorSpace),tt=C.colorSpace===er||yt===Q?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let xt=C.isCompressedTexture||C.image[0].isCompressedTexture,Nt=C.image[0]&&C.image[0].isDataTexture,O=[];for(let At=0;At<6;At++)!xt&&!Nt?O[At]=b(C.image[At],!0,s.maxCubemapSize):O[At]=Nt?C.image[At].image:C.image[At],O[At]=Qt(C,O[At]);let j=O[0],at=r.convert(C.format,C.colorSpace),ht=r.convert(C.type),St=_(C.internalFormat,at,ht,C.normalized,C.colorSpace),Tt=C.isVideoTexture!==!0,ee=pt.__version===void 0||ot===!0,lt=et.dataReady,pe=y(C,j);ve(n.TEXTURE_CUBE_MAP,C);let Ht;if(C.isDepthTexture){if(St=g(C.format===Cs,C.type),ee)if(Tt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,St,j.width,j.height);else for(let At=0;At<6;At++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,St,j.width,j.height,0,at,ht,null)}else if(xt){Tt&&ee&&e.texStorage2D(n.TEXTURE_CUBE_MAP,pe,St,j.width,j.height);for(let At=0;At<6;At++){Ht=O[At].mipmaps;for(let me=0;me<Ht.length;me++){let Mn=Ht[me];C.format!==cs?at!==null?Tt?lt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,me,0,0,Mn.width,Mn.height,at,Mn.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,me,St,Mn.width,Mn.height,0,Mn.data):ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Tt?lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,me,0,0,Mn.width,Mn.height,at,ht,Mn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,me,St,Mn.width,Mn.height,0,at,ht,Mn.data)}}}else{if(Ht=C.mipmaps,Tt&&ee){Ht.length>0&&pe++;let At=re(O[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,pe,St,At.width,At.height)}for(let At=0;At<6;At++)if(Nt){Tt?lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,O[At].width,O[At].height,at,ht,O[At].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,St,O[At].width,O[At].height,0,at,ht,O[At].data);for(let me=0;me<Ht.length;me++){let ts=Ht[me].image[At].image;Tt?lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,me+1,0,0,ts.width,ts.height,at,ht,ts.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,me+1,St,ts.width,ts.height,0,at,ht,ts.data)}}else{Tt?lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,at,ht,O[At]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,St,at,ht,O[At]);for(let me=0;me<Ht.length;me++){let Mn=Ht[me];Tt?lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,me+1,0,0,at,ht,Mn.image[At]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,me+1,St,at,ht,Mn.image[At])}}}A(C)&&C.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),pt.__version=et.version,C.onUpdate&&C.onUpdate(C)}L.__version=C.version}function Mt(L,C,X,ot,et,pt){let yt=r.convert(X.format,X.colorSpace),Q=r.convert(X.type),tt=_(X.internalFormat,yt,Q,X.normalized,X.colorSpace),xt=i.get(C),Nt=i.get(X);if(Nt.__renderTarget=C,!xt.__hasExternalTextures){let O=Math.max(1,C.width>>pt),j=Math.max(1,C.height>>pt);et===n.TEXTURE_3D||et===n.TEXTURE_2D_ARRAY?e.texImage3D(et,pt,tt,O,j,C.depth,0,yt,Q,null):e.texImage2D(et,pt,tt,O,j,0,yt,Q,null)}e.bindFramebuffer(n.FRAMEBUFFER,L),dt(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ot,et,Nt.__webglTexture,0,Xe(C)):(et===n.TEXTURE_2D||et>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ot,et,Nt.__webglTexture,pt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function he(L,C,X){if(n.bindRenderbuffer(n.RENDERBUFFER,L),C.depthBuffer){let ot=C.depthTexture,et=ot&&ot.isDepthTexture?ot.type:null,pt=g(C.stencilBuffer,et),yt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;dt(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Xe(C),pt,C.width,C.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,Xe(C),pt,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,pt,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,yt,n.RENDERBUFFER,L)}else{let ot=C.textures;for(let et=0;et<ot.length;et++){let pt=ot[et],yt=r.convert(pt.format,pt.colorSpace),Q=r.convert(pt.type),tt=_(pt.internalFormat,yt,Q,pt.normalized,pt.colorSpace);dt(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Xe(C),tt,C.width,C.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,Xe(C),tt,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,tt,C.width,C.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function qt(L,C,X){let ot=C.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,L),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=i.get(C.depthTexture);et.__renderTarget=C;let pt=ot?C.depthTexture.image[0]:C.depthTexture.image;(!et.__webglTexture||pt.width!==C.width||pt.height!==C.height)&&(pt.width=C.width,pt.height=C.height,C.depthTexture.needsUpdate=!0),ot?wt(C.depthTexture,0):vt(C.depthTexture,0);let yt=et.__webglTexture,Q=Xe(C),tt=ot?n.TEXTURE_CUBE_MAP_POSITIVE_X+X:n.TEXTURE_2D,xt=C.depthTexture.format===Cs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(C.depthTexture.format===Ss)dt(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,xt,tt,yt,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,xt,tt,yt,0);else if(C.depthTexture.format===Cs)dt(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,xt,tt,yt,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,xt,tt,yt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function _e(L){let C=i.get(L),X=L.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==L.depthTexture){let ot=L.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),ot){let et=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,ot.removeEventListener("dispose",et)};ot.addEventListener("dispose",et),C.__depthDisposeCallback=et}C.__boundDepthTexture=ot}if(L.depthTexture&&!C.__autoAllocateDepthBuffer)if(X)for(let ot=0;ot<6;ot++)qt(C.__webglFramebuffer[ot],L,ot);else L.texture.mipmaps.length>0?qt(C.__webglFramebuffer[0],L,0):qt(C.__webglFramebuffer,L,0);else if(X){C.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[ot]),C.__webglDepthbuffer[ot]===void 0)C.__webglDepthbuffer[ot]=n.createRenderbuffer(),he(C.__webglDepthbuffer[ot],L,!1);else{let et=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pt=C.__webglDepthbuffer[ot];n.bindRenderbuffer(n.RENDERBUFFER,pt),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,pt)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=n.createRenderbuffer(),he(C.__webglDepthbuffer,L,!1);else{let et=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pt=C.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,pt),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,pt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Se(L,C,X){let ot=i.get(L);C!==void 0&&Mt(ot.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&_e(L)}function Ne(L){let C=L.texture,X=i.get(L),ot=i.get(C);L.addEventListener("dispose",P),M(L);let et=L.textures,pt=L.isWebGLCubeRenderTarget===!0,yt=et.length>1;if(yt||(ot.__webglTexture===void 0&&(ot.__webglTexture=n.createTexture()),ot.__version=C.version,o.memory.textures++),pt){X.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(C.mipmaps.length>0){X.__webglFramebuffer[Q]=[];for(let tt=0;tt<C.mipmaps.length;tt++)X.__webglFramebuffer[Q][tt]=n.createFramebuffer()}else X.__webglFramebuffer[Q]=n.createFramebuffer()}else{if(C.mipmaps.length>0){X.__webglFramebuffer=[];for(let Q=0;Q<C.mipmaps.length;Q++)X.__webglFramebuffer[Q]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(yt)for(let Q=0,tt=et.length;Q<tt;Q++){let xt=i.get(et[Q]);xt.__webglTexture===void 0&&(xt.__webglTexture=n.createTexture(),o.memory.textures++)}if(L.samples>0&&dt(L)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let Q=0;Q<et.length;Q++){let tt=et[Q];X.__webglColorRenderbuffer[Q]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[Q]);let xt=r.convert(tt.format,tt.colorSpace),Nt=r.convert(tt.type),O=_(tt.internalFormat,xt,Nt,tt.normalized,tt.colorSpace,L.isXRRenderTarget===!0),j=Xe(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,j,O,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Q,n.RENDERBUFFER,X.__webglColorRenderbuffer[Q])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),he(X.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(pt){e.bindTexture(n.TEXTURE_CUBE_MAP,ot.__webglTexture),ve(n.TEXTURE_CUBE_MAP,C);for(let Q=0;Q<6;Q++)if(C.mipmaps.length>0)for(let tt=0;tt<C.mipmaps.length;tt++)Mt(X.__webglFramebuffer[Q][tt],L,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,tt);else Mt(X.__webglFramebuffer[Q],L,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);A(C)?S(n.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}else if(yt){for(let Q=0,tt=et.length;Q<tt;Q++){let xt=et[Q],Nt=i.get(xt),O=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(O=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(O,Nt.__webglTexture),ve(O,xt),Mt(X.__webglFramebuffer,L,xt,n.COLOR_ATTACHMENT0+Q,O,0),A(xt)&&S(O)}e.unbindTexture()}else{let Q=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Q=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Q,ot.__webglTexture),ve(Q,C),C.mipmaps.length>0)for(let tt=0;tt<C.mipmaps.length;tt++)Mt(X.__webglFramebuffer[tt],L,C,n.COLOR_ATTACHMENT0,Q,tt);else Mt(X.__webglFramebuffer,L,C,n.COLOR_ATTACHMENT0,Q,0);A(C)?S(Q):C.mipmaps.length>0&&n.texParameteri(Q,n.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&_e(L)}function H(L){let C=L.textures;for(let X=0,ot=C.length;X<ot;X++){let et=C[X];if(A(et)&&et.mipmapsAutoUpdate===!0){let pt=T(L),yt=i.get(et).__webglTexture;e.bindTexture(pt,yt),S(pt),e.unbindTexture()}}}let bn=[];function be(L){if(L.samples>0){if(dt(L)===!1){let C=L.textures,X=L.width,ot=L.height,et=n.COLOR_BUFFER_BIT,pt=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,yt=i.get(L),Q=C.length>1;if(Q)for(let xt=0;xt<C.length;xt++)e.bindFramebuffer(n.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,yt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,yt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let xt=0;xt<C.length;xt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(et|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(et|=n.STENCIL_BUFFER_BIT)),Q){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,yt.__webglColorRenderbuffer[xt]);let Nt=i.get(C[xt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Nt,0)}n.blitFramebuffer(0,0,X,ot,0,0,X,ot,et,n.NEAREST),l===!0&&(bn.length=0,bn.push(n.COLOR_ATTACHMENT0+xt),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&bn.push(pt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,bn))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Q)for(let xt=0;xt<C.length;xt++){e.bindFramebuffer(n.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.RENDERBUFFER,yt.__webglColorRenderbuffer[xt]);let Nt=i.get(C[xt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,yt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.TEXTURE_2D,Nt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let C=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[C])}}}function Xe(L){return Math.min(s.maxSamples,L.samples)}function dt(L){let C=i.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function mn(L){let C=o.render.frame;h.get(L)!==C&&(h.set(L,C),L.update())}function Qt(L,C){let X=L.colorSpace,ot=L.format,et=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||X!==go&&X!==er&&(Ae.getTransfer(X)===ze?(ot!==cs||et!==Ri)&&ne("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):te("WebGLTextures: Unsupported texture color space:",X)),C}function re(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=Pt,this.resetTextureUnits=$,this.getTextureUnits=nt,this.setTextureUnits=ut,this.setTexture2D=vt,this.setTexture2DArray=It,this.setTexture3D=Wt,this.setTextureCube=wt,this.rebindTextures=Se,this.setupRenderTarget=Ne,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=be,this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=dt,this.dispose=D}function wT(n,t){function e(i,s=er){let r,o=Ae.getTransfer(s);if(i===Ri)return n.UNSIGNED_BYTE;if(i===mu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===gu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Qp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===t0)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Jp)return n.BYTE;if(i===jp)return n.SHORT;if(i===ya)return n.UNSIGNED_SHORT;if(i===pu)return n.INT;if(i===as)return n.UNSIGNED_INT;if(i===Hi)return n.FLOAT;if(i===ls)return n.HALF_FLOAT;if(i===e0)return n.ALPHA;if(i===n0)return n.RGB;if(i===cs)return n.RGBA;if(i===Ss)return n.DEPTH_COMPONENT;if(i===Cs)return n.DEPTH_STENCIL;if(i===_a)return n.RED;if(i===xu)return n.RED_INTEGER;if(i===Rs)return n.RG;if(i===vu)return n.RG_INTEGER;if(i===yu)return n.RGBA_INTEGER;if(i===Xl||i===Yl||i===$l||i===Zl)if(o===ze)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Xl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Yl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===$l)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Zl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Xl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Yl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===$l)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Zl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===_u||i===bu||i===Mu||i===wu)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===_u)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===bu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Mu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===wu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Su||i===Tu||i===Au||i===Eu||i===Cu||i===Kl||i===Ru)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Su||i===Tu)return o===ze?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Au)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Eu)return r.COMPRESSED_R11_EAC;if(i===Cu)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Kl)return r.COMPRESSED_RG11_EAC;if(i===Ru)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Pu||i===Iu||i===Lu||i===Nu||i===Du||i===Uu||i===Fu||i===ku||i===Ou||i===Bu||i===zu||i===Gu||i===Vu||i===Hu)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Pu)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Iu)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Lu)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Nu)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Du)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Uu)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Fu)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ku)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ou)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Bu)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===zu)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Gu)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Vu)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Hu)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Wu||i===qu||i===Xu)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Wu)return o===ze?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===qu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Xu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Yu||i===$u||i===Jl||i===Zu)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Yu)return r.COMPRESSED_RED_RGTC1_EXT;if(i===$u)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Jl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Zu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===To?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var ST=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,TT=`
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

}`,T0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Pl(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new mi({vertexShader:ST,fragmentShader:TT,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ke(new Vi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},A0=class extends Ts{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,p=null,v=typeof XRWebGLBinding<"u",x=new T0,m={},b=e.getContextAttributes(),A=null,S=null,T=[],_=[],g=new ct,y=null,M=null,w=new si;w.viewport=new nn;let E=new si;E.viewport=new nn;let P=[w,E],I=new fu,U=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let vt=T[J];return vt===void 0&&(vt=new ca,T[J]=vt),vt.getTargetRaySpace()},this.getControllerGrip=function(J){let vt=T[J];return vt===void 0&&(vt=new ca,T[J]=vt),vt.getGripSpace()},this.getHand=function(J){let vt=T[J];return vt===void 0&&(vt=new ca,T[J]=vt),vt.getHandSpace()};function W(J){let vt=_.indexOf(J.inputSource);if(vt===-1)return;let It=T[vt];It!==void 0&&(It.update(J.inputSource,J.frame,c||o),It.dispatchEvent({type:J.type,data:J.inputSource}))}function F(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",z);for(let J=0;J<T.length;J++){let vt=_[J];vt!==null&&(_[J]=null,T[J].disconnect(vt))}U=null,D=null,x.reset();for(let J in m)delete m[J];if(t.setRenderTarget(A),d=null,u=null,f=null,s=null,S=null,Pt.stop(),i.isPresenting=!1,t.setPixelRatio(y),t.setSize(g.width,g.height,!1),M!==null){let J=M.camera;J.fov=M.fov,J.zoom=M.zoom,J.updateProjectionMatrix(),M=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&ne("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,i.isPresenting===!0&&ne("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(A=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",F),s.addEventListener("inputsourceschange",z),b.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(g),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let It=null,Wt=null,wt=null;b.depth&&(wt=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,It=b.stencil?Cs:Ss,Wt=b.stencil?To:as);let $t={colorFormat:e.RGBA8,depthFormat:wt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer($t),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),S=new ri(u.textureWidth,u.textureHeight,{format:cs,type:Ri,depthTexture:new js(u.textureWidth,u.textureHeight,Wt,void 0,void 0,void 0,void 0,void 0,void 0,It),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let It={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,It),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new ri(d.framebufferWidth,d.framebufferHeight,{format:cs,type:Ri,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Pt.setContext(s),Pt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function z(J){for(let vt=0;vt<J.removed.length;vt++){let It=J.removed[vt],Wt=_.indexOf(It);Wt>=0&&(_[Wt]=null,T[Wt].disconnect(It))}for(let vt=0;vt<J.added.length;vt++){let It=J.added[vt],Wt=_.indexOf(It);if(Wt===-1){for(let $t=0;$t<T.length;$t++)if($t>=_.length){_.push(It),Wt=$t;break}else if(_[$t]===null){_[$t]=It,Wt=$t;break}if(Wt===-1)break}let wt=T[Wt];wt&&wt.connect(It)}}function G(J,vt){vt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(vt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let vt=J.near,It=J.far;x.texture!==null&&(x.depthNear>0&&(vt=x.depthNear),x.depthFar>0&&(It=x.depthFar)),I.near=E.near=w.near=vt,I.far=E.far=w.far=It,(U!==I.near||D!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),U=I.near,D=I.far),I.layers.mask=J.layers.mask|6,w.layers.mask=I.layers.mask&-5,E.layers.mask=I.layers.mask&-3;let Wt=J.parent,wt=I.cameras;G(I,Wt);for(let $t=0;$t<wt.length;$t++)G(wt[$t],Wt);I.projectionMatrix.copy(w.projectionMatrix),I.projectionMatrixInverse.copy(w.projectionMatrixInverse),M===null&&J.isPerspectiveCamera&&(M={camera:J,fov:J.fov,zoom:J.zoom}),$(J,I,Wt)};function $(J,vt,It){It===null?J.matrix.copy(vt.matrixWorld):(J.matrix.copy(It.matrixWorld),J.matrix.invert(),J.matrix.multiply(vt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(vt.projectionMatrix),J.projectionMatrixInverse.copy(vt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=zh*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(J){l=J,u!==null&&(u.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(I)},this.getCameraTexture=function(J){return m[J]};let nt=null;function ut(J,vt){if(h=vt.getViewerPose(c||o),p=vt,h!==null){let It=h.views;d!==null&&(t.setRenderTargetFramebuffer(S,d.framebuffer),t.setRenderTarget(S));let Wt=!1;It.length!==I.cameras.length&&(I.cameras.length=0,Wt=!0);for(let jt=0;jt<It.length;jt++){let ve=It[jt],Pe=null;if(d!==null)Pe=d.getViewport(ve);else{let gt=f.getViewSubImage(u,ve);Pe=gt.viewport,jt===0&&(t.setRenderTargetTextures(S,gt.colorTexture,gt.depthStencilTexture),t.setRenderTarget(S))}let it=P[jt];it===void 0&&(it=new si,it.layers.enable(jt),it.viewport=new nn,P[jt]=it),it.matrix.fromArray(ve.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(ve.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(Pe.x,Pe.y,Pe.width,Pe.height),jt===0&&(I.matrix.copy(it.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Wt===!0&&I.cameras.push(it)}let wt=s.enabledFeatures;if(wt&&wt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=i.getBinding();let jt=f.getDepthInformation(It[0]);jt&&jt.isValid&&jt.texture&&x.init(jt,s.renderState)}if(wt&&wt.includes("camera-access")&&v){t.state.unbindTexture(),f=i.getBinding();for(let jt=0;jt<It.length;jt++){let ve=It[jt].camera;if(ve){let Pe=m[ve];Pe||(Pe=new Pl,m[ve]=Pe);let it=f.getCameraImage(ve);Pe.sourceTexture=it}}}}for(let It=0;It<T.length;It++){let Wt=_[It],wt=T[It];Wt!==null&&wt!==void 0&&wt.update(Wt,vt,c||o)}nt&&nt(J,vt),vt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:vt}),p=null}let Pt=new pv;Pt.setAnimationLoop(ut),this.setAnimationLoop=function(J){nt=J},this.dispose=function(){}}},AT=new Bt,Sv=new oe;Sv.set(-1,0,0,0,1,0,0,0,1);function ET(n,t){function e(x,m){x.matrixAutoUpdate===!0&&x.updateMatrix(),m.value.copy(x.matrix)}function i(x,m){m.color.getRGB(x.fogColor.value,f0(n)),m.isFog?(x.fogNear.value=m.near,x.fogFar.value=m.far):m.isFogExp2&&(x.fogDensity.value=m.density)}function s(x,m,b,A,S){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(x,m):m.isMeshLambertMaterial?(r(x,m),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(x,m),f(x,m)):m.isMeshPhongMaterial?(r(x,m),h(x,m),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(x,m),u(x,m),m.isMeshPhysicalMaterial&&d(x,m,S)):m.isMeshMatcapMaterial?(r(x,m),p(x,m)):m.isMeshDepthMaterial?r(x,m):m.isMeshDistanceMaterial?(r(x,m),v(x,m)):m.isMeshNormalMaterial?r(x,m):m.isLineBasicMaterial?(o(x,m),m.isLineDashedMaterial&&a(x,m)):m.isPointsMaterial?l(x,m,b,A):m.isSpriteMaterial?c(x,m):m.isShadowMaterial?(x.color.value.copy(m.color),x.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(x,m){x.opacity.value=m.opacity,m.color&&x.diffuse.value.copy(m.color),m.emissive&&x.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(x.map.value=m.map,e(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.bumpMap&&(x.bumpMap.value=m.bumpMap,e(m.bumpMap,x.bumpMapTransform),x.bumpScale.value=m.bumpScale,m.side===qn&&(x.bumpScale.value*=-1)),m.normalMap&&(x.normalMap.value=m.normalMap,e(m.normalMap,x.normalMapTransform),x.normalScale.value.copy(m.normalScale),m.side===qn&&x.normalScale.value.negate()),m.displacementMap&&(x.displacementMap.value=m.displacementMap,e(m.displacementMap,x.displacementMapTransform),x.displacementScale.value=m.displacementScale,x.displacementBias.value=m.displacementBias),m.emissiveMap&&(x.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,x.emissiveMapTransform)),m.specularMap&&(x.specularMap.value=m.specularMap,e(m.specularMap,x.specularMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest);let b=t.get(m),A=b.envMap,S=b.envMapRotation;A&&(x.envMap.value=A,x.envMapRotation.value.setFromMatrix4(AT.makeRotationFromEuler(S)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(Sv),x.reflectivity.value=m.reflectivity,x.ior.value=m.ior,x.refractionRatio.value=m.refractionRatio),m.lightMap&&(x.lightMap.value=m.lightMap,x.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,x.lightMapTransform)),m.aoMap&&(x.aoMap.value=m.aoMap,x.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,x.aoMapTransform))}function o(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,m.map&&(x.map.value=m.map,e(m.map,x.mapTransform))}function a(x,m){x.dashSize.value=m.dashSize,x.totalSize.value=m.dashSize+m.gapSize,x.scale.value=m.scale}function l(x,m,b,A){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.size.value=m.size*b,x.scale.value=A*.5,m.map&&(x.map.value=m.map,e(m.map,x.uvTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function c(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.rotation.value=m.rotation,m.map&&(x.map.value=m.map,e(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function h(x,m){x.specular.value.copy(m.specular),x.shininess.value=Math.max(m.shininess,1e-4)}function f(x,m){m.gradientMap&&(x.gradientMap.value=m.gradientMap)}function u(x,m){x.metalness.value=m.metalness,m.metalnessMap&&(x.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,x.metalnessMapTransform)),x.roughness.value=m.roughness,m.roughnessMap&&(x.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,x.roughnessMapTransform)),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)}function d(x,m,b){x.ior.value=m.ior,m.diffuseRoughness>0&&(x.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),m.sheen>0&&(x.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),x.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(x.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,x.sheenColorMapTransform)),m.sheenRoughnessMap&&(x.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,x.sheenRoughnessMapTransform))),m.clearcoat>0&&(x.clearcoat.value=m.clearcoat,x.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(x.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,x.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(x.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===qn&&x.clearcoatNormalScale.value.negate())),m.dispersion>0&&(x.dispersion.value=m.dispersion),m.retroreflectivity>0&&(x.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(x.iridescence.value=m.iridescence,x.iridescenceIOR.value=m.iridescenceIOR,x.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(x.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,x.iridescenceMapTransform)),m.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),m.transmission>0&&(x.transmission.value=m.transmission,x.transmissionSamplerMap.value=b.texture,x.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(x.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,x.transmissionMapTransform)),x.thickness.value=m.thickness,m.thicknessMap&&(x.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=m.attenuationDistance,x.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(x.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(x.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=m.specularIntensity,x.specularColor.value.copy(m.specularColor),m.specularColorMap&&(x.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,x.specularColorMapTransform)),m.specularIntensityMap&&(x.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,x.specularIntensityMapTransform))}function p(x,m){m.matcap&&(x.matcap.value=m.matcap)}function v(x,m){let b=t.get(m).light;x.referencePosition.value.setFromMatrixPosition(b.matrixWorld),x.nearDistance.value=b.shadow.camera.near,x.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function CT(n,t,e,i){let s={},r={};function o(b,A){let S=A.program;i.uniformBlockBinding(b,S,s[b.id])}function a(b,A){let S=s[b.id];S===void 0&&(p(b),S=l(b),s[b.id]=S,b.addEventListener("dispose",x));let T=A.program;i.updateUBOMapping(b,T);let _=t.render.frame;r[b.id]!==_&&(c(b),r[b.id]=_)}function l(b){let A=n.createBuffer(),S=b.__size,T=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,A),n.bufferData(n.UNIFORM_BUFFER,S,T),n.bindBuffer(n.UNIFORM_BUFFER,null),A}function c(b){let A=s[b.id],S=b.uniforms,T=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,A);for(let _=0,g=S.length;_<g;_++){let y=S[_];if(Array.isArray(y))for(let M=0,w=y.length;M<w;M++)h(y[M],_,M,T);else h(y,_,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(b,A,S,T){if(u(b,A,S,T)===!0){let _=b.__offset,g=b.value;if(Array.isArray(g)){let y=0;for(let M=0;M<g.length;M++){let w=g[M],E=v(w,!0);f(w,b.__data,y),y+=E.storage/Float32Array.BYTES_PER_ELEMENT}}else f(g,b.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,_,b.__data)}}function f(b,A,S){typeof b=="number"||typeof b=="boolean"?A[S]=b:b.isMatrix3?(A[S]=b.elements[0],A[S+1]=b.elements[1],A[S+2]=b.elements[2],A[S+3]=0,A[S+4]=b.elements[3],A[S+5]=b.elements[4],A[S+6]=b.elements[5],A[S+7]=0,A[S+8]=b.elements[6],A[S+9]=b.elements[7],A[S+10]=b.elements[8],A[S+11]=0):ArrayBuffer.isView(b)?A.set(b.subarray(0,A.length-S),S):b.toArray(A,S)}function u(b,A,S,T){let _=b.value,g=A+"_"+S;if(Array.isArray(_)){T[g]===void 0&&(T[g]=[]);let y=T[g],M=!1;for(let w=0;w<_.length;w++)d(_[w],y,w)===!0&&(M=!0);return M}return d(_,T,g)}function d(b,A,S){if(A[S]===void 0)return typeof b=="number"||typeof b=="boolean"?A[S]=b:ArrayBuffer.isView(b)?A[S]=b.slice():A[S]=b.clone(),!0;{let T=A[S];if(typeof b=="number"||typeof b=="boolean"){if(T!==b)return A[S]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(T.equals(b)===!1)return T.copy(b),!0}}return!1}function p(b){let A=b.uniforms,S=0,T=16;for(let g=0,y=A.length;g<y;g++){let M=Array.isArray(A[g])?A[g]:[A[g]];for(let w=0,E=M.length;w<E;w++){let P=M[w],I=Array.isArray(P.value)?P.value:[P.value],U=Array.isArray(A[g])||Array.isArray(P.value),D=S;for(let F=0,z=I.length;F<z;F++){let G=I[F],$=v(G,U),nt=S%T,ut=nt%$.boundary,Pt=nt+ut;S+=ut,Pt!==0&&T-Pt<$.storage&&(S+=T-Pt),F===0&&(D=S),S+=$.storage}let W=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new W((S-D)/Float32Array.BYTES_PER_ELEMENT),P.__offset=D}}let _=S%T;return _>0&&(S+=T-_),b.__size=S,b.__cache={},this}function v(b,A){let S={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(S.boundary=4,S.storage=4):b.isVector2?(S.boundary=8,S.storage=8):b.isVector3||b.isColor?(S.boundary=16,S.storage=12):b.isVector4?(S.boundary=16,S.storage=16):b.isMatrix3?(S.boundary=16,S.storage=48):b.isMatrix4?(S.boundary=16,S.storage=64):b.isTexture?ne("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(S.boundary=16,S.storage=b.byteLength):ne("WebGLRenderer: Unsupported uniform value type.",b),A===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function x(b){let A=b.target;A.removeEventListener("dispose",x),n.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function m(){for(let b in s)n.deleteBuffer(s[b]);s={},r={}}return{bind:o,update:a,dispose:m}}var RT=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ps=null;function PT(){return Ps===null&&(Ps=new Cr(RT,16,16,Rs,ls),Ps.name="DFG_LUT",Ps.minFilter=Rn,Ps.magFilter=Rn,Ps.wrapS=Ms,Ps.wrapT=Ms,Ps.generateMipmaps=!1,Ps.needsUpdate=!0),Ps}var nf=class{constructor(t={}){let{canvas:e=Ux(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Ri}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let v=d,x=new Set([yu,vu,xu]),m=new Set([Ri,as,ya,To,mu,gu]),b=new Uint32Array(4),A=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,_=null,g=[],y=[],M=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Es,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,E=!1,P=null,I=null,U=null,D=null;this._outputColorSpace=Ai;let W=0,F=0,z=null,G=-1,$=null,nt=new nn,ut=new nn,Pt=null,J=new Le(0),vt=0,It=e.width,Wt=e.height,wt=1,$t=null,qe=null,jt=new nn(0,0,It,Wt),ve=new nn(0,0,It,Wt),Pe=!1,it=new Ks,gt=new qh,ft=!1,Lt=!1,Mt=new Bt,he=new k,qt=new nn,_e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Se=!1;function Ne(){return z===null?wt:1}let H=i;function bn(R,V){return e.getContext(R,V)}let be,Xe,dt,mn,Qt,re,L,C,X,ot,et,pt,yt,Q,tt,xt,Nt,O,j,at,ht,St,Tt;try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",pe,!1),e.addEventListener("webglcontextrestored",Ht,!1),e.addEventListener("webglcontextcreationerror",At,!1),H===null){let V="webgl2";if(H=bn(V,R),H===null)throw bn(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ee()}catch(R){throw e.removeEventListener("webglcontextlost",pe,!1),e.removeEventListener("webglcontextrestored",Ht,!1),e.removeEventListener("webglcontextcreationerror",At,!1),te("WebGLRenderer: "+R.message),R}function ee(){be=new GS(H),be.init(),ht=new wT(H,be),Xe=new PS(H,be,t,ht),dt=new bT(H,be),Xe.reversedDepthBuffer&&u&&dt.buffers.depth.setReversed(!0),I=H.createFramebuffer(),U=H.createFramebuffer(),D=H.createFramebuffer(),mn=new WS(H),Qt=new aT,re=new MT(H,be,dt,Qt,Xe,ht,mn),L=new zS(w),C=new H2(H),St=new CS(H,C),X=new VS(H,C,mn,St),ot=new XS(H,X,C,St,mn),O=new qS(H,Xe,re),tt=new IS(Qt),et=new oT(w,L,be,Xe,St,tt),pt=new ET(w,Qt),yt=new cT,Q=new mT(be),Nt=new ES(w,L,dt,ot,p,l),xt=new _T(w,ot,Xe),Tt=new CT(H,mn,Xe,dt),j=new RS(H,be,mn),at=new HS(H,be,mn),mn.programs=et.programs,w.capabilities=Xe,w.extensions=be,w.properties=Qt,w.renderLists=yt,w.shadowMap=xt,w.state=dt,w.info=mn}v!==Ri&&(M=new $S(v,e.width,e.height,a,s,r));let lt=new A0(w,H);this.xr=lt,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let R=be.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=be.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return wt},this.setPixelRatio=function(R){R===void 0||R===wt||(wt=R,this.setSize(It,Wt,!1))},this.getSize=function(R){return R.set(It,Wt)},this.setSize=function(R,V,K=!0){if(lt.isPresenting){ne("WebGLRenderer: Can't change size while VR device is presenting.");return}It=R,Wt=V,e.width=Math.floor(R*wt),e.height=Math.floor(V*wt),K===!0&&(e.style.width=R+"px",e.style.height=V+"px"),M!==null&&M.setSize(e.width,e.height),this.setViewport(0,0,R,V)},this.getDrawingBufferSize=function(R){return R.set(It*wt,Wt*wt).floor()},this.setDrawingBufferSize=function(R,V,K){It=R,Wt=V,wt=K,e.width=Math.floor(R*K),e.height=Math.floor(V*K),M!==null&&M.setSize(e.width,e.height),this.setViewport(0,0,R,V)},this.setEffects=function(R){if(v===Ri){te("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let V=0;V<R.length;V++)if(R[V].isOutputPass===!0){ne("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}M.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(nt)},this.getViewport=function(R){return R.copy(jt)},this.setViewport=function(R,V,K,Y){R.isVector4?jt.set(R.x,R.y,R.z,R.w):jt.set(R,V,K,Y),dt.viewport(nt.copy(jt).multiplyScalar(Ne()).round())},this.getScissor=function(R){return R.copy(ve)},this.setScissor=function(R,V,K,Y){R.isVector4?ve.set(R.x,R.y,R.z,R.w):ve.set(R,V,K,Y),dt.scissor(ut.copy(ve).multiplyScalar(Ne()).round())},this.getScissorTest=function(){return Pe},this.setScissorTest=function(R){dt.setScissorTest(Pe=R)},this.setOpaqueSort=function(R){$t=R},this.setTransparentSort=function(R){qe=R},this.getClearColor=function(R){return R.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor(...arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha(...arguments)},this.clear=function(R=!0,V=!0,K=!0){let Y=0;if(R){let Z=!1;if(z!==null){let _t=z.texture.format;Z=x.has(_t)}if(Z){let _t=z.texture.type,Ut=m.has(_t),bt=Nt.getClearColor(),Ct=Nt.getClearAlpha(),Kt=bt.r,ie=bt.g,Te=bt.b;Ut?(b[0]=Kt,b[1]=ie,b[2]=Te,b[3]=Ct,H.clearBufferuiv(H.COLOR,0,b)):(A[0]=Kt,A[1]=ie,A[2]=Te,A[3]=Ct,H.clearBufferiv(H.COLOR,0,A))}else Y|=H.COLOR_BUFFER_BIT}V&&(Y|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(Y|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&H.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),P=R},this.dispose=function(){e.removeEventListener("webglcontextlost",pe,!1),e.removeEventListener("webglcontextrestored",Ht,!1),e.removeEventListener("webglcontextcreationerror",At,!1),M!==null&&M.dispose(),Nt.dispose(),yt.dispose(),Q.dispose(),re.dispose(),Qt.dispose(),L.dispose(),ot.dispose(),X.dispose(),St.dispose(),Tt.dispose(),et.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",gg),lt.removeEventListener("sessionend",xg),ro.stop()};function pe(R){R.preventDefault(),c0("WebGLRenderer: Context Lost."),E=!0}function Ht(){c0("WebGLRenderer: Context Restored."),E=!1;let R=mn.autoReset,V=xt.enabled,K=xt.autoUpdate,Y=xt.needsUpdate,Z=xt.type;ee(),mn.autoReset=R,xt.enabled=V,xt.autoUpdate=K,xt.needsUpdate=Y,xt.type=Z}function At(R){te("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function me(R){let V=R.target;V.removeEventListener("dispose",me),Mn(V)}function Mn(R){ts(R),Qt.remove(R)}function ts(R){let V=Qt.get(R).programs;V!==void 0&&(V.forEach(function(K){et.releaseProgram(K)}),(R.isShaderMaterial||R.isNodeMaterial)&&et.releaseShaderCache(R))}this.renderBufferDirect=function(R,V,K,Y,Z,_t){V===null&&(V=_e);let Ut=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,bt=Ab(R,V,K,Y,Z);dt.setMaterial(Y,Ut);let Ct=K.index,Kt=1;if(Y.wireframe===!0){if(Ct=X.getWireframeAttribute(K),Ct===void 0)return;Kt=2}let ie=K.drawRange,Te=K.attributes.position,Gt=ie.start*Kt,Me=(ie.start+ie.count)*Kt;_t!==null&&(Gt=Math.max(Gt,_t.start*Kt),Me=Math.min(Me,(_t.start+_t.count)*Kt)),Ct!==null?(Gt=Math.max(Gt,0),Me=Math.min(Me,Ct.count)):Te!=null&&(Gt=Math.max(Gt,0),Me=Math.min(Me,Te.count));let gn=Me-Gt;if(gn<0||gn===1/0)return;St.setup(Z,Y,bt,K,Ct);let Ze,Ye=j;if(Ct!==null&&(Ze=C.get(Ct),Ye=at,Ye.setIndex(Ze)),Z.isMesh)Y.wireframe===!0?(dt.setLineWidth(Y.wireframeLinewidth*Ne()),Ye.setMode(H.LINES)):Ye.setMode(H.TRIANGLES);else if(Z.isLine){let ti=Y.linewidth;ti===void 0&&(ti=1),dt.setLineWidth(ti*Ne()),Z.isLineSegments?Ye.setMode(H.LINES):Z.isLineLoop?Ye.setMode(H.LINE_LOOP):Ye.setMode(H.LINE_STRIP)}else Z.isPoints?Ye.setMode(H.POINTS):Z.isSprite&&Ye.setMode(H.TRIANGLES);if(Z.isBatchedMesh)if(be.get("WEBGL_multi_draw"))Ye.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let ti=Z._multiDrawStarts,Ft=Z._multiDrawCounts,fi=Z._multiDrawCount,Fe=Ct?C.get(Ct).bytesPerElement:1,oo=Qt.get(Y).currentProgram.getUniforms();for(let ei=0;ei<fi;ei++)oo.setValue(H,"_gl_DrawID",ei),Ye.render(ti[ei]/Fe,Ft[ei])}else if(Z.isInstancedMesh)Ye.renderInstances(Gt,gn,Z.count);else if(K.isInstancedBufferGeometry){let ti=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Ft=Math.min(K.instanceCount,ti);Ye.renderInstances(Gt,gn,Ft)}else Ye.render(Gt,gn)};function mg(R,V,K,Y){P!==null&&R.isNodeMaterial&&P.setObject(Y,R),ft===!0&&tt.setState(R,K,!1),R.transparent===!0&&R.side===oi&&R.forceSinglePass===!1?(R.side=qn,R.needsUpdate=!0,ul(R,V,Y),R.side=Nr,R.needsUpdate=!0,ul(R,V,Y),R.side=oi):ul(R,V,Y)}this.compile=function(R,V,K=null){K===null&&(K=R),P!==null&&P.renderStart(R,V,K),_=Q.get(K),_.init(V),y.push(_),K.traverseVisible(function(Z){Z.isLight&&Z.layers.test(V.layers)&&(_.pushLight(Z),Z.castShadow&&_.pushShadow(Z))}),R!==K&&R.traverseVisible(function(Z){Z.isLight&&Z.layers.test(V.layers)&&(_.pushLight(Z),Z.castShadow&&_.pushShadow(Z))}),_.setupLights(),P!==null&&P.updateLights(_.state.lightsArray),Lt=this.localClippingEnabled,ft=tt.init(this.clippingPlanes,Lt),ft===!0&&tt.setGlobalState(this.clippingPlanes,V),P!==null&&xt.render(_.state.shadowsArray,K,V);let Y=new Set;return R.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let _t=Z.material;if(_t)if(Array.isArray(_t))for(let Ut=0;Ut<_t.length;Ut++){let bt=_t[Ut];mg(bt,K,V,Z),Y.add(bt)}else mg(_t,K,V,Z),Y.add(_t)}),_=y.pop(),P!==null&&P.renderEnd(),Y},this.compileAsync=function(R,V,K=null){let Y=this.compile(R,V,K);return new Promise(Z=>{function _t(){if(Y.forEach(function(Ut){let Ct=Qt.get(Ut).currentProgram;(Ct===void 0||Ct.isReady())&&Y.delete(Ut)}),Y.size===0){Z(R);return}setTimeout(_t,10)}be.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let Jd=null;function Sb(R){Jd&&Jd(R)}function gg(){ro.stop()}function xg(){ro.start()}let ro=new pv;ro.setAnimationLoop(Sb),typeof self<"u"&&ro.setContext(self),this.setAnimationLoop=function(R){Jd=R,lt.setAnimationLoop(R),R===null?ro.stop():ro.start()},lt.addEventListener("sessionstart",gg),lt.addEventListener("sessionend",xg),this.render=function(R,V){if(V!==void 0&&V.isCamera!==!0){te("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;P!==null&&P.renderStart(R,V);let K=lt.enabled===!0&&lt.isPresenting===!0,Y=M!==null&&(z===null||K)&&M.begin(w,z);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(V),V=lt.getCamera()),R.isScene===!0&&R.onBeforeRender(w,R,V,z),_=Q.get(R,y.length),_.init(V),_.state.textureUnits=re.getTextureUnits(),y.push(_),Mt.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?gt.setFromArrayCamera(V):it.setFromProjectionMatrix(Mt,zi,V.reversedDepth),Lt=this.localClippingEnabled,ft=tt.init(this.clippingPlanes,Lt),T=yt.get(R,g.length),T.init(),g.push(T),this.info.render.frame++,lt.enabled===!0&&lt.isPresenting===!0){let Ut=w.xr.getDepthSensingMesh();Ut!==null&&jd(Ut,V,-1/0,w.sortObjects)}jd(R,V,0,w.sortObjects),T.finish(),P!==null&&P.updateLights(_.state.lightsArray),w.sortObjects===!0&&T.sort($t,qe),Se=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,Se&&Nt.addToRenderList(T,R),this.info.autoReset===!0&&this.info.reset(),ft===!0&&tt.beginShadows();let Z=_.state.shadowsArray;if(xt.render(Z,R,V),ft===!0&&tt.endShadows(),(Y&&M.hasRenderPass())===!1){let Ut=T.opaque,bt=T.transmissive;if(_.setupLights(),V.isArrayCamera){let Ct=V.cameras;if(bt.length>0)for(let Kt=0,ie=Ct.length;Kt<ie;Kt++){let Te=Ct[Kt];yg(Ut,bt,R,Te)}Se&&Nt.render(R);for(let Kt=0,ie=Ct.length;Kt<ie;Kt++){let Te=Ct[Kt];vg(T,R,Te,Te.viewport)}}else bt.length>0&&yg(Ut,bt,R,V),Se&&Nt.render(R),vg(T,R,V)}z!==null&&F===0&&(re.updateMultisampleRenderTarget(z),re.updateRenderTargetMipmap(z)),Y&&M.end(w),R.isScene===!0&&R.onAfterRender(w,R,V),St.resetDefaultState(),G=-1,$=null,y.pop(),y.length>0?(_=y[y.length-1],re.setTextureUnits(_.state.textureUnits),ft===!0&&tt.setGlobalState(w.clippingPlanes,_.state.camera)):_=null,g.pop(),g.length>0?T=g[g.length-1]:T=null,P!==null&&P.renderEnd()};function jd(R,V,K,Y){if(R.visible===!1)return;if(R.layers.test(V.layers)){if(R.isGroup)K=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(V);else if(R.isLight)_.pushLight(R),R.castShadow&&_.pushShadow(R);else if(R.isSprite){let Ut=V.isArrayCamera?gt:it;if(!R.frustumCulled||R.intersectsFrustum(Ut)){Y&&qt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Mt);let bt=ot.update(R),Ct=R.material;Ct.visible&&T.push(R,bt,Ct,K,qt.z,null,V)}}else if(R.isMesh||R.isLine||R.isPoints){let Ut=V.isArrayCamera?gt:it;if(!R.frustumCulled||R.intersectsFrustum(Ut)){let bt=ot.update(R),Ct=R.material;if(Y&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),qt.copy(R.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),qt.copy(bt.boundingSphere.center)),qt.applyMatrix4(R.matrixWorld).applyMatrix4(Mt)),Array.isArray(Ct)){let Kt=bt.groups;for(let ie=0,Te=Kt.length;ie<Te;ie++){let Gt=Kt[ie],Me=Ct[Gt.materialIndex];Me&&Me.visible&&T.push(R,bt,Me,K,qt.z,Gt,V)}}else Ct.visible&&T.push(R,bt,Ct,K,qt.z,null,V)}}}let _t=R.children;for(let Ut=0,bt=_t.length;Ut<bt;Ut++)jd(_t[Ut],V,K,Y)}function vg(R,V,K,Y){let{opaque:Z,transmissive:_t,transparent:Ut}=R;_.setupLightsView(K),ft===!0&&tt.setGlobalState(w.clippingPlanes,K),Y&&dt.viewport(nt.copy(Y)),Z.length>0&&Qc(Z,V,K),_t.length>0&&Qc(_t,V,K),Ut.length>0&&Qc(Ut,V,K),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function yg(R,V,K,Y){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[Y.id]===void 0){let Gt=be.has("EXT_color_buffer_half_float")||be.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[Y.id]=new ri(1,1,{generateMipmaps:!0,type:Gt?ls:Ri,minFilter:So,samples:Math.max(4,Xe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ae.workingColorSpace})}let _t=_.state.transmissionRenderTarget[Y.id],Ut=Y.viewport||nt;_t.setSize(Ut.z*w.transmissionResolutionScale,Ut.w*w.transmissionResolutionScale);let bt=w.getRenderTarget(),Ct=w.getActiveCubeFace(),Kt=w.getActiveMipmapLevel();w.setRenderTarget(_t),w.getClearColor(J),vt=w.getClearAlpha(),vt<1&&w.setClearColor(16777215,.5),w.clear(),Se&&Nt.render(K);let ie=w.toneMapping;w.toneMapping=Es;let Te=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),_.setupLightsView(Y),ft===!0&&tt.setGlobalState(w.clippingPlanes,Y),Qc(R,K,Y),re.updateMultisampleRenderTarget(_t),re.updateRenderTargetMipmap(_t),be.has("WEBGL_multisampled_render_to_texture")===!1){let Gt=!1;for(let Me=0,gn=V.length;Me<gn;Me++){let Ze=V[Me],{object:Ye,geometry:ti,material:Ft,group:fi}=Ze;if(Ft.side===oi&&Ye.layers.test(Y.layers)){let Fe=Ft.side;Ft.side=qn,Ft.needsUpdate=!0,_g(Ye,K,Y,ti,Ft,fi),Ft.side=Fe,Ft.needsUpdate=!0,Gt=!0}}Gt===!0&&(re.updateMultisampleRenderTarget(_t),re.updateRenderTargetMipmap(_t))}w.setRenderTarget(bt,Ct,Kt),w.setClearColor(J,vt),Te!==void 0&&(Y.viewport=Te),w.toneMapping=ie}function Qc(R,V,K){let Y=V.isScene===!0?V.overrideMaterial:null;for(let Z=0,_t=R.length;Z<_t;Z++){let Ut=R[Z],{object:bt,geometry:Ct,group:Kt}=Ut,ie=Ut.material;ie.allowOverride===!0&&Y!==null&&(ie=Y),bt.layers.test(K.layers)&&_g(bt,V,K,Ct,ie,Kt)}}function _g(R,V,K,Y,Z,_t){P!==null&&Z.isNodeMaterial&&P.setObject(R,Z),R.onBeforeRender(w,V,K,Y,Z,_t),R.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Z.onBeforeRender(w,V,K,Y,R,_t),Z.transparent===!0&&Z.side===oi&&Z.forceSinglePass===!1?(Z.side=qn,Z.needsUpdate=!0,w.renderBufferDirect(K,V,Y,Z,R,_t),Z.side=Nr,Z.needsUpdate=!0,w.renderBufferDirect(K,V,Y,Z,R,_t),Z.side=oi):w.renderBufferDirect(K,V,Y,Z,R,_t),R.onAfterRender(w,V,K,Y,Z,_t)}function bg(R){let V=0;for(let K of R)K.texture!==null&&V++;return V}function ul(R,V,K){V.isScene!==!0&&(V=_e);let Y=Qt.get(R),Z=_.state.lights,_t=_.state.shadowsArray,Ut=Z.state.version,bt=et.getParameters(R,Z.state,_t,V,K,_.state.lightProbeGridArray),Ct=et.getProgramCacheKey(bt),Kt=Y.programs;Y.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?V.environment:null,Y.fog=V.fog;let ie=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;Y.envMap=L.get(R.envMap||Y.environment,ie),Y.envMapRotation=Y.environment!==null&&R.envMap===null?V.environmentRotation:R.envMapRotation,Kt===void 0&&(R.addEventListener("dispose",me),Kt=new Map,Y.programs=Kt,Y.programVariants=new Map);let Te=Kt.get(Ct);if(Te!==void 0){if(Y.currentProgram===Te&&Y.lightsStateVersion===Ut)return wg(R,bt),Te}else bt.uniforms=et.getUniforms(R),P!==null&&R.isNodeMaterial&&P.build(R,K,bt),R.onBeforeCompile(bt,w),Te=et.acquireProgram(bt,Ct),Kt.set(Ct,Te),Y.uniforms=bt.uniforms;let Gt=Y.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Gt.clippingPlanes=tt.uniform),wg(R,bt),Y.needsLights=Cb(R),Y.lightsStateVersion=Ut,Y.needsLights&&(Gt.ambientLightColor.value=Z.state.ambient,Gt.sunLights.value=Z.state.sun,Gt.sunLightShadows.value=Z.state.sunShadow,Gt.directionalLights.value=Z.state.directional,Gt.directionalLightShadows.value=Z.state.directionalShadow,Gt.spotLights.value=Z.state.spot,Gt.spotLightShadows.value=Z.state.spotShadow,Gt.rectAreaLights.value=Z.state.rectArea,Gt.ltc_1.value=Z.state.rectAreaLTC1,Gt.ltc_2.value=Z.state.rectAreaLTC2,Gt.pointLights.value=Z.state.point,Gt.pointLightShadows.value=Z.state.pointShadow,Gt.hemisphereLights.value=Z.state.hemi,Gt.sunShadowMatrix.value=Z.state.sunShadowMatrix,Gt.sunShadowCascade.value=Z.state.sunShadowCascade,Gt.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Gt.spotLightMatrix.value=Z.state.spotLightMatrix,Gt.spotLightMap.value=Z.state.spotLightMap,Gt.pointShadowMatrix.value=Z.state.pointShadowMatrix),Y.numLightProbeGrids=bg(_.state.lightProbeGridArray),Y.currentProgram=Te,Y.uniformsList=null,Te}function Tb(R,V,K,Y,Z){let _t=Qt.get(R),Ut=_t.currentProgram.id+","+Y+","+Z,bt=_t.programVariants.get(Ut);return bt===void 0?(bt=ul(R,V,K),_t.programVariants.set(Ut,bt)):(_t.currentProgram=bt,_t.uniformsList=null,_t.outputColorSpace=Y,_t.toneMapping=Z),bt}function Mg(R){if(R.uniformsList===null){let V=R.currentProgram.getUniforms();R.uniformsList=Ma.seqWithValue(V.seq,R.uniforms)}return R.uniformsList}function wg(R,V){let K=Qt.get(R);K.outputColorSpace=V.outputColorSpace,K.batching=V.batching,K.batchingColor=V.batchingColor,K.instancing=V.instancing,K.instancingColor=V.instancingColor,K.instancingMorph=V.instancingMorph,K.skinning=V.skinning,K.morphTargets=V.morphTargets,K.morphNormals=V.morphNormals,K.morphColors=V.morphColors,K.morphTargetsCount=V.morphTargetsCount,K.numClippingPlanes=V.numClippingPlanes,K.numIntersection=V.numClipIntersection,K.vertexAlphas=V.vertexAlphas,K.vertexTangents=V.vertexTangents,K.toneMapping=V.toneMapping}function Ab(R,V,K,Y,Z){V.isScene!==!0&&(V=_e),re.resetTextureUnits();let _t=V.fog,Ut=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?V.environment:null,bt=z===null?w.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:Ae.workingColorSpace,Ct=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Kt=L.get(Y.envMap||Ut,Ct),ie=Y.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Te=!!K.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Gt=!!K.morphAttributes.position,Me=!!K.morphAttributes.normal,gn=!!K.morphAttributes.color,Ze=Es;Y.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Ze=w.toneMapping);let Ye=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,ti=Ye!==void 0?Ye.length:0,Ft=Qt.get(Y),fi=_.state.lights;if(ft===!0&&(Lt===!0||R!==$)){let tn=R===$&&Y.id===G;tt.setState(Y,R,tn)}let Fe=!1,oo=!1;Y.version===Ft.__version?Ft.needsLights&&Ft.lightsStateVersion!==fi.state.version||Z.isBatchedMesh&&Ft.batching===!1||!Z.isBatchedMesh&&Ft.batching===!0||Z.isBatchedMesh&&Ft.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Ft.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Ft.instancing===!1||!Z.isInstancedMesh&&Ft.instancing===!0||Z.isSkinnedMesh&&Ft.skinning===!1||!Z.isSkinnedMesh&&Ft.skinning===!0||Z.isInstancedMesh&&Ft.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Ft.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Ft.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Ft.instancingMorph===!1&&Z.morphTexture!==null||Ft.envMap!==Kt||Y.fog===!0&&Ft.fog!==_t||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==tt.numPlanes||Ft.numIntersection!==tt.numIntersection)||Ft.vertexAlphas!==ie||Ft.vertexTangents!==Te||Ft.morphTargets!==Gt||Ft.morphNormals!==Me||Ft.morphColors!==gn||Ft.morphTargetsCount!==ti||Ft.numLightProbeGrids!==bg(_.state.lightProbeGridArray)?Fe=!0:(Ft.outputColorSpace!==bt||Ft.toneMapping!==Ze)&&(oo=!0):(Fe=!0,Ft.__version=Y.version);let ei=Ft.currentProgram;(Fe===!0||oo===!0)&&(ei=oo===!0?Tb(Y,V,Z,bt,Ze):ul(Y,V,Z),P&&Y.isNodeMaterial&&P.onUpdateProgram(Y,ei,Ft));let th=!1,Mr=!1,ao=!1,Ie=ei.getUniforms(),On=Ft.uniforms;if(dt.useProgram(ei.program)&&(th=!0,Mr=!0,ao=!0),Y.id!==G&&(G=Y.id,Mr=!0),th||$!==R){dt.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Ie.setValue(H,"projectionMatrix",R.projectionMatrix),Ie.setValue(H,"viewMatrix",R.matrixWorldInverse);let Cn=Ie.map.cameraPosition;Cn!==void 0&&Cn.setValue(H,he.setFromMatrixPosition(R.matrixWorld)),Xe.logarithmicDepthBuffer&&Ie.setValue(H,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Ie.setValue(H,"isOrthographic",R.isOrthographicCamera===!0),$!==R&&($=R,Mr=!0,ao=!0)}if(Ft.needsLights&&(fi.state.sunShadowMap.length>0&&Ie.setValue(H,"sunShadowMap",fi.state.sunShadowMap,re),fi.state.directionalShadowMap.length>0&&Ie.setValue(H,"directionalShadowMap",fi.state.directionalShadowMap,re),fi.state.spotShadowMap.length>0&&Ie.setValue(H,"spotShadowMap",fi.state.spotShadowMap,re),fi.state.pointShadowMap.length>0&&Ie.setValue(H,"pointShadowMap",fi.state.pointShadowMap,re)),Z.isSkinnedMesh){Ie.setOptional(H,Z,"bindMatrix"),Ie.setOptional(H,Z,"bindMatrixInverse");let tn=Z.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),Ie.setValue(H,"boneTexture",tn.boneTexture,re))}Z.isBatchedMesh&&(Ie.setOptional(H,Z,"batchingTexture"),Ie.setValue(H,"batchingTexture",Z._matricesTexture,re),Ie.setOptional(H,Z,"batchingIdTexture"),Ie.setValue(H,"batchingIdTexture",Z._indirectTexture,re),Ie.setOptional(H,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Ie.setValue(H,"batchingColorTexture",Z._colorsTexture,re));let es=K.morphAttributes;if((es.position!==void 0||es.normal!==void 0||es.color!==void 0)&&O.update(Z,K,ei),(Mr||Ft.receiveShadow!==Z.receiveShadow)&&(Ft.receiveShadow=Z.receiveShadow,Ie.setValue(H,"receiveShadow",Z.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&V.environment!==null&&(On.envMapIntensity.value=V.environmentIntensity),On.dfgLUT!==void 0&&(On.dfgLUT.value=PT()),Mr){if(Ie.setValue(H,"toneMappingExposure",w.toneMappingExposure),Ft.needsLights&&Eb(On,ao),_t&&Y.fog===!0&&pt.refreshFogUniforms(On,_t),pt.refreshMaterialUniforms(On,Y,wt,Wt,_.state.transmissionRenderTarget[R.id]),Ft.needsLights&&Ft.numLightProbeGrids>0){let tn=S,Cn=0;for(let vs of _.state.lightProbeGridArray)vs.texture!==null&&(tn.textures[Cn]=vs.texture,tn.min[Cn]=vs.boundingBox.min,tn.max[Cn]=vs.boundingBox.max,tn.resolution[Cn]=vs.resolution,tn.intensity[Cn]=vs.intensity,Cn++);for(let vs in tn)tn[vs].length=Cn;On.probesSH.value=tn.textures,On.probesMin.value=tn.min,On.probesMax.value=tn.max,On.probesResolution.value=tn.resolution,On.probesIntensity.value=tn.intensity}Ma.upload(H,Mg(Ft),On,re)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Ma.upload(H,Mg(Ft),On,re),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Ie.setValue(H,"center",Z.center),Ie.setValue(H,"modelViewMatrix",Z.modelViewMatrix),Ie.setValue(H,"normalMatrix",Z.normalMatrix),Ie.setValue(H,"modelMatrix",Z.matrixWorld),Y.uniformsGroups!==void 0){let tn=Y.uniformsGroups;for(let Cn=0,vs=tn.length;Cn<vs;Cn++){let Tg=tn[Cn];Tt.update(Tg,ei),Tt.bind(Tg,ei)}}return ei}function Eb(R,V){R.ambientLightColor.needsUpdate=V,R.sunLights.needsUpdate=V,R.sunLightShadows.needsUpdate=V,R.directionalLights.needsUpdate=V,R.directionalLightShadows.needsUpdate=V,R.pointLights.needsUpdate=V,R.pointLightShadows.needsUpdate=V,R.spotLights.needsUpdate=V,R.spotLightShadows.needsUpdate=V,R.rectAreaLights.needsUpdate=V,R.hemisphereLights.needsUpdate=V}function Cb(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(R,V,K){let Y=Qt.get(R);Y.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),Qt.get(R.texture).__webglTexture=V,Qt.get(R.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:K,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,V){let K=Qt.get(R);K.__webglFramebuffer=V,K.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(R,V=0,K=0){z=R,W=V,F=K;let Y=null,Z=!1,_t=!1;if(R){let bt=Qt.get(R);if(bt.__useDefaultFramebuffer!==void 0){dt.bindFramebuffer(H.FRAMEBUFFER,bt.__webglFramebuffer),nt.copy(R.viewport),ut.copy(R.scissor),Pt=R.scissorTest,dt.viewport(nt),dt.scissor(ut),dt.setScissorTest(Pt),G=-1;return}else if(bt.__webglFramebuffer===void 0)re.setupRenderTarget(R);else if(bt.__hasExternalTextures)re.rebindTextures(R,Qt.get(R.texture).__webglTexture,Qt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let ie=R.depthTexture;if(bt.__boundDepthTexture!==ie){if(ie!==null&&Qt.has(ie)&&(R.width!==ie.image.width||R.height!==ie.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");re.setupDepthRenderbuffer(R)}}let Ct=R.texture;(Ct.isData3DTexture||Ct.isDataArrayTexture||Ct.isCompressedArrayTexture)&&(_t=!0);let Kt=Qt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Kt[V])?Y=Kt[V][K]:Y=Kt[V],Z=!0):R.samples>0&&re.useMultisampledRTT(R)===!1?Y=Qt.get(R).__webglMultisampledFramebuffer:Array.isArray(Kt)?Y=Kt[K]:Y=Kt,nt.copy(R.viewport),ut.copy(R.scissor),Pt=R.scissorTest}else nt.copy(jt).multiplyScalar(wt).round(),ut.copy(ve).multiplyScalar(wt).round(),Pt=Pe;if(K!==0&&(Y=I),dt.bindFramebuffer(H.FRAMEBUFFER,Y)&&dt.drawBuffers(R,Y),dt.viewport(nt),dt.scissor(ut),dt.setScissorTest(Pt),Z){let bt=Qt.get(R.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+V,bt.__webglTexture,K)}else if(_t){let bt=V;for(let Ct=0;Ct<R.textures.length;Ct++){let Kt=Qt.get(R.textures[Ct]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Ct,Kt.__webglTexture,K,bt)}}else if(R!==null&&K!==0){let bt=Qt.get(R.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,bt.__webglTexture,K)}G=-1};function Sg(R){let V=Qt.get(R);return(V.__readFormat!==R.format||V.__readType!==R.type)&&(V.__readFormat=R.format,V.__readType=R.type,V.__formatReadable=Xe.textureFormatReadable(R.format),V.__typeReadable=Xe.textureTypeReadable(R.type)),V}this.readRenderTargetPixels=function(R,V,K,Y,Z,_t,Ut,bt=0){if(!(R&&R.isWebGLRenderTarget)){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=Qt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ut!==void 0&&(Ct=Ct[Ut]),Array.isArray(Ct)&&(Ct=Ct[0]),Ct){let Kt=dt.getBoundFramebuffer(H.READ_FRAMEBUFFER);dt.bindFramebuffer(H.READ_FRAMEBUFFER,Ct);try{let ie=R.textures[bt],Te=ie.format,Gt=ie.type;R.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+bt);let Me=Sg(ie);if(Me.__formatReadable===!1){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Me.__typeReadable===!1){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=R.width-Y&&K>=0&&K<=R.height-Z&&H.readPixels(V,K,Y,Z,ht.convert(Te),ht.convert(Gt),_t)}finally{dt.bindFramebuffer(H.READ_FRAMEBUFFER,Kt)}}},this.readRenderTargetPixelsAsync=async function(R,V,K,Y,Z,_t,Ut,bt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=Qt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ut!==void 0&&(Ct=Ct[Ut]),Array.isArray(Ct)&&(Ct=Ct[0]),Ct)if(V>=0&&V<=R.width-Y&&K>=0&&K<=R.height-Z){let Kt=dt.getBoundFramebuffer(H.READ_FRAMEBUFFER);dt.bindFramebuffer(H.READ_FRAMEBUFFER,Ct);let ie=R.textures[bt],Te=ie.format,Gt=ie.type;R.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+bt);let Me=Sg(ie);if(Me.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Me.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let gn=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,gn),H.bufferData(H.PIXEL_PACK_BUFFER,_t.byteLength,H.STREAM_READ),H.readPixels(V,K,Y,Z,ht.convert(Te),ht.convert(Gt),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),dt.bindFramebuffer(H.READ_FRAMEBUFFER,Kt);let Ze=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await kx(H,Ze,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,gn),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,_t),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(gn),H.deleteSync(Ze),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,V=null,K=0){let Y=Math.pow(2,-K),Z=Math.floor(R.image.width*Y),_t=Math.floor(R.image.height*Y),Ut=V!==null?V.x:0,bt=V!==null?V.y:0;re.setTexture2D(R,0),dt.activeTexture(H.TEXTURE0),H.copyTexSubImage2D(H.TEXTURE_2D,K,0,0,Ut,bt,Z,_t),dt.unbindTexture()},this.copyTextureToTexture=function(R,V,K=null,Y=null,Z=0,_t=0){let Ut,bt,Ct,Kt,ie,Te,Gt,Me,gn,Ze=R.isCompressedTexture?R.mipmaps[_t]:R.image;if(K!==null)Ut=K.max.x-K.min.x,bt=K.max.y-K.min.y,Ct=K.isBox3?K.max.z-K.min.z:1,Kt=K.min.x,ie=K.min.y,Te=K.isBox3?K.min.z:0;else{let Ie=Math.pow(2,-Z);Ut=Math.floor(R.width*Ie),bt=Math.floor(R.height*Ie),R.isDataArrayTexture?Ct=Ze.depth:R.isData3DTexture?Ct=Math.floor(Ze.depth*Ie):Ct=1,Kt=0,ie=0,Te=0}Y!==null?(Gt=Y.x,Me=Y.y,gn=Y.z):(Gt=0,Me=0,gn=0);let Ye=ht.convert(V.format),ti=ht.convert(V.type),Ft;V.isData3DTexture?(re.setTexture3D(V,0),Ft=H.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(re.setTexture2DArray(V,0),Ft=H.TEXTURE_2D_ARRAY):(re.setTexture2D(V,0),Ft=H.TEXTURE_2D),dt.activeTexture(H.TEXTURE0),dt.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,V.flipY),dt.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),dt.pixelStorei(H.UNPACK_ALIGNMENT,V.unpackAlignment);let fi=dt.getParameter(H.UNPACK_ROW_LENGTH),Fe=dt.getParameter(H.UNPACK_IMAGE_HEIGHT),oo=dt.getParameter(H.UNPACK_SKIP_PIXELS),ei=dt.getParameter(H.UNPACK_SKIP_ROWS),th=dt.getParameter(H.UNPACK_SKIP_IMAGES);dt.pixelStorei(H.UNPACK_ROW_LENGTH,Ze.width),dt.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Ze.height),dt.pixelStorei(H.UNPACK_SKIP_PIXELS,Kt),dt.pixelStorei(H.UNPACK_SKIP_ROWS,ie),dt.pixelStorei(H.UNPACK_SKIP_IMAGES,Te);let Mr=R.isDataArrayTexture||R.isData3DTexture,ao=V.isDataArrayTexture||V.isData3DTexture;if(R.isDepthTexture){let Ie=Qt.get(R),On=Qt.get(V),es=Qt.get(Ie.__renderTarget),tn=Qt.get(On.__renderTarget);dt.bindFramebuffer(H.READ_FRAMEBUFFER,es.__webglFramebuffer),dt.bindFramebuffer(H.DRAW_FRAMEBUFFER,tn.__webglFramebuffer);for(let Cn=0;Cn<Ct;Cn++)Mr&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Qt.get(R).__webglTexture,Z,Te+Cn),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Qt.get(V).__webglTexture,_t,gn+Cn)),H.blitFramebuffer(Kt,ie,Kt+Ut,ie+bt,Gt,Me,Gt+Ut,Me+bt,H.DEPTH_BUFFER_BIT,H.NEAREST);dt.bindFramebuffer(H.READ_FRAMEBUFFER,null),dt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(Z!==0||R.isRenderTargetTexture||Qt.has(R)){let Ie=Qt.get(R),On=Qt.get(V);dt.bindFramebuffer(H.READ_FRAMEBUFFER,U),dt.bindFramebuffer(H.DRAW_FRAMEBUFFER,D);for(let es=0;es<Ct;es++)Mr?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ie.__webglTexture,Z,Te+es):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Ie.__webglTexture,Z),ao?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,On.__webglTexture,_t,gn+es):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,On.__webglTexture,_t),Z!==0?H.blitFramebuffer(Kt,ie,Kt+Ut,ie+bt,Gt,Me,Gt+Ut,Me+bt,H.COLOR_BUFFER_BIT,H.NEAREST):ao?H.copyTexSubImage3D(Ft,_t,Gt,Me,gn+es,Kt,ie,Ut,bt):H.copyTexSubImage2D(Ft,_t,Gt,Me,Kt,ie,Ut,bt);dt.bindFramebuffer(H.READ_FRAMEBUFFER,null),dt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else ao?R.isDataTexture||R.isData3DTexture?H.texSubImage3D(Ft,_t,Gt,Me,gn,Ut,bt,Ct,Ye,ti,Ze.data):V.isCompressedArrayTexture?H.compressedTexSubImage3D(Ft,_t,Gt,Me,gn,Ze.width,Ze.height,Ct,Ye,Ze.data):H.texSubImage3D(Ft,_t,Gt,Me,gn,Ut,bt,Ct,Ye,ti,Ze):R.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,_t,Gt,Me,Ut,bt,Ye,ti,Ze.data):R.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,_t,Gt,Me,Ze.width,Ze.height,Ye,Ze.data):H.texSubImage2D(H.TEXTURE_2D,_t,Gt,Me,Ut,bt,Ye,ti,Ze);dt.pixelStorei(H.UNPACK_ROW_LENGTH,fi),dt.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Fe),dt.pixelStorei(H.UNPACK_SKIP_PIXELS,oo),dt.pixelStorei(H.UNPACK_SKIP_ROWS,ei),dt.pixelStorei(H.UNPACK_SKIP_IMAGES,th),_t===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&H.generateMipmap(Ft),dt.unbindTexture()},this.initRenderTarget=function(R){Qt.get(R).__webglFramebuffer===void 0&&re.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?re.setTextureCube(R,0):R.isData3DTexture?re.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?re.setTexture2DArray(R,0):re.setTexture2D(R,0),dt.unbindTexture()},this.resetState=function(){W=0,F=0,z=null,dt.reset(),St.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ae._getUnpackColorSpace()}};var li,Sn=[],Tv=[],Aa=[],Ta=new k,R0="ams-keep",C0=40,of=8,E0=(n,t,e)=>Math.min(e,Math.max(t,n)),IT=n=>document.querySelector(n),LT=[{n:"Dam Square",x:-505,z:672,r:55,k:"Square",a:"The heart of the city, and where the Amstel was dammed in the 13th century."},{n:"Centraal Station",lm:"Amsterdam Centraal",r:70},{n:"Leidseplein",x:-1235.7,z:1675.1,r:45,k:"Square",a:"Caf\xE9s, theatres and trams, where the road from Leiden once reached the city gate."},{n:"Rembrandtplein",lm:"Rembrandtplein",r:45}],af=()=>{try{localStorage.setItem(R0,JSON.stringify(Sn.map(({n,x:t,z:e,r:i,lm:s,k:r,pn:o,a,off:l})=>({n,a,off:l,x:+t.toFixed(1),z:+e.toFixed(1),r:i,lm:s,k:r,pn:o}))))}catch{}};function lf(n){li=n;let t=null;try{t=JSON.parse(localStorage.getItem(R0))}catch{}Sn=(Array.isArray(t)?t:LT).map(e=>({...e})).filter(e=>{let i=e.lm&&li.lms.find(s=>s.n==e.lm);return i&&(e.x=i.x,e.z=i.z),e&&e.n&&isFinite(e.x)&&isFinite(e.z)&&li.inside(e.x,e.z)}).slice(0,C0),ec()}function ec(){Tv.forEach(n=>n.remove()),Tv=Sn.map(n=>{let t=document.createElement("div");t.className="kp";let e=document.createElement("b"),i=document.createElement("span");return e.textContent=n.n,t.append(e,i),IT("#tags").appendChild(t),n.e=t,n.s=i,n.w=0,n.g=li.terr(n.x,n.z),t});for(let n of li.lms)n.kept=Sn.some(t=>t.lm==n.n&&!t.off)}var cf=(n,t)=>t.yr!=null?n.lm==t.n:n===t||Math.hypot(n.x-t.x,n.z-t.z)<4&&(n.pn==t.n||n.n==t.n||t.spot),Ea=()=>Sn,Eo=n=>Sn.some(t=>cf(t,n)),P0=n=>Sn.some(t=>!t.off&&cf(t,n)),hf=n=>Sn.findIndex(t=>cf(t,n));function Ca(n){let t=hf(n);if(t>=0){let e=Sn[t].n;return Ev(t),li.toast(`${e} is no longer saved`),!1}return Av(n.x,n.z,n.n,n.yr!=null?{lm:n.n,r:25}:n.c!==void 0?{pn:n.n,k:n.k}:{})}function Av(n,t,e,i={}){if(Sn.length>=C0)return li.toast(`You can save ${C0} places. Take one out first`),!1;if(!li.inside(n,t))return li.toast("That is outside this map"),!1;let s=Sn.filter(r=>!r.off).length>=of;return Sn.push({n:e,x:n,z:t,r:14,off:s,...i}),af(),ec(),li.toast(s?`${e} saved. Its label is off, as ${of} are on already`:`${e} saved`),!0}function I0(n){let t=Sn[n];if(t.off&&Sn.filter(e=>!e.off).length>=of){li.toast(`${of} labels can be on at once. Switch one off first`);return}t.off=!t.off,af(),ec()}function Ev(n){Sn.splice(n,1),af(),ec()}function L0(n,t){t=(t||"").trim().slice(0,40),t&&(Sn[n].n=t,af(),ec())}function NT(){Sn=[];try{localStorage.removeItem(R0)}catch{}lf(li)}function N0(n,t,e){let i=li.P,s=innerWidth,r=innerHeight;Aa=[];let o=[];for(let l of Sn){let c=Math.hypot(l.x-i.x,l.z-i.z);if(l.d=c,l.q=null,n||l.off||l===t||t&&cf(l,t)||c<(l.r||14))continue;let h=Math.max(l.g,i.fly?-9:i.y)+(i.fly?16:E0(c*.13,5,150));Ta.set(l.x,i.fly?l.g+16:h,l.z).project(li.cam),!(Ta.z>1||Math.abs(Ta.x)>1||Math.abs(Ta.y)>1.3)&&(l.q=[(Ta.x*.5+.5)*s,(-Ta.y*.5+.5)*r],o.push(l))}o.sort((l,c)=>l.d-c.d);for(let l of o){let c=l.d>260;l.far!==c&&(l.far=c,l.e.classList.toggle("far",c),l.w=0);let h=l.d>=950?(l.d/1e3).toFixed(1)+" km":Math.round(l.d/10)*10+" m";l.t!=h&&(l.t=h,l.s.textContent=h),l.w||(l.w=l.e.offsetWidth||90);let f=c?24:30,u=l.w/2+4,d=E0(l.q[0],u,s-u),p=E0(l.q[1],li.top(),r*.8),v=0;for(;v<4&&Aa.some(x=>Math.abs(x[0]-d)<x[2]/2+u&&Math.abs(x[1]-p)<(x[3]+f)/2+2);)p+=f+3,v++;if(v>3){l.q=null;continue}Aa.push([d,p,l.w,f,l]),l.e.style.transform=`translate(-50%,-100%) translate(${d|0}px,${p|0}px)`}let a=e?.5:1;for(let l of Sn){let c=l.q?a:0;(l.v!==c||l.e.style.opacity==="")&&(l.v=c,l.e.style.opacity=c)}return Aa}var nc=()=>Aa,D0=n=>{let t=Aa.find(e=>n(e[4].e));return t?t[4]:null};function U0(n,t){if(n.lm){let e=li.lms.find(i=>i.n==n.lm);if(e)return e}if(n.pn){let e=t.find(i=>i.n==n.pn&&Math.hypot(i.x-n.x,i.z-n.z)<4);if(e)return e}return n}function F0(n,t,e,i,s){n.font='600 13px "Segoe UI",system-ui',n.textAlign="center";for(let r of Sn){if(r.lm)continue;let o=t(r.x),a=e(r.z);o<-60||a<0||o>i+60||a>s+20||(n.fillStyle="#fff",n.strokeStyle="#15181c",n.lineWidth=2,n.beginPath(),n.arc(o,a,5.5,0,7),n.fill(),n.stroke(),n.lineWidth=3,n.strokeText(r.n,o,a-10),n.fillText(r.n,o,a-10))}}var W0={};ys(W0,{NICE:()=>sc,at:()=>Wi,height:()=>B0,init:()=>z0,list:()=>H0,see:()=>G0,tick:()=>V0});var Tn,ic=[],Nv={},O0=new Map,Pa=20,Ra=.17,Dv=(n,t,e)=>Math.min(e,Math.max(t,n)),df=(n,t,e)=>(e=Dv((e-n)/(t-n),0,1),e*e*(3-2*e)),Cv={"Centraal Station":null,Azartplein:[1,-.2],Matterhorn:[-1,.3],Flevopark:[1,.2],Sloterpark:[-1,0],Sloterdijk:[-1,-.5],Muiderpoortstation:[1,.6],Westergasfabriek:[-.4,-1],Amstelveen:[0,1],Zoutkeetsgracht:[-.3,-1],Amstelstation:[.7,1],"Lambertus Zijlplein":[-1,-.1],Zeilstraat:[-.6,1],Diemen:[1,.7],Oostpoort:[1,.7],"Uithoorn Centrum":[-.2,1],Oudenaardeplantsoen:[-.7,1],Drentepark:[0,1],"Osdorp Dijkgraafsplein":[-1,.1],"Franz Kafkastraat":[1,0],"De Boelelaan/VU":[-.1,1]},sc={Oudenaardeplantsoen:"Nieuw Sloten",Drentepark:"Station RAI","Osdorp Dijkgraafsplein":"Osdorp","Franz Kafkastraat":"IJburg",Matterhorn:"Osdorp De Aker","Lambertus Zijlplein":"Geuzenveld","Uithoorn Centrum":"Uithoorn",Westergasfabriek:"Westergas"};function B0(n,t){let e=O0.get(Math.floor(n/Pa)+","+Math.floor(t/Pa));if(!e)return 0;let i=0;for(let s of e){let r=DT(s,n,t);if(!r)continue;let[o,a]=r;i=Math.max(i,Ra*df(0,1.4,o)*df(0,1.4,s.len-o)*(a>=0&&a<=s.w?1:0))}return i}function DT(n,t,e){let i=null;for(let s=1;s<n.p.length;s++){let[r,o,a]=n.p[s-1],[l,c,h]=n.p[s],f=l-r,u=c-o,d=f*f+u*u,p=((t-r)*f+(e-o)*u)/d;if(p<-.02||p>1.02)continue;let v=Math.sqrt(d),x=((t-r)*-u+(e-o)*f)/v*n.sd-n.e;x>-.1&&x<n.w+.1&&(!i||Math.abs(x)<Math.abs(i[1]))&&(i=[a+(h-a)*p,x])}return i}function Wi(n,t,e=0){let i=1;for(;i<n.p.length-1&&n.p[i][2]<t;)i++;let s=n.p[i-1],r=n.p[i],o=r[2]-s[2],a=(t-s[2])/o,l=(r[0]-s[0])/o,c=(r[1]-s[1])/o,h=-c*n.sd,f=l*n.sd;return{x:s[0]+(r[0]-s[0])*a+h*(n.e+e),z:s[1]+(r[1]-s[1])*a+f*(n.e+e),tx:l,tz:c,nx:h,nz:f}}var Rv="attribute vec4 aC;attribute vec3 aQ;varying vec3 vW,vN;varying vec4 vC;varying vec3 vQ;void main(){vW=position;vN=normal;vC=aC;vQ=aQ;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",Pv=`varying vec3 vW,vN;varying vec4 vC;varying vec3 vQ;void main(){clipit(vW);vec3 n=normalize(vN);vec3 V=normalize(uEye-vW);if(dot(n,V)<0.)n=-n;vec2 L=lightAt(vW);vec3 a=vC.rgb;vec3 em=vec3(0.);
 if(vQ.z>.5&&vQ.z<1.5){float u=vQ.x,v=vQ.y,w=max(length(dFdx(vW)),length(dFdy(vW)))+1e-4,fa=1.-smoothstep(.01,.08,w);vec2 q=vec2(u,v)/.30,f=fract(q);float id=h1(floor(q));a=vec3(.235,.228,.215)*(.86+.26*id)*mix(1.,.72+.28*smoothstep(0.,.05,f.x)*smoothstep(0.,.05,f.y),fa);
  float e=1.-smoothstep(.10,.10+w,v);a=mix(a,vec3(.47,.46,.43),e);
  float b=smoothstep(.13,.13+w,v)*(1.-smoothstep(.43,.43+w,v));float d=abs(fract(u/.60)-.5)*.60;float pale=1.-smoothstep(.15,.15+w,d);a=mix(a,mix(vec3(.10,.10,.105),vec3(.62,.61,.57),pale),b);
  float r=smoothstep(.72,.72+w,v)*(1.-smoothstep(1.02,1.02+w,v));float rb=1.-smoothstep(.022,.022+w,abs(fract((v-.72)/.075)-.5)*.075);float gap=step(.06,fract(u/1.2));a=mix(a,mix(vec3(.24,.235,.22),vec3(.66,.60,.45),mix(.55,rb,smoothstep(.06,.02,w)))*(.75+.25*gap),r*gap);}
 else if(vQ.z>1.5)em=a*uNight*1.25;
 float al=vC.a;vec3 c=shade(a,n,vW,mix(L.r,1.,.35),L.g)+em;if(al<.9){float fz=pow(1.-abs(dot(n,V)),3.);vec3 r=reflect(-V,n);r.y=abs(r.y);c=mix(c,skyc(normalize(r)),.25+.5*fz);al=clamp(al+.45*fz,0.,.8);}gl_FragColor=vec4(tone(fogit(c,vW)),al);}`,UT="varying vec3 vW;varying vec2 vT;uniform sampler2D tA;uniform float uGl;void main(){clipit(vW);vec3 t=pow(texture2D(tA,vT).rgb,vec3(2.2));vec2 L=lightAt(vW);vec3 c=t*(uAmb*.8+uSunCol*.18+vec3(1.,.62,.28)*L.g*uNight*.5)+t*uGl*mix(.55,1.5,uNight);gl_FragColor=vec4(tone(fogit(c,vW)),1.);}",FT="varying vec3 vW;varying vec2 vT;void main(){vW=position;vT=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",Ls=[.055,.06,.066],k0=[.13,.135,.14],Iv=[.34,.35,.36],kT=[.045,.05,.055],pf=class{constructor(){this.v=[],this.n=[],this.c=[],this.q=[],this.i=[]}quad(t,e,i,s=1,r=0,o=null){let a=this.v.length/3;t.forEach((l,c)=>{this.v.push(...l),this.n.push(...e),this.c.push(...i,s),this.q.push(...o?o[c]:[0,0],r)}),this.i.push(a,a+1,a+2,a,a+2,a+3)}geo(){let t=new we,e=(i,s,r)=>t.setAttribute(i,new Ot(s,r));return e("position",this.v,3),e("normal",this.n,3),e("aC",this.c,4),e("aQ",this.q,3),t.setIndex(this.i),t}},gi=(n,t,e,i)=>[n.x+n.tx*t+n.nx*e,i,n.z+n.tz*t+n.nz*e];function Bn(n,t,e,i,s,r,o,a,l,c=1,h=0){let f=(d,p)=>[t.tx*d+t.nx*p,0,t.tz*d+t.nz*p],u=(d,p,v)=>gi(t,d,p,v);n.quad([u(e,s,o),u(i,s,o),u(i,s,a),u(e,s,a)],f(0,-1),l,c,h),n.quad([u(e,r,o),u(i,r,o),u(i,r,a),u(e,r,a)],f(0,1),l,c,h),n.quad([u(e,s,o),u(e,r,o),u(e,r,a),u(e,s,a)],f(-1,0),l,c,h),n.quad([u(i,s,o),u(i,r,o),u(i,r,a),u(i,s,a)],f(1,0),l,c,h),n.quad([u(e,s,a),u(i,s,a),u(i,r,a),u(e,r,a)],[0,1,0],l,c,h),n.quad([u(e,s,o),u(i,s,o),u(i,r,o),u(e,r,o)],[0,-1,0],l,c,h)}function OT(n){let t=new pf,e=new pf;n.pan=[];let i=(o,a)=>Tn.terr0(o,a)+.02,s=[0,1.4];for(let o=4;o<n.len-2.4;o+=3)s.push(o);s.push(n.len-1.4,n.len);let r=s.map(o=>{let a=Ra*df(0,1.4,o)*df(0,1.4,n.len-o),l=Wi(n,o,0),c=Wi(n,o,n.w);return{u:o,A:l,B:c,ya:i(l.x,l.z),yb:i(c.x,c.z),h:a}});for(let o=1;o<r.length;o++){let a=r[o-1],l=r[o],c=(h,f,u)=>{let d=f?h.B:h.A;return[d.x,(f?h.yb:h.ya)+u,d.z]};t.quad([c(a,0,a.h),c(l,0,l.h),c(l,1,l.h),c(a,1,a.h)],[0,1,0],[1,1,1],1,1,[[a.u,0],[l.u,0],[l.u,n.w],[a.u,n.w]]),t.quad([c(a,0,-.1),c(l,0,-.1),c(l,0,l.h),c(a,0,a.h)],[-a.A.nx,0,-a.A.nz],[.4,.39,.36]),t.quad([c(a,1,-.1),c(l,1,-.1),c(l,1,l.h),c(a,1,a.h)],[a.A.nx,0,a.A.nz],[.36,.35,.33])}if(!n.bare){n.dir=[n.n0[1],-n.n0[0]];let o=Wi(n,n.len/2),a=o.tx*n.dir[0]+o.tz*n.dir[1]>0,l=v=>a?n.len*v:n.len*(1-v),c=Dv(n.w-.95,.75,1.45),h=n.w-.16,f=4.3,u=n.len>=38&&n.w>=2.4;(n.sh?u?[.34,.34+(f+3.2)/n.len]:[.42]:[]).forEach((v,x)=>{let m=Wi(n,l(v),0);a||(m.tx=-m.tx,m.tz=-m.tz);let b=i(m.x+m.nx*h,m.z+m.nz*h)+Ra,A=2.42,S=-f/2,T=f/2,_=h-c;for(let M of[S,S+f/3,S+f*2/3,T])Bn(t,m,M-.035,M+.035,h-.07,h,b,b+A,Ls);Bn(t,m,S-.035,S+.035,_+.25,_+.32,b,b+A,Ls),Bn(t,m,S-.12,T+.12,h-.09,h+.02,b+A-.02,b+A+.1,Ls),Bn(t,m,S-.12,T+.12,_-.22,_-.12,b+A+.04,b+A+.15,Ls);for(let M=0;M<4;M++){let w=S-.08+(f+.16)*M/3;Bn(t,m,w-.04,w+.04,_-.15,h,b+A+.02,b+A+.1,Ls)}e.quad([gi(m,S-.1,_-.15,b+A+.12),gi(m,T+.1,_-.15,b+A+.12),gi(m,T+.1,h,b+A+.07),gi(m,S-.1,h,b+A+.07)],[0,1,0],[.34,.42,.42],.42),e.quad([gi(m,S,h-.035,b+.32),gi(m,T,h-.035,b+.32),gi(m,T,h-.035,b+A-.05),gi(m,S,h-.035,b+A-.05)],[m.nx,0,m.nz],[.3,.38,.38],.16),e.quad([gi(m,S,_+.3,b+.25),gi(m,S,h,b+.25),gi(m,S,h,b+A-.05),gi(m,S,_+.3,b+A-.05)],[m.tx,0,m.tz],[.3,.38,.38],.16);for(let M=0;M<5;M++)Bn(e,m,S+.06,T-.06,h-.045,h-.03,b+1.42+M*.045,b+1.442+M*.045,[.62,.64,.64],.75);if(Bn(t,m,S+.02,T-.02,h-.06,h-.01,b+.24,b+.32,Ls),n.be){Bn(t,m,S+1.15,S+2.75,h-.5,h-.12,b+.45,b+.5,Iv);for(let M of[S+1.35,S+2.55])Bn(t,m,M-.03,M+.03,h-.45,h-.1,b+.12,b+.45,Ls)}Bn(t,m,T-.14,T+.1,h-Math.min(1.25,c),h+.02,b+.1,b+2.12,Ls);let g=Math.min(1.25,c)-.14,y=h-.07-g/2;n.pan.push({k:"ad",n:(n.i*2+x)%3,o:m,a:T+.108,b:y,y:b+1.13,w:g,h:1.72,f:1,gl:1},{k:"ad",n:(n.i*2+x+1)%3,o:m,a:T-.148,b:y,y:b+1.13,w:g,h:1.72,f:-1,gl:1}),x==0&&(Bn(t,m,T-1.45,T-.32,h-.1,h-.05,b+.82,b+1.98,k0),n.pan.push({k:"map",o:m,a:T-.885,b:h-.108,y:b+1.4,w:1.04,h:1.06,f:0,gl:.12}))});let p=n.lines.length>0;{let v=Wi(n,l(Math.min(.8,1-3/n.len)),n.w-.42);a||(v.tx=-v.tx,v.tz=-v.tz);let x=i(v.x,v.z)+Ra;if(p){Bn(t,v,-.085,.085,-.19,.19,x-.1,x+2.72,k0),Bn(t,v,-.11,.11,-.42,.3,x+2.52,x+2.78,k0),Bn(t,v,-.1,.1,-.86,.66,x+2.78,x+3.7,kT);for(let m of[1,-1])n.pan.push({k:"dep",o:v,a:.108*m,b:-.1,y:x+3.24,w:1.42,h:.8,f:m,gl:1})}}{let v=Wi(n,l(Math.min(.92,1-1.6/n.len)),n.w-.34);a||(v.tx=-v.tx,v.tz=-v.tz);let x=i(v.x,v.z)+Ra;Bn(t,v,-.035,.035,-.035,.035,x-.1,x+2.95,Iv),Bn(t,v,-.045,.045,-.52,-.04,x+2.05,x+2.92,Ls);for(let A of[1,-1])n.pan.push({k:"sign",o:v,a:.052*A,b:-.28,y:x+2.485,w:.45,h:.84,f:A,gl:.35});let m=Wi(n,l(Math.min(.66,1-5/n.len)),n.w-.36),b=i(m.x,m.z)+Ra;Bn(t,m,-.19,.19,-.17,.17,b,b+.92,[.05,.075,.06]),Bn(t,m,-.21,.21,-.19,.19,b+.92,b+.98,Ls)}}n.m=new ke(t.geo(),Tn.S1),n.g=e.i.length?new ke(e.geo(),Tn.S2):null;for(let o of[n.m,n.g])o&&(o.frustumCulled=!1,o.visible=!1,o.renderOrder=o==n.g?6:0,Tn.scene.add(o));n.box=new pi().setFromBufferAttribute(n.m.geometry.getAttribute("position"))}var Ds='"Avenir Next","Helvetica Neue","Segoe UI",Arial,sans-serif',mf=(n,t)=>{let e=document.createElement("canvas");return e.width=n,e.height=t,[e,e.getContext("2d")]},Ns=(n,t,e,i,s,r,o=600)=>{n.font=`${o} ${r}px ${Ds}`;let a=n.measureText(t).width;a>s&&(n.font=`${o} ${r*s/a}px ${Ds}`),n.fillText(t,e,i)},BT=(n,t)=>{let e=(Nv[t]||[]).filter(r=>!(r=="Centraal Station"&&/Centraal/.test(n.name))),i=null,s=-9;for(let r of e){let o=Cv[r]===null?[-n.p[0][0],100-n.p[0][1]]:Cv[r]||[0,0],a=(o[0]*n.dir[0]+o[1]*n.dir[1])/(Math.hypot(...o)||1);a>s&&(s=a,i=r)}return i?sc[i]||i:""},zT=n=>(n=Math.sin(n*127.1)*43758.5,n-Math.floor(n));function Uv(n,t){let[e,i]=mf(512,288),s=[],r=0,o=t[0]*60+t[1];n.lines.forEach((l,c)=>{let h=BT(n,l);if(!h)return;let f=7+l.length+c%4,u=Math.floor(zT(n.i*9+c)*f);for(let d=0;d<3;d++)s.push([(u-o%f+f)%f+d*f,l,h])}),s.sort((l,c)=>l[0]-c[0]);let a=Tn.due&&Tn.due(n,t[0]+t[1]/60);return a?s.splice(0,99,...a):(t[0]>=1&&t[0]<5||t[0]==5&&t[1]<36||t[0]==0&&t[1]>=36)&&(s.length=0),i.fillStyle="#1d2fb4",i.fillRect(0,0,512,288),i.fillStyle="#2f57e6",i.fillRect(0,0,512,48),i.fillStyle="#fff",i.textBaseline="middle",Ns(i,"Vertrek trams",14,25,260,31),i.fillStyle="#0b1030",i.fillRect(418,7,84,34),i.fillStyle="#fff",i.font=`600 26px ${Ds}`,i.fillText(String(t[0]).padStart(2,"0")+":"+String(t[1]).padStart(2,"0"),426,25),i.fillStyle="#c9d6ff",i.font=`500 15px ${Ds}`,i.fillText("Lijn  Richting",14,61),i.fillText("Vertrek",390,61),s.length||(i.fillStyle="#fff",Ns(i,Tn.fest&&Tn.fest()?"Koningsdag: geen trams":"Eerste tram rond 5.40",16,140,480,34),Tn.fest&&Tn.fest()&&Ns(i,"in het centrum. Fijne dag!",16,185,480,30)),s.slice(0,6).forEach(([l,c,h],f)=>{let u=74+f*35;i.fillStyle=f%2?"#aebff0":"#e8eefc",i.fillRect(0,u,512,35),i.fillStyle="#10206e",i.font=`650 24px ${Ds}`,i.fillText(c,16,u+18),Ns(i,h,64,u+18,300,24,500),i.fillText(l<1?"nu":l+" min",390,u+18)}),e}function GT(n){let[t,e]=mf(256,478);e.fillStyle="#0b3f9e",e.fillRect(0,0,256,478),e.fillStyle="#ffd21f",e.fillRect(0,0,256,74),e.fillStyle="#10161c",e.textBaseline="middle",e.textAlign="center",e.font=`800 50px ${Ds}`,e.fillText("TRAM",128,40),e.fillStyle="#fff";let i=n.name.split(" "),s=n.name,r="";if(n.name.length>11&&i.length>1){let a=Math.ceil(i.length/2);s=i.slice(0,a).join(" "),r=i.slice(a).join(" ")}return Ns(e,s,128,r?112:126,228,40,700),r&&Ns(e,r,128,156,228,40,700),n.lines.slice(0,8).forEach((a,l)=>{let c=l%2,h=Math.floor(l/2),f=c?184:72,u=222+h*64;e.fillStyle="#fff",e.beginPath(),e.roundRect(f-44,u-26,88,52,9),e.fill(),e.fillStyle="#0b3f9e",e.font=`800 40px ${Ds}`,e.fillText(a,f,u+2)}),t}var VT=[n=>{n.fillStyle="#ff7a00",n.fillRect(0,0,256,368),n.fillStyle="#fff";for(let t=0;t<26;t++){n.globalAlpha=.9,n.fillStyle=["#fff","#d4001a","#123f9e"][t%3],n.beginPath(),n.moveTo(t*22-130+(t>12,0),t>12?62:0);let e=t%13*21,i=t>12?56:22;n.moveTo(e,i),n.lineTo(e+18,i),n.lineTo(e+9,i+26),n.fill()}n.globalAlpha=1,n.fillStyle="#fff",n.textAlign="center",Ns(n,"Koningsdag",128,176,228,48,800),n.font=`800 92px ${Ds}`,n.fillText("27",128,268),n.font=`700 38px ${Ds}`,n.fillText("april",128,324)},n=>{n.fillStyle="#f6e7c9",n.fillRect(0,0,256,368);for(let t=0;t<15;t++){let e=24+t%5*52+(t>4?0:8),i=150+Math.floor(t/5)*62;n.strokeStyle="#2f7d3b",n.lineWidth=6,n.beginPath(),n.moveTo(e,i),n.lineTo(e,i+60),n.stroke(),n.fillStyle=["#d6213c","#f2a516","#c83c8c"][t%3],n.beginPath(),n.moveTo(e-16,i-28),n.lineTo(e-7,i-16),n.lineTo(e,i-32),n.lineTo(e+7,i-16),n.lineTo(e+16,i-28),n.lineTo(e+14,i+2),n.quadraticCurveTo(e,i+14,e-14,i+2),n.fill()}n.fillStyle="#1d3b2a",n.textAlign="center",Ns(n,"Tulpen",128,66,220,60,800),n.font=`500 24px ${Ds}`,n.fillText("de hele maand april",128,98)},n=>{n.fillStyle="#0d6b74",n.fillRect(0,0,256,368),n.fillStyle="#ffd21f",n.beginPath(),n.arc(190,84,40,0,7),n.fill(),n.strokeStyle="#fff",n.lineWidth=7;for(let t of[78,182])n.beginPath(),n.arc(t,246,42,0,7),n.stroke();n.beginPath(),n.moveTo(78,246),n.lineTo(112,184),n.lineTo(164,184),n.lineTo(128,246),n.lineTo(78,246),n.moveTo(112,184),n.lineTo(128,246),n.moveTo(182,246),n.lineTo(158,160),n.lineTo(182,152),n.moveTo(100,172),n.lineTo(124,172),n.stroke(),n.fillStyle="#fff",n.textAlign="center",Ns(n,"Mooi weer",128,330,220,44,800)}].map(n=>()=>{let[t,e]=mf(256,368);return n(e),t});function HT(n){let[t,e]=mf(384,392);e.fillStyle="#f3f5f6",e.fillRect(0,0,384,392),e.fillStyle="#0b3f9e",e.fillRect(0,0,384,44),e.fillStyle="#fff",e.textBaseline="middle",Ns(e,n.name,14,24,350,26,700);let i=Wi(n,n.len/2),s=Tn.map(),r=Tn.H,o=170,a=s.width/(r.x1-r.x0),l=(i.x+r.ox-r.x0)*a,c=(r.y1-(-i.z+r.oy))*a;return e.filter="brightness(1.55) saturate(.8)",e.drawImage(s,l-o*a,c-o*a,2*o*a,2*o*a,12,54,360,326),e.filter="none",e.fillStyle="#d6213c",e.beginPath(),e.arc(192,217,9,0,7),e.fill(),e.fillStyle="#fff",e.beginPath(),e.arc(192,217,3.5,0,7),e.fill(),t}var Lv={},ff=n=>{let t=new Js(n);return t.anisotropy=4,t};function WT(n,t){n.on=[];for(let e of n.pan){let i;e.k=="ad"?i=Lv["a"+e.n]||(Lv["a"+e.n]=ff(VT[e.n]())):e.k=="dep"?i=n.td||(n.td=ff(Uv(n,t))):e.k=="sign"?i=n.ts||(n.ts=ff(GT(n))):i=n.tm||(n.tm=ff(HT(n)));let s=e.o,r=new we,o=e.w/2,a=e.h/2,l=e.f==0?[[e.a-o,e.b],[e.a+o,e.b]]:[[e.a,e.b-o],[e.a,e.b+o]],c=gi(s,l[0][0],l[0][1],0),h=gi(s,l[1][0],l[1][1],0),f=e.f==0?[-s.nx,-s.nz]:[s.tx*e.f,s.tz*e.f],u=(h[0]-c[0])*f[1]-(h[2]-c[2])*f[0],[d,p]=u>0?[c,h]:[h,c];r.setAttribute("position",new Ot([d[0],e.y-a,d[2],p[0],e.y-a,p[2],p[0],e.y+a,p[2],d[0],e.y+a,d[2]],3)),r.setAttribute("uv",new Ot([0,0,1,0,1,1,0,1],2)),r.setIndex([0,1,2,0,2,3]);let v=new ke(r,Tn.mat(FT,UT,{tA:{value:i},uGl:{value:e.gl}}));v.frustumCulled=!1,Tn.scene.add(v),n.on.push(v)}n.hm=t[0]*60+t[1]}function qT(n){for(let t of n.on)Tn.scene.remove(t),t.geometry.dispose(),t.material.dispose();n.on=null;for(let t of["td","ts","tm"])n[t]&&(n[t].dispose(),n[t]=null)}function z0(n,t){return Tn=n,Nv=t.to,Tn.S1=Tn.mat(Rv,Pv),Tn.S2=Tn.mat(Rv,Pv,{},{transparent:!0,depthWrite:!1}),ic=t.s.map(([e,i,s,r,o,a,l],c)=>{let h=[];for(let p=0;p<l.length;p+=2){let v=l[p]/10,x=l[p+1]/10,m=h[h.length-1];h.push([v,x,m?m[2]+Math.hypot(v-m[0],x-m[1]):0])}let f={i:c,name:e,lines:i,e:s,w:r,sd:o,sh:a&1,be:a&2,bare:!!(a&4),p:h,len:h[h.length-1][2]},u=Wi(f,f.len/2);f.x=u.x,f.z=u.z,f.n0=[u.nx,u.nz];let d=f.len/2+6;for(let p=Math.floor((u.x-d)/Pa);p<=Math.floor((u.x+d)/Pa);p++)for(let v=Math.floor((u.z-d)/Pa);v<=Math.floor((u.z+d)/Pa);v++){let x=p+","+v,m=O0.get(x);m||O0.set(x,m=[]),m.push(f)}return f}),ic}var XT=0;function G0(n,t,e,i){let s=Math.min(t,i?0:420);for(let r of ic){let o=Math.hypot(r.x-n.x,r.z-n.z,(n.y-2)*.6);if(o<s&&!r.m&&OT(r),!r.m)continue;let a=o<s&&e.intersectsBox(r.box);if(r.m.visible=a,r.g&&(r.g.visible=a&&o<260),r.on)for(let l of r.on)l.visible=a&&o<190}}function V0(n,t){if(XT++%12)return;let e=(t+24)%24,i=[e|0,Math.floor(e%1*60)],s=null;for(let r of ic){if(!r.m||r.bare)continue;let o=Math.hypot(r.x-n.x,r.z-n.z,n.y-2);o<150&&!r.on?(!s||o<s.d)&&(s={s:r,d:o}):o>230&&r.on?qT(r):r.on&&r.td&&o<70&&(r.hm!=i[0]*60+i[1]||performance.now()-(r.tt||0)>6e3)&&performance.now()-(r.tt||0)>900&&(r.tt=performance.now(),r.hm=i[0]*60+i[1],r.td.image=Uv(r,i),r.td.needsUpdate=!0)}s&&WT(s.s,i)}var H0=()=>ic;var pm={};ys(pm,{Flock:()=>sn,PAINT:()=>am,_t:()=>_5,at:()=>mt,bx:()=>Dt,clamp:()=>Ii,due:()=>lm,fest:()=>Gf,hash:()=>Zt,init:()=>hm,join:()=>un,near:()=>dm,on:()=>y5,party:()=>Nn,see:()=>fm,service:()=>t5,set:()=>Vf,tick:()=>um,wet:()=>cm});var hs=[1,1,1];var X0=.9,YT=.49,$T=1.4,ZT=1.125,vn=1.625,gf=(n,t,e)=>new k(n,t,e),Ia=(n,t,e)=>(e=Math.min(1,Math.max(0,(e-n)/(t-n))),e*e*(3-2*e)),kv=(n,t)=>{let e=new we;return e.setAttribute("position",new Ot(n,3)),e.setIndex(t),e.computeVertexNormals(),e.userData.s=1,e};function Yn(n,t){t<8&&n.length>3&&(n=n.filter((s,r)=>r%2==0||r==n.length-1));let e=[],i=[];n.forEach(([s,r,o,a,l])=>{for(let c=0;c<t;c++){let h=c/t*Math.PI*2;e.push(r+Math.sin(h)*a,s,o+Math.cos(h)*l)}});for(let s=1;s<n.length;s++)for(let r=0;r<t;r++){let o=(s-1)*t+r,a=(s-1)*t+(r+1)%t,l=o+t,c=a+t;n[s][0]>n[s-1][0]?i.push(o,a,c,o,c,l):i.push(o,c,a,o,l,c)}for(let s of[0,n.length-1]){let r=e.length/3,[o,a,l]=n[s],c=n[s][0]>=n[s?s-1:1][0];e.push(a,o,l);for(let h=0;h<t;h++){let f=s*t+h,u=s*t+(h+1)%t;c?i.push(r,f,u):i.push(r,u,f)}}return kv(e,i)}var Xn=(n,t,e,i,s,r,o=8)=>{let a=new Pn(1,o,Math.max(4,o*.7|0));return a.scale(i,s,r),a.translate(n,t,e),a.userData.s=1,a};function qi(n,t,e,i,s){let r=gf(...n),o=gf(...t),a=r.distanceTo(o),l=Yn([[-e*.8,0,0,e*.5,e*.5],[-e*.35,0,0,e*.93,e*.93],[0,0,0,e,e],[a*.5,0,0,(e+i)*.5,(e+i)*.5],[a,0,0,i,i],[a+i*.5,0,0,i*.8,i*.8]],s);return l.applyMatrix4(new Bt().compose(r,new ln().setFromUnitVectors(gf(0,1,0),o.sub(r).normalize()),gf(1,1,1))),l.userData.s=1,l}var KT=(n,t,e)=>{let i=Math.max(0,-t),s=1-.27*i**1.5;return[n*.077*s,t*(t<0?.118:.114),e>0?e*.09*(1-.05*i*i)+.012*Ia(.55,.95,i)*e+.01*Ia(.5,.95,i):e*.099*(1-.4*i)]};function q0(n,t,e){let i=[],s=[];for(let r=0;r<=t;r++)for(let o=0;o<n;o++){let a=Math.PI*r/t,l=o/n*Math.PI*2,c=Math.cos(a),h=Math.sin(a),f=h*Math.sin(l),u=h*Math.cos(l),d=KT(f,c,u),[p,v=0]=e(c,Math.cos(l),f,u);i.push(d[0]*p,vn+d[1]*p+v,d[2]*p)}for(let r=1;r<=t;r++)for(let o=0;o<n;o++){let a=(r-1)*n+o,l=(r-1)*n+(o+1)%n,c=a+n,h=l+n;s.push(a,c,h,a,h,l)}return kv(i,s)}function Y0(n,t){let e=[],i=n.hair,s=4,r=9;if(e.push([q0(t?18:7,t?14:5,(a,l,c,h)=>{let f=1;return t&&h>.3&&(f-=.05*Math.exp(-(((Math.abs(c)-.4)/.17)**2)-((a-.1)/.13)**2),f+=.025*Math.exp(-(((a-.3)/.1)**2))*Ia(.5,.9,h)),[f]}),hs,null,s]),n.style!="bald"&&e.push([q0(t?28:7,t?18:5,(a,l)=>{let c;n.style=="long"?c=l>.55?-.45+(l-.55)/.45*.98:l>.2?-.9+(l-.2)/.35*.45:-1.2:c=l>0?(n.style=="crop"?.12:0)+(n.style=="crop"?.48:.52)*l**.7:(n.style=="bun"?.55:.4)*l;let h=Ia(-.07,.08,a-c);return[.86+h*((n.style=="long"?.27:n.style=="crop"?.19:.235)+.03*Math.max(0,a)),h*.004]}),i,null,r]),n.style=="long"&&e.push([Yn([[1.34,0,-.062,.06,.018],[1.4,0,-.072,.088,.03],[1.5,0,-.062,.096,.046],[1.6,0,-.035,.092,.066],[1.66,0,-.03,.07,.06]],t?12:6),i,null,r]),n.style=="bun"&&e.push([Xn(0,1.712,-.098,.046,.044,.042,t?10:5),i,null,r]),n.beard&&e.push([q0(t?18:6,t?14:5,(a,l)=>[.86+.205*(Ia(.02,.14,-a-.22-.25*(1-Math.min(1,Math.max(0,l)*1.6)))*Ia(-.15,.1,l))]),i,null,r]),!t){let a=(l,c,h,f,u,d,p)=>{let v=new Vi(h,f);v.rotateY(l*5),v.translate(l,vn+c,u),v.userData.s=1,e.push([v,d,null,p])};for(let l of[-1,1])a(l*.031,.012,.026,.012,.0905,[.1,.075,.065],0),a(l*.032,.036,.034,.006,.0905,i,9);return a(0,-.056,.042,.008,.098,[.72,.42,.42],4),e}for(let a of[-1,1]){let l=a*.0305,c=vn+.013;e.push([Xn(l,c,.0775,.015,.0088,.0085,10),[.8,.79,.76],null,0],[Xn(l-a*.001,c-2e-4,.0845,.0066,.007,.0035,8),n.eye||[.1,.055,.03],null,0],[Xn(l-a*.001,c,.087,.0032,.0034,.0018,6),[.008,.008,.008],null,0]),e.push([Xn(l,c+.0078,.08,.0165,.0042,.0085,8),[.8,.74,.72],null,4],[Xn(l,c-.0092,.0785,.014,.003,.007,8),[.88,.82,.8],null,4]);{let h=Xn(0,0,0,.0175,.0034,.005,8);h.rotateZ(a*.03),h.rotateY(a*.28),h.translate(a*.0325,vn+.0375,.083),h.userData.s=1,e.push([h,i,null,9])}{let h=Xn(0,0,0,.0085,.0265,.0165,8);h.rotateY(a*.35),h.translate(a*.0775,vn+.002,-.004),h.userData.s=1,e.push([h,[.94,.86,.84],null,4])}}e.push([Yn([[vn-.03,0,.088,.0135,.0125],[vn-.024,0,.0955,.015,.0165],[vn-.014,0,.0945,.011,.015],[vn+.004,0,.088,.0072,.011],[vn+.024,0,.083,.0062,.007]],8),[.97,.91,.9],null,4],[Xn(-.0065,vn-.0315,.1,.0032,.0018,.004,5),[.3,.18,.16],null,4],[Xn(.0065,vn-.0315,.1,.0032,.0018,.004,5),[.3,.18,.16],null,4]);let o=n.fem?[1,.42,.44]:[.86,.55,.53];for(let a of[-1,1])e.push([Xn(a*.0225,vn-.0518,.084,.006,.0022,.0045,6),[.6,.36,.34],null,4]);if(e.push([Xn(0,vn-.0535,.0875,.0225,.0042,.0068,10),o,null,4],[Xn(0,vn-.0605,.087,.0175,.0048,.007,10),o,null,4],[Xn(0,vn-.0566,.0905,.0195,.0011,.0042,8),[.35,.16,.16],null,4]),n.glasses){let a=[.03,.03,.035];for(let l of[-1,1]){let c=new Qs(.0195,.0022,5,16);c.scale(1.1,.95,1),c.translate(l*.0315,vn+.01,.096),c.userData.s=1,e.push([c,a,null,0]),e.push([qi([l*.052,vn+.014,.094],[l*.078,vn+.012,0],.0019,.0019,4),a,null,0])}e.push([qi([-.011,vn+.013,.0985],[.011,vn+.013,.0985],.0018,.0018,4),a,null,0])}return e}function $0(n,t){let e=t?14:6,i=n.fem,s=[];s.push([Yn([[1.4,0,-.014,.054,.056],[1.455,0,-.012,.044,.047],[1.54,0,-.004,.043,.048]],t?10:6),[.95,.9,.88],null,4]);let r=i?.128:.146,o=i?.168:.16,a=i?.166:.184,l=i?.112:.11,c=[[1.065,0,0,r,.099],[1.16,0,.004,(r+a)*.49,.106],[1.265,0,i?.012:.006,a*.955,l+(i?.008:0)],[1.335,0,.002,a,l*.96],[1.385,0,-.005,a*.965,.09],[1.425,0,-.011,a*.66,.072],[1.452,0,-.013,.066,.06]];if(n.coat?s.push([Yn([[n.coat,0,0,o*1.16,.14],[.93,0,-.002,o*1.06,.126],[1,0,0,o*.99,.114],...c.map(h=>[h[0],h[1],h[2],h[3]*1.045,h[4]*1.06])],e),hs,null,1]):(s.push([Yn([[.925,0,-.004,o*1.02,.116],[.99,0,-.002,o*.99,.111],...c],e),hs,null,1]),s.push([Yn([[.845,0,-.006,o*.9,.104],[.9,0,-.007,o*.985,.113],[.96,0,-.004,o*.965,.108]],e),hs,null,2])),n.coat&&s.push([Yn([[.845,0,-.006,o*.9,.104],[.96,0,-.004,o*.93,.104]],e),hs,null,2]),t&&s.push([Yn([[1.435,0,-.012,.07,.065],[1.47,0,-.014,.06,.06]],12),[.72,.72,.72],null,1]),n.bag){let h=[.055,.07,.09],f=[.1,.12,.15];if(s.push([Yn([[1.02,0,-.175,.125,.06],[1.06,0,-.18,.142,.078],[1.25,0,-.175,.142,.076],[1.36,0,-.16,.12,.058],[1.39,0,-.15,.085,.038]],t?12:6),h,null,0],[Yn([[1.05,0,-.245,.095,.022],[1.17,0,-.242,.095,.022]],t?10:5),f,null,0]),t)for(let u of[-1,1])s.push([qi([u*.105,1.1,.102],[u*.11,1.34,.1],.013,.013,5),h,null,0],[qi([u*.11,1.34,.1],[u*.108,1.432,-.03],.013,.013,5),h,null,0])}return s}function xf(n,t,e,i,s,r){let o=r?10:4,a=n*.083,l=X0+e,c=YT+e,h=[t,l,i,c,i],f=[2,...h,1],u=[2,...h,2],d=(b,A,S,T=S)=>[b+e,a,A+i,S,T],p=[],v=s.fem?.04:.048;p.push([Yn([d(.465,.004,.048),d(.49,.006,.056,.058),d(.56,.006,.06,.062),d(.72,.002,.074,.08),d(.85,-.004,.086,.096),d(.93,-.006,.078,.09)],o),hs,null,...f],[Yn([d(.055,-.006,v*.98,v*1.06),d(.09,-.006,v,v*1.08),d(.22,-.01,.047,.05),d(.36,-.014,.054,.061),d(.45,-.002,.053,.058),d(.49,.002,.055,.057),d(.52,.002,.047,.049)],o),hs,null,...u]);let x=s.shoe||[.05,.045,.045],m=(b,A,S,T)=>[b+e,a+n*.006,A+i,S,T];return p.push([Yn([m(.018,.046,.044,.128),m(.045,.044,.046,.128),m(.07,.022,.042,.096),m(.098,-.008,.036,.052)],o+2),x,null,0,...h,2]),r&&p.push([Yn([m(-.002,.046,.046,.132),m(.02,.046,.047,.133)],12),s.sole||[.42,.41,.39],null,0,...h,2]),p}function Fv(n,t,e,i){let s=i?9:4,r=n*(e.fem?.166:.184),o=[t,$T,0,ZT,0],a=[],l=(u,d,p,v=p,x=0)=>[u,r+n*x,d,p,v],c=e.fem?.9:1;a.push([Yn([l(1.1,0,.036*c,.038*c,.034),l(1.125,0,.041*c,.043*c,.032),l(1.2,0,.044*c,.047*c,.02),l(1.3,-.002,.05*c,.055*c,.004),l(1.355,-.004,.052*c,.058*c,-.002),l(1.395,-.006,.046*c,.054*c,-.014),l(1.422,-.008,.034*c,.042*c,-.03),l(1.436,-.009,.018*c,.024*c,-.046)],s),hs,null,1,...o,1]);let h=e.sleeve;a.push([Yn([l(.885,.004,.027*c,.029*c,.042),l(.91,.004,.03*c,.032*c,.042),l(1.02,.002,.035*c,.038*c,.037),l(1.1,0,.04*c,.042*c,.034),l(1.125,0,.04*c,.042*c,.032),l(1.15,0,.034*c,.036*c,.028)],s),hs,null,h?4:1,...o,2]);let f=r+n*.043;if(a.push([Xn(f,.838,.008,.02*c,.046*c,.036*c,i?9:4),[.97,.92,.9],null,4,...o,2]),i){a.push([qi([f-n*.006,.862,.03],[f-n*.01,.822,.05],.0105,.0085,6),[.97,.92,.9],null,4,...o,2]);for(let u=0;u<4;u++)a.push([qi([f-n*.002,.812,-.018+u*.0165],[f-n*.012,.772+Math.abs(u-1.4)*.006,-.014+u*.0155],.0082,.0072,5),[.97,.92,.9],null,4,...o,2])}return a}var Ov=n=>n.map(t=>[t[0],t[1],t[2],t[3]||0,t[4]||0,t[5]||0,t[6]||0,t[7]||0,t[8]||0,t[9]||1]),La=[{hair:[.055,.035,.025],style:"crop",sole:[.55,.54,.52],eye:[.1,.055,.03]},{hair:[.13,.065,.03],style:"long",fem:1,coat:.7,shoe:[.12,.07,.045],sole:[.03,.03,.03],eye:[.09,.14,.08]},{hair:[.2,.115,.05],style:"short",beard:1,bag:1,eye:[.07,.13,.2],shoe:[.35,.34,.33]},{hair:[.33,.225,.11],style:"bun",fem:1,bag:1,sleeve:1,eye:[.07,.14,.22],shoe:[.45,.44,.42]},{hair:[.27,.265,.26],style:"short",glasses:1,coat:.8,eye:[.09,.12,.14]}],Z0=(n,t)=>Ov([...Y0(n,t),...$0(n,t),...xf(-1,1,0,0,n,t),...xf(1,2,0,0,n,t),...Fv(-1,3,n,t),...Fv(1,4,n,t)]),Bv=(n,t,e)=>n.map(i=>{let s=i[0].clone();return s.applyMatrix4(t),s.userData.s=1,[s,i[1],null,e!=null&&i[3]==1?e:i[3]||0]}),rc=(n,t,e)=>new Bt().makeTranslation(n,t,e),zv=n=>new Bt().makeRotationX(n),Gv=(n,t,e,i)=>[Xn(n,t,e,.03,.026,.046,i?8:4),[.97,.92,.9],null,4];function K0(n,t){let e=t?9:4,i=Bv([...Y0(n,t),...$0({...n,coat:n.coat?.84:0},t)],rc(0,1,-.2).multiply(zv(.1)).multiply(rc(0,-X0,0)));for(let s of[-1,1]){let r=s*(n.fem?.16:.178);i.push([qi([r,1.478,-.15],[s*.248,1.275,-.035],.05,.041,e),hs,null,1],[qi([s*.248,1.275,-.035],[s*.262,1.12,.15],.041,.03,e),hs,null,n.sleeve?4:1],Gv(s*.265,1.108,.18,t))}return[...i,...Ov([...xf(-1,6,.1,-.2,n,t),...xf(1,7,.1,-.2,n,t)])]}function Co(n,t,e,i,s,r=[.05,.06,.1],o=[.09,.06,.04],a=0,l=0,c={style:"crop"}){let h=l?9:4,f={...c,hair:o,coat:0,bag:0},u=rc(n,t,e).multiply(new Bt().makeRotationY(i)),d=Bv([...Y0(f,l),...$0(f,l)],rc(0,.07,0).multiply(zv(.04)).multiply(rc(0,-X0,0))).map(p=>p[3]==1?[p[0],p[1].map((v,x)=>v*s[x]),null,a]:p[3]==2?[p[0],r,null,0]:p);for(let p of[-1,1]){let v=p*(c.fem?.16:.178);d.push([qi([v,.548,.02],[p*.232,.325,.085],.049,.04,h),s,null,a],[qi([p*.232,.325,.085],[p*.135,.3,.3],.039,.029,h),s,null,a],Gv(p*.118,.3,.335,l),[qi([p*.088,.06,.02],[p*.1,.075,.42],.083,.057,h),r,null,0],[qi([p*.1,.07,.42],[p*.1,-.37,.405],.055,.042,h),r,null,0],[Xn(p*.103,-.425,.45,.045,.04,.125,l?8:4),[.05,.045,.045],null,0])}return d.map(p=>{let v=p[0];return v.applyMatrix4(u),v.userData.s=1,p})}var ce,Oe,pc=!0,Ii=(n,t,e)=>Math.min(e,Math.max(t,n)),Zt=n=>(n=Math.sin(n*127.1+311.7)*43758.5453,n-Math.floor(n)),Vv=`attribute vec4 aA,aI,aJ,aK;attribute vec3 color,aB;uniform float uTime;
void bend(inout vec3 p,inout vec3 n,vec2 o,float s){vec2 q=p.yz-o;float c=cos(s),d=sin(s);p.yz=o+vec2(c*q.x+d*q.y,-d*q.x+c*q.y);n.yz=vec2(c*n.y+d*n.z,-d*n.y+c*n.z);}
varying vec3 vW,vN,vCo,vL,vNl;varying vec4 vK,vJ;varying float vS;
void main(){vec3 p=position,n=normal;float k=aA.z;float ph=aJ.w;
 if(aB.z>.5){float A=aK.y,a=0.,f=0.;                                 // people: hips, knees, shoulders, elbows
  if(k>5.5){float t=k<6.5?ph:ph+3.14159;vec2 e=vec2(.345+.15*cos(t),-.01+.15*sin(t))-aA.xy;float l1=aA.x-aB.x,l2=.40,d=clamp(length(e),.25,l1+l2-.004);a=atan(e.y,-e.x)+acos(clamp((l1*l1+d*d-l2*l2)/(2.*l1*d),-1.,1.));f=acos(clamp((l1*l1+l2*l2-d*d)/(2.*l1*l2),-1.,1.))-3.14159;}
  else if(k>2.5){float t=k<3.5?ph+3.14159:ph,h=fract(dot(aJ.rgb,vec3(3.1,9.7,5.3))*7.1+aI.w*0.);a=.72*A*sin(t)-.02;f=.24+A*.42*(1.+sin(t));if(k<3.5&&h>.80){a=a*.3+.28;f=1.55;}if(k>3.5&&aK.z>.5){a=.42;f=1.95;}}
  else if(k>.5){float t=k<1.5?ph:ph+3.14159,q=max(0.,cos(t+.35));a=A*sin(t);f=-A*(.10+2.05*q*q);}
  if(k>.5){if(aB.z>1.5)bend(p,n,aB.xy,f);bend(p,n,aA.xy,a);}
  if(k<5.5)p.y-=.80*(1.-cos(A*sin(ph)));}
 else if(k>.5&&k<5.5)bend(p,n,aA.xy,-ph*aK.y);
 if(k>7.5&&k<8.5){float r=length(p.xz-aA.yx*0.)*aA.x+aA.y;float w=uTime*3.1+aI.x*1.7+aI.z*2.3;p+=vec3(sin(w+p.y*2.2)*.05,0.,sin(w*.8-p.y*3.+p.x*2.)*.09)*clamp(r,0.,2.);}
 vL=p;vNl=n;p*=aK.x;p.y+=p.z*aK.w;float a=aI.w,c=cos(a),s=sin(a);vec3 w=aI.xyz+vec3(c*p.x+s*p.z,p.y,-s*p.x+c*p.z);vW=w;vN=vec3(c*n.x+s*n.z,n.y,-s*n.x+c*n.z);vCo=color;vK=aK;vJ=aJ;vS=aA.w;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,am=`uniform float uParty;varying vec3 vW,vN,vCo,vL,vNl;varying vec4 vK,vJ;varying float vS;void main(){clipit(vW);vec3 n=normalize(vN),V=normalize(uEye-vW);if(dot(n,V)<0.)n=-n;vec2 L=lightAt(vW);vec3 a=vCo,em=vec3(0.);float q=fract(dot(vJ.rgb,vec3(7.13,3.71,5.3))*9.7);
 if(vS>8.5)a=q<.72?vCo:mix(vCo,vec3(.022,.018,.016),.88);else if(vS>.5&&vS<1.5)a=vJ.rgb*vCo;else if(vS>1.5&&vS<2.5)a=vCo*(q<.3?vec3(.045,.06,.11):q<.5?vec3(.05):q<.7?vec3(.22,.19,.15):q<.85?vec3(.10,.10,.11):vec3(.16,.07,.05));else if(vS>2.5&&vS<3.5)em=a*uNight*2.;else if(vS>7.5)a=mix(vCo,h1(vCo.rg*9.)<.45?vec3(.86,.11,.004):vec3(.92,.16,.01),uParty*step(h1(vCo.rb*7.+2.),.8));else if(vS>3.5&&vS<4.5)a=q<.72?vec3(.52,.34,.25):q<.88?vec3(.27,.16,.10):vec3(.13,.08,.055);if(vS>3.5&&vS<4.5)a*=vCo;
 vec3 c=shade(a,n,vW,mix(L.r,1.,.4),L.g)+em;if(vS>4.5&&vS<7.5){vec3 r=reflect(-V,n);r.y=abs(r.y);c=mix(c,skyc(normalize(r)),.18+.5*pow(1.-abs(dot(n,V)),3.));if(vS>5.5){vec3 g=vec3(1.,.72,.40)*uNight*.42;if(abs(vNl.x)>.5){float id=floor(vL.z/.72)+sign(vL.x)*37.,r=h1(vec2(id*.37+2.,3.));vec2 h=vec2((fract(vL.z/.72)-.5)*.72,fract((vL.y-.74)/3.)*3.);float who=step(.32,r)*max(1.-smoothstep(.10,.12,length(h-vec2(0.,.66))),(1.-smoothstep(.17,.19,abs(h.x)))*step(h.y,.52));c=mix(c,mix(vec3(.05),vec3(h1(vec2(id*.31,2.)),h1(vec2(id*.31,5.)),h1(vec2(id*.31,9.)))*.22,.8)*(uAmb+.1),who*.8);g*=1.-.85*who;}c+=g;}}gl_FragColor=vec4(tone(fogit(c,vW)),1.);}`,sn=class{constructor(t,e,i,s={},r={}){let o=this.g=new bo;for(let l in t.attributes)o.setAttribute(l,t.attributes[l]);this.max=e,this.n=0;for(let l of["aI","aJ","aK"]){let c=new Rr(new Float32Array(e*4),4);c.setUsage(a0),o.setAttribute(l,c),this[l]=c}o.instanceCount=0;let a=this.m=new ke(o,ce.mat(Vv,i||am,s));a.frustumCulled=!1,a.matrixAutoUpdate=!1,a.visible=!1,this.sh=r.sh!==!1,this.ref=!!r.ref,this.sh&&(a.dm=ce.depth(Vv)),ce.scene.add(a),Of.push(this)}begin(){this.n=0}add(t,e,i,s,r=1,o=1,a=1,l=0,c=1,h=1,f=0,u=0){let d=this.n;d>=this.max||(this.n++,this.aI.setXYZW(d,t,e,i,s),this.aJ.setXYZW(d,r,o,a,l),this.aK.setXYZW(d,c,h,f,u))}end(){if(this.g.instanceCount=this.n,this.n)for(let t of["aI","aJ","aK"]){let e=this[t];e.clearUpdateRanges?.(),e.addUpdateRange?.(0,this.n*4),e.needsUpdate=!0}}},Of=[];function un(n){let t=[],e=[],i=[],s=[],r=[];for(let[a,l,c,h=0,f=0,u=0,d=0,p=0,v=0,x=0]of n){let m=a.userData.s,b=a.index?a.toNonIndexed():a.clone();c&&b.applyMatrix4(c),!m&&(!b.attributes.normal||c)&&b.computeVertexNormals();let A=b.attributes.position.array,S=b.attributes.normal.array;for(let T=0;T<A.length;T+=3)t.push(A[T],A[T+1],A[T+2]),e.push(S[T],S[T+1],S[T+2]),i.push(...l),s.push(u,d,f,h),r.push(p,v,x)}let o=new we;return o.setAttribute("position",new Ot(t,3)),o.setAttribute("normal",new Ot(e,3)),o.setAttribute("color",new Ot(i,3)),o.setAttribute("aA",new Ot(s,4)),o.setAttribute("aB",new Ot(r,3)),o}var mt=(n,t,e,i=0,s=0,r=0,o=1,a=1,l=1)=>new Bt().compose(new k(n,t,e),new ln().setFromEuler(new Wn(i,s,r)),new k(o,a,l)),Dt=(n,t,e)=>new se(n,t,e),ir=6.5,ka=5.7,ac=.32,Bf=ir*2+ka*3+ac*4,nm=40;function Hv(n){let t=[],e=[[-1.2,.3],[-1.2,1.15],[-1.19,2.65],[-1.08,3.1],[-.85,3.28],[.85,3.28],[1.08,3.1],[1.19,2.65],[1.2,1.15],[1.2,.3]],i=n.map(([o,a,l])=>e.map(([c,h])=>[c*a,h,o-l*Ii((h-1)/2.2,0,1)])),s=(o,a,l)=>t.push(...o,...a,...l);for(let o=1;o<i.length;o++)for(let a=0;a<e.length;a++){let l=(a+1)%e.length,c=i[o-1][a],h=i[o-1][l],f=i[o][l],u=i[o][a];s(c,f,h),s(c,u,f)}for(let[o,a]of[[i[0],1],[i[i.length-1],0]])for(let l=1;l<e.length-1;l++)a?s(o[0],o[l],o[l+1]):s(o[0],o[l+1],o[l]);let r=new we;return r.setAttribute("position",new Ot(t,3)),r.computeVertexNormals(),r}var Wv=`varying vec3 vW,vN,vCo,vL,vNl;varying vec4 vK,vJ;varying float vS;uniform sampler2D tA;
void main(){clipit(vW);vec3 n=normalize(vN),V=normalize(uEye-vW);if(dot(n,V)<0.)n=-n;vec2 L=lightAt(vW);vec3 a=vCo,em=vec3(0.);float gl=0.;
 if(vS>8.5){bool cab=vS>9.5;float y=vL.y,z=vL.z,sx=sign(vL.x);vec3 m=normalize(vNl);float w=max(length(fwidth(vL)),.002),hl=cab?${(ir/2).toFixed(2)}:${(ka/2).toFixed(2)};
  vec3 white=vec3(.74,.75,.76),blue=vec3(.012,.085,.34),dk=vec3(.035,.038,.042),red=vec3(.55,.03,.03);
  #define S(a,b,v) (smoothstep(a-w,a+w,v)-smoothstep(b-w,b+w,v))
  float nose=cab?smoothstep(hl-1.5,hl-1.45,z):0.;
  if(abs(m.y)>.75&&y>3.){a=vec3(.30,.31,.32);}
  else if(m.z<-.8&&nose<.5){a=dk;}
  else if(cab&&m.z>.42){ // the front
   a=mix(white,blue,1.-smoothstep(1.02-w,1.02+w,y));a=mix(a,dk,1.-smoothstep(.45-w,.45+w,y));
   float gls=S(1.18,2.62,y)*(1.-smoothstep(.98-w,.98+w,abs(vL.x)));a=mix(a,vec3(.018,.022,.026),gls);gl=gls*.8;em+=gls*vec3(1.,.9,.72)*uNight*.05;
   float bd=S(2.66,3.02,y)*(1.-smoothstep(.86-w,.86+w,abs(vL.x)));a=mix(a,vec3(.012),bd);
   vec2 uv=vec2(vL.x/1.64+.5,(y-2.69)/.30);if(bd>.5&&uv.x>0.&&uv.x<1.&&uv.y>0.&&uv.y<1.){float t=texture2D(tA,vec2(uv.x,1.-(floor(vK.y+.5)+1.-uv.y)/${nm}.)).r;if(vK.z>.5)t*=step(uv.x,.13);em+=vec3(1.,.66,.16)*t*1.25;}
   vec2 h=vec2(abs(vL.x)-.80,y-.80);float hd=1.-smoothstep(.085,.10,length(h*vec2(.7,1.)));if(vK.z<.5){a=mix(a,vec3(.9),hd);em+=hd*vec3(1.,.95,.82)*(.7+1.6*uNight);}else{a=mix(a,red,hd);em+=hd*vec3(1.,.03,.02)*(.45+.9*uNight);}}
  else{ // the sides
   float swoop=cab?.95+1.9*pow(clamp((z-hl+3.1)/3.1,0.,1.),2.2):.95;a=mix(white,blue,1.-smoothstep(swoop-w,swoop+w,y));a=mix(a,white,S(.60,.70,y)*(cab?1.-nose:1.));a=mix(a,dk,1.-smoothstep(.45-w,.45+w,y));
   float dz=cab?abs(z-.55):min(abs(z-1.55),abs(z+1.55)),door=1.-smoothstep(.68-w,.68+w,dz);
   float pil=smoothstep(.035-w,.035+w,abs(fract(z/1.42+.27)-.5)*1.42);
   float end=cab?smoothstep(-hl+.25-w,-hl+.25+w,z)*(1.-smoothstep(hl-.75-w,hl-.75+w,z)):1.-smoothstep(hl-.25-w,hl-.25+w,abs(z));
   float win=S(1.20,2.58,y)*end*(.25+.75*pil);float dg=door*S(.55,2.62,y)*smoothstep(.06-w,.06+w,abs(dz-.0))*(1.-smoothstep(.58-w,.58+w,dz));
   a=mix(a,blue*1.25,door*S(.36,2.74,y));float g=max(win*(1.-door),dg);a=mix(a,vec3(.022,.027,.031),g);gl=g*.75;
   // passengers and seats, as shapes against the light inside
   float sd=floor(vJ.w*20.+.5);float id=floor(z/.62)+sd*13.,r=h1(vec2(id*.37+2.,sx*1.7+5.));float hx=(fract(z/.62)-.5)*.62,hy=r>.7?2.02:1.62;float who=step(.45,r)*(1.-min(1.,smoothstep(.10,.13,length(vec2(hx,(y-hy)*.85)))*smoothstep(.17,.20,abs(hx)+step(hy-.12,y)*9.)));
   vec3 ins=mix(vec3(1.,.93,.78),vec3(.62,.60,.55),smoothstep(2.3,1.2,y));ins=mix(ins,vec3(.07)+.06*vec3(h1(vec2(id*.31,2.)),h1(vec2(id*.31,5.)),h1(vec2(id*.31,9.))),who*.92);em+=g*ins*mix(.05,.42,uNight);
   if(cab){vec2 uv=vec2((sx>0.?-1.:1.)*(z+1.45)/1.5+.5,(y-2.28)/.27);if(uv.x>0.&&uv.x<1.&&uv.y>0.&&uv.y<1.){a=vec3(.01);gl=.1;em=vec3(1.,.66,.16)*texture2D(tA,vec2(uv.x,1.-(floor(vK.y+.5)+1.-uv.y)/${nm}.)).r*1.1;}}}
 }else if(vS>2.5)em=a*uNight;
 vec3 c=shade(a,n,vW,mix(L.r,1.,.45),L.g)+em;if(gl>.02){float f=pow(1.-abs(dot(n,V)),4.);vec3 r=reflect(-V,n);r.y=abs(r.y);c=mix(c,skyc(normalize(r)),gl*(.20+.6*f));}gl_FragColor=vec4(tone(fogit(c,vW)),1.);}`,_f,bf,Mf,za=[],rr=[],Ro=0;function JT(){let n=Hv([[-ir/2,1,0],[ir/2-1.5,1,0],[ir/2-.75,.965,.16],[ir/2-.2,.88,.42],[ir/2,.74,.52]]),t=Hv([[-ka/2,1,0],[ka/2,1,0]]),e=[.05,.053,.058],i=[.3,.31,.33],s=(h,f)=>[Dt(1.55,.34,f),i,mt(0,3.42,h)],r=h=>[Dt(2.16,2.75,ac+.12),e,mt(0,1.78,h)],o=un([[n,[1,1,1],null,10],s(-1.2,3.2),r(-ir/2-ac/2)]),a=un([[t,[1,1,1],null,9],s(0,3.9),r(-ka/2-ac/2)]),l=[];for(let h of[-.9,.9])for(let f of[-.72,.72])l.push([new le(.31,.31,.14,12),[.09,.085,.08],mt(f,.31,h,0,0,Math.PI/2)]);l.push([Dt(1.7,.28,2.5),[.05,.05,.052],mt(0,.36,0)]);let c=[[Dt(.06,.06,1.5),e,mt(.35,3.95,-.35,.52)],[Dt(.06,.06,1.5),e,mt(-.35,3.95,-.35,.52)],[Dt(.05,.05,1.7),e,mt(0,4.7,-.3,-.5)],[Dt(1.5,.05,.28),e,mt(0,5.12,.42)]];return[o,a,un(l),un(c)]}var wf,J0;function jT(){let n=document.createElement("canvas"),t=44;n.width=512,n.height=nm*t;let e=n.getContext("2d");e.fillStyle="#000",e.fillRect(0,0,512,n.height),e.textBaseline="middle",e.fillStyle="#fff";let i=0,s='"Avenir Next Condensed","Arial Narrow","Segoe UI",Arial,sans-serif';for(let o of za)for(let a of o.to){a.row=i;let l=i*t+t/2+1;e.font=`700 38px ${s}`,e.fillText(o.ref,8,l),e.font=`600 34px ${s}`;let c=sc[a.n]||a.n,h=e.measureText(c).width;e.save(),e.translate(100,l),e.scale(Math.min(1,400/h),1),e.fillText(c,0,0),e.restore(),i++}let r=new Js(n);return r.anisotropy=4,r.generateMipmaps=!0,r}function QT(n){let t=Math.ceil(n.L/2)+1,e=new Float32Array(t),i=new Float32Array(t);for(let s=0;s<t;s++){let r=Xi(n,s*2-5),o=Xi(n,s*2+5),a=Math.abs(Math.atan2(r[0]*o[1]-r[1]*o[0],r[0]*o[0]+r[1]*o[1]))/10;e[s]=Ii(Math.sqrt(.75/(a+1e-4)),2.6,8.6)}n.hold=new Map;for(let s of n.st){let r=Ii(Math.round(s/2),1,t-2);e[r]=.35,n.hold.set(r,17+6*Zt(s+n.i))}e[t-1]=Math.max(e[t-1],1);for(let s=1;s<t;s++)e[s]=Math.min(e[s],Math.sqrt(e[s-1]**2+2*.95*2));for(let s=t-2;s>=0;s--)e[s]=Math.min(e[s],Math.sqrt(e[s+1]**2+2*1.05*2));for(let s=1;s<t;s++)i[s]=i[s-1]+4/(e[s]+e[s-1]),n.hold.has(s-1)&&(i[s]+=n.hold.get(s-1));n.v=e,n.t=i,n.T=i[t-1]}function $n(n,t){t=Ii(t,0,n.L);let e=0,i=n.d.length-1;for(;i-e>1;){let r=e+i>>1;n.d[r]<=t?e=r:i=r}let s=(t-n.d[e])/(n.d[i]-n.d[e]||1);return[n.p[e*2]+(n.p[i*2]-n.p[e*2])*s,n.p[e*2+1]+(n.p[i*2+1]-n.p[e*2+1])*s]}function Xi(n,t){let e=$n(n,t-1.2),i=$n(n,t+1.2),s=Math.hypot(i[0]-e[0],i[1]-e[1])||1;return[(i[0]-e[0])/s,(i[1]-e[1])/s]}function Jv(n,t){if(t<=0)return 0;let e=0,i=n.t.length-1;if(t>=n.T)return n.L;for(;i-e>1;){let h=e+i>>1;n.t[h]<=t?e=h:i=h}let s=n.hold.get(e)||0,r=n.t[i]-n.t[e]-s,o=t-n.t[e]-s;if(o<=0)return e*2;let a=n.v[e],l=n.v[i],c=o/r;return Math.min(n.L,(e+(c*a+.5*c*c*(l-a))/((a+l)/2))*2)}var jv=(n,t)=>{let e=Ii(t/2,0,n.t.length-1.01),i=e|0;return n.t[i]+(n.t[i+1]-n.t[i])*(e-i)},zf=n=>n>=5.6||n<.6,Qv=n=>!Nn||n.l.ref=="26",t5=n=>zf(n),lc=390;function e5(){za=Oe.trams.map(([s,r,o,a],l)=>{let c=o.map(f=>f/10),h=[0];for(let f=2;f<c.length;f+=2)h.push(h[h.length-1]+Math.hypot(c[f]-c[f-2],c[f+1]-c[f-1]));return{i:l,ref:s,p:c,d:h,L:h[h.length-1],to:r.map(([f,u])=>({s:f/10,n:u})),st:a.map(f=>f/10),serve:[]}});for(let s of za){let r=[];for(let a of s.st){let l=null;for(let h=a-40;h<=a+40;h+=4){let f=$n(s,h),u=Xi(s,h);for(let d of ce.stops){if(d.bare)continue;let p=Math.hypot(d.x-f[0],d.z-f[1]);p>4.5||(d.x-f[0])*-u[1]+(d.z-f[1])*u[0]<.5||(!l||p<l.q)&&(l={q:p,u:h,f:d})}}let c=l?l.u+Bf/2+1:a+6;r.push(Ii(c,3,s.L-3)),l&&s.serve.push([l.f,r[r.length-1]])}s.st=r.sort((a,l)=>a-l),QT(s),s.n=Math.max(1,Math.ceil((s.T+30)/lc));let o=Zt(s.i*3.3)*lc;for(let a=0;a<s.n;a++)rr.push({l:s,k:a,tau:a*lc+o,id:rr.length,s:0,x:0,z:0,hold:0,late:0})}J0=jT();let[n,t,e,i]=JT();_f=new sn(n,24,Wv,{tA:{value:J0}},{ref:!0}),bf=new sn(t,36,Wv,{tA:{value:J0}},{ref:!0}),Mf=new sn(e,48,null,{},{sh:!1}),wf=new sn(i,12,null,{},{sh:!1})}function n5(n,t,e){let i=n.l;for(let s of[2,6,10,15]){let[r,o]=$n(i,n.s+s);if(e&&s<=10&&Math.hypot(t.x-r,t.z-o)<1.9)return 2;if(!(s<3)){for(let a of rr)if(!(a===n||!a.run||Math.abs(a.x-r)>40||Math.abs(a.z-o)>40))for(let l=1;l<Bf;l+=5){let[c,h]=$n(a.l,a.s-l);if(Math.hypot(c-r,h-o)<1.7){let f=Xi(i,n.s+s),u=Xi(a.l,a.s-l);if(f[0]*u[0]+f[1]*u[1]>.3&&!(a.wait==n&&a.id>n.id))return n.wait=a,1}}}}return n.wait=null,0}var qv=0;function i5(n,t,e,i){let s=zf((e+24)%24),r=!t.fly;Ro+=n;let o=qv=(qv+1)%6;for(let l of rr){let c=l.l.n*lc;if(l.hold||(l.tau+=n),l.tau>=c&&(l.tau-=c),l.run=l.tau<l.l.T&&s&&Qv(l),!l.run){l.hold=0;continue}let h=l.s;l.s=Jv(l.l,l.tau),l.sp=n?(l.s-h)/n:0,[l.x,l.z]=$n(l.l,l.s),l.id%6==o&&(l.hold=n5(l,t,r))}for(let l of[_f,bf,Mf,wf])l.begin();let a=[];for(let l of rr)if(l.run){let c=Math.hypot(l.x-t.x,l.z-t.z);c<i+20&&a.push([c,l])}a.sort((l,c)=>l[0]-c[0]);for(let[l,c]of a.slice(0,12)){let h=c.l,f=h.to[0];for(let p of h.to)c.s>p.s-30&&(f=p);let u=c.s,d=Zt(c.id+.3);for(let p=0;p<5;p++){let v=p==0||p==4,x=v?ir:ka,m=u-x/2,b=$n(h,m+x*.32),A=$n(h,m-x*.32);if(u-x<0&&m<1)break;let S=b[0]-A[0],T=b[1]-A[1],_=Math.hypot(S,T)||1,g=ce.terr(b[0],b[1]),y=ce.terr(A[0],A[1]),M=p==4,w=Math.atan2(S,T)+(M?Math.PI:0),E=(g-y)/_*(M?-1:1),P=(b[0]+A[0])/2,I=(b[1]+A[1])/2,U=(g+y)/2+.02;(v?_f:bf).add(P,U,I,w,1,1,1,d+p*.13,1,f.row,M?1:0,E),l<160&&p%2==0&&Mf.add(P,U,I,w,1,1,1,0,1,0,0,E),p==2&&wf.add(P,U,I,w,1,1,1,0,1,0,0,E),u-=x+ac}}for(let l of[_f,bf,Mf,wf])l.end()}function lm(n,t){if(!pc||!za.length||!zf((t+24)%24))return null;let e=[];for(let i of za)for(let[s,r]of i.serve)if(s===n){let o=jv(i,r),a=i.n*lc,l=i.to[0];for(let c of i.to)r>c.s-30&&(l=c);for(let c of rr)if(c.l==i&&Qv(c)){let h=o-c.tau;h<-16&&(h+=a),e.push([Math.max(0,Math.floor(h/60)),i.ref,sc[l.n]||l.n])}}return e.length||Nn?e.sort((i,s)=>i[0]-s[0]):null}var vf=-.42,Sf,Tf,Af,Fr,Oa=[],oc=[],cc=[];function Xv(n,t,e,i,s,r,o){let a=[],l=[],c=e.map(([u,d,p,v])=>{let x=-n/2+n*u,m=t/2*d;return[[-m,p,x],[-m*.96,p*.45,x],[-m*.72,-v,x],[m*.72,-v,x],[m*.96,p*.45,x],[m,p,x]]}),h=(u,d,p,v)=>u.push(...d,...p,...v);for(let u=1;u<c.length;u++)for(let d=0;d<5;d++)h(a,c[u-1][d],c[u-1][d+1],c[u][d+1]),h(a,c[u-1][d],c[u][d+1],c[u][d]);for(let u=1;u<5;u++)h(a,c[0][0],c[0][u],c[0][u+1]);for(let u=1;u<c.length;u++){let d=c[u-1],p=c[u],v=.93,x=m=>[m[0]*v,r??m[1]-.02,m[2]];h(l,x(d[0]),x(p[0]),x(p[5])),h(l,x(d[0]),x(p[5]),x(d[5]))}let f=u=>{let d=new we;return d.setAttribute("position",new Ot(u,3)),d.computeVertexNormals(),d};return[[f(a),i,null,s],[f(l),o,null,0]]}function s5(){let n=[.72,.72,.7],t=[.02,.07,.2],e=[.3,.19,.1],i=[.05,.07,.08],s=[...Xv(18.5,4,[[0,.84,.72,.3],[.06,.96,.72,.35],[.5,1,.7,.4],[.78,.96,.76,.38],[.9,.72,.84,.34],[.97,.34,.92,.2],[1,.06,.96,.1]],t,0,null,[.45,.44,.42]),[Dt(3.98,.1,14.6),n,mt(0,.74,-1)]];s.push([Dt(3.46,.92,13.4),i,mt(0,1.2,-1.1),6],[Dt(3.52,.05,13.6),n,mt(0,1.68,-1.1)],[Dt(2.7,.03,13),i,mt(0,1.715,-1.1),6]);for(let c=0;c<=9;c++)for(let h of[-1.745,1.745])s.push([Dt(.05,.94,.09),n,mt(h,1.2,-7.8+c*1.489)]);for(let c=0;c<=9;c++)s.push([Dt(2.72,.05,.07),n,mt(0,1.72,-7.6+c*1.45)]);s.push([Dt(.9,.05,1.5),[.5,.06,.05],mt(0,.98,7)],[Dt(.08,.08,.08),[1,.95,.8],mt(0,1.16,8.9),3],[Dt(.07,.07,.07),[1,.05,.04],mt(1.9,1,5.2),3],[Dt(.07,.07,.07),[.05,1,.15],mt(-1.9,1,5.2),3],[Dt(.05,.9,.05),n,mt(0,1.3,-9)],[Dt(.02,.34,.52),[.55,.04,.05],mt(0,1.66,-9.27)]);let r=[...Xv(6.8,2.35,[[0,.72,.62,.2],[.1,.92,.6,.26],[.5,1,.6,.3],[.78,.88,.66,.28],[.92,.5,.76,.2],[1,.07,.84,.05]],[1,1,1],1,.18,e),[Dt(2.3,.06,.08),e,mt(0,.62,-3.35)]];for(let c of[-.88,.88])r.push([Dt(.42,.1,4),[.42,.38,.3],mt(c,.46,-.5)]);r.push([Dt(1.5,.1,.42),[.42,.38,.3],mt(0,.46,-2.7)],[Dt(.1,.7,.1),[.2,.2,.2],mt(0,.75,-2.15)],[Dt(.5,.28,.5),[.65,.6,.45],mt(0,.42,1.1)],[Dt(.07,.07,.07),[1,.9,.7],mt(0,1.02,3.2),3],[new le(.045,.05,.24,6),[.1,.25,.12],mt(.1,.68,1.1)],[new le(.045,.05,.24,6),[.35,.08,.06],mt(-.12,.68,1)]);let o=[[.42,.07,.06],[.6,.58,.52],[.05,.16,.34],[.62,.42,.08],[.1,.26,.16],[.35,.16,.3]];r.push(...Co(-.84,.56,.3,Math.PI/2,o[0],[.05,.06,.1],[.09,.06,.04],8),...Co(-.84,.56,-.9,Math.PI/2,o[1],[.05,.06,.1],[.09,.06,.04],8),...Co(.84,.56,.6,-Math.PI/2,o[2],[.25,.22,.18],[.35,.22,.08],8),...Co(.84,.56,-.5,-Math.PI/2,o[3],[.05,.06,.1],[.09,.06,.04],8),...Co(.1,.56,-2.7,0,o[4],[.2,.2,.22],[.3,.3,.3],8));let a=[[Dt(9,1.5,32),[.03,.09,.26],mt(0,.25,0)],[Dt(8.6,.06,31.6),[.16,.17,.18],mt(0,1.02,0)]];for(let c of[-4.3,4.3])a.push([Dt(.35,1.3,26),n,mt(c,1.6,0)],[Dt(.5,1.2,24),i,mt(c,2.8,0),6],[Dt(.9,.22,26),n,mt(c,3.5,0)]);a.push([Dt(9.4,.25,13),n,mt(0,3.72,0)],[Dt(4.2,1.7,4.6),i,mt(0,4.7,0),6],[Dt(4.8,.2,5.2),n,mt(0,5.65,0)],[Dt(4.5,.5,5),[.03,.09,.26],mt(0,4.05,0)],[Dt(.12,2.4,.12),n,mt(0,6.8,0)],[Dt(.15,.15,.15),[1,.95,.85],mt(0,8,0),3],[Dt(8.4,.12,3),[.5,.42,.05],mt(0,1,16.6,-.12)],[Dt(8.4,.12,3),[.5,.42,.05],mt(0,1,-16.6,.12)]);for(let c=0;c<14;c++)a.push([Dt(.34,1.05,.26),o[c%6],mt((Zt(c)-.5)*7,2,(Zt(c+40)-.5)*25),8],[new Gi(.125,0),[1,1,1],mt((Zt(c)-.5)*7,2.68,(Zt(c+40)-.5)*25),4]);let l=new Vi(1,1,1,1);return l.rotateX(-Math.PI/2),l.translate(0,0,-.5),[un(s),un(r),un(a),un([[l,[1,1,1]]])]}var r5="varying vec3 vW,vN,vCo,vL,vNl;varying vec4 vK,vJ;varying float vS;void main(){clipit(vW);vec2 p=vec2(vL.x*2.,-vL.z);float sp=vJ.w;float e=abs(p.x);float arm=exp(-pow((e-.16-p.y*.72)/.10,2.))*.55,mid=exp(-pow(e/(.14+.2*p.y),2.))*.8*exp(-p.y*3.);float n=ns(vW.xz*3.1+vec2(0.,uTime*.4))*.6+ns(vW.xz*8.)*.4;float a=(arm*(1.-p.y)+mid)*smoothstep(.30,.75,n)*sp*(1.-p.y);vec3 c=(uAmb*1.3+uSunCol*.3)*.75;gl_FragColor=vec4(tone(fogit(c,vW)),clamp(a,0.,.75));}";function o5(){let[n,t,e,i]=s5(),s=am.replace("clipit(vW);","clipit(vW);if(vL.z>vK.y&&vL.z<vK.z&&vL.y>.62)discard;");Sf=new sn(n,14,s,{},{ref:!0,sh:!1}),Tf=new sn(t,ce.phone?46:64,s,{},{ref:!0,sh:!1}),Af=new sn(e,3,null,{},{ref:!0}),Fr=new sn(i,80,r5,{},{sh:!1}),Fr.m.material.transparent=!0,Fr.m.material.depthWrite=!1,Fr.m.renderOrder=5,Oe.water.forEach((f,u)=>{let d=f[2].map(m=>m/10),p=f[3].map(m=>m/10),v=[0];for(let m=2;m<d.length;m+=2)v.push(v[v.length-1]+Math.hypot(d[m]-d[m-2],d[m+1]-d[m-1]));let x={p:d,w:p,d:v,L:v[v.length-1],a:f[0],b:f[1],mw:Math.min(...p)};Oe.water[u]=x,(oc[x.a]=oc[x.a]||[]).push([u,1]),(oc[x.b]=oc[x.b]||[]).push([u,-1])});let r=Oe.water.map(f=>{let u=f.p[0],d=f.p[1];return f.L*(Math.hypot(u+500,d-1e3)<1500?1:.35)*(f.mw<1.9?.3:1)}),o=r.reduce((f,u)=>f+u,0),a=Oe.water.map(f=>f.mw>1.25&&f.mw<8.5&&Math.hypot(f.p[0]+600,f.p[1]-900)<1250?f.L:0),l=a.reduce((f,u)=>f+u,0);for(let f=0;f<500;f++){let u=f<120?r:a,d=f<120?(f+Zt(f))/120*o:(f-120+Zt(f*1.9))/380*l,p=0;for(;p<u.length-1&&d>u[p];)d-=u[p],p++;let v=f<120&&f%4==0&&Oe.water[p].mw>2.6,x={i:f,big:v,len:v?18.5:6.8,hw:v?2:1.2,path:[],s:0,v:0,vm:(v?1.9:1.5)+.5*Zt(f+.5),off:0,x:0,z:0,yaw:0,c:[[.03,.07,.13],[.42,.4,.35],[.07,.15,.1],[.28,.05,.05],[.1,.1,.11],[.22,.3,.36],[.16,.09,.05]][f%7]};Ef(x,p,Zt(f+.2)>.5?1:-1),x.s=Oe.water[p].L*Zt(f+.7),im(x),im(x),ty(x,0),Oa.push(x)}let c=ce.streets.g,h=new Set;for(let f of c.e)if(f[3]==1){let u=[c.n[f[0]*2]/10,c.n[f[0]*2+1]/10],d=[c.n[f[1]*2]/10,c.n[f[1]*2+1]/10],p=Math.hypot(u[0]-d[0],u[1]-d[1]),v=[u,d].map(T=>Math.round(T[0]/60)+","+Math.round(T[1]/60)).sort().join();if(h.has(v)||cc.length>2||p<150)continue;h.add(v);let x=[...u];for(let T=0;T<f[6].length;T++)x.push(f[6][T]/10);x.push(...d);let m=[0];for(let T=2;T<x.length;T+=2)m.push(m[m.length-1]+Math.hypot(x[T]-x[T-2],x[T+1]-x[T-1]));let b={p:x,d:m,L:m[m.length-1]},A=0,S=b.L;for(;A<b.L/2&&!Yv(b,A);)A+=1;for(;S>b.L/2&&!Yv(b,S);)S-=1;S-A>90&&(b.a=A,b.b=S,b.T=(S-A)/3.2+14,b.ph=Zt(cc.length)*200,cc.push(b))}}function Yv(n,t){let[e,i]=$n(n,t),[s,r]=Xi(n,t);for(let o of[-17,0,17])for(let a of[-4.5,4.5])if(ce.cell(e+s*o-r*a,i+r*o+s*a)!=2)return!1;return!0}function Ef(n,t,e){let i=Oe.water[t],s=i.p,r=i.w;if(e<0){let o=[];for(let a=s.length-2;a>=0;a-=2)o.push(s[a],s[a+1]);s=o,r=[...r].reverse()}n.path.push({k:t,dir:e,p:s,w:r,d:e>0?i.d:i.d.map(o=>i.L-o).reverse(),L:i.L})}function im(n){let t=n.path[n.path.length-1],e=Oe.water[t.k],i=t.dir>0?e.b:e.a,s=t.p.length,r=t.p[s-2]-t.p[Math.max(0,s-8)],o=t.p[s-1]-t.p[Math.max(1,s-7)],a=Math.hypot(r,o)||1,l=0,c=[];for(let[f,u]of oc[i]){if(f==t.k&&u==-t.dir)continue;let d=Oe.water[f],p=d.p,v=p.length,x=u>0?p[Math.min(6,v-2)]-p[0]:p[Math.max(0,v-8)]-p[v-2],m=u>0?p[Math.min(7,v-1)]-p[1]:p[Math.max(1,v-7)]-p[v-1],b=(r*x+o*m)/a/(Math.hypot(x,m)||1),A=b<-.5?.02:b<.1?.5:1+b;d.mw<n.hw+(n.big?.45:.1)&&(A*=.02),Math.hypot(p[0]+400,p[1]-900)>2e3&&(A*=.5),l+=A,c.push([A,f,u])}let h=Math.random()*l;for(let[f,u,d]of c)if(h-=f,h<=0){Ef(n,u,d);return}c.length?Ef(n,c[0][1],c[0][2]):Ef(n,t.k,-t.dir)}function j0(n,t){let e=0;for(;e<n.path.length-1&&t>n.path[e].L;)t-=n.path[e].L,e++;let i=n.path[e];t=Ii(t,0,i.L);let s=1;for(;s<i.d.length-1&&i.d[s]<t;)s++;let r=(t-i.d[s-1])/(i.d[s]-i.d[s-1]||1),o=s*2;return[i.p[o-2]+(i.p[o]-i.p[o-2])*r,i.p[o-1]+(i.p[o+1]-i.p[o-1])*r,i.w[s-1]+(i.w[s]-i.w[s-1])*r]}function ty(n,t){let e=0,i=0,s=9,r=n.big?6:4;for(let p of[-r,-r/2,0,r/2,r]){let v=j0(n,Math.max(0,n.s+p));e+=v[0]/5,i+=v[1]/5,s=Math.min(s,v[2])}let o=j0(n,n.s+n.len*.42),a=j0(n,Math.max(0,n.s-n.len*.42)),l=o[0]-a[0],c=o[1]-a[1],h=Math.hypot(l,c)||1;l/=h,c/=h;let f=Ii(s-n.hw-.5,0,2.6)*.9;n.off+=(f-n.off)*(t?1-Math.exp(-t*.35):1),n.x=e-c*n.off,n.z=i+l*n.off;let d=Math.atan2(l,c)-n.yaw;d=Math.atan2(Math.sin(d),Math.cos(d)),n.yaw+=d*(t?1-Math.exp(-t*1.2):1),n.dx=Math.sin(n.yaw),n.dz=Math.cos(n.yaw)}var sm=[],Q0=0;function a5(n,t,e,i){let s=(e+24)%24,r=s>8.5&&s<22.8?1:s>7&&s<24?.45:.12,o=120*r*(kr>.5?.55:1);Q0++;for(let c of Oa){if(c.run=c.i<120?c.i*37%120<o&&!(Nn&&c.big&&c.i%8):Nn&&r>.9,!c.run)continue;if((Q0+c.i)%8==0){let f=1;for(let u of Oa)if(u!==c&&u.run){let d=u.x-c.x,p=u.z-c.z;if(d>32||d<-32||p>32||p<-32)continue;let v=Math.hypot(d,p),x=(c.len+u.len)/2+5;if(v<x){let m=(d*c.dx+p*c.dz)/v,b=Math.abs(d*c.dz-p*c.dx);if(m>.2&&b<c.hw+u.hw+.3){let A=c.dx*u.dx+c.dz*u.dz;f=Math.min(f,A>.3?Ii((v-(c.len+u.len)/2-1)/5,0,1):c.i<u.i?.9:.35)}}}c.f=f}let h=c.near=Math.hypot(c.x-t.x,c.z-t.z)<i;for(c.v+=(c.vm*(c.f==null?1:c.f)-c.v)*Math.min(1,n*.5),c.s+=c.v*n,c.path.length>1&&c.s>c.path[0].L+c.len*.5+8&&(c.s-=c.path[0].L,c.path.shift());c.path.length<3;)im(c);(h||(Q0+c.i)%8==0)&&ty(c,h?n:n*8)}for(let c of[Sf,Tf,Af,Fr])c.begin();let a=Ro;sm=[];let l=Oa.filter(c=>c.run&&c.near).sort((c,h)=>Math.hypot(c.x-t.x,c.z-t.z)-Math.hypot(h.x-t.x,h.z-t.z));for(let c of l){let h=vf+.03*Math.sin(a*1.1+c.i*2),f=c.c,u=.006*Math.sin(a*.9+c.i),d=99,p=-99;for(let v=-c.len/2-.5;v<=c.len/2+.5;v+=.5){let x=c.x+c.dx*v,m=c.z+c.dz*v,b=c.hw*.8;(ce.cell(x,m)!=2||ce.cell(x-c.dz*b,m+c.dx*b)!=2||ce.cell(x+c.dz*b,m-c.dx*b)!=2)&&(d=Math.min(d,v),p=Math.max(p,v))}if((c.big?Sf:Tf).add(c.x,h,c.z,c.yaw,f[0],f[1],f[2],0,1,d-.25,p+.25,u),Nn&&!c.big&&p<d)for(let v=0;v<3;v++){let x=(Zt(c.i+v*7)-.5)*3.6,m=(Zt(c.i+v*3+.5)-.5)*.9;sm.push([c.x+c.dx*x+c.dz*m,h+.16,c.z+c.dz*x-c.dx*m,Zt(c.i*3+v)*6.28,c.i*5+v])}Fr.add(c.x-c.dx*c.len*.4,vf+.055,c.z-c.dz*c.len*.4,c.yaw,1,1,1,Ii(c.v/1.8,0,1),c.big?9:5.5)}for(let c of cc){let h=(a+c.ph)%(2*c.T+90),f,u=1,d=b=>{let A=Ii(b/c.T,0,1);return A*A*(3-2*A)};h<c.T?f=c.a+(c.b-c.a)*d(h):h<c.T+45?f=c.b:h<2*c.T+45?(f=c.b-(c.b-c.a)*d(h-c.T-45),u=-1):(f=c.a,u=-1);let[p,v]=$n(c,f),[x,m]=Xi(c,f);c.x=p,c.z=v,Math.hypot(p-t.x,v-t.z)<Math.max(i,900)&&(Af.add(p,vf+.03*Math.sin(a*.7),v,Math.atan2(x,m),1,1,1),(h<c.T&&h>4||h>c.T+49&&h<2*c.T+41)&&Fr.add(p-x*u*14,vf+.05,v-m*u*14,Math.atan2(x*u,m*u),1,1,1,1,20))}for(let c of[Sf,Tf,Af,Fr])c.end()}var sr=(n,t,e,i=7)=>new le(n,t,e,i,1),l5=(n,t=1)=>new Gi(n,t),Lf=0,Nf=0,Df=0,hc=class{constructor(t,e,i){this.a=t,this.b=e,this.d=i}begin(){this.a.begin(),this.b.begin()}end(){this.a.end(),this.b.end()}add(t,e,i,...s){(Math.hypot(t-Lf,i-Nf,Df-e-1.7)<this.d&&this.a.n<this.a.max?this.a:this.b).add(t,e,i,...s)}},Ur=(n,t,e,i,s=0)=>{let r=new k(...n),o=new k(...t),a=r.distanceTo(o);return[sr(e,e,a,5),i,new Bt().compose(r.clone().add(o).multiplyScalar(.5),new ln().setFromUnitVectors(new k(0,1,0),o.clone().sub(r).normalize()),new k(1,1,1)),s]};function yf(n){let t=[1,1,1],e=[.03,.03,.033],i=[.34,.35,.36],s=[];for(let r of[-.53,.55]){s.push([new Qs(.325,.022,4,16),e,mt(0,.345,r,0,Math.PI/2),0,5,.345,r],[new Qs(.3,.01,3,16),i,mt(0,.345,r,0,Math.PI/2),0,5,.345,r]);for(let o=0;o<4;o++)s.push([Dt(.006,.6,.01),i,mt(0,.345,r,o*Math.PI/4),0,5,.345,r]);s.push([new Qs(.355,.02,3,9,2.5),t,mt(0,.345,r,0,Math.PI/2).multiply(new Bt().makeRotationZ(r<0?.5:.1)),1])}return s.push(Ur([0,.34,-.53],[0,.3,-.02],.014,t,1),Ur([0,.3,-.02],[0,.92,-.2],.016,t,1),Ur([0,.34,-.53],[0,.8,-.17],.012,t,1),Ur([0,.33,0],[0,.82,.38],.019,t,1),Ur([0,.5,-.05],[0,.9,.37],.014,t,1),Ur([0,.34,.55],[0,1.08,.35],.016,t,1),Ur([-.27,1.08,.2],[0,1.09,.36],.012,i),Ur([.27,1.08,.2],[0,1.09,.36],.012,i),[Dt(.05,.03,.11),e,mt(-.27,1.08,.15)],[Dt(.05,.03,.11),e,mt(.27,1.08,.15)],[Dt(.17,.07,.25),[.06,.04,.03],mt(0,.97,-.22)],[Dt(.13,.02,.4),e,mt(0,.72,-.52)],[Dt(.035,.12,.42),t,mt(.03,.33,-.27),1],[l5(.04,0),[.9,.88,.75],mt(0,.88,.43),3],[Dt(.05,.03,.02),[1,.04,.02],mt(0,.66,-.73),3]),n&&s.push([Dt(.4,.24,.3),[.3,.2,.1],mt(0,1.02,.56)],[Dt(.35,.03,.25),[.1,.07,.04],mt(0,1.13,.56)]),s}function c5(){let n=[1,1,1],t=[.03,.03,.033],e=[];for(let i of[-.53,.55])e.push([new _o(.28,.36,8,1),t,mt(0,.345,i,0,Math.PI/2)]);return e.push([Dt(.03,.05,.62),n,mt(0,.58,.12,-.75),1],[Dt(.03,.64,.05),n,mt(0,.62,-.11,-.28),1],[Dt(.03,.74,.05),n,mt(0,.72,.45,-.26),1],[Dt(.5,.04,.05),t,mt(0,1.08,.25)],[Dt(.14,.07,.24),t,mt(0,.97,-.22)],[Dt(.1,.05,.45),t,mt(0,.7,-.5)]),un(e)}function h5(){let n=[.28,.17,.09],t=[.06,.06,.065],e=[[sr(.36,.36,.035,10),n,mt(0,.74,0)],[sr(.025,.025,.72,5),t,mt(0,.37,0)],[sr(.2,.22,.03,8),t,mt(0,.02,0)],[sr(.035,.03,.07,6),[1,.5,.14],mt(0,.795,-.02),3],[sr(.03,.035,.1,6),[.55,.5,.35],mt(.1,.81,.06)],[sr(.028,.028,.13,6),[.62,.34,.05],mt(-.12,.82,-.05)]];for(let i of[-1,1]){let s=(r,o,a,...l)=>mt(i*r,o,a,...l);e.push([Dt(.4,.04,.42),[.42,.3,.17],s(.64,.45,0)],[Dt(.035,.4,.4),[.42,.3,.17],s(.84,.7,0,0,0,-i*.12)]);for(let r of[.47,.81])for(let o of[-.18,.18])e.push([Dt(.028,.45,.028),t,s(r,.22,o)])}return un(e)}function u5(){let n=[1,1,1],t=new vo(1.45,.55,8,1,!0);return un([[t,n,mt(0,2.62,0,0,Math.PI/8),1],[new le(1.45,1.45,.16,8,1,!0),n,mt(0,2.27,0,0,Math.PI/8),1],[sr(.03,.03,2.7,6),[.45,.38,.28],mt(0,1.35,0)],[Dt(.5,.08,.5),[.12,.12,.12],mt(0,.04,0)]])}var Uf=class{constructor(t,e){this.e=t,this.n=[],t.forEach((i,s)=>{let r=[0],o=i.p;for(let a=2;a<o.length;a+=2)r.push(r[r.length-1]+Math.hypot(o[a]-o[a-2],o[a+1]-o[a-1]));i.d=r,i.L=r[r.length-1],(this.n[i.a]=this.n[i.a]||[]).push([s,1]),i.ow||(this.n[i.b]=this.n[i.b]||[]).push([s,-1])}),this.h=new Map,t.forEach((i,s)=>{if(i.L<1||!i.w)return;let r=$n(i,i.L/2),o=Math.floor(r[0]/60)+","+Math.floor(r[1]/60),a=this.h.get(o);a||this.h.set(o,a=[]),a.push(s)})}near(t,e,i){let s=[],r=0,o=Math.ceil(i/60),a=Math.floor(t/60),l=Math.floor(e/60);for(let c=a-o;c<=a+o;c++)for(let h=l-o;h<=l+o;h++){let f=this.h.get(c+","+h);if(f)for(let u of f){let d=this.e[u],p=$n(d,d.L/2);Math.hypot(p[0]-t,p[1]-e)<i+15&&(r+=d.L*d.w,s.push([r,u]))}}return{o:s,t:r}}next(t){let e=this.e[t.k],i=t.dir>0?e.b:e.a,s=Xi(e,t.dir>0?e.L:0),r=s[0]*t.dir,o=s[1]*t.dir,a=0,l=[];for(let[h,f]of this.n[i]||[]){let u=this.e[h];if(h==t.k||u.L<.2)continue;let d=Xi(u,f>0?0:u.L),p=(d[0]*r+d[1]*o)*f,v=(p<-.6?.05:p<.3?.5:1.6)*u.w;a+=v,l.push([v,h,f])}let c=Math.random()*a;for(let[h,f,u]of l)if(c-=h,c<=0)return t.k=f,t.dir=u,t.s=0,!0;return e.ow?!1:(t.dir=-t.dir,t.s=0,!0)}},Ua=[[.035,.05,.09],[.05,.05,.055],[.32,.31,.29],[.2,.035,.04],[.1,.13,.08],[.45,.36,.22],[.06,.13,.25],[.28,.2,.13],[.5,.5,.48],[.42,.25,.05],[.16,.09,.2],[.09,.2,.2]],$v=[[.018,.018,.02],[.018,.018,.02],[.022,.022,.022],[.02,.02,.024],[.03,.035,.04],[.05,.05,.05],[.035,.055,.035],[.02,.035,.08],[.13,.02,.02],[.17,.17,.165],[.04,.09,.1],[.2,.12,.04],[.018,.018,.02]],Nn=0,Ff,kf,Ba;function Gf(n){Nn=n?1:0,ce.U.uParty.value=Nn,Da.x=1e9,Pi.x=1e9}var Fa=n=>Nn&&Zt(n*3.7+.1)<.72?[[.86,.115,.004],[.8,.085,.004],[.92,.16,.01]][Math.floor(Zt(n)*3)]:Ua[Math.floor(Zt(n+.9)*Ua.length)],kr=0,Cf,cm=n=>{kr=n},Us=[],Na=[],Io=[],Rf,Pf,uc,rm,om,fc=[],dc=[],If,Da={x:1e9,z:1e9},Pi={x:1e9,z:1e9},Zv,tm;function f5(n){let t=ce.phone;Zv=t?170:330,tm=t?16:34;let e=t?17:30;Us=La.map(a=>new hc(new sn(un(Z0(a,1)),t?9:24),new sn(un(Z0(a,0)),t?75:140),e)),Io=[La[0],La[1]].map(a=>new hc(new sn(un([...yf(0),...K0(a,1)]),t?5:10),new sn(un([...yf(0),...K0(a,0)]),tm),e)),Na=[new sn(un(yf(0)),t?170:420),new sn(un(yf(1)),t?60:140),new sn(c5(),t?900:2200,null,{},{sh:!1})];{let a=[1,1,1];Cf=new sn(un([[new Pn(.56,10,4,0,Math.PI*2,0,1.25).scale(1,.55,1),a,mt(.14,1.86,.2),1],[sr(.009,.009,.78,5),[.1,.1,.1],mt(.2,1.62,.27)]]),t?118:260)}d5(),Rf=new sn(h5(),t?110:220),Pf=new sn(u5(),60);{let a=La.slice(0,3).concat(La[3]).map((l,c)=>new hc(...[1,0].map(h=>new sn(un(Co(0,.47,0,0,[1,1,1],[[.07,.08,.12],[.05,.05,.055],[.2,.17,.13],[.06,.09,.16]][c],l.hair,1,h,l)),h?t?9:18:t?50:100)),e));uc={begin(){a.forEach(l=>l.begin())},end(){a.forEach(l=>l.end())},add(l,c,h,...f){a[Math.floor(Zt(l*2.3+h*1.1)*4)].add(l,c,h,...f)}}}let i=ce.streets.g,s=i.n;rm=new Uf(i.e.map((a,l)=>{let c=[s[a[0]*2]/10,s[a[0]*2+1]/10];for(let h of a[6])c.push(h/10);return c.push(s[a[1]*2]/10,s[a[1]*2+1]/10),{a:a[0],b:a[1],p:c,w:a[3]==1?0:parseInt(Oe.busy[l],36)}})),om=new Uf(Oe.cyc.map(([a,l,c,h])=>({a,b:l,ow:c&1,p:h.map(f=>f/10),w:c&2?2.2:1})));let r=n.length/6,o=new DataView(n.buffer,n.byteOffset,n.byteLength);If=new Map;for(let a=0;a<r;a++){let l=o.getInt16(a*2,!0)/10,c=o.getInt16((r+a)*2,!0)/10,h=o.getInt16((2*r+a)*2,!0),f=Math.floor(l/50)+","+Math.floor(c/50),u=If.get(f);u||If.set(f,u=[]),u.push([l,c,(h>>6)/255*Math.PI*2,h&63])}for(let a of Oe.terr)a.x=a[3][0]/10,a.z=a[3][1]/10;for(let a=0;a<Zv;a++)fc.push({i:a,off:0,ph:Math.random()*9,seed:a*1.37+.2});for(let a=0;a<tm;a++)dc.push({i:a,off:0,ph:Math.random()*9,seed:a*2.11+.4,cy:1})}function d5(){let n=(o,a,l)=>{let c=new we;return c.setAttribute("position",new Ot([o,0,0,a,0,0,(o+a)/2,-l,0],3)),c.computeVertexNormals(),c},t=(o,a,l,c,h=3)=>{let f=new Vi(o,a,h,1);return f.translate(l,c,0),f};Ff=new sn(un([[n(-.17,.17,.36),[1,1,1],null,1,8,1,-.1],[Dt(.44,.012,.012),[.5,.5,.5],null]]),ce.phone?900:2200,null,{},{sh:!1});let e=mt(0,0,0,.62),i=[[new le(.018,.022,2,5),[.75,.74,.7],e.clone().multiply(mt(0,1,0))]];for(let[o,a]of[[0,[.55,.02,.03]],[1,[.8,.8,.79]],[2,[.03,.07,.3]]]){let l=new Vi(1.15,.27,4,1);l.rotateY(Math.PI/2);let c=l.attributes.position;for(let h=0;h<c.count;h++){let f=c.getZ(h)+.575;c.setXYZ(h,0,1.42-o*.27+c.getY(h)-f*.12,1.02+f*.62)}i.push([l,a,null,0,8,1,-.9])}{let o=new Vi(1.5,.1,4,1);o.rotateY(Math.PI/2);let a=o.attributes.position;for(let l=0;l<a.count;l++){let c=a.getZ(l)+.75;a.setXYZ(l,0,1.66+a.getY(l)*(1-c*.4)-c*.38,1.16+c*.45)}i.push([o,[.9,.14,.006],null,0,8,1,-1.1])}kf=new sn(un(i),ce.phone?110:260,null,{},{sh:!1});let s=[[Dt(1.9,.025,1.25),[1,1,1],mt(0,.02,0),1]],r=[[.45,.06,.05],[.07,.2,.38],[.7,.55,.12],[.1,.3,.14],[.62,.6,.56],[.35,.2,.1],[.55,.25,.4]];for(let o=0;o<17;o++){let a=.08+.16*Zt(o),l=.05+.24*Zt(o+9),c=(Zt(o+3)-.5)*1.6,h=(Zt(o+5)-.5)*.95;s.push(o%5==4?[new Gi(a*.6,1),r[o%7],mt(c,a*.6+.03,h)]:[Dt(a,l,.07+.16*Zt(o+2)),r[o%7],mt(c,l/2+.03,h,0,Zt(o)*3)])}s.push([Dt(.44,.03,.3),[.75,.73,.68],mt(.55,.42,.45,-.35)],[Dt(.02,.42,.02),[.3,.2,.1],mt(.55,.21,.42)]),Ba=new sn(un(s),ce.phone?70:170)}function p5(n,t){if(!Nn)return;let e=[[.9,.14,.006],[.9,.14,.006],[.62,.03,.04],[.85,.85,.84],[.03,.08,.36]],i=Oe.bun.map(r=>[Math.hypot((r[0]+r[2])/20-n.x,(r[1]+r[3])/20-n.z),r]).filter(r=>r[0]<t*1.15).sort((r,o)=>r[0]-o[0]);for(let[,r]of i){let o=r[0]/10,a=r[1]/10,l=r[2]/10-o,c=r[3]/10-a,h=Math.hypot(l,c),f=Math.floor(h/.44),u=ce.terr(o,a)+5.2+1.6*Zt(o),d=ce.terr(o+l,a+c)+5.2+1.6*Zt(a),p=Math.atan2(-c,l),v=Math.floor(Zt(o+a)*3);for(let x=0;x<f;x++){let m=(x+.5)/f,b=v?e[x%5]:e[0];Ff.add(o+l*m,u+(d-u)*m-h*.11*4*m*(1-m),a+c*m,p,b[0],b[1],b[2])}}i=[];for(let r=0;r<Oe.flg.length;r+=3){let o=Oe.flg[r]/10,a=Oe.flg[r+1]/10,l=Math.hypot(o-n.x,a-n.z);l<t*1.3&&i.push([l,o,a,Oe.flg[r+2]/100])}i.sort((r,o)=>r[0]-o[0]);for(let[,r,o,a]of i)kf.add(r,ce.terr(r,o)+3.9+1.6*Zt(r+o),o,a);i=[];for(let r=0;r<Oe.rug.length;r+=3){let o=Oe.rug[r]/10,a=Oe.rug[r+1]/10,l=Math.hypot(o-n.x,a-n.z);l<t*.8&&Zt(r)<.8&&i.push([l,o,a,Oe.rug[r+2]/100,r])}i.sort((r,o)=>r[0]-o[0]);let s=[[.4,.1,.08],[.1,.2,.34],[.86,.13,.006],[.52,.48,.4],[.12,.26,.16],[.45,.34,.1]];for(let[,r,o,a,l]of i){if(Ba.n>=Ba.max)break;let c=s[Math.floor(Zt(l+1)*6)],h=ce.terr(r,o)+.045;if(Ba.add(r,h,o,a,c[0],c[1],c[2]),Zt(l+4)<.75){let f=Fa(l*1.3);uc.add(r-Math.sin(a)*.95+Math.cos(a)*(Zt(l+2)-.5),h-.08,o-Math.cos(a)*.95-Math.sin(a)*(Zt(l+2)-.5),a+(Zt(l+6)-.5)*.6,f[0],f[1],f[2])}}}var Po=[];function m5(n,t,e){if(Po=[],!e||kr>.5)return;let i=Nn?.5:.05;for(let s=0;s<Oe.rug.length;s+=3){if(Zt(s+.7)>i)continue;let o=Oe.rug[s]/10,a=Oe.rug[s+1]/10,l=Math.hypot(o-n.x,a-n.z);if(l>t)continue;let c=Oe.rug[s+2]/100,h=2+Math.floor(Zt(s+8)*(Nn?2.6:1.6)),f=o+Math.sin(c)*1.15,u=a+Math.cos(c)*1.15;for(let d=0;d<h;d++){let p=Nn&&d==0?c:c+Zt(s+5)*6+d*6.283/h,v=f+Math.sin(p)*.48,x=u+Math.cos(p)*.48;ce.cell(v,x)==0&&Po.push([l,v,ce.surf(v,x),x,p+Math.PI+(Zt(s+d)-.5)*.5,s*.37+d*11.3])}}Po.sort((s,r)=>s[0]-r[0]),Po.length=Math.min(Po.length,ce.phone?70:150)}function g5(n,t){let e=(t+24)%24,i=e>=10&&e<23.5&&kr<.5?2:e>=8&&e<24&&kr<.8?1:0;if(Math.hypot(n.x-Da.x,n.z-Da.z)<(n.fly?14:7)&&Da.key==i&&Da.party==Nn)return;Da={x:n.x,z:n.z,key:i,party:Nn};let s=n.y-2>90;for(let r of[...Na,Rf,Pf,uc,Ff,kf,Ba])r.begin();if(!s){let r=ce.phone?120:190,o=[],a=Math.floor((n.x-r)/50),l=Math.floor((n.x+r)/50),c=Math.floor((n.z-r)/50),h=Math.floor((n.z+r)/50);for(let d=a;d<=l;d++)for(let p=c;p<=h;p++){let v=If.get(d+","+p);if(v)for(let x of v){let m=Math.hypot(x[0]-n.x,x[1]-n.z);m<r&&o.push([m,x])}}o.sort((d,p)=>d[0]-p[0]);for(let[d,p]of o){let v=$v[p[3]%$v.length],x=ce.terr(p[0],p[1])+.045,m=p[3]%5==0?Na[1]:Na[0];(d>42||m.n>=m.max)&&(m=Na[2]),m.add(p[0],x,p[1],p[2],v[0],v[1],v[2],0)}let f=[];for(let d of Oe.terr){let p=Math.hypot(d.x-n.x,d.z-n.z);p<(ce.phone?105:160)&&f.push([p,d])}f.sort((d,p)=>d[0]-p[0]);let u=[[.5,.47,.4],[.2,.03,.03],[.03,.12,.07],[.03,.07,.17],[.46,.4,.28],[.1,.1,.11],[.48,.3,.06]];for(let[d,p]of f){let v=p[2]/100,x=p[3],m=Nn?[.86,.12,.005]:u[p[0]];for(let b=0;b<x.length;b+=2){let A=x[b]/10,S=x[b+1]/10,T=ce.terr(A,S)+.045,_=A*3.1+S*1.7;if(Rf.add(A,T,S,v),p[1]&&b%4==0&&Pf.add(A,T,S,v,m[0],m[1],m[2]),i){for(let g of[-1,1])if(Zt(_+g)<(i==2?.62:.22)){let y=Fa(_+g*2),M=v-g*Math.PI/2+(Zt(_+g*5)-.5)*.5;uc.add(A+Math.cos(v)*g*.64,T,S-Math.sin(v)*g*.64,M,y[0],y[1],y[2])}}}}}s?Po=[]:m5(n,ce.phone?60:95,i),!s&&t>7&&p5(n,ce.phone?75:130);for(let r of[...Na,Rf,Pf,uc,Ff,kf,Ba])r.end()}function Kv(n,t,e){for(let i of rr)if(!(!i.run||Math.abs(i.x-n)>45||Math.abs(i.z-t)>45))for(let s=-3;s<Bf;s+=3){let[r,o]=$n(i.l,i.s-s);if(Math.hypot(r-n,o-t)<e)return!0}return!1}function x5(n,t,e,i,s,r){for(let o=0;o<7;o++){let a=Math.random()*e.t,l=0,c=e.o.length-1;for(;l<c;){let x=l+c>>1;e.o[x][0]<a?l=x+1:c=x}let h=e.o[l][1],f=t.e[h];n.k=h,n.dir=f.ow||Math.random()<.5?1:-1,n.s=Math.random()*f.L;let[u,d]=$n(f,n.dir>0?n.s:f.L-n.s),p=Math.hypot(u-i.x,d-i.z);if(p>s||!r&&(p<22||-(Math.sin(i.yaw)*(u-i.x)+Math.cos(i.yaw)*(d-i.z))/p>.5&&p<s*.7))continue;n.x=u,n.z=d,n.live=!0,n.size=r?1:.02,n.v=n.cy?3.4+1.5*Math.random():1.05+.55*Math.random(),n.sp=n.v,n.off=0,n.lane=n.cy?.55+.5*Math.random():(Math.random()*2-.8)*.9;let v=Xi(f,n.dir>0?n.s:f.L-n.s);return n.yaw=Math.atan2(v[0]*n.dir,v[1]*n.dir),n.seed=Math.random()*999,!0}return!1}var em=0;function v5(n,t,e){Lf=t.x,Nf=t.z,Df=t.y;let i=(e+24)%24,s=i>=10&&i<20?1:i>=8&&i<23?.75:i>=6&&i<8||i>=23||i<1.5?.4:.1,r=Math.max(0,t.y-ce.terr(t.x,t.z)),o=(ce.phone?100:140)*(Nn?.72:1),a=ce.phone?130:190;g5(t,e);let l=r<70;if(Math.hypot(t.x-Pi.x,t.z-Pi.z)>20){let c=Math.hypot(t.x-Pi.x,t.z-Pi.z)>90;if(Pi={x:t.x,z:t.z,w:rm.near(t.x,t.z,o),c:om.near(t.x,t.z,a),first:c},c)for(let h of[...fc,...dc])h.live=!1;Pi.t=0}for(let c of[...Us,...Io,Cf])c.begin();if(l){em++;let c=Pi.first;Pi.first=!1;let h=(f,u,d,p,v)=>{v=Math.min(f.length,Math.round(v));for(let x=0;x<f.length;x++){let m=f[x];if(!m.live&&(x>=v||!d.o.length||!c&&(em+x)%9||!x5(m,u,d,t,p,c)))continue;let b=u.e[m.k],A=Math.hypot(m.x-t.x,m.z-t.z);if(A>p+25||x>=v&&A>35){m.live=!1;continue}if((em+x)%7==0){let z=m.cy?5:1.9,G=m.x+Math.sin(m.yaw)*z,$=m.z+Math.cos(m.yaw)*z;if(m.stop=Kv(G,$,2.1)&&!Kv(m.x,m.z,1.6),m.cy&&!t.fly&&!m.stop){let nt=(t.x-m.x)*Math.sin(m.yaw)+(t.z-m.z)*Math.cos(m.yaw),ut=Math.abs((t.x-m.x)*Math.cos(m.yaw)-(t.z-m.z)*Math.sin(m.yaw));m.bell=nt>0&&nt<9&&ut<1.1,m.slow=nt>0&&nt<4.5&&ut<.9}}m.sp+=((m.stop?0:m.slow?.6:m.v)-m.sp)*Math.min(1,n*(m.cy?2.2:5)),m.s+=m.sp*n,m.ph=(m.ph+m.sp*n*(m.cy?1.25:4.1))%(Math.PI*40);let S=0;for(;m.s>b.L&&S++<6;){let z=m.s-b.L;if(!u.next(m)){m.live=!1;break}m.s=z,b=u.e[m.k]}if(!m.live)continue;let T=m.dir>0?m.s:b.L-m.s,[_,g]=$n(b,T),y=Xi(b,T),M=y[0]*m.dir,w=y[1]*m.dir,E=m.lane;if(!m.cy&&!t.fly){let z=(t.x-_)*M+(t.z-g)*w,G=(t.x-_)*-w+(t.z-g)*M;z>-.6&&z<3.5&&Math.abs(G-m.off)<.8&&(E=G>m.off?G-1:G+1)}m.off+=(E-m.off)*Math.min(1,n*1.3);let P=_-w*m.off,I=g+M*m.off;ce.cell(P,I)!=0&&ce.cell(_,g)==0&&(m.off*=.6,P=_-w*m.off,I=g+M*m.off);let U=Math.min(1,n*6);m.x+=(P-m.x)*U,m.z+=(I-m.z)*U;let D=Math.atan2(M,w)-m.yaw;D=Math.atan2(Math.sin(D),Math.cos(D)),m.yaw+=D*Math.min(1,n*(m.cy?4:6)),m.size=Math.min(1,m.size+n*1.6);let W=Fa(m.seed),F=ce.surf(m.x,m.z);if(!(F>ce.terr(m.x,m.z)+.6))if(m.cy)Io[x%2].add(m.x,F,m.z,m.yaw,W[0],W[1],W[2],m.ph,m.size,2.35);else{if(kr>.3&&Zt(m.seed+7)<.68){let z=[[.03,.03,.035],[.03,.03,.035],[.05,.07,.16],[.35,.04,.05],[.04,.16,.1],[.6,.5,.1],[.32,.32,.31]][Math.floor(Zt(m.seed+8)*7)];Cf.add(m.x,F,m.z,m.yaw,z[0],z[1],z[2],0,m.size)}Us[x%5].add(m.x,F,m.z,m.yaw,W[0],W[1],W[2],m.ph,m.size*(.93+.13*Zt(m.seed+2)),.43*Ii(m.sp/1.3,0,1.1),kr>.3&&Zt(m.seed+7)<.68?1:0)}}};h(fc,rm,Pi.w,o,Pi.w.t/110*s*(kr>.5?.6:1)*(Nn?2.5:1)),h(dc,om,Pi.c,a,Pi.c.t/210*s);for(let[,f,u,d,p,v]of Po){let x=Fa(v);Us[Math.floor(Zt(v)*5)].add(f,u,d,p+.12*Math.sin(Ro*.4+v),x[0],x[1],x[2],Ro*.9+v,.93+.13*Zt(v+2),.05)}for(let[f,u,d,p,v]of sm){let x=Fa(v);Us[v%5].add(f,u,d,p+.3*Math.sin(Ro*.5+v),x[0],x[1],x[2],Ro*5+v,.97,.1)}if(zf(i)&&!Nn)for(let f of ce.stops){if(f.bare||Math.hypot(f.x-t.x,f.z-t.z)>100)continue;let u=Math.floor(Zt(f.i*5.1+Math.floor(Ro/97))*6*s);for(let d=0;d<u;d++){let p=f.i*17.3+d*3.9,v=ce.onStop(f,f.len*(.16+.68*Zt(p)),f.w*(.42+.25*Zt(p+1))),x=Fa(p+4);Us[Math.floor(Zt(p+2)*5)].add(v.x,ce.surf(v.x,v.z),v.z,Math.atan2(-v.nx,-v.nz)+(Zt(p+3)-.5)*2.2,x[0],x[1],x[2],.5,.95+.1*Zt(p+6),.06)}}}for(let c of[...Us,...Io,Cf])c.end()}function hm(n,t,e){ce=n,Oe=t,e5(),o5(),f5(e)}function Vf(n){if(pc=n,!n)for(let t of Of)t.begin(),t.end(),t.m.visible=!1}var y5=()=>pc;function um(n,t,e){if(!pc||!ce)return;n=Math.min(n,.1);let i=Math.max(0,t.y-2),s=ce.phone?420+i*.6:600+i*1.5;i5(n,t,e,Math.min(s,1300)),a5(n,t,e,Math.min(s,900)),v5(n,t,e)}function fm(n){if(ce)for(let t of Of)t.m.visible=pc&&t.n>0&&(n==0||n==1&&t.sh||n==2&&t.ref)}var dm=(n,t)=>{let e={tram:null,boat:null,bells:0,terr:0,cy:null},i=t;for(let r of rr)if(r.run)for(let o of[0,15,30]){let[a,l]=$n(r.l,r.s-o),c=Math.hypot(a-n.x,l-n.z);c<i&&(i=c,e.tram={d:c,x:a,z:l,v:r.sp,id:r.id,hold:r.hold==2,s:r.s})}i=45;for(let r of Oa)if(r.run&&r.near){let o=Math.hypot(r.x-n.x,r.z-n.z);o<i&&(i=o,e.boat={d:o,x:r.x,z:r.z,v:r.v,big:r.big})}for(let r of Oe.terr){let o=Math.hypot(r.x-n.x,r.z-n.z);o<45&&(e.terr+=Math.pow(1-o/45,2)*Math.min(1.5,r[3].length/20))}for(let r of dc)r.live&&r.bell&&(e.cy=r);let s=0;for(let r of fc)r.live&&Math.hypot(r.x-n.x,r.z-n.z)<25&&s++;return e.folk=s,e},_5={test:{begin(){for(let n of[...Us,...Io])n.begin()},end(){for(let n of[...Us,...Io])n.end()},folk(n,t,e,i,s,r,o,a){Lf=t+(globalThis.FAR||0),Nf=i,Df=e+1.7;let l=Ua[(r*3+2)%Ua.length];Us[n].add(t,e,i,s,l[0],l[1],l[2],o,1,a)},rider(n,t,e,i,s,r,o){Lf=t,Nf=i,Df=e+1.7;let a=Ua[(r*2+3)%Ua.length];Io[n].add(t,e,i,s,a[0],a[1],a[2],o,1,2.35)}},get walkers(){return fc},get cyclists(){return dc},get D(){return Oe},get water(){return Oe.water},get boats(){return Oa},get ferries(){return cc},get cars(){return rr},get lines(){return za},posAt:$n,dirAt:Xi,sAt:Jv,tAt:jv,LEN:Bf,get all(){return Of}};var bm={};ys(bm,{_t:()=>S5,init:()=>xm,isOn:()=>w5,rain:()=>ym,set:()=>mc,tick:()=>_m,wake:()=>vm});var De=null,Yi,or=!1,us,ue={},ey=0,ny=0,Hf=-1,iy=0,sy={},mm=0,Wf=0,No=(n,t,e)=>Math.min(e,Math.max(t,n)),rn=Math.random,b5=[[-1141,502,262,1],[-163,620,330,.8],[-497,620,294,.7],[-1290,-60,392,.5],[250,900,349,.8],[-620,1180,311,.8]];function Lo(n,t){let e=De.sampleRate*n|0,i=De.createBuffer(1,e,De.sampleRate),s=i.getChannelData(0),r=0;for(let l=0;l<e;l++){let c=rn()*2-1;t?(r=(r+.02*c)/1.02,s[l]=r*3.2):s[l]=c}let o=2e3;for(let l=0;l<o;l++){let c=l/o;s[l]=s[l]*c+s[e-o+l]*(1-c)}let a=De.createBufferSource();return a.buffer=i,a.loop=!0,a.loopEnd=(e-o)/De.sampleRate,a}function Or(n,...t){let e=n;for(let[r,o,a]of t){let l=De.createBiquadFilter();l.type=r,l.frequency.value=o,l.Q.value=a||.7,e.connect(l),e=l}let i=De.createGain(),s=De.createStereoPanner?De.createStereoPanner():De.createGain();return i.gain.value=0,e.connect(i),i.connect(s),s.connect(us),n.start(),{g:i.gain,p:s.pan||{setTargetAtTime(){}},src:n,n:e}}var An=(n,t,e=.35)=>n.setTargetAtTime(t,De.currentTime,e);function ry(n){De=n,us=De.createGain(),us.gain.value=0;let t=De.createDynamicsCompressor();t.threshold.value=-20,t.ratio.value=3,us.connect(t),t.connect(De.destination),ue.hum=Or(Lo(7,1),["lowpass",260],["highpass",45]),ue.air=Or(Lo(5,0),["bandpass",900,.3],["lowpass",1800]),ue.water=Or(Lo(4,0),["bandpass",520,.8],["lowpass",1400]),ue.tram=Or(Lo(4,1),["lowpass",420],["highpass",60]),ue.whine=Or(Lo(3,0),["bandpass",640,14]);{let e=De.createOscillator();e.type="sawtooth",e.frequency.value=31,ue.boat=Or(e,["lowpass",460],["highpass",30])}ue.rain=Or(Lo(4,0),["highpass",1100],["lowpass",7500]),ue.talk=[];for(let e=0;e<7;e++){let i=[310,420,520,640,780,950,1250][e],s=De.createOscillator(),r=De.createGain(),o=Lo(3+e*.37,1);s.type="sine",s.frequency.value=2.1+rn()*2.6;let a=Or(o,["bandpass",i,5],["lowpass",2600]),l=De.createGain();l.gain.value=0,s.connect(l),l.connect(a.g),s.start(),ue.talk.push({...a,m:l.gain,v:0}),An(a.p,(e/6-.5)*1.4,.01)}}var M5=(n,t,e,i,s)=>{n.setValueAtTime(1e-4,t),n.exponentialRampToValueAtTime(Math.max(i,2e-4),t+e),n.exponentialRampToValueAtTime(1e-4,t+e+s)};function Li(n,t,e,i,s=0,r="sine",o){let a=De.createOscillator(),l=De.createGain(),c=De.createStereoPanner?De.createStereoPanner():null;a.type=r,a.frequency.setValueAtTime(n,t),o&&a.frequency.exponentialRampToValueAtTime(o,t+i),M5(l.gain,t,.004,e,i),a.connect(l),c?(c.pan.value=No(s,-1,1),l.connect(c),c.connect(us)):l.connect(us),a.start(t),a.stop(t+i+.1)}var gm=(n,t,e,i,s)=>{for(let[r,o,a]of[[.5,.5,1.3],[1,1,1],[1.19,.55,.8],[1.5,.3,.6],[2,.55,.55],[2.66,.22,.35],[3.01,.18,.25],[4.1,.1,.18]])Li(n*r,t,e*o*.35,i*a,s)},qf=(n,t,e)=>{for(let[i,s]of[[1,1],[2.76,.5],[5.4,.22]])Li(1180*i,n,t*s*.3,.5/i+.15,e)},oy=(n,t,e)=>{for(let i=0;i<7;i++)for(let s of[1,1.48])Li(2650*s,n+i*.045,t*.16,.16,e)};function ay(n,t){let e=rn()*1.8-.9,i=rn(),s=2600+rn()*1800,r=3+rn()*7|0;for(let o=0;o<r;o++){let a=.05+rn()*.09,l=s*(.8+rn()*.5);Li(l,n,t*(.5+.5*rn()),a,e,"sine",i<.5?l*1.35:l*.72),n+=a+.03+rn()*.08}}function ly(n,t){let e=rn()*1.6-.8;for(let i=0;i<3+rn()*3;i++)Li(1150,n,t*.5,.16,e,"triangle",1480),Li(1480,n+.13,t*.5,.24,e,"triangle",900),n+=.38}var Xf=(n,t)=>{let e=Yi.P,i=Math.hypot(n-e.x,t-e.z)||1;return No(((n-e.x)*Math.cos(e.yaw)-(t-e.z)*Math.sin(e.yaw))/i,-1,1)*.85};function cy(n,t,e){for(let[i,s,r,o]of b5){let a=Math.hypot(i-Yi.P.x,s-Yi.P.z),l=o*.5/(1+a/220);if(l<.06)continue;let c=Xf(i,s),h=e+a/340,f=[1.335,1.122,1,.749];for(let u=0;u<(t||4);u++)for(let d=0;d<4;d++)gm(r*2*f[(d+u)%4],h+u*2.3+d*.48,l*.35,1.8,c);if(!t)for(let u=0;u<(n%12||12);u++)gm(r,h+10.5+u*2.1,l,4.5,c)}}function xm(n){Yi=n}var w5=()=>or;function mc(n){if(or=n,n)try{if(!De){let t=window.AudioContext||window.webkitAudioContext;if(!t)return or=!1,!1;ry(new t)}De.resume(),An(us.gain,.9,.6)}catch{return or=!1,!1}else De&&(An(us.gain,0,.15),setTimeout(()=>{or||De.suspend()},700));return or}function vm(){or&&(!De||De.state!="running")&&mc(!0)}function ym(n){ue.rv=n}function _m(n,t,e){if(!or||!De||De.state!="running"||(Wf+=n,Wf<.12))return;let i=Wf;Wf=0;let s=Yi.P,r=(t+24)%24,o=De.currentTime,a=Math.max(0,s.y-Yi.terr(s.x,s.z)),l=1/(1+a/28),c=Yi.near(s,90),h=r>6.3&&r<21.5?1:.25,f=Yi.life()?r>8&&r<23?1:.35:0;us.gain.setTargetAtTime(document.hidden?0:e?.35:.9,o,.3);let u=.75+.25*Math.sin(o*.23)+.15*Math.sin(o*.61);An(ue.hum.g,(.2*(.4+.6*f)+.06)*u*(.45+.55*l)),An(ue.air.g,(.012+.05*No(a/90,0,1))*u*(1+(ue.rv||0))),An(ue.rain.g,(ue.rv||0)*.1*(.5+.5*l));let d=0;for(let[T,_]of[[3,1],[7,.6],[14,.3]])for(let g=0;g<8;g++)if(Yi.cell(s.x+Math.cos(g*.785)*T,s.z+Math.sin(g*.785)*T)==2){d=Math.max(d,_);break}An(ue.water.g,d*.032*l*(.6+.4*Math.sin(o*1.7)*Math.sin(o*.77)));let p=c.tram;if(p&&f){let T=1/(1+(p.d/9)**2)*l,_=Xf(p.x,p.z);An(ue.tram.g,T*No(p.v/7,0,1.2)*1.5),An(ue.whine.g,T*No(p.v/8,0,1)*.13),An(ue.whine.n.frequency,260+p.v*75,.3),An(ue.tram.p,_,.2),An(ue.whine.p,_,.2),p.hold&&p.d<25&&o-iy>1.9&&(iy=o,qf(o,.9*T+.12,_),qf(o+.22,.9*T+.12,_)),p.v>.5&&p.v<2&&p.d<45&&o-(sy[p.id]||-99)>14&&rn()<.3&&(sy[p.id]=o,qf(o,T*.6+.03,_))}else An(ue.tram.g,0),An(ue.whine.g,0);let v=c.boat;v&&f?(An(ue.boat.g,.3/(1+(v.d/7)**2)*l*(.5+v.v/3)),An(ue.boat.p,Xf(v.x,v.z),.3),An(ue.boat.src.frequency,(v.big?27:38)+v.v*3,.5)):An(ue.boat.g,0);let x=No(c.terr*.9+c.folk*.035,0,1.5)*l*f;for(let T of ue.talk){rn()<i*1.4&&(T.v=rn()<.35?0:.3+.7*rn());let _=T.v*x*.2;An(T.g,_,.18),An(T.m,_*.8,.18)}c.cy&&f&&o-(ue.ck||-9)>2.5&&(ue.ck=o,oy(o,.5,Xf(c.cy.x,c.cy.z))),h==1&&o>ey&&(ey=o+2+rn()*7*(a>40?3:1),ay(o+.05,(.018+.03*rn())*(ue.rv?.3:1))),h==1&&o>ny&&(ny=o+12+rn()*35,ly(o+.05,.03+.03*rn()));let m=Math.hypot(s.vx,s.vz);if(!s.fly&&s.ground&&m>.5&&(mm+=m*i,mm>.74+.1*m)){mm=0;let T=90+rn()*50;Li(T,o,.05,.07,rn()*.2-.1,"triangle",T*.5),Li(1900+rn()*900,o,.006,.03,0,"square",900)}if(Yi.fest&&Yi.fest()&&r>9&&r<23.9&&o>(ue.bar||0)-.25){let _=Math.max(o+.05,ue.bar||0);(!ue.bar||o>ue.bar+1)&&(ue.bar=_);let g=No(c.terr*.5+(c.boat?.35/(1+c.boat.d/12):0)+.07,0,.55)*l,y=[0,0,5,7][(ue.k=(ue.k||0)+1)%4],M=98*2**(y/12);for(let E=0;E<4;E++)if(Li(130,ue.bar+E*.484,g*.9,.16,0,"sine",44),Li(M,ue.bar+(E+.5)*.484,g*.45,.16,0,"triangle"),E%2)for(let P of[0,4,7])Li(M*4*2**(P/12),ue.bar+(E+.5)*.484,g*.07,.12,.3,"triangle");let w=[0,2,4,7,9,12];for(let E=0;E<8;E++)rn()<.55&&Li(M*4*2**(w[rn()*6|0]/12),ue.bar+E*.484/2,g*.1,.2,-.3,"square");ue.bar+=4*.484}let b=new Date,A=b.getMinutes()/15|0,S=b.getHours()*4+A;Hf<0?Hf=S:S!=Hf&&(Hf=S,cy(b.getHours(),A,o+.1))}var S5={build:(n,t)=>{Yi=t,ry(n),or=!0,us.gain.value=.9},L:ue,bird:ay,gull:ly,ding:qf,ring:oy,chime:cy,bell:gm,tone:Li,get out(){return us}};var hy=[[52.37667,4.89757,"Haringpakkerssteeg","","\u201CHerring Packers\u2019 Alley\u201D, about 3.5 m wide."],[52.3789,4.9003,"Amsterdam Centraal","1889","Pierre Cuypers\u2019 neo-Renaissance station, built on artificial islands and thousands of timber piles."],[52.3764,4.901,"Basilica of St Nicholas","1887","The main Catholic church of the old centre, dedicated to the patron saint of sailors and of Amsterdam."],[52.3761,4.9028,"Schreierstoren","c. 1487","A surviving tower of the medieval city wall. Henry Hudson sailed from here in 1609."],[52.3743,4.8982,"Oude Kerk","1306","Amsterdam\u2019s oldest building. Rembrandt\u2019s wife Saskia is buried inside."],[52.3727,4.9004,"De Waag","1488","Once a city gate, later a weigh house. Rembrandt\u2019s Anatomy Lesson of Dr Tulp was commissioned by the surgeons\u2019 guild that met here."],[52.3732,4.8914,"Royal Palace","1655","Jacob van Campen\u2019s town hall for the richest city in Europe. It stands on 13,659 wooden piles."],[52.374,4.8916,"Nieuwe Kerk","15th century","The \u201Cnew\u201D church, only about 600 years old. Dutch monarchs are inaugurated here."],[52.3728,4.8937,"National Monument","1956","A 22 m pillar by J.J.P. Oud, the focus of Remembrance Day on 4 May."],[52.3751,4.8964,"Beurs van Berlage","1903","H.P. Berlage\u2019s plain brick stock exchange, a starting point for modern Dutch architecture."],[52.3745,4.884,"Westerkerk","1631","Hendrick de Keyser\u2019s church has the tallest church tower in Amsterdam, about 87 m. Rembrandt was buried here in 1669."],[52.3752,4.884,"Anne Frank House","1635","Anne Frank and seven others hid in the back annexe from 1942 until 1944. It has been a museum since 1960."],[52.3795,4.8862,"Noorderkerk","1623","Built for the Jordaan\u2019s working families on a Greek-cross plan, so everyone sat close to the pulpit."],[52.378,4.8936,"Ronde Lutherse Kerk","1671","A round Lutheran church with a copper dome, now used as a concert and event space."],[52.3735,4.89,"Magna Plaza","1899","The former main post office, so ornate that locals mocked its style as \u201Cpost-office Gothic\u201D."],[52.3694,4.89,"Begijnhof","14th century","A hidden courtyard of almshouses. One of the city\u2019s two surviving wooden-fronted houses is here."],[52.3669,4.8932,"Munttoren","1620","The remains of a medieval gate, topped with a spire by Hendrick de Keyser. Coins were minted here in the 1670s."],[52.3668,4.8914,"Bloemenmarkt","1862","The flower market on the Singel, on what were originally flower sellers\u2019 barges."],[52.3663,4.8947,"Tuschinski Theatre","1921","A wildly decorated Art Deco cinema created by Abraham Tuschinski."],[52.366,4.8966,"Rembrandtplein","","Formerly the butter market. The Rembrandt statue is the oldest standing statue in the city."],[52.3694,4.9012,"Rembrandt House","1606","Rembrandt lived and worked here from 1639 until his bankruptcy forced him out in 1658."],[52.37,4.9004,"Zuiderkerk","1611","The first church in Amsterdam built specifically for Protestant worship."],[52.3721,4.9049,"Montelbaanstoren","1516","A defensive tower on the Oudeschans that Rembrandt sketched. Its decorative top was added in 1606."],[52.3675,4.9013,"Stopera","1986","City hall and opera house in one building, fiercely protested when it was planned."],[52.3672,4.9055,"Portuguese Synagogue","1675","Still lit by candles in its huge brass chandeliers. It has no electric lighting in the main hall."],[52.3653,4.9024,"Amstelhof","1683","Built as a home for elderly women, and a museum since 2009."],[52.3636,4.9024,"Magere Brug","1934","The \u201CSkinny Bridge\u201D, a wooden drawbridge. There has been a bridge on this spot since the 17th century."],[52.3624,4.904,"Royal Theatre Carr\xE9","1887","Built as a permanent home for Oscar Carr\xE9\u2019s circus."],[52.36,4.8852,"Rijksmuseum","1885","The national museum, also by Pierre Cuypers. Home of The Night Watch."],[52.3584,4.8811,"Van Gogh Museum","1973","The world\u2019s largest Van Gogh collection, in a building designed by Gerrit Rietveld."],[52.358,4.8798,"Stedelijk Museum","1895","Modern art and design. The white 2012 extension is nicknamed \u201Cthe bathtub\u201D."],[52.3563,4.8791,"Concertgebouw","1888","Its Main Hall is famed for having some of the finest acoustics in the world."],[52.358,4.8686,"Vondelpark","1865","The city\u2019s best-known park, named after the poet Joost van den Vondel."],[52.3642,4.8823,"Leidseplein theatre","1894","The city theatre, now ITA, on the square where the road from Leiden arrived."],[52.3622,4.8839,"Paradiso","1968","A former church turned legendary music venue."],[52.3738,4.9123,"NEMO Science Museum","1997","Renzo Piano\u2019s green ship\u2019s bow rises above the road tunnel under the IJ. The roof is a public square."],[52.3717,4.9149,"National Maritime Museum","1656","The former naval storehouse of the Admiralty of Amsterdam."],[52.3754,4.9042,"Scheepvaarthuis","1916","Built for shipping companies, and the first great building of the Amsterdam School. Now a hotel."],[52.3843,4.9012,"EYE Filmmuseum","2012","The angular white film museum across the IJ, by Delugan Meissl."],[52.3838,4.902,"A\u2019DAM Toren","1971","Shell\u2019s former office tower. Today it has a swing over the edge of the roof."],[52.3781,4.9133,"Muziekgebouw","2005","A glass concert hall for contemporary music on the edge of the IJ."],[52.366,4.9165,"Artis","1838","The oldest zoo in the Netherlands."],[52.3667,4.9264,"De Gooyer windmill","1725","One of the tallest wooden windmills in the country. There is a brewery next door."],[52.3847,4.8829,"Haarlemmerpoort","1840","A neoclassical city gate, built for the entry of King Willem II."],[52.36773,4.89046,"De Dampkring","1798","A coffeeshop with a carved and gilded timber front, in a pair of old gabled houses. Scenes for the film Ocean's Twelve were shot here."],[52.37609,4.89674,"De Utrecht","1905","Head office of an insurance company, by J.F. Staal and A.J. Kropholler, in polished granite and green Swedish marble. Joseph Mendes da Costa carved the figures. A supermarket has the ground floor."]];var uy=`
precision highp float;
uniform float uTime,uNight,uFog,uClip,uClipOn,uShOn,uWet,uCloud;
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
 for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)s+=step(q.z-.0004,unpk(texture2D(tShadow,q.xy+(vec2(i,j)+r)*o*1.1)));
 return mix(s/9.,1.,smoothstep(.8,.98,ed));}
vec3 fogit(vec3 c,vec3 w){float d=distance(w,uEye);float x=d*uFog;float f=1.-exp(-pow(x,3.2)-.13*x);vec3 v=normalize(w-uEye);v.y=max(v.y,.0);return mix(c,mix(uHor,skyc(normalize(v+vec3(0,.02,0))),.35),f);}
vec3 shade(vec3 alb,vec3 n,vec3 w,float ao,float lamp){float d=max(dot(n,uSun),0.)*step(0.,uSun.y);float sh=d>0.?shadow(w,n):0.;
 vec3 amb=uAmb*(.62+.38*n.y)*ao; vec3 bounce=uSunCol*.10*ao*(1.-uNight)*max(uSun.y,0.);
 return alb*(1.-.16*uWet)*(uSunCol*d*sh+amb+bounce+vec3(1.,.62,.28)*lamp*uNight*.95);}
vec3 tone(vec3 c){c=max(c,0.)*.58;c=c*(2.2*c+.05)/(c*(2.1*c+.55)+.12);return pow(clamp(c,0.,1.),vec3(1./2.2));}
vec2 drops(vec2 p){vec2 o=vec2(0.);for(int k=0;k<2;k++){vec2 q=p*(k==0?2.1:3.3)+float(k)*7.3,i=floor(q),f=fract(q)-.5;float r=h1(i),t=fract(uTime*(.9+.5*r)+r*7.);vec2 c=(vec2(h1(i+3.1),h1(i+9.7))-.5)*.5,d=f-c;float l=length(d)+1e-4;o+=d/l*sin((l-t*.45)*55.)*(1.-smoothstep(.0,.06,abs(l-t*.45)))*(1.-t);}return o;}
void clipit(vec3 w){if(uClipOn>.5&&w.y<uClip)discard;}
`,fy="vec4 pk(float d){vec4 e=vec4(1.,255.,65025.,16581375.)*d;e=fract(e);e-=e.yzww*vec4(1./255.,1./255.,1./255.,0.);return e;}",dy=`
attribute vec4 aP;attribute vec4 aU;attribute vec4 aM;varying vec3 vW;varying vec4 vU;varying vec3 vK;varying vec2 vH;
void main(){vH=aM.zw;vec3 fq=aP.w==24.?vec3(mod(aU.w,32.),mod(floor(aU.w/32.),32.),floor(aU.w/1024.))/32.:vec3(0.);vec4 w=modelMatrix*vec4((aP.xyz+fq)*.01,1.);vW=w.xyz;vU=aU*.01;vU.z-=5.;vK=vec3(aP.w,aM.xy);gl_Position=projectionMatrix*viewMatrix*w;}`,py=`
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
 if(kind>24.5){vec2 g=normalize(n.xz+1e-4);float ac=dot(vW.xz,vec2(-g.y,g.x)),dn=vW.y;float w=max(fwidth(ac),fwidth(dn));alb=mix(vec3(.205,.215,.185),vec3(.25,.235,.19),smoothstep(.35,.7,fbm(vec2(ac*.5,dn*.16)+3.)))*(.86+.28*mix(.5,h1(floor(vec2(ac/.3+.5*mod(floor(dn/.2),2.),dn/.2))),smoothstep(.12,.02,w)));alb*=.80+.36*fbm(vec2(ac*1.1,dn*.22));ao=1.;lamp=0.;}
 else if(kind>21.5){ /* measured fronts: 22 wall, 23 window or door, 24 painted or stone */
  float u=vU.x,v=vU.z;
  if(kind<22.5){alb=dec(vU.y*100.);float lum=dot(alb,vec3(.33));vec2 bw=fwidth(vec2(u,v))+1e-4;float fa=1.-smoothstep(.007,.03,max(bw.x,bw.y));vec2 bq=vec2(u/.21,v/.06);bq.x+=.5*mod(floor(bq.y),2.);vec2 bf=fract(bq);float mort=1.-(smoothstep(0.,.07,bf.x)*smoothstep(0.,.2,bf.y));float br=1.-smoothstep(.30,.42,lum);
   alb*=mix(1.,.80+.40*mix(.5,h1(floor(bq)+seed),fa),br);alb=mix(alb,alb*.55+vec3(.13,.12,.105),mort*fa*.55*br);alb*=.86+.24*fbm(vec2(u*.4+seed,v*.22));
   if(vH.x>2.5&&vH.x<3.5){alb=dec(vU.y*100.)*(.88+.2*fbm(vec2(u*.5+seed,v*.4)));em+=uNight*alb*vec3(1.25,.80,.30)*(.20+.80*exp(-max(v,0.)*.10));}
   else if(vH.x>1.5){vec2 sq=vec2(u/1.15+.5*mod(floor(v/.55),2.),v/.55),sf=fract(sq);alb=dec(vU.y*100.)*(.88+.24*mix(.5,h1(floor(sq)+seed),smoothstep(.25,.03,bw.x)))*mix(1.,.72,(1.-smoothstep(0.,.02,sf.x)*smoothstep(0.,.04,sf.y))*smoothstep(.14,.02,bw.x))*(.80+.36*fbm(vec2(u*.35+seed,v*.16)));if(vH.x>5.5)em+=uNight*alb*vec3(.98,.78,.34)*(.16+.40*smoothstep(3.,10.,v));else if(vH.x>4.5)em+=uNight*alb*vec3(1.5,.90,.32)*(.13+.95*exp(-fract((v-.7)/4.4)*2.6));else if(vH.x>3.5)em+=uNight*alb*vec3(1.05,.66,.40)*(.26+.85*exp(-max(v,0.)*.11));}
   else if(vH.x>.5){float b=max(vU.w,1.);float x=abs(fract(u/b-.5+.5)-.5);x=(.5-x)*b;float on=step(b*.5,u)*step(u,b*4.5);float z1=max(v-4.55,0.);float c1=step(4.5,v)*on*(1.-smoothstep(.50+z1*.055,.85+z1*.075,x))*(1.15*exp(-z1*.34)+.20);float z2=max(3.7-v,0.);float c2=step(v,3.7)*step(.9,v)*on*(1.-smoothstep(.35+z2*.12,.75+z2*.22,x))*exp(-z2*.55);em+=uNight*(vec3(.012,.95,.11)*c1*(.10+alb*3.9)+vec3(.12,.62,.50)*c2*(.4+alb*2.));}}
  else if(kind<23.5){vec2 sz=vec2(vU.y,vU.w),p=vec2(u,v);float ty=floor(vK.z+.5);vec2 w=fwidth(p)+1e-4;vec3 fc=dec(floor(vH.x+.5)+floor(vH.y+.5)*256.);float det=1.-smoothstep(.04,.16,max(w.x,w.y));
   if(ty>7.5&&ty<8.5){float ar=sz.x*.5,yy=p.y-(sz.y-ar);if(yy>0.&&length(vec2(p.x-ar,yy))>ar)discard;}else if(ty>8.5&&ty<9.5&&length(p-sz*.5)>sz.x*.5)discard;
   float fw=ty>10.5?.065:ty>9.5?.001:ty<1.5?.085:ty<2.5?.055:.10;vec2 e=min(p,sz-p);float fr=1.-smoothstep(fw,fw+max(w.x,w.y),min(e.x,e.y));if(ty>7.5&&ty<9.5){float ar=sz.x*.5,yy=p.y-(sz.y-ar),rd=ty>8.5?length(p-sz*.5):yy>0.?length(vec2(p.x-ar,yy)):abs(p.x-ar);fr=smoothstep(ar-fw-max(w.x,w.y),ar-fw,rd);if(ty<8.5)fr=max(fr,1.-smoothstep(fw,fw+w.y,p.y));}float ba=0.;vec2 q=p/sz;
   if(ty<.5){ba=max(ba,1.-smoothstep(.035,.035+w.y,abs(p.y-sz.y*.62)));if(sz.x>.95)ba=max(ba,1.-smoothstep(.022,.022+w.x,abs(p.x-sz.x*.5)));}
   else if(ty<1.5){ba=1.-smoothstep(.03,.03+w.x,abs(p.x-sz.x*.5));}
   else if(ty<2.5){ba=1.-smoothstep(.03,.03+w.y,abs(p.y-sz.y*.80));}
   else if(ty>10.5)ba=1.-smoothstep(.035,.035+w.y,abs(p.y-sz.y*.72));else if(ty>9.5)ba=0.;
   else if(ty>7.5){ba=max(1.-smoothstep(.028,.028+w.x,abs(p.x-sz.x*.5)),1.-smoothstep(.035,.035+w.y,abs(p.y-(ty>8.5?sz.y*.5:sz.y-sz.x*.5))));}
   else if(ty>4.5){ba=max(1.-smoothstep(.05,.05+w.x,abs(abs(p.x-sz.x*.5)-sz.x*.17)),1.-smoothstep(.04,.04+w.y,abs(p.y-sz.y*.66)));}
   else if(ty>3.5&&ty<4.5){vec2 g=abs(fract(p/vec2(sz.x/3.,sz.y/3.))-.5)*vec2(sz.x,sz.y)/3.;ba=1.-smoothstep(.02,.02+max(w.x,w.y),min(sz.x/6.-g.x,sz.y/6.-g.y));}
   if(ty>5.5&&ty<7.5){vec2 g2=p/vec2(max(sz.x/2.,.4),.62);vec2 gf=abs(fract(g2)-.5);float ld=1.-smoothstep(.0,.05+max(w.x,w.y)*1.6,.5-max(gf.x,gf.y));float dia=1.-smoothstep(.02,.06+max(w.x,w.y),abs(abs(fract(p.x/sz.x)-.5)*1.5+abs(fract(p.y/1.24)-.5)-.36));float rr=h1(floor(g2)+seed);vec3 gc=ty>6.5?vec3(.20,.11,.05):mix(vec3(.34,.24,.09),vec3(.20,.25,.20),step(.72,rr));float on=clamp(fr+max(ld,dia*.8)*det,0.,1.);alb=mix(gc,fc*mix(1.,.6,ty-6.),on);gl=(1.-on)*.45;em+=uNight*(1.-on)*(ty>6.5?vec3(1.15,.62,.20)*(.55+.6*rr):mix(vec3(1.05,.62,.15),vec3(.75,.55,.25),step(.72,rr))*(.7+.4*rr));}
   else if(ty>2.5&&ty<3.5){float dr=step(p.y,2.12);float gz=dr*step(1.05,p.y)*step(.22,p.x)*step(p.x,sz.x-.22)*step(p.y,1.92)+(1.-dr)*step(2.24,p.y)*step(fw,p.x)*step(p.x,sz.x-fw)*step(p.y,sz.y-fw);float pn=dr*step(.2,p.y)*step(p.y,.9)*step(.22,p.x)*step(p.x,sz.x-.22);alb=fc*(1.-.22*pn);alb=mix(alb,vec3(.03,.035,.04),gz);gl=gz;em+=gz*uNight*vec3(1.,.68,.34)*.45;}
   else{float on=clamp(fr+ba,0.,1.);float g=1.-on;float r=h1(vec2(seed,floor(vW.x*.6)+floor(vW.z*.6)*7.+floor(vW.y*.4)*3.));float shade0=.55+.45*smoothstep(0.,.22,sz.y-p.y);vec3 gc=vec3(.03,.038,.045);if(ty<1.5){float cu=step(.42,r)*step(.55-.25*r,abs(q.x-.5)*2.);gc=mix(gc,vec3(.42,.40,.36),cu*.6);}else if(ty<2.5){gc=mix(vec3(.05,.045,.04),vec3(.20,.155,.105)*(.35+1.1*ns(vec2(u*5.+seed,v*4.))),(1.-smoothstep(sz.y*.35,sz.y*.62,p.y))*.6);}
    alb=mix(gc,fc,on*mix(.6,1.,det))*mix(1.,shade0,.8);gl=g;float lit=(ty>1.5&&ty<7.5)||(ty>9.5&&ty<10.5)?1.:step(ty>10.5?.9:.5,h1(vec2(r,3.)));em+=g*uNight*lit*mix(vec3(1.,.58,.25),vec3(1.,.8,.52),r)*(ty>1.5?.62:.5);}
   if(ty>3.5&&ty<4.5)em*=1.5;if(ty>9.5&&ty<10.5)em*=vec3(1.,.74,.48)*(.22+1.15*ns(vec2(u*3.1+seed,v*2.3))*ns(vec2(u*9.+seed,v*6.))*1.5);}
  else{alb=dec(vU.y*100.);if(floor(vK.z+.5)==1.){float s=step(.5,fract(u/.36));alb=mix(vec3(.03,.16,.07),vec3(.68,.68,.62),s);em+=alb*uNight*vec3(.05,.34,.10);}else alb*=.9+.16*ns(vW.xz*3.+vW.y*2.);{float md=floor(vK.z+.5);if(md==2.)em+=uNight*alb*vec3(.05,.55,.12);else if(md==3.)em+=uNight*vec3(1.7,1.0,.36);else if(md==4.)em+=uNight*alb*vec3(1.25,.80,.30)*(.20+.80*exp(-max(v,0.)*.10));else if(md==6.)em+=uNight*alb*vec3(1.05,.66,.40)*(.26+.85*exp(-max(v,0.)*.11));else if(md==5.)em+=uNight*vec3(.75,.42,.10);else if(md==7.)em+=uNight*alb*vec3(1.5,.90,.32)*(.22+.72*exp(-fract((v-.7)/4.4)*2.6));else if(md==8.)em+=uNight*alb*vec3(1.,.8,.5)*.7;else if(md==9.)em+=uNight*vec3(1.3,.55,.16);else if(md==10.)em+=uNight*alb*vec3(1.25,.86,.55);else if(md==12.)em+=uNight*alb*vec3(.98,.78,.34)*(.16+.40*smoothstep(3.,10.,v));else if(md==11.){em+=uNight*alb*(.55+.6*ns(vec2(u*2.3+v,v*1.7)));alb=vec3(.035,.045,.055);}}}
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
 gl_FragColor=vec4(tone(fogit(c,vW)),1.);}`,Mm=`
attribute vec4 aP;varying vec3 vW;varying float vC;varying vec4 vS;uniform mat4 uRefM;
void main(){vec4 w=modelMatrix*vec4(aP.xyz*.01,1.);vW=w.xyz;vC=aP.w;vS=uRefM*w;gl_Position=projectionMatrix*viewMatrix*w;}`,wm=`
varying vec3 vW;varying float vC;varying vec4 vS;uniform sampler2D tRef;uniform float uRefOn;uniform sampler2D tDir;
float brick(vec2 p,vec2 s,float fa,out float id){vec2 q=p/s;q.x+=.5*mod(floor(q.y),2.);vec2 f=fract(q);id=mix(.5,h1(floor(q)),fa);return mix(1.,smoothstep(0.,.08,f.x)*smoothstep(0.,.16,f.y),fa);}
void main(){float c=floor(vC+.5);if(c>12.5&&c<13.5){float a=0.;}clipit(vW);
 vec3 V=normalize(uEye-vW);float px=max(length(dFdx(vW)),length(dFdy(vW)));float fa=1.-smoothstep(.006,.027,px);float mid_=1.-smoothstep(.03,.22,px);vec2 p=vW.xz,pn=mat2(.8,.6,-.6,.8)*p;float da=floor(texture2D(tDir,(vec2(vW.x+LOX,-vW.z+LOY))/vec2(LSX,LSY)).r*255.+.5);if(da>.5){da=(da-1.)*.01745329;p=vec2(-sin(da)*p.x+cos(da)*p.y,cos(da)*p.x+sin(da)*p.y);}else p=pn;
 vec2 L2=lightAt(vW);float ao=L2.r,lamp=L2.g;vec3 n=vec3(0,1,0);vec3 alb;float id=.5,m=1.,alp=1.;
 if(c>7.5&&c<8.5){
  float d=distance(vW,uEye);float fd=1./(1.+d*.02);vec2 q=vW.xz;vec2 e=vec2(.18,0.);float t=uTime;
  #define WH(a) (fbm((a)*.55+vec2(t*.16,t*.11))*.6+fbm((a)*1.9-vec2(t*.25,-t*.2))*.25)
  float h0=WH(q);n=normalize(vec3((h0-WH(q+e.xy))*.75*fd,1.,(h0-WH(q+e.yx))*.75*fd));
  if(uWet>.02&&d<45.){vec2 dr=drops(vW.xz)*uWet*.30*(1.-d/45.);n=normalize(n+vec3(dr.x,0.,dr.y));}float fz=.035+.965*pow(1.-max(dot(n,V),0.),5.);vec3 r=reflect(-V,n);r.y=abs(r.y);vec3 rc=skyc(normalize(r))*mix(.55,1.,ao);
  if(uRefOn>.5){vec2 s=vS.xy/vS.w*.5+.5;s+=n.xz*.09;vec3 t3=texture2D(tRef,clamp(s,.002,.998)).rgb;t3=pow(t3,vec3(2.2))*.95;rc=mix(rc,t3,1.-smoothstep(200.,420.,d));}
  vec3 deep=vec3(.030,.046,.036)*(uAmb*1.6+uSunCol*.35);float sh=shadow(vW,vec3(0,1,0));
  vec3 col=mix(deep,rc,clamp(fz*1.15+.05,0.,1.));col+=uSunCol*pow(max(dot(r,uSun),0.),260.)*1.6*sh*step(0.,uSun.y);col+=vec3(1.,.6,.28)*lamp*uNight*.12;
  gl_FragColor=vec4(tone(fogit(col,vW)),1.);return;}
 if(c>8.5&&c<9.5){vec3 dn=normalize(cross(dFdx(vW),dFdy(vW)));if(dot(dn,V)<0.)dn=-dn;n=dn;float al=dot(vW.xz,vec2(-n.z,n.x));m=brick(vec2(al,vW.y),vec2(.22,.065),fa,id);alb=vec3(.23,.17,.14)*(.75+.5*id)*(.55+.45*m);
  alb=mix(alb,vec3(.4,.39,.36),smoothstep(-.22,-.2,vW.y-1.)*0.);alb=mix(alb,vec3(.07,.10,.05),1.-smoothstep(-.35,.15,vW.y));ao*=.8;}
 else if(c>12.5&&c<13.5){vec3 dn=abs(cross(dFdx(vW),dFdy(vW)));float al=dn.x>dn.z?vW.z:vW.x;float w=fwidth(al)+1e-4;float f=abs(fract(al/.15)-.5)*.15,g=abs(fract(al/1.8)-.5)*1.8;
  float bar=1.-smoothstep(.011,.011+w,f),post=1.-smoothstep(.035,.035+w,g);alp=mix(max(bar,post),.24,smoothstep(.03,.09,w));if(alp<.12)discard;alb=vec3(.03,.045,.04);n=normalize(vec3(V.x,.5,V.z));}
 else if(c>15.5){alb=vec3(.74,.74,.71)*(.82+.18*ns(pn*7.))*(.9+.1*ns(pn*23.));alp=1.-smoothstep(130.,210.,distance(vW,uEye));if(alp<.05)discard;}
 else if(c>14.5){vec3 dn=normalize(cross(dFdx(vW),dFdy(vW)));if(dot(dn,V)<0.)dn=-dn;n=dn;float up=step(.6,abs(dn.y));vec2 kp=up>.5?vW.xz:vec2(dot(vW.xz,vec2(-dn.z,dn.x)),0.);alb=vec3(.47,.46,.44)*(.84+.22*ns(kp*2.1))*mix(.62,1.,up);alp=1.-smoothstep(130.,210.,distance(vW,uEye));if(alp<.05)discard;}
 else if(c>13.5){vec3 dn=normalize(cross(dFdx(vW),dFdy(vW)));if(dot(dn,V)<0.)dn=-dn;n=dn;alb=vec3(.34,.29,.25);}
 else if(c<.5){alb=vec3(.078,.081,.090)*(.94+.12*ns(pn*.23))*(.86+.28*mix(.5,h1(floor(pn*70.)),fa));}
 else if(c<1.5){m=brick(p,vec2(.2,.1),fa,id);alb=vec3(.185,.112,.092)*(.75+.5*id)*(.6+.4*m);}
 else if(c<2.5){vec2 s=vec2(.30,.30);m=brick(p,s,mid_,id);alb=vec3(.222,.214,.200)*(.88+.24*id)*(.70+.30*m)*(.94+.12*ns(pn*.9));}
 else if(c<3.5){alb=vec3(.31,.080,.056)*(.93+.14*ns(pn*.35))*(.90+.20*mix(.5,h1(floor(pn*70.)),fa));}
 else if(c<4.5){m=brick(p.yx,vec2(.2,.1),fa,id);alb=vec3(.135,.105,.098)*(.75+.5*id)*(.6+.4*m);}
 else if(c<5.5){m=brick(p,vec2(.17,.11),fa,id);alb=vec3(.118,.120,.128)*(.74+.52*id)*(.62+.38*m)*(.95+.10*ns(pn*.3));}
 else if(c<6.5){float g=fbm(pn*.35);alb=mix(vec3(.10,.165,.04),vec3(.19,.24,.07),g)*(.72+.5*mix(.5,ns(pn*14.),fa));}
 else if(c<7.5){float g=fbm(pn*.13);m=brick(p,vec2(.3,.3),fa,id);alb=mix(vec3(.27,.25,.22)*(.8+.35*id)*(.7+.3*m),vec3(.13,.18,.06),smoothstep(.52,.62,g));}
 else if(c<10.5){alb=vec3(.33,.28,.2)*(.75+.5*fbm(pn*1.3));}
 else if(c<11.5){float s=fract(p.x/.16);alb=vec3(.27,.22,.17)*(.7+.4*h1(vec2(floor(p.x/.16),1.)))*mix(1.,smoothstep(0.,.1,s),fa);}
 else{alb=vec3(.075,.12,.03)*(.6+.8*fbm(pn*1.6));}
 alb*=.9+.2*fbm(vW.xz*.11);
 vec3 wc=vec3(0.);if(uWet>.02&&n.y>.8&&c<7.6){float d=distance(vW,uEye),pd=smoothstep(.50,.62,fbm(vW.xz*.42+3.))*step(.5,abs(c-6.)),wt=uWet*(.35+.65*pd);alb*=1.-.42*uWet;vec2 dr=d<22.?drops(vW.xz*1.4)*(1.-d/22.)*.22*pd:vec2(0.);vec3 m2=normalize(vec3(dr.x,1.,dr.y)+vec3(ns(vW.xz*9.)-.5,0.,ns(vW.zx*9.+4.)-.5)*.10*(1.-pd));vec3 r=reflect(-V,m2);r.y=abs(r.y);float f=.03+.97*pow(1.-max(dot(m2,V),0.),4.5);wc=(skyc(normalize(r))*mix(.30,1.,ao*ao)+vec3(1.,.62,.28)*lamp*uNight*1.6)*f*wt;}
 gl_FragColor=vec4(tone(fogit(shade(alb*.88,n,vW,ao,lamp)+wc,vW)),alp);}`,Yf=`
attribute vec4 aI;attribute vec4 aJ;attribute vec3 color;varying vec3 vW,vN,vCo;varying float vG;uniform float uTime,uSway;uniform vec2 uHide;uniform float uZ;
void main(){float a=aJ.x;mat2 R=mat2(cos(a),-sin(a),sin(a),cos(a));vec3 p=position*vec3(aJ.y,aJ.z,mix(aJ.y,aI.w,uZ));vec3 n=normal;p.xz=R*p.xz;n.xz=R*n.xz;
 vec3 w=aI.xyz+p;w.xz+=uSway*vec2(sin(uTime*1.1+aI.x+p.y*.3),cos(uTime*.9+aI.z))*.045*max(p.y-2.,0.)*.35;
 if(uHide.y>0.){float d=distance(aI.xz,cameraPosition.xz);if(d<uHide.x||d>uHide.y)w=vec3(0,-999.,0);}
 vW=w;vN=n;vCo=color;vG=aJ.w;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,Sm=`
varying vec3 vW,vN,vCo;varying float vG;uniform float uKind;
void main(){clipit(vW);vec3 n=normalize(vN);vec3 V=normalize(uEye-vW);if(dot(n,V)<0.)n=-n;vec2 L2=lightAt(vW);vec3 a=vCo;float ao=mix(L2.r,1.,.55),lamp=L2.g;vec3 em=vec3(0.);
 if(uKind<.5){ /*tree*/ if(vCo.g>vCo.r*1.05){float t=floor(vG*4.);a*=.72*(t<1.?vec3(.95,1.,.75):t<2.?vec3(1.2,1.12,.7):t<3.?vec3(1.05,1.05,1.05):vec3(.85,.95,.8));float px=length(fwidth(vW));vec3 b3=pow(abs(n),vec3(3.));b3/=b3.x+b3.y+b3.z;float q=dot(b3,vec3(ns(vW.yz*4.3),ns(vW.xz*4.3),ns(vW.xy*4.3)))*.55+dot(b3,vec3(ns(vW.yz*11.),ns(vW.xz*11.),ns(vW.xy*11.)))*.45;a*=mix(1.,.45+1.1*q,1.-smoothstep(.05,.5,px));n=normalize(n+vec3(q-.5,.25,.5-q)*.9);}lamp*=exp(-max(vW.y-5.,0.)*.3);}
 else if(uKind<1.5){vec3 t=vG<.25?vec3(.10,.16,.22):vG<.5?vec3(.25,.08,.06):vG<.75?vec3(.09,.17,.11):vec3(.16,.15,.14);if(vCo.r>.95){a=t;}if(vCo.g>.95){float q=fract(vG*7.31);a=q<.22?vec3(.52,.50,.44):q<.4?vec3(.20,.24,.20):q<.55?vec3(.36,.24,.15):q<.7?vec3(.16,.21,.29):q<.85?vec3(.33,.13,.10):vec3(.40,.40,.38);}if(vCo.b>.95){a=vec3(.03);em=vec3(1.,.66,.33)*uNight*.8*step(.35,fract(vG*3.7+floor(vW.x*.3)*.37));}}
 else{a*=mix(1.,.72,smoothstep(.26,.44,min(vCo.r,min(vCo.g,vCo.b))));if(vCo.r>.95){a=vec3(.8,.75,.6);em=vec3(1.,.72,.38)*uNight*2.4;}}
 vec3 c=shade(a,n,vW,ao,lamp)+em;if(uKind<.5&&vCo.g>vCo.r*1.05)c+=a*uSunCol*pow(max(dot(-V,uSun),0.),3.)*.5*ao;
 gl_FragColor=vec4(tone(fogit(c,vW)),1.);}`;var my="varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",gy=`varying vec3 vD;void main(){vec3 d=normalize(vD);vec3 c=skyc(d);if(d.y>0.){vec2 q=d.xz/(d.y+.12);float f=fbm(q*1.5+uTime*.004),g=fbm(q*3.7-uTime*.006);float m=smoothstep(.46,.78,f*.75+g*.3)*smoothstep(0.,.16,d.y);
 vec3 cc=mix(uHor*1.05+uSunCol*.28,uAmb*1.1,smoothstep(.4,.9,f));c=mix(c,cc,m*.75*(1.-uNight*.7)*(1.-uCloud));if(uCloud>.01){float o=fbm(q*.9+uTime*.006)*.6+fbm(q*2.3-uTime*.004)*.4;c=mix(c,uSky*mix(.72,1.35,o),uCloud*smoothstep(0.,.14,d.y));}
 vec2 sp=floor(vec2(atan(d.z,d.x)*220.,d.y*320.));c+=vec3(.7)*step(.9975,h1(sp))*uNight*(1.-m)*(1.-uCloud)*smoothstep(.05,.3,d.y);}
 c+=uSunCol*smoothstep(.99965,.9998,dot(d,uSun))*6.*(1.-uCloud)*step(-.02,uSun.y);gl_FragColor=vec4(tone(c),1.);}`;var A1={};ys(A1,{FL:()=>Vm,_c:()=>hA,_j:()=>uA,_t:()=>fA,adj:()=>vd,allPlaces:()=>Md,back:()=>Go,cardText:()=>_1,clearSel:()=>p1,dirText:()=>a_,drawMap:()=>g1,drawStops:()=>x1,focusPlace:()=>y1,follow:()=>hd,gear:()=>md,gpxText:()=>o_,inPassage:()=>bd,init:()=>o1,labels:()=>v1,latlon:()=>fd,mapTap:()=>gd,markLabels:()=>w1,nav:()=>xd,open:()=>u1,placeAt:()=>T1,press:()=>d1,removeStop:()=>m1,render:()=>Ce,resume:()=>M1,routeHere:()=>l1,shiftStop:()=>yd,shownPlaces:()=>S1,starHere:()=>h1,streetAt:()=>b1,take:()=>_d,tick:()=>Nc,tour:()=>Yt,tourKey:()=>dr});var Qf={};ys(Qf,{atLen:()=>vy,corners:()=>Im,edge:()=>P5,init:()=>Cm,matrix:()=>Rm,nameOf:()=>E5,named:()=>I5,nearest:()=>Fs,ptsOf:()=>yc,route:()=>vc,street:()=>xc,turns:()=>Pm,within:()=>L5});var Br,Zn,Do,fs,Am=new Map,Kf=60,A5=1.35,xy=(n,t)=>n*4096+t,Jf=n=>Math.floor((n+4e3)/Kf);function Cm(n){fs=n.names,Br=n.g.n;let t=Br.length/2;Do=Array.from({length:t},()=>[]),Zn=n.g.e.map(([e,i,s,r,o,a,l],c)=>{let h=[[Br[e*2]/10,Br[e*2+1]/10]];for(let p=0;p<l.length;p+=2)h.push([l[p]/10,l[p+1]/10]);h.push([Br[i*2]/10,Br[i*2+1]/10]);let f=[0];for(let p=1;p<h.length;p++)f.push(f[p-1]+Math.hypot(h[p][0]-h[p-1][0],h[p][1]-h[p-1][1]));let u=f[f.length-1],d={a:e,b:i,nm:s,k:r,sec:a,p:h,c:f,len:u,w:r==1?a*A5*1.15:u*o/100};Do[e].push(c),i!=e&&Do[i].push(c);for(let p=1;p<h.length;p++){let v=Math.max(1,Math.ceil((f[p]-f[p-1])/(Kf*.6)));for(let x=0;x<=v;x++){let m=h[p-1][0]+(h[p][0]-h[p-1][0])*x/v,b=h[p-1][1]+(h[p][1]-h[p-1][1])*x/v,A=xy(Jf(m),Jf(b)),S=Am.get(A);S||Am.set(A,S=new Set),S.add(c)}}return d})}var E5=n=>fs[n];function Fs(n,t,e=200,i=s=>s.k!=1){let s=null,r=Math.ceil(e/Kf);for(let o=0;o<=r&&!(s&&s.d<(o-1)*Kf);o++)for(let a=-o;a<=o;a++)for(let l=-o;l<=o;l++){if(Math.max(Math.abs(a),Math.abs(l))!=o)continue;let c=Am.get(xy(Jf(n)+a,Jf(t)+l));if(c)for(let h of c){let f=Zn[h];if(i(f))for(let u=1;u<f.p.length;u++){let[d,p]=f.p[u-1],[v,x]=f.p[u],m=v-d,b=x-p,A=m*m+b*b||1e-9,S=((n-d)*m+(t-p)*b)/A;S=S<0?0:S>1?1:S;let T=d+m*S,_=p+b*S,g=Math.hypot(T-n,_-t);(!s||g<s.d)&&(s={d:g,e:h,s:f.c[u-1]+Math.sqrt(A)*S,x:T,z:_})}}}return s&&s.d<=e?s:null}function xc(n,t){let e=Fs(n,t,45,i=>i.k!=1&&i.nm);return e?fs[Zn[e.e].nm]:""}function C5(n,t,e){let i=t<=e,s=Math.min(t,e),r=Math.max(t,e),o=[],a=l=>{let c=1;for(;c<n.c.length-1&&n.c[c]<l;)c++;let h=(l-n.c[c-1])/(n.c[c]-n.c[c-1]||1);return[n.p[c-1][0]+(n.p[c][0]-n.p[c-1][0])*h,n.p[c-1][1]+(n.p[c][1]-n.p[c-1][1])*h]};o.push(a(s));for(let l=0;l<n.c.length;l++)n.c[l]>s+.01&&n.c[l]<r-.01&&o.push(n.p[l]);return o.push(a(r)),i?o:o.reverse()}var xi,jf;function Em(n,t){let e=Do.length;xi=new Float64Array(e).fill(1e18),jf=new Int32Array(e).fill(-1);let i=[],s=[],r=(f,u)=>{let d=i.length;for(i.push(f),s.push(u);d;){let p=d-1>>1;if(s[p]<=u)break;i[d]=i[p],s[d]=s[p],d=p}i[d]=f,s[d]=u},o=()=>{let f=i[0],u=s[0],d=i.pop(),p=s.pop();if(i.length){let v=0;for(;;){let x=v*2+1;if(x>=i.length||(x+1<i.length&&s[x+1]<s[x]&&x++,s[x]>=p))break;i[v]=i[x],s[v]=s[x],v=x}i[v]=d,s[v]=p}return[f,u]},a=Zn[n.e],l=a.w/(a.len||1);xi[a.a]=n.s*l,r(a.a,xi[a.a]);let c=(a.len-n.s)*l;c<xi[a.b]&&(xi[a.b]=c,r(a.b,c));let h=new Set;if(t)for(let f of t)h.add(Zn[f.e].a),h.add(Zn[f.e].b);for(;i.length;){let[f,u]=o();if(!(u>xi[f])){if(t&&(h.delete(f),!h.size))break;for(let d of Do[f]){let p=Zn[d],v=p.a==f?p.b:p.a,x=u+p.w;x<xi[v]&&(xi[v]=x,jf[v]=d,r(v,x))}}}}function R5(n,t){let e=Zn[t.e],i=e.w/(e.len||1),s=Math.min(xi[e.a]+t.s*i,xi[e.b]+(e.len-t.s)*i);return n.e==t.e&&(s=Math.min(s,Math.abs(n.s-t.s)*i)),s}function Rm(n){return n.map(t=>(Em(t,n),n.map(e=>R5(t,e))))}function vc(n,t){if(!n||!t)return null;let e=Zn[t.e],i=Zn[n.e],s=e.w/(e.len||1);if(n.e==t.e){Em(n,[t]);let l=Math.min(xi[e.a]+t.s*s,xi[e.b]+(e.len-t.s)*s);if(Math.abs(n.s-t.s)*s<=l)return[$f(e,n.s,t.s)]}else Em(n,[t]);let r=xi[e.a]+t.s*s<=xi[e.b]+(e.len-t.s)*s?e.a:e.b;if(xi[r]>1e17)return null;let o=[$f(e,r==e.a?0:e.len,t.s)],a=0;for(;jf[r]>=0&&a++<2e4;){let l=Zn[jf[r]],c=l.a==r?l.b:l.a;o.push($f(l,c==l.a?0:l.len,c==l.a?l.len:0)),r=c}return o.push($f(i,n.s,r==i.a?0:i.len)),o.reverse().filter(l=>l.len>.05)}function $f(n,t,e){return{pts:C5(n,t,e),len:Math.abs(t-e),nm:n.nm,k:n.k,sec:n.k==1?n.sec*Math.abs(t-e)/(n.len||1):0}}var yc=n=>{let t=[];for(let e of n)for(let i of e.pts)(!t.length||Math.hypot(i[0]-t[t.length-1][0],i[1]-t[t.length-1][1])>.05)&&t.push(i);return t},Tm=(n,t)=>Math.atan2(t[0]-n[0],-(t[1]-n[1]));function Zf(n,t,e,i){let s=n[t],r=t,o=0;for(;i?r>0:r<n.length-1;){let a=n[i?r-1:r+1],l=Math.hypot(a[0]-s[0],a[1]-s[1]);if(o+l>=e){let c=(e-o)/(l||1);return[s[0]+(a[0]-s[0])*c,s[1]+(a[1]-s[1])*c]}o+=l,s=a,r+=i?-1:1}return s}function Pm(n){let t=[],e=[],i=0,s=[];for(let a of n){let l=a.k==1?"~"+fs[a.nm]:a.k==2?fs[a.nm]?fs[a.nm]:"^":fs[a.nm],c=Math.max(0,t.length-1);for(let f of a.pts)(!t.length||Math.hypot(f[0]-t[t.length-1][0],f[1]-t[t.length-1][1])>.05)&&t.push(f);let h=s[s.length-1];h&&h.nm==l?(h.len+=a.len,h.sec+=a.sec):s.push({nm:l,len:a.len,i:c,sec:a.sec,s:i}),i+=a.len}let r=!0;for(;r;){r=!1;for(let a=0;a<s.length;a++){let l=s[a];if(l.nm[0]=="~"||l.nm=="^"&&l.len>=8)continue;let c=s[a-1],h=s[a+1];if(c&&h&&c.nm==h.nm&&l.len<40){c.len+=l.len+h.len,s.splice(a,2),r=!0;break}if((!l.nm||l.nm=="^")&&l.len<30||l.len<9){if(h&&h.nm[0]!="~"){h.len+=l.len,h.s=l.s,h.pre=(h.pre||0)+l.len,h.i=l.i,s.splice(a,1),r=!0;break}if(c&&c.nm[0]!="~"){c.len+=l.len,s.splice(a,1),r=!0;break}}}}let o=["north","north-east","east","south-east","south","south-west","west","north-west"];return s.map((a,l)=>{let c=t[a.i],h=a.nm[0]=="~",f=h?a.nm.slice(1):a.nm=="^"?"the passage":a.nm||"the footpath",u;if(h)u=`Take the ferry (${f}), about ${Math.round(a.sec/60)} min including the wait`;else if(l==0)u=`Head ${o[(Math.round(Tm(c,Zf(t,a.i,15))/(Math.PI/4))+8)%8]} on ${f}`;else if(s[l-1].nm[0]=="~")u=`Leave the ferry and follow ${f}`;else{let d=a.i,p=Tm(Zf(t,d,14,!0),c),x=((Tm(Zf(t,d,a.pre||0),Zf(t,d,(a.pre||0)+14))-p)*180/Math.PI+540)%360-180,m=a.nm=="^"?"go through":"onto";u=Math.abs(x)<28?a.nm=="^"?`Go through ${f}`:`Continue on ${f}`:`${Math.abs(x)<60?"Bear":Math.abs(x)>135?"Turn sharp":"Turn"} ${x>0?"right ":"left "}${a.nm=="^"?"through":"onto"} ${f}`}return{t:u,len:a.len,x:c[0],z:c[1],s:a.s,ferry:h}})}function Im(n){let t=Do.length,e=u=>Br[u*2]/10,i=u=>Br[u*2+1]/10,s=new Map,r=(u,d)=>Math.floor((u+4e3)/20)+","+Math.floor((d+4e3)/20),o=[];for(let u=0;u<t;u++){let d=new Set;for(let p of Do[u])Zn[p].nm&&Zn[p].k!=1&&d.add(Zn[p].nm);d.size>=2&&o.push({x:e(u),z:i(u),nm:d})}let a=[],l=(u,d)=>{let p=Math.floor((u+4e3)/20),v=Math.floor((d+4e3)/20),x=null,m=17;for(let b=-1;b<=1;b++)for(let A=-1;A<=1;A++)for(let S of s.get(p+b+","+(v+A))||[]){let T=Math.hypot(S.x-u,S.z-d);T<m&&(m=T,x=S)}return x};for(let u of o){let d=l(u.x,u.z);if(d){for(let x of u.nm)d.nm.add(x);d.p.push([u.x,u.z]);continue}d={x:u.x,z:u.z,nm:new Set(u.nm),p:[[u.x,u.z]],pl:[]},a.push(d);let p=r(d.x,d.z),v=s.get(p);v||s.set(p,v=[]),v.push(d)}for(let u of a)u.x=u.p.reduce((d,p)=>d+p[0],0)/u.p.length,u.z=u.p.reduce((d,p)=>d+p[1],0)/u.p.length;let c=u=>u.c==3?-9:u.c==5?-3:0,h=new Map;for(let u of n){if(u.c==4||u.c==6||u.c>6)continue;let d=Math.floor(u.x/40)+","+Math.floor(u.z/40),p=h.get(d);p||h.set(d,p=[]),p.push(u)}let f=(u,d)=>Fs(u.x,u.z,26,p=>p.nm==d&&p.k!=1)?.d??99;for(let u of a){let d=Math.floor(u.x/40),p=Math.floor(u.z/40),v=[];for(let m=-1;m<=1;m++)for(let b=-1;b<=1;b++)for(let A of h.get(d+m+","+(p+b))||[]){let S=Math.min(...u.p.map(_=>Math.hypot(_[0]-A.x,_[1]-A.z)));if(S>30)continue;let T=[...u.nm].map(_=>[f(A,_),_]).sort((_,g)=>_[0]-g[0]);T.length<2||T[1][0]>19||v.push([S*.6+T[1][0]+c(A),A,T])}v.sort((m,b)=>m[0]-b[0]);let x=[];for(let[m,b,A]of v){let S=Math.atan2(b.z-u.z,b.x-u.x);if(!x.some(T=>Math.abs((T-S+Math.PI*3)%(Math.PI*2)-Math.PI)<1.05)&&(x.push(S),u.pl.push(b),(!b.cr||b.cr.s>m)&&(b.cr={s:m,x:u.x,z:u.z,a:fs[A[0][1]],b:fs[A[1][1]]}),x.length>=4))break}}return a}var P5=n=>Zn[n],gc=null;function I5(n){if(!gc){gc=new Map;for(let t of Zn)if(t.k!=1&&t.nm){let e=fs[t.nm],i=gc.get(e);i||gc.set(e,i=[]),i.push(t)}}return gc.get(n)||[]}function vy(n,t){let e=1;for(;e<n.c.length-1&&n.c[e]<t;)e++;let i=Math.min(1,Math.max(0,(t-n.c[e-1])/(n.c[e]-n.c[e-1]||1)));return[n.p[e-1][0]+(n.p[e][0]-n.p[e-1][0])*i,n.p[e-1][1]+(n.p[e][1]-n.p[e-1][1])*i]}function L5(n,t,e,i){let s=[];for(let r of Zn)if(!(r.k==1||!r.nm))for(let o=0;o<=r.len;o+=60){let[a,l]=vy(r,o);a>n&&a<e&&l>t&&l<i&&s.push({n:fs[r.nm],x:a,z:l})}return s}var yy=(n,t,e,i,s,r=0)=>{let o=n/2+r,a=[];for(let l of[-1,1])a.push([[[t/2+r*1.3,0,i],[t/2-e-r*1.1,0,i],[-t/2-e-r*.9,l*o,i],[-t/2+r*.9,l*o,i]],s]);return a},Lm={gap:2.6,h:.6},N5=[...yy(1.05,.42,.3,-.012,1,.07),...yy(1.05,.42,.3,0,0)];function _y(n,t){let e=[],i=[],s=[],r=[];for(let h of t){if(!h)continue;let f=[],u=0;for(let x of h.parts)for(let m of x.pts){let b=f[f.length-1],A=b?Math.hypot(m[0]-b[0],m[1]-b[1]):0;b&&A<.05||(u+=A,f.push([m[0],m[1],u,x.k==1]))}if(f.length<2)continue;let d=1,p=x=>{for(x=Math.max(0,Math.min(u,x));d<f.length-1&&f[d][2]<x;)d++;for(;d>1&&f[d-1][2]>x;)d--;let m=f[d-1],b=f[d],A=(x-m[2])/(b[2]-m[2]||1);return[m[0]+(b[0]-m[0])*A,m[1]+(b[1]-m[1])*A,b[3]]},v=0;for(let x=Lm.gap*.5;x<u;x+=Lm.gap,v++){let m=p(x-.9),b=p(x+.9),A=p(x),S=Math.hypot(b[0]-m[0],b[1]-m[1]);if(S<.4)continue;let T=(b[0]-m[0])/S,_=(b[1]-m[1])/S,g=(w,E)=>A[2]?-.3:n.terr(w,E),y=g(A[0],A[1])+Lm.h,M=(g(b[0],b[1])-g(m[0],m[1]))/S;for(let[w,E]of N5){let P=e.length/3;for(let[I,U,D]of w)e.push(A[0]+T*I-_*U,y+D+I*M,A[1]+_*I+T*U),i.push(A[0],y,A[1]),s.push(x+I*.6,E,T,_);r.push(P,P+1,P+2,P,P+2,P+3)}}}if(!r.length)return null;let o=new we;o.setAttribute("position",new Ot(e,3)),o.setAttribute("aC",new Ot(i,3)),o.setAttribute("aD",new Ot(s,4)),o.setIndex(r);let a=`attribute vec3 aC;attribute vec4 aD;varying vec3 vW;varying vec3 vD;varying vec3 vL;uniform float uTime;uniform vec3 uEye;void main(){vec3 o=position-aC;float far=distance(aC,uEye);/* one size along the whole route: it grows with your height, and only a touch with distance */float up=max(uEye.y-aC.y,0.);float s=clamp(up/26.,1.,2.9)*clamp(far/(70.+up*2.5),1.,1.5);
    float w=fract(aD.x/15.6-uTime*.42);float p=smoothstep(.72,.92,w)*(1.-smoothstep(.92,1.,w));s*=1.+.16*p;vec3 m=vec3(0.,.05*p,0.);
    vL=o;vec3 q=aC+o*s+m*min(s,2.);vW=q;vD=vec3(aD.y,p,far);gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);}`,l="varying vec3 vW;varying vec3 vD;varying vec3 vL;void main(){clipit(vW);vec3 n=normalize(cross(dFdx(vW),dFdy(vW)));float a=1.;float e_=step(.5,vD.x)*(1.-smoothstep(45.,120.,vD.z));vec3 k=e_>.01?mix(vec3(1.,.42,.05),vec3(.10,.045,.01),e_):mix(vec3(1.,.42,.05),vec3(1.,.86,.45),vD.y);k*=mix(1.,mix(1.05,.5,e_),uNight);a=.95;float f=1.-exp(-pow(distance(vW,uEye)*uFog*.7,2.6));a*=smoothstep(.2,.9,vD.z);if(a<.02)discard;gl_FragColor=vec4(pow(mix(k,uHor,f*.6),vec3(1./2.2)),a);}",c=new ke(o,n.mat(a,l,{},{transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}));return c.frustumCulled=!1,c.renderOrder=7,c}var Vm={};ys(Vm,{bar:()=>Ha,course:()=>Ty,fix:()=>Bm,forget:()=>nd,near:()=>ds,next:()=>Py,press:()=>ed,saved:()=>Gm,sim:()=>km,start:()=>Om,state:()=>U5,stop:()=>ar,tick:()=>zm});var _c=n=>document.querySelector(n),ks=(n,t,e)=>Math.min(e,Math.max(t,n)),Uo=(n,t)=>{try{if(t===void 0)return localStorage.getItem(n);t===null?localStorage.removeItem(n):localStorage.setItem(n,t)}catch{return null}},B=null,zn=null,Ga=null,Um=null,Sy=0,zr=Uo("ams-speak")=="1",td=0,U5=()=>B;function Ty(n){let t=[],e=[],i=n.sum.seq,s=a=>n.w.stops[i[a]],r=[{s:0,x:s(0)[0],z:s(0)[1],n:s(0)[2]}],o=0;return n.legs.forEach((a,l)=>{let c=o;for(let f of a.dirs)e.push([c+f.s,f]);a.parts.forEach(f=>f.pts.forEach(u=>{let d=t[t.length-1],p=d?Math.hypot(u[0]-d[0],u[1]-d[1]):0;(!d||p>.05)&&(o+=p,t.push([u[0],u[1],o,f.k==1]))}));let h=s(l+1);e.push([o,{t:"Arrive at "+h[2],stop:1}]),r.push({s:o,x:h[0],z:h[1],n:h[2]})}),{pts:t,marks:e,len:o,stops:r}}function ds(n,t,e,i=-1e9,s=1e9,r=null){let o=null;for(let a=1;a<n.length;a++){let l=n[a-1],c=n[a];if(c[2]<i||l[2]>s)continue;let h=c[0]-l[0],f=c[1]-l[1],u=h*h+f*f||1e-9,d=ks(((t-l[0])*h+(e-l[1])*f)/u,0,1),p=ks(l[2]+(c[2]-l[2])*d,i,s);d=(p-l[2])/(c[2]-l[2]||1);let v=Math.hypot(l[0]+h*d-t,l[1]+f*d-e),x=v+(r==null?0:Math.abs(p-r)*.14);(!o||x<o.c)&&(o={s:p,d:v,c:x})}return o}var Ay=(n,t=0)=>{Object.assign(B,Ty(n),{v:n,s:t,S:t,k:0,offT:0,off:!1,skipT:0,said:new Set,ver:(B.ver||0)+1}),zn.changed()};function Om(n,t,e,i,s){ar(!0),zn=n,B={live:!0,practice:e,v:null,pts:[],marks:[],stops:[],len:0,s:0,S:0,sp:0,yo:0,po:0,k:0,rate:1,raw:null,t:0,wait:!0,done:!1,name:t.w.name},Ay(t),i!=null&&(B.want=i,B.since=s||0),td++,document.body.classList.add("live"),document.body.classList.toggle("prac",!!e);let r=B.pts[0],o=B.pts.find(a=>a[2]>8)||B.pts[B.pts.length-1];return B.yaw=Math.atan2(r[0]-o[0],r[1]-o[1]),zn.goto(r[0],r[1],B.yaw),Ey(),zr&&Va(e?"Practice walk":"Following your walk"),e?(B.W={s:0,ex:0,ez:0,pts:B.pts,len:B.len,ver:B.ver},Sy=setInterval(()=>km(1),1e3),km(0)):Cy(),Ha(!0),B}function ar(n){if(!B)return;clearInterval(Sy),Ga!=null&&navigator.geolocation.clearWatch(Ga),Ga=null,Um?.release?.().catch(()=>{}),Um=null;try{speechSynthesis.cancel()}catch{}B.practice||Uo("ams-live",null);let t=[B.s?Fm(B.s):B.pts[0]||[0,0]][0];B=null,document.body.classList.remove("live","prac"),zn&&zn.ended(t,n)}var Ey=async()=>{try{Um=await navigator.wakeLock?.request("screen")}catch{}};document.addEventListener("visibilitychange",()=>{B&&document.hidden&&bc(),B&&!document.hidden&&(Ey(),B.practice||Cy())});function Cy(){if(!navigator.geolocation){zn.toast("This device cannot share its location"),ar();return}Ga!=null&&navigator.geolocation.clearWatch(Ga);let n=td;Ga=navigator.geolocation.watchPosition(t=>{if(!B||n!=td)return;let e=zn.local(t.coords.latitude,t.coords.longitude);e&&Bm(e[0],e[1],t.coords.accuracy||20,Date.now()/1e3)},t=>{!B||n!=td||t.code==1&&(zn.toast("Location is switched off for this app. Allow it in your phone settings"),ar())},{enableHighAccuracy:!0,maximumAge:1e3,timeout:3e4})}function Bm(n,t,e,i){if(!B||B.done)return;let s=B.t?i-B.t:0,r=B.t?ks(s,.2,20):1;if(s>20&&(B.gap={a:B.S-40,b:B.S+s*2.3+90,e:B.S+s*1.25,n:0}),B.t=i,B.at=performance.now(),B.r=e,!zn.inside(n,t)){if(B.wait){let c=Math.hypot(n,t)/1e3;zn.toast(`You are ${c<10?c.toFixed(1):Math.round(c)} km from Centraal. Preview works anywhere`),ar()}else B.weak=!0;return}if(B.weak=e>90,B.weak)return;if(B.raw={x:n,z:t,r:e},B.wait){B.wait=!1;let c=ds(B.pts,n,t),h=c.s;if(B.want!=null){let f=ds(B.pts,n,t,B.want-60,B.want+150+B.since*2.3);f&&f.d<60&&(h=f.s)}else for(let f=0;f<=c.s;f+=10){let u=ds(B.pts,n,t,f,f+10);if(u&&u.d<c.d+10){h=u.s;break}}if(c.d>Math.max(45,e+20)){Nm(!0);return}B.s=B.S=h,bc();return}if(B.gap){let c=B.gap,h=ds(B.pts,n,t,c.a,Math.min(B.len,c.b));if(h&&h.d<=ks(e+14,24,50)){let d=h.s,p=1e9;for(let v=Math.max(0,c.a);v<Math.min(B.len,c.b);v+=12){let x=ds(B.pts,n,t,v,v+12);if(x&&x.d<h.d+e*.8+4){let m=x.d+Math.abs(x.s-c.e)*.05;m<p&&(p=m,d=x.s)}}B.S=d,Math.abs(B.s-d)>70&&(B.s=d);for(let v of B.marks)v[0]<d-5&&B.said.add(Math.floor(v[0])+"a").add(Math.floor(v[0])+"b");B.gap=null,B.sp=0,B.offT=B.skipT=0,B.off=!1,B.len-B.S<Math.max(8,Math.min(e,24)*.5)&&by(),bc();return}if(++c.n<6)return;let u=ds(B.pts,n,t,B.S,Math.min(B.len,c.b));u&&u.d<150&&(B.S=u.s),B.gap=null,Nm(!1);return}let o=B.S+B.sp*r,a=ds(B.pts,n,t,B.S-30-e*.5,B.S+40+e+r*3*B.rate,o),l=ks(e+9,20,50);if(a&&a.d<=l){B.offT=B.skipT=0,B.off=!1;let c=ks(15/(e+8),.3,.85);a.s<B.S&&(c*=.45);let h=B.S;B.S=ks(B.S+(a.s-B.S)*c+Math.max(0,B.sp*r*(1-c)*.8),0,B.len),B.sp+=(ks((B.S-h)/r,0,2.4*B.rate)-B.sp)*.3,B.len-B.S<Math.max(8,Math.min(e,24)*.5)&&by()}else{let c=ds(B.pts,n,t);c.d<18&&c.s>B.S+50?(B.skipT+=r,B.skipT>4&&(B.S=B.s=c.s,B.offT=B.skipT=0,B.off=!1)):B.skipT=0,B.offT+=r,B.sp*=.6,B.offT>4&&!B.off&&(B.off=!0,Ha(!0)),B.offT>9&&Nm(!1)}(B.kt=(B.kt||0)+1)%10==0&&bc()}var bc=()=>{B&&!B.practice&&B.v&&Uo("ams-live",JSON.stringify({w:B.v.w,s:Math.round(B.S),t:Date.now()}))};function Nm(n){let t=B.raw,e=B.stops.filter((s,r)=>n?r>0||!B.v.w.free:r>0&&s.s>B.S+4).map(s=>[s.x,s.z,s.n,0]);if(!e.length||!t)return;let i=zn.plan({...B.v.w,stops:[[t.x,t.z,"Where you are",0],...e],loop:!1});if(!i||i.sum.bad||!i.legs.length){B.offT=0;return}Ay(i),bc(),n||(zn.toast("New way from here"),Va("New way from here"))}function by(){B.done=!0,B.S=B.len,Va("You have arrived"),Ha(!0),B.practice||Uo("ams-live",null)}function Va(n){if(zr)try{let t=new SpeechSynthesisUtterance(n);t.lang="en-GB",t.rate=1,speechSynthesis.cancel(),speechSynthesis.speak(t)}catch{}}function Fm(n){let t=B.pts;n=ks(n,0,B.len);let e=B.k||0;for((!t[e]||t[e][2]>n)&&(e=0);e<t.length-2&&t[e+1][2]<n;)e++;B.k=e;let i=t[e],s=t[e+1]||i,r=(n-i[2])/(s[2]-i[2]||1);return[i[0]+(s[0]-i[0])*r,i[1]+(s[1]-i[1])*r,s[3]]}var Ry=0;function zm(n,t){let e=zn.P;if(!B.pts.length)return;let i=Math.min(2.5,(performance.now()-(B.at||0))/1e3),s=Math.min(B.len,B.S+(B.wait||B.done||B.off||B.gap?0:B.sp*i)),r=s-B.s,o=B.s;B.s+=Math.abs(r)>70?r:r*(1-Math.exp(-n*1.3));let a=Math.max(0,(B.s-o)/Math.max(n,.001)),l=Fm(B.s),c=Fm(B.s+7),h=B.len-B.s<1?B.yaw:Math.atan2(l[0]-c[0],l[1]-c[1]),f=(h-B.yaw+Math.PI*5)%(Math.PI*2)-Math.PI;B.yaw+=f*(1-Math.exp(-n*1.9)),B.yo=(B.yo-t.lx*2.4*n)*(t.lx?1:Math.exp(-n*.35)),B.po=ks((B.po-t.ly*1.6*n)*(t.ly?1:Math.exp(-n*.35)),-1.1,1.2),e.yaw=B.yaw+B.yo,e.pitch=-.05+B.po;let u=l[2]?.9:zn.terr(l[0],l[1])+.04;e.x=l[0],e.z=l[1],e.y+=(u-e.y)*(1-Math.exp(-n*9)),Math.abs(u-e.y)>3&&(e.y=u),e.fly=!1,e.vx=Math.min(1.6,a),e.vz=0,e.bob+=Math.min(1.8,a)*n*1.3,e.ground=!0,performance.now()-Ry>300&&Ha()}var Dm=n=>n<14?"Now":n<100?Math.round(n/10)*10+" m":n<950?Math.round(n/20)*20+" m":(n/1e3).toFixed(1)+" km",F5=n=>/^Turn sharp/.test(n)?/left/.test(n)?-135:135:/^Turn/.test(n)?/left/.test(n)?-90:90:/^Bear/.test(n)?/left/.test(n)?-45:45:0,My=n=>{let t=n.indexOf(", by ");return t<0?[n,""]:[n.slice(0,t),"by "+n.slice(t+5)]};function Py(){let n=B.marks.filter(t=>!/^(Continue|Head)/.test(t[1].t)&&t[0]>B.s+(t[1].stop?0:3)&&t[0]>1);return n.length?{m:n[0],d:n[0][0]-B.s,then:n[1]}:null}function Ha(n){if(!B)return;Ry=performance.now();let t=Py(),e=(performance.now()-(B.at||0))/1e3>18,i=(d,p)=>{let v=_c(d);v.textContent!=p&&(v.textContent=p)},s="way",r=0,o="",a="",l="",c="";if(B.done)s="end",o="You have arrived",a=B.stops[B.stops.length-1].n;else if(B.wait)s="wait",o="Finding you",a="This is quicker with open sky above you";else if(B.gap)s="wait",o="Catching up",a="Finding how far you have walked";else if(B.off)s="off",o="Off the route",a="Looking for a new way from where you are";else if(t){let[d,p]=My(t.m[1].t);o=Dm(t.d),a=d,l=p,s=t.m[1].stop?"end":t.m[1].ferry?"boat":"way",r=F5(d);let v=Math.floor(t.m[0]);if(t.then&&t.d<120){let[x,m]=My(t.then[1].t);c=`Then ${Dm(t.then[0]-t.m[0])=="Now"?"straight away":"after "+Dm(t.then[0]-t.m[0])}: ${x}${m?", "+m:""}`}t.d<45&&t.d>18&&!B.said.has(v+"a")?(B.said.add(v+"a"),Va(`In ${Math.round(t.d/10)*10} metres, ${d}${p?", "+p:""}`)):t.d<=14&&!B.said.has(v+"b")&&(B.said.add(v+"a").add(v+"b"),Va(d))}_c("#live").className=s+(t&&t.d<18&&!B.done&&!B.off&&!B.wait?" now":""),_c("#lvi g").setAttribute("transform",`rotate(${r} 24 24)`),i("#lvd",o),i("#lvn",a),i("#lvb",l),i("#lvx",c);let h=B.len-B.s,f=zn.pace(B.v.w),u=h/(f/3.6)/60;_c("#lvp i").style.width=(B.len?B.s/B.len*100:0)+"%",i("#lvs",B.done?"":`${h<950?Math.round(h/10)*10+" m":(h/1e3).toFixed(1)+" km"} to go, arrive ${zn.clock(u)}`),i("#lvg",B.practice?`Practice walk${B.rate>1?", "+B.rate+" times speed":""}`:B.wait?"":e||B.weak?"Weak signal. Carry on by the last direction":`Position good to about ${Math.round(B.r)} m`),i("#lvk",zr?"Voice on":"Voice off"),_c("#lvk").setAttribute("aria-pressed",zr),i("#lve",B.done?"Finish":"End"),i("#lvr",B.rate>1?"Slower":"Faster")}function ed(n){if(B){if(n=="voice"&&(zr=!zr,Uo("ams-speak",zr?"1":"0"),zr&&Va("Voice on")),n=="end"){ar();return}n=="rate"&&(B.rate=B.rate>1?1:5),n=="wrong"&&k5(),Ha(!0)}}var wy=()=>{let n=0;for(let t=0;t<6;t++)n+=Math.random();return(n-3)/.707};function km(n){if(!B||!B.practice||B.done)return;let t=B.W;if(t.ver!=B.ver){t.ver=B.ver,t.pts=B.pts,t.len=B.len,t.lost=!1;let i=ds(B.pts,t.x,t.z);t.s=i?i.s:0}let e=Math.max(1,n*B.rate);for(let i=0;i<e;i++){t.s=Math.min(t.len,t.s+1.35*Math.min(1,n)),t.ex=t.ex*.88+wy()*2.6,t.ez=t.ez*.88+wy()*2.6;let s=t.pts,r=1;for(;r<s.length-1&&s[r][2]<t.s;)r++;let o=s[r-1],a=s[r],l=(t.s-o[2])/(a[2]-o[2]||1);if(t.x=o[0]+(a[0]-o[0])*l,t.z=o[1]+(a[1]-o[1])*l,B.vt=(B.vt||1e3)+1,Bm(t.x+t.ex,t.z+t.ez,7+Math.abs(t.ex)+Math.random()*5,B.vt),!B||B.done||t.ver!=B.ver)break}}function k5(){let n=B.W;if(!n||n.lost||n.x==null)return;let t=null,e=Fs(n.x,n.z,60);for(let i=0;i<16&&e;i++){let s=i*Math.PI/8,r=Fs(n.x+Math.cos(s)*130,n.z+Math.sin(s)*130,50);if(!r)continue;let o=vc(e,r);if(!o)continue;let a=[],l=0;for(let h of yc(o)){let f=a[a.length-1];l+=f?Math.hypot(h[0]-f[0],h[1]-f[1]):0,a.push([h[0],h[1],l])}if(l<70||l>260)continue;let c=0;for(let h=0;h<=l;h+=8){let f=1;for(;f<a.length-1&&a[f][2]<h;)f++;let u=a[f-1],d=a[f],p=(h-u[2])/(d[2]-u[2]||1);c+=ds(B.pts,u[0]+(d[0]-u[0])*p,u[1]+(d[1]-u[1])*p).d}c/=l/8,(!t||c>t.far)&&(t={far:c,p:a,s:l})}if(!t||t.far<14){zn.toast("No wrong turning near here. Try a little further on");return}n.pts=t.p,n.len=t.s,n.s=0,n.lost=!0,zn.toast("Taking a wrong turn")}var Gm=()=>{try{let n=JSON.parse(Uo("ams-live")||"null");return n&&Date.now()-n.t<3*36e5&&n.w.stops.length>1?n:null}catch{return null}},nd=()=>Uo("ams-live",null);var Jm={};ys(Jm,{_a:()=>q5,apply:()=>Km,can:()=>Ym,init:()=>$m,on:()=>od,read:()=>Zm,stop:()=>ld,toggle:()=>ad});var qa=n=>document.querySelector(n),Ny=(n,t,e)=>Math.min(e,Math.max(t,n)),ps=Math.PI/180,Gr=n=>(n%=360,n>180?n-360:n<-180?n+360:n),zt={on:!1,q:null,off:0,man:0,n:0,acc:null,has:!1,last:0,cn:0,pos:!1},yn=null,qm=null,Xa=null,Os=null,Dn=null,Dy=0,Wa=new Wn,O5=new ln(-Math.SQRT1_2,0,0,Math.SQRT1_2),Iy=new ln,B5=new k(0,0,1),z5=new k(0,1,0),yi=new k,Hm=new ln,Wm=new ln,id=new ln,sd=new ln,Xm=!1,Ly=2.7,od=()=>zt.on,Ym=()=>typeof DeviceOrientationEvent<"u";function $m(n){yn=n,qa("#tar").onclick=()=>ad(),qa("#ardone").onclick=()=>ld(),qa("#arpos").onclick=()=>W5(),(!Ym()||!n.phone)&&document.body.classList.add("noar"),document.addEventListener("visibilitychange",()=>{zt.on&&!document.hidden&&(Uy(),zt.cn=0,zt.pos&&By())})}var Uy=async()=>{try{qm=await navigator.wakeLock?.request("screen")}catch{}};function ad(){zt.on?ld():G5()}async function G5(){if(!Ym()){yn.toast("This device cannot sense which way it points");return}try{if(DeviceOrientationEvent.requestPermission&&await DeviceOrientationEvent.requestPermission()!="granted"){yn.toast("A.R. needs motion access. Close the app, open it again and choose Allow");return}}catch{yn.toast("A.R. needs motion access. Tap the button again");return}Object.assign(zt,{on:!0,q:null,off:0,man:0,n:0,cn:0,acc:null,has:!1,want:yn.P.yaw}),Xm=!1,Dy=performance.now(),addEventListener("deviceorientationabsolute",ky),addEventListener("deviceorientation",Oy),document.body.classList.add("ar"),Uy(),yn.toast("Hold the phone up and turn around"),Ya(),setTimeout(()=>{zt.on&&!zt.n&&(ld(),yn.toast("No motion sensor answered on this device"))},2500)}function ld(){zt.on&&(zt.on=!1,removeEventListener("deviceorientation",Oy),removeEventListener("deviceorientationabsolute",ky),document.body.classList.remove("ar","arl","arr"),rd(),yn.live()||qm?.release?.().catch(()=>{}),qm=null,yn.P.roll=0,yn.P.pitch=Ny(yn.P.pitch,-.5,.5))}var Fy=0,ky=n=>{n.alpha!=null&&(Fy=performance.now(),Zm(n,0,!0))},Oy=n=>{if(n.alpha==null||performance.now()-Fy<800)return;let t=n.webkitCompassHeading;Zm(n,t!=null&&isFinite(t)&&!(n.webkitCompassAccuracy<0)?t:null,!1,n.webkitCompassAccuracy)},V5=()=>screen.orientation&&screen.orientation.angle!=null?screen.orientation.angle:+window.orientation||0;function Zm(n,t,e,i){if(zt.n++,Wa.set(n.beta*ps,n.alpha*ps,-n.gamma*ps,"YXZ"),Hm.setFromEuler(Wa).multiply(O5),e)zt.has=!0,zt.off=Ly;else if(t!=null){yi.set(0,1,0).applyQuaternion(Hm);let s=Math.hypot(yi.x,yi.z);if(zt.acc=i??null,s>.15&&yi.y>-.2&&n.beta<82&&n.beta>-20&&!(i>60)){let r=Gr(t+Ly-Math.atan2(yi.x,-yi.z)/ps);zt.has?(zt.cn++,zt.bad=Math.abs(Gr(r-zt.off))>40?(zt.bad||0)+1:0,zt.bad>40&&(zt.off=r,zt.cn=1,zt.bad=0),zt.off=Gr(zt.off+Gr(r-zt.off)*(zt.cn<30?.05+.3*s:.014*s))):(zt.off=r,zt.has=!0,zt.cn=1)}}Iy.setFromAxisAngle(B5,-V5()*ps),Wm.copy(Hm).multiply(Iy),zt.q=Wm,!zt.has&&zt.n==1&&(yi.set(0,0,-1).applyQuaternion(Wm),zt.off=Gr(-zt.want/ps-Math.atan2(yi.x,-yi.z)/ps))}function Km(n,t,e){if(!zt.on||!zt.q)return;let i=yn.live();if(e.lx&&(zt.man=Gr(zt.man+e.lx*55*t)),id.setFromAxisAngle(z5,-(zt.off+zt.man)*ps),id.multiply(zt.q),Xm?sd.slerp(id,1-Math.exp(-t*16)):(sd.copy(id),Xm=!0),Wa.setFromQuaternion(sd,"YXZ"),n.yaw=Wa.y,n.pitch=Wa.x,n.roll=Wa.z,zt.pos&&Os){let o=1-Math.exp(-t*2);n.x+=(Os[0]-n.x)*o,n.z+=(Os[1]-n.z)*o,n.y+=(Os[2]-n.y)*o,n.vx=n.vz=0}let s=0;if(i&&!i.wait&&!i.done){yi.set(0,0,-1).applyQuaternion(sd);let o=Math.hypot(yi.x,yi.z),a=Math.atan2(yi.x,-yi.z)/ps,l=o>.35?Gr(-i.yaw/ps-a):0;i.sp>.7&&Math.abs(l)<32&&Math.abs(n.pitch)<.9&&!e.lx?(zt.fw=Math.min(9,(zt.fw||0)+t),zt.fw>4&&(zt.man=Gr(zt.man+l*(1-Math.exp(-t*.1))))):zt.fw=0,s=Math.abs(l)>48?Math.sign(l):0}let r=document.body.classList;r.toggle("arl",s<0),r.toggle("arr",s>0),performance.now()-zt.last>300&&Ya()}var H5=["north","north-east","east","south-east","south","south-west","west","north-west"];function Ya(){zt.last=performance.now();let n=qa("#art"),t=qa("#ars"),e="Starting",i="";if(zt.n){let s=(-yn.P.yaw/ps%360+360)%360;e="Facing "+H5[Math.round(s/45)%8],i=zt.has?zt.acc>25?"Compass unsure. Wave the phone in a figure of eight":"Right stick lines it up":performance.now()-Dy>3e3?"No compass. Line it up with the right stick":"Finding north. Tip the top of the phone away from you a little"}n.textContent!=e&&(n.textContent=e),t.textContent!=i&&(t.textContent=i),qa("#arpos").textContent=zt.pos?"Leave my position":"Stand where I am"}function W5(){if(zt.pos){rd(),Ya();return}if(!navigator.geolocation){yn.toast("This device cannot share its location");return}zt.pos=!0,Dn=Os=null,yn.toast("Finding you"),By(),Ya()}function rd(){Xa!=null&&navigator.geolocation.clearWatch(Xa),Xa=null,zt.pos=!1,Os=Dn=null}function By(){Xa!=null&&navigator.geolocation.clearWatch(Xa),Xa=navigator.geolocation.watchPosition(n=>{if(!zt.pos)return;let t=yn.local(n.coords.latitude,n.coords.longitude),e=n.coords.accuracy||20;if(!t)return;if(!yn.inside(t[0],t[1])){let o=Math.hypot(t[0],t[1])/1e3;yn.toast(`You are ${o<10?o.toFixed(1):Math.round(o)} km from Centraal, outside this map`),rd(),Ya();return}if(e>90&&Dn)return;if(!Dn||Math.hypot(t[0]-Dn[0],t[1]-Dn[1])>70)Dn=[t[0],t[1]];else{let o=Ny(9/(e+4),.15,.7);Dn[0]+=(t[0]-Dn[0])*o,Dn[1]+=(t[1]-Dn[1])*o}if(Os&&Math.hypot(Dn[0]-Os[3],Dn[1]-Os[4])<2.5)return;let i=yn.P,s=[i.x,i.y,i.z,i.yaw,i.pitch],r=Math.hypot(i.x-Dn[0],i.z-Dn[1])>60;yn.place(Dn[0],Dn[1],null)&&(Os=[i.x,i.z,i.y,Dn[0],Dn[1]],r||(i.x=s[0],i.y=s[1],i.z=s[2]),i.yaw=s[3],i.pitch=s[4])},n=>{zt.pos&&n.code==1&&(rd(),yn.toast("Location is switched off for this app. Allow it in your phone settings"),Ya())},{enableHighAccuracy:!0,maximumAge:1e3,timeout:3e4})}var q5=zt;var X5=/^Damrak\b/,q,Ni,i1,cn=n=>document.querySelector(n),$r=(n,t,e)=>Math.min(e,Math.max(t,n)),Jt=(n,t,e)=>{let i=document.createElement(n);return t&&(i.className=t),e!=null&&(i.textContent=e),i},Ja=[["food","Restaurants",1],["cafe","Caf\xE9s and bars",1],["shop","Shops",0],["sight","Sights and museums",1],["use","Toilets, water, pharmacies",0],["hotel","Hotels",0],["tram","Trams, metro and ferries",1],["num","House numbers",0]],qr=[["Slow",3.6],["Relaxed",4.4],["Steady",5],["Brisk",5.8]],fn={},bi=[],Kn=-1,_i=[],Hr=new Map,Yt=null,Bs=n=>n.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f’']/g,"");function Y5(){try{let n=JSON.parse(localStorage.getItem("ams-walks")||"{}");bi=(n.walks||[]).filter(t=>t&&t.stops&&t.stops.length),fn=n.show||{},Tc=(n.recent||[]).filter(t=>t&&t.t&&isFinite(t.t.x)).map(t=>({t:t.t})),cr=n.jp??1}catch{}for(let[n,,t]of Ja)n in fn||(fn[n]=t);fn.corner==null&&(fn.corner=1)}var ur=()=>{try{localStorage.setItem("ams-walks",JSON.stringify({walks:bi,show:fn,recent:Tc,jp:cr}))}catch{}},fd=(n,t)=>{let e=n/1e3,i=t/1e3,s=52.3789,r=4.9003,o=0;for(let a=0;a<4;a++)for(let l=0;l<4-a;l++){let c=e**a*i**l;s+=i1[0][o]*c,r+=i1[1][o]*c,o++}return[s,r]};async function o1(n,t){q=n,Ni=t,i1=Ni.ll,Cm(Ni),_i=Ni.places.map(e=>({n:e[0],c:e[1],x:e[2]/10,z:e[3]/10,k:e[4],h:e[5],a:e[6],o:e[7],by:X5.test(e[6]||"")}));for(let e of Ni.stops)_i.push({n:e[0],c:6,x:e[3]/10,z:e[4]/10,k:e[1]=="Tram"?"Tram stop":e[1]=="Metro"?"Metro station":"Ferry",l:e[2]});for(let e of _i){let i=(e.x/50|0)+","+(e.z/50|0),s=Hr.get(i);s||Hr.set(i,s=[]),s.push(e)}_i=_i.filter(e=>!(e.c==3&&q.lms.some(i=>Math.hypot(i.x-e.x,i.z-e.z)<90&&(Bs(e.n).includes(Bs(i.n))||Bs(i.n).includes(Bs(e.n)))))),Hr.clear();for(let e of _i){let i=(e.x/50|0)+","+(e.z/50|0),s=Hr.get(i);s||Hr.set(i,s=[]),s.push(e)}{let e=[-175,285],i=[-490,640],s=i[0]-e[0],r=i[1]-e[1],o=Math.hypot(s,r),a=(l,c)=>Math.abs((l-e[0])*r-(c-e[1])*s)/o;for(let l of _i)if(l.by){let c=null;for(let h=0;h<=14;h+=1)for(let f=0;f<(h?20:1);f++){let u=l.x+Math.cos(f*.314)*h,d=l.z+Math.sin(f*.314)*h;if(q.cell(u,d)==1||q.cell(u+1.2,d)==1||q.cell(u-1.2,d)==1||q.cell(u,d+1.2)==1||q.cell(u,d-1.2)==1)continue;let p=h+a(u,d)*.5;(!c||p<c[0])&&(c=[p,u,d])}l.fx=c?c[1]:l.x,l.fz=c?c[2]:l.z,qy.push(l)}}Wy=Im(_i),Y5(),sA(),aA()}var Wy=[],$5=45,qy=[];function Xy(n,t){let e=null,i=30;for(let s of Rc(n,t,30)){if(!s.cr)continue;let r=Math.hypot(s.x-n,s.z-t);Math.hypot(s.cr.x-n,s.cr.z-t)<24&&r<i&&(i=r,e=s)}return e}var Z5=n=>{for(let t of n)if(/^(Turn|Bear|Sharp)/.test(t.t)&&!t.by){let e=Xy(t.x,t.z);e&&(t.by=e.n,t.t+=`, by ${e.n}`)}return n},Wr=n=>(n=Math.round(n),String(Math.floor(n/60)%24).padStart(2,"0")+":"+String(n%60).padStart(2,"0")),$i=n=>n<950?Math.round(n/10)*10+" m":(n/1e3).toFixed(1)+" km",ko=n=>n<60?Math.max(1,Math.round(n))+" min":Math.floor(n/60)+" h "+String(Math.round(n%60)).padStart(2,"0"),Yy=(n,t)=>Fs(n,t,90,e=>e.k!=1&&e.k!=5)||Fs(n,t,900);function a1(n){let t=qr[n.pace][1]/3.6,e=[],i=n.stops.map(u=>Yy(u[0],u[1])),s=n.stops.map((u,d)=>d);n.loop&&s.length>1&&s.push(0);let r=n.start,o=0,a=0,l=0,c=0,h=!1,f=[r];for(let u=1;u<s.length;u++){let d=vc(i[s[u-1]],i[s[u]]);if(!d){h=!0,e.push(null),f.push(r);continue}let p=0,v=0;for(let m of d)m.k==1?v+=m.sec/60:p+=m.len;let x=p/t/60;r+=(n.stops[s[u-1]][3]||0)*(u>1,1),c+=n.stops[s[u-1]][3]||0,r+=x+v,o+=p,a+=x,l+=v,e.push({parts:d,d:p,m:x+v,dirs:Z5(Pm(d)),pts:yc(d)}),f.push(r)}return s.length&&!n.loop&&(c+=n.stops[s[s.length-1]][3]||0,r+=n.stops[s[s.length-1]][3]||0),{w:n,legs:e,sum:{dist:o,walk:a,ferry:l,stay:c,end:r,arr:f,seq:s,bad:h}}}var rt=null,dn=null,Tc=[],cr=1,Ee="home",hr="stop",Mc=!1,wc=!1,Oo=!1,jm=!1,K5={w:{stops:[],pace:1,name:""},legs:[],sum:null},Xr=()=>Yt&&Yt.live?Yt.v:dn||K5,Ac=()=>q.P.fly&&q.P.y-q.terr(q.P.x,q.P.z)>6,Sc=n=>n.k=="pt"||n.x!=null?[n.x,n.z,n.n]:[q.P.x,q.P.z,Ac()?"The ground below you":"Where you are"],zo=()=>rt.name||"To "+rt.go[rt.go.length-1][2],cd=n=>+(+n).toFixed(1);function Di(){if(!rt||!rt.go.length){dn=null,Cc(),ur();return}if(rt.saved&&rt.from.k!="pt"){let t=Sc(rt.from);rt.from={k:"pt",x:cd(t[0]),z:cd(t[1]),n:pd(t[0],t[1])}}let n=Sc(rt.from);dn=a1({name:zo(),pace:rt.pace,start:rt.start??q.X.nowMin(),loop:rt.loop,free:rt.from.k!="pt",stops:[[n[0],n[1],n[2],0],...rt.go]}),rt.saved&&Object.assign(rt.saved,J5()),Cc(),ur()}var J5=()=>({name:zo(),pace:rt.pace,start:rt.start,loop:rt.loop,stops:[[rt.from.x,rt.from.z,rt.from.n,0],...rt.go.map(n=>[...n])]}),j5=(n,t)=>q.inside(n,t)?Fs(n,t,250)?!0:(q.toast("No footpath near there"),!1):(q.toast("That is outside this map"),!1);function zs(n,t,e){if(j5(n,t)){if(e=e||pd(n,t),n=cd(n),t=cd(t),Ee=="pick")if(hr=="from")rt.from={k:"pt",x:n,z:t,n:e};else{if(rt.go.length>=39){q.toast("That is the most stops one walk can hold");return}rt.go.push([n,t,e,0])}else{rt={from:rt&&rt.go.length==1&&!rt.saved?rt.from:{k:"here"},go:[[n,t,e,0]],pace:cr,start:null,loop:!1,name:null,saved:null};let s=o=>Math.round(o.x/8)+","+Math.round(o.z/8),r={x:n,z:t,n:e};Tc=[{t:r},...Tc.filter(o=>s(o.t)!=s(r))].slice(0,8)}Un("route")}}var l1=(n,t,e)=>{if(Yt&&Yt.live){q.toast("End the walk first");return}Ee="home",zs(n,t,e)};function $y(n){let[t,...e]=n.stops;if(!e.length){Ee="home",zs(t[0],t[1],t[2]);return}rt={from:{k:"pt",x:t[0],z:t[1],n:t[2]},go:e.map(i=>[...i]),pace:n.pace,start:n.start,loop:n.loop,name:n.name,saved:n},Un("route")}function Zy(){q.toast("Finding you"),q.X.fix().then(n=>{rt&&(rt.from={k:"gps",x:n.x,z:n.z,n:"Your real location"},Un("route"))}).catch(n=>q.toast(n.far?`You are ${n.far} from Centraal, outside this map`:n.message))}var dd=(n,t,e)=>q.lms.find(i=>i.n==e&&Math.hypot(i.x-n,i.z-t)<3)||_i.find(i=>i.n==e&&Math.hypot(i.x-n,i.z-t)<3)||{x:n,z:t,n:e,spot:1};function c1(){if(rt){if(rt.go.length>1){if(rt.saved){let n=rt.saved;bi=bi.filter(t=>t!=n),rt.saved=null,q.toast(`${zo()} is no longer saved`)}else{let n={};bi.unshift(n),rt.saved=n,Di(),q.toast(`${zo()} is saved with your walks`)}ur()}else{let n=rt.go[0];Ca(dd(n[0],n[1],n[2]))}Ce()}}var Yr=n=>n<26?String.fromCharCode(65+n):String(n+1);function pd(n,t){let e=null,i=22;for(let s of q.lms){let r=Math.hypot(s.x-n,s.z-t);r<Math.max(i,38)&&(!e||r<i)&&(e=s.n,i=Math.min(r,22))}for(let s of Rc(n,t,18)){let r=Math.hypot(s.x-n,s.z-t);fn[Ja[s.c][0]]&&r<i&&(i=r,e=s.n)}return e||xc(n,t)||"Point on the map"}function Ky(){let n=dn.w.stops.map(h=>Yy(h[0],h[1]));if(n.length<4||n.some(h=>!h))return;let t=Rm(n),e=n.length,i=h=>{let f=0;for(let u=1;u<e;u++)f+=t[h[u-1]][h[u]];return f+(rt.loop?t[h[e-1]][h[0]]:0)},s=[0],r=new Set([...Array(e).keys()].slice(1));for(;r.size;){let h=s[s.length-1],f=-1;for(let u of r)(f<0||t[h][u]<t[h][f])&&(f=u);s.push(f),r.delete(f)}let o=i(s),a=!0,l=[...Array(e).keys()];for(i(l)<=o&&(s=l,o=i(l));a;){a=!1;for(let h=1;h<e;h++)for(let f=h;f<e;f++)for(let u of[0,1]){let d;if(u==0)d=s.slice(0,h).concat(s.slice(h,f+1).reverse(),s.slice(f+1));else{d=s.slice();let[v]=d.splice(h,1);d.splice(f,0,v)}let p=i(d);p<o-.5&&(s=d,o=p,a=!0)}}let c=dn.sum.dist;rt.go=s.slice(1).map(h=>rt.go[h-1]),Di(),Ce(),Lc(),q.toast(c-dn.sum.dist>20?`Reordered. ${$i(c-dn.sum.dist)} shorter`:"Already in the shortest order")}var fr="",Ec=()=>cn("#find");function Un(n){Ee=n,Kn=-1,Mc=wc=!1,n!="route"&&(Bo=-1),Jy(),n=="route"&&Di(),n=="home"&&rt&&(rt=null,Di()),n=="set"&&q.X.check().then(()=>{Ee=="set"&&Ce()}),cn("#list").scrollTop=0,Ce(),n=="route"&&Lc()}function Jy(){fr=Ec().value="",Oo=!1,Ec().blur()}function Go(){return Oo||fr?(Jy(),Ce(),!0):Ee=="pick"?(Un("route"),!0):Ee=="route"||Ee=="set"?(Un(Ee=="set"&&rt?"route":"home"),!0):!1}var md=()=>Ee=="set"?Go():Ee!="live"&&Un("set"),h1=()=>{Ee=="route"&&c1()};function u1(){jm=!!(Yt&&Yt.live),Oo=!1,fr=Ec().value="",Ee=jm?"live":rt?"route":"home",Kn=-1,Ee=="route"&&Di(),Ce(),rt&&!jm&&Lc()}function gd(n,t,e){if(Ee=="live"||Ee=="set")return;if(Ee=="route"&&rt.go.length>1){q.toast("Press Add another stop, then tap the map");return}let i=null,s=e,r=(o,a,l=1)=>{let c=Math.hypot(o.x-n,o.z-t)*l;c<s&&(s=c,i={x:o.x,z:o.z,n:a})};for(let o of Ea())r(o,o.n,.7);for(let o of q.lms)r(o,o.n,.8);if(!i&&q.mapC.s>1)for(let o of Rc(n,t,Math.min(e,60)))fn[Ja[o.c][0]]&&r(o,o.n);i?zs(i.x,i.z,i.n):zs(n,t)}var Re=(n,t,e,i,s)=>{let r=Jt("button","row "+(s||""));return r.appendChild(Jt("span","a",t)),e&&r.appendChild(Jt("span","b",e)),r.onclick=i,n.appendChild(r),r},lr=(n,t,e,i)=>{let s=Jt("button","nv "+(i||""),t);return s.onclick=e,n.appendChild(s),s},jy='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.9 6.1 6.7.9-4.9 4.6 1.2 6.6L12 17.5l-5.9 3.2 1.2-6.6L2.4 9.5l6.7-.9z"/></svg>',zy=n=>$i(Math.hypot(n.x-q.P.x,n.z-q.P.z));function Qy(){let n=Bs(fr.trim()),t=[];if(!n)return[];let e=n.match(/^(.*\D)\s*(\d+)\s*[a-z]?$/);if(e){let l=e[1].trim();for(let c in Ni.hn){let h=Bs(c);if(!h.startsWith(l))continue;let f=Ni.hn[c],u=null;for(let d=0;d<f.length;d+=3)(u==null||Math.abs(f[d]-e[2])<Math.abs(f[u]-e[2]))&&(u=d);u!=null&&t.push([c+" "+f[u],f[u]==e[2]?"Address":"Nearest number",f[u+1]/10,f[u+2]/10,h.length])}if(t.sort((c,h)=>c[4]-h[4]),t.length)return t.slice(0,12)}let i=n.replace(/[^a-z0-9]/g,""),s=n.split(/[^a-z0-9]+/).filter(Boolean),r=l=>{l=Bs(l);let c=l.indexOf(n);if(c<0){let h=l.replace(/[^a-z0-9]/g,"");return i.length>2&&h.includes(i)||s.length>1&&s.every(f=>h.includes(f))?3.5+l.length/200:-1}return(c==0?0:l[c-1]==" "?1:3)+l.length/200},o=[];for(let l of Ea()){let c=r(l.n);c>=0&&o.push([c-.9,l.n,"Favourite",l.x,l.z])}for(let l of q.lms){let c=r(l.n);c>=0&&o.push([c-.6,l.n,"Landmark",l.x,l.z])}q.H.names.forEach((l,c)=>{let h=r(l);if(h>=0){let f=q.H.lab.filter(d=>d[0]==c),u=f[f.length>>1];u&&o.push([h-.3,l,"Street or water",u[1],u[2]])}});for(let l of _i){let c=r(l.n);c>=0&&!q.lms.some(h=>Math.hypot(h.x-l.x,h.z-l.z)<40&&Bs(h.n).includes(Bs(l.n)))&&o.push([c,l.n,l.k+(l.l&&l.l.length?" "+l.l.join(", "):""),l.x,l.z])}if(o.length<4)for(let l of _i)Bs(l.k).includes(n)&&o.push([2+Math.hypot(l.x-q.P.x,l.z-q.P.z)/1e4,l.n,l.k,l.x,l.z]);let a=new Set;return o.sort((l,c)=>l[0]-c[0]).filter(l=>{let c=l[1]+(l[2]=="Favourite"?"Landmark":l[2])+Math.round(l[3]/60)+Math.round(l[4]/60);return a.has(c)?!1:(a.add(c),!0)}).slice(0,50).map(l=>l.slice(1))}function Q5(n){let t=Qy();for(let[e,i,s,r]of t)Re(n,e,$i(Math.hypot(s-q.P.x,r-q.P.z)),()=>zs(s,r,e),"two").firstChild.appendChild(Jt("small","",i));t.length||n.appendChild(Jt("p","note","Nothing by that name on this map. Try fewer letters or its street address, or tap the spot on the map."))}function Gy(n,t){let e=Ea();t&&hr=="from"&&(Re(n,Ac()?"The ground below me":"Where I am in the app","",()=>{rt.from={k:"here"},Un("route")},"act"),Re(n,"My real location","GPS",Zy,"act"));let i=Jt("div","hd");if(i.appendChild(Jt("h2","","Favourites")),!t&&e.length&&i.appendChild(Jt("span","","Show label")),n.appendChild(i),e.length||n.appendChild(Jt("p","note","Search for a place or tap the map, then press Save to keep it here.")),e.forEach((r,o)=>{let a=Jt("div","fv"),l=Re(a,r.n,"",()=>zs(r.x,r.z,r.n),"two");if(l.insertAdjacentHTML("afterbegin",'<i class="st">'+jy+"</i>"),l.querySelector(".a").appendChild(Jt("small","",zy(r))),!t){let c=Jt("button","sw"+(r.off?"":" on"));c.appendChild(Jt("i")),c.setAttribute("role","switch"),c.setAttribute("aria-checked",!r.off),c.setAttribute("aria-label",`Show the ${r.n} label in the city`);let h=()=>{I0(o),Ce()};c.onclick=h,l._adj=h,a.appendChild(c)}n.appendChild(a)}),!t&&bi.length){n.appendChild(Jt("h2","","Walks"));for(let r of bi)Re(n,r.name,r.stops.length+(r.stops.length==1?" stop":" stops"),()=>$y(r))}let s=Tc.filter(r=>!Eo({...r.t,spot:1})).slice(0,5);if(s.length){n.appendChild(Jt("h2","","Recent"));for(let{t:r}of s)Re(n,r.n,zy(r),()=>zs(r.x,r.z,r.n))}t||Re(n,Ac()?"Save the ground below me":"Save where I am standing","",()=>{let r=pd(q.P.x,q.P.z);Ca({...dd(q.P.x,q.P.z,r)}),Ce()},"lk")}var Bo=-1;function tA(n){let t=rt.go,e=dn.sum,i=t.length==1,s=i?dd(...t[0]):null,r=i?Eo(s):!!rt.saved,o=Jt("div","rh"),a=Jt("div");if(a.appendChild(Jt("h2","big",i?t[0][2]:zo())),!e.bad){let u=Jt("div","tm",`${ko(e.walk+e.ferry)}${e.ferry?"":" walk"}, ${$i(e.dist)}`);a.appendChild(u),e.ferry&&a.appendChild(Jt("small","",`With ${ko(e.ferry)} on a ferry`))}o.appendChild(a);let l=lr(o,"",c1,"sv"+(r?" on":""));if(l.innerHTML=jy+(r?"Saved":i?"Save":"Save walk"),l.setAttribute("aria-pressed",r),n.appendChild(o),i){if(s.k||s.yr){let v=s.h?s.h.replace(/;\s*/g,"; "):"";n.appendChild(Jt("p","note tight",[s.k&&s.k+(s.l&&s.l.length?", line "+s.l.join(", "):""),s.yr&&"Landmark, "+s.yr,v].filter(Boolean).join(". ")))}let u=rt.from.k,d=Jt("div","sg");[["here",Ac()?"Below me":"In the app"],["gps","GPS"],["pt","Choose"]].forEach(([v,x])=>{lr(d,x,()=>{v=="here"?(rt.from={k:"here"},Un("route")):v=="gps"?Zy():(hr="from",Un("pick"))},u==v?"on":"").setAttribute("aria-pressed",u==v)}),n.appendChild(Jt("div","lb","Start from")),n.appendChild(d);let p=xc(Sc(rt.from)[0],Sc(rt.from)[1]);n.appendChild(Jt("p","note tight",u=="pt"?rt.from.n:u=="gps"?`Where you really are${p?", "+p:""}`:(Ac()?"The ground below you":"Where you are standing in the app")+(p?", "+p:"")))}else{let u=e.seq,d=Jt("div","stops"),p=(x,m,b,A,S,T)=>{let _=Re(d,m,"",A,"stop two");_.prepend(Jt("i","",Yr(x))),b&&_.querySelector(".a").appendChild(Jt("small","",b));let g=Jt("button","ic");return g.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${T}"/></svg>`,g.setAttribute("aria-label",S),[_,g]},v=Jt("div","sl");{let[x,m]=p(0,rt.from.k=="pt"?rt.from.n:Sc(rt.from)[2],rt.from.k=="pt"?"Start":rt.from.k=="gps"?"GPS":"Start, in the app",()=>{hr="from",Un("pick")},"Change the start","M4 20h4L19 9l-4-4L4 16z");m.onclick=()=>{hr="from",Un("pick")},v.append(x,m),d.appendChild(v)}t.forEach((x,m)=>{let b=dn.legs[m],A=Jt("div","sl"),[S,T]=p(m+1,x[2],b?`${ko(b.m)}, ${$i(b.d)}, there at ${Wr(e.arr[m+1])}${x[3]?", stay "+x[3]+" min":""}`:"No way to walk there",()=>{if(q.padOn()){q.focus(x[0],x[1],x[2]);return}Bo=Bo==m?-1:m,Ce(),q.focus(x[0],x[1],x[2])},`Take out ${x[2]}`,"M5 5l14 14M19 5L5 19");if(S.dataset.i=m,S._adj=_=>Qm(m,_*5),T.onclick=()=>n_(m),A.append(S,T),d.appendChild(A),Bo==m){let _=Jt("div","tools"),g=(y,M,w)=>{let E=Jt("button","",y);E.disabled=!!w,E.onclick=M,_.appendChild(E)};g("Earlier",()=>s1(m,-1),m==0),g("Later",()=>s1(m,1),m==t.length-1),g("Stay \u22125 min",()=>Qm(m,-5),!x[3]),g("Stay +5 min",()=>Qm(m,5)),d.appendChild(_)}}),rt.loop&&dn.legs[t.length]&&d.appendChild(Jt("p","note tight",`Then back to the start: ${ko(dn.legs[t.length].m)}, there at ${Wr(e.end)}`)),n.appendChild(d)}e.bad&&n.appendChild(Jt("p","bad","There is no way to walk this on the map.")),i||lr(n,"Add another stop",()=>{hr="stop",Un("pick")},"lk");let c=Jt("div","go2"),h=lr(c,"Preview",()=>c_()),f=lr(c,"Walk it",l_,"main");if(h.disabled=f.disabled=!!e.bad,n.appendChild(c),i){let u=Jt("div","lks");lr(u,"Add a stop",()=>{hr="stop",Un("pick")},"lk"),lr(u,"Jump straight there",()=>{let d=rt.go[0];q.goto(d[0],d[1],d[2])},"lk"),n.appendChild(u)}e.bad||Re(n,"Directions",wc?"Hide":"Show",()=>{wc=!wc,Ce()},"ln"),wc&&!e.bad&&t_(n,dn),Re(n,"More",Mc?"Hide":"Show",()=>{Mc=!Mc,Ce()},"ln"),Mc&&eA(n,i)}var t_=(n,t)=>t.legs.forEach((e,i)=>{if(e){t.legs.length>1&&n.appendChild(Jt("h4","",`${Yr(t.sum.seq[i])} to ${Yr(t.sum.seq[i+1])}, ${$i(e.d)}, ${ko(e.m)}`));for(let s of e.dirs)Re(n,s.t,s.ferry?"":$i(s.len),()=>q.focus(s.x,s.z,""),"dir")}});function eA(n,t){let e=Re(n,"Walking pace",`${qr[rt.pace][0]}, ${qr[rt.pace][1]} km/h`,()=>i(1)),i=r=>{rt.pace=(rt.pace+r+4)%4,cr=rt.pace,Di(),Ce()};if(e._adj=i,!t){e=Re(n,"Set off",rt.start==null?"Now":Wr(rt.start),()=>r(30));let r=o=>{let a=rt.start??Math.floor(q.X.nowMin()/30)*30;rt.start=(a+o+1440)%1440,Di(),Ce()};e._adj=o=>r(o*15),rt.start!=null&&Re(n,"Set off now instead","",()=>{rt.start=null,Di(),Ce()}),Re(n,"Finish back at the start",rt.loop?"Yes":"No",()=>{rt.loop=!rt.loop,Di(),Ce()},rt.loop?"yes":""),rt.go.length>2&&Re(n,"Find the shortest order","",Ky)}let s=t?hf(dd(...rt.go[0])):-1;(t?s>=0:rt.saved)&&Re(n,"Rename","",()=>{let r=(prompt("Name",t?Ea()[s].n:zo())||"").trim().slice(0,60);r&&(t?(L0(s,r),rt.go[0][2]=r):rt.name=r,Di(),Ce())}),rt.saved&&Re(n,"Remove this walk","",()=>{let r=rt.saved;bi=bi.filter(o=>o!=r),q.toast(`${zo()} is no longer saved`),rt.saved=null,ur(),Un("home")},"warn"),Re(n,"Send to another device","Link or code",()=>q.X.send({...dn.w,stops:dn.w.stops.map((r,o)=>o?r:[r[0],r[1],rt.from.k=="pt"?r[2]:pd(r[0],r[1]),0])})),dn.sum.bad||(Re(n,"Save for phone maps","GPX file",rA),Re(n,"Save the directions","Text file",oA))}function nA(n){n.appendChild(Jt("h2","","The city"));{let t=Re(n,"Time of day",q.X.clock(),()=>{q.X.time(1),Ce()});t._adj=e=>{q.X.time(e*.5),Ce()}}Re(n,"Weather",["Clear","Cloudy","Rain"][q.ST.wx|0],()=>{q.ST.wx=((q.ST.wx|0)+1)%3,q.X.weather(q.ST.wx),q.saveSt(),Ce()}),Re(n,"City life",q.ST.life?"On":"Off",()=>{q.ST.life=!q.ST.life,q.X.life(q.ST.life),q.saveSt(),Ce()},q.ST.life?"yes":""),Re(n,"King\u2019s Day",q.ST.kd?"On":"Off",()=>{q.ST.kd=q.ST.kd?0:1,q.ST.kd&&!q.ST.life&&(q.ST.life=!0,q.X.life(!0)),q.X.fest(q.ST.kd),q.saveSt(),Ce()},q.ST.kd?"yes":""),Re(n,"Sound",q.ST.snd?"On":"Off",()=>{q.ST.snd=!!q.X.sound(!q.ST.snd),q.saveSt(),Ce()},q.ST.snd?"yes":""),n.appendChild(Jt("h2","","Names in the city")),Re(n,"Places on corners",fn.corner?"First":"Off",()=>{fn.corner=fn.corner?0:1,ur(),Ce()},fn.corner?"yes":"");for(let[t,e]of Ja)Re(n,e,fn[t]?"On":"Off",()=>{fn[t]=fn[t]?0:1,ur(),Ce()},fn[t]?"yes":"");n.appendChild(Jt("p","note","Names appear beside you as you walk, and on the map when you zoom in. Opening hours come from OpenStreetMap volunteers, so check before a special trip.")),n.appendChild(Jt("h2","","This app"));{let t=Re(n,"Walking pace",`${qr[cr][0]}, ${qr[cr][1]} km/h`,()=>e(1)),e=i=>{cr=(cr+i+4)%4,rt&&!rt.saved&&(rt.pace=cr),ur(),Ce()};t._adj=e}{let t=q.X.db,e=q.X.ready();Re(n,"Use without internet",t.busy?`Saving, ${Math.round(t.have)} of ${Math.round(t.mb)} MB`:t.err?t.err:e?"Ready":t.none?"Not available in this browser":`Save ${Math.max(1,Math.round(t.mb-t.have))} MB`,()=>{if(!t.none){if(e){q.toast("The whole city is saved on this device");return}q.X.saveAll(()=>{Ee=="set"&&Ce()}),Ce()}},e?"yes":"")}q.X.phone&&Re(n,"Swipe the screen to look",q.X.swipe()?"On":"Off",()=>{q.X.swipe(!q.X.swipe()),Ce()},q.X.swipe()?"yes":""),Re(n,"Look up and down",q.ST.inv?"Inverted":"Normal",()=>{q.ST.inv=!q.ST.inv,q.saveSt(),Ce()}),Re(n,"Graphics",q.QL().n,()=>{q.setQ((q.ST.q+1)%3),Ce()}),Re(n,"Bring in a walk","Link or GPX file",()=>q.X.bring()),Re(n,"Speed report","",()=>q.X.report()),n.appendChild(Jt("p","note","Buildings \xA9 3DBAG by tudelft3d and 3DGI (CC BY 4.0). Ground: BGT, PDOK/Kadaster. Trees and some house fronts: City of Amsterdam (CC BY 4.0). Paths and places \xA9 OpenStreetMap contributors (ODbL)."))}function iA(n){n.appendChild(Jt("h2","big",Yt.v.w.name));let t=Jt("div","go2");lr(t,"End the walk",()=>{q.closeMenu(),ed("end")}),lr(t,"Carry on",()=>q.closeMenu(),"main"),n.appendChild(t),t_(n,Yt.v)}function Ce(){let n=cn("#list"),t=n.scrollTop,e=document.body.classList,i=(Ee=="home"||Ee=="pick")&&(Oo||!!fr);n.innerHTML="",Ee=="route"&&!dn&&(Ee="home");for(let s of["home","route","pick","set","live"])e.toggle("s-"+s,Ee==s);e.toggle("srch",i),e.toggle("bk",i||Ee!="home"&&Ee!="live"),Ec().placeholder=Ee!="pick"?"Where to?":hr=="from"?"Start from\u2026":"Where next?",cn("#ttl").textContent=Ee=="route"?rt.go.length>1?"Your walk":rt.go[0][2]:Ee=="set"?"Settings":"Following a walk",i&&fr.trim()?Q5(n):Ee=="home"?Gy(n):Ee=="pick"?Gy(n,!0):Ee=="route"?tA(n):Ee=="set"?nA(n):iA(n),n.scrollTop=t,f1(),e_()}function e_(){let n=cn("#menu");innerHeight>innerWidth&&q.X.phone?n.style.setProperty("--sh",cn("#side").offsetHeight+"px"):n.style.removeProperty("--sh")}var Qm=(n,t)=>{let e=rt.go[n];e[3]=$r((e[3]||0)+t,0,240),Di(),Ce()},s1=(n,t)=>{let e=rt.go,i=n+t;i<0||i>=e.length||([e[n],e[i]]=[e[i],e[n]],Bo==n&&(Bo=i),Kn>=0&&(Kn+=t),Di(),Ce())},n_=n=>{if(rt.go.splice(n,1),Bo=-1,!rt.go.length){Un("home");return}Di(),Ce(),Lc()};function sA(){let n=Ec();n.oninput=()=>{fr=n.value,Oo=!0,Kn=-1,cn("#list").scrollTop=0,Ce()},n.onfocus=()=>{Oo||(Oo=!0,Ce())},cn("#mback").onclick=()=>Go(),cn("#mset").onclick=()=>md(),addEventListener("resize",()=>{q.isMenu()&&e_()});for(let t of document.querySelectorAll("#lvf button[data-k]"))t.onclick=()=>t.dataset.k=="map"?q.openMenu():t.dataset.k=="ar"?ad():ed(t.dataset.k)}var Ic=()=>[...document.querySelectorAll("#list .row,#list .nv")].filter(n=>!n.disabled);function f1(){let n=Ic();Kn>=n.length&&(Kn=n.length-1),n.forEach((t,e)=>t.classList.toggle("sel",e==Kn))}function xd(n){let t=Ic();if(!t.length)return;Kn=$r(Kn+n,0,t.length-1),f1(),t[Kn].scrollIntoView({block:"nearest"});let e=t[Kn];if(e.dataset.i!=null){let i=rt.go[e.dataset.i];q.focus(i[0],i[1],i[2],1)}}function vd(n){let t=Ic()[Kn];return t&&t._adj?(t._adj(n),!0):!1}function d1(){let n=Ic()[Kn];return n?(n.click(),!0):!1}function p1(){Kn>=0&&(Kn=-1,f1())}var i_=()=>{let n=Ic()[Kn];return n&&n.dataset.i!=null?+n.dataset.i:-1},yd=n=>{let t=i_();return t<0?!1:(s1(t,n),!0)},m1=()=>{let n=i_();return n<0?!1:(n_(n),!0)};function Lc(){let n=Xr().w.stops;for(let h of Xr().legs)h&&(n=n.concat(h.pts));if(!n.length)return;let t=1e9,e=-1e9,i=1e9,s=-1e9;for(let h of n)t=Math.min(t,h[0]),e=Math.max(e,h[0]),i=Math.min(i,h[1]),s=Math.max(s,h[1]);q.stopGlide();let r=cn("#map").clientWidth,o=cn("#map").clientHeight,a=innerHeight>innerWidth&&q.X.phone?112:0,l=a?78:20,c=$r(Math.min(r*.78/(e-t+40),(o-a-l)*.84/(s-i+40))/.6,.25,5);q.mapC.s=c,q.mapC.x=(t+e)/2,q.mapC.z=(i+s)/2-(a-l)/2/(c*.6)}function s_(n,t,e){let i=Jt("a");i.href=URL.createObjectURL(new Blob([e],{type:t})),i.download=n,document.body.appendChild(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(i.href),9e3),q.toast(`Saved ${n} to your Downloads folder`)}var r_=()=>dn.w.name.replace(/[^\p{L}\d ._-]/gu,"").trim()||"Walk",t1=n=>n.replace(/[<>&"]/g,t=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;"})[t]);function o_(){let{w:n,legs:t,sum:e}=dn,i=(r,o)=>{let[a,l]=fd(r,o);return`lat="${a.toFixed(6)}" lon="${l.toFixed(6)}"`},s=`<?xml version="1.0" encoding="UTF-8"?>
<gpx version="1.1" creator="Amsterdam walk planner" xmlns="http://www.topografix.com/GPX/1/1">
<metadata><name>${t1(n.name)}</name><desc>${$i(e.dist)}, ${ko(e.end-n.start)}. Map data (c) OpenStreetMap contributors</desc></metadata>
`;n.stops.forEach((r,o)=>{s+=`<wpt ${i(r[0],r[1])}><name>${Yr(o)} ${t1(r[2])}</name>${r[3]?`<desc>Stay ${r[3]} min</desc>`:""}</wpt>
`}),s+=`<trk><name>${t1(n.name)}</name>
`;for(let r of t)s+=`<trkseg>
`+r.pts.map(o=>`<trkpt ${i(o[0],o[1])}/>`).join(`
`)+`
</trkseg>
`;return s+`</trk>
</gpx>
`}function a_(){let{w:n,legs:t,sum:e}=dn,i=`${n.name}\r
${$i(e.dist)}, ${ko(e.end-n.start)} in all, ${Wr(n.start)} to ${Wr(e.end)} at ${qr[n.pace][1]} km/h\r
`;return t.forEach((s,r)=>{let o=n.stops[e.seq[r]],a=n.stops[e.seq[r+1]];i+=`\r
${Yr(e.seq[r])}  ${o[2]}${r==0?"":", arrive "+Wr(e.arr[r])}${o[3]?`, stay ${o[3]} min`:""}\r
`;for(let l of s.dirs)i+=`   ${l.t}${l.ferry?"":", "+$i(l.len)}\r
`;r==t.length-1&&(i+=`\r
${Yr(e.seq[r+1])}  ${a[2]}, arrive ${Wr(e.arr[r+1])}\r
`)}),i+`\r
Map data (c) OpenStreetMap contributors\r
`}var rA=()=>s_(r_()+".gpx","application/gpx+xml",o_()),oA=()=>s_(r_()+" directions.txt","text/plain",a_()),Vy=["#ff8a5c","#ffd166","#c792ea","#7bdff2","#a5e887","#9fb4ff","#ff6fae"];function g1(n,t,e,i,s,r){let o=(l,c,h=20)=>l>-h&&c>-h&&l<s+h&&c<r+h;if(fn.tram){n.strokeStyle="#ffffff55",n.lineWidth=$r(i*1.1,1,2.5),n.beginPath();for(let l of Ni.trams)if(o(t(l[0]/10),e(l[1]/10),500)){n.moveTo(t(l[0]/10),e(l[1]/10));for(let c=2;c<l.length;c+=2)n.lineTo(t(l[c]/10),e(l[c+1]/10))}n.stroke()}if(i>1){n.font='500 12px "Segoe UI",system-ui',n.textAlign="center";let l=[];for(let c of q.H.lab){let h=t(c[1]),f=e(c[2]);if(!o(h,f))continue;let u=q.H.names[c[0]],d=u.length*6.4;l.some(p=>Math.abs(p[0]-h)<(p[2]+d)/2+8&&Math.abs(p[1]-f)<16||p[3]==u&&Math.hypot(p[0]-h,p[1]-f)<260)||(l.push([h,f,d,u]),n.lineWidth=3,n.strokeStyle="#15181cb0",n.strokeText(u,h,f),n.fillStyle=c[3]?"#bfe0ff":"#e9e4da",n.fillText(u,h,f))}}let a=Xr().legs;if(a.length){for(let[l,c]of[["#15181c",9],["#ff9d1f",5]]){n.strokeStyle=l,n.lineWidth=c,n.lineJoin=n.lineCap="round";for(let h of a)if(h)for(let f of h.parts)n.setLineDash(f.k==1&&c==5?[4,9]:[]),n.beginPath(),f.pts.forEach((u,d)=>d?n.lineTo(t(u[0]),e(u[1])):n.moveTo(t(u[0]),e(u[1]))),n.stroke()}n.setLineDash([])}if(i>.55){let l=[],c=Math.hypot(s,r);for(let h of _i){if(!fn[Ja[h.c][0]]||h.c==5&&i<1.2||i<1.1&&h.c!=6&&h.c!=3)continue;let f=t(h.x),u=e(h.z);if(o(f,u)&&(n.fillStyle="#15181c",n.beginPath(),n.arc(f,u,4.6,0,7),n.fill(),n.fillStyle=Vy[h.c],n.beginPath(),n.arc(f,u,3.4,0,7),n.fill(),i>2.1||h.c==6&&i>1.1)){let d=h.n+(h.l&&h.l.length?"  "+h.l.join(" "):""),p=d.length*6.2;if(l.some(v=>Math.abs(v[0]-f)<(v[2]+p)/2+4&&Math.abs(v[1]-u)<14))continue;l.push([f,u,p]),n.font='500 12px "Segoe UI",system-ui',n.textAlign="center",n.lineWidth=3,n.strokeStyle="#15181c",n.strokeText(d,f,u-8),n.fillStyle=Vy[h.c],n.fillText(d,f,u-8)}}}}function x1(n,t,e,i){if(F0(n,t,e,n.canvas.width,n.canvas.height),Yt&&Yt.live&&Yt.raw){let s=Yt.raw,r=t(s.x),o=e(s.z);n.fillStyle="#3d8bff33",n.beginPath(),n.arc(r,o,Math.max(9,s.r*(i||1)),0,7),n.fill(),n.fillStyle="#3d8bff",n.strokeStyle="#fff",n.lineWidth=3,n.beginPath(),n.arc(r,o,7,0,7),n.fill(),n.stroke()}Xr().w.stops.forEach((s,r)=>{let o=t(s[0]),a=e(s[1]);n.fillStyle="#fff",n.strokeStyle="#15181c",n.lineWidth=2,n.beginPath(),n.arc(o,a,12,0,7),n.fill(),n.stroke(),n.fillStyle="#15181c",n.font='700 13px "Segoe UI",system-ui',n.textAlign="center",n.fillText(Yr(r),o,a+4.5)})}var Vr,Fo=[],Za=[],r1=[],Ka=[];function Cc(){Vr&&(q.scene.remove(Vr),Vr.geometry.dispose(),Vr.material.dispose(),Vr=null),r1.forEach(n=>n.e.remove()),r1=Xr().w.stops.map((n,t)=>{let e=Jt("div","pin");return e.appendChild(Jt("b","",Yr(t))),e.appendChild(Jt("span","",n[2])),cn("#tags").appendChild(e),{e,x:n[0],z:n[1],y:q.terr(n[0],n[1])+4.6}}),Vr=_y(q,Xr().legs),Vr&&q.scene.add(Vr)}function aA(){let n="varying vec3 vW;varying vec3 vC;",t="attribute vec3 color;"+n+"void main(){vW=position;vC=color;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",e=n+"void main(){clipit(vW);vec3 n=normalize(cross(dFdx(vW),dFdy(vW)));vec3 V=normalize(uEye-vW);if(dot(n,V)<0.)n=-n;vec2 L=lightAt(vW);vec3 a=vC;if(vC.r<.2){vec2 b=n.y>.5||n.y<-.5?vW.xz:vec2(dot(vW.xz,vec2(-n.z,n.x)),vW.y);a=vec3(.30,.22,.17)*(.8+.4*h1(floor(b/vec2(.22,.07))));}vec3 c=shade(a,n,vW,max(L.r,.35),L.g)+(vC.r<.2?a*vec3(1.,.72,.42)*.42:vec3(0.));gl_FragColor=vec4(tone(fogit(c,vW)),1.);}",i=(s,r,o,a)=>{let l=new we;l.setAttribute("position",new Ot(s,3)),l.setAttribute("color",new Ot(r,3)),l.setIndex(o);let c=new ke(l,q.mat(t,e,{},a));return c.frustumCulled=!1,c.renderOrder=3,q.scene.add(c),c};{let s=[],r=[],o=[];for(let a of Ni.trams){let l=[];for(let c=0;c<a.length;c+=2){let h=[a[c]/10,a[c+1]/10],f=l[l.length-1];if(f){let u=Math.ceil(Math.hypot(h[0]-f[0],h[1]-f[1])/8);for(let d=1;d<=u;d++)l.push([f[0]+(h[0]-f[0])*d/u,f[1]+(h[1]-f[1])*d/u])}else l.push(h)}for(let c of[-.72,.72]){let h=s.length/3;l.forEach((f,u)=>{let d=l[Math.max(0,u-1)],p=l[Math.min(l.length-1,u+1)],v=p[0]-d[0],x=p[1]-d[1],m=Math.hypot(v,x)||1,b=-x/m,A=v/m;for(let S of[-.03,.03]){let T=f[0]+b*(c+S),_=f[1]+A*(c+S);s.push(T,q.terr(T,_)+.075,_),r.push(.3,.3,.31)}if(u){let S=h+u*2;o.push(S-2,S-1,S,S-1,S+1,S)}})}}q.ST.rails=i(s,r,o,{polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2})}{let s=[],r=[],o=[],a=(l,c,h,f,u)=>{let d=s.length/3;s.push(...l,...c,...h,...f);for(let p=0;p<4;p++)r.push(...u);o.push(d,d+1,d+2,d,d+2,d+3)};for(let[l,c]of Ni.pas){let h=[];for(let v=0;v<l.length;v+=2)h.push([l[v]/10,l[v+1]/10]);let f=h.map((v,x)=>{let m=h[Math.max(0,x-1)],b=h[Math.min(h.length-1,x+1)],A=b[0]-m[0],S=b[1]-m[1],T=Math.hypot(A,S)||1,_=c/2-.02;return[[v[0]-S/T*_,v[1]+A/T*_],[v[0]+S/T*_,v[1]-A/T*_],q.terr(v[0],v[1])]}),u=[.1,.1,.1],d=[.33,.27,.23],p=3.26;for(let v=1;v<f.length;v++){let[x,m,b]=f[v-1],[A,S,T]=f[v];a([x[0],b,x[1]],[A[0],T,A[1]],[A[0],T+p,A[1]],[x[0],b+p,x[1]],u),a([m[0],b,m[1]],[S[0],T,S[1]],[S[0],T+p,S[1]],[m[0],b+p,m[1]],u),a([x[0],b+p,x[1]],[A[0],T+p,A[1]],[S[0],T+p,S[1]],[m[0],b+p,m[1]],u),a([x[0],b+.03,x[1]],[A[0],T+.03,A[1]],[S[0],T+.03,S[1]],[m[0],b+.03,m[1]],d)}}i(s,r,o)}for(let s=0;s<14;s++){let r=Jt("div","poi");cn("#tags").appendChild(r),Fo.push(r)}for(let s=0;s<16;s++){let r=Jt("div","num");cn("#tags").appendChild(r),Za.push(r)}for(let s in Ni.hn){let r=Ni.hn[s];for(let o=0;o<r.length;o+=3){let a=r[o+1]/10,l=r[o+2]/10,c="n"+(a/50|0)+","+(l/50|0),h=Hr.get(c);h||Hr.set(c,h=[]),h.push([r[o],a,l])}}}function Rc(n,t,e,i=""){let s=[],r=Math.ceil(e/50);for(let o=-r;o<=r;o++)for(let a=-r;a<=r;a++){let l=Hr.get(i+((n/50|0)+o)+","+((t/50|0)+a));l&&s.push(...l)}return s}var $a=new k;function e1(n,t,e,i,s,r){return $a.set(t,e,i).project(q.cam),$a.z>1||Math.abs($a.x)>1||Math.abs($a.y)>.95?null:[($a.x*.5+.5)*s,(-$a.y*.5+.5)*r]}function v1(n){let t=q.P,e=innerWidth,i=innerHeight,s=q.X.phone&&i>e?64:42,r=u=>{u._o&&(u.style.opacity=0,u._o=0)},o=(u,d,p=1)=>{u.style.transform=`translate(-50%,-100%) translate(${d[0]|0}px,${d[1]|0}px)`,u._o!=p&&(u.style.opacity=p,u._o=p)};for(let u of r1){let d=Math.hypot(u.x-t.x,u.z-t.z),p=!n&&d<(t.fly?2500:600)&&e1(u.e,u.x,u.y,u.z,e,i);p?o(u.e,[p[0],Math.max(p[1],s)]):r(u.e)}if(Ka=[],n||t.y-q.terr(t.x,t.z)>45){Fo.forEach(r),Za.forEach(r);return}let a=[],l=Rc(t.x,t.z,90);for(let u of qy)Math.hypot(u.fx-t.x,u.fz-t.z)>=50&&!l.includes(u)&&l.push(u);for(let u of l){let d=fn.corner&&u.cr;if(!d&&!u.by&&!fn[Ja[u.c][0]]||P0(u))continue;let p=u.by?u.fx:u.x,v=u.by?u.fz:u.z,x=Math.hypot(p-t.x,v-t.z);x>(u.by?190:u.c==6||d?88:42)||x<1.5||a.push([x,u,d?x-$5:x])}a.sort((u,d)=>u[2]-d[2]);let c=nc().map(u=>[u[0],u[1],u[2]+6]);for(let u of q.lms)u.on&&+u.e.style.opacity>0&&c.push([u.sx,u.sy,u.n.length*7+80]);let h=0,f=[];for(let[u,d]of a){if(h>=Fo.length)break;let p=d.by?d.fx:d.x,v=d.by?d.fz:d.z,x=q.terr(p,v)+(d.c==6?3.4:2.9)+(d.by?Math.max(0,u-45)*.03:0),m=e1(0,p,x,v,e,i);if(!m)continue;m[1]=Math.max(m[1],s);let b=d.n.length*7+30,A=()=>c.some(g=>Math.abs(g[0]-m[0])<(g[2]+b)/2&&Math.abs(g[1]-m[1])<24),S=d.by?5:0;for(;A()&&S-- >0&&m[1]-25>=s;)m[1]-=25;if(A())continue;{let[g,y]=q.corner();if(m[0]-b/2<g&&m[1]-26<y)continue}if(d.by&&u>42&&f.some(g=>Math.hypot(g.x-d.x,g.z-d.z)<(u>90?26:14))||!Hy(p,v,u))continue;d.by&&f.push(d),c.push([m[0],m[1],b]);let T=Fo[h++],_=!!(d.cr&&fn.corner&&u<90);(T._p!=d||T._big!=_)&&(T._p=d,T._big=_,T.className="poi k"+d.c+(_?" crn":""),T.textContent=d.n,d.l&&d.l.length&&T.appendChild(Jt("span","",d.l.join("  ")))),o(T,m),Ka.push([d,m,u,T])}for(;h<Fo.length;h++)r(Fo[h]);if(h=0,fn.num){let u=[];for(let p of Rc(t.x,t.z,26,"n")){let v=Math.hypot(p[1]-t.x,p[2]-t.z);v<26&&u.push([v,p])}u.sort((p,v)=>p[0]-v[0]);let d=[];for(let[p,v]of u){if(h>=Za.length)break;let x=e1(0,v[1],q.terr(v[1],v[2])+1.9,v[2],e,i);if(!x||d.some(b=>Math.abs(b[0]-x[0])<30&&Math.abs(b[1]-x[1])<20)||!Hy(v[1],v[2],p))continue;d.push(x);let m=Za[h++];m._n!=v[0]&&(m._n=v[0],m.textContent=v[0]),o(m,x)}}for(;h<Za.length;h++)r(Za[h])}function Hy(n,t,e){let i=q.P,s=Math.ceil(e/1.2),r=0;for(let o=1;o<s;o++){let a=o/s;if(q.cell(i.x+(n-i.x)*a,i.z+(t-i.z)*a)==1&&(r+=e/s,r>9))return!1}return!0}function y1(){let n=null,t=1e9;for(let[e,i,s]of Ka){let r=Math.abs(i[0]-innerWidth/2)+Math.abs(i[1]-innerHeight/2)*.6+s*6;s<30&&r<t&&Math.abs(i[0]-innerWidth/2)<innerWidth*.22&&(t=r,n=e)}return n}var _1=n=>[n.n,(n.k||"Your label")+(n.l&&n.l.length?", line "+n.l.join(", "):""),[n.cr?`On the corner of ${n.cr.a} and ${n.cr.b}`:"",n.a,n.o?"Outdoor seating":"",n.h?"Hours: "+n.h.replace(/;\s*/g,"; ").replace(/\bPH off\b/,"closed on public holidays"):""].filter(Boolean).join(`
`)||"No more details on the map."],b1=(n,t)=>xc(n,t),lA=()=>({P:q.P,terr:q.terr,inside:q.inside,toast:q.toast,local:q.X.local,plan:a1,pace:n=>qr[n.pace][1],clock:n=>Wr(q.X.nowMin()+n),changed:()=>Cc(),goto:(n,t,e)=>{q.closeMenu(),q.fade(()=>{q.P.x=n,q.P.z=t,q.P.y=q.terr(n,t),q.P.yaw=e,q.P.fly=!1})},ended:n=>{Yt=null,Cc(),q.P.pitch=0,q.place(n[0],n[1],null)}});function hd(n,t,e,i){if(Yt&&!Yt.live&&dr("stop"),t=t||Xr(),!t.legs.length||t.sum.bad)return;Yt=Om(lA(),t,n,e,i),Cc()}function l_(){q.toast("Finding you"),q.X.fix().then(()=>hd(!1)).catch(n=>{n.far?q.toast(`You are ${n.far} from Centraal. Walk it works once you are in Amsterdam. Preview works anywhere`):n.code==1?q.toast(n.message):hd(!1)})}function M1(){let n=Gm(),t=cn("#resume");if(!n){nd();return}cn("#rsn").textContent=n.w.name,t.classList.add("on"),cn("#rsy").onclick=()=>{t.classList.remove("on");let e=a1(n.w);e.sum.bad||hd(!1,e,n.s,(Date.now()-n.t)/1e3)},cn("#rsx").onclick=()=>{t.classList.remove("on"),nd()}}var cA=(n,t)=>{let e=1e9;for(let i of t)e=Math.min(e,i>n?i-n:(n-i)*2.2);return e<14?4:Math.min(20,4+(e-14)*.36)};function c_(){Yt&&Yt.live&&ar(!0);let{w:n,legs:t,sum:e}=Xr(),i=[],s=[],r=0;t.forEach((o,a)=>{let l=r;for(let h of o.dirs)s.push([l+h.s,h]);let c=0;o.parts.forEach(h=>h.pts.forEach((f,u)=>{let d=i[i.length-1],p=d?Math.hypot(f[0]-d[0],f[1]-d[1]):0;(!d||p>.05)&&(r+=p,i.push([f[0],f[1],r,h.k==1]))})),s.push([r,{t:"Arrive at "+n.stops[e.seq[a+1]][2],stop:1}])}),Yt={pts:i,marks:s,len:r,s:0,sp:4,auto:!0,v:4,pace:qr[n.pace][1],end:n.stops[e.seq[e.seq.length-1]],pause:!1,yo:0,po:0,k:0},q.closeMenu(),q.fade(()=>{let o=Pc(0),a=Pc(8);q.P.yaw=Math.atan2(o[0]-a[0],o[1]-a[1]),q.P.fly=!1,Yt.yaw=q.P.yaw,Nc(0,{lx:0,ly:0},1)}),document.body.classList.add("tour"),ud()}function Pc(n){let t=Yt.pts;n=$r(n,0,Yt.len);let e=Yt.k;for(t[e][2]>n&&(e=0);e<t.length-2&&t[e+1][2]<n;)e++;Yt.k=e;let i=t[e],s=t[e+1]||i,r=(n-i[2])/(s[2]-i[2]||1);return[i[0]+(s[0]-i[0])*r,i[1]+(s[1]-i[1])*r,s[3]]}function Nc(n,t,e){if(Yt.live){zm(n,t);return}let i=q.P,s=Yt;if(!s.pause){if(s.auto){let f=cA(s.s,s.marks.map(u=>u[0]));s.v+=(f-s.v)*(1-Math.exp(-n*2.5)),s.sp=s.v}s.s=Math.min(s.len,s.s+n*s.pace/3.6*s.sp*(1+(t.run||0)*2))}let r=Pc(s.s),o=Pc(s.s+6+s.sp*.8),a=s.s>=s.len-.5?s.end&&Math.hypot(s.end[0]-r[0],s.end[1]-r[1])>1.5?Math.atan2(r[0]-s.end[0],r[1]-s.end[1]):s.yaw:Math.atan2(r[0]-o[0],r[1]-o[1]),l=(a-s.yaw+Math.PI*3)%(Math.PI*2)-Math.PI;s.yaw+=e?l:l*(1-Math.exp(-n*(2.2+s.sp*.2))),s.yo=(s.yo-t.lx*2.2*n)*(t.lx?1:Math.exp(-n*.9)),s.po=$r((s.po-t.ly*1.4*n)*(t.ly?1:Math.exp(-n*.9)),-1,1.1),i.yaw=s.yaw+s.yo,i.pitch=-.03+s.po;let c=q.terr(r[0],r[1]);i.x=r[0],i.z=r[1];let h=r[2]?.9:c+.04;i.y=e?h:i.y+(h-i.y)*(1-Math.exp(-n*9)),i.fly=!1,i.vx=s.pause?0:1.2,i.vz=0,i.bob+=s.pause?0:n*2.2,i.ground=!0,((s.f=(s.f||0)+1)%8==0||e)&&ud(),s.s>=s.len&&!s.pause&&(s.pause=!0,ud())}function ud(){let n=Yt,t=cn("#tour");if(!n)return;let e=n.marks.find(a=>a[0]>n.s+1),i=[...n.marks].reverse().find(a=>a[0]<=n.s+1),s=n.len-n.s,r=e&&e[0]-n.s<Math.max(25,n.sp*6),o=r?n.marks[n.marks.indexOf(e)+1]:e;cn("#tnow").textContent=n.s>=n.len?"You have arrived":r?e[1].t:i?i[1].t:"",cn("#tnext").textContent=n.s>=n.len?"":o?`Then in ${$i(o[0]-n.s)}: ${o[1].t}`:"",cn("#tleft").textContent=`${$i(s)} to go`,cn("#tsp").textContent=n.pause?"Paused":n.auto?"Quick, slower at turns":n.sp+"\xD7 walking speed",cn("#tbar i").style.width=n.s/n.len*100+"%"}function dr(n){let t=Yt;if(!t)return;if(t.live){n=="stop"&&ar();return}let e=[1,2,4,8,16,32];if(n=="pause"&&(t.s>=t.len&&(t.s=0,t.k=0),t.pause=!t.pause),(n=="slow"||n=="fast")&&(t.auto?(t.auto=!1,t.sp=n=="slow"?4:16):t.sp=e[$r(e.indexOf(t.sp)+(n=="slow"?-1:1),0,5)]),n=="back"&&(t.s=Math.max(0,([...t.marks].reverse().find(i=>i[0]<t.s-6)||[0])[0]),t.k=0),n=="next"&&(t.s=(t.marks.find(i=>i[0]>t.s+3)||[t.len])[0]),n=="stop"){let i=Pc(t.s);Yt=null,document.body.classList.remove("tour"),q.P.pitch=0,q.place(i[0],i[1],null),q.toast("Preview ended. Carry on from here");return}ud()}var hA={list:()=>Wy,by:Xy},n1=null,uA={from:n=>{n1=n},to:(n,t,e)=>{Ee="home",zs(n,t,e),n1&&(rt.from=n1,Un("route"))},get j(){return dn}},fA={dest:(n,t,e)=>{Ee="home",zs(n,t,e)},from:n=>{rt.from=n,Un("route")},stop:(n,t,e)=>{hr="stop",Ee="pick",zs(n,t,e)},to:Un,star:c1,get scr(){return Ee},get trip(){return rt},get rt(){return dn},get sum(){return dn&&dn.sum},get walks(){return bi},forgetWalks:()=>{bi=[],rt=null,ur(),Un("home")},shortest:Ky,places:()=>_i,search:n=>{fr=n;let t=Qy();return fr="",t},startTour:c_,walkIt:l_,show:()=>fn,R:Qf,shown:()=>Ka,fit:Lc};function _d(n){if(n.stops=n.stops.filter(i=>q.inside(i[0],i[1])),!n.stops.length){q.toast("That walk is outside this map");return}let t=JSON.stringify(n.stops),e=bi.find(i=>JSON.stringify(i.stops)==t);if(!e){let i=n.name,s=2;for(;bi.some(r=>r.name==i);)i=n.name+" "+s++;n.name=i,bi.unshift(n),e=n}ur(),$y(e),q.toast(`${e.name} is saved with your walks`)}function bd(n,t){for(let[e,i]of Ni.pas)for(let s=0;s<e.length-2;s+=2){let r=e[s]/10,o=e[s+1]/10,a=e[s+2]/10-r,l=e[s+3]/10-o,c=$r(((n-r)*a+(t-o)*l)/(a*a+l*l||1),0,1);if(Math.hypot(r+a*c-n,o+l*c-t)<i/2+4)return!0}return!1}function w1(n,t){for(let e of Fo){let i=e._o;e.classList.toggle("gone",!!n&&i&&e._p==n),e.classList.toggle("cand",!!t&&i&&e._p==t)}}var Md=()=>_i,S1=()=>Ka.map(n=>[n[0],n[1][0]]),T1=n=>{let t=Ka.find(e=>n(e[3]));return t?t[0]:null};var ja=[.56,.51,.43],fe=[.68,.64,.56],He=[.34,.37,.4],ms=[.17,.18,.2],h_=[.24,.44,.37],wd=[.36,.19,.14],on=[.8,.55,.13],Zr=[.045,.045,.05],Mi=[.8,.8,.76],Sd=[.09,.2,.48],Gn=[.45,.44,.4],Td=(n,t)=>n/2/Math.cos(Math.PI/t);function u_(n,t,e,i){let s=[],r,o,a=[],l=_=>{let g=n.tw[_];return g?(s.length=0,o=e(g[0],g[1]),r=-g[2],g):null},c=(_,g,y)=>s.push([_,g,y]),h=(_,g)=>i(_,g[0],o,g[1],r,s.slice()),f=(_,g,y,M,w,E,P)=>{let I=new le(Math.max(.01,Td(M,w)),Td(y,w),g-_,w,1);c(I,E,t(0,(_+g)/2,0,1,1,1,P??Math.PI/w))},u=(_,g,y,M,w,E,P)=>{let I=new le(1,1,1,4,1).rotateY(Math.PI/4),U=I.attributes.position;for(let D=0;D<U.count;D++){let W=U.getY(D)>0,F=Math.sign(Math.round(U.getX(D)*10)),z=Math.sign(Math.round(U.getZ(D)*10));U.setXYZ(D,F*(W?y:_)/2,W?E:w,z*(W?M:g)/2)}c(I,P,t(0,0,0))},d=(_,g,y,M,w,E)=>{let P=_/g*Math.PI*2;c(w,E,new Bt().makeRotationY(P).multiply(t(0,M,y)))},p=(_,g,y,M,w,E=0,P=Zr)=>{for(let I=0;I<_;I++)d(I+E,_,g,y+w/2,new se(M,w,.16),P),d(I+E,_,g,y+w,new le(M/2,M/2,.16,16).rotateX(Math.PI/2),P)},v=(_,g,y,M,w=0,E=Sd)=>{for(let P=0;P<_;P++){d(P+w,_,g,y,new le(M*1.1,M*1.1,.14,28).rotateX(Math.PI/2),on),d(P+w,_,g+.06,y,new le(M,M,.14,28).rotateX(Math.PI/2),E);let I=E==Sd?on:Zr;d(P+w,_,g+.15,y+M*.33,new se(M*.1,M*.72,.05),I);let U=(P+w)/_*Math.PI*2;c(new se(M*.1,M*.55,.05),I,new Bt().makeRotationY(U).multiply(t(0,y,g+.15)).multiply(new Bt().makeRotationZ(-2.1)).multiply(t(0,M*.24,0)))}},x=(_,g,y,M,w,E,P=.5)=>{for(let I=0;I<_;I++){let U=(I+P)/_*Math.PI*2;c(new le(w,w*1.1,M-y,8),E,t(Math.sin(U)*g,(y+M)/2,Math.cos(U)*g))}},m=(_,g,y=28)=>c(new zl(_.map(M=>new ct(M[0],M[1])),y),g,t(0,0,0)),b=(_,g,y,M,w,E=16)=>{let P=g-_;m([[y*.82,_],[y,_+P*.18],[y*.97,_+P*.34],[y*.72,_+P*.56],[y*.42,_+P*.76],[M,g]],w,E)},A=(_,g,y=1)=>{c(new le(.05*y,.11*y,g-_,6),He,t(0,(_+g)/2,0)),c(new Pn(.38*y,12,8),on,t(0,_+(g-_)*.35,0)),c(new se(1.1*y,.5*y,.07),on,t(.1,g-.1,0))},S=(_,g,y,M=fe)=>{f(g,g+.25,_,_,y,M),f(g+.85,g+1.05,_,_,y,M);let w=Td(_,y)*.965,E=y*4;for(let P=0;P<y;P++)for(let I=0;I<4;I++){let U=(P+.5)/y*6.2832,D=(P+1.5)/y*6.2832,W=I/4;c(new se(.14,.7,.14),M,t(Math.sin(U)*w*(1-W)+Math.sin(D)*w*W,g+.55,Math.cos(U)*w*(1-W)+Math.cos(D)*w*W))}},T;if(T=l("wester")){f(39.6,40.7,12.4,12.4,4,fe),S(12,40.7,4),f(40.5,51.4,9.4,9.4,4,ja);for(let _ of[-1,1])for(let g of[-1,1])c(new le(.55,.6,10.3,12),fe,t(_*4.85,45.9,g*4.85));p(4,4.72,41.8,3.3,6.4),f(51.2,52.3,11.2,11.2,4,fe),S(10.6,52.3,4),f(52.2,62.6,7.9,7.7,4,Gn);for(let _ of[-1,1])for(let g of[-1,1])c(new le(.42,.46,9.2,10),fe,t(_*4.1,57,g*4.1));v(4,3.98,60,1.75),p(4,3.96,53.2,2.4,3.6),f(62.4,63.6,9.2,9.2,4,He),f(63.6,65,7.6,6,8,He),f(64.5,71.4,4.7,4.6,8,Gn),x(8,2.85,64.8,71.2,.24,fe),p(8,2.36,65.6,1.1,3.6),f(71.2,72.2,6.6,6.4,8,He),f(72.2,73.4,5.4,3.6,8,He),f(73,77.2,2.7,2.7,8,Gn),x(8,1.6,73.2,77.2,.14,fe),f(77.1,77.6,4.1,4.1,8,on),m([[1.75,77.6],[2.35,78.6],[2.5,79.6],[2.2,80.7],[1.4,81.6],[.4,82.1]],Sd,24);for(let _=0;_<8;_++){let g=_*Math.PI/4;for(let[y,M]of[[2.2,78.3],[2.55,79.5],[2.25,80.7],[1.4,81.6]])c(new Pn(.2,8,6),on,t(Math.sin(g)*y,M,Math.cos(g)*y))}c(new Pn(.62,14,10),on,t(0,82.6,0)),A(82.8,86.6,1.1),h("wester",T)}(T=l("oude"))&&(f(29.7,30.7,10.6,10.6,4,fe),S(10,30.7,4),f(30.5,40.6,7.7,7.5,8,ja),p(8,3.86,31.6,1.5,4.2),v(4,3.95,38.6,1.35),f(40.4,41.3,8.9,8.9,8,fe),f(41.3,43.4,8,5.6,8,He),f(43.2,49.4,4,4,8,Gn),x(8,2.55,43.4,49.4,.24,fe),p(8,2.03,43.8,1,3.4),f(49.2,49.9,6.2,6.2,8,He),b(49.9,54.6,2.75,1,He),f(54.4,58.6,1.9,1.8,8,Gn),x(8,1.2,54.6,58.6,.1,fe),f(58.5,58.9,2.9,2.9,8,He),b(58.9,61.8,1.25,.2,He),A(61.6,67),h("oude",T));for(let _ of["nic1","nic2"])if(T=l(_)){f(32.6,33.4,6.9,6.9,4,fe);for(let g=0;g<4;g++){let y=new le(.01,2.2,3.4,4).rotateY(Math.PI/4);y.scale(1,1,.35),d(g,4,2.9,35,y,wd),d(g,4,3.55,34.2,new le(.75,.75,.1,16).rotateX(Math.PI/2),Zr)}f(33.4,37,6.4,5.2,4,ms),f(36.6,50.4,5.3,.25,8,ms);for(let g of[-1,1])for(let y of[-1,1])f(33.4,38,0,0,4,ms);c(new Pn(.3,8,6),on,t(0,50.6,0)),c(new se(.14,2.4,.14),on,t(0,51.8,0)),c(new se(1.1,.14,.14),on,t(0,52.2,0)),h(_,T)}if(T=l("nicd")){f(36.4,37.4,14.6,14.6,8,fe),m([[6.7,37.3],[6.9,38.4],[6.65,40.6],[5.9,43],[4.6,45.2],[2.9,46.9],[1.9,47.5]],ms,8);for(let _=0;_<8;_++){let g=_/8*6.2832;for(let[y,M]of[[6.8,39.2],[6.1,42.4],[4.4,45.4]])c(new Pn(.2,6,5),on,t(Math.sin(g)*y,M,Math.cos(g)*y))}p(8,6.55,38.6,1.1,1.2,.5),f(47.3,48,4.6,4.6,8,fe),f(47.8,51.6,2.8,2.7,8,ja),p(8,1.42,48.3,.7,1.9),x(8,1.75,48,51.6,.14,fe),f(51.5,52,4.2,4.2,8,fe),b(52,55,1.7,.2,ms,8),c(new Pn(.42,10,8),on,t(0,55.3,0)),c(new se(.2,2.9,.2),on,t(0,57,0)),c(new se(1.5,.2,.2),on,t(0,57.5,0)),h("nicd",T)}for(let _ of["cs1","cs2"])if(T=l(_)){let g=T[3],y=T[4];u(g+.9,y+.9,g+.9,y+.9,25.5,26.4,fe),u(g+.7,y+.7,g*.42,y*.3,26.4,33.6,ms),u(g*.42+.3,y*.3+.3,g*.42+.3,y*.3+.3,33.5,33.9,on);for(let M of[-1,1]){c(new le(.05,.16,2.4,6),on,t(M*g*.19,35,0));for(let w of[-1,1])c(new le(.02,.5,2.6,8),ms,t(M*(g/2+.1),27.6,w*(y/2+.1)))}for(let M=0;M<4;M++){let w=(M%2?g:y)/2+.12;v(1,0,0,.001),s.splice(-4);let E=M*Math.PI/2,P=new Bt().makeRotationY(E);for(let[I,U,D]of[[2.25,0,on],[2.02,.08,_=="cs1"?[.88,.87,.82]:[.88,.87,.82]]])c(new le(I,I,.16,32).rotateX(Math.PI/2),D,P.clone().multiply(t(0,21.6,w+U)));for(let[I,U]of[[1.6,.4],[1.15,-1.9]])c(new se(.16,I,.06),Zr,P.clone().multiply(t(0,21.6,w+.2)).multiply(new Bt().makeRotationZ(U)).multiply(t(0,I*.42,0)))}h(_,T)}for(let _ of["rij1","rij2"])if(T=l(_)){let g=T[3],y=T[4];u(g+.9,y+.9,g+.9,y+.9,33.4,34.3,fe),u(g+.6,y+.6,g*.42,y*.1,34.3,50,ms),u(g*.42+.3,.7,g*.42+.3,.7,49.8,50.4,on);for(let M of[-1,1]){c(new le(.05,.22,4.2,6),on,t(M*g*.21,52.3,0)),c(new Pn(.3,8,6),on,t(M*g*.21,52,0));for(let w of[-1,1]){let E=new le(.02,1.5,3,4).rotateY(Math.PI/4);c(new se(1.7,2.4,1.2),fe,t(M*g*.2,36.4,w*(y/2-.55))),c(E,ms,t(M*g*.2,38.9,w*(y/2-.55),.85,.8,.7)),c(new se(.9,1.4,.1),Zr,t(M*g*.2,36.5,w*(y/2+.08))),c(new le(.02,.75,4.4,8),ms,t(M*(g/2),36.4,w*(y/2)))}}h(_,T)}for(let _ of["rijs1","rijs2","rijs3","rijs4"])if(T=l(_)){let g=T[3],y=T[4];u(g+.7,y+.7,g+.7,y+.7,30.4,31.2,fe),u(g+.5,y+.5,g*.32,y*.08,31.2,42,ms),u(g*.32+.2,.5,g*.32+.2,.5,41.9,42.3,on);for(let M of[-1,1])c(new le(.04,.16,2.6,6),on,t(M*g*.16,43.4,0));h(_,T)}if(T=l("paleis")){f(29.8,33,10.6,10.6,4,ja),f(33,33.8,11.4,11.4,8,fe),f(33.6,40.4,7.4,7.4,8,ja),p(8,3.75,34.4,1.6,3.8),x(16,4.7,33.8,40.3,.34,fe),f(40.2,41.3,11,11,16,fe),m([[5,41.2],[4.95,42.4],[4.4,44.3],[3.3,46],[1.9,47.1],[1.4,47.3]],He,32);for(let y=0;y<8;y++){let M=y*Math.PI/4;c(new le(.55,.55,.3,14).rotateX(Math.PI/2),Zr,new Bt().makeRotationY(M).multiply(t(0,43.2,4.72)))}f(47.2,47.7,3.6,3.6,8,fe),f(47.6,50.6,2,2,8,Gn),x(8,1.3,47.7,50.6,.12,fe),f(50.5,50.9,3.2,3.2,8,fe),b(50.9,52.8,1.2,.15,He),c(new le(.05,.1,2.6,6),He,t(0,53.6,0));let _=new se(2,.45,.5,6,1,1),g=_.attributes.position;for(let y=0;y<g.count;y++){let M=g.getX(y);g.setY(y,g.getY(y)+M*M*.28),g.setZ(y,g.getZ(y)*(1-.5*Math.abs(M)))}c(_,on,t(0,55,0));for(let y of[-.5,.15,.7])c(new se(.06,1.6-Math.abs(y-.15)*.6,.06),on,t(y,55.9,0));for(let y of[-.5,.15])c(new se(.5,.55,.05),on,t(y,56.1,0));h("paleis",T)}if((T=l("munt"))&&(f(13,13.9,6.6,6.6,8,fe),S(6.2,13.9,8),f(13.6,19.6,4.8,4.7,8,wd),p(8,2.43,14.2,.9,1.8),v(4,2.5,17.7,1.25,0,Sd),f(19.4,20.2,6,6,8,fe),f(20.2,21.2,5.2,4,8,He),f(21,26.2,2.6,2.6,8,Gn),x(8,1.75,21.2,26.2,.2,fe),f(26,26.6,4.6,4.6,8,He),b(26.6,29.4,1.95,.8,He),f(29.2,32,1.4,1.4,8,Gn),x(8,.92,29.4,32,.09,fe),f(31.9,32.3,2.3,2.3,8,He),b(32.3,36,.95,.1,He),A(35.6,40.5,.9),h("munt",T)),(T=l("montel"))&&(f(20.4,21.3,10.8,10.8,8,fe),S(10.4,21.3,8),f(21.1,27,7,6.9,8,wd),p(8,3.52,21.8,1.2,2.2),v(4,3.6,25.5,1.3),f(26.8,27.6,8.2,8.2,8,fe),f(27.6,29,7.2,5,8,He),f(28.8,33.6,3.4,3.4,8,Gn),x(8,2.25,29,33.6,.22,fe),f(33.4,34,5.4,5.4,8,He),b(34,37.2,2.3,.8,He),f(37,39.6,1.5,1.5,8,Gn),x(8,.95,37.2,39.6,.09,fe),f(39.5,39.9,2.4,2.4,8,He),b(39.9,42.6,1,.12,He),A(42.2,46.5,.9),h("montel",T)),T=l("luther")){f(21.4,22.4,26.6,26.6,24,fe),m([[12.7,22.3],[12.6,24],[11.9,26.6],[10.4,29.2],[8.1,31.6],[5.4,33.5],[3.2,34.4]],h_,48);for(let _=0;_<24;_++){let g=_/24*6.2832;for(let[y,M,w,E]of[[12.72,22.5,11.95,26.6],[11.95,26.6,8.15,31.6],[8.15,31.6,3.3,34.4]]){let P=w-y,I=E-M,U=Math.hypot(P,I);c(new se(.22,U,.18),[.3,.52,.44],new Bt().makeRotationY(g).multiply(t(0,(M+E)/2,(y+w)/2+.03)).multiply(new Bt().makeRotationX(Math.atan2(P,I))))}}f(34.2,35.2,7,7,8,fe),f(35,40.6,4.6,4.6,8,Gn),p(8,2.33,35.6,1.3,3),x(8,2.85,35.2,40.6,.22,fe),f(40.4,41.2,6.8,6.8,8,fe),m([[2.9,41.1],[2.7,42.3],[1.7,43.6],[.3,44.4]],h_,24),A(44.2,47.4,1),h("luther",T)}if(T=l("zuider")){f(30.4,31.4,11.4,11.4,4,fe),S(10.9,31.4,4),f(31.2,40.6,7.9,7.9,4,ja);for(let _ of[-1,1])for(let g of[-1,1])c(new le(.5,.55,8.9,12),fe,t(_*4.3,36,g*4.3));p(4,3.97,32.4,2.9,5),f(40.4,41.5,9.8,9.8,4,fe),f(41.4,47,6.2,6.2,4,Gn),v(4,3.12,44.4,1.8),f(46.8,47.7,7.6,7.6,4,He),f(47.7,48.8,6,4.6,8,He),f(48.6,54,3.1,3.1,8,Gn),x(8,2.05,48.8,54,.22,fe),f(53.8,54.4,5,5,8,He),b(54.4,58,2.1,.6,He),f(57.8,60.4,1.1,1.1,8,Gn),b(60.2,63.4,.95,.12,He),A(63,68,1),h("zuider",T)}if(T=l("gooyer")){r=.62;let _=[.17,.23,.16];f(-1.5,7.2,11.2,10.6,8,wd),p(4,5.35,.1,1.9,2.4,0,_);for(let y=0;y<8;y++)d(y,8,5.32,4.4,new se(1,1.5,.12),fe);f(7.1,7.4,16.4,16.4,8,Gn),f(8.25,8.4,16.3,16.3,8,Mi),s.pop();for(let y=0;y<8;y++){let M=(y+.5)/8*6.2832,w=(y+1.5)/8*6.2832,E=Td(16.2,8),P=Math.sin(M)*E,I=Math.cos(M)*E,U=Math.sin(w)*E,D=Math.cos(w)*E,W=Math.hypot(U-P,D-I),F=Math.atan2(-(D-I),U-P);for(let z of[7.85,8.35])c(new se(W,.09,.09),Mi,t((P+U)/2,z,(I+D)/2,1,1,1,F));c(new se(.12,1.1,.12),Mi,t(P,7.9,I)),c(new se(.18,4.4,.18),Gn,new Bt().makeTranslation(P*.84,5.3,I*.84).multiply(new Bt().makeRotationFromEuler(new Wn(I*.075,0,-P*.075))))}f(7.3,20.2,9.8,6,8,_);for(let y of[11,15.4])for(let M=0;M<4;M++)d(M,4,y==11?4.45:3.8,y,new se(.8,1.2,.12),Mi);f(20,20.6,6.7,6.7,16,Mi);let g=new Pn(1,18,10,0,6.2832,0,1.62);c(g,[.23,.19,.13],t(0,20.5,-.2,3.25,3.6,4.1)),c(new le(.38,.38,2.6,10).rotateX(Math.PI/2),Zr,t(0,22,4.3));for(let y=0;y<4;y++){let M=new Bt().makeTranslation(0,22,5.45).multiply(new Bt().makeRotationZ(y*Math.PI/2+.42)),w=(E,P,I,U,D)=>c(E,P,M.clone().multiply(t(I,U,D)));w(new se(.34,13.3,.3),[.42,.12,.09],0,6.65,0);for(let E=0;E<16;E++)w(new se(2.1,.07,.07),Gn,.95,2.2+E*.72,.02);for(let E of[.75,1.35,1.98])w(new se(.07,10.9,.07),Gn,E,7.6,.02);w(new se(.5,11,.05),[.62,.6,.54],-.35,7.6,0)}for(let y of[-1,1])c(new se(.2,15,.2),Mi,new Bt().makeTranslation(y*1.4,14.6,-6.6).multiply(new Bt().makeRotationX(.36)));h("gooyer",T)}if(T=l("magere")){for(let _ of[-1,1]){let g=_*8.2;for(let y of[-1,1])c(new se(.5,7.6,.5),Mi,t(g,3.8,y*3.1)),c(new se(.24,3,.24),Mi,new Bt().makeTranslation(g+_*.9,6.1,y*3.1).multiply(new Bt().makeRotationZ(-_*.7))),c(new se(13.6,.44,.32),Mi,new Bt().makeTranslation(g-_*.6,8,y*2.45).multiply(new Bt().makeRotationZ(0))),c(new se(.07,7.4,.07),Zr,t(g-_*7.1,4.2,y*2.45));c(new se(.44,.5,7.2),Mi,t(g,7.45,0)),c(new se(.3,.34,5.1),Mi,t(g-_*7.1,8,0)),c(new se(1.5,.75,5.3),Mi,t(g+_*5.4,8,0)),c(new se(.2,.24,5),Mi,t(g-_*3.4,8,0));for(let y=0;y<9;y++)c(new Pn(.12,6,5),[.94,.86,.62],t(g,7.05,-2.8+y*.7))}for(let _ of[-1,1])for(let g of[-1,1])c(new se(26,.1,.1),Mi,t(g*13.4,1.15,_*4.1));h("magere",T)}}function f_(n){let t=(i,s,r,o,a)=>[new se(i,s,r),o,a],e=[t(1,1.05,1,[1,.4,.4],n(0,-.42,0)),t(1.005,.12,1.03,[.5,.46,.4],n(0,.1,0)),t(.86,2.25,.84,[.2,1,.2],n(-.02,1.25,0)),t(.9,.12,.92,[.16,.16,.17],n(-.02,2.42,0)),t(.1,.35,.4,[.25,.22,.2],n(.18,2.6,.08))];for(let i of[-1,1])for(let s=0;s<5;s++){let r=-.36+s*.17;if(s==3&&i==1){e.push(t(.055,1.75,.012,[.3,.1,.07],n(r,1.05,i*.424)));continue}e.push(t(.115,1,.01,[.72,.7,.64],n(r,1.45,i*.423)),t(.1,.86,.012,[.2,.2,1],n(r,1.45,i*.425)))}return e.push(t(.012,1,.5,[.2,.2,1],n(.412,1.4,0))),e}var pn=n=>document.querySelector(n),Qa=document.body.classList,R1=(n,t,e)=>Math.min(e,Math.max(t,n)),Ki=(n,t)=>{try{if(t===void 0)return localStorage.getItem(n);localStorage.setItem(n,t)}catch{return null}},de={sx:0,sy:0,run:0,lx:0,ly:0,dx:0,dy:0,up:0,dn:0},pr=null,mr=null,Zi=null,Vo=null,Ed=Ki("ams-swipe")=="1",p_=()=>Ed,m_=n=>{Ed=n,Ki("ams-swipe",n?"1":"0")},g_=()=>!!Zi&&Zi.far&&Ed||!!mr&&!!(de.lx||de.ly);function tl(n){Qa.contains("tch")!=n&&(Qa.toggle("tch",n),n||(pr=Zi=mr=null,de.sx=de.sy=de.run=de.lx=de.ly=de.up=de.dn=0,Ad("#base"),Ad("#base2")),Vo.changed(n))}var Ad=n=>{let t=pn(n);t.classList.remove("on","run"),t.firstElementChild.style.transform="translate(-50%,-50%)"};function d_(n){Qa.toggle("bare",n),Ki("ams-bare",n?"1":"0"),pn("#eye").setAttribute("aria-label",n?"Show the controls":"Hide the controls")}var E1=n=>{pn("#help").classList.toggle("on",n),n||Ki("ams-help","1")};function x_(n){Vo=n;let t=pn("#pad"),e=pn("#base"),i=pn("#base2");d_(Ki("ams-bare")=="1"),n.phone&&(Qa.add("phone"),tl(!0),!Ki("ams-help")&&!n.quiet&&E1(!0)),addEventListener("pointerdown",h=>{h.pointerType=="touch"?tl(!0):h.pointerType=="mouse"&&!n.phone&&tl(!1)},!0);let s=h=>{let f=h.getBoundingClientRect();return f.width?[f.left+f.width/2,f.top+f.height/2]:null},r=(h,f,u)=>{let d=s(h);return d?Math.hypot(f-d[0],u-d[1]):1e9},o=62,a=(h,f,u)=>{let p=f-h.x0,v=u-h.y0,x=Math.hypot(p,v),m=Math.min(x,50*1.2),b=x?m/x:0,A=R1((x-5)/45,0,1),S=x?p/x:0,T=x?v/x:0;if(h.b.firstElementChild.style.transform=`translate(calc(-50% + ${p*b}px),calc(-50% + ${v*b}px))`,h==pr)de.sx=S*A,de.sy=T*A,de.run=R1((x-50*1.1)/(50*.35),0,1),h.b.classList.toggle("run",de.run>.3);else{let _=Math.pow(A,1.6);de.lx=S*_*.85,de.ly=T*_*.7}};t.addEventListener("pointerdown",h=>{h.preventDefault(),t.setPointerCapture(h.pointerId);let f=h.clientX,u=h.clientY,d=n.touring()?1e9:r(e,f,u),p=r(i,f,u),v=x=>{let m=s(x);return x.classList.add("on"),{id:h.pointerId,b:x,x0:m[0],y0:m[1]}};if(d<o&&d<=p){pr||(pr=v(e),a(pr,f,u));return}if(p<o){mr||(mr=v(i),a(mr,f,u));return}Zi||(Zi={id:h.pointerId,x:f,y:u,x0:f,y0:u,t:performance.now(),far:!1,near:Math.min(d,p)<o+26})}),t.addEventListener("pointermove",h=>{for(let u of[pr,mr])if(u&&h.pointerId==u.id){a(u,h.clientX,h.clientY);return}let f=Zi&&h.pointerId==Zi.id?Zi:null;f&&(!f.far&&Math.hypot(h.clientX-f.x0,h.clientY-f.y0)>9&&(f.far=!0,f.x=h.clientX,f.y=h.clientY),f.far&&(Ed&&(de.dx+=h.clientX-f.x,de.dy+=h.clientY-f.y),f.x=h.clientX,f.y=h.clientY))});let l=h=>{if(pr&&h.pointerId==pr.id){pr=null,de.sx=de.sy=de.run=0,Ad("#base");return}if(mr&&h.pointerId==mr.id){mr=null,de.lx=de.ly=0,Ad("#base2");return}let f=Zi&&h.pointerId==Zi.id?Zi:null;f&&(Zi=null,!f.far&&!f.near&&h.type=="pointerup"&&performance.now()-f.t<350&&n.tap(f.x0,f.y0))};t.addEventListener("pointerup",l),t.addEventListener("pointercancel",l);let c=(h,f)=>{let u=pn(h);u.addEventListener("pointerdown",d=>{d.preventDefault(),u.setPointerCapture(d.pointerId),f(1)});for(let d of["pointerup","pointercancel","lostpointercapture"])u.addEventListener(d,()=>f(0))};c("#tup",h=>de.up=h),c("#tdn",h=>de.dn=h),pn("#tfly").onclick=()=>n.fly(),pn("#near").onclick=()=>n.info(),pn("#card").onclick=()=>n.info(),pn("#eye").onclick=()=>d_(!Qa.contains("bare")),pn("#thelp").onclick=()=>E1(!0),pn("#helpx").onclick=()=>E1(!1);for(let h of["gesturestart","gesturechange","dblclick"])document.addEventListener(h,f=>f.preventDefault(),{passive:!1});document.addEventListener("contextmenu",h=>{Qa.contains("tch")&&h.preventDefault()}),C1("1"),addEventListener("pagehide",()=>C1("0")),document.addEventListener("visibilitychange",()=>C1(document.hidden?"0":"1")),pn("#repx").onclick=()=>pn("#repbox").classList.remove("on"),pn("#repc").onclick=async()=>{let h=pn("#rep").textContent;try{await navigator.clipboard.writeText(h),pn("#repc").textContent="Copied"}catch{let u=document.createRange();u.selectNodeContents(pn("#rep"));let d=getSelection();d.removeAllRanges(),d.addRange(u),pn("#repc").textContent="Press and hold to copy"}setTimeout(()=>pn("#repc").textContent="Copy",2500)}}function v_(n,t,e,i,s){(de.sx||de.sy)&&(t.mx=de.sx,t.my=de.sy,t.run=Math.max(t.run,de.run)),(de.lx||de.ly)&&(t.lx=de.lx,t.ly=de.ly),de.up&&(t.up=1),de.dn&&(t.dn=1),(de.dx||de.dy)&&(i?(t.lx=de.dx*.0058/2.2/Math.max(e,.008),t.ly=de.dy*.0058/1.4/Math.max(e,.008)):(n.yaw+=de.dx*.0058,n.pitch=R1(n.pitch+de.dy*.0058*(s?-1:1),-1.5,1.5)),de.dx=de.dy=0)}var _n={t:0,n:0,slow:0,worst:0,fps:[],crash:+(Ki("ams-crash")||0)},P1="",C1=n=>Ki("ams-run",n);Ki("ams-run")=="1"&&(_n.crash++,Ki("ams-crash",_n.crash),P1=Ki("ams-last")||"");function y_(n){if(n>1e3){_n.t=_n.n=0;return}if(_n.t+=n,_n.n++,n>50&&_n.slow++,_n.worst=Math.max(_n.worst,n),_n.t>1e3){_n.fps.push(Math.round(_n.n*1e3/_n.t)),_n.fps.length>1800&&_n.fps.shift(),_n.t=_n.n=0;let t=Vo.now();Ki("ams-last",`${t.street}, ${t.fly?"flying":"walking"}, ${t.tiles} tiles, ${t.tris}M`)}}function __(){let n=[..._n.fps].sort((i,s)=>i-s),t=Vo.stats(),e=i=>n.length?n[Math.floor((n.length-1)*i)]:"-";pn("#rep").textContent=`Amsterdam ${Vo.build}, ${Vo.phone?"phone":"computer"} settings
Screen ${innerWidth}x${innerHeight} @${devicePixelRatio}, ${Vo.home?"own window":"browser tab"}
GPU ${t.gpu}
Load ${t.load}s
Speed: usual ${e(.5)} fps, low ${e(.05)} fps, worst frame ${Math.round(_n.worst)} ms, stutters ${_n.slow}, over ${n.length}s
Now: ${t.street}, ${t.fly?"flying":"walking"}, ${t.tris}M triangles, ${t.tiles} tiles, sharpness ${t.px}x, ${t.q}, reach ${t.dk}
Unexpected restarts: ${_n.crash}${P1?" (last at "+P1+")":""}
${navigator.userAgent}`,pn("#repbox").classList.add("on")}var k1={};ys(k1,{bring:()=>U1,close:()=>Fc,decode:()=>Rd,encode:()=>A_,gpx:()=>E_,link:()=>N1,received:()=>F1,send:()=>D1});var el=function(n,t){let s=n,r=Dc[t],o=null,a=0,l=null,c=[],h={},f=function(g,y){a=s*4+17,o=(function(M){let w=new Array(M);for(let E=0;E<M;E+=1){w[E]=new Array(M);for(let P=0;P<M;P+=1)w[E][P]=null}return w})(a),u(0,0),u(a-7,0),u(0,a-7),v(),p(),m(g,y),s>=7&&x(g),l==null&&(l=S(s,r,c)),b(l,y)},u=function(g,y){for(let M=-1;M<=7;M+=1)if(!(g+M<=-1||a<=g+M))for(let w=-1;w<=7;w+=1)y+w<=-1||a<=y+w||(0<=M&&M<=6&&(w==0||w==6)||0<=w&&w<=6&&(M==0||M==6)||2<=M&&M<=4&&2<=w&&w<=4?o[g+M][y+w]=!0:o[g+M][y+w]=!1)},d=function(){let g=0,y=0;for(let M=0;M<8;M+=1){f(!0,M);let w=Jr.getLostPoint(h);(M==0||g>w)&&(g=w,y=M)}return y},p=function(){for(let g=8;g<a-8;g+=1)o[g][6]==null&&(o[g][6]=g%2==0);for(let g=8;g<a-8;g+=1)o[6][g]==null&&(o[6][g]=g%2==0)},v=function(){let g=Jr.getPatternPosition(s);for(let y=0;y<g.length;y+=1)for(let M=0;M<g.length;M+=1){let w=g[y],E=g[M];if(o[w][E]==null)for(let P=-2;P<=2;P+=1)for(let I=-2;I<=2;I+=1)P==-2||P==2||I==-2||I==2||P==0&&I==0?o[w+P][E+I]=!0:o[w+P][E+I]=!1}},x=function(g){let y=Jr.getBCHTypeNumber(s);for(let M=0;M<18;M+=1){let w=!g&&(y>>M&1)==1;o[Math.floor(M/3)][M%3+a-8-3]=w}for(let M=0;M<18;M+=1){let w=!g&&(y>>M&1)==1;o[M%3+a-8-3][Math.floor(M/3)]=w}},m=function(g,y){let M=r<<3|y,w=Jr.getBCHTypeInfo(M);for(let E=0;E<15;E+=1){let P=!g&&(w>>E&1)==1;E<6?o[E][8]=P:E<8?o[E+1][8]=P:o[a-15+E][8]=P}for(let E=0;E<15;E+=1){let P=!g&&(w>>E&1)==1;E<8?o[8][a-E-1]=P:E<9?o[8][15-E-1+1]=P:o[8][15-E-1]=P}o[a-8][8]=!g},b=function(g,y){let M=-1,w=a-1,E=7,P=0,I=Jr.getMaskFunction(y);for(let U=a-1;U>0;U-=2)for(U==6&&(U-=1);;){for(let D=0;D<2;D+=1)if(o[w][U-D]==null){let W=!1;P<g.length&&(W=(g[P]>>>E&1)==1),I(w,U-D)&&(W=!W),o[w][U-D]=W,E-=1,E==-1&&(P+=1,E=7)}if(w+=M,w<0||a<=w){w-=M,M=-M;break}}},A=function(g,y){let M=0,w=0,E=0,P=new Array(y.length),I=new Array(y.length);for(let F=0;F<y.length;F+=1){let z=y[F].dataCount,G=y[F].totalCount-z;w=Math.max(w,z),E=Math.max(E,G),P[F]=new Array(z);for(let Pt=0;Pt<P[F].length;Pt+=1)P[F][Pt]=255&g.getBuffer()[Pt+M];M+=z;let $=Jr.getErrorCorrectPolynomial(G),ut=Uc(P[F],$.getLength()-1).mod($);I[F]=new Array($.getLength()-1);for(let Pt=0;Pt<I[F].length;Pt+=1){let J=Pt+ut.getLength()-I[F].length;I[F][Pt]=J>=0?ut.getAt(J):0}}let U=0;for(let F=0;F<y.length;F+=1)U+=y[F].totalCount;let D=new Array(U),W=0;for(let F=0;F<w;F+=1)for(let z=0;z<y.length;z+=1)F<P[z].length&&(D[W]=P[z][F],W+=1);for(let F=0;F<E;F+=1)for(let z=0;z<y.length;z+=1)F<I[z].length&&(D[W]=I[z][F],W+=1);return D},S=function(g,y,M){let w=b_.getRSBlocks(g,y),E=M_();for(let I=0;I<M.length;I+=1){let U=M[I];E.put(U.getMode(),4),E.put(U.getLength(),Jr.getLengthInBits(U.getMode(),g)),U.write(E)}let P=0;for(let I=0;I<w.length;I+=1)P+=w[I].dataCount;if(E.getLengthInBits()>P*8)throw"code length overflow. ("+E.getLengthInBits()+">"+P*8+")";for(E.getLengthInBits()+4<=P*8&&E.put(0,4);E.getLengthInBits()%8!=0;)E.putBit(!1);for(;!(E.getLengthInBits()>=P*8||(E.put(236,8),E.getLengthInBits()>=P*8));)E.put(17,8);return A(E,w)};h.addData=function(g,y){y=y||"Byte";let M=null;switch(y){case"Numeric":M=pA(g);break;case"Alphanumeric":M=mA(g);break;case"Byte":M=gA(g);break;case"Kanji":M=xA(g);break;default:throw"mode:"+y}c.push(M),l=null},h.isDark=function(g,y){if(g<0||a<=g||y<0||a<=y)throw g+","+y;return o[g][y]},h.getModuleCount=function(){return a},h.make=function(){if(s<1){let g=1;for(;g<40;g++){let y=b_.getRSBlocks(g,r),M=M_();for(let E=0;E<c.length;E++){let P=c[E];M.put(P.getMode(),4),M.put(P.getLength(),Jr.getLengthInBits(P.getMode(),g)),P.write(M)}let w=0;for(let E=0;E<y.length;E++)w+=y[E].dataCount;if(M.getLengthInBits()<=w*8)break}s=g}f(!1,d())},h.createTableTag=function(g,y){g=g||2,y=typeof y>"u"?g*4:y;let M="";M+='<table style="',M+=" border-width: 0px; border-style: none;",M+=" border-collapse: collapse;",M+=" padding: 0px; margin: "+y+"px;",M+='">',M+="<tbody>";for(let w=0;w<h.getModuleCount();w+=1){M+="<tr>";for(let E=0;E<h.getModuleCount();E+=1)M+='<td style="',M+=" border-width: 0px; border-style: none;",M+=" border-collapse: collapse;",M+=" padding: 0px; margin: 0px;",M+=" width: "+g+"px;",M+=" height: "+g+"px;",M+=" background-color: ",M+=h.isDark(w,E)?"#000000":"#ffffff",M+=";",M+='"/>';M+="</tr>"}return M+="</tbody>",M+="</table>",M},h.createSvgTag=function(g,y,M,w){let E={};typeof arguments[0]=="object"&&(E=arguments[0],g=E.cellSize,y=E.margin,M=E.alt,w=E.title),g=g||2,y=typeof y>"u"?g*4:y,M=typeof M=="string"?{text:M}:M||{},M.text=M.text||null,M.id=M.text?M.id||"qrcode-description":null,w=typeof w=="string"?{text:w}:w||{},w.text=w.text||null,w.id=w.text?w.id||"qrcode-title":null;let P=h.getModuleCount()*g+y*2,I,U,D,W,F="",z;for(z="l"+g+",0 0,"+g+" -"+g+",0 0,-"+g+"z ",F+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',F+=E.scalable?"":' width="'+P+'px" height="'+P+'px"',F+=' viewBox="0 0 '+P+" "+P+'" ',F+=' preserveAspectRatio="xMinYMin meet"',F+=w.text||M.text?' role="img" aria-labelledby="'+T([w.id,M.id].join(" ").trim())+'"':"",F+=">",F+=w.text?'<title id="'+T(w.id)+'">'+T(w.text)+"</title>":"",F+=M.text?'<description id="'+T(M.id)+'">'+T(M.text)+"</description>":"",F+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',F+='<path d="',D=0;D<h.getModuleCount();D+=1)for(W=D*g+y,I=0;I<h.getModuleCount();I+=1)h.isDark(D,I)&&(U=I*g+y,F+="M"+U+","+W+z);return F+='" stroke="transparent" fill="black"/>',F+="</svg>",F},h.createDataURL=function(g,y){g=g||2,y=typeof y>"u"?g*4:y;let M=h.getModuleCount()*g+y*2,w=y,E=M-y;return bA(M,M,function(P,I){if(w<=P&&P<E&&w<=I&&I<E){let U=Math.floor((P-w)/g),D=Math.floor((I-w)/g);return h.isDark(D,U)?0:1}else return 1})},h.createImgTag=function(g,y,M){g=g||2,y=typeof y>"u"?g*4:y;let w=h.getModuleCount()*g+y*2,E="";return E+="<img",E+=' src="',E+=h.createDataURL(g,y),E+='"',E+=' width="',E+=w,E+='"',E+=' height="',E+=w,E+='"',M&&(E+=' alt="',E+=T(M),E+='"'),E+="/>",E};let T=function(g){let y="";for(let M=0;M<g.length;M+=1){let w=g.charAt(M);switch(w){case"<":y+="&lt;";break;case">":y+="&gt;";break;case"&":y+="&amp;";break;case'"':y+="&quot;";break;default:y+=w;break}}return y},_=function(g){g=typeof g>"u"?2:g;let M=h.getModuleCount()*1+g*2,w=g,E=M-g,P,I,U,D,W,F={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},z={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},G="";for(P=0;P<M;P+=2){for(U=Math.floor((P-w)/1),D=Math.floor((P+1-w)/1),I=0;I<M;I+=1)W="\u2588",w<=I&&I<E&&w<=P&&P<E&&h.isDark(U,Math.floor((I-w)/1))&&(W=" "),w<=I&&I<E&&w<=P+1&&P+1<E&&h.isDark(D,Math.floor((I-w)/1))?W+=" ":W+="\u2588",G+=g<1&&P+1>=E?z[W]:F[W];G+=`
`}return M%2&&g>0?G.substring(0,G.length-M-1)+Array(M+1).join("\u2580"):G.substring(0,G.length-1)};return h.createASCII=function(g,y){if(g=g||1,g<2)return _(y);g-=1,y=typeof y>"u"?g*2:y;let M=h.getModuleCount()*g+y*2,w=y,E=M-y,P,I,U,D,W=Array(g+1).join("\u2588\u2588"),F=Array(g+1).join("  "),z="",G="";for(P=0;P<M;P+=1){for(U=Math.floor((P-w)/g),G="",I=0;I<M;I+=1)D=1,w<=I&&I<E&&w<=P&&P<E&&h.isDark(U,Math.floor((I-w)/g))&&(D=0),G+=D?W:F;for(U=0;U<g;U+=1)z+=G+`
`}return z.substring(0,z.length-1)},h.renderTo2dContext=function(g,y){y=y||2;let M=h.getModuleCount();for(let w=0;w<M;w++)for(let E=0;E<M;E++)g.fillStyle=h.isDark(w,E)?"black":"white",g.fillRect(E*y,w*y,y,y)},h};el.stringToBytes=function(n){let t=[];for(let e=0;e<n.length;e+=1){let i=n.charCodeAt(e);t.push(i&255)}return t};el.createStringToBytes=function(n,t){let e=(function(){let s=yA(n),r=function(){let l=s.read();if(l==-1)throw"eof";return l},o=0,a={};for(;;){let l=s.read();if(l==-1)break;let c=r(),h=r(),f=r(),u=String.fromCharCode(l<<8|c),d=h<<8|f;a[u]=d,o+=1}if(o!=t)throw o+" != "+t;return a})(),i=63;return function(s){let r=[];for(let o=0;o<s.length;o+=1){let a=s.charCodeAt(o);if(a<128)r.push(a);else{let l=e[s.charAt(o)];typeof l=="number"?(l&255)==l?r.push(l):(r.push(l>>>8),r.push(l&255)):r.push(i)}}return r}};var ci={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},Dc={L:1,M:0,Q:3,H:2},Kr={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},Jr=(function(){let n=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],t=1335,e=7973,i=21522,s={},r=function(o){let a=0;for(;o!=0;)a+=1,o>>>=1;return a};return s.getBCHTypeInfo=function(o){let a=o<<10;for(;r(a)-r(t)>=0;)a^=t<<r(a)-r(t);return(o<<10|a)^i},s.getBCHTypeNumber=function(o){let a=o<<12;for(;r(a)-r(e)>=0;)a^=e<<r(a)-r(e);return o<<12|a},s.getPatternPosition=function(o){return n[o-1]},s.getMaskFunction=function(o){switch(o){case Kr.PATTERN000:return function(a,l){return(a+l)%2==0};case Kr.PATTERN001:return function(a,l){return a%2==0};case Kr.PATTERN010:return function(a,l){return l%3==0};case Kr.PATTERN011:return function(a,l){return(a+l)%3==0};case Kr.PATTERN100:return function(a,l){return(Math.floor(a/2)+Math.floor(l/3))%2==0};case Kr.PATTERN101:return function(a,l){return a*l%2+a*l%3==0};case Kr.PATTERN110:return function(a,l){return(a*l%2+a*l%3)%2==0};case Kr.PATTERN111:return function(a,l){return(a*l%3+(a+l)%2)%2==0};default:throw"bad maskPattern:"+o}},s.getErrorCorrectPolynomial=function(o){let a=Uc([1],0);for(let l=0;l<o;l+=1)a=a.multiply(Uc([1,jr.gexp(l)],0));return a},s.getLengthInBits=function(o,a){if(1<=a&&a<10)switch(o){case ci.MODE_NUMBER:return 10;case ci.MODE_ALPHA_NUM:return 9;case ci.MODE_8BIT_BYTE:return 8;case ci.MODE_KANJI:return 8;default:throw"mode:"+o}else if(a<27)switch(o){case ci.MODE_NUMBER:return 12;case ci.MODE_ALPHA_NUM:return 11;case ci.MODE_8BIT_BYTE:return 16;case ci.MODE_KANJI:return 10;default:throw"mode:"+o}else if(a<41)switch(o){case ci.MODE_NUMBER:return 14;case ci.MODE_ALPHA_NUM:return 13;case ci.MODE_8BIT_BYTE:return 16;case ci.MODE_KANJI:return 12;default:throw"mode:"+o}else throw"type:"+a},s.getLostPoint=function(o){let a=o.getModuleCount(),l=0;for(let f=0;f<a;f+=1)for(let u=0;u<a;u+=1){let d=0,p=o.isDark(f,u);for(let v=-1;v<=1;v+=1)if(!(f+v<0||a<=f+v))for(let x=-1;x<=1;x+=1)u+x<0||a<=u+x||v==0&&x==0||p==o.isDark(f+v,u+x)&&(d+=1);d>5&&(l+=3+d-5)}for(let f=0;f<a-1;f+=1)for(let u=0;u<a-1;u+=1){let d=0;o.isDark(f,u)&&(d+=1),o.isDark(f+1,u)&&(d+=1),o.isDark(f,u+1)&&(d+=1),o.isDark(f+1,u+1)&&(d+=1),(d==0||d==4)&&(l+=3)}for(let f=0;f<a;f+=1)for(let u=0;u<a-6;u+=1)o.isDark(f,u)&&!o.isDark(f,u+1)&&o.isDark(f,u+2)&&o.isDark(f,u+3)&&o.isDark(f,u+4)&&!o.isDark(f,u+5)&&o.isDark(f,u+6)&&(l+=40);for(let f=0;f<a;f+=1)for(let u=0;u<a-6;u+=1)o.isDark(u,f)&&!o.isDark(u+1,f)&&o.isDark(u+2,f)&&o.isDark(u+3,f)&&o.isDark(u+4,f)&&!o.isDark(u+5,f)&&o.isDark(u+6,f)&&(l+=40);let c=0;for(let f=0;f<a;f+=1)for(let u=0;u<a;u+=1)o.isDark(u,f)&&(c+=1);let h=Math.abs(100*c/a/a-50)/5;return l+=h*10,l},s})(),jr=(function(){let n=new Array(256),t=new Array(256);for(let i=0;i<8;i+=1)n[i]=1<<i;for(let i=8;i<256;i+=1)n[i]=n[i-4]^n[i-5]^n[i-6]^n[i-8];for(let i=0;i<255;i+=1)t[n[i]]=i;let e={};return e.glog=function(i){if(i<1)throw"glog("+i+")";return t[i]},e.gexp=function(i){for(;i<0;)i+=255;for(;i>=256;)i-=255;return n[i]},e})(),Uc=function(n,t){if(typeof n.length>"u")throw n.length+"/"+t;let e=(function(){let s=0;for(;s<n.length&&n[s]==0;)s+=1;let r=new Array(n.length-s+t);for(let o=0;o<n.length-s;o+=1)r[o]=n[o+s];return r})(),i={};return i.getAt=function(s){return e[s]},i.getLength=function(){return e.length},i.multiply=function(s){let r=new Array(i.getLength()+s.getLength()-1);for(let o=0;o<i.getLength();o+=1)for(let a=0;a<s.getLength();a+=1)r[o+a]^=jr.gexp(jr.glog(i.getAt(o))+jr.glog(s.getAt(a)));return Uc(r,0)},i.mod=function(s){if(i.getLength()-s.getLength()<0)return i;let r=jr.glog(i.getAt(0))-jr.glog(s.getAt(0)),o=new Array(i.getLength());for(let a=0;a<i.getLength();a+=1)o[a]=i.getAt(a);for(let a=0;a<s.getLength();a+=1)o[a]^=jr.gexp(jr.glog(s.getAt(a))+r);return Uc(o,0).mod(s)},i},b_=(function(){let n=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],t=function(s,r){let o={};return o.totalCount=s,o.dataCount=r,o},e={},i=function(s,r){switch(r){case Dc.L:return n[(s-1)*4+0];case Dc.M:return n[(s-1)*4+1];case Dc.Q:return n[(s-1)*4+2];case Dc.H:return n[(s-1)*4+3];default:return}};return e.getRSBlocks=function(s,r){let o=i(s,r);if(typeof o>"u")throw"bad rs block @ typeNumber:"+s+"/errorCorrectionLevel:"+r;let a=o.length/3,l=[];for(let c=0;c<a;c+=1){let h=o[c*3+0],f=o[c*3+1],u=o[c*3+2];for(let d=0;d<h;d+=1)l.push(t(f,u))}return l},e})(),M_=function(){let n=[],t=0,e={};return e.getBuffer=function(){return n},e.getAt=function(i){let s=Math.floor(i/8);return(n[s]>>>7-i%8&1)==1},e.put=function(i,s){for(let r=0;r<s;r+=1)e.putBit((i>>>s-r-1&1)==1)},e.getLengthInBits=function(){return t},e.putBit=function(i){let s=Math.floor(t/8);n.length<=s&&n.push(0),i&&(n[s]|=128>>>t%8),t+=1},e},pA=function(n){let t=ci.MODE_NUMBER,e=n,i={};i.getMode=function(){return t},i.getLength=function(o){return e.length},i.write=function(o){let a=e,l=0;for(;l+2<a.length;)o.put(s(a.substring(l,l+3)),10),l+=3;l<a.length&&(a.length-l==1?o.put(s(a.substring(l,l+1)),4):a.length-l==2&&o.put(s(a.substring(l,l+2)),7))};let s=function(o){let a=0;for(let l=0;l<o.length;l+=1)a=a*10+r(o.charAt(l));return a},r=function(o){if("0"<=o&&o<="9")return o.charCodeAt(0)-48;throw"illegal char :"+o};return i},mA=function(n){let t=ci.MODE_ALPHA_NUM,e=n,i={};i.getMode=function(){return t},i.getLength=function(r){return e.length},i.write=function(r){let o=e,a=0;for(;a+1<o.length;)r.put(s(o.charAt(a))*45+s(o.charAt(a+1)),11),a+=2;a<o.length&&r.put(s(o.charAt(a)),6)};let s=function(r){if("0"<=r&&r<="9")return r.charCodeAt(0)-48;if("A"<=r&&r<="Z")return r.charCodeAt(0)-65+10;switch(r){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+r}};return i},gA=function(n){let t=ci.MODE_8BIT_BYTE,e=n,i=el.stringToBytes(n),s={};return s.getMode=function(){return t},s.getLength=function(r){return i.length},s.write=function(r){for(let o=0;o<i.length;o+=1)r.put(i[o],8)},s},xA=function(n){let t=ci.MODE_KANJI,e=n,i=el.stringToBytes;(function(o,a){let l=i(o);if(l.length!=2||(l[0]<<8|l[1])!=a)throw"sjis not supported."})("\u53CB",38726);let s=i(n),r={};return r.getMode=function(){return t},r.getLength=function(o){return~~(s.length/2)},r.write=function(o){let a=s,l=0;for(;l+1<a.length;){let c=(255&a[l])<<8|255&a[l+1];if(33088<=c&&c<=40956)c-=33088;else if(57408<=c&&c<=60351)c-=49472;else throw"illegal char at "+(l+1)+"/"+c;c=(c>>>8&255)*192+(c&255),o.put(c,13),l+=2}if(l<a.length)throw"illegal char at "+(l+1)},r},w_=function(){let n=[],t={};return t.writeByte=function(e){n.push(e&255)},t.writeShort=function(e){t.writeByte(e),t.writeByte(e>>>8)},t.writeBytes=function(e,i,s){i=i||0,s=s||e.length;for(let r=0;r<s;r+=1)t.writeByte(e[r+i])},t.writeString=function(e){for(let i=0;i<e.length;i+=1)t.writeByte(e.charCodeAt(i))},t.toByteArray=function(){return n},t.toString=function(){let e="";e+="[";for(let i=0;i<n.length;i+=1)i>0&&(e+=","),e+=n[i];return e+="]",e},t},vA=function(){let n=0,t=0,e=0,i="",s={},r=function(a){i+=String.fromCharCode(o(a&63))},o=function(a){if(a<0)throw"n:"+a;if(a<26)return 65+a;if(a<52)return 97+(a-26);if(a<62)return 48+(a-52);if(a==62)return 43;if(a==63)return 47;throw"n:"+a};return s.writeByte=function(a){for(n=n<<8|a&255,t+=8,e+=1;t>=6;)r(n>>>t-6),t-=6},s.flush=function(){if(t>0&&(r(n<<6-t),n=0,t=0),e%3!=0){let a=3-e%3;for(let l=0;l<a;l+=1)i+="="}},s.toString=function(){return i},s},yA=function(n){let t=n,e=0,i=0,s=0,r={};r.read=function(){for(;s<8;){if(e>=t.length){if(s==0)return-1;throw"unexpected end of file./"+s}let l=t.charAt(e);if(e+=1,l=="=")return s=0,-1;if(l.match(/^\s$/))continue;i=i<<6|o(l.charCodeAt(0)),s+=6}let a=i>>>s-8&255;return s-=8,a};let o=function(a){if(65<=a&&a<=90)return a-65;if(97<=a&&a<=122)return a-97+26;if(48<=a&&a<=57)return a-48+52;if(a==43)return 62;if(a==47)return 63;throw"c:"+a};return r},_A=function(n,t){let e=n,i=t,s=new Array(n*t),r={};r.setPixel=function(c,h,f){s[h*e+c]=f},r.write=function(c){c.writeString("GIF87a"),c.writeShort(e),c.writeShort(i),c.writeByte(128),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(255),c.writeByte(255),c.writeByte(255),c.writeString(","),c.writeShort(0),c.writeShort(0),c.writeShort(e),c.writeShort(i),c.writeByte(0);let h=2,f=a(h);c.writeByte(h);let u=0;for(;f.length-u>255;)c.writeByte(255),c.writeBytes(f,u,255),u+=255;c.writeByte(f.length-u),c.writeBytes(f,u,f.length-u),c.writeByte(0),c.writeString(";")};let o=function(c){let h=c,f=0,u=0,d={};return d.write=function(p,v){if(p>>>v)throw"length over";for(;f+v>=8;)h.writeByte(255&(p<<f|u)),v-=8-f,p>>>=8-f,u=0,f=0;u=p<<f|u,f=f+v},d.flush=function(){f>0&&h.writeByte(u)},d},a=function(c){let h=1<<c,f=(1<<c)+1,u=c+1,d=l();for(let b=0;b<h;b+=1)d.add(String.fromCharCode(b));d.add(String.fromCharCode(h)),d.add(String.fromCharCode(f));let p=w_(),v=o(p);v.write(h,u);let x=0,m=String.fromCharCode(s[x]);for(x+=1;x<s.length;){let b=String.fromCharCode(s[x]);x+=1,d.contains(m+b)?m=m+b:(v.write(d.indexOf(m),u),d.size()<4095&&(d.size()==1<<u&&(u+=1),d.add(m+b)),m=b)}return v.write(d.indexOf(m),u),v.write(f,u),v.flush(),p.toByteArray()},l=function(){let c={},h=0,f={};return f.add=function(u){if(f.contains(u))throw"dup key:"+u;c[u]=h,h+=1},f.size=function(){return h},f.indexOf=function(u){return c[u]},f.contains=function(u){return typeof c[u]<"u"},f};return r},bA=function(n,t,e){let i=_A(n,t);for(let a=0;a<t;a+=1)for(let l=0;l<n;l+=1)i.setPixel(l,a,e(l,a));let s=w_();i.write(s);let r=vA(),o=s.toByteArray();for(let a=0;a<o.length;a+=1)r.writeByte(o[a]);return r.flush(),"data:image/gif;base64,"+r},S_=el,gR=el.stringToBytes;var Ge=n=>document.querySelector(n),T_=async(n,t)=>new Uint8Array(await new Response(new Blob([n]).stream().pipeThrough(t)).arrayBuffer());async function A_(n){let t=JSON.stringify([1,n.name,n.pace,n.start??600,n.loop?1:0,...n.stops.map(s=>[Math.round(s[0]*10),Math.round(s[1]*10),s[2],s[3]||0])]),e=await T_(new TextEncoder().encode(t),new CompressionStream("deflate-raw")),i="";for(let s of e)i+=String.fromCharCode(s);return btoa(i).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}var I1=(n,t,e,i)=>Number.isFinite(+n)?Math.min(e,Math.max(t,+n)):i,Cd=(n,t)=>String(n??"").replace(/[\u0000-\u001f]/g," ").trim().slice(0,80)||t;async function Rd(n){let t=String(n).match(/(?:#w=|^\s*)([\w-]{12,})\s*$/);if(!t)return null;try{let e=Uint8Array.from(atob(t[1].replace(/-/g,"+").replace(/_/g,"/")),r=>r.charCodeAt(0)),i=JSON.parse(new TextDecoder().decode(await T_(e,new DecompressionStream("deflate-raw"))));if(!Array.isArray(i)||i[0]!==1)return null;let s=i.slice(5,45).filter(r=>Array.isArray(r)&&Number.isFinite(r[0])&&Number.isFinite(r[1]));return{name:Cd(i[1],"Walk"),pace:Math.round(I1(i[2],0,3,1)),start:Math.round(I1(i[3],0,1439,600)),loop:!!i[4],stops:s.map(r=>[r[0]/10,r[1]/10,Cd(r[2],"Stop"),I1(r[3],0,240,0)])}}catch{return null}}function E_(n,t){let e=new DOMParser().parseFromString(n,"application/xml"),i=f=>[...e.getElementsByTagName(f)],s=(f,u)=>f.getElementsByTagName(u)[0]?.textContent||"",r=i("wpt");if(r.length||(r=i("rtept")),!r.length)return null;let o=f=>t(+f.getAttribute("lat"),+f.getAttribute("lon")),a=r.slice(0,40).map(f=>{let u=o(f),d=s(f,"desc").match(/Stay (\d+) min/);return u&&[+u[0].toFixed(1),+u[1].toFixed(1),Cd(s(f,"name").replace(/^([A-Z]|\d+) /,""),"Stop"),d?Math.min(240,+d[1]):0]}).filter(Boolean);if(!a.length)return null;let l=i("trkpt"),c=l.length&&o(l[l.length-1]),h=!!c&&a.length>1&&Math.hypot(c[0]-a[0][0],c[1]-a[0][1])<60&&Math.hypot(c[0]-a.at(-1)[0],c[1]-a.at(-1)[1])>80;return{name:Cd(s(i("metadata")[0]||i("trk")[0]||e.documentElement,"name"),"Walk"),pace:1,start:600,loop:h,stops:a}}var L1=(n,t)=>{Ge("#sh2").textContent=n,Ge("#shp").textContent=t,Ge("#sharebox").classList.add("on"),Ge("#qr").style.display="none";for(let e of["#shcopy","#shsend","#shin","#shfile","#shadd"])Ge(e).style.display="none";Ge("#sherr").textContent=""},C_=async n=>{try{await navigator.clipboard.writeText(n),Ge("#shcopy").textContent="Copied"}catch{Ge("#shin").style.display="",Ge("#shin").value=n,Ge("#shin").select(),Ge("#shcopy").textContent="Press and hold the text to copy"}setTimeout(()=>Ge("#shcopy").textContent="Copy the link",2500)},N1=async n=>location.origin+location.pathname+"#w="+await A_(n);async function D1(n){let t=await N1(n);L1("Send "+n.name,"");let e=Ge("#qr");if(t.length<1100){let i=S_(0,"L");i.addData(t),i.make();let s=i.getModuleCount(),r=Math.max(3,Math.floor(480/(s+8)));e.width=e.height=(s+8)*r;let o=e.getContext("2d");o.fillStyle="#fff",o.fillRect(0,0,e.width,e.height),o.fillStyle="#000";for(let a=0;a<s;a++)for(let l=0;l<s;l++)i.isDark(a,l)&&o.fillRect((l+4)*r,(a+4)*r,r,r);e.style.display="",Ge("#shp").textContent="Point the camera of the other device at this code, or send it the link."}else Ge("#shp").textContent="This walk is too long for a scannable code, so send the link instead.";Ge("#shcopy").style.display="",Ge("#shcopy").onclick=()=>C_(t),navigator.share&&(Ge("#shsend").style.display="",Ge("#shsend").onclick=()=>navigator.share({title:n.name,url:t}).catch(()=>{}))}function U1(n,t){L1("Bring in a walk","Paste a walk link, or choose a GPX file saved by this app.");for(let i of["#shin","#shfile","#shadd"])Ge(i).style.display="";Ge("#shin").value="";let e=()=>Ge("#sherr").textContent="No walk found in that. Copy the whole link and try again.";Ge("#shadd").onclick=async()=>{let i=await Rd(Ge("#shin").value);if(!i||!i.stops.length)return e();Fc(),n(i)},Ge("#shfile input").onchange=async i=>{let s=i.target.files[0];if(i.target.value="",!s)return;let r=null;try{r=E_(await s.text(),t)}catch{}if(!r){Ge("#sherr").textContent="No stops found in that file.";return}Fc(),n(r)}}async function F1(n){L1(n.name+" has arrived","It is saved with your walks, under Map. If you use the Home Screen app, that keeps its own list: copy the link, then in the app open Map, Settings, Bring in a walk.");let t=await N1(n);Ge("#shcopy").style.display="",Ge("#shcopy").onclick=()=>C_(t)}var Fc=()=>{Ge("#sharebox").classList.remove("on"),Ge("#shin").blur()};var H1={};ys(H1,{blob:()=>B1,check:()=>nl,get:()=>O1,ready:()=>z1,saveAll:()=>G1,state:()=>Jn,tidy:()=>V1});var gs={"bikes.bin":["bikes.75842d2e.bin",187190,"b"],"core00.bin":["core00.8c178afb.bin",89840,"b"],"core01.bin":["core01.b4a1c8ae.bin",85442,"b"],"core02.bin":["core02.1d89b923.bin",168961,"b"],"core03.bin":["core03.a0020de9.bin",196071,"b"],"core04.bin":["core04.0f82d907.bin",169449,"b"],"core05.bin":["core05.51a66a15.bin",201072,"b"],"core06.bin":["core06.8e958ccd.bin",185543,"b"],"core07.bin":["core07.0dc07b1d.bin",173449,"b"],"core08.bin":["core08.ec85ce7e.bin",133111,"b"],"core09.bin":["core09.d26c33dc.bin",158527,"b"],"core10.bin":["core10.204aebc3.bin",155591,"b"],"core11.bin":["core11.5578b663.bin",150521,"b"],"core12.bin":["core12.70336ae7.bin",110202,"b"],"core13.bin":["core13.62d1fe24.bin",65695,"b"],"core14.bin":["core14.ee221ed4.bin",64876,"b"],"core15.bin":["core15.93f269b2.bin",109152,"b"],"core16.bin":["core16.43330712.bin",127935,"b"],"core17.bin":["core17.2e927aac.bin",245368,"b"],"core18.bin":["core18.198c8776.bin",200644,"b"],"core19.bin":["core19.c38da8a1.bin",228052,"b"],"core20.bin":["core20.aca36a79.bin",231221,"b"],"core21.bin":["core21.51118b58.bin",205960,"b"],"core22.bin":["core22.6aa3ddfe.bin",155365,"b"],"core23.bin":["core23.12797152.bin",122173,"b"],"core24.bin":["core24.9bb229f6.bin",128396,"b"],"core25.bin":["core25.fce37105.bin",118221,"b"],"core26.bin":["core26.59468241.bin",88101,"b"],"core27.bin":["core27.fd354769.bin",49207,"b"],"core28.bin":["core28.9ff442c6.bin",44570,"b"],"core29.bin":["core29.d663cc61.bin",487162,"b"],"core30.bin":["core30.eabd44ac.bin",999329,"b"],"core31.bin":["core31.825ae1ed.bin",1052062,"b"],"core32.bin":["core32.81bf3166.bin",895794,"b"],"core33.bin":["core33.e9c20c5e.bin",740883,"b"],"core34.bin":["core34.c941b716.bin",605457,"b"],"core35.bin":["core35.559d51ad.bin",293984,"b"],"core36.bin":["core36.eb7752ac.bin",544355,"b"],"dirs.bin":["dirs.f045420f.bin",477817,"b"],"head.json":["head.3df7f4df.json",143942,"b"],"k0_0.bin":["k0_0.db0555b7.bin",60419,"b"],"k0_1.bin":["k0_1.c2709ba0.bin",106770,"b"],"k0_2.bin":["k0_2.1588af63.bin",84134,"b"],"k10_3.bin":["k10_3.fd5f5504.bin",66757,"b"],"k10_4.bin":["k10_4.91982b8c.bin",67436,"b"],"k10_5.bin":["k10_5.f226c65b.bin",54598,"b"],"k10_6.bin":["k10_6.79b931fa.bin",7098,"b"],"k10_7.bin":["k10_7.b7def48e.bin",55067,"b"],"k10_8.bin":["k10_8.672684a0.bin",12742,"b"],"k10_9.bin":["k10_9.783f00e8.bin",157,"b"],"k11_4.bin":["k11_4.f58df47d.bin",155,"b"],"k11_5.bin":["k11_5.c336f115.bin",3125,"b"],"k1_0.bin":["k1_0.2ec6a165.bin",113881,"b"],"k1_1.bin":["k1_1.1ce15dc3.bin",69321,"b"],"k1_2.bin":["k1_2.b2879706.bin",153201,"b"],"k1_5.bin":["k1_5.cbe869d3.bin",1666,"b"],"k1_6.bin":["k1_6.cc11b123.bin",2806,"b"],"k1_7.bin":["k1_7.640ff3c5.bin",71,"b"],"k2_0.bin":["k2_0.c7e17f52.bin",154341,"b"],"k2_1.bin":["k2_1.116d72de.bin",54279,"b"],"k2_2.bin":["k2_2.e99e0a1b.bin",151350,"b"],"k2_3.bin":["k2_3.3a12ef09.bin",54338,"b"],"k2_4.bin":["k2_4.71c84918.bin",149492,"b"],"k2_5.bin":["k2_5.20e1942e.bin",135161,"b"],"k2_6.bin":["k2_6.04deaa37.bin",111630,"b"],"k2_7.bin":["k2_7.4cccf553.bin",72150,"b"],"k2_8.bin":["k2_8.27a525b1.bin",30051,"b"],"k2_9.bin":["k2_9.f1d2852e.bin",218,"b"],"k3_0.bin":["k3_0.bea1cca0.bin",157118,"b"],"k3_1.bin":["k3_1.d1ad5686.bin",151270,"b"],"k3_2.bin":["k3_2.87bb2e21.bin",164636,"b"],"k3_3.bin":["k3_3.627d2471.bin",160943,"b"],"k3_4.bin":["k3_4.e5f4d9b6.bin",147149,"b"],"k3_5.bin":["k3_5.bc2bc449.bin",166731,"b"],"k3_6.bin":["k3_6.e8347fc9.bin",175538,"b"],"k3_7.bin":["k3_7.603cac61.bin",135793,"b"],"k3_8.bin":["k3_8.919086ae.bin",134957,"b"],"k3_9.bin":["k3_9.96f53a49.bin",50870,"b"],"k4_0.bin":["k4_0.34e409cd.bin",115434,"b"],"k4_1.bin":["k4_1.f7bad094.bin",148656,"b"],"k4_2.bin":["k4_2.23c185fd.bin",122518,"b"],"k4_3.bin":["k4_3.f7c7fb2f.bin",122497,"b"],"k4_4.bin":["k4_4.7223f7fa.bin",122623,"b"],"k4_5.bin":["k4_5.e80b946e.bin",110965,"b"],"k4_6.bin":["k4_6.e815f741.bin",143572,"b"],"k4_7.bin":["k4_7.f7966135.bin",139313,"b"],"k4_8.bin":["k4_8.2004b0f5.bin",108959,"b"],"k4_9.bin":["k4_9.bfc5ed4c.bin",8447,"b"],"k5_1.bin":["k5_1.19865ab5.bin",69231,"b"],"k5_10.bin":["k5_10.b7aa8119.bin",3608,"b"],"k5_2.bin":["k5_2.af5750f6.bin",112917,"b"],"k5_3.bin":["k5_3.4b6e29df.bin",97762,"b"],"k5_4.bin":["k5_4.aedad3b4.bin",97293,"b"],"k5_5.bin":["k5_5.10311944.bin",100925,"b"],"k5_6.bin":["k5_6.74a442b6.bin",145426,"b"],"k5_7.bin":["k5_7.0bfce0b0.bin",39444,"b"],"k5_8.bin":["k5_8.947d74c3.bin",28200,"b"],"k5_9.bin":["k5_9.1f22428c.bin",1091,"b"],"k6_1.bin":["k6_1.9b739572.bin",91244,"b"],"k6_10.bin":["k6_10.f4f462f1.bin",14840,"b"],"k6_2.bin":["k6_2.6efce3d2.bin",98343,"b"],"k6_3.bin":["k6_3.076ffcf1.bin",116013,"b"],"k6_4.bin":["k6_4.7fab47f3.bin",109386,"b"],"k6_5.bin":["k6_5.a058e99e.bin",126774,"b"],"k6_6.bin":["k6_6.dff3e5c1.bin",33790,"b"],"k6_7.bin":["k6_7.b9f6fd3f.bin",31873,"b"],"k6_8.bin":["k6_8.7ae81246.bin",24661,"b"],"k6_9.bin":["k6_9.35b63ae3.bin",54918,"b"],"k7_1.bin":["k7_1.8778150d.bin",87891,"b"],"k7_10.bin":["k7_10.201a9d62.bin",76699,"b"],"k7_2.bin":["k7_2.b8429e4d.bin",143990,"b"],"k7_3.bin":["k7_3.5d195248.bin",117308,"b"],"k7_4.bin":["k7_4.5b5d18e8.bin",94305,"b"],"k7_5.bin":["k7_5.280930d8.bin",67005,"b"],"k7_6.bin":["k7_6.ecad0c03.bin",38634,"b"],"k7_7.bin":["k7_7.f5243f58.bin",100752,"b"],"k7_8.bin":["k7_8.521aa80d.bin",131381,"b"],"k7_9.bin":["k7_9.1b0834f5.bin",89966,"b"],"k8_1.bin":["k8_1.e8fb1a88.bin",19958,"b"],"k8_10.bin":["k8_10.57f91ef2.bin",20927,"b"],"k8_2.bin":["k8_2.a30e8a53.bin",112619,"b"],"k8_3.bin":["k8_3.61e49542.bin",87005,"b"],"k8_4.bin":["k8_4.cbcc7701.bin",97151,"b"],"k8_5.bin":["k8_5.7201e6ef.bin",61564,"b"],"k8_6.bin":["k8_6.aae39535.bin",51948,"b"],"k8_7.bin":["k8_7.41c1beac.bin",151132,"b"],"k8_8.bin":["k8_8.ce729bd8.bin",149234,"b"],"k8_9.bin":["k8_9.b736a9bb.bin",146622,"b"],"k9_2.bin":["k9_2.c383b7da.bin",56094,"b"],"k9_3.bin":["k9_3.de32d9b8.bin",111672,"b"],"k9_4.bin":["k9_4.15de18cd.bin",111900,"b"],"k9_5.bin":["k9_5.0a10fae8.bin",70106,"b"],"k9_6.bin":["k9_6.9b461d44.bin",27893,"b"],"k9_7.bin":["k9_7.b6b1616a.bin",127685,"b"],"k9_8.bin":["k9_8.dc9d07d6.bin",138555,"b"],"k9_9.bin":["k9_9.e8547560.bin",16707,"b"],"life.bin":["life.500f799a.bin",450360,"b"],"map.jpg":["map.180abecd.jpg",1560354,"b"],"stops.bin":["stops.8a671a31.bin",5334,"b"],"streets.bin":["streets.0607dc8c.bin",990237,"b"],"t0_0.bin":["t0_0.2fefe068.bin",508302,"b"],"t0_1.bin":["t0_1.03ec1674.bin",709134,"b"],"t0_2.bin":["t0_2.722dc372.bin",558504,"b"],"t10_3.bin":["t10_3.298878c1.bin",323847,"b"],"t10_4.bin":["t10_4.c13cd9bd.bin",334843,"b"],"t10_5.bin":["t10_5.eae2946e.bin",228657,"b"],"t10_6.bin":["t10_6.25e5f7e8.bin",24688,"b"],"t10_7.bin":["t10_7.c6b6803b.bin",241052,"b"],"t10_8.bin":["t10_8.d22e1d00.bin",120501,"b"],"t10_9.bin":["t10_9.6d15f01f.bin",301,"b"],"t11_4.bin":["t11_4.1bfc7796.bin",258,"b"],"t11_5.bin":["t11_5.e9d6a1c0.bin",19096,"b"],"t11_6.bin":["t11_6.12e0de89.bin",308,"b"],"t11_7.bin":["t11_7.6f9fa1f4.bin",409,"b"],"t1_0.bin":["t1_0.58d68103.bin",798513,"b"],"t1_1.bin":["t1_1.242e1573.bin",650189,"b"],"t1_2.bin":["t1_2.f10f9008.bin",945242,"b"],"t1_4.bin":["t1_4.cee98007.bin",604,"b"],"t1_5.bin":["t1_5.67d9c292.bin",10439,"b"],"t1_6.bin":["t1_6.9ec1c026.bin",23733,"b"],"t1_7.bin":["t1_7.f73161fb.bin",1463,"b"],"t2_0.bin":["t2_0.5402b477.bin",975066,"b"],"t2_1.bin":["t2_1.32c2787a.bin",594467,"b"],"t2_2.bin":["t2_2.bf00a64c.bin",792891,"b"],"t2_3.bin":["t2_3.b22fd763.bin",351803,"b"],"t2_4.bin":["t2_4.19f86278.bin",700523,"b"],"t2_5.bin":["t2_5.3b44dd14.bin",748174,"b"],"t2_6.bin":["t2_6.8e8f615d.bin",800037,"b"],"t2_7.bin":["t2_7.897f189e.bin",559366,"b"],"t2_8.bin":["t2_8.316c3c96.bin",117665,"b"],"t2_9.bin":["t2_9.bdc3349f.bin",766,"b"],"t3_0.bin":["t3_0.cb641511.bin",959656,"b"],"t3_1.bin":["t3_1.1b4b877c.bin",1133924,"b"],"t3_10.bin":["t3_10.5252000e.bin",52,"b"],"t3_2.bin":["t3_2.da55efcb.bin",1081036,"b"],"t3_3.bin":["t3_3.b9fd0ad0.bin",1160779,"b"],"t3_4.bin":["t3_4.f4ca966f.bin",1366738,"b"],"t3_5.bin":["t3_5.73033f45.bin",1346431,"b"],"t3_6.bin":["t3_6.0e2bbfac.bin",857549,"b"],"t3_7.bin":["t3_7.69288459.bin",520050,"b"],"t3_8.bin":["t3_8.fd6fce70.bin",694494,"b"],"t3_9.bin":["t3_9.3b9964f5.bin",391312,"b"],"t4_0.bin":["t4_0.a74a2aaa.bin",837842,"b"],"t4_1.bin":["t4_1.e97cbba5.bin",785317,"b"],"t4_10.bin":["t4_10.f3b4a11a.bin",2416,"b"],"t4_2.bin":["t4_2.82c42bde.bin",1706509,"b"],"t4_3.bin":["t4_3.258a9989.bin",1787055,"b"],"t4_4.bin":["t4_4.bd5d178b.bin",1799687,"b"],"t4_5.bin":["t4_5.1424bcdc.bin",1697928,"b"],"t4_6.bin":["t4_6.8ba6b6fb.bin",1611034,"b"],"t4_7.bin":["t4_7.278faf5d.bin",894714,"b"],"t4_8.bin":["t4_8.086523b0.bin",512422,"b"],"t4_9.bin":["t4_9.99518d4d.bin",134762,"b"],"t5_1.bin":["t5_1.708e4207.bin",554004,"b"],"t5_10.bin":["t5_10.182901e1.bin",19951,"b"],"t5_2.bin":["t5_2.abd766ba.bin",1665956,"b"],"t5_3.bin":["t5_3.70ecbd6e.bin",1968066,"b"],"t5_4.bin":["t5_4.db483448.bin",2123930,"b"],"t5_5.bin":["t5_5.37d31050.bin",2334687,"b"],"t5_6.bin":["t5_6.53a2137f.bin",1004339,"b"],"t5_7.bin":["t5_7.f1c78890.bin",303053,"b"],"t5_8.bin":["t5_8.c1461578.bin",126800,"b"],"t5_9.bin":["t5_9.4cfc9d65.bin",16208,"b"],"t6_1.bin":["t6_1.0f7270a9.bin",469759,"b"],"t6_10.bin":["t6_10.41e0eb04.bin",47079,"b"],"t6_2.bin":["t6_2.ba2c7d75.bin",1357777,"b"],"t6_3.bin":["t6_3.7e7dd0d4.bin",1120092,"b"],"t6_4.bin":["t6_4.3379c421.bin",2045333,"b"],"t6_5.bin":["t6_5.09f98102.bin",1360225,"b"],"t6_6.bin":["t6_6.9f24469b.bin",107408,"b"],"t6_7.bin":["t6_7.e98b83da.bin",383721,"b"],"t6_8.bin":["t6_8.80b28c62.bin",177401,"b"],"t6_9.bin":["t6_9.a154b7e0.bin",197553,"b"],"t7_1.bin":["t7_1.244dcfcc.bin",258676,"b"],"t7_10.bin":["t7_10.d4dd6bdd.bin",166129,"b"],"t7_2.bin":["t7_2.788b1f4f.bin",927681,"b"],"t7_3.bin":["t7_3.673140f0.bin",856628,"b"],"t7_4.bin":["t7_4.7e7c8e0b.bin",790877,"b"],"t7_5.bin":["t7_5.569e70fe.bin",206755,"b"],"t7_6.bin":["t7_6.5ac02138.bin",79684,"b"],"t7_7.bin":["t7_7.1b1c72d6.bin",424325,"b"],"t7_8.bin":["t7_8.c94fa13b.bin",710498,"b"],"t7_9.bin":["t7_9.a3f8db91.bin",312677,"b"],"t8_1.bin":["t8_1.636d579a.bin",68770,"b"],"t8_10.bin":["t8_10.0451fb29.bin",155405,"b"],"t8_2.bin":["t8_2.e4b1a33c.bin",614271,"b"],"t8_3.bin":["t8_3.0431071c.bin",636437,"b"],"t8_4.bin":["t8_4.db3e9b16.bin",380529,"b"],"t8_5.bin":["t8_5.5935f854.bin",125998,"b"],"t8_6.bin":["t8_6.996529cb.bin",121677,"b"],"t8_7.bin":["t8_7.7530bf27.bin",611006,"b"],"t8_8.bin":["t8_8.b89d48fa.bin",581774,"b"],"t8_9.bin":["t8_9.8b95d51f.bin",617339,"b"],"t9_2.bin":["t9_2.6c27d7ee.bin",227375,"b"],"t9_3.bin":["t9_3.6920c7a6.bin",485419,"b"],"t9_4.bin":["t9_4.4efaef4d.bin",477698,"b"],"t9_5.bin":["t9_5.4ca469ba.bin",104553,"b"],"t9_6.bin":["t9_6.4565e60b.bin",154839,"b"],"t9_7.bin":["t9_7.ea050650.bin",511537,"b"],"t9_8.bin":["t9_8.7b5afb55.bin",372575,"b"],"t9_9.bin":["t9_9.3ba2fc45.bin",99474,"b"]};var Id="ams-data",Pd=n=>"data/"+gs[n][0];async function R_(n){let t=Pd(n),e=null;try{e=await caches.open(Id);let s=await e.match(t);if(s)return s}catch{}let i=await fetch(t);if(!i.ok)throw new Error("Could not fetch "+n+" ("+i.status+")");return e&&e.put(t,i.clone()).catch(()=>{}),i}var O1=async(n,t)=>{let e=await R_(n);return t?e[t]():new Uint8Array(await new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())},B1=async n=>URL.createObjectURL(await(await R_(n)).blob()),P_=n=>Object.keys(gs).filter(t=>gs[t][2]=="b"||gs[t][2]==(n?"p":"a")),Jn={mb:0,have:0,busy:!1,err:""};async function nl(n){let t=P_(n);Jn.mb=t.reduce((e,i)=>e+gs[i][1],0)/1e6;try{let e=await caches.open(Id),i=new Set((await e.keys()).map(r=>r.url.split("/").pop()));Jn.have=t.reduce((r,o)=>r+(i.has(gs[o][0])?gs[o][1]:0),0)/1e6;let s=!1;for(let r of await caches.keys())r=="ams-app"&&(s=!!await(await caches.open(r)).match("./"));Jn.app=s}catch{Jn.none=!0}return Jn}var z1=()=>Jn.have>Jn.mb-.001&&Jn.app;async function G1(n,t){if(!Jn.busy){Jn.busy=!0,Jn.err="";try{navigator.storage?.persist?.().catch(()=>{}),await nl(n);let e=await caches.open(Id),i=P_(n),s=[];for(let l of i)await e.match(Pd(l))||s.push(l);let r=0,o=async()=>{for(;r<s.length;){let l=s[r++],c=await fetch(Pd(l));if(!c.ok)throw new Error(l);await e.put(Pd(l),c),Jn.have+=gs[l][1]/1e6,t()}};await Promise.all([o(),o(),o()]);let a=new Set(Object.values(gs).map(l=>l[0]));for(let l of await e.keys())a.has(l.url.split("/").pop())||await e.delete(l);await nl(n)}catch(e){Jn.err=e.name=="QuotaExceededError"?"Not enough free space":"Stopped. Press to carry on",await nl(n)}Jn.busy=!1,t()}}function V1(){try{localStorage.removeItem("ams-photo"),caches.delete("ams-photos").catch(()=>{})}catch{}navigator.onLine&&setTimeout(async()=>{try{let n=await caches.open(Id),t=new Set(Object.values(gs).map(e=>e[0]));for(let e of await n.keys())/(photo|shops|sky|alley|fronts)[^/]*$/.test(e.url)&&!t.has(e.url.split("/").pop())&&await n.delete(e)}catch{}},8e3)}var Vt=n=>document.querySelector(n),Je=(n,t,e)=>Math.min(e,Math.max(t,n)),We=(n,t,e)=>n+(t-n)*e,Kc=new URLSearchParams(location.search),Rt,$1,st={q:1,life:!0};try{let n=JSON.parse(localStorage.getItem("ams")||"{}");n.q>=0&&(st.q=n.q),st.inv=!!n.inv,st.life=n.life!==0,st.snd=!!n.snd,st.wx=n.wx|0,st.kd=n.kd?1:0}catch{}var cg=!1,Y_=()=>{try{localStorage.setItem("ams",JSON.stringify({q:st.q,inv:st.inv,life:st.life?1:0,snd:st.snd?1:0,wx:st.wx|0,kd:st.kd?1:0}))}catch{}};var I_=new URLSearchParams(location.search).get("phone"),Qe=I_!=null?I_=="1":/iPhone|iPad|iPod|Android/.test(navigator.userAgent)||/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1,vr=O1,Ho=(n,t)=>{Vt("#bar i").style.width=n*100+"%",Vt("#ltxt").textContent=t};async function wA(){st.t0=performance.now(),window.AMS={},Ho(.05,"Fetching the map of the city"),Rt=await vr("head.json","json"),Ho(.12,"Fetching the ground, trees and rooftops"),$1=new Uint8Array(Rt.coreRaw);{let n=0,t=0,e=async()=>{for(;n<Rt.coreN;){let i=n++;$1.set(await vr(`core${String(i).padStart(2,"0")}.bin`),i*Rt.corePc),Ho(.12+.38*++t/Rt.coreN,"Fetching the ground, trees and rooftops")}};await Promise.all([e(),e(),e(),e()])}Ho(.5,"Learning the streets"),st.sd=JSON.parse(new TextDecoder().decode(await vr("streets.bin"))),AMS.map=await B1("map.jpg"),Ho(.65,"Laying out the map")}var SA=n=>new Promise((t,e)=>{let i=new Image;i.onload=()=>t(i),i.onerror=e,i.src=n}),to=(n,t,e)=>new e($1.buffer,n,t),Yc=Vt("#c"),an=new nf({canvas:Yc,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:Kc.has("shot")});an.outputColorSpace=go;an.autoClear=!1;an.info.autoReset=!1;var Be=new si(68,1,.08,9e3),kn=new ha,Fd=new ha;kn.matrixAutoUpdate=!1;var xe={uTime:{value:0},uNight:{value:0},uFog:{value:6e-4},uClip:{value:-.38},uClipOn:{value:0},uShOn:{value:1},uWet:{value:0},uCloud:{value:0},uParty:{value:0},uSun:{value:new k(0,1,0)},uSunCol:{value:new k},uSky:{value:new k},uHor:{value:new k},uAmb:{value:new k},uEye:{value:new k},tLight:{value:null},tDir:{value:null},tShadow:{value:null},uShM:{value:new Bt},tRef:{value:null},uRefM:{value:new Bt},uRefOn:{value:0}},$_,xs=(n,t,e={},i={})=>new mi({vertexShader:n,fragmentShader:$_+uy+t,uniforms:Object.assign({},xe,e),side:oi,...i}),kd=Qe?1024:2048,Wo=[],Z_=[],K_=[],J_=[],Vc,yr,Wd,Ud,zc,ol,Z1,Jc=(n,t)=>[n+Rt.ox-Rt.x0,-t+Rt.oy-Rt.y0],hi={x:-455.46,z:695.6},K1=[];function j_(n,t){let e=Math.hypot(n-hi.x,t-hi.z);return e>18.5?0:.13*Math.min(6,1+Math.floor((18.5-e)/2.1))}function Ke(n,t){return qd(n,t)+j_(n,t)}function qd(n,t){let[e,i]=Jc(n,t);e=Je(e/10,0,ol-1.001),i=Je(i/10,0,Z1-1.001);let s=e|0,r=i|0,o=e-s,a=i-r,l=r*ol+s;return((zc[l]*(1-o)+zc[l+1]*o)*(1-a)+(zc[l+ol]*(1-o)+zc[l+ol+1]*o)*a)/100}function En(n,t){let[e,i]=Jc(n,t),s=e*2|0,r=i*2|0;if(e<0||i<0||s>=yr||r>=Wd)return 0;let o=Vc[r*(yr>>2)+(s>>2)]>>(s&3)*2&3;return o==3?0:o}function hg(n,t){let[e,i]=Jc(n,t),s=e*2|0,r=i*2|0;return e<0||i<0||s>=yr||r>=Wd?!1:(Vc[r*(yr>>2)+(s>>2)]>>(s&3)*2&3)==3}function _r(n,t){let[e,i]=Jc(n,t),s=e|0,r=i|0;return e<0||i<0||s>=yr>>1||r>=Wd>>1?0:Ud[r*(yr>>1)+s]*.4-3}function Fn(n,t){let e=n+Rt.ox,i=-t+Rt.oy;return n*n+t*t<(Rt.R-15)**2||e>Rt.park[0]+15&&e<Rt.park[2]-15&&i>Rt.park[1]+15&&i<Rt.park[3]-15}var al=(n,t)=>{let e=En(n,t);return e==1?_r(n,t):e==2?-.4:Ke(n,t)+.04+B0(n,t)};function J1(n,t,e){let i=new we;i.setAttribute("aP",new Hn(n,4));for(let s in t)i.setAttribute(s,new Hn(t[s],4));return i.setIndex(new Hn(e,1)),i}function TA(){let[n,t,e]=Rt.mask;yr=t,Wd=e,Vc=to(n,t*e/4,Uint8Array),Ud=to(Rt.roof[0],Rt.roof[1]*Rt.roof[2],Uint8Array),[,ol,Z1]=Rt.ter,zc=to(Rt.ter[0],ol*Z1,Int16Array),$_=`#define SHR ${kd}.
#define LOX ${(Rt.ox-Rt.x0).toFixed(1)}
#define LOY ${(Rt.oy-Rt.y0).toFixed(1)}
#define LSX ${(Rt.light[1]*2).toFixed(1)}
#define LSY ${(Rt.light[2]*2).toFixed(1)}
`;let i=new Cr(to(Rt.light[0],Rt.light[1]*Rt.light[2]*2,Uint8Array),Rt.light[1],Rt.light[2],Rs);i.minFilter=i.magFilter=Rn,i.needsUpdate=!0,xe.tLight.value=i;{let _=new Cr(new Uint8Array(1),1,1,_a);_.needsUpdate=!0,xe.tDir.value=_,vr("dirs.bin").then(g=>{let y=new Cr(g,Rt.light[1],Rt.light[2],_a);y.unpackAlignment=1,y.minFilter=y.magFilter=$e,y.needsUpdate=!0,xe.tDir.value=y}).catch(()=>{})}let s=xs(dy,py),r=xs(Mm,wm,{},{alphaToCoverage:!0}),o=Rt.C,a=(_,g)=>[Rt.x0+(_+.5)*o-Rt.ox,-(Rt.y0+(g+.5)*o-Rt.oy)];st.mk=xs(Mm,wm,{},{alphaToCoverage:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-3}),st.mb=s,st.mg=r,st.at=a;function l(_,g,y,M,w,E,P){let I=new ke(_,g),[U,D]=a(y,M);I.position.set(U,0,D),I.updateMatrixWorld(),I.matrixAutoUpdate=!1,I.frustumCulled=!1,I.renderOrder=P?0:1,kn.add(I),Wo.push({me:I,b:P,x:U,z:D,box:new pi(new k(U-o/2-45,w,D-o/2-45),new k(U+o/2+45,Math.max(E,w+1),D+o/2+45))})}{let g=[],y=[];for(let U=0;U<5600;U+=20)for(let D=0;D<5400;D+=20){let W=U+Rt.x0-Rt.ox,F=-(D+Rt.y0-Rt.oy);if(!Fn(W+20/2,F-20/2))continue;let z=!1;for(let $=-5;$<=25&&!z;$+=5)for(let nt=-5;nt<=25;nt+=5)if(En(W+$,F-nt)==2){z=!0;break}if(z)continue;let G=g.length/3;for(let[$,nt]of[[0,0],[20,0],[20,20],[0,20]])g.push(W+$,Ke(W+$,F-nt)-.13,F-nt);y.push(G,G+1,G+2,G,G+2,G+3)}let M=new we;M.setAttribute("aP",new Hn(new Float32Array(g.length/3*4).map((U,D)=>D%4==3?2:g[(D>>2)*3+D%4]*100),4)),M.setIndex(y);let w=new ke(M,r);w.frustumCulled=!1,w.renderOrder=2,kn.add(w);let E=new we,P=9e5;E.setAttribute("aP",new Hn(new Float32Array([-P,-250,-P,6,P,-250,-P,6,P,-250,P,6,-P,-250,P,6]),4)),E.setIndex([0,1,2,0,2,3]);let I=new ke(E,r);I.frustumCulled=!1,I.renderOrder=3,kn.add(I),st.far=I}let c=_=>{let g=[],y=[],M=[];for(let[E,P,I]of _){let U=E.index?E.toNonIndexed():E;U=U.clone(),I&&U.applyMatrix4(I),U.computeVertexNormals();let D=U.attributes.position.array,W=U.attributes.normal.array;for(let F=0;F<D.length;F+=3)g.push(D[F],D[F+1],D[F+2]),y.push(W[F],W[F+1],W[F+2]),M.push(...P)}let w=new we;return w.setAttribute("position",new Ot(g,3)),w.setAttribute("normal",new Ot(y,3)),w.setAttribute("color",new Ot(M,3)),w},h=(_,g,y,M=1,w=M,E=M,P=0)=>new Bt().compose(new k(_,g,y),new ln().setFromAxisAngle(new k(0,1,0),P),new k(M,w,E)),f=5,u=()=>(f=f*16807%2147483647)/2147483647,d=(_,g)=>{let y=new Gi(1,_).toNonIndexed(),M=y.attributes.position;for(let w=0;w<M.count;w++){let E=M.getX(w),P=M.getY(w),I=M.getZ(w),U=1+g*(Math.sin(E*5.1+P*3.3)*Math.cos(I*4.7+E)+.5*Math.sin(P*9+I*7));M.setXYZ(w,E*U,P*U,I*U)}return y},p=_=>{let g=_.attributes.position.array,y=_.attributes.normal.array,M=_.attributes.color.array;for(let w=0;w<g.length;w+=3)if(M[w+1]>M[w]*1.05){let E=g[w],P=(g[w+1]-.64)*1.1,I=g[w+2],U=Math.hypot(E,P,I)||1;y[w]=We(y[w],E/U,.7),y[w+1]=We(y[w+1],P/U,.7),y[w+2]=We(y[w+2],I/U,.7)}return _},v=[.115,.175,.045],x=[.13,.105,.085],m=[[new le(.013,.022,.5,7,1,!0),x,h(0,.25,0)]],b=[[0,.7,0,.25],[.15,.6,.05,.18],[-.13,.62,.1,.19],[.02,.58,-.16,.18],[-.06,.84,-.03,.16],[.1,.78,.09,.15],[-.12,.74,-.1,.16]];for(let[_,g,y,M]of b)m.push([d(2,.13),v,h(_,g,y,M,M*.86,M,u()*6)]);for(let _=0;_<4;_++){let g=_*1.7+.4;m.push([new le(.005,.01,.26,4,1,!0),x,new Bt().makeTranslation(Math.cos(g)*.055,.5,Math.sin(g)*.055).multiply(new Bt().makeRotationFromEuler(new Wn(Math.sin(g)*.42,0,-Math.cos(g)*.42)))])}let A=[[new le(.018,.022,.45,3,1,!0),x,h(0,.22,0)],[d(1,.12),v,h(0,.68,0,.31,.28,.31)]],S=(_,g,y)=>xs(Yf,Sm,{uKind:{value:_},uSway:{value:g},uHide:{value:y},uZ:{value:0}});st.hn=new ct(0,170),st.hf=new ct(170,1500),Oc("trees",to(Rt.trees[0],Rt.trees[1]*4,Float32Array),4,(_,g)=>{let y=Je(_[g+2],4,24)*(.88+.24*kc(_[g]*.37)),M=y*(_[g+3]==2?1.1:_[g+3]==0?.95:.85)*(.9+.25*kc(_[g+1]*.71));return[_[g],Ke(_[g],_[g+1]),_[g+1],y,kc(_[g]*1.3+_[g+1])*6.28,M,y,(_[g+3]+kc(_[g]*3.1)*.99)/4]},[[p(c(m)),S(0,1,st.hn),1],[p(c(A)),S(0,1,st.hf),0]],Z_,26),Oc("hboats",to(Rt.hboats[0],Rt.hboats[1]*6,Float32Array),6,(_,g)=>[_[g],-.45,_[g+1],_[g+4],-_[g+2],_[g+3],.94+.22*kc(_[g]*.77),_[g+5]],[[c(f_(h)),xs(Yf,Sm,{uKind:{value:1},uSway:{value:0},uHide:{value:new ct(0,0)},uZ:{value:1}}),1]],K_,4),u_(Rt,h,Ke,(_,g,y,M,w,E)=>{let P=[];Oc(_,new Float32Array([g,M]),2,()=>[g,y,M,1,w,1,1,0],[[c(E),S(2,0,new ct(0,0)),1]],P,90),K1.push(...P)});let T=[[new le(.045,.08,3.7,6,1,!0),[.05,.07,.06],h(0,1.85,0)],[new le(.19,.11,.42,6),[1,.8,.5],h(0,3.9,0)],[new vo(.25,.24,6),[.05,.07,.06],h(0,4.23,0)]];Oc("lamps",to(Rt.lamps[0],Rt.lamps[1]*2,Float32Array),2,(_,g)=>[_[g],Ke(_[g],_[g+1]),_[g+1],4,0,1,1,0],[[c(T),S(2,0,new ct(0,0)),1]],J_,5);{let _=[.66,.62,.55],g=[.4,.36,.32],y=[.5,.47,.41],M=qd(hi.x,hi.z),w=[];for(let z=0;z<6;z++){let G=18.5-z*2.1;w.push([new le(G,G,.5,72),z%2?g:[.44,.4,.35],h(0,.13*(z+1)-.25,0)])}let E=.78;w.push([new le(2.6,2.8,.7,40),_,h(0,E+.35,0)],[new le(1,1.85,20.3,40),_,h(0,E+10.85,0)],[new le(1.12,1,.35,40),y,h(0,E+21.1,0)]);let P=-86*Math.PI/180,I=41*Math.PI/180,U=(z,G,$)=>{let nt=new da;return nt.absarc(0,0,G,P,I,!1),nt.absarc(0,0,z,I,P,!0),new Bl(nt,{depth:$,bevelEnabled:!1,curveSegments:40}).rotateX(-Math.PI/2)};w.push([U(6.7,7.6,3.6),_,h(0,E-.3,0)],[U(6.55,7.75,.22),y,h(0,E+3.3,0)]);for(let z=0;z<11;z++){let G=We(P,I,(z+.5)/11);w.push([new se(.12,1.5,.75),y,new Bt().makeRotationY(G).multiply(h(6.68,E+1.7,0))])}let D=158*Math.PI/180,W=(z,G,$)=>[Math.cos(z)*G,$,-Math.sin(z)*G];for(let z of[-1,1]){let G=D+z*.62,$=W(G,8.6,0),nt=j_(hi.x+$[0],hi.z+$[2]),ut=new Bt().makeTranslation($[0],nt,$[2]).multiply(new Bt().makeRotationY(D)),Pt=(J,vt,It,Wt,wt=1,$t=1,qe=1)=>w.push([J,_,ut.clone().multiply(h(vt,It,Wt,wt,$t,qe))]);Pt(new le(1,1.05,1.3,28),0,.65,0),Pt(new Gi(1,2),-.1,1.72,0,.95,.42,.45),Pt(new Gi(1,2),.72,2.12,0,.42,.46,.42),Pt(new Gi(1,1),1.08,2.02,0,.2,.17,.2);for(let J of[-.24,.24])Pt(new se(.75,.18,.18),.75,1.4,J)}Oc("monument",new Float32Array([hi.x,hi.z]),2,()=>[hi.x,M,hi.z,1,0,1,1,0],[[c(w),S(2,0,new ct(0,0)),1]],K1,26);let F=(z,G,$)=>{let[nt,ut]=Jc(z,G),Pt=nt*2|0,J=ut*2|0,vt=J*(yr>>2)+(Pt>>2),It=(Pt&3)*2;Vc[vt]=Vc[vt]&~(3<<It)|1<<It;let Wt=(ut|0)*(yr>>1)+(nt|0);Ud[Wt]=Math.max(Ud[Wt],Math.ceil(($+3)/.4))};for(let z=-10;z<=10;z+=.25)for(let G=-10;G<=10;G+=.25){let $=Math.hypot(z,G),nt=Math.atan2(-G,z);if($<2.5)F(hi.x+z,hi.z+G,M+22);else if($>6.6&&$<7.7&&nt>P&&nt<I)F(hi.x+z,hi.z+G,M+4.3);else for(let ut of[-1,1]){let Pt=W(D+ut*.62,8.6,0);Math.hypot(z-Pt[0],G-Pt[2])<.9&&F(hi.x+z,hi.z+G,M+2.4)}}}Fd.add(new ke(new Pn(100,32,20),xs(my,gy,{},{side:qn,depthWrite:!1,depthTest:!1}))),Fd.children[0].frustumCulled=!1}var br=new Map,Od=0,L_=0,eo=(n,t,e)=>Math.hypot(Math.max(Math.abs(n[0]-t)-250,0),Math.max(Math.abs(n[1]-e)-250,0)),AA=()=>{let n=1e9;for(let t of Rt.tiles)br.get(t[2])?.ok||(n=Math.min(n,eo(t,N.x,N.z)));return Math.max(n,140)};function ll(){CA();let n=Qe?N.fly?2500:1650:1e6,t=Qe?2:4,e=N.x+N.vx*2,i=N.z+N.vz*2;for(let[r,o]of br)if(o.ok&&eo(o.t,e,i)>n+260){for(let a of o.c)kn.remove(a.me),a.me.geometry.dispose(),Wo.splice(Wo.indexOf(a),1);br.delete(r)}if(Od>=t)return;let s=Rt.tiles.filter(r=>!br.has(r[2])&&eo(r,e,i)<n).sort((r,o)=>eo(r,N.x,N.z)-eo(o,N.x,N.z));for(let r of s.slice(0,t-Od))EA(r)}async function EA(n){let t={t:n,ok:!1,c:[]};br.set(n[2],t),Od++;try{let e=await vr(n[2]),i=(o,a,l)=>new l(e.buffer,o,a),s=Rt.C,r=(o,a,l,c,h,f,u)=>{for(let m in o.attributes)o.attributes[m].onUpload(function(){this.array=null});o.index.onUpload(function(){this.array=null});let d=new ke(o,a),[p,v]=st.at(l,c);d.position.set(p,0,v),d.updateMatrixWorld(),d.matrixAutoUpdate=!1,d.frustumCulled=!1,d.visible=!1,d.renderOrder=u?0:1,kn.add(d);let x={me:d,b:u,x:p,z:v,box:new pi(new k(p-s/2-45,h,v-s/2-45),new k(p+s/2+45,Math.max(f,h+1),v+s/2+45))};Wo.push(x),t.c.push(x)};for(let[o,a,l,c,h,f,u,d,p,v]of n[4])r(J1(i(h,l*4,Int16Array),{aU:i(f,l*4,Uint16Array),aM:i(u,l*4,Uint8Array)},l>65535?i(d,c,Uint32Array):i(d,c,Uint16Array)),st.mb,o,a,p/100,v/100,1);for(let[o,a,l,c,h,f]of n[5])r(J1(i(h,l*4,Int16Array),{},l>65535?i(f,c,Uint32Array):i(f,c,Uint16Array)),st.mg,o,a,-2,4,0);t.ok=!0}catch{br.delete(n[2]),st.te||(st.te=1,je("Part of the city did not load. Trying again"),setTimeout(()=>st.te=0,8e3)),await new Promise(i=>setTimeout(i,2500))}Od--}var il=new Map,W1=0;function CA(){let n=Qe?300:520;for(let[s,r]of il)if(r.m&&eo(r.t,N.x,N.z)>n+200){for(let o of r.m)kn.remove(o.me),o.me.geometry.dispose();il.delete(s)}if(W1>1||N.y>160)return;let t=null,e=n;for(let s of Rt.kerb||[]){if(il.has(s[2]))continue;let r=eo(s,N.x,N.z);r<e&&(e=r,t=s)}if(!t)return;let i={t,m:null};il.set(t[2],i),W1++,vr(t[2]).then(s=>{i.m=t[3].map(([r,o,a,l,c,h])=>{let f=J1(new Int16Array(s.buffer,c,a*4),{},a>65535?new Uint32Array(s.buffer,h,l):new Uint16Array(s.buffer,h,l)),u=new ke(f,st.mk),[d,p]=st.at(r,o);return u.position.set(d,0,p),u.updateMatrixWorld(),u.matrixAutoUpdate=!1,u.frustumCulled=!1,u.visible=!1,u.renderOrder=1.5,kn.add(u),{me:u,x:d,z:p,box:new pi(new k(d-130,-3,p-130),new k(d+130,8,p+130))}})}).catch(()=>{il.delete(t[2])}).finally(()=>{W1--})}var Q_=()=>Rt.tiles.every(n=>eo(n,N.x,N.z)>210||br.get(n[2])?.ok),kc=n=>(n=Math.abs(n),n-Math.floor(n));function Oc(n,t,e,i,s,r,o){let l=new Map;for(let c=0;c<t.length;c+=e){let h=Math.floor(t[c]/250)+","+Math.floor(t[c+1]/250),f=l.get(h);f||l.set(h,f=[]),f.push(i(t,c))}for(let[c,h]of l){let[f,u]=c.split(",").map(Number),d=new Float32Array(h.length*4),p=new Float32Array(h.length*4);h.forEach((b,A)=>{d.set(b.slice(0,4),A*4),p.set(b.slice(4),A*4)});let v=new Rr(d,4),x=new Rr(p,4),m={x:(f+.5)*250,z:(u+.5)*250,m:[],box:new pi(new k(f*250-12,-2,u*250-12),new k((f+1)*250+12,o+3,(u+1)*250+12))};for(let[b,A,S]of s){let T=new bo;for(let g in b.attributes)T.setAttribute(g,b.attributes[g]);T.setAttribute("aI",v),T.setAttribute("aJ",x),T.instanceCount=h.length;let _=new ke(T,A);_.frustumCulled=!1,_.matrixAutoUpdate=!1,_.sh=S,_.visible=!1,kn.add(_),m.m.push(_)}r.push(m)}}var RA=[[-238.03,319.5,5.47,-.0358,-.9994,1.6,.52,"JUMBO",'900 104px "Avenir Next Heavy","Segoe UI Black","Arial Black",Arial,sans-serif',[.95,.66,.03],[1.7,1.35,.06],1],[-240.976,323.516,4.32,.6703,-.7421,2,.24,"SUPERMARKET",'700 100px "Avenir Next","Segoe UI",Arial,sans-serif',[.85,.85,.82],[1.1,1.1,1.05],1],[-301.717,349.182,6.34,.5056,-.8628,1.1,.66,`420
CAFE`,'800 104px "Arial Rounded MT Bold","Avenir Next","Segoe UI",Arial,sans-serif',[.98,.72,.08],[1.75,1.15,.12],1],[-301.876,349.089,6.34,-.5056,.8628,1.1,.66,`420
CAFE`,'800 104px "Arial Rounded MT Bold","Avenir Next","Segoe UI",Arial,sans-serif',[.98,.72,.08],[1.75,1.15,.12],1],[-303.462,348.879,3.87,.5056,-.8628,.3,1.3,`C
O
F
F
E
E
S
H
O
P`,'800 104px "Arial Rounded MT Bold","Avenir Next","Segoe UI",Arial,sans-serif',[.98,.72,.08],[1.75,1.15,.12],1],[-303.64,348.775,3.87,-.5056,.8628,.3,1.3,`C
O
F
F
E
E
S
H
O
P`,'800 104px "Arial Rounded MT Bold","Avenir Next","Segoe UI",Arial,sans-serif',[.98,.72,.08],[1.75,1.15,.12],1],[-299.542,350.944,3.98,.5056,-.8628,.56,.14,"THE BOTTLE",'800 104px "Arial Rounded MT Bold","Avenir Next","Segoe UI",Arial,sans-serif',[.9,.9,.88],[1.3,1.3,1.25],1],[-299.627,350.894,3.98,-.5056,.8628,.56,.14,"THE BOTTLE",'800 104px "Arial Rounded MT Bold","Avenir Next","Segoe UI",Arial,sans-serif',[.9,.9,.88],[1.3,1.3,1.25],1],[-302.074,350.144,2.97,-.8628,-.5056,3.3,.3,"420 COFFEESHOP 420",'700 104px "Clarendon","Rockwell",Georgia,"Times New Roman",serif',[.03,.06,.02],[.02,.05,.01],0],[-262.158,201.818,4.34,-.5178,-.8555,2.28,.44,"McDonald's",'800 104px "Arial Rounded MT Bold","Avenir Next","Segoe UI",Arial,sans-serif',[.92,.92,.9],[1.45,1.42,1.32],1],[-264.026,198.565,5.59,-.5178,-.8555,1.06,.15,"PURMEREND",'700 104px Georgia,"Times New Roman",serif',[.07,.07,.07],[.02,.02,.02],0],[-262.918,200.466,3.2,-.5178,-.8555,.17,.1,"72",'700 100px "Avenir Next","Segoe UI",Arial,sans-serif',[.85,.85,.83],[.12,.12,.12],0],[-265.139,196.854,3.2,-.5178,-.8555,.17,.1,"70",'700 100px "Avenir Next","Segoe UI",Arial,sans-serif',[.85,.85,.83],[.12,.12,.12],0],[-260.931,203.208,5.15,.8555,-.5178,.54,.12,"McDonald's",'800 104px "Arial Rounded MT Bold","Avenir Next","Segoe UI",Arial,sans-serif',[.9,.62,.05],[1.5,1.05,.12],1],[-260.998,203.097,5.15,-.8555,.5178,.54,.12,"McDonald's",'800 104px "Arial Rounded MT Bold","Avenir Next","Segoe UI",Arial,sans-serif',[.9,.62,.05],[1.5,1.05,.12],1],[-264.882,196.681,5.78,.8555,-.5178,.54,.12,"McDonald's",'800 104px "Arial Rounded MT Bold","Avenir Next","Segoe UI",Arial,sans-serif',[.9,.62,.05],[1.5,1.05,.12],1],[-264.949,196.569,5.78,-.8555,.5178,.54,.12,"McDonald's",'800 104px "Arial Rounded MT Bold","Avenir Next","Segoe UI",Arial,sans-serif',[.9,.62,.05],[1.5,1.05,.12],1],[-238.855,320.884,6.1,.6703,-.7421,.6,.17,"DAMRAK",'600 92px "Avenir Next","Segoe UI",Arial,sans-serif',[.85,.85,.85],[.1,.1,.12],0],[-542.7,720.95,33.95,-.9971,-.0758,21.2,2.5,"PEEK & CLOPPENBURG",'700 96px "Avenir Next","Century Gothic","Segoe UI",Arial,sans-serif',[.035,.04,.045],[1.75,1.8,1.8],1],[-541.03,712.24,6.85,-.9971,-.0758,12.2,1.2,"PEEK & CLOPPENBURG",'700 96px "Avenir Next","Century Gothic","Segoe UI",Arial,sans-serif',[.5,.48,.43],[1.35,1.6,1.65],1],[-541.02,712.17,19.02,-.9971,-.0758,10.6,1.05,"MADAME TUSSAUDS",'700 104px Georgia,"Times New Roman",serif',[.8,.6,.14],[.1,.075,.03],0],[-523.83,712.93,5.44,-.9971,-.0758,6.2,.56,"MADAME TUSSAUDS",'700 104px Georgia,"Times New Roman",serif',[.78,.58,.14],[1.3,.85,.28],0],[-679.058,1260.584,3.035,.4302,.9027,.26,.17,"De",'italic 700 118px "Snell Roundhand","Segoe Script","Brush Script MT","Dancing Script",cursive',[.62,.36,.1],[.95,.55,.16],1.5],[-679.058,1260.584,2.885,.4302,.9027,.84,.2,"Dampkring",'italic 700 118px "Snell Roundhand","Segoe Script","Brush Script MT","Dancing Script",cursive',[.62,.36,.1],[.95,.55,.16],1.5],[-679.058,1260.584,2.735,.4302,.9027,.36,.075,"COFFEESHOP",'700 100px Georgia,"Times New Roman",serif',[.55,.5,.4],[.7,.6,.4],1.5],[-163.95,208.35,28.75,-.7,-.714,9.6,2,"VICTORIA",'700 112px Rockwell,"Roboto Slab",Georgia,"Times New Roman",serif',[.6,.17,.055],[1.5,.5,.18],1.5],[-165.15,207.15,26.85,-.7,-.714,5.4,1.45,"HOTEL",'700 112px Rockwell,"Roboto Slab",Georgia,"Times New Roman",serif',[.6,.17,.055],[1.5,.5,.18],1.5],[-152.88,215.81,17.62,.04,-1,2.3,.42,"HOTEL",'700 110px Georgia,"Times New Roman",serif',[.62,.44,.12],[.1,.045,.01],1.5],[-154.39,212.62,17.62,-.66,-.75,2.9,.4,"VICTORIA",'700 110px Georgia,"Times New Roman",serif',[.62,.44,.12],[.1,.045,.01],1.5],[-198.67,401.15,9.86,-.553,.833,5.2,1,"The Grasshopper",'italic 600 118px "Snell Roundhand","Segoe Script","Brush Script MT","Dancing Script",cursive',[.8,.8,.76],[.92,1.15,1.5],1],[-198.62,401.18,13.86,-.553,.833,13.6,1.05,"\u201EDE COST GAET VOOR DE BAET UYT.\u201D",'500 92px "Hoefler Text","Palatino Linotype",Palatino,Georgia,serif',[.035,.03,.025],[.012,.03,.014],0],[-200.28,410.35,14.42,.832,.555,4.6,.6,"\u201EOMNIBUS IDEM\u201D",'500 92px "Hoefler Text","Palatino Linotype",Palatino,Georgia,serif',[.035,.03,.025],[.012,.03,.014],0],[-200.25,410.3,6,.832,.555,4.6,.62,"THE GRASSHOPPER",'800 92px "Avenir Next","Segoe UI",Arial,sans-serif',[.1,.42,.13],[.1,1.6,.22],1],[-449.75,650.5,20.75,.766,.643,14.2,1.95,"DE BIJENKORF",'900 100px "Avenir Next","Montserrat","Segoe UI Black","Arial Black",Arial,sans-serif',[.92,.92,.9],[1.35,1.35,1.3],2],[-411.6,704.7,23.35,-.6,.8,23,1.55,"GRAND HOTEL KRASNAPOLSKY",'600 92px "Avenir Next","Century Gothic","Segoe UI",Arial,sans-serif',[.78,.78,.75],[1.4,1.15,.75],3],[-390.51,1396.14,6.13,-.9095,-.4158,5.7,.62,"THEATER TUSCHINSKI",'800 92px "Copperplate","Avenir Next Condensed","Segoe UI",Arial,sans-serif',[.7,.5,.14],[1.35,.85,.25],3],[-389.97,1394.96,5.13,-.9095,-.4158,2.3,.5,"PATH\xC9",'800 92px "Avenir Next","Segoe UI",Arial,sans-serif',[.8,.6,.18],[1.6,1.1,.35],3]],N_={};function PA(){for(let[n,t,e,i,s,r,o,a,l,c,h,f]of RA){let u=f>1?e+Ke(n,t):e,d=a+l+(r/o).toFixed(2)+!!f,p=N_[d];if(!p){let _=document.createElement("canvas"),g=Math.min(1024/r,1024/o),y=a.split(`
`);_.width=Math.round(g*r),_.height=Math.round(g*o);let M=_.getContext("2d");M.font=l,M.textAlign="center",M.textBaseline="middle";let w=Math.min(_.width*.9766/Math.max(...y.map(P=>M.measureText(P).width)),_.height*.86/110/y.length);M.translate(_.width/2,_.height/2),M.scale(w,w);let E=()=>y.forEach((P,I)=>M.fillText(P,0,(I-(y.length-1)/2)*_.height/w/y.length*.97));f&&(M.shadowColor="#0f0",M.shadowBlur=26*w,M.fillStyle="#0f0",E(),M.shadowBlur=0),M.fillStyle="#fff",M.globalCompositeOperation="source-over",E(),p=N_[d]=new Js(_),p.anisotropy=an.capabilities.getMaxAnisotropy()}let v=new we,x=_=>[n+i*r/2*_,t+s*r/2*_],[m,b]=x(-1),[A,S]=x(1);v.setAttribute("position",new Ot([m,u-o/2,b,A,u-o/2,S,A,u+o/2,S,m,u+o/2,b],3)),v.setAttribute("uv",new Ot([0,0,1,0,1,1,0,1],2)),v.setIndex([0,1,2,0,2,3]);let T=new ke(v,xs("varying vec3 vW;varying vec2 vT;void main(){vW=position;vT=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}","varying vec3 vW;varying vec2 vT;uniform sampler2D tA;uniform vec3 uD,uG2;void main(){clipit(vW);vec4 t=texture2D(tA,vT);float core=t.r,halo=max(t.a-core,0.);float a=mix(core,max(core,halo*.55),uNight);if(a<.03)discard;vec3 day=uD*(uAmb*.95+uSunCol*.2);vec3 c=mix(day,uG2*mix(.45,1.,core),uNight);gl_FragColor=vec4(tone(fogit(c,vW)),a);}",{tA:{value:p},uD:{value:new k(...c)},uG2:{value:new k(...h)}},{transparent:!0,depthWrite:!1,side:oi}));T.frustumCulled=!1,T.renderOrder=6,T.box=new Er(new k(n,u,t),r),kn.add(T),tb.push(T)}}var tb=[],wi=+(Kc.get("t")||(Qe?17.5:21.4)),ki=wi;function IA(){let n=(wi-13.6)/24*Math.PI*2,t=.33,e=.914,i=Math.sin(e)*Math.sin(t)+Math.cos(e)*Math.cos(t)*Math.cos(n),s=-Math.cos(t)*Math.sin(n),r=Math.cos(e)*Math.sin(t)-Math.sin(e)*Math.cos(t)*Math.cos(n),o=xe.uSun.value.set(s,i,-r).normalize(),a=o.y,l=Je((a+.09)/.28,0,1),c=Math.exp(-(((a-.03)/.13)**2));xe.uNight.value=1-Je((a+.1)/.15,0,1);let h=Je((a+.02)/.2,0,1);xe.uSunCol.value.set(2.5,We(1.15,2.25,h),We(.45,1.9,h)).multiplyScalar(Je((a+.015)/.09,0,1)),xe.uSky.value.set(We(.006,.1,l),We(.01,.25,l),We(.028,.6,l)).lerp(new k(.16,.2,.42),c*.5),xe.uHor.value.set(We(.03,.5,l),We(.03,.63,l),We(.052,.78,l)).lerp(new k(1.05,.52,.26),c*.62),xe.uAmb.value.set(We(.03,.62,l),We(.036,.72,l),We(.062,.88,l)).lerp(new k(.5,.4,.44),c*.45);let f=Ue.c,u=Ue.r;if(xe.uCloud.value=f,xe.uWet.value=Ue.w,f>.001){xe.uSunCol.value.multiplyScalar(1-.96*f);let d=We(.022,We(.56,.42,u),l),p=new k(d*.97,d,d*1.05);xe.uSky.value.lerp(p,f),xe.uHor.value.lerp(p.multiplyScalar(1.12),f);let v=We(.045,We(1.15,.9,u),l);xe.uAmb.value.lerp(new k(v*.95,v,v*1.06),f)}}var Ue={c:0,r:0,w:0,set(n){st.wx=n},now(){Ue.c=st.wx?1:0,Ue.r=Ue.w=st.wx==2?1:0},tick(n){let t=1-Math.exp(-n*.8);Ue.c+=((st.wx?1:0)-Ue.c)*t,Ue.r+=((st.wx==2?1:0)-Ue.r)*t,Ue.w+=((st.wx==2?1:0)-Ue.w)*(1-Math.exp(-n*(st.wx==2?.5:.12)));for(let e of["c","r","w"])Ue[e]<.004&&(Ue[e]=0);ym(Ue.r),!Ue.m&&Ue.r>0&&Ue.make(),Ue.m&&(Ue.m.visible=Ue.r>.02,Ue.m.material.uniforms.uR.value=Ue.r)},make(){let n=Qe?1100:2400,t=[],e=[],i=[];for(let o=0;o<n;o++){let a=[Math.random(),Math.random(),Math.random()];for(let[c,h]of[[-1,0],[1,0],[1,1],[-1,1]])t.push(...a),e.push(c,h);let l=o*4;i.push(l,l+1,l+2,l,l+2,l+3)}let s=new we;s.setAttribute("position",new Ot(t,3)),s.setAttribute("aQ",new Ot(e,2)),s.setIndex(i);let r=Ue.m=new ke(s,xs("attribute vec2 aQ;uniform vec3 uEye;uniform float uTime;varying float vA;varying vec3 vW;void main(){vec3 B=vec3(18.,12.,18.);float s=8.5+2.*position.y;vec3 v=vec3(.9,-s,.5);vec3 p=position*B+v*mod(uTime,60.);p=uEye+mod(p-uEye+B*.5,B)-B*.5;vec3 d=normalize(v);vec3 e=normalize(p-uEye);vec3 r=normalize(cross(d,e));float l=distance(p,uEye);p+=d*aQ.y*-.42+r*aQ.x*(.0022+.0007*l);vA=smoothstep(.5,2.,l)*(1.-smoothstep(6.,9.,l))*(1.-aQ.y*.7);vW=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}","varying float vA;varying vec3 vW;uniform float uR;void main(){if(uClipOn>.5)discard;vec3 c=uAmb*1.5+vec3(1.,.66,.34)*lightAt(vW).g*uNight*1.3+.02;gl_FragColor=vec4(tone(c),vA*.34*uR);}",{uR:{value:0}},{transparent:!0,depthWrite:!1}));r.frustumCulled=!1,r.renderOrder=20,kn.add(r)}},j1=new ri(kd,kd,{minFilter:$e,magFilter:$e});xe.tShadow.value=null;var Q1=new ri(960,540,{minFilter:Rn,magFilter:Rn}),jn=new ma(-150,150,150,-150,1,700),vi=new si;jn.matrixWorldAutoUpdate=!0;var eb,sl,nb;function LA(){let n=nb="precision highp float;"+fy+"void main(){gl_FragColor=pk(min(gl_FragCoord.z,.99999));}";eb=new mi({vertexShader:"attribute vec4 aP;void main(){gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(aP.xyz*.01,1.);}",fragmentShader:n,side:oi}),sl=t=>new mi({vertexShader:Yf.replace("cameraPosition","uEye").replace("uniform vec2 uHide;","uniform vec2 uHide;uniform vec3 uEye;"),fragmentShader:n,side:oi,uniforms:{uTime:xe.uTime,uSway:{value:t?0:1},uHide:{value:new ct(0,t?0:170)},uEye:xe.uEye,uZ:{value:t==2?1:0}}}),sl=[sl(0),sl(1),sl(2)]}var Qr=new Ks,D_=new Bt,xn=new k,Bc=(n,t,e)=>Math.hypot(Math.max(Math.abs(n.x-t)-125,0),Math.max(Math.abs(n.z-e)-125,0));function ug(n,t,e){D_.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),Qr.setFromProjectionMatrix(D_);let i=N.x,s=N.z;for(let o of Wo)o.me.visible=(e!=1||!!o.b)&&Bc(o,i,s)<t&&Qr.intersectsBox(o.box);let r=[170,1500*Hs().tree][e==2,1];for(let o of Z_){let a=Bc(o,i,s),l=a<Math.min(t,r)&&Qr.intersectsBox(o.box);o.m[0].visible=l&&a<170&&e!=2,o.m[1].visible=l&&e!=1&&(e==2||a+355>170)}for(let o of[K_,J_])for(let a of o){let l=Bc(a,i,s);a.m[0].visible=l<Math.min(t,e==1?120:700)&&Qr.intersectsBox(a.box)}for(let o of il.values())if(o.m)for(let a of o.m)a.me.visible=e==0&&N.y<150&&Bc(a,i,s)<210&&Qr.intersectsBox(a.box);for(let o of K1)o.m[0].visible=Bc(o,i,s)<t&&Qr.intersectsBox(o.box);G0(N,t,Qr,e),fm(e);for(let o of tb)o.visible=e!=1&&Math.hypot(o.box.center.x-i,o.box.center.z-s)<Math.min(t,600)&&Qr.intersectsSphere(o.box)}var NA=Qe?[{n:"Battery saver",sh:0,ref:0,d:.65,tree:.3,px:[.9,1.4]},{n:"Balanced",sh:1,ref:1,d:.9,tree:.4,px:[1.2,2.3]},{n:"Best looking",sh:1,ref:1,d:1.05,tree:.6,px:[1.6,3]}]:[{n:"Battery saver",sh:0,ref:0,d:.55,tree:.5,px:[.55,.8]},{n:"Balanced",sh:1,ref:1,d:.8,tree:.8,px:[.7,1]},{n:"Best looking",sh:1,ref:1,d:1.15,tree:1.2,px:[.85,1.25]}],Hs=()=>NA[st.q],Ui=Qe?1.8:1,$c=0;function DA(){let n=xe.uSun.value;if(!Hs().sh||n.y<.02||N.y>260||Ue.c>.98){xe.uShOn.value=0;return}xe.uShOn.value=1,xe.tShadow.value=null;let t=Qe?Je(80+(N.y-Ke(N.x,N.z))*1.5,80,220):Je(110+(N.y-Ke(N.x,N.z))*2,110,420);jn.left=jn.bottom=-t,jn.right=jn.top=t,jn.near=1,jn.far=1200,jn.updateProjectionMatrix();let e=t*2/kd*8,i=t*.55;xn.set(N.x-Math.sin(N.yaw)*i,0,N.z-Math.cos(N.yaw)*i),xn.x=Math.round(xn.x/e)*e,xn.z=Math.round(xn.z/e)*e,jn.position.copy(xn).addScaledVector(n,600),jn.lookAt(xn),jn.updateMatrixWorld(),jn.matrixWorldInverse.copy(jn.matrixWorld).invert(),ug(jn,t*2.2,1);let s=[];kn.traverse(r=>{if(r.isMesh&&r.visible){let o=r.dm||null;o||(r.geometry.attributes.aM?o=eb:r.geometry.attributes.aI&&r.sh&&(o=sl[r.material.uniforms.uZ.value?2:r.material.uniforms.uKind.value==0?0:1])),s.push([r,r.material,r.visible]),o?r.material=o:r.visible=!1}}),an.setRenderTarget(j1),an.setClearColor(16777215,1),an.clear(),an.render(kn,jn),an.setRenderTarget(null);for(let[r,o,a]of s)r.material=o,r.visible=a;xe.uShM.value.multiplyMatrices(jn.projectionMatrix,jn.matrixWorldInverse),xe.tShadow.value=j1.texture}function UA(){for(let n=0;n<=120;n+=12)for(let t=0;t<16;t++)if(En(N.x+Math.cos(t*.3927)*n,N.z+Math.sin(t*.3927)*n)==2)return!0;return!1}var q1=null,U_=0,F_=0;function FA(){if(xe.uRefOn.value=0,!Hs().ref||N.y>90||((q1===null||Math.hypot(N.x-U_,N.z-F_)>6)&&(q1=UA(),U_=N.x,F_=N.z),!q1))return;let n=-.4;xe.tRef.value=null,vi.fov=Be.fov,vi.aspect=Be.aspect,vi.near=.1,vi.far=Be.far,vi.updateProjectionMatrix(),vi.position.set(Be.position.x,2*n-Be.position.y,Be.position.z);let t=new Wn(-N.pitch,N.yaw,-(N.roll||0),"YXZ");vi.quaternion.setFromEuler(t),vi.updateMatrixWorld(),vi.matrixWorldInverse.copy(vi.matrixWorld).invert(),ug(vi,Qe?260:420,2),xe.uClipOn.value=1,st.far.visible=!1;let e=[];for(let i of Wo)!i.b&&i.me.visible&&(i.me.visible=!0);an.setRenderTarget(Q1),an.setClearColor(0,1),an.clear(),an.render(Fd,vi),an.render(kn,vi),an.setRenderTarget(null),xe.uClipOn.value=0,st.far.visible=!0,xe.tRef.value=Q1.texture,xe.uRefOn.value=1,xe.uRefM.value.multiplyMatrices(vi.projectionMatrix,vi.matrixWorldInverse)}var N={x:0,y:3,z:0,vx:0,vy:0,vz:0,yaw:0,pitch:0,fly:!1,ground:!0,bob:0,eye:1.68};function Vs(n,t,e,i=.32){if(!Fn(n,t))return!0;for(let s=0;s<8;s++){let r=n+Math.cos(s*.7854)*i,o=t+Math.sin(s*.7854)*i,a=En(r,o);if(a==2&&e<3.2||a==1&&_r(r,o)>e+.75)return!0}return!1}function io(n,t,e){let i=null;for(let s=0;s<90&&!i;s+=.5)for(let r=0;r<Math.max(1,s*8);r++){let o=n+Math.cos(r/(s*8||1)*6.283)*s,a=t+Math.sin(r/(s*8||1)*6.283)*s;if(hg(o,a)&&!Vs(o,a,Ke(o,a))){let l=0;for(let c=0;c<8;c++)En(o+Math.cos(c*.785)*1.2,a+Math.sin(c*.785)*1.2)==0&&l++;if(l>=6){i=[o,a];break}}}return i?(Ji=null,[N.x,N.z]=i,N.y=Ke(...i)+.04,N.vx=N.vy=N.vz=0,N.fly=!1,N.ground=!0,e!=null&&(N.yaw=e,N.pitch=0),!0):!1}var Qn={},kt={mx:0,my:0,lx:0,ly:0,run:0,up:0,dn:0},k_=[],so=null,Oi=!1,O_=(n,t,e=.14)=>{let i=Math.hypot(n,t);if(i<e)return[0,0];let s=Math.min(1,(i-e)/(1-e))/i;return[n*s,t*s]};function kA(n){let t=navigator.getGamepads?[...navigator.getGamepads()].filter(s=>s&&s.connected&&s.buttons.length>=12):[],e=t.find(s=>s.buttons.some(r=>r.pressed)||s.axes.some(r=>Math.abs(r)>.4))||t.find(s=>so&&s.index==so.index)||t[0];so=e||null;let i=[];if(e){for(let s=0;s<17;s++){let r=!!(e.buttons[s]&&e.buttons[s].pressed);i[s]=r&&!k_[s],k_[s]=r,r&&!Oi&&(Oi=!0,tl(!1),Vd())}!Oi&&e.axes.some(s=>Math.abs(s)>.5)&&(Oi=!0,tl(!1),Vd())}return[e,i]}var jc=()=>document.body.classList.contains("tch"),Ve=!1,ae={x:0,z:0,s:1.5};function ib(n){OA(n),od()&&!(Yt&&!Yt.live)&&Km(N,n,kt)}function OA(n){let[t,e]=kA(n);if(kt.mx=kt.my=kt.lx=kt.ly=kt.run=kt.up=kt.dn=kt.level=0,t){[kt.mx,kt.my]=O_(t.axes[0],t.axes[1]);let[s,r]=O_(t.axes[2]||0,t.axes[3]||0),o=Math.hypot(s,r);kt.lx=s*o**.6,kt.ly=r*o**.6;let a=l=>t.buttons[l]?t.buttons[l].value||+t.buttons[l].pressed:0;kt.run=a(7),kt.up=a(0),kt.dn=Math.max(a(6),a(2))}if((Qn.KeyW||Qn.ArrowUp)&&(kt.my=-1),(Qn.KeyS||Qn.ArrowDown)&&(kt.my=1),(Qn.KeyA||Qn.ArrowLeft)&&(kt.mx=-1),(Qn.KeyD||Qn.ArrowRight)&&(kt.mx=1),Qn.ShiftLeft&&(kt.run=1),Qn.Space&&(kt.up=1),Qn.KeyC&&(kt.dn=1),Ve||(v_(N,kt,n,Yt,st.inv),BA(n)),Yt&&Yt.live){if(Nc(n,kt),!Yt)return;(e[9]||e[8])&&Qi(),Ve&&X_(n,e);return}if(Yt){if(e[0]&&dr("pause"),e[1]||e[9]||e[8]){dr("stop");return}(e[4]||e[14])&&dr(e[4]?"slow":"back"),(e[5]||e[15])&&dr(e[5]?"fast":"next"),Yt&&Nc(n,kt);return}if((e[9]||e[8])&&Qi(),Ve){X_(n,e);return}if(e[2]&&Vt("#card").classList.contains("on")){fb();return}if(e[11]&&Vt("#card").classList.contains("on")){dg();return}e[3]&&(Vt("#card").classList.contains("on")?mb():fg()),e[1]&&Zc(),e[14]&&(ki-=1),e[15]&&(ki+=1),e[12]&&xb(),e[13]&&Gd((st.q+1)%3);{let s=Vt("#card").classList.contains("on");e[4]&&(s?zd(-1):ng(-1)),e[5]&&(s?zd(1):ng(1))}e[0]&&!N.fly&&N.ground&&(N.vy=4.2,N.ground=!1);let i=Be.fov/68;N.yaw-=kt.lx*2.5*i*n,N.pitch=Je(N.pitch-kt.ly*(st.inv?-1:1)*1.9*i*n,-1.5,1.5)}var Ji=null,gr=null,Ld=new k;function sb(n,t){if(Yt||Ve)return;Ld.set(n/innerWidth*2-1,1-t/innerHeight*2,.5).unproject(Be).sub(Be.position).normalize();let e=Be.position,i=null,s=e.x,r=e.z;for(let o=.4;o<(N.fly?900:160);o+=N.fly?1:.2){let a=e.x+Ld.x*o,l=e.y+Ld.y*o,c=e.z+Ld.z*o;if(!Fn(a,c))break;let h=En(a,c);if(h==1&&_r(a,c)>l){i=[s,r];break}if(l<=(h==2?-.4:Ke(a,c))){if(h==2&&!N.fly){je("That is water");return}i=[a,c];break}h!=1&&(s=a,r=c)}if(!i){je("Tap the ground to walk there");return}ab(i[0],i[1])}var rb=(n,t,e,i,s)=>{let r=Math.ceil(Math.hypot(e-n,i-t)/.4);for(let o=1;o<r;o++)if(Vs(n+(e-n)*o/r,t+(i-t)*o/r,Ke(n+(e-n)*o/r,t+(i-t)*o/r),s))return!1;return!0};function ob(n,t,e,i){let r=Math.hypot(e-n,i-t),o=Math.ceil((r*.35+50)/.5),a=Math.round(Math.min(n,e)/.5)-o,l=Math.round(Math.min(t,i)/.5)-o,c=Math.round(Math.max(n,e)/.5)+o-a,h=Math.round(Math.max(t,i)/.5)+o-l;if(c*h>25e5)return null;let f=new Float32Array(c*h).fill(1e9),u=new Int32Array(c*h).fill(-1),d=new Uint8Array(c*h),p=D=>{if(!d[D]){let W=(D%c+a)*.5,F=((D/c|0)+l)*.5,z=Ke(W,F);d[D]=Vs(W,F,z)?1:Vs(W,F,z,.6)?2:3}return d[D]>1},v=(D,W)=>{let F=Math.round(D/.5)-a,z=Math.round(W/.5)-l,G=-1,$=9;for(let nt=-3;nt<=3;nt++)for(let ut=-3;ut<=3;ut++){let Pt=(z+nt)*c+F+ut,J=Math.hypot((F+ut+a)*.5-D,(z+nt+l)*.5-W);J<$&&p(Pt)&&($=J,G=Pt)}return G},x=v(n,t),m=v(e,i);if(x<0||m<0)return null;let b=m%c,A=m/c|0,S=D=>Math.hypot(D%c-b,(D/c|0)-A),T=[],_=[],g=(D,W)=>{let F=T.length;for(T.push(W),_.push(D);F;){let z=F-1>>1;if(_[z]<=D)break;_[F]=_[z],T[F]=T[z],F=z}_[F]=D,T[F]=W},y=()=>{let D=T[0],W=_.pop(),F=T.pop(),z=T.length;if(z){let G=0;for(;;){let $=G*2+1;if($>=z||($+1<z&&_[$+1]<_[$]&&$++,_[$]>=W))break;_[G]=_[$],T[G]=T[$],G=$}_[G]=W,T[G]=F}return D};f[x]=0,g(S(x),x);let M=0,w=new Uint8Array(c*h);for(;T.length&&M++<9e5;){let D=y();if(w[D])continue;if(w[D]=1,D==m)break;let W=D%c,F=D/c|0;for(let z=-1;z<=1;z++)for(let G=-1;G<=1;G++){if(!G&&!z||W+G<1||F+z<1||W+G>=c-1||F+z>=h-1)continue;let $=D+z*c+G;if(w[$]||!p($)||G&&z&&(!p(D+G)||!p(D+z*c)))continue;let nt=f[D]+(G&&z?1.4142:1)*(d[$]==2?3:1);nt<f[$]-1e-4&&(f[$]=nt,u[$]=D,g(nt+S($),$))}}if(!w[m])return null;let E=[[e,i]];for(let D=m;D!=x;D=u[D])E.push([(D%c+a)*.5,((D/c|0)+l)*.5]);E.reverse();let P=[],I=[n,t],U=0;for(;U<E.length;){let D=U;for(let W=64;W>=1;W>>=1)for(;D+W<E.length&&rb(I[0],I[1],...E[D+W],.5);)D+=W;P.push(I=E[D]),U=D+1}return P}function ab(n,t){let e=[[n,t]];if(!N.fly){for(let s=0;s<3&&Vs(n,t,Ke(n,t));s+=.3){let r=Math.atan2(N.z-t,N.x-n);n+=Math.cos(r)*.3,t+=Math.sin(r)*.3}if(e=[[n,t]],!rb(N.x,N.z,n,t,.45)){let s=ob(N.x,N.z,n,t);if(!s){je("No way to walk there from here");return}e=s}}Ji={pts:e,i:0,free:!1,st:0,bx:N.x,bz:N.z,re:N.fly};let i=e[e.length-1];gr||(gr=new ke(new _o(.28,.4,28).rotateX(-Math.PI/2),new ua({color:16758087,transparent:!0,opacity:.9,depthTest:!0})),gr.frustumCulled=!1,gr.renderOrder=5,kn.add(gr)),gr.position.set(i[0],Ke(i[0],i[1])+.09,i[1]),gr.visible=!N.fly}function BA(n){if(!Ji){gr&&(gr.visible=!1);return}if(kt.mx||kt.my||kt.up||kt.dn||Yt||Ve){Ji=null;return}g_()&&(Ji.free=!0);let t=Ji,e=0,i=t.pts[t.i];for(let f=t.i,u=[N.x,N.z];f<t.pts.length;f++)e+=Math.hypot(t.pts[f][0]-u[0],t.pts[f][1]-u[1]),u=t.pts[f];let s=Math.hypot(i[0]-N.x,i[1]-N.z),r=t.i==t.pts.length-1;if(s<(N.fly?4:r?.35:.4)){if(r){Ji=null;return}t.i++;return}let o=(i[0]-N.x)/s,a=(i[1]-N.z)/s;if(!t.free&&s>1.5){let f=Math.atan2(-o,-a),u=((f-N.yaw+Math.PI*3)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI;N.yaw+=u*(1-Math.exp(-n*2.4)),N.fly||(N.pitch*=Math.exp(-n*.8))}let l=Math.sin(N.yaw),c=Math.cos(N.yaw),h=Je(s/(N.fly?25:.8),.35,1);if(kt.mx=(o*c-a*l)*h,kt.my=(o*l+a*c)*h,kt.run=N.fly?0:Je((e-6)/25,0,.55),N.fly?kt.level=1:s<2.5&&(kt.run=Math.min(kt.run,.08)),t.st+=n,t.st>1.5){if(Math.hypot(N.x-t.bx,N.z-t.bz)<.35){if(t.re){Ji=null;return}let f=t.pts[t.pts.length-1],u=(t.tr=(t.tr||0)+1)<4&&ob(N.x,N.z,f[0],f[1]);if(!u){Ji=null;return}t.pts=u,t.i=0}t.st=0,t.bx=N.x,t.bz=N.z}}function fg(){N.fly=!N.fly,N.fly?(N.vy=5,N.ground=!1,je(!Oi&&jc()?"Flying. Look up or down and push, or hold Up and Down":Oi?"Flying \u2014 A up, LT down, RT faster, Y to land":"Flying. Space up, C down, Shift faster, F to land")):je("Coming down"),document.body.classList.toggle("fly",N.fly),Ji=null}function lb(n){if(Ve||Yt)return;let t=Math.sin(N.yaw),e=Math.cos(N.yaw);if(N.fly){let i=Math.max(1,N.y-al(N.x,N.z)),s=We(7+i*.12,32+i*.75,kt.run)*Math.min(1,Math.hypot(kt.mx,kt.my)),r=kt.level?1:Math.cos(N.pitch),o=kt.level?0:Math.sin(N.pitch),a=Math.hypot(kt.mx,kt.my)||1,l=kt.mx/a,c=kt.my/a,h=(l*e+c*t*r)*s,f=(-l*t+c*e*r)*s,u=-c*o*s+(kt.up-kt.dn)*(6+i*.25+kt.run*18),d=1-Math.exp(-n*3.2);N.vx+=(h-N.vx)*d,N.vy+=(u-N.vy)*d,N.vz+=(f-N.vz)*d;let p=N.x+N.vx*n,v=N.z+N.vz*n;N.y=Math.min(N.y+N.vy*n,Qe?400:1400),Fn(p,N.z)||(p=N.x,N.vx=0,z_()),Fn(p,v)||(v=N.z,N.vz=0,z_());let x=(b,A)=>{let S=-9;for(let T=0;T<8;T++){let _=b+Math.cos(T*.785)*.45,g=A+Math.sin(T*.785)*.45;En(_,g)==1&&(S=Math.max(S,_r(_,g)))}return S>N.y+1.2};x(p,N.z)&&!x(N.x,N.z)&&(p=N.x,N.vx=0),x(p,v)&&!x(N.x,N.z)&&(v=N.z,N.vz=0),N.x=p,N.z=v;let m=al(N.x,N.z)+(En(N.x,N.z)==2?.6:.25);N.y<m&&(N.y=We(N.y,m,1-Math.exp(-n*14)),N.vy=Math.max(0,N.vy))}else{let i=Math.min(1,Math.hypot(kt.mx,kt.my)),s=We(1.9,7.5,kt.run)*i,r=Math.hypot(kt.mx,kt.my)||1,o=kt.mx/r,a=kt.my/r,l=(o*e+a*t)*s,c=(-o*t+a*e)*s,h=1-Math.exp(-n*(N.ground?11:2.5));N.vx+=(l-N.vx)*h,N.vz+=(c-N.vz)*h;let f=Math.max(1,Math.ceil(Math.hypot(N.vx,N.vz)*n/.15));for(let d=0;d<f;d++){let p=N.x+N.vx*n/f,v=N.z+N.vz*n/f;if(!Vs(p,v,N.y))N.x=p,N.z=v;else if(!Vs(p,N.z,N.y))N.x=p;else if(!Vs(N.x,v,N.y))N.z=v;else break}let u=al(N.x,N.z);if(En(N.x,N.z)==2&&N.y<4&&N.y<.4){N.fly=!0,N.y=.6,N.vy=4,je("You were about to get wet. Flying again.");return}N.vy-=(N.y-u>25?6:14)*n,N.vy=Math.max(N.vy,-28),N.y+=N.vy*n,N.y<=u?(N.y=N.ground?We(N.y,u,.4)<u-.3?u:We(N.y,u,1-Math.exp(-n*18)):u,N.vy<0&&(N.vy=0),N.ground=!0):N.y>u+.35?N.ground=!1:N.ground&&(N.y=We(N.y,u,1-Math.exp(-n*18))),N.bob+=Math.hypot(N.vx,N.vz)*n*1.9}}var B_=0;function z_(){performance.now()-B_>4e3&&(B_=performance.now(),je("That is the edge of the map"))}var G_;function je(n){let t=Vt("#toast");t.textContent=n,t.classList.add("on"),clearTimeout(G_),G_=setTimeout(()=>t.classList.remove("on"),2800)}var ui=[],Bd=null,no=!1;function zA(){let n=Rt.lmk;hy.forEach((t,e)=>{let[i,s]=n[e],r=t[2]=="National Monument"?qd(i,s)+23:Math.max(Ke(i,s)+7,En(i,s)==1?_r(i,s):0),o=document.createElement("div");o.className="tag",o.innerHTML=`<b>${t[2]}</b><span></span>`,Vt("#tags").appendChild(o),ui.push({x:i,z:s,y:r+3,n:t[2],yr:t[3],t:t[4],e:o,s:o.lastChild})})}var tg="",V_=0;function Xd(n,t){if(cg){let s=b1(n,t);if(s)return s}let e=1e9,i="";for(let s of Rt.lab){let r=s[3]?1.9:1,o=((s[1]-n)**2+(s[2]-t)**2)*r;o<e&&(e=o,i=s[0])}return e<48400?Rt.names[i]:""}function GA(n){let t=Be.position.x,e=Be.position.y,i=Be.position.z,s=Math.hypot(n.x-t,n.z-i),r=Math.ceil(s/3);for(let o=1;o<r;o++){let a=o/r;if(s*(1-a)<30)break;let l=We(t,n.x,a),c=We(i,n.z,a);if(En(l,c)==1&&_r(l,c)>We(e,n.y,a))return!1}return!0}var H_=[0,0],W_=0,cb=()=>{if(--W_<0){W_=24;let n=Vt("#where").getBoundingClientRect();H_=n.width&&n.top<innerHeight/2?[n.right+6,n.bottom+4]:[0,0]}return H_};function hb(){let n=innerWidth,t=innerHeight,[e,i]=cb();N0(Ve||no,Vt("#card").classList.contains("on")?st.cardL:null,!!Yt),Bd=null;let s=510,r=[];for(let a of ui){let l=Math.hypot(a.x-N.x,a.z-N.z,(a.y-N.y)*.5);xn.set(a.x,a.y,a.z).project(Be);{let h=xn.z<1&&Math.abs(xn.x)<1,f=l*(h?1:3);l<170&&f<s&&(s=f,Bd=a)}let c=N.fly?1500+N.y*2:430;a.on=!a.kept&&!Ve&&!no&&!(Yt&&!Yt.air&&l>120)&&xn.z<1&&l<c&&l>14&&Math.abs(xn.x)<.94&&Math.abs(xn.y)<.82,a.d=l,a.on&&!N.fly&&((($c+a.x|0)%4==0||a.los==null)&&(a.los=GA(a)),a.on=a.los),a.sx=(xn.x*.5+.5)*n,a.sy=(-xn.y*.5+.5)*t,a.on?r.push(a):a.e.style.opacity=0}r.sort((a,l)=>a.d-l.d);let o=[];r.forEach((a,l)=>{if(l>9||a.sx-75<e&&a.sy-26<i||nc().some(c=>Math.abs(c[0]-a.sx)<(c[2]+150)/2&&Math.abs(c[1]-a.sy)<32)||o.some(c=>Math.abs(c.sx-a.sx)<170&&Math.abs(c.sy-a.sy)<44)){a.e.style.opacity=0;return}o.push(a),a.e.style.opacity=Je(1.25-a.d/(N.fly?2600:430),.35,1),a.e.style.transform=`translate(-50%,-100%) translate(${a.sx|0}px,${a.sy|0}px)`,a.s.textContent=a.d>=1e3?(a.d/1e3).toFixed(1)+" km":Math.round(a.d/10)*10+" m"})}var Yd=()=>cg&&y1()||Bd,ub=n=>n.yr!=null;function cl(n){let t=Vt("#card"),[e,i,s]=ub(n)?[n.n,n.yr,n.t]:_1(n);Vt("#card h2").textContent=e,Vt("#card small").textContent=i,Vt("#card p").textContent=s,t.classList.add("on"),st.cardL=n,st.cardD=Math.hypot(n.x-N.x,n.z-N.z),pb(),Vt("#mark b").textContent=e,Vt("#chint").innerHTML=Oi?"<b>LB</b> <b>RB</b> other places here, <b>X</b> route here, press <b>RS</b> to jump here, <b>Y</b> save, <b>B</b> closes":jc()?"Tap another name to read about it. Tap here to close.":"<b>Q</b> other places here, <b>J</b> jump here, <b>E</b> closes",$d()}function Zc(){if(Vt("#card").classList.contains("on")){qo();return}let n=Yd();if(!n){je("Nothing to tell you about here");return}cl(n)}function fb(){let n=st.cardL;n&&(qo(),Ve||Qi(),l1(n.x,n.z,n.n))}var eg=null;addEventListener("pointerdown",n=>{eg=n.target},!0);Vt("#card").addEventListener("click",n=>{(!eg||!Vt("#card").contains(eg))&&(n.stopImmediatePropagation(),n.preventDefault())},!0);function dg(){let n=st.cardL;if(!n||Yt)return;if(!Fn(n.x,n.z)){je("That is outside the map");return}let t=ui.findIndex(e=>Math.hypot(e.x-n.x,e.z-n.z)<1);if(t>=0){Zd(t);return}qo(),Kd(()=>{db(n)})}function db(n){let{x:t,z:e}=n,i=(n.a||"").replace(/\s\d.*$/,""),s=En(t,e)==1,r=null;for(let o=0;o<=34;o+=1)for(let a=0;a<(o?28:1);a++){let l=a*.2244,c=t+Math.sin(l)*o,h=e+Math.cos(l)*o;if(!Fn(c,h)||!hg(c,h)||Vs(c,h,Ke(c,h)))continue;let f=0;for(let v=o-.5;v>0;v-=.5)En(t+Math.sin(l)*v,e+Math.cos(l)*v)==1&&(f=Math.max(f,v));let u=s?o-f:o,d=i&&Xd(c,h)==i?0:i?14:0,p=d+Math.abs(u-6)*1.2+(s?f*.9:0);(!r||p<r[0])&&(r=[p,c,h])}if(r?!io(r[1],r[2]):!io(t,e)){je("No dry land there");return}Math.hypot(N.x-t,N.z-e)>1&&(N.yaw=Math.atan2(N.x-t,N.z-e)),N.pitch=.06,je(n.n)}Vt("#cju").onclick=n=>{n.stopPropagation(),dg()};Vt("#cgo").onclick=n=>{n.stopPropagation(),fb()};function pb(){let n=st.cardL;if(!n)return;let t=Eo(n);Vt("#ckp").textContent=t?"Saved":"Save",Vt("#ckp").classList.toggle("on",t)}function mb(){let n=st.cardL;if(n){if(Ca(n),!Eo(n)&&n.c===void 0&&n.yr==null){qo();return}pb()}}Vt("#ckp").onclick=n=>{n.stopPropagation(),mb()};function qo(){Vt("#card").classList.remove("on"),st.cardL=null,$d()}function zd(n){let t=[...S1(),...ui.filter(i=>i.on&&i.d<430).map(i=>[i,i.sx])].sort((i,s)=>i[1]-s[1]).map(i=>i[0]);if(!t.length)return;let e=t.indexOf(st.cardL);cl(t[e<0?0:(e+n+t.length)%t.length])}function VA(n){let t=n.x-N.x,e=n.z-N.z,i=Math.hypot(t,e),s=((Math.atan2(-t,-e)-N.yaw+Math.PI*3)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI,r=Math.abs(s),o=r<.3?"straight ahead":r>2.5?"behind you":r<1.1?s>0?"ahead on the left":"ahead on the right":s>0?"on your left":"on your right";return(i<950?Math.max(5,Math.round(i/5)*5)+" m":(i/1e3).toFixed(1)+" km")+", "+o}function $d(){let n=Vt("#mark"),t=Vt("#card").classList.contains("on")&&!Ve&&!no&&st.cardL,e=Yd();for(let v of ui)v.e.classList.toggle("cand",!t&&v==e),v.e.classList.toggle("gone",v==t);if(w1(t||null,t?null:e),n.classList.toggle("on",!!t),!t)return;let i=innerWidth,s=innerHeight,r=ub(t)?t.y:Ke(t.x,t.z)+3.1;xn.set(t.x,r,t.z).applyMatrix4(Be.matrixWorldInverse);let o=xn.z>-.1,a=xn.x,l=xn.y;xn.set(t.x,r,t.z).project(Be);let c=(xn.x*.5+.5)*i,h=(-xn.y*.5+.5)*s,f=n.offsetWidth/2+10,u=Math.max(64,n.offsetHeight+58),d="";(o||c<f||c>i-f)&&(d=(o?a:c-i/2)<0?"l":"r",o&&(h=s*.45));{let v=jc()&&i>s?Vt("#card").getBoundingClientRect():null,x=v?v.right+f:f;v&&!d&&c<x&&(d="l"),c=d=="l"?Math.min(x,i-f):d=="r"?i-f:c}h=Je(h,u,s*.62),n.className="on "+d,n.style.transform=`translate(-50%,-100%) translate(${c|0}px,${h|0}px)`;let p=VA(t);Vt("#cdir").textContent!=p&&(Vt("#cdir").textContent=p)}function gb(n,t){let e=D0(s=>Nd(s,n,t));if(e)return cl(U0(e,Md())),!0;for(let s of ui)if(s.on&&+s.e.style.opacity>0&&Nd(s.e,n,t))return cl(s),!0;let i=T1(s=>Nd(s,n,t));return i?(cl(i),!0):st.cardL&&Nd(Vt("#mark"),n,t)?(qo(),!0):!1}var Nd=(n,t,e)=>{let i=n.getBoundingClientRect(),s=10;return i.width&&t>i.left-s&&t<i.right+s&&e>i.top-s&&e<i.bottom+s};function xb(){no=!no,document.body.classList.toggle("clean",no),no&&je("Clean view. D-pad up to bring the labels back")}function Gd(n){st.q=n,st.cap=0,Ui=Hs().px[1],Xc(),Y_(),je("Graphics: "+Hs().n)}var rl=0;function ng(n){do rl=(rl+n+ui.length)%ui.length;while(!Fn(ui[rl].x,ui[rl].z));Zd(rl)}function Zd(n){let t=ui[n];rl=n,qo(),Kd(()=>{if(n==0){ig();return}let e=t.x,i=t.z,s=null,r=bd(e,i)?40:Math.max(8,t.y-3-Ke(e,i)),o=Je(r*1.5,26,95);for(let a=20;a<=125;a+=5)for(let l=0;l<24;l++){let c=l*.2618,h=e+Math.sin(c)*a,f=i+Math.cos(c)*a;if(!hg(h,f)||!Fn(h,f)||bd(h,f))continue;let u=0;for(;u<a&&En(h-Math.sin(c)*u,f-Math.cos(c)*u)!=1;)u+=1;let d=a-u,p=0;for(let m=0;m<8;m++)En(h+Math.cos(m*.785)*3,f+Math.sin(m*.785)*3)!=1&&p++;let v=0;for(let m=0;m<8;m++)En(h+Math.cos(m*.785)*9,f+Math.sin(m*.785)*9)!=1&&v++;let x=(v<4?-25:0)-Math.max(0,o-a)*.5+Math.min(u,o)-d*.9+p*1.5-Math.abs(u-o)*.35;(!s||x>s[0])&&(s=[x,h,f])}s?io(s[1],s[2]):io(e,i),N.yaw=Math.atan2(N.x-e,N.z-i),N.pitch=Je(Math.atan2(t.y-3-N.y,Math.hypot(N.x-e,N.z-i))*.55,.02,.55)}),je(t.n)}function Kd(n){Vt("#fade").classList.add("on"),setTimeout(async()=>{n();{let t=performance.now();for(ll();!Q_()&&performance.now()-t<9e3;)await new Promise(e=>setTimeout(e,60)),ll()}setTimeout(()=>Vt("#fade").classList.remove("on"),120)},240)}function ig(){let[n,t]=[-201.63,256.35],[e,i]=[-216.33,240.64];io(n,t),N.yaw=Math.atan2(n-e,t-i),N.pitch=.06}function Vd(){let n=Oi;document.body.classList.toggle("padu",n),Vt("#keys").innerHTML=n?"<b>Y</b>fly / land<b>RT</b>faster<b>B</b>about this place<b>LB RB</b>next landmark<b>\u2630</b>map<b>\u25C4 \u25BA</b>time of day":"<b>WASD</b>move<b>mouse</b>look<b>Shift</b>faster<b>F</b>fly / land<b>E</b>about this place<b>M</b>map<b>[&nbsp;]</b>time of day"}var sg,ji=Vt("#map"),Xt=ji.getContext("2d");function Qi(){Ve=!Ve,document.body.classList.toggle("menu",Ve),Ve?(document.pointerLockElement&&document.exitPointerLock(),ae.x=N.x,ae.z=N.z,Gs=null,u1()):(Vt("#find").blur(),vb())}var Gs=null,Fi=null,Vn=null,Hc=null,Gc=!1,hl=(n,t)=>{let e=(t-4.9003)*67900,i=-(n-52.3789)*111250;if(!(Math.hypot(e,i)<25e3))return isFinite(e+i)?[e,i,1]:null;for(let s=0;s<6;s++){let[r,o]=fd(e,i);e+=(t-o)*67900,i-=(n-r)*111250}return[e,i]};function vb(){Hc!=null&&(navigator.geolocation.clearWatch(Hc),Hc=null),Vn=null,Gc=!1}function yb(){if(Vn){Fn(Vn.x,Vn.z)?rg(Vn.x,Vn.z,"You are here"):q_();return}if(!navigator.geolocation){je("This device cannot share its location");return}Gc=!0,je("Finding you"),Hc==null&&(Hc=navigator.geolocation.watchPosition(n=>{let t=hl(n.coords.latitude,n.coords.longitude);if(!t)return;let e=!Vn;Vn={x:t[0],z:t[1],r:n.coords.accuracy||20},e&&Gc&&(Gc=!1,Fn(Vn.x,Vn.z)?rg(Vn.x,Vn.z,"You are here"):q_())},n=>{Gc=!1,vb(),je(n.code==1?"Location is switched off for this app. Allow it in your browser or phone settings":"No position yet. Try again outdoors")},{enableHighAccuracy:!0,maximumAge:5e3,timeout:2e4}))}var HA=()=>new Promise((n,t)=>{if(!navigator.geolocation)return t(new Error("This device cannot share its location"));navigator.geolocation.getCurrentPosition(e=>{let i=hl(e.coords.latitude,e.coords.longitude);if(!i||!Fn(i[0],i[1])){let s=i?Math.hypot(i[0],i[1])/1e3:0,r=s?s<10?s.toFixed(1)+" km":Math.round(s)+" km":"a long way";return t(Object.assign(new Error(`You are ${r} from Centraal, outside this map`),{far:r}))}n({x:i[0],z:i[1]})},e=>t(Object.assign(new Error(e.code==1?"Location is switched off for this app. Allow it in your browser or phone settings":"No position yet. Try again outdoors"),{code:e.code})),{enableHighAccuracy:!0,maximumAge:15e3,timeout:12e3})});function q_(){let n=Math.hypot(Vn.x,Vn.z)/1e3;je(`You are ${n<10?n.toFixed(1):Math.round(n)} km from Centraal, outside this map`)}Vt("#me").onclick=()=>yb();function rg(n,t,e,i){Gs=e?{x:n,z:t,n:e}:null,Fi=[n,t],!i&&ae.s<1.6&&(ae.s=2.2)}var _b=()=>Gs&&Math.hypot(Gs.x-ae.x,Gs.z-ae.z)<12?Gs.n:null;function X_(n,t){let e=1100/ae.s*n;if(Fi){let i=1-Math.exp(-n*11);ae.x+=(Fi[0]-ae.x)*i,ae.z+=(Fi[1]-ae.z)*i,Math.hypot(Fi[0]-ae.x,Fi[1]-ae.z)<.3&&([ae.x,ae.z]=Fi,Fi=null)}if(so){(kt.mx||kt.my)&&(Fi=null,p1()),ae.x+=kt.mx*e,ae.z+=kt.my*e,ae.s=Je(ae.s*Math.exp(-kt.ly*1.6*n),.25,8),X1-=n;let i=s=>so.buttons[s]&&so.buttons[s].pressed;for(let[s,r]of[[13,()=>xd(1)],[12,()=>xd(-1)],[14,()=>vd(-1)],[15,()=>vd(1)]])i(s)&&(t[s]||X1<0)&&(X1=t[s]?.35:.08,r());t[0]&&!d1()&&gd(ae.x,ae.z,20/ae.s/.6),t[2]&&!m1()&&h1(),t[1]&&!Go()&&Qi(),t[3]&&md(),t[4]&&yd(-1),t[5]&&yd(1)}Ve&&bb()}var X1=0;function WA(n,t,e){let i=ui.findIndex(s=>Math.hypot(s.x-n,s.z-t)<1);if(!Fn(n,t)){je("That is outside the map");return}if(Qi(),i>=0){Zd(i);return}Kd(()=>db(Md().find(s=>Math.hypot(s.x-n,s.z-t)<1)||{x:n,z:t,n:e}))}function bb(){let n=ji.clientWidth,t=ji.clientHeight,e=ae.s*.6,i=Math.min(2,devicePixelRatio||1);ji.width=n*i,ji.height=t*i,Xt.setTransform(i,0,0,i,0,0),ae.x=Je(ae.x,-3300,2400),ae.z=Je(ae.z,-2400,3100),Xt.fillStyle="#24282e",Xt.fillRect(0,0,n,t);let s=l=>(l-ae.x)*e+n/2,r=l=>(l-ae.z)*e+t/2;Xt.imageSmoothingEnabled=!0,Xt.drawImage(sg,s(Rt.x0-Rt.ox),r(-(Rt.y1-Rt.oy)),(Rt.x1-Rt.x0)*e,(Rt.y1-Rt.y0)*e),g1(Xt,s,r,e,n,t),Xt.font='600 13px "Segoe UI",system-ui',Xt.textAlign="center";for(let l of ui){let c=s(l.x),h=r(l.z);c<-50||h<0||c>n+50||h>t||(Xt.fillStyle="#ffb547",Xt.beginPath(),Xt.arc(c,h,4,0,7),Xt.fill(),e>.5&&(Xt.lineWidth=3,Xt.strokeStyle="#15181c",Xt.strokeText(l.n,c,h-9),Xt.fillStyle="#fff",Xt.fillText(l.n,c,h-9)))}if(x1(Xt,s,r,e),Vn){let l=s(Vn.x),c=r(Vn.z);Xt.fillStyle="#3d8bff33",Xt.beginPath(),Xt.arc(l,c,Math.max(8,Vn.r*e),0,7),Xt.fill(),Xt.fillStyle="#3d8bff",Xt.strokeStyle="#fff",Xt.lineWidth=3,Xt.beginPath(),Xt.arc(l,c,8,0,7),Xt.fill(),Xt.stroke()}Xt.save(),Xt.translate(s(N.x),r(N.z)),Xt.rotate(-N.yaw),Xt.fillStyle="#ff4d3d",Xt.strokeStyle="#fff",Xt.lineWidth=2,Xt.beginPath(),Xt.moveTo(0,-12),Xt.lineTo(8,9),Xt.lineTo(0,5),Xt.lineTo(-8,9),Xt.closePath(),Xt.fill(),Xt.stroke(),Xt.restore();let o=Oi&&!!so;if(Vt("#pname").style.display=o?"":"none",!o)return;Xt.strokeStyle="#fff",Xt.lineWidth=2,Xt.beginPath(),Xt.arc(n/2,t/2,11,0,7),Xt.moveTo(n/2-18,t/2),Xt.lineTo(n/2-6,t/2),Xt.moveTo(n/2+6,t/2),Xt.lineTo(n/2+18,t/2),Xt.moveTo(n/2,t/2-18),Xt.lineTo(n/2,t/2-6),Xt.moveTo(n/2,t/2+6),Xt.lineTo(n/2,t/2+18),Xt.stroke();let a=Fn(ae.x,ae.z);{let l=Fi?Gs?Gs.n:Vt("#pname").textContent:a?_b()||Xd(ae.x,ae.z)||"Here":"Outside the map";Vt("#pname").textContent!=l&&(Vt("#pname").textContent=l)}}var xr=new Map,Wc=0,qc=0;ji.onpointerdown=n=>{xr.set(n.pointerId,[n.clientX,n.clientY]),ji.setPointerCapture?.(n.pointerId),xr.size==1&&(Wc=0),qc=0};ji.onpointermove=n=>{let t=xr.get(n.pointerId);if(!t)return;let e=ae.s*.6;if(xr.size==1){let i=n.clientX-t[0],s=n.clientY-t[1];Wc+=Math.abs(i)+Math.abs(s),Wc>6&&(Fi=null,ae.x-=i/e,ae.z-=s/e)}if(xr.set(n.pointerId,[n.clientX,n.clientY]),xr.size==2){Wc=99;let[i,s]=[...xr.values()],r=Math.hypot(i[0]-s[0],i[1]-s[1]);qc&&(ae.s=Je(ae.s*r/qc,.25,8)),qc=r}};ji.onpointerup=ji.onpointercancel=n=>{if(xr.size==1&&Wc<=6&&n.type=="pointerup"){let t=ji.getBoundingClientRect(),e=ae.s*.6;Gs=null,Fi=null,gd(ae.x+(n.clientX-t.left-t.width/2)/e,ae.z+(n.clientY-t.top-t.height/2)/e,22/e)}xr.delete(n.pointerId),qc=0};ji.onwheel=n=>{ae.s=Je(ae.s*Math.exp(-n.deltaY*.0012),.25,8),n.preventDefault()};addEventListener("keydown",n=>{if(n.target.id=="find"){n.code=="Escape"&&!Go()&&Qi(),n.code=="Enter"&&(Vt("#list .row")?.click(),Vt("#find").blur());return}if(n.target.tagName!="INPUT"&&!Qn[n.code]&&(Qn[n.code]=!0,(n.code=="KeyM"||n.code=="Escape"&&Ve&&!Go())&&Qi(),!Ve)){if(Yt&&!Yt.live){let t={Space:"pause",Escape:"stop",BracketLeft:"slow",BracketRight:"fast",KeyN:"next",KeyB:"back"}[n.code];t&&dr(t),n.preventDefault();return}n.code=="KeyF"&&fg(),n.code=="KeyE"&&Zc(),n.code=="KeyJ"&&dg(),n.code=="KeyQ"&&(Vt("#card").classList.contains("on")?zd(1):Zc()),n.code=="BracketLeft"&&(ki-=1),n.code=="BracketRight"&&(ki+=1),n.code=="KeyH"&&xb(),n.code=="KeyG"&&Gd((st.q+1)%3),n.code=="KeyN"&&ng(1),n.code=="Space"&&!N.fly&&N.ground&&(N.vy=4.2,N.ground=!1),["Space","ArrowUp","ArrowDown"].includes(n.code)&&n.preventDefault()}});addEventListener("keyup",n=>{Qn[n.code]=!1});addEventListener("blur",()=>{for(let n in Qn)Qn[n]=!1});Yc.onclick=()=>{!Qe&&!document.body.classList.contains("tch")&&!Ve&&!Kc.has("shot")&&Yc.requestPointerLock?.()};addEventListener("mousemove",n=>{document.pointerLockElement==Yc&&!Ve&&(N.yaw-=n.movementX*.0021,N.pitch=Je(N.pitch-n.movementY*.0021*(st.inv?-1:1),-1.5,1.5))});document.querySelectorAll("#tour button").forEach(n=>n.onclick=()=>dr(n.dataset.k));Vt("#mclose").onclick=()=>Qi();Vt("#open").onclick=()=>Qi();function og(){let n=innerWidth,t=innerHeight;an.setPixelRatio(Math.min(Ui,Qe?devicePixelRatio:1.5)),an.setSize(n,t,!1),Be.aspect=n/t,Be.updateProjectionMatrix();let e=Qe?1:Hs().ref==1?.5:1;Q1.setSize(Math.max(2,n*e|0),Math.max(2,t*e|0))}addEventListener("resize",()=>{Xc(),Ve&&Hd()});var ag=0,Y1=0,Dd=0,lg=!1,Xc=()=>{lg=!0};function Hd(){lg&&(lg=!1,og()),$c++,xe.uTime.value=performance.now()/1e3%3600;let n=Math.max(0,N.y-2);Be.position.set(N.x,N.y+(N.fly?.6:N.eye+Math.sin(N.bob*3.14)*.022*Math.min(1,Math.hypot(N.vx,N.vz)/2)),N.z),Be.rotation.set(N.pitch,N.yaw,N.roll||0,"YXZ"),Be.near=Je(.08+n*.012,.08,3),Be.updateProjectionMatrix(),Be.updateMatrixWorld(),xe.uEye.value.copy(Be.position);let t=Math.min(AA(),(Qe?N.fly?Je(1450+n*12,1450,2500):1450:Je(1e3+n*42,1e3,7e3))*Hs().d*(st.dk||1));xe.uFog.value=Qe||t<900?1.65/t:1.35/Je(t*1.15,900,8500),xe.uFog.value*=1+.9*Ue.r+.15*Ue.c,an.info.reset(),IA(),DA(),xe.uEye.value.copy(Be.position),FA(),ug(Be,t,0),an.setClearColor(0,1),an.clear(),an.render(Fd,Be),an.render(kn,Be)}function Mb(n){requestAnimationFrame(Mb);let t=n-ag;ag=n;let e=Math.min(.05,t/1e3);if(ib(e),Math.abs(ki-wi)>.001&&(wi+=(ki-wi)*(1-Math.exp(-e*2.2)),ki>=24&&wi>=24&&(wi-=24,ki-=24),ki<0&&wi<0&&(wi+=24,ki+=24)),lb(e),Ue.tick(e),cm(Ue.r),um(e,N,wi),_m(e,wi,Ve),Qe&&!Ve&&Yt&&Yt.live&&!od()&&(st.odd=!st.odd)||(!Ve||$c%10==0)&&Hd(),V0(N,wi),$c%2==0&&(hb(),v1(Ve||no),$d()),n-V_>350){V_=n;let i=Xd(N.x,N.z);i!=tg&&(tg=i,Vt("#st").textContent=i);let s=(wi+24)%24;Vt("#hr").textContent=String(s|0).padStart(2,"0")+":"+String(s%1*60|0).padStart(2,"0")+(N.fly&&"  \xB7  "+Math.max(0,N.y-Ke(N.x,N.z))|0||""),Vt("#hr").textContent=String(s|0).padStart(2,"0")+":"+String(s%1*60|0).padStart(2,"0")+(N.fly?`  \xB7  ${Math.max(0,Math.round(N.y-Ke(N.x,N.z)))} m up`:"");let r=Yd(),o=r?r.n:"";Vt("#near").textContent=o&&!Vt("#card").classList.contains("on")?!Oi&&jc()?o:`${Oi?"B":"E"}  ${o}`:"",Vt("#card").classList.contains("on")&&st.cardL&&Math.hypot(st.cardL.x-N.x,st.cardL.z-N.z)>Math.max(st.cardL.yr==null?100:450,st.cardD*1.3+80)&&qo()}if(n-L_>250&&(L_=n,ll(),document.body.classList.toggle("fly",N.fly&&!Yt),Vt("#tfly").textContent=N.fly?"Land":"Fly"),Ve||y_(t),t<200&&!Ve&&(Y1+=t,Dd++,Dd>=45)){let i=Y1/Dd,[s,r]=Hs().px;st.ms=i,Qe&&!st.half&&i>31&&i<36&&Ui<=s&&(st.hc=(st.hc||0)+1)>4&&(st.half=1,st.dk=1,Ui=(s+r)/2,Xc());let o=st.half?37:18.6,a=st.half?34.5:16.9;i>o&&Ui>s?(st.rise&&performance.now()-st.rise<12e3&&(st.cap=Math.max(s,Ui-.1)),Ui=Math.max(s,Ui-.1),Xc()):i>o&&Ui<=s?st.dk=Math.max(.6,(st.dk||1)-.08):i<a&&(st.dk||1)<1?st.dk=Math.min(1,st.dk+.04):i<a&&Ui<Math.min(r,st.cap||9)-.01&&(st.up=(st.up||0)+1)>6&&(Ui=Math.min(r,st.cap||9,Ui+.15),st.up=0,st.rise=performance.now(),Xc()),i>a+.6&&(st.up=0),Y1=Dd=0}}var pg={build:"29",phone:Qe,quiet:Kc.has("shot"),home:!!navigator.standalone||matchMedia("(display-mode: standalone)").matches||matchMedia("(display-mode: fullscreen)").matches,touring:()=>!!Yt,fly:()=>fg(),tap:(n,t)=>{gb(n,t)||sb(n,t)},changed:n=>{n&&(Oi=!1),Vd()},now:()=>({street:tg||"the alley",fly:N.fly,tiles:[...br.values()].filter(n=>n.ok).length,tris:(an.info.render.triangles/1e6).toFixed(2),px:Ui.toFixed(1)}),stats:()=>({...pg.now(),q:Hs().n,dk:(st.dk||1).toFixed(2)+(st.half?", 30 fps mode":""),load:st.load,gpu:(()=>{try{let n=an.getContext(),t=n.getExtension("WEBGL_debug_renderer_info");return n.getParameter(t?t.UNMASKED_RENDERER_WEBGL:n.RENDERER)}catch{return"?"}})()})};Yc.addEventListener("webglcontextlost",n=>{n.preventDefault(),Vt("#lost").classList.add("on")});Vt("#again").onclick=()=>location.reload();Vt("#shx").onclick=()=>Fc();"serviceWorker"in navigator&&location.protocol!="file:"&&navigator.serviceWorker.register("sw.js").catch(()=>{});async function wb(){if(!location.hash.startsWith("#w="))return;let n=await Rd(location.hash);if(history.replaceState(null,"",location.pathname+location.search),!n||!n.stops.length){je("That walk link is damaged");return}_d(n),Qe&&!pg.home&&F1(n)}addEventListener("hashchange",wb);var qA=()=>{let n=(ki+24)%24;return String(n|0).padStart(2,"0")+":"+String(Math.round(n%1*60)).padStart(2,"0")},XA={fest:n=>Gf(n),weather:n=>{Ue.set(n),Ve&&Ue.now()},life:n=>Vf(n),sound:n=>{let t=mc(n);return n&&!t&&je("This device would not start the sound"),t},local:(n,t)=>hl(n,t),swipe:n=>n===void 0?p_():m_(n),nowMin:()=>{try{let[n,t]=new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Amsterdam",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(new Date).split(":");return+n*60+ +t}catch{return 600}},fix:HA,phone:Qe,send:n=>D1(n),bring:()=>U1(n=>_d(n),(n,t)=>{let e=hl(n,t);return e&&!e[2]?e:null}),report:()=>__(),clock:qA,time:n=>{ki+=n},db:Jn,ready:z1,check:()=>nl(Qe),saveAll:n=>G1(Qe,n)};(async()=>{try{await wA(),sg=await SA(AMS.map),TA(),LA(),PA(),zA();try{z0({scene:kn,mat:xs,terr0:qd,H:Rt,map:()=>sg,due:(n,t)=>lm(n,t),fest:()=>st.life&&st.kd},JSON.parse(new TextDecoder().decode(await vr("stops.bin")))),hm({scene:kn,mat:xs,terr:Ke,surf:al,onStop:Wi,cell:En,roofH:_r,inside:Fn,P:N,H:Rt,U:xe,phone:Qe,stops:H0(),streets:st.sd,depth:n=>new mi({vertexShader:n,fragmentShader:nb,side:oi})},JSON.parse(new TextDecoder().decode(await vr("life.bin"))),await vr("bikes.bin")),Vf(st.life);{let n=new Date;n.getMonth()==3&&n.getDate()==27&&(st.kd=1)}if(Gf(st.kd),xm({P:N,cell:En,terr:Ke,near:(n,t)=>dm(n,t),life:()=>st.life,fest:()=>st.life&&st.kd}),st.snd){let n=()=>{st.snd&&mc(!0);for(let t of["pointerdown","touchend","keydown"])removeEventListener(t,n)};for(let t of["pointerdown","touchend","keydown"])addEventListener(t,n)}document.addEventListener("visibilitychange",()=>{document.hidden||vm()})}catch(n){console.error(n)}lf({P:N,cam:Be,lms:ui,terr:Ke,inside:Fn,toast:je,top:()=>Qe?innerHeight>innerWidth?150:96:80}),await o1({corner:cb,P:N,H:Rt,U:xe,ST:st,scene:kn,cam:Be,terr:Ke,surf:al,cell:En,roofH:_r,inside:Fn,place:io,fade:Kd,toast:je,mat:xs,lms:ui,mapC:ae,focus:rg,stopGlide:()=>{Fi=null,Gs=null},pickName:_b,goto:WA,closeMenu:()=>{Ve&&Qi()},openMenu:()=>{Ve||(ae.s=2.6,Qi())},padOn:()=>Oi&&!!so,saveSt:Y_,setQ:Gd,QL:Hs,X:XA,isMenu:()=>Ve},st.sd),cg=!0,og(),Vd(),ig(),window.G={WX:Ue,shT:j1,LF:pm,SN:bm,TS:W0,KP:uf,AR:Jm,choose:cl,others:zd,tapLabel:gb,marker:$d,cand:Yd,get near(){return Bd},tapWalk:sb,goTo:ab,local:hl,whereAmI:yb,SH:k1,DB:H1,get auto(){return Ji},stop:()=>{Ji=null},touchy:jc,stream:()=>ll(),tilesInfo:()=>[br.size,Wo.length],get hb(){return to(Rt.hboats[0],Rt.hboats[1]*6,Float32Array)},PL:A1,H:Rt,P:N,U:xe,ST:st,R:an,cam:Be,draw:Hd,step:lb,control:ib,place:io,lms:ui,goLM:Zd,cell:En,terr:Ke,roofH:_r,inside:Fn,street:Xd,setHour:n=>{wi=ki=n},setQ:Gd,toggleMenu:Qi,tags:hb,mapC:ae,drawMap:bb,size:og,inp:kt,K:Qn,info:Zc,fr:()=>$c,list,start:ig,blocked:Vs,surf:al},Ho(.97,"Opening the door");{x_({...pg,info:()=>Zc()}),$m({P:N,toast:je,place:io,inside:Fn,phone:Qe,local:(n,t)=>hl(n,t),live:()=>Yt&&Yt.live?Yt:null}),N.vx=N.vz=0,ll();for(let n=0;!Q_()&&n<900;n++)await new Promise(t=>setTimeout(t,60)),ll(),n%8==0&&Ho(.7+.25*Math.min(1,n/80),"Laying out the first streets");st.load=((performance.now()-st.t0)/1e3).toFixed(1)}Hd(),Vt("#load").classList.add("off"),Kc.has("shot")?window.READY=1:requestAnimationFrame(n=>{ag=n,Mb(n)}),V1(),M1(),wb(),setTimeout(()=>{Vt("#sharebox.on,#help.on")||je("Haringpakkerssteeg, Amsterdam")},900)}catch(n){console.error(n),Vt("#ltxt").textContent="Could not start: "+(n.message||n)}})();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
