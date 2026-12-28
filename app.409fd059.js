(()=>{var Ig=Object.defineProperty;var qa=(n,t)=>{for(var e in t)Ig(n,e,{get:t[e],enumerable:!0})};var bp=0,yu=1,Mp=2;var ta=1,Sp=2,Wr=3,Cs=0,vn=1,Gn=2,nr=0,Xr=1,bu=2,Mu=3,Su=4,wp=5;var ir=100,Tp=101,Ap=102,Ep=103,Cp=104,Rp=200,Pp=201,Ip=202,Lp=203,wu=204,Tu=205,Dp=206,Np=207,Up=208,Fp=209,Op=210,Bp=211,kp=212,zp=213,Gp=214,Ml=0,Sl=1,wl=2,Pr=3,Tl=4,Al=5,El=6,Cl=7,Au=0,Vp=1,Hp=2,zi=0,Eu=1,Cu=2,Ru=3,Pu=4,Iu=5,Lu=6,Du=7;var Nu=300,as=301,Rs=302,ea=303,na=304,Rl=1e3,Ui=1001,Pl=1002,Fe=1003,rc=1004;var Uu=1005;var cn=1006,Wp=1007;var ls=1008;var ti=1009,Fu=1010,Ou=1011,qr=1012,oc=1013,wi=1014,ci=1015,Ti=1016,ac=1017,lc=1018,sr=1020,Bu=35902,ku=35899,zu=1021,Gu=1022,Ai=1023,Oi=1026,Gi=1027,Vu=1028,cc=1029,Vi=1030,hc=1031;var uc=1033,ia=33776,sa=33777,ra=33778,oa=33779,fc=35840,dc=35841,pc=35842,mc=35843,gc=36196,xc=37492,_c=37496,vc=37488,yc=37489,aa=37490,bc=37491,Mc=37808,Sc=37809,wc=37810,Tc=37811,Ac=37812,Ec=37813,Cc=37814,Rc=37815,Pc=37816,Ic=37817,Lc=37818,Dc=37819,Nc=37820,Uc=37821,Fc=36492,Oc=36494,Bc=36495,kc=36283,zc=36284,la=36285,Gc=36286;var Ao=2300,Il=2301,yl=2302,hu=2303,uu=2400,fu=2401,du=2402;var Xp=3200;var Hu=0,qp=1,cs="",Jn="srgb",Qs="srgb-linear",Eo="linear",Se="srgb";var bl=7680;var Yp=519,$p=512,Zp=513,Jp=514,Wu=515,Kp=516,jp=517,Xu=518,qu=519,Qp=35044;var Yu="300 es",oi=2e3,Co=2001;function Lg(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var Dg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Dg.Float16Array=Float16Array);function Ng(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ro(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function tm(){let n=Ro("canvas");return n.style.display="block",n}var Xd={},Ir=null;function $u(...n){let t="THREE."+n.shift();Ir?Ir("log",t,...n):console.log(t,...n)}function em(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function qt(...n){n=em(n);let t="THREE."+n.shift();if(Ir)Ir("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Wt(...n){n=em(n);let t="THREE."+n.shift();if(Ir)Ir("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Fi(...n){let t=n.join(" ");t in Xd||(Xd[t]=!0,qt(...n))}function nm(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var im={[Ml]:Ml,[wl]:El,[Tl]:Tl,[Pr]:Al,[Sl]:Sl,[El]:wl,[Cl]:Cl,[Al]:Pr},Bi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},En=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Bh=Math.PI/180,Ll=180/Math.PI;function Yr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(En[n&255]+En[n>>8&255]+En[n>>16&255]+En[n>>24&255]+"-"+En[t&255]+En[t>>8&255]+"-"+En[t>>16&15|64]+En[t>>24&255]+"-"+En[e&63|128]+En[e>>8&255]+"-"+En[e>>16&255]+En[e>>24&255]+En[i&255]+En[i>>8&255]+En[i>>16&255]+En[i>>24&255]).toLowerCase()}function ae(n,t,e){return Math.max(t,Math.min(e,n))}function Ug(n,t){return(n%t+t)%t}function kh(n,t,e){return(1-e)*n+e*t}function Vc(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Zu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Fg(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Zu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Og(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Zu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var ot=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ai=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[o+0],p=r[o+1],m=r[o+2],y=r[o+3];if(u!==y||l!==d||c!==p||h!==m){let x=l*d+c*p+h*m+u*y;x<0&&(d=-d,p=-p,m=-m,y=-y,x=-x);let _=1-a;if(x<.9995){let S=Math.acos(x),R=Math.sin(S);_=Math.sin(_*S)/R,a=Math.sin(a*S)/R,l=l*_+d*a,c=c*_+p*a,h=h*_+m*a,u=u*_+y*a}else{l=l*_+d*a,c=c*_+p*a,h=h*_+m*a,u=u*_+y*a;let S=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=S,c*=S,h*=S,u*=S}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],d=r[o+1],p=r[o+2],m=r[o+3];return t[e]=a*m+h*u+l*p-c*d,t[e+1]=l*m+h*d+c*u-a*p,t[e+2]=c*m+h*p+a*d-l*u,t[e+3]=h*m-a*u-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),d=l(i/2),p=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u-d*p*m;break;case"YXZ":this._x=d*h*u+c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u+d*p*m;break;case"ZXY":this._x=d*h*u-c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u-d*p*m;break;case"ZYX":this._x=d*h*u-c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u+d*p*m;break;case"YZX":this._x=d*h*u+c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u-d*p*m;break;case"XZY":this._x=d*h*u-c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u+d*p*m;break;default:qt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+a+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(i>a&&i>u){let p=2*Math.sqrt(1+i-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-i-u);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(qd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(qd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return zh.copy(this).projectOnVector(t),this.sub(zh)}reflect(t){return this.sub(zh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},zh=new B,qd=new ai,Kt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],p=i[5],m=i[8],y=s[0],x=s[3],_=s[6],S=s[1],R=s[4],w=s[7],C=s[2],v=s[5],f=s[8];return r[0]=o*y+a*S+l*C,r[3]=o*x+a*R+l*v,r[6]=o*_+a*w+l*f,r[1]=c*y+h*S+u*C,r[4]=c*x+h*R+u*v,r[7]=c*_+h*w+u*f,r[2]=d*y+p*S+m*C,r[5]=d*x+p*R+m*v,r[8]=d*_+p*w+m*f,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,p=c*r-o*l,m=e*u+i*d+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return t[0]=u*y,t[1]=(s*c-h*i)*y,t[2]=(a*i-s*o)*y,t[3]=d*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-a*e)*y,t[6]=p*y,t[7]=(i*l-c*e)*y,t[8]=(o*e-i*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Fi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Gh.makeScale(t,e)),this}rotate(t){return Fi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Gh.makeRotation(-t)),this}translate(t,e){return Fi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Gh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Gh=new Kt,Yd=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$d=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Bg(){let n={enabled:!0,workingColorSpace:Qs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Se&&(s.r=ss(s.r),s.g=ss(s.g),s.b=ss(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Se&&(s.r=Rr(s.r),s.g=Rr(s.g),s.b=Rr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===cs?Eo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Qs]:{primaries:t,whitePoint:i,transfer:Eo,toXYZ:Yd,fromXYZ:$d,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Jn},outputColorSpaceConfig:{drawingBufferColorSpace:Jn}},[Jn]:{primaries:t,whitePoint:i,transfer:Se,toXYZ:Yd,fromXYZ:$d,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Jn}}}),n}var pe=Bg();function ss(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Rr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var gr,Dl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{gr===void 0&&(gr=Ro("canvas")),gr.width=t.width,gr.height=t.height;let s=gr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=gr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ro("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ss(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ss(e[i]/255)*255):e[i]=ss(e[i]);return{data:e,width:t.width,height:t.height}}else return qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},kg=0,Lr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:kg++}),this.uuid=Yr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Vh(s[o].image)):r.push(Vh(s[o]))}else r=Vh(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Vh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Dl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(qt("Texture: Unable to serialize Texture."),{})}var zg=0,Hh=new B,Pn=class n extends Bi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Ui,s=Ui,r=cn,o=ls,a=Ai,l=ti,c=n.DEFAULT_ANISOTROPY,h=cs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zg++}),this.uuid=Yr(),this.name="",this.source=new Lr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Hh).x}get height(){return this.source.getSize(Hh).y}get depth(){return this.source.getSize(Hh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){qt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Nu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Rl:t.x=t.x-Math.floor(t.x);break;case Ui:t.x=t.x<0?0:1;break;case Pl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Rl:t.y=t.y-Math.floor(t.y);break;case Ui:t.y=t.y<0?0:1;break;case Pl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Pn.DEFAULT_IMAGE=null;Pn.DEFAULT_MAPPING=Nu;Pn.DEFAULT_ANISOTROPY=1;var ke=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ae(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],m=l[9],y=l[2],x=l[6],_=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(m-x)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(m+x)<.1&&Math.abs(c+p+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let R=(c+1)/2,w=(p+1)/2,C=(_+1)/2,v=(h+d)/4,f=(u+y)/4,g=(m+x)/4;return R>w&&R>C?R<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(R),s=v/i,r=f/i):w>C?w<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),i=v/s,r=g/s):C<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),i=f/r,s=g/r),this.set(i,s,r,e),this}let S=Math.sqrt((x-m)*(x-m)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(x-m)/S,this.y=(u-y)/S,this.z=(d-h)/S,this.w=Math.acos((c+p+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this.w=ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this.w=ae(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Nl=class extends Bi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ke(0,0,t,e),this.scissorTest=!1,this.viewport=new ke(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Pn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:cn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Lr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},In=class extends Nl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Po=class extends Pn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ul=class extends Pn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Gt=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,o,a,l,c,h,u,d,p,m,y,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,d,p,m,y,x)}set(t,e,i,s,r,o,a,l,c,h,u,d,p,m,y,x){let _=this.elements;return _[0]=t,_[4]=e,_[8]=i,_[12]=s,_[1]=r,_[5]=o,_[9]=a,_[13]=l,_[2]=c,_[6]=h,_[10]=u,_[14]=d,_[3]=p,_[7]=m,_[11]=y,_[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/xr.setFromMatrixColumn(t,0).length(),r=1/xr.setFromMatrixColumn(t,1).length(),o=1/xr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,p=o*u,m=a*h,y=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+m*c,e[5]=d-y*c,e[9]=-a*l,e[2]=y-d*c,e[6]=m+p*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,p=l*u,m=c*h,y=c*u;e[0]=d+y*a,e[4]=m*a-p,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=p*a-m,e[6]=y+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,p=l*u,m=c*h,y=c*u;e[0]=d-y*a,e[4]=-o*u,e[8]=m+p*a,e[1]=p+m*a,e[5]=o*h,e[9]=y-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,p=o*u,m=a*h,y=a*u;e[0]=l*h,e[4]=m*c-p,e[8]=d*c+y,e[1]=l*u,e[5]=y*c+d,e[9]=p*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,p=o*c,m=a*l,y=a*c;e[0]=l*h,e[4]=y-d*u,e[8]=m*u+p,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*u+m,e[10]=d-y*u}else if(t.order==="XZY"){let d=o*l,p=o*c,m=a*l,y=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+y,e[5]=o*h,e[9]=p*u-m,e[2]=m*u-p,e[6]=a*h,e[10]=y*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Gg,t,Vg)}lookAt(t,e,i){let s=this.elements;return $n.subVectors(t,e),$n.lengthSq()===0&&($n.z=1),$n.normalize(),ys.crossVectors(i,$n),ys.lengthSq()===0&&(Math.abs(i.z)===1?$n.x+=1e-4:$n.z+=1e-4,$n.normalize(),ys.crossVectors(i,$n)),ys.normalize(),Ya.crossVectors($n,ys),s[0]=ys.x,s[4]=Ya.x,s[8]=$n.x,s[1]=ys.y,s[5]=Ya.y,s[9]=$n.y,s[2]=ys.z,s[6]=Ya.z,s[10]=$n.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],p=i[13],m=i[2],y=i[6],x=i[10],_=i[14],S=i[3],R=i[7],w=i[11],C=i[15],v=s[0],f=s[4],g=s[8],M=s[12],b=s[1],A=s[5],I=s[9],P=s[13],U=s[2],D=s[6],H=s[10],F=s[14],V=s[3],G=s[7],q=s[11],et=s[15];return r[0]=o*v+a*b+l*U+c*V,r[4]=o*f+a*A+l*D+c*G,r[8]=o*g+a*I+l*H+c*q,r[12]=o*M+a*P+l*F+c*et,r[1]=h*v+u*b+d*U+p*V,r[5]=h*f+u*A+d*D+p*G,r[9]=h*g+u*I+d*H+p*q,r[13]=h*M+u*P+d*F+p*et,r[2]=m*v+y*b+x*U+_*V,r[6]=m*f+y*A+x*D+_*G,r[10]=m*g+y*I+x*H+_*q,r[14]=m*M+y*P+x*F+_*et,r[3]=S*v+R*b+w*U+C*V,r[7]=S*f+R*A+w*D+C*G,r[11]=S*g+R*I+w*H+C*q,r[15]=S*M+R*P+w*F+C*et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],p=t[14],m=t[3],y=t[7],x=t[11],_=t[15],S=l*p-c*d,R=a*p-c*u,w=a*d-l*u,C=o*p-c*h,v=o*d-l*h,f=o*u-a*h;return e*(y*S-x*R+_*w)-i*(m*S-x*C+_*v)+s*(m*R-y*C+_*f)-r*(m*w-y*v+x*f)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],p=t[11],m=t[12],y=t[13],x=t[14],_=t[15],S=e*a-i*o,R=e*l-s*o,w=e*c-r*o,C=i*l-s*a,v=i*c-r*a,f=s*c-r*l,g=h*y-u*m,M=h*x-d*m,b=h*_-p*m,A=u*x-d*y,I=u*_-p*y,P=d*_-p*x,U=S*P-R*I+w*A+C*b-v*M+f*g;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/U;return t[0]=(a*P-l*I+c*A)*D,t[1]=(s*I-i*P-r*A)*D,t[2]=(y*f-x*v+_*C)*D,t[3]=(d*v-u*f-p*C)*D,t[4]=(l*b-o*P-c*M)*D,t[5]=(e*P-s*b+r*M)*D,t[6]=(x*w-m*f-_*R)*D,t[7]=(h*f-d*w+p*R)*D,t[8]=(o*I-a*b+c*g)*D,t[9]=(i*b-e*I-r*g)*D,t[10]=(m*v-y*w+_*S)*D,t[11]=(u*w-h*v-p*S)*D,t[12]=(a*M-o*A-l*g)*D,t[13]=(e*A-i*M+s*g)*D,t[14]=(y*R-m*C-x*S)*D,t[15]=(h*C-u*R+d*S)*D,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,p=r*h,m=r*u,y=o*h,x=o*u,_=a*u,S=l*c,R=l*h,w=l*u,C=i.x,v=i.y,f=i.z;return s[0]=(1-(y+_))*C,s[1]=(p+w)*C,s[2]=(m-R)*C,s[3]=0,s[4]=(p-w)*v,s[5]=(1-(d+_))*v,s[6]=(x+S)*v,s[7]=0,s[8]=(m+R)*f,s[9]=(x-S)*f,s[10]=(1-(d+y))*f,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=xr.set(s[0],s[1],s[2]).length(),a=xr.set(s[4],s[5],s[6]).length(),l=xr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),vi.copy(this);let c=1/o,h=1/a,u=1/l;return vi.elements[0]*=c,vi.elements[1]*=c,vi.elements[2]*=c,vi.elements[4]*=h,vi.elements[5]*=h,vi.elements[6]*=h,vi.elements[8]*=u,vi.elements[9]*=u,vi.elements[10]*=u,e.setFromRotationMatrix(vi),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=oi,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-s),d=(e+t)/(e-t),p=(i+s)/(i-s),m,y;if(l)m=r/(o-r),y=o*r/(o-r);else if(a===oi)m=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===Co)m=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=oi,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-s),d=-(e+t)/(e-t),p=-(i+s)/(i-s),m,y;if(l)m=1/(o-r),y=o/(o-r);else if(a===oi)m=-2/(o-r),y=-(o+r)/(o-r);else if(a===Co)m=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},xr=new B,vi=new Gt,Gg=new B(0,0,0),Vg=new B(1,1,1),ys=new B,Ya=new B,$n=new B,Zd=new Gt,Jd=new ai,Kn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ae(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ae(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ae(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ae(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Zd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Zd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Jd.setFromEuler(this),this.setFromQuaternion(Jd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Kn.DEFAULT_ORDER="XYZ";var Io=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Hg=0,Kd=new B,_r=new ai,Qi=new Gt,$a=new B,vo=new B,Wg=new B,Xg=new ai,jd=new B(1,0,0),Qd=new B(0,1,0),tp=new B(0,0,1),ep={type:"added"},qg={type:"removed"},vr={type:"childadded",child:null},Wh={type:"childremoved",child:null},Xh=!0,qh=!0,ki=class n extends Bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hg++}),this.uuid=Yr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new B,e=new Kn,i=new ai,s=new B(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Gt},normalMatrix:{value:new Kt}}),this.matrix=new Gt,this.matrixWorld=new Gt,this.matrixAutoUpdate=Xh,this.matrixWorldAutoUpdate=qh,this.matrixWorldNeedsUpdate=!1,this.layers=new Io,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return _r.setFromAxisAngle(t,e),this.quaternion.multiply(_r),this}rotateOnWorldAxis(t,e){return _r.setFromAxisAngle(t,e),this.quaternion.premultiply(_r),this}rotateX(t){return this.rotateOnAxis(jd,t)}rotateY(t){return this.rotateOnAxis(Qd,t)}rotateZ(t){return this.rotateOnAxis(tp,t)}translateOnAxis(t,e){return Kd.copy(t).applyQuaternion(this.quaternion),this.position.add(Kd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(jd,t)}translateY(t){return this.translateOnAxis(Qd,t)}translateZ(t){return this.translateOnAxis(tp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Qi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?$a.copy(t):$a.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),vo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qi.lookAt(vo,$a,this.up):Qi.lookAt($a,vo,this.up),this.quaternion.setFromRotationMatrix(Qi),s&&(Qi.extractRotation(s.matrixWorld),_r.setFromRotationMatrix(Qi),this.quaternion.premultiply(_r.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Wt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ep),vr.child=t,this.dispatchEvent(vr),vr.child=null):Wt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(qg),Wh.child=t,this.dispatchEvent(Wh),Wh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Qi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Qi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Qi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ep),vr.child=t,this.dispatchEvent(vr),vr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vo,t,Wg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vo,Xg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),p=o(t.animations),m=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Fi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Xh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Fi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Xh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Fi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),qh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Fi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),qh=t}};ki.DEFAULT_UP=new B(0,1,0);var Ks=class extends ki{constructor(){super(),this.isGroup=!0,this.type="Group"}},Yg={type:"move"},Dr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ks,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ks,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ks,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let y of t.hand.values()){let x=e.getJointPose(y,i),_=this._getHandJoint(c,y);x!==null&&(_.matrix.fromArray(x.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=x.radius),_.visible=x!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,m=.005;c.inputState.pinching&&d>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Yg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ks;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},sm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},yi={h:0,s:0,l:0},qs={h:0,s:0,l:0};function Yh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var _e=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Jn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,pe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=pe.workingColorSpace){return this.r=t,this.g=e,this.b=i,pe.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=pe.workingColorSpace){if(t=Ug(t,1),e=ae(e,0,1),i=ae(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Yh(o,r,t+1/3),this.g=Yh(o,r,t),this.b=Yh(o,r,t-1/3)}return pe.colorSpaceToWorking(this,s),this}setStyle(t,e=Jn){function i(r){r!==void 0&&parseFloat(r)<1&&qt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:qt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Jn){let i=sm[t.toLowerCase()];return i!==void 0?this.setHex(i,e):qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ss(t.r),this.g=ss(t.g),this.b=ss(t.b),this}copyLinearToSRGB(t){return this.r=Rr(t.r),this.g=Rr(t.g),this.b=Rr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Jn){return pe.workingToColorSpace(Cn.copy(this),t),Math.round(ae(Cn.r*255,0,255))*65536+Math.round(ae(Cn.g*255,0,255))*256+Math.round(ae(Cn.b*255,0,255))}getHexString(t=Jn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=pe.workingColorSpace){pe.workingToColorSpace(Cn.copy(this),e);let i=Cn.r,s=Cn.g,r=Cn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=pe.workingColorSpace){return pe.workingToColorSpace(Cn.copy(this),e),t.r=Cn.r,t.g=Cn.g,t.b=Cn.b,t}getStyle(t=Jn){pe.workingToColorSpace(Cn.copy(this),t);let e=Cn.r,i=Cn.g,s=Cn.b;return t!==Jn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(yi),this.setHSL(yi.h+t,yi.s+e,yi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(yi),t.getHSL(qs),yi.s===0&&(yi.h=qs.h),qs.s===0&&(qs.h=yi.h);let i=kh(yi.h,qs.h,e),s=kh(yi.s,qs.s,e),r=kh(yi.l,qs.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Cn=new _e;_e.NAMES=sm;var Nr=class extends ki{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Kn,this.environmentIntensity=1,this.environmentRotation=new Kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},bi=new B,ts=new B,$h=new B,es=new B,yr=new B,br=new B,np=new B,Zh=new B,Jh=new B,Kh=new B,jh=new ke,Qh=new ke,tu=new ke,Lo=class n{constructor(t=new B,e=new B,i=new B){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),bi.subVectors(t,e),s.cross(bi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){bi.subVectors(s,e),ts.subVectors(i,e),$h.subVectors(t,e);let o=bi.dot(bi),a=bi.dot(ts),l=bi.dot($h),c=ts.dot(ts),h=ts.dot($h),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-a*h)*d,m=(o*h-a*l)*d;return r.set(1-p-m,m,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,es)===null?!1:es.x>=0&&es.y>=0&&es.x+es.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,es)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,es.x),l.addScaledVector(o,es.y),l.addScaledVector(a,es.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return jh.setScalar(0),Qh.setScalar(0),tu.setScalar(0),jh.fromBufferAttribute(t,e),Qh.fromBufferAttribute(t,i),tu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(jh,r.x),o.addScaledVector(Qh,r.y),o.addScaledVector(tu,r.z),o}static isFrontFacing(t,e,i,s){return bi.subVectors(i,e),ts.subVectors(t,e),bi.cross(ts).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return bi.subVectors(this.c,this.b),ts.subVectors(this.a,this.b),bi.cross(ts).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;yr.subVectors(s,i),br.subVectors(r,i),Zh.subVectors(t,i);let l=yr.dot(Zh),c=br.dot(Zh);if(l<=0&&c<=0)return e.copy(i);Jh.subVectors(t,s);let h=yr.dot(Jh),u=br.dot(Jh);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(i).addScaledVector(yr,o);Kh.subVectors(t,r);let p=yr.dot(Kh),m=br.dot(Kh);if(m>=0&&p<=m)return e.copy(r);let y=p*c-l*m;if(y<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(i).addScaledVector(br,a);let x=h*m-p*u;if(x<=0&&u-h>=0&&p-m>=0)return np.subVectors(r,s),a=(u-h)/(u-h+(p-m)),e.copy(s).addScaledVector(np,a);let _=1/(x+y+d);return o=y*_,a=d*_,e.copy(i).addScaledVector(yr,o).addScaledVector(br,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},li=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Mi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Mi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Mi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Mi):Mi.fromBufferAttribute(r,o),Mi.applyMatrix4(t.matrixWorld),this.expandByPoint(Mi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Za.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Za.copy(i.boundingBox)),Za.applyMatrix4(t.matrixWorld),this.union(Za)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Mi),Mi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(yo),Ja.subVectors(this.max,yo),Mr.subVectors(t.a,yo),Sr.subVectors(t.b,yo),wr.subVectors(t.c,yo),!eu($g,Mr,Sr,wr,Ja)))return!1;bs.subVectors(Sr,Mr),Ms.subVectors(wr,Sr),Ys.subVectors(Mr,wr);let e=[0,-bs.z,bs.y,0,-Ms.z,Ms.y,0,-Ys.z,Ys.y,bs.z,0,-bs.x,Ms.z,0,-Ms.x,Ys.z,0,-Ys.x,-bs.y,bs.x,0,-Ms.y,Ms.x,0,-Ys.y,Ys.x,0];return eu(e,Mr,Sr,wr,Ja)?(Ka.crossVectors(bs,Ms),e=[Ka.x,Ka.y,Ka.z],eu(e,Mr,Sr,wr,Ja)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Mi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Mi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ns[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ns[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ns[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ns[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ns[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ns[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ns[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ns[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ns),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ns=[new B,new B,new B,new B,new B,new B,new B,new B],Mi=new B,Za=new li,Mr=new B,Sr=new B,wr=new B,bs=new B,Ms=new B,Ys=new B,yo=new B,Ja=new B,Ka=new B,$s=new B,$g=[1,0,0,0,1,0,0,0,1];function eu(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){$s.fromArray(n,r);let a=s.x*Math.abs($s.x)+s.y*Math.abs($s.y)+s.z*Math.abs($s.z),l=t.dot($s),c=e.dot($s),h=i.dot($s);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var ln=new B,ja=new ot,Zg=0,_n=class extends Bi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Qp,this.updateRanges=[],this.gpuType=ci,this.version=0,this._normalizationScale=t!==void 0?Zu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ja.fromBufferAttribute(this,e),ja.applyMatrix3(t),this.setXY(e,ja.x,ja.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ln.fromBufferAttribute(this,e),ln.applyMatrix3(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ln.fromBufferAttribute(this,e),ln.applyMatrix4(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ln.fromBufferAttribute(this,e),ln.applyNormalMatrix(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ln.fromBufferAttribute(this,e),ln.transformDirection(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Fg(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Og(t,this.array)}};var Do=class extends _n{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var No=class extends _n{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ne=class extends _n{constructor(t,e,i){super(new Float32Array(t),e,i)}},Jg=new li,bo=new B,nu=new B,Ur=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Jg.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;bo.subVectors(t,this.center);let e=bo.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(bo,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(nu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(bo.copy(t.center).add(nu)),this.expandByPoint(bo.copy(t.center).sub(nu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Kg=0,ri=new Gt,iu=new ki,Tr=new B,Zn=new li,Mo=new li,Di=new B,Qa=new B,tl=new B,He=class n extends Bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kg++}),this.uuid=Yr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Lg(t)?No:Do)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Kt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ri.makeRotationFromQuaternion(t),this.applyMatrix4(ri),this}rotateX(t){return ri.makeRotationX(t),this.applyMatrix4(ri),this}rotateY(t){return ri.makeRotationY(t),this.applyMatrix4(ri),this}rotateZ(t){return ri.makeRotationZ(t),this.applyMatrix4(ri),this}translate(t,e,i){return ri.makeTranslation(t,e,i),this.applyMatrix4(ri),this}scale(t,e,i){return ri.makeScale(t,e,i),this.applyMatrix4(ri),this}lookAt(t){return iu.lookAt(t),iu.updateMatrix(),this.applyMatrix4(iu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Tr).negate(),this.translate(Tr.x,Tr.y,Tr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ne(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new li);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Zn.setFromBufferAttribute(r),this.morphTargetsRelative?(Qa.addVectors(this.boundingBox.min,Zn.min),tl.addVectors(this.boundingBox.max,Zn.max),this.boundingBox.expandByPoint(Qa),this.boundingBox.expandByPoint(tl)):(this.boundingBox.expandByPoint(Zn.min),this.boundingBox.expandByPoint(Zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Wt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ur);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let i=this.boundingSphere.center;if(Zn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Mo.setFromBufferAttribute(a),this.morphTargetsRelative?(Qa.addVectors(Zn.min,Mo.min),tl.addVectors(Zn.max,Mo.max),Zn.expandByPoint(Qa),Zn.expandByPoint(tl)):(Zn.expandByPoint(Mo.min),Zn.expandByPoint(Mo.max))}Zn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Di.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Di));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Di.fromBufferAttribute(a,c),l&&(Tr.fromBufferAttribute(t,c),Di.add(Tr)),s=Math.max(s,i.distanceToSquared(Di))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Wt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Wt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new _n(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let M=0;M<i.count;M++)a[M]=new B,l[M]=new B;let h=new B,u=new B,d=new B,p=new ot,m=new ot,y=new ot,x=new B,_=new B;function S(M,b,A){c[M]=c[b]=c[A]=1,h.fromBufferAttribute(i,M),u.fromBufferAttribute(i,b),d.fromBufferAttribute(i,A),p.fromBufferAttribute(r,M),m.fromBufferAttribute(r,b),y.fromBufferAttribute(r,A),u.sub(h),d.sub(h),m.sub(p),y.sub(p);let I=1/(m.x*y.y-y.x*m.y);isFinite(I)&&(x.copy(u).multiplyScalar(y.y).addScaledVector(d,-m.y).multiplyScalar(I),_.copy(d).multiplyScalar(m.x).addScaledVector(u,-y.x).multiplyScalar(I),a[M].add(x),a[b].add(x),a[A].add(x),l[M].add(_),l[b].add(_),l[A].add(_))}let R=this.groups;R.length===0&&(R=[{start:0,count:t.count}]);for(let M=0,b=R.length;M<b;++M){let A=R[M],I=A.start,P=A.count;for(let U=I,D=Math.min(t.count,I+P);U<D;U+=3)S(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let w=new B,C=new B,v=new B,f=new B;function g(M){v.fromBufferAttribute(s,M),f.copy(v);let b=a[M];w.copy(b),w.sub(v.multiplyScalar(v.dot(b))).normalize(),w.lengthSq()===0&&(Math.abs(f.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(f,w).normalize()),C.crossVectors(f,b);let I=C.dot(l[M])<0?-1:1;o.setXYZW(M,w.x,w.y,w.z,I)}for(let M=0,b=i.count;M<b;++M)c[M]&&g(M);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new _n(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let s=new B,r=new B,o=new B,a=new B,l=new B,c=new B,h=new B,u=new B;if(t)for(let d=0,p=t.count;d<p;d+=3){let m=t.getX(d+0),y=t.getX(d+1),x=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,x),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,x),a.add(h),l.add(h),c.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(x,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Di.fromBufferAttribute(t,e),Di.normalize(),t.setXYZ(e,Di.x,Di.y,Di.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),p=0,m=0;for(let y=0,x=l.length;y<x;y++){a.isInterleavedBufferAttribute?p=l[y]*a.data.stride+a.offset:p=l[y]*h;for(let _=0;_<h;_++)d[m++]=c[p++]}return new _n(d,h,u)}if(this.index===null)return qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=t(d,i);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var su=new B,jg=new B,Qg=new Kt,Si=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=su.subVectors(i,e).cross(jg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(su),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Qg.getNormalMatrix(t),s=this.coplanarPoint(su).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},tx=0,tr=class extends Bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tx++}),this.uuid=Yr(),this.name="",this.type="Material",this.blending=Xr,this.side=Cs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wu,this.blendDst=Tu,this.blendEquation=ir,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _e(0,0,0),this.blendAlpha=0,this.depthFunc=Pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bl,this.stencilZFail=bl,this.stencilZPass=bl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){qt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new _e().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Si().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ot().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ot().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var is=new B,ru=new B,el=new B,nl=new B,Fl=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,is)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=is.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(is.copy(this.origin).addScaledVector(this.direction,e),is.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){ru.copy(t).add(e).multiplyScalar(.5),el.copy(e).sub(t).normalize(),nl.copy(this.origin).sub(ru);let r=t.distanceTo(e)*.5,o=-this.direction.dot(el),a=nl.dot(this.direction),l=-nl.dot(el),c=nl.lengthSq(),h=Math.abs(1-o*o),u,d,p,m;if(h>0)if(u=o*l-a,d=o*a-l,m=r*h,u>=0)if(d>=-m)if(d<=m){let y=1/h;u*=y,d*=y,p=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ru).addScaledVector(el,d),p}intersectSphere(t,e){if(t.radius<0)return null;is.subVectors(t.center,this.origin);let i=is.dot(this.direction),s=is.dot(is)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,is)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,d=t.y-o.y,p=t.z-o.z,m=e.x-o.x,y=e.y-o.y,x=e.z-o.z,_=i.x-o.x,S=i.y-o.y,R=i.z-o.z,w=Math.abs(l),C=Math.abs(c),v=Math.abs(h),f,g,M,b,A,I,P,U,D,H,F,V;if(w>=C&&w>=v?(M=l,I=u,D=m,V=_,l>=0?(f=c,g=h,b=d,A=p,P=y,U=x,H=S,F=R):(f=h,g=c,b=p,A=d,P=x,U=y,H=R,F=S)):C>=v?(M=c,I=d,D=y,V=S,c>=0?(f=h,g=l,b=p,A=u,P=x,U=m,H=R,F=_):(f=l,g=h,b=u,A=p,P=m,U=x,H=_,F=R)):(M=h,I=p,D=x,V=R,h>=0?(f=l,g=c,b=u,A=d,P=m,U=y,H=_,F=S):(f=c,g=l,b=d,A=u,P=y,U=m,H=S,F=_)),M===0)return null;let G=f/M,q=g/M,et=1/M,ct=b-G*I,At=A-q*I,Z=P-G*D,pt=U-q*D,Et=H-G*V,Ft=F-q*V,vt=Et*pt-Ft*Z,kt=ct*Ft-At*Et,Ce=Z*At-pt*ct;if(s){if(vt<0||kt<0||Ce<0)return null}else if((vt<0||kt<0||Ce<0)&&(vt>0||kt>0||Ce>0))return null;let Vt=vt+kt+Ce;if(Vt===0)return null;let oe=et*(vt*I+kt*D+Ce*V);return(Vt>0?oe<0:oe>0)?null:this.at(oe/Vt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Fr=class extends tr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new _e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.combine=Au,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ip=new Gt,Zs=new Fl,il=new Ur,sp=new B,sl=new B,rl=new B,ol=new B,rp=new B,op=new B,ap=new B,al=new ot,ll=new ot,cl=new ot,ou=new ke,hl=new ke,lp=new B,ul=new B,Ke=class extends ki{constructor(t=new He,e=new Fr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){hl.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(ou.fromBufferAttribute(o[c],e),a?hl.addScaledVector(ou,u):hl.addScaledVector(ou.sub(i),u))}i.add(hl)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),il.copy(i.boundingSphere),il.applyMatrix4(r),Zs.copy(t.ray).recast(t.near),!(il.containsPoint(Zs.origin)===!1&&(Zs.intersectSphere(il,sp)===null||Zs.origin.distanceToSquared(sp)>(t.far-t.near)**2))&&(ip.copy(r).invert(),Zs.copy(t.ray).applyMatrix4(ip),!(i.boundingBox!==null&&Zs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Zs)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,y=d.length;m<y;m++){let x=d[m],_=o[x.materialIndex],S=Math.max(x.start,p.start),R=Math.min(a.count,Math.min(x.start+x.count,p.start+p.count));for(let w=S,C=R;w<C;w+=3){let v=a.getX(w),f=a.getX(w+1),g=a.getX(w+2);s=fl(this,_,t,i,c,h,u,v,f,g),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let x=m,_=y;x<_;x+=3){let S=a.getX(x),R=a.getX(x+1),w=a.getX(x+2);s=fl(this,o,t,i,c,h,u,S,R,w),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,y=d.length;m<y;m++){let x=d[m],_=o[x.materialIndex],S=Math.max(x.start,p.start),R=Math.min(l.count,Math.min(x.start+x.count,p.start+p.count));for(let w=S,C=R;w<C;w+=3){let v=w,f=w+1,g=w+2;s=fl(this,_,t,i,c,h,u,v,f,g),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let x=m,_=y;x<_;x+=3){let S=x,R=x+1,w=x+2;s=fl(this,o,t,i,c,h,u,S,R,w),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function ex(n,t,e,i,s,r,o,a){let l;if(t.side===vn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Cs,a),l===null)return null;ul.copy(a),ul.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(ul);return c<e.near||c>e.far?null:{distance:c,point:ul.clone(),object:n}}function fl(n,t,e,i,s,r,o,a,l,c){n.getVertexAttribute("position",a,sl),n.getVertexAttribute("position",l,rl),n.getVertexAttribute("position",c,ol);let h=ex(n,t,e,i,sl,rl,ol,lp);if(h){let u=new B;Lo.getBarycoord(lp,sl,rl,ol,u),s&&(n.getVertexAttribute("uv",a,al),n.getVertexAttribute("uv",l,ll),n.getVertexAttribute("uv",c,cl),h.uv=new ot().addScaledVector(al,u.x).addScaledVector(ll,u.y).addScaledVector(cl,u.z)),r&&(n.getVertexAttribute("uv1",a,al),n.getVertexAttribute("uv1",l,ll),n.getVertexAttribute("uv1",c,cl),h.uv1=new ot().addScaledVector(al,u.x).addScaledVector(ll,u.y).addScaledVector(cl,u.z)),o&&(n.getVertexAttribute("normal",a,rp),n.getVertexAttribute("normal",l,op),n.getVertexAttribute("normal",c,ap),h.normal=new B().addScaledVector(rp,u.x).addScaledVector(op,u.y).addScaledVector(ap,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new B,materialIndex:0};Lo.getNormal(sl,rl,ol,d.normal),h.face=d,h.barycoord=u}return h}var Or=class extends Pn{constructor(t=null,e=1,i=1,s,r,o,a,l,c=Fe,h=Fe,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Br=class extends _n{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Js=new Ur,nx=new ot(.5,.5),dl=new B,rs=class{constructor(t=new Si,e=new Si,i=new Si,s=new Si,r=new Si,o=new Si){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=oi,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],p=r[7],m=r[8],y=r[9],x=r[10],_=r[11],S=r[12],R=r[13],w=r[14],C=r[15];if(s[0].setComponents(c-o,p-h,_-m,C-S).normalize(),s[1].setComponents(c+o,p+h,_+m,C+S).normalize(),s[2].setComponents(c+a,p+u,_+y,C+R).normalize(),s[3].setComponents(c-a,p-u,_-y,C-R).normalize(),i)s[4].setComponents(l,d,x,w).normalize(),s[5].setComponents(c-l,p-d,_-x,C-w).normalize();else if(s[4].setComponents(c-l,p-d,_-x,C-w).normalize(),e===oi)s[5].setComponents(c+l,p+d,_+x,C+w).normalize();else if(e===Co)s[5].setComponents(l,d,x,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Js.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Js.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Js)}intersectsSprite(t){Js.center.set(0,0,0);let e=nx.distanceTo(t.center);return Js.radius=.7071067811865476+e,Js.applyMatrix4(t.matrixWorld),this.intersectsSphere(Js)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(dl.x=s.normal.x>0?t.max.x:t.min.x,dl.y=s.normal.y>0?t.max.y:t.min.y,dl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(dl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},cp=new Gt,Ol=class n{constructor(){this.coordinateSystem=oi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];cp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new rs),i[s].setFromProjectionMatrix(cp,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new rs),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Uo=class extends Pn{constructor(t=[],e=as,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var os=class extends Pn{constructor(t,e,i=wi,s,r,o,a=Fe,l=Fe,c,h=Oi,u=1){if(h!==Oi&&h!==Gi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Lr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Fo=class extends os{constructor(t,e=wi,i=as,s,r,o=Fe,a=Fe,l,c=Oi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Oo=class extends Pn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},jt=class n extends He{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,p=0;m("z","y","x",-1,-1,i,e,t,o,r,0),m("z","y","x",1,-1,i,e,-t,o,r,1),m("x","z","y",1,1,t,i,e,s,o,2),m("x","z","y",1,-1,t,i,-e,s,o,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ne(c,3)),this.setAttribute("normal",new ne(h,3)),this.setAttribute("uv",new ne(u,2));function m(y,x,_,S,R,w,C,v,f,g,M){let b=w/f,A=C/g,I=w/2,P=C/2,U=v/2,D=f+1,H=g+1,F=0,V=0,G=new B;for(let q=0;q<H;q++){let et=q*A-P;for(let ct=0;ct<D;ct++){let At=ct*b-I;G[y]=At*S,G[x]=et*R,G[_]=U,c.push(G.x,G.y,G.z),G[y]=0,G[x]=0,G[_]=v>0?1:-1,h.push(G.x,G.y,G.z),u.push(ct/f),u.push(1-q/g),F+=1}}for(let q=0;q<g;q++)for(let et=0;et<f;et++){let ct=d+et+D*q,At=d+et+D*(q+1),Z=d+(et+1)+D*(q+1),pt=d+(et+1)+D*q;l.push(ct,At,pt),l.push(At,Z,pt),V+=6}a.addGroup(p,V,M),p+=V,d+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ue=class n extends He{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],p=[],m=0,y=[],x=i/2,_=0;S(),o===!1&&(t>0&&R(!0),e>0&&R(!1)),this.setIndex(h),this.setAttribute("position",new ne(u,3)),this.setAttribute("normal",new ne(d,3)),this.setAttribute("uv",new ne(p,2));function S(){let w=new B,C=new B,v=0,f=(e-t)/i;for(let g=0;g<=r;g++){let M=[],b=g/r,A=b*(e-t)+t;for(let I=0;I<=s;I++){let P=I/s,U=P*l+a,D=Math.sin(U),H=Math.cos(U);C.x=A*D,C.y=-b*i+x,C.z=A*H,u.push(C.x,C.y,C.z),w.set(D,f,H).normalize(),d.push(w.x,w.y,w.z),p.push(P,1-b),M.push(m++)}y.push(M)}for(let g=0;g<s;g++)for(let M=0;M<r;M++){let b=y[M][g],A=y[M+1][g],I=y[M+1][g+1],P=y[M][g+1];(t>0||M!==0)&&(h.push(b,A,P),v+=3),(e>0||M!==r-1)&&(h.push(A,I,P),v+=3)}c.addGroup(_,v,0),_+=v}function R(w){let C=m,v=new ot,f=new B,g=0,M=w===!0?t:e,b=w===!0?1:-1;for(let I=1;I<=s;I++)u.push(0,x*b,0),d.push(0,b,0),p.push(.5,.5),m++;let A=m;for(let I=0;I<=s;I++){let U=I/s*l+a,D=Math.cos(U),H=Math.sin(U);f.x=M*H,f.y=x*b,f.z=M*D,u.push(f.x,f.y,f.z),d.push(0,b,0),v.x=D*.5+.5,v.y=H*.5*b+.5,p.push(v.x,v.y),m++}for(let I=0;I<s;I++){let P=C+I,U=A+I;w===!0?h.push(U,U+1,P):h.push(U+1,U,P),g+=3}c.addGroup(_,g,w===!0?1:2),_+=g}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Bo=class n extends ue{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Bl=class n extends He{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new ne(r,3)),this.setAttribute("normal",new ne(r.slice(),3)),this.setAttribute("uv",new ne(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(S){let R=new B,w=new B,C=new B;for(let v=0;v<e.length;v+=3)p(e[v+0],R),p(e[v+1],w),p(e[v+2],C),l(R,w,C,S)}function l(S,R,w,C){let v=C+1,f=[];for(let g=0;g<=v;g++){f[g]=[];let M=S.clone().lerp(w,g/v),b=R.clone().lerp(w,g/v),A=v-g;for(let I=0;I<=A;I++)I===0&&g===v?f[g][I]=M:f[g][I]=M.clone().lerp(b,I/A)}for(let g=0;g<v;g++)for(let M=0;M<2*(v-g)-1;M++){let b=Math.floor(M/2);M%2===0?(d(f[g][b+1]),d(f[g+1][b]),d(f[g][b])):(d(f[g][b+1]),d(f[g+1][b+1]),d(f[g+1][b]))}}function c(S){let R=new B;for(let w=0;w<r.length;w+=3)R.x=r[w+0],R.y=r[w+1],R.z=r[w+2],R.normalize().multiplyScalar(S),r[w+0]=R.x,r[w+1]=R.y,r[w+2]=R.z}function h(){let S=new B;for(let R=0;R<r.length;R+=3){S.x=r[R+0],S.y=r[R+1],S.z=r[R+2];let w=x(S)/2/Math.PI+.5,C=_(S)/Math.PI+.5;o.push(w,1-C)}m(),u()}function u(){for(let S=0;S<o.length;S+=6){let R=o[S+0],w=o[S+2],C=o[S+4],v=Math.max(R,w,C),f=Math.min(R,w,C);v>.9&&f<.1&&(R<.2&&(o[S+0]+=1),w<.2&&(o[S+2]+=1),C<.2&&(o[S+4]+=1))}}function d(S){r.push(S.x,S.y,S.z)}function p(S,R){let w=S*3;R.x=t[w+0],R.y=t[w+1],R.z=t[w+2]}function m(){let S=new B,R=new B,w=new B,C=new B,v=new ot,f=new ot,g=new ot;for(let M=0,b=0;M<r.length;M+=9,b+=6){S.set(r[M+0],r[M+1],r[M+2]),R.set(r[M+3],r[M+4],r[M+5]),w.set(r[M+6],r[M+7],r[M+8]),v.set(o[b+0],o[b+1]),f.set(o[b+2],o[b+3]),g.set(o[b+4],o[b+5]),C.copy(S).add(R).add(w).divideScalar(3);let A=x(C);y(v,b+0,S,A),y(f,b+2,R,A),y(g,b+4,w,A)}}function y(S,R,w,C){C<0&&S.x===1&&(o[R]=S.x-1),w.x===0&&w.z===0&&(o[R]=C/2/Math.PI+.5)}function x(S){return Math.atan2(S.z,-S.x)}function _(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){qt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],d=i[s+1]-h,p=(o-h)/d;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new ot:new B);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new B,s=[],r=[],o=[],a=new B,l=new Gt;for(let p=0;p<=t;p++){let m=p/t;s[p]=this.getTangentAt(m,new B)}r[0]=new B,o[0]=new B;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(ae(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,m))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(ae(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],p*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},kr=class extends jn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ot){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},kl=class extends kr{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ju(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,p*=h,s(o,a,d,p)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var hp=new B,up=new B,au=new Ju,lu=new Ju,cu=new Ju,zl=class extends jn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new B){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(up.subVectors(s[0],s[1]).add(s[0]),c=up);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(hp.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=hp),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),p),y=Math.pow(u.distanceToSquared(d),p),x=Math.pow(d.distanceToSquared(h),p);y<1e-4&&(y=1),m<1e-4&&(m=y),x<1e-4&&(x=y),au.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,y,x),lu.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,y,x),cu.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,y,x)}else this.curveType==="catmullrom"&&(au.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),lu.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),cu.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(au.calc(l),lu.calc(l),cu.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new B().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function fp(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function ix(n,t){let e=1-n;return e*e*t}function sx(n,t){return 2*(1-n)*n*t}function rx(n,t){return n*n*t}function wo(n,t,e,i){return ix(n,t)+sx(n,e)+rx(n,i)}function ox(n,t){let e=1-n;return e*e*e*t}function ax(n,t){let e=1-n;return 3*e*e*n*t}function lx(n,t){return 3*(1-n)*n*n*t}function cx(n,t){return n*n*n*t}function To(n,t,e,i,s){return ox(n,t)+ax(n,e)+lx(n,i)+cx(n,s)}var ko=class extends jn{constructor(t=new ot,e=new ot,i=new ot,s=new ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new ot){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(To(t,s.x,r.x,o.x,a.x),To(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Gl=class extends jn{constructor(t=new B,e=new B,i=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new B){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(To(t,s.x,r.x,o.x,a.x),To(t,s.y,r.y,o.y,a.y),To(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},zo=class extends jn{constructor(t=new ot,e=new ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ot){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Vl=class extends jn{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Go=class extends jn{constructor(t=new ot,e=new ot,i=new ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ot){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(wo(t,s.x,r.x,o.x),wo(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Hl=class extends jn{constructor(t=new B,e=new B,i=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new B){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(wo(t,s.x,r.x,o.x),wo(t,s.y,r.y,o.y),wo(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Vo=class extends jn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ot){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(fp(a,l.x,c.x,h.x,u.x),fp(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new ot().fromArray(s))}return this}},pu=Object.freeze({__proto__:null,ArcCurve:kl,CatmullRomCurve3:zl,CubicBezierCurve:ko,CubicBezierCurve3:Gl,EllipseCurve:kr,LineCurve:zo,LineCurve3:Vl,QuadraticBezierCurve:Go,QuadraticBezierCurve3:Hl,SplineCurve:Vo}),Wl=class extends jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new pu[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new pu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ho=class extends Wl{constructor(t){super(),this.type="Path",this.currentPoint=new ot,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new zo(this.currentPoint.clone(),new ot(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Go(this.currentPoint.clone(),new ot(t,e),new ot(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new ko(this.currentPoint.clone(),new ot(t,e),new ot(i,s),new ot(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Vo(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new kr(t,e,i,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},zr=class extends Ho{constructor(t){super(t),this.uuid=Yr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Ho().fromJSON(s))}return this}};function hx(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=rm(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=mx(n,t,r,e)),n.length>80*e){a=n[0],l=n[1];let h=a,u=l;for(let d=e;d<s;d+=e){let p=n[d],m=n[d+1];p<a&&(a=p),m<l&&(l=m),p>h&&(h=p),m>u&&(u=m)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Wo(r,o,e,a,l,c,0),o}function rm(n,t,e,i,s){let r;if(s===Ax(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=dp(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=dp(o/i|0,n[o],n[o+1],r);return r&&Gr(r,r.next)&&(qo(r),r=r.next),r}function er(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Gr(e,e.next)||Ye(e.prev,e,e.next)===0)){if(qo(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Wo(n,t,e,i,s,r,o){if(!n)return;!o&&r&&yx(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?fx(n,i,s,r):ux(n)){t.push(l.i,n.i,c.i),qo(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=dx(er(n),t),Wo(n,t,e,i,s,r,2)):o===2&&px(n,t,e,i,s,r):Wo(er(n),t,e,i,s,r,1);break}}}function ux(n){let t=n.prev,e=n,i=n.next;if(Ye(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(s,r,o),u=Math.min(a,l,c),d=Math.max(s,r,o),p=Math.max(a,l,c),m=i.next;for(;m!==t;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=p&&So(s,a,r,l,o,c,m.x,m.y)&&Ye(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function fx(n,t,e,i){let s=n.prev,r=n,o=n.next;if(Ye(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,p=Math.min(a,l,c),m=Math.min(h,u,d),y=Math.max(a,l,c),x=Math.max(h,u,d),_=mu(p,m,t,e,i),S=mu(y,x,t,e,i),R=n.prevZ,w=n.nextZ;for(;R&&R.z>=_&&w&&w.z<=S;){if(R.x>=p&&R.x<=y&&R.y>=m&&R.y<=x&&R!==s&&R!==o&&So(a,h,l,u,c,d,R.x,R.y)&&Ye(R.prev,R,R.next)>=0||(R=R.prevZ,w.x>=p&&w.x<=y&&w.y>=m&&w.y<=x&&w!==s&&w!==o&&So(a,h,l,u,c,d,w.x,w.y)&&Ye(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;R&&R.z>=_;){if(R.x>=p&&R.x<=y&&R.y>=m&&R.y<=x&&R!==s&&R!==o&&So(a,h,l,u,c,d,R.x,R.y)&&Ye(R.prev,R,R.next)>=0)return!1;R=R.prevZ}for(;w&&w.z<=S;){if(w.x>=p&&w.x<=y&&w.y>=m&&w.y<=x&&w!==s&&w!==o&&So(a,h,l,u,c,d,w.x,w.y)&&Ye(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function dx(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Gr(i,s)&&am(i,e,e.next,s)&&Xo(i,s)&&Xo(s,i)&&(t.push(i.i,e.i,s.i),qo(e),qo(e.next),e=n=s),e=e.next}while(e!==n);return er(e)}function px(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Sx(o,a)){let l=lm(o,a);o=er(o,o.next),l=er(l,l.next),Wo(o,t,e,i,s,r,0),Wo(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function mx(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=rm(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Mx(c))}s.sort(gx);for(let r=0;r<s.length;r++)e=xx(s[r],e);return e}function gx(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function xx(n,t){let e=_x(n,t);if(!e)return t;let i=lm(e,n);return er(i,i.next),er(e,e.next)}function _x(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(Gr(n,e))return e;do{if(Gr(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&om(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let u=Math.abs(s-e.y)/(i-e.x);Xo(e,n)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&vx(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function vx(n,t){return Ye(n.prev,n,t.prev)<0&&Ye(t.next,n,n.next)<0}function yx(n,t,e,i){let s=n;do s.z===0&&(s.z=mu(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,bx(s)}function bx(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function mu(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Mx(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function om(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function So(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&om(n,t,e,i,s,r,o,a)}function Sx(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!wx(n,t)&&(Xo(n,t)&&Xo(t,n)&&Tx(n,t)&&(Ye(n.prev,n,t.prev)||Ye(n,t.prev,t))||Gr(n,t)&&Ye(n.prev,n,n.next)>0&&Ye(t.prev,t,t.next)>0)}function Ye(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Gr(n,t){return n.x===t.x&&n.y===t.y}function am(n,t,e,i){let s=ml(Ye(n,t,e)),r=ml(Ye(n,t,i)),o=ml(Ye(e,i,n)),a=ml(Ye(e,i,t));return!!(s!==r&&o!==a||s===0&&pl(n,e,t)||r===0&&pl(n,i,t)||o===0&&pl(e,n,i)||a===0&&pl(e,t,i))}function pl(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function ml(n){return n>0?1:n<0?-1:0}function wx(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&am(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Xo(n,t){return Ye(n.prev,n,n.next)<0?Ye(n,t,n.next)>=0&&Ye(n,n.prev,t)>=0:Ye(n,t,n.prev)<0||Ye(n,n.next,t)<0}function Tx(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function lm(n,t){let e=gu(n.i,n.x,n.y),i=gu(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function dp(n,t,e,i){let s=gu(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function qo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function gu(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ax(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var xu=class{static triangulate(t,e,i=2){return hx(t,e,i)}},js=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];pp(t),mp(i,t);let o=t.length;e.forEach(pp);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,mp(i,e[l]);let a=xu.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function pp(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function mp(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Yo=class n extends He{constructor(t=new zr([new ot(.5,.5),new ot(-.5,.5),new ot(-.5,-.5),new ot(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new ne(s,3)),this.setAttribute("uv",new ne(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:p-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,x=e.bevelSegments!==void 0?e.bevelSegments:3,_=e.extrudePath,S=e.UVGenerator!==void 0?e.UVGenerator:Ex,R,w=!1,C,v,f,g;if(_){R=_.getSpacedPoints(h),w=!0,d=!1;let tt=_.isCatmullRomCurve3?_.closed:!1;C=_.computeFrenetFrames(h,tt),v=new B,f=new B,g=new B}d||(x=0,p=0,m=0,y=0);let M=a.extractPoints(c),b=M.shape,A=M.holes;!js.isClockWise(b)&&(b=b.reverse());for(let tt=0,ft=A.length;tt<ft;tt++){let lt=A[tt];js.isClockWise(lt)&&(A[tt]=lt.reverse())}function P(tt){let lt=10000000000000001e-36,Rt=tt[0];for(let _t=1;_t<=tt.length;_t++){let Qt=_t%tt.length,Ot=tt[Qt],le=Ot.x-Rt.x,fe=Ot.y-Rt.y,ve=le*le+fe*fe,z=Math.max(Math.abs(Ot.x),Math.abs(Ot.y),Math.abs(Rt.x),Math.abs(Rt.y)),on=lt*z*z;if(ve<=on){tt.splice(Qt,1),_t--;continue}Rt=Ot}}P(b),A.forEach(P);let U=A.length,D=b;for(let tt=0;tt<U;tt++){let ft=A[tt];b=b.concat(ft)}function H(tt,ft,lt){return ft||Wt("ExtrudeGeometry: vec does not exist"),tt.clone().addScaledVector(ft,lt)}let F=b.length;function V(tt,ft,lt){let Rt,_t,Qt,Ot=tt.x-ft.x,le=tt.y-ft.y,fe=lt.x-tt.x,ve=lt.y-tt.y,z=Ot*Ot+le*le,on=Ot*ve-le*fe;if(Math.abs(on)>Number.EPSILON){let ce=Math.sqrt(z),Re=Math.sqrt(fe*fe+ve*ve),ht=ft.x-le/ce,Ze=ft.y+Ot/ce,Ht=lt.x-ve/Re,Jt=lt.y+fe/Re,L=((Ht-ht)*ve-(Jt-Ze)*fe)/(Ot*ve-le*fe);Rt=ht+Ot*L-tt.x,_t=Ze+le*L-tt.y;let T=Rt*Rt+_t*_t;if(T<=2)return new ot(Rt,_t);Qt=Math.sqrt(T/2)}else{let ce=!1;Ot>Number.EPSILON?fe>Number.EPSILON&&(ce=!0):Ot<-Number.EPSILON?fe<-Number.EPSILON&&(ce=!0):Math.sign(le)===Math.sign(ve)&&(ce=!0),ce?(Rt=-le,_t=Ot,Qt=Math.sqrt(z)):(Rt=Ot,_t=le,Qt=Math.sqrt(z/2))}return new ot(Rt/Qt,_t/Qt)}let G=[];for(let tt=0,ft=D.length,lt=ft-1,Rt=tt+1;tt<ft;tt++,lt++,Rt++)lt===ft&&(lt=0),Rt===ft&&(Rt=0),G[tt]=V(D[tt],D[lt],D[Rt]);let q=[],et,ct=G.concat();for(let tt=0,ft=U;tt<ft;tt++){let lt=A[tt];et=[];for(let Rt=0,_t=lt.length,Qt=_t-1,Ot=Rt+1;Rt<_t;Rt++,Qt++,Ot++)Qt===_t&&(Qt=0),Ot===_t&&(Ot=0),et[Rt]=V(lt[Rt],lt[Qt],lt[Ot]);q.push(et),ct=ct.concat(et)}let At;if(x===0)At=js.triangulateShape(D,A);else{let tt=[],ft=[];for(let lt=0;lt<x;lt++){let Rt=lt/x,_t=p*Math.cos(Rt*Math.PI/2),Qt=m*Math.sin(Rt*Math.PI/2)+y;for(let Ot=0,le=D.length;Ot<le;Ot++){let fe=H(D[Ot],G[Ot],Qt);kt(fe.x,fe.y,-_t),Rt===0&&tt.push(fe)}for(let Ot=0,le=U;Ot<le;Ot++){let fe=A[Ot];et=q[Ot];let ve=[];for(let z=0,on=fe.length;z<on;z++){let ce=H(fe[z],et[z],Qt);kt(ce.x,ce.y,-_t),Rt===0&&ve.push(ce)}Rt===0&&ft.push(ve)}}At=js.triangulateShape(tt,ft)}let Z=At.length,pt=m+y;for(let tt=0;tt<F;tt++){let ft=d?H(b[tt],ct[tt],pt):b[tt];w?(f.copy(C.normals[0]).multiplyScalar(ft.x),v.copy(C.binormals[0]).multiplyScalar(ft.y),g.copy(R[0]).add(f).add(v),kt(g.x,g.y,g.z)):kt(ft.x,ft.y,0)}for(let tt=1;tt<=h;tt++)for(let ft=0;ft<F;ft++){let lt=d?H(b[ft],ct[ft],pt):b[ft];w?(f.copy(C.normals[tt]).multiplyScalar(lt.x),v.copy(C.binormals[tt]).multiplyScalar(lt.y),g.copy(R[tt]).add(f).add(v),kt(g.x,g.y,g.z)):kt(lt.x,lt.y,u/h*tt)}for(let tt=x-1;tt>=0;tt--){let ft=tt/x,lt=p*Math.cos(ft*Math.PI/2),Rt=m*Math.sin(ft*Math.PI/2)+y;for(let _t=0,Qt=D.length;_t<Qt;_t++){let Ot=H(D[_t],G[_t],Rt);kt(Ot.x,Ot.y,u+lt)}for(let _t=0,Qt=A.length;_t<Qt;_t++){let Ot=A[_t];et=q[_t];for(let le=0,fe=Ot.length;le<fe;le++){let ve=H(Ot[le],et[le],Rt);w?kt(ve.x,ve.y+R[h-1].y,R[h-1].x+lt):kt(ve.x,ve.y,u+lt)}}}Et(),Ft();function Et(){let tt=s.length/3;if(d){let ft=0,lt=F*ft;for(let Rt=0;Rt<Z;Rt++){let _t=At[Rt];Ce(_t[2]+lt,_t[1]+lt,_t[0]+lt)}ft=h+x*2,lt=F*ft;for(let Rt=0;Rt<Z;Rt++){let _t=At[Rt];Ce(_t[0]+lt,_t[1]+lt,_t[2]+lt)}}else{for(let ft=0;ft<Z;ft++){let lt=At[ft];Ce(lt[2],lt[1],lt[0])}for(let ft=0;ft<Z;ft++){let lt=At[ft];Ce(lt[0]+F*h,lt[1]+F*h,lt[2]+F*h)}}i.addGroup(tt,s.length/3-tt,0)}function Ft(){let tt=s.length/3,ft=0;vt(D,ft),ft+=D.length;for(let lt=0,Rt=A.length;lt<Rt;lt++){let _t=A[lt];vt(_t,ft),ft+=_t.length}i.addGroup(tt,s.length/3-tt,1)}function vt(tt,ft){let lt=tt.length;for(;--lt>=0;){let Rt=lt,_t=lt-1;_t<0&&(_t=tt.length-1);for(let Qt=0,Ot=h+x*2;Qt<Ot;Qt++){let le=F*Qt,fe=F*(Qt+1),ve=ft+Rt+le,z=ft+_t+le,on=ft+_t+fe,ce=ft+Rt+fe;Vt(ve,z,on,ce)}}}function kt(tt,ft,lt){l.push(tt),l.push(ft),l.push(lt)}function Ce(tt,ft,lt){oe(tt),oe(ft),oe(lt);let Rt=s.length/3,_t=S.generateTopUV(i,s,Rt-3,Rt-2,Rt-1);ge(_t[0]),ge(_t[1]),ge(_t[2])}function Vt(tt,ft,lt,Rt){oe(tt),oe(ft),oe(Rt),oe(ft),oe(lt),oe(Rt);let _t=s.length/3,Qt=S.generateSideWallUV(i,s,_t-6,_t-3,_t-2,_t-1);ge(Qt[0]),ge(Qt[1]),ge(Qt[3]),ge(Qt[1]),ge(Qt[2]),ge(Qt[3])}function oe(tt){s.push(l[tt*3+0]),s.push(l[tt*3+1]),s.push(l[tt*3+2])}function ge(tt){r.push(tt.x),r.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Cx(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new pu[s.type]().fromJSON(s)),new n(i,t.options)}},Ex={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new ot(r,o),new ot(a,l),new ot(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],d=t[s*3],p=t[s*3+1],m=t[s*3+2],y=t[r*3],x=t[r*3+1],_=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ot(o,1-l),new ot(c,1-u),new ot(d,1-m),new ot(y,1-_)]:[new ot(a,1-l),new ot(h,1-u),new ot(p,1-m),new ot(x,1-_)]}};function Cx(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ws=class n extends Bl{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},$o=class n extends He{constructor(t=[new ot(0,-.5),new ot(.5,0),new ot(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=ae(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new B,d=new ot,p=new B,m=new B,y=new B,x=0,_=0;for(let S=0;S<=t.length-1;S++)switch(S){case 0:x=t[S+1].x-t[S].x,_=t[S+1].y-t[S].y,p.x=_*1,p.y=-x,p.z=_*0,y.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:x=t[S+1].x-t[S].x,_=t[S+1].y-t[S].y,p.x=_*1,p.y=-x,p.z=_*0,m.copy(p),p.x+=y.x,p.y+=y.y,p.z+=y.z,p.normalize(),l.push(p.x,p.y,p.z),y.copy(m)}for(let S=0;S<=e;S++){let R=i+S*h*s,w=Math.sin(R),C=Math.cos(R);for(let v=0;v<=t.length-1;v++){u.x=t[v].x*w,u.y=t[v].y,u.z=t[v].x*C,o.push(u.x,u.y,u.z),d.x=S/e,d.y=v/(t.length-1),a.push(d.x,d.y);let f=l[3*v+0]*w,g=l[3*v+1],M=l[3*v+0]*C;c.push(f,g,M)}}for(let S=0;S<e;S++)for(let R=0;R<t.length-1;R++){let w=R+S*t.length,C=w,v=w+t.length,f=w+t.length+1,g=w+1;r.push(C,v,g),r.push(f,g,v)}this.setIndex(r),this.setAttribute("position",new ne(o,3)),this.setAttribute("uv",new ne(a,2)),this.setAttribute("normal",new ne(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var Zo=class n extends He{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,p=[],m=[],y=[],x=[];for(let _=0;_<h;_++){let S=_*d-o;for(let R=0;R<c;R++){let w=R*u-r;m.push(w,-S,0),y.push(0,0,1),x.push(R/a),x.push(1-_/l)}}for(let _=0;_<l;_++)for(let S=0;S<a;S++){let R=S+c*_,w=S+c*(_+1),C=S+1+c*(_+1),v=S+1+c*_;p.push(R,w,v),p.push(w,C,v)}this.setIndex(p),this.setAttribute("position",new ne(m,3)),this.setAttribute("normal",new ne(y,3)),this.setAttribute("uv",new ne(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Jo=class n extends He{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=t,d=(e-t)/s,p=new B,m=new ot;for(let y=0;y<=s;y++){for(let x=0;x<=i;x++){let _=r+x/i*o;p.x=u*Math.cos(_),p.y=u*Math.sin(_),l.push(p.x,p.y,p.z),c.push(0,0,1),m.x=(p.x/e+1)/2,m.y=(p.y/e+1)/2,h.push(m.x,m.y)}u+=d}for(let y=0;y<s;y++){let x=y*(i+1);for(let _=0;_<i;_++){let S=_+x,R=S,w=S+i+1,C=S+i+2,v=S+1;a.push(R,w,v),a.push(w,C,v)}}this.setIndex(a),this.setAttribute("position",new ne(l,3)),this.setAttribute("normal",new ne(c,3)),this.setAttribute("uv",new ne(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var On=class n extends He{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new B,d=new B,p=[],m=[],y=[],x=[];for(let _=0;_<=i;_++){let S=[],R=_/i,w=o+R*a,C=t*Math.cos(w),v=Math.sqrt(t*t-C*C),f=0;_===0&&o===0?f=.5/e:_===i&&l===Math.PI&&(f=-.5/e);for(let g=0;g<=e;g++){let M=g/e,b=s+M*r;u.x=-v*Math.cos(b),u.y=C,u.z=v*Math.sin(b),m.push(u.x,u.y,u.z),d.copy(u).normalize(),y.push(d.x,d.y,d.z),x.push(M+f,1-R),S.push(c++)}h.push(S)}for(let _=0;_<i;_++)for(let S=0;S<e;S++){let R=h[_][S+1],w=h[_][S],C=h[_+1][S],v=h[_+1][S+1];(_!==0||o>0)&&p.push(R,w,v),(_!==i-1||l<Math.PI)&&p.push(w,C,v)}this.setIndex(p),this.setAttribute("position",new ne(m,3)),this.setAttribute("normal",new ne(y,3)),this.setAttribute("uv",new ne(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function rr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(gp(s))s.isRenderTargetTexture?(qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(gp(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Ln(n){let t={};for(let e=0;e<n.length;e++){let i=rr(n[e]);for(let s in i)t[s]=i[s]}return t}function gp(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Rx(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Ku(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pe.workingColorSpace}var cm={clone:rr,merge:Ln},Px=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ix=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,zn=class extends tr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Px,this.fragmentShader=Ix,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=rr(t.uniforms),this.uniformsGroups=Rx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new _e().setHex(s.value);break;case"v2":this.uniforms[i].value=new ot().fromArray(s.value);break;case"v3":this.uniforms[i].value=new B().fromArray(s.value);break;case"v4":this.uniforms[i].value=new ke().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Kt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Gt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Xl=class extends zn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var ql=class extends tr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Yl=class extends tr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ar(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function gl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Ts=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},$l=class extends Ts{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:uu,endingEnd:uu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case fu:r=t,a=2*e-i;break;case du:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case fu:o=t,l=2*i-e;break;case du:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,m=(i-e)/(s-e),y=m*m,x=y*m,_=-d*x+2*d*y-d*m,S=(1+d)*x+(-1.5-2*d)*y+(-.5+d)*m+1,R=(-1-p)*x+(1.5+p)*y+.5*m,w=p*x-p*y;for(let C=0;C!==a;++C)r[C]=_*o[h+C]+S*o[c+C]+R*o[l+C]+w*o[u+C];return r}},Zl=class extends Ts{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},Jl=class extends Ts{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Kl=class extends Ts{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(i-e)/(s-e),y=1-m;for(let x=0;x!==a;++x)r[x]=o[c+x]*y+o[l+x]*m;return r}let d=a*2,p=t-1;for(let m=0;m!==a;++m){let y=o[c+m],x=o[l+m],_=p*d+m*2,S=u[_],R=u[_+1],w=t*d+m*2,C=h[w],v=h[w+1],f=Dx(i,e,S,C,s);r[m]=hm(f,y,R,v,x)}return r}};function hm(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Lx(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Dx(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=hm(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=Lx(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Qn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ar(e,this.TimeBufferType),this.values=Ar(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ar(t.times,Array),values:Ar(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),gl(t.settings)&&(i.settings={inTangents:Ar(t.settings.inTangents,Array),outTangents:Ar(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Jl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Zl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new $l(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Kl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ao:e=this.InterpolantFactoryMethodDiscrete;break;case Il:e=this.InterpolantFactoryMethodLinear;break;case yl:e=this.InterpolantFactoryMethodSmooth;break;case hu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return qt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ao;case this.InterpolantFactoryMethodLinear:return Il;case this.InterpolantFactoryMethodSmooth:return yl;case this.InterpolantFactoryMethodBezier:return hu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;gl(this.settings)&&(xp(this.settings.inTangents,t),xp(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;gl(this.settings)&&(_p(this.settings.inTangents,t),_p(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Wt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Wt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){Wt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Wt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Ng(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Wt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===yl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*i,d=u-i,p=u+i;for(let m=0;m!==i;++m){let y=e[u+m];if(y!==e[d+m]||y!==e[p+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,d=o*i;for(let p=0;p!==i;++p)e[d+p]=e[u+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,gl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function xp(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function _p(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Qn.prototype.ValueTypeName="";Qn.prototype.TimeBufferType=Float32Array;Qn.prototype.ValueBufferType=Float32Array;Qn.prototype.DefaultInterpolation=Il;var As=class extends Qn{constructor(t,e,i){super(t,e,i)}};As.prototype.ValueTypeName="bool";As.prototype.ValueBufferType=Array;As.prototype.DefaultInterpolation=Ao;As.prototype.InterpolantFactoryMethodLinear=void 0;As.prototype.InterpolantFactoryMethodSmooth=void 0;var jl=class extends Qn{constructor(t,e,i,s){super(t,e,i,s)}};jl.prototype.ValueTypeName="color";var Ql=class extends Qn{constructor(t,e,i,s){super(t,e,i,s)}};Ql.prototype.ValueTypeName="number";var tc=class extends Ts{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)ai.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ko=class extends Qn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new tc(this.times,this.values,this.getValueSize(),t)}};Ko.prototype.ValueTypeName="quaternion";Ko.prototype.InterpolantFactoryMethodSmooth=void 0;var Es=class extends Qn{constructor(t,e,i){super(t,e,i)}};Es.prototype.ValueTypeName="string";Es.prototype.ValueBufferType=Array;Es.prototype.DefaultInterpolation=Ao;Es.prototype.InterpolantFactoryMethodLinear=void 0;Es.prototype.InterpolantFactoryMethodSmooth=void 0;var ec=class extends Qn{constructor(t,e,i,s){super(t,e,i,s)}};ec.prototype.ValueTypeName="vector";var nc=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],m=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},um=new nc,ic=class{constructor(t){this.manager=t!==void 0?t:um,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ic.DEFAULT_MATERIAL_NAME="__DEFAULT";var xl=new B,_l=new ai,Ni=new B,jo=class extends ki{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Gt,this.projectionMatrix=new Gt,this.projectionMatrixInverse=new Gt,this.coordinateSystem=oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(xl,_l,Ni),Ni.x===1&&Ni.y===1&&Ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xl,_l,Ni.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(xl,_l,Ni),Ni.x===1&&Ni.y===1&&Ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xl,_l,Ni.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ss=new B,vp=new ot,yp=new ot,Rn=class extends jo{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ll*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Bh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ll*2*Math.atan(Math.tan(Bh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ss.x,Ss.y).multiplyScalar(-t/Ss.z),Ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ss.x,Ss.y).multiplyScalar(-t/Ss.z)}getViewSize(t,e){return this.getViewBounds(t,vp,yp),e.subVectors(yp,vp)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Bh*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Vr=class extends jo{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Qo=class extends He{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Er=-90,Cr=1,Hr=class extends ki{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Rn(Er,Cr,t,e);s.layers=this.layers,this.add(s);let r=new Rn(Er,Cr,t,e);r.layers=this.layers,this.add(r);let o=new Rn(Er,Cr,t,e);o.layers=this.layers,this.add(o);let a=new Rn(Er,Cr,t,e);a.layers=this.layers,this.add(a);let l=new Rn(Er,Cr,t,e);l.layers=this.layers,this.add(l);let c=new Rn(Er,Cr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===oi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Co)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let x=!1;t.isWebGLRenderer===!0?x=t.state.buffers.depth.getReversed():x=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=y,t.setRenderTarget(i,5,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},sc=class extends Rn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var ju="\\[\\]\\.:\\/",Nx=new RegExp("["+ju+"]","g"),Qu="[^"+ju+"]",Ux="[^"+ju.replace("\\.","")+"]",Fx=/((?:WC+[\/:])*)/.source.replace("WC",Qu),Ox=/(WCOD+)?/.source.replace("WCOD",Ux),Bx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Qu),kx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Qu),zx=new RegExp("^"+Fx+Ox+Bx+kx+"$"),Gx=["material","materials","bones","map"],vl=["__proto__","constructor","prototype"],_u=class{constructor(t,e,i){let s=i||Be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Be=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Nx,"")}static parseTrackName(t){let e=zx.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Gx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(vl.includes(i)||vl.includes(e.objectIndex)||vl.includes(s)||vl.includes(r)){Wt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Wt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Wt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Wt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Wt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Wt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Wt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Wt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Be.Composite=_u;Be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Be.prototype.GetterByBindingType=[Be.prototype._getValue_direct,Be.prototype._getValue_array,Be.prototype._getValue_arrayElement,Be.prototype._getValue_toArray];Be.prototype.SetterByBindingTypeAndVersioning=[[Be.prototype._setValue_direct,Be.prototype._setValue_direct_setNeedsUpdate,Be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_array,Be.prototype._setValue_array_setNeedsUpdate,Be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_arrayElement,Be.prototype._setValue_arrayElement_setNeedsUpdate,Be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_fromArray,Be.prototype._setValue_fromArray_setNeedsUpdate,Be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var wM=new Float32Array(1);var vu=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function tf(n,t,e,i){let s=Vx(i);switch(e){case zu:return n*t;case Vu:return n*t/s.components*s.byteLength;case cc:return n*t/s.components*s.byteLength;case Vi:return n*t*2/s.components*s.byteLength;case hc:return n*t*2/s.components*s.byteLength;case Gu:return n*t*3/s.components*s.byteLength;case Ai:return n*t*4/s.components*s.byteLength;case uc:return n*t*4/s.components*s.byteLength;case ia:case sa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ra:case oa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case dc:case mc:return Math.max(n,16)*Math.max(t,8)/4;case fc:case pc:return Math.max(n,8)*Math.max(t,8)/2;case gc:case xc:case vc:case yc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case _c:case aa:case bc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Mc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Sc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case wc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Tc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Ac:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Ec:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Cc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Rc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Pc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Ic:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Lc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Dc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Nc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Uc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Fc:case Oc:case Bc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case kc:case zc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case la:case Gc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Vx(n){switch(n){case ti:case Fu:return{byteLength:1,components:1};case qr:case Ou:case Ti:return{byteLength:2,components:1};case ac:case lc:return{byteLength:2,components:4};case wi:case oc:case ci:return{byteLength:4,components:1};case Bu:case ku:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Dm(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Wx(n){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,d=h.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,h,u),l.onUploadCallback();let m;if(h instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=n.HALF_FLOAT;else if(h instanceof Uint16Array)m=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=n.SHORT;else if(h instanceof Uint32Array)m=n.UNSIGNED_INT;else if(h instanceof Int32Array)m=n.INT;else if(h instanceof Int8Array)m=n.BYTE;else if(h instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,h){let u=c.array,d=c.updateRanges;if(n.bindBuffer(h,l),d.length===0)n.bufferSubData(h,0,u);else{d.sort(s);let p=0;for(let m=1;m<d.length;m++){let y=d[p],x=d[m];x.start<=y.start+y.count+1?y.count=Math.max(y.count,x.start+x.count-y.start):(++p,d[p]=x)}d.length=p+1;for(let m=0,y=d.length;m<y;m++){let x=d[m];n.bufferSubData(h,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var Xx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qx=`#ifdef USE_ALPHAHASH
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
#endif`,Yx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$x=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Kx=`#ifdef USE_AOMAP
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
#endif`,jx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qx=`#ifdef USE_BATCHING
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
#endif`,t_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,e_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,n_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,i_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,s_=`#ifdef USE_IRIDESCENCE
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
#endif`,r_=`#ifdef USE_BUMPMAP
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
#endif`,o_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,a_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,l_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,c_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,h_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,u_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,f_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,d_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,p_=`#define PI 3.141592653589793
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
} // validated`,m_=`vec3 transformedNormal = objectNormal;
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
#endif`,g_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,x_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,__=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,v_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,y_="gl_FragColor = linearToOutputTexel( gl_FragColor );",b_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,M_=`#ifdef USE_ENVMAP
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
#endif`,S_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,w_=`#ifdef USE_ENVMAP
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
#endif`,T_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,A_=`#ifdef USE_ENVMAP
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
#endif`,E_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,C_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,R_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,P_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,I_=`#ifdef USE_GRADIENTMAP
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
}`,L_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,D_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,N_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,U_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,F_=`#ifdef USE_ANISOTROPY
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
#endif`,O_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,B_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,k_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,z_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,G_=`PhysicalMaterial material;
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
#endif`,V_=`uniform sampler2D dfgLUT;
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
}`,H_=`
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
#endif`,W_=`#if defined( RE_IndirectDiffuse )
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
#endif`,X_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,q_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Y_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Z_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,J_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,K_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,j_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Q_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,tv=`#if defined( USE_POINTS_UV )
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
#endif`,ev=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,nv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,iv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sv=`#if defined( USE_MORPHCOLORS )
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
#endif`,rv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ov=`#ifdef USE_MORPHTARGETS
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
#endif`,av=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,cv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,hv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,uv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,dv=`#ifdef USE_NORMALMAP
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
#endif`,pv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,mv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_v=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,yv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Mv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Tv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Av=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ev=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Rv=`float getShadowMask() {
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
}`,Pv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Iv=`#ifdef USE_SKINNING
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
#endif`,Lv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Dv=`#ifdef USE_SKINNING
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
#endif`,Nv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Uv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Fv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ov=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Bv=`#ifdef USE_TRANSMISSION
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
#endif`,kv=`#ifdef USE_TRANSMISSION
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
#endif`,zv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Wv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Xv=`uniform sampler2D t2D;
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
}`,qv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yv=`uniform float backgroundBlurriness;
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
}`,$v=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jv=`#include <common>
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
}`,Kv=`#if DEPTH_PACKING == 3200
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
}`,jv=`#define DISTANCE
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
}`,Qv=`#define DISTANCE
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
}`,t1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,e1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n1=`uniform float scale;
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
}`,i1=`uniform vec3 diffuse;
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
}`,s1=`#include <common>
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
}`,r1=`uniform vec3 diffuse;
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
}`,o1=`#define LAMBERT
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
}`,a1=`#define LAMBERT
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
}`,l1=`#define MATCAP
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
}`,c1=`#define MATCAP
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
}`,h1=`#define NORMAL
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
}`,u1=`#define NORMAL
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
}`,f1=`#define PHONG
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
}`,d1=`#define PHONG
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
}`,p1=`#define STANDARD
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
}`,m1=`#define STANDARD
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
}`,g1=`#define TOON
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
}`,x1=`#define TOON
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
}`,_1=`uniform float size;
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
}`,v1=`uniform vec3 diffuse;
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
}`,y1=`#include <common>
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
}`,b1=`uniform vec3 color;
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
}`,M1=`uniform float rotation;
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
}`,S1=`uniform vec3 diffuse;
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
}`,se={alphahash_fragment:Xx,alphahash_pars_fragment:qx,alphamap_fragment:Yx,alphamap_pars_fragment:$x,alphatest_fragment:Zx,alphatest_pars_fragment:Jx,aomap_fragment:Kx,aomap_pars_fragment:jx,batching_pars_vertex:Qx,batching_vertex:t_,begin_vertex:e_,beginnormal_vertex:n_,bsdfs:i_,iridescence_fragment:s_,bumpmap_pars_fragment:r_,clipping_planes_fragment:o_,clipping_planes_pars_fragment:a_,clipping_planes_pars_vertex:l_,clipping_planes_vertex:c_,color_fragment:h_,color_pars_fragment:u_,color_pars_vertex:f_,color_vertex:d_,common:p_,defaultnormal_vertex:m_,displacementmap_pars_vertex:g_,displacementmap_vertex:x_,emissivemap_fragment:__,emissivemap_pars_fragment:v_,colorspace_fragment:y_,colorspace_pars_fragment:b_,envmap_fragment:M_,envmap_common_pars_fragment:S_,envmap_pars_fragment:w_,envmap_pars_vertex:T_,envmap_physical_pars_fragment:F_,envmap_vertex:A_,fog_vertex:E_,fog_pars_vertex:C_,fog_fragment:R_,fog_pars_fragment:P_,gradientmap_pars_fragment:I_,lightmap_pars_fragment:L_,lights_lambert_fragment:D_,lights_lambert_pars_fragment:N_,lights_pars_begin:U_,lights_toon_fragment:O_,lights_toon_pars_fragment:B_,lights_phong_fragment:k_,lights_phong_pars_fragment:z_,lights_physical_fragment:G_,lights_physical_pars_fragment:V_,lights_fragment_begin:H_,lights_fragment_maps:W_,lights_fragment_end:X_,lightprobes_pars_fragment:q_,logdepthbuf_fragment:Y_,logdepthbuf_pars_fragment:$_,logdepthbuf_pars_vertex:Z_,logdepthbuf_vertex:J_,map_fragment:K_,map_pars_fragment:j_,map_particle_fragment:Q_,map_particle_pars_fragment:tv,metalnessmap_fragment:ev,metalnessmap_pars_fragment:nv,morphinstance_vertex:iv,morphcolor_vertex:sv,morphnormal_vertex:rv,morphtarget_pars_vertex:ov,morphtarget_vertex:av,normal_fragment_begin:lv,normal_fragment_maps:cv,normal_pars_fragment:hv,normal_pars_vertex:uv,normal_vertex:fv,normalmap_pars_fragment:dv,clearcoat_normal_fragment_begin:pv,clearcoat_normal_fragment_maps:mv,clearcoat_pars_fragment:gv,iridescence_pars_fragment:xv,opaque_fragment:_v,packing:vv,premultiplied_alpha_fragment:yv,project_vertex:bv,dithering_fragment:Mv,dithering_pars_fragment:Sv,roughnessmap_fragment:wv,roughnessmap_pars_fragment:Tv,shadowmap_pars_fragment:Av,shadowmap_pars_vertex:Ev,shadowmap_vertex:Cv,shadowmask_pars_fragment:Rv,skinbase_vertex:Pv,skinning_pars_vertex:Iv,skinning_vertex:Lv,skinnormal_vertex:Dv,specularmap_fragment:Nv,specularmap_pars_fragment:Uv,tonemapping_fragment:Fv,tonemapping_pars_fragment:Ov,transmission_fragment:Bv,transmission_pars_fragment:kv,uv_pars_fragment:zv,uv_pars_vertex:Gv,uv_vertex:Vv,worldpos_vertex:Hv,background_vert:Wv,background_frag:Xv,backgroundCube_vert:qv,backgroundCube_frag:Yv,cube_vert:$v,cube_frag:Zv,depth_vert:Jv,depth_frag:Kv,distance_vert:jv,distance_frag:Qv,equirect_vert:t1,equirect_frag:e1,linedashed_vert:n1,linedashed_frag:i1,meshbasic_vert:s1,meshbasic_frag:r1,meshlambert_vert:o1,meshlambert_frag:a1,meshmatcap_vert:l1,meshmatcap_frag:c1,meshnormal_vert:h1,meshnormal_frag:u1,meshphong_vert:f1,meshphong_frag:d1,meshphysical_vert:p1,meshphysical_frag:m1,meshtoon_vert:g1,meshtoon_frag:x1,points_vert:_1,points_frag:v1,shadow_vert:y1,shadow_frag:b1,sprite_vert:M1,sprite_frag:S1},ua=class extends In{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Uo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new jt(5,5,5),r=new zn({name:"CubemapFromEquirect",uniforms:rr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:vn,blending:nr});r.uniforms.tEquirect.value=e;let o=new Ke(s,r),a=e.minFilter;return e.minFilter===ls&&(e.minFilter=cn),new Hr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Xc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Hr(1,10,null),this._boxMesh=new Ke(new jt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===as||t.mapping===Rs?(this._cubemapMaterial===null&&(this._cubemapMaterial=dm(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=fm(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function qc(n,t,e){return new ua(n,{minFilter:ls,generateMipmaps:t,type:Ti,colorSpace:Qs,depthBuffer:e})}function Zr(n,t,e){return new zn({name:n,uniforms:t,vertexShader:se.cube_vert,fragmentShader:e,side:vn,blending:nr,depthTest:!1,depthWrite:!1})}function fm(n){return Zr(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function dm(n){return Zr(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var w1=256,pm=256,T1=512,sf=class{constructor(t){this._cubeMapGenerator=new Xc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Vc(6/r),16),w1),a=Math.min(2*o,pm),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=qc(o,!1,!1),i.texture.minFilter=cn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=A1());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===as||t.mapping===Rs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Vc(s),pm),T1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=qc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function A1(){return Zr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var St={common:{diffuse:{value:new _e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _e(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new _e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new _e(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},Wi={basic:{uniforms:Ln([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:Ln([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new _e(0)},envMapIntensity:{value:1}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:Ln([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new _e(0)},specular:{value:new _e(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:Ln([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new _e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:Ln([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new _e(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:Ln([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:Ln([St.points,St.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:Ln([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:Ln([St.common,St.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:Ln([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:Ln([St.sprite,St.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distance:{uniforms:Ln([St.common,St.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distance_vert,fragmentShader:se.distance_frag},shadow:{uniforms:Ln([St.lights,St.fog,{color:{value:new _e(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};Wi.physical={uniforms:Ln([Wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Kt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new _e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new _e(0)},specularColor:{value:new _e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};var Hc={r:0,b:0,g:0},E1=new Gt,Nm=new Kt;Nm.set(-1,0,0,0,1,0,0,0,1);function C1(n,t,e,i,s,r){let o=new _e(0),a=s===!0?0:1,l,c,h=null,u=0,d=null,p=new WeakMap,m=null;function y(C){let v=C.isScene===!0?C.background:null;if(v&&v.isTexture){let f=v.mapping;(f===as||f===Rs||f===ea||f===na)&&C.backgroundBlurriness>0&&v.isPMREMTexture===!1?v=x(C):v=t.get(v)}return v}function x(C){let v=C.background,f=p.get(C);f===void 0&&(f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},p.set(C,f));let g=C.backgroundBlurriness;if(f.texture!==v||f.version!==v.pmremVersion||f.blurriness!==g){let M=v.image;if(!(M&&(v.isCubeTexture===!0?M.length===6&&M.includes(void 0)===!1:M.height>0)))return null;m===null&&(m=new sf(n)),f.renderTarget=m.fromTexture(v,g,f.renderTarget),f.texture!==v&&(f.texture!==null&&f.texture.removeEventListener("dispose",f.onTextureDispose),v.addEventListener("dispose",f.onTextureDispose),f.texture=v),f.version=v.pmremVersion,f.blurriness=g}return f.renderTarget.texture}function _(C){let v=!1,f=y(C);f===null?R(o,a):f&&f.isColor&&(R(f,1),v=!0);let g=n.xr.getEnvironmentBlendMode();g==="additive"?e.buffers.color.setClear(0,0,0,1,r):g==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function S(C,v){let f=y(v);f&&f.isCubeTexture?(c===void 0&&(c=new Ke(new jt(1,1,1),new zn({name:"BackgroundCubeMaterial",uniforms:rr(Wi.backgroundCube.uniforms),vertexShader:Wi.backgroundCube.vertexShader,fragmentShader:Wi.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(g,M,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=f,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(E1.makeRotationFromEuler(v.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Nm),c.material.toneMapped=pe.getTransfer(f.colorSpace)!==Se,(h!==f||u!==f.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=f,u=f.version,d=n.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null)):f&&f.isTexture&&(l===void 0&&(l=new Ke(new Zo(2,2),new zn({name:"BackgroundMaterial",uniforms:rr(Wi.background.uniforms),vertexShader:Wi.background.vertexShader,fragmentShader:Wi.background.fragmentShader,side:Cs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=f,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=pe.getTransfer(f.colorSpace)!==Se,f.matrixAutoUpdate===!0&&f.updateMatrix(),l.material.uniforms.uvTransform.value.copy(f.matrix),(h!==f||u!==f.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=f,u=f.version,d=n.toneMapping),l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null))}function R(C,v){C.getRGB(Hc,Ku(n)),e.buffers.color.setClear(Hc.r,Hc.g,Hc.b,v,r)}function w(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(C,v=1){o.set(C),a=v,R(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(C){a=C,R(o,a)},render:_,addToRenderList:S,dispose:w}}function R1(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(A,I,P,U,D){let H=!1,F=u(A,U,P,I);r!==F&&(r=F,c(r.object)),H=p(A,U,P,D),H&&m(A,U,P,D),D!==null&&t.update(D,n.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,w(A,I,P,U),D!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function l(){return n.createVertexArray()}function c(A){return n.bindVertexArray(A)}function h(A){return n.deleteVertexArray(A)}function u(A,I,P,U){let D=U.wireframe===!0,H=i[I.id];H===void 0&&(H={},i[I.id]=H);let F=A.isInstancedMesh===!0?A.id:0,V=H[F];V===void 0&&(V={},H[F]=V);let G=V[P.id];G===void 0&&(G={},V[P.id]=G);let q=G[D];return q===void 0&&(q=d(l()),G[D]=q),q}function d(A){let I=[],P=[],U=[];for(let D=0;D<e;D++)I[D]=0,P[D]=0,U[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:P,attributeDivisors:U,object:A,attributes:{},index:null}}function p(A,I,P,U){let D=r.attributes,H=I.attributes,F=0,V=P.getAttributes();for(let G in V)if(V[G].location>=0){let et=D[G],ct=H[G];if(ct===void 0&&(G==="instanceMatrix"&&A.instanceMatrix&&(ct=A.instanceMatrix),G==="instanceColor"&&A.instanceColor&&(ct=A.instanceColor)),et===void 0||et.attribute!==ct||ct&&et.data!==ct.data)return!0;F++}return r.attributesNum!==F||r.index!==U}function m(A,I,P,U){let D={},H=I.attributes,F=0,V=P.getAttributes();for(let G in V)if(V[G].location>=0){let et=H[G];et===void 0&&(G==="instanceMatrix"&&A.instanceMatrix&&(et=A.instanceMatrix),G==="instanceColor"&&A.instanceColor&&(et=A.instanceColor));let ct={};ct.attribute=et,et&&et.data&&(ct.data=et.data),D[G]=ct,F++}r.attributes=D,r.attributesNum=F,r.index=U}function y(){let A=r.newAttributes;for(let I=0,P=A.length;I<P;I++)A[I]=0}function x(A){_(A,0)}function _(A,I){let P=r.newAttributes,U=r.enabledAttributes,D=r.attributeDivisors;P[A]=1,U[A]===0&&(n.enableVertexAttribArray(A),U[A]=1),D[A]!==I&&(n.vertexAttribDivisor(A,I),D[A]=I)}function S(){let A=r.newAttributes,I=r.enabledAttributes;for(let P=0,U=I.length;P<U;P++)I[P]!==A[P]&&(n.disableVertexAttribArray(P),I[P]=0)}function R(A,I,P,U,D,H,F){F===!0?n.vertexAttribIPointer(A,I,P,D,H):n.vertexAttribPointer(A,I,P,U,D,H)}function w(A,I,P,U){y();let D=U.attributes,H=P.getAttributes(),F=I.defaultAttributeValues;for(let V in H){let G=H[V];if(G.location>=0){let q=D[V];if(q===void 0&&(V==="instanceMatrix"&&A.instanceMatrix&&(q=A.instanceMatrix),V==="instanceColor"&&A.instanceColor&&(q=A.instanceColor)),q!==void 0){let et=q.normalized,ct=q.itemSize,At=t.get(q);if(At===void 0)continue;let Z=At.buffer,pt=At.type,Et=At.bytesPerElement,Ft=pt===n.INT||pt===n.UNSIGNED_INT||q.gpuType===oc;if(q.isInterleavedBufferAttribute){let vt=q.data,kt=vt.isInterleavedBuffer===!0?vt.stride:vt.itemSize,Ce=q.offset;if(vt.isInstancedInterleavedBuffer||vt.isInstancedBufferAttribute){for(let Vt=0;Vt<G.locationSize;Vt++)_(G.location+Vt,vt.meshPerAttribute);A.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let Vt=0;Vt<G.locationSize;Vt++)x(G.location+Vt);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let Vt=0;Vt<G.locationSize;Vt++)R(G.location+Vt,ct/G.locationSize,pt,et,kt*Et,(Ce+ct/G.locationSize*Vt)*Et,Ft)}else{if(q.isInstancedBufferAttribute){for(let vt=0;vt<G.locationSize;vt++)_(G.location+vt,q.meshPerAttribute);A.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let vt=0;vt<G.locationSize;vt++)x(G.location+vt);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let vt=0;vt<G.locationSize;vt++)R(G.location+vt,ct/G.locationSize,pt,et,ct*Et,ct/G.locationSize*vt*Et,Ft)}}else if(F!==void 0){let et=F[V];if(et!==void 0)switch(et.length){case 2:n.vertexAttrib2fv(G.location,et);break;case 3:n.vertexAttrib3fv(G.location,et);break;case 4:n.vertexAttrib4fv(G.location,et);break;default:n.vertexAttrib1fv(G.location,et)}}}}S()}function C(){M();for(let A in i){let I=i[A];for(let P in I){let U=I[P];for(let D in U){let H=U[D];for(let F in H)h(H[F].object),delete H[F];delete U[D]}}delete i[A]}}function v(A){if(i[A.id]===void 0)return;let I=i[A.id];for(let P in I){let U=I[P];for(let D in U){let H=U[D];for(let F in H)h(H[F].object),delete H[F];delete U[D]}}delete i[A.id]}function f(A){for(let I in i){let P=i[I];for(let U in P){let D=P[U];if(D[A.id]===void 0)continue;let H=D[A.id];for(let F in H)h(H[F].object),delete H[F];delete D[A.id]}}}function g(A){for(let I in i){let P=i[I],U=A.isInstancedMesh===!0?A.id:0,D=P[U];if(D!==void 0){for(let H in D){let F=D[H];for(let V in F)h(F[V].object),delete F[V];delete D[H]}delete P[U],Object.keys(P).length===0&&delete i[I]}}}function M(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:M,resetDefaultState:b,dispose:C,releaseStatesOfGeometry:v,releaseStatesOfObject:g,releaseStatesOfProgram:f,initAttributes:y,enableAttribute:x,disableUnusedAttributes:S}}function P1(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let p=0;p<h;p++)d+=c[p];e.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function I1(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let f=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(f){return!(f!==Ai&&i.convert(f)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(f){let g=f===Ti&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(f!==ti&&f!==ci&&!g&&i.convert(f)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(f){if(f==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(qt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&qt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),_=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),R=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=n.getParameter(n.MAX_SAMPLES),v=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:x,maxAttributes:_,maxVertexUniforms:S,maxVaryings:R,maxFragmentUniforms:w,maxSamples:C,samples:v}}function L1(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Si,a=new Kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||i!==0||s;return s=d,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){let m=u.clippingPlanes,y=u.clipIntersection,x=u.clipShadows,_=n.get(u);if(!s||m===null||m.length===0||r&&!x)r?h(null):c();else{let S=r?0:i,R=S*4,w=_.clippingState||null;l.value=w,w=h(m,d,R,p);for(let C=0;C!==R;++C)w[C]=e[C];_.clippingState=w,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,p,m){let y=u!==null?u.length:0,x=null;if(y!==0){if(x=l.value,m!==!0||x===null){let _=p+y*4,S=d.matrixWorldInverse;a.getNormalMatrix(S),(x===null||x.length<_)&&(x=new Float32Array(_));for(let R=0,w=p;R!==y;++R,w+=4)o.copy(u[R]).applyMatrix4(S,a),o.normal.toArray(x,w),x[w+3]=o.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,x}}var mm=256,D1=3,N1=20,Um=256,Fm=16,U1=3,F1=new B,O1=new _e,Yc=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Xc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=F1}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,m=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(O1));let x=new Hr(i,s,h);return x.position.copy(a),x.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=m,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(mm,Vc(t))}_fromTexture(t,e){t.mapping===as||t.mapping===Rs?this._setSize(t.image.length===0?mm:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=qc(t,!1,!1),i=Math.log2(t)-D1;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=qc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=B1(),this._integrationMaterial=k1());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Fm);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-U1)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Um*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=z1());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function B1(){return Zr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Um}u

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
	`)}function k1(){return Zr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Fm}},`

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
	`)}function z1(){return Zr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${N1}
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
	`)}function G1(n){let t=new WeakMap,e=new WeakMap,i=null;function s(d,p=!1){return d==null?null:p?o(d):r(d)}function r(d){if(d&&d.isTexture){let p=d.mapping;if(p===ea||p===na)if(t.has(d)){let m=t.get(d).texture;return a(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let y=new ua(m.height);return y.fromEquirectangularTexture(n,d),t.set(d,y),d.addEventListener("dispose",c),a(y.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,m=p===ea||p===na,y=p===as||p===Rs;if(m||y){let x=e.get(d),_=x!==void 0?x.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==_)return i===null&&(i=new Yc(n)),x=m?i.fromEquirectangular(d,x):i.fromCubemap(d,x),x.texture.pmremVersion=d.pmremVersion,e.set(d,x),x.texture;if(x!==void 0)return x.texture;{let S=d.image;return m&&S&&S.height>0||y&&S&&l(S)?(i===null&&(i=new Yc(n)),x=m?i.fromEquirectangular(d):i.fromCubemap(d),x.texture.pmremVersion=d.pmremVersion,e.set(d,x),d.addEventListener("dispose",h),x.texture):null}}}return d}function a(d,p){return p===ea?d.mapping=as:p===na&&(d.mapping=Rs),d}function l(d){let p=0,m=6;for(let y=0;y<m;y++)d[y]!==void 0&&p++;return p===m}function c(d){let p=d.target;p.removeEventListener("dispose",c);let m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function h(d){let p=d.target;p.removeEventListener("dispose",h);let m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function V1(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Fi("WebGLRenderer: "+i+" extension not supported."),s}}}function H1(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let x in m.attributes)t.remove(m.attributes[x]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let y=r.get(m);y&&(t.remove(y),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),e.memory.geometries++),y}function h(m){let y=m.attributes;for(let x in y)t.update(y[x],n.ARRAY_BUFFER)}function u(m){let y=m.index,x=m.attributes.position,_=0;if(x===void 0)return;let S=y!==null?y.count:x.count-1,R=x.count>=65535?No:Do,w=new R(Math.ceil(S/3)*6,1),C=w.array;if(y!==null){let f=y.array;_=y.version;for(let g=0,M=0;g<S;g+=3){let b=f[g+0],A=f[g+1],I=f[g+2];C[M++]=b,C[M++]=A,C[M++]=A,C[M++]=I,C[M++]=I,C[M++]=b}}else{_=x.version;for(let f=0,g=0;f<S;f+=3){let M=f+0,b=f+1,A=f+2;C[g++]=M,C[g++]=b,C[g++]=b,C[g++]=A,C[g++]=A,C[g++]=M}}w.version=_;let v=r.get(m);v&&t.remove(v),r.set(m,w)}function d(m){let y=r.get(m);if(y){let x=m.index;x!==null&&y.version<x.version&&u(m)}else u(m);return r.get(m)}function p(){for(let m in s){let y=s[m].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:d,dispose:p}}function W1(n,t,e){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){n.drawElements(i,d,r,u*o),e.update(d,i,1)}function c(u,d,p){p!==0&&(n.drawElementsInstanced(i,d,r,u*o,p),e.update(d,i,p))}function h(u,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,p);let y=0;for(let x=0;x<p;x++)y+=d[x];e.update(y,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function X1(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:Wt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function q1(n,t,e){let i=new WeakMap,s=new ke;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let M=function(){f.dispose(),i.delete(a),a.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],R=0;p===!0&&(R=1),m===!0&&(R=2),y===!0&&(R=3);let w=a.attributes.position.count*R,C=1;w>t.maxTextureSize&&(C=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let v=new Float32Array(w*C*4*u),f=new Po(v,w,C,u);f.type=ci,f.needsUpdate=!0;let g=R*4;for(let b=0;b<u;b++){let A=x[b],I=_[b],P=S[b],U=w*C*4*b;for(let D=0;D<A.count;D++){let H=D*g;p===!0&&(s.fromBufferAttribute(A,D),v[U+H+0]=s.x,v[U+H+1]=s.y,v[U+H+2]=s.z,v[U+H+3]=0),m===!0&&(s.fromBufferAttribute(I,D),v[U+H+4]=s.x,v[U+H+5]=s.y,v[U+H+6]=s.z,v[U+H+7]=0),y===!0&&(s.fromBufferAttribute(P,D),v[U+H+8]=s.x,v[U+H+9]=s.y,v[U+H+10]=s.z,v[U+H+11]=P.itemSize===4?s.w:1)}}d={count:u,texture:f,size:new ot(w,C)},i.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let p=0;for(let y=0;y<c.length;y++)p+=c[y];let m=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Y1(n,t,e,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var $1={[Eu]:"LINEAR_TONE_MAPPING",[Cu]:"REINHARD_TONE_MAPPING",[Ru]:"CINEON_TONE_MAPPING",[Pu]:"ACES_FILMIC_TONE_MAPPING",[Lu]:"AGX_TONE_MAPPING",[Du]:"NEUTRAL_TONE_MAPPING",[Iu]:"CUSTOM_TONE_MAPPING"};function Z1(n,t,e,i,s,r){let o=new In(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new He;h.setAttribute("position",new ne([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ne([0,2,0,0,2,0],2));let u=new Xl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Ke(h,u),p=new Vr(-1,1,1,-1,0,1),m=null,y=null,x=!1,_,S=null,R=[],w=!1,C=performance.now();this.setSize=function(v,f){o.setSize(v,f),a!==null&&a.setSize(v,f),l!==null&&l.setSize(v,f);for(let g=0;g<R.length;g++){let M=R[g];M.setSize&&M.setSize(v,f)}},this.setEffects=function(v){R=v,w=R.length>0&&R[0].isRenderPass===!0;let f=o.width,g=o.height;R.length>0&&a===null&&(a=new In(f,g,{type:Ti,depthBuffer:!1,stencilBuffer:!1}),l=new In(f,g,{type:Ti,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&R.some(b=>b.needsDepthTexture===!0);M!==(o.depthTexture!==null)&&(M===!0&&c===null&&(c=new os(f,g),r===!0&&(c.format=Gi,c.type=sr)),o.dispose(),o.depthTexture=M?c:null,o.resolveDepthBuffer=M,o.storeMultisampledDepthBuffer=M);for(let b=0;b<R.length;b++){let A=R[b];A.setSize&&A.setSize(f,g),M&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(v,f){if(x||v.toneMapping===zi&&R.length===0)return!1;if(S=f,f!==null){let g=f.width,M=f.height;(o.width!==g||o.height!==M)&&this.setSize(g,M)}return w===!1&&v.setRenderTarget(o),_=v.toneMapping,v.toneMapping=zi,!0},this.hasRenderPass=function(){return w},this.end=function(v){v.toneMapping=_,x=!0;let f=performance.now(),g=(f-C)/1e3;C=f;let M=o,b=a;for(let A=0;A<R.length;A++){let I=R[A];I.enabled!==!1&&(I.render(v,b,M,g),I.needsSwap!==!1&&(M=b,b=b===a?l:a))}if(m!==v.outputColorSpace||y!==v.toneMapping){m=v.outputColorSpace,y=v.toneMapping,u.defines={},pe.getTransfer(m)===Se&&(u.defines.SRGB_TRANSFER="");let A=$1[y];A&&(u.defines[A]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=M.texture,v.setRenderTarget(S),v.render(d,p),S=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Om=new Pn,Bm=new os(1,1),km=new Fo(1),zm=new Po,Gm=new Ul,Vm=new Uo,gm=[],xm=[],_m=new Float32Array(16),vm=new Float32Array(9),ym=new Float32Array(4);function Jr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=gm[s];if(r===void 0&&(r=new Float32Array(s),gm[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function un(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function fn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Zc(n,t){let e=xm[t];e===void 0&&(e=new Int32Array(t),xm[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function J1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function K1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;n.uniform2fv(this.addr,t),fn(e,t)}}function j1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(un(e,t))return;n.uniform3fv(this.addr,t),fn(e,t)}}function Q1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;n.uniform4fv(this.addr,t),fn(e,t)}}function ty(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(un(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),fn(e,t)}else{if(un(e,i))return;ym.set(i),n.uniformMatrix2fv(this.addr,!1,ym),fn(e,i)}}function ey(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(un(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),fn(e,t)}else{if(un(e,i))return;vm.set(i),n.uniformMatrix3fv(this.addr,!1,vm),fn(e,i)}}function ny(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(un(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),fn(e,t)}else{if(un(e,i))return;_m.set(i),n.uniformMatrix4fv(this.addr,!1,_m),fn(e,i)}}function iy(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function sy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;n.uniform2iv(this.addr,t),fn(e,t)}}function ry(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(un(e,t))return;n.uniform3iv(this.addr,t),fn(e,t)}}function oy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;n.uniform4iv(this.addr,t),fn(e,t)}}function ay(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function ly(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;n.uniform2uiv(this.addr,t),fn(e,t)}}function cy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(un(e,t))return;n.uniform3uiv(this.addr,t),fn(e,t)}}function hy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;n.uniform4uiv(this.addr,t),fn(e,t)}}function Jc(n){return n.version===0&&(n.compareFunction=qu,n.needsUpdate=!0),n}function uy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Jc(Bm):r=Om,e.setTexture2D(t||r,s)}function fy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Gm,s)}function dy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Jc(km):r=Vm,e.setTextureCube(t||r,s)}function py(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||zm,s)}function my(n){switch(n){case 5126:return J1;case 35664:return K1;case 35665:return j1;case 35666:return Q1;case 35674:return ty;case 35675:return ey;case 35676:return ny;case 5124:case 35670:return iy;case 35667:case 35671:return sy;case 35668:case 35672:return ry;case 35669:case 35673:return oy;case 5125:return ay;case 36294:return ly;case 36295:return cy;case 36296:return hy;case 35678:case 36198:case 36298:case 36306:case 35682:return uy;case 35679:case 36299:case 36307:return fy;case 35680:case 36300:case 36308:case 36293:return dy;case 36289:case 36303:case 36311:case 36292:return py}}function gy(n,t){n.uniform1fv(this.addr,t)}function xy(n,t){let e=Jr(t,this.size,2);n.uniform2fv(this.addr,e)}function _y(n,t){let e=Jr(t,this.size,3);n.uniform3fv(this.addr,e)}function vy(n,t){let e=Jr(t,this.size,4);n.uniform4fv(this.addr,e)}function yy(n,t){let e=Jr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function by(n,t){let e=Jr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function My(n,t){let e=Jr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Sy(n,t){n.uniform1iv(this.addr,t)}function wy(n,t){n.uniform2iv(this.addr,t)}function Ty(n,t){n.uniform3iv(this.addr,t)}function Ay(n,t){n.uniform4iv(this.addr,t)}function Ey(n,t){n.uniform1uiv(this.addr,t)}function Cy(n,t){n.uniform2uiv(this.addr,t)}function Ry(n,t){n.uniform3uiv(this.addr,t)}function Py(n,t){n.uniform4uiv(this.addr,t)}function Iy(n,t,e){let i=this.cache,s=t.length,r=Zc(e,s);un(i,r)||(n.uniform1iv(this.addr,r),fn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Jc(Bm):o=Om;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Ly(n,t,e){let i=this.cache,s=t.length,r=Zc(e,s);un(i,r)||(n.uniform1iv(this.addr,r),fn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Gm,r[o])}function Dy(n,t,e){let i=this.cache,s=t.length,r=Zc(e,s);un(i,r)||(n.uniform1iv(this.addr,r),fn(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Jc(km):o=Vm;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Ny(n,t,e){let i=this.cache,s=t.length,r=Zc(e,s);un(i,r)||(n.uniform1iv(this.addr,r),fn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||zm,r[o])}function Uy(n){switch(n){case 5126:return gy;case 35664:return xy;case 35665:return _y;case 35666:return vy;case 35674:return yy;case 35675:return by;case 35676:return My;case 5124:case 35670:return Sy;case 35667:case 35671:return wy;case 35668:case 35672:return Ty;case 35669:case 35673:return Ay;case 5125:return Ey;case 36294:return Cy;case 36295:return Ry;case 36296:return Py;case 35678:case 36198:case 36298:case 36306:case 35682:return Iy;case 35679:case 36299:case 36307:return Ly;case 35680:case 36300:case 36308:case 36293:return Dy;case 36289:case 36303:case 36311:case 36292:return Ny}}var rf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=my(e.type)}},of=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Uy(e.type)}},af=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},ef=/(\w+)(\])?(\[|\.)?/g;function bm(n,t){n.seq.push(t),n.map[t.id]=t}function Fy(n,t,e){let i=n.name,s=i.length;for(ef.lastIndex=0;;){let r=ef.exec(i),o=ef.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){bm(e,c===void 0?new rf(a,n,t):new of(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new af(a),bm(e,u)),e=u}}}var $r=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Fy(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Mm(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Oy=37297,By=0;function ky(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Sm=new Kt;function zy(n){pe._getMatrix(Sm,pe.workingColorSpace,n);let t=`mat3( ${Sm.elements.map(e=>e.toFixed(4))} )`;switch(pe.getTransfer(n)){case Eo:return[t,"LinearTransferOETF"];case Se:return[t,"sRGBTransferOETF"];default:return qt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function wm(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+ky(n.getShaderSource(t),a)}else return r}function Gy(n,t){let e=zy(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Vy={[Eu]:"Linear",[Cu]:"Reinhard",[Ru]:"Cineon",[Pu]:"ACESFilmic",[Lu]:"AgX",[Du]:"Neutral",[Iu]:"Custom"};function Hy(n,t){let e=Vy[t];return e===void 0?(qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Wc=new B;function Wy(){pe.getLuminanceCoefficients(Wc);let n=Wc.x.toFixed(4),t=Wc.y.toFixed(4),e=Wc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Xy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ha).join(`
`)}function qy(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Yy(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function ha(n){return n!==""}function Tm(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Am(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var $y=/^[ \t]*#include +<([\w\d./]+)>/gm;function lf(n){return n.replace($y,Zy)}function Zy(n,t){let e=se[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return lf(e)}var Jy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Em(n){return n.replace(Jy,Ky)}function Ky(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Cm(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var jy={[ta]:"SHADOWMAP_TYPE_PCF",[Wr]:"SHADOWMAP_TYPE_VSM"};function Qy(n){return jy[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var tb={[Rs]:"ENVMAP_MODE_REFRACTION"};function eb(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":tb[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var nb={[Au]:"ENVMAP_BLENDING_MULTIPLY",[Vp]:"ENVMAP_BLENDING_MIX",[Hp]:"ENVMAP_BLENDING_ADD"};function ib(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":nb[n.combine]||"ENVMAP_BLENDING_NONE"}function sb(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Qy(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=eb(e),u=ib(e),d=Xy(e),p=qy(r),m=s.createProgram(),y,x,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ha).join(`
`),y.length>0&&(y+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ha).join(`
`),x.length>0&&(x+=`
`)):(y=[Cm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ha).join(`
`),x=[Cm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==zi?"#define TONE_MAPPING":"",e.toneMapping!==zi?se.tonemapping_pars_fragment:"",e.toneMapping!==zi?Hy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,Gy("linearToOutputTexel",e.outputColorSpace),Wy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ha).join(`
`)),o=lf(o),o=Tm(o,e),o=Am(o,e),a=lf(a),a=Tm(a,e),a=Am(a,e),o=Em(o),a=Em(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,x=["#define varying in",e.glslVersion===Yu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Yu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let S=_+y+o,R=_+x+a,w=Mm(s,s.VERTEX_SHADER,S),C=Mm(s,s.FRAGMENT_SHADER,R);s.attachShader(m,w),s.attachShader(m,C),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function v(b){if(n.debug.checkShaderErrors){let A=s.getProgramInfoLog(m)||"",I=s.getShaderInfoLog(w)||"",P=s.getShaderInfoLog(C)||"",U=A.trim(),D=I.trim(),H=P.trim(),F=!0,V=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(F=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,w,C);else{let G=wm(s,w,"vertex"),q=wm(s,C,"fragment");Wt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+U+`
`+G+`
`+q)}else U!==""?qt("WebGLProgram: Program Info Log:",U):(D===""||H==="")&&(V=!1);V&&(b.diagnostics={runnable:F,programLog:U,vertexShader:{log:D,prefix:y},fragmentShader:{log:H,prefix:x}})}s.deleteShader(w),s.deleteShader(C),f=new $r(s,m),g=Yy(s,m)}let f;this.getUniforms=function(){return f===void 0&&v(this),f};let g;this.getAttributes=function(){return g===void 0&&v(this),g};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(m,Oy)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=By++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=w,this.fragmentShader=C,this}var rb=0,cf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new hf(t),e.set(t,i)),i}},hf=class{constructor(t){this.id=rb++,this.code=t,this.usedTimes=0}};function ob(n){return n===Vi||n===aa||n===la}function ab(n,t,e,i,s,r){let o=new Io,a=new cf,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(f){return l.add(f),f===0?"uv":`uv${f}`}function m(f,g,M,b,A,I){let P=b.fog,U=A.geometry,D=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?b.environment:null,H=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,F=t.get(f.envMap||D,H),V=d[f.type],G=i.precision;f.precision!==null&&(G=i.getMaxPrecision(f.precision),G!==f.precision&&qt("WebGLProgram.getParameters:",f.precision,"not supported, using",G,"instead."));let q=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,et=q!==void 0?q.length:0,ct=0;U.morphAttributes.position!==void 0&&(ct=1),U.morphAttributes.normal!==void 0&&(ct=2),U.morphAttributes.color!==void 0&&(ct=3);let At,Z,pt,Et;if(V){let Mt=Wi[V];At=Mt.vertexShader,Z=Mt.fragmentShader}else{At=f.vertexShader,Z=f.fragmentShader;let Mt=a.getVertexShaderStage(f),ie=a.getFragmentShaderStage(f);a.update(f,Mt,ie),pt=Mt.id,Et=ie.id}let Ft=n.getRenderTarget(),vt=n.state.buffers.depth.getReversed(),kt=A.isInstancedMesh===!0,Ce=A.isBatchedMesh===!0,Vt=!!f.map,oe=!!f.matcap,ge=!!F,tt=ge&&F.isPMREMTexture===!0,ft=!!f.aoMap,lt=!!f.lightMap,Rt=!!f.bumpMap&&f.wireframe===!1,_t=!!f.normalMap,Qt=!!f.displacementMap,Ot=!!f.emissiveMap,le=!!f.metalnessMap,fe=!!f.roughnessMap,ve=f.anisotropy>0,z=f.clearcoat>0,on=f.diffuseRoughness>0,ce=f.dispersion>0,Re=f.retroreflectivity>0,ht=f.iridescence>0,Ze=f.sheen>0,Ht=f.transmission>0,Jt=ve&&!!f.anisotropyMap,L=z&&!!f.clearcoatMap,T=z&&!!f.clearcoatNormalMap,W=z&&!!f.clearcoatRoughnessMap,nt=on&&!!f.diffuseRoughnessMap,Q=ht&&!!f.iridescenceMap,ut=ht&&!!f.iridescenceThicknessMap,mt=Ze&&!!f.sheenColorMap,K=Ze&&!!f.sheenRoughnessMap,j=!!f.specularMap,dt=!!f.specularColorMap,Pt=!!f.specularIntensityMap,O=Ht&&!!f.transmissionMap,J=Ht&&!!f.thicknessMap,it=!!f.gradientMap,at=!!f.alphaMap,yt=f.alphaTest>0,bt=!!f.alphaHash,Xt=!!f.extensions,st=zi;f.toneMapped&&(Ft===null||Ft.isXRRenderTarget===!0)&&(st=n.toneMapping);let ee=tt?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,Ut={shaderID:V,shaderType:f.type,shaderName:f.name,vertexShader:At,fragmentShader:Z,defines:f.defines,customVertexShaderID:pt,customFragmentShaderID:Et,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:G,batching:Ce,batchingColor:Ce&&A._colorsTexture!==null,instancing:kt,instancingColor:kt&&A.instanceColor!==null,instancingMorph:kt&&A.morphTexture!==null,outputColorSpace:Ft===null?n.outputColorSpace:Ft.isXRRenderTarget===!0?Ft.texture.colorSpace:pe.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:Vt,matcap:oe,envMap:ge,envMapMode:ge&&F.mapping,envMapPMREM:tt,envMapMaxLod:tt?ee.length-1:null,envMapSize:tt?ee[0].width:null,aoMap:ft,lightMap:lt,bumpMap:Rt,normalMap:_t,displacementMap:Qt,emissiveMap:Ot,normalMapObjectSpace:_t&&f.normalMapType===qp,normalMapTangentSpace:_t&&f.normalMapType===Hu,packedNormalMap:_t&&f.normalMapType===Hu&&ob(f.normalMap.format),metalnessMap:le,roughnessMap:fe,anisotropy:ve,anisotropyMap:Jt,clearcoat:z,clearcoatMap:L,clearcoatNormalMap:T,clearcoatRoughnessMap:W,diffuseRoughness:on,diffuseRoughnessMap:nt,dispersion:ce,retroreflection:Re,iridescence:ht,iridescenceMap:Q,iridescenceThicknessMap:ut,sheen:Ze,sheenColorMap:mt,sheenRoughnessMap:K,specularMap:j,specularColorMap:dt,specularIntensityMap:Pt,transmission:Ht,transmissionMap:O,thicknessMap:J,gradientMap:it,opaque:f.transparent===!1&&f.blending===Xr&&f.alphaToCoverage===!1,alphaMap:at,alphaTest:yt,alphaHash:bt,combine:f.combine,mapUv:Vt&&p(f.map.channel),aoMapUv:ft&&p(f.aoMap.channel),lightMapUv:lt&&p(f.lightMap.channel),bumpMapUv:Rt&&p(f.bumpMap.channel),normalMapUv:_t&&p(f.normalMap.channel),displacementMapUv:Qt&&p(f.displacementMap.channel),emissiveMapUv:Ot&&p(f.emissiveMap.channel),metalnessMapUv:le&&p(f.metalnessMap.channel),roughnessMapUv:fe&&p(f.roughnessMap.channel),anisotropyMapUv:Jt&&p(f.anisotropyMap.channel),clearcoatMapUv:L&&p(f.clearcoatMap.channel),clearcoatNormalMapUv:T&&p(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&p(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:nt&&p(f.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&p(f.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&p(f.iridescenceThicknessMap.channel),sheenColorMapUv:mt&&p(f.sheenColorMap.channel),sheenRoughnessMapUv:K&&p(f.sheenRoughnessMap.channel),specularMapUv:j&&p(f.specularMap.channel),specularColorMapUv:dt&&p(f.specularColorMap.channel),specularIntensityMapUv:Pt&&p(f.specularIntensityMap.channel),transmissionMapUv:O&&p(f.transmissionMap.channel),thicknessMapUv:J&&p(f.thicknessMap.channel),alphaMapUv:at&&p(f.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(_t||ve),vertexNormals:!!U.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!U.attributes.uv&&(Vt||at),fog:!!P,useFog:f.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||U.attributes.normal===void 0&&_t===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:vt,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:ct,numSunLights:g.sun.length,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numSunLightShadows:g.sunShadowMap.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter(Mt=>Mt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:f.dithering,shadowMapEnabled:n.shadowMap.enabled&&M.length>0,shadowMapType:n.shadowMap.type,toneMapping:st,decodeVideoTexture:Vt&&f.map.isVideoTexture===!0&&pe.getTransfer(f.map.colorSpace)===Se,decodeVideoTextureEmissive:Ot&&f.emissiveMap.isVideoTexture===!0&&pe.getTransfer(f.emissiveMap.colorSpace)===Se,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===Gn,flipSided:f.side===vn,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:Xt&&f.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xt&&f.extensions.multiDraw===!0||Ce)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return Ut.vertexUv1s=l.has(1),Ut.vertexUv2s=l.has(2),Ut.vertexUv3s=l.has(3),l.clear(),Ut}function y(f){let g=[];if(f.shaderID?g.push(f.shaderID):(g.push(f.customVertexShaderID),g.push(f.customFragmentShaderID)),f.defines!==void 0)for(let M in f.defines)g.push(M),g.push(f.defines[M]);return f.isRawShaderMaterial===!1&&(x(g,f),_(g,f)),g.push(f.customProgramCacheKey),g.join()}function x(f,g){f.push(g.precision),f.push(g.outputColorSpace),f.push(g.envMapMode),f.push(g.envMapPMREM),f.push(g.envMapMaxLod),f.push(g.envMapSize),f.push(g.mapUv),f.push(g.alphaMapUv),f.push(g.lightMapUv),f.push(g.aoMapUv),f.push(g.bumpMapUv),f.push(g.normalMapUv),f.push(g.displacementMapUv),f.push(g.emissiveMapUv),f.push(g.metalnessMapUv),f.push(g.roughnessMapUv),f.push(g.anisotropyMapUv),f.push(g.clearcoatMapUv),f.push(g.clearcoatNormalMapUv),f.push(g.clearcoatRoughnessMapUv),f.push(g.diffuseRoughnessMapUv),f.push(g.iridescenceMapUv),f.push(g.iridescenceThicknessMapUv),f.push(g.sheenColorMapUv),f.push(g.sheenRoughnessMapUv),f.push(g.specularMapUv),f.push(g.specularColorMapUv),f.push(g.specularIntensityMapUv),f.push(g.transmissionMapUv),f.push(g.thicknessMapUv),f.push(g.combine),f.push(g.fogExp2),f.push(g.sizeAttenuation),f.push(g.morphTargetsCount),f.push(g.numSunLights),f.push(g.numDirLights),f.push(g.numPointLights),f.push(g.numSpotLights),f.push(g.numSpotLightMaps),f.push(g.numHemiLights),f.push(g.numRectAreaLights),f.push(g.numSunLightShadows),f.push(g.numDirLightShadows),f.push(g.numPointLightShadows),f.push(g.numSpotLightShadows),f.push(g.numSpotLightShadowsWithMaps),f.push(g.numLightProbeGrids),f.push(g.shadowMapType),f.push(g.toneMapping),f.push(g.numClippingPlanes),f.push(g.numClipIntersection),f.push(g.depthPacking)}function _(f,g){o.disableAll(),g.instancing&&o.enable(0),g.instancingColor&&o.enable(1),g.instancingMorph&&o.enable(2),g.matcap&&o.enable(3),g.envMap&&o.enable(4),g.normalMapObjectSpace&&o.enable(5),g.normalMapTangentSpace&&o.enable(6),g.clearcoat&&o.enable(7),g.iridescence&&o.enable(8),g.alphaTest&&o.enable(9),g.vertexColors&&o.enable(10),g.vertexAlphas&&o.enable(11),g.vertexUv1s&&o.enable(12),g.vertexUv2s&&o.enable(13),g.vertexUv3s&&o.enable(14),g.vertexTangents&&o.enable(15),g.anisotropy&&o.enable(16),g.alphaHash&&o.enable(17),g.batching&&o.enable(18),g.dispersion&&o.enable(19),g.retroreflection&&o.enable(24),g.diffuseRoughness&&o.enable(25),g.batchingColor&&o.enable(20),g.gradientMap&&o.enable(21),g.packedNormalMap&&o.enable(22),g.vertexNormals&&o.enable(23),f.push(o.mask),o.disableAll(),g.fog&&o.enable(0),g.useFog&&o.enable(1),g.flatShading&&o.enable(2),g.logarithmicDepthBuffer&&o.enable(3),g.reversedDepthBuffer&&o.enable(4),g.skinning&&o.enable(5),g.morphTargets&&o.enable(6),g.morphNormals&&o.enable(7),g.morphColors&&o.enable(8),g.premultipliedAlpha&&o.enable(9),g.shadowMapEnabled&&o.enable(10),g.doubleSided&&o.enable(11),g.flipSided&&o.enable(12),g.useDepthPacking&&o.enable(13),g.dithering&&o.enable(14),g.transmission&&o.enable(15),g.sheen&&o.enable(16),g.opaque&&o.enable(17),g.pointsUvs&&o.enable(18),g.decodeVideoTexture&&o.enable(19),g.decodeVideoTextureEmissive&&o.enable(20),g.alphaToCoverage&&o.enable(21),g.numLightProbeGrids>0&&o.enable(22),g.hasPositionAttribute&&o.enable(23),f.push(o.mask)}function S(f){let g=d[f.type],M;if(g){let b=Wi[g];M=cm.clone(b.uniforms)}else M=f.uniforms;return M}function R(f,g){let M=h.get(g);return M!==void 0?++M.usedTimes:(M=new sb(n,g,f,s),c.push(M),h.set(g,M)),M}function w(f){if(--f.usedTimes===0){let g=c.indexOf(f);c[g]=c[c.length-1],c.pop(),h.delete(f.cacheKey),f.destroy()}}function C(f){a.remove(f)}function v(){a.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:S,acquireProgram:R,releaseProgram:w,releaseShaderCache:C,programs:c,dispose:v}}function lb(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function cb(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Rm(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Pm(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function a(d,p,m,y,x,_){let S=n[t];return S===void 0?(S={id:d.id,object:d,geometry:p,material:m,materialVariant:o(d),groupOrder:y,renderOrder:d.renderOrder,z:x,group:_},n[t]=S):(S.id=d.id,S.object=d,S.geometry=p,S.material=m,S.materialVariant=o(d),S.groupOrder=y,S.renderOrder=d.renderOrder,S.z=x,S.group=_),t++,S}function l(d,p,m,y,x,_,S){S.reversedDepth===!0&&(x=-x);let R=a(d,p,m,y,x,_);m.transmission>0?i.push(R):m.transparent===!0?s.push(R):e.push(R)}function c(d,p,m,y,x,_){let S=a(d,p,m,y,x,_);m.transmission>0?i.unshift(S):m.transparent===!0?s.unshift(S):e.unshift(S)}function h(d,p){e.length>1&&e.sort(d||cb),i.length>1&&i.sort(p||Rm),s.length>1&&s.sort(p||Rm)}function u(){for(let d=t,p=n.length;d<p;d++){let m=n[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function hb(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Pm,n.set(i,[o])):s>=r.length?(o=new Pm,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function ub(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new B,color:new _e};break;case"SpotLight":e={position:new B,direction:new B,color:new _e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new _e,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new _e,groundColor:new _e};break;case"RectAreaLight":e={color:new _e,position:new B,halfWidth:new B,halfHeight:new B};break}return n[t.id]=e,e}}}function fb(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var db=0;function pb(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function mb(n){let t=new ub,e=fb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new B,r=new Gt,o=new Gt;function a(c){let h=0,u=0,d=0,p=0,m=0,y=0,x=0,_=0,S=0,R=0,w=0,C=0,v=0,f=0,g=0,M=0;c.sort(pb);for(let A=0,I=c.length;A<I;A++){let P=c[A],U=P.color,D=P.intensity,H=P.distance,F=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Vi?F=P.shadow.map.texture:F=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=U.r*D,u+=U.g*D,d+=U.b*D;else if(P.isSunLight){let V=t.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let G=P.shadow,q=e.get(P);q.shadowIntensity=G.intensity,q.shadowBias=G.bias,q.shadowNormalBias=G.normalBias,q.shadowRadius=G.radius,q.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),i.sunShadow[m]=q,i.sunShadowMap[m]=F;let et=G.getViewportCount();for(let ct=0;ct<et;ct++)i.sunShadowMatrix[y+ct]=G.getMatrix(ct),i.sunShadowCascade[y+ct]=G._cascadeData[ct];y+=et,m++}i.sun[p]=V,p++}else if(P.isDirectionalLight){let V=t.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let G=P.shadow,q=e.get(P);q.shadowIntensity=G.intensity,q.shadowBias=G.bias,q.shadowNormalBias=G.normalBias,q.shadowRadius=G.radius,q.shadowMapSize=G.mapSize,i.directionalShadow[x]=q,i.directionalShadowMap[x]=F,i.directionalShadowMatrix[x]=P.shadow.matrix,C++}i.directional[x]=V,x++}else if(P.isSpotLight){let V=t.get(P);V.position.setFromMatrixPosition(P.matrixWorld),V.color.copy(U).multiplyScalar(D),V.distance=H,V.coneCos=Math.cos(P.angle),V.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),V.decay=P.decay,i.spot[S]=V;let G=P.shadow;if(P.map&&(i.spotLightMap[g]=P.map,g++,G.updateMatrices(P),P.castShadow&&M++),i.spotLightMatrix[S]=G.matrix,P.castShadow){let q=e.get(P);q.shadowIntensity=G.intensity,q.shadowBias=G.bias,q.shadowNormalBias=G.normalBias,q.shadowRadius=G.radius,q.shadowMapSize=G.mapSize,i.spotShadow[S]=q,i.spotShadowMap[S]=F,f++}S++}else if(P.isRectAreaLight){let V=t.get(P);V.color.copy(U).multiplyScalar(D),V.halfWidth.set(P.width*.5,0,0),V.halfHeight.set(0,P.height*.5,0),i.rectArea[R]=V,R++}else if(P.isPointLight){let V=t.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),V.distance=P.distance,V.decay=P.decay,P.castShadow){let G=P.shadow,q=e.get(P);q.shadowIntensity=G.intensity,q.shadowBias=G.bias,q.shadowNormalBias=G.normalBias,q.shadowRadius=G.radius,q.shadowMapSize=G.mapSize,q.shadowCameraNear=G.camera.near,q.shadowCameraFar=G.camera.far,i.pointShadow[_]=q,i.pointShadowMap[_]=F,i.pointShadowMatrix[_]=P.shadow.matrix,v++}i.point[_]=V,_++}else if(P.isHemisphereLight){let V=t.get(P);V.skyColor.copy(P.color).multiplyScalar(D),V.groundColor.copy(P.groundColor).multiplyScalar(D),i.hemi[w]=V,w++}}R>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=St.LTC_FLOAT_1,i.rectAreaLTC2=St.LTC_FLOAT_2):(i.rectAreaLTC1=St.LTC_HALF_1,i.rectAreaLTC2=St.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let b=i.hash;(b.sunLength!==p||b.directionalLength!==x||b.pointLength!==_||b.spotLength!==S||b.rectAreaLength!==R||b.hemiLength!==w||b.numSunShadows!==m||b.numDirectionalShadows!==C||b.numPointShadows!==v||b.numSpotShadows!==f||b.numSpotMaps!==g)&&(i.sun.length=p,i.directional.length=x,i.spot.length=S,i.rectArea.length=R,i.point.length=_,i.hemi.length=w,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=C,i.directionalShadowMap.length=C,i.directionalShadowMatrix.length=C,i.pointShadow.length=v,i.pointShadowMap.length=v,i.pointShadowMatrix.length=v,i.spotShadow.length=f,i.spotShadowMap.length=f,i.spotLightMatrix.length=f+g-M,i.spotLightMap.length=g,i.numSpotLightShadowsWithMaps=M,b.sunLength=p,b.directionalLength=x,b.pointLength=_,b.spotLength=S,b.rectAreaLength=R,b.hemiLength=w,b.numSunShadows=m,b.numDirectionalShadows=C,b.numPointShadows=v,b.numSpotShadows=f,b.numSpotMaps=g,i.version=db++)}function l(c,h){let u=0,d=0,p=0,m=0,y=0,x=0,_=h.matrixWorldInverse;for(let S=0,R=c.length;S<R;S++){let w=c[S];if(w.isSunLight){let C=i.sun[u];C.direction.setFromMatrixPosition(w.matrixWorld),C.direction.transformDirection(_),u++}else if(w.isDirectionalLight){let C=i.directional[d];C.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(_),d++}else if(w.isSpotLight){let C=i.spot[m];C.position.setFromMatrixPosition(w.matrixWorld),C.position.applyMatrix4(_),C.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(_),m++}else if(w.isRectAreaLight){let C=i.rectArea[y];C.position.setFromMatrixPosition(w.matrixWorld),C.position.applyMatrix4(_),o.identity(),r.copy(w.matrixWorld),r.premultiply(_),o.extractRotation(r),C.halfWidth.set(w.width*.5,0,0),C.halfHeight.set(0,w.height*.5,0),C.halfWidth.applyMatrix4(o),C.halfHeight.applyMatrix4(o),y++}else if(w.isPointLight){let C=i.point[p];C.position.setFromMatrixPosition(w.matrixWorld),C.position.applyMatrix4(_),p++}else if(w.isHemisphereLight){let C=i.hemi[x];C.direction.setFromMatrixPosition(w.matrixWorld),C.direction.transformDirection(_),x++}}}return{setup:a,setupView:l,state:i}}function Im(n){let t=new mb(n),e=[],i=[],s=[];function r(u){h.camera=u,e.length=0,i.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){i.push(u)}function l(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function gb(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Im(n),t.set(s,[a])):r>=o.length?(a=new Im(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var xb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_b=`uniform sampler2D shadow_pass;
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
}`,vb=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],yb=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],Lm=new Gt,ca=new B,nf=new B;function bb(n,t,e){let i=new rs,s=new ot,r=new ot,o=new ke,a=new ql,l=new Yl,c={},h=e.maxTextureSize,u={[Cs]:vn,[vn]:Cs,[Gn]:Gn},d=new zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:xb,fragmentShader:_b}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let m=new He;m.setAttribute("position",new _n(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Ke(m,d),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ta;let _=this.type;this.render=function(v,f,g){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||v.length===0)return;this.type===Sp&&(qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ta);let M=n.getRenderTarget(),b=n.getActiveCubeFace(),A=n.getActiveMipmapLevel(),I=n.state;I.setBlending(nr),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let P=_!==this.type;P&&f.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(D=>D.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,D=v.length;U<D;U++){let H=v[U],F=H.shadow;if(F===void 0){qt("WebGLShadowMap:",H,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let V=F.getFrameExtents();s.multiply(V),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/V.x),s.x=r.x*V.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/V.y),s.y=r.y*V.y,F.mapSize.y=r.y));let G=n.state.buffers.depth.getReversed();if(F.camera._reversedDepth=G,F.map===null||P===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===Wr){if(H.isPointLight){qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new In(s.x,s.y,{format:Vi,type:Ti,minFilter:cn,magFilter:cn,generateMipmaps:!1}),F.map.texture.name=H.name+".shadowMap",F.map.depthTexture=new os(s.x,s.y,ci),F.map.depthTexture.name=H.name+".shadowMapDepth",F.map.depthTexture.format=Oi,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Fe,F.map.depthTexture.magFilter=Fe}else H.isPointLight?(F.map=new ua(s.x),F.map.depthTexture=new Fo(s.x,wi)):(F.map=new In(s.x,s.y),F.map.depthTexture=new os(s.x,s.y,wi)),F.map.depthTexture.name=H.name+".shadowMap",F.map.depthTexture.format=Oi,this.type===ta?(F.map.depthTexture.compareFunction=G?Xu:Wu,F.map.depthTexture.minFilter=cn,F.map.depthTexture.magFilter=cn):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Fe,F.map.depthTexture.magFilter=Fe);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);let q=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();H.isPointLight!==!0&&F.updateMatrices(H,g);let et=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:g.layers;for(let ct=0;ct<q;ct++){let At=F.getCamera(ct);if(H.isPointLight){let Z=F.camera,pt=F.matrix,Et=H.distance||Z.far;Et!==Z.far&&(Z.far=Et,Z.updateProjectionMatrix()),ca.setFromMatrixPosition(H.matrixWorld),Z.position.copy(ca),nf.copy(Z.position),nf.add(vb[ct]),Z.up.copy(yb[ct]),Z.lookAt(nf),Z.updateMatrixWorld(),pt.makeTranslation(-ca.x,-ca.y,-ca.z),Lm.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),F._frustum.setFromProjectionMatrix(Lm,Z.coordinateSystem,Z.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)n.setRenderTarget(F.map,ct),n.clear();else{ct===0&&(n.setRenderTarget(F.map),n.clear());let Z=F.getViewport(ct);o.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),I.viewport(o)}i=F.getFrustum(ct),w(f,g,At,H,et,this.type)}F.isPointLightShadow!==!0&&this.type===Wr&&S(F,g),F.needsUpdate=!1}_=this.type,x.needsUpdate=!1,n.setRenderTarget(M,b,A)};function S(v,f){let g=t.update(y);d.defines.VSM_SAMPLES!==v.blurSamples&&(d.defines.VSM_SAMPLES=v.blurSamples,p.defines.VSM_SAMPLES=v.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),v.mapPass===null?v.mapPass=new In(s.x,s.y,{format:Vi,type:Ti}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),d.uniforms.shadow_pass.value=v.map.depthTexture,d.uniforms.resolution.value.set(v.map.width,v.map.height),d.uniforms.radius.value=v.radius,n.setRenderTarget(v.mapPass),n.clear(),n.renderBufferDirect(f,null,g,d,y,null),p.uniforms.shadow_pass.value=v.mapPass.texture,p.uniforms.resolution.value.set(v.map.width,v.map.height),p.uniforms.radius.value=v.radius,n.setRenderTarget(v.map),n.clear(),n.renderBufferDirect(f,null,g,p,y,null)}function R(v,f,g,M){let b=null,A=g.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(A!==void 0)b=A;else if(b=g.isPointLight===!0?l:a,n.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let I=b.uuid,P=f.uuid,U=c[I];U===void 0&&(U={},c[I]=U);let D=U[P];D===void 0&&(D=b.clone(),U[P]=D,f.addEventListener("dispose",C)),b=D}if(b.visible=f.visible,b.wireframe=f.wireframe,M===Wr?b.side=f.shadowSide!==null?f.shadowSide:f.side:b.side=f.shadowSide!==null?f.shadowSide:u[f.side],b.alphaMap=f.alphaMap,b.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,b.map=f.map,b.clipShadows=f.clipShadows,b.clippingPlanes=f.clippingPlanes,b.clipIntersection=f.clipIntersection,b.displacementMap=f.displacementMap,b.displacementScale=f.displacementScale,b.displacementBias=f.displacementBias,b.wireframeLinewidth=f.wireframeLinewidth,b.linewidth=f.linewidth,g.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let I=n.properties.get(b);I.light=g}return b}function w(v,f,g,M,b,A){if(v.visible===!1)return;if(v.layers.test(b)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&A===Wr)&&(!v.frustumCulled||v.intersectsFrustum(i))){v.modelViewMatrix.multiplyMatrices(g.matrixWorldInverse,v.matrixWorld);let U=t.update(v),D=v.material;if(Array.isArray(D)){let H=U.groups;for(let F=0,V=H.length;F<V;F++){let G=H[F],q=D[G.materialIndex];if(q&&q.visible){let et=R(v,q,M,A);v.onBeforeShadow(n,v,f,g,U,et,G),n.renderBufferDirect(g,null,U,et,v,G),v.onAfterShadow(n,v,f,g,U,et,G)}}}else if(D.visible){let H=R(v,D,M,A);v.onBeforeShadow(n,v,f,g,U,H,null),n.renderBufferDirect(g,null,U,H,v,null),v.onAfterShadow(n,v,f,g,U,H,null)}}let P=v.children;for(let U=0,D=P.length;U<D;U++)w(P[U],f,g,M,b,A)}function C(v){v.target.removeEventListener("dispose",C);for(let g in c){let M=c[g],b=v.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}function Mb(n,t){function e(){let O=!1,J=new ke,it=null,at=new ke(0,0,0,0);return{setMask:function(yt){it!==yt&&!O&&(n.colorMask(yt,yt,yt,yt),it=yt)},setLocked:function(yt){O=yt},setClear:function(yt,bt,Xt,st,ee){ee===!0&&(yt*=st,bt*=st,Xt*=st),J.set(yt,bt,Xt,st),at.equals(J)===!1&&(n.clearColor(yt,bt,Xt,st),at.copy(J))},reset:function(){O=!1,it=null,at.set(-1,0,0,0)}}}function i(){let O=!1,J=!1,it=null,at=null,yt=null;return{setReversed:function(bt){if(J!==bt){let Xt=t.get("EXT_clip_control");bt?Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT):Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT),J=bt;let st=yt;yt=null,this.setClear(st)}},getReversed:function(){return J},setTest:function(bt){bt?vt(n.DEPTH_TEST):kt(n.DEPTH_TEST)},setMask:function(bt){it!==bt&&!O&&(n.depthMask(bt),it=bt)},setFunc:function(bt){if(J&&(bt=im[bt]),at!==bt){switch(bt){case Ml:n.depthFunc(n.NEVER);break;case Sl:n.depthFunc(n.ALWAYS);break;case wl:n.depthFunc(n.LESS);break;case Pr:n.depthFunc(n.LEQUAL);break;case Tl:n.depthFunc(n.EQUAL);break;case Al:n.depthFunc(n.GEQUAL);break;case El:n.depthFunc(n.GREATER);break;case Cl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}at=bt}},setLocked:function(bt){O=bt},setClear:function(bt){yt!==bt&&(yt=bt,J&&(bt=1-bt),n.clearDepth(bt))},reset:function(){O=!1,it=null,at=null,yt=null,J=!1}}}function s(){let O=!1,J=null,it=null,at=null,yt=null,bt=null,Xt=null,st=null,ee=null;return{setTest:function(Ut){O||(Ut?vt(n.STENCIL_TEST):kt(n.STENCIL_TEST))},setMask:function(Ut){J!==Ut&&!O&&(n.stencilMask(Ut),J=Ut)},setFunc:function(Ut,Mt,ie){(it!==Ut||at!==Mt||yt!==ie)&&(n.stencilFunc(Ut,Mt,ie),it=Ut,at=Mt,yt=ie)},setOp:function(Ut,Mt,ie){(bt!==Ut||Xt!==Mt||st!==ie)&&(n.stencilOp(Ut,Mt,ie),bt=Ut,Xt=Mt,st=ie)},setLocked:function(Ut){O=Ut},setClear:function(Ut){ee!==Ut&&(n.clearStencil(Ut),ee=Ut)},reset:function(){O=!1,J=null,it=null,at=null,yt=null,bt=null,Xt=null,st=null,ee=null}}}let r=new e,o=new i,a=new s,l={},c=new WeakMap,h={},u={},d={},p=new WeakMap,m=[],y=null,x=!1,_=null,S=null,R=null,w=null,C=null,v=null,f=null,g=new _e(0,0,0),M=0,b=!1,A=null,I=null,P=null,U=null,D=null,H=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,V=0,G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(G)[1]),F=V>=1):G.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),F=V>=2);let q=null,et={},ct=n.getParameter(n.SCISSOR_BOX),At=n.getParameter(n.VIEWPORT),Z=new ke().fromArray(ct),pt=new ke().fromArray(At);function Et(O,J,it,at){let yt=new Uint8Array(4),bt=n.createTexture();n.bindTexture(O,bt),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Xt=0;Xt<it;Xt++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(J,0,n.RGBA,1,1,at,0,n.RGBA,n.UNSIGNED_BYTE,yt):n.texImage2D(J+Xt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,yt);return bt}let Ft={};Ft[n.TEXTURE_2D]=Et(n.TEXTURE_2D,n.TEXTURE_2D,1),Ft[n.TEXTURE_CUBE_MAP]=Et(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ft[n.TEXTURE_2D_ARRAY]=Et(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ft[n.TEXTURE_3D]=Et(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),vt(n.DEPTH_TEST),o.setFunc(Pr),_t(!1),Qt(yu),vt(n.CULL_FACE),lt(nr);function vt(O){h[O]!==!0&&(n.enable(O),h[O]=!0)}function kt(O){h[O]!==!1&&(n.disable(O),h[O]=!1)}function Ce(O,J){return O===n.FRAMEBUFFER?d[n.DRAW_FRAMEBUFFER]===J&&d[n.READ_FRAMEBUFFER]===J?!1:(n.bindFramebuffer(n.FRAMEBUFFER,J),d[n.DRAW_FRAMEBUFFER]=J,d[n.READ_FRAMEBUFFER]=J,!0):d[O]===J?!1:(n.bindFramebuffer(O,J),d[O]=J,!0)}function Vt(O){return O===n.FRAMEBUFFER&&(O=n.DRAW_FRAMEBUFFER),d[O]||null}function oe(O,J){let it=m,at=!1;if(O){it=p.get(J),it===void 0&&(it=[],p.set(J,it));let yt=O.textures;if(it.length!==yt.length||it[0]!==n.COLOR_ATTACHMENT0){for(let bt=0,Xt=yt.length;bt<Xt;bt++)it[bt]=n.COLOR_ATTACHMENT0+bt;it.length=yt.length,at=!0}}else it[0]!==n.BACK&&(it[0]=n.BACK,at=!0);at&&n.drawBuffers(it)}function ge(O){return y!==O?(n.useProgram(O),y=O,!0):!1}let tt={[ir]:n.FUNC_ADD,[Tp]:n.FUNC_SUBTRACT,[Ap]:n.FUNC_REVERSE_SUBTRACT};tt[Ep]=n.MIN,tt[Cp]=n.MAX;let ft={[Rp]:n.ZERO,[Pp]:n.ONE,[Ip]:n.SRC_COLOR,[wu]:n.SRC_ALPHA,[Op]:n.SRC_ALPHA_SATURATE,[Up]:n.DST_COLOR,[Dp]:n.DST_ALPHA,[Lp]:n.ONE_MINUS_SRC_COLOR,[Tu]:n.ONE_MINUS_SRC_ALPHA,[Fp]:n.ONE_MINUS_DST_COLOR,[Np]:n.ONE_MINUS_DST_ALPHA,[Bp]:n.CONSTANT_COLOR,[kp]:n.ONE_MINUS_CONSTANT_COLOR,[zp]:n.CONSTANT_ALPHA,[Gp]:n.ONE_MINUS_CONSTANT_ALPHA};function lt(O,J,it,at,yt,bt,Xt,st,ee,Ut){if(O===nr){x===!0&&(kt(n.BLEND),x=!1);return}if(x===!1&&(vt(n.BLEND),x=!0),O!==wp){if(O!==_||Ut!==b){if((S!==ir||C!==ir)&&(n.blendEquation(n.FUNC_ADD),S=ir,C=ir),Ut)switch(O){case Xr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case bu:n.blendFunc(n.ONE,n.ONE);break;case Mu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Su:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Wt("WebGLState: Invalid blending: ",O);break}else switch(O){case Xr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case bu:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Mu:Wt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Su:Wt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Wt("WebGLState: Invalid blending: ",O);break}R=null,w=null,v=null,f=null,g.set(0,0,0),M=0,_=O,b=Ut}return}yt=yt||J,bt=bt||it,Xt=Xt||at,(J!==S||yt!==C)&&(n.blendEquationSeparate(tt[J],tt[yt]),S=J,C=yt),(it!==R||at!==w||bt!==v||Xt!==f)&&(n.blendFuncSeparate(ft[it],ft[at],ft[bt],ft[Xt]),R=it,w=at,v=bt,f=Xt),(st.equals(g)===!1||ee!==M)&&(n.blendColor(st.r,st.g,st.b,ee),g.copy(st),M=ee),_=O,b=!1}function Rt(O,J){O.side===Gn?kt(n.CULL_FACE):vt(n.CULL_FACE);let it=O.side===vn;J&&(it=!it),_t(it),O.blending===Xr&&O.transparent===!1?lt(nr):lt(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let at=O.stencilWrite;a.setTest(at),at&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),le(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?vt(n.SAMPLE_ALPHA_TO_COVERAGE):kt(n.SAMPLE_ALPHA_TO_COVERAGE)}function _t(O){A!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),A=O)}function Qt(O){O!==bp?(vt(n.CULL_FACE),O!==I&&(O===yu?n.cullFace(n.BACK):O===Mp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):kt(n.CULL_FACE),I=O}function Ot(O){O!==P&&(F&&n.lineWidth(O),P=O)}function le(O,J,it){O?(vt(n.POLYGON_OFFSET_FILL),(U!==J||D!==it)&&(U=J,D=it,o.getReversed()&&(J=-J,it=-it),n.polygonOffset(J,it))):kt(n.POLYGON_OFFSET_FILL)}function fe(O){O?vt(n.SCISSOR_TEST):kt(n.SCISSOR_TEST)}function ve(O){O===void 0&&(O=n.TEXTURE0+H-1),q!==O&&(n.activeTexture(O),q=O)}function z(O,J,it){it===void 0&&(q===null?it=n.TEXTURE0+H-1:it=q);let at=et[it];at===void 0&&(at={type:void 0,texture:void 0},et[it]=at),(at.type!==O||at.texture!==J)&&(q!==it&&(n.activeTexture(it),q=it),n.bindTexture(O,J||Ft[O]),at.type=O,at.texture=J)}function on(){let O=et[q];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function ce(){try{n.compressedTexImage2D(...arguments)}catch(O){Wt("WebGLState:",O)}}function Re(){try{n.compressedTexImage3D(...arguments)}catch(O){Wt("WebGLState:",O)}}function ht(){try{n.texSubImage2D(...arguments)}catch(O){Wt("WebGLState:",O)}}function Ze(){try{n.texSubImage3D(...arguments)}catch(O){Wt("WebGLState:",O)}}function Ht(){try{n.compressedTexSubImage2D(...arguments)}catch(O){Wt("WebGLState:",O)}}function Jt(){try{n.compressedTexSubImage3D(...arguments)}catch(O){Wt("WebGLState:",O)}}function L(){try{n.texStorage2D(...arguments)}catch(O){Wt("WebGLState:",O)}}function T(){try{n.texStorage3D(...arguments)}catch(O){Wt("WebGLState:",O)}}function W(){try{n.texImage2D(...arguments)}catch(O){Wt("WebGLState:",O)}}function nt(){try{n.texImage3D(...arguments)}catch(O){Wt("WebGLState:",O)}}function Q(O){return u[O]!==void 0?u[O]:n.getParameter(O)}function ut(O,J){u[O]!==J&&(n.pixelStorei(O,J),u[O]=J)}function mt(O){Z.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),Z.copy(O))}function K(O){pt.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),pt.copy(O))}function j(O,J){let it=c.get(J);it===void 0&&(it=new WeakMap,c.set(J,it));let at=it.get(O);at===void 0&&(at=n.getUniformBlockIndex(J,O.name),n.uniformBlockBinding(J,at,at),it.set(O,at))}function dt(O,J,it){let yt=c.get(J).get(O);l[yt]!==it&&(n.bindBufferBase(n.UNIFORM_BUFFER,yt,it),l[yt]=it)}function Pt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},q=null,et={},d={},l={},p=new WeakMap,m=[],y=null,x=!1,_=null,S=null,R=null,w=null,C=null,v=null,f=null,g=new _e(0,0,0),M=0,b=!1,A=null,I=null,P=null,U=null,D=null,Z.set(0,0,n.canvas.width,n.canvas.height),pt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:vt,disable:kt,bindFramebuffer:Ce,getBoundFramebuffer:Vt,drawBuffers:oe,useProgram:ge,setBlending:lt,setMaterial:Rt,setFlipSided:_t,setCullFace:Qt,setLineWidth:Ot,setPolygonOffset:le,setScissorTest:fe,activeTexture:ve,bindTexture:z,unbindTexture:on,compressedTexImage2D:ce,compressedTexImage3D:Re,texImage2D:W,texImage3D:nt,pixelStorei:ut,getParameter:Q,updateUBOMapping:j,uniformBlockBinding:dt,texStorage2D:L,texStorage3D:T,texSubImage2D:ht,texSubImage3D:Ze,compressedTexSubImage2D:Ht,compressedTexSubImage3D:Jt,scissor:mt,viewport:K,reset:Pt}}function Sb(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ot,h=new WeakMap,u=new Set,d,p=new WeakMap,m=new Set,y=new FinalizationRegistry(L=>m.delete(L)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(L,T){return x?new OffscreenCanvas(L,T):Ro("canvas")}function S(L,T,W){let nt=1,Q=Jt(L);if((Q.width>W||Q.height>W)&&(nt=W/Math.max(Q.width,Q.height)),nt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let ut=Math.floor(nt*Q.width),mt=Math.floor(nt*Q.height);d===void 0&&(d=_(ut,mt));let K=T?_(ut,mt):d;return K.width=ut,K.height=mt,K.getContext("2d").drawImage(L,0,0,ut,mt),qt("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ut+"x"+mt+")."),K}else return"data"in L&&qt("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),L;return L}function R(L){return L.type===ci&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function w(L){n.generateMipmap(L)}function C(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(L,T,W,nt,Q,ut=!1){if(L!==null){if(n[L]!==void 0)return n[L];qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let mt;nt&&(mt=t.get("EXT_texture_norm16"),mt||qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=T;if(T===n.RED&&(W===n.FLOAT&&(K=n.R32F),W===n.HALF_FLOAT&&(K=n.R16F),W===n.UNSIGNED_BYTE&&(K=n.R8),W===n.UNSIGNED_SHORT&&mt&&(K=mt.R16_EXT),W===n.SHORT&&mt&&(K=mt.R16_SNORM_EXT)),T===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(K=n.R8UI),W===n.UNSIGNED_SHORT&&(K=n.R16UI),W===n.UNSIGNED_INT&&(K=n.R32UI),W===n.BYTE&&(K=n.R8I),W===n.SHORT&&(K=n.R16I),W===n.INT&&(K=n.R32I)),T===n.RG&&(W===n.FLOAT&&(K=n.RG32F),W===n.HALF_FLOAT&&(K=n.RG16F),W===n.UNSIGNED_BYTE&&(K=n.RG8),W===n.UNSIGNED_SHORT&&mt&&(K=mt.RG16_EXT),W===n.SHORT&&mt&&(K=mt.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&(K=n.RG8UI),W===n.UNSIGNED_SHORT&&(K=n.RG16UI),W===n.UNSIGNED_INT&&(K=n.RG32UI),W===n.BYTE&&(K=n.RG8I),W===n.SHORT&&(K=n.RG16I),W===n.INT&&(K=n.RG32I)),T===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&(K=n.RGB8UI),W===n.UNSIGNED_SHORT&&(K=n.RGB16UI),W===n.UNSIGNED_INT&&(K=n.RGB32UI),W===n.BYTE&&(K=n.RGB8I),W===n.SHORT&&(K=n.RGB16I),W===n.INT&&(K=n.RGB32I)),T===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),W===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),W===n.UNSIGNED_INT&&(K=n.RGBA32UI),W===n.BYTE&&(K=n.RGBA8I),W===n.SHORT&&(K=n.RGBA16I),W===n.INT&&(K=n.RGBA32I)),T===n.RGB&&(W===n.UNSIGNED_SHORT&&mt&&(K=mt.RGB16_EXT),W===n.SHORT&&mt&&(K=mt.RGB16_SNORM_EXT),W===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),W===n.UNSIGNED_INT_10F_11F_11F_REV&&(K=n.R11F_G11F_B10F)),T===n.RGBA){let j=ut?Eo:pe.getTransfer(Q);W===n.FLOAT&&(K=n.RGBA32F),W===n.HALF_FLOAT&&(K=n.RGBA16F),W===n.UNSIGNED_BYTE&&(K=j===Se?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT&&mt&&(K=mt.RGBA16_EXT),W===n.SHORT&&mt&&(K=mt.RGBA16_SNORM_EXT),W===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function f(L,T){let W;return L?T===null||T===wi||T===sr?W=n.DEPTH24_STENCIL8:T===ci?W=n.DEPTH32F_STENCIL8:T===qr&&(W=n.DEPTH24_STENCIL8,qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===wi||T===sr?W=n.DEPTH_COMPONENT24:T===ci?W=n.DEPTH_COMPONENT32F:T===qr&&(W=n.DEPTH_COMPONENT16),W}function g(L,T){return R(L)===!0||L.isFramebufferTexture&&L.minFilter!==Fe&&L.minFilter!==cn?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function M(L){let T=new WeakRef(L);i.get(L).__ref=T,m.add(T),y.register(L,T,T)}function b(L){let T=i.get(L).__ref;T!==void 0&&(m.delete(T),y.unregister(T))}function A(L){P(L.target)}function I(L){U(L.target)}function P(L){L.removeEventListener("dispose",A),b(L),H(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&u.delete(L)}function U(L){L.removeEventListener("dispose",I),b(L),V(L)}function D(){for(let L of m){let T=L.deref();T!==void 0&&(T.isRenderTarget===!0?U(T):P(T))}m.clear(),u.clear()}function H(L){let T=i.get(L);if(T.__webglInit===void 0)return;let W=L.source,nt=p.get(W);if(nt){let Q=nt[T.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&F(L),Object.keys(nt).length===0&&p.delete(W)}i.remove(L)}function F(L){let T=i.get(L);n.deleteTexture(T.__webglTexture);let W=L.source,nt=p.get(W);delete nt[T.__cacheKey],o.memory.textures--}function V(L){let T=i.get(L);T.__depthDisposeCallback&&T.__depthDisposeCallback();let W=L.depthTexture;if(W&&W.renderTarget===L&&P(W),L.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(T.__webglFramebuffer[Q]))for(let ut=0;ut<T.__webglFramebuffer[Q].length;ut++)n.deleteFramebuffer(T.__webglFramebuffer[Q][ut]);else n.deleteFramebuffer(T.__webglFramebuffer[Q]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[Q])}else{if(Array.isArray(T.__webglFramebuffer))for(let Q=0;Q<T.__webglFramebuffer.length;Q++)n.deleteFramebuffer(T.__webglFramebuffer[Q]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let Q=0;Q<T.__webglColorRenderbuffer.length;Q++)T.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[Q]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let nt=L.textures;for(let Q=0,ut=nt.length;Q<ut;Q++){let mt=i.get(nt[Q]);mt.__webglTexture&&(n.deleteTexture(mt.__webglTexture),o.memory.textures--),i.remove(nt[Q])}i.remove(L)}let G=0;function q(){G=0}function et(){return G}function ct(L){G=L}function At(){let L=G;return L>=s.maxTextures&&qt("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,L}function Z(L){let T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.mipmapsAutoUpdate),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function pt(L,T){let W=i.get(L);if(L.isVideoTexture&&Ze(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&W.__version!==L.version){let nt=L.image;if(nt===null)qt("WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)qt("WebGLRenderer: Texture marked for update but image is incomplete");else{lt(W,L,T);return}}else L.isExternalTexture&&(W.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+T)}function Et(L,T){let W=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&W.__version!==L.version){lt(W,L,T);return}else L.isExternalTexture&&(W.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+T)}function Ft(L,T){let W=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&W.__version!==L.version){lt(W,L,T);return}e.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+T)}function vt(L,T){let W=i.get(L);if(L.version>0&&W.__version!==L.version){Rt(W,L,T);return}e.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+T)}let kt={[Rl]:n.REPEAT,[Ui]:n.CLAMP_TO_EDGE,[Pl]:n.MIRRORED_REPEAT},Ce={[Fe]:n.NEAREST,[rc]:n.NEAREST_MIPMAP_NEAREST,[Uu]:n.NEAREST_MIPMAP_LINEAR,[cn]:n.LINEAR,[Wp]:n.LINEAR_MIPMAP_NEAREST,[ls]:n.LINEAR_MIPMAP_LINEAR},Vt={[$p]:n.NEVER,[qu]:n.ALWAYS,[Zp]:n.LESS,[Wu]:n.LEQUAL,[Jp]:n.EQUAL,[Xu]:n.GEQUAL,[Kp]:n.GREATER,[jp]:n.NOTEQUAL};function oe(L,T){let W=T.magFilter,nt=T.minFilter;if(T.type===ci&&T.format!==Oi&&T.format!==Gi&&t.has("OES_texture_float_linear")===!1&&((W!==Fe||nt!==Fe&&nt!==rc)&&Fi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=Fe,nt=nt!==Fe&&nt!==cn&&T.mipmaps.length>0?rc:Fe),n.texParameteri(L,n.TEXTURE_WRAP_S,kt[T.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,kt[T.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,kt[T.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,Ce[W]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,Ce[nt]),T.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,Vt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Fe||T.minFilter!==Uu&&T.minFilter!==ls||T.type===ci&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");n.texParameterf(L,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function ge(L,T){let W=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",A),M(T));let nt=T.source,Q=p.get(nt);Q===void 0&&(Q={},p.set(nt,Q));let ut=Z(T);if(ut!==L.__cacheKey){Q[ut]===void 0&&(Q[ut]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,W=!0),Q[ut].usedTimes++;let mt=Q[L.__cacheKey];mt!==void 0&&(Q[L.__cacheKey].usedTimes--,mt.usedTimes===0&&F(T)),L.__cacheKey=ut,L.__webglTexture=Q[ut].texture}return W}function tt(L,T,W){return Math.floor(Math.floor(L/W)/T)}function ft(L,T,W,nt){let ut=L.updateRanges;if(ut.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,W,nt,T.data);else{ut.sort((Pt,O)=>Pt.start-O.start);let mt=0;for(let Pt=1;Pt<ut.length;Pt++){let O=ut[mt],J=ut[Pt],it=O.start+O.count,at=tt(J.start,T.width,4),yt=tt(O.start,T.width,4);J.start<=it+1&&at===yt&&tt(J.start+J.count-1,T.width,4)===at?O.count=Math.max(O.count,J.start+J.count-O.start):(++mt,ut[mt]=J)}ut.length=mt+1;let K=e.getParameter(n.UNPACK_ROW_LENGTH),j=e.getParameter(n.UNPACK_SKIP_PIXELS),dt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let Pt=0,O=ut.length;Pt<O;Pt++){let J=ut[Pt],it=Math.floor(J.start/4),at=Math.ceil(J.count/4),yt=it%T.width,bt=Math.floor(it/T.width),Xt=at,st=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,yt),e.pixelStorei(n.UNPACK_SKIP_ROWS,bt),e.texSubImage2D(n.TEXTURE_2D,0,yt,bt,Xt,st,W,nt,T.data)}L.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,K),e.pixelStorei(n.UNPACK_SKIP_PIXELS,j),e.pixelStorei(n.UNPACK_SKIP_ROWS,dt)}}function lt(L,T,W){let nt=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(nt=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(nt=n.TEXTURE_3D);let Q=ge(L,T),ut=T.source;e.bindTexture(nt,L.__webglTexture,n.TEXTURE0+W);let mt=i.get(ut);if(ut.version!==mt.__version||Q===!0){if(e.activeTexture(n.TEXTURE0+W),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let st=pe.getPrimaries(pe.workingColorSpace),ee=T.colorSpace===cs?null:pe.getPrimaries(T.colorSpace),Ut=T.colorSpace===cs||st===ee?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut)}e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let j=S(T.image,!1,s.maxTextureSize);j=Ht(T,j);let dt=r.convert(T.format,T.colorSpace),Pt=r.convert(T.type),O=v(T.internalFormat,dt,Pt,T.normalized,T.colorSpace,T.isVideoTexture);oe(nt,T);let J,it=T.mipmaps,at=T.isVideoTexture!==!0,yt=mt.__version===void 0||Q===!0,bt=ut.dataReady,Xt=g(T,j);if(T.isDepthTexture)O=f(T.format===Gi,T.type),yt&&(at?e.texStorage2D(n.TEXTURE_2D,1,O,j.width,j.height):e.texImage2D(n.TEXTURE_2D,0,O,j.width,j.height,0,dt,Pt,null));else if(T.isDataTexture)if(it.length>0){at&&yt&&e.texStorage2D(n.TEXTURE_2D,Xt,O,it[0].width,it[0].height);for(let st=0,ee=it.length;st<ee;st++)J=it[st],at?bt&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,J.width,J.height,dt,Pt,J.data):e.texImage2D(n.TEXTURE_2D,st,O,J.width,J.height,0,dt,Pt,J.data);T.generateMipmaps=!1}else at?(yt&&e.texStorage2D(n.TEXTURE_2D,Xt,O,j.width,j.height),bt&&ft(T,j,dt,Pt)):e.texImage2D(n.TEXTURE_2D,0,O,j.width,j.height,0,dt,Pt,j.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){at&&yt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Xt,O,it[0].width,it[0].height,j.depth);for(let st=0,ee=it.length;st<ee;st++)if(J=it[st],T.format!==Ai)if(dt!==null)if(at){if(bt)if(T.layerUpdates.size>0){let Ut=tf(J.width,J.height,T.format,T.type);for(let Mt of T.layerUpdates){let ie=J.data.subarray(Mt*Ut/J.data.BYTES_PER_ELEMENT,(Mt+1)*Ut/J.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,Mt,J.width,J.height,1,dt,ie)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,0,J.width,J.height,j.depth,dt,J.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,st,O,J.width,J.height,j.depth,0,J.data,0,0);else qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else at?bt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,0,J.width,J.height,j.depth,dt,Pt,J.data):e.texImage3D(n.TEXTURE_2D_ARRAY,st,O,J.width,J.height,j.depth,0,dt,Pt,J.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{at&&yt&&e.texStorage2D(n.TEXTURE_2D,Xt,O,it[0].width,it[0].height);for(let st=0,ee=it.length;st<ee;st++)J=it[st],T.format!==Ai?dt!==null?at?bt&&e.compressedTexSubImage2D(n.TEXTURE_2D,st,0,0,J.width,J.height,dt,J.data):e.compressedTexImage2D(n.TEXTURE_2D,st,O,J.width,J.height,0,J.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):at?bt&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,J.width,J.height,dt,Pt,J.data):e.texImage2D(n.TEXTURE_2D,st,O,J.width,J.height,0,dt,Pt,J.data)}else if(T.isDataArrayTexture)if(at){if(yt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Xt,O,j.width,j.height,j.depth),bt)if(T.layerUpdates.size>0){let st=tf(j.width,j.height,T.format,T.type);for(let ee of T.layerUpdates){let Ut=j.data.subarray(ee*st/j.data.BYTES_PER_ELEMENT,(ee+1)*st/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ee,j.width,j.height,1,dt,Pt,Ut)}T.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,dt,Pt,j.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,O,j.width,j.height,j.depth,0,dt,Pt,j.data);else if(T.isData3DTexture)at?(yt&&e.texStorage3D(n.TEXTURE_3D,Xt,O,j.width,j.height,j.depth),bt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,dt,Pt,j.data)):e.texImage3D(n.TEXTURE_3D,0,O,j.width,j.height,j.depth,0,dt,Pt,j.data);else if(T.isFramebufferTexture){if(yt)if(at)e.texStorage2D(n.TEXTURE_2D,Xt,O,j.width,j.height);else{let st=j.width,ee=j.height;for(let Ut=0;Ut<Xt;Ut++)e.texImage2D(n.TEXTURE_2D,Ut,O,st,ee,0,dt,Pt,null),st>>=1,ee>>=1}}else if(T.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let st=n.canvas;if(st.getAttribute("content")!=="drawable"&&st.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==st){st.appendChild(j),u.add(T),st.onpaint=ie=>{let an=ie.changedElements;for(let xi of u)an.includes(xi.image)&&(xi.needsUpdate=!0)},st.requestPaint();return}let ee;try{ee=st.getElementImageDefaultSize(j)}catch(ie){if(ie.name!=="InvalidStateError")throw ie;st.requestPaint();return}let Ut=Math.ceil(ee.width),Mt=Math.ceil(ee.height);if(Ut===0||Mt===0)return;(yt||L.__width!==Ut||L.__height!==Mt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ut,Mt,0,n.RGBA,n.UNSIGNED_BYTE,null),L.__width=Ut,L.__height=Mt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,j,{width:Ut,height:Mt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(it.length>0){if(at&&yt){let st=Jt(it[0]);e.texStorage2D(n.TEXTURE_2D,Xt,O,st.width,st.height)}for(let st=0,ee=it.length;st<ee;st++)J=it[st],at?bt&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,dt,Pt,J):e.texImage2D(n.TEXTURE_2D,st,O,dt,Pt,J);T.generateMipmaps=!1}else if(at){if(yt){let st=Jt(j);e.texStorage2D(n.TEXTURE_2D,Xt,O,st.width,st.height)}bt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,dt,Pt,j)}else e.texImage2D(n.TEXTURE_2D,0,O,dt,Pt,j);R(T)&&T.mipmapsAutoUpdate===!0&&w(nt),mt.__version=ut.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function Rt(L,T,W){if(T.image.length!==6)return;let nt=ge(L,T),Q=T.source;e.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+W);let ut=i.get(Q);if(Q.version!==ut.__version||nt===!0){e.activeTexture(n.TEXTURE0+W);let mt=pe.getPrimaries(pe.workingColorSpace),K=T.colorSpace===cs?null:pe.getPrimaries(T.colorSpace),j=T.colorSpace===cs||mt===K?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let dt=T.isCompressedTexture||T.image[0].isCompressedTexture,Pt=T.image[0]&&T.image[0].isDataTexture,O=[];for(let Mt=0;Mt<6;Mt++)!dt&&!Pt?O[Mt]=S(T.image[Mt],!0,s.maxCubemapSize):O[Mt]=Pt?T.image[Mt].image:T.image[Mt],O[Mt]=Ht(T,O[Mt]);let J=O[0],it=r.convert(T.format,T.colorSpace),at=r.convert(T.type),yt=v(T.internalFormat,it,at,T.normalized,T.colorSpace),bt=T.isVideoTexture!==!0,Xt=ut.__version===void 0||nt===!0,st=Q.dataReady,ee=g(T,J);oe(n.TEXTURE_CUBE_MAP,T);let Ut;if(T.isDepthTexture){if(yt=f(T.format===Gi,T.type),Xt)if(bt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,yt,J.width,J.height);else for(let Mt=0;Mt<6;Mt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,yt,J.width,J.height,0,it,at,null)}else if(dt){bt&&Xt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ee,yt,J.width,J.height);for(let Mt=0;Mt<6;Mt++){Ut=O[Mt].mipmaps;for(let ie=0;ie<Ut.length;ie++){let an=Ut[ie];T.format!==Ai?it!==null?bt?st&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ie,0,0,an.width,an.height,it,an.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ie,yt,an.width,an.height,0,an.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):bt?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ie,0,0,an.width,an.height,it,at,an.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ie,yt,an.width,an.height,0,it,at,an.data)}}}else{if(Ut=T.mipmaps,bt&&Xt){Ut.length>0&&ee++;let Mt=Jt(O[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,ee,yt,Mt.width,Mt.height)}for(let Mt=0;Mt<6;Mt++)if(Pt){bt?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,O[Mt].width,O[Mt].height,it,at,O[Mt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,yt,O[Mt].width,O[Mt].height,0,it,at,O[Mt].data);for(let ie=0;ie<Ut.length;ie++){let xi=Ut[ie].image[Mt].image;bt?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ie+1,0,0,xi.width,xi.height,it,at,xi.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ie+1,yt,xi.width,xi.height,0,it,at,xi.data)}}else{bt?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,it,at,O[Mt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,yt,it,at,O[Mt]);for(let ie=0;ie<Ut.length;ie++){let an=Ut[ie];bt?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ie+1,0,0,it,at,an.image[Mt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ie+1,yt,it,at,an.image[Mt])}}}R(T)&&T.mipmapsAutoUpdate===!0&&w(n.TEXTURE_CUBE_MAP),ut.__version=Q.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function _t(L,T,W,nt,Q,ut){let mt=r.convert(W.format,W.colorSpace),K=r.convert(W.type),j=v(W.internalFormat,mt,K,W.normalized,W.colorSpace),dt=i.get(T),Pt=i.get(W);if(Pt.__renderTarget=T,!dt.__hasExternalTextures){let O=Math.max(1,T.width>>ut),J=Math.max(1,T.height>>ut);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?e.texImage3D(Q,ut,j,O,J,T.depth,0,mt,K,null):e.texImage2D(Q,ut,j,O,J,0,mt,K,null)}e.bindFramebuffer(n.FRAMEBUFFER,L),ht(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,nt,Q,Pt.__webglTexture,0,Re(T)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,nt,Q,Pt.__webglTexture,ut),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Qt(L,T,W){if(n.bindRenderbuffer(n.RENDERBUFFER,L),T.depthBuffer){let nt=T.depthTexture,Q=nt&&nt.isDepthTexture?nt.type:null,ut=f(T.stencilBuffer,Q),mt=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ht(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Re(T),ut,T.width,T.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,Re(T),ut,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,ut,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,mt,n.RENDERBUFFER,L)}else{let nt=T.textures;for(let Q=0;Q<nt.length;Q++){let ut=nt[Q],mt=r.convert(ut.format,ut.colorSpace),K=r.convert(ut.type),j=v(ut.internalFormat,mt,K,ut.normalized,ut.colorSpace);ht(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Re(T),j,T.width,T.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,Re(T),j,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,j,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ot(L,T,W){let nt=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=i.get(T.depthTexture);Q.__renderTarget=T;let ut=nt?T.depthTexture.image[0]:T.depthTexture.image;(!Q.__webglTexture||ut.width!==T.width||ut.height!==T.height)&&(ut.width=T.width,ut.height=T.height,T.depthTexture.needsUpdate=!0),nt?vt(T.depthTexture,0):pt(T.depthTexture,0);let mt=Q.__webglTexture,K=Re(T),j=nt?n.TEXTURE_CUBE_MAP_POSITIVE_X+W:n.TEXTURE_2D,dt=T.depthTexture.format===Gi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===Oi)ht(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,dt,j,mt,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,dt,j,mt,0);else if(T.depthTexture.format===Gi)ht(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,dt,j,mt,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,dt,j,mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function le(L){let T=i.get(L),W=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){let nt=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),nt){let Q=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,nt.removeEventListener("dispose",Q)};nt.addEventListener("dispose",Q),T.__depthDisposeCallback=Q}T.__boundDepthTexture=nt}if(L.depthTexture&&!T.__autoAllocateDepthBuffer)if(W)for(let nt=0;nt<6;nt++)Ot(T.__webglFramebuffer[nt],L,nt);else L.texture.mipmaps.length>0?Ot(T.__webglFramebuffer[0],L,0):Ot(T.__webglFramebuffer,L,0);else if(W){T.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[nt]),T.__webglDepthbuffer[nt]===void 0)T.__webglDepthbuffer[nt]=n.createRenderbuffer(),Qt(T.__webglDepthbuffer[nt],L,!1);else{let Q=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ut=T.__webglDepthbuffer[nt];n.bindRenderbuffer(n.RENDERBUFFER,ut),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,ut)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),Qt(T.__webglDepthbuffer,L,!1);else{let Q=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ut=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ut),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,ut)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function fe(L,T,W){let nt=i.get(L);T!==void 0&&_t(nt.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&le(L)}function ve(L){let T=L.texture,W=i.get(L),nt=i.get(T);L.addEventListener("dispose",I),M(L);let Q=L.textures,ut=L.isWebGLCubeRenderTarget===!0,mt=Q.length>1;if(mt||(nt.__webglTexture===void 0&&(nt.__webglTexture=n.createTexture()),nt.__version=T.version,o.memory.textures++),ut){W.__webglFramebuffer=[];for(let K=0;K<6;K++)if(T.mipmaps.length>0){W.__webglFramebuffer[K]=[];for(let j=0;j<T.mipmaps.length;j++)W.__webglFramebuffer[K][j]=n.createFramebuffer()}else W.__webglFramebuffer[K]=n.createFramebuffer()}else{if(T.mipmaps.length>0){W.__webglFramebuffer=[];for(let K=0;K<T.mipmaps.length;K++)W.__webglFramebuffer[K]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(mt)for(let K=0,j=Q.length;K<j;K++){let dt=i.get(Q[K]);dt.__webglTexture===void 0&&(dt.__webglTexture=n.createTexture(),o.memory.textures++)}if(L.samples>0&&ht(L)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let K=0;K<Q.length;K++){let j=Q[K];W.__webglColorRenderbuffer[K]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[K]);let dt=r.convert(j.format,j.colorSpace),Pt=r.convert(j.type),O=v(j.internalFormat,dt,Pt,j.normalized,j.colorSpace,L.isXRRenderTarget===!0),J=Re(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,J,O,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+K,n.RENDERBUFFER,W.__webglColorRenderbuffer[K])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),Qt(W.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ut){e.bindTexture(n.TEXTURE_CUBE_MAP,nt.__webglTexture),oe(n.TEXTURE_CUBE_MAP,T);for(let K=0;K<6;K++)if(T.mipmaps.length>0)for(let j=0;j<T.mipmaps.length;j++)_t(W.__webglFramebuffer[K][j],L,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,j);else _t(W.__webglFramebuffer[K],L,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);R(T)?w(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(mt){for(let K=0,j=Q.length;K<j;K++){let dt=Q[K],Pt=i.get(dt),O=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(O=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(O,Pt.__webglTexture),oe(O,dt),_t(W.__webglFramebuffer,L,dt,n.COLOR_ATTACHMENT0+K,O,0),R(dt)&&w(O)}e.unbindTexture()}else{let K=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(K=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(K,nt.__webglTexture),oe(K,T),T.mipmaps.length>0)for(let j=0;j<T.mipmaps.length;j++)_t(W.__webglFramebuffer[j],L,T,n.COLOR_ATTACHMENT0,K,j);else _t(W.__webglFramebuffer,L,T,n.COLOR_ATTACHMENT0,K,0);R(T)?w(K):T.mipmaps.length>0&&n.texParameteri(K,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&le(L)}function z(L){let T=L.textures;for(let W=0,nt=T.length;W<nt;W++){let Q=T[W];if(R(Q)&&Q.mipmapsAutoUpdate===!0){let ut=C(L),mt=i.get(Q).__webglTexture;e.bindTexture(ut,mt),w(ut),e.unbindTexture()}}}let on=[];function ce(L){if(L.samples>0){if(ht(L)===!1){let T=L.textures,W=L.width,nt=L.height,Q=n.COLOR_BUFFER_BIT,ut=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,mt=i.get(L),K=T.length>1;if(K)for(let dt=0;dt<T.length;dt++)e.bindFramebuffer(n.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,mt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,mt.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,mt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,mt.__webglFramebuffer);for(let dt=0;dt<T.length;dt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),K){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,mt.__webglColorRenderbuffer[dt]);let Pt=i.get(T[dt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Pt,0)}n.blitFramebuffer(0,0,W,nt,0,0,W,nt,Q,n.NEAREST),l===!0&&(on.length=0,on.push(n.COLOR_ATTACHMENT0+dt),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&on.push(ut),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,on))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),K)for(let dt=0;dt<T.length;dt++){e.bindFramebuffer(n.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.RENDERBUFFER,mt.__webglColorRenderbuffer[dt]);let Pt=i.get(T[dt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,mt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.TEXTURE_2D,Pt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,mt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let T=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function Re(L){return Math.min(s.maxSamples,L.samples)}function ht(L){let T=i.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ze(L){let T=o.render.frame;h.get(L)!==T&&(h.set(L,T),L.update())}function Ht(L,T){let W=L.colorSpace,nt=L.format,Q=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||W!==Qs&&W!==cs&&(pe.getTransfer(W)===Se?(nt!==Ai||Q!==ti)&&qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Wt("WebGLTextures: Unsupported texture color space:",W)),T}function Jt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=At,this.resetTextureUnits=q,this.getTextureUnits=et,this.setTextureUnits=ct,this.setTexture2D=pt,this.setTexture2DArray=Et,this.setTexture3D=Ft,this.setTextureCube=vt,this.rebindTextures=fe,this.setupRenderTarget=ve,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=ce,this.setupDepthRenderbuffer=le,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=ht,this.dispose=D}function wb(n,t){function e(i,s=cs){let r,o=pe.getTransfer(s);if(i===ti)return n.UNSIGNED_BYTE;if(i===ac)return n.UNSIGNED_SHORT_4_4_4_4;if(i===lc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Bu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ku)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Fu)return n.BYTE;if(i===Ou)return n.SHORT;if(i===qr)return n.UNSIGNED_SHORT;if(i===oc)return n.INT;if(i===wi)return n.UNSIGNED_INT;if(i===ci)return n.FLOAT;if(i===Ti)return n.HALF_FLOAT;if(i===zu)return n.ALPHA;if(i===Gu)return n.RGB;if(i===Ai)return n.RGBA;if(i===Oi)return n.DEPTH_COMPONENT;if(i===Gi)return n.DEPTH_STENCIL;if(i===Vu)return n.RED;if(i===cc)return n.RED_INTEGER;if(i===Vi)return n.RG;if(i===hc)return n.RG_INTEGER;if(i===uc)return n.RGBA_INTEGER;if(i===ia||i===sa||i===ra||i===oa)if(o===Se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ia)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ia)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===sa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ra)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===oa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===fc||i===dc||i===pc||i===mc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===fc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===dc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===pc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===mc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===gc||i===xc||i===_c||i===vc||i===yc||i===aa||i===bc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===gc||i===xc)return o===Se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===_c)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===vc)return r.COMPRESSED_R11_EAC;if(i===yc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===aa)return r.COMPRESSED_RG11_EAC;if(i===bc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Mc||i===Sc||i===wc||i===Tc||i===Ac||i===Ec||i===Cc||i===Rc||i===Pc||i===Ic||i===Lc||i===Dc||i===Nc||i===Uc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Mc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Sc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===wc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Tc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ac)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ec)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Cc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Rc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Pc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ic)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Lc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Dc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Nc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Uc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Fc||i===Oc||i===Bc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Fc)return o===Se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Oc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Bc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===kc||i===zc||i===la||i===Gc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===kc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===zc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===la)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Gc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===sr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Tb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ab=`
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

}`,uf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Oo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new zn({vertexShader:Tb,fragmentShader:Ab,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ke(new Zo(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ff=class extends Bi{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,m=null,y=typeof XRWebGLBinding<"u",x=new uf,_={},S=e.getContextAttributes(),R=null,w=null,C=[],v=[],f=new ot,g=null,M=null,b=new Rn;b.viewport=new ke;let A=new Rn;A.viewport=new ke;let I=[b,A],P=new sc,U=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let pt=C[Z];return pt===void 0&&(pt=new Dr,C[Z]=pt),pt.getTargetRaySpace()},this.getControllerGrip=function(Z){let pt=C[Z];return pt===void 0&&(pt=new Dr,C[Z]=pt),pt.getGripSpace()},this.getHand=function(Z){let pt=C[Z];return pt===void 0&&(pt=new Dr,C[Z]=pt),pt.getHandSpace()};function H(Z){let pt=v.indexOf(Z.inputSource);if(pt===-1)return;let Et=C[pt];Et!==void 0&&(Et.update(Z.inputSource,Z.frame,c||o),Et.dispatchEvent({type:Z.type,data:Z.inputSource}))}function F(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",V);for(let Z=0;Z<C.length;Z++){let pt=v[Z];pt!==null&&(v[Z]=null,C[Z].disconnect(pt))}U=null,D=null,x.reset();for(let Z in _)delete _[Z];if(t.setRenderTarget(R),p=null,d=null,u=null,s=null,w=null,At.stop(),i.isPresenting=!1,t.setPixelRatio(g),t.setSize(f.width,f.height,!1),M!==null){let Z=M.camera;Z.fov=M.fov,Z.zoom=M.zoom,Z.updateProjectionMatrix(),M=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,i.isPresenting===!0&&qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(R=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",F),s.addEventListener("inputsourceschange",V),S.xrCompatible!==!0&&await e.makeXRCompatible(),g=t.getPixelRatio(),t.getSize(f),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Et=null,Ft=null,vt=null;S.depth&&(vt=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Et=S.stencil?Gi:Oi,Ft=S.stencil?sr:wi);let kt={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(kt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),w=new In(d.textureWidth,d.textureHeight,{format:Ai,type:ti,depthTexture:new os(d.textureWidth,d.textureHeight,Ft,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Et={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,Et),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),w=new In(p.framebufferWidth,p.framebufferHeight,{format:Ai,type:ti,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),At.setContext(s),At.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function V(Z){for(let pt=0;pt<Z.removed.length;pt++){let Et=Z.removed[pt],Ft=v.indexOf(Et);Ft>=0&&(v[Ft]=null,C[Ft].disconnect(Et))}for(let pt=0;pt<Z.added.length;pt++){let Et=Z.added[pt],Ft=v.indexOf(Et);if(Ft===-1){for(let kt=0;kt<C.length;kt++)if(kt>=v.length){v.push(Et),Ft=kt;break}else if(v[kt]===null){v[kt]=Et,Ft=kt;break}if(Ft===-1)break}let vt=C[Ft];vt&&vt.connect(Et)}}function G(Z,pt){pt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(pt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let pt=Z.near,Et=Z.far;x.texture!==null&&(x.depthNear>0&&(pt=x.depthNear),x.depthFar>0&&(Et=x.depthFar)),P.near=A.near=b.near=pt,P.far=A.far=b.far=Et,(U!==P.near||D!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),U=P.near,D=P.far),P.layers.mask=Z.layers.mask|6,b.layers.mask=P.layers.mask&-5,A.layers.mask=P.layers.mask&-3;let Ft=Z.parent,vt=P.cameras;G(P,Ft);for(let kt=0;kt<vt.length;kt++)G(vt[kt],Ft);P.projectionMatrix.copy(b.projectionMatrix),P.projectionMatrixInverse.copy(b.projectionMatrixInverse),M===null&&Z.isPerspectiveCamera&&(M={camera:Z,fov:Z.fov,zoom:Z.zoom}),q(Z,P,Ft)};function q(Z,pt,Et){Et===null?Z.matrix.copy(pt.matrixWorld):(Z.matrix.copy(Et.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(pt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(pt.projectionMatrix),Z.projectionMatrixInverse.copy(pt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Ll*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Z)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(P)},this.getCameraTexture=function(Z){return _[Z]};let et=null;function ct(Z,pt){if(h=pt.getViewerPose(c||o),m=pt,h!==null){let Et=h.views;p!==null&&(t.setRenderTargetFramebuffer(w,p.framebuffer),t.setRenderTarget(w));let Ft=!1;Et.length!==P.cameras.length&&(P.cameras.length=0,Ft=!0);for(let Vt=0;Vt<Et.length;Vt++){let oe=Et[Vt],ge=null;if(p!==null)ge=p.getViewport(oe);else{let ft=u.getViewSubImage(d,oe);ge=ft.viewport,Vt===0&&(t.setRenderTargetTextures(w,ft.colorTexture,ft.depthStencilTexture),t.setRenderTarget(w))}let tt=I[Vt];tt===void 0&&(tt=new Rn,tt.layers.enable(Vt),tt.viewport=new ke,I[Vt]=tt),tt.matrix.fromArray(oe.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(oe.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(ge.x,ge.y,ge.width,ge.height),Vt===0&&(P.matrix.copy(tt.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Ft===!0&&P.cameras.push(tt)}let vt=s.enabledFeatures;if(vt&&vt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=i.getBinding();let Vt=u.getDepthInformation(Et[0]);Vt&&Vt.isValid&&Vt.texture&&x.init(Vt,s.renderState)}if(vt&&vt.includes("camera-access")&&y){t.state.unbindTexture(),u=i.getBinding();for(let Vt=0;Vt<Et.length;Vt++){let oe=Et[Vt].camera;if(oe){let ge=_[oe];ge||(ge=new Oo,_[oe]=ge);let tt=u.getCameraImage(oe);ge.sourceTexture=tt}}}}for(let Et=0;Et<C.length;Et++){let Ft=v[Et],vt=C[Et];Ft!==null&&vt!==void 0&&vt.update(Ft,pt,c||o)}et&&et(Z,pt),pt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:pt}),m=null}let At=new Dm;At.setAnimationLoop(ct),this.setAnimationLoop=function(Z){et=Z},this.dispose=function(){}}},Eb=new Gt,Hm=new Kt;Hm.set(-1,0,0,0,1,0,0,0,1);function Cb(n,t){function e(x,_){x.matrixAutoUpdate===!0&&x.updateMatrix(),_.value.copy(x.matrix)}function i(x,_){_.color.getRGB(x.fogColor.value,Ku(n)),_.isFog?(x.fogNear.value=_.near,x.fogFar.value=_.far):_.isFogExp2&&(x.fogDensity.value=_.density)}function s(x,_,S,R,w){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(x,_):_.isMeshLambertMaterial?(r(x,_),_.envMap&&(x.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(x,_),u(x,_)):_.isMeshPhongMaterial?(r(x,_),h(x,_),_.envMap&&(x.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(x,_),d(x,_),_.isMeshPhysicalMaterial&&p(x,_,w)):_.isMeshMatcapMaterial?(r(x,_),m(x,_)):_.isMeshDepthMaterial?r(x,_):_.isMeshDistanceMaterial?(r(x,_),y(x,_)):_.isMeshNormalMaterial?r(x,_):_.isLineBasicMaterial?(o(x,_),_.isLineDashedMaterial&&a(x,_)):_.isPointsMaterial?l(x,_,S,R):_.isSpriteMaterial?c(x,_):_.isShadowMaterial?(x.color.value.copy(_.color),x.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(x,_){x.opacity.value=_.opacity,_.color&&x.diffuse.value.copy(_.color),_.emissive&&x.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(x.map.value=_.map,e(_.map,x.mapTransform)),_.alphaMap&&(x.alphaMap.value=_.alphaMap,e(_.alphaMap,x.alphaMapTransform)),_.bumpMap&&(x.bumpMap.value=_.bumpMap,e(_.bumpMap,x.bumpMapTransform),x.bumpScale.value=_.bumpScale,_.side===vn&&(x.bumpScale.value*=-1)),_.normalMap&&(x.normalMap.value=_.normalMap,e(_.normalMap,x.normalMapTransform),x.normalScale.value.copy(_.normalScale),_.side===vn&&x.normalScale.value.negate()),_.displacementMap&&(x.displacementMap.value=_.displacementMap,e(_.displacementMap,x.displacementMapTransform),x.displacementScale.value=_.displacementScale,x.displacementBias.value=_.displacementBias),_.emissiveMap&&(x.emissiveMap.value=_.emissiveMap,e(_.emissiveMap,x.emissiveMapTransform)),_.specularMap&&(x.specularMap.value=_.specularMap,e(_.specularMap,x.specularMapTransform)),_.alphaTest>0&&(x.alphaTest.value=_.alphaTest);let S=t.get(_),R=S.envMap,w=S.envMapRotation;R&&(x.envMap.value=R,x.envMapRotation.value.setFromMatrix4(Eb.makeRotationFromEuler(w)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(Hm),x.reflectivity.value=_.reflectivity,x.ior.value=_.ior,x.refractionRatio.value=_.refractionRatio),_.lightMap&&(x.lightMap.value=_.lightMap,x.lightMapIntensity.value=_.lightMapIntensity,e(_.lightMap,x.lightMapTransform)),_.aoMap&&(x.aoMap.value=_.aoMap,x.aoMapIntensity.value=_.aoMapIntensity,e(_.aoMap,x.aoMapTransform))}function o(x,_){x.diffuse.value.copy(_.color),x.opacity.value=_.opacity,_.map&&(x.map.value=_.map,e(_.map,x.mapTransform))}function a(x,_){x.dashSize.value=_.dashSize,x.totalSize.value=_.dashSize+_.gapSize,x.scale.value=_.scale}function l(x,_,S,R){x.diffuse.value.copy(_.color),x.opacity.value=_.opacity,x.size.value=_.size*S,x.scale.value=R*.5,_.map&&(x.map.value=_.map,e(_.map,x.uvTransform)),_.alphaMap&&(x.alphaMap.value=_.alphaMap,e(_.alphaMap,x.alphaMapTransform)),_.alphaTest>0&&(x.alphaTest.value=_.alphaTest)}function c(x,_){x.diffuse.value.copy(_.color),x.opacity.value=_.opacity,x.rotation.value=_.rotation,_.map&&(x.map.value=_.map,e(_.map,x.mapTransform)),_.alphaMap&&(x.alphaMap.value=_.alphaMap,e(_.alphaMap,x.alphaMapTransform)),_.alphaTest>0&&(x.alphaTest.value=_.alphaTest)}function h(x,_){x.specular.value.copy(_.specular),x.shininess.value=Math.max(_.shininess,1e-4)}function u(x,_){_.gradientMap&&(x.gradientMap.value=_.gradientMap)}function d(x,_){x.metalness.value=_.metalness,_.metalnessMap&&(x.metalnessMap.value=_.metalnessMap,e(_.metalnessMap,x.metalnessMapTransform)),x.roughness.value=_.roughness,_.roughnessMap&&(x.roughnessMap.value=_.roughnessMap,e(_.roughnessMap,x.roughnessMapTransform)),_.envMap&&(x.envMapIntensity.value=_.envMapIntensity)}function p(x,_,S){x.ior.value=_.ior,_.diffuseRoughness>0&&(x.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=_.diffuseRoughnessMap,e(_.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),_.sheen>0&&(x.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),x.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(x.sheenColorMap.value=_.sheenColorMap,e(_.sheenColorMap,x.sheenColorMapTransform)),_.sheenRoughnessMap&&(x.sheenRoughnessMap.value=_.sheenRoughnessMap,e(_.sheenRoughnessMap,x.sheenRoughnessMapTransform))),_.clearcoat>0&&(x.clearcoat.value=_.clearcoat,x.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(x.clearcoatMap.value=_.clearcoatMap,e(_.clearcoatMap,x.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,e(_.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(x.clearcoatNormalMap.value=_.clearcoatNormalMap,e(_.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===vn&&x.clearcoatNormalScale.value.negate())),_.dispersion>0&&(x.dispersion.value=_.dispersion),_.retroreflectivity>0&&(x.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(x.iridescence.value=_.iridescence,x.iridescenceIOR.value=_.iridescenceIOR,x.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(x.iridescenceMap.value=_.iridescenceMap,e(_.iridescenceMap,x.iridescenceMapTransform)),_.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=_.iridescenceThicknessMap,e(_.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),_.transmission>0&&(x.transmission.value=_.transmission,x.transmissionSamplerMap.value=S.texture,x.transmissionSamplerSize.value.set(S.width,S.height),_.transmissionMap&&(x.transmissionMap.value=_.transmissionMap,e(_.transmissionMap,x.transmissionMapTransform)),x.thickness.value=_.thickness,_.thicknessMap&&(x.thicknessMap.value=_.thicknessMap,e(_.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=_.attenuationDistance,x.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(x.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(x.anisotropyMap.value=_.anisotropyMap,e(_.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=_.specularIntensity,x.specularColor.value.copy(_.specularColor),_.specularColorMap&&(x.specularColorMap.value=_.specularColorMap,e(_.specularColorMap,x.specularColorMapTransform)),_.specularIntensityMap&&(x.specularIntensityMap.value=_.specularIntensityMap,e(_.specularIntensityMap,x.specularIntensityMapTransform))}function m(x,_){_.matcap&&(x.matcap.value=_.matcap)}function y(x,_){let S=t.get(_).light;x.referencePosition.value.setFromMatrixPosition(S.matrixWorld),x.nearDistance.value=S.shadow.camera.near,x.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Rb(n,t,e,i){let s={},r={};function o(S,R){let w=R.program;i.uniformBlockBinding(S,w,s[S.id])}function a(S,R){let w=s[S.id];w===void 0&&(m(S),w=l(S),s[S.id]=w,S.addEventListener("dispose",x));let C=R.program;i.updateUBOMapping(S,C);let v=t.render.frame;r[S.id]!==v&&(c(S),r[S.id]=v)}function l(S){let R=n.createBuffer(),w=S.__size,C=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,R),n.bufferData(n.UNIFORM_BUFFER,w,C),n.bindBuffer(n.UNIFORM_BUFFER,null),R}function c(S){let R=s[S.id],w=S.uniforms,C=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,R);for(let v=0,f=w.length;v<f;v++){let g=w[v];if(Array.isArray(g))for(let M=0,b=g.length;M<b;M++)h(g[M],v,M,C);else h(g,v,0,C)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(S,R,w,C){if(d(S,R,w,C)===!0){let v=S.__offset,f=S.value;if(Array.isArray(f)){let g=0;for(let M=0;M<f.length;M++){let b=f[M],A=y(b,!0);u(b,S.__data,g),g+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else u(f,S.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,v,S.__data)}}function u(S,R,w){typeof S=="number"||typeof S=="boolean"?R[w]=S:S.isMatrix3?(R[w]=S.elements[0],R[w+1]=S.elements[1],R[w+2]=S.elements[2],R[w+3]=0,R[w+4]=S.elements[3],R[w+5]=S.elements[4],R[w+6]=S.elements[5],R[w+7]=0,R[w+8]=S.elements[6],R[w+9]=S.elements[7],R[w+10]=S.elements[8],R[w+11]=0):ArrayBuffer.isView(S)?R.set(S.subarray(0,R.length-w),w):S.toArray(R,w)}function d(S,R,w,C){let v=S.value,f=R+"_"+w;if(Array.isArray(v)){C[f]===void 0&&(C[f]=[]);let g=C[f],M=!1;for(let b=0;b<v.length;b++)p(v[b],g,b)===!0&&(M=!0);return M}return p(v,C,f)}function p(S,R,w){if(R[w]===void 0)return typeof S=="number"||typeof S=="boolean"?R[w]=S:ArrayBuffer.isView(S)?R[w]=S.slice():R[w]=S.clone(),!0;{let C=R[w];if(typeof S=="number"||typeof S=="boolean"){if(C!==S)return R[w]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(C.equals(S)===!1)return C.copy(S),!0}}return!1}function m(S){let R=S.uniforms,w=0,C=16;for(let f=0,g=R.length;f<g;f++){let M=Array.isArray(R[f])?R[f]:[R[f]];for(let b=0,A=M.length;b<A;b++){let I=M[b],P=Array.isArray(I.value)?I.value:[I.value],U=Array.isArray(R[f])||Array.isArray(I.value),D=w;for(let F=0,V=P.length;F<V;F++){let G=P[F],q=y(G,U),et=w%C,ct=et%q.boundary,At=et+ct;w+=ct,At!==0&&C-At<q.storage&&(w+=C-At),F===0&&(D=w),w+=q.storage}let H=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new H((w-D)/Float32Array.BYTES_PER_ELEMENT),I.__offset=D}}let v=w%C;return v>0&&(w+=C-v),S.__size=w,S.__cache={},this}function y(S,R){let w={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(w.boundary=4,w.storage=4):S.isVector2?(w.boundary=8,w.storage=8):S.isVector3||S.isColor?(w.boundary=16,w.storage=12):S.isVector4?(w.boundary=16,w.storage=16):S.isMatrix3?(w.boundary=16,w.storage=48):S.isMatrix4?(w.boundary=16,w.storage=64):S.isTexture?qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(w.boundary=16,w.storage=S.byteLength):qt("WebGLRenderer: Unsupported uniform value type.",S),R===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function x(S){let R=S.target;R.removeEventListener("dispose",x),n.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function _(){for(let S in s)n.deleteBuffer(s[S]);s={},r={}}return{bind:o,update:a,dispose:_}}var Pb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Hi=null;function Ib(){return Hi===null&&(Hi=new Or(Pb,16,16,Vi,Ti),Hi.name="DFG_LUT",Hi.minFilter=cn,Hi.magFilter=cn,Hi.wrapS=Ui,Hi.wrapT=Ui,Hi.generateMipmaps=!1,Hi.needsUpdate=!0),Hi}var $c=class{constructor(t={}){let{canvas:e=tm(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:p=ti}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let y=p,x=new Set([uc,hc,cc]),_=new Set([ti,wi,qr,sr,ac,lc]),S=new Uint32Array(4),R=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,v=null,f=[],g=[],M=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,A=!1,I=null,P=null,U=null,D=null;this._outputColorSpace=Jn;let H=0,F=0,V=null,G=-1,q=null,et=new ke,ct=new ke,At=null,Z=new _e(0),pt=0,Et=e.width,Ft=e.height,vt=1,kt=null,Ce=null,Vt=new ke(0,0,Et,Ft),oe=new ke(0,0,Et,Ft),ge=!1,tt=new rs,ft=new Ol,lt=!1,Rt=!1,_t=new Gt,Qt=new B,Ot=new ke,le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},fe=!1;function ve(){return V===null?vt:1}let z=i;function on(E,k){return e.getContext(E,k)}let ce,Re,ht,Ze,Ht,Jt,L,T,W,nt,Q,ut,mt,K,j,dt,Pt,O,J,it,at,yt,bt;try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ee,!1),e.addEventListener("webglcontextrestored",Ut,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),z===null){let k="webgl2";if(z=on(k,E),z===null)throw on(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Xt()}catch(E){throw e.removeEventListener("webglcontextlost",ee,!1),e.removeEventListener("webglcontextrestored",Ut,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),Wt("WebGLRenderer: "+E.message),E}function Xt(){ce=new V1(z),ce.init(),at=new wb(z,ce),Re=new I1(z,ce,t,at),ht=new Mb(z,ce),Re.reversedDepthBuffer&&d&&ht.buffers.depth.setReversed(!0),P=z.createFramebuffer(),U=z.createFramebuffer(),D=z.createFramebuffer(),Ze=new X1(z),Ht=new lb,Jt=new Sb(z,ce,ht,Ht,Re,at,Ze),L=new G1(b),T=new Wx(z),yt=new R1(z,T),W=new H1(z,T,Ze,yt),nt=new Y1(z,W,T,yt,Ze),O=new q1(z,Re,Jt),j=new L1(Ht),Q=new ab(b,L,ce,Re,yt,j),ut=new Cb(b,Ht),mt=new hb,K=new gb(ce),Pt=new C1(b,L,ht,nt,m,l),dt=new bb(b,nt,Re),bt=new Rb(z,Ze,Re,ht),J=new P1(z,ce,Ze),it=new W1(z,ce,Ze),Ze.programs=Q.programs,b.capabilities=Re,b.extensions=ce,b.properties=Ht,b.renderLists=mt,b.shadowMap=dt,b.state=ht,b.info=Ze}y!==ti&&(M=new Z1(y,e.width,e.height,a,s,r));let st=new ff(b,z);this.xr=st,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let E=ce.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=ce.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return vt},this.setPixelRatio=function(E){E===void 0||E===vt||(vt=E,this.setSize(Et,Ft,!1))},this.getSize=function(E){return E.set(Et,Ft)},this.setSize=function(E,k,$=!0){if(st.isPresenting){qt("WebGLRenderer: Can't change size while VR device is presenting.");return}Et=E,Ft=k,e.width=Math.floor(E*vt),e.height=Math.floor(k*vt),$===!0&&(e.style.width=E+"px",e.style.height=k+"px"),M!==null&&M.setSize(e.width,e.height),this.setViewport(0,0,E,k)},this.getDrawingBufferSize=function(E){return E.set(Et*vt,Ft*vt).floor()},this.setDrawingBufferSize=function(E,k,$){Et=E,Ft=k,vt=$,e.width=Math.floor(E*$),e.height=Math.floor(k*$),M!==null&&M.setSize(e.width,e.height),this.setViewport(0,0,E,k)},this.setEffects=function(E){if(y===ti){Wt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let k=0;k<E.length;k++)if(E[k].isOutputPass===!0){qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}M.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(et)},this.getViewport=function(E){return E.copy(Vt)},this.setViewport=function(E,k,$,X){E.isVector4?Vt.set(E.x,E.y,E.z,E.w):Vt.set(E,k,$,X),ht.viewport(et.copy(Vt).multiplyScalar(ve()).round())},this.getScissor=function(E){return E.copy(oe)},this.setScissor=function(E,k,$,X){E.isVector4?oe.set(E.x,E.y,E.z,E.w):oe.set(E,k,$,X),ht.scissor(ct.copy(oe).multiplyScalar(ve()).round())},this.getScissorTest=function(){return ge},this.setScissorTest=function(E){ht.setScissorTest(ge=E)},this.setOpaqueSort=function(E){kt=E},this.setTransparentSort=function(E){Ce=E},this.getClearColor=function(E){return E.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor(...arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha(...arguments)},this.clear=function(E=!0,k=!0,$=!0){let X=0;if(E){let Y=!1;if(V!==null){let gt=V.texture.format;Y=x.has(gt)}if(Y){let gt=V.texture.type,It=_.has(gt),xt=Pt.getClearColor(),wt=Pt.getClearAlpha(),zt=xt.r,$t=xt.g,de=xt.b;It?(S[0]=zt,S[1]=$t,S[2]=de,S[3]=wt,z.clearBufferuiv(z.COLOR,0,S)):(R[0]=zt,R[1]=$t,R[2]=de,R[3]=wt,z.clearBufferiv(z.COLOR,0,R))}else X|=z.COLOR_BUFFER_BIT}k&&(X|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(X|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&z.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),I=E},this.dispose=function(){e.removeEventListener("webglcontextlost",ee,!1),e.removeEventListener("webglcontextrestored",Ut,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),M!==null&&M.dispose(),Pt.dispose(),mt.dispose(),K.dispose(),Jt.dispose(),Ht.dispose(),L.dispose(),nt.dispose(),W.dispose(),yt.dispose(),bt.dispose(),Q.dispose(),st.dispose(),st.removeEventListener("sessionstart",Ud),st.removeEventListener("sessionend",Fd),Hs.stop()};function ee(E){E.preventDefault(),$u("WebGLRenderer: Context Lost."),A=!0}function Ut(){$u("WebGLRenderer: Context Restored."),A=!1;let E=Ze.autoReset,k=dt.enabled,$=dt.autoUpdate,X=dt.needsUpdate,Y=dt.type;Xt(),Ze.autoReset=E,dt.enabled=k,dt.autoUpdate=$,dt.needsUpdate=X,dt.type=Y}function Mt(E){Wt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ie(E){let k=E.target;k.removeEventListener("dispose",ie),an(k)}function an(E){xi(E),Ht.remove(E)}function xi(E){let k=Ht.get(E).programs;k!==void 0&&(k.forEach(function($){Q.releaseProgram($)}),(E.isShaderMaterial||E.isNodeMaterial)&&Q.releaseShaderCache(E))}this.renderBufferDirect=function(E,k,$,X,Y,gt){k===null&&(k=le);let It=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,xt=Cg(E,k,$,X,Y);ht.setMaterial(X,It);let wt=$.index,zt=1;if(X.wireframe===!0){if(wt=W.getWireframeAttribute($),wt===void 0)return;zt=2}let $t=$.drawRange,de=$.attributes.position,Nt=$t.start*zt,he=($t.start+$t.count)*zt;gt!==null&&(Nt=Math.max(Nt,gt.start*zt),he=Math.min(he,(gt.start+gt.count)*zt)),wt!==null?(Nt=Math.max(Nt,0),he=Math.min(he,wt.count)):de!=null&&(Nt=Math.max(Nt,0),he=Math.min(he,de.count));let Je=he-Nt;if(Je<0||Je===1/0)return;yt.setup(Y,X,xt,$,wt);let Ue,Pe=J;if(wt!==null&&(Ue=T.get(wt),Pe=it,Pe.setIndex(Ue)),Y.isMesh)X.wireframe===!0?(ht.setLineWidth(X.wireframeLinewidth*ve()),Pe.setMode(z.LINES)):Pe.setMode(z.TRIANGLES);else if(Y.isLine){let Tn=X.linewidth;Tn===void 0&&(Tn=1),ht.setLineWidth(Tn*ve()),Y.isLineSegments?Pe.setMode(z.LINES):Y.isLineLoop?Pe.setMode(z.LINE_LOOP):Pe.setMode(z.LINE_STRIP)}else Y.isPoints?Pe.setMode(z.POINTS):Y.isSprite&&Pe.setMode(z.TRIANGLES);if(Y.isBatchedMesh)if(ce.get("WEBGL_multi_draw"))Pe.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let Tn=Y._multiDrawStarts,Lt=Y._multiDrawCounts,Fn=Y._multiDrawCount,be=wt?T.get(wt).bytesPerElement:1,Ws=Ht.get(X).currentProgram.getUniforms();for(let An=0;An<Fn;An++)Ws.setValue(z,"_gl_DrawID",An),Pe.render(Tn[An]/be,Lt[An])}else if(Y.isInstancedMesh)Pe.renderInstances(Nt,Je,Y.count);else if($.isInstancedBufferGeometry){let Tn=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Lt=Math.min($.instanceCount,Tn);Pe.renderInstances(Nt,Je,Lt)}else Pe.render(Nt,Je)};function Nd(E,k,$,X){I!==null&&E.isNodeMaterial&&I.setObject(X,E),lt===!0&&j.setState(E,$,!1),E.transparent===!0&&E.side===Gn&&E.forceSinglePass===!1?(E.side=vn,E.needsUpdate=!0,_o(E,k,X),E.side=Cs,E.needsUpdate=!0,_o(E,k,X),E.side=Gn):_o(E,k,X)}this.compile=function(E,k,$=null){$===null&&($=E),I!==null&&I.renderStart(E,k,$),v=K.get($),v.init(k),g.push(v),$.traverseVisible(function(Y){Y.isLight&&Y.layers.test(k.layers)&&(v.pushLight(Y),Y.castShadow&&v.pushShadow(Y))}),E!==$&&E.traverseVisible(function(Y){Y.isLight&&Y.layers.test(k.layers)&&(v.pushLight(Y),Y.castShadow&&v.pushShadow(Y))}),v.setupLights(),I!==null&&I.updateLights(v.state.lightsArray),Rt=this.localClippingEnabled,lt=j.init(this.clippingPlanes,Rt),lt===!0&&j.setGlobalState(this.clippingPlanes,k),I!==null&&dt.render(v.state.shadowsArray,$,k);let X=new Set;return E.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let gt=Y.material;if(gt)if(Array.isArray(gt))for(let It=0;It<gt.length;It++){let xt=gt[It];Nd(xt,$,k,Y),X.add(xt)}else Nd(gt,$,k,Y),X.add(gt)}),v=g.pop(),I!==null&&I.renderEnd(),X},this.compileAsync=function(E,k,$=null){let X=this.compile(E,k,$);return new Promise(Y=>{function gt(){if(X.forEach(function(It){let wt=Ht.get(It).currentProgram;(wt===void 0||wt.isReady())&&X.delete(It)}),X.size===0){Y(E);return}setTimeout(gt,10)}ce.get("KHR_parallel_shader_compile")!==null?gt():setTimeout(gt,10)})};let Fh=null;function Ag(E){Fh&&Fh(E)}function Ud(){Hs.stop()}function Fd(){Hs.start()}let Hs=new Dm;Hs.setAnimationLoop(Ag),typeof self<"u"&&Hs.setContext(self),this.setAnimationLoop=function(E){Fh=E,st.setAnimationLoop(E),E===null?Hs.stop():Hs.start()},st.addEventListener("sessionstart",Ud),st.addEventListener("sessionend",Fd),this.render=function(E,k){if(k!==void 0&&k.isCamera!==!0){Wt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;I!==null&&I.renderStart(E,k);let $=st.enabled===!0&&st.isPresenting===!0,X=M!==null&&(V===null||$)&&M.begin(b,V);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(k),k=st.getCamera()),E.isScene===!0&&E.onBeforeRender(b,E,k,V),v=K.get(E,g.length),v.init(k),v.state.textureUnits=Jt.getTextureUnits(),g.push(v),_t.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?ft.setFromArrayCamera(k):tt.setFromProjectionMatrix(_t,oi,k.reversedDepth),Rt=this.localClippingEnabled,lt=j.init(this.clippingPlanes,Rt),C=mt.get(E,f.length),C.init(),f.push(C),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){let It=b.xr.getDepthSensingMesh();It!==null&&Oh(It,k,-1/0,b.sortObjects)}Oh(E,k,0,b.sortObjects),C.finish(),I!==null&&I.updateLights(v.state.lightsArray),b.sortObjects===!0&&C.sort(kt,Ce),fe=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,fe&&Pt.addToRenderList(C,E),this.info.autoReset===!0&&this.info.reset(),lt===!0&&j.beginShadows();let Y=v.state.shadowsArray;if(dt.render(Y,E,k),lt===!0&&j.endShadows(),(X&&M.hasRenderPass())===!1){let It=C.opaque,xt=C.transmissive;if(v.setupLights(),k.isArrayCamera){let wt=k.cameras;if(xt.length>0)for(let zt=0,$t=wt.length;zt<$t;zt++){let de=wt[zt];Bd(It,xt,E,de)}fe&&Pt.render(E);for(let zt=0,$t=wt.length;zt<$t;zt++){let de=wt[zt];Od(C,E,de,de.viewport)}}else xt.length>0&&Bd(It,xt,E,k),fe&&Pt.render(E),Od(C,E,k)}V!==null&&F===0&&(Jt.updateMultisampleRenderTarget(V),Jt.updateRenderTargetMipmap(V)),X&&M.end(b),E.isScene===!0&&E.onAfterRender(b,E,k),yt.resetDefaultState(),G=-1,q=null,g.pop(),g.length>0?(v=g[g.length-1],Jt.setTextureUnits(v.state.textureUnits),lt===!0&&j.setGlobalState(b.clippingPlanes,v.state.camera)):v=null,f.pop(),f.length>0?C=f[f.length-1]:C=null,I!==null&&I.renderEnd()};function Oh(E,k,$,X){if(E.visible===!1)return;if(E.layers.test(k.layers)){if(E.isGroup)$=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(k);else if(E.isLight)v.pushLight(E),E.castShadow&&v.pushShadow(E);else if(E.isSprite){let It=k.isArrayCamera?ft:tt;if(!E.frustumCulled||E.intersectsFrustum(It)){X&&Ot.setFromMatrixPosition(E.matrixWorld).applyMatrix4(_t);let xt=nt.update(E),wt=E.material;wt.visible&&C.push(E,xt,wt,$,Ot.z,null,k)}}else if(E.isMesh||E.isLine||E.isPoints){let It=k.isArrayCamera?ft:tt;if(!E.frustumCulled||E.intersectsFrustum(It)){let xt=nt.update(E),wt=E.material;if(X&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ot.copy(E.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),Ot.copy(xt.boundingSphere.center)),Ot.applyMatrix4(E.matrixWorld).applyMatrix4(_t)),Array.isArray(wt)){let zt=xt.groups;for(let $t=0,de=zt.length;$t<de;$t++){let Nt=zt[$t],he=wt[Nt.materialIndex];he&&he.visible&&C.push(E,xt,he,$,Ot.z,Nt,k)}}else wt.visible&&C.push(E,xt,wt,$,Ot.z,null,k)}}}let gt=E.children;for(let It=0,xt=gt.length;It<xt;It++)Oh(gt[It],k,$,X)}function Od(E,k,$,X){let{opaque:Y,transmissive:gt,transparent:It}=E;v.setupLightsView($),lt===!0&&j.setGlobalState(b.clippingPlanes,$),X&&ht.viewport(et.copy(X)),Y.length>0&&Wa(Y,k,$),gt.length>0&&Wa(gt,k,$),It.length>0&&Wa(It,k,$),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function Bd(E,k,$,X){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[X.id]===void 0){let Nt=ce.has("EXT_color_buffer_half_float")||ce.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[X.id]=new In(1,1,{generateMipmaps:!0,type:Nt?Ti:ti,minFilter:ls,samples:Math.max(4,Re.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pe.workingColorSpace})}let gt=v.state.transmissionRenderTarget[X.id],It=X.viewport||et;gt.setSize(It.z*b.transmissionResolutionScale,It.w*b.transmissionResolutionScale);let xt=b.getRenderTarget(),wt=b.getActiveCubeFace(),zt=b.getActiveMipmapLevel();b.setRenderTarget(gt),b.getClearColor(Z),pt=b.getClearAlpha(),pt<1&&b.setClearColor(16777215,.5),b.clear(),fe&&Pt.render($);let $t=b.toneMapping;b.toneMapping=zi;let de=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),v.setupLightsView(X),lt===!0&&j.setGlobalState(b.clippingPlanes,X),Wa(E,$,X),Jt.updateMultisampleRenderTarget(gt),Jt.updateRenderTargetMipmap(gt),ce.has("WEBGL_multisampled_render_to_texture")===!1){let Nt=!1;for(let he=0,Je=k.length;he<Je;he++){let Ue=k[he],{object:Pe,geometry:Tn,material:Lt,group:Fn}=Ue;if(Lt.side===Gn&&Pe.layers.test(X.layers)){let be=Lt.side;Lt.side=vn,Lt.needsUpdate=!0,kd(Pe,$,X,Tn,Lt,Fn),Lt.side=be,Lt.needsUpdate=!0,Nt=!0}}Nt===!0&&(Jt.updateMultisampleRenderTarget(gt),Jt.updateRenderTargetMipmap(gt))}b.setRenderTarget(xt,wt,zt),b.setClearColor(Z,pt),de!==void 0&&(X.viewport=de),b.toneMapping=$t}function Wa(E,k,$){let X=k.isScene===!0?k.overrideMaterial:null;for(let Y=0,gt=E.length;Y<gt;Y++){let It=E[Y],{object:xt,geometry:wt,group:zt}=It,$t=It.material;$t.allowOverride===!0&&X!==null&&($t=X),xt.layers.test($.layers)&&kd(xt,k,$,wt,$t,zt)}}function kd(E,k,$,X,Y,gt){I!==null&&Y.isNodeMaterial&&I.setObject(E,Y),E.onBeforeRender(b,k,$,X,Y,gt),E.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),Y.onBeforeRender(b,k,$,X,E,gt),Y.transparent===!0&&Y.side===Gn&&Y.forceSinglePass===!1?(Y.side=vn,Y.needsUpdate=!0,b.renderBufferDirect($,k,X,Y,E,gt),Y.side=Cs,Y.needsUpdate=!0,b.renderBufferDirect($,k,X,Y,E,gt),Y.side=Gn):b.renderBufferDirect($,k,X,Y,E,gt),E.onAfterRender(b,k,$,X,Y,gt)}function zd(E){let k=0;for(let $ of E)$.texture!==null&&k++;return k}function _o(E,k,$){k.isScene!==!0&&(k=le);let X=Ht.get(E),Y=v.state.lights,gt=v.state.shadowsArray,It=Y.state.version,xt=Q.getParameters(E,Y.state,gt,k,$,v.state.lightProbeGridArray),wt=Q.getProgramCacheKey(xt),zt=X.programs;X.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?k.environment:null,X.fog=k.fog;let $t=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;X.envMap=L.get(E.envMap||X.environment,$t),X.envMapRotation=X.environment!==null&&E.envMap===null?k.environmentRotation:E.envMapRotation,zt===void 0&&(E.addEventListener("dispose",ie),zt=new Map,X.programs=zt,X.programVariants=new Map);let de=zt.get(wt);if(de!==void 0){if(X.currentProgram===de&&X.lightsStateVersion===It)return Vd(E,xt),de}else xt.uniforms=Q.getUniforms(E),I!==null&&E.isNodeMaterial&&I.build(E,$,xt),E.onBeforeCompile(xt,b),de=Q.acquireProgram(xt,wt),zt.set(wt,de),X.uniforms=xt.uniforms;let Nt=X.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Nt.clippingPlanes=j.uniform),Vd(E,xt),X.needsLights=Pg(E),X.lightsStateVersion=It,X.needsLights&&(Nt.ambientLightColor.value=Y.state.ambient,Nt.sunLights.value=Y.state.sun,Nt.sunLightShadows.value=Y.state.sunShadow,Nt.directionalLights.value=Y.state.directional,Nt.directionalLightShadows.value=Y.state.directionalShadow,Nt.spotLights.value=Y.state.spot,Nt.spotLightShadows.value=Y.state.spotShadow,Nt.rectAreaLights.value=Y.state.rectArea,Nt.ltc_1.value=Y.state.rectAreaLTC1,Nt.ltc_2.value=Y.state.rectAreaLTC2,Nt.pointLights.value=Y.state.point,Nt.pointLightShadows.value=Y.state.pointShadow,Nt.hemisphereLights.value=Y.state.hemi,Nt.sunShadowMatrix.value=Y.state.sunShadowMatrix,Nt.sunShadowCascade.value=Y.state.sunShadowCascade,Nt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Nt.spotLightMatrix.value=Y.state.spotLightMatrix,Nt.spotLightMap.value=Y.state.spotLightMap,Nt.pointShadowMatrix.value=Y.state.pointShadowMatrix),X.numLightProbeGrids=zd(v.state.lightProbeGridArray),X.currentProgram=de,X.uniformsList=null,de}function Eg(E,k,$,X,Y){let gt=Ht.get(E),It=gt.currentProgram.id+","+X+","+Y,xt=gt.programVariants.get(It);return xt===void 0?(xt=_o(E,k,$),gt.programVariants.set(It,xt)):(gt.currentProgram=xt,gt.uniformsList=null,gt.outputColorSpace=X,gt.toneMapping=Y),xt}function Gd(E){if(E.uniformsList===null){let k=E.currentProgram.getUniforms();E.uniformsList=$r.seqWithValue(k.seq,E.uniforms)}return E.uniformsList}function Vd(E,k){let $=Ht.get(E);$.outputColorSpace=k.outputColorSpace,$.batching=k.batching,$.batchingColor=k.batchingColor,$.instancing=k.instancing,$.instancingColor=k.instancingColor,$.instancingMorph=k.instancingMorph,$.skinning=k.skinning,$.morphTargets=k.morphTargets,$.morphNormals=k.morphNormals,$.morphColors=k.morphColors,$.morphTargetsCount=k.morphTargetsCount,$.numClippingPlanes=k.numClippingPlanes,$.numIntersection=k.numClipIntersection,$.vertexAlphas=k.vertexAlphas,$.vertexTangents=k.vertexTangents,$.toneMapping=k.toneMapping}function Cg(E,k,$,X,Y){k.isScene!==!0&&(k=le),Jt.resetTextureUnits();let gt=k.fog,It=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?k.environment:null,xt=V===null?b.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:pe.workingColorSpace,wt=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,zt=L.get(X.envMap||It,wt),$t=X.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,de=!!$.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Nt=!!$.morphAttributes.position,he=!!$.morphAttributes.normal,Je=!!$.morphAttributes.color,Ue=zi;X.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Ue=b.toneMapping);let Pe=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Tn=Pe!==void 0?Pe.length:0,Lt=Ht.get(X),Fn=v.state.lights;if(lt===!0&&(Rt===!0||E!==q)){let Oe=E===q&&X.id===G;j.setState(X,E,Oe)}let be=!1,Ws=!1;X.version===Lt.__version?Lt.needsLights&&Lt.lightsStateVersion!==Fn.state.version||Y.isBatchedMesh&&Lt.batching===!1||!Y.isBatchedMesh&&Lt.batching===!0||Y.isBatchedMesh&&Lt.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Lt.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Lt.instancing===!1||!Y.isInstancedMesh&&Lt.instancing===!0||Y.isSkinnedMesh&&Lt.skinning===!1||!Y.isSkinnedMesh&&Lt.skinning===!0||Y.isInstancedMesh&&Lt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Lt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Lt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Lt.instancingMorph===!1&&Y.morphTexture!==null||Lt.envMap!==zt||X.fog===!0&&Lt.fog!==gt||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==j.numPlanes||Lt.numIntersection!==j.numIntersection)||Lt.vertexAlphas!==$t||Lt.vertexTangents!==de||Lt.morphTargets!==Nt||Lt.morphNormals!==he||Lt.morphColors!==Je||Lt.morphTargetsCount!==Tn||Lt.numLightProbeGrids!==zd(v.state.lightProbeGridArray)?be=!0:(Lt.outputColorSpace!==xt||Lt.toneMapping!==Ue)&&(Ws=!0):(be=!0,Lt.__version=X.version);let An=Lt.currentProgram;(be===!0||Ws===!0)&&(An=Ws===!0?Eg(X,k,Y,xt,Ue):_o(X,k,Y),I&&X.isNodeMaterial&&I.onUpdateProgram(X,An,Lt));let Xa=!1,vs=!1,Xs=!1,xe=An.getUniforms(),dn=Lt.uniforms;if(ht.useProgram(An.program)&&(Xa=!0,vs=!0,Xs=!0),X.id!==G&&(G=X.id,vs=!0),Xa||q!==E){ht.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),xe.setValue(z,"projectionMatrix",E.projectionMatrix),xe.setValue(z,"viewMatrix",E.matrixWorldInverse);let hn=xe.map.cameraPosition;hn!==void 0&&hn.setValue(z,Qt.setFromMatrixPosition(E.matrixWorld)),Re.logarithmicDepthBuffer&&xe.setValue(z,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&xe.setValue(z,"isOrthographic",E.isOrthographicCamera===!0),q!==E&&(q=E,vs=!0,Xs=!0)}if(Lt.needsLights&&(Fn.state.sunShadowMap.length>0&&xe.setValue(z,"sunShadowMap",Fn.state.sunShadowMap,Jt),Fn.state.directionalShadowMap.length>0&&xe.setValue(z,"directionalShadowMap",Fn.state.directionalShadowMap,Jt),Fn.state.spotShadowMap.length>0&&xe.setValue(z,"spotShadowMap",Fn.state.spotShadowMap,Jt),Fn.state.pointShadowMap.length>0&&xe.setValue(z,"pointShadowMap",Fn.state.pointShadowMap,Jt)),Y.isSkinnedMesh){xe.setOptional(z,Y,"bindMatrix"),xe.setOptional(z,Y,"bindMatrixInverse");let Oe=Y.skeleton;Oe&&(Oe.boneTexture===null&&Oe.computeBoneTexture(),xe.setValue(z,"boneTexture",Oe.boneTexture,Jt))}Y.isBatchedMesh&&(xe.setOptional(z,Y,"batchingTexture"),xe.setValue(z,"batchingTexture",Y._matricesTexture,Jt),xe.setOptional(z,Y,"batchingIdTexture"),xe.setValue(z,"batchingIdTexture",Y._indirectTexture,Jt),xe.setOptional(z,Y,"batchingColorTexture"),Y._colorsTexture!==null&&xe.setValue(z,"batchingColorTexture",Y._colorsTexture,Jt));let _i=$.morphAttributes;if((_i.position!==void 0||_i.normal!==void 0||_i.color!==void 0)&&O.update(Y,$,An),(vs||Lt.receiveShadow!==Y.receiveShadow)&&(Lt.receiveShadow=Y.receiveShadow,xe.setValue(z,"receiveShadow",Y.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&k.environment!==null&&(dn.envMapIntensity.value=k.environmentIntensity),dn.dfgLUT!==void 0&&(dn.dfgLUT.value=Ib()),vs){if(xe.setValue(z,"toneMappingExposure",b.toneMappingExposure),Lt.needsLights&&Rg(dn,Xs),gt&&X.fog===!0&&ut.refreshFogUniforms(dn,gt),ut.refreshMaterialUniforms(dn,X,vt,Ft,v.state.transmissionRenderTarget[E.id]),Lt.needsLights&&Lt.numLightProbeGrids>0){let Oe=w,hn=0;for(let Li of v.state.lightProbeGridArray)Li.texture!==null&&(Oe.textures[hn]=Li.texture,Oe.min[hn]=Li.boundingBox.min,Oe.max[hn]=Li.boundingBox.max,Oe.resolution[hn]=Li.resolution,Oe.intensity[hn]=Li.intensity,hn++);for(let Li in Oe)Oe[Li].length=hn;dn.probesSH.value=Oe.textures,dn.probesMin.value=Oe.min,dn.probesMax.value=Oe.max,dn.probesResolution.value=Oe.resolution,dn.probesIntensity.value=Oe.intensity}$r.upload(z,Gd(Lt),dn,Jt)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&($r.upload(z,Gd(Lt),dn,Jt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&xe.setValue(z,"center",Y.center),xe.setValue(z,"modelViewMatrix",Y.modelViewMatrix),xe.setValue(z,"normalMatrix",Y.normalMatrix),xe.setValue(z,"modelMatrix",Y.matrixWorld),X.uniformsGroups!==void 0){let Oe=X.uniformsGroups;for(let hn=0,Li=Oe.length;hn<Li;hn++){let Wd=Oe[hn];bt.update(Wd,An),bt.bind(Wd,An)}}return An}function Rg(E,k){E.ambientLightColor.needsUpdate=k,E.sunLights.needsUpdate=k,E.sunLightShadows.needsUpdate=k,E.directionalLights.needsUpdate=k,E.directionalLightShadows.needsUpdate=k,E.pointLights.needsUpdate=k,E.pointLightShadows.needsUpdate=k,E.spotLights.needsUpdate=k,E.spotLightShadows.needsUpdate=k,E.rectAreaLights.needsUpdate=k,E.hemisphereLights.needsUpdate=k}function Pg(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(E,k,$){let X=Ht.get(E);X.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Ht.get(E.texture).__webglTexture=k,Ht.get(E.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:$,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,k){let $=Ht.get(E);$.__webglFramebuffer=k,$.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(E,k=0,$=0){V=E,H=k,F=$;let X=null,Y=!1,gt=!1;if(E){let xt=Ht.get(E);if(xt.__useDefaultFramebuffer!==void 0){ht.bindFramebuffer(z.FRAMEBUFFER,xt.__webglFramebuffer),et.copy(E.viewport),ct.copy(E.scissor),At=E.scissorTest,ht.viewport(et),ht.scissor(ct),ht.setScissorTest(At),G=-1;return}else if(xt.__webglFramebuffer===void 0)Jt.setupRenderTarget(E);else if(xt.__hasExternalTextures)Jt.rebindTextures(E,Ht.get(E.texture).__webglTexture,Ht.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let $t=E.depthTexture;if(xt.__boundDepthTexture!==$t){if($t!==null&&Ht.has($t)&&(E.width!==$t.image.width||E.height!==$t.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Jt.setupDepthRenderbuffer(E)}}let wt=E.texture;(wt.isData3DTexture||wt.isDataArrayTexture||wt.isCompressedArrayTexture)&&(gt=!0);let zt=Ht.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(zt[k])?X=zt[k][$]:X=zt[k],Y=!0):E.samples>0&&Jt.useMultisampledRTT(E)===!1?X=Ht.get(E).__webglMultisampledFramebuffer:Array.isArray(zt)?X=zt[$]:X=zt,et.copy(E.viewport),ct.copy(E.scissor),At=E.scissorTest}else et.copy(Vt).multiplyScalar(vt).round(),ct.copy(oe).multiplyScalar(vt).round(),At=ge;if($!==0&&(X=P),ht.bindFramebuffer(z.FRAMEBUFFER,X)&&ht.drawBuffers(E,X),ht.viewport(et),ht.scissor(ct),ht.setScissorTest(At),Y){let xt=Ht.get(E.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+k,xt.__webglTexture,$)}else if(gt){let xt=k;for(let wt=0;wt<E.textures.length;wt++){let zt=Ht.get(E.textures[wt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+wt,zt.__webglTexture,$,xt)}}else if(E!==null&&$!==0){let xt=Ht.get(E.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,xt.__webglTexture,$)}G=-1};function Hd(E){let k=Ht.get(E);return(k.__readFormat!==E.format||k.__readType!==E.type)&&(k.__readFormat=E.format,k.__readType=E.type,k.__formatReadable=Re.textureFormatReadable(E.format),k.__typeReadable=Re.textureTypeReadable(E.type)),k}this.readRenderTargetPixels=function(E,k,$,X,Y,gt,It,xt=0){if(!(E&&E.isWebGLRenderTarget)){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=Ht.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&It!==void 0&&(wt=wt[It]),Array.isArray(wt)&&(wt=wt[0]),wt){let zt=ht.getBoundFramebuffer(z.READ_FRAMEBUFFER);ht.bindFramebuffer(z.READ_FRAMEBUFFER,wt);try{let $t=E.textures[xt],de=$t.format,Nt=$t.type;E.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+xt);let he=Hd($t);if(he.__formatReadable===!1){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(he.__typeReadable===!1){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=E.width-X&&$>=0&&$<=E.height-Y&&z.readPixels(k,$,X,Y,at.convert(de),at.convert(Nt),gt)}finally{ht.bindFramebuffer(z.READ_FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(E,k,$,X,Y,gt,It,xt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=Ht.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&It!==void 0&&(wt=wt[It]),Array.isArray(wt)&&(wt=wt[0]),wt)if(k>=0&&k<=E.width-X&&$>=0&&$<=E.height-Y){let zt=ht.getBoundFramebuffer(z.READ_FRAMEBUFFER);ht.bindFramebuffer(z.READ_FRAMEBUFFER,wt);let $t=E.textures[xt],de=$t.format,Nt=$t.type;E.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+xt);let he=Hd($t);if(he.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(he.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Je=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Je),z.bufferData(z.PIXEL_PACK_BUFFER,gt.byteLength,z.STREAM_READ),z.readPixels(k,$,X,Y,at.convert(de),at.convert(Nt),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),ht.bindFramebuffer(z.READ_FRAMEBUFFER,zt);let Ue=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await nm(z,Ue,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Je),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,gt),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(Je),z.deleteSync(Ue),gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,k=null,$=0){let X=Math.pow(2,-$),Y=Math.floor(E.image.width*X),gt=Math.floor(E.image.height*X),It=k!==null?k.x:0,xt=k!==null?k.y:0;Jt.setTexture2D(E,0),ht.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,$,0,0,It,xt,Y,gt),ht.unbindTexture()},this.copyTextureToTexture=function(E,k,$=null,X=null,Y=0,gt=0){let It,xt,wt,zt,$t,de,Nt,he,Je,Ue=E.isCompressedTexture?E.mipmaps[gt]:E.image;if($!==null)It=$.max.x-$.min.x,xt=$.max.y-$.min.y,wt=$.isBox3?$.max.z-$.min.z:1,zt=$.min.x,$t=$.min.y,de=$.isBox3?$.min.z:0;else{let xe=Math.pow(2,-Y);It=Math.floor(E.width*xe),xt=Math.floor(E.height*xe),E.isDataArrayTexture?wt=Ue.depth:E.isData3DTexture?wt=Math.floor(Ue.depth*xe):wt=1,zt=0,$t=0,de=0}X!==null?(Nt=X.x,he=X.y,Je=X.z):(Nt=0,he=0,Je=0);let Pe=at.convert(k.format),Tn=at.convert(k.type),Lt;k.isData3DTexture?(Jt.setTexture3D(k,0),Lt=z.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Jt.setTexture2DArray(k,0),Lt=z.TEXTURE_2D_ARRAY):(Jt.setTexture2D(k,0),Lt=z.TEXTURE_2D),ht.activeTexture(z.TEXTURE0),ht.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,k.flipY),ht.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),ht.pixelStorei(z.UNPACK_ALIGNMENT,k.unpackAlignment);let Fn=ht.getParameter(z.UNPACK_ROW_LENGTH),be=ht.getParameter(z.UNPACK_IMAGE_HEIGHT),Ws=ht.getParameter(z.UNPACK_SKIP_PIXELS),An=ht.getParameter(z.UNPACK_SKIP_ROWS),Xa=ht.getParameter(z.UNPACK_SKIP_IMAGES);ht.pixelStorei(z.UNPACK_ROW_LENGTH,Ue.width),ht.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ue.height),ht.pixelStorei(z.UNPACK_SKIP_PIXELS,zt),ht.pixelStorei(z.UNPACK_SKIP_ROWS,$t),ht.pixelStorei(z.UNPACK_SKIP_IMAGES,de);let vs=E.isDataArrayTexture||E.isData3DTexture,Xs=k.isDataArrayTexture||k.isData3DTexture;if(E.isDepthTexture){let xe=Ht.get(E),dn=Ht.get(k),_i=Ht.get(xe.__renderTarget),Oe=Ht.get(dn.__renderTarget);ht.bindFramebuffer(z.READ_FRAMEBUFFER,_i.__webglFramebuffer),ht.bindFramebuffer(z.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let hn=0;hn<wt;hn++)vs&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ht.get(E).__webglTexture,Y,de+hn),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ht.get(k).__webglTexture,gt,Je+hn)),z.blitFramebuffer(zt,$t,zt+It,$t+xt,Nt,he,Nt+It,he+xt,z.DEPTH_BUFFER_BIT,z.NEAREST);ht.bindFramebuffer(z.READ_FRAMEBUFFER,null),ht.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(Y!==0||E.isRenderTargetTexture||Ht.has(E)){let xe=Ht.get(E),dn=Ht.get(k);ht.bindFramebuffer(z.READ_FRAMEBUFFER,U),ht.bindFramebuffer(z.DRAW_FRAMEBUFFER,D);for(let _i=0;_i<wt;_i++)vs?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,xe.__webglTexture,Y,de+_i):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,xe.__webglTexture,Y),Xs?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,dn.__webglTexture,gt,Je+_i):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,dn.__webglTexture,gt),Y!==0?z.blitFramebuffer(zt,$t,zt+It,$t+xt,Nt,he,Nt+It,he+xt,z.COLOR_BUFFER_BIT,z.NEAREST):Xs?z.copyTexSubImage3D(Lt,gt,Nt,he,Je+_i,zt,$t,It,xt):z.copyTexSubImage2D(Lt,gt,Nt,he,zt,$t,It,xt);ht.bindFramebuffer(z.READ_FRAMEBUFFER,null),ht.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Xs?E.isDataTexture||E.isData3DTexture?z.texSubImage3D(Lt,gt,Nt,he,Je,It,xt,wt,Pe,Tn,Ue.data):k.isCompressedArrayTexture?z.compressedTexSubImage3D(Lt,gt,Nt,he,Je,Ue.width,Ue.height,wt,Pe,Ue.data):z.texSubImage3D(Lt,gt,Nt,he,Je,It,xt,wt,Pe,Tn,Ue):E.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,gt,Nt,he,It,xt,Pe,Tn,Ue.data):E.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,gt,Nt,he,Ue.width,Ue.height,Pe,Ue.data):z.texSubImage2D(z.TEXTURE_2D,gt,Nt,he,It,xt,Pe,Tn,Ue);ht.pixelStorei(z.UNPACK_ROW_LENGTH,Fn),ht.pixelStorei(z.UNPACK_IMAGE_HEIGHT,be),ht.pixelStorei(z.UNPACK_SKIP_PIXELS,Ws),ht.pixelStorei(z.UNPACK_SKIP_ROWS,An),ht.pixelStorei(z.UNPACK_SKIP_IMAGES,Xa),gt===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&z.generateMipmap(Lt),ht.unbindTexture()},this.initRenderTarget=function(E){Ht.get(E).__webglFramebuffer===void 0&&Jt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Jt.setTextureCube(E,0):E.isData3DTexture?Jt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Jt.setTexture2DArray(E,0):Jt.setTexture2D(E,0),ht.unbindTexture()},this.resetState=function(){H=0,F=0,V=null,ht.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=pe._getUnpackColorSpace()}};var Wm=[[52.37667,4.89757,"Haringpakkerssteeg","","\u201CHerring Packers\u2019 Alley\u201D, about 3.5 m wide. The walls here are real photographs, taken by the city\u2019s survey car in January 2019."],[52.3789,4.9003,"Amsterdam Centraal","1889","Pierre Cuypers\u2019 neo-Renaissance station, built on artificial islands and thousands of timber piles."],[52.3764,4.901,"Basilica of St Nicholas","1887","The main Catholic church of the old centre, dedicated to the patron saint of sailors and of Amsterdam."],[52.3761,4.9028,"Schreierstoren","c. 1487","A surviving tower of the medieval city wall. Henry Hudson sailed from here in 1609."],[52.3743,4.8982,"Oude Kerk","1306","Amsterdam\u2019s oldest building. Rembrandt\u2019s wife Saskia is buried inside."],[52.3727,4.9004,"De Waag","1488","Once a city gate, later a weigh house. Rembrandt\u2019s Anatomy Lesson of Dr Tulp was commissioned by the surgeons\u2019 guild that met here."],[52.3732,4.8914,"Royal Palace","1655","Jacob van Campen\u2019s town hall for the richest city in Europe. It stands on 13,659 wooden piles."],[52.374,4.8916,"Nieuwe Kerk","15th century","The \u201Cnew\u201D church, only about 600 years old. Dutch monarchs are inaugurated here."],[52.3728,4.8937,"National Monument","1956","A 22 m pillar by J.J.P. Oud, the focus of Remembrance Day on 4 May."],[52.3751,4.8964,"Beurs van Berlage","1903","H.P. Berlage\u2019s plain brick stock exchange, a starting point for modern Dutch architecture."],[52.3745,4.884,"Westerkerk","1631","Hendrick de Keyser\u2019s church has the tallest church tower in Amsterdam, about 87 m. Rembrandt was buried here in 1669."],[52.3752,4.884,"Anne Frank House","1635","Anne Frank and seven others hid in the back annexe from 1942 until 1944. It has been a museum since 1960."],[52.3795,4.8862,"Noorderkerk","1623","Built for the Jordaan\u2019s working families on a Greek-cross plan, so everyone sat close to the pulpit."],[52.378,4.8936,"Ronde Lutherse Kerk","1671","A round Lutheran church with a copper dome, now used as a concert and event space."],[52.3735,4.89,"Magna Plaza","1899","The former main post office, so ornate that locals mocked its style as \u201Cpost-office Gothic\u201D."],[52.3694,4.89,"Begijnhof","14th century","A hidden courtyard of almshouses. One of the city\u2019s two surviving wooden-fronted houses is here."],[52.3669,4.8932,"Munttoren","1620","The remains of a medieval gate, topped with a spire by Hendrick de Keyser. Coins were minted here in the 1670s."],[52.3668,4.8914,"Bloemenmarkt","1862","The flower market on the Singel, on what were originally flower sellers\u2019 barges."],[52.3663,4.8947,"Tuschinski Theatre","1921","A wildly decorated Art Deco cinema created by Abraham Tuschinski."],[52.366,4.8966,"Rembrandtplein","","Formerly the butter market. The Rembrandt statue is the oldest standing statue in the city."],[52.3694,4.9012,"Rembrandt House","1606","Rembrandt lived and worked here from 1639 until his bankruptcy forced him out in 1658."],[52.37,4.9004,"Zuiderkerk","1611","The first church in Amsterdam built specifically for Protestant worship."],[52.3721,4.9049,"Montelbaanstoren","1516","A defensive tower on the Oudeschans that Rembrandt sketched. Its decorative top was added in 1606."],[52.3675,4.9013,"Stopera","1986","City hall and opera house in one building, fiercely protested when it was planned."],[52.3672,4.9055,"Portuguese Synagogue","1675","Still lit by candles in its huge brass chandeliers. It has no electric lighting in the main hall."],[52.3653,4.9024,"Amstelhof","1683","Built as a home for elderly women, and a museum since 2009."],[52.3636,4.9024,"Magere Brug","1934","The \u201CSkinny Bridge\u201D, a wooden drawbridge. There has been a bridge on this spot since the 17th century."],[52.3624,4.904,"Royal Theatre Carr\xE9","1887","Built as a permanent home for Oscar Carr\xE9\u2019s circus."],[52.36,4.8852,"Rijksmuseum","1885","The national museum, also by Pierre Cuypers. Home of The Night Watch."],[52.3584,4.8811,"Van Gogh Museum","1973","The world\u2019s largest Van Gogh collection, in a building designed by Gerrit Rietveld."],[52.358,4.8798,"Stedelijk Museum","1895","Modern art and design. The white 2012 extension is nicknamed \u201Cthe bathtub\u201D."],[52.3563,4.8791,"Concertgebouw","1888","Its Main Hall is famed for having some of the finest acoustics in the world."],[52.358,4.8686,"Vondelpark","1865","The city\u2019s best-known park, named after the poet Joost van den Vondel."],[52.3642,4.8823,"Leidseplein theatre","1894","The city theatre, now ITA, on the square where the road from Leiden arrived."],[52.3622,4.8839,"Paradiso","1968","A former church turned legendary music venue."],[52.3738,4.9123,"NEMO Science Museum","1997","Renzo Piano\u2019s green ship\u2019s bow rises above the road tunnel under the IJ. The roof is a public square."],[52.3717,4.9149,"National Maritime Museum","1656","The former naval storehouse of the Admiralty of Amsterdam."],[52.3754,4.9042,"Scheepvaarthuis","1916","Built for shipping companies, and the first great building of the Amsterdam School. Now a hotel."],[52.3843,4.9012,"EYE Filmmuseum","2012","The angular white film museum across the IJ, by Delugan Meissl."],[52.3838,4.902,"A\u2019DAM Toren","1971","Shell\u2019s former office tower. Today it has a swing over the edge of the roof."],[52.3781,4.9133,"Muziekgebouw","2005","A glass concert hall for contemporary music on the edge of the IJ."],[52.366,4.9165,"Artis","1838","The oldest zoo in the Netherlands."],[52.3667,4.9264,"De Gooyer windmill","1725","One of the tallest wooden windmills in the country. There is a brewery next door."],[52.3847,4.8829,"Haarlemmerpoort","1840","A neoclassical city gate, built for the entry of King Willem II."]];var Xm=`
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
`,qm="vec4 pk(float d){vec4 e=vec4(1.,255.,65025.,16581375.)*d;e=fract(e);e-=e.yzww*vec4(1./255.,1./255.,1./255.,0.);return e;}",Ym=`
attribute vec4 aP;attribute vec4 aU;attribute vec4 aM;varying vec3 vW;varying vec4 vU;varying vec3 vK;varying vec2 vH;
void main(){vH=aM.zw;vec4 w=modelMatrix*vec4(aP.xyz*.01,1.);vW=w.xyz;vU=aU*.01;vU.z-=5.;vK=vec3(aP.w,aM.xy);gl_Position=projectionMatrix*viewMatrix*w;}`,$m=`
varying vec3 vW;varying vec4 vU;varying vec3 vK;varying vec2 vH;
float box(vec2 p,vec2 a,vec2 b,vec2 w){vec2 s=smoothstep(a-w,a+w,p)-smoothstep(b-w,b+w,p);return s.x*s.y;}
vec3 brickc(float s,float era){float r=h1(vec2(s,3.7)),k=h1(vec2(s,9.1));vec3 c;
 if(era>1965.){c=r<.35?vec3(.42,.27,.2):r<.6?vec3(.55,.5,.44):r<.8?vec3(.33,.31,.3):vec3(.56,.42,.3);}
 else if(era>1880.){c=r<.5?vec3(.36,.19,.14):r<.8?vec3(.43,.25,.17):vec3(.5,.36,.24);}
 else{c=r<.34?vec3(.28,.17,.135):r<.58?vec3(.19,.155,.145):r<.74?vec3(.36,.2,.15):r<.86?vec3(.62,.58,.5):vec3(.42,.31,.24);}
 if(era<1915.)c*=vec3(.90,.80,.78);return c*(.82+.36*k);}
void main(){clipit(vW);
 if(vH.y>.5&&vU.z<3.3&&abs(vU.x-vH.x/255.*vU.y)<vH.y*.05)discard;
 vec3 n=normalize(cross(dFdx(vW),dFdy(vW)));vec3 V=normalize(uEye-vW);if(dot(n,V)<0.)n=-n;
 float kind=floor(vK.x+.5),seed=floor(vK.y+.5),era=1500.+vK.z*2.;vec2 L2=lightAt(vW+n*1.2);
 float ao=mix(L2.r,1.,clamp(vU.z/20.,0.,1.));float lamp=L2.g*exp(-max(vU.z-3.5,0.)*.28);
 if(vW.y<13.3&&kind!=2.&&kind!=3.){vec2 aq=vW.xz-ALA;float as=dot(aq,ALU),at=dot(aq,vec2(-ALU.y,ALU.x));if(as>8.1&&as<58.&&abs(at)<(at<0.?ALT.x:ALT.y))discard;}if(kind>4.5&&kind<5.5)kind=1.;
 vec3 alb;vec3 em=vec3(0.);float gl=0.;
 if(kind>5.5&&kind<12.5){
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
 gl_FragColor=vec4(tone(fogit(c,vW)),1.);}`,Zm=`
attribute vec4 aP;varying vec3 vW;varying float vC;varying vec4 vS;uniform mat4 uRefM;
void main(){vec4 w=modelMatrix*vec4(aP.xyz*.01,1.);vW=w.xyz;vC=aP.w;vS=uRefM*w;gl_Position=projectionMatrix*viewMatrix*w;}`,Jm=`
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
 gl_FragColor=vec4(tone(fogit(shade(alb,n,vW,ao,lamp),vW)),alp);}`,Kc=`
attribute vec4 aI;attribute vec4 aJ;attribute vec3 color;varying vec3 vW,vN,vCo;varying float vG;uniform float uTime,uSway;uniform vec2 uHide;uniform float uZ;
void main(){float a=aJ.x;mat2 R=mat2(cos(a),-sin(a),sin(a),cos(a));vec3 p=position*vec3(aJ.y,aJ.z,mix(aJ.y,aI.w,uZ));vec3 n=normal;p.xz=R*p.xz;n.xz=R*n.xz;
 vec3 w=aI.xyz+p;w.xz+=uSway*vec2(sin(uTime*1.1+aI.x+p.y*.3),cos(uTime*.9+aI.z))*.045*max(p.y-2.,0.)*.35;
 if(uHide.y>0.){float d=distance(aI.xz,cameraPosition.xz);if(d<uHide.x||d>uHide.y)w=vec3(0,-999.,0);}
 vW=w;vN=n;vCo=color;vG=aJ.w;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,pf=`
varying vec3 vW,vN,vCo;varying float vG;uniform float uKind;
void main(){clipit(vW);vec3 n=normalize(vN);vec3 V=normalize(uEye-vW);if(dot(n,V)<0.)n=-n;vec2 L2=lightAt(vW);vec3 a=vCo;float ao=mix(L2.r,1.,.55),lamp=L2.g;vec3 em=vec3(0.);
 if(uKind<.5){ /*tree*/ if(vCo.g>vCo.r*1.05){float t=floor(vG*4.);a*=.72*(t<1.?vec3(.95,1.,.75):t<2.?vec3(1.2,1.12,.7):t<3.?vec3(1.05,1.05,1.05):vec3(.85,.95,.8));float px=length(fwidth(vW));vec3 b3=pow(abs(n),vec3(3.));b3/=b3.x+b3.y+b3.z;float q=dot(b3,vec3(ns(vW.yz*4.3),ns(vW.xz*4.3),ns(vW.xy*4.3)))*.55+dot(b3,vec3(ns(vW.yz*11.),ns(vW.xz*11.),ns(vW.xy*11.)))*.45;a*=mix(1.,.45+1.1*q,1.-smoothstep(.05,.5,px));n=normalize(n+vec3(q-.5,.25,.5-q)*.9);}lamp*=exp(-max(vW.y-5.,0.)*.3);}
 else if(uKind<1.5){vec3 t=vG<.25?vec3(.10,.16,.22):vG<.5?vec3(.25,.08,.06):vG<.75?vec3(.09,.17,.11):vec3(.16,.15,.14);if(vCo.r>.95){a=t;}if(vCo.g>.95){float q=fract(vG*7.31);a=q<.22?vec3(.52,.50,.44):q<.4?vec3(.20,.24,.20):q<.55?vec3(.36,.24,.15):q<.7?vec3(.16,.21,.29):q<.85?vec3(.33,.13,.10):vec3(.40,.40,.38);}if(vCo.b>.95){a=vec3(.03);em=vec3(1.,.66,.33)*uNight*.8*step(.35,fract(vG*3.7+floor(vW.x*.3)*.37));}}
 else{if(vCo.r>.95){a=vec3(.8,.75,.6);em=vec3(1.,.72,.38)*uNight*2.4;}}
 vec3 c=shade(a,n,vW,ao,lamp)+em;if(uKind<.5&&vCo.g>vCo.r*1.05)c+=a*uSunCol*pow(max(dot(-V,uSun),0.),3.)*.5*ao;
 gl_FragColor=vec4(tone(fogit(c,vW)),1.);}`,Km="varying vec3 vW;varying vec2 vT;varying vec3 vN;void main(){vW=position;vT=uv;vN=normal;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",jm=`varying vec3 vW;varying vec2 vT;varying vec3 vN;uniform sampler2D tA,tM;uniform float uG;
void main(){clipit(vW);float fade=1.;if(uG<.5){if(texture2D(tM,vT).r>.5)discard;}else{float e=min(min(vT.y,1.-vT.y)*9.,min(vT.x,1.-vT.x)*30.);if(e<h1(floor(vW.xz*60.)))discard;}
 vec3 t=pow(texture2D(tA,vT).rgb,vec3(2.2));float lum=dot(t,vec3(.3,.6,.1));vec3 day=t*(uAmb*.95+uSunCol*.16);
 float z=vW.y;float shop=uG>.5?0.:1.-smoothstep(3.7,4.3,z);float hot=smoothstep(.10,.42,lum);vec3 mx=t-min(min(t.r,t.g),t.b);float neon=smoothstep(.25,.6,max(mx.r,mx.b));
 vec3 nt=t*(vec3(.30,.24,.2)+shop*hot*vec3(2.1,1.7,1.25)+neon*2.2*vec3(1.2,1.,1.2))*1.72;if(uG>.5){nt=t*vec3(1.2,.85,.62);day*=mix(.8,1.35,shadow(vW,vec3(0,1,0)));}
 vec3 o=mix(pow(clamp(fogit(day,vW),0.,1.),vec3(1./2.2)),tone(fogit(nt,vW)),uNight);gl_FragColor=vec4(o,1.);}`,Qm="varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",t0=`varying vec3 vD;void main(){vec3 d=normalize(vD);vec3 c=skyc(d);if(d.y>0.){vec2 q=d.xz/(d.y+.12);float f=fbm(q*1.5+uTime*.004),g=fbm(q*3.7-uTime*.006);float m=smoothstep(.46,.78,f*.75+g*.3)*smoothstep(0.,.16,d.y);
 vec3 cc=mix(uHor*1.05+uSunCol*.28,uAmb*1.1,smoothstep(.4,.9,f));c=mix(c,cc,m*.75*(1.-uNight*.7));
 vec2 sp=floor(vec2(atan(d.z,d.x)*220.,d.y*320.));c+=vec3(.7)*step(.9975,h1(sp))*uNight*(1.-m)*smoothstep(.05,.3,d.y);}
 c+=uSunCol*smoothstep(.99965,.9998,dot(d,uSun))*6.*step(-.02,uSun.y);gl_FragColor=vec4(tone(c),1.);}`;var Zf={};qa(Zf,{_j:()=>Wb,_t:()=>Xb,add:()=>_a,adj:()=>hh,cardText:()=>Wf,clearSel:()=>Uf,dirText:()=>p0,drawMap:()=>kf,drawStops:()=>zf,focusPlace:()=>Hf,gpxText:()=>d0,inPassage:()=>dh,init:()=>Lf,labels:()=>Vf,latlon:()=>ah,markLabels:()=>qf,nav:()=>ch,nextTab:()=>va,onStop:()=>Ff,open:()=>Bf,placeAt:()=>$f,press:()=>Nf,removeStop:()=>Of,render:()=>We,routeHere:()=>io,setTab:()=>Yi,shiftStop:()=>uh,shownPlaces:()=>Yf,streetAt:()=>Xf,take:()=>fh,tick:()=>ba,tour:()=>ze,tourKey:()=>ds});var Sf={};qa(Sf,{init:()=>_f,matrix:()=>vf,nameOf:()=>Nb,nearest:()=>ar,ptsOf:()=>bf,route:()=>yf,street:()=>da,turns:()=>Mf});var Kr,Ei,fa,or,gf=new Map,th=60,Db=1.35,e0=(n,t)=>n*4096+t,eh=n=>Math.floor((n+4e3)/th);function _f(n){or=n.names,Kr=n.g.n;let t=Kr.length/2;fa=Array.from({length:t},()=>[]),Ei=n.g.e.map(([e,i,s,r,o,a,l],c)=>{let h=[[Kr[e*2]/10,Kr[e*2+1]/10]];for(let m=0;m<l.length;m+=2)h.push([l[m]/10,l[m+1]/10]);h.push([Kr[i*2]/10,Kr[i*2+1]/10]);let u=[0];for(let m=1;m<h.length;m++)u.push(u[m-1]+Math.hypot(h[m][0]-h[m-1][0],h[m][1]-h[m-1][1]));let d=u[u.length-1],p={a:e,b:i,nm:s,k:r,sec:a,p:h,c:u,len:d,w:r==1?a*Db*1.15:d*o/100};fa[e].push(c),i!=e&&fa[i].push(c);for(let m=1;m<h.length;m++){let y=Math.max(1,Math.ceil((u[m]-u[m-1])/(th*.6)));for(let x=0;x<=y;x++){let _=h[m-1][0]+(h[m][0]-h[m-1][0])*x/y,S=h[m-1][1]+(h[m][1]-h[m-1][1])*x/y,R=e0(eh(_),eh(S)),w=gf.get(R);w||gf.set(R,w=new Set),w.add(c)}}return p})}var Nb=n=>or[n];function ar(n,t,e=200,i=s=>s.k!=1){let s=null,r=Math.ceil(e/th);for(let o=0;o<=r&&!(s&&s.d<(o-1)*th);o++)for(let a=-o;a<=o;a++)for(let l=-o;l<=o;l++){if(Math.max(Math.abs(a),Math.abs(l))!=o)continue;let c=gf.get(e0(eh(n)+a,eh(t)+l));if(c)for(let h of c){let u=Ei[h];if(i(u))for(let d=1;d<u.p.length;d++){let[p,m]=u.p[d-1],[y,x]=u.p[d],_=y-p,S=x-m,R=_*_+S*S||1e-9,w=((n-p)*_+(t-m)*S)/R;w=w<0?0:w>1?1:w;let C=p+_*w,v=m+S*w,f=Math.hypot(C-n,v-t);(!s||f<s.d)&&(s={d:f,e:h,s:u.c[d-1]+Math.sqrt(R)*w,x:C,z:v})}}}return s&&s.d<=e?s:null}function da(n,t){let e=ar(n,t,45,i=>i.k!=1&&i.nm);return e?or[Ei[e.e].nm]:""}function Ub(n,t,e){let i=t<=e,s=Math.min(t,e),r=Math.max(t,e),o=[],a=l=>{let c=1;for(;c<n.c.length-1&&n.c[c]<l;)c++;let h=(l-n.c[c-1])/(n.c[c]-n.c[c-1]||1);return[n.p[c-1][0]+(n.p[c][0]-n.p[c-1][0])*h,n.p[c-1][1]+(n.p[c][1]-n.p[c-1][1])*h]};o.push(a(s));for(let l=0;l<n.c.length;l++)n.c[l]>s+.01&&n.c[l]<r-.01&&o.push(n.p[l]);return o.push(a(r)),i?o:o.reverse()}var Bn,nh;function xf(n,t){let e=fa.length;Bn=new Float64Array(e).fill(1e18),nh=new Int32Array(e).fill(-1);let i=[],s=[],r=(u,d)=>{let p=i.length;for(i.push(u),s.push(d);p;){let m=p-1>>1;if(s[m]<=d)break;i[p]=i[m],s[p]=s[m],p=m}i[p]=u,s[p]=d},o=()=>{let u=i[0],d=s[0],p=i.pop(),m=s.pop();if(i.length){let y=0;for(;;){let x=y*2+1;if(x>=i.length||(x+1<i.length&&s[x+1]<s[x]&&x++,s[x]>=m))break;i[y]=i[x],s[y]=s[x],y=x}i[y]=p,s[y]=m}return[u,d]},a=Ei[n.e],l=a.w/(a.len||1);Bn[a.a]=n.s*l,r(a.a,Bn[a.a]);let c=(a.len-n.s)*l;c<Bn[a.b]&&(Bn[a.b]=c,r(a.b,c));let h=new Set;if(t)for(let u of t)h.add(Ei[u.e].a),h.add(Ei[u.e].b);for(;i.length;){let[u,d]=o();if(!(d>Bn[u])){if(t&&(h.delete(u),!h.size))break;for(let p of fa[u]){let m=Ei[p],y=m.a==u?m.b:m.a,x=d+m.w;x<Bn[y]&&(Bn[y]=x,nh[y]=p,r(y,x))}}}}function Fb(n,t){let e=Ei[t.e],i=e.w/(e.len||1),s=Math.min(Bn[e.a]+t.s*i,Bn[e.b]+(e.len-t.s)*i);return n.e==t.e&&(s=Math.min(s,Math.abs(n.s-t.s)*i)),s}function vf(n){return n.map(t=>(xf(t,n),n.map(e=>Fb(t,e))))}function yf(n,t){if(!n||!t)return null;let e=Ei[t.e],i=Ei[n.e],s=e.w/(e.len||1);if(n.e==t.e){xf(n,[t]);let l=Math.min(Bn[e.a]+t.s*s,Bn[e.b]+(e.len-t.s)*s);if(Math.abs(n.s-t.s)*s<=l)return[jc(e,n.s,t.s)]}else xf(n,[t]);let r=Bn[e.a]+t.s*s<=Bn[e.b]+(e.len-t.s)*s?e.a:e.b;if(Bn[r]>1e17)return null;let o=[jc(e,r==e.a?0:e.len,t.s)],a=0;for(;nh[r]>=0&&a++<2e4;){let l=Ei[nh[r]],c=l.a==r?l.b:l.a;o.push(jc(l,c==l.a?0:l.len,c==l.a?l.len:0)),r=c}return o.push(jc(i,n.s,r==i.a?0:i.len)),o.reverse().filter(l=>l.len>.05)}function jc(n,t,e){return{pts:Ub(n,t,e),len:Math.abs(t-e),nm:n.nm,k:n.k,sec:n.k==1?n.sec*Math.abs(t-e)/(n.len||1):0}}var bf=n=>{let t=[];for(let e of n)for(let i of e.pts)(!t.length||Math.hypot(i[0]-t[t.length-1][0],i[1]-t[t.length-1][1])>.05)&&t.push(i);return t},mf=(n,t)=>Math.atan2(t[0]-n[0],-(t[1]-n[1]));function Qc(n,t,e,i){let s=n[t],r=t,o=0;for(;i?r>0:r<n.length-1;){let a=n[i?r-1:r+1],l=Math.hypot(a[0]-s[0],a[1]-s[1]);if(o+l>=e){let c=(e-o)/(l||1);return[s[0]+(a[0]-s[0])*c,s[1]+(a[1]-s[1])*c]}o+=l,s=a,r+=i?-1:1}return s}function Mf(n){let t=[],e=[],i=0,s=[];for(let a of n){let l=a.k==1?"~"+or[a.nm]:a.k==2?or[a.nm]?or[a.nm]:"^":or[a.nm],c=Math.max(0,t.length-1);for(let u of a.pts)(!t.length||Math.hypot(u[0]-t[t.length-1][0],u[1]-t[t.length-1][1])>.05)&&t.push(u);let h=s[s.length-1];h&&h.nm==l?(h.len+=a.len,h.sec+=a.sec):s.push({nm:l,len:a.len,i:c,sec:a.sec,s:i}),i+=a.len}let r=!0;for(;r;){r=!1;for(let a=0;a<s.length;a++){let l=s[a];if(l.nm[0]=="~"||l.nm=="^"&&l.len>=8)continue;let c=s[a-1],h=s[a+1];if(c&&h&&c.nm==h.nm&&l.len<40){c.len+=l.len+h.len,s.splice(a,2),r=!0;break}if((!l.nm||l.nm=="^")&&l.len<30||l.len<9){if(h&&h.nm[0]!="~"){h.len+=l.len,h.s=l.s,h.pre=(h.pre||0)+l.len,h.i=l.i,s.splice(a,1),r=!0;break}if(c&&c.nm[0]!="~"){c.len+=l.len,s.splice(a,1),r=!0;break}}}}let o=["north","north-east","east","south-east","south","south-west","west","north-west"];return s.map((a,l)=>{let c=t[a.i],h=a.nm[0]=="~",u=h?a.nm.slice(1):a.nm=="^"?"the passage":a.nm||"the footpath",d;if(h)d=`Take the ferry (${u}), about ${Math.round(a.sec/60)} min including the wait`;else if(l==0)d=`Head ${o[(Math.round(mf(c,Qc(t,a.i,15))/(Math.PI/4))+8)%8]} on ${u}`;else if(s[l-1].nm[0]=="~")d=`Leave the ferry and follow ${u}`;else{let p=a.i,m=mf(Qc(t,p,14,!0),c),x=((mf(Qc(t,p,a.pre||0),Qc(t,p,(a.pre||0)+14))-m)*180/Math.PI+540)%360-180,_=a.nm=="^"?"go through":"onto";d=Math.abs(x)<28?a.nm=="^"?`Go through ${u}`:`Continue on ${u}`:`${Math.abs(x)<60?"Bear":Math.abs(x)>135?"Turn sharp":"Turn"} ${x>0?"right ":"left "}${a.nm=="^"?"through":"onto"} ${u}`}return{t:d,len:a.len,x:c[0],z:c[1],s:a.s,ferry:h}})}var rt,ei,Ef,$e=n=>document.querySelector(n),hi=(n,t,e)=>Math.min(e,Math.max(t,n)),re=(n,t,e)=>{let i=document.createElement(n);return t&&(i.className=t),e!=null&&(i.textContent=e),i},xa=[["food","Restaurants",1],["cafe","Caf\xE9s and bars",1],["shop","Shops",0],["sight","Sights and museums",1],["use","Toilets, water, pharmacies",0],["hotel","Hotels",0],["tram","Trams, metro and ferries",1],["num","House numbers",0]],Us=[["Slow",3.6],["Relaxed",4.4],["Steady",5],["Brisk",5.8]],Hn={},Le=[],Vn=0,cr=[],ye=null,Xe="go",mn=-1,Xi=[],Ls=new Map;var ze=null,Ds=n=>n.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f’']/g,""),ni=()=>Le[Vn];function Ob(){try{let n=JSON.parse(localStorage.getItem("ams-walks")||"{}");Le=n.walks||[],Vn=hi(n.cur||0,0,Math.max(0,Le.length-1)),Hn=n.show||{},to=(n.recent||[]).filter(t=>t&&t.t&&t.f),Ci=n.jp??1}catch{}Le.length||(Le=[sh()]);for(let[n,,t]of xa)n in Hn||(Hn[n]=t)}var ih=()=>{try{localStorage.setItem("ams-walks",JSON.stringify({walks:Le,cur:Vn,show:Hn,recent:to,jp:Ci}))}catch{}},sh=()=>{let n=1;for(;Le.some(t=>t.name=="Walk "+n);)n++;return{name:"Walk "+n,stops:[],pace:1,start:600,loop:!1}},ah=(n,t)=>{let e=n/1e3,i=t/1e3,s=52.3789,r=4.9003,o=0;for(let a=0;a<4;a++)for(let l=0;l<4-a;l++){let c=e**a*i**l;s+=Ef[0][o]*c,r+=Ef[1][o]*c,o++}return[s,r]};async function Lf(n,t){rt=n,ei=t,Ef=ei.ll,_f(ei),Xi=ei.places.map(e=>({n:e[0],c:e[1],x:e[2]/10,z:e[3]/10,k:e[4],h:e[5],a:e[6],o:e[7]}));for(let e of ei.stops)Xi.push({n:e[0],c:6,x:e[3]/10,z:e[4]/10,k:e[1]=="Tram"?"Tram stop":e[1]=="Metro"?"Metro station":"Ferry",l:e[2]});for(let e of Xi){let i=(e.x/50|0)+","+(e.z/50|0),s=Ls.get(i);s||Ls.set(i,s=[]),s.push(e)}Xi=Xi.filter(e=>!(e.c==3&&rt.lms.some(i=>Math.hypot(i.x-e.x,i.z-e.z)<90&&(Ds(e.n).includes(Ds(i.n))||Ds(i.n).includes(Ds(e.n)))))),Ls.clear();for(let e of Xi){let i=(e.x/50|0)+","+(e.z/50|0),s=Ls.get(i);s||Ls.set(i,s=[]),s.push(e)}Ob(),zb(),Hb(),yn()}var us=n=>(n=Math.round(n),String(Math.floor(n/60)%24).padStart(2,"0")+":"+String(n%60).padStart(2,"0")),Ri=n=>n<950?Math.round(n/10)*10+" m":(n/1e3).toFixed(1)+" km",hs=n=>n<60?Math.max(1,Math.round(n))+" min":Math.floor(n/60)+" h "+String(Math.round(n%60)).padStart(2,"0"),r0=(n,t)=>ar(n,t,90,e=>e.k!=1&&e.k!=5)||ar(n,t,250);function o0(n){let t=Us[n.pace][1]/3.6,e=[],i=n.stops.map(d=>r0(d[0],d[1])),s=n.stops.map((d,p)=>p);n.loop&&s.length>1&&s.push(0);let r=n.start,o=0,a=0,l=0,c=0,h=!1,u=[r];for(let d=1;d<s.length;d++){let p=yf(i[s[d-1]],i[s[d]]);if(!p){h=!0,e.push(null),u.push(r);continue}let m=0,y=0;for(let _ of p)_.k==1?y+=_.sec/60:m+=_.len;let x=m/t/60;r+=(n.stops[s[d-1]][3]||0)*(d>1,1),c+=n.stops[s[d-1]][3]||0,r+=x+y,o+=m,a+=x,l+=y,e.push({parts:p,d:m,m:x+y,dirs:Mf(p),pts:bf(p)}),u.push(r)}return s.length&&!n.loop&&(c+=n.stops[s[s.length-1]][3]||0,r+=n.stops[s[s.length-1]][3]||0),{w:n,legs:e,sum:{dist:o,walk:a,ferry:l,stay:c,end:r,arr:u,seq:s,bad:h}}}function yn(){Ns=!1;let n=o0(ni());cr=n.legs,ye=n.sum,Gf(),ih(),Xe=="walk"&&We()}var Ns=!1,pn=null,Ie={k:"here"},en=null,to=[],bn=null,Ci=1,eo=()=>Ns&&pn?pn:{w:ni(),legs:cr,sum:ye},a0=()=>Ie.k=="pt"||Ie.k=="gps"&&Ie.x!=null?[Ie.x,Ie.z,Ie.n]:[rt.P.x,rt.P.z,"Where I am standing"];function qi(n){if(pn=null,en){let t=a0();if(pn=o0({name:`To ${en.n}`,stops:[[t[0],t[1],t[2],0],[en.x,en.z,en.n,0]],pace:Ci,start:rt.X.nowMin(),loop:!1}),!n&&!pn.sum.bad){let e=s=>s&&Math.round(s.x/8)+","+Math.round(s.z/8),i={f:Ie.k=="pt"?{...Ie}:{k:Ie.k},t:{...en}};to=[i,...to.filter(s=>!(e(s.t)==e(i.t)&&s.f.k==i.f.k&&e(s.f)==e(i.f)))].slice(0,8)}}Ns=!0,Gf(),ih()}function lh(n){Ie=n,bn=null,Fs=$e("#find").value="",qi(),Yi("route"),ya()}function Cf(n){rt.toast("Finding you"),rt.X.fix().then(t=>{lh({k:"gps",x:t.x,z:t.z,n:"My real location"})}).catch(t=>{rt.toast(t.message),Ie.k=="gps"&&(Ie={k:"here"},qi(!0),Xe=="route"&&We())})}function l0(n,t,e){en={x:+n.toFixed(1),z:+t.toFixed(1),n:e||pa(n,t)},bn=null,Fs=$e("#find").value="",Ie.k=="gps"&&Ie.x==null&&Cf(),qi(),Yi("route"),ya()}function io(n,t,e){if(!rt.inside(n,t)){rt.toast("That is outside this map");return}if(!ar(n,t,250)){rt.toast("No footpath near there");return}Xe=="route"&&bn=="from"?lh({k:"pt",x:+n.toFixed(1),z:+t.toFixed(1),n:e||pa(n,t)}):l0(n,t,e)}var Bb=()=>{let n=document.body.classList;n.toggle("rt",Xe=="route"&&!bn),n.toggle("ask",Xe=="route"&&!!bn),$e("#proute").textContent=Xe=="route"&&bn?bn=="from"?"Start here":"Finish here":"Route here"},n0=n=>{bn=n,Fs=$e("#find").value="",mn=-1,Yi("route"),$e("#list").scrollTop=0};function kb(n){if(bn){n.appendChild(re("h3","",bn=="from"?"Where do you start?":"Where are you going?")),Fs.trim()||(bn=="from"&&(me(n,"My real location","GPS",()=>Cf()),me(n,"Where I am standing","In the app",()=>lh({k:"here"}))),n.appendChild(re("p","note","Search above, choose below, or move the map to the spot.")));let s=Df();for(let[r,o,a,l]of s)me(n,r,o,()=>io(a,l,r));s.length||n.appendChild(re("p","","Nothing by that name in this area.")),me(n,"Cancel","",()=>{bn=null,Yi("route")});return}let t=me(n,Ie.k=="here"?"Where I am standing":Ie.k=="gps"?"My real location":Ie.n,"Change",()=>n0("from"),"end");if(t.prepend(re("i","","A")),Ie.k=="here"){let s=da(rt.P.x,rt.P.z);s&&t.querySelector(".a").appendChild(re("small","",s))}if(me(n,en?en.n:"Choose where to go",en?"Change":"",()=>n0("to"),"end"+(en?"":" act")).prepend(re("i","","B")),pn&&pn.sum.bad&&n.appendChild(re("p","bad","There is no way to walk between these two.")),pn&&!pn.sum.bad){let s=pn.sum,r=re("div","sum");r.appendChild(re("strong","",Ri(s.dist))),r.appendChild(re("strong","",hs(s.end-pn.w.start))),r.appendChild(re("span","",`${s.ferry?hs(s.ferry)+" of that on a ferry. ":""}Leave now and arrive about ${us(s.end)}, Amsterdam time.`)),n.appendChild(r),me(n,"Preview on foot",g0(pn.legs),()=>ma(!1),"act go"),me(n,"Preview from the air","",()=>ma(!0),"act"),me(n,"Swap start and finish","",()=>{let a=a0();Ie={k:"pt",x:en.x,z:en.z,n:en.n},en={x:+a[0].toFixed(1),z:+a[1].toFixed(1),n:a[2]=="Where I am standing"||a[2]=="My real location"?pa(a[0],a[1]):a[2]},qi(),We()});let o=me(n,"Pace",`${Us[Ci][0]}, ${Us[Ci][1]} km/h`,()=>{Ci=(Ci+1)%4,qi(!0),We()});o._adj=a=>{Ci=hi(Ci+a,0,3),qi(!0),We()},me(n,"Save as a walk","",()=>{let a={...sh(),name:pn.w.name.slice(0,60),pace:Ci,stops:pn.w.stops.map((l,c)=>c?[...l]:[+l[0].toFixed(1),+l[1].toFixed(1),Ie.k=="pt"?l[2]:pa(l[0],l[1]),0])};Le.length==1&&!Le[0].stops.length&&(Le=[]),Le.push(a),Vn=Le.length-1,yn(),Yi("walk"),rt.toast("Saved with your walks")}),n.appendChild(re("h3","","Directions"));for(let a of pn.legs)for(let l of a.dirs)me(n,l.t,l.ferry?"":Ri(l.len),()=>rt.focus(l.x,l.z,""),"dir")}let i=to.filter(s=>!(en&&s.t.x==en.x&&s.t.z==en.z&&s.f.k==Ie.k&&s.f.x==(Ie.k=="pt"?Ie.x:void 0)));if(i.length){n.appendChild(re("h3","","Recent"));for(let s of i)me(n,s.t.n,"from "+(s.f.k=="pt"?s.f.n:s.f.k=="gps"?"my real location":"where I stand"),()=>{if(en={...s.t},s.f.k=="gps"){Ie={k:"gps"},qi(!0),Cf();return}Ie={...s.f},qi(),We(),ya()})}}function _a(n,t,e){let i=ni();if(i.stops.length>=40){rt.toast("That is the most stops one walk can hold");return}if(!rt.inside(n,t)){rt.toast("That is outside this map");return}if(!ar(n,t,250)){rt.toast("No footpath near there");return}i.stops.push([+n.toFixed(1),+t.toFixed(1),e||pa(n,t),0]),rt.toast(`${fs(i.stops.length-1)}  ${i.stops[i.stops.length-1][2]} added to ${i.name}`),yn()}var fs=n=>n<26?String.fromCharCode(65+n):String(n+1);function pa(n,t){let e=null,i=22;for(let s of rt.lms){let r=Math.hypot(s.x-n,s.z-t);r<Math.max(i,38)&&(!e||r<i)&&(e=s.n,i=Math.min(r,22))}for(let s of If(n,t,18)){let r=Math.hypot(s.x-n,s.z-t);Hn[xa[s.c][0]]&&r<i&&(i=r,e=s.n)}return e||da(n,t)||"Point on the map"}function c0(){let n=ni();if(n.stops.length<4){rt.toast("Add at least four stops first");return}let t=n.stops.map(u=>r0(u[0],u[1]));if(t.some(u=>!u))return;let e=vf(t),i=t.length,s=u=>{let d=0;for(let p=1;p<i;p++)d+=e[u[p-1]][u[p]];return d+(n.loop?e[u[i-1]][u[0]]:0)},r=[0],o=new Set([...Array(i).keys()].slice(1));for(;o.size;){let u=r[r.length-1],d=-1;for(let p of o)(d<0||e[u][p]<e[u][d])&&(d=p);r.push(d),o.delete(d)}let a=Math.min(s(r)),l=!0,c=[...Array(i).keys()];for(s(c)<=a&&(r=c,a=s(c));l;){l=!1;for(let u=1;u<i;u++)for(let d=u;d<i;d++)for(let p of[0,1]){let m;if(p==0)m=r.slice(0,u).concat(r.slice(u,d+1).reverse(),r.slice(d+1));else{m=r.slice();let[x]=m.splice(u,1);m.splice(d,0,x)}let y=s(m);y<a-.5&&(r=m,a=y,l=!0)}}let h=ye.dist;n.stops=r.map(u=>n.stops[u]),yn(),rt.toast(h-ye.dist>20?`Reordered. ${Ri(h-ye.dist)} shorter`:"Already in the shortest order")}var Fs="";function zb(){for(let n of document.querySelectorAll("#tabs button[data-t]"))n.onclick=()=>{Yi(n.dataset.t)};$e("#find").oninput=n=>{Fs=n.target.value,Xe!="go"&&!(Xe=="route"&&bn)?Yi("go"):We()},$e("#pgo").onclick=()=>rt.goto(),$e("#proute").onclick=()=>io(rt.mapC.x,rt.mapC.z,rt.pickName()),$e("#padd").onclick=()=>_a(rt.mapC.x,rt.mapC.z,rt.pickName())}function Yi(n){n!="route"&&(bn=null);let t=Ns;n=="walk"&&(Ns=!1),n=="route"&&(Ns=!0,Xe!="route"&&en&&Ie.k=="here"&&qi(!0)),Xe=n,mn=-1,t!=Ns&&Gf(),Bb();for(let e of document.querySelectorAll("#tabs button[data-t]"))e.classList.toggle("on",e.dataset.t==n);n=="show"&&rt.X.check().then(()=>{Xe=="show"&&We()}),$e("#find").style.display=n=="go"||bn?"":"none",We()}var va=n=>{let t=["go","route","walk","show"];Yi(t[(t.indexOf(Xe)+n+3)%3])},me=(n,t,e,i,s)=>{let r=re("button","row "+(s||""));return r.appendChild(re("span","a",t)),e&&r.appendChild(re("span","b",e)),r.onclick=i,n.appendChild(r),r};function Df(){let n=Ds(Fs.trim()),t=[];if(!n)return rt.lms.map(o=>[o.n,"",o.x,o.z]);let e=n.match(/^(.*\D)\s*(\d+)\s*[a-z]?$/);if(e){let o=e[1].trim();for(let a in ei.hn){let l=Ds(a);if(!l.startsWith(o))continue;let c=ei.hn[a],h=null;for(let u=0;u<c.length;u+=3)(h==null||Math.abs(c[u]-e[2])<Math.abs(c[h]-e[2]))&&(h=u);h!=null&&t.push([a+" "+c[h],c[h]==e[2]?"Address":"Nearest number",c[h+1]/10,c[h+2]/10,l.length])}if(t.sort((a,l)=>a[4]-l[4]),t.length)return t.slice(0,12)}let i=o=>{o=Ds(o);let a=o.indexOf(n);return a<0?-1:(a==0?0:o[a-1]==" "?1:3)+o.length/200},s=[];for(let o of rt.lms){let a=i(o.n);a>=0&&s.push([a-.6,o.n,"Landmark",o.x,o.z])}rt.H.names.forEach((o,a)=>{let l=i(o);if(l>=0){let c=rt.H.lab.filter(u=>u[0]==a),h=c[c.length>>1];h&&s.push([l-.3,o,"Street or water",h[1],h[2]])}});for(let o of Xi){let a=i(o.n);a>=0&&s.push([a,o.n,o.k+(o.l&&o.l.length?" "+o.l.join(", "):""),o.x,o.z])}if(s.length<4)for(let o of Xi)Ds(o.k).includes(n)&&s.push([2+Math.hypot(o.x-rt.mapC.x,o.z-rt.mapC.z)/1e4,o.n,o.k,o.x,o.z]);let r=new Set;return s.sort((o,a)=>o[0]-a[0]).filter(o=>{let a=o[1]+o[2]+Math.round(o[3]/60)+Math.round(o[4]/60);return r.has(a)?!1:(r.add(a),!0)}).slice(0,50).map(o=>o.slice(1))}var Ps=0;function We(){let n=$e("#list"),t=n.scrollTop;n.innerHTML="";let e=ni();if(Xe=="go"){let i=Df();for(let[s,r,o,a]of i)me(n,s,r,()=>{rt.focus(o,a,s),mn=-1,rh()});i.length||n.appendChild(re("p","","Nothing by that name in this area."))}if(Xe=="route"&&kb(n),Xe=="show"){for(let[i,s]of xa)me(n,s,Hn[i]?"On":"Off",()=>{Hn[i]=Hn[i]?0:1,ih(),We()},Hn[i]?"yes":"");n.appendChild(re("p","note","Names appear beside you as you walk, and on the map when you zoom in. Opening hours come from OpenStreetMap volunteers, so check before a special trip.")),n.appendChild(re("h3","","This app"));{let i=me(n,"Time of day",rt.X.clock(),()=>{rt.X.time(1),We()});i._adj=s=>{rt.X.time(s*.5),We()}}{let i=rt.X.db,s=rt.X.ready();me(n,"Use without internet",i.busy?`Saving, ${Math.round(i.have)} of ${Math.round(i.mb)} MB`:i.err?i.err:s?"Ready":i.none?"Not available in this browser":`Save ${Math.max(1,Math.round(i.mb-i.have))} MB`,()=>{if(!i.none){if(s){rt.toast("The whole city is saved on this device");return}rt.X.saveAll(()=>{Xe=="show"&&We()}),We()}},s?"yes":"")}me(n,"Look up and down",rt.ST.inv?"Inverted":"Normal",()=>{rt.ST.inv=!rt.ST.inv,rt.saveSt(),We()}),me(n,"Graphics",rt.QL().n,()=>{rt.setQ((rt.ST.q+1)%3),We()}),me(n,"Speed report","",()=>rt.X.report())}if(Xe=="walk"){let i=re("input","name");if(i.value=e.name,i.setAttribute("aria-label","Name of this walk"),i.onchange=()=>{e.name=i.value.trim()||e.name,ih(),We()},i.onkeydown=r=>{r.code=="Enter"&&i.blur(),r.stopPropagation()},n.appendChild(i),e.stops.length||n.appendChild(re("p","note","Move the map to where you want to start, then add a stop. Add a second stop and the route appears.")),ye&&e.stops.length>1){let r=re("div","sum");r.appendChild(re("strong","",Ri(ye.dist))),r.appendChild(re("strong","",hs(ye.end-e.start)));let o=[`${hs(ye.walk)} walking`];ye.stay&&o.push(`${hs(ye.stay)} at stops`),ye.ferry&&o.push(`${hs(ye.ferry)} on ferries`),r.appendChild(re("span","",`${us(e.start)} to ${us(ye.end)}. ${o.join(", ")}.`)),ye.bad&&r.appendChild(re("span","bad","One stop cannot be reached on foot.")),n.appendChild(r)}e.stops.forEach((r,o)=>{let a=me(n,r[2],"",()=>{rt.focus(r[0],r[1],r[2]),rt.padOn()||a.classList.toggle("open")},"stop");a.dataset.i=o,a.prepend(re("i","",fs(o)));let l=re("span","b",(ye.arr[o]!=null&&e.stops.length>1?us(ye.arr[o]):"")+(r[3]?`, stay ${r[3]} min`:""));a.appendChild(l);let c=re("div","tools"),h=(u,d,p)=>{let m=re("u","",u);m.title=d,m.setAttribute("role","button"),m.setAttribute("aria-label",d),m.onclick=y=>{y.stopPropagation(),p()},c.appendChild(m)};h("\u22125","Stay 5 minutes less",()=>wf(o,-5)),h("+5","Stay 5 minutes longer",()=>wf(o,5)),h("\u2191","Move earlier",()=>Rf(o,-1)),h("\u2193","Move later",()=>Rf(o,1)),h("Remove","Remove this stop",()=>h0(o)),a.appendChild(c),a._adj=u=>wf(o,u*5)});let s=me(n,"Pace",`${Us[e.pace][0]}, ${Us[e.pace][1]} km/h`,()=>{e.pace=(e.pace+1)%4,yn()});if(s._adj=r=>{e.pace=hi(e.pace+r,0,3),yn()},s=me(n,"Set off at",us(e.start),()=>{e.start=(e.start+30)%1440,yn()}),s._adj=r=>{e.start=(e.start+r*15+1440)%1440,yn()},me(n,"Finish back at the start",e.loop?"Yes":"No",()=>{e.loop=!e.loop,yn()}),e.stops.length>1&&!ye.bad){me(n,"Preview on foot","",()=>ma(!1),"act"),me(n,"Preview from the air","",()=>ma(!0),"act"),e.stops.length>3&&me(n,"Find the shortest order","",c0),me(n,"Save for phone maps","GPX file",Gb),me(n,"Save the directions","Text file",Vb),me(n,"Send to another device","Link or code",()=>rt.X.send(e)),n.appendChild(re("h3","","Directions"));let r=0;cr.forEach((o,a)=>{n.appendChild(re("h4","",`${fs(ye.seq[a])} to ${fs(ye.seq[a+1])}, ${Ri(o.d)}, ${hs(o.m)}`));for(let l of o.dirs)me(n,l.t,l.ferry?"":Ri(l.len),()=>rt.focus(l.x,l.z,""),"dir")})}n.appendChild(re("h3","","Your walks")),Le.forEach((r,o)=>me(n,r.name,o==Vn?"Open":r.stops.length+(r.stops.length==1?" stop":" stops"),()=>{Vn=o,Ps=0,yn(),We(),ya()},o==Vn?"yes":"")),me(n,"Start a new walk","",()=>{Le.push(sh()),Vn=Le.length-1,yn(),We()}),me(n,"Bring in a walk","Link or GPX file",()=>rt.X.bring()),me(n,Ps?"Press again to delete "+e.name:"Delete this walk","",()=>{if(!Ps){Ps=1,We(),setTimeout(()=>{Ps&&(Ps=0,Xe=="walk"&&We())},4e3);return}Ps=0,Le.splice(Vn,1),Le.length||(Le=[sh()]),Vn=hi(Vn,0,Le.length-1),yn(),We()},Ps?"warn":"")}n.scrollTop=t,rh()}var wf=(n,t)=>{let e=ni().stops[n];e[3]=hi((e[3]||0)+t,0,240),yn()},Rf=(n,t)=>{let e=ni().stops,i=n+t;i<0||i>=e.length||([e[n],e[i]]=[e[i],e[n]],mn>=0&&(mn+=t),yn())},h0=n=>{ni().stops.splice(n,1),yn()},so=()=>[...document.querySelectorAll("#list .row")];function rh(){let n=so();mn>=n.length&&(mn=n.length-1),n.forEach((t,e)=>t.classList.toggle("sel",e==mn))}function ch(n){let t=so();if(!t.length)return;mn=hi(mn+n,0,t.length-1),rh(),t[mn].scrollIntoView({block:"nearest"});let e=t[mn];if(e.dataset.i!=null){let i=ni().stops[e.dataset.i];rt.focus(i[0],i[1],i[2],1)}}function hh(n){let t=so()[mn];return t&&t._adj?(t._adj(n),!0):!1}function Nf(){let n=so()[mn];return n?(n.click(),!0):!1}function Uf(){mn>=0&&(mn=-1,rh())}var Ff=()=>{let n=so()[mn];return n&&n.dataset.i!=null?+n.dataset.i:-1},uh=n=>{let t=Ff();return t<0?!1:(Rf(t,n),so()[mn]?.scrollIntoView({block:"nearest"}),!0)},Of=()=>{let n=Ff();return n<0?!1:(h0(n),!0)};function Bf(){Xe=Xe||"go",bn=null,Fs=$e("#find").value="",Xe=="route"&&en&&Ie.k=="here"&&qi(!0),Yi(Xe)}function ya(){let n=eo().w.stops;if(Ns&&pn)for(let a of pn.legs)a&&(n=n.concat(a.pts));if(!n.length)return;let t=1e9,e=-1e9,i=1e9,s=-1e9;for(let a of n)t=Math.min(t,a[0]),e=Math.max(e,a[0]),i=Math.min(i,a[1]),s=Math.max(s,a[1]);rt.mapC.x=(t+e)/2,rt.mapC.z=(i+s)/2,rt.stopGlide();let r=$e("#map").clientWidth,o=$e("#map").clientHeight;rt.mapC.s=hi(Math.min(r*.82/(e-t+60),o*.78/(s-i+60))/.6,.25,6)}function u0(n,t,e){let i=re("a");i.href=URL.createObjectURL(new Blob([e],{type:t})),i.download=n,document.body.appendChild(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(i.href),9e3),rt.toast(`Saved ${n} to your Downloads folder`)}var f0=()=>ni().name.replace(/[^\p{L}\d ._-]/gu,"").trim()||"Walk",Tf=n=>n.replace(/[<>&"]/g,t=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;"})[t]);function d0(){let n=ni(),t=(i,s)=>{let[r,o]=ah(i,s);return`lat="${r.toFixed(6)}" lon="${o.toFixed(6)}"`},e=`<?xml version="1.0" encoding="UTF-8"?>
<gpx version="1.1" creator="Amsterdam walk planner" xmlns="http://www.topografix.com/GPX/1/1">
<metadata><name>${Tf(n.name)}</name><desc>${Ri(ye.dist)}, ${hs(ye.end-n.start)}. Map data (c) OpenStreetMap contributors</desc></metadata>
`;n.stops.forEach((i,s)=>{e+=`<wpt ${t(i[0],i[1])}><name>${fs(s)} ${Tf(i[2])}</name>${i[3]?`<desc>Stay ${i[3]} min</desc>`:""}</wpt>
`}),e+=`<trk><name>${Tf(n.name)}</name>
`;for(let i of cr)e+=`<trkseg>
`+i.pts.map(s=>`<trkpt ${t(s[0],s[1])}/>`).join(`
`)+`
</trkseg>
`;return e+`</trk>
</gpx>
`}function p0(){let n=ni(),t=`${n.name}\r
${Ri(ye.dist)}, ${hs(ye.end-n.start)} in all, ${us(n.start)} to ${us(ye.end)} at ${Us[n.pace][1]} km/h\r
`;return cr.forEach((e,i)=>{let s=n.stops[ye.seq[i]],r=n.stops[ye.seq[i+1]];t+=`\r
${fs(ye.seq[i])}  ${s[2]}${i==0?"":", arrive "+us(ye.arr[i])}${s[3]?`, stay ${s[3]} min`:""}\r
`;for(let o of e.dirs)t+=`   ${o.t}${o.ferry?"":", "+Ri(o.len)}\r
`;i==cr.length-1&&(t+=`\r
${fs(ye.seq[i+1])}  ${r[2]}, arrive ${us(ye.arr[i+1])}\r
`)}),t+`\r
Map data (c) OpenStreetMap contributors\r
`}var Gb=()=>u0(f0()+".gpx","application/gpx+xml",d0()),Vb=()=>u0(f0()+" directions.txt","text/plain",p0()),i0=["#ff8a5c","#ffd166","#c792ea","#7bdff2","#a5e887","#9fb4ff","#ff6fae"];function kf(n,t,e,i,s,r){let o=(l,c,h=20)=>l>-h&&c>-h&&l<s+h&&c<r+h;if(Hn.tram){n.strokeStyle="#ffffff55",n.lineWidth=hi(i*1.1,1,2.5),n.beginPath();for(let l of ei.trams)if(o(t(l[0]/10),e(l[1]/10),500)){n.moveTo(t(l[0]/10),e(l[1]/10));for(let c=2;c<l.length;c+=2)n.lineTo(t(l[c]/10),e(l[c+1]/10))}n.stroke()}if(i>1){n.font='500 12px "Segoe UI",system-ui',n.textAlign="center";let l=[];for(let c of rt.H.lab){let h=t(c[1]),u=e(c[2]);if(!o(h,u))continue;let d=rt.H.names[c[0]],p=d.length*6.4;l.some(m=>Math.abs(m[0]-h)<(m[2]+p)/2+8&&Math.abs(m[1]-u)<16||m[3]==d&&Math.hypot(m[0]-h,m[1]-u)<260)||(l.push([h,u,p,d]),n.lineWidth=3,n.strokeStyle="#15181cb0",n.strokeText(d,h,u),n.fillStyle=c[3]?"#bfe0ff":"#e9e4da",n.fillText(d,h,u))}}let a=eo().legs;if(a.length){for(let[l,c]of[["#15181c",9],["#ff9d1f",5]]){n.strokeStyle=l,n.lineWidth=c,n.lineJoin=n.lineCap="round";for(let h of a)if(h)for(let u of h.parts)n.setLineDash(u.k==1&&c==5?[4,9]:[]),n.beginPath(),u.pts.forEach((d,p)=>p?n.lineTo(t(d[0]),e(d[1])):n.moveTo(t(d[0]),e(d[1]))),n.stroke()}n.setLineDash([])}if(i>.55){let l=[],c=Math.hypot(s,r);for(let h of Xi){if(!Hn[xa[h.c][0]]||h.c==5&&i<1.2||i<1.1&&h.c!=6&&h.c!=3)continue;let u=t(h.x),d=e(h.z);if(o(u,d)&&(n.fillStyle="#15181c",n.beginPath(),n.arc(u,d,4.6,0,7),n.fill(),n.fillStyle=i0[h.c],n.beginPath(),n.arc(u,d,3.4,0,7),n.fill(),i>2.1||h.c==6&&i>1.1)){let p=h.n+(h.l&&h.l.length?"  "+h.l.join(" "):""),m=p.length*6.2;if(l.some(y=>Math.abs(y[0]-u)<(y[2]+m)/2+4&&Math.abs(y[1]-d)<14))continue;l.push([u,d,m]),n.font='500 12px "Segoe UI",system-ui',n.textAlign="center",n.lineWidth=3,n.strokeStyle="#15181c",n.strokeText(p,u,d-8),n.fillStyle=i0[h.c],n.fillText(p,u,d-8)}}}}function zf(n,t,e){eo().w.stops.forEach((i,s)=>{let r=t(i[0]),o=e(i[1]);n.fillStyle="#fff",n.strokeStyle="#15181c",n.lineWidth=2,n.beginPath(),n.arc(r,o,12,0,7),n.fill(),n.stroke(),n.fillStyle="#15181c",n.font='700 13px "Segoe UI",system-ui',n.textAlign="center",n.fillText(fs(s),r,o+4.5)})}var Is,lr=[],Qr=[],Pf=[],no=[];function Gf(){Is&&(rt.scene.remove(Is),Is.geometry.dispose(),Is=null);let n=[],t=[],e=[];for(let s of eo().legs){if(!s)continue;let r=[],o=[];for(let c of s.parts)c.pts.forEach((h,u)=>{let d=r[r.length-1];if(!d){r.push(h),o.push(c.k==1);return}let p=Math.hypot(h[0]-d[0],h[1]-d[1]),m=Math.ceil(p/2.5);for(let y=1;y<=m;y++)r.push([d[0]+(h[0]-d[0])*y/m,d[1]+(h[1]-d[1])*y/m]),o.push(c.k==1)});let a=0,l=n.length/3;r.forEach((c,h)=>{let u=r[Math.max(0,h-1)],d=r[Math.min(r.length-1,h+1)],p=d[0]-u[0],m=d[1]-u[1],y=Math.hypot(p,m)||1,x=-m/y*.28,_=p/y*.28;h&&(a+=Math.hypot(c[0]-r[h-1][0],c[1]-r[h-1][1]));let S=o[h]?-.3:rt.terr(c[0],c[1])+.11;if(n.push(c[0]+x,S,c[1]+_,c[0]-x,S,c[1]-_),t.push(a,0,a,1),h){let R=l+h*2;e.push(R-2,R-1,R,R-1,R+1,R)}})}if(Pf.forEach(s=>s.e.remove()),Pf=eo().w.stops.map((s,r)=>{let o=re("div","pin");return o.appendChild(re("b","",fs(r))),o.appendChild(re("span","",s[2])),$e("#tags").appendChild(o),{e:o,x:s[0],z:s[1],y:rt.terr(s[0],s[1])+4.6}}),!e.length)return;let i=new He;i.setAttribute("position",new ne(n,3)),i.setAttribute("uv",new ne(t,2)),i.setIndex(e),Is=new Ke(i,rt.mat("varying vec3 vW;varying vec2 vT;void main(){vW=position;vT=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}","varying vec3 vW;varying vec2 vT;void main(){clipit(vW);float e=abs(vT.y-.5)*2.;float a=fract((vT.x-abs(vT.y-.5)*.9-uTime*1.1)/2.6);float c=smoothstep(.0,.05,a)*(1.-smoothstep(.2,.25,a));vec3 k=mix(vec3(1.,.45,.04),vec3(1.,.88,.6),c);k*=mix(1.,.82,uNight)*(1.-.35*smoothstep(.8,1.,e));float f=1.-exp(-pow(distance(vW,uEye)*uFog,1.6));gl_FragColor=vec4(pow(mix(k,uHor,f*.6),vec3(1./2.2)),1.);}",{},{polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4})),Is.frustumCulled=!1,Is.renderOrder=4,rt.scene.add(Is)}function Hb(){let n="varying vec3 vW;varying vec3 vC;",t="attribute vec3 color;"+n+"void main(){vW=position;vC=color;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",e=n+"void main(){clipit(vW);vec3 n=normalize(cross(dFdx(vW),dFdy(vW)));vec3 V=normalize(uEye-vW);if(dot(n,V)<0.)n=-n;vec2 L=lightAt(vW);vec3 a=vC;if(vC.r<.2){vec2 b=n.y>.5||n.y<-.5?vW.xz:vec2(dot(vW.xz,vec2(-n.z,n.x)),vW.y);a=vec3(.30,.22,.17)*(.8+.4*h1(floor(b/vec2(.22,.07))));}vec3 c=shade(a,n,vW,max(L.r,.35),L.g)+(vC.r<.2?a*vec3(1.,.72,.42)*.42:vec3(0.));gl_FragColor=vec4(tone(fogit(c,vW)),1.);}",i=(s,r,o,a)=>{let l=new He;l.setAttribute("position",new ne(s,3)),l.setAttribute("color",new ne(r,3)),l.setIndex(o);let c=new Ke(l,rt.mat(t,e,{},a));return c.frustumCulled=!1,c.renderOrder=3,rt.scene.add(c),c};{let s=[],r=[],o=[];for(let a of ei.trams){let l=[];for(let c=0;c<a.length;c+=2){let h=[a[c]/10,a[c+1]/10],u=l[l.length-1];if(u){let d=Math.ceil(Math.hypot(h[0]-u[0],h[1]-u[1])/8);for(let p=1;p<=d;p++)l.push([u[0]+(h[0]-u[0])*p/d,u[1]+(h[1]-u[1])*p/d])}else l.push(h)}for(let c of[-.72,.72]){let h=s.length/3;l.forEach((u,d)=>{let p=l[Math.max(0,d-1)],m=l[Math.min(l.length-1,d+1)],y=m[0]-p[0],x=m[1]-p[1],_=Math.hypot(y,x)||1,S=-x/_,R=y/_;for(let w of[-.03,.03]){let C=u[0]+S*(c+w),v=u[1]+R*(c+w);s.push(C,rt.terr(C,v)+.075,v),r.push(.3,.3,.31)}if(d){let w=h+d*2;o.push(w-2,w-1,w,w-1,w+1,w)}})}}rt.ST.rails=i(s,r,o,{polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2})}{let s=[],r=[],o=[],a=(l,c,h,u,d)=>{let p=s.length/3;s.push(...l,...c,...h,...u);for(let m=0;m<4;m++)r.push(...d);o.push(p,p+1,p+2,p,p+2,p+3)};for(let[l,c]of ei.pas){let h=[];for(let y=0;y<l.length;y+=2)h.push([l[y]/10,l[y+1]/10]);let u=h.map((y,x)=>{let _=h[Math.max(0,x-1)],S=h[Math.min(h.length-1,x+1)],R=S[0]-_[0],w=S[1]-_[1],C=Math.hypot(R,w)||1,v=c/2-.02;return[[y[0]-w/C*v,y[1]+R/C*v],[y[0]+w/C*v,y[1]-R/C*v],rt.terr(y[0],y[1])]}),d=[.1,.1,.1],p=[.33,.27,.23],m=3.26;for(let y=1;y<u.length;y++){let[x,_,S]=u[y-1],[R,w,C]=u[y];a([x[0],S,x[1]],[R[0],C,R[1]],[R[0],C+m,R[1]],[x[0],S+m,x[1]],d),a([_[0],S,_[1]],[w[0],C,w[1]],[w[0],C+m,w[1]],[_[0],S+m,_[1]],d),a([x[0],S+m,x[1]],[R[0],C+m,R[1]],[w[0],C+m,w[1]],[_[0],S+m,_[1]],d),a([x[0],S+.03,x[1]],[R[0],C+.03,R[1]],[w[0],C+.03,w[1]],[_[0],S+.03,_[1]],p)}}i(s,r,o)}for(let s=0;s<14;s++){let r=re("div","poi");$e("#tags").appendChild(r),lr.push(r)}for(let s=0;s<16;s++){let r=re("div","num");$e("#tags").appendChild(r),Qr.push(r)}for(let s in ei.hn){let r=ei.hn[s];for(let o=0;o<r.length;o+=3){let a=r[o+1]/10,l=r[o+2]/10,c="n"+(a/50|0)+","+(l/50|0),h=Ls.get(c);h||Ls.set(c,h=[]),h.push([r[o],a,l])}}}function If(n,t,e,i=""){let s=[],r=Math.ceil(e/50);for(let o=-r;o<=r;o++)for(let a=-r;a<=r;a++){let l=Ls.get(i+((n/50|0)+o)+","+((t/50|0)+a));l&&s.push(...l)}return s}var jr=new B;function Af(n,t,e,i,s,r){return jr.set(t,e,i).project(rt.cam),jr.z>1||Math.abs(jr.x)>1||Math.abs(jr.y)>.95?null:[(jr.x*.5+.5)*s,(-jr.y*.5+.5)*r]}function Vf(n){let t=rt.P,e=innerWidth,i=innerHeight,s=c=>{c._o&&(c.style.opacity=0,c._o=0)},r=(c,h,u=1)=>{c.style.transform=`translate(-50%,-100%) translate(${h[0]|0}px,${h[1]|0}px)`,c._o!=u&&(c.style.opacity=u,c._o=u)};for(let c of Pf){let h=Math.hypot(c.x-t.x,c.z-t.z),u=!n&&h<(t.fly||ze&&ze.air?2500:600)&&Af(c.e,c.x,c.y,c.z,e,i);u?r(c.e,u):s(c.e)}if(no=[],n||t.y-rt.terr(t.x,t.z)>45){lr.forEach(s),Qr.forEach(s);return}let o=[];for(let c of If(t.x,t.z,90)){if(!Hn[xa[c.c][0]])continue;let h=Math.hypot(c.x-t.x,c.z-t.z);h>(c.c==6?90:42)||h<1.5||o.push([h,c])}o.sort((c,h)=>c[0]-h[0]);let a=[],l=0;for(let[c,h]of o){if(l>=lr.length)break;let u=rt.terr(h.x,h.z)+(h.c==6?3.4:2.9),d=Af(0,h.x,u,h.z,e,i);if(!d)continue;let p=h.n.length*7+30;if(a.some(y=>Math.abs(y[0]-d[0])<(y[2]+p)/2&&Math.abs(y[1]-d[1])<24)||!s0(h.x,h.z,c))continue;a.push([d[0],d[1],p]);let m=lr[l++];m._p!=h&&(m._p=h,m.className="poi k"+h.c,m.textContent=h.n,h.l&&h.l.length&&m.appendChild(re("span","",h.l.join("  ")))),r(m,d),no.push([h,d,c,m])}for(;l<lr.length;l++)s(lr[l]);if(l=0,Hn.num){let c=[];for(let u of If(t.x,t.z,26,"n")){let d=Math.hypot(u[1]-t.x,u[2]-t.z);d<26&&c.push([d,u])}c.sort((u,d)=>u[0]-d[0]);let h=[];for(let[u,d]of c){if(l>=Qr.length)break;let p=Af(0,d[1],rt.terr(d[1],d[2])+1.9,d[2],e,i);if(!p||h.some(y=>Math.abs(y[0]-p[0])<30&&Math.abs(y[1]-p[1])<20)||!s0(d[1],d[2],u))continue;h.push(p);let m=Qr[l++];m._n!=d[0]&&(m._n=d[0],m.textContent=d[0]),r(m,p)}}for(;l<Qr.length;l++)s(Qr[l])}function s0(n,t,e){let i=rt.P,s=Math.ceil(e/1.2),r=0;for(let o=1;o<s;o++){let a=o/s;if(rt.cell(i.x+(n-i.x)*a,i.z+(t-i.z)*a)==1&&(r+=e/s,r>9))return!1}return!0}function Hf(){let n=null,t=1e9;for(let[e,i,s]of no){let r=Math.abs(i[0]-innerWidth/2)+Math.abs(i[1]-innerHeight/2)*.6+s*6;s<30&&r<t&&Math.abs(i[0]-innerWidth/2)<innerWidth*.22&&(t=r,n=e)}return n}var Wf=n=>[n.n,n.k+(n.l&&n.l.length?", line "+n.l.join(", "):""),[n.a,n.o?"Outdoor seating":"",n.h?"Hours: "+n.h.replace(/;\s*/g,"; ").replace(/\bPH off\b/,"closed on public holidays"):""].filter(Boolean).join(`
`)||"No more details on the map."],Xf=(n,t)=>da(n,t),m0=(n,t)=>{let e=1e9;for(let i of t)e=Math.min(e,i>n?i-n:(n-i)*2.2);return e<14?4:Math.min(20,4+(e-14)*.36)},g0=n=>{let t=0,e=0;for(let i of n){let s=i.dirs.map(r=>r.s).concat(i.d);for(let r=0;r<i.d;r+=4)t+=4/(Us[Ci][1]/3.6*m0(r,s))}return t<75?`about ${Math.max(10,Math.round(t/10)*10)} seconds`:`about ${Math.round(t/60)} min`};function ma(n){let{w:t,legs:e,sum:i}=eo(),s=[],r=[],o=0;e.forEach((a,l)=>{let c=o;for(let u of a.dirs)r.push([c+u.s,u]);let h=0;a.parts.forEach(u=>u.pts.forEach((d,p)=>{let m=s[s.length-1],y=m?Math.hypot(d[0]-m[0],d[1]-m[1]):0;(!m||y>.05)&&(o+=y,s.push([d[0],d[1],o,u.k==1]))})),r.push([o,{t:"Arrive at "+t.stops[i.seq[l+1]][2],stop:1}])}),ze={pts:s,marks:r,len:o,s:0,air:n,sp:n?16:4,auto:!n,v:4,pace:Us[t.pace][1],end:t.stops[i.seq[i.seq.length-1]],pause:!1,yo:0,po:0,k:0},rt.closeMenu(),rt.fade(()=>{let a=ga(0),l=ga(8);rt.P.yaw=Math.atan2(a[0]-l[0],a[1]-l[1]),rt.P.fly=!1,ze.yaw=rt.P.yaw,ba(0,{lx:0,ly:0},1)}),document.body.classList.add("tour"),oh()}function ga(n){let t=ze.pts;n=hi(n,0,ze.len);let e=ze.k;for(t[e][2]>n&&(e=0);e<t.length-2&&t[e+1][2]<n;)e++;ze.k=e;let i=t[e],s=t[e+1]||i,r=(n-i[2])/(s[2]-i[2]||1);return[i[0]+(s[0]-i[0])*r,i[1]+(s[1]-i[1])*r,s[3]]}function ba(n,t,e){let i=rt.P,s=ze;if(!s.pause){if(s.auto){let h=m0(s.s,s.marks.map(u=>u[0]));s.v+=(h-s.v)*(1-Math.exp(-n*2.5)),s.sp=s.v}s.s=Math.min(s.len,s.s+n*s.pace/3.6*s.sp*(1+(t.run||0)*2))}let r=ga(s.s),o=ga(s.s+(s.air?45:6+s.sp*.8)),a=s.s>=s.len-.5?s.end&&Math.hypot(s.end[0]-r[0],s.end[1]-r[1])>1.5?Math.atan2(r[0]-s.end[0],r[1]-s.end[1]):s.yaw:Math.atan2(r[0]-o[0],r[1]-o[1]),l=(a-s.yaw+Math.PI*3)%(Math.PI*2)-Math.PI;s.yaw+=e?l:l*(1-Math.exp(-n*(s.air?1.6:2.2+s.sp*.2))),s.yo=(s.yo-t.lx*2.2*n)*(t.lx?1:Math.exp(-n*.9)),s.po=hi((s.po-t.ly*1.4*n)*(t.ly?1:Math.exp(-n*.9)),-1,1.1),i.yaw=s.yaw+s.yo,i.pitch=(s.air?-.62:-.03)+s.po;let c=rt.terr(r[0],r[1]);if(s.air){i.x=r[0]+Math.sin(s.yaw)*48,i.z=r[1]+Math.cos(s.yaw)*48;let h=c+52;i.y=e?h:i.y+(h-i.y)*(1-Math.exp(-n*2)),i.fly=!0}else{i.x=r[0],i.z=r[1];let h=r[2]?.9:c+.04;i.y=e?h:i.y+(h-i.y)*(1-Math.exp(-n*9)),i.fly=!1,i.vx=s.pause?0:1.2,i.vz=0,i.bob+=s.pause?0:n*2.2,i.ground=!0}((s.f=(s.f||0)+1)%8==0||e)&&oh(),s.s>=s.len&&!s.pause&&(s.pause=!0,oh())}function oh(){let n=ze,t=$e("#tour");if(!n)return;let e=n.marks.find(a=>a[0]>n.s+1),i=[...n.marks].reverse().find(a=>a[0]<=n.s+1),s=n.len-n.s,r=e&&e[0]-n.s<Math.max(25,n.sp*6),o=r?n.marks[n.marks.indexOf(e)+1]:e;$e("#tnow").textContent=n.s>=n.len?"You have arrived":r?e[1].t:i?i[1].t:"",$e("#tnext").textContent=n.s>=n.len?"":o?`Then in ${Ri(o[0]-n.s)}: ${o[1].t}`:"",$e("#tleft").textContent=`${Ri(s)} to go`,$e("#tsp").textContent=n.pause?"Paused":n.auto?"Quick, slower at turns":n.sp+"\xD7 walking speed",$e("#tbar i").style.width=n.s/n.len*100+"%"}function ds(n){let t=ze;if(!t)return;let e=[1,2,4,8,16,32];if(n=="pause"&&(t.s>=t.len&&(t.s=0,t.k=0),t.pause=!t.pause),(n=="slow"||n=="fast")&&(t.auto?(t.auto=!1,t.sp=n=="slow"?4:16):t.sp=e[hi(e.indexOf(t.sp)+(n=="slow"?-1:1),0,5)]),n=="air"&&(t.air=!t.air,t.auto=!t.air,t.sp=t.air?16:4,t.v=4,t.yo=t.po=0,ba(0,{lx:0,ly:0},1)),n=="back"&&(t.s=Math.max(0,([...t.marks].reverse().find(i=>i[0]<t.s-6)||[0])[0]),t.k=0),n=="next"&&(t.s=(t.marks.find(i=>i[0]>t.s+3)||[t.len])[0]),n=="stop"){let i=ga(t.s);ze=null,document.body.classList.remove("tour"),rt.P.pitch=0,rt.place(i[0],i[1],null),rt.toast("Preview ended. Carry on from here");return}oh()}var Wb={from:lh,to:l0,get j(){return pn},get recent(){return to},ask:()=>bn,tab:()=>Xe,lasts:g0},Xb={W:ni,add:_a,calc:yn,get sum(){return ye},get legs(){return cr},get walks(){return Le},shortest:c0,places:()=>Xi,search:n=>(Fs=n,Df()),startTour:ma,show:()=>Hn,R:Sf,shown:()=>no,setCur:n=>{Vn=n}};function fh(n){if(n.stops=n.stops.filter(i=>rt.inside(i[0],i[1])),!n.stops.length){rt.toast("That walk is outside this map");return}let t=JSON.stringify(n.stops),e=Le.findIndex(i=>JSON.stringify(i.stops)==t);if(e>=0)Vn=e;else{let i=n.name,s=2;for(;Le.some(r=>r.name==i);)i=n.name+" "+s++;n.name=i,Le.length==1&&!Le[0].stops.length&&(Le=[]),Le.push(n),Vn=Le.length-1}yn(),Xe="walk",We(),ya(),rt.toast(n.name+" is ready under Map, Walk")}function dh(n,t){for(let[e,i]of ei.pas)for(let s=0;s<e.length-2;s+=2){let r=e[s]/10,o=e[s+1]/10,a=e[s+2]/10-r,l=e[s+3]/10-o,c=hi(((n-r)*a+(t-o)*l)/(a*a+l*l||1),0,1);if(Math.hypot(r+a*c-n,o+l*c-t)<i/2+4)return!0}return!1}function qf(n,t){for(let e of lr){let i=e._o;e.classList.toggle("gone",!!n&&i&&e._p==n),e.classList.toggle("cand",!!t&&i&&e._p==t)}}var Yf=()=>no.map(n=>[n[0],n[1][0]]),$f=n=>{let t=no.find(e=>n(e[3]));return t?t[0]:null};var ro=[.56,.51,.43],te=[.68,.64,.56],Ee=[.34,.37,.4],Pi=[.17,.18,.2],x0=[.24,.44,.37],ph=[.36,.19,.14],Ge=[.8,.55,.13],Os=[.045,.045,.05],Wn=[.8,.8,.76],mh=[.09,.2,.48],gn=[.45,.44,.4],gh=(n,t)=>n/2/Math.cos(Math.PI/t);function _0(n,t,e,i){let s=[],r,o,a=[],l=v=>{let f=n.tw[v];return f?(s.length=0,o=e(f[0],f[1]),r=-f[2],f):null},c=(v,f,g)=>s.push([v,f,g]),h=(v,f)=>i(v,f[0],o,f[1],r,s.slice()),u=(v,f,g,M,b,A,I)=>{let P=new ue(Math.max(.01,gh(M,b)),gh(g,b),f-v,b,1);c(P,A,t(0,(v+f)/2,0,1,1,1,I??Math.PI/b))},d=(v,f,g,M,b,A,I)=>{let P=new ue(1,1,1,4,1).rotateY(Math.PI/4),U=P.attributes.position;for(let D=0;D<U.count;D++){let H=U.getY(D)>0,F=Math.sign(Math.round(U.getX(D)*10)),V=Math.sign(Math.round(U.getZ(D)*10));U.setXYZ(D,F*(H?g:v)/2,H?A:b,V*(H?M:f)/2)}c(P,I,t(0,0,0))},p=(v,f,g,M,b,A)=>{let I=v/f*Math.PI*2;c(b,A,new Gt().makeRotationY(I).multiply(t(0,M,g)))},m=(v,f,g,M,b,A=0,I=Os)=>{for(let P=0;P<v;P++)p(P+A,v,f,g+b/2,new jt(M,b,.16),I),p(P+A,v,f,g+b,new ue(M/2,M/2,.16,16).rotateX(Math.PI/2),I)},y=(v,f,g,M,b=0,A=mh)=>{for(let I=0;I<v;I++){p(I+b,v,f,g,new ue(M*1.1,M*1.1,.14,28).rotateX(Math.PI/2),Ge),p(I+b,v,f+.06,g,new ue(M,M,.14,28).rotateX(Math.PI/2),A);let P=A==mh?Ge:Os;p(I+b,v,f+.15,g+M*.33,new jt(M*.1,M*.72,.05),P);let U=(I+b)/v*Math.PI*2;c(new jt(M*.1,M*.55,.05),P,new Gt().makeRotationY(U).multiply(t(0,g,f+.15)).multiply(new Gt().makeRotationZ(-2.1)).multiply(t(0,M*.24,0)))}},x=(v,f,g,M,b,A,I=.5)=>{for(let P=0;P<v;P++){let U=(P+I)/v*Math.PI*2;c(new ue(b,b*1.1,M-g,8),A,t(Math.sin(U)*f,(g+M)/2,Math.cos(U)*f))}},_=(v,f,g=28)=>c(new $o(v.map(M=>new ot(M[0],M[1])),g),f,t(0,0,0)),S=(v,f,g,M,b,A=16)=>{let I=f-v;_([[g*.82,v],[g,v+I*.18],[g*.97,v+I*.34],[g*.72,v+I*.56],[g*.42,v+I*.76],[M,f]],b,A)},R=(v,f,g=1)=>{c(new ue(.05*g,.11*g,f-v,6),Ee,t(0,(v+f)/2,0)),c(new On(.38*g,12,8),Ge,t(0,v+(f-v)*.35,0)),c(new jt(1.1*g,.5*g,.07),Ge,t(.1,f-.1,0))},w=(v,f,g,M=te)=>{u(f,f+.25,v,v,g,M),u(f+.85,f+1.05,v,v,g,M);let b=gh(v,g)*.965,A=g*4;for(let I=0;I<g;I++)for(let P=0;P<4;P++){let U=(I+.5)/g*6.2832,D=(I+1.5)/g*6.2832,H=P/4;c(new jt(.14,.7,.14),M,t(Math.sin(U)*b*(1-H)+Math.sin(D)*b*H,f+.55,Math.cos(U)*b*(1-H)+Math.cos(D)*b*H))}},C;if(C=l("wester")){u(39.6,40.7,12.4,12.4,4,te),w(12,40.7,4),u(40.5,51.4,9.4,9.4,4,ro);for(let v of[-1,1])for(let f of[-1,1])c(new ue(.55,.6,10.3,12),te,t(v*4.85,45.9,f*4.85));m(4,4.72,41.8,3.3,6.4),u(51.2,52.3,11.2,11.2,4,te),w(10.6,52.3,4),u(52.2,62.6,7.9,7.7,4,gn);for(let v of[-1,1])for(let f of[-1,1])c(new ue(.42,.46,9.2,10),te,t(v*4.1,57,f*4.1));y(4,3.98,60,1.75),m(4,3.96,53.2,2.4,3.6),u(62.4,63.6,9.2,9.2,4,Ee),u(63.6,65,7.6,6,8,Ee),u(64.5,71.4,4.7,4.6,8,gn),x(8,2.85,64.8,71.2,.24,te),m(8,2.36,65.6,1.1,3.6),u(71.2,72.2,6.6,6.4,8,Ee),u(72.2,73.4,5.4,3.6,8,Ee),u(73,77.2,2.7,2.7,8,gn),x(8,1.6,73.2,77.2,.14,te),u(77.1,77.6,4.1,4.1,8,Ge),_([[1.75,77.6],[2.35,78.6],[2.5,79.6],[2.2,80.7],[1.4,81.6],[.4,82.1]],mh,24);for(let v=0;v<8;v++){let f=v*Math.PI/4;for(let[g,M]of[[2.2,78.3],[2.55,79.5],[2.25,80.7],[1.4,81.6]])c(new On(.2,8,6),Ge,t(Math.sin(f)*g,M,Math.cos(f)*g))}c(new On(.62,14,10),Ge,t(0,82.6,0)),R(82.8,86.6,1.1),h("wester",C)}(C=l("oude"))&&(u(29.7,30.7,10.6,10.6,4,te),w(10,30.7,4),u(30.5,40.6,7.7,7.5,8,ro),m(8,3.86,31.6,1.5,4.2),y(4,3.95,38.6,1.35),u(40.4,41.3,8.9,8.9,8,te),u(41.3,43.4,8,5.6,8,Ee),u(43.2,49.4,4,4,8,gn),x(8,2.55,43.4,49.4,.24,te),m(8,2.03,43.8,1,3.4),u(49.2,49.9,6.2,6.2,8,Ee),S(49.9,54.6,2.75,1,Ee),u(54.4,58.6,1.9,1.8,8,gn),x(8,1.2,54.6,58.6,.1,te),u(58.5,58.9,2.9,2.9,8,Ee),S(58.9,61.8,1.25,.2,Ee),R(61.6,67),h("oude",C));for(let v of["nic1","nic2"])if(C=l(v)){u(32.6,33.4,6.9,6.9,4,te);for(let f=0;f<4;f++){let g=new ue(.01,2.2,3.4,4).rotateY(Math.PI/4);g.scale(1,1,.35),p(f,4,2.9,35,g,ph),p(f,4,3.55,34.2,new ue(.75,.75,.1,16).rotateX(Math.PI/2),Os)}u(33.4,37,6.4,5.2,4,Pi),u(36.6,50.4,5.3,.25,8,Pi);for(let f of[-1,1])for(let g of[-1,1])u(33.4,38,0,0,4,Pi);c(new On(.3,8,6),Ge,t(0,50.6,0)),c(new jt(.14,2.4,.14),Ge,t(0,51.8,0)),c(new jt(1.1,.14,.14),Ge,t(0,52.2,0)),h(v,C)}if(C=l("nicd")){u(36.4,37.4,14.6,14.6,8,te),_([[6.7,37.3],[6.9,38.4],[6.65,40.6],[5.9,43],[4.6,45.2],[2.9,46.9],[1.9,47.5]],Pi,8);for(let v=0;v<8;v++){let f=v/8*6.2832;for(let[g,M]of[[6.8,39.2],[6.1,42.4],[4.4,45.4]])c(new On(.2,6,5),Ge,t(Math.sin(f)*g,M,Math.cos(f)*g))}m(8,6.55,38.6,1.1,1.2,.5),u(47.3,48,4.6,4.6,8,te),u(47.8,51.6,2.8,2.7,8,ro),m(8,1.42,48.3,.7,1.9),x(8,1.75,48,51.6,.14,te),u(51.5,52,4.2,4.2,8,te),S(52,55,1.7,.2,Pi,8),c(new On(.42,10,8),Ge,t(0,55.3,0)),c(new jt(.2,2.9,.2),Ge,t(0,57,0)),c(new jt(1.5,.2,.2),Ge,t(0,57.5,0)),h("nicd",C)}for(let v of["cs1","cs2"])if(C=l(v)){let f=C[3],g=C[4];d(f+.9,g+.9,f+.9,g+.9,25.5,26.4,te),d(f+.7,g+.7,f*.42,g*.3,26.4,33.6,Pi),d(f*.42+.3,g*.3+.3,f*.42+.3,g*.3+.3,33.5,33.9,Ge);for(let M of[-1,1]){c(new ue(.05,.16,2.4,6),Ge,t(M*f*.19,35,0));for(let b of[-1,1])c(new ue(.02,.5,2.6,8),Pi,t(M*(f/2+.1),27.6,b*(g/2+.1)))}for(let M=0;M<4;M++){let b=(M%2?f:g)/2+.12;y(1,0,0,.001),s.splice(-4);let A=M*Math.PI/2,I=new Gt().makeRotationY(A);for(let[P,U,D]of[[2.25,0,Ge],[2.02,.08,v=="cs1"?[.88,.87,.82]:[.88,.87,.82]]])c(new ue(P,P,.16,32).rotateX(Math.PI/2),D,I.clone().multiply(t(0,21.6,b+U)));for(let[P,U]of[[1.6,.4],[1.15,-1.9]])c(new jt(.16,P,.06),Os,I.clone().multiply(t(0,21.6,b+.2)).multiply(new Gt().makeRotationZ(U)).multiply(t(0,P*.42,0)))}h(v,C)}for(let v of["rij1","rij2"])if(C=l(v)){let f=C[3],g=C[4];d(f+.9,g+.9,f+.9,g+.9,33.4,34.3,te),d(f+.6,g+.6,f*.42,g*.1,34.3,50,Pi),d(f*.42+.3,.7,f*.42+.3,.7,49.8,50.4,Ge);for(let M of[-1,1]){c(new ue(.05,.22,4.2,6),Ge,t(M*f*.21,52.3,0)),c(new On(.3,8,6),Ge,t(M*f*.21,52,0));for(let b of[-1,1]){let A=new ue(.02,1.5,3,4).rotateY(Math.PI/4);c(new jt(1.7,2.4,1.2),te,t(M*f*.2,36.4,b*(g/2-.55))),c(A,Pi,t(M*f*.2,38.9,b*(g/2-.55),.85,.8,.7)),c(new jt(.9,1.4,.1),Os,t(M*f*.2,36.5,b*(g/2+.08))),c(new ue(.02,.75,4.4,8),Pi,t(M*(f/2),36.4,b*(g/2)))}}h(v,C)}for(let v of["rijs1","rijs2","rijs3","rijs4"])if(C=l(v)){let f=C[3],g=C[4];d(f+.7,g+.7,f+.7,g+.7,30.4,31.2,te),d(f+.5,g+.5,f*.32,g*.08,31.2,42,Pi),d(f*.32+.2,.5,f*.32+.2,.5,41.9,42.3,Ge);for(let M of[-1,1])c(new ue(.04,.16,2.6,6),Ge,t(M*f*.16,43.4,0));h(v,C)}if(C=l("paleis")){u(29.8,33,10.6,10.6,4,ro),u(33,33.8,11.4,11.4,8,te),u(33.6,40.4,7.4,7.4,8,ro),m(8,3.75,34.4,1.6,3.8),x(16,4.7,33.8,40.3,.34,te),u(40.2,41.3,11,11,16,te),_([[5,41.2],[4.95,42.4],[4.4,44.3],[3.3,46],[1.9,47.1],[1.4,47.3]],Ee,32);for(let g=0;g<8;g++){let M=g*Math.PI/4;c(new ue(.55,.55,.3,14).rotateX(Math.PI/2),Os,new Gt().makeRotationY(M).multiply(t(0,43.2,4.72)))}u(47.2,47.7,3.6,3.6,8,te),u(47.6,50.6,2,2,8,gn),x(8,1.3,47.7,50.6,.12,te),u(50.5,50.9,3.2,3.2,8,te),S(50.9,52.8,1.2,.15,Ee),c(new ue(.05,.1,2.6,6),Ee,t(0,53.6,0));let v=new jt(2,.45,.5,6,1,1),f=v.attributes.position;for(let g=0;g<f.count;g++){let M=f.getX(g);f.setY(g,f.getY(g)+M*M*.28),f.setZ(g,f.getZ(g)*(1-.5*Math.abs(M)))}c(v,Ge,t(0,55,0));for(let g of[-.5,.15,.7])c(new jt(.06,1.6-Math.abs(g-.15)*.6,.06),Ge,t(g,55.9,0));for(let g of[-.5,.15])c(new jt(.5,.55,.05),Ge,t(g,56.1,0));h("paleis",C)}if((C=l("munt"))&&(u(13,13.9,6.6,6.6,8,te),w(6.2,13.9,8),u(13.6,19.6,4.8,4.7,8,ph),m(8,2.43,14.2,.9,1.8),y(4,2.5,17.7,1.25,0,mh),u(19.4,20.2,6,6,8,te),u(20.2,21.2,5.2,4,8,Ee),u(21,26.2,2.6,2.6,8,gn),x(8,1.75,21.2,26.2,.2,te),u(26,26.6,4.6,4.6,8,Ee),S(26.6,29.4,1.95,.8,Ee),u(29.2,32,1.4,1.4,8,gn),x(8,.92,29.4,32,.09,te),u(31.9,32.3,2.3,2.3,8,Ee),S(32.3,36,.95,.1,Ee),R(35.6,40.5,.9),h("munt",C)),(C=l("montel"))&&(u(20.4,21.3,10.8,10.8,8,te),w(10.4,21.3,8),u(21.1,27,7,6.9,8,ph),m(8,3.52,21.8,1.2,2.2),y(4,3.6,25.5,1.3),u(26.8,27.6,8.2,8.2,8,te),u(27.6,29,7.2,5,8,Ee),u(28.8,33.6,3.4,3.4,8,gn),x(8,2.25,29,33.6,.22,te),u(33.4,34,5.4,5.4,8,Ee),S(34,37.2,2.3,.8,Ee),u(37,39.6,1.5,1.5,8,gn),x(8,.95,37.2,39.6,.09,te),u(39.5,39.9,2.4,2.4,8,Ee),S(39.9,42.6,1,.12,Ee),R(42.2,46.5,.9),h("montel",C)),C=l("luther")){u(21.4,22.4,26.6,26.6,24,te),_([[12.7,22.3],[12.6,24],[11.9,26.6],[10.4,29.2],[8.1,31.6],[5.4,33.5],[3.2,34.4]],x0,48);for(let v=0;v<24;v++){let f=v/24*6.2832;for(let[g,M,b,A]of[[12.72,22.5,11.95,26.6],[11.95,26.6,8.15,31.6],[8.15,31.6,3.3,34.4]]){let I=b-g,P=A-M,U=Math.hypot(I,P);c(new jt(.22,U,.18),[.3,.52,.44],new Gt().makeRotationY(f).multiply(t(0,(M+A)/2,(g+b)/2+.03)).multiply(new Gt().makeRotationX(Math.atan2(I,P))))}}u(34.2,35.2,7,7,8,te),u(35,40.6,4.6,4.6,8,gn),m(8,2.33,35.6,1.3,3),x(8,2.85,35.2,40.6,.22,te),u(40.4,41.2,6.8,6.8,8,te),_([[2.9,41.1],[2.7,42.3],[1.7,43.6],[.3,44.4]],x0,24),R(44.2,47.4,1),h("luther",C)}if(C=l("zuider")){u(30.4,31.4,11.4,11.4,4,te),w(10.9,31.4,4),u(31.2,40.6,7.9,7.9,4,ro);for(let v of[-1,1])for(let f of[-1,1])c(new ue(.5,.55,8.9,12),te,t(v*4.3,36,f*4.3));m(4,3.97,32.4,2.9,5),u(40.4,41.5,9.8,9.8,4,te),u(41.4,47,6.2,6.2,4,gn),y(4,3.12,44.4,1.8),u(46.8,47.7,7.6,7.6,4,Ee),u(47.7,48.8,6,4.6,8,Ee),u(48.6,54,3.1,3.1,8,gn),x(8,2.05,48.8,54,.22,te),u(53.8,54.4,5,5,8,Ee),S(54.4,58,2.1,.6,Ee),u(57.8,60.4,1.1,1.1,8,gn),S(60.2,63.4,.95,.12,Ee),R(63,68,1),h("zuider",C)}if(C=l("gooyer")){r=.62;let v=[.17,.23,.16];u(-1.5,7.2,11.2,10.6,8,ph),m(4,5.35,.1,1.9,2.4,0,v);for(let g=0;g<8;g++)p(g,8,5.32,4.4,new jt(1,1.5,.12),te);u(7.1,7.4,16.4,16.4,8,gn),u(8.25,8.4,16.3,16.3,8,Wn),s.pop();for(let g=0;g<8;g++){let M=(g+.5)/8*6.2832,b=(g+1.5)/8*6.2832,A=gh(16.2,8),I=Math.sin(M)*A,P=Math.cos(M)*A,U=Math.sin(b)*A,D=Math.cos(b)*A,H=Math.hypot(U-I,D-P),F=Math.atan2(-(D-P),U-I);for(let V of[7.85,8.35])c(new jt(H,.09,.09),Wn,t((I+U)/2,V,(P+D)/2,1,1,1,F));c(new jt(.12,1.1,.12),Wn,t(I,7.9,P)),c(new jt(.18,4.4,.18),gn,new Gt().makeTranslation(I*.84,5.3,P*.84).multiply(new Gt().makeRotationFromEuler(new Kn(P*.075,0,-I*.075))))}u(7.3,20.2,9.8,6,8,v);for(let g of[11,15.4])for(let M=0;M<4;M++)p(M,4,g==11?4.45:3.8,g,new jt(.8,1.2,.12),Wn);u(20,20.6,6.7,6.7,16,Wn);let f=new On(1,18,10,0,6.2832,0,1.62);c(f,[.23,.19,.13],t(0,20.5,-.2,3.25,3.6,4.1)),c(new ue(.38,.38,2.6,10).rotateX(Math.PI/2),Os,t(0,22,4.3));for(let g=0;g<4;g++){let M=new Gt().makeTranslation(0,22,5.45).multiply(new Gt().makeRotationZ(g*Math.PI/2+.42)),b=(A,I,P,U,D)=>c(A,I,M.clone().multiply(t(P,U,D)));b(new jt(.34,13.3,.3),[.42,.12,.09],0,6.65,0);for(let A=0;A<16;A++)b(new jt(2.1,.07,.07),gn,.95,2.2+A*.72,.02);for(let A of[.75,1.35,1.98])b(new jt(.07,10.9,.07),gn,A,7.6,.02);b(new jt(.5,11,.05),[.62,.6,.54],-.35,7.6,0)}for(let g of[-1,1])c(new jt(.2,15,.2),Wn,new Gt().makeTranslation(g*1.4,14.6,-6.6).multiply(new Gt().makeRotationX(.36)));h("gooyer",C)}if(C=l("magere")){for(let v of[-1,1]){let f=v*8.2;for(let g of[-1,1])c(new jt(.5,7.6,.5),Wn,t(f,3.8,g*3.1)),c(new jt(.24,3,.24),Wn,new Gt().makeTranslation(f+v*.9,6.1,g*3.1).multiply(new Gt().makeRotationZ(-v*.7))),c(new jt(13.6,.44,.32),Wn,new Gt().makeTranslation(f-v*.6,8,g*2.45).multiply(new Gt().makeRotationZ(0))),c(new jt(.07,7.4,.07),Os,t(f-v*7.1,4.2,g*2.45));c(new jt(.44,.5,7.2),Wn,t(f,7.45,0)),c(new jt(.3,.34,5.1),Wn,t(f-v*7.1,8,0)),c(new jt(1.5,.75,5.3),Wn,t(f+v*5.4,8,0)),c(new jt(.2,.24,5),Wn,t(f-v*3.4,8,0));for(let g=0;g<9;g++)c(new On(.12,6,5),[.94,.86,.62],t(f,7.05,-2.8+g*.7))}for(let v of[-1,1])for(let f of[-1,1])c(new jt(26,.1,.1),Wn,t(f*13.4,1.15,v*4.1));h("magere",C)}}function v0(n){let t=(i,s,r,o,a)=>[new jt(i,s,r),o,a],e=[t(1,1.05,1,[1,.4,.4],n(0,-.42,0)),t(1.005,.12,1.03,[.5,.46,.4],n(0,.1,0)),t(.86,2.25,.84,[.2,1,.2],n(-.02,1.25,0)),t(.9,.12,.92,[.16,.16,.17],n(-.02,2.42,0)),t(.1,.35,.4,[.25,.22,.2],n(.18,2.6,.08))];for(let i of[-1,1])for(let s=0;s<5;s++){let r=-.36+s*.17;if(s==3&&i==1){e.push(t(.055,1.75,.012,[.3,.1,.07],n(r,1.05,i*.424)));continue}e.push(t(.115,1,.01,[.72,.7,.64],n(r,1.45,i*.423)),t(.1,.86,.012,[.2,.2,1],n(r,1.45,i*.425)))}return e.push(t(.012,1,.5,[.2,.2,1],n(.412,1.4,0))),e}var qe=n=>document.querySelector(n),oo=document.body.classList,jf=(n,t,e)=>Math.min(e,Math.max(t,n)),$i=(n,t)=>{try{if(t===void 0)return localStorage.getItem(n);localStorage.setItem(n,t)}catch{return null}},Me={sx:0,sy:0,run:0,dx:0,dy:0,up:0,dn:0},ui=null,fi=null,hr=null,b0=()=>!!fi&&fi.far;function ao(n){oo.contains("tch")!=n&&(oo.toggle("tch",n),n||(ui=fi=null,Me.sx=Me.sy=Me.run=Me.up=Me.dn=0,M0()),hr.changed(n))}var M0=()=>{let n=qe("#base");n.style.left=n.style.top="",n.classList.remove("on","run"),qe("#knob").style.transform="translate(-50%,-50%)"};function y0(n){oo.toggle("bare",n),$i("ams-bare",n?"1":"0"),qe("#eye").setAttribute("aria-label",n?"Show the controls":"Hide the controls")}var Jf=n=>{qe("#help").classList.toggle("on",n),n||$i("ams-help","1")};function S0(n){hr=n;let t=qe("#pad"),e=qe("#base"),i=qe("#knob");y0($i("ams-bare")=="1"),n.phone&&(oo.add("phone"),ao(!0),!$i("ams-help")&&!n.quiet&&Jf(!0)),addEventListener("pointerdown",o=>{o.pointerType=="touch"?ao(!0):o.pointerType=="mouse"&&!n.phone&&ao(!1)},!0),t.addEventListener("pointerdown",o=>{o.preventDefault(),t.setPointerCapture(o.pointerId);let a={id:o.pointerId,x:o.clientX,y:o.clientY,x0:o.clientX,y0:o.clientY,t:performance.now(),far:!1};o.clientX<innerWidth*.42&&o.clientY>innerHeight*.35&&!ui&&!n.touring()?ui=a:fi||(fi=a)}),t.addEventListener("pointermove",o=>{let a=ui&&o.pointerId==ui.id?ui:fi&&o.pointerId==fi.id?fi:null;if(!a)return;let l=o.clientX-a.x0,c=o.clientY-a.y0,h=Math.hypot(l,c);if(!a.far&&h>9&&(a.far=!0,a==ui?(e.style.left=a.x0+"px",e.style.top=a.y0+"px",e.classList.add("on")):(a.x=o.clientX,a.y=o.clientY)),!!a.far)if(a==ui){let d=Math.min(h,70.2),p=h?d/h:0,m=jf((h-6)/46,0,1);Me.sx=l/h*m,Me.sy=c/h*m,Me.run=jf((h-52)/(52*.35),0,1),i.style.transform=`translate(calc(-50% + ${l*p}px),calc(-50% + ${c*p}px))`,e.classList.toggle("run",Me.run>.3)}else Me.dx+=o.clientX-a.x,Me.dy+=o.clientY-a.y,a.x=o.clientX,a.y=o.clientY});let s=o=>{let a=ui&&o.pointerId==ui.id,l=a?ui:fi&&o.pointerId==fi.id?fi:null;l&&(a?(ui=null,Me.sx=Me.sy=Me.run=0,M0()):fi=null,!l.far&&o.type=="pointerup"&&performance.now()-l.t<350&&n.tap(l.x0,l.y0))};t.addEventListener("pointerup",s),t.addEventListener("pointercancel",s);let r=(o,a)=>{let l=qe(o);l.addEventListener("pointerdown",c=>{c.preventDefault(),l.setPointerCapture(c.pointerId),a(1)});for(let c of["pointerup","pointercancel","lostpointercapture"])l.addEventListener(c,()=>a(0))};r("#tup",o=>Me.up=o),r("#tdn",o=>Me.dn=o),qe("#tfly").onclick=()=>n.fly(),qe("#near").onclick=()=>n.info(),qe("#card").onclick=()=>n.info(),qe("#eye").onclick=()=>y0(!oo.contains("bare")),qe("#thelp").onclick=()=>Jf(!0),qe("#helpx").onclick=()=>Jf(!1);for(let o of["gesturestart","gesturechange","dblclick"])document.addEventListener(o,a=>a.preventDefault(),{passive:!1});document.addEventListener("contextmenu",o=>{oo.contains("tch")&&o.preventDefault()}),Kf("1"),addEventListener("pagehide",()=>Kf("0")),document.addEventListener("visibilitychange",()=>Kf(document.hidden?"0":"1")),qe("#repx").onclick=()=>qe("#repbox").classList.remove("on"),qe("#repc").onclick=async()=>{let o=qe("#rep").textContent;try{await navigator.clipboard.writeText(o),qe("#repc").textContent="Copied"}catch{let l=document.createRange();l.selectNodeContents(qe("#rep"));let c=getSelection();c.removeAllRanges(),c.addRange(l),qe("#repc").textContent="Press and hold to copy"}setTimeout(()=>qe("#repc").textContent="Copy",2500)}}function w0(n,t,e,i,s){(Me.sx||Me.sy)&&(t.mx=Me.sx,t.my=Me.sy,t.run=Math.max(t.run,Me.run)),Me.up&&(t.up=1),Me.dn&&(t.dn=1),(Me.dx||Me.dy)&&(i?(t.lx=Me.dx*.0058/2.2/Math.max(e,.008),t.ly=Me.dy*.0058/1.4/Math.max(e,.008)):(n.yaw+=Me.dx*.0058,n.pitch=jf(n.pitch+Me.dy*.0058*(s?-1:1),-1.5,1.5)),Me.dx=Me.dy=0)}var nn={t:0,n:0,slow:0,worst:0,fps:[],crash:+($i("ams-crash")||0)},Qf="",Kf=n=>$i("ams-run",n);$i("ams-run")=="1"&&(nn.crash++,$i("ams-crash",nn.crash),Qf=$i("ams-last")||"");function T0(n){if(n>1e3){nn.t=nn.n=0;return}if(nn.t+=n,nn.n++,n>50&&nn.slow++,nn.worst=Math.max(nn.worst,n),nn.t>1e3){nn.fps.push(Math.round(nn.n*1e3/nn.t)),nn.fps.length>1800&&nn.fps.shift(),nn.t=nn.n=0;let t=hr.now();$i("ams-last",`${t.street}, ${t.fly?"flying":"walking"}, ${t.tiles} tiles, ${t.tris}M`)}}function A0(){let n=[...nn.fps].sort((i,s)=>i-s),t=hr.stats(),e=i=>n.length?n[Math.floor((n.length-1)*i)]:"-";qe("#rep").textContent=`Amsterdam ${hr.build}, ${hr.phone?"phone":"computer"} settings
Screen ${innerWidth}x${innerHeight} @${devicePixelRatio}, ${hr.home?"own window":"browser tab"}
GPU ${t.gpu}
Load ${t.load}s
Speed: usual ${e(.5)} fps, low ${e(.05)} fps, worst frame ${Math.round(nn.worst)} ms, stutters ${nn.slow}, over ${n.length}s
Now: ${t.street}, ${t.fly?"flying":"walking"}, ${t.tris}M triangles, ${t.tiles} tiles, sharpness ${t.px}x, ${t.q}, reach ${t.dk}
Unexpected restarts: ${nn.crash}${Qf?" (last at "+Qf+")":""}
${navigator.userAgent}`,qe("#repbox").classList.add("on")}var od={};qa(od,{bring:()=>sd,close:()=>wa,decode:()=>_h,encode:()=>L0,gpx:()=>D0,link:()=>nd,received:()=>rd,send:()=>id});var lo=function(n,t){let s=n,r=Ma[t],o=null,a=0,l=null,c=[],h={},u=function(f,g){a=s*4+17,o=(function(M){let b=new Array(M);for(let A=0;A<M;A+=1){b[A]=new Array(M);for(let I=0;I<M;I+=1)b[A][I]=null}return b})(a),d(0,0),d(a-7,0),d(0,a-7),y(),m(),_(f,g),s>=7&&x(f),l==null&&(l=w(s,r,c)),S(l,g)},d=function(f,g){for(let M=-1;M<=7;M+=1)if(!(f+M<=-1||a<=f+M))for(let b=-1;b<=7;b+=1)g+b<=-1||a<=g+b||(0<=M&&M<=6&&(b==0||b==6)||0<=b&&b<=6&&(M==0||M==6)||2<=M&&M<=4&&2<=b&&b<=4?o[f+M][g+b]=!0:o[f+M][g+b]=!1)},p=function(){let f=0,g=0;for(let M=0;M<8;M+=1){u(!0,M);let b=ks.getLostPoint(h);(M==0||f>b)&&(f=b,g=M)}return g},m=function(){for(let f=8;f<a-8;f+=1)o[f][6]==null&&(o[f][6]=f%2==0);for(let f=8;f<a-8;f+=1)o[6][f]==null&&(o[6][f]=f%2==0)},y=function(){let f=ks.getPatternPosition(s);for(let g=0;g<f.length;g+=1)for(let M=0;M<f.length;M+=1){let b=f[g],A=f[M];if(o[b][A]==null)for(let I=-2;I<=2;I+=1)for(let P=-2;P<=2;P+=1)I==-2||I==2||P==-2||P==2||I==0&&P==0?o[b+I][A+P]=!0:o[b+I][A+P]=!1}},x=function(f){let g=ks.getBCHTypeNumber(s);for(let M=0;M<18;M+=1){let b=!f&&(g>>M&1)==1;o[Math.floor(M/3)][M%3+a-8-3]=b}for(let M=0;M<18;M+=1){let b=!f&&(g>>M&1)==1;o[M%3+a-8-3][Math.floor(M/3)]=b}},_=function(f,g){let M=r<<3|g,b=ks.getBCHTypeInfo(M);for(let A=0;A<15;A+=1){let I=!f&&(b>>A&1)==1;A<6?o[A][8]=I:A<8?o[A+1][8]=I:o[a-15+A][8]=I}for(let A=0;A<15;A+=1){let I=!f&&(b>>A&1)==1;A<8?o[8][a-A-1]=I:A<9?o[8][15-A-1+1]=I:o[8][15-A-1]=I}o[a-8][8]=!f},S=function(f,g){let M=-1,b=a-1,A=7,I=0,P=ks.getMaskFunction(g);for(let U=a-1;U>0;U-=2)for(U==6&&(U-=1);;){for(let D=0;D<2;D+=1)if(o[b][U-D]==null){let H=!1;I<f.length&&(H=(f[I]>>>A&1)==1),P(b,U-D)&&(H=!H),o[b][U-D]=H,A-=1,A==-1&&(I+=1,A=7)}if(b+=M,b<0||a<=b){b-=M,M=-M;break}}},R=function(f,g){let M=0,b=0,A=0,I=new Array(g.length),P=new Array(g.length);for(let F=0;F<g.length;F+=1){let V=g[F].dataCount,G=g[F].totalCount-V;b=Math.max(b,V),A=Math.max(A,G),I[F]=new Array(V);for(let At=0;At<I[F].length;At+=1)I[F][At]=255&f.getBuffer()[At+M];M+=V;let q=ks.getErrorCorrectPolynomial(G),ct=Sa(I[F],q.getLength()-1).mod(q);P[F]=new Array(q.getLength()-1);for(let At=0;At<P[F].length;At+=1){let Z=At+ct.getLength()-P[F].length;P[F][At]=Z>=0?ct.getAt(Z):0}}let U=0;for(let F=0;F<g.length;F+=1)U+=g[F].totalCount;let D=new Array(U),H=0;for(let F=0;F<b;F+=1)for(let V=0;V<g.length;V+=1)F<I[V].length&&(D[H]=I[V][F],H+=1);for(let F=0;F<A;F+=1)for(let V=0;V<g.length;V+=1)F<P[V].length&&(D[H]=P[V][F],H+=1);return D},w=function(f,g,M){let b=E0.getRSBlocks(f,g),A=C0();for(let P=0;P<M.length;P+=1){let U=M[P];A.put(U.getMode(),4),A.put(U.getLength(),ks.getLengthInBits(U.getMode(),f)),U.write(A)}let I=0;for(let P=0;P<b.length;P+=1)I+=b[P].dataCount;if(A.getLengthInBits()>I*8)throw"code length overflow. ("+A.getLengthInBits()+">"+I*8+")";for(A.getLengthInBits()+4<=I*8&&A.put(0,4);A.getLengthInBits()%8!=0;)A.putBit(!1);for(;!(A.getLengthInBits()>=I*8||(A.put(236,8),A.getLengthInBits()>=I*8));)A.put(17,8);return R(A,b)};h.addData=function(f,g){g=g||"Byte";let M=null;switch(g){case"Numeric":M=Yb(f);break;case"Alphanumeric":M=$b(f);break;case"Byte":M=Zb(f);break;case"Kanji":M=Jb(f);break;default:throw"mode:"+g}c.push(M),l=null},h.isDark=function(f,g){if(f<0||a<=f||g<0||a<=g)throw f+","+g;return o[f][g]},h.getModuleCount=function(){return a},h.make=function(){if(s<1){let f=1;for(;f<40;f++){let g=E0.getRSBlocks(f,r),M=C0();for(let A=0;A<c.length;A++){let I=c[A];M.put(I.getMode(),4),M.put(I.getLength(),ks.getLengthInBits(I.getMode(),f)),I.write(M)}let b=0;for(let A=0;A<g.length;A++)b+=g[A].dataCount;if(M.getLengthInBits()<=b*8)break}s=f}u(!1,p())},h.createTableTag=function(f,g){f=f||2,g=typeof g>"u"?f*4:g;let M="";M+='<table style="',M+=" border-width: 0px; border-style: none;",M+=" border-collapse: collapse;",M+=" padding: 0px; margin: "+g+"px;",M+='">',M+="<tbody>";for(let b=0;b<h.getModuleCount();b+=1){M+="<tr>";for(let A=0;A<h.getModuleCount();A+=1)M+='<td style="',M+=" border-width: 0px; border-style: none;",M+=" border-collapse: collapse;",M+=" padding: 0px; margin: 0px;",M+=" width: "+f+"px;",M+=" height: "+f+"px;",M+=" background-color: ",M+=h.isDark(b,A)?"#000000":"#ffffff",M+=";",M+='"/>';M+="</tr>"}return M+="</tbody>",M+="</table>",M},h.createSvgTag=function(f,g,M,b){let A={};typeof arguments[0]=="object"&&(A=arguments[0],f=A.cellSize,g=A.margin,M=A.alt,b=A.title),f=f||2,g=typeof g>"u"?f*4:g,M=typeof M=="string"?{text:M}:M||{},M.text=M.text||null,M.id=M.text?M.id||"qrcode-description":null,b=typeof b=="string"?{text:b}:b||{},b.text=b.text||null,b.id=b.text?b.id||"qrcode-title":null;let I=h.getModuleCount()*f+g*2,P,U,D,H,F="",V;for(V="l"+f+",0 0,"+f+" -"+f+",0 0,-"+f+"z ",F+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',F+=A.scalable?"":' width="'+I+'px" height="'+I+'px"',F+=' viewBox="0 0 '+I+" "+I+'" ',F+=' preserveAspectRatio="xMinYMin meet"',F+=b.text||M.text?' role="img" aria-labelledby="'+C([b.id,M.id].join(" ").trim())+'"':"",F+=">",F+=b.text?'<title id="'+C(b.id)+'">'+C(b.text)+"</title>":"",F+=M.text?'<description id="'+C(M.id)+'">'+C(M.text)+"</description>":"",F+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',F+='<path d="',D=0;D<h.getModuleCount();D+=1)for(H=D*f+g,P=0;P<h.getModuleCount();P+=1)h.isDark(D,P)&&(U=P*f+g,F+="M"+U+","+H+V);return F+='" stroke="transparent" fill="black"/>',F+="</svg>",F},h.createDataURL=function(f,g){f=f||2,g=typeof g>"u"?f*4:g;let M=h.getModuleCount()*f+g*2,b=g,A=M-g;return tM(M,M,function(I,P){if(b<=I&&I<A&&b<=P&&P<A){let U=Math.floor((I-b)/f),D=Math.floor((P-b)/f);return h.isDark(D,U)?0:1}else return 1})},h.createImgTag=function(f,g,M){f=f||2,g=typeof g>"u"?f*4:g;let b=h.getModuleCount()*f+g*2,A="";return A+="<img",A+=' src="',A+=h.createDataURL(f,g),A+='"',A+=' width="',A+=b,A+='"',A+=' height="',A+=b,A+='"',M&&(A+=' alt="',A+=C(M),A+='"'),A+="/>",A};let C=function(f){let g="";for(let M=0;M<f.length;M+=1){let b=f.charAt(M);switch(b){case"<":g+="&lt;";break;case">":g+="&gt;";break;case"&":g+="&amp;";break;case'"':g+="&quot;";break;default:g+=b;break}}return g},v=function(f){f=typeof f>"u"?2:f;let M=h.getModuleCount()*1+f*2,b=f,A=M-f,I,P,U,D,H,F={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},V={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},G="";for(I=0;I<M;I+=2){for(U=Math.floor((I-b)/1),D=Math.floor((I+1-b)/1),P=0;P<M;P+=1)H="\u2588",b<=P&&P<A&&b<=I&&I<A&&h.isDark(U,Math.floor((P-b)/1))&&(H=" "),b<=P&&P<A&&b<=I+1&&I+1<A&&h.isDark(D,Math.floor((P-b)/1))?H+=" ":H+="\u2588",G+=f<1&&I+1>=A?V[H]:F[H];G+=`
`}return M%2&&f>0?G.substring(0,G.length-M-1)+Array(M+1).join("\u2580"):G.substring(0,G.length-1)};return h.createASCII=function(f,g){if(f=f||1,f<2)return v(g);f-=1,g=typeof g>"u"?f*2:g;let M=h.getModuleCount()*f+g*2,b=g,A=M-g,I,P,U,D,H=Array(f+1).join("\u2588\u2588"),F=Array(f+1).join("  "),V="",G="";for(I=0;I<M;I+=1){for(U=Math.floor((I-b)/f),G="",P=0;P<M;P+=1)D=1,b<=P&&P<A&&b<=I&&I<A&&h.isDark(U,Math.floor((P-b)/f))&&(D=0),G+=D?H:F;for(U=0;U<f;U+=1)V+=G+`
`}return V.substring(0,V.length-1)},h.renderTo2dContext=function(f,g){g=g||2;let M=h.getModuleCount();for(let b=0;b<M;b++)for(let A=0;A<M;A++)f.fillStyle=h.isDark(b,A)?"black":"white",f.fillRect(A*g,b*g,g,g)},h};lo.stringToBytes=function(n){let t=[];for(let e=0;e<n.length;e+=1){let i=n.charCodeAt(e);t.push(i&255)}return t};lo.createStringToBytes=function(n,t){let e=(function(){let s=jb(n),r=function(){let l=s.read();if(l==-1)throw"eof";return l},o=0,a={};for(;;){let l=s.read();if(l==-1)break;let c=r(),h=r(),u=r(),d=String.fromCharCode(l<<8|c),p=h<<8|u;a[d]=p,o+=1}if(o!=t)throw o+" != "+t;return a})(),i=63;return function(s){let r=[];for(let o=0;o<s.length;o+=1){let a=s.charCodeAt(o);if(a<128)r.push(a);else{let l=e[s.charAt(o)];typeof l=="number"?(l&255)==l?r.push(l):(r.push(l>>>8),r.push(l&255)):r.push(i)}}return r}};var Dn={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},Ma={L:1,M:0,Q:3,H:2},Bs={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},ks=(function(){let n=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],t=1335,e=7973,i=21522,s={},r=function(o){let a=0;for(;o!=0;)a+=1,o>>>=1;return a};return s.getBCHTypeInfo=function(o){let a=o<<10;for(;r(a)-r(t)>=0;)a^=t<<r(a)-r(t);return(o<<10|a)^i},s.getBCHTypeNumber=function(o){let a=o<<12;for(;r(a)-r(e)>=0;)a^=e<<r(a)-r(e);return o<<12|a},s.getPatternPosition=function(o){return n[o-1]},s.getMaskFunction=function(o){switch(o){case Bs.PATTERN000:return function(a,l){return(a+l)%2==0};case Bs.PATTERN001:return function(a,l){return a%2==0};case Bs.PATTERN010:return function(a,l){return l%3==0};case Bs.PATTERN011:return function(a,l){return(a+l)%3==0};case Bs.PATTERN100:return function(a,l){return(Math.floor(a/2)+Math.floor(l/3))%2==0};case Bs.PATTERN101:return function(a,l){return a*l%2+a*l%3==0};case Bs.PATTERN110:return function(a,l){return(a*l%2+a*l%3)%2==0};case Bs.PATTERN111:return function(a,l){return(a*l%3+(a+l)%2)%2==0};default:throw"bad maskPattern:"+o}},s.getErrorCorrectPolynomial=function(o){let a=Sa([1],0);for(let l=0;l<o;l+=1)a=a.multiply(Sa([1,zs.gexp(l)],0));return a},s.getLengthInBits=function(o,a){if(1<=a&&a<10)switch(o){case Dn.MODE_NUMBER:return 10;case Dn.MODE_ALPHA_NUM:return 9;case Dn.MODE_8BIT_BYTE:return 8;case Dn.MODE_KANJI:return 8;default:throw"mode:"+o}else if(a<27)switch(o){case Dn.MODE_NUMBER:return 12;case Dn.MODE_ALPHA_NUM:return 11;case Dn.MODE_8BIT_BYTE:return 16;case Dn.MODE_KANJI:return 10;default:throw"mode:"+o}else if(a<41)switch(o){case Dn.MODE_NUMBER:return 14;case Dn.MODE_ALPHA_NUM:return 13;case Dn.MODE_8BIT_BYTE:return 16;case Dn.MODE_KANJI:return 12;default:throw"mode:"+o}else throw"type:"+a},s.getLostPoint=function(o){let a=o.getModuleCount(),l=0;for(let u=0;u<a;u+=1)for(let d=0;d<a;d+=1){let p=0,m=o.isDark(u,d);for(let y=-1;y<=1;y+=1)if(!(u+y<0||a<=u+y))for(let x=-1;x<=1;x+=1)d+x<0||a<=d+x||y==0&&x==0||m==o.isDark(u+y,d+x)&&(p+=1);p>5&&(l+=3+p-5)}for(let u=0;u<a-1;u+=1)for(let d=0;d<a-1;d+=1){let p=0;o.isDark(u,d)&&(p+=1),o.isDark(u+1,d)&&(p+=1),o.isDark(u,d+1)&&(p+=1),o.isDark(u+1,d+1)&&(p+=1),(p==0||p==4)&&(l+=3)}for(let u=0;u<a;u+=1)for(let d=0;d<a-6;d+=1)o.isDark(u,d)&&!o.isDark(u,d+1)&&o.isDark(u,d+2)&&o.isDark(u,d+3)&&o.isDark(u,d+4)&&!o.isDark(u,d+5)&&o.isDark(u,d+6)&&(l+=40);for(let u=0;u<a;u+=1)for(let d=0;d<a-6;d+=1)o.isDark(d,u)&&!o.isDark(d+1,u)&&o.isDark(d+2,u)&&o.isDark(d+3,u)&&o.isDark(d+4,u)&&!o.isDark(d+5,u)&&o.isDark(d+6,u)&&(l+=40);let c=0;for(let u=0;u<a;u+=1)for(let d=0;d<a;d+=1)o.isDark(d,u)&&(c+=1);let h=Math.abs(100*c/a/a-50)/5;return l+=h*10,l},s})(),zs=(function(){let n=new Array(256),t=new Array(256);for(let i=0;i<8;i+=1)n[i]=1<<i;for(let i=8;i<256;i+=1)n[i]=n[i-4]^n[i-5]^n[i-6]^n[i-8];for(let i=0;i<255;i+=1)t[n[i]]=i;let e={};return e.glog=function(i){if(i<1)throw"glog("+i+")";return t[i]},e.gexp=function(i){for(;i<0;)i+=255;for(;i>=256;)i-=255;return n[i]},e})(),Sa=function(n,t){if(typeof n.length>"u")throw n.length+"/"+t;let e=(function(){let s=0;for(;s<n.length&&n[s]==0;)s+=1;let r=new Array(n.length-s+t);for(let o=0;o<n.length-s;o+=1)r[o]=n[o+s];return r})(),i={};return i.getAt=function(s){return e[s]},i.getLength=function(){return e.length},i.multiply=function(s){let r=new Array(i.getLength()+s.getLength()-1);for(let o=0;o<i.getLength();o+=1)for(let a=0;a<s.getLength();a+=1)r[o+a]^=zs.gexp(zs.glog(i.getAt(o))+zs.glog(s.getAt(a)));return Sa(r,0)},i.mod=function(s){if(i.getLength()-s.getLength()<0)return i;let r=zs.glog(i.getAt(0))-zs.glog(s.getAt(0)),o=new Array(i.getLength());for(let a=0;a<i.getLength();a+=1)o[a]=i.getAt(a);for(let a=0;a<s.getLength();a+=1)o[a]^=zs.gexp(zs.glog(s.getAt(a))+r);return Sa(o,0).mod(s)},i},E0=(function(){let n=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],t=function(s,r){let o={};return o.totalCount=s,o.dataCount=r,o},e={},i=function(s,r){switch(r){case Ma.L:return n[(s-1)*4+0];case Ma.M:return n[(s-1)*4+1];case Ma.Q:return n[(s-1)*4+2];case Ma.H:return n[(s-1)*4+3];default:return}};return e.getRSBlocks=function(s,r){let o=i(s,r);if(typeof o>"u")throw"bad rs block @ typeNumber:"+s+"/errorCorrectionLevel:"+r;let a=o.length/3,l=[];for(let c=0;c<a;c+=1){let h=o[c*3+0],u=o[c*3+1],d=o[c*3+2];for(let p=0;p<h;p+=1)l.push(t(u,d))}return l},e})(),C0=function(){let n=[],t=0,e={};return e.getBuffer=function(){return n},e.getAt=function(i){let s=Math.floor(i/8);return(n[s]>>>7-i%8&1)==1},e.put=function(i,s){for(let r=0;r<s;r+=1)e.putBit((i>>>s-r-1&1)==1)},e.getLengthInBits=function(){return t},e.putBit=function(i){let s=Math.floor(t/8);n.length<=s&&n.push(0),i&&(n[s]|=128>>>t%8),t+=1},e},Yb=function(n){let t=Dn.MODE_NUMBER,e=n,i={};i.getMode=function(){return t},i.getLength=function(o){return e.length},i.write=function(o){let a=e,l=0;for(;l+2<a.length;)o.put(s(a.substring(l,l+3)),10),l+=3;l<a.length&&(a.length-l==1?o.put(s(a.substring(l,l+1)),4):a.length-l==2&&o.put(s(a.substring(l,l+2)),7))};let s=function(o){let a=0;for(let l=0;l<o.length;l+=1)a=a*10+r(o.charAt(l));return a},r=function(o){if("0"<=o&&o<="9")return o.charCodeAt(0)-48;throw"illegal char :"+o};return i},$b=function(n){let t=Dn.MODE_ALPHA_NUM,e=n,i={};i.getMode=function(){return t},i.getLength=function(r){return e.length},i.write=function(r){let o=e,a=0;for(;a+1<o.length;)r.put(s(o.charAt(a))*45+s(o.charAt(a+1)),11),a+=2;a<o.length&&r.put(s(o.charAt(a)),6)};let s=function(r){if("0"<=r&&r<="9")return r.charCodeAt(0)-48;if("A"<=r&&r<="Z")return r.charCodeAt(0)-65+10;switch(r){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+r}};return i},Zb=function(n){let t=Dn.MODE_8BIT_BYTE,e=n,i=lo.stringToBytes(n),s={};return s.getMode=function(){return t},s.getLength=function(r){return i.length},s.write=function(r){for(let o=0;o<i.length;o+=1)r.put(i[o],8)},s},Jb=function(n){let t=Dn.MODE_KANJI,e=n,i=lo.stringToBytes;(function(o,a){let l=i(o);if(l.length!=2||(l[0]<<8|l[1])!=a)throw"sjis not supported."})("\u53CB",38726);let s=i(n),r={};return r.getMode=function(){return t},r.getLength=function(o){return~~(s.length/2)},r.write=function(o){let a=s,l=0;for(;l+1<a.length;){let c=(255&a[l])<<8|255&a[l+1];if(33088<=c&&c<=40956)c-=33088;else if(57408<=c&&c<=60351)c-=49472;else throw"illegal char at "+(l+1)+"/"+c;c=(c>>>8&255)*192+(c&255),o.put(c,13),l+=2}if(l<a.length)throw"illegal char at "+(l+1)},r},R0=function(){let n=[],t={};return t.writeByte=function(e){n.push(e&255)},t.writeShort=function(e){t.writeByte(e),t.writeByte(e>>>8)},t.writeBytes=function(e,i,s){i=i||0,s=s||e.length;for(let r=0;r<s;r+=1)t.writeByte(e[r+i])},t.writeString=function(e){for(let i=0;i<e.length;i+=1)t.writeByte(e.charCodeAt(i))},t.toByteArray=function(){return n},t.toString=function(){let e="";e+="[";for(let i=0;i<n.length;i+=1)i>0&&(e+=","),e+=n[i];return e+="]",e},t},Kb=function(){let n=0,t=0,e=0,i="",s={},r=function(a){i+=String.fromCharCode(o(a&63))},o=function(a){if(a<0)throw"n:"+a;if(a<26)return 65+a;if(a<52)return 97+(a-26);if(a<62)return 48+(a-52);if(a==62)return 43;if(a==63)return 47;throw"n:"+a};return s.writeByte=function(a){for(n=n<<8|a&255,t+=8,e+=1;t>=6;)r(n>>>t-6),t-=6},s.flush=function(){if(t>0&&(r(n<<6-t),n=0,t=0),e%3!=0){let a=3-e%3;for(let l=0;l<a;l+=1)i+="="}},s.toString=function(){return i},s},jb=function(n){let t=n,e=0,i=0,s=0,r={};r.read=function(){for(;s<8;){if(e>=t.length){if(s==0)return-1;throw"unexpected end of file./"+s}let l=t.charAt(e);if(e+=1,l=="=")return s=0,-1;if(l.match(/^\s$/))continue;i=i<<6|o(l.charCodeAt(0)),s+=6}let a=i>>>s-8&255;return s-=8,a};let o=function(a){if(65<=a&&a<=90)return a-65;if(97<=a&&a<=122)return a-97+26;if(48<=a&&a<=57)return a-48+52;if(a==43)return 62;if(a==47)return 63;throw"c:"+a};return r},Qb=function(n,t){let e=n,i=t,s=new Array(n*t),r={};r.setPixel=function(c,h,u){s[h*e+c]=u},r.write=function(c){c.writeString("GIF87a"),c.writeShort(e),c.writeShort(i),c.writeByte(128),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(255),c.writeByte(255),c.writeByte(255),c.writeString(","),c.writeShort(0),c.writeShort(0),c.writeShort(e),c.writeShort(i),c.writeByte(0);let h=2,u=a(h);c.writeByte(h);let d=0;for(;u.length-d>255;)c.writeByte(255),c.writeBytes(u,d,255),d+=255;c.writeByte(u.length-d),c.writeBytes(u,d,u.length-d),c.writeByte(0),c.writeString(";")};let o=function(c){let h=c,u=0,d=0,p={};return p.write=function(m,y){if(m>>>y)throw"length over";for(;u+y>=8;)h.writeByte(255&(m<<u|d)),y-=8-u,m>>>=8-u,d=0,u=0;d=m<<u|d,u=u+y},p.flush=function(){u>0&&h.writeByte(d)},p},a=function(c){let h=1<<c,u=(1<<c)+1,d=c+1,p=l();for(let S=0;S<h;S+=1)p.add(String.fromCharCode(S));p.add(String.fromCharCode(h)),p.add(String.fromCharCode(u));let m=R0(),y=o(m);y.write(h,d);let x=0,_=String.fromCharCode(s[x]);for(x+=1;x<s.length;){let S=String.fromCharCode(s[x]);x+=1,p.contains(_+S)?_=_+S:(y.write(p.indexOf(_),d),p.size()<4095&&(p.size()==1<<d&&(d+=1),p.add(_+S)),_=S)}return y.write(p.indexOf(_),d),y.write(u,d),y.flush(),m.toByteArray()},l=function(){let c={},h=0,u={};return u.add=function(d){if(u.contains(d))throw"dup key:"+d;c[d]=h,h+=1},u.size=function(){return h},u.indexOf=function(d){return c[d]},u.contains=function(d){return typeof c[d]<"u"},u};return r},tM=function(n,t,e){let i=Qb(n,t);for(let a=0;a<t;a+=1)for(let l=0;l<n;l+=1)i.setPixel(l,a,e(l,a));let s=R0();i.write(s);let r=Kb(),o=s.toByteArray();for(let a=0;a<o.length;a+=1)r.writeByte(o[a]);return r.flush(),"data:image/gif;base64,"+r},P0=lo,q2=lo.stringToBytes;var we=n=>document.querySelector(n),I0=async(n,t)=>new Uint8Array(await new Response(new Blob([n]).stream().pipeThrough(t)).arrayBuffer());async function L0(n){let t=JSON.stringify([1,n.name,n.pace,n.start,n.loop?1:0,...n.stops.map(s=>[Math.round(s[0]*10),Math.round(s[1]*10),s[2],s[3]||0])]),e=await I0(new TextEncoder().encode(t),new CompressionStream("deflate-raw")),i="";for(let s of e)i+=String.fromCharCode(s);return btoa(i).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}var td=(n,t,e,i)=>Number.isFinite(+n)?Math.min(e,Math.max(t,+n)):i,xh=(n,t)=>String(n??"").replace(/[\u0000-\u001f]/g," ").trim().slice(0,80)||t;async function _h(n){let t=String(n).match(/(?:#w=|^\s*)([\w-]{12,})\s*$/);if(!t)return null;try{let e=Uint8Array.from(atob(t[1].replace(/-/g,"+").replace(/_/g,"/")),r=>r.charCodeAt(0)),i=JSON.parse(new TextDecoder().decode(await I0(e,new DecompressionStream("deflate-raw"))));if(!Array.isArray(i)||i[0]!==1)return null;let s=i.slice(5,45).filter(r=>Array.isArray(r)&&Number.isFinite(r[0])&&Number.isFinite(r[1]));return{name:xh(i[1],"Walk"),pace:Math.round(td(i[2],0,3,1)),start:Math.round(td(i[3],0,1439,600)),loop:!!i[4],stops:s.map(r=>[r[0]/10,r[1]/10,xh(r[2],"Stop"),td(r[3],0,240,0)])}}catch{return null}}function D0(n,t){let e=new DOMParser().parseFromString(n,"application/xml"),i=u=>[...e.getElementsByTagName(u)],s=(u,d)=>u.getElementsByTagName(d)[0]?.textContent||"",r=i("wpt");if(r.length||(r=i("rtept")),!r.length)return null;let o=u=>t(+u.getAttribute("lat"),+u.getAttribute("lon")),a=r.slice(0,40).map(u=>{let d=o(u),p=s(u,"desc").match(/Stay (\d+) min/);return d&&[+d[0].toFixed(1),+d[1].toFixed(1),xh(s(u,"name").replace(/^([A-Z]|\d+) /,""),"Stop"),p?Math.min(240,+p[1]):0]}).filter(Boolean);if(!a.length)return null;let l=i("trkpt"),c=l.length&&o(l[l.length-1]),h=!!c&&a.length>1&&Math.hypot(c[0]-a[0][0],c[1]-a[0][1])<60&&Math.hypot(c[0]-a.at(-1)[0],c[1]-a.at(-1)[1])>80;return{name:xh(s(i("metadata")[0]||i("trk")[0]||e.documentElement,"name"),"Walk"),pace:1,start:600,loop:h,stops:a}}var ed=(n,t)=>{we("#sh2").textContent=n,we("#shp").textContent=t,we("#sharebox").classList.add("on"),we("#qr").style.display="none";for(let e of["#shcopy","#shsend","#shin","#shfile","#shadd"])we(e).style.display="none";we("#sherr").textContent=""},N0=async n=>{try{await navigator.clipboard.writeText(n),we("#shcopy").textContent="Copied"}catch{we("#shin").style.display="",we("#shin").value=n,we("#shin").select(),we("#shcopy").textContent="Press and hold the text to copy"}setTimeout(()=>we("#shcopy").textContent="Copy the link",2500)},nd=async n=>location.origin+location.pathname+"#w="+await L0(n);async function id(n){let t=await nd(n);ed("Send "+n.name,"");let e=we("#qr");if(t.length<1100){let i=P0(0,"L");i.addData(t),i.make();let s=i.getModuleCount(),r=Math.max(3,Math.floor(480/(s+8)));e.width=e.height=(s+8)*r;let o=e.getContext("2d");o.fillStyle="#fff",o.fillRect(0,0,e.width,e.height),o.fillStyle="#000";for(let a=0;a<s;a++)for(let l=0;l<s;l++)i.isDark(a,l)&&o.fillRect((l+4)*r,(a+4)*r,r,r);e.style.display="",we("#shp").textContent="Point the camera of the other device at this code, or send it the link."}else we("#shp").textContent="This walk is too long for a scannable code, so send the link instead.";we("#shcopy").style.display="",we("#shcopy").onclick=()=>N0(t),navigator.share&&(we("#shsend").style.display="",we("#shsend").onclick=()=>navigator.share({title:n.name,url:t}).catch(()=>{}))}function sd(n,t){ed("Bring in a walk","Paste a walk link, or choose a GPX file saved by this app.");for(let i of["#shin","#shfile","#shadd"])we(i).style.display="";we("#shin").value="";let e=()=>we("#sherr").textContent="No walk found in that. Copy the whole link and try again.";we("#shadd").onclick=async()=>{let i=await _h(we("#shin").value);if(!i||!i.stops.length)return e();wa(),n(i)},we("#shfile input").onchange=async i=>{let s=i.target.files[0];if(i.target.value="",!s)return;let r=null;try{r=D0(await s.text(),t)}catch{}if(!r){we("#sherr").textContent="No stops found in that file.";return}wa(),n(r)}}async function rd(n){ed(n.name+" has arrived","It is ready under Map, Walk. If you use the Home Screen app, that keeps its own list: copy the link, then in the app choose Walk, Bring in a walk.");let t=await nd(n);we("#shcopy").style.display="",we("#shcopy").onclick=()=>N0(t)}var wa=()=>{we("#sharebox").classList.remove("on"),we("#shin").blur()};var fd={};qa(fd,{blob:()=>cd,check:()=>co,get:()=>ld,ready:()=>hd,saveAll:()=>ud,state:()=>Mn});var Zi={"alley.json":["alley.871ac70e.json",694,"b"],"core.bin":["core.526c9afe.bin",9765862,"b"],"head.json":["head.a345bebd.json",131402,"b"],"map.jpg":["map.4212e7df.jpg",1560347,"b"],"photoG.jpg":["photoG.ff6875c8.jpg",154507,"p"],"photoGbig.jpg":["photoGbig.ee22bb90.jpg",486206,"a"],"photoL.jpg":["photoL.b395b07a.jpg",508465,"p"],"photoLbig.jpg":["photoLbig.959eb36c.jpg",1602666,"a"],"photoR.jpg":["photoR.37e6f48c.jpg",485201,"p"],"photoRbig.jpg":["photoRbig.d432e3b4.jpg",1529817,"a"],"skyL.png":["skyL.9af800df.png",2967,"b"],"skyR.png":["skyR.bd774558.png",3921,"b"],"streets.bin":["streets.c1f520fa.bin",990201,"b"],"t0_0.bin":["t0_0.2fefe068.bin",508302,"b"],"t0_1.bin":["t0_1.03ec1674.bin",709134,"b"],"t0_2.bin":["t0_2.722dc372.bin",558504,"b"],"t10_3.bin":["t10_3.298878c1.bin",323847,"b"],"t10_4.bin":["t10_4.c13cd9bd.bin",334843,"b"],"t10_5.bin":["t10_5.eae2946e.bin",228657,"b"],"t10_6.bin":["t10_6.25e5f7e8.bin",24688,"b"],"t10_7.bin":["t10_7.c6b6803b.bin",241052,"b"],"t10_8.bin":["t10_8.d22e1d00.bin",120501,"b"],"t10_9.bin":["t10_9.6d15f01f.bin",301,"b"],"t11_4.bin":["t11_4.1bfc7796.bin",258,"b"],"t11_5.bin":["t11_5.e9d6a1c0.bin",19096,"b"],"t11_6.bin":["t11_6.12e0de89.bin",308,"b"],"t11_7.bin":["t11_7.6f9fa1f4.bin",409,"b"],"t1_0.bin":["t1_0.58d68103.bin",798513,"b"],"t1_1.bin":["t1_1.242e1573.bin",650189,"b"],"t1_2.bin":["t1_2.f10f9008.bin",945242,"b"],"t1_4.bin":["t1_4.cee98007.bin",604,"b"],"t1_5.bin":["t1_5.67d9c292.bin",10439,"b"],"t1_6.bin":["t1_6.9ec1c026.bin",23733,"b"],"t1_7.bin":["t1_7.f73161fb.bin",1463,"b"],"t2_0.bin":["t2_0.5402b477.bin",975066,"b"],"t2_1.bin":["t2_1.32c2787a.bin",594467,"b"],"t2_2.bin":["t2_2.bf00a64c.bin",792891,"b"],"t2_3.bin":["t2_3.b22fd763.bin",351803,"b"],"t2_4.bin":["t2_4.19f86278.bin",700523,"b"],"t2_5.bin":["t2_5.3b44dd14.bin",748174,"b"],"t2_6.bin":["t2_6.8e8f615d.bin",800037,"b"],"t2_7.bin":["t2_7.897f189e.bin",559366,"b"],"t2_8.bin":["t2_8.316c3c96.bin",117665,"b"],"t2_9.bin":["t2_9.bdc3349f.bin",766,"b"],"t3_0.bin":["t3_0.cb641511.bin",959656,"b"],"t3_1.bin":["t3_1.1b4b877c.bin",1133924,"b"],"t3_10.bin":["t3_10.5252000e.bin",52,"b"],"t3_2.bin":["t3_2.da55efcb.bin",1081036,"b"],"t3_3.bin":["t3_3.b9fd0ad0.bin",1160779,"b"],"t3_4.bin":["t3_4.f4ca966f.bin",1366738,"b"],"t3_5.bin":["t3_5.73033f45.bin",1346431,"b"],"t3_6.bin":["t3_6.0e2bbfac.bin",857549,"b"],"t3_7.bin":["t3_7.28d3d38e.bin",520049,"b"],"t3_8.bin":["t3_8.fd6fce70.bin",694494,"b"],"t3_9.bin":["t3_9.3b9964f5.bin",391312,"b"],"t4_0.bin":["t4_0.a74a2aaa.bin",837842,"b"],"t4_1.bin":["t4_1.e97cbba5.bin",785317,"b"],"t4_10.bin":["t4_10.f3b4a11a.bin",2416,"b"],"t4_2.bin":["t4_2.82c42bde.bin",1706509,"b"],"t4_3.bin":["t4_3.258a9989.bin",1787055,"b"],"t4_4.bin":["t4_4.bd5d178b.bin",1799687,"b"],"t4_5.bin":["t4_5.1424bcdc.bin",1697928,"b"],"t4_6.bin":["t4_6.220350c5.bin",1616182,"b"],"t4_7.bin":["t4_7.bc42d0b5.bin",887112,"b"],"t4_8.bin":["t4_8.086523b0.bin",512422,"b"],"t4_9.bin":["t4_9.99518d4d.bin",134762,"b"],"t5_1.bin":["t5_1.708e4207.bin",554004,"b"],"t5_10.bin":["t5_10.182901e1.bin",19951,"b"],"t5_2.bin":["t5_2.abd766ba.bin",1665956,"b"],"t5_3.bin":["t5_3.a4c8851b.bin",1843695,"b"],"t5_4.bin":["t5_4.29a4c6ae.bin",1924829,"b"],"t5_5.bin":["t5_5.ec9cbfbd.bin",2237871,"b"],"t5_6.bin":["t5_6.9bf726a2.bin",1004339,"b"],"t5_7.bin":["t5_7.f1c78890.bin",303053,"b"],"t5_8.bin":["t5_8.c1461578.bin",126800,"b"],"t5_9.bin":["t5_9.4cfc9d65.bin",16208,"b"],"t6_1.bin":["t6_1.0f7270a9.bin",469759,"b"],"t6_10.bin":["t6_10.41e0eb04.bin",47079,"b"],"t6_2.bin":["t6_2.ba2c7d75.bin",1357777,"b"],"t6_3.bin":["t6_3.ad7aff41.bin",1120676,"b"],"t6_4.bin":["t6_4.d7a78673.bin",2058323,"b"],"t6_5.bin":["t6_5.d583b413.bin",1199167,"b"],"t6_6.bin":["t6_6.1a9add64.bin",106924,"b"],"t6_7.bin":["t6_7.e98b83da.bin",383721,"b"],"t6_8.bin":["t6_8.80b28c62.bin",177401,"b"],"t6_9.bin":["t6_9.a154b7e0.bin",197553,"b"],"t7_1.bin":["t7_1.244dcfcc.bin",258676,"b"],"t7_10.bin":["t7_10.d4dd6bdd.bin",166129,"b"],"t7_2.bin":["t7_2.788b1f4f.bin",927681,"b"],"t7_3.bin":["t7_3.673140f0.bin",856628,"b"],"t7_4.bin":["t7_4.7e7c8e0b.bin",790877,"b"],"t7_5.bin":["t7_5.569e70fe.bin",206755,"b"],"t7_6.bin":["t7_6.5ac02138.bin",79684,"b"],"t7_7.bin":["t7_7.1b1c72d6.bin",424325,"b"],"t7_8.bin":["t7_8.c94fa13b.bin",710498,"b"],"t7_9.bin":["t7_9.a3f8db91.bin",312677,"b"],"t8_1.bin":["t8_1.636d579a.bin",68770,"b"],"t8_10.bin":["t8_10.0451fb29.bin",155405,"b"],"t8_2.bin":["t8_2.e4b1a33c.bin",614271,"b"],"t8_3.bin":["t8_3.0431071c.bin",636437,"b"],"t8_4.bin":["t8_4.db3e9b16.bin",380529,"b"],"t8_5.bin":["t8_5.5935f854.bin",125998,"b"],"t8_6.bin":["t8_6.996529cb.bin",121677,"b"],"t8_7.bin":["t8_7.7530bf27.bin",611006,"b"],"t8_8.bin":["t8_8.b89d48fa.bin",581774,"b"],"t8_9.bin":["t8_9.8b95d51f.bin",617339,"b"],"t9_2.bin":["t9_2.6c27d7ee.bin",227375,"b"],"t9_3.bin":["t9_3.6920c7a6.bin",485419,"b"],"t9_4.bin":["t9_4.4efaef4d.bin",477698,"b"],"t9_5.bin":["t9_5.4ca469ba.bin",104553,"b"],"t9_6.bin":["t9_6.4565e60b.bin",154839,"b"],"t9_7.bin":["t9_7.ea050650.bin",511537,"b"],"t9_8.bin":["t9_8.7b5afb55.bin",372575,"b"],"t9_9.bin":["t9_9.3ba2fc45.bin",99474,"b"]};var ad="ams-data",vh=n=>"data/"+Zi[n][0];async function U0(n){let t=vh(n),e=null;try{e=await caches.open(ad);let s=await e.match(t);if(s)return s}catch{}let i=await fetch(t);if(!i.ok)throw new Error("Could not fetch "+n+" ("+i.status+")");return e&&e.put(t,i.clone()).catch(()=>{}),i}var ld=async(n,t)=>{let e=await U0(n);return t?e[t]():new Uint8Array(await new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())},cd=async n=>URL.createObjectURL(await(await U0(n)).blob()),F0=n=>Object.keys(Zi).filter(t=>Zi[t][2]=="b"||Zi[t][2]==(n?"p":"a")),Mn={mb:0,have:0,busy:!1,err:""};async function co(n){let t=F0(n);Mn.mb=t.reduce((e,i)=>e+Zi[i][1],0)/1e6;try{let e=await caches.open(ad),i=new Set((await e.keys()).map(r=>r.url.split("/").pop()));Mn.have=t.reduce((r,o)=>r+(i.has(Zi[o][0])?Zi[o][1]:0),0)/1e6;let s=!1;for(let r of await caches.keys())r=="ams-app"&&(s=!!await(await caches.open(r)).match("./"));Mn.app=s}catch{Mn.none=!0}return Mn}var hd=()=>Mn.have>Mn.mb-.001&&Mn.app;async function ud(n,t){if(!Mn.busy){Mn.busy=!0,Mn.err="";try{navigator.storage?.persist?.().catch(()=>{}),await co(n);let e=await caches.open(ad),i=F0(n),s=[];for(let l of i)await e.match(vh(l))||s.push(l);let r=0,o=async()=>{for(;r<s.length;){let l=s[r++],c=await fetch(vh(l));if(!c.ok)throw new Error(l);await e.put(vh(l),c),Mn.have+=Zi[l][1]/1e6,t()}};await Promise.all([o(),o(),o()]);let a=new Set(Object.values(Zi).map(l=>l[0]));for(let l of await e.keys())a.has(l.url.split("/").pop())||await e.delete(l);await co(n)}catch(e){Mn.err=e.name=="QuotaExceededError"?"Not enough free space":"Stopped. Press to carry on",await co(n)}Mn.busy=!1,t()}}var Yt=n=>document.querySelector(n),Ne=(n,t,e)=>Math.min(e,Math.max(t,n)),De=(n,t,e)=>n+(t-n)*e,Ga=new URLSearchParams(location.search),Ct,K0,Tt={q:1};try{let n=JSON.parse(localStorage.getItem("ams")||"{}");n.q>=0&&(Tt.q=n.q),Tt.inv=!!n.inv}catch{}var Ad=!1,j0=()=>{try{localStorage.setItem("ams",JSON.stringify({q:Tt.q,inv:Tt.inv}))}catch{}};var O0=new URLSearchParams(location.search).get("phone"),sn=O0!=null?O0=="1":/iPhone|iPad|iPod|Android/.test(navigator.userAgent)||/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1,Ca=ld,fo=(n,t)=>{Yt("#bar i").style.width=n*100+"%",Yt("#ltxt").textContent=t};async function nM(){Tt.t0=performance.now(),window.AMS={};let n=sn?"":"big";fo(.05,"Fetching the map of the city"),Ct=await Ca("head.json","json"),fo(.12,"Fetching the ground, trees and rooftops"),K0=await Ca("core.bin"),fo(.5,"Learning the streets"),Tt.sd=JSON.parse(new TextDecoder().decode(await Ca("streets.bin")));let[t,e,i,s,r,o]=await Promise.all([`photoL${n}.jpg`,`photoR${n}.jpg`,`photoG${n}.jpg`,"skyL.png","skyR.png","map.jpg"].map(cd));AMS.photos={L:t,R:e,G:i,ML:s,MR:r,map:o,geo:await Ca("alley.json","json")},fo(.65,"Hanging the photographs")}var Q0=n=>new Promise((t,e)=>{let i=new Image;i.onload=()=>t(i),i.onerror=e,i.src=n}),Gs=(n,t,e)=>new e(K0.buffer,n,t),Fa=Yt("#c"),Ve=new $c({canvas:Fa,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:Ga.has("shot")});Ve.outputColorSpace=Qs;Ve.autoClear=!1;Ve.info.autoReset=!1;var Te=new Rn(68,1,.08,9e3),qn=new Nr,wh=new Nr;qn.matrixAutoUpdate=!1;var Ae={uTime:{value:0},uNight:{value:0},uFog:{value:6e-4},uClip:{value:-.38},uClipOn:{value:0},uShOn:{value:1},uWet:{value:0},uSun:{value:new B(0,1,0)},uSunCol:{value:new B},uSky:{value:new B},uHor:{value:new B},uAmb:{value:new B},uEye:{value:new B},tLight:{value:null},tShadow:{value:null},uShM:{value:new Gt},tRef:{value:null},uRefM:{value:new Gt},uRefOn:{value:0}},tg,ur=(n,t,e={},i={})=>new zn({vertexShader:n,fragmentShader:tg+Xm+t,uniforms:Object.assign({},Ae,e),side:Gn,...i}),Th=sn?1024:2048,mr=[],eg=[],ng=[],ig=[],Ia,gs,Ih,Sh,Ra,po,xd,Va=(n,t)=>[n+Ct.ox-Ct.x0,-t+Ct.oy-Ct.y0],Nn={x:-455.46,z:695.6},_d=[];function sg(n,t){let e=Math.hypot(n-Nn.x,t-Nn.z);return e>18.5?0:.13*Math.min(6,1+Math.floor((18.5-e)/2.1))}function Qe(n,t){return Ed(n,t)+sg(n,t)}function Ed(n,t){let[e,i]=Va(n,t);e=Ne(e/10,0,po-1.001),i=Ne(i/10,0,xd-1.001);let s=e|0,r=i|0,o=e-s,a=i-r,l=r*po+s;return((Ra[l]*(1-o)+Ra[l+1]*o)*(1-a)+(Ra[l+po]*(1-o)+Ra[l+po+1]*o)*a)/100}function Un(n,t){let[e,i]=Va(n,t),s=e*2|0,r=i*2|0;if(e<0||i<0||s>=gs||r>=Ih)return 0;let o=Ia[r*(gs>>2)+(s>>2)]>>(s&3)*2&3;return o==3?0:o}function rg(n,t){let[e,i]=Va(n,t),s=e*2|0,r=i*2|0;return e<0||i<0||s>=gs||r>=Ih?!1:(Ia[r*(gs>>2)+(s>>2)]>>(s&3)*2&3)==3}function Vs(n,t){let[e,i]=Va(n,t),s=e|0,r=i|0;return e<0||i<0||s>=gs>>1||r>=Ih>>1?0:Sh[r*(gs>>1)+s]*.4-3}function Yn(n,t){let e=n+Ct.ox,i=-t+Ct.oy;return n*n+t*t<(Ct.R-15)**2||e>Ct.park[0]+15&&e<Ct.park[2]-15&&i>Ct.park[1]+15&&i<Ct.park[3]-15}var La=(n,t)=>{let e=Un(n,t);return e==1?Vs(n,t):e==2?-.4:Qe(n,t)+.04};function B0(n,t,e){let i=new He;i.setAttribute("aP",new _n(n,4));for(let s in t)i.setAttribute(s,new _n(t[s],4));return i.setIndex(new _n(e,1)),i}function iM(){let[n,t,e]=Ct.mask;gs=t,Ih=e,Ia=Gs(n,t*e/4,Uint8Array),Sh=Gs(Ct.roof[0],Ct.roof[1]*Ct.roof[2],Uint8Array),[,po,xd]=Ct.ter,Ra=Gs(Ct.ter[0],po*xd,Int16Array),tg=`#define SHR ${Th}.
#define LOX ${(Ct.ox-Ct.x0).toFixed(1)}
#define LOY ${(Ct.oy-Ct.y0).toFixed(1)}
#define LSX ${(Ct.light[1]*2).toFixed(1)}
#define LSY ${(Ct.light[2]*2).toFixed(1)}
#define ALA vec2(${(AMS.photos.geo.a[0]-Ct.ox).toFixed(3)},${(-(AMS.photos.geo.a[1]-Ct.oy)).toFixed(3)})
#define ALT ${(()=>{let v=AMS.photos.geo;return- -v.u[1]*v.r[0]+v.u[0]*-v.r[1]>0?"vec2(2.8,1.95)":"vec2(1.95,2.8)"})()}
#define ALU vec2(${AMS.photos.geo.u[0].toFixed(6)},${(-AMS.photos.geo.u[1]).toFixed(6)})
`;let i=new Or(Gs(Ct.light[0],Ct.light[1]*Ct.light[2]*2,Uint8Array),Ct.light[1],Ct.light[2],Vi);i.minFilter=i.magFilter=cn,i.needsUpdate=!0,Ae.tLight.value=i;let s=ur(Ym,$m),r=ur(Zm,Jm,{},{alphaToCoverage:!0}),o=Ct.C,a=(v,f)=>[Ct.x0+(v+.5)*o-Ct.ox,-(Ct.y0+(f+.5)*o-Ct.oy)];Tt.mb=s,Tt.mg=r,Tt.at=a;function l(v,f,g,M,b,A,I){let P=new Ke(v,f),[U,D]=a(g,M);P.position.set(U,0,D),P.updateMatrixWorld(),P.matrixAutoUpdate=!1,P.frustumCulled=!1,P.renderOrder=I?0:1,qn.add(P),mr.push({me:P,b:I,x:U,z:D,box:new li(new B(U-o/2-45,b,D-o/2-45),new B(U+o/2+45,Math.max(A,b+1),D+o/2+45))})}{let f=[],g=[];for(let U=0;U<5600;U+=20)for(let D=0;D<5400;D+=20){let H=U+Ct.x0-Ct.ox,F=-(D+Ct.y0-Ct.oy);if(!Yn(H+20/2,F-20/2))continue;let V=!1;for(let q=-5;q<=25&&!V;q+=5)for(let et=-5;et<=25;et+=5)if(Un(H+q,F-et)==2){V=!0;break}if(V)continue;let G=f.length/3;for(let[q,et]of[[0,0],[20,0],[20,20],[0,20]])f.push(H+q,Qe(H+q,F-et)-.13,F-et);g.push(G,G+1,G+2,G,G+2,G+3)}let M=new He;M.setAttribute("aP",new _n(new Float32Array(f.length/3*4).map((U,D)=>D%4==3?2:f[(D>>2)*3+D%4]*100),4)),M.setIndex(g);let b=new Ke(M,r);b.frustumCulled=!1,b.renderOrder=2,qn.add(b);let A=new He,I=9e5;A.setAttribute("aP",new _n(new Float32Array([-I,-250,-I,6,I,-250,-I,6,I,-250,I,6,-I,-250,I,6]),4)),A.setIndex([0,1,2,0,2,3]);let P=new Ke(A,r);P.frustumCulled=!1,P.renderOrder=3,qn.add(P),Tt.far=P}let c=v=>{let f=[],g=[],M=[];for(let[A,I,P]of v){let U=A.index?A.toNonIndexed():A;U=U.clone(),P&&U.applyMatrix4(P),U.computeVertexNormals();let D=U.attributes.position.array,H=U.attributes.normal.array;for(let F=0;F<D.length;F+=3)f.push(D[F],D[F+1],D[F+2]),g.push(H[F],H[F+1],H[F+2]),M.push(...I)}let b=new He;return b.setAttribute("position",new ne(f,3)),b.setAttribute("normal",new ne(g,3)),b.setAttribute("color",new ne(M,3)),b},h=(v,f,g,M=1,b=M,A=M,I=0)=>new Gt().compose(new B(v,f,g),new ai().setFromAxisAngle(new B(0,1,0),I),new B(M,b,A)),u=5,d=()=>(u=u*16807%2147483647)/2147483647,p=(v,f)=>{let g=new ws(1,v).toNonIndexed(),M=g.attributes.position;for(let b=0;b<M.count;b++){let A=M.getX(b),I=M.getY(b),P=M.getZ(b),U=1+f*(Math.sin(A*5.1+I*3.3)*Math.cos(P*4.7+A)+.5*Math.sin(I*9+P*7));M.setXYZ(b,A*U,I*U,P*U)}return g},m=v=>{let f=v.attributes.position.array,g=v.attributes.normal.array,M=v.attributes.color.array;for(let b=0;b<f.length;b+=3)if(M[b+1]>M[b]*1.05){let A=f[b],I=(f[b+1]-.64)*1.1,P=f[b+2],U=Math.hypot(A,I,P)||1;g[b]=De(g[b],A/U,.7),g[b+1]=De(g[b+1],I/U,.7),g[b+2]=De(g[b+2],P/U,.7)}return v},y=[.115,.175,.045],x=[.13,.105,.085],_=[[new ue(.013,.022,.5,7,1,!0),x,h(0,.25,0)]],S=[[0,.7,0,.25],[.15,.6,.05,.18],[-.13,.62,.1,.19],[.02,.58,-.16,.18],[-.06,.84,-.03,.16],[.1,.78,.09,.15],[-.12,.74,-.1,.16]];for(let[v,f,g,M]of S)_.push([p(2,.13),y,h(v,f,g,M,M*.86,M,d()*6)]);for(let v=0;v<4;v++){let f=v*1.7+.4;_.push([new ue(.005,.01,.26,4,1,!0),x,new Gt().makeTranslation(Math.cos(f)*.055,.5,Math.sin(f)*.055).multiply(new Gt().makeRotationFromEuler(new Kn(Math.sin(f)*.42,0,-Math.cos(f)*.42)))])}let R=[[new ue(.018,.022,.45,3,1,!0),x,h(0,.22,0)],[p(1,.12),y,h(0,.68,0,.31,.28,.31)]],w=(v,f,g)=>ur(Kc,pf,{uKind:{value:v},uSway:{value:f},uHide:{value:g},uZ:{value:0}});Tt.hn=new ot(0,170),Tt.hf=new ot(170,1500),Aa("trees",Gs(Ct.trees[0],Ct.trees[1]*4,Float32Array),4,(v,f)=>{let g=Ne(v[f+2],4,24)*(.88+.24*Ta(v[f]*.37)),M=g*(v[f+3]==2?1.1:v[f+3]==0?.95:.85)*(.9+.25*Ta(v[f+1]*.71));return[v[f],Qe(v[f],v[f+1]),v[f+1],g,Ta(v[f]*1.3+v[f+1])*6.28,M,g,(v[f+3]+Ta(v[f]*3.1)*.99)/4]},[[m(c(_)),w(0,1,Tt.hn),1],[m(c(R)),w(0,1,Tt.hf),0]],eg,26),Aa("hboats",Gs(Ct.hboats[0],Ct.hboats[1]*6,Float32Array),6,(v,f)=>[v[f],-.45,v[f+1],v[f+4],-v[f+2],v[f+3],.94+.22*Ta(v[f]*.77),v[f+5]],[[c(v0(h)),ur(Kc,pf,{uKind:{value:1},uSway:{value:0},uHide:{value:new ot(0,0)},uZ:{value:1}}),1]],ng,4),_0(Ct,h,Qe,(v,f,g,M,b,A)=>{let I=[];Aa(v,new Float32Array([f,M]),2,()=>[f,g,M,1,b,1,1,0],[[c(A),w(2,0,new ot(0,0)),1]],I,90),_d.push(...I)});let C=[[new ue(.045,.08,3.7,6,1,!0),[.05,.07,.06],h(0,1.85,0)],[new ue(.19,.11,.42,6),[1,.8,.5],h(0,3.9,0)],[new Bo(.25,.24,6),[.05,.07,.06],h(0,4.23,0)]];Aa("lamps",Gs(Ct.lamps[0],Ct.lamps[1]*2,Float32Array),2,(v,f)=>[v[f],Qe(v[f],v[f+1]),v[f+1],4,0,1,1,0],[[c(C),w(2,0,new ot(0,0)),1]],ig,5);{let v=[.66,.62,.55],f=[.4,.36,.32],g=[.5,.47,.41],M=Ed(Nn.x,Nn.z),b=[];for(let V=0;V<6;V++){let G=18.5-V*2.1;b.push([new ue(G,G,.5,72),V%2?f:[.44,.4,.35],h(0,.13*(V+1)-.25,0)])}let A=.78;b.push([new ue(2.6,2.8,.7,40),v,h(0,A+.35,0)],[new ue(1,1.85,20.3,40),v,h(0,A+10.85,0)],[new ue(1.12,1,.35,40),g,h(0,A+21.1,0)]);let I=-86*Math.PI/180,P=41*Math.PI/180,U=(V,G,q)=>{let et=new zr;return et.absarc(0,0,G,I,P,!1),et.absarc(0,0,V,P,I,!0),new Yo(et,{depth:q,bevelEnabled:!1,curveSegments:40}).rotateX(-Math.PI/2)};b.push([U(6.7,7.6,3.6),v,h(0,A-.3,0)],[U(6.55,7.75,.22),g,h(0,A+3.3,0)]);for(let V=0;V<11;V++){let G=De(I,P,(V+.5)/11);b.push([new jt(.12,1.5,.75),g,new Gt().makeRotationY(G).multiply(h(6.68,A+1.7,0))])}let D=158*Math.PI/180,H=(V,G,q)=>[Math.cos(V)*G,q,-Math.sin(V)*G];for(let V of[-1,1]){let G=D+V*.62,q=H(G,8.6,0),et=sg(Nn.x+q[0],Nn.z+q[2]),ct=new Gt().makeTranslation(q[0],et,q[2]).multiply(new Gt().makeRotationY(D)),At=(Z,pt,Et,Ft,vt=1,kt=1,Ce=1)=>b.push([Z,v,ct.clone().multiply(h(pt,Et,Ft,vt,kt,Ce))]);At(new ue(1,1.05,1.3,28),0,.65,0),At(new ws(1,2),-.1,1.72,0,.95,.42,.45),At(new ws(1,2),.72,2.12,0,.42,.46,.42),At(new ws(1,1),1.08,2.02,0,.2,.17,.2);for(let Z of[-.24,.24])At(new jt(.75,.18,.18),.75,1.4,Z)}Aa("monument",new Float32Array([Nn.x,Nn.z]),2,()=>[Nn.x,M,Nn.z,1,0,1,1,0],[[c(b),w(2,0,new ot(0,0)),1]],_d,26);let F=(V,G,q)=>{let[et,ct]=Va(V,G),At=et*2|0,Z=ct*2|0,pt=Z*(gs>>2)+(At>>2),Et=(At&3)*2;Ia[pt]=Ia[pt]&~(3<<Et)|1<<Et;let Ft=(ct|0)*(gs>>1)+(et|0);Sh[Ft]=Math.max(Sh[Ft],Math.ceil((q+3)/.4))};for(let V=-10;V<=10;V+=.25)for(let G=-10;G<=10;G+=.25){let q=Math.hypot(V,G),et=Math.atan2(-G,V);if(q<2.5)F(Nn.x+V,Nn.z+G,M+22);else if(q>6.6&&q<7.7&&et>I&&et<P)F(Nn.x+V,Nn.z+G,M+4.3);else for(let ct of[-1,1]){let At=H(D+ct*.62,8.6,0);Math.hypot(V-At[0],G-At[2])<.9&&F(Nn.x+V,Nn.z+G,M+2.4)}}}wh.add(new Ke(new On(100,32,20),ur(Qm,t0,{},{side:vn,depthWrite:!1,depthTest:!1}))),wh.children[0].frustumCulled=!1}var xs=new Map,Ah=0,k0=0,mo=(n,t,e)=>Math.hypot(Math.max(Math.abs(n[0]-t)-250,0),Math.max(Math.abs(n[1]-e)-250,0)),sM=()=>{let n=1e9;for(let t of Ct.tiles)xs.get(t[2])?.ok||(n=Math.min(n,mo(t,N.x,N.z)));return Math.max(n,140)};function go(){let n=sn?N.fly?1500:1050:1e6,t=sn?2:4,e=N.x+N.vx*2,i=N.z+N.vz*2;for(let[r,o]of xs)if(o.ok&&mo(o.t,e,i)>n+260){for(let a of o.c)qn.remove(a.me),a.me.geometry.dispose(),mr.splice(mr.indexOf(a),1);xs.delete(r)}if(Ah>=t)return;let s=Ct.tiles.filter(r=>!xs.has(r[2])&&mo(r,e,i)<n).sort((r,o)=>mo(r,N.x,N.z)-mo(o,N.x,N.z));for(let r of s.slice(0,t-Ah))rM(r)}async function rM(n){let t={t:n,ok:!1,c:[]};xs.set(n[2],t),Ah++;try{let e=await Ca(n[2]),i=(o,a,l)=>new l(e.buffer,o,a),s=Ct.C,r=(o,a,l,c,h,u,d)=>{for(let _ in o.attributes)o.attributes[_].onUpload(function(){this.array=null});o.index.onUpload(function(){this.array=null});let p=new Ke(o,a),[m,y]=Tt.at(l,c);p.position.set(m,0,y),p.updateMatrixWorld(),p.matrixAutoUpdate=!1,p.frustumCulled=!1,p.visible=!1,p.renderOrder=d?0:1,qn.add(p);let x={me:p,b:d,x:m,z:y,box:new li(new B(m-s/2-45,h,y-s/2-45),new B(m+s/2+45,Math.max(u,h+1),y+s/2+45))};mr.push(x),t.c.push(x)};for(let[o,a,l,c,h,u,d,p,m,y]of n[4])r(B0(i(h,l*4,Int16Array),{aU:i(u,l*4,Uint16Array),aM:i(d,l*4,Uint8Array)},l>65535?i(p,c,Uint32Array):i(p,c,Uint16Array)),Tt.mb,o,a,m/100,y/100,1);for(let[o,a,l,c,h,u]of n[5])r(B0(i(h,l*4,Int16Array),{},l>65535?i(u,c,Uint32Array):i(u,c,Uint16Array)),Tt.mg,o,a,-2,4,0);t.ok=!0}catch{xs.delete(n[2]),Tt.te||(Tt.te=1,rn("Part of the city did not load. Trying again"),setTimeout(()=>Tt.te=0,8e3)),await new Promise(i=>setTimeout(i,2500))}Ah--}var og=()=>Ct.tiles.every(n=>mo(n,N.x,N.z)>210||xs.get(n[2])?.ok),Ta=n=>(n=Math.abs(n),n-Math.floor(n));function Aa(n,t,e,i,s,r,o){let l=new Map;for(let c=0;c<t.length;c+=e){let h=Math.floor(t[c]/250)+","+Math.floor(t[c+1]/250),u=l.get(h);u||l.set(h,u=[]),u.push(i(t,c))}for(let[c,h]of l){let[u,d]=c.split(",").map(Number),p=new Float32Array(h.length*4),m=new Float32Array(h.length*4);h.forEach((S,R)=>{p.set(S.slice(0,4),R*4),m.set(S.slice(4),R*4)});let y=new Br(p,4),x=new Br(m,4),_={x:(u+.5)*250,z:(d+.5)*250,m:[],box:new li(new B(u*250-12,-2,d*250-12),new B((u+1)*250+12,o+3,(d+1)*250+12))};for(let[S,R,w]of s){let C=new Qo;for(let f in S.attributes)C.setAttribute(f,S.attributes[f]);C.setAttribute("aI",y),C.setAttribute("aJ",x),C.instanceCount=h.length;let v=new Ke(C,R);v.frustumCulled=!1,v.matrixAutoUpdate=!1,v.sh=w,v.visible=!1,qn.add(v),_.m.push(v)}r.push(_)}}async function oM(){let n=AMS.photos,t=async(a,l)=>{let c=new Pn(await Q0(a));return c.flipY=!0,c.generateMipmaps=l,c.minFilter=l?ls:cn,c.anisotropy=l?Ve.capabilities.getMaxAnisotropy():1,c.needsUpdate=!0,c},e=n.geo,i=(a,l)=>[e.a[0]+e.u[0]*a+e.r[0]*l-Ct.ox,-(e.a[1]+e.u[1]*a+e.r[1]*l-Ct.oy)];Tt.alley=i;let s=[],r=(a,l)=>{for(let c=1;c<a.length;c++)if(l<=a[c][0]||c==a.length-1){let h=Ne((l-a[c-1][0])/(a[c][0]-a[c-1][0]),0,1);return De(a[c-1][1],a[c][1],h)}},o=(a,l,c,h)=>{let u=new He;u.setAttribute("position",new ne(a,3)),u.setAttribute("uv",new ne(l,2)),u.setAttribute("normal",new ne(a,3)),u.setIndex(c);let d=new Ke(u,ur(Km,jm,h));d.frustumCulled=!1,d.renderOrder=-1,qn.add(d),s.push(d)};for(let a of"LR"){let l=[],c=[],h=[],d=a=="L"?60.2:58.2,p=a=="L"?8.05:7.3;for(let m=0;m<=108;m++){let y=p+(d-p)*m/108,x=r(e[a],y)+(a=="L"?.07:-.07),[_,S]=i(y,x),R=(y-e.s0)/(e.s1-e.s0);if(l.push(_,e.z0,S,_,e.z1,S),c.push(R,0,R,1),m<108){let w=m*2;h.push(w,w+2,w+3,w,w+3,w+1)}}o(l,c,h,{tA:{value:await t(n[a],!0)},tM:{value:await t(n["M"+a],!1)},uG:{value:0}})}{let a=[],l=[],c=[];for(let d=0;d<=54;d++){let p=De(8.5,57,d/54);for(let m=0;m<=2;m++){let y=De(r(e.L,p)+.75,r(e.R,p)-.7,m/2),[x,_]=i(p,y);a.push(x,Qe(x,_)+.025,_),l.push((p-e.s0)/(e.s1-e.s0),(y+2.9)/4.8)}if(d<54)for(let m=0;m<2;m++){let y=d*3+m;c.push(y,y+3,y+4,y,y+4,y+1)}}let u=await t(n.G,!0);o(a,l,c,{tA:{value:u},tM:{value:u},uG:{value:1}})}Tt.ph=s}var Ii=+(Ga.get("t")||(sn?17.5:21.4)),si=Ii;function aM(){let n=(Ii-13.6)/24*Math.PI*2,t=.33,e=.914,i=Math.sin(e)*Math.sin(t)+Math.cos(e)*Math.cos(t)*Math.cos(n),s=-Math.cos(t)*Math.sin(n),r=Math.cos(e)*Math.sin(t)-Math.sin(e)*Math.cos(t)*Math.cos(n),o=Ae.uSun.value.set(s,i,-r).normalize(),a=o.y,l=Ne((a+.09)/.28,0,1),c=Math.exp(-(((a-.03)/.13)**2));Ae.uNight.value=1-Ne((a+.1)/.15,0,1);let h=Ne((a+.02)/.2,0,1);Ae.uSunCol.value.set(2.5,De(1.15,2.25,h),De(.45,1.9,h)).multiplyScalar(Ne((a+.015)/.09,0,1)),Ae.uSky.value.set(De(.006,.1,l),De(.01,.25,l),De(.028,.6,l)).lerp(new B(.16,.2,.42),c*.5),Ae.uHor.value.set(De(.03,.5,l),De(.03,.63,l),De(.052,.78,l)).lerp(new B(1.05,.52,.26),c*.62),Ae.uAmb.value.set(De(.03,.62,l),De(.036,.72,l),De(.062,.88,l)).lerp(new B(.5,.4,.44),c*.45)}var z0=new In(Th,Th,{minFilter:Fe,magFilter:Fe});Ae.tShadow.value=null;var vd=new In(960,540,{minFilter:cn,magFilter:cn}),Sn=new Vr(-150,150,150,-150,1,700),kn=new Rn;Sn.matrixWorldAutoUpdate=!0;var ag,ho;function lM(){let n="precision highp float;"+qm+"void main(){gl_FragColor=pk(min(gl_FragCoord.z,.99999));}";ag=new zn({vertexShader:"attribute vec4 aP;void main(){gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(aP.xyz*.01,1.);}",fragmentShader:n,side:Gn}),ho=t=>new zn({vertexShader:Kc.replace("cameraPosition","uEye").replace("uniform vec2 uHide;","uniform vec2 uHide;uniform vec3 uEye;"),fragmentShader:n,side:Gn,uniforms:{uTime:Ae.uTime,uSway:{value:t?0:1},uHide:{value:new ot(0,t?0:170)},uEye:Ae.uEye,uZ:{value:t==2?1:0}}}),ho=[ho(0),ho(1),ho(2)]}var Ea=new rs,G0=new Gt,je=new B,yh=(n,t,e)=>Math.hypot(Math.max(Math.abs(n.x-t)-125,0),Math.max(Math.abs(n.z-e)-125,0));function Cd(n,t,e){G0.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),Ea.setFromProjectionMatrix(G0);let i=N.x,s=N.z;for(let o of mr)o.me.visible=(e!=1||o.b)&&yh(o,i,s)<t&&Ea.intersectsBox(o.box);let r=[170,1500*Ki().tree][e==2,1];for(let o of eg){let a=yh(o,i,s),l=a<Math.min(t,r)&&Ea.intersectsBox(o.box);o.m[0].visible=l&&a<170&&e!=2,o.m[1].visible=l&&e!=1&&(e==2||a+355>170)}for(let o of[ng,ig])for(let a of o){let l=yh(a,i,s);a.m[0].visible=l<Math.min(t,e==1?120:700)&&Ea.intersectsBox(a.box)}for(let o of _d)o.m[0].visible=yh(o,i,s)<t&&Ea.intersectsBox(o.box);if(Tt.ph)for(let o of Tt.ph)o.visible=e!=1}var cM=sn?[{n:"Battery saver",sh:0,ref:0,d:.65,tree:.3,px:[.9,1.4]},{n:"Balanced",sh:1,ref:1,d:.9,tree:.4,px:[1.2,2.3]},{n:"Best looking",sh:1,ref:1,d:1.05,tree:.6,px:[1.6,3]}]:[{n:"Battery saver",sh:0,ref:0,d:.55,tree:.5,px:[.55,.8]},{n:"Balanced",sh:1,ref:1,d:.8,tree:.8,px:[.7,1]},{n:"Best looking",sh:1,ref:1,d:1.15,tree:1.2,px:[.85,1.25]}],Ki=()=>cM[Tt.q],di=sn?1.8:1,Oa=0;function hM(){let n=Ae.uSun.value;if(!Ki().sh||n.y<.02||N.y>260){Ae.uShOn.value=0;return}Ae.uShOn.value=1,Ae.tShadow.value=null;let t=sn?Ne(80+(N.y-Qe(N.x,N.z))*1.5,80,220):Ne(110+(N.y-Qe(N.x,N.z))*2,110,420);Sn.left=Sn.bottom=-t,Sn.right=Sn.top=t,Sn.near=1,Sn.far=1200,Sn.updateProjectionMatrix();let e=t*2/Th*8,i=t*.55;je.set(N.x-Math.sin(N.yaw)*i,0,N.z-Math.cos(N.yaw)*i),je.x=Math.round(je.x/e)*e,je.z=Math.round(je.z/e)*e,Sn.position.copy(je).addScaledVector(n,600),Sn.lookAt(je),Sn.updateMatrixWorld(),Sn.matrixWorldInverse.copy(Sn.matrixWorld).invert(),Cd(Sn,t*2.2,1);let s=[];qn.traverse(r=>{if(r.isMesh&&r.visible){let o=null;r.geometry.attributes.aM?o=ag:r.geometry.attributes.aI&&r.sh&&(o=ho[r.material.uniforms.uZ.value?2:r.material.uniforms.uKind.value==0?0:1]),s.push([r,r.material,r.visible]),o?r.material=o:r.visible=!1}}),Ve.setRenderTarget(z0),Ve.setClearColor(16777215,1),Ve.clear(),Ve.render(qn,Sn),Ve.setRenderTarget(null);for(let[r,o,a]of s)r.material=o,r.visible=a;Ae.uShM.value.multiplyMatrices(Sn.projectionMatrix,Sn.matrixWorldInverse),Ae.tShadow.value=z0.texture}function uM(){for(let n=0;n<=120;n+=12)for(let t=0;t<16;t++)if(Un(N.x+Math.cos(t*.3927)*n,N.z+Math.sin(t*.3927)*n)==2)return!0;return!1}var dd=null,V0=0,H0=0;function fM(){if(Ae.uRefOn.value=0,!Ki().ref||N.y>90||((dd===null||Math.hypot(N.x-V0,N.z-H0)>6)&&(dd=uM(),V0=N.x,H0=N.z),!dd))return;let n=-.4;Ae.tRef.value=null,kn.fov=Te.fov,kn.aspect=Te.aspect,kn.near=.1,kn.far=Te.far,kn.updateProjectionMatrix(),kn.position.set(Te.position.x,2*n-Te.position.y,Te.position.z);let t=new Kn(-N.pitch,N.yaw,0,"YXZ");kn.quaternion.setFromEuler(t),kn.updateMatrixWorld(),kn.matrixWorldInverse.copy(kn.matrixWorld).invert(),Cd(kn,sn?260:420,2),Ae.uClipOn.value=1,Tt.far.visible=!1;let e=[];for(let i of mr)!i.b&&i.me.visible&&(i.me.visible=!0);Ve.setRenderTarget(vd),Ve.setClearColor(0,1),Ve.clear(),Ve.render(wh,kn),Ve.render(qn,kn),Ve.setRenderTarget(null),Ae.uClipOn.value=0,Tt.far.visible=!0,Ae.tRef.value=vd.texture,Ae.uRefOn.value=1,Ae.uRefM.value.multiplyMatrices(kn.projectionMatrix,kn.matrixWorldInverse)}var N={x:0,y:3,z:0,vx:0,vy:0,vz:0,yaw:0,pitch:0,fly:!1,ground:!0,bob:0,eye:1.68};function _s(n,t,e,i=.32){if(!Yn(n,t))return!0;for(let s=0;s<8;s++){let r=n+Math.cos(s*.7854)*i,o=t+Math.sin(s*.7854)*i,a=Un(r,o);if(a==2&&e<3.2||a==1&&Vs(r,o)>e+.75)return!0}return!1}function xo(n,t,e){let i=null;for(let s=0;s<90&&!i;s+=.5)for(let r=0;r<Math.max(1,s*8);r++){let o=n+Math.cos(r/(s*8||1)*6.283)*s,a=t+Math.sin(r/(s*8||1)*6.283)*s;if(rg(o,a)&&!_s(o,a,Qe(o,a))){let l=0;for(let c=0;c<8;c++)Un(o+Math.cos(c*.785)*1.2,a+Math.sin(c*.785)*1.2)==0&&l++;if(l>=6){i=[o,a];break}}}return i?(pi=null,[N.x,N.z]=i,N.y=Qe(...i)+.04,N.vx=N.vy=N.vz=0,N.fly=!1,N.ground=!0,e!=null&&(N.yaw=e,N.pitch=0),!0):!1}var wn={},Dt={mx:0,my:0,lx:0,ly:0,run:0,up:0,dn:0},W0=[],dr=null,mi=!1,X0=(n,t,e=.14)=>{let i=Math.hypot(n,t);if(i<e)return[0,0];let s=Math.min(1,(i-e)/(1-e))/i;return[n*s,t*s]};function dM(n){let t=navigator.getGamepads?[...navigator.getGamepads()].filter(s=>s&&s.connected&&s.buttons.length>=12):[],e=t.find(s=>s.buttons.some(r=>r.pressed)||s.axes.some(r=>Math.abs(r)>.4))||t.find(s=>dr&&s.index==dr.index)||t[0];dr=e||null;let i=[];if(e){for(let s=0;s<17;s++){let r=!!(e.buttons[s]&&e.buttons[s].pressed);i[s]=r&&!W0[s],W0[s]=r,r&&!mi&&(mi=!0,ao(!1),Ph())}!mi&&e.axes.some(s=>Math.abs(s)>.5)&&(mi=!0,ao(!1),Ph())}return[e,i]}var Lh=()=>document.body.classList.contains("tch"),tn=!1,Zt={x:0,z:0,s:1.5};function lg(n){let[t,e]=dM(n);if(Dt.mx=Dt.my=Dt.lx=Dt.ly=Dt.run=Dt.up=Dt.dn=Dt.level=0,t){[Dt.mx,Dt.my]=X0(t.axes[0],t.axes[1]);let[s,r]=X0(t.axes[2]||0,t.axes[3]||0),o=Math.hypot(s,r);Dt.lx=s*o**.6,Dt.ly=r*o**.6;let a=l=>t.buttons[l]?t.buttons[l].value||+t.buttons[l].pressed:0;Dt.run=a(7),Dt.up=a(0),Dt.dn=Math.max(a(6),a(2))}if((wn.KeyW||wn.ArrowUp)&&(Dt.my=-1),(wn.KeyS||wn.ArrowDown)&&(Dt.my=1),(wn.KeyA||wn.ArrowLeft)&&(Dt.mx=-1),(wn.KeyD||wn.ArrowRight)&&(Dt.mx=1),wn.ShiftLeft&&(Dt.run=1),wn.Space&&(Dt.up=1),wn.KeyC&&(Dt.dn=1),tn||(w0(N,Dt,n,ze,Tt.inv),pM(n)),ze){if(e[0]&&ds("pause"),e[1]||e[9]||e[8]){ds("stop");return}e[3]&&ds("air"),(e[4]||e[14])&&ds(e[4]?"slow":"back"),(e[5]||e[15])&&ds(e[5]?"fast":"next"),ze&&ba(n,Dt);return}if((e[9]||e[8])&&ji(),tn){yM(n,e);return}if(e[2]&&Yt("#card").classList.contains("on")){gg();return}e[3]&&Rd(),e[1]&&ka(),e[14]&&(si-=1),e[15]&&(si+=1),e[12]&&_g(),e[13]&&Rh((Tt.q+1)%3);{let s=Yt("#card").classList.contains("on");e[4]&&(s?Ch(-1):bd(-1)),e[5]&&(s?Ch(1):bd(1))}e[0]&&!N.fly&&N.ground&&(N.vy=4.2,N.ground=!1);let i=Te.fov/68;N.yaw-=Dt.lx*2.5*i*n,N.pitch=Ne(N.pitch-Dt.ly*(Tt.inv?-1:1)*1.9*i*n,-1.5,1.5)}var pi=null,ps=null,bh=new B;function cg(n,t){if(ze||tn)return;bh.set(n/innerWidth*2-1,1-t/innerHeight*2,.5).unproject(Te).sub(Te.position).normalize();let e=Te.position,i=null,s=e.x,r=e.z;for(let o=.4;o<(N.fly?900:160);o+=N.fly?1:.2){let a=e.x+bh.x*o,l=e.y+bh.y*o,c=e.z+bh.z*o;if(!Yn(a,c))break;let h=Un(a,c);if(h==1&&Vs(a,c)>l){i=[s,r];break}if(l<=(h==2?-.4:Qe(a,c))){if(h==2&&!N.fly){rn("That is water");return}i=[a,c];break}h!=1&&(s=a,r=c)}if(!i){rn("Tap the ground to walk there");return}fg(i[0],i[1])}var hg=(n,t,e,i,s)=>{let r=Math.ceil(Math.hypot(e-n,i-t)/.4);for(let o=1;o<r;o++)if(_s(n+(e-n)*o/r,t+(i-t)*o/r,Qe(n+(e-n)*o/r,t+(i-t)*o/r),s))return!1;return!0};function ug(n,t,e,i){let r=Math.hypot(e-n,i-t),o=Math.ceil((r*.35+50)/.5),a=Math.round(Math.min(n,e)/.5)-o,l=Math.round(Math.min(t,i)/.5)-o,c=Math.round(Math.max(n,e)/.5)+o-a,h=Math.round(Math.max(t,i)/.5)+o-l;if(c*h>25e5)return null;let u=new Float32Array(c*h).fill(1e9),d=new Int32Array(c*h).fill(-1),p=new Uint8Array(c*h),m=D=>{if(!p[D]){let H=(D%c+a)*.5,F=((D/c|0)+l)*.5,V=Qe(H,F);p[D]=_s(H,F,V)?1:_s(H,F,V,.6)?2:3}return p[D]>1},y=(D,H)=>{let F=Math.round(D/.5)-a,V=Math.round(H/.5)-l,G=-1,q=9;for(let et=-3;et<=3;et++)for(let ct=-3;ct<=3;ct++){let At=(V+et)*c+F+ct,Z=Math.hypot((F+ct+a)*.5-D,(V+et+l)*.5-H);Z<q&&m(At)&&(q=Z,G=At)}return G},x=y(n,t),_=y(e,i);if(x<0||_<0)return null;let S=_%c,R=_/c|0,w=D=>Math.hypot(D%c-S,(D/c|0)-R),C=[],v=[],f=(D,H)=>{let F=C.length;for(C.push(H),v.push(D);F;){let V=F-1>>1;if(v[V]<=D)break;v[F]=v[V],C[F]=C[V],F=V}v[F]=D,C[F]=H},g=()=>{let D=C[0],H=v.pop(),F=C.pop(),V=C.length;if(V){let G=0;for(;;){let q=G*2+1;if(q>=V||(q+1<V&&v[q+1]<v[q]&&q++,v[q]>=H))break;v[G]=v[q],C[G]=C[q],G=q}v[G]=H,C[G]=F}return D};u[x]=0,f(w(x),x);let M=0,b=new Uint8Array(c*h);for(;C.length&&M++<9e5;){let D=g();if(b[D])continue;if(b[D]=1,D==_)break;let H=D%c,F=D/c|0;for(let V=-1;V<=1;V++)for(let G=-1;G<=1;G++){if(!G&&!V||H+G<1||F+V<1||H+G>=c-1||F+V>=h-1)continue;let q=D+V*c+G;if(b[q]||!m(q)||G&&V&&(!m(D+G)||!m(D+V*c)))continue;let et=u[D]+(G&&V?1.4142:1)*(p[q]==2?3:1);et<u[q]-1e-4&&(u[q]=et,d[q]=D,f(et+w(q),q))}}if(!b[_])return null;let A=[[e,i]];for(let D=_;D!=x;D=d[D])A.push([(D%c+a)*.5,((D/c|0)+l)*.5]);A.reverse();let I=[],P=[n,t],U=0;for(;U<A.length;){let D=U;for(let H=64;H>=1;H>>=1)for(;D+H<A.length&&hg(P[0],P[1],...A[D+H],.5);)D+=H;I.push(P=A[D]),U=D+1}return I}function fg(n,t){let e=[[n,t]];if(!N.fly){for(let s=0;s<3&&_s(n,t,Qe(n,t));s+=.3){let r=Math.atan2(N.z-t,N.x-n);n+=Math.cos(r)*.3,t+=Math.sin(r)*.3}if(e=[[n,t]],!hg(N.x,N.z,n,t,.45)){let s=ug(N.x,N.z,n,t);if(!s){rn("No way to walk there from here");return}e=s}}pi={pts:e,i:0,free:!1,st:0,bx:N.x,bz:N.z,re:N.fly};let i=e[e.length-1];ps||(ps=new Ke(new Jo(.28,.4,28).rotateX(-Math.PI/2),new Fr({color:16758087,transparent:!0,opacity:.9,depthTest:!0})),ps.frustumCulled=!1,ps.renderOrder=5,qn.add(ps)),ps.position.set(i[0],Qe(i[0],i[1])+.09,i[1]),ps.visible=!N.fly}function pM(n){if(!pi){ps&&(ps.visible=!1);return}if(Dt.mx||Dt.my||Dt.up||Dt.dn||ze||tn){pi=null;return}b0()&&(pi.free=!0);let t=pi,e=0,i=t.pts[t.i];for(let u=t.i,d=[N.x,N.z];u<t.pts.length;u++)e+=Math.hypot(t.pts[u][0]-d[0],t.pts[u][1]-d[1]),d=t.pts[u];let s=Math.hypot(i[0]-N.x,i[1]-N.z),r=t.i==t.pts.length-1;if(s<(N.fly?4:r?.35:.4)){if(r){pi=null;return}t.i++;return}let o=(i[0]-N.x)/s,a=(i[1]-N.z)/s;if(!t.free&&s>1.5){let u=Math.atan2(-o,-a),d=((u-N.yaw+Math.PI*3)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI;N.yaw+=d*(1-Math.exp(-n*2.4)),N.fly||(N.pitch*=Math.exp(-n*.8))}let l=Math.sin(N.yaw),c=Math.cos(N.yaw),h=Ne(s/(N.fly?25:.8),.35,1);if(Dt.mx=(o*c-a*l)*h,Dt.my=(o*l+a*c)*h,Dt.run=N.fly?0:Ne((e-6)/25,0,.55),N.fly?Dt.level=1:s<2.5&&(Dt.run=Math.min(Dt.run,.08)),t.st+=n,t.st>1.5){if(Math.hypot(N.x-t.bx,N.z-t.bz)<.35){if(t.re){pi=null;return}let u=t.pts[t.pts.length-1],d=(t.tr=(t.tr||0)+1)<4&&ug(N.x,N.z,u[0],u[1]);if(!d){pi=null;return}t.pts=d,t.i=0}t.st=0,t.bx=N.x,t.bz=N.z}}function Rd(){N.fly=!N.fly,N.fly?(N.vy=5,N.ground=!1,rn(!mi&&Lh()?"Flying. Look up or down and push, or hold Up and Down":mi?"Flying \u2014 A up, LT down, RT faster, Y to land":"Flying. Space up, C down, Shift faster, F to land")):rn("Coming down"),document.body.classList.toggle("fly",N.fly),pi=null}function dg(n){if(tn||ze)return;let t=Math.sin(N.yaw),e=Math.cos(N.yaw);if(N.fly){let i=Math.max(1,N.y-La(N.x,N.z)),s=De(7+i*.12,32+i*.75,Dt.run)*Math.min(1,Math.hypot(Dt.mx,Dt.my)),r=Dt.level?1:Math.cos(N.pitch),o=Dt.level?0:Math.sin(N.pitch),a=Math.hypot(Dt.mx,Dt.my)||1,l=Dt.mx/a,c=Dt.my/a,h=(l*e+c*t*r)*s,u=(-l*t+c*e*r)*s,d=-c*o*s+(Dt.up-Dt.dn)*(6+i*.25+Dt.run*18),p=1-Math.exp(-n*3.2);N.vx+=(h-N.vx)*p,N.vy+=(d-N.vy)*p,N.vz+=(u-N.vz)*p;let m=N.x+N.vx*n,y=N.z+N.vz*n;N.y=Math.min(N.y+N.vy*n,sn?400:1400),Yn(m,N.z)||(m=N.x,N.vx=0,Y0()),Yn(m,y)||(y=N.z,N.vz=0,Y0());let x=(S,R)=>{let w=-9;for(let C=0;C<8;C++){let v=S+Math.cos(C*.785)*.45,f=R+Math.sin(C*.785)*.45;Un(v,f)==1&&(w=Math.max(w,Vs(v,f)))}return w>N.y+1.2};x(m,N.z)&&!x(N.x,N.z)&&(m=N.x,N.vx=0),x(m,y)&&!x(N.x,N.z)&&(y=N.z,N.vz=0),N.x=m,N.z=y;let _=La(N.x,N.z)+(Un(N.x,N.z)==2?.6:.25);N.y<_&&(N.y=De(N.y,_,1-Math.exp(-n*14)),N.vy=Math.max(0,N.vy))}else{let i=Math.min(1,Math.hypot(Dt.mx,Dt.my)),s=De(1.9,7.5,Dt.run)*i,r=Math.hypot(Dt.mx,Dt.my)||1,o=Dt.mx/r,a=Dt.my/r,l=(o*e+a*t)*s,c=(-o*t+a*e)*s,h=1-Math.exp(-n*(N.ground?11:2.5));N.vx+=(l-N.vx)*h,N.vz+=(c-N.vz)*h;let u=Math.max(1,Math.ceil(Math.hypot(N.vx,N.vz)*n/.15));for(let p=0;p<u;p++){let m=N.x+N.vx*n/u,y=N.z+N.vz*n/u;if(!_s(m,y,N.y))N.x=m,N.z=y;else if(!_s(m,N.z,N.y))N.x=m;else if(!_s(N.x,y,N.y))N.z=y;else break}let d=La(N.x,N.z);if(Un(N.x,N.z)==2&&N.y<4&&N.y<.4){N.fly=!0,N.y=.6,N.vy=4,rn("You were about to get wet. Flying again.");return}N.vy-=(N.y-d>25?6:14)*n,N.vy=Math.max(N.vy,-28),N.y+=N.vy*n,N.y<=d?(N.y=N.ground?De(N.y,d,.4)<d-.3?d:De(N.y,d,1-Math.exp(-n*18)):d,N.vy<0&&(N.vy=0),N.ground=!0):N.y>d+.35?N.ground=!1:N.ground&&(N.y=De(N.y,d,1-Math.exp(-n*18))),N.bob+=Math.hypot(N.vx,N.vz)*n*1.9}}var q0=0;function Y0(){performance.now()-q0>4e3&&(q0=performance.now(),rn("That is the edge of the map"))}var $0;function rn(n){let t=Yt("#toast");t.textContent=n,t.classList.add("on"),clearTimeout($0),$0=setTimeout(()=>t.classList.remove("on"),2800)}var Xn=[],Eh=null,fr=!1;function mM(){let n=Ct.lmk;Wm.forEach((t,e)=>{let[i,s]=n[e],r=t[2]=="National Monument"?Ed(i,s)+23:Math.max(Qe(i,s)+7,Un(i,s)==1?Vs(i,s):0),o=document.createElement("div");o.className="tag",o.innerHTML=`<b>${t[2]}</b><span></span>`,Yt("#tags").appendChild(o),Xn.push({x:i,z:s,y:r+3,n:t[2],yr:t[3],t:t[4],e:o,s:o.lastChild})})}var yd="",Z0=0;function Pd(n,t){if(Ad){let s=Xf(n,t);if(s)return s}let e=1e9,i="";for(let s of Ct.lab){let r=s[3]?1.9:1,o=((s[1]-n)**2+(s[2]-t)**2)*r;o<e&&(e=o,i=s[0])}return e<48400?Ct.names[i]:""}function gM(){let n=AMS.photos.geo,t=N.x+Ct.ox-n.a[0],e=-N.z+Ct.oy-n.a[1],i=t*n.u[0]+e*n.u[1],s=t*n.r[0]+e*n.r[1];return i>5&&i<61&&s>-3&&s<2.5}function xM(n){let t=Te.position.x,e=Te.position.y,i=Te.position.z,s=Math.hypot(n.x-t,n.z-i),r=Math.ceil(s/3);for(let o=1;o<r;o++){let a=o/r;if(s*(1-a)<30)break;let l=De(t,n.x,a),c=De(i,n.z,a);if(Un(l,c)==1&&Vs(l,c)>De(e,n.y,a))return!1}return!0}function pg(){let n=innerWidth,t=innerHeight;Eh=null;let e=510,i=[];for(let r of Xn){let o=Math.hypot(r.x-N.x,r.z-N.z,(r.y-N.y)*.5);je.set(r.x,r.y,r.z).project(Te);{let l=je.z<1&&Math.abs(je.x)<1,c=o*(l?1:3);o<170&&c<e&&(e=c,Eh=r)}let a=N.fly?1500+N.y*2:430;r.on=!tn&&!fr&&!(ze&&!ze.air&&o>120)&&je.z<1&&o<a&&o>14&&Math.abs(je.x)<.94&&Math.abs(je.y)<.82,r.d=o,r.on&&!N.fly&&(((Oa+r.x|0)%4==0||r.los==null)&&(r.los=xM(r)),r.on=r.los),r.sx=(je.x*.5+.5)*n,r.sy=(-je.y*.5+.5)*t,r.on?i.push(r):r.e.style.opacity=0}i.sort((r,o)=>r.d-o.d);let s=[];i.forEach((r,o)=>{if(o>9||s.some(a=>Math.abs(a.sx-r.sx)<170&&Math.abs(a.sy-r.sy)<44)){r.e.style.opacity=0;return}s.push(r),r.e.style.opacity=Ne(1.25-r.d/(N.fly?2600:430),.35,1),r.e.style.transform=`translate(-50%,-100%) translate(${r.sx|0}px,${r.sy|0}px)`,r.s.textContent=r.d>=1e3?(r.d/1e3).toFixed(1)+" km":Math.round(r.d/10)*10+" m"})}var Dh=()=>Ad&&Hf()||Eh,mg=n=>n.yr!=null;function Ba(n){let t=Yt("#card"),[e,i,s]=mg(n)?[n.n,n.yr,n.t]:Wf(n);Yt("#card h2").textContent=e,Yt("#card small").textContent=i,Yt("#card p").textContent=s,t.classList.add("on"),Tt.cardL=n,Yt("#mark b").textContent=e,Yt("#chint").innerHTML=mi?"<b>LB</b> <b>RB</b> other places here, <b>X</b> route here, <b>B</b> closes":Lh()?"Tap another name to read about it. Tap here to close.":"<b>Q</b> other places here, <b>E</b> closes",Nh()}function ka(){if(Yt("#card").classList.contains("on")){Ha();return}let n=Dh();if(!n){rn("Nothing to tell you about here");return}Ba(n)}function gg(){let n=Tt.cardL;n&&(Ha(),tn||ji(),io(n.x,n.z,n.n))}Yt("#cgo").onclick=n=>{n.stopPropagation(),gg()};function Ha(){Yt("#card").classList.remove("on"),Tt.cardL=null,Nh()}function Ch(n){let t=[...Yf(),...Xn.filter(i=>i.on&&i.d<430).map(i=>[i,i.sx])].sort((i,s)=>i[1]-s[1]).map(i=>i[0]);if(!t.length)return;let e=t.indexOf(Tt.cardL);Ba(t[e<0?0:(e+n+t.length)%t.length])}function _M(n){let t=n.x-N.x,e=n.z-N.z,i=Math.hypot(t,e),s=((Math.atan2(-t,-e)-N.yaw+Math.PI*3)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI,r=Math.abs(s),o=r<.3?"straight ahead":r>2.5?"behind you":r<1.1?s>0?"ahead on the left":"ahead on the right":s>0?"on your left":"on your right";return(i<950?Math.max(5,Math.round(i/5)*5)+" m":(i/1e3).toFixed(1)+" km")+", "+o}function Nh(){let n=Yt("#mark"),t=Yt("#card").classList.contains("on")&&!tn&&!fr&&Tt.cardL,e=Dh();for(let y of Xn)y.e.classList.toggle("cand",!t&&y==e),y.e.classList.toggle("gone",y==t);if(qf(t||null,t?null:e),n.classList.toggle("on",!!t),!t)return;let i=innerWidth,s=innerHeight,r=mg(t)?t.y:Qe(t.x,t.z)+3.1;je.set(t.x,r,t.z).applyMatrix4(Te.matrixWorldInverse);let o=je.z>-.1,a=je.x,l=je.y;je.set(t.x,r,t.z).project(Te);let c=(je.x*.5+.5)*i,h=(-je.y*.5+.5)*s,u=n.offsetWidth/2+10,d=Math.max(64,n.offsetHeight+58),p="";(o||c<u||c>i-u)&&(p=(o?a:c-i/2)<0?"l":"r",o&&(h=s*.45)),c=p=="l"?u:p=="r"?i-u:c,h=Ne(h,d,s*.62),n.className="on "+p,n.style.transform=`translate(-50%,-100%) translate(${c|0}px,${h|0}px)`;let m=_M(t);Yt("#cdir").textContent!=m&&(Yt("#cdir").textContent=m)}function xg(n,t){for(let i of Xn)if(i.on&&+i.e.style.opacity>0&&pd(i.e,n,t))return Ba(i),!0;let e=$f(i=>pd(i,n,t));return e?(Ba(e),!0):Tt.cardL&&pd(Yt("#mark"),n,t)?(Ha(),!0):!1}var pd=(n,t,e)=>{let i=n.getBoundingClientRect(),s=10;return i.width&&t>i.left-s&&t<i.right+s&&e>i.top-s&&e<i.bottom+s};function _g(){fr=!fr,document.body.classList.toggle("clean",fr),fr&&rn("Clean view. D-pad up to bring the labels back")}function Rh(n){Tt.q=n,di=Ki().px[1],pr(),j0(),rn("Graphics: "+Ki().n)}var uo=0;function bd(n){do uo=(uo+n+Xn.length)%Xn.length;while(!Yn(Xn[uo].x,Xn[uo].z));Id(uo)}function Id(n){let t=Xn[n];uo=n,Ha(),Ld(()=>{if(n==0){Md();return}let e=t.x,i=t.z,s=null,r=dh(e,i)?40:Math.max(8,t.y-3-Qe(e,i)),o=Ne(r*1.5,26,95);for(let a=20;a<=125;a+=5)for(let l=0;l<24;l++){let c=l*.2618,h=e+Math.sin(c)*a,u=i+Math.cos(c)*a;if(!rg(h,u)||!Yn(h,u)||dh(h,u))continue;let d=0;for(;d<a&&Un(h-Math.sin(c)*d,u-Math.cos(c)*d)!=1;)d+=1;let p=a-d,m=0;for(let _=0;_<8;_++)Un(h+Math.cos(_*.785)*3,u+Math.sin(_*.785)*3)!=1&&m++;let y=0;for(let _=0;_<8;_++)Un(h+Math.cos(_*.785)*9,u+Math.sin(_*.785)*9)!=1&&y++;let x=(y<4?-25:0)-Math.max(0,o-a)*.5+Math.min(d,o)-p*.9+m*1.5-Math.abs(d-o)*.35;(!s||x>s[0])&&(s=[x,h,u])}s?xo(s[1],s[2]):xo(e,i),N.yaw=Math.atan2(N.x-e,N.z-i),N.pitch=Ne(Math.atan2(t.y-3-N.y,Math.hypot(N.x-e,N.z-i))*.55,.02,.55)}),rn(t.n)}function Ld(n){Yt("#fade").classList.add("on"),setTimeout(async()=>{n();{let t=performance.now();for(go();!og()&&performance.now()-t<9e3;)await new Promise(e=>setTimeout(e,60)),go()}setTimeout(()=>Yt("#fade").classList.remove("on"),120)},240)}function Md(){let[n,t]=Tt.alley(18.5,-.75),[e,i]=Tt.alley(40,-.2);xo(n,t),N.yaw=Math.atan2(n-e,t-i),N.pitch=.06}function Ph(){let n=mi;Yt("#keys").innerHTML=n?"<b>Y</b>fly / land<b>RT</b>faster<b>B</b>about this place<b>LB RB</b>next landmark<b>\u2630</b>map<b>\u25C4 \u25BA</b>time of day":"<b>WASD</b>move<b>mouse</b>look<b>Shift</b>faster<b>F</b>fly / land<b>E</b>about this place<b>M</b>map<b>[&nbsp;]</b>time of day"}var vg,gi=Yt("#map"),Bt=gi.getContext("2d");function ji(){tn=!tn,document.body.classList.toggle("menu",tn),tn?(document.pointerLockElement&&document.exitPointerLock(),Zt.x=N.x,Zt.z=N.z,Ji=null,Bf()):(Yt("#find").blur(),yg())}var Ji=null,ii=null,xn=null,Da=null,Pa=!1,Uh=(n,t)=>{let e=(t-4.9003)*67900,i=-(n-52.3789)*111250;if(!(Math.hypot(e,i)<25e3))return isFinite(e+i)?[e,i,1]:null;for(let s=0;s<6;s++){let[r,o]=ah(e,i);e+=(t-o)*67900,i-=(n-r)*111250}return[e,i]};function yg(){Da!=null&&(navigator.geolocation.clearWatch(Da),Da=null),xn=null,Pa=!1}function bg(){if(xn){Yn(xn.x,xn.z)?Sd(xn.x,xn.z,"You are here"):J0();return}if(!navigator.geolocation){rn("This device cannot share its location");return}Pa=!0,rn("Finding you"),Da==null&&(Da=navigator.geolocation.watchPosition(n=>{let t=Uh(n.coords.latitude,n.coords.longitude);if(!t)return;let e=!xn;xn={x:t[0],z:t[1],r:n.coords.accuracy||20},e&&Pa&&(Pa=!1,Yn(xn.x,xn.z)?Sd(xn.x,xn.z,"You are here"):J0())},n=>{Pa=!1,yg(),rn(n.code==1?"Location is switched off for this app. Allow it in your browser or phone settings":"No position yet. Try again outdoors")},{enableHighAccuracy:!0,maximumAge:5e3,timeout:2e4}))}var vM=()=>new Promise((n,t)=>{if(!navigator.geolocation)return t(new Error("This device cannot share its location"));navigator.geolocation.getCurrentPosition(e=>{let i=Uh(e.coords.latitude,e.coords.longitude);if(!i||!Yn(i[0],i[1])){let s=i?Math.hypot(i[0],i[1])/1e3:0;return t(new Error(`You are ${s?s<10?s.toFixed(1)+" km":Math.round(s)+" km":"far"} from Centraal, outside this map. Starting from where you stand in the app`))}n({x:i[0],z:i[1]})},e=>t(new Error(e.code==1?"Location is switched off for this app. Allow it in your browser or phone settings":"No position yet. Try again outdoors")),{enableHighAccuracy:!0,maximumAge:15e3,timeout:15e3})});function J0(){let n=Math.hypot(xn.x,xn.z)/1e3;rn(`You are ${n<10?n.toFixed(1):Math.round(n)} km from Centraal, outside this map`)}Yt("#me").onclick=()=>bg();function Sd(n,t,e,i){Ji=e?{x:n,z:t,n:e}:null,ii=[n,t],!i&&Zt.s<1.6&&(Zt.s=2.2)}var za=()=>Ji&&Math.hypot(Ji.x-Zt.x,Ji.z-Zt.z)<12?Ji.n:null;function yM(n,t){let e=1100/Zt.s*n;if(ii){let i=1-Math.exp(-n*11);Zt.x+=(ii[0]-Zt.x)*i,Zt.z+=(ii[1]-Zt.z)*i,Math.hypot(ii[0]-Zt.x,ii[1]-Zt.z)<.3&&([Zt.x,Zt.z]=ii,ii=null)}if(dr){(Dt.mx||Dt.my)&&(ii=null,Uf()),Zt.x+=Dt.mx*e,Zt.z+=Dt.my*e,Zt.s=Ne(Zt.s*Math.exp(-Dt.ly*1.6*n),.25,8),md-=n;let i=s=>dr.buttons[s]&&dr.buttons[s].pressed;for(let[s,r]of[[13,()=>ch(1)],[12,()=>ch(-1)],[14,()=>hh(-1)],[15,()=>hh(1)]])i(s)&&(t[s]||md<0)&&(md=t[s]?.35:.08,r());t[0]&&(Nf()||Mg()),t[2]&&!Of()&&_a(Zt.x,Zt.z,za()),t[7]&&io(Zt.x,Zt.z,za()),t[1]&&ji(),t[3]&&va(1),t[4]&&!uh(-1)&&va(-1),t[5]&&!uh(1)&&va(1)}tn&&Sg()}var md=0;function Mg(){let n=Zt.x,t=Zt.z,e=za(),i=Xn.findIndex(s=>s.n==e);if(!Yn(n,t)){rn("That is outside the map");return}if(ji(),i>=0){Id(i);return}Ld(()=>{xo(n,t)||rn("No dry land there")})}function Sg(){let n=gi.clientWidth,t=gi.clientHeight,e=Zt.s*.6,i=Math.min(2,devicePixelRatio||1);gi.width=n*i,gi.height=t*i,Bt.setTransform(i,0,0,i,0,0),Zt.x=Ne(Zt.x,-3300,2400),Zt.z=Ne(Zt.z,-2400,3100),Bt.fillStyle="#24282e",Bt.fillRect(0,0,n,t);let s=a=>(a-Zt.x)*e+n/2,r=a=>(a-Zt.z)*e+t/2;Bt.imageSmoothingEnabled=!0,Bt.drawImage(vg,s(Ct.x0-Ct.ox),r(-(Ct.y1-Ct.oy)),(Ct.x1-Ct.x0)*e,(Ct.y1-Ct.y0)*e),kf(Bt,s,r,e,n,t),Bt.font='600 13px "Segoe UI",system-ui',Bt.textAlign="center";for(let a of Xn){let l=s(a.x),c=r(a.z);l<-50||c<0||l>n+50||c>t||(Bt.fillStyle="#ffb547",Bt.beginPath(),Bt.arc(l,c,4,0,7),Bt.fill(),e>.5&&(Bt.lineWidth=3,Bt.strokeStyle="#15181c",Bt.strokeText(a.n,l,c-9),Bt.fillStyle="#fff",Bt.fillText(a.n,l,c-9)))}if(zf(Bt,s,r),xn){let a=s(xn.x),l=r(xn.z);Bt.fillStyle="#3d8bff33",Bt.beginPath(),Bt.arc(a,l,Math.max(8,xn.r*e),0,7),Bt.fill(),Bt.fillStyle="#3d8bff",Bt.strokeStyle="#fff",Bt.lineWidth=3,Bt.beginPath(),Bt.arc(a,l,8,0,7),Bt.fill(),Bt.stroke()}Bt.save(),Bt.translate(s(N.x),r(N.z)),Bt.rotate(-N.yaw),Bt.fillStyle="#ff4d3d",Bt.strokeStyle="#fff",Bt.lineWidth=2,Bt.beginPath(),Bt.moveTo(0,-12),Bt.lineTo(8,9),Bt.lineTo(0,5),Bt.lineTo(-8,9),Bt.closePath(),Bt.fill(),Bt.stroke(),Bt.restore(),Bt.strokeStyle="#fff",Bt.lineWidth=2,Bt.beginPath(),Bt.arc(n/2,t/2,11,0,7),Bt.moveTo(n/2-18,t/2),Bt.lineTo(n/2-6,t/2),Bt.moveTo(n/2+6,t/2),Bt.lineTo(n/2+18,t/2),Bt.moveTo(n/2,t/2-18),Bt.lineTo(n/2,t/2-6),Bt.moveTo(n/2,t/2+6),Bt.lineTo(n/2,t/2+18),Bt.stroke();let o=Yn(Zt.x,Zt.z);{let a=ii?Ji?Ji.n:Yt("#pname").textContent:o?za()||Pd(Zt.x,Zt.z)||"Here":"Outside the map";Yt("#pname").textContent!=a&&(Yt("#pname").textContent=a),Yt("#under").classList.toggle("no",!o)}}var ms=new Map,Na=0,Ua=0;gi.onpointerdown=n=>{ms.set(n.pointerId,[n.clientX,n.clientY]),gi.setPointerCapture?.(n.pointerId),ms.size==1&&(Na=0),Ua=0};gi.onpointermove=n=>{let t=ms.get(n.pointerId);if(!t)return;let e=Zt.s*.6;if(ms.size==1){let i=n.clientX-t[0],s=n.clientY-t[1];Na+=Math.abs(i)+Math.abs(s),Na>6&&(ii=null,Zt.x-=i/e,Zt.z-=s/e)}if(ms.set(n.pointerId,[n.clientX,n.clientY]),ms.size==2){Na=99;let[i,s]=[...ms.values()],r=Math.hypot(i[0]-s[0],i[1]-s[1]);Ua&&(Zt.s=Ne(Zt.s*r/Ua,.25,8)),Ua=r}};gi.onpointerup=gi.onpointercancel=n=>{if(ms.size==1&&Na<=6&&n.type=="pointerup"){let t=gi.getBoundingClientRect(),e=Zt.s*.6;Ji=null,ii=[Zt.x+(n.clientX-t.left-t.width/2)/e,Zt.z+(n.clientY-t.top-t.height/2)/e]}ms.delete(n.pointerId),Ua=0};gi.onwheel=n=>{Zt.s=Ne(Zt.s*Math.exp(-n.deltaY*.0012),.25,8),n.preventDefault()};addEventListener("keydown",n=>{if(n.target.id=="find"){n.code=="Escape"&&ji(),n.code=="Enter"&&(Yt("#list .row")?.click(),Yt("#find").blur());return}if(n.target.tagName!="INPUT"&&!wn[n.code]&&(wn[n.code]=!0,(n.code=="KeyM"||n.code=="Escape"&&tn)&&ji(),!tn)){if(ze){let t={Space:"pause",Escape:"stop",KeyF:"air",BracketLeft:"slow",BracketRight:"fast",KeyN:"next",KeyB:"back"}[n.code];t&&ds(t),n.preventDefault();return}n.code=="KeyF"&&Rd(),n.code=="KeyE"&&ka(),n.code=="KeyQ"&&(Yt("#card").classList.contains("on")?Ch(1):ka()),n.code=="BracketLeft"&&(si-=1),n.code=="BracketRight"&&(si+=1),n.code=="KeyH"&&_g(),n.code=="KeyG"&&Rh((Tt.q+1)%3),n.code=="KeyN"&&bd(1),n.code=="Space"&&!N.fly&&N.ground&&(N.vy=4.2,N.ground=!1),["Space","ArrowUp","ArrowDown"].includes(n.code)&&n.preventDefault()}});addEventListener("keyup",n=>{wn[n.code]=!1});addEventListener("blur",()=>{for(let n in wn)wn[n]=!1});Fa.onclick=()=>{!sn&&!document.body.classList.contains("tch")&&!tn&&!Ga.has("shot")&&Fa.requestPointerLock?.()};addEventListener("mousemove",n=>{document.pointerLockElement==Fa&&!tn&&(N.yaw-=n.movementX*.0021,N.pitch=Ne(N.pitch-n.movementY*.0021*(Tt.inv?-1:1),-1.5,1.5))});document.querySelectorAll("#tour button").forEach(n=>n.onclick=()=>ds(n.dataset.k));Yt("#mclose").onclick=()=>ji();Yt("#open").onclick=()=>ji();function pr(){let n=innerWidth,t=innerHeight;Ve.setPixelRatio(Math.min(di,sn?devicePixelRatio:1.5)),Ve.setSize(n,t,!1),Te.aspect=n/t,Te.updateProjectionMatrix();let e=sn?1:Ki().ref==1?.5:1;vd.setSize(Math.max(2,n*e|0),Math.max(2,t*e|0))}addEventListener("resize",pr);var wd=0,gd=0,Mh=0;function Td(){Oa++,Ae.uTime.value=performance.now()/1e3%3600;let n=Math.max(0,N.y-2);Te.position.set(N.x,N.y+(N.fly?.6:N.eye+Math.sin(N.bob*3.14)*.022*Math.min(1,Math.hypot(N.vx,N.vz)/2)),N.z),Te.rotation.set(N.pitch,N.yaw,0,"YXZ"),Te.near=Ne(.08+n*.012,.08,3),Te.updateProjectionMatrix(),Te.updateMatrixWorld(),Ae.uEye.value.copy(Te.position);let t=Math.min(sM(),(sn?Ne(800+n*4,800,1450):Ne(1e3+n*42,1e3,7e3))*Ki().d*(Tt.dk||1));Ae.uFog.value=sn||t<900?1.65/t:1.35/Ne(t*1.15,900,8500),Ve.info.reset(),aM(),hM(),Ae.uEye.value.copy(Te.position),fM(),Cd(Te,t,0),Ve.setClearColor(0,1),Ve.clear(),Ve.render(wh,Te),Ve.render(qn,Te)}function wg(n){requestAnimationFrame(wg);let t=n-wd;wd=n;let e=Math.min(.05,t/1e3);if(lg(e),Math.abs(si-Ii)>.001&&(Ii+=(si-Ii)*(1-Math.exp(-e*2.2)),si>=24&&Ii>=24&&(Ii-=24,si-=24),si<0&&Ii<0&&(Ii+=24,si+=24)),dg(e),(!tn||Oa%10==0)&&Td(),Oa%2==0&&(pg(),Vf(tn||fr),Nh()),n-Z0>350){Z0=n;let i=gM()?"Haringpakkerssteeg":Pd(N.x,N.z);i!=yd&&(yd=i,Yt("#st").textContent=i);let s=(Ii+24)%24;Yt("#hr").textContent=String(s|0).padStart(2,"0")+":"+String(s%1*60|0).padStart(2,"0")+(N.fly&&"  \xB7  "+Math.max(0,N.y-Qe(N.x,N.z))|0||""),Yt("#hr").textContent=String(s|0).padStart(2,"0")+":"+String(s%1*60|0).padStart(2,"0")+(N.fly?`  \xB7  ${Math.max(0,Math.round(N.y-Qe(N.x,N.z)))} m up`:"");let r=Dh(),o=r?r.n:"";Yt("#near").textContent=o&&!Yt("#card").classList.contains("on")?!mi&&Lh()?o:`${mi?"B":"E"}  ${o}`:"",Yt("#card").classList.contains("on")&&Tt.cardL&&Math.hypot(Tt.cardL.x-N.x,Tt.cardL.z-N.z)>(Tt.cardL.yr==null?60:450)&&Ha()}if(n-k0>250&&(k0=n,go(),document.body.classList.toggle("fly",N.fly&&!ze),Yt("#tfly").textContent=N.fly?"Land":"Fly"),tn||T0(t),t<200&&!tn&&(gd+=t,Mh++,Mh>=45)){let i=gd/Mh,[s,r]=Ki().px;Tt.ms=i,sn&&!Tt.half&&i>31&&i<36&&di<=s&&(Tt.hc=(Tt.hc||0)+1)>4&&(Tt.half=1,Tt.dk=1,di=(s+r)/2,pr());let o=Tt.half?37:18.6,a=Tt.half?34.5:16.9;i>o&&di>s?(di=Math.max(s,di-.08),pr()):i>o&&di<=s?Tt.dk=Math.max(.45,(Tt.dk||1)-.08):i<a&&(Tt.dk||1)<1?Tt.dk=Math.min(1,Tt.dk+.04):i<a&&di<r&&(Tt.up=(Tt.up||0)+1)>6&&(di=Math.min(r,di+.05),Tt.up=0,pr()),i>a+.6&&(Tt.up=0),gd=Mh=0}}var Dd={build:"4",phone:sn,quiet:Ga.has("shot"),home:!!navigator.standalone||matchMedia("(display-mode: standalone)").matches||matchMedia("(display-mode: fullscreen)").matches,touring:()=>!!ze,fly:()=>Rd(),tap:(n,t)=>{xg(n,t)||cg(n,t)},changed:n=>{n&&(mi=!1),Ph()},now:()=>({street:yd||"the alley",fly:N.fly,tiles:[...xs.values()].filter(n=>n.ok).length,tris:(Ve.info.render.triangles/1e6).toFixed(2),px:di.toFixed(1)}),stats:()=>({...Dd.now(),q:Ki().n,dk:(Tt.dk||1).toFixed(2)+(Tt.half?", 30 fps mode":""),load:Tt.load,gpu:(()=>{try{let n=Ve.getContext(),t=n.getExtension("WEBGL_debug_renderer_info");return n.getParameter(t?t.UNMASKED_RENDERER_WEBGL:n.RENDERER)}catch{return"?"}})()})};Fa.addEventListener("webglcontextlost",n=>{n.preventDefault(),Yt("#lost").classList.add("on")});Yt("#again").onclick=()=>location.reload();Yt("#shx").onclick=()=>wa();"serviceWorker"in navigator&&location.protocol!="file:"&&navigator.serviceWorker.register("sw.js").catch(()=>{});async function Tg(){if(!location.hash.startsWith("#w="))return;let n=await _h(location.hash);if(history.replaceState(null,"",location.pathname+location.search),!n||!n.stops.length){rn("That walk link is damaged");return}fh(n),sn&&!Dd.home&&rd(n)}addEventListener("hashchange",Tg);var bM=()=>{let n=(si+24)%24;return String(n|0).padStart(2,"0")+":"+String(Math.round(n%1*60)).padStart(2,"0")},MM={nowMin:()=>{try{let[n,t]=new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Amsterdam",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(new Date).split(":");return+n*60+ +t}catch{return 600}},fix:vM,phone:sn,send:n=>id(n),bring:()=>sd(n=>fh(n),(n,t)=>{let e=Uh(n,t);return e&&!e[2]?e:null}),report:()=>A0(),clock:bM,time:n=>{si+=n},db:Mn,ready:hd,check:()=>co(sn),saveAll:n=>ud(sn,n)};(async()=>{try{await nM(),vg=await Q0(AMS.photos.map),iM(),lM(),await oM(),mM(),await Lf({P:N,H:Ct,U:Ae,ST:Tt,scene:qn,cam:Te,terr:Qe,surf:La,cell:Un,roofH:Vs,inside:Yn,place:xo,fade:Ld,toast:rn,mat:ur,lms:Xn,mapC:Zt,focus:Sd,stopGlide:()=>{ii=null,Ji=null},pickName:za,goto:Mg,closeMenu:()=>{tn&&ji()},padOn:()=>mi&&!!dr,saveSt:j0,setQ:Rh,QL:Ki,X:MM},Tt.sd),Ad=!0,pr(),Ph(),Md(),window.G={choose:Ba,others:Ch,tapLabel:xg,marker:Nh,cand:Dh,get near(){return Eh},tapWalk:cg,goTo:fg,local:Uh,whereAmI:bg,SH:od,DB:fd,get auto(){return pi},stop:()=>{pi=null},touchy:Lh,stream:()=>go(),tilesInfo:()=>[xs.size,mr.length],get hb(){return Gs(Ct.hboats[0],Ct.hboats[1]*6,Float32Array)},PL:Zf,H:Ct,P:N,U:Ae,ST:Tt,R:Ve,cam:Te,draw:Td,step:dg,control:lg,place:xo,lms:Xn,goLM:Id,cell:Un,terr:Qe,roofH:Vs,inside:Yn,street:Pd,setHour:n=>{Ii=si=n},setQ:Rh,toggleMenu:ji,tags:pg,mapC:Zt,drawMap:Sg,size:pr,inp:Dt,K:wn,info:ka,fr:()=>Oa,list,start:Md,blocked:_s,surf:La},fo(.97,"Opening the door");{S0({...Dd,info:()=>ka()}),N.vx=N.vz=0,go();for(let n=0;!og()&&n<900;n++)await new Promise(t=>setTimeout(t,60)),go(),n%8==0&&fo(.7+.25*Math.min(1,n/80),"Laying out the first streets");Tt.load=((performance.now()-Tt.t0)/1e3).toFixed(1)}Td(),Yt("#load").classList.add("off"),Ga.has("shot")?window.READY=1:requestAnimationFrame(n=>{wd=n,wg(n)}),Tg(),setTimeout(()=>{Yt("#sharebox.on,#help.on")||rn("Haringpakkerssteeg, Amsterdam")},900)}catch(n){console.error(n),Yt("#ltxt").textContent="Could not start: "+(n.message||n)}})();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
