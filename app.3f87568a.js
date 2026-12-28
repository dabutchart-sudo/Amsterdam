(()=>{var hg=Object.defineProperty;var Ra=(i,t)=>{for(var e in t)hg(i,e,{get:t[e],enumerable:!0})};var rp=0,iu=1,op=2;var Go=1,ap=2,Dr=3,ys=0,pn=1,Bn=2,qs=0,Nr=1,su=2,ru=3,ou=4,lp=5;var Ys=100,cp=101,hp=102,up=103,fp=104,dp=200,pp=201,mp=202,gp=203,au=204,lu=205,xp=206,_p=207,vp=208,yp=209,bp=210,Mp=211,Sp=212,wp=213,Tp=214,rl=0,ol=1,al=2,vr=3,ll=4,cl=5,hl=6,ul=7,cu=0,Ap=1,Ep=2,Ni=0,hu=1,uu=2,fu=3,du=4,pu=5,mu=6,gu=7;var xu=300,ji=301,bs=302,Vo=303,Ho=304,fl=1e3,Ri=1001,dl=1002,De=1003,Vl=1004;var _u=1005;var sn=1006,Cp=1007;var Qi=1008;var Zn=1009,vu=1010,yu=1011,Ur=1012,Hl=1013,yi=1014,si=1015,bi=1016,Wl=1017,Xl=1018,$s=1020,bu=35902,Mu=35899,Su=1021,wu=1022,Mi=1023,Ii=1026,Ui=1027,Tu=1028,ql=1029,Fi=1030,Yl=1031;var $l=1033,Wo=33776,Xo=33777,qo=33778,Yo=33779,Zl=35840,Jl=35841,Kl=35842,jl=35843,Ql=36196,tc=37492,ec=37496,nc=37488,ic=37489,$o=37490,sc=37491,rc=37808,oc=37809,ac=37810,lc=37811,cc=37812,hc=37813,uc=37814,fc=37815,dc=37816,pc=37817,mc=37818,gc=37819,xc=37820,_c=37821,vc=36492,yc=36494,bc=36495,Mc=36283,Sc=36284,Zo=36285,wc=36286;var fo=2300,pl=2301,il=2302,Yh=2303,$h=2400,Zh=2401,Jh=2402;var Rp=3200;var Au=0,Pp=1,ts="",Xn="srgb",Hs="srgb-linear",po="linear",be="srgb";var sl=7680;var Ip=519,Lp=512,Dp=513,Np=514,Eu=515,Up=516,Fp=517,Cu=518,Ru=519,Op=35044;var Pu="300 es",ei=2e3,mo=2001;function ug(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var fg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(fg.Float16Array=Float16Array);function dg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function go(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Bp(){let i=go("canvas");return i.style.display="block",i}var Rd={},yr=null;function Iu(...i){let t="THREE."+i.shift();yr?yr("log",t,...i):console.log(t,...i)}function kp(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function qt(...i){i=kp(i);let t="THREE."+i.shift();if(yr)yr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Wt(...i){i=kp(i);let t="THREE."+i.shift();if(yr)yr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Pi(...i){let t=i.join(" ");t in Rd||(Rd[t]=!0,qt(...i))}function zp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Gp={[rl]:rl,[al]:hl,[ll]:ll,[vr]:cl,[ol]:ol,[hl]:al,[ul]:ul,[cl]:vr},Li=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var bh=Math.PI/180,ml=180/Math.PI;function Fr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(bn[i&255]+bn[i>>8&255]+bn[i>>16&255]+bn[i>>24&255]+"-"+bn[t&255]+bn[t>>8&255]+"-"+bn[t>>16&15|64]+bn[t>>24&255]+"-"+bn[e&63|128]+bn[e>>8&255]+"-"+bn[e>>16&255]+bn[e>>24&255]+bn[n&255]+bn[n>>8&255]+bn[n>>16&255]+bn[n>>24&255]).toLowerCase()}function oe(i,t,e){return Math.max(t,Math.min(e,i))}function pg(i,t){return(i%t+t)%t}function Mh(i,t,e){return(1-e)*i+e*t}function Tc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Lu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function mg(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Lu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function gg(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Lu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var rt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ni=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],p=r[o+1],m=r[o+2],y=r[o+3];if(u!==y||l!==d||c!==p||h!==m){let x=l*d+c*p+h*m+u*y;x<0&&(d=-d,p=-p,m=-m,y=-y,x=-x);let _=1-a;if(x<.9995){let S=Math.acos(x),R=Math.sin(S);_=Math.sin(_*S)/R,a=Math.sin(a*S)/R,l=l*_+d*a,c=c*_+p*a,h=h*_+m*a,u=u*_+y*a}else{l=l*_+d*a,c=c*_+p*a,h=h*_+m*a,u=u*_+y*a;let S=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=S,c*=S,h*=S,u*=S}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],p=r[o+2],m=r[o+3];return t[e]=a*m+h*u+l*p-c*d,t[e+1]=l*m+h*d+c*u-a*p,t[e+2]=c*m+h*p+a*d-l*u,t[e+3]=h*m-a*u-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),p=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u-d*p*m;break;case"YXZ":this._x=d*h*u+c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u+d*p*m;break;case"ZXY":this._x=d*h*u-c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u-d*p*m;break;case"ZYX":this._x=d*h*u-c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u+d*p*m;break;case"YZX":this._x=d*h*u+c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u-d*p*m;break;case"XZY":this._x=d*h*u-c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u+d*p*m;break;default:qt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(oe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Pd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Pd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Sh.copy(this).projectOnVector(t),this.sub(Sh)}reflect(t){return this.sub(Sh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Sh=new B,Pd=new ni,Jt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],m=n[8],y=s[0],x=s[3],_=s[6],S=s[1],R=s[4],w=s[7],C=s[2],v=s[5],f=s[8];return r[0]=o*y+a*S+l*C,r[3]=o*x+a*R+l*v,r[6]=o*_+a*w+l*f,r[1]=c*y+h*S+u*C,r[4]=c*x+h*R+u*v,r[7]=c*_+h*w+u*f,r[2]=d*y+p*S+m*C,r[5]=d*x+p*R+m*v,r[8]=d*_+p*w+m*f,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,p=c*r-o*l,m=e*u+n*d+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return t[0]=u*y,t[1]=(s*c-h*n)*y,t[2]=(a*n-s*o)*y,t[3]=d*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-a*e)*y,t[6]=p*y,t[7]=(n*l-c*e)*y,t[8]=(o*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Pi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(wh.makeScale(t,e)),this}rotate(t){return Pi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(wh.makeRotation(-t)),this}translate(t,e){return Pi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(wh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},wh=new Jt,Id=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ld=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xg(){let i={enabled:!0,workingColorSpace:Hs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===be&&(s.r=Zi(s.r),s.g=Zi(s.g),s.b=Zi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===be&&(s.r=_r(s.r),s.g=_r(s.g),s.b=_r(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ts?po:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Hs]:{primaries:t,whitePoint:n,transfer:po,toXYZ:Id,fromXYZ:Ld,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Xn},outputColorSpaceConfig:{drawingBufferColorSpace:Xn}},[Xn]:{primaries:t,whitePoint:n,transfer:be,toXYZ:Id,fromXYZ:Ld,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Xn}}}),i}var de=xg();function Zi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function _r(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var rr,gl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{rr===void 0&&(rr=go("canvas")),rr.width=t.width,rr.height=t.height;let s=rr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=rr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=go("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Zi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Zi(e[n]/255)*255):e[n]=Zi(e[n]);return{data:e,width:t.width,height:t.height}}else return qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},_g=0,br=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:_g++}),this.uuid=Fr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Th(s[o].image)):r.push(Th(s[o]))}else r=Th(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Th(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?gl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(qt("Texture: Unable to serialize Texture."),{})}var vg=0,Ah=new B,wn=class i extends Li{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ri,s=Ri,r=sn,o=Qi,a=Mi,l=Zn,c=i.DEFAULT_ANISOTROPY,h=ts){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vg++}),this.uuid=Fr(),this.name="",this.source=new br(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ah).x}get height(){return this.source.getSize(Ah).y}get depth(){return this.source.getSize(Ah).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){qt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==xu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case fl:t.x=t.x-Math.floor(t.x);break;case Ri:t.x=t.x<0?0:1;break;case dl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case fl:t.y=t.y-Math.floor(t.y);break;case Ri:t.y=t.y<0?0:1;break;case dl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};wn.DEFAULT_IMAGE=null;wn.DEFAULT_MAPPING=xu;wn.DEFAULT_ANISOTROPY=1;var Fe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=oe(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],m=l[9],y=l[2],x=l[6],_=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(m-x)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(m+x)<.1&&Math.abs(c+p+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let R=(c+1)/2,w=(p+1)/2,C=(_+1)/2,v=(h+d)/4,f=(u+y)/4,g=(m+x)/4;return R>w&&R>C?R<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(R),s=v/n,r=f/n):w>C?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=v/s,r=g/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=f/r,s=g/r),this.set(n,s,r,e),this}let S=Math.sqrt((x-m)*(x-m)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(x-m)/S,this.y=(u-y)/S,this.z=(d-h)/S,this.w=Math.acos((c+p+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this.w=oe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this.w=oe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},xl=class extends Li{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:sn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Fe(0,0,t,e),this.scissorTest=!1,this.viewport=new Fe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new wn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:sn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new br(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tn=class extends xl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},xo=class extends wn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=De,this.minFilter=De,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var _l=class extends wn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=De,this.minFilter=De,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Gt=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,h,u,d,p,m,y,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,d,p,m,y,x)}set(t,e,n,s,r,o,a,l,c,h,u,d,p,m,y,x){let _=this.elements;return _[0]=t,_[4]=e,_[8]=n,_[12]=s,_[1]=r,_[5]=o,_[9]=a,_[13]=l,_[2]=c,_[6]=h,_[10]=u,_[14]=d,_[3]=p,_[7]=m,_[11]=y,_[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/or.setFromMatrixColumn(t,0).length(),r=1/or.setFromMatrixColumn(t,1).length(),o=1/or.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,p=o*u,m=a*h,y=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+m*c,e[5]=d-y*c,e[9]=-a*l,e[2]=y-d*c,e[6]=m+p*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,p=l*u,m=c*h,y=c*u;e[0]=d+y*a,e[4]=m*a-p,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=p*a-m,e[6]=y+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,p=l*u,m=c*h,y=c*u;e[0]=d-y*a,e[4]=-o*u,e[8]=m+p*a,e[1]=p+m*a,e[5]=o*h,e[9]=y-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,p=o*u,m=a*h,y=a*u;e[0]=l*h,e[4]=m*c-p,e[8]=d*c+y,e[1]=l*u,e[5]=y*c+d,e[9]=p*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,p=o*c,m=a*l,y=a*c;e[0]=l*h,e[4]=y-d*u,e[8]=m*u+p,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*u+m,e[10]=d-y*u}else if(t.order==="XZY"){let d=o*l,p=o*c,m=a*l,y=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+y,e[5]=o*h,e[9]=p*u-m,e[2]=m*u-p,e[6]=a*h,e[10]=y*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(yg,t,bg)}lookAt(t,e,n){let s=this.elements;return Hn.subVectors(t,e),Hn.lengthSq()===0&&(Hn.z=1),Hn.normalize(),fs.crossVectors(n,Hn),fs.lengthSq()===0&&(Math.abs(n.z)===1?Hn.x+=1e-4:Hn.z+=1e-4,Hn.normalize(),fs.crossVectors(n,Hn)),fs.normalize(),Pa.crossVectors(Hn,fs),s[0]=fs.x,s[4]=Pa.x,s[8]=Hn.x,s[1]=fs.y,s[5]=Pa.y,s[9]=Hn.y,s[2]=fs.z,s[6]=Pa.z,s[10]=Hn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],m=n[2],y=n[6],x=n[10],_=n[14],S=n[3],R=n[7],w=n[11],C=n[15],v=s[0],f=s[4],g=s[8],M=s[12],b=s[1],A=s[5],I=s[9],P=s[13],U=s[2],D=s[6],H=s[10],F=s[14],V=s[3],G=s[7],q=s[11],et=s[15];return r[0]=o*v+a*b+l*U+c*V,r[4]=o*f+a*A+l*D+c*G,r[8]=o*g+a*I+l*H+c*q,r[12]=o*M+a*P+l*F+c*et,r[1]=h*v+u*b+d*U+p*V,r[5]=h*f+u*A+d*D+p*G,r[9]=h*g+u*I+d*H+p*q,r[13]=h*M+u*P+d*F+p*et,r[2]=m*v+y*b+x*U+_*V,r[6]=m*f+y*A+x*D+_*G,r[10]=m*g+y*I+x*H+_*q,r[14]=m*M+y*P+x*F+_*et,r[3]=S*v+R*b+w*U+C*V,r[7]=S*f+R*A+w*D+C*G,r[11]=S*g+R*I+w*H+C*q,r[15]=S*M+R*P+w*F+C*et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],p=t[14],m=t[3],y=t[7],x=t[11],_=t[15],S=l*p-c*d,R=a*p-c*u,w=a*d-l*u,C=o*p-c*h,v=o*d-l*h,f=o*u-a*h;return e*(y*S-x*R+_*w)-n*(m*S-x*C+_*v)+s*(m*R-y*C+_*f)-r*(m*w-y*v+x*f)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],p=t[11],m=t[12],y=t[13],x=t[14],_=t[15],S=e*a-n*o,R=e*l-s*o,w=e*c-r*o,C=n*l-s*a,v=n*c-r*a,f=s*c-r*l,g=h*y-u*m,M=h*x-d*m,b=h*_-p*m,A=u*x-d*y,I=u*_-p*y,P=d*_-p*x,U=S*P-R*I+w*A+C*b-v*M+f*g;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/U;return t[0]=(a*P-l*I+c*A)*D,t[1]=(s*I-n*P-r*A)*D,t[2]=(y*f-x*v+_*C)*D,t[3]=(d*v-u*f-p*C)*D,t[4]=(l*b-o*P-c*M)*D,t[5]=(e*P-s*b+r*M)*D,t[6]=(x*w-m*f-_*R)*D,t[7]=(h*f-d*w+p*R)*D,t[8]=(o*I-a*b+c*g)*D,t[9]=(n*b-e*I-r*g)*D,t[10]=(m*v-y*w+_*S)*D,t[11]=(u*w-h*v-p*S)*D,t[12]=(a*M-o*A-l*g)*D,t[13]=(e*A-n*M+s*g)*D,t[14]=(y*R-m*C-x*S)*D,t[15]=(h*C-u*R+d*S)*D,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,p=r*h,m=r*u,y=o*h,x=o*u,_=a*u,S=l*c,R=l*h,w=l*u,C=n.x,v=n.y,f=n.z;return s[0]=(1-(y+_))*C,s[1]=(p+w)*C,s[2]=(m-R)*C,s[3]=0,s[4]=(p-w)*v,s[5]=(1-(d+_))*v,s[6]=(x+S)*v,s[7]=0,s[8]=(m+R)*f,s[9]=(x-S)*f,s[10]=(1-(d+y))*f,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=or.set(s[0],s[1],s[2]).length(),a=or.set(s[4],s[5],s[6]).length(),l=or.set(s[8],s[9],s[10]).length();r<0&&(o=-o),mi.copy(this);let c=1/o,h=1/a,u=1/l;return mi.elements[0]*=c,mi.elements[1]*=c,mi.elements[2]*=c,mi.elements[4]*=h,mi.elements[5]*=h,mi.elements[6]*=h,mi.elements[8]*=u,mi.elements[9]*=u,mi.elements[10]*=u,e.setFromRotationMatrix(mi),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=ei,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),p=(n+s)/(n-s),m,y;if(l)m=r/(o-r),y=o*r/(o-r);else if(a===ei)m=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===mo)m=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=ei,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),p=-(n+s)/(n-s),m,y;if(l)m=1/(o-r),y=o/(o-r);else if(a===ei)m=-2/(o-r),y=-(o+r)/(o-r);else if(a===mo)m=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},or=new B,mi=new Gt,yg=new B(0,0,0),bg=new B(1,1,1),fs=new B,Pa=new B,Hn=new B,Dd=new Gt,Nd=new ni,qn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-oe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(oe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-oe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(oe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Dd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Dd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Nd.setFromEuler(this),this.setFromQuaternion(Nd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qn.DEFAULT_ORDER="XYZ";var _o=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Mg=0,Ud=new B,ar=new ni,Wi=new Gt,Ia=new B,ro=new B,Sg=new B,wg=new ni,Fd=new B(1,0,0),Od=new B(0,1,0),Bd=new B(0,0,1),kd={type:"added"},Tg={type:"removed"},lr={type:"childadded",child:null},Eh={type:"childremoved",child:null},Ch=!0,Rh=!0,Di=class i extends Li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mg++}),this.uuid=Fr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new B,e=new qn,n=new ni,s=new B(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Gt},normalMatrix:{value:new Jt}}),this.matrix=new Gt,this.matrixWorld=new Gt,this.matrixAutoUpdate=Ch,this.matrixWorldAutoUpdate=Rh,this.matrixWorldNeedsUpdate=!1,this.layers=new _o,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ar.setFromAxisAngle(t,e),this.quaternion.multiply(ar),this}rotateOnWorldAxis(t,e){return ar.setFromAxisAngle(t,e),this.quaternion.premultiply(ar),this}rotateX(t){return this.rotateOnAxis(Fd,t)}rotateY(t){return this.rotateOnAxis(Od,t)}rotateZ(t){return this.rotateOnAxis(Bd,t)}translateOnAxis(t,e){return Ud.copy(t).applyQuaternion(this.quaternion),this.position.add(Ud.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Fd,t)}translateY(t){return this.translateOnAxis(Od,t)}translateZ(t){return this.translateOnAxis(Bd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Wi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ia.copy(t):Ia.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ro.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wi.lookAt(ro,Ia,this.up):Wi.lookAt(Ia,ro,this.up),this.quaternion.setFromRotationMatrix(Wi),s&&(Wi.extractRotation(s.matrixWorld),ar.setFromRotationMatrix(Wi),this.quaternion.premultiply(ar.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Wt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(kd),lr.child=t,this.dispatchEvent(lr),lr.child=null):Wt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Tg),Eh.child=t,this.dispatchEvent(Eh),Eh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Wi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Wi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Wi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(kd),lr.child=t,this.dispatchEvent(lr),lr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ro,t,Sg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ro,wg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),p=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Pi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ch}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Pi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ch=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Pi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Rh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Pi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Rh=t}};Di.DEFAULT_UP=new B(0,1,0);var Gs=class extends Di{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ag={type:"move"},Mr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let y of t.hand.values()){let x=e.getJointPose(y,n),_=this._getHandJoint(c,y);x!==null&&(_.matrix.fromArray(x.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=x.radius),_.visible=x!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,m=.005;c.inputState.pinching&&d>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ag)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Gs;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Vp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gi={h:0,s:0,l:0},Fs={h:0,s:0,l:0};function Ph(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ge=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Xn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=de.workingColorSpace){return this.r=t,this.g=e,this.b=n,de.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=de.workingColorSpace){if(t=pg(t,1),e=oe(e,0,1),n=oe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ph(o,r,t+1/3),this.g=Ph(o,r,t),this.b=Ph(o,r,t-1/3)}return de.colorSpaceToWorking(this,s),this}setStyle(t,e=Xn){function n(r){r!==void 0&&parseFloat(r)<1&&qt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:qt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Xn){let n=Vp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Zi(t.r),this.g=Zi(t.g),this.b=Zi(t.b),this}copyLinearToSRGB(t){return this.r=_r(t.r),this.g=_r(t.g),this.b=_r(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Xn){return de.workingToColorSpace(Mn.copy(this),t),Math.round(oe(Mn.r*255,0,255))*65536+Math.round(oe(Mn.g*255,0,255))*256+Math.round(oe(Mn.b*255,0,255))}getHexString(t=Xn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.workingToColorSpace(Mn.copy(this),e);let n=Mn.r,s=Mn.g,r=Mn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=de.workingColorSpace){return de.workingToColorSpace(Mn.copy(this),e),t.r=Mn.r,t.g=Mn.g,t.b=Mn.b,t}getStyle(t=Xn){de.workingToColorSpace(Mn.copy(this),t);let e=Mn.r,n=Mn.g,s=Mn.b;return t!==Xn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(gi),this.setHSL(gi.h+t,gi.s+e,gi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(gi),t.getHSL(Fs),gi.s===0&&(gi.h=Fs.h),Fs.s===0&&(Fs.h=gi.h);let n=Mh(gi.h,Fs.h,e),s=Mh(gi.s,Fs.s,e),r=Mh(gi.l,Fs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mn=new ge;ge.NAMES=Vp;var Sr=class extends Di{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qn,this.environmentIntensity=1,this.environmentRotation=new qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},xi=new B,Xi=new B,Ih=new B,qi=new B,cr=new B,hr=new B,zd=new B,Lh=new B,Dh=new B,Nh=new B,Uh=new Fe,Fh=new Fe,Oh=new Fe,vo=class i{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),xi.subVectors(t,e),s.cross(xi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){xi.subVectors(s,e),Xi.subVectors(n,e),Ih.subVectors(t,e);let o=xi.dot(xi),a=xi.dot(Xi),l=xi.dot(Ih),c=Xi.dot(Xi),h=Xi.dot(Ih),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-a*h)*d,m=(o*h-a*l)*d;return r.set(1-p-m,m,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,qi)===null?!1:qi.x>=0&&qi.y>=0&&qi.x+qi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,qi.x),l.addScaledVector(o,qi.y),l.addScaledVector(a,qi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Uh.setScalar(0),Fh.setScalar(0),Oh.setScalar(0),Uh.fromBufferAttribute(t,e),Fh.fromBufferAttribute(t,n),Oh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Uh,r.x),o.addScaledVector(Fh,r.y),o.addScaledVector(Oh,r.z),o}static isFrontFacing(t,e,n,s){return xi.subVectors(n,e),Xi.subVectors(t,e),xi.cross(Xi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return xi.subVectors(this.c,this.b),Xi.subVectors(this.a,this.b),xi.cross(Xi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;cr.subVectors(s,n),hr.subVectors(r,n),Lh.subVectors(t,n);let l=cr.dot(Lh),c=hr.dot(Lh);if(l<=0&&c<=0)return e.copy(n);Dh.subVectors(t,s);let h=cr.dot(Dh),u=hr.dot(Dh);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(cr,o);Nh.subVectors(t,r);let p=cr.dot(Nh),m=hr.dot(Nh);if(m>=0&&p<=m)return e.copy(r);let y=p*c-l*m;if(y<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(hr,a);let x=h*m-p*u;if(x<=0&&u-h>=0&&p-m>=0)return zd.subVectors(r,s),a=(u-h)/(u-h+(p-m)),e.copy(s).addScaledVector(zd,a);let _=1/(x+y+d);return o=y*_,a=d*_,e.copy(n).addScaledVector(cr,o).addScaledVector(hr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ii=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(_i.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(_i.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=_i.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,_i):_i.fromBufferAttribute(r,o),_i.applyMatrix4(t.matrixWorld),this.expandByPoint(_i);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),La.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),La.copy(n.boundingBox)),La.applyMatrix4(t.matrixWorld),this.union(La)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,_i),_i.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(oo),Da.subVectors(this.max,oo),ur.subVectors(t.a,oo),fr.subVectors(t.b,oo),dr.subVectors(t.c,oo),!Bh(Eg,ur,fr,dr,Da)))return!1;ds.subVectors(fr,ur),ps.subVectors(dr,fr),Os.subVectors(ur,dr);let e=[0,-ds.z,ds.y,0,-ps.z,ps.y,0,-Os.z,Os.y,ds.z,0,-ds.x,ps.z,0,-ps.x,Os.z,0,-Os.x,-ds.y,ds.x,0,-ps.y,ps.x,0,-Os.y,Os.x,0];return Bh(e,ur,fr,dr,Da)?(Na.crossVectors(ds,ps),e=[Na.x,Na.y,Na.z],Bh(e,ur,fr,dr,Da)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,_i).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(_i).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Yi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Yi=[new B,new B,new B,new B,new B,new B,new B,new B],_i=new B,La=new ii,ur=new B,fr=new B,dr=new B,ds=new B,ps=new B,Os=new B,oo=new B,Da=new B,Na=new B,Bs=new B,Eg=[1,0,0,0,1,0,0,0,1];function Bh(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Bs.fromArray(i,r);let a=s.x*Math.abs(Bs.x)+s.y*Math.abs(Bs.y)+s.z*Math.abs(Bs.z),l=t.dot(Bs),c=e.dot(Bs),h=n.dot(Bs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var nn=new B,Ua=new rt,Cg=0,dn=class extends Li{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Op,this.updateRanges=[],this.gpuType=si,this.version=0,this._normalizationScale=t!==void 0?Lu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ua.fromBufferAttribute(this,e),Ua.applyMatrix3(t),this.setXY(e,Ua.x,Ua.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix3(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix4(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyNormalMatrix(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.transformDirection(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):mg(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):gg(t,this.array)}};var yo=class extends dn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var bo=class extends dn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ne=class extends dn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Rg=new ii,ao=new B,kh=new B,wr=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Rg.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ao.subVectors(t,this.center);let e=ao.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ao,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(kh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ao.copy(t.center).add(kh)),this.expandByPoint(ao.copy(t.center).sub(kh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Pg=0,ti=new Gt,zh=new Di,pr=new B,Wn=new ii,lo=new ii,Ei=new B,Fa=new B,Oa=new B,ze=class i extends Li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pg++}),this.uuid=Fr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ug(t)?bo:yo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ti.makeRotationFromQuaternion(t),this.applyMatrix4(ti),this}rotateX(t){return ti.makeRotationX(t),this.applyMatrix4(ti),this}rotateY(t){return ti.makeRotationY(t),this.applyMatrix4(ti),this}rotateZ(t){return ti.makeRotationZ(t),this.applyMatrix4(ti),this}translate(t,e,n){return ti.makeTranslation(t,e,n),this.applyMatrix4(ti),this}scale(t,e,n){return ti.makeScale(t,e,n),this.applyMatrix4(ti),this}lookAt(t){return zh.lookAt(t),zh.updateMatrix(),this.applyMatrix4(zh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(pr).negate(),this.translate(pr.x,pr.y,pr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ne(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ii);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Wn.setFromBufferAttribute(r),this.morphTargetsRelative?(Fa.addVectors(this.boundingBox.min,Wn.min),Oa.addVectors(this.boundingBox.max,Wn.max),this.boundingBox.expandByPoint(Fa),this.boundingBox.expandByPoint(Oa)):(this.boundingBox.expandByPoint(Wn.min),this.boundingBox.expandByPoint(Wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Wt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let n=this.boundingSphere.center;if(Wn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];lo.setFromBufferAttribute(a),this.morphTargetsRelative?(Fa.addVectors(Wn.min,lo.min),Oa.addVectors(Wn.max,lo.max),Wn.expandByPoint(Fa),Wn.expandByPoint(Oa)):(Wn.expandByPoint(lo.min),Wn.expandByPoint(lo.max))}Wn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ei.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ei));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ei.fromBufferAttribute(a,c),l&&(pr.fromBufferAttribute(t,c),Ei.add(pr)),s=Math.max(s,n.distanceToSquared(Ei))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Wt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Wt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new dn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let M=0;M<n.count;M++)a[M]=new B,l[M]=new B;let h=new B,u=new B,d=new B,p=new rt,m=new rt,y=new rt,x=new B,_=new B;function S(M,b,A){c[M]=c[b]=c[A]=1,h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,b),d.fromBufferAttribute(n,A),p.fromBufferAttribute(r,M),m.fromBufferAttribute(r,b),y.fromBufferAttribute(r,A),u.sub(h),d.sub(h),m.sub(p),y.sub(p);let I=1/(m.x*y.y-y.x*m.y);isFinite(I)&&(x.copy(u).multiplyScalar(y.y).addScaledVector(d,-m.y).multiplyScalar(I),_.copy(d).multiplyScalar(m.x).addScaledVector(u,-y.x).multiplyScalar(I),a[M].add(x),a[b].add(x),a[A].add(x),l[M].add(_),l[b].add(_),l[A].add(_))}let R=this.groups;R.length===0&&(R=[{start:0,count:t.count}]);for(let M=0,b=R.length;M<b;++M){let A=R[M],I=A.start,P=A.count;for(let U=I,D=Math.min(t.count,I+P);U<D;U+=3)S(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let w=new B,C=new B,v=new B,f=new B;function g(M){v.fromBufferAttribute(s,M),f.copy(v);let b=a[M];w.copy(b),w.sub(v.multiplyScalar(v.dot(b))).normalize(),w.lengthSq()===0&&(Math.abs(f.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(f,w).normalize()),C.crossVectors(f,b);let I=C.dot(l[M])<0?-1:1;o.setXYZW(M,w.x,w.y,w.z,I)}for(let M=0,b=n.count;M<b;++M)c[M]&&g(M);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new dn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new B,r=new B,o=new B,a=new B,l=new B,c=new B,h=new B,u=new B;if(t)for(let d=0,p=t.count;d<p;d+=3){let m=t.getX(d+0),y=t.getX(d+1),x=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,x),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,x),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ei.fromBufferAttribute(t,e),Ei.normalize(),t.setXYZ(e,Ei.x,Ei.y,Ei.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),p=0,m=0;for(let y=0,x=l.length;y<x;y++){a.isInterleavedBufferAttribute?p=l[y]*a.data.stride+a.offset:p=l[y]*h;for(let _=0;_<h;_++)d[m++]=c[p++]}return new dn(d,h,u)}if(this.index===null)return qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=t(d,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Gh=new B,Ig=new B,Lg=new Jt,vi=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Gh.subVectors(n,e).cross(Ig.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Gh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Lg.getNormalMatrix(t),s=this.coplanarPoint(Gh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Dg=0,Ws=class extends Li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dg++}),this.uuid=Fr(),this.name="",this.type="Material",this.blending=Nr,this.side=ys,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=au,this.blendDst=lu,this.blendEquation=Ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ge(0,0,0),this.blendAlpha=0,this.depthFunc=vr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ip,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=sl,this.stencilZFail=sl,this.stencilZPass=sl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){qt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ge().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new vi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new rt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new rt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var $i=new B,Vh=new B,Ba=new B,ka=new B,vl=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,$i)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=$i.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):($i.copy(this.origin).addScaledVector(this.direction,e),$i.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Vh.copy(t).add(e).multiplyScalar(.5),Ba.copy(e).sub(t).normalize(),ka.copy(this.origin).sub(Vh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ba),a=ka.dot(this.direction),l=-ka.dot(Ba),c=ka.lengthSq(),h=Math.abs(1-o*o),u,d,p,m;if(h>0)if(u=o*l-a,d=o*a-l,m=r*h,u>=0)if(d>=-m)if(d<=m){let y=1/h;u*=y,d*=y,p=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Vh).addScaledVector(Ba,d),p}intersectSphere(t,e){if(t.radius<0)return null;$i.subVectors(t.center,this.origin);let n=$i.dot(this.direction),s=$i.dot($i)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,$i)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,d=t.y-o.y,p=t.z-o.z,m=e.x-o.x,y=e.y-o.y,x=e.z-o.z,_=n.x-o.x,S=n.y-o.y,R=n.z-o.z,w=Math.abs(l),C=Math.abs(c),v=Math.abs(h),f,g,M,b,A,I,P,U,D,H,F,V;if(w>=C&&w>=v?(M=l,I=u,D=m,V=_,l>=0?(f=c,g=h,b=d,A=p,P=y,U=x,H=S,F=R):(f=h,g=c,b=p,A=d,P=x,U=y,H=R,F=S)):C>=v?(M=c,I=d,D=y,V=S,c>=0?(f=h,g=l,b=p,A=u,P=x,U=m,H=R,F=_):(f=l,g=h,b=u,A=p,P=m,U=x,H=_,F=R)):(M=h,I=p,D=x,V=R,h>=0?(f=l,g=c,b=u,A=d,P=m,U=y,H=_,F=S):(f=c,g=l,b=d,A=u,P=y,U=m,H=S,F=_)),M===0)return null;let G=f/M,q=g/M,et=1/M,lt=b-G*I,Tt=A-q*I,Z=P-G*D,dt=U-q*D,At=H-G*V,Ft=F-q*V,_t=At*dt-Ft*Z,kt=lt*Ft-Tt*At,Ae=Z*Tt-dt*lt;if(s){if(_t<0||kt<0||Ae<0)return null}else if((_t<0||kt<0||Ae<0)&&(_t>0||kt>0||Ae>0))return null;let Vt=_t+kt+Ae;if(Vt===0)return null;let re=et*(_t*I+kt*D+Ae*V);return(Vt>0?re<0:re>0)?null:this.at(re/Vt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Tr=class extends Ws{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.combine=cu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Gd=new Gt,ks=new vl,za=new wr,Vd=new B,Ga=new B,Va=new B,Ha=new B,Hd=new B,Wd=new B,Xd=new B,Wa=new rt,Xa=new rt,qa=new rt,Hh=new Fe,Ya=new Fe,qd=new B,$a=new B,Xe=class extends Di{constructor(t=new ze,e=new Tr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){Ya.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(Hh.fromBufferAttribute(o[c],e),a?Ya.addScaledVector(Hh,u):Ya.addScaledVector(Hh.sub(n),u))}n.add(Ya)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),za.copy(n.boundingSphere),za.applyMatrix4(r),ks.copy(t.ray).recast(t.near),!(za.containsPoint(ks.origin)===!1&&(ks.intersectSphere(za,Vd)===null||ks.origin.distanceToSquared(Vd)>(t.far-t.near)**2))&&(Gd.copy(r).invert(),ks.copy(t.ray).applyMatrix4(Gd),!(n.boundingBox!==null&&ks.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ks)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,y=d.length;m<y;m++){let x=d[m],_=o[x.materialIndex],S=Math.max(x.start,p.start),R=Math.min(a.count,Math.min(x.start+x.count,p.start+p.count));for(let w=S,C=R;w<C;w+=3){let v=a.getX(w),f=a.getX(w+1),g=a.getX(w+2);s=Za(this,_,t,n,c,h,u,v,f,g),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let x=m,_=y;x<_;x+=3){let S=a.getX(x),R=a.getX(x+1),w=a.getX(x+2);s=Za(this,o,t,n,c,h,u,S,R,w),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,y=d.length;m<y;m++){let x=d[m],_=o[x.materialIndex],S=Math.max(x.start,p.start),R=Math.min(l.count,Math.min(x.start+x.count,p.start+p.count));for(let w=S,C=R;w<C;w+=3){let v=w,f=w+1,g=w+2;s=Za(this,_,t,n,c,h,u,v,f,g),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let x=m,_=y;x<_;x+=3){let S=x,R=x+1,w=x+2;s=Za(this,o,t,n,c,h,u,S,R,w),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function Ng(i,t,e,n,s,r,o,a){let l;if(t.side===pn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===ys,a),l===null)return null;$a.copy(a),$a.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo($a);return c<e.near||c>e.far?null:{distance:c,point:$a.clone(),object:i}}function Za(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,Ga),i.getVertexAttribute("position",l,Va),i.getVertexAttribute("position",c,Ha);let h=Ng(i,t,e,n,Ga,Va,Ha,qd);if(h){let u=new B;vo.getBarycoord(qd,Ga,Va,Ha,u),s&&(i.getVertexAttribute("uv",a,Wa),i.getVertexAttribute("uv",l,Xa),i.getVertexAttribute("uv",c,qa),h.uv=new rt().addScaledVector(Wa,u.x).addScaledVector(Xa,u.y).addScaledVector(qa,u.z)),r&&(i.getVertexAttribute("uv1",a,Wa),i.getVertexAttribute("uv1",l,Xa),i.getVertexAttribute("uv1",c,qa),h.uv1=new rt().addScaledVector(Wa,u.x).addScaledVector(Xa,u.y).addScaledVector(qa,u.z)),o&&(i.getVertexAttribute("normal",a,Hd),i.getVertexAttribute("normal",l,Wd),i.getVertexAttribute("normal",c,Xd),h.normal=new B().addScaledVector(Hd,u.x).addScaledVector(Wd,u.y).addScaledVector(Xd,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new B,materialIndex:0};vo.getNormal(Ga,Va,Ha,d.normal),h.face=d,h.barycoord=u}return h}var Ar=class extends wn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=De,h=De,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Er=class extends dn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var zs=new wr,Ug=new rt(.5,.5),Ja=new B,Ji=class{constructor(t=new vi,e=new vi,n=new vi,s=new vi,r=new vi,o=new vi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ei,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],p=r[7],m=r[8],y=r[9],x=r[10],_=r[11],S=r[12],R=r[13],w=r[14],C=r[15];if(s[0].setComponents(c-o,p-h,_-m,C-S).normalize(),s[1].setComponents(c+o,p+h,_+m,C+S).normalize(),s[2].setComponents(c+a,p+u,_+y,C+R).normalize(),s[3].setComponents(c-a,p-u,_-y,C-R).normalize(),n)s[4].setComponents(l,d,x,w).normalize(),s[5].setComponents(c-l,p-d,_-x,C-w).normalize();else if(s[4].setComponents(c-l,p-d,_-x,C-w).normalize(),e===ei)s[5].setComponents(c+l,p+d,_+x,C+w).normalize();else if(e===mo)s[5].setComponents(l,d,x,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),zs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),zs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(zs)}intersectsSprite(t){zs.center.set(0,0,0);let e=Ug.distanceTo(t.center);return zs.radius=.7071067811865476+e,zs.applyMatrix4(t.matrixWorld),this.intersectsSphere(zs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ja.x=s.normal.x>0?t.max.x:t.min.x,Ja.y=s.normal.y>0?t.max.y:t.min.y,Ja.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ja)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Yd=new Gt,yl=class i{constructor(){this.coordinateSystem=ei,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Yd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ji),n[s].setFromProjectionMatrix(Yd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ji),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Mo=class extends wn{constructor(t=[],e=ji,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Ki=class extends wn{constructor(t,e,n=yi,s,r,o,a=De,l=De,c,h=Ii,u=1){if(h!==Ii&&h!==Ui)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new br(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},So=class extends Ki{constructor(t,e=yi,n=ji,s,r,o=De,a=De,l,c=Ii){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},wo=class extends wn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Kt=class i extends ze{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,p=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ne(c,3)),this.setAttribute("normal",new ne(h,3)),this.setAttribute("uv",new ne(u,2));function m(y,x,_,S,R,w,C,v,f,g,M){let b=w/f,A=C/g,I=w/2,P=C/2,U=v/2,D=f+1,H=g+1,F=0,V=0,G=new B;for(let q=0;q<H;q++){let et=q*A-P;for(let lt=0;lt<D;lt++){let Tt=lt*b-I;G[y]=Tt*S,G[x]=et*R,G[_]=U,c.push(G.x,G.y,G.z),G[y]=0,G[x]=0,G[_]=v>0?1:-1,h.push(G.x,G.y,G.z),u.push(lt/f),u.push(1-q/g),F+=1}}for(let q=0;q<g;q++)for(let et=0;et<f;et++){let lt=d+et+D*q,Tt=d+et+D*(q+1),Z=d+(et+1)+D*(q+1),dt=d+(et+1)+D*q;l.push(lt,Tt,dt),l.push(Tt,Z,dt),V+=6}a.addGroup(p,V,M),p+=V,d+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var he=class i extends ze{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],p=[],m=0,y=[],x=n/2,_=0;S(),o===!1&&(t>0&&R(!0),e>0&&R(!1)),this.setIndex(h),this.setAttribute("position",new ne(u,3)),this.setAttribute("normal",new ne(d,3)),this.setAttribute("uv",new ne(p,2));function S(){let w=new B,C=new B,v=0,f=(e-t)/n;for(let g=0;g<=r;g++){let M=[],b=g/r,A=b*(e-t)+t;for(let I=0;I<=s;I++){let P=I/s,U=P*l+a,D=Math.sin(U),H=Math.cos(U);C.x=A*D,C.y=-b*n+x,C.z=A*H,u.push(C.x,C.y,C.z),w.set(D,f,H).normalize(),d.push(w.x,w.y,w.z),p.push(P,1-b),M.push(m++)}y.push(M)}for(let g=0;g<s;g++)for(let M=0;M<r;M++){let b=y[M][g],A=y[M+1][g],I=y[M+1][g+1],P=y[M][g+1];(t>0||M!==0)&&(h.push(b,A,P),v+=3),(e>0||M!==r-1)&&(h.push(A,I,P),v+=3)}c.addGroup(_,v,0),_+=v}function R(w){let C=m,v=new rt,f=new B,g=0,M=w===!0?t:e,b=w===!0?1:-1;for(let I=1;I<=s;I++)u.push(0,x*b,0),d.push(0,b,0),p.push(.5,.5),m++;let A=m;for(let I=0;I<=s;I++){let U=I/s*l+a,D=Math.cos(U),H=Math.sin(U);f.x=M*H,f.y=x*b,f.z=M*D,u.push(f.x,f.y,f.z),d.push(0,b,0),v.x=D*.5+.5,v.y=H*.5*b+.5,p.push(v.x,v.y),m++}for(let I=0;I<s;I++){let P=C+I,U=A+I;w===!0?h.push(U,U+1,P):h.push(U+1,U,P),g+=3}c.addGroup(_,g,w===!0?1:2),_+=g}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},To=class i extends he{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},bl=class i extends ze{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new ne(r,3)),this.setAttribute("normal",new ne(r.slice(),3)),this.setAttribute("uv",new ne(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(S){let R=new B,w=new B,C=new B;for(let v=0;v<e.length;v+=3)p(e[v+0],R),p(e[v+1],w),p(e[v+2],C),l(R,w,C,S)}function l(S,R,w,C){let v=C+1,f=[];for(let g=0;g<=v;g++){f[g]=[];let M=S.clone().lerp(w,g/v),b=R.clone().lerp(w,g/v),A=v-g;for(let I=0;I<=A;I++)I===0&&g===v?f[g][I]=M:f[g][I]=M.clone().lerp(b,I/A)}for(let g=0;g<v;g++)for(let M=0;M<2*(v-g)-1;M++){let b=Math.floor(M/2);M%2===0?(d(f[g][b+1]),d(f[g+1][b]),d(f[g][b])):(d(f[g][b+1]),d(f[g+1][b+1]),d(f[g+1][b]))}}function c(S){let R=new B;for(let w=0;w<r.length;w+=3)R.x=r[w+0],R.y=r[w+1],R.z=r[w+2],R.normalize().multiplyScalar(S),r[w+0]=R.x,r[w+1]=R.y,r[w+2]=R.z}function h(){let S=new B;for(let R=0;R<r.length;R+=3){S.x=r[R+0],S.y=r[R+1],S.z=r[R+2];let w=x(S)/2/Math.PI+.5,C=_(S)/Math.PI+.5;o.push(w,1-C)}m(),u()}function u(){for(let S=0;S<o.length;S+=6){let R=o[S+0],w=o[S+2],C=o[S+4],v=Math.max(R,w,C),f=Math.min(R,w,C);v>.9&&f<.1&&(R<.2&&(o[S+0]+=1),w<.2&&(o[S+2]+=1),C<.2&&(o[S+4]+=1))}}function d(S){r.push(S.x,S.y,S.z)}function p(S,R){let w=S*3;R.x=t[w+0],R.y=t[w+1],R.z=t[w+2]}function m(){let S=new B,R=new B,w=new B,C=new B,v=new rt,f=new rt,g=new rt;for(let M=0,b=0;M<r.length;M+=9,b+=6){S.set(r[M+0],r[M+1],r[M+2]),R.set(r[M+3],r[M+4],r[M+5]),w.set(r[M+6],r[M+7],r[M+8]),v.set(o[b+0],o[b+1]),f.set(o[b+2],o[b+3]),g.set(o[b+4],o[b+5]),C.copy(S).add(R).add(w).divideScalar(3);let A=x(C);y(v,b+0,S,A),y(f,b+2,R,A),y(g,b+4,w,A)}}function y(S,R,w,C){C<0&&S.x===1&&(o[R]=S.x-1),w.x===0&&w.z===0&&(o[R]=C/2/Math.PI+.5)}function x(S){return Math.atan2(S.z,-S.x)}function _(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){qt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,p=(o-h)/d;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new rt:new B);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new B,s=[],r=[],o=[],a=new B,l=new Gt;for(let p=0;p<=t;p++){let m=p/t;s[p]=this.getTangentAt(m,new B)}r[0]=new B,o[0]=new B;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(oe(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,m))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(oe(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],p*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Cr=class extends Yn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new rt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ml=class extends Cr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Du(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,p*=h,s(o,a,d,p)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var $d=new B,Zd=new B,Wh=new Du,Xh=new Du,qh=new Du,Sl=class extends Yn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new B){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Zd.subVectors(s[0],s[1]).add(s[0]),c=Zd);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:($d.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=$d),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),p),y=Math.pow(u.distanceToSquared(d),p),x=Math.pow(d.distanceToSquared(h),p);y<1e-4&&(y=1),m<1e-4&&(m=y),x<1e-4&&(x=y),Wh.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,y,x),Xh.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,y,x),qh.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,y,x)}else this.curveType==="catmullrom"&&(Wh.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Xh.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),qh.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Wh.calc(l),Xh.calc(l),qh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new B().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Jd(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Fg(i,t){let e=1-i;return e*e*t}function Og(i,t){return 2*(1-i)*i*t}function Bg(i,t){return i*i*t}function ho(i,t,e,n){return Fg(i,t)+Og(i,e)+Bg(i,n)}function kg(i,t){let e=1-i;return e*e*e*t}function zg(i,t){let e=1-i;return 3*e*e*i*t}function Gg(i,t){return 3*(1-i)*i*i*t}function Vg(i,t){return i*i*i*t}function uo(i,t,e,n,s){return kg(i,t)+zg(i,e)+Gg(i,n)+Vg(i,s)}var Ao=class extends Yn{constructor(t=new rt,e=new rt,n=new rt,s=new rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new rt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(uo(t,s.x,r.x,o.x,a.x),uo(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},wl=class extends Yn{constructor(t=new B,e=new B,n=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new B){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(uo(t,s.x,r.x,o.x,a.x),uo(t,s.y,r.y,o.y,a.y),uo(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Eo=class extends Yn{constructor(t=new rt,e=new rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new rt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Tl=class extends Yn{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Co=class extends Yn{constructor(t=new rt,e=new rt,n=new rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new rt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ho(t,s.x,r.x,o.x),ho(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Al=class extends Yn{constructor(t=new B,e=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new B){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ho(t,s.x,r.x,o.x),ho(t,s.y,r.y,o.y),ho(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ro=class extends Yn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new rt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Jd(a,l.x,c.x,h.x,u.x),Jd(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new rt().fromArray(s))}return this}},Kh=Object.freeze({__proto__:null,ArcCurve:Ml,CatmullRomCurve3:Sl,CubicBezierCurve:Ao,CubicBezierCurve3:wl,EllipseCurve:Cr,LineCurve:Eo,LineCurve3:Tl,QuadraticBezierCurve:Co,QuadraticBezierCurve3:Al,SplineCurve:Ro}),El=class extends Yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Kh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Kh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Po=class extends El{constructor(t){super(),this.type="Path",this.currentPoint=new rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Eo(this.currentPoint.clone(),new rt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Co(this.currentPoint.clone(),new rt(t,e),new rt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Ao(this.currentPoint.clone(),new rt(t,e),new rt(n,s),new rt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ro(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Cr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Rr=class extends Po{constructor(t){super(t),this.uuid=Fr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Po().fromJSON(s))}return this}};function Hg(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Hp(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=$g(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,u=l;for(let d=e;d<s;d+=e){let p=i[d],m=i[d+1];p<a&&(a=p),m<l&&(l=m),p>h&&(h=p),m>u&&(u=m)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Io(r,o,e,a,l,c,0),o}function Hp(i,t,e,n,s){let r;if(s===rx(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Kd(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Kd(o/n|0,i[o],i[o+1],r);return r&&Pr(r,r.next)&&(Do(r),r=r.next),r}function Xs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Pr(e,e.next)||Ve(e.prev,e,e.next)===0)){if(Do(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Io(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Qg(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Xg(i,n,s,r):Wg(i)){t.push(l.i,i.i,c.i),Do(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=qg(Xs(i),t),Io(i,t,e,n,s,r,2)):o===2&&Yg(i,t,e,n,s,r):Io(Xs(i),t,e,n,s,r,1);break}}}function Wg(i){let t=i.prev,e=i,n=i.next;if(Ve(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),d=Math.max(s,r,o),p=Math.max(a,l,c),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=p&&co(s,a,r,l,o,c,m.x,m.y)&&Ve(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Xg(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Ve(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,p=Math.min(a,l,c),m=Math.min(h,u,d),y=Math.max(a,l,c),x=Math.max(h,u,d),_=jh(p,m,t,e,n),S=jh(y,x,t,e,n),R=i.prevZ,w=i.nextZ;for(;R&&R.z>=_&&w&&w.z<=S;){if(R.x>=p&&R.x<=y&&R.y>=m&&R.y<=x&&R!==s&&R!==o&&co(a,h,l,u,c,d,R.x,R.y)&&Ve(R.prev,R,R.next)>=0||(R=R.prevZ,w.x>=p&&w.x<=y&&w.y>=m&&w.y<=x&&w!==s&&w!==o&&co(a,h,l,u,c,d,w.x,w.y)&&Ve(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;R&&R.z>=_;){if(R.x>=p&&R.x<=y&&R.y>=m&&R.y<=x&&R!==s&&R!==o&&co(a,h,l,u,c,d,R.x,R.y)&&Ve(R.prev,R,R.next)>=0)return!1;R=R.prevZ}for(;w&&w.z<=S;){if(w.x>=p&&w.x<=y&&w.y>=m&&w.y<=x&&w!==s&&w!==o&&co(a,h,l,u,c,d,w.x,w.y)&&Ve(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function qg(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Pr(n,s)&&Xp(n,e,e.next,s)&&Lo(n,s)&&Lo(s,n)&&(t.push(n.i,e.i,s.i),Do(e),Do(e.next),e=i=s),e=e.next}while(e!==i);return Xs(e)}function Yg(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&nx(o,a)){let l=qp(o,a);o=Xs(o,o.next),l=Xs(l,l.next),Io(o,t,e,n,s,r,0),Io(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function $g(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Hp(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(ex(c))}s.sort(Zg);for(let r=0;r<s.length;r++)e=Jg(s[r],e);return e}function Zg(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Jg(i,t){let e=Kg(i,t);if(!e)return t;let n=qp(e,i);return Xs(n,n.next),Xs(e,e.next)}function Kg(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Pr(i,e))return e;do{if(Pr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Wp(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);Lo(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&jg(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function jg(i,t){return Ve(i.prev,i,t.prev)<0&&Ve(t.next,i,i.next)<0}function Qg(i,t,e,n){let s=i;do s.z===0&&(s.z=jh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,tx(s)}function tx(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function jh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function ex(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Wp(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function co(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Wp(i,t,e,n,s,r,o,a)}function nx(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!ix(i,t)&&(Lo(i,t)&&Lo(t,i)&&sx(i,t)&&(Ve(i.prev,i,t.prev)||Ve(i,t.prev,t))||Pr(i,t)&&Ve(i.prev,i,i.next)>0&&Ve(t.prev,t,t.next)>0)}function Ve(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Pr(i,t){return i.x===t.x&&i.y===t.y}function Xp(i,t,e,n){let s=ja(Ve(i,t,e)),r=ja(Ve(i,t,n)),o=ja(Ve(e,n,i)),a=ja(Ve(e,n,t));return!!(s!==r&&o!==a||s===0&&Ka(i,e,t)||r===0&&Ka(i,n,t)||o===0&&Ka(e,i,n)||a===0&&Ka(e,t,n))}function Ka(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ja(i){return i>0?1:i<0?-1:0}function ix(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Xp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Lo(i,t){return Ve(i.prev,i,i.next)<0?Ve(i,t,i.next)>=0&&Ve(i,i.prev,t)>=0:Ve(i,t,i.prev)<0||Ve(i,i.next,t)<0}function sx(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function qp(i,t){let e=Qh(i.i,i.x,i.y),n=Qh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Kd(i,t,e,n){let s=Qh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Do(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Qh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function rx(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var tu=class{static triangulate(t,e,n=2){return Hg(t,e,n)}},Vs=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];jd(t),Qd(n,t);let o=t.length;e.forEach(jd);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Qd(n,e[l]);let a=tu.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function jd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Qd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var No=class i extends ze{constructor(t=new Rr([new rt(.5,.5),new rt(-.5,.5),new rt(-.5,-.5),new rt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new ne(s,3)),this.setAttribute("uv",new ne(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:p-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,x=e.bevelSegments!==void 0?e.bevelSegments:3,_=e.extrudePath,S=e.UVGenerator!==void 0?e.UVGenerator:ox,R,w=!1,C,v,f,g;if(_){R=_.getSpacedPoints(h),w=!0,d=!1;let tt=_.isCatmullRomCurve3?_.closed:!1;C=_.computeFrenetFrames(h,tt),v=new B,f=new B,g=new B}d||(x=0,p=0,m=0,y=0);let M=a.extractPoints(c),b=M.shape,A=M.holes;!Vs.isClockWise(b)&&(b=b.reverse());for(let tt=0,ut=A.length;tt<ut;tt++){let at=A[tt];Vs.isClockWise(at)&&(A[tt]=at.reverse())}function P(tt){let at=10000000000000001e-36,Rt=tt[0];for(let xt=1;xt<=tt.length;xt++){let Qt=xt%tt.length,Ot=tt[Qt],ae=Ot.x-Rt.x,ue=Ot.y-Rt.y,xe=ae*ae+ue*ue,z=Math.max(Math.abs(Ot.x),Math.abs(Ot.y),Math.abs(Rt.x),Math.abs(Rt.y)),tn=at*z*z;if(xe<=tn){tt.splice(Qt,1),xt--;continue}Rt=Ot}}P(b),A.forEach(P);let U=A.length,D=b;for(let tt=0;tt<U;tt++){let ut=A[tt];b=b.concat(ut)}function H(tt,ut,at){return ut||Wt("ExtrudeGeometry: vec does not exist"),tt.clone().addScaledVector(ut,at)}let F=b.length;function V(tt,ut,at){let Rt,xt,Qt,Ot=tt.x-ut.x,ae=tt.y-ut.y,ue=at.x-tt.x,xe=at.y-tt.y,z=Ot*Ot+ae*ae,tn=Ot*xe-ae*ue;if(Math.abs(tn)>Number.EPSILON){let le=Math.sqrt(z),Ee=Math.sqrt(ue*ue+xe*xe),ct=ut.x-ae/le,He=ut.y+Ot/le,Ht=at.x-xe/Ee,$t=at.y+ue/Ee,L=((Ht-ct)*xe-($t-He)*ue)/(Ot*xe-ae*ue);Rt=ct+Ot*L-tt.x,xt=He+ae*L-tt.y;let T=Rt*Rt+xt*xt;if(T<=2)return new rt(Rt,xt);Qt=Math.sqrt(T/2)}else{let le=!1;Ot>Number.EPSILON?ue>Number.EPSILON&&(le=!0):Ot<-Number.EPSILON?ue<-Number.EPSILON&&(le=!0):Math.sign(ae)===Math.sign(xe)&&(le=!0),le?(Rt=-ae,xt=Ot,Qt=Math.sqrt(z)):(Rt=Ot,xt=ae,Qt=Math.sqrt(z/2))}return new rt(Rt/Qt,xt/Qt)}let G=[];for(let tt=0,ut=D.length,at=ut-1,Rt=tt+1;tt<ut;tt++,at++,Rt++)at===ut&&(at=0),Rt===ut&&(Rt=0),G[tt]=V(D[tt],D[at],D[Rt]);let q=[],et,lt=G.concat();for(let tt=0,ut=U;tt<ut;tt++){let at=A[tt];et=[];for(let Rt=0,xt=at.length,Qt=xt-1,Ot=Rt+1;Rt<xt;Rt++,Qt++,Ot++)Qt===xt&&(Qt=0),Ot===xt&&(Ot=0),et[Rt]=V(at[Rt],at[Qt],at[Ot]);q.push(et),lt=lt.concat(et)}let Tt;if(x===0)Tt=Vs.triangulateShape(D,A);else{let tt=[],ut=[];for(let at=0;at<x;at++){let Rt=at/x,xt=p*Math.cos(Rt*Math.PI/2),Qt=m*Math.sin(Rt*Math.PI/2)+y;for(let Ot=0,ae=D.length;Ot<ae;Ot++){let ue=H(D[Ot],G[Ot],Qt);kt(ue.x,ue.y,-xt),Rt===0&&tt.push(ue)}for(let Ot=0,ae=U;Ot<ae;Ot++){let ue=A[Ot];et=q[Ot];let xe=[];for(let z=0,tn=ue.length;z<tn;z++){let le=H(ue[z],et[z],Qt);kt(le.x,le.y,-xt),Rt===0&&xe.push(le)}Rt===0&&ut.push(xe)}}Tt=Vs.triangulateShape(tt,ut)}let Z=Tt.length,dt=m+y;for(let tt=0;tt<F;tt++){let ut=d?H(b[tt],lt[tt],dt):b[tt];w?(f.copy(C.normals[0]).multiplyScalar(ut.x),v.copy(C.binormals[0]).multiplyScalar(ut.y),g.copy(R[0]).add(f).add(v),kt(g.x,g.y,g.z)):kt(ut.x,ut.y,0)}for(let tt=1;tt<=h;tt++)for(let ut=0;ut<F;ut++){let at=d?H(b[ut],lt[ut],dt):b[ut];w?(f.copy(C.normals[tt]).multiplyScalar(at.x),v.copy(C.binormals[tt]).multiplyScalar(at.y),g.copy(R[tt]).add(f).add(v),kt(g.x,g.y,g.z)):kt(at.x,at.y,u/h*tt)}for(let tt=x-1;tt>=0;tt--){let ut=tt/x,at=p*Math.cos(ut*Math.PI/2),Rt=m*Math.sin(ut*Math.PI/2)+y;for(let xt=0,Qt=D.length;xt<Qt;xt++){let Ot=H(D[xt],G[xt],Rt);kt(Ot.x,Ot.y,u+at)}for(let xt=0,Qt=A.length;xt<Qt;xt++){let Ot=A[xt];et=q[xt];for(let ae=0,ue=Ot.length;ae<ue;ae++){let xe=H(Ot[ae],et[ae],Rt);w?kt(xe.x,xe.y+R[h-1].y,R[h-1].x+at):kt(xe.x,xe.y,u+at)}}}At(),Ft();function At(){let tt=s.length/3;if(d){let ut=0,at=F*ut;for(let Rt=0;Rt<Z;Rt++){let xt=Tt[Rt];Ae(xt[2]+at,xt[1]+at,xt[0]+at)}ut=h+x*2,at=F*ut;for(let Rt=0;Rt<Z;Rt++){let xt=Tt[Rt];Ae(xt[0]+at,xt[1]+at,xt[2]+at)}}else{for(let ut=0;ut<Z;ut++){let at=Tt[ut];Ae(at[2],at[1],at[0])}for(let ut=0;ut<Z;ut++){let at=Tt[ut];Ae(at[0]+F*h,at[1]+F*h,at[2]+F*h)}}n.addGroup(tt,s.length/3-tt,0)}function Ft(){let tt=s.length/3,ut=0;_t(D,ut),ut+=D.length;for(let at=0,Rt=A.length;at<Rt;at++){let xt=A[at];_t(xt,ut),ut+=xt.length}n.addGroup(tt,s.length/3-tt,1)}function _t(tt,ut){let at=tt.length;for(;--at>=0;){let Rt=at,xt=at-1;xt<0&&(xt=tt.length-1);for(let Qt=0,Ot=h+x*2;Qt<Ot;Qt++){let ae=F*Qt,ue=F*(Qt+1),xe=ut+Rt+ae,z=ut+xt+ae,tn=ut+xt+ue,le=ut+Rt+ue;Vt(xe,z,tn,le)}}}function kt(tt,ut,at){l.push(tt),l.push(ut),l.push(at)}function Ae(tt,ut,at){re(tt),re(ut),re(at);let Rt=s.length/3,xt=S.generateTopUV(n,s,Rt-3,Rt-2,Rt-1);pe(xt[0]),pe(xt[1]),pe(xt[2])}function Vt(tt,ut,at,Rt){re(tt),re(ut),re(Rt),re(ut),re(at),re(Rt);let xt=s.length/3,Qt=S.generateSideWallUV(n,s,xt-6,xt-3,xt-2,xt-1);pe(Qt[0]),pe(Qt[1]),pe(Qt[3]),pe(Qt[1]),pe(Qt[2]),pe(Qt[3])}function re(tt){s.push(l[tt*3+0]),s.push(l[tt*3+1]),s.push(l[tt*3+2])}function pe(tt){r.push(tt.x),r.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return ax(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Kh[s.type]().fromJSON(s)),new i(n,t.options)}},ox={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new rt(r,o),new rt(a,l),new rt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],p=t[s*3+1],m=t[s*3+2],y=t[r*3],x=t[r*3+1],_=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new rt(o,1-l),new rt(c,1-u),new rt(d,1-m),new rt(y,1-_)]:[new rt(a,1-l),new rt(h,1-u),new rt(p,1-m),new rt(x,1-_)]}};function ax(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var gs=class i extends bl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Uo=class i extends ze{constructor(t=[new rt(0,-.5),new rt(.5,0),new rt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=oe(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new B,d=new rt,p=new B,m=new B,y=new B,x=0,_=0;for(let S=0;S<=t.length-1;S++)switch(S){case 0:x=t[S+1].x-t[S].x,_=t[S+1].y-t[S].y,p.x=_*1,p.y=-x,p.z=_*0,y.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:x=t[S+1].x-t[S].x,_=t[S+1].y-t[S].y,p.x=_*1,p.y=-x,p.z=_*0,m.copy(p),p.x+=y.x,p.y+=y.y,p.z+=y.z,p.normalize(),l.push(p.x,p.y,p.z),y.copy(m)}for(let S=0;S<=e;S++){let R=n+S*h*s,w=Math.sin(R),C=Math.cos(R);for(let v=0;v<=t.length-1;v++){u.x=t[v].x*w,u.y=t[v].y,u.z=t[v].x*C,o.push(u.x,u.y,u.z),d.x=S/e,d.y=v/(t.length-1),a.push(d.x,d.y);let f=l[3*v+0]*w,g=l[3*v+1],M=l[3*v+0]*C;c.push(f,g,M)}}for(let S=0;S<e;S++)for(let R=0;R<t.length-1;R++){let w=R+S*t.length,C=w,v=w+t.length,f=w+t.length+1,g=w+1;r.push(C,v,g),r.push(f,g,v)}this.setIndex(r),this.setAttribute("position",new ne(o,3)),this.setAttribute("uv",new ne(a,2)),this.setAttribute("normal",new ne(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Fo=class i extends ze{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,p=[],m=[],y=[],x=[];for(let _=0;_<h;_++){let S=_*d-o;for(let R=0;R<c;R++){let w=R*u-r;m.push(w,-S,0),y.push(0,0,1),x.push(R/a),x.push(1-_/l)}}for(let _=0;_<l;_++)for(let S=0;S<a;S++){let R=S+c*_,w=S+c*(_+1),C=S+1+c*(_+1),v=S+1+c*_;p.push(R,w,v),p.push(w,C,v)}this.setIndex(p),this.setAttribute("position",new ne(m,3)),this.setAttribute("normal",new ne(y,3)),this.setAttribute("uv",new ne(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Oo=class i extends ze{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=t,d=(e-t)/s,p=new B,m=new rt;for(let y=0;y<=s;y++){for(let x=0;x<=n;x++){let _=r+x/n*o;p.x=u*Math.cos(_),p.y=u*Math.sin(_),l.push(p.x,p.y,p.z),c.push(0,0,1),m.x=(p.x/e+1)/2,m.y=(p.y/e+1)/2,h.push(m.x,m.y)}u+=d}for(let y=0;y<s;y++){let x=y*(n+1);for(let _=0;_<n;_++){let S=_+x,R=S,w=S+n+1,C=S+n+2,v=S+1;a.push(R,w,v),a.push(w,C,v)}}this.setIndex(a),this.setAttribute("position",new ne(l,3)),this.setAttribute("normal",new ne(c,3)),this.setAttribute("uv",new ne(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Ln=class i extends ze{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new B,d=new B,p=[],m=[],y=[],x=[];for(let _=0;_<=n;_++){let S=[],R=_/n,w=o+R*a,C=t*Math.cos(w),v=Math.sqrt(t*t-C*C),f=0;_===0&&o===0?f=.5/e:_===n&&l===Math.PI&&(f=-.5/e);for(let g=0;g<=e;g++){let M=g/e,b=s+M*r;u.x=-v*Math.cos(b),u.y=C,u.z=v*Math.sin(b),m.push(u.x,u.y,u.z),d.copy(u).normalize(),y.push(d.x,d.y,d.z),x.push(M+f,1-R),S.push(c++)}h.push(S)}for(let _=0;_<n;_++)for(let S=0;S<e;S++){let R=h[_][S+1],w=h[_][S],C=h[_+1][S],v=h[_+1][S+1];(_!==0||o>0)&&p.push(R,w,v),(_!==n-1||l<Math.PI)&&p.push(w,C,v)}this.setIndex(p),this.setAttribute("position",new ne(m,3)),this.setAttribute("normal",new ne(y,3)),this.setAttribute("uv",new ne(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Zs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(tp(s))s.isRenderTargetTexture?(qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(tp(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function An(i){let t={};for(let e=0;e<i.length;e++){let n=Zs(i[e]);for(let s in n)t[s]=n[s]}return t}function tp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function lx(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Nu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:de.workingColorSpace}var Yp={clone:Zs,merge:An},cx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,On=class extends Ws{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cx,this.fragmentShader=hx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Zs(t.uniforms),this.uniformsGroups=lx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ge().setHex(s.value);break;case"v2":this.uniforms[n].value=new rt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new B().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Fe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Jt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Gt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Cl=class extends On{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Rl=class extends Ws{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Rp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Pl=class extends Ws{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function mr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Qa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var xs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Il=class extends xs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$h,endingEnd:$h}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Zh:r=t,a=2*e-n;break;case Jh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Zh:o=t,l=2*n-e;break;case Jh:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,m=(n-e)/(s-e),y=m*m,x=y*m,_=-d*x+2*d*y-d*m,S=(1+d)*x+(-1.5-2*d)*y+(-.5+d)*m+1,R=(-1-p)*x+(1.5+p)*y+.5*m,w=p*x-p*y;for(let C=0;C!==a;++C)r[C]=_*o[h+C]+S*o[c+C]+R*o[l+C]+w*o[u+C];return r}},Ll=class extends xs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},Dl=class extends xs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Nl=class extends xs{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(n-e)/(s-e),y=1-m;for(let x=0;x!==a;++x)r[x]=o[c+x]*y+o[l+x]*m;return r}let d=a*2,p=t-1;for(let m=0;m!==a;++m){let y=o[c+m],x=o[l+m],_=p*d+m*2,S=u[_],R=u[_+1],w=t*d+m*2,C=h[w],v=h[w+1],f=fx(n,e,S,C,s);r[m]=$p(f,y,R,v,x)}return r}};function $p(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function ux(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function fx(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=$p(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=ux(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var $n=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=mr(e,this.TimeBufferType),this.values=mr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:mr(t.times,Array),values:mr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Qa(t.settings)&&(n.settings={inTangents:mr(t.settings.inTangents,Array),outTangents:mr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Dl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ll(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Il(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Nl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case fo:e=this.InterpolantFactoryMethodDiscrete;break;case pl:e=this.InterpolantFactoryMethodLinear;break;case il:e=this.InterpolantFactoryMethodSmooth;break;case Yh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return qt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fo;case this.InterpolantFactoryMethodLinear:return pl;case this.InterpolantFactoryMethodSmooth:return il;case this.InterpolantFactoryMethodBezier:return Yh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Qa(this.settings)&&(ep(this.settings.inTangents,t),ep(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Qa(this.settings)&&(np(this.settings.inTangents,t),np(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Wt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Wt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Wt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Wt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&dg(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Wt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===il,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,d=u-n,p=u+n;for(let m=0;m!==n;++m){let y=e[u+m];if(y!==e[d+m]||y!==e[p+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let p=0;p!==n;++p)e[d+p]=e[u+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Qa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ep(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function np(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}$n.prototype.ValueTypeName="";$n.prototype.TimeBufferType=Float32Array;$n.prototype.ValueBufferType=Float32Array;$n.prototype.DefaultInterpolation=pl;var _s=class extends $n{constructor(t,e,n){super(t,e,n)}};_s.prototype.ValueTypeName="bool";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=fo;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var Ul=class extends $n{constructor(t,e,n,s){super(t,e,n,s)}};Ul.prototype.ValueTypeName="color";var Fl=class extends $n{constructor(t,e,n,s){super(t,e,n,s)}};Fl.prototype.ValueTypeName="number";var Ol=class extends xs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)ni.slerpFlat(r,0,o,c-a,o,c,l);return r}},Bo=class extends $n{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ol(this.times,this.values,this.getValueSize(),t)}};Bo.prototype.ValueTypeName="quaternion";Bo.prototype.InterpolantFactoryMethodSmooth=void 0;var vs=class extends $n{constructor(t,e,n){super(t,e,n)}};vs.prototype.ValueTypeName="string";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=fo;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;var Bl=class extends $n{constructor(t,e,n,s){super(t,e,n,s)}};Bl.prototype.ValueTypeName="vector";var kl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],m=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Zp=new kl,zl=class{constructor(t){this.manager=t!==void 0?t:Zp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};zl.DEFAULT_MATERIAL_NAME="__DEFAULT";var tl=new B,el=new ni,Ci=new B,ko=class extends Di{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Gt,this.projectionMatrix=new Gt,this.projectionMatrixInverse=new Gt,this.coordinateSystem=ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(tl,el,Ci),Ci.x===1&&Ci.y===1&&Ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tl,el,Ci.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(tl,el,Ci),Ci.x===1&&Ci.y===1&&Ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tl,el,Ci.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ms=new B,ip=new rt,sp=new rt,Sn=class extends ko{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ml*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(bh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ml*2*Math.atan(Math.tan(bh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ms.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ms.x,ms.y).multiplyScalar(-t/ms.z),ms.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ms.x,ms.y).multiplyScalar(-t/ms.z)}getViewSize(t,e){return this.getViewBounds(t,ip,sp),e.subVectors(sp,ip)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(bh*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ir=class extends ko{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var zo=class extends ze{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var gr=-90,xr=1,Lr=class extends Di{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Sn(gr,xr,t,e);s.layers=this.layers,this.add(s);let r=new Sn(gr,xr,t,e);r.layers=this.layers,this.add(r);let o=new Sn(gr,xr,t,e);o.layers=this.layers,this.add(o);let a=new Sn(gr,xr,t,e);a.layers=this.layers,this.add(a);let l=new Sn(gr,xr,t,e);l.layers=this.layers,this.add(l);let c=new Sn(gr,xr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===ei)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===mo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;t.isWebGLRenderer===!0?x=t.state.buffers.depth.getReversed():x=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Gl=class extends Sn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Uu="\\[\\]\\.:\\/",dx=new RegExp("["+Uu+"]","g"),Fu="[^"+Uu+"]",px="[^"+Uu.replace("\\.","")+"]",mx=/((?:WC+[\/:])*)/.source.replace("WC",Fu),gx=/(WCOD+)?/.source.replace("WCOD",px),xx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fu),_x=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fu),vx=new RegExp("^"+mx+gx+xx+_x+"$"),yx=["material","materials","bones","map"],nl=["__proto__","constructor","prototype"],eu=class{constructor(t,e,n){let s=n||Ue.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ue=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(dx,"")}static parseTrackName(t){let e=vx.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);yx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(nl.includes(n)||nl.includes(e.objectIndex)||nl.includes(s)||nl.includes(r)){Wt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Wt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Wt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Wt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Wt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Wt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Wt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Wt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ue.Composite=eu;Ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ue.prototype.GetterByBindingType=[Ue.prototype._getValue_direct,Ue.prototype._getValue_array,Ue.prototype._getValue_arrayElement,Ue.prototype._getValue_toArray];Ue.prototype.SetterByBindingTypeAndVersioning=[[Ue.prototype._setValue_direct,Ue.prototype._setValue_direct_setNeedsUpdate,Ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_array,Ue.prototype._setValue_array_setNeedsUpdate,Ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_arrayElement,Ue.prototype._setValue_arrayElement_setNeedsUpdate,Ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_fromArray,Ue.prototype._setValue_fromArray_setNeedsUpdate,Ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var eM=new Float32Array(1);var nu=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Ou(i,t,e,n){let s=bx(n);switch(e){case Su:return i*t;case Tu:return i*t/s.components*s.byteLength;case ql:return i*t/s.components*s.byteLength;case Fi:return i*t*2/s.components*s.byteLength;case Yl:return i*t*2/s.components*s.byteLength;case wu:return i*t*3/s.components*s.byteLength;case Mi:return i*t*4/s.components*s.byteLength;case $l:return i*t*4/s.components*s.byteLength;case Wo:case Xo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case qo:case Yo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Jl:case jl:return Math.max(i,16)*Math.max(t,8)/4;case Zl:case Kl:return Math.max(i,8)*Math.max(t,8)/2;case Ql:case tc:case nc:case ic:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ec:case $o:case sc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case rc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case oc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ac:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case lc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case cc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case hc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case uc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case fc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case dc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case pc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case mc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case gc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case xc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case _c:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case vc:case yc:case bc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Mc:case Sc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Zo:case wc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function bx(i){switch(i){case Zn:case vu:return{byteLength:1,components:1};case Ur:case yu:case bi:return{byteLength:2,components:1};case Wl:case Xl:return{byteLength:2,components:4};case yi:case Hl:case si:return{byteLength:4,components:1};case bu:case Mu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function xm(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Sx(i){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,d=h.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,h,u),l.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let p=0;for(let m=1;m<d.length;m++){let y=d[p],x=d[m];x.start<=y.start+y.count+1?y.count=Math.max(y.count,x.start+x.count-y.start):(++p,d[p]=x)}d.length=p+1;for(let m=0,y=d.length;m<y;m++){let x=d[m];i.bufferSubData(h,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var wx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Tx=`#ifdef USE_ALPHAHASH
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
#endif`,Ax=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ex=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Px=`#ifdef USE_AOMAP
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
#endif`,Ix=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lx=`#ifdef USE_BATCHING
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
#endif`,Dx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Nx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ux=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ox=`#ifdef USE_IRIDESCENCE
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
#endif`,Bx=`#ifdef USE_BUMPMAP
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
#endif`,kx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Wx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Xx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,qx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Yx=`#define PI 3.141592653589793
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
} // validated`,$x=`vec3 transformedNormal = objectNormal;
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
#endif`,Zx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Kx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qx="gl_FragColor = linearToOutputTexel( gl_FragColor );",t_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,e_=`#ifdef USE_ENVMAP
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
#endif`,n_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,i_=`#ifdef USE_ENVMAP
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
#endif`,s_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,r_=`#ifdef USE_ENVMAP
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
#endif`,o_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,a_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,l_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,c_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,h_=`#ifdef USE_GRADIENTMAP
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
}`,u_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,f_=`LambertMaterial material;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,p_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,m_=`#ifdef USE_ANISOTROPY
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
#endif`,g_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,x_=`varying vec3 vViewPosition;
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
material.specularStrength = specularStrength;`,v_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,y_=`PhysicalMaterial material;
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
#endif`,b_=`uniform sampler2D dfgLUT;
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
#endif`,w_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,T_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,A_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,E_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,C_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,R_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,P_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,I_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,L_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,D_=`#if defined( USE_POINTS_UV )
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
#endif`,N_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,U_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,F_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,O_=`#if defined( USE_MORPHCOLORS )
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
#endif`,B_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,k_=`#ifdef USE_MORPHTARGETS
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
#endif`,G_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,V_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,W_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,X_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,q_=`#ifdef USE_NORMALMAP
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
#endif`,Y_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$_=`#ifdef USE_CLEARCOAT_NORMALMAP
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
#endif`,K_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,j_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
#endif`,tv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ev=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,nv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,iv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ov=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,av=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,lv=`float getShadowMask() {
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
}`,cv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hv=`#ifdef USE_SKINNING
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
#endif`,uv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fv=`#ifdef USE_SKINNING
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
#endif`,dv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,pv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xv=`#ifdef USE_TRANSMISSION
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
#endif`,_v=`#ifdef USE_TRANSMISSION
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
#endif`,vv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Sv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wv=`uniform sampler2D t2D;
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
}`,Tv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Av=`uniform float backgroundBlurriness;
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
}`,Ev=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rv=`#include <common>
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
}`,Pv=`#if DEPTH_PACKING == 3200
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
}`,Iv=`#define DISTANCE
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
}`,Lv=`#define DISTANCE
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
}`,Dv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Nv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Uv=`uniform float scale;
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
}`,Fv=`uniform vec3 diffuse;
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
}`,Ov=`#include <common>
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
}`,Bv=`uniform vec3 diffuse;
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
}`,kv=`#define LAMBERT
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
}`,zv=`#define LAMBERT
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
}`,Gv=`#define MATCAP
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
}`,Vv=`#define MATCAP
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
}`,Hv=`#define NORMAL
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
}`,Wv=`#define NORMAL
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
}`,Xv=`#define PHONG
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
}`,qv=`#define PHONG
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
}`,Yv=`#define STANDARD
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
}`,$v=`#define STANDARD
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
}`,Zv=`#define TOON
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
}`,Jv=`#define TOON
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
}`,Kv=`uniform float size;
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
}`,jv=`uniform vec3 diffuse;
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
}`,Qv=`#include <common>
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
}`,t1=`uniform vec3 color;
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
}`,e1=`uniform float rotation;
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
}`,n1=`uniform vec3 diffuse;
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
}`,se={alphahash_fragment:wx,alphahash_pars_fragment:Tx,alphamap_fragment:Ax,alphamap_pars_fragment:Ex,alphatest_fragment:Cx,alphatest_pars_fragment:Rx,aomap_fragment:Px,aomap_pars_fragment:Ix,batching_pars_vertex:Lx,batching_vertex:Dx,begin_vertex:Nx,beginnormal_vertex:Ux,bsdfs:Fx,iridescence_fragment:Ox,bumpmap_pars_fragment:Bx,clipping_planes_fragment:kx,clipping_planes_pars_fragment:zx,clipping_planes_pars_vertex:Gx,clipping_planes_vertex:Vx,color_fragment:Hx,color_pars_fragment:Wx,color_pars_vertex:Xx,color_vertex:qx,common:Yx,defaultnormal_vertex:$x,displacementmap_pars_vertex:Zx,displacementmap_vertex:Jx,emissivemap_fragment:Kx,emissivemap_pars_fragment:jx,colorspace_fragment:Qx,colorspace_pars_fragment:t_,envmap_fragment:e_,envmap_common_pars_fragment:n_,envmap_pars_fragment:i_,envmap_pars_vertex:s_,envmap_physical_pars_fragment:m_,envmap_vertex:r_,fog_vertex:o_,fog_pars_vertex:a_,fog_fragment:l_,fog_pars_fragment:c_,gradientmap_pars_fragment:h_,lightmap_pars_fragment:u_,lights_lambert_fragment:f_,lights_lambert_pars_fragment:d_,lights_pars_begin:p_,lights_toon_fragment:g_,lights_toon_pars_fragment:x_,lights_phong_fragment:__,lights_phong_pars_fragment:v_,lights_physical_fragment:y_,lights_physical_pars_fragment:b_,lights_fragment_begin:M_,lights_fragment_maps:S_,lights_fragment_end:w_,lightprobes_pars_fragment:T_,logdepthbuf_fragment:A_,logdepthbuf_pars_fragment:E_,logdepthbuf_pars_vertex:C_,logdepthbuf_vertex:R_,map_fragment:P_,map_pars_fragment:I_,map_particle_fragment:L_,map_particle_pars_fragment:D_,metalnessmap_fragment:N_,metalnessmap_pars_fragment:U_,morphinstance_vertex:F_,morphcolor_vertex:O_,morphnormal_vertex:B_,morphtarget_pars_vertex:k_,morphtarget_vertex:z_,normal_fragment_begin:G_,normal_fragment_maps:V_,normal_pars_fragment:H_,normal_pars_vertex:W_,normal_vertex:X_,normalmap_pars_fragment:q_,clearcoat_normal_fragment_begin:Y_,clearcoat_normal_fragment_maps:$_,clearcoat_pars_fragment:Z_,iridescence_pars_fragment:J_,opaque_fragment:K_,packing:j_,premultiplied_alpha_fragment:Q_,project_vertex:tv,dithering_fragment:ev,dithering_pars_fragment:nv,roughnessmap_fragment:iv,roughnessmap_pars_fragment:sv,shadowmap_pars_fragment:rv,shadowmap_pars_vertex:ov,shadowmap_vertex:av,shadowmask_pars_fragment:lv,skinbase_vertex:cv,skinning_pars_vertex:hv,skinning_vertex:uv,skinnormal_vertex:fv,specularmap_fragment:dv,specularmap_pars_fragment:pv,tonemapping_fragment:mv,tonemapping_pars_fragment:gv,transmission_fragment:xv,transmission_pars_fragment:_v,uv_pars_fragment:vv,uv_pars_vertex:yv,uv_vertex:bv,worldpos_vertex:Mv,background_vert:Sv,background_frag:wv,backgroundCube_vert:Tv,backgroundCube_frag:Av,cube_vert:Ev,cube_frag:Cv,depth_vert:Rv,depth_frag:Pv,distance_vert:Iv,distance_frag:Lv,equirect_vert:Dv,equirect_frag:Nv,linedashed_vert:Uv,linedashed_frag:Fv,meshbasic_vert:Ov,meshbasic_frag:Bv,meshlambert_vert:kv,meshlambert_frag:zv,meshmatcap_vert:Gv,meshmatcap_frag:Vv,meshnormal_vert:Hv,meshnormal_frag:Wv,meshphong_vert:Xv,meshphong_frag:qv,meshphysical_vert:Yv,meshphysical_frag:$v,meshtoon_vert:Zv,meshtoon_frag:Jv,points_vert:Kv,points_frag:jv,shadow_vert:Qv,shadow_frag:t1,sprite_vert:e1,sprite_frag:n1},jo=class extends Tn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Mo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Kt(5,5,5),r=new On({name:"CubemapFromEquirect",uniforms:Zs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:pn,blending:qs});r.uniforms.tEquirect.value=e;let o=new Xe(s,r),a=e.minFilter;return e.minFilter===Qi&&(e.minFilter=sn),new Lr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Cc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Lr(1,10,null),this._boxMesh=new Xe(new Kt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ji||t.mapping===bs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Jp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Rc(i,t,e){return new jo(i,{minFilter:Qi,generateMipmaps:t,type:bi,colorSpace:Hs,depthBuffer:e})}function Br(i,t,e){return new On({name:i,uniforms:t,vertexShader:se.cube_vert,fragmentShader:e,side:pn,blending:qs,depthTest:!1,depthWrite:!1})}function Jp(i){return Br(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Kp(i){return Br(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var i1=256,jp=256,s1=512,zu=class{constructor(t){this._cubeMapGenerator=new Cc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Tc(6/r),16),i1),a=Math.min(2*o,jp),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Rc(o,!1,!1),n.texture.minFilter=sn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=r1());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ji||t.mapping===bs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Tc(s),jp),s1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Rc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function r1(){return Br("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var St={common:{diffuse:{value:new ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ge(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new ge(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},Bi={basic:{uniforms:An([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:An([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new ge(0)},envMapIntensity:{value:1}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:An([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new ge(0)},specular:{value:new ge(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:An([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:An([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new ge(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:An([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:An([St.points,St.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:An([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:An([St.common,St.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:An([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:An([St.sprite,St.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distance:{uniforms:An([St.common,St.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distance_vert,fragmentShader:se.distance_frag},shadow:{uniforms:An([St.lights,St.fog,{color:{value:new ge(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};Bi.physical={uniforms:An([Bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new ge(0)},specularColor:{value:new ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};var Ac={r:0,b:0,g:0},o1=new Gt,_m=new Jt;_m.set(-1,0,0,0,1,0,0,0,1);function a1(i,t,e,n,s,r){let o=new ge(0),a=s===!0?0:1,l,c,h=null,u=0,d=null,p=new WeakMap,m=null;function y(C){let v=C.isScene===!0?C.background:null;if(v&&v.isTexture){let f=v.mapping;(f===ji||f===bs||f===Vo||f===Ho)&&C.backgroundBlurriness>0&&v.isPMREMTexture===!1?v=x(C):v=t.get(v)}return v}function x(C){let v=C.background,f=p.get(C);f===void 0&&(f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},p.set(C,f));let g=C.backgroundBlurriness;if(f.texture!==v||f.version!==v.pmremVersion||f.blurriness!==g){let M=v.image;if(!(M&&(v.isCubeTexture===!0?M.length===6&&M.includes(void 0)===!1:M.height>0)))return null;m===null&&(m=new zu(i)),f.renderTarget=m.fromTexture(v,g,f.renderTarget),f.texture!==v&&(f.texture!==null&&f.texture.removeEventListener("dispose",f.onTextureDispose),v.addEventListener("dispose",f.onTextureDispose),f.texture=v),f.version=v.pmremVersion,f.blurriness=g}return f.renderTarget.texture}function _(C){let v=!1,f=y(C);f===null?R(o,a):f&&f.isColor&&(R(f,1),v=!0);let g=i.xr.getEnvironmentBlendMode();g==="additive"?e.buffers.color.setClear(0,0,0,1,r):g==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(C,v){let f=y(v);f&&f.isCubeTexture?(c===void 0&&(c=new Xe(new Kt(1,1,1),new On({name:"BackgroundCubeMaterial",uniforms:Zs(Bi.backgroundCube.uniforms),vertexShader:Bi.backgroundCube.vertexShader,fragmentShader:Bi.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(g,M,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=f,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(o1.makeRotationFromEuler(v.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(_m),c.material.toneMapped=de.getTransfer(f.colorSpace)!==be,(h!==f||u!==f.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=f,u=f.version,d=i.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null)):f&&f.isTexture&&(l===void 0&&(l=new Xe(new Fo(2,2),new On({name:"BackgroundMaterial",uniforms:Zs(Bi.background.uniforms),vertexShader:Bi.background.vertexShader,fragmentShader:Bi.background.fragmentShader,side:ys,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=f,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=de.getTransfer(f.colorSpace)!==be,f.matrixAutoUpdate===!0&&f.updateMatrix(),l.material.uniforms.uvTransform.value.copy(f.matrix),(h!==f||u!==f.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=f,u=f.version,d=i.toneMapping),l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null))}function R(C,v){C.getRGB(Ac,Nu(i)),e.buffers.color.setClear(Ac.r,Ac.g,Ac.b,v,r)}function w(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(C,v=1){o.set(C),a=v,R(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(C){a=C,R(o,a)},render:_,addToRenderList:S,dispose:w}}function l1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(A,I,P,U,D){let H=!1,F=u(A,U,P,I);r!==F&&(r=F,c(r.object)),H=p(A,U,P,D),H&&m(A,U,P,D),D!==null&&t.update(D,i.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,w(A,I,P,U),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function l(){return i.createVertexArray()}function c(A){return i.bindVertexArray(A)}function h(A){return i.deleteVertexArray(A)}function u(A,I,P,U){let D=U.wireframe===!0,H=n[I.id];H===void 0&&(H={},n[I.id]=H);let F=A.isInstancedMesh===!0?A.id:0,V=H[F];V===void 0&&(V={},H[F]=V);let G=V[P.id];G===void 0&&(G={},V[P.id]=G);let q=G[D];return q===void 0&&(q=d(l()),G[D]=q),q}function d(A){let I=[],P=[],U=[];for(let D=0;D<e;D++)I[D]=0,P[D]=0,U[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:P,attributeDivisors:U,object:A,attributes:{},index:null}}function p(A,I,P,U){let D=r.attributes,H=I.attributes,F=0,V=P.getAttributes();for(let G in V)if(V[G].location>=0){let et=D[G],lt=H[G];if(lt===void 0&&(G==="instanceMatrix"&&A.instanceMatrix&&(lt=A.instanceMatrix),G==="instanceColor"&&A.instanceColor&&(lt=A.instanceColor)),et===void 0||et.attribute!==lt||lt&&et.data!==lt.data)return!0;F++}return r.attributesNum!==F||r.index!==U}function m(A,I,P,U){let D={},H=I.attributes,F=0,V=P.getAttributes();for(let G in V)if(V[G].location>=0){let et=H[G];et===void 0&&(G==="instanceMatrix"&&A.instanceMatrix&&(et=A.instanceMatrix),G==="instanceColor"&&A.instanceColor&&(et=A.instanceColor));let lt={};lt.attribute=et,et&&et.data&&(lt.data=et.data),D[G]=lt,F++}r.attributes=D,r.attributesNum=F,r.index=U}function y(){let A=r.newAttributes;for(let I=0,P=A.length;I<P;I++)A[I]=0}function x(A){_(A,0)}function _(A,I){let P=r.newAttributes,U=r.enabledAttributes,D=r.attributeDivisors;P[A]=1,U[A]===0&&(i.enableVertexAttribArray(A),U[A]=1),D[A]!==I&&(i.vertexAttribDivisor(A,I),D[A]=I)}function S(){let A=r.newAttributes,I=r.enabledAttributes;for(let P=0,U=I.length;P<U;P++)I[P]!==A[P]&&(i.disableVertexAttribArray(P),I[P]=0)}function R(A,I,P,U,D,H,F){F===!0?i.vertexAttribIPointer(A,I,P,D,H):i.vertexAttribPointer(A,I,P,U,D,H)}function w(A,I,P,U){y();let D=U.attributes,H=P.getAttributes(),F=I.defaultAttributeValues;for(let V in H){let G=H[V];if(G.location>=0){let q=D[V];if(q===void 0&&(V==="instanceMatrix"&&A.instanceMatrix&&(q=A.instanceMatrix),V==="instanceColor"&&A.instanceColor&&(q=A.instanceColor)),q!==void 0){let et=q.normalized,lt=q.itemSize,Tt=t.get(q);if(Tt===void 0)continue;let Z=Tt.buffer,dt=Tt.type,At=Tt.bytesPerElement,Ft=dt===i.INT||dt===i.UNSIGNED_INT||q.gpuType===Hl;if(q.isInterleavedBufferAttribute){let _t=q.data,kt=_t.isInterleavedBuffer===!0?_t.stride:_t.itemSize,Ae=q.offset;if(_t.isInstancedInterleavedBuffer||_t.isInstancedBufferAttribute){for(let Vt=0;Vt<G.locationSize;Vt++)_(G.location+Vt,_t.meshPerAttribute);A.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let Vt=0;Vt<G.locationSize;Vt++)x(G.location+Vt);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let Vt=0;Vt<G.locationSize;Vt++)R(G.location+Vt,lt/G.locationSize,dt,et,kt*At,(Ae+lt/G.locationSize*Vt)*At,Ft)}else{if(q.isInstancedBufferAttribute){for(let _t=0;_t<G.locationSize;_t++)_(G.location+_t,q.meshPerAttribute);A.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let _t=0;_t<G.locationSize;_t++)x(G.location+_t);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let _t=0;_t<G.locationSize;_t++)R(G.location+_t,lt/G.locationSize,dt,et,lt*At,lt/G.locationSize*_t*At,Ft)}}else if(F!==void 0){let et=F[V];if(et!==void 0)switch(et.length){case 2:i.vertexAttrib2fv(G.location,et);break;case 3:i.vertexAttrib3fv(G.location,et);break;case 4:i.vertexAttrib4fv(G.location,et);break;default:i.vertexAttrib1fv(G.location,et)}}}}S()}function C(){M();for(let A in n){let I=n[A];for(let P in I){let U=I[P];for(let D in U){let H=U[D];for(let F in H)h(H[F].object),delete H[F];delete U[D]}}delete n[A]}}function v(A){if(n[A.id]===void 0)return;let I=n[A.id];for(let P in I){let U=I[P];for(let D in U){let H=U[D];for(let F in H)h(H[F].object),delete H[F];delete U[D]}}delete n[A.id]}function f(A){for(let I in n){let P=n[I];for(let U in P){let D=P[U];if(D[A.id]===void 0)continue;let H=D[A.id];for(let F in H)h(H[F].object),delete H[F];delete D[A.id]}}}function g(A){for(let I in n){let P=n[I],U=A.isInstancedMesh===!0?A.id:0,D=P[U];if(D!==void 0){for(let H in D){let F=D[H];for(let V in F)h(F[V].object),delete F[V];delete D[H]}delete P[U],Object.keys(P).length===0&&delete n[I]}}}function M(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:M,resetDefaultState:b,dispose:C,releaseStatesOfGeometry:v,releaseStatesOfObject:g,releaseStatesOfProgram:f,initAttributes:y,enableAttribute:x,disableUnusedAttributes:S}}function c1(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let p=0;p<h;p++)d+=c[p];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function h1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let f=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(f){return!(f!==Mi&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(f){let g=f===bi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(f!==Zn&&f!==si&&!g&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(f){if(f==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(qt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&qt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),v=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:x,maxAttributes:_,maxVertexUniforms:S,maxVaryings:R,maxFragmentUniforms:w,maxSamples:C,samples:v}}function u1(i){let t=this,e=null,n=0,s=!1,r=!1,o=new vi,a=new Jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){let m=u.clippingPlanes,y=u.clipIntersection,x=u.clipShadows,_=i.get(u);if(!s||m===null||m.length===0||r&&!x)r?h(null):c();else{let S=r?0:n,R=S*4,w=_.clippingState||null;l.value=w,w=h(m,d,R,p);for(let C=0;C!==R;++C)w[C]=e[C];_.clippingState=w,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,p,m){let y=u!==null?u.length:0,x=null;if(y!==0){if(x=l.value,m!==!0||x===null){let _=p+y*4,S=d.matrixWorldInverse;a.getNormalMatrix(S),(x===null||x.length<_)&&(x=new Float32Array(_));for(let R=0,w=p;R!==y;++R,w+=4)o.copy(u[R]).applyMatrix4(S,a),o.normal.toArray(x,w),x[w+3]=o.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,x}}var Qp=256,f1=3,d1=20,vm=256,ym=16,p1=3,m1=new B,g1=new ge,Pc=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Cc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=m1}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,m=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(g1));let x=new Lr(n,s,h);return x.position.copy(a),x.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=m,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Qp,Tc(t))}_fromTexture(t,e){t.mapping===ji||t.mapping===bs?this._setSize(t.image.length===0?Qp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Rc(t,!1,!1),n=Math.log2(t)-f1;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Rc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=x1(),this._integrationMaterial=_1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/ym);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-p1)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(vm*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=v1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function x1(){return Br("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${vm}u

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
	`)}function _1(){return Br("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ym}},`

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
	`)}function v1(){return Br("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${d1}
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
	`)}function y1(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,p=!1){return d==null?null:p?o(d):r(d)}function r(d){if(d&&d.isTexture){let p=d.mapping;if(p===Vo||p===Ho)if(t.has(d)){let m=t.get(d).texture;return a(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let y=new jo(m.height);return y.fromEquirectangularTexture(i,d),t.set(d,y),d.addEventListener("dispose",c),a(y.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,m=p===Vo||p===Ho,y=p===ji||p===bs;if(m||y){let x=e.get(d),_=x!==void 0?x.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==_)return n===null&&(n=new Pc(i)),x=m?n.fromEquirectangular(d,x):n.fromCubemap(d,x),x.texture.pmremVersion=d.pmremVersion,e.set(d,x),x.texture;if(x!==void 0)return x.texture;{let S=d.image;return m&&S&&S.height>0||y&&S&&l(S)?(n===null&&(n=new Pc(i)),x=m?n.fromEquirectangular(d):n.fromCubemap(d),x.texture.pmremVersion=d.pmremVersion,e.set(d,x),d.addEventListener("dispose",h),x.texture):null}}}return d}function a(d,p){return p===Vo?d.mapping=ji:p===Ho&&(d.mapping=bs),d}function l(d){let p=0,m=6;for(let y=0;y<m;y++)d[y]!==void 0&&p++;return p===m}function c(d){let p=d.target;p.removeEventListener("dispose",c);let m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function h(d){let p=d.target;p.removeEventListener("dispose",h);let m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function b1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Pi("WebGLRenderer: "+n+" extension not supported."),s}}}function M1(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let x in m.attributes)t.remove(m.attributes[x]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let y=r.get(m);y&&(t.remove(y),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),e.memory.geometries++),y}function h(m){let y=m.attributes;for(let x in y)t.update(y[x],i.ARRAY_BUFFER)}function u(m){let y=m.index,x=m.attributes.position,_=0;if(x===void 0)return;let S=y!==null?y.count:x.count-1,R=x.count>=65535?bo:yo,w=new R(Math.ceil(S/3)*6,1),C=w.array;if(y!==null){let f=y.array;_=y.version;for(let g=0,M=0;g<S;g+=3){let b=f[g+0],A=f[g+1],I=f[g+2];C[M++]=b,C[M++]=A,C[M++]=A,C[M++]=I,C[M++]=I,C[M++]=b}}else{_=x.version;for(let f=0,g=0;f<S;f+=3){let M=f+0,b=f+1,A=f+2;C[g++]=M,C[g++]=b,C[g++]=b,C[g++]=A,C[g++]=A,C[g++]=M}}w.version=_;let v=r.get(m);v&&t.remove(v),r.set(m,w)}function d(m){let y=r.get(m);if(y){let x=m.index;x!==null&&y.version<x.version&&u(m)}else u(m);return r.get(m)}function p(){for(let m in s){let y=s[m].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:d,dispose:p}}function S1(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*o),e.update(d,n,1)}function c(u,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,u*o,p),e.update(d,n,p))}function h(u,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,p);let y=0;for(let x=0;x<p;x++)y+=d[x];e.update(y,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function w1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Wt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function T1(i,t,e){let n=new WeakMap,s=new Fe;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let M=function(){f.dispose(),n.delete(a),a.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],R=0;p===!0&&(R=1),m===!0&&(R=2),y===!0&&(R=3);let w=a.attributes.position.count*R,C=1;w>t.maxTextureSize&&(C=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let v=new Float32Array(w*C*4*u),f=new xo(v,w,C,u);f.type=si,f.needsUpdate=!0;let g=R*4;for(let b=0;b<u;b++){let A=x[b],I=_[b],P=S[b],U=w*C*4*b;for(let D=0;D<A.count;D++){let H=D*g;p===!0&&(s.fromBufferAttribute(A,D),v[U+H+0]=s.x,v[U+H+1]=s.y,v[U+H+2]=s.z,v[U+H+3]=0),m===!0&&(s.fromBufferAttribute(I,D),v[U+H+4]=s.x,v[U+H+5]=s.y,v[U+H+6]=s.z,v[U+H+7]=0),y===!0&&(s.fromBufferAttribute(P,D),v[U+H+8]=s.x,v[U+H+9]=s.y,v[U+H+10]=s.z,v[U+H+11]=P.itemSize===4?s.w:1)}}d={count:u,texture:f,size:new rt(w,C)},n.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let y=0;y<c.length;y++)p+=c[y];let m=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function A1(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var E1={[hu]:"LINEAR_TONE_MAPPING",[uu]:"REINHARD_TONE_MAPPING",[fu]:"CINEON_TONE_MAPPING",[du]:"ACES_FILMIC_TONE_MAPPING",[mu]:"AGX_TONE_MAPPING",[gu]:"NEUTRAL_TONE_MAPPING",[pu]:"CUSTOM_TONE_MAPPING"};function C1(i,t,e,n,s,r){let o=new Tn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new ze;h.setAttribute("position",new ne([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ne([0,2,0,0,2,0],2));let u=new Cl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Xe(h,u),p=new Ir(-1,1,1,-1,0,1),m=null,y=null,x=!1,_,S=null,R=[],w=!1,C=performance.now();this.setSize=function(v,f){o.setSize(v,f),a!==null&&a.setSize(v,f),l!==null&&l.setSize(v,f);for(let g=0;g<R.length;g++){let M=R[g];M.setSize&&M.setSize(v,f)}},this.setEffects=function(v){R=v,w=R.length>0&&R[0].isRenderPass===!0;let f=o.width,g=o.height;R.length>0&&a===null&&(a=new Tn(f,g,{type:bi,depthBuffer:!1,stencilBuffer:!1}),l=new Tn(f,g,{type:bi,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&R.some(b=>b.needsDepthTexture===!0);M!==(o.depthTexture!==null)&&(M===!0&&c===null&&(c=new Ki(f,g),r===!0&&(c.format=Ui,c.type=$s)),o.dispose(),o.depthTexture=M?c:null,o.resolveDepthBuffer=M,o.storeMultisampledDepthBuffer=M);for(let b=0;b<R.length;b++){let A=R[b];A.setSize&&A.setSize(f,g),M&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(v,f){if(x||v.toneMapping===Ni&&R.length===0)return!1;if(S=f,f!==null){let g=f.width,M=f.height;(o.width!==g||o.height!==M)&&this.setSize(g,M)}return w===!1&&v.setRenderTarget(o),_=v.toneMapping,v.toneMapping=Ni,!0},this.hasRenderPass=function(){return w},this.end=function(v){v.toneMapping=_,x=!0;let f=performance.now(),g=(f-C)/1e3;C=f;let M=o,b=a;for(let A=0;A<R.length;A++){let I=R[A];I.enabled!==!1&&(I.render(v,b,M,g),I.needsSwap!==!1&&(M=b,b=b===a?l:a))}if(m!==v.outputColorSpace||y!==v.toneMapping){m=v.outputColorSpace,y=v.toneMapping,u.defines={},de.getTransfer(m)===be&&(u.defines.SRGB_TRANSFER="");let A=E1[y];A&&(u.defines[A]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=M.texture,v.setRenderTarget(S),v.render(d,p),S=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var bm=new wn,Mm=new Ki(1,1),Sm=new So(1),wm=new xo,Tm=new _l,Am=new Mo,tm=[],em=[],nm=new Float32Array(16),im=new Float32Array(9),sm=new Float32Array(4);function kr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=tm[s];if(r===void 0&&(r=new Float32Array(s),tm[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function on(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function an(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Lc(i,t){let e=em[t];e===void 0&&(e=new Int32Array(t),em[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function R1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function P1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2fv(this.addr,t),an(e,t)}}function I1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(on(e,t))return;i.uniform3fv(this.addr,t),an(e,t)}}function L1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4fv(this.addr,t),an(e,t)}}function D1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),an(e,t)}else{if(on(e,n))return;sm.set(n),i.uniformMatrix2fv(this.addr,!1,sm),an(e,n)}}function N1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),an(e,t)}else{if(on(e,n))return;im.set(n),i.uniformMatrix3fv(this.addr,!1,im),an(e,n)}}function U1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),an(e,t)}else{if(on(e,n))return;nm.set(n),i.uniformMatrix4fv(this.addr,!1,nm),an(e,n)}}function F1(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function O1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2iv(this.addr,t),an(e,t)}}function B1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;i.uniform3iv(this.addr,t),an(e,t)}}function k1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4iv(this.addr,t),an(e,t)}}function z1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function G1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2uiv(this.addr,t),an(e,t)}}function V1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;i.uniform3uiv(this.addr,t),an(e,t)}}function H1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4uiv(this.addr,t),an(e,t)}}function Dc(i){return i.version===0&&(i.compareFunction=Ru,i.needsUpdate=!0),i}function W1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Dc(Mm):r=bm,e.setTexture2D(t||r,s)}function X1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Tm,s)}function q1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Dc(Sm):r=Am,e.setTextureCube(t||r,s)}function Y1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||wm,s)}function $1(i){switch(i){case 5126:return R1;case 35664:return P1;case 35665:return I1;case 35666:return L1;case 35674:return D1;case 35675:return N1;case 35676:return U1;case 5124:case 35670:return F1;case 35667:case 35671:return O1;case 35668:case 35672:return B1;case 35669:case 35673:return k1;case 5125:return z1;case 36294:return G1;case 36295:return V1;case 36296:return H1;case 35678:case 36198:case 36298:case 36306:case 35682:return W1;case 35679:case 36299:case 36307:return X1;case 35680:case 36300:case 36308:case 36293:return q1;case 36289:case 36303:case 36311:case 36292:return Y1}}function Z1(i,t){i.uniform1fv(this.addr,t)}function J1(i,t){let e=kr(t,this.size,2);i.uniform2fv(this.addr,e)}function K1(i,t){let e=kr(t,this.size,3);i.uniform3fv(this.addr,e)}function j1(i,t){let e=kr(t,this.size,4);i.uniform4fv(this.addr,e)}function Q1(i,t){let e=kr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function ty(i,t){let e=kr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function ey(i,t){let e=kr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function ny(i,t){i.uniform1iv(this.addr,t)}function iy(i,t){i.uniform2iv(this.addr,t)}function sy(i,t){i.uniform3iv(this.addr,t)}function ry(i,t){i.uniform4iv(this.addr,t)}function oy(i,t){i.uniform1uiv(this.addr,t)}function ay(i,t){i.uniform2uiv(this.addr,t)}function ly(i,t){i.uniform3uiv(this.addr,t)}function cy(i,t){i.uniform4uiv(this.addr,t)}function hy(i,t,e){let n=this.cache,s=t.length,r=Lc(e,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Dc(Mm):o=bm;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function uy(i,t,e){let n=this.cache,s=t.length,r=Lc(e,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Tm,r[o])}function fy(i,t,e){let n=this.cache,s=t.length,r=Lc(e,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Dc(Sm):o=Am;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function dy(i,t,e){let n=this.cache,s=t.length,r=Lc(e,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||wm,r[o])}function py(i){switch(i){case 5126:return Z1;case 35664:return J1;case 35665:return K1;case 35666:return j1;case 35674:return Q1;case 35675:return ty;case 35676:return ey;case 5124:case 35670:return ny;case 35667:case 35671:return iy;case 35668:case 35672:return sy;case 35669:case 35673:return ry;case 5125:return oy;case 36294:return ay;case 36295:return ly;case 36296:return cy;case 35678:case 36198:case 36298:case 36306:case 35682:return hy;case 35679:case 36299:case 36307:return uy;case 35680:case 36300:case 36308:case 36293:return fy;case 36289:case 36303:case 36311:case 36292:return dy}}var Gu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=$1(e.type)}},Vu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=py(e.type)}},Hu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Bu=/(\w+)(\])?(\[|\.)?/g;function rm(i,t){i.seq.push(t),i.map[t.id]=t}function my(i,t,e){let n=i.name,s=n.length;for(Bu.lastIndex=0;;){let r=Bu.exec(n),o=Bu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){rm(e,c===void 0?new Gu(a,i,t):new Vu(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Hu(a),rm(e,u)),e=u}}}var Or=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);my(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function om(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var gy=37297,xy=0;function _y(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var am=new Jt;function vy(i){de._getMatrix(am,de.workingColorSpace,i);let t=`mat3( ${am.elements.map(e=>e.toFixed(4))} )`;switch(de.getTransfer(i)){case po:return[t,"LinearTransferOETF"];case be:return[t,"sRGBTransferOETF"];default:return qt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function lm(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+_y(i.getShaderSource(t),a)}else return r}function yy(i,t){let e=vy(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var by={[hu]:"Linear",[uu]:"Reinhard",[fu]:"Cineon",[du]:"ACESFilmic",[mu]:"AgX",[gu]:"Neutral",[pu]:"Custom"};function My(i,t){let e=by[t];return e===void 0?(qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ec=new B;function Sy(){de.getLuminanceCoefficients(Ec);let i=Ec.x.toFixed(4),t=Ec.y.toFixed(4),e=Ec.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ko).join(`
`)}function Ty(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ay(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ko(i){return i!==""}function cm(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function hm(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ey=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wu(i){return i.replace(Ey,Cy)}function Cy(i,t){let e=se[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Wu(e)}var Ry=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function um(i){return i.replace(Ry,Py)}function Py(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function fm(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Iy={[Go]:"SHADOWMAP_TYPE_PCF",[Dr]:"SHADOWMAP_TYPE_VSM"};function Ly(i){return Iy[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Dy={[bs]:"ENVMAP_MODE_REFRACTION"};function Ny(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Dy[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Uy={[cu]:"ENVMAP_BLENDING_MULTIPLY",[Ap]:"ENVMAP_BLENDING_MIX",[Ep]:"ENVMAP_BLENDING_ADD"};function Fy(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Uy[i.combine]||"ENVMAP_BLENDING_NONE"}function Oy(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Ly(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Ny(e),u=Fy(e),d=wy(e),p=Ty(r),m=s.createProgram(),y,x,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ko).join(`
`),y.length>0&&(y+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ko).join(`
`),x.length>0&&(x+=`
`)):(y=[fm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ko).join(`
`),x=[fm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ni?"#define TONE_MAPPING":"",e.toneMapping!==Ni?se.tonemapping_pars_fragment:"",e.toneMapping!==Ni?My("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,yy("linearToOutputTexel",e.outputColorSpace),Sy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ko).join(`
`)),o=Wu(o),o=cm(o,e),o=hm(o,e),a=Wu(a),a=cm(a,e),a=hm(a,e),o=um(o),a=um(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,x=["#define varying in",e.glslVersion===Pu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Pu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let S=_+y+o,R=_+x+a,w=om(s,s.VERTEX_SHADER,S),C=om(s,s.FRAGMENT_SHADER,R);s.attachShader(m,w),s.attachShader(m,C),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function v(b){if(i.debug.checkShaderErrors){let A=s.getProgramInfoLog(m)||"",I=s.getShaderInfoLog(w)||"",P=s.getShaderInfoLog(C)||"",U=A.trim(),D=I.trim(),H=P.trim(),F=!0,V=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,w,C);else{let G=lm(s,w,"vertex"),q=lm(s,C,"fragment");Wt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+U+`
`+G+`
`+q)}else U!==""?qt("WebGLProgram: Program Info Log:",U):(D===""||H==="")&&(V=!1);V&&(b.diagnostics={runnable:F,programLog:U,vertexShader:{log:D,prefix:y},fragmentShader:{log:H,prefix:x}})}s.deleteShader(w),s.deleteShader(C),f=new Or(s,m),g=Ay(s,m)}let f;this.getUniforms=function(){return f===void 0&&v(this),f};let g;this.getAttributes=function(){return g===void 0&&v(this),g};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(m,gy)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=xy++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=w,this.fragmentShader=C,this}var By=0,Xu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new qu(t),e.set(t,n)),n}},qu=class{constructor(t){this.id=By++,this.code=t,this.usedTimes=0}};function ky(i){return i===Fi||i===$o||i===Zo}function zy(i,t,e,n,s,r){let o=new _o,a=new Xu,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(f){return l.add(f),f===0?"uv":`uv${f}`}function m(f,g,M,b,A,I){let P=b.fog,U=A.geometry,D=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?b.environment:null,H=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,F=t.get(f.envMap||D,H),V=d[f.type],G=n.precision;f.precision!==null&&(G=n.getMaxPrecision(f.precision),G!==f.precision&&qt("WebGLProgram.getParameters:",f.precision,"not supported, using",G,"instead."));let q=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,et=q!==void 0?q.length:0,lt=0;U.morphAttributes.position!==void 0&&(lt=1),U.morphAttributes.normal!==void 0&&(lt=2),U.morphAttributes.color!==void 0&&(lt=3);let Tt,Z,dt,At;if(V){let Mt=Bi[V];Tt=Mt.vertexShader,Z=Mt.fragmentShader}else{Tt=f.vertexShader,Z=f.fragmentShader;let Mt=a.getVertexShaderStage(f),ie=a.getFragmentShaderStage(f);a.update(f,Mt,ie),dt=Mt.id,At=ie.id}let Ft=i.getRenderTarget(),_t=i.state.buffers.depth.getReversed(),kt=A.isInstancedMesh===!0,Ae=A.isBatchedMesh===!0,Vt=!!f.map,re=!!f.matcap,pe=!!F,tt=pe&&F.isPMREMTexture===!0,ut=!!f.aoMap,at=!!f.lightMap,Rt=!!f.bumpMap&&f.wireframe===!1,xt=!!f.normalMap,Qt=!!f.displacementMap,Ot=!!f.emissiveMap,ae=!!f.metalnessMap,ue=!!f.roughnessMap,xe=f.anisotropy>0,z=f.clearcoat>0,tn=f.diffuseRoughness>0,le=f.dispersion>0,Ee=f.retroreflectivity>0,ct=f.iridescence>0,He=f.sheen>0,Ht=f.transmission>0,$t=xe&&!!f.anisotropyMap,L=z&&!!f.clearcoatMap,T=z&&!!f.clearcoatNormalMap,W=z&&!!f.clearcoatRoughnessMap,nt=tn&&!!f.diffuseRoughnessMap,Q=ct&&!!f.iridescenceMap,ht=ct&&!!f.iridescenceThicknessMap,pt=He&&!!f.sheenColorMap,K=He&&!!f.sheenRoughnessMap,j=!!f.specularMap,ft=!!f.specularColorMap,Pt=!!f.specularIntensityMap,O=Ht&&!!f.transmissionMap,J=Ht&&!!f.thicknessMap,it=!!f.gradientMap,ot=!!f.alphaMap,vt=f.alphaTest>0,bt=!!f.alphaHash,Xt=!!f.extensions,st=Ni;f.toneMapped&&(Ft===null||Ft.isXRRenderTarget===!0)&&(st=i.toneMapping);let ee=tt?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,Ut={shaderID:V,shaderType:f.type,shaderName:f.name,vertexShader:Tt,fragmentShader:Z,defines:f.defines,customVertexShaderID:dt,customFragmentShaderID:At,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:G,batching:Ae,batchingColor:Ae&&A._colorsTexture!==null,instancing:kt,instancingColor:kt&&A.instanceColor!==null,instancingMorph:kt&&A.morphTexture!==null,outputColorSpace:Ft===null?i.outputColorSpace:Ft.isXRRenderTarget===!0?Ft.texture.colorSpace:de.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:Vt,matcap:re,envMap:pe,envMapMode:pe&&F.mapping,envMapPMREM:tt,envMapMaxLod:tt?ee.length-1:null,envMapSize:tt?ee[0].width:null,aoMap:ut,lightMap:at,bumpMap:Rt,normalMap:xt,displacementMap:Qt,emissiveMap:Ot,normalMapObjectSpace:xt&&f.normalMapType===Pp,normalMapTangentSpace:xt&&f.normalMapType===Au,packedNormalMap:xt&&f.normalMapType===Au&&ky(f.normalMap.format),metalnessMap:ae,roughnessMap:ue,anisotropy:xe,anisotropyMap:$t,clearcoat:z,clearcoatMap:L,clearcoatNormalMap:T,clearcoatRoughnessMap:W,diffuseRoughness:tn,diffuseRoughnessMap:nt,dispersion:le,retroreflection:Ee,iridescence:ct,iridescenceMap:Q,iridescenceThicknessMap:ht,sheen:He,sheenColorMap:pt,sheenRoughnessMap:K,specularMap:j,specularColorMap:ft,specularIntensityMap:Pt,transmission:Ht,transmissionMap:O,thicknessMap:J,gradientMap:it,opaque:f.transparent===!1&&f.blending===Nr&&f.alphaToCoverage===!1,alphaMap:ot,alphaTest:vt,alphaHash:bt,combine:f.combine,mapUv:Vt&&p(f.map.channel),aoMapUv:ut&&p(f.aoMap.channel),lightMapUv:at&&p(f.lightMap.channel),bumpMapUv:Rt&&p(f.bumpMap.channel),normalMapUv:xt&&p(f.normalMap.channel),displacementMapUv:Qt&&p(f.displacementMap.channel),emissiveMapUv:Ot&&p(f.emissiveMap.channel),metalnessMapUv:ae&&p(f.metalnessMap.channel),roughnessMapUv:ue&&p(f.roughnessMap.channel),anisotropyMapUv:$t&&p(f.anisotropyMap.channel),clearcoatMapUv:L&&p(f.clearcoatMap.channel),clearcoatNormalMapUv:T&&p(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&p(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:nt&&p(f.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&p(f.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&p(f.iridescenceThicknessMap.channel),sheenColorMapUv:pt&&p(f.sheenColorMap.channel),sheenRoughnessMapUv:K&&p(f.sheenRoughnessMap.channel),specularMapUv:j&&p(f.specularMap.channel),specularColorMapUv:ft&&p(f.specularColorMap.channel),specularIntensityMapUv:Pt&&p(f.specularIntensityMap.channel),transmissionMapUv:O&&p(f.transmissionMap.channel),thicknessMapUv:J&&p(f.thicknessMap.channel),alphaMapUv:ot&&p(f.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(xt||xe),vertexNormals:!!U.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!U.attributes.uv&&(Vt||ot),fog:!!P,useFog:f.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||U.attributes.normal===void 0&&xt===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:_t,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:lt,numSunLights:g.sun.length,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numSunLightShadows:g.sunShadowMap.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter(Mt=>Mt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:f.dithering,shadowMapEnabled:i.shadowMap.enabled&&M.length>0,shadowMapType:i.shadowMap.type,toneMapping:st,decodeVideoTexture:Vt&&f.map.isVideoTexture===!0&&de.getTransfer(f.map.colorSpace)===be,decodeVideoTextureEmissive:Ot&&f.emissiveMap.isVideoTexture===!0&&de.getTransfer(f.emissiveMap.colorSpace)===be,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===Bn,flipSided:f.side===pn,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:Xt&&f.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xt&&f.extensions.multiDraw===!0||Ae)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return Ut.vertexUv1s=l.has(1),Ut.vertexUv2s=l.has(2),Ut.vertexUv3s=l.has(3),l.clear(),Ut}function y(f){let g=[];if(f.shaderID?g.push(f.shaderID):(g.push(f.customVertexShaderID),g.push(f.customFragmentShaderID)),f.defines!==void 0)for(let M in f.defines)g.push(M),g.push(f.defines[M]);return f.isRawShaderMaterial===!1&&(x(g,f),_(g,f)),g.push(f.customProgramCacheKey),g.join()}function x(f,g){f.push(g.precision),f.push(g.outputColorSpace),f.push(g.envMapMode),f.push(g.envMapPMREM),f.push(g.envMapMaxLod),f.push(g.envMapSize),f.push(g.mapUv),f.push(g.alphaMapUv),f.push(g.lightMapUv),f.push(g.aoMapUv),f.push(g.bumpMapUv),f.push(g.normalMapUv),f.push(g.displacementMapUv),f.push(g.emissiveMapUv),f.push(g.metalnessMapUv),f.push(g.roughnessMapUv),f.push(g.anisotropyMapUv),f.push(g.clearcoatMapUv),f.push(g.clearcoatNormalMapUv),f.push(g.clearcoatRoughnessMapUv),f.push(g.diffuseRoughnessMapUv),f.push(g.iridescenceMapUv),f.push(g.iridescenceThicknessMapUv),f.push(g.sheenColorMapUv),f.push(g.sheenRoughnessMapUv),f.push(g.specularMapUv),f.push(g.specularColorMapUv),f.push(g.specularIntensityMapUv),f.push(g.transmissionMapUv),f.push(g.thicknessMapUv),f.push(g.combine),f.push(g.fogExp2),f.push(g.sizeAttenuation),f.push(g.morphTargetsCount),f.push(g.numSunLights),f.push(g.numDirLights),f.push(g.numPointLights),f.push(g.numSpotLights),f.push(g.numSpotLightMaps),f.push(g.numHemiLights),f.push(g.numRectAreaLights),f.push(g.numSunLightShadows),f.push(g.numDirLightShadows),f.push(g.numPointLightShadows),f.push(g.numSpotLightShadows),f.push(g.numSpotLightShadowsWithMaps),f.push(g.numLightProbeGrids),f.push(g.shadowMapType),f.push(g.toneMapping),f.push(g.numClippingPlanes),f.push(g.numClipIntersection),f.push(g.depthPacking)}function _(f,g){o.disableAll(),g.instancing&&o.enable(0),g.instancingColor&&o.enable(1),g.instancingMorph&&o.enable(2),g.matcap&&o.enable(3),g.envMap&&o.enable(4),g.normalMapObjectSpace&&o.enable(5),g.normalMapTangentSpace&&o.enable(6),g.clearcoat&&o.enable(7),g.iridescence&&o.enable(8),g.alphaTest&&o.enable(9),g.vertexColors&&o.enable(10),g.vertexAlphas&&o.enable(11),g.vertexUv1s&&o.enable(12),g.vertexUv2s&&o.enable(13),g.vertexUv3s&&o.enable(14),g.vertexTangents&&o.enable(15),g.anisotropy&&o.enable(16),g.alphaHash&&o.enable(17),g.batching&&o.enable(18),g.dispersion&&o.enable(19),g.retroreflection&&o.enable(24),g.diffuseRoughness&&o.enable(25),g.batchingColor&&o.enable(20),g.gradientMap&&o.enable(21),g.packedNormalMap&&o.enable(22),g.vertexNormals&&o.enable(23),f.push(o.mask),o.disableAll(),g.fog&&o.enable(0),g.useFog&&o.enable(1),g.flatShading&&o.enable(2),g.logarithmicDepthBuffer&&o.enable(3),g.reversedDepthBuffer&&o.enable(4),g.skinning&&o.enable(5),g.morphTargets&&o.enable(6),g.morphNormals&&o.enable(7),g.morphColors&&o.enable(8),g.premultipliedAlpha&&o.enable(9),g.shadowMapEnabled&&o.enable(10),g.doubleSided&&o.enable(11),g.flipSided&&o.enable(12),g.useDepthPacking&&o.enable(13),g.dithering&&o.enable(14),g.transmission&&o.enable(15),g.sheen&&o.enable(16),g.opaque&&o.enable(17),g.pointsUvs&&o.enable(18),g.decodeVideoTexture&&o.enable(19),g.decodeVideoTextureEmissive&&o.enable(20),g.alphaToCoverage&&o.enable(21),g.numLightProbeGrids>0&&o.enable(22),g.hasPositionAttribute&&o.enable(23),f.push(o.mask)}function S(f){let g=d[f.type],M;if(g){let b=Bi[g];M=Yp.clone(b.uniforms)}else M=f.uniforms;return M}function R(f,g){let M=h.get(g);return M!==void 0?++M.usedTimes:(M=new Oy(i,g,f,s),c.push(M),h.set(g,M)),M}function w(f){if(--f.usedTimes===0){let g=c.indexOf(f);c[g]=c[c.length-1],c.pop(),h.delete(f.cacheKey),f.destroy()}}function C(f){a.remove(f)}function v(){a.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:S,acquireProgram:R,releaseProgram:w,releaseShaderCache:C,programs:c,dispose:v}}function Gy(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Vy(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function dm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function pm(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function a(d,p,m,y,x,_){let S=i[t];return S===void 0?(S={id:d.id,object:d,geometry:p,material:m,materialVariant:o(d),groupOrder:y,renderOrder:d.renderOrder,z:x,group:_},i[t]=S):(S.id=d.id,S.object=d,S.geometry=p,S.material=m,S.materialVariant=o(d),S.groupOrder=y,S.renderOrder=d.renderOrder,S.z=x,S.group=_),t++,S}function l(d,p,m,y,x,_,S){S.reversedDepth===!0&&(x=-x);let R=a(d,p,m,y,x,_);m.transmission>0?n.push(R):m.transparent===!0?s.push(R):e.push(R)}function c(d,p,m,y,x,_){let S=a(d,p,m,y,x,_);m.transmission>0?n.unshift(S):m.transparent===!0?s.unshift(S):e.unshift(S)}function h(d,p){e.length>1&&e.sort(d||Vy),n.length>1&&n.sort(p||dm),s.length>1&&s.sort(p||dm)}function u(){for(let d=t,p=i.length;d<p;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function Hy(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new pm,i.set(n,[o])):s>=r.length?(o=new pm,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Wy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new B,color:new ge};break;case"SpotLight":e={position:new B,direction:new B,color:new ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new ge,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new ge,groundColor:new ge};break;case"RectAreaLight":e={color:new ge,position:new B,halfWidth:new B,halfHeight:new B};break}return i[t.id]=e,e}}}function Xy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var qy=0;function Yy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function $y(i){let t=new Wy,e=Xy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new B,r=new Gt,o=new Gt;function a(c){let h=0,u=0,d=0,p=0,m=0,y=0,x=0,_=0,S=0,R=0,w=0,C=0,v=0,f=0,g=0,M=0;c.sort(Yy);for(let A=0,I=c.length;A<I;A++){let P=c[A],U=P.color,D=P.intensity,H=P.distance,F=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Fi?F=P.shadow.map.texture:F=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=U.r*D,u+=U.g*D,d+=U.b*D;else if(P.isSunLight){let V=t.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let G=P.shadow,q=e.get(P);q.shadowIntensity=G.intensity,q.shadowBias=G.bias,q.shadowNormalBias=G.normalBias,q.shadowRadius=G.radius,q.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[m]=q,n.sunShadowMap[m]=F;let et=G.getViewportCount();for(let lt=0;lt<et;lt++)n.sunShadowMatrix[y+lt]=G.getMatrix(lt),n.sunShadowCascade[y+lt]=G._cascadeData[lt];y+=et,m++}n.sun[p]=V,p++}else if(P.isDirectionalLight){let V=t.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let G=P.shadow,q=e.get(P);q.shadowIntensity=G.intensity,q.shadowBias=G.bias,q.shadowNormalBias=G.normalBias,q.shadowRadius=G.radius,q.shadowMapSize=G.mapSize,n.directionalShadow[x]=q,n.directionalShadowMap[x]=F,n.directionalShadowMatrix[x]=P.shadow.matrix,C++}n.directional[x]=V,x++}else if(P.isSpotLight){let V=t.get(P);V.position.setFromMatrixPosition(P.matrixWorld),V.color.copy(U).multiplyScalar(D),V.distance=H,V.coneCos=Math.cos(P.angle),V.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),V.decay=P.decay,n.spot[S]=V;let G=P.shadow;if(P.map&&(n.spotLightMap[g]=P.map,g++,G.updateMatrices(P),P.castShadow&&M++),n.spotLightMatrix[S]=G.matrix,P.castShadow){let q=e.get(P);q.shadowIntensity=G.intensity,q.shadowBias=G.bias,q.shadowNormalBias=G.normalBias,q.shadowRadius=G.radius,q.shadowMapSize=G.mapSize,n.spotShadow[S]=q,n.spotShadowMap[S]=F,f++}S++}else if(P.isRectAreaLight){let V=t.get(P);V.color.copy(U).multiplyScalar(D),V.halfWidth.set(P.width*.5,0,0),V.halfHeight.set(0,P.height*.5,0),n.rectArea[R]=V,R++}else if(P.isPointLight){let V=t.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),V.distance=P.distance,V.decay=P.decay,P.castShadow){let G=P.shadow,q=e.get(P);q.shadowIntensity=G.intensity,q.shadowBias=G.bias,q.shadowNormalBias=G.normalBias,q.shadowRadius=G.radius,q.shadowMapSize=G.mapSize,q.shadowCameraNear=G.camera.near,q.shadowCameraFar=G.camera.far,n.pointShadow[_]=q,n.pointShadowMap[_]=F,n.pointShadowMatrix[_]=P.shadow.matrix,v++}n.point[_]=V,_++}else if(P.isHemisphereLight){let V=t.get(P);V.skyColor.copy(P.color).multiplyScalar(D),V.groundColor.copy(P.groundColor).multiplyScalar(D),n.hemi[w]=V,w++}}R>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=St.LTC_FLOAT_1,n.rectAreaLTC2=St.LTC_FLOAT_2):(n.rectAreaLTC1=St.LTC_HALF_1,n.rectAreaLTC2=St.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let b=n.hash;(b.sunLength!==p||b.directionalLength!==x||b.pointLength!==_||b.spotLength!==S||b.rectAreaLength!==R||b.hemiLength!==w||b.numSunShadows!==m||b.numDirectionalShadows!==C||b.numPointShadows!==v||b.numSpotShadows!==f||b.numSpotMaps!==g)&&(n.sun.length=p,n.directional.length=x,n.spot.length=S,n.rectArea.length=R,n.point.length=_,n.hemi.length=w,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=v,n.pointShadowMap.length=v,n.pointShadowMatrix.length=v,n.spotShadow.length=f,n.spotShadowMap.length=f,n.spotLightMatrix.length=f+g-M,n.spotLightMap.length=g,n.numSpotLightShadowsWithMaps=M,b.sunLength=p,b.directionalLength=x,b.pointLength=_,b.spotLength=S,b.rectAreaLength=R,b.hemiLength=w,b.numSunShadows=m,b.numDirectionalShadows=C,b.numPointShadows=v,b.numSpotShadows=f,b.numSpotMaps=g,n.version=qy++)}function l(c,h){let u=0,d=0,p=0,m=0,y=0,x=0,_=h.matrixWorldInverse;for(let S=0,R=c.length;S<R;S++){let w=c[S];if(w.isSunLight){let C=n.sun[u];C.direction.setFromMatrixPosition(w.matrixWorld),C.direction.transformDirection(_),u++}else if(w.isDirectionalLight){let C=n.directional[d];C.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(_),d++}else if(w.isSpotLight){let C=n.spot[m];C.position.setFromMatrixPosition(w.matrixWorld),C.position.applyMatrix4(_),C.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(_),m++}else if(w.isRectAreaLight){let C=n.rectArea[y];C.position.setFromMatrixPosition(w.matrixWorld),C.position.applyMatrix4(_),o.identity(),r.copy(w.matrixWorld),r.premultiply(_),o.extractRotation(r),C.halfWidth.set(w.width*.5,0,0),C.halfHeight.set(0,w.height*.5,0),C.halfWidth.applyMatrix4(o),C.halfHeight.applyMatrix4(o),y++}else if(w.isPointLight){let C=n.point[p];C.position.setFromMatrixPosition(w.matrixWorld),C.position.applyMatrix4(_),p++}else if(w.isHemisphereLight){let C=n.hemi[x];C.direction.setFromMatrixPosition(w.matrixWorld),C.direction.transformDirection(_),x++}}}return{setup:a,setupView:l,state:n}}function mm(i){let t=new $y(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){n.push(u)}function l(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Zy(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new mm(i),t.set(s,[a])):r>=o.length?(a=new mm(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Jy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ky=`uniform sampler2D shadow_pass;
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
}`,jy=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],Qy=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],gm=new Gt,Jo=new B,ku=new B;function tb(i,t,e){let n=new Ji,s=new rt,r=new rt,o=new Fe,a=new Rl,l=new Pl,c={},h=e.maxTextureSize,u={[ys]:pn,[pn]:ys,[Bn]:Bn},d=new On({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:Jy,fragmentShader:Ky}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let m=new ze;m.setAttribute("position",new dn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Xe(m,d),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Go;let _=this.type;this.render=function(v,f,g){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||v.length===0)return;this.type===ap&&(qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Go);let M=i.getRenderTarget(),b=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),I=i.state;I.setBlending(qs),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let P=_!==this.type;P&&f.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(D=>D.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,D=v.length;U<D;U++){let H=v[U],F=H.shadow;if(F===void 0){qt("WebGLShadowMap:",H,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let V=F.getFrameExtents();s.multiply(V),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/V.x),s.x=r.x*V.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/V.y),s.y=r.y*V.y,F.mapSize.y=r.y));let G=i.state.buffers.depth.getReversed();if(F.camera._reversedDepth=G,F.map===null||P===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===Dr){if(H.isPointLight){qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new Tn(s.x,s.y,{format:Fi,type:bi,minFilter:sn,magFilter:sn,generateMipmaps:!1}),F.map.texture.name=H.name+".shadowMap",F.map.depthTexture=new Ki(s.x,s.y,si),F.map.depthTexture.name=H.name+".shadowMapDepth",F.map.depthTexture.format=Ii,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=De,F.map.depthTexture.magFilter=De}else H.isPointLight?(F.map=new jo(s.x),F.map.depthTexture=new So(s.x,yi)):(F.map=new Tn(s.x,s.y),F.map.depthTexture=new Ki(s.x,s.y,yi)),F.map.depthTexture.name=H.name+".shadowMap",F.map.depthTexture.format=Ii,this.type===Go?(F.map.depthTexture.compareFunction=G?Cu:Eu,F.map.depthTexture.minFilter=sn,F.map.depthTexture.magFilter=sn):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=De,F.map.depthTexture.magFilter=De);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);let q=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();H.isPointLight!==!0&&F.updateMatrices(H,g);let et=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:g.layers;for(let lt=0;lt<q;lt++){let Tt=F.getCamera(lt);if(H.isPointLight){let Z=F.camera,dt=F.matrix,At=H.distance||Z.far;At!==Z.far&&(Z.far=At,Z.updateProjectionMatrix()),Jo.setFromMatrixPosition(H.matrixWorld),Z.position.copy(Jo),ku.copy(Z.position),ku.add(jy[lt]),Z.up.copy(Qy[lt]),Z.lookAt(ku),Z.updateMatrixWorld(),dt.makeTranslation(-Jo.x,-Jo.y,-Jo.z),gm.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),F._frustum.setFromProjectionMatrix(gm,Z.coordinateSystem,Z.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)i.setRenderTarget(F.map,lt),i.clear();else{lt===0&&(i.setRenderTarget(F.map),i.clear());let Z=F.getViewport(lt);o.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),I.viewport(o)}n=F.getFrustum(lt),w(f,g,Tt,H,et,this.type)}F.isPointLightShadow!==!0&&this.type===Dr&&S(F,g),F.needsUpdate=!1}_=this.type,x.needsUpdate=!1,i.setRenderTarget(M,b,A)};function S(v,f){let g=t.update(y);d.defines.VSM_SAMPLES!==v.blurSamples&&(d.defines.VSM_SAMPLES=v.blurSamples,p.defines.VSM_SAMPLES=v.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),v.mapPass===null?v.mapPass=new Tn(s.x,s.y,{format:Fi,type:bi}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),d.uniforms.shadow_pass.value=v.map.depthTexture,d.uniforms.resolution.value.set(v.map.width,v.map.height),d.uniforms.radius.value=v.radius,i.setRenderTarget(v.mapPass),i.clear(),i.renderBufferDirect(f,null,g,d,y,null),p.uniforms.shadow_pass.value=v.mapPass.texture,p.uniforms.resolution.value.set(v.map.width,v.map.height),p.uniforms.radius.value=v.radius,i.setRenderTarget(v.map),i.clear(),i.renderBufferDirect(f,null,g,p,y,null)}function R(v,f,g,M){let b=null,A=g.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(A!==void 0)b=A;else if(b=g.isPointLight===!0?l:a,i.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let I=b.uuid,P=f.uuid,U=c[I];U===void 0&&(U={},c[I]=U);let D=U[P];D===void 0&&(D=b.clone(),U[P]=D,f.addEventListener("dispose",C)),b=D}if(b.visible=f.visible,b.wireframe=f.wireframe,M===Dr?b.side=f.shadowSide!==null?f.shadowSide:f.side:b.side=f.shadowSide!==null?f.shadowSide:u[f.side],b.alphaMap=f.alphaMap,b.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,b.map=f.map,b.clipShadows=f.clipShadows,b.clippingPlanes=f.clippingPlanes,b.clipIntersection=f.clipIntersection,b.displacementMap=f.displacementMap,b.displacementScale=f.displacementScale,b.displacementBias=f.displacementBias,b.wireframeLinewidth=f.wireframeLinewidth,b.linewidth=f.linewidth,g.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let I=i.properties.get(b);I.light=g}return b}function w(v,f,g,M,b,A){if(v.visible===!1)return;if(v.layers.test(b)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&A===Dr)&&(!v.frustumCulled||v.intersectsFrustum(n))){v.modelViewMatrix.multiplyMatrices(g.matrixWorldInverse,v.matrixWorld);let U=t.update(v),D=v.material;if(Array.isArray(D)){let H=U.groups;for(let F=0,V=H.length;F<V;F++){let G=H[F],q=D[G.materialIndex];if(q&&q.visible){let et=R(v,q,M,A);v.onBeforeShadow(i,v,f,g,U,et,G),i.renderBufferDirect(g,null,U,et,v,G),v.onAfterShadow(i,v,f,g,U,et,G)}}}else if(D.visible){let H=R(v,D,M,A);v.onBeforeShadow(i,v,f,g,U,H,null),i.renderBufferDirect(g,null,U,H,v,null),v.onAfterShadow(i,v,f,g,U,H,null)}}let P=v.children;for(let U=0,D=P.length;U<D;U++)w(P[U],f,g,M,b,A)}function C(v){v.target.removeEventListener("dispose",C);for(let g in c){let M=c[g],b=v.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}function eb(i,t){function e(){let O=!1,J=new Fe,it=null,ot=new Fe(0,0,0,0);return{setMask:function(vt){it!==vt&&!O&&(i.colorMask(vt,vt,vt,vt),it=vt)},setLocked:function(vt){O=vt},setClear:function(vt,bt,Xt,st,ee){ee===!0&&(vt*=st,bt*=st,Xt*=st),J.set(vt,bt,Xt,st),ot.equals(J)===!1&&(i.clearColor(vt,bt,Xt,st),ot.copy(J))},reset:function(){O=!1,it=null,ot.set(-1,0,0,0)}}}function n(){let O=!1,J=!1,it=null,ot=null,vt=null;return{setReversed:function(bt){if(J!==bt){let Xt=t.get("EXT_clip_control");bt?Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT):Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT),J=bt;let st=vt;vt=null,this.setClear(st)}},getReversed:function(){return J},setTest:function(bt){bt?_t(i.DEPTH_TEST):kt(i.DEPTH_TEST)},setMask:function(bt){it!==bt&&!O&&(i.depthMask(bt),it=bt)},setFunc:function(bt){if(J&&(bt=Gp[bt]),ot!==bt){switch(bt){case rl:i.depthFunc(i.NEVER);break;case ol:i.depthFunc(i.ALWAYS);break;case al:i.depthFunc(i.LESS);break;case vr:i.depthFunc(i.LEQUAL);break;case ll:i.depthFunc(i.EQUAL);break;case cl:i.depthFunc(i.GEQUAL);break;case hl:i.depthFunc(i.GREATER);break;case ul:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ot=bt}},setLocked:function(bt){O=bt},setClear:function(bt){vt!==bt&&(vt=bt,J&&(bt=1-bt),i.clearDepth(bt))},reset:function(){O=!1,it=null,ot=null,vt=null,J=!1}}}function s(){let O=!1,J=null,it=null,ot=null,vt=null,bt=null,Xt=null,st=null,ee=null;return{setTest:function(Ut){O||(Ut?_t(i.STENCIL_TEST):kt(i.STENCIL_TEST))},setMask:function(Ut){J!==Ut&&!O&&(i.stencilMask(Ut),J=Ut)},setFunc:function(Ut,Mt,ie){(it!==Ut||ot!==Mt||vt!==ie)&&(i.stencilFunc(Ut,Mt,ie),it=Ut,ot=Mt,vt=ie)},setOp:function(Ut,Mt,ie){(bt!==Ut||Xt!==Mt||st!==ie)&&(i.stencilOp(Ut,Mt,ie),bt=Ut,Xt=Mt,st=ie)},setLocked:function(Ut){O=Ut},setClear:function(Ut){ee!==Ut&&(i.clearStencil(Ut),ee=Ut)},reset:function(){O=!1,J=null,it=null,ot=null,vt=null,bt=null,Xt=null,st=null,ee=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},u={},d={},p=new WeakMap,m=[],y=null,x=!1,_=null,S=null,R=null,w=null,C=null,v=null,f=null,g=new ge(0,0,0),M=0,b=!1,A=null,I=null,P=null,U=null,D=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,V=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(G)[1]),F=V>=1):G.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),F=V>=2);let q=null,et={},lt=i.getParameter(i.SCISSOR_BOX),Tt=i.getParameter(i.VIEWPORT),Z=new Fe().fromArray(lt),dt=new Fe().fromArray(Tt);function At(O,J,it,ot){let vt=new Uint8Array(4),bt=i.createTexture();i.bindTexture(O,bt),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xt=0;Xt<it;Xt++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(J,0,i.RGBA,1,1,ot,0,i.RGBA,i.UNSIGNED_BYTE,vt):i.texImage2D(J+Xt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,vt);return bt}let Ft={};Ft[i.TEXTURE_2D]=At(i.TEXTURE_2D,i.TEXTURE_2D,1),Ft[i.TEXTURE_CUBE_MAP]=At(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ft[i.TEXTURE_2D_ARRAY]=At(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ft[i.TEXTURE_3D]=At(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),_t(i.DEPTH_TEST),o.setFunc(vr),xt(!1),Qt(iu),_t(i.CULL_FACE),at(qs);function _t(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function kt(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function Ae(O,J){return O===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===J&&d[i.READ_FRAMEBUFFER]===J?!1:(i.bindFramebuffer(i.FRAMEBUFFER,J),d[i.DRAW_FRAMEBUFFER]=J,d[i.READ_FRAMEBUFFER]=J,!0):d[O]===J?!1:(i.bindFramebuffer(O,J),d[O]=J,!0)}function Vt(O){return O===i.FRAMEBUFFER&&(O=i.DRAW_FRAMEBUFFER),d[O]||null}function re(O,J){let it=m,ot=!1;if(O){it=p.get(J),it===void 0&&(it=[],p.set(J,it));let vt=O.textures;if(it.length!==vt.length||it[0]!==i.COLOR_ATTACHMENT0){for(let bt=0,Xt=vt.length;bt<Xt;bt++)it[bt]=i.COLOR_ATTACHMENT0+bt;it.length=vt.length,ot=!0}}else it[0]!==i.BACK&&(it[0]=i.BACK,ot=!0);ot&&i.drawBuffers(it)}function pe(O){return y!==O?(i.useProgram(O),y=O,!0):!1}let tt={[Ys]:i.FUNC_ADD,[cp]:i.FUNC_SUBTRACT,[hp]:i.FUNC_REVERSE_SUBTRACT};tt[up]=i.MIN,tt[fp]=i.MAX;let ut={[dp]:i.ZERO,[pp]:i.ONE,[mp]:i.SRC_COLOR,[au]:i.SRC_ALPHA,[bp]:i.SRC_ALPHA_SATURATE,[vp]:i.DST_COLOR,[xp]:i.DST_ALPHA,[gp]:i.ONE_MINUS_SRC_COLOR,[lu]:i.ONE_MINUS_SRC_ALPHA,[yp]:i.ONE_MINUS_DST_COLOR,[_p]:i.ONE_MINUS_DST_ALPHA,[Mp]:i.CONSTANT_COLOR,[Sp]:i.ONE_MINUS_CONSTANT_COLOR,[wp]:i.CONSTANT_ALPHA,[Tp]:i.ONE_MINUS_CONSTANT_ALPHA};function at(O,J,it,ot,vt,bt,Xt,st,ee,Ut){if(O===qs){x===!0&&(kt(i.BLEND),x=!1);return}if(x===!1&&(_t(i.BLEND),x=!0),O!==lp){if(O!==_||Ut!==b){if((S!==Ys||C!==Ys)&&(i.blendEquation(i.FUNC_ADD),S=Ys,C=Ys),Ut)switch(O){case Nr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case su:i.blendFunc(i.ONE,i.ONE);break;case ru:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ou:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Wt("WebGLState: Invalid blending: ",O);break}else switch(O){case Nr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case su:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ru:Wt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ou:Wt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Wt("WebGLState: Invalid blending: ",O);break}R=null,w=null,v=null,f=null,g.set(0,0,0),M=0,_=O,b=Ut}return}vt=vt||J,bt=bt||it,Xt=Xt||ot,(J!==S||vt!==C)&&(i.blendEquationSeparate(tt[J],tt[vt]),S=J,C=vt),(it!==R||ot!==w||bt!==v||Xt!==f)&&(i.blendFuncSeparate(ut[it],ut[ot],ut[bt],ut[Xt]),R=it,w=ot,v=bt,f=Xt),(st.equals(g)===!1||ee!==M)&&(i.blendColor(st.r,st.g,st.b,ee),g.copy(st),M=ee),_=O,b=!1}function Rt(O,J){O.side===Bn?kt(i.CULL_FACE):_t(i.CULL_FACE);let it=O.side===pn;J&&(it=!it),xt(it),O.blending===Nr&&O.transparent===!1?at(qs):at(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let ot=O.stencilWrite;a.setTest(ot),ot&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),ae(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?_t(i.SAMPLE_ALPHA_TO_COVERAGE):kt(i.SAMPLE_ALPHA_TO_COVERAGE)}function xt(O){A!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),A=O)}function Qt(O){O!==rp?(_t(i.CULL_FACE),O!==I&&(O===iu?i.cullFace(i.BACK):O===op?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):kt(i.CULL_FACE),I=O}function Ot(O){O!==P&&(F&&i.lineWidth(O),P=O)}function ae(O,J,it){O?(_t(i.POLYGON_OFFSET_FILL),(U!==J||D!==it)&&(U=J,D=it,o.getReversed()&&(J=-J,it=-it),i.polygonOffset(J,it))):kt(i.POLYGON_OFFSET_FILL)}function ue(O){O?_t(i.SCISSOR_TEST):kt(i.SCISSOR_TEST)}function xe(O){O===void 0&&(O=i.TEXTURE0+H-1),q!==O&&(i.activeTexture(O),q=O)}function z(O,J,it){it===void 0&&(q===null?it=i.TEXTURE0+H-1:it=q);let ot=et[it];ot===void 0&&(ot={type:void 0,texture:void 0},et[it]=ot),(ot.type!==O||ot.texture!==J)&&(q!==it&&(i.activeTexture(it),q=it),i.bindTexture(O,J||Ft[O]),ot.type=O,ot.texture=J)}function tn(){let O=et[q];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function le(){try{i.compressedTexImage2D(...arguments)}catch(O){Wt("WebGLState:",O)}}function Ee(){try{i.compressedTexImage3D(...arguments)}catch(O){Wt("WebGLState:",O)}}function ct(){try{i.texSubImage2D(...arguments)}catch(O){Wt("WebGLState:",O)}}function He(){try{i.texSubImage3D(...arguments)}catch(O){Wt("WebGLState:",O)}}function Ht(){try{i.compressedTexSubImage2D(...arguments)}catch(O){Wt("WebGLState:",O)}}function $t(){try{i.compressedTexSubImage3D(...arguments)}catch(O){Wt("WebGLState:",O)}}function L(){try{i.texStorage2D(...arguments)}catch(O){Wt("WebGLState:",O)}}function T(){try{i.texStorage3D(...arguments)}catch(O){Wt("WebGLState:",O)}}function W(){try{i.texImage2D(...arguments)}catch(O){Wt("WebGLState:",O)}}function nt(){try{i.texImage3D(...arguments)}catch(O){Wt("WebGLState:",O)}}function Q(O){return u[O]!==void 0?u[O]:i.getParameter(O)}function ht(O,J){u[O]!==J&&(i.pixelStorei(O,J),u[O]=J)}function pt(O){Z.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),Z.copy(O))}function K(O){dt.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),dt.copy(O))}function j(O,J){let it=c.get(J);it===void 0&&(it=new WeakMap,c.set(J,it));let ot=it.get(O);ot===void 0&&(ot=i.getUniformBlockIndex(J,O.name),i.uniformBlockBinding(J,ot,ot),it.set(O,ot))}function ft(O,J,it){let vt=c.get(J).get(O);l[vt]!==it&&(i.bindBufferBase(i.UNIFORM_BUFFER,vt,it),l[vt]=it)}function Pt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},q=null,et={},d={},l={},p=new WeakMap,m=[],y=null,x=!1,_=null,S=null,R=null,w=null,C=null,v=null,f=null,g=new ge(0,0,0),M=0,b=!1,A=null,I=null,P=null,U=null,D=null,Z.set(0,0,i.canvas.width,i.canvas.height),dt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:_t,disable:kt,bindFramebuffer:Ae,getBoundFramebuffer:Vt,drawBuffers:re,useProgram:pe,setBlending:at,setMaterial:Rt,setFlipSided:xt,setCullFace:Qt,setLineWidth:Ot,setPolygonOffset:ae,setScissorTest:ue,activeTexture:xe,bindTexture:z,unbindTexture:tn,compressedTexImage2D:le,compressedTexImage3D:Ee,texImage2D:W,texImage3D:nt,pixelStorei:ht,getParameter:Q,updateUBOMapping:j,uniformBlockBinding:ft,texStorage2D:L,texStorage3D:T,texSubImage2D:ct,texSubImage3D:He,compressedTexSubImage2D:Ht,compressedTexSubImage3D:$t,scissor:pt,viewport:K,reset:Pt}}function nb(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new rt,h=new WeakMap,u=new Set,d,p=new WeakMap,m=new Set,y=new FinalizationRegistry(L=>m.delete(L)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(L,T){return x?new OffscreenCanvas(L,T):go("canvas")}function S(L,T,W){let nt=1,Q=$t(L);if((Q.width>W||Q.height>W)&&(nt=W/Math.max(Q.width,Q.height)),nt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let ht=Math.floor(nt*Q.width),pt=Math.floor(nt*Q.height);d===void 0&&(d=_(ht,pt));let K=T?_(ht,pt):d;return K.width=ht,K.height=pt,K.getContext("2d").drawImage(L,0,0,ht,pt),qt("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ht+"x"+pt+")."),K}else return"data"in L&&qt("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),L;return L}function R(L){return L.type===si&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function w(L){i.generateMipmap(L)}function C(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(L,T,W,nt,Q,ht=!1){if(L!==null){if(i[L]!==void 0)return i[L];qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let pt;nt&&(pt=t.get("EXT_texture_norm16"),pt||qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=T;if(T===i.RED&&(W===i.FLOAT&&(K=i.R32F),W===i.HALF_FLOAT&&(K=i.R16F),W===i.UNSIGNED_BYTE&&(K=i.R8),W===i.UNSIGNED_SHORT&&pt&&(K=pt.R16_EXT),W===i.SHORT&&pt&&(K=pt.R16_SNORM_EXT)),T===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(K=i.R8UI),W===i.UNSIGNED_SHORT&&(K=i.R16UI),W===i.UNSIGNED_INT&&(K=i.R32UI),W===i.BYTE&&(K=i.R8I),W===i.SHORT&&(K=i.R16I),W===i.INT&&(K=i.R32I)),T===i.RG&&(W===i.FLOAT&&(K=i.RG32F),W===i.HALF_FLOAT&&(K=i.RG16F),W===i.UNSIGNED_BYTE&&(K=i.RG8),W===i.UNSIGNED_SHORT&&pt&&(K=pt.RG16_EXT),W===i.SHORT&&pt&&(K=pt.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(K=i.RG8UI),W===i.UNSIGNED_SHORT&&(K=i.RG16UI),W===i.UNSIGNED_INT&&(K=i.RG32UI),W===i.BYTE&&(K=i.RG8I),W===i.SHORT&&(K=i.RG16I),W===i.INT&&(K=i.RG32I)),T===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(K=i.RGB8UI),W===i.UNSIGNED_SHORT&&(K=i.RGB16UI),W===i.UNSIGNED_INT&&(K=i.RGB32UI),W===i.BYTE&&(K=i.RGB8I),W===i.SHORT&&(K=i.RGB16I),W===i.INT&&(K=i.RGB32I)),T===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),W===i.UNSIGNED_INT&&(K=i.RGBA32UI),W===i.BYTE&&(K=i.RGBA8I),W===i.SHORT&&(K=i.RGBA16I),W===i.INT&&(K=i.RGBA32I)),T===i.RGB&&(W===i.UNSIGNED_SHORT&&pt&&(K=pt.RGB16_EXT),W===i.SHORT&&pt&&(K=pt.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),T===i.RGBA){let j=ht?po:de.getTransfer(Q);W===i.FLOAT&&(K=i.RGBA32F),W===i.HALF_FLOAT&&(K=i.RGBA16F),W===i.UNSIGNED_BYTE&&(K=j===be?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&pt&&(K=pt.RGBA16_EXT),W===i.SHORT&&pt&&(K=pt.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function f(L,T){let W;return L?T===null||T===yi||T===$s?W=i.DEPTH24_STENCIL8:T===si?W=i.DEPTH32F_STENCIL8:T===Ur&&(W=i.DEPTH24_STENCIL8,qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===yi||T===$s?W=i.DEPTH_COMPONENT24:T===si?W=i.DEPTH_COMPONENT32F:T===Ur&&(W=i.DEPTH_COMPONENT16),W}function g(L,T){return R(L)===!0||L.isFramebufferTexture&&L.minFilter!==De&&L.minFilter!==sn?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function M(L){let T=new WeakRef(L);n.get(L).__ref=T,m.add(T),y.register(L,T,T)}function b(L){let T=n.get(L).__ref;T!==void 0&&(m.delete(T),y.unregister(T))}function A(L){P(L.target)}function I(L){U(L.target)}function P(L){L.removeEventListener("dispose",A),b(L),H(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&u.delete(L)}function U(L){L.removeEventListener("dispose",I),b(L),V(L)}function D(){for(let L of m){let T=L.deref();T!==void 0&&(T.isRenderTarget===!0?U(T):P(T))}m.clear(),u.clear()}function H(L){let T=n.get(L);if(T.__webglInit===void 0)return;let W=L.source,nt=p.get(W);if(nt){let Q=nt[T.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&F(L),Object.keys(nt).length===0&&p.delete(W)}n.remove(L)}function F(L){let T=n.get(L);i.deleteTexture(T.__webglTexture);let W=L.source,nt=p.get(W);delete nt[T.__cacheKey],o.memory.textures--}function V(L){let T=n.get(L);T.__depthDisposeCallback&&T.__depthDisposeCallback();let W=L.depthTexture;if(W&&W.renderTarget===L&&P(W),L.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(T.__webglFramebuffer[Q]))for(let ht=0;ht<T.__webglFramebuffer[Q].length;ht++)i.deleteFramebuffer(T.__webglFramebuffer[Q][ht]);else i.deleteFramebuffer(T.__webglFramebuffer[Q]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[Q])}else{if(Array.isArray(T.__webglFramebuffer))for(let Q=0;Q<T.__webglFramebuffer.length;Q++)i.deleteFramebuffer(T.__webglFramebuffer[Q]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let Q=0;Q<T.__webglColorRenderbuffer.length;Q++)T.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[Q]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let nt=L.textures;for(let Q=0,ht=nt.length;Q<ht;Q++){let pt=n.get(nt[Q]);pt.__webglTexture&&(i.deleteTexture(pt.__webglTexture),o.memory.textures--),n.remove(nt[Q])}n.remove(L)}let G=0;function q(){G=0}function et(){return G}function lt(L){G=L}function Tt(){let L=G;return L>=s.maxTextures&&qt("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,L}function Z(L){let T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.mipmapsAutoUpdate),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function dt(L,T){let W=n.get(L);if(L.isVideoTexture&&He(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&W.__version!==L.version){let nt=L.image;if(nt===null)qt("WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)qt("WebGLRenderer: Texture marked for update but image is incomplete");else{at(W,L,T);return}}else L.isExternalTexture&&(W.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+T)}function At(L,T){let W=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&W.__version!==L.version){at(W,L,T);return}else L.isExternalTexture&&(W.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+T)}function Ft(L,T){let W=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&W.__version!==L.version){at(W,L,T);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+T)}function _t(L,T){let W=n.get(L);if(L.version>0&&W.__version!==L.version){Rt(W,L,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+T)}let kt={[fl]:i.REPEAT,[Ri]:i.CLAMP_TO_EDGE,[dl]:i.MIRRORED_REPEAT},Ae={[De]:i.NEAREST,[Vl]:i.NEAREST_MIPMAP_NEAREST,[_u]:i.NEAREST_MIPMAP_LINEAR,[sn]:i.LINEAR,[Cp]:i.LINEAR_MIPMAP_NEAREST,[Qi]:i.LINEAR_MIPMAP_LINEAR},Vt={[Lp]:i.NEVER,[Ru]:i.ALWAYS,[Dp]:i.LESS,[Eu]:i.LEQUAL,[Np]:i.EQUAL,[Cu]:i.GEQUAL,[Up]:i.GREATER,[Fp]:i.NOTEQUAL};function re(L,T){let W=T.magFilter,nt=T.minFilter;if(T.type===si&&T.format!==Ii&&T.format!==Ui&&t.has("OES_texture_float_linear")===!1&&((W!==De||nt!==De&&nt!==Vl)&&Pi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=De,nt=nt!==De&&nt!==sn&&T.mipmaps.length>0?Vl:De),i.texParameteri(L,i.TEXTURE_WRAP_S,kt[T.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,kt[T.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,kt[T.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,Ae[W]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,Ae[nt]),T.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,Vt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===De||T.minFilter!==_u&&T.minFilter!==Qi||T.type===si&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function pe(L,T){let W=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",A),M(T));let nt=T.source,Q=p.get(nt);Q===void 0&&(Q={},p.set(nt,Q));let ht=Z(T);if(ht!==L.__cacheKey){Q[ht]===void 0&&(Q[ht]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),Q[ht].usedTimes++;let pt=Q[L.__cacheKey];pt!==void 0&&(Q[L.__cacheKey].usedTimes--,pt.usedTimes===0&&F(T)),L.__cacheKey=ht,L.__webglTexture=Q[ht].texture}return W}function tt(L,T,W){return Math.floor(Math.floor(L/W)/T)}function ut(L,T,W,nt){let ht=L.updateRanges;if(ht.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,W,nt,T.data);else{ht.sort((Pt,O)=>Pt.start-O.start);let pt=0;for(let Pt=1;Pt<ht.length;Pt++){let O=ht[pt],J=ht[Pt],it=O.start+O.count,ot=tt(J.start,T.width,4),vt=tt(O.start,T.width,4);J.start<=it+1&&ot===vt&&tt(J.start+J.count-1,T.width,4)===ot?O.count=Math.max(O.count,J.start+J.count-O.start):(++pt,ht[pt]=J)}ht.length=pt+1;let K=e.getParameter(i.UNPACK_ROW_LENGTH),j=e.getParameter(i.UNPACK_SKIP_PIXELS),ft=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let Pt=0,O=ht.length;Pt<O;Pt++){let J=ht[Pt],it=Math.floor(J.start/4),ot=Math.ceil(J.count/4),vt=it%T.width,bt=Math.floor(it/T.width),Xt=ot,st=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,vt),e.pixelStorei(i.UNPACK_SKIP_ROWS,bt),e.texSubImage2D(i.TEXTURE_2D,0,vt,bt,Xt,st,W,nt,T.data)}L.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,K),e.pixelStorei(i.UNPACK_SKIP_PIXELS,j),e.pixelStorei(i.UNPACK_SKIP_ROWS,ft)}}function at(L,T,W){let nt=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(nt=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(nt=i.TEXTURE_3D);let Q=pe(L,T),ht=T.source;e.bindTexture(nt,L.__webglTexture,i.TEXTURE0+W);let pt=n.get(ht);if(ht.version!==pt.__version||Q===!0){if(e.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let st=de.getPrimaries(de.workingColorSpace),ee=T.colorSpace===ts?null:de.getPrimaries(T.colorSpace),Ut=T.colorSpace===ts||st===ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let j=S(T.image,!1,s.maxTextureSize);j=Ht(T,j);let ft=r.convert(T.format,T.colorSpace),Pt=r.convert(T.type),O=v(T.internalFormat,ft,Pt,T.normalized,T.colorSpace,T.isVideoTexture);re(nt,T);let J,it=T.mipmaps,ot=T.isVideoTexture!==!0,vt=pt.__version===void 0||Q===!0,bt=ht.dataReady,Xt=g(T,j);if(T.isDepthTexture)O=f(T.format===Ui,T.type),vt&&(ot?e.texStorage2D(i.TEXTURE_2D,1,O,j.width,j.height):e.texImage2D(i.TEXTURE_2D,0,O,j.width,j.height,0,ft,Pt,null));else if(T.isDataTexture)if(it.length>0){ot&&vt&&e.texStorage2D(i.TEXTURE_2D,Xt,O,it[0].width,it[0].height);for(let st=0,ee=it.length;st<ee;st++)J=it[st],ot?bt&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,J.width,J.height,ft,Pt,J.data):e.texImage2D(i.TEXTURE_2D,st,O,J.width,J.height,0,ft,Pt,J.data);T.generateMipmaps=!1}else ot?(vt&&e.texStorage2D(i.TEXTURE_2D,Xt,O,j.width,j.height),bt&&ut(T,j,ft,Pt)):e.texImage2D(i.TEXTURE_2D,0,O,j.width,j.height,0,ft,Pt,j.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ot&&vt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Xt,O,it[0].width,it[0].height,j.depth);for(let st=0,ee=it.length;st<ee;st++)if(J=it[st],T.format!==Mi)if(ft!==null)if(ot){if(bt)if(T.layerUpdates.size>0){let Ut=Ou(J.width,J.height,T.format,T.type);for(let Mt of T.layerUpdates){let ie=J.data.subarray(Mt*Ut/J.data.BYTES_PER_ELEMENT,(Mt+1)*Ut/J.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,Mt,J.width,J.height,1,ft,ie)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,J.width,J.height,j.depth,ft,J.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,st,O,J.width,J.height,j.depth,0,J.data,0,0);else qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ot?bt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,J.width,J.height,j.depth,ft,Pt,J.data):e.texImage3D(i.TEXTURE_2D_ARRAY,st,O,J.width,J.height,j.depth,0,ft,Pt,J.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ot&&vt&&e.texStorage2D(i.TEXTURE_2D,Xt,O,it[0].width,it[0].height);for(let st=0,ee=it.length;st<ee;st++)J=it[st],T.format!==Mi?ft!==null?ot?bt&&e.compressedTexSubImage2D(i.TEXTURE_2D,st,0,0,J.width,J.height,ft,J.data):e.compressedTexImage2D(i.TEXTURE_2D,st,O,J.width,J.height,0,J.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?bt&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,J.width,J.height,ft,Pt,J.data):e.texImage2D(i.TEXTURE_2D,st,O,J.width,J.height,0,ft,Pt,J.data)}else if(T.isDataArrayTexture)if(ot){if(vt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Xt,O,j.width,j.height,j.depth),bt)if(T.layerUpdates.size>0){let st=Ou(j.width,j.height,T.format,T.type);for(let ee of T.layerUpdates){let Ut=j.data.subarray(ee*st/j.data.BYTES_PER_ELEMENT,(ee+1)*st/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ee,j.width,j.height,1,ft,Pt,Ut)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,ft,Pt,j.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,O,j.width,j.height,j.depth,0,ft,Pt,j.data);else if(T.isData3DTexture)ot?(vt&&e.texStorage3D(i.TEXTURE_3D,Xt,O,j.width,j.height,j.depth),bt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,ft,Pt,j.data)):e.texImage3D(i.TEXTURE_3D,0,O,j.width,j.height,j.depth,0,ft,Pt,j.data);else if(T.isFramebufferTexture){if(vt)if(ot)e.texStorage2D(i.TEXTURE_2D,Xt,O,j.width,j.height);else{let st=j.width,ee=j.height;for(let Ut=0;Ut<Xt;Ut++)e.texImage2D(i.TEXTURE_2D,Ut,O,st,ee,0,ft,Pt,null),st>>=1,ee>>=1}}else if(T.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let st=i.canvas;if(st.getAttribute("content")!=="drawable"&&st.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==st){st.appendChild(j),u.add(T),st.onpaint=ie=>{let en=ie.changedElements;for(let di of u)en.includes(di.image)&&(di.needsUpdate=!0)},st.requestPaint();return}let ee;try{ee=st.getElementImageDefaultSize(j)}catch(ie){if(ie.name!=="InvalidStateError")throw ie;st.requestPaint();return}let Ut=Math.ceil(ee.width),Mt=Math.ceil(ee.height);if(Ut===0||Mt===0)return;(vt||L.__width!==Ut||L.__height!==Mt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ut,Mt,0,i.RGBA,i.UNSIGNED_BYTE,null),L.__width=Ut,L.__height=Mt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,j,{width:Ut,height:Mt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(it.length>0){if(ot&&vt){let st=$t(it[0]);e.texStorage2D(i.TEXTURE_2D,Xt,O,st.width,st.height)}for(let st=0,ee=it.length;st<ee;st++)J=it[st],ot?bt&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,ft,Pt,J):e.texImage2D(i.TEXTURE_2D,st,O,ft,Pt,J);T.generateMipmaps=!1}else if(ot){if(vt){let st=$t(j);e.texStorage2D(i.TEXTURE_2D,Xt,O,st.width,st.height)}bt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ft,Pt,j)}else e.texImage2D(i.TEXTURE_2D,0,O,ft,Pt,j);R(T)&&T.mipmapsAutoUpdate===!0&&w(nt),pt.__version=ht.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function Rt(L,T,W){if(T.image.length!==6)return;let nt=pe(L,T),Q=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+W);let ht=n.get(Q);if(Q.version!==ht.__version||nt===!0){e.activeTexture(i.TEXTURE0+W);let pt=de.getPrimaries(de.workingColorSpace),K=T.colorSpace===ts?null:de.getPrimaries(T.colorSpace),j=T.colorSpace===ts||pt===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let ft=T.isCompressedTexture||T.image[0].isCompressedTexture,Pt=T.image[0]&&T.image[0].isDataTexture,O=[];for(let Mt=0;Mt<6;Mt++)!ft&&!Pt?O[Mt]=S(T.image[Mt],!0,s.maxCubemapSize):O[Mt]=Pt?T.image[Mt].image:T.image[Mt],O[Mt]=Ht(T,O[Mt]);let J=O[0],it=r.convert(T.format,T.colorSpace),ot=r.convert(T.type),vt=v(T.internalFormat,it,ot,T.normalized,T.colorSpace),bt=T.isVideoTexture!==!0,Xt=ht.__version===void 0||nt===!0,st=Q.dataReady,ee=g(T,J);re(i.TEXTURE_CUBE_MAP,T);let Ut;if(T.isDepthTexture){if(vt=f(T.format===Ui,T.type),Xt)if(bt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,vt,J.width,J.height);else for(let Mt=0;Mt<6;Mt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,vt,J.width,J.height,0,it,ot,null)}else if(ft){bt&&Xt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ee,vt,J.width,J.height);for(let Mt=0;Mt<6;Mt++){Ut=O[Mt].mipmaps;for(let ie=0;ie<Ut.length;ie++){let en=Ut[ie];T.format!==Mi?it!==null?bt?st&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ie,0,0,en.width,en.height,it,en.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ie,vt,en.width,en.height,0,en.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):bt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ie,0,0,en.width,en.height,it,ot,en.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ie,vt,en.width,en.height,0,it,ot,en.data)}}}else{if(Ut=T.mipmaps,bt&&Xt){Ut.length>0&&ee++;let Mt=$t(O[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ee,vt,Mt.width,Mt.height)}for(let Mt=0;Mt<6;Mt++)if(Pt){bt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,O[Mt].width,O[Mt].height,it,ot,O[Mt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,vt,O[Mt].width,O[Mt].height,0,it,ot,O[Mt].data);for(let ie=0;ie<Ut.length;ie++){let di=Ut[ie].image[Mt].image;bt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ie+1,0,0,di.width,di.height,it,ot,di.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ie+1,vt,di.width,di.height,0,it,ot,di.data)}}else{bt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,it,ot,O[Mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,vt,it,ot,O[Mt]);for(let ie=0;ie<Ut.length;ie++){let en=Ut[ie];bt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ie+1,0,0,it,ot,en.image[Mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ie+1,vt,it,ot,en.image[Mt])}}}R(T)&&T.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),ht.__version=Q.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function xt(L,T,W,nt,Q,ht){let pt=r.convert(W.format,W.colorSpace),K=r.convert(W.type),j=v(W.internalFormat,pt,K,W.normalized,W.colorSpace),ft=n.get(T),Pt=n.get(W);if(Pt.__renderTarget=T,!ft.__hasExternalTextures){let O=Math.max(1,T.width>>ht),J=Math.max(1,T.height>>ht);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,ht,j,O,J,T.depth,0,pt,K,null):e.texImage2D(Q,ht,j,O,J,0,pt,K,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),ct(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,nt,Q,Pt.__webglTexture,0,Ee(T)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,nt,Q,Pt.__webglTexture,ht),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Qt(L,T,W){if(i.bindRenderbuffer(i.RENDERBUFFER,L),T.depthBuffer){let nt=T.depthTexture,Q=nt&&nt.isDepthTexture?nt.type:null,ht=f(T.stencilBuffer,Q),pt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ct(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ee(T),ht,T.width,T.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ee(T),ht,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ht,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,L)}else{let nt=T.textures;for(let Q=0;Q<nt.length;Q++){let ht=nt[Q],pt=r.convert(ht.format,ht.colorSpace),K=r.convert(ht.type),j=v(ht.internalFormat,pt,K,ht.normalized,ht.colorSpace);ct(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ee(T),j,T.width,T.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ee(T),j,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,j,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ot(L,T,W){let nt=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(T.depthTexture);Q.__renderTarget=T;let ht=nt?T.depthTexture.image[0]:T.depthTexture.image;(!Q.__webglTexture||ht.width!==T.width||ht.height!==T.height)&&(ht.width=T.width,ht.height=T.height,T.depthTexture.needsUpdate=!0),nt?_t(T.depthTexture,0):dt(T.depthTexture,0);let pt=Q.__webglTexture,K=Ee(T),j=nt?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,ft=T.depthTexture.format===Ui?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===Ii)ct(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ft,j,pt,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,ft,j,pt,0);else if(T.depthTexture.format===Ui)ct(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ft,j,pt,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,ft,j,pt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ae(L){let T=n.get(L),W=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){let nt=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),nt){let Q=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,nt.removeEventListener("dispose",Q)};nt.addEventListener("dispose",Q),T.__depthDisposeCallback=Q}T.__boundDepthTexture=nt}if(L.depthTexture&&!T.__autoAllocateDepthBuffer)if(W)for(let nt=0;nt<6;nt++)Ot(T.__webglFramebuffer[nt],L,nt);else L.texture.mipmaps.length>0?Ot(T.__webglFramebuffer[0],L,0):Ot(T.__webglFramebuffer,L,0);else if(W){T.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[nt]),T.__webglDepthbuffer[nt]===void 0)T.__webglDepthbuffer[nt]=i.createRenderbuffer(),Qt(T.__webglDepthbuffer[nt],L,!1);else{let Q=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=T.__webglDepthbuffer[nt];i.bindRenderbuffer(i.RENDERBUFFER,ht),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ht)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Qt(T.__webglDepthbuffer,L,!1);else{let Q=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ht),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ht)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ue(L,T,W){let nt=n.get(L);T!==void 0&&xt(nt.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&ae(L)}function xe(L){let T=L.texture,W=n.get(L),nt=n.get(T);L.addEventListener("dispose",I),M(L);let Q=L.textures,ht=L.isWebGLCubeRenderTarget===!0,pt=Q.length>1;if(pt||(nt.__webglTexture===void 0&&(nt.__webglTexture=i.createTexture()),nt.__version=T.version,o.memory.textures++),ht){W.__webglFramebuffer=[];for(let K=0;K<6;K++)if(T.mipmaps.length>0){W.__webglFramebuffer[K]=[];for(let j=0;j<T.mipmaps.length;j++)W.__webglFramebuffer[K][j]=i.createFramebuffer()}else W.__webglFramebuffer[K]=i.createFramebuffer()}else{if(T.mipmaps.length>0){W.__webglFramebuffer=[];for(let K=0;K<T.mipmaps.length;K++)W.__webglFramebuffer[K]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(pt)for(let K=0,j=Q.length;K<j;K++){let ft=n.get(Q[K]);ft.__webglTexture===void 0&&(ft.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&ct(L)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let K=0;K<Q.length;K++){let j=Q[K];W.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[K]);let ft=r.convert(j.format,j.colorSpace),Pt=r.convert(j.type),O=v(j.internalFormat,ft,Pt,j.normalized,j.colorSpace,L.isXRRenderTarget===!0),J=Ee(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,J,O,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,W.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),Qt(W.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ht){e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture),re(i.TEXTURE_CUBE_MAP,T);for(let K=0;K<6;K++)if(T.mipmaps.length>0)for(let j=0;j<T.mipmaps.length;j++)xt(W.__webglFramebuffer[K][j],L,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,j);else xt(W.__webglFramebuffer[K],L,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);R(T)?w(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(pt){for(let K=0,j=Q.length;K<j;K++){let ft=Q[K],Pt=n.get(ft),O=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(O=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(O,Pt.__webglTexture),re(O,ft),xt(W.__webglFramebuffer,L,ft,i.COLOR_ATTACHMENT0+K,O,0),R(ft)&&w(O)}e.unbindTexture()}else{let K=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(K=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(K,nt.__webglTexture),re(K,T),T.mipmaps.length>0)for(let j=0;j<T.mipmaps.length;j++)xt(W.__webglFramebuffer[j],L,T,i.COLOR_ATTACHMENT0,K,j);else xt(W.__webglFramebuffer,L,T,i.COLOR_ATTACHMENT0,K,0);R(T)?w(K):T.mipmaps.length>0&&i.texParameteri(K,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&ae(L)}function z(L){let T=L.textures;for(let W=0,nt=T.length;W<nt;W++){let Q=T[W];if(R(Q)&&Q.mipmapsAutoUpdate===!0){let ht=C(L),pt=n.get(Q).__webglTexture;e.bindTexture(ht,pt),w(ht),e.unbindTexture()}}}let tn=[];function le(L){if(L.samples>0){if(ct(L)===!1){let T=L.textures,W=L.width,nt=L.height,Q=i.COLOR_BUFFER_BIT,ht=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=n.get(L),K=T.length>1;if(K)for(let ft=0;ft<T.length;ft++)e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,pt.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglFramebuffer);for(let ft=0;ft<T.length;ft++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,pt.__webglColorRenderbuffer[ft]);let Pt=n.get(T[ft]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Pt,0)}i.blitFramebuffer(0,0,W,nt,0,0,W,nt,Q,i.NEAREST),l===!0&&(tn.length=0,tn.push(i.COLOR_ATTACHMENT0+ft),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&tn.push(ht),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,tn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let ft=0;ft<T.length;ft++){e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,pt.__webglColorRenderbuffer[ft]);let Pt=n.get(T[ft]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,Pt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let T=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Ee(L){return Math.min(s.maxSamples,L.samples)}function ct(L){let T=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function He(L){let T=o.render.frame;h.get(L)!==T&&(h.set(L,T),L.update())}function Ht(L,T){let W=L.colorSpace,nt=L.format,Q=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||W!==Hs&&W!==ts&&(de.getTransfer(W)===be?(nt!==Mi||Q!==Zn)&&qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Wt("WebGLTextures: Unsupported texture color space:",W)),T}function $t(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=Tt,this.resetTextureUnits=q,this.getTextureUnits=et,this.setTextureUnits=lt,this.setTexture2D=dt,this.setTexture2DArray=At,this.setTexture3D=Ft,this.setTextureCube=_t,this.rebindTextures=ue,this.setupRenderTarget=xe,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=le,this.setupDepthRenderbuffer=ae,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=ct,this.dispose=D}function ib(i,t){function e(n,s=ts){let r,o=de.getTransfer(s);if(n===Zn)return i.UNSIGNED_BYTE;if(n===Wl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Xl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===bu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Mu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===vu)return i.BYTE;if(n===yu)return i.SHORT;if(n===Ur)return i.UNSIGNED_SHORT;if(n===Hl)return i.INT;if(n===yi)return i.UNSIGNED_INT;if(n===si)return i.FLOAT;if(n===bi)return i.HALF_FLOAT;if(n===Su)return i.ALPHA;if(n===wu)return i.RGB;if(n===Mi)return i.RGBA;if(n===Ii)return i.DEPTH_COMPONENT;if(n===Ui)return i.DEPTH_STENCIL;if(n===Tu)return i.RED;if(n===ql)return i.RED_INTEGER;if(n===Fi)return i.RG;if(n===Yl)return i.RG_INTEGER;if(n===$l)return i.RGBA_INTEGER;if(n===Wo||n===Xo||n===qo||n===Yo)if(o===be)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Wo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Wo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Xo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===qo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Yo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Zl||n===Jl||n===Kl||n===jl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Zl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Jl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Kl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===jl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ql||n===tc||n===ec||n===nc||n===ic||n===$o||n===sc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ql||n===tc)return o===be?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ec)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===nc)return r.COMPRESSED_R11_EAC;if(n===ic)return r.COMPRESSED_SIGNED_R11_EAC;if(n===$o)return r.COMPRESSED_RG11_EAC;if(n===sc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===rc||n===oc||n===ac||n===lc||n===cc||n===hc||n===uc||n===fc||n===dc||n===pc||n===mc||n===gc||n===xc||n===_c)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===rc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===oc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ac)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===lc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===cc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===hc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===uc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===fc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===dc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===pc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===mc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===gc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===xc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===_c)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===vc||n===yc||n===bc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===vc)return o===be?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===yc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===bc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Mc||n===Sc||n===Zo||n===wc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Mc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Sc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Zo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===wc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===$s?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var sb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,rb=`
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

}`,Yu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new wo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new On({vertexShader:sb,fragmentShader:rb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Xe(new Fo(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},$u=class extends Li{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,m=null,y=typeof XRWebGLBinding<"u",x=new Yu,_={},S=e.getContextAttributes(),R=null,w=null,C=[],v=[],f=new rt,g=null,M=null,b=new Sn;b.viewport=new Fe;let A=new Sn;A.viewport=new Fe;let I=[b,A],P=new Gl,U=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let dt=C[Z];return dt===void 0&&(dt=new Mr,C[Z]=dt),dt.getTargetRaySpace()},this.getControllerGrip=function(Z){let dt=C[Z];return dt===void 0&&(dt=new Mr,C[Z]=dt),dt.getGripSpace()},this.getHand=function(Z){let dt=C[Z];return dt===void 0&&(dt=new Mr,C[Z]=dt),dt.getHandSpace()};function H(Z){let dt=v.indexOf(Z.inputSource);if(dt===-1)return;let At=C[dt];At!==void 0&&(At.update(Z.inputSource,Z.frame,c||o),At.dispatchEvent({type:Z.type,data:Z.inputSource}))}function F(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",V);for(let Z=0;Z<C.length;Z++){let dt=v[Z];dt!==null&&(v[Z]=null,C[Z].disconnect(dt))}U=null,D=null,x.reset();for(let Z in _)delete _[Z];if(t.setRenderTarget(R),p=null,d=null,u=null,s=null,w=null,Tt.stop(),n.isPresenting=!1,t.setPixelRatio(g),t.setSize(f.width,f.height,!1),M!==null){let Z=M.camera;Z.fov=M.fov,Z.zoom=M.zoom,Z.updateProjectionMatrix(),M=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(R=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",F),s.addEventListener("inputsourceschange",V),S.xrCompatible!==!0&&await e.makeXRCompatible(),g=t.getPixelRatio(),t.getSize(f),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let At=null,Ft=null,_t=null;S.depth&&(_t=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,At=S.stencil?Ui:Ii,Ft=S.stencil?$s:yi);let kt={colorFormat:e.RGBA8,depthFormat:_t,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(kt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),w=new Tn(d.textureWidth,d.textureHeight,{format:Mi,type:Zn,depthTexture:new Ki(d.textureWidth,d.textureHeight,Ft,void 0,void 0,void 0,void 0,void 0,void 0,At),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let At={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,At),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),w=new Tn(p.framebufferWidth,p.framebufferHeight,{format:Mi,type:Zn,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Tt.setContext(s),Tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function V(Z){for(let dt=0;dt<Z.removed.length;dt++){let At=Z.removed[dt],Ft=v.indexOf(At);Ft>=0&&(v[Ft]=null,C[Ft].disconnect(At))}for(let dt=0;dt<Z.added.length;dt++){let At=Z.added[dt],Ft=v.indexOf(At);if(Ft===-1){for(let kt=0;kt<C.length;kt++)if(kt>=v.length){v.push(At),Ft=kt;break}else if(v[kt]===null){v[kt]=At,Ft=kt;break}if(Ft===-1)break}let _t=C[Ft];_t&&_t.connect(At)}}function G(Z,dt){dt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(dt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let dt=Z.near,At=Z.far;x.texture!==null&&(x.depthNear>0&&(dt=x.depthNear),x.depthFar>0&&(At=x.depthFar)),P.near=A.near=b.near=dt,P.far=A.far=b.far=At,(U!==P.near||D!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),U=P.near,D=P.far),P.layers.mask=Z.layers.mask|6,b.layers.mask=P.layers.mask&-5,A.layers.mask=P.layers.mask&-3;let Ft=Z.parent,_t=P.cameras;G(P,Ft);for(let kt=0;kt<_t.length;kt++)G(_t[kt],Ft);P.projectionMatrix.copy(b.projectionMatrix),P.projectionMatrixInverse.copy(b.projectionMatrixInverse),M===null&&Z.isPerspectiveCamera&&(M={camera:Z,fov:Z.fov,zoom:Z.zoom}),q(Z,P,Ft)};function q(Z,dt,At){At===null?Z.matrix.copy(dt.matrixWorld):(Z.matrix.copy(At.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(dt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(dt.projectionMatrix),Z.projectionMatrixInverse.copy(dt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=ml*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Z)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(P)},this.getCameraTexture=function(Z){return _[Z]};let et=null;function lt(Z,dt){if(h=dt.getViewerPose(c||o),m=dt,h!==null){let At=h.views;p!==null&&(t.setRenderTargetFramebuffer(w,p.framebuffer),t.setRenderTarget(w));let Ft=!1;At.length!==P.cameras.length&&(P.cameras.length=0,Ft=!0);for(let Vt=0;Vt<At.length;Vt++){let re=At[Vt],pe=null;if(p!==null)pe=p.getViewport(re);else{let ut=u.getViewSubImage(d,re);pe=ut.viewport,Vt===0&&(t.setRenderTargetTextures(w,ut.colorTexture,ut.depthStencilTexture),t.setRenderTarget(w))}let tt=I[Vt];tt===void 0&&(tt=new Sn,tt.layers.enable(Vt),tt.viewport=new Fe,I[Vt]=tt),tt.matrix.fromArray(re.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(re.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(pe.x,pe.y,pe.width,pe.height),Vt===0&&(P.matrix.copy(tt.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Ft===!0&&P.cameras.push(tt)}let _t=s.enabledFeatures;if(_t&&_t.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=n.getBinding();let Vt=u.getDepthInformation(At[0]);Vt&&Vt.isValid&&Vt.texture&&x.init(Vt,s.renderState)}if(_t&&_t.includes("camera-access")&&y){t.state.unbindTexture(),u=n.getBinding();for(let Vt=0;Vt<At.length;Vt++){let re=At[Vt].camera;if(re){let pe=_[re];pe||(pe=new wo,_[re]=pe);let tt=u.getCameraImage(re);pe.sourceTexture=tt}}}}for(let At=0;At<C.length;At++){let Ft=v[At],_t=C[At];Ft!==null&&_t!==void 0&&_t.update(Ft,dt,c||o)}et&&et(Z,dt),dt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:dt}),m=null}let Tt=new xm;Tt.setAnimationLoop(lt),this.setAnimationLoop=function(Z){et=Z},this.dispose=function(){}}},ob=new Gt,Em=new Jt;Em.set(-1,0,0,0,1,0,0,0,1);function ab(i,t){function e(x,_){x.matrixAutoUpdate===!0&&x.updateMatrix(),_.value.copy(x.matrix)}function n(x,_){_.color.getRGB(x.fogColor.value,Nu(i)),_.isFog?(x.fogNear.value=_.near,x.fogFar.value=_.far):_.isFogExp2&&(x.fogDensity.value=_.density)}function s(x,_,S,R,w){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(x,_):_.isMeshLambertMaterial?(r(x,_),_.envMap&&(x.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(x,_),u(x,_)):_.isMeshPhongMaterial?(r(x,_),h(x,_),_.envMap&&(x.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(x,_),d(x,_),_.isMeshPhysicalMaterial&&p(x,_,w)):_.isMeshMatcapMaterial?(r(x,_),m(x,_)):_.isMeshDepthMaterial?r(x,_):_.isMeshDistanceMaterial?(r(x,_),y(x,_)):_.isMeshNormalMaterial?r(x,_):_.isLineBasicMaterial?(o(x,_),_.isLineDashedMaterial&&a(x,_)):_.isPointsMaterial?l(x,_,S,R):_.isSpriteMaterial?c(x,_):_.isShadowMaterial?(x.color.value.copy(_.color),x.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(x,_){x.opacity.value=_.opacity,_.color&&x.diffuse.value.copy(_.color),_.emissive&&x.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(x.map.value=_.map,e(_.map,x.mapTransform)),_.alphaMap&&(x.alphaMap.value=_.alphaMap,e(_.alphaMap,x.alphaMapTransform)),_.bumpMap&&(x.bumpMap.value=_.bumpMap,e(_.bumpMap,x.bumpMapTransform),x.bumpScale.value=_.bumpScale,_.side===pn&&(x.bumpScale.value*=-1)),_.normalMap&&(x.normalMap.value=_.normalMap,e(_.normalMap,x.normalMapTransform),x.normalScale.value.copy(_.normalScale),_.side===pn&&x.normalScale.value.negate()),_.displacementMap&&(x.displacementMap.value=_.displacementMap,e(_.displacementMap,x.displacementMapTransform),x.displacementScale.value=_.displacementScale,x.displacementBias.value=_.displacementBias),_.emissiveMap&&(x.emissiveMap.value=_.emissiveMap,e(_.emissiveMap,x.emissiveMapTransform)),_.specularMap&&(x.specularMap.value=_.specularMap,e(_.specularMap,x.specularMapTransform)),_.alphaTest>0&&(x.alphaTest.value=_.alphaTest);let S=t.get(_),R=S.envMap,w=S.envMapRotation;R&&(x.envMap.value=R,x.envMapRotation.value.setFromMatrix4(ob.makeRotationFromEuler(w)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(Em),x.reflectivity.value=_.reflectivity,x.ior.value=_.ior,x.refractionRatio.value=_.refractionRatio),_.lightMap&&(x.lightMap.value=_.lightMap,x.lightMapIntensity.value=_.lightMapIntensity,e(_.lightMap,x.lightMapTransform)),_.aoMap&&(x.aoMap.value=_.aoMap,x.aoMapIntensity.value=_.aoMapIntensity,e(_.aoMap,x.aoMapTransform))}function o(x,_){x.diffuse.value.copy(_.color),x.opacity.value=_.opacity,_.map&&(x.map.value=_.map,e(_.map,x.mapTransform))}function a(x,_){x.dashSize.value=_.dashSize,x.totalSize.value=_.dashSize+_.gapSize,x.scale.value=_.scale}function l(x,_,S,R){x.diffuse.value.copy(_.color),x.opacity.value=_.opacity,x.size.value=_.size*S,x.scale.value=R*.5,_.map&&(x.map.value=_.map,e(_.map,x.uvTransform)),_.alphaMap&&(x.alphaMap.value=_.alphaMap,e(_.alphaMap,x.alphaMapTransform)),_.alphaTest>0&&(x.alphaTest.value=_.alphaTest)}function c(x,_){x.diffuse.value.copy(_.color),x.opacity.value=_.opacity,x.rotation.value=_.rotation,_.map&&(x.map.value=_.map,e(_.map,x.mapTransform)),_.alphaMap&&(x.alphaMap.value=_.alphaMap,e(_.alphaMap,x.alphaMapTransform)),_.alphaTest>0&&(x.alphaTest.value=_.alphaTest)}function h(x,_){x.specular.value.copy(_.specular),x.shininess.value=Math.max(_.shininess,1e-4)}function u(x,_){_.gradientMap&&(x.gradientMap.value=_.gradientMap)}function d(x,_){x.metalness.value=_.metalness,_.metalnessMap&&(x.metalnessMap.value=_.metalnessMap,e(_.metalnessMap,x.metalnessMapTransform)),x.roughness.value=_.roughness,_.roughnessMap&&(x.roughnessMap.value=_.roughnessMap,e(_.roughnessMap,x.roughnessMapTransform)),_.envMap&&(x.envMapIntensity.value=_.envMapIntensity)}function p(x,_,S){x.ior.value=_.ior,_.diffuseRoughness>0&&(x.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=_.diffuseRoughnessMap,e(_.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),_.sheen>0&&(x.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),x.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(x.sheenColorMap.value=_.sheenColorMap,e(_.sheenColorMap,x.sheenColorMapTransform)),_.sheenRoughnessMap&&(x.sheenRoughnessMap.value=_.sheenRoughnessMap,e(_.sheenRoughnessMap,x.sheenRoughnessMapTransform))),_.clearcoat>0&&(x.clearcoat.value=_.clearcoat,x.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(x.clearcoatMap.value=_.clearcoatMap,e(_.clearcoatMap,x.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,e(_.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(x.clearcoatNormalMap.value=_.clearcoatNormalMap,e(_.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===pn&&x.clearcoatNormalScale.value.negate())),_.dispersion>0&&(x.dispersion.value=_.dispersion),_.retroreflectivity>0&&(x.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(x.iridescence.value=_.iridescence,x.iridescenceIOR.value=_.iridescenceIOR,x.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(x.iridescenceMap.value=_.iridescenceMap,e(_.iridescenceMap,x.iridescenceMapTransform)),_.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=_.iridescenceThicknessMap,e(_.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),_.transmission>0&&(x.transmission.value=_.transmission,x.transmissionSamplerMap.value=S.texture,x.transmissionSamplerSize.value.set(S.width,S.height),_.transmissionMap&&(x.transmissionMap.value=_.transmissionMap,e(_.transmissionMap,x.transmissionMapTransform)),x.thickness.value=_.thickness,_.thicknessMap&&(x.thicknessMap.value=_.thicknessMap,e(_.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=_.attenuationDistance,x.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(x.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(x.anisotropyMap.value=_.anisotropyMap,e(_.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=_.specularIntensity,x.specularColor.value.copy(_.specularColor),_.specularColorMap&&(x.specularColorMap.value=_.specularColorMap,e(_.specularColorMap,x.specularColorMapTransform)),_.specularIntensityMap&&(x.specularIntensityMap.value=_.specularIntensityMap,e(_.specularIntensityMap,x.specularIntensityMapTransform))}function m(x,_){_.matcap&&(x.matcap.value=_.matcap)}function y(x,_){let S=t.get(_).light;x.referencePosition.value.setFromMatrixPosition(S.matrixWorld),x.nearDistance.value=S.shadow.camera.near,x.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function lb(i,t,e,n){let s={},r={};function o(S,R){let w=R.program;n.uniformBlockBinding(S,w,s[S.id])}function a(S,R){let w=s[S.id];w===void 0&&(m(S),w=l(S),s[S.id]=w,S.addEventListener("dispose",x));let C=R.program;n.updateUBOMapping(S,C);let v=t.render.frame;r[S.id]!==v&&(c(S),r[S.id]=v)}function l(S){let R=i.createBuffer(),w=S.__size,C=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,R),i.bufferData(i.UNIFORM_BUFFER,w,C),i.bindBuffer(i.UNIFORM_BUFFER,null),R}function c(S){let R=s[S.id],w=S.uniforms,C=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let v=0,f=w.length;v<f;v++){let g=w[v];if(Array.isArray(g))for(let M=0,b=g.length;M<b;M++)h(g[M],v,M,C);else h(g,v,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(S,R,w,C){if(d(S,R,w,C)===!0){let v=S.__offset,f=S.value;if(Array.isArray(f)){let g=0;for(let M=0;M<f.length;M++){let b=f[M],A=y(b,!0);u(b,S.__data,g),g+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else u(f,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,v,S.__data)}}function u(S,R,w){typeof S=="number"||typeof S=="boolean"?R[w]=S:S.isMatrix3?(R[w]=S.elements[0],R[w+1]=S.elements[1],R[w+2]=S.elements[2],R[w+3]=0,R[w+4]=S.elements[3],R[w+5]=S.elements[4],R[w+6]=S.elements[5],R[w+7]=0,R[w+8]=S.elements[6],R[w+9]=S.elements[7],R[w+10]=S.elements[8],R[w+11]=0):ArrayBuffer.isView(S)?R.set(S.subarray(0,R.length-w),w):S.toArray(R,w)}function d(S,R,w,C){let v=S.value,f=R+"_"+w;if(Array.isArray(v)){C[f]===void 0&&(C[f]=[]);let g=C[f],M=!1;for(let b=0;b<v.length;b++)p(v[b],g,b)===!0&&(M=!0);return M}return p(v,C,f)}function p(S,R,w){if(R[w]===void 0)return typeof S=="number"||typeof S=="boolean"?R[w]=S:ArrayBuffer.isView(S)?R[w]=S.slice():R[w]=S.clone(),!0;{let C=R[w];if(typeof S=="number"||typeof S=="boolean"){if(C!==S)return R[w]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(C.equals(S)===!1)return C.copy(S),!0}}return!1}function m(S){let R=S.uniforms,w=0,C=16;for(let f=0,g=R.length;f<g;f++){let M=Array.isArray(R[f])?R[f]:[R[f]];for(let b=0,A=M.length;b<A;b++){let I=M[b],P=Array.isArray(I.value)?I.value:[I.value],U=Array.isArray(R[f])||Array.isArray(I.value),D=w;for(let F=0,V=P.length;F<V;F++){let G=P[F],q=y(G,U),et=w%C,lt=et%q.boundary,Tt=et+lt;w+=lt,Tt!==0&&C-Tt<q.storage&&(w+=C-Tt),F===0&&(D=w),w+=q.storage}let H=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new H((w-D)/Float32Array.BYTES_PER_ELEMENT),I.__offset=D}}let v=w%C;return v>0&&(w+=C-v),S.__size=w,S.__cache={},this}function y(S,R){let w={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(w.boundary=4,w.storage=4):S.isVector2?(w.boundary=8,w.storage=8):S.isVector3||S.isColor?(w.boundary=16,w.storage=12):S.isVector4?(w.boundary=16,w.storage=16):S.isMatrix3?(w.boundary=16,w.storage=48):S.isMatrix4?(w.boundary=16,w.storage=64):S.isTexture?qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(w.boundary=16,w.storage=S.byteLength):qt("WebGLRenderer: Unsupported uniform value type.",S),R===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function x(S){let R=S.target;R.removeEventListener("dispose",x),i.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function _(){for(let S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:o,update:a,dispose:_}}var cb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Oi=null;function hb(){return Oi===null&&(Oi=new Ar(cb,16,16,Fi,bi),Oi.name="DFG_LUT",Oi.minFilter=sn,Oi.magFilter=sn,Oi.wrapS=Ri,Oi.wrapT=Ri,Oi.generateMipmaps=!1,Oi.needsUpdate=!0),Oi}var Ic=class{constructor(t={}){let{canvas:e=Bp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:p=Zn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let y=p,x=new Set([$l,Yl,ql]),_=new Set([Zn,yi,Ur,$s,Wl,Xl]),S=new Uint32Array(4),R=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,v=null,f=[],g=[],M=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,A=!1,I=null,P=null,U=null,D=null;this._outputColorSpace=Xn;let H=0,F=0,V=null,G=-1,q=null,et=new Fe,lt=new Fe,Tt=null,Z=new ge(0),dt=0,At=e.width,Ft=e.height,_t=1,kt=null,Ae=null,Vt=new Fe(0,0,At,Ft),re=new Fe(0,0,At,Ft),pe=!1,tt=new Ji,ut=new yl,at=!1,Rt=!1,xt=new Gt,Qt=new B,Ot=new Fe,ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ue=!1;function xe(){return V===null?_t:1}let z=n;function tn(E,k){return e.getContext(E,k)}let le,Ee,ct,He,Ht,$t,L,T,W,nt,Q,ht,pt,K,j,ft,Pt,O,J,it,ot,vt,bt;try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ee,!1),e.addEventListener("webglcontextrestored",Ut,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),z===null){let k="webgl2";if(z=tn(k,E),z===null)throw tn(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Xt()}catch(E){throw e.removeEventListener("webglcontextlost",ee,!1),e.removeEventListener("webglcontextrestored",Ut,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),Wt("WebGLRenderer: "+E.message),E}function Xt(){le=new b1(z),le.init(),ot=new ib(z,le),Ee=new h1(z,le,t,ot),ct=new eb(z,le),Ee.reversedDepthBuffer&&d&&ct.buffers.depth.setReversed(!0),P=z.createFramebuffer(),U=z.createFramebuffer(),D=z.createFramebuffer(),He=new w1(z),Ht=new Gy,$t=new nb(z,le,ct,Ht,Ee,ot,He),L=new y1(b),T=new Sx(z),vt=new l1(z,T),W=new M1(z,T,He,vt),nt=new A1(z,W,T,vt,He),O=new T1(z,Ee,$t),j=new u1(Ht),Q=new zy(b,L,le,Ee,vt,j),ht=new ab(b,Ht),pt=new Hy,K=new Zy(le),Pt=new a1(b,L,ct,nt,m,l),ft=new tb(b,nt,Ee),bt=new lb(z,He,Ee,ct),J=new c1(z,le,He),it=new S1(z,le,He),He.programs=Q.programs,b.capabilities=Ee,b.extensions=le,b.properties=Ht,b.renderLists=pt,b.shadowMap=ft,b.state=ct,b.info=He}y!==Zn&&(M=new C1(y,e.width,e.height,a,s,r));let st=new $u(b,z);this.xr=st,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let E=le.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=le.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return _t},this.setPixelRatio=function(E){E===void 0||E===_t||(_t=E,this.setSize(At,Ft,!1))},this.getSize=function(E){return E.set(At,Ft)},this.setSize=function(E,k,$=!0){if(st.isPresenting){qt("WebGLRenderer: Can't change size while VR device is presenting.");return}At=E,Ft=k,e.width=Math.floor(E*_t),e.height=Math.floor(k*_t),$===!0&&(e.style.width=E+"px",e.style.height=k+"px"),M!==null&&M.setSize(e.width,e.height),this.setViewport(0,0,E,k)},this.getDrawingBufferSize=function(E){return E.set(At*_t,Ft*_t).floor()},this.setDrawingBufferSize=function(E,k,$){At=E,Ft=k,_t=$,e.width=Math.floor(E*$),e.height=Math.floor(k*$),M!==null&&M.setSize(e.width,e.height),this.setViewport(0,0,E,k)},this.setEffects=function(E){if(y===Zn){Wt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let k=0;k<E.length;k++)if(E[k].isOutputPass===!0){qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}M.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(et)},this.getViewport=function(E){return E.copy(Vt)},this.setViewport=function(E,k,$,X){E.isVector4?Vt.set(E.x,E.y,E.z,E.w):Vt.set(E,k,$,X),ct.viewport(et.copy(Vt).multiplyScalar(xe()).round())},this.getScissor=function(E){return E.copy(re)},this.setScissor=function(E,k,$,X){E.isVector4?re.set(E.x,E.y,E.z,E.w):re.set(E,k,$,X),ct.scissor(lt.copy(re).multiplyScalar(xe()).round())},this.getScissorTest=function(){return pe},this.setScissorTest=function(E){ct.setScissorTest(pe=E)},this.setOpaqueSort=function(E){kt=E},this.setTransparentSort=function(E){Ae=E},this.getClearColor=function(E){return E.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor(...arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha(...arguments)},this.clear=function(E=!0,k=!0,$=!0){let X=0;if(E){let Y=!1;if(V!==null){let mt=V.texture.format;Y=x.has(mt)}if(Y){let mt=V.texture.type,It=_.has(mt),gt=Pt.getClearColor(),wt=Pt.getClearAlpha(),zt=gt.r,Yt=gt.g,fe=gt.b;It?(S[0]=zt,S[1]=Yt,S[2]=fe,S[3]=wt,z.clearBufferuiv(z.COLOR,0,S)):(R[0]=zt,R[1]=Yt,R[2]=fe,R[3]=wt,z.clearBufferiv(z.COLOR,0,R))}else X|=z.COLOR_BUFFER_BIT}k&&(X|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(X|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&z.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),I=E},this.dispose=function(){e.removeEventListener("webglcontextlost",ee,!1),e.removeEventListener("webglcontextrestored",Ut,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),M!==null&&M.dispose(),Pt.dispose(),pt.dispose(),K.dispose(),$t.dispose(),Ht.dispose(),L.dispose(),nt.dispose(),W.dispose(),vt.dispose(),bt.dispose(),Q.dispose(),st.dispose(),st.removeEventListener("sessionstart",vd),st.removeEventListener("sessionend",yd),Ds.stop()};function ee(E){E.preventDefault(),Iu("WebGLRenderer: Context Lost."),A=!0}function Ut(){Iu("WebGLRenderer: Context Restored."),A=!1;let E=He.autoReset,k=ft.enabled,$=ft.autoUpdate,X=ft.needsUpdate,Y=ft.type;Xt(),He.autoReset=E,ft.enabled=k,ft.autoUpdate=$,ft.needsUpdate=X,ft.type=Y}function Mt(E){Wt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ie(E){let k=E.target;k.removeEventListener("dispose",ie),en(k)}function en(E){di(E),Ht.remove(E)}function di(E){let k=Ht.get(E).programs;k!==void 0&&(k.forEach(function($){Q.releaseProgram($)}),(E.isShaderMaterial||E.isNodeMaterial)&&Q.releaseShaderCache(E))}this.renderBufferDirect=function(E,k,$,X,Y,mt){k===null&&(k=ae);let It=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,gt=ag(E,k,$,X,Y);ct.setMaterial(X,It);let wt=$.index,zt=1;if(X.wireframe===!0){if(wt=W.getWireframeAttribute($),wt===void 0)return;zt=2}let Yt=$.drawRange,fe=$.attributes.position,Nt=Yt.start*zt,ce=(Yt.start+Yt.count)*zt;mt!==null&&(Nt=Math.max(Nt,mt.start*zt),ce=Math.min(ce,(mt.start+mt.count)*zt)),wt!==null?(Nt=Math.max(Nt,0),ce=Math.min(ce,wt.count)):fe!=null&&(Nt=Math.max(Nt,0),ce=Math.min(ce,fe.count));let We=ce-Nt;if(We<0||We===1/0)return;vt.setup(Y,X,gt,$,wt);let Le,Ce=J;if(wt!==null&&(Le=T.get(wt),Ce=it,Ce.setIndex(Le)),Y.isMesh)X.wireframe===!0?(ct.setLineWidth(X.wireframeLinewidth*xe()),Ce.setMode(z.LINES)):Ce.setMode(z.TRIANGLES);else if(Y.isLine){let vn=X.linewidth;vn===void 0&&(vn=1),ct.setLineWidth(vn*xe()),Y.isLineSegments?Ce.setMode(z.LINES):Y.isLineLoop?Ce.setMode(z.LINE_LOOP):Ce.setMode(z.LINE_STRIP)}else Y.isPoints?Ce.setMode(z.POINTS):Y.isSprite&&Ce.setMode(z.TRIANGLES);if(Y.isBatchedMesh)if(le.get("WEBGL_multi_draw"))Ce.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let vn=Y._multiDrawStarts,Lt=Y._multiDrawCounts,In=Y._multiDrawCount,ve=wt?T.get(wt).bytesPerElement:1,Ns=Ht.get(X).currentProgram.getUniforms();for(let yn=0;yn<In;yn++)Ns.setValue(z,"_gl_DrawID",yn),Ce.render(vn[yn]/ve,Lt[yn])}else if(Y.isInstancedMesh)Ce.renderInstances(Nt,We,Y.count);else if($.isInstancedBufferGeometry){let vn=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Lt=Math.min($.instanceCount,vn);Ce.renderInstances(Nt,We,Lt)}else Ce.render(Nt,We)};function _d(E,k,$,X){I!==null&&E.isNodeMaterial&&I.setObject(X,E),at===!0&&j.setState(E,$,!1),E.transparent===!0&&E.side===Bn&&E.forceSinglePass===!1?(E.side=pn,E.needsUpdate=!0,so(E,k,X),E.side=ys,E.needsUpdate=!0,so(E,k,X),E.side=Bn):so(E,k,X)}this.compile=function(E,k,$=null){$===null&&($=E),I!==null&&I.renderStart(E,k,$),v=K.get($),v.init(k),g.push(v),$.traverseVisible(function(Y){Y.isLight&&Y.layers.test(k.layers)&&(v.pushLight(Y),Y.castShadow&&v.pushShadow(Y))}),E!==$&&E.traverseVisible(function(Y){Y.isLight&&Y.layers.test(k.layers)&&(v.pushLight(Y),Y.castShadow&&v.pushShadow(Y))}),v.setupLights(),I!==null&&I.updateLights(v.state.lightsArray),Rt=this.localClippingEnabled,at=j.init(this.clippingPlanes,Rt),at===!0&&j.setGlobalState(this.clippingPlanes,k),I!==null&&ft.render(v.state.shadowsArray,$,k);let X=new Set;return E.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let mt=Y.material;if(mt)if(Array.isArray(mt))for(let It=0;It<mt.length;It++){let gt=mt[It];_d(gt,$,k,Y),X.add(gt)}else _d(mt,$,k,Y),X.add(mt)}),v=g.pop(),I!==null&&I.renderEnd(),X},this.compileAsync=function(E,k,$=null){let X=this.compile(E,k,$);return new Promise(Y=>{function mt(){if(X.forEach(function(It){let wt=Ht.get(It).currentProgram;(wt===void 0||wt.isReady())&&X.delete(It)}),X.size===0){Y(E);return}setTimeout(mt,10)}le.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let vh=null;function rg(E){vh&&vh(E)}function vd(){Ds.stop()}function yd(){Ds.start()}let Ds=new xm;Ds.setAnimationLoop(rg),typeof self<"u"&&Ds.setContext(self),this.setAnimationLoop=function(E){vh=E,st.setAnimationLoop(E),E===null?Ds.stop():Ds.start()},st.addEventListener("sessionstart",vd),st.addEventListener("sessionend",yd),this.render=function(E,k){if(k!==void 0&&k.isCamera!==!0){Wt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;I!==null&&I.renderStart(E,k);let $=st.enabled===!0&&st.isPresenting===!0,X=M!==null&&(V===null||$)&&M.begin(b,V);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(k),k=st.getCamera()),E.isScene===!0&&E.onBeforeRender(b,E,k,V),v=K.get(E,g.length),v.init(k),v.state.textureUnits=$t.getTextureUnits(),g.push(v),xt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?ut.setFromArrayCamera(k):tt.setFromProjectionMatrix(xt,ei,k.reversedDepth),Rt=this.localClippingEnabled,at=j.init(this.clippingPlanes,Rt),C=pt.get(E,f.length),C.init(),f.push(C),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){let It=b.xr.getDepthSensingMesh();It!==null&&yh(It,k,-1/0,b.sortObjects)}yh(E,k,0,b.sortObjects),C.finish(),I!==null&&I.updateLights(v.state.lightsArray),b.sortObjects===!0&&C.sort(kt,Ae),ue=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,ue&&Pt.addToRenderList(C,E),this.info.autoReset===!0&&this.info.reset(),at===!0&&j.beginShadows();let Y=v.state.shadowsArray;if(ft.render(Y,E,k),at===!0&&j.endShadows(),(X&&M.hasRenderPass())===!1){let It=C.opaque,gt=C.transmissive;if(v.setupLights(),k.isArrayCamera){let wt=k.cameras;if(gt.length>0)for(let zt=0,Yt=wt.length;zt<Yt;zt++){let fe=wt[zt];Md(It,gt,E,fe)}ue&&Pt.render(E);for(let zt=0,Yt=wt.length;zt<Yt;zt++){let fe=wt[zt];bd(C,E,fe,fe.viewport)}}else gt.length>0&&Md(It,gt,E,k),ue&&Pt.render(E),bd(C,E,k)}V!==null&&F===0&&($t.updateMultisampleRenderTarget(V),$t.updateRenderTargetMipmap(V)),X&&M.end(b),E.isScene===!0&&E.onAfterRender(b,E,k),vt.resetDefaultState(),G=-1,q=null,g.pop(),g.length>0?(v=g[g.length-1],$t.setTextureUnits(v.state.textureUnits),at===!0&&j.setGlobalState(b.clippingPlanes,v.state.camera)):v=null,f.pop(),f.length>0?C=f[f.length-1]:C=null,I!==null&&I.renderEnd()};function yh(E,k,$,X){if(E.visible===!1)return;if(E.layers.test(k.layers)){if(E.isGroup)$=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(k);else if(E.isLight)v.pushLight(E),E.castShadow&&v.pushShadow(E);else if(E.isSprite){let It=k.isArrayCamera?ut:tt;if(!E.frustumCulled||E.intersectsFrustum(It)){X&&Ot.setFromMatrixPosition(E.matrixWorld).applyMatrix4(xt);let gt=nt.update(E),wt=E.material;wt.visible&&C.push(E,gt,wt,$,Ot.z,null,k)}}else if(E.isMesh||E.isLine||E.isPoints){let It=k.isArrayCamera?ut:tt;if(!E.frustumCulled||E.intersectsFrustum(It)){let gt=nt.update(E),wt=E.material;if(X&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ot.copy(E.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),Ot.copy(gt.boundingSphere.center)),Ot.applyMatrix4(E.matrixWorld).applyMatrix4(xt)),Array.isArray(wt)){let zt=gt.groups;for(let Yt=0,fe=zt.length;Yt<fe;Yt++){let Nt=zt[Yt],ce=wt[Nt.materialIndex];ce&&ce.visible&&C.push(E,gt,ce,$,Ot.z,Nt,k)}}else wt.visible&&C.push(E,gt,wt,$,Ot.z,null,k)}}}let mt=E.children;for(let It=0,gt=mt.length;It<gt;It++)yh(mt[It],k,$,X)}function bd(E,k,$,X){let{opaque:Y,transmissive:mt,transparent:It}=E;v.setupLightsView($),at===!0&&j.setGlobalState(b.clippingPlanes,$),X&&ct.viewport(et.copy(X)),Y.length>0&&Ea(Y,k,$),mt.length>0&&Ea(mt,k,$),It.length>0&&Ea(It,k,$),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function Md(E,k,$,X){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[X.id]===void 0){let Nt=le.has("EXT_color_buffer_half_float")||le.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[X.id]=new Tn(1,1,{generateMipmaps:!0,type:Nt?bi:Zn,minFilter:Qi,samples:Math.max(4,Ee.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:de.workingColorSpace})}let mt=v.state.transmissionRenderTarget[X.id],It=X.viewport||et;mt.setSize(It.z*b.transmissionResolutionScale,It.w*b.transmissionResolutionScale);let gt=b.getRenderTarget(),wt=b.getActiveCubeFace(),zt=b.getActiveMipmapLevel();b.setRenderTarget(mt),b.getClearColor(Z),dt=b.getClearAlpha(),dt<1&&b.setClearColor(16777215,.5),b.clear(),ue&&Pt.render($);let Yt=b.toneMapping;b.toneMapping=Ni;let fe=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),v.setupLightsView(X),at===!0&&j.setGlobalState(b.clippingPlanes,X),Ea(E,$,X),$t.updateMultisampleRenderTarget(mt),$t.updateRenderTargetMipmap(mt),le.has("WEBGL_multisampled_render_to_texture")===!1){let Nt=!1;for(let ce=0,We=k.length;ce<We;ce++){let Le=k[ce],{object:Ce,geometry:vn,material:Lt,group:In}=Le;if(Lt.side===Bn&&Ce.layers.test(X.layers)){let ve=Lt.side;Lt.side=pn,Lt.needsUpdate=!0,Sd(Ce,$,X,vn,Lt,In),Lt.side=ve,Lt.needsUpdate=!0,Nt=!0}}Nt===!0&&($t.updateMultisampleRenderTarget(mt),$t.updateRenderTargetMipmap(mt))}b.setRenderTarget(gt,wt,zt),b.setClearColor(Z,dt),fe!==void 0&&(X.viewport=fe),b.toneMapping=Yt}function Ea(E,k,$){let X=k.isScene===!0?k.overrideMaterial:null;for(let Y=0,mt=E.length;Y<mt;Y++){let It=E[Y],{object:gt,geometry:wt,group:zt}=It,Yt=It.material;Yt.allowOverride===!0&&X!==null&&(Yt=X),gt.layers.test($.layers)&&Sd(gt,k,$,wt,Yt,zt)}}function Sd(E,k,$,X,Y,mt){I!==null&&Y.isNodeMaterial&&I.setObject(E,Y),E.onBeforeRender(b,k,$,X,Y,mt),E.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),Y.onBeforeRender(b,k,$,X,E,mt),Y.transparent===!0&&Y.side===Bn&&Y.forceSinglePass===!1?(Y.side=pn,Y.needsUpdate=!0,b.renderBufferDirect($,k,X,Y,E,mt),Y.side=ys,Y.needsUpdate=!0,b.renderBufferDirect($,k,X,Y,E,mt),Y.side=Bn):b.renderBufferDirect($,k,X,Y,E,mt),E.onAfterRender(b,k,$,X,Y,mt)}function wd(E){let k=0;for(let $ of E)$.texture!==null&&k++;return k}function so(E,k,$){k.isScene!==!0&&(k=ae);let X=Ht.get(E),Y=v.state.lights,mt=v.state.shadowsArray,It=Y.state.version,gt=Q.getParameters(E,Y.state,mt,k,$,v.state.lightProbeGridArray),wt=Q.getProgramCacheKey(gt),zt=X.programs;X.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?k.environment:null,X.fog=k.fog;let Yt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;X.envMap=L.get(E.envMap||X.environment,Yt),X.envMapRotation=X.environment!==null&&E.envMap===null?k.environmentRotation:E.envMapRotation,zt===void 0&&(E.addEventListener("dispose",ie),zt=new Map,X.programs=zt,X.programVariants=new Map);let fe=zt.get(wt);if(fe!==void 0){if(X.currentProgram===fe&&X.lightsStateVersion===It)return Ad(E,gt),fe}else gt.uniforms=Q.getUniforms(E),I!==null&&E.isNodeMaterial&&I.build(E,$,gt),E.onBeforeCompile(gt,b),fe=Q.acquireProgram(gt,wt),zt.set(wt,fe),X.uniforms=gt.uniforms;let Nt=X.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Nt.clippingPlanes=j.uniform),Ad(E,gt),X.needsLights=cg(E),X.lightsStateVersion=It,X.needsLights&&(Nt.ambientLightColor.value=Y.state.ambient,Nt.sunLights.value=Y.state.sun,Nt.sunLightShadows.value=Y.state.sunShadow,Nt.directionalLights.value=Y.state.directional,Nt.directionalLightShadows.value=Y.state.directionalShadow,Nt.spotLights.value=Y.state.spot,Nt.spotLightShadows.value=Y.state.spotShadow,Nt.rectAreaLights.value=Y.state.rectArea,Nt.ltc_1.value=Y.state.rectAreaLTC1,Nt.ltc_2.value=Y.state.rectAreaLTC2,Nt.pointLights.value=Y.state.point,Nt.pointLightShadows.value=Y.state.pointShadow,Nt.hemisphereLights.value=Y.state.hemi,Nt.sunShadowMatrix.value=Y.state.sunShadowMatrix,Nt.sunShadowCascade.value=Y.state.sunShadowCascade,Nt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Nt.spotLightMatrix.value=Y.state.spotLightMatrix,Nt.spotLightMap.value=Y.state.spotLightMap,Nt.pointShadowMatrix.value=Y.state.pointShadowMatrix),X.numLightProbeGrids=wd(v.state.lightProbeGridArray),X.currentProgram=fe,X.uniformsList=null,fe}function og(E,k,$,X,Y){let mt=Ht.get(E),It=mt.currentProgram.id+","+X+","+Y,gt=mt.programVariants.get(It);return gt===void 0?(gt=so(E,k,$),mt.programVariants.set(It,gt)):(mt.currentProgram=gt,mt.uniformsList=null,mt.outputColorSpace=X,mt.toneMapping=Y),gt}function Td(E){if(E.uniformsList===null){let k=E.currentProgram.getUniforms();E.uniformsList=Or.seqWithValue(k.seq,E.uniforms)}return E.uniformsList}function Ad(E,k){let $=Ht.get(E);$.outputColorSpace=k.outputColorSpace,$.batching=k.batching,$.batchingColor=k.batchingColor,$.instancing=k.instancing,$.instancingColor=k.instancingColor,$.instancingMorph=k.instancingMorph,$.skinning=k.skinning,$.morphTargets=k.morphTargets,$.morphNormals=k.morphNormals,$.morphColors=k.morphColors,$.morphTargetsCount=k.morphTargetsCount,$.numClippingPlanes=k.numClippingPlanes,$.numIntersection=k.numClipIntersection,$.vertexAlphas=k.vertexAlphas,$.vertexTangents=k.vertexTangents,$.toneMapping=k.toneMapping}function ag(E,k,$,X,Y){k.isScene!==!0&&(k=ae),$t.resetTextureUnits();let mt=k.fog,It=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?k.environment:null,gt=V===null?b.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:de.workingColorSpace,wt=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,zt=L.get(X.envMap||It,wt),Yt=X.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,fe=!!$.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Nt=!!$.morphAttributes.position,ce=!!$.morphAttributes.normal,We=!!$.morphAttributes.color,Le=Ni;X.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Le=b.toneMapping);let Ce=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,vn=Ce!==void 0?Ce.length:0,Lt=Ht.get(X),In=v.state.lights;if(at===!0&&(Rt===!0||E!==q)){let Ne=E===q&&X.id===G;j.setState(X,E,Ne)}let ve=!1,Ns=!1;X.version===Lt.__version?Lt.needsLights&&Lt.lightsStateVersion!==In.state.version||Y.isBatchedMesh&&Lt.batching===!1||!Y.isBatchedMesh&&Lt.batching===!0||Y.isBatchedMesh&&Lt.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Lt.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Lt.instancing===!1||!Y.isInstancedMesh&&Lt.instancing===!0||Y.isSkinnedMesh&&Lt.skinning===!1||!Y.isSkinnedMesh&&Lt.skinning===!0||Y.isInstancedMesh&&Lt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Lt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Lt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Lt.instancingMorph===!1&&Y.morphTexture!==null||Lt.envMap!==zt||X.fog===!0&&Lt.fog!==mt||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==j.numPlanes||Lt.numIntersection!==j.numIntersection)||Lt.vertexAlphas!==Yt||Lt.vertexTangents!==fe||Lt.morphTargets!==Nt||Lt.morphNormals!==ce||Lt.morphColors!==We||Lt.morphTargetsCount!==vn||Lt.numLightProbeGrids!==wd(v.state.lightProbeGridArray)?ve=!0:(Lt.outputColorSpace!==gt||Lt.toneMapping!==Le)&&(Ns=!0):(ve=!0,Lt.__version=X.version);let yn=Lt.currentProgram;(ve===!0||Ns===!0)&&(yn=Ns===!0?og(X,k,Y,gt,Le):so(X,k,Y),I&&X.isNodeMaterial&&I.onUpdateProgram(X,yn,Lt));let Ca=!1,us=!1,Us=!1,me=yn.getUniforms(),cn=Lt.uniforms;if(ct.useProgram(yn.program)&&(Ca=!0,us=!0,Us=!0),X.id!==G&&(G=X.id,us=!0),Ca||q!==E){ct.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),me.setValue(z,"projectionMatrix",E.projectionMatrix),me.setValue(z,"viewMatrix",E.matrixWorldInverse);let rn=me.map.cameraPosition;rn!==void 0&&rn.setValue(z,Qt.setFromMatrixPosition(E.matrixWorld)),Ee.logarithmicDepthBuffer&&me.setValue(z,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&me.setValue(z,"isOrthographic",E.isOrthographicCamera===!0),q!==E&&(q=E,us=!0,Us=!0)}if(Lt.needsLights&&(In.state.sunShadowMap.length>0&&me.setValue(z,"sunShadowMap",In.state.sunShadowMap,$t),In.state.directionalShadowMap.length>0&&me.setValue(z,"directionalShadowMap",In.state.directionalShadowMap,$t),In.state.spotShadowMap.length>0&&me.setValue(z,"spotShadowMap",In.state.spotShadowMap,$t),In.state.pointShadowMap.length>0&&me.setValue(z,"pointShadowMap",In.state.pointShadowMap,$t)),Y.isSkinnedMesh){me.setOptional(z,Y,"bindMatrix"),me.setOptional(z,Y,"bindMatrixInverse");let Ne=Y.skeleton;Ne&&(Ne.boneTexture===null&&Ne.computeBoneTexture(),me.setValue(z,"boneTexture",Ne.boneTexture,$t))}Y.isBatchedMesh&&(me.setOptional(z,Y,"batchingTexture"),me.setValue(z,"batchingTexture",Y._matricesTexture,$t),me.setOptional(z,Y,"batchingIdTexture"),me.setValue(z,"batchingIdTexture",Y._indirectTexture,$t),me.setOptional(z,Y,"batchingColorTexture"),Y._colorsTexture!==null&&me.setValue(z,"batchingColorTexture",Y._colorsTexture,$t));let pi=$.morphAttributes;if((pi.position!==void 0||pi.normal!==void 0||pi.color!==void 0)&&O.update(Y,$,yn),(us||Lt.receiveShadow!==Y.receiveShadow)&&(Lt.receiveShadow=Y.receiveShadow,me.setValue(z,"receiveShadow",Y.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&k.environment!==null&&(cn.envMapIntensity.value=k.environmentIntensity),cn.dfgLUT!==void 0&&(cn.dfgLUT.value=hb()),us){if(me.setValue(z,"toneMappingExposure",b.toneMappingExposure),Lt.needsLights&&lg(cn,Us),mt&&X.fog===!0&&ht.refreshFogUniforms(cn,mt),ht.refreshMaterialUniforms(cn,X,_t,Ft,v.state.transmissionRenderTarget[E.id]),Lt.needsLights&&Lt.numLightProbeGrids>0){let Ne=w,rn=0;for(let Ai of v.state.lightProbeGridArray)Ai.texture!==null&&(Ne.textures[rn]=Ai.texture,Ne.min[rn]=Ai.boundingBox.min,Ne.max[rn]=Ai.boundingBox.max,Ne.resolution[rn]=Ai.resolution,Ne.intensity[rn]=Ai.intensity,rn++);for(let Ai in Ne)Ne[Ai].length=rn;cn.probesSH.value=Ne.textures,cn.probesMin.value=Ne.min,cn.probesMax.value=Ne.max,cn.probesResolution.value=Ne.resolution,cn.probesIntensity.value=Ne.intensity}Or.upload(z,Td(Lt),cn,$t)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Or.upload(z,Td(Lt),cn,$t),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&me.setValue(z,"center",Y.center),me.setValue(z,"modelViewMatrix",Y.modelViewMatrix),me.setValue(z,"normalMatrix",Y.normalMatrix),me.setValue(z,"modelMatrix",Y.matrixWorld),X.uniformsGroups!==void 0){let Ne=X.uniformsGroups;for(let rn=0,Ai=Ne.length;rn<Ai;rn++){let Cd=Ne[rn];bt.update(Cd,yn),bt.bind(Cd,yn)}}return yn}function lg(E,k){E.ambientLightColor.needsUpdate=k,E.sunLights.needsUpdate=k,E.sunLightShadows.needsUpdate=k,E.directionalLights.needsUpdate=k,E.directionalLightShadows.needsUpdate=k,E.pointLights.needsUpdate=k,E.pointLightShadows.needsUpdate=k,E.spotLights.needsUpdate=k,E.spotLightShadows.needsUpdate=k,E.rectAreaLights.needsUpdate=k,E.hemisphereLights.needsUpdate=k}function cg(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(E,k,$){let X=Ht.get(E);X.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Ht.get(E.texture).__webglTexture=k,Ht.get(E.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:$,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,k){let $=Ht.get(E);$.__webglFramebuffer=k,$.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(E,k=0,$=0){V=E,H=k,F=$;let X=null,Y=!1,mt=!1;if(E){let gt=Ht.get(E);if(gt.__useDefaultFramebuffer!==void 0){ct.bindFramebuffer(z.FRAMEBUFFER,gt.__webglFramebuffer),et.copy(E.viewport),lt.copy(E.scissor),Tt=E.scissorTest,ct.viewport(et),ct.scissor(lt),ct.setScissorTest(Tt),G=-1;return}else if(gt.__webglFramebuffer===void 0)$t.setupRenderTarget(E);else if(gt.__hasExternalTextures)$t.rebindTextures(E,Ht.get(E.texture).__webglTexture,Ht.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Yt=E.depthTexture;if(gt.__boundDepthTexture!==Yt){if(Yt!==null&&Ht.has(Yt)&&(E.width!==Yt.image.width||E.height!==Yt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$t.setupDepthRenderbuffer(E)}}let wt=E.texture;(wt.isData3DTexture||wt.isDataArrayTexture||wt.isCompressedArrayTexture)&&(mt=!0);let zt=Ht.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(zt[k])?X=zt[k][$]:X=zt[k],Y=!0):E.samples>0&&$t.useMultisampledRTT(E)===!1?X=Ht.get(E).__webglMultisampledFramebuffer:Array.isArray(zt)?X=zt[$]:X=zt,et.copy(E.viewport),lt.copy(E.scissor),Tt=E.scissorTest}else et.copy(Vt).multiplyScalar(_t).round(),lt.copy(re).multiplyScalar(_t).round(),Tt=pe;if($!==0&&(X=P),ct.bindFramebuffer(z.FRAMEBUFFER,X)&&ct.drawBuffers(E,X),ct.viewport(et),ct.scissor(lt),ct.setScissorTest(Tt),Y){let gt=Ht.get(E.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+k,gt.__webglTexture,$)}else if(mt){let gt=k;for(let wt=0;wt<E.textures.length;wt++){let zt=Ht.get(E.textures[wt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+wt,zt.__webglTexture,$,gt)}}else if(E!==null&&$!==0){let gt=Ht.get(E.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,gt.__webglTexture,$)}G=-1};function Ed(E){let k=Ht.get(E);return(k.__readFormat!==E.format||k.__readType!==E.type)&&(k.__readFormat=E.format,k.__readType=E.type,k.__formatReadable=Ee.textureFormatReadable(E.format),k.__typeReadable=Ee.textureTypeReadable(E.type)),k}this.readRenderTargetPixels=function(E,k,$,X,Y,mt,It,gt=0){if(!(E&&E.isWebGLRenderTarget)){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=Ht.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&It!==void 0&&(wt=wt[It]),Array.isArray(wt)&&(wt=wt[0]),wt){let zt=ct.getBoundFramebuffer(z.READ_FRAMEBUFFER);ct.bindFramebuffer(z.READ_FRAMEBUFFER,wt);try{let Yt=E.textures[gt],fe=Yt.format,Nt=Yt.type;E.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+gt);let ce=Ed(Yt);if(ce.__formatReadable===!1){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ce.__typeReadable===!1){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=E.width-X&&$>=0&&$<=E.height-Y&&z.readPixels(k,$,X,Y,ot.convert(fe),ot.convert(Nt),mt)}finally{ct.bindFramebuffer(z.READ_FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(E,k,$,X,Y,mt,It,gt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=Ht.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&It!==void 0&&(wt=wt[It]),Array.isArray(wt)&&(wt=wt[0]),wt)if(k>=0&&k<=E.width-X&&$>=0&&$<=E.height-Y){let zt=ct.getBoundFramebuffer(z.READ_FRAMEBUFFER);ct.bindFramebuffer(z.READ_FRAMEBUFFER,wt);let Yt=E.textures[gt],fe=Yt.format,Nt=Yt.type;E.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+gt);let ce=Ed(Yt);if(ce.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ce.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let We=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,We),z.bufferData(z.PIXEL_PACK_BUFFER,mt.byteLength,z.STREAM_READ),z.readPixels(k,$,X,Y,ot.convert(fe),ot.convert(Nt),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),ct.bindFramebuffer(z.READ_FRAMEBUFFER,zt);let Le=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await zp(z,Le,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,We),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,mt),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(We),z.deleteSync(Le),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,k=null,$=0){let X=Math.pow(2,-$),Y=Math.floor(E.image.width*X),mt=Math.floor(E.image.height*X),It=k!==null?k.x:0,gt=k!==null?k.y:0;$t.setTexture2D(E,0),ct.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,$,0,0,It,gt,Y,mt),ct.unbindTexture()},this.copyTextureToTexture=function(E,k,$=null,X=null,Y=0,mt=0){let It,gt,wt,zt,Yt,fe,Nt,ce,We,Le=E.isCompressedTexture?E.mipmaps[mt]:E.image;if($!==null)It=$.max.x-$.min.x,gt=$.max.y-$.min.y,wt=$.isBox3?$.max.z-$.min.z:1,zt=$.min.x,Yt=$.min.y,fe=$.isBox3?$.min.z:0;else{let me=Math.pow(2,-Y);It=Math.floor(E.width*me),gt=Math.floor(E.height*me),E.isDataArrayTexture?wt=Le.depth:E.isData3DTexture?wt=Math.floor(Le.depth*me):wt=1,zt=0,Yt=0,fe=0}X!==null?(Nt=X.x,ce=X.y,We=X.z):(Nt=0,ce=0,We=0);let Ce=ot.convert(k.format),vn=ot.convert(k.type),Lt;k.isData3DTexture?($t.setTexture3D(k,0),Lt=z.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?($t.setTexture2DArray(k,0),Lt=z.TEXTURE_2D_ARRAY):($t.setTexture2D(k,0),Lt=z.TEXTURE_2D),ct.activeTexture(z.TEXTURE0),ct.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,k.flipY),ct.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),ct.pixelStorei(z.UNPACK_ALIGNMENT,k.unpackAlignment);let In=ct.getParameter(z.UNPACK_ROW_LENGTH),ve=ct.getParameter(z.UNPACK_IMAGE_HEIGHT),Ns=ct.getParameter(z.UNPACK_SKIP_PIXELS),yn=ct.getParameter(z.UNPACK_SKIP_ROWS),Ca=ct.getParameter(z.UNPACK_SKIP_IMAGES);ct.pixelStorei(z.UNPACK_ROW_LENGTH,Le.width),ct.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Le.height),ct.pixelStorei(z.UNPACK_SKIP_PIXELS,zt),ct.pixelStorei(z.UNPACK_SKIP_ROWS,Yt),ct.pixelStorei(z.UNPACK_SKIP_IMAGES,fe);let us=E.isDataArrayTexture||E.isData3DTexture,Us=k.isDataArrayTexture||k.isData3DTexture;if(E.isDepthTexture){let me=Ht.get(E),cn=Ht.get(k),pi=Ht.get(me.__renderTarget),Ne=Ht.get(cn.__renderTarget);ct.bindFramebuffer(z.READ_FRAMEBUFFER,pi.__webglFramebuffer),ct.bindFramebuffer(z.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let rn=0;rn<wt;rn++)us&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ht.get(E).__webglTexture,Y,fe+rn),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ht.get(k).__webglTexture,mt,We+rn)),z.blitFramebuffer(zt,Yt,zt+It,Yt+gt,Nt,ce,Nt+It,ce+gt,z.DEPTH_BUFFER_BIT,z.NEAREST);ct.bindFramebuffer(z.READ_FRAMEBUFFER,null),ct.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(Y!==0||E.isRenderTargetTexture||Ht.has(E)){let me=Ht.get(E),cn=Ht.get(k);ct.bindFramebuffer(z.READ_FRAMEBUFFER,U),ct.bindFramebuffer(z.DRAW_FRAMEBUFFER,D);for(let pi=0;pi<wt;pi++)us?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,me.__webglTexture,Y,fe+pi):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,me.__webglTexture,Y),Us?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,cn.__webglTexture,mt,We+pi):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,cn.__webglTexture,mt),Y!==0?z.blitFramebuffer(zt,Yt,zt+It,Yt+gt,Nt,ce,Nt+It,ce+gt,z.COLOR_BUFFER_BIT,z.NEAREST):Us?z.copyTexSubImage3D(Lt,mt,Nt,ce,We+pi,zt,Yt,It,gt):z.copyTexSubImage2D(Lt,mt,Nt,ce,zt,Yt,It,gt);ct.bindFramebuffer(z.READ_FRAMEBUFFER,null),ct.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Us?E.isDataTexture||E.isData3DTexture?z.texSubImage3D(Lt,mt,Nt,ce,We,It,gt,wt,Ce,vn,Le.data):k.isCompressedArrayTexture?z.compressedTexSubImage3D(Lt,mt,Nt,ce,We,Le.width,Le.height,wt,Ce,Le.data):z.texSubImage3D(Lt,mt,Nt,ce,We,It,gt,wt,Ce,vn,Le):E.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,mt,Nt,ce,It,gt,Ce,vn,Le.data):E.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,mt,Nt,ce,Le.width,Le.height,Ce,Le.data):z.texSubImage2D(z.TEXTURE_2D,mt,Nt,ce,It,gt,Ce,vn,Le);ct.pixelStorei(z.UNPACK_ROW_LENGTH,In),ct.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ve),ct.pixelStorei(z.UNPACK_SKIP_PIXELS,Ns),ct.pixelStorei(z.UNPACK_SKIP_ROWS,yn),ct.pixelStorei(z.UNPACK_SKIP_IMAGES,Ca),mt===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&z.generateMipmap(Lt),ct.unbindTexture()},this.initRenderTarget=function(E){Ht.get(E).__webglFramebuffer===void 0&&$t.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?$t.setTextureCube(E,0):E.isData3DTexture?$t.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?$t.setTexture2DArray(E,0):$t.setTexture2D(E,0),ct.unbindTexture()},this.resetState=function(){H=0,F=0,V=null,ct.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=de._getDrawingBufferColorSpace(t),e.unpackColorSpace=de._getUnpackColorSpace()}};var Cm=[[52.37667,4.89757,"Haringpakkerssteeg","","\u201CHerring Packers\u2019 Alley\u201D, about 3.5 m wide. The walls here are real photographs, taken by the city\u2019s survey car in January 2019."],[52.3789,4.9003,"Amsterdam Centraal","1889","Pierre Cuypers\u2019 neo-Renaissance station, built on artificial islands and thousands of timber piles."],[52.3764,4.901,"Basilica of St Nicholas","1887","The main Catholic church of the old centre, dedicated to the patron saint of sailors and of Amsterdam."],[52.3761,4.9028,"Schreierstoren","c. 1487","A surviving tower of the medieval city wall. Henry Hudson sailed from here in 1609."],[52.3743,4.8982,"Oude Kerk","1306","Amsterdam\u2019s oldest building. Rembrandt\u2019s wife Saskia is buried inside."],[52.3727,4.9004,"De Waag","1488","Once a city gate, later a weigh house. Rembrandt\u2019s Anatomy Lesson of Dr Tulp was commissioned by the surgeons\u2019 guild that met here."],[52.3732,4.8914,"Royal Palace","1655","Jacob van Campen\u2019s town hall for the richest city in Europe. It stands on 13,659 wooden piles."],[52.374,4.8916,"Nieuwe Kerk","15th century","The \u201Cnew\u201D church, only about 600 years old. Dutch monarchs are inaugurated here."],[52.3728,4.8937,"National Monument","1956","A 22 m pillar by J.J.P. Oud, the focus of Remembrance Day on 4 May."],[52.3751,4.8964,"Beurs van Berlage","1903","H.P. Berlage\u2019s plain brick stock exchange, a starting point for modern Dutch architecture."],[52.3745,4.884,"Westerkerk","1631","Hendrick de Keyser\u2019s church has the tallest church tower in Amsterdam, about 87 m. Rembrandt was buried here in 1669."],[52.3752,4.884,"Anne Frank House","1635","Anne Frank and seven others hid in the back annexe from 1942 until 1944. It has been a museum since 1960."],[52.3795,4.8862,"Noorderkerk","1623","Built for the Jordaan\u2019s working families on a Greek-cross plan, so everyone sat close to the pulpit."],[52.378,4.8936,"Ronde Lutherse Kerk","1671","A round Lutheran church with a copper dome, now used as a concert and event space."],[52.3735,4.89,"Magna Plaza","1899","The former main post office, so ornate that locals mocked its style as \u201Cpost-office Gothic\u201D."],[52.3694,4.89,"Begijnhof","14th century","A hidden courtyard of almshouses. One of the city\u2019s two surviving wooden-fronted houses is here."],[52.3669,4.8932,"Munttoren","1620","The remains of a medieval gate, topped with a spire by Hendrick de Keyser. Coins were minted here in the 1670s."],[52.3668,4.8914,"Bloemenmarkt","1862","The flower market on the Singel, on what were originally flower sellers\u2019 barges."],[52.3663,4.8947,"Tuschinski Theatre","1921","A wildly decorated Art Deco cinema created by Abraham Tuschinski."],[52.366,4.8966,"Rembrandtplein","","Formerly the butter market. The Rembrandt statue is the oldest standing statue in the city."],[52.3694,4.9012,"Rembrandt House","1606","Rembrandt lived and worked here from 1639 until his bankruptcy forced him out in 1658."],[52.37,4.9004,"Zuiderkerk","1611","The first church in Amsterdam built specifically for Protestant worship."],[52.3721,4.9049,"Montelbaanstoren","1516","A defensive tower on the Oudeschans that Rembrandt sketched. Its decorative top was added in 1606."],[52.3675,4.9013,"Stopera","1986","City hall and opera house in one building, fiercely protested when it was planned."],[52.3672,4.9055,"Portuguese Synagogue","1675","Still lit by candles in its huge brass chandeliers. It has no electric lighting in the main hall."],[52.3653,4.9024,"Amstelhof","1683","Built as a home for elderly women, and a museum since 2009."],[52.3636,4.9024,"Magere Brug","1934","The \u201CSkinny Bridge\u201D, a wooden drawbridge. There has been a bridge on this spot since the 17th century."],[52.3624,4.904,"Royal Theatre Carr\xE9","1887","Built as a permanent home for Oscar Carr\xE9\u2019s circus."],[52.36,4.8852,"Rijksmuseum","1885","The national museum, also by Pierre Cuypers. Home of The Night Watch."],[52.3584,4.8811,"Van Gogh Museum","1973","The world\u2019s largest Van Gogh collection, in a building designed by Gerrit Rietveld."],[52.358,4.8798,"Stedelijk Museum","1895","Modern art and design. The white 2012 extension is nicknamed \u201Cthe bathtub\u201D."],[52.3563,4.8791,"Concertgebouw","1888","Its Main Hall is famed for having some of the finest acoustics in the world."],[52.358,4.8686,"Vondelpark","1865","The city\u2019s best-known park, named after the poet Joost van den Vondel."],[52.3642,4.8823,"Leidseplein theatre","1894","The city theatre, now ITA, on the square where the road from Leiden arrived."],[52.3622,4.8839,"Paradiso","1968","A former church turned legendary music venue."],[52.3738,4.9123,"NEMO Science Museum","1997","Renzo Piano\u2019s green ship\u2019s bow rises above the road tunnel under the IJ. The roof is a public square."],[52.3717,4.9149,"National Maritime Museum","1656","The former naval storehouse of the Admiralty of Amsterdam."],[52.3754,4.9042,"Scheepvaarthuis","1916","Built for shipping companies, and the first great building of the Amsterdam School. Now a hotel."],[52.3843,4.9012,"EYE Filmmuseum","2012","The angular white film museum across the IJ, by Delugan Meissl."],[52.3838,4.902,"A\u2019DAM Toren","1971","Shell\u2019s former office tower. Today it has a swing over the edge of the roof."],[52.3781,4.9133,"Muziekgebouw","2005","A glass concert hall for contemporary music on the edge of the IJ."],[52.366,4.9165,"Artis","1838","The oldest zoo in the Netherlands."],[52.3667,4.9264,"De Gooyer windmill","1725","One of the tallest wooden windmills in the country. There is a brewery next door."],[52.3847,4.8829,"Haarlemmerpoort","1840","A neoclassical city gate, built for the entry of King Willem II."]];var Rm=`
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
`,Pm="vec4 pk(float d){vec4 e=vec4(1.,255.,65025.,16581375.)*d;e=fract(e);e-=e.yzww*vec4(1./255.,1./255.,1./255.,0.);return e;}",Im=`
attribute vec4 aP;attribute vec4 aU;attribute vec4 aM;varying vec3 vW;varying vec4 vU;varying vec3 vK;varying vec2 vH;
void main(){vH=aM.zw;vec4 w=modelMatrix*vec4(aP.xyz*.01,1.);vW=w.xyz;vU=aU*.01;vU.z-=5.;vK=vec3(aP.w,aM.xy);gl_Position=projectionMatrix*viewMatrix*w;}`,Lm=`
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
 gl_FragColor=vec4(tone(fogit(c,vW)),1.);}`,Dm=`
attribute vec4 aP;varying vec3 vW;varying float vC;varying vec4 vS;uniform mat4 uRefM;
void main(){vec4 w=modelMatrix*vec4(aP.xyz*.01,1.);vW=w.xyz;vC=aP.w;vS=uRefM*w;gl_Position=projectionMatrix*viewMatrix*w;}`,Nm=`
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
 gl_FragColor=vec4(tone(fogit(shade(alb,n,vW,ao,lamp),vW)),alp);}`,Nc=`
attribute vec4 aI;attribute vec4 aJ;attribute vec3 color;varying vec3 vW,vN,vCo;varying float vG;uniform float uTime,uSway;uniform vec2 uHide;uniform float uZ;
void main(){float a=aJ.x;mat2 R=mat2(cos(a),-sin(a),sin(a),cos(a));vec3 p=position*vec3(aJ.y,aJ.z,mix(aJ.y,aI.w,uZ));vec3 n=normal;p.xz=R*p.xz;n.xz=R*n.xz;
 vec3 w=aI.xyz+p;w.xz+=uSway*vec2(sin(uTime*1.1+aI.x+p.y*.3),cos(uTime*.9+aI.z))*.045*max(p.y-2.,0.)*.35;
 if(uHide.y>0.){float d=distance(aI.xz,cameraPosition.xz);if(d<uHide.x||d>uHide.y)w=vec3(0,-999.,0);}
 vW=w;vN=n;vCo=color;vG=aJ.w;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,Ju=`
varying vec3 vW,vN,vCo;varying float vG;uniform float uKind;
void main(){clipit(vW);vec3 n=normalize(vN);vec3 V=normalize(uEye-vW);if(dot(n,V)<0.)n=-n;vec2 L2=lightAt(vW);vec3 a=vCo;float ao=mix(L2.r,1.,.55),lamp=L2.g;vec3 em=vec3(0.);
 if(uKind<.5){ /*tree*/ if(vCo.g>vCo.r*1.05){float t=floor(vG*4.);a*=.72*(t<1.?vec3(.95,1.,.75):t<2.?vec3(1.2,1.12,.7):t<3.?vec3(1.05,1.05,1.05):vec3(.85,.95,.8));float px=length(fwidth(vW));vec3 b3=pow(abs(n),vec3(3.));b3/=b3.x+b3.y+b3.z;float q=dot(b3,vec3(ns(vW.yz*4.3),ns(vW.xz*4.3),ns(vW.xy*4.3)))*.55+dot(b3,vec3(ns(vW.yz*11.),ns(vW.xz*11.),ns(vW.xy*11.)))*.45;a*=mix(1.,.45+1.1*q,1.-smoothstep(.05,.5,px));n=normalize(n+vec3(q-.5,.25,.5-q)*.9);}lamp*=exp(-max(vW.y-5.,0.)*.3);}
 else if(uKind<1.5){vec3 t=vG<.25?vec3(.10,.16,.22):vG<.5?vec3(.25,.08,.06):vG<.75?vec3(.09,.17,.11):vec3(.16,.15,.14);if(vCo.r>.95){a=t;}if(vCo.g>.95){float q=fract(vG*7.31);a=q<.22?vec3(.52,.50,.44):q<.4?vec3(.20,.24,.20):q<.55?vec3(.36,.24,.15):q<.7?vec3(.16,.21,.29):q<.85?vec3(.33,.13,.10):vec3(.40,.40,.38);}if(vCo.b>.95){a=vec3(.03);em=vec3(1.,.66,.33)*uNight*.8*step(.35,fract(vG*3.7+floor(vW.x*.3)*.37));}}
 else{if(vCo.r>.95){a=vec3(.8,.75,.6);em=vec3(1.,.72,.38)*uNight*2.4;}}
 vec3 c=shade(a,n,vW,ao,lamp)+em;if(uKind<.5&&vCo.g>vCo.r*1.05)c+=a*uSunCol*pow(max(dot(-V,uSun),0.),3.)*.5*ao;
 gl_FragColor=vec4(tone(fogit(c,vW)),1.);}`,Um="varying vec3 vW;varying vec2 vT;varying vec3 vN;void main(){vW=position;vT=uv;vN=normal;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",Fm=`varying vec3 vW;varying vec2 vT;varying vec3 vN;uniform sampler2D tA,tM;uniform float uG;
void main(){clipit(vW);float fade=1.;if(uG<.5){if(texture2D(tM,vT).r>.5)discard;}else{float e=min(min(vT.y,1.-vT.y)*9.,min(vT.x,1.-vT.x)*30.);if(e<h1(floor(vW.xz*60.)))discard;}
 vec3 t=pow(texture2D(tA,vT).rgb,vec3(2.2));float lum=dot(t,vec3(.3,.6,.1));vec3 day=t*(uAmb*.95+uSunCol*.16);
 float z=vW.y;float shop=uG>.5?0.:1.-smoothstep(3.7,4.3,z);float hot=smoothstep(.10,.42,lum);vec3 mx=t-min(min(t.r,t.g),t.b);float neon=smoothstep(.25,.6,max(mx.r,mx.b));
 vec3 nt=t*(vec3(.30,.24,.2)+shop*hot*vec3(2.1,1.7,1.25)+neon*2.2*vec3(1.2,1.,1.2))*1.72;if(uG>.5){nt=t*vec3(1.2,.85,.62);day*=mix(.8,1.35,shadow(vW,vec3(0,1,0)));}
 vec3 o=mix(pow(clamp(fogit(day,vW),0.,1.),vec3(1./2.2)),tone(fogit(nt,vW)),uNight);gl_FragColor=vec4(o,1.);}`,Om="varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",Bm=`varying vec3 vD;void main(){vec3 d=normalize(vD);vec3 c=skyc(d);if(d.y>0.){vec2 q=d.xz/(d.y+.12);float f=fbm(q*1.5+uTime*.004),g=fbm(q*3.7-uTime*.006);float m=smoothstep(.46,.78,f*.75+g*.3)*smoothstep(0.,.16,d.y);
 vec3 cc=mix(uHor*1.05+uSunCol*.28,uAmb*1.1,smoothstep(.4,.9,f));c=mix(c,cc,m*.75*(1.-uNight*.7));
 vec2 sp=floor(vec2(atan(d.z,d.x)*220.,d.y*320.));c+=vec3(.7)*step(.9975,h1(sp))*uNight*(1.-m)*smoothstep(.05,.3,d.y);}
 c+=uSunCol*smoothstep(.99965,.9998,dot(d,uSun))*6.*step(-.02,uSun.y);gl_FragColor=vec4(tone(c),1.);}`;var Lf={};Ra(Lf,{_t:()=>Sb,add:()=>sa,adj:()=>qc,cardText:()=>Ef,clearSel:()=>vf,dirText:()=>Jm,drawMap:()=>Sf,drawStops:()=>wf,focusPlace:()=>Af,gpxText:()=>Zm,inPassage:()=>Zc,init:()=>xf,labels:()=>Tf,latlon:()=>Hc,markLabels:()=>Rf,nav:()=>Xc,nextTab:()=>ra,onStop:()=>yf,open:()=>Mf,placeAt:()=>If,press:()=>_f,removeStop:()=>bf,render:()=>ln,setTab:()=>ea,shiftStop:()=>Yc,shownPlaces:()=>Pf,streetAt:()=>Cf,take:()=>$c,tick:()=>oa,tour:()=>Oe,tourKey:()=>is});var of={};Ra(of,{init:()=>tf,matrix:()=>ef,nameOf:()=>db,nearest:()=>Gr,ptsOf:()=>sf,route:()=>nf,street:()=>zc,turns:()=>rf});var zr,Si,Qo,Js,ju=new Map,Oc=60,fb=1.35,km=(i,t)=>i*4096+t,Bc=i=>Math.floor((i+4e3)/Oc);function tf(i){Js=i.names,zr=i.g.n;let t=zr.length/2;Qo=Array.from({length:t},()=>[]),Si=i.g.e.map(([e,n,s,r,o,a,l],c)=>{let h=[[zr[e*2]/10,zr[e*2+1]/10]];for(let m=0;m<l.length;m+=2)h.push([l[m]/10,l[m+1]/10]);h.push([zr[n*2]/10,zr[n*2+1]/10]);let u=[0];for(let m=1;m<h.length;m++)u.push(u[m-1]+Math.hypot(h[m][0]-h[m-1][0],h[m][1]-h[m-1][1]));let d=u[u.length-1],p={a:e,b:n,nm:s,k:r,sec:a,p:h,c:u,len:d,w:r==1?a*fb*1.15:d*o/100};Qo[e].push(c),n!=e&&Qo[n].push(c);for(let m=1;m<h.length;m++){let y=Math.max(1,Math.ceil((u[m]-u[m-1])/(Oc*.6)));for(let x=0;x<=y;x++){let _=h[m-1][0]+(h[m][0]-h[m-1][0])*x/y,S=h[m-1][1]+(h[m][1]-h[m-1][1])*x/y,R=km(Bc(_),Bc(S)),w=ju.get(R);w||ju.set(R,w=new Set),w.add(c)}}return p})}var db=i=>Js[i];function Gr(i,t,e=200,n=s=>s.k!=1){let s=null,r=Math.ceil(e/Oc);for(let o=0;o<=r&&!(s&&s.d<(o-1)*Oc);o++)for(let a=-o;a<=o;a++)for(let l=-o;l<=o;l++){if(Math.max(Math.abs(a),Math.abs(l))!=o)continue;let c=ju.get(km(Bc(i)+a,Bc(t)+l));if(c)for(let h of c){let u=Si[h];if(n(u))for(let d=1;d<u.p.length;d++){let[p,m]=u.p[d-1],[y,x]=u.p[d],_=y-p,S=x-m,R=_*_+S*S||1e-9,w=((i-p)*_+(t-m)*S)/R;w=w<0?0:w>1?1:w;let C=p+_*w,v=m+S*w,f=Math.hypot(C-i,v-t);(!s||f<s.d)&&(s={d:f,e:h,s:u.c[d-1]+Math.sqrt(R)*w,x:C,z:v})}}}return s&&s.d<=e?s:null}function zc(i,t){let e=Gr(i,t,45,n=>n.k!=1&&n.nm);return e?Js[Si[e.e].nm]:""}function pb(i,t,e){let n=t<=e,s=Math.min(t,e),r=Math.max(t,e),o=[],a=l=>{let c=1;for(;c<i.c.length-1&&i.c[c]<l;)c++;let h=(l-i.c[c-1])/(i.c[c]-i.c[c-1]||1);return[i.p[c-1][0]+(i.p[c][0]-i.p[c-1][0])*h,i.p[c-1][1]+(i.p[c][1]-i.p[c-1][1])*h]};o.push(a(s));for(let l=0;l<i.c.length;l++)i.c[l]>s+.01&&i.c[l]<r-.01&&o.push(i.p[l]);return o.push(a(r)),n?o:o.reverse()}var Dn,kc;function Qu(i,t){let e=Qo.length;Dn=new Float64Array(e).fill(1e18),kc=new Int32Array(e).fill(-1);let n=[],s=[],r=(u,d)=>{let p=n.length;for(n.push(u),s.push(d);p;){let m=p-1>>1;if(s[m]<=d)break;n[p]=n[m],s[p]=s[m],p=m}n[p]=u,s[p]=d},o=()=>{let u=n[0],d=s[0],p=n.pop(),m=s.pop();if(n.length){let y=0;for(;;){let x=y*2+1;if(x>=n.length||(x+1<n.length&&s[x+1]<s[x]&&x++,s[x]>=m))break;n[y]=n[x],s[y]=s[x],y=x}n[y]=p,s[y]=m}return[u,d]},a=Si[i.e],l=a.w/(a.len||1);Dn[a.a]=i.s*l,r(a.a,Dn[a.a]);let c=(a.len-i.s)*l;c<Dn[a.b]&&(Dn[a.b]=c,r(a.b,c));let h=new Set;if(t)for(let u of t)h.add(Si[u.e].a),h.add(Si[u.e].b);for(;n.length;){let[u,d]=o();if(!(d>Dn[u])){if(t&&(h.delete(u),!h.size))break;for(let p of Qo[u]){let m=Si[p],y=m.a==u?m.b:m.a,x=d+m.w;x<Dn[y]&&(Dn[y]=x,kc[y]=p,r(y,x))}}}}function mb(i,t){let e=Si[t.e],n=e.w/(e.len||1),s=Math.min(Dn[e.a]+t.s*n,Dn[e.b]+(e.len-t.s)*n);return i.e==t.e&&(s=Math.min(s,Math.abs(i.s-t.s)*n)),s}function ef(i){return i.map(t=>(Qu(t,i),i.map(e=>mb(t,e))))}function nf(i,t){if(!i||!t)return null;let e=Si[t.e],n=Si[i.e],s=e.w/(e.len||1);if(i.e==t.e){Qu(i,[t]);let l=Math.min(Dn[e.a]+t.s*s,Dn[e.b]+(e.len-t.s)*s);if(Math.abs(i.s-t.s)*s<=l)return[Uc(e,i.s,t.s)]}else Qu(i,[t]);let r=Dn[e.a]+t.s*s<=Dn[e.b]+(e.len-t.s)*s?e.a:e.b;if(Dn[r]>1e17)return null;let o=[Uc(e,r==e.a?0:e.len,t.s)],a=0;for(;kc[r]>=0&&a++<2e4;){let l=Si[kc[r]],c=l.a==r?l.b:l.a;o.push(Uc(l,c==l.a?0:l.len,c==l.a?l.len:0)),r=c}return o.push(Uc(n,i.s,r==n.a?0:n.len)),o.reverse().filter(l=>l.len>.05)}function Uc(i,t,e){return{pts:pb(i,t,e),len:Math.abs(t-e),nm:i.nm,k:i.k,sec:i.k==1?i.sec*Math.abs(t-e)/(i.len||1):0}}var sf=i=>{let t=[];for(let e of i)for(let n of e.pts)(!t.length||Math.hypot(n[0]-t[t.length-1][0],n[1]-t[t.length-1][1])>.05)&&t.push(n);return t},Ku=(i,t)=>Math.atan2(t[0]-i[0],-(t[1]-i[1]));function Fc(i,t,e,n){let s=i[t],r=t,o=0;for(;n?r>0:r<i.length-1;){let a=i[n?r-1:r+1],l=Math.hypot(a[0]-s[0],a[1]-s[1]);if(o+l>=e){let c=(e-o)/(l||1);return[s[0]+(a[0]-s[0])*c,s[1]+(a[1]-s[1])*c]}o+=l,s=a,r+=n?-1:1}return s}function rf(i){let t=[],e=[],n=0,s=[];for(let a of i){let l=a.k==1?"~"+Js[a.nm]:a.k==2?Js[a.nm]?Js[a.nm]:"^":Js[a.nm],c=Math.max(0,t.length-1);for(let u of a.pts)(!t.length||Math.hypot(u[0]-t[t.length-1][0],u[1]-t[t.length-1][1])>.05)&&t.push(u);let h=s[s.length-1];h&&h.nm==l?(h.len+=a.len,h.sec+=a.sec):s.push({nm:l,len:a.len,i:c,sec:a.sec,s:n}),n+=a.len}let r=!0;for(;r;){r=!1;for(let a=0;a<s.length;a++){let l=s[a];if(l.nm[0]=="~"||l.nm=="^"&&l.len>=8)continue;let c=s[a-1],h=s[a+1];if(c&&h&&c.nm==h.nm&&l.len<40){c.len+=l.len+h.len,s.splice(a,2),r=!0;break}if((!l.nm||l.nm=="^")&&l.len<30||l.len<9){if(h&&h.nm[0]!="~"){h.len+=l.len,h.s=l.s,h.pre=(h.pre||0)+l.len,h.i=l.i,s.splice(a,1),r=!0;break}if(c&&c.nm[0]!="~"){c.len+=l.len,s.splice(a,1),r=!0;break}}}}let o=["north","north-east","east","south-east","south","south-west","west","north-west"];return s.map((a,l)=>{let c=t[a.i],h=a.nm[0]=="~",u=h?a.nm.slice(1):a.nm=="^"?"the passage":a.nm||"the footpath",d;if(h)d=`Take the ferry (${u}), about ${Math.round(a.sec/60)} min including the wait`;else if(l==0)d=`Head ${o[(Math.round(Ku(c,Fc(t,a.i,15))/(Math.PI/4))+8)%8]} on ${u}`;else if(s[l-1].nm[0]=="~")d=`Leave the ferry and follow ${u}`;else{let p=a.i,m=Ku(Fc(t,p,14,!0),c),x=((Ku(Fc(t,p,a.pre||0),Fc(t,p,(a.pre||0)+14))-m)*180/Math.PI+540)%360-180,_=a.nm=="^"?"go through":"onto";d=Math.abs(x)<28?a.nm=="^"?`Go through ${u}`:`Continue on ${u}`:`${Math.abs(x)<60?"Bear":Math.abs(x)>135?"Turn sharp":"Turn"} ${x>0?"right ":"left "}${a.nm=="^"?"through":"onto"} ${u}`}return{t:d,len:a.len,x:c[0],z:c[1],s:a.s,ferry:h}})}var yt,Kn,hf,Nn=i=>document.querySelector(i),zi=(i,t,e)=>Math.min(e,Math.max(t,i)),Re=(i,t,e)=>{let n=document.createElement(i);return t&&(n.className=t),e!=null&&(n.textContent=e),n},ia=[["food","Restaurants",1],["cafe","Caf\xE9s and bars",1],["shop","Shops",0],["sight","Sights and museums",1],["use","Toilets, water, pharmacies",0],["hotel","Hotels",0],["tram","Trams, metro and ferries",1],["num","House numbers",0]],ta=[["Slow",3.6],["Relaxed",4.4],["Steady",5],["Brisk",5.8]],kn={},Ye=[],Jn=0,ri=[],_e=null,Un="go",mn=-1,ki=[],ws=new Map;var Oe=null,Ts=i=>i.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f’']/g,""),hn=()=>Ye[Jn];function gb(){try{let i=JSON.parse(localStorage.getItem("ams-walks")||"{}");Ye=i.walks||[],Jn=zi(i.cur||0,0,Math.max(0,Ye.length-1)),kn=i.show||{}}catch{}Ye.length||(Ye=[ff()]);for(let[i,,t]of ia)i in kn||(kn[i]=t)}var uf=()=>{try{localStorage.setItem("ams-walks",JSON.stringify({walks:Ye,cur:Jn,show:kn}))}catch{}},ff=()=>{let i=1;for(;Ye.some(t=>t.name=="Walk "+i);)i++;return{name:"Walk "+i,stops:[],pace:1,start:600,loop:!1}},Hc=(i,t)=>{let e=i/1e3,n=t/1e3,s=52.3789,r=4.9003,o=0;for(let a=0;a<4;a++)for(let l=0;l<4-a;l++){let c=e**a*n**l;s+=hf[0][o]*c,r+=hf[1][o]*c,o++}return[s,r]};async function xf(i,t){yt=i,Kn=t,hf=Kn.ll,tf(Kn),ki=Kn.places.map(e=>({n:e[0],c:e[1],x:e[2]/10,z:e[3]/10,k:e[4],h:e[5],a:e[6],o:e[7]}));for(let e of Kn.stops)ki.push({n:e[0],c:6,x:e[3]/10,z:e[4]/10,k:e[1]=="Tram"?"Tram stop":e[1]=="Metro"?"Metro station":"Ferry",l:e[2]});for(let e of ki){let n=(e.x/50|0)+","+(e.z/50|0),s=ws.get(n);s||ws.set(n,s=[]),s.push(e)}ki=ki.filter(e=>!(e.c==3&&yt.lms.some(n=>Math.hypot(n.x-e.x,n.z-e.z)<90&&(Ts(e.n).includes(Ts(n.n))||Ts(n.n).includes(Ts(e.n)))))),ws.clear();for(let e of ki){let n=(e.x/50|0)+","+(e.z/50|0),s=ws.get(n);s||ws.set(n,s=[]),s.push(e)}gb(),_b(),Mb(),En()}var As=i=>(i=Math.round(i),String(Math.floor(i/60)%24).padStart(2,"0")+":"+String(i%60).padStart(2,"0")),es=i=>i<950?Math.round(i/10)*10+" m":(i/1e3).toFixed(1)+" km",Ks=i=>i<60?Math.max(1,Math.round(i))+" min":Math.floor(i/60)+" h "+String(Math.round(i%60)).padStart(2,"0"),Vm=(i,t)=>Gr(i,t,90,e=>e.k!=1&&e.k!=5)||Gr(i,t,250);function En(){let i=hn(),t=ta[i.pace][1]/3.6;ri=[];let e=i.stops.map(u=>Vm(u[0],u[1])),n=i.stops.map((u,d)=>d);i.loop&&n.length>1&&n.push(0);let s=i.start,r=0,o=0,a=0,l=0,c=!1,h=[s];for(let u=1;u<n.length;u++){let d=nf(e[n[u-1]],e[n[u]]);if(!d){c=!0,ri.push(null),h.push(s);continue}let p=0,m=0;for(let x of d)x.k==1?m+=x.sec/60:p+=x.len;let y=p/t/60;s+=(i.stops[n[u-1]][3]||0)*(u>1,1),l+=i.stops[n[u-1]][3]||0,s+=y+m,r+=p,o+=y,a+=m,ri.push({parts:d,d:p,m:y+m,dirs:rf(d),pts:sf(d)}),h.push(s)}n.length&&!i.loop&&(l+=i.stops[n[n.length-1]][3]||0,s+=i.stops[n[n.length-1]][3]||0),_e={dist:r,walk:o,ferry:a,stay:l,end:s,arr:h,seq:n,bad:c},bb(),uf(),Un=="walk"&&ln()}function sa(i,t,e){let n=hn();if(n.stops.length>=40){yt.toast("That is the most stops one walk can hold");return}if(!yt.inside(i,t)){yt.toast("That is outside this map");return}if(!Gr(i,t,250)){yt.toast("No footpath near there");return}n.stops.push([+i.toFixed(1),+t.toFixed(1),e||xb(i,t),0]),yt.toast(`${ns(n.stops.length-1)}  ${n.stops[n.stops.length-1][2]} added to ${n.name}`),En()}var ns=i=>i<26?String.fromCharCode(65+i):String(i+1);function xb(i,t){let e=null,n=22;for(let s of yt.lms){let r=Math.hypot(s.x-i,s.z-t);r<Math.max(n,38)&&(!e||r<n)&&(e=s.n,n=Math.min(r,22))}for(let s of mf(i,t,18)){let r=Math.hypot(s.x-i,s.z-t);kn[ia[s.c][0]]&&r<n&&(n=r,e=s.n)}return e||zc(i,t)||"Point on the map"}function Hm(){let i=hn();if(i.stops.length<4){yt.toast("Add at least four stops first");return}let t=i.stops.map(u=>Vm(u[0],u[1]));if(t.some(u=>!u))return;let e=ef(t),n=t.length,s=u=>{let d=0;for(let p=1;p<n;p++)d+=e[u[p-1]][u[p]];return d+(i.loop?e[u[n-1]][u[0]]:0)},r=[0],o=new Set([...Array(n).keys()].slice(1));for(;o.size;){let u=r[r.length-1],d=-1;for(let p of o)(d<0||e[u][p]<e[u][d])&&(d=p);r.push(d),o.delete(d)}let a=Math.min(s(r)),l=!0,c=[...Array(n).keys()];for(s(c)<=a&&(r=c,a=s(c));l;){l=!1;for(let u=1;u<n;u++)for(let d=u;d<n;d++)for(let p of[0,1]){let m;if(p==0)m=r.slice(0,u).concat(r.slice(u,d+1).reverse(),r.slice(d+1));else{m=r.slice();let[x]=m.splice(u,1);m.splice(d,0,x)}let y=s(m);y<a-.5&&(r=m,a=y,l=!0)}}let h=_e.dist;i.stops=r.map(u=>i.stops[u]),En(),yt.toast(h-_e.dist>20?`Reordered. ${es(h-_e.dist)} shorter`:"Already in the shortest order")}var Wc="";function _b(){for(let i of document.querySelectorAll("#tabs button[data-t]"))i.onclick=()=>{ea(i.dataset.t)};Nn("#find").oninput=i=>{Wc=i.target.value,Un!="go"?ea("go"):ln()},Nn("#pgo").onclick=()=>yt.goto(),Nn("#padd").onclick=()=>sa(yt.mapC.x,yt.mapC.z,yt.pickName())}function ea(i){Un=i,mn=-1;for(let t of document.querySelectorAll("#tabs button[data-t]"))t.classList.toggle("on",t.dataset.t==i);i=="show"&&yt.X.check().then(()=>{Un=="show"&&ln()}),Nn("#find").style.display=i=="go"?"":"none",ln()}var ra=i=>{let t=["go","walk","show"];ea(t[(t.indexOf(Un)+i+3)%3])},qe=(i,t,e,n,s)=>{let r=Re("button","row "+(s||""));return r.appendChild(Re("span","a",t)),e&&r.appendChild(Re("span","b",e)),r.onclick=n,i.appendChild(r),r};function Wm(){let i=Ts(Wc.trim()),t=[];if(!i)return yt.lms.map(o=>[o.n,"",o.x,o.z]);let e=i.match(/^(.*\D)\s*(\d+)\s*[a-z]?$/);if(e){let o=e[1].trim();for(let a in Kn.hn){let l=Ts(a);if(!l.startsWith(o))continue;let c=Kn.hn[a],h=null;for(let u=0;u<c.length;u+=3)(h==null||Math.abs(c[u]-e[2])<Math.abs(c[h]-e[2]))&&(h=u);h!=null&&t.push([a+" "+c[h],c[h]==e[2]?"Address":"Nearest number",c[h+1]/10,c[h+2]/10,l.length])}if(t.sort((a,l)=>a[4]-l[4]),t.length)return t.slice(0,12)}let n=o=>{o=Ts(o);let a=o.indexOf(i);return a<0?-1:(a==0?0:o[a-1]==" "?1:3)+o.length/200},s=[];for(let o of yt.lms){let a=n(o.n);a>=0&&s.push([a-.6,o.n,"Landmark",o.x,o.z])}yt.H.names.forEach((o,a)=>{let l=n(o);if(l>=0){let c=yt.H.lab.filter(u=>u[0]==a),h=c[c.length>>1];h&&s.push([l-.3,o,"Street or water",h[1],h[2]])}});for(let o of ki){let a=n(o.n);a>=0&&s.push([a,o.n,o.k+(o.l&&o.l.length?" "+o.l.join(", "):""),o.x,o.z])}if(s.length<4)for(let o of ki)Ts(o.k).includes(i)&&s.push([2+Math.hypot(o.x-yt.mapC.x,o.z-yt.mapC.z)/1e4,o.n,o.k,o.x,o.z]);let r=new Set;return s.sort((o,a)=>o[0]-a[0]).filter(o=>{let a=o[1]+o[2]+Math.round(o[3]/60)+Math.round(o[4]/60);return r.has(a)?!1:(r.add(a),!0)}).slice(0,50).map(o=>o.slice(1))}var Ms=0;function ln(){let i=Nn("#list"),t=i.scrollTop;i.innerHTML="";let e=hn();if(Un=="go"){let n=Wm();for(let[s,r,o,a]of n)qe(i,s,r,()=>{yt.focus(o,a,s),mn=-1,Gc()});n.length||i.appendChild(Re("p","","Nothing by that name in this area."))}if(Un=="show"){for(let[n,s]of ia)qe(i,s,kn[n]?"On":"Off",()=>{kn[n]=kn[n]?0:1,uf(),ln()},kn[n]?"yes":"");i.appendChild(Re("p","note","Names appear beside you as you walk, and on the map when you zoom in. Opening hours come from OpenStreetMap volunteers, so check before a special trip.")),i.appendChild(Re("h3","","This app"));{let n=qe(i,"Time of day",yt.X.clock(),()=>{yt.X.time(1),ln()});n._adj=s=>{yt.X.time(s*.5),ln()}}{let n=yt.X.db,s=yt.X.ready();qe(i,"Use without internet",n.busy?`Saving, ${Math.round(n.have)} of ${Math.round(n.mb)} MB`:n.err?n.err:s?"Ready":n.none?"Not available in this browser":`Save ${Math.max(1,Math.round(n.mb-n.have))} MB`,()=>{if(!n.none){if(s){yt.toast("The whole city is saved on this device");return}yt.X.saveAll(()=>{Un=="show"&&ln()}),ln()}},s?"yes":"")}qe(i,"Look up and down",yt.ST.inv?"Inverted":"Normal",()=>{yt.ST.inv=!yt.ST.inv,yt.saveSt(),ln()}),qe(i,"Graphics",yt.QL().n,()=>{yt.setQ((yt.ST.q+1)%3),ln()}),qe(i,"Speed report","",()=>yt.X.report())}if(Un=="walk"){let n=Re("input","name");if(n.value=e.name,n.setAttribute("aria-label","Name of this walk"),n.onchange=()=>{e.name=n.value.trim()||e.name,uf(),ln()},n.onkeydown=r=>{r.code=="Enter"&&n.blur(),r.stopPropagation()},i.appendChild(n),e.stops.length||i.appendChild(Re("p","note","Move the map to where you want to start, then add a stop. Add a second stop and the route appears.")),_e&&e.stops.length>1){let r=Re("div","sum");r.appendChild(Re("strong","",es(_e.dist))),r.appendChild(Re("strong","",Ks(_e.end-e.start)));let o=[`${Ks(_e.walk)} walking`];_e.stay&&o.push(`${Ks(_e.stay)} at stops`),_e.ferry&&o.push(`${Ks(_e.ferry)} on ferries`),r.appendChild(Re("span","",`${As(e.start)} to ${As(_e.end)}. ${o.join(", ")}.`)),_e.bad&&r.appendChild(Re("span","bad","One stop cannot be reached on foot.")),i.appendChild(r)}e.stops.forEach((r,o)=>{let a=qe(i,r[2],"",()=>{yt.focus(r[0],r[1],r[2]),yt.padOn()||a.classList.toggle("open")},"stop");a.dataset.i=o,a.prepend(Re("i","",ns(o)));let l=Re("span","b",(_e.arr[o]!=null&&e.stops.length>1?As(_e.arr[o]):"")+(r[3]?`, stay ${r[3]} min`:""));a.appendChild(l);let c=Re("div","tools"),h=(u,d,p)=>{let m=Re("u","",u);m.title=d,m.setAttribute("role","button"),m.setAttribute("aria-label",d),m.onclick=y=>{y.stopPropagation(),p()},c.appendChild(m)};h("\u22125","Stay 5 minutes less",()=>af(o,-5)),h("+5","Stay 5 minutes longer",()=>af(o,5)),h("\u2191","Move earlier",()=>df(o,-1)),h("\u2193","Move later",()=>df(o,1)),h("Remove","Remove this stop",()=>Xm(o)),a.appendChild(c),a._adj=u=>af(o,u*5)});let s=qe(i,"Pace",`${ta[e.pace][0]}, ${ta[e.pace][1]} km/h`,()=>{e.pace=(e.pace+1)%4,En()});if(s._adj=r=>{e.pace=zi(e.pace+r,0,3),En()},s=qe(i,"Set off at",As(e.start),()=>{e.start=(e.start+30)%1440,En()}),s._adj=r=>{e.start=(e.start+r*15+1440)%1440,En()},qe(i,"Finish back at the start",e.loop?"Yes":"No",()=>{e.loop=!e.loop,En()}),e.stops.length>1&&!_e.bad){qe(i,"Preview on foot","",()=>gf(!1),"act"),qe(i,"Preview from the air","",()=>gf(!0),"act"),e.stops.length>3&&qe(i,"Find the shortest order","",Hm),qe(i,"Save for phone maps","GPX file",vb),qe(i,"Save the directions","Text file",yb),qe(i,"Send to another device","Link or code",()=>yt.X.send(e)),i.appendChild(Re("h3","","Directions"));let r=0;ri.forEach((o,a)=>{i.appendChild(Re("h4","",`${ns(_e.seq[a])} to ${ns(_e.seq[a+1])}, ${es(o.d)}, ${Ks(o.m)}`));for(let l of o.dirs)qe(i,l.t,l.ferry?"":es(l.len),()=>yt.focus(l.x,l.z,""),"dir")})}i.appendChild(Re("h3","","Your walks")),Ye.forEach((r,o)=>qe(i,r.name,o==Jn?"Open":r.stops.length+(r.stops.length==1?" stop":" stops"),()=>{Jn=o,Ms=0,En(),ln(),qm()},o==Jn?"yes":"")),qe(i,"Start a new walk","",()=>{Ye.push(ff()),Jn=Ye.length-1,En(),ln()}),qe(i,"Bring in a walk","Link or GPX file",()=>yt.X.bring()),qe(i,Ms?"Press again to delete "+e.name:"Delete this walk","",()=>{if(!Ms){Ms=1,ln(),setTimeout(()=>{Ms&&(Ms=0,Un=="walk"&&ln())},4e3);return}Ms=0,Ye.splice(Jn,1),Ye.length||(Ye=[ff()]),Jn=zi(Jn,0,Ye.length-1),En(),ln()},Ms?"warn":"")}i.scrollTop=t,Gc()}var af=(i,t)=>{let e=hn().stops[i];e[3]=zi((e[3]||0)+t,0,240),En()},df=(i,t)=>{let e=hn().stops,n=i+t;n<0||n>=e.length||([e[i],e[n]]=[e[n],e[i]],mn>=0&&(mn+=t),En())},Xm=i=>{hn().stops.splice(i,1),En()},Xr=()=>[...document.querySelectorAll("#list .row")];function Gc(){let i=Xr();mn>=i.length&&(mn=i.length-1),i.forEach((t,e)=>t.classList.toggle("sel",e==mn))}function Xc(i){let t=Xr();if(!t.length)return;mn=zi(mn+i,0,t.length-1),Gc(),t[mn].scrollIntoView({block:"nearest"});let e=t[mn];if(e.dataset.i!=null){let n=hn().stops[e.dataset.i];yt.focus(n[0],n[1],n[2],1)}}function qc(i){let t=Xr()[mn];return t&&t._adj?(t._adj(i),!0):!1}function _f(){let i=Xr()[mn];return i?(i.click(),!0):!1}function vf(){mn>=0&&(mn=-1,Gc())}var yf=()=>{let i=Xr()[mn];return i&&i.dataset.i!=null?+i.dataset.i:-1},Yc=i=>{let t=yf();return t<0?!1:(df(t,i),Xr()[mn]?.scrollIntoView({block:"nearest"}),!0)},bf=()=>{let i=yf();return i<0?!1:(Xm(i),!0)};function Mf(){Un=Un||"go",Wc=Nn("#find").value="",ea(hn().stops.length&&Un=="walk"?"walk":Un)}function qm(){let i=hn().stops;if(!i.length)return;let t=1e9,e=-1e9,n=1e9,s=-1e9;for(let r of i)t=Math.min(t,r[0]),e=Math.max(e,r[0]),n=Math.min(n,r[1]),s=Math.max(s,r[1]);yt.mapC.x=(t+e)/2,yt.mapC.z=(n+s)/2,yt.mapC.s=zi(Math.min(innerWidth*.5/(e-t+200),innerHeight*.6/(s-n+200))/.6,.25,6)}function Ym(i,t,e){let n=Re("a");n.href=URL.createObjectURL(new Blob([e],{type:t})),n.download=i,document.body.appendChild(n),n.click(),n.remove(),setTimeout(()=>URL.revokeObjectURL(n.href),9e3),yt.toast(`Saved ${i} to your Downloads folder`)}var $m=()=>hn().name.replace(/[^\p{L}\d ._-]/gu,"").trim()||"Walk",lf=i=>i.replace(/[<>&"]/g,t=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;"})[t]);function Zm(){let i=hn(),t=(n,s)=>{let[r,o]=Hc(n,s);return`lat="${r.toFixed(6)}" lon="${o.toFixed(6)}"`},e=`<?xml version="1.0" encoding="UTF-8"?>
<gpx version="1.1" creator="Amsterdam walk planner" xmlns="http://www.topografix.com/GPX/1/1">
<metadata><name>${lf(i.name)}</name><desc>${es(_e.dist)}, ${Ks(_e.end-i.start)}. Map data (c) OpenStreetMap contributors</desc></metadata>
`;i.stops.forEach((n,s)=>{e+=`<wpt ${t(n[0],n[1])}><name>${ns(s)} ${lf(n[2])}</name>${n[3]?`<desc>Stay ${n[3]} min</desc>`:""}</wpt>
`}),e+=`<trk><name>${lf(i.name)}</name>
`;for(let n of ri)e+=`<trkseg>
`+n.pts.map(s=>`<trkpt ${t(s[0],s[1])}/>`).join(`
`)+`
</trkseg>
`;return e+`</trk>
</gpx>
`}function Jm(){let i=hn(),t=`${i.name}\r
${es(_e.dist)}, ${Ks(_e.end-i.start)} in all, ${As(i.start)} to ${As(_e.end)} at ${ta[i.pace][1]} km/h\r
`;return ri.forEach((e,n)=>{let s=i.stops[_e.seq[n]],r=i.stops[_e.seq[n+1]];t+=`\r
${ns(_e.seq[n])}  ${s[2]}${n==0?"":", arrive "+As(_e.arr[n])}${s[3]?`, stay ${s[3]} min`:""}\r
`;for(let o of e.dirs)t+=`   ${o.t}${o.ferry?"":", "+es(o.len)}\r
`;n==ri.length-1&&(t+=`\r
${ns(_e.seq[n+1])}  ${r[2]}, arrive ${As(_e.arr[n+1])}\r
`)}),t+`\r
Map data (c) OpenStreetMap contributors\r
`}var vb=()=>Ym($m()+".gpx","application/gpx+xml",Zm()),yb=()=>Ym($m()+" directions.txt","text/plain",Jm()),zm=["#ff8a5c","#ffd166","#c792ea","#7bdff2","#a5e887","#9fb4ff","#ff6fae"];function Sf(i,t,e,n,s,r){let o=(a,l,c=20)=>a>-c&&l>-c&&a<s+c&&l<r+c;if(kn.tram){i.strokeStyle="#ffffff55",i.lineWidth=zi(n*1.1,1,2.5),i.beginPath();for(let a of Kn.trams)if(o(t(a[0]/10),e(a[1]/10),500)){i.moveTo(t(a[0]/10),e(a[1]/10));for(let l=2;l<a.length;l+=2)i.lineTo(t(a[l]/10),e(a[l+1]/10))}i.stroke()}if(n>1){i.font='500 12px "Segoe UI",system-ui',i.textAlign="center";let a=[];for(let l of yt.H.lab){let c=t(l[1]),h=e(l[2]);if(!o(c,h))continue;let u=yt.H.names[l[0]],d=u.length*6.4;a.some(p=>Math.abs(p[0]-c)<(p[2]+d)/2+8&&Math.abs(p[1]-h)<16||p[3]==u&&Math.hypot(p[0]-c,p[1]-h)<260)||(a.push([c,h,d,u]),i.lineWidth=3,i.strokeStyle="#15181cb0",i.strokeText(u,c,h),i.fillStyle=l[3]?"#bfe0ff":"#e9e4da",i.fillText(u,c,h))}}if(ri.length){for(let[a,l]of[["#15181c",9],["#ff9d1f",5]]){i.strokeStyle=a,i.lineWidth=l,i.lineJoin=i.lineCap="round";for(let c of ri)if(c)for(let h of c.parts)i.setLineDash(h.k==1&&l==5?[4,9]:[]),i.beginPath(),h.pts.forEach((u,d)=>d?i.lineTo(t(u[0]),e(u[1])):i.moveTo(t(u[0]),e(u[1]))),i.stroke()}i.setLineDash([])}if(n>.55){let a=[],l=Math.hypot(s,r);for(let c of ki){if(!kn[ia[c.c][0]]||c.c==5&&n<1.2||n<1.1&&c.c!=6&&c.c!=3)continue;let h=t(c.x),u=e(c.z);if(o(h,u)&&(i.fillStyle="#15181c",i.beginPath(),i.arc(h,u,4.6,0,7),i.fill(),i.fillStyle=zm[c.c],i.beginPath(),i.arc(h,u,3.4,0,7),i.fill(),n>2.1||c.c==6&&n>1.1)){let d=c.n+(c.l&&c.l.length?"  "+c.l.join(" "):""),p=d.length*6.2;if(a.some(m=>Math.abs(m[0]-h)<(m[2]+p)/2+4&&Math.abs(m[1]-u)<14))continue;a.push([h,u,p]),i.font='500 12px "Segoe UI",system-ui',i.textAlign="center",i.lineWidth=3,i.strokeStyle="#15181c",i.strokeText(d,h,u-8),i.fillStyle=zm[c.c],i.fillText(d,h,u-8)}}}}function wf(i,t,e){hn().stops.forEach((n,s)=>{let r=t(n[0]),o=e(n[1]);i.fillStyle="#fff",i.strokeStyle="#15181c",i.lineWidth=2,i.beginPath(),i.arc(r,o,12,0,7),i.fill(),i.stroke(),i.fillStyle="#15181c",i.font='700 13px "Segoe UI",system-ui',i.textAlign="center",i.fillText(ns(s),r,o+4.5)})}var Ss,js=[],Hr=[],pf=[],Wr=[];function bb(){Ss&&(yt.scene.remove(Ss),Ss.geometry.dispose(),Ss=null);let i=[],t=[],e=[];for(let s of ri){if(!s)continue;let r=[],o=[];for(let c of s.parts)c.pts.forEach((h,u)=>{let d=r[r.length-1];if(!d){r.push(h),o.push(c.k==1);return}let p=Math.hypot(h[0]-d[0],h[1]-d[1]),m=Math.ceil(p/2.5);for(let y=1;y<=m;y++)r.push([d[0]+(h[0]-d[0])*y/m,d[1]+(h[1]-d[1])*y/m]),o.push(c.k==1)});let a=0,l=i.length/3;r.forEach((c,h)=>{let u=r[Math.max(0,h-1)],d=r[Math.min(r.length-1,h+1)],p=d[0]-u[0],m=d[1]-u[1],y=Math.hypot(p,m)||1,x=-m/y*.28,_=p/y*.28;h&&(a+=Math.hypot(c[0]-r[h-1][0],c[1]-r[h-1][1]));let S=o[h]?-.3:yt.terr(c[0],c[1])+.11;if(i.push(c[0]+x,S,c[1]+_,c[0]-x,S,c[1]-_),t.push(a,0,a,1),h){let R=l+h*2;e.push(R-2,R-1,R,R-1,R+1,R)}})}if(pf.forEach(s=>s.e.remove()),pf=hn().stops.map((s,r)=>{let o=Re("div","pin");return o.appendChild(Re("b","",ns(r))),o.appendChild(Re("span","",s[2])),Nn("#tags").appendChild(o),{e:o,x:s[0],z:s[1],y:yt.terr(s[0],s[1])+4.6}}),!e.length)return;let n=new ze;n.setAttribute("position",new ne(i,3)),n.setAttribute("uv",new ne(t,2)),n.setIndex(e),Ss=new Xe(n,yt.mat("varying vec3 vW;varying vec2 vT;void main(){vW=position;vT=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}","varying vec3 vW;varying vec2 vT;void main(){clipit(vW);float e=abs(vT.y-.5)*2.;float a=fract((vT.x-abs(vT.y-.5)*.9-uTime*1.1)/2.6);float c=smoothstep(.0,.05,a)*(1.-smoothstep(.2,.25,a));vec3 k=mix(vec3(1.,.45,.04),vec3(1.,.88,.6),c);k*=mix(1.,.82,uNight)*(1.-.35*smoothstep(.8,1.,e));float f=1.-exp(-pow(distance(vW,uEye)*uFog,1.6));gl_FragColor=vec4(pow(mix(k,uHor,f*.6),vec3(1./2.2)),1.);}",{},{polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4})),Ss.frustumCulled=!1,Ss.renderOrder=4,yt.scene.add(Ss)}function Mb(){let i="varying vec3 vW;varying vec3 vC;",t="attribute vec3 color;"+i+"void main(){vW=position;vC=color;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",e=i+"void main(){clipit(vW);vec3 n=normalize(cross(dFdx(vW),dFdy(vW)));vec3 V=normalize(uEye-vW);if(dot(n,V)<0.)n=-n;vec2 L=lightAt(vW);vec3 a=vC;if(vC.r<.2){vec2 b=n.y>.5||n.y<-.5?vW.xz:vec2(dot(vW.xz,vec2(-n.z,n.x)),vW.y);a=vec3(.30,.22,.17)*(.8+.4*h1(floor(b/vec2(.22,.07))));}vec3 c=shade(a,n,vW,max(L.r,.35),L.g)+(vC.r<.2?a*vec3(1.,.72,.42)*.42:vec3(0.));gl_FragColor=vec4(tone(fogit(c,vW)),1.);}",n=(s,r,o,a)=>{let l=new ze;l.setAttribute("position",new ne(s,3)),l.setAttribute("color",new ne(r,3)),l.setIndex(o);let c=new Xe(l,yt.mat(t,e,{},a));return c.frustumCulled=!1,c.renderOrder=3,yt.scene.add(c),c};{let s=[],r=[],o=[];for(let a of Kn.trams){let l=[];for(let c=0;c<a.length;c+=2){let h=[a[c]/10,a[c+1]/10],u=l[l.length-1];if(u){let d=Math.ceil(Math.hypot(h[0]-u[0],h[1]-u[1])/8);for(let p=1;p<=d;p++)l.push([u[0]+(h[0]-u[0])*p/d,u[1]+(h[1]-u[1])*p/d])}else l.push(h)}for(let c of[-.72,.72]){let h=s.length/3;l.forEach((u,d)=>{let p=l[Math.max(0,d-1)],m=l[Math.min(l.length-1,d+1)],y=m[0]-p[0],x=m[1]-p[1],_=Math.hypot(y,x)||1,S=-x/_,R=y/_;for(let w of[-.03,.03]){let C=u[0]+S*(c+w),v=u[1]+R*(c+w);s.push(C,yt.terr(C,v)+.075,v),r.push(.3,.3,.31)}if(d){let w=h+d*2;o.push(w-2,w-1,w,w-1,w+1,w)}})}}yt.ST.rails=n(s,r,o,{polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2})}{let s=[],r=[],o=[],a=(l,c,h,u,d)=>{let p=s.length/3;s.push(...l,...c,...h,...u);for(let m=0;m<4;m++)r.push(...d);o.push(p,p+1,p+2,p,p+2,p+3)};for(let[l,c]of Kn.pas){let h=[];for(let y=0;y<l.length;y+=2)h.push([l[y]/10,l[y+1]/10]);let u=h.map((y,x)=>{let _=h[Math.max(0,x-1)],S=h[Math.min(h.length-1,x+1)],R=S[0]-_[0],w=S[1]-_[1],C=Math.hypot(R,w)||1,v=c/2-.02;return[[y[0]-w/C*v,y[1]+R/C*v],[y[0]+w/C*v,y[1]-R/C*v],yt.terr(y[0],y[1])]}),d=[.1,.1,.1],p=[.33,.27,.23],m=3.26;for(let y=1;y<u.length;y++){let[x,_,S]=u[y-1],[R,w,C]=u[y];a([x[0],S,x[1]],[R[0],C,R[1]],[R[0],C+m,R[1]],[x[0],S+m,x[1]],d),a([_[0],S,_[1]],[w[0],C,w[1]],[w[0],C+m,w[1]],[_[0],S+m,_[1]],d),a([x[0],S+m,x[1]],[R[0],C+m,R[1]],[w[0],C+m,w[1]],[_[0],S+m,_[1]],d),a([x[0],S+.03,x[1]],[R[0],C+.03,R[1]],[w[0],C+.03,w[1]],[_[0],S+.03,_[1]],p)}}n(s,r,o)}for(let s=0;s<14;s++){let r=Re("div","poi");Nn("#tags").appendChild(r),js.push(r)}for(let s=0;s<16;s++){let r=Re("div","num");Nn("#tags").appendChild(r),Hr.push(r)}for(let s in Kn.hn){let r=Kn.hn[s];for(let o=0;o<r.length;o+=3){let a=r[o+1]/10,l=r[o+2]/10,c="n"+(a/50|0)+","+(l/50|0),h=ws.get(c);h||ws.set(c,h=[]),h.push([r[o],a,l])}}}function mf(i,t,e,n=""){let s=[],r=Math.ceil(e/50);for(let o=-r;o<=r;o++)for(let a=-r;a<=r;a++){let l=ws.get(n+((i/50|0)+o)+","+((t/50|0)+a));l&&s.push(...l)}return s}var Vr=new B;function cf(i,t,e,n,s,r){return Vr.set(t,e,n).project(yt.cam),Vr.z>1||Math.abs(Vr.x)>1||Math.abs(Vr.y)>.95?null:[(Vr.x*.5+.5)*s,(-Vr.y*.5+.5)*r]}function Tf(i){let t=yt.P,e=innerWidth,n=innerHeight,s=c=>{c._o&&(c.style.opacity=0,c._o=0)},r=(c,h,u=1)=>{c.style.transform=`translate(-50%,-100%) translate(${h[0]|0}px,${h[1]|0}px)`,c._o!=u&&(c.style.opacity=u,c._o=u)};for(let c of pf){let h=Math.hypot(c.x-t.x,c.z-t.z),u=!i&&h<(t.fly||Oe&&Oe.air?2500:600)&&cf(c.e,c.x,c.y,c.z,e,n);u?r(c.e,u):s(c.e)}if(Wr=[],i||t.y-yt.terr(t.x,t.z)>45){js.forEach(s),Hr.forEach(s);return}let o=[];for(let c of mf(t.x,t.z,90)){if(!kn[ia[c.c][0]])continue;let h=Math.hypot(c.x-t.x,c.z-t.z);h>(c.c==6?90:42)||h<1.5||o.push([h,c])}o.sort((c,h)=>c[0]-h[0]);let a=[],l=0;for(let[c,h]of o){if(l>=js.length)break;let u=yt.terr(h.x,h.z)+(h.c==6?3.4:2.9),d=cf(0,h.x,u,h.z,e,n);if(!d)continue;let p=h.n.length*7+30;if(a.some(y=>Math.abs(y[0]-d[0])<(y[2]+p)/2&&Math.abs(y[1]-d[1])<24)||!Gm(h.x,h.z,c))continue;a.push([d[0],d[1],p]);let m=js[l++];m._p!=h&&(m._p=h,m.className="poi k"+h.c,m.textContent=h.n,h.l&&h.l.length&&m.appendChild(Re("span","",h.l.join("  ")))),r(m,d),Wr.push([h,d,c,m])}for(;l<js.length;l++)s(js[l]);if(l=0,kn.num){let c=[];for(let u of mf(t.x,t.z,26,"n")){let d=Math.hypot(u[1]-t.x,u[2]-t.z);d<26&&c.push([d,u])}c.sort((u,d)=>u[0]-d[0]);let h=[];for(let[u,d]of c){if(l>=Hr.length)break;let p=cf(0,d[1],yt.terr(d[1],d[2])+1.9,d[2],e,n);if(!p||h.some(y=>Math.abs(y[0]-p[0])<30&&Math.abs(y[1]-p[1])<20)||!Gm(d[1],d[2],u))continue;h.push(p);let m=Hr[l++];m._n!=d[0]&&(m._n=d[0],m.textContent=d[0]),r(m,p)}}for(;l<Hr.length;l++)s(Hr[l])}function Gm(i,t,e){let n=yt.P,s=Math.ceil(e/1.2),r=0;for(let o=1;o<s;o++){let a=o/s;if(yt.cell(n.x+(i-n.x)*a,n.z+(t-n.z)*a)==1&&(r+=e/s,r>9))return!1}return!0}function Af(){let i=null,t=1e9;for(let[e,n,s]of Wr){let r=Math.abs(n[0]-innerWidth/2)+Math.abs(n[1]-innerHeight/2)*.6+s*6;s<30&&r<t&&Math.abs(n[0]-innerWidth/2)<innerWidth*.22&&(t=r,i=e)}return i}var Ef=i=>[i.n,i.k+(i.l&&i.l.length?", line "+i.l.join(", "):""),[i.a,i.o?"Outdoor seating":"",i.h?"Hours: "+i.h.replace(/;\s*/g,"; ").replace(/\bPH off\b/,"closed on public holidays"):""].filter(Boolean).join(`
`)||"No more details on the map."],Cf=(i,t)=>zc(i,t);function gf(i){let t=[],e=[],n=0;ri.forEach((s,r)=>{let o=n;for(let l of s.dirs)e.push([o+l.s,l]);let a=0;s.parts.forEach(l=>l.pts.forEach((c,h)=>{let u=t[t.length-1],d=u?Math.hypot(c[0]-u[0],c[1]-u[1]):0;(!u||d>.05)&&(n+=d,t.push([c[0],c[1],n,l.k==1]))})),e.push([n,{t:"Arrive at "+hn().stops[_e.seq[r+1]][2],stop:1}])}),Oe={pts:t,marks:e,len:n,s:0,air:i,sp:i?16:4,pause:!1,yo:0,po:0,k:0},yt.closeMenu(),yt.fade(()=>{let s=na(0),r=na(8);yt.P.yaw=Math.atan2(s[0]-r[0],s[1]-r[1]),yt.P.fly=!1,Oe.yaw=yt.P.yaw,oa(0,{lx:0,ly:0},1)}),document.body.classList.add("tour"),Vc()}function na(i){let t=Oe.pts;i=zi(i,0,Oe.len);let e=Oe.k;for(t[e][2]>i&&(e=0);e<t.length-2&&t[e+1][2]<i;)e++;Oe.k=e;let n=t[e],s=t[e+1]||n,r=(i-n[2])/(s[2]-n[2]||1);return[n[0]+(s[0]-n[0])*r,n[1]+(s[1]-n[1])*r,s[3]]}function oa(i,t,e){let n=yt.P,s=Oe;s.pause||(s.s=Math.min(s.len,s.s+i*ta[hn().pace][1]/3.6*s.sp*(1+(t.run||0)*2)));let r=na(s.s),o=na(s.s+(s.air?45:6+s.sp*.8)),a=s.s>=s.len-.5?s.yaw:Math.atan2(r[0]-o[0],r[1]-o[1]),l=(a-s.yaw+Math.PI*3)%(Math.PI*2)-Math.PI;s.yaw+=e?l:l*(1-Math.exp(-i*(s.air?1.6:2.2+s.sp*.2))),s.yo=(s.yo-t.lx*2.2*i)*(t.lx?1:Math.exp(-i*.9)),s.po=zi((s.po-t.ly*1.4*i)*(t.ly?1:Math.exp(-i*.9)),-1,1.1),n.yaw=s.yaw+s.yo,n.pitch=(s.air?-.62:-.03)+s.po;let c=yt.terr(r[0],r[1]);if(s.air){n.x=r[0]+Math.sin(s.yaw)*48,n.z=r[1]+Math.cos(s.yaw)*48;let h=c+52;n.y=e?h:n.y+(h-n.y)*(1-Math.exp(-i*2)),n.fly=!0}else{n.x=r[0],n.z=r[1];let h=r[2]?.9:c+.04;n.y=e?h:n.y+(h-n.y)*(1-Math.exp(-i*9)),n.fly=!1,n.vx=s.pause?0:1.2,n.vz=0,n.bob+=s.pause?0:i*2.2,n.ground=!0}((s.f=(s.f||0)+1)%8==0||e)&&Vc(),s.s>=s.len&&!s.pause&&(s.pause=!0,Vc())}function Vc(){let i=Oe,t=Nn("#tour");if(!i)return;let e=i.marks.find(a=>a[0]>i.s+1),n=[...i.marks].reverse().find(a=>a[0]<=i.s+1),s=i.len-i.s,r=e&&e[0]-i.s<Math.max(25,i.sp*6),o=r?i.marks[i.marks.indexOf(e)+1]:e;Nn("#tnow").textContent=i.s>=i.len?"You have arrived":r?e[1].t:n?n[1].t:"",Nn("#tnext").textContent=i.s>=i.len?"":o?`Then in ${es(o[0]-i.s)}: ${o[1].t}`:"",Nn("#tleft").textContent=`${es(s)} to go`,Nn("#tsp").textContent=i.pause?"Paused":i.sp+"\xD7 walking speed",Nn("#tbar i").style.width=i.s/i.len*100+"%"}function is(i){let t=Oe;if(!t)return;let e=[1,2,4,8,16,32];if(i=="pause"&&(t.s>=t.len&&(t.s=0,t.k=0),t.pause=!t.pause),i=="slow"&&(t.sp=e[Math.max(0,e.indexOf(t.sp)-1)]),i=="fast"&&(t.sp=e[Math.min(5,e.indexOf(t.sp)+1)]),i=="air"&&(t.air=!t.air,t.sp=t.air?16:4,t.yo=t.po=0,oa(0,{lx:0,ly:0},1)),i=="back"&&(t.s=Math.max(0,([...t.marks].reverse().find(n=>n[0]<t.s-6)||[0])[0]),t.k=0),i=="next"&&(t.s=(t.marks.find(n=>n[0]>t.s+3)||[t.len])[0]),i=="stop"){let n=na(t.s);Oe=null,document.body.classList.remove("tour"),yt.P.pitch=0,yt.place(n[0],n[1],null),yt.toast("Preview ended. Carry on from here");return}Vc()}var Sb={W:hn,add:sa,calc:En,get sum(){return _e},get legs(){return ri},get walks(){return Ye},shortest:Hm,places:()=>ki,search:i=>(Wc=i,Wm()),startTour:gf,show:()=>kn,R:of,shown:()=>Wr,setCur:i=>{Jn=i}};function $c(i){if(i.stops=i.stops.filter(n=>yt.inside(n[0],n[1])),!i.stops.length){yt.toast("That walk is outside this map");return}let t=JSON.stringify(i.stops),e=Ye.findIndex(n=>JSON.stringify(n.stops)==t);if(e>=0)Jn=e;else{let n=i.name,s=2;for(;Ye.some(r=>r.name==n);)n=i.name+" "+s++;i.name=n,Ye.length==1&&!Ye[0].stops.length&&(Ye=[]),Ye.push(i),Jn=Ye.length-1}En(),Un="walk",ln(),qm(),yt.toast(i.name+" is ready under Map, Walk")}function Zc(i,t){for(let[e,n]of Kn.pas)for(let s=0;s<e.length-2;s+=2){let r=e[s]/10,o=e[s+1]/10,a=e[s+2]/10-r,l=e[s+3]/10-o,c=zi(((i-r)*a+(t-o)*l)/(a*a+l*l||1),0,1);if(Math.hypot(r+a*c-i,o+l*c-t)<n/2+4)return!0}return!1}function Rf(i,t){for(let e of js){let n=e._o;e.classList.toggle("gone",!!i&&n&&e._p==i),e.classList.toggle("cand",!!t&&n&&e._p==t)}}var Pf=()=>Wr.map(i=>[i[0],i[1][0]]),If=i=>{let t=Wr.find(e=>i(e[3]));return t?t[0]:null};var qr=[.56,.51,.43],te=[.68,.64,.56],Te=[.34,.37,.4],wi=[.17,.18,.2],Km=[.24,.44,.37],Jc=[.36,.19,.14],Be=[.8,.55,.13],Es=[.045,.045,.05],zn=[.8,.8,.76],Kc=[.09,.2,.48],un=[.45,.44,.4],jc=(i,t)=>i/2/Math.cos(Math.PI/t);function jm(i,t,e,n){let s=[],r,o,a=[],l=v=>{let f=i.tw[v];return f?(s.length=0,o=e(f[0],f[1]),r=-f[2],f):null},c=(v,f,g)=>s.push([v,f,g]),h=(v,f)=>n(v,f[0],o,f[1],r,s.slice()),u=(v,f,g,M,b,A,I)=>{let P=new he(Math.max(.01,jc(M,b)),jc(g,b),f-v,b,1);c(P,A,t(0,(v+f)/2,0,1,1,1,I??Math.PI/b))},d=(v,f,g,M,b,A,I)=>{let P=new he(1,1,1,4,1).rotateY(Math.PI/4),U=P.attributes.position;for(let D=0;D<U.count;D++){let H=U.getY(D)>0,F=Math.sign(Math.round(U.getX(D)*10)),V=Math.sign(Math.round(U.getZ(D)*10));U.setXYZ(D,F*(H?g:v)/2,H?A:b,V*(H?M:f)/2)}c(P,I,t(0,0,0))},p=(v,f,g,M,b,A)=>{let I=v/f*Math.PI*2;c(b,A,new Gt().makeRotationY(I).multiply(t(0,M,g)))},m=(v,f,g,M,b,A=0,I=Es)=>{for(let P=0;P<v;P++)p(P+A,v,f,g+b/2,new Kt(M,b,.16),I),p(P+A,v,f,g+b,new he(M/2,M/2,.16,16).rotateX(Math.PI/2),I)},y=(v,f,g,M,b=0,A=Kc)=>{for(let I=0;I<v;I++){p(I+b,v,f,g,new he(M*1.1,M*1.1,.14,28).rotateX(Math.PI/2),Be),p(I+b,v,f+.06,g,new he(M,M,.14,28).rotateX(Math.PI/2),A);let P=A==Kc?Be:Es;p(I+b,v,f+.15,g+M*.33,new Kt(M*.1,M*.72,.05),P);let U=(I+b)/v*Math.PI*2;c(new Kt(M*.1,M*.55,.05),P,new Gt().makeRotationY(U).multiply(t(0,g,f+.15)).multiply(new Gt().makeRotationZ(-2.1)).multiply(t(0,M*.24,0)))}},x=(v,f,g,M,b,A,I=.5)=>{for(let P=0;P<v;P++){let U=(P+I)/v*Math.PI*2;c(new he(b,b*1.1,M-g,8),A,t(Math.sin(U)*f,(g+M)/2,Math.cos(U)*f))}},_=(v,f,g=28)=>c(new Uo(v.map(M=>new rt(M[0],M[1])),g),f,t(0,0,0)),S=(v,f,g,M,b,A=16)=>{let I=f-v;_([[g*.82,v],[g,v+I*.18],[g*.97,v+I*.34],[g*.72,v+I*.56],[g*.42,v+I*.76],[M,f]],b,A)},R=(v,f,g=1)=>{c(new he(.05*g,.11*g,f-v,6),Te,t(0,(v+f)/2,0)),c(new Ln(.38*g,12,8),Be,t(0,v+(f-v)*.35,0)),c(new Kt(1.1*g,.5*g,.07),Be,t(.1,f-.1,0))},w=(v,f,g,M=te)=>{u(f,f+.25,v,v,g,M),u(f+.85,f+1.05,v,v,g,M);let b=jc(v,g)*.965,A=g*4;for(let I=0;I<g;I++)for(let P=0;P<4;P++){let U=(I+.5)/g*6.2832,D=(I+1.5)/g*6.2832,H=P/4;c(new Kt(.14,.7,.14),M,t(Math.sin(U)*b*(1-H)+Math.sin(D)*b*H,f+.55,Math.cos(U)*b*(1-H)+Math.cos(D)*b*H))}},C;if(C=l("wester")){u(39.6,40.7,12.4,12.4,4,te),w(12,40.7,4),u(40.5,51.4,9.4,9.4,4,qr);for(let v of[-1,1])for(let f of[-1,1])c(new he(.55,.6,10.3,12),te,t(v*4.85,45.9,f*4.85));m(4,4.72,41.8,3.3,6.4),u(51.2,52.3,11.2,11.2,4,te),w(10.6,52.3,4),u(52.2,62.6,7.9,7.7,4,un);for(let v of[-1,1])for(let f of[-1,1])c(new he(.42,.46,9.2,10),te,t(v*4.1,57,f*4.1));y(4,3.98,60,1.75),m(4,3.96,53.2,2.4,3.6),u(62.4,63.6,9.2,9.2,4,Te),u(63.6,65,7.6,6,8,Te),u(64.5,71.4,4.7,4.6,8,un),x(8,2.85,64.8,71.2,.24,te),m(8,2.36,65.6,1.1,3.6),u(71.2,72.2,6.6,6.4,8,Te),u(72.2,73.4,5.4,3.6,8,Te),u(73,77.2,2.7,2.7,8,un),x(8,1.6,73.2,77.2,.14,te),u(77.1,77.6,4.1,4.1,8,Be),_([[1.75,77.6],[2.35,78.6],[2.5,79.6],[2.2,80.7],[1.4,81.6],[.4,82.1]],Kc,24);for(let v=0;v<8;v++){let f=v*Math.PI/4;for(let[g,M]of[[2.2,78.3],[2.55,79.5],[2.25,80.7],[1.4,81.6]])c(new Ln(.2,8,6),Be,t(Math.sin(f)*g,M,Math.cos(f)*g))}c(new Ln(.62,14,10),Be,t(0,82.6,0)),R(82.8,86.6,1.1),h("wester",C)}(C=l("oude"))&&(u(29.7,30.7,10.6,10.6,4,te),w(10,30.7,4),u(30.5,40.6,7.7,7.5,8,qr),m(8,3.86,31.6,1.5,4.2),y(4,3.95,38.6,1.35),u(40.4,41.3,8.9,8.9,8,te),u(41.3,43.4,8,5.6,8,Te),u(43.2,49.4,4,4,8,un),x(8,2.55,43.4,49.4,.24,te),m(8,2.03,43.8,1,3.4),u(49.2,49.9,6.2,6.2,8,Te),S(49.9,54.6,2.75,1,Te),u(54.4,58.6,1.9,1.8,8,un),x(8,1.2,54.6,58.6,.1,te),u(58.5,58.9,2.9,2.9,8,Te),S(58.9,61.8,1.25,.2,Te),R(61.6,67),h("oude",C));for(let v of["nic1","nic2"])if(C=l(v)){u(32.6,33.4,6.9,6.9,4,te);for(let f=0;f<4;f++){let g=new he(.01,2.2,3.4,4).rotateY(Math.PI/4);g.scale(1,1,.35),p(f,4,2.9,35,g,Jc),p(f,4,3.55,34.2,new he(.75,.75,.1,16).rotateX(Math.PI/2),Es)}u(33.4,37,6.4,5.2,4,wi),u(36.6,50.4,5.3,.25,8,wi);for(let f of[-1,1])for(let g of[-1,1])u(33.4,38,0,0,4,wi);c(new Ln(.3,8,6),Be,t(0,50.6,0)),c(new Kt(.14,2.4,.14),Be,t(0,51.8,0)),c(new Kt(1.1,.14,.14),Be,t(0,52.2,0)),h(v,C)}if(C=l("nicd")){u(36.4,37.4,14.6,14.6,8,te),_([[6.7,37.3],[6.9,38.4],[6.65,40.6],[5.9,43],[4.6,45.2],[2.9,46.9],[1.9,47.5]],wi,8);for(let v=0;v<8;v++){let f=v/8*6.2832;for(let[g,M]of[[6.8,39.2],[6.1,42.4],[4.4,45.4]])c(new Ln(.2,6,5),Be,t(Math.sin(f)*g,M,Math.cos(f)*g))}m(8,6.55,38.6,1.1,1.2,.5),u(47.3,48,4.6,4.6,8,te),u(47.8,51.6,2.8,2.7,8,qr),m(8,1.42,48.3,.7,1.9),x(8,1.75,48,51.6,.14,te),u(51.5,52,4.2,4.2,8,te),S(52,55,1.7,.2,wi,8),c(new Ln(.42,10,8),Be,t(0,55.3,0)),c(new Kt(.2,2.9,.2),Be,t(0,57,0)),c(new Kt(1.5,.2,.2),Be,t(0,57.5,0)),h("nicd",C)}for(let v of["cs1","cs2"])if(C=l(v)){let f=C[3],g=C[4];d(f+.9,g+.9,f+.9,g+.9,25.5,26.4,te),d(f+.7,g+.7,f*.42,g*.3,26.4,33.6,wi),d(f*.42+.3,g*.3+.3,f*.42+.3,g*.3+.3,33.5,33.9,Be);for(let M of[-1,1]){c(new he(.05,.16,2.4,6),Be,t(M*f*.19,35,0));for(let b of[-1,1])c(new he(.02,.5,2.6,8),wi,t(M*(f/2+.1),27.6,b*(g/2+.1)))}for(let M=0;M<4;M++){let b=(M%2?f:g)/2+.12;y(1,0,0,.001),s.splice(-4);let A=M*Math.PI/2,I=new Gt().makeRotationY(A);for(let[P,U,D]of[[2.25,0,Be],[2.02,.08,v=="cs1"?[.88,.87,.82]:[.88,.87,.82]]])c(new he(P,P,.16,32).rotateX(Math.PI/2),D,I.clone().multiply(t(0,21.6,b+U)));for(let[P,U]of[[1.6,.4],[1.15,-1.9]])c(new Kt(.16,P,.06),Es,I.clone().multiply(t(0,21.6,b+.2)).multiply(new Gt().makeRotationZ(U)).multiply(t(0,P*.42,0)))}h(v,C)}for(let v of["rij1","rij2"])if(C=l(v)){let f=C[3],g=C[4];d(f+.9,g+.9,f+.9,g+.9,33.4,34.3,te),d(f+.6,g+.6,f*.42,g*.1,34.3,50,wi),d(f*.42+.3,.7,f*.42+.3,.7,49.8,50.4,Be);for(let M of[-1,1]){c(new he(.05,.22,4.2,6),Be,t(M*f*.21,52.3,0)),c(new Ln(.3,8,6),Be,t(M*f*.21,52,0));for(let b of[-1,1]){let A=new he(.02,1.5,3,4).rotateY(Math.PI/4);c(new Kt(1.7,2.4,1.2),te,t(M*f*.2,36.4,b*(g/2-.55))),c(A,wi,t(M*f*.2,38.9,b*(g/2-.55),.85,.8,.7)),c(new Kt(.9,1.4,.1),Es,t(M*f*.2,36.5,b*(g/2+.08))),c(new he(.02,.75,4.4,8),wi,t(M*(f/2),36.4,b*(g/2)))}}h(v,C)}for(let v of["rijs1","rijs2","rijs3","rijs4"])if(C=l(v)){let f=C[3],g=C[4];d(f+.7,g+.7,f+.7,g+.7,30.4,31.2,te),d(f+.5,g+.5,f*.32,g*.08,31.2,42,wi),d(f*.32+.2,.5,f*.32+.2,.5,41.9,42.3,Be);for(let M of[-1,1])c(new he(.04,.16,2.6,6),Be,t(M*f*.16,43.4,0));h(v,C)}if(C=l("paleis")){u(29.8,33,10.6,10.6,4,qr),u(33,33.8,11.4,11.4,8,te),u(33.6,40.4,7.4,7.4,8,qr),m(8,3.75,34.4,1.6,3.8),x(16,4.7,33.8,40.3,.34,te),u(40.2,41.3,11,11,16,te),_([[5,41.2],[4.95,42.4],[4.4,44.3],[3.3,46],[1.9,47.1],[1.4,47.3]],Te,32);for(let g=0;g<8;g++){let M=g*Math.PI/4;c(new he(.55,.55,.3,14).rotateX(Math.PI/2),Es,new Gt().makeRotationY(M).multiply(t(0,43.2,4.72)))}u(47.2,47.7,3.6,3.6,8,te),u(47.6,50.6,2,2,8,un),x(8,1.3,47.7,50.6,.12,te),u(50.5,50.9,3.2,3.2,8,te),S(50.9,52.8,1.2,.15,Te),c(new he(.05,.1,2.6,6),Te,t(0,53.6,0));let v=new Kt(2,.45,.5,6,1,1),f=v.attributes.position;for(let g=0;g<f.count;g++){let M=f.getX(g);f.setY(g,f.getY(g)+M*M*.28),f.setZ(g,f.getZ(g)*(1-.5*Math.abs(M)))}c(v,Be,t(0,55,0));for(let g of[-.5,.15,.7])c(new Kt(.06,1.6-Math.abs(g-.15)*.6,.06),Be,t(g,55.9,0));for(let g of[-.5,.15])c(new Kt(.5,.55,.05),Be,t(g,56.1,0));h("paleis",C)}if((C=l("munt"))&&(u(13,13.9,6.6,6.6,8,te),w(6.2,13.9,8),u(13.6,19.6,4.8,4.7,8,Jc),m(8,2.43,14.2,.9,1.8),y(4,2.5,17.7,1.25,0,Kc),u(19.4,20.2,6,6,8,te),u(20.2,21.2,5.2,4,8,Te),u(21,26.2,2.6,2.6,8,un),x(8,1.75,21.2,26.2,.2,te),u(26,26.6,4.6,4.6,8,Te),S(26.6,29.4,1.95,.8,Te),u(29.2,32,1.4,1.4,8,un),x(8,.92,29.4,32,.09,te),u(31.9,32.3,2.3,2.3,8,Te),S(32.3,36,.95,.1,Te),R(35.6,40.5,.9),h("munt",C)),(C=l("montel"))&&(u(20.4,21.3,10.8,10.8,8,te),w(10.4,21.3,8),u(21.1,27,7,6.9,8,Jc),m(8,3.52,21.8,1.2,2.2),y(4,3.6,25.5,1.3),u(26.8,27.6,8.2,8.2,8,te),u(27.6,29,7.2,5,8,Te),u(28.8,33.6,3.4,3.4,8,un),x(8,2.25,29,33.6,.22,te),u(33.4,34,5.4,5.4,8,Te),S(34,37.2,2.3,.8,Te),u(37,39.6,1.5,1.5,8,un),x(8,.95,37.2,39.6,.09,te),u(39.5,39.9,2.4,2.4,8,Te),S(39.9,42.6,1,.12,Te),R(42.2,46.5,.9),h("montel",C)),C=l("luther")){u(21.4,22.4,26.6,26.6,24,te),_([[12.7,22.3],[12.6,24],[11.9,26.6],[10.4,29.2],[8.1,31.6],[5.4,33.5],[3.2,34.4]],Km,48);for(let v=0;v<24;v++){let f=v/24*6.2832;for(let[g,M,b,A]of[[12.72,22.5,11.95,26.6],[11.95,26.6,8.15,31.6],[8.15,31.6,3.3,34.4]]){let I=b-g,P=A-M,U=Math.hypot(I,P);c(new Kt(.22,U,.18),[.3,.52,.44],new Gt().makeRotationY(f).multiply(t(0,(M+A)/2,(g+b)/2+.03)).multiply(new Gt().makeRotationX(Math.atan2(I,P))))}}u(34.2,35.2,7,7,8,te),u(35,40.6,4.6,4.6,8,un),m(8,2.33,35.6,1.3,3),x(8,2.85,35.2,40.6,.22,te),u(40.4,41.2,6.8,6.8,8,te),_([[2.9,41.1],[2.7,42.3],[1.7,43.6],[.3,44.4]],Km,24),R(44.2,47.4,1),h("luther",C)}if(C=l("zuider")){u(30.4,31.4,11.4,11.4,4,te),w(10.9,31.4,4),u(31.2,40.6,7.9,7.9,4,qr);for(let v of[-1,1])for(let f of[-1,1])c(new he(.5,.55,8.9,12),te,t(v*4.3,36,f*4.3));m(4,3.97,32.4,2.9,5),u(40.4,41.5,9.8,9.8,4,te),u(41.4,47,6.2,6.2,4,un),y(4,3.12,44.4,1.8),u(46.8,47.7,7.6,7.6,4,Te),u(47.7,48.8,6,4.6,8,Te),u(48.6,54,3.1,3.1,8,un),x(8,2.05,48.8,54,.22,te),u(53.8,54.4,5,5,8,Te),S(54.4,58,2.1,.6,Te),u(57.8,60.4,1.1,1.1,8,un),S(60.2,63.4,.95,.12,Te),R(63,68,1),h("zuider",C)}if(C=l("gooyer")){r=.62;let v=[.17,.23,.16];u(-1.5,7.2,11.2,10.6,8,Jc),m(4,5.35,.1,1.9,2.4,0,v);for(let g=0;g<8;g++)p(g,8,5.32,4.4,new Kt(1,1.5,.12),te);u(7.1,7.4,16.4,16.4,8,un),u(8.25,8.4,16.3,16.3,8,zn),s.pop();for(let g=0;g<8;g++){let M=(g+.5)/8*6.2832,b=(g+1.5)/8*6.2832,A=jc(16.2,8),I=Math.sin(M)*A,P=Math.cos(M)*A,U=Math.sin(b)*A,D=Math.cos(b)*A,H=Math.hypot(U-I,D-P),F=Math.atan2(-(D-P),U-I);for(let V of[7.85,8.35])c(new Kt(H,.09,.09),zn,t((I+U)/2,V,(P+D)/2,1,1,1,F));c(new Kt(.12,1.1,.12),zn,t(I,7.9,P)),c(new Kt(.18,4.4,.18),un,new Gt().makeTranslation(I*.84,5.3,P*.84).multiply(new Gt().makeRotationFromEuler(new qn(P*.075,0,-I*.075))))}u(7.3,20.2,9.8,6,8,v);for(let g of[11,15.4])for(let M=0;M<4;M++)p(M,4,g==11?4.45:3.8,g,new Kt(.8,1.2,.12),zn);u(20,20.6,6.7,6.7,16,zn);let f=new Ln(1,18,10,0,6.2832,0,1.62);c(f,[.23,.19,.13],t(0,20.5,-.2,3.25,3.6,4.1)),c(new he(.38,.38,2.6,10).rotateX(Math.PI/2),Es,t(0,22,4.3));for(let g=0;g<4;g++){let M=new Gt().makeTranslation(0,22,5.45).multiply(new Gt().makeRotationZ(g*Math.PI/2+.42)),b=(A,I,P,U,D)=>c(A,I,M.clone().multiply(t(P,U,D)));b(new Kt(.34,13.3,.3),[.42,.12,.09],0,6.65,0);for(let A=0;A<16;A++)b(new Kt(2.1,.07,.07),un,.95,2.2+A*.72,.02);for(let A of[.75,1.35,1.98])b(new Kt(.07,10.9,.07),un,A,7.6,.02);b(new Kt(.5,11,.05),[.62,.6,.54],-.35,7.6,0)}for(let g of[-1,1])c(new Kt(.2,15,.2),zn,new Gt().makeTranslation(g*1.4,14.6,-6.6).multiply(new Gt().makeRotationX(.36)));h("gooyer",C)}if(C=l("magere")){for(let v of[-1,1]){let f=v*8.2;for(let g of[-1,1])c(new Kt(.5,7.6,.5),zn,t(f,3.8,g*3.1)),c(new Kt(.24,3,.24),zn,new Gt().makeTranslation(f+v*.9,6.1,g*3.1).multiply(new Gt().makeRotationZ(-v*.7))),c(new Kt(13.6,.44,.32),zn,new Gt().makeTranslation(f-v*.6,8,g*2.45).multiply(new Gt().makeRotationZ(0))),c(new Kt(.07,7.4,.07),Es,t(f-v*7.1,4.2,g*2.45));c(new Kt(.44,.5,7.2),zn,t(f,7.45,0)),c(new Kt(.3,.34,5.1),zn,t(f-v*7.1,8,0)),c(new Kt(1.5,.75,5.3),zn,t(f+v*5.4,8,0)),c(new Kt(.2,.24,5),zn,t(f-v*3.4,8,0));for(let g=0;g<9;g++)c(new Ln(.12,6,5),[.94,.86,.62],t(f,7.05,-2.8+g*.7))}for(let v of[-1,1])for(let f of[-1,1])c(new Kt(26,.1,.1),zn,t(f*13.4,1.15,v*4.1));h("magere",C)}}function Qm(i){let t=(n,s,r,o,a)=>[new Kt(n,s,r),o,a],e=[t(1,1.05,1,[1,.4,.4],i(0,-.42,0)),t(1.005,.12,1.03,[.5,.46,.4],i(0,.1,0)),t(.86,2.25,.84,[.2,1,.2],i(-.02,1.25,0)),t(.9,.12,.92,[.16,.16,.17],i(-.02,2.42,0)),t(.1,.35,.4,[.25,.22,.2],i(.18,2.6,.08))];for(let n of[-1,1])for(let s=0;s<5;s++){let r=-.36+s*.17;if(s==3&&n==1){e.push(t(.055,1.75,.012,[.3,.1,.07],i(r,1.05,n*.424)));continue}e.push(t(.115,1,.01,[.72,.7,.64],i(r,1.45,n*.423)),t(.1,.86,.012,[.2,.2,1],i(r,1.45,n*.425)))}return e.push(t(.012,1,.5,[.2,.2,1],i(.412,1.4,0))),e}var Ge=i=>document.querySelector(i),Yr=document.body.classList,Uf=(i,t,e)=>Math.min(e,Math.max(t,i)),Gi=(i,t)=>{try{if(t===void 0)return localStorage.getItem(i);localStorage.setItem(i,t)}catch{return null}},ye={sx:0,sy:0,run:0,dx:0,dy:0,up:0,dn:0},oi=null,ai=null,Qs=null,e0=()=>!!ai&&ai.far;function $r(i){Yr.contains("tch")!=i&&(Yr.toggle("tch",i),i||(oi=ai=null,ye.sx=ye.sy=ye.run=ye.up=ye.dn=0,n0()),Qs.changed(i))}var n0=()=>{let i=Ge("#base");i.style.left=i.style.top="",i.classList.remove("on","run"),Ge("#knob").style.transform="translate(-50%,-50%)"};function t0(i){Yr.toggle("bare",i),Gi("ams-bare",i?"1":"0"),Ge("#eye").setAttribute("aria-label",i?"Show the controls":"Hide the controls")}var Df=i=>{Ge("#help").classList.toggle("on",i),i||Gi("ams-help","1")};function i0(i){Qs=i;let t=Ge("#pad"),e=Ge("#base"),n=Ge("#knob");t0(Gi("ams-bare")=="1"),i.phone&&(Yr.add("phone"),$r(!0),!Gi("ams-help")&&!i.quiet&&Df(!0)),addEventListener("pointerdown",o=>{o.pointerType=="touch"?$r(!0):o.pointerType=="mouse"&&!i.phone&&$r(!1)},!0),t.addEventListener("pointerdown",o=>{o.preventDefault(),t.setPointerCapture(o.pointerId);let a={id:o.pointerId,x:o.clientX,y:o.clientY,x0:o.clientX,y0:o.clientY,t:performance.now(),far:!1};o.clientX<innerWidth*.42&&o.clientY>innerHeight*.35&&!oi&&!i.touring()?oi=a:ai||(ai=a)}),t.addEventListener("pointermove",o=>{let a=oi&&o.pointerId==oi.id?oi:ai&&o.pointerId==ai.id?ai:null;if(!a)return;let l=o.clientX-a.x0,c=o.clientY-a.y0,h=Math.hypot(l,c);if(!a.far&&h>9&&(a.far=!0,a==oi?(e.style.left=a.x0+"px",e.style.top=a.y0+"px",e.classList.add("on")):(a.x=o.clientX,a.y=o.clientY)),!!a.far)if(a==oi){let d=Math.min(h,70.2),p=h?d/h:0,m=Uf((h-6)/46,0,1);ye.sx=l/h*m,ye.sy=c/h*m,ye.run=Uf((h-52)/(52*.35),0,1),n.style.transform=`translate(calc(-50% + ${l*p}px),calc(-50% + ${c*p}px))`,e.classList.toggle("run",ye.run>.3)}else ye.dx+=o.clientX-a.x,ye.dy+=o.clientY-a.y,a.x=o.clientX,a.y=o.clientY});let s=o=>{let a=oi&&o.pointerId==oi.id,l=a?oi:ai&&o.pointerId==ai.id?ai:null;l&&(a?(oi=null,ye.sx=ye.sy=ye.run=0,n0()):ai=null,!l.far&&o.type=="pointerup"&&performance.now()-l.t<350&&i.tap(l.x0,l.y0))};t.addEventListener("pointerup",s),t.addEventListener("pointercancel",s);let r=(o,a)=>{let l=Ge(o);l.addEventListener("pointerdown",c=>{c.preventDefault(),l.setPointerCapture(c.pointerId),a(1)});for(let c of["pointerup","pointercancel","lostpointercapture"])l.addEventListener(c,()=>a(0))};r("#tup",o=>ye.up=o),r("#tdn",o=>ye.dn=o),Ge("#tfly").onclick=()=>i.fly(),Ge("#near").onclick=()=>i.info(),Ge("#card").onclick=()=>i.info(),Ge("#eye").onclick=()=>t0(!Yr.contains("bare")),Ge("#thelp").onclick=()=>Df(!0),Ge("#helpx").onclick=()=>Df(!1);for(let o of["gesturestart","gesturechange","dblclick"])document.addEventListener(o,a=>a.preventDefault(),{passive:!1});document.addEventListener("contextmenu",o=>{Yr.contains("tch")&&o.preventDefault()}),Nf("1"),addEventListener("pagehide",()=>Nf("0")),document.addEventListener("visibilitychange",()=>Nf(document.hidden?"0":"1")),Ge("#repx").onclick=()=>Ge("#repbox").classList.remove("on"),Ge("#repc").onclick=async()=>{let o=Ge("#rep").textContent;try{await navigator.clipboard.writeText(o),Ge("#repc").textContent="Copied"}catch{let l=document.createRange();l.selectNodeContents(Ge("#rep"));let c=getSelection();c.removeAllRanges(),c.addRange(l),Ge("#repc").textContent="Press and hold to copy"}setTimeout(()=>Ge("#repc").textContent="Copy",2500)}}function s0(i,t,e,n,s){(ye.sx||ye.sy)&&(t.mx=ye.sx,t.my=ye.sy,t.run=Math.max(t.run,ye.run)),ye.up&&(t.up=1),ye.dn&&(t.dn=1),(ye.dx||ye.dy)&&(n?(t.lx=ye.dx*.0058/2.2/Math.max(e,.008),t.ly=ye.dy*.0058/1.4/Math.max(e,.008)):(i.yaw+=ye.dx*.0058,i.pitch=Uf(i.pitch+ye.dy*.0058*(s?-1:1),-1.5,1.5)),ye.dx=ye.dy=0)}var Je={t:0,n:0,slow:0,worst:0,fps:[],crash:+(Gi("ams-crash")||0)},Ff="",Nf=i=>Gi("ams-run",i);Gi("ams-run")=="1"&&(Je.crash++,Gi("ams-crash",Je.crash),Ff=Gi("ams-last")||"");function r0(i){if(i>1e3){Je.t=Je.n=0;return}if(Je.t+=i,Je.n++,i>50&&Je.slow++,Je.worst=Math.max(Je.worst,i),Je.t>1e3){Je.fps.push(Math.round(Je.n*1e3/Je.t)),Je.fps.length>1800&&Je.fps.shift(),Je.t=Je.n=0;let t=Qs.now();Gi("ams-last",`${t.street}, ${t.fly?"flying":"walking"}, ${t.tiles} tiles, ${t.tris}M`)}}function o0(){let i=[...Je.fps].sort((n,s)=>n-s),t=Qs.stats(),e=n=>i.length?i[Math.floor((i.length-1)*n)]:"-";Ge("#rep").textContent=`Amsterdam ${Qs.build}, ${Qs.phone?"phone":"computer"} settings
Screen ${innerWidth}x${innerHeight} @${devicePixelRatio}, ${Qs.home?"own window":"browser tab"}
GPU ${t.gpu}
Load ${t.load}s
Speed: usual ${e(.5)} fps, low ${e(.05)} fps, worst frame ${Math.round(Je.worst)} ms, stutters ${Je.slow}, over ${i.length}s
Now: ${t.street}, ${t.fly?"flying":"walking"}, ${t.tris}M triangles, ${t.tiles} tiles, sharpness ${t.px}x, ${t.q}, reach ${t.dk}
Unexpected restarts: ${Je.crash}${Ff?" (last at "+Ff+")":""}
${navigator.userAgent}`,Ge("#repbox").classList.add("on")}var Hf={};Ra(Hf,{bring:()=>Gf,close:()=>ca,decode:()=>th,encode:()=>f0,gpx:()=>d0,link:()=>kf,received:()=>Vf,send:()=>zf});var Zr=function(i,t){let s=i,r=aa[t],o=null,a=0,l=null,c=[],h={},u=function(f,g){a=s*4+17,o=(function(M){let b=new Array(M);for(let A=0;A<M;A+=1){b[A]=new Array(M);for(let I=0;I<M;I+=1)b[A][I]=null}return b})(a),d(0,0),d(a-7,0),d(0,a-7),y(),m(),_(f,g),s>=7&&x(f),l==null&&(l=w(s,r,c)),S(l,g)},d=function(f,g){for(let M=-1;M<=7;M+=1)if(!(f+M<=-1||a<=f+M))for(let b=-1;b<=7;b+=1)g+b<=-1||a<=g+b||(0<=M&&M<=6&&(b==0||b==6)||0<=b&&b<=6&&(M==0||M==6)||2<=M&&M<=4&&2<=b&&b<=4?o[f+M][g+b]=!0:o[f+M][g+b]=!1)},p=function(){let f=0,g=0;for(let M=0;M<8;M+=1){u(!0,M);let b=Rs.getLostPoint(h);(M==0||f>b)&&(f=b,g=M)}return g},m=function(){for(let f=8;f<a-8;f+=1)o[f][6]==null&&(o[f][6]=f%2==0);for(let f=8;f<a-8;f+=1)o[6][f]==null&&(o[6][f]=f%2==0)},y=function(){let f=Rs.getPatternPosition(s);for(let g=0;g<f.length;g+=1)for(let M=0;M<f.length;M+=1){let b=f[g],A=f[M];if(o[b][A]==null)for(let I=-2;I<=2;I+=1)for(let P=-2;P<=2;P+=1)I==-2||I==2||P==-2||P==2||I==0&&P==0?o[b+I][A+P]=!0:o[b+I][A+P]=!1}},x=function(f){let g=Rs.getBCHTypeNumber(s);for(let M=0;M<18;M+=1){let b=!f&&(g>>M&1)==1;o[Math.floor(M/3)][M%3+a-8-3]=b}for(let M=0;M<18;M+=1){let b=!f&&(g>>M&1)==1;o[M%3+a-8-3][Math.floor(M/3)]=b}},_=function(f,g){let M=r<<3|g,b=Rs.getBCHTypeInfo(M);for(let A=0;A<15;A+=1){let I=!f&&(b>>A&1)==1;A<6?o[A][8]=I:A<8?o[A+1][8]=I:o[a-15+A][8]=I}for(let A=0;A<15;A+=1){let I=!f&&(b>>A&1)==1;A<8?o[8][a-A-1]=I:A<9?o[8][15-A-1+1]=I:o[8][15-A-1]=I}o[a-8][8]=!f},S=function(f,g){let M=-1,b=a-1,A=7,I=0,P=Rs.getMaskFunction(g);for(let U=a-1;U>0;U-=2)for(U==6&&(U-=1);;){for(let D=0;D<2;D+=1)if(o[b][U-D]==null){let H=!1;I<f.length&&(H=(f[I]>>>A&1)==1),P(b,U-D)&&(H=!H),o[b][U-D]=H,A-=1,A==-1&&(I+=1,A=7)}if(b+=M,b<0||a<=b){b-=M,M=-M;break}}},R=function(f,g){let M=0,b=0,A=0,I=new Array(g.length),P=new Array(g.length);for(let F=0;F<g.length;F+=1){let V=g[F].dataCount,G=g[F].totalCount-V;b=Math.max(b,V),A=Math.max(A,G),I[F]=new Array(V);for(let Tt=0;Tt<I[F].length;Tt+=1)I[F][Tt]=255&f.getBuffer()[Tt+M];M+=V;let q=Rs.getErrorCorrectPolynomial(G),lt=la(I[F],q.getLength()-1).mod(q);P[F]=new Array(q.getLength()-1);for(let Tt=0;Tt<P[F].length;Tt+=1){let Z=Tt+lt.getLength()-P[F].length;P[F][Tt]=Z>=0?lt.getAt(Z):0}}let U=0;for(let F=0;F<g.length;F+=1)U+=g[F].totalCount;let D=new Array(U),H=0;for(let F=0;F<b;F+=1)for(let V=0;V<g.length;V+=1)F<I[V].length&&(D[H]=I[V][F],H+=1);for(let F=0;F<A;F+=1)for(let V=0;V<g.length;V+=1)F<P[V].length&&(D[H]=P[V][F],H+=1);return D},w=function(f,g,M){let b=a0.getRSBlocks(f,g),A=l0();for(let P=0;P<M.length;P+=1){let U=M[P];A.put(U.getMode(),4),A.put(U.getLength(),Rs.getLengthInBits(U.getMode(),f)),U.write(A)}let I=0;for(let P=0;P<b.length;P+=1)I+=b[P].dataCount;if(A.getLengthInBits()>I*8)throw"code length overflow. ("+A.getLengthInBits()+">"+I*8+")";for(A.getLengthInBits()+4<=I*8&&A.put(0,4);A.getLengthInBits()%8!=0;)A.putBit(!1);for(;!(A.getLengthInBits()>=I*8||(A.put(236,8),A.getLengthInBits()>=I*8));)A.put(17,8);return R(A,b)};h.addData=function(f,g){g=g||"Byte";let M=null;switch(g){case"Numeric":M=Tb(f);break;case"Alphanumeric":M=Ab(f);break;case"Byte":M=Eb(f);break;case"Kanji":M=Cb(f);break;default:throw"mode:"+g}c.push(M),l=null},h.isDark=function(f,g){if(f<0||a<=f||g<0||a<=g)throw f+","+g;return o[f][g]},h.getModuleCount=function(){return a},h.make=function(){if(s<1){let f=1;for(;f<40;f++){let g=a0.getRSBlocks(f,r),M=l0();for(let A=0;A<c.length;A++){let I=c[A];M.put(I.getMode(),4),M.put(I.getLength(),Rs.getLengthInBits(I.getMode(),f)),I.write(M)}let b=0;for(let A=0;A<g.length;A++)b+=g[A].dataCount;if(M.getLengthInBits()<=b*8)break}s=f}u(!1,p())},h.createTableTag=function(f,g){f=f||2,g=typeof g>"u"?f*4:g;let M="";M+='<table style="',M+=" border-width: 0px; border-style: none;",M+=" border-collapse: collapse;",M+=" padding: 0px; margin: "+g+"px;",M+='">',M+="<tbody>";for(let b=0;b<h.getModuleCount();b+=1){M+="<tr>";for(let A=0;A<h.getModuleCount();A+=1)M+='<td style="',M+=" border-width: 0px; border-style: none;",M+=" border-collapse: collapse;",M+=" padding: 0px; margin: 0px;",M+=" width: "+f+"px;",M+=" height: "+f+"px;",M+=" background-color: ",M+=h.isDark(b,A)?"#000000":"#ffffff",M+=";",M+='"/>';M+="</tr>"}return M+="</tbody>",M+="</table>",M},h.createSvgTag=function(f,g,M,b){let A={};typeof arguments[0]=="object"&&(A=arguments[0],f=A.cellSize,g=A.margin,M=A.alt,b=A.title),f=f||2,g=typeof g>"u"?f*4:g,M=typeof M=="string"?{text:M}:M||{},M.text=M.text||null,M.id=M.text?M.id||"qrcode-description":null,b=typeof b=="string"?{text:b}:b||{},b.text=b.text||null,b.id=b.text?b.id||"qrcode-title":null;let I=h.getModuleCount()*f+g*2,P,U,D,H,F="",V;for(V="l"+f+",0 0,"+f+" -"+f+",0 0,-"+f+"z ",F+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',F+=A.scalable?"":' width="'+I+'px" height="'+I+'px"',F+=' viewBox="0 0 '+I+" "+I+'" ',F+=' preserveAspectRatio="xMinYMin meet"',F+=b.text||M.text?' role="img" aria-labelledby="'+C([b.id,M.id].join(" ").trim())+'"':"",F+=">",F+=b.text?'<title id="'+C(b.id)+'">'+C(b.text)+"</title>":"",F+=M.text?'<description id="'+C(M.id)+'">'+C(M.text)+"</description>":"",F+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',F+='<path d="',D=0;D<h.getModuleCount();D+=1)for(H=D*f+g,P=0;P<h.getModuleCount();P+=1)h.isDark(D,P)&&(U=P*f+g,F+="M"+U+","+H+V);return F+='" stroke="transparent" fill="black"/>',F+="</svg>",F},h.createDataURL=function(f,g){f=f||2,g=typeof g>"u"?f*4:g;let M=h.getModuleCount()*f+g*2,b=g,A=M-g;return Lb(M,M,function(I,P){if(b<=I&&I<A&&b<=P&&P<A){let U=Math.floor((I-b)/f),D=Math.floor((P-b)/f);return h.isDark(D,U)?0:1}else return 1})},h.createImgTag=function(f,g,M){f=f||2,g=typeof g>"u"?f*4:g;let b=h.getModuleCount()*f+g*2,A="";return A+="<img",A+=' src="',A+=h.createDataURL(f,g),A+='"',A+=' width="',A+=b,A+='"',A+=' height="',A+=b,A+='"',M&&(A+=' alt="',A+=C(M),A+='"'),A+="/>",A};let C=function(f){let g="";for(let M=0;M<f.length;M+=1){let b=f.charAt(M);switch(b){case"<":g+="&lt;";break;case">":g+="&gt;";break;case"&":g+="&amp;";break;case'"':g+="&quot;";break;default:g+=b;break}}return g},v=function(f){f=typeof f>"u"?2:f;let M=h.getModuleCount()*1+f*2,b=f,A=M-f,I,P,U,D,H,F={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},V={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},G="";for(I=0;I<M;I+=2){for(U=Math.floor((I-b)/1),D=Math.floor((I+1-b)/1),P=0;P<M;P+=1)H="\u2588",b<=P&&P<A&&b<=I&&I<A&&h.isDark(U,Math.floor((P-b)/1))&&(H=" "),b<=P&&P<A&&b<=I+1&&I+1<A&&h.isDark(D,Math.floor((P-b)/1))?H+=" ":H+="\u2588",G+=f<1&&I+1>=A?V[H]:F[H];G+=`
`}return M%2&&f>0?G.substring(0,G.length-M-1)+Array(M+1).join("\u2580"):G.substring(0,G.length-1)};return h.createASCII=function(f,g){if(f=f||1,f<2)return v(g);f-=1,g=typeof g>"u"?f*2:g;let M=h.getModuleCount()*f+g*2,b=g,A=M-g,I,P,U,D,H=Array(f+1).join("\u2588\u2588"),F=Array(f+1).join("  "),V="",G="";for(I=0;I<M;I+=1){for(U=Math.floor((I-b)/f),G="",P=0;P<M;P+=1)D=1,b<=P&&P<A&&b<=I&&I<A&&h.isDark(U,Math.floor((P-b)/f))&&(D=0),G+=D?H:F;for(U=0;U<f;U+=1)V+=G+`
`}return V.substring(0,V.length-1)},h.renderTo2dContext=function(f,g){g=g||2;let M=h.getModuleCount();for(let b=0;b<M;b++)for(let A=0;A<M;A++)f.fillStyle=h.isDark(b,A)?"black":"white",f.fillRect(A*g,b*g,g,g)},h};Zr.stringToBytes=function(i){let t=[];for(let e=0;e<i.length;e+=1){let n=i.charCodeAt(e);t.push(n&255)}return t};Zr.createStringToBytes=function(i,t){let e=(function(){let s=Pb(i),r=function(){let l=s.read();if(l==-1)throw"eof";return l},o=0,a={};for(;;){let l=s.read();if(l==-1)break;let c=r(),h=r(),u=r(),d=String.fromCharCode(l<<8|c),p=h<<8|u;a[d]=p,o+=1}if(o!=t)throw o+" != "+t;return a})(),n=63;return function(s){let r=[];for(let o=0;o<s.length;o+=1){let a=s.charCodeAt(o);if(a<128)r.push(a);else{let l=e[s.charAt(o)];typeof l=="number"?(l&255)==l?r.push(l):(r.push(l>>>8),r.push(l&255)):r.push(n)}}return r}};var Cn={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},aa={L:1,M:0,Q:3,H:2},Cs={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},Rs=(function(){let i=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],t=1335,e=7973,n=21522,s={},r=function(o){let a=0;for(;o!=0;)a+=1,o>>>=1;return a};return s.getBCHTypeInfo=function(o){let a=o<<10;for(;r(a)-r(t)>=0;)a^=t<<r(a)-r(t);return(o<<10|a)^n},s.getBCHTypeNumber=function(o){let a=o<<12;for(;r(a)-r(e)>=0;)a^=e<<r(a)-r(e);return o<<12|a},s.getPatternPosition=function(o){return i[o-1]},s.getMaskFunction=function(o){switch(o){case Cs.PATTERN000:return function(a,l){return(a+l)%2==0};case Cs.PATTERN001:return function(a,l){return a%2==0};case Cs.PATTERN010:return function(a,l){return l%3==0};case Cs.PATTERN011:return function(a,l){return(a+l)%3==0};case Cs.PATTERN100:return function(a,l){return(Math.floor(a/2)+Math.floor(l/3))%2==0};case Cs.PATTERN101:return function(a,l){return a*l%2+a*l%3==0};case Cs.PATTERN110:return function(a,l){return(a*l%2+a*l%3)%2==0};case Cs.PATTERN111:return function(a,l){return(a*l%3+(a+l)%2)%2==0};default:throw"bad maskPattern:"+o}},s.getErrorCorrectPolynomial=function(o){let a=la([1],0);for(let l=0;l<o;l+=1)a=a.multiply(la([1,Ps.gexp(l)],0));return a},s.getLengthInBits=function(o,a){if(1<=a&&a<10)switch(o){case Cn.MODE_NUMBER:return 10;case Cn.MODE_ALPHA_NUM:return 9;case Cn.MODE_8BIT_BYTE:return 8;case Cn.MODE_KANJI:return 8;default:throw"mode:"+o}else if(a<27)switch(o){case Cn.MODE_NUMBER:return 12;case Cn.MODE_ALPHA_NUM:return 11;case Cn.MODE_8BIT_BYTE:return 16;case Cn.MODE_KANJI:return 10;default:throw"mode:"+o}else if(a<41)switch(o){case Cn.MODE_NUMBER:return 14;case Cn.MODE_ALPHA_NUM:return 13;case Cn.MODE_8BIT_BYTE:return 16;case Cn.MODE_KANJI:return 12;default:throw"mode:"+o}else throw"type:"+a},s.getLostPoint=function(o){let a=o.getModuleCount(),l=0;for(let u=0;u<a;u+=1)for(let d=0;d<a;d+=1){let p=0,m=o.isDark(u,d);for(let y=-1;y<=1;y+=1)if(!(u+y<0||a<=u+y))for(let x=-1;x<=1;x+=1)d+x<0||a<=d+x||y==0&&x==0||m==o.isDark(u+y,d+x)&&(p+=1);p>5&&(l+=3+p-5)}for(let u=0;u<a-1;u+=1)for(let d=0;d<a-1;d+=1){let p=0;o.isDark(u,d)&&(p+=1),o.isDark(u+1,d)&&(p+=1),o.isDark(u,d+1)&&(p+=1),o.isDark(u+1,d+1)&&(p+=1),(p==0||p==4)&&(l+=3)}for(let u=0;u<a;u+=1)for(let d=0;d<a-6;d+=1)o.isDark(u,d)&&!o.isDark(u,d+1)&&o.isDark(u,d+2)&&o.isDark(u,d+3)&&o.isDark(u,d+4)&&!o.isDark(u,d+5)&&o.isDark(u,d+6)&&(l+=40);for(let u=0;u<a;u+=1)for(let d=0;d<a-6;d+=1)o.isDark(d,u)&&!o.isDark(d+1,u)&&o.isDark(d+2,u)&&o.isDark(d+3,u)&&o.isDark(d+4,u)&&!o.isDark(d+5,u)&&o.isDark(d+6,u)&&(l+=40);let c=0;for(let u=0;u<a;u+=1)for(let d=0;d<a;d+=1)o.isDark(d,u)&&(c+=1);let h=Math.abs(100*c/a/a-50)/5;return l+=h*10,l},s})(),Ps=(function(){let i=new Array(256),t=new Array(256);for(let n=0;n<8;n+=1)i[n]=1<<n;for(let n=8;n<256;n+=1)i[n]=i[n-4]^i[n-5]^i[n-6]^i[n-8];for(let n=0;n<255;n+=1)t[i[n]]=n;let e={};return e.glog=function(n){if(n<1)throw"glog("+n+")";return t[n]},e.gexp=function(n){for(;n<0;)n+=255;for(;n>=256;)n-=255;return i[n]},e})(),la=function(i,t){if(typeof i.length>"u")throw i.length+"/"+t;let e=(function(){let s=0;for(;s<i.length&&i[s]==0;)s+=1;let r=new Array(i.length-s+t);for(let o=0;o<i.length-s;o+=1)r[o]=i[o+s];return r})(),n={};return n.getAt=function(s){return e[s]},n.getLength=function(){return e.length},n.multiply=function(s){let r=new Array(n.getLength()+s.getLength()-1);for(let o=0;o<n.getLength();o+=1)for(let a=0;a<s.getLength();a+=1)r[o+a]^=Ps.gexp(Ps.glog(n.getAt(o))+Ps.glog(s.getAt(a)));return la(r,0)},n.mod=function(s){if(n.getLength()-s.getLength()<0)return n;let r=Ps.glog(n.getAt(0))-Ps.glog(s.getAt(0)),o=new Array(n.getLength());for(let a=0;a<n.getLength();a+=1)o[a]=n.getAt(a);for(let a=0;a<s.getLength();a+=1)o[a]^=Ps.gexp(Ps.glog(s.getAt(a))+r);return la(o,0).mod(s)},n},a0=(function(){let i=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],t=function(s,r){let o={};return o.totalCount=s,o.dataCount=r,o},e={},n=function(s,r){switch(r){case aa.L:return i[(s-1)*4+0];case aa.M:return i[(s-1)*4+1];case aa.Q:return i[(s-1)*4+2];case aa.H:return i[(s-1)*4+3];default:return}};return e.getRSBlocks=function(s,r){let o=n(s,r);if(typeof o>"u")throw"bad rs block @ typeNumber:"+s+"/errorCorrectionLevel:"+r;let a=o.length/3,l=[];for(let c=0;c<a;c+=1){let h=o[c*3+0],u=o[c*3+1],d=o[c*3+2];for(let p=0;p<h;p+=1)l.push(t(u,d))}return l},e})(),l0=function(){let i=[],t=0,e={};return e.getBuffer=function(){return i},e.getAt=function(n){let s=Math.floor(n/8);return(i[s]>>>7-n%8&1)==1},e.put=function(n,s){for(let r=0;r<s;r+=1)e.putBit((n>>>s-r-1&1)==1)},e.getLengthInBits=function(){return t},e.putBit=function(n){let s=Math.floor(t/8);i.length<=s&&i.push(0),n&&(i[s]|=128>>>t%8),t+=1},e},Tb=function(i){let t=Cn.MODE_NUMBER,e=i,n={};n.getMode=function(){return t},n.getLength=function(o){return e.length},n.write=function(o){let a=e,l=0;for(;l+2<a.length;)o.put(s(a.substring(l,l+3)),10),l+=3;l<a.length&&(a.length-l==1?o.put(s(a.substring(l,l+1)),4):a.length-l==2&&o.put(s(a.substring(l,l+2)),7))};let s=function(o){let a=0;for(let l=0;l<o.length;l+=1)a=a*10+r(o.charAt(l));return a},r=function(o){if("0"<=o&&o<="9")return o.charCodeAt(0)-48;throw"illegal char :"+o};return n},Ab=function(i){let t=Cn.MODE_ALPHA_NUM,e=i,n={};n.getMode=function(){return t},n.getLength=function(r){return e.length},n.write=function(r){let o=e,a=0;for(;a+1<o.length;)r.put(s(o.charAt(a))*45+s(o.charAt(a+1)),11),a+=2;a<o.length&&r.put(s(o.charAt(a)),6)};let s=function(r){if("0"<=r&&r<="9")return r.charCodeAt(0)-48;if("A"<=r&&r<="Z")return r.charCodeAt(0)-65+10;switch(r){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+r}};return n},Eb=function(i){let t=Cn.MODE_8BIT_BYTE,e=i,n=Zr.stringToBytes(i),s={};return s.getMode=function(){return t},s.getLength=function(r){return n.length},s.write=function(r){for(let o=0;o<n.length;o+=1)r.put(n[o],8)},s},Cb=function(i){let t=Cn.MODE_KANJI,e=i,n=Zr.stringToBytes;(function(o,a){let l=n(o);if(l.length!=2||(l[0]<<8|l[1])!=a)throw"sjis not supported."})("\u53CB",38726);let s=n(i),r={};return r.getMode=function(){return t},r.getLength=function(o){return~~(s.length/2)},r.write=function(o){let a=s,l=0;for(;l+1<a.length;){let c=(255&a[l])<<8|255&a[l+1];if(33088<=c&&c<=40956)c-=33088;else if(57408<=c&&c<=60351)c-=49472;else throw"illegal char at "+(l+1)+"/"+c;c=(c>>>8&255)*192+(c&255),o.put(c,13),l+=2}if(l<a.length)throw"illegal char at "+(l+1)},r},c0=function(){let i=[],t={};return t.writeByte=function(e){i.push(e&255)},t.writeShort=function(e){t.writeByte(e),t.writeByte(e>>>8)},t.writeBytes=function(e,n,s){n=n||0,s=s||e.length;for(let r=0;r<s;r+=1)t.writeByte(e[r+n])},t.writeString=function(e){for(let n=0;n<e.length;n+=1)t.writeByte(e.charCodeAt(n))},t.toByteArray=function(){return i},t.toString=function(){let e="";e+="[";for(let n=0;n<i.length;n+=1)n>0&&(e+=","),e+=i[n];return e+="]",e},t},Rb=function(){let i=0,t=0,e=0,n="",s={},r=function(a){n+=String.fromCharCode(o(a&63))},o=function(a){if(a<0)throw"n:"+a;if(a<26)return 65+a;if(a<52)return 97+(a-26);if(a<62)return 48+(a-52);if(a==62)return 43;if(a==63)return 47;throw"n:"+a};return s.writeByte=function(a){for(i=i<<8|a&255,t+=8,e+=1;t>=6;)r(i>>>t-6),t-=6},s.flush=function(){if(t>0&&(r(i<<6-t),i=0,t=0),e%3!=0){let a=3-e%3;for(let l=0;l<a;l+=1)n+="="}},s.toString=function(){return n},s},Pb=function(i){let t=i,e=0,n=0,s=0,r={};r.read=function(){for(;s<8;){if(e>=t.length){if(s==0)return-1;throw"unexpected end of file./"+s}let l=t.charAt(e);if(e+=1,l=="=")return s=0,-1;if(l.match(/^\s$/))continue;n=n<<6|o(l.charCodeAt(0)),s+=6}let a=n>>>s-8&255;return s-=8,a};let o=function(a){if(65<=a&&a<=90)return a-65;if(97<=a&&a<=122)return a-97+26;if(48<=a&&a<=57)return a-48+52;if(a==43)return 62;if(a==47)return 63;throw"c:"+a};return r},Ib=function(i,t){let e=i,n=t,s=new Array(i*t),r={};r.setPixel=function(c,h,u){s[h*e+c]=u},r.write=function(c){c.writeString("GIF87a"),c.writeShort(e),c.writeShort(n),c.writeByte(128),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(255),c.writeByte(255),c.writeByte(255),c.writeString(","),c.writeShort(0),c.writeShort(0),c.writeShort(e),c.writeShort(n),c.writeByte(0);let h=2,u=a(h);c.writeByte(h);let d=0;for(;u.length-d>255;)c.writeByte(255),c.writeBytes(u,d,255),d+=255;c.writeByte(u.length-d),c.writeBytes(u,d,u.length-d),c.writeByte(0),c.writeString(";")};let o=function(c){let h=c,u=0,d=0,p={};return p.write=function(m,y){if(m>>>y)throw"length over";for(;u+y>=8;)h.writeByte(255&(m<<u|d)),y-=8-u,m>>>=8-u,d=0,u=0;d=m<<u|d,u=u+y},p.flush=function(){u>0&&h.writeByte(d)},p},a=function(c){let h=1<<c,u=(1<<c)+1,d=c+1,p=l();for(let S=0;S<h;S+=1)p.add(String.fromCharCode(S));p.add(String.fromCharCode(h)),p.add(String.fromCharCode(u));let m=c0(),y=o(m);y.write(h,d);let x=0,_=String.fromCharCode(s[x]);for(x+=1;x<s.length;){let S=String.fromCharCode(s[x]);x+=1,p.contains(_+S)?_=_+S:(y.write(p.indexOf(_),d),p.size()<4095&&(p.size()==1<<d&&(d+=1),p.add(_+S)),_=S)}return y.write(p.indexOf(_),d),y.write(u,d),y.flush(),m.toByteArray()},l=function(){let c={},h=0,u={};return u.add=function(d){if(u.contains(d))throw"dup key:"+d;c[d]=h,h+=1},u.size=function(){return h},u.indexOf=function(d){return c[d]},u.contains=function(d){return typeof c[d]<"u"},u};return r},Lb=function(i,t,e){let n=Ib(i,t);for(let a=0;a<t;a+=1)for(let l=0;l<i;l+=1)n.setPixel(l,a,e(l,a));let s=c0();n.write(s);let r=Rb(),o=s.toByteArray();for(let a=0;a<o.length;a+=1)r.writeByte(o[a]);return r.flush(),"data:image/gif;base64,"+r},h0=Zr,S2=Zr.stringToBytes;var Me=i=>document.querySelector(i),u0=async(i,t)=>new Uint8Array(await new Response(new Blob([i]).stream().pipeThrough(t)).arrayBuffer());async function f0(i){let t=JSON.stringify([1,i.name,i.pace,i.start,i.loop?1:0,...i.stops.map(s=>[Math.round(s[0]*10),Math.round(s[1]*10),s[2],s[3]||0])]),e=await u0(new TextEncoder().encode(t),new CompressionStream("deflate-raw")),n="";for(let s of e)n+=String.fromCharCode(s);return btoa(n).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}var Of=(i,t,e,n)=>Number.isFinite(+i)?Math.min(e,Math.max(t,+i)):n,Qc=(i,t)=>String(i??"").replace(/[\u0000-\u001f]/g," ").trim().slice(0,80)||t;async function th(i){let t=String(i).match(/(?:#w=|^\s*)([\w-]{12,})\s*$/);if(!t)return null;try{let e=Uint8Array.from(atob(t[1].replace(/-/g,"+").replace(/_/g,"/")),r=>r.charCodeAt(0)),n=JSON.parse(new TextDecoder().decode(await u0(e,new DecompressionStream("deflate-raw"))));if(!Array.isArray(n)||n[0]!==1)return null;let s=n.slice(5,45).filter(r=>Array.isArray(r)&&Number.isFinite(r[0])&&Number.isFinite(r[1]));return{name:Qc(n[1],"Walk"),pace:Math.round(Of(n[2],0,3,1)),start:Math.round(Of(n[3],0,1439,600)),loop:!!n[4],stops:s.map(r=>[r[0]/10,r[1]/10,Qc(r[2],"Stop"),Of(r[3],0,240,0)])}}catch{return null}}function d0(i,t){let e=new DOMParser().parseFromString(i,"application/xml"),n=u=>[...e.getElementsByTagName(u)],s=(u,d)=>u.getElementsByTagName(d)[0]?.textContent||"",r=n("wpt");if(r.length||(r=n("rtept")),!r.length)return null;let o=u=>t(+u.getAttribute("lat"),+u.getAttribute("lon")),a=r.slice(0,40).map(u=>{let d=o(u),p=s(u,"desc").match(/Stay (\d+) min/);return d&&[+d[0].toFixed(1),+d[1].toFixed(1),Qc(s(u,"name").replace(/^([A-Z]|\d+) /,""),"Stop"),p?Math.min(240,+p[1]):0]}).filter(Boolean);if(!a.length)return null;let l=n("trkpt"),c=l.length&&o(l[l.length-1]),h=!!c&&a.length>1&&Math.hypot(c[0]-a[0][0],c[1]-a[0][1])<60&&Math.hypot(c[0]-a.at(-1)[0],c[1]-a.at(-1)[1])>80;return{name:Qc(s(n("metadata")[0]||n("trk")[0]||e.documentElement,"name"),"Walk"),pace:1,start:600,loop:h,stops:a}}var Bf=(i,t)=>{Me("#sh2").textContent=i,Me("#shp").textContent=t,Me("#sharebox").classList.add("on"),Me("#qr").style.display="none";for(let e of["#shcopy","#shsend","#shin","#shfile","#shadd"])Me(e).style.display="none";Me("#sherr").textContent=""},p0=async i=>{try{await navigator.clipboard.writeText(i),Me("#shcopy").textContent="Copied"}catch{Me("#shin").style.display="",Me("#shin").value=i,Me("#shin").select(),Me("#shcopy").textContent="Press and hold the text to copy"}setTimeout(()=>Me("#shcopy").textContent="Copy the link",2500)},kf=async i=>location.origin+location.pathname+"#w="+await f0(i);async function zf(i){let t=await kf(i);Bf("Send "+i.name,"");let e=Me("#qr");if(t.length<1100){let n=h0(0,"L");n.addData(t),n.make();let s=n.getModuleCount(),r=Math.max(3,Math.floor(480/(s+8)));e.width=e.height=(s+8)*r;let o=e.getContext("2d");o.fillStyle="#fff",o.fillRect(0,0,e.width,e.height),o.fillStyle="#000";for(let a=0;a<s;a++)for(let l=0;l<s;l++)n.isDark(a,l)&&o.fillRect((l+4)*r,(a+4)*r,r,r);e.style.display="",Me("#shp").textContent="Point the camera of the other device at this code, or send it the link."}else Me("#shp").textContent="This walk is too long for a scannable code, so send the link instead.";Me("#shcopy").style.display="",Me("#shcopy").onclick=()=>p0(t),navigator.share&&(Me("#shsend").style.display="",Me("#shsend").onclick=()=>navigator.share({title:i.name,url:t}).catch(()=>{}))}function Gf(i,t){Bf("Bring in a walk","Paste a walk link, or choose a GPX file saved by this app.");for(let n of["#shin","#shfile","#shadd"])Me(n).style.display="";Me("#shin").value="";let e=()=>Me("#sherr").textContent="No walk found in that. Copy the whole link and try again.";Me("#shadd").onclick=async()=>{let n=await th(Me("#shin").value);if(!n||!n.stops.length)return e();ca(),i(n)},Me("#shfile input").onchange=async n=>{let s=n.target.files[0];if(n.target.value="",!s)return;let r=null;try{r=d0(await s.text(),t)}catch{}if(!r){Me("#sherr").textContent="No stops found in that file.";return}ca(),i(r)}}async function Vf(i){Bf(i.name+" has arrived","It is ready under Map, Walk. If you use the Home Screen app, that keeps its own list: copy the link, then in the app choose Walk, Bring in a walk.");let t=await kf(i);Me("#shcopy").style.display="",Me("#shcopy").onclick=()=>p0(t)}var ca=()=>{Me("#sharebox").classList.remove("on"),Me("#shin").blur()};var Zf={};Ra(Zf,{blob:()=>qf,check:()=>Jr,get:()=>Xf,ready:()=>Yf,saveAll:()=>$f,state:()=>gn});var Vi={"alley.json":["alley.871ac70e.json",694,"b"],"core.bin":["core.526c9afe.bin",9765862,"b"],"head.json":["head.a345bebd.json",131402,"b"],"map.jpg":["map.4212e7df.jpg",1560347,"b"],"photoG.jpg":["photoG.ff6875c8.jpg",154507,"p"],"photoGbig.jpg":["photoGbig.ee22bb90.jpg",486206,"a"],"photoL.jpg":["photoL.b395b07a.jpg",508465,"p"],"photoLbig.jpg":["photoLbig.959eb36c.jpg",1602666,"a"],"photoR.jpg":["photoR.37e6f48c.jpg",485201,"p"],"photoRbig.jpg":["photoRbig.d432e3b4.jpg",1529817,"a"],"skyL.png":["skyL.9af800df.png",2967,"b"],"skyR.png":["skyR.bd774558.png",3921,"b"],"streets.bin":["streets.c1f520fa.bin",990201,"b"],"t0_0.bin":["t0_0.2fefe068.bin",508302,"b"],"t0_1.bin":["t0_1.03ec1674.bin",709134,"b"],"t0_2.bin":["t0_2.722dc372.bin",558504,"b"],"t10_3.bin":["t10_3.298878c1.bin",323847,"b"],"t10_4.bin":["t10_4.c13cd9bd.bin",334843,"b"],"t10_5.bin":["t10_5.eae2946e.bin",228657,"b"],"t10_6.bin":["t10_6.25e5f7e8.bin",24688,"b"],"t10_7.bin":["t10_7.c6b6803b.bin",241052,"b"],"t10_8.bin":["t10_8.d22e1d00.bin",120501,"b"],"t10_9.bin":["t10_9.6d15f01f.bin",301,"b"],"t11_4.bin":["t11_4.1bfc7796.bin",258,"b"],"t11_5.bin":["t11_5.e9d6a1c0.bin",19096,"b"],"t11_6.bin":["t11_6.12e0de89.bin",308,"b"],"t11_7.bin":["t11_7.6f9fa1f4.bin",409,"b"],"t1_0.bin":["t1_0.58d68103.bin",798513,"b"],"t1_1.bin":["t1_1.242e1573.bin",650189,"b"],"t1_2.bin":["t1_2.f10f9008.bin",945242,"b"],"t1_4.bin":["t1_4.cee98007.bin",604,"b"],"t1_5.bin":["t1_5.67d9c292.bin",10439,"b"],"t1_6.bin":["t1_6.9ec1c026.bin",23733,"b"],"t1_7.bin":["t1_7.f73161fb.bin",1463,"b"],"t2_0.bin":["t2_0.5402b477.bin",975066,"b"],"t2_1.bin":["t2_1.32c2787a.bin",594467,"b"],"t2_2.bin":["t2_2.bf00a64c.bin",792891,"b"],"t2_3.bin":["t2_3.b22fd763.bin",351803,"b"],"t2_4.bin":["t2_4.19f86278.bin",700523,"b"],"t2_5.bin":["t2_5.3b44dd14.bin",748174,"b"],"t2_6.bin":["t2_6.8e8f615d.bin",800037,"b"],"t2_7.bin":["t2_7.897f189e.bin",559366,"b"],"t2_8.bin":["t2_8.316c3c96.bin",117665,"b"],"t2_9.bin":["t2_9.bdc3349f.bin",766,"b"],"t3_0.bin":["t3_0.cb641511.bin",959656,"b"],"t3_1.bin":["t3_1.1b4b877c.bin",1133924,"b"],"t3_10.bin":["t3_10.5252000e.bin",52,"b"],"t3_2.bin":["t3_2.da55efcb.bin",1081036,"b"],"t3_3.bin":["t3_3.b9fd0ad0.bin",1160779,"b"],"t3_4.bin":["t3_4.f4ca966f.bin",1366738,"b"],"t3_5.bin":["t3_5.73033f45.bin",1346431,"b"],"t3_6.bin":["t3_6.0e2bbfac.bin",857549,"b"],"t3_7.bin":["t3_7.28d3d38e.bin",520049,"b"],"t3_8.bin":["t3_8.fd6fce70.bin",694494,"b"],"t3_9.bin":["t3_9.3b9964f5.bin",391312,"b"],"t4_0.bin":["t4_0.a74a2aaa.bin",837842,"b"],"t4_1.bin":["t4_1.e97cbba5.bin",785317,"b"],"t4_10.bin":["t4_10.f3b4a11a.bin",2416,"b"],"t4_2.bin":["t4_2.82c42bde.bin",1706509,"b"],"t4_3.bin":["t4_3.258a9989.bin",1787055,"b"],"t4_4.bin":["t4_4.bd5d178b.bin",1799687,"b"],"t4_5.bin":["t4_5.1424bcdc.bin",1697928,"b"],"t4_6.bin":["t4_6.220350c5.bin",1616182,"b"],"t4_7.bin":["t4_7.bc42d0b5.bin",887112,"b"],"t4_8.bin":["t4_8.086523b0.bin",512422,"b"],"t4_9.bin":["t4_9.99518d4d.bin",134762,"b"],"t5_1.bin":["t5_1.708e4207.bin",554004,"b"],"t5_10.bin":["t5_10.182901e1.bin",19951,"b"],"t5_2.bin":["t5_2.abd766ba.bin",1665956,"b"],"t5_3.bin":["t5_3.a4c8851b.bin",1843695,"b"],"t5_4.bin":["t5_4.29a4c6ae.bin",1924829,"b"],"t5_5.bin":["t5_5.ec9cbfbd.bin",2237871,"b"],"t5_6.bin":["t5_6.9bf726a2.bin",1004339,"b"],"t5_7.bin":["t5_7.f1c78890.bin",303053,"b"],"t5_8.bin":["t5_8.c1461578.bin",126800,"b"],"t5_9.bin":["t5_9.4cfc9d65.bin",16208,"b"],"t6_1.bin":["t6_1.0f7270a9.bin",469759,"b"],"t6_10.bin":["t6_10.41e0eb04.bin",47079,"b"],"t6_2.bin":["t6_2.ba2c7d75.bin",1357777,"b"],"t6_3.bin":["t6_3.ad7aff41.bin",1120676,"b"],"t6_4.bin":["t6_4.d7a78673.bin",2058323,"b"],"t6_5.bin":["t6_5.d583b413.bin",1199167,"b"],"t6_6.bin":["t6_6.1a9add64.bin",106924,"b"],"t6_7.bin":["t6_7.e98b83da.bin",383721,"b"],"t6_8.bin":["t6_8.80b28c62.bin",177401,"b"],"t6_9.bin":["t6_9.a154b7e0.bin",197553,"b"],"t7_1.bin":["t7_1.244dcfcc.bin",258676,"b"],"t7_10.bin":["t7_10.d4dd6bdd.bin",166129,"b"],"t7_2.bin":["t7_2.788b1f4f.bin",927681,"b"],"t7_3.bin":["t7_3.673140f0.bin",856628,"b"],"t7_4.bin":["t7_4.7e7c8e0b.bin",790877,"b"],"t7_5.bin":["t7_5.569e70fe.bin",206755,"b"],"t7_6.bin":["t7_6.5ac02138.bin",79684,"b"],"t7_7.bin":["t7_7.1b1c72d6.bin",424325,"b"],"t7_8.bin":["t7_8.c94fa13b.bin",710498,"b"],"t7_9.bin":["t7_9.a3f8db91.bin",312677,"b"],"t8_1.bin":["t8_1.636d579a.bin",68770,"b"],"t8_10.bin":["t8_10.0451fb29.bin",155405,"b"],"t8_2.bin":["t8_2.e4b1a33c.bin",614271,"b"],"t8_3.bin":["t8_3.0431071c.bin",636437,"b"],"t8_4.bin":["t8_4.db3e9b16.bin",380529,"b"],"t8_5.bin":["t8_5.5935f854.bin",125998,"b"],"t8_6.bin":["t8_6.996529cb.bin",121677,"b"],"t8_7.bin":["t8_7.7530bf27.bin",611006,"b"],"t8_8.bin":["t8_8.b89d48fa.bin",581774,"b"],"t8_9.bin":["t8_9.8b95d51f.bin",617339,"b"],"t9_2.bin":["t9_2.6c27d7ee.bin",227375,"b"],"t9_3.bin":["t9_3.6920c7a6.bin",485419,"b"],"t9_4.bin":["t9_4.4efaef4d.bin",477698,"b"],"t9_5.bin":["t9_5.4ca469ba.bin",104553,"b"],"t9_6.bin":["t9_6.4565e60b.bin",154839,"b"],"t9_7.bin":["t9_7.ea050650.bin",511537,"b"],"t9_8.bin":["t9_8.7b5afb55.bin",372575,"b"],"t9_9.bin":["t9_9.3ba2fc45.bin",99474,"b"]};var Wf="ams-data",eh=i=>"data/"+Vi[i][0];async function m0(i){let t=eh(i),e=null;try{e=await caches.open(Wf);let s=await e.match(t);if(s)return s}catch{}let n=await fetch(t);if(!n.ok)throw new Error("Could not fetch "+i+" ("+n.status+")");return e&&e.put(t,n.clone()).catch(()=>{}),n}var Xf=async(i,t)=>{let e=await m0(i);return t?e[t]():new Uint8Array(await new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())},qf=async i=>URL.createObjectURL(await(await m0(i)).blob()),g0=i=>Object.keys(Vi).filter(t=>Vi[t][2]=="b"||Vi[t][2]==(i?"p":"a")),gn={mb:0,have:0,busy:!1,err:""};async function Jr(i){let t=g0(i);gn.mb=t.reduce((e,n)=>e+Vi[n][1],0)/1e6;try{let e=await caches.open(Wf),n=new Set((await e.keys()).map(r=>r.url.split("/").pop()));gn.have=t.reduce((r,o)=>r+(n.has(Vi[o][0])?Vi[o][1]:0),0)/1e6;let s=!1;for(let r of await caches.keys())r=="ams-app"&&(s=!!await(await caches.open(r)).match("./"));gn.app=s}catch{gn.none=!0}return gn}var Yf=()=>gn.have>gn.mb-.001&&gn.app;async function $f(i,t){if(!gn.busy){gn.busy=!0,gn.err="";try{navigator.storage?.persist?.().catch(()=>{}),await Jr(i);let e=await caches.open(Wf),n=g0(i),s=[];for(let l of n)await e.match(eh(l))||s.push(l);let r=0,o=async()=>{for(;r<s.length;){let l=s[r++],c=await fetch(eh(l));if(!c.ok)throw new Error(l);await e.put(eh(l),c),gn.have+=Vi[l][1]/1e6,t()}};await Promise.all([o(),o(),o()]);let a=new Set(Object.values(Vi).map(l=>l[0]));for(let l of await e.keys())a.has(l.url.split("/").pop())||await e.delete(l);await Jr(i)}catch(e){gn.err=e.name=="QuotaExceededError"?"Not enough free space":"Stopped. Press to carry on",await Jr(i)}gn.busy=!1,t()}}var Zt=i=>document.querySelector(i),Ie=(i,t,e)=>Math.min(e,Math.max(t,i)),Pe=(i,t,e)=>i+(t-i)*e,Ta=new URLSearchParams(location.search),Et,I0,Ct={q:1};try{let i=JSON.parse(localStorage.getItem("ams")||"{}");i.q>=0&&(Ct.q=i.q),Ct.inv=!!i.inv}catch{}var cd=!1,L0=()=>{try{localStorage.setItem("ams",JSON.stringify({q:Ct.q,inv:Ct.inv}))}catch{}};var x0=new URLSearchParams(location.search).get("phone"),je=x0!=null?x0=="1":/iPhone|iPad|iPod|Android/.test(navigator.userAgent)||/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1,da=Xf,Qr=(i,t)=>{Zt("#bar i").style.width=i*100+"%",Zt("#ltxt").textContent=t};async function Nb(){Ct.t0=performance.now(),window.AMS={};let i=je?"":"big";Qr(.05,"Fetching the map of the city"),Et=await da("head.json","json"),Qr(.12,"Fetching the ground, trees and rooftops"),I0=await da("core.bin"),Qr(.5,"Learning the streets"),Ct.sd=JSON.parse(new TextDecoder().decode(await da("streets.bin")));let[t,e,n,s,r,o]=await Promise.all([`photoL${i}.jpg`,`photoR${i}.jpg`,`photoG${i}.jpg`,"skyL.png","skyR.png","map.jpg"].map(qf));AMS.photos={L:t,R:e,G:n,ML:s,MR:r,map:o,geo:await da("alley.json","json")},Qr(.65,"Hanging the photographs")}var D0=i=>new Promise((t,e)=>{let n=new Image;n.onload=()=>t(n),n.onerror=e,n.src=i}),Is=(i,t,e)=>new e(I0.buffer,i,t),ba=Zt("#c"),ke=new Ic({canvas:ba,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:Ta.has("shot")});ke.outputColorSpace=Hs;ke.autoClear=!1;ke.info.autoReset=!1;var Se=new Sn(68,1,.08,9e3),Vn=new Sr,oh=new Sr;Vn.matrixAutoUpdate=!1;var we={uTime:{value:0},uNight:{value:0},uFog:{value:6e-4},uClip:{value:-.38},uClipOn:{value:0},uShOn:{value:1},uWet:{value:0},uSun:{value:new B(0,1,0)},uSunCol:{value:new B},uSky:{value:new B},uHor:{value:new B},uAmb:{value:new B},uEye:{value:new B},tLight:{value:null},tShadow:{value:null},uShM:{value:new Gt},tRef:{value:null},uRefM:{value:new Gt},uRefOn:{value:0}},N0,tr=(i,t,e={},n={})=>new On({vertexShader:i,fragmentShader:N0+Rm+t,uniforms:Object.assign({},we,e),side:Bn,...n}),ah=je?1024:2048,sr=[],U0=[],F0=[],O0=[],ga,as,dh,rh,pa,to,td,Aa=(i,t)=>[i+Et.ox-Et.x0,-t+Et.oy-Et.y0],Rn={x:-455.46,z:695.6},ed=[];function B0(i,t){let e=Math.hypot(i-Rn.x,t-Rn.z);return e>18.5?0:.13*Math.min(6,1+Math.floor((18.5-e)/2.1))}function Ze(i,t){return hd(i,t)+B0(i,t)}function hd(i,t){let[e,n]=Aa(i,t);e=Ie(e/10,0,to-1.001),n=Ie(n/10,0,td-1.001);let s=e|0,r=n|0,o=e-s,a=n-r,l=r*to+s;return((pa[l]*(1-o)+pa[l+1]*o)*(1-a)+(pa[l+to]*(1-o)+pa[l+to+1]*o)*a)/100}function Pn(i,t){let[e,n]=Aa(i,t),s=e*2|0,r=n*2|0;if(e<0||n<0||s>=as||r>=dh)return 0;let o=ga[r*(as>>2)+(s>>2)]>>(s&3)*2&3;return o==3?0:o}function k0(i,t){let[e,n]=Aa(i,t),s=e*2|0,r=n*2|0;return e<0||n<0||s>=as||r>=dh?!1:(ga[r*(as>>2)+(s>>2)]>>(s&3)*2&3)==3}function Ls(i,t){let[e,n]=Aa(i,t),s=e|0,r=n|0;return e<0||n<0||s>=as>>1||r>=dh>>1?0:rh[r*(as>>1)+s]*.4-3}function Qn(i,t){let e=i+Et.ox,n=-t+Et.oy;return i*i+t*t<(Et.R-15)**2||e>Et.park[0]+15&&e<Et.park[2]-15&&n>Et.park[1]+15&&n<Et.park[3]-15}var xa=(i,t)=>{let e=Pn(i,t);return e==1?Ls(i,t):e==2?-.4:Ze(i,t)+.04};function _0(i,t,e){let n=new ze;n.setAttribute("aP",new dn(i,4));for(let s in t)n.setAttribute(s,new dn(t[s],4));return n.setIndex(new dn(e,1)),n}function Ub(){let[i,t,e]=Et.mask;as=t,dh=e,ga=Is(i,t*e/4,Uint8Array),rh=Is(Et.roof[0],Et.roof[1]*Et.roof[2],Uint8Array),[,to,td]=Et.ter,pa=Is(Et.ter[0],to*td,Int16Array),N0=`#define SHR ${ah}.
#define LOX ${(Et.ox-Et.x0).toFixed(1)}
#define LOY ${(Et.oy-Et.y0).toFixed(1)}
#define LSX ${(Et.light[1]*2).toFixed(1)}
#define LSY ${(Et.light[2]*2).toFixed(1)}
#define ALA vec2(${(AMS.photos.geo.a[0]-Et.ox).toFixed(3)},${(-(AMS.photos.geo.a[1]-Et.oy)).toFixed(3)})
#define ALT ${(()=>{let v=AMS.photos.geo;return- -v.u[1]*v.r[0]+v.u[0]*-v.r[1]>0?"vec2(2.8,1.95)":"vec2(1.95,2.8)"})()}
#define ALU vec2(${AMS.photos.geo.u[0].toFixed(6)},${(-AMS.photos.geo.u[1]).toFixed(6)})
`;let n=new Ar(Is(Et.light[0],Et.light[1]*Et.light[2]*2,Uint8Array),Et.light[1],Et.light[2],Fi);n.minFilter=n.magFilter=sn,n.needsUpdate=!0,we.tLight.value=n;let s=tr(Im,Lm),r=tr(Dm,Nm,{},{alphaToCoverage:!0}),o=Et.C,a=(v,f)=>[Et.x0+(v+.5)*o-Et.ox,-(Et.y0+(f+.5)*o-Et.oy)];Ct.mb=s,Ct.mg=r,Ct.at=a;function l(v,f,g,M,b,A,I){let P=new Xe(v,f),[U,D]=a(g,M);P.position.set(U,0,D),P.updateMatrixWorld(),P.matrixAutoUpdate=!1,P.frustumCulled=!1,P.renderOrder=I?0:1,Vn.add(P),sr.push({me:P,b:I,x:U,z:D,box:new ii(new B(U-o/2-45,b,D-o/2-45),new B(U+o/2+45,Math.max(A,b+1),D+o/2+45))})}{let f=[],g=[];for(let U=0;U<5600;U+=20)for(let D=0;D<5400;D+=20){let H=U+Et.x0-Et.ox,F=-(D+Et.y0-Et.oy);if(!Qn(H+20/2,F-20/2))continue;let V=!1;for(let q=-5;q<=25&&!V;q+=5)for(let et=-5;et<=25;et+=5)if(Pn(H+q,F-et)==2){V=!0;break}if(V)continue;let G=f.length/3;for(let[q,et]of[[0,0],[20,0],[20,20],[0,20]])f.push(H+q,Ze(H+q,F-et)-.13,F-et);g.push(G,G+1,G+2,G,G+2,G+3)}let M=new ze;M.setAttribute("aP",new dn(new Float32Array(f.length/3*4).map((U,D)=>D%4==3?2:f[(D>>2)*3+D%4]*100),4)),M.setIndex(g);let b=new Xe(M,r);b.frustumCulled=!1,b.renderOrder=2,Vn.add(b);let A=new ze,I=9e5;A.setAttribute("aP",new dn(new Float32Array([-I,-250,-I,6,I,-250,-I,6,I,-250,I,6,-I,-250,I,6]),4)),A.setIndex([0,1,2,0,2,3]);let P=new Xe(A,r);P.frustumCulled=!1,P.renderOrder=3,Vn.add(P),Ct.far=P}let c=v=>{let f=[],g=[],M=[];for(let[A,I,P]of v){let U=A.index?A.toNonIndexed():A;U=U.clone(),P&&U.applyMatrix4(P),U.computeVertexNormals();let D=U.attributes.position.array,H=U.attributes.normal.array;for(let F=0;F<D.length;F+=3)f.push(D[F],D[F+1],D[F+2]),g.push(H[F],H[F+1],H[F+2]),M.push(...I)}let b=new ze;return b.setAttribute("position",new ne(f,3)),b.setAttribute("normal",new ne(g,3)),b.setAttribute("color",new ne(M,3)),b},h=(v,f,g,M=1,b=M,A=M,I=0)=>new Gt().compose(new B(v,f,g),new ni().setFromAxisAngle(new B(0,1,0),I),new B(M,b,A)),u=5,d=()=>(u=u*16807%2147483647)/2147483647,p=(v,f)=>{let g=new gs(1,v).toNonIndexed(),M=g.attributes.position;for(let b=0;b<M.count;b++){let A=M.getX(b),I=M.getY(b),P=M.getZ(b),U=1+f*(Math.sin(A*5.1+I*3.3)*Math.cos(P*4.7+A)+.5*Math.sin(I*9+P*7));M.setXYZ(b,A*U,I*U,P*U)}return g},m=v=>{let f=v.attributes.position.array,g=v.attributes.normal.array,M=v.attributes.color.array;for(let b=0;b<f.length;b+=3)if(M[b+1]>M[b]*1.05){let A=f[b],I=(f[b+1]-.64)*1.1,P=f[b+2],U=Math.hypot(A,I,P)||1;g[b]=Pe(g[b],A/U,.7),g[b+1]=Pe(g[b+1],I/U,.7),g[b+2]=Pe(g[b+2],P/U,.7)}return v},y=[.115,.175,.045],x=[.13,.105,.085],_=[[new he(.013,.022,.5,7,1,!0),x,h(0,.25,0)]],S=[[0,.7,0,.25],[.15,.6,.05,.18],[-.13,.62,.1,.19],[.02,.58,-.16,.18],[-.06,.84,-.03,.16],[.1,.78,.09,.15],[-.12,.74,-.1,.16]];for(let[v,f,g,M]of S)_.push([p(2,.13),y,h(v,f,g,M,M*.86,M,d()*6)]);for(let v=0;v<4;v++){let f=v*1.7+.4;_.push([new he(.005,.01,.26,4,1,!0),x,new Gt().makeTranslation(Math.cos(f)*.055,.5,Math.sin(f)*.055).multiply(new Gt().makeRotationFromEuler(new qn(Math.sin(f)*.42,0,-Math.cos(f)*.42)))])}let R=[[new he(.018,.022,.45,3,1,!0),x,h(0,.22,0)],[p(1,.12),y,h(0,.68,0,.31,.28,.31)]],w=(v,f,g)=>tr(Nc,Ju,{uKind:{value:v},uSway:{value:f},uHide:{value:g},uZ:{value:0}});Ct.hn=new rt(0,170),Ct.hf=new rt(170,1500),ua("trees",Is(Et.trees[0],Et.trees[1]*4,Float32Array),4,(v,f)=>{let g=Ie(v[f+2],4,24)*(.88+.24*ha(v[f]*.37)),M=g*(v[f+3]==2?1.1:v[f+3]==0?.95:.85)*(.9+.25*ha(v[f+1]*.71));return[v[f],Ze(v[f],v[f+1]),v[f+1],g,ha(v[f]*1.3+v[f+1])*6.28,M,g,(v[f+3]+ha(v[f]*3.1)*.99)/4]},[[m(c(_)),w(0,1,Ct.hn),1],[m(c(R)),w(0,1,Ct.hf),0]],U0,26),ua("hboats",Is(Et.hboats[0],Et.hboats[1]*6,Float32Array),6,(v,f)=>[v[f],-.45,v[f+1],v[f+4],-v[f+2],v[f+3],.94+.22*ha(v[f]*.77),v[f+5]],[[c(Qm(h)),tr(Nc,Ju,{uKind:{value:1},uSway:{value:0},uHide:{value:new rt(0,0)},uZ:{value:1}}),1]],F0,4),jm(Et,h,Ze,(v,f,g,M,b,A)=>{let I=[];ua(v,new Float32Array([f,M]),2,()=>[f,g,M,1,b,1,1,0],[[c(A),w(2,0,new rt(0,0)),1]],I,90),ed.push(...I)});let C=[[new he(.045,.08,3.7,6,1,!0),[.05,.07,.06],h(0,1.85,0)],[new he(.19,.11,.42,6),[1,.8,.5],h(0,3.9,0)],[new To(.25,.24,6),[.05,.07,.06],h(0,4.23,0)]];ua("lamps",Is(Et.lamps[0],Et.lamps[1]*2,Float32Array),2,(v,f)=>[v[f],Ze(v[f],v[f+1]),v[f+1],4,0,1,1,0],[[c(C),w(2,0,new rt(0,0)),1]],O0,5);{let v=[.66,.62,.55],f=[.4,.36,.32],g=[.5,.47,.41],M=hd(Rn.x,Rn.z),b=[];for(let V=0;V<6;V++){let G=18.5-V*2.1;b.push([new he(G,G,.5,72),V%2?f:[.44,.4,.35],h(0,.13*(V+1)-.25,0)])}let A=.78;b.push([new he(2.6,2.8,.7,40),v,h(0,A+.35,0)],[new he(1,1.85,20.3,40),v,h(0,A+10.85,0)],[new he(1.12,1,.35,40),g,h(0,A+21.1,0)]);let I=-86*Math.PI/180,P=41*Math.PI/180,U=(V,G,q)=>{let et=new Rr;return et.absarc(0,0,G,I,P,!1),et.absarc(0,0,V,P,I,!0),new No(et,{depth:q,bevelEnabled:!1,curveSegments:40}).rotateX(-Math.PI/2)};b.push([U(6.7,7.6,3.6),v,h(0,A-.3,0)],[U(6.55,7.75,.22),g,h(0,A+3.3,0)]);for(let V=0;V<11;V++){let G=Pe(I,P,(V+.5)/11);b.push([new Kt(.12,1.5,.75),g,new Gt().makeRotationY(G).multiply(h(6.68,A+1.7,0))])}let D=158*Math.PI/180,H=(V,G,q)=>[Math.cos(V)*G,q,-Math.sin(V)*G];for(let V of[-1,1]){let G=D+V*.62,q=H(G,8.6,0),et=B0(Rn.x+q[0],Rn.z+q[2]),lt=new Gt().makeTranslation(q[0],et,q[2]).multiply(new Gt().makeRotationY(D)),Tt=(Z,dt,At,Ft,_t=1,kt=1,Ae=1)=>b.push([Z,v,lt.clone().multiply(h(dt,At,Ft,_t,kt,Ae))]);Tt(new he(1,1.05,1.3,28),0,.65,0),Tt(new gs(1,2),-.1,1.72,0,.95,.42,.45),Tt(new gs(1,2),.72,2.12,0,.42,.46,.42),Tt(new gs(1,1),1.08,2.02,0,.2,.17,.2);for(let Z of[-.24,.24])Tt(new Kt(.75,.18,.18),.75,1.4,Z)}ua("monument",new Float32Array([Rn.x,Rn.z]),2,()=>[Rn.x,M,Rn.z,1,0,1,1,0],[[c(b),w(2,0,new rt(0,0)),1]],ed,26);let F=(V,G,q)=>{let[et,lt]=Aa(V,G),Tt=et*2|0,Z=lt*2|0,dt=Z*(as>>2)+(Tt>>2),At=(Tt&3)*2;ga[dt]=ga[dt]&~(3<<At)|1<<At;let Ft=(lt|0)*(as>>1)+(et|0);rh[Ft]=Math.max(rh[Ft],Math.ceil((q+3)/.4))};for(let V=-10;V<=10;V+=.25)for(let G=-10;G<=10;G+=.25){let q=Math.hypot(V,G),et=Math.atan2(-G,V);if(q<2.5)F(Rn.x+V,Rn.z+G,M+22);else if(q>6.6&&q<7.7&&et>I&&et<P)F(Rn.x+V,Rn.z+G,M+4.3);else for(let lt of[-1,1]){let Tt=H(D+lt*.62,8.6,0);Math.hypot(V-Tt[0],G-Tt[2])<.9&&F(Rn.x+V,Rn.z+G,M+2.4)}}}oh.add(new Xe(new Ln(100,32,20),tr(Om,Bm,{},{side:pn,depthWrite:!1,depthTest:!1}))),oh.children[0].frustumCulled=!1}var ls=new Map,lh=0,v0=0,eo=(i,t,e)=>Math.hypot(Math.max(Math.abs(i[0]-t)-250,0),Math.max(Math.abs(i[1]-e)-250,0)),Fb=()=>{let i=1e9;for(let t of Et.tiles)ls.get(t[2])?.ok||(i=Math.min(i,eo(t,N.x,N.z)));return Math.max(i,140)};function no(){let i=je?N.fly?1500:1050:1e6,t=je?2:4,e=N.x+N.vx*2,n=N.z+N.vz*2;for(let[r,o]of ls)if(o.ok&&eo(o.t,e,n)>i+260){for(let a of o.c)Vn.remove(a.me),a.me.geometry.dispose(),sr.splice(sr.indexOf(a),1);ls.delete(r)}if(lh>=t)return;let s=Et.tiles.filter(r=>!ls.has(r[2])&&eo(r,e,n)<i).sort((r,o)=>eo(r,N.x,N.z)-eo(o,N.x,N.z));for(let r of s.slice(0,t-lh))Ob(r)}async function Ob(i){let t={t:i,ok:!1,c:[]};ls.set(i[2],t),lh++;try{let e=await da(i[2]),n=(o,a,l)=>new l(e.buffer,o,a),s=Et.C,r=(o,a,l,c,h,u,d)=>{for(let _ in o.attributes)o.attributes[_].onUpload(function(){this.array=null});o.index.onUpload(function(){this.array=null});let p=new Xe(o,a),[m,y]=Ct.at(l,c);p.position.set(m,0,y),p.updateMatrixWorld(),p.matrixAutoUpdate=!1,p.frustumCulled=!1,p.visible=!1,p.renderOrder=d?0:1,Vn.add(p);let x={me:p,b:d,x:m,z:y,box:new ii(new B(m-s/2-45,h,y-s/2-45),new B(m+s/2+45,Math.max(u,h+1),y+s/2+45))};sr.push(x),t.c.push(x)};for(let[o,a,l,c,h,u,d,p,m,y]of i[4])r(_0(n(h,l*4,Int16Array),{aU:n(u,l*4,Uint16Array),aM:n(d,l*4,Uint8Array)},l>65535?n(p,c,Uint32Array):n(p,c,Uint16Array)),Ct.mb,o,a,m/100,y/100,1);for(let[o,a,l,c,h,u]of i[5])r(_0(n(h,l*4,Int16Array),{},l>65535?n(u,c,Uint32Array):n(u,c,Uint16Array)),Ct.mg,o,a,-2,4,0);t.ok=!0}catch{ls.delete(i[2]),Ct.te||(Ct.te=1,Qe("Part of the city did not load. Trying again"),setTimeout(()=>Ct.te=0,8e3)),await new Promise(n=>setTimeout(n,2500))}lh--}var z0=()=>Et.tiles.every(i=>eo(i,N.x,N.z)>210||ls.get(i[2])?.ok),ha=i=>(i=Math.abs(i),i-Math.floor(i));function ua(i,t,e,n,s,r,o){let l=new Map;for(let c=0;c<t.length;c+=e){let h=Math.floor(t[c]/250)+","+Math.floor(t[c+1]/250),u=l.get(h);u||l.set(h,u=[]),u.push(n(t,c))}for(let[c,h]of l){let[u,d]=c.split(",").map(Number),p=new Float32Array(h.length*4),m=new Float32Array(h.length*4);h.forEach((S,R)=>{p.set(S.slice(0,4),R*4),m.set(S.slice(4),R*4)});let y=new Er(p,4),x=new Er(m,4),_={x:(u+.5)*250,z:(d+.5)*250,m:[],box:new ii(new B(u*250-12,-2,d*250-12),new B((u+1)*250+12,o+3,(d+1)*250+12))};for(let[S,R,w]of s){let C=new zo;for(let f in S.attributes)C.setAttribute(f,S.attributes[f]);C.setAttribute("aI",y),C.setAttribute("aJ",x),C.instanceCount=h.length;let v=new Xe(C,R);v.frustumCulled=!1,v.matrixAutoUpdate=!1,v.sh=w,v.visible=!1,Vn.add(v),_.m.push(v)}r.push(_)}}async function Bb(){let i=AMS.photos,t=async(a,l)=>{let c=new wn(await D0(a));return c.flipY=!0,c.generateMipmaps=l,c.minFilter=l?Qi:sn,c.anisotropy=l?ke.capabilities.getMaxAnisotropy():1,c.needsUpdate=!0,c},e=i.geo,n=(a,l)=>[e.a[0]+e.u[0]*a+e.r[0]*l-Et.ox,-(e.a[1]+e.u[1]*a+e.r[1]*l-Et.oy)];Ct.alley=n;let s=[],r=(a,l)=>{for(let c=1;c<a.length;c++)if(l<=a[c][0]||c==a.length-1){let h=Ie((l-a[c-1][0])/(a[c][0]-a[c-1][0]),0,1);return Pe(a[c-1][1],a[c][1],h)}},o=(a,l,c,h)=>{let u=new ze;u.setAttribute("position",new ne(a,3)),u.setAttribute("uv",new ne(l,2)),u.setAttribute("normal",new ne(a,3)),u.setIndex(c);let d=new Xe(u,tr(Um,Fm,h));d.frustumCulled=!1,d.renderOrder=-1,Vn.add(d),s.push(d)};for(let a of"LR"){let l=[],c=[],h=[],d=a=="L"?60.2:58.2,p=a=="L"?8.05:7.3;for(let m=0;m<=108;m++){let y=p+(d-p)*m/108,x=r(e[a],y)+(a=="L"?.07:-.07),[_,S]=n(y,x),R=(y-e.s0)/(e.s1-e.s0);if(l.push(_,e.z0,S,_,e.z1,S),c.push(R,0,R,1),m<108){let w=m*2;h.push(w,w+2,w+3,w,w+3,w+1)}}o(l,c,h,{tA:{value:await t(i[a],!0)},tM:{value:await t(i["M"+a],!1)},uG:{value:0}})}{let a=[],l=[],c=[];for(let d=0;d<=54;d++){let p=Pe(8.5,57,d/54);for(let m=0;m<=2;m++){let y=Pe(r(e.L,p)+.75,r(e.R,p)-.7,m/2),[x,_]=n(p,y);a.push(x,Ze(x,_)+.025,_),l.push((p-e.s0)/(e.s1-e.s0),(y+2.9)/4.8)}if(d<54)for(let m=0;m<2;m++){let y=d*3+m;c.push(y,y+3,y+4,y,y+4,y+1)}}let u=await t(i.G,!0);o(a,l,c,{tA:{value:u},tM:{value:u},uG:{value:1}})}Ct.ph=s}var Ti=+(Ta.get("t")||(je?17.5:21.4)),jn=Ti;function kb(){let i=(Ti-13.6)/24*Math.PI*2,t=.33,e=.914,n=Math.sin(e)*Math.sin(t)+Math.cos(e)*Math.cos(t)*Math.cos(i),s=-Math.cos(t)*Math.sin(i),r=Math.cos(e)*Math.sin(t)-Math.sin(e)*Math.cos(t)*Math.cos(i),o=we.uSun.value.set(s,n,-r).normalize(),a=o.y,l=Ie((a+.09)/.28,0,1),c=Math.exp(-(((a-.03)/.13)**2));we.uNight.value=1-Ie((a+.1)/.15,0,1);let h=Ie((a+.02)/.2,0,1);we.uSunCol.value.set(2.5,Pe(1.15,2.25,h),Pe(.45,1.9,h)).multiplyScalar(Ie((a+.015)/.09,0,1)),we.uSky.value.set(Pe(.006,.1,l),Pe(.01,.25,l),Pe(.028,.6,l)).lerp(new B(.16,.2,.42),c*.5),we.uHor.value.set(Pe(.03,.5,l),Pe(.03,.63,l),Pe(.052,.78,l)).lerp(new B(1.05,.52,.26),c*.62),we.uAmb.value.set(Pe(.03,.62,l),Pe(.036,.72,l),Pe(.062,.88,l)).lerp(new B(.5,.4,.44),c*.45)}var y0=new Tn(ah,ah,{minFilter:De,magFilter:De});we.tShadow.value=null;var nd=new Tn(960,540,{minFilter:sn,magFilter:sn}),xn=new Ir(-150,150,150,-150,1,700),Fn=new Sn;xn.matrixWorldAutoUpdate=!0;var G0,Kr;function zb(){let i="precision highp float;"+Pm+"void main(){gl_FragColor=pk(min(gl_FragCoord.z,.99999));}";G0=new On({vertexShader:"attribute vec4 aP;void main(){gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(aP.xyz*.01,1.);}",fragmentShader:i,side:Bn}),Kr=t=>new On({vertexShader:Nc.replace("cameraPosition","uEye").replace("uniform vec2 uHide;","uniform vec2 uHide;uniform vec3 uEye;"),fragmentShader:i,side:Bn,uniforms:{uTime:we.uTime,uSway:{value:t?0:1},uHide:{value:new rt(0,t?0:170)},uEye:we.uEye,uZ:{value:t==2?1:0}}}),Kr=[Kr(0),Kr(1),Kr(2)]}var fa=new Ji,b0=new Gt,$e=new B,nh=(i,t,e)=>Math.hypot(Math.max(Math.abs(i.x-t)-125,0),Math.max(Math.abs(i.z-e)-125,0));function ud(i,t,e){b0.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),fa.setFromProjectionMatrix(b0);let n=N.x,s=N.z;for(let o of sr)o.me.visible=(e!=1||o.b)&&nh(o,n,s)<t&&fa.intersectsBox(o.box);let r=[170,1500*Hi().tree][e==2,1];for(let o of U0){let a=nh(o,n,s),l=a<Math.min(t,r)&&fa.intersectsBox(o.box);o.m[0].visible=l&&a<170&&e!=2,o.m[1].visible=l&&e!=1&&(e==2||a+355>170)}for(let o of[F0,O0])for(let a of o){let l=nh(a,n,s);a.m[0].visible=l<Math.min(t,e==1?120:700)&&fa.intersectsBox(a.box)}for(let o of ed)o.m[0].visible=nh(o,n,s)<t&&fa.intersectsBox(o.box);if(Ct.ph)for(let o of Ct.ph)o.visible=e!=1}var Gb=je?[{n:"Battery saver",sh:0,ref:0,d:.65,tree:.3,px:[.9,1.4]},{n:"Balanced",sh:1,ref:1,d:.9,tree:.4,px:[1.2,2.3]},{n:"Best looking",sh:1,ref:1,d:1.05,tree:.6,px:[1.6,3]}]:[{n:"Battery saver",sh:0,ref:0,d:.55,tree:.5,px:[.55,.8]},{n:"Balanced",sh:1,ref:1,d:.8,tree:.8,px:[.7,1]},{n:"Best looking",sh:1,ref:1,d:1.15,tree:1.2,px:[.85,1.25]}],Hi=()=>Gb[Ct.q],li=je?1.8:1,Ma=0;function Vb(){let i=we.uSun.value;if(!Hi().sh||i.y<.02||N.y>260){we.uShOn.value=0;return}we.uShOn.value=1,we.tShadow.value=null;let t=je?Ie(80+(N.y-Ze(N.x,N.z))*1.5,80,220):Ie(110+(N.y-Ze(N.x,N.z))*2,110,420);xn.left=xn.bottom=-t,xn.right=xn.top=t,xn.near=1,xn.far=1200,xn.updateProjectionMatrix();let e=t*2/ah*8,n=t*.55;$e.set(N.x-Math.sin(N.yaw)*n,0,N.z-Math.cos(N.yaw)*n),$e.x=Math.round($e.x/e)*e,$e.z=Math.round($e.z/e)*e,xn.position.copy($e).addScaledVector(i,600),xn.lookAt($e),xn.updateMatrixWorld(),xn.matrixWorldInverse.copy(xn.matrixWorld).invert(),ud(xn,t*2.2,1);let s=[];Vn.traverse(r=>{if(r.isMesh&&r.visible){let o=null;r.geometry.attributes.aM?o=G0:r.geometry.attributes.aI&&r.sh&&(o=Kr[r.material.uniforms.uZ.value?2:r.material.uniforms.uKind.value==0?0:1]),s.push([r,r.material,r.visible]),o?r.material=o:r.visible=!1}}),ke.setRenderTarget(y0),ke.setClearColor(16777215,1),ke.clear(),ke.render(Vn,xn),ke.setRenderTarget(null);for(let[r,o,a]of s)r.material=o,r.visible=a;we.uShM.value.multiplyMatrices(xn.projectionMatrix,xn.matrixWorldInverse),we.tShadow.value=y0.texture}function Hb(){for(let i=0;i<=120;i+=12)for(let t=0;t<16;t++)if(Pn(N.x+Math.cos(t*.3927)*i,N.z+Math.sin(t*.3927)*i)==2)return!0;return!1}var Jf=null,M0=0,S0=0;function Wb(){if(we.uRefOn.value=0,!Hi().ref||N.y>90||((Jf===null||Math.hypot(N.x-M0,N.z-S0)>6)&&(Jf=Hb(),M0=N.x,S0=N.z),!Jf))return;let i=-.4;we.tRef.value=null,Fn.fov=Se.fov,Fn.aspect=Se.aspect,Fn.near=.1,Fn.far=Se.far,Fn.updateProjectionMatrix(),Fn.position.set(Se.position.x,2*i-Se.position.y,Se.position.z);let t=new qn(-N.pitch,N.yaw,0,"YXZ");Fn.quaternion.setFromEuler(t),Fn.updateMatrixWorld(),Fn.matrixWorldInverse.copy(Fn.matrixWorld).invert(),ud(Fn,je?260:420,2),we.uClipOn.value=1,Ct.far.visible=!1;let e=[];for(let n of sr)!n.b&&n.me.visible&&(n.me.visible=!0);ke.setRenderTarget(nd),ke.setClearColor(0,1),ke.clear(),ke.render(oh,Fn),ke.render(Vn,Fn),ke.setRenderTarget(null),we.uClipOn.value=0,Ct.far.visible=!0,we.tRef.value=nd.texture,we.uRefOn.value=1,we.uRefM.value.multiplyMatrices(Fn.projectionMatrix,Fn.matrixWorldInverse)}var N={x:0,y:3,z:0,vx:0,vy:0,vz:0,yaw:0,pitch:0,fly:!1,ground:!0,bob:0,eye:1.68};function cs(i,t,e,n=.32){if(!Qn(i,t))return!0;for(let s=0;s<8;s++){let r=i+Math.cos(s*.7854)*n,o=t+Math.sin(s*.7854)*n,a=Pn(r,o);if(a==2&&e<3.2||a==1&&Ls(r,o)>e+.75)return!0}return!1}function io(i,t,e){let n=null;for(let s=0;s<90&&!n;s+=.5)for(let r=0;r<Math.max(1,s*8);r++){let o=i+Math.cos(r/(s*8||1)*6.283)*s,a=t+Math.sin(r/(s*8||1)*6.283)*s;if(k0(o,a)&&!cs(o,a,Ze(o,a))){let l=0;for(let c=0;c<8;c++)Pn(o+Math.cos(c*.785)*1.2,a+Math.sin(c*.785)*1.2)==0&&l++;if(l>=6){n=[o,a];break}}}return n?(hi=null,[N.x,N.z]=n,N.y=Ze(...n)+.04,N.vx=N.vy=N.vz=0,N.fly=!1,N.ground=!0,e!=null&&(N.yaw=e,N.pitch=0),!0):!1}var _n={},Dt={mx:0,my:0,lx:0,ly:0,run:0,up:0,dn:0},w0=[],nr=null,ui=!1,T0=(i,t,e=.14)=>{let n=Math.hypot(i,t);if(n<e)return[0,0];let s=Math.min(1,(n-e)/(1-e))/n;return[i*s,t*s]};function Xb(i){let t=navigator.getGamepads?[...navigator.getGamepads()].filter(s=>s&&s.connected&&s.buttons.length>=12):[],e=t.find(s=>s.buttons.some(r=>r.pressed)||s.axes.some(r=>Math.abs(r)>.4))||t.find(s=>nr&&s.index==nr.index)||t[0];nr=e||null;let n=[];if(e){for(let s=0;s<17;s++){let r=!!(e.buttons[s]&&e.buttons[s].pressed);n[s]=r&&!w0[s],w0[s]=r,r&&!ui&&(ui=!0,$r(!1),fh())}!ui&&e.axes.some(s=>Math.abs(s)>.5)&&(ui=!0,$r(!1),fh())}return[e,n]}var ph=()=>document.body.classList.contains("tch"),Ke=!1,jt={x:0,z:0,s:1.5};function V0(i){let[t,e]=Xb(i);if(Dt.mx=Dt.my=Dt.lx=Dt.ly=Dt.run=Dt.up=Dt.dn=Dt.level=0,t){[Dt.mx,Dt.my]=T0(t.axes[0],t.axes[1]);let[s,r]=T0(t.axes[2]||0,t.axes[3]||0),o=Math.hypot(s,r);Dt.lx=s*o**.6,Dt.ly=r*o**.6;let a=l=>t.buttons[l]?t.buttons[l].value||+t.buttons[l].pressed:0;Dt.run=a(7),Dt.up=a(0),Dt.dn=Math.max(a(6),a(2))}if((_n.KeyW||_n.ArrowUp)&&(Dt.my=-1),(_n.KeyS||_n.ArrowDown)&&(Dt.my=1),(_n.KeyA||_n.ArrowLeft)&&(Dt.mx=-1),(_n.KeyD||_n.ArrowRight)&&(Dt.mx=1),_n.ShiftLeft&&(Dt.run=1),_n.Space&&(Dt.up=1),_n.KeyC&&(Dt.dn=1),Ke||(s0(N,Dt,i,Oe,Ct.inv),qb(i)),Oe){if(e[0]&&is("pause"),e[1]||e[9]||e[8]){is("stop");return}e[3]&&is("air"),(e[4]||e[14])&&is(e[4]?"slow":"back"),(e[5]||e[15])&&is(e[5]?"fast":"next"),Oe&&oa(i,Dt);return}if((e[9]||e[8])&&hs(),Ke){Kb(i,e);return}e[3]&&fd(),e[1]&&wa(),e[14]&&(jn-=1),e[15]&&(jn+=1),e[12]&&K0(),e[13]&&uh((Ct.q+1)%3);{let s=Zt("#card").classList.contains("on");e[4]&&(s?hh(-1):sd(-1)),e[5]&&(s?hh(1):sd(1))}e[0]&&!N.fly&&N.ground&&(N.vy=4.2,N.ground=!1);let n=Se.fov/68;N.yaw-=Dt.lx*2.5*n*i,N.pitch=Ie(N.pitch-Dt.ly*(Ct.inv?-1:1)*1.9*n*i,-1.5,1.5)}var hi=null,ss=null,ih=new B;function H0(i,t){if(Oe||Ke)return;ih.set(i/innerWidth*2-1,1-t/innerHeight*2,.5).unproject(Se).sub(Se.position).normalize();let e=Se.position,n=null,s=e.x,r=e.z;for(let o=.4;o<(N.fly?900:160);o+=N.fly?1:.2){let a=e.x+ih.x*o,l=e.y+ih.y*o,c=e.z+ih.z*o;if(!Qn(a,c))break;let h=Pn(a,c);if(h==1&&Ls(a,c)>l){n=[s,r];break}if(l<=(h==2?-.4:Ze(a,c))){if(h==2&&!N.fly){Qe("That is water");return}n=[a,c];break}h!=1&&(s=a,r=c)}if(!n){Qe("Tap the ground to walk there");return}q0(n[0],n[1])}var W0=(i,t,e,n,s)=>{let r=Math.ceil(Math.hypot(e-i,n-t)/.4);for(let o=1;o<r;o++)if(cs(i+(e-i)*o/r,t+(n-t)*o/r,Ze(i+(e-i)*o/r,t+(n-t)*o/r),s))return!1;return!0};function X0(i,t,e,n){let r=Math.hypot(e-i,n-t),o=Math.ceil((r*.35+50)/.5),a=Math.round(Math.min(i,e)/.5)-o,l=Math.round(Math.min(t,n)/.5)-o,c=Math.round(Math.max(i,e)/.5)+o-a,h=Math.round(Math.max(t,n)/.5)+o-l;if(c*h>25e5)return null;let u=new Float32Array(c*h).fill(1e9),d=new Int32Array(c*h).fill(-1),p=new Uint8Array(c*h),m=D=>{if(!p[D]){let H=(D%c+a)*.5,F=((D/c|0)+l)*.5,V=Ze(H,F);p[D]=cs(H,F,V)?1:cs(H,F,V,.6)?2:3}return p[D]>1},y=(D,H)=>{let F=Math.round(D/.5)-a,V=Math.round(H/.5)-l,G=-1,q=9;for(let et=-3;et<=3;et++)for(let lt=-3;lt<=3;lt++){let Tt=(V+et)*c+F+lt,Z=Math.hypot((F+lt+a)*.5-D,(V+et+l)*.5-H);Z<q&&m(Tt)&&(q=Z,G=Tt)}return G},x=y(i,t),_=y(e,n);if(x<0||_<0)return null;let S=_%c,R=_/c|0,w=D=>Math.hypot(D%c-S,(D/c|0)-R),C=[],v=[],f=(D,H)=>{let F=C.length;for(C.push(H),v.push(D);F;){let V=F-1>>1;if(v[V]<=D)break;v[F]=v[V],C[F]=C[V],F=V}v[F]=D,C[F]=H},g=()=>{let D=C[0],H=v.pop(),F=C.pop(),V=C.length;if(V){let G=0;for(;;){let q=G*2+1;if(q>=V||(q+1<V&&v[q+1]<v[q]&&q++,v[q]>=H))break;v[G]=v[q],C[G]=C[q],G=q}v[G]=H,C[G]=F}return D};u[x]=0,f(w(x),x);let M=0,b=new Uint8Array(c*h);for(;C.length&&M++<9e5;){let D=g();if(b[D])continue;if(b[D]=1,D==_)break;let H=D%c,F=D/c|0;for(let V=-1;V<=1;V++)for(let G=-1;G<=1;G++){if(!G&&!V||H+G<1||F+V<1||H+G>=c-1||F+V>=h-1)continue;let q=D+V*c+G;if(b[q]||!m(q)||G&&V&&(!m(D+G)||!m(D+V*c)))continue;let et=u[D]+(G&&V?1.4142:1)*(p[q]==2?3:1);et<u[q]-1e-4&&(u[q]=et,d[q]=D,f(et+w(q),q))}}if(!b[_])return null;let A=[[e,n]];for(let D=_;D!=x;D=d[D])A.push([(D%c+a)*.5,((D/c|0)+l)*.5]);A.reverse();let I=[],P=[i,t],U=0;for(;U<A.length;){let D=U;for(let H=64;H>=1;H>>=1)for(;D+H<A.length&&W0(P[0],P[1],...A[D+H],.5);)D+=H;I.push(P=A[D]),U=D+1}return I}function q0(i,t){let e=[[i,t]];if(!N.fly){for(let s=0;s<3&&cs(i,t,Ze(i,t));s+=.3){let r=Math.atan2(N.z-t,N.x-i);i+=Math.cos(r)*.3,t+=Math.sin(r)*.3}if(e=[[i,t]],!W0(N.x,N.z,i,t,.45)){let s=X0(N.x,N.z,i,t);if(!s){Qe("No way to walk there from here");return}e=s}}hi={pts:e,i:0,free:!1,st:0,bx:N.x,bz:N.z,re:N.fly};let n=e[e.length-1];ss||(ss=new Xe(new Oo(.28,.4,28).rotateX(-Math.PI/2),new Tr({color:16758087,transparent:!0,opacity:.9,depthTest:!0})),ss.frustumCulled=!1,ss.renderOrder=5,Vn.add(ss)),ss.position.set(n[0],Ze(n[0],n[1])+.09,n[1]),ss.visible=!N.fly}function qb(i){if(!hi){ss&&(ss.visible=!1);return}if(Dt.mx||Dt.my||Dt.up||Dt.dn||Oe||Ke){hi=null;return}e0()&&(hi.free=!0);let t=hi,e=0,n=t.pts[t.i];for(let u=t.i,d=[N.x,N.z];u<t.pts.length;u++)e+=Math.hypot(t.pts[u][0]-d[0],t.pts[u][1]-d[1]),d=t.pts[u];let s=Math.hypot(n[0]-N.x,n[1]-N.z),r=t.i==t.pts.length-1;if(s<(N.fly?4:r?.35:.4)){if(r){hi=null;return}t.i++;return}let o=(n[0]-N.x)/s,a=(n[1]-N.z)/s;if(!t.free&&s>1.5){let u=Math.atan2(-o,-a),d=((u-N.yaw+Math.PI*3)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI;N.yaw+=d*(1-Math.exp(-i*2.4)),N.fly||(N.pitch*=Math.exp(-i*.8))}let l=Math.sin(N.yaw),c=Math.cos(N.yaw),h=Ie(s/(N.fly?25:.8),.35,1);if(Dt.mx=(o*c-a*l)*h,Dt.my=(o*l+a*c)*h,Dt.run=N.fly?0:Ie((e-6)/25,0,.55),N.fly?Dt.level=1:s<2.5&&(Dt.run=Math.min(Dt.run,.08)),t.st+=i,t.st>1.5){if(Math.hypot(N.x-t.bx,N.z-t.bz)<.35){if(t.re){hi=null;return}let u=t.pts[t.pts.length-1],d=(t.tr=(t.tr||0)+1)<4&&X0(N.x,N.z,u[0],u[1]);if(!d){hi=null;return}t.pts=d,t.i=0}t.st=0,t.bx=N.x,t.bz=N.z}}function fd(){N.fly=!N.fly,N.fly?(N.vy=5,N.ground=!1,Qe(!ui&&ph()?"Flying. Look up or down and push, or hold Up and Down":ui?"Flying \u2014 A up, LT down, RT faster, Y to land":"Flying. Space up, C down, Shift faster, F to land")):Qe("Coming down"),document.body.classList.toggle("fly",N.fly),hi=null}function Y0(i){if(Ke||Oe)return;let t=Math.sin(N.yaw),e=Math.cos(N.yaw);if(N.fly){let n=Math.max(1,N.y-xa(N.x,N.z)),s=Pe(7+n*.12,32+n*.75,Dt.run)*Math.min(1,Math.hypot(Dt.mx,Dt.my)),r=Dt.level?1:Math.cos(N.pitch),o=Dt.level?0:Math.sin(N.pitch),a=Math.hypot(Dt.mx,Dt.my)||1,l=Dt.mx/a,c=Dt.my/a,h=(l*e+c*t*r)*s,u=(-l*t+c*e*r)*s,d=-c*o*s+(Dt.up-Dt.dn)*(6+n*.25+Dt.run*18),p=1-Math.exp(-i*3.2);N.vx+=(h-N.vx)*p,N.vy+=(d-N.vy)*p,N.vz+=(u-N.vz)*p;let m=N.x+N.vx*i,y=N.z+N.vz*i;N.y=Math.min(N.y+N.vy*i,je?400:1400),Qn(m,N.z)||(m=N.x,N.vx=0,E0()),Qn(m,y)||(y=N.z,N.vz=0,E0());let x=(S,R)=>{let w=-9;for(let C=0;C<8;C++){let v=S+Math.cos(C*.785)*.45,f=R+Math.sin(C*.785)*.45;Pn(v,f)==1&&(w=Math.max(w,Ls(v,f)))}return w>N.y+1.2};x(m,N.z)&&!x(N.x,N.z)&&(m=N.x,N.vx=0),x(m,y)&&!x(N.x,N.z)&&(y=N.z,N.vz=0),N.x=m,N.z=y;let _=xa(N.x,N.z)+(Pn(N.x,N.z)==2?.6:.25);N.y<_&&(N.y=Pe(N.y,_,1-Math.exp(-i*14)),N.vy=Math.max(0,N.vy))}else{let n=Math.min(1,Math.hypot(Dt.mx,Dt.my)),s=Pe(1.9,7.5,Dt.run)*n,r=Math.hypot(Dt.mx,Dt.my)||1,o=Dt.mx/r,a=Dt.my/r,l=(o*e+a*t)*s,c=(-o*t+a*e)*s,h=1-Math.exp(-i*(N.ground?11:2.5));N.vx+=(l-N.vx)*h,N.vz+=(c-N.vz)*h;let u=Math.max(1,Math.ceil(Math.hypot(N.vx,N.vz)*i/.15));for(let p=0;p<u;p++){let m=N.x+N.vx*i/u,y=N.z+N.vz*i/u;if(!cs(m,y,N.y))N.x=m,N.z=y;else if(!cs(m,N.z,N.y))N.x=m;else if(!cs(N.x,y,N.y))N.z=y;else break}let d=xa(N.x,N.z);if(Pn(N.x,N.z)==2&&N.y<4&&N.y<.4){N.fly=!0,N.y=.6,N.vy=4,Qe("You were about to get wet. Flying again.");return}N.vy-=(N.y-d>25?6:14)*i,N.vy=Math.max(N.vy,-28),N.y+=N.vy*i,N.y<=d?(N.y=N.ground?Pe(N.y,d,.4)<d-.3?d:Pe(N.y,d,1-Math.exp(-i*18)):d,N.vy<0&&(N.vy=0),N.ground=!0):N.y>d+.35?N.ground=!1:N.ground&&(N.y=Pe(N.y,d,1-Math.exp(-i*18))),N.bob+=Math.hypot(N.vx,N.vz)*i*1.9}}var A0=0;function E0(){performance.now()-A0>4e3&&(A0=performance.now(),Qe("That is the edge of the map"))}var C0;function Qe(i){let t=Zt("#toast");t.textContent=i,t.classList.add("on"),clearTimeout(C0),C0=setTimeout(()=>t.classList.remove("on"),2800)}var Gn=[],ch=null,er=!1;function Yb(){let i=Et.lmk;Cm.forEach((t,e)=>{let[n,s]=i[e],r=t[2]=="National Monument"?hd(n,s)+23:Math.max(Ze(n,s)+7,Pn(n,s)==1?Ls(n,s):0),o=document.createElement("div");o.className="tag",o.innerHTML=`<b>${t[2]}</b><span></span>`,Zt("#tags").appendChild(o),Gn.push({x:n,z:s,y:r+3,n:t[2],yr:t[3],t:t[4],e:o,s:o.lastChild})})}var id="",R0=0;function dd(i,t){if(cd){let s=Cf(i,t);if(s)return s}let e=1e9,n="";for(let s of Et.lab){let r=s[3]?1.9:1,o=((s[1]-i)**2+(s[2]-t)**2)*r;o<e&&(e=o,n=s[0])}return e<48400?Et.names[n]:""}function $b(){let i=AMS.photos.geo,t=N.x+Et.ox-i.a[0],e=-N.z+Et.oy-i.a[1],n=t*i.u[0]+e*i.u[1],s=t*i.r[0]+e*i.r[1];return n>5&&n<61&&s>-3&&s<2.5}function Zb(i){let t=Se.position.x,e=Se.position.y,n=Se.position.z,s=Math.hypot(i.x-t,i.z-n),r=Math.ceil(s/3);for(let o=1;o<r;o++){let a=o/r;if(s*(1-a)<30)break;let l=Pe(t,i.x,a),c=Pe(n,i.z,a);if(Pn(l,c)==1&&Ls(l,c)>Pe(e,i.y,a))return!1}return!0}function $0(){let i=innerWidth,t=innerHeight;ch=null;let e=510,n=[];for(let r of Gn){let o=Math.hypot(r.x-N.x,r.z-N.z,(r.y-N.y)*.5);$e.set(r.x,r.y,r.z).project(Se);{let l=$e.z<1&&Math.abs($e.x)<1,c=o*(l?1:3);o<170&&c<e&&(e=c,ch=r)}let a=N.fly?1500+N.y*2:430;r.on=!Ke&&!er&&!(Oe&&!Oe.air&&o>120)&&$e.z<1&&o<a&&o>14&&Math.abs($e.x)<.94&&Math.abs($e.y)<.82,r.d=o,r.on&&!N.fly&&(((Ma+r.x|0)%4==0||r.los==null)&&(r.los=Zb(r)),r.on=r.los),r.sx=($e.x*.5+.5)*i,r.sy=(-$e.y*.5+.5)*t,r.on?n.push(r):r.e.style.opacity=0}n.sort((r,o)=>r.d-o.d);let s=[];n.forEach((r,o)=>{if(o>9||s.some(a=>Math.abs(a.sx-r.sx)<170&&Math.abs(a.sy-r.sy)<44)){r.e.style.opacity=0;return}s.push(r),r.e.style.opacity=Ie(1.25-r.d/(N.fly?2600:430),.35,1),r.e.style.transform=`translate(-50%,-100%) translate(${r.sx|0}px,${r.sy|0}px)`,r.s.textContent=r.d>=1e3?(r.d/1e3).toFixed(1)+" km":Math.round(r.d/10)*10+" m"})}var mh=()=>cd&&Af()||ch,Z0=i=>i.yr!=null;function Sa(i){let t=Zt("#card"),[e,n,s]=Z0(i)?[i.n,i.yr,i.t]:Ef(i);Zt("#card h2").textContent=e,Zt("#card small").textContent=n,Zt("#card p").textContent=s,t.classList.add("on"),Ct.cardL=i,Zt("#mark b").textContent=e,Zt("#chint").innerHTML=ui?"<b>LB</b> <b>RB</b> other places here, <b>B</b> closes":ph()?"Tap another name to read about it. Tap here to close.":"<b>Q</b> other places here, <b>E</b> closes",xh()}function wa(){if(Zt("#card").classList.contains("on")){gh();return}let i=mh();if(!i){Qe("Nothing to tell you about here");return}Sa(i)}function gh(){Zt("#card").classList.remove("on"),Ct.cardL=null,xh()}function hh(i){let t=[...Pf(),...Gn.filter(n=>n.on&&n.d<430).map(n=>[n,n.sx])].sort((n,s)=>n[1]-s[1]).map(n=>n[0]);if(!t.length)return;let e=t.indexOf(Ct.cardL);Sa(t[e<0?0:(e+i+t.length)%t.length])}function Jb(i){let t=i.x-N.x,e=i.z-N.z,n=Math.hypot(t,e),s=((Math.atan2(-t,-e)-N.yaw+Math.PI*3)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI,r=Math.abs(s),o=r<.3?"straight ahead":r>2.5?"behind you":r<1.1?s>0?"ahead on the left":"ahead on the right":s>0?"on your left":"on your right";return(n<950?Math.max(5,Math.round(n/5)*5)+" m":(n/1e3).toFixed(1)+" km")+", "+o}function xh(){let i=Zt("#mark"),t=Zt("#card").classList.contains("on")&&!Ke&&!er&&Ct.cardL,e=mh();for(let y of Gn)y.e.classList.toggle("cand",!t&&y==e),y.e.classList.toggle("gone",y==t);if(Rf(t||null,t?null:e),i.classList.toggle("on",!!t),!t)return;let n=innerWidth,s=innerHeight,r=Z0(t)?t.y:Ze(t.x,t.z)+3.1;$e.set(t.x,r,t.z).applyMatrix4(Se.matrixWorldInverse);let o=$e.z>-.1,a=$e.x,l=$e.y;$e.set(t.x,r,t.z).project(Se);let c=($e.x*.5+.5)*n,h=(-$e.y*.5+.5)*s,u=i.offsetWidth/2+10,d=Math.max(64,i.offsetHeight+58),p="";(o||c<u||c>n-u)&&(p=(o?a:c-n/2)<0?"l":"r",o&&(h=s*.45)),c=p=="l"?u:p=="r"?n-u:c,h=Ie(h,d,s*.62),i.className="on "+p,i.style.transform=`translate(-50%,-100%) translate(${c|0}px,${h|0}px)`;let m=Jb(t);Zt("#cdir").textContent!=m&&(Zt("#cdir").textContent=m)}function J0(i,t){for(let n of Gn)if(n.on&&+n.e.style.opacity>0&&Kf(n.e,i,t))return Sa(n),!0;let e=If(n=>Kf(n,i,t));return e?(Sa(e),!0):Ct.cardL&&Kf(Zt("#mark"),i,t)?(gh(),!0):!1}var Kf=(i,t,e)=>{let n=i.getBoundingClientRect(),s=10;return n.width&&t>n.left-s&&t<n.right+s&&e>n.top-s&&e<n.bottom+s};function K0(){er=!er,document.body.classList.toggle("clean",er),er&&Qe("Clean view. D-pad up to bring the labels back")}function uh(i){Ct.q=i,li=Hi().px[1],ir(),L0(),Qe("Graphics: "+Hi().n)}var jr=0;function sd(i){do jr=(jr+i+Gn.length)%Gn.length;while(!Qn(Gn[jr].x,Gn[jr].z));pd(jr)}function pd(i){let t=Gn[i];jr=i,gh(),md(()=>{if(i==0){rd();return}let e=t.x,n=t.z,s=null,r=Zc(e,n)?40:Math.max(8,t.y-3-Ze(e,n)),o=Ie(r*1.5,26,95);for(let a=20;a<=125;a+=5)for(let l=0;l<24;l++){let c=l*.2618,h=e+Math.sin(c)*a,u=n+Math.cos(c)*a;if(!k0(h,u)||!Qn(h,u)||Zc(h,u))continue;let d=0;for(;d<a&&Pn(h-Math.sin(c)*d,u-Math.cos(c)*d)!=1;)d+=1;let p=a-d,m=0;for(let _=0;_<8;_++)Pn(h+Math.cos(_*.785)*3,u+Math.sin(_*.785)*3)!=1&&m++;let y=0;for(let _=0;_<8;_++)Pn(h+Math.cos(_*.785)*9,u+Math.sin(_*.785)*9)!=1&&y++;let x=(y<4?-25:0)-Math.max(0,o-a)*.5+Math.min(d,o)-p*.9+m*1.5-Math.abs(d-o)*.35;(!s||x>s[0])&&(s=[x,h,u])}s?io(s[1],s[2]):io(e,n),N.yaw=Math.atan2(N.x-e,N.z-n),N.pitch=Ie(Math.atan2(t.y-3-N.y,Math.hypot(N.x-e,N.z-n))*.55,.02,.55)}),Qe(t.n)}function md(i){Zt("#fade").classList.add("on"),setTimeout(async()=>{i();{let t=performance.now();for(no();!z0()&&performance.now()-t<9e3;)await new Promise(e=>setTimeout(e,60)),no()}setTimeout(()=>Zt("#fade").classList.remove("on"),120)},240)}function rd(){let[i,t]=Ct.alley(18.5,-.75),[e,n]=Ct.alley(40,-.2);io(i,t),N.yaw=Math.atan2(i-e,t-n),N.pitch=.06}function fh(){let i=ui;Zt("#keys").innerHTML=i?"<b>Y</b>fly / land<b>RT</b>faster<b>B</b>about this place<b>LB RB</b>next landmark<b>\u2630</b>map<b>\u25C4 \u25BA</b>time of day":"<b>WASD</b>move<b>mouse</b>look<b>Shift</b>faster<b>F</b>fly / land<b>E</b>about this place<b>M</b>map<b>[&nbsp;]</b>time of day"}var j0,fi=Zt("#map"),Bt=fi.getContext("2d");function hs(){Ke=!Ke,document.body.classList.toggle("menu",Ke),Ke?(document.pointerLockElement&&document.exitPointerLock(),jt.x=N.x,jt.z=N.z,os=null,Mf()):(Zt("#find").blur(),Q0())}var os=null,ci=null,fn=null,_a=null,ma=!1,gd=(i,t)=>{let e=(t-4.9003)*67900,n=-(i-52.3789)*111250;if(!(Math.hypot(e,n)<25e3))return isFinite(e+n)?[e,n,1]:null;for(let s=0;s<6;s++){let[r,o]=Hc(e,n);e+=(t-o)*67900,n-=(i-r)*111250}return[e,n]};function Q0(){_a!=null&&(navigator.geolocation.clearWatch(_a),_a=null),fn=null,ma=!1}function tg(){if(fn){Qn(fn.x,fn.z)?od(fn.x,fn.z,"You are here"):P0();return}if(!navigator.geolocation){Qe("This device cannot share its location");return}ma=!0,Qe("Finding you"),_a==null&&(_a=navigator.geolocation.watchPosition(i=>{let t=gd(i.coords.latitude,i.coords.longitude);if(!t)return;let e=!fn;fn={x:t[0],z:t[1],r:i.coords.accuracy||20},e&&ma&&(ma=!1,Qn(fn.x,fn.z)?od(fn.x,fn.z,"You are here"):P0())},i=>{ma=!1,Q0(),Qe(i.code==1?"Location is switched off for this app. Allow it in your browser or phone settings":"No position yet. Try again outdoors")},{enableHighAccuracy:!0,maximumAge:5e3,timeout:2e4}))}function P0(){let i=Math.hypot(fn.x,fn.z)/1e3;Qe(`You are ${i<10?i.toFixed(1):Math.round(i)} km from Centraal, outside this map`)}Zt("#me").onclick=()=>tg();function od(i,t,e,n){os=e?{x:i,z:t,n:e}:null,ci=[i,t],!n&&jt.s<1.6&&(jt.s=2.2)}var _h=()=>os&&Math.hypot(os.x-jt.x,os.z-jt.z)<12?os.n:null;function Kb(i,t){let e=1100/jt.s*i;if(ci){let n=1-Math.exp(-i*11);jt.x+=(ci[0]-jt.x)*n,jt.z+=(ci[1]-jt.z)*n,Math.hypot(ci[0]-jt.x,ci[1]-jt.z)<.3&&([jt.x,jt.z]=ci,ci=null)}if(nr){(Dt.mx||Dt.my)&&(ci=null,vf()),jt.x+=Dt.mx*e,jt.z+=Dt.my*e,jt.s=Ie(jt.s*Math.exp(-Dt.ly*1.6*i),.25,8),jf-=i;let n=s=>nr.buttons[s]&&nr.buttons[s].pressed;for(let[s,r]of[[13,()=>Xc(1)],[12,()=>Xc(-1)],[14,()=>qc(-1)],[15,()=>qc(1)]])n(s)&&(t[s]||jf<0)&&(jf=t[s]?.35:.08,r());t[0]&&(_f()||eg()),t[2]&&!bf()&&sa(jt.x,jt.z,_h()),t[1]&&hs(),t[3]&&ra(1),t[4]&&!Yc(-1)&&ra(-1),t[5]&&!Yc(1)&&ra(1)}Ke&&ng()}var jf=0;function eg(){let i=jt.x,t=jt.z,e=_h(),n=Gn.findIndex(s=>s.n==e);if(!Qn(i,t)){Qe("That is outside the map");return}if(hs(),n>=0){pd(n);return}md(()=>{io(i,t)||Qe("No dry land there")})}function ng(){let i=fi.clientWidth,t=fi.clientHeight,e=jt.s*.6,n=Math.min(2,devicePixelRatio||1);fi.width=i*n,fi.height=t*n,Bt.setTransform(n,0,0,n,0,0),jt.x=Ie(jt.x,-3300,2400),jt.z=Ie(jt.z,-2400,3100),Bt.fillStyle="#24282e",Bt.fillRect(0,0,i,t);let s=a=>(a-jt.x)*e+i/2,r=a=>(a-jt.z)*e+t/2;Bt.imageSmoothingEnabled=!0,Bt.drawImage(j0,s(Et.x0-Et.ox),r(-(Et.y1-Et.oy)),(Et.x1-Et.x0)*e,(Et.y1-Et.y0)*e),Sf(Bt,s,r,e,i,t),Bt.font='600 13px "Segoe UI",system-ui',Bt.textAlign="center";for(let a of Gn){let l=s(a.x),c=r(a.z);l<-50||c<0||l>i+50||c>t||(Bt.fillStyle="#ffb547",Bt.beginPath(),Bt.arc(l,c,4,0,7),Bt.fill(),e>.5&&(Bt.lineWidth=3,Bt.strokeStyle="#15181c",Bt.strokeText(a.n,l,c-9),Bt.fillStyle="#fff",Bt.fillText(a.n,l,c-9)))}if(wf(Bt,s,r),fn){let a=s(fn.x),l=r(fn.z);Bt.fillStyle="#3d8bff33",Bt.beginPath(),Bt.arc(a,l,Math.max(8,fn.r*e),0,7),Bt.fill(),Bt.fillStyle="#3d8bff",Bt.strokeStyle="#fff",Bt.lineWidth=3,Bt.beginPath(),Bt.arc(a,l,8,0,7),Bt.fill(),Bt.stroke()}Bt.save(),Bt.translate(s(N.x),r(N.z)),Bt.rotate(-N.yaw),Bt.fillStyle="#ff4d3d",Bt.strokeStyle="#fff",Bt.lineWidth=2,Bt.beginPath(),Bt.moveTo(0,-12),Bt.lineTo(8,9),Bt.lineTo(0,5),Bt.lineTo(-8,9),Bt.closePath(),Bt.fill(),Bt.stroke(),Bt.restore(),Bt.strokeStyle="#fff",Bt.lineWidth=2,Bt.beginPath(),Bt.arc(i/2,t/2,11,0,7),Bt.moveTo(i/2-18,t/2),Bt.lineTo(i/2-6,t/2),Bt.moveTo(i/2+6,t/2),Bt.lineTo(i/2+18,t/2),Bt.moveTo(i/2,t/2-18),Bt.lineTo(i/2,t/2-6),Bt.moveTo(i/2,t/2+6),Bt.lineTo(i/2,t/2+18),Bt.stroke();let o=Qn(jt.x,jt.z);{let a=ci?os?os.n:Zt("#pname").textContent:o?_h()||dd(jt.x,jt.z)||"Here":"Outside the map";Zt("#pname").textContent!=a&&(Zt("#pname").textContent=a),Zt("#under").classList.toggle("no",!o)}}var rs=new Map,va=0,ya=0;fi.onpointerdown=i=>{rs.set(i.pointerId,[i.clientX,i.clientY]),fi.setPointerCapture?.(i.pointerId),rs.size==1&&(va=0),ya=0};fi.onpointermove=i=>{let t=rs.get(i.pointerId);if(!t)return;let e=jt.s*.6;if(rs.size==1){let n=i.clientX-t[0],s=i.clientY-t[1];va+=Math.abs(n)+Math.abs(s),va>6&&(ci=null,jt.x-=n/e,jt.z-=s/e)}if(rs.set(i.pointerId,[i.clientX,i.clientY]),rs.size==2){va=99;let[n,s]=[...rs.values()],r=Math.hypot(n[0]-s[0],n[1]-s[1]);ya&&(jt.s=Ie(jt.s*r/ya,.25,8)),ya=r}};fi.onpointerup=fi.onpointercancel=i=>{if(rs.size==1&&va<=6&&i.type=="pointerup"){let t=fi.getBoundingClientRect(),e=jt.s*.6;os=null,ci=[jt.x+(i.clientX-t.left-t.width/2)/e,jt.z+(i.clientY-t.top-t.height/2)/e]}rs.delete(i.pointerId),ya=0};fi.onwheel=i=>{jt.s=Ie(jt.s*Math.exp(-i.deltaY*.0012),.25,8),i.preventDefault()};addEventListener("keydown",i=>{if(i.target.id=="find"){i.code=="Escape"&&hs(),i.code=="Enter"&&(Zt("#list .row")?.click(),Zt("#find").blur());return}if(i.target.tagName!="INPUT"&&!_n[i.code]&&(_n[i.code]=!0,(i.code=="KeyM"||i.code=="Escape"&&Ke)&&hs(),!Ke)){if(Oe){let t={Space:"pause",Escape:"stop",KeyF:"air",BracketLeft:"slow",BracketRight:"fast",KeyN:"next",KeyB:"back"}[i.code];t&&is(t),i.preventDefault();return}i.code=="KeyF"&&fd(),i.code=="KeyE"&&wa(),i.code=="KeyQ"&&(Zt("#card").classList.contains("on")?hh(1):wa()),i.code=="BracketLeft"&&(jn-=1),i.code=="BracketRight"&&(jn+=1),i.code=="KeyH"&&K0(),i.code=="KeyG"&&uh((Ct.q+1)%3),i.code=="KeyN"&&sd(1),i.code=="Space"&&!N.fly&&N.ground&&(N.vy=4.2,N.ground=!1),["Space","ArrowUp","ArrowDown"].includes(i.code)&&i.preventDefault()}});addEventListener("keyup",i=>{_n[i.code]=!1});addEventListener("blur",()=>{for(let i in _n)_n[i]=!1});ba.onclick=()=>{!je&&!document.body.classList.contains("tch")&&!Ke&&!Ta.has("shot")&&ba.requestPointerLock?.()};addEventListener("mousemove",i=>{document.pointerLockElement==ba&&!Ke&&(N.yaw-=i.movementX*.0021,N.pitch=Ie(N.pitch-i.movementY*.0021*(Ct.inv?-1:1),-1.5,1.5))});document.querySelectorAll("#tour button").forEach(i=>i.onclick=()=>is(i.dataset.k));Zt("#mclose").onclick=()=>hs();Zt("#open").onclick=()=>hs();function ir(){let i=innerWidth,t=innerHeight;ke.setPixelRatio(Math.min(li,je?devicePixelRatio:1.5)),ke.setSize(i,t,!1),Se.aspect=i/t,Se.updateProjectionMatrix();let e=je?1:Hi().ref==1?.5:1;nd.setSize(Math.max(2,i*e|0),Math.max(2,t*e|0))}addEventListener("resize",ir);var ad=0,Qf=0,sh=0;function ld(){Ma++,we.uTime.value=performance.now()/1e3%3600;let i=Math.max(0,N.y-2);Se.position.set(N.x,N.y+(N.fly?.6:N.eye+Math.sin(N.bob*3.14)*.022*Math.min(1,Math.hypot(N.vx,N.vz)/2)),N.z),Se.rotation.set(N.pitch,N.yaw,0,"YXZ"),Se.near=Ie(.08+i*.012,.08,3),Se.updateProjectionMatrix(),Se.updateMatrixWorld(),we.uEye.value.copy(Se.position);let t=Math.min(Fb(),(je?Ie(800+i*4,800,1450):Ie(1e3+i*42,1e3,7e3))*Hi().d*(Ct.dk||1));we.uFog.value=je||t<900?1.65/t:1.35/Ie(t*1.15,900,8500),ke.info.reset(),kb(),Vb(),we.uEye.value.copy(Se.position),Wb(),ud(Se,t,0),ke.setClearColor(0,1),ke.clear(),ke.render(oh,Se),ke.render(Vn,Se)}function ig(i){requestAnimationFrame(ig);let t=i-ad;ad=i;let e=Math.min(.05,t/1e3);if(V0(e),Math.abs(jn-Ti)>.001&&(Ti+=(jn-Ti)*(1-Math.exp(-e*2.2)),jn>=24&&Ti>=24&&(Ti-=24,jn-=24),jn<0&&Ti<0&&(Ti+=24,jn+=24)),Y0(e),(!Ke||Ma%10==0)&&ld(),Ma%2==0&&($0(),Tf(Ke||er),xh()),i-R0>350){R0=i;let n=$b()?"Haringpakkerssteeg":dd(N.x,N.z);n!=id&&(id=n,Zt("#st").textContent=n);let s=(Ti+24)%24;Zt("#hr").textContent=String(s|0).padStart(2,"0")+":"+String(s%1*60|0).padStart(2,"0")+(N.fly&&"  \xB7  "+Math.max(0,N.y-Ze(N.x,N.z))|0||""),Zt("#hr").textContent=String(s|0).padStart(2,"0")+":"+String(s%1*60|0).padStart(2,"0")+(N.fly?`  \xB7  ${Math.max(0,Math.round(N.y-Ze(N.x,N.z)))} m up`:"");let r=mh(),o=r?r.n:"";Zt("#near").textContent=o&&!Zt("#card").classList.contains("on")?!ui&&ph()?o:`${ui?"B":"E"}  ${o}`:"",Zt("#card").classList.contains("on")&&Ct.cardL&&Math.hypot(Ct.cardL.x-N.x,Ct.cardL.z-N.z)>(Ct.cardL.yr==null?60:450)&&gh()}if(i-v0>250&&(v0=i,no(),document.body.classList.toggle("fly",N.fly&&!Oe),Zt("#tfly").textContent=N.fly?"Land":"Fly"),Ke||r0(t),t<200&&!Ke&&(Qf+=t,sh++,sh>=45)){let n=Qf/sh,[s,r]=Hi().px;Ct.ms=n,je&&!Ct.half&&n>31&&n<36&&li<=s&&(Ct.hc=(Ct.hc||0)+1)>4&&(Ct.half=1,Ct.dk=1,li=(s+r)/2,ir());let o=Ct.half?37:18.6,a=Ct.half?34.5:16.9;n>o&&li>s?(li=Math.max(s,li-.08),ir()):n>o&&li<=s?Ct.dk=Math.max(.45,(Ct.dk||1)-.08):n<a&&(Ct.dk||1)<1?Ct.dk=Math.min(1,Ct.dk+.04):n<a&&li<r&&(Ct.up=(Ct.up||0)+1)>6&&(li=Math.min(r,li+.05),Ct.up=0,ir()),n>a+.6&&(Ct.up=0),Qf=sh=0}}var xd={build:"3",phone:je,quiet:Ta.has("shot"),home:!!navigator.standalone||matchMedia("(display-mode: standalone)").matches||matchMedia("(display-mode: fullscreen)").matches,touring:()=>!!Oe,fly:()=>fd(),tap:(i,t)=>{J0(i,t)||H0(i,t)},changed:i=>{i&&(ui=!1),fh()},now:()=>({street:id||"the alley",fly:N.fly,tiles:[...ls.values()].filter(i=>i.ok).length,tris:(ke.info.render.triangles/1e6).toFixed(2),px:li.toFixed(1)}),stats:()=>({...xd.now(),q:Hi().n,dk:(Ct.dk||1).toFixed(2)+(Ct.half?", 30 fps mode":""),load:Ct.load,gpu:(()=>{try{let i=ke.getContext(),t=i.getExtension("WEBGL_debug_renderer_info");return i.getParameter(t?t.UNMASKED_RENDERER_WEBGL:i.RENDERER)}catch{return"?"}})()})};ba.addEventListener("webglcontextlost",i=>{i.preventDefault(),Zt("#lost").classList.add("on")});Zt("#again").onclick=()=>location.reload();Zt("#shx").onclick=()=>ca();"serviceWorker"in navigator&&location.protocol!="file:"&&navigator.serviceWorker.register("sw.js").catch(()=>{});async function sg(){if(!location.hash.startsWith("#w="))return;let i=await th(location.hash);if(history.replaceState(null,"",location.pathname+location.search),!i||!i.stops.length){Qe("That walk link is damaged");return}$c(i),je&&!xd.home&&Vf(i)}addEventListener("hashchange",sg);var jb=()=>{let i=(jn+24)%24;return String(i|0).padStart(2,"0")+":"+String(Math.round(i%1*60)).padStart(2,"0")},Qb={phone:je,send:i=>zf(i),bring:()=>Gf(i=>$c(i),(i,t)=>{let e=gd(i,t);return e&&!e[2]?e:null}),report:()=>o0(),clock:jb,time:i=>{jn+=i},db:gn,ready:Yf,check:()=>Jr(je),saveAll:i=>$f(je,i)};(async()=>{try{await Nb(),j0=await D0(AMS.photos.map),Ub(),zb(),await Bb(),Yb(),await xf({P:N,H:Et,U:we,ST:Ct,scene:Vn,cam:Se,terr:Ze,surf:xa,cell:Pn,roofH:Ls,inside:Qn,place:io,fade:md,toast:Qe,mat:tr,lms:Gn,mapC:jt,focus:od,pickName:_h,goto:eg,closeMenu:()=>{Ke&&hs()},padOn:()=>ui&&!!nr,saveSt:L0,setQ:uh,QL:Hi,X:Qb},Ct.sd),cd=!0,ir(),fh(),rd(),window.G={choose:Sa,others:hh,tapLabel:J0,marker:xh,cand:mh,get near(){return ch},tapWalk:H0,goTo:q0,local:gd,whereAmI:tg,SH:Hf,DB:Zf,get auto(){return hi},stop:()=>{hi=null},touchy:ph,stream:()=>no(),tilesInfo:()=>[ls.size,sr.length],get hb(){return Is(Et.hboats[0],Et.hboats[1]*6,Float32Array)},PL:Lf,H:Et,P:N,U:we,ST:Ct,R:ke,cam:Se,draw:ld,step:Y0,control:V0,place:io,lms:Gn,goLM:pd,cell:Pn,terr:Ze,roofH:Ls,inside:Qn,street:dd,setHour:i=>{Ti=jn=i},setQ:uh,toggleMenu:hs,tags:$0,mapC:jt,drawMap:ng,size:ir,inp:Dt,K:_n,info:wa,fr:()=>Ma,list,start:rd,blocked:cs,surf:xa},Qr(.97,"Opening the door");{i0({...xd,info:()=>wa()}),N.vx=N.vz=0,no();for(let i=0;!z0()&&i<900;i++)await new Promise(t=>setTimeout(t,60)),no(),i%8==0&&Qr(.7+.25*Math.min(1,i/80),"Laying out the first streets");Ct.load=((performance.now()-Ct.t0)/1e3).toFixed(1)}ld(),Zt("#load").classList.add("off"),Ta.has("shot")?window.READY=1:requestAnimationFrame(i=>{ad=i,ig(i)}),sg(),setTimeout(()=>{Zt("#sharebox.on,#help.on")||Qe("Haringpakkerssteeg, Amsterdam")},900)}catch(i){console.error(i),Zt("#ltxt").textContent="Could not start: "+(i.message||i)}})();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
