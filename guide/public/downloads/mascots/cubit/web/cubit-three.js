/*! Incluye three.js (MIT, © three.js authors) y meshoptimizer (MIT, © Arseny Kapoulkine) */
var Uu=Object.defineProperty;var Zs=(t,e)=>{for(var n in e)Uu(t,n,{get:e[n],enumerable:!0})};var qc=0,pl=1,Yc=2;var gr=1,Zc=2,Bs=3,Hi=0,_n=1,pi=2,is=0,zs=1,ml=2,gl=3,_l=4,$c=5;var ss=100,Jc=101,jc=102,Kc=103,Qc=104,eh=200,th=201,nh=202,ih=203,xl=204,vl=205,sh=206,rh=207,ah=208,oh=209,lh=210,ch=211,hh=212,uh=213,dh=214,ra=0,aa=1,oa=2,Is=3,la=4,ca=5,ha=6,ua=7,yl=0,fh=1,ph=2,mi=0,Ml=1,Sl=2,bl=3,Al=4,Tl=5,El=6,wl=7;var Rl=300,Ci=301,Wi=302,_r=303,xr=304,da=1e3,ai=1001,fa=1002,wt=1003,Oa=1004;var Cl=1005;var gn=1006,mh=1007;var rs=1008;var Pn=1009,Il=1010,Pl=1011,ks=1012,Ba=1013,jn=1014,Gn=1015,Kn=1016,za=1017,ka=1018,as=1020,Ll=35902,Dl=35899,Nl=1021,Ul=1022,Qn=1023,li=1026,gi=1027,Fl=1028,Va=1029,Xi=1030,Ga=1031;var Ha=1033,vr=33776,yr=33777,Mr=33778,Sr=33779,Wa=35840,Xa=35841,qa=35842,Ya=35843,Za=36196,$a=37492,Ja=37496,ja=37488,Ka=37489,br=37490,Qa=37491,eo=37808,to=37809,no=37810,io=37811,so=37812,ro=37813,ao=37814,oo=37815,lo=37816,co=37817,ho=37818,uo=37819,fo=37820,po=37821,mo=36492,go=36494,_o=36495,xo=36283,vo=36284,Ar=36285,yo=36286;var Qs=2300,pa=2301,ia=2302,ll=2303,cl=2400,hl=2401,ul=2402;var gh=3200;var Ol=0,_h=1,Ii="",wn="srgb",er="srgb-linear",tr="linear",ht="srgb";var sa=7680;var xh=519,vh=512,yh=513,Mh=514,Bl=515,Sh=516,bh=517,zl=518,kl=519,Ah=35044;var Tr="300 es",zn=2e3,nr=2001;function Fu(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}var Ou={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Ou.Float16Array=Float16Array);function Bu(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function ir(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function Th(){let t=ir("canvas");return t.style.display="block",t}var Sc={},Ps=null;function Vl(...t){let e="THREE."+t.shift();Ps?Ps("log",e,...t):console.log(e,...t)}function Eh(t){let e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){let n=t[1];n&&n.isStackTrace?t[0]+=" "+n.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function Ve(...t){t=Eh(t);let e="THREE."+t.shift();if(Ps)Ps("warn",e,...t);else{let n=t[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...t)}}function ke(...t){t=Eh(t);let e="THREE."+t.shift();if(Ps)Ps("error",e,...t);else{let n=t[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...t)}}function oi(...t){let e=t.join(" ");e in Sc||(Sc[e]=!0,Ve(...t))}function wh(t,e,n){return new Promise(function(i,s){function r(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:s();break;case t.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var Rh={[ra]:ra,[oa]:ha,[la]:la,[Is]:ca,[aa]:aa,[ha]:oa,[ua]:ua,[ca]:Is},ci=class{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(n);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let n=this._listeners;if(n===void 0)return;let i=n[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var zo=Math.PI/180,ma=180/Math.PI;function Er(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ln[t&255]+ln[t>>8&255]+ln[t>>16&255]+ln[t>>24&255]+"-"+ln[e&255]+ln[e>>8&255]+"-"+ln[e>>16&15|64]+ln[e>>24&255]+"-"+ln[n&63|128]+ln[n>>8&255]+"-"+ln[n>>16&255]+ln[n>>24&255]+ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]).toLowerCase()}function et(t,e,n){return Math.max(e,Math.min(n,t))}function zu(t,e){return(t%e+e)%e}function ko(t,e,n){return(1-n)*t+n*e}function Mo(t){return Math.pow(2,Math.floor(Math.log2(t)))}function Gl(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ku(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;let n=Gl(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function Vu(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;let n=Gl(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}var tt=class{static{this.prototype.isVector2=!0}constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let n=this.x,i=this.y,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=et(this.x,e.x,n.x),this.y=et(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=et(this.x,e,n),this.y=et(this.y,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){let i=Math.cos(n),s=Math.sin(n),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},hi=class{constructor(e=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=s}static slerpFlat(e,n,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],u=r[a+0],_=r[a+1],x=r[a+2],S=r[a+3];if(f!==S||l!==u||c!==_||h!==x){let p=l*u+c*_+h*x+f*S;p<0&&(u=-u,_=-_,x=-x,S=-S,p=-p);let g=1-o;if(p<.9995){let A=Math.acos(p),R=Math.sin(A);g=Math.sin(g*A)/R,o=Math.sin(o*A)/R,l=l*g+u*o,c=c*g+_*o,h=h*g+x*o,f=f*g+S*o}else{l=l*g+u*o,c=c*g+_*o,h=h*g+x*o,f=f*g+S*o;let A=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=A,c*=A,h*=A,f*=A}}e[n]=l,e[n+1]=c,e[n+2]=h,e[n+3]=f}static multiplyQuaternionsFlat(e,n,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[a],u=r[a+1],_=r[a+2],x=r[a+3];return e[n]=o*x+h*f+l*_-c*u,e[n+1]=l*x+h*u+c*f-o*_,e[n+2]=c*x+h*_+o*u-l*f,e[n+3]=h*x-o*f-l*u-c*_,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,s){return this._x=e,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),f=o(r/2),u=l(i/2),_=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*_*x,this._y=c*_*f-u*h*x,this._z=c*h*x+u*_*f,this._w=c*h*f-u*_*x;break;case"YXZ":this._x=u*h*f+c*_*x,this._y=c*_*f-u*h*x,this._z=c*h*x-u*_*f,this._w=c*h*f+u*_*x;break;case"ZXY":this._x=u*h*f-c*_*x,this._y=c*_*f+u*h*x,this._z=c*h*x+u*_*f,this._w=c*h*f-u*_*x;break;case"ZYX":this._x=u*h*f-c*_*x,this._y=c*_*f+u*h*x,this._z=c*h*x-u*_*f,this._w=c*h*f+u*_*x;break;case"YZX":this._x=u*h*f+c*_*x,this._y=c*_*f+u*h*x,this._z=c*h*x-u*_*f,this._w=c*h*f-u*_*x;break;case"XZY":this._x=u*h*f-c*_*x,this._y=c*_*f-u*h*x,this._z=c*h*x+u*_*f,this._w=c*h*f+u*_*x;break;default:Ve("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){let i=n/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let n=e.elements,i=n[0],s=n[4],r=n[8],a=n[1],o=n[5],l=n[9],c=n[2],h=n[6],f=n[10],u=i+o+f;if(u>0){let _=.5/Math.sqrt(u+1);this._w=.25/_,this._x=(h-l)*_,this._y=(r-c)*_,this._z=(a-s)*_}else if(i>o&&i>f){let _=2*Math.sqrt(1+i-o-f);this._w=(h-l)/_,this._x=.25*_,this._y=(s+a)/_,this._z=(r+c)/_}else if(o>f){let _=2*Math.sqrt(1+o-i-f);this._w=(r-c)/_,this._x=(s+a)/_,this._y=.25*_,this._z=(l+h)/_}else{let _=2*Math.sqrt(1+f-i-o);this._w=(a-s)/_,this._x=(r+c)/_,this._y=(l+h)/_,this._z=.25*_}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,n){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,n/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){let i=e._x,s=e._y,r=e._z,a=e._w,o=n._x,l=n._y,c=n._z,h=n._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,n){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-n;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,n=Math.sin(n*c)/h,this._x=this._x*l+i*n,this._y=this._y*l+s*n,this._z=this._z*l+r*n,this._w=this._w*l+a*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+s*n,this._z=this._z*l+r*n,this._w=this._w*l+a*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){let e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(n),r*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class{static{this.prototype.isVector3=!0}constructor(e=0,n=0,i=0){this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(bc.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(bc.setFromAxisAngle(e,n))}applyMatrix3(e){let n=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6]*s,this.y=r[1]*n+r[4]*i+r[7]*s,this.z=r[2]*n+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let n=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*n+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*n+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*n+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*n+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let n=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*n-r*s),f=2*(r*i-a*n);return this.x=n+l*c+a*f-o*h,this.y=i+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let n=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*n+r[4]*i+r[8]*s,this.y=r[1]*n+r[5]*i+r[9]*s,this.z=r[2]*n+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=et(this.x,e.x,n.x),this.y=et(this.y,e.y,n.y),this.z=et(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=et(this.x,e,n),this.y=et(this.y,e,n),this.z=et(this.z,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){let i=e.x,s=e.y,r=e.z,a=n.x,o=n.y,l=n.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let n=e.lengthSq();if(n===0)return this.set(0,0,0);let i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Vo.copy(this).projectOnVector(e),this.sub(Vo)}reflect(e){return this.sub(Vo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return n*n+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){let s=Math.sin(n)*e;return this.x=s*Math.sin(i),this.y=Math.cos(n)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){let n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Vo=new X,bc=new hi,We=class{static{this.prototype.isMatrix3=!0}constructor(e,n,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,s,r,a,o,l,c)}set(e,n,i,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=n,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,s=n.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],_=i[5],x=i[8],S=s[0],p=s[3],g=s[6],A=s[1],R=s[4],T=s[7],w=s[2],b=s[5],m=s[8];return r[0]=a*S+o*A+l*w,r[3]=a*p+o*R+l*b,r[6]=a*g+o*T+l*m,r[1]=c*S+h*A+f*w,r[4]=c*p+h*R+f*b,r[7]=c*g+h*T+f*m,r[2]=u*S+_*A+x*w,r[5]=u*p+_*R+x*b,r[8]=u*g+_*T+x*m,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return n*a*h-n*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=h*a-o*c,u=o*l-h*r,_=c*r-a*l,x=n*f+i*u+s*_;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/x;return e[0]=f*S,e[1]=(s*c-h*i)*S,e[2]=(o*i-s*a)*S,e[3]=u*S,e[4]=(h*n-s*l)*S,e[5]=(s*r-o*n)*S,e[6]=_*S,e[7]=(i*l-c*n)*S,e[8]=(a*n-i*r)*S,this}transpose(){let e,n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+n,0,0,1),this}scale(e,n){return oi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Go.makeScale(e,n)),this}rotate(e){return oi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Go.makeRotation(-e)),this}translate(e,n){return oi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Go.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){let n=this.elements,i=e.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Go=new We,Ac=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Tc=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Gu(){let t={enabled:!0,workingColorSpace:er,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ht&&(s.r=wi(s.r),s.g=wi(s.g),s.b=wi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ht&&(s.r=Cs(s.r),s.g=Cs(s.g),s.b=Cs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ii?tr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[er]:{primaries:e,whitePoint:i,transfer:tr,toXYZ:Ac,fromXYZ:Tc,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:wn},outputColorSpaceConfig:{drawingBufferColorSpace:wn}},[wn]:{primaries:e,whitePoint:i,transfer:ht,toXYZ:Ac,fromXYZ:Tc,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:wn}}}),t}var Qe=Gu();function wi(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function Cs(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}var gs,ga=class{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{gs===void 0&&(gs=ir("canvas")),gs.width=e.width,gs.height=e.height;let s=gs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=gs}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let n=ir("canvas");n.width=e.width,n.height=e.height;let i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=wi(r[a]/255)*255;return i.putImageData(s,0,0),n}else if(e.data){let n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(wi(n[i]/255)*255):n[i]=wi(n[i]);return{data:n,width:e.width,height:e.height}}else return Ve("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Hu=0,Ls=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Hu++}),this.uuid=Er(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width||0,n.height||0,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ho(s[a].image)):r.push(Ho(s[a]))}else r=Ho(s);i.url=r}return n||(e.images[this.uuid]=i),i}};function Ho(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?ga.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(Ve("Texture: Unable to serialize Texture."),{})}var Wu=0,Wo=new X,bn=class t extends ci{constructor(e=t.DEFAULT_IMAGE,n=t.DEFAULT_MAPPING,i=ai,s=ai,r=gn,a=rs,o=Qn,l=Pn,c=t.DEFAULT_ANISOTROPY,h=Ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wu++}),this.uuid=Er(),this.name="",this.source=new Ls(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new tt(0,0),this.repeat=new tt(1,1),this.center=new tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Wo).x}get height(){return this.source.getSize(Wo).y}get depth(){return this.source.getSize(Wo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let n in e){let i=e[n];if(i===void 0){Ve(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){Ve(`Texture.setValues(): property '${n}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[n]=i}}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Rl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case da:e.x=e.x-Math.floor(e.x);break;case ai:e.x=e.x<0?0:1;break;case fa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case da:e.y=e.y-Math.floor(e.y);break;case ai:e.y=e.y<0?0:1;break;case fa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};bn.DEFAULT_IMAGE=null;bn.DEFAULT_MAPPING=Rl;bn.DEFAULT_ANISOTROPY=1;var At=class{static{this.prototype.isVector4=!0}constructor(e=0,n=0,i=0,s=1){this.x=e,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,s){return this.x=e,this.y=n,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let n=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*n+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*n+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*n+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*n+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let n=et(e.w,-1,1);this.w=2*Math.acos(n);let i=Math.sqrt(1-n*n);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let n,i,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],_=l[5],x=l[9],S=l[2],p=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-S)<.01&&Math.abs(x-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+S)<.1&&Math.abs(x+p)<.1&&Math.abs(c+_+g-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let R=(c+1)/2,T=(_+1)/2,w=(g+1)/2,b=(h+u)/4,m=(f+S)/4,M=(x+p)/4;return R>T&&R>w?R<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(R),s=b/i,r=m/i):T>w?T<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),i=b/s,r=M/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=m/r,s=M/r),this.set(i,s,r,n),this}let A=Math.sqrt((p-x)*(p-x)+(f-S)*(f-S)+(u-h)*(u-h));return Math.abs(A)<.001&&(A=1),this.x=(p-x)/A,this.y=(f-S)/A,this.z=(u-h)/A,this.w=Math.acos((c+_+g-1)/2),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=et(this.x,e.x,n.x),this.y=et(this.y,e.y,n.y),this.z=et(this.z,e.z,n.z),this.w=et(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=et(this.x,e,n),this.y=et(this.y,e,n),this.z=et(this.z,e,n),this.w=et(this.w,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},_a=class extends ci{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new At(0,0,e,n),this.scissorTest=!1,this.viewport=new At(0,0,e,n),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new bn({width:e,height:n,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let n={minFilter:gn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=n,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=n,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let s=Object.assign({},e.textures[n].image);this.textures[n].source=new Ls(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let n=e.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cn=class extends _a{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}},sr=class extends bn{constructor(e=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:s},this.magFilter=wt,this.minFilter=wt,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var xa=class extends bn{constructor(e=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:s},this.magFilter=wt,this.minFilter=wt,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Pt=class t{static{this.prototype.isMatrix4=!0}constructor(e,n,i,s,r,a,o,l,c,h,f,u,_,x,S,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,s,r,a,o,l,c,h,f,u,_,x,S,p)}set(e,n,i,s,r,a,o,l,c,h,f,u,_,x,S,p){let g=this.elements;return g[0]=e,g[4]=n,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=u,g[3]=_,g[7]=x,g[11]=S,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new t().fromArray(this.elements)}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){let n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){let n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return this.determinantAffine()===0?(e.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let n=this.elements,i=e.elements,s=1/_s.setFromMatrixColumn(e,0).length(),r=1/_s.setFromMatrixColumn(e,1).length(),a=1/_s.setFromMatrixColumn(e,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*r,n[5]=i[5]*r,n[6]=i[6]*r,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){let n=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=a*h,_=a*f,x=o*h,S=o*f;n[0]=l*h,n[4]=-l*f,n[8]=c,n[1]=_+x*c,n[5]=u-S*c,n[9]=-o*l,n[2]=S-u*c,n[6]=x+_*c,n[10]=a*l}else if(e.order==="YXZ"){let u=l*h,_=l*f,x=c*h,S=c*f;n[0]=u+S*o,n[4]=x*o-_,n[8]=a*c,n[1]=a*f,n[5]=a*h,n[9]=-o,n[2]=_*o-x,n[6]=S+u*o,n[10]=a*l}else if(e.order==="ZXY"){let u=l*h,_=l*f,x=c*h,S=c*f;n[0]=u-S*o,n[4]=-a*f,n[8]=x+_*o,n[1]=_+x*o,n[5]=a*h,n[9]=S-u*o,n[2]=-a*c,n[6]=o,n[10]=a*l}else if(e.order==="ZYX"){let u=a*h,_=a*f,x=o*h,S=o*f;n[0]=l*h,n[4]=x*c-_,n[8]=u*c+S,n[1]=l*f,n[5]=S*c+u,n[9]=_*c-x,n[2]=-c,n[6]=o*l,n[10]=a*l}else if(e.order==="YZX"){let u=a*l,_=a*c,x=o*l,S=o*c;n[0]=l*h,n[4]=S-u*f,n[8]=x*f+_,n[1]=f,n[5]=a*h,n[9]=-o*h,n[2]=-c*h,n[6]=_*f+x,n[10]=u-S*f}else if(e.order==="XZY"){let u=a*l,_=a*c,x=o*l,S=o*c;n[0]=l*h,n[4]=-f,n[8]=c*h,n[1]=u*f+S,n[5]=a*h,n[9]=_*f-x,n[2]=x*f-_,n[6]=o*h,n[10]=S*f+u}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Xu,e,qu)}lookAt(e,n,i){let s=this.elements;return Tn.subVectors(e,n),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),Ni.crossVectors(i,Tn),Ni.lengthSq()===0&&(Math.abs(i.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),Ni.crossVectors(i,Tn)),Ni.normalize(),Lr.crossVectors(Tn,Ni),s[0]=Ni.x,s[4]=Lr.x,s[8]=Tn.x,s[1]=Ni.y,s[5]=Lr.y,s[9]=Tn.y,s[2]=Ni.z,s[6]=Lr.z,s[10]=Tn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,s=n.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],_=i[13],x=i[2],S=i[6],p=i[10],g=i[14],A=i[3],R=i[7],T=i[11],w=i[15],b=s[0],m=s[4],M=s[8],C=s[12],I=s[1],U=s[5],z=s[9],D=s[13],H=s[2],V=s[6],ee=s[10],W=s[14],ne=s[3],Y=s[7],te=s[11],me=s[15];return r[0]=a*b+o*I+l*H+c*ne,r[4]=a*m+o*U+l*V+c*Y,r[8]=a*M+o*z+l*ee+c*te,r[12]=a*C+o*D+l*W+c*me,r[1]=h*b+f*I+u*H+_*ne,r[5]=h*m+f*U+u*V+_*Y,r[9]=h*M+f*z+u*ee+_*te,r[13]=h*C+f*D+u*W+_*me,r[2]=x*b+S*I+p*H+g*ne,r[6]=x*m+S*U+p*V+g*Y,r[10]=x*M+S*z+p*ee+g*te,r[14]=x*C+S*D+p*W+g*me,r[3]=A*b+R*I+T*H+w*ne,r[7]=A*m+R*U+T*V+w*Y,r[11]=A*M+R*z+T*ee+w*te,r[15]=A*C+R*D+T*W+w*me,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],_=e[14],x=e[3],S=e[7],p=e[11],g=e[15],A=l*_-c*u,R=o*_-c*f,T=o*u-l*f,w=a*_-c*h,b=a*u-l*h,m=a*f-o*h;return n*(S*A-p*R+g*T)-i*(x*A-p*w+g*b)+s*(x*R-S*w+g*m)-r*(x*T-S*b+p*m)}determinantAffine(){let e=this.elements,n=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return n*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=n,s[14]=i),this}invert(){let e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],_=e[11],x=e[12],S=e[13],p=e[14],g=e[15],A=n*o-i*a,R=n*l-s*a,T=n*c-r*a,w=i*l-s*o,b=i*c-r*o,m=s*c-r*l,M=h*S-f*x,C=h*p-u*x,I=h*g-_*x,U=f*p-u*S,z=f*g-_*S,D=u*g-_*p,H=A*D-R*z+T*U+w*I-b*C+m*M;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/H;return e[0]=(o*D-l*z+c*U)*V,e[1]=(s*z-i*D-r*U)*V,e[2]=(S*m-p*b+g*w)*V,e[3]=(u*b-f*m-_*w)*V,e[4]=(l*I-a*D-c*C)*V,e[5]=(n*D-s*I+r*C)*V,e[6]=(p*T-x*m-g*R)*V,e[7]=(h*m-u*T+_*R)*V,e[8]=(a*z-o*I+c*M)*V,e[9]=(i*I-n*z-r*M)*V,e[10]=(x*b-S*T+g*A)*V,e[11]=(f*T-h*b-_*A)*V,e[12]=(o*C-a*U-l*M)*V,e[13]=(n*U-i*C+s*M)*V,e[14]=(S*R-x*w-p*A)*V,e[15]=(h*w-f*R+u*A)*V,this}scale(e){let n=this.elements,i=e.x,s=e.y,r=e.z;return n[0]*=i,n[4]*=s,n[8]*=r,n[1]*=i,n[5]*=s,n[9]*=r,n[2]*=i,n[6]*=s,n[10]*=r,n[3]*=i,n[7]*=s,n[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){let n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){let i=Math.cos(n),s=Math.sin(n),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,n,s,1,0,0,0,0,1),this}compose(e,n,i){let s=this.elements,r=n._x,a=n._y,o=n._z,l=n._w,c=r+r,h=a+a,f=o+o,u=r*c,_=r*h,x=r*f,S=a*h,p=a*f,g=o*f,A=l*c,R=l*h,T=l*f,w=i.x,b=i.y,m=i.z;return s[0]=(1-(S+g))*w,s[1]=(_+T)*w,s[2]=(x-R)*w,s[3]=0,s[4]=(_-T)*b,s[5]=(1-(u+g))*b,s[6]=(p+A)*b,s[7]=0,s[8]=(x+R)*m,s[9]=(p-A)*m,s[10]=(1-(u+S))*m,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,n,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),n.identity(),this;let a=_s.set(s[0],s[1],s[2]).length(),o=_s.set(s[4],s[5],s[6]).length(),l=_s.set(s[8],s[9],s[10]).length();r<0&&(a=-a),qn.copy(this);let c=1/a,h=1/o,f=1/l;return qn.elements[0]*=c,qn.elements[1]*=c,qn.elements[2]*=c,qn.elements[4]*=h,qn.elements[5]*=h,qn.elements[6]*=h,qn.elements[8]*=f,qn.elements[9]*=f,qn.elements[10]*=f,n.setFromRotationMatrix(qn),i.x=a,i.y=o,i.z=l,this}makePerspective(e,n,i,s,r,a,o=zn,l=!1){let c=this.elements,h=2*r/(n-e),f=2*r/(i-s),u=(n+e)/(n-e),_=(i+s)/(i-s),x,S;if(l)x=r/(a-r),S=a*r/(a-r);else if(o===zn)x=-(a+r)/(a-r),S=-2*a*r/(a-r);else if(o===nr)x=-a/(a-r),S=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=_,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,n,i,s,r,a,o=zn,l=!1){let c=this.elements,h=2/(n-e),f=2/(i-s),u=-(n+e)/(n-e),_=-(i+s)/(i-s),x,S;if(l)x=1/(a-r),S=a/(a-r);else if(o===zn)x=-2/(a-r),S=-(a+r)/(a-r);else if(o===nr)x=-1/(a-r),S=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=_,c[2]=0,c[6]=0,c[10]=x,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let n=this.elements,i=e.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}},_s=new X,qn=new Pt,Xu=new X(0,0,0),qu=new X(1,1,1),Ni=new X,Lr=new X,Tn=new X,Ec=new Pt,wc=new hi,Bi=class t{constructor(e=0,n=0,i=0,s=t.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,s=this._order){return this._x=e,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],_=s[10];switch(n){case"XYZ":this._y=Math.asin(et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,_),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-et(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,_),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(et(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,_),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-et(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,_),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,_));break;case"XZY":this._z=Math.asin(-et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,_),this._y=0);break;default:Ve("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return Ec.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ec,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return wc.setFromEuler(this),this.setFromQuaternion(wc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Bi.DEFAULT_ORDER="XYZ";var rr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Yu=0,Rc=new X,xs=new hi,Mi=new Pt,Dr=new X,$s=new X,Zu=new X,$u=new hi,Cc=new X(1,0,0),Ic=new X(0,1,0),Pc=new X(0,0,1),Lc={type:"added"},Ju={type:"removed"},vs={type:"childadded",child:null},Xo={type:"childremoved",child:null},qo=!0,Yo=!0,ui=class t extends ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yu++}),this.uuid=Er(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=t.DEFAULT_UP.clone();let e=new X,n=new Bi,i=new hi,s=new X(1,1,1);function r(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Pt},normalMatrix:{value:new We}}),this.matrix=new Pt,this.matrixWorld=new Pt,this.matrixAutoUpdate=qo,this.matrixWorldAutoUpdate=Yo,this.matrixWorldNeedsUpdate=!1,this.layers=new rr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return xs.setFromAxisAngle(e,n),this.quaternion.multiply(xs),this}rotateOnWorldAxis(e,n){return xs.setFromAxisAngle(e,n),this.quaternion.premultiply(xs),this}rotateX(e){return this.rotateOnAxis(Cc,e)}rotateY(e){return this.rotateOnAxis(Ic,e)}rotateZ(e){return this.rotateOnAxis(Pc,e)}translateOnAxis(e,n){return Rc.copy(e).applyQuaternion(this.quaternion),this.position.add(Rc.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(Cc,e)}translateY(e){return this.translateOnAxis(Ic,e)}translateZ(e){return this.translateOnAxis(Pc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Mi.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?Dr.copy(e):Dr.set(e,n,i);let s=this.parent;this.updateWorldMatrix(!0,!1),$s.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mi.lookAt($s,Dr,this.up):Mi.lookAt(Dr,$s,this.up),this.quaternion.setFromRotationMatrix(Mi),s&&(Mi.extractRotation(s.matrixWorld),xs.setFromRotationMatrix(Mi),this.quaternion.premultiply(xs.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(ke("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Lc),vs.child=e,this.dispatchEvent(vs),vs.child=null):ke("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(Ju),Xo.child=e,this.dispatchEvent(Xo),Xo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Mi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Mi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Mi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Lc),vs.child=e,this.dispatchEvent(vs),vs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,n);if(a!==void 0)return a}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($s,e,Zu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($s,$u,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(e)}traverseAncestors(e){let n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let n=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=n-r[0]*n-r[4]*i-r[8]*s,r[13]+=i-r[1]*n-r[5]*i-r[9]*s,r[14]+=s-r[2]*n-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(n){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),f=a(e.shapes),u=a(e.skeletons),_=a(e.animations),x=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),_.length>0&&(i.animations=_),x.length>0&&(i.nodes=x)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return oi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),qo}static set DEFAULT_MATRIX_AUTO_UPDATE(e){oi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),qo=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return oi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Yo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){oi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Yo=e}};ui.DEFAULT_UP=new X(0,1,0);var Ei=class extends ui{constructor(){super(),this.isGroup=!0,this.type="Group"}},ju={type:"move"},Ds=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ei,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ei,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ei,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let n=this._hand;if(n)for(let i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let S of e.hand.values()){let p=n.getJointPose(S,i),g=this._getHandJoint(c,S);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),_=.02,x=.005;c.inputState.pinching&&u>_+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=_-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=n.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=n.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ju)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){let i=new Ei;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}},Ch={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yn={h:0,s:0,l:0},Ji={h:0,s:0,l:0};function Zo(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}var ot=class{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=wn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Qe.colorSpaceToWorking(this,n),this}setRGB(e,n,i,s=Qe.workingColorSpace){return this.r=e,this.g=n,this.b=i,Qe.colorSpaceToWorking(this,s),this}setHSL(e,n,i,s=Qe.workingColorSpace){if(e=zu(e,1),n=et(n,0,1),i=et(i,0,1),n===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+n):i+n-i*n,a=2*i-r;this.r=Zo(a,r,e+1/3),this.g=Zo(a,r,e),this.b=Zo(a,r,e-1/3)}return Qe.colorSpaceToWorking(this,s),this}setStyle(e,n=wn){function i(r){r!==void 0&&parseFloat(r)<1&&Ve("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,n);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,n);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,n);break;default:Ve("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(r,16),n);Ve("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=wn){let i=Ch[e.toLowerCase()];return i!==void 0?this.setHex(i,n):Ve("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=wi(e.r),this.g=wi(e.g),this.b=wi(e.b),this}copyLinearToSRGB(e){return this.r=Cs(e.r),this.g=Cs(e.g),this.b=Cs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=wn){return Qe.workingToColorSpace(cn.copy(this),e),Math.round(et(cn.r*255,0,255))*65536+Math.round(et(cn.g*255,0,255))*256+Math.round(et(cn.b*255,0,255))}getHexString(e=wn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=Qe.workingColorSpace){Qe.workingToColorSpace(cn.copy(this),n);let i=cn.r,s=cn.g,r=cn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,n=Qe.workingColorSpace){return Qe.workingToColorSpace(cn.copy(this),n),e.r=cn.r,e.g=cn.g,e.b=cn.b,e}getStyle(e=wn){Qe.workingToColorSpace(cn.copy(this),e);let n=cn.r,i=cn.g,s=cn.b;return e!==wn?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,n,i){return this.getHSL(Yn),this.setHSL(Yn.h+e,Yn.s+n,Yn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(Yn),e.getHSL(Ji),Yn.s===0&&(Yn.h=Ji.h),Ji.s===0&&(Ji.h=Yn.h);let i=ko(Yn.h,Ji.h,n),s=ko(Yn.s,Ji.s,n),r=ko(Yn.l,Ji.l,n);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let n=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*n+r[3]*i+r[6]*s,this.g=r[1]*n+r[4]*i+r[7]*s,this.b=r[2]*n+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},cn=new ot;ot.NAMES=Ch;var ar=class extends ui{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bi,this.environmentIntensity=1,this.environmentRotation=new Bi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}},Zn=new X,Si=new X,$o=new X,bi=new X,ys=new X,Ms=new X,Dc=new X,Jo=new X,jo=new X,Ko=new X,Qo=new At,el=new At,tl=new At,or=class t{constructor(e=new X,n=new X,i=new X){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,s){s.subVectors(i,n),Zn.subVectors(e,n),s.cross(Zn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,n,i,s,r){Zn.subVectors(s,n),Si.subVectors(i,n),$o.subVectors(e,n);let a=Zn.dot(Zn),o=Zn.dot(Si),l=Zn.dot($o),c=Si.dot(Si),h=Si.dot($o),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,_=(c*l-o*h)*u,x=(a*h-o*l)*u;return r.set(1-_-x,x,_)}static containsPoint(e,n,i,s){return this.getBarycoord(e,n,i,s,bi)===null?!1:bi.x>=0&&bi.y>=0&&bi.x+bi.y<=1}static getInterpolation(e,n,i,s,r,a,o,l){return this.getBarycoord(e,n,i,s,bi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,bi.x),l.addScaledVector(a,bi.y),l.addScaledVector(o,bi.z),l)}static getInterpolatedAttribute(e,n,i,s,r,a){return Qo.setScalar(0),el.setScalar(0),tl.setScalar(0),Qo.fromBufferAttribute(e,n),el.fromBufferAttribute(e,i),tl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Qo,r.x),a.addScaledVector(el,r.y),a.addScaledVector(tl,r.z),a}static isFrontFacing(e,n,i,s){return Zn.subVectors(i,n),Si.subVectors(e,n),Zn.cross(Si).dot(s)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,s){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,n,i,s){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Zn.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),Zn.cross(Si).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return t.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return t.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,s,r){return t.getInterpolation(e,this.a,this.b,this.c,n,i,s,r)}containsPoint(e){return t.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return t.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){let i=this.a,s=this.b,r=this.c,a,o;ys.subVectors(s,i),Ms.subVectors(r,i),Jo.subVectors(e,i);let l=ys.dot(Jo),c=Ms.dot(Jo);if(l<=0&&c<=0)return n.copy(i);jo.subVectors(e,s);let h=ys.dot(jo),f=Ms.dot(jo);if(h>=0&&f<=h)return n.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),n.copy(i).addScaledVector(ys,a);Ko.subVectors(e,r);let _=ys.dot(Ko),x=Ms.dot(Ko);if(x>=0&&_<=x)return n.copy(r);let S=_*c-l*x;if(S<=0&&c>=0&&x<=0)return o=c/(c-x),n.copy(i).addScaledVector(Ms,o);let p=h*x-_*f;if(p<=0&&f-h>=0&&_-x>=0)return Dc.subVectors(r,s),o=(f-h)/(f-h+(_-x)),n.copy(s).addScaledVector(Dc,o);let g=1/(p+S+u);return a=S*g,o=u*g,n.copy(i).addScaledVector(ys,a).addScaledVector(Ms,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},zi=class{constructor(e=new X(1/0,1/0,1/0),n=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint($n.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint($n.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){let i=$n.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(n===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,$n):$n.fromBufferAttribute(r,a),$n.applyMatrix4(e.matrixWorld),this.expandByPoint($n);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Nr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Nr.copy(i.boundingBox)),Nr.applyMatrix4(e.matrixWorld),this.union(Nr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,$n),$n.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Js),Ur.subVectors(this.max,Js),Ss.subVectors(e.a,Js),bs.subVectors(e.b,Js),As.subVectors(e.c,Js),!nl(Ku,Ss,bs,As,Ur)))return!1;Ui.subVectors(bs,Ss),Fi.subVectors(As,bs),ji.subVectors(Ss,As);let n=[0,-Ui.z,Ui.y,0,-Fi.z,Fi.y,0,-ji.z,ji.y,Ui.z,0,-Ui.x,Fi.z,0,-Fi.x,ji.z,0,-ji.x,-Ui.y,Ui.x,0,-Fi.y,Fi.x,0,-ji.y,ji.x,0];return nl(n,Ss,bs,As,Ur)?(Fr.crossVectors(Ui,Fi),n=[Fr.x,Fr.y,Fr.z],nl(n,Ss,bs,As,Ur)):!1}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,$n).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize($n).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ai),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ai=[new X,new X,new X,new X,new X,new X,new X,new X],$n=new X,Nr=new zi,Ss=new X,bs=new X,As=new X,Ui=new X,Fi=new X,ji=new X,Js=new X,Ur=new X,Fr=new X,Ki=new X,Ku=[1,0,0,0,1,0,0,0,1];function nl(t,e,n,i,s){for(let r=0,a=t.length-3;r<=a;r+=3){Ki.fromArray(t,r);let o=s.x*Math.abs(Ki.x)+s.y*Math.abs(Ki.y)+s.z*Math.abs(Ki.z),l=e.dot(Ki),c=n.dot(Ki),h=i.dot(Ki);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ot=new X,Or=new tt,Qu=0,Rn=class extends ci{constructor(e,n,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Qu++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=Ah,this.updateRanges=[],this.gpuType=Gn,this.version=0,this._normalizationScale=e!==void 0?Gl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=n.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Or.fromBufferAttribute(this,n),Or.applyMatrix3(e),this.setXY(n,Or.x,Or.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Ot.fromBufferAttribute(this,n),Ot.applyMatrix3(e),this.setXYZ(n,Ot.x,Ot.y,Ot.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Ot.fromBufferAttribute(this,n),Ot.applyMatrix4(e),this.setXYZ(n,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Ot.fromBufferAttribute(this,n),Ot.applyNormalMatrix(e),this.setXYZ(n,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Ot.fromBufferAttribute(this,n),Ot.transformDirection(e),this.setXYZ(n,Ot.x,Ot.y,Ot.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,s){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,n,i,s,r){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):ku(e,this.array)}_normalize(e){let n=this._normalizationScale;return n!==void 0?Math.round(e*n):Vu(e,this.array)}};var lr=class extends Rn{constructor(e,n,i){super(new Uint16Array(e),n,i)}};var cr=class extends Rn{constructor(e,n,i){super(new Uint32Array(e),n,i)}};var kn=class extends Rn{constructor(e,n,i){super(new Float32Array(e),n,i)}},ed=new zi,js=new X,il=new X,Ns=class{constructor(e=new X,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){let i=this.center;n!==void 0?i.copy(n):ed.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){let i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;js.subVectors(e,this.center);let n=js.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(js,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(il.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(js.copy(e.center).add(il)),this.expandByPoint(js.copy(e.center).sub(il))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},td=0,Bn=new Pt,sl=new ui,Ts=new X,En=new zi,Ks=new zi,si=new X,Br=new X,zr=new X,di=class t extends ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:td++}),this.uuid=Er(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Fu(e)?cr:lr)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new We().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Bn.makeRotationFromQuaternion(e),this.applyMatrix4(Bn),this}rotateX(e){return Bn.makeRotationX(e),this.applyMatrix4(Bn),this}rotateY(e){return Bn.makeRotationY(e),this.applyMatrix4(Bn),this}rotateZ(e){return Bn.makeRotationZ(e),this.applyMatrix4(Bn),this}translate(e,n,i){return Bn.makeTranslation(e,n,i),this.applyMatrix4(Bn),this}scale(e,n,i){return Bn.makeScale(e,n,i),this.applyMatrix4(Bn),this}lookAt(e){return sl.lookAt(e),sl.updateMatrix(),this.applyMatrix4(sl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ts).negate(),this.translate(Ts.x,Ts.y,Ts.z),this}setFromPoints(e){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new kn(i,3))}else{let i=Math.min(e.length,n.count);for(let s=0;s<i;s++){let r=e[s];n.setXYZ(s,r.x,r.y,r.z||0)}e.length>n.count&&Ve("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zi);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,s=n.length;i<s;i++){let r=n[i];En.setFromBufferAttribute(r),this.morphTargetsRelative?(Br.addVectors(this.boundingBox.min,En.min),zr.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(Br),this.boundingBox.expandByPoint(zr)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ns);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){let i=this.boundingSphere.center;if(En.setFromBufferAttribute(e),n)for(let r=0,a=n.length;r<a;r++){let o=n[r];Ks.setFromBufferAttribute(o),this.morphTargetsRelative?(Br.addVectors(En.min,Ks.min),zr.addVectors(En.max,Ks.max),En.expandByPoint(Br),En.expandByPoint(zr)):(En.expandByPoint(Ks.min),En.expandByPoint(Ks.max))}En.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)si.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(si));if(n)for(let r=0,a=n.length;r<a;r++){let o=n[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)si.fromBufferAttribute(o,c),l&&(Ts.fromBufferAttribute(e,c),si.add(Ts)),s=Math.max(s,i.distanceToSquared(si))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,s=n.normal,r=n.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Rn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let C=0;C<i.count;C++)o[C]=new X,l[C]=new X;let h=new X,f=new X,u=new X,_=new tt,x=new tt,S=new tt,p=new X,g=new X;function A(C,I,U){c[C]=c[I]=c[U]=1,h.fromBufferAttribute(i,C),f.fromBufferAttribute(i,I),u.fromBufferAttribute(i,U),_.fromBufferAttribute(r,C),x.fromBufferAttribute(r,I),S.fromBufferAttribute(r,U),f.sub(h),u.sub(h),x.sub(_),S.sub(_);let z=1/(x.x*S.y-S.x*x.y);isFinite(z)&&(p.copy(f).multiplyScalar(S.y).addScaledVector(u,-x.y).multiplyScalar(z),g.copy(u).multiplyScalar(x.x).addScaledVector(f,-S.x).multiplyScalar(z),o[C].add(p),o[I].add(p),o[U].add(p),l[C].add(g),l[I].add(g),l[U].add(g))}let R=this.groups;R.length===0&&(R=[{start:0,count:e.count}]);for(let C=0,I=R.length;C<I;++C){let U=R[C],z=U.start,D=U.count;for(let H=z,V=Math.min(e.count,z+D);H<V;H+=3)A(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let T=new X,w=new X,b=new X,m=new X;function M(C){b.fromBufferAttribute(s,C),m.copy(b);let I=o[C];T.copy(I),T.sub(b.multiplyScalar(b.dot(I))).normalize(),T.lengthSq()===0&&(Math.abs(m.x)<.9?T.set(1,0,0):T.set(0,1,0),T.crossVectors(m,T).normalize()),w.crossVectors(m,I);let z=w.dot(l[C])<0?-1:1;a.setXYZW(C,T.x,T.y,T.z,z)}for(let C=0,I=i.count;C<I;++C)c[C]&&M(C);this._transformed=!0}computeVertexNormals(){let e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new Rn(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let u=0,_=i.count;u<_;u++)i.setXYZ(u,0,0,0);let s=new X,r=new X,a=new X,o=new X,l=new X,c=new X,h=new X,f=new X;if(e)for(let u=0,_=e.count;u<_;u+=3){let x=e.getX(u+0),S=e.getX(u+1),p=e.getX(u+2);s.fromBufferAttribute(n,x),r.fromBufferAttribute(n,S),a.fromBufferAttribute(n,p),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(i,x),l.fromBufferAttribute(i,S),c.fromBufferAttribute(i,p),o.add(h),l.add(h),c.add(h),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(S,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,_=n.count;u<_;u+=3)s.fromBufferAttribute(n,u+0),r.fromBufferAttribute(n,u+1),a.fromBufferAttribute(n,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)si.fromBufferAttribute(e,n),si.normalize(),e.setXYZ(n,si.x,si.y,si.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),_=0,x=0;for(let S=0,p=l.length;S<p;S++){o.isInterleavedBufferAttribute?_=l[S]*o.data.stride+o.offset:_=l[S]*h;for(let g=0;g<h;g++)u[x++]=c[_++]}return new Rn(u,h,f)}if(this.index===null)return Ve("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new t,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);n.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],_=e(u,i);l.push(_)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let _=c[f];h.push(_.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(n))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,_=f.length;u<_;u++)h.push(f[u].clone(n));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var rl=new X,nd=new X,id=new We,Jn=class{constructor(e=new X(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,s){return this.normal.set(e,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){let s=rl.subVectors(i,n).cross(nd.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,i=!0){let s=e.delta(rl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:n.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){let i=n||id.getNormalMatrix(e),s=this.coplanarPoint(rl).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},sd=0,ts=class extends ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sd++}),this.uuid=Er(),this.name="",this.type="Material",this.blending=zs,this.side=Hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xl,this.blendDst=vl,this.blendEquation=ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ot(0,0,0),this.blendAlpha=0,this.depthFunc=Is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=sa,this.stencilZFail=sa,this.stencilZPass=sa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let n in e){let i=e[n];if(i===void 0){Ve(`Material: parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){Ve(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(e){let n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(n){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,n){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ot().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Jn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=n[e.map]||null),e.matcap!==void 0&&(this.matcap=n[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=n[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=n[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=n[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new tt().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=n[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=n[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=n[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=n[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=n[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=n[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=n[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=n[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=n[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=n[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=n[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new tt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=n[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=n[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=n[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=n[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=n[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let n=e.clippingPlanes,i=null;if(n!==null){let s=n.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=n[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ti=new X,al=new X,kr=new X,Vr=new X,va=class{constructor(e=new X,n=new X(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ti)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let n=Ti.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Ti.copy(this.origin).addScaledVector(this.direction,n),Ti.distanceToSquared(e))}distanceSqToSegment(e,n,i,s){al.copy(e).add(n).multiplyScalar(.5),kr.copy(n).sub(e).normalize(),Vr.copy(this.origin).sub(al);let r=e.distanceTo(n)*.5,a=-this.direction.dot(kr),o=Vr.dot(this.direction),l=-Vr.dot(kr),c=Vr.lengthSq(),h=Math.abs(1-a*a),f,u,_,x;if(h>0)if(f=a*l-o,u=a*o-l,x=r*h,f>=0)if(u>=-x)if(u<=x){let S=1/h;f*=S,u*=S,_=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),_=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),_=-f*f+u*(u+2*l)+c;else u<=-x?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),_=-f*f+u*(u+2*l)+c):u<=x?(f=0,u=Math.min(Math.max(-r,-l),r),_=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),_=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),_=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(al).addScaledVector(kr,u),_}intersectSphere(e,n){if(e.radius<0)return null;Ti.subVectors(e.center,this.origin);let i=Ti.dot(this.direction),s=Ti.dot(Ti)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){let i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){let n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(o=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(e){return this.intersectBox(e,Ti)!==null}intersectTriangle(e,n,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=e.x-a.x,u=e.y-a.y,_=e.z-a.z,x=n.x-a.x,S=n.y-a.y,p=n.z-a.z,g=i.x-a.x,A=i.y-a.y,R=i.z-a.z,T=Math.abs(l),w=Math.abs(c),b=Math.abs(h),m,M,C,I,U,z,D,H,V,ee,W,ne;if(T>=w&&T>=b?(C=l,z=f,V=x,ne=g,l>=0?(m=c,M=h,I=u,U=_,D=S,H=p,ee=A,W=R):(m=h,M=c,I=_,U=u,D=p,H=S,ee=R,W=A)):w>=b?(C=c,z=u,V=S,ne=A,c>=0?(m=h,M=l,I=_,U=f,D=p,H=x,ee=R,W=g):(m=l,M=h,I=f,U=_,D=x,H=p,ee=g,W=R)):(C=h,z=_,V=p,ne=R,h>=0?(m=l,M=c,I=f,U=u,D=x,H=S,ee=g,W=A):(m=c,M=l,I=u,U=f,D=S,H=x,ee=A,W=g)),C===0)return null;let Y=m/C,te=M/C,me=1/C,_e=I-Y*z,Ge=U-te*z,K=D-Y*V,ae=H-te*V,Ae=ee-Y*ne,le=W-te*ne,he=Ae*ae-le*K,Ne=_e*le-Ge*Ae,st=K*Ge-ae*_e;if(s){if(he<0||Ne<0||st<0)return null}else if((he<0||Ne<0||st<0)&&(he>0||Ne>0||st>0))return null;let Ue=he+Ne+st;if(Ue===0)return null;let nt=me*(he*z+Ne*V+st*ne);return(Ue>0?nt<0:nt>0)?null:this.at(nt/Ue,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ya=class extends ts{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.combine=yl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Nc=new Pt,Qi=new va,Gr=new Ns,Uc=new X,Hr=new X,Wr=new X,Xr=new X,Fc=new X,Oc=new X,Bc=new X,qr=new tt,Yr=new tt,Zr=new tt,ol=new At,$r=new At,zc=new X,Jr=new X,Vn=class extends ui{constructor(e=new di,n=new ya){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,n){return this.getVertexAttribute("position",e,n)}getVertexAttribute(e,n,i){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(r,n);let l=this.morphTargetInfluences;if(a&&l){$r.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(ol.fromBufferAttribute(a[c],n),o?$r.addScaledVector(ol,f):$r.addScaledVector(ol.sub(i),f))}i.add($r)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Gr.copy(i.boundingSphere),Gr.applyMatrix4(r),Qi.copy(e.ray).recast(e.near),!(Gr.containsPoint(Qi.origin)===!1&&(Qi.intersectSphere(Gr,Uc)===null||Qi.origin.distanceToSquared(Uc)>(e.far-e.near)**2))&&(Nc.copy(r).invert(),Qi.copy(e.ray).applyMatrix4(Nc),!(i.boundingBox!==null&&Qi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,Qi)))}_computeIntersections(e,n,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,_=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,S=u.length;x<S;x++){let p=u[x],g=a[p.materialIndex],A=Math.max(p.start,_.start),R=Math.min(o.count,Math.min(p.start+p.count,_.start+_.count));for(let T=A,w=R;T<w;T+=3){let b=o.getX(T),m=o.getX(T+1),M=o.getX(T+2);s=jr(this,g,e,i,c,h,f,b,m,M),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=p.materialIndex,n.push(s))}}else{let x=Math.max(0,_.start),S=Math.min(o.count,_.start+_.count);for(let p=x,g=S;p<g;p+=3){let A=o.getX(p),R=o.getX(p+1),T=o.getX(p+2);s=jr(this,a,e,i,c,h,f,A,R,T),s&&(s.faceIndex=Math.floor(p/3),n.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,S=u.length;x<S;x++){let p=u[x],g=a[p.materialIndex],A=Math.max(p.start,_.start),R=Math.min(l.count,Math.min(p.start+p.count,_.start+_.count));for(let T=A,w=R;T<w;T+=3){let b=T,m=T+1,M=T+2;s=jr(this,g,e,i,c,h,f,b,m,M),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=p.materialIndex,n.push(s))}}else{let x=Math.max(0,_.start),S=Math.min(l.count,_.start+_.count);for(let p=x,g=S;p<g;p+=3){let A=p,R=p+1,T=p+2;s=jr(this,a,e,i,c,h,f,A,R,T),s&&(s.faceIndex=Math.floor(p/3),n.push(s))}}}};function rd(t,e,n,i,s,r,a,o){let l;if(e.side===_n?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Hi,o),l===null)return null;Jr.copy(o),Jr.applyMatrix4(t.matrixWorld);let c=n.ray.origin.distanceTo(Jr);return c<n.near||c>n.far?null:{distance:c,point:Jr.clone(),object:t}}function jr(t,e,n,i,s,r,a,o,l,c){t.getVertexAttribute("position",o,Hr),t.getVertexAttribute("position",l,Wr),t.getVertexAttribute("position",c,Xr);let h=rd(t,e,n,i,Hr,Wr,Xr,zc);if(h){let f=new X;or.getBarycoord(zc,Hr,Wr,Xr,f),s&&(t.getVertexAttribute("uv",o,qr),t.getVertexAttribute("uv",l,Yr),t.getVertexAttribute("uv",c,Zr),h.uv=new tt().addScaledVector(qr,f.x).addScaledVector(Yr,f.y).addScaledVector(Zr,f.z)),r&&(t.getVertexAttribute("uv1",o,qr),t.getVertexAttribute("uv1",l,Yr),t.getVertexAttribute("uv1",c,Zr),h.uv1=new tt().addScaledVector(qr,f.x).addScaledVector(Yr,f.y).addScaledVector(Zr,f.z)),a&&(t.getVertexAttribute("normal",o,Fc),t.getVertexAttribute("normal",l,Oc),t.getVertexAttribute("normal",c,Bc),h.normal=new X().addScaledVector(Fc,f.x).addScaledVector(Oc,f.y).addScaledVector(Bc,f.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new X,materialIndex:0};or.getNormal(Hr,Wr,Xr,u.normal),h.face=u,h.barycoord=f}return h}var Ma=class extends bn{constructor(e=null,n=1,i=1,s,r,a,o,l,c=wt,h=wt,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var es=new Ns,ad=new tt(.5,.5),Kr=new X,ns=class{constructor(e=new Jn,n=new Jn,i=new Jn,s=new Jn,r=new Jn,a=new Jn){this.planes=[e,n,i,s,r,a]}set(e,n,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(n),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=zn,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],_=r[7],x=r[8],S=r[9],p=r[10],g=r[11],A=r[12],R=r[13],T=r[14],w=r[15];if(s[0].setComponents(c-a,_-h,g-x,w-A).normalize(),s[1].setComponents(c+a,_+h,g+x,w+A).normalize(),s[2].setComponents(c+o,_+f,g+S,w+R).normalize(),s[3].setComponents(c-o,_-f,g-S,w-R).normalize(),i)s[4].setComponents(l,u,p,T).normalize(),s[5].setComponents(c-l,_-u,g-p,w-T).normalize();else if(s[4].setComponents(c-l,_-u,g-p,w-T).normalize(),n===zn)s[5].setComponents(c+l,_+u,g+p,w+T).normalize();else if(n===nr)s[5].setComponents(l,u,p,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),es.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),es.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(es)}intersectsSprite(e){es.center.set(0,0,0);let n=ad.distanceTo(e.center);return es.radius=.7071067811865476+n,es.applyMatrix4(e.matrixWorld),this.intersectsSphere(es)}intersectsSphere(e){let n=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(n[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let n=this.planes;for(let i=0;i<6;i++){let s=n[i];if(Kr.x=s.normal.x>0?e.max.x:e.min.x,Kr.y=s.normal.y>0?e.max.y:e.min.y,Kr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Kr)<0)return!1}return!0}containsPoint(e){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},kc=new Pt,Sa=class t{constructor(){this.coordinateSystem=zn,this._frustums=[],this._count=0}setFromArrayCamera(e){let n=e.cameras,i=this._frustums;for(let s=0;s<n.length;s++){let r=n[s];kc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new ns),i[s].setFromProjectionMatrix(kc,r.coordinateSystem,r.reversedDepth)}return this._count=n.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(e))return!0;return!1}containsPoint(e){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let n=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)n[s]===void 0&&(n[s]=new ns),n[s].copy(i[s]);return this._count=e._count,this}clone(){return new t().copy(this)}};var hr=class extends bn{constructor(e=[],n=Ci,i,s,r,a,o,l,c,h){super(e,n,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Ri=class extends bn{constructor(e,n,i=jn,s,r,a,o=wt,l=wt,c,h=li,f=1){if(h!==li&&h!==gi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:n,depth:f};super(u,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ls(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let n=super.toJSON(e);return n.compareFunction=this.compareFunction,n}},ur=class extends Ri{constructor(e,n=jn,i=Ci,s,r,a=wt,o=wt,l,c=li){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,n,i,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},dr=class extends bn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Us=class t extends di{constructor(e=1,n=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,_=0;x("z","y","x",-1,-1,i,n,e,a,r,0),x("z","y","x",1,-1,i,n,-e,a,r,1),x("x","z","y",1,1,e,i,n,s,a,2),x("x","z","y",1,-1,e,i,-n,s,a,3),x("x","y","z",1,-1,e,n,i,s,r,4),x("x","y","z",-1,-1,e,n,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new kn(c,3)),this.setAttribute("normal",new kn(h,3)),this.setAttribute("uv",new kn(f,2));function x(S,p,g,A,R,T,w,b,m,M,C){let I=T/m,U=w/M,z=T/2,D=w/2,H=b/2,V=m+1,ee=M+1,W=0,ne=0,Y=new X;for(let te=0;te<ee;te++){let me=te*U-D;for(let _e=0;_e<V;_e++){let Ge=_e*I-z;Y[S]=Ge*A,Y[p]=me*R,Y[g]=H,c.push(Y.x,Y.y,Y.z),Y[S]=0,Y[p]=0,Y[g]=b>0?1:-1,h.push(Y.x,Y.y,Y.z),f.push(_e/m),f.push(1-te/M),W+=1}}for(let te=0;te<M;te++)for(let me=0;me<m;me++){let _e=u+me+V*te,Ge=u+me+V*(te+1),K=u+(me+1)+V*(te+1),ae=u+(me+1)+V*te;l.push(_e,Ge,ae),l.push(Ge,K,ae),ne+=6}o.addGroup(_,ne,C),_+=ne,u+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var fr=class t extends di{constructor(e=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:s};let r=e/2,a=n/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,f=e/o,u=n/l,_=[],x=[],S=[],p=[];for(let g=0;g<h;g++){let A=g*u-a;for(let R=0;R<c;R++){let T=R*f-r;x.push(T,-A,0),S.push(0,0,1),p.push(R/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let A=0;A<o;A++){let R=A+c*g,T=A+c*(g+1),w=A+1+c*(g+1),b=A+1+c*g;_.push(R,T,b),_.push(T,w,b)}this.setIndex(_),this.setAttribute("position",new kn(x,3)),this.setAttribute("normal",new kn(S,3)),this.setAttribute("uv",new kn(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.widthSegments,e.heightSegments)}};function os(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let s=t[n][i];if(Vc(s))s.isRenderTargetTexture?(Ve("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=s.clone();else if(Array.isArray(s))if(Vc(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[n][i]=r}else e[n][i]=s.slice();else e[n][i]=s}}return e}function hn(t){let e={};for(let n=0;n<t.length;n++){let i=os(t[n]);for(let s in i)e[s]=i[s]}return e}function Vc(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function od(t){let e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function Hl(t){let e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Qe.workingColorSpace}var Ih={clone:os,merge:hn},ld=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,fi=class extends ts{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ld,this.fragmentShader=cd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=os(e.uniforms),this.uniformsGroups=od(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?n.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?n.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[s]={type:"m4",value:a.toArray()}:n.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(e,n){if(super.fromJSON(e,n),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=n[s.value]||null;break;case"c":this.uniforms[i].value=new ot().setHex(s.value);break;case"v2":this.uniforms[i].value=new tt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new X().fromArray(s.value);break;case"v4":this.uniforms[i].value=new At().fromArray(s.value);break;case"m3":this.uniforms[i].value=new We().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Pt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Fs=class extends fi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var ba=class extends ts{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Aa=class extends ts{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Es(t,e){return!t||t.constructor===e?t:typeof e.BYTES_PER_ELEMENT=="number"?new e(t):Array.prototype.slice.call(t)}function Qr(t){return t!==void 0&&t.inTangents!==void 0&&t.outTangents!==void 0}var ki=class{constructor(e,n,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let n=this.parameterPositions,i=this._cachedIndex,s=n[i],r=n[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=n[++i],e<s)break e}a=n.length;break t}if(!(e>=r)){let o=n[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=n[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<n[o]?a=o:i=o+1}if(s=n[i],r=n[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let n=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)n[a]=i[r+a];return n}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ta=class extends ki{constructor(e,n,i,s){super(e,n,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:cl,endingEnd:cl}}intervalChanged_(e,n,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case hl:r=e,o=2*n-i;break;case ul:r=s.length-2,o=n+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case hl:a=e,l=2*i-n;break;case ul:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=n}let c=(i-n)*.5,h=this.valueSize;this._weightPrev=c/(n-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,_=this._weightNext,x=(i-n)/(s-n),S=x*x,p=S*x,g=-u*p+2*u*S-u*x,A=(1+u)*p+(-1.5-2*u)*S+(-.5+u)*x+1,R=(-1-_)*p+(1.5+_)*S+.5*x,T=_*p-_*S;for(let w=0;w!==o;++w)r[w]=g*a[h+w]+A*a[c+w]+R*a[l+w]+T*a[f+w];return r}},Ea=class extends ki{constructor(e,n,i,s){super(e,n,i,s)}interpolate_(e,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-n)/(s-n),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},wa=class extends ki{constructor(e,n,i,s){super(e,n,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ra=class extends ki{interpolate_(e,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let x=(i-n)/(s-n),S=1-x;for(let p=0;p!==o;++p)r[p]=a[c+p]*S+a[l+p]*x;return r}let u=o*2,_=e-1;for(let x=0;x!==o;++x){let S=a[c+x],p=a[l+x],g=_*u+x*2,A=f[g],R=f[g+1],T=e*u+x*2,w=h[T],b=h[T+1],m=ud(i,n,A,w,s);r[x]=Ph(m,S,R,b,p)}return r}};function Ph(t,e,n,i,s){let r=1-t;return r*r*r*e+3*r*r*t*n+3*r*t*t*i+t*t*t*s}function hd(t,e,n,i,s){let r=1-t;return 3*r*r*(n-e)+6*r*t*(i-n)+3*t*t*(s-i)}function ud(t,e,n,i,s){let r=(t-e)/(s-e);for(let a=0;a<8;a++){let o=Ph(r,e,n,i,s)-t;if(Math.abs(o)<1e-10)break;let l=hd(r,e,n,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var In=class{constructor(e,n,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Es(n,this.TimeBufferType),this.values=Es(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let n=e.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(e);else{i={name:e.name,times:Es(e.times,Array),values:Es(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Qr(e.settings)&&(i.settings={inTangents:Es(e.settings.inTangents,Array),outTangents:Es(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new wa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ea(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ta(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let n=new Ra(this.times,this.values,this.getValueSize(),e);return this.settings&&(n.inTangents=this.settings.inTangents,n.outTangents=this.settings.outTangents),n}setInterpolation(e){let n;switch(e){case Qs:n=this.InterpolantFactoryMethodDiscrete;break;case pa:n=this.InterpolantFactoryMethodLinear;break;case ia:n=this.InterpolantFactoryMethodSmooth;break;case ll:n=this.InterpolantFactoryMethodBezier;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ve("KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qs;case this.InterpolantFactoryMethodLinear:return pa;case this.InterpolantFactoryMethodSmooth:return ia;case this.InterpolantFactoryMethodBezier:return ll}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]+=e;Qr(this.settings)&&(Gc(this.settings.inTangents,e),Gc(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]*=e;Qr(this.settings)&&(Hc(this.settings.inTangents,e),Hc(this.settings.outTangents,e))}return this}trim(e,n){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>n;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(ke("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(ke("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){ke("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){ke("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Bu(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){ke("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ia,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let f=o*i,u=f-i,_=f+i;for(let x=0;x!==i;++x){let S=n[f+x];if(S!==n[u+x]||S!==n[_+x]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*i,u=a*i;for(let _=0;_!==i;++_)n[u+_]=n[f+_]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)n[l+c]=n[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=n.slice(0,a*i)):(this.times=e,this.values=n),this}clone(){let e=this.times.slice(),n=this.values.slice(),i=this.constructor,s=new i(this.name,e,n);return s.createInterpolant=this.createInterpolant,Qr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Gc(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]+=e}function Hc(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]*=e}In.prototype.ValueTypeName="";In.prototype.TimeBufferType=Float32Array;In.prototype.ValueBufferType=Float32Array;In.prototype.DefaultInterpolation=pa;var Vi=class extends In{constructor(e,n,i){super(e,n,i)}};Vi.prototype.ValueTypeName="bool";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=Qs;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ca=class extends In{constructor(e,n,i,s){super(e,n,i,s)}};Ca.prototype.ValueTypeName="color";var Ia=class extends In{constructor(e,n,i,s){super(e,n,i,s)}};Ia.prototype.ValueTypeName="number";var Pa=class extends ki{constructor(e,n,i,s){super(e,n,i,s)}interpolate_(e,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-n)/(s-n),c=e*o;for(let h=c+o;c!==h;c+=4)hi.slerpFlat(r,0,a,c-o,a,c,l);return r}},pr=class extends In{constructor(e,n,i,s){super(e,n,i,s)}InterpolantFactoryMethodLinear(e){return new Pa(this.times,this.values,this.getValueSize(),e)}};pr.prototype.ValueTypeName="quaternion";pr.prototype.InterpolantFactoryMethodSmooth=void 0;var Gi=class extends In{constructor(e,n,i){super(e,n,i)}};Gi.prototype.ValueTypeName="string";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=Qs;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var La=class extends In{constructor(e,n,i,s){super(e,n,i,s)}};La.prototype.ValueTypeName="vector";var Da=class{constructor(e,n,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=n,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let _=c[f],x=c[f+1];if(_.global&&(_.lastIndex=0),_.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Lh=new Da,Na=class{constructor(e){this.manager=e!==void 0?e:Lh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,n){let i=this;return new Promise(function(s,r){i.load(e,s,n,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Na.DEFAULT_MATERIAL_NAME="__DEFAULT";var ea=new X,ta=new hi,ri=new X,mr=class extends ui{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pt,this.projectionMatrix=new Pt,this.projectionMatrixInverse=new Pt,this.coordinateSystem=zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ea,ta,ri),ri.x===1&&ri.y===1&&ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ea,ta,ri.set(1,1,1)).invert()}updateWorldMatrix(e,n,i=!1){let s=super.updateWorldMatrix(e,n,i);return this.matrixWorld.decompose(ea,ta,ri),ri.x===1&&ri.y===1&&ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ea,ta,ri.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Oi=new X,Wc=new tt,Xc=new tt,mn=class extends mr{constructor(e=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let n=.5*this.getFilmHeight()/e;this.fov=ma*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(zo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ma*2*Math.atan(Math.tan(zo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){Oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Oi.x,Oi.y).multiplyScalar(-e/Oi.z),Oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Oi.x,Oi.y).multiplyScalar(-e/Oi.z)}getViewSize(e,n){return this.getViewBounds(e,Wc,Xc),n.subVectors(Xc,Wc)}setViewOffset(e,n,i,s,r,a){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,n=e*Math.tan(zo*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,n-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}};var Ua=class extends mr{constructor(e=-1,n=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+n,l=s-n;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}};var ws=-90,Rs=1,Os=class extends ui{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new mn(ws,Rs,e,n);s.layers=this.layers,this.add(s);let r=new mn(ws,Rs,e,n);r.layers=this.layers,this.add(r);let a=new mn(ws,Rs,e,n);a.layers=this.layers,this.add(a);let o=new mn(ws,Rs,e,n);o.layers=this.layers,this.add(o);let l=new mn(ws,Rs,e,n);l.layers=this.layers,this.add(l);let c=new mn(ws,Rs,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,n=this.children.concat(),[i,s,r,a,o,l]=n;for(let c of n)this.remove(c);if(e===zn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===nr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),_=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let S=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(n,r),e.setRenderTarget(i,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(n,a),e.setRenderTarget(i,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(n,o),e.setRenderTarget(i,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(n,l),e.setRenderTarget(i,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(n,c),i.texture.mipmapsAutoUpdate=S,e.setRenderTarget(i,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(n,h),e.setRenderTarget(f,u,_),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},Fa=class extends mn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Wl="\\[\\]\\.:\\/",dd=new RegExp("["+Wl+"]","g"),Xl="[^"+Wl+"]",fd="[^"+Wl.replace("\\.","")+"]",pd=/((?:WC+[\/:])*)/.source.replace("WC",Xl),md=/(WCOD+)?/.source.replace("WCOD",fd),gd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Xl),_d=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Xl),xd=new RegExp("^"+pd+md+gd+_d+"$"),vd=["material","materials","bones","map"],na=["__proto__","constructor","prototype"],dl=class{constructor(e,n,i){let s=i||bt.parseTrackName(n);this._targetGroup=e,this._bindings=e.subscribe_(n,s)}getValue(e,n){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,n)}setValue(e,n){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,n)}bind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].bind()}unbind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].unbind()}},bt=class t{constructor(e,n,i){this.path=n,this.parsedPath=i||t.parseTrackName(n),this.node=t.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,n,i){return e&&e.isAnimationObjectGroup?new t.Composite(e,n,i):new t(e,n,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(dd,"")}static parseTrackName(e){let n=xd.exec(e);if(n===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);vd.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,n){if(n===void 0||n===""||n==="."||n===-1||n===e.name||n===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(n);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===n||o.uuid===n)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,n){e[n]=this.targetObject[this.propertyName]}_getValue_array(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[n++]=i[s]}_getValue_arrayElement(e,n){e[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,n){this.resolvedProperty.toArray(e,n)}_setValue_direct(e,n){this.targetObject[this.propertyName]=e[n]}_setValue_direct_setNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[n++]}_setValue_array_setNeedsUpdate(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,n){this.resolvedProperty[this.propertyIndex]=e[n]}_setValue_arrayElement_setNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,n){this.resolvedProperty.fromArray(e,n)}_setValue_fromArray_setNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,n){this.bind(),this.getValue(e,n)}_setValue_unbound(e,n){this.bind(),this.setValue(e,n)}bind(){let e=this.node,n=this.parsedPath,i=n.objectName,s=n.propertyName,r=n.propertyIndex;if(e||(e=t.findNode(this.rootNode,n.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ve("PropertyBinding: No target node found for track: "+this.path+".");return}if(na.includes(i)||na.includes(n.objectIndex)||na.includes(s)||na.includes(r)){ke("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=n.objectIndex;switch(i){case"materials":if(!e.material){ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ke("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ke("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ke("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){ke("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){ke("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=n.nodeName;ke("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){ke("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};bt.Composite=dl;bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};bt.prototype.GetterByBindingType=[bt.prototype._getValue_direct,bt.prototype._getValue_array,bt.prototype._getValue_arrayElement,bt.prototype._getValue_toArray];bt.prototype.SetterByBindingTypeAndVersioning=[[bt.prototype._setValue_direct,bt.prototype._setValue_direct_setNeedsUpdate,bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_array,bt.prototype._setValue_array_setNeedsUpdate,bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_arrayElement,bt.prototype._setValue_arrayElement_setNeedsUpdate,bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_fromArray,bt.prototype._setValue_fromArray_setNeedsUpdate,bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var p1=new Float32Array(1);var fl=class{static{this.prototype.isMatrix2=!0}constructor(e,n,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,n,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,n=0){for(let i=0;i<4;i++)this.elements[i]=e[i+n];return this}set(e,n,i,s){let r=this.elements;return r[0]=e,r[2]=n,r[1]=i,r[3]=s,this}};function ql(t,e,n,i){let s=yd(i);switch(n){case Nl:return t*e;case Fl:return t*e/s.components*s.byteLength;case Va:return t*e/s.components*s.byteLength;case Xi:return t*e*2/s.components*s.byteLength;case Ga:return t*e*2/s.components*s.byteLength;case Ul:return t*e*3/s.components*s.byteLength;case Qn:return t*e*4/s.components*s.byteLength;case Ha:return t*e*4/s.components*s.byteLength;case vr:case yr:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Mr:case Sr:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Xa:case Ya:return Math.max(t,16)*Math.max(e,8)/4;case Wa:case qa:return Math.max(t,8)*Math.max(e,8)/2;case Za:case $a:case ja:case Ka:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Ja:case br:case Qa:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case eo:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case to:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case no:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case io:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case so:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case ro:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case ao:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case oo:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case lo:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case co:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case ho:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case uo:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case fo:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case po:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case mo:case go:case _o:return Math.ceil(t/4)*Math.ceil(e/4)*16;case xo:case vo:return Math.ceil(t/4)*Math.ceil(e/4)*8;case Ar:case yo:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function yd(t){switch(t){case Pn:case Il:return{byteLength:1,components:1};case ks:case Pl:case Kn:return{byteLength:2,components:1};case za:case ka:return{byteLength:2,components:4};case jn:case Ba:case Gn:return{byteLength:4,components:1};case Ll:case Dl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ve("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function eu(){let t=null,e=!1,n=null,i=null;function s(r,a){i=t.requestAnimationFrame(s),n(r,a)}return{start:function(){e!==!0&&n!==null&&t!==null&&(i=t.requestAnimationFrame(s),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){n=r},setContext:function(r){t=r}}}function Sd(t){let e=new WeakMap;function n(l,c){let h=l.array,f=l.usage,u=h.byteLength,_=t.createBuffer();t.bindBuffer(c,_),t.bufferData(c,h,f),l.onUploadCallback();let x;if(h instanceof Float32Array)x=t.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)x=t.HALF_FLOAT;else if(h instanceof Uint16Array)x=t.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=t.SHORT;else if(h instanceof Uint32Array)x=t.UNSIGNED_INT;else if(h instanceof Int32Array)x=t.INT;else if(h instanceof Int8Array)x=t.BYTE;else if(h instanceof Uint8Array)x=t.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:_,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let f=c.array,u=c.updateRanges;if(t.bindBuffer(h,l),u.length===0)t.bufferSubData(h,0,f);else{u.sort(s);let _=0;for(let x=1;x<u.length;x++){let S=u[_],p=u[x];p.start<=S.start+S.count+1?S.count=Math.max(S.count,p.start+p.count-S.start):(++_,u[_]=p)}u.length=_+1;for(let x=0,S=u.length;x<S;x++){let p=u[x];t.bufferSubData(h,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(t.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,n(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var bd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ad=`#ifdef USE_ALPHAHASH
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
#endif`,Td=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ed=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cd=`#ifdef USE_AOMAP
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
#endif`,Id=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Pd=`#ifdef USE_BATCHING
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
#endif`,Ld=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Dd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Nd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ud=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Fd=`#ifdef USE_IRIDESCENCE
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
#endif`,Od=`#ifdef USE_BUMPMAP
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
#endif`,Bd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,kd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Hd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Wd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Xd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,qd=`#define PI 3.141592653589793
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
} // validated`,Yd=`vec3 transformedNormal = objectNormal;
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
#endif`,Zd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$d=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Kd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ef=`#ifdef USE_ENVMAP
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
#endif`,tf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,nf=`#ifdef USE_ENVMAP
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
#endif`,sf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rf=`#ifdef USE_ENVMAP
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
#endif`,af=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,of=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hf=`#ifdef USE_GRADIENTMAP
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
}`,uf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,df=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ff=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,pf=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,mf=`#ifdef USE_ANISOTROPY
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
#endif`,gf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_f=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,yf=`PhysicalMaterial material;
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
#endif`,Mf=`uniform sampler2D dfgLUT;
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
}`,Sf=`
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
#endif`,bf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Af=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Tf=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ef=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,If=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Pf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Lf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Df=`#if defined( USE_POINTS_UV )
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
#endif`,Nf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Uf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ff=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Of=`#if defined( USE_MORPHCOLORS )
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
#endif`,Bf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zf=`#ifdef USE_MORPHTARGETS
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
#endif`,kf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Gf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Hf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,qf=`#ifdef USE_NORMALMAP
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
#endif`,Yf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$f=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Jf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Kf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Qf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ep=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,np=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ip=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ap=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,op=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,lp=`float getShadowMask() {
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
}`,cp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hp=`#ifdef USE_SKINNING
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
#endif`,up=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,dp=`#ifdef USE_SKINNING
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
#endif`,fp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,pp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_p=`#ifdef USE_TRANSMISSION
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
#endif`,xp=`#ifdef USE_TRANSMISSION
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
#endif`,vp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,bp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ap=`uniform sampler2D t2D;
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
}`,Tp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ep=`uniform float backgroundBlurriness;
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
}`,wp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cp=`#include <common>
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
}`,Ip=`#if DEPTH_PACKING == 3200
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
}`,Pp=`#define DISTANCE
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
}`,Lp=`#define DISTANCE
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
}`,Dp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Np=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Up=`uniform float scale;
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
}`,Fp=`uniform vec3 diffuse;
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
}`,Op=`#include <common>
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
}`,Bp=`uniform vec3 diffuse;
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
}`,zp=`#define LAMBERT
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
}`,kp=`#define LAMBERT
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
}`,Vp=`#define MATCAP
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
}`,Gp=`#define MATCAP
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
}`,Hp=`#define NORMAL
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
}`,Wp=`#define NORMAL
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
}`,Xp=`#define PHONG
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
}`,qp=`#define PHONG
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
}`,Yp=`#define STANDARD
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
}`,Zp=`#define STANDARD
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
}`,$p=`#define TOON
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
}`,Jp=`#define TOON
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
}`,jp=`uniform float size;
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
}`,Kp=`uniform vec3 diffuse;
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
}`,Qp=`#include <common>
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
}`,em=`uniform vec3 color;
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
}`,tm=`uniform float rotation;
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
}`,nm=`uniform vec3 diffuse;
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
}`,qe={alphahash_fragment:bd,alphahash_pars_fragment:Ad,alphamap_fragment:Td,alphamap_pars_fragment:Ed,alphatest_fragment:wd,alphatest_pars_fragment:Rd,aomap_fragment:Cd,aomap_pars_fragment:Id,batching_pars_vertex:Pd,batching_vertex:Ld,begin_vertex:Dd,beginnormal_vertex:Nd,bsdfs:Ud,iridescence_fragment:Fd,bumpmap_pars_fragment:Od,clipping_planes_fragment:Bd,clipping_planes_pars_fragment:zd,clipping_planes_pars_vertex:kd,clipping_planes_vertex:Vd,color_fragment:Gd,color_pars_fragment:Hd,color_pars_vertex:Wd,color_vertex:Xd,common:qd,defaultnormal_vertex:Yd,displacementmap_pars_vertex:Zd,displacementmap_vertex:$d,emissivemap_fragment:Jd,emissivemap_pars_fragment:jd,colorspace_fragment:Kd,colorspace_pars_fragment:Qd,envmap_fragment:ef,envmap_common_pars_fragment:tf,envmap_pars_fragment:nf,envmap_pars_vertex:sf,envmap_physical_pars_fragment:mf,envmap_vertex:rf,fog_vertex:af,fog_pars_vertex:of,fog_fragment:lf,fog_pars_fragment:cf,gradientmap_pars_fragment:hf,lightmap_pars_fragment:uf,lights_lambert_fragment:df,lights_lambert_pars_fragment:ff,lights_pars_begin:pf,lights_toon_fragment:gf,lights_toon_pars_fragment:_f,lights_phong_fragment:xf,lights_phong_pars_fragment:vf,lights_physical_fragment:yf,lights_physical_pars_fragment:Mf,lights_fragment_begin:Sf,lights_fragment_maps:bf,lights_fragment_end:Af,lightprobes_pars_fragment:Tf,logdepthbuf_fragment:Ef,logdepthbuf_pars_fragment:wf,logdepthbuf_pars_vertex:Rf,logdepthbuf_vertex:Cf,map_fragment:If,map_pars_fragment:Pf,map_particle_fragment:Lf,map_particle_pars_fragment:Df,metalnessmap_fragment:Nf,metalnessmap_pars_fragment:Uf,morphinstance_vertex:Ff,morphcolor_vertex:Of,morphnormal_vertex:Bf,morphtarget_pars_vertex:zf,morphtarget_vertex:kf,normal_fragment_begin:Vf,normal_fragment_maps:Gf,normal_pars_fragment:Hf,normal_pars_vertex:Wf,normal_vertex:Xf,normalmap_pars_fragment:qf,clearcoat_normal_fragment_begin:Yf,clearcoat_normal_fragment_maps:Zf,clearcoat_pars_fragment:$f,iridescence_pars_fragment:Jf,opaque_fragment:jf,packing:Kf,premultiplied_alpha_fragment:Qf,project_vertex:ep,dithering_fragment:tp,dithering_pars_fragment:np,roughnessmap_fragment:ip,roughnessmap_pars_fragment:sp,shadowmap_pars_fragment:rp,shadowmap_pars_vertex:ap,shadowmap_vertex:op,shadowmask_pars_fragment:lp,skinbase_vertex:cp,skinning_pars_vertex:hp,skinning_vertex:up,skinnormal_vertex:dp,specularmap_fragment:fp,specularmap_pars_fragment:pp,tonemapping_fragment:mp,tonemapping_pars_fragment:gp,transmission_fragment:_p,transmission_pars_fragment:xp,uv_pars_fragment:vp,uv_pars_vertex:yp,uv_vertex:Mp,worldpos_vertex:Sp,background_vert:bp,background_frag:Ap,backgroundCube_vert:Tp,backgroundCube_frag:Ep,cube_vert:wp,cube_frag:Rp,depth_vert:Cp,depth_frag:Ip,distance_vert:Pp,distance_frag:Lp,equirect_vert:Dp,equirect_frag:Np,linedashed_vert:Up,linedashed_frag:Fp,meshbasic_vert:Op,meshbasic_frag:Bp,meshlambert_vert:zp,meshlambert_frag:kp,meshmatcap_vert:Vp,meshmatcap_frag:Gp,meshnormal_vert:Hp,meshnormal_frag:Wp,meshphong_vert:Xp,meshphong_frag:qp,meshphysical_vert:Yp,meshphysical_frag:Zp,meshtoon_vert:$p,meshtoon_frag:Jp,points_vert:jp,points_frag:Kp,shadow_vert:Qp,shadow_frag:em,sprite_vert:tm,sprite_frag:nm},Cr=class extends Cn{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new hr(s),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Us(5,5,5),r=new fi({name:"CubemapFromEquirect",uniforms:os(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:_n,blending:is});r.uniforms.tEquirect.value=n;let a=new Vn(s,r),o=n.minFilter;return n.minFilter===rs&&(n.minFilter=gn),new Os(1,10,this).update(e,a),n.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,n=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(n,i,s);e.setRenderTarget(r)}},Ao=class{constructor(e,n){this._renderer=e,this._name=n,this._cubeCamera=new Os(1,10,null),this._boxMesh=new Vn(new Us(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,n){let i;return e.mapping===Ci||e.mapping===Wi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nh(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Dh(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(n,0,i),n}render(e,n,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=n;let a=e.width>>n;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Dh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function To(t,e,n){return new Cr(t,{minFilter:rs,generateMipmaps:e,type:Kn,colorSpace:er,depthBuffer:n})}function Gs(t,e,n){return new fi({name:t,uniforms:e,vertexShader:qe.cube_vert,fragmentShader:n,side:_n,blending:is,depthTest:!1,depthWrite:!1})}function Dh(t){return Gs(t+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Nh(t){return Gs(t+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var im=256,Uh=256,sm=512,$l=class{constructor(e){this._cubeMapGenerator=new Ao(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,n,i=null){let s=n*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Mo(6/r),16),im),o=Math.min(2*a,Uh),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=To(a,!1,!1),i.texture.minFilter=gn);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=rm());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let n=e.image,s=e.mapping===Ci||e.mapping===Wi?n[0].width||n[0].image.width:n.width/8,r=Math.min(Math.max(Mo(s),Uh),sm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=To(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function rm(){return Gs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Se={common:{diffuse:{value:new ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ot(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new ot(16777215)},opacity:{value:1},center:{value:new tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},xi={basic:{uniforms:hn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:hn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new ot(0)},envMapIntensity:{value:1}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:hn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new ot(0)},specular:{value:new ot(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:hn([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:hn([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new ot(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:hn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:hn([Se.points,Se.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:hn([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:hn([Se.common,Se.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:hn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:hn([Se.sprite,Se.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distance:{uniforms:hn([Se.common,Se.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distance_vert,fragmentShader:qe.distance_frag},shadow:{uniforms:hn([Se.lights,Se.fog,{color:{value:new ot(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};xi.physical={uniforms:hn([xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new We},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new ot(0)},specularColor:{value:new ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};var So={r:0,b:0,g:0},am=new Pt,tu=new We;tu.set(-1,0,0,0,1,0,0,0,1);function om(t,e,n,i,s,r){let a=new ot(0),o=s===!0?0:1,l,c,h=null,f=0,u=null,_=new WeakMap,x=null;function S(w){let b=w.isScene===!0?w.background:null;if(b&&b.isTexture){let m=b.mapping;(m===Ci||m===Wi||m===_r||m===xr)&&w.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=p(w):b=e.get(b)}return b}function p(w){let b=w.background,m=_.get(w);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},_.set(w,m));let M=w.backgroundBlurriness;if(m.texture!==b||m.version!==b.pmremVersion||m.blurriness!==M){let C=b.image;if(!(C&&(b.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;x===null&&(x=new $l(t)),m.renderTarget=x.fromTexture(b,M,m.renderTarget),m.texture!==b&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),b.addEventListener("dispose",m.onTextureDispose),m.texture=b),m.version=b.pmremVersion,m.blurriness=M}return m.renderTarget.texture}function g(w){let b=!1,m=S(w);m===null?R(a,o):m&&m.isColor&&(R(m,1),b=!0);let M=t.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(t.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function A(w,b){let m=S(b);m&&m.isCubeTexture?(c===void 0&&(c=new Vn(new Us(1,1,1),new fi({name:"BackgroundCubeMaterial",uniforms:os(xi.backgroundCube.uniforms),vertexShader:xi.backgroundCube.vertexShader,fragmentShader:xi.backgroundCube.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,C,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(am.makeRotationFromEuler(b.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(tu),c.material.toneMapped=Qe.getTransfer(m.colorSpace)!==ht,(h!==m||f!==m.version||u!==t.toneMapping)&&(c.material.needsUpdate=!0,h=m,f=m.version,u=t.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new Vn(new fr(2,2),new fi({name:"BackgroundMaterial",uniforms:os(xi.background.uniforms),vertexShader:xi.background.vertexShader,fragmentShader:xi.background.fragmentShader,side:Hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Qe.getTransfer(m.colorSpace)!==ht,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(h!==m||f!==m.version||u!==t.toneMapping)&&(l.material.needsUpdate=!0,h=m,f=m.version,u=t.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function R(w,b){w.getRGB(So,Hl(t)),n.buffers.color.setClear(So.r,So.g,So.b,b,r)}function T(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),_=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return a},setClearColor:function(w,b=1){a.set(w),o=b,R(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,R(a,o)},render:g,addToRenderList:A,dispose:T}}function lm(t,e){let n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(U,z,D,H,V){let ee=!1,W=f(U,H,D,z);r!==W&&(r=W,c(r.object)),ee=_(U,H,D,V),ee&&x(U,H,D,V),V!==null&&e.update(V,t.ELEMENT_ARRAY_BUFFER),(ee||a)&&(a=!1,T(U,z,D,H),V!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return t.createVertexArray()}function c(U){return t.bindVertexArray(U)}function h(U){return t.deleteVertexArray(U)}function f(U,z,D,H){let V=H.wireframe===!0,ee=i[z.id];ee===void 0&&(ee={},i[z.id]=ee);let W=U.isInstancedMesh===!0?U.id:0,ne=ee[W];ne===void 0&&(ne={},ee[W]=ne);let Y=ne[D.id];Y===void 0&&(Y={},ne[D.id]=Y);let te=Y[V];return te===void 0&&(te=u(l()),Y[V]=te),te}function u(U){let z=[],D=[],H=[];for(let V=0;V<n;V++)z[V]=0,D[V]=0,H[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:D,attributeDivisors:H,object:U,attributes:{},index:null}}function _(U,z,D,H){let V=r.attributes,ee=z.attributes,W=0,ne=D.getAttributes();for(let Y in ne)if(ne[Y].location>=0){let me=V[Y],_e=ee[Y];if(_e===void 0&&(Y==="instanceMatrix"&&U.instanceMatrix&&(_e=U.instanceMatrix),Y==="instanceColor"&&U.instanceColor&&(_e=U.instanceColor)),me===void 0||me.attribute!==_e||_e&&me.data!==_e.data)return!0;W++}return r.attributesNum!==W||r.index!==H}function x(U,z,D,H){let V={},ee=z.attributes,W=0,ne=D.getAttributes();for(let Y in ne)if(ne[Y].location>=0){let me=ee[Y];me===void 0&&(Y==="instanceMatrix"&&U.instanceMatrix&&(me=U.instanceMatrix),Y==="instanceColor"&&U.instanceColor&&(me=U.instanceColor));let _e={};_e.attribute=me,me&&me.data&&(_e.data=me.data),V[Y]=_e,W++}r.attributes=V,r.attributesNum=W,r.index=H}function S(){let U=r.newAttributes;for(let z=0,D=U.length;z<D;z++)U[z]=0}function p(U){g(U,0)}function g(U,z){let D=r.newAttributes,H=r.enabledAttributes,V=r.attributeDivisors;D[U]=1,H[U]===0&&(t.enableVertexAttribArray(U),H[U]=1),V[U]!==z&&(t.vertexAttribDivisor(U,z),V[U]=z)}function A(){let U=r.newAttributes,z=r.enabledAttributes;for(let D=0,H=z.length;D<H;D++)z[D]!==U[D]&&(t.disableVertexAttribArray(D),z[D]=0)}function R(U,z,D,H,V,ee,W){W===!0?t.vertexAttribIPointer(U,z,D,V,ee):t.vertexAttribPointer(U,z,D,H,V,ee)}function T(U,z,D,H){S();let V=H.attributes,ee=D.getAttributes(),W=z.defaultAttributeValues;for(let ne in ee){let Y=ee[ne];if(Y.location>=0){let te=V[ne];if(te===void 0&&(ne==="instanceMatrix"&&U.instanceMatrix&&(te=U.instanceMatrix),ne==="instanceColor"&&U.instanceColor&&(te=U.instanceColor)),te!==void 0){let me=te.normalized,_e=te.itemSize,Ge=e.get(te);if(Ge===void 0)continue;let K=Ge.buffer,ae=Ge.type,Ae=Ge.bytesPerElement,le=ae===t.INT||ae===t.UNSIGNED_INT||te.gpuType===Ba;if(te.isInterleavedBufferAttribute){let he=te.data,Ne=he.isInterleavedBuffer===!0?he.stride:he.itemSize,st=te.offset;if(he.isInstancedInterleavedBuffer||he.isInstancedBufferAttribute){for(let Ue=0;Ue<Y.locationSize;Ue++)g(Y.location+Ue,he.meshPerAttribute);U.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let Ue=0;Ue<Y.locationSize;Ue++)p(Y.location+Ue);t.bindBuffer(t.ARRAY_BUFFER,K);for(let Ue=0;Ue<Y.locationSize;Ue++)R(Y.location+Ue,_e/Y.locationSize,ae,me,Ne*Ae,(st+_e/Y.locationSize*Ue)*Ae,le)}else{if(te.isInstancedBufferAttribute){for(let he=0;he<Y.locationSize;he++)g(Y.location+he,te.meshPerAttribute);U.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let he=0;he<Y.locationSize;he++)p(Y.location+he);t.bindBuffer(t.ARRAY_BUFFER,K);for(let he=0;he<Y.locationSize;he++)R(Y.location+he,_e/Y.locationSize,ae,me,_e*Ae,_e/Y.locationSize*he*Ae,le)}}else if(W!==void 0){let me=W[ne];if(me!==void 0)switch(me.length){case 2:t.vertexAttrib2fv(Y.location,me);break;case 3:t.vertexAttrib3fv(Y.location,me);break;case 4:t.vertexAttrib4fv(Y.location,me);break;default:t.vertexAttrib1fv(Y.location,me)}}}}A()}function w(){C();for(let U in i){let z=i[U];for(let D in z){let H=z[D];for(let V in H){let ee=H[V];for(let W in ee)h(ee[W].object),delete ee[W];delete H[V]}}delete i[U]}}function b(U){if(i[U.id]===void 0)return;let z=i[U.id];for(let D in z){let H=z[D];for(let V in H){let ee=H[V];for(let W in ee)h(ee[W].object),delete ee[W];delete H[V]}}delete i[U.id]}function m(U){for(let z in i){let D=i[z];for(let H in D){let V=D[H];if(V[U.id]===void 0)continue;let ee=V[U.id];for(let W in ee)h(ee[W].object),delete ee[W];delete V[U.id]}}}function M(U){for(let z in i){let D=i[z],H=U.isInstancedMesh===!0?U.id:0,V=D[H];if(V!==void 0){for(let ee in V){let W=V[ee];for(let ne in W)h(W[ne].object),delete W[ne];delete V[ee]}delete D[H],Object.keys(D).length===0&&delete i[z]}}}function C(){I(),a=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:I,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:M,releaseStatesOfProgram:m,initAttributes:S,enableAttribute:p,disableUnusedAttributes:A}}function cm(t,e,n){let i;function s(l){i=l}function r(l,c){t.drawArrays(i,l,c),n.update(c,i,1)}function a(l,c,h){h!==0&&(t.drawArraysInstanced(i,l,c,h),n.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let _=0;_<h;_++)u+=c[_];n.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function hm(t,e,n,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let m=e.get("EXT_texture_filter_anisotropic");s=t.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(m){return!(m!==Qn&&i.convert(m)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){let M=m===Kn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==Pn&&m!==Gn&&!M&&i.convert(m)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp",h=l(c);h!==c&&(Ve("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=n.logarithmicDepthBuffer===!0&&f===!1;n.reversedDepthBuffer===!0&&f===!1&&Ve("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&f===!0&&Ve("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let _=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),x=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=t.getParameter(t.MAX_TEXTURE_SIZE),p=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),g=t.getParameter(t.MAX_VERTEX_ATTRIBS),A=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),R=t.getParameter(t.MAX_VARYING_VECTORS),T=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),w=t.getParameter(t.MAX_SAMPLES),b=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:_,maxVertexTextures:x,maxTextureSize:S,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:A,maxVaryings:R,maxFragmentUniforms:T,maxSamples:w,samples:b}}function um(t){let e=this,n=null,i=0,s=!1,r=!1,a=new Jn,o=new We,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let _=f.length!==0||u||i!==0||s;return s=u,i=f.length,_},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){n=h(f,u,0)},this.setState=function(f,u,_){let x=f.clippingPlanes,S=f.clipIntersection,p=f.clipShadows,g=t.get(f);if(!s||x===null||x.length===0||r&&!p)r?h(null):c();else{let A=r?0:i,R=A*4,T=g.clippingState||null;l.value=T,T=h(x,u,R,_);for(let w=0;w!==R;++w)T[w]=n[w];g.clippingState=T,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=A}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(f,u,_,x){let S=f!==null?f.length:0,p=null;if(S!==0){if(p=l.value,x!==!0||p===null){let g=_+S*4,A=u.matrixWorldInverse;o.getNormalMatrix(A),(p===null||p.length<g)&&(p=new Float32Array(g));for(let R=0,T=_;R!==S;++R,T+=4)a.copy(f[R]).applyMatrix4(A,o),a.normal.toArray(p,T),p[T+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,p}}var Fh=256,dm=3,fm=20,nu=256,iu=16,pm=3,mm=new X,gm=new ot,Eo=class t{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ao(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,n=0,i=.1,s=100,r={}){let{size:a=256,position:o=mm}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);n>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,_=l.autoClearDepth,x=l.autoClearStencil,S=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(e.background=l.getClearColor(gm));let p=new Os(i,s,h);return p.position.copy(o),p.update(l,e),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=_,l.autoClearStencil=x,e.background=S,n>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,n)),this._applyPMREM(c),c}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,n){return n>0?1-Math.sqrt(1-e/n):0}_setSize(e){this._cubeSize=Math.max(Fh,Mo(e))}_fromTexture(e,n){e.mapping===Ci||e.mapping===Wi?this._setSize(e.image.length===0?Fh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=n||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,n=To(e,!1,!1),i=Math.log2(e)-dm;for(let s=0;s<=i;s++)n.texture.mipmaps.push({width:e>>s,height:e>>s});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(e=!1){let n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=To(n,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=_m(),this._integrationMaterial=xm());let n=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(n/iu);for(let a=0;a<=i;a++){let o=t.lodToRoughness(a,i);if(a>i-pm)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(n)+.5*Math.log2(6/(nu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,n){this._blurMaterial===null&&(this._blurMaterial=vm());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function _m(){return Gs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${nu}u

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
	`)}function xm(){return Gs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:iu}},`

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
	`)}function vm(){return Gs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${fm}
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
	`)}function ym(t){let e=new WeakMap,n=new WeakMap,i=null;function s(u,_=!1){return u==null?null:_?a(u):r(u)}function r(u){if(u&&u.isTexture){let _=u.mapping;if(_===_r||_===xr)if(e.has(u)){let x=e.get(u).texture;return o(x,u.mapping)}else{let x=u.image;if(x&&x.height>0){let S=new Cr(x.height);return S.fromEquirectangularTexture(t,u),e.set(u,S),u.addEventListener("dispose",c),o(S.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let _=u.mapping,x=_===_r||_===xr,S=_===Ci||_===Wi;if(x||S){let p=n.get(u),g=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return i===null&&(i=new Eo(t)),p=x?i.fromEquirectangular(u,p):i.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,n.set(u,p),p.texture;if(p!==void 0)return p.texture;{let A=u.image;return x&&A&&A.height>0||S&&A&&l(A)?(i===null&&(i=new Eo(t)),p=x?i.fromEquirectangular(u):i.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,n.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,_){return _===_r?u.mapping=Ci:_===xr&&(u.mapping=Wi),u}function l(u){let _=0,x=6;for(let S=0;S<x;S++)u[S]!==void 0&&_++;return _===x}function c(u){let _=u.target;_.removeEventListener("dispose",c);let x=e.get(_);x!==void 0&&(e.delete(_),x.dispose())}function h(u){let _=u.target;_.removeEventListener("dispose",h);let x=n.get(_);x!==void 0&&(n.delete(_),x.dispose())}function f(){e=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function Mm(t){let e={};function n(i){if(e[i]!==void 0)return e[i];let s=t.getExtension(i);return e[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);return s===null&&oi("WebGLRenderer: "+i+" extension not supported."),s}}}function Sm(t,e,n,i){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){l(x.target)}function l(x){x.index!==null&&e.remove(x.index);for(let p in x.attributes)e.remove(x.attributes[p]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let S=r.get(x);S&&(e.remove(S),r.delete(x)),i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,n.memory.geometries--}function c(x,S){return s[S.id]!==void 0||(S.addEventListener("dispose",o),s[S.id]=new WeakRef(S),a.register(S,S.id,S),n.memory.geometries++),S}function h(x){let S=x.attributes;for(let p in S)e.update(S[p],t.ARRAY_BUFFER)}function f(x){let S=x.index,p=x.attributes.position,g=0;if(p===void 0)return;let A=S!==null?S.count:p.count-1,R=p.count>=65535?cr:lr,T=new R(Math.ceil(A/3)*6,1),w=T.array;if(S!==null){let m=S.array;g=S.version;for(let M=0,C=0;M<A;M+=3){let I=m[M+0],U=m[M+1],z=m[M+2];w[C++]=I,w[C++]=U,w[C++]=U,w[C++]=z,w[C++]=z,w[C++]=I}}else{g=p.version;for(let m=0,M=0;m<A;m+=3){let C=m+0,I=m+1,U=m+2;w[M++]=C,w[M++]=I,w[M++]=I,w[M++]=U,w[M++]=U,w[M++]=C}}T.version=g;let b=r.get(x);b&&e.remove(b),r.set(x,T)}function u(x){let S=r.get(x);if(S){let p=x.index;p!==null&&S.version<p.version&&f(x)}else f(x);return r.get(x)}function _(){for(let x in s){let S=s[x].deref();S!==void 0&&l(S)}}return{get:c,update:h,getWireframeAttribute:u,dispose:_}}function bm(t,e,n){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){t.drawElements(i,u,r,f*a),n.update(u,i,1)}function c(f,u,_){_!==0&&(t.drawElementsInstanced(i,u,r,f*a,_),n.update(u,i,_))}function h(f,u,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,f,0,_);let S=0;for(let p=0;p<_;p++)S+=u[p];n.update(S,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Am(t){let e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case t.TRIANGLES:n.triangles+=o*(r/3);break;case t.LINES:n.lines+=o*(r/2);break;case t.LINE_STRIP:n.lines+=o*(r-1);break;case t.LINE_LOOP:n.lines+=o*r;break;case t.POINTS:n.points+=o*r;break;default:ke("WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:s,update:i}}function Tm(t,e,n){let i=new WeakMap,s=new At;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==f){let C=function(){m.dispose(),i.delete(o),o.removeEventListener("dispose",C)};u!==void 0&&u.texture.dispose();let _=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],A=o.morphAttributes.color||[],R=0;_===!0&&(R=1),x===!0&&(R=2),S===!0&&(R=3);let T=o.attributes.position.count*R,w=1;T>e.maxTextureSize&&(w=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);let b=new Float32Array(T*w*4*f),m=new sr(b,T,w,f);m.type=Gn,m.needsUpdate=!0;let M=R*4;for(let I=0;I<f;I++){let U=p[I],z=g[I],D=A[I],H=T*w*4*I;for(let V=0;V<U.count;V++){let ee=V*M;_===!0&&(s.fromBufferAttribute(U,V),b[H+ee+0]=s.x,b[H+ee+1]=s.y,b[H+ee+2]=s.z,b[H+ee+3]=0),x===!0&&(s.fromBufferAttribute(z,V),b[H+ee+4]=s.x,b[H+ee+5]=s.y,b[H+ee+6]=s.z,b[H+ee+7]=0),S===!0&&(s.fromBufferAttribute(D,V),b[H+ee+8]=s.x,b[H+ee+9]=s.y,b[H+ee+10]=s.z,b[H+ee+11]=D.itemSize===4?s.w:1)}}u={count:f,texture:m,size:new tt(T,w)},i.set(o,u),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",a.morphTexture,n);else{let _=0;for(let S=0;S<c.length;S++)_+=c[S];let x=o.morphTargetsRelative?1:1-_;l.getUniforms().setValue(t,"morphTargetBaseInfluence",x),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",u.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",u.size)}return{update:r}}function Em(t,e,n,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=e.get(c,f);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,t.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let _=c.skeleton;r.get(_)!==h&&(_.update(),r.set(_,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),n.remove(h.instanceMatrix),h.instanceColor!==null&&n.remove(h.instanceColor)}return{update:a,dispose:o}}var wm={[Ml]:"LINEAR_TONE_MAPPING",[Sl]:"REINHARD_TONE_MAPPING",[bl]:"CINEON_TONE_MAPPING",[Al]:"ACES_FILMIC_TONE_MAPPING",[El]:"AGX_TONE_MAPPING",[wl]:"NEUTRAL_TONE_MAPPING",[Tl]:"CUSTOM_TONE_MAPPING"};function Rm(t,e,n,i,s,r){let a=new Cn(e,n,{type:t,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new di;h.setAttribute("position",new kn([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new kn([0,2,0,0,2,0],2));let f=new Fs({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Vn(h,f),_=new Ua(-1,1,1,-1,0,1),x=null,S=null,p=!1,g,A=null,R=[],T=!1,w=performance.now();this.setSize=function(b,m){a.setSize(b,m),o!==null&&o.setSize(b,m),l!==null&&l.setSize(b,m);for(let M=0;M<R.length;M++){let C=R[M];C.setSize&&C.setSize(b,m)}},this.setEffects=function(b){R=b,T=R.length>0&&R[0].isRenderPass===!0;let m=a.width,M=a.height;R.length>0&&o===null&&(o=new Cn(m,M,{type:Kn,depthBuffer:!1,stencilBuffer:!1}),l=new Cn(m,M,{type:Kn,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&R.some(I=>I.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new Ri(m,M),r===!0&&(c.format=gi,c.type=as)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let I=0;I<R.length;I++){let U=R[I];U.setSize&&U.setSize(m,M),C&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(b,m){if(p||b.toneMapping===mi&&R.length===0)return!1;if(A=m,m!==null){let M=m.width,C=m.height;(a.width!==M||a.height!==C)&&this.setSize(M,C)}return T===!1&&b.setRenderTarget(a),g=b.toneMapping,b.toneMapping=mi,!0},this.hasRenderPass=function(){return T},this.end=function(b){b.toneMapping=g,p=!0;let m=performance.now(),M=(m-w)/1e3;w=m;let C=a,I=o;for(let U=0;U<R.length;U++){let z=R[U];z.enabled!==!1&&(z.render(b,I,C,M),z.needsSwap!==!1&&(C=I,I=I===o?l:o))}if(x!==b.outputColorSpace||S!==b.toneMapping){x=b.outputColorSpace,S=b.toneMapping,f.defines={},Qe.getTransfer(x)===ht&&(f.defines.SRGB_TRANSFER="");let U=wm[S];U&&(f.defines[U]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=C.texture,b.setRenderTarget(A),b.render(u,_),A=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var su=new bn,ru=new Ri(1,1),au=new ur(1),ou=new sr,lu=new xa,cu=new hr,Oh=[],Bh=[],zh=new Float32Array(16),kh=new Float32Array(9),Vh=new Float32Array(4);function Hs(t,e,n){let i=t[0];if(i<=0||i>0)return t;let s=e*n,r=Oh[s];if(r===void 0&&(r=new Float32Array(s),Oh[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=n,t[a].toArray(r,o)}return r}function Wt(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Xt(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Ro(t,e){let n=Bh[e];n===void 0&&(n=new Int32Array(e),Bh[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function Cm(t,e){let n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function Im(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Wt(n,e))return;t.uniform2fv(this.addr,e),Xt(n,e)}}function Pm(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(Wt(n,e))return;t.uniform3fv(this.addr,e),Xt(n,e)}}function Lm(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Wt(n,e))return;t.uniform4fv(this.addr,e),Xt(n,e)}}function Dm(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Wt(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Xt(n,e)}else{if(Wt(n,i))return;Vh.set(i),t.uniformMatrix2fv(this.addr,!1,Vh),Xt(n,i)}}function Nm(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Wt(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Xt(n,e)}else{if(Wt(n,i))return;kh.set(i),t.uniformMatrix3fv(this.addr,!1,kh),Xt(n,i)}}function Um(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Wt(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Xt(n,e)}else{if(Wt(n,i))return;zh.set(i),t.uniformMatrix4fv(this.addr,!1,zh),Xt(n,i)}}function Fm(t,e){let n=this.cache;e=Number(e),n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function Om(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Wt(n,e))return;t.uniform2iv(this.addr,e),Xt(n,e)}}function Bm(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Wt(n,e))return;t.uniform3iv(this.addr,e),Xt(n,e)}}function zm(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Wt(n,e))return;t.uniform4iv(this.addr,e),Xt(n,e)}}function km(t,e){let n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function Vm(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Wt(n,e))return;t.uniform2uiv(this.addr,e),Xt(n,e)}}function Gm(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Wt(n,e))return;t.uniform3uiv(this.addr,e),Xt(n,e)}}function Hm(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Wt(n,e))return;t.uniform4uiv(this.addr,e),Xt(n,e)}}function Co(t){return t.version===0&&(t.compareFunction=kl,t.needsUpdate=!0),t}function Wm(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s);let r;this.type===t.SAMPLER_2D_SHADOW?r=Co(ru):r=su,n.setTexture2D(e||r,s)}function Xm(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(e||lu,s)}function qm(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s);let r;this.type===t.SAMPLER_CUBE_SHADOW?r=Co(au):r=cu,n.setTextureCube(e||r,s)}function Ym(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(e||ou,s)}function Zm(t){switch(t){case 5126:return Cm;case 35664:return Im;case 35665:return Pm;case 35666:return Lm;case 35674:return Dm;case 35675:return Nm;case 35676:return Um;case 5124:case 35670:return Fm;case 35667:case 35671:return Om;case 35668:case 35672:return Bm;case 35669:case 35673:return zm;case 5125:return km;case 36294:return Vm;case 36295:return Gm;case 36296:return Hm;case 35678:case 36198:case 36298:case 36306:case 35682:return Wm;case 35679:case 36299:case 36307:return Xm;case 35680:case 36300:case 36308:case 36293:return qm;case 36289:case 36303:case 36311:case 36292:return Ym}}function $m(t,e){t.uniform1fv(this.addr,e)}function Jm(t,e){let n=Hs(e,this.size,2);t.uniform2fv(this.addr,n)}function jm(t,e){let n=Hs(e,this.size,3);t.uniform3fv(this.addr,n)}function Km(t,e){let n=Hs(e,this.size,4);t.uniform4fv(this.addr,n)}function Qm(t,e){let n=Hs(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function e0(t,e){let n=Hs(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function t0(t,e){let n=Hs(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function n0(t,e){t.uniform1iv(this.addr,e)}function i0(t,e){t.uniform2iv(this.addr,e)}function s0(t,e){t.uniform3iv(this.addr,e)}function r0(t,e){t.uniform4iv(this.addr,e)}function a0(t,e){t.uniform1uiv(this.addr,e)}function o0(t,e){t.uniform2uiv(this.addr,e)}function l0(t,e){t.uniform3uiv(this.addr,e)}function c0(t,e){t.uniform4uiv(this.addr,e)}function h0(t,e,n){let i=this.cache,s=e.length,r=Ro(n,s);Wt(i,r)||(t.uniform1iv(this.addr,r),Xt(i,r));let a;this.type===t.SAMPLER_2D_SHADOW?a=Co(ru):a=su;for(let o=0;o!==s;++o)n.setTexture2D(e[o]||a,r[o])}function u0(t,e,n){let i=this.cache,s=e.length,r=Ro(n,s);Wt(i,r)||(t.uniform1iv(this.addr,r),Xt(i,r));for(let a=0;a!==s;++a)n.setTexture3D(e[a]||lu,r[a])}function d0(t,e,n){let i=this.cache,s=e.length,r=Ro(n,s);Wt(i,r)||(t.uniform1iv(this.addr,r),Xt(i,r));let a;this.type===t.SAMPLER_CUBE_SHADOW?a=Co(au):a=cu;for(let o=0;o!==s;++o)n.setTextureCube(e[o]||a,r[o])}function f0(t,e,n){let i=this.cache,s=e.length,r=Ro(n,s);Wt(i,r)||(t.uniform1iv(this.addr,r),Xt(i,r));for(let a=0;a!==s;++a)n.setTexture2DArray(e[a]||ou,r[a])}function p0(t){switch(t){case 5126:return $m;case 35664:return Jm;case 35665:return jm;case 35666:return Km;case 35674:return Qm;case 35675:return e0;case 35676:return t0;case 5124:case 35670:return n0;case 35667:case 35671:return i0;case 35668:case 35672:return s0;case 35669:case 35673:return r0;case 5125:return a0;case 36294:return o0;case 36295:return l0;case 36296:return c0;case 35678:case 36198:case 36298:case 36306:case 35682:return h0;case 35679:case 36299:case 36307:return u0;case 35680:case 36300:case 36308:case 36293:return d0;case 36289:case 36303:case 36311:case 36292:return f0}}var Jl=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=Zm(n.type)}},jl=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=p0(n.type)}},Kl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,n[o.id],i)}}},Yl=/(\w+)(\])?(\[|\.)?/g;function Gh(t,e){t.seq.push(e),t.map[e.id]=e}function m0(t,e,n){let i=t.name,s=i.length;for(Yl.lastIndex=0;;){let r=Yl.exec(i),a=Yl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Gh(n,c===void 0?new Jl(o,t,e):new jl(o,t,e));break}else{let f=n.map[o];f===void 0&&(f=new Kl(o),Gh(n,f)),n=f}}}var Vs=class{constructor(e,n){this.seq=[],this.map={};let i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(n,a),l=e.getUniformLocation(n,o.name);m0(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,n,i,s){let r=this.map[n];r!==void 0&&r.setValue(e,i,s)}setOptional(e,n,i){let s=n[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,n,i,s){for(let r=0,a=n.length;r!==a;++r){let o=n[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,n){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in n&&i.push(a)}return i}};function Hh(t,e,n){let i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}var g0=37297,_0=0;function x0(t,e){let n=t.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var Wh=new We;function v0(t){Qe._getMatrix(Wh,Qe.workingColorSpace,t);let e=`mat3( ${Wh.elements.map(n=>n.toFixed(4))} )`;switch(Qe.getTransfer(t)){case tr:return[e,"LinearTransferOETF"];case ht:return[e,"sRGBTransferOETF"];default:return Ve("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function Xh(t,e,n){let i=t.getShaderParameter(e,t.COMPILE_STATUS),r=(t.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+x0(t.getShaderSource(e),o)}else return r}function y0(t,e){let n=v0(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var M0={[Ml]:"Linear",[Sl]:"Reinhard",[bl]:"Cineon",[Al]:"ACESFilmic",[El]:"AgX",[wl]:"Neutral",[Tl]:"Custom"};function S0(t,e){let n=M0[e];return n===void 0?(Ve("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var bo=new X;function b0(){Qe.getLuminanceCoefficients(bo);let t=bo.x.toFixed(4),e=bo.y.toFixed(4),n=bo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function A0(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rr).join(`
`)}function T0(t){let e=[];for(let n in t){let i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function E0(t,e){let n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=t.getActiveAttrib(e,s),a=r.name,o=1;r.type===t.FLOAT_MAT2&&(o=2),r.type===t.FLOAT_MAT3&&(o=3),r.type===t.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:t.getAttribLocation(e,a),locationSize:o}}return n}function Rr(t){return t!==""}function qh(t,e){let n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Yh(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var w0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ql(t){return t.replace(w0,R0)}function R0(t,e){let n=qe[e];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Ql(n)}var C0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zh(t){return t.replace(C0,I0)}function I0(t,e,n,i){let s="";for(let r=parseInt(e);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function $h(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var P0={[gr]:"SHADOWMAP_TYPE_PCF",[Bs]:"SHADOWMAP_TYPE_VSM"};function L0(t){return P0[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var D0={[Wi]:"ENVMAP_MODE_REFRACTION"};function N0(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":D0[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}var U0={[yl]:"ENVMAP_BLENDING_MULTIPLY",[fh]:"ENVMAP_BLENDING_MIX",[ph]:"ENVMAP_BLENDING_ADD"};function F0(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":U0[t.combine]||"ENVMAP_BLENDING_NONE"}function O0(t,e,n,i){let s=t.getContext(),r=n.defines,a=n.vertexShader,o=n.fragmentShader,l=L0(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=N0(n),f=F0(n),u=A0(n),_=T0(r),x=s.createProgram(),S,p,g=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(S=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_].filter(Rr).join(`
`),S.length>0&&(S+=`
`),p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_].filter(Rr).join(`
`),p.length>0&&(p+=`
`)):(S=[$h(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rr).join(`
`),p=[$h(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+f:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==mi?"#define TONE_MAPPING":"",n.toneMapping!==mi?qe.tonemapping_pars_fragment:"",n.toneMapping!==mi?S0("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,y0("linearToOutputTexel",n.outputColorSpace),b0(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Rr).join(`
`)),a=Ql(a),a=qh(a,n),a=Yh(a,n),o=Ql(o),o=qh(o,n),o=Yh(o,n),a=Zh(a),o=Zh(o),n.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,S=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,p=["#define varying in",n.glslVersion===Tr?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Tr?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let A=g+S+a,R=g+p+o,T=Hh(s,s.VERTEX_SHADER,A),w=Hh(s,s.FRAGMENT_SHADER,R);s.attachShader(x,T),s.attachShader(x,w),n.index0AttributeName!==void 0?s.bindAttribLocation(x,0,n.index0AttributeName):n.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function b(I){if(t.debug.checkShaderErrors){let U=s.getProgramInfoLog(x)||"",z=s.getShaderInfoLog(T)||"",D=s.getShaderInfoLog(w)||"",H=U.trim(),V=z.trim(),ee=D.trim(),W=!0,ne=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(W=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(s,x,T,w);else{let Y=Xh(s,T,"vertex"),te=Xh(s,w,"fragment");ke("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+H+`
`+Y+`
`+te)}else H!==""?Ve("WebGLProgram: Program Info Log:",H):(V===""||ee==="")&&(ne=!1);ne&&(I.diagnostics={runnable:W,programLog:H,vertexShader:{log:V,prefix:S},fragmentShader:{log:ee,prefix:p}})}s.deleteShader(T),s.deleteShader(w),m=new Vs(s,x),M=E0(s,x)}let m;this.getUniforms=function(){return m===void 0&&b(this),m};let M;this.getAttributes=function(){return M===void 0&&b(this),M};let C=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(x,g0)),C},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=_0++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=w,this}var B0=0,ec=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,n,i){let s=this._getShaderCacheForMaterial(e);return s.has(n)===!1&&(s.add(n),n.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let n=this.materialCache.get(e);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let n=this.materialCache,i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){let n=this.shaderCache,i=n.get(e);return i===void 0&&(i=new tc(e),n.set(e,i)),i}},tc=class{constructor(e){this.id=B0++,this.code=e,this.usedTimes=0}};function z0(t){return t===Xi||t===br||t===Ar}function k0(t,e,n,i,s,r){let a=new rr,o=new ec,l=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(m){return l.add(m),m===0?"uv":`uv${m}`}function x(m,M,C,I,U,z){let D=I.fog,H=U.geometry,V=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?I.environment:null,ee=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,W=e.get(m.envMap||V,ee),ne=u[m.type],Y=i.precision;m.precision!==null&&(Y=i.getMaxPrecision(m.precision),Y!==m.precision&&Ve("WebGLProgram.getParameters:",m.precision,"not supported, using",Y,"instead."));let te=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,me=te!==void 0?te.length:0,_e=0;H.morphAttributes.position!==void 0&&(_e=1),H.morphAttributes.normal!==void 0&&(_e=2),H.morphAttributes.color!==void 0&&(_e=3);let Ge,K,ae,Ae;if(ne){let ye=xi[ne];Ge=ye.vertexShader,K=ye.fragmentShader}else{Ge=m.vertexShader,K=m.fragmentShader;let ye=o.getVertexShaderStage(m),He=o.getFragmentShaderStage(m);o.update(m,ye,He),ae=ye.id,Ae=He.id}let le=t.getRenderTarget(),he=t.state.buffers.depth.getReversed(),Ne=U.isInstancedMesh===!0,st=U.isBatchedMesh===!0,Ue=!!m.map,nt=!!m.matcap,rt=!!W,Ce=rt&&W.isPMREMTexture===!0,Lt=!!m.aoMap,Mt=!!m.lightMap,Vt=!!m.bumpMap&&m.wireframe===!1,ft=!!m.normalMap,Gt=!!m.displacementMap,Dt=!!m.emissiveMap,Zt=!!m.metalnessMap,rn=!!m.roughnessMap,jt=m.anisotropy>0,N=m.clearcoat>0,Ct=m.diffuseRoughness>0,pt=m.dispersion>0,ut=m.retroreflectivity>0,fe=m.iridescence>0,mt=m.sheen>0,Ie=m.transmission>0,De=jt&&!!m.anisotropyMap,E=N&&!!m.clearcoatMap,v=N&&!!m.clearcoatNormalMap,B=N&&!!m.clearcoatRoughnessMap,se=Ct&&!!m.diffuseRoughnessMap,j=fe&&!!m.iridescenceMap,pe=fe&&!!m.iridescenceThicknessMap,ce=mt&&!!m.sheenColorMap,$=mt&&!!m.sheenRoughnessMap,J=!!m.specularMap,k=!!m.specularColorMap,be=!!m.specularIntensityMap,P=Ie&&!!m.transmissionMap,q=Ie&&!!m.thicknessMap,ie=!!m.gradientMap,oe=!!m.alphaMap,xe=m.alphaTest>0,ve=!!m.alphaHash,Fe=!!m.extensions,re=mi;m.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(re=t.toneMapping);let Xe=Ce?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,Ee={shaderID:ne,shaderType:m.type,shaderName:m.name,vertexShader:Ge,fragmentShader:K,defines:m.defines,customVertexShaderID:ae,customFragmentShaderID:Ae,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:Y,batching:st,batchingColor:st&&U._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&U.instanceColor!==null,instancingMorph:Ne&&U.morphTexture!==null,outputColorSpace:le===null?t.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:Qe.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Ue,matcap:nt,envMap:rt,envMapMode:rt&&W.mapping,envMapPMREM:Ce,envMapMaxLod:Ce?Xe.length-1:null,envMapSize:Ce?Xe[0].width:null,aoMap:Lt,lightMap:Mt,bumpMap:Vt,normalMap:ft,displacementMap:Gt,emissiveMap:Dt,normalMapObjectSpace:ft&&m.normalMapType===_h,normalMapTangentSpace:ft&&m.normalMapType===Ol,packedNormalMap:ft&&m.normalMapType===Ol&&z0(m.normalMap.format),metalnessMap:Zt,roughnessMap:rn,anisotropy:jt,anisotropyMap:De,clearcoat:N,clearcoatMap:E,clearcoatNormalMap:v,clearcoatRoughnessMap:B,diffuseRoughness:Ct,diffuseRoughnessMap:se,dispersion:pt,retroreflection:ut,iridescence:fe,iridescenceMap:j,iridescenceThicknessMap:pe,sheen:mt,sheenColorMap:ce,sheenRoughnessMap:$,specularMap:J,specularColorMap:k,specularIntensityMap:be,transmission:Ie,transmissionMap:P,thicknessMap:q,gradientMap:ie,opaque:m.transparent===!1&&m.blending===zs&&m.alphaToCoverage===!1,alphaMap:oe,alphaTest:xe,alphaHash:ve,combine:m.combine,mapUv:Ue&&_(m.map.channel),aoMapUv:Lt&&_(m.aoMap.channel),lightMapUv:Mt&&_(m.lightMap.channel),bumpMapUv:Vt&&_(m.bumpMap.channel),normalMapUv:ft&&_(m.normalMap.channel),displacementMapUv:Gt&&_(m.displacementMap.channel),emissiveMapUv:Dt&&_(m.emissiveMap.channel),metalnessMapUv:Zt&&_(m.metalnessMap.channel),roughnessMapUv:rn&&_(m.roughnessMap.channel),anisotropyMapUv:De&&_(m.anisotropyMap.channel),clearcoatMapUv:E&&_(m.clearcoatMap.channel),clearcoatNormalMapUv:v&&_(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&_(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:se&&_(m.diffuseRoughnessMap.channel),iridescenceMapUv:j&&_(m.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&_(m.iridescenceThicknessMap.channel),sheenColorMapUv:ce&&_(m.sheenColorMap.channel),sheenRoughnessMapUv:$&&_(m.sheenRoughnessMap.channel),specularMapUv:J&&_(m.specularMap.channel),specularColorMapUv:k&&_(m.specularColorMap.channel),specularIntensityMapUv:be&&_(m.specularIntensityMap.channel),transmissionMapUv:P&&_(m.transmissionMap.channel),thicknessMapUv:q&&_(m.thicknessMap.channel),alphaMapUv:oe&&_(m.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(ft||jt),vertexNormals:!!H.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!H.attributes.uv&&(Ue||oe),fog:!!D,useFog:m.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||H.attributes.normal===void 0&&ft===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:he,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:me,morphTextureStride:_e,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:z.filter(ye=>ye.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:t.shadowMap.enabled&&C.length>0,shadowMapType:t.shadowMap.type,toneMapping:re,decodeVideoTexture:Ue&&m.map.isVideoTexture===!0&&Qe.getTransfer(m.map.colorSpace)===ht,decodeVideoTextureEmissive:Dt&&m.emissiveMap.isVideoTexture===!0&&Qe.getTransfer(m.emissiveMap.colorSpace)===ht,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===pi,flipSided:m.side===_n,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Fe&&m.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Fe&&m.extensions.multiDraw===!0||st)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Ee.vertexUv1s=l.has(1),Ee.vertexUv2s=l.has(2),Ee.vertexUv3s=l.has(3),l.clear(),Ee}function S(m){let M=[];if(m.shaderID?M.push(m.shaderID):(M.push(m.customVertexShaderID),M.push(m.customFragmentShaderID)),m.defines!==void 0)for(let C in m.defines)M.push(C),M.push(m.defines[C]);return m.isRawShaderMaterial===!1&&(p(M,m),g(M,m)),M.push(m.customProgramCacheKey),M.join()}function p(m,M){m.push(M.precision),m.push(M.outputColorSpace),m.push(M.envMapMode),m.push(M.envMapPMREM),m.push(M.envMapMaxLod),m.push(M.envMapSize),m.push(M.mapUv),m.push(M.alphaMapUv),m.push(M.lightMapUv),m.push(M.aoMapUv),m.push(M.bumpMapUv),m.push(M.normalMapUv),m.push(M.displacementMapUv),m.push(M.emissiveMapUv),m.push(M.metalnessMapUv),m.push(M.roughnessMapUv),m.push(M.anisotropyMapUv),m.push(M.clearcoatMapUv),m.push(M.clearcoatNormalMapUv),m.push(M.clearcoatRoughnessMapUv),m.push(M.diffuseRoughnessMapUv),m.push(M.iridescenceMapUv),m.push(M.iridescenceThicknessMapUv),m.push(M.sheenColorMapUv),m.push(M.sheenRoughnessMapUv),m.push(M.specularMapUv),m.push(M.specularColorMapUv),m.push(M.specularIntensityMapUv),m.push(M.transmissionMapUv),m.push(M.thicknessMapUv),m.push(M.combine),m.push(M.fogExp2),m.push(M.sizeAttenuation),m.push(M.morphTargetsCount),m.push(M.numSunLights),m.push(M.numDirLights),m.push(M.numPointLights),m.push(M.numSpotLights),m.push(M.numSpotLightMaps),m.push(M.numHemiLights),m.push(M.numRectAreaLights),m.push(M.numSunLightShadows),m.push(M.numDirLightShadows),m.push(M.numPointLightShadows),m.push(M.numSpotLightShadows),m.push(M.numSpotLightShadowsWithMaps),m.push(M.numLightProbeGrids),m.push(M.shadowMapType),m.push(M.toneMapping),m.push(M.numClippingPlanes),m.push(M.numClipIntersection),m.push(M.depthPacking)}function g(m,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function A(m){let M=u[m.type],C;if(M){let I=xi[M];C=Ih.clone(I.uniforms)}else C=m.uniforms;return C}function R(m,M){let C=h.get(M);return C!==void 0?++C.usedTimes:(C=new O0(t,M,m,s),c.push(C),h.set(M,C)),C}function T(m){if(--m.usedTimes===0){let M=c.indexOf(m);c[M]=c[c.length-1],c.pop(),h.delete(m.cacheKey),m.destroy()}}function w(m){o.remove(m)}function b(){o.dispose()}return{getParameters:x,getProgramCacheKey:S,getUniforms:A,acquireProgram:R,releaseProgram:T,releaseShaderCache:w,programs:c,dispose:b}}function V0(){let t=new WeakMap;function e(a){return t.has(a)}function n(a){let o=t.get(a);return o===void 0&&(o={},t.set(a,o)),o}function i(a){t.delete(a)}function s(a,o,l){t.get(a)[o]=l}function r(){t=new WeakMap}return{has:e,get:n,remove:i,update:s,dispose:r}}function G0(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function Jh(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function jh(){let t=[],e=0,n=[],i=[],s=[];function r(){e=0,n.length=0,i.length=0,s.length=0}function a(u){let _=0;return u.isInstancedMesh&&(_+=2),u.isSkinnedMesh&&(_+=1),_}function o(u,_,x,S,p,g){let A=t[e];return A===void 0?(A={id:u.id,object:u,geometry:_,material:x,materialVariant:a(u),groupOrder:S,renderOrder:u.renderOrder,z:p,group:g},t[e]=A):(A.id=u.id,A.object=u,A.geometry=_,A.material=x,A.materialVariant=a(u),A.groupOrder=S,A.renderOrder=u.renderOrder,A.z=p,A.group=g),e++,A}function l(u,_,x,S,p,g,A){A.reversedDepth===!0&&(p=-p);let R=o(u,_,x,S,p,g);x.transmission>0?i.push(R):x.transparent===!0?s.push(R):n.push(R)}function c(u,_,x,S,p,g){let A=o(u,_,x,S,p,g);x.transmission>0?i.unshift(A):x.transparent===!0?s.unshift(A):n.unshift(A)}function h(u,_){n.length>1&&n.sort(u||G0),i.length>1&&i.sort(_||Jh),s.length>1&&s.sort(_||Jh)}function f(){for(let u=e,_=t.length;u<_;u++){let x=t[u];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function H0(){let t=new WeakMap;function e(i,s){let r=t.get(i),a;return r===void 0?(a=new jh,t.set(i,[a])):s>=r.length?(a=new jh,r.push(a)):a=r[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}function W0(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new X,color:new ot};break;case"SpotLight":n={position:new X,direction:new X,color:new ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new X,color:new ot,distance:0,decay:0};break;case"HemisphereLight":n={direction:new X,skyColor:new ot,groundColor:new ot};break;case"RectAreaLight":n={color:new ot,position:new X,halfWidth:new X,halfHeight:new X};break}return t[e.id]=n,n}}}function X0(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}var q0=0;function Y0(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function Z0(t){let e=new W0,n=X0(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new X,r=new Pt,a=new Pt;function o(c){let h=0,f=0,u=0,_=0,x=0,S=0,p=0,g=0,A=0,R=0,T=0,w=0,b=0,m=0,M=0,C=0;c.sort(Y0);for(let U=0,z=c.length;U<z;U++){let D=c[U],H=D.color,V=D.intensity,ee=D.distance,W=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Xi?W=D.shadow.map.texture:W=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=H.r*V,f+=H.g*V,u+=H.b*V;else if(D.isSunLight){let ne=e.get(D);if(ne.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let Y=D.shadow,te=n.get(D);te.shadowIntensity=Y.intensity,te.shadowBias=Y.bias,te.shadowNormalBias=Y.normalBias,te.shadowRadius=Y.radius,te.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),i.sunShadow[x]=te,i.sunShadowMap[x]=W;let me=Y.getViewportCount();for(let _e=0;_e<me;_e++)i.sunShadowMatrix[S+_e]=Y.getMatrix(_e),i.sunShadowCascade[S+_e]=Y._cascadeData[_e];S+=me,x++}i.sun[_]=ne,_++}else if(D.isDirectionalLight){let ne=e.get(D);if(ne.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let Y=D.shadow,te=n.get(D);te.shadowIntensity=Y.intensity,te.shadowBias=Y.bias,te.shadowNormalBias=Y.normalBias,te.shadowRadius=Y.radius,te.shadowMapSize=Y.mapSize,i.directionalShadow[p]=te,i.directionalShadowMap[p]=W,i.directionalShadowMatrix[p]=D.shadow.matrix,w++}i.directional[p]=ne,p++}else if(D.isSpotLight){let ne=e.get(D);ne.position.setFromMatrixPosition(D.matrixWorld),ne.color.copy(H).multiplyScalar(V),ne.distance=ee,ne.coneCos=Math.cos(D.angle),ne.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),ne.decay=D.decay,i.spot[A]=ne;let Y=D.shadow;if(D.map&&(i.spotLightMap[M]=D.map,M++,Y.updateMatrices(D),D.castShadow&&C++),i.spotLightMatrix[A]=Y.matrix,D.castShadow){let te=n.get(D);te.shadowIntensity=Y.intensity,te.shadowBias=Y.bias,te.shadowNormalBias=Y.normalBias,te.shadowRadius=Y.radius,te.shadowMapSize=Y.mapSize,i.spotShadow[A]=te,i.spotShadowMap[A]=W,m++}A++}else if(D.isRectAreaLight){let ne=e.get(D);ne.color.copy(H).multiplyScalar(V),ne.halfWidth.set(D.width*.5,0,0),ne.halfHeight.set(0,D.height*.5,0),i.rectArea[R]=ne,R++}else if(D.isPointLight){let ne=e.get(D);if(ne.color.copy(D.color).multiplyScalar(D.intensity),ne.distance=D.distance,ne.decay=D.decay,D.castShadow){let Y=D.shadow,te=n.get(D);te.shadowIntensity=Y.intensity,te.shadowBias=Y.bias,te.shadowNormalBias=Y.normalBias,te.shadowRadius=Y.radius,te.shadowMapSize=Y.mapSize,te.shadowCameraNear=Y.camera.near,te.shadowCameraFar=Y.camera.far,i.pointShadow[g]=te,i.pointShadowMap[g]=W,i.pointShadowMatrix[g]=D.shadow.matrix,b++}i.point[g]=ne,g++}else if(D.isHemisphereLight){let ne=e.get(D);ne.skyColor.copy(D.color).multiplyScalar(V),ne.groundColor.copy(D.groundColor).multiplyScalar(V),i.hemi[T]=ne,T++}}R>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Se.LTC_FLOAT_1,i.rectAreaLTC2=Se.LTC_FLOAT_2):(i.rectAreaLTC1=Se.LTC_HALF_1,i.rectAreaLTC2=Se.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let I=i.hash;(I.sunLength!==_||I.directionalLength!==p||I.pointLength!==g||I.spotLength!==A||I.rectAreaLength!==R||I.hemiLength!==T||I.numSunShadows!==x||I.numDirectionalShadows!==w||I.numPointShadows!==b||I.numSpotShadows!==m||I.numSpotMaps!==M)&&(i.sun.length=_,i.directional.length=p,i.spot.length=A,i.rectArea.length=R,i.point.length=g,i.hemi.length=T,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=S,i.sunShadowCascade.length=S,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=m,i.spotShadowMap.length=m,i.spotLightMatrix.length=m+M-C,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=C,I.sunLength=_,I.directionalLength=p,I.pointLength=g,I.spotLength=A,I.rectAreaLength=R,I.hemiLength=T,I.numSunShadows=x,I.numDirectionalShadows=w,I.numPointShadows=b,I.numSpotShadows=m,I.numSpotMaps=M,i.version=q0++)}function l(c,h){let f=0,u=0,_=0,x=0,S=0,p=0,g=h.matrixWorldInverse;for(let A=0,R=c.length;A<R;A++){let T=c[A];if(T.isSunLight){let w=i.sun[f];w.direction.setFromMatrixPosition(T.matrixWorld),w.direction.transformDirection(g),f++}else if(T.isDirectionalLight){let w=i.directional[u];w.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),u++}else if(T.isSpotLight){let w=i.spot[x];w.position.setFromMatrixPosition(T.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),x++}else if(T.isRectAreaLight){let w=i.rectArea[S];w.position.setFromMatrixPosition(T.matrixWorld),w.position.applyMatrix4(g),a.identity(),r.copy(T.matrixWorld),r.premultiply(g),a.extractRotation(r),w.halfWidth.set(T.width*.5,0,0),w.halfHeight.set(0,T.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),S++}else if(T.isPointLight){let w=i.point[_];w.position.setFromMatrixPosition(T.matrixWorld),w.position.applyMatrix4(g),_++}else if(T.isHemisphereLight){let w=i.hemi[p];w.direction.setFromMatrixPosition(T.matrixWorld),w.direction.transformDirection(g),p++}}}return{setup:o,setupView:l,state:i}}function Kh(t){let e=new Z0(t),n=[],i=[],s=[];function r(f){h.camera=f,n.length=0,i.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):n.push(f)}function o(f){i.push(f)}function l(){e.setup(n),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){e.setupView(n,f)}let h={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function $0(t){let e=new WeakMap;function n(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Kh(t),e.set(s,[o])):r>=a.length?(o=new Kh(t),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:n,dispose:i}}var J0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,j0=`uniform sampler2D shadow_pass;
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
}`,K0=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],Q0=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],Qh=new Pt,wr=new X,Zl=new X;function eg(t,e,n){let i=new ns,s=new tt,r=new tt,a=new At,o=new ba,l=new Aa,c={},h=n.maxTextureSize,f={[Hi]:_n,[_n]:Hi,[pi]:pi},u=new fi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new tt},radius:{value:4}},vertexShader:J0,fragmentShader:j0}),_=u.clone();_.defines.HORIZONTAL_PASS=1;let x=new di;x.setAttribute("position",new Rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new Vn(x,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gr;let g=this.type;this.render=function(b,m,M){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===Zc&&(Ve("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=gr);let C=t.getRenderTarget(),I=t.getActiveCubeFace(),U=t.getActiveMipmapLevel(),z=t.state;z.setBlending(is),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let D=g!==this.type;D&&m.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(V=>V.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,V=b.length;H<V;H++){let ee=b[H],W=ee.shadow;if(W===void 0){Ve("WebGLShadowMap:",ee,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let ne=W.getFrameExtents();s.multiply(ne),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ne.x),s.x=r.x*ne.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ne.y),s.y=r.y*ne.y,W.mapSize.y=r.y));let Y=t.state.buffers.depth.getReversed();if(W.camera._reversedDepth=Y,W.map===null||D===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===Bs){if(ee.isPointLight){Ve("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new Cn(s.x,s.y,{format:Xi,type:Kn,minFilter:gn,magFilter:gn,generateMipmaps:!1}),W.map.texture.name=ee.name+".shadowMap",W.map.depthTexture=new Ri(s.x,s.y,Gn),W.map.depthTexture.name=ee.name+".shadowMapDepth",W.map.depthTexture.format=li,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=wt,W.map.depthTexture.magFilter=wt}else ee.isPointLight?(W.map=new Cr(s.x),W.map.depthTexture=new ur(s.x,jn)):(W.map=new Cn(s.x,s.y),W.map.depthTexture=new Ri(s.x,s.y,jn)),W.map.depthTexture.name=ee.name+".shadowMap",W.map.depthTexture.format=li,this.type===gr?(W.map.depthTexture.compareFunction=Y?zl:Bl,W.map.depthTexture.minFilter=gn,W.map.depthTexture.magFilter=gn):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=wt,W.map.depthTexture.magFilter=wt);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);let te=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();ee.isPointLight!==!0&&W.updateMatrices(ee,M);let me=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:M.layers;for(let _e=0;_e<te;_e++){let Ge=W.getCamera(_e);if(ee.isPointLight){let K=W.camera,ae=W.matrix,Ae=ee.distance||K.far;Ae!==K.far&&(K.far=Ae,K.updateProjectionMatrix()),wr.setFromMatrixPosition(ee.matrixWorld),K.position.copy(wr),Zl.copy(K.position),Zl.add(K0[_e]),K.up.copy(Q0[_e]),K.lookAt(Zl),K.updateMatrixWorld(),ae.makeTranslation(-wr.x,-wr.y,-wr.z),Qh.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),W._frustum.setFromProjectionMatrix(Qh,K.coordinateSystem,K.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)t.setRenderTarget(W.map,_e),t.clear();else{_e===0&&(t.setRenderTarget(W.map),t.clear());let K=W.getViewport(_e);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),z.viewport(a)}i=W.getFrustum(_e),T(m,M,Ge,ee,me,this.type)}W.isPointLightShadow!==!0&&this.type===Bs&&A(W,M),W.needsUpdate=!1}g=this.type,p.needsUpdate=!1,t.setRenderTarget(C,I,U)};function A(b,m){let M=e.update(S);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,_.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,_.needsUpdate=!0),b.mapPass===null?b.mapPass=new Cn(s.x,s.y,{format:Xi,type:Kn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,t.setRenderTarget(b.mapPass),t.clear(),t.renderBufferDirect(m,null,M,u,S,null),_.uniforms.shadow_pass.value=b.mapPass.texture,_.uniforms.resolution.value.set(b.map.width,b.map.height),_.uniforms.radius.value=b.radius,t.setRenderTarget(b.map),t.clear(),t.renderBufferDirect(m,null,M,_,S,null)}function R(b,m,M,C){let I=null,U=M.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(U!==void 0)I=U;else if(I=M.isPointLight===!0?l:o,t.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let z=I.uuid,D=m.uuid,H=c[z];H===void 0&&(H={},c[z]=H);let V=H[D];V===void 0&&(V=I.clone(),H[D]=V,m.addEventListener("dispose",w)),I=V}if(I.visible=m.visible,I.wireframe=m.wireframe,C===Bs?I.side=m.shadowSide!==null?m.shadowSide:m.side:I.side=m.shadowSide!==null?m.shadowSide:f[m.side],I.alphaMap=m.alphaMap,I.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,I.map=m.map,I.clipShadows=m.clipShadows,I.clippingPlanes=m.clippingPlanes,I.clipIntersection=m.clipIntersection,I.displacementMap=m.displacementMap,I.displacementScale=m.displacementScale,I.displacementBias=m.displacementBias,I.wireframeLinewidth=m.wireframeLinewidth,I.linewidth=m.linewidth,M.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let z=t.properties.get(I);z.light=M}return I}function T(b,m,M,C,I,U){if(b.visible===!1)return;if(b.layers.test(I)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&U===Bs)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,b.matrixWorld);let H=e.update(b),V=b.material;if(Array.isArray(V)){let ee=H.groups;for(let W=0,ne=ee.length;W<ne;W++){let Y=ee[W],te=V[Y.materialIndex];if(te&&te.visible){let me=R(b,te,C,U);b.onBeforeShadow(t,b,m,M,H,me,Y),t.renderBufferDirect(M,null,H,me,b,Y),b.onAfterShadow(t,b,m,M,H,me,Y)}}}else if(V.visible){let ee=R(b,V,C,U);b.onBeforeShadow(t,b,m,M,H,ee,null),t.renderBufferDirect(M,null,H,ee,b,null),b.onAfterShadow(t,b,m,M,H,ee,null)}}let D=b.children;for(let H=0,V=D.length;H<V;H++)T(D[H],m,M,C,I,U)}function w(b){b.target.removeEventListener("dispose",w);for(let M in c){let C=c[M],I=b.target.uuid;I in C&&(C[I].dispose(),delete C[I])}}}function tg(t,e){function n(){let P=!1,q=new At,ie=null,oe=new At(0,0,0,0);return{setMask:function(xe){ie!==xe&&!P&&(t.colorMask(xe,xe,xe,xe),ie=xe)},setLocked:function(xe){P=xe},setClear:function(xe,ve,Fe,re,Xe){Xe===!0&&(xe*=re,ve*=re,Fe*=re),q.set(xe,ve,Fe,re),oe.equals(q)===!1&&(t.clearColor(xe,ve,Fe,re),oe.copy(q))},reset:function(){P=!1,ie=null,oe.set(-1,0,0,0)}}}function i(){let P=!1,q=!1,ie=null,oe=null,xe=null;return{setReversed:function(ve){if(q!==ve){let Fe=e.get("EXT_clip_control");ve?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT),q=ve;let re=xe;xe=null,this.setClear(re)}},getReversed:function(){return q},setTest:function(ve){ve?he(t.DEPTH_TEST):Ne(t.DEPTH_TEST)},setMask:function(ve){ie!==ve&&!P&&(t.depthMask(ve),ie=ve)},setFunc:function(ve){if(q&&(ve=Rh[ve]),oe!==ve){switch(ve){case ra:t.depthFunc(t.NEVER);break;case aa:t.depthFunc(t.ALWAYS);break;case oa:t.depthFunc(t.LESS);break;case Is:t.depthFunc(t.LEQUAL);break;case la:t.depthFunc(t.EQUAL);break;case ca:t.depthFunc(t.GEQUAL);break;case ha:t.depthFunc(t.GREATER);break;case ua:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}oe=ve}},setLocked:function(ve){P=ve},setClear:function(ve){xe!==ve&&(xe=ve,q&&(ve=1-ve),t.clearDepth(ve))},reset:function(){P=!1,ie=null,oe=null,xe=null,q=!1}}}function s(){let P=!1,q=null,ie=null,oe=null,xe=null,ve=null,Fe=null,re=null,Xe=null;return{setTest:function(Ee){P||(Ee?he(t.STENCIL_TEST):Ne(t.STENCIL_TEST))},setMask:function(Ee){q!==Ee&&!P&&(t.stencilMask(Ee),q=Ee)},setFunc:function(Ee,ye,He){(ie!==Ee||oe!==ye||xe!==He)&&(t.stencilFunc(Ee,ye,He),ie=Ee,oe=ye,xe=He)},setOp:function(Ee,ye,He){(ve!==Ee||Fe!==ye||re!==He)&&(t.stencilOp(Ee,ye,He),ve=Ee,Fe=ye,re=He)},setLocked:function(Ee){P=Ee},setClear:function(Ee){Xe!==Ee&&(t.clearStencil(Ee),Xe=Ee)},reset:function(){P=!1,q=null,ie=null,oe=null,xe=null,ve=null,Fe=null,re=null,Xe=null}}}let r=new n,a=new i,o=new s,l={},c=new WeakMap,h={},f={},u={},_=new WeakMap,x=[],S=null,p=!1,g=null,A=null,R=null,T=null,w=null,b=null,m=null,M=new ot(0,0,0),C=0,I=!1,U=null,z=null,D=null,H=null,V=null,ee=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,ne=0,Y=t.getParameter(t.VERSION);Y.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(Y)[1]),W=ne>=1):Y.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),W=ne>=2);let te=null,me={},_e=t.getParameter(t.SCISSOR_BOX),Ge=t.getParameter(t.VIEWPORT),K=new At().fromArray(_e),ae=new At().fromArray(Ge);function Ae(P,q,ie,oe){let xe=new Uint8Array(4),ve=t.createTexture();t.bindTexture(P,ve),t.texParameteri(P,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(P,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Fe=0;Fe<ie;Fe++)P===t.TEXTURE_3D||P===t.TEXTURE_2D_ARRAY?t.texImage3D(q,0,t.RGBA,1,1,oe,0,t.RGBA,t.UNSIGNED_BYTE,xe):t.texImage2D(q+Fe,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,xe);return ve}let le={};le[t.TEXTURE_2D]=Ae(t.TEXTURE_2D,t.TEXTURE_2D,1),le[t.TEXTURE_CUBE_MAP]=Ae(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[t.TEXTURE_2D_ARRAY]=Ae(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),le[t.TEXTURE_3D]=Ae(t.TEXTURE_3D,t.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),he(t.DEPTH_TEST),a.setFunc(Is),ft(!1),Gt(pl),he(t.CULL_FACE),Mt(is);function he(P){h[P]!==!0&&(t.enable(P),h[P]=!0)}function Ne(P){h[P]!==!1&&(t.disable(P),h[P]=!1)}function st(P,q){return P===t.FRAMEBUFFER?u[t.DRAW_FRAMEBUFFER]===q&&u[t.READ_FRAMEBUFFER]===q?!1:(t.bindFramebuffer(t.FRAMEBUFFER,q),u[t.DRAW_FRAMEBUFFER]=q,u[t.READ_FRAMEBUFFER]=q,!0):u[P]===q?!1:(t.bindFramebuffer(P,q),u[P]=q,!0)}function Ue(P){return P===t.FRAMEBUFFER&&(P=t.DRAW_FRAMEBUFFER),u[P]||null}function nt(P,q){let ie=x,oe=!1;if(P){ie=_.get(q),ie===void 0&&(ie=[],_.set(q,ie));let xe=P.textures;if(ie.length!==xe.length||ie[0]!==t.COLOR_ATTACHMENT0){for(let ve=0,Fe=xe.length;ve<Fe;ve++)ie[ve]=t.COLOR_ATTACHMENT0+ve;ie.length=xe.length,oe=!0}}else ie[0]!==t.BACK&&(ie[0]=t.BACK,oe=!0);oe&&t.drawBuffers(ie)}function rt(P){return S!==P?(t.useProgram(P),S=P,!0):!1}let Ce={[ss]:t.FUNC_ADD,[Jc]:t.FUNC_SUBTRACT,[jc]:t.FUNC_REVERSE_SUBTRACT};Ce[Kc]=t.MIN,Ce[Qc]=t.MAX;let Lt={[eh]:t.ZERO,[th]:t.ONE,[nh]:t.SRC_COLOR,[xl]:t.SRC_ALPHA,[lh]:t.SRC_ALPHA_SATURATE,[ah]:t.DST_COLOR,[sh]:t.DST_ALPHA,[ih]:t.ONE_MINUS_SRC_COLOR,[vl]:t.ONE_MINUS_SRC_ALPHA,[oh]:t.ONE_MINUS_DST_COLOR,[rh]:t.ONE_MINUS_DST_ALPHA,[ch]:t.CONSTANT_COLOR,[hh]:t.ONE_MINUS_CONSTANT_COLOR,[uh]:t.CONSTANT_ALPHA,[dh]:t.ONE_MINUS_CONSTANT_ALPHA};function Mt(P,q,ie,oe,xe,ve,Fe,re,Xe,Ee){if(P===is){p===!0&&(Ne(t.BLEND),p=!1);return}if(p===!1&&(he(t.BLEND),p=!0),P!==$c){if(P!==g||Ee!==I){if((A!==ss||w!==ss)&&(t.blendEquation(t.FUNC_ADD),A=ss,w=ss),Ee)switch(P){case zs:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case ml:t.blendFunc(t.ONE,t.ONE);break;case gl:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case _l:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:ke("WebGLState: Invalid blending: ",P);break}else switch(P){case zs:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case ml:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case gl:ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case _l:ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ke("WebGLState: Invalid blending: ",P);break}R=null,T=null,b=null,m=null,M.set(0,0,0),C=0,g=P,I=Ee}return}xe=xe||q,ve=ve||ie,Fe=Fe||oe,(q!==A||xe!==w)&&(t.blendEquationSeparate(Ce[q],Ce[xe]),A=q,w=xe),(ie!==R||oe!==T||ve!==b||Fe!==m)&&(t.blendFuncSeparate(Lt[ie],Lt[oe],Lt[ve],Lt[Fe]),R=ie,T=oe,b=ve,m=Fe),(re.equals(M)===!1||Xe!==C)&&(t.blendColor(re.r,re.g,re.b,Xe),M.copy(re),C=Xe),g=P,I=!1}function Vt(P,q){P.side===pi?Ne(t.CULL_FACE):he(t.CULL_FACE);let ie=P.side===_n;q&&(ie=!ie),ft(ie),P.blending===zs&&P.transparent===!1?Mt(is):Mt(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let oe=P.stencilWrite;o.setTest(oe),oe&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Zt(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?he(t.SAMPLE_ALPHA_TO_COVERAGE):Ne(t.SAMPLE_ALPHA_TO_COVERAGE)}function ft(P){U!==P&&(P?t.frontFace(t.CW):t.frontFace(t.CCW),U=P)}function Gt(P){P!==qc?(he(t.CULL_FACE),P!==z&&(P===pl?t.cullFace(t.BACK):P===Yc?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):Ne(t.CULL_FACE),z=P}function Dt(P){P!==D&&(W&&t.lineWidth(P),D=P)}function Zt(P,q,ie){P?(he(t.POLYGON_OFFSET_FILL),(H!==q||V!==ie)&&(H=q,V=ie,a.getReversed()&&(q=-q,ie=-ie),t.polygonOffset(q,ie))):Ne(t.POLYGON_OFFSET_FILL)}function rn(P){P?he(t.SCISSOR_TEST):Ne(t.SCISSOR_TEST)}function jt(P){P===void 0&&(P=t.TEXTURE0+ee-1),te!==P&&(t.activeTexture(P),te=P)}function N(P,q,ie){ie===void 0&&(te===null?ie=t.TEXTURE0+ee-1:ie=te);let oe=me[ie];oe===void 0&&(oe={type:void 0,texture:void 0},me[ie]=oe),(oe.type!==P||oe.texture!==q)&&(te!==ie&&(t.activeTexture(ie),te=ie),t.bindTexture(P,q||le[P]),oe.type=P,oe.texture=q)}function Ct(){let P=me[te];P!==void 0&&P.type!==void 0&&(t.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function pt(){try{t.compressedTexImage2D(...arguments)}catch(P){ke("WebGLState:",P)}}function ut(){try{t.compressedTexImage3D(...arguments)}catch(P){ke("WebGLState:",P)}}function fe(){try{t.texSubImage2D(...arguments)}catch(P){ke("WebGLState:",P)}}function mt(){try{t.texSubImage3D(...arguments)}catch(P){ke("WebGLState:",P)}}function Ie(){try{t.compressedTexSubImage2D(...arguments)}catch(P){ke("WebGLState:",P)}}function De(){try{t.compressedTexSubImage3D(...arguments)}catch(P){ke("WebGLState:",P)}}function E(){try{t.texStorage2D(...arguments)}catch(P){ke("WebGLState:",P)}}function v(){try{t.texStorage3D(...arguments)}catch(P){ke("WebGLState:",P)}}function B(){try{t.texImage2D(...arguments)}catch(P){ke("WebGLState:",P)}}function se(){try{t.texImage3D(...arguments)}catch(P){ke("WebGLState:",P)}}function j(P){return f[P]!==void 0?f[P]:t.getParameter(P)}function pe(P,q){f[P]!==q&&(t.pixelStorei(P,q),f[P]=q)}function ce(P){K.equals(P)===!1&&(t.scissor(P.x,P.y,P.z,P.w),K.copy(P))}function $(P){ae.equals(P)===!1&&(t.viewport(P.x,P.y,P.z,P.w),ae.copy(P))}function J(P,q){let ie=c.get(q);ie===void 0&&(ie=new WeakMap,c.set(q,ie));let oe=ie.get(P);oe===void 0&&(oe=t.getUniformBlockIndex(q,P.name),t.uniformBlockBinding(q,oe,oe),ie.set(P,oe))}function k(P,q,ie){let xe=c.get(q).get(P);l[xe]!==ie&&(t.bindBufferBase(t.UNIFORM_BUFFER,xe,ie),l[xe]=ie)}function be(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),a.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),h={},f={},te=null,me={},u={},l={},_=new WeakMap,x=[],S=null,p=!1,g=null,A=null,R=null,T=null,w=null,b=null,m=null,M=new ot(0,0,0),C=0,I=!1,U=null,z=null,D=null,H=null,V=null,K.set(0,0,t.canvas.width,t.canvas.height),ae.set(0,0,t.canvas.width,t.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:he,disable:Ne,bindFramebuffer:st,getBoundFramebuffer:Ue,drawBuffers:nt,useProgram:rt,setBlending:Mt,setMaterial:Vt,setFlipSided:ft,setCullFace:Gt,setLineWidth:Dt,setPolygonOffset:Zt,setScissorTest:rn,activeTexture:jt,bindTexture:N,unbindTexture:Ct,compressedTexImage2D:pt,compressedTexImage3D:ut,texImage2D:B,texImage3D:se,pixelStorei:pe,getParameter:j,updateUBOMapping:J,uniformBlockBinding:k,texStorage2D:E,texStorage3D:v,texSubImage2D:fe,texSubImage3D:mt,compressedTexSubImage2D:Ie,compressedTexSubImage3D:De,scissor:ce,viewport:$,reset:be}}function ng(t,e,n,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new tt,h=new WeakMap,f=new Set,u,_=new WeakMap,x=new Set,S=new FinalizationRegistry(E=>x.delete(E)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,v){return p?new OffscreenCanvas(E,v):ir("canvas")}function A(E,v,B){let se=1,j=De(E);if((j.width>B||j.height>B)&&(se=B/Math.max(j.width,j.height)),se<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let pe=Math.floor(se*j.width),ce=Math.floor(se*j.height);u===void 0&&(u=g(pe,ce));let $=v?g(pe,ce):u;return $.width=pe,$.height=ce,$.getContext("2d").drawImage(E,0,0,pe,ce),Ve("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+pe+"x"+ce+")."),$}else return"data"in E&&Ve("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),E;return E}function R(E){return E.type===Gn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:E.generateMipmaps}function T(E){t.generateMipmap(E)}function w(E){return E.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?t.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function b(E,v,B,se,j,pe=!1){if(E!==null){if(t[E]!==void 0)return t[E];Ve("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let ce;se&&(ce=e.get("EXT_texture_norm16"),ce||Ve("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=v;if(v===t.RED&&(B===t.FLOAT&&($=t.R32F),B===t.HALF_FLOAT&&($=t.R16F),B===t.UNSIGNED_BYTE&&($=t.R8),B===t.UNSIGNED_SHORT&&ce&&($=ce.R16_EXT),B===t.SHORT&&ce&&($=ce.R16_SNORM_EXT)),v===t.RED_INTEGER&&(B===t.UNSIGNED_BYTE&&($=t.R8UI),B===t.UNSIGNED_SHORT&&($=t.R16UI),B===t.UNSIGNED_INT&&($=t.R32UI),B===t.BYTE&&($=t.R8I),B===t.SHORT&&($=t.R16I),B===t.INT&&($=t.R32I)),v===t.RG&&(B===t.FLOAT&&($=t.RG32F),B===t.HALF_FLOAT&&($=t.RG16F),B===t.UNSIGNED_BYTE&&($=t.RG8),B===t.UNSIGNED_SHORT&&ce&&($=ce.RG16_EXT),B===t.SHORT&&ce&&($=ce.RG16_SNORM_EXT)),v===t.RG_INTEGER&&(B===t.UNSIGNED_BYTE&&($=t.RG8UI),B===t.UNSIGNED_SHORT&&($=t.RG16UI),B===t.UNSIGNED_INT&&($=t.RG32UI),B===t.BYTE&&($=t.RG8I),B===t.SHORT&&($=t.RG16I),B===t.INT&&($=t.RG32I)),v===t.RGB_INTEGER&&(B===t.UNSIGNED_BYTE&&($=t.RGB8UI),B===t.UNSIGNED_SHORT&&($=t.RGB16UI),B===t.UNSIGNED_INT&&($=t.RGB32UI),B===t.BYTE&&($=t.RGB8I),B===t.SHORT&&($=t.RGB16I),B===t.INT&&($=t.RGB32I)),v===t.RGBA_INTEGER&&(B===t.UNSIGNED_BYTE&&($=t.RGBA8UI),B===t.UNSIGNED_SHORT&&($=t.RGBA16UI),B===t.UNSIGNED_INT&&($=t.RGBA32UI),B===t.BYTE&&($=t.RGBA8I),B===t.SHORT&&($=t.RGBA16I),B===t.INT&&($=t.RGBA32I)),v===t.RGB&&(B===t.UNSIGNED_SHORT&&ce&&($=ce.RGB16_EXT),B===t.SHORT&&ce&&($=ce.RGB16_SNORM_EXT),B===t.UNSIGNED_INT_5_9_9_9_REV&&($=t.RGB9_E5),B===t.UNSIGNED_INT_10F_11F_11F_REV&&($=t.R11F_G11F_B10F)),v===t.RGBA){let J=pe?tr:Qe.getTransfer(j);B===t.FLOAT&&($=t.RGBA32F),B===t.HALF_FLOAT&&($=t.RGBA16F),B===t.UNSIGNED_BYTE&&($=J===ht?t.SRGB8_ALPHA8:t.RGBA8),B===t.UNSIGNED_SHORT&&ce&&($=ce.RGBA16_EXT),B===t.SHORT&&ce&&($=ce.RGBA16_SNORM_EXT),B===t.UNSIGNED_SHORT_4_4_4_4&&($=t.RGBA4),B===t.UNSIGNED_SHORT_5_5_5_1&&($=t.RGB5_A1)}return($===t.R16F||$===t.R32F||$===t.RG16F||$===t.RG32F||$===t.RGBA16F||$===t.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function m(E,v){let B;return E?v===null||v===jn||v===as?B=t.DEPTH24_STENCIL8:v===Gn?B=t.DEPTH32F_STENCIL8:v===ks&&(B=t.DEPTH24_STENCIL8,Ve("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===jn||v===as?B=t.DEPTH_COMPONENT24:v===Gn?B=t.DEPTH_COMPONENT32F:v===ks&&(B=t.DEPTH_COMPONENT16),B}function M(E,v){return R(E)===!0||E.isFramebufferTexture&&E.minFilter!==wt&&E.minFilter!==gn?Math.log2(Math.max(v.width,v.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?v.mipmaps.length:1}function C(E){let v=new WeakRef(E);i.get(E).__ref=v,x.add(v),S.register(E,v,v)}function I(E){let v=i.get(E).__ref;v!==void 0&&(x.delete(v),S.unregister(v))}function U(E){D(E.target)}function z(E){H(E.target)}function D(E){E.removeEventListener("dispose",U),I(E),ee(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&f.delete(E)}function H(E){E.removeEventListener("dispose",z),I(E),ne(E)}function V(){for(let E of x){let v=E.deref();v!==void 0&&(v.isRenderTarget===!0?H(v):D(v))}x.clear(),f.clear()}function ee(E){let v=i.get(E);if(v.__webglInit===void 0)return;let B=E.source,se=_.get(B);if(se){let j=se[v.__cacheKey];j.usedTimes--,j.usedTimes===0&&W(E),Object.keys(se).length===0&&_.delete(B)}i.remove(E)}function W(E){let v=i.get(E);t.deleteTexture(v.__webglTexture);let B=E.source,se=_.get(B);delete se[v.__cacheKey],a.memory.textures--}function ne(E){let v=i.get(E);v.__depthDisposeCallback&&v.__depthDisposeCallback();let B=E.depthTexture;if(B&&B.renderTarget===E&&D(B),E.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(v.__webglFramebuffer[j]))for(let pe=0;pe<v.__webglFramebuffer[j].length;pe++)t.deleteFramebuffer(v.__webglFramebuffer[j][pe]);else t.deleteFramebuffer(v.__webglFramebuffer[j]);v.__webglDepthbuffer&&t.deleteRenderbuffer(v.__webglDepthbuffer[j])}else{if(Array.isArray(v.__webglFramebuffer))for(let j=0;j<v.__webglFramebuffer.length;j++)t.deleteFramebuffer(v.__webglFramebuffer[j]);else t.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&t.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&t.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let j=0;j<v.__webglColorRenderbuffer.length;j++)v.__webglColorRenderbuffer[j]&&t.deleteRenderbuffer(v.__webglColorRenderbuffer[j]);v.__webglDepthRenderbuffer&&t.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let se=E.textures;for(let j=0,pe=se.length;j<pe;j++){let ce=i.get(se[j]);ce.__webglTexture&&(t.deleteTexture(ce.__webglTexture),a.memory.textures--),i.remove(se[j])}i.remove(E)}let Y=0;function te(){Y=0}function me(){return Y}function _e(E){Y=E}function Ge(){let E=Y;return E>=s.maxTextures&&Ve("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,E}function K(E){let v=[];return v.push(E.wrapS),v.push(E.wrapT),v.push(E.wrapR||0),v.push(E.magFilter),v.push(E.minFilter),v.push(E.anisotropy),v.push(E.internalFormat),v.push(E.format),v.push(E.type),v.push(E.generateMipmaps),v.push(E.mipmapsAutoUpdate),v.push(E.premultiplyAlpha),v.push(E.flipY),v.push(E.unpackAlignment),v.push(E.colorSpace),v.join()}function ae(E,v){let B=i.get(E);if(E.isVideoTexture&&mt(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&B.__version!==E.version){let se=E.image;if(se===null)Ve("WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)Ve("WebGLRenderer: Texture marked for update but image is incomplete");else{Mt(B,E,v);return}}else E.isExternalTexture&&(B.__webglTexture=E.sourceTexture?E.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,B.__webglTexture,t.TEXTURE0+v)}function Ae(E,v){let B=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&B.__version!==E.version){Mt(B,E,v);return}else E.isExternalTexture&&(B.__webglTexture=E.sourceTexture?E.sourceTexture:null);n.bindTexture(t.TEXTURE_2D_ARRAY,B.__webglTexture,t.TEXTURE0+v)}function le(E,v){let B=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&B.__version!==E.version){Mt(B,E,v);return}n.bindTexture(t.TEXTURE_3D,B.__webglTexture,t.TEXTURE0+v)}function he(E,v){let B=i.get(E);if(E.version>0&&B.__version!==E.version){Vt(B,E,v);return}n.bindTexture(t.TEXTURE_CUBE_MAP,B.__webglTexture,t.TEXTURE0+v)}let Ne={[da]:t.REPEAT,[ai]:t.CLAMP_TO_EDGE,[fa]:t.MIRRORED_REPEAT},st={[wt]:t.NEAREST,[Oa]:t.NEAREST_MIPMAP_NEAREST,[Cl]:t.NEAREST_MIPMAP_LINEAR,[gn]:t.LINEAR,[mh]:t.LINEAR_MIPMAP_NEAREST,[rs]:t.LINEAR_MIPMAP_LINEAR},Ue={[vh]:t.NEVER,[kl]:t.ALWAYS,[yh]:t.LESS,[Bl]:t.LEQUAL,[Mh]:t.EQUAL,[zl]:t.GEQUAL,[Sh]:t.GREATER,[bh]:t.NOTEQUAL};function nt(E,v){let B=v.magFilter,se=v.minFilter;if(v.type===Gn&&v.format!==li&&v.format!==gi&&e.has("OES_texture_float_linear")===!1&&((B!==wt||se!==wt&&se!==Oa)&&oi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),B=wt,se=se!==wt&&se!==gn&&v.mipmaps.length>0?Oa:wt),t.texParameteri(E,t.TEXTURE_WRAP_S,Ne[v.wrapS]),t.texParameteri(E,t.TEXTURE_WRAP_T,Ne[v.wrapT]),(E===t.TEXTURE_3D||E===t.TEXTURE_2D_ARRAY)&&t.texParameteri(E,t.TEXTURE_WRAP_R,Ne[v.wrapR]),t.texParameteri(E,t.TEXTURE_MAG_FILTER,st[B]),t.texParameteri(E,t.TEXTURE_MIN_FILTER,st[se]),v.compareFunction&&(t.texParameteri(E,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(E,t.TEXTURE_COMPARE_FUNC,Ue[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===wt||v.minFilter!==Cl&&v.minFilter!==rs||v.type===Gn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");t.texParameterf(E,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function rt(E,v){let B=!1;E.__webglInit===void 0&&(E.__webglInit=!0,v.addEventListener("dispose",U),C(v));let se=v.source,j=_.get(se);j===void 0&&(j={},_.set(se,j));let pe=K(v);if(pe!==E.__cacheKey){j[pe]===void 0&&(j[pe]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,B=!0),j[pe].usedTimes++;let ce=j[E.__cacheKey];ce!==void 0&&(j[E.__cacheKey].usedTimes--,ce.usedTimes===0&&W(v)),E.__cacheKey=pe,E.__webglTexture=j[pe].texture}return B}function Ce(E,v,B){return Math.floor(Math.floor(E/B)/v)}function Lt(E,v,B,se){let pe=E.updateRanges;if(pe.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,v.width,v.height,B,se,v.data);else{pe.sort((be,P)=>be.start-P.start);let ce=0;for(let be=1;be<pe.length;be++){let P=pe[ce],q=pe[be],ie=P.start+P.count,oe=Ce(q.start,v.width,4),xe=Ce(P.start,v.width,4);q.start<=ie+1&&oe===xe&&Ce(q.start+q.count-1,v.width,4)===oe?P.count=Math.max(P.count,q.start+q.count-P.start):(++ce,pe[ce]=q)}pe.length=ce+1;let $=n.getParameter(t.UNPACK_ROW_LENGTH),J=n.getParameter(t.UNPACK_SKIP_PIXELS),k=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,v.width);for(let be=0,P=pe.length;be<P;be++){let q=pe[be],ie=Math.floor(q.start/4),oe=Math.ceil(q.count/4),xe=ie%v.width,ve=Math.floor(ie/v.width),Fe=oe,re=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,xe),n.pixelStorei(t.UNPACK_SKIP_ROWS,ve),n.texSubImage2D(t.TEXTURE_2D,0,xe,ve,Fe,re,B,se,v.data)}E.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,$),n.pixelStorei(t.UNPACK_SKIP_PIXELS,J),n.pixelStorei(t.UNPACK_SKIP_ROWS,k)}}function Mt(E,v,B){let se=t.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(se=t.TEXTURE_2D_ARRAY),v.isData3DTexture&&(se=t.TEXTURE_3D);let j=rt(E,v),pe=v.source;n.bindTexture(se,E.__webglTexture,t.TEXTURE0+B);let ce=i.get(pe);if(pe.version!==ce.__version||j===!0){if(n.activeTexture(t.TEXTURE0+B),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let re=Qe.getPrimaries(Qe.workingColorSpace),Xe=v.colorSpace===Ii?null:Qe.getPrimaries(v.colorSpace),Ee=v.colorSpace===Ii||re===Xe?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee)}n.pixelStorei(t.UNPACK_ALIGNMENT,v.unpackAlignment);let J=A(v.image,!1,s.maxTextureSize);J=Ie(v,J);let k=r.convert(v.format,v.colorSpace),be=r.convert(v.type),P=b(v.internalFormat,k,be,v.normalized,v.colorSpace,v.isVideoTexture);nt(se,v);let q,ie=v.mipmaps,oe=v.isVideoTexture!==!0,xe=ce.__version===void 0||j===!0,ve=pe.dataReady,Fe=M(v,J);if(v.isDepthTexture)P=m(v.format===gi,v.type),xe&&(oe?n.texStorage2D(t.TEXTURE_2D,1,P,J.width,J.height):n.texImage2D(t.TEXTURE_2D,0,P,J.width,J.height,0,k,be,null));else if(v.isDataTexture)if(ie.length>0){oe&&xe&&n.texStorage2D(t.TEXTURE_2D,Fe,P,ie[0].width,ie[0].height);for(let re=0,Xe=ie.length;re<Xe;re++)q=ie[re],oe?ve&&n.texSubImage2D(t.TEXTURE_2D,re,0,0,q.width,q.height,k,be,q.data):n.texImage2D(t.TEXTURE_2D,re,P,q.width,q.height,0,k,be,q.data);v.generateMipmaps=!1}else oe?(xe&&n.texStorage2D(t.TEXTURE_2D,Fe,P,J.width,J.height),ve&&Lt(v,J,k,be)):n.texImage2D(t.TEXTURE_2D,0,P,J.width,J.height,0,k,be,J.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){oe&&xe&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Fe,P,ie[0].width,ie[0].height,J.depth);for(let re=0,Xe=ie.length;re<Xe;re++)if(q=ie[re],v.format!==Qn)if(k!==null)if(oe){if(ve)if(v.layerUpdates.size>0){let Ee=ql(q.width,q.height,v.format,v.type);for(let ye of v.layerUpdates){let He=q.data.subarray(ye*Ee/q.data.BYTES_PER_ELEMENT,(ye+1)*Ee/q.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,re,0,0,ye,q.width,q.height,1,k,He)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,re,0,0,0,q.width,q.height,J.depth,k,q.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,re,P,q.width,q.height,J.depth,0,q.data,0,0);else Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else oe?ve&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,re,0,0,0,q.width,q.height,J.depth,k,be,q.data):n.texImage3D(t.TEXTURE_2D_ARRAY,re,P,q.width,q.height,J.depth,0,k,be,q.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{oe&&xe&&n.texStorage2D(t.TEXTURE_2D,Fe,P,ie[0].width,ie[0].height);for(let re=0,Xe=ie.length;re<Xe;re++)q=ie[re],v.format!==Qn?k!==null?oe?ve&&n.compressedTexSubImage2D(t.TEXTURE_2D,re,0,0,q.width,q.height,k,q.data):n.compressedTexImage2D(t.TEXTURE_2D,re,P,q.width,q.height,0,q.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?ve&&n.texSubImage2D(t.TEXTURE_2D,re,0,0,q.width,q.height,k,be,q.data):n.texImage2D(t.TEXTURE_2D,re,P,q.width,q.height,0,k,be,q.data)}else if(v.isDataArrayTexture)if(oe){if(xe&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Fe,P,J.width,J.height,J.depth),ve)if(v.layerUpdates.size>0){let re=ql(J.width,J.height,v.format,v.type);for(let Xe of v.layerUpdates){let Ee=J.data.subarray(Xe*re/J.data.BYTES_PER_ELEMENT,(Xe+1)*re/J.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,Xe,J.width,J.height,1,k,be,Ee)}v.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,k,be,J.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,P,J.width,J.height,J.depth,0,k,be,J.data);else if(v.isData3DTexture)oe?(xe&&n.texStorage3D(t.TEXTURE_3D,Fe,P,J.width,J.height,J.depth),ve&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,k,be,J.data)):n.texImage3D(t.TEXTURE_3D,0,P,J.width,J.height,J.depth,0,k,be,J.data);else if(v.isFramebufferTexture){if(xe)if(oe)n.texStorage2D(t.TEXTURE_2D,Fe,P,J.width,J.height);else{let re=J.width,Xe=J.height;for(let Ee=0;Ee<Fe;Ee++)n.texImage2D(t.TEXTURE_2D,Ee,P,re,Xe,0,k,be,null),re>>=1,Xe>>=1}}else if(v.isHTMLTexture){if(typeof t.texElementSubImage2D=="function"){let re=t.canvas;if(re.getAttribute("content")!=="drawable"&&re.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==re){re.appendChild(J),f.add(v),re.onpaint=He=>{let Et=He.changedElements;for(let fn of f)Et.includes(fn.image)&&(fn.needsUpdate=!0)},re.requestPaint();return}let Xe;try{Xe=re.getElementImageDefaultSize(J)}catch(He){if(He.name!=="InvalidStateError")throw He;re.requestPaint();return}let Ee=Math.ceil(Xe.width),ye=Math.ceil(Xe.height);if(Ee===0||ye===0)return;(xe||E.__width!==Ee||E.__height!==ye)&&(n.texImage2D(t.TEXTURE_2D,0,t.RGBA8,Ee,ye,0,t.RGBA,t.UNSIGNED_BYTE,null),E.__width=Ee,E.__height=ye),t.texElementSubImage2D(t.TEXTURE_2D,0,0,0,J,{width:Ee,height:ye}),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(ie.length>0){if(oe&&xe){let re=De(ie[0]);n.texStorage2D(t.TEXTURE_2D,Fe,P,re.width,re.height)}for(let re=0,Xe=ie.length;re<Xe;re++)q=ie[re],oe?ve&&n.texSubImage2D(t.TEXTURE_2D,re,0,0,k,be,q):n.texImage2D(t.TEXTURE_2D,re,P,k,be,q);v.generateMipmaps=!1}else if(oe){if(xe){let re=De(J);n.texStorage2D(t.TEXTURE_2D,Fe,P,re.width,re.height)}ve&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,k,be,J)}else n.texImage2D(t.TEXTURE_2D,0,P,k,be,J);R(v)&&v.mipmapsAutoUpdate===!0&&T(se),ce.__version=pe.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function Vt(E,v,B){if(v.image.length!==6)return;let se=rt(E,v),j=v.source;n.bindTexture(t.TEXTURE_CUBE_MAP,E.__webglTexture,t.TEXTURE0+B);let pe=i.get(j);if(j.version!==pe.__version||se===!0){n.activeTexture(t.TEXTURE0+B);let ce=Qe.getPrimaries(Qe.workingColorSpace),$=v.colorSpace===Ii?null:Qe.getPrimaries(v.colorSpace),J=v.colorSpace===Ii||ce===$?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let k=v.isCompressedTexture||v.image[0].isCompressedTexture,be=v.image[0]&&v.image[0].isDataTexture,P=[];for(let ye=0;ye<6;ye++)!k&&!be?P[ye]=A(v.image[ye],!0,s.maxCubemapSize):P[ye]=be?v.image[ye].image:v.image[ye],P[ye]=Ie(v,P[ye]);let q=P[0],ie=r.convert(v.format,v.colorSpace),oe=r.convert(v.type),xe=b(v.internalFormat,ie,oe,v.normalized,v.colorSpace),ve=v.isVideoTexture!==!0,Fe=pe.__version===void 0||se===!0,re=j.dataReady,Xe=M(v,q);nt(t.TEXTURE_CUBE_MAP,v);let Ee;if(v.isDepthTexture){if(xe=m(v.format===gi,v.type),Fe)if(ve)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,xe,q.width,q.height);else for(let ye=0;ye<6;ye++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,xe,q.width,q.height,0,ie,oe,null)}else if(k){ve&&Fe&&n.texStorage2D(t.TEXTURE_CUBE_MAP,Xe,xe,q.width,q.height);for(let ye=0;ye<6;ye++){Ee=P[ye].mipmaps;for(let He=0;He<Ee.length;He++){let Et=Ee[He];v.format!==Qn?ie!==null?ve?re&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ye,He,0,0,Et.width,Et.height,ie,Et.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ye,He,xe,Et.width,Et.height,0,Et.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ve?re&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ye,He,0,0,Et.width,Et.height,ie,oe,Et.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ye,He,xe,Et.width,Et.height,0,ie,oe,Et.data)}}}else{if(Ee=v.mipmaps,ve&&Fe){Ee.length>0&&Xe++;let ye=De(P[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,Xe,xe,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(be){ve?re&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,P[ye].width,P[ye].height,ie,oe,P[ye].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,xe,P[ye].width,P[ye].height,0,ie,oe,P[ye].data);for(let He=0;He<Ee.length;He++){let fn=Ee[He].image[ye].image;ve?re&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ye,He+1,0,0,fn.width,fn.height,ie,oe,fn.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ye,He+1,xe,fn.width,fn.height,0,ie,oe,fn.data)}}else{ve?re&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,ie,oe,P[ye]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,xe,ie,oe,P[ye]);for(let He=0;He<Ee.length;He++){let Et=Ee[He];ve?re&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ye,He+1,0,0,ie,oe,Et.image[ye]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ye,He+1,xe,ie,oe,Et.image[ye])}}}R(v)&&v.mipmapsAutoUpdate===!0&&T(t.TEXTURE_CUBE_MAP),pe.__version=j.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function ft(E,v,B,se,j,pe){let ce=r.convert(B.format,B.colorSpace),$=r.convert(B.type),J=b(B.internalFormat,ce,$,B.normalized,B.colorSpace),k=i.get(v),be=i.get(B);if(be.__renderTarget=v,!k.__hasExternalTextures){let P=Math.max(1,v.width>>pe),q=Math.max(1,v.height>>pe);j===t.TEXTURE_3D||j===t.TEXTURE_2D_ARRAY?n.texImage3D(j,pe,J,P,q,v.depth,0,ce,$,null):n.texImage2D(j,pe,J,P,q,0,ce,$,null)}n.bindFramebuffer(t.FRAMEBUFFER,E),fe(v)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,se,j,be.__webglTexture,0,ut(v)):(j===t.TEXTURE_2D||j>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,se,j,be.__webglTexture,pe),n.bindFramebuffer(t.FRAMEBUFFER,null)}function Gt(E,v,B){if(t.bindRenderbuffer(t.RENDERBUFFER,E),v.depthBuffer){let se=v.depthTexture,j=se&&se.isDepthTexture?se.type:null,pe=m(v.stencilBuffer,j),ce=v.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;fe(v)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,ut(v),pe,v.width,v.height):B?t.renderbufferStorageMultisample(t.RENDERBUFFER,ut(v),pe,v.width,v.height):t.renderbufferStorage(t.RENDERBUFFER,pe,v.width,v.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,ce,t.RENDERBUFFER,E)}else{let se=v.textures;for(let j=0;j<se.length;j++){let pe=se[j],ce=r.convert(pe.format,pe.colorSpace),$=r.convert(pe.type),J=b(pe.internalFormat,ce,$,pe.normalized,pe.colorSpace);fe(v)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,ut(v),J,v.width,v.height):B?t.renderbufferStorageMultisample(t.RENDERBUFFER,ut(v),J,v.width,v.height):t.renderbufferStorage(t.RENDERBUFFER,J,v.width,v.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function Dt(E,v,B){let se=v.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,E),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=i.get(v.depthTexture);j.__renderTarget=v;let pe=se?v.depthTexture.image[0]:v.depthTexture.image;(!j.__webglTexture||pe.width!==v.width||pe.height!==v.height)&&(pe.width=v.width,pe.height=v.height,v.depthTexture.needsUpdate=!0),se?he(v.depthTexture,0):ae(v.depthTexture,0);let ce=j.__webglTexture,$=ut(v),J=se?t.TEXTURE_CUBE_MAP_POSITIVE_X+B:t.TEXTURE_2D,k=v.depthTexture.format===gi?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(v.depthTexture.format===li)fe(v)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,k,J,ce,0,$):t.framebufferTexture2D(t.FRAMEBUFFER,k,J,ce,0);else if(v.depthTexture.format===gi)fe(v)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,k,J,ce,0,$):t.framebufferTexture2D(t.FRAMEBUFFER,k,J,ce,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Zt(E){let v=i.get(E),B=E.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==E.depthTexture){let se=E.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),se){let j=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,se.removeEventListener("dispose",j)};se.addEventListener("dispose",j),v.__depthDisposeCallback=j}v.__boundDepthTexture=se}if(E.depthTexture&&!v.__autoAllocateDepthBuffer)if(B)for(let se=0;se<6;se++)Dt(v.__webglFramebuffer[se],E,se);else E.texture.mipmaps.length>0?Dt(v.__webglFramebuffer[0],E,0):Dt(v.__webglFramebuffer,E,0);else if(B){v.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(n.bindFramebuffer(t.FRAMEBUFFER,v.__webglFramebuffer[se]),v.__webglDepthbuffer[se]===void 0)v.__webglDepthbuffer[se]=t.createRenderbuffer(),Gt(v.__webglDepthbuffer[se],E,!1);else{let j=E.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,pe=v.__webglDepthbuffer[se];t.bindRenderbuffer(t.RENDERBUFFER,pe),t.framebufferRenderbuffer(t.FRAMEBUFFER,j,t.RENDERBUFFER,pe)}}else if(E.texture.mipmaps.length>0?n.bindFramebuffer(t.FRAMEBUFFER,v.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=t.createRenderbuffer(),Gt(v.__webglDepthbuffer,E,!1);else{let j=E.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,pe=v.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,pe),t.framebufferRenderbuffer(t.FRAMEBUFFER,j,t.RENDERBUFFER,pe)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function rn(E,v,B){let se=i.get(E);v!==void 0&&ft(se.__webglFramebuffer,E,E.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),B!==void 0&&Zt(E)}function jt(E){let v=E.texture,B=i.get(E),se=i.get(v);E.addEventListener("dispose",z),C(E);let j=E.textures,pe=E.isWebGLCubeRenderTarget===!0,ce=j.length>1;if(ce||(se.__webglTexture===void 0&&(se.__webglTexture=t.createTexture()),se.__version=v.version,a.memory.textures++),pe){B.__webglFramebuffer=[];for(let $=0;$<6;$++)if(v.mipmaps.length>0){B.__webglFramebuffer[$]=[];for(let J=0;J<v.mipmaps.length;J++)B.__webglFramebuffer[$][J]=t.createFramebuffer()}else B.__webglFramebuffer[$]=t.createFramebuffer()}else{if(v.mipmaps.length>0){B.__webglFramebuffer=[];for(let $=0;$<v.mipmaps.length;$++)B.__webglFramebuffer[$]=t.createFramebuffer()}else B.__webglFramebuffer=t.createFramebuffer();if(ce)for(let $=0,J=j.length;$<J;$++){let k=i.get(j[$]);k.__webglTexture===void 0&&(k.__webglTexture=t.createTexture(),a.memory.textures++)}if(E.samples>0&&fe(E)===!1){B.__webglMultisampledFramebuffer=t.createFramebuffer(),B.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let $=0;$<j.length;$++){let J=j[$];B.__webglColorRenderbuffer[$]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,B.__webglColorRenderbuffer[$]);let k=r.convert(J.format,J.colorSpace),be=r.convert(J.type),P=b(J.internalFormat,k,be,J.normalized,J.colorSpace,E.isXRRenderTarget===!0),q=ut(E);t.renderbufferStorageMultisample(t.RENDERBUFFER,q,P,E.width,E.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+$,t.RENDERBUFFER,B.__webglColorRenderbuffer[$])}t.bindRenderbuffer(t.RENDERBUFFER,null),E.depthBuffer&&(B.__webglDepthRenderbuffer=t.createRenderbuffer(),Gt(B.__webglDepthRenderbuffer,E,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(pe){n.bindTexture(t.TEXTURE_CUBE_MAP,se.__webglTexture),nt(t.TEXTURE_CUBE_MAP,v);for(let $=0;$<6;$++)if(v.mipmaps.length>0)for(let J=0;J<v.mipmaps.length;J++)ft(B.__webglFramebuffer[$][J],E,v,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+$,J);else ft(B.__webglFramebuffer[$],E,v,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);R(v)?T(t.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),n.unbindTexture()}else if(ce){for(let $=0,J=j.length;$<J;$++){let k=j[$],be=i.get(k),P=t.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(P=E.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(P,be.__webglTexture),nt(P,k),ft(B.__webglFramebuffer,E,k,t.COLOR_ATTACHMENT0+$,P,0),R(k)&&T(P)}n.unbindTexture()}else{let $=t.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&($=E.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture($,se.__webglTexture),nt($,v),v.mipmaps.length>0)for(let J=0;J<v.mipmaps.length;J++)ft(B.__webglFramebuffer[J],E,v,t.COLOR_ATTACHMENT0,$,J);else ft(B.__webglFramebuffer,E,v,t.COLOR_ATTACHMENT0,$,0);R(v)?T($):v.mipmaps.length>0&&t.texParameteri($,t.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),n.unbindTexture()}E.depthBuffer&&Zt(E)}function N(E){let v=E.textures;for(let B=0,se=v.length;B<se;B++){let j=v[B];if(R(j)&&j.mipmapsAutoUpdate===!0){let pe=w(E),ce=i.get(j).__webglTexture;n.bindTexture(pe,ce),T(pe),n.unbindTexture()}}}let Ct=[];function pt(E){if(E.samples>0){if(fe(E)===!1){let v=E.textures,B=E.width,se=E.height,j=t.COLOR_BUFFER_BIT,pe=E.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ce=i.get(E),$=v.length>1;if($)for(let k=0;k<v.length;k++)n.bindFramebuffer(t.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+k,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,ce.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+k,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,ce.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ce.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ce.__webglFramebuffer);for(let k=0;k<v.length;k++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(j|=t.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(j|=t.STENCIL_BUFFER_BIT)),$){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,ce.__webglColorRenderbuffer[k]);let be=i.get(v[k]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,be,0)}t.blitFramebuffer(0,0,B,se,0,0,B,se,j,t.NEAREST),l===!0&&(Ct.length=0,Ct.push(t.COLOR_ATTACHMENT0+k),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&Ct.push(pe),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,Ct))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),$)for(let k=0;k<v.length;k++){n.bindFramebuffer(t.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+k,t.RENDERBUFFER,ce.__webglColorRenderbuffer[k]);let be=i.get(v[k]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,ce.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+k,t.TEXTURE_2D,be,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ce.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let v=E.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[v])}}}function ut(E){return Math.min(s.maxSamples,E.samples)}function fe(E){let v=i.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function mt(E){let v=a.render.frame;h.get(E)!==v&&(h.set(E,v),E.update())}function Ie(E,v){let B=E.colorSpace,se=E.format,j=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||B!==er&&B!==Ii&&(Qe.getTransfer(B)===ht?(se!==Qn||j!==Pn)&&Ve("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ke("WebGLTextures: Unsupported texture color space:",B)),v}function De(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=Ge,this.resetTextureUnits=te,this.getTextureUnits=me,this.setTextureUnits=_e,this.setTexture2D=ae,this.setTexture2DArray=Ae,this.setTexture3D=le,this.setTextureCube=he,this.rebindTextures=rn,this.setupRenderTarget=jt,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=pt,this.setupDepthRenderbuffer=Zt,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=fe,this.dispose=V}function ig(t,e){function n(i,s=Ii){let r,a=Qe.getTransfer(s);if(i===Pn)return t.UNSIGNED_BYTE;if(i===za)return t.UNSIGNED_SHORT_4_4_4_4;if(i===ka)return t.UNSIGNED_SHORT_5_5_5_1;if(i===Ll)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===Dl)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===Il)return t.BYTE;if(i===Pl)return t.SHORT;if(i===ks)return t.UNSIGNED_SHORT;if(i===Ba)return t.INT;if(i===jn)return t.UNSIGNED_INT;if(i===Gn)return t.FLOAT;if(i===Kn)return t.HALF_FLOAT;if(i===Nl)return t.ALPHA;if(i===Ul)return t.RGB;if(i===Qn)return t.RGBA;if(i===li)return t.DEPTH_COMPONENT;if(i===gi)return t.DEPTH_STENCIL;if(i===Fl)return t.RED;if(i===Va)return t.RED_INTEGER;if(i===Xi)return t.RG;if(i===Ga)return t.RG_INTEGER;if(i===Ha)return t.RGBA_INTEGER;if(i===vr||i===yr||i===Mr||i===Sr)if(a===ht)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===vr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===vr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===yr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Mr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Sr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Wa||i===Xa||i===qa||i===Ya)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Wa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Xa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===qa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ya)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Za||i===$a||i===Ja||i===ja||i===Ka||i===br||i===Qa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Za||i===$a)return a===ht?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ja)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===ja)return r.COMPRESSED_R11_EAC;if(i===Ka)return r.COMPRESSED_SIGNED_R11_EAC;if(i===br)return r.COMPRESSED_RG11_EAC;if(i===Qa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===eo||i===to||i===no||i===io||i===so||i===ro||i===ao||i===oo||i===lo||i===co||i===ho||i===uo||i===fo||i===po)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===eo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===to)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===no)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===io)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===so)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ro)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ao)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===oo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===lo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===co)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ho)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===uo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===fo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===po)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===mo||i===go||i===_o)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===mo)return a===ht?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===go)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===_o)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===xo||i===vo||i===Ar||i===yo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===xo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===vo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ar)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===yo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===as?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}var sg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,rg=`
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

}`,nc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){let i=new dr(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let n=e.cameras[0].viewport,i=new fi({vertexShader:sg,fragmentShader:rg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Vn(new fr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ic=class extends ci{constructor(e,n){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,_=null,x=null,S=typeof XRWebGLBinding<"u",p=new nc,g={},A=n.getContextAttributes(),R=null,T=null,w=[],b=[],m=new tt,M=null,C=null,I=new mn;I.viewport=new At;let U=new mn;U.viewport=new At;let z=[I,U],D=new Fa,H=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ae=w[K];return ae===void 0&&(ae=new Ds,w[K]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(K){let ae=w[K];return ae===void 0&&(ae=new Ds,w[K]=ae),ae.getGripSpace()},this.getHand=function(K){let ae=w[K];return ae===void 0&&(ae=new Ds,w[K]=ae),ae.getHandSpace()};function ee(K){let ae=b.indexOf(K.inputSource);if(ae===-1)return;let Ae=w[ae];Ae!==void 0&&(Ae.update(K.inputSource,K.frame,c||a),Ae.dispatchEvent({type:K.type,data:K.inputSource}))}function W(){s.removeEventListener("select",ee),s.removeEventListener("selectstart",ee),s.removeEventListener("selectend",ee),s.removeEventListener("squeeze",ee),s.removeEventListener("squeezestart",ee),s.removeEventListener("squeezeend",ee),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",ne);for(let K=0;K<w.length;K++){let ae=b[K];ae!==null&&(b[K]=null,w[K].disconnect(ae))}H=null,V=null,p.reset();for(let K in g)delete g[K];if(e.setRenderTarget(R),_=null,u=null,f=null,s=null,T=null,Ge.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(m.width,m.height,!1),C!==null){let K=C.camera;K.fov=C.fov,K.zoom=C.zoom,K.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&Ve("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,i.isPresenting===!0&&Ve("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return u!==null?u:_},this.getBinding=function(){return f===null&&S&&(f=new XRWebGLBinding(s,n)),f},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(R=e.getRenderTarget(),s.addEventListener("select",ee),s.addEventListener("selectstart",ee),s.addEventListener("selectend",ee),s.addEventListener("squeeze",ee),s.addEventListener("squeezestart",ee),s.addEventListener("squeezeend",ee),s.addEventListener("end",W),s.addEventListener("inputsourceschange",ne),A.xrCompatible!==!0&&await n.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(m),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ae=null,le=null,he=null;A.depth&&(he=A.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,Ae=A.stencil?gi:li,le=A.stencil?as:jn);let Ne={colorFormat:n.RGBA8,depthFormat:he,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Ne),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),T=new Cn(u.textureWidth,u.textureHeight,{format:Qn,type:Pn,depthTexture:new Ri(u.textureWidth,u.textureHeight,le,void 0,void 0,void 0,void 0,void 0,void 0,Ae),stencilBuffer:A.stencil,colorSpace:e.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Ae={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:r};_=new XRWebGLLayer(s,n,Ae),s.updateRenderState({baseLayer:_}),e.setPixelRatio(1),e.setSize(_.framebufferWidth,_.framebufferHeight,!1),T=new Cn(_.framebufferWidth,_.framebufferHeight,{format:Qn,type:Pn,colorSpace:e.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ge.setContext(s),Ge.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function ne(K){for(let ae=0;ae<K.removed.length;ae++){let Ae=K.removed[ae],le=b.indexOf(Ae);le>=0&&(b[le]=null,w[le].disconnect(Ae))}for(let ae=0;ae<K.added.length;ae++){let Ae=K.added[ae],le=b.indexOf(Ae);if(le===-1){for(let Ne=0;Ne<w.length;Ne++)if(Ne>=b.length){b.push(Ae),le=Ne;break}else if(b[Ne]===null){b[Ne]=Ae,le=Ne;break}if(le===-1)break}let he=w[le];he&&he.connect(Ae)}}function Y(K,ae){ae===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ae.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let ae=K.near,Ae=K.far;p.texture!==null&&(p.depthNear>0&&(ae=p.depthNear),p.depthFar>0&&(Ae=p.depthFar)),D.near=U.near=I.near=ae,D.far=U.far=I.far=Ae,(H!==D.near||V!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),H=D.near,V=D.far),D.layers.mask=K.layers.mask|6,I.layers.mask=D.layers.mask&-5,U.layers.mask=D.layers.mask&-3;let le=K.parent,he=D.cameras;Y(D,le);for(let Ne=0;Ne<he.length;Ne++)Y(he[Ne],le);D.projectionMatrix.copy(I.projectionMatrix),D.projectionMatrixInverse.copy(I.projectionMatrixInverse),C===null&&K.isPerspectiveCamera&&(C={camera:K,fov:K.fov,zoom:K.zoom}),te(K,D,le)};function te(K,ae,Ae){Ae===null?K.matrix.copy(ae.matrixWorld):(K.matrix.copy(Ae.matrixWorld),K.matrix.invert(),K.matrix.multiply(ae.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ae.projectionMatrix),K.projectionMatrixInverse.copy(ae.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=ma*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&_===null))return l},this.setFoveation=function(K){l=K,u!==null&&(u.fixedFoveation=K),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=K)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(D)},this.getCameraTexture=function(K){return g[K]};let me=null;function _e(K,ae){if(h=ae.getViewerPose(c||a),x=ae,h!==null){let Ae=h.views;_!==null&&(e.setRenderTargetFramebuffer(T,_.framebuffer),e.setRenderTarget(T));let le=!1;Ae.length!==D.cameras.length&&(D.cameras.length=0,le=!0);for(let Ue=0;Ue<Ae.length;Ue++){let nt=Ae[Ue],rt=null;if(_!==null)rt=_.getViewport(nt);else{let Lt=f.getViewSubImage(u,nt);rt=Lt.viewport,Ue===0&&(e.setRenderTargetTextures(T,Lt.colorTexture,Lt.depthStencilTexture),e.setRenderTarget(T))}let Ce=z[Ue];Ce===void 0&&(Ce=new mn,Ce.layers.enable(Ue),Ce.viewport=new At,z[Ue]=Ce),Ce.matrix.fromArray(nt.transform.matrix),Ce.matrix.decompose(Ce.position,Ce.quaternion,Ce.scale),Ce.projectionMatrix.fromArray(nt.projectionMatrix),Ce.projectionMatrixInverse.copy(Ce.projectionMatrix).invert(),Ce.viewport.set(rt.x,rt.y,rt.width,rt.height),Ue===0&&(D.matrix.copy(Ce.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),le===!0&&D.cameras.push(Ce)}let he=s.enabledFeatures;if(he&&he.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){f=i.getBinding();let Ue=f.getDepthInformation(Ae[0]);Ue&&Ue.isValid&&Ue.texture&&p.init(Ue,s.renderState)}if(he&&he.includes("camera-access")&&S){e.state.unbindTexture(),f=i.getBinding();for(let Ue=0;Ue<Ae.length;Ue++){let nt=Ae[Ue].camera;if(nt){let rt=g[nt];rt||(rt=new dr,g[nt]=rt);let Ce=f.getCameraImage(nt);rt.sourceTexture=Ce}}}}for(let Ae=0;Ae<w.length;Ae++){let le=b[Ae],he=w[Ae];le!==null&&he!==void 0&&he.update(le,ae,c||a)}me&&me(K,ae),ae.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ae}),x=null}let Ge=new eu;Ge.setAnimationLoop(_e),this.setAnimationLoop=function(K){me=K},this.dispose=function(){}}},ag=new Pt,hu=new We;hu.set(-1,0,0,0,1,0,0,0,1);function og(t,e){function n(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function i(p,g){g.color.getRGB(p.fogColor.value,Hl(t)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,A,R,T){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),f(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),u(p,g),g.isMeshPhysicalMaterial&&_(p,g,T)):g.isMeshMatcapMaterial?(r(p,g),x(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),S(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,A,R):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,n(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,n(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,n(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===_n&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,n(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===_n&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,n(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,n(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,n(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let A=e.get(g),R=A.envMap,T=A.envMapRotation;R&&(p.envMap.value=R,p.envMapRotation.value.setFromMatrix4(ag.makeRotationFromEuler(T)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(hu),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,n(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,n(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,n(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,A,R){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*A,p.scale.value=R*.5,g.map&&(p.map.value=g.map,n(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,n(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,n(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,n(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function f(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function u(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,n(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,n(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function _(p,g,A){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,n(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,n(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,n(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,n(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,n(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,n(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===_n&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,n(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,n(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=A.texture,p.transmissionSamplerSize.value.set(A.width,A.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,n(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,n(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,n(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,n(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,n(g.specularIntensityMap,p.specularIntensityMapTransform))}function x(p,g){g.matcap&&(p.matcap.value=g.matcap)}function S(p,g){let A=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(A.matrixWorld),p.nearDistance.value=A.shadow.camera.near,p.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function lg(t,e,n,i){let s={},r={};function a(A,R){let T=R.program;i.uniformBlockBinding(A,T,s[A.id])}function o(A,R){let T=s[A.id];T===void 0&&(x(A),T=l(A),s[A.id]=T,A.addEventListener("dispose",p));let w=R.program;i.updateUBOMapping(A,w);let b=e.render.frame;r[A.id]!==b&&(c(A),r[A.id]=b)}function l(A){let R=t.createBuffer(),T=A.__size,w=A.usage;return t.bindBuffer(t.UNIFORM_BUFFER,R),t.bufferData(t.UNIFORM_BUFFER,T,w),t.bindBuffer(t.UNIFORM_BUFFER,null),R}function c(A){let R=s[A.id],T=A.uniforms,w=A.__cache;t.bindBuffer(t.UNIFORM_BUFFER,R);for(let b=0,m=T.length;b<m;b++){let M=T[b];if(Array.isArray(M))for(let C=0,I=M.length;C<I;C++)h(M[C],b,C,w);else h(M,b,0,w)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function h(A,R,T,w){if(u(A,R,T,w)===!0){let b=A.__offset,m=A.value;if(Array.isArray(m)){let M=0;for(let C=0;C<m.length;C++){let I=m[C],U=S(I,!0);f(I,A.__data,M),M+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else f(m,A.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,b,A.__data)}}function f(A,R,T){typeof A=="number"||typeof A=="boolean"?R[T]=A:A.isMatrix3?(R[T]=A.elements[0],R[T+1]=A.elements[1],R[T+2]=A.elements[2],R[T+3]=0,R[T+4]=A.elements[3],R[T+5]=A.elements[4],R[T+6]=A.elements[5],R[T+7]=0,R[T+8]=A.elements[6],R[T+9]=A.elements[7],R[T+10]=A.elements[8],R[T+11]=0):ArrayBuffer.isView(A)?R.set(A.subarray(0,R.length-T),T):A.toArray(R,T)}function u(A,R,T,w){let b=A.value,m=R+"_"+T;if(Array.isArray(b)){w[m]===void 0&&(w[m]=[]);let M=w[m],C=!1;for(let I=0;I<b.length;I++)_(b[I],M,I)===!0&&(C=!0);return C}return _(b,w,m)}function _(A,R,T){if(R[T]===void 0)return typeof A=="number"||typeof A=="boolean"?R[T]=A:ArrayBuffer.isView(A)?R[T]=A.slice():R[T]=A.clone(),!0;{let w=R[T];if(typeof A=="number"||typeof A=="boolean"){if(w!==A)return R[T]=A,!0}else{if(ArrayBuffer.isView(A))return!0;if(w.equals(A)===!1)return w.copy(A),!0}}return!1}function x(A){let R=A.uniforms,T=0,w=16;for(let m=0,M=R.length;m<M;m++){let C=Array.isArray(R[m])?R[m]:[R[m]];for(let I=0,U=C.length;I<U;I++){let z=C[I],D=Array.isArray(z.value)?z.value:[z.value],H=Array.isArray(R[m])||Array.isArray(z.value),V=T;for(let W=0,ne=D.length;W<ne;W++){let Y=D[W],te=S(Y,H),me=T%w,_e=me%te.boundary,Ge=me+_e;T+=_e,Ge!==0&&w-Ge<te.storage&&(T+=w-Ge),W===0&&(V=T),T+=te.storage}let ee=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new ee((T-V)/Float32Array.BYTES_PER_ELEMENT),z.__offset=V}}let b=T%w;return b>0&&(T+=w-b),A.__size=T,A.__cache={},this}function S(A,R){let T={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(T.boundary=4,T.storage=4):A.isVector2?(T.boundary=8,T.storage=8):A.isVector3||A.isColor?(T.boundary=16,T.storage=12):A.isVector4?(T.boundary=16,T.storage=16):A.isMatrix3?(T.boundary=16,T.storage=48):A.isMatrix4?(T.boundary=16,T.storage=64):A.isTexture?Ve("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(A)?(T.boundary=16,T.storage=A.byteLength):Ve("WebGLRenderer: Unsupported uniform value type.",A),R===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function p(A){let R=A.target;R.removeEventListener("dispose",p),t.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function g(){for(let A in s)t.deleteBuffer(s[A]);s={},r={}}return{bind:a,update:o,dispose:g}}var cg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),_i=null;function hg(){return _i===null&&(_i=new Ma(cg,16,16,Xi,Kn),_i.name="DFG_LUT",_i.minFilter=gn,_i.magFilter=gn,_i.wrapS=ai,_i.wrapT=ai,_i.generateMipmaps=!1,_i.needsUpdate=!0),_i}var wo=class{constructor(e={}){let{canvas:n=Th(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:_=Pn}=e;this.isWebGLRenderer=!0;let x;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=i.getContextAttributes().alpha}else x=a;let S=_,p=new Set([Ha,Ga,Va]),g=new Set([Pn,jn,ks,as,za,ka]),A=new Uint32Array(4),R=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,b=null,m=[],M=[],C=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,U=!1,z=null,D=null,H=null,V=null;this._outputColorSpace=wn;let ee=0,W=0,ne=null,Y=-1,te=null,me=new At,_e=new At,Ge=null,K=new ot(0),ae=0,Ae=n.width,le=n.height,he=1,Ne=null,st=null,Ue=new At(0,0,Ae,le),nt=new At(0,0,Ae,le),rt=!1,Ce=new ns,Lt=new Sa,Mt=!1,Vt=!1,ft=new Pt,Gt=new X,Dt=new At,Zt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},rn=!1;function jt(){return ne===null?he:1}let N=i;function Ct(y,L){return n.getContext(y,L)}let pt,ut,fe,mt,Ie,De,E,v,B,se,j,pe,ce,$,J,k,be,P,q,ie,oe,xe,ve;try{let y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"188"}`),n.addEventListener("webglcontextlost",Xe,!1),n.addEventListener("webglcontextrestored",Ee,!1),n.addEventListener("webglcontextcreationerror",ye,!1),N===null){let L="webgl2";if(N=Ct(L,y),N===null)throw Ct(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Fe()}catch(y){throw n.removeEventListener("webglcontextlost",Xe,!1),n.removeEventListener("webglcontextrestored",Ee,!1),n.removeEventListener("webglcontextcreationerror",ye,!1),ke("WebGLRenderer: "+y.message),y}function Fe(){pt=new Mm(N),pt.init(),oe=new ig(N,pt),ut=new hm(N,pt,e,oe),fe=new tg(N,pt),ut.reversedDepthBuffer&&u&&fe.buffers.depth.setReversed(!0),D=N.createFramebuffer(),H=N.createFramebuffer(),V=N.createFramebuffer(),mt=new Am(N),Ie=new V0,De=new ng(N,pt,fe,Ie,ut,oe,mt),E=new ym(I),v=new Sd(N),xe=new lm(N,v),B=new Sm(N,v,mt,xe),se=new Em(N,B,v,xe,mt),P=new Tm(N,ut,De),J=new um(Ie),j=new k0(I,E,pt,ut,xe,J),pe=new og(I,Ie),ce=new H0,$=new $0(pt),be=new om(I,E,fe,se,x,l),k=new eg(I,se,ut),ve=new lg(N,mt,ut,fe),q=new cm(N,pt,mt),ie=new bm(N,pt,mt),mt.programs=j.programs,I.capabilities=ut,I.extensions=pt,I.properties=Ie,I.renderLists=ce,I.shadowMap=k,I.state=fe,I.info=mt}S!==Pn&&(C=new Rm(S,n.width,n.height,o,s,r));let re=new ic(I,N);this.xr=re,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let y=pt.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=pt.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(y){y===void 0||y===he||(he=y,this.setSize(Ae,le,!1))},this.getSize=function(y){return y.set(Ae,le)},this.setSize=function(y,L,G=!0){if(re.isPresenting){Ve("WebGLRenderer: Can't change size while VR device is presenting.");return}Ae=y,le=L,n.width=Math.floor(y*he),n.height=Math.floor(L*he),G===!0&&(n.style.width=y+"px",n.style.height=L+"px"),C!==null&&C.setSize(n.width,n.height),this.setViewport(0,0,y,L)},this.getDrawingBufferSize=function(y){return y.set(Ae*he,le*he).floor()},this.setDrawingBufferSize=function(y,L,G){Ae=y,le=L,he=G,n.width=Math.floor(y*G),n.height=Math.floor(L*G),C!==null&&C.setSize(n.width,n.height),this.setViewport(0,0,y,L)},this.setEffects=function(y){if(S===Pn){ke("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let L=0;L<y.length;L++)if(y[L].isOutputPass===!0){Ve("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(me)},this.getViewport=function(y){return y.copy(Ue)},this.setViewport=function(y,L,G,F){y.isVector4?Ue.set(y.x,y.y,y.z,y.w):Ue.set(y,L,G,F),fe.viewport(me.copy(Ue).multiplyScalar(jt()).round())},this.getScissor=function(y){return y.copy(nt)},this.setScissor=function(y,L,G,F){y.isVector4?nt.set(y.x,y.y,y.z,y.w):nt.set(y,L,G,F),fe.scissor(_e.copy(nt).multiplyScalar(jt()).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(y){fe.setScissorTest(rt=y)},this.setOpaqueSort=function(y){Ne=y},this.setTransparentSort=function(y){st=y},this.getClearColor=function(y){return y.copy(be.getClearColor())},this.setClearColor=function(){be.setClearColor(...arguments)},this.getClearAlpha=function(){return be.getClearAlpha()},this.setClearAlpha=function(){be.setClearAlpha(...arguments)},this.clear=function(y=!0,L=!0,G=!0){let F=0;if(y){let O=!1;if(ne!==null){let ue=ne.texture.format;O=p.has(ue)}if(O){let ue=ne.texture.type,Te=g.has(ue),ge=be.getClearColor(),Me=be.getClearAlpha(),Pe=ge.r,Oe=ge.g,Ye=ge.b;Te?(A[0]=Pe,A[1]=Oe,A[2]=Ye,A[3]=Me,N.clearBufferuiv(N.COLOR,0,A)):(R[0]=Pe,R[1]=Oe,R[2]=Ye,R[3]=Me,N.clearBufferiv(N.COLOR,0,R))}else F|=N.COLOR_BUFFER_BIT}L&&(F|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),G&&(F|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F!==0&&N.clear(F)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),z=y},this.dispose=function(){n.removeEventListener("webglcontextlost",Xe,!1),n.removeEventListener("webglcontextrestored",Ee,!1),n.removeEventListener("webglcontextcreationerror",ye,!1),C!==null&&C.dispose(),be.dispose(),ce.dispose(),$.dispose(),De.dispose(),Ie.dispose(),E.dispose(),se.dispose(),B.dispose(),xe.dispose(),ve.dispose(),j.dispose(),re.dispose(),re.removeEventListener("sessionstart",fs),re.removeEventListener("sessionend",Mn),ni.stop()};function Xe(y){y.preventDefault(),Vl("WebGLRenderer: Context Lost."),U=!0}function Ee(){Vl("WebGLRenderer: Context Restored."),U=!1;let y=mt.autoReset,L=k.enabled,G=k.autoUpdate,F=k.needsUpdate,O=k.type;Fe(),mt.autoReset=y,k.enabled=L,k.autoUpdate=G,k.needsUpdate=F,k.type=O}function ye(y){ke("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function He(y){let L=y.target;L.removeEventListener("dispose",He),Et(L)}function Et(y){fn(y),Ie.remove(y)}function fn(y){let L=Ie.get(y).programs;L!==void 0&&(L.forEach(function(G){j.releaseProgram(G)}),(y.isShaderMaterial||y.isNodeMaterial)&&j.releaseShaderCache(y))}this.renderBufferDirect=function(y,L,G,F,O,ue){L===null&&(L=Zt);let Te=O.isMesh&&O.matrixWorld.determinantAffine()<0,ge=Ut(y,L,G,F,O);fe.setMaterial(F,Te);let Me=G.index,Pe=1;if(F.wireframe===!0){if(Me=B.getWireframeAttribute(G),Me===void 0)return;Pe=2}let Oe=G.drawRange,Ye=G.attributes.position,Re=Oe.start*Pe,Je=(Oe.start+Oe.count)*Pe;ue!==null&&(Re=Math.max(Re,ue.start*Pe),Je=Math.min(Je,(ue.start+ue.count)*Pe)),Me!==null?(Re=Math.max(Re,0),Je=Math.min(Je,Me.count)):Ye!=null&&(Re=Math.max(Re,0),Je=Math.min(Je,Ye.count));let It=Je-Re;if(It<0||It===1/0)return;xe.setup(O,F,ge,G,Me);let xt,gt=q;if(Me!==null&&(xt=v.get(Me),gt=ie,gt.setIndex(xt)),O.isMesh)F.wireframe===!0?(fe.setLineWidth(F.wireframeLinewidth*jt()),gt.setMode(N.LINES)):gt.setMode(N.TRIANGLES);else if(O.isLine){let an=F.linewidth;an===void 0&&(an=1),fe.setLineWidth(an*jt()),O.isLineSegments?gt.setMode(N.LINES):O.isLineLoop?gt.setMode(N.LINE_LOOP):gt.setMode(N.LINE_STRIP)}else O.isPoints?gt.setMode(N.POINTS):O.isSprite&&gt.setMode(N.TRIANGLES);if(O.isBatchedMesh)if(pt.get("WEBGL_multi_draw"))gt.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let an=O._multiDrawStarts,we=O._multiDrawCounts,pn=O._multiDrawCount,ct=Me?v.get(Me).bytesPerElement:1,Zi=Ie.get(F).currentProgram.getUniforms();for(let on=0;on<pn;on++)Zi.setValue(N,"_gl_DrawID",on),gt.render(an[on]/ct,we[on])}else if(O.isInstancedMesh)gt.renderInstances(Re,It,O.count);else if(G.isInstancedBufferGeometry){let an=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,we=Math.min(G.instanceCount,an);gt.renderInstances(Re,It,we)}else gt.render(Re,It)};function Xs(y,L,G,F){z!==null&&y.isNodeMaterial&&z.setObject(F,y),Mt===!0&&J.setState(y,G,!1),y.transparent===!0&&y.side===pi&&y.forceSinglePass===!1?(y.side=_n,y.needsUpdate=!0,Ke(y,L,F),y.side=Hi,y.needsUpdate=!0,Ke(y,L,F),y.side=pi):Ke(y,L,F)}this.compile=function(y,L,G=null){G===null&&(G=y),z!==null&&z.renderStart(y,L,G),b=$.get(G),b.init(L),M.push(b),G.traverseVisible(function(O){O.isLight&&O.layers.test(L.layers)&&(b.pushLight(O),O.castShadow&&b.pushShadow(O))}),y!==G&&y.traverseVisible(function(O){O.isLight&&O.layers.test(L.layers)&&(b.pushLight(O),O.castShadow&&b.pushShadow(O))}),b.setupLights(),z!==null&&z.updateLights(b.state.lightsArray),Vt=this.localClippingEnabled,Mt=J.init(this.clippingPlanes,Vt),Mt===!0&&J.setGlobalState(this.clippingPlanes,L),z!==null&&k.render(b.state.shadowsArray,G,L);let F=new Set;return y.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let ue=O.material;if(ue)if(Array.isArray(ue))for(let Te=0;Te<ue.length;Te++){let ge=ue[Te];Xs(ge,G,L,O),F.add(ge)}else Xs(ue,G,L,O),F.add(ue)}),b=M.pop(),z!==null&&z.renderEnd(),F},this.compileAsync=function(y,L,G=null){let F=this.compile(y,L,G);return new Promise(O=>{function ue(){if(F.forEach(function(Te){let Me=Ie.get(Te).currentProgram;(Me===void 0||Me.isReady())&&F.delete(Te)}),F.size===0){O(y);return}setTimeout(ue,10)}pt.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let Wn=null;function qs(y){Wn&&Wn(y)}function fs(){ni.stop()}function Mn(){ni.start()}let ni=new eu;ni.setAnimationLoop(qs),typeof self<"u"&&ni.setContext(self),this.setAnimationLoop=function(y){Wn=y,re.setAnimationLoop(y),y===null?ni.stop():ni.start()},re.addEventListener("sessionstart",fs),re.addEventListener("sessionend",Mn),this.render=function(y,L){if(L!==void 0&&L.isCamera!==!0){ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;z!==null&&z.renderStart(y,L);let G=re.enabled===!0&&re.isPresenting===!0,F=C!==null&&(ne===null||G)&&C.begin(I,ne);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(re.cameraAutoUpdate===!0&&re.updateCamera(L),L=re.getCamera()),y.isScene===!0&&y.onBeforeRender(I,y,L,ne),b=$.get(y,M.length),b.init(L),b.state.textureUnits=De.getTextureUnits(),M.push(b),ft.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?Lt.setFromArrayCamera(L):Ce.setFromProjectionMatrix(ft,zn,L.reversedDepth),Vt=this.localClippingEnabled,Mt=J.init(this.clippingPlanes,Vt),w=ce.get(y,m.length),w.init(),m.push(w),this.info.render.frame++,re.enabled===!0&&re.isPresenting===!0){let Te=I.xr.getDepthSensingMesh();Te!==null&&ps(Te,L,-1/0,I.sortObjects)}ps(y,L,0,I.sortObjects),w.finish(),z!==null&&z.updateLights(b.state.lightsArray),I.sortObjects===!0&&w.sort(Ne,st),rn=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,rn&&be.addToRenderList(w,y),this.info.autoReset===!0&&this.info.reset(),Mt===!0&&J.beginShadows();let O=b.state.shadowsArray;if(k.render(O,y,L),Mt===!0&&J.endShadows(),(F&&C.hasRenderPass())===!1){let Te=w.opaque,ge=w.transmissive;if(b.setupLights(),L.isArrayCamera){let Me=L.cameras;if(ge.length>0)for(let Pe=0,Oe=Me.length;Pe<Oe;Pe++){let Ye=Me[Pe];Ys(Te,ge,y,Ye)}rn&&be.render(y);for(let Pe=0,Oe=Me.length;Pe<Oe;Pe++){let Ye=Me[Pe];ms(w,y,Ye,Ye.viewport)}}else ge.length>0&&Ys(Te,ge,y,L),rn&&be.render(y),ms(w,y,L)}ne!==null&&W===0&&(De.updateMultisampleRenderTarget(ne),De.updateRenderTargetMipmap(ne)),F&&C.end(I),y.isScene===!0&&y.onAfterRender(I,y,L),xe.resetDefaultState(),Y=-1,te=null,M.pop(),M.length>0?(b=M[M.length-1],De.setTextureUnits(b.state.textureUnits),Mt===!0&&J.setGlobalState(I.clippingPlanes,b.state.camera)):b=null,m.pop(),m.length>0?w=m[m.length-1]:w=null,z!==null&&z.renderEnd()};function ps(y,L,G,F){if(y.visible===!1)return;if(y.layers.test(L.layers)){if(y.isGroup)G=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(L);else if(y.isLight)b.pushLight(y),y.castShadow&&b.pushShadow(y);else if(y.isSprite){let Te=L.isArrayCamera?Lt:Ce;if(!y.frustumCulled||y.intersectsFrustum(Te)){F&&Dt.setFromMatrixPosition(y.matrixWorld).applyMatrix4(ft);let ge=se.update(y),Me=y.material;Me.visible&&w.push(y,ge,Me,G,Dt.z,null,L)}}else if(y.isMesh||y.isLine||y.isPoints){let Te=L.isArrayCamera?Lt:Ce;if(!y.frustumCulled||y.intersectsFrustum(Te)){let ge=se.update(y),Me=y.material;if(F&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Dt.copy(y.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),Dt.copy(ge.boundingSphere.center)),Dt.applyMatrix4(y.matrixWorld).applyMatrix4(ft)),Array.isArray(Me)){let Pe=ge.groups;for(let Oe=0,Ye=Pe.length;Oe<Ye;Oe++){let Re=Pe[Oe],Je=Me[Re.materialIndex];Je&&Je.visible&&w.push(y,ge,Je,G,Dt.z,Re,L)}}else Me.visible&&w.push(y,ge,Me,G,Dt.z,null,L)}}}let ue=y.children;for(let Te=0,ge=ue.length;Te<ge;Te++)ps(ue[Te],L,G,F)}function ms(y,L,G,F){let{opaque:O,transmissive:ue,transparent:Te}=y;b.setupLightsView(G),Mt===!0&&J.setGlobalState(I.clippingPlanes,G),F&&fe.viewport(me.copy(F)),O.length>0&&Z(O,L,G),ue.length>0&&Z(ue,L,G),Te.length>0&&Z(Te,L,G),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function Ys(y,L,G,F){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[F.id]===void 0){let Re=pt.has("EXT_color_buffer_half_float")||pt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[F.id]=new Cn(1,1,{generateMipmaps:!0,type:Re?Kn:Pn,minFilter:rs,samples:Math.max(4,ut.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Qe.workingColorSpace})}let ue=b.state.transmissionRenderTarget[F.id],Te=F.viewport||me;ue.setSize(Te.z*I.transmissionResolutionScale,Te.w*I.transmissionResolutionScale);let ge=I.getRenderTarget(),Me=I.getActiveCubeFace(),Pe=I.getActiveMipmapLevel();I.setRenderTarget(ue),I.getClearColor(K),ae=I.getClearAlpha(),ae<1&&I.setClearColor(16777215,.5),I.clear(),rn&&be.render(G);let Oe=I.toneMapping;I.toneMapping=mi;let Ye=F.viewport;if(F.viewport!==void 0&&(F.viewport=void 0),b.setupLightsView(F),Mt===!0&&J.setGlobalState(I.clippingPlanes,F),Z(y,G,F),De.updateMultisampleRenderTarget(ue),De.updateRenderTargetMipmap(ue),pt.has("WEBGL_multisampled_render_to_texture")===!1){let Re=!1;for(let Je=0,It=L.length;Je<It;Je++){let xt=L[Je],{object:gt,geometry:an,material:we,group:pn}=xt;if(we.side===pi&&gt.layers.test(F.layers)){let ct=we.side;we.side=_n,we.needsUpdate=!0,Q(gt,G,F,an,we,pn),we.side=ct,we.needsUpdate=!0,Re=!0}}Re===!0&&(De.updateMultisampleRenderTarget(ue),De.updateRenderTargetMipmap(ue))}I.setRenderTarget(ge,Me,Pe),I.setClearColor(K,ae),Ye!==void 0&&(F.viewport=Ye),I.toneMapping=Oe}function Z(y,L,G){let F=L.isScene===!0?L.overrideMaterial:null;for(let O=0,ue=y.length;O<ue;O++){let Te=y[O],{object:ge,geometry:Me,group:Pe}=Te,Oe=Te.material;Oe.allowOverride===!0&&F!==null&&(Oe=F),ge.layers.test(G.layers)&&Q(ge,L,G,Me,Oe,Pe)}}function Q(y,L,G,F,O,ue){z!==null&&O.isNodeMaterial&&z.setObject(y,O),y.onBeforeRender(I,L,G,F,O,ue),y.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),O.onBeforeRender(I,L,G,F,y,ue),O.transparent===!0&&O.side===pi&&O.forceSinglePass===!1?(O.side=_n,O.needsUpdate=!0,I.renderBufferDirect(G,L,F,O,y,ue),O.side=Hi,O.needsUpdate=!0,I.renderBufferDirect(G,L,F,O,y,ue),O.side=pi):I.renderBufferDirect(G,L,F,O,y,ue),y.onAfterRender(I,L,G,F,O,ue)}function ze(y){let L=0;for(let G of y)G.texture!==null&&L++;return L}function Ke(y,L,G){L.isScene!==!0&&(L=Zt);let F=Ie.get(y),O=b.state.lights,ue=b.state.shadowsArray,Te=O.state.version,ge=j.getParameters(y,O.state,ue,L,G,b.state.lightProbeGridArray),Me=j.getProgramCacheKey(ge),Pe=F.programs;F.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?L.environment:null,F.fog=L.fog;let Oe=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;F.envMap=E.get(y.envMap||F.environment,Oe),F.envMapRotation=F.environment!==null&&y.envMap===null?L.environmentRotation:y.envMapRotation,Pe===void 0&&(y.addEventListener("dispose",He),Pe=new Map,F.programs=Pe,F.programVariants=new Map);let Ye=Pe.get(Me);if(Ye!==void 0){if(F.currentProgram===Ye&&F.lightsStateVersion===Te)return Kt(y,ge),Ye}else ge.uniforms=j.getUniforms(y),z!==null&&y.isNodeMaterial&&z.build(y,G,ge),y.onBeforeCompile(ge,I),Ye=j.acquireProgram(ge,Me),Pe.set(Me,Ye),F.uniforms=ge.uniforms;let Re=F.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Re.clippingPlanes=J.uniform),Kt(y,ge),F.needsLights=Ft(y),F.lightsStateVersion=Te,F.needsLights&&(Re.ambientLightColor.value=O.state.ambient,Re.sunLights.value=O.state.sun,Re.sunLightShadows.value=O.state.sunShadow,Re.directionalLights.value=O.state.directional,Re.directionalLightShadows.value=O.state.directionalShadow,Re.spotLights.value=O.state.spot,Re.spotLightShadows.value=O.state.spotShadow,Re.rectAreaLights.value=O.state.rectArea,Re.ltc_1.value=O.state.rectAreaLTC1,Re.ltc_2.value=O.state.rectAreaLTC2,Re.pointLights.value=O.state.point,Re.pointLightShadows.value=O.state.pointShadow,Re.hemisphereLights.value=O.state.hemi,Re.sunShadowMatrix.value=O.state.sunShadowMatrix,Re.sunShadowCascade.value=O.state.sunShadowCascade,Re.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Re.spotLightMatrix.value=O.state.spotLightMatrix,Re.spotLightMap.value=O.state.spotLightMap,Re.pointShadowMatrix.value=O.state.pointShadowMatrix),F.numLightProbeGrids=ze(b.state.lightProbeGridArray),F.currentProgram=Ye,F.uniformsList=null,Ye}function Tt(y,L,G,F,O){let ue=Ie.get(y),Te=ue.currentProgram.id+","+F+","+O,ge=ue.programVariants.get(Te);return ge===void 0?(ge=Ke(y,L,G),ue.programVariants.set(Te,ge)):(ue.currentProgram=ge,ue.uniformsList=null,ue.outputColorSpace=F,ue.toneMapping=O),ge}function Nt(y){if(y.uniformsList===null){let L=y.currentProgram.getUniforms();y.uniformsList=Vs.seqWithValue(L.seq,y.uniforms)}return y.uniformsList}function Kt(y,L){let G=Ie.get(y);G.outputColorSpace=L.outputColorSpace,G.batching=L.batching,G.batchingColor=L.batchingColor,G.instancing=L.instancing,G.instancingColor=L.instancingColor,G.instancingMorph=L.instancingMorph,G.skinning=L.skinning,G.morphTargets=L.morphTargets,G.morphNormals=L.morphNormals,G.morphColors=L.morphColors,G.morphTargetsCount=L.morphTargetsCount,G.numClippingPlanes=L.numClippingPlanes,G.numIntersection=L.numClipIntersection,G.vertexAlphas=L.vertexAlphas,G.vertexTangents=L.vertexTangents,G.toneMapping=L.toneMapping}function Ut(y,L,G,F,O){L.isScene!==!0&&(L=Zt),De.resetTextureUnits();let ue=L.fog,Te=F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial?L.environment:null,ge=ne===null?I.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:Qe.workingColorSpace,Me=F.isMeshStandardMaterial||F.isMeshLambertMaterial&&!F.envMap||F.isMeshPhongMaterial&&!F.envMap,Pe=E.get(F.envMap||Te,Me),Oe=F.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Ye=!!G.attributes.tangent&&(!!F.normalMap||F.anisotropy>0),Re=!!G.morphAttributes.position,Je=!!G.morphAttributes.normal,It=!!G.morphAttributes.color,xt=mi;F.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(xt=I.toneMapping);let gt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,an=gt!==void 0?gt.length:0,we=Ie.get(F),pn=b.state.lights;if(Mt===!0&&(Vt===!0||y!==te)){let St=y===te&&F.id===Y;J.setState(F,y,St)}let ct=!1,Zi=!1;F.version===we.__version?we.needsLights&&we.lightsStateVersion!==pn.state.version||O.isBatchedMesh&&we.batching===!1||!O.isBatchedMesh&&we.batching===!0||O.isBatchedMesh&&we.batchingColor===!0&&O._colorsTexture===null||O.isBatchedMesh&&we.batchingColor===!1&&O._colorsTexture!==null||O.isInstancedMesh&&we.instancing===!1||!O.isInstancedMesh&&we.instancing===!0||O.isSkinnedMesh&&we.skinning===!1||!O.isSkinnedMesh&&we.skinning===!0||O.isInstancedMesh&&we.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&we.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&we.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&we.instancingMorph===!1&&O.morphTexture!==null||we.envMap!==Pe||F.fog===!0&&we.fog!==ue||we.numClippingPlanes!==void 0&&(we.numClippingPlanes!==J.numPlanes||we.numIntersection!==J.numIntersection)||we.vertexAlphas!==Oe||we.vertexTangents!==Ye||we.morphTargets!==Re||we.morphNormals!==Je||we.morphColors!==It||we.morphTargetsCount!==an||we.numLightProbeGrids!==ze(b.state.lightProbeGridArray)?ct=!0:(we.outputColorSpace!==ge||we.toneMapping!==xt)&&(Zi=!0):(ct=!0,we.__version=F.version);let on=we.currentProgram;(ct===!0||Zi===!0)&&(on=Zi===!0?Tt(F,L,O,ge,xt):Ke(F,L,O),z&&F.isNodeMaterial&&z.onUpdateProgram(F,on,we));let Pr=!1,Di=!1,$i=!1,at=on.getUniforms(),$t=we.uniforms;if(fe.useProgram(on.program)&&(Pr=!0,Di=!0,$i=!0),F.id!==Y&&(Y=F.id,Di=!0),Pr||te!==y){fe.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),at.setValue(N,"projectionMatrix",y.projectionMatrix),at.setValue(N,"viewMatrix",y.matrixWorldInverse);let Ht=at.map.cameraPosition;Ht!==void 0&&Ht.setValue(N,Gt.setFromMatrixPosition(y.matrixWorld)),ut.logarithmicDepthBuffer&&at.setValue(N,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(F.isMeshPhongMaterial||F.isMeshToonMaterial||F.isMeshLambertMaterial||F.isMeshBasicMaterial||F.isMeshStandardMaterial||F.isShaderMaterial)&&at.setValue(N,"isOrthographic",y.isOrthographicCamera===!0),te!==y&&(te=y,Di=!0,$i=!0)}if(we.needsLights&&(pn.state.sunShadowMap.length>0&&at.setValue(N,"sunShadowMap",pn.state.sunShadowMap,De),pn.state.directionalShadowMap.length>0&&at.setValue(N,"directionalShadowMap",pn.state.directionalShadowMap,De),pn.state.spotShadowMap.length>0&&at.setValue(N,"spotShadowMap",pn.state.spotShadowMap,De),pn.state.pointShadowMap.length>0&&at.setValue(N,"pointShadowMap",pn.state.pointShadowMap,De)),O.isSkinnedMesh){at.setOptional(N,O,"bindMatrix"),at.setOptional(N,O,"bindMatrixInverse");let St=O.skeleton;St&&(St.boneTexture===null&&St.computeBoneTexture(),at.setValue(N,"boneTexture",St.boneTexture,De))}O.isBatchedMesh&&(at.setOptional(N,O,"batchingTexture"),at.setValue(N,"batchingTexture",O._matricesTexture,De),at.setOptional(N,O,"batchingIdTexture"),at.setValue(N,"batchingIdTexture",O._indirectTexture,De),at.setOptional(N,O,"batchingColorTexture"),O._colorsTexture!==null&&at.setValue(N,"batchingColorTexture",O._colorsTexture,De));let Xn=G.morphAttributes;if((Xn.position!==void 0||Xn.normal!==void 0||Xn.color!==void 0)&&P.update(O,G,on),(Di||we.receiveShadow!==O.receiveShadow)&&(we.receiveShadow=O.receiveShadow,at.setValue(N,"receiveShadow",O.receiveShadow)),(F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial)&&F.envMap===null&&L.environment!==null&&($t.envMapIntensity.value=L.environmentIntensity),$t.dfgLUT!==void 0&&($t.dfgLUT.value=hg()),Di){if(at.setValue(N,"toneMappingExposure",I.toneMappingExposure),we.needsLights&&Le($t,$i),ue&&F.fog===!0&&pe.refreshFogUniforms($t,ue),pe.refreshMaterialUniforms($t,F,he,le,b.state.transmissionRenderTarget[y.id]),we.needsLights&&we.numLightProbeGrids>0){let St=T,Ht=0;for(let ii of b.state.lightProbeGridArray)ii.texture!==null&&(St.textures[Ht]=ii.texture,St.min[Ht]=ii.boundingBox.min,St.max[Ht]=ii.boundingBox.max,St.resolution[Ht]=ii.resolution,St.intensity[Ht]=ii.intensity,Ht++);for(let ii in St)St[ii].length=Ht;$t.probesSH.value=St.textures,$t.probesMin.value=St.min,$t.probesMax.value=St.max,$t.probesResolution.value=St.resolution,$t.probesIntensity.value=St.intensity}Vs.upload(N,Nt(we),$t,De)}if(F.isShaderMaterial&&F.uniformsNeedUpdate===!0&&(Vs.upload(N,Nt(we),$t,De),F.uniformsNeedUpdate=!1),F.isSpriteMaterial&&at.setValue(N,"center",O.center),at.setValue(N,"modelViewMatrix",O.modelViewMatrix),at.setValue(N,"normalMatrix",O.normalMatrix),at.setValue(N,"modelMatrix",O.matrixWorld),F.uniformsGroups!==void 0){let St=F.uniformsGroups;for(let Ht=0,ii=St.length;Ht<ii;Ht++){let Mc=St[Ht];ve.update(Mc,on),ve.bind(Mc,on)}}return on}function Le(y,L){y.ambientLightColor.needsUpdate=L,y.sunLights.needsUpdate=L,y.sunLightShadows.needsUpdate=L,y.directionalLights.needsUpdate=L,y.directionalLightShadows.needsUpdate=L,y.pointLights.needsUpdate=L,y.pointLightShadows.needsUpdate=L,y.spotLights.needsUpdate=L,y.spotLightShadows.needsUpdate=L,y.rectAreaLights.needsUpdate=L,y.hemisphereLights.needsUpdate=L}function Ft(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return ee},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return ne},this.setRenderTargetTextures=function(y,L,G){let F=Ie.get(y);F.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,F.__autoAllocateDepthBuffer===!1&&(F.__useRenderToTexture=!1),Ie.get(y.texture).__webglTexture=L,Ie.get(y.depthTexture).__webglTexture=F.__autoAllocateDepthBuffer?void 0:G,F.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,L){let G=Ie.get(y);G.__webglFramebuffer=L,G.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(y,L=0,G=0){ne=y,ee=L,W=G;let F=null,O=!1,ue=!1;if(y){let ge=Ie.get(y);if(ge.__useDefaultFramebuffer!==void 0){fe.bindFramebuffer(N.FRAMEBUFFER,ge.__webglFramebuffer),me.copy(y.viewport),_e.copy(y.scissor),Ge=y.scissorTest,fe.viewport(me),fe.scissor(_e),fe.setScissorTest(Ge),Y=-1;return}else if(ge.__webglFramebuffer===void 0)De.setupRenderTarget(y);else if(ge.__hasExternalTextures)De.rebindTextures(y,Ie.get(y.texture).__webglTexture,Ie.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Oe=y.depthTexture;if(ge.__boundDepthTexture!==Oe){if(Oe!==null&&Ie.has(Oe)&&(y.width!==Oe.image.width||y.height!==Oe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");De.setupDepthRenderbuffer(y)}}let Me=y.texture;(Me.isData3DTexture||Me.isDataArrayTexture||Me.isCompressedArrayTexture)&&(ue=!0);let Pe=Ie.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Pe[L])?F=Pe[L][G]:F=Pe[L],O=!0):y.samples>0&&De.useMultisampledRTT(y)===!1?F=Ie.get(y).__webglMultisampledFramebuffer:Array.isArray(Pe)?F=Pe[G]:F=Pe,me.copy(y.viewport),_e.copy(y.scissor),Ge=y.scissorTest}else me.copy(Ue).multiplyScalar(he).round(),_e.copy(nt).multiplyScalar(he).round(),Ge=rt;if(G!==0&&(F=D),fe.bindFramebuffer(N.FRAMEBUFFER,F)&&fe.drawBuffers(y,F),fe.viewport(me),fe.scissor(_e),fe.setScissorTest(Ge),O){let ge=Ie.get(y.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+L,ge.__webglTexture,G)}else if(ue){let ge=L;for(let Me=0;Me<y.textures.length;Me++){let Pe=Ie.get(y.textures[Me]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Me,Pe.__webglTexture,G,ge)}}else if(y!==null&&G!==0){let ge=Ie.get(y.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ge.__webglTexture,G)}Y=-1};function Sn(y){let L=Ie.get(y);return(L.__readFormat!==y.format||L.__readType!==y.type)&&(L.__readFormat=y.format,L.__readType=y.type,L.__formatReadable=ut.textureFormatReadable(y.format),L.__typeReadable=ut.textureTypeReadable(y.type)),L}this.readRenderTargetPixels=function(y,L,G,F,O,ue,Te,ge=0){if(!(y&&y.isWebGLRenderTarget)){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=Ie.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Te!==void 0&&(Me=Me[Te]),Array.isArray(Me)&&(Me=Me[0]),Me){let Pe=fe.getBoundFramebuffer(N.READ_FRAMEBUFFER);fe.bindFramebuffer(N.READ_FRAMEBUFFER,Me);try{let Oe=y.textures[ge],Ye=Oe.format,Re=Oe.type;y.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+ge);let Je=Sn(Oe);if(Je.__formatReadable===!1){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Je.__typeReadable===!1){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=y.width-F&&G>=0&&G<=y.height-O&&N.readPixels(L,G,F,O,oe.convert(Ye),oe.convert(Re),ue)}finally{fe.bindFramebuffer(N.READ_FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(y,L,G,F,O,ue,Te,ge=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=Ie.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Te!==void 0&&(Me=Me[Te]),Array.isArray(Me)&&(Me=Me[0]),Me)if(L>=0&&L<=y.width-F&&G>=0&&G<=y.height-O){let Pe=fe.getBoundFramebuffer(N.READ_FRAMEBUFFER);fe.bindFramebuffer(N.READ_FRAMEBUFFER,Me);let Oe=y.textures[ge],Ye=Oe.format,Re=Oe.type;y.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+ge);let Je=Sn(Oe);if(Je.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Je.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let It=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,It),N.bufferData(N.PIXEL_PACK_BUFFER,ue.byteLength,N.STREAM_READ),N.readPixels(L,G,F,O,oe.convert(Ye),oe.convert(Re),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),fe.bindFramebuffer(N.READ_FRAMEBUFFER,Pe);let xt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await wh(N,xt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,It),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ue),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(It),N.deleteSync(xt),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,L=null,G=0){let F=Math.pow(2,-G),O=Math.floor(y.image.width*F),ue=Math.floor(y.image.height*F),Te=L!==null?L.x:0,ge=L!==null?L.y:0;De.setTexture2D(y,0),fe.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,G,0,0,Te,ge,O,ue),fe.unbindTexture()},this.copyTextureToTexture=function(y,L,G=null,F=null,O=0,ue=0){let Te,ge,Me,Pe,Oe,Ye,Re,Je,It,xt=y.isCompressedTexture?y.mipmaps[ue]:y.image;if(G!==null)Te=G.max.x-G.min.x,ge=G.max.y-G.min.y,Me=G.isBox3?G.max.z-G.min.z:1,Pe=G.min.x,Oe=G.min.y,Ye=G.isBox3?G.min.z:0;else{let at=Math.pow(2,-O);Te=Math.floor(y.width*at),ge=Math.floor(y.height*at),y.isDataArrayTexture?Me=xt.depth:y.isData3DTexture?Me=Math.floor(xt.depth*at):Me=1,Pe=0,Oe=0,Ye=0}F!==null?(Re=F.x,Je=F.y,It=F.z):(Re=0,Je=0,It=0);let gt=oe.convert(L.format),an=oe.convert(L.type),we;L.isData3DTexture?(De.setTexture3D(L,0),we=N.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(De.setTexture2DArray(L,0),we=N.TEXTURE_2D_ARRAY):(De.setTexture2D(L,0),we=N.TEXTURE_2D),fe.activeTexture(N.TEXTURE0),fe.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,L.flipY),fe.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),fe.pixelStorei(N.UNPACK_ALIGNMENT,L.unpackAlignment);let pn=fe.getParameter(N.UNPACK_ROW_LENGTH),ct=fe.getParameter(N.UNPACK_IMAGE_HEIGHT),Zi=fe.getParameter(N.UNPACK_SKIP_PIXELS),on=fe.getParameter(N.UNPACK_SKIP_ROWS),Pr=fe.getParameter(N.UNPACK_SKIP_IMAGES);fe.pixelStorei(N.UNPACK_ROW_LENGTH,xt.width),fe.pixelStorei(N.UNPACK_IMAGE_HEIGHT,xt.height),fe.pixelStorei(N.UNPACK_SKIP_PIXELS,Pe),fe.pixelStorei(N.UNPACK_SKIP_ROWS,Oe),fe.pixelStorei(N.UNPACK_SKIP_IMAGES,Ye);let Di=y.isDataArrayTexture||y.isData3DTexture,$i=L.isDataArrayTexture||L.isData3DTexture;if(y.isDepthTexture){let at=Ie.get(y),$t=Ie.get(L),Xn=Ie.get(at.__renderTarget),St=Ie.get($t.__renderTarget);fe.bindFramebuffer(N.READ_FRAMEBUFFER,Xn.__webglFramebuffer),fe.bindFramebuffer(N.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let Ht=0;Ht<Me;Ht++)Di&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ie.get(y).__webglTexture,O,Ye+Ht),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ie.get(L).__webglTexture,ue,It+Ht)),N.blitFramebuffer(Pe,Oe,Pe+Te,Oe+ge,Re,Je,Re+Te,Je+ge,N.DEPTH_BUFFER_BIT,N.NEAREST);fe.bindFramebuffer(N.READ_FRAMEBUFFER,null),fe.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(O!==0||y.isRenderTargetTexture||Ie.has(y)){let at=Ie.get(y),$t=Ie.get(L);fe.bindFramebuffer(N.READ_FRAMEBUFFER,H),fe.bindFramebuffer(N.DRAW_FRAMEBUFFER,V);for(let Xn=0;Xn<Me;Xn++)Di?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,at.__webglTexture,O,Ye+Xn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,at.__webglTexture,O),$i?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,$t.__webglTexture,ue,It+Xn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,$t.__webglTexture,ue),O!==0?N.blitFramebuffer(Pe,Oe,Pe+Te,Oe+ge,Re,Je,Re+Te,Je+ge,N.COLOR_BUFFER_BIT,N.NEAREST):$i?N.copyTexSubImage3D(we,ue,Re,Je,It+Xn,Pe,Oe,Te,ge):N.copyTexSubImage2D(we,ue,Re,Je,Pe,Oe,Te,ge);fe.bindFramebuffer(N.READ_FRAMEBUFFER,null),fe.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else $i?y.isDataTexture||y.isData3DTexture?N.texSubImage3D(we,ue,Re,Je,It,Te,ge,Me,gt,an,xt.data):L.isCompressedArrayTexture?N.compressedTexSubImage3D(we,ue,Re,Je,It,xt.width,xt.height,Me,gt,xt.data):N.texSubImage3D(we,ue,Re,Je,It,Te,ge,Me,gt,an,xt):y.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,ue,Re,Je,Te,ge,gt,an,xt.data):y.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,ue,Re,Je,xt.width,xt.height,gt,xt.data):N.texSubImage2D(N.TEXTURE_2D,ue,Re,Je,Te,ge,gt,an,xt);fe.pixelStorei(N.UNPACK_ROW_LENGTH,pn),fe.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ct),fe.pixelStorei(N.UNPACK_SKIP_PIXELS,Zi),fe.pixelStorei(N.UNPACK_SKIP_ROWS,on),fe.pixelStorei(N.UNPACK_SKIP_IMAGES,Pr),ue===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&N.generateMipmap(we),fe.unbindTexture()},this.initRenderTarget=function(y){Ie.get(y).__webglFramebuffer===void 0&&De.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?De.setTextureCube(y,0):y.isData3DTexture?De.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?De.setTexture2DArray(y,0):De.setTexture2D(y,0),fe.unbindTexture()},this.resetState=function(){ee=0,W=0,ne=null,fe.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let n=this.getContext();n.drawingBufferColorSpace=Qe._getDrawingBufferColorSpace(e),n.unpackColorSpace=Qe._getUnpackColorSpace()}};var uu=`#version 300 es
precision highp float;
in vec3 position; in vec3 normal; in vec4 tono;
uniform mat4 modelMatrix, viewMatrix, projectionMatrix;
uniform vec3 cameraPosition;
out vec3 vN, vV; out vec4 vT;
void main(){
  vec4 w = modelMatrix * vec4(position, 1.);
  vN = mat3(modelMatrix) * normal; vV = cameraPosition - w.xyz; vT = tono;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,du=`#version 300 es
precision highp float;
in vec3 vN, vV; in vec4 vT; out vec4 salida;
void main(){
  vec3 N = normalize(vN), V = normalize(vV), L = normalize(vec3(-.5, .75, .8));
  float d = max(0., (dot(N, L) + .3) / 1.3);
  vec3 luz = mix(vec3(.50, .40, .36), vec3(.60, .60, .62), N.y * .5 + .5) + vec3(.66, .62, .56) * d;
  vec3 c = vT.rgb * luz;
  float r = 1. - max(0., dot(N, V));
  c += vT.rgb * r * r * .22 + vec3(.035) * r * r * r;
  float e = max(0., dot(N, normalize(L + V)));
  c += vT.a * (pow(e, 60.) * .34 + pow(e, 9.) * .045);
  c = min(c, 1.);
  salida = vec4(mix(c * 12.92, 1.055 * pow(c, vec3(1. / 2.4)) - .055, step(.0031308, c)), 1.);
}`,Io={fov:23,pos:[0,2.64,10.4],mira:[0,1.79,0]};function fu(t,e){let n=new wo({canvas:t,alpha:!0,antialias:!0,powerPreference:"low-power"}),i=new ar,s=new mn(Io.fov,1,1,30),r={},a=[];s.position.set(...Io.pos),s.lookAt(...Io.mira);let o=h=>h.replace(`#version 300 es
`,""),l=new Fs({vertexShader:o(uu),fragmentShader:o(du),glslVersion:Tr}),c=h=>{let f=e.nodos[h],u;if(f.malla){let _=new di,x=S=>new Rn(S.datos,S.k,S.norm);_.setAttribute("position",x(f.malla.pos)),_.setAttribute("normal",x(f.malla.nor)),_.setAttribute("tono",x(f.malla.tono)),_.setIndex(new Rn(f.malla.ind,1)),a.push(_),u=new Vn(_,l),u.frustumCulled=!1}else u=new Ei;return u.position.set(...f.t),u.scale.set(...f.e),u.rotation.order="YXZ",r[f.nombre]=u,f.hijos.forEach(_=>u.add(c(_))),u};return e.raiz.forEach(h=>i.add(c(h))),{nombre:"three",gl:n.getContext(),nodos:r,tam(h,f,u){n.setPixelRatio(u),n.setSize(h,f,!1),s.aspect=h/f,s.updateProjectionMatrix()},pintar(){n.render(i,s)},destruir(){a.forEach(h=>h.dispose()),l.dispose(),n.dispose(),n.forceContextLoss()}}}var Dn={};Dn.supported=!0;Dn.ready=Promise.resolve();function Ln(t){if(!t)throw new Error("Assertion failed")}function Po(t){return t>>>1^-(t&1)}Dn.decodeVertexBuffer=(t,e,n,i,s)=>{Ln(i[0]===160||i[0]===161);let r=i[0]&15,a=Math.min(8192/n&-16,256),o=new Uint8Array(a*n),l=r===0?n:n+n/4,c=i.length-l,h=i.slice(c,c+n),f=r===0?null:i.slice(c+n,c+l),u=1,_=[[0,2,4,8],[0,1,2,4],[1,2,4,8]];for(let S=0;S<e;S+=a){let p=Math.min(e-S,a),g=(p+15&-16)>>>4,A=(g+3&-4)>>>2,R=u;u+=r===0?0:n/4,o.fill(0);for(let T=0;T<n;T++){let w=T*p,b=r===0?0:i[R+(T>>>2)]>>>((T&3)<<1)&3;if(b===2)continue;if(b===3){o.set(i.subarray(u,u+p),w),u+=p;continue}let m=u;u+=A;for(let M=0;M<g;M++){let C=i[m+(M>>>2)]>>>((M&3)<<1)&3,I=_[r===0?0:b+1][C],U=w+(M<<4);if(I!==0)if(I===1){let z=u;u+=2;for(let D=0;D<16;D++){let H=D&7,V=i[z+(D>>>3)]>>>H&1;V===1&&(V=i[u++]),o[U+D]=V}}else if(I===2){let z=u;u+=4;for(let D=0;D<16;D++){let H=6-((D&3)<<1),V=i[z+(D>>>2)]>>>H&3;V===3&&(V=i[u++]),o[U+D]=V}}else if(I===4){let z=u;u+=8;for(let D=0;D<16;D++){let H=4-((D&1)<<2),V=i[z+(D>>>1)]>>>H&15;V===15&&(V=i[u++]),o[U+D]=V}}else o.set(i.subarray(u,u+16),U),u+=16}}for(let T=0;T<p;T++){let w=S+T;for(let b=0;b<n;b+=4){let m=r===0?0:f[b>>>2]&3;if(Ln(m!==3),m===0)for(let M=b;M<b+4;M++){let C=Po(o[M*p+T]),I=h[M]+C&255,U=w*n+M;t[U]=h[M]=I}else if(m===1)for(let M=b;M<b+4;M+=2){let C=Po(o[M*p+T]+(o[(M+1)*p+T]<<8)),I=h[M]+(h[M+1]<<8);I=I+C&65535;let U=w*n+M;t[U]=h[M]=I&255,t[U+1]=h[M+1]=I>>>8}else if(m===2){let M=b,C=o[M*p+T]+(o[(M+1)*p+T]<<8)+(o[(M+2)*p+T]<<16)+(o[(M+3)*p+T]<<24),I=h[M]+(h[M+1]<<8)+(h[M+2]<<16)+(h[M+3]<<24),U=f[b>>>2]>>>4;I=I^(C>>>U|C<<32-U);let z=w*n+M;t[z]=h[M]=I&255,t[z+1]=h[M+1]=I>>>8&255,t[z+2]=h[M+2]=I>>>16&255,t[z+3]=h[M+3]=I>>>24}}}}let x=Math.max(l,r===0?32:24);if(Ln(u==i.length-x),s==="OCTAHEDRAL"){Ln(n===4||n===8);let S=new(n===4?Int8Array:Int16Array)(t.buffer,t.byteOffset,e*4),p=n===4?127:32767;for(let g=0;g<e*4;g+=4){let A=S[g+0],R=S[g+1],T=S[g+2];A/=T,R/=T;let w=1-Math.abs(A)-Math.abs(R),b=Math.max(-w,0);A-=A>=0?b:-b,R-=R>=0?b:-b;let m=p/Math.sqrt(A*A+R*R+w*w);S[g+0]=Math.round(A*m),S[g+1]=Math.round(R*m),S[g+2]=Math.round(w*m)}}else if(s==="QUATERNION"){Ln(n===8);let S=new Int16Array(t.buffer,t.byteOffset,e*4);for(let p=0;p<e*4;p+=4){let g=S[p+3],A=g&3,R=Math.SQRT1_2/(g|3),T=S[p+0]*R,w=S[p+1]*R,b=S[p+2]*R,m=Math.sqrt(Math.max(0,1-T*T-w*w-b*b));S[p+(A+1)%4]=Math.round(T*32767),S[p+(A+2)%4]=Math.round(w*32767),S[p+(A+3)%4]=Math.round(b*32767),S[p+(A+0)%4]=Math.round(m*32767)}}else if(s==="EXPONENTIAL"){Ln((n&3)===0);let S=new Uint32Array(1),p=new Float32Array(S.buffer),g=new Int32Array(t.buffer,t.byteOffset,e*(n/4)),A=new Float32Array(t.buffer,t.byteOffset,e*(n/4));for(let R=0;R<e*(n/4);R++){let T=g[R],w=T>>24,b=T<<8>>8;S[0]=w+127<<23,A[R]=p[0]*b}}else if(s==="COLOR"){Ln(n===4||n===8);let S=(1<<n*2)-1,p=new(n===4?Uint8Array:Uint16Array)(t.buffer,t.byteOffset,e*4),g=new(n===4?Int8Array:Int16Array)(t.buffer,t.byteOffset,e*4);for(let A=0;A<e*4;A+=4){let R=p[A+0],T=g[A+1],w=g[A+2],b=p[A+3],M=(1<<31-Math.clz32(b)+1)-1,C=R+T-w,I=R+w,U=R-T-w,z=b&M>>1;z=z<<1|z&1;let D=S/M;p[A+0]=Math.round(C*D),p[A+1]=Math.round(I*D),p[A+2]=Math.round(U*D),p[A+3]=Math.round(z*D)}}};function ls(t,e){return t[t.offset-1-e&t.length-1]}function Bt(t,e){let n=t.offset;t[n]=e,t.offset=n+1&t.length-1}Dn.decodeIndexBuffer=(t,e,n,i)=>{Ln(i[0]===225),Ln(e%3===0),Ln(n===2||n===4);let s;n===2?s=new Uint16Array(t.buffer):s=new Uint32Array(t.buffer);let r=e/3,a=1,o=a+r,l=i.length-16;function c(){let p=0;for(let g=0;;g+=7){let A=i[o++];if(p|=(A&127)<<g,A<128)return p}}let h=0,f=0,u=new Uint32Array(32),_=new Uint32Array(16);u.offset=0,_.offset=0;function x(p){return f+=Po(p)}let S=0;for(let p=0;p<r;p++){let g=i[a++],A=g>>>4,R=g&15;if(A<15){let T=ls(u,(A<<1)+0),w=ls(u,(A<<1)+1),b=-1;if(R===0)b=h++,Bt(_,b);else if(R<13)b=ls(_,R);else if(R===13)b=--f,Bt(_,b);else if(R===14)b=++f,Bt(_,b);else if(R===15){let m=c();b=x(m),Bt(_,b)}Bt(u,w),Bt(u,b),Bt(u,b),Bt(u,T),s[S++]=T,s[S++]=w,s[S++]=b}else{let T=-1,w=-1,b=-1;if(R<14){let m=i[l+R],M=m>>>4,C=m&15;T=h++,M===0?w=h++:w=ls(_,M-1),C===0?b=h++:b=ls(_,C-1),Bt(_,T),M===0&&Bt(_,w),C===0&&Bt(_,b)}else{let m=i[o++];m===0&&(h=0);let M=m>>>4,C=m&15;R===14?T=h++:T=x(c()),M===0?w=h++:M===15?w=x(c()):w=ls(_,M-1),C===0?b=h++:C===15?b=x(c()):b=ls(_,C-1),Bt(_,T),(M===0||M===15)&&Bt(_,w),(C===0||C===15)&&Bt(_,b)}Bt(u,T),Bt(u,w),Bt(u,w),Bt(u,b),Bt(u,b),Bt(u,T),s[S++]=T,s[S++]=w,s[S++]=b}}};Dn.decodeIndexSequence=(t,e,n,i)=>{Ln(i[0]===209),Ln(n===2||n===4);let s;n===2?s=new Uint16Array(t.buffer):s=new Uint32Array(t.buffer);let r=1;function a(){let l=0;for(let c=0;;c+=7){let h=i[r++];if(l|=(h&127)<<c,h<128)return l}}let o=new Uint32Array(2);for(let l=0;l<e;l++){let c=a(),h=c&1,f=Po(c>>>1);s[l]=o[h]+=f}};Dn.decodeGltfBuffer=(t,e,n,i,s,r)=>{let a={ATTRIBUTES:Dn.decodeVertexBuffer,TRIANGLES:Dn.decodeIndexBuffer,INDICES:Dn.decodeIndexSequence};Ln(a[s]!==void 0),a[s](t,e,n,i,r)};Dn.decodeGltfBufferAsync=(t,e,n,i,s)=>{let r=new Uint8Array(t*e);return Dn.decodeGltfBuffer(r,t,e,n,i,s),Promise.resolve(r)};var ug={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},dg={SCALAR:1,VEC2:2,VEC3:3,VEC4:4};function pu(t){let e=new DataView(t);if(e.getUint32(0,!0)!==1179937895)throw new Error("El archivo no es un GLB");let n=e.getUint32(12,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(t,20,n))),s=28+n,r=[],a=c=>r[c]||=(()=>{let h=i.bufferViews[c],f=h.extensions?.EXT_meshopt_compression;if(!f)return new Uint8Array(t,s+(h.byteOffset||0),h.byteLength);let u=new Uint8Array(f.count*f.byteStride);return Dn.decodeGltfBuffer(u,f.count,f.byteStride,new Uint8Array(t,s+(f.byteOffset||0),f.byteLength),f.mode,f.filter||"NONE"),u})(),o=c=>{let h=i.accessors[c],f=i.bufferViews[h.bufferView],u=ug[h.componentType],_=dg[h.type],x=a(h.bufferView),S=x.byteOffset+(h.byteOffset||0),p=f.byteStride||_*u.BYTES_PER_ELEMENT,g=new u(h.count*_),A=new u(x.buffer,S,Math.floor((x.byteOffset+x.byteLength-S)/u.BYTES_PER_ELEMENT)),R=p/u.BYTES_PER_ELEMENT;for(let T=0;T<h.count;T++)for(let w=0;w<_;w++)g[T*_+w]=A[T*R+w];return{datos:g,k:_,norm:!!h.normalized}};return{nodos:i.nodes.map(c=>{let h=c.mesh!=null&&i.meshes[c.mesh].primitives[0];return{nombre:c.name,hijos:c.children||[],t:c.translation||[0,0,0],e:c.scale||[1,1,1],malla:h&&{pos:o(h.attributes.POSITION),nor:o(h.attributes.NORMAL),tono:o(h.attributes.COLOR_0),ind:o(h.indices).datos}}}),raiz:i.scenes[i.scene||0].nodes}}var Bo={};Zs(Bo,{COSAS:()=>_g,EFECTOS:()=>n1,ESPONTANEOS:()=>s1,FORMAS:()=>i1,GESTOS:()=>t1,NEUTRA:()=>mg,NOMBRES:()=>Iu,PALABRAS:()=>r1,aleteo:()=>gg,azar:()=>lt,cadaTanto:()=>rc,delante:()=>Nn,lim:()=>zt,pon:()=>un,salto:()=>Qt,suave:()=>_t,tiembla:()=>vi,tramo:()=>d});var lc={};Zs(lc,{EFECTOS:()=>bg,ESPONTANEOS:()=>Ag,FORMAS:()=>Sg,GESTOS:()=>Mg,NOMBRES:()=>yg,PALABRAS:()=>Tg,TITULO:()=>vg});var{sin:cs,cos:dy,PI:sc,abs:fy,min:fg,max:pg}=Math,zt=(t,e=0,n=1)=>fg(n,pg(e,t)),_t=t=>(t=zt(t),t*t*(3-2*t)),d=(t,e,n,i,s)=>_t((t-e)/(n-e))*(1-_t((t-i)/(s-i))),mg={y:0,dx:0,giro:0,vuelta:0,cabeceo:0,ladeo:0,chafado:0,hundir:0,alaI:0,alaD:0,frI:0,frD:0,frY:0,parpado:0,bajo:0,visera:0,inclina:0,feliz:0,pupila:1,miraX:0,miraY:0,corazon:0,estrella:0,espiral:0,ceja:0,cejaRot:0,cejaV:0,boca:.55,triste:0,o:0,rubor:0,gota1:-1,gota2:-1,sudor:-1,pieIz:0,pieDz:0,pieIy:0,pieDy:0,crestaX:0,crestaZ:0,oculto:0},Nn=(t,e,n,i=n,s=.4)=>{t.frY+=s*e,t.alaI+=-n*e,t.alaD+=-i*e,t.frI+=e,t.frD+=e},vi=(t,e,n)=>{t.dx+=n*.035*cs(e*55),t.ladeo+=n*.02*cs(e*47)},rc=(t,e,n,i)=>{let s=[];for(let r=e;r<n;r+=i)s.push([r,t]);return s},gg=(t,e,n,i)=>{t.alaI+=i*(.5+.5*cs(e*n)),t.alaD+=i*(.5+.5*cs(e*n))},Qt=(t,e,n,i,s)=>{let r=(e-n)/i;t.chafado+=.16*d(e,n-.16,n-.03,n-.01,n+.07)+.17*d(e,n+i-.02,n+i+.06,n+i+.07,n+i+.26),r>0&&r<1&&(t.y+=s*4*r*(1-r),t.chafado-=.09*cs(r*sc),t.pieIz+=.5*cs(r*sc),t.pieDz+=.5*cs(r*sc))},lt=(t,e)=>t+Math.random()*(e-t),un=(t,e,{x:n=0,y:i=0,z:s=0,rx:r=0,ry:a=0,rz:o=0,e:l=1,ala:c=""})=>{t.cosas[e]={x:n,y:i,z:s,rx:r,ry:a,rz:o,e:l,ala:c}},_g=["Lupa","Tablet","Taza","Destornillador","Flor","Micro","Portatil","Bombilla","Tic","Equis"];var mu={corazon:["M12 21C4 14 2 11 2 7.500A5.300 5.300 0 0 1 12 5a5.300 5.300 0 0 1 10 2.500C22 11 20 14 12 21z","#ff3b62"],estrella:["M12 2l3 6.700 7.200.7-5.400 4.900 1.600 7.200L12 17.700 5.600 21.500l1.600-7.200L1.800 9.400 9 8.700z","#ffb800"],nota:["M9 3l11-2v14.500a3.500 3 0 1 1-2-2.700V6L11 7.300v11.200a3.500 3 0 1 1-2-2.700z","#5b78c9"],brillo:["M12 0c1 8 4 11 12 12-8 1-11 4-12 12-1-8-4-11-12-12 8-1 11-4 12-12z","#ffb800"],humo:["M7 19a5 5 0 0 1-1-9.900A6 6 0 0 1 17.500 7 6 6 0 0 1 18 19z","#9aa3bd"]},kt=(t,e,n,i,s,r,a=1200)=>t(e,i,s,r,[[0,0,-.1,.3],[1,0,.08,1.15],[1,0,.05,1],[1,0,.05,1],[0,0,.25,1]],a,`color:${n}`),gu={flash:({suelta:t,u:e})=>t("",-3,4.4,1,[[0,0,0,.2],[1,0,0,1],[.6,0,0,1.05],[0,0,0,1.15]],420,`width:${e*6}px;height:${e*6}px;border-radius:50%;background:radial-gradient(closest-side,#fff,rgba(190,220,255,.75) 35%,transparent)`),corazon:({suelta:t,lado:e,q:n})=>t("corazon",e*lt(.7,1.2)-.2,1.9,lt(.3,.5),[[0,0,0,.3],[1,n,.4,1,n*40],[1,-n,.8,1,-n*40],[0,n,1.3,.8]],1500),nota:({suelta:t,lado:e,q:n})=>t("nota",e*lt(.9,1.2)-.2,2,.42,[[0,0,0,.4],[1,n,.35,1,-15],[1,-n,.7,1,15],[0,n,1.1,.9]],1500),humo:({suelta:t})=>{for(let e of[-1,1])t("humo",e*.95-.2,2.5,.4,[[0,0,0,.3],[.95,e*.3,.15,1],[0,e*.7,.4,1.5]],700)},brillo:({suelta:t})=>t("brillo",.55,2.35,.6,[[0,0,0,0],[1,.1,.05,1.1,45],[0,.15,.1,0,120]],750),estrellas:({suelta:t})=>{for(let e=0;e<4;e++){let n=e*Math.PI/2,i=[0,1,2,3,4,5,6].map(s=>[s%6?1:0,1.05*Math.cos(n+s*.9),.22*Math.sin(n+s*.9),1,s*30]);t("estrella",-.15,2.75,.32,i,1150)}},confeti:({suelta:t,u:e})=>{for(let n=0;n<12;n++){let i=lt(-1.7,1.7),s=lt(.5,1.4);t("",0,1.8,.1,[[1,0,0,1],[1,i*.8,s,1,lt(90,300)],[1,i,s*.3,1,lt(300,500)],[0,i*1.1,-1.3,1,lt(500,700)]],lt(1e3,1500),`width:${e*.12}px;height:${e*.19}px;border-radius:2px;background:${["#e2262a","#ffb800","#1e86e6","#ff8412","#2fb67c"][n%5]}`)}},z:({suelta:t})=>t("z",1.05,2.1,.42,[[0,0,0,.6],[1,.15,.3,.8],[0,.5,.9,1.2]],2200,"color:#5b78c9"),achis:({suelta:t})=>kt(t,"\xA1ach\xEDs!","#5b78c9",1.15,2.45,.38),ja:({suelta:t,lado:e})=>kt(t,"ja","#ff8412",e*1.25-.2,lt(2,2.5),.42,750),"!":({suelta:t})=>kt(t,"!","#e2262a",.95,2.85,.8),"?":({suelta:t})=>kt(t,"?","#1e86e6",.95,2.85,.75)};var{sin:Jt,cos:ac,PI:vu,abs:_u,max:Ws}=Math,vg="Alegr\xEDa y cari\xF1o",yg={enamora:"Enamorarse",rie:"Re\xEDrse",celebra:"Celebrar",presume:"Presumir",guina:"Gui\xF1ar",aplaude:"Aplaudir",cosquillas:"Cosquillas",asiente:"Decir que s\xED",regala:"Regalar una flor",beso:"Lanzar un beso",abrazo:"Dar un abrazo",emociona:"Emocionarse",chocala:"\xA1Ch\xF3cala!"},de=(t,...e)=>{if(t<=e[0])return e[1];for(let n=2;n<e.length;n+=2)if(t<e[n])return e[n-1]+(e[n+1]-e[n-1])*_t((t-e[n-2])/(e[n]-e[n-2]));return e[e.length-1]},Rt=(t,e,n)=>t>e&&t<e+n?Jt(vu*(t-e)/n):0,dn=(t,e,...n)=>n.reduce((i,s)=>i+Rt(t,s,e),0),Hn=(t,e)=>{t.giro*=1-e,t.miraX*=1-e,t.miraY*=1-e,t.parpado*=1-e},oc=(t,e,n)=>t>e&&t<n?(t-e)/(n-e):-1,xu=[.42,.76,1.1,1.36,1.59,1.82,2.05],Mg={enamora:{dur:4.3,animo:.5,efectos:[[.56,"flechazo"],[1.15,"amorD"],[1.55,"amorI"],[1.95,"amorD"],[2.35,"amorI"],[2.75,"amorD"],[3.3,"suspiro"]],f(t,e){let n=d(e,0,.22,3.8,4.2),i=e%.8,s=e>.6&&e<3?Rt(i,0,.2)+.6*Rt(i,.24,.2):0;Hn(t,n),t.chafado+=de(e,0,0,.16,-.1,.36,-.1,.5,.2,.62,-.16,.82,0,2.95,0,3.25,.16,3.65,.13,3.95,-.05,4.2,0)+.035*s,t.y+=.22*Rt(e,.54,.3),t.hundir+=de(e,.36,0,.5,.12,.6,0,2.9,0,3.25,.27,3.65,.27,3.95,0),t.o+=.5*d(e,.06,.14,.5,.56),t.pupila+=.2*d(e,.05,.2,.5,.6),t.corazon+=de(e,.52,0,.62,1.25,.8,1,2.86,1,3,0)*(1+.13*s),t.alaI+=de(e,.36,0,.5,-.12,.62,1.9,.85,1.7,1.12,-1.32,3.5,-1.32,3.9,0),t.alaD+=de(e,.36,0,.5,-.12,.66,1.5,.85,1.3,1.16,-1.08,3.55,-1.08,3.95,0);let r=d(e,.84,1.08,3.65,3.95);t.frI+=r,t.frD+=r,t.frY+=r*de(e,2.9,.64,3.2,.34),t.ladeo+=de(e,.9,0,1.25,.21,1.8,.19,2.15,-.2,2.7,-.18,3.1,.05,3.6,.05,4,0),t.pieIy+=.2*d(e,1.1,1.3,1.75,1.95),t.pieIz+=.7*d(e,1.1,1.3,1.75,1.95),t.pieDy+=.2*d(e,2,2.2,2.65,2.85),t.pieDz+=.7*d(e,2,2.2,2.65,2.85),t.feliz+=d(e,2.98,3.08,3.76,3.88),t.cabeceo+=de(e,.36,0,.5,.12,.62,-.14,.9,-.06,2.9,-.06,3.25,.14,3.7,.12,4,0),t.rubor+=d(e,.5,.7,3.8,4.2),t.boca+=.55*d(e,.55,.65,2.95,3.2)-.1*d(e,3,3.2,3.8,4.1),t.ceja+=.13*d(e,.05,.15,2.9,3.2),t.cejaRot+=.2*d(e,1,1.25,1.8,2.1)-.2*d(e,1.95,2.2,3.4,3.8)}},rie:{dur:4.2,animo:.4,efectos:[[.6,"risaD"],[.86,"risaI"],[1.14,"risaD"],[1.6,"risaI"],[1.72,"lagrimas"],[1.84,"risaD"],[2.18,"risaI"],[2.26,"lagrimas"],[2.42,"risaD"],[3.5,"risaI"]],f(t,e){let n=d(e,0,.15,3.8,4.15),i=d(e,.02,.16,.52,.6),s=d(e,3.02,3.14,3.42,3.48),r=dn(e,.26,.86,1.14),a=d(e,1.4,1.58,1.98,2.16),o=d(e,2,2.18,2.52,2.72),l=dn(e,.2,1.56,1.78,2.14,2.36);Hn(t,n),vi(t,e,.7*d(e,.2,.4,.52,.6)+.5*s),t.y+=.2*Rt(e,.54,.3)+.17*r+.15*Rt(e,3.48,.28),t.hundir+=.1*i+.07*(a+o)+.07*s,t.chafado+=.12*i-.19*d(e,.56,.64,.72,.84)-.06*r+.09*dn(e,.16,1.1,1.38,3.74)+.05*(a+o)+.07*l-.11*d(e,2.52,2.66,2.72,2.9)+.07*s-.1*Rt(e,3.46,.26),t.cabeceo+=de(e,0,0,.2,.14,.54,.17,.66,-.34,1.3,-.22,1.56,.12,2.5,.1,2.68,-.04,3.02,.02,3.42,.1,3.54,-.18,3.8,-.1,4.15,0)-.1*l,t.ladeo+=de(e,.8,0,.98,.14,1.12,.1,1.28,-.14,1.4,-.12,1.6,.3,1.98,.26,2.18,-.27,2.5,-.24,2.72,.02,3,-.06,3.42,.05,3.6,-.12,3.85,-.08,4.15,0),t.alaI+=de(e,0,0,.2,-.35,.54,-.35,.66,1.7,.84,1.1,1.05,-1.2,2.5,-1.15,2.7,-1.7,2.82,-1.3,2.96,-1.68,3.12,-.2,3.42,-.25,3.56,1.2,3.82,.5,4.15,0),t.alaD+=de(e,.54,0,.66,1.3,.84,.9,1.02,1.5,1.2,.8,1.36,1.7,1.56,2,1.98,2,2.2,1.5,2.5,1.5,2.72,.1,3.42,-.2,3.56,.8,3.82,.3,4.15,0)-.95*a*l+.5*o*l,t.frI+=d(e,.86,1.05,2.98,3.16),t.frY+=de(e,.86,0,1.05,.5,1.4,.5,1.6,.36,2.5,.36,2.7,.3,2.98,.3,3.16,0),t.pieIz+=.4*Rt(e,.86,.26)+a*(.35+.75*l),t.pieIy+=a*(.16+.16*l),t.pieDz+=.5*Rt(e,1.14,.26)+o*(.35+.75*l),t.pieDy+=o*(.16+.16*l),t.feliz+=d(e,.56,.62,3,3.08)+d(e,3.45,3.5,3.84,3.94),t.rubor+=d(e,.1,.4,3.7,4.1),t.visera+=.3*i+.3*s,t.bajo+=.55*i+.4*s,t.boca+=-.55*i+de(e,.56,0,.64,.8,2.4,.6,2.8,.15,3.02,.1,3.12,-.55,3.44,-.55,3.52,.75,3.8,.4,4.15,0)+.3*(Rt(e,.6,.22)+r+l),t.ceja+=de(e,0,0,.2,-.03,.54,-.03,.64,.13,2.5,.11,3,.1,3.12,0,3.42,0,3.52,.13,3.8,.08,4.15,0),t.cejaRot+=.25*s}},celebra:{dur:3.8,animo:.6,efectos:[[.42,"brillo"],[1.72,"confeti"],[2.32,"confeti"],[2.42,"destellos"]],f(t,e){Qt(t,e,.24,.42,.5),Qt(t,e,.8,.44,.62),Qt(t,e,1.62,.66,1.12),t.vuelta+=2*vu*_t((e-1.64)/.6);let n=d(e,0,.18,3.3,3.7);Hn(t,n),t.hundir+=.2*d(e,.02,.14,.2,.28)+.28*d(e,1.3,1.46,1.56,1.66)+.16*d(e,2.26,2.34,2.36,2.5),t.alaI+=de(e,0,0,.16,-.1,.34,2.75,.62,2.6,.8,.5,1.24,.7,1.46,-.15,1.58,-.15,1.72,2.7,2.24,2.6,2.36,1.3,2.52,2.55,3.2,2.45,3.6,0),t.alaD+=de(e,0,0,.16,-.1,.34,.7,.74,.4,.9,2.75,1.2,2.6,1.46,-.15,1.58,-.15,1.72,2.7,2.24,2.6,2.36,1.1,2.56,2.15,3.25,2.05,3.65,0),t.ladeo+=de(e,.2,0,.36,.16,.66,.1,.92,-.17,1.24,-.1,1.46,0,2.36,0,2.54,-.13,3.2,-.12,3.6,0),t.cabeceo+=de(e,0,0,.14,.16,.3,-.12,1.2,-.08,1.46,.22,1.58,.22,1.7,-.15,2.3,.1,2.5,-.18,3.2,-.16,3.6,0),t.chafado-=.1*d(e,2.44,2.56,3.15,3.5),t.estrella+=de(e,1.56,0,1.72,1,2.36,1,2.52,1.25,2.7,1,3.2,1,3.4,0),t.feliz+=d(e,.26,.32,1.2,1.3),t.boca+=de(e,0,0,.26,.5,1.2,.5,1.46,-.3,1.58,-.3,1.7,.8,3.2,.7,3.6,0),t.ceja+=.13*d(e,.2,.3,1.3,1.44)+.15*d(e,1.6,1.7,3.2,3.6),t.rubor+=d(e,.2,.5,3.3,3.7),t.pieDy+=.24*d(e,2.46,2.58,3.05,3.2),t.pieDz+=.6*d(e,2.46,2.58,3.05,3.2)}},presume:{dur:4,animo:.3,efectos:[[1.34,"pulido"],[2.12,"pulido"],[2.62,"brillo"]],f(t,e){let n=d(e,0,.25,3.45,3.9);t.parpado*=1-n,t.giro=t.giro*(1-n)+de(e,0,0,.2,-.15,.55,.62,2.3,.58,2.62,.3,3.3,.3,3.8,0),t.miraY*=1-n,t.miraX=t.miraX*(1-n)+de(e,2.36,0,2.5,-1,3.2,-1,3.5,0),t.chafado+=de(e,0,0,.2,.12,.5,-.17,2.3,-.14,2.5,-.06,2.7,-.13,3.3,-.1,3.7,0),t.hundir+=.13*d(e,.04,.18,.22,.4),t.cabeceo+=de(e,0,0,.2,.13,.55,-.25,2.3,-.22,2.6,-.1,3.3,-.1,3.7,0),t.frY-=.32*d(e,.85,1.1,2.1,2.4),t.ladeo+=de(e,.9,0,1.15,.12,2.1,.1,2.5,.15,3.3,.13,3.7,0),t.alaI+=de(e,.2,0,.5,.62,3.2,.62,3.7,0),t.alaD+=de(e,.2,0,.5,.5,.85,.5,1.12,3.2,1.36,2.65,1.56,3.2,1.8,2.65,2.1,3.15,2.4,.7,3.25,.7,3.7,0),t.crestaZ+=de(e,1.12,0,1.36,-.2,1.56,.05,1.8,-.22,2.1,.16,2.3,-.06,2.5,0),t.crestaX-=.12*d(e,.3,.5,3.2,3.6),t.feliz+=d(e,.4,.5,2.32,2.42),t.visera+=.34*d(e,2.3,2.42,3.3,3.6),t.bajo+=.3*d(e,2.3,2.42,3.3,3.7),t.boca+=de(e,.2,0,.5,-.35,2.3,-.3,2.55,.45,3.3,.4,3.8,0),t.ceja+=.1*d(e,.3,.5,2.2,2.4)+.15*dn(e,.24,2.6,2.9),t.cejaRot+=.3*d(e,2.3,2.5,3.3,3.7),t.rubor+=.8*d(e,.5,.9,3.4,3.8),t.pieIz+=.55*dn(e,.22,2.62,2.86,3.1),t.pieIy+=.05*dn(e,.22,2.62,2.86,3.1),t.crestaZ+=.07*dn(e,.22,2.62,2.86,3.1)}},guina:{dur:2.3,efectos:[[.6,"guino"]],f(t,e){let n=d(e,0,.2,1.85,2.2);Hn(t,n),t.ladeo+=de(e,0,0,.28,.13,.46,.13,.6,-.27,1.25,-.25,1.6,-.1,1.8,-.1,2.15,0),t.dx+=de(e,.46,0,.62,.16,1.3,.16,1.9,0),t.y+=.13*Rt(e,.48,.2),t.chafado+=de(e,0,0,.28,.09,.46,.11,.58,-.1,.8,-.03,1.3,-.03,1.6,0),t.cabeceo+=de(e,0,0,.3,.12,.46,.12,.6,-.07,1.3,-.05,1.8,0),t.visera+=.34*d(e,.1,.26,.5,.56),t.inclina+=de(e,.4,0,.56,-.2,1.15,-.2,1.4,0),t.feliz+=d(e,.5,.56,1.14,1.24),t.alaD+=de(e,.2,0,.44,-.1,.6,2.55,.78,2.3,1.2,2.3,1.5,.4,1.9,0),t.alaI+=de(e,.3,0,.5,.3,1.3,.35,1.8,0),t.boca+=de(e,0,0,.3,-.3,.48,-.3,.6,.75,1.3,.6,2.1,0),t.cejaRot+=de(e,.1,0,.3,.3,.5,.3,.6,-.2,1.2,-.2,1.5,0),t.ceja+=.06*d(e,.1,.25,.5,.6)+.16*dn(e,.2,1.36,1.6),t.rubor+=.8*d(e,.5,.65,1.8,2.2),t.pieDy+=.16*d(e,.52,.64,1.2,1.4),t.pieDz+=.5*d(e,.52,.64,1.2,1.4)}},aplaude:{dur:3.6,animo:.3,efectos:[...xu.map((t,e)=>[t,e%2?"plasI":"plasD"]),[2.5,"bravo"]],f(t,e){let n=d(e,0,.2,3.1,3.5),i=d(e,.08,.28,2.16,2.32);Hn(t,n);let s=0;for(let[c,h]of xu.entries()){let f=c<3?.15:.1;s=Ws(s,1-_t((_u(e-h)-.02)/f))}let r=d(e,2.24,2.4,3.05,3.45),a=de(e,1.1,2.1,1.3,1.85,2.1,1.85),o=dn(e,.22,1.37,1.83),l=Rt(e,1.6,.22);t.frI+=i,t.frD+=i,t.frY+=i*(.16+.48*s),t.alaI+=-i*(1.42-a*(1-s))+2.6*r,t.alaD+=-i*(1.28-a*.85*(1-s))+2.1*r,t.chafado+=.1*i*s-.05*i*(1-s)-.1*r+.1*d(e,2.12,2.22,2.26,2.34),t.y+=.17*(o+l)+.4*Rt(e,2.3,.36),t.pieIy+=.2*o,t.pieIz+=.5*o,t.pieDy+=.2*l,t.pieDz+=.5*l,t.ladeo+=de(e,.2,0,.4,.12,.58,.1,.74,-.12,.92,-.1,1.08,.12,1.24,.08,1.45,-.13,1.72,.13,1.95,-.12,2.15,0,2.3,0,2.45,.11,3,.1,3.4,0),t.cabeceo+=.1*i*s-.05*i*(1-s)-.14*r,t.feliz+=d(e,1.16,1.24,2.95,3.06),t.pupila+=.12*d(e,.05,.2,1.1,1.2),t.boca+=n*.4+.4*r+.15*i*(1-s),t.rubor+=d(e,.2,.5,3.1,3.5),t.ceja+=n*.1}},cosquillas:{dur:2,animo:.3,efectos:[[.3,"risaD"],[.72,"risaI"]],f(t,e){let n=d(e,0,.1,1.6,1.95),i=d(e,.1,.2,.85,1.25),s=Jt((e-.1)*20);Hn(t,n),t.y+=.3*Rt(e,.01,.24),t.chafado+=-.13*Rt(e,.01,.2)+.1*d(e,.2,.3,1.05,1.25)+.04*i*_u(s)-.06*d(e,1.2,1.3,1.45,1.7),t.ladeo+=de(e,0,0,.12,-.15,.5,-.08,.8,.1,1.1,.08,1.35,-.09,1.6,-.08,1.9,0)+.15*i*s,t.dx+=.07*i*s,t.hundir+=.09*d(e,.18,.3,1.05,1.25),t.cabeceo+=.15*d(e,.16,.3,1.05,1.25)-.06*d(e,1.2,1.3,1.5,1.8);let r=d(e,.1,.22,1.1,1.35);t.frI+=r,t.alaI+=.9*Rt(e,0,.2)-1.2*r,t.frY+=.55*r,t.alaD+=de(e,0,0,.1,1.9,.3,1.6,1,1.5,1.25,.2,1.5,.2,1.9,0)+.5*i*Jt((e-.1)*26),t.pieIy+=.22*i*Ws(0,s),t.pieDy+=.22*i*Ws(0,-s),t.pieIz+=.5*i*Ws(0,s),t.pieDz+=.5*i*Ws(0,-s),t.feliz+=d(e,.02,.07,1.12,1.22),t.boca+=de(e,0,0,.1,.75,1.05,.65,1.25,-.1,1.6,-.1,1.9,0)+.15*i*s,t.rubor+=d(e,.02,.15,1.6,1.95),t.ceja+=.12*d(e,.02,.1,1,1.2)+.15*d(e,1.2,1.3,1.5,1.8),t.bajo+=.3*d(e,1.1,1.2,1.6,1.9)}},asiente:{dur:1.9,efectos:[[.36,"si"]],f(t,e){let n=d(e,0,.15,1.5,1.85);Hn(t,n);let i=de(e,0,0,.17,-.55,.36,1,.46,.95,.64,-.4,.82,.85,.92,.8,1.1,-.12,1.24,.35,1.42,0);t.cabeceo+=.4*i,t.chafado+=.13*i,t.hundir+=.06*Ws(0,i),t.feliz+=d(e,.24,.32,.98,1.08),t.bajo+=n*.3,t.ceja+=de(e,0,0,.15,.14,.36,.04,.64,.14,.82,.04,1.1,.12,1.5,.1,1.8,0),t.boca+=n*.45,t.alaD+=de(e,.1,0,.36,.55,.64,.25,.82,.5,1.1,.1,1.5,0),t.alaI+=de(e,.1,0,.36,.35,.64,.5,.82,.3,1.1,.1,1.5,0),t.crestaX+=.22*i,t.rubor+=.6*d(e,.2,.4,1.5,1.8),t.ladeo+=de(e,.17,0,.36,.09,.5,.08,.82,-.1,.95,-.09,1.2,.06,1.5,.05,1.8,0)}},regala:{dur:6.4,animo:.5,efectos:[[.78,"silba"],[1.02,"silba"],[4.42,"petalos"],[4.86,"amorI"],[5.1,"amorD"],[5.45,"amorI"]],f(t,e){let n=d(e,0,.25,5.8,6.3),i=d(e,2.68,2.8,4.3,4.5),s=d(e,.64,.72,1.14,1.22),r=d(e,1.26,1.36,1.72,1.82),a=d(e,1.86,1.98,2.3,2.44);Hn(t,n),t.giro+=de(e,.08,0,.5,.6,1.2,.62,1.36,.3,1.74,.3,1.94,.6,2.25,.5,2.5,.15,2.8,.4,3.5,.38,3.75,.12,4.3,.12,4.6,0),t.miraX+=de(e,.3,0,.45,1,1.15,1,1.25,-1,1.75,-1,1.85,1,2.3,1,2.45,0,3.45,0,3.6,-.6,4.3,-.6,4.45,0),t.miraY+=de(e,.3,0,.45,1,1.15,1,1.25,0,1.75,0,1.85,-1,2.3,-1,2.45,0),t.ladeo+=de(e,.3,0,.55,-.1,.78,-.15,.96,.02,1.14,-.13,1.32,.16,1.75,.14,1.94,-.24,2.1,.02,2.28,-.22,2.5,0,2.62,0,2.8,-.22,3.5,-.2,3.75,.1,3.92,.02,4.1,.1,4.3,.06,4.55,0,4.8,.15,5.15,.13,5.4,-.13,5.75,-.1,6.1,0),t.cabeceo+=de(e,.3,0,.5,-.2,1.15,-.18,1.32,.1,1.75,.1,1.95,.2,2.3,.2,2.5,-.12,2.66,.2,2.8,-.1,3.5,-.08,3.75,.08,4.3,.08,4.5,-.16,5,-.06,5.8,0),t.hundir+=.06*r+.1*a+.22*d(e,2.52,2.64,2.68,2.78)+.2*d(e,4.44,4.54,4.56,4.64),t.chafado+=de(e,.3,0,.5,-.09,1.15,-.08,1.32,.06,1.78,.06,1.98,.1,2.28,.08,2.5,-.15,2.64,.17,2.8,-.12,3.05,-.02,3.5,0,4.3,0,4.42,-.14,4.55,.1,4.68,-.1,4.9,0),t.y+=.42*Rt(e,4.62,.36),t.alaD+=de(e,.1,0,.4,.3,1.2,.3,1.34,.7,1.74,.65,1.94,.3,2.3,.3,2.62,.1,2.8,1.9,3.62,1.7,3.74,2,3.9,1.65,4.06,2,4.2,1.75,4.42,1.8,4.66,2.7,4.92,2.5,5.12,-1.05,5.75,-1.05,6.15,0),t.frD+=d(e,2.6,2.74,4.42,4.6)+d(e,4.92,5.08,5.75,6.1),t.alaI+=de(e,.5,0,.72,.35,1.2,.35,1.4,-1.2,2.3,-1.3,2.6,-.2,2.82,-1.25,4.3,-1.25,4.48,.3,4.66,2.4,4.9,2.2,5.12,-1.3,5.75,-1.3,6.1,0),t.frI+=d(e,1.18,1.36,2.3,2.55)+d(e,2.6,2.8,4.3,4.45)+d(e,4.9,5.06,5.75,6.05),t.frY+=.34*d(e,1.18,1.36,2.3,2.55)+.3*d(e,2.6,2.8,4.3,4.5)+.6*d(e,4.92,5.1,5.75,6.1),t.pieIz+=.5*dn(e,.2,.74,.98)+.5*a,t.pieIy+=.1*a+.06*dn(e,.22,1.94,2.16),t.parpado+=dn(e,.14,1.44,3.9),t.feliz+=-d(e,2.7,2.78,3.42,3.52)+d(e,1.92,2,2.36,2.44)+d(e,4.6,4.68,5.8,5.92),t.pupila+=.16*d(e,3.45,3.6,4.4,4.6),t.boca+=de(e,.3,0,.5,-.3,1.2,-.35,1.35,-.1,1.8,-.1,1.95,.15,2.4,-.2,2.7,-.5,3.5,-.4,3.7,0,4.3,0,4.5,.1,4.65,.75,5.7,.4,6.2,0),t.o+=.45*s+d(e,4.4,4.46,4.56,4.62),t.ceja+=.12*s+.12*r+.1*d(e,2.7,2.82,5.7,6.1),t.cejaRot+=.2*s-.3*a-.42*d(e,2.7,2.82,4.3,4.42),t.rubor+=d(e,.3,.7,5.8,6.2);let o=.05*i*Jt(e*30)*d(e,2.8,2.9,3.4,3.6);e<2.56?un(t,"Flor",{ala:"D",x:.06,y:.98+.1*r,z:-.85,rz:.3+.12*Jt(e*5),e:1.15*d(e,.22,.46,2.36,2.54)}):un(t,"Flor",{ala:"D",x:.27,y:.36,z:.3,rx:.12,rz:.12+o,e:de(e,2.62,0,2.82,1.55,2.98,1.4,4.3,1.36,4.42,1.5,4.56,0)})}},beso:{dur:4,animo:.5,efectos:[[1.34,"beso"]],f(t,e){let n=d(e,0,.22,3.5,3.95),i=d(e,.55,1.1,1.24,1.32),s=d(e,1.62,1.85,2.6,2.8);Hn(t,n),t.alaD+=de(e,.1,0,.24,.25,.5,-1.62,1.18,-1.56,1.38,1.95,1.6,2.15,2.5,1.95,2.85,-1.2,3.4,-1.2,3.85,0),t.frD+=d(e,.22,.44,1.18,1.3)+d(e,2.62,2.84,3.4,3.8),t.alaI+=de(e,.3,0,.55,.35,1.2,.45,1.36,-.2,2.5,0,2.85,-1.3,3.4,-1.3,3.8,0),t.frI+=d(e,2.5,2.76,3.4,3.75),t.frY+=.4*d(e,.2,.45,1.26,1.5)+.42*d(e,2.55,2.82,3.4,3.8),t.cabeceo+=de(e,.2,0,.5,.1,1.05,-.2,1.24,-.27,1.38,.3,1.62,.24,1.95,-.14,2.55,-.16,2.9,.16,3.4,.12,3.8,0),t.chafado+=de(e,.3,0,.55,.06,1.15,-.1,1.26,-.14,1.38,.14,1.62,.05,1.9,-.07,2.6,-.05,2.85,.11,3.4,.08,3.6,-.04,3.85,0),t.ladeo+=de(e,.1,0,.4,-.1,1.24,-.13,1.4,.1,1.9,.16,2.2,.1,2.55,.19,2.85,-.13,3.15,.1,3.45,-.05,3.8,0),t.giro+=de(e,1.3,0,1.45,-.2,2.55,-.4,2.85,0),t.hundir+=.1*d(e,2.7,2.9,3.4,3.7),t.miraX-=s,t.miraY+=s,t.pieIy+=.16*d(e,.6,.8,1.26,1.36)+.1*dn(e,.24,2.86,3.14),t.pieIz+=.7*d(e,.6,.8,1.26,1.36),t.pieDz+=.45*d(e,2,2.15,2.45,2.6),t.pieDy+=.1*d(e,2,2.15,2.45,2.6),t.feliz+=-d(e,.4,.5,1.5,1.6)+d(e,2.66,2.74,3.5,3.6),t.bajo+=.35*d(e,1.5,1.6,2.6,2.7),t.o+=.45*d(e,.36,.46,1.24,1.3)+1.1*d(e,1.27,1.32,1.74,1.82),t.boca+=de(e,1.7,0,1.9,.3,2.6,.35,2.9,.1,3.4,.1,3.9,0),t.ceja+=.12*d(e,.05,.18,.4,.55)+.07*i+.13*d(e,1.6,1.8,3.4,3.8),t.cejaRot+=-.2*i+.2*s-.2*d(e,2.7,2.9,3.4,3.8),t.rubor+=d(e,.5,.9,3.5,3.9)}},abrazo:{dur:4.9,animo:.6,efectos:[[1.72,"amorD"],[2.1,"amorI"],[2.92,"apreton"],[3.75,"suspiro"]],f(t,e){let n=d(e,0,.22,4.4,4.8),i=d(e,1.42,1.62,3.4,3.7),s=d(e,.4,.52,1.36,1.46);Hn(t,n);let r=dn(e,.22,.74,1),a=dn(e,.2,2.02,2.24,2.46),o=d(e,2.62,2.76,2.8,2.9),l=d(e,2.82,2.94,3.3,3.44);t.alaI+=de(e,.05,0,.34,-.25,.5,2.15,.7,1.95,1.32,2.05,1.66,-1.38,3.36,-1.38,3.7,1.2,3.95,.6,4.3,.35,4.75,0)-.45*r+.62*a+.4*o,t.alaD+=de(e,.05,0,.34,-.25,.54,1.75,.74,1.55,1.36,1.7,1.72,-1.24,3.36,-1.26,3.7,.8,3.95,.35,4.3,.25,4.75,0)-.35*r+.5*o,t.frI+=i,t.frD+=i,t.frY+=i*(.42-.08*l),t.cabeceo+=de(e,0,0,.34,.14,.52,-.24,1.3,-.27,1.62,.32,1.85,.2,2.6,.18,2.76,0,2.94,.15,3.32,.13,3.62,-.16,4.1,-.1,4.7,0),t.chafado+=de(e,0,0,.16,-.06,.34,.14,.5,-.16,.7,-.08,1.28,-.1,1.42,-.14,1.66,.16,1.85,.08,2.6,.07,2.76,-.08,2.94,.26,3.32,.23,3.56,-.13,3.9,-.02,4.7,0)+.05*a,t.hundir+=.14*d(e,.16,.3,.36,.46)+de(e,1.5,0,1.7,.1,2.6,.08,2.76,0,2.94,.04,3.32,.04,3.54,0),t.y+=.16*Rt(e,.4,.24)+.22*Rt(e,1.36,.28)+.12*Rt(e,3.46,.28),t.ladeo+=de(e,.4,0,.56,-.07,1.3,-.05,1.7,.05,1.96,.16,2.55,.13,2.78,0,2.96,-.12,3.3,-.16,3.62,.1,4.15,.12,4.7,0)+.03*l*Jt((e-2.9)*32),t.pieIy+=.2*Rt(e,.74,.22)+.2*d(e,1.86,2,2.5,2.7),t.pieIz+=.75*d(e,1.86,2,2.5,2.7),t.pieDy+=.2*Rt(e,1,.22)+.12*l,t.pieDz+=.6*l,t.feliz+=d(e,1.52,1.6,3.5,3.6)+d(e,3.98,4.06,4.5,4.6),t.pupila+=.16*d(e,.02,.14,1.4,1.55)+.14*d(e,3.5,3.6,3.9,4),t.rubor+=d(e,.4,.8,4.4,4.8),t.o+=.8*d(e,.04,.1,.3,.36)+.4*d(e,2.64,2.7,2.82,2.88),t.boca+=.85*s+de(e,1.5,0,1.75,-.1,2.9,-.1,3.34,-.2,3.6,.55,4.2,.4,4.7,0),t.ceja+=.14*d(e,.03,.12,1.4,1.6)+.1*d(e,1.6,1.8,4.2,4.7),t.cejaRot-=.26*d(e,1.6,1.9,3.4,3.7)+.12*l,t.crestaZ+=.1*d(e,3.5,3.56,3.62,3.9)*Jt((e-3.5)*34)}},emociona:{dur:6,animo:.5,efectos:[[2.3,"lagrimas"],[2.62,"lagrimas"],[3,"lagrimas"],[3.36,"lagrimas"],[4.52,"chispita"],[4.7,"suspiro"]],f(t,e){let n=d(e,0,.25,5.4,5.9),i=d(e,.8,1.05,1.9,2.05),s=d(e,2.05,2.25,4.1,4.35),r=dn(e,.24,2.55,2.95,3.3),a=d(e,.98,1.1,1.6,1.74),o=d(e,1.64,1.74,2.02,2.08);Hn(t,n),t.o+=d(e,.06,.14,.56,.66),t.ceja+=.13*d(e,.05,.15,5.2,5.8),t.cejaRot-=de(e,.4,0,.7,.45,4.1,.5,4.45,.15,5.6,0),t.pupila+=.2*d(e,.06,.2,5.2,5.7)+.035*i*Jt(e*19),t.alaI+=de(e,.2,0,.36,.3,.62,-1.12,1.95,-1.12,2.2,-1.3,4.1,-1.3,4.4,-1.12,4.9,-1.1,5.6,0),t.frI+=d(e,.34,.56,4.9,5.5),t.alaD+=de(e,.85,0,1.06,2.75,1.62,2.75,1.86,.3,2.2,-1.18,3.45,-1.18,3.68,-1.72,3.86,-1.3,4.04,-1.7,4.25,-1.1,4.5,.15,5.4,0)+.5*a*Jt((e-1.02)*25),t.frD+=.85*a+d(e,1.94,2.14,4.24,4.5),t.crestaZ-=.13*a*(1+Jt((e-1.1)*25)),t.frY+=de(e,.34,0,.56,.36,.9,.36,1.08,.22,1.62,.22,2.15,.42,3.45,.42,3.68,.26,4.15,.26,4.45,.34,4.9,.34,5.5,0),t.cabeceo+=de(e,0,0,.15,-.1,.6,-.04,.95,-.2,1.6,-.2,1.8,.06,1.98,.02,2.2,.2,3.4,.17,3.8,.05,4.2,.02,4.5,-.1,5.2,-.06,5.8,0)+.1*r,t.miraY+=i-1.4*o,t.miraX+=.4*i,t.chafado+=de(e,0,0,.15,-.1,.5,-.03,.95,-.09,1.6,-.1,1.82,.06,1.98,-.08,2.16,.15,3.4,.1,4.2,.02,4.45,-.09,5,-.02,5.8,0)-.13*r,t.hundir+=.16*d(e,1.95,2.2,3.6,4.1)-.05*r,t.y+=.07*r,t.ladeo+=de(e,.4,0,.7,.08,1,-.08,1.6,-.08,1.82,.05,2,.05,2.2,-.1,2.8,-.06,3.4,-.12,3.75,.07,4.2,.06,4.5,.15,5.2,.13,5.8,0),t.pieIz+=.4*d(e,2.1,2.3,4,4.3),t.pieDz-=.1*d(e,2.1,2.3,4,4.3),t.bajo+=.42*d(e,.6,.9,5.2,5.7)+.06*i*Jt(e*21),t.feliz+=d(e,2.12,2.24,4.24,4.36),t.rubor+=d(e,.5,1,5.4,5.9),t.triste+=o,vi(t,e,.7*o),t.boca+=de(e,.5,0,.8,-.42,1.9,-.42,2.15,.3,3.5,.3,4.3,.2,4.5,.55,5.2,.45,5.8,0)+.2*(i+s*.8)*Jt(e*19)+.25*r,t.gota1=e<2.95?oc(e,1.95,2.8):oc(e,2.98,3.7),t.gota2=oc(e,2.45,3.4)}},chocala:{dur:3.7,animo:.5,efectos:[[1.16,"impacto"],[1.18,"zas"]],f(t,e){let n=d(e,0,.2,3.2,3.6),i=d(e,.34,.56,1.04,1.12),s=d(e,1.06,1.14,1.66,1.9),r=d(e,1.78,1.92,2.5,2.62),a=d(e,1.8,1.9,2.25,2.52);Hn(t,n),t.giro+=de(e,.28,0,.6,.5,1.02,.54,1.12,-.5,1.25,-.24,1.66,-.22,2,.12,2.5,.12,2.8,0),t.alaI+=de(e,.05,0,.22,1.3,.32,1.2,.56,2.35,1.03,2.5,1.14,2.1,1.7,2,1.95,1.5,2.45,1.45,2.6,.5,2.8,2.75,3.15,2.6,3.55,0)+.16*d(e,.6,.66,.9,1)*Jt((e-.6)*24)+.7*a*Jt((e-1.8)*25),t.frI+=d(e,1.05,1.13,1.8,2),t.alaD+=de(e,.3,0,.56,1.45,1.03,1.6,1.14,.15,1.7,.35,2.1,.1,2.5,.1,2.62,-.1,2.82,.8,3.15,.7,3.55,0),t.frD+=.6*i,t.ladeo+=de(e,0,0,.22,-.08,.56,.13,1.03,.16,1.14,-.17,1.66,-.16,1.95,-.1,2.5,-.1,2.82,.13,3.15,.1,3.55,0)+.04*a*Jt((e-1.8)*25+1.5),t.hundir+=.03*i+.2*d(e,2.5,2.6,2.64,2.72),t.chafado+=.13*i-.09*d(e,1.06,1.14,1.2,1.4)+.1*d(e,1.5,1.56,1.6,1.8)+.12*d(e,2.5,2.6,2.64,2.72)-.1*d(e,2.7,2.8,3.1,3.5),t.y+=.34*de(e,1.06,0,1.18,1,1.32,.9,1.52,0)+.4*Rt(e,2.68,.34),t.cabeceo+=.08*i+.08*s-.12*d(e,2.7,2.82,3.1,3.5),vi(t,e,1.2*d(e,1.15,1.17,1.24,1.42)),t.pieDy+=.2*d(e,1.08,1.16,1.4,1.54),t.pieDz+=.8*d(e,1.08,1.16,1.4,1.54),t.pieIy+=.12*d(e,.5,.62,.98,1.08),t.pieIz+=.5*d(e,.5,.62,.98,1.08),t.miraX+=r+.9*d(e,.4,.56,.74,.82)-.5*d(e,.82,.9,1.02,1.1),t.miraY+=.7*r,t.visera+=.36*i,t.pupila+=.16*d(e,1.08,1.14,1.28,1.36),t.feliz+=d(e,1.3,1.37,1.66,1.76)+d(e,2.6,2.68,3.2,3.32),t.boca+=de(e,0,0,.2,.3,.5,-.25,1.03,-.3,1.13,1.05,1.66,.8,1.9,-.15,2.5,-.1,2.78,.8,3.15,.6,3.55,0),t.o+=.7*d(e,1.84,1.92,2.36,2.46),t.ceja+=.14*d(e,.04,.16,.32,.46)+.15*d(e,1.08,1.14,3.1,3.5),t.cejaRot+=.28*i-.32*r,t.rubor+=.9*d(e,1.2,1.4,3.2,3.6)}}},Sg={lagrima:["M12 1C16 8 19 11.500 19 15.500a7 7 0 0 1-14 0C5 11.500 8 8 12 1z","#45aef0"],lustre:["M12 0c1 8 4 11 12 12-8 1-11 4-12 12-1-8-4-11-12-12 8-1 11-4 12-12z","#fff1b8"],impacto:["M12.0 0.0L14.6 4.9L18.5 4.3L18.6 8.2L23.8 9.9L19.5 13.3L20.7 17.0L16.9 17.8L16.1 23.3L12.0 19.6L8.6 21.5L7.1 17.8L1.6 18.0L4.5 13.3L2.1 10.2L5.4 8.2L4.3 2.8L9.4 4.9zM12.0 4.0L10.2 7.1L6.9 5.9L7.5 9.4L5.4 10.8L6.9 12.9L5.1 16.0L8.7 16.0L9.7 18.3L12.0 17.2L14.7 19.5L15.3 16.0L17.8 15.4L17.1 12.9L19.9 10.6L16.5 9.4L16.3 6.9L13.8 7.1z","#ffb800"]},Ir=(t,e,n,i,s,r,a,o="#ff8412")=>{let l=r<0?-1:1;t(e,n,i,s,[[0,-.2*l,-.12,.3,0],[1,0,.06,1.2,r],[1,.03*l,.05,1,r*.7],[1,.06*l,.08,1,r],[0,.12*l,.28,.9,r*1.3]],a,`color:${o}`)},bg={flechazo:({suelta:t})=>{for(let[e,n,i]of[[-1.5,.7,.42],[-.95,1.35,.3],[.1,1.6,.5],[1.1,1.25,.34],[1.6,.6,.46]])t("corazon",-i/2,2.1,i,[[0,0,0,.2],[1,e*.8,n*.75,1.15,e*10],[1,e,n,1,e*14],[0,e*1.08,n+.35,.8,e*5]],1100)},amorI:({suelta:t,q:e})=>t("corazon",-1.35,2,.4+e*.25,[[0,.2,-.1,.3,0],[1,-.1,.35,1.1,-18],[1,.1,.8,1,12],[0,-.1,1.35,.8,-10]],1500),amorD:({suelta:t,q:e})=>t("corazon",.95,2,.4-e*.25,[[0,-.2,-.1,.3,0],[1,.1,.35,1.1,18],[1,-.1,.8,1,-12],[0,.1,1.35,.8,10]],1500),apreton:({suelta:t})=>{for(let[e,n,i,s,r]of[[-1,.75,.7,.46,25],[1,.8,.5,.4,25],[-1,.95,.05,.3,50],[1,.95,.95,.32,15],[1,.6,1.35,.5,8],[-1,.5,1.5,.34,8]])t("corazon",e*1.05-s/2,1.3,s,[[0,-.3*e,0,.2,0],[1,e*n*.7,i*.75,1.2,e*r],[1,e*n,i,1,e*r*.6],[0,e*n*1.1,i+.45,.8,e*r]],1250)},silba:({suelta:t,q:e})=>t("nota",.8,1.5+e,.4,[[0,0,0,.3,-10],[1,.35,.35,1.1,14],[1,.5,.75,1,-10],[0,.8,1.15,.8,12]],900),suspiro:({suelta:t})=>t("corazon",.5,1.2,.36,[[0,0,0,.2],[1,.35,.35,1,14],[1,.1,.95,1.1,-12],[0,.4,1.7,1.2,10]],1500),destellos:({suelta:t})=>{for(let[e,n,i]of[[-1.75,2.9,.5],[1.5,3.1,.62],[1.75,1.2,.36]])t("brillo",e-i/2,n,i,[[0,0,0,0],[1,0,0,1.1,30],[1,0,0,.8,60],[0,0,0,0,110]],800)},pulido:({suelta:t})=>t("lustre",-.98,3.3,.62,[[0,0,0,0],[1,0,.05,1.15,30],[1,0,.05,.9,50],[0,0,.1,0,110]],650),guino:({suelta:t})=>t("brillo",.5,1.75,.6,[[0,0,0,.1],[1,.55,.3,1.15,60],[1,.8,.42,.9,110],[0,1,.5,0,170]],850),risaI:({suelta:t,q:e})=>Ir(t,"ja",-1.95,2.5+e,.44,-14,800),risaD:({suelta:t,q:e})=>Ir(t,"ja",1.2,2.5+e,.44,14,800),plasI:({suelta:t,q:e})=>Ir(t,"plas",1.22,2.5+e*1.3,.4,12,560),plasD:({suelta:t,q:e})=>Ir(t,"plas",-2.2,2.5+e*1.3,.4,-12,560),zas:({suelta:t})=>Ir(t,"\xA1plas!",1.02,3.62,.46,9,950),bravo:({suelta:t})=>kt(t,"\xA1bravo!","#ff8412",-.85,4.25,.46,900),si:({suelta:t})=>kt(t,"\xA1s\xED!","#2fb67c",1.15,2.5,.46,1e3),petalos:({suelta:t,u:e})=>{for(let n=0;n<7;n++){let i=n*.9,s=1.1*ac(i),r=.8*Jt(i),a=n%2;t(a?"corazon":"",-1.2,2.1,a?.36:.2,[[0,0,0,.3],[1,s*.8,r*.8+.3,1.1,n*40],[1,s,r+.3,1,n*60],[0,s*1.2,r-.2,.8,n*90]],1100+n*60,a?"":`width:${e*.2}px;height:${e*.26}px;border-radius:50% 50% 50% 10%;background:#ff6f91`)}},beso:({suelta:t})=>{kt(t,"\xA1mua!","#ff3b62",.85,2.75,.46,1100),t("corazon",-.25,.78,.5,[[0,0,0,.3],[1,-.65,.2,1,-14],[1,-1.3,.75,1.35,12],[1,-1.35,1.6,1.55,-8],[0,-1,2.7,1.6,10]],2200);for(let e=1;e<4;e++)t("corazon",-.1,.85,.24,[[0,0,0,0],[0,-.2*e,.1,.4],[.9,-.95,.3+.1*e,1,e*20],[0,-1.2+.15*e,1.1,.7]],1200+e*200)},impacto:({suelta:t})=>{t("impacto",.72,2.9,1.75,[[0,0,0,.3],[1,0,0,1.1,8],[1,0,0,1,10],[1,0,0,1.02,11],[0,0,0,1.35,18]],620);for(let e=0;e<5;e++){let n=-.5+e*.55;t("estrella",1.4,2.2,.26,[[0,0,0,.3],[1,.9*ac(n),.9*Jt(n),1,40*e],[0,1.4*ac(n),1.4*Jt(n)-.25,.6,90*e]],800)}},lagrimas:({suelta:t,q:e})=>{for(let n of[-1,1]){let i=n*(.75+e*.6);t("lagrima",n*.55-.16,1.18,.32,[[0,0,0,.3,-n*30],[1,i*.55,.34,1,-n*60],[1,i*.95,.1,1,-n*140],[0,i*1.25,-.95,.8,-n*175]],850)}},chispita:({suelta:t})=>t("brillo",.3,1.95,.42,[[0,0,0,0],[1,.05,.05,1.1,45],[0,.08,.08,0,130]],700)},Ag=["guina","guina","presume","rie","enamora","aplaude","beso","regala","abrazo","chocala"],Tg=[[/\b(gracias|thanks)[\s!.,]$|\bte quiero( mucho| un mont[oó]n)?[!.]$/i,"enamora"],[/\bja(ja)+[\s!.,]$/i,"rie"],[/\babrazos?[\s!.]$/i,"abrazo"],[/\bbes(o|os|itos?)[\s!.]$/i,"beso"],[/\b(bravo|enhorabuena|felicidades)[\s!.,]$/i,"aplaude"],[/\bch[oó]cala[\s!.]$/i,"chocala"]];var uc={};Zs(uc,{EFECTOS:()=>Lg,ESPONTANEOS:()=>Dg,FORMAS:()=>Pg,GESTOS:()=>Ig,NOMBRES:()=>Cg,PALABRAS:()=>Ng,TITULO:()=>Rg});var{sin:Ze,cos:Do,asin:Eg,PI:vn,max:qt,hypot:wg}=Math,Rg="Emociones",Cg={preocupa:"Preocuparse",llora:"Llorar",asusta:"Asustarse",verguenza:"Avergonzarse",niega:"Decir que no",enfada:"Enfadarse",sorprende:"Sorprenderse",marea:"Marearse",piensa:"Pensar",curiosea:"Curiosear",sospecha:"Sospechar",ruega:"Rogar",suspira:"Suspirar",idea:"Tener una idea",aburre:"Aburrirse"},xn=(t,e)=>{for(let n of["giro","miraX","miraY","cabeceo","parpado"])t[n]*=1-e},Un=(t,...e)=>{let n=0,i=0;for(let[s,r,a=.2]of e)n+=(r-i)*_t((t-s)/a),i=r;return n},hs=(t,e,n=0)=>{t.miraX+=e,t.miraY+=n,t.pupila-=Math.min(.24,.085*wg(e,n))},dt=(t,e,n=.17)=>d(t,e,e+.06,e+n-.07,e+n),yn=(t,e,n=.25)=>d(t,e,e+.06,e+.07,e+n),Pi=(t,e,n)=>t>e&&t<e+n?(t-e)/n:-1,cc=(t,e,n,i,s=.34)=>{let r=d(e,n-.24,n-.1,n-.06,n);t[`pie${i}y`]+=s*r,t[`pie${i}z`]+=.45*r,t.ladeo+=(i==="I"?1:-1)*.1*r,t.chafado+=.13*yn(e,n-.02,.24)-.04*r},yu=2.16,Ig={preocupa:{dur:4.4,animo:-.4,f(t,e){let n=d(e,.25,.55,3.8,4.3),i=Ze(e*15)*(d(e,.75,.9,1.5,1.65)+d(e,3,3.1,3.6,3.75));xn(t,d(e,0,.12,4,4.4)),hs(t,Un(e,[0,2.4,.13],[.34,0],[1,-2.6],[1.7,2.8,.16],[2.5,0]),Un(e,[1,.5],[2.5,-.3],[3.8,0])),t.giro+=Un(e,[.28,-.15,.3],[1.72,.1,.3],[2.55,-.15,.35],[3.8,0,.4]),t.ladeo+=Un(e,[.28,-.13,.25],[1.72,.1,.3],[2.55,-.13,.3],[3.8,0,.4]),t.ceja+=.07*d(e,0,.12,3.8,4.2),t.cejaRot-=n*(.52+.14*yn(e,2.8,.4)),t.triste+=n,t.pupila+=.07*n,Nn(t,n,1.5+.11*i,1.5-.11*i,.72),t.hundir+=n*.1,t.crestaX+=n*.22,t.pieIz-=n*.1,t.pieDz-=n*.1,t.chafado+=-.07*d(e,0,.1,.2,.35)+.12*yn(e,2.8,.3)-.07*d(e,3,3.12,3.15,3.4),t.parpado+=dt(e,1.7)+dt(e,2.8,.3)+dt(e,3.4),t.sudor=qt(Pi(e,.8,1.3),Pi(e,2.3,1.4))}},llora:{dur:5.4,animo:-.9,efectos:[[1.4,"animoLlanto"],[1.62,"animoLlanto"],[1.84,"animoLlanto"],[2.06,"animoLlanto"],[2.28,"animoLlanto"],[2.5,"animoLlanto"],[2.72,"animoLlanto"]],f(t,e){let n=d(e,.1,.45,4.7,5.3),i=d(e,1.25,1.4,2.85,3),s=yn(e,3.2,.3)+.8*yn(e,3.65,.3),r=d(e,3.95,4.15,4.6,4.85),a=.5+.5*Ze((e-1.3)*2*vn/.5);xn(t,n),t.triste+=d(e,.1,.45,5.3,5.39)*(1-i),t.boca-=.45*n,t.o+=i*(1.35+.55*a),t.cejaRot-=n*.55,t.ceja+=n*(.06-.01*i),t.pupila+=.1*d(e,.3,.6,1.1,1.25),t.bajo+=.35*d(e,.4,.7,1.1,1.3)+.3*d(e,3,3.1,4.7,5),t.parpado+=.34*d(e,2.95,3.05,4.7,5.1)+.5*s,t.feliz+=i,vi(t,e,.55*d(e,.55,.7,1.05,1.2)),t.chafado+=-.13*d(e,1.05,1.22,1.24,1.4)+i*.09*a-.1*s+.05*n,t.y+=.1*s,t.hundir+=n*.13-.1*i,t.cabeceo+=n*.13-i*.3,t.ladeo+=i*.07*Ze((e-1.3)*2*vn)+.1*r-.04*n,t.crestaX+=n*.35-i*.3,t.alaI+=i*(.75+.3*a)+.3*s,t.alaD+=i*(.75-.3*a)+.3*s,t.frI+=r,t.alaI-=r*(1.62+.16*Ze(e*20)),t.miraX-=r,t.rubor+=d(e,1.3,1.8,4.6,5.3),t.pieIz-=n*.12,t.pieDz+=i*.25*a,t.gota1=qt(Pi(e,.8,.7),Pi(e,3.05,.9),Pi(e,3.95,.7)),t.gota2=qt(Pi(e,1,.6),Pi(e,3.4,.9))}},asusta:{dur:3.8,animo:-.3,efectos:[[.12,"animoSusto"],[3.05,"animoSoplo"]],f(t,e){Qt(t,e,.17,.3,.6);let n=d(e,.12,.2,2.75,3.05),i=d(e,.12,.24,.6,.75),s=d(e,.66,.78,2.7,3),r=d(e,2.95,3.1,3.35,3.7);xn(t,d(e,.04,.16,3.3,3.8)),t.pupila-=.48*n,t.ceja+=.08*n,t.cejaRot-=.55*s+.1*i,t.o+=1.2*i+.5*r,t.triste+=d(e,.7,.74,2.96,3.02),t.boca-=.5*d(e,.6,.8,3.35,3.6),t.chafado-=.06*i,t.crestaX-=.3*i,t.crestaX+=.3*s,t.alaI+=2*i,t.alaD+=2.3*i,Nn(t,s,1.42,1.3,.3),t.hundir+=.2*s+.08*r,t.chafado+=.07*s+.09*r,t.dx+=.14*Un(e,[.17,1,.3],[2.9,0,.5]),vi(t,e,1.1*(d(e,.72,.8,1.05,1.25)+.6*d(e,1.6,1.65,1.8,1.95)));let a=Un(e,[1.2,3,.14],[1.72,-3,.26],[2.3,0,.2]);t.miraX+=a,t.miraY+=.3*Math.abs(a),t.giro+=.09*a,t.ladeo-=.03*a,t.parpado+=dt(e,2.36)+dt(e,2.6)+.75*r,t.sudor=qt(Pi(e,.85,1),Pi(e,1.9,.95)),t.cabeceo+=.12*r,t.pieIz+=.4*i}},verguenza:{dur:5,f(t,e){let n=d(e,.25,.5,3.2,3.5),i=d(e,1.4,1.62,2.2,2.28),s=d(e,3.3,3.6,4.5,4.9),r=(e-3.5)*2*vn/.55;xn(t,d(e,0,.25,4.6,5)),t.rubor+=1.1*d(e,0,.25,4.7,5),t.giro+=Un(e,[.1,-.34,.3],[1.4,-.08],[2.2,-.42,.12],[3.3,-.36,.3],[4.5,0,.4]),Nn(t,n,1.68-.62*i,1.5+.52*i,.02),t.hundir+=n*.14,t.ladeo+=-.12*n+.2*i-.1*s,t.cejaRot-=.45*n+.25*s,t.ceja+=.06*n+.08*i,t.chafado+=.06*n+.1*yn(e,2.22,.3),hs(t,1.6*i-2.6*s*(1-d(e,4,4.15,4.45,4.6)),.6*s),t.ladeo+=.06*Ze((e-2.4)*19)*d(e,2.35,2.45,2.8,3.1),t.boca-=.35*n+.1*s,t.bajo+=.4*s,t.parpado+=d(e,.28,.4,3.22,3.36)*(1-d(e,1.42,1.54,2.2,2.26))+dt(e,1.8,.14)+dt(e,4.05),t.pieIz+=.15*n,t.pieDz+=s*(.42+.4*Do(r)),t.pieDy+=s*(.1+.09*Ze(r)),t.alaI+=.25*s,t.crestaX+=.2*n}},niega:{dur:3.1,animo:-.2,efectos:[[.34,"animoNoI"],[.78,"animoNoD"],[1.9,"animoNo"]],f(t,e){let n=d(e,.08,.28,2.6,3),i=d(e,.2,.34,1.45,1.75),s=(e-.24)*2*vn/.42,r=d(e,1.62,1.8,2.6,2.9);xn(t,n),t.vuelta+=i*(.52-.12*e)*Ze(s),t.ladeo+=.07*i*Ze(s+.8)+.11*r,t.triste+=n,t.parpado+=i,t.feliz-=i,t.cejaRot+=.42*r-.25*i,t.ceja+=.06*r-.03*i,t.alaI+=.5*n+1.65*d(e,1.45,1.75,2.6,2.9)-.35*i*Ze(s-.6)-.62*d(e,1.86,1.94,2.5,2.6)*Ze((e-1.86)*2*vn/.34),t.alaD+=n*.5,t.cabeceo+=-.1*i+.15*r,t.chafado-=.06*n,t.crestaZ+=.16*i*Ze(s-1),t.visera+=.36*d(e,1.5,1.6,2.6,2.8),t.pieDz+=.25*d(e,1.84,1.9,1.94,2.02)}},enfada:{dur:5,animo:-.8,efectos:[[1.12,"animoHumo"],[1.5,"animoHumo"],[1.82,"animoHumo"],[2.2,"animoBufido"]],f(t,e){let n=d(e,.1,.35,4.35,4.8),i=d(e,.3,.85,.95,1.1),s=yn(e,2.18,.5),r=d(e,2.95,3.2,4.25,4.6),a=d(e,3.5,3.62,4.2,4.4);xn(t,n),t.giro+=-.3*n*(1-r)+.62*r,t.cejaV+=1.5*d(e,.1,.35,4.4,4.6),t.visera+=n*(.36+.08*i)-.08*a,t.triste+=d(e,.1,.35,4.85,4.99),t.boca-=.5*n,t.feliz-=r*(1-a),t.rubor+=d(e,.4,.9,3,3.6),t.alaI+=n*.62+.3*i+.5*s,t.alaD+=n*.5+.3*i+.5*s,t.frY-=.1*n,t.chafado+=-.15*i+.09*s+.03*n,t.crestaX-=.22*i,t.cabeceo+=n*.1-.1*i+.1*s-.3*r,t.pupila-=.06*n,cc(t,e,1.12,"D"),cc(t,e,1.5,"I"),cc(t,e,1.82,"D",.4),t.ladeo+=.08*r,t.parpado+=r*(1-a)+dt(e,3.95),t.miraX-=2.6*a,t.miraY+=.8*a-.4*n*(1-r),t.pupila-=.14*a,t.crestaZ+=.09*Ze(e*34)*d(e,.7,.85,.95,1.1)}},sorprende:{dur:2.9,efectos:[[.24,"animoAsombro"]],f(t,e){Qt(t,e,.17,.38,.62);let n=d(e,.1,.22,1.35,1.6),i=d(e,1.5,1.7,2.4,2.75);xn(t,d(e,0,.12,2.4,2.9)),t.o+=1.25*n,t.ceja+=n*.09+.07*i,t.cejaRot+=.12*n,t.pupila+=-.42*n+.1*i,t.alaI+=n*(1.75+.5*d(e,.16,.24,.5,.62)),t.alaD+=n*(2.35+.3*d(e,.16,.24,.5,.62)),t.chafado+=-.11*n-.03*i,t.crestaX-=.28*n,t.ladeo+=-.07*n+.12*i,t.parpado+=dt(e,.98)+dt(e,1.2)+dt(e,2.1),t.boca+=.55*i,t.rubor+=.7*i,t.cabeceo+=.17*i-.06*n,t.bajo+=.2*i,t.pieIz+=.3*d(e,.2,.26,.5,.56),t.alaI+=.5*i,t.alaD+=.15*i}},marea:{dur:5.6,efectos:[[1.75,"estrellas"],[2.75,"estrellas"],[3.75,"estrellas"]],f(t,e){t.vuelta+=-.45*d(e,0,.22,.24,.5)+6*vn*_t((e-.25)/1.35);let n=d(e,.3,.5,1.35,1.6),i=d(e,1.35,1.6,2.95,3.2),s=(e-1.4)*2*vn/.95,r=d(e,3.05,3.2,4.7,5),a=d(e,4.1,4.2,4.55,4.7);xn(t,d(e,0,.2,5,5.6)),t.alaI+=1.75*n+i*(.9+.5*Ze(s))+.5*r,t.alaD+=1.55*n+i*(.9-.5*Ze(s))+.35*r,t.espiral+=d(e,1.3,1.5,4.05,4.2),t.chafado+=-.08*n+.17*yn(e,3.14,.35),t.hundir+=.06*n+.11*r,t.chafado+=.1*r,t.ladeo+=i*.23*Ze(s)+.09*r*Ze((e-3.2)*4)*(1-a)+.1*a*Ze((e-4.1)*40),t.cabeceo+=i*.13*Do(s)-.12*r,t.dx+=i*.26*Ze(s-.5),t.o+=i+.7*r*(1-a),t.boca-=.45*a,t.cejaRot-=.35*qt(i,r),t.ceja+=.07*qt(i,r),t.crestaZ+=i*.2*Ze(s-1)-.2*n,t.pieIy+=i*.15*qt(0,Ze(s)),t.pieDy+=i*.15*qt(0,-Ze(s)),t.pieIz+=.5*r+.5*yn(e,3.16,.4),t.pieDz+=.3*r+.5*yn(e,3.24,.4),t.parpado+=a+dt(e,4.85)+dt(e,5.08),t.rubor+=.7*d(e,4.6,4.8,5.2,5.5)}},piensa:{dur:6.2,bucle:[.7,5.5],efectos:[[.95,"animoPuntos"],[3.05,"?"]],f(t,e){let n=d(e,0,.45,5.6,6.15),i=Un(e,[0,1,.4],[2.45,-1,.3],[4.95,1,.35],[5.6,0,.5]),s=d(e,4.2,4.3,4.8,4.95),r=d(e,1.15,1.25,2.2,2.35),a=d(e,3.3,3.4,4,4.1);xn(t,n),hs(t,2.5*i*(1-s),2.3*n*(1-s)),t.giro+=.26*i,t.vuelta+=.16*s*Ze((e-4.2)*2*vn/.25),t.ladeo-=.13*i,t.cabeceo+=-.08*n+.16*s,t.frI+=n,t.frY+=.2*n,t.alaI-=n*(.8+.1*i+.1*Ze((e-.7)*2*vn/1.2)*(1-a)*(1-s)+.16*a*Ze((e-3.3)*2*vn/.25)),t.alaD+=.28*n+.25*s,t.cejaRot+=.3*i,t.ceja+=n*.1-.1*s,t.boca-=n*.5,t.visera+=.3*d(e,3.2,3.4,4,4.2),t.pieDz+=.42*r*qt(0,Ze((e-1.15)*2*vn/.3)),t.parpado+=dt(e,2.42)+s+dt(e,1.6),t.bajo+=.3*d(e,3.2,3.4,4,4.2),t.crestaZ-=.06*i}},curiosea:{dur:3.6,efectos:[[.42,"animoDuda"]],f(t,e){let n=Un(e,[.14,1,.2],[1.2,-1,.2],[2.05,0,.22]),i=d(e,2.05,2.25,2.95,3.3),s=d(e,.1,.3,2.95,3.4);xn(t,d(e,0,.15,3,3.6)),t.ladeo-=.25*n,t.giro+=.24*n,t.miraX+=1.3*n,t.miraY+=.5*Math.abs(n),t.cejaRot+=.34*n,t.ceja+=.07*s,t.pupila+=.02*s+.08*i,t.boca+=-.4*s*(1-i)+.1*i,t.crestaZ+=.1*n,t.pieDy+=.16*qt(0,n),t.pieDz+=.3*qt(0,n),t.pieIy+=.16*qt(0,-n),t.pieIz+=.3*qt(0,-n),t.alaD+=.5*qt(0,n)+.75*i,t.alaI+=.5*qt(0,-n)+.6*i,t.chafado+=-.07*s+.09*d(e,.02,.1,.12,.24)+.08*yn(e,1.13,.2),t.cabeceo+=.27*i,t.hundir+=.08*i,t.parpado+=dt(e,.06)+dt(e,1.2)+dt(e,2.5)+dt(e,2.72),t.frY-=.08*i}},sospecha:{dur:5.4,efectos:[[3.45,"animoMmm"]],f(t,e){let n=d(e,.1,.45,4.5,4.9),i=Un(e,[.5,1,.5],[1.75,-1,.8],[3.15,0,.16]),s=d(e,3.12,3.3,4.3,4.6),r=d(e,1.75,1.85,2.4,2.55),a=(e-1.75)*2*vn/.36;xn(t,d(e,0,.3,4.7,5.3)),t.parpado+=n*(.36+.05*s)+dt(e,4.5)+dt(e,4.75),t.bajo+=n*(.62+.08*s),t.inclina+=.16*i-.2*s,hs(t,2.8*i,.5*n),t.pupila-=.06*n,t.giro+=.5*i,t.ladeo+=-.09*i+.14*s,t.cabeceo+=.16*n+.15*s,t.dx+=.22*i,t.cejaRot+=.5*i+.45*s,t.ceja+=-.01*n+.1*s,t.boca-=.55*n,t.hundir+=.1*n-.06*s,t.frY+=.2*s,t.pieIy+=.13*r*qt(0,Ze(a)),t.pieDy+=.13*r*qt(0,-Ze(a)),t.chafado+=.05*yn(e,3.2,.25),t.crestaX+=.15*n,t.alaI+=.3*n,t.alaD+=.3*n,t.frI+=s,t.alaI-=s*(1.1+.12*Ze((e-3.3)*9)),t.alaD+=.35*s}},ruega:{dur:5,animo:.1,efectos:[[1,"animoPorfa"],[1.6,"animoOjito"],[2.35,"animoPorfa"],[3.3,"animoOjito"]],f(t,e){let n=d(e,.15,.5,4.2,4.8),i=Un(e,[.3,1,.3],[2,-1,.3],[3.2,0,.3]),s=[1,1.28,2.35,2.63,2.91].reduce((o,l)=>o+Ze(vn*_t((e-l)/.24)),0),r=d(e,3.3,3.55,4.2,4.7),a=.1*Ze(e*24)*d(e,3.4,3.5,3.9,4);xn(t,d(e,0,.25,4.5,5)),t.pupila+=.12*n,t.cejaRot-=.5*n,t.ceja+=.08*n+.02*s,t.miraY+=1.1*n,t.miraX+=.5*i,t.triste+=d(e,.3,.4,3.35,3.45),t.boca+=.25*r,t.rubor+=d(e,.4,.9,4.4,4.9),Nn(t,n,2.1+.1*s+a,2.08+.1*s-a,.9),t.hundir+=.16*n-.1*s,t.y+=.16*s,t.chafado+=.05*n-.1*s,t.cabeceo+=-.1*n+.05*s-.06*r,t.ladeo+=.14*i,t.giro+=-.1*i,t.parpado+=dt(e,1.75)+dt(e,3.25)+dt(e,3.85),t.bajo+=.3*d(e,.4,.6,4.2,4.6),t.crestaX+=.2*n-.1*s,t.pieIz-=.1*n,t.pieDz-=.1*n}},suspira:{dur:5.6,animo:-.15,efectos:[[1.62,"animoSoplo"],[1.95,"animoSoplo"],[2.35,"animoSoplo"]],f(t,e){let n=_t(e/1.1)*(1-_t((e-1.45)/.25)),i=d(e,1.5,1.7,2.5,2.8),s=d(e,1.5,2.7,4.2,5.2),r=d(e,0,.5,4.7,5.5);xn(t,r),t.chafado+=-.21*n+.19*s,t.hundir+=.16*s,t.cabeceo+=-.2*n+.17*s,t.crestaX+=-.3*n+.55*s,t.crestaZ+=.12*s,t.alaI+=.75*n-.05*s,t.alaD+=.6*n,t.frY+=.08*s,t.ladeo+=.06*n-.07*s,t.ceja+=.09*n-.02*s,t.cejaRot+=-.15*n-.48*s,t.miraY+=1.5*n,hs(t,2.2*d(e,3,3.2,4,4.3),-1.2*d(e,3,3.2,4,4.3)),t.parpado+=.7*d(e,.8,1.1,1.5,1.6)+.5*s+.45*i+dt(e,3.6,.4)*.5,t.boca-=.5*qt(n,s),t.o+=.75*i,t.triste+=d(e,2.75,2.85,4.1,4.2),t.pieIz+=.4*s,t.pieDz+=.25*s,t.bajo+=.2*s,t.giro-=.16*s}},idea:{dur:5.4,animo:.5,efectos:[[1.84,"animoLuz1"],[1.84,"animoRayos"],[2.44,"animoLuz2"],[3.04,"animoLuz3"],[3.1,"animoRayos"],[3.64,"animoLuz4"]],f(t,e){let n=d(e,0,.35,1.1,1.25),i=Un(e,[0,1,.3],[.65,-1,.18],[1.1,0,.12]),s=d(e,1.12,1.2,1.76,1.88),r=d(e,1.42,1.54,1.86,2),a=d(e,1.3,1.5,4.4,4.62),o=d(e,1.84,1.98,4.7,5.1),l=d(e,2.95,3.2,4.7,5.1);xn(t,d(e,0,.25,4.9,5.4)),hs(t,2.4*i,2*n+2.8*r),t.ladeo+=-.13*i*n-.06*o+.14*l,t.frI+=n,t.alaI-=n*(.86+.13*Ze(e*21)),t.cejaRot+=.3*i,t.boca+=-.5*n+.55*o,t.cabeceo+=-.05*n-.16*r-.08*l,t.giro+=.2*i-.22*l,t.o+=s*(1-.3*r),t.pupila-=.22*s,t.ceja+=.07*n+.08*s+.08*o,t.chafado+=.1*d(e,1.12,1.2,1.3,1.5)+.05*r+.03*o+.11*d(e,2.14,2.24,2.6,2.85),t.parpado+=dt(e,.62)+dt(e,2.76,.2),t.alaI+=.35*s,t.alaD+=.25*s,Qt(t,e,yu,.46,.62),t.estrella+=d(e,1.88,2,2.74,2.84),t.alaD+=o*2.45-1.75*l,t.alaI+=o*.7,t.feliz+=d(e,3.35,3.45,4.35,4.5),t.rubor+=.9*o,t.crestaZ+=.1*l*Ze((e-3.2)*9),t.crestaX+=.12*o,t.pieDz+=.45*d(e,3.2,3.35,4.5,4.7),a>0&&un(t,"Bombilla",{y:3.54+.015*Ze(e*3),z:.25,ry:.5*Ze(e*2),rz:.1*Ze(e*2.4),e:a*(.58+.1*d(e,1.82,1.9,4.4,4.62))*(1+.22*yn(e,1.84,.3)+.08*yn(e,3.1,.3))})}},aburre:{dur:6.4,animo:-.1,efectos:[[1.2,"animoPuntos"],[4.35,"animoBuf"]],f(t,e){let n=d(e,.1,.7,5.5,6.2),i=d(e,2.45,2.65,3.75,3.95),s=_t((e-2.7)/.85)*vn,r=d(e,3.9,4.3,5.4,5.9),a=Un(e,[.2,1,.6],[2.4,-.6,.5],[3.8,1,.6],[5.5,0,.6]),o=[.95,1.37,1.79,4.45,4.87].reduce((c,h)=>c+d(e,h,h+.13,h+.25,h+.32),0),l=[1.27,1.69,2.11,4.77,5.19].reduce((c,h)=>c+yn(e,h,.16),0);xn(t,n),t.parpado+=.5*n-.32*i+.5*dt(e,1.5,.3)+.5*dt(e,4.2,.4),t.bajo+=.18*n,hs(t,2.9*i*Do(s)-1.8*n*(1-i),2.7*i*qt(Ze(s),.35)),t.cejaRot+=.12*n-.3*r,t.ceja+=-.04*n+.12*i,t.boca-=.55*n,t.triste+=d(e,3.9,4,5.5,5.6),t.ladeo+=.17*a+.035*o,t.giro+=-.22*a,t.cabeceo+=.1*n-.24*i*Ze(s)+.08*r,t.hundir+=.02*n+.07*r,t.chafado+=.04*n+.06*r-.02*o+.035*l,t.crestaX+=.25*n,t.crestaZ+=.08*a-.07*o,t.pieIz+=1.25*o,t.pieIy+=.05*o,t.frY+=.1*n,t.alaI+=.1*n+.22*o}}},Pg={animoLagrima:["M12 1C8 8 5 12 5 16a7 7 0 0 0 14 0c0-4-3-8-7-15z","#3aa0f0"],animoNube:["M7 19a5 5 0 0 1-1-9.900A6 6 0 0 1 17.500 7 6 6 0 0 1 18 19z","#b9c3da"],animoRayo:["M12 1c1.700 0 2.600 1.200 2.400 3L13.200 21c-.2 2.600-2.200 2.600-2.400 0L9.600 4C9.400 2.200 10.300 1 12 1z","#ffb800"],animoRayoAzul:["M12 1c1.700 0 2.600 1.200 2.400 3L13.200 21c-.2 2.600-2.200 2.600-2.400 0L9.600 4C9.400 2.200 10.300 1 12 1z","#5b78c9"]},hc=(t,e,n,i,s,r,a,o,l)=>{for(let c of a){let h=c*vn/180,f=Ze(h),u=Do(h);t(e,n-o/2,i+o/2,o,[[0,f*s,u*s,.3,c],[1,f*(s+r)/2,u*(s+r)/2,1,c],[1,f*r,u*r,1,c],[0,f*r*1.12,u*r*1.12,.5,c]],l)}},Lo=(t,e=.32)=>({suelta:n,u:i})=>n("",-.95,4.5,1,Array.from({length:25},(s,r)=>{let a=.5-Ze(Eg(1-r/12)/3),o=.95*(1.74*(1-a)*a*a+a**3),l=(t+o-.05-yu)/.46;return[d(o,0,e,.62,.95),0,l>0&&l<1?2.48*l*(1-l):0,1]}),950,`width:${i*1.9}px;height:${i*1.9}px;border-radius:50%;background:radial-gradient(closest-side,rgba(255,214,70,.75),rgba(255,214,70,.28) 55%,transparent)`),Lg={animoLlanto:({suelta:t})=>{for(let e of[-1,1]){let n=lt(.7,1.25),i=lt(.3,.65);t("animoLagrima",e*.36-.15,1.6,lt(.26,.4),[[1,0,0,.3,e*40],[1,e*n*.5,i,1,e*70],[1,e*n,i*.3,1,e*140],[0,e*n*1.3,-1.1,.8,e*170]],800)}},animoSusto:({suelta:t})=>{hc(t,"animoRayoAzul",0,2.65,1.4,1.9,[-80,-54,-28,80],.5,650),kt(t,"!","#e2262a",1.05,4.1,.85,1e3)},animoAsombro:({suelta:t})=>{hc(t,"animoRayo",0,2.75,1.4,1.95,[-82,-54,-27,27,54,82],.5,800)},animoHumo:({suelta:t})=>{for(let e of[-1,1])t("animoNube",e*.75-.25,2.75,.5,[[0,0,0,.3],[1,e*.3,.25,1,e*10],[0,e*.65,.7,1.5,e*25]],750)},animoBufido:({suelta:t})=>{for(let e of[-1,1])for(let n=0;n<3;n++)t("animoNube",e*.3-.2,1.1,.4,[[0,0,0,.3],[1,e*(.7+n*.25),-.1+n*.1,1.1],[0,e*(1.3+n*.35),.05+n*.22,1.6]],700+n*130)},animoSoplo:({suelta:t})=>t("animoNube",.02,1.05,.42,[[0,0,0,.3],[1,.55,-.12,.9,8],[.9,1.05,-.05,1.25,14],[0,1.6,.25,1.7,20]],1300),animoPuntos:({suelta:t,u:e})=>{for(let n=0;n<3;n++)t("",-1.75+n*.36,2.95+n*.05,.1,[[0,0,-.12,.2],[0,0,-.12,.2],...[0,1,2].map(i=>[+(i>=n),0,0,i>=n?1:.2]),[1,0,.08,1],[0,0,.2,.8]],1500,`width:${e*.22}px;height:${e*.22}px;border-radius:50%;background:#5b78c9`)},animoDuda:({suelta:t})=>kt(t,"?","#1e86e6",-1.5,3,.75),animoNoI:({suelta:t})=>kt(t,"no","#e2262a",-1.95,2.75,.5,800),animoNoD:({suelta:t})=>kt(t,"no","#e2262a",1.3,2.85,.5,800),animoNo:({suelta:t})=>kt(t,"\xA1que no!","#e2262a",-2.75,3.2,.4,1e3),animoBuf:({suelta:t})=>kt(t,"buf\u2026","#5b78c9",.95,2.75,.42,1400),animoMmm:({suelta:t})=>kt(t,"mmm\u2026","#5b78c9",.75,3.05,.38,1300),animoPorfa:({suelta:t,lado:e})=>kt(t,"porfa","#ff8412",e>0?1.15:-2.4,3,.38,1100),animoOjito:({suelta:t})=>{t("brillo",.15,1.95,.42,[[0,0,0,0],[1,.05,.05,1.1,45],[0,.1,.1,0,110]],700),t("brillo",-.5,1.4,.26,[[0,0,0,0],[0,0,0,0],[1,0,.03,1,45],[0,0,.06,0,110]],900)},animoLuz1:Lo(1.84,.1),animoLuz2:Lo(2.44),animoLuz3:Lo(3.04),animoLuz4:Lo(3.64),animoRayos:({suelta:t})=>hc(t,"animoRayo",0,3.58,.5,.8,[-95,-60,-22,22,60,95],.3,750)},Dg=["curiosea","curiosea","piensa","sorprende","verguenza","marea","suspira","aburre","sospecha","idea"],Ng=[[/\bcubit[oa]?[\s!?,.]$/i,"sorprende"],[/\b(por ?fa|porfi|por favor|please)[\s!?,.]$/i,"ruega"],[/\?$/,"curiosea"]];var fc={};Zs(fc,{EFECTOS:()=>kg,ESPONTANEOS:()=>Vg,FORMAS:()=>zg,GESTOS:()=>Bg,NOMBRES:()=>Og,PALABRAS:()=>Hg,TITULO:()=>Fg});var{sin:Be,cos:qi,PI:dc,abs:No,min:Ug,max:en}=Math,Fn=2*dc,Fg="Cuerpo y payasadas",Og={saluda:"Saludar",baila:"Bailar",canta:"Cantar",salta:"Saltar",picotea:"Picotear",tropieza:"Tropezar",estornuda:"Estornudar",bosteza:"Bostezar",asoma:"Esconderse",vuela:"Intentar volar",estira:"Estirarse",pirueta:"Pirueta",resbala:"Resbalar",acicala:"Acicalarse"},vt=(t,...e)=>{if(t<=e[0])return e[1];for(let n=2;n<e.length;n+=2)if(t<e[n])return e[n-1]+(e[n+1]-e[n-1])*_t((t-e[n-2])/(e[n]-e[n-2]));return e[e.length-1]},it=(t,e,n,i)=>d(t,e,e+n,e+n,e+n+i),An=(t,e,n=0)=>{t.giro=t.giro*(1-e)+n*e},tn=(t,e,n,i=0)=>{t.miraX=t.miraX*(1-e)+n*e,t.miraY=t.miraY*(1-e)+i*e},$e=(t,e,n)=>{t.alaD+=e,t.alaI+=n},Uo=(t,e)=>{let n=t.mem||{};return(e<.11||!n.lado)&&(n.lado=t.giro<0?-1:1),n.lado},Bg={saluda:{dur:2.8,animo:.2,f(t,e){let n=d(e,.16,.34,2.25,2.7),i=Be((e-.42)*Fn/.44)*d(e,.4,.5,1.85,2.05);An(t,d(e,0,.2,2.5,2.8)),Qt(t,e,.2,.3,.3),t.hundir+=.16*it(e,0,.15,.1),t.pupila+=.12*it(e,0,.2,.3),$e(t,n*2.3+.5*i,n*.55+.12*i),t.ladeo+=-.17*n+.06*i,t.pieDy+=.16*d(e,.55,.65,1.8,1.95),t.pieDz+=.3*d(e,.55,.65,1.8,1.95),t.boca+=n*.65,t.ceja+=n*.12,t.rubor+=n*.7,t.bajo+=n*.2,t.feliz+=d(e,1.25,1.33,1.95,2.05),t.cabeceo+=.16*d(e,2,2.15,2.2,2.45)}},baila:{dur:5.2,animo:.4,efectos:[...rc("nota",.4,3.4,.55),[4.1,"brillo"]],f(t,e){let n=d(e,0,.25,4.8,5.2),i=.42,s=(e-.25)/i,r=d(e,1.95,2.08,2.55,2.7),a=Be((e-1.95)*dc/.21),o=d(e,2.55,2.85,3.1,3.25),l=Be((e-2.6)*Fn/.32)*o,c=d(e,3.3,3.4,3.6,3.75),h=d(e,3.74,3.94,4.7,5);An(t,n,vt(e,.25,0,.4,.4,.67,.4,.82,-.4,1.09,-.4,1.24,.4,1.51,.4,1.66,-.4,1.9,-.4,2.1,0)+.42*l-.2*h);let f=vt(e,.2,0,.42,1,.62,1,.86,-1,1.04,-1,1.28,1,1.46,1,1.7,-1,1.88,-1,2.1,0),u=en(0,f),_=en(0,-f);$e(t,2.55*_+.8*u,2.55*u+.8*_),t.ladeo+=.24*f,t.pieIy+=.2*u,t.pieIz+=.5*u,t.pieDy+=.2*_,t.pieDz+=.5*_,tn(t,No(f),1.6*f,1.2),t.hundir-=.05*No(f),s>0&&s<4&&(t.chafado+=.13*it(s%1,0,.2,.4));let x=r*(1.15+1.05*Be((e-1.95)*Fn/.21));$e(t,x,x),t.ladeo+=.2*r*a,t.pieIy+=.34*r*en(0,a),t.pieDy+=.34*r*en(0,-a),t.pieIz+=.5*r*en(0,a),t.pieDz+=.5*r*en(0,-a),t.y+=.07*r*No(a),t.hundir+=.33*o,t.chafado+=.06*o,t.ladeo+=-.16*l,t.dx+=.07*l,$e(t,o*2.3+.5*l,o*1.5-.7*l),t.crestaZ+=.2*l,t.cabeceo-=.06*o,t.hundir+=.1*it(e,3.18,.1,.1),t.vuelta+=Fn*_t((e-3.3)/.48),e>3.3&&e<3.78&&(t.y+=1.7*((e-3.3)/.48)*(1-(e-3.3)/.48)),$e(t,1.6*c,1.6*c),t.chafado-=.1*c,t.frD+=h,t.frY+=.8*h,$e(t,-1.75*h,2.25*h),t.ladeo+=.27*h,t.pieIz+=.6*h,t.pieIy+=.2*h,t.hundir-=.04*h,t.chafado+=.2*it(e,3.74,.08,.2)-.05*h,tn(t,h,1.9,1.6),t.feliz+=d(e,2,2.1,3.2,3.3)+d(e,4.35,4.43,4.75,4.85),t.boca+=n*.4+.3*h,t.rubor+=n*.6,t.ceja+=n*.07+.06*h}},canta:{dur:6,animo:.3,efectos:[[.62,"nota"],[1.02,"nota"],[1.42,"nota"],...[2.5,2.88,3.2,3.46,3.66,3.82,3.96].map(t=>[t,"nota"]),[4.2,"resuello"],[4.5,"resuello"]],f(t,e){let n=d(e,.05,.35,5.5,5.95),i=d(e,.55,.64,.78,.9),s=d(e,.95,1.04,1.18,1.3),r=d(e,1.35,1.44,1.7,1.85),a=d(e,1.9,2.2,2.25,2.4),o=d(e,2.3,2.45,4,4.2),l=_t((e-2.6)/1.2)*o,c=Be(e*38)*l,h=d(e,4.04,4.18,4.72,4.95),f=d(e,4.98,5.18,5.4,5.7);An(t,n,.3*(i-s+r)-.22*o*(1-l)+.1*l),t.feliz+=d(e,.25,.35,4.04,4.1)+d(e,5,5.08,5.5,5.6),t.boca+=-.4*n+(i+s+r)+1.15*o+.45*l+.1*c-.3*h+.6*f,t.ladeo+=.19*(i-s+1.2*r)-.05*o+.2*l,t.y+=.1*(i+s+r),t.chafado+=-.06*(i+s+r)+.14*a-.07*o-.14*l,t.hundir+=.14*a-.05*l,t.cabeceo+=-.1*n*(1-f)*(1-h)+.22*a-.06*o-.16*l+.45*f;let u=d(e,.1,.35,4.6,4.9);t.frD+=u,t.frY+=.22*u,t.alaD-=u*(.62-.06*c),un(t,"Micro",{ala:"D",x:.1,y:.3+.3*h+.15*a,z:.3,rz:-.55-.12*l,rx:.25,e:1.15*u}),$e(t,1.2*f,.3*d(e,.1,.35,4,4.2)+1.2*(i+.3*s+1.35*r)+.9*o+1.65*l+.1*c+.9*f),t.ceja+=.06*(i+s+r)+.06*o+.1*l,t.cejaRot-=.1*o+.25*l,t.rubor+=n*.5+.8*l+.4*h,t.crestaX-=.22*l,t.crestaZ+=.08*c,t.pieIy+=.24*l,t.pieIz-=.6*l,l>.85&&(t.dx+=.012*Be(e*57)),t.hundir+=.22*h,t.chafado+=.14*h+.04*h*Be((e-4.2)*Fn/.3),t.cabeceo+=.16*h,t.ladeo-=.07*h,t.o+=.75*h,t.parpado+=.4*h,t.cejaRot-=.4*h,t.crestaX+=.4*h,tn(t,h,0,-.8)}},salta:{dur:3,animo:.3,efectos:[[2.13,"polvo"]],f(t,e){let n=d(e,0,.2,2.6,2.95),i=d(e,1,1.2,1.47,1.55),s=zt((e-1.5)/.62),r=d(e,1.48,1.68,1.98,2.14),a=d(e,2.14,2.22,2.6,2.85);An(t,n),Qt(t,e,.2,.3,.26),Qt(t,e,.66,.34,.44),t.ladeo+=.1*it(e,.2,.12,.2)-.13*it(e,.68,.14,.2),$e(t,.4*it(e,.2,.12,.2)+2*it(e,.66,.14,.22),1.4*it(e,.22,.12,.2)+.8*it(e,.68,.14,.22)),t.hundir+=.27*i,t.chafado+=.17*i,t.cabeceo+=.18*i,tn(t,en(i,d(e,1,1.1,1.6,1.9)),0,2.2),$e(t,.55*i,.55*i),t.crestaX+=.15*i,i>.8&&(t.dx+=.012*Be(e*60)),t.cejaV+=d(e,1.04,1.14,1.46,1.52),t.boca-=.5*i,t.y+=1.1*4*s*(1-s),t.chafado-=.13*r,$e(t,2.75*r,2.5*r),t.pieIz+=.9*r,t.pieDz-=.7*r,t.pieIy+=.1*r,t.ladeo+=.1*r,t.chafado+=.3*it(e,2.1,.07,.26),t.hundir+=.2*it(e,2.1,.07,.26),$e(t,1.8*a,1.2*a),t.ladeo-=.08*a,t.feliz+=d(e,.2,.28,.95,1.05)+d(e,1.58,1.64,2.6,2.7),t.boca+=.5*d(e,.1,.2,1,1.1)+.8*d(e,1.5,1.58,2.6,2.85),t.ceja+=.1*n,t.rubor+=d(e,1.6,1.8,2.7,2.95)}},picotea:{dur:3.6,animo:.2,efectos:[[.12,"grano"],[.98,"migas"],[1.24,"migas"],[1.5,"migas"]],f(t,e){let n=Uo(t,e),i=d(e,0,.25,1.75,2.05),s=d(e,.2,.36,.72,.84),r=it(e,.9,.08,.15)+it(e,1.16,.08,.15)+it(e,1.42,.08,.18),a=d(e,1.75,1.95,2.35,2.55),o=d(e,2.6,2.75,3.2,3.45);An(t,d(e,0,.25,3.2,3.6),.8*n*i+.35*n*a),tn(t,i,1.4*n,-1.8),t.ladeo+=.26*n*s,t.ceja+=.12*s,t.pupila+=.12*s,t.cabeceo+=.2*i+.44*r,t.hundir+=.03*i,t.y+=.09*r,t.boca+=-.4*i+.5*it(e,.88,.06,.06)+.5*it(e,1.14,.06,.06)+.5*it(e,1.4,.06,.06),$e(t,.3*i+.55*r,.3*i+.4*r),t.crestaX+=.25*r,t.parpado+=.9*r,t.pieIz-=.3*i,t.pieDz+=.15*i,t.cabeceo-=.3*a,t.chafado+=-.16*a+.2*it(e,2.3,.1,.22),t.feliz+=d(e,1.8,1.9,2.4,2.48)+d(e,2.64,2.72,3.25,3.35),t.boca+=.5*a*Be(e*26)-.4*a,t.ladeo+=.12*Be((e-2.6)*17)*o,t.boca+=.5*o,t.rubor+=d(e,2.4,2.6,3.3,3.55),$e(t,.35*o,.35*o)}},tropieza:{dur:5,animo:-.1,efectos:[[.98,"polvo"],[1.02,"pluma"],[1.16,"patinazo"],[1.3,"patinazo"],[2.35,"estrellas"],[4.05,"polvillo"],[4.35,"polvillo"]],f(t,e){let n=Uo(t,e),i=d(e,.1,.2,.55,.62),s=e*15,r=d(e,.52,.68,.84,.98),a=d(e,.8,.98,1.85,2.15),o=d(e,1.95,2.2,3.05,3.2),l=d(e,3.75,3.95,4.45,4.65),c=d(e,3.4,3.6,4.7,5);An(t,d(e,0,.15,4.7,5),vt(e,1.9,.95*n,2.25,.3*n,3.2,.3*n,3.5,0)),t.dx+=n*(vt(e,.1,0,.6,.2,.98,.5,3.2,.5,3.5,0)+.26*(1-(1-zt((e-.98)/.5))**3)*(1-_t((e-2)/1.5))),t.pieIz+=.6*i*Be(s),t.pieDz-=.6*i*Be(s),t.pieIy+=.12*i*en(0,qi(s)),t.pieDy+=.12*i*en(0,-qi(s)),t.ladeo+=.08*i*qi(s),t.cabeceo-=.1*i,t.boca+=.4*i,t.o+=r,t.pupila-=.45*r,t.ceja+=.15*r,t.cabeceo+=.17*r,$e(t,r*(1.5+.9*Be(e*28)),r*(1.5-.9*Be(e*28))),t.pieDz-=1*r,t.pieIz-=.4*r,t.cabeceo+=(.75-t.cabeceo)*a,t.y+=.09*a+.16*it(e,1.02,.08,.12),t.pieIz-=a*(1.3+.45*Be((e-1.4)*26)*d(e,1.4,1.45,1.62,1.72)),t.pieDz-=1.45*a,$e(t,1.7*a,1.35*a),t.chafado+=.24*it(e,.97,.06,.2),t.parpado+=d(e,.94,.98,2.05,2.15),t.crestaX+=.3*a,t.hundir+=.16*o,t.pieIz+=.75*o,t.pieDz+=.6*o,t.espiral+=d(e,2.1,2.2,3,3.1),t.ladeo+=.17*o*Be((e-2.1)*6.5),t.cabeceo+=.06*o*qi((e-2.1)*6.5),t.o+=.6*o,t.crestaZ+=.12*o*Be((e-2.1)*6.5-1),Qt(t,e,3.2,.3,.35),t.ladeo+=.16*Be(e*36)*d(e,3.02,3.06,3.2,3.3),Nn(t,l,1.15+.3*Be(e*21),1.15-.3*Be(e*21),.5),t.cabeceo+=.12*l,tn(t,c,1.8*(1-_t(l*1.5)),-1.6*l),t.rubor+=d(e,3.4,3.6,4.7,5),t.visera+=.22*c,t.boca-=.45*c,t.cabeceo-=.13*d(e,4.5,4.65,4.75,5),t.ceja+=.1*c}},estornuda:{dur:3.9,efectos:[[1.7,"achis"],[1.7,"plumas"],[3.05,"pluma"]],f(t,e){let n=vt(e,.1,0,.3,.35,.42,.35,.58,.12,.78,.65,.9,.65,1.02,.4,1.32,1,1.6,1,1.7,0),i=d(e,1.64,1.7,2.05,2.3),s=d(e,2.2,2.35,2.75,2.9),r=d(e,2.8,2.98,3.4,3.6);An(t,d(e,0,.25,3.5,3.9)),n>.9&&(t.dx+=.014*Be(e*58)),t.cabeceo+=-.36*n+.36*i,t.chafado+=-.12*n+.15*it(e,1.62,.1,.34),t.parpado+=.85*n+i,t.o+=1.6*n,t.cejaRot-=.45*n,t.ceja+=.16*n,$e(t,1.75*n,1.1*n),t.crestaX+=-.3*n+.35*i,t.pieIy+=.06*n,Qt(t,e,1.68,.24,.24),$e(t,1.1*i,2.05*i),t.boca-=.4*i,t.hundir+=.14*i,t.pieIz-=.3*i,t.crestaZ+=.38*d(e,1.7,1.85,3.3,3.6),t.pupila-=.4*s,t.ladeo+=.12*s,t.ceja+=.12*s,t.boca-=.5*s,t.parpado+=it(e,2.45,.06,.08)+it(e,2.65,.06,.08),t.frI+=r,t.alaI-=r*(1.42+.13*Be(e*24)),t.frY+=.12*r,t.cabeceo+=.08*r,t.ladeo-=.1*r,t.rubor+=d(e,2.4,2.7,3.5,3.85),t.feliz+=d(e,2.95,3.05,3.45,3.55)}},bosteza:{dur:5.4,efectos:[[3.35,"z"],[3.95,"z"]],f(t,e){let n=d(e,0,.3,.5,.8),i=d(e,.5,1.25,2,2.35),s=d(e,.8,1.45,1.95,2.25),r=d(e,2.95,3.6,4.22,4.28),a=d(e,4.24,4.38,4.7,4.95);An(t,d(e,0,.3,5,5.4),.12*r),t.parpado+=en(.55*n,vt(e,.5,.3,1,.4,1.3,1,2.1,1,2.4,.5,2.9,.55,3.2,1,4.24,1,4.29,0))*_t(e/.3),t.cabeceo+=.14*n,t.hundir+=.06*n,t.o+=1.7*i,t.cabeceo-=.3*i,t.chafado-=.13*i,$e(t,2.75*i,1.75*s),t.ladeo-=.14*s,t.cejaRot-=.35*i,t.ceja+=.14*i,t.crestaX-=.15*i,i>.95&&(t.crestaZ+=.03*Be(e*45)),t.gota1=e>1.9&&e<2.8?(e-1.9)/.9:-1,t.boca+=d(e,2.3,2.4,2.85,3)*(-.35+.5*Be((e-2.35)*21)),t.chafado+=.09*d(e,2.25,2.4,2.6,2.9),t.feliz-=d(e,3.2,3.3,4.2,4.26),t.cabeceo+=r*vt(e,3,.1,3.7,.3,3.85,.22,4.22,.42),t.ladeo+=.17*r,t.hundir+=.05*r,t.boca-=.35*r,t.crestaX+=.15*r,Qt(t,e,4.28,.26,.3),t.pupila-=.45*a,t.ceja+=.16*a,t.o+=.7*d(e,4.27,4.31,4.5,4.6),$e(t,1.3*a,1.7*a),tn(t,a,vt(e,4.42,-1.8,4.5,-1.8,4.72,1.8)),t.rubor+=d(e,4.5,4.7,5.1,5.35),t.cabeceo-=.06*a}},asoma:{dur:5.8,animo:.4,efectos:[[4.02,"cucu"]],f(t,e){let n=vt(e,.52,0,.72,1,1.05,1,1.25,.74,1.5,.74,1.72,.4,2.3,.4,2.4,1,2.62,1,2.85,.38,3.35,.38,3.44,1,3.88,1,3.98,0),i=d(e,0,.12,.45,.55),s=1-zt((n-.5)*4),r=d(e,3.9,4.06,4.6,4.85),a=d(e,4.55,4.65,5.3,5.6);An(t,d(e,0,.15,5.4,5.8),vt(e,1.5,0,1.75,.2,2.4,.2,2.7,-.25,3.5,-.25,3.8,0)),tn(t,i,vt(e,.1,-2,.22,-2,.34,2)),t.visera+=.25*i,t.boca-=.3*i,t.hundir+=.22*d(e,.1,.35,.4,.48),t.chafado-=.13*it(e,.4,.12,.16),t.oculto=n,t.dx+=vt(e,.74,0,1.02,-.6,2.42,-.6,2.6,.6,3.46,.6,3.8,0),t.crestaZ+=.22*Be(e*20)*d(e,1.18,1.25,1.42,1.5),t.ladeo+=.2*d(e,1.5,1.7,2.3,2.4)-.24*d(e,2.62,2.82,3.35,3.45),tn(t,d(e,1.5,1.6,3.4,3.5),vt(e,1.7,-2,1.92,-2,2.05,2.2,2.4,2.2,2.65,-2.2,3,-2.2,3.12,0),.3),t.pupila-=.28*d(e,3.1,3.16,3.4,3.6),t.ceja+=.12*d(e,1.6,1.8,3.4,3.5);let o=zt((e-3.95)/.54);t.y+=.95*4*o*(1-o),$e(t,2.75*r,1.25*r),t.chafado+=-.12*d(e,3.94,4,4.25,4.45)+.24*it(e,4.47,.07,.22),t.pieIz+=.7*d(e,3.95,4.05,4.35,4.48),t.pieDz-=.5*d(e,3.95,4.05,4.35,4.48),t.estrella+=d(e,3.94,4,4.45,4.55),t.boca+=.8*r+.4*a,Nn(t,a,1.15,1.25,.6),t.feliz+=d(e,4.58,4.64,5.35,5.45),t.chafado+=.08*a*No(Be(e*13)),t.ladeo+=.08*a,t.rubor+=d(e,4,4.2,5.4,5.7),t.boca*=s}},vuela:{dur:6.4,animo:.2,efectos:[[1.02,"pluma"],[1.95,"pluma"],[3.52,"ay"],[4.24,"polvo"],[4.24,"plumas"]],f(t,e){let n=d(e,0,.2,.4,.5),i=d(e,.45,.55,.95,1.05),s=d(e,1.05,1.2,1.55,1.68),r=d(e,1.6,1.72,3.24,3.42),a=d(e,2.55,2.65,3.2,3.28),o=d(e,3.3,3.4,4.02,4.1),l=d(e,3.98,4.08,4.18,4.24),c=d(e,4.2,4.27,4.68,4.78),h=d(e,4.95,5.15,6,6.35);An(t,d(e,0,.2,6,6.4),.16*Be(e*2.6)*r-.14*h),tn(t,d(e,0,.15,2.2,2.5),.4,2.4),t.cabeceo-=.13*n,t.hundir+=.2*d(e,.25,.4,.45,.52);let f=Be((e-.5)*Fn/.25);$e(t,i*(1.1+.9*f),i*(1.1+.9*f)),t.y+=.16*i*en(0,Be((e-.45)*dc/.3)),t.chafado+=.1*it(e,.98,.07,.2),t.cejaV+=d(e,1.1,1.2,2.3,2.45),t.visera+=.28*d(e,1.1,1.25,2.2,2.45),t.hundir+=.3*s,t.chafado+=.1*s,$e(t,.5*s,.5*s),t.boca-=.7*d(e,1.1,1.2,2.3,2.5),t.rubor+=.8*d(e,1.3,1.7,2.3,2.5);let u=en(0,e-1.65),_=Be(Fn*(3.1*u+.4*Ug(u,1.4)**2)),x=vt(e,1.75,0,2.05,.2,2.2,.15,2.75,1,4,1.02),S=e<4?x:1.02*(1-zt((e-4)/.22)**2),p=.65+.72*_t(u/.95)-.3*_t((e-2.65)/.3);$e(t,r*(1.45+p*_),r*(1.35+p*_)),t.y+=en(0,S-.07*r*_*zt(S*3)),t.chafado-=.07*r*zt(S*3),t.ladeo+=.1*r*Be(e*5.2)*zt(S*2),t.pieIz+=zt(S*2)*(r*(.35+.4*Be(e*7))+.2*o),t.pieDz+=zt(S*2)*(r*(.35-.4*Be(e*7))-.3*o),t.feliz+=a,t.boca+=.85*d(e,2.45,2.6,3.2,3.3),t.cabeceo-=.17*a,t.ceja+=.12*a,tn(t,o,0,vt(e,3.42,-3,3.75,-3,3.85,0)),t.cabeceo+=.3*d(e,3.28,3.38,3.74,3.86),t.pupila-=.5*d(e,3.42,3.5,4.2,4.3),t.ceja+=.17*o,t.cejaRot-=.4*d(e,3.78,3.86,4.15,4.3),t.o+=.85*d(e,3.48,3.54,4.18,4.24),$e(t,1.55*o,1.3*o),$e(t,1.35*l,1.5*l),t.chafado-=.12*l,t.crestaX-=.3*l,t.chafado+=.32*c*(1-.5*_t((e-4.56)/.1)),t.hundir+=.33*c,$e(t,.8*c,1*c),t.pieIz+=.9*c,t.pieDz+=.7*c,t.parpado+=d(e,4.18,4.24,4.72,4.85),t.triste+=d(e,4.2,4.28,4.68,4.76),Qt(t,e,4.74,.26,.24),$e(t,(2.75+.14*Be(e*19))*h,.15*h),t.ladeo-=.15*h,t.rubor+=d(e,4.6,4.9,6,6.35),t.boca+=.35*h,t.cejaRot-=.3*h,t.ceja+=.08*h,tn(t,h,vt(e,5.4,2,5.55,0),.4),t.feliz+=d(e,5.6,5.68,6,6.1)}},estira:{dur:5.2,animo:.3,efectos:[[4.55,"brillo"]],f(t,e){let n=d(e,0,.25,.4,.55),i=d(e,.4,.75,1.35,1.6),s=d(e,1.5,1.85,2.45,2.7),r=d(e,2.65,3,3.45,3.65),a=d(e,3.62,3.7,4.15,4.4),o=Be(e*50)*(d(e,1,1.05,1.3,1.35)+d(e,2.1,2.15,2.4,2.45)+d(e,3.1,3.15,3.4,3.45)),l=d(e,4.35,4.5,4.85,5.15);An(t,d(e,0,.25,4.8,5.2),-.25*i+.25*s),t.parpado+=en(.5*d(e,0,.2,3.6,3.7),i,s),t.hundir+=.18*n,t.cabeceo+=.12*n,t.ladeo+=.4*i-.4*s+.012*o,$e(t,.55*i+2.95*s,2.95*i+.9*s),t.chafado-=.1*i+.1*s,t.crestaZ+=.15*i-.15*s,t.cejaRot+=.3*i-.3*s,t.boca-=.5*(i+s),t.pieIy+=.1*i,t.pieIz-=.4*i,t.pieDy+=.26*s,t.pieDz+=.85*s,t.chafado-=.17*r,t.y+=.07*r,t.cabeceo-=.24*r,$e(t,2.95*r,2.7*r),t.feliz+=d(e,2.9,3,3.5,3.58),t.o+=r,t.ceja+=.14*r,t.dx+=.01*o,t.crestaX-=.2*r,t.chafado+=.18*it(e,3.5,.1,.2);let c=Be((e-3.62)*Fn/.17)*a;t.ladeo+=.16*c,t.giro+=.25*c,$e(t,a*(.75+.4*qi((e-3.62)*Fn/.17)),a*(.75-.4*qi((e-3.62)*Fn/.17))),t.crestaZ+=.2*c,t.parpado+=a,t.pupila+=.12*l,t.ceja+=.14*l,t.boca+=.6*l,t.rubor+=d(e,3,3.3,4.8,5.1),$e(t,.7*l,.55*l),t.chafado-=.06*l}},pirueta:{dur:6,animo:.4,efectos:[[1.4,"brillo"],[3,"brillo"],[4,"polvillo"]],f(t,e){let n=d(e,.1,.4,.8,.95),i=d(e,.8,1.05,1.15,1.25),s=d(e,1.18,1.34,2.45,2.7),r=d(e,2.65,2.88,3.88,4.08),a=d(e,3.32,3.8,3.88,4.06),o=Be((e-3.32)*25),l=d(e,4.1,4.25,4.85,5),c=d(e,4.95,5.15,5.35,5.65);An(t,d(e,0,.2,5.6,6),.2*n-.3*r+.22*l),Nn(t,n,.95,.85,.35),t.cabeceo-=.12*n,t.parpado+=.5*d(e,.2,.4,1,1.15),t.ceja+=.1*n,t.boca-=.45*d(e,.1,.3,2.6,2.8),t.hundir+=.32*i,t.chafado+=.1*i,$e(t,1.5*i,1.25*i),t.vuelta+=-.55*d(e,.85,1.1,1.16,1.5);let h=zt((e-1.16)/1.6),f=1-(1-h)**2.4;t.vuelta+=3*Fn*f*_t(h*5),$e(t,2.8*s,2.8*s),t.chafado-=.1*s,t.pieDy+=.34*s,t.pieDz+=.5*s,t.y+=.05*s,t.feliz+=d(e,1.2,1.3,2.7,2.8),t.ladeo+=.27*r+.16*a,t.dx-=.1*a,$e(t,1.4*r+a*(.5+o),2.5*r-a*(.7+o)),t.pieIy+=.3*r+.18*a,t.pieIz-=.7*r,t.chafado-=.1*r,t.cabeceo-=.1*r,tn(t,r,vt(e,3.3,1.8,3.5,-2),vt(e,3.3,1.6,3.5,-2)),t.boca+=.55*r*(1-a),t.o+=d(e,3.42,3.5,3.92,4),t.pupila-=.42*d(e,3.36,3.46,3.95,4.1),t.ceja+=.1*r+.08*a,t.cejaRot-=.35*a,t.crestaZ+=.16*a,t.chafado+=.24*it(e,3.96,.07,.2)-.05*l,t.y+=.12*it(e,3.84,.08,.08),t.rubor+=d(e,4.1,4.35,5.5,5.9),tn(t,l,vt(e,4.35,-2,4.5,2,4.72,2,4.85,0),.5),t.boca-=.35*l,t.ceja+=.12*l,$e(t,.25*l,.12*l),t.cabeceo+=.46*c,t.hundir+=.16*c,$e(t,1.2*c,1.45*c),t.pieIz-=.6*c,t.feliz+=d(e,5,5.07,5.5,5.6),t.boca+=.5*c}},resbala:{dur:6,efectos:[...[.62,.9,1.18,1.46,1.74].map(t=>[t,"patinazo"]),[4.1,"silbido"],[4.65,"silbido"],[5.1,"silbido"]],f(t,e){let n=Uo(t,e),i=d(e,.05,.15,.3,.38),s=d(e,.34,.46,.6,.7),r=d(e,.56,.74,1.95,2.08),a=d(e,1.98,2.1,2.7,3),o=d(e,3.6,3.85,5.5,5.85),l=(e-.58)*Fn/.24,[c,h,f]=n>0?["pieDz","pieDy","pieIz"]:["pieIz","pieIy","pieDz"],u=d(e,.38,.44,3.2,3.4);An(t,d(e,0,.15,5.6,6),vt(e,.3,.8*n,.6,.5*n,2.8,.5*n,3.15,0,3.6,0,3.95,-.5*n)),t[c]+=.55*i*Be(e*15)+1.15*s,t[f]-=.55*i*Be(e*15)+.4*s,t.boca+=.3*i,t.cabeceo+=s*-.42,t.y+=.1*s,$e(t,2.2*s,1.7*s),t.pieIz+=1.3*r*Be(l),t.pieDz-=1.3*r*Be(l),t.pieIy+=.4*r*en(0,qi(l)),t.pieDy+=.4*r*en(0,-qi(l)),t.hundir-=.05*r,t.cabeceo+=vt(e,.6,0,.75,-.42,.9,-.42,1.15,.24,1.3,.24,1.55,-.4,1.75,-.36,1.98,.14,2.15,0),t.dx+=n*vt(e,.4,0,.75,-.16,1.2,.2,1.65,-.14,2.05,.06,2.7,.06,3.1,0),t.y+=.12*r,$e(t,r*(1.6+1.15*Be(e*21)),r*(1.6+1.15*Be(e*21+2.4))),t.o+=.9*d(e,.4,.45,2.05,2.15),t.pupila-=.48*d(e,.4,.46,2.7,3),t.ceja+=.16*u,t.cejaRot-=.35*d(e,.5,.6,2,2.2),t.sudor=e>.8&&e<2.6?(e-.8)%.6/.6:-1,t[n>0?"alaD":"alaI"]+=1.3*a,t[n>0?"alaI":"alaD"]+=2.1*a,t.ladeo-=.27*a*n;let _=d(e,1.98,2.1,2.45,3);t[c]+=.75*_,t[h]+=.15*_,t.boca-=.55*d(e,2.1,2.2,3.4,3.6),t.parpado+=it(e,3.28,.05,.08)+it(e,3.45,.05,.08),t.chafado-=.07*d(e,3,3.1,3.5,3.7),t.o+=.34*o,t.cabeceo-=.13*o,tn(t,o,vt(e,4.6,-2*n,4.75,2.2*n,5.05,2.2*n,5.2,-2*n),1.4),t.ladeo+=.1*o*Be((e-3.6)*5.5),t.rubor+=d(e,3.1,3.4,5.5,5.9),t.ceja+=.08*o,t.pieDz+=.3*o*en(0,Be((e-3.6)*11)),t.chafado-=.05*o}},acicala:{dur:6,animo:.3,efectos:[[1.3,"pluma"],[2.75,"plumas"],[4,"brillo"],[4.6,"brillo"]],f(t,e){let n=Uo(t,e),i=d(e,.1,.35,.65,.85),s=d(e,.6,.85,2,2.2),r=d(e,.92,.97,1.3,1.38)+d(e,1.55,1.6,1.92,2),a=d(e,2.3,2.6,3,3.1),o=d(e,3.35,3.65,5.3,5.7),l=Be((e-2.55)*Fn/.15)*d(e,2.6,2.68,3,3.12),[c,h,f]=n>0?["alaI","frI","alaD"]:["alaD","frD","alaI"];An(t,d(e,0,.2,5.6,6),n*vt(e,0,.3,.7,.3,.9,.4,2,.4,2.3,0,3.3,0,3.65,-.4)),t[c]+=1.5*i,tn(t,d(e,.1,.3,2,2.2),2.4*n,vt(e,.6,.2,.9,-1.6)),t.ladeo-=.16*i*n,t.ceja+=.12*i,t.cejaRot+=.3*i*n,t[h]+=s,t[c]-=s*(2.05+vt(e,1.3,.12,1.55,-.18)),t.frY+=.68*s,t.cabeceo+=.06*s+.07*r*Be(e*44),t.ladeo+=-.22*s*n,t.boca+=-.35*s+.55*r*Be(e*44),t.parpado+=.75*d(e,.85,.95,1.95,2.05),t[f]+=.35*s,t.crestaX+=.1*r*Be(e*44),t.chafado+=-.12*it(e,2.1,.15,.15)+.24*a,t.hundir+=.14*a,t.ladeo+=.13*l,t.giro+=.22*l,t.crestaZ+=.22*l,$e(t,a*(1+.3*l),a*(1-.3*l)),t.feliz+=d(e,2.35,2.45,3.1,3.2),t.boca-=.4*a,t.chafado-=.1*d(e,3.12,3.3,5.3,5.7),t.cabeceo-=.13*o,t[f]+=o*(2.75+.16*Be((e-3.7)*9)),t[c]+=.85*o,t.ladeo+=.16*o*n,t.visera+=.3*o,t.bajo+=.3*o,t.boca+=.25*o,t.rubor+=d(e,3.3,3.6,5.5,5.9),tn(t,o,-1.6*n,.4),t.ceja+=.12*o,t.pieIz+=.35*o,t.feliz+=d(e,4.85,4.92,5.35,5.45)}}},zg={pluma:["M2.500 22.500C3 14 8 4 20.500 1.500c1 5 .2 8.500-1.700 11.300l-3 .2 1.700 1.700c-2.700 3.200-6.500 4.600-11.300 4.700L4 22.800z","#efb776"],nubecilla:["M6.500 19a4.800 4.800 0 0 1-.8-9.500A6.200 6.200 0 0 1 17.500 8.200 5.500 5.500 0 0 1 18 19z","#b4bcd4"],grano:["M12 2c5 4 7 8 7 12a7 7.500 0 0 1-14 0c0-4 2-8 7-12z","#ffb01f"]},Mu=(t,e,n,i,s,r,a)=>t("pluma",e,n,r,[[0,0,0,.4,0],[1,i*.6,s,1,-50],[1,i,s*.75,1,35],[1,i*.7,s*.3-.3,1,-40],[1,i*1.1,-.6,1,30],[0,i*.9,-1,.9,-20]],a),Fo=(t,e,n,i,s=700)=>t("nubecilla",e,.3,i,[[0,0,0,.4],[.9,n*.5,.08,1],[0,n,.28,1.5]],s),kg={polvo:({suelta:t})=>{for(let e of[-1,1])Fo(t,e*.8-.25,e*.75,.5),Fo(t,e*.5-.2,e*.5,.34,560)},polvillo:({suelta:t,lado:e})=>{Fo(t,e*.5-.2,e*.6,.3,800),t("nubecilla",-e*.4-.15,.7,.26,[[0,0,0,.4],[.9,-e*.4,.05,1],[0,-e*.8,0,1.4]],800)},patinazo:({suelta:t,mem:{lado:e=1}})=>Fo(t,-e*.75-.2,-e*.8,lt(.32,.46),600),pluma:({suelta:t,lado:e})=>Mu(t,e*.9-.15,1.7,e*.7,.5,.42,2e3),plumas:({suelta:t})=>{for(let e=0;e<5;e++){let n=e%2?1:-1;Mu(t,n*.7-.15,lt(1.3,2),n*lt(.4,1.3),lt(.3,1),lt(.28,.44),lt(1300,2100))}},grano:({suelta:t,mem:{lado:e=1}})=>t("grano",e*.95-.11,.16,.24,[[0,0,.5,.6,-60],[1,0,0,1,70],[1,0,0,1,80],[1,0,0,1,80],[1,0,0,1,80],[1,0,0,1,80],[0,0,0,.2,80]],1500),migas:({suelta:t,u:e,mem:{lado:n=1}})=>{for(let i=0;i<3;i++){let s=lt(-.5,.6)*n;t("",n*.95,.12,.1,[[1,0,0,1],[1,s*.6,lt(.3,.6),1,120],[0,s,0,.8,260]],lt(380,560),`width:${e*.1}px;height:${e*.1}px;border-radius:40%;background:#ffb01f`)}},resuello:({suelta:t,q:e})=>t("nubecilla",.2,.62,.36,[[0,0,0,.3],[1,.5,-.1,.9],[1,.75,-.05,1.1],[0,1.1+e*.4,.15,1.5]],800),silbido:({suelta:t,q:e,mem:{lado:n=1}})=>t("nota",-n*.75-.2,1.15,.36,[[0,0,0,.4],[1,-n*.35,.35,1,-12],[1,-n*.5+e,.8,1,12],[0,-n*.8,1.3,.9]],1500),ay:({suelta:t})=>kt(t,"!","#e2262a",1.05,4,.8,900),cucu:({suelta:t})=>kt(t,"\xA1cuc\xFA!","#e2262a",1.1,3,.46,1100)},Vg=["saluda","baila","estornuda","tropieza","picotea","picotea","asoma","salta","canta","canta","bosteza","vuela","estira","estira","pirueta","resbala","acicala","acicala"],Gg="(^|[!?.])[\\s\xA1]*",Hg=[[/\bbuenas noches[\s!.,]$/i,"bosteza"],[/\b(adi[oó]s|chao|bye)[\s!.,]$/i,"saluda"],[/^[\s¡]*hasta (luego|mañana)[!.]$/i,"saluda"],[/\b(hola|hello)[\s!.,]$/i,"saluda"],[new RegExp(Gg+"(buen[oa]s( (d[i\xED]as|tardes))?|hi|hey)[\\s!.,]$","i"),"saluda"]];var gc={};Zs(gc,{EFECTOS:()=>Kg,ESPONTANEOS:()=>Qg,FORMAS:()=>Zg,GESTOS:()=>Yg,NOMBRES:()=>Xg,PALABRAS:()=>e1,TITULO:()=>Wg});var{sin:je,cos:Li,PI:On,abs:Su,min:wy,max:Yt}=Math,Wg="Trabajo en la app",Xg={foto:"Hacer una foto",escanea:"Escanear",busca:"Buscar con la lupa",teclea:"Teclear",espera:"Esperar",repara:"Reparar",acierto:"Acierto",fallo:"Fallo",informa:"Presentar un informe",cafe:"Tomar caf\xE9"},nn=(t,e,n)=>t+(e-t)*n,ei=(t,e,n)=>_t((t-e)/(n-e)),yi=(t,e,n,i,s)=>{let r=zt((t-e)/(n-e))-1;return r<=-1?0:(1+2.7*r**3+1.7*r*r)*(1-ei(t,i,s))},pc=(t,e,n,i,s)=>{let r=Math.asin(zt((i*(n==="I"?1:-1)-.89)/.85,-1,1));t["ala"+n]=nn(t["ala"+n],r,e),t["fr"+n]=nn(t["fr"+n],1,e),s!=null&&(t.frY=nn(t.frY,1.18-.85*Li(r)-s,e))},bu=(t,e,n,{gi:i=0,ca:s=0,la:r=0,hu:a=0})=>{let o=t*Li(i)-n*je(i),l=t*je(i)+n*Li(i),c=e-.35+a,h=c*Li(s)+l*je(s);return{x:o*Li(r)+h*je(r),y:h*Li(r)-o*je(r),z:l*Li(s)-c*je(s)}},Cu=t=>-1+2*ei(t,.15,1.65)-2*ei(t,2.15,3.65),qg=t=>-1+2*ei(t,1.5,2)-2*ei(t,3.5,4),Yg={foto:{dur:3.9,animo:.3,efectos:[[1.4,"flash"],[1.85,"instantanea"]],f(t,e){let n=d(e,0,.3,3.4,3.9),i=d(e,.3,.55,1.12,1.3),s=d(e,1.12,1.25,1.35,1.46),r=d(e,1.38,1.44,1.5,1.85),a=d(e,1.72,1.84,2.1,2.25),o=d(e,2.2,2.45,3.3,3.6),l=d(e,2.72,2.8,3.3,3.45);t.parpado*=1-n,t.giro=t.giro*(1-n)+.22*o,t.ceja+=.12*d(e,.05,.2,.3,.45);let c=je((e-.45)*9.5);pc(t,i,"D",-.51-.07*c,.76+.11*c),t.alaI+=1.1*i+1.9*s+.5*r,t.cabeceo+=.16*i-.05*s-.2*r,t.ladeo+=.09*i,t.hundir+=.1*i,t.visera+=.22*i,t.bajo+=.32*i,t.pupila+=i*(-.16-.14*c)+.1*s,t.chafado+=-.09*s+.16*r-.04*a,t.ceja+=.1*s,t.boca-=.45*(i+s+r*.6),t.parpado+=d(e,1.38,1.42,1.5,1.6),t.crestaX+=.3*r,t.alaD+=.7*r,t.o+=a*.9,t.cabeceo+=.08*a,t.miraY-=a;let h=d(e,1.98,2.13,2.18,2.34);t.alaI-=1.05*h,t.frI+=h,t.alaD+=.35*a,t.ladeo+=.05*a,t.alaI+=1.75*o,t.miraX+=1.1*o,t.miraY+=.5*o,t.ladeo-=.1*o,t.feliz+=l,t.boca+=.5*o,t.rubor+=.8*l,t.chafado+=.05*l*Su(je((e-2.72)*10)),t.ceja+=.08*o}},escanea:{dur:5.4,bucle:[.6,4.6],efectos:[[.72,"haz_ida"],[2.2,"fijado_d"],[2.72,"haz_vuelta"],[4.2,"fijado_i"]],f(t,e){let n=d(e,0,.5,4.7,5.15),i=e-.6,s=Cu(i),r=d(i,.15,.5,1.3,1.65),a=d(i,2.15,2.5,3.3,3.65),o=d(i,1.58,1.7,1.95,2.15)+d(i,3.58,3.7,3.85,4),l=d(i,1.74,1.79,1.83,1.92)+d(i,3.74,3.79,3.83,3.92),c=d(e,4.72,4.86,5.1,5.35);t.parpado*=1-n,t.giro=t.giro*(1-n)+.62*s*n,t.miraX=nn(t.miraX,.5*s,n),t.miraY-=.6*n,t.cabeceo+=n*.2+.06*o-.1*c,t.hundir+=n*.08,t.ladeo-=n*.07*s,t.alaI+=n*(.55+.4*Yt(0,-s))+.25*l,t.alaD+=n*(.55+.4*Yt(0,s))+.25*l,t.bajo+=n*.25,t.visera+=.16*o,t.pupila-=n*.1+.2*o-.32*l,t.parpado+=l,t.chafado+=.08*l,t.ceja+=n*.02+.1*l+.06*c,t.boca+=-n*.35+.3*l+.5*c,t.feliz+=c;let h=(f,u)=>f*Yt(0,je(i*12.6+u));t.pieIy+=.13*h(r+a,0),t.pieDy+=.13*h(r+a,On)}},busca:{dur:5.6,animo:.1,bucle:[.75,4.75],efectos:[[3.1,"?"],[5,"brillo"]],f(t,e){let n=d(e,0,.45,4.95,5.5),i=d(e,.42,.56,4.85,5),s=e-.75,r=qg(s),a=zt(-r),o=zt(r),l=d(s,1.45,1.6,1.9,2.05)+d(s,3.45,3.6,3.85,4),c=d(e,4.8,4.95,5.3,5.5),h=d(s,.2,.8,1.1,1.4),f=.3*r,u=.2*a-.1*o+.07*h;t.parpado*=1-n,t.giro=t.giro*(1-n)+n*f,t.dx+=n*.3*r,t.pieIy+=.16*l*Yt(0,je(s*14)),t.pieDy+=.16*l*Yt(0,-je(s*14)),t.hundir+=n*.2*a+.07*h,t.bajo+=.38*d(s,.25,.5,.85,.95)+.3*d(s,2.95,3.1,3.35,3.5),t.ceja+=.07*d(s,1,1.06,1.3,1.45),t.cabeceo+=n*u,t.ladeo+=n*(.13*a-.15*o)+.06*h,t.chafado-=n*.08*o,pc(t,n,"D",-.93,.42),t.alaI+=n*(.35+.9*o),t.pupila+=.25*i-.25*d(e,.1,.3,.36,.46),t.miraX=nn(t.miraX,.2*r+.45*je(s*On),n),t.miraY-=n*(.5*a-.5*o),t.ceja+=n*(.08+.1*o),t.cejaRot+=n*(.28*o-.12*a),t.boca+=-n*.4+.75*c,t.rubor+=c*.7,un(t,"Lupa",{ala:"D",x:.93-.5*f+.05*a+.08*h,y:.65+.5*(u+.1)+.07*h,z:.2,rz:-.95-.12*a-.25*h,e:(1.72+.14*h)*yi(e,.1,.4,5.05,5.4)})}},teclea:{dur:5.6,bucle:[.7,4.9],efectos:[[.95,"codigo"],[1.3,"codigo"],[1.7,"codigo"],[2.95,"codigo"],[3.3,"codigo"],[4.16,"intro"]],f(t,e){let n=d(e,0,.45,5.05,5.5),i=e-.7,s=d(i,.02,.15,1.35,1.5),r=d(i,2.15,2.28,2.88,2.98),a=s+r,o=d(i,1.42,1.6,1.98,2.2),l=d(i,2.92,3.16,3.32,3.47),c=d(i,3.38,3.44,3.5,3.72),h=d(i,3.46,3.54,3.98,4.16),f=i*2*On*4.5;t.parpado*=1-Yt(o,l,c),t.giro=t.giro*(1-n)+n*(.86-.5*o-.12*l-.4*h),t.hundir+=n*.15+.07*r-.07*l+.05*c,t.pieIz+=n*.55,t.pieDz+=n*.7,t.frY+=n*.25-.06*r,t.frI+=n,t.frD+=n*(1-.7*l),t.alaI+=n*-.55-a*.34*je(f*1.5+1),t.alaD+=n*-.66+a*.42*je(f)+3.1*l+.3*o,t.cabeceo+=n*.1+.15*r+a*.03*je(f)-.14*o-.2*l+.14*c-.08*h,t.ladeo+=.08*o+.1*l-.06*h+.05*s*je(i*4.6),t.miraY-=n*(.8-1.2*o-.9*h),t.miraX=nn(t.miraX,.6*a*je(i*5.2)-.3*o,n),t.bajo+=n*.2*(1-o)*(1-h),t.visera+=.2*r,t.ceja+=.13*o+.13*l-.03*r,t.cejaRot+=.25*o,t.boca+=-.25*a+.45*o-.2*l+.6*h,t.feliz+=h,t.rubor+=.7*h,t.chafado+=.12*c-.07*l,t.crestaX+=.09*a*je(f)+.3*c,t.pupila+=.08*o,un(t,"Portatil",{z:1.32,y:.06+.05*c*Su(je(e*40)),rx:.02*a*je(f),e:1.05*yi(e,.05,.35,5.1,5.45)})}},espera:{dur:6,bucle:[.5,5.3],efectos:[[.95,"espera_silba"],[1.5,"espera_silba"],[2.3,"espera_reloj"],[4.45,"espera_suspira"]],f(t,e){let n=d(e,0,.4,5.4,5.9),i=e-.5,s=d(i,.05,.3,1.5,1.7),r=d(i,1.65,1.95,2.95,3.2),a=d(i,3.15,3.5,4.4,4.75),o=s*Yt(0,je(i*2*On/.4)),l=d(i,2.25,2.4,2.8,2.95),c=Yt(0,je((i-2.4)*2*On/.22))*d(i,2.36,2.4,2.78,2.84),h=n*(1-a),f=1-r+l,u=d(i,3.4,3.75,3.85,3.98),_=d(i,3.88,4,4.3,4.55),x=ei(i,3.45,3.95);t.parpado*=1-Yt(r,a),t.giro=t.giro*(1-n)+n*(-.3*s+.16*r+a*nn(.34,-.12,x)),t.ladeo+=n*(.07*s-.1*r-a*nn(.14,-.06,x)),t.pieDz+=.75*o,t.crestaX+=.1*o,t.chafado+=.03*o-.08*u+.1*_,t.miraX=nn(t.miraX,-.9*s+.5*r+a*nn(.9,-.9,x),n),t.miraY+=n*(.35*s-1.1*r+1.3*a-1.1*_),t.o+=.42*s+.5*_,t.frY+=.45*h,t.alaI-=(1.1+.42*r)*h,t.frI+=h,t.alaD+=h*(-1.2*f+.3*(1-f)+.3*c),t.frD+=h*f,t.alaI+=a*(.5+.4*u-.35*_),t.alaD+=a*(.75+.45*u-.55*_),t.cabeceo+=.22*r-.22*a+.2*_,t.ceja+=.13*r+.1*a,t.cejaRot+=.35*r-.25*a,t.bajo+=.3*a*(1-_),t.visera+=.3*_,t.boca+=-.3*r-.5*a,t.hundir+=.04*a+.12*_,t.pupila+=.06*r,t.crestaX+=.15*_}},repara:{dur:5.4,animo:.1,bucle:[.65,4.65],efectos:[[.9,"chispa"],[1.72,"chispa"],[3.12,"chispas"]],f(t,e){let n=d(e,0,.45,4.8,5.3),i=e-.65,s=(M,C)=>d(M,C,C+.22,C+.34,C+.74),r=M=>{let C=s(M,.04)+s(M,.86),I=d(M,1.68,2,2.38,2.47),U=d(M,2.4,2.48,2.54,2.8),z=d(M,2.62,2.9,3.5,3.85);return{g:C,fue:I,pum:U,uf:z,gi:-.74-.26*C-.12*I+.38*z,ca:.16+.07*C+.13*I-.22*U-.14*z,la:.1*C+.1*I-.1*z,hu:.05+.05*C+.18*I-.03*z}},{g:a,fue:o,pum:l,uf:c,gi:h,ca:f,la:u,hu:_}=r(i),x=d(i,1.9,2.1,2.34,2.42);t.parpado*=1-Yt(a,o,l),t.giro=t.giro*(1-n)+n*h,t.cabeceo+=n*f,t.ladeo+=n*u,t.hundir+=n*_,vi(t,e,x),t.chafado+=.1*o-.1*l,t.y+=.16*l,t.frY+=n*(.16+.1*o),t.frI+=n,t.frD+=n,t.alaI-=n*(.72+.2*a)*(1-c)+c*(2.1+.24*je((i-2.9)*9)),t.alaD-=n*(.98+.25*a-.55*c),t.miraX=nn(t.miraX,-.2,n),t.miraY-=n*(1-1.2*c),t.bajo+=n*.35*(1-c)+.15*o,t.visera+=n*.16*(1-c)+.24*o,t.feliz+=d(i,2.72,2.82,3.4,3.52),t.boca+=n*.3-.75*o+.3*(l+c),t.cejaRot+=.25*n*(1-c)+.2*o,t.ceja+=-.03*o+.12*(l+c),t.rubor+=.7*c+.5*o,t.crestaX+=.14*a+.25*o-.3*l,t.sudor=i>1.9&&i<2.8?(i-1.9)/.9:-1,t.pieIy+=.16*x*Yt(0,je(i*24)),t.pieIz+=.4*l;let S=r(i-.1),p=d(e-.1,0,.45,4.8,5.3),g=1.65,A=bu(-1.18,.1,1,{gi:S.gi*p,ca:S.ca*p,la:S.la*p,hu:S.hu*p}),R=[-.24-.34*S.uf-A.x,.7-.1*o-A.y,1.24-A.z],T=Math.hypot(...R),[w,b,m]=R.map(M=>M/T);un(t,"Destornillador",{x:A.x+w*.54*g,y:A.y+b*.54*g,z:A.z+m*.54*g,rz:On-Math.asin(w),rx:Math.atan2(m,b),e:g*yi(e,.1,.4,4.85,5.2)})}},acierto:{dur:1.7,animo:.35,efectos:[[.24,"destello"]],f(t,e){let n=d(e,.05,.2,1.3,1.65),i=d(e,0,.08,.1,.2),s=Yt(0,je((e-.55)*2*On/.36))*d(e,.55,.6,1.2,1.27);t.giro*=1-n,t.hundir+=.16*i,t.chafado+=.1*i-.09*d(e,.14,.24,.3,.5),t.y+=.3*Yt(0,je(zt((e-.14)/.3)*On)),t.alaI+=n*2.35,t.alaD+=n*.75,t.ladeo-=n*.1,t.feliz+=d(e,.12,.18,1.25,1.35),t.boca+=n*.5,t.ceja+=n*.09,t.rubor+=n*.8,t.cabeceo+=.26*s,t.hundir+=.06*s,t.alaI-=.55*s,t.alaD+=.3*s,t.crestaX+=.2*s,un(t,"Tic",{x:1.5,y:2.75,z:.5,rz:-.05,ry:-.15,e:yi(e,.12,.32,1.3,1.5)})}},fallo:{dur:2.5,animo:.05,efectos:[[1.45,"otravez"]],f(t,e){let n=d(e,0,.12,2.1,2.5),i=d(e,.06,.16,.85,1.1),s=d(e,.1,.15,.5,.6),r=d(e,1.1,1.3,2.05,2.35),a=Yt(0,je((e-1.35)*2*On/.36))*d(e,1.35,1.4,2,2.07);t.giro*=1-n,t.parpado*=1-Yt(i,r),t.dx-=.16*i,t.ladeo+=.17*i-.06*r,t.hundir+=.16*i,t.chafado+=.06*i,Nn(t,i,.9,1.05,.3),t.feliz-=s,t.cejaRot-=.6*i,t.ceja+=.06*i+.1*r,t.triste+=d(e,.1,.14,.95,1.05),t.crestaX+=.25*i,t.miraX+=.9*i,t.miraY+=.5*i,t.pupila-=.12*i,t.alaD+=2*r+.45*a,t.alaI+=.5*r,t.boca+=.45*r,t.y+=.1*a,t.rubor+=.6*r,t.cabeceo+=.08*a,un(t,"Equis",{x:1.5+.07*je(e*45)*d(e,.25,.3,.35,.6),y:2.55,z:.5,ry:-.15,e:yi(e,.05,.24,.95,1.15)})}},informa:{dur:4.6,animo:.2,efectos:[[1.86,"informa_toca"],[2.26,"informa_toca2"],[3.2,"destello_i"]],f(t,e){let n=d(e,0,.4,4.1,4.6),i=d(e,.1,.4,1.1,1.4),s=d(e,2.75,3,3.9,4.2),r=Yt(0,je((e-3.12)*2*On/.42))*d(e,3.12,3.17,3.88,3.96),a=d(e,1.7,1.83,1.88,2.06)+d(e,2.1,2.23,2.28,2.46),o=S=>{let p=d(S,1.15,1.5,2.6,2.9),g=d(S,2.75,3,3.9,4.2),A=d(S,.1,.4,1.1,1.4);return{gi:.56*p-.1*g,ca:.2*A+.02*p,la:.06*A-.06*p-.08*g,hu:0,e:p,a:g}},{gi:l,ca:c,la:h,e:f}=o(e),u=o(e-.09);t.parpado*=1-Yt(f,s),t.giro=t.giro*(1-n)+l,t.cabeceo+=c+.16*r+.04*a,t.ladeo+=h-.05*a,t.dx+=.05*a-.05*s,t.chafado-=.06*s+.03*f,t.hundir+=.05*i,Nn(t,i,.75,.75,.3),t.frY+=.56*f,t.frD+=f,t.alaD-=f*(1+.5*a),t.giro+=.12*a,t.alaI+=.92*f+1.08*s+.1*r,t.alaD+=.55*s,t.miraY-=i+.5*f-.3*s,t.miraX=nn(t.miraX,je((e-.3)*7),i)+.9*f*a+.8*s,t.boca+=-.3*i+.3*f+.3*a+.5*s,t.ceja+=.12*d(e,.98,1.12,1.45,1.65)+.05*f+.06*a+.05*s,t.cejaRot+=.2*f,t.bajo+=.2*i,t.feliz+=d(e,2.98,3.06,3.85,3.95),t.rubor+=.6*d(e,2.9,3.1,3.95,4.15);let _=u.e+u.a,x=bu(1.24*u.e+1.4*u.a,nn(.58,1,u.e)+1.02*u.a+.05*r,1.36-.5*u.e-.3*u.a,u);un(t,"Tablet",{...x,rx:-.06-u.ca,rz:.05-u.la-.1*_+.03*a,ry:-u.gi-.12*_,e:1.22*yi(e,.05,.35,3.9,4.14)})}},cafe:{dur:4.8,animo:.4,efectos:[[.5,"vapor"],[.8,"vapor"],[1.15,"soplo"],[2.75,"vapor"],[3.1,"vapor"],[3.45,"vapor"]],f(t,e){let n=d(e,0,.4,4.3,4.8),i=d(e,.85,1,1.3,1.45),s=d(e,1.55,1.85,2.35,2.6),r=d(e,2.55,2.75,4.1,4.35);t.giro*=1-n,t.parpado*=1-Yt(i,s,r);let a=Yt(s,.3*i);pc(t,n,"I",nn(.8,.42,a),nn(.42,.5,a)),t.miraX=nn(t.miraX,.7,n),t.miraY-=n*.9*(1-r),t.o+=.6*i,t.cabeceo+=.14*i-.2*s,t.boca-=.4*s*n,t.feliz-=d(e,1.72,1.82,2.4,2.5),t.feliz+=r,t.rubor+=d(e,2.2,2.6,4.2,4.5),t.boca+=.35*r,t.ceja+=.1*r+.05*s,t.ladeo+=.1*r*je((e-2.5)*4),t.hundir+=.12*r,t.chafado+=.05*r,t.alaD+=.3*n+.9*r*(.5+.5*je((e-2.5)*4)),t.crestaZ+=.14*d(e,2.5,2.55,2.8,3.2)*je(e*30),t.pupila+=.2*d(e,2.4,2.5,2.64,2.78),un(t,"Taza",{ala:"I",x:-.3,y:.06,z:.3,rx:-.55*s,rz:.06,e:1.45*yi(e,.1,.4,4.35,4.65)})}}},Au="M1 8V3a2 2 0 0 1 2-2h5v3H4v4zM16 1h5a2 2 0 0 1 2 2v5h-3V4h-4zM1 16h3v4h4v3H3a2 2 0 0 1-2-2zM20 16h3v5a2 2 0 0 1-2 2h-5v-3h4z",Zg={mira:[Au,"#1e86e6"],mira_ok:[Au,"#22a565"],vapor:["M10 23c-5-5 3-7 0-12-2-4 0-7 3-10-1 4 0 6 2 9 3 6-4 8-5 13z","#a9b4d2"],intro:["M18 4h3v8a3 3 0 0 1-3 3H9v4l-7-5.500L9 8v4h9z","#22a565"],otravez:["M12 3a9 9 0 1 0 8.700 6.700l-3 .8A6 6 0 1 1 12 6v3.500L18 4.800 12 0z","#1e86e6"]},us=(t,e,n=24)=>Array.from({length:n+1},(i,s)=>{let r=0,a=1;for(let o=0;o<24;o++){let l=(r+a)/2;3*(1-l)*l*l+l**3<s/n?r=l:a=l}return e(t*(3*(1-r)*r*r*.58+r**3))}),Tu=t=>({suelta:e,u:n})=>{let a=u=>.95*d(u,0,.16,1.56,1.8),o=u=>Cu(t+u-.1),l=u=>{let _=.47*u,x=2.05*u-_,S=1.3- -.78;return[_,-Math.atan2(x,S)*180/On,Math.hypot(x,S)/S]},f="linear-gradient(transparent 6%,#000 24%,#000 72%,transparent)";e("",-1.1,1.3,1,us(1.8,u=>{let[_,x,S]=l(o(u));return[a(u),_,0,S,x]}),1.8*1e3,`width:${n*2.2}px;height:${n*2.23}px;transform-origin:50% 0;background:conic-gradient(from 159deg at 50% 0,transparent,rgba(60,160,255,.5) ${21*.45}deg,rgba(175,228,255,.85) 21deg,rgba(60,160,255,.5) ${21*1.55}deg,transparent 42deg);-webkit-mask:${f};mask:${f}`),e("",-.95,-.78+.3,1,us(1.8,u=>[a(u),2.05*o(u),0,1]),1.8*1e3,`width:${n*1.9}px;height:${n*.6}px;border-radius:50%;background:radial-gradient(closest-side,rgba(110,200,255,.75),rgba(60,160,255,.25) 60%,transparent)`),e("mira",-.45,-.78+.45,.9,us(1.8,u=>[d(u,0,.16,1.4,1.52),2.05*o(u),0,1.05+.12*je(u*9)]),1.8*1e3)},Eu=t=>({suelta:e})=>e("mira_ok",t-.45,-.78+.45,.9,us(.62,n=>[d(n,0,.06,.42,.62),0,0,1.3-.45*yi(n,.02,.2,9,10)],14),620),wu=(t,e)=>({suelta:n,u:i})=>{for(let[s,r]of[[.34,420],[.62,620]])n("",t-s/2,e+s/2,.1,[[.95,0,0,.3],[.8,0,0,.8],[0,0,0,1.2]],r,`width:${i*s}px;height:${i*s}px;border-radius:50%;box-sizing:border-box;border:${i*.07}px solid #1e86e6`)},mc=(t,e,n)=>["path",{d:t,stroke:e,"stroke-width":n,"stroke-linecap":"round"}],$g=[[["circle",{cx:12,cy:12,r:10,fill:"#fff",stroke:"#2b3563","stroke-width":2.6}],mc("M12 3.800v2M12 18.200v2M3.800 12h2M18.200 12h2","#8d9ac4",1.6)],[mc("M12 12V5.800","#1e86e6",2.2),mc("M12 12h3.600","#2b3563",2.4)]],Jg={vista:"0 0 24 28",w:.8,h:.933,piezas:[["rect",{x:.5,y:.5,width:23,height:27,rx:2,fill:"#fff",stroke:"#b9c2dc"}],["rect",{x:3,y:3,width:18,height:17,rx:1,fill:"#8ccbff"}],["circle",{cx:16,cy:8,r:2.6,fill:"#ffc21f"}],["path",{d:"M3 20v-4l5-5 5 5 3-2.500 5 4V20z",fill:"#2fb67c"}]]},Ru=["{ }","01","</>","#","10","( )","="],jg=0,Kg={haz_ida:Tu(.12),haz_vuelta:Tu(2.12),fijado_d:Eu(2.05),fijado_i:Eu(-2.05),instantanea:({suelta:t})=>t(Jg,-.4,1.18,1,us(1.75,e=>{let n=ei(e,.32,.6),i=ei(e,1.5,1.75);return[d(e,0,.05,1.55,1.75),1.5*n,-.36*ei(e,0,.28)+1.5*n+.1*je(n*On),nn(.45,1,ei(e,0,.3))-.4*i,10*n+5*je(e*7)*n]}),1750),codigo:({suelta:t,q:e})=>t(Ru[jg++%Ru.length],lt(1.2,1.5),1.15,.38,[[0,-.1,-.1,.5],[1,.05,.3,1,e*30],[1,.15,.7,1,-e*30],[0,.35,1.1,.9]],1100,"color:#6485ee;font-family:ui-monospace,monospace"),intro:({suelta:t})=>t("intro",1.25,1.7,.66,[[0,0,-.3,.3],[1,0,.15,1.2],[1,0,.15,1],[0,0,.5,.9]],900),vapor:({suelta:t,q:e})=>t("vapor",.5+e*.3,1.5,.5,[[0,0,-.1,.5],[.9,e*.3,.15,.9,e*30],[.7,-e*.3,.45,1.1,-e*30],[0,e*.4,.85,1.3]],1300),soplo:({suelta:t})=>{for(let e=0;e<3;e++)t("vapor",.5,1.3-e*.12,.34,[[0,0,0,.5,80],[.9,.35+e*.12,.06,1,90],[0,.95+e*.2,.2,1.3,100]],700+e*90)},chispa:({suelta:t})=>{for(let e=0;e<3;e++)t("brillo",-1.3,.28,lt(.2,.3),[[1,0,0,.5],[1,(e-1)*.4,lt(.2,.4),1,60],[0,(e-1)*.6,.05,.3,120]],420)},chispas:({suelta:t})=>{for(let e=0;e<7;e++){let n=On*e/6,i=lt(.6,.95);t("brillo",-1.34,.3,lt(.24,.4),[[1,0,0,.5],[1,i*Li(n),i*je(n),1.1,60],[0,i*1.2*Li(n),i*je(n)-.15,.2,160]],620)}},espera_silba:({suelta:t,q:e})=>t("nota",-1.55,1.75,.44,[[0,.35,-.25,.4],[1,.05,.15,1,-15],[1,-.15+e*.3,.6,1,15],[0,e*.3,1.05,.9]],1300),espera_reloj:({suelta:t})=>$g.forEach((e,n)=>t({vista:"0 0 24 24",w:.72,h:.72,piezas:e},1.18,3.05,1,us(1.15,i=>[d(i,0,.06,.95,1.15),0,0,yi(i,0,.24,9,10),n?720*i:0]),1150)),espera_suspira:({suelta:t})=>t("humo",-1.2,1.02,.4,[[0,.15,0,.3],[.95,-.2,0,.9],[0,-.7,.12,1.5]],800),informa_toca:wu(1.05,1.1),informa_toca2:wu(1.1,.88),destello:({suelta:t})=>{for(let[e,n,i,s]of[[2,3.3,.42,0],[1.05,3.35,.3,60],[2.15,2.6,.28,90]])t("brillo",e-i/2,n+i/2,i,[[0,0,0,0,s],[1,0,.04,1.15,s+30],[0,0,.06,0,s+90]],620)},destello_i:({suelta:t})=>{for(let[e,n,i,s]of[[2.15,2.3,.4,0],[1.05,2.4,.28,60]])t("brillo",e-i/2,n+i/2,i,[[0,0,0,0,s],[1,0,.04,1.15,s+30],[0,0,.06,0,s+90]],620)},otravez:({suelta:t})=>t("otravez",-1.9,2.95,.72,us(.95,e=>[d(e,0,.08,.72,.95),0,0,yi(e,0,.22,9,10),360*ei(e,.12,.7)]),950)},Qg=["foto","foto","cafe","busca","informa"],e1=[];var Oo=[lc,uc,fc,gc],_c=(t,...e)=>Object.assign({},...e,...Oo.map(n=>n[t])),t1=_c("GESTOS"),n1=_c("EFECTOS",gu),i1=_c("FORMAS",mu),s1=Oo.flatMap(t=>t.ESPONTANEOS),r1=Oo.flatMap(t=>t.PALABRAS),Iu=Oo.map(t=>[t.TITULO,t.NOMBRES]);var{sin:Pu,abs:sn,max:Yi,sign:xc}=Math,vc=(t,e,n,i,s,r)=>{t.pieIz+=e*s*n,t.pieDz-=e*s*n,t.pieIy+=e*r*Yi(0,i),t.pieDy+=e*r*Yi(0,-i)},ds={normal:{vel:1.5,cad:4.6,peso:5,f(t,{and:e,s:n,c:i,t:s,dir:r}){let a=d(s%5.3,1.2,1.5,2.2,2.6);vc(t,e,n,i,.62,.16),t.ladeo+=e*.11*i,t.y+=e*.06*sn(i),t.chafado+=e*.035*(sn(n)-.5),t.cabeceo+=e*(.05+.07*(sn(n)-.5)),t.alaI+=e*(.4+.34*n),t.alaD+=e*(.4-.3*n),t.crestaZ+=e*.06*n,t.crestaX-=e*.08*sn(i),t.giro-=e*r*.42*a,t.miraX+=e*r*(.8-2*a),t.ceja+=e*.06*a,t.boca+=e*(.12+.3*a)}},prisa:{vel:3.4,cad:4.6,peso:0,f(t,{and:e,s:n,c:i,t:s,dir:r}){vc(t,e,n,i,.95,.2),t.cabeceo+=e*(.26+.04*i),t.y+=e*.09*sn(i),t.ladeo+=e*.06*i,t.chafado-=e*.04,t.alaI+=e*(1.25+.3*Pu(s*31)),t.alaD+=e*(1.05+.3*Pu(s*31+1.8)),t.crestaX-=e*.3,t.miraX+=e*r*1.6,t.ceja+=e*.08,t.boca+=e*.2,t.pupila-=e*.08}},saltitos:{vel:1.55,cad:3.6,peso:3,humor:.8,f(t,{and:e,s:n,c:i,dir:s}){let r=sn(n),a=r*(2-r),o=Yi(0,1-r*2.6),l=xc(n);t.y+=e*.36*a,t.chafado+=e*(.17*o-.07*a),t.hundir+=e*.1*o,t.cabeceo+=e*.09*(n*i>0?-1:1)*sn(n*i)*2,t.pieIz+=e*(.55*a-.15),t.pieDz+=e*(.3*a-.15),t.pieIy+=e*.07*a,t.alaI+=e*(.35+1.35*a),t.alaD+=e*(.35+1.05*a),t.ladeo+=e*.1*l*a,t.crestaX-=e*.25*a-e*.15*o,t.boca+=e*(.3+.3*a),t.rubor+=e*.7,t.ceja+=e*.1*a,t.miraX+=e*s,t.giro-=e*s*.2}},puntillas:{vel:.85,cad:4.4,peso:2,f(t,{and:e,s:n,c:i,t:s,dir:r}){let a=xc(n)*sn(n)**.55,o=sn(i)**1.6,l=Yi(0,i)**.8,c=Yi(0,-i)**.8,h=d(s%3.4,.7,.95,1.75,2);t.pieIz+=e*.8*a,t.pieDz-=e*.8*a,t.pieIy+=e*.26*l,t.pieDy+=e*.26*c,t.y+=e*.05*o,t.hundir+=e*(.07-.12*o),t.chafado+=e*(.07-.13*o),t.cabeceo+=e*(.15-.06*o)*(1-h),t.ladeo+=e*.09*i,t.frI+=e*h,t.frD+=e*h,t.frY+=e*.45*h,t.alaI+=e*((1.15+.3*i)*(1-h)-1.05*h),t.alaD+=e*((.95-.3*i)*(1-h)-1.2*h),t.visera+=e*.2*(1-h),t.pupila-=e*.1*h,t.giro-=e*r*1.15*h,t.miraX+=e*r*(1.8-3.6*h),t.boca-=e*.5,t.ceja+=e*.13*h,t.cejaRot+=e*.2*r*(1-h)}},marcha:{vel:1.35,cad:3.7,peso:2,f(t,{and:e,s:n,c:i,dir:s}){let r=o=>Yi(0,o)**.6,a=xc(n)*sn(n)**.6;t.pieIz+=e*(1.05*r(i)-.35*r(-i)),t.pieDz+=e*(1.05*r(-i)-.35*r(i)),t.pieIy+=e*.26*r(i),t.pieDy+=e*.26*r(-i),t.chafado+=e*(-.08+.09*(1-sn(i))**2),t.cabeceo-=e*.17,t.y+=e*.06*sn(i),t.ladeo-=e*.05*i,t.alaI+=e*(.85-.75*a),t.alaD+=e*(.85+.75*a),t.crestaX+=e*.16*(.5-sn(i)),t.crestaZ+=e*.05*i,t.visera+=e*.2,t.boca-=e*.5,t.rubor+=e*.5,t.hundir-=e*.05*sn(i),t.ceja+=e*.11,t.miraY+=e*.8,t.miraX+=e*s*.6,t.giro-=e*s*.15}},contoneo:{vel:1.15,cad:4.2,peso:3,humor:.5,f(t,{and:e,s:n,c:i,dir:s}){vc(t,e,n,i,.5,.24),t.ladeo+=e*.27*i,t.giro+=e*(.3*n-s*.3),t.y+=e*.05*sn(i),t.chafado+=e*.06*(sn(n)-.4),t.alaI+=e*(.85-.4*i),t.alaD+=e*(.85+.4*i),t.crestaZ-=e*.16*n,t.cabeceo-=e*.04,t.bajo+=e*.08,t.boca+=e*(.25+.2*sn(i)),t.rubor+=e*.6,t.miraX-=e*1.2*i,t.ceja+=e*.06}},cansado:{vel:.7,cad:5,peso:1,humor:-1,f(t,{and:e,s:n,c:i,t:s,dir:r}){let a=d(s%4.4,2,2.5,2.8,3.5),o=Yi(0,i)**2;t.pieIz+=e*.42*n,t.pieDz-=e*.34*n,t.pieDy+=e*.05*Yi(0,-i),t.cabeceo+=e*(.23+.06*o-.13*a),t.hundir+=e*(.07-.04*o-.05*a),t.chafado+=e*(.05-.07*a),t.ladeo+=e*(.09*i+.04),t.dx+=e*r*.07*n,t.alaI+=e*(.06+.1*n),t.alaD+=e*(.02-.12*n),t.frY+=e*.12,t.crestaX+=e*(.42-.15*a),t.crestaZ+=e*.1*i,t.parpado+=e*(.4+.3*a+.08*n),t.boca-=e*.75*(1-a),t.triste+=e*(1-2*a),t.cejaRot-=e*(.5-.2*a),t.ceja+=e*.03,t.miraY-=e*1.2,t.o+=e*.45*a,t.giro-=e*r*.2}}},a1={normal:"Paseo",prisa:"Con prisa",saltitos:"A saltitos",puntillas:"De puntillas",marcha:"Desfilando",contoneo:"Contoneo",cansado:"Cansado"};var{ESPONTANEOS:o1,PALABRAS:l1,NEUTRA:yc,COSAS:c1,lim:yt,suave:Lu,azar:ti}=Bo,Du="textarea,input:not([type=hidden],[type=file],[type=checkbox],[type=radio],[type=button],[type=submit],[type=reset],[type=image],[type=range],[type=color])",h1=4.5,u1=4.22,d1=.28;function Nu(t,{crearMotor:e,modelo:n,alto:i=112,fps:s=30,siesta:r=45,pausa:a=[2,5],extras:o={},campo:l=null}){if(t.matches("input,textarea"))throw new Error("Cubit: `caja` tiene que ser el contenedor del campo, no el propio campo");let[c,h,f]=["GESTOS","EFECTOS","FORMAS"].map(Z=>({...Bo[Z],...o[Z]})),u=i/2.75,_=Math.round(h1*u),x=Math.round(u1*u),S=d1*u,p=matchMedia("(prefers-reduced-motion: reduce)"),g=l||t.querySelector(Du),A=(Z,Q,ze)=>{let Ke=document.createElement(Z);return Ke.style.cssText=Q,ze?.appendChild(Ke),Ke},R=A("div","position:absolute;top:0;left:0;width:100%;height:0;margin:0;padding:0;overflow-x:clip;overflow-y:visible;pointer-events:none;z-index:2");R.setAttribute("aria-hidden","true"),R.dataset.cubit="";let T=A("div","position:absolute;left:0;top:0;will-change:transform",R),w=A("i",`position:absolute;left:${-u*1.35}px;top:${-u*.16}px;width:${u*2.7}px;height:${u*.32}px;border-radius:50%;background:radial-gradient(closest-side,rgba(70,35,30,.42),transparent)`,T),b=A("canvas",`position:absolute;left:${-_/2}px;top:${S-x}px;width:${_}px!important;height:${x}px!important;max-width:none!important;max-height:none!important;display:block`,T),m=A("b",`position:absolute;left:${-u}px;top:${-u*2.5}px;width:${u*2}px;height:${u*2.45}px;pointer-events:auto;cursor:pointer`,T),M=e(b,pu(n)),C=M.nodos,I=Object.fromEntries(Object.entries(C).map(([Z,Q])=>[Z,{x:Q.position.x,y:Q.position.y,z:Q.position.z}])),U=0;function z(){let Z=Math.min(devicePixelRatio||1,2);Z!==U&&M.tam(_,x,U=Z)}z();let D=getComputedStyle(t).position==="static",H=t.style.position;D&&(t.style.position="relative"),t.appendChild(R);let V,ee=()=>{for(V=t.parentElement;V&&V!==document.documentElement&&getComputedStyle(V).overflowX==="visible";)V=V.parentElement},W=0,ne=0;function Y(Z){let Q=0,ze=0;if(!Z){let Ke=t.getBoundingClientRect(),Tt=0,Nt=document.documentElement.clientWidth;if(V&&V!==document.documentElement){let Kt=V.getBoundingClientRect();Tt=Math.max(Tt,Kt.left+V.clientLeft),Nt=Math.min(Nt,Kt.left+V.clientLeft+V.clientWidth)}Q=Math.floor(yt(Ke.left-Tt,0,u*3)),ze=Math.floor(yt(Nt-Ke.right,0,u*3))}Q===W&&ze===ne||(W=Q,ne=ze,R.style.left=`${-Q}px`,R.style.width=`calc(100% + ${Q+ze}px)`,T.style.left=`${Q}px`)}ee(),Y(p.matches);let te=t.clientWidth,me=te*.72,_e=null,Ge=0,K=0,ae=0,Ae=0,le=null,he=0,Ne=0,st=null,Ue="",nt=1.2,rt=0,Ce=0,Lt=2,Mt=0,Vt=null,ft=-99,Gt=!0,Dt=!1,Zt=!0,rn={},jt=0,N=0,Ct=0,pt=0,ut=0,fe=0,mt={t:0,ceja:0,rot:0,ladeo:0,boca:0,bajo:0},Ie=[],De=0,E=!1,v=!1,B=0,se=ds.normal,j={},pe={cabeceo:1,ladeo:1,chafado:1,alaI:1,alaD:1,ceja:1,cejaRot:1,pupila:1,corazon:1,estrella:1,cejaV:1},ce={},$={parpado:1,feliz:1,o:1,triste:1},J={gota1:1,gota2:1,sudor:1,vuelta:1,dx:1},k={...yc},be={ms:0,n:0,fps:0},P=()=>Math.min(te/2,u*1.45),q=Z=>yt(Z,P(),te-P());function ie(Z){!c[Z]||p.matches||(le&&re(),le=c[Z],rn={},he=0,Ne=0,E=v=!1,Ue=Z,_e=null,Ce=0,rt=ae,B=yt(B+(le.animo||0),-1,1))}function oe(){let Z=Object.values(ds).map(ze=>[ze,ze.peso*(1+(ze.humor||0)*B*3>0?1+(ze.humor||0)*B*3:0)]),Q=Math.random()*Z.reduce((ze,[,Ke])=>ze+Ke,0);return(Z.find(([,ze])=>(Q-=ze)<0)||[ds.normal])[0]}function xe(){if(ae-rt>r){Ce=1;return}if(Math.random()<.5)_e=q(ti(0,te)),se=oe(),Math.abs(_e-me)<u&&(_e=null),nt=ti(.6,1.5);else{let Z=o1.filter(ze=>ze!==Ue),Q=rt;ie(Z[Math.random()*Z.length|0]),rt=Q,v=!0,nt=ti(...a)}}function ve(Z,Q,ze,Ke,Tt){let Nt=(Ut,Le,Ft)=>{let Sn=document.createElementNS("http://www.w3.org/2000/svg",Ut);for(let y in Le)Sn.setAttribute(y,Le[y]);return Ft.appendChild(Sn),Sn},Kt=Nt("svg",{viewBox:Q,width:ze,height:Ke},Z);Kt.style.cssText="display:block;max-width:none;overflow:visible";for(let[Ut,Le]of Tt)Nt(Ut,Le,Kt)}function Fe(Z,Q,ze,Ke,Tt,Nt,Kt=""){let Ut=A("span",`position:absolute;left:${Q*u}px;top:${-ze*u}px;font:800 ${Ke*u}px/1 system-ui,sans-serif;white-space:nowrap;opacity:0;${Kt}`);Z.piezas?ve(Ut,Z.vista,Z.w*u,Z.h*u,Z.piezas):f[Z]?ve(Ut,"0 0 24 24",Ke*u,Ke*u,[["path",{fill:f[Z][1],d:f[Z][0]}]]):Ut.textContent=Z,T.appendChild(Ut),Ut.animate(Tt.map(([Le,Ft,Sn,y,L=0])=>({opacity:Le,transform:`translate(${Ft*u}px,${-Sn*u}px) scale(${y}) rotate(${L}deg)`})),{duration:Nt,easing:"ease-out"}).onfinish=()=>Ut.remove()}function re(){jt=Math.atan2(Math.sin(k.vuelta),Math.cos(k.vuelta)),N=k.dx;for(let Z of T.querySelectorAll("span"))Z.getAnimations().forEach(Q=>{Q.onfinish=null,Q.pause()}),Z.animate([{opacity:getComputedStyle(Z).opacity},{opacity:0}],140).onfinish=()=>Z.remove()}function Xe(Z){h[Z]?.({suelta:Fe,u,lado:Math.random()<.5?-1:1,q:ti(-.3,.3),mem:rn})}function Ee(){if(!g?.isConnected)return me;let Z=getComputedStyle(g),Q=Ee.c||=document.createElement("canvas").getContext("2d");Q.font=`${Z.fontWeight} ${Z.fontSize} ${Z.fontFamily}`;let ze=g.value.slice(0,g.selectionStart??g.value.length).split(`
`).pop(),Ke=g.getBoundingClientRect(),Tt=t.getBoundingClientRect(),Nt=parseFloat(Z.paddingLeft)||0;return Ke.left-Tt.left+Nt+Math.min(Q.measureText(ze).width,Math.max(0,Ke.width-Nt*2))}function ye(Z){ae+=Z;let Q={...yc,cosas:{},mem:rn},ze=ae-ft<2.5;if(le)if(he+=Z,st&&le===c[st]){let[Le,Ft]=le.bucle||[0,le.dur];if(he>Ft)for(he-=Ft-Le,Ne=0;le.efectos?.[Ne]?.[0]<he;)Ne++}else he>le.dur&&(le=null);else if(st&&_e==null)ie(st);else if(ze){let Le=q(Ee()+u*1.2);Math.abs(Le-me)>u*.8&&(_e=Le,se=ds.prisa)}else!Ce&&_e==null&&De<.15&&(nt-=Z)<0&&xe();let Ke=0;if(_e!=null&&!le){let Le=_e-me;Math.abs(Le)<3?_e=null:Ke=Math.sign(Le)*Math.min(u*se.vel,Math.abs(Le)*4+8)}Ge+=(Ke-Ge)*Math.min(1,Z*9),me=q(me+Ge*Z);let Tt=yt(Math.abs(Ge)/(u*Math.min(.9,se.vel*.6)));if(K+=Math.abs(Ge)/u*Z*se.cad,Tt>.01&&se.f(Q,{and:Tt,s:Math.sin(K),c:Math.cos(K),t:ae,dir:Math.sign(Ge)}),Ae=Tt>.15?Math.sign(Ge)*.95:0,Tt<.15&&!Ce)if(ze){let Le=yt((Ee()-me)/(u*2),-1,1);Ae=Le*.5,Q.miraX=Le,Q.miraY=-1,Q.cabeceo+=.16+.05*Math.max(0,Math.sin(ae*5)),Q.ceja+=.05}else if(Vt&&ae-Vt.t<6){let Le=t.getBoundingClientRect(),Ft=Vt.x-Le.left-me,Sn=Vt.y-Le.top+u*1.4;Ae=yt(Ft/420,-1,1)*.7,Q.miraX=yt(Ft/200,-1,1),Q.miraY=yt(-Sn/200,-1,1),Q.cabeceo+=yt(Sn/700,-.16,.2)}else Ae=.28*Math.sin(ae*.5),Q.miraX=Math.sin(ae*.9)*.7;if(Q.giro+=Ae,ae>mt.t&&(mt={t:ae+ti(1.4,3.8),ceja:ti(-.02,.1),rot:ti(-.22,.22),ladeo:ti(-.09,.09),boca:ti(-.45,.4),bajo:Math.random()<.35?ti(.2,.4):0}),!Ce&&!le&&(Q.ceja+=mt.ceja,Q.cejaRot+=mt.rot,Q.ladeo+=mt.ladeo*(1-Tt),Q.boca+=mt.boca,Q.bajo+=mt.bajo*(1-Tt)),B*=Math.exp(-Z/14),!Ce&&!le){let Le=Math.max(0,-B),Ft=Math.max(0,B);Q.boca+=.4*Ft-.5*Le,Q.cejaRot-=.3*Le,Q.visera+=.16*Le,Q.crestaX+=.15*Le,Q.bajo+=.22*Ft,Q.triste+=Le>.55?1:0}if(Q.rubor+=yt(De),De*=Math.exp(-Z/3),Q.chafado+=.014*Math.sin(ae*(Ce?1.6:2.6))*(Ce?2.2:1),(Lt-=Z)<0&&(Lt=Math.random()<.2?.28:ti(2,5.5)),Lt<.15&&!Ce&&(Q.parpado=1),Ce&&(Q.hundir=.3,Q.parpado=1,Q.feliz=-1,Q.boca=.15,Q.cabeceo=.1,Q.giro=.3,Q.pieIz=Q.pieDz=.55,Q.ceja=-.03,Q.crestaX=.12,(Mt-=Z)<0&&(Xe("z"),Mt=1.5)),le)for(le.f(Q,he);le.efectos?.[Ne]?.[0]<he;)Xe(le.efectos[Ne++][1]);Q.parpado*=1-yt(Math.max(Q.corazon,Q.estrella,Q.espiral)*2);let Nt=1-Math.exp(-Z*20),Kt=1-Math.exp(-Z*8),Ut=1-Math.exp(-Z*38);Q.vuelta+=jt,Q.dx+=N,jt*=Math.exp(-Z*9),N*=Math.exp(-Z*9);for(let Le in j)!Q.cosas[Le]&&j[Le].e>.03&&(Q.cosas[Le]=j[Le],j[Le].e*=Math.exp(-Z*16));j=Q.cosas,delete Q.cosas,delete Q.mem;for(let Le in Q)if(J[Le])k[Le]=Q[Le];else if(pe[Le])for(let Ft=0;Ft<3;Ft++)ce[Le]=(ce[Le]||0)+((Q[Le]-k[Le])*620-(ce[Le]||0)*31)*Z/3,k[Le]+=ce[Le]*Z/3;else k[Le]+=(Q[Le]-k[Le])*(Le==="giro"?Kt:$[Le]?Ut:Nt);fe+=(-k.ladeo*1.6-Ge/u*.05-ut)*160*Z,fe*=Math.exp(-Z*7),ut+=fe*Z}let He=(Z,Q)=>{Z.visible=Q>.02,Z.scale.x=Z.scale.y=Z.scale.z=Math.max(Q,.001)};function Et(Z,Q,ze,Ke,Tt,Nt,Kt){if(Z.visible=Q>=0,Q<0)return;let Ut=Math.min(1,Q*5)*(1-Lu((Q-.85)/.15));Z.scale.x=Z.scale.y=Z.scale.z=Math.max(Ut,.001),Z.position.x=ze+(Tt-ze)*Q,Z.position.y=Ke+(Nt-Ke)*Q*Q,Z.position.z=Kt}function fn(){let Z=yt(k.feliz,-1,1),Q=yt(Math.max(k.parpado,Math.abs(Z))),ze=C.Cuerpo;C.Cubit.rotation.y=k.giro+k.vuelta,ze.position.y=I.Cuerpo.y-k.hundir,ze.rotation.x=k.cabeceo,ze.rotation.z=k.ladeo,ze.scale.x=ze.scale.z=1+k.chafado*.5,ze.scale.y=1-k.chafado;for(let[G,F,O,ue,Te]of[[C.Ala_izquierda,I.Ala_izquierda,k.alaI,k.frI,1],[C.Ala_derecha,I.Ala_derecha,k.alaD,k.frD,-1]])G.rotation.z=Te*O,G.position.x=F.x-Te*.16*ue,G.position.y=F.y-k.frY,G.position.z=F.z+.62*yt(ue);let Ke=(G,F,O)=>{G.visible=F>.02,G.rotation.x=(O?1:-1)*Math.PI*(1-yt(F))};C.Parpados.scale.z=.4,C.Parpados.rotation.z=k.inclina,Ke(C.Parpado,Lu(Q)),Ke(C.Parpado_bajo,k.bajo*(1-Q),!0),Ke(C.Visera,k.visera*(1-Q));let Tt=Q>.7,Nt=Math.max(k.corazon,k.estrella,k.espiral);C.Arco_ojo.visible=Tt,C.Arco_ojo.scale.y=Z>0?-.4+1.4*Z:-.4+.3*Z,C.Ojo.position.x=I.Ojo.x+k.miraX*.028,C.Ojo.position.y=I.Ojo.y+k.miraY*.028,C.Ojo.scale.x=C.Ojo.scale.y=k.pupila,C.Brillos.visible=Nt<.3&&Q<.62,C.Brillos.position.x=k.miraX*.05,C.Brillos.position.y=k.miraY*.05,C.Brillos.position.z=I.Brillos.z+.03*yt(Math.hypot(Math.min(0,k.miraX),Math.min(0,k.miraY))/1.4),He(C.Ojo_corazon,k.corazon),He(C.Ojo_estrella,k.estrella),He(C.Ojo_espiral,k.espiral),C.Ojo_estrella.rotation.z=Math.sin(ae*5)*.2,C.Ojo_espiral.rotation.z=ae*7;let Kt=k.cejaV>.3;C.Ceja_V.visible=Kt,C.Ceja.visible=!Kt,C.Ceja_V.position.y=I.Ceja_V.y+(1-k.cejaV)*.12,C.Ceja.position.y=I.Ceja.y+k.ceja-.05*yt(k.parpado),C.Ceja.rotation.z=k.cejaRot;let Ut=k.triste>.5,Le=!Ut&&k.o>.15;C.Boca_triste.visible=Ut,C.Boca_o.visible=Le,C.Mandibula.visible=!Ut&&!Le,C.Boca_o.scale.x=.6+.4*k.o,C.Boca_o.scale.y=.4+.7*k.o,C.Mandibula.scale.y=.22+.78*yt(k.boca,0,1.2);let Ft=k.rubor>.2?.6+.4*yt(k.rubor):0;He(C.Mejilla_izquierda,Ft),He(C.Mejilla_derecha,Ft),Et(C.Gota_1,k.sudor>=0?k.sudor:k.gota1,...k.sudor>=0?[.8,1.72,.84,1.2,.72]:[.34,.82,.5,.1,.86]),Et(C.Gota_2,k.gota2,-.34,.82,-.5,.1,.86),C.Pata_izquierda.rotation.x=-k.pieIz,C.Pata_derecha.rotation.x=-k.pieDz,C.Pata_izquierda.position.y=I.Pata_izquierda.y+k.pieIy,C.Pata_derecha.position.y=I.Pata_derecha.y+k.pieDy,C.Cresta.rotation.x=k.crestaX+k.chafado*.5,C.Cresta.rotation.z=yt(ut,-.35,.35)+k.crestaZ,C.Cresta.scale.y=1-k.chafado*.8;for(let G of c1){let F=C[G],O=j[G];if(!F||(F.visible=!!O&&O.e>.02,!F.visible))continue;let{x:ue,y:Te,z:ge}=O;if(O.ala){let Me=O.ala==="I",Pe=Me?1:-1,Oe=Me?k.alaI:k.alaD,Ye=Me?k.frI:k.frD;ue+=Pe*(1.05-.16*Ye+.85*Math.sin(Oe)),Te+=1.18-k.frY-.85*Math.cos(Oe),ge+=.48+.62*yt(Ye)}F.position.x=ue,F.position.y=Te,F.position.z=ge,F.rotation.x=O.rx,F.rotation.y=O.ry,F.rotation.z=O.rz,F.scale.x=F.scale.y=F.scale.z=Math.max(O.e,.001)}let Sn=yt(k.oculto)*u*2.75,y=Math.max(0,k.y)*u;T.style.transform=`translate3d(${(me+k.dx*u).toFixed(2)}px,0,0)`,b.style.transform=`translate3d(0,${(Sn-y).toFixed(2)}px,0)`;let L=Sn-y;b.style.clipPath=L>.5?`inset(0 0 ${(L+S).toFixed(1)}px 0)`:"",w.style.transform=`scale(${(1-yt(k.y)*.45).toFixed(3)})`,w.style.opacity=(1-yt(k.y)*.5)*(1-yt(k.oculto*3)),m.style.pointerEvents=p.matches||k.oculto>.1?"none":"auto"}function Xs(Z){if(Ct=0,!Gt||!Zt||document.hidden)return;Ct=requestAnimationFrame(Xs);let Q=1e3/(Ce&&!le?12:s),ze=Z-pt;if(ze<Q-2)return;pt=Z;let Ke=performance.now();Y(),z(),ye(Math.min(ze/1e3,.1)),fn(),M.pintar();let Tt=performance.now()-Ke;be.ms+=(Tt-be.ms)*.05,be.fps+=(1e3/ze-be.fps)*.1,be.n++}function Wn(){if(!Dt){if(p.matches){cancelAnimationFrame(Ct),Ct=0,re(),le=_e=null,Ce=Ge=ut=fe=jt=N=De=0,j={};for(let Z in ce)ce[Z]=0;Object.assign(k,yc,{giro:-.3}),Y(!0),z(),Gt&&(fn(),M.pintar());return}Zt||Y(!0),!Ct&&Gt&&Zt&&!document.hidden&&(pt=performance.now(),Ct=requestAnimationFrame(Xs))}}let qs=()=>{rt=ae,Ce&&(Ce=0,nt=.8,ie("cosquillas"))},fs=new AbortController,Mn=(Z,Q,ze)=>Z.addEventListener(Q,ze,{signal:fs.signal,passive:!0});Mn(window,"pointermove",Z=>{if(Vt={x:Z.clientX,y:Z.clientY,t:ae},Ce){let Q=b.getBoundingClientRect();Math.hypot(Z.clientX-Q.left-_/2,Z.clientY-Q.top-x/2)<_*.7&&qs()}else rt=ae}),Mn(document,"visibilitychange",Wn),Mn(window,"resize",()=>{ee(),p.matches&&Wn()}),Mn(p,"change",Wn),m.addEventListener("mousedown",Z=>Z.preventDefault(),{signal:fs.signal}),Mn(m,"click",Z=>{Z.stopPropagation(),Ie=Ie.filter(Q=>ae-Q<4),Ie.push(ae),Ie.length>7?(Ie=[],ie("marea")):Ie.length===5?ie("enfada"):le!==c.enfada&&ie(Ie.length>2?"rie":"cosquillas")}),Mn(m,"pointermove",Z=>{De+=Math.min(30,Math.hypot(Z.movementX||0,Z.movementY||0))/700,De>1&&(!le||v)&&(De=0,ie("enamora"))}),Mn(m,"pointerleave",()=>{De=0});let ni=Z=>{let Q=l||(Z.target.matches?.(Du)?Z.target:null);return Q&&(g=Q),!!Q};Mn(l||t,"input",Z=>{if(!ni(Z)||(Ce&&qs(),rt=ft=ae,le===c.asoma||p.matches))return;let Q=g.value.slice(0,g.selectionStart??g.value.length),ze=l1.find(([Ke])=>Ke.test(Q))?.[1];if(ze){if(E&&le===c[ze])return;ie(ze),E=!0,ft=ae}else le&&!E&&!(st&&le===c[st])&&(re(),le=null)}),Mn(l||t,"focusin",Z=>{ni(Z)&&Ce&&qs()});let ps=new Set,ms=new IntersectionObserver(Z=>{for(let Q of Z)ps[Q.isIntersecting?"add":"delete"](Q.target);Zt=ps.size>0,Wn()});ms.observe(t),ms.observe(b);let Ys=new ResizeObserver(()=>{te=t.clientWidth,me=q(me),_e!=null&&(_e=q(_e)),p.matches&&Wn()});return Ys.observe(t),Mn(b,"webglcontextlost",()=>{R.style.display="none",Gt=!1}),Mn(b,"webglcontextrestored",()=>{R.style.display="",Gt=!0,Wn()}),Wn(),{haciendo:()=>le?Ue:Ce?"duerme":null,haz:ie,coste:be,dur:Z=>c[Z].dur,estado(Z){if(!((Z||null)===st||Z&&!c[Z])){if(!Z&&le&&le===c[st]&&le.bucle)if(he<le.bucle[0])re(),le=null;else for(he=Math.max(he,le.bucle[1]),Ne=0;le.efectos?.[Ne]?.[0]<he;)Ne++;st=Z||null,st&&ie(st)}},motor:M.nombre,gestos:Object.keys(c),duerme(){le&&re(),st=null,le=_e=null,Ce=1,Vt=null,rt=ae-r},get x(){return me},get ancho(){return te},ve(Z,Q="normal"){_e=q(Z),se=ds[Q]||ds.normal,le&&re(),le=null,Ce=0},_paso(Z,Q){ye(Z),Q||(fn(),M.pintar())},_para(){cancelAnimationFrame(Ct),Ct=0,Gt=!1},destruir(){Dt||(Dt=!0,Gt=!1,cancelAnimationFrame(Ct),fs.abort(),ms.disconnect(),Ys.disconnect(),M.destruir(),R.remove(),D&&!t.querySelector(":scope > [data-cubit]")&&(t.style.position=H))}}}var Fy=(t,e)=>Nu(t,{crearMotor:fu,...e});export{Iu as NOMBRES,a1 as NOMBRES_ANDARES,Fy as montarCubit};
