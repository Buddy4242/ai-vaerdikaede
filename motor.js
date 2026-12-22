(()=>{var jd=Object.defineProperty;var Qd=(i,t)=>{for(var e in t)jd(i,e,{get:t[e],enumerable:!0})};var Dh=0,wc=1,Fh=2;var Yr=1,Oh=2,or=3,Ji=0,mn=1,Hn=2,ci=0,lr=1,Ac=2,Tc=3,Ec=4,$r=5;var ui=100,Bh=101,kh=102,zh=103,Vh=104,Eo=200,ys=201,Gh=202,Hh=203,Cc=204,Rc=205,Wh=206,Xh=207,qh=208,Co=209,Yh=210,$h=211,Kh=212,Zh=213,Jh=214,Za=0,Ja=1,ja=2,er=3,Qa=4,to=5,eo=6,no=7,Pc=0,jh=1,Qh=2,Pn=0,Ic=1,Lc=2,Nc=3,Uc=4,Dc=5,Fc=6,Oc=7;var Bc=300,ji=301,Ms=302,Ro=303,Po=304,Kr=306,wi=1e3,zn=1001,io=1002,Ze=1003,tf=1004;var Zr=1005;var Ue=1006,Io=1007;var Wn=1008;var tn=1009,kc=1010,zc=1011,cr=1012,Lo=1013,Qn=1014,ti=1015,In=1016,No=1017,Uo=1018,ur=1020,Vc=35902,Gc=35899,Hc=1021,Wc=1022,un=1023,ai=1026,Qi=1027,Jr=1028,Do=1029,ts=1030,Fo=1031;var Oo=1033,jr=33776,Qr=33777,ta=33778,ea=33779,Bo=35840,ko=35841,zo=35842,Vo=35843,Go=36196,Ho=37492,Wo=37496,Xo=37488,qo=37489,na=37490,Yo=37491,$o=37808,Ko=37809,Zo=37810,Jo=37811,jo=37812,Qo=37813,tl=37814,el=37815,nl=37816,il=37817,sl=37818,rl=37819,al=37820,ol=37821,ll=36492,cl=36494,ul=36495,hl=36283,fl=36284,ia=36285,dl=36286;var Ir=2300,so=2301,$a=2302,xc=2303,_c=2400,yc=2401,Mc=2402;var ef=3200;var Xc=0,nf=1,Ai="",pn="srgb",ms="srgb-linear",Lr="linear",ye="srgb";var Ka=7680;var sf=519,rf=512,af=513,of=514,pl=515,lf=516,cf=517,ml=518,uf=519,hf=35044;var sa="300 es",jn=2e3,Nr=2001;function tp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ep(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ur(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ff(){let i=Ur("canvas");return i.style.display="block",i}var gh={},nr=null;function qc(...i){let t="THREE."+i.shift();nr?nr("log",t,...i):console.log(t,...i)}function df(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function zt(...i){i=df(i);let t="THREE."+i.shift();if(nr)nr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Gt(...i){i=df(i);let t="THREE."+i.shift();if(nr)nr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ps(...i){let t=i.join(" ");t in gh||(gh[t]=!0,zt(...i))}function pf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var mf={[Za]:Ja,[ja]:eo,[Qa]:no,[er]:to,[Ja]:Za,[eo]:ja,[no]:Qa,[to]:er},oi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Zl=Math.PI/180,ro=180/Math.PI;function ra(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]+"-"+an[t&255]+an[t>>8&255]+"-"+an[t>>16&15|64]+an[t>>24&255]+"-"+an[e&63|128]+an[e>>8&255]+"-"+an[e>>16&255]+an[e>>24&255]+an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]).toLowerCase()}function ce(i,t,e){return Math.max(t,Math.min(e,i))}function np(i,t){return(i%t+t)%t}function Jl(i,t,e){return(1-e)*i+e*t}function Tr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:case Uint8ClampedArray:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function vn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var Jc=class Jc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Jc.prototype.isVector2=!0;var oe=Jc,li=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],f=n[s+2],u=n[s+3],h=r[a+0],p=r[a+1],x=r[a+2],M=r[a+3];if(u!==M||c!==h||l!==p||f!==x){let m=c*h+l*p+f*x+u*M;m<0&&(h=-h,p=-p,x=-x,M=-M,m=-m);let d=1-o;if(m<.9995){let T=Math.acos(m),P=Math.sin(T);d=Math.sin(d*T)/P,o=Math.sin(o*T)/P,c=c*d+h*o,l=l*d+p*o,f=f*d+x*o,u=u*d+M*o}else{c=c*d+h*o,l=l*d+p*o,f=f*d+x*o,u=u*d+M*o;let T=1/Math.sqrt(c*c+l*l+f*f+u*u);c*=T,l*=T,f*=T,u*=T}}t[e]=c,t[e+1]=l,t[e+2]=f,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],f=n[s+3],u=r[a],h=r[a+1],p=r[a+2],x=r[a+3];return t[e]=o*x+f*u+c*p-l*h,t[e+1]=c*x+f*h+l*u-o*p,t[e+2]=l*x+f*p+o*h-c*u,t[e+3]=f*x-o*u-c*h-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),f=o(s/2),u=o(r/2),h=c(n/2),p=c(s/2),x=c(r/2);switch(a){case"XYZ":this._x=h*f*u+l*p*x,this._y=l*p*u-h*f*x,this._z=l*f*x+h*p*u,this._w=l*f*u-h*p*x;break;case"YXZ":this._x=h*f*u+l*p*x,this._y=l*p*u-h*f*x,this._z=l*f*x-h*p*u,this._w=l*f*u+h*p*x;break;case"ZXY":this._x=h*f*u-l*p*x,this._y=l*p*u+h*f*x,this._z=l*f*x+h*p*u,this._w=l*f*u-h*p*x;break;case"ZYX":this._x=h*f*u-l*p*x,this._y=l*p*u+h*f*x,this._z=l*f*x-h*p*u,this._w=l*f*u+h*p*x;break;case"YZX":this._x=h*f*u+l*p*x,this._y=l*p*u+h*f*x,this._z=l*f*x-h*p*u,this._w=l*f*u-h*p*x;break;case"XZY":this._x=h*f*u-l*p*x,this._y=l*p*u-h*f*x,this._z=l*f*x+h*p*u,this._w=l*f*u+h*p*x;break;default:zt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],f=e[6],u=e[10],h=n+o+u;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(f-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(f-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+f)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ce(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,f=e._w;return this._x=n*f+a*o+s*l-r*c,this._y=s*f+a*c+r*o-n*l,this._z=r*f+a*l+n*c-s*o,this._w=a*f-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),f=Math.sin(l);c=Math.sin(c*l)/f,e=Math.sin(e*l)/f,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},jc=class jc{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(vh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(vh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),f=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+c*l+a*u-o*f,this.y=n+c*f+o*l-r*u,this.z=s+c*u+r*f-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return jl.copy(this).projectOnVector(t),this.sub(jl)}reflect(t){return this.sub(jl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};jc.prototype.isVector3=!0;var W=jc,jl=new W,vh=new li,Qc=class Qc{constructor(t,e,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let f=this.elements;return f[0]=t,f[1]=s,f[2]=o,f[3]=e,f[4]=r,f[5]=c,f[6]=n,f[7]=a,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],f=n[4],u=n[7],h=n[2],p=n[5],x=n[8],M=s[0],m=s[3],d=s[6],T=s[1],P=s[4],y=s[7],b=s[2],S=s[5],C=s[8];return r[0]=a*M+o*T+c*b,r[3]=a*m+o*P+c*S,r[6]=a*d+o*y+c*C,r[1]=l*M+f*T+u*b,r[4]=l*m+f*P+u*S,r[7]=l*d+f*y+u*C,r[2]=h*M+p*T+x*b,r[5]=h*m+p*P+x*S,r[8]=h*d+p*y+x*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],f=t[8];return e*a*f-e*o*l-n*r*f+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],f=t[8],u=f*a-o*l,h=o*c-f*r,p=l*r-a*c,x=e*u+n*h+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/x;return t[0]=u*M,t[1]=(s*l-f*n)*M,t[2]=(o*n-s*a)*M,t[3]=h*M,t[4]=(f*e-s*c)*M,t[5]=(s*r-o*e)*M,t[6]=p*M,t[7]=(n*c-l*e)*M,t[8]=(a*e-n*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return ps("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ql.makeScale(t,e)),this}rotate(t){return ps("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ql.makeRotation(-t)),this}translate(t,e){return ps("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ql.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Qc.prototype.isMatrix3=!0;var Kt=Qc,Ql=new Kt,xh=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_h=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ip(){let i={enabled:!0,workingColorSpace:ms,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ye&&(s.r=bi(s.r),s.g=bi(s.g),s.b=bi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ye&&(s.r=tr(s.r),s.g=tr(s.g),s.b=tr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ai?Lr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ps("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ps("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ms]:{primaries:t,whitePoint:n,transfer:Lr,toXYZ:xh,fromXYZ:_h,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:pn},outputColorSpaceConfig:{drawingBufferColorSpace:pn}},[pn]:{primaries:t,whitePoint:n,transfer:ye,toXYZ:xh,fromXYZ:_h,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:pn}}}),i}var ae=ip();function bi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function tr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Vs,ao=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Vs===void 0&&(Vs=Ur("canvas")),Vs.width=t.width,Vs.height=t.height;let s=Vs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Vs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ur("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=bi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(bi(e[n]/255)*255):e[n]=bi(e[n]);return{data:e,width:t.width,height:t.height}}else return zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},sp=0,ir=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=ra(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(tc(s[a].image)):r.push(tc(s[a]))}else r=tc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function tc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ao.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(zt("Texture: Unable to serialize Texture."),{})}var rp=0,ec=new W,ln=class i extends oi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=zn,s=zn,r=Ue,a=Wn,o=un,c=tn,l=i.DEFAULT_ANISOTROPY,f=Ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rp++}),this.uuid=ra(),this.name="",this.source=new ir(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new oe(0,0),this.repeat=new oe(1,1),this.center=new oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(ec).x}get height(){return this.source.getSize(ec).y}get depth(){return this.source.getSize(ec).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){zt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Bc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case wi:t.x=t.x-Math.floor(t.x);break;case zn:t.x=t.x<0?0:1;break;case io:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case wi:t.y=t.y-Math.floor(t.y);break;case zn:t.y=t.y<0?0:1;break;case io:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=Bc;ln.DEFAULT_ANISOTROPY=1;var tu=class tu{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],f=c[4],u=c[8],h=c[1],p=c[5],x=c[9],M=c[2],m=c[6],d=c[10];if(Math.abs(f-h)<.01&&Math.abs(u-M)<.01&&Math.abs(x-m)<.01){if(Math.abs(f+h)<.1&&Math.abs(u+M)<.1&&Math.abs(x+m)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let P=(l+1)/2,y=(p+1)/2,b=(d+1)/2,S=(f+h)/4,C=(u+M)/4,_=(x+m)/4;return P>y&&P>b?P<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(P),s=S/n,r=C/n):y>b?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=S/s,r=_/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=C/r,s=_/r),this.set(n,s,r,e),this}let T=Math.sqrt((m-x)*(m-x)+(u-M)*(u-M)+(h-f)*(h-f));return Math.abs(T)<.001&&(T=1),this.x=(m-x)/T,this.y=(u-M)/T,this.z=(h-f)/T,this.w=Math.acos((l+p+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this.w=ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this.w=ce(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};tu.prototype.isVector4=!0;var Ae=tu,oo=class extends oi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ue,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ae(0,0,t,e),this.scissorTest=!1,this.viewport=new Ae(0,0,t,e),this.textures=[];let s={width:t,height:e,depth:n.depth},r=new ln(s),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ue,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ir(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qe=class extends oo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Dr=class extends ln{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var gs=class extends ln{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var To=class To{constructor(t,e,n,s,r,a,o,c,l,f,u,h,p,x,M,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,f,u,h,p,x,M,m)}set(t,e,n,s,r,a,o,c,l,f,u,h,p,x,M,m){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=c,d[2]=l,d[6]=f,d[10]=u,d[14]=h,d[3]=p,d[7]=x,d[11]=M,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new To().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Gs.setFromMatrixColumn(t,0).length(),r=1/Gs.setFromMatrixColumn(t,1).length(),a=1/Gs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),f=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let h=a*f,p=a*u,x=o*f,M=o*u;e[0]=c*f,e[4]=-c*u,e[8]=l,e[1]=p+x*l,e[5]=h-M*l,e[9]=-o*c,e[2]=M-h*l,e[6]=x+p*l,e[10]=a*c}else if(t.order==="YXZ"){let h=c*f,p=c*u,x=l*f,M=l*u;e[0]=h+M*o,e[4]=x*o-p,e[8]=a*l,e[1]=a*u,e[5]=a*f,e[9]=-o,e[2]=p*o-x,e[6]=M+h*o,e[10]=a*c}else if(t.order==="ZXY"){let h=c*f,p=c*u,x=l*f,M=l*u;e[0]=h-M*o,e[4]=-a*u,e[8]=x+p*o,e[1]=p+x*o,e[5]=a*f,e[9]=M-h*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let h=a*f,p=a*u,x=o*f,M=o*u;e[0]=c*f,e[4]=x*l-p,e[8]=h*l+M,e[1]=c*u,e[5]=M*l+h,e[9]=p*l-x,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let h=a*c,p=a*l,x=o*c,M=o*l;e[0]=c*f,e[4]=M-h*u,e[8]=x*u+p,e[1]=u,e[5]=a*f,e[9]=-o*f,e[2]=-l*f,e[6]=p*u+x,e[10]=h-M*u}else if(t.order==="XZY"){let h=a*c,p=a*l,x=o*c,M=o*l;e[0]=c*f,e[4]=-u,e[8]=l*f,e[1]=h*u+M,e[5]=a*f,e[9]=p*u-x,e[2]=x*u-p,e[6]=o*f,e[10]=M*u+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ap,t,op)}lookAt(t,e,n){let s=this.elements;return Tn.subVectors(t,e),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),Bi.crossVectors(n,Tn),Bi.lengthSq()===0&&(Math.abs(n.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),Bi.crossVectors(n,Tn)),Bi.normalize(),Ra.crossVectors(Tn,Bi),s[0]=Bi.x,s[4]=Ra.x,s[8]=Tn.x,s[1]=Bi.y,s[5]=Ra.y,s[9]=Tn.y,s[2]=Bi.z,s[6]=Ra.z,s[10]=Tn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],f=n[1],u=n[5],h=n[9],p=n[13],x=n[2],M=n[6],m=n[10],d=n[14],T=n[3],P=n[7],y=n[11],b=n[15],S=s[0],C=s[4],_=s[8],A=s[12],R=s[1],L=s[5],G=s[9],B=s[13],U=s[2],X=s[6],k=s[10],q=s[14],it=s[3],Y=s[7],et=s[11],st=s[15];return r[0]=a*S+o*R+c*U+l*it,r[4]=a*C+o*L+c*X+l*Y,r[8]=a*_+o*G+c*k+l*et,r[12]=a*A+o*B+c*q+l*st,r[1]=f*S+u*R+h*U+p*it,r[5]=f*C+u*L+h*X+p*Y,r[9]=f*_+u*G+h*k+p*et,r[13]=f*A+u*B+h*q+p*st,r[2]=x*S+M*R+m*U+d*it,r[6]=x*C+M*L+m*X+d*Y,r[10]=x*_+M*G+m*k+d*et,r[14]=x*A+M*B+m*q+d*st,r[3]=T*S+P*R+y*U+b*it,r[7]=T*C+P*L+y*X+b*Y,r[11]=T*_+P*G+y*k+b*et,r[15]=T*A+P*B+y*q+b*st,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],f=t[2],u=t[6],h=t[10],p=t[14],x=t[3],M=t[7],m=t[11],d=t[15],T=c*p-l*h,P=o*p-l*u,y=o*h-c*u,b=a*p-l*f,S=a*h-c*f,C=a*u-o*f;return e*(M*T-m*P+d*y)-n*(x*T-m*b+d*S)+s*(x*P-M*b+d*C)-r*(x*y-M*S+m*C)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],f=t[10];return e*(a*f-o*l)-n*(r*f-o*c)+s*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],f=t[8],u=t[9],h=t[10],p=t[11],x=t[12],M=t[13],m=t[14],d=t[15],T=e*o-n*a,P=e*c-s*a,y=e*l-r*a,b=n*c-s*o,S=n*l-r*o,C=s*l-r*c,_=f*M-u*x,A=f*m-h*x,R=f*d-p*x,L=u*m-h*M,G=u*d-p*M,B=h*d-p*m,U=T*B-P*G+y*L+b*R-S*A+C*_;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/U;return t[0]=(o*B-c*G+l*L)*X,t[1]=(s*G-n*B-r*L)*X,t[2]=(M*C-m*S+d*b)*X,t[3]=(h*S-u*C-p*b)*X,t[4]=(c*R-a*B-l*A)*X,t[5]=(e*B-s*R+r*A)*X,t[6]=(m*y-x*C-d*P)*X,t[7]=(f*C-h*y+p*P)*X,t[8]=(a*G-o*R+l*_)*X,t[9]=(n*R-e*G-r*_)*X,t[10]=(x*S-M*y+d*T)*X,t[11]=(u*y-f*S-p*T)*X,t[12]=(o*A-a*L-c*_)*X,t[13]=(e*L-n*A+s*_)*X,t[14]=(M*P-x*b-m*T)*X,t[15]=(f*b-u*P+h*T)*X,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,f=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,f*o+n,f*c-s*a,0,l*c-s*o,f*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,f=a+a,u=o+o,h=r*l,p=r*f,x=r*u,M=a*f,m=a*u,d=o*u,T=c*l,P=c*f,y=c*u,b=n.x,S=n.y,C=n.z;return s[0]=(1-(M+d))*b,s[1]=(p+y)*b,s[2]=(x-P)*b,s[3]=0,s[4]=(p-y)*S,s[5]=(1-(h+d))*S,s[6]=(m+T)*S,s[7]=0,s[8]=(x+P)*C,s[9]=(m-T)*C,s[10]=(1-(h+M))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Gs.set(s[0],s[1],s[2]).length(),o=Gs.set(s[4],s[5],s[6]).length(),c=Gs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),$n.copy(this);let l=1/a,f=1/o,u=1/c;return $n.elements[0]*=l,$n.elements[1]*=l,$n.elements[2]*=l,$n.elements[4]*=f,$n.elements[5]*=f,$n.elements[6]*=f,$n.elements[8]*=u,$n.elements[9]*=u,$n.elements[10]*=u,e.setFromRotationMatrix($n),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,s,r,a,o=jn,c=!1){let l=this.elements,f=2*r/(e-t),u=2*r/(n-s),h=(e+t)/(e-t),p=(n+s)/(n-s),x,M;if(c)x=r/(a-r),M=a*r/(a-r);else if(o===jn)x=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===Nr)x=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=f,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=M,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=jn,c=!1){let l=this.elements,f=2/(e-t),u=2/(n-s),h=-(e+t)/(e-t),p=-(n+s)/(n-s),x,M;if(c)x=1/(a-r),M=a/(a-r);else if(o===jn)x=-2/(a-r),M=-(a+r)/(a-r);else if(o===Nr)x=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=f,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=u,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=x,l[14]=M,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};To.prototype.isMatrix4=!0;var he=To,Gs=new W,$n=new he,ap=new W(0,0,0),op=new W(1,1,1),Bi=new W,Ra=new W,Tn=new W,yh=new he,Mh=new li,Wi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],f=s[9],u=s[2],h=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ce(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ce(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ce(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ce(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,p),this._y=0);break;default:zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return yh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(yh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Mh.setFromEuler(this),this.setFromQuaternion(Mh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Wi.DEFAULT_ORDER="XYZ";var Fr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},lp=0,Sh=new W,Hs=new li,xi=new he,Pa=new W,Er=new W,cp=new W,up=new li,bh=new W(1,0,0),wh=new W(0,1,0),Ah=new W(0,0,1),Th={type:"added"},hp={type:"removed"},Ws={type:"childadded",child:null},nc={type:"childremoved",child:null},Gn=class i extends oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=ra(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new W,e=new Wi,n=new li,s=new W(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new he},normalMatrix:{value:new Kt}}),this.matrix=new he,this.matrixWorld=new he,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Hs.setFromAxisAngle(t,e),this.quaternion.multiply(Hs),this}rotateOnWorldAxis(t,e){return Hs.setFromAxisAngle(t,e),this.quaternion.premultiply(Hs),this}rotateX(t){return this.rotateOnAxis(bh,t)}rotateY(t){return this.rotateOnAxis(wh,t)}rotateZ(t){return this.rotateOnAxis(Ah,t)}translateOnAxis(t,e){return Sh.copy(t).applyQuaternion(this.quaternion),this.position.add(Sh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(bh,t)}translateY(t){return this.translateOnAxis(wh,t)}translateZ(t){return this.translateOnAxis(Ah,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(xi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Pa.copy(t):Pa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xi.lookAt(Er,Pa,this.up):xi.lookAt(Pa,Er,this.up),this.quaternion.setFromRotationMatrix(xi),s&&(xi.extractRotation(s.matrixWorld),Hs.setFromRotationMatrix(xi),this.quaternion.premultiply(Hs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Gt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Th),Ws.child=t,this.dispatchEvent(Ws),Ws.child=null):Gt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(hp),nc.child=t,this.dispatchEvent(nc),nc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),xi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),xi.multiply(t.parent.matrixWorld)),t.applyMatrix4(xi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Th),Ws.child=t,this.dispatchEvent(Ws),Ws.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,t,cp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,up,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),f=a(t.images),u=a(t.shapes),h=a(t.skeletons),p=a(t.animations),x=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),f.length>0&&(n.images=f),u.length>0&&(n.shapes=u),h.length>0&&(n.skeletons=h),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let c=[];for(let l in o){let f=o[l];delete f.metadata,c.push(f)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Gn.DEFAULT_UP=new W(0,1,0);Gn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ds=class extends Gn{constructor(){super(),this.isGroup=!0,this.type="Group"}},fp={type:"move"},sr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ds,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ds,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ds,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let M of t.hand.values()){let m=e.getJointPose(M,n),d=this._getHandJoint(l,M);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let f=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],h=f.position.distanceTo(u.position),p=.02,x=.005;l.inputState.pinching&&h>p+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&h<=p-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(fp)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ds;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},gf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ki={h:0,s:0,l:0},Ia={h:0,s:0,l:0};function ic(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var pe=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=pn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,ae.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ae.workingColorSpace){if(t=np(t,1),e=ce(e,0,1),n=ce(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=ic(a,r,t+1/3),this.g=ic(a,r,t),this.b=ic(a,r,t-1/3)}return ae.colorSpaceToWorking(this,s),this}setStyle(t,e=pn){function n(r){r!==void 0&&parseFloat(r)<1&&zt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:zt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=pn){let n=gf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=bi(t.r),this.g=bi(t.g),this.b=bi(t.b),this}copyLinearToSRGB(t){return this.r=tr(t.r),this.g=tr(t.g),this.b=tr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=pn){return ae.workingToColorSpace(on.copy(this),t),Math.round(ce(on.r*255,0,255))*65536+Math.round(ce(on.g*255,0,255))*256+Math.round(ce(on.b*255,0,255))}getHexString(t=pn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.workingToColorSpace(on.copy(this),e);let n=on.r,s=on.g,r=on.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,f=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=f<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=f,t}getRGB(t,e=ae.workingColorSpace){return ae.workingToColorSpace(on.copy(this),e),t.r=on.r,t.g=on.g,t.b=on.b,t}getStyle(t=pn){ae.workingToColorSpace(on.copy(this),t);let e=on.r,n=on.g,s=on.b;return t!==pn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ki),this.setHSL(ki.h+t,ki.s+e,ki.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ki),t.getHSL(Ia);let n=Jl(ki.h,Ia.h,e),s=Jl(ki.s,Ia.s,e),r=Jl(ki.l,Ia.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new pe;pe.NAMES=gf;var vs=class extends Gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wi,this.environmentIntensity=1,this.environmentRotation=new Wi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Kn=new W,_i=new W,sc=new W,yi=new W,Xs=new W,qs=new W,Eh=new W,rc=new W,ac=new W,oc=new W,lc=new Ae,cc=new Ae,uc=new Ae,Hi=class i{constructor(t=new W,e=new W,n=new W){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Kn.subVectors(t,e),s.cross(Kn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Kn.subVectors(s,e),_i.subVectors(n,e),sc.subVectors(t,e);let a=Kn.dot(Kn),o=Kn.dot(_i),c=Kn.dot(sc),l=_i.dot(_i),f=_i.dot(sc),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let h=1/u,p=(l*c-o*f)*h,x=(a*f-o*c)*h;return r.set(1-p-x,x,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,yi)===null?!1:yi.x>=0&&yi.y>=0&&yi.x+yi.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,yi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,yi.x),c.addScaledVector(a,yi.y),c.addScaledVector(o,yi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return lc.setScalar(0),cc.setScalar(0),uc.setScalar(0),lc.fromBufferAttribute(t,e),cc.fromBufferAttribute(t,n),uc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(lc,r.x),a.addScaledVector(cc,r.y),a.addScaledVector(uc,r.z),a}static isFrontFacing(t,e,n,s){return Kn.subVectors(n,e),_i.subVectors(t,e),Kn.cross(_i).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Kn.subVectors(this.c,this.b),_i.subVectors(this.a,this.b),Kn.cross(_i).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Xs.subVectors(s,n),qs.subVectors(r,n),rc.subVectors(t,n);let c=Xs.dot(rc),l=qs.dot(rc);if(c<=0&&l<=0)return e.copy(n);ac.subVectors(t,s);let f=Xs.dot(ac),u=qs.dot(ac);if(f>=0&&u<=f)return e.copy(s);let h=c*u-f*l;if(h<=0&&c>=0&&f<=0)return a=c/(c-f),e.copy(n).addScaledVector(Xs,a);oc.subVectors(t,r);let p=Xs.dot(oc),x=qs.dot(oc);if(x>=0&&p<=x)return e.copy(r);let M=p*l-c*x;if(M<=0&&l>=0&&x<=0)return o=l/(l-x),e.copy(n).addScaledVector(qs,o);let m=f*x-p*u;if(m<=0&&u-f>=0&&p-x>=0)return Eh.subVectors(r,s),o=(u-f)/(u-f+(p-x)),e.copy(s).addScaledVector(Eh,o);let d=1/(m+M+h);return a=M*d,o=h*d,e.copy(n).addScaledVector(Xs,a).addScaledVector(qs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Xi=class{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Zn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Zn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Zn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Zn):Zn.fromBufferAttribute(r,a),Zn.applyMatrix4(t.matrixWorld),this.expandByPoint(Zn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),La.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),La.copy(n.boundingBox)),La.applyMatrix4(t.matrixWorld),this.union(La)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Zn),Zn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Cr),Na.subVectors(this.max,Cr),Ys.subVectors(t.a,Cr),$s.subVectors(t.b,Cr),Ks.subVectors(t.c,Cr),zi.subVectors($s,Ys),Vi.subVectors(Ks,$s),cs.subVectors(Ys,Ks);let e=[0,-zi.z,zi.y,0,-Vi.z,Vi.y,0,-cs.z,cs.y,zi.z,0,-zi.x,Vi.z,0,-Vi.x,cs.z,0,-cs.x,-zi.y,zi.x,0,-Vi.y,Vi.x,0,-cs.y,cs.x,0];return!hc(e,Ys,$s,Ks,Na)||(e=[1,0,0,0,1,0,0,0,1],!hc(e,Ys,$s,Ks,Na))?!1:(Ua.crossVectors(zi,Vi),e=[Ua.x,Ua.y,Ua.z],hc(e,Ys,$s,Ks,Na))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Zn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Zn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Mi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Mi=[new W,new W,new W,new W,new W,new W,new W,new W],Zn=new W,La=new Xi,Ys=new W,$s=new W,Ks=new W,zi=new W,Vi=new W,cs=new W,Cr=new W,Na=new W,Ua=new W,us=new W;function hc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){us.fromArray(i,r);let o=s.x*Math.abs(us.x)+s.y*Math.abs(us.y)+s.z*Math.abs(us.z),c=t.dot(us),l=e.dot(us),f=n.dot(us);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>o)return!1}return!0}var Xe=new W,Da=new oe,dp=0,Ge=class extends oi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:dp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=hf,this.updateRanges=[],this.gpuType=ti,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Da.fromBufferAttribute(this,e),Da.applyMatrix3(t),this.setXY(e,Da.x,Da.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix3(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix4(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyNormalMatrix(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.transformDirection(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Tr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=vn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Tr(e,this.array)),e}setX(t,e){return this.normalized&&(e=vn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Tr(e,this.array)),e}setY(t,e){return this.normalized&&(e=vn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Tr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=vn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Tr(e,this.array)),e}setW(t,e){return this.normalized&&(e=vn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=vn(e,this.array),n=vn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=vn(e,this.array),n=vn(n,this.array),s=vn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=vn(e,this.array),n=vn(n,this.array),s=vn(s,this.array),r=vn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}};var Or=class extends Ge{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Br=class extends Ge{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Vn=class extends Ge{constructor(t,e,n){super(new Float32Array(t),e,n)}},pp=new Xi,Rr=new W,fc=new W,qi=class{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):pp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Rr.subVectors(t,this.center);let e=Rr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Rr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(fc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Rr.copy(t.center).add(fc)),this.expandByPoint(Rr.copy(t.center).sub(fc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},mp=0,kn=new he,dc=new Gn,Zs=new W,En=new Xi,Pr=new Xi,Ke=new W,qe=class i extends oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=ra(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(tp(t)?Br:Or)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Kt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return kn.makeRotationFromQuaternion(t),this.applyMatrix4(kn),this}rotateX(t){return kn.makeRotationX(t),this.applyMatrix4(kn),this}rotateY(t){return kn.makeRotationY(t),this.applyMatrix4(kn),this}rotateZ(t){return kn.makeRotationZ(t),this.applyMatrix4(kn),this}translate(t,e,n){return kn.makeTranslation(t,e,n),this.applyMatrix4(kn),this}scale(t,e,n){return kn.makeScale(t,e,n),this.applyMatrix4(kn),this}lookAt(t){return dc.lookAt(t),dc.updateMatrix(),this.applyMatrix4(dc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zs).negate(),this.translate(Zs.x,Zs.y,Zs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Vn(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];En.setFromBufferAttribute(r),this.morphTargetsRelative?(Ke.addVectors(this.boundingBox.min,En.min),this.boundingBox.expandByPoint(Ke),Ke.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(Ke)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){let n=this.boundingSphere.center;if(En.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Pr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ke.addVectors(En.min,Pr.min),En.expandByPoint(Ke),Ke.addVectors(En.max,Pr.max),En.expandByPoint(Ke)):(En.expandByPoint(Pr.min),En.expandByPoint(Pr.max))}En.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ke.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ke));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,f=o.count;l<f;l++)Ke.fromBufferAttribute(o,l),c&&(Zs.fromBufferAttribute(t,l),Ke.add(Zs)),s=Math.max(s,n.distanceToSquared(Ke))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ge(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[];for(let _=0;_<n.count;_++)o[_]=new W,c[_]=new W;let l=new W,f=new W,u=new W,h=new oe,p=new oe,x=new oe,M=new W,m=new W;function d(_,A,R){l.fromBufferAttribute(n,_),f.fromBufferAttribute(n,A),u.fromBufferAttribute(n,R),h.fromBufferAttribute(r,_),p.fromBufferAttribute(r,A),x.fromBufferAttribute(r,R),f.sub(l),u.sub(l),p.sub(h),x.sub(h);let L=1/(p.x*x.y-x.x*p.y);isFinite(L)&&(M.copy(f).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(L),m.copy(u).multiplyScalar(p.x).addScaledVector(f,-x.x).multiplyScalar(L),o[_].add(M),o[A].add(M),o[R].add(M),c[_].add(m),c[A].add(m),c[R].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let _=0,A=T.length;_<A;++_){let R=T[_],L=R.start,G=R.count;for(let B=L,U=L+G;B<U;B+=3)d(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let P=new W,y=new W,b=new W,S=new W;function C(_){b.fromBufferAttribute(s,_),S.copy(b);let A=o[_];P.copy(A),P.sub(b.multiplyScalar(b.dot(A))).normalize(),y.crossVectors(S,A);let L=y.dot(c[_])<0?-1:1;a.setXYZW(_,P.x,P.y,P.z,L)}for(let _=0,A=T.length;_<A;++_){let R=T[_],L=R.start,G=R.count;for(let B=L,U=L+G;B<U;B+=3)C(t.getX(B+0)),C(t.getX(B+1)),C(t.getX(B+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ge(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,p=n.count;h<p;h++)n.setXYZ(h,0,0,0);let s=new W,r=new W,a=new W,o=new W,c=new W,l=new W,f=new W,u=new W;if(t)for(let h=0,p=t.count;h<p;h+=3){let x=t.getX(h+0),M=t.getX(h+1),m=t.getX(h+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,M),a.fromBufferAttribute(e,m),f.subVectors(a,r),u.subVectors(s,r),f.cross(u),o.fromBufferAttribute(n,x),c.fromBufferAttribute(n,M),l.fromBufferAttribute(n,m),o.add(f),c.add(f),l.add(f),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(M,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,p=e.count;h<p;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),f.subVectors(a,r),u.subVectors(s,r),f.cross(u),n.setXYZ(h+0,f.x,f.y,f.z),n.setXYZ(h+1,f.x,f.y,f.z),n.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ke.fromBufferAttribute(t,e),Ke.normalize(),t.setXYZ(e,Ke.x,Ke.y,Ke.z)}toNonIndexed(){function t(o,c){let l=o.array,f=o.itemSize,u=o.normalized,h=new l.constructor(c.length*f),p=0,x=0;for(let M=0,m=c.length;M<m;M++){o.isInterleavedBufferAttribute?p=c[M]*o.data.stride+o.offset:p=c[M]*f;for(let d=0;d<f;d++)h[x++]=l[p++]}return new Ge(h,f,u)}if(this.index===null)return zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let f=0,u=l.length;f<u;f++){let h=l[f],p=t(h,n);c.push(p)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],f=[];for(let u=0,h=l.length;u<h;u++){let p=l[u];f.push(p.toJSON(t.data))}f.length>0&&(s[c]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let f=s[l];this.setAttribute(l,f.clone(e))}let r=t.morphAttributes;for(let l in r){let f=[],u=r[l];for(let h=0,p=u.length;h<p;h++)f.push(u[h].clone(e));this.morphAttributes[l]=f}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,f=a.length;l<f;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var pc=new W,gp=new W,vp=new Kt,Jn=class{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=pc.subVectors(n,e).cross(gp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(pc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||vp.getNormalMatrix(t),s=this.coplanarPoint(pc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},xp=0,xs=class extends oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=ra(),this.name="",this.type="Material",this.blending=lr,this.side=Ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Cc,this.blendDst=Rc,this.blendEquation=ui,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pe(0,0,0),this.blendAlpha=0,this.depthFunc=er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ka,this.stencilZFail=Ka,this.stencilZPass=Ka,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){zt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new pe().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Jn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new oe().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new oe().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Si=new W,mc=new W,Fa=new W,Oa=new W,lo=class{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Si)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Si.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Si.copy(this.origin).addScaledVector(this.direction,e),Si.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){mc.copy(t).add(e).multiplyScalar(.5),Fa.copy(e).sub(t).normalize(),Oa.copy(this.origin).sub(mc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Fa),o=Oa.dot(this.direction),c=-Oa.dot(Fa),l=Oa.lengthSq(),f=Math.abs(1-a*a),u,h,p,x;if(f>0)if(u=a*c-o,h=a*o-c,x=r*f,u>=0)if(h>=-x)if(h<=x){let M=1/f;u*=M,h*=M,p=u*(u+a*h+2*o)+h*(a*u+h+2*c)+l}else h=r,u=Math.max(0,-(a*h+o)),p=-u*u+h*(h+2*c)+l;else h=-r,u=Math.max(0,-(a*h+o)),p=-u*u+h*(h+2*c)+l;else h<=-x?(u=Math.max(0,-(-a*r+o)),h=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+h*(h+2*c)+l):h<=x?(u=0,h=Math.min(Math.max(-r,-c),r),p=h*(h+2*c)+l):(u=Math.max(0,-(a*r+o)),h=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+h*(h+2*c)+l);else h=a>0?-r:r,u=Math.max(0,-(a*h+o)),p=-u*u+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(mc).addScaledVector(Fa,h),p}intersectSphere(t,e){if(t.radius<0)return null;Si.subVectors(t.center,this.origin);let n=Si.dot(this.direction),s=Si.dot(Si)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,h=this.origin;return l>=0?(n=(t.min.x-h.x)*l,s=(t.max.x-h.x)*l):(n=(t.max.x-h.x)*l,s=(t.min.x-h.x)*l),f>=0?(r=(t.min.y-h.y)*f,a=(t.max.y-h.y)*f):(r=(t.max.y-h.y)*f,a=(t.min.y-h.y)*f),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-h.z)*u,c=(t.max.z-h.z)*u):(o=(t.max.z-h.z)*u,c=(t.min.z-h.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Si)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,f=o.z,u=t.x-a.x,h=t.y-a.y,p=t.z-a.z,x=e.x-a.x,M=e.y-a.y,m=e.z-a.z,d=n.x-a.x,T=n.y-a.y,P=n.z-a.z,y=Math.abs(c),b=Math.abs(l),S=Math.abs(f),C,_,A,R,L,G,B,U,X,k,q,it;if(y>=b&&y>=S?(A=c,G=u,X=x,it=d,c>=0?(C=l,_=f,R=h,L=p,B=M,U=m,k=T,q=P):(C=f,_=l,R=p,L=h,B=m,U=M,k=P,q=T)):b>=S?(A=l,G=h,X=M,it=T,l>=0?(C=f,_=c,R=p,L=u,B=m,U=x,k=P,q=d):(C=c,_=f,R=u,L=p,B=x,U=m,k=d,q=P)):(A=f,G=p,X=m,it=P,f>=0?(C=c,_=l,R=u,L=h,B=x,U=M,k=d,q=T):(C=l,_=c,R=h,L=u,B=M,U=x,k=T,q=d)),A===0)return null;let Y=C/A,et=_/A,st=1/A,Nt=R-Y*G,Lt=L-et*G,ge=B-Y*X,$t=U-et*X,ie=k-Y*it,j=q-et*it,nt=ie*$t-j*ge,yt=Nt*j-Lt*ie,kt=ge*Lt-$t*Nt;if(s){if(nt<0||yt<0||kt<0)return null}else if((nt<0||yt<0||kt<0)&&(nt>0||yt>0||kt>0))return null;let St=nt+yt+kt;if(St===0)return null;let Zt=st*(nt*G+yt*X+kt*it);return(St>0?Zt<0:Zt>0)?null:this.at(Zt/St,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},kr=class extends xs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wi,this.combine=Pc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ch=new he,hs=new lo,Ba=new qi,Rh=new W,ka=new W,za=new W,Va=new W,gc=new W,Ga=new W,Ph=new W,Ha=new W,cn=class extends Gn{constructor(t=new qe,e=new kr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Ga.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let f=o[c],u=r[c];f!==0&&(gc.fromBufferAttribute(u,t),a?Ga.addScaledVector(gc,f):Ga.addScaledVector(gc.sub(e),f))}e.add(Ga)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ba.copy(n.boundingSphere),Ba.applyMatrix4(r),hs.copy(t.ray).recast(t.near),!(Ba.containsPoint(hs.origin)===!1&&(hs.intersectSphere(Ba,Rh)===null||hs.origin.distanceToSquared(Rh)>(t.far-t.near)**2))&&(Ch.copy(r).invert(),hs.copy(t.ray).applyMatrix4(Ch),!(n.boundingBox!==null&&hs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,hs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,f=r.attributes.uv1,u=r.attributes.normal,h=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,M=h.length;x<M;x++){let m=h[x],d=a[m.materialIndex],T=Math.max(m.start,p.start),P=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let y=T,b=P;y<b;y+=3){let S=o.getX(y),C=o.getX(y+1),_=o.getX(y+2);s=Wa(this,d,t,n,l,f,u,S,C,_),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),M=Math.min(o.count,p.start+p.count);for(let m=x,d=M;m<d;m+=3){let T=o.getX(m),P=o.getX(m+1),y=o.getX(m+2);s=Wa(this,a,t,n,l,f,u,T,P,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let x=0,M=h.length;x<M;x++){let m=h[x],d=a[m.materialIndex],T=Math.max(m.start,p.start),P=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let y=T,b=P;y<b;y+=3){let S=y,C=y+1,_=y+2;s=Wa(this,d,t,n,l,f,u,S,C,_),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),M=Math.min(c.count,p.start+p.count);for(let m=x,d=M;m<d;m+=3){let T=m,P=m+1,y=m+2;s=Wa(this,a,t,n,l,f,u,T,P,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function _p(i,t,e,n,s,r,a,o){let c;if(t.side===mn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===Ji,o),c===null)return null;Ha.copy(o),Ha.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Ha);return l<e.near||l>e.far?null:{distance:l,point:Ha.clone(),object:i}}function Wa(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,ka),i.getVertexPosition(c,za),i.getVertexPosition(l,Va);let f=_p(i,t,e,n,ka,za,Va,Ph);if(f){let u=new W;Hi.getBarycoord(Ph,ka,za,Va,u),s&&(f.uv=Hi.getInterpolatedAttribute(s,o,c,l,u,new oe)),r&&(f.uv1=Hi.getInterpolatedAttribute(r,o,c,l,u,new oe)),a&&(f.normal=Hi.getInterpolatedAttribute(a,o,c,l,u,new W),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let h={a:o,b:c,c:l,normal:new W,materialIndex:0};Hi.getNormal(ka,za,Va,h.normal),f.face=h,f.barycoord=u}return f}var co=class extends ln{constructor(t=null,e=1,n=1,s,r,a,o,c,l=Ze,f=Ze,u,h){super(null,a,o,c,l,f,s,r,u,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xn=class extends Ge{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var fs=new qi,yp=new oe(.5,.5),Xa=new W,zr=class{constructor(t=new Jn,e=new Jn,n=new Jn,s=new Jn,r=new Jn,a=new Jn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=jn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],f=r[4],u=r[5],h=r[6],p=r[7],x=r[8],M=r[9],m=r[10],d=r[11],T=r[12],P=r[13],y=r[14],b=r[15];if(s[0].setComponents(l-a,p-f,d-x,b-T).normalize(),s[1].setComponents(l+a,p+f,d+x,b+T).normalize(),s[2].setComponents(l+o,p+u,d+M,b+P).normalize(),s[3].setComponents(l-o,p-u,d-M,b-P).normalize(),n)s[4].setComponents(c,h,m,y).normalize(),s[5].setComponents(l-c,p-h,d-m,b-y).normalize();else if(s[4].setComponents(l-c,p-h,d-m,b-y).normalize(),e===jn)s[5].setComponents(l+c,p+h,d+m,b+y).normalize();else if(e===Nr)s[5].setComponents(c,h,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),fs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),fs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(fs)}intersectsSprite(t){fs.center.set(0,0,0);let e=yp.distanceTo(t.center);return fs.radius=.7071067811865476+e,fs.applyMatrix4(t.matrixWorld),this.intersectsSphere(fs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Xa.x=s.normal.x>0?t.max.x:t.min.x,Xa.y=s.normal.y>0?t.max.y:t.min.y,Xa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Xa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Vr=class extends ln{constructor(t=[],e=ji,n,s,r,a,o,c,l,f){super(t,e,n,s,r,a,o,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Yi=class extends ln{constructor(t,e,n=Qn,s,r,a,o=Ze,c=Ze,l,f=ai,u=1){if(f!==ai&&f!==Qi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:u};super(h,s,r,a,o,c,f,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ir(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},uo=class extends Yi{constructor(t,e=Qn,n=ji,s,r,a=Ze,o=Ze,c,l=ai){let f={width:t,height:t,depth:1},u=[f,f,f,f,f,f];super(t,t,e,n,s,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Gr=class extends ln{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},rr=class i extends qe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],f=[],u=[],h=0,p=0;x("z","y","x",-1,-1,n,e,t,a,r,0),x("z","y","x",1,-1,n,e,-t,a,r,1),x("x","z","y",1,1,t,n,e,s,a,2),x("x","z","y",1,-1,t,n,-e,s,a,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Vn(l,3)),this.setAttribute("normal",new Vn(f,3)),this.setAttribute("uv",new Vn(u,2));function x(M,m,d,T,P,y,b,S,C,_,A){let R=y/C,L=b/_,G=y/2,B=b/2,U=S/2,X=C+1,k=_+1,q=0,it=0,Y=new W;for(let et=0;et<k;et++){let st=et*L-B;for(let Nt=0;Nt<X;Nt++){let Lt=Nt*R-G;Y[M]=Lt*T,Y[m]=st*P,Y[d]=U,l.push(Y.x,Y.y,Y.z),Y[M]=0,Y[m]=0,Y[d]=S>0?1:-1,f.push(Y.x,Y.y,Y.z),u.push(Nt/C),u.push(1-et/_),q+=1}}for(let et=0;et<_;et++)for(let st=0;st<C;st++){let Nt=h+st+X*et,Lt=h+st+X*(et+1),ge=h+(st+1)+X*(et+1),$t=h+(st+1)+X*et;c.push(Nt,Lt,$t),c.push(Lt,ge,$t),it+=6}o.addGroup(p,it,A),p+=it,h+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Hr=class i extends qe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,f=c+1,u=t/o,h=e/c,p=[],x=[],M=[],m=[];for(let d=0;d<f;d++){let T=d*h-a;for(let P=0;P<l;P++){let y=P*u-r;x.push(y,-T,0),M.push(0,0,1),m.push(P/o),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let T=0;T<o;T++){let P=T+l*d,y=T+l*(d+1),b=T+1+l*(d+1),S=T+1+l*d;p.push(P,y,S),p.push(y,b,S)}this.setIndex(p),this.setAttribute("position",new Vn(x,3)),this.setAttribute("normal",new Vn(M,3)),this.setAttribute("uv",new Vn(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};function Ss(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Ih(s))s.isRenderTargetTexture?(zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Ih(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function hn(i){let t={};for(let e=0;e<i.length;e++){let n=Ss(i[e]);for(let s in n)t[s]=n[s]}return t}function Ih(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Mp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Yc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}var vf={clone:Ss,merge:hn},Sp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Cn=class extends xs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sp,this.fragmentShader=bp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ss(t.uniforms),this.uniformsGroups=Mp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new pe().setHex(s.value);break;case"v2":this.uniforms[n].value=new oe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new W().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ae().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Kt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new he().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ar=class extends Cn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var ho=class extends xs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ef,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},fo=class extends xs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Js(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function vc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var $i=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},po=class extends $i{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_c,endingEnd:_c}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case yc:r=t,o=2*e-n;break;case Mc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case yc:a=t,c=2*n-e;break;case Mc:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,f=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,f=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,p=this._weightNext,x=(n-e)/(s-e),M=x*x,m=M*x,d=-h*m+2*h*M-h*x,T=(1+h)*m+(-1.5-2*h)*M+(-.5+h)*x+1,P=(-1-p)*m+(1.5+p)*M+.5*x,y=p*m-p*M;for(let b=0;b!==o;++b)r[b]=d*a[f+b]+T*a[l+b]+P*a[c+b]+y*a[u+b];return r}},mo=class extends $i{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,f=(n-e)/(s-e),u=1-f;for(let h=0;h!==o;++h)r[h]=a[l+h]*u+a[c+h]*f;return r}},go=class extends $i{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},vo=class extends $i{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,f=this.inTangents,u=this.outTangents;if(!f||!u){let x=(n-e)/(s-e),M=1-x;for(let m=0;m!==o;++m)r[m]=a[l+m]*M+a[c+m]*x;return r}let h=o*2,p=t-1;for(let x=0;x!==o;++x){let M=a[l+x],m=a[c+x],d=p*h+x*2,T=u[d],P=u[d+1],y=t*h+x*2,b=f[y],S=f[y+1],C=Ap(n,e,T,b,s);r[x]=xf(C,M,P,S,m)}return r}};function xf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function wp(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Ap(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=xf(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let c=wp(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Rn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Js(e,this.TimeBufferType),this.values=Js(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Js(t.times,Array),values:Js(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),vc(t.settings)&&(n.settings={inTangents:Js(t.settings.inTangents,Array),outTangents:Js(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new go(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new mo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new po(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new vo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ir:e=this.InterpolantFactoryMethodDiscrete;break;case so:e=this.InterpolantFactoryMethodLinear;break;case $a:e=this.InterpolantFactoryMethodSmooth;break;case xc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return zt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ir;case this.InterpolantFactoryMethodLinear:return so;case this.InterpolantFactoryMethodSmooth:return $a;case this.InterpolantFactoryMethodBezier:return xc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;vc(this.settings)&&(Lh(this.settings.inTangents,t),Lh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Gt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Gt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Gt("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){Gt("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&ep(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Gt("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===$a,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],f=t[o+1];if(l!==f&&(o!==1||l!==t[0]))if(s)c=!0;else{let u=o*n,h=u-n,p=u+n;for(let x=0;x!==n;++x){let M=e[u+x];if(M!==e[h+x]||M!==e[p+x]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let u=o*n,h=a*n;for(let p=0;p!==n;++p)e[h+p]=e[u+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,vc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Lh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Rn.prototype.ValueTypeName="";Rn.prototype.TimeBufferType=Float32Array;Rn.prototype.ValueBufferType=Float32Array;Rn.prototype.DefaultInterpolation=so;var Ki=class extends Rn{constructor(t,e,n){super(t,e,n)}};Ki.prototype.ValueTypeName="bool";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=Ir;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var xo=class extends Rn{constructor(t,e,n,s){super(t,e,n,s)}};xo.prototype.ValueTypeName="color";var _o=class extends Rn{constructor(t,e,n,s){super(t,e,n,s)}};_o.prototype.ValueTypeName="number";var yo=class extends $i{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let f=l+o;l!==f;l+=4)li.slerpFlat(r,0,a,l-o,a,l,c);return r}},Wr=class extends Rn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new yo(this.times,this.values,this.getValueSize(),t)}};Wr.prototype.ValueTypeName="quaternion";Wr.prototype.InterpolantFactoryMethodSmooth=void 0;var Zi=class extends Rn{constructor(t,e,n){super(t,e,n)}};Zi.prototype.ValueTypeName="string";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=Ir;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Mo=class extends Rn{constructor(t,e,n,s){super(t,e,n,s)}};Mo.prototype.ValueTypeName="vector";var So=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,u){return l.push(f,u),this},this.removeHandler=function(f){let u=l.indexOf(f);return u!==-1&&l.splice(u,2),this},this.getHandler=function(f){for(let u=0,h=l.length;u<h;u+=2){let p=l[u],x=l[u+1];if(p.global&&(p.lastIndex=0),p.test(f))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},_f=new So,bo=class{constructor(t){this.manager=t!==void 0?t:_f,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};bo.DEFAULT_MATERIAL_NAME="__DEFAULT";var qa=new W,Ya=new li,ri=new W,_s=class extends Gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new he,this.projectionMatrix=new he,this.projectionMatrixInverse=new he,this.coordinateSystem=jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(qa,Ya,ri),ri.x===1&&ri.y===1&&ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qa,Ya,ri.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(qa,Ya,ri),ri.x===1&&ri.y===1&&ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qa,Ya,ri.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Gi=new W,Nh=new oe,Uh=new oe,je=class extends _s{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ro*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Zl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ro*2*Math.atan(Math.tan(Zl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Gi.x,Gi.y).multiplyScalar(-t/Gi.z),Gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gi.x,Gi.y).multiplyScalar(-t/Gi.z)}getViewSize(t,e){return this.getViewBounds(t,Nh,Uh),e.subVectors(Uh,Nh)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Zl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Xr=class extends _s{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=f*this.view.offsetY,c=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var qr=class extends qe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var js=-90,Qs=1,wo=class extends Gn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new je(js,Qs,t,e);s.layers=this.layers,this.add(s);let r=new je(js,Qs,t,e);r.layers=this.layers,this.add(r);let a=new je(js,Qs,t,e);a.layers=this.layers,this.add(a);let o=new je(js,Qs,t,e);o.layers=this.layers,this.add(o);let c=new je(js,Qs,t,e);c.layers=this.layers,this.add(c);let l=new je(js,Qs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===jn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Nr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,f]=this.children,u=t.getRenderTarget(),h=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.generateMipmaps=M,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(u,h,p),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Ao=class extends je{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var $c="\\[\\]\\.:\\/",Tp=new RegExp("["+$c+"]","g"),Kc="[^"+$c+"]",Ep="[^"+$c.replace("\\.","")+"]",Cp=/((?:WC+[\/:])*)/.source.replace("WC",Kc),Rp=/(WCOD+)?/.source.replace("WCOD",Ep),Pp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Kc),Ip=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Kc),Lp=new RegExp("^"+Cp+Rp+Pp+Ip+"$"),Np=["material","materials","bones","map"],Sc=class{constructor(t,e,n){let s=n||Ne.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ne=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Tp,"")}static parseTrackName(t){let e=Lp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Np.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Gt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Gt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===l){l=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Gt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Gt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Gt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;Gt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ne.Composite=Sc;Ne.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ne.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ne.prototype.GetterByBindingType=[Ne.prototype._getValue_direct,Ne.prototype._getValue_array,Ne.prototype._getValue_arrayElement,Ne.prototype._getValue_toArray];Ne.prototype.SetterByBindingTypeAndVersioning=[[Ne.prototype._setValue_direct,Ne.prototype._setValue_direct_setNeedsUpdate,Ne.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_array,Ne.prototype._setValue_array_setNeedsUpdate,Ne.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_arrayElement,Ne.prototype._setValue_arrayElement_setNeedsUpdate,Ne.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_fromArray,Ne.prototype._setValue_fromArray_setNeedsUpdate,Ne.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var U_=new Float32Array(1);var eu=class eu{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};eu.prototype.isMatrix2=!0;var bc=eu;function Zc(i,t,e,n){let s=Up(n);switch(e){case Hc:return i*t;case Jr:return i*t/s.components*s.byteLength;case Do:return i*t/s.components*s.byteLength;case ts:return i*t*2/s.components*s.byteLength;case Fo:return i*t*2/s.components*s.byteLength;case Wc:return i*t*3/s.components*s.byteLength;case un:return i*t*4/s.components*s.byteLength;case Oo:return i*t*4/s.components*s.byteLength;case jr:case Qr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ta:case ea:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ko:case Vo:return Math.max(i,16)*Math.max(t,8)/4;case Bo:case zo:return Math.max(i,8)*Math.max(t,8)/2;case Go:case Ho:case Xo:case qo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Wo:case na:case Yo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case $o:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ko:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Zo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Jo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case jo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Qo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case tl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case el:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case nl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case il:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case sl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case rl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case al:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ol:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ll:case cl:case ul:return Math.ceil(i/4)*Math.ceil(t/4)*16;case hl:case fl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ia:case dl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Up(i){switch(i){case tn:case kc:return{byteLength:1,components:1};case cr:case zc:case In:return{byteLength:2,components:1};case No:case Uo:return{byteLength:2,components:4};case Qn:case Lo:case ti:return{byteLength:4,components:1};case Vc:case Gc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function Vf(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Fp(i){let t=new WeakMap;function e(o,c){let l=o.array,f=o.usage,u=l.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,l,f),o.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let f=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,f);else{u.sort((p,x)=>p.start-x.start);let h=0;for(let p=1;p<u.length;p++){let x=u[h],M=u[p];M.start<=x.start+x.count+1?x.count=Math.max(x.count,M.start+M.count-x.start):(++h,u[h]=M)}u.length=h+1;for(let p=0,x=u.length;p<x;p++){let M=u[p];i.bufferSubData(l,M.start*f.BYTES_PER_ELEMENT,f,M.start,M.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=t.get(o);(!f||f.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Op=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bp=`#ifdef USE_ALPHAHASH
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
#endif`,kp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Wp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xp=`#ifdef USE_BATCHING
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
#endif`,qp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Yp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$p=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Kp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Zp=`#ifdef USE_IRIDESCENCE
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
#endif`,Jp=`#ifdef USE_BUMPMAP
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
#endif`,jp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Qp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,em=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,nm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,im=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,sm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,rm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,am=`#define PI 3.141592653589793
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
} // validated`,om=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,lm=`vec3 transformedNormal = objectNormal;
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
#endif`,cm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,um=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dm="gl_FragColor = linearToOutputTexel( gl_FragColor );",pm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,mm=`#ifdef USE_ENVMAP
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
#endif`,gm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,vm=`#ifdef USE_ENVMAP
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
#endif`,xm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_m=`#ifdef USE_ENVMAP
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
#endif`,ym=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Mm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Sm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Am=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Tm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Em=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif
#include <lightprobes_pars_fragment>`,Rm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Pm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Im=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Lm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Nm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Um=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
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
#endif`,Dm=`uniform sampler2D dfgLUT;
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
		float roughness = material.clearcoatRoughness;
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
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Fm=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Om=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Bm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,km=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,zm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Vm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Wm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Xm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ym=`#if defined( USE_POINTS_UV )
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
#endif`,$m=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Km=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Jm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,jm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qm=`#ifdef USE_MORPHTARGETS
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
#endif`,tg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,eg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ng=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ig=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ag=`#ifdef USE_NORMALMAP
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
#endif`,og=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,lg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ug=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,dg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,pg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,mg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_g=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,yg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Sg=`float getShadowMask() {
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
}`,bg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wg=`#ifdef USE_SKINNING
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
#endif`,Ag=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tg=`#ifdef USE_SKINNING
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
#endif`,Eg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Cg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Rg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Pg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ig=`#ifdef USE_TRANSMISSION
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
#endif`,Lg=`#ifdef USE_TRANSMISSION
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
#endif`,Ng=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Og=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Bg=`uniform sampler2D t2D;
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
}`,kg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hg=`#include <common>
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
}`,Wg=`#if DEPTH_PACKING == 3200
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
}`,Xg=`#define DISTANCE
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
}`,qg=`#define DISTANCE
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
}`,Yg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$g=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kg=`uniform float scale;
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
}`,Zg=`uniform vec3 diffuse;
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
}`,Jg=`#include <common>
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
}`,jg=`uniform vec3 diffuse;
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
}`,Qg=`#define LAMBERT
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
}`,t0=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,e0=`#define MATCAP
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
}`,n0=`#define MATCAP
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
}`,i0=`#define NORMAL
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
}`,s0=`#define NORMAL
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
}`,r0=`#define PHONG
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
}`,a0=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,o0=`#define STANDARD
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
}`,l0=`#define STANDARD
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
#include <cube_uv_reflection_fragment>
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
}`,c0=`#define TOON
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
}`,u0=`#define TOON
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
}`,h0=`uniform float size;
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
}`,f0=`uniform vec3 diffuse;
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
}`,d0=`#include <common>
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
}`,p0=`uniform vec3 color;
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
}`,m0=`uniform float rotation;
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
}`,g0=`uniform vec3 diffuse;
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
}`,ee={alphahash_fragment:Op,alphahash_pars_fragment:Bp,alphamap_fragment:kp,alphamap_pars_fragment:zp,alphatest_fragment:Vp,alphatest_pars_fragment:Gp,aomap_fragment:Hp,aomap_pars_fragment:Wp,batching_pars_vertex:Xp,batching_vertex:qp,begin_vertex:Yp,beginnormal_vertex:$p,bsdfs:Kp,iridescence_fragment:Zp,bumpmap_pars_fragment:Jp,clipping_planes_fragment:jp,clipping_planes_pars_fragment:Qp,clipping_planes_pars_vertex:tm,clipping_planes_vertex:em,color_fragment:nm,color_pars_fragment:im,color_pars_vertex:sm,color_vertex:rm,common:am,cube_uv_reflection_fragment:om,defaultnormal_vertex:lm,displacementmap_pars_vertex:cm,displacementmap_vertex:um,emissivemap_fragment:hm,emissivemap_pars_fragment:fm,colorspace_fragment:dm,colorspace_pars_fragment:pm,envmap_fragment:mm,envmap_common_pars_fragment:gm,envmap_pars_fragment:vm,envmap_pars_vertex:xm,envmap_physical_pars_fragment:Rm,envmap_vertex:_m,fog_vertex:ym,fog_pars_vertex:Mm,fog_fragment:Sm,fog_pars_fragment:bm,gradientmap_pars_fragment:wm,lightmap_pars_fragment:Am,lights_lambert_fragment:Tm,lights_lambert_pars_fragment:Em,lights_pars_begin:Cm,lights_toon_fragment:Pm,lights_toon_pars_fragment:Im,lights_phong_fragment:Lm,lights_phong_pars_fragment:Nm,lights_physical_fragment:Um,lights_physical_pars_fragment:Dm,lights_fragment_begin:Fm,lights_fragment_maps:Om,lights_fragment_end:Bm,lightprobes_pars_fragment:km,logdepthbuf_fragment:zm,logdepthbuf_pars_fragment:Vm,logdepthbuf_pars_vertex:Gm,logdepthbuf_vertex:Hm,map_fragment:Wm,map_pars_fragment:Xm,map_particle_fragment:qm,map_particle_pars_fragment:Ym,metalnessmap_fragment:$m,metalnessmap_pars_fragment:Km,morphinstance_vertex:Zm,morphcolor_vertex:Jm,morphnormal_vertex:jm,morphtarget_pars_vertex:Qm,morphtarget_vertex:tg,normal_fragment_begin:eg,normal_fragment_maps:ng,normal_pars_fragment:ig,normal_pars_vertex:sg,normal_vertex:rg,normalmap_pars_fragment:ag,clearcoat_normal_fragment_begin:og,clearcoat_normal_fragment_maps:lg,clearcoat_pars_fragment:cg,iridescence_pars_fragment:ug,opaque_fragment:hg,packing:fg,premultiplied_alpha_fragment:dg,project_vertex:pg,dithering_fragment:mg,dithering_pars_fragment:gg,roughnessmap_fragment:vg,roughnessmap_pars_fragment:xg,shadowmap_pars_fragment:_g,shadowmap_pars_vertex:yg,shadowmap_vertex:Mg,shadowmask_pars_fragment:Sg,skinbase_vertex:bg,skinning_pars_vertex:wg,skinning_vertex:Ag,skinnormal_vertex:Tg,specularmap_fragment:Eg,specularmap_pars_fragment:Cg,tonemapping_fragment:Rg,tonemapping_pars_fragment:Pg,transmission_fragment:Ig,transmission_pars_fragment:Lg,uv_pars_fragment:Ng,uv_pars_vertex:Ug,uv_vertex:Dg,worldpos_vertex:Fg,background_vert:Og,background_frag:Bg,backgroundCube_vert:kg,backgroundCube_frag:zg,cube_vert:Vg,cube_frag:Gg,depth_vert:Hg,depth_frag:Wg,distance_vert:Xg,distance_frag:qg,equirect_vert:Yg,equirect_frag:$g,linedashed_vert:Kg,linedashed_frag:Zg,meshbasic_vert:Jg,meshbasic_frag:jg,meshlambert_vert:Qg,meshlambert_frag:t0,meshmatcap_vert:e0,meshmatcap_frag:n0,meshnormal_vert:i0,meshnormal_frag:s0,meshphong_vert:r0,meshphong_frag:a0,meshphysical_vert:o0,meshphysical_frag:l0,meshtoon_vert:c0,meshtoon_frag:u0,points_vert:h0,points_frag:f0,shadow_vert:d0,shadow_frag:p0,sprite_vert:m0,sprite_frag:g0},_t={common:{diffuse:{value:new pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new W},probesMax:{value:new W},probesResolution:{value:new W}},points:{diffuse:{value:new pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new pe(16777215)},opacity:{value:1},center:{value:new oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},fi={basic:{uniforms:hn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:hn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new pe(0)},envMapIntensity:{value:1}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:hn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new pe(0)},specular:{value:new pe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:hn([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:hn([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new pe(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:hn([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:hn([_t.points,_t.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:hn([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:hn([_t.common,_t.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:hn([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:hn([_t.sprite,_t.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distance:{uniforms:hn([_t.common,_t.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distance_vert,fragmentShader:ee.distance_frag},shadow:{uniforms:hn([_t.lights,_t.fog,{color:{value:new pe(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};fi.physical={uniforms:hn([fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new pe(0)},specularColor:{value:new pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};var gl={r:0,b:0,g:0},v0=new he,Gf=new Kt;Gf.set(-1,0,0,0,1,0,0,0,1);function x0(i,t,e,n,s,r){let a=new pe(0),o=s===!0?0:1,c,l,f=null,u=0,h=null;function p(T){let P=T.isScene===!0?T.background:null;if(P&&P.isTexture){let y=T.backgroundBlurriness>0;P=t.get(P,y)}return P}function x(T){let P=!1,y=p(T);y===null?m(a,o):y&&y.isColor&&(m(y,1),P=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||P)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(T,P){let y=p(P);y&&(y.isCubeTexture||y.mapping===Kr)?(l===void 0&&(l=new cn(new rr(1,1,1),new Cn({name:"BackgroundCubeMaterial",uniforms:Ss(fi.backgroundCube.uniforms),vertexShader:fi.backgroundCube.vertexShader,fragmentShader:fi.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(b,S,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=y,l.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(v0.makeRotationFromEuler(P.backgroundRotation)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Gf),l.material.toneMapped=ae.getTransfer(y.colorSpace)!==ye,(f!==y||u!==y.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,f=y,u=y.version,h=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new cn(new Hr(2,2),new Cn({name:"BackgroundMaterial",uniforms:Ss(fi.background.uniforms),vertexShader:fi.background.vertexShader,fragmentShader:fi.background.fragmentShader,side:Ji,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,c.material.toneMapped=ae.getTransfer(y.colorSpace)!==ye,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||u!==y.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,f=y,u=y.version,h=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function m(T,P){T.getRGB(gl,Yc(i)),e.buffers.color.setClear(gl.r,gl.g,gl.b,P,r)}function d(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(T,P=1){a.set(T),o=P,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,m(a,o)},render:x,addToRenderList:M,dispose:d}}function _0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(L,G,B,U,X){let k=!1,q=u(L,U,B,G);r!==q&&(r=q,l(r.object)),k=p(L,U,B,X),k&&x(L,U,B,X),X!==null&&t.update(X,i.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,y(L,G,B,U),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function c(){return i.createVertexArray()}function l(L){return i.bindVertexArray(L)}function f(L){return i.deleteVertexArray(L)}function u(L,G,B,U){let X=U.wireframe===!0,k=n[G.id];k===void 0&&(k={},n[G.id]=k);let q=L.isInstancedMesh===!0?L.id:0,it=k[q];it===void 0&&(it={},k[q]=it);let Y=it[B.id];Y===void 0&&(Y={},it[B.id]=Y);let et=Y[X];return et===void 0&&(et=h(c()),Y[X]=et),et}function h(L){let G=[],B=[],U=[];for(let X=0;X<e;X++)G[X]=0,B[X]=0,U[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:B,attributeDivisors:U,object:L,attributes:{},index:null}}function p(L,G,B,U){let X=r.attributes,k=G.attributes,q=0,it=B.getAttributes();for(let Y in it)if(it[Y].location>=0){let st=X[Y],Nt=k[Y];if(Nt===void 0&&(Y==="instanceMatrix"&&L.instanceMatrix&&(Nt=L.instanceMatrix),Y==="instanceColor"&&L.instanceColor&&(Nt=L.instanceColor)),st===void 0||st.attribute!==Nt||Nt&&st.data!==Nt.data)return!0;q++}return r.attributesNum!==q||r.index!==U}function x(L,G,B,U){let X={},k=G.attributes,q=0,it=B.getAttributes();for(let Y in it)if(it[Y].location>=0){let st=k[Y];st===void 0&&(Y==="instanceMatrix"&&L.instanceMatrix&&(st=L.instanceMatrix),Y==="instanceColor"&&L.instanceColor&&(st=L.instanceColor));let Nt={};Nt.attribute=st,st&&st.data&&(Nt.data=st.data),X[Y]=Nt,q++}r.attributes=X,r.attributesNum=q,r.index=U}function M(){let L=r.newAttributes;for(let G=0,B=L.length;G<B;G++)L[G]=0}function m(L){d(L,0)}function d(L,G){let B=r.newAttributes,U=r.enabledAttributes,X=r.attributeDivisors;B[L]=1,U[L]===0&&(i.enableVertexAttribArray(L),U[L]=1),X[L]!==G&&(i.vertexAttribDivisor(L,G),X[L]=G)}function T(){let L=r.newAttributes,G=r.enabledAttributes;for(let B=0,U=G.length;B<U;B++)G[B]!==L[B]&&(i.disableVertexAttribArray(B),G[B]=0)}function P(L,G,B,U,X,k,q){q===!0?i.vertexAttribIPointer(L,G,B,X,k):i.vertexAttribPointer(L,G,B,U,X,k)}function y(L,G,B,U){M();let X=U.attributes,k=B.getAttributes(),q=G.defaultAttributeValues;for(let it in k){let Y=k[it];if(Y.location>=0){let et=X[it];if(et===void 0&&(it==="instanceMatrix"&&L.instanceMatrix&&(et=L.instanceMatrix),it==="instanceColor"&&L.instanceColor&&(et=L.instanceColor)),et!==void 0){let st=et.normalized,Nt=et.itemSize,Lt=t.get(et);if(Lt===void 0)continue;let ge=Lt.buffer,$t=Lt.type,ie=Lt.bytesPerElement,j=$t===i.INT||$t===i.UNSIGNED_INT||et.gpuType===Lo;if(et.isInterleavedBufferAttribute){let nt=et.data,yt=nt.stride,kt=et.offset;if(nt.isInstancedInterleavedBuffer){for(let St=0;St<Y.locationSize;St++)d(Y.location+St,nt.meshPerAttribute);L.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let St=0;St<Y.locationSize;St++)m(Y.location+St);i.bindBuffer(i.ARRAY_BUFFER,ge);for(let St=0;St<Y.locationSize;St++)P(Y.location+St,Nt/Y.locationSize,$t,st,yt*ie,(kt+Nt/Y.locationSize*St)*ie,j)}else{if(et.isInstancedBufferAttribute){for(let nt=0;nt<Y.locationSize;nt++)d(Y.location+nt,et.meshPerAttribute);L.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let nt=0;nt<Y.locationSize;nt++)m(Y.location+nt);i.bindBuffer(i.ARRAY_BUFFER,ge);for(let nt=0;nt<Y.locationSize;nt++)P(Y.location+nt,Nt/Y.locationSize,$t,st,Nt*ie,Nt/Y.locationSize*nt*ie,j)}}else if(q!==void 0){let st=q[it];if(st!==void 0)switch(st.length){case 2:i.vertexAttrib2fv(Y.location,st);break;case 3:i.vertexAttrib3fv(Y.location,st);break;case 4:i.vertexAttrib4fv(Y.location,st);break;default:i.vertexAttrib1fv(Y.location,st)}}}}T()}function b(){A();for(let L in n){let G=n[L];for(let B in G){let U=G[B];for(let X in U){let k=U[X];for(let q in k)f(k[q].object),delete k[q];delete U[X]}}delete n[L]}}function S(L){if(n[L.id]===void 0)return;let G=n[L.id];for(let B in G){let U=G[B];for(let X in U){let k=U[X];for(let q in k)f(k[q].object),delete k[q];delete U[X]}}delete n[L.id]}function C(L){for(let G in n){let B=n[G];for(let U in B){let X=B[U];if(X[L.id]===void 0)continue;let k=X[L.id];for(let q in k)f(k[q].object),delete k[q];delete X[L.id]}}}function _(L){for(let G in n){let B=n[G],U=L.isInstancedMesh===!0?L.id:0,X=B[U];if(X!==void 0){for(let k in X){let q=X[k];for(let it in q)f(q[it].object),delete q[it];delete X[k]}delete B[U],Object.keys(B).length===0&&delete n[G]}}}function A(){R(),a=!0,r!==s&&(r=s,l(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:R,dispose:b,releaseStatesOfGeometry:S,releaseStatesOfObject:_,releaseStatesOfProgram:C,initAttributes:M,enableAttribute:m,disableUnusedAttributes:T}}function y0(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function a(c,l,f){f!==0&&(i.drawArraysInstanced(n,c,l,f),e.update(l,n,f))}function o(c,l,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,f);let h=0;for(let p=0;p<f;p++)h+=l[p];e.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function M0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==un&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){let _=C===In&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==tn&&C!==ti&&!_&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",f=c(l);f!==l&&(zt("WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);let u=e.logarithmicDepthBuffer===!0,h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&h===!1&&zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),P=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:x,maxTextureSize:M,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:T,maxVaryings:P,maxFragmentUniforms:y,maxSamples:b,samples:S}}function S0(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Jn,o=new Kt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let p=u.length!==0||h||n!==0||s;return s=h,n=u.length,p},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,h){e=f(u,h,0)},this.setState=function(u,h,p){let x=u.clippingPlanes,M=u.clipIntersection,m=u.clipShadows,d=i.get(u);if(!s||x===null||x.length===0||r&&!m)r?f(null):l();else{let T=r?0:n,P=T*4,y=d.clippingState||null;c.value=y,y=f(x,h,P,p);for(let b=0;b!==P;++b)y[b]=e[b];d.clippingState=y,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=T}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(u,h,p,x){let M=u!==null?u.length:0,m=null;if(M!==0){if(m=c.value,x!==!0||m===null){let d=p+M*4,T=h.matrixWorldInverse;o.getNormalMatrix(T),(m===null||m.length<d)&&(m=new Float32Array(d));for(let P=0,y=p;P!==M;++P,y+=4)a.copy(u[P]).applyMatrix4(T,o),a.normal.toArray(m,y),m[y+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,m}}var fr=4,b0=6,w0=20,A0=256,aa=new Xr,yf=new pe,nu=null,iu=0,su=0,ru=!1,T0=new W,bs=new W,xl=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=T0}=r;nu=this._renderer.getRenderTarget(),iu=this._renderer.getActiveCubeFace(),su=this._renderer.getActiveMipmapLevel(),ru=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,o),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(nu,iu,su),this._renderer.xr.enabled=ru,t.scissorTest=!1,hr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ji||t.mapping===Ms?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),nu=this._renderer.getRenderTarget(),iu=this._renderer.getActiveCubeFace(),su=this._renderer.getActiveMipmapLevel(),ru=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ue,minFilter:Ue,generateMipmaps:!1,type:In,format:un,colorSpace:ms,depthBuffer:!1},s=Mf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Mf(t,e,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=E0(r)),this._blurMaterial=R0(r,t,e),this._ggxMaterial=C0(r,t,e)}return s}_compileMaterial(t){let e=new cn(new qe,t);this._renderer.compile(e,aa)}_sceneToCubeUV(t,e,n,s,r){let c=new je(90,1,e,n),l=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,p=u.toneMapping;u.getClearColor(yf),u.toneMapping=Pn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new cn(new rr,new kr({name:"PMREM.Background",side:mn,depthWrite:!1,depthTest:!1})));let M=this._backgroundBox,m=M.material,d=!1,T=t.background;T?T.isColor&&(m.color.copy(T),t.background=null,d=!0):(m.color.copy(yf),d=!0);for(let P=0;P<6;P++){let y=P%3;y===0?(c.up.set(0,l[P],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+f[P],r.y,r.z)):y===1?(c.up.set(0,0,l[P]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+f[P],r.z)):(c.up.set(0,l[P],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+f[P]));let b=this._cubeSize;hr(s,y*b,P>2?b:0,b,b),u.setRenderTarget(s),d&&u.render(M,c),u.render(t,c)}u.toneMapping=p,u.autoClear=h,t.background=T}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===ji||t.mapping===Ms;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=bf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Sf());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;hr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,aa)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=n}_applyGGXFilter(t,e,n){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let c=a.uniforms,l=n/(this._lodMeshes.length-1),f=e/(this._lodMeshes.length-1),u=Math.sqrt(l*l-f*f),h=l*1.25,p=u*h,{_lodMax:x}=this,M=this._sizeLods[n],m=3*M*(n>x-fr?n-x+fr:0),d=4*(this._cubeSize-M);c.envMap.value=t.texture,c.roughness.value=p,c.mipInt.value=x-e,hr(r,m,d,3*M,2*M),s.setRenderTarget(r),s.render(o,aa),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=x-n,hr(t,m,d,3*M,2*M),s.setRenderTarget(t),s.render(o,aa)}_blur(t,e,n,s){let r=this._pingPongRenderTarget,a=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(t,r,e,n,a),this._blurPass(r,t,n,n,a)}_blurPass(t,e,n,s,r){let a=this._renderer,o=this._blurMaterial,c=this._lodMeshes[s];c.material=o;let l=o.uniforms;l.envMap.value=t.texture,l.sigma.value=r,l.mipInt.value=this._lodMax-n;let f=this._sizeLods[s],u=3*f*(s>this._lodMax-fr?s-this._lodMax+fr:0),h=4*(this._cubeSize-f);hr(e,u,h,3*f,2*f),a.setRenderTarget(e),a.render(c,aa)}};function E0(i){let t=[],e=[],n=i,s=i-fr+1+b0;for(let r=0;r<s;r++){let a=Math.pow(2,n);t.push(a);let o=1/(a-2),c=-o,l=1+o,f=[c,c,l,c,l,l,c,c,l,l,c,l],u=6,h=6,p=3,x=new Float32Array(p*h*u),M=new Float32Array(p*h*u);for(let d=0;d<u;d++){let T=d%3*2/3-1,P=d>2?0:-1,y=[T,P,0,T+2/3,P,0,T+2/3,P+1,0,T,P,0,T+2/3,P+1,0,T,P+1,0];x.set(y,p*h*d);for(let b=0;b<h;b++){let S=f[b*2]*2-1,C=f[b*2+1]*2-1;d===0?bs.set(1,C,S):d===1?bs.set(-S,1,-C):d===2?bs.set(-S,C,1):d===3?bs.set(-1,C,-S):d===4?bs.set(-S,-1,C):bs.set(S,C,-1),bs.toArray(M,(d*h+b)*p)}}let m=new qe;m.setAttribute("position",new Ge(x,p)),m.setAttribute("outputDirection",new Ge(M,p)),e.push(new cn(m,null)),n>fr&&n--}return{lodMeshes:e,sizeLods:t}}function Mf(i,t,e){let n=new Qe(i,t,e);return n.texture.mapping=Kr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function hr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function C0(i,t,e){return new Cn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:A0,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Ml(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:ci,depthTest:!1,depthWrite:!1})}function R0(i,t,e){return new Cn({name:"SphericalGaussianBlur",defines:{SAMPLES:w0,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Ml(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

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

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:ci,depthTest:!1,depthWrite:!1})}function Sf(){return new Cn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ml(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ci,depthTest:!1,depthWrite:!1})}function bf(){return new Cn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ml(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ci,depthTest:!1,depthWrite:!1})}function Ml(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var _l=class extends Qe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Vr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new rr(5,5,5),r=new Cn({name:"CubemapFromEquirect",uniforms:Ss(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:mn,blending:ci});r.uniforms.tEquirect.value=e;let a=new cn(s,r),o=e.minFilter;return e.minFilter===Wn&&(e.minFilter=Ue),new wo(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}};function P0(i){let t=new WeakMap,e=new WeakMap,n=null;function s(h,p=!1){return h==null?null:p?a(h):r(h)}function r(h){if(h&&h.isTexture){let p=h.mapping;if(p===Ro||p===Po)if(t.has(h)){let x=t.get(h).texture;return o(x,h.mapping)}else{let x=h.image;if(x&&x.height>0){let M=new _l(x.height);return M.fromEquirectangularTexture(i,h),t.set(h,M),h.addEventListener("dispose",l),o(M.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture){let p=h.mapping,x=p===Ro||p===Po,M=p===ji||p===Ms;if(x||M){let m=e.get(h),d=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==d)return n===null&&(n=new xl(i)),m=x?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),m.texture;if(m!==void 0)return m.texture;{let T=h.image;return x&&T&&T.height>0||M&&T&&c(T)?(n===null&&(n=new xl(i)),m=x?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),h.addEventListener("dispose",f),m.texture):null}}}return h}function o(h,p){return p===Ro?h.mapping=ji:p===Po&&(h.mapping=Ms),h}function c(h){let p=0,x=6;for(let M=0;M<x;M++)h[M]!==void 0&&p++;return p===x}function l(h){let p=h.target;p.removeEventListener("dispose",l);let x=t.get(p);x!==void 0&&(t.delete(p),x.dispose())}function f(h){let p=h.target;p.removeEventListener("dispose",f);let x=e.get(p);x!==void 0&&(e.delete(p),x.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function I0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ps("WebGLRenderer: "+n+" extension not supported."),s}}}function L0(i,t,e,n){let s={},r=new WeakMap;function a(u){let h=u.target;h.index!==null&&t.remove(h.index);for(let x in h.attributes)t.remove(h.attributes[x]);h.removeEventListener("dispose",a),delete s[h.id];let p=r.get(h);p&&(t.remove(p),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function o(u,h){return s[h.id]===!0||(h.addEventListener("dispose",a),s[h.id]=!0,e.memory.geometries++),h}function c(u){let h=u.attributes;for(let p in h)t.update(h[p],i.ARRAY_BUFFER)}function l(u){let h=[],p=u.index,x=u.attributes.position,M=0;if(x===void 0)return;if(p!==null){let T=p.array;M=p.version;for(let P=0,y=T.length;P<y;P+=3){let b=T[P+0],S=T[P+1],C=T[P+2];h.push(b,S,S,C,C,b)}}else{let T=x.array;M=x.version;for(let P=0,y=T.length/3-1;P<y;P+=3){let b=P+0,S=P+1,C=P+2;h.push(b,S,S,C,C,b)}}let m=new(x.count>=65535?Br:Or)(h,1);m.version=M;let d=r.get(u);d&&t.remove(d),r.set(u,m)}function f(u){let h=r.get(u);if(h){let p=u.index;p!==null&&h.version<p.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:f}}function N0(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,h){i.drawElements(n,h,r,u*a),e.update(h,n,1)}function l(u,h,p){p!==0&&(i.drawElementsInstanced(n,h,r,u*a,p),e.update(h,n,p))}function f(u,h,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,u,0,p);let M=0;for(let m=0;m<p;m++)M+=h[m];e.update(M,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=f}function U0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Gt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function D0(i,t,e){let n=new WeakMap,s=new Ae;function r(a,o,c){let l=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=f!==void 0?f.length:0,h=n.get(o);if(h===void 0||h.count!==u){let A=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",A)};h!==void 0&&h.texture.dispose();let p=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],T=o.morphAttributes.color||[],P=0;p===!0&&(P=1),x===!0&&(P=2),M===!0&&(P=3);let y=o.attributes.position.count*P,b=1;y>t.maxTextureSize&&(b=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let S=new Float32Array(y*b*4*u),C=new Dr(S,y,b,u);C.type=ti,C.needsUpdate=!0;let _=P*4;for(let R=0;R<u;R++){let L=m[R],G=d[R],B=T[R],U=y*b*4*R;for(let X=0;X<L.count;X++){let k=X*_;p===!0&&(s.fromBufferAttribute(L,X),S[U+k+0]=s.x,S[U+k+1]=s.y,S[U+k+2]=s.z,S[U+k+3]=0),x===!0&&(s.fromBufferAttribute(G,X),S[U+k+4]=s.x,S[U+k+5]=s.y,S[U+k+6]=s.z,S[U+k+7]=0),M===!0&&(s.fromBufferAttribute(B,X),S[U+k+8]=s.x,S[U+k+9]=s.y,S[U+k+10]=s.z,S[U+k+11]=B.itemSize===4?s.w:1)}}h={count:u,texture:C,size:new oe(y,b)},n.set(o,h),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let M=0;M<l.length;M++)p+=l[M];let x=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function F0(i,t,e,n,s){let r=new WeakMap;function a(l){let f=s.render.frame,u=l.geometry,h=t.get(l,u);if(r.get(h)!==f&&(t.update(h),r.set(h,f)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==f&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,f))),l.isSkinnedMesh){let p=l.skeleton;r.get(p)!==f&&(p.update(),r.set(p,f))}return h}function o(){r=new WeakMap}function c(l){let f=l.target;f.removeEventListener("dispose",c),n.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:a,dispose:o}}var O0={[Ic]:"LINEAR_TONE_MAPPING",[Lc]:"REINHARD_TONE_MAPPING",[Nc]:"CINEON_TONE_MAPPING",[Uc]:"ACES_FILMIC_TONE_MAPPING",[Fc]:"AGX_TONE_MAPPING",[Oc]:"NEUTRAL_TONE_MAPPING",[Dc]:"CUSTOM_TONE_MAPPING"};function B0(i,t,e,n,s,r){let a=new Qe(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=new qe;l.setAttribute("position",new Vn([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new Vn([0,2,0,0,2,0],2));let f=new ar({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new cn(l,f),h=new Xr(-1,1,1,-1,0,1),p=null,x=null,M=!1,m,d=null,T=[],P=!1;this.setSize=function(y,b){a.setSize(y,b),o!==null&&o.setSize(y,b),c!==null&&c.setSize(y,b);for(let S=0;S<T.length;S++){let C=T[S];C.setSize&&C.setSize(y,b)}},this.setEffects=function(y){T=y,P=T.length>0&&T[0].isRenderPass===!0;let b=a.width,S=a.height;T.length>0&&o===null&&(o=new Qe(b,S,{type:In,depthBuffer:!1,stencilBuffer:!1}),c=new Qe(b,S,{type:In,depthBuffer:!1,stencilBuffer:!1}));for(let C=0;C<T.length;C++){let _=T[C];_.setSize&&_.setSize(b,S)}},this.begin=function(y,b){if(M||y.toneMapping===Pn&&T.length===0)return!1;if(d=b,b!==null){let S=b.width,C=b.height;(a.width!==S||a.height!==C)&&this.setSize(S,C)}return P===!1&&y.setRenderTarget(a),m=y.toneMapping,y.toneMapping=Pn,!0},this.hasRenderPass=function(){return P},this.end=function(y,b){y.toneMapping=m,M=!0;let S=a,C=o;for(let _=0;_<T.length;_++){let A=T[_];A.enabled!==!1&&(A.render(y,C,S,b),A.needsSwap!==!1&&(S=C,C=C===o?c:o))}if(p!==y.outputColorSpace||x!==y.toneMapping){p=y.outputColorSpace,x=y.toneMapping,f.defines={},ae.getTransfer(p)===ye&&(f.defines.SRGB_TRANSFER="");let _=O0[x];_&&(f.defines[_]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=S.texture,y.setRenderTarget(d),y.render(u,h),d=null,M=!1},this.isCompositing=function(){return M},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l.dispose(),f.dispose()}}var Hf=new ln,lu=new Yi(1,1),Wf=new Dr,Xf=new gs,qf=new Vr,wf=[],Af=[],Tf=new Float32Array(16),Ef=new Float32Array(9),Cf=new Float32Array(4);function pr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=wf[s];if(r===void 0&&(r=new Float32Array(s),wf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ye(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function $e(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Sl(i,t){let e=Af[t];e===void 0&&(e=new Int32Array(t),Af[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function k0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function z0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2fv(this.addr,t),$e(e,t)}}function V0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ye(e,t))return;i.uniform3fv(this.addr,t),$e(e,t)}}function G0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4fv(this.addr,t),$e(e,t)}}function H0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),$e(e,t)}else{if(Ye(e,n))return;Cf.set(n),i.uniformMatrix2fv(this.addr,!1,Cf),$e(e,n)}}function W0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),$e(e,t)}else{if(Ye(e,n))return;Ef.set(n),i.uniformMatrix3fv(this.addr,!1,Ef),$e(e,n)}}function X0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),$e(e,t)}else{if(Ye(e,n))return;Tf.set(n),i.uniformMatrix4fv(this.addr,!1,Tf),$e(e,n)}}function q0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Y0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2iv(this.addr,t),$e(e,t)}}function $0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;i.uniform3iv(this.addr,t),$e(e,t)}}function K0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4iv(this.addr,t),$e(e,t)}}function Z0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function J0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2uiv(this.addr,t),$e(e,t)}}function j0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;i.uniform3uiv(this.addr,t),$e(e,t)}}function Q0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4uiv(this.addr,t),$e(e,t)}}function tv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(lu.compareFunction=e.isReversedDepthBuffer()?ml:pl,r=lu):r=Hf,e.setTexture2D(t||r,s)}function ev(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Xf,s)}function nv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||qf,s)}function iv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Wf,s)}function sv(i){switch(i){case 5126:return k0;case 35664:return z0;case 35665:return V0;case 35666:return G0;case 35674:return H0;case 35675:return W0;case 35676:return X0;case 5124:case 35670:return q0;case 35667:case 35671:return Y0;case 35668:case 35672:return $0;case 35669:case 35673:return K0;case 5125:return Z0;case 36294:return J0;case 36295:return j0;case 36296:return Q0;case 35678:case 36198:case 36298:case 36306:case 35682:return tv;case 35679:case 36299:case 36307:return ev;case 35680:case 36300:case 36308:case 36293:return nv;case 36289:case 36303:case 36311:case 36292:return iv}}function rv(i,t){i.uniform1fv(this.addr,t)}function av(i,t){let e=pr(t,this.size,2);i.uniform2fv(this.addr,e)}function ov(i,t){let e=pr(t,this.size,3);i.uniform3fv(this.addr,e)}function lv(i,t){let e=pr(t,this.size,4);i.uniform4fv(this.addr,e)}function cv(i,t){let e=pr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function uv(i,t){let e=pr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function hv(i,t){let e=pr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function fv(i,t){i.uniform1iv(this.addr,t)}function dv(i,t){i.uniform2iv(this.addr,t)}function pv(i,t){i.uniform3iv(this.addr,t)}function mv(i,t){i.uniform4iv(this.addr,t)}function gv(i,t){i.uniform1uiv(this.addr,t)}function vv(i,t){i.uniform2uiv(this.addr,t)}function xv(i,t){i.uniform3uiv(this.addr,t)}function _v(i,t){i.uniform4uiv(this.addr,t)}function yv(i,t,e){let n=this.cache,s=t.length,r=Sl(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=lu:a=Hf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Mv(i,t,e){let n=this.cache,s=t.length,r=Sl(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Xf,r[a])}function Sv(i,t,e){let n=this.cache,s=t.length,r=Sl(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||qf,r[a])}function bv(i,t,e){let n=this.cache,s=t.length,r=Sl(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Wf,r[a])}function wv(i){switch(i){case 5126:return rv;case 35664:return av;case 35665:return ov;case 35666:return lv;case 35674:return cv;case 35675:return uv;case 35676:return hv;case 5124:case 35670:return fv;case 35667:case 35671:return dv;case 35668:case 35672:return pv;case 35669:case 35673:return mv;case 5125:return gv;case 36294:return vv;case 36295:return xv;case 36296:return _v;case 35678:case 36198:case 36298:case 36306:case 35682:return yv;case 35679:case 36299:case 36307:return Mv;case 35680:case 36300:case 36308:case 36293:return Sv;case 36289:case 36303:case 36311:case 36292:return bv}}var cu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=sv(e.type)}},uu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=wv(e.type)}},hu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},au=/(\w+)(\])?(\[|\.)?/g;function Rf(i,t){i.seq.push(t),i.map[t.id]=t}function Av(i,t,e){let n=i.name,s=n.length;for(au.lastIndex=0;;){let r=au.exec(n),a=au.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Rf(e,l===void 0?new cu(o,i,t):new uu(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new hu(o),Rf(e,u)),e=u}}}var dr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);Av(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Pf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Tv=37297,Ev=0;function Cv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var If=new Kt;function Rv(i){ae._getMatrix(If,ae.workingColorSpace,i);let t=`mat3( ${If.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(i)){case Lr:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return zt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Lf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Cv(i.getShaderSource(t),o)}else return r}function Pv(i,t){let e=Rv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var Iv={[Ic]:"Linear",[Lc]:"Reinhard",[Nc]:"Cineon",[Uc]:"ACESFilmic",[Fc]:"AgX",[Oc]:"Neutral",[Dc]:"Custom"};function Lv(i,t){let e=Iv[t];return e===void 0?(zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var vl=new W;function Nv(){ae.getLuminanceCoefficients(vl);let i=vl.x.toFixed(4),t=vl.y.toFixed(4),e=vl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Uv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(la).join(`
`)}function Dv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Fv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function la(i){return i!==""}function Nf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Uf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ov=/^[ \t]*#include +<([\w\d./]+)>/gm;function fu(i){return i.replace(Ov,kv)}var Bv=new Map;function kv(i,t){let e=ee[t];if(e===void 0){let n=Bv.get(t);if(n!==void 0)e=ee[n],zt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return fu(e)}var zv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Df(i){return i.replace(zv,Vv)}function Vv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ff(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Gv={[Yr]:"SHADOWMAP_TYPE_PCF",[or]:"SHADOWMAP_TYPE_VSM"};function Hv(i){return Gv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Wv={[ji]:"ENVMAP_TYPE_CUBE",[Ms]:"ENVMAP_TYPE_CUBE",[Kr]:"ENVMAP_TYPE_CUBE_UV"};function Xv(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":Wv[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var qv={[Ms]:"ENVMAP_MODE_REFRACTION"};function Yv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":qv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var $v={[Pc]:"ENVMAP_BLENDING_MULTIPLY",[jh]:"ENVMAP_BLENDING_MIX",[Qh]:"ENVMAP_BLENDING_ADD"};function Kv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":$v[i.combine]||"ENVMAP_BLENDING_NONE"}function Zv(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Jv(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=Hv(e),l=Xv(e),f=Yv(e),u=Kv(e),h=Zv(e),p=Uv(e),x=Dv(r),M=s.createProgram(),m,d,T=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(la).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(la).join(`
`),d.length>0&&(d+=`
`)):(m=[Ff(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(la).join(`
`),d=[Ff(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+f:"",e.envMap?"#define "+u:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Pn?"#define TONE_MAPPING":"",e.toneMapping!==Pn?ee.tonemapping_pars_fragment:"",e.toneMapping!==Pn?Lv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,Pv("linearToOutputTexel",e.outputColorSpace),Nv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(la).join(`
`)),a=fu(a),a=Nf(a,e),a=Uf(a,e),o=fu(o),o=Nf(o,e),o=Uf(o,e),a=Df(a),o=Df(o),e.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===sa?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===sa?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let P=T+m+a,y=T+d+o,b=Pf(s,s.VERTEX_SHADER,P),S=Pf(s,s.FRAGMENT_SHADER,y);s.attachShader(M,b),s.attachShader(M,S),e.index0AttributeName!==void 0?s.bindAttribLocation(M,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(M,0,"position"),s.linkProgram(M);function C(L){if(i.debug.checkShaderErrors){let G=s.getProgramInfoLog(M)||"",B=s.getShaderInfoLog(b)||"",U=s.getShaderInfoLog(S)||"",X=G.trim(),k=B.trim(),q=U.trim(),it=!0,Y=!0;if(s.getProgramParameter(M,s.LINK_STATUS)===!1)if(it=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,M,b,S);else{let et=Lf(s,b,"vertex"),st=Lf(s,S,"fragment");Gt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(M,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+X+`
`+et+`
`+st)}else X!==""?zt("WebGLProgram: Program Info Log:",X):(k===""||q==="")&&(Y=!1);Y&&(L.diagnostics={runnable:it,programLog:X,vertexShader:{log:k,prefix:m},fragmentShader:{log:q,prefix:d}})}s.deleteShader(b),s.deleteShader(S),_=new dr(s,M),A=Fv(s,M)}let _;this.getUniforms=function(){return _===void 0&&C(this),_};let A;this.getAttributes=function(){return A===void 0&&C(this),A};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(M,Tv)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(M),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ev++,this.cacheKey=t,this.usedTimes=1,this.program=M,this.vertexShader=b,this.fragmentShader=S,this}var jv=0,du=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new pu(t),e.set(t,n)),n}},pu=class{constructor(t){this.id=jv++,this.code=t,this.usedTimes=0}};function Qv(i){return i===ts||i===na||i===ia}function tx(i,t,e,n,s,r){let a=new Fr,o=new du,c=new Set,l=[],f=new Map,u=n.logarithmicDepthBuffer,h=n.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(_){return c.add(_),_===0?"uv":`uv${_}`}function M(_,A,R,L,G,B){let U=L.fog,X=G.geometry,k=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?L.environment:null,q=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,it=t.get(_.envMap||k,q),Y=it&&it.mapping===Kr?it.image.height:null,et=p[_.type];_.precision!==null&&(h=n.getMaxPrecision(_.precision),h!==_.precision&&zt("WebGLProgram.getParameters:",_.precision,"not supported, using",h,"instead."));let st=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Nt=st!==void 0?st.length:0,Lt=0;X.morphAttributes.position!==void 0&&(Lt=1),X.morphAttributes.normal!==void 0&&(Lt=2),X.morphAttributes.color!==void 0&&(Lt=3);let ge,$t,ie,j;if(et){let be=fi[et];ge=be.vertexShader,$t=be.fragmentShader}else{ge=_.vertexShader,$t=_.fragmentShader;let be=o.getVertexShaderStage(_),fe=o.getFragmentShaderStage(_);o.update(_,be,fe),ie=be.id,j=fe.id}let nt=i.getRenderTarget(),yt=i.state.buffers.depth.getReversed(),kt=G.isInstancedMesh===!0,St=G.isBatchedMesh===!0,Zt=!!_.map,Ie=!!_.matcap,Qt=!!it,se=!!_.aoMap,te=!!_.lightMap,ne=!!_.bumpMap&&_.wireframe===!1,Te=!!_.normalMap,ze=!!_.displacementMap,Je=!!_.emissiveMap,Ee=!!_.metalnessMap,Se=!!_.roughnessMap,D=_.anisotropy>0,He=_.clearcoat>0,ve=_.dispersion>0,w=_.retroreflectivity>0,g=_.iridescence>0,F=_.sheen>0,H=_.transmission>0,$=D&&!!_.anisotropyMap,ut=He&&!!_.clearcoatMap,pt=He&&!!_.clearcoatNormalMap,J=He&&!!_.clearcoatRoughnessMap,Q=g&&!!_.iridescenceMap,lt=g&&!!_.iridescenceThicknessMap,Et=F&&!!_.sheenColorMap,mt=F&&!!_.sheenRoughnessMap,ot=!!_.specularMap,Ct=!!_.specularColorMap,Ot=!!_.specularIntensityMap,Ht=H&&!!_.transmissionMap,I=H&&!!_.thicknessMap,ft=!!_.gradientMap,tt=!!_.alphaMap,gt=_.alphaTest>0,Mt=!!_.alphaHash,rt=!!_.extensions,Dt=Pn;_.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(Dt=i.toneMapping);let Pt={shaderID:et,shaderType:_.type,shaderName:_.name,vertexShader:ge,fragmentShader:$t,defines:_.defines,customVertexShaderID:ie,customFragmentShaderID:j,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:h,batching:St,batchingColor:St&&G._colorsTexture!==null,instancing:kt,instancingColor:kt&&G.instanceColor!==null,instancingMorph:kt&&G.morphTexture!==null,outputColorSpace:nt===null?i.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:ae.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Zt,matcap:Ie,envMap:Qt,envMapMode:Qt&&it.mapping,envMapCubeUVHeight:Y,aoMap:se,lightMap:te,bumpMap:ne,normalMap:Te,displacementMap:ze,emissiveMap:Je,normalMapObjectSpace:Te&&_.normalMapType===nf,normalMapTangentSpace:Te&&_.normalMapType===Xc,packedNormalMap:Te&&_.normalMapType===Xc&&Qv(_.normalMap.format),metalnessMap:Ee,roughnessMap:Se,anisotropy:D,anisotropyMap:$,clearcoat:He,clearcoatMap:ut,clearcoatNormalMap:pt,clearcoatRoughnessMap:J,dispersion:ve,retroreflection:w,iridescence:g,iridescenceMap:Q,iridescenceThicknessMap:lt,sheen:F,sheenColorMap:Et,sheenRoughnessMap:mt,specularMap:ot,specularColorMap:Ct,specularIntensityMap:Ot,transmission:H,transmissionMap:Ht,thicknessMap:I,gradientMap:ft,opaque:_.transparent===!1&&_.blending===lr&&_.alphaToCoverage===!1,alphaMap:tt,alphaTest:gt,alphaHash:Mt,combine:_.combine,mapUv:Zt&&x(_.map.channel),aoMapUv:se&&x(_.aoMap.channel),lightMapUv:te&&x(_.lightMap.channel),bumpMapUv:ne&&x(_.bumpMap.channel),normalMapUv:Te&&x(_.normalMap.channel),displacementMapUv:ze&&x(_.displacementMap.channel),emissiveMapUv:Je&&x(_.emissiveMap.channel),metalnessMapUv:Ee&&x(_.metalnessMap.channel),roughnessMapUv:Se&&x(_.roughnessMap.channel),anisotropyMapUv:$&&x(_.anisotropyMap.channel),clearcoatMapUv:ut&&x(_.clearcoatMap.channel),clearcoatNormalMapUv:pt&&x(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&x(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Q&&x(_.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&x(_.iridescenceThicknessMap.channel),sheenColorMapUv:Et&&x(_.sheenColorMap.channel),sheenRoughnessMapUv:mt&&x(_.sheenRoughnessMap.channel),specularMapUv:ot&&x(_.specularMap.channel),specularColorMapUv:Ct&&x(_.specularColorMap.channel),specularIntensityMapUv:Ot&&x(_.specularIntensityMap.channel),transmissionMapUv:Ht&&x(_.transmissionMap.channel),thicknessMapUv:I&&x(_.thicknessMap.channel),alphaMapUv:tt&&x(_.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(Te||D),vertexNormals:!!X.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!X.attributes.uv&&(Zt||tt),fog:!!U,useFog:_.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||X.attributes.normal===void 0&&Te===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:yt,skinning:G.isSkinnedMesh===!0,hasPositionAttribute:X.attributes.position!==void 0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:Nt,morphTextureStride:Lt,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:B.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Dt,decodeVideoTexture:Zt&&_.map.isVideoTexture===!0&&ae.getTransfer(_.map.colorSpace)===ye,decodeVideoTextureEmissive:Je&&_.emissiveMap.isVideoTexture===!0&&ae.getTransfer(_.emissiveMap.colorSpace)===ye,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Hn,flipSided:_.side===mn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:rt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(rt&&_.extensions.multiDraw===!0||St)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Pt.vertexUv1s=c.has(1),Pt.vertexUv2s=c.has(2),Pt.vertexUv3s=c.has(3),c.clear(),Pt}function m(_){let A=[];if(_.shaderID?A.push(_.shaderID):(A.push(_.customVertexShaderID),A.push(_.customFragmentShaderID)),_.defines!==void 0)for(let R in _.defines)A.push(R),A.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(d(A,_),T(A,_),A.push(i.outputColorSpace)),A.push(_.customProgramCacheKey),A.join()}function d(_,A){_.push(A.precision),_.push(A.outputColorSpace),_.push(A.envMapMode),_.push(A.envMapCubeUVHeight),_.push(A.mapUv),_.push(A.alphaMapUv),_.push(A.lightMapUv),_.push(A.aoMapUv),_.push(A.bumpMapUv),_.push(A.normalMapUv),_.push(A.displacementMapUv),_.push(A.emissiveMapUv),_.push(A.metalnessMapUv),_.push(A.roughnessMapUv),_.push(A.anisotropyMapUv),_.push(A.clearcoatMapUv),_.push(A.clearcoatNormalMapUv),_.push(A.clearcoatRoughnessMapUv),_.push(A.iridescenceMapUv),_.push(A.iridescenceThicknessMapUv),_.push(A.sheenColorMapUv),_.push(A.sheenRoughnessMapUv),_.push(A.specularMapUv),_.push(A.specularColorMapUv),_.push(A.specularIntensityMapUv),_.push(A.transmissionMapUv),_.push(A.thicknessMapUv),_.push(A.combine),_.push(A.fogExp2),_.push(A.sizeAttenuation),_.push(A.morphTargetsCount),_.push(A.morphAttributeCount),_.push(A.numSunLights),_.push(A.numDirLights),_.push(A.numPointLights),_.push(A.numSpotLights),_.push(A.numSpotLightMaps),_.push(A.numHemiLights),_.push(A.numRectAreaLights),_.push(A.numSunLightShadows),_.push(A.numDirLightShadows),_.push(A.numPointLightShadows),_.push(A.numSpotLightShadows),_.push(A.numSpotLightShadowsWithMaps),_.push(A.numLightProbes),_.push(A.shadowMapType),_.push(A.toneMapping),_.push(A.numClippingPlanes),_.push(A.numClipIntersection),_.push(A.depthPacking)}function T(_,A){a.disableAll(),A.instancing&&a.enable(0),A.instancingColor&&a.enable(1),A.instancingMorph&&a.enable(2),A.matcap&&a.enable(3),A.envMap&&a.enable(4),A.normalMapObjectSpace&&a.enable(5),A.normalMapTangentSpace&&a.enable(6),A.clearcoat&&a.enable(7),A.iridescence&&a.enable(8),A.alphaTest&&a.enable(9),A.vertexColors&&a.enable(10),A.vertexAlphas&&a.enable(11),A.vertexUv1s&&a.enable(12),A.vertexUv2s&&a.enable(13),A.vertexUv3s&&a.enable(14),A.vertexTangents&&a.enable(15),A.anisotropy&&a.enable(16),A.alphaHash&&a.enable(17),A.batching&&a.enable(18),A.dispersion&&a.enable(19),A.retroreflection&&a.enable(24),A.batchingColor&&a.enable(20),A.gradientMap&&a.enable(21),A.packedNormalMap&&a.enable(22),A.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),A.numLightProbeGrids>0&&a.enable(22),A.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function P(_){let A=p[_.type],R;if(A){let L=fi[A];R=vf.clone(L.uniforms)}else R=_.uniforms;return R}function y(_,A){let R=f.get(A);return R!==void 0?++R.usedTimes:(R=new Jv(i,A,_,s),l.push(R),f.set(A,R)),R}function b(_){if(--_.usedTimes===0){let A=l.indexOf(_);l[A]=l[l.length-1],l.pop(),f.delete(_.cacheKey),_.destroy()}}function S(_){o.remove(_)}function C(){o.dispose()}return{getParameters:M,getProgramCacheKey:m,getUniforms:P,acquireProgram:y,releaseProgram:b,releaseShaderCache:S,programs:l,dispose:C}}function ex(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function nx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Of(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Bf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(h){let p=0;return h.isInstancedMesh&&(p+=2),h.isSkinnedMesh&&(p+=1),p}function o(h,p,x,M,m,d){let T=i[t];return T===void 0?(T={id:h.id,object:h,geometry:p,material:x,materialVariant:a(h),groupOrder:M,renderOrder:h.renderOrder,z:m,group:d},i[t]=T):(T.id=h.id,T.object=h,T.geometry=p,T.material=x,T.materialVariant=a(h),T.groupOrder=M,T.renderOrder=h.renderOrder,T.z=m,T.group=d),t++,T}function c(h,p,x,M,m,d,T){T.reversedDepth===!0&&(m=-m);let P=o(h,p,x,M,m,d);x.transmission>0?n.push(P):x.transparent===!0?s.push(P):e.push(P)}function l(h,p,x,M,m,d){let T=o(h,p,x,M,m,d);x.transmission>0?n.unshift(T):x.transparent===!0?s.unshift(T):e.unshift(T)}function f(h,p){e.length>1&&e.sort(h||nx),n.length>1&&n.sort(p||Of),s.length>1&&s.sort(p||Of)}function u(){for(let h=t,p=i.length;h<p;h++){let x=i[h];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:f}}function ix(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Bf,i.set(n,[a])):s>=r.length?(a=new Bf,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function sx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new W,color:new pe};break;case"SpotLight":e={position:new W,direction:new W,color:new pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new pe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new pe,groundColor:new pe};break;case"RectAreaLight":e={color:new pe,position:new W,halfWidth:new W,halfHeight:new W};break}return i[t.id]=e,e}}}function rx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var ax=0;function ox(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function lx(i){let t=new sx,e=rx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new W);let s=new W,r=new he,a=new he;function o(l){let f=0,u=0,h=0;for(let G=0;G<9;G++)n.probe[G].set(0,0,0);let p=0,x=0,M=0,m=0,d=0,T=0,P=0,y=0,b=0,S=0,C=0,_=0,A=0,R=0;l.sort(ox);for(let G=0,B=l.length;G<B;G++){let U=l[G],X=U.color,k=U.intensity,q=U.distance,it=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===ts?it=U.shadow.map.texture:it=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)f+=X.r*k,u+=X.g*k,h+=X.b*k;else if(U.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(U.sh.coefficients[Y],k);R++}else if(U.isSunLight){let Y=t.get(U);if(Y.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let et=U.shadow,st=e.get(U);st.shadowIntensity=et.intensity,st.shadowBias=et.bias,st.shadowNormalBias=et.normalBias,st.shadowRadius=et.radius,st.shadowMapSize.copy(et.mapSize).multiply(et.getFrameExtents()),n.sunShadow[x]=st,n.sunShadowMap[x]=it;let Nt=et.getViewportCount();for(let Lt=0;Lt<Nt;Lt++)n.sunShadowMatrix[M+Lt]=et.getMatrix(Lt),n.sunShadowCascade[M+Lt]=et._cascadeData[Lt];M+=Nt,x++}n.sun[p]=Y,p++}else if(U.isDirectionalLight){let Y=t.get(U);if(Y.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let et=U.shadow,st=e.get(U);st.shadowIntensity=et.intensity,st.shadowBias=et.bias,st.shadowNormalBias=et.normalBias,st.shadowRadius=et.radius,st.shadowMapSize=et.mapSize,n.directionalShadow[m]=st,n.directionalShadowMap[m]=it,n.directionalShadowMatrix[m]=U.shadow.matrix,b++}n.directional[m]=Y,m++}else if(U.isSpotLight){let Y=t.get(U);Y.position.setFromMatrixPosition(U.matrixWorld),Y.color.copy(X).multiplyScalar(k),Y.distance=q,Y.coneCos=Math.cos(U.angle),Y.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),Y.decay=U.decay,n.spot[T]=Y;let et=U.shadow;if(U.map&&(n.spotLightMap[_]=U.map,_++,et.updateMatrices(U),U.castShadow&&A++),n.spotLightMatrix[T]=et.matrix,U.castShadow){let st=e.get(U);st.shadowIntensity=et.intensity,st.shadowBias=et.bias,st.shadowNormalBias=et.normalBias,st.shadowRadius=et.radius,st.shadowMapSize=et.mapSize,n.spotShadow[T]=st,n.spotShadowMap[T]=it,C++}T++}else if(U.isRectAreaLight){let Y=t.get(U);Y.color.copy(X).multiplyScalar(k),Y.halfWidth.set(U.width*.5,0,0),Y.halfHeight.set(0,U.height*.5,0),n.rectArea[P]=Y,P++}else if(U.isPointLight){let Y=t.get(U);if(Y.color.copy(U.color).multiplyScalar(U.intensity),Y.distance=U.distance,Y.decay=U.decay,U.castShadow){let et=U.shadow,st=e.get(U);st.shadowIntensity=et.intensity,st.shadowBias=et.bias,st.shadowNormalBias=et.normalBias,st.shadowRadius=et.radius,st.shadowMapSize=et.mapSize,st.shadowCameraNear=et.camera.near,st.shadowCameraFar=et.camera.far,n.pointShadow[d]=st,n.pointShadowMap[d]=it,n.pointShadowMatrix[d]=U.shadow.matrix,S++}n.point[d]=Y,d++}else if(U.isHemisphereLight){let Y=t.get(U);Y.skyColor.copy(U.color).multiplyScalar(k),Y.groundColor.copy(U.groundColor).multiplyScalar(k),n.hemi[y]=Y,y++}}P>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_t.LTC_FLOAT_1,n.rectAreaLTC2=_t.LTC_FLOAT_2):(n.rectAreaLTC1=_t.LTC_HALF_1,n.rectAreaLTC2=_t.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=u,n.ambient[2]=h;let L=n.hash;(L.sunLength!==p||L.directionalLength!==m||L.pointLength!==d||L.spotLength!==T||L.rectAreaLength!==P||L.hemiLength!==y||L.numSunShadows!==x||L.numDirectionalShadows!==b||L.numPointShadows!==S||L.numSpotShadows!==C||L.numSpotMaps!==_||L.numLightProbes!==R)&&(n.sun.length=p,n.directional.length=m,n.spot.length=T,n.rectArea.length=P,n.point.length=d,n.hemi.length=y,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=C,n.spotShadowMap.length=C,n.spotLightMatrix.length=C+_-A,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=R,L.sunLength=p,L.directionalLength=m,L.pointLength=d,L.spotLength=T,L.rectAreaLength=P,L.hemiLength=y,L.numSunShadows=x,L.numDirectionalShadows=b,L.numPointShadows=S,L.numSpotShadows=C,L.numSpotMaps=_,L.numLightProbes=R,n.version=ax++)}function c(l,f){let u=0,h=0,p=0,x=0,M=0,m=0,d=f.matrixWorldInverse;for(let T=0,P=l.length;T<P;T++){let y=l[T];if(y.isSunLight){let b=n.sun[u];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(d),u++}else if(y.isDirectionalLight){let b=n.directional[h];b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(d),h++}else if(y.isSpotLight){let b=n.spot[x];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(d),b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(d),x++}else if(y.isRectAreaLight){let b=n.rectArea[M];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(d),a.identity(),r.copy(y.matrixWorld),r.premultiply(d),a.extractRotation(r),b.halfWidth.set(y.width*.5,0,0),b.halfHeight.set(0,y.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),M++}else if(y.isPointLight){let b=n.point[p];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(d),p++}else if(y.isHemisphereLight){let b=n.hemi[m];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(d),m++}}}return{setup:o,setupView:c,state:n}}function kf(i){let t=new lx(i),e=[],n=[],s=[];function r(h){u.camera=h,e.length=0,n.length=0,s.length=0}function a(h){e.push(h)}function o(h){n.push(h)}function c(h){s.push(h)}function l(){t.setup(e)}function f(h){t.setupView(e,h)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:f,pushLight:a,pushShadow:o,pushLightProbeGrid:c}}function cx(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new kf(i),t.set(s,[o])):r>=a.length?(o=new kf(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var ux=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hx=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,fx=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],dx=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],zf=new he,oa=new W,ou=new W;function px(i,t,e){let n=new zr,s=new oe,r=new oe,a=new Ae,o=new ho,c=new fo,l={},f=e.maxTextureSize,u={[Ji]:mn,[mn]:Ji,[Hn]:Hn},h=new Cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new oe},radius:{value:4}},vertexShader:ux,fragmentShader:hx}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let x=new qe;x.setAttribute("position",new Ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new cn(x,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yr;let d=this.type;this.render=function(S,C,_){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===Oh&&(zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Yr);let A=i.getRenderTarget(),R=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),G=i.state;G.setBlending(ci),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let B=d!==this.type;B&&C.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(X=>X.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,X=S.length;U<X;U++){let k=S[U],q=k.shadow;if(q===void 0){zt("WebGLShadowMap:",k,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let it=q.getFrameExtents();s.multiply(it),r.copy(q.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/it.x),s.x=r.x*it.x,q.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/it.y),s.y=r.y*it.y,q.mapSize.y=r.y));let Y=i.state.buffers.depth.getReversed();if(q.camera._reversedDepth=Y,q.map===null||B===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===or){if(k.isPointLight){zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new Qe(s.x,s.y,{format:ts,type:In,minFilter:Ue,magFilter:Ue,generateMipmaps:!1}),q.map.texture.name=k.name+".shadowMap",q.map.depthTexture=new Yi(s.x,s.y,ti),q.map.depthTexture.name=k.name+".shadowMapDepth",q.map.depthTexture.format=ai,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Ze,q.map.depthTexture.magFilter=Ze}else k.isPointLight?(q.map=new _l(s.x),q.map.depthTexture=new uo(s.x,Qn)):(q.map=new Qe(s.x,s.y),q.map.depthTexture=new Yi(s.x,s.y,Qn)),q.map.depthTexture.name=k.name+".shadowMap",q.map.depthTexture.format=ai,this.type===Yr?(q.map.depthTexture.compareFunction=Y?ml:pl,q.map.depthTexture.minFilter=Ue,q.map.depthTexture.magFilter=Ue):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Ze,q.map.depthTexture.magFilter=Ze);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==s.x||q.map.height!==s.y)&&q.map.setSize(s.x,s.y);let et=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();k.isPointLight!==!0&&q.updateMatrices(k,_);for(let st=0;st<et;st++){let Nt=q.getCamera(st);if(k.isPointLight){let Lt=q.camera,ge=q.matrix,$t=k.distance||Lt.far;$t!==Lt.far&&(Lt.far=$t,Lt.updateProjectionMatrix()),oa.setFromMatrixPosition(k.matrixWorld),Lt.position.copy(oa),ou.copy(Lt.position),ou.add(fx[st]),Lt.up.copy(dx[st]),Lt.lookAt(ou),Lt.updateMatrixWorld(),ge.makeTranslation(-oa.x,-oa.y,-oa.z),zf.multiplyMatrices(Lt.projectionMatrix,Lt.matrixWorldInverse),q._frustum.setFromProjectionMatrix(zf,Lt.coordinateSystem,Lt.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)i.setRenderTarget(q.map,st),i.clear();else{st===0&&(i.setRenderTarget(q.map),i.clear());let Lt=q.getViewport(st);a.set(r.x*Lt.x,r.y*Lt.y,r.x*Lt.z,r.y*Lt.w),G.viewport(a)}n=q.getFrustum(st),y(C,_,Nt,k,this.type)}q.isPointLightShadow!==!0&&this.type===or&&T(q,_),q.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(A,R,L)};function T(S,C){let _=t.update(M);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null?S.mapPass=new Qe(s.x,s.y,{format:ts,type:In}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),h.uniforms.shadow_pass.value=S.map.depthTexture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(C,null,_,h,M,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value.set(S.map.width,S.map.height),p.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(C,null,_,p,M,null)}function P(S,C,_,A){let R=null,L=_.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(L!==void 0)R=L;else if(R=_.isPointLight===!0?c:o,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let G=R.uuid,B=C.uuid,U=l[G];U===void 0&&(U={},l[G]=U);let X=U[B];X===void 0&&(X=R.clone(),U[B]=X,C.addEventListener("dispose",b)),R=X}if(R.visible=C.visible,R.wireframe=C.wireframe,A===or?R.side=C.shadowSide!==null?C.shadowSide:C.side:R.side=C.shadowSide!==null?C.shadowSide:u[C.side],R.alphaMap=C.alphaMap,R.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,R.map=C.map,R.clipShadows=C.clipShadows,R.clippingPlanes=C.clippingPlanes,R.clipIntersection=C.clipIntersection,R.displacementMap=C.displacementMap,R.displacementScale=C.displacementScale,R.displacementBias=C.displacementBias,R.wireframeLinewidth=C.wireframeLinewidth,R.linewidth=C.linewidth,_.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let G=i.properties.get(R);G.light=_}return R}function y(S,C,_,A,R){if(S.visible===!1)return;if(S.layers.test(C.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&R===or)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,S.matrixWorld);let B=t.update(S),U=S.material;if(Array.isArray(U)){let X=B.groups;for(let k=0,q=X.length;k<q;k++){let it=X[k],Y=U[it.materialIndex];if(Y&&Y.visible){let et=P(S,Y,A,R);S.onBeforeShadow(i,S,C,_,B,et,it),i.renderBufferDirect(_,null,B,et,S,it),S.onAfterShadow(i,S,C,_,B,et,it)}}}else if(U.visible){let X=P(S,U,A,R);S.onBeforeShadow(i,S,C,_,B,X,null),i.renderBufferDirect(_,null,B,X,S,null),S.onAfterShadow(i,S,C,_,B,X,null)}}let G=S.children;for(let B=0,U=G.length;B<U;B++)y(G[B],C,_,A,R)}function b(S){S.target.removeEventListener("dispose",b);for(let _ in l){let A=l[_],R=S.target.uuid;R in A&&(A[R].dispose(),delete A[R])}}}function mx(i,t){function e(){let I=!1,ft=new Ae,tt=null,gt=new Ae(0,0,0,0);return{setMask:function(Mt){tt!==Mt&&!I&&(i.colorMask(Mt,Mt,Mt,Mt),tt=Mt)},setLocked:function(Mt){I=Mt},setClear:function(Mt,rt,Dt,Pt,be){be===!0&&(Mt*=Pt,rt*=Pt,Dt*=Pt),ft.set(Mt,rt,Dt,Pt),gt.equals(ft)===!1&&(i.clearColor(Mt,rt,Dt,Pt),gt.copy(ft))},reset:function(){I=!1,tt=null,gt.set(-1,0,0,0)}}}function n(){let I=!1,ft=!1,tt=null,gt=null,Mt=null;return{setReversed:function(rt){if(ft!==rt){let Dt=t.get("EXT_clip_control");rt?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT),ft=rt;let Pt=Mt;Mt=null,this.setClear(Pt)}},getReversed:function(){return ft},setTest:function(rt){rt?nt(i.DEPTH_TEST):yt(i.DEPTH_TEST)},setMask:function(rt){tt!==rt&&!I&&(i.depthMask(rt),tt=rt)},setFunc:function(rt){if(ft&&(rt=mf[rt]),gt!==rt){switch(rt){case Za:i.depthFunc(i.NEVER);break;case Ja:i.depthFunc(i.ALWAYS);break;case ja:i.depthFunc(i.LESS);break;case er:i.depthFunc(i.LEQUAL);break;case Qa:i.depthFunc(i.EQUAL);break;case to:i.depthFunc(i.GEQUAL);break;case eo:i.depthFunc(i.GREATER);break;case no:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}gt=rt}},setLocked:function(rt){I=rt},setClear:function(rt){Mt!==rt&&(Mt=rt,ft&&(rt=1-rt),i.clearDepth(rt))},reset:function(){I=!1,tt=null,gt=null,Mt=null,ft=!1}}}function s(){let I=!1,ft=null,tt=null,gt=null,Mt=null,rt=null,Dt=null,Pt=null,be=null;return{setTest:function(fe){I||(fe?nt(i.STENCIL_TEST):yt(i.STENCIL_TEST))},setMask:function(fe){ft!==fe&&!I&&(i.stencilMask(fe),ft=fe)},setFunc:function(fe,An,re){(tt!==fe||gt!==An||Mt!==re)&&(i.stencilFunc(fe,An,re),tt=fe,gt=An,Mt=re)},setOp:function(fe,An,re){(rt!==fe||Dt!==An||Pt!==re)&&(i.stencilOp(fe,An,re),rt=fe,Dt=An,Pt=re)},setLocked:function(fe){I=fe},setClear:function(fe){be!==fe&&(i.clearStencil(fe),be=fe)},reset:function(){I=!1,ft=null,tt=null,gt=null,Mt=null,rt=null,Dt=null,Pt=null,be=null}}}let r=new e,a=new n,o=new s,c=new WeakMap,l=new WeakMap,f={},u={},h={},p=new WeakMap,x=[],M=null,m=!1,d=null,T=null,P=null,y=null,b=null,S=null,C=null,_=new pe(0,0,0),A=0,R=!1,L=null,G=null,B=null,U=null,X=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,it=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(Y)[1]),q=it>=1):Y.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),q=it>=2);let et=null,st={},Nt=i.getParameter(i.SCISSOR_BOX),Lt=i.getParameter(i.VIEWPORT),ge=new Ae().fromArray(Nt),$t=new Ae().fromArray(Lt);function ie(I,ft,tt,gt){let Mt=new Uint8Array(4),rt=i.createTexture();i.bindTexture(I,rt),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Dt=0;Dt<tt;Dt++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(ft,0,i.RGBA,1,1,gt,0,i.RGBA,i.UNSIGNED_BYTE,Mt):i.texImage2D(ft+Dt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Mt);return rt}let j={};j[i.TEXTURE_2D]=ie(i.TEXTURE_2D,i.TEXTURE_2D,1),j[i.TEXTURE_CUBE_MAP]=ie(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[i.TEXTURE_2D_ARRAY]=ie(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),j[i.TEXTURE_3D]=ie(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),nt(i.DEPTH_TEST),a.setFunc(er),ne(!1),Te(wc),nt(i.CULL_FACE),se(ci);function nt(I){f[I]!==!0&&(i.enable(I),f[I]=!0)}function yt(I){f[I]!==!1&&(i.disable(I),f[I]=!1)}function kt(I,ft){return h[I]!==ft?(i.bindFramebuffer(I,ft),h[I]=ft,I===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ft),I===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ft),!0):!1}function St(I,ft){let tt=x,gt=!1;if(I){tt=p.get(ft),tt===void 0&&(tt=[],p.set(ft,tt));let Mt=I.textures;if(tt.length!==Mt.length||tt[0]!==i.COLOR_ATTACHMENT0){for(let rt=0,Dt=Mt.length;rt<Dt;rt++)tt[rt]=i.COLOR_ATTACHMENT0+rt;tt.length=Mt.length,gt=!0}}else tt[0]!==i.BACK&&(tt[0]=i.BACK,gt=!0);gt&&i.drawBuffers(tt)}function Zt(I){return M!==I?(i.useProgram(I),M=I,!0):!1}let Ie={[ui]:i.FUNC_ADD,[Bh]:i.FUNC_SUBTRACT,[kh]:i.FUNC_REVERSE_SUBTRACT};Ie[zh]=i.MIN,Ie[Vh]=i.MAX;let Qt={[Eo]:i.ZERO,[ys]:i.ONE,[Gh]:i.SRC_COLOR,[Cc]:i.SRC_ALPHA,[Yh]:i.SRC_ALPHA_SATURATE,[qh]:i.DST_COLOR,[Wh]:i.DST_ALPHA,[Hh]:i.ONE_MINUS_SRC_COLOR,[Rc]:i.ONE_MINUS_SRC_ALPHA,[Co]:i.ONE_MINUS_DST_COLOR,[Xh]:i.ONE_MINUS_DST_ALPHA,[$h]:i.CONSTANT_COLOR,[Kh]:i.ONE_MINUS_CONSTANT_COLOR,[Zh]:i.CONSTANT_ALPHA,[Jh]:i.ONE_MINUS_CONSTANT_ALPHA};function se(I,ft,tt,gt,Mt,rt,Dt,Pt,be,fe){if(I===ci){m===!0&&(yt(i.BLEND),m=!1);return}if(m===!1&&(nt(i.BLEND),m=!0),I!==$r){if(I!==d||fe!==R){if((T!==ui||b!==ui)&&(i.blendEquation(i.FUNC_ADD),T=ui,b=ui),fe)switch(I){case lr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ac:i.blendFunc(i.ONE,i.ONE);break;case Tc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ec:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Gt("WebGLState: Invalid blending: ",I);break}else switch(I){case lr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ac:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Tc:Gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ec:Gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Gt("WebGLState: Invalid blending: ",I);break}P=null,y=null,S=null,C=null,_.set(0,0,0),A=0,d=I,R=fe}return}Mt=Mt||ft,rt=rt||tt,Dt=Dt||gt,(ft!==T||Mt!==b)&&(i.blendEquationSeparate(Ie[ft],Ie[Mt]),T=ft,b=Mt),(tt!==P||gt!==y||rt!==S||Dt!==C)&&(i.blendFuncSeparate(Qt[tt],Qt[gt],Qt[rt],Qt[Dt]),P=tt,y=gt,S=rt,C=Dt),(Pt.equals(_)===!1||be!==A)&&(i.blendColor(Pt.r,Pt.g,Pt.b,be),_.copy(Pt),A=be),d=I,R=!1}function te(I,ft){I.side===Hn?yt(i.CULL_FACE):nt(i.CULL_FACE);let tt=I.side===mn;ft&&(tt=!tt),ne(tt),I.blending===lr&&I.transparent===!1?se(ci):se(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let gt=I.stencilWrite;o.setTest(gt),gt&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Je(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?nt(i.SAMPLE_ALPHA_TO_COVERAGE):yt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ne(I){L!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),L=I)}function Te(I){I!==Dh?(nt(i.CULL_FACE),I!==G&&(I===wc?i.cullFace(i.BACK):I===Fh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):yt(i.CULL_FACE),G=I}function ze(I){I!==B&&(q&&i.lineWidth(I),B=I)}function Je(I,ft,tt){I?(nt(i.POLYGON_OFFSET_FILL),(U!==ft||X!==tt)&&(U=ft,X=tt,a.getReversed()&&(ft=-ft),i.polygonOffset(ft,tt))):yt(i.POLYGON_OFFSET_FILL)}function Ee(I){I?nt(i.SCISSOR_TEST):yt(i.SCISSOR_TEST)}function Se(I){I===void 0&&(I=i.TEXTURE0+k-1),et!==I&&(i.activeTexture(I),et=I)}function D(I,ft,tt){tt===void 0&&(et===null?tt=i.TEXTURE0+k-1:tt=et);let gt=st[tt];gt===void 0&&(gt={type:void 0,texture:void 0},st[tt]=gt),(gt.type!==I||gt.texture!==ft)&&(et!==tt&&(i.activeTexture(tt),et=tt),i.bindTexture(I,ft||j[I]),gt.type=I,gt.texture=ft)}function He(){let I=st[et];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function ve(){try{i.compressedTexImage2D(...arguments)}catch(I){Gt("WebGLState:",I)}}function w(){try{i.compressedTexImage3D(...arguments)}catch(I){Gt("WebGLState:",I)}}function g(){try{i.texSubImage2D(...arguments)}catch(I){Gt("WebGLState:",I)}}function F(){try{i.texSubImage3D(...arguments)}catch(I){Gt("WebGLState:",I)}}function H(){try{i.compressedTexSubImage2D(...arguments)}catch(I){Gt("WebGLState:",I)}}function $(){try{i.compressedTexSubImage3D(...arguments)}catch(I){Gt("WebGLState:",I)}}function ut(){try{i.texStorage2D(...arguments)}catch(I){Gt("WebGLState:",I)}}function pt(){try{i.texStorage3D(...arguments)}catch(I){Gt("WebGLState:",I)}}function J(){try{i.texImage2D(...arguments)}catch(I){Gt("WebGLState:",I)}}function Q(){try{i.texImage3D(...arguments)}catch(I){Gt("WebGLState:",I)}}function lt(I){return u[I]!==void 0?u[I]:i.getParameter(I)}function Et(I,ft){u[I]!==ft&&(i.pixelStorei(I,ft),u[I]=ft)}function mt(I){ge.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),ge.copy(I))}function ot(I){$t.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),$t.copy(I))}function Ct(I,ft){let tt=l.get(ft);tt===void 0&&(tt=new WeakMap,l.set(ft,tt));let gt=tt.get(I);gt===void 0&&(gt=i.getUniformBlockIndex(ft,I.name),tt.set(I,gt))}function Ot(I,ft){let gt=l.get(ft).get(I);c.get(ft)!==gt&&(i.uniformBlockBinding(ft,gt,I.__bindingPointIndex),c.set(ft,gt))}function Ht(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},u={},et=null,st={},h={},p=new WeakMap,x=[],M=null,m=!1,d=null,T=null,P=null,y=null,b=null,S=null,C=null,_=new pe(0,0,0),A=0,R=!1,L=null,G=null,B=null,U=null,X=null,ge.set(0,0,i.canvas.width,i.canvas.height),$t.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:nt,disable:yt,bindFramebuffer:kt,drawBuffers:St,useProgram:Zt,setBlending:se,setMaterial:te,setFlipSided:ne,setCullFace:Te,setLineWidth:ze,setPolygonOffset:Je,setScissorTest:Ee,activeTexture:Se,bindTexture:D,unbindTexture:He,compressedTexImage2D:ve,compressedTexImage3D:w,texImage2D:J,texImage3D:Q,pixelStorei:Et,getParameter:lt,updateUBOMapping:Ct,uniformBlockBinding:Ot,texStorage2D:ut,texStorage3D:pt,texSubImage2D:g,texSubImage3D:F,compressedTexSubImage2D:H,compressedTexSubImage3D:$,scissor:mt,viewport:ot,reset:Ht}}function gx(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new oe,f=new WeakMap,u=new Set,h,p=new WeakMap,x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(w,g){return x?new OffscreenCanvas(w,g):Ur("canvas")}function m(w,g,F){let H=1,$=ve(w);if(($.width>F||$.height>F)&&(H=F/Math.max($.width,$.height)),H<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let ut=Math.floor(H*$.width),pt=Math.floor(H*$.height);h===void 0&&(h=M(ut,pt));let J=g?M(ut,pt):h;return J.width=ut,J.height=pt,J.getContext("2d").drawImage(w,0,0,ut,pt),zt("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+ut+"x"+pt+")."),J}else return"data"in w&&zt("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),w;return w}function d(w){return w.generateMipmaps}function T(w){i.generateMipmap(w)}function P(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(w,g,F,H,$,ut=!1){if(w!==null){if(i[w]!==void 0)return i[w];zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let pt;H&&(pt=t.get("EXT_texture_norm16"),pt||zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=g;if(g===i.RED&&(F===i.FLOAT&&(J=i.R32F),F===i.HALF_FLOAT&&(J=i.R16F),F===i.UNSIGNED_BYTE&&(J=i.R8),F===i.UNSIGNED_SHORT&&pt&&(J=pt.R16_EXT),F===i.SHORT&&pt&&(J=pt.R16_SNORM_EXT)),g===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(J=i.R8UI),F===i.UNSIGNED_SHORT&&(J=i.R16UI),F===i.UNSIGNED_INT&&(J=i.R32UI),F===i.BYTE&&(J=i.R8I),F===i.SHORT&&(J=i.R16I),F===i.INT&&(J=i.R32I)),g===i.RG&&(F===i.FLOAT&&(J=i.RG32F),F===i.HALF_FLOAT&&(J=i.RG16F),F===i.UNSIGNED_BYTE&&(J=i.RG8),F===i.UNSIGNED_SHORT&&pt&&(J=pt.RG16_EXT),F===i.SHORT&&pt&&(J=pt.RG16_SNORM_EXT)),g===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(J=i.RG8UI),F===i.UNSIGNED_SHORT&&(J=i.RG16UI),F===i.UNSIGNED_INT&&(J=i.RG32UI),F===i.BYTE&&(J=i.RG8I),F===i.SHORT&&(J=i.RG16I),F===i.INT&&(J=i.RG32I)),g===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(J=i.RGB8UI),F===i.UNSIGNED_SHORT&&(J=i.RGB16UI),F===i.UNSIGNED_INT&&(J=i.RGB32UI),F===i.BYTE&&(J=i.RGB8I),F===i.SHORT&&(J=i.RGB16I),F===i.INT&&(J=i.RGB32I)),g===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),F===i.UNSIGNED_INT&&(J=i.RGBA32UI),F===i.BYTE&&(J=i.RGBA8I),F===i.SHORT&&(J=i.RGBA16I),F===i.INT&&(J=i.RGBA32I)),g===i.RGB&&(F===i.UNSIGNED_SHORT&&pt&&(J=pt.RGB16_EXT),F===i.SHORT&&pt&&(J=pt.RGB16_SNORM_EXT),F===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),F===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),g===i.RGBA){let Q=ut?Lr:ae.getTransfer($);F===i.FLOAT&&(J=i.RGBA32F),F===i.HALF_FLOAT&&(J=i.RGBA16F),F===i.UNSIGNED_BYTE&&(J=Q===ye?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT&&pt&&(J=pt.RGBA16_EXT),F===i.SHORT&&pt&&(J=pt.RGBA16_SNORM_EXT),F===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function b(w,g){let F;return w?g===null||g===Qn||g===ur?F=i.DEPTH24_STENCIL8:g===ti?F=i.DEPTH32F_STENCIL8:g===cr&&(F=i.DEPTH24_STENCIL8,zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):g===null||g===Qn||g===ur?F=i.DEPTH_COMPONENT24:g===ti?F=i.DEPTH_COMPONENT32F:g===cr&&(F=i.DEPTH_COMPONENT16),F}function S(w,g){return d(w)===!0||w.isFramebufferTexture&&w.minFilter!==Ze&&w.minFilter!==Ue?Math.log2(Math.max(g.width,g.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?g.mipmaps.length:1}function C(w){let g=w.target;g.removeEventListener("dispose",C),A(g),g.isVideoTexture&&f.delete(g),g.isHTMLTexture&&u.delete(g)}function _(w){let g=w.target;g.removeEventListener("dispose",_),L(g)}function A(w){let g=n.get(w);if(g.__webglInit===void 0)return;let F=w.source,H=p.get(F);if(H){let $=H[g.__cacheKey];$.usedTimes--,$.usedTimes===0&&R(w),Object.keys(H).length===0&&p.delete(F)}n.remove(w)}function R(w){let g=n.get(w);i.deleteTexture(g.__webglTexture);let F=w.source,H=p.get(F);delete H[g.__cacheKey],a.memory.textures--}function L(w){let g=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let H=0;H<6;H++){if(Array.isArray(g.__webglFramebuffer[H]))for(let $=0;$<g.__webglFramebuffer[H].length;$++)i.deleteFramebuffer(g.__webglFramebuffer[H][$]);else i.deleteFramebuffer(g.__webglFramebuffer[H]);g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer[H])}else{if(Array.isArray(g.__webglFramebuffer))for(let H=0;H<g.__webglFramebuffer.length;H++)i.deleteFramebuffer(g.__webglFramebuffer[H]);else i.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer),g.__webglMultisampledFramebuffer&&i.deleteFramebuffer(g.__webglMultisampledFramebuffer),g.__webglColorRenderbuffer)for(let H=0;H<g.__webglColorRenderbuffer.length;H++)g.__webglColorRenderbuffer[H]&&i.deleteRenderbuffer(g.__webglColorRenderbuffer[H]);g.__webglDepthRenderbuffer&&i.deleteRenderbuffer(g.__webglDepthRenderbuffer)}let F=w.textures;for(let H=0,$=F.length;H<$;H++){let ut=n.get(F[H]);ut.__webglTexture&&(i.deleteTexture(ut.__webglTexture),a.memory.textures--),n.remove(F[H])}n.remove(w)}let G=0;function B(){G=0}function U(){return G}function X(w){G=w}function k(){let w=G;return w>=s.maxTextures&&zt("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,w}function q(w){let g=[];return g.push(w.wrapS),g.push(w.wrapT),g.push(w.wrapR||0),g.push(w.magFilter),g.push(w.minFilter),g.push(w.anisotropy),g.push(w.internalFormat),g.push(w.format),g.push(w.type),g.push(w.generateMipmaps),g.push(w.premultiplyAlpha),g.push(w.flipY),g.push(w.unpackAlignment),g.push(w.colorSpace),g.join()}function it(w,g){let F=n.get(w);if(w.isVideoTexture&&D(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&F.__version!==w.version){let H=w.image;if(H===null)zt("WebGLRenderer: Texture marked for update but no image data found.");else if(H.complete===!1)zt("WebGLRenderer: Texture marked for update but image is incomplete");else{yt(F,w,g);return}}else w.isExternalTexture&&(F.__webglTexture=w.sourceTexture?w.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+g)}function Y(w,g){let F=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&F.__version!==w.version){yt(F,w,g);return}else w.isExternalTexture&&(F.__webglTexture=w.sourceTexture?w.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+g)}function et(w,g){let F=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&F.__version!==w.version){yt(F,w,g);return}e.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+g)}function st(w,g){let F=n.get(w);if(w.isCubeDepthTexture!==!0&&w.version>0&&F.__version!==w.version){kt(F,w,g);return}e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+g)}let Nt={[wi]:i.REPEAT,[zn]:i.CLAMP_TO_EDGE,[io]:i.MIRRORED_REPEAT},Lt={[Ze]:i.NEAREST,[tf]:i.NEAREST_MIPMAP_NEAREST,[Zr]:i.NEAREST_MIPMAP_LINEAR,[Ue]:i.LINEAR,[Io]:i.LINEAR_MIPMAP_NEAREST,[Wn]:i.LINEAR_MIPMAP_LINEAR},ge={[rf]:i.NEVER,[uf]:i.ALWAYS,[af]:i.LESS,[pl]:i.LEQUAL,[of]:i.EQUAL,[ml]:i.GEQUAL,[lf]:i.GREATER,[cf]:i.NOTEQUAL};function $t(w,g){if(g.type===ti&&t.has("OES_texture_float_linear")===!1&&(g.magFilter===Ue||g.magFilter===Io||g.magFilter===Zr||g.magFilter===Wn||g.minFilter===Ue||g.minFilter===Io||g.minFilter===Zr||g.minFilter===Wn)&&zt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,Nt[g.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,Nt[g.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,Nt[g.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,Lt[g.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,Lt[g.minFilter]),g.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,ge[g.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===Ze||g.minFilter!==Zr&&g.minFilter!==Wn||g.type===ti&&t.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||n.get(g).__currentAnisotropy){let F=t.get("EXT_texture_filter_anisotropic");i.texParameterf(w,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,s.getMaxAnisotropy())),n.get(g).__currentAnisotropy=g.anisotropy}}}function ie(w,g){let F=!1;w.__webglInit===void 0&&(w.__webglInit=!0,g.addEventListener("dispose",C));let H=g.source,$=p.get(H);$===void 0&&($={},p.set(H,$));let ut=q(g);if(ut!==w.__cacheKey){$[ut]===void 0&&($[ut]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,F=!0),$[ut].usedTimes++;let pt=$[w.__cacheKey];pt!==void 0&&($[w.__cacheKey].usedTimes--,pt.usedTimes===0&&R(g)),w.__cacheKey=ut,w.__webglTexture=$[ut].texture}return F}function j(w,g,F){return Math.floor(Math.floor(w/F)/g)}function nt(w,g,F,H){let ut=w.updateRanges;if(ut.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,g.width,g.height,F,H,g.data);else{ut.sort((Et,mt)=>Et.start-mt.start);let pt=0;for(let Et=1;Et<ut.length;Et++){let mt=ut[pt],ot=ut[Et],Ct=mt.start+mt.count,Ot=j(ot.start,g.width,4),Ht=j(mt.start,g.width,4);ot.start<=Ct+1&&Ot===Ht&&j(ot.start+ot.count-1,g.width,4)===Ot?mt.count=Math.max(mt.count,ot.start+ot.count-mt.start):(++pt,ut[pt]=ot)}ut.length=pt+1;let J=e.getParameter(i.UNPACK_ROW_LENGTH),Q=e.getParameter(i.UNPACK_SKIP_PIXELS),lt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,g.width);for(let Et=0,mt=ut.length;Et<mt;Et++){let ot=ut[Et],Ct=Math.floor(ot.start/4),Ot=Math.ceil(ot.count/4),Ht=Ct%g.width,I=Math.floor(Ct/g.width),ft=Ot,tt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Ht),e.pixelStorei(i.UNPACK_SKIP_ROWS,I),e.texSubImage2D(i.TEXTURE_2D,0,Ht,I,ft,tt,F,H,g.data)}w.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,J),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(i.UNPACK_SKIP_ROWS,lt)}}function yt(w,g,F){let H=i.TEXTURE_2D;(g.isDataArrayTexture||g.isCompressedArrayTexture)&&(H=i.TEXTURE_2D_ARRAY),g.isData3DTexture&&(H=i.TEXTURE_3D);let $=ie(w,g),ut=g.source;e.bindTexture(H,w.__webglTexture,i.TEXTURE0+F);let pt=n.get(ut);if(ut.version!==pt.__version||$===!0){if(e.activeTexture(i.TEXTURE0+F),(typeof ImageBitmap<"u"&&g.image instanceof ImageBitmap)===!1){let tt=ae.getPrimaries(ae.workingColorSpace),gt=g.colorSpace===Ai?null:ae.getPrimaries(g.colorSpace),Mt=g.colorSpace===Ai||tt===gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt)}e.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment);let Q=m(g.image,!1,s.maxTextureSize);Q=He(g,Q);let lt=r.convert(g.format,g.colorSpace),Et=r.convert(g.type),mt=y(g.internalFormat,lt,Et,g.normalized,g.colorSpace,g.isVideoTexture);$t(H,g);let ot,Ct=g.mipmaps,Ot=g.isVideoTexture!==!0,Ht=pt.__version===void 0||$===!0,I=ut.dataReady,ft=S(g,Q);if(g.isDepthTexture)mt=b(g.format===Qi,g.type),Ht&&(Ot?e.texStorage2D(i.TEXTURE_2D,1,mt,Q.width,Q.height):e.texImage2D(i.TEXTURE_2D,0,mt,Q.width,Q.height,0,lt,Et,null));else if(g.isDataTexture)if(Ct.length>0){Ot&&Ht&&e.texStorage2D(i.TEXTURE_2D,ft,mt,Ct[0].width,Ct[0].height);for(let tt=0,gt=Ct.length;tt<gt;tt++)ot=Ct[tt],Ot?I&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,ot.width,ot.height,lt,Et,ot.data):e.texImage2D(i.TEXTURE_2D,tt,mt,ot.width,ot.height,0,lt,Et,ot.data);g.generateMipmaps=!1}else Ot?(Ht&&e.texStorage2D(i.TEXTURE_2D,ft,mt,Q.width,Q.height),I&&nt(g,Q,lt,Et)):e.texImage2D(i.TEXTURE_2D,0,mt,Q.width,Q.height,0,lt,Et,Q.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){Ot&&Ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ft,mt,Ct[0].width,Ct[0].height,Q.depth);for(let tt=0,gt=Ct.length;tt<gt;tt++)if(ot=Ct[tt],g.format!==un)if(lt!==null)if(Ot){if(I)if(g.layerUpdates.size>0){let Mt=Zc(ot.width,ot.height,g.format,g.type);for(let rt of g.layerUpdates){let Dt=ot.data.subarray(rt*Mt/ot.data.BYTES_PER_ELEMENT,(rt+1)*Mt/ot.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,rt,ot.width,ot.height,1,lt,Dt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,0,ot.width,ot.height,Q.depth,lt,ot.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,tt,mt,ot.width,ot.height,Q.depth,0,ot.data,0,0);else zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ot?I&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,0,ot.width,ot.height,Q.depth,lt,Et,ot.data):e.texImage3D(i.TEXTURE_2D_ARRAY,tt,mt,ot.width,ot.height,Q.depth,0,lt,Et,ot.data);g.layerUpdates.size>0&&g.clearLayerUpdates()}else{Ot&&Ht&&e.texStorage2D(i.TEXTURE_2D,ft,mt,Ct[0].width,Ct[0].height);for(let tt=0,gt=Ct.length;tt<gt;tt++)ot=Ct[tt],g.format!==un?lt!==null?Ot?I&&e.compressedTexSubImage2D(i.TEXTURE_2D,tt,0,0,ot.width,ot.height,lt,ot.data):e.compressedTexImage2D(i.TEXTURE_2D,tt,mt,ot.width,ot.height,0,ot.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ot?I&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,ot.width,ot.height,lt,Et,ot.data):e.texImage2D(i.TEXTURE_2D,tt,mt,ot.width,ot.height,0,lt,Et,ot.data)}else if(g.isDataArrayTexture)if(Ot){if(Ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ft,mt,Q.width,Q.height,Q.depth),I)if(g.layerUpdates.size>0){let tt=Zc(Q.width,Q.height,g.format,g.type);for(let gt of g.layerUpdates){let Mt=Q.data.subarray(gt*tt/Q.data.BYTES_PER_ELEMENT,(gt+1)*tt/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,gt,Q.width,Q.height,1,lt,Et,Mt)}g.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,lt,Et,Q.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,mt,Q.width,Q.height,Q.depth,0,lt,Et,Q.data);else if(g.isData3DTexture)Ot?(Ht&&e.texStorage3D(i.TEXTURE_3D,ft,mt,Q.width,Q.height,Q.depth),I&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,lt,Et,Q.data)):e.texImage3D(i.TEXTURE_3D,0,mt,Q.width,Q.height,Q.depth,0,lt,Et,Q.data);else if(g.isFramebufferTexture){if(Ht)if(Ot)e.texStorage2D(i.TEXTURE_2D,ft,mt,Q.width,Q.height);else{let tt=Q.width,gt=Q.height;for(let Mt=0;Mt<ft;Mt++)e.texImage2D(i.TEXTURE_2D,Mt,mt,tt,gt,0,lt,Et,null),tt>>=1,gt>>=1}}else if(g.isHTMLTexture){if("texElementImage2D"in i){let tt=i.canvas;if(tt.hasAttribute("layoutsubtree")||tt.setAttribute("layoutsubtree","true"),Q.parentNode!==tt){tt.appendChild(Q),u.add(g),tt.onpaint=gt=>{let Mt=gt.changedElements;for(let rt of u)Mt.includes(rt.image)&&(rt.needsUpdate=!0)},tt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,Q);else{let Mt=i.RGBA,rt=i.RGBA,Dt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Mt,rt,Dt,Q)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ct.length>0){if(Ot&&Ht){let tt=ve(Ct[0]);e.texStorage2D(i.TEXTURE_2D,ft,mt,tt.width,tt.height)}for(let tt=0,gt=Ct.length;tt<gt;tt++)ot=Ct[tt],Ot?I&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,lt,Et,ot):e.texImage2D(i.TEXTURE_2D,tt,mt,lt,Et,ot);g.generateMipmaps=!1}else if(Ot){if(Ht){let tt=ve(Q);e.texStorage2D(i.TEXTURE_2D,ft,mt,tt.width,tt.height)}I&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,lt,Et,Q)}else e.texImage2D(i.TEXTURE_2D,0,mt,lt,Et,Q);d(g)&&T(H),pt.__version=ut.version,g.onUpdate&&g.onUpdate(g)}w.__version=g.version}function kt(w,g,F){if(g.image.length!==6)return;let H=ie(w,g),$=g.source;e.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+F);let ut=n.get($);if($.version!==ut.__version||H===!0){e.activeTexture(i.TEXTURE0+F);let pt=ae.getPrimaries(ae.workingColorSpace),J=g.colorSpace===Ai?null:ae.getPrimaries(g.colorSpace),Q=g.colorSpace===Ai||pt===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let lt=g.isCompressedTexture||g.image[0].isCompressedTexture,Et=g.image[0]&&g.image[0].isDataTexture,mt=[];for(let rt=0;rt<6;rt++)!lt&&!Et?mt[rt]=m(g.image[rt],!0,s.maxCubemapSize):mt[rt]=Et?g.image[rt].image:g.image[rt],mt[rt]=He(g,mt[rt]);let ot=mt[0],Ct=r.convert(g.format,g.colorSpace),Ot=r.convert(g.type),Ht=y(g.internalFormat,Ct,Ot,g.normalized,g.colorSpace),I=g.isVideoTexture!==!0,ft=ut.__version===void 0||H===!0,tt=$.dataReady,gt=S(g,ot);$t(i.TEXTURE_CUBE_MAP,g);let Mt;if(lt){I&&ft&&e.texStorage2D(i.TEXTURE_CUBE_MAP,gt,Ht,ot.width,ot.height);for(let rt=0;rt<6;rt++){Mt=mt[rt].mipmaps;for(let Dt=0;Dt<Mt.length;Dt++){let Pt=Mt[Dt];g.format!==un?Ct!==null?I?tt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Dt,0,0,Pt.width,Pt.height,Ct,Pt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Dt,Ht,Pt.width,Pt.height,0,Pt.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):I?tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Dt,0,0,Pt.width,Pt.height,Ct,Ot,Pt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Dt,Ht,Pt.width,Pt.height,0,Ct,Ot,Pt.data)}}}else{if(Mt=g.mipmaps,I&&ft){Mt.length>0&&gt++;let rt=ve(mt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,gt,Ht,rt.width,rt.height)}for(let rt=0;rt<6;rt++)if(Et){I?tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,mt[rt].width,mt[rt].height,Ct,Ot,mt[rt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,Ht,mt[rt].width,mt[rt].height,0,Ct,Ot,mt[rt].data);for(let Dt=0;Dt<Mt.length;Dt++){let be=Mt[Dt].image[rt].image;I?tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Dt+1,0,0,be.width,be.height,Ct,Ot,be.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Dt+1,Ht,be.width,be.height,0,Ct,Ot,be.data)}}else{I?tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,Ct,Ot,mt[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,Ht,Ct,Ot,mt[rt]);for(let Dt=0;Dt<Mt.length;Dt++){let Pt=Mt[Dt];I?tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Dt+1,0,0,Ct,Ot,Pt.image[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Dt+1,Ht,Ct,Ot,Pt.image[rt])}}}d(g)&&T(i.TEXTURE_CUBE_MAP),ut.__version=$.version,g.onUpdate&&g.onUpdate(g)}w.__version=g.version}function St(w,g,F,H,$,ut){let pt=r.convert(F.format,F.colorSpace),J=r.convert(F.type),Q=y(F.internalFormat,pt,J,F.normalized,F.colorSpace),lt=n.get(g),Et=n.get(F);if(Et.__renderTarget=g,!lt.__hasExternalTextures){let mt=Math.max(1,g.width>>ut),ot=Math.max(1,g.height>>ut);$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?e.texImage3D($,ut,Q,mt,ot,g.depth,0,pt,J,null):e.texImage2D($,ut,Q,mt,ot,0,pt,J,null)}e.bindFramebuffer(i.FRAMEBUFFER,w),Se(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,H,$,Et.__webglTexture,0,Ee(g)):($===i.TEXTURE_2D||$>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,H,$,Et.__webglTexture,ut),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Zt(w,g,F){if(i.bindRenderbuffer(i.RENDERBUFFER,w),g.depthBuffer){let H=g.depthTexture,$=H&&H.isDepthTexture?H.type:null,ut=b(g.stencilBuffer,$),pt=g.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Se(g)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ee(g),ut,g.width,g.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ee(g),ut,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,ut,g.width,g.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,w)}else{let H=g.textures;for(let $=0;$<H.length;$++){let ut=H[$],pt=r.convert(ut.format,ut.colorSpace),J=r.convert(ut.type),Q=y(ut.internalFormat,pt,J,ut.normalized,ut.colorSpace);Se(g)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ee(g),Q,g.width,g.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ee(g),Q,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,Q,g.width,g.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ie(w,g,F){let H=g.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,w),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let $=n.get(g.depthTexture);if($.__renderTarget=g,(!$.__webglTexture||g.depthTexture.image.width!==g.width||g.depthTexture.image.height!==g.height)&&(g.depthTexture.image.width=g.width,g.depthTexture.image.height=g.height,g.depthTexture.needsUpdate=!0),H){if($.__webglInit===void 0&&($.__webglInit=!0,g.depthTexture.addEventListener("dispose",C)),$.__webglTexture===void 0){$.__webglTexture=i.createTexture(),e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),$t(i.TEXTURE_CUBE_MAP,g.depthTexture);let lt=r.convert(g.depthTexture.format),Et=r.convert(g.depthTexture.type),mt;g.depthTexture.format===ai?mt=i.DEPTH_COMPONENT24:g.depthTexture.format===Qi&&(mt=i.DEPTH24_STENCIL8);for(let ot=0;ot<6;ot++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,mt,g.width,g.height,0,lt,Et,null)}}else it(g.depthTexture,0);let ut=$.__webglTexture,pt=Ee(g),J=H?i.TEXTURE_CUBE_MAP_POSITIVE_X+F:i.TEXTURE_2D,Q=g.depthTexture.format===Qi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(g.depthTexture.format===ai)Se(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,J,ut,0,pt):i.framebufferTexture2D(i.FRAMEBUFFER,Q,J,ut,0);else if(g.depthTexture.format===Qi)Se(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,J,ut,0,pt):i.framebufferTexture2D(i.FRAMEBUFFER,Q,J,ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Qt(w){let g=n.get(w),F=w.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==w.depthTexture){let H=w.depthTexture;if(g.__depthDisposeCallback&&g.__depthDisposeCallback(),H){let $=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,H.removeEventListener("dispose",$)};H.addEventListener("dispose",$),g.__depthDisposeCallback=$}g.__boundDepthTexture=H}if(w.depthTexture&&!g.__autoAllocateDepthBuffer)if(F)for(let H=0;H<6;H++)Ie(g.__webglFramebuffer[H],w,H);else{let H=w.texture.mipmaps;H&&H.length>0?Ie(g.__webglFramebuffer[0],w,0):Ie(g.__webglFramebuffer,w,0)}else if(F){g.__webglDepthbuffer=[];for(let H=0;H<6;H++)if(e.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[H]),g.__webglDepthbuffer[H]===void 0)g.__webglDepthbuffer[H]=i.createRenderbuffer(),Zt(g.__webglDepthbuffer[H],w,!1);else{let $=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=g.__webglDepthbuffer[H];i.bindRenderbuffer(i.RENDERBUFFER,ut),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,ut)}}else{let H=w.texture.mipmaps;if(H&&H.length>0?e.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer),g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=i.createRenderbuffer(),Zt(g.__webglDepthbuffer,w,!1);else{let $=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=g.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ut),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,ut)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function se(w,g,F){let H=n.get(w);g!==void 0&&St(H.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&Qt(w)}function te(w){let g=w.texture,F=n.get(w),H=n.get(g);w.addEventListener("dispose",_);let $=w.textures,ut=w.isWebGLCubeRenderTarget===!0,pt=$.length>1;if(pt||(H.__webglTexture===void 0&&(H.__webglTexture=i.createTexture()),H.__version=g.version,a.memory.textures++),ut){F.__webglFramebuffer=[];for(let J=0;J<6;J++)if(g.mipmaps&&g.mipmaps.length>0){F.__webglFramebuffer[J]=[];for(let Q=0;Q<g.mipmaps.length;Q++)F.__webglFramebuffer[J][Q]=i.createFramebuffer()}else F.__webglFramebuffer[J]=i.createFramebuffer()}else{if(g.mipmaps&&g.mipmaps.length>0){F.__webglFramebuffer=[];for(let J=0;J<g.mipmaps.length;J++)F.__webglFramebuffer[J]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(pt)for(let J=0,Q=$.length;J<Q;J++){let lt=n.get($[J]);lt.__webglTexture===void 0&&(lt.__webglTexture=i.createTexture(),a.memory.textures++)}if(w.samples>0&&Se(w)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let J=0;J<$.length;J++){let Q=$[J];F.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[J]);let lt=r.convert(Q.format,Q.colorSpace),Et=r.convert(Q.type),mt=y(Q.internalFormat,lt,Et,Q.normalized,Q.colorSpace,w.isXRRenderTarget===!0),ot=Ee(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,ot,mt,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,F.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),Zt(F.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ut){e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture),$t(i.TEXTURE_CUBE_MAP,g);for(let J=0;J<6;J++)if(g.mipmaps&&g.mipmaps.length>0)for(let Q=0;Q<g.mipmaps.length;Q++)St(F.__webglFramebuffer[J][Q],w,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Q);else St(F.__webglFramebuffer[J],w,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);d(g)&&T(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(pt){for(let J=0,Q=$.length;J<Q;J++){let lt=$[J],Et=n.get(lt),mt=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(mt=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(mt,Et.__webglTexture),$t(mt,lt),St(F.__webglFramebuffer,w,lt,i.COLOR_ATTACHMENT0+J,mt,0),d(lt)&&T(mt)}e.unbindTexture()}else{let J=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(J=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(J,H.__webglTexture),$t(J,g),g.mipmaps&&g.mipmaps.length>0)for(let Q=0;Q<g.mipmaps.length;Q++)St(F.__webglFramebuffer[Q],w,g,i.COLOR_ATTACHMENT0,J,Q);else St(F.__webglFramebuffer,w,g,i.COLOR_ATTACHMENT0,J,0);d(g)&&T(J),e.unbindTexture()}w.depthBuffer&&Qt(w)}function ne(w){let g=w.textures;for(let F=0,H=g.length;F<H;F++){let $=g[F];if(d($)){let ut=P(w),pt=n.get($).__webglTexture;e.bindTexture(ut,pt),T(ut),e.unbindTexture()}}}let Te=[],ze=[];function Je(w){if(w.samples>0){if(Se(w)===!1){let g=w.textures,F=w.width,H=w.height,$=i.COLOR_BUFFER_BIT,ut=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=n.get(w),J=g.length>1;if(J)for(let lt=0;lt<g.length;lt++)e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,pt.__webglMultisampledFramebuffer);let Q=w.texture.mipmaps;Q&&Q.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglFramebuffer);for(let lt=0;lt<g.length;lt++){if(w.resolveDepthBuffer&&(w.depthBuffer&&($|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&($|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,pt.__webglColorRenderbuffer[lt]);let Et=n.get(g[lt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Et,0)}i.blitFramebuffer(0,0,F,H,0,0,F,H,$,i.NEAREST),c===!0&&(Te.length=0,ze.length=0,Te.push(i.COLOR_ATTACHMENT0+lt),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&(Te.push(ut),ze.push(ut),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ze)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Te))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let lt=0;lt<g.length;lt++){e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,pt.__webglColorRenderbuffer[lt]);let Et=n.get(g[lt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,Et,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&c){let g=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[g])}}}function Ee(w){return Math.min(s.maxSamples,w.samples)}function Se(w){let g=n.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function D(w){let g=a.render.frame;f.get(w)!==g&&(f.set(w,g),w.update())}function He(w,g){let F=w.colorSpace,H=w.format,$=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||F!==ms&&F!==Ai&&(ae.getTransfer(F)===ye?(H!==un||$!==tn)&&zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Gt("WebGLTextures: Unsupported texture color space:",F)),g}function ve(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(l.width=w.naturalWidth||w.width,l.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(l.width=w.displayWidth,l.height=w.displayHeight):(l.width=w.width,l.height=w.height),l}this.allocateTextureUnit=k,this.resetTextureUnits=B,this.getTextureUnits=U,this.setTextureUnits=X,this.setTexture2D=it,this.setTexture2DArray=Y,this.setTexture3D=et,this.setTextureCube=st,this.rebindTextures=se,this.setupRenderTarget=te,this.updateRenderTargetMipmap=ne,this.updateMultisampleRenderTarget=Je,this.setupDepthRenderbuffer=Qt,this.setupFrameBufferTexture=St,this.useMultisampledRTT=Se,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function vx(i,t){function e(n,s=Ai){let r,a=ae.getTransfer(s);if(n===tn)return i.UNSIGNED_BYTE;if(n===No)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Uo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Vc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Gc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===kc)return i.BYTE;if(n===zc)return i.SHORT;if(n===cr)return i.UNSIGNED_SHORT;if(n===Lo)return i.INT;if(n===Qn)return i.UNSIGNED_INT;if(n===ti)return i.FLOAT;if(n===In)return i.HALF_FLOAT;if(n===Hc)return i.ALPHA;if(n===Wc)return i.RGB;if(n===un)return i.RGBA;if(n===ai)return i.DEPTH_COMPONENT;if(n===Qi)return i.DEPTH_STENCIL;if(n===Jr)return i.RED;if(n===Do)return i.RED_INTEGER;if(n===ts)return i.RG;if(n===Fo)return i.RG_INTEGER;if(n===Oo)return i.RGBA_INTEGER;if(n===jr||n===Qr||n===ta||n===ea)if(a===ye)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===jr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===jr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ta)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ea)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Bo||n===ko||n===zo||n===Vo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Bo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ko)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===zo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Vo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Go||n===Ho||n===Wo||n===Xo||n===qo||n===na||n===Yo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Go||n===Ho)return a===ye?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Wo)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Xo)return r.COMPRESSED_R11_EAC;if(n===qo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===na)return r.COMPRESSED_RG11_EAC;if(n===Yo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===$o||n===Ko||n===Zo||n===Jo||n===jo||n===Qo||n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===al||n===ol)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===$o)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ko)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Zo)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Jo)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===jo)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Qo)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===tl)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===el)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===nl)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===il)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===sl)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===rl)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===al)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ol)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ll||n===cl||n===ul)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ll)return a===ye?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===cl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ul)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===hl||n===fl||n===ia||n===dl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===hl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===fl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ia)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===dl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ur?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var xx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_x=`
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

}`,mu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Gr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Cn({vertexShader:xx,fragmentShader:_x,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new cn(new Hr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gu=class extends oi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,f=null,u=null,h=null,p=null,x=null,M=typeof XRWebGLBinding<"u",m=new mu,d={},T=e.getContextAttributes(),P=null,y=null,b=[],S=[],C=new oe,_=null,A=null,R=new je;R.viewport=new Ae;let L=new je;L.viewport=new Ae;let G=[R,L],B=new Ao,U=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let nt=b[j];return nt===void 0&&(nt=new sr,b[j]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(j){let nt=b[j];return nt===void 0&&(nt=new sr,b[j]=nt),nt.getGripSpace()},this.getHand=function(j){let nt=b[j];return nt===void 0&&(nt=new sr,b[j]=nt),nt.getHandSpace()};function k(j){let nt=S.indexOf(j.inputSource);if(nt===-1)return;let yt=b[nt];yt!==void 0&&(yt.update(j.inputSource,j.frame,l||a),yt.dispatchEvent({type:j.type,data:j.inputSource}))}function q(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",it);for(let j=0;j<b.length;j++){let nt=S[j];nt!==null&&(S[j]=null,b[j].disconnect(nt))}U=null,X=null,m.reset();for(let j in d)delete d[j];if(t.setRenderTarget(P),p=null,h=null,u=null,s=null,y=null,ie.stop(),n.isPresenting=!1,t.setPixelRatio(_),t.setSize(C.width,C.height,!1),A!==null){let j=A.camera;j.fov=A.fov,j.zoom=A.zoom,j.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return u===null&&M&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(P=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",q),s.addEventListener("inputsourceschange",it),T.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(C),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let yt=null,kt=null,St=null;T.depth&&(St=T.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,yt=T.stencil?Qi:ai,kt=T.stencil?ur:Qn);let Zt={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:r};u=this.getBinding(),h=u.createProjectionLayer(Zt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),y=new Qe(h.textureWidth,h.textureHeight,{format:un,type:tn,depthTexture:new Yi(h.textureWidth,h.textureHeight,kt,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:T.stencil,colorSpace:t.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let yt={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,yt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new Qe(p.framebufferWidth,p.framebufferHeight,{format:un,type:tn,colorSpace:t.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),ie.setContext(s),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function it(j){for(let nt=0;nt<j.removed.length;nt++){let yt=j.removed[nt],kt=S.indexOf(yt);kt>=0&&(S[kt]=null,b[kt].disconnect(yt))}for(let nt=0;nt<j.added.length;nt++){let yt=j.added[nt],kt=S.indexOf(yt);if(kt===-1){for(let Zt=0;Zt<b.length;Zt++)if(Zt>=S.length){S.push(yt),kt=Zt;break}else if(S[Zt]===null){S[Zt]=yt,kt=Zt;break}if(kt===-1)break}let St=b[kt];St&&St.connect(yt)}}let Y=new W,et=new W;function st(j,nt,yt){Y.setFromMatrixPosition(nt.matrixWorld),et.setFromMatrixPosition(yt.matrixWorld);let kt=Y.distanceTo(et),St=nt.projectionMatrix.elements,Zt=yt.projectionMatrix.elements,Ie=St[14]/(St[10]-1),Qt=St[14]/(St[10]+1),se=(St[9]+1)/St[5],te=(St[9]-1)/St[5],ne=(St[8]-1)/St[0],Te=(Zt[8]+1)/Zt[0],ze=Ie*ne,Je=Ie*Te,Ee=kt/(-ne+Te),Se=Ee*-ne;if(nt.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Se),j.translateZ(Ee),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),St[10]===-1)j.projectionMatrix.copy(nt.projectionMatrix),j.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{let D=Ie+Ee,He=Qt+Ee,ve=ze-Se,w=Je+(kt-Se),g=se*Qt/He*D,F=te*Qt/He*D;j.projectionMatrix.makePerspective(ve,w,g,F,D,He),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function Nt(j,nt){nt===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(nt.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let nt=j.near,yt=j.far;m.texture!==null&&(m.depthNear>0&&(nt=m.depthNear),m.depthFar>0&&(yt=m.depthFar)),B.near=L.near=R.near=nt,B.far=L.far=R.far=yt,(U!==B.near||X!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),U=B.near,X=B.far),B.layers.mask=j.layers.mask|6,R.layers.mask=B.layers.mask&-5,L.layers.mask=B.layers.mask&-3;let kt=j.parent,St=B.cameras;Nt(B,kt);for(let Zt=0;Zt<St.length;Zt++)Nt(St[Zt],kt);St.length===2?st(B,R,L):B.projectionMatrix.copy(R.projectionMatrix),A===null&&j.isPerspectiveCamera&&(A={camera:j,fov:j.fov,zoom:j.zoom}),Lt(j,B,kt)};function Lt(j,nt,yt){yt===null?j.matrix.copy(nt.matrixWorld):(j.matrix.copy(yt.matrixWorld),j.matrix.invert(),j.matrix.multiply(nt.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(nt.projectionMatrix),j.projectionMatrixInverse.copy(nt.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=ro*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(h===null&&p===null))return c},this.setFoveation=function(j){c=j,h!==null&&(h.fixedFoveation=j),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(B)},this.getCameraTexture=function(j){return d[j]};let ge=null;function $t(j,nt){if(f=nt.getViewerPose(l||a),x=nt,f!==null){let yt=f.views;p!==null&&(t.setRenderTargetFramebuffer(y,p.framebuffer),t.setRenderTarget(y));let kt=!1;yt.length!==B.cameras.length&&(B.cameras.length=0,kt=!0);for(let Qt=0;Qt<yt.length;Qt++){let se=yt[Qt],te=null;if(p!==null)te=p.getViewport(se);else{let Te=u.getViewSubImage(h,se);te=Te.viewport,Qt===0&&(t.setRenderTargetTextures(y,Te.colorTexture,Te.depthStencilTexture),t.setRenderTarget(y))}let ne=G[Qt];ne===void 0&&(ne=new je,ne.layers.enable(Qt),ne.viewport=new Ae,G[Qt]=ne),ne.matrix.fromArray(se.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(se.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(te.x,te.y,te.width,te.height),Qt===0&&(B.matrix.copy(ne.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),kt===!0&&B.cameras.push(ne)}let St=s.enabledFeatures;if(St&&St.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){u=n.getBinding();let Qt=u.getDepthInformation(yt[0]);Qt&&Qt.isValid&&Qt.texture&&m.init(Qt,s.renderState)}if(St&&St.includes("camera-access")&&M){t.state.unbindTexture(),u=n.getBinding();for(let Qt=0;Qt<yt.length;Qt++){let se=yt[Qt].camera;if(se){let te=d[se];te||(te=new Gr,d[se]=te);let ne=u.getCameraImage(se);te.sourceTexture=ne}}}}for(let yt=0;yt<b.length;yt++){let kt=S[yt],St=b[yt];kt!==null&&St!==void 0&&St.update(kt,nt,l||a)}ge&&ge(j,nt),nt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:nt}),x=null}let ie=new Vf;ie.setAnimationLoop($t),this.setAnimationLoop=function(j){ge=j},this.dispose=function(){}}},yx=new he,Yf=new Kt;Yf.set(-1,0,0,0,1,0,0,0,1);function Mx(i,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,Yc(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,T,P,y){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(m,d):d.isMeshLambertMaterial?(r(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),f(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(m,d),h(m,d),d.isMeshPhysicalMaterial&&p(m,d,y)):d.isMeshMatcapMaterial?(r(m,d),x(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),M(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?c(m,d,T,P):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===mn&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===mn&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let T=t.get(d),P=T.envMap,y=T.envMapRotation;P&&(m.envMap.value=P,m.envMapRotation.value.setFromMatrix4(yx.makeRotationFromEuler(y)).transpose(),P.isCubeTexture&&P.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Yf),m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,T,P){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*T,m.scale.value=P*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function f(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function h(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,T){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===mn&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.retroreflectivity>0&&(m.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,d){d.matcap&&(m.matcap.value=d.matcap)}function M(m,d){let T=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Sx(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,b){let S=b.program;n.uniformBlockBinding(y,S)}function l(y,b){let S=s[y.id];S===void 0&&(m(y),S=f(y),s[y.id]=S,y.addEventListener("dispose",T));let C=b.program;n.updateUBOMapping(y,C);let _=t.render.frame;r[y.id]!==_&&(h(y),r[y.id]=_)}function f(y){let b=u();y.__bindingPointIndex=b;let S=i.createBuffer(),C=y.__size,_=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,C,_),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,S),S}function u(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return Gt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(y){let b=s[y.id],S=y.uniforms,C=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let _=0,A=S.length;_<A;_++){let R=S[_];if(Array.isArray(R))for(let L=0,G=R.length;L<G;L++)p(R[L],_,L,C);else p(R,_,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(y,b,S,C){if(M(y,b,S,C)===!0){let _=y.__offset,A=y.value;if(Array.isArray(A)){let R=0;for(let L=0;L<A.length;L++){let G=A[L],B=d(G);x(G,y.__data,R),typeof G!="number"&&typeof G!="boolean"&&!G.isMatrix3&&!ArrayBuffer.isView(G)&&(R+=B.storage/Float32Array.BYTES_PER_ELEMENT)}}else x(A,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,_,y.__data)}}function x(y,b,S){typeof y=="number"||typeof y=="boolean"?b[0]=y:y.isMatrix3?(b[0]=y.elements[0],b[1]=y.elements[1],b[2]=y.elements[2],b[3]=0,b[4]=y.elements[3],b[5]=y.elements[4],b[6]=y.elements[5],b[7]=0,b[8]=y.elements[6],b[9]=y.elements[7],b[10]=y.elements[8],b[11]=0):ArrayBuffer.isView(y)?b.set(new y.constructor(y.buffer,y.byteOffset,b.length)):y.toArray(b,S)}function M(y,b,S,C){let _=y.value,A=b+"_"+S;if(C[A]===void 0)return typeof _=="number"||typeof _=="boolean"?C[A]=_:ArrayBuffer.isView(_)?C[A]=_.slice():C[A]=_.clone(),!0;{let R=C[A];if(typeof _=="number"||typeof _=="boolean"){if(R!==_)return C[A]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(R.equals(_)===!1)return R.copy(_),!0}}return!1}function m(y){let b=y.uniforms,S=0,C=16;for(let A=0,R=b.length;A<R;A++){let L=Array.isArray(b[A])?b[A]:[b[A]];for(let G=0,B=L.length;G<B;G++){let U=L[G],X=Array.isArray(U.value)?U.value:[U.value];for(let k=0,q=X.length;k<q;k++){let it=X[k],Y=d(it),et=S%C,st=et%Y.boundary,Nt=et+st;S+=st,Nt!==0&&C-Nt<Y.storage&&(S+=C-Nt),U.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=S,S+=Y.storage}}}let _=S%C;return _>0&&(S+=C-_),y.__size=S,y.__cache={},this}function d(y){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=48,b.storage=48):y.isMatrix4?(b.boundary=64,b.storage=64):y.isTexture?zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(b.boundary=16,b.storage=y.byteLength):zt("WebGLRenderer: Unsupported uniform value type.",y),b}function T(y){let b=y.target;b.removeEventListener("dispose",T);let S=a.indexOf(b.__bindingPointIndex);a.splice(S,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function P(){for(let y in s)i.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:c,update:l,dispose:P}}var bx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),hi=null;function wx(){return hi===null&&(hi=new co(bx,16,16,ts,In),hi.name="DFG_LUT",hi.minFilter=Ue,hi.magFilter=Ue,hi.wrapS=zn,hi.wrapT=zn,hi.generateMipmaps=!1,hi.needsUpdate=!0),hi}var yl=class{constructor(t={}){let{canvas:e=ff(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1,outputBufferType:p=tn}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let M=p,m=new Set([Oo,Fo,Do]),d=new Set([tn,Qn,cr,ur,No,Uo]),T=new Uint32Array(4),P=new Int32Array(4),y=new W,b=null,S=null,C=[],_=[],A=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Pn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,L=!1,G=null,B=null,U=null,X=null;this._outputColorSpace=pn;let k=0,q=0,it=null,Y=-1,et=null,st=new Ae,Nt=new Ae,Lt=null,ge=new pe(0),$t=0,ie=e.width,j=e.height,nt=1,yt=null,kt=null,St=new Ae(0,0,ie,j),Zt=new Ae(0,0,ie,j),Ie=!1,Qt=new zr,se=!1,te=!1,ne=new he,Te=new W,ze=new Ae,Je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ee=!1;function Se(){return it===null?nt:1}let D=n;function He(v,E){return e.getContext(v,E)}let ve,w,g,F,H,$,ut,pt,J,Q,lt,Et,mt,ot,Ct,Ot,Ht,I,ft,tt,gt,Mt,rt;try{let v={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"186"}`),e.addEventListener("webglcontextlost",be,!1),e.addEventListener("webglcontextrestored",fe,!1),e.addEventListener("webglcontextcreationerror",An,!1),D===null){let E="webgl2";if(D=He(E,v),D===null)throw He(E)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Dt()}catch(v){throw e.removeEventListener("webglcontextlost",be,!1),e.removeEventListener("webglcontextrestored",fe,!1),e.removeEventListener("webglcontextcreationerror",An,!1),Gt("WebGLRenderer: "+v.message),v}function Dt(){ve=new I0(D),ve.init(),gt=new vx(D,ve),w=new M0(D,ve,t,gt),g=new mx(D,ve),w.reversedDepthBuffer&&h&&g.buffers.depth.setReversed(!0),B=D.createFramebuffer(),U=D.createFramebuffer(),X=D.createFramebuffer(),F=new U0(D),H=new ex,$=new gx(D,ve,g,H,w,gt,F),ut=new P0(R),pt=new Fp(D),Mt=new _0(D,pt),J=new L0(D,pt,F,Mt),Q=new F0(D,J,pt,Mt,F),I=new D0(D,w,$),Ct=new S0(H),lt=new tx(R,ut,ve,w,Mt,Ct),Et=new Mx(R,H),mt=new ix,ot=new cx(ve),Ht=new x0(R,ut,g,Q,x,c),Ot=new px(R,Q,w),rt=new Sx(D,F,w,g),ft=new y0(D,ve,F),tt=new N0(D,ve,F),F.programs=lt.programs,R.capabilities=w,R.extensions=ve,R.properties=H,R.renderLists=mt,R.shadowMap=Ot,R.state=g,R.info=F}M!==tn&&(A=new B0(M,e.width,e.height,o,s,r));let Pt=new gu(R,D);this.xr=Pt,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let v=ve.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=ve.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return nt},this.setPixelRatio=function(v){v!==void 0&&(nt=v,this.setSize(ie,j,!1))},this.getSize=function(v){return v.set(ie,j)},this.setSize=function(v,E,V=!0){if(Pt.isPresenting){zt("WebGLRenderer: Can't change size while VR device is presenting.");return}ie=v,j=E,e.width=Math.floor(v*nt),e.height=Math.floor(E*nt),V===!0&&(e.style.width=v+"px",e.style.height=E+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,v,E)},this.getDrawingBufferSize=function(v){return v.set(ie*nt,j*nt).floor()},this.setDrawingBufferSize=function(v,E,V){ie=v,j=E,nt=V,e.width=Math.floor(v*V),e.height=Math.floor(E*V),this.setViewport(0,0,v,E)},this.setEffects=function(v){if(M===tn){Gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let E=0;E<v.length;E++)if(v[E].isOutputPass===!0){zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(st)},this.getViewport=function(v){return v.copy(St)},this.setViewport=function(v,E,V,O){v.isVector4?St.set(v.x,v.y,v.z,v.w):St.set(v,E,V,O),g.viewport(st.copy(St).multiplyScalar(nt).round())},this.getScissor=function(v){return v.copy(Zt)},this.setScissor=function(v,E,V,O){v.isVector4?Zt.set(v.x,v.y,v.z,v.w):Zt.set(v,E,V,O),g.scissor(Nt.copy(Zt).multiplyScalar(nt).round())},this.getScissorTest=function(){return Ie},this.setScissorTest=function(v){g.setScissorTest(Ie=v)},this.setOpaqueSort=function(v){yt=v},this.setTransparentSort=function(v){kt=v},this.getClearColor=function(v){return v.copy(Ht.getClearColor())},this.setClearColor=function(){Ht.setClearColor(...arguments)},this.getClearAlpha=function(){return Ht.getClearAlpha()},this.setClearAlpha=function(){Ht.setClearAlpha(...arguments)},this.clear=function(v=!0,E=!0,V=!0){let O=0;if(v){let N=!1;if(it!==null){let at=it.texture.format;N=m.has(at)}if(N){let at=it.texture.type,ht=d.has(at),ct=Ht.getClearColor(),At=Ht.getClearAlpha(),Ut=ct.r,Vt=ct.g,jt=ct.b;ht?(T[0]=Ut,T[1]=Vt,T[2]=jt,T[3]=At,D.clearBufferuiv(D.COLOR,0,T)):(P[0]=Ut,P[1]=Vt,P[2]=jt,P[3]=At,D.clearBufferiv(D.COLOR,0,P))}else O|=D.COLOR_BUFFER_BIT}E&&(O|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(O|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O!==0&&D.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),G=v},this.dispose=function(){e.removeEventListener("webglcontextlost",be,!1),e.removeEventListener("webglcontextrestored",fe,!1),e.removeEventListener("webglcontextcreationerror",An,!1),Ht.dispose(),mt.dispose(),ot.dispose(),H.dispose(),ut.dispose(),Q.dispose(),Mt.dispose(),rt.dispose(),lt.dispose(),Pt.dispose(),Pt.removeEventListener("sessionstart",Ca),Pt.removeEventListener("sessionend",Bs),sn.stop()};function be(v){v.preventDefault(),qc("WebGLRenderer: Context Lost."),L=!0}function fe(){qc("WebGLRenderer: Context Restored."),L=!1;let v=F.autoReset,E=Ot.enabled,V=Ot.autoUpdate,O=Ot.needsUpdate,N=Ot.type;Dt(),F.autoReset=v,Ot.enabled=E,Ot.autoUpdate=V,Ot.needsUpdate=O,Ot.type=N}function An(v){Gt("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function re(v){let E=v.target;E.removeEventListener("dispose",re),wr(E)}function wr(v){Ta(v),H.remove(v)}function Ta(v){let E=H.get(v).programs;E!==void 0&&(E.forEach(function(V){lt.releaseProgram(V)}),v.isShaderMaterial&&lt.releaseShaderCache(v))}this.renderBufferDirect=function(v,E,V,O,N,at){E===null&&(E=Je);let ht=N.isMesh&&N.matrixWorld.determinantAffine()<0,ct=qt(v,E,V,O,N);g.setMaterial(O,ht);let At=V.index,Ut=1;if(O.wireframe===!0){if(At=J.getWireframeAttribute(V),At===void 0)return;Ut=2}let Vt=V.drawRange,jt=V.attributes.position,It=Vt.start*Ut,ue=(Vt.start+Vt.count)*Ut;at!==null&&(It=Math.max(It,at.start*Ut),ue=Math.min(ue,(at.start+at.count)*Ut)),At!==null?(It=Math.max(It,0),ue=Math.min(ue,At.count)):jt!=null&&(It=Math.max(It,0),ue=Math.min(ue,jt.count));let We=ue-It;if(We<0||We===1/0)return;Mt.setup(N,O,ct,V,At);let Le,Ce=ft;if(At!==null&&(Le=pt.get(At),Ce=tt,Ce.setIndex(Le)),N.isMesh)O.wireframe===!0?(g.setLineWidth(O.wireframeLinewidth*Se()),Ce.setMode(D.LINES)):Ce.setMode(D.TRIANGLES);else if(N.isLine){let rn=O.linewidth;rn===void 0&&(rn=1),g.setLineWidth(rn*Se()),N.isLineSegments?Ce.setMode(D.LINES):N.isLineLoop?Ce.setMode(D.LINE_LOOP):Ce.setMode(D.LINE_STRIP)}else N.isPoints?Ce.setMode(D.POINTS):N.isSprite&&Ce.setMode(D.TRIANGLES);if(N.isBatchedMesh)if(ve.get("WEBGL_multi_draw"))Ce.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let rn=N._multiDrawStarts,Rt=N._multiDrawCounts,dn=N._multiDrawCount,de=At?pt.get(At).bytesPerElement:1,Bn=H.get(O).currentProgram.getUniforms();for(let si=0;si<dn;si++)Bn.setValue(D,"_gl_DrawID",si),Ce.render(rn[si]/de,Rt[si])}else if(N.isInstancedMesh)Ce.renderInstances(It,We,N.count);else if(V.isInstancedBufferGeometry){let rn=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Rt=Math.min(V.instanceCount,rn);Ce.renderInstances(It,We,Rt)}else Ce.render(It,We)};function ls(v,E,V,O){G!==null&&v.isNodeMaterial&&G.setObject(O,v),se===!0&&Ct.setState(v,V,!1),v.transparent===!0&&v.side===Hn&&v.forceSinglePass===!1?(v.side=mn,v.needsUpdate=!0,xt(v,E,O),v.side=Ji,v.needsUpdate=!0,xt(v,E,O),v.side=Hn):xt(v,E,O)}this.compile=function(v,E,V=null){V===null&&(V=v),G!==null&&G.renderStart(v,E,V),S=ot.get(V),S.init(E),_.push(S),V.traverseVisible(function(N){N.isLight&&N.layers.test(E.layers)&&(S.pushLight(N),N.castShadow&&S.pushShadow(N))}),v!==V&&v.traverseVisible(function(N){N.isLight&&N.layers.test(E.layers)&&(S.pushLight(N),N.castShadow&&S.pushShadow(N))}),S.setupLights(),G!==null&&G.updateLights(S.state.lightsArray),te=this.localClippingEnabled,se=Ct.init(this.clippingPlanes,te),se===!0&&Ct.setGlobalState(this.clippingPlanes,E),G!==null&&Ot.render(S.state.shadowsArray,V,E);let O=new Set;return v.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let at=N.material;if(at)if(Array.isArray(at))for(let ht=0;ht<at.length;ht++){let ct=at[ht];ls(ct,V,E,N),O.add(ct)}else ls(at,V,E,N),O.add(at)}),S=_.pop(),G!==null&&G.renderEnd(),O},this.compileAsync=function(v,E,V=null){let O=this.compile(v,E,V);return new Promise(N=>{function at(){if(O.forEach(function(ht){let At=H.get(ht).currentProgram;(At===void 0||At.isReady())&&O.delete(ht)}),O.size===0){N(v);return}setTimeout(at,10)}ve.get("KHR_parallel_shader_compile")!==null?at():setTimeout(at,10)})};let Ar=null;function Ea(v){Ar&&Ar(v)}function Ca(){sn.stop()}function Bs(){sn.start()}let sn=new Vf;sn.setAnimationLoop(Ea),typeof self<"u"&&sn.setContext(self),this.setAnimationLoop=function(v){Ar=v,Pt.setAnimationLoop(v),v===null?sn.stop():sn.start()},Pt.addEventListener("sessionstart",Ca),Pt.addEventListener("sessionend",Bs),this.render=function(v,E){if(E!==void 0&&E.isCamera!==!0){Gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;G!==null&&G.renderStart(v,E);let V=Pt.enabled===!0&&Pt.isPresenting===!0,O=A!==null&&(it===null||V)&&A.begin(R,it);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),E.parent===null&&E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),Pt.enabled===!0&&Pt.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(Pt.cameraAutoUpdate===!0&&Pt.updateCamera(E),E=Pt.getCamera()),v.isScene===!0&&v.onBeforeRender(R,v,E,it),S=ot.get(v,_.length),S.init(E),S.state.textureUnits=$.getTextureUnits(),_.push(S),ne.multiplyMatrices(E.projectionMatrix,E.matrixWorldInverse),Qt.setFromProjectionMatrix(ne,jn,E.reversedDepth),te=this.localClippingEnabled,se=Ct.init(this.clippingPlanes,te),b=mt.get(v,C.length),b.init(),C.push(b),Pt.enabled===!0&&Pt.isPresenting===!0){let ht=R.xr.getDepthSensingMesh();ht!==null&&Ui(ht,E,-1/0,R.sortObjects)}Ui(v,E,0,R.sortObjects),b.finish(),G!==null&&G.updateLights(S.state.lightsArray),R.sortObjects===!0&&b.sort(yt,kt),Ee=Pt.enabled===!1||Pt.isPresenting===!1||Pt.hasDepthSensing()===!1,Ee&&Ht.addToRenderList(b,v),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),se===!0&&Ct.beginShadows();let N=S.state.shadowsArray;if(Ot.render(N,v,E),se===!0&&Ct.endShadows(),(O&&A.hasRenderPass())===!1){let ht=b.opaque,ct=b.transmissive;if(S.setupLights(),E.isArrayCamera){let At=E.cameras;if(ct.length>0)for(let Ut=0,Vt=At.length;Ut<Vt;Ut++){let jt=At[Ut];Z(ht,ct,v,jt)}Ee&&Ht.render(v);for(let Ut=0,Vt=At.length;Ut<Vt;Ut++){let jt=At[Ut];z(b,v,jt,jt.viewport)}}else ct.length>0&&Z(ht,ct,v,E),Ee&&Ht.render(v),z(b,v,E)}it!==null&&q===0&&($.updateMultisampleRenderTarget(it),$.updateRenderTargetMipmap(it)),O&&A.end(R),v.isScene===!0&&v.onAfterRender(R,v,E),Mt.resetDefaultState(),Y=-1,et=null,_.pop(),_.length>0?(S=_[_.length-1],$.setTextureUnits(S.state.textureUnits),se===!0&&Ct.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,C.pop(),C.length>0?b=C[C.length-1]:b=null,G!==null&&G.renderEnd()};function Ui(v,E,V,O){if(v.visible===!1)return;if(v.layers.test(E.layers)){if(v.isGroup)V=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(E);else if(v.isLightProbeGrid)S.pushLightProbeGrid(v);else if(v.isLight)S.pushLight(v),v.castShadow&&S.pushShadow(v);else if(v.isSprite){if(!v.frustumCulled||v.intersectsFrustum(Qt)){O&&ze.setFromMatrixPosition(v.matrixWorld).applyMatrix4(ne);let ht=Q.update(v),ct=v.material;ct.visible&&b.push(v,ht,ct,V,ze.z,null,E)}}else if((v.isMesh||v.isLine||v.isPoints)&&(!v.frustumCulled||v.intersectsFrustum(Qt))){let ht=Q.update(v),ct=v.material;if(O&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),ze.copy(v.boundingSphere.center)):(ht.boundingSphere===null&&ht.computeBoundingSphere(),ze.copy(ht.boundingSphere.center)),ze.applyMatrix4(v.matrixWorld).applyMatrix4(ne)),Array.isArray(ct)){let At=ht.groups;for(let Ut=0,Vt=At.length;Ut<Vt;Ut++){let jt=At[Ut],It=ct[jt.materialIndex];It&&It.visible&&b.push(v,ht,It,V,ze.z,jt,E)}}else ct.visible&&b.push(v,ht,ct,V,ze.z,null,E)}}let at=v.children;for(let ht=0,ct=at.length;ht<ct;ht++)Ui(at[ht],E,V,O)}function z(v,E,V,O){let{opaque:N,transmissive:at,transparent:ht}=v;S.setupLightsView(V),se===!0&&Ct.setGlobalState(R.clippingPlanes,V),O&&g.viewport(st.copy(O)),N.length>0&&K(N,E,V),at.length>0&&K(at,E,V),ht.length>0&&K(ht,E,V),g.buffers.depth.setTest(!0),g.buffers.depth.setMask(!0),g.buffers.color.setMask(!0),g.setPolygonOffset(!1)}function Z(v,E,V,O){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[O.id]===void 0){let It=ve.has("EXT_color_buffer_half_float")||ve.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[O.id]=new Qe(1,1,{generateMipmaps:!0,type:It?In:tn,minFilter:Wn,samples:Math.max(4,w.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ae.workingColorSpace})}let at=S.state.transmissionRenderTarget[O.id],ht=O.viewport||st;at.setSize(ht.z*R.transmissionResolutionScale,ht.w*R.transmissionResolutionScale);let ct=R.getRenderTarget(),At=R.getActiveCubeFace(),Ut=R.getActiveMipmapLevel();R.setRenderTarget(at),R.getClearColor(ge),$t=R.getClearAlpha(),$t<1&&R.setClearColor(16777215,.5),R.clear(),Ee&&Ht.render(V);let Vt=R.toneMapping;R.toneMapping=Pn;let jt=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),S.setupLightsView(O),se===!0&&Ct.setGlobalState(R.clippingPlanes,O),K(v,V,O),$.updateMultisampleRenderTarget(at),$.updateRenderTargetMipmap(at),ve.has("WEBGL_multisampled_render_to_texture")===!1){let It=!1;for(let ue=0,We=E.length;ue<We;ue++){let Le=E[ue],{object:Ce,geometry:rn,material:Rt,group:dn}=Le;if(Rt.side===Hn&&Ce.layers.test(O.layers)){let de=Rt.side;Rt.side=mn,Rt.needsUpdate=!0,vt(Ce,V,O,rn,Rt,dn),Rt.side=de,Rt.needsUpdate=!0,It=!0}}It===!0&&($.updateMultisampleRenderTarget(at),$.updateRenderTargetMipmap(at))}R.setRenderTarget(ct,At,Ut),R.setClearColor(ge,$t),jt!==void 0&&(O.viewport=jt),R.toneMapping=Vt}function K(v,E,V){let O=E.isScene===!0?E.overrideMaterial:null;for(let N=0,at=v.length;N<at;N++){let ht=v[N],{object:ct,geometry:At,group:Ut}=ht,Vt=ht.material;Vt.allowOverride===!0&&O!==null&&(Vt=O),ct.layers.test(V.layers)&&vt(ct,E,V,At,Vt,Ut)}}function vt(v,E,V,O,N,at){G!==null&&N.isNodeMaterial&&G.setObject(v,N),v.onBeforeRender(R,E,V,O,N,at),v.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),N.onBeforeRender(R,E,V,O,v,at),N.transparent===!0&&N.side===Hn&&N.forceSinglePass===!1?(N.side=mn,N.needsUpdate=!0,R.renderBufferDirect(V,E,O,N,v,at),N.side=Ji,N.needsUpdate=!0,R.renderBufferDirect(V,E,O,N,v,at),N.side=Hn):R.renderBufferDirect(V,E,O,N,v,at),v.onAfterRender(R,E,V,O,N,at)}function xt(v,E,V){E.isScene!==!0&&(E=Je);let O=H.get(v),N=S.state.lights,at=S.state.shadowsArray,ht=N.state.version,ct=lt.getParameters(v,N.state,at,E,V,S.state.lightProbeGridArray),At=lt.getProgramCacheKey(ct),Ut=O.programs;O.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?E.environment:null,O.fog=E.fog;let Vt=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;O.envMap=ut.get(v.envMap||O.environment,Vt),O.envMapRotation=O.environment!==null&&v.envMap===null?E.environmentRotation:v.envMapRotation,Ut===void 0&&(v.addEventListener("dispose",re),Ut=new Map,O.programs=Ut);let jt=Ut.get(At);if(jt!==void 0){if(O.currentProgram===jt&&O.lightsStateVersion===ht)return bt(v,ct),jt}else ct.uniforms=lt.getUniforms(v),G!==null&&v.isNodeMaterial&&G.build(v,V,ct),v.onBeforeCompile(ct,R),jt=lt.acquireProgram(ct,At),Ut.set(At,jt),O.uniforms=ct.uniforms;let It=O.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(It.clippingPlanes=Ct.uniform),bt(v,ct),O.needsLights=Bt(v),O.lightsStateVersion=ht,O.needsLights&&(It.ambientLightColor.value=N.state.ambient,It.lightProbe.value=N.state.probe,It.sunLights.value=N.state.sun,It.sunLightShadows.value=N.state.sunShadow,It.directionalLights.value=N.state.directional,It.directionalLightShadows.value=N.state.directionalShadow,It.spotLights.value=N.state.spot,It.spotLightShadows.value=N.state.spotShadow,It.rectAreaLights.value=N.state.rectArea,It.ltc_1.value=N.state.rectAreaLTC1,It.ltc_2.value=N.state.rectAreaLTC2,It.pointLights.value=N.state.point,It.pointLightShadows.value=N.state.pointShadow,It.hemisphereLights.value=N.state.hemi,It.sunShadowMatrix.value=N.state.sunShadowMatrix,It.sunShadowCascade.value=N.state.sunShadowCascade,It.directionalShadowMatrix.value=N.state.directionalShadowMatrix,It.spotLightMatrix.value=N.state.spotLightMatrix,It.spotLightMap.value=N.state.spotLightMap,It.pointShadowMatrix.value=N.state.pointShadowMatrix),O.lightProbeGrid=S.state.lightProbeGridArray.length>0,O.currentProgram=jt,O.uniformsList=null,jt}function Wt(v){if(v.uniformsList===null){let E=v.currentProgram.getUniforms();v.uniformsList=dr.seqWithValue(E.seq,v.uniforms)}return v.uniformsList}function bt(v,E){let V=H.get(v);V.outputColorSpace=E.outputColorSpace,V.batching=E.batching,V.batchingColor=E.batchingColor,V.instancing=E.instancing,V.instancingColor=E.instancingColor,V.instancingMorph=E.instancingMorph,V.skinning=E.skinning,V.morphTargets=E.morphTargets,V.morphNormals=E.morphNormals,V.morphColors=E.morphColors,V.morphTargetsCount=E.morphTargetsCount,V.numClippingPlanes=E.numClippingPlanes,V.numIntersection=E.numClipIntersection,V.vertexAlphas=E.vertexAlphas,V.vertexTangents=E.vertexTangents,V.toneMapping=E.toneMapping}function wt(v,E){if(v.length===0)return null;if(v.length===1)return v[0].texture!==null?v[0]:null;y.setFromMatrixPosition(E.matrixWorld);for(let V=0,O=v.length;V<O;V++){let N=v[V];if(N.texture!==null&&N.boundingBox.containsPoint(y))return N}return null}function qt(v,E,V,O,N){E.isScene!==!0&&(E=Je),$.resetTextureUnits();let at=E.fog,ht=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?E.environment:null,ct=it===null?R.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:ae.workingColorSpace,At=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap,Ut=ut.get(O.envMap||ht,At),Vt=O.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,jt=!!V.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),It=!!V.morphAttributes.position,ue=!!V.morphAttributes.normal,We=!!V.morphAttributes.color,Le=Pn;O.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(Le=R.toneMapping);let Ce=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,rn=Ce!==void 0?Ce.length:0,Rt=H.get(O),dn=S.state.lights;if(se===!0&&(te===!0||v!==et)){let Re=v===et&&O.id===Y;Ct.setState(O,v,Re)}let de=!1;O.version===Rt.__version?(Rt.needsLights&&Rt.lightsStateVersion!==dn.state.version||Rt.outputColorSpace!==ct||N.isBatchedMesh&&Rt.batching===!1||!N.isBatchedMesh&&Rt.batching===!0||N.isBatchedMesh&&Rt.batchingColor===!0&&N._colorsTexture===null||N.isBatchedMesh&&Rt.batchingColor===!1&&N._colorsTexture!==null||N.isInstancedMesh&&Rt.instancing===!1||!N.isInstancedMesh&&Rt.instancing===!0||N.isSkinnedMesh&&Rt.skinning===!1||!N.isSkinnedMesh&&Rt.skinning===!0||N.isInstancedMesh&&Rt.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Rt.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Rt.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Rt.instancingMorph===!1&&N.morphTexture!==null||Rt.envMap!==Ut||O.fog===!0&&Rt.fog!==at||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==Ct.numPlanes||Rt.numIntersection!==Ct.numIntersection)||Rt.vertexAlphas!==Vt||Rt.vertexTangents!==jt||Rt.morphTargets!==It||Rt.morphNormals!==ue||Rt.morphColors!==We||Rt.toneMapping!==Le||Rt.morphTargetsCount!==rn||!!Rt.lightProbeGrid!=S.state.lightProbeGridArray.length>0)&&(de=!0):(de=!0,Rt.__version=O.version);let Bn=Rt.currentProgram;de===!0&&(Bn=xt(O,E,N),G&&O.isNodeMaterial&&G.onUpdateProgram(O,Bn,Rt));let si=!1,Di=!1,ks=!1,we=Bn.getUniforms(),Ve=Rt.uniforms;if(g.useProgram(Bn.program)&&(si=!0,Di=!0,ks=!0),O.id!==Y&&(Y=O.id,Di=!0),Rt.needsLights){let Re=wt(S.state.lightProbeGridArray,N);Rt.lightProbeGrid!==Re&&(Rt.lightProbeGrid=Re,Di=!0)}if(si||et!==v){g.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),we.setValue(D,"projectionMatrix",v.projectionMatrix),we.setValue(D,"viewMatrix",v.matrixWorldInverse);let Oi=we.map.cameraPosition;Oi!==void 0&&Oi.setValue(D,Te.setFromMatrixPosition(v.matrixWorld)),w.logarithmicDepthBuffer&&we.setValue(D,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&we.setValue(D,"isOrthographic",v.isOrthographicCamera===!0),et!==v&&(et=v,Di=!0,ks=!0)}if(Rt.needsLights&&(dn.state.sunShadowMap.length>0&&we.setValue(D,"sunShadowMap",dn.state.sunShadowMap,$),dn.state.directionalShadowMap.length>0&&we.setValue(D,"directionalShadowMap",dn.state.directionalShadowMap,$),dn.state.spotShadowMap.length>0&&we.setValue(D,"spotShadowMap",dn.state.spotShadowMap,$),dn.state.pointShadowMap.length>0&&we.setValue(D,"pointShadowMap",dn.state.pointShadowMap,$)),N.isSkinnedMesh){we.setOptional(D,N,"bindMatrix"),we.setOptional(D,N,"bindMatrixInverse");let Re=N.skeleton;Re&&(Re.boneTexture===null&&Re.computeBoneTexture(),we.setValue(D,"boneTexture",Re.boneTexture,$))}N.isBatchedMesh&&(we.setOptional(D,N,"batchingTexture"),we.setValue(D,"batchingTexture",N._matricesTexture,$),we.setOptional(D,N,"batchingIdTexture"),we.setValue(D,"batchingIdTexture",N._indirectTexture,$),we.setOptional(D,N,"batchingColorTexture"),N._colorsTexture!==null&&we.setValue(D,"batchingColorTexture",N._colorsTexture,$));let Fi=V.morphAttributes;if((Fi.position!==void 0||Fi.normal!==void 0||Fi.color!==void 0)&&I.update(N,V,Bn),(Di||Rt.receiveShadow!==N.receiveShadow)&&(Rt.receiveShadow=N.receiveShadow,we.setValue(D,"receiveShadow",N.receiveShadow)),(O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial)&&O.envMap===null&&E.environment!==null&&(Ve.envMapIntensity.value=E.environmentIntensity),Ve.dfgLUT!==void 0&&(Ve.dfgLUT.value=wx()),Di){if(we.setValue(D,"toneMappingExposure",R.toneMappingExposure),Rt.needsLights&&Jt(Ve,ks),at&&O.fog===!0&&Et.refreshFogUniforms(Ve,at),Et.refreshMaterialUniforms(Ve,O,nt,j,S.state.transmissionRenderTarget[v.id]),Rt.needsLights&&Rt.lightProbeGrid){let Re=Rt.lightProbeGrid;Ve.probesSH.value=Re.texture,Ve.probesMin.value.copy(Re.boundingBox.min),Ve.probesMax.value.copy(Re.boundingBox.max),Ve.probesResolution.value.copy(Re.resolution)}dr.upload(D,Wt(Rt),Ve,$)}if(O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(dr.upload(D,Wt(Rt),Ve,$),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&we.setValue(D,"center",N.center),we.setValue(D,"modelViewMatrix",N.modelViewMatrix),we.setValue(D,"normalMatrix",N.normalMatrix),we.setValue(D,"modelMatrix",N.matrixWorld),O.uniformsGroups!==void 0){let Re=O.uniformsGroups;for(let Oi=0,zs=Re.length;Oi<zs;Oi++){let mh=Re[Oi];rt.update(mh,Bn),rt.bind(mh,Bn)}}return Bn}function Jt(v,E){v.ambientLightColor.needsUpdate=E,v.lightProbe.needsUpdate=E,v.sunLights.needsUpdate=E,v.sunLightShadows.needsUpdate=E,v.directionalLights.needsUpdate=E,v.directionalLightShadows.needsUpdate=E,v.pointLights.needsUpdate=E,v.pointLightShadows.needsUpdate=E,v.spotLights.needsUpdate=E,v.spotLightShadows.needsUpdate=E,v.rectAreaLights.needsUpdate=E,v.hemisphereLights.needsUpdate=E}function Bt(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return it},this.setRenderTargetTextures=function(v,E,V){let O=H.get(v);O.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,O.__autoAllocateDepthBuffer===!1&&(O.__useRenderToTexture=!1),H.get(v.texture).__webglTexture=E,H.get(v.depthTexture).__webglTexture=O.__autoAllocateDepthBuffer?void 0:V,O.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,E){let V=H.get(v);V.__webglFramebuffer=E,V.__useDefaultFramebuffer=E===void 0},this.setRenderTarget=function(v,E=0,V=0){it=v,k=E,q=V;let O=null,N=!1,at=!1;if(v){let ct=H.get(v);if(ct.__useDefaultFramebuffer!==void 0){g.bindFramebuffer(D.FRAMEBUFFER,ct.__webglFramebuffer),st.copy(v.viewport),Nt.copy(v.scissor),Lt=v.scissorTest,g.viewport(st),g.scissor(Nt),g.setScissorTest(Lt),Y=-1;return}else if(ct.__webglFramebuffer===void 0)$.setupRenderTarget(v);else if(ct.__hasExternalTextures)$.rebindTextures(v,H.get(v.texture).__webglTexture,H.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let Vt=v.depthTexture;if(ct.__boundDepthTexture!==Vt){if(Vt!==null&&H.has(Vt)&&(v.width!==Vt.image.width||v.height!==Vt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$.setupDepthRenderbuffer(v)}}let At=v.texture;(At.isData3DTexture||At.isDataArrayTexture||At.isCompressedArrayTexture)&&(at=!0);let Ut=H.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Ut[E])?O=Ut[E][V]:O=Ut[E],N=!0):v.samples>0&&$.useMultisampledRTT(v)===!1?O=H.get(v).__webglMultisampledFramebuffer:Array.isArray(Ut)?O=Ut[V]:O=Ut,st.copy(v.viewport),Nt.copy(v.scissor),Lt=v.scissorTest}else st.copy(St).multiplyScalar(nt).floor(),Nt.copy(Zt).multiplyScalar(nt).floor(),Lt=Ie;if(V!==0&&(O=B),g.bindFramebuffer(D.FRAMEBUFFER,O)&&g.drawBuffers(v,O),g.viewport(st),g.scissor(Nt),g.setScissorTest(Lt),N){let ct=H.get(v.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+E,ct.__webglTexture,V)}else if(at){let ct=E;for(let At=0;At<v.textures.length;At++){let Ut=H.get(v.textures[At]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+At,Ut.__webglTexture,V,ct)}}else if(v!==null&&V!==0){let ct=H.get(v.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ct.__webglTexture,V)}Y=-1};function Tt(v){let E=H.get(v);return(E.__readFormat!==v.format||E.__readType!==v.type)&&(E.__readFormat=v.format,E.__readType=v.type,E.__formatReadable=w.textureFormatReadable(v.format),E.__typeReadable=w.textureTypeReadable(v.type)),E}this.readRenderTargetPixels=function(v,E,V,O,N,at,ht,ct=0){if(!(v&&v.isWebGLRenderTarget)){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=H.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&ht!==void 0&&(At=At[ht]),At){g.bindFramebuffer(D.FRAMEBUFFER,At);try{let Ut=v.textures[ct],Vt=Ut.format,jt=Ut.type;v.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+ct);let It=Tt(Ut);if(It.__formatReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(It.__typeReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}E>=0&&E<=v.width-O&&V>=0&&V<=v.height-N&&D.readPixels(E,V,O,N,gt.convert(Vt),gt.convert(jt),at)}finally{let Ut=it!==null?H.get(it).__webglFramebuffer:null;g.bindFramebuffer(D.FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(v,E,V,O,N,at,ht,ct=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=H.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&ht!==void 0&&(At=At[ht]),At)if(E>=0&&E<=v.width-O&&V>=0&&V<=v.height-N){g.bindFramebuffer(D.FRAMEBUFFER,At);let Ut=v.textures[ct],Vt=Ut.format,jt=Ut.type;v.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+ct);let It=Tt(Ut);if(It.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(It.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ue=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,ue),D.bufferData(D.PIXEL_PACK_BUFFER,at.byteLength,D.STREAM_READ),D.readPixels(E,V,O,N,gt.convert(Vt),gt.convert(jt),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null);let We=it!==null?H.get(it).__webglFramebuffer:null;g.bindFramebuffer(D.FRAMEBUFFER,We);let Le=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await pf(D,Le,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,ue),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,at),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(ue),D.deleteSync(Le),at}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,E=null,V=0){let O=Math.pow(2,-V),N=Math.floor(v.image.width*O),at=Math.floor(v.image.height*O),ht=E!==null?E.x:0,ct=E!==null?E.y:0;$.setTexture2D(v,0),D.copyTexSubImage2D(D.TEXTURE_2D,V,0,0,ht,ct,N,at),g.unbindTexture()},this.copyTextureToTexture=function(v,E,V=null,O=null,N=0,at=0){let ht,ct,At,Ut,Vt,jt,It,ue,We,Le=v.isCompressedTexture?v.mipmaps[at]:v.image;if(V!==null)ht=V.max.x-V.min.x,ct=V.max.y-V.min.y,At=V.isBox3?V.max.z-V.min.z:1,Ut=V.min.x,Vt=V.min.y,jt=V.isBox3?V.min.z:0;else{let Ve=Math.pow(2,-N);ht=Math.floor(Le.width*Ve),ct=Math.floor(Le.height*Ve),v.isDataArrayTexture?At=Le.depth:v.isData3DTexture?At=Math.floor(Le.depth*Ve):At=1,Ut=0,Vt=0,jt=0}O!==null?(It=O.x,ue=O.y,We=O.z):(It=0,ue=0,We=0);let Ce=gt.convert(E.format),rn=gt.convert(E.type),Rt;E.isData3DTexture?($.setTexture3D(E,0),Rt=D.TEXTURE_3D):E.isDataArrayTexture||E.isCompressedArrayTexture?($.setTexture2DArray(E,0),Rt=D.TEXTURE_2D_ARRAY):($.setTexture2D(E,0),Rt=D.TEXTURE_2D),g.activeTexture(D.TEXTURE0),g.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,E.flipY),g.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),g.pixelStorei(D.UNPACK_ALIGNMENT,E.unpackAlignment);let dn=g.getParameter(D.UNPACK_ROW_LENGTH),de=g.getParameter(D.UNPACK_IMAGE_HEIGHT),Bn=g.getParameter(D.UNPACK_SKIP_PIXELS),si=g.getParameter(D.UNPACK_SKIP_ROWS),Di=g.getParameter(D.UNPACK_SKIP_IMAGES);g.pixelStorei(D.UNPACK_ROW_LENGTH,Le.width),g.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Le.height),g.pixelStorei(D.UNPACK_SKIP_PIXELS,Ut),g.pixelStorei(D.UNPACK_SKIP_ROWS,Vt),g.pixelStorei(D.UNPACK_SKIP_IMAGES,jt);let ks=v.isDataArrayTexture||v.isData3DTexture,we=E.isDataArrayTexture||E.isData3DTexture;if(v.isDepthTexture){let Ve=H.get(v),Fi=H.get(E),Re=H.get(Ve.__renderTarget),Oi=H.get(Fi.__renderTarget);g.bindFramebuffer(D.READ_FRAMEBUFFER,Re.__webglFramebuffer),g.bindFramebuffer(D.DRAW_FRAMEBUFFER,Oi.__webglFramebuffer);for(let zs=0;zs<At;zs++)ks&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,H.get(v).__webglTexture,N,jt+zs),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,H.get(E).__webglTexture,at,We+zs)),D.blitFramebuffer(Ut,Vt,ht,ct,It,ue,ht,ct,D.DEPTH_BUFFER_BIT,D.NEAREST);g.bindFramebuffer(D.READ_FRAMEBUFFER,null),g.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(N!==0||v.isRenderTargetTexture||H.has(v)){let Ve=H.get(v),Fi=H.get(E);g.bindFramebuffer(D.READ_FRAMEBUFFER,U),g.bindFramebuffer(D.DRAW_FRAMEBUFFER,X);for(let Re=0;Re<At;Re++)ks?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ve.__webglTexture,N,jt+Re):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ve.__webglTexture,N),we?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Fi.__webglTexture,at,We+Re):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Fi.__webglTexture,at),N!==0?D.blitFramebuffer(Ut,Vt,ht,ct,It,ue,ht,ct,D.COLOR_BUFFER_BIT,D.NEAREST):we?D.copyTexSubImage3D(Rt,at,It,ue,We+Re,Ut,Vt,ht,ct):D.copyTexSubImage2D(Rt,at,It,ue,Ut,Vt,ht,ct);g.bindFramebuffer(D.READ_FRAMEBUFFER,null),g.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else we?v.isDataTexture||v.isData3DTexture?D.texSubImage3D(Rt,at,It,ue,We,ht,ct,At,Ce,rn,Le.data):E.isCompressedArrayTexture?D.compressedTexSubImage3D(Rt,at,It,ue,We,ht,ct,At,Ce,Le.data):D.texSubImage3D(Rt,at,It,ue,We,ht,ct,At,Ce,rn,Le):v.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,at,It,ue,ht,ct,Ce,rn,Le.data):v.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,at,It,ue,Le.width,Le.height,Ce,Le.data):D.texSubImage2D(D.TEXTURE_2D,at,It,ue,ht,ct,Ce,rn,Le);g.pixelStorei(D.UNPACK_ROW_LENGTH,dn),g.pixelStorei(D.UNPACK_IMAGE_HEIGHT,de),g.pixelStorei(D.UNPACK_SKIP_PIXELS,Bn),g.pixelStorei(D.UNPACK_SKIP_ROWS,si),g.pixelStorei(D.UNPACK_SKIP_IMAGES,Di),at===0&&E.generateMipmaps&&D.generateMipmap(Rt),g.unbindTexture()},this.initRenderTarget=function(v){H.get(v).__webglFramebuffer===void 0&&$.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?$.setTextureCube(v,0):v.isData3DTexture?$.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?$.setTexture2DArray(v,0):$.setTexture2D(v,0),g.unbindTexture()},this.resetState=function(){k=0,q=0,it=null,g.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}};var Xn=Uint8Array,mr=Uint16Array,Ax=Int32Array,$f=new Xn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Kf=new Xn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Tx=new Xn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Zf=function(i,t){for(var e=new mr(31),n=0;n<31;++n)e[n]=t+=1<<i[n-1];for(var s=new Ax(e[30]),n=1;n<30;++n)for(var r=e[n];r<e[n+1];++r)s[r]=r-e[n]<<5|n;return{b:e,r:s}},Jf=Zf($f,2),jf=Jf.b,Ex=Jf.r;jf[28]=258,Ex[258]=28;var Qf=Zf(Kf,0),Cx=Qf.b,wS=Qf.r,_u=new mr(32768);for(_e=0;_e<32768;++_e)Ti=(_e&43690)>>1|(_e&21845)<<1,Ti=(Ti&52428)>>2|(Ti&13107)<<2,Ti=(Ti&61680)>>4|(Ti&3855)<<4,_u[_e]=((Ti&65280)>>8|(Ti&255)<<8)>>1;var Ti,_e,ca=(function(i,t,e){for(var n=i.length,s=0,r=new mr(t);s<n;++s)i[s]&&++r[i[s]-1];var a=new mr(t);for(s=1;s<t;++s)a[s]=a[s-1]+r[s-1]<<1;var o;if(e){o=new mr(1<<t);var c=15-t;for(s=0;s<n;++s)if(i[s])for(var l=s<<4|i[s],f=t-i[s],u=a[i[s]-1]++<<f,h=u|(1<<f)-1;u<=h;++u)o[_u[u]>>c]=l}else for(o=new mr(n),s=0;s<n;++s)i[s]&&(o[s]=_u[a[i[s]-1]++]>>15-i[s]);return o}),ua=new Xn(288);for(_e=0;_e<144;++_e)ua[_e]=8;var _e;for(_e=144;_e<256;++_e)ua[_e]=9;var _e;for(_e=256;_e<280;++_e)ua[_e]=7;var _e;for(_e=280;_e<288;++_e)ua[_e]=8;var _e,td=new Xn(32);for(_e=0;_e<32;++_e)td[_e]=5;var _e;var Rx=ca(ua,9,1);var Px=ca(td,5,1),vu=function(i){for(var t=i[0],e=1;e<i.length;++e)i[e]>t&&(t=i[e]);return t},ei=function(i,t,e){var n=t/8|0;return(i[n]|i[n+1]<<8)>>(t&7)&e},xu=function(i,t){var e=t/8|0;return(i[e]|i[e+1]<<8|i[e+2]<<16)>>(t&7)},Ix=function(i){return(i+7)/8|0},Lx=function(i,t,e){return(t==null||t<0)&&(t=0),(e==null||e>i.length)&&(e=i.length),new Xn(i.subarray(t,e))};var Nx=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Ei=function(i,t,e){var n=new Error(t||Nx[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,Ei),!e)throw n;return n},Ux=function(i,t,e,n){var s=i.length,r=n?n.length:0;if(!s||t.f&&!t.l)return e||new Xn(0);var a=!e,o=a||t.i!=2,c=t.i;a&&(e=new Xn(s*3));var l=function(St){var Zt=e.length;if(St>Zt){var Ie=new Xn(Math.max(Zt*2,St));Ie.set(e),e=Ie}},f=t.f||0,u=t.p||0,h=t.b||0,p=t.l,x=t.d,M=t.m,m=t.n,d=s*8;do{if(!p){f=ei(i,u,1);var T=ei(i,u+1,3);if(u+=3,T)if(T==1)p=Rx,x=Px,M=9,m=5;else if(T==2){var S=ei(i,u,31)+257,C=ei(i,u+10,15)+4,_=S+ei(i,u+5,31)+1;u+=14;for(var A=new Xn(_),R=new Xn(19),L=0;L<C;++L)R[Tx[L]]=ei(i,u+L*3,7);u+=C*3;for(var G=vu(R),B=(1<<G)-1,U=ca(R,G,1),L=0;L<_;){var X=U[ei(i,u,B)];u+=X&15;var P=X>>4;if(P<16)A[L++]=P;else{var k=0,q=0;for(P==16?(q=3+ei(i,u,3),u+=2,k=A[L-1]):P==17?(q=3+ei(i,u,7),u+=3):P==18&&(q=11+ei(i,u,127),u+=7);q--;)A[L++]=k}}var it=A.subarray(0,S),Y=A.subarray(S);M=vu(it),m=vu(Y),p=ca(it,M,1),x=ca(Y,m,1)}else Ei(1);else{var P=Ix(u)+4,y=i[P-4]|i[P-3]<<8,b=P+y;if(b>s){c&&Ei(0);break}o&&l(h+y),e.set(i.subarray(P,b),h),t.b=h+=y,t.p=u=b*8,t.f=f;continue}if(u>d){c&&Ei(0);break}}o&&l(h+131072);for(var et=(1<<M)-1,st=(1<<m)-1,Nt=u;;Nt=u){var k=p[xu(i,u)&et],Lt=k>>4;if(u+=k&15,u>d){c&&Ei(0);break}if(k||Ei(2),Lt<256)e[h++]=Lt;else if(Lt==256){Nt=u,p=null;break}else{var ge=Lt-254;if(Lt>264){var L=Lt-257,$t=$f[L];ge=ei(i,u,(1<<$t)-1)+jf[L],u+=$t}var ie=x[xu(i,u)&st],j=ie>>4;ie||Ei(3),u+=ie&15;var Y=Cx[j];if(j>3){var $t=Kf[j];Y+=xu(i,u)&(1<<$t)-1,u+=$t}if(u>d){c&&Ei(0);break}o&&l(h+131072);var nt=h+ge;if(h<Y){var yt=r-Y,kt=Math.min(Y,nt);for(yt+h<0&&Ei(3);h<kt;++h)e[h]=n[yt+h]}for(;h<nt;++h)e[h]=e[h-Y]}}t.l=p,t.p=Nt,t.b=h,t.f=f,p&&(f=1,t.m=M,t.d=x,t.n=m)}while(!f);return h!=e.length&&a?Lx(e,0,h):e.subarray(0,h)};var Dx=new Xn(0);function yu(i,t){return Ux(i,{i:2},t&&t.out,t&&t.dictionary)}var Fx=typeof TextDecoder<"u"&&new TextDecoder,Ox=0;try{Fx.decode(Dx,{stream:!0}),Ox=1}catch{}var Ou={};Qd(Ou,{FAELLES:()=>bl,bark:()=>Mu,bjerg:()=>Pu,blad:()=>bu,dof:()=>Hx,efterVs:()=>Fu,glorie:()=>Eu,gnist:()=>Nu,gnistOver:()=>Uu,graes:()=>wu,gran:()=>Iu,himmelkuppel:()=>Cu,klippe:()=>Su,krystal:()=>Tu,kugle:()=>Au,landkort:()=>Ru,ned:()=>Wx,op:()=>Xx,rute:()=>Du,sloer:()=>zx,slut:()=>qx,taa:()=>Gx,taage:()=>kx,taageUd:()=>Vx,vand:()=>Lu});var bl=`
precision highp float; precision highp int; precision highp sampler2D; precision highp sampler3D;
uniform float uTid, uFront, uKlip, uVand; uniform vec3 uMaane, uMaaneF, uSol, uKam, uLo, uDim; uniform vec4 uStyrke; uniform vec3 uG[4]; uniform vec4 uValgt, uFri; uniform vec3 uValgtF; uniform float uFriS, uFriA; uniform sampler3D uStoej;
float sat(float x){return clamp(x,0.,1.);} vec3 sat(vec3 x){return clamp(x,0.,1.);}
float st3(vec3 p){return texture(uStoej,p).r;}
float fbm3(vec3 p){return st3(p)*.5+st3(p*2.03+.31)*.27+st3(p*4.1+.73)*.15+st3(p*8.3+.17)*.08;}
float hs(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
vec4 gn(vec3 x){ vec3 i=floor(x),w=fract(x),u=w*w*w*(w*(w*6.-15.)+10.),d=30.*w*w*(w*(w-2.)+1.); float a=hs(i),b=hs(i+vec3(1,0,0)),c=hs(i+vec3(0,1,0)),e=hs(i+vec3(1,1,0)),f=hs(i+vec3(0,0,1)),g=hs(i+vec3(1,0,1)),h=hs(i+vec3(0,1,1)),k=hs(i+vec3(1,1,1));
  float k1=b-a,k2=c-a,k3=f-a,k4=a-b-c+e,k5=a-c-f+h,k6=a-b-f+g,k7=-a+b+c-e+f-g-h+k; return vec4(a+k1*u.x+k2*u.y+k3*u.z+k4*u.x*u.y+k5*u.y*u.z+k6*u.z*u.x+k7*u.x*u.y*u.z,d*vec3(k1+k4*u.y+k6*u.z+k7*u.y*u.z,k2+k5*u.z+k4*u.x+k7*u.z*u.x,k3+k6*u.x+k5*u.y+k7*u.x*u.y)); }
// himlen lige efter solnedgang
vec3 himmel(vec3 d){
  float h=d.y, a=max(h,0.); float s=max(dot(normalize(vec3(d.x,0.,d.z)+1e-5),normalize(vec3(uSol.x,0.,uSol.z))),0.);
  vec3 c=mix(vec3(.020,.078,.132),vec3(.0046,.0200,.0600),1.-exp(-a*4.6)); c=mix(c,vec3(.0014,.0054,.0215),sat((a-.20)*1.5));
  c=mix(c,vec3(.075,.135,.155),pow(s,3.)*exp(-a*6.5)*.55); c=mix(c,vec3(.85,.36,.13),pow(s,13.)*exp(-a*17.)*.60);
  c*=mix(1.,.40,sat(-h*5.)); return c; }
float udslip(vec3 a, vec3 b){                       // luftens t\xE6thed fra a til b (t\xE6ttest over vandet)
  vec3 d=b-a; float L=length(d), H=26., y0=(a.y-uVand)/H, dy=d.y/H; float e=abs(dy)<1e-3?1.:(1.-exp(-dy))/dy; return L*(.00026+.00075*exp(-y0)*e); }
vec3 luft(vec3 c, vec3 p){ vec3 d=p-uKam; float f=exp(-udslip(uKam,p)); vec3 r=normalize(d); r.y=abs(r.y)*.6+.10; vec3 h=mix(vec3(.0125,.0400,.0660),himmel(normalize(r)),.42); return mix(h,c,f); }
// vinden: hele kronen svajer, vindst\xF8d l\xF8ber gennem grenene. Samme regning findes i verden.js, s\xE5 navne og tryk f\xF8lger med
vec3 vindT(vec3 p, float T){ float h=smoothstep(4.,62.,p.y), e=smoothstep(2.,30.,p.y)*smoothstep(1.5,16.,length(p.xz)+max(0.,p.y-34.)), s=.60*sin(T*.55)+.30*sin(T*.93+1.3)+.12*sin(T*1.71+4.), z=.6*sin(T*.47+2.)+.4*sin(T*.81+.5), b=.55+.45*sin(p.x*.031+p.z*.02-T*.33); return h*h*vec3(1.15*s,0.,.55*z)+e*b*vec3(.42*sin(p.x*.11+p.z*.07-T*1.25),.28*sin(p.x*.17+p.z*.13+T*1.05),.34*cos(p.z*.10+p.y*.07+T*.9)); }
vec3 vind(vec3 p){ return vindT(p,uTid); }
float front(float y){return smoothstep(uFront+2.2,uFront-2.2,y);}
uniform float uSkin;
vec3 gLys(vec4 l, float y){ l*=l*2.2*uStyrke*uSkin; return (l.x*uG[0]+l.y*uG[1]+l.z*uG[2]+l.w*uG[3])*front(y); }
vec3 ekstra(vec3 p, vec3 N, float w){ if(uValgt.w<=0.)return vec3(0.); vec3 d=uValgt.xyz-p; float q=dot(d,d); return uValgtF*uValgt.w*max(0.,(dot(N,d)/sqrt(q)+w)/(1.+w))/(1.+q*.12); }
vec3 himlys(vec3 N){ vec3 c=mix(vec3(.013,.021,.025),vec3(.046,.088,.142),N.y*.5+.5)+vec3(.018,.034,.052)*sat(N.z*.7+.3); c+=vec3(.30,.12,.06)*pow(max(dot(N,uSol),0.),2.)*.42; return c; }
`,_n=i=>`#version 300 es
${bl}
uniform mat4 projectionMatrix, viewMatrix; ${i}`,yn=i=>`#version 300 es
${bl}
float iVejen(vec3 p){ if(uFri.w<=0.||uKlip>.5)return 0.; vec3 d=uFri.xyz-uKam, q=p-uKam; float L=length(d); d/=L; float t=dot(q,d), r=length(q-d*t), R=max(uFri.w*1.55,uFri.w+.55); return uFriA*(1.-smoothstep(R*.70,R,r))*smoothstep(L-uFri.w*.45,L-uFri.w*.85,t); }
bool skjul(vec3 p){ float k=iVejen(p); return k>0.&&k>fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))+uFriS))*.98+.01; }
out vec4 ud; ${i}`,ha="if(uKlip>.5&&vP.y<uVand-.05)discard; if(skjul(vP))discard;",Bx="mat3 ramme(vec3 N, vec3 p, vec2 u){ vec3 a=dFdx(p),b=dFdy(p); vec2 c=dFdx(u),d=dFdy(u); vec3 e=cross(b,N),f=cross(N,a); vec3 T=e*c.x+f*d.x,B=e*c.y+f*d.y; float m=inversesqrt(max(max(dot(T,T),dot(B,B)),1e-20)); return mat3(T*m,B*m,N); }",Mu={vs:_n(`in vec3 pos; in vec2 uv; in vec4 nor,lys,ret,sk; in float vej; out vec3 vP,vN,vD; out vec2 vU; out vec4 vL,vS; out float vV;
  void main(){ vec3 p=uLo+pos*uDim; vP=p+vind(p); vN=nor.xyz; vD=ret.xyz; vU=uv/vec2(4096.,1000.); vL=lys; vS=sk; vV=vej/400.-60.; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`),fs:yn(`uniform sampler2D uBark,uBarkN,uMos; in vec3 vP,vN,vD; in vec2 vU; in vec4 vL,vS; in float vV; uniform float uAare,uPx;
  ${Bx}
  void main(){ ${ha}
    vec3 Ng=normalize(vN), V=normalize(uKam-vP); float r=vS.z*vS.z*3.4; vec2 u2=vU*.27+.37;
    vec3 a=texture(uBark,vU).rgb,b=texture(uBark,u2).rgb,n1=texture(uBarkN,vU).xyz*2.-1.,n2=texture(uBarkN,u2).xyz*2.-1.; float stor=smoothstep(.25,1.6,r);
    vec3 c=mix(a,b*1.05,.5*stor); vec3 tn=normalize(vec3(n1.xy*1.15+n2.xy*1.5*stor,n1.z)); vec3 N=normalize(ramme(Ng,vP,vU)*tn);
    float lum=dot(c,vec3(.33)); c=mix(vec3(lum),c,.72)*vec3(1.42,1.26,1.08); float rille=smoothstep(.16,.045,lum), fure=sat(1.-n1.z*1.05+.35*rille);
    float mo=smoothstep(.42,.72,fbm3(vP*.055+vec3(0.,.2,0.))+N.y*.24+.16*smoothstep(12.,0.,vP.y)-.10*smoothstep(-4.,-16.,vP.y))*smoothstep(.10,.5,r)*smoothstep(26.,6.,vP.y); c=mix(c,texture(uMos,vU*1.7).rgb*vec3(.72,.95,.40)*1.15,mo*.85);
    vec3 E=gLys(vL,vP.y); float k=length(vD); vec3 dn=vD/max(k,1e-3); float nl=dot(N,dn), ng=max(dot(Ng,dn),0.); float det=mix(1.,clamp((nl+.2)/(ng+.28),0.,2.4),k); float ao=mix(1.,.45,fure);
    vec3 col=c*(E*det*ao+ekstra(vP,N,.2)+uMaaneF*max(dot(N,uMaane),0.)*vS.y+himlys(N)*(.25+.75*vS.x)*ao);
    float gl=mix(.05,.16,smoothstep(8.,-20.,vP.y))*(1.-mo); vec3 H=normalize(dn+V); col+=E*k*pow(max(dot(N,H),0.),26.)*gl*4.; col+=uMaaneF*vS.y*pow(max(dot(N,normalize(uMaane+V)),0.),30.)*gl*3.;
    // livets \xE5rer: lyset l\xF8ber fra r\xF8dderne og op i kronen, nede i barkens furer
    float s2=st3(vec3(vU*vec2(.41,.11)+.4,.7)); float aare=0., skaer=0.; for(int i=0;i<2;i++){ float f=i==0?1.:1.9; vec3 w=vec3(vU*vec2(1.7,.36)*f+float(i)*3.7+vec2(.26,.030)*(s2-.5),float(i)*5.3+.5); vec4 n=gn(w); vec2 g=n.yz*vec2(1.7,.36)*f/2.5; float gLen=length(g), langs=smoothstep(.45,.90,abs(g.x)/max(gLen,1e-4)); float gw=max(gLen,.03), af=abs(n.x-.5)/gw, fj=distance(vP,uKam)*uPx, pp=min(length(vec2(dFdx(n.x),dFdy(n.x)))/gw,fj*7.); float br=min(.030+.065*s2,.012+distance(vP,uKam)*.0065)*(i==0?1.:.6), b2=max(br,max(fj*1.15,pp*1.3)), klat=smoothstep(.03,.11,gw); aare+=klat*langs*smoothstep(b2,b2*.15,af)*(i==0?1.:.55)*mix(1.,br/b2,.75); skaer+=klat*mix(.35,1.,langs)*exp(-af*2.6)*(i==0?1.:.35); } float tyk=smoothstep(.02,.10,r); aare*=smoothstep(.10,.42,dot(Ng,V)); aare*=tyk*mix(.80,.40+.80*rille+.40*fure,smoothstep(70.,18.,distance(vP,uKam)));
    float puls=pow(.5+.5*sin(vV*.30-uTid*1.9+s2*5.),6.); vec3 af=mix(uG[0],mix(uG[2],vec3(1.,.9,.62),.35),smoothstep(-10.,13.,vP.y)); af=mix(af,uG[3],smoothstep(30.,50.,vP.y));
    float hvor=mix(1.6,.62,smoothstep(-3.,5.,vP.y))*mix(1.,.25,smoothstep(16.,40.,vP.y)); float pl=(.55+2.0*puls)*uAare*front(vP.y); col+=af*aare*hvor*pl*1.5+c*af*skaer*tyk*hvor*pl*.85*ao;
    ud=vec4(luft(col,vP),distance(vP,uKam)); }`)},Su={vs:_n("in vec3 pos; in vec4 nor,lys,ret,sk; out vec3 vP,vN,vD; out vec4 vL,vS; void main(){ vP=uLo+pos*uDim; vN=nor.xyz; vD=ret.xyz; vL=lys; vS=sk; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }"),fs:yn(`uniform sampler2D uKl,uKlN,uMos; in vec3 vP,vN,vD; in vec4 vL,vS; uniform float uAare,uPx;
  void lag(vec2 u, out vec4 c, out vec3 n){ c=texture(uKl,u); n=texture(uKlN,u).xyz*2.-1.; }
  void main(){ ${ha}
    vec3 Ng=normalize(vN), V=normalize(uKam-vP); vec3 w=pow(abs(Ng),vec3(5.)); w/=w.x+w.y+w.z; float sk=.105; vec4 cx,cy,cz,qx,qy,qz; vec3 nx,ny,nz,mx,my,mz; vec2 ux=vP.zy*sk,uy=vP.xz*sk,uz=vP.xy*sk;
    lag(ux,cx,nx);lag(uy,cy,ny);lag(uz,cz,nz); lag(ux*.33+.2,qx,mx);lag(uy*.33+.5,qy,my);lag(uz*.33+.7,qz,mz); nx.xy=nx.xy*1.15+mx.xy*1.3; ny.xy=ny.xy*1.15+my.xy*1.3; nz.xy=nz.xy*1.15+mz.xy*1.3;
    vec3 N=normalize(vec3(0.,nx.y,nx.x)*w.x+vec3(ny.x,0.,ny.y)*w.y+vec3(nz.xy,0.)*w.z+Ng*1.05);
    vec4 c4=cx*w.x+cy*w.y+cz*w.z, q4=qx*w.x+qy*w.y+qz*w.z; vec3 c=c4.rgb*(.45+1.1*q4.r); float lag2=st3(vec3(vP.x*.02,vP.y*.11,vP.z*.02)); c*=mix(vec3(.78,.80,.86),vec3(1.12,.98,.84),lag2);
    float nf=smoothstep(17.,5.,distance(vP,uKam)); if(nf>0.){ vec2 ud_=(w.x>w.y&&w.x>w.z?ux:w.y>w.z?uy:uz)*4.7+.13; vec3 dn_=texture(uKlN,ud_).xyz*2.-1.; float dc=texture(uKl,ud_).r; vec3 t1=normalize(cross(vec3(0.,1.,.01),Ng)), t2=cross(Ng,t1); N=normalize(N+(t1*dn_.x+t2*dn_.y)*.85*nf); c*=mix(1.,.45+2.1*dc,nf*.85); }
    float mo=smoothstep(.46,.74,(c4.a-.25)*.34+N.y*.52+fbm3(vP*.05)*.42+.08*smoothstep(-26.,0.,vP.y)); vec3 mc=texture(uMos,(abs(Ng.y)>.5?vP.xz:abs(Ng.x)>.6?vP.zy:vP.xy)*.33).rgb*vec3(.80,1.,.42)*1.25; c=mix(c,mc,mo*.92);
    float vaad=smoothstep(uVand+4.5,uVand+.4,vP.y+st3(vP*.08)*2.); c*=mix(1.,.42,vaad);
    vec3 E=gLys(vL,vP.y); float k=length(vD); vec3 dn=vD/max(k,1e-3); float nl=dot(N,dn),ng=max(dot(Ng,dn),0.); float det=mix(1.,clamp((nl+.15)/(ng+.25),0.,2.6),k); float ao=vS.z*vS.z*.75+.25*vS.z;
    vec3 col=c*(E*det*mix(.55,1.,ao)+ekstra(vP,N,.1)+uMaaneF*.62*max(dot(N,uMaane),0.)*vS.y+himlys(N)*(.2+.8*vS.x)*ao);
    float gl=mix(.10,.55,vaad)*(1.-mo*.8), ex=mix(20.,70.,vaad); col+=E*k*pow(max(dot(N,normalize(dn+V)),0.),ex)*gl*1.6+uMaaneF*vS.y*pow(max(dot(N,normalize(uMaane+V)),0.),ex)*gl*3.;
    // malm\xE5rer: gl\xF8dende spr\xE6kker omkring minerne
    float m2=st3(vP*.13+.6); vec3 ms=vec3(.19,.27,.19); vec3 mw=vP*ms+(vec3(st3(vP*.045),st3(vP*.045+.3),st3(vP*.045+.6))-.5)*1.1; mw+=vec3(25.9,13.3,16.1); vec4 m1=gn(mw), m4=gn(mw*2.1+4.); vec3 g1=m1.yzw*ms, g4=m4.yzw*ms*2.1; float gb=length(g1-Ng*dot(g1,Ng)); vec3 Nf=cross(dFdx(vP),dFdy(vP)); Nf*=inversesqrt(max(dot(Nf,Nf),1e-20)); g1-=Nf*dot(g1,Nf); g4-=Nf*dot(g4,Nf); float l1=max(length(g1),.05), l4=max(length(g4),.10), fj=distance(vP,uKam)*uPx, p1=min(length(vec2(dFdx(m1.x),dFdy(m1.x)))/l1,fj*7.), p4=min(length(vec2(dFdx(m4.x),dFdy(m4.x)))/l4,fj*7.); float af=abs(m1.x-.5)/l1, ag=abs(m4.x-.5)/l4, b1=min(.028+.064*m2,.010+distance(vP,uKam)*.0062), br=max(b1,max(fj*1.1,p1*1.3)), bg=max(b1*.6,max(fj*1.1,p4*1.3)); float a1=smoothstep(br,br*.12,af)*mix(1.,b1/br,.7)+.5*smoothstep(.10,.36,length(g4))*smoothstep(bg,0.,ag)*smoothstep(1.6,.2,af)*mix(1.,b1*.6/bg,.7), skaer=exp(-af*1.25)+.25*exp(-ag*2.5)*smoothstep(2.2,.2,af); float klat=smoothstep(.045,.17,gb)*smoothstep(.025,.12,length(g1)); a1*=klat*smoothstep(3.6,9.,distance(vP,uKam)); skaer*=.25+.75*klat; float n0=smoothstep(.02,.30,vL.x)*(1.-.45*smoothstep(.55,.85,vL.x))*smoothstep(1.,-7.,vP.y)*smoothstep(uVand-.5,uVand+2.5,vP.y); float puls=.6+.4*sin(uTid*.9+m2*22.); float pl=(.35+1.3*m2)*n0*puls*uAare*front(vP.y); col+=uG[0]*a1*pl*2.0+c*uG[0]*skaer*pl*2.1*mix(.35,1.,ao);
    ud=vec4(luft(col,vP),distance(vP,uKam)); }`)},bu={vs:_n(`in vec3 kort; in vec3 pos; in vec4 akse,side,nor,lys,ret,sk; out vec3 vP,vN,vD,vG; out vec2 vU; out vec4 vL,vS; out float vR; uniform float uBladSk;
  void main(){ vec3 p=uLo+pos*uDim; vec3 a=normalize(akse.xyz), s=normalize(side.xyz-a*dot(side.xyz,a)); float str=(akse.w*127./60.)*uBladSk, rn=side.w; vec3 w=vind(p); float kast=.5+.5*sin(p.x*.062+p.z*.04-uTid*.66), fl=sin(uTid*(2.2+rn*1.4)+rn*40.+p.x*.7)*(.05+.08*kast)+sin(uTid*.9+p.x*.12+p.z*.09)*.055; vec3 n=cross(s,a); a=normalize(a+n*fl+s*fl*.6); n=normalize(cross(s,a));
    vec2 k=kort.xy; float bue=k.y*k.y*.24+abs(k.x)*.30; vP=p+w+(s*k.x*1.0+a*k.y-n*bue)*str; vG=normalize(n+a*k.y*.4+s*sign(k.x)*.28); vN=nor.xyz; vD=ret.xyz; vU=vec2(k.x*(rn>0.?1.:-1.)+.5,k.y); vL=lys; vS=sk; vR=rn; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`),fs:yn(`uniform sampler2D uBlad; in vec3 vP,vN,vD,vG; in vec2 vU; in vec4 vL,vS; in float vR;
  void main(){ ${ha} vec4 t=texture(uBlad,vU,-.6); vec2 dx=dFdx(vU*1024.),dy=dFdy(vU*1024.); float mip=max(0.,.5*log2(max(dot(dx,dx),dot(dy,dy)))); float al=t.a*(1.+mip*.28); if(al<.42)discard;
    vec3 V=normalize(uKam-vP), Ng=normalize(vG); if(dot(Ng,V)<0.)Ng=-Ng; vec3 N=normalize(normalize(vN)*1.0+Ng*.75);
    vec3 c=t.rgb*mix(vec3(.66,.80,.52),vec3(1.12,.94,.55),fract(vR*7.3+.5))*.92; float k=length(vD); vec3 dn=vD/max(k,1e-3); vec3 E=gLys(vL,vP.y);
    float d=sat(dot(N,dn)*.5+.5); d=mix(.72,d*1.25,k); float gen=pow(sat(dot(-V,dn)*.5+.5),2.2)*k; vec3 tc=c*vec3(1.22,1.16,.46)+c*c*vec3(.55,.70,.08);
    vec3 col=c*(E*d)+tc*E*(.30+1.15*gen); col+=c*ekstra(vP,N,.6)*1.3;
    float m=vS.y; col+=uMaaneF*m*(c*sat(dot(N,uMaane)*.6+.4)+tc*.5*pow(sat(dot(-V,uMaane)),3.))*1.1; col+=c*himlys(N)*(.18+.95*vS.x);
    col+=(E*k*pow(sat(dot(Ng,normalize(dn+V))),22.)*.16+uMaaneF*m*pow(sat(dot(Ng,normalize(uMaane+V))),26.)*.20);
    ud=vec4(luft(col,vP),distance(vP,uKam)); }`)},wu={vs:_n(`in vec3 kort; in vec3 pos; in vec4 a,lys; out vec3 vP; out vec2 vU; out vec4 vL,vS; out float vH;
  void main(){ vec3 p=uLo+pos*uDim; float v=a.x*6.2832+kort.z*1.5708, h=a.y*2.55; vec3 s=vec3(cos(v),0.,sin(v)); float b=kort.y*kort.y*(sin(uTid*1.4+p.x*.6+p.z*.4)*.12+sin(uTid*2.7+p.z*1.1)*.05); vP=p+(s*kort.x*1.25+vec3(b,kort.y*.95,b*.6))*h; vU=vec2(kort.x+.5,kort.y); vL=lys; vS=a; vH=kort.y; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`),fs:yn("uniform sampler2D uGraes; in vec3 vP; in vec2 vU; in vec4 vL,vS; in float vH; void main(){ vec4 t=texture(uGraes,vU,-.5); if(t.a<.36)discard; vec3 c=t.rgb*mix(vec3(.035,.055,.014),vec3(.22,.30,.075),vH); vec3 E=gLys(vL,vP.y); vec3 col=c*(E*(.7+.8*vH)+uMaaneF*vS.w*.7+himlys(vec3(0.,.8,0.))*(.3+.7*vS.z)+ekstra(vP,vec3(0.,1.,0.),.8)); ud=vec4(luft(col,vP),distance(vP,uKam)); }")},Au={vs:_n("in vec3 kort; in vec4 kg; in vec4 kd; in vec4 kq; out vec3 vC,vW; out vec4 vQk; out float vR,vG,vI,vF; void main(){ vec3 c=kg.xyz+vind(kg.xyz+vec3(0.,kg.w,0.)); vC=c; vQk=kq; vR=kg.w; vG=kd.x; vI=kd.y; vF=kd.z; vec3 f=normalize(uKam-c), s=normalize(cross(vec3(0.,1.,0.),f)), o=cross(f,s); float D=distance(uKam,c), q=vR*D/sqrt(max(D*D-vR*vR,1e-3))*1.04; vW=c+(s*kort.x*2.+o*kort.y*2.)*q; gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }"),fs:yn(`uniform mat4 uPV; in vec3 vC,vW; in vec4 vQk; in float vR,vG,vI,vF; uniform float uLyst;
  void main(){ vec3 rd=normalize(vW-uKam), oc=uKam-vC; float b=dot(oc,rd), c=dot(oc,oc)-vR*vR, h=b*b-c; if(h<0.)discard; float t=-b-sqrt(h); vec3 P=uKam+rd*t; if(uKlip>.5&&P.y<uVand)discard; if(distance(vC,uFri.xyz)>.05&&skjul(P))discard; vec3 N=(P-vC)/vR, V=-rd; float nv=sat(dot(N,V)); vec3 qt=2.*cross(vQk.xyz,N), K=N+vQk.w*qt+cross(vQk.xyz,qt);
    int gi=int(vG+.5); vec3 g=uG[gi]; g/=max(g.r,max(g.g,g.b)); float w=uTid*.045+vI*2.3; vec3 q=vec3(K.x*cos(w)-K.z*sin(w),K.y,K.x*sin(w)+K.z*cos(w)); q.y*=1.35; vec3 o=q*.17+vI*.291;
    float s1=st3(o+uTid*.0015), s2=fbm3(o*1.15+(s1-.5)*.34+.4), s3=st3(o*2.7+(s2-.5)*.5); float baand=smoothstep(.34,.68,s2), aa=smoothstep(.055,.0,abs(s2-.5+.18*(s3-.5)));
    float tk=smoothstep(26.,7.,distance(uKam,vC)/vR); if(tk>0.){ float s4=fbm3(o*4.3+(s3-.5)*.8+.21); baand=mix(baand,smoothstep(.40,.60,s2+(s4-.5)*.30),tk*.85); s3=mix(s3,s4,tk*.45); }
    vec3 lys=mix(g,vec3(1.,.95,.86),.30), dyb=g*g*vec3(.55,.52,.66)+g*.06; dyb*=1.-.55*tk; float kant=pow(nv,.55); vec3 col=mix(dyb*.55,lys*1.22,baand*.66+.24*pow(nv,1.8))*(.30+.95*kant)*(.82+.36*s3)+lys*aa*.60*kant; col+=lys*pow(nv,5.)*.26*(1.-.8*tk); col*=1.-.24*tk;
    float fr=pow(1.-nv,3.0); vec3 R=reflect(rd,N); col+=himmel(normalize(vec3(R.x,abs(R.y),R.z)))*fr*3.+g*pow(1.-nv,2.2)*.62; col+=vec3(1.)*pow(sat(dot(R,normalize(vec3(-.45,.8,.55)))),70.)*.42;
    float f=front(vC.y); vec3 sluk=vec3(.018,.022,.024)*(.4+1.2*nv)+himmel(normalize(vec3(R.x,abs(R.y),R.z)))*(.25+2.*fr); col=mix(sluk,col*uStyrke[int(vG+.5)]*uLyst*(1.+vF),f);
    vec4 k=uPV*vec4(P,1.); gl_FragDepth=k.z/k.w*.5+.5; ud=vec4(luft(col,P),distance(P,uKam)); }`)},Tu={vs:_n("in vec3 kort; in vec4 a,b; in float c; out vec3 vP; out float vT,vR; void main(){ vec3 n=normalize(b.xyz), s=normalize(cross(abs(n.y)<.9?vec3(0.,1.,0.):vec3(1.,0.,0.),n)), o=cross(n,s); float v=c*6.28; vec2 k=mat2(cos(v),sin(v),-sin(v),cos(v))*kort.xy; vP=a.xyz+(s*k.x+o*k.y)*b.w+n*kort.z*a.w; vT=kort.z; vR=c; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }"),fs:yn(`in vec3 vP; in float vT,vR; void main(){ ${ha} vec3 V=normalize(uKam-vP), N=normalize(cross(dFdx(vP),dFdy(vP))); if(dot(N,V)<0.)N=-N; float nv=sat(dot(N,V)); vec3 g=mix(uG[0],vec3(1.7,1.05,.5),.35*vR); float pu=.8+.2*sin(uTid*1.1+vR*20.), fr=front(vP.y+.8), ind=.35+1.3*st3(vP*.9+vR*3.); vec3 R=reflect(-V,N); float gl=pow(sat(dot(R,normalize(vec3(-.35,.55,.75)))),26.); vec3 dyb=g*g*vec3(.20,.16,.12)+g*.03; vec3 col=mix(dyb,g*.95,pow(1.-vT,2.2)*.75+.55*pow(1.-nv,2.4))*ind*pu*fr+vec3(1.,.62,.30)*gl*.75*fr+himmel(normalize(vec3(R.x,abs(R.y),R.z)))*(.12+pow(1.-nv,3.))*.9; ud=vec4(luft(col,vP),distance(vP,uKam)); }`)},Eu={vs:_n("in vec3 kort; in vec4 kg; in vec4 kd; out vec2 vQ; out float vG,vA; out vec3 vC; void main(){ vec3 c=kg.xyz+vind(kg.xyz+vec3(0.,kg.w,0.)); vC=c; float R=kg.w*2.1+.95; vec3 f=normalize(uKam-c), s=normalize(cross(vec3(0.,1.,0.),f)), o=cross(f,s); vQ=kort.xy*2.; vG=kd.x; vA=.5*front(c.y)*(1.+kd.z*2.)*clamp(distance(uKam,c)/(16.+kg.w*4.),.16,1.); vec3 w=c+f*(kg.w+.25)+(s*vQ.x+o*vQ.y)*R; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }"),fs:yn("in vec2 vQ; in float vG,vA; in vec3 vC; void main(){ if(uKlip>.5&&vC.y<uVand)discard; float r=length(vQ); float a=pow(sat(1.-r),2.6)*(distance(vC,uFri.xyz)>.05?1.-iVejen(vC):1.); ud=vec4(uG[int(vG+.5)]*uStyrke[int(vG+.5)]*a*vA*exp(-udslip(uKam,vC)),0.); }")},Cu={vs:_n("in vec3 kort; out vec3 vR; uniform mat4 uPVi; void main(){ vec4 p=vec4(kort.xy*2.,1.,1.); vec4 w=uPVi*p; vR=w.xyz/w.w-uKam; gl_Position=vec4(kort.xy*2.,.99999,1.); }"),fs:yn(`in vec3 vR; uniform float uNordlys;
  float h2(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}
  float stj(vec3 d, float n, float t){ vec3 q=d*n, i=floor(q), f=fract(q)-.5; float h=h2(i); if(h<t)return 0.; vec3 o=(vec3(h2(i+7.1),h2(i+3.7),h2(i+9.2))-.5)*.6; float r=length(f-o); return smoothstep(.13,.0,r)*pow((h-t)/(1.-t),3.)*(.75+.25*sin(uTid*(1.+3.*h2(i+1.))+h*90.)); }
  void main(){ vec3 d=normalize(vR); vec3 c=himmel(d); float hj=sat(d.y*2.2);
    float mv=dot(d,normalize(vec3(.55,.42,.72))); float band=exp(-mv*mv*13.); float n=fbm3(d*.55+.2); c+=(vec3(.10,.12,.20)*band*pow(n*1.5,3.)*.30+vec3(.16,.10,.12)*band*pow(st3(d*.9+.4)*1.25,5.)*.16)*hj;
    float s=stj(d,120.,.955)*2.6+stj(d,210.,.945)*1.3+stj(d,340.,.92)*.75*(.35+band*1.6); c+=vec3(.82,.90,1.)*s*hj*1.6;
    // nordlys: gardiner, der svajer
    if(d.y>.03&&uNordlys>0.){ float az=atan(d.x,-d.z), el=asin(sat(d.y)); vec3 A=vec3(0.); for(int k=0;k<3;k++){ float K=float(k); vec2 c2=vec2(cos(az),sin(az)); float e0=.20+.105*K+.050*sin(az*2.+K*1.7+uTid*.021)+.060*(st3(vec3(c2*.16+K*.31,uTid*.0021))-.5)*2.+.014*sin(az*9.+uTid*.05+K); float hh=.16+.17*st3(vec3(c2*.35+K*.4+.2,uTid*.003)); float t=(el-e0)/hh; float st=.45+.75*st3(vec3(c2*1.7+K*.3,t*.05+uTid*.004))+.55*st3(vec3(c2*5.3+K*.7,t*.03+uTid*.007)); float sv=smoothstep(.36,.70,st3(vec3(c2*.22+K*.37+.1,uTid*.0024))); float l=smoothstep(-.10,.05,t)*exp(-max(t,0.)*2.1)*st*st*sv; A+=mix(mix(vec3(.10,1.,.58),vec3(.06,.62,.80),sat(t*1.1)),vec3(.42,.20,.95),sat(t*.9-.35))*l*(1.-.22*K); } c+=A*.070*uNordlys*smoothstep(.03,.16,d.y); }
    // m\xE5nen
    float m=dot(d,uMaane); c+=vec3(.75,.85,1.)*(smoothstep(.99965,.99978,m)*2.6*(.7+.5*st3(d*9.))+pow(sat(m),900.)*.22+pow(sat(m),60.)*.030);
    // h\xF8je sl\xF8rskyer
    float sk=smoothstep(.50,.86,fbm3(vec3(d.xz/(d.y+.22)*.075+vec2(uTid*.0005,0.),.6)))*smoothstep(.0,.16,d.y)*.34; c=mix(c,himmel(normalize(d*vec3(1.,.30,1.)))*1.10+vec3(.02,.03,.045)*pow(sat(m),6.)*1.6,sk);
    ud=vec4(c,60000.); }`)},Ru={fs:`#version 300 es
precision highp float; in vec2 vU; out vec4 ud; uniform sampler2D uA; float f(float x, float y){ return texture(uA,vec2(clamp(vU.x,.0005,.9995)+x,clamp(vU.y,.0005,.9995)+y)*.5).r; } void main(){ ud=vec4(f(0.,1.),f(1.,1.),f(0.,0.),f(1.,0.)); }`},Pu={vs:_n("in vec3 pos; out vec3 vP; uniform vec3 uBLo,uBDim; void main(){ vP=uBLo+pos*uBDim; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }"),fs:yn(`uniform sampler2D uKl,uKlN,uLand; uniform float uLandSt; in vec3 vP; void main(){ if(vP.y<uVand-1.5)discard; float D=distance(vP,uKam);
    vec4 k=texture(uLand,vec2(vP.z,-vP.x)/uLandSt+.5); vec2 h=k.xy*2.-1.; vec3 Ng=normalize(vec3(h.x,sqrt(max(1.-dot(h,h),.012)),h.y)); vec3 w=pow(abs(Ng),vec3(4.)); w/=w.x+w.y+w.z;
    // klippens egne riller i to st\xF8rrelser
    vec3 q=vP*.0165, p=vP*.061; vec3 a=texture(uKlN,q.zy).xyz*2.-1.,b=texture(uKlN,q.xy).xyz*2.-1.,e=texture(uKlN,q.xz).xyz*2.-1., a2=texture(uKlN,p.zy).xyz*2.-1.,b2=texture(uKlN,p.xy).xyz*2.-1.; float naer=smoothstep(900.,260.,D);
    vec3 d=vec3(0.,a.y,a.x)*w.x+vec3(b.xy,0.)*w.z+vec3(e.x,0.,e.y)*w.y+(vec3(0.,a2.y,a2.x)*w.x+vec3(b2.xy,0.)*w.z)*.7*naer; float r=texture(uKl,q.zy).r*w.x+texture(uKl,q.xy).r*w.z+texture(uKl,q.xz).r*w.y;
    float s1=fbm3(vP*.0062), s2=st3(vP*.034+.3), lag=st3(vec3(vP.x*.0032,vP.y*.040+s1*1.1,vP.z*.0032)); vec3 Nk=normalize(Ng+d*.95);
    vec3 c=mix(vec3(.034,.037,.045),vec3(.120,.110,.104),sat(r*1.5-.22)*(.35+.9*lag));
    // sneen ligger p\xE5 hylder og i kl\xF8fter; h\xF8jere oppe h\xE6nger den ogs\xE5 p\xE5 stejlere sider
    float hoej=smoothstep(4.,215.,vP.y+(s1-.5)*150.), kant=mix(.93,.52,hoej); float sne=smoothstep(kant,kant+.17,Nk.y*.55+Ng.y*.45+(s2-.5)*.20+(k.w-.62)*-.16)*smoothstep(.02,.20,hoej);
    c=mix(c,vec3(.014,.022,.016),(1.-sne)*smoothstep(62.,-6.,vP.y+s1*34.)*smoothstep(.55,.80,Ng.y)); c=mix(c,vec3(.56,.64,.77),sne); vec3 N=normalize(mix(Nk,normalize(Ng+d*.30),sne));
    float kro=.22+.78*k.w; vec3 col=c*(uMaaneF*.74*max(dot(N,uMaane),0.)*k.z+himlys(N)*kro*1.75+vec3(.020,.052,.060)*sat(N.y*.8+.2)*kro); ud=vec4(luft(col,vP),D); }`)},Iu={vs:_n("in vec3 kort; in vec3 pos; in vec4 a; out vec3 vP; out vec2 vU; out float vA; uniform vec3 uBLo,uBDim; void main(){ vec3 p=uBLo+pos*uBDim; vec3 f=normalize(vec3(uKam.x-p.x,0.,uKam.z-p.z)), s=vec3(f.z,0.,-f.x); float h=a.x*30.; vP=p+(s*kort.x*.46*(a.y>.5?1.:-1.)+vec3(0.,kort.y-.02,0.))*h; vU=vec2(kort.x+.5,kort.y); vA=a.z; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }"),fs:yn(`uniform sampler2D uGran; in vec3 vP; in vec2 vU; in float vA; void main(){ ${ha} vec4 t=texture(uGran,vU); if(t.a<.45)discard; if(distance(vP,uKam)<90.)discard; vec3 c=t.rgb*(.55+.6*vA); vec3 col=c*(himlys(vec3(0.,.55,0.))*(.35+.8*vU.y)+uMaaneF*.35*t.g*4.*vU.y); ud=vec4(luft(col,vP),distance(vP,uKam)); }`)},Lu={vs:_n("in vec3 kort; out vec3 vP; void main(){ vP=vec3(kort.x*2600.,uVand,kort.y*2600.-1300.)+vec3(uKam.x*0.,0.,1300.); gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }"),fs:yn(`uniform sampler2D uSpejl; uniform mat4 uSpejlM; uniform float uHarSpejl; in vec3 vP;
  void main(){ float D=distance(vP,uKam); vec3 V=normalize(uKam-vP); vec2 q=vP.xz; float f=1./(1.+D*.006);
    vec3 n=vec3(0.,1.,0.); vec2 b=vec2(0.); float a=.10; vec3 r=vec3(q*.021,uTid*.014); for(int i=0;i<4;i++){ b+=(vec2(st3(r),st3(r+.37))-.5)*a; r=vec3(r.xy*2.13+.21,r.z*1.6); a*=.62; } b*=mix(.35,1.,f);
    n=normalize(vec3(b.x,1.,b.y)); vec4 s=uSpejlM*vec4(vP+vec3(b.x*9.,0.,b.y*9.),1.); vec2 u=s.xy/s.w; float sp=.004+.012*sat(D/260.); vec3 R=vec3(0.); for(int i=0;i<5;i++){ float o=float(i)-1.; R+=texture(uSpejl,u+vec2(b.x*.10,-abs(b.y)*.35-(o+1.)*sp)).rgb*(1.-abs(o)*.24); } R/=(.76+1.+.76+.52+.28); if(uHarSpejl<.5){ vec3 r2=reflect(-V,n); r2.y=abs(r2.y); R=mix(vec3(.0075,.0165,.0255),himmel(normalize(r2)),smoothstep(.07,.32,r2.y)); vec2 tv=normalize(uKam.xz); float ved=dot(normalize(vP.xz),tv), af=length(vP.xz); R+=(uG[0]*uStyrke.x*.30*exp(-pow(max(af-18.,0.)/7.,2.))+uG[3]*uStyrke.w*.05*exp(-pow(max(af-40.,0.)/30.,2.)))*pow(sat(ved),60.); }
    float fr=.03+.97*pow(1.-sat(dot(V,n)),5.); fr=min(1.,fr*1.1+.20); ud=vec4(luft(vec3(.004,.011,.014),vP)*(1.-fr)+R*fr,D); }  // spejlbilledet har allerede luften med`)},ed=`vec3 aces(vec3 v){ v=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777)*v; vec3 a=v*(v+.0245786)-.000090537,b=v*(.983729*v+.4329510)+.238081; v=a/b; return sat(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*v); }
  vec3 film(vec3 c, out float l){ c=aces(c*1.35); l=dot(c,vec3(.2126,.7152,.0722)); c=mix(vec3(l),c,1.10); return mix(c,c*c*(3.-2.*c),.16); }`,nd=`in vec3 kort; in vec4 a,b; out vec2 vQ; out vec4 vF; uniform float uPx; vec3 flue(out float D, out float bl){ float t=uTid*b.x+b.y*50.; vec3 p=a.xyz+vec3(sin(t*.7+b.y*9.),sin(t*.43+b.z*7.)*.8,cos(t*.6+b.z*11.))*(1.2+b.z*2.4); D=distance(p,uKam); bl=pow(.5+.5*sin(t*1.6+b.y*30.),3.); return p; }
  vec4 farve(vec3 p, float bl, float R){ int g=p.y<-1.5?0:p.y<25.?(b.z>.5?1:2):p.y<37.?2:3; return vec4(mix(uG[g],vec3(1.,.86,.55),.35),bl*min(1.,a.w/R*a.w/R*2.6)*front(p.y)*exp(-udslip(uKam,p))); }
  vec4 sted(vec3 p, float R){ vec3 f=normalize(uKam-p), s=normalize(cross(vec3(0.,1.,0.),f)), o=cross(f,s); return projectionMatrix*viewMatrix*vec4(p+(s*vQ.x+o*vQ.y)*R*3.,1.); }`,Nu={vs:_n(`${nd} void main(){ float D,bl; vec3 p=flue(D,bl); float R=max(a.w,D*uPx*1.15); vQ=kort.xy*2.; vF=farve(p,bl,R); if(uKlip>.5&&p.y<uVand)vF.w=0.; gl_Position=sted(p,R); }`),fs:yn("in vec2 vQ; in vec4 vF; void main(){ float r=length(vQ); float a=smoothstep(.34,.0,r)*2.4+pow(sat(1.-r),3.)*.22; ud=vec4(vF.rgb*vF.w*a*2.2,0.); }")},Uu={vs:_n(`${nd} uniform float uFokus,uBlaende; out float vD,vB; void main(){ float D,bl; vec3 p=flue(D,bl); float sl=uBlaende>.02?abs(clamp((1.-uFokus/max(D,.1))*uBlaende,-1.,1.))*uStoer.y*.0125:0.; float R=max(a.w,D*uPx*max(1.7,sl*.55)); vQ=kort.xy*2.; vF=farve(p,bl,R); vD=D; vB=sat(sl*.25-.5); gl_Position=sted(p,R); if(vF.w<.002)gl_Position=vec4(2.,2.,2.,1.); }`.replace("uniform float uPx;","uniform float uPx; uniform vec2 uStoer;")),fs:yn(`in vec2 vQ; in vec4 vF; in float vD,vB; uniform sampler2D uDyb; uniform vec2 uStoer; uniform float uMoerk; ${ed}
  void main(){ vec2 u=gl_FragCoord.xy/uStoer, m=u-.5; float syn=smoothstep(vD-.9,vD-.1,texture(uDyb,u).a); if(syn<=0.)discard; float r=length(vQ); float a=mix(smoothstep(.40,.0,r)*2.4,smoothstep(.36,.30,r),vB)+pow(sat(1.-r),3.)*.26; float v=1.-uMoerk*smoothstep(.25,.95,length(m*vec2(min(1.,uStoer.x/uStoer.y*1.15),1.))*1.45), l; ud=vec4(pow(film(vF.rgb*vF.w*a*2.2*v,l),vec3(1./2.2))*syn,1.); }`)},Du={vs:_n("in vec3 p,t; in vec4 s; out vec2 vQ; out float vL; out vec3 vC,vP; uniform float uPx,uFrem; void main(){ vec3 w=p+vind(p); float D=distance(w,uKam); vec3 f=normalize(uKam-w), r=normalize(cross(f,t)+1e-6); float br=max(.24,D*uPx*5.5); vQ=vec2(s.x,s.y); vL=s.z; int g=int(mod(s.w,4.)+.5); vC=uG[g]*(s.w>3.5?.75:1.); vP=w+f*.3+r*s.x*br; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }"),fs:yn("in vec2 vQ; in float vL; in vec3 vC,vP; uniform float uFrem,uVejSt; uniform vec4 uStore[24]; void main(){ vec3 dr=vP-uKam; float D=length(dr), fri=1.; dr/=D; for(int i=0;i<24;i++){ vec3 o=uStore[i].xyz-uKam; float R2=uStore[i].w*uStore[i].w, m=dot(o,dr), q=dot(o,o)-m*m; if(q<R2&&m-sqrt(R2-q)<D-.02) fri*=smoothstep(R2*.93,R2,q); } float a=abs(vQ.x), k=exp(-a*a*34.)*1.25+exp(-a*3.6)*.20*(1.-a); float m=vQ.y/max(vL,.1); float frem=smoothstep(uFrem+.015,uFrem-.015,m); float pu=pow(.5+.5*sin(vQ.y*.62-uTid*5.2),10.); float ende=smoothstep(0.,.8,vQ.y)*smoothstep(0.,.8,vL-vQ.y)*.6+.4; ud=vec4((vC*(.55+1.7*pu)+vec3(1.,.93,.8)*exp(-a*a*90.)*(.35+1.4*pu))*k*frem*ende*uVejSt*fri,0.); }")},es=i=>`#version 300 es
${bl}
in vec2 vU; out vec4 ud; uniform sampler2D uA; uniform vec2 uPix; ${i}`,Fu=`#version 300 es
precision highp float; in vec3 kort; out vec2 vU; void main(){ vU=kort.xy+.5; gl_Position=vec4(kort.xy*2.,0.,1.); }`,kx=es(`uniform sampler3D uLuft; uniform mat4 uPVi; uniform float uFroe,uTaethed; uniform int uSkridt;
  void main(){ vec4 s=texture(uA,vU); vec4 w=uPVi*vec4(vU*2.-1.,1.,1.); vec3 rd=normalize(w.xyz/w.w-uKam); float mx=min(s.a,420.); vec3 lo=vec3(-46.,uVand,-46.), hi=vec3(46.,76.,46.); vec3 i=1./(rd+1e-6), a=(lo-uKam)*i, b=(hi-uKam)*i, n=min(a,b), f=max(a,b); float t0=max(max(max(n.x,n.y),n.z),0.), t1=min(min(min(f.x,f.y),f.z),mx); vec3 L=vec3(0.); float T=1.;
    if(t1>t0){ float ds=(t1-t0)/float(uSkridt); float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))+uFroe)); for(int k=0;k<22;k++){ if(k>=uSkridt)break; vec3 p=uKam+rd*(t0+(float(k)+j)*ds); float ta=.0017+.030*exp(-(p.y-uVand)/3.0)+.004*exp(-abs(p.y+1.)/3.); ta*=.35+1.5*pow(st3(p*vec3(.011,.022,.011)+vec3(uTid*.0032,-uTid*.0008,uTid*.0016)),1.6)*1.5; ta*=uTaethed; vec3 q=(p-uLo)/uDim; vec4 l=texture(uLuft,q); vec2 kn=smoothstep(vec2(0.),vec2(.30),min(q.xz,1.-q.xz)); l*=kn.x*kn.y*smoothstep(1.,.92,q.y); vec3 c=gLys(l,p.y)*1.15+vec3(.0085,.0260,.0430)+uMaaneF*.008; float e=exp(-ta*ds*.8); L+=T*c*(1.-e)*1.25; T*=e; } }
    ud=vec4(L,T); }`),zx=es("void main(){ vec4 t=vec4(0.); float W=0.; for(int x=-2;x<=2;x++)for(int y=-2;y<=2;y++){ float w=exp(-float(x*x+y*y)*.32); t+=texture(uA,vU+vec2(x,y)*uPix)*w; W+=w; } ud=t/W; }"),Vx=es("uniform sampler2D uT; void main(){ vec4 c=texture(uA,vU), t=texture(uT,vU); ud=vec4(c.rgb*t.a+t.rgb,c.a); }"),Gx=es(`uniform sampler2D uH; uniform mat4 uPVi,uPVn,uPVf; uniform float uAlfa,uTidF; uniform vec2 uHPix; uniform vec3 uKamF;
  vec3 ind(vec3 c){ c=clamp(c,0.,400.); return c/(1.+max(c.r,max(c.g,c.b))); } vec3 yc(vec3 c){ return vec3(dot(c,vec3(.25,.5,.25)),(c.r-c.b)*.5,dot(c,vec3(-.25,.5,-.25))); } vec3 rgb(vec3 y){ return vec3(y.x+y.y-y.z,y.x+y.z,y.x-y.y-y.z); } vec3 ud_(vec3 y){ vec3 c=clamp(rgb(y),0.,.9975); return c/(1.-max(c.r,max(c.g,c.b))); }
  vec3 f(vec2 u){ return yc(ind(texture(uH,u).rgb)); }
  vec3 foer(vec2 u){ vec2 p=u/uHPix, c=floor(p-.5)+.5, q=p-c, a=q*(-.5+q*(1.-.5*q)), b=1.+q*q*(-2.5+1.5*q), d=q*(.5+q*(2.-1.5*q)), e=q*q*(-.5+.5*q), m=b+d; vec2 x=(c-1.)*uHPix, y=(c+d/m)*uHPix, z=(c+2.)*uHPix; float w1=m.x*a.y,w2=a.x*m.y,w3=m.x*m.y,w4=e.x*m.y,w5=m.x*e.y; return (f(vec2(y.x,x.y))*w1+f(vec2(x.x,y.y))*w2+f(y)*w3+f(vec2(z.x,y.y))*w4+f(vec2(y.x,z.y))*w5)/(w1+w2+w3+w4+w5); }
  void main(){ ivec2 g=ivec2(gl_FragCoord.xy), mx=textureSize(uA,0)-1; vec3 m=vec3(0.),v=vec3(0.),lo=vec3(9.),hi=vec3(-9.),c=vec3(0.); float n=1e9, a0=0.; vec2 dn=vec2(0.);
    for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ vec4 t=texelFetch(uA,clamp(g+ivec2(x,y),ivec2(0),mx),0); if(isnan(t.r+t.g+t.b+t.a))t=vec4(0.,0.,0.,100.); vec3 q=yc(ind(t.rgb)); m+=q; v+=q*q; lo=min(lo,q); hi=max(hi,q); if(t.a<n){ n=t.a; dn=vec2(x,y); } if(x==0&&y==0){ c=q; a0=t.a; } }
    m/=9.; v=sqrt(max(v/9.-m*m,0.)); vec2 u=vU+dn*uPix; vec4 w=uPVi*vec4(u*2.-1.,1.,1.); vec3 p=uKam+normalize(w.xyz/w.w-uKam)*n; vec3 pf=p; if(p.y>4.&&dot(p.xz,p.xz)<1700.)pf-=vindT(p,uTid)-vindT(p,uTidF); vec4 k=uPVf*vec4(pf,1.), q=uPVn*vec4(p,1.); vec2 h=vU+(k.xy/k.w-q.xy/q.w)*.5; float al=uAlfa;
    if(uAlfa>=1.||k.w<=0.||h.x<0.||h.y<0.||h.x>1.||h.y>1.){ ud=vec4(ud_(c),a0); return; }
    float e=distance(pf,uKamF), gl=(e-texture(uH,h).a)/e; al=mix(al,max(al,.17),sat(length((h-vU)/uPix)/7.)); al=mix(al,max(al,.45),smoothstep(.02,.07,gl));
    float ro=1.-smoothstep(.12,.8,length((h-vU)/uPix)); al*=mix(1.,.62,ro*step(al,.2)); vec3 sp=(hi-lo)*.22; vec3 o=foer(h), a=mix(max(lo,m-v*1.25),min(lo,m-v*1.7)-sp,ro), b=mix(min(hi,m+v*1.25),max(hi,m+v*1.7)+sp,ro), mid=(a+b)*.5, hv=(b-a)*.5+1e-4, d=o-mid; float l=max(abs(d.x)/hv.x,max(abs(d.y)/hv.y,abs(d.z)/hv.z)); if(l>1.)o=mid+d/l;
    ud=vec4(ud_(mix(o,c,al)),a0); }`),Hx=es(`uniform float uFokus,uBlaende; uniform vec2 uStoer;
  float coc(float d){ return clamp((1.-uFokus/max(d,.1))*uBlaende,-1.,1.); }
  void main(){ vec4 c=texture(uA,vU); float mr=uStoer.y*.0125, r0=abs(coc(c.a))*mr; vec3 s=c.rgb; float w=1.; float g=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2832; for(int i=1;i<36;i++){ float f=sqrt(float(i)/36.)*mr, a=float(i)*2.39996+g; vec4 t=texture(uA,vU+vec2(cos(a),sin(a))*f*uPix); float r=abs(coc(t.a))*mr; if(t.a>c.a)r=min(r,r0*2.); float m=smoothstep(f-1.,f+1.,r); s+=mix(s/w,min(t.rgb,vec3(14.)),m); w+=1.; } ud=vec4(s/w,c.a); }`),Wx=es(`uniform float uForste; vec3 h(vec2 o){vec3 c=min(texture(uA,vU+o*uPix).rgb,vec3(60.)); if(uForste>.5){float l=max(c.r,max(c.g,c.b)); c*=smoothstep(.45,1.7,l)*(1./(1.+l*.05));} return c;}
  void main(){ vec3 c=h(vec2(0.))*.125+(h(vec2(-1.,-1.))+h(vec2(1.,-1.))+h(vec2(-1.,1.))+h(vec2(1.,1.)))*.125+(h(vec2(-2.,0.))+h(vec2(2.,0.))+h(vec2(0.,-2.))+h(vec2(0.,2.)))*.0625+(h(vec2(-2.,-2.))+h(vec2(2.,-2.))+h(vec2(-2.,2.))+h(vec2(2.,2.)))*.03125; ud=vec4(c,1.); }`),Xx=es("uniform sampler2D uB; uniform float uBl; void main(){ vec3 c=vec3(0.); c+=texture(uB,vU).rgb*4.; c+=(texture(uB,vU+uPix*vec2(1.,0.)).rgb+texture(uB,vU-uPix*vec2(1.,0.)).rgb+texture(uB,vU+uPix*vec2(0.,1.)).rgb+texture(uB,vU-uPix*vec2(0.,1.)).rgb)*2.; c+=texture(uB,vU+uPix).rgb+texture(uB,vU-uPix).rgb+texture(uB,vU+uPix*vec2(1.,-1.)).rgb+texture(uB,vU+uPix*vec2(-1.,1.)).rgb; ud=vec4(texture(uA,vU).rgb+c/16.*uBl,1.); }"),qx=es(`uniform sampler2D uB; uniform float uGloed,uEksp,uMoerk,uKorn,uFroe,uSkarp,uBl; uniform vec2 uStoer;
  ${ed}
  void main(){ vec2 m=vU-.5, ca=m*dot(m,m)*.0022; vec3 c=texture(uA,vU).rgb; if(uSkarp>0.){ vec3 p=texture(uA,vU+vec2(uPix.x,0.)).rgb,q=texture(uA,vU-vec2(uPix.x,0.)).rgb,r=texture(uA,vU+vec2(0.,uPix.y)).rgb,s=texture(uA,vU-vec2(0.,uPix.y)).rgb; vec3 k=1./(1.+max(c,max(max(p,q),max(r,s)))); c=clamp(c+(c-(p+q+r+s)*.25)*uSkarp*k,min(c,min(min(p,q),min(r,s))),max(c,max(max(p,q),max(r,s)))); } c.r+=texture(uA,vU+ca).r-texture(uA,vU).r; c.b+=texture(uA,vU-ca).b-texture(uA,vU).b; c=max(c,0.); vec3 b=texture(uB,vU).rgb; c+=b*uGloed*uBl; c*=uEksp; float v=1.-uMoerk*smoothstep(.25,.95,length(m*vec2(min(1.,uStoer.x/uStoer.y*1.15),1.))*1.45); c*=v;
    float l; c=film(c,l); c+=vec3(.0015,.004,.008)*(1.-l); c=pow(sat(c),vec3(1./2.2)); float k=fract(sin(dot(gl_FragCoord.xy+uFroe*61.,vec2(12.9898,78.233)))*43758.5453)-.5; c+=k*uKorn*(1.-l*.6); ud=vec4(c,1.); }`);var Yx={u8:Uint8Array,i8:Int8Array,u16:Uint16Array,u32:Uint32Array};function Bu(i){if(typeof i!="string")return yu(i);let t=atob(i),e=t.length,n=new Uint8Array(e);for(let s=0;s<e;s++)n[s]=t.charCodeAt(s);return yu(n)}var fa=(i,t,e)=>{let[n,s,r,a,o]=t.felter[e],c=new Yx[r](s),l=c.BYTES_PER_ELEMENT,f=s/a,u=new(l===4?Uint32Array:l===2?Uint16Array:Uint8Array)(c.buffer),h=n;for(let p=0;p<a;p++){for(let x=0;x<l;x++){let M=8*x;if(x)for(let m=0,d=p;m<f;m++,d+=a)u[d]|=i[h++]<<M;else for(let m=0,d=p;m<f;m++,d+=a)u[d]=i[h++]}if(o)for(let x=1,M=p+a;x<f;x++,M+=a)u[M]+=u[M-a]}return c},di=i=>new W(...i);function id(i,t,e={}){let n=new yl({canvas:i,antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:"high-performance",preserveDrawingBuffer:!!e.gem});n.autoClear=!1,n.toneMapping=Pn,n.outputColorSpace=ms,n.debug.checkShaderErrors=!!e.fejlsoeg,n.info.autoReset=!1;let s=n.getContext(),r=Math.min(e.aniso||8,n.capabilities.getMaxAnisotropy()),a=t.meta,o=t.landmeta,c=In;s.getExtension("EXT_color_buffer_half_float"),s.getExtension("EXT_color_buffer_float"),s.getExtension("OES_texture_float_linear");let l=64,f=new Uint8Array(l**3),u=(()=>{let z=7;return()=>(z=z*16807%2147483647)/2147483647})(),h=[8,16,32].map(z=>{let Z=new Float32Array(z**3);for(let K=0;K<Z.length;K++)Z[K]=u();return[z,Z]});{let z=K=>K*K*(3-2*K),Z=0;for(let K=0;K<l;K++)for(let vt=0;vt<l;vt++)for(let xt=0;xt<l;xt++){let Wt=0,bt=0;h.forEach(([wt,qt],Jt)=>{let Bt=wt/l,Tt=xt*Bt,v=vt*Bt,E=K*Bt,V=Tt|0,O=v|0,N=E|0,at=z(Tt-V),ht=z(v-O),ct=z(E-N),At=(jt,It,ue)=>qt[ue%wt*wt*wt+It%wt*wt+jt%wt],Ut=[.62,.27,.11][Jt],Vt=(jt,It,ue)=>jt+(It-jt)*ue;Wt+=Ut*Vt(Vt(Vt(At(V,O,N),At(V+1,O,N),at),Vt(At(V,O+1,N),At(V+1,O+1,N),at),ht),Vt(Vt(At(V,O,N+1),At(V+1,O,N+1),at),Vt(At(V,O+1,N+1),At(V+1,O+1,N+1),at),ht),ct),bt+=Ut}),f[Z++]=Math.max(0,Math.min(255,((Wt/bt-.5)*1.75+.5)*255))}}let p=new gs(f,l,l,l);Object.assign(p,{format:Jr,type:tn,minFilter:Wn,magFilter:Ue,wrapS:wi,wrapT:wi,wrapR:wi,generateMipmaps:!0,unpackAlignment:1,needsUpdate:!0});let x=new gs(fa(t.bin,a,"luft"),...a.tn);Object.assign(x,{format:un,type:tn,minFilter:Ue,magFilter:Ue,unpackAlignment:1,needsUpdate:!0});let M={};for(let z in t.tex){let Z=M[z]=new ln(t.tex[z]);Z.colorSpace=/_n$|land/.test(z)?"":pn,Z.wrapS=Z.wrapT=/blad|graes|gran|land/.test(z)?zn:wi,Z.anisotropy=/blad|graes|gran/.test(z)?1:r,Z.minFilter=z==="land"?Ue:Wn,Z.generateMipmaps=z!=="land",Z.flipY=!0,Z.premultiplyAlpha=!1,Z.needsUpdate=!0}let m=di(a.lo),d=di(a.hi).sub(m),T=di(o.lo),P=di(o.hi).sub(T),y={uTid:0,uFront:999,uKlip:0,uVand:o.vand,uMaane:di(a.maane),uMaaneF:new W(.4,.54,.8),uSol:di(o.sol),uKam:new W,uLo:m,uDim:d,uStyrke:new Ae(1,1,1,1),uG:[di([2.1,.66,.13]),di([.55,1.18,1.62]),di([2,1,.24]),di([1.75,1.22,.42])],uValgt:new Ae(0,0,0,0),uFri:new Ae(0,0,0,0),uFriS:0,uFriA:1,uValgtF:new W(1,.9,.7),uStoej:p,uAare:1,uLyst:1,uSkin:1.65,uBladSk:1,uNordlys:1,uPx:.001,uPV:new he,uPVi:new he,uBLo:T,uBDim:P,uBark:M.bark_c,uBarkN:M.bark_n,uMos:M.mos,uKl:M.klippe_c,uKlN:M.klippe_n,uBlad:M.blad,uGraes:M.graes,uGran:M.gran,uSpejl:null,uSpejlM:new he,uHarSpejl:1,uSkridt:22,uLuft:x,uFroe:0,uTaethed:1,uFokus:50,uBlaende:0,uLand:null,uLandSt:o.st,uGloed:.075,uEksp:1,uMoerk:.42,uKorn:.028,uStoer:new oe};for(let z in y)y[z]={value:y[z]};let b=z=>z.replace(/^\s*#version 300 es\s*/,""),S=(z,Z={})=>new ar({glslVersion:sa,vertexShader:b(z.vs||Fu),fragmentShader:b(z.fs),uniforms:Object.assign({},y,Z.uniforms),side:Hn,...Z.valg}),C={blending:$r,blendEquation:ui,blendSrc:ys,blendDst:ys,blendSrcAlpha:Eo,blendDstAlpha:ys,transparent:!0,depthWrite:!1},_=new vs,A=new vs,R={};_.matrixWorldAutoUpdate=!1;let L=(z,Z,K,vt=t.bin,xt=a)=>new Ge(fa(vt,xt,Z),xt.felter[Z][3],K),G=(z,Z,K=t.bin,vt=a)=>new xn(fa(K,vt,z),vt.felter[z][3],Z),B=(z,Z,K,vt=0)=>{let xt=new cn(Z,K);return xt.frustumCulled=!1,xt.matrixAutoUpdate=!1,xt.renderOrder=vt,_.add(xt),R[z]=xt,xt},U=(z,Z)=>{let K=new qr;return K.setAttribute("kort",new Ge(new Float32Array(z),3)),K.setIndex(Z),K},X=()=>U([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],[0,1,2,0,2,3]);B("himmel",X(),S(Cu,{valg:{depthWrite:!1}}),7).geometry.instanceCount=1;let k=new qe;k.setAttribute("pos",L("pos","m_pos",!0,t.land,o)),k.setIndex(L("","m_i",!1,t.land,o)),B("bjerge",k,S(Pu),5);{let z=new qe;z.setAttribute("pos",k.attributes.pos),z.setIndex(L("","m_s2",!1,t.land,o)),B("bjergeS",z,R.bjerge.material,5).visible=!1}k=U([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],[0,1,2,0,2,3]),k.setAttribute("pos",G("gr_pos",!0,t.land,o)),k.setAttribute("a",G("gr_a",!0,t.land,o)),B("graner",k,S(Iu),4),k=new qe;for(let[z,Z,K]of[["pos","k_pos",1],["nor","k_n",1],["lys","k_l",1],["ret","k_d",1],["sk","k_s",1]])k.setAttribute(z,L("",Z,!!K));k.setIndex(L("","k_i",!1)),B("klippe",k,S(Su),1);{let z=new qe;for(let Z in k.attributes)z.setAttribute(Z,k.attributes[Z]);z.setIndex(L("","k_s2",!1)),B("klippeS",z,R.klippe.material,1).visible=!1}k=new qe;for(let[z,Z,K]of[["pos","t_pos",1],["uv","t_uv",0],["nor","t_n",1],["lys","t_l",1],["ret","t_d",1],["sk","t_s",1],["vej","t_v",0]])k.setAttribute(z,L("",Z,!!K));let q=fa(t.bin,a,"t_i"),it=(z,Z,K,vt)=>{let xt=[],Wt=Z/6,bt=qt=>{let Jt=q[qt*6];for(let Bt=1;Bt<6;Bt++)Jt=Math.min(Jt,q[qt*6+Bt]);return Jt},wt=z/6;for(;wt<Wt;){let qt=bt(wt),Jt=0;for(let N=0;N<6;N++)Jt=Math.max(Jt,q[wt*6+N]);let Bt=Jt-qt-1,Tt=Bt-1,v=[],E=[],V=Tt>5?Math.min(vt,Tt/3|0):1,O=1;for(;wt+O*Tt<Wt&&bt(wt+O*Tt)===qt+O*Bt;)O++;for(let N=0;N<O;N+=K)v.push(N);v.push(O);for(let N=0;N<Tt;N+=V)E.push(N);E.push(Tt);for(let N=0;N+1<v.length;N++)for(let at=0;at+1<E.length;at++){let ht=qt+v[N]*Bt,ct=qt+v[N+1]*Bt;xt.push(ht+E[at],ht+E[at+1],ct+E[at],ht+E[at+1],ct+E[at+1],ct+E[at])}wt+=O*Tt}return xt},Y=it(0,a.tyk,2,2),et=it(a.tyk,q.length,2,2),st=it(0,a.tyk,4,4),Nt=new Uint32Array(q.length+Y.length+et.length+st.length);Nt.set(q),Nt.set(Y,q.length),Nt.set(et,q.length+Y.length),Nt.set(st,q.length+Y.length+et.length);let Lt=[[0,q.length],[q.length,Y.length+et.length],[q.length,Y.length],[q.length+Y.length+et.length,st.length]];k.setIndex(new Ge(Nt,1)),B("trae",k,S(Mu),0);let ge=z=>R.trae.geometry.setDrawRange(...Lt[z]),$t=[];{let z=[["pos","b_pos"],["akse","b_a"],["side","b_t"],["nor","b_n"],["lys","b_l"],["ret","b_d"],["sk","b_s"]].map(([vt,xt])=>[vt,fa(t.bin,a,xt),a.felter[xt][3]]),Z=S(bu),K=z[0][1];a.felt.forEach(([vt,xt],Wt)=>{if(!xt)return;let bt=U([-.5,0,0,0,0,0,.5,0,0,-.5,1,0,0,1,0,.5,1,0],[0,1,4,0,4,3,1,2,5,1,5,4,0,2,5,0,5,3]);bt.setDrawRange(0,12);let wt=[1e9,1e9,1e9],qt=[-1e9,-1e9,-1e9];for(let[at,ht,ct]of z)bt.setAttribute(at,new xn(ht.subarray(vt*ct,(vt+xt)*ct),ct,!0));for(let at=vt;at<vt+xt;at++)for(let ht=0;ht<3;ht++){let ct=K[at*3+ht];ct<wt[ht]&&(wt[ht]=ct),ct>qt[ht]&&(qt[ht]=ct)}let Jt=at=>[wt[at],qt[at]].map(ht=>m.getComponent(at)+ht/65535*d.getComponent(at)),Bt=Jt(0),Tt=Jt(1),v=Jt(2),E=new W((Bt[0]+Bt[1])/2,(Tt[0]+Tt[1])/2,(v[0]+v[1])/2);bt.boundingSphere=new qi(E,Math.hypot(Bt[1]-Bt[0],Tt[1]-Tt[0],v[1]-v[0])/2+2.6);let V=B("blade"+Wt,bt,Z,2);V.frustumCulled=!0;let O=Wt/3|0,N=O*Math.PI/4;$t.push({o:V,c:xt,sx:Math.sin(N),cz:Math.cos(N),mid:E})})}let ie=(z,Z)=>{let K=Z.x,vt=Z.z,xt=Math.hypot(K,vt)||1,Wt=Math.min(1,Math.max(0,(xt-55)/40));$t.forEach(bt=>{let wt=(bt.sx*K+bt.cz*vt)/xt;wt=Math.min(1,Math.max(0,(wt+.8)/.9)),wt=wt*wt*(3-2*wt);let qt=1-Wt*.64*(1-wt);bt.o.geometry.instanceCount=Math.max(1,Math.round(bt.c*z*qt)),bt.d=bt.mid.distanceTo(Z)}),$t.sort((bt,wt)=>bt.d-wt.d).forEach((bt,wt)=>{bt.o.renderOrder=2+wt*.01})},j=z=>{for(let Z of $t)z?Z.o.geometry.setDrawRange(12,6):Z.o.geometry.setDrawRange(0,12)};k=U([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0,-.5,0,1,.5,0,1,.5,1,1,-.5,1,1],[0,1,2,0,2,3,4,5,6,4,6,7]),k.setAttribute("pos",G("g_pos",!0)),k.setAttribute("a",G("g_a",!0)),k.setAttribute("lys",G("g_l",!0));let nt=k.instanceCount=a.felter.g_pos[1]/3;B("graes",k,S(wu),3);let yt=Object.keys(a.kugler),kt=new Float32Array(yt.length*4),St=new Float32Array(yt.length*4);yt.forEach((z,Z)=>{kt.set(a.kugler[z],Z*4),St.set([t.gruppe(z),Z*1.7,0,0],Z*4)});let Zt=new xn(St,4),Ie=new Float32Array(yt.length*4).map((z,Z)=>Z%4===3?1:0),Qt=new xn(Ie,4);for(let[z,Z,K,vt]of[["kugler",Au,1,{}],["glorier",Eu,20,C]])k=X(),k.setAttribute("kg",new xn(kt,4)),k.setAttribute("kd",Zt),k.setAttribute("kq",Qt),k.instanceCount=yt.length,B(z,k,S(Z,{valg:vt}),K);{let z=[],Z=[];for(let bt=0;bt<6;bt++){let wt=bt*Math.PI/3;z.push(Math.cos(wt),Math.sin(wt),0,Math.cos(wt)*.92,Math.sin(wt)*.92,.76)}z.push(0,0,1);for(let bt=0;bt<6;bt++){let wt=bt*2,qt=(bt+1)%6*2;Z.push(wt,qt,qt+1,wt,qt+1,wt+1,wt+1,qt+1,12)}k=U(z,Z);let K=a.krystal,vt=new Float32Array(K.length*4),xt=new Float32Array(K.length*4),Wt=new Float32Array(K.length);K.forEach((bt,wt)=>{vt.set([bt[0],bt[1],bt[2],bt[6]],wt*4),xt.set([bt[3],bt[4],bt[5],bt[7]],wt*4),Wt[wt]=bt[8]}),k.setAttribute("a",new xn(vt,4)),k.setAttribute("b",new xn(xt,4)),k.setAttribute("c",new xn(Wt,1)),k.instanceCount=K.length,B("krystaller",k,S(Tu),1)}B("vand",X(),S(Lu),6).geometry.instanceCount=1;{let Z=new Float32Array(3600),K=new Float32Array(900*4);for(let xt=0;xt<900;xt++){let Wt=u(),bt=u()*6.283,wt,qt;Wt<.52?(wt=12+u()*48,qt=(.55+.62*u())*24*Math.sqrt(Math.max(.05,1-((wt-32)/31)**2))):Wt<.78?(wt=.6+u()*7,qt=4+u()*17):(wt=o.vand+.8+u()*20,qt=17.5+u()*9),Z.set([Math.sin(bt)*qt,wt,Math.cos(bt)*qt,.035+.05*u()**2],xt*4),K.set([.35+u()*.5,u(),u(),0],xt*4)}k=X(),k.setAttribute("a",new xn(Z,4)),k.setAttribute("b",new xn(K,4)),k.instanceCount=900,B("gnister",k,S(Nu,{valg:C}),21).visible=!1;let vt=new cn(k,S(Uu,{uniforms:{uDyb:{value:null}},valg:{blending:$r,blendEquation:ui,blendSrc:Co,blendDst:ys,transparent:!0,depthTest:!1,depthWrite:!1}}));vt.frustumCulled=!1,vt.matrixAutoUpdate=!1,A.add(vt),A.matrixWorldAutoUpdate=!1,R.over=vt}let se=26,te=96,ne=new Float32Array(se*te*2*3),Te=new Float32Array(se*te*2*3),ze=new Float32Array(se*te*2*4),Je=[];for(let z=0;z<se;z++)for(let Z=0;Z<te-1;Z++){let K=(z*te+Z)*2;Je.push(K,K+1,K+2,K+1,K+3,K+2)}k=new qe,k.setAttribute("p",new Ge(ne,3)),k.setAttribute("t",new Ge(Te,3)),k.setAttribute("s",new Ge(ze,4)),k.setIndex(Je),y.uFrem={value:1},y.uVejSt={value:1};let Ee=Object.values(a.kugler).sort((z,Z)=>Z[3]-z[3]).slice(0,24),Se=[0,0,0];y.uStore={value:Ee.map(z=>new Ae(z[0],z[1],z[2],z[3]))},B("ruter",k,S(Du,{valg:{...C,depthTest:!1}}),22).visible=!1;let D=z=>{let Z=R.ruter,K=Z.geometry.attributes;Z.visible=z.length>0,z=z.slice(0,se),z.forEach((vt,xt)=>{let Wt=vt.p,bt=[0];for(let Bt=1;Bt<Wt.length;Bt++)bt.push(bt[Bt-1]+Math.hypot(Wt[Bt][0]-Wt[Bt-1][0],Wt[Bt][1]-Wt[Bt-1][1],Wt[Bt][2]-Wt[Bt-1][2]));let wt=bt[bt.length-1],qt=Bt=>{let Tt=1;for(;Tt<bt.length-1&&bt[Tt]<Bt;)Tt++;let v=Math.max(0,Math.min(1,(Bt-bt[Tt-1])/Math.max(1e-4,bt[Tt]-bt[Tt-1])));return[0,1,2].map(E=>Wt[Tt-1][E]+(Wt[Tt][E]-Wt[Tt-1][E])*v)},Jt=Array.from({length:te},(Bt,Tt)=>qt(Tt/(te-1)*wt));for(let Bt=0;Bt<9;Bt++)Jt=Jt.map((Tt,v)=>v&&v<te-1?[0,1,2].map(E=>Tt[E]*.5+(Jt[v-1][E]+Jt[v+1][E])*.25):Tt);for(let Bt=0;Bt<te;Bt++){let Tt=Bt/(te-1)*wt,v=Jt[Bt],E=Jt[Math.min(te-1,Bt+1)],V=Jt[Math.max(0,Bt-1)],O=[E[0]-V[0],E[1]-V[1],E[2]-V[2]];for(let N of[0,1]){let at=(xt*te+Bt)*2+N;ne.set(v,at*3),Te.set(O,at*3),ze.set([N*2-1,Tt,wt,vt.c+(vt.ind?4:0)],at*4)}}}),K.p.needsUpdate=K.t.needsUpdate=K.s.needsUpdate=!0,Z.geometry.setDrawRange(0,z.length*(te-1)*6)},He=new vs,ve=new _s,w=new cn((()=>{let z=new qe;return z.setAttribute("kort",new Ge(new Float32Array([-.5,-.5,0,1.5,-.5,0,-.5,1.5,0]),3)),z.setIndex([0,1,2]),z})());w.frustumCulled=!1,He.add(w);let g={},F=z=>({value:z});for(let z of["taage","sloer","taageUd","taa","dof","ned","op","slut"])g[z]=S({fs:Ou[z]},{uniforms:{uA:F(null),uB:F(null),uT:F(null),uH:F(null),uPix:F(new oe),uHPix:F(new oe),uForste:F(0),uBl:F(1),uSkarp:F(0),uAlfa:F(1),uPVn:F(new he),uPVf:F(new he),uKamF:F(new W),uTidF:F(0)},valg:{depthTest:!1,depthWrite:!1}});let H=(z,Z,K)=>{for(let vt in K){let xt=z.uniforms[vt];Array.isArray(K[vt])?xt.value.set(...K[vt]):xt.value=K[vt]}w.material=z,n.setRenderTarget(Z),n.clear(!0,!1,!1),n.render(He,ve)},$=(z,Z,K={})=>new Qe(Math.max(1,Math.round(z)),Math.max(1,Math.round(Z)),{type:c,format:un,minFilter:Ue,magFilter:Ue,depthBuffer:!1,generateMipmaps:!1,...K});{let z=t.tex.land.width/2,Z=new Qe(z,z,{type:tn,format:un,minFilter:Wn,magFilter:Ue,generateMipmaps:!0,depthBuffer:!1,anisotropy:r}),K=S({fs:Ru.fs},{uniforms:{uA:{value:M.land}},valg:{depthTest:!1,depthWrite:!1}});w.material=K,n.setRenderTarget(Z),n.render(He,ve),n.setRenderTarget(null),y.uLand.value=Z.texture,M.land.dispose(),K.dispose()}let ut=0,pt=0,J=null,Q=null,lt={S:null,M:new he},Et={ms:0,spejl:.5,taage:.5,blade:1,graes:1},mt={px:.6,ms:0,taage:.34},ot=new je(34,1,.3,6e3),Ct=new je;Ct.matrixAutoUpdate=!1,Ct.matrixWorldAutoUpdate=!1;let Ot=null,Ht=[],I=0,ft=0,tt=new he,gt=new he,Mt=new W,rt=[1,2,3,4,5,6,7,8].map(z=>[2,3].map(Z=>{let K=1,vt=0,xt=z;for(;xt;)K/=Z,vt+=K*(xt%Z),xt=xt/Z|0;return vt-.5})),Dt=z=>{if(z)for(let Z of[z.A,z.B,z.C,z.T,z.T2,...z.H,...z.Q.flat()])Z&&(Z===Ot?Ht.push(Z):Z.dispose())},Pt=[1,1,.85,.561,.258,.0774,.0139],be=z=>{if(z>=6)return Pt[6]*.15**(z-6);let Z=z|0;return Pt[Z]*(Pt[Z+1]/Pt[Z])**(z-Z)},fe=(z,Z,K,vt)=>{z=Math.max(2,Math.round(z)),Z=Math.max(2,Math.round(Z));let xt={w:z,h:Z,k:K,A:$(z,Z,{depthBuffer:!0,samples:K.ms}),B:$(z,Z),C:vt?$(z,Z):null,H:[$(z,Z),$(z,Z)],T:$(z*K.taage,Z*K.taage),T2:$(z*K.taage,Z*K.taage),Q:[],bl:[]},Wt=z/2,bt=Z/2;for(let Jt=0;Jt<7&&Math.min(Wt,bt)>6;Jt++)xt.Q.push([$(Wt,bt),$(Wt,bt)]),Wt/=2,bt/=2;let wt=Math.max(0,Math.log2((re.href||Z)/Z)),qt=xt.Q.map((Jt,Bt)=>be(Bt+wt));qt[0]=Pt.reduce((Jt,Bt)=>Jt+Bt)-qt.slice(1).reduce((Jt,Bt)=>Jt+Bt,0),xt.gl=qt[0];for(let Jt=0;Jt+1<qt.length;Jt++)xt.bl.push(qt[Jt+1]/qt[Jt]);return xt};function An(z,Z){let K=JSON.stringify([z,Z,Et,re.href,re.dyb]);(!J||J.navn!==K)&&(Dt(J),J=fe(z,Z,{...Et},re.dyb),J.navn=K,ut=z,pt=Z,lt.S&&lt.S.dispose(),lt.S=Et.spejl?$(z*Et.spejl,Z*Et.spejl,{depthBuffer:!0}):null,n.setPixelRatio(1),n.setSize(z,Z,!1),y.uStoer.value.set(z,Z),ot.aspect=z/Z,ot.updateProjectionMatrix());let vt=JSON.stringify([z,Z,mt,re.href]);re.brugHurtig&&(!Q||Q.navn!==vt)&&(Dt(Q),Q=fe(z*mt.px,Z*mt.px,{...mt},!1),Q.navn=vt)}let re={U:y,R:n,ruter:D,kam:ot,dele:R,kv:Et,kvH:mt,K:yt,kd:St,kdA:Zt,kq:Ie,kqA:Qt,tex:M,fri:null,stoerrelse:An,finhed:0,brugHurtig:!1,taa:!0,dyb:!0,href:0,alfa:.09,soe:lt,glem:()=>{ft=0}},wr=$(4,4),Ta=new he,ls=new he,Ar=new he().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),Ea=z=>{y.uKam.value.setFromMatrixPosition(z.matrixWorld),ls.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),y.uPV.value.copy(ls),y.uPVi.value.copy(ls).invert()};re.tegn=(z,Z)=>{let K=Z&&Q?Q:J,vt=y.uTid.value;y.uTid.value=z,y.uFroe.value=y.uFriS.value=z*7.13%1;{let Tt=re.fri,v=y.uFri.value;Tt&&Tt[4]>0?(re.vindI(Se,Tt[0],Tt[1]+Tt[3],Tt[2]),v.set(Se[0],Se[1]-Tt[3],Se[2],Tt[3]),y.uFriA.value=Tt[4]):v.w=0}if(R.ruter.visible)for(let Tt=0;Tt<Ee.length;Tt++){let v=Ee[Tt];re.vindI(Se,v[0],v[1]+v[3],v[2]),y.uStore.value[Tt].set(Se[0],Se[1]-v[3],Se[2],v[3])}tt.multiplyMatrices(ot.projectionMatrix,ot.matrixWorldInverse);let xt=ot.projectionMatrix.elements,Wt=xt[8],bt=xt[9];if(re.taa){let Tt=rt[I++%8];xt[8]+=2*Tt[0]/K.w,xt[9]+=2*Tt[1]/K.h}if(lt.S&&re.saeVises()){let Tt=y.uVand.value;Ta.set(1,0,0,0,0,-1,0,2*Tt,0,0,1,0,0,0,0,1),Ct.matrixWorld.multiplyMatrices(Ta,ot.matrixWorld),Ct.matrixWorldInverse.copy(Ct.matrixWorld).invert(),Ct.projectionMatrix.copy(ot.projectionMatrix),Ct.projectionMatrixInverse.copy(ot.projectionMatrixInverse),Ea(Ct),lt.M.multiplyMatrices(Ar,ls),y.uKlip.value=1;let v=R.ruter.visible,E=V=>{R.vand.visible=R.graes.visible=R.klippe.visible=R.bjerge.visible=R.krystaller.visible=!V,R.klippeS.visible=R.bjergeS.visible=R.gnister.visible=V,R.ruter.visible=V?!1:v};E(!0),ge(3),ie(Et.blade*.3,ot.position),j(!0),y.uBladSk.value=1.35,y.uSpejl.value=null,n.setRenderTarget(lt.S),n.clear(),n.render(_,Ct),y.uKlip.value=0,E(!1),j(!1)}y.uHarSpejl.value=lt.S?1:0,y.uSpejl.value=lt.S?lt.S.texture:wr.texture,y.uSpejlM.value.copy(lt.M),y.uBladSk.value=Math.min(1.35,Et.blade**-.36),ge(re.finhed),ie(Et.blade,ot.position),Ea(ot),n.setRenderTarget(K.A),n.clear(),n.render(_,ot),K.k.ms||s.invalidateFramebuffer(s.FRAMEBUFFER,[s.DEPTH_ATTACHMENT]),xt[8]=Wt,xt[9]=bt,H(g.taage,K.T,{uA:K.A.texture}),H(g.sloer,K.T2,{uA:K.T.texture,uPix:[1/K.T.width,1/K.T.height]}),H(g.taageUd,K.B,{uA:K.A.texture,uT:K.T2.texture});let wt=K.B;if(re.taa){let Tt=K.H[0]===Ot?K.H[1]:K.H[0],v=Ot&&ft?Ot:null;for(ft=v?ft+1:1,H(g.taa,Tt,{uA:K.B.texture,uH:v?v.texture:wr.texture,uHPix:v?[1/v.width,1/v.height]:[1,1],uPix:[1/K.w,1/K.h],uPVn:tt,uPVf:gt,uKamF:Mt,uTidF:vt,uAlfa:v?Math.max(re.alfa,1/ft):1}),Ot=wt=Tt;Ht.length;)Ht.pop().dispose();gt.copy(tt),Mt.copy(y.uKam.value)}K.C&&y.uBlaende.value>.02&&(H(g.dof,K.C,{uA:wt.texture,uPix:[1/K.w,1/K.h]}),wt=K.C);let qt=wt;K.Q.forEach((Tt,v)=>{H(g.ned,Tt[0],{uA:qt.texture,uPix:[1/qt.width,1/qt.height],uForste:v?0:1}),qt=Tt[0]});let Jt=K.Q[K.Q.length-1][0];for(let Tt=K.Q.length-2;Tt>=0;Tt--)H(g.op,K.Q[Tt][1],{uA:K.Q[Tt][0].texture,uB:Jt.texture,uPix:[1/Jt.width,1/Jt.height],uBl:K.bl[Tt]}),Jt=K.Q[Tt][1];H(g.slut,null,{uA:wt.texture,uB:Jt.texture,uPix:[1/K.w,1/K.h],uBl:K.gl,uSkarp:re.taa?K===Q?.55:.35:0});let Bt=y.uPx.value;y.uPx.value*=K.h/pt,R.over.material.uniforms.uDyb.value=wt.texture,n.render(A,ot),y.uPx.value=Bt},re.varm=z=>{let Z=y.uBlaende.value;R.ruter.visible=!0,z&&(y.uBlaende.value=.4),re.tegn(20,!0),re.tegn(20,!1),R.ruter.visible=!1,y.uBlaende.value=Z,ft=0},re.saeVises=()=>{let z=ot.matrixWorld.elements,Z=Math.asin(Math.max(-1,Math.min(1,-z[9]))),K=ot.fov*Math.PI/360+.06;return Z-K<Math.atan2(4,900)};let Ca=new he;re.projI=(z,Z,K)=>{let vt=Ca.multiplyMatrices(ot.projectionMatrix,ot.matrixWorldInverse).elements,xt=z[0],Wt=z[1],bt=z[2],wt=1/(vt[3]*xt+vt[7]*Wt+vt[11]*bt+vt[15]),qt=(vt[0]*xt+vt[4]*Wt+vt[8]*bt+vt[12])*wt,Jt=(vt[1]*xt+vt[5]*Wt+vt[9]*bt+vt[13])*wt;z[2]=wt>0?(vt[2]*xt+vt[6]*Wt+vt[10]*bt+vt[14])*wt:9,z[0]=(qt*.5+.5)*Z,z[1]=(.5-Jt*.5)*K};let Bs=(z,Z,K)=>(K=Math.min(1,Math.max(0,(K-z)/(Z-z))),K*K*(3-2*K)),sn=Math.sin;re.vindI=(z,Z,K,vt)=>{let xt=y.uTid.value,Wt=Bs(4,62,K),bt=Bs(2,30,K)*Bs(1.5,16,Math.hypot(Z,vt)+Math.max(0,K-34))*(.55+.45*sn(Z*.031+vt*.02-xt*.33)),wt=.6*sn(xt*.55)+.3*sn(xt*.93+1.3)+.12*sn(xt*1.71+4),qt=.6*sn(xt*.47+2)+.4*sn(xt*.81+.5);z[0]=Z+Wt*Wt*1.15*wt+bt*.42*sn(Z*.11+vt*.07-xt*1.25),z[1]=K+bt*.28*sn(Z*.17+vt*.13+xt*1.05),z[2]=vt+Wt*Wt*.55*qt+bt*.34*Math.cos(vt*.1+K*.07+xt*.9)};let Ui=new W;return re.proj=(z,Z,K)=>(Ui.set(...z).project(ot),[(Ui.x*.5+.5)*Z,(.5-Ui.y*.5)*K,Ui.z]),re.vindVed=z=>{let Z=[0,0,0];return re.vindI(Z,z[0],z[1],z[2]),Z},re.stop=()=>{Ot=null,Dt(J),Dt(Q),lt.S&&lt.S.dispose(),Ht.forEach(z=>z.dispose()),wr.dispose(),n.dispose()},re}var Vu=[5.9,60.8],sd=[[.4,6,"MP Materials","45 mia. kr.","Her begynder det"],[7,12.8,"Miner og materialer","2,4 % af v\xE6rdien","men alt andet st\xE5r oven p\xE5 dem"],[14,19.8,"Maskiner","1 firma","i verden laver EUV-maskiner: ASML"],[25.6,31.4,"TSMC","74 %","af verdens chips p\xE5 bestilling"],[32.4,38.2,"NVIDIA","23.703 mia. kr.","har flest aftaler i tr\xE6et: 13 af 55"],[39.4,45.2,"Str\xF8m og datacentre","950 TWh","i 2030, mod 485 i 2025"],[48.8,54.4,"Skyselskaber","730 mia. $","investerer de fire st\xF8rste ca. i 2026"],[55,60.6,"Apple","34.705 mia. kr.","778 gange s\xE5 stor som MP Materials"]],$x=(i,t=0,e=1)=>Math.max(t,Math.min(e,i)),zu=Math.PI/180;function Kx(i,t){let e=t.MP,n=i?98:86,s=(o,c)=>[Math.atan2(o,c)/zu,Math.hypot(o,c)],r=s(e[0]+1.1,e[2]+3.9),a=s(e[0]+.5,e[2]+5.6);return[[0,r[0],r[1],e[1]+.1,e[0]-.05,e[1]+.62,e[2],40,.55,-17.9],[5.2,a[0],a[1],e[1]+.5,e[0],e[1]+1.15,e[2]-.2,40,.45,-17.7],[8.6,11,n*.58,-11,-3.2,-12,6,41,.1,-4],[12.4,60,n*.95,-4,-.6,-8,0,42,0,14],[19.2,184,n,4,0,-2.5,0,42,0,21],[26,310,n,13,0,4,0,42,0,30],[30,366,n*.92,19,0,10.5,0,42,0,38],[36.4,420,n*.92,28,0,19.5,0,42,0,55],[41.6,498,n,41,0,33,0,42,0,68],[49,634,n*.98,48,0,38,0,42,0,75],[54,696,n*.88,54,0,43,0,42,0,79],[58.4,727,n*.68,58,0,48,1.5,41,0,83],[64.2,712.6,145.5,10.6,0,22.6,0,42,0,90],[66+1.5,714.2,145.2,10.3,0,22.6,0,42,0,90]]}function Zx(i,t){let e=i.length,n=[],s=[],r=[];for(let a=0;a<e-1;a++)n[a]=i[a+1]-i[a],s[a]=(t[a+1]-t[a])/n[a];r[0]=0,r[e-1]=s[e-2];for(let a=1;a<e-1;a++)if(s[a-1]*s[a]<=0)r[a]=0;else{let o=2*n[a]+n[a-1],c=n[a]+2*n[a-1];r[a]=(o+c)/(o/s[a-1]+c/s[a])}return a=>{let o=0;for(;o<e-2&&a>=i[o+1];)o++;let c=$x((a-i[o])/n[o]),l=c*c,f=l*c;return(2*f-3*l+1)*t[o]+(f-2*l+c)*n[o]*r[o]+(-2*f+3*l)*t[o+1]+(f-l)*n[o]*r[o+1]}}var ku={};function rd(i,t,e){let n=t?"h":"b";if(!ku[n]){let p=Kx(t,e),x=p.map(M=>M[0]);ku[n]=p[0].slice(1).map((M,m)=>Zx(x,p.map(d=>d[m+1])))}let[s,r,a,o,c,l,f,u,h]=ku[n].map(p=>p(Math.max(0,i)));return{pos:[Math.sin(s*zu)*r,a,Math.cos(s*zu)*r],maal:[o,c,l],fov:f,bl:u,front:h}}var Ft=i=>document.querySelector(i),Oe=JSON.parse(Ft("#data").textContent),Fs=Oe.s,bn={};Fs.forEach(i=>bn[i.i]=i);var is=i=>i<3?0:i<7?1:i<11?2:3,sh=["#ff9a5c","#a9e4ff","#ffc766","#ffe39a"],ss=matchMedia("(prefers-reduced-motion:reduce)").matches,Ii=()=>innerWidth>=1e3,yd=document.documentElement,Vl="kr",Ll=(i,t)=>i.toLocaleString("da-DK",{minimumFractionDigits:t,maximumFractionDigits:t}),Li=(i,t=Vl)=>{let e=t==="kr"?i*Oe.dkk:i;return Ll(e,e<10?1:0)},Gl=i=>`<a href="${Oe.k[i][1]}">${Oe.k[i][0].replace(/(\S*\d\S*)$/,'<span class="nb">$1</span>')}</a>`,De=(i,t,e)=>Math.max(t,Math.min(e,i)),Qx=i=>(i=De(i,0,1),i*i*(3-2*i)),Gu=(i,t,e)=>i+(t-i)*e,t_={1:-15.6,2:-6.8,3:6.2,4:11.8,5:18.6,6:22.8,7:26.9,8:30.1,9:33.4,10:36.4,11:40.4,12:48.2,13:55.6},e_={1:.02,2:.05,3:-.1,4:.1,5:.2,6:-.05,7:-.1,8:.1,9:.05,10:-.05,11:0,12:.02,13:0},_r=Ft("#c"),Xu=Ft("#navne"),Ln=Ft("#kort"),Xt=document.body,dt=null,pi=null,Fe=0,Pe=0,le={slags:"helhed"},wn=null;var ya=0,en=999,n_=999,Tl=1,rh=0,Yt="film",fn=!1,Ts=!1,Sa=20,Hl=0,gi=Fs.map(i=>{let t=document.createElement("button");return t.type="button",t.className="n g"+is(i.l),t.innerHTML=`<b>${i.n}</b><i></i>`,t.onclick=e=>{e.stopPropagation(),(ii<9||!e.detail)&&os(i.i)},Xu.append(t),{s:i,b:t,v:t.lastChild,w:0,w2:0,op:0,paa:!1}}),i_={};gi.forEach(i=>i_[i.s.i]=i);function Md(){for(let i of gi){let t=Li(i.s.m);i.v.textContent=t,i.b.setAttribute("aria-label",`${i.s.n}, ${Oe.led[i.s.l][0]}, ${t} mia. ${Vl==="kr"?"kroner":"dollar"}`)}Xu.classList.add("maal");for(let i of gi){let t=i.b.getBoundingClientRect();i.w=t.width,i.h=t.height,i.w2=i.b.firstChild.getBoundingClientRect().width}Xu.classList.remove("maal")}var xe={az:-.15,el:0,d:176,x:0,y:18,z:0,ox:0,oy:0,fov:38,dr:0},Me={...xe},Ri={az:0,el:0,d:0,x:0,y:0,z:0,ox:0,oy:0,fov:0,dr:0},yr=1.1,ad=()=>!Ii()&&Pe<560&&Fe>Pe,ws=()=>{let i=Ii(),t=!Ln.hidden,e=t?Ln.getBoundingClientRect():null;return fn?i?{v:396,t:20,h:214,n:22}:ad()?{v:0,t:12,h:t?e.width:0,n:t?12:30}:{v:0,t:t?62:74,h:t?0:14,n:t?Math.min(Pe*.56,e.height):96}:i?{v:Math.min(Fe*.3,480),t:50,h:0,n:24}:ad()?{v:Fe*.4,t:12,h:30,n:10}:{v:0,t:Fe/Pe>.75?70:172,h:0,n:Fe/Pe>.75?90:150}},Is=()=>Fe/Pe>1?34:38;function Os(i={}){let t=ws(),e=Pe-t.t-t.n,n=Fe-t.v-t.h,s=Math.tan(Is()*Math.PI/360),r=Math.min(e/95,n/48),a=Pe/(2*s*r);return{az:-.15,el:-.095,fov:Is(),dr:.085,d:a,x:0,y:21,z:0,ox:(t.v-t.h)/2,oy:(t.t-t.n)/2,...i}}function ah(i){let t=ws(),e=Math.tan(Is()*Math.PI/360),n=Fe-t.v-t.h,s=i<3?36:i===3||i>11?34:44,r=Ii()?s:Math.min(s,34),a=De(Pe*r/(2*e*n),46,110);return{fov:Is(),dr:.03,az:e_[i],el:i<3?.07:-.03,d:a,x:0,y:t_[i],z:0,ox:Ii()?(t.v-t.h)/2:-13,oy:(t.t-t.n)/2}}function Wl(i){let t=pi.kugler[i],e=ws(),n=t[3],s=Math.atan2(t[0],t[2]),r=Pe-e.t-e.n,a=Fe-e.v-e.h,o=Math.tan(Is()*Math.PI/360),c=Math.min(a,r)*.36/Math.max(2*n,Math.min(bn[i].l<3?2.5:1.7,6.8*n)),l=Math.max(Pe/(2*o*c),n*2.6+2.2);return{fov:Is(),dr:.03,az:s*.97,el:bn[i].l<3?.03:-.1,d:l,x:t[0],y:t[1],z:t[2],ox:(e.v-e.h)/2,oy:(e.t-e.n)/2}}function ni(i,t=1.15){gn=null,Object.assign(Me,i),yr=ss?.001:t}var Sd=["az","el","d","x","y","z","ox","oy","fov","dr"];function s_(i){let t=Math.max(.02,yr),e=2/t,n=e*i,s=1/(1+n+.48*n*n+.235*n*n*n);for(let r of Sd){let a=xe[r]-Me[r];r==="az"&&(a=Math.atan2(Math.sin(a),Math.cos(a)));let o=(Ri[r]+e*a)*i;Ri[r]=(Ri[r]-e*o)*s,xe[r]=Me[r]+(a+o)*s}}function r_(i){let t=xe.az+(ss?0:xe.dr*Math.sin((i-Sa)*.11)),e=De(xe.el,-1.45,1.45),n=dt.kam,s=xe.x+xe.d*Math.sin(t)*Math.cos(e),r=xe.z+xe.d*Math.cos(t)*Math.cos(e),a=Math.max(xe.y+xe.d*Math.sin(e),dt.U.uVand.value+1.6);n.fov=xe.fov,n.position.set(s,a,r),n.lookAt(xe.x,xe.y,xe.z);let o=dt.pw/Fe;n.setViewOffset(dt.pw,dt.ph,-xe.ox*o,-xe.oy*o,dt.pw,dt.ph),n.updateMatrixWorld()}var od=0,ld=null,Mn=[0,0,0];function cd(i,t,e){let n=dt.kam,s=Pe/2/Math.tan(n.fov*Math.PI/360),r=n.position,a=le.slags==="helhed",o=le.i,c=le.med,l=a?.42:.16;for(let u of gi){let h=pi.kugler[u.s.i];dt.vindI(Mn,h[0],h[1]+h[3],h[2]),Mn[1]-=h[3];let p=r.x-Mn[0],x=r.z-Mn[2],M=Math.hypot(Mn[0],Mn[2])+.01,m=Math.hypot(p,r.y-Mn[1],x),d=h[3]*s/m,T=(p*Mn[0]+x*Mn[2])/M/(Math.hypot(p,x)+.01),P=Mn[1];dt.projI(Mn,Fe,Pe),u.x=Mn[0],u.y=Mn[1],u.r=d,u.d=m,u.synlig=Mn[2]<1&&T>(u.s.l<3?.14:l)&&u.x>-d&&u.x<Fe+d&&u.y>-d&&u.y<Pe+d&&P<en-.5}(i>=od||ld!==le)&&(od=i+(e?130:90),ld=le,a_(a,o,c,e));let f=1-Math.exp(-t*11);for(let u of gi){let h=u.vis&&u.synlig&&!(wn&&wn.fase==="moerk");h&&(u.paa?(u.ax+=(u.gx-u.ax)*f,u.ay+=(u.gy-u.ay)*f):(u.ax=u.gx,u.ay=u.gy),u.b.style.transform=`translate3d(${(u.x+u.ax).toFixed(1)}px,${(u.y+u.ay).toFixed(1)}px,0) translateX(-50%)`,u.inde!==u.i0&&(u.i0=u.inde,u.b.classList.toggle("inde",u.inde))),h!==u.paa&&(u.paa=h,u.b.classList.toggle("paa",h),u.b.tabIndex=h?0:-1)}}function a_(i,t,e,n){let s=[],r=[],a=qu;for(let u of gi){let h=u.r+(u.paa?u.r*.35+2:0);u.s.i==="MP"&&(h+=i?26:6),u.s.i===t&&(h+=1e4),e&&e.has(u.s.i)&&(h+=300),le.l===u.s.l&&(h+=90),e&&!e.has(u.s.i)&&u.s.i!==t&&(h-=200),u.v_=h,u.synlig&&s.push(u),u.vis=!1}s.sort((u,h)=>h.v_-u.v_);let o=Fe<700,c=wn?12:o?n?12:i?18:15:n?22:i?30:34,l=s.filter(u=>u.r>6),f=0;for(let u of s){if(f>=c||i&&u.r<(Fe<700?2.4:2)&&u.s.i!=="MP"||e&&u.v_<-50)break;let h=u.w,p=u.h,x=u.r,M=u.x,m=u.y,d=h/2,T=x>p/2&&Math.sqrt(x*x-p*p/4)>d-3,P=[T?[M-d,m-p/2,-14]:null,[M-d,m+x+1,0],[M-d,m-x-p,4],[M+x+4,m-p/2,5],[M-x-4-h,m-p/2,5],[M+x*.7,m+x*.55,6],[M-h-x*.7,m+x*.55,6]],y=null;for(let b=0;b<P.length;b++){let S=P[b];if(!S)continue;let C=S[0],_=S[1],A=C+h,R=_+p;if(C<5||A>Fe-5||_<4||R>Pe-4)continue;let L=S[2]-(u.k0===b?7:0),G=!1;for(let B of r)if(C<B[2]+3&&A>B[0]-3&&_<B[3]-1&&R>B[1]+1){G=!0;break}if(!G){for(let B of a)if(C<B[2]&&A>B[0]&&_<B[3]&&R>B[1]){G=!0;break}}if(!G){if(b){for(let B of l)if(B!==u){let U=De(B.x,C,A)-B.x,X=De(B.y,_+3,R-3)-B.y;if(U*U+X*X<B.r*B.r){let k=0;for(let q=0;q<5;q++)for(let it=0;it<3;it++){let Y=C+h*(.08+.21*q)-B.x,et=_+p*(.2+.3*it)-B.y;Y*Y+et*et<B.r*B.r&&k++}L+=4+k/15*(B.r>12?95:36)}}}(!y||L<y[0])&&(y=[L,b,C,_,A,R])}}!y||y[0]>(u.v_>90||x>11?70:20)||(r.push(y.slice(2)),u.k0=y[1],u.vis=!0,u.inde=y[1]===0,u.gx=y[2]+d-M,u.gy=y[3]-m,f++)}}var qu=[],Yn=()=>{if(qu=[...document.querySelectorAll("[data-fri]")].filter(i=>i.getClientRects().length&&getComputedStyle(i).visibility!=="hidden").map(i=>{let t=i.getBoundingClientRect();return[t.left-6,t.top-4,t.right+6,t.bottom+4]}),Yt==="motor"){let i=Ft(".ft").getBoundingClientRect();qu.push([i.left,i.top-16,i.right,i.bottom+40])}},bd=i=>Oe.a.filter(t=>t[0]===i),wd=i=>Oe.a.filter(t=>t[1]===i);function ud(i,t){let e=pi.veje[i],n=pi.veje[t],s=null;for(let c=0;c<e.length&&!s;c++)for(let l=0;l<n.length;l++)if(Math.hypot(e[c][0]-n[l][0],e[c][1]-n[l][1],e[c][2]-n[l][2])<.8){s=[c,l];break}let r=s?[...e.slice(0,s[0]+1),...n.slice(0,s[1]+1).reverse()]:[...e,...[...n].reverse()],a=pi.kugler,o=c=>[a[c][0],a[c][1]+a[c][3]*.96,a[c][2]];return[o(i),...r,o(t)]}function o_(i){let t=[...bd(i).map(e=>({p:ud(e[0],e[1]),c:is(bn[e[0]].l)})),...wd(i).map(e=>({p:ud(e[0],e[1]),c:is(bn[e[0]].l),ind:1}))];dt.ruter(t),Tl=ss?1.1:0,dt.U.uVejSt.value=De(3.2/Math.sqrt(t.length+1),.7,1.4)}var Mr=i=>document.querySelectorAll("#skala button").forEach(t=>t.setAttribute("aria-current",+t.dataset.l===i));function Nl(i,t){Ln.innerHTML=i,Ln.dataset.slags=t,Ln.hidden=!1,Ln.scrollTop=0,Xt.classList.add("kort"),Ln.querySelectorAll("[data-i]").forEach(n=>n.onclick=()=>os(n.dataset.i)),Ln.querySelectorAll("[data-l]").forEach(n=>n.onclick=()=>rs(+n.dataset.l));let e=Ln.querySelector(".luk");e&&(e.onclick=Cd),Yn()}var Ad='<button class="luk" type="button" aria-label="Luk"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>',El=null,oh=i=>{Xt.classList.contains("uden")||(El=i,Kl())};function os(i,t){if(!dt||Yt!=="live")return oh(()=>os(i,t));br(!0),ba();let e=bn[i],n=bd(i),s=wd(i);le={slags:"kugle",i,l:0,med:new Set([...n.map(f=>f[1]),...s.map(f=>f[0])])},Mr(e.l);let r=(f,u)=>`<li><button type="button" data-i="${f[u]}">${bn[f[u]].n}</button><br>${f[2]} <span class="lille">${Gl(f[3])}</span></li>`,a=Oe.s.find(f=>f.i==="AAPL").m/e.m,o=i==="AAPL"?"":i==="MP"?` Apple er ${Ll(a,0)} gange s\xE5 stor.`:"",c=e.k?`${e.t}, ${/nasdaq/i.test(e.b)?e.b:"b\xF8rsen i "+e.b}. Kurs ${Ll(e.k,2)} ${e.v} den ${e.d}.`:e.b||"";Nl(`${Ad}<p class="lille">${e.l}. led: <button class="ledknap" type="button" data-l="${e.l}">${Oe.led[e.l][0]}</button></p><h2>${e.n}</h2><p class="pris"><b>${Li(e.m,"kr")} mia. kr.</b><span>${Li(e.m,"usd")} mia. $</span></p><p class="lille">${c}${o}</p><p>${e.x}</p>${n.length?`<h3>Leverer til</h3><ul>${n.map(f=>r(f,1)).join("")}</ul>`:""}${s.length?`<h3>K\xF8ber fra</h3><ul>${s.map(f=>r(f,0)).join("")}</ul>`:""}${n.length+s.length?"":`<p class="lille">Ingen offentlig aftale fundet med andre i tr\xE6et.${e.l<13?` Leddet leverer videre op mod ${Oe.led[e.l+1][0].toLowerCase().replace("ai-","AI-")}.`:""}</p>`}`,"kugle"),o_(i),ni(Wl(i),t||1.25);let l=pi.kugler[i];dt.K.forEach((f,u)=>dt.kd[u*4+2]=f===i?.22:0),dt.kdA.needsUpdate=!0,dt.U.uValgt.value.set(l[0],l[1],l[2],0),rh=.5+l[3]*.5,dt.fri=[l[0],l[1],l[2],l[3],0],ql(i)}function rs(i){if(!dt||Yt!=="live")return oh(()=>rs(i));br(!0),ba(),Xl(),le={slags:"led",l:i},lh(i),ni(ah(i),1.25),Mr(i),ql("")}function lh(i,t){let[e,n,s,r,a,o]=Oe.led[i],c=Fs.filter(f=>f.l===i),l=c.reduce((f,u)=>f+u.m,0);Nl(`${Ad}<p class="lille">${i}. led af 13${o?' <span class="flask">Flaskehals</span>':""}</p><h2>${e}</h2><p>${n}</p><p class="tal">${s}</p><p>${r}. <span class="lille">${Gl(a)}</span></p>${t?"":`<p class="lille">${c.length} selskaber, tilsammen ${Li(l)} mia. ${Vl==="kr"?"kr.":"$"}</p><div class="skift"><button type="button" ${i<13?`data-l="${i+1}"`:"disabled"}>Et led op</button><button type="button" ${i>1?`data-l="${i-1}"`:"disabled"}>Et led ned</button></div>`}`,"led")}function Xl(){dt&&(dt.ruter([]),dt.K.forEach((i,t)=>dt.kd[t*4+2]=0),dt.kdA.needsUpdate=!0,rh=0,dt.U.uValgt.value.w=0)}function vi(i=1.5){ba(),Xl(),Ln.hidden=!0,Xt.classList.remove("kort"),le={slags:"helhed"},Mr(0),Yn(),dt&&ni(Os(),i),ql("")}var Yu="",ql=i=>{Yu=i;try{history.replaceState(null,"",i?"#"+i:location.pathname+location.search)}catch{}},Td=()=>{let i=decodeURIComponent(location.hash.slice(1));i!==Yu&&bn[i]?os(i):i!==Yu&&Ft("#"+CSS.escape(i||"-"))&&(Ls(),Xt.classList.remove("menu"))};addEventListener("hashchange",Td);var Ed=i=>{i.preventDefault(),dt&&(wn&&vi(1.2),Ts=!1,Nd(Math.exp(De(i.deltaY,-120,120)*.0016)))},$u=0,pa=null;function br(i){fn||!dt||(fn=!0,Ts=!!i,$u=scrollY,pa=document.activeElement,Xt.classList.remove("menu"),Xt.classList.add("udforsk"),mi.addEventListener("wheel",Ed,{passive:!1}),Ii()||(Ft("#soegfelt").hidden=!0),Yn())}function Ls(){fn&&(ba(),Xl(),Ln.hidden=!0,Xt.classList.remove("kort","udforsk","traek"),fn=!1,le={slags:"helhed"},Mr(0),ql(""),mi.removeEventListener("wheel",Ed),Ma(),Math.abs(scrollY-$u)>2&&scrollTo(0,$u),Yn(),dt&&ni(Os(),1.5),pa&&pa.focus&&!pa.closest(".n")&&pa.focus({preventScroll:!0}))}function Cd(){Ts?Ls():vi()}var gr=[[0,"MP"],[3.4,1],[7.2,2],[10.8,3],[14.6,4],[18.6,5],[22,6],[25.6,7],[28.8,8],[31.8,9],[35,10],[38.4,11],[42.6,12],[46.4,13],[50.6,"AAPL"],[54,"ud"]];function l_(){if(wn){vi();return}if(ss){rs(1);return}br(!1),Ts=!1,Xl(),wn={t0:null,fase:"moerk",p:-1},le={slags:"tur"},Ln.hidden=!0,Xt.classList.remove("kort"),Xt.classList.add("tur"),Ft("#tur").textContent="Stop turen",ni(Wl("MP"),1.7),Me.d*=1.15,Me.az=.1,Me.dr=0}function ba(){wn&&(wn=null,n_=999,en=Math.max(en,72),Xt.classList.remove("tur"),Ft("#tur").textContent="Flyv fra minen til toppen")}function c_(i,t){let e=wn;e.t0??(e.t0=i);let n=i-e.t0-2.3;if(n<0){en=Math.max(-25,Gu(en>90?70:en,-26,1-Math.exp(-t*3.2)));return}let s=0;for(;s<gr.length-1&&n>=gr[s+1][0];)s++;if(s!==e.p){e.p=s,e.fase="lys";let h=gr[s][1];if(h==="MP")Nl('<p class="lille">1. led: Miner</p><h2>MP Materials</h2><p class="tal">45 mia. kr.</p><p>Her begynder det: jordarter fra Mountain Pass i Californien.</p>',"led"),Mr(1);else if(h==="AAPL")Nl(`<p class="lille">13. led: Software og produkter</p><h2>Apple</h2><p class="tal">${Li(bn.AAPL.m,"kr")} mia. kr.</p><p>778 gange s\xE5 stor som MP Materials nede i roden.</p>`,"led");else if(h==="ud"){ba(),vi(2.6);return}else lh(h,!0),Mr(h);Me.ox=ws().v/2-ws().h/2,Me.oy=(ws().t-ws().n)/2}let r=gr[s],a=gr[Math.min(s+1,gr.length-1)],o=h=>{if(h==="ud"&&(h="AAPL"),typeof h=="string"){let x=Wl(h);return{...x,az:h==="MP"?.1:x.az,d:x.d*(h==="MP"?1.15:1.5)}}let p=ah(h);return{...p,d:p.d*.8,az:.52*Math.sin(h*1.15)}},c=o(r[1]),l=o(a[1]),f=Qx((n-r[0])/(a[0]-r[0]))*.9+.1*(n-r[0])/(a[0]-r[0]),u={};for(let h of["az","el","d","x","y","z"])u[h]=Gu(c[h],l[h],f);ni(u,.75),en=Math.max(en,Math.min(74,Gu(en,xe.y+(s<2?3:6.5),1-Math.exp(-t*1.8))))}var Es=null,Pi=null,Ul=0,Dl=0,hd=!1,Rd=[-1.35,1.38],ch=(i,t)=>{if(le.slags!=="kugle")return null;let e=null;for(let n of gi)n.synlig&&n.r>15&&Math.hypot(n.x-i,n.y-t)<Math.max(n.r*1.06,30)&&(!e||n.d<e.d)&&(e=n);return e};function Pd(i,t,e){let n=Math.hypot(t,e),s=dt.kam.matrixWorld.elements,r=dt.kq,a=(i.nr??(i.nr=dt.K.indexOf(i.s.i)))*4;if(n<.001)return;let o=n/Math.max(i.r,24)/2,c=-Math.sin(o),l=Math.cos(o),f=e/n,u=t/n,h=(s[0]*f+s[4]*u)*c,p=(s[1]*f+s[5]*u)*c,x=(s[2]*f+s[6]*u)*c,[M,m,d,T]=[r[a],r[a+1],r[a+2],r[a+3]],P=[T*h+M*l+m*x-d*p,T*p-M*x+m*l+d*h,T*x+M*p-m*h+d*l,T*l-M*h-m*p-d*x],y=Math.hypot(...P);for(let b=0;b<4;b++)r[a+b]=P[b]/y;dt.kqA.needsUpdate=!0}var nn=new Map,gn=null,As=0,Fl=0,Ol=0,va=0,ii=0,Ku=null,mi=Ft("#scene");for(let i of["pointerdown","pointerup","keydown"])addEventListener(i,kd,!0);mi.addEventListener("pointerdown",i=>{if(!(!dt||i.button>0||Yt!=="live")&&(Xt.classList.remove("menu"),Xt.classList.contains("klar")&&Xt.classList.add("brugt"),nn.set(i.pointerId,[i.clientX,i.clientY]),ii=0,Ku=[i.clientX,i.clientY,i.timeStamp],wn&&vi(1.2),gn=Pi=null,Fl=Ol=Ul=Dl=0,As=i.timeStamp,Es=nn.size===1?ch(i.clientX,i.clientY):null,nn.size===2)){let[t,e]=[...nn.values()];va=Math.hypot(t[0]-e[0],t[1]-e[1])}});mi.addEventListener("pointermove",i=>{if(!nn.has(i.pointerId)){i.pointerType==="mouse"&&dt&&i.target===_r&&(_r.style.cursor=!ch(i.clientX,i.clientY)&&Ld(i.clientX,i.clientY)?"pointer":"grab");return}let t=nn.get(i.pointerId),e=i.clientX-t[0],n=i.clientY-t[1];if(nn.set(i.pointerId,[i.clientX,i.clientY]),ii+=Math.abs(e)+Math.abs(n),nn.size===2){br(!1),Ts=!1,ii+=9;let[u,h]=[...nn.values()],p=Math.hypot(u[0]-h[0],u[1]-h[1]);va&&Nd(va/p),va=p;return}if(ii<6)return;if(!mi.hasPointerCapture(i.pointerId)){try{mi.setPointerCapture(i.pointerId)}catch{}Xt.classList.add("traek")}if(Es){let u=i.timeStamp,h=De((u-As)/1e3,.004,.1);As=u,Pd(Es,e,n),Ul+=(e/h-Ul)*.4,Dl+=(n/h-Dl)*.4,Ts=!1,hd||(hd=!0,Xt.classList.add("drejet"));return}let s=2*xe.d*Math.tan(Is()*Math.PI/360)/Pe,r=-e*(xe.d<60?.0062:.0054)*Math.min(1,900/Fe+.35),a=i.timeStamp,o=De((a-As)/1e3,.004,.1),c=le.slags==="kugle";As=a,Me.az+=r,fn&&(Ts=!1);let l=fn||i.pointerType==="mouse"||Ud(),f=l?c?n*.0052:n*s:0;c?Me.el=De(Me.el+f,...Rd):(Me.y=De(Me.y+f,-19,61),le.slags==="helhed"&&(Me.el=De(Me.el+(l?n*9e-4:0),-.105,.495)),Xt.classList.contains("roert")||(Xt.classList.add("roert"),Yn())),Fl+=(r/o-Fl)*.35,Ol+=(f/o-Ol)*.35,yr=.15});var Id=i=>{if(nn.has(i.pointerId)&&(nn.delete(i.pointerId),va=0,Es?(ii>=9&&i.timeStamp-As<70&&!ss&&(Pi={n:Es,x:De(Ul,-2600,2600),y:De(Dl,-2600,2600)}),Es=null):!nn.size&&ii>=9&&i.timeStamp-As<70&&!ss&&(gn={az:De(Fl,-4,4),y:De(Ol,-70,70)}),nn.size||Xt.classList.remove("traek"),ii<9&&Ku&&!i.target.closest(".n")&&i.timeStamp-Ku[2]<1200&&i.type==="pointerup")){let t=Ld(i.clientX,i.clientY);t?os(t.s.i):le.slags!=="helhed"&&vi()}};mi.addEventListener("pointerup",Id);mi.addEventListener("pointercancel",Id);var Ld=(i,t)=>{let e=null;for(let n of gi)if(n.synlig){let s=Math.hypot(n.x-i,n.y-t);s-Math.max(n.r,17)<0&&(!e||n.r>e.r*1.4&&s<n.r||s<e.q)&&(e=Object.assign(n,{q:s}))}return e};function Nd(i){let t=Os().d;Me.d=De(Me.d*i,le.slags==="kugle"?pi.kugler[le.i][3]*2.3+1.6:34,t*1.12),le.slags==="helhed"&&Me.d<t*.7&&(le={slags:"fri"},Me.dr=.03),yr=.25}var Cl=0,Ud=()=>!!dt&&(fn||Yt==="live"&&scrollY<40);mi.addEventListener("touchmove",i=>{Ud()&&i.cancelable&&i.preventDefault()},{passive:!1});for(let i of["pointerup","pointercancel"])mi.addEventListener(i,()=>{!fn&&ii>=9&&(Cl=performance.now())});var uh=!1,hh=!1,Dd=i=>{if(!(uh||fn)){if(scrollY!==i){setTimeout(Dd,120,scrollY);return}i>0&&i<90&&scrollTo({top:0,behavior:ss?"auto":"smooth"})}};addEventListener("touchstart",()=>{uh=!0,hh=!1},{passive:!0});addEventListener("touchmove",()=>{hh=!0},{passive:!0});for(let i of["touchend","touchcancel"])addEventListener(i,t=>{t.touches.length||(uh=!1,hh&&scrollY>0&&setTimeout(Dd,120,scrollY))},{passive:!0});addEventListener("keydown",i=>{if(i.key==="Escape"){if(Xt.classList.remove("menu"),Yt!=="live"){Kl();return}if(!fn)return;if(!Ii()&&!Ft("#soegfelt").hidden){Ma();return}Ma(),wn?vi():Ln.hidden?Ls():Cd();return}if(!fn||/INPUT/.test(document.activeElement.tagName))return;let t=le.l||(le.i?bn[le.i].l:0);i.key==="ArrowUp"?(i.preventDefault(),rs(De(t+1,1,13))):i.key==="ArrowDown"?(i.preventDefault(),rs(De(t?t-1:13,1,13))):i.key==="ArrowLeft"?(Me.az-=.3,yr=.6):i.key==="ArrowRight"&&(Me.az+=.3,yr=.6)});Ft("#skala").innerHTML=Object.keys(Oe.led).sort((i,t)=>t-i).map(i=>`<button type="button" data-l="${i}" style="--f:${sh[is(+i)]}" aria-label="${i}. led: ${Oe.led[i][0]}"><span>${Oe.led[i][0]}</span><i>${i}</i></button>`).join("");Ft("#skala").onclick=i=>{let t=i.target.closest("[data-l]");t&&rs(+t.dataset.l)};Ft("#tur").onclick=l_;Ft("#hjem").onclick=()=>vi();Ft("#luk").onclick=Ls;document.querySelectorAll("[data-udforsk]").forEach(i=>{let t=()=>{if(!dt||Yt!=="live")return oh(t);br(!1),vi(1.5)};i.onclick=t});var Ns=Ft("#soeg"),xa=Ft("#fund"),u_=()=>{Ft("#soegfelt").hidden=!1,Ns.focus()},Ma=()=>{Ii()||(Ft("#soegfelt").hidden=!0),xa.hidden=!0,Ns.value="",Ns.blur()};Ft("#findknap").onclick=()=>Ft("#soegfelt").hidden?u_():Ma();Ns.oninput=()=>{let i=Ns.value.trim().toLowerCase(),t=i?Fs.filter(e=>(e.n+" "+e.t).toLowerCase().includes(i)).sort((e,n)=>n.n.toLowerCase().startsWith(i)-e.n.toLowerCase().startsWith(i)||n.m-e.m).slice(0,6):[];xa.innerHTML=t.map(e=>`<button type="button" data-i="${e.i}">${e.n}<small>${Oe.led[e.l][0]}</small></button>`).join("")||"<p>Ikke i tr\xE6et</p>",xa.hidden=!i,xa.querySelectorAll("[data-i]").forEach(e=>e.onclick=()=>{Ma(),os(e.dataset.i)})};Ns.onkeydown=i=>{if(i.key==="Enter"){let t=xa.querySelector("[data-i]");t&&t.click()}};function h_(i){Vl=i,document.querySelectorAll("[data-enhed]").forEach(t=>t.setAttribute("aria-pressed",t.dataset.enhed===i)),document.querySelectorAll(".enh").forEach(t=>t.textContent=i==="kr"?"kr.":"$"),Md(),dh(),le.slags==="led"&&lh(le.l)}document.querySelectorAll("[data-enhed]").forEach(i=>i.onclick=()=>h_(i.dataset.enhed));var f_=Fs.reduce((i,t)=>i+t.m,0),Zu=[...Fs].sort((i,t)=>t.m-i.m),Fd=[["Alle",0],["R\xF8dder",0],["Chips",1],["Str\xF8m og netv\xE6rk",2],["Sky og produkter",3]],Rl=!1,Pl=!1,ma=0,fd=(i,t,e,n,s,r)=>`<li style="--f:${sh[is(n)]}">${r?`<button type="button" ${r}>${i}</button>`:`<b>${i}</b>`}<span class="bane"><i style="width:${t/e*100}%"></i></span><span class="v">${s}</span></li>`,fh=i=>{i.querySelectorAll("[data-i]").forEach(t=>t.onclick=()=>os(t.dataset.i)),i.querySelectorAll("[data-l]").forEach(t=>t.onclick=()=>rs(+t.dataset.l))};Ft("#halse").innerHTML=Object.keys(Oe.led).filter(i=>Oe.led[i][5]).map(i=>{let[t,,e,n,s]=Oe.led[i];return`<li style="--f:${sh[is(+i)]}"><strong>${e}</strong><div><h3>${t}</h3><p>${n}</p><p class="lille">${Gl(s)}</p></div><button class="knap svag" type="button" data-l="${i}">Se leddet i tr\xE6et</button></li>`}).join("");fh(Ft("#halse"));function dh(){let i={};Fs.forEach(n=>i[n.l]=(i[n.l]||0)+n.m);let t=Math.max(...Object.values(i));Ft("#ledliste").innerHTML=Object.keys(i).sort((n,s)=>s-n).map(n=>fd(Oe.led[n][0],i[n],t,+n,`${Li(i[n])} (${Ll(i[n]/f_*100,1)} %)`,`data-l="${n}"`)).join(""),Ft("#top10").innerHTML=[...Zu.slice(0,10),bn.MP].map(n=>fd(n.n,n.m,Zu[0].m,n.l,Li(n.m),`data-i="${n.i}"`)).join("");let e=[0,1,5,7,13,22,36,40,24,49];Ft("#aftaler").innerHTML=(Pl?Oe.a:e.map(n=>Oe.a[n])).map(n=>`<li><button class="par" type="button" data-i="${n[0]}">${bn[n[0]].n} \u2192 ${bn[n[1]].n}</button><p>${n[2]} <span class="lille">${Gl(n[3])}</span></p></li>`).join(""),[Ft("#ledliste"),Ft("#top10"),Ft("#aftaler")].forEach(fh),Yl()}function Yl(){let i=Ft("#sil").value.trim().toLowerCase(),t=Zu.filter(n=>(!ma||is(n.l)===Fd[ma][1])&&(!i||(n.n+" "+n.t+" "+Oe.led[n.l][0]).toLowerCase().includes(i))),e=Rl||i||ma;Ft("#alle").innerHTML=(e?t:t.slice(0,12)).map(n=>`<tr><td><button type="button" data-i="${n.i}">${n.n}</button></td><td>${Oe.led[n.l][0]}</td><td class="h">${Li(n.m,"kr")}</td><td class="h">${Li(n.m,"usd")}</td></tr>`).join("")||'<tr><td colspan="4">Ingen i tr\xE6et passer til din s\xF8gning.</td></tr>',Ft("#alleknap").hidden=!!(i||ma),fh(Ft("#alle"))}Ft("#dele").innerHTML=Fd.map((i,t)=>`<button type="button" data-del="${t}" aria-pressed="${!t}">${i[0]}</button>`).join("");Ft("#dele").onclick=i=>{let t=i.target.closest("[data-del]");t&&(ma=+t.dataset.del,Ft("#dele").querySelectorAll("button").forEach(e=>e.setAttribute("aria-pressed",e===t)),Yl())};Ft("#sil").oninput=Yl;Ft("#alleknap").onclick=i=>{Rl=!Rl,i.target.textContent=Rl?"Vis kun de st\xF8rste":"Vis hele listen",Yl()};Ft("#flere").onclick=i=>{Pl=!Pl,i.target.textContent=Pl?"Vis f\xE6rre":"Vis alle 55 aftaler",dh()};dh();Ft("#menuknap").onclick=()=>Ft("#menuknap").setAttribute("aria-expanded",Xt.classList.toggle("menu"));document.querySelectorAll("#top nav a").forEach(i=>i.addEventListener("click",()=>Xt.classList.remove("menu")));var Od=Ft("#forside"),d_=()=>!fn&&scrollY>Od.offsetHeight+innerHeight*.25,ns=()=>{let i=scrollY>Od.offsetHeight*.72;i!==ns.n&&(ns.n=i,Xt.classList.toggle("nede",i));let t=scrollY<40;t!==ns.o&&(ns.o=t,Xt.classList.toggle("oppe",t)),clearTimeout(ns.t),ns.t=setTimeout(Yn,140)};addEventListener("scroll",ns,{passive:!0});ns();if(window.IntersectionObserver){let i=new IntersectionObserver(t=>t.forEach(e=>{let n=Ft(`#top nav a[href="#${e.target.id}"]`);n&&n.setAttribute("aria-current",e.isIntersecting)}),{rootMargin:"-45% 0px -50% 0px"});document.querySelectorAll(".fast>section").forEach(t=>i.observe(t))}var Cs=window.__proev||{},Un=matchMedia("(pointer:coarse)").matches||innerWidth<700,Ci=(i,t,e,n,s,r)=>({still:i,fart:t,blade:e,graes:n,spejl:s,taage:r}),Rs=Un?[Ci(135e4,9e5,.62,.6,.36,.34),Ci(105e4,66e4,.52,.45,.34,.33),Ci(78e4,46e4,.42,.3,.3,.31),Ci(52e4,28e4,.32,.2,0,.3)]:[Ci(3e6,2e6,1,1,.42,.4),Ci(21e5,135e4,.8,.75,.38,.36),Ci(14e5,85e4,.62,.55,.34,.34),Ci(9e5,52e4,.46,.35,.3,.32),Ci(6e5,32e4,.34,.22,0,.3)],Sn=[0,1].map(()=>({t:Cs.trin??1,e:0,n:0,god:0,brast:Rs.map(()=>0),proev:null})),Nn=1/60,dd=!1,Bd=0;function Bl(){if(Fe=yd.clientWidth,Pe=_r.clientHeight||innerHeight,!dt)return;let i=Rs[Sn[0].t],t=Rs[Sn[1].t],e=Math.min(devicePixelRatio||1,2),n=a=>Math.min(e,Math.sqrt(a/(Fe*Pe))),s=n(Cs.px||i.still);dt.pw=Math.round(Fe*s),dt.ph=Math.round(Pe*s),dt.href=Pe*n(Cs.px||Rs[0].still),dt.dyb=!Un,Object.assign(dt.kv,{blade:t.blade,graes:t.graes,spejl:t.spejl,taage:i.taage});let r=Math.min(1,n((Cs.px||i.still)*t.fart/i.still)/s);Object.assign(dt.kvH,{px:r,taage:t.taage}),dt.brugHurtig=!0,dt.kam.clearViewOffset(),dt.stoerrelse(dt.pw,dt.ph),Yn()}var pd=i=>i>1/34&&i<1/27,wl=(i,t)=>{i.t=t;for(let e of Sn)e.n=e.god=0;Bl()};function p_(){let i=[],t=0,e=n=>{if(dt){let s=i.filter(r=>r>3).sort((r,a)=>r-a);s.length>11&&(Nn=De(s[s.length>>1]/1e3,1/144,1/30));return}t&&i.push(n-t),t=n,requestAnimationFrame(e)};requestAnimationFrame(e)}function kd(){if(!dd&&(dd=!0,Nn>1/45)){Nn=1/60;for(let i of Sn)i.n=i.god=0,i.proev=null}}var Al=0;function zd(i,t,e){if(Cs.fast||document.hidden||i<=0||i>6){Al=0;return}let n=Sn[t];if(i>.4){if(++Al<3)return;if(Al=0,Sn.some(s=>s.t<Rs.length-1)){for(let s of Sn)s.t=Math.min(Rs.length-1,s.t+2);wl(n,n.t)}return}if(Al=0,n.e+=(i-n.e)/Math.min(++n.n,t?14:18),!(n.n<(n.e>.1?8:24))){if(Nn>1/45&&n.e<1/45&&(Nn=1/60),!t&&e){n.e>Math.max(1/52,Nn*1.18)&&(Bd++,n.n=0);return}if(n.e>(t?Math.max(1/48,Nn*1.28):Un?1/25:Math.max(1/32,Nn*1.4))){let s=n.proev;if(s&&n.t-s.t>=2&&pd(s.e)&&pd(n.e)){Nn=1/30,n.proev=null;for(let r=s.t;r<n.t;r++)n.brast[r]--;return wl(n,s.t)}n.t<Rs.length-1&&(s||(n.proev={t:n.t,e:n.e}),n.brast[n.t]++,wl(n,n.t+1));return}if(n.e<(t||!Un?Math.max(1/57,Nn*1.06):1/28)?(n.god+=i,n.god>1&&(n.proev=null)):n.god=0,!e){for(let s of Sn)if(s.t>0&&s.god>3.5&&s.brast[s.t-1]<2)return wl(s,s.t-1)}}}var m_=()=>!Un&&Bd<2&&Sn[0].n>40&&Sn[0].e<Nn*1.08,md;addEventListener("resize",()=>{clearTimeout(md),md=setTimeout(()=>{if(Ii()?Ft("#soegfelt").hidden=!1:document.activeElement!==Ns&&(Ft("#soegfelt").hidden=!0),yd.clientWidth===Fe&&Math.abs(_r.clientHeight-Pe)<2){Yn();return}Bl(),dt&&Yt==="live"&&(le.slags==="helhed"?ni(Os(),.4):le.slags==="led"?ni(ah(le.l),.4):le.slags==="kugle"&&ni(Wl(le.i),.4))},120)});var Be=Ft("#film"),g_=Ft("#tekst"),as=null,Ps=!1,Ni=!1,$l=!1,Hu=0,Ju=0,v_=0,wa=()=>as!==null?as:Math.min(66,Be.currentTime||0),Vd=i=>rd(i,Pe>Fe,pi.kugler);function Gd(i){let t=Vd(i),e=t.pos[0]-t.maal[0],n=t.pos[1]-t.maal[1],s=t.pos[2]-t.maal[2],r=Math.hypot(e,n,s),a=Be.videoWidth||(Fe>Pe?16:9),o=Be.videoHeight||(Fe>Pe?9:16),c=Math.max(Fe/a,Pe/o);Object.assign(xe,{az:Math.atan2(e,s),el:Math.asin(n/r),d:r,x:t.maal[0],y:t.maal[1],z:t.maal[2],ox:0,oy:0,fov:360/Math.PI*Math.atan(Math.tan(t.fov*Math.PI/360)*Pe/c/o),dr:0}),Object.assign(Me,xe);for(let l of Sd)Ri[l]=0;en=t.front>78?999:t.front,dt.U.uBlaende.value=Un?0:t.bl,dt.U.uFokus.value=r*.985}var x_=sd.map(([i,t,e,n,s])=>{let r=document.createElement("div"),a=f=>f/66,o={opacity:0,transform:"translateY(16px)"},c={opacity:1,transform:"none"};if(r.className="ft",r.innerHTML=`<b>${e}</b><strong>${n}</strong><span>${s}</span>`,g_.append(r),!r.animate)return null;let l=r.animate([{...o,offset:0},{...o,offset:a(i),easing:"cubic-bezier(.2,.7,.3,1)"},{...c,offset:a(i+.7)},{...c,offset:a(t)},{opacity:0,transform:"none",offset:a(t+.45)},{opacity:0,transform:"none",offset:1}],{duration:66*1e3,fill:"both"});return l.pause(),l});function Hd(i,t){for(let e of x_)e&&(Math.abs((e.currentTime||0)-i*1e3)>110&&(e.currentTime=i*1e3),t&&e.playState!=="running"&&i<66-.1?e.play():!t&&e.playState==="running"&&e.pause())}function xr(i,t){if(Yt==="live"||Yt==="stille")return;Yt==="motor"&&!document.hidden&&(as=Math.min(66,as+t));let e=wa(),n=Yt==="motor"||!Be.paused&&!Be.ended&&Be.readyState>2;if(Hd(e,n),e>61.6&&Xt.classList.add("titelfrem"),E_(i,e,n),Yt==="motor"){(e>=66-.05||Ps)&&ju();return}if(Yt==="film"){xr.fra??(xr.fra=i);let s=Be.ended||e>=66-.06;dt&&(e>63.8||Ps||s)?(Yt="over",Hu=i,Ju=0,Sa=12+e,Hl=i,dt.glem()):s||Ps?Xt.classList.contains("uden")?Qu():Xt.classList.add("venter"):dt&&e<.05&&i-xr.fra>7e3&&!Ni&&Us()}else Yt==="over"&&Ju>4&&(Xt.classList.contains("live")?i-Hu>950&&ju():(Xt.classList.add("vist","live"),Hu=i))}function ju(){Yt="live",as=null,nh=!1,Xt.classList.remove("mednavne"),v_=performance.now(),Be.pause(),Xt.classList.remove("film","venter"),Xt.classList.add("vist","live","stille","klar","titelfrem"),Ft("#afspil").hidden=!0,Hd(66,!1),le={slags:"helhed"};for(let i of Sn)i.n=i.god=0;if(ni(Os(),Ps?2.3:2.9),Ps=!1,El){let i=El;El=null,i()}Yn(),setTimeout(Yn,900),setTimeout(()=>{Xt.classList.add("roert"),Yn()},9e3),Td()}function Us(){!dt||Yt!=="film"||(Yt="motor",as=0,le={slags:"film"},Sa=12,Hl=performance.now(),Be.pause(),Ft("#afspil").hidden=!0,Xt.classList.remove("venter"),Xt.classList.add("vist","stille","film"))}function __(){Xt.classList.remove("venter"),Yt==="stille"?(Sa=20,Hl=performance.now(),en=999,ju()):(Ni||$l)&&Us()}function Qu(){Xt.classList.remove("film","venter"),Xt.classList.add("klar","titelfrem"),Yt="stille"}function gd(){Xt.classList.add("uden"),Xt.classList.remove("vist"),Yt==="stille"||$l||Ni?(Xt.classList.remove("stille"),Qu()):Yt!=="film"&&(Be.style.visibility="visible",Xt.classList.remove("live","stille"),Qu())}function Kl(){(Yt==="film"||Yt==="motor")&&(Ps=!0,!dt&&!Xt.classList.contains("uden")&&Xt.classList.add("venter"))}function Wd(){Ls(),scrollTo(0,0),Ps=!1,xr.fra=null;for(let i of gi)i.paa=i.vis=!1,i.b.classList.remove("paa");if(Xt.classList.remove("klar","titelfrem","live","stille"),Xt.classList.add("film"),Ni||$l||!Be.src)Yt="film",Us();else{Be.currentTime=0,Yt="film";let i=Be.play();i&&i.catch(()=>{Ni=!0,Us()})}ke&&me&&(qn.film?Aa(0,.3):y_())}var y_=()=>fetch(Xd).then(i=>i.arrayBuffer()).then(i=>new(window.OfflineAudioContext||window.webkitOfflineAudioContext)(2,1,48e3).decodeAudioData(i)).then(i=>{qn.film=i,ke&&Yt!=="live"&&Aa(wa(),.3)}).catch(()=>{});Ft("#spring").onclick=Kl;Ft("#igen").onclick=Wd;Ft("#afspil").onclick=()=>{Ft("#afspil").hidden=!0,Ni=!1;let i=Be.play();i&&i.catch(()=>{Ni=!0,dt?Us():Ft("#afspil").hidden=!1})};window.filmFra?Yt="stille":(window.filmStart&&window.filmStart.catch(i=>{i.name!=="NotAllowedError"||Yt!=="film"||(Ni=!0,dt?Us():Ft("#afspil").hidden=!1)}),Be.addEventListener("error",()=>{$l=!0,dt&&Us()}));var M_=()=>window.filmFra?0:new Promise(i=>{Be.addEventListener("canplaythrough",i,{once:!0}),Be.addEventListener("error",i,{once:!0}),(Be.readyState>3||Be.error)&&i(),setTimeout(i,2500)}),Xd="lyd2.mp3",th=.5,Il=75.6,ga=Ft("#lyd"),kl=i=>{try{if(i===void 0)return localStorage.getItem("lyd");localStorage.setItem("lyd",i)}catch{}return null},ke=null,vd=0,vr=0,me=null,Ds=null,Dn=null,qn={},Fn=null,xd=0,_d=0,da=0,eh=null;function zl(){let i=ke===!0;ga.setAttribute("aria-pressed",i),ga.setAttribute("aria-label",i?"Sl\xE5 lyden fra":"Sl\xE5 lyden til"),i||ke===!1?ga.dataset.rolig="1":delete ga.dataset.rolig}var ph=()=>Dn?me.currentTime-Dn.t0:0,S_=i=>th+((i-66)%Il+Il)%Il,b_=()=>Yt==="film"||Yt==="over"||Yt==="motor"?wa():eh!==null?eh:66;function w_(){if(me)return!0;let i=window.AudioContext||window.webkitAudioContext;if(!i)return!1;let t=!1;try{navigator.audioSession&&(navigator.audioSession.type="playback",t=navigator.audioSession.type==="playback")}catch{}try{me=new i({latencyHint:"playback"})}catch{return!1}if(Ds=me.createGain(),Ds.connect(me.destination),me.onstatechange=()=>{if(ke&&!document.hidden&&me.state!=="running")for(let e of[40,400,1500,4e3])setTimeout(Sr,e)},!t&&/iP(hone|ad|od)/.test(navigator.userAgent)){let n=new Uint8Array(8044).fill(128),s=new DataView(n.buffer),r=(a,o)=>{for(let c=0;c<4;c++)n[a+c]=o.charCodeAt(c)};r(0,"RIFF"),s.setUint32(4,8036,!0),r(8,"WAVE"),r(12,"fmt "),s.setUint32(16,16,!0),s.setUint16(20,1,!0),s.setUint16(22,1,!0),s.setUint32(24,8e3,!0),s.setUint32(28,8e3,!0),s.setUint16(32,1,!0),s.setUint16(34,8,!0),r(36,"data"),s.setUint32(40,8e3,!0),Fn=new Audio(URL.createObjectURL(new Blob([n],{type:"audio/wav"}))),Fn.loop=!0}return!0}var Sr=()=>{ke&&me&&!document.hidden&&me.state!=="running"&&me.resume().catch(()=>{})};function qd(i,t){let e=me.createBufferSource();return e.buffer=i,t&&(e.loop=!0,e.loopStart=th,e.loopEnd=th+Il),e}function Aa(i,t=.16){if(!me||!(qn.film||qn.ro))return;let e=me.currentTime+.02,n=me.createGain(),s=Dn;if(s){s.g.gain.cancelScheduledValues(e),s.g.gain.setValueAtTime(s.styrke(e),e),s.g.gain.linearRampToValueAtTime(0,e+.3);for(let r of s.k)try{r.stop(e+.34)}catch{}}if(n.gain.setValueAtTime(0,e),n.gain.linearRampToValueAtTime(1,e+t),n.connect(Ds),Dn={t0:e-i,g:n,k:[],ro:!1,styrke:r=>De((r-e)/t,0,1)},qn.film&&i<qn.film.duration-.3){let r=qd(qn.film);r.connect(n),r.start(e,Math.max(0,i));let a=Dn;a.k.push(r),r.onended=()=>{r.disconnect(),a.k=a.k.filter(o=>o!==r),Yt==="live"&&(qn.film=null)}}Yd()}function Yd(){let i=Dn;if(!i||i.ro||!qn.ro)return;i.ro=!0;let t=me.currentTime+.02,e=i.t0+66,n=qd(qn.ro,!0),s=me.createGain(),r=Math.max(t,e),a=t<e+.5?3:.5;s.gain.setValueAtTime(0,r),s.gain.linearRampToValueAtTime(1,r+a),n.connect(s),s.connect(i.g),n.start(r,S_(r-i.t0)),i.k.push(n)}var $d=()=>!!(ke&&me&&Dn&&me.state==="running");function _a(){if(ke=!0,zl(),!w_()){ke=!1,zl();return}me.resume().catch(()=>{}),Fn&&Fn.play().catch(()=>{}),Ds.gain.cancelScheduledValues(0),Ds.gain.setValueAtTime(1,me.currentTime),Aa(b_(),Yt==="live"?.8:.16)}function A_(){if(ke=!1,zl(),!me)return;Dn&&(eh=Math.max(66,ph()));let i=me.currentTime;Ds.gain.setValueAtTime(1,i),Ds.gain.linearRampToValueAtTime(0,i+.22),Fn&&Fn.pause(),setTimeout(()=>{!ke&&me&&me.suspend().catch(()=>{})},300)}ga.onclick=()=>{ke?(A_(),kl("fra")):(kl("til"),_a())};var T_=i=>{if(ke){Sr(),Fn&&Fn.paused&&Fn.play().catch(()=>{});return}ke!==null||kl()==="fra"||i.target.closest&&i.target.closest("#lyd")||_a()};for(let i of["pointerup","touchend","click","keydown"])addEventListener(i,T_,{capture:!0,passive:!0});document.addEventListener("visibilitychange",()=>{document.hidden?me&&ke&&(me.suspend().catch(()=>{}),Fn&&Fn.pause()):(ke&&(Sr(),setTimeout(Sr,300),Fn&&Fn.play().catch(()=>{})),Yt==="film"&&!Be.ended&&Be.src&&!Ni&&Be.play().catch(()=>{}))});addEventListener("pageshow",i=>{i.persisted&&Sr()});function E_(i,t,e){if(!$d()||!e||i-vd<3500){vr=0;return}if(Math.abs(ph()-t)<.38){vr=0;return}vr?i-vr>700&&(vd=i,vr=0,Aa(t+.02,.3)):vr=i}function C_(i){if(i-_d<700)return;if(_d=i,!ke||!me||document.hidden){da=0;return}if(me.state!=="running"){Sr();return}let t=me.currentTime;da=t===xd?da+1:0,xd=t,da>2&&(da=0,me.suspend().then(()=>me.resume()).catch(()=>{}))}async function R_(){let i=async(t,e)=>{let n=await fetch(e);if(!n.ok)throw 0;let s=new(window.OfflineAudioContext||window.webkitOfflineAudioContext)(2,1,48e3),r=await s.decodeAudioData(await n.arrayBuffer());qn[t]=r};try{await i("film",Xd)}catch{}if(ke)_a();else if(ke===null&&kl()!=="fra"&&Yt!=="stille"){let t=new Audio("data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQQAAAAAAAAA").play();t&&t.then(()=>{ke===null&&_a()},()=>{})}await P_;try{await i("ro","ro.mp3"),Dn?Yd():ke&&_a()}catch{}}var Kd,P_=new Promise(i=>{Kd=i,setTimeout(i,25e3)});zl();var nh=!1,ih=0,Wu=0;function Zd(i){requestAnimationFrame(Zd);let t=Wu?De((i-Wu)/1e3,0,.25):0;if(Wu=i,xr(i,t),C_(i),!dt||document.hidden||Yt==="film"||Yt==="stille"||d_()){ya=i;return}Un&&Yt==="live"&&i>ih&&!nn.size&&!gn&&!Pi&&!wn&&i-ya<29||Jd(i)}function Jd(i){let t=(i-ya)/1e3,e=De(t,0,.1);ya=i;let n=Sa+(i-Hl)/1e3,s=Yt==="over"||Yt==="motor";if(gn&&!nn.size){Me.az+=gn.az*e,le.slags==="kugle"?Me.el=De(Me.el+gn.y*e,...Rd):Me.y=De(Me.y+gn.y*e,-19,61);let l=Math.exp(-e*2.3);gn.az*=l,gn.y*=l*l,Math.abs(gn.az)<.012&&Math.abs(gn.y)<.25&&(gn=null)}if(Pi){let l=Pi,f=Math.exp(-e*.95);Pd(l.n,l.x*e,l.y*e),l.x*=f,l.y*=f,Math.hypot(l.x,l.y)<5&&(Pi=null)}if(dt.alfa=Es&&ii>5||Pi?.3:.09,dt.fri){let l=le.slags==="kugle"?1:0;dt.fri[4]+=(l-dt.fri[4])*(1-Math.exp(-e*3.4)),!l&&dt.fri[4]<.01&&(dt.fri=null)}(nn.size&&ii>5||gn||Pi||wn||Yt==="motor"||Math.abs(Ri.az)*xe.d+Math.abs(Ri.y)+Math.abs(Ri.d)+Math.abs(Ri.x)+Math.abs(Ri.z)>.8)&&(ih=i+240);let r=i<ih,a=r&&!m_(),o=Sn[+a].t;Yt!=="over"&&zd(t,+a,r),s?(Gd(wa()),Ju++):(wn?c_(i/1e3,e):en<900&&(en+=e*60,en>78&&(en=999)),s_(e)),r_(n),Cl&&!fn&&!nn.size&&!gn&&i-Cl>9e3&&(Cl=0,le.slags==="helhed"&&ni({...Os(),az:Me.az},2.4)),dt.U.uFront.value=en,Tl<1.1&&(Tl+=e*.62),dt.U.uFrem.value=Tl;let c=dt.U.uValgt.value;if(c.w+=(rh-c.w)*Math.min(1,e*3),!Un&&!s){let l=le.slags==="kugle"&&o<2?.42:0,f=dt.U.uBlaende;f.value+=(l-f.value)*Math.min(1,e*2.2),dt.U.uFokus.value=xe.d*.99}if(!s)cd(i,e,r);else if(Yt==="motor"){let l=as>Vu[0]&&as<Vu[1];l!==nh&&(nh=l,Xt.classList.toggle("mednavne",l),l&&Yn()),l&&cd(i,e,r)}xe.d<56?dt.finhed=0:xe.d>62&&(xe.d<(Un?100:122)||!Un&&o<2?dt.finhed=1:xe.d>(Un?106:128)?dt.finhed=2:dt.finhed=Math.max(1,dt.finhed)),dt.tegn(ss?20:n,a)}function I_(i){let t=new DataView(i.buffer).getUint32(0,!0),e=JSON.parse(new TextDecoder().decode(i.subarray(4,4+t))),n=([r,a])=>i.subarray(4+t+r,4+t+r+a),s={};for(let r in e.tex)s[r]=n(e.tex[r]);return{meta:e.meta,landmeta:e.landmeta,bin:n(e.bin),land:n(e.land),tex:s}}async function L_(){let i=Ft("#pct"),t=Ft("#hent i");Bl(),p_(),requestAnimationFrame(Zd),await M_(),R_();try{if(!document.createElement("canvas").getContext("webgl2"))throw Error("webgl");let n=await fetch("verden.bin?v=d02a3f16");if(!n.ok)throw Error("hent "+n.status);let s=n.body&&n.body.getReader(),r=[],a=0,o=+Xt.dataset.bytes;if(s)for(;;){let{done:u,value:h}=await s.read();if(u)break;r.push(h),a+=h.length;let p=Math.min(99,Math.round(a/o*100));i.textContent="Henter det levende tr\xE6, "+p+" %",t.style.width=p+"%"}let c=I_(new Uint8Array(s?await new Blob(r).arrayBuffer():await n.arrayBuffer()));Kd(),i.textContent="Tr\xE6et vokser frem",await new Promise(u=>setTimeout(u,30));let l={};await Promise.all(Object.keys(c.tex).map(async u=>{let h=new Image;h.src=URL.createObjectURL(new Blob([c.tex[u]],{type:"image/webp"})),await h.decode(),l[u]=h})),pi=c.meta;let f=id(_r,{meta:c.meta,landmeta:c.landmeta,bin:Bu(c.bin),land:Bu(c.land),tex:l,gruppe:u=>is(bn[u].l)},{gem:!!Cs.gem,fejlsoeg:!!Cs.fejlsoeg,aniso:Un?3:8});_r.addEventListener("webglcontextlost",u=>{u.preventDefault(),dt=null,fn&&Ls(),gd()}),await(document.fonts?Promise.race([document.fonts.ready,new Promise(u=>setTimeout(u,1500))]):0),Ii()||(Ft("#soegfelt").hidden=!0),Md(),dt=f,Bl(),dt.varm(!Un),Object.assign(xe,Os()),Object.assign(Me,xe),window.VERDEN={V:dt,M:pi,ramme:Jd,hele:vi,led:rs,vaelg:os,nu:xe,maal:Me,get tilstand(){return le},get trin(){return Sn.map(u=>u.t)},stige:Sn,maalFart:zd,roer:kd,get takt(){return Nn},set takt(u){Nn=u},get fase(){return Yt},get ude(){return fn},get triller(){return Pi},klodeVed:ch,N:gi,get front(){return en},filmTid:wa,springOver:Kl,genspil:Wd,filmKam:Vd,saetFraFilm:Gd,LANG:66,get lyd(){return{paused:!$d(),currentTime:Dn?ph():0,ctx:me,musik:Dn,buf:qn,kilder:Dn?Dn.k.length:0}},spil:Aa,get lydVil(){return ke},ind:br,forlad:Ls},ya=performance.now(),__()}catch(e){gd(),console.warn(e)}}L_();document.addEventListener("click",i=>{let t=i.target.closest&&i.target.closest('a[href^="http"]');t&&(t.target="_blank",t.rel="noopener")},!0);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
