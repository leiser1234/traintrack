(()=>{var Dd=0,mh=1,Nd=2;var fs=1,Ud=2,ur=3,ni=0,Je=1,Ee=2,ps=0,dr=1,gh=2,xh=3,_h=4,Fd=5;var ms=100,Od=101,Bd=102,zd=103,kd=104,Hd=200,Gd=201,Vd=202,Wd=203,vh=204,yh=205,Xd=206,qd=207,$d=208,Yd=209,Jd=210,Zd=211,Kd=212,jd=213,Qd=214,ya=0,Ma=1,ba=2,Js=3,Sa=4,wa=5,Ea=6,Ta=7,Mh=0,tf=1,ef=2,ii=0,bh=1,Sh=2,wh=3,go=4,Eh=5,Th=6,Ah=7;var Rh=300,_i=301,Hi=302,xo=303,_o=304,Kn=1e3,Jn=1001,Aa=1002,Pe=1003,ol=1004;var Ch=1005;var $e=1006,nf=1007;var vi=1008;var fn=1009,Ih=1010,Ph=1011,fr=1012,al=1013,Hn=1014,ln=1015,Gn=1016,ll=1017,cl=1018,gs=1020,Lh=35902,Dh=35899,Nh=1021,Uh=1022,Vn=1023,jn=1026,si=1027,hl=1028,ul=1029,Gi=1030,dl=1031;var fl=1033,vo=33776,yo=33777,Mo=33778,bo=33779,pl=35840,ml=35841,gl=35842,xl=35843,_l=36196,vl=37492,yl=37496,Ml=37488,bl=37489,So=37490,Sl=37491,wl=37808,El=37809,Tl=37810,Al=37811,Rl=37812,Cl=37813,Il=37814,Pl=37815,Ll=37816,Dl=37817,Nl=37818,Ul=37819,Fl=37820,Ol=37821,Bl=36492,zl=36494,kl=36495,Hl=36283,Gl=36284,wo=36285,Vl=36286;var zr=2300,Ra=2301,_a=2302,sh=2303,rh=2400,oh=2401,ah=2402;var sf=3200;var Wl=0,rf=1,yi="",on="srgb",kr="srgb-linear",Hr="linear",ve="srgb";var va=7680;var of=519,af=512,lf=513,cf=514,Fh=515,hf=516,uf=517,Oh=518,Bh=519,zh=35044;var kh="300 es",Rn=2e3,Zs=2001;function Zp(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var Kp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Kp.Float16Array=Float16Array);function jp(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Gr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function df(){let s=Gr("canvas");return s.style.display="block",s}var Wu={},Ks=null;function Vr(...s){let t="THREE."+s.shift();Ks?Ks("log",t,...s):console.log(t,...s)}function ff(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function $t(...s){s=ff(s);let t="THREE."+s.shift();if(Ks)Ks("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function qt(...s){s=ff(s);let t="THREE."+s.shift();if(Ks)Ks("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function Cn(...s){let t=s.join(" ");t in Wu||(Wu[t]=!0,$t(...s))}function pf(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var mf={[ya]:ya,[ba]:Ea,[Sa]:Sa,[Js]:wa,[Ma]:Ma,[Ea]:ba,[Ta]:Ta,[wa]:Js},Qn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},Qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Cc=Math.PI/180,Ca=180/Math.PI;function Vi(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Qe[s&255]+Qe[s>>8&255]+Qe[s>>16&255]+Qe[s>>24&255]+"-"+Qe[t&255]+Qe[t>>8&255]+"-"+Qe[t>>16&15|64]+Qe[t>>24&255]+"-"+Qe[e&63|128]+Qe[e>>8&255]+"-"+Qe[e>>16&255]+Qe[e>>24&255]+Qe[n&255]+Qe[n>>8&255]+Qe[n>>16&255]+Qe[n>>24&255]).toLowerCase()}function oe(s,t,e){return Math.max(t,Math.min(e,s))}function Qp(s,t){return(s%t+t)%t}function Ic(s,t,e){return(1-e)*s+e*t}function Xl(s){return Math.pow(2,Math.floor(Math.log2(s)))}function ql(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function gf(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=ql(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function xf(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=ql(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var qh=class qh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};qh.prototype.isVector2=!0;var rt=qh,Oe=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3],u=r[o+0],p=r[o+1],f=r[o+2],x=r[o+3];if(d!==x||l!==u||c!==p||h!==f){let m=l*u+c*p+h*f+d*x;m<0&&(u=-u,p=-p,f=-f,x=-x,m=-m);let g=1-a;if(m<.9995){let v=Math.acos(m),b=Math.sin(v);g=Math.sin(g*v)/b,a=Math.sin(a*v)/b,l=l*g+u*a,c=c*g+p*a,h=h*g+f*a,d=d*g+x*a}else{l=l*g+u*a,c=c*g+p*a,h=h*g+f*a,d=d*g+x*a;let v=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=v,c*=v,h*=v,d*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=r[o],u=r[o+1],p=r[o+2],f=r[o+3];return t[e]=a*f+h*d+l*p-c*u,t[e+1]=l*f+h*u+c*d-a*p,t[e+2]=c*f+h*p+a*u-l*d,t[e+3]=h*f-a*d-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),d=a(r/2),u=l(n/2),p=l(i/2),f=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*p*f,this._y=c*p*d-u*h*f,this._z=c*h*f+u*p*d,this._w=c*h*d-u*p*f;break;case"YXZ":this._x=u*h*d+c*p*f,this._y=c*p*d-u*h*f,this._z=c*h*f-u*p*d,this._w=c*h*d+u*p*f;break;case"ZXY":this._x=u*h*d-c*p*f,this._y=c*p*d+u*h*f,this._z=c*h*f+u*p*d,this._w=c*h*d-u*p*f;break;case"ZYX":this._x=u*h*d-c*p*f,this._y=c*p*d+u*h*f,this._z=c*h*f-u*p*d,this._w=c*h*d+u*p*f;break;case"YZX":this._x=u*h*d+c*p*f,this._y=c*p*d+u*h*f,this._z=c*h*f-u*p*d,this._w=c*h*d-u*p*f;break;case"XZY":this._x=u*h*d-c*p*f,this._y=c*p*d-u*h*f,this._z=c*h*f+u*p*d,this._w=c*h*d+u*p*f;break;default:$t("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-i)*p}else if(n>a&&n>d){let p=2*Math.sqrt(1+n-a-d);this._w=(h-l)/p,this._x=.25*p,this._y=(i+o)/p,this._z=(r+c)/p}else if(a>d){let p=2*Math.sqrt(1+a-n-d);this._w=(r-c)/p,this._x=(i+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+d-n-a);this._w=(o-i)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(oe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},$h=class $h{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Xu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Xu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-r*i),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=i+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Pc.copy(this).projectOnVector(t),this.sub(Pc)}reflect(t){return this.sub(Pc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};$h.prototype.isVector3=!0;var D=$h,Pc=new D,Xu=new Oe,Yh=class Yh{constructor(t,e,n,i,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],p=n[5],f=n[8],x=i[0],m=i[3],g=i[6],v=i[1],b=i[4],y=i[7],w=i[2],M=i[5],_=i[8];return r[0]=o*x+a*v+l*w,r[3]=o*m+a*b+l*M,r[6]=o*g+a*y+l*_,r[1]=c*x+h*v+d*w,r[4]=c*m+h*b+d*M,r[7]=c*g+h*y+d*_,r[2]=u*x+p*v+f*w,r[5]=u*m+p*b+f*M,r[8]=u*g+p*y+f*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,u=a*l-h*r,p=c*r-o*l,f=e*d+n*u+i*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/f;return t[0]=d*x,t[1]=(i*c-h*n)*x,t[2]=(a*n-i*o)*x,t[3]=u*x,t[4]=(h*e-i*l)*x,t[5]=(i*r-a*e)*x,t[6]=p*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Cn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Lc.makeScale(t,e)),this}rotate(t){return Cn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Lc.makeRotation(-t)),this}translate(t,e){return Cn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Lc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Yh.prototype.isMatrix3=!0;var Qt=Yh,Lc=new Qt,qu=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$u=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function tm(){let s={enabled:!0,workingColorSpace:kr,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ve&&(i.r=mi(i.r),i.g=mi(i.g),i.b=mi(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ve&&(i.r=Ys(i.r),i.g=Ys(i.g),i.b=Ys(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===yi?Hr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[kr]:{primaries:t,whitePoint:n,transfer:Hr,toXYZ:qu,fromXYZ:$u,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:on},outputColorSpaceConfig:{drawingBufferColorSpace:on}},[on]:{primaries:t,whitePoint:n,transfer:ve,toXYZ:qu,fromXYZ:$u,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:on}}}),s}var he=tm();function mi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ys(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Is,Ia=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Is===void 0&&(Is=Gr("canvas")),Is.width=t.width,Is.height=t.height;let i=Is.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Is}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Gr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=mi(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(mi(e[n]/255)*255):e[n]=mi(e[n]);return{data:e,width:t.width,height:t.height}}else return $t("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},em=0,js=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=Vi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Dc(i[o].image)):r.push(Dc(i[o]))}else r=Dc(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Dc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ia.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:($t("Texture: Unable to serialize Texture."),{})}var nm=0,Nc=new D,an=class s extends Qn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Jn,i=Jn,r=$e,o=vi,a=Vn,l=fn,c=s.DEFAULT_ANISOTROPY,h=yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nm++}),this.uuid=Vi(),this.name="",this.source=new js(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Nc).x}get height(){return this.source.getSize(Nc).y}get depth(){return this.source.getSize(Nc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){$t(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){$t(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Rh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Kn:t.x=t.x-Math.floor(t.x);break;case Jn:t.x=t.x<0?0:1;break;case Aa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Kn:t.y=t.y-Math.floor(t.y);break;case Jn:t.y=t.y<0?0:1;break;case Aa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=Rh;an.DEFAULT_ANISOTROPY=1;var Jh=class Jh{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=oe(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],p=l[5],f=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(f-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(f+m)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,y=(p+1)/2,w=(g+1)/2,M=(h+u)/4,_=(d+x)/4,S=(f+m)/4;return b>y&&b>w?b<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(b),i=M/n,r=_/n):y>w?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=M/i,r=S/i):w<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(w),n=_/r,i=S/r),this.set(n,i,r,e),this}let v=Math.sqrt((m-f)*(m-f)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(m-f)/v,this.y=(d-x)/v,this.z=(u-h)/v,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this.w=oe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this.w=oe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Jh.prototype.isVector4=!0;var xe=Jh,Pa=class extends Qn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$e,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new xe(0,0,t,e),this.scissorTest=!1,this.viewport=new xe(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new an({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:$e,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new js(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},yn=class extends Pa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Wr=class extends an{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Pe,this.minFilter=Pe,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var La=class extends an{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Pe,this.minFilter=Pe,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var rl=class rl{constructor(t,e,n,i,r,o,a,l,c,h,d,u,p,f,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,h,d,u,p,f,x,m)}set(t,e,n,i,r,o,a,l,c,h,d,u,p,f,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=p,g[7]=f,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new rl().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Ps.setFromMatrixColumn(t,0).length(),r=1/Ps.setFromMatrixColumn(t,1).length(),o=1/Ps.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=o*h,p=o*d,f=a*h,x=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=p+f*c,e[5]=u-x*c,e[9]=-a*l,e[2]=x-u*c,e[6]=f+p*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,p=l*d,f=c*h,x=c*d;e[0]=u+x*a,e[4]=f*a-p,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=p*a-f,e[6]=x+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,p=l*d,f=c*h,x=c*d;e[0]=u-x*a,e[4]=-o*d,e[8]=f+p*a,e[1]=p+f*a,e[5]=o*h,e[9]=x-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,p=o*d,f=a*h,x=a*d;e[0]=l*h,e[4]=f*c-p,e[8]=u*c+x,e[1]=l*d,e[5]=x*c+u,e[9]=p*c-f,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,p=o*c,f=a*l,x=a*c;e[0]=l*h,e[4]=x-u*d,e[8]=f*d+p,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*d+f,e[10]=u-x*d}else if(t.order==="XZY"){let u=o*l,p=o*c,f=a*l,x=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+x,e[5]=o*h,e[9]=p*d-f,e[2]=f*d-p,e[6]=a*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(im,t,sm)}lookAt(t,e,n){let i=this.elements;return _n.subVectors(t,e),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),Ci.crossVectors(n,_n),Ci.lengthSq()===0&&(Math.abs(n.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),Ci.crossVectors(n,_n)),Ci.normalize(),Oo.crossVectors(_n,Ci),i[0]=Ci.x,i[4]=Oo.x,i[8]=_n.x,i[1]=Ci.y,i[5]=Oo.y,i[9]=_n.y,i[2]=Ci.z,i[6]=Oo.z,i[10]=_n.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],p=n[13],f=n[2],x=n[6],m=n[10],g=n[14],v=n[3],b=n[7],y=n[11],w=n[15],M=i[0],_=i[4],S=i[8],L=i[12],A=i[1],R=i[5],C=i[9],I=i[13],F=i[2],k=i[6],V=i[10],N=i[14],X=i[3],U=i[7],W=i[11],j=i[15];return r[0]=o*M+a*A+l*F+c*X,r[4]=o*_+a*R+l*k+c*U,r[8]=o*S+a*C+l*V+c*W,r[12]=o*L+a*I+l*N+c*j,r[1]=h*M+d*A+u*F+p*X,r[5]=h*_+d*R+u*k+p*U,r[9]=h*S+d*C+u*V+p*W,r[13]=h*L+d*I+u*N+p*j,r[2]=f*M+x*A+m*F+g*X,r[6]=f*_+x*R+m*k+g*U,r[10]=f*S+x*C+m*V+g*W,r[14]=f*L+x*I+m*N+g*j,r[3]=v*M+b*A+y*F+w*X,r[7]=v*_+b*R+y*k+w*U,r[11]=v*S+b*C+y*V+w*W,r[15]=v*L+b*I+y*N+w*j,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],p=t[14],f=t[3],x=t[7],m=t[11],g=t[15],v=l*p-c*u,b=a*p-c*d,y=a*u-l*d,w=o*p-c*h,M=o*u-l*h,_=o*d-a*h;return e*(x*v-m*b+g*y)-n*(f*v-m*w+g*M)+i*(f*b-x*w+g*_)-r*(f*y-x*M+m*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+i*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],p=t[11],f=t[12],x=t[13],m=t[14],g=t[15],v=e*a-n*o,b=e*l-i*o,y=e*c-r*o,w=n*l-i*a,M=n*c-r*a,_=i*c-r*l,S=h*x-d*f,L=h*m-u*f,A=h*g-p*f,R=d*m-u*x,C=d*g-p*x,I=u*g-p*m,F=v*I-b*C+y*R+w*A-M*L+_*S;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/F;return t[0]=(a*I-l*C+c*R)*k,t[1]=(i*C-n*I-r*R)*k,t[2]=(x*_-m*M+g*w)*k,t[3]=(u*M-d*_-p*w)*k,t[4]=(l*A-o*I-c*L)*k,t[5]=(e*I-i*A+r*L)*k,t[6]=(m*y-f*_-g*b)*k,t[7]=(h*_-u*y+p*b)*k,t[8]=(o*C-a*A+c*S)*k,t[9]=(n*A-e*C-r*S)*k,t[10]=(f*M-x*y+g*v)*k,t[11]=(d*y-h*M-p*v)*k,t[12]=(a*L-o*R-l*S)*k,t[13]=(e*R-n*L+i*S)*k,t[14]=(x*b-f*w-m*v)*k,t[15]=(h*w-d*b+u*v)*k,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,u=r*c,p=r*h,f=r*d,x=o*h,m=o*d,g=a*d,v=l*c,b=l*h,y=l*d,w=n.x,M=n.y,_=n.z;return i[0]=(1-(x+g))*w,i[1]=(p+y)*w,i[2]=(f-b)*w,i[3]=0,i[4]=(p-y)*M,i[5]=(1-(u+g))*M,i[6]=(m+v)*M,i[7]=0,i[8]=(f+b)*_,i[9]=(m-v)*_,i[10]=(1-(u+x))*_,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Ps.set(i[0],i[1],i[2]).length(),a=Ps.set(i[4],i[5],i[6]).length(),l=Ps.set(i[8],i[9],i[10]).length();r<0&&(o=-o),Un.copy(this);let c=1/o,h=1/a,d=1/l;return Un.elements[0]*=c,Un.elements[1]*=c,Un.elements[2]*=c,Un.elements[4]*=h,Un.elements[5]*=h,Un.elements[6]*=h,Un.elements[8]*=d,Un.elements[9]*=d,Un.elements[10]*=d,e.setFromRotationMatrix(Un),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,i,r,o,a=Rn,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-i),u=(e+t)/(e-t),p=(n+i)/(n-i),f,x;if(l)f=r/(o-r),x=o*r/(o-r);else if(a===Rn)f=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Zs)f=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=Rn,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-i),u=-(e+t)/(e-t),p=-(n+i)/(n-i),f,x;if(l)f=1/(o-r),x=o/(o-r);else if(a===Rn)f=-2/(o-r),x=-(o+r)/(o-r);else if(a===Zs)f=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=f,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};rl.prototype.isMatrix4=!0;var ne=rl,Ps=new D,Un=new ne,im=new D(0,0,0),sm=new D(1,1,1),Ci=new D,Oo=new D,_n=new D,Yu=new ne,Ju=new Oe,We=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],d=i[2],u=i[6],p=i[10];switch(e){case"XYZ":this._y=Math.asin(oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-oe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(oe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-oe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(oe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:$t("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Yu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Yu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ju.setFromEuler(this),this.setFromQuaternion(Ju,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};We.DEFAULT_ORDER="XYZ";var Xr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},rm=0,Zu=new D,Ls=new Oe,hi=new ne,Bo=new D,Tr=new D,om=new D,am=new Oe,Ku=new D(1,0,0),ju=new D(0,1,0),Qu=new D(0,0,1),td={type:"added"},lm={type:"removed"},Ds={type:"childadded",child:null},Uc={type:"childremoved",child:null},Fc=!0,Oc=!0,en=class s extends Qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=Vi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new D,e=new We,n=new Oe,i=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ne},normalMatrix:{value:new Qt}}),this.matrix=new ne,this.matrixWorld=new ne,this.matrixAutoUpdate=Fc,this.matrixWorldAutoUpdate=Oc,this.matrixWorldNeedsUpdate=!1,this.layers=new Xr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ls.setFromAxisAngle(t,e),this.quaternion.multiply(Ls),this}rotateOnWorldAxis(t,e){return Ls.setFromAxisAngle(t,e),this.quaternion.premultiply(Ls),this}rotateX(t){return this.rotateOnAxis(Ku,t)}rotateY(t){return this.rotateOnAxis(ju,t)}rotateZ(t){return this.rotateOnAxis(Qu,t)}translateOnAxis(t,e){return Zu.copy(t).applyQuaternion(this.quaternion),this.position.add(Zu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ku,t)}translateY(t){return this.translateOnAxis(ju,t)}translateZ(t){return this.translateOnAxis(Qu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(hi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Bo.copy(t):Bo.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hi.lookAt(Tr,Bo,this.up):hi.lookAt(Bo,Tr,this.up),this.quaternion.setFromRotationMatrix(hi),i&&(hi.extractRotation(i.matrixWorld),Ls.setFromRotationMatrix(hi),this.quaternion.premultiply(Ls.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(td),Ds.child=t,this.dispatchEvent(Ds),Ds.child=null):qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(lm),Uc.child=t,this.dispatchEvent(Uc),Uc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),hi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),hi.multiply(t.parent.matrixWorld)),t.applyMatrix4(hi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(td),Ds.child=t,this.dispatchEvent(Ds),Ds.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,t,om),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,am,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),p=o(t.animations),f=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),f.length>0&&(n.nodes=f)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Cn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Fc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Cn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Fc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Cn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Oc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Cn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Oc=t}};en.DEFAULT_UP=new D(0,1,0);var ee=class extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}},cm={type:"move"},Qs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ee,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ee,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ee,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,f=.005;c.inputState.pinching&&u>p+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(cm)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ee;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},_f={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fn={h:0,s:0,l:0},Qi={h:0,s:0,l:0};function Bc(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var kt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=on){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=he.workingColorSpace){return this.r=t,this.g=e,this.b=n,he.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=he.workingColorSpace){if(t=Qp(t,1),e=oe(e,0,1),n=oe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Bc(o,r,t+1/3),this.g=Bc(o,r,t),this.b=Bc(o,r,t-1/3)}return he.colorSpaceToWorking(this,i),this}setStyle(t,e=on){function n(r){r!==void 0&&parseFloat(r)<1&&$t("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:$t("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);$t("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=on){let n=_f[t.toLowerCase()];return n!==void 0?this.setHex(n,e):$t("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=mi(t.r),this.g=mi(t.g),this.b=mi(t.b),this}copyLinearToSRGB(t){return this.r=Ys(t.r),this.g=Ys(t.g),this.b=Ys(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=on){return he.workingToColorSpace(tn.copy(this),t),Math.round(oe(tn.r*255,0,255))*65536+Math.round(oe(tn.g*255,0,255))*256+Math.round(oe(tn.b*255,0,255))}getHexString(t=on){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.workingToColorSpace(tn.copy(this),e);let n=tn.r,i=tn.g,r=tn.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=he.workingColorSpace){return he.workingToColorSpace(tn.copy(this),e),t.r=tn.r,t.g=tn.g,t.b=tn.b,t}getStyle(t=on){he.workingToColorSpace(tn.copy(this),t);let e=tn.r,n=tn.g,i=tn.b;return t!==on?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Fn),this.setHSL(Fn.h+t,Fn.s+e,Fn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Fn),t.getHSL(Qi),Fn.s===0&&(Fn.h=Qi.h),Qi.s===0&&(Qi.h=Fn.h);let n=Ic(Fn.h,Qi.h,e),i=Ic(Fn.s,Qi.s,e),r=Ic(Fn.l,Qi.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},tn=new kt;kt.NAMES=_f;var ss=class s{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new kt(t),this.near=e,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},gi=class extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new We,this.environmentIntensity=1,this.environmentRotation=new We,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},On=new D,ui=new D,zc=new D,di=new D,Ns=new D,Us=new D,ed=new D,kc=new D,Hc=new D,Gc=new D,Vc=new xe,Wc=new xe,Xc=new xe,tr=class s{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),On.subVectors(t,e),i.cross(On);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){On.subVectors(i,e),ui.subVectors(n,e),zc.subVectors(t,e);let o=On.dot(On),a=On.dot(ui),l=On.dot(zc),c=ui.dot(ui),h=ui.dot(zc),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,p=(c*l-a*h)*u,f=(o*h-a*l)*u;return r.set(1-p-f,f,p)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,di)===null?!1:di.x>=0&&di.y>=0&&di.x+di.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,di)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,di.x),l.addScaledVector(o,di.y),l.addScaledVector(a,di.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return Vc.setScalar(0),Wc.setScalar(0),Xc.setScalar(0),Vc.fromBufferAttribute(t,e),Wc.fromBufferAttribute(t,n),Xc.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Vc,r.x),o.addScaledVector(Wc,r.y),o.addScaledVector(Xc,r.z),o}static isFrontFacing(t,e,n,i){return On.subVectors(n,e),ui.subVectors(t,e),On.cross(ui).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return On.subVectors(this.c,this.b),ui.subVectors(this.a,this.b),On.cross(ui).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;Ns.subVectors(i,n),Us.subVectors(r,n),kc.subVectors(t,n);let l=Ns.dot(kc),c=Us.dot(kc);if(l<=0&&c<=0)return e.copy(n);Hc.subVectors(t,i);let h=Ns.dot(Hc),d=Us.dot(Hc);if(h>=0&&d<=h)return e.copy(i);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(Ns,o);Gc.subVectors(t,r);let p=Ns.dot(Gc),f=Us.dot(Gc);if(f>=0&&p<=f)return e.copy(r);let x=p*c-l*f;if(x<=0&&c>=0&&f<=0)return a=c/(c-f),e.copy(n).addScaledVector(Us,a);let m=h*f-p*d;if(m<=0&&d-h>=0&&p-f>=0)return ed.subVectors(r,i),a=(d-h)/(d-h+(p-f)),e.copy(i).addScaledVector(ed,a);let g=1/(m+x+u);return o=x*g,a=u*g,e.copy(n).addScaledVector(Ns,o).addScaledVector(Us,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ti=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Bn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Bn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Bn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Bn):Bn.fromBufferAttribute(r,o),Bn.applyMatrix4(t.matrixWorld),this.expandByPoint(Bn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),zo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),zo.copy(n.boundingBox)),zo.applyMatrix4(t.matrixWorld),this.union(zo)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Bn),Bn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ar),ko.subVectors(this.max,Ar),Fs.subVectors(t.a,Ar),Os.subVectors(t.b,Ar),Bs.subVectors(t.c,Ar),!qc(hm,Fs,Os,Bs,ko)))return!1;Ii.subVectors(Os,Fs),Pi.subVectors(Bs,Os),ts.subVectors(Fs,Bs);let e=[0,-Ii.z,Ii.y,0,-Pi.z,Pi.y,0,-ts.z,ts.y,Ii.z,0,-Ii.x,Pi.z,0,-Pi.x,ts.z,0,-ts.x,-Ii.y,Ii.x,0,-Pi.y,Pi.x,0,-ts.y,ts.x,0];return qc(e,Fs,Os,Bs,ko)?(Ho.crossVectors(Ii,Pi),e=[Ho.x,Ho.y,Ho.z],qc(e,Fs,Os,Bs,ko)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Bn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Bn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(fi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},fi=[new D,new D,new D,new D,new D,new D,new D,new D],Bn=new D,zo=new ti,Fs=new D,Os=new D,Bs=new D,Ii=new D,Pi=new D,ts=new D,Ar=new D,ko=new D,Ho=new D,es=new D,hm=[1,0,0,0,1,0,0,0,1];function qc(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){es.fromArray(s,r);let a=i.x*Math.abs(es.x)+i.y*Math.abs(es.y)+i.z*Math.abs(es.z),l=t.dot(es),c=e.dot(es),h=n.dot(es);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Fe=new D,Go=new rt,um=0,we=class extends Qn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:um++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=zh,this.updateRanges=[],this.gpuType=ln,this.version=0,this._normalizationScale=t!==void 0?ql(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Go.fromBufferAttribute(this,e),Go.applyMatrix3(t),this.setXY(e,Go.x,Go.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix3(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix4(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyNormalMatrix(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.transformDirection(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):gf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):xf(t,this.array)}};var er=class extends we{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var nr=class extends we{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Wt=class extends we{constructor(t,e,n){super(new Float32Array(t),e,n)}},dm=new ti,Rr=new D,$c=new D,In=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):dm.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Rr.subVectors(t,this.center);let e=Rr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Rr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):($c.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Rr.copy(t.center).add($c)),this.expandByPoint(Rr.copy(t.center).sub($c))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},fm=0,An=new ne,Yc=new en,zs=new D,vn=new ti,Cr=new ti,$n=new D,Vo=new D,Wo=new D,pe=class s extends Qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fm++}),this.uuid=Vi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Zp(t)?nr:er)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return An.makeRotationFromQuaternion(t),this.applyMatrix4(An),this}rotateX(t){return An.makeRotationX(t),this.applyMatrix4(An),this}rotateY(t){return An.makeRotationY(t),this.applyMatrix4(An),this}rotateZ(t){return An.makeRotationZ(t),this.applyMatrix4(An),this}translate(t,e,n){return An.makeTranslation(t,e,n),this.applyMatrix4(An),this}scale(t,e,n){return An.makeScale(t,e,n),this.applyMatrix4(An),this}lookAt(t){return Yc.lookAt(t),Yc.updateMatrix(),this.applyMatrix4(Yc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zs).negate(),this.translate(zs.x,zs.y,zs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Wt(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&$t("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];vn.setFromBufferAttribute(r),this.morphTargetsRelative?(Vo.addVectors(this.boundingBox.min,vn.min),Wo.addVectors(this.boundingBox.max,vn.max),this.boundingBox.expandByPoint(Vo),this.boundingBox.expandByPoint(Wo)):(this.boundingBox.expandByPoint(vn.min),this.boundingBox.expandByPoint(vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new In);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if(vn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Cr.setFromBufferAttribute(a),this.morphTargetsRelative?(Vo.addVectors(vn.min,Cr.min),Wo.addVectors(vn.max,Cr.max),vn.expandByPoint(Vo),vn.expandByPoint(Wo)):(vn.expandByPoint(Cr.min),vn.expandByPoint(Cr.max))}vn.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)$n.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared($n));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)$n.fromBufferAttribute(a,c),l&&(zs.fromBufferAttribute(t,c),$n.add(zs)),i=Math.max(i,n.distanceToSquared($n))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new we(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)a[L]=new D,l[L]=new D;let h=new D,d=new D,u=new D,p=new rt,f=new rt,x=new rt,m=new D,g=new D;function v(L,A,R){c[L]=c[A]=c[R]=1,h.fromBufferAttribute(n,L),d.fromBufferAttribute(n,A),u.fromBufferAttribute(n,R),p.fromBufferAttribute(r,L),f.fromBufferAttribute(r,A),x.fromBufferAttribute(r,R),d.sub(h),u.sub(h),f.sub(p),x.sub(p);let C=1/(f.x*x.y-x.x*f.y);isFinite(C)&&(m.copy(d).multiplyScalar(x.y).addScaledVector(u,-f.y).multiplyScalar(C),g.copy(u).multiplyScalar(f.x).addScaledVector(d,-x.x).multiplyScalar(C),a[L].add(m),a[A].add(m),a[R].add(m),l[L].add(g),l[A].add(g),l[R].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let L=0,A=b.length;L<A;++L){let R=b[L],C=R.start,I=R.count;for(let F=C,k=Math.min(t.count,C+I);F<k;F+=3)v(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let y=new D,w=new D,M=new D,_=new D;function S(L){M.fromBufferAttribute(i,L),_.copy(M);let A=a[L];y.copy(A),y.sub(M.multiplyScalar(M.dot(A))).normalize(),y.lengthSq()===0&&(Math.abs(_.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(_,y).normalize()),w.crossVectors(_,A);let C=w.dot(l[L])<0?-1:1;o.setXYZW(L,y.x,y.y,y.z,C)}for(let L=0,A=n.count;L<A;++L)c[L]&&S(L);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new we(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let i=new D,r=new D,o=new D,a=new D,l=new D,c=new D,h=new D,d=new D;if(t)for(let u=0,p=t.count;u<p;u+=3){let f=t.getX(u+0),x=t.getX(u+1),m=t.getX(u+2);i.fromBufferAttribute(e,f),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),d.subVectors(i,r),h.cross(d),a.fromBufferAttribute(n,f),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(f,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)i.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(i,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)$n.fromBufferAttribute(t,e),$n.normalize(),t.setXYZ(e,$n.x,$n.y,$n.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),p=0,f=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?p=l[x]*a.data.stride+a.offset:p=l[x]*h;for(let g=0;g<h;g++)u[f++]=c[p++]}return new we(u,h,d)}if(this.index===null)return $t("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],p=t(u,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let p=c[d];h.push(p.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},qr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=zh,this.updateRanges=[],this.version=0,this.uuid=Vi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=nd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=nd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function nd(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Vi()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var rn=new D,ir=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i,this._normalizationScale=t!==void 0?ql(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix4(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyNormalMatrix(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.transformDirection(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Vr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new we(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Vr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):gf(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):xf(t,this.data.array)}},Jc=new D,pm=new D,mm=new Qt,zn=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Jc.subVectors(n,e).cross(pm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Jc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||mm.getNormalMatrix(t),i=this.coplanarPoint(Jc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},gm=0,kn=class extends Qn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gm++}),this.uuid=Vi(),this.name="",this.type="Material",this.blending=dr,this.side=ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vh,this.blendDst=yh,this.blendEquation=ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new kt(0,0,0),this.blendAlpha=0,this.depthFunc=Js,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=of,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=va,this.stencilZFail=va,this.stencilZPass=va,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){$t(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){$t(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new kt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new zn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new rt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new rt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Di=class extends kn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new kt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ks,Ir=new D,Hs=new D,Gs=new D,Vs=new rt,Pr=new rt,vf=new ne,Xo=new D,Lr=new D,qo=new D,id=new rt,Zc=new rt,sd=new rt,rs=class extends en{constructor(t=new Di){if(super(),this.isSprite=!0,this.type="Sprite",ks===void 0){ks=new pe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new qr(e,5);ks.setIndex([0,1,2,0,2,3]),ks.setAttribute("position",new ir(n,3,0,!1)),ks.setAttribute("uv",new ir(n,2,3,!1))}this.geometry=ks,this.material=t,this.center=new rt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&qt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Hs.setFromMatrixScale(this.matrixWorld),vf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Gs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Hs.multiplyScalar(-Gs.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;$o(Xo.set(-.5,-.5,0),Gs,o,Hs,i,r),$o(Lr.set(.5,-.5,0),Gs,o,Hs,i,r),$o(qo.set(.5,.5,0),Gs,o,Hs,i,r),id.set(0,0),Zc.set(1,0),sd.set(1,1);let a=t.ray.intersectTriangle(Xo,Lr,qo,!1,Ir);if(a===null&&($o(Lr.set(-.5,.5,0),Gs,o,Hs,i,r),Zc.set(0,1),a=t.ray.intersectTriangle(Xo,qo,Lr,!1,Ir),a===null))return;let l=t.ray.origin.distanceTo(Ir);l<t.near||l>t.far||e.push({distance:l,point:Ir.clone(),uv:tr.getInterpolation(Ir,Xo,Lr,qo,id,Zc,sd,new rt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function $o(s,t,e,n,i,r){Vs.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(Pr.x=r*Vs.x-i*Vs.y,Pr.y=i*Vs.x+r*Vs.y):Pr.copy(Vs),s.copy(t),s.x+=Pr.x,s.y+=Pr.y,s.applyMatrix4(vf)}var pi=new D,Kc=new D,Yo=new D,Jo=new D,sr=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,pi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=pi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(pi.copy(this.origin).addScaledVector(this.direction,e),pi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Kc.copy(t).add(e).multiplyScalar(.5),Yo.copy(e).sub(t).normalize(),Jo.copy(this.origin).sub(Kc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Yo),a=Jo.dot(this.direction),l=-Jo.dot(Yo),c=Jo.lengthSq(),h=Math.abs(1-o*o),d,u,p,f;if(h>0)if(d=o*l-a,u=o*a-l,f=r*h,d>=0)if(u>=-f)if(u<=f){let x=1/h;d*=x,u*=x,p=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*l)+c;else u<=-f?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c):u<=f?(d=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Kc).addScaledVector(Yo,u),p}intersectSphere(t,e){if(t.radius<0)return null;pi.subVectors(t.center,this.origin);let n=pi.dot(this.direction),i=pi.dot(pi)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,i=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,i=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),d>=0?(a=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,pi)!==null}intersectTriangle(t,e,n,i,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=t.x-o.x,u=t.y-o.y,p=t.z-o.z,f=e.x-o.x,x=e.y-o.y,m=e.z-o.z,g=n.x-o.x,v=n.y-o.y,b=n.z-o.z,y=Math.abs(l),w=Math.abs(c),M=Math.abs(h),_,S,L,A,R,C,I,F,k,V,N,X;if(y>=w&&y>=M?(L=l,C=d,k=f,X=g,l>=0?(_=c,S=h,A=u,R=p,I=x,F=m,V=v,N=b):(_=h,S=c,A=p,R=u,I=m,F=x,V=b,N=v)):w>=M?(L=c,C=u,k=x,X=v,c>=0?(_=h,S=l,A=p,R=d,I=m,F=f,V=b,N=g):(_=l,S=h,A=d,R=p,I=f,F=m,V=g,N=b)):(L=h,C=p,k=m,X=b,h>=0?(_=l,S=c,A=d,R=u,I=f,F=x,V=g,N=v):(_=c,S=l,A=u,R=d,I=x,F=f,V=v,N=g)),L===0)return null;let U=_/L,W=S/L,j=1/L,nt=A-U*C,Rt=R-W*C,Z=I-U*k,ht=F-W*k,Mt=V-U*X,Dt=N-W*X,ct=Mt*ht-Dt*Z,Et=nt*Dt-Rt*Mt,jt=Z*Rt-ht*nt;if(i){if(ct<0||Et<0||jt<0)return null}else if((ct<0||Et<0||jt<0)&&(ct>0||Et>0||jt>0))return null;let It=ct+Et+jt;if(It===0)return null;let Ht=j*(ct*C+Et*k+jt*X);return(It>0?Ht<0:Ht>0)?null:this.at(Ht/It,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ye=class extends kn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new We,this.combine=Mh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},rd=new ne,ns=new sr,Zo=new In,od=new D,Ko=new D,jo=new D,Qo=new D,ad=new D,ld=new D,cd=new D,ta=new rt,ea=new rt,na=new rt,jc=new xe,ia=new xe,hd=new D,sa=new D,ue=class extends en{constructor(t=new pe,e=new Ye){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,r=i.attributes[t],o=i.morphAttributes[t],a=i.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){ia.setScalar(0);for(let c=0,h=o.length;c<h;c++){let d=l[c];d!==0&&(jc.fromBufferAttribute(o[c],e),a?ia.addScaledVector(jc,d):ia.addScaledVector(jc.sub(n),d))}n.add(ia)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Zo.copy(n.boundingSphere),Zo.applyMatrix4(r),ns.copy(t.ray).recast(t.near),!(Zo.containsPoint(ns.origin)===!1&&(ns.intersectSphere(Zo,od)===null||ns.origin.distanceToSquared(od)>(t.far-t.near)**2))&&(rd.copy(r).invert(),ns.copy(t.ray).applyMatrix4(rd),!(n.boundingBox!==null&&ns.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ns)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let f=0,x=u.length;f<x;f++){let m=u[f],g=o[m.materialIndex],v=Math.max(m.start,p.start),b=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let y=v,w=b;y<w;y+=3){let M=a.getX(y),_=a.getX(y+1),S=a.getX(y+2);i=ra(this,g,t,n,c,h,d,M,_,S),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let f=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let m=f,g=x;m<g;m+=3){let v=a.getX(m),b=a.getX(m+1),y=a.getX(m+2);i=ra(this,o,t,n,c,h,d,v,b,y),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let f=0,x=u.length;f<x;f++){let m=u[f],g=o[m.materialIndex],v=Math.max(m.start,p.start),b=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let y=v,w=b;y<w;y+=3){let M=y,_=y+1,S=y+2;i=ra(this,g,t,n,c,h,d,M,_,S),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let f=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=f,g=x;m<g;m+=3){let v=m,b=m+1,y=m+2;i=ra(this,o,t,n,c,h,d,v,b,y),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function xm(s,t,e,n,i,r,o,a){let l;if(t.side===Je?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===ni,a),l===null)return null;sa.copy(a),sa.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(sa);return c<e.near||c>e.far?null:{distance:c,point:sa.clone(),object:s}}function ra(s,t,e,n,i,r,o,a,l,c){s.getVertexAttribute("position",a,Ko),s.getVertexAttribute("position",l,jo),s.getVertexAttribute("position",c,Qo);let h=xm(s,t,e,n,Ko,jo,Qo,hd);if(h){let d=new D;tr.getBarycoord(hd,Ko,jo,Qo,d),i&&(s.getVertexAttribute("uv",a,ta),s.getVertexAttribute("uv",l,ea),s.getVertexAttribute("uv",c,na),h.uv=new rt().addScaledVector(ta,d.x).addScaledVector(ea,d.y).addScaledVector(na,d.z)),r&&(s.getVertexAttribute("uv1",a,ta),s.getVertexAttribute("uv1",l,ea),s.getVertexAttribute("uv1",c,na),h.uv1=new rt().addScaledVector(ta,d.x).addScaledVector(ea,d.y).addScaledVector(na,d.z)),o&&(s.getVertexAttribute("normal",a,ad),s.getVertexAttribute("normal",l,ld),s.getVertexAttribute("normal",c,cd),h.normal=new D().addScaledVector(ad,d.x).addScaledVector(ld,d.y).addScaledVector(cd,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new D,materialIndex:0};tr.getNormal(Ko,jo,Qo,u.normal),h.face=u,h.barycoord=d}return h}var os=class extends an{constructor(t=null,e=1,n=1,i,r,o,a,l,c=Pe,h=Pe,d,u){super(null,o,a,l,c,h,i,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ni=class extends we{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ws=new ne,ud=new ne,oa=[],dd=new ti,_m=new ne,Dr=new ue,Nr=new In,Mn=class extends ue{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ni(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,_m)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ti),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ws),dd.copy(t.boundingBox).applyMatrix4(Ws),this.boundingBox.union(dd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new In),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ws),Nr.copy(t.boundingSphere).applyMatrix4(Ws),this.boundingSphere.union(Nr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Dr.geometry=this.geometry,Dr.material=this.material,Dr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Nr.copy(this.boundingSphere),Nr.applyMatrix4(n),t.ray.intersectsSphere(Nr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Ws),ud.multiplyMatrices(n,Ws),Dr.matrixWorld=ud,Dr.raycast(t,oa);for(let o=0,a=oa.length;o<a;o++){let l=oa[o];l.instanceId=r,l.object=this,e.push(l)}oa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ni(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new os(new Float32Array(i*this.count),i,this.count,hl,ln));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},is=new In,vm=new rt(.5,.5),aa=new D,Ui=class{constructor(t=new zn,e=new zn,n=new zn,i=new zn,r=new zn,o=new zn){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Rn,n=!1){let i=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],p=r[7],f=r[8],x=r[9],m=r[10],g=r[11],v=r[12],b=r[13],y=r[14],w=r[15];if(i[0].setComponents(c-o,p-h,g-f,w-v).normalize(),i[1].setComponents(c+o,p+h,g+f,w+v).normalize(),i[2].setComponents(c+a,p+d,g+x,w+b).normalize(),i[3].setComponents(c-a,p-d,g-x,w-b).normalize(),n)i[4].setComponents(l,u,m,y).normalize(),i[5].setComponents(c-l,p-u,g-m,w-y).normalize();else if(i[4].setComponents(c-l,p-u,g-m,w-y).normalize(),e===Rn)i[5].setComponents(c+l,p+u,g+m,w+y).normalize();else if(e===Zs)i[5].setComponents(l,u,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),is.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),is.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(is)}intersectsSprite(t){is.center.set(0,0,0);let e=vm.distanceTo(t.center);return is.radius=.7071067811865476+e,is.applyMatrix4(t.matrixWorld),this.intersectsSphere(is)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(aa.x=i.normal.x>0?t.max.x:t.min.x,aa.y=i.normal.y>0?t.max.y:t.min.y,aa.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(aa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},fd=new ne,Da=class s{constructor(){this.coordinateSystem=Rn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];fd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Ui),n[i].setFromProjectionMatrix(fd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new Ui),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};var rr=class extends kn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new kt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Na=new D,Ua=new D,pd=new ne,Ur=new sr,la=new In,Qc=new D,md=new D,Fa=class extends en{constructor(t=new pe,e=new rr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Na.fromBufferAttribute(e,i-1),Ua.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Na.distanceTo(Ua);t.setAttribute("lineDistance",new Wt(n,1))}else $t("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),la.copy(n.boundingSphere),la.applyMatrix4(i),la.radius+=r,t.ray.intersectsSphere(la)===!1)return;pd.copy(i).invert(),Ur.copy(t.ray).applyMatrix4(pd);let a=r/i.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let p=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let x=p,m=f-1;x<m;x+=c){let g=h.getX(x),v=h.getX(x+1),b=ca(this,t,Ur,l,g,v,x);b&&e.push(b)}if(this.isLineLoop){let x=h.getX(f-1),m=h.getX(p),g=ca(this,t,Ur,l,x,m,f-1);g&&e.push(g)}}else{let p=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let x=p,m=f-1;x<m;x+=c){let g=ca(this,t,Ur,l,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){let x=ca(this,t,Ur,l,f-1,p,f-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ca(s,t,e,n,i,r,o){let a=s.geometry.attributes.position;if(Na.fromBufferAttribute(a,i),Ua.fromBufferAttribute(a,r),e.distanceSqToSegment(Na,Ua,Qc,md)>n)return;Qc.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Qc);if(!(c<t.near||c>t.far))return{distance:c,point:md.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var gd=new D,xd=new D,$r=class extends Fa{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)gd.fromBufferAttribute(e,i),xd.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+gd.distanceTo(xd);t.setAttribute("lineDistance",new Wt(n,1))}else $t("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Oa=class extends kn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new kt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},_d=new ne,lh=new sr,ha=new In,ua=new D,Yr=class extends en{constructor(t=new pe,e=new Oa){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ha.copy(n.boundingSphere),ha.applyMatrix4(i),ha.radius+=r,t.ray.intersectsSphere(ha)===!1)return;_d.copy(i).invert(),lh.copy(t.ray).applyMatrix4(_d);let a=r/i.getMaxScaleOnAxis(),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let f=u,x=p;f<x;f++){let m=c.getX(f);ua.fromBufferAttribute(d,m),vd(ua,m,l,i,t,e,this)}}else{let u=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let f=u,x=p;f<x;f++)ua.fromBufferAttribute(d,f),vd(ua,f,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function vd(s,t,e,n,i,r,o){let a=lh.distanceSqToPoint(s);if(a<e){let l=new D;lh.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Jr=class extends an{constructor(t=[],e=_i,n,i,r,o,a,l,c,h){super(t,e,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Zr=class extends an{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var xi=class extends an{constructor(t,e,n=Hn,i,r,o,a=Pe,l=Pe,c,h=jn,d=1){if(h!==jn&&h!==si)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new js(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Kr=class extends xi{constructor(t,e=Hn,n=_i,i,r,o=Pe,a=Pe,l,c=jn){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,i,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},jr=class extends an{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Pn=class s extends pe{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,p=0;f("z","y","x",-1,-1,n,e,t,o,r,0),f("z","y","x",1,-1,n,e,-t,o,r,1),f("x","z","y",1,1,t,n,e,i,o,2),f("x","z","y",1,-1,t,n,-e,i,o,3),f("x","y","z",1,-1,t,e,n,i,r,4),f("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Wt(c,3)),this.setAttribute("normal",new Wt(h,3)),this.setAttribute("uv",new Wt(d,2));function f(x,m,g,v,b,y,w,M,_,S,L){let A=y/_,R=w/S,C=y/2,I=w/2,F=M/2,k=_+1,V=S+1,N=0,X=0,U=new D;for(let W=0;W<V;W++){let j=W*R-I;for(let nt=0;nt<k;nt++){let Rt=nt*A-C;U[x]=Rt*v,U[m]=j*b,U[g]=F,c.push(U.x,U.y,U.z),U[x]=0,U[m]=0,U[g]=M>0?1:-1,h.push(U.x,U.y,U.z),d.push(nt/_),d.push(1-W/S),N+=1}}for(let W=0;W<S;W++)for(let j=0;j<_;j++){let nt=u+j+k*W,Rt=u+j+k*(W+1),Z=u+(j+1)+k*(W+1),ht=u+(j+1)+k*W;l.push(nt,Rt,ht),l.push(Rt,Z,ht),X+=6}a.addGroup(p,X,L),p+=X,u+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var hn=class s extends pe{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],d=[],u=[],p=[],f=0,x=[],m=n/2,g=0;v(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Wt(d,3)),this.setAttribute("normal",new Wt(u,3)),this.setAttribute("uv",new Wt(p,2));function v(){let y=new D,w=new D,M=0,_=(e-t)/n;for(let S=0;S<=r;S++){let L=[],A=S/r,R=A*(e-t)+t;for(let C=0;C<=i;C++){let I=C/i,F=I*l+a,k=Math.sin(F),V=Math.cos(F);w.x=R*k,w.y=-A*n+m,w.z=R*V,d.push(w.x,w.y,w.z),y.set(k,_,V).normalize(),u.push(y.x,y.y,y.z),p.push(I,1-A),L.push(f++)}x.push(L)}for(let S=0;S<i;S++)for(let L=0;L<r;L++){let A=x[L][S],R=x[L+1][S],C=x[L+1][S+1],I=x[L][S+1];(t>0||L!==0)&&(h.push(A,R,I),M+=3),(e>0||L!==r-1)&&(h.push(R,C,I),M+=3)}c.addGroup(g,M,0),g+=M}function b(y){let w=f,M=new rt,_=new D,S=0,L=y===!0?t:e,A=y===!0?1:-1;for(let C=1;C<=i;C++)d.push(0,m*A,0),u.push(0,A,0),p.push(.5,.5),f++;let R=f;for(let C=0;C<=i;C++){let F=C/i*l+a,k=Math.cos(F),V=Math.sin(F);_.x=L*V,_.y=m*A,_.z=L*k,d.push(_.x,_.y,_.z),u.push(0,A,0),M.x=k*.5+.5,M.y=V*.5*A+.5,p.push(M.x,M.y),f++}for(let C=0;C<i;C++){let I=w+C,F=R+C;y===!0?h.push(F,F+1,I):h.push(F+1,F,I),S+=3}c.addGroup(g,S,y===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Qr=class s extends hn{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},or=class s extends pe{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],o=[];a(i),c(n),h(),this.setAttribute("position",new Wt(r,3)),this.setAttribute("normal",new Wt(r.slice(),3)),this.setAttribute("uv",new Wt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let b=new D,y=new D,w=new D;for(let M=0;M<e.length;M+=3)p(e[M+0],b),p(e[M+1],y),p(e[M+2],w),l(b,y,w,v)}function l(v,b,y,w){let M=w+1,_=[];for(let S=0;S<=M;S++){_[S]=[];let L=v.clone().lerp(y,S/M),A=b.clone().lerp(y,S/M),R=M-S;for(let C=0;C<=R;C++)C===0&&S===M?_[S][C]=L:_[S][C]=L.clone().lerp(A,C/R)}for(let S=0;S<M;S++)for(let L=0;L<2*(M-S)-1;L++){let A=Math.floor(L/2);L%2===0?(u(_[S][A+1]),u(_[S+1][A]),u(_[S][A])):(u(_[S][A+1]),u(_[S+1][A+1]),u(_[S+1][A]))}}function c(v){let b=new D;for(let y=0;y<r.length;y+=3)b.x=r[y+0],b.y=r[y+1],b.z=r[y+2],b.normalize().multiplyScalar(v),r[y+0]=b.x,r[y+1]=b.y,r[y+2]=b.z}function h(){let v=new D;for(let b=0;b<r.length;b+=3){v.x=r[b+0],v.y=r[b+1],v.z=r[b+2];let y=m(v)/2/Math.PI+.5,w=g(v)/Math.PI+.5;o.push(y,1-w)}f(),d()}function d(){for(let v=0;v<o.length;v+=6){let b=o[v+0],y=o[v+2],w=o[v+4],M=Math.max(b,y,w),_=Math.min(b,y,w);M>.9&&_<.1&&(b<.2&&(o[v+0]+=1),y<.2&&(o[v+2]+=1),w<.2&&(o[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function p(v,b){let y=v*3;b.x=t[y+0],b.y=t[y+1],b.z=t[y+2]}function f(){let v=new D,b=new D,y=new D,w=new D,M=new rt,_=new rt,S=new rt;for(let L=0,A=0;L<r.length;L+=9,A+=6){v.set(r[L+0],r[L+1],r[L+2]),b.set(r[L+3],r[L+4],r[L+5]),y.set(r[L+6],r[L+7],r[L+8]),M.set(o[A+0],o[A+1]),_.set(o[A+2],o[A+3]),S.set(o[A+4],o[A+5]),w.copy(v).add(b).add(y).divideScalar(3);let R=m(w);x(M,A+0,v,R),x(_,A+2,b,R),x(S,A+4,y,R)}}function x(v,b,y,w){w<0&&v.x===1&&(o[b]=v.x-1),y.x===0&&y.z===0&&(o[b]=w/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}},to=class s extends or{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var bn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){$t("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let h=n[i],u=n[i+1]-h,p=(o-h)/u;return(i+p)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=e||(o.isVector2?new rt:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new D,i=[],r=[],o=[],a=new D,l=new ne;for(let p=0;p<=t;p++){let f=p/t;i[p]=this.getTangentAt(f,new D)}r[0]=new D,o[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),d=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(i[p-1],i[p]),a.length()>Number.EPSILON){a.normalize();let f=Math.acos(oe(i[p-1].dot(i[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,f))}o[p].crossVectors(i[p],r[p])}if(e===!0){let p=Math.acos(oe(r[0].dot(r[t]),-1,1));p/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let f=1;f<=t;f++)r[f].applyMatrix4(l.makeRotationAxis(i[f],p*f)),o[f].crossVectors(i[f],r[f])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ar=class extends bn{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new rt){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*h-p*d+this.aX,c=u*d+p*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ba=class extends ar{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Hh(){let s=0,t=0,e=0,n=0;function i(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,p*=h,i(o,a,u,p)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+n*a}}}var yd=new D,Md=new D,th=new Hh,eh=new Hh,nh=new Hh,lr=class extends bn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new D){let n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(Md.subVectors(i[0],i[1]).add(i[0]),c=Md);let d=i[a%r],u=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(yd.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=yd),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,f=Math.pow(c.distanceToSquared(d),p),x=Math.pow(d.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(h),p);x<1e-4&&(x=1),f<1e-4&&(f=x),m<1e-4&&(m=x),th.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,f,x,m),eh.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,f,x,m),nh.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,f,x,m)}else this.curveType==="catmullrom"&&(th.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),eh.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),nh.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(th.calc(l),eh.calc(l),nh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new D().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function bd(s,t,e,n,i){let r=(n-t)*.5,o=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*s+e}function ym(s,t){let e=1-s;return e*e*t}function Mm(s,t){return 2*(1-s)*s*t}function bm(s,t){return s*s*t}function Or(s,t,e,n){return ym(s,t)+Mm(s,e)+bm(s,n)}function Sm(s,t){let e=1-s;return e*e*e*t}function wm(s,t){let e=1-s;return 3*e*e*s*t}function Em(s,t){return 3*(1-s)*s*s*t}function Tm(s,t){return s*s*s*t}function Br(s,t,e,n,i){return Sm(s,t)+wm(s,e)+Em(s,n)+Tm(s,i)}var eo=class extends bn{constructor(t=new rt,e=new rt,n=new rt,i=new rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new rt){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Br(t,i.x,r.x,o.x,a.x),Br(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},za=class extends bn{constructor(t=new D,e=new D,n=new D,i=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new D){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Br(t,i.x,r.x,o.x,a.x),Br(t,i.y,r.y,o.y,a.y),Br(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},no=class extends bn{constructor(t=new rt,e=new rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new rt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ka=class extends bn{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},io=class extends bn{constructor(t=new rt,e=new rt,n=new rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new rt){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Or(t,i.x,r.x,o.x),Or(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},so=class extends bn{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Or(t,i.x,r.x,o.x),Or(t,i.y,r.y,o.y),Or(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ro=class extends bn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new rt){let n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],d=i[o>i.length-3?i.length-1:o+2];return n.set(bd(a,l.x,c.x,h.x,d.x),bd(a,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new rt().fromArray(i))}return this}},Ha=Object.freeze({__proto__:null,ArcCurve:Ba,CatmullRomCurve3:lr,CubicBezierCurve:eo,CubicBezierCurve3:za,EllipseCurve:ar,LineCurve:no,LineCurve3:ka,QuadraticBezierCurve:io,QuadraticBezierCurve3:so,SplineCurve:ro}),Ga=class extends bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ha[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Ha[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},ei=class extends Ga{constructor(t){super(),this.type="Path",this.currentPoint=new rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new no(this.currentPoint.clone(),new rt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new io(this.currentPoint.clone(),new rt(t,e),new rt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){let a=new eo(this.currentPoint.clone(),new rt(t,e),new rt(n,i),new rt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ro(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,o,a,l),this}absellipse(t,e,n,i,r,o,a,l){let c=new ar(t,e,n,i,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Re=class extends ei{constructor(t){super(t),this.uuid=Vi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new ei().fromJSON(i))}return this}};function Am(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=yf(s,0,i,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Lm(s,t,r,e)),s.length>80*e){a=s[0],l=s[1];let h=a,d=l;for(let u=e;u<i;u+=e){let p=s[u],f=s[u+1];p<a&&(a=p),f<l&&(l=f),p>h&&(h=p),f>d&&(d=f)}c=Math.max(h-a,d-l),c=c!==0?32767/c:0}return oo(r,o,e,a,l,c,0),o}function yf(s,t,e,n,i){let r;if(i===Vm(s,t,e,n)>0)for(let o=t;o<e;o+=n)r=Sd(o/n|0,s[o],s[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Sd(o/n|0,s[o],s[o+1],r);return r&&cr(r,r.next)&&(lo(r),r=r.next),r}function as(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(cr(e,e.next)||Ie(e.prev,e,e.next)===0)){if(lo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function oo(s,t,e,n,i,r,o){if(!s)return;!o&&r&&Om(s,n,i,r);let a=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?Cm(s,n,i,r):Rm(s)){t.push(l.i,s.i,c.i),lo(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=Im(as(s),t),oo(s,t,e,n,i,r,2)):o===2&&Pm(s,t,e,n,i,r):oo(as(s),t,e,n,i,r,1);break}}}function Rm(s){let t=s.prev,e=s,n=s.next;if(Ie(t,e,n)>=0)return!1;let i=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(i,r,o),d=Math.min(a,l,c),u=Math.max(i,r,o),p=Math.max(a,l,c),f=n.next;for(;f!==t;){if(f.x>=h&&f.x<=u&&f.y>=d&&f.y<=p&&Fr(i,a,r,l,o,c,f.x,f.y)&&Ie(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function Cm(s,t,e,n){let i=s.prev,r=s,o=s.next;if(Ie(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,h=i.y,d=r.y,u=o.y,p=Math.min(a,l,c),f=Math.min(h,d,u),x=Math.max(a,l,c),m=Math.max(h,d,u),g=ch(p,f,t,e,n),v=ch(x,m,t,e,n),b=s.prevZ,y=s.nextZ;for(;b&&b.z>=g&&y&&y.z<=v;){if(b.x>=p&&b.x<=x&&b.y>=f&&b.y<=m&&b!==i&&b!==o&&Fr(a,h,l,d,c,u,b.x,b.y)&&Ie(b.prev,b,b.next)>=0||(b=b.prevZ,y.x>=p&&y.x<=x&&y.y>=f&&y.y<=m&&y!==i&&y!==o&&Fr(a,h,l,d,c,u,y.x,y.y)&&Ie(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;b&&b.z>=g;){if(b.x>=p&&b.x<=x&&b.y>=f&&b.y<=m&&b!==i&&b!==o&&Fr(a,h,l,d,c,u,b.x,b.y)&&Ie(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;y&&y.z<=v;){if(y.x>=p&&y.x<=x&&y.y>=f&&y.y<=m&&y!==i&&y!==o&&Fr(a,h,l,d,c,u,y.x,y.y)&&Ie(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Im(s,t){let e=s;do{let n=e.prev,i=e.next.next;!cr(n,i)&&bf(n,e,e.next,i)&&ao(n,i)&&ao(i,n)&&(t.push(n.i,e.i,i.i),lo(e),lo(e.next),e=s=i),e=e.next}while(e!==s);return as(e)}function Pm(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&km(o,a)){let l=Sf(o,a);o=as(o,o.next),l=as(l,l.next),oo(o,t,e,n,i,r,0),oo(l,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function Lm(s,t,e,n){let i=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:s.length,c=yf(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(zm(c))}i.sort(Dm);for(let r=0;r<i.length;r++)e=Nm(i[r],e);return e}function Dm(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function Nm(s,t){let e=Um(s,t);if(!e)return t;let n=Sf(e,s);return as(n,n.next),as(e,e.next)}function Um(s,t){let e=t,n=s.x,i=s.y,r=-1/0,o;if(cr(s,e))return e;do{if(cr(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let d=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Mf(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){let d=Math.abs(i-e.y)/(n-e.x);ao(e,s)&&(d<h||d===h&&(e.x>o.x||e.x===o.x&&Fm(o,e)))&&(o=e,h=d)}e=e.next}while(e!==a);return o}function Fm(s,t){return Ie(s.prev,s,t.prev)<0&&Ie(t.next,s,s.next)<0}function Om(s,t,e,n){let i=s;do i.z===0&&(i.z=ch(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Bm(i)}function Bm(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,e*=2}while(t>1);return s}function ch(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function zm(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Mf(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function Fr(s,t,e,n,i,r,o,a){return!(s===o&&t===a)&&Mf(s,t,e,n,i,r,o,a)}function km(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Hm(s,t)&&(ao(s,t)&&ao(t,s)&&Gm(s,t)&&(Ie(s.prev,s,t.prev)||Ie(s,t.prev,t))||cr(s,t)&&Ie(s.prev,s,s.next)>0&&Ie(t.prev,t,t.next)>0)}function Ie(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function cr(s,t){return s.x===t.x&&s.y===t.y}function bf(s,t,e,n){let i=fa(Ie(s,t,e)),r=fa(Ie(s,t,n)),o=fa(Ie(e,n,s)),a=fa(Ie(e,n,t));return!!(i!==r&&o!==a||i===0&&da(s,e,t)||r===0&&da(s,n,t)||o===0&&da(e,s,n)||a===0&&da(e,t,n))}function da(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function fa(s){return s>0?1:s<0?-1:0}function Hm(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&bf(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function ao(s,t){return Ie(s.prev,s,s.next)<0?Ie(s,t,s.next)>=0&&Ie(s,s.prev,t)>=0:Ie(s,t,s.prev)<0||Ie(s,s.next,t)<0}function Gm(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Sf(s,t){let e=hh(s.i,s.x,s.y),n=hh(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Sd(s,t,e,n){let i=hh(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function lo(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function hh(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Vm(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var uh=class{static triangulate(t,e,n=2){return Am(t,e,n)}},Zn=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];wd(t),Ed(n,t);let o=t.length;e.forEach(wd);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,Ed(n,e[l]);let a=uh.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function wd(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Ed(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var ls=class s extends pe{constructor(t=new Re([new rt(.5,.5),new rt(-.5,.5),new rt(-.5,-.5),new rt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Wt(i,3)),this.setAttribute("uv",new Wt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,f=e.bevelSize!==void 0?e.bevelSize:p-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Wm,b,y=!1,w,M,_,S;if(g){b=g.getSpacedPoints(h),y=!0,u=!1;let it=g.isCatmullRomCurve3?g.closed:!1;w=g.computeFrenetFrames(h,it),M=new D,_=new D,S=new D}u||(m=0,p=0,f=0,x=0);let L=a.extractPoints(c),A=L.shape,R=L.holes;!Zn.isClockWise(A)&&(A=A.reverse());for(let it=0,pt=R.length;it<pt;it++){let ft=R[it];Zn.isClockWise(ft)&&(R[it]=ft.reverse())}function I(it){let ft=10000000000000001e-36,Ct=it[0];for(let H=1;H<=it.length;H++){let z=H%it.length,J=it[z],ut=J.x-Ct.x,Pt=J.y-Ct.y,Ut=ut*ut+Pt*Pt,B=Math.max(Math.abs(J.x),Math.abs(J.y),Math.abs(Ct.x),Math.abs(Ct.y)),ie=ft*B*B;if(Ut<=ie){it.splice(z,1),H--;continue}Ct=J}}I(A),R.forEach(I);let F=R.length,k=A;for(let it=0;it<F;it++){let pt=R[it];A=A.concat(pt)}function V(it,pt,ft){return pt||qt("ExtrudeGeometry: vec does not exist"),it.clone().addScaledVector(pt,ft)}let N=A.length;function X(it,pt,ft){let Ct,H,z,J=it.x-pt.x,ut=it.y-pt.y,Pt=ft.x-it.x,Ut=ft.y-it.y,B=J*J+ut*ut,ie=J*Ut-ut*Pt;if(Math.abs(ie)>Number.EPSILON){let Jt=Math.sqrt(B),me=Math.sqrt(Pt*Pt+Ut*Ut),dt=pt.x-ut/Jt,Me=pt.y+J/Jt,Gt=ft.x-Ut/me,Xt=ft.y+Pt/me,P=((Gt-dt)*Ut-(Xt-Me)*Pt)/(J*Ut-ut*Pt);Ct=dt+J*P-it.x,H=Me+ut*P-it.y;let E=Ct*Ct+H*H;if(E<=2)return new rt(Ct,H);z=Math.sqrt(E/2)}else{let Jt=!1;J>Number.EPSILON?Pt>Number.EPSILON&&(Jt=!0):J<-Number.EPSILON?Pt<-Number.EPSILON&&(Jt=!0):Math.sign(ut)===Math.sign(Ut)&&(Jt=!0),Jt?(Ct=-ut,H=J,z=Math.sqrt(B)):(Ct=J,H=ut,z=Math.sqrt(B/2))}return new rt(Ct/z,H/z)}let U=[];for(let it=0,pt=k.length,ft=pt-1,Ct=it+1;it<pt;it++,ft++,Ct++)ft===pt&&(ft=0),Ct===pt&&(Ct=0),U[it]=X(k[it],k[ft],k[Ct]);let W=[],j,nt=U.concat();for(let it=0,pt=F;it<pt;it++){let ft=R[it];j=[];for(let Ct=0,H=ft.length,z=H-1,J=Ct+1;Ct<H;Ct++,z++,J++)z===H&&(z=0),J===H&&(J=0),j[Ct]=X(ft[Ct],ft[z],ft[J]);W.push(j),nt=nt.concat(j)}let Rt;if(m===0)Rt=Zn.triangulateShape(k,R);else{let it=[],pt=[];for(let ft=0;ft<m;ft++){let Ct=ft/m,H=p*Math.cos(Ct*Math.PI/2),z=f*Math.sin(Ct*Math.PI/2)+x;for(let J=0,ut=k.length;J<ut;J++){let Pt=V(k[J],U[J],z);Et(Pt.x,Pt.y,-H),Ct===0&&it.push(Pt)}for(let J=0,ut=F;J<ut;J++){let Pt=R[J];j=W[J];let Ut=[];for(let B=0,ie=Pt.length;B<ie;B++){let Jt=V(Pt[B],j[B],z);Et(Jt.x,Jt.y,-H),Ct===0&&Ut.push(Jt)}Ct===0&&pt.push(Ut)}}Rt=Zn.triangulateShape(it,pt)}let Z=Rt.length,ht=f+x;for(let it=0;it<N;it++){let pt=u?V(A[it],nt[it],ht):A[it];y?(_.copy(w.normals[0]).multiplyScalar(pt.x),M.copy(w.binormals[0]).multiplyScalar(pt.y),S.copy(b[0]).add(_).add(M),Et(S.x,S.y,S.z)):Et(pt.x,pt.y,0)}for(let it=1;it<=h;it++)for(let pt=0;pt<N;pt++){let ft=u?V(A[pt],nt[pt],ht):A[pt];y?(_.copy(w.normals[it]).multiplyScalar(ft.x),M.copy(w.binormals[it]).multiplyScalar(ft.y),S.copy(b[it]).add(_).add(M),Et(S.x,S.y,S.z)):Et(ft.x,ft.y,d/h*it)}for(let it=m-1;it>=0;it--){let pt=it/m,ft=p*Math.cos(pt*Math.PI/2),Ct=f*Math.sin(pt*Math.PI/2)+x;for(let H=0,z=k.length;H<z;H++){let J=V(k[H],U[H],Ct);Et(J.x,J.y,d+ft)}for(let H=0,z=R.length;H<z;H++){let J=R[H];j=W[H];for(let ut=0,Pt=J.length;ut<Pt;ut++){let Ut=V(J[ut],j[ut],Ct);y?Et(Ut.x,Ut.y+b[h-1].y,b[h-1].x+ft):Et(Ut.x,Ut.y,d+ft)}}}Mt(),Dt();function Mt(){let it=i.length/3;if(u){let pt=0,ft=N*pt;for(let Ct=0;Ct<Z;Ct++){let H=Rt[Ct];jt(H[2]+ft,H[1]+ft,H[0]+ft)}pt=h+m*2,ft=N*pt;for(let Ct=0;Ct<Z;Ct++){let H=Rt[Ct];jt(H[0]+ft,H[1]+ft,H[2]+ft)}}else{for(let pt=0;pt<Z;pt++){let ft=Rt[pt];jt(ft[2],ft[1],ft[0])}for(let pt=0;pt<Z;pt++){let ft=Rt[pt];jt(ft[0]+N*h,ft[1]+N*h,ft[2]+N*h)}}n.addGroup(it,i.length/3-it,0)}function Dt(){let it=i.length/3,pt=0;ct(k,pt),pt+=k.length;for(let ft=0,Ct=R.length;ft<Ct;ft++){let H=R[ft];ct(H,pt),pt+=H.length}n.addGroup(it,i.length/3-it,1)}function ct(it,pt){let ft=it.length;for(;--ft>=0;){let Ct=ft,H=ft-1;H<0&&(H=it.length-1);for(let z=0,J=h+m*2;z<J;z++){let ut=N*z,Pt=N*(z+1),Ut=pt+Ct+ut,B=pt+H+ut,ie=pt+H+Pt,Jt=pt+Ct+Pt;It(Ut,B,ie,Jt)}}}function Et(it,pt,ft){l.push(it),l.push(pt),l.push(ft)}function jt(it,pt,ft){Ht(it),Ht(pt),Ht(ft);let Ct=i.length/3,H=v.generateTopUV(n,i,Ct-3,Ct-2,Ct-1);Kt(H[0]),Kt(H[1]),Kt(H[2])}function It(it,pt,ft,Ct){Ht(it),Ht(pt),Ht(Ct),Ht(pt),Ht(ft),Ht(Ct);let H=i.length/3,z=v.generateSideWallUV(n,i,H-6,H-3,H-2,H-1);Kt(z[0]),Kt(z[1]),Kt(z[3]),Kt(z[1]),Kt(z[2]),Kt(z[3])}function Ht(it){i.push(l[it*3+0]),i.push(l[it*3+1]),i.push(l[it*3+2])}function Kt(it){r.push(it.x),r.push(it.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Xm(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Ha[i.type]().fromJSON(i)),new s(n,t.options)}},Wm={generateTopUV:function(s,t,e,n,i){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new rt(r,o),new rt(a,l),new rt(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[i*3],p=t[i*3+1],f=t[i*3+2],x=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new rt(o,1-l),new rt(c,1-d),new rt(u,1-f),new rt(x,1-g)]:[new rt(a,1-l),new rt(h,1-d),new rt(p,1-f),new rt(m,1-g)]}};function Xm(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var cs=class s extends or{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},hs=class s extends pe{constructor(t=[new rt(0,-.5),new rt(.5,0),new rt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=oe(i,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,d=new D,u=new rt,p=new D,f=new D,x=new D,m=0,g=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,p.x=g*1,p.y=-m,p.z=g*0,x.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,p.x=g*1,p.y=-m,p.z=g*0,f.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),l.push(p.x,p.y,p.z),x.copy(f)}for(let v=0;v<=e;v++){let b=n+v*h*i,y=Math.sin(b),w=Math.cos(b);for(let M=0;M<=t.length-1;M++){d.x=t[M].x*y,d.y=t[M].y,d.z=t[M].x*w,o.push(d.x,d.y,d.z),u.x=v/e,u.y=M/(t.length-1),a.push(u.x,u.y);let _=l[3*M+0]*y,S=l[3*M+1],L=l[3*M+0]*w;c.push(_,S,L)}}for(let v=0;v<e;v++)for(let b=0;b<t.length-1;b++){let y=b+v*t.length,w=y,M=y+t.length,_=y+t.length+1,S=y+1;r.push(w,M,S),r.push(_,S,M)}this.setIndex(r),this.setAttribute("position",new Wt(o,3)),this.setAttribute("uv",new Wt(a,2)),this.setAttribute("normal",new Wt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}},co=class s extends or{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},un=class s extends pe{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,d=t/a,u=e/l,p=[],f=[],x=[],m=[];for(let g=0;g<h;g++){let v=g*u-o;for(let b=0;b<c;b++){let y=b*d-r;f.push(y,-v,0),x.push(0,0,1),m.push(b/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<a;v++){let b=v+c*g,y=v+c*(g+1),w=v+1+c*(g+1),M=v+1+c*g;p.push(b,y,M),p.push(y,w,M)}this.setIndex(p),this.setAttribute("position",new Wt(f,3)),this.setAttribute("normal",new Wt(x,3)),this.setAttribute("uv",new Wt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var ho=class s extends pe{constructor(t=new Re([new rt(0,.5),new rt(-.5,-.5),new rt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],i=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Wt(i,3)),this.setAttribute("normal",new Wt(r,3)),this.setAttribute("uv",new Wt(o,2));function c(h){let d=i.length/3,u=h.extractPoints(e),p=u.shape,f=u.holes;Zn.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,g=f.length;m<g;m++){let v=f[m];Zn.isClockWise(v)===!0&&(f[m]=v.reverse())}let x=Zn.triangulateShape(p,f);for(let m=0,g=f.length;m<g;m++){let v=f[m];p=p.concat(v)}for(let m=0,g=p.length;m<g;m++){let v=p[m];i.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let m=0,g=x.length;m<g;m++){let v=x[m],b=v[0]+d,y=v[1]+d,w=v[2]+d;n.push(b,y,w),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return qm(e,t)}static fromJSON(t,e){let n=[];for(let i=0,r=t.shapes.length;i<r;i++){let o=e[t.shapes[i]];n.push(o)}return new s(n,t.curveSegments)}};function qm(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){let i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}var Fi=class s extends pe{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new D,u=new D,p=[],f=[],x=[],m=[];for(let g=0;g<=n;g++){let v=[],b=g/n,y=o+b*a,w=t*Math.cos(y),M=Math.sqrt(t*t-w*w),_=0;g===0&&o===0?_=.5/e:g===n&&l===Math.PI&&(_=-.5/e);for(let S=0;S<=e;S++){let L=S/e,A=i+L*r;d.x=-M*Math.cos(A),d.y=w,d.z=M*Math.sin(A),f.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),m.push(L+_,1-b),v.push(c++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<e;v++){let b=h[g][v+1],y=h[g][v],w=h[g+1][v],M=h[g+1][v+1];(g!==0||o>0)&&p.push(b,y,M),(g!==n-1||l<Math.PI)&&p.push(y,w,M)}this.setIndex(p),this.setAttribute("position",new Wt(f,3)),this.setAttribute("normal",new Wt(x,3)),this.setAttribute("uv",new Wt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var us=class s extends pe{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],d=[],u=new D,p=new D,f=new D;for(let x=0;x<=n;x++){let m=o+x/n*a;for(let g=0;g<=i;g++){let v=g/i*r;p.x=(t+e*Math.cos(m))*Math.cos(v),p.y=(t+e*Math.cos(m))*Math.sin(v),p.z=e*Math.sin(m),c.push(p.x,p.y,p.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),f.subVectors(p,u).normalize(),h.push(f.x,f.y,f.z),d.push(g/i),d.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=i;m++){let g=(i+1)*x+m-1,v=(i+1)*(x-1)+m-1,b=(i+1)*(x-1)+m,y=(i+1)*x+m;l.push(g,v,y),l.push(v,b,y)}this.setIndex(l),this.setAttribute("position",new Wt(c,3)),this.setAttribute("normal",new Wt(h,3)),this.setAttribute("uv",new Wt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var uo=class s extends pe{constructor(t=new so(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new D,l=new D,c=new rt,h=new D,d=[],u=[],p=[],f=[];x(),this.setIndex(f),this.setAttribute("position",new Wt(d,3)),this.setAttribute("normal",new Wt(u,3)),this.setAttribute("uv",new Wt(p,2));function x(){for(let b=0;b<e;b++)m(b);m(r===!1?e:0),v(),g()}function m(b){h=t.getPointAt(b/e,h);let y=o.normals[b],w=o.binormals[b];for(let M=0;M<=i;M++){let _=M/i*Math.PI*2,S=Math.sin(_),L=-Math.cos(_);l.x=L*y.x+S*w.x,l.y=L*y.y+S*w.y,l.z=L*y.z+S*w.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,d.push(a.x,a.y,a.z)}}function g(){for(let b=1;b<=e;b++)for(let y=1;y<=i;y++){let w=(i+1)*(b-1)+(y-1),M=(i+1)*b+(y-1),_=(i+1)*b+y,S=(i+1)*(b-1)+y;f.push(w,M,S),f.push(M,_,S)}}function v(){for(let b=0;b<=e;b++)for(let y=0;y<=i;y++)c.x=b/e,c.y=y/i,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new Ha[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function xs(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(Td(i))i.isRenderTargetTexture?($t("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(Td(i[0])){let r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function nn(s){let t={};for(let e=0;e<s.length;e++){let n=xs(s[e]);for(let i in n)t[i]=n[i]}return t}function Td(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function $m(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Gh(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}var wf={clone:xs,merge:nn},Ym=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,dn=class extends kn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ym,this.fragmentShader=Jm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=xs(t.uniforms),this.uniformsGroups=$m(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new kt().setHex(i.value);break;case"v2":this.uniforms[n].value=new rt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new D().fromArray(i.value);break;case"v4":this.uniforms[n].value=new xe().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Qt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new ne().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Va=class extends dn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ye=class extends kn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wl,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new We,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ds=class extends ye{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new rt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new kt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new kt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new kt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return oe(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Cn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Cn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Wa=class extends kn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=sf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Xa=class extends kn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Xs(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function pa(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Oi=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},qa=class extends Oi{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:rh,endingEnd:rh}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case oh:r=t,a=2*e-n;break;case ah:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case oh:o=t,l=2*n-e;break;case ah:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,f=(n-e)/(i-e),x=f*f,m=x*f,g=-u*m+2*u*x-u*f,v=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*f+1,b=(-1-p)*m+(1.5+p)*x+.5*f,y=p*m-p*x;for(let w=0;w!==a;++w)r[w]=g*o[h+w]+v*o[c+w]+b*o[l+w]+y*o[d+w];return r}},$a=class extends Oi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),d=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*d+o[l+u]*h;return r}},Ya=class extends Oi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Ja=class extends Oi{interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let f=(n-e)/(i-e),x=1-f;for(let m=0;m!==a;++m)r[m]=o[c+m]*x+o[l+m]*f;return r}let u=a*2,p=t-1;for(let f=0;f!==a;++f){let x=o[c+f],m=o[l+f],g=p*u+f*2,v=d[g],b=d[g+1],y=t*u+f*2,w=h[y],M=h[y+1],_=Km(n,e,v,w,i);r[f]=Ef(_,x,b,M,m)}return r}};function Ef(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function Zm(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function Km(s,t,e,n,i){let r=(s-t)/(i-t);for(let o=0;o<8;o++){let a=Ef(r,t,e,n,i)-s;if(Math.abs(a)<1e-10)break;let l=Zm(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Sn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Xs(e,this.TimeBufferType),this.values=Xs(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Xs(t.times,Array),values:Xs(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),pa(t.settings)&&(n.settings={inTangents:Xs(t.settings.inTangents,Array),outTangents:Xs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ya(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new $a(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new qa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ja(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case zr:e=this.InterpolantFactoryMethodDiscrete;break;case Ra:e=this.InterpolantFactoryMethodLinear;break;case _a:e=this.InterpolantFactoryMethodSmooth;break;case sh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return $t("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return zr;case this.InterpolantFactoryMethodLinear:return Ra;case this.InterpolantFactoryMethodSmooth:return _a;case this.InterpolantFactoryMethodBezier:return sh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;pa(this.settings)&&(Ad(this.settings.inTangents,t),Ad(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;pa(this.settings)&&(Rd(this.settings.inTangents,t),Rd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(qt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){qt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){qt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&jp(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){qt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===_a,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{let d=a*n,u=d-n,p=d+n;for(let f=0;f!==n;++f){let x=e[d+f];if(x!==e[u+f]||x!==e[p+f]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,u=o*n;for(let p=0;p!==n;++p)e[u+p]=e[d+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,pa(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Ad(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function Rd(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}Sn.prototype.ValueTypeName="";Sn.prototype.TimeBufferType=Float32Array;Sn.prototype.ValueBufferType=Float32Array;Sn.prototype.DefaultInterpolation=Ra;var Bi=class extends Sn{constructor(t,e,n){super(t,e,n)}};Bi.prototype.ValueTypeName="bool";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=zr;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var Za=class extends Sn{constructor(t,e,n,i){super(t,e,n,i)}};Za.prototype.ValueTypeName="color";var Ka=class extends Sn{constructor(t,e,n,i){super(t,e,n,i)}};Ka.prototype.ValueTypeName="number";var ja=class extends Oi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let h=c+a;c!==h;c+=4)Oe.slerpFlat(r,0,o,c-a,o,c,l);return r}},fo=class extends Sn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new ja(this.times,this.values,this.getValueSize(),t)}};fo.prototype.ValueTypeName="quaternion";fo.prototype.InterpolantFactoryMethodSmooth=void 0;var zi=class extends Sn{constructor(t,e,n){super(t,e,n)}};zi.prototype.ValueTypeName="string";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=zr;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Qa=class extends Sn{constructor(t,e,n,i){super(t,e,n,i)}};Qa.prototype.ValueTypeName="vector";var tl=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let p=c[d],f=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Tf=new tl,el=class{constructor(t){this.manager=t!==void 0?t:Tf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};el.DEFAULT_MATERIAL_NAME="__DEFAULT";var nl=class extends en{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new kt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var ih=new ne,Cd=new D,Id=new D,il=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.mapType=fn,this.map=null,this.mapPass=null,this.matrix=new ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ui,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Cd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Cd),Id.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Id),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){ih.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(ih,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=i?i.z/r.x:1,a=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;t.coordinateSystem===Zs||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(ih)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ma=new D,ga=new Oe,Yn=new D,po=class extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ne,this.projectionMatrix=new ne,this.projectionMatrixInverse=new ne,this.coordinateSystem=Rn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ma,ga,Yn),Yn.x===1&&Yn.y===1&&Yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ma,ga,Yn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(ma,ga,Yn),Yn.x===1&&Yn.y===1&&Yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ma,ga,Yn.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},Li=new D,Pd=new rt,Ld=new rt,qe=class extends po{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ca*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Cc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ca*2*Math.atan(Math.tan(Cc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Li.x,Li.y).multiplyScalar(-t/Li.z),Li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Li.x,Li.y).multiplyScalar(-t/Li.z)}getViewSize(t,e){return this.getViewBounds(t,Pd,Ld),e.subVectors(Ld,Pd)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Cc*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var mo=class extends po{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},dh=class extends il{constructor(){super(new mo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ki=class extends nl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.shadow=new dh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var qs=-90,$s=1,hr=class extends en{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new qe(qs,$s,t,e);i.layers=this.layers,this.add(i);let r=new qe(qs,$s,t,e);r.layers=this.layers,this.add(r);let o=new qe(qs,$s,t,e);o.layers=this.layers,this.add(o);let a=new qe(qs,$s,t,e);a.layers=this.layers,this.add(a);let l=new qe(qs,$s,t,e);l.layers=this.layers,this.add(l);let c=new qe(qs,$s,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Rn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Zs)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),f=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,p),t.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},sl=class extends qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Vh="\\[\\]\\.:\\/",jm=new RegExp("["+Vh+"]","g"),Wh="[^"+Vh+"]",Qm="[^"+Vh.replace("\\.","")+"]",t0=/((?:WC+[\/:])*)/.source.replace("WC",Wh),e0=/(WCOD+)?/.source.replace("WCOD",Qm),n0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wh),i0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wh),s0=new RegExp("^"+t0+e0+n0+i0+"$"),r0=["material","materials","bones","map"],xa=["__proto__","constructor","prototype"],fh=class{constructor(t,e,n){let i=n||Ae.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ae=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(jm,"")}static parseTrackName(t){let e=s0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);r0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){$t("PropertyBinding: No target node found for track: "+this.path+".");return}if(xa.includes(n)||xa.includes(e.objectIndex)||xa.includes(i)||xa.includes(r)){qt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;qt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){qt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ae.Composite=fh;Ae.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ae.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ae.prototype.GetterByBindingType=[Ae.prototype._getValue_direct,Ae.prototype._getValue_array,Ae.prototype._getValue_arrayElement,Ae.prototype._getValue_toArray];Ae.prototype.SetterByBindingTypeAndVersioning=[[Ae.prototype._setValue_direct,Ae.prototype._setValue_direct_setNeedsUpdate,Ae.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_array,Ae.prototype._setValue_array_setNeedsUpdate,Ae.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_arrayElement,Ae.prototype._setValue_arrayElement_setNeedsUpdate,Ae.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_fromArray,Ae.prototype._setValue_fromArray_setNeedsUpdate,Ae.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ny=new Float32Array(1);var Zh=class Zh{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};Zh.prototype.isMatrix2=!0;var ph=Zh;function Xh(s,t,e,n){let i=o0(n);switch(e){case Nh:return s*t;case hl:return s*t/i.components*i.byteLength;case ul:return s*t/i.components*i.byteLength;case Gi:return s*t*2/i.components*i.byteLength;case dl:return s*t*2/i.components*i.byteLength;case Uh:return s*t*3/i.components*i.byteLength;case Vn:return s*t*4/i.components*i.byteLength;case fl:return s*t*4/i.components*i.byteLength;case vo:case yo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Mo:case bo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ml:case xl:return Math.max(s,16)*Math.max(t,8)/4;case pl:case gl:return Math.max(s,8)*Math.max(t,8)/2;case _l:case vl:case Ml:case bl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case yl:case So:case Sl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case wl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case El:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Tl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Al:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Rl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Cl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Il:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Pl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Ll:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Dl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Nl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Ul:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Fl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Ol:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Bl:case zl:case kl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Hl:case Gl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case wo:case Vl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function o0(s){switch(s){case fn:case Ih:return{byteLength:1,components:1};case fr:case Ph:case Gn:return{byteLength:2,components:1};case ll:case cl:return{byteLength:2,components:4};case Hn:case al:case ln:return{byteLength:4,components:1};case Lh:case Dh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?$t("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Yf(){let s=null,t=!1,e=null,n=null;function i(r,o){n=s.requestAnimationFrame(i),e(r,o)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function d0(s){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,u=h.byteLength,p=s.createBuffer();s.bindBuffer(c,p),s.bufferData(c,h,d),l.onUploadCallback();let f;if(h instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)f=s.HALF_FLOAT;else if(h instanceof Uint16Array)f=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=s.SHORT;else if(h instanceof Uint32Array)f=s.UNSIGNED_INT;else if(h instanceof Int32Array)f=s.INT;else if(h instanceof Int8Array)f=s.BYTE;else if(h instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let d=c.array,u=c.updateRanges;if(s.bindBuffer(h,l),u.length===0)s.bufferSubData(h,0,d);else{u.sort(i);let p=0;for(let f=1;f<u.length;f++){let x=u[p],m=u[f];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++p,u[p]=m)}u.length=p+1;for(let f=0,x=u.length;f<x;f++){let m=u[f];s.bufferSubData(h,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var f0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,p0=`#ifdef USE_ALPHAHASH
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
#endif`,m0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,g0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,x0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,v0=`#ifdef USE_AOMAP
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
#endif`,y0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,M0=`#ifdef USE_BATCHING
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
#endif`,b0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,S0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,w0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,E0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,T0=`#ifdef USE_IRIDESCENCE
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
#endif`,A0=`#ifdef USE_BUMPMAP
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
#endif`,R0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,C0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,I0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,P0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,L0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,D0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,N0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,U0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,F0=`#define PI 3.141592653589793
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
} // validated`,O0=`vec3 transformedNormal = objectNormal;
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
#endif`,B0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,z0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,k0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,H0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,G0="gl_FragColor = linearToOutputTexel( gl_FragColor );",V0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,W0=`#ifdef USE_ENVMAP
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
#endif`,X0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,q0=`#ifdef USE_ENVMAP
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
#endif`,$0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Y0=`#ifdef USE_ENVMAP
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
#endif`,J0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Z0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,K0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,j0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Q0=`#ifdef USE_GRADIENTMAP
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
}`,tg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,eg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ng=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ig=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,sg=`#ifdef USE_ANISOTROPY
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
#endif`,rg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,og=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ag=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cg=`PhysicalMaterial material;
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
#endif`,hg=`uniform sampler2D dfgLUT;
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
}`,ug=`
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
#endif`,dg=`#if defined( RE_IndirectDiffuse )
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
#endif`,fg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,pg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,mg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_g=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Mg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bg=`#if defined( USE_POINTS_UV )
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
#endif`,Sg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Eg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Tg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ag=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rg=`#ifdef USE_MORPHTARGETS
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
#endif`,Cg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ig=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Pg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Lg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ng=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ug=`#ifdef USE_NORMALMAP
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
#endif`,Fg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Og=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,kg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Hg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Gg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$g=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Yg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Kg=`float getShadowMask() {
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
}`,jg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qg=`#ifdef USE_SKINNING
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
#endif`,tx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ex=`#ifdef USE_SKINNING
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
#endif`,nx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ix=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ox=`#ifdef USE_TRANSMISSION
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
#endif`,ax=`#ifdef USE_TRANSMISSION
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
#endif`,lx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ux=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,dx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fx=`uniform sampler2D t2D;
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
}`,px=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mx=`uniform float backgroundBlurriness;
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
}`,gx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_x=`#include <common>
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
}`,vx=`#if DEPTH_PACKING == 3200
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
}`,yx=`#define DISTANCE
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
}`,Mx=`#define DISTANCE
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
}`,bx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wx=`uniform float scale;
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
}`,Ex=`uniform vec3 diffuse;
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
}`,Tx=`#include <common>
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
}`,Ax=`uniform vec3 diffuse;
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
}`,Rx=`#define LAMBERT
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
}`,Cx=`#define LAMBERT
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
}`,Ix=`#define MATCAP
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
}`,Px=`#define MATCAP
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
}`,Lx=`#define NORMAL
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
}`,Dx=`#define NORMAL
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
}`,Nx=`#define PHONG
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
}`,Ux=`#define PHONG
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
}`,Fx=`#define STANDARD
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
}`,Ox=`#define STANDARD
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
}`,Bx=`#define TOON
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
}`,zx=`#define TOON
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
}`,kx=`uniform float size;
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
}`,Hx=`uniform vec3 diffuse;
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
}`,Gx=`#include <common>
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
}`,Vx=`uniform vec3 color;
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
}`,Wx=`uniform float rotation;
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
}`,Xx=`uniform vec3 diffuse;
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
}`,ae={alphahash_fragment:f0,alphahash_pars_fragment:p0,alphamap_fragment:m0,alphamap_pars_fragment:g0,alphatest_fragment:x0,alphatest_pars_fragment:_0,aomap_fragment:v0,aomap_pars_fragment:y0,batching_pars_vertex:M0,batching_vertex:b0,begin_vertex:S0,beginnormal_vertex:w0,bsdfs:E0,iridescence_fragment:T0,bumpmap_pars_fragment:A0,clipping_planes_fragment:R0,clipping_planes_pars_fragment:C0,clipping_planes_pars_vertex:I0,clipping_planes_vertex:P0,color_fragment:L0,color_pars_fragment:D0,color_pars_vertex:N0,color_vertex:U0,common:F0,defaultnormal_vertex:O0,displacementmap_pars_vertex:B0,displacementmap_vertex:z0,emissivemap_fragment:k0,emissivemap_pars_fragment:H0,colorspace_fragment:G0,colorspace_pars_fragment:V0,envmap_fragment:W0,envmap_common_pars_fragment:X0,envmap_pars_fragment:q0,envmap_pars_vertex:$0,envmap_physical_pars_fragment:sg,envmap_vertex:Y0,fog_vertex:J0,fog_pars_vertex:Z0,fog_fragment:K0,fog_pars_fragment:j0,gradientmap_pars_fragment:Q0,lightmap_pars_fragment:tg,lights_lambert_fragment:eg,lights_lambert_pars_fragment:ng,lights_pars_begin:ig,lights_toon_fragment:rg,lights_toon_pars_fragment:og,lights_phong_fragment:ag,lights_phong_pars_fragment:lg,lights_physical_fragment:cg,lights_physical_pars_fragment:hg,lights_fragment_begin:ug,lights_fragment_maps:dg,lights_fragment_end:fg,lightprobes_pars_fragment:pg,logdepthbuf_fragment:mg,logdepthbuf_pars_fragment:gg,logdepthbuf_pars_vertex:xg,logdepthbuf_vertex:_g,map_fragment:vg,map_pars_fragment:yg,map_particle_fragment:Mg,map_particle_pars_fragment:bg,metalnessmap_fragment:Sg,metalnessmap_pars_fragment:wg,morphinstance_vertex:Eg,morphcolor_vertex:Tg,morphnormal_vertex:Ag,morphtarget_pars_vertex:Rg,morphtarget_vertex:Cg,normal_fragment_begin:Ig,normal_fragment_maps:Pg,normal_pars_fragment:Lg,normal_pars_vertex:Dg,normal_vertex:Ng,normalmap_pars_fragment:Ug,clearcoat_normal_fragment_begin:Fg,clearcoat_normal_fragment_maps:Og,clearcoat_pars_fragment:Bg,iridescence_pars_fragment:zg,opaque_fragment:kg,packing:Hg,premultiplied_alpha_fragment:Gg,project_vertex:Vg,dithering_fragment:Wg,dithering_pars_fragment:Xg,roughnessmap_fragment:qg,roughnessmap_pars_fragment:$g,shadowmap_pars_fragment:Yg,shadowmap_pars_vertex:Jg,shadowmap_vertex:Zg,shadowmask_pars_fragment:Kg,skinbase_vertex:jg,skinning_pars_vertex:Qg,skinning_vertex:tx,skinnormal_vertex:ex,specularmap_fragment:nx,specularmap_pars_fragment:ix,tonemapping_fragment:sx,tonemapping_pars_fragment:rx,transmission_fragment:ox,transmission_pars_fragment:ax,uv_pars_fragment:lx,uv_pars_vertex:cx,uv_vertex:hx,worldpos_vertex:ux,background_vert:dx,background_frag:fx,backgroundCube_vert:px,backgroundCube_frag:mx,cube_vert:gx,cube_frag:xx,depth_vert:_x,depth_frag:vx,distance_vert:yx,distance_frag:Mx,equirect_vert:bx,equirect_frag:Sx,linedashed_vert:wx,linedashed_frag:Ex,meshbasic_vert:Tx,meshbasic_frag:Ax,meshlambert_vert:Rx,meshlambert_frag:Cx,meshmatcap_vert:Ix,meshmatcap_frag:Px,meshnormal_vert:Lx,meshnormal_frag:Dx,meshphong_vert:Nx,meshphong_frag:Ux,meshphysical_vert:Fx,meshphysical_frag:Ox,meshtoon_vert:Bx,meshtoon_frag:zx,points_vert:kx,points_frag:Hx,shadow_vert:Gx,shadow_frag:Vx,sprite_vert:Wx,sprite_frag:Xx},Ao=class extends yn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Jr(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Pn(5,5,5),r=new dn({name:"CubemapFromEquirect",uniforms:xs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Je,blending:ps});r.uniforms.tEquirect.value=e;let o=new ue(i,r),a=e.minFilter;return e.minFilter===vi&&(e.minFilter=$e),new hr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},Jl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new hr(1,10,null),this._boxMesh=new ue(new Pn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===_i||t.mapping===Hi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Af(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Af(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Zl(s,t,e){return new Ao(s,{minFilter:vi,generateMipmaps:t,type:Gn,colorSpace:kr,depthBuffer:e})}function mr(s,t,e){return new dn({name:s,uniforms:t,vertexShader:ae.cube_vert,fragmentShader:e,side:Je,blending:ps,depthTest:!1,depthWrite:!1})}function Af(s){return mr(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Rf(s){return mr(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var qx=256,Cf=256,$x=512,Qh=class{constructor(t){this._cubeMapGenerator=new Jl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,o=Math.min(Math.max(Xl(6/r),16),qx),a=Math.min(2*o,Cf),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Zl(o,!1,!1),n.texture.minFilter=$e);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Yx());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===_i||t.mapping===Hi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Xl(i),Cf),$x);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Zl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Yx(){return mr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Tt={common:{diffuse:{value:new kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new kt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new kt(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},oi={basic:{uniforms:nn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:ae.meshbasic_vert,fragmentShader:ae.meshbasic_frag},lambert:{uniforms:nn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new kt(0)},envMapIntensity:{value:1}}]),vertexShader:ae.meshlambert_vert,fragmentShader:ae.meshlambert_frag},phong:{uniforms:nn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new kt(0)},specular:{value:new kt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ae.meshphong_vert,fragmentShader:ae.meshphong_frag},standard:{uniforms:nn([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag},toon:{uniforms:nn([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new kt(0)}}]),vertexShader:ae.meshtoon_vert,fragmentShader:ae.meshtoon_frag},matcap:{uniforms:nn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:ae.meshmatcap_vert,fragmentShader:ae.meshmatcap_frag},points:{uniforms:nn([Tt.points,Tt.fog]),vertexShader:ae.points_vert,fragmentShader:ae.points_frag},dashed:{uniforms:nn([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ae.linedashed_vert,fragmentShader:ae.linedashed_frag},depth:{uniforms:nn([Tt.common,Tt.displacementmap]),vertexShader:ae.depth_vert,fragmentShader:ae.depth_frag},normal:{uniforms:nn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:ae.meshnormal_vert,fragmentShader:ae.meshnormal_frag},sprite:{uniforms:nn([Tt.sprite,Tt.fog]),vertexShader:ae.sprite_vert,fragmentShader:ae.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ae.background_vert,fragmentShader:ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:ae.backgroundCube_vert,fragmentShader:ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ae.cube_vert,fragmentShader:ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ae.equirect_vert,fragmentShader:ae.equirect_frag},distance:{uniforms:nn([Tt.common,Tt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ae.distance_vert,fragmentShader:ae.distance_frag},shadow:{uniforms:nn([Tt.lights,Tt.fog,{color:{value:new kt(0)},opacity:{value:1}}]),vertexShader:ae.shadow_vert,fragmentShader:ae.shadow_frag}};oi.physical={uniforms:nn([oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new kt(0)},specularColor:{value:new kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag};var $l={r:0,b:0,g:0},Jx=new ne,Jf=new Qt;Jf.set(-1,0,0,0,1,0,0,0,1);function Zx(s,t,e,n,i,r){let o=new kt(0),a=i===!0?0:1,l,c,h=null,d=0,u=null,p=new WeakMap,f=null;function x(w){let M=w.isScene===!0?w.background:null;if(M&&M.isTexture){let _=M.mapping;(_===_i||_===Hi||_===xo||_===_o)&&w.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=m(w):M=t.get(M)}return M}function m(w){let M=w.background,_=p.get(w);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},p.set(w,_));let S=w.backgroundBlurriness;if(_.texture!==M||_.version!==M.pmremVersion||_.blurriness!==S){let L=M.image;if(!(L&&(M.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;f===null&&(f=new Qh(s)),_.renderTarget=f.fromTexture(M,S,_.renderTarget),_.texture!==M&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),M.addEventListener("dispose",_.onTextureDispose),_.texture=M),_.version=M.pmremVersion,_.blurriness=S}return _.renderTarget.texture}function g(w){let M=!1,_=x(w);_===null?b(o,a):_&&_.isColor&&(b(_,1),M=!0);let S=s.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(w,M){let _=x(M);_&&_.isCubeTexture?(c===void 0&&(c=new ue(new Pn(1,1,1),new dn({name:"BackgroundCubeMaterial",uniforms:xs(oi.backgroundCube.uniforms),vertexShader:oi.backgroundCube.vertexShader,fragmentShader:oi.backgroundCube.fragmentShader,side:Je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,L,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Jx.makeRotationFromEuler(M.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Jf),c.material.toneMapped=he.getTransfer(_.colorSpace)!==ve,(h!==_||d!==_.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,h=_,d=_.version,u=s.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new ue(new un(2,2),new dn({name:"BackgroundMaterial",uniforms:xs(oi.background.uniforms),vertexShader:oi.background.vertexShader,fragmentShader:oi.background.fragmentShader,side:ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=he.getTransfer(_.colorSpace)!==ve,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||d!==_.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,h=_,d=_.version,u=s.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function b(w,M){w.getRGB($l,Gh(s)),e.buffers.color.setClear($l.r,$l.g,$l.b,M,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,f!==null&&(f.dispose(),f=null)}return{getClearColor:function(){return o},setClearColor:function(w,M=1){o.set(w),a=M,b(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,b(o,a)},render:g,addToRenderList:v,dispose:y}}function Kx(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null),r=i,o=!1;function a(R,C,I,F,k){let V=!1,N=d(R,F,I,C);r!==N&&(r=N,c(r.object)),V=p(R,F,I,k),V&&f(R,F,I,k),k!==null&&t.update(k,s.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,y(R,C,I,F),k!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return s.createVertexArray()}function c(R){return s.bindVertexArray(R)}function h(R){return s.deleteVertexArray(R)}function d(R,C,I,F){let k=F.wireframe===!0,V=n[C.id];V===void 0&&(V={},n[C.id]=V);let N=R.isInstancedMesh===!0?R.id:0,X=V[N];X===void 0&&(X={},V[N]=X);let U=X[I.id];U===void 0&&(U={},X[I.id]=U);let W=U[k];return W===void 0&&(W=u(l()),U[k]=W),W}function u(R){let C=[],I=[],F=[];for(let k=0;k<e;k++)C[k]=0,I[k]=0,F[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:I,attributeDivisors:F,object:R,attributes:{},index:null}}function p(R,C,I,F){let k=r.attributes,V=C.attributes,N=0,X=I.getAttributes();for(let U in X)if(X[U].location>=0){let j=k[U],nt=V[U];if(nt===void 0&&(U==="instanceMatrix"&&R.instanceMatrix&&(nt=R.instanceMatrix),U==="instanceColor"&&R.instanceColor&&(nt=R.instanceColor)),j===void 0||j.attribute!==nt||nt&&j.data!==nt.data)return!0;N++}return r.attributesNum!==N||r.index!==F}function f(R,C,I,F){let k={},V=C.attributes,N=0,X=I.getAttributes();for(let U in X)if(X[U].location>=0){let j=V[U];j===void 0&&(U==="instanceMatrix"&&R.instanceMatrix&&(j=R.instanceMatrix),U==="instanceColor"&&R.instanceColor&&(j=R.instanceColor));let nt={};nt.attribute=j,j&&j.data&&(nt.data=j.data),k[U]=nt,N++}r.attributes=k,r.attributesNum=N,r.index=F}function x(){let R=r.newAttributes;for(let C=0,I=R.length;C<I;C++)R[C]=0}function m(R){g(R,0)}function g(R,C){let I=r.newAttributes,F=r.enabledAttributes,k=r.attributeDivisors;I[R]=1,F[R]===0&&(s.enableVertexAttribArray(R),F[R]=1),k[R]!==C&&(s.vertexAttribDivisor(R,C),k[R]=C)}function v(){let R=r.newAttributes,C=r.enabledAttributes;for(let I=0,F=C.length;I<F;I++)C[I]!==R[I]&&(s.disableVertexAttribArray(I),C[I]=0)}function b(R,C,I,F,k,V,N){N===!0?s.vertexAttribIPointer(R,C,I,k,V):s.vertexAttribPointer(R,C,I,F,k,V)}function y(R,C,I,F){x();let k=F.attributes,V=I.getAttributes(),N=C.defaultAttributeValues;for(let X in V){let U=V[X];if(U.location>=0){let W=k[X];if(W===void 0&&(X==="instanceMatrix"&&R.instanceMatrix&&(W=R.instanceMatrix),X==="instanceColor"&&R.instanceColor&&(W=R.instanceColor)),W!==void 0){let j=W.normalized,nt=W.itemSize,Rt=t.get(W);if(Rt===void 0)continue;let Z=Rt.buffer,ht=Rt.type,Mt=Rt.bytesPerElement,Dt=ht===s.INT||ht===s.UNSIGNED_INT||W.gpuType===al;if(W.isInterleavedBufferAttribute){let ct=W.data,Et=ct.isInterleavedBuffer===!0?ct.stride:ct.itemSize,jt=W.offset;if(ct.isInstancedInterleavedBuffer||ct.isInstancedBufferAttribute){for(let It=0;It<U.locationSize;It++)g(U.location+It,ct.meshPerAttribute);R.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let It=0;It<U.locationSize;It++)m(U.location+It);s.bindBuffer(s.ARRAY_BUFFER,Z);for(let It=0;It<U.locationSize;It++)b(U.location+It,nt/U.locationSize,ht,j,Et*Mt,(jt+nt/U.locationSize*It)*Mt,Dt)}else{if(W.isInstancedBufferAttribute){for(let ct=0;ct<U.locationSize;ct++)g(U.location+ct,W.meshPerAttribute);R.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let ct=0;ct<U.locationSize;ct++)m(U.location+ct);s.bindBuffer(s.ARRAY_BUFFER,Z);for(let ct=0;ct<U.locationSize;ct++)b(U.location+ct,nt/U.locationSize,ht,j,nt*Mt,nt/U.locationSize*ct*Mt,Dt)}}else if(N!==void 0){let j=N[X];if(j!==void 0)switch(j.length){case 2:s.vertexAttrib2fv(U.location,j);break;case 3:s.vertexAttrib3fv(U.location,j);break;case 4:s.vertexAttrib4fv(U.location,j);break;default:s.vertexAttrib1fv(U.location,j)}}}}v()}function w(){L();for(let R in n){let C=n[R];for(let I in C){let F=C[I];for(let k in F){let V=F[k];for(let N in V)h(V[N].object),delete V[N];delete F[k]}}delete n[R]}}function M(R){if(n[R.id]===void 0)return;let C=n[R.id];for(let I in C){let F=C[I];for(let k in F){let V=F[k];for(let N in V)h(V[N].object),delete V[N];delete F[k]}}delete n[R.id]}function _(R){for(let C in n){let I=n[C];for(let F in I){let k=I[F];if(k[R.id]===void 0)continue;let V=k[R.id];for(let N in V)h(V[N].object),delete V[N];delete k[R.id]}}}function S(R){for(let C in n){let I=n[C],F=R.isInstancedMesh===!0?R.id:0,k=I[F];if(k!==void 0){for(let V in k){let N=k[V];for(let X in N)h(N[X].object),delete N[X];delete k[V]}delete I[F],Object.keys(I).length===0&&delete n[C]}}}function L(){A(),o=!0,r!==i&&(r=i,c(r.object))}function A(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:L,resetDefaultState:A,dispose:w,releaseStatesOfGeometry:M,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function jx(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];e.update(u,n,1)}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Qx(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(_){return!(_!==Vn&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let S=_===Gn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==fn&&_!==ln&&!S&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&($t("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&$t("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&$t("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),f=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=s.getParameter(s.MAX_SAMPLES),M=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:f,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:y,maxSamples:w,samples:M}}function t_(s){let t=this,e=null,n=0,i=!1,r=!1,o=new zn,a=new Qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||n!==0||i;return i=u,n=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,p){let f=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,g=s.get(d);if(!i||f===null||f.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,b=v*4,y=g.clippingState||null;l.value=y,y=h(f,u,b,p);for(let w=0;w!==b;++w)y[w]=e[w];g.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,p,f){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=l.value,f!==!0||m===null){let g=p+x*4,v=u.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let b=0,y=p;b!==x;++b,y+=4)o.copy(d[b]).applyMatrix4(v,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var If=256,e_=3,n_=20,Zf=256,Kf=16,i_=3,s_=new D,r_=new kt,Wi=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Jl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:o=256,position:a=s_}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,f=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(r_));let m=new hr(n,i,h);return m.position.copy(a),m.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=f,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(If,Xl(t))}_fromTexture(t,e){t.mapping===_i||t.mapping===Hi?this._setSize(t.image.length===0?If:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Zl(t,!1,!1),n=Math.log2(t)-e_;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Zl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=o_(),this._integrationMaterial=a_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Kf);for(let o=0;o<=n;o++){let a=s.lodToRoughness(o,n);if(o>n-i_)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Zf*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=l_());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function o_(){return mr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Zf}u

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
	`)}function a_(){return mr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Kf}},`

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
	`)}function l_(){return mr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${n_}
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
	`)}function c_(s){let t=new WeakMap,e=new WeakMap,n=null;function i(u,p=!1){return u==null?null:p?o(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===xo||p===_o)if(t.has(u)){let f=t.get(u).texture;return a(f,u.mapping)}else{let f=u.image;if(f&&f.height>0){let x=new Ao(f.height);return x.fromEquirectangularTexture(s,u),t.set(u,x),u.addEventListener("dispose",c),a(x.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,f=p===xo||p===_o,x=p===_i||p===Hi;if(f||x){let m=e.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new Wi(s)),m=f?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let v=u.image;return f&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new Wi(s)),m=f?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function a(u,p){return p===xo?u.mapping=_i:p===_o&&(u.mapping=Hi),u}function l(u){let p=0,f=6;for(let x=0;x<f;x++)u[x]!==void 0&&p++;return p===f}function c(u){let p=u.target;p.removeEventListener("dispose",c);let f=t.get(p);f!==void 0&&(t.delete(p),f.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let f=e.get(p);f!==void 0&&(e.delete(p),f.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function h_(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Cn("WebGLRenderer: "+n+" extension not supported."),i}}}function u_(s,t,e,n){let i={},r=new WeakMap,o=new FinalizationRegistry(f=>delete i[f]);function a(f){l(f.target)}function l(f){f.index!==null&&t.remove(f.index);for(let m in f.attributes)t.remove(f.attributes[m]);f.removeEventListener("dispose",a),delete i[f.id],o.unregister(f);let x=r.get(f);x&&(t.remove(x),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function c(f,x){return i[x.id]!==void 0||(x.addEventListener("dispose",a),i[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(f){let x=f.attributes;for(let m in x)t.update(x[m],s.ARRAY_BUFFER)}function d(f){let x=f.index,m=f.attributes.position,g=0;if(m===void 0)return;let v=x!==null?x.count:m.count-1,b=m.count>=65535?nr:er,y=new b(Math.ceil(v/3)*6,1),w=y.array;if(x!==null){let _=x.array;g=x.version;for(let S=0,L=0;S<v;S+=3){let A=_[S+0],R=_[S+1],C=_[S+2];w[L++]=A,w[L++]=R,w[L++]=R,w[L++]=C,w[L++]=C,w[L++]=A}}else{g=m.version;for(let _=0,S=0;_<v;_+=3){let L=_+0,A=_+1,R=_+2;w[S++]=L,w[S++]=A,w[S++]=A,w[S++]=R,w[S++]=R,w[S++]=L}}y.version=g;let M=r.get(f);M&&t.remove(M),r.set(f,y)}function u(f){let x=r.get(f);if(x){let m=f.index;m!==null&&x.version<m.version&&d(f)}else d(f);return r.get(f)}function p(){for(let f in i){let x=i[f].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:p}}function d_(s,t,e){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,u){s.drawElements(n,u,r,d*o),e.update(u,n,1)}function c(d,u,p){p!==0&&(s.drawElementsInstanced(n,u,r,d*o,p),e.update(u,n,p))}function h(d,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,p);let x=0;for(let m=0;m<p;m++)x+=u[m];e.update(x,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function f_(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:qt("WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function p_(s,t,e){let n=new WeakMap,i=new xe;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==d){let L=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",L)};u!==void 0&&u.texture.dispose();let p=a.morphAttributes.position!==void 0,f=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],b=0;p===!0&&(b=1),f===!0&&(b=2),x===!0&&(b=3);let y=a.attributes.position.count*b,w=1;y>t.maxTextureSize&&(w=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let M=new Float32Array(y*w*4*d),_=new Wr(M,y,w,d);_.type=ln,_.needsUpdate=!0;let S=b*4;for(let A=0;A<d;A++){let R=m[A],C=g[A],I=v[A],F=y*w*4*A;for(let k=0;k<R.count;k++){let V=k*S;p===!0&&(i.fromBufferAttribute(R,k),M[F+V+0]=i.x,M[F+V+1]=i.y,M[F+V+2]=i.z,M[F+V+3]=0),f===!0&&(i.fromBufferAttribute(C,k),M[F+V+4]=i.x,M[F+V+5]=i.y,M[F+V+6]=i.z,M[F+V+7]=0),x===!0&&(i.fromBufferAttribute(I,k),M[F+V+8]=i.x,M[F+V+9]=i.y,M[F+V+10]=i.z,M[F+V+11]=I.itemSize===4?i.w:1)}}u={count:d,texture:_,size:new rt(y,w)},n.set(a,u),a.addEventListener("dispose",L)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let f=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(s,"morphTargetBaseInfluence",f),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function m_(s,t,e,n,i){let r=new WeakMap;function o(c){let h=i.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var g_={[bh]:"LINEAR_TONE_MAPPING",[Sh]:"REINHARD_TONE_MAPPING",[wh]:"CINEON_TONE_MAPPING",[go]:"ACES_FILMIC_TONE_MAPPING",[Th]:"AGX_TONE_MAPPING",[Ah]:"NEUTRAL_TONE_MAPPING",[Eh]:"CUSTOM_TONE_MAPPING"};function x_(s,t,e,n,i,r){let o=new yn(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new pe;h.setAttribute("position",new Wt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Wt([0,2,0,0,2,0],2));let d=new Va({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ue(h,d),p=new mo(-1,1,1,-1,0,1),f=null,x=null,m=!1,g,v=null,b=[],y=!1,w=performance.now();this.setSize=function(M,_){o.setSize(M,_),a!==null&&a.setSize(M,_),l!==null&&l.setSize(M,_);for(let S=0;S<b.length;S++){let L=b[S];L.setSize&&L.setSize(M,_)}},this.setEffects=function(M){b=M,y=b.length>0&&b[0].isRenderPass===!0;let _=o.width,S=o.height;b.length>0&&a===null&&(a=new yn(_,S,{type:Gn,depthBuffer:!1,stencilBuffer:!1}),l=new yn(_,S,{type:Gn,depthBuffer:!1,stencilBuffer:!1}));let L=i===!0&&b.some(A=>A.needsDepthTexture===!0);L!==(o.depthTexture!==null)&&(L===!0&&c===null&&(c=new xi(_,S),r===!0&&(c.format=si,c.type=gs)),o.dispose(),o.depthTexture=L?c:null,o.resolveDepthBuffer=L,o.storeMultisampledDepthBuffer=L);for(let A=0;A<b.length;A++){let R=b[A];R.setSize&&R.setSize(_,S),L&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(M,_){if(m||M.toneMapping===ii&&b.length===0)return!1;if(v=_,_!==null){let S=_.width,L=_.height;(o.width!==S||o.height!==L)&&this.setSize(S,L)}return y===!1&&M.setRenderTarget(o),g=M.toneMapping,M.toneMapping=ii,!0},this.hasRenderPass=function(){return y},this.end=function(M){M.toneMapping=g,m=!0;let _=performance.now(),S=(_-w)/1e3;w=_;let L=o,A=a;for(let R=0;R<b.length;R++){let C=b[R];C.enabled!==!1&&(C.render(M,A,L,S),C.needsSwap!==!1&&(L=A,A=A===a?l:a))}if(f!==M.outputColorSpace||x!==M.toneMapping){f=M.outputColorSpace,x=M.toneMapping,d.defines={},he.getTransfer(f)===ve&&(d.defines.SRGB_TRANSFER="");let R=g_[x];R&&(d.defines[R]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=L.texture,M.setRenderTarget(v),M.render(u,p),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var jf=new an,Qf=new xi(1,1),tp=new Kr(1),ep=new Wr,np=new La,ip=new Jr,Pf=[],Lf=[],Df=new Float32Array(16),Nf=new Float32Array(9),Uf=new Float32Array(4);function gr(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Pf[i];if(r===void 0&&(r=new Float32Array(i),Pf[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function ke(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function He(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function jl(s,t){let e=Lf[t];e===void 0&&(e=new Int32Array(t),Lf[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function __(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function v_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;s.uniform2fv(this.addr,t),He(e,t)}}function y_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ke(e,t))return;s.uniform3fv(this.addr,t),He(e,t)}}function M_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;s.uniform4fv(this.addr,t),He(e,t)}}function b_(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),He(e,t)}else{if(ke(e,n))return;Uf.set(n),s.uniformMatrix2fv(this.addr,!1,Uf),He(e,n)}}function S_(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),He(e,t)}else{if(ke(e,n))return;Nf.set(n),s.uniformMatrix3fv(this.addr,!1,Nf),He(e,n)}}function w_(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),He(e,t)}else{if(ke(e,n))return;Df.set(n),s.uniformMatrix4fv(this.addr,!1,Df),He(e,n)}}function E_(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function T_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;s.uniform2iv(this.addr,t),He(e,t)}}function A_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;s.uniform3iv(this.addr,t),He(e,t)}}function R_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;s.uniform4iv(this.addr,t),He(e,t)}}function C_(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function I_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;s.uniform2uiv(this.addr,t),He(e,t)}}function P_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;s.uniform3uiv(this.addr,t),He(e,t)}}function L_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;s.uniform4uiv(this.addr,t),He(e,t)}}function Ql(s){return s.version===0&&(s.compareFunction=Bh,s.needsUpdate=!0),s}function D_(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=Ql(Qf):r=jf,e.setTexture2D(t||r,i)}function N_(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||np,i)}function U_(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Ql(tp):r=ip,e.setTextureCube(t||r,i)}function F_(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||ep,i)}function O_(s){switch(s){case 5126:return __;case 35664:return v_;case 35665:return y_;case 35666:return M_;case 35674:return b_;case 35675:return S_;case 35676:return w_;case 5124:case 35670:return E_;case 35667:case 35671:return T_;case 35668:case 35672:return A_;case 35669:case 35673:return R_;case 5125:return C_;case 36294:return I_;case 36295:return P_;case 36296:return L_;case 35678:case 36198:case 36298:case 36306:case 35682:return D_;case 35679:case 36299:case 36307:return N_;case 35680:case 36300:case 36308:case 36293:return U_;case 36289:case 36303:case 36311:case 36292:return F_}}function B_(s,t){s.uniform1fv(this.addr,t)}function z_(s,t){let e=gr(t,this.size,2);s.uniform2fv(this.addr,e)}function k_(s,t){let e=gr(t,this.size,3);s.uniform3fv(this.addr,e)}function H_(s,t){let e=gr(t,this.size,4);s.uniform4fv(this.addr,e)}function G_(s,t){let e=gr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function V_(s,t){let e=gr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function W_(s,t){let e=gr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function X_(s,t){s.uniform1iv(this.addr,t)}function q_(s,t){s.uniform2iv(this.addr,t)}function $_(s,t){s.uniform3iv(this.addr,t)}function Y_(s,t){s.uniform4iv(this.addr,t)}function J_(s,t){s.uniform1uiv(this.addr,t)}function Z_(s,t){s.uniform2uiv(this.addr,t)}function K_(s,t){s.uniform3uiv(this.addr,t)}function j_(s,t){s.uniform4uiv(this.addr,t)}function Q_(s,t,e){let n=this.cache,i=t.length,r=jl(e,i);ke(n,r)||(s.uniform1iv(this.addr,r),He(n,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=Ql(Qf):o=jf;for(let a=0;a!==i;++a)e.setTexture2D(t[a]||o,r[a])}function tv(s,t,e){let n=this.cache,i=t.length,r=jl(e,i);ke(n,r)||(s.uniform1iv(this.addr,r),He(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||np,r[o])}function ev(s,t,e){let n=this.cache,i=t.length,r=jl(e,i);ke(n,r)||(s.uniform1iv(this.addr,r),He(n,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=Ql(tp):o=ip;for(let a=0;a!==i;++a)e.setTextureCube(t[a]||o,r[a])}function nv(s,t,e){let n=this.cache,i=t.length,r=jl(e,i);ke(n,r)||(s.uniform1iv(this.addr,r),He(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||ep,r[o])}function iv(s){switch(s){case 5126:return B_;case 35664:return z_;case 35665:return k_;case 35666:return H_;case 35674:return G_;case 35675:return V_;case 35676:return W_;case 5124:case 35670:return X_;case 35667:case 35671:return q_;case 35668:case 35672:return $_;case 35669:case 35673:return Y_;case 5125:return J_;case 36294:return Z_;case 36295:return K_;case 36296:return j_;case 35678:case 36198:case 36298:case 36306:case 35682:return Q_;case 35679:case 36299:case 36307:return tv;case 35680:case 36300:case 36308:case 36293:return ev;case 36289:case 36303:case 36311:case 36292:return nv}}var tu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=O_(e.type)}},eu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=iv(e.type)}},nu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},Kh=/(\w+)(\])?(\[|\.)?/g;function Ff(s,t){s.seq.push(t),s.map[t.id]=t}function sv(s,t,e){let n=s.name,i=n.length;for(Kh.lastIndex=0;;){let r=Kh.exec(n),o=Kh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Ff(e,c===void 0?new tu(a,s,t):new eu(a,s,t));break}else{let d=e.map[a];d===void 0&&(d=new nu(a),Ff(e,d)),e=d}}}var pr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);sv(a,l,this)}let i=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(o):r.push(o);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function Of(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var rv=37297,ov=0;function av(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Bf=new Qt;function lv(s){he._getMatrix(Bf,he.workingColorSpace,s);let t=`mat3( ${Bf.elements.map(e=>e.toFixed(4))} )`;switch(he.getTransfer(s)){case Hr:return[t,"LinearTransferOETF"];case ve:return[t,"sRGBTransferOETF"];default:return $t("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function zf(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+av(s.getShaderSource(t),a)}else return r}function cv(s,t){let e=lv(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var hv={[bh]:"Linear",[Sh]:"Reinhard",[wh]:"Cineon",[go]:"ACESFilmic",[Th]:"AgX",[Ah]:"Neutral",[Eh]:"Custom"};function uv(s,t){let e=hv[t];return e===void 0?($t("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Yl=new D;function dv(){he.getLuminanceCoefficients(Yl);let s=Yl.x.toFixed(4),t=Yl.y.toFixed(4),e=Yl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fv(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(To).join(`
`)}function pv(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function mv(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function To(s){return s!==""}function kf(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Hf(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var gv=/^[ \t]*#include +<([\w\d./]+)>/gm;function iu(s){return s.replace(gv,xv)}function xv(s,t){let e=ae[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return iu(e)}var _v=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gf(s){return s.replace(_v,vv)}function vv(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Vf(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var yv={[fs]:"SHADOWMAP_TYPE_PCF",[ur]:"SHADOWMAP_TYPE_VSM"};function Mv(s){return yv[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var bv={[Hi]:"ENVMAP_MODE_REFRACTION"};function Sv(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":bv[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var wv={[Mh]:"ENVMAP_BLENDING_MULTIPLY",[tf]:"ENVMAP_BLENDING_MIX",[ef]:"ENVMAP_BLENDING_ADD"};function Ev(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":wv[s.combine]||"ENVMAP_BLENDING_NONE"}function Tv(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Mv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Sv(e),d=Ev(e),u=fv(e),p=pv(r),f=i.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(To).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(To).join(`
`),m.length>0&&(m+=`
`)):(x=[Vf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(To).join(`
`),m=[Vf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ii?"#define TONE_MAPPING":"",e.toneMapping!==ii?ae.tonemapping_pars_fragment:"",e.toneMapping!==ii?uv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ae.colorspace_pars_fragment,cv("linearToOutputTexel",e.outputColorSpace),dv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(To).join(`
`)),o=iu(o),o=kf(o,e),o=Hf(o,e),a=iu(a),a=kf(a,e),a=Hf(a,e),o=Gf(o),a=Gf(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===kh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===kh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+x+o,b=g+m+a,y=Of(i,i.VERTEX_SHADER,v),w=Of(i,i.FRAGMENT_SHADER,b);i.attachShader(f,y),i.attachShader(f,w),e.index0AttributeName!==void 0?i.bindAttribLocation(f,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(f,0,"position"),i.linkProgram(f);function M(A){if(s.debug.checkShaderErrors){let R=i.getProgramInfoLog(f)||"",C=i.getShaderInfoLog(y)||"",I=i.getShaderInfoLog(w)||"",F=R.trim(),k=C.trim(),V=I.trim(),N=!0,X=!0;if(i.getProgramParameter(f,i.LINK_STATUS)===!1)if(N=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,f,y,w);else{let U=zf(i,y,"vertex"),W=zf(i,w,"fragment");qt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(f,i.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+F+`
`+U+`
`+W)}else F!==""?$t("WebGLProgram: Program Info Log:",F):(k===""||V==="")&&(X=!1);X&&(A.diagnostics={runnable:N,programLog:F,vertexShader:{log:k,prefix:x},fragmentShader:{log:V,prefix:m}})}i.deleteShader(y),i.deleteShader(w),_=new pr(i,f),S=mv(i,f)}let _;this.getUniforms=function(){return _===void 0&&M(this),_};let S;this.getAttributes=function(){return S===void 0&&M(this),S};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=i.getProgramParameter(f,rv)),L},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(f),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ov++,this.cacheKey=t,this.usedTimes=1,this.program=f,this.vertexShader=y,this.fragmentShader=w,this}var Av=0,su=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ru(t),e.set(t,n)),n}},ru=class{constructor(t){this.id=Av++,this.code=t,this.usedTimes=0}};function Rv(s){return s===Gi||s===So||s===wo}function Cv(s,t,e,n,i,r){let o=new Xr,a=new su,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return l.add(_),_===0?"uv":`uv${_}`}function f(_,S,L,A,R,C){let I=A.fog,F=R.geometry,k=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?A.environment:null,V=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,N=t.get(_.envMap||k,V),X=u[_.type],U=n.precision;_.precision!==null&&(U=n.getMaxPrecision(_.precision),U!==_.precision&&$t("WebGLProgram.getParameters:",_.precision,"not supported, using",U,"instead."));let W=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,j=W!==void 0?W.length:0,nt=0;F.morphAttributes.position!==void 0&&(nt=1),F.morphAttributes.normal!==void 0&&(nt=2),F.morphAttributes.color!==void 0&&(nt=3);let Rt,Z,ht,Mt;if(X){let wt=oi[X];Rt=wt.vertexShader,Z=wt.fragmentShader}else{Rt=_.vertexShader,Z=_.fragmentShader;let wt=a.getVertexShaderStage(_),re=a.getFragmentShaderStage(_);a.update(_,wt,re),ht=wt.id,Mt=re.id}let Dt=s.getRenderTarget(),ct=s.state.buffers.depth.getReversed(),Et=R.isInstancedMesh===!0,jt=R.isBatchedMesh===!0,It=!!_.map,Ht=!!_.matcap,Kt=!!N,it=Kt&&N.isPMREMTexture===!0,pt=!!_.aoMap,ft=!!_.lightMap,Ct=!!_.bumpMap&&_.wireframe===!1,H=!!_.normalMap,z=!!_.displacementMap,J=!!_.emissiveMap,ut=!!_.metalnessMap,Pt=!!_.roughnessMap,Ut=_.anisotropy>0,B=_.clearcoat>0,ie=_.diffuseRoughness>0,Jt=_.dispersion>0,me=_.retroreflectivity>0,dt=_.iridescence>0,Me=_.sheen>0,Gt=_.transmission>0,Xt=Ut&&!!_.anisotropyMap,P=B&&!!_.clearcoatMap,E=B&&!!_.clearcoatNormalMap,q=B&&!!_.clearcoatRoughnessMap,ot=ie&&!!_.diffuseRoughnessMap,st=dt&&!!_.iridescenceMap,gt=dt&&!!_.iridescenceThicknessMap,_t=Me&&!!_.sheenColorMap,tt=Me&&!!_.sheenRoughnessMap,et=!!_.specularMap,xt=!!_.specularColorMap,Nt=!!_.specularIntensityMap,O=Gt&&!!_.transmissionMap,Q=Gt&&!!_.thicknessMap,at=!!_.gradientMap,mt=!!_.alphaMap,bt=_.alphaTest>0,St=!!_.alphaHash,Yt=!!_.extensions,lt=ii;_.toneMapped&&(Dt===null||Dt.isXRRenderTarget===!0)&&(lt=s.toneMapping);let se=it?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,zt={shaderID:X,shaderType:_.type,shaderName:_.name,vertexShader:Rt,fragmentShader:Z,defines:_.defines,customVertexShaderID:ht,customFragmentShaderID:Mt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:U,batching:jt,batchingColor:jt&&R._colorsTexture!==null,instancing:Et,instancingColor:Et&&R.instanceColor!==null,instancingMorph:Et&&R.morphTexture!==null,outputColorSpace:Dt===null?s.outputColorSpace:Dt.isXRRenderTarget===!0?Dt.texture.colorSpace:he.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:It,matcap:Ht,envMap:Kt,envMapMode:Kt&&N.mapping,envMapPMREM:it,envMapMaxLod:it?se.length-1:null,envMapSize:it?se[0].width:null,aoMap:pt,lightMap:ft,bumpMap:Ct,normalMap:H,displacementMap:z,emissiveMap:J,normalMapObjectSpace:H&&_.normalMapType===rf,normalMapTangentSpace:H&&_.normalMapType===Wl,packedNormalMap:H&&_.normalMapType===Wl&&Rv(_.normalMap.format),metalnessMap:ut,roughnessMap:Pt,anisotropy:Ut,anisotropyMap:Xt,clearcoat:B,clearcoatMap:P,clearcoatNormalMap:E,clearcoatRoughnessMap:q,diffuseRoughness:ie,diffuseRoughnessMap:ot,dispersion:Jt,retroreflection:me,iridescence:dt,iridescenceMap:st,iridescenceThicknessMap:gt,sheen:Me,sheenColorMap:_t,sheenRoughnessMap:tt,specularMap:et,specularColorMap:xt,specularIntensityMap:Nt,transmission:Gt,transmissionMap:O,thicknessMap:Q,gradientMap:at,opaque:_.transparent===!1&&_.blending===dr&&_.alphaToCoverage===!1,alphaMap:mt,alphaTest:bt,alphaHash:St,combine:_.combine,mapUv:It&&p(_.map.channel),aoMapUv:pt&&p(_.aoMap.channel),lightMapUv:ft&&p(_.lightMap.channel),bumpMapUv:Ct&&p(_.bumpMap.channel),normalMapUv:H&&p(_.normalMap.channel),displacementMapUv:z&&p(_.displacementMap.channel),emissiveMapUv:J&&p(_.emissiveMap.channel),metalnessMapUv:ut&&p(_.metalnessMap.channel),roughnessMapUv:Pt&&p(_.roughnessMap.channel),anisotropyMapUv:Xt&&p(_.anisotropyMap.channel),clearcoatMapUv:P&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:E&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&p(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ot&&p(_.diffuseRoughnessMap.channel),iridescenceMapUv:st&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:gt&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:_t&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:tt&&p(_.sheenRoughnessMap.channel),specularMapUv:et&&p(_.specularMap.channel),specularColorMapUv:xt&&p(_.specularColorMap.channel),specularIntensityMapUv:Nt&&p(_.specularIntensityMap.channel),transmissionMapUv:O&&p(_.transmissionMap.channel),thicknessMapUv:Q&&p(_.thicknessMap.channel),alphaMapUv:mt&&p(_.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(H||Ut),vertexNormals:!!F.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!F.attributes.uv&&(It||mt),fog:!!I,useFog:_.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||F.attributes.normal===void 0&&H===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ct,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:nt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:C.filter(wt=>wt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&L.length>0,shadowMapType:s.shadowMap.type,toneMapping:lt,decodeVideoTexture:It&&_.map.isVideoTexture===!0&&he.getTransfer(_.map.colorSpace)===ve,decodeVideoTextureEmissive:J&&_.emissiveMap.isVideoTexture===!0&&he.getTransfer(_.emissiveMap.colorSpace)===ve,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ee,flipSided:_.side===Je,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Yt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Yt&&_.extensions.multiDraw===!0||jt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return zt.vertexUv1s=l.has(1),zt.vertexUv2s=l.has(2),zt.vertexUv3s=l.has(3),l.clear(),zt}function x(_){let S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(let L in _.defines)S.push(L),S.push(_.defines[L]);return _.isRawShaderMaterial===!1&&(m(S,_),g(S,_)),S.push(_.customProgramCacheKey),S.join()}function m(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function g(_,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function v(_){let S=u[_.type],L;if(S){let A=oi[S];L=wf.clone(A.uniforms)}else L=_.uniforms;return L}function b(_,S){let L=h.get(S);return L!==void 0?++L.usedTimes:(L=new Tv(s,S,_,i),c.push(L),h.set(S,L)),L}function y(_){if(--_.usedTimes===0){let S=c.indexOf(_);c[S]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function w(_){a.remove(_)}function M(){a.dispose()}return{getParameters:f,getProgramCacheKey:x,getUniforms:v,acquireProgram:b,releaseProgram:y,releaseShaderCache:w,programs:c,dispose:M}}function Iv(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Pv(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Wf(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Xf(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function a(u,p,f,x,m,g){let v=s[t];return v===void 0?(v={id:u.id,object:u,geometry:p,material:f,materialVariant:o(u),groupOrder:x,renderOrder:u.renderOrder,z:m,group:g},s[t]=v):(v.id=u.id,v.object=u,v.geometry=p,v.material=f,v.materialVariant=o(u),v.groupOrder=x,v.renderOrder=u.renderOrder,v.z=m,v.group=g),t++,v}function l(u,p,f,x,m,g,v){v.reversedDepth===!0&&(m=-m);let b=a(u,p,f,x,m,g);f.transmission>0?n.push(b):f.transparent===!0?i.push(b):e.push(b)}function c(u,p,f,x,m,g){let v=a(u,p,f,x,m,g);f.transmission>0?n.unshift(v):f.transparent===!0?i.unshift(v):e.unshift(v)}function h(u,p){e.length>1&&e.sort(u||Pv),n.length>1&&n.sort(p||Wf),i.length>1&&i.sort(p||Wf)}function d(){for(let u=t,p=s.length;u<p;u++){let f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:d,sort:h}}function Lv(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new Xf,s.set(n,[o])):i>=r.length?(o=new Xf,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function Dv(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new D,color:new kt};break;case"SpotLight":e={position:new D,direction:new D,color:new kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new kt,groundColor:new kt};break;case"RectAreaLight":e={color:new kt,position:new D,halfWidth:new D,halfHeight:new D};break}return s[t.id]=e,e}}}function Nv(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var Uv=0;function Fv(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Ov(s){let t=new Dv,e=Nv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new D,r=new ne,o=new ne;function a(c){let h=0,d=0,u=0,p=0,f=0,x=0,m=0,g=0,v=0,b=0,y=0,w=0,M=0,_=0,S=0,L=0;c.sort(Fv);for(let R=0,C=c.length;R<C;R++){let I=c[R],F=I.color,k=I.intensity,V=I.distance,N=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Gi?N=I.shadow.map.texture:N=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=F.r*k,d+=F.g*k,u+=F.b*k;else if(I.isSunLight){let X=t.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let U=I.shadow,W=e.get(I);W.shadowIntensity=U.intensity,W.shadowBias=U.bias,W.shadowNormalBias=U.normalBias,W.shadowRadius=U.radius,W.shadowMapSize.copy(U.mapSize).multiply(U.getFrameExtents()),n.sunShadow[f]=W,n.sunShadowMap[f]=N;let j=U.getViewportCount();for(let nt=0;nt<j;nt++)n.sunShadowMatrix[x+nt]=U.getMatrix(nt),n.sunShadowCascade[x+nt]=U._cascadeData[nt];x+=j,f++}n.sun[p]=X,p++}else if(I.isDirectionalLight){let X=t.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let U=I.shadow,W=e.get(I);W.shadowIntensity=U.intensity,W.shadowBias=U.bias,W.shadowNormalBias=U.normalBias,W.shadowRadius=U.radius,W.shadowMapSize=U.mapSize,n.directionalShadow[m]=W,n.directionalShadowMap[m]=N,n.directionalShadowMatrix[m]=I.shadow.matrix,w++}n.directional[m]=X,m++}else if(I.isSpotLight){let X=t.get(I);X.position.setFromMatrixPosition(I.matrixWorld),X.color.copy(F).multiplyScalar(k),X.distance=V,X.coneCos=Math.cos(I.angle),X.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),X.decay=I.decay,n.spot[v]=X;let U=I.shadow;if(I.map&&(n.spotLightMap[S]=I.map,S++,U.updateMatrices(I),I.castShadow&&L++),n.spotLightMatrix[v]=U.matrix,I.castShadow){let W=e.get(I);W.shadowIntensity=U.intensity,W.shadowBias=U.bias,W.shadowNormalBias=U.normalBias,W.shadowRadius=U.radius,W.shadowMapSize=U.mapSize,n.spotShadow[v]=W,n.spotShadowMap[v]=N,_++}v++}else if(I.isRectAreaLight){let X=t.get(I);X.color.copy(F).multiplyScalar(k),X.halfWidth.set(I.width*.5,0,0),X.halfHeight.set(0,I.height*.5,0),n.rectArea[b]=X,b++}else if(I.isPointLight){let X=t.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),X.distance=I.distance,X.decay=I.decay,I.castShadow){let U=I.shadow,W=e.get(I);W.shadowIntensity=U.intensity,W.shadowBias=U.bias,W.shadowNormalBias=U.normalBias,W.shadowRadius=U.radius,W.shadowMapSize=U.mapSize,W.shadowCameraNear=U.camera.near,W.shadowCameraFar=U.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=N,n.pointShadowMatrix[g]=I.shadow.matrix,M++}n.point[g]=X,g++}else if(I.isHemisphereLight){let X=t.get(I);X.skyColor.copy(I.color).multiplyScalar(k),X.groundColor.copy(I.groundColor).multiplyScalar(k),n.hemi[y]=X,y++}}b>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Tt.LTC_FLOAT_1,n.rectAreaLTC2=Tt.LTC_FLOAT_2):(n.rectAreaLTC1=Tt.LTC_HALF_1,n.rectAreaLTC2=Tt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let A=n.hash;(A.sunLength!==p||A.directionalLength!==m||A.pointLength!==g||A.spotLength!==v||A.rectAreaLength!==b||A.hemiLength!==y||A.numSunShadows!==f||A.numDirectionalShadows!==w||A.numPointShadows!==M||A.numSpotShadows!==_||A.numSpotMaps!==S)&&(n.sun.length=p,n.directional.length=m,n.spot.length=v,n.rectArea.length=b,n.point.length=g,n.hemi.length=y,n.sunShadow.length=f,n.sunShadowMap.length=f,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+S-L,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=L,A.sunLength=p,A.directionalLength=m,A.pointLength=g,A.spotLength=v,A.rectAreaLength=b,A.hemiLength=y,A.numSunShadows=f,A.numDirectionalShadows=w,A.numPointShadows=M,A.numSpotShadows=_,A.numSpotMaps=S,n.version=Uv++)}function l(c,h){let d=0,u=0,p=0,f=0,x=0,m=0,g=h.matrixWorldInverse;for(let v=0,b=c.length;v<b;v++){let y=c[v];if(y.isSunLight){let w=n.sun[d];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(g),d++}else if(y.isDirectionalLight){let w=n.directional[u];w.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(g),u++}else if(y.isSpotLight){let w=n.spot[f];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(g),f++}else if(y.isRectAreaLight){let w=n.rectArea[x];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),x++}else if(y.isPointLight){let w=n.point[p];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),p++}else if(y.isHemisphereLight){let w=n.hemi[m];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function qf(s){let t=new Ov(s),e=[],n=[],i=[];function r(d){h.camera=d,e.length=0,n.length=0,i.length=0}function o(d){d.isLightProbeGrid?i.push(d):e.push(d)}function a(d){n.push(d)}function l(){t.setup(e),i.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Bv(s){let t=new WeakMap;function e(i,r=0){let o=t.get(i),a;return o===void 0?(a=new qf(s),t.set(i,[a])):r>=o.length?(a=new qf(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var zv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,kv=`uniform sampler2D shadow_pass;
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
}`,Hv=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],Gv=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],$f=new ne,Eo=new D,jh=new D;function Vv(s,t,e){let n=new Ui,i=new rt,r=new rt,o=new xe,a=new Wa,l=new Xa,c={},h=e.maxTextureSize,d={[ni]:Je,[Je]:ni,[Ee]:Ee},u=new dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:zv,fragmentShader:kv}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let f=new pe;f.setAttribute("position",new we(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ue(f,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fs;let g=this.type;this.render=function(M,_,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===Ud&&($t("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=fs);let L=s.getRenderTarget(),A=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),C=s.state;C.setBlending(ps),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let I=g!==this.type;I&&_.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(k=>k.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,k=M.length;F<k;F++){let V=M[F],N=V.shadow;if(N===void 0){$t("WebGLShadowMap:",V,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;i.copy(N.mapSize);let X=N.getFrameExtents();i.multiply(X),r.copy(N.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/X.x),i.x=r.x*X.x,N.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/X.y),i.y=r.y*X.y,N.mapSize.y=r.y));let U=s.state.buffers.depth.getReversed();if(N.camera._reversedDepth=U,N.map===null||I===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===ur){if(V.isPointLight){$t("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new yn(i.x,i.y,{format:Gi,type:Gn,minFilter:$e,magFilter:$e,generateMipmaps:!1}),N.map.texture.name=V.name+".shadowMap",N.map.depthTexture=new xi(i.x,i.y,ln),N.map.depthTexture.name=V.name+".shadowMapDepth",N.map.depthTexture.format=jn,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=Pe,N.map.depthTexture.magFilter=Pe}else V.isPointLight?(N.map=new Ao(i.x),N.map.depthTexture=new Kr(i.x,Hn)):(N.map=new yn(i.x,i.y),N.map.depthTexture=new xi(i.x,i.y,Hn)),N.map.depthTexture.name=V.name+".shadowMap",N.map.depthTexture.format=jn,this.type===fs?(N.map.depthTexture.compareFunction=U?Oh:Fh,N.map.depthTexture.minFilter=$e,N.map.depthTexture.magFilter=$e):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=Pe,N.map.depthTexture.magFilter=Pe);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==i.x||N.map.height!==i.y)&&N.map.setSize(i.x,i.y);let W=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();V.isPointLight!==!0&&N.updateMatrices(V,S);let j=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:S.layers;for(let nt=0;nt<W;nt++){let Rt=N.getCamera(nt);if(V.isPointLight){let Z=N.camera,ht=N.matrix,Mt=V.distance||Z.far;Mt!==Z.far&&(Z.far=Mt,Z.updateProjectionMatrix()),Eo.setFromMatrixPosition(V.matrixWorld),Z.position.copy(Eo),jh.copy(Z.position),jh.add(Hv[nt]),Z.up.copy(Gv[nt]),Z.lookAt(jh),Z.updateMatrixWorld(),ht.makeTranslation(-Eo.x,-Eo.y,-Eo.z),$f.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),N._frustum.setFromProjectionMatrix($f,Z.coordinateSystem,Z.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)s.setRenderTarget(N.map,nt),s.clear();else{nt===0&&(s.setRenderTarget(N.map),s.clear());let Z=N.getViewport(nt);o.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),C.viewport(o)}n=N.getFrustum(nt),y(_,S,Rt,V,j,this.type)}N.isPointLightShadow!==!0&&this.type===ur&&v(N,S),N.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(L,A,R)};function v(M,_){let S=t.update(x);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null?M.mapPass=new yn(i.x,i.y,{format:Gi,type:Gn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),u.uniforms.shadow_pass.value=M.map.depthTexture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,s.setRenderTarget(M.mapPass),s.clear(),s.renderBufferDirect(_,null,S,u,x,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value.set(M.map.width,M.map.height),p.uniforms.radius.value=M.radius,s.setRenderTarget(M.map),s.clear(),s.renderBufferDirect(_,null,S,p,x,null)}function b(M,_,S,L){let A=null,R=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(R!==void 0)A=R;else if(A=S.isPointLight===!0?l:a,s.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let C=A.uuid,I=_.uuid,F=c[C];F===void 0&&(F={},c[C]=F);let k=F[I];k===void 0&&(k=A.clone(),F[I]=k,_.addEventListener("dispose",w)),A=k}if(A.visible=_.visible,A.wireframe=_.wireframe,L===ur?A.side=_.shadowSide!==null?_.shadowSide:_.side:A.side=_.shadowSide!==null?_.shadowSide:d[_.side],A.alphaMap=_.alphaMap,A.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,A.map=_.map,A.clipShadows=_.clipShadows,A.clippingPlanes=_.clippingPlanes,A.clipIntersection=_.clipIntersection,A.displacementMap=_.displacementMap,A.displacementScale=_.displacementScale,A.displacementBias=_.displacementBias,A.wireframeLinewidth=_.wireframeLinewidth,A.linewidth=_.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let C=s.properties.get(A);C.light=S}return A}function y(M,_,S,L,A,R){if(M.visible===!1)return;if(M.layers.test(A)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&R===ur)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);let F=t.update(M),k=M.material;if(Array.isArray(k)){let V=F.groups;for(let N=0,X=V.length;N<X;N++){let U=V[N],W=k[U.materialIndex];if(W&&W.visible){let j=b(M,W,L,R);M.onBeforeShadow(s,M,_,S,F,j,U),s.renderBufferDirect(S,null,F,j,M,U),M.onAfterShadow(s,M,_,S,F,j,U)}}}else if(k.visible){let V=b(M,k,L,R);M.onBeforeShadow(s,M,_,S,F,V,null),s.renderBufferDirect(S,null,F,V,M,null),M.onAfterShadow(s,M,_,S,F,V,null)}}let I=M.children;for(let F=0,k=I.length;F<k;F++)y(I[F],_,S,L,A,R)}function w(M){M.target.removeEventListener("dispose",w);for(let S in c){let L=c[S],A=M.target.uuid;A in L&&(L[A].dispose(),delete L[A])}}}function Wv(s,t){function e(){let O=!1,Q=new xe,at=null,mt=new xe(0,0,0,0);return{setMask:function(bt){at!==bt&&!O&&(s.colorMask(bt,bt,bt,bt),at=bt)},setLocked:function(bt){O=bt},setClear:function(bt,St,Yt,lt,se){se===!0&&(bt*=lt,St*=lt,Yt*=lt),Q.set(bt,St,Yt,lt),mt.equals(Q)===!1&&(s.clearColor(bt,St,Yt,lt),mt.copy(Q))},reset:function(){O=!1,at=null,mt.set(-1,0,0,0)}}}function n(){let O=!1,Q=!1,at=null,mt=null,bt=null;return{setReversed:function(St){if(Q!==St){let Yt=t.get("EXT_clip_control");St?Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.ZERO_TO_ONE_EXT):Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.NEGATIVE_ONE_TO_ONE_EXT),Q=St;let lt=bt;bt=null,this.setClear(lt)}},getReversed:function(){return Q},setTest:function(St){St?ct(s.DEPTH_TEST):Et(s.DEPTH_TEST)},setMask:function(St){at!==St&&!O&&(s.depthMask(St),at=St)},setFunc:function(St){if(Q&&(St=mf[St]),mt!==St){switch(St){case ya:s.depthFunc(s.NEVER);break;case Ma:s.depthFunc(s.ALWAYS);break;case ba:s.depthFunc(s.LESS);break;case Js:s.depthFunc(s.LEQUAL);break;case Sa:s.depthFunc(s.EQUAL);break;case wa:s.depthFunc(s.GEQUAL);break;case Ea:s.depthFunc(s.GREATER);break;case Ta:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}mt=St}},setLocked:function(St){O=St},setClear:function(St){bt!==St&&(bt=St,Q&&(St=1-St),s.clearDepth(St))},reset:function(){O=!1,at=null,mt=null,bt=null,Q=!1}}}function i(){let O=!1,Q=null,at=null,mt=null,bt=null,St=null,Yt=null,lt=null,se=null;return{setTest:function(zt){O||(zt?ct(s.STENCIL_TEST):Et(s.STENCIL_TEST))},setMask:function(zt){Q!==zt&&!O&&(s.stencilMask(zt),Q=zt)},setFunc:function(zt,wt,re){(at!==zt||mt!==wt||bt!==re)&&(s.stencilFunc(zt,wt,re),at=zt,mt=wt,bt=re)},setOp:function(zt,wt,re){(St!==zt||Yt!==wt||lt!==re)&&(s.stencilOp(zt,wt,re),St=zt,Yt=wt,lt=re)},setLocked:function(zt){O=zt},setClear:function(zt){se!==zt&&(s.clearStencil(zt),se=zt)},reset:function(){O=!1,Q=null,at=null,mt=null,bt=null,St=null,Yt=null,lt=null,se=null}}}let r=new e,o=new n,a=new i,l={},c=new WeakMap,h={},d={},u={},p=new WeakMap,f=[],x=null,m=!1,g=null,v=null,b=null,y=null,w=null,M=null,_=null,S=new kt(0,0,0),L=0,A=!1,R=null,C=null,I=null,F=null,k=null,V=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,X=0,U=s.getParameter(s.VERSION);U.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(U)[1]),N=X>=1):U.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),N=X>=2);let W=null,j={},nt=s.getParameter(s.SCISSOR_BOX),Rt=s.getParameter(s.VIEWPORT),Z=new xe().fromArray(nt),ht=new xe().fromArray(Rt);function Mt(O,Q,at,mt){let bt=new Uint8Array(4),St=s.createTexture();s.bindTexture(O,St),s.texParameteri(O,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(O,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Yt=0;Yt<at;Yt++)O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY?s.texImage3D(Q,0,s.RGBA,1,1,mt,0,s.RGBA,s.UNSIGNED_BYTE,bt):s.texImage2D(Q+Yt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,bt);return St}let Dt={};Dt[s.TEXTURE_2D]=Mt(s.TEXTURE_2D,s.TEXTURE_2D,1),Dt[s.TEXTURE_CUBE_MAP]=Mt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Dt[s.TEXTURE_2D_ARRAY]=Mt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Dt[s.TEXTURE_3D]=Mt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ct(s.DEPTH_TEST),o.setFunc(Js),H(!1),z(mh),ct(s.CULL_FACE),ft(ps);function ct(O){h[O]!==!0&&(s.enable(O),h[O]=!0)}function Et(O){h[O]!==!1&&(s.disable(O),h[O]=!1)}function jt(O,Q){return O===s.FRAMEBUFFER?u[s.DRAW_FRAMEBUFFER]===Q&&u[s.READ_FRAMEBUFFER]===Q?!1:(s.bindFramebuffer(s.FRAMEBUFFER,Q),u[s.DRAW_FRAMEBUFFER]=Q,u[s.READ_FRAMEBUFFER]=Q,!0):u[O]===Q?!1:(s.bindFramebuffer(O,Q),u[O]=Q,!0)}function It(O){return O===s.FRAMEBUFFER&&(O=s.DRAW_FRAMEBUFFER),u[O]||null}function Ht(O,Q){let at=f,mt=!1;if(O){at=p.get(Q),at===void 0&&(at=[],p.set(Q,at));let bt=O.textures;if(at.length!==bt.length||at[0]!==s.COLOR_ATTACHMENT0){for(let St=0,Yt=bt.length;St<Yt;St++)at[St]=s.COLOR_ATTACHMENT0+St;at.length=bt.length,mt=!0}}else at[0]!==s.BACK&&(at[0]=s.BACK,mt=!0);mt&&s.drawBuffers(at)}function Kt(O){return x!==O?(s.useProgram(O),x=O,!0):!1}let it={[ms]:s.FUNC_ADD,[Od]:s.FUNC_SUBTRACT,[Bd]:s.FUNC_REVERSE_SUBTRACT};it[zd]=s.MIN,it[kd]=s.MAX;let pt={[Hd]:s.ZERO,[Gd]:s.ONE,[Vd]:s.SRC_COLOR,[vh]:s.SRC_ALPHA,[Jd]:s.SRC_ALPHA_SATURATE,[$d]:s.DST_COLOR,[Xd]:s.DST_ALPHA,[Wd]:s.ONE_MINUS_SRC_COLOR,[yh]:s.ONE_MINUS_SRC_ALPHA,[Yd]:s.ONE_MINUS_DST_COLOR,[qd]:s.ONE_MINUS_DST_ALPHA,[Zd]:s.CONSTANT_COLOR,[Kd]:s.ONE_MINUS_CONSTANT_COLOR,[jd]:s.CONSTANT_ALPHA,[Qd]:s.ONE_MINUS_CONSTANT_ALPHA};function ft(O,Q,at,mt,bt,St,Yt,lt,se,zt){if(O===ps){m===!0&&(Et(s.BLEND),m=!1);return}if(m===!1&&(ct(s.BLEND),m=!0),O!==Fd){if(O!==g||zt!==A){if((v!==ms||w!==ms)&&(s.blendEquation(s.FUNC_ADD),v=ms,w=ms),zt)switch(O){case dr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case gh:s.blendFunc(s.ONE,s.ONE);break;case xh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case _h:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:qt("WebGLState: Invalid blending: ",O);break}else switch(O){case dr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case gh:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case xh:qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case _h:qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qt("WebGLState: Invalid blending: ",O);break}b=null,y=null,M=null,_=null,S.set(0,0,0),L=0,g=O,A=zt}return}bt=bt||Q,St=St||at,Yt=Yt||mt,(Q!==v||bt!==w)&&(s.blendEquationSeparate(it[Q],it[bt]),v=Q,w=bt),(at!==b||mt!==y||St!==M||Yt!==_)&&(s.blendFuncSeparate(pt[at],pt[mt],pt[St],pt[Yt]),b=at,y=mt,M=St,_=Yt),(lt.equals(S)===!1||se!==L)&&(s.blendColor(lt.r,lt.g,lt.b,se),S.copy(lt),L=se),g=O,A=!1}function Ct(O,Q){O.side===Ee?Et(s.CULL_FACE):ct(s.CULL_FACE);let at=O.side===Je;Q&&(at=!at),H(at),O.blending===dr&&O.transparent===!1?ft(ps):ft(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let mt=O.stencilWrite;a.setTest(mt),mt&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),ut(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?ct(s.SAMPLE_ALPHA_TO_COVERAGE):Et(s.SAMPLE_ALPHA_TO_COVERAGE)}function H(O){R!==O&&(O?s.frontFace(s.CW):s.frontFace(s.CCW),R=O)}function z(O){O!==Dd?(ct(s.CULL_FACE),O!==C&&(O===mh?s.cullFace(s.BACK):O===Nd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Et(s.CULL_FACE),C=O}function J(O){O!==I&&(N&&s.lineWidth(O),I=O)}function ut(O,Q,at){O?(ct(s.POLYGON_OFFSET_FILL),(F!==Q||k!==at)&&(F=Q,k=at,o.getReversed()&&(Q=-Q,at=-at),s.polygonOffset(Q,at))):Et(s.POLYGON_OFFSET_FILL)}function Pt(O){O?ct(s.SCISSOR_TEST):Et(s.SCISSOR_TEST)}function Ut(O){O===void 0&&(O=s.TEXTURE0+V-1),W!==O&&(s.activeTexture(O),W=O)}function B(O,Q,at){at===void 0&&(W===null?at=s.TEXTURE0+V-1:at=W);let mt=j[at];mt===void 0&&(mt={type:void 0,texture:void 0},j[at]=mt),(mt.type!==O||mt.texture!==Q)&&(W!==at&&(s.activeTexture(at),W=at),s.bindTexture(O,Q||Dt[O]),mt.type=O,mt.texture=Q)}function ie(){let O=j[W];O!==void 0&&O.type!==void 0&&(s.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Jt(){try{s.compressedTexImage2D(...arguments)}catch(O){qt("WebGLState:",O)}}function me(){try{s.compressedTexImage3D(...arguments)}catch(O){qt("WebGLState:",O)}}function dt(){try{s.texSubImage2D(...arguments)}catch(O){qt("WebGLState:",O)}}function Me(){try{s.texSubImage3D(...arguments)}catch(O){qt("WebGLState:",O)}}function Gt(){try{s.compressedTexSubImage2D(...arguments)}catch(O){qt("WebGLState:",O)}}function Xt(){try{s.compressedTexSubImage3D(...arguments)}catch(O){qt("WebGLState:",O)}}function P(){try{s.texStorage2D(...arguments)}catch(O){qt("WebGLState:",O)}}function E(){try{s.texStorage3D(...arguments)}catch(O){qt("WebGLState:",O)}}function q(){try{s.texImage2D(...arguments)}catch(O){qt("WebGLState:",O)}}function ot(){try{s.texImage3D(...arguments)}catch(O){qt("WebGLState:",O)}}function st(O){return d[O]!==void 0?d[O]:s.getParameter(O)}function gt(O,Q){d[O]!==Q&&(s.pixelStorei(O,Q),d[O]=Q)}function _t(O){Z.equals(O)===!1&&(s.scissor(O.x,O.y,O.z,O.w),Z.copy(O))}function tt(O){ht.equals(O)===!1&&(s.viewport(O.x,O.y,O.z,O.w),ht.copy(O))}function et(O,Q){let at=c.get(Q);at===void 0&&(at=new WeakMap,c.set(Q,at));let mt=at.get(O);mt===void 0&&(mt=s.getUniformBlockIndex(Q,O.name),s.uniformBlockBinding(Q,mt,mt),at.set(O,mt))}function xt(O,Q,at){let bt=c.get(Q).get(O);l[bt]!==at&&(s.bindBufferBase(s.UNIFORM_BUFFER,bt,at),l[bt]=at)}function Nt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},d={},W=null,j={},u={},l={},p=new WeakMap,f=[],x=null,m=!1,g=null,v=null,b=null,y=null,w=null,M=null,_=null,S=new kt(0,0,0),L=0,A=!1,R=null,C=null,I=null,F=null,k=null,Z.set(0,0,s.canvas.width,s.canvas.height),ht.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ct,disable:Et,bindFramebuffer:jt,getBoundFramebuffer:It,drawBuffers:Ht,useProgram:Kt,setBlending:ft,setMaterial:Ct,setFlipSided:H,setCullFace:z,setLineWidth:J,setPolygonOffset:ut,setScissorTest:Pt,activeTexture:Ut,bindTexture:B,unbindTexture:ie,compressedTexImage2D:Jt,compressedTexImage3D:me,texImage2D:q,texImage3D:ot,pixelStorei:gt,getParameter:st,updateUBOMapping:et,uniformBlockBinding:xt,texStorage2D:P,texStorage3D:E,texSubImage2D:dt,texSubImage3D:Me,compressedTexSubImage2D:Gt,compressedTexSubImage3D:Xt,scissor:_t,viewport:tt,reset:Nt}}function Xv(s,t,e,n,i,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new rt,h=new WeakMap,d=new Set,u,p=new WeakMap,f=new Set,x=new FinalizationRegistry(P=>f.delete(P)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,E){return m?new OffscreenCanvas(P,E):Gr("canvas")}function v(P,E,q){let ot=1,st=Xt(P);if((st.width>q||st.height>q)&&(ot=q/Math.max(st.width,st.height)),ot<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let gt=Math.floor(ot*st.width),_t=Math.floor(ot*st.height);u===void 0&&(u=g(gt,_t));let tt=E?g(gt,_t):u;return tt.width=gt,tt.height=_t,tt.getContext("2d").drawImage(P,0,0,gt,_t),$t("WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+gt+"x"+_t+")."),tt}else return"data"in P&&$t("WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),P;return P}function b(P){return P.type===ln&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function y(P){s.generateMipmap(P)}function w(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function M(P,E,q,ot,st,gt=!1){if(P!==null){if(s[P]!==void 0)return s[P];$t("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let _t;ot&&(_t=t.get("EXT_texture_norm16"),_t||$t("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let tt=E;if(E===s.RED&&(q===s.FLOAT&&(tt=s.R32F),q===s.HALF_FLOAT&&(tt=s.R16F),q===s.UNSIGNED_BYTE&&(tt=s.R8),q===s.UNSIGNED_SHORT&&_t&&(tt=_t.R16_EXT),q===s.SHORT&&_t&&(tt=_t.R16_SNORM_EXT)),E===s.RED_INTEGER&&(q===s.UNSIGNED_BYTE&&(tt=s.R8UI),q===s.UNSIGNED_SHORT&&(tt=s.R16UI),q===s.UNSIGNED_INT&&(tt=s.R32UI),q===s.BYTE&&(tt=s.R8I),q===s.SHORT&&(tt=s.R16I),q===s.INT&&(tt=s.R32I)),E===s.RG&&(q===s.FLOAT&&(tt=s.RG32F),q===s.HALF_FLOAT&&(tt=s.RG16F),q===s.UNSIGNED_BYTE&&(tt=s.RG8),q===s.UNSIGNED_SHORT&&_t&&(tt=_t.RG16_EXT),q===s.SHORT&&_t&&(tt=_t.RG16_SNORM_EXT)),E===s.RG_INTEGER&&(q===s.UNSIGNED_BYTE&&(tt=s.RG8UI),q===s.UNSIGNED_SHORT&&(tt=s.RG16UI),q===s.UNSIGNED_INT&&(tt=s.RG32UI),q===s.BYTE&&(tt=s.RG8I),q===s.SHORT&&(tt=s.RG16I),q===s.INT&&(tt=s.RG32I)),E===s.RGB_INTEGER&&(q===s.UNSIGNED_BYTE&&(tt=s.RGB8UI),q===s.UNSIGNED_SHORT&&(tt=s.RGB16UI),q===s.UNSIGNED_INT&&(tt=s.RGB32UI),q===s.BYTE&&(tt=s.RGB8I),q===s.SHORT&&(tt=s.RGB16I),q===s.INT&&(tt=s.RGB32I)),E===s.RGBA_INTEGER&&(q===s.UNSIGNED_BYTE&&(tt=s.RGBA8UI),q===s.UNSIGNED_SHORT&&(tt=s.RGBA16UI),q===s.UNSIGNED_INT&&(tt=s.RGBA32UI),q===s.BYTE&&(tt=s.RGBA8I),q===s.SHORT&&(tt=s.RGBA16I),q===s.INT&&(tt=s.RGBA32I)),E===s.RGB&&(q===s.UNSIGNED_SHORT&&_t&&(tt=_t.RGB16_EXT),q===s.SHORT&&_t&&(tt=_t.RGB16_SNORM_EXT),q===s.UNSIGNED_INT_5_9_9_9_REV&&(tt=s.RGB9_E5),q===s.UNSIGNED_INT_10F_11F_11F_REV&&(tt=s.R11F_G11F_B10F)),E===s.RGBA){let et=gt?Hr:he.getTransfer(st);q===s.FLOAT&&(tt=s.RGBA32F),q===s.HALF_FLOAT&&(tt=s.RGBA16F),q===s.UNSIGNED_BYTE&&(tt=et===ve?s.SRGB8_ALPHA8:s.RGBA8),q===s.UNSIGNED_SHORT&&_t&&(tt=_t.RGBA16_EXT),q===s.SHORT&&_t&&(tt=_t.RGBA16_SNORM_EXT),q===s.UNSIGNED_SHORT_4_4_4_4&&(tt=s.RGBA4),q===s.UNSIGNED_SHORT_5_5_5_1&&(tt=s.RGB5_A1)}return(tt===s.R16F||tt===s.R32F||tt===s.RG16F||tt===s.RG32F||tt===s.RGBA16F||tt===s.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function _(P,E){let q;return P?E===null||E===Hn||E===gs?q=s.DEPTH24_STENCIL8:E===ln?q=s.DEPTH32F_STENCIL8:E===fr&&(q=s.DEPTH24_STENCIL8,$t("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Hn||E===gs?q=s.DEPTH_COMPONENT24:E===ln?q=s.DEPTH_COMPONENT32F:E===fr&&(q=s.DEPTH_COMPONENT16),q}function S(P,E){return b(P)===!0||P.isFramebufferTexture&&P.minFilter!==Pe&&P.minFilter!==$e?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function L(P){let E=new WeakRef(P);n.get(P).__ref=E,f.add(E),x.register(P,E,E)}function A(P){let E=n.get(P).__ref;E!==void 0&&(f.delete(E),x.unregister(E))}function R(P){I(P.target)}function C(P){F(P.target)}function I(P){P.removeEventListener("dispose",R),A(P),V(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&d.delete(P)}function F(P){P.removeEventListener("dispose",C),A(P),X(P)}function k(){for(let P of f){let E=P.deref();E!==void 0&&(E.isRenderTarget===!0?F(E):I(E))}f.clear(),d.clear()}function V(P){let E=n.get(P);if(E.__webglInit===void 0)return;let q=P.source,ot=p.get(q);if(ot){let st=ot[E.__cacheKey];st.usedTimes--,st.usedTimes===0&&N(P),Object.keys(ot).length===0&&p.delete(q)}n.remove(P)}function N(P){let E=n.get(P);s.deleteTexture(E.__webglTexture);let q=P.source,ot=p.get(q);delete ot[E.__cacheKey],o.memory.textures--}function X(P){let E=n.get(P);E.__depthDisposeCallback&&E.__depthDisposeCallback();let q=P.depthTexture;if(q&&q.renderTarget===P&&I(q),P.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(E.__webglFramebuffer[st]))for(let gt=0;gt<E.__webglFramebuffer[st].length;gt++)s.deleteFramebuffer(E.__webglFramebuffer[st][gt]);else s.deleteFramebuffer(E.__webglFramebuffer[st]);E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer[st])}else{if(Array.isArray(E.__webglFramebuffer))for(let st=0;st<E.__webglFramebuffer.length;st++)s.deleteFramebuffer(E.__webglFramebuffer[st]);else s.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&s.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let st=0;st<E.__webglColorRenderbuffer.length;st++)E.__webglColorRenderbuffer[st]&&s.deleteRenderbuffer(E.__webglColorRenderbuffer[st]);E.__webglDepthRenderbuffer&&s.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let ot=P.textures;for(let st=0,gt=ot.length;st<gt;st++){let _t=n.get(ot[st]);_t.__webglTexture&&(s.deleteTexture(_t.__webglTexture),o.memory.textures--),n.remove(ot[st])}n.remove(P)}let U=0;function W(){U=0}function j(){return U}function nt(P){U=P}function Rt(){let P=U;return P>=i.maxTextures&&$t("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+i.maxTextures),U+=1,P}function Z(P){let E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.mipmapsAutoUpdate),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function ht(P,E){let q=n.get(P);if(P.isVideoTexture&&Me(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&q.__version!==P.version){let ot=P.image;if(ot===null)$t("WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)$t("WebGLRenderer: Texture marked for update but image is incomplete");else{ft(q,P,E);return}}else P.isExternalTexture&&(q.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,q.__webglTexture,s.TEXTURE0+E)}function Mt(P,E){let q=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){ft(q,P,E);return}else P.isExternalTexture&&(q.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,q.__webglTexture,s.TEXTURE0+E)}function Dt(P,E){let q=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){ft(q,P,E);return}e.bindTexture(s.TEXTURE_3D,q.__webglTexture,s.TEXTURE0+E)}function ct(P,E){let q=n.get(P);if(P.version>0&&q.__version!==P.version){Ct(q,P,E);return}e.bindTexture(s.TEXTURE_CUBE_MAP,q.__webglTexture,s.TEXTURE0+E)}let Et={[Kn]:s.REPEAT,[Jn]:s.CLAMP_TO_EDGE,[Aa]:s.MIRRORED_REPEAT},jt={[Pe]:s.NEAREST,[ol]:s.NEAREST_MIPMAP_NEAREST,[Ch]:s.NEAREST_MIPMAP_LINEAR,[$e]:s.LINEAR,[nf]:s.LINEAR_MIPMAP_NEAREST,[vi]:s.LINEAR_MIPMAP_LINEAR},It={[af]:s.NEVER,[Bh]:s.ALWAYS,[lf]:s.LESS,[Fh]:s.LEQUAL,[cf]:s.EQUAL,[Oh]:s.GEQUAL,[hf]:s.GREATER,[uf]:s.NOTEQUAL};function Ht(P,E){let q=E.magFilter,ot=E.minFilter;if(E.type===ln&&E.format!==jn&&E.format!==si&&t.has("OES_texture_float_linear")===!1&&((q!==Pe||ot!==Pe&&ot!==ol)&&Cn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),q=Pe,ot=ot!==Pe&&ot!==$e&&E.mipmaps.length>0?ol:Pe),s.texParameteri(P,s.TEXTURE_WRAP_S,Et[E.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,Et[E.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,Et[E.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,jt[q]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,jt[ot]),E.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,It[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Pe||E.minFilter!==Ch&&E.minFilter!==vi||E.type===ln&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let st=t.get("EXT_texture_filter_anisotropic");s.texParameterf(P,st.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Kt(P,E){let q=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",R),L(E));let ot=E.source,st=p.get(ot);st===void 0&&(st={},p.set(ot,st));let gt=Z(E);if(gt!==P.__cacheKey){st[gt]===void 0&&(st[gt]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,q=!0),st[gt].usedTimes++;let _t=st[P.__cacheKey];_t!==void 0&&(st[P.__cacheKey].usedTimes--,_t.usedTimes===0&&N(E)),P.__cacheKey=gt,P.__webglTexture=st[gt].texture}return q}function it(P,E,q){return Math.floor(Math.floor(P/q)/E)}function pt(P,E,q,ot){let gt=P.updateRanges;if(gt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,E.width,E.height,q,ot,E.data);else{gt.sort((Nt,O)=>Nt.start-O.start);let _t=0;for(let Nt=1;Nt<gt.length;Nt++){let O=gt[_t],Q=gt[Nt],at=O.start+O.count,mt=it(Q.start,E.width,4),bt=it(O.start,E.width,4);Q.start<=at+1&&mt===bt&&it(Q.start+Q.count-1,E.width,4)===mt?O.count=Math.max(O.count,Q.start+Q.count-O.start):(++_t,gt[_t]=Q)}gt.length=_t+1;let tt=e.getParameter(s.UNPACK_ROW_LENGTH),et=e.getParameter(s.UNPACK_SKIP_PIXELS),xt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,E.width);for(let Nt=0,O=gt.length;Nt<O;Nt++){let Q=gt[Nt],at=Math.floor(Q.start/4),mt=Math.ceil(Q.count/4),bt=at%E.width,St=Math.floor(at/E.width),Yt=mt,lt=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,bt),e.pixelStorei(s.UNPACK_SKIP_ROWS,St),e.texSubImage2D(s.TEXTURE_2D,0,bt,St,Yt,lt,q,ot,E.data)}P.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,tt),e.pixelStorei(s.UNPACK_SKIP_PIXELS,et),e.pixelStorei(s.UNPACK_SKIP_ROWS,xt)}}function ft(P,E,q){let ot=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ot=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ot=s.TEXTURE_3D);let st=Kt(P,E),gt=E.source;e.bindTexture(ot,P.__webglTexture,s.TEXTURE0+q);let _t=n.get(gt);if(gt.version!==_t.__version||st===!0){if(e.activeTexture(s.TEXTURE0+q),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let lt=he.getPrimaries(he.workingColorSpace),se=E.colorSpace===yi?null:he.getPrimaries(E.colorSpace),zt=E.colorSpace===yi||lt===se?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt)}e.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment);let et=v(E.image,!1,i.maxTextureSize);et=Gt(E,et);let xt=r.convert(E.format,E.colorSpace),Nt=r.convert(E.type),O=M(E.internalFormat,xt,Nt,E.normalized,E.colorSpace,E.isVideoTexture);Ht(ot,E);let Q,at=E.mipmaps,mt=E.isVideoTexture!==!0,bt=_t.__version===void 0||st===!0,St=gt.dataReady,Yt=S(E,et);if(E.isDepthTexture)O=_(E.format===si,E.type),bt&&(mt?e.texStorage2D(s.TEXTURE_2D,1,O,et.width,et.height):e.texImage2D(s.TEXTURE_2D,0,O,et.width,et.height,0,xt,Nt,null));else if(E.isDataTexture)if(at.length>0){mt&&bt&&e.texStorage2D(s.TEXTURE_2D,Yt,O,at[0].width,at[0].height);for(let lt=0,se=at.length;lt<se;lt++)Q=at[lt],mt?St&&e.texSubImage2D(s.TEXTURE_2D,lt,0,0,Q.width,Q.height,xt,Nt,Q.data):e.texImage2D(s.TEXTURE_2D,lt,O,Q.width,Q.height,0,xt,Nt,Q.data);E.generateMipmaps=!1}else mt?(bt&&e.texStorage2D(s.TEXTURE_2D,Yt,O,et.width,et.height),St&&pt(E,et,xt,Nt)):e.texImage2D(s.TEXTURE_2D,0,O,et.width,et.height,0,xt,Nt,et.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){mt&&bt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Yt,O,at[0].width,at[0].height,et.depth);for(let lt=0,se=at.length;lt<se;lt++)if(Q=at[lt],E.format!==Vn)if(xt!==null)if(mt){if(St)if(E.layerUpdates.size>0){let zt=Xh(Q.width,Q.height,E.format,E.type);for(let wt of E.layerUpdates){let re=Q.data.subarray(wt*zt/Q.data.BYTES_PER_ELEMENT,(wt+1)*zt/Q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,lt,0,0,wt,Q.width,Q.height,1,xt,re)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,lt,0,0,0,Q.width,Q.height,et.depth,xt,Q.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,lt,O,Q.width,Q.height,et.depth,0,Q.data,0,0);else $t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else mt?St&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,lt,0,0,0,Q.width,Q.height,et.depth,xt,Nt,Q.data):e.texImage3D(s.TEXTURE_2D_ARRAY,lt,O,Q.width,Q.height,et.depth,0,xt,Nt,Q.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{mt&&bt&&e.texStorage2D(s.TEXTURE_2D,Yt,O,at[0].width,at[0].height);for(let lt=0,se=at.length;lt<se;lt++)Q=at[lt],E.format!==Vn?xt!==null?mt?St&&e.compressedTexSubImage2D(s.TEXTURE_2D,lt,0,0,Q.width,Q.height,xt,Q.data):e.compressedTexImage2D(s.TEXTURE_2D,lt,O,Q.width,Q.height,0,Q.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):mt?St&&e.texSubImage2D(s.TEXTURE_2D,lt,0,0,Q.width,Q.height,xt,Nt,Q.data):e.texImage2D(s.TEXTURE_2D,lt,O,Q.width,Q.height,0,xt,Nt,Q.data)}else if(E.isDataArrayTexture)if(mt){if(bt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Yt,O,et.width,et.height,et.depth),St)if(E.layerUpdates.size>0){let lt=Xh(et.width,et.height,E.format,E.type);for(let se of E.layerUpdates){let zt=et.data.subarray(se*lt/et.data.BYTES_PER_ELEMENT,(se+1)*lt/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,se,et.width,et.height,1,xt,Nt,zt)}E.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,xt,Nt,et.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,O,et.width,et.height,et.depth,0,xt,Nt,et.data);else if(E.isData3DTexture)mt?(bt&&e.texStorage3D(s.TEXTURE_3D,Yt,O,et.width,et.height,et.depth),St&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,xt,Nt,et.data)):e.texImage3D(s.TEXTURE_3D,0,O,et.width,et.height,et.depth,0,xt,Nt,et.data);else if(E.isFramebufferTexture){if(bt)if(mt)e.texStorage2D(s.TEXTURE_2D,Yt,O,et.width,et.height);else{let lt=et.width,se=et.height;for(let zt=0;zt<Yt;zt++)e.texImage2D(s.TEXTURE_2D,zt,O,lt,se,0,xt,Nt,null),lt>>=1,se>>=1}}else if(E.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let lt=s.canvas;if(lt.getAttribute("content")!=="drawable"&&lt.setAttribute("content","drawable"),et.hasAttribute("drawable")||et.setAttribute("drawable",""),et.parentNode!==lt){lt.appendChild(et),d.add(E),lt.onpaint=re=>{let Ue=re.changedElements;for(let Dn of d)Ue.includes(Dn.image)&&(Dn.needsUpdate=!0)},lt.requestPaint();return}let se;try{se=lt.getElementImageDefaultSize(et)}catch(re){if(re.name!=="InvalidStateError")throw re;lt.requestPaint();return}let zt=Math.ceil(se.width),wt=Math.ceil(se.height);if(zt===0||wt===0)return;(bt||P.__width!==zt||P.__height!==wt)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,zt,wt,0,s.RGBA,s.UNSIGNED_BYTE,null),P.__width=zt,P.__height=wt),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,et,{width:zt,height:wt}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(at.length>0){if(mt&&bt){let lt=Xt(at[0]);e.texStorage2D(s.TEXTURE_2D,Yt,O,lt.width,lt.height)}for(let lt=0,se=at.length;lt<se;lt++)Q=at[lt],mt?St&&e.texSubImage2D(s.TEXTURE_2D,lt,0,0,xt,Nt,Q):e.texImage2D(s.TEXTURE_2D,lt,O,xt,Nt,Q);E.generateMipmaps=!1}else if(mt){if(bt){let lt=Xt(et);e.texStorage2D(s.TEXTURE_2D,Yt,O,lt.width,lt.height)}St&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,xt,Nt,et)}else e.texImage2D(s.TEXTURE_2D,0,O,xt,Nt,et);b(E)&&E.mipmapsAutoUpdate===!0&&y(ot),_t.__version=gt.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function Ct(P,E,q){if(E.image.length!==6)return;let ot=Kt(P,E),st=E.source;e.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+q);let gt=n.get(st);if(st.version!==gt.__version||ot===!0){e.activeTexture(s.TEXTURE0+q);let _t=he.getPrimaries(he.workingColorSpace),tt=E.colorSpace===yi?null:he.getPrimaries(E.colorSpace),et=E.colorSpace===yi||_t===tt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let xt=E.isCompressedTexture||E.image[0].isCompressedTexture,Nt=E.image[0]&&E.image[0].isDataTexture,O=[];for(let wt=0;wt<6;wt++)!xt&&!Nt?O[wt]=v(E.image[wt],!0,i.maxCubemapSize):O[wt]=Nt?E.image[wt].image:E.image[wt],O[wt]=Gt(E,O[wt]);let Q=O[0],at=r.convert(E.format,E.colorSpace),mt=r.convert(E.type),bt=M(E.internalFormat,at,mt,E.normalized,E.colorSpace),St=E.isVideoTexture!==!0,Yt=gt.__version===void 0||ot===!0,lt=st.dataReady,se=S(E,Q);Ht(s.TEXTURE_CUBE_MAP,E);let zt;if(E.isDepthTexture){if(bt=_(E.format===si,E.type),Yt)if(St)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,bt,Q.width,Q.height);else for(let wt=0;wt<6;wt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,bt,Q.width,Q.height,0,at,mt,null)}else if(xt){St&&Yt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,se,bt,Q.width,Q.height);for(let wt=0;wt<6;wt++){zt=O[wt].mipmaps;for(let re=0;re<zt.length;re++){let Ue=zt[re];E.format!==Vn?at!==null?St?lt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,re,0,0,Ue.width,Ue.height,at,Ue.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,re,bt,Ue.width,Ue.height,0,Ue.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):St?lt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,re,0,0,Ue.width,Ue.height,at,mt,Ue.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,re,bt,Ue.width,Ue.height,0,at,mt,Ue.data)}}}else{if(zt=E.mipmaps,St&&Yt){zt.length>0&&se++;let wt=Xt(O[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,se,bt,wt.width,wt.height)}for(let wt=0;wt<6;wt++)if(Nt){St?lt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,O[wt].width,O[wt].height,at,mt,O[wt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,bt,O[wt].width,O[wt].height,0,at,mt,O[wt].data);for(let re=0;re<zt.length;re++){let Dn=zt[re].image[wt].image;St?lt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,re+1,0,0,Dn.width,Dn.height,at,mt,Dn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,re+1,bt,Dn.width,Dn.height,0,at,mt,Dn.data)}}else{St?lt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,at,mt,O[wt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,bt,at,mt,O[wt]);for(let re=0;re<zt.length;re++){let Ue=zt[re];St?lt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,re+1,0,0,at,mt,Ue.image[wt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,re+1,bt,at,mt,Ue.image[wt])}}}b(E)&&E.mipmapsAutoUpdate===!0&&y(s.TEXTURE_CUBE_MAP),gt.__version=st.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function H(P,E,q,ot,st,gt){let _t=r.convert(q.format,q.colorSpace),tt=r.convert(q.type),et=M(q.internalFormat,_t,tt,q.normalized,q.colorSpace),xt=n.get(E),Nt=n.get(q);if(Nt.__renderTarget=E,!xt.__hasExternalTextures){let O=Math.max(1,E.width>>gt),Q=Math.max(1,E.height>>gt);st===s.TEXTURE_3D||st===s.TEXTURE_2D_ARRAY?e.texImage3D(st,gt,et,O,Q,E.depth,0,_t,tt,null):e.texImage2D(st,gt,et,O,Q,0,_t,tt,null)}e.bindFramebuffer(s.FRAMEBUFFER,P),dt(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ot,st,Nt.__webglTexture,0,me(E)):(st===s.TEXTURE_2D||st>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ot,st,Nt.__webglTexture,gt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function z(P,E,q){if(s.bindRenderbuffer(s.RENDERBUFFER,P),E.depthBuffer){let ot=E.depthTexture,st=ot&&ot.isDepthTexture?ot.type:null,gt=_(E.stencilBuffer,st),_t=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;dt(E)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,me(E),gt,E.width,E.height):q?s.renderbufferStorageMultisample(s.RENDERBUFFER,me(E),gt,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,gt,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,_t,s.RENDERBUFFER,P)}else{let ot=E.textures;for(let st=0;st<ot.length;st++){let gt=ot[st],_t=r.convert(gt.format,gt.colorSpace),tt=r.convert(gt.type),et=M(gt.internalFormat,_t,tt,gt.normalized,gt.colorSpace);dt(E)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,me(E),et,E.width,E.height):q?s.renderbufferStorageMultisample(s.RENDERBUFFER,me(E),et,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,et,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function J(P,E,q){let ot=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let st=n.get(E.depthTexture);st.__renderTarget=E;let gt=ot?E.depthTexture.image[0]:E.depthTexture.image;(!st.__webglTexture||gt.width!==E.width||gt.height!==E.height)&&(gt.width=E.width,gt.height=E.height,E.depthTexture.needsUpdate=!0),ot?ct(E.depthTexture,0):ht(E.depthTexture,0);let _t=st.__webglTexture,tt=me(E),et=ot?s.TEXTURE_CUBE_MAP_POSITIVE_X+q:s.TEXTURE_2D,xt=E.depthTexture.format===si?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(E.depthTexture.format===jn)dt(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,xt,et,_t,0,tt):s.framebufferTexture2D(s.FRAMEBUFFER,xt,et,_t,0);else if(E.depthTexture.format===si)dt(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,xt,et,_t,0,tt):s.framebufferTexture2D(s.FRAMEBUFFER,xt,et,_t,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ut(P){let E=n.get(P),q=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){let ot=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ot){let st=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ot.removeEventListener("dispose",st)};ot.addEventListener("dispose",st),E.__depthDisposeCallback=st}E.__boundDepthTexture=ot}if(P.depthTexture&&!E.__autoAllocateDepthBuffer)if(q)for(let ot=0;ot<6;ot++)J(E.__webglFramebuffer[ot],P,ot);else P.texture.mipmaps.length>0?J(E.__webglFramebuffer[0],P,0):J(E.__webglFramebuffer,P,0);else if(q){E.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[ot]),E.__webglDepthbuffer[ot]===void 0)E.__webglDepthbuffer[ot]=s.createRenderbuffer(),z(E.__webglDepthbuffer[ot],P,!1);else{let st=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,gt=E.__webglDepthbuffer[ot];s.bindRenderbuffer(s.RENDERBUFFER,gt),s.framebufferRenderbuffer(s.FRAMEBUFFER,st,s.RENDERBUFFER,gt)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=s.createRenderbuffer(),z(E.__webglDepthbuffer,P,!1);else{let st=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,gt=E.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,gt),s.framebufferRenderbuffer(s.FRAMEBUFFER,st,s.RENDERBUFFER,gt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Pt(P,E,q){let ot=n.get(P);E!==void 0&&H(ot.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),q!==void 0&&ut(P)}function Ut(P){let E=P.texture,q=n.get(P),ot=n.get(E);P.addEventListener("dispose",C),L(P);let st=P.textures,gt=P.isWebGLCubeRenderTarget===!0,_t=st.length>1;if(_t||(ot.__webglTexture===void 0&&(ot.__webglTexture=s.createTexture()),ot.__version=E.version,o.memory.textures++),gt){q.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(E.mipmaps.length>0){q.__webglFramebuffer[tt]=[];for(let et=0;et<E.mipmaps.length;et++)q.__webglFramebuffer[tt][et]=s.createFramebuffer()}else q.__webglFramebuffer[tt]=s.createFramebuffer()}else{if(E.mipmaps.length>0){q.__webglFramebuffer=[];for(let tt=0;tt<E.mipmaps.length;tt++)q.__webglFramebuffer[tt]=s.createFramebuffer()}else q.__webglFramebuffer=s.createFramebuffer();if(_t)for(let tt=0,et=st.length;tt<et;tt++){let xt=n.get(st[tt]);xt.__webglTexture===void 0&&(xt.__webglTexture=s.createTexture(),o.memory.textures++)}if(P.samples>0&&dt(P)===!1){q.__webglMultisampledFramebuffer=s.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let tt=0;tt<st.length;tt++){let et=st[tt];q.__webglColorRenderbuffer[tt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,q.__webglColorRenderbuffer[tt]);let xt=r.convert(et.format,et.colorSpace),Nt=r.convert(et.type),O=M(et.internalFormat,xt,Nt,et.normalized,et.colorSpace,P.isXRRenderTarget===!0),Q=me(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,Q,O,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+tt,s.RENDERBUFFER,q.__webglColorRenderbuffer[tt])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(q.__webglDepthRenderbuffer=s.createRenderbuffer(),z(q.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(gt){e.bindTexture(s.TEXTURE_CUBE_MAP,ot.__webglTexture),Ht(s.TEXTURE_CUBE_MAP,E);for(let tt=0;tt<6;tt++)if(E.mipmaps.length>0)for(let et=0;et<E.mipmaps.length;et++)H(q.__webglFramebuffer[tt][et],P,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,et);else H(q.__webglFramebuffer[tt],P,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);b(E)?y(s.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(_t){for(let tt=0,et=st.length;tt<et;tt++){let xt=st[tt],Nt=n.get(xt),O=s.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(O=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(O,Nt.__webglTexture),Ht(O,xt),H(q.__webglFramebuffer,P,xt,s.COLOR_ATTACHMENT0+tt,O,0),b(xt)&&y(O)}e.unbindTexture()}else{let tt=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(tt=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(tt,ot.__webglTexture),Ht(tt,E),E.mipmaps.length>0)for(let et=0;et<E.mipmaps.length;et++)H(q.__webglFramebuffer[et],P,E,s.COLOR_ATTACHMENT0,tt,et);else H(q.__webglFramebuffer,P,E,s.COLOR_ATTACHMENT0,tt,0);b(E)?y(tt):E.mipmaps.length>0&&s.texParameteri(tt,s.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&ut(P)}function B(P){let E=P.textures;for(let q=0,ot=E.length;q<ot;q++){let st=E[q];if(b(st)&&st.mipmapsAutoUpdate===!0){let gt=w(P),_t=n.get(st).__webglTexture;e.bindTexture(gt,_t),y(gt),e.unbindTexture()}}}let ie=[];function Jt(P){if(P.samples>0){if(dt(P)===!1){let E=P.textures,q=P.width,ot=P.height,st=s.COLOR_BUFFER_BIT,gt=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,_t=n.get(P),tt=E.length>1;if(tt)for(let xt=0;xt<E.length;xt++)e.bindFramebuffer(s.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,_t.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,_t.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let xt=0;xt<E.length;xt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(st|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(st|=s.STENCIL_BUFFER_BIT)),tt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,_t.__webglColorRenderbuffer[xt]);let Nt=n.get(E[xt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Nt,0)}s.blitFramebuffer(0,0,q,ot,0,0,q,ot,st,s.NEAREST),l===!0&&(ie.length=0,ie.push(s.COLOR_ATTACHMENT0+xt),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&ie.push(gt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ie))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),tt)for(let xt=0;xt<E.length;xt++){e.bindFramebuffer(s.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.RENDERBUFFER,_t.__webglColorRenderbuffer[xt]);let Nt=n.get(E[xt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,_t.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.TEXTURE_2D,Nt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let E=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[E])}}}function me(P){return Math.min(i.maxSamples,P.samples)}function dt(P){let E=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Me(P){let E=o.render.frame;h.get(P)!==E&&(h.set(P,E),P.update())}function Gt(P,E){let q=P.colorSpace,ot=P.format,st=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||q!==kr&&q!==yi&&(he.getTransfer(q)===ve?(ot!==Vn||st!==fn)&&$t("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qt("WebGLTextures: Unsupported texture color space:",q)),E}function Xt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=Rt,this.resetTextureUnits=W,this.getTextureUnits=j,this.setTextureUnits=nt,this.setTexture2D=ht,this.setTexture2DArray=Mt,this.setTexture3D=Dt,this.setTextureCube=ct,this.rebindTextures=Pt,this.setupRenderTarget=Ut,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=Jt,this.setupDepthRenderbuffer=ut,this.setupFrameBufferTexture=H,this.useMultisampledRTT=dt,this.dispose=k}function qv(s,t){function e(n,i=yi){let r,o=he.getTransfer(i);if(n===fn)return s.UNSIGNED_BYTE;if(n===ll)return s.UNSIGNED_SHORT_4_4_4_4;if(n===cl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Lh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Dh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ih)return s.BYTE;if(n===Ph)return s.SHORT;if(n===fr)return s.UNSIGNED_SHORT;if(n===al)return s.INT;if(n===Hn)return s.UNSIGNED_INT;if(n===ln)return s.FLOAT;if(n===Gn)return s.HALF_FLOAT;if(n===Nh)return s.ALPHA;if(n===Uh)return s.RGB;if(n===Vn)return s.RGBA;if(n===jn)return s.DEPTH_COMPONENT;if(n===si)return s.DEPTH_STENCIL;if(n===hl)return s.RED;if(n===ul)return s.RED_INTEGER;if(n===Gi)return s.RG;if(n===dl)return s.RG_INTEGER;if(n===fl)return s.RGBA_INTEGER;if(n===vo||n===yo||n===Mo||n===bo)if(o===ve)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===vo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===vo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===yo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Mo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===bo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===pl||n===ml||n===gl||n===xl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===pl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ml)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===gl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===xl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===_l||n===vl||n===yl||n===Ml||n===bl||n===So||n===Sl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===_l||n===vl)return o===ve?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===yl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ml)return r.COMPRESSED_R11_EAC;if(n===bl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===So)return r.COMPRESSED_RG11_EAC;if(n===Sl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===wl||n===El||n===Tl||n===Al||n===Rl||n===Cl||n===Il||n===Pl||n===Ll||n===Dl||n===Nl||n===Ul||n===Fl||n===Ol)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===wl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===El)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Tl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Al)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Rl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Cl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Il)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Pl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ll)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Dl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Nl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ul)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Fl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ol)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Bl||n===zl||n===kl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Bl)return o===ve?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===zl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===kl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Hl||n===Gl||n===wo||n===Vl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Hl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Gl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===wo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Vl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===gs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var $v=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Yv=`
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

}`,ou=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new jr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new dn({vertexShader:$v,fragmentShader:Yv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ue(new un(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},au=class extends Qn{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,p=null,f=null,x=typeof XRWebGLBinding<"u",m=new ou,g={},v=e.getContextAttributes(),b=null,y=null,w=[],M=[],_=new rt,S=null,L=null,A=new qe;A.viewport=new xe;let R=new qe;R.viewport=new xe;let C=[A,R],I=new sl,F=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ht=w[Z];return ht===void 0&&(ht=new Qs,w[Z]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function(Z){let ht=w[Z];return ht===void 0&&(ht=new Qs,w[Z]=ht),ht.getGripSpace()},this.getHand=function(Z){let ht=w[Z];return ht===void 0&&(ht=new Qs,w[Z]=ht),ht.getHandSpace()};function V(Z){let ht=M.indexOf(Z.inputSource);if(ht===-1)return;let Mt=w[ht];Mt!==void 0&&(Mt.update(Z.inputSource,Z.frame,c||o),Mt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function N(){i.removeEventListener("select",V),i.removeEventListener("selectstart",V),i.removeEventListener("selectend",V),i.removeEventListener("squeeze",V),i.removeEventListener("squeezestart",V),i.removeEventListener("squeezeend",V),i.removeEventListener("end",N),i.removeEventListener("inputsourceschange",X);for(let Z=0;Z<w.length;Z++){let ht=M[Z];ht!==null&&(M[Z]=null,w[Z].disconnect(ht))}F=null,k=null,m.reset();for(let Z in g)delete g[Z];if(t.setRenderTarget(b),p=null,u=null,d=null,i=null,y=null,Rt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(_.width,_.height,!1),L!==null){let Z=L.camera;Z.fov=L.fov,Z.zoom=L.zoom,Z.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&$t("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&$t("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(i,e)),d},this.getFrame=function(){return f},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(b=t.getRenderTarget(),i.addEventListener("select",V),i.addEventListener("selectstart",V),i.addEventListener("selectend",V),i.addEventListener("squeeze",V),i.addEventListener("squeezestart",V),i.addEventListener("squeezeend",V),i.addEventListener("end",N),i.addEventListener("inputsourceschange",X),v.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Mt=null,Dt=null,ct=null;v.depth&&(ct=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Mt=v.stencil?si:jn,Dt=v.stencil?gs:Hn);let Et={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Et),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new yn(u.textureWidth,u.textureHeight,{format:Vn,type:fn,depthTexture:new xi(u.textureWidth,u.textureHeight,Dt,void 0,void 0,void 0,void 0,void 0,void 0,Mt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Mt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,e,Mt),i.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new yn(p.framebufferWidth,p.framebufferHeight,{format:Vn,type:fn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Rt.setContext(i),Rt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function X(Z){for(let ht=0;ht<Z.removed.length;ht++){let Mt=Z.removed[ht],Dt=M.indexOf(Mt);Dt>=0&&(M[Dt]=null,w[Dt].disconnect(Mt))}for(let ht=0;ht<Z.added.length;ht++){let Mt=Z.added[ht],Dt=M.indexOf(Mt);if(Dt===-1){for(let Et=0;Et<w.length;Et++)if(Et>=M.length){M.push(Mt),Dt=Et;break}else if(M[Et]===null){M[Et]=Mt,Dt=Et;break}if(Dt===-1)break}let ct=w[Dt];ct&&ct.connect(Mt)}}function U(Z,ht){ht===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ht.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let ht=Z.near,Mt=Z.far;m.texture!==null&&(m.depthNear>0&&(ht=m.depthNear),m.depthFar>0&&(Mt=m.depthFar)),I.near=R.near=A.near=ht,I.far=R.far=A.far=Mt,(F!==I.near||k!==I.far)&&(i.updateRenderState({depthNear:I.near,depthFar:I.far}),F=I.near,k=I.far),I.layers.mask=Z.layers.mask|6,A.layers.mask=I.layers.mask&-5,R.layers.mask=I.layers.mask&-3;let Dt=Z.parent,ct=I.cameras;U(I,Dt);for(let Et=0;Et<ct.length;Et++)U(ct[Et],Dt);I.projectionMatrix.copy(A.projectionMatrix),I.projectionMatrixInverse.copy(A.projectionMatrixInverse),L===null&&Z.isPerspectiveCamera&&(L={camera:Z,fov:Z.fov,zoom:Z.zoom}),W(Z,I,Dt)};function W(Z,ht,Mt){Mt===null?Z.matrix.copy(ht.matrixWorld):(Z.matrix.copy(Mt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ht.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ht.projectionMatrix),Z.projectionMatrixInverse.copy(ht.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Ca*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(Z){l=Z,u!==null&&(u.fixedFoveation=Z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(Z){return g[Z]};let j=null;function nt(Z,ht){if(h=ht.getViewerPose(c||o),f=ht,h!==null){let Mt=h.views;p!==null&&(t.setRenderTargetFramebuffer(y,p.framebuffer),t.setRenderTarget(y));let Dt=!1;Mt.length!==I.cameras.length&&(I.cameras.length=0,Dt=!0);for(let It=0;It<Mt.length;It++){let Ht=Mt[It],Kt=null;if(p!==null)Kt=p.getViewport(Ht);else{let pt=d.getViewSubImage(u,Ht);Kt=pt.viewport,It===0&&(t.setRenderTargetTextures(y,pt.colorTexture,pt.depthStencilTexture),t.setRenderTarget(y))}let it=C[It];it===void 0&&(it=new qe,it.layers.enable(It),it.viewport=new xe,C[It]=it),it.matrix.fromArray(Ht.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(Ht.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(Kt.x,Kt.y,Kt.width,Kt.height),It===0&&(I.matrix.copy(it.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Dt===!0&&I.cameras.push(it)}let ct=i.enabledFeatures;if(ct&&ct.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let It=d.getDepthInformation(Mt[0]);It&&It.isValid&&It.texture&&m.init(It,i.renderState)}if(ct&&ct.includes("camera-access")&&x){t.state.unbindTexture(),d=n.getBinding();for(let It=0;It<Mt.length;It++){let Ht=Mt[It].camera;if(Ht){let Kt=g[Ht];Kt||(Kt=new jr,g[Ht]=Kt);let it=d.getCameraImage(Ht);Kt.sourceTexture=it}}}}for(let Mt=0;Mt<w.length;Mt++){let Dt=M[Mt],ct=w[Mt];Dt!==null&&ct!==void 0&&ct.update(Dt,ht,c||o)}j&&j(Z,ht),ht.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ht}),f=null}let Rt=new Yf;Rt.setAnimationLoop(nt),this.setAnimationLoop=function(Z){j=Z},this.dispose=function(){}}},Jv=new ne,sp=new Qt;sp.set(-1,0,0,0,1,0,0,0,1);function Zv(s,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Gh(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,v,b,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&p(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),f(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,v,b):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Je&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Je&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=t.get(g),b=v.envMap,y=v.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(Jv.makeRotationFromEuler(y)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(sp),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,b){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=b*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function p(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Je&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function f(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let v=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Kv(s,t,e,n){let i={},r={};function o(v,b){let y=b.program;n.uniformBlockBinding(v,y,i[v.id])}function a(v,b){let y=i[v.id];y===void 0&&(f(v),y=l(v),i[v.id]=y,v.addEventListener("dispose",m));let w=b.program;n.updateUBOMapping(v,w);let M=t.render.frame;r[v.id]!==M&&(c(v),r[v.id]=M)}function l(v){let b=s.createBuffer(),y=v.__size,w=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,b),s.bufferData(s.UNIFORM_BUFFER,y,w),s.bindBuffer(s.UNIFORM_BUFFER,null),b}function c(v){let b=i[v.id],y=v.uniforms,w=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let M=0,_=y.length;M<_;M++){let S=y[M];if(Array.isArray(S))for(let L=0,A=S.length;L<A;L++)h(S[L],M,L,w);else h(S,M,0,w)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(v,b,y,w){if(u(v,b,y,w)===!0){let M=v.__offset,_=v.value;if(Array.isArray(_)){let S=0;for(let L=0;L<_.length;L++){let A=_[L],R=x(A,!0);d(A,v.__data,S),S+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,M,v.__data)}}function d(v,b,y){typeof v=="number"||typeof v=="boolean"?b[y]=v:v.isMatrix3?(b[y]=v.elements[0],b[y+1]=v.elements[1],b[y+2]=v.elements[2],b[y+3]=0,b[y+4]=v.elements[3],b[y+5]=v.elements[4],b[y+6]=v.elements[5],b[y+7]=0,b[y+8]=v.elements[6],b[y+9]=v.elements[7],b[y+10]=v.elements[8],b[y+11]=0):ArrayBuffer.isView(v)?b.set(v.subarray(0,b.length-y),y):v.toArray(b,y)}function u(v,b,y,w){let M=v.value,_=b+"_"+y;if(Array.isArray(M)){w[_]===void 0&&(w[_]=[]);let S=w[_],L=!1;for(let A=0;A<M.length;A++)p(M[A],S,A)===!0&&(L=!0);return L}return p(M,w,_)}function p(v,b,y){if(b[y]===void 0)return typeof v=="number"||typeof v=="boolean"?b[y]=v:ArrayBuffer.isView(v)?b[y]=v.slice():b[y]=v.clone(),!0;{let w=b[y];if(typeof v=="number"||typeof v=="boolean"){if(w!==v)return b[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(w.equals(v)===!1)return w.copy(v),!0}}return!1}function f(v){let b=v.uniforms,y=0,w=16;for(let _=0,S=b.length;_<S;_++){let L=Array.isArray(b[_])?b[_]:[b[_]];for(let A=0,R=L.length;A<R;A++){let C=L[A],I=Array.isArray(C.value)?C.value:[C.value],F=Array.isArray(b[_])||Array.isArray(C.value),k=y;for(let N=0,X=I.length;N<X;N++){let U=I[N],W=x(U,F),j=y%w,nt=j%W.boundary,Rt=j+nt;y+=nt,Rt!==0&&w-Rt<W.storage&&(y+=w-Rt),N===0&&(k=y),y+=W.storage}let V=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new V((y-k)/Float32Array.BYTES_PER_ELEMENT),C.__offset=k}}let M=y%w;return M>0&&(y+=w-M),v.__size=y,v.__cache={},this}function x(v,b){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?$t("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):$t("WebGLRenderer: Unsupported uniform value type.",v),b===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(v){let b=v.target;b.removeEventListener("dispose",m),s.deleteBuffer(i[b.id]),delete i[b.id],delete r[b.id]}function g(){for(let v in i)s.deleteBuffer(i[v]);i={},r={}}return{bind:o,update:a,dispose:g}}var jv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ri=null;function Qv(){return ri===null&&(ri=new os(jv,16,16,Gi,Gn),ri.name="DFG_LUT",ri.minFilter=$e,ri.magFilter=$e,ri.wrapS=Jn,ri.wrapT=Jn,ri.generateMipmaps=!1,ri.needsUpdate=!0),ri}var Kl=class{constructor(t={}){let{canvas:e=df(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:p=fn}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let x=p,m=new Set([fl,dl,ul]),g=new Set([fn,Hn,fr,gs,ll,cl]),v=new Uint32Array(4),b=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,M=null,_=[],S=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,R=!1,C=null,I=null,F=null,k=null;this._outputColorSpace=on;let V=0,N=0,X=null,U=-1,W=null,j=new xe,nt=new xe,Rt=null,Z=new kt(0),ht=0,Mt=e.width,Dt=e.height,ct=1,Et=null,jt=null,It=new xe(0,0,Mt,Dt),Ht=new xe(0,0,Mt,Dt),Kt=!1,it=new Ui,pt=new Da,ft=!1,Ct=!1,H=new ne,z=new D,J=new xe,ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pt=!1;function Ut(){return X===null?ct:1}let B=n;function ie(T,G){return e.getContext(T,G)}let Jt,me,dt,Me,Gt,Xt,P,E,q,ot,st,gt,_t,tt,et,xt,Nt,O,Q,at,mt,bt,St;try{let T={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",se,!1),e.addEventListener("webglcontextrestored",zt,!1),e.addEventListener("webglcontextcreationerror",wt,!1),B===null){let G="webgl2";if(B=ie(G,T),B===null)throw ie(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Yt()}catch(T){throw e.removeEventListener("webglcontextlost",se,!1),e.removeEventListener("webglcontextrestored",zt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),qt("WebGLRenderer: "+T.message),T}function Yt(){Jt=new h_(B),Jt.init(),mt=new qv(B,Jt),me=new Qx(B,Jt,t,mt),dt=new Wv(B,Jt),me.reversedDepthBuffer&&u&&dt.buffers.depth.setReversed(!0),I=B.createFramebuffer(),F=B.createFramebuffer(),k=B.createFramebuffer(),Me=new f_(B),Gt=new Iv,Xt=new Xv(B,Jt,dt,Gt,me,mt,Me),P=new c_(A),E=new d0(B),bt=new Kx(B,E),q=new u_(B,E,Me,bt),ot=new m_(B,q,E,bt,Me),O=new p_(B,me,Xt),et=new t_(Gt),st=new Cv(A,P,Jt,me,bt,et),gt=new Zv(A,Gt),_t=new Lv,tt=new Bv(Jt),Nt=new Zx(A,P,dt,ot,f,l),xt=new Vv(A,ot,me),St=new Kv(B,Me,me,dt),Q=new jx(B,Jt,Me),at=new d_(B,Jt,Me),Me.programs=st.programs,A.capabilities=me,A.extensions=Jt,A.properties=Gt,A.renderLists=_t,A.shadowMap=xt,A.state=dt,A.info=Me}x!==fn&&(L=new x_(x,e.width,e.height,a,i,r));let lt=new au(A,B);this.xr=lt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let T=Jt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Jt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ct},this.setPixelRatio=function(T){T===void 0||T===ct||(ct=T,this.setSize(Mt,Dt,!1))},this.getSize=function(T){return T.set(Mt,Dt)},this.setSize=function(T,G,K=!0){if(lt.isPresenting){$t("WebGLRenderer: Can't change size while VR device is presenting.");return}Mt=T,Dt=G,e.width=Math.floor(T*ct),e.height=Math.floor(G*ct),K===!0&&(e.style.width=T+"px",e.style.height=G+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,T,G)},this.getDrawingBufferSize=function(T){return T.set(Mt*ct,Dt*ct).floor()},this.setDrawingBufferSize=function(T,G,K){Mt=T,Dt=G,ct=K,e.width=Math.floor(T*K),e.height=Math.floor(G*K),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,T,G)},this.setEffects=function(T){if(x===fn){qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let G=0;G<T.length;G++)if(T[G].isOutputPass===!0){$t("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(j)},this.getViewport=function(T){return T.copy(It)},this.setViewport=function(T,G,K,$){T.isVector4?It.set(T.x,T.y,T.z,T.w):It.set(T,G,K,$),dt.viewport(j.copy(It).multiplyScalar(Ut()).round())},this.getScissor=function(T){return T.copy(Ht)},this.setScissor=function(T,G,K,$){T.isVector4?Ht.set(T.x,T.y,T.z,T.w):Ht.set(T,G,K,$),dt.scissor(nt.copy(Ht).multiplyScalar(Ut()).round())},this.getScissorTest=function(){return Kt},this.setScissorTest=function(T){dt.setScissorTest(Kt=T)},this.setOpaqueSort=function(T){Et=T},this.setTransparentSort=function(T){jt=T},this.getClearColor=function(T){return T.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor(...arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha(...arguments)},this.clear=function(T=!0,G=!0,K=!0){let $=0;if(T){let Y=!1;if(X!==null){let vt=X.texture.format;Y=m.has(vt)}if(Y){let vt=X.texture.type,Ft=g.has(vt),yt=Nt.getClearColor(),At=Nt.getClearAlpha(),Vt=yt.r,Zt=yt.g,ce=yt.b;Ft?(v[0]=Vt,v[1]=Zt,v[2]=ce,v[3]=At,B.clearBufferuiv(B.COLOR,0,v)):(b[0]=Vt,b[1]=Zt,b[2]=ce,b[3]=At,B.clearBufferiv(B.COLOR,0,b))}else $|=B.COLOR_BUFFER_BIT}G&&($|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&($|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&B.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),C=T},this.dispose=function(){e.removeEventListener("webglcontextlost",se,!1),e.removeEventListener("webglcontextrestored",zt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),L!==null&&L.dispose(),Nt.dispose(),_t.dispose(),tt.dispose(),Xt.dispose(),Gt.dispose(),P.dispose(),ot.dispose(),q.dispose(),bt.dispose(),St.dispose(),st.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",Nu),lt.removeEventListener("sessionend",Uu),Zi.stop()};function se(T){T.preventDefault(),Vr("WebGLRenderer: Context Lost."),R=!0}function zt(){Vr("WebGLRenderer: Context Restored."),R=!1;let T=Me.autoReset,G=xt.enabled,K=xt.autoUpdate,$=xt.needsUpdate,Y=xt.type;Yt(),Me.autoReset=T,xt.enabled=G,xt.autoUpdate=K,xt.needsUpdate=$,xt.type=Y}function wt(T){qt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function re(T){let G=T.target;G.removeEventListener("dispose",re),Ue(G)}function Ue(T){Dn(T),Gt.remove(T)}function Dn(T){let G=Gt.get(T).programs;G!==void 0&&(G.forEach(function(K){st.releaseProgram(K)}),(T.isShaderMaterial||T.isNodeMaterial)&&st.releaseShaderCache(T))}this.renderBufferDirect=function(T,G,K,$,Y,vt){G===null&&(G=ut);let Ft=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,yt=$p(T,G,K,$,Y);dt.setMaterial($,Ft);let At=K.index,Vt=1;if($.wireframe===!0){if(At=q.getWireframeAttribute(K),At===void 0)return;Vt=2}let Zt=K.drawRange,ce=K.attributes.position,Bt=Zt.start*Vt,le=(Zt.start+Zt.count)*Vt;vt!==null&&(Bt=Math.max(Bt,vt.start*Vt),le=Math.min(le,(vt.start+vt.count)*Vt)),At!==null?(Bt=Math.max(Bt,0),le=Math.min(le,At.count)):ce!=null&&(Bt=Math.max(Bt,0),le=Math.min(le,ce.count));let De=le-Bt;if(De<0||De===1/0)return;bt.setup(Y,$,yt,K,At);let Se,be=Q;if(At!==null&&(Se=E.get(At),be=at,be.setIndex(Se)),Y.isMesh)$.wireframe===!0?(dt.setLineWidth($.wireframeLinewidth*Ut()),be.setMode(B.LINES)):be.setMode(B.TRIANGLES);else if(Y.isLine){let Ke=$.linewidth;Ke===void 0&&(Ke=1),dt.setLineWidth(Ke*Ut()),Y.isLineSegments?be.setMode(B.LINES):Y.isLineLoop?be.setMode(B.LINE_LOOP):be.setMode(B.LINE_STRIP)}else Y.isPoints?be.setMode(B.POINTS):Y.isSprite&&be.setMode(B.TRIANGLES);if(Y.isBatchedMesh)if(Jt.get("WEBGL_multi_draw"))be.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let Ke=Y._multiDrawStarts,Ot=Y._multiDrawCounts,sn=Y._multiDrawCount,_e=At?E.get(At).bytesPerElement:1,Ki=Gt.get($).currentProgram.getUniforms();for(let je=0;je<sn;je++)Ki.setValue(B,"_gl_DrawID",je),be.render(Ke[je]/_e,Ot[je])}else if(Y.isInstancedMesh)be.renderInstances(Bt,De,Y.count);else if(K.isInstancedBufferGeometry){let Ke=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Ot=Math.min(K.instanceCount,Ke);be.renderInstances(Bt,De,Ot)}else be.render(Bt,De)};function Du(T,G,K,$){C!==null&&T.isNodeMaterial&&C.setObject($,T),ft===!0&&et.setState(T,K,!1),T.transparent===!0&&T.side===Ee&&T.forceSinglePass===!1?(T.side=Je,T.needsUpdate=!0,Er(T,G,$),T.side=ni,T.needsUpdate=!0,Er(T,G,$),T.side=Ee):Er(T,G,$)}this.compile=function(T,G,K=null){K===null&&(K=T),C!==null&&C.renderStart(T,G,K),M=tt.get(K),M.init(G),S.push(M),K.traverseVisible(function(Y){Y.isLight&&Y.layers.test(G.layers)&&(M.pushLight(Y),Y.castShadow&&M.pushShadow(Y))}),T!==K&&T.traverseVisible(function(Y){Y.isLight&&Y.layers.test(G.layers)&&(M.pushLight(Y),Y.castShadow&&M.pushShadow(Y))}),M.setupLights(),C!==null&&C.updateLights(M.state.lightsArray),Ct=this.localClippingEnabled,ft=et.init(this.clippingPlanes,Ct),ft===!0&&et.setGlobalState(this.clippingPlanes,G),C!==null&&xt.render(M.state.shadowsArray,K,G);let $=new Set;return T.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let vt=Y.material;if(vt)if(Array.isArray(vt))for(let Ft=0;Ft<vt.length;Ft++){let yt=vt[Ft];Du(yt,K,G,Y),$.add(yt)}else Du(vt,K,G,Y),$.add(vt)}),M=S.pop(),C!==null&&C.renderEnd(),$},this.compileAsync=function(T,G,K=null){let $=this.compile(T,G,K);return new Promise(Y=>{function vt(){if($.forEach(function(Ft){let At=Gt.get(Ft).currentProgram;(At===void 0||At.isReady())&&$.delete(Ft)}),$.size===0){Y(T);return}setTimeout(vt,10)}Jt.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let Ac=null;function Xp(T){Ac&&Ac(T)}function Nu(){Zi.stop()}function Uu(){Zi.start()}let Zi=new Yf;Zi.setAnimationLoop(Xp),typeof self<"u"&&Zi.setContext(self),this.setAnimationLoop=function(T){Ac=T,lt.setAnimationLoop(T),T===null?Zi.stop():Zi.start()},lt.addEventListener("sessionstart",Nu),lt.addEventListener("sessionend",Uu),this.render=function(T,G){if(G!==void 0&&G.isCamera!==!0){qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;C!==null&&C.renderStart(T,G);let K=lt.enabled===!0&&lt.isPresenting===!0,$=L!==null&&(X===null||K)&&L.begin(A,X);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(G),G=lt.getCamera()),T.isScene===!0&&T.onBeforeRender(A,T,G,X),M=tt.get(T,S.length),M.init(G),M.state.textureUnits=Xt.getTextureUnits(),S.push(M),H.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?pt.setFromArrayCamera(G):it.setFromProjectionMatrix(H,Rn,G.reversedDepth),Ct=this.localClippingEnabled,ft=et.init(this.clippingPlanes,Ct),w=_t.get(T,_.length),w.init(),_.push(w),this.info.render.frame++,lt.enabled===!0&&lt.isPresenting===!0){let Ft=A.xr.getDepthSensingMesh();Ft!==null&&Rc(Ft,G,-1/0,A.sortObjects)}Rc(T,G,0,A.sortObjects),w.finish(),C!==null&&C.updateLights(M.state.lightsArray),A.sortObjects===!0&&w.sort(Et,jt),Pt=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,Pt&&Nt.addToRenderList(w,T),this.info.autoReset===!0&&this.info.reset(),ft===!0&&et.beginShadows();let Y=M.state.shadowsArray;if(xt.render(Y,T,G),ft===!0&&et.endShadows(),($&&L.hasRenderPass())===!1){let Ft=w.opaque,yt=w.transmissive;if(M.setupLights(),G.isArrayCamera){let At=G.cameras;if(yt.length>0)for(let Vt=0,Zt=At.length;Vt<Zt;Vt++){let ce=At[Vt];Ou(Ft,yt,T,ce)}Pt&&Nt.render(T);for(let Vt=0,Zt=At.length;Vt<Zt;Vt++){let ce=At[Vt];Fu(w,T,ce,ce.viewport)}}else yt.length>0&&Ou(Ft,yt,T,G),Pt&&Nt.render(T),Fu(w,T,G)}X!==null&&N===0&&(Xt.updateMultisampleRenderTarget(X),Xt.updateRenderTargetMipmap(X)),$&&L.end(A),T.isScene===!0&&T.onAfterRender(A,T,G),bt.resetDefaultState(),U=-1,W=null,S.pop(),S.length>0?(M=S[S.length-1],Xt.setTextureUnits(M.state.textureUnits),ft===!0&&et.setGlobalState(A.clippingPlanes,M.state.camera)):M=null,_.pop(),_.length>0?w=_[_.length-1]:w=null,C!==null&&C.renderEnd()};function Rc(T,G,K,$){if(T.visible===!1)return;if(T.layers.test(G.layers)){if(T.isGroup)K=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(G);else if(T.isLight)M.pushLight(T),T.castShadow&&M.pushShadow(T);else if(T.isSprite){let Ft=G.isArrayCamera?pt:it;if(!T.frustumCulled||T.intersectsFrustum(Ft)){$&&J.setFromMatrixPosition(T.matrixWorld).applyMatrix4(H);let yt=ot.update(T),At=T.material;At.visible&&w.push(T,yt,At,K,J.z,null,G)}}else if(T.isMesh||T.isLine||T.isPoints){let Ft=G.isArrayCamera?pt:it;if(!T.frustumCulled||T.intersectsFrustum(Ft)){let yt=ot.update(T),At=T.material;if($&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),J.copy(T.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),J.copy(yt.boundingSphere.center)),J.applyMatrix4(T.matrixWorld).applyMatrix4(H)),Array.isArray(At)){let Vt=yt.groups;for(let Zt=0,ce=Vt.length;Zt<ce;Zt++){let Bt=Vt[Zt],le=At[Bt.materialIndex];le&&le.visible&&w.push(T,yt,le,K,J.z,Bt,G)}}else At.visible&&w.push(T,yt,At,K,J.z,null,G)}}}let vt=T.children;for(let Ft=0,yt=vt.length;Ft<yt;Ft++)Rc(vt[Ft],G,K,$)}function Fu(T,G,K,$){let{opaque:Y,transmissive:vt,transparent:Ft}=T;M.setupLightsView(K),ft===!0&&et.setGlobalState(A.clippingPlanes,K),$&&dt.viewport(j.copy($)),Y.length>0&&Uo(Y,G,K),vt.length>0&&Uo(vt,G,K),Ft.length>0&&Uo(Ft,G,K),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function Ou(T,G,K,$){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[$.id]===void 0){let Bt=Jt.has("EXT_color_buffer_half_float")||Jt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[$.id]=new yn(1,1,{generateMipmaps:!0,type:Bt?Gn:fn,minFilter:vi,samples:Math.max(4,me.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:he.workingColorSpace})}let vt=M.state.transmissionRenderTarget[$.id],Ft=$.viewport||j;vt.setSize(Ft.z*A.transmissionResolutionScale,Ft.w*A.transmissionResolutionScale);let yt=A.getRenderTarget(),At=A.getActiveCubeFace(),Vt=A.getActiveMipmapLevel();A.setRenderTarget(vt),A.getClearColor(Z),ht=A.getClearAlpha(),ht<1&&A.setClearColor(16777215,.5),A.clear(),Pt&&Nt.render(K);let Zt=A.toneMapping;A.toneMapping=ii;let ce=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),M.setupLightsView($),ft===!0&&et.setGlobalState(A.clippingPlanes,$),Uo(T,K,$),Xt.updateMultisampleRenderTarget(vt),Xt.updateRenderTargetMipmap(vt),Jt.has("WEBGL_multisampled_render_to_texture")===!1){let Bt=!1;for(let le=0,De=G.length;le<De;le++){let Se=G[le],{object:be,geometry:Ke,material:Ot,group:sn}=Se;if(Ot.side===Ee&&be.layers.test($.layers)){let _e=Ot.side;Ot.side=Je,Ot.needsUpdate=!0,Bu(be,K,$,Ke,Ot,sn),Ot.side=_e,Ot.needsUpdate=!0,Bt=!0}}Bt===!0&&(Xt.updateMultisampleRenderTarget(vt),Xt.updateRenderTargetMipmap(vt))}A.setRenderTarget(yt,At,Vt),A.setClearColor(Z,ht),ce!==void 0&&($.viewport=ce),A.toneMapping=Zt}function Uo(T,G,K){let $=G.isScene===!0?G.overrideMaterial:null;for(let Y=0,vt=T.length;Y<vt;Y++){let Ft=T[Y],{object:yt,geometry:At,group:Vt}=Ft,Zt=Ft.material;Zt.allowOverride===!0&&$!==null&&(Zt=$),yt.layers.test(K.layers)&&Bu(yt,G,K,At,Zt,Vt)}}function Bu(T,G,K,$,Y,vt){C!==null&&Y.isNodeMaterial&&C.setObject(T,Y),T.onBeforeRender(A,G,K,$,Y,vt),T.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),Y.onBeforeRender(A,G,K,$,T,vt),Y.transparent===!0&&Y.side===Ee&&Y.forceSinglePass===!1?(Y.side=Je,Y.needsUpdate=!0,A.renderBufferDirect(K,G,$,Y,T,vt),Y.side=ni,Y.needsUpdate=!0,A.renderBufferDirect(K,G,$,Y,T,vt),Y.side=Ee):A.renderBufferDirect(K,G,$,Y,T,vt),T.onAfterRender(A,G,K,$,Y,vt)}function zu(T){let G=0;for(let K of T)K.texture!==null&&G++;return G}function Er(T,G,K){G.isScene!==!0&&(G=ut);let $=Gt.get(T),Y=M.state.lights,vt=M.state.shadowsArray,Ft=Y.state.version,yt=st.getParameters(T,Y.state,vt,G,K,M.state.lightProbeGridArray),At=st.getProgramCacheKey(yt),Vt=$.programs;$.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?G.environment:null,$.fog=G.fog;let Zt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;$.envMap=P.get(T.envMap||$.environment,Zt),$.envMapRotation=$.environment!==null&&T.envMap===null?G.environmentRotation:T.envMapRotation,Vt===void 0&&(T.addEventListener("dispose",re),Vt=new Map,$.programs=Vt,$.programVariants=new Map);let ce=Vt.get(At);if(ce!==void 0){if($.currentProgram===ce&&$.lightsStateVersion===Ft)return Hu(T,yt),ce}else yt.uniforms=st.getUniforms(T),C!==null&&T.isNodeMaterial&&C.build(T,K,yt),T.onBeforeCompile(yt,A),ce=st.acquireProgram(yt,At),Vt.set(At,ce),$.uniforms=yt.uniforms;let Bt=$.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Bt.clippingPlanes=et.uniform),Hu(T,yt),$.needsLights=Jp(T),$.lightsStateVersion=Ft,$.needsLights&&(Bt.ambientLightColor.value=Y.state.ambient,Bt.sunLights.value=Y.state.sun,Bt.sunLightShadows.value=Y.state.sunShadow,Bt.directionalLights.value=Y.state.directional,Bt.directionalLightShadows.value=Y.state.directionalShadow,Bt.spotLights.value=Y.state.spot,Bt.spotLightShadows.value=Y.state.spotShadow,Bt.rectAreaLights.value=Y.state.rectArea,Bt.ltc_1.value=Y.state.rectAreaLTC1,Bt.ltc_2.value=Y.state.rectAreaLTC2,Bt.pointLights.value=Y.state.point,Bt.pointLightShadows.value=Y.state.pointShadow,Bt.hemisphereLights.value=Y.state.hemi,Bt.sunShadowMatrix.value=Y.state.sunShadowMatrix,Bt.sunShadowCascade.value=Y.state.sunShadowCascade,Bt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Bt.spotLightMatrix.value=Y.state.spotLightMatrix,Bt.spotLightMap.value=Y.state.spotLightMap,Bt.pointShadowMatrix.value=Y.state.pointShadowMatrix),$.numLightProbeGrids=zu(M.state.lightProbeGridArray),$.currentProgram=ce,$.uniformsList=null,ce}function qp(T,G,K,$,Y){let vt=Gt.get(T),Ft=vt.currentProgram.id+","+$+","+Y,yt=vt.programVariants.get(Ft);return yt===void 0?(yt=Er(T,G,K),vt.programVariants.set(Ft,yt)):(vt.currentProgram=yt,vt.uniformsList=null,vt.outputColorSpace=$,vt.toneMapping=Y),yt}function ku(T){if(T.uniformsList===null){let G=T.currentProgram.getUniforms();T.uniformsList=pr.seqWithValue(G.seq,T.uniforms)}return T.uniformsList}function Hu(T,G){let K=Gt.get(T);K.outputColorSpace=G.outputColorSpace,K.batching=G.batching,K.batchingColor=G.batchingColor,K.instancing=G.instancing,K.instancingColor=G.instancingColor,K.instancingMorph=G.instancingMorph,K.skinning=G.skinning,K.morphTargets=G.morphTargets,K.morphNormals=G.morphNormals,K.morphColors=G.morphColors,K.morphTargetsCount=G.morphTargetsCount,K.numClippingPlanes=G.numClippingPlanes,K.numIntersection=G.numClipIntersection,K.vertexAlphas=G.vertexAlphas,K.vertexTangents=G.vertexTangents,K.toneMapping=G.toneMapping}function $p(T,G,K,$,Y){G.isScene!==!0&&(G=ut),Xt.resetTextureUnits();let vt=G.fog,Ft=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?G.environment:null,yt=X===null?A.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:he.workingColorSpace,At=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,Vt=P.get($.envMap||Ft,At),Zt=$.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,ce=!!K.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Bt=!!K.morphAttributes.position,le=!!K.morphAttributes.normal,De=!!K.morphAttributes.color,Se=ii;$.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(Se=A.toneMapping);let be=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Ke=be!==void 0?be.length:0,Ot=Gt.get($),sn=M.state.lights;if(ft===!0&&(Ct===!0||T!==W)){let Te=T===W&&$.id===U;et.setState($,T,Te)}let _e=!1,Ki=!1;$.version===Ot.__version?Ot.needsLights&&Ot.lightsStateVersion!==sn.state.version||Y.isBatchedMesh&&Ot.batching===!1||!Y.isBatchedMesh&&Ot.batching===!0||Y.isBatchedMesh&&Ot.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Ot.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Ot.instancing===!1||!Y.isInstancedMesh&&Ot.instancing===!0||Y.isSkinnedMesh&&Ot.skinning===!1||!Y.isSkinnedMesh&&Ot.skinning===!0||Y.isInstancedMesh&&Ot.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Ot.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Ot.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Ot.instancingMorph===!1&&Y.morphTexture!==null||Ot.envMap!==Vt||$.fog===!0&&Ot.fog!==vt||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==et.numPlanes||Ot.numIntersection!==et.numIntersection)||Ot.vertexAlphas!==Zt||Ot.vertexTangents!==ce||Ot.morphTargets!==Bt||Ot.morphNormals!==le||Ot.morphColors!==De||Ot.morphTargetsCount!==Ke||Ot.numLightProbeGrids!==zu(M.state.lightProbeGridArray)?_e=!0:(Ot.outputColorSpace!==yt||Ot.toneMapping!==Se)&&(Ki=!0):(_e=!0,Ot.__version=$.version);let je=Ot.currentProgram;(_e===!0||Ki===!0)&&(je=Ki===!0?qp($,G,Y,yt,Se):Er($,G,Y),C&&$.isNodeMaterial&&C.onUpdateProgram($,je,Ot));let Fo=!1,Ri=!1,ji=!1,ge=je.getUniforms(),Ve=Ot.uniforms;if(dt.useProgram(je.program)&&(Fo=!0,Ri=!0,ji=!0),$.id!==U&&(U=$.id,Ri=!0),Fo||W!==T){dt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ge.setValue(B,"projectionMatrix",T.projectionMatrix),ge.setValue(B,"viewMatrix",T.matrixWorldInverse);let ze=ge.map.cameraPosition;ze!==void 0&&ze.setValue(B,z.setFromMatrixPosition(T.matrixWorld)),me.logarithmicDepthBuffer&&ge.setValue(B,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&ge.setValue(B,"isOrthographic",T.isOrthographicCamera===!0),W!==T&&(W=T,Ri=!0,ji=!0)}if(Ot.needsLights&&(sn.state.sunShadowMap.length>0&&ge.setValue(B,"sunShadowMap",sn.state.sunShadowMap,Xt),sn.state.directionalShadowMap.length>0&&ge.setValue(B,"directionalShadowMap",sn.state.directionalShadowMap,Xt),sn.state.spotShadowMap.length>0&&ge.setValue(B,"spotShadowMap",sn.state.spotShadowMap,Xt),sn.state.pointShadowMap.length>0&&ge.setValue(B,"pointShadowMap",sn.state.pointShadowMap,Xt)),Y.isSkinnedMesh){ge.setOptional(B,Y,"bindMatrix"),ge.setOptional(B,Y,"bindMatrixInverse");let Te=Y.skeleton;Te&&(Te.boneTexture===null&&Te.computeBoneTexture(),ge.setValue(B,"boneTexture",Te.boneTexture,Xt))}Y.isBatchedMesh&&(ge.setOptional(B,Y,"batchingTexture"),ge.setValue(B,"batchingTexture",Y._matricesTexture,Xt),ge.setOptional(B,Y,"batchingIdTexture"),ge.setValue(B,"batchingIdTexture",Y._indirectTexture,Xt),ge.setOptional(B,Y,"batchingColorTexture"),Y._colorsTexture!==null&&ge.setValue(B,"batchingColorTexture",Y._colorsTexture,Xt));let Nn=K.morphAttributes;if((Nn.position!==void 0||Nn.normal!==void 0||Nn.color!==void 0)&&O.update(Y,K,je),(Ri||Ot.receiveShadow!==Y.receiveShadow)&&(Ot.receiveShadow=Y.receiveShadow,ge.setValue(B,"receiveShadow",Y.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&G.environment!==null&&(Ve.envMapIntensity.value=G.environmentIntensity),Ve.dfgLUT!==void 0&&(Ve.dfgLUT.value=Qv()),Ri){if(ge.setValue(B,"toneMappingExposure",A.toneMappingExposure),Ot.needsLights&&Yp(Ve,ji),vt&&$.fog===!0&&gt.refreshFogUniforms(Ve,vt),gt.refreshMaterialUniforms(Ve,$,ct,Dt,M.state.transmissionRenderTarget[T.id]),Ot.needsLights&&Ot.numLightProbeGrids>0){let Te=y,ze=0;for(let qn of M.state.lightProbeGridArray)qn.texture!==null&&(Te.textures[ze]=qn.texture,Te.min[ze]=qn.boundingBox.min,Te.max[ze]=qn.boundingBox.max,Te.resolution[ze]=qn.resolution,Te.intensity[ze]=qn.intensity,ze++);for(let qn in Te)Te[qn].length=ze;Ve.probesSH.value=Te.textures,Ve.probesMin.value=Te.min,Ve.probesMax.value=Te.max,Ve.probesResolution.value=Te.resolution,Ve.probesIntensity.value=Te.intensity}pr.upload(B,ku(Ot),Ve,Xt)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(pr.upload(B,ku(Ot),Ve,Xt),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&ge.setValue(B,"center",Y.center),ge.setValue(B,"modelViewMatrix",Y.modelViewMatrix),ge.setValue(B,"normalMatrix",Y.normalMatrix),ge.setValue(B,"modelMatrix",Y.matrixWorld),$.uniformsGroups!==void 0){let Te=$.uniformsGroups;for(let ze=0,qn=Te.length;ze<qn;ze++){let Vu=Te[ze];St.update(Vu,je),St.bind(Vu,je)}}return je}function Yp(T,G){T.ambientLightColor.needsUpdate=G,T.sunLights.needsUpdate=G,T.sunLightShadows.needsUpdate=G,T.directionalLights.needsUpdate=G,T.directionalLightShadows.needsUpdate=G,T.pointLights.needsUpdate=G,T.pointLightShadows.needsUpdate=G,T.spotLights.needsUpdate=G,T.spotLightShadows.needsUpdate=G,T.rectAreaLights.needsUpdate=G,T.hemisphereLights.needsUpdate=G}function Jp(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(T,G,K){let $=Gt.get(T);$.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),Gt.get(T.texture).__webglTexture=G,Gt.get(T.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:K,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,G){let K=Gt.get(T);K.__webglFramebuffer=G,K.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(T,G=0,K=0){X=T,V=G,N=K;let $=null,Y=!1,vt=!1;if(T){let yt=Gt.get(T);if(yt.__useDefaultFramebuffer!==void 0){dt.bindFramebuffer(B.FRAMEBUFFER,yt.__webglFramebuffer),j.copy(T.viewport),nt.copy(T.scissor),Rt=T.scissorTest,dt.viewport(j),dt.scissor(nt),dt.setScissorTest(Rt),U=-1;return}else if(yt.__webglFramebuffer===void 0)Xt.setupRenderTarget(T);else if(yt.__hasExternalTextures)Xt.rebindTextures(T,Gt.get(T.texture).__webglTexture,Gt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Zt=T.depthTexture;if(yt.__boundDepthTexture!==Zt){if(Zt!==null&&Gt.has(Zt)&&(T.width!==Zt.image.width||T.height!==Zt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xt.setupDepthRenderbuffer(T)}}let At=T.texture;(At.isData3DTexture||At.isDataArrayTexture||At.isCompressedArrayTexture)&&(vt=!0);let Vt=Gt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Vt[G])?$=Vt[G][K]:$=Vt[G],Y=!0):T.samples>0&&Xt.useMultisampledRTT(T)===!1?$=Gt.get(T).__webglMultisampledFramebuffer:Array.isArray(Vt)?$=Vt[K]:$=Vt,j.copy(T.viewport),nt.copy(T.scissor),Rt=T.scissorTest}else j.copy(It).multiplyScalar(ct).round(),nt.copy(Ht).multiplyScalar(ct).round(),Rt=Kt;if(K!==0&&($=I),dt.bindFramebuffer(B.FRAMEBUFFER,$)&&dt.drawBuffers(T,$),dt.viewport(j),dt.scissor(nt),dt.setScissorTest(Rt),Y){let yt=Gt.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+G,yt.__webglTexture,K)}else if(vt){let yt=G;for(let At=0;At<T.textures.length;At++){let Vt=Gt.get(T.textures[At]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+At,Vt.__webglTexture,K,yt)}}else if(T!==null&&K!==0){let yt=Gt.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,yt.__webglTexture,K)}U=-1};function Gu(T){let G=Gt.get(T);return(G.__readFormat!==T.format||G.__readType!==T.type)&&(G.__readFormat=T.format,G.__readType=T.type,G.__formatReadable=me.textureFormatReadable(T.format),G.__typeReadable=me.textureTypeReadable(T.type)),G}this.readRenderTargetPixels=function(T,G,K,$,Y,vt,Ft,yt=0){if(!(T&&T.isWebGLRenderTarget)){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=Gt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ft!==void 0&&(At=At[Ft]),Array.isArray(At)&&(At=At[0]),At){let Vt=dt.getBoundFramebuffer(B.READ_FRAMEBUFFER);dt.bindFramebuffer(B.READ_FRAMEBUFFER,At);try{let Zt=T.textures[yt],ce=Zt.format,Bt=Zt.type;T.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+yt);let le=Gu(Zt);if(le.__formatReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(le.__typeReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=T.width-$&&K>=0&&K<=T.height-Y&&B.readPixels(G,K,$,Y,mt.convert(ce),mt.convert(Bt),vt)}finally{dt.bindFramebuffer(B.READ_FRAMEBUFFER,Vt)}}},this.readRenderTargetPixelsAsync=async function(T,G,K,$,Y,vt,Ft,yt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=Gt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ft!==void 0&&(At=At[Ft]),Array.isArray(At)&&(At=At[0]),At)if(G>=0&&G<=T.width-$&&K>=0&&K<=T.height-Y){let Vt=dt.getBoundFramebuffer(B.READ_FRAMEBUFFER);dt.bindFramebuffer(B.READ_FRAMEBUFFER,At);let Zt=T.textures[yt],ce=Zt.format,Bt=Zt.type;T.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+yt);let le=Gu(Zt);if(le.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(le.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let De=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,De),B.bufferData(B.PIXEL_PACK_BUFFER,vt.byteLength,B.STREAM_READ),B.readPixels(G,K,$,Y,mt.convert(ce),mt.convert(Bt),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),dt.bindFramebuffer(B.READ_FRAMEBUFFER,Vt);let Se=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await pf(B,Se,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,De),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,vt),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(De),B.deleteSync(Se),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,G=null,K=0){let $=Math.pow(2,-K),Y=Math.floor(T.image.width*$),vt=Math.floor(T.image.height*$),Ft=G!==null?G.x:0,yt=G!==null?G.y:0;Xt.setTexture2D(T,0),dt.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,K,0,0,Ft,yt,Y,vt),dt.unbindTexture()},this.copyTextureToTexture=function(T,G,K=null,$=null,Y=0,vt=0){let Ft,yt,At,Vt,Zt,ce,Bt,le,De,Se=T.isCompressedTexture?T.mipmaps[vt]:T.image;if(K!==null)Ft=K.max.x-K.min.x,yt=K.max.y-K.min.y,At=K.isBox3?K.max.z-K.min.z:1,Vt=K.min.x,Zt=K.min.y,ce=K.isBox3?K.min.z:0;else{let ge=Math.pow(2,-Y);Ft=Math.floor(T.width*ge),yt=Math.floor(T.height*ge),T.isDataArrayTexture?At=Se.depth:T.isData3DTexture?At=Math.floor(Se.depth*ge):At=1,Vt=0,Zt=0,ce=0}$!==null?(Bt=$.x,le=$.y,De=$.z):(Bt=0,le=0,De=0);let be=mt.convert(G.format),Ke=mt.convert(G.type),Ot;G.isData3DTexture?(Xt.setTexture3D(G,0),Ot=B.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Xt.setTexture2DArray(G,0),Ot=B.TEXTURE_2D_ARRAY):(Xt.setTexture2D(G,0),Ot=B.TEXTURE_2D),dt.activeTexture(B.TEXTURE0),dt.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,G.flipY),dt.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),dt.pixelStorei(B.UNPACK_ALIGNMENT,G.unpackAlignment);let sn=dt.getParameter(B.UNPACK_ROW_LENGTH),_e=dt.getParameter(B.UNPACK_IMAGE_HEIGHT),Ki=dt.getParameter(B.UNPACK_SKIP_PIXELS),je=dt.getParameter(B.UNPACK_SKIP_ROWS),Fo=dt.getParameter(B.UNPACK_SKIP_IMAGES);dt.pixelStorei(B.UNPACK_ROW_LENGTH,Se.width),dt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Se.height),dt.pixelStorei(B.UNPACK_SKIP_PIXELS,Vt),dt.pixelStorei(B.UNPACK_SKIP_ROWS,Zt),dt.pixelStorei(B.UNPACK_SKIP_IMAGES,ce);let Ri=T.isDataArrayTexture||T.isData3DTexture,ji=G.isDataArrayTexture||G.isData3DTexture;if(T.isDepthTexture){let ge=Gt.get(T),Ve=Gt.get(G),Nn=Gt.get(ge.__renderTarget),Te=Gt.get(Ve.__renderTarget);dt.bindFramebuffer(B.READ_FRAMEBUFFER,Nn.__webglFramebuffer),dt.bindFramebuffer(B.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let ze=0;ze<At;ze++)Ri&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Gt.get(T).__webglTexture,Y,ce+ze),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Gt.get(G).__webglTexture,vt,De+ze)),B.blitFramebuffer(Vt,Zt,Vt+Ft,Zt+yt,Bt,le,Bt+Ft,le+yt,B.DEPTH_BUFFER_BIT,B.NEAREST);dt.bindFramebuffer(B.READ_FRAMEBUFFER,null),dt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(Y!==0||T.isRenderTargetTexture||Gt.has(T)){let ge=Gt.get(T),Ve=Gt.get(G);dt.bindFramebuffer(B.READ_FRAMEBUFFER,F),dt.bindFramebuffer(B.DRAW_FRAMEBUFFER,k);for(let Nn=0;Nn<At;Nn++)Ri?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ge.__webglTexture,Y,ce+Nn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ge.__webglTexture,Y),ji?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ve.__webglTexture,vt,De+Nn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ve.__webglTexture,vt),Y!==0?B.blitFramebuffer(Vt,Zt,Vt+Ft,Zt+yt,Bt,le,Bt+Ft,le+yt,B.COLOR_BUFFER_BIT,B.NEAREST):ji?B.copyTexSubImage3D(Ot,vt,Bt,le,De+Nn,Vt,Zt,Ft,yt):B.copyTexSubImage2D(Ot,vt,Bt,le,Vt,Zt,Ft,yt);dt.bindFramebuffer(B.READ_FRAMEBUFFER,null),dt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else ji?T.isDataTexture||T.isData3DTexture?B.texSubImage3D(Ot,vt,Bt,le,De,Ft,yt,At,be,Ke,Se.data):G.isCompressedArrayTexture?B.compressedTexSubImage3D(Ot,vt,Bt,le,De,Se.width,Se.height,At,be,Se.data):B.texSubImage3D(Ot,vt,Bt,le,De,Ft,yt,At,be,Ke,Se):T.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,vt,Bt,le,Ft,yt,be,Ke,Se.data):T.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,vt,Bt,le,Se.width,Se.height,be,Se.data):B.texSubImage2D(B.TEXTURE_2D,vt,Bt,le,Ft,yt,be,Ke,Se);dt.pixelStorei(B.UNPACK_ROW_LENGTH,sn),dt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,_e),dt.pixelStorei(B.UNPACK_SKIP_PIXELS,Ki),dt.pixelStorei(B.UNPACK_SKIP_ROWS,je),dt.pixelStorei(B.UNPACK_SKIP_IMAGES,Fo),vt===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&B.generateMipmap(Ot),dt.unbindTexture()},this.initRenderTarget=function(T){Gt.get(T).__webglFramebuffer===void 0&&Xt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Xt.setTextureCube(T,0):T.isData3DTexture?Xt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Xt.setTexture2DArray(T,0):Xt.setTexture2D(T,0),dt.unbindTexture()},this.resetState=function(){V=0,N=0,X=null,dt.reset(),bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Rn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=he._getDrawingBufferColorSpace(t),e.unpackColorSpace=he._getUnpackColorSpace()}};var Ze={H:10,V:4},Wn=s=>s*Ze.V/Ze.H*100,Ro=s=>s/100*Ze.H/Ze.V,te={CELL:4,STUB:210,WATER:0},rp=Math.PI/180,xr=(s,t,e,n,i)=>({id:s,name:t,kind:"curve",R:e,angle:n*rp,dir:i,len:e*n*rp}),_s=[xr("tl","Tight curve",90,30,-1),xr("ml","Medium curve",200,25,-1),xr("bl","Broad curve",450,18,-1),{id:"s",name:"Short straight",kind:"straight",len:40},{id:"m",name:"Medium straight",kind:"straight",len:80},{id:"l",name:"Long straight",kind:"straight",len:160},xr("br","Broad curve",450,18,1),xr("mr","Medium curve",200,25,1),xr("tr","Tight curve",90,30,1)],op=Object.fromEntries(_s.map(s=>[s.id,s])),pn={SAMPLE:4,EASE:24,BRIDGE_AT:5,TUNNEL_AT:10,WATER_CLEAR:5,MAX_BRIDGE:75,GRADE_STEP:.5,CONNECT_RANGE:330},vs={ground:.03,earth:.0012,bridge:.12,bridgeH:.003,tunnel:.3,street:.06},wn={consolidation:{name:"Consolidation 2-8-0",tag:"Pulls hardest",TE:205,P:1250,mass:130,vmax:75,len:25.6},pacific:{name:"Pacific 4-6-2",tag:"Runs fastest",TE:150,P:1900,mass:150,vmax:120,len:28.2}},Xi={hopper:{name:"Coal hopper",short:"Hopper",tare:20,load:60,pax:0,len:11.2},boxcar:{name:"Boxcar",short:"Boxcar",tare:20,load:60,pax:0,len:12.2},logs:{name:"Log flat",short:"Logs",tare:20,load:60,pax:0,len:12.6},tank:{name:"Tank car",short:"Tank",tare:20,load:60,pax:0,len:11.6},coach:{name:"Passenger coach",short:"Coach",tare:38,load:0,pax:60,len:17.6}},lu=["hopper","boxcar","logs","tank"],Ge={steam:{name:"Steam train",minR:80,maxGrade:4,costMul:1,brake:.35,accel:.4,timeScale:15,maxCars:14},speed:{name:"High-speed train",minR:180,maxGrade:3.5,costMul:3,brake:.7,accel:.9,timeScale:8,maxCars:6,TE:420,P:13e3,vmax:320,endMass:68,midMass:52,endLen:24,midLen:21,paxMid:90,paxEnd:40}},Xe={valley:{name:"Willow Valley",level:"Easy",blurb:"Farmland, two rivers and two lines of hills.",from:"Alder Mill",to:"Fairhaven",seed:7,W:2400,D:1100,look:"valley",salt:1,sit:[9,17,9,20],rivers:[660,1400]},mountain:{name:"Granite Pass",level:"Medium",blurb:"A river gorge, a wall of peaks with one gap, then a last ridge.",from:"Ironbridge",to:"Summit Falls",seed:3,W:2400,D:1100,look:"mountain",salt:2,sit:[9,38,9,46],rivers:[505],chains:[[960,270,27,1]],ridges:[[1660,120,12,46]]},city:{name:"Harbor City",level:"Hard",blurb:"From quiet suburbs, over the river and into downtown. Towers will not move.",from:"Maple Heights",to:"Harbor Central",seed:5,W:2900,D:1100,look:"valley",salt:3,sit:[10,22,13,20],rivers:[1330],city:!0,tunnelAt:8},ranges:{name:"Twin Ranges",level:"Expert",blurb:"The long haul: two mountain walls and three river crossings.",from:"Gold Creek",to:"Far Haven",seed:4,W:3400,D:1100,look:"mountain",salt:4,sit:[9,38,9,44],rivers:[500,1560,2790],chains:[[950,260,27,1],[2190,290,34,1.05]],ridges:[]}},ap={valley:{freight:["Coal for Fairhaven",540],coach:["The Market Day train",300],speed:["Valley Express"]},mountain:{freight:["Ore over the pass",420],coach:["The Summit Mail",240],speed:["Granite Bullet"]},city:{freight:["Steel for the skyline",480],coach:["The Commuter Special",300],speed:["Downtown Direct"]},ranges:{freight:["The Gold Creek haul",360],coach:["The Overland",240],speed:["Twin Peaks Flyer"]}};function ai(s){let t=s*2654435761>>>0||1;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function tc(s){let t=ai(s),e=new Uint8Array(512),n=new Float32Array(512),i=Array.from({length:256},(c,h)=>h);for(let c=255;c>0;c--){let h=t()*(c+1)|0;[i[c],i[h]]=[i[h],i[c]]}for(let c=0;c<512;c++)e[c]=i[c&255];for(let c=0;c<256;c++){let h=t()*Math.PI*2;n[c*2]=Math.cos(h),n[c*2+1]=Math.sin(h)}let r=c=>c*c*c*(c*(c*6-15)+10),o=(c,h)=>{let d=Math.floor(c),u=Math.floor(h),p=c-d,f=h-u,x=d&255,m=u&255,g=(S,L,A,R)=>{let C=e[e[S&255]+(L&255)];return n[C*2]*A+n[C*2+1]*R},v=r(p),b=r(f),y=g(x,m,p,f),w=g(x+1,m,p-1,f),M=g(x,m+1,p,f-1),_=g(x+1,m+1,p-1,f-1);return((y+(w-y)*v)*(1-b)+(M+(_-M)*v)*b)*1.5};return{n2:o,fbm:(c,h,d=4)=>{let u=0,p=1,f=0;for(let x=0;x<d;x++)u+=p*o(c,h),f+=p,p*=.5,c=c*2.03+17.1,h=h*2.03+9.7;return u/f},ridge:(c,h,d=4)=>{let u=0,p=1,f=0;for(let x=0;x<d;x++){let m=1-Math.abs(o(c,h));u+=p*m*m,f+=p,p*=.5,c=c*2.05+31.7,h=h*2.05+5.3}return u/f}}}var Ce=(s,t,e)=>s<t?t:s>e?e:s,Mi=(s,t,e)=>s+(t-s)*e,Le=(s,t,e)=>{let n=Ce((e-s)/(t-s),0,1);return n*n*(3-2*n)};var En={suburb:{U:118,V:66,half:4.5,bend:9,wave:95},city:{U:92,V:68,half:7,boulevard:16,every:3}},cu={country:0,suburb:1,city:2,park:3};function lp(s){let t=ai(s.seed*13+77),{A:e,B:n}=s,i=Math.cos(e.th),r=Math.sin(e.th),o=s.N,a=s.origin={x:n.x,z:n.z,c:i,s:r},l=(R,C)=>[(R-a.x)*i+(C-a.z)*r,-(R-a.x)*r+(C-a.z)*i],c=(R,C)=>[a.x+R*i-C*r,a.z+R*r+C*i],h=[e.x-Math.cos(e.th)*te.STUB,e.z-Math.sin(e.th)*te.STUB],d=[n.x+Math.cos(n.th)*te.STUB,n.z+Math.sin(n.th)*te.STUB],u=(R,C)=>Math.min(ys(R,C,e.x,e.z,...h),ys(R,C,n.x,n.z,...d)),p=s.buildings=[null],f=s.nx,x=s.nz,m=te.CELL;s.roof=new Int16Array(f*x),s.zone=new Float32Array(f*x);let g=(R,C,I=16)=>R>I&&C>I&&R<s.W-I&&C<s.D-I,v=(R,C,I,F,k,V,N,X,U=0)=>{let[W,j]=c(R,C);if(!g(W,j,18))return;let nt=Math.hypot(I,F);if(u(W,j)<15+nt)return;let Rt=1e9,Z=-1e9,ht=e.th+U,Mt=Math.cos(ht),Dt=Math.sin(ht);for(let[Ht,Kt]of[[0,0],[1,1],[1,-1],[-1,1],[-1,-1]]){let it=s.at(W+Ht*I*Mt-Kt*F*Dt,j+Ht*I*Dt+Kt*F*Mt);Rt=Math.min(Rt,it),Z=Math.max(Z,it)}if(Rt<3||Z-Rt>7)return;let ct=p.length,Et=V==="house"?(Rt+Z)/2:Z;p.push({id:ct,x:W,z:j,hx:I,hz:F,th:ht,y:Et,lo:Rt,h:k,top:Et+k,kind:V,val:N,solid:!!X,tone:t()});let jt=3.4,It=nt+jt;for(let Ht=Math.max(0,Math.floor((j-It)/m));Ht<=Math.min(x-1,Math.ceil((j+It)/m));Ht++)for(let Kt=Math.max(0,Math.floor((W-It)/m));Kt<=Math.min(f-1,Math.ceil((W+It)/m));Kt++){let it=Kt*m-W,pt=Ht*m-j,ft=it*Mt+pt*Dt,Ct=-it*Dt+pt*Mt;if(Math.abs(ft)>I+jt||Math.abs(Ct)>F+jt)continue;let H=Ht*f+Kt,z=p[s.roof[H]];(!z||Et+k>z.top)&&(s.roof[H]=ct)}},b=(R,C)=>R-s.river(C),y=s.downtown={x:n.x-330,z:n.z+(t()-.5)*160},w=(R,C)=>o.fbm(R/260+5,C/260,2)+.55*Math.exp(-((Math.hypot(R-e.x,C-e.z)/330)**2))+.25*Le(-520,-120,b(R,C))-.02,M=En.suburb,_=Math.floor(l(0,0)[0]/M.U)-3;for(let R=_;R<6;R++)for(let C=-14;C<=14;C++)for(let I=0;I<6;I++)for(let F of[-1,1]){let k=R*M.U+14+I*17.5+(t()-.5)*3,V=C*M.V,N=V-M.bend*Math.sin(k/M.wave)+F*(13.5+t()*2),X=t(),U=t(),[W,j]=c(k,N);if(!g(W,j)||b(W,j)>-76||w(W,j)<.12||X<.1)continue;let nt=-Math.atan(M.bend/M.wave*Math.cos(k/M.wave));v(k,N,3+U*.9,2.4+U*.5,5.6+U*1.6,"house",.5+U*.3,!1,nt)}let S=En.city,L=s.parks=[],A=s.hill;for(let R=-40;R<10;R++)for(let C=-12;C<=12;C++){let I=ct=>(ct%S.every+S.every)%S.every===0?S.boulevard:S.half,F=R*S.U+S.half+2.5,k=(R+1)*S.U-S.half-2.5,V=C*S.V+I(C)+2.5,N=(C+1)*S.V-I(C+1)-2.5,X=(F+k)/2,U=(V+N)/2,[W,j]=c(X,U),nt=t();if(!g(W,j,0)||b(W,j)<88)continue;let Rt=k-F,Z=N-V,ht=Math.hypot(W-y.x,j-y.z);if(Math.hypot(W-A.x,j-A.z)<118||nt<.07&&ht>130){L.push([F,k,V,N]);continue}let Mt=1.12*Math.exp(-((ht/330)**2))+o.n2(W/170,j/170)*.22,Dt=(ct,Et,jt)=>{for(let It=0;It<ct;It++)for(let Ht=0;Ht<Et;Ht++)jt(F+(It+.5)*Rt/ct,V+(Ht+.5)*Z/Et,Rt/ct/2,Z/Et/2)};if(Mt>.74){let ct=Rt>60&&nt>.35;Dt(ct?2:1,1,(Et,jt,It,Ht)=>{let Kt=Math.min(17,It-1,Ht);v(Et,jt,Kt,Math.min(Kt,Ht),48+Math.pow(t(),1.5)*62*Ce(Mt,.7,1.15),"tower",60,!0)})}else Mt>.42?Dt(3,Z>34?2:1,(ct,Et,jt,It)=>{t()<.05||v(ct,Et,jt-.35,It-.35,13+t()*17*(Mt+.3),"block",3+t()*2)}):b(W,j)<230&&nt>.4?Dt(2,1,(ct,Et,jt,It)=>{t()<.12||v(ct,Et,jt-2,It-2,6.5+t()*2.5,"shed",1.8+t())}):Dt(5,Z>30?2:1,(ct,Et,jt,It)=>{t()<.08||v(ct,Et,jt-.12,It-1.5-t()*1.5,7.5+t()*5,"row",1.1+t()*.7)})}s.roads=[];for(let R of[-6,6]){let C=R*S.V,I=null;for(let X=-2600;X<0;X+=8){let[U,W]=c(X,C);if(g(U,W,60)&&Math.abs(b(U,W))<5){I=X;break}}if(I===null)continue;let[F,k]=c(I,C),V=15,N=p.length;p.push({id:N,x:F,z:k,hx:92,hz:6,th:e.th,y:V,lo:-4,h:2.2,top:V+2.2,kind:"road",val:0,solid:!0,tone:0}),s.roads.push(N);for(let X=-92;X<=92;X+=2)for(let U=-9;U<=9;U+=2){let[W,j]=c(I+X,C+U),nt=Math.round(W/m),Rt=Math.round(j/m);nt>=0&&Rt>=0&&nt<f&&Rt<x&&(s.roof[Rt*f+nt]=N)}}for(let R=0;R<x;R++)for(let C=0;C<f;C++){let I=C*m,F=R*m,k=b(I,F),V=0;if(k<-62)V=w(I,F)>.1?cu.suburb:0;else if(k>66){V=cu.city;let[N,X]=l(I,F);L.some(U=>N>U[0]-1&&N<U[1]+1&&X>U[2]-1&&X<U[3]+1)&&(V=cu.park)}s.zone[R*f+C]=V}}var ec=class{constructor(t,e){let n=Xe[t];this.env=t,this.seed=e,this.W=n.W,this.D=n.D,this.look=n.look,this.tunnelAt=n.tunnelAt||10,this.nx=Math.round(this.W/te.CELL)+1,this.nz=Math.round(this.D/te.CELL)+1,this.h=new Float32Array(this.nx*this.nz);let i=this.N=tc(e*31+n.salt),r=ai(e+100),o=this.D,a=r()*6.28,l=o*(.38+r()*.24),c=o*(.34+r()*.32),h=(r()-.5)*.3,d=(r()-.5)*.4,u=(w,M,_,S,L,A)=>R=>w+M*Math.sin(R/_+A)+S*Math.sin(R/L+A*2);this.rivers=n.rivers.map((w,M)=>n.look==="mountain"?u(w,55,190,20,71,a+M*2.1):u(w,n.city?46:M?70:110,200,n.city?0:34,83,a+M*2.6)),this.river=this.rivers[0],this.passZ=w=>o/2+125*Math.sin((w-900)/150+a),this.hill={x:n.city?this.river(o/2)+440:0,z:o*(r()>.5?.24:.76)};let p=this[n.city?"metro":n.look].bind(this),f=(w,M)=>{let _=0;for(let S=0;S<9;S++)_+=p(w+(S%3-1)*40,M+((S/3|0)-1)*40);return _/9},x=245,m=this.W-255,[g,v,b,y]=n.sit;this.A={x,z:l,th:h,y:Ce(f(x-60,l),g,v)},this.B={x:m,z:c,th:n.city?h:d,y:Ce(f(m+60,c),b,y)};for(let w=0;w<this.nz;w++)for(let M=0;M<this.nx;M++){let _=M*te.CELL,S=w*te.CELL,L=p(_,S);for(let[A,R]of[[this.A,-1],[this.B,1]]){let C=A.x+Math.cos(A.th)*te.STUB*R,I=A.z+Math.sin(A.th)*te.STUB*R,F=ys(_,S,A.x,A.z,C,I),k=Le(34,120,F);k<1&&(L=Mi(A.y-.55,L,k))}this.h[w*this.nx+M]=L}n.city&&lp(this)}inCity(t,e){if(!this.zone)return!1;let n=Math.round(e/te.CELL)*this.nx+Math.round(t/te.CELL);return this.zone[n]===2}building(t,e){if(!this.roof)return null;let n=Math.round(t/te.CELL),i=Math.round(e/te.CELL);return n<0||i<0||n>=this.nx||i>=this.nz?null:this.buildings[this.roof[i*this.nx+n]]}valley(t,e){let n=this.N,i=17+n.fbm(t/330,e/330,3)*38+n.fbm(t/120,e/120,3)*13;for(let[r,o,a,l,c]of[[1080,130,14,48,3.3],[1690,115,10,44,8.1]]){let h=Math.exp(-(((t-r-70*Math.sin(e/170+c))/o)**2));i+=h*(a+l*Le(-.35,.4,n.n2(e/190+c,7.7)))}return i=i<6?3+3*Math.exp((i-6)/3):i,this.rivers.forEach((r,o)=>{let a=Math.abs(t-r(e))*.92,l=o?12:21;i=Mi(3.2+n.n2(t/60,e/60),i,Le(l,o?95:150,a)),i=Mi(-6,i,Le(l*.5,l*1.3,a))}),i}mountain(t,e){let n=this.N,i=Xe[this.env],r=36+n.fbm(t/300,e/300,3)*18+n.fbm(t/90,e/90,3)*5,o=60+110*n.ridge(t/260,e/260,5),a=Le(16,170,Math.abs(e-this.passZ(t)));for(let[c,h,d,u]of i.chains)r+=Math.exp(-Math.pow(Math.abs(t-c)/h,2.6))*(a*o*u+d);for(let[c,h,d,u]of i.ridges)r+=Math.exp(-(((t-c-60*Math.sin(e/150))/h)**2))*(d+u*Le(-.35,.4,n.n2(e/180+4.4,2.7)));let l=Math.max(Le(210,0,e),Le(this.D-210,this.D,e));r+=l*l*(30+80*n.ridge(t/220+9,e/220,4));for(let c of this.rivers){let h=Math.abs(t-c(e))*.95+n.n2(t/40,e/40)*5;r=Mi(4,r,Le(14,72,h)),r=Mi(-7,r,Le(8,20,h))}return r}metro(t,e){let n=this.N,i=t-this.river(e),r=Le(-60,160,i),o=20+n.fbm(t/300,e/300,3)*34+n.fbm(t/120,e/120,3)*10,a=17+n.fbm(t/420,e/420,2)*9,l=Mi(Math.max(o,7+(o-7)*.3),a,r);l+=34*Math.exp(-(((t-this.hill.x)**2+(e-this.hill.z)**2)/90**2));let c=Math.abs(i);return l=Mi(6,l,Le(50,i<0?170:92,c)),Mi(-7,l,Le(38,54,c))}at(t,e){let n=Ce(t/te.CELL,0,this.nx-1.001),i=Ce(e/te.CELL,0,this.nz-1.001),r=n|0,o=i|0,a=n-r,l=i-o,c=o*this.nx+r,h=this.h;return(h[c]*(1-a)+h[c+1]*a)*(1-l)+(h[c+this.nx]*(1-a)+h[c+this.nx+1]*a)*l}};function ys(s,t,e,n,i,r){let o=i-e,a=r-n,l=Ce(((s-e)*o+(t-n)*a)/(o*o+a*a),0,1);return Math.hypot(s-e-o*l,t-n-a*l)}function ty(s){return[{len:s.len,k:s.kind==="curve"?s.dir/s.R:0}]}function hu(s,t,e){let n=[],{x:i,z:r,th:o}=s,a=0;for(let l of t){let c=Math.max(2,Math.ceil(l.len/e));for(let d=n.length?1:0;d<=c;d++){let u=l.len*d/c,p=o+l.k*u,f,x;Math.abs(l.k)<1e-7?(f=i+Math.cos(o)*u,x=r+Math.sin(o)*u):(f=i+(Math.sin(p)-Math.sin(o))/l.k,x=r-(Math.cos(p)-Math.cos(o))/l.k),n.push({x:f,z:x,th:p,k:l.k,s:a+u})}let h=n[n.length-1];i=h.x,r=h.z,o=h.th,a+=l.len}return n}function uu(s,t,e,n,i){let r=s[s.length-1].s,o=Math.min(pn.EASE,r*(i===void 0?.6:.4));for(let a of s){let l=a.s;if(l<o?(a.y=t+e*l+(n-e)*l*l/(2*o),a.g=e+(n-e)*l/o):(a.y=t+(e+n)/2*o+n*(l-o),a.g=n),i!==void 0&&l>r-o){let c=l-(r-o);a.y+=(i-n)*c*c/(2*o),a.g=n+(i-n)*c/o}}}var Ms=0,bi=1,Be=2;function cp(s,t){for(let[e,n]of[[Be,26],[Ms,9]])for(let i=0;i<s.length;){if(s[i].w!==e){i++;continue}let r=i;for(;r<s.length-1&&s[r+1].w===e;)r++;let o=i>0&&r<s.length-1;if(s[r].s-s[i].s<n&&(o||t)){let l=e===Be?Ms:o&&s[i-1].w===s[r+1].w?s[i-1].w:e;for(let c=i;c<=r;c++)s[c].w=l}i=r+1}}function hp(s,t,e,n){for(let d of s){d.gy=t.at(d.x,d.z);let u=d.y-d.gy;d.w=u<-t.tunnelAt?Be:d.gy<te.WATER+.3||u>pn.BRIDGE_AT?bi:Ms}cp(s);let i=0,r=0,o=0,a=null,l=0,c=0,h=null;for(let d=0;d<s.length;d++){let u=s[d],p=u.y-u.gy,f=u.gy<te.WATER+.3;if(u.w!==Be&&u.y<te.WATER+pn.WATER_CLEAR&&(f||u.w===bi||u.y<1.5)&&(a="Too low over water"),p>pn.MAX_BRIDGE&&(a="Too high above the ground"),(u.x<12||u.z<12||u.x>t.W-12||u.z>t.D-12)&&(a="Off the edge of the map"),u.w!==Be&&t.roof){let m=t.building(u.x,u.z);m&&u.y-2.5<m.top&&(m.kind!=="road"||u.y>m.y-9)&&(m.solid?a=m.kind==="road"?"Hits the road bridge":"Runs into a tower":!n?.has(m.id)&&!(h||(h=new Set)).has(m.id)&&(h.add(m.id),c+=m.val))}if(l=Math.max(l,p),!d)continue;let x=u.s-s[d-1].s;u.w===bi?(i+=x*(vs.bridge+vs.bridgeH*Math.max(0,p)),r+=x):u.w===Be?(i+=x*vs.tunnel,o+=x):i+=x*(vs.ground+vs.earth*Math.pow(Math.abs(p),1.5)+(t.inCity(u.x,u.z)?vs.street:0))}return{cost:i*e+c,land:c,razed:h?[...h]:[],bridge:r,tunnel:o,bad:a,maxH:l}}function up(s,t,e,n,i,r){let o=hp(t,e,n.costMul,r),a=t.length-1,l=t[a],c=l.s,h=-9,d=9,u=0,p=0;for(let f=0;f<=a;f++){let x=t[f];h=Math.max(h,x.g),d=Math.min(d,x.g),u=Math.max(u,Math.abs(x.k)),f&&(p+=Math.max(0,x.y-t[f-1].y))}return{def:s,samples:t,len:c,end:{x:l.x,z:l.z,th:l.th,y:l.y,g:l.g},...o,grade:Wn(Math.abs(d)>h?d:h),minR:u?1/u:1/0,climb:p,blocked:o.bad,...i}}function ey(s,t,e,n,i){let r=n.maxGrade,o=hu(t,s,8),a=o[o.length-1],l=[];for(let u=0;u<=4;u++)l.push(e.at(a.x+Math.cos(a.th)*u*18,a.z+Math.sin(a.th)*u*18));let c=l.reduce((u,p)=>u+Math.max(p,te.WATER+pn.WATER_CLEAR+1),0)/l.length,h=0,d=1/0;for(let u=-r;u<=r+1e-6;u+=.25){uu(o,t.y,t.g,Ro(u));let p=hp(o,e,n.costMul),f=Math.abs(a.y-c),x=p.cost/n.costMul+(p.bad?50:0)+f*.09+a.s*.014*Math.max(0,Math.abs(u)-i)**1.2+a.s*.002*Math.abs(u);x<d&&(d=x,h=u)}return h}function nc(s,t,e,n,i,r=1.5,o){let a=ty(s),l=e==="fit"?ey(a,t,n,i,r):Ce(e,-i.maxGrade,i.maxGrade),c=hu(t,a,pn.SAMPLE);uu(c,t.y,t.g,Ro(l));let h=up(s,c,n,i,{G:l},o);return s.R&&s.R<i.minR&&(h.blocked="Too sharp for this train"),h}function ny(s,t){let e=Math.cos(s.th),n=Math.sin(s.th),i=Math.cos(t.th),r=Math.sin(t.th),o=t.x-s.x,a=t.z-s.z,l=e+i,c=n+r,h=o*l+a*c,d=o*o+a*a,u=2*(1-(e*i+n*r));if(o*e+a*n<=0||o*i+a*r<=0)return null;let p;if(u<1e-6){let b=o*i+a*r;p=d/(4*b)}else p=(-h+Math.sqrt(h*h+u*d))/u;if(!(p>0)||!isFinite(p))return null;let f=(s.x+e*p+t.x-i*p)/2,x=(s.z+n*p+t.z-r*p)/2,m=(b,y,w,M,_,S)=>{let L=_-b,A=S-y,R=L*L+A*A,C=w*A-M*L,I=w*L+M*A,F=2*C/R,k=2*Math.atan2(C,I);return{k:Math.abs(F)<1e-6?0:F,len:Math.abs(F)<1e-6?Math.sqrt(R):k/F}},g=m(s.x,s.z,e,n,f,x),v=m(t.x,t.z,-i,-r,f,x);return[g,{len:v.len,k:-v.k}]}var iy={id:"join",name:"Join the station",kind:"join"};function ic(s,t,e,n,i){let r=Math.hypot(t.x-s.x,t.z-s.z);if(r>pn.CONNECT_RANGE||r<4)return null;let o=ny(s,t);if(!o||o.some(p=>!(p.len>0)||p.len>500||Math.abs(p.k*p.len)>2.2))return{why:"Turn to face the station"};let a=o[0].len+o[1].len;if(Math.min(...o.map(p=>p.k?1/Math.abs(p.k):1/0))<n.minR)return{why:"Too sharp a turn to join from here"};let c=Math.min(pn.EASE,a*.4),h=(t.y-s.y-s.g*c/2)/(a-c);if(Math.abs(Wn(h))>n.maxGrade+.01)return{why:`Station is ${Math.round(Math.abs(t.y-s.y)*Ze.V)} m ${t.y>s.y?"above":"below"} you. Too steep to join`};let d=hu(s,o,pn.SAMPLE);uu(d,s.y,s.g,h,0);let u=up(iy,d,e,n,{G:Wn(h),joins:!0},i);return u.blocked?{why:u.blocked}:u}var bs=class s{constructor(t,e){this.terrain=t,this.train=Ge[e],this.trainId=e,this.pieces=[],this.start={...t.A,g:0}}get head(){return this.pieces.length?this.pieces[this.pieces.length-1].end:this.start}get done(){return this.pieces.length>0&&!!this.pieces[this.pieces.length-1].joins}clash(t){let e=[],n=this.start,i=0;for(let r=this.pieces.length-1;r>=0;r--){let o=this.pieces[r];for(let a of o.samples)e.push({x:a.x,z:a.z,y:a.y,back:i+o.len-a.s});i+=o.len}for(let r=8;r<te.STUB;r+=8)e.push({x:n.x-Math.cos(n.th)*r,z:n.z-Math.sin(n.th)*r,y:n.y,back:i+r});for(let r of e)for(let o of t.samples)if(!(r.back+o.s<52)&&Math.abs(o.x-r.x)<8&&Math.abs(o.z-r.z)<8&&Math.abs(o.y-r.y)<8)return!0;return!1}piece(t,e,n){let i=nc(op[t],this.head,e,this.terrain,this.train,n,this.razed());return!i.blocked&&this.pieces.length>1&&this.clash(i)&&(i.blocked="Runs into your own track"),i}fan(t,e){return _s.map(n=>this.piece(n.id,t,e))}connect(){return ic(this.head,this.terrain.B,this.terrain,this.train,this.razed())}razed(){if(!this.terrain.roof)return;let t=new Set;for(let e of this.pieces)for(let n of e.razed)t.add(n);return t}add(t){if(t.blocked)throw new Error(t.blocked);return this.pieces.push(t),t}undo(){return this.pieces.pop()}regrade(t,e){let n=this.pieces,i=new s(this.terrain,this.trainId);i.pieces=n.slice(0,t);let r=this.train.maxGrade;for(let o=t;o<n.length;o++){let a=n[o],l=i.head,c=o===t?e:a.end.y,h;if(o>t+1&&Math.abs(l.g-n[o-1].end.g)<1e-7){i.pieces.push(...n.slice(o));break}if(a.joins){if(h=i.connect(),!h||h.why)return{why:h?.why||"The station join would not fit"}}else{let d=a.len,u=Math.min(pn.EASE,d*.6),p=Wn((c-l.y-l.g*u/2)/(d-u/2));if(Math.abs(p)>r+1e-6)return{why:`That needs a ${Math.abs(p).toFixed(1)}% slope. This train's limit is ${r}%`,G:p};if(h=i.piece(a.def.id,p),h.blocked)return{why:h.blocked}}i.pieces.push(h)}return{pieces:i.pieces}}setJoint(t,e){let n=this.pieces[t].end.y,i=this.regrade(t,e);if(i.pieces)return this.pieces=i.pieces,{moved:Math.abs(e-n)>1e-9};let r=i.why,o=null,a=n,l=e;for(let c=0;c<9;c++){let h=(a+l)/2,d=this.regrade(t,h);d.pieces?(o=d.pieces,a=h):l=h}return o&&Math.abs(a-n)>.05?(this.pieces=o,{moved:!0,why:r}):{moved:!1,why:r}}evenHeight(t){let e=this.pieces[t],n=this.pieces[t+1];if(!n)return e.end.y;let i=t?this.pieces[t-1].end:this.start,r=n.end.y,o=h=>Math.min(pn.EASE,h*.6),a=(h,d,u,p)=>(u-h-d*o(p)/2)/(p-o(p)/2),l=Math.min(i.y,r)-60,c=Math.max(i.y,r)+60;for(let h=0;h<40;h++){let d=(l+c)/2,u=a(i.y,i.g,d,e.len);u>a(d,u,r,n.len)?c=d:l=d}return(l+c)/2}serialize(){return this.pieces.map(t=>t.joins?["join"]:[t.def.id,t.G])}restore(t){for(let[e,n]of t){let i=e==="join"?this.connect():this.piece(e,n);if(!i||i.why||i.blocked)break;this.pieces.push(i)}}totals(){let t={len:0,climb:0,drop:0,cost:0,bridge:0,tunnel:0,steep:0,minR:1/0,razed:0};for(let e of this.pieces)t.len+=e.len,t.climb+=e.climb,t.cost+=e.cost,t.bridge+=e.bridge,t.tunnel+=e.tunnel,t.razed+=e.razed.length,t.steep=Math.max(t.steep,Wn(Math.max(...e.samples.map(n=>n.g)))),t.minR=Math.min(t.minR,e.minR);return t}},mn=class{constructor(t,e=t.done,n){let{A:i,B:r}=t.terrain,o=[],a=(c,h,d)=>{for(let u=h;u<=d;u+=6)o.push({x:c.x+Math.cos(c.th)*u,z:c.z+Math.sin(c.th)*u,y:c.y,th:c.th,k:0,g:0,w:0,s:0,gy:c.y})};a(i,-te.STUB,-6),this.from=te.STUB;for(let c of n?[...t.pieces,n]:t.pieces)for(let h=o.length>te.STUB/6?1:0;h<c.samples.length;h++)o.push({...c.samples[h]});if(e||n?.joins){let c=o[o.length-1].th,h=r.th+Math.round((c-r.th)/(2*Math.PI))*2*Math.PI;a({...r,th:h},6,te.STUB)}let l=0;o[0].s=0;for(let c=1;c<o.length;c++){let h=o[c-1],d=o[c];l+=Math.hypot(d.x-h.x,d.z-h.z),d.s=l}cp(o,!0),this.pts=o,this.len=l,this.to=e||n?.joins?l-te.STUB:l,this.i=0}at(t,e={}){let n=this.pts;t=Ce(t,0,this.len);let i=this.i;for(i>=n.length-1&&(i=0);i>0&&n[i].s>t;)i--;for(;i<n.length-2&&n[i+1].s<t;)i++;this.i=i;let r=n[i],o=n[i+1],a=Ce((t-r.s)/(o.s-r.s||1),0,1);return e.x=r.x+(o.x-r.x)*a,e.y=r.y+(o.y-r.y)*a,e.z=r.z+(o.z-r.z)*a,e.th=r.th+(o.th-r.th)*a,e.g=r.g+(o.g-r.g)*a,e.k=a<.5?r.k:o.k,e.w=a<.5?r.w:o.w,e.s=t,e}};var fp=9.81,pp=.004,sy=.7,du=s=>4.47*Math.sqrt(s*Ze.H);function Si(s,t){let e=Ge[s],n=[];if(s==="steam"){let i=wn[t.engine];n.push({type:t.engine,len:i.len,mass:i.mass});let r=0,o=0;for(let a of t.cars){let l=Xi[a];n.push({type:a,len:l.len,mass:l.tare+l.load+l.pax*.08}),r+=l.load,o+=l.pax}return dp({v:n,TE:i.TE,P:i.P,vmax:t.cars.some(a=>a!=="coach")?Math.min(i.vmax,80):i.vmax,load:r,pax:o,drag:7+t.cars.length,T:e})}n.push({type:"end",len:e.endLen,mass:e.endMass});for(let i=0;i<t.mids;i++)n.push({type:"mid",len:e.midLen,mass:e.midMass});return n.push({type:"end",len:e.endLen,mass:e.endMass,flip:!0}),dp({v:n,TE:e.TE,P:e.P,vmax:e.vmax,load:0,pax:t.mids*e.paxMid+2*e.paxEnd,drag:6+t.mids*.5,T:e})}function dp(s){let t=0,e=0;for(let n of s.v)n.off=t,t+=n.len,e+=n.mass;return s.len=t,s.mass=e,s}var mp=s=>Wn(s.g)/100+(Math.abs(s.k)>1e-6?sy/(Ze.H/Math.abs(s.k)):0);function Io(s,t="consolidation"){let e=wn[t],n=95,i=0,r=0,o=5,a=Math.floor(s.len/o),l=new Float32Array(a+1),c=Math.round(n/o),h={},d=0;for(let p=0;p<=a;p++){l[p]=mp(s.at(p*o,h)),d+=l[p],p>=c&&(d-=l[p-c]);let f=d/c;f>i&&(i=f,r=p*o-n/2)}let u=e.TE/(fp*(pp+i))-e.mass;return{tons:Ce(u*60/80,0,Ge.steam.maxCars*60),ruling:i*100,at:r}}var Co=class{constructor(t,e,{stop:n=!0}={}){this.path=t,this.spec=e,this.s=t.from-8,this.v=0,this.t=0,this.state="run",this.top=0,this.stuck=0,this.stop=n?t.len-14:t.len,this.o={};let i=t.pts,r=i.length,o=new Float32Array(r);for(let a=0;a<r;a++)o[a]=Math.min(e.vmax,Math.abs(i[a].k)>1e-6?du(1/Math.abs(i[a].k)):999)/3.6;if(n)for(let a=r-1;a>=0&&i[a].s>this.stop;a--)o[a]=0;for(let a=r-2;a>=0;a--)o[a]=Math.min(o[a],Math.sqrt(o[a+1]**2+2*e.T.brake*(i[a+1].s-i[a].s)*Ze.H));this.lim=o,this.k=0}limit(){let t=this.path.pts,e=this.k;for(;e<t.length-2&&t[e+1].s<this.s;)e++;this.k=e;let n=this.lim[e+1],i=Math.max(0,t[e+1].s-this.s)*Ze.H;return Math.min(Math.sqrt(n*n+2*this.spec.T.brake*i),Math.max(this.lim[e],n))}step(t){if(this.state!=="run")return;let{spec:e,path:n,o:i}=this,r=0;for(let c of e.v)n.at(this.s-c.off-c.len/2,i),r+=c.mass*fp*(pp+mp(i));r+=6e-4*e.drag*this.v*this.v,this.grade=Wn(n.at(this.s-e.len/2,i).g);let o=this.limit(),a=Math.min(e.TE,e.P/Math.max(this.v,.5)),l=(a-r)/e.mass;this.effort=1,this.v+l*t>o&&(l=Ce((o-this.v)/t,-e.T.brake*1.6,l),this.effort=Ce((l*e.mass+r)/a,0,1)),l=Math.min(l,e.T.accel),this.a=l,this.v=Math.max(0,this.v+l*t),this.s+=this.v*t/Ze.H,this.t+=t,this.top=Math.max(this.top,this.v*3.6),this.s>=this.stop-.4?(this.state="arrived",this.v=0):this.v<.15&&a-r<=0?(this.stuck+=t,this.stuck>6&&(this.state="stalled",this.stallGrade=this.grade)):this.stuck=0}};function Ss(s,t,e){let n=e?e.end:s.head,i=s.terrain.B,r;if(s.done||e?.joins)r=new mn(s,!0,e);else{let l=Math.hypot(i.x-n.x,i.z-n.z),c=Ro(s.train.maxGrade),h=Ce((i.y-n.y)/Math.max(l,1),-c,c),d=Math.atan2(i.z-n.z,i.x-n.x),u=[];for(let f=0;f<=l;f+=20)u.push({x:n.x+Math.cos(d)*f,z:n.z+Math.sin(d)*f,y:n.y+h*f,th:d,g:h,k:0,w:0,s:f});let p={samples:u,joins:!0};r=new mn({terrain:s.terrain,pieces:e?[...s.pieces,e]:s.pieces,done:!1},!0,p)}let o=new Co(r,t),a=0;for(;o.state==="run"&&a++<6e3;)o.step(1);return{time:o.state==="arrived"?o.t:1/0,top:o.top,avg:o.state==="arrived"?(r.len-r.from)*Ze.H/o.t*3.6:0,state:o.state}}function*sc(s,t,{from:e,maxUp:n=9,minR:i=0,budgetNodes:r=3e3,greed:o=1.15,tries:a=3}={}){let l=Ge[t],c=s.B,h=.034*l.costMul,d=e||{...s.A,g:0},u=ry(s,c,l,Math.min(l.maxGrade,n)),p=Math.cos(c.th),f=Math.sin(c.th),x=Math.max(i,l.minR),m=U=>(c.x-U.x)*p+(c.z-U.z)*f,g=U=>{let W=Math.max(0,m(U)),j=Math.abs(-(c.x-U.x)*f+(c.z-U.z)*p),nt=Math.abs(Math.atan2(Math.sin(U.th-c.th),Math.cos(U.th-c.th)));return Math.max(0,j-W*W/(4*x))*1.5+Math.max(0,nt*x-W*.5)},v=U=>(u(U)+g(U)*h*2+Math.max(0,Math.abs(c.y-U.y)/.05-Math.hypot(c.x-U.x,c.z-U.z))*1.5*h)*o,b=[],y=U=>{let W=b.push(U)-1;for(;W;){let j=W-1>>1;if(b[j].f<=b[W].f)break;[b[W],b[j]]=[b[j],b[W]],W=j}},w=()=>{let U=b[0],W=b.pop();if(b.length){b[0]=W;let j=0;for(;;){let nt=2*j+1;if(nt>=b.length||(nt+1<b.length&&b[nt+1].f<b[nt].f&&nt++,b[j].f<=b[nt].f))break;[b[j],b[nt]]=[b[nt],b[j]],j=nt}}return U},M=t==="speed",[_,S]=M?[16,.11]:[22,.22],L=new Map,A=U=>`${Math.round(U.x/_)},${Math.round(U.z/_)},${Math.round(U.th/S)},${Math.round(U.y/5)}${M?","+Math.round(U.g/.05):""}`,R=Math.min(l.maxGrade,n),C=["fit",0,R,R/2,-l.maxGrade,-l.maxGrade/2];y({pose:d,g:0,f:v(d),via:null,up:null});let I=null,F=0;for(;b.length&&F<r;){let U=w();if(I&&U.f>=I.g)break;let W=A(U.pose);if(L.has(W)&&L.get(W)<=U.g)continue;L.set(W,U.g),F++,F%40===0&&(yield F/r);let j=ic(U.pose,c,s,l);if(j&&!j.why&&Wn(Math.max(...j.samples.map(nt=>nt.g)))<=R+.05&&j.minR>=i){let nt=U.g+j.cost;(!I||nt<I.g)&&(I={g:nt,via:"join",up:U})}for(let nt of _s)if(!(nt.R&&(nt.R<l.minR||nt.R<i))&&!(nt.len===40&&U.via))for(let Rt of C){let Z=nc(nt,U.pose,Rt,s,l,Math.min(t==="speed"?2.8:1.5,R));if(Z.blocked||Z.G>R+.01||Math.abs(Z.end.th-c.th)>2.4||m(Z.end)<30)continue;let ht=U.g+Z.cost+(nt.R?.3:.12)*l.costMul;y({pose:Z.end,g:ht,f:ht+v(Z.end),via:[nt,Z.G],up:U})}}if(!I)return a>1?yield*sc(s,t,{from:e,maxUp:n,minR:i,budgetNodes:r,tries:a-1,greed:o<1.6?1.8:3.2}):null;let k=[],V=[],N=new Set;for(let U=I;U&&U.via;U=U.up)k.unshift(U.via);let X=d;for(let U of k){let W=U==="join"?ic(X,c,s,l,N):nc(U[0],X,U[1],s,l,1.5,N);for(let j of W.razed)N.add(j);V.push(W),X=W.end}return{pieces:V,cost:V.reduce((U,W)=>U+W.cost,0),nodes:F}}function ry(s,t,e,n){let r=Math.floor(s.W/40),o=Math.floor(s.D/40),a=new Float64Array(r*o).fill(1/0),l=new Float32Array(r*o),c=new Float32Array(r*o);for(let f=0;f<o;f++)for(let x=0;x<r;x++){let m=0;for(let[g,v]of[[.25,.25],[.75,.25],[.25,.75],[.75,.75],[.5,.5]])m+=s.at((x+g)*40,(f+v)*40);if(l[f*r+x]=m/5,s.roof){let g=new Set,v=0;for(let b=2;b<40;b+=6)for(let y=2;y<40;y+=6){let w=s.building(x*40+b,f*40+y);w&&w.kind!=="road"&&!g.has(w.id)&&(g.add(w.id),v+=w.solid?6:w.val)}c[f*r+x]=v/40/40*9/e.costMul}}let h=n*.025,d=[],u=Math.min(r-1,t.x/40|0),p=Math.min(o-1,t.z/40|0);for(a[p*r+u]=0,d.push([0,u,p]);d.length;){let f=0;for(let v=1;v<d.length;v++)d[v][0]<d[f][0]&&(f=v);let[x,m,g]=d[f];if(d[f]=d[d.length-1],d.pop(),!(x>a[g*r+m]))for(let v=-1;v<=1;v++)for(let b=-1;b<=1;b++){let y=m+v,w=g+b;if(!v&&!b||y<0||w<0||y>=r||w>=o)continue;let M=Math.hypot(v,b)*40,_=Math.abs(l[w*r+y]-l[g*r+m]),S=Math.max(0,_-h*M),L=Math.min(.3,.034+.012*S+(l[w*r+y]<3?.05:0)+c[w*r+y]+(s.inCity((y+.5)*40,(w+.5)*40)?.05:0)),A=x+M*L*e.costMul;A<a[w*r+y]&&(a[w*r+y]=A,d.push([A,y,w]))}}return f=>{let x=Math.min(r-1.01,Math.max(0,f.x/40-.5)),m=Math.min(o-1.01,Math.max(0,f.z/40-.5)),g=x|0,v=m|0,b=x-g,y=m-v,w=v*r+g;return(a[w]*(1-b)+a[w+1]*b)*(1-y)+(a[w+r]*(1-b)+a[w+r+1]*b)*y}}var gp="traintracks.v1",xp={read(){try{return JSON.parse(localStorage.getItem(gp))||{}}catch{return{}}},write(s){try{localStorage.setItem(gp,JSON.stringify(s))}catch{}}},oy={freight:{engine:"consolidation",livery:"black",cars:["hopper","hopper","boxcar","logs","tank","hopper","boxcar","hopper","tank"]},coach:{engine:"pacific",livery:"green",cars:Array(6).fill("coach")},speed:{livery:"arctic",mids:4}},rc=class{constructor(){let t=xp.read();t.v!==2&&(delete t.stars,delete t.tracks,delete t.budgets,delete t.seeds,t.v=2),this.d={stars:{},tracks:{},consist:{},budgets:{},seen:{},sound:!0,seeds:{},...t}}put(){xp.write(this.d)}consist(t){var e;return(e=this.d.consist)[t]||(e[t]=structuredClone(oy[t]))}};var fu={valley:{7:{freight:[123,540],coach:[110,990],speed:[358,410]},10:{freight:[113,540],coach:[107,930],speed:[348,410]},11:{freight:[115,540],coach:[116,990],speed:[369,400]},12:{freight:[112,540],coach:[94,900],speed:[296,400]},13:{freight:[116,540],coach:[108,1030],speed:[349,430]},14:{freight:[118,540],coach:[107,960],speed:[293,490]},15:{freight:[123,540],coach:[108,1030],speed:[370,400]},16:{freight:[117,540],coach:[103,1e3],speed:[325,400]},17:{freight:[121,540],coach:[105,890],speed:[311,400]},18:{freight:[125,540],coach:[108,980],speed:[453,400]},19:{freight:[104,540],coach:[99,960],speed:[322,410]},20:{freight:[97,540],coach:[93,860],speed:[276,390]},21:{freight:[119,540],coach:[104,970],speed:[324,430]},22:{freight:[109,540],coach:[95,920],speed:[313,410]},24:{freight:[127,540],coach:[113,1e3],speed:[358,410]},25:{freight:[111,540],coach:[99,930],speed:[294,400]},26:{freight:[125,540],coach:[102,950],speed:[324,400]},28:{freight:[108,540],coach:[102,900],speed:[324,420]},29:{freight:[127,540],coach:[109,950],speed:[331,400]},30:{freight:[102,540],coach:[92,880],speed:[303,400]},31:{freight:[124,540],coach:[104,890],speed:[332,410]},32:{freight:[109,540],coach:[106,940],speed:[324,490]}},mountain:{3:{freight:[113,420],coach:[106,970],speed:[453,410]},11:{freight:[122,420],coach:[109,1e3],speed:[327,410]},12:{freight:[112,420],coach:[110,890],speed:[326,410]},14:{freight:[112,420],coach:[110,980],speed:[364,410]},15:{freight:[121,420],coach:[105,950],speed:[363,410]},16:{freight:[120,420],coach:[116,970],speed:[336,410]},17:{freight:[116,420],coach:[119,950],speed:[340,410]},18:{freight:[125,420],coach:[119,960],speed:[369,410]},19:{freight:[117,420],coach:[111,940],speed:[347,420]},20:{freight:[113,420],coach:[99,950],speed:[321,480]},22:{freight:[124,420],coach:[111,990],speed:[329,490]},23:{freight:[111,420],coach:[108,930],speed:[311,440]},24:{freight:[112,420],coach:[101,1010],speed:[338,410]},25:{freight:[123,420],coach:[105,920],speed:[327,410]},26:{freight:[112,420],coach:[106,990],speed:[304,410]},27:{freight:[111,420],coach:[109,900],speed:[333,400]},28:{freight:[105,420],coach:[108,980],speed:[309,400]},29:{freight:[108,420],coach:[106,950],speed:[314,460]},30:{freight:[127,420],coach:[111,930],speed:[341,410]},31:{freight:[118,420],coach:[113,1060],speed:[349,490]},32:{freight:[124,420],coach:[111,970],speed:[454,400]}},city:{5:{freight:[213,480],coach:[206,1040],speed:[608,470]},10:{freight:[218,480],coach:[216,1040],speed:[806,460]},11:{freight:[206,480],coach:[238,1110],speed:[680,470]},12:{freight:[233,480],coach:[228,1030],speed:[620,460]},13:{freight:[217,480],coach:[205,1040],speed:[659,470]},14:{freight:[230,480],coach:[190,1110],speed:[695,480]},15:{freight:[201,480],coach:[210,1040],speed:[676,470]},16:{freight:[206,480],coach:[203,1030],speed:[609,460]},17:{freight:[201,480],coach:[210,1030],speed:[619,460]},18:{freight:[241,480],coach:[243,1090],speed:[636,470]},19:{freight:[204,480],coach:[211,1080],speed:[627,470]},20:{freight:[312,480],coach:[282,1070],speed:[843,480]},21:{freight:[252,480],coach:[233,1160],speed:[596,580]},22:{freight:[251,480],coach:[234,1100],speed:[663,470]},23:{freight:[248,480],coach:[247,1050],speed:[900,470]},24:{freight:[223,480],coach:[217,1060],speed:[757,470]},25:{freight:[244,480],coach:[228,1050],speed:[615,460]},26:{freight:[207,480],coach:[229,1110],speed:[593,470]},27:{freight:[210,480],coach:[220,1080],speed:[607,470]},28:{freight:[218,480],coach:[240,1040],speed:[625,470]},29:{freight:[251,480],coach:[244,1130],speed:[856,530]},30:{freight:[263,480],coach:[284,1100],speed:[886,460]},31:{freight:[233,480],coach:[235,1070],speed:[850,460]},32:{freight:[224,480],coach:[262,1040],speed:[649,470]}},ranges:{4:{freight:[208,360],coach:[204,1410],speed:[643,540]},10:{freight:[209,360],coach:[190,1470],speed:[579,640]},11:{freight:[200,360],coach:[210,1510],speed:[601,550]},12:{freight:[200,360],coach:[188,1360],speed:[801,550]},13:{freight:[213,360],coach:[195,1460],speed:[624,620]},15:{freight:[218,360],coach:[188,1460],speed:[694,540]},16:{freight:[198,360],coach:[198,1380],speed:[619,550]},17:{freight:[213,360],coach:[220,1460],speed:[638,690]},18:{freight:[197,360],coach:[196,1380],speed:[695,560]},19:{freight:[202,360],coach:[202,1390],speed:[596,550]},20:{freight:[211,360],coach:[202,1440],speed:[780,550]},21:{freight:[200,360],coach:[191,1500],speed:[630,650]},22:{freight:[192,360],coach:[199,1330],speed:[599,550]},23:{freight:[194,360],coach:[189,1440],speed:[609,550]},24:{freight:[203,360],coach:[186,1420],speed:[592,550]},25:{freight:[206,360],coach:[193,1460],speed:[636,700]},26:{freight:[195,360],coach:[189,1370],speed:[574,550]},27:{freight:[200,360],coach:[186,1440],speed:[823,550]},28:{freight:[207,360],coach:[202,1400],speed:[602,550]},29:{freight:[210,360],coach:[200,1520],speed:[633,720]},30:{freight:[204,360],coach:[200,1410],speed:[640,660]},31:{freight:[204,360],coach:[204,1480],speed:[604,550]},32:{freight:[220,360],coach:[189,1430],speed:[636,550]},33:{freight:[212,360],coach:[198,1400],speed:[693,550]}}};function oc(s,t,e=Xe[s].seed){let[n,i]=ap[s][t],r=fu[s]?.[e]?.[t],o=t==="freight"?{tons:r?r[1]:i}:t==="coach"?{pax:i,time:r?r[1]:0}:{time:r?r[1]:0};return{id:`${s}-${t}-${e}`,env:s,type:t,seed:e,train:t==="speed"?"speed":"steam",title:n,goal:o,budget:r?r[0]:null}}var ay=s=>s.type==="coach"?{engine:"pacific",cars:Array(s.goal.pax/60).fill("coach")}:{mids:4};function _p(s,t,e){let n=new bs(t,s.train);n.pieces=e.pieces;let i={...s.goal};return s.type==="freight"?i.tons=Math.max(60,Math.min(i.tons,Math.floor(Io(new mn(n)).tons/60)*60)):i.time=Math.ceil(Ss(n,Si(s.train,ay(s))).time*1.1/10)*10,{budget:Math.round(e.cost*1.2),goal:i}}function ac(s){if(s.type==="speed")return[{minR:400},{minR:180}];let t=s.type==="freight"?wn.consolidation:wn.pacific,e=s.type==="freight"?s.goal.tons*80/60:s.goal.pax/60*43,n=Math.min(4,(t.TE/(9.81*(e+t.mass))-.004)*100-.15);return[{maxUp:n},{maxUp:Math.min(4,n+.6)}]}var vp=(s,t)=>{let e=Object.keys(fu[s]).map(Number).filter(n=>n!==t);return e[Math.floor(Math.random()*e.length)]};function lc(s,t,e,n){if(s.type==="freight"){let o=new mn(t,!1,n),a=Io(o,e.engine);return{v:a.tons,goal:s.goal.tons,ok:a.tons>=s.goal.tons,up:!0,ruling:a.ruling,at:a.at}}let i=s.type==="coach"?{...e,cars:Array(Math.ceil(s.goal.pax/60)).fill("coach")}:e,r=Ss(t,Si(s.train,i),n);return{v:r.time,goal:s.goal.time,ok:r.time<=s.goal.time,up:!1,top:r.top,avg:r.avg}}function yp(s,t,e){let n=e.spec,i=t.totals(),r=e.state==="arrived",o=r&&(s.type==="freight"?n.load>=s.goal.tons:s.type==="coach"?n.pax>=s.goal.pax&&e.t<=s.goal.time:e.t<=s.goal.time),a=r&&i.cost<=s.budget;return{arrived:r,goal:o,budget:a,stars:r+o+a}}var gn=s=>isFinite(s)?`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,"0")}`:"Stalls";function Mp(s,t){let e=tc(5),n=new Uint8Array(s*s*4),i=new Float32Array(s*s),r=8,o=(l,c,h)=>{let d=l/s*h,u=c/s*h,p=l/s,f=c/s;return(e.n2(d,u)*(1-p)+e.n2(d-h,u)*p)*(1-f)+(e.n2(d,u-h)*(1-p)+e.n2(d-h,u-h)*p)*f};for(let l=0;l<s;l++)for(let c=0;c<s;c++)i[l*s+c]=o(c,l,r)*.5+o(c,l,r*2.5)*.3+o(c,l,r*6)*.22;for(let l=0;l<s;l++)for(let c=0;c<s;c++){let h=(l*s+c)*4,d=i[l*s+c];if(t){let u=i[l*s+(c+1)%s]-d,p=i[(l+1)%s*s+c]-d;n[h]=128-u*520,n[h+1]=128-p*520,n[h+2]=255}else n[h]=Ce(128+d*150,0,255),n[h+1]=Ce(128+o(c,l,3)*160,0,255),n[h+2]=Ce(128+o(c,l,14)*160,0,255);n[h+3]=255}let a=new os(n,s,s);return a.wrapS=a.wrapT=Kn,a.magFilter=$e,a.minFilter=vi,a.generateMipmaps=!0,a.anisotropy=8,a.needsUpdate=!0,a}var pu,cc,hc=class{constructor(t){this.t=t;let{nx:e,nz:n}=t,i=this.geo=new pe,r=e*n,o=te.CELL;pu||(pu=Mp(256,!1)),cc||(cc=Mp(256,!0));let a=new Float32Array(r*3),l=!!t.zone;this.cut=new Float32Array(r);for(let f=0,x=0;f<n;f++)for(let m=0;m<e;m++,x++)a[x*3]=m*o,a[x*3+1]=t.h[x],a[x*3+2]=f*o;i.setAttribute("position",new we(a,3)),i.setAttribute("normal",new we(new Float32Array(r*3),3)),i.setAttribute("aCut",new we(this.cut,1)),l&&i.setAttribute("aZone",new we(t.zone,1)),this.h=a,this.normals(0,0,e-1,n-1);let c=this.mat=new ye({roughness:.95,metalness:0});this.u={uTN:{value:pu},uContour:{value:1},uMtn:{value:t.look==="mountain"?1:0},uCity:{value:l?new xe(t.origin.x,t.origin.z,t.origin.c,t.origin.s):new xe},uM:{value:Array.from({length:16},()=>new xe(0,0,-999,0))},uTown:{value:new xe(t.A.x,t.A.z,t.B.x,t.B.z)}},l&&(c.defines={...c.defines,URBAN:1}),c.onBeforeCompile=f=>{Object.assign(f.uniforms,this.u),f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
#ifdef URBAN
attribute float aZone; varying float vZ;
#endif
attribute float aCut; varying float vCut; varying vec3 vW; varying vec3 vWN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
#ifdef URBAN
vZ = aZone;
#endif
vCut = aCut; vW = position; vWN = normal;`),f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
        
        #ifdef URBAN
        varying float vZ; uniform vec4 uCity;
        #endif
        uniform sampler2D uTN; uniform float uContour, uMtn; uniform vec4 uTown; uniform vec4 uM[16]; varying float vCut; varying vec3 vW; varying vec3 vWN;`).replace("#include <color_fragment>",`
        for (int i = 0; i < 16; i++) { vec3 q = vW - uM[i].xzy; float c = cos(uM[i].w), s = sin(uM[i].w), a = q.x * c + q.z * s; if (a > -2. && a < 13. && abs(q.z * c - q.x * s) < 3.3 && q.y > -.5 && q.y < 6.8) discard; }   // tunnel mouths
        vec3 n1 = texture2D(uTN, vW.xz * .0061).rgb, n2 = texture2D(uTN, vW.xz * .031).rgb, n3 = texture2D(uTN, vW.xz * .17).rgb;
        vec3 WN = normalize(vWN); float st = smoothstep(.88, .66, WN.y); if (st > 0.) { vec2 aw = abs(WN.xz) / (abs(WN.x) + abs(WN.z) + .001);   // side-on projection so cliffs do not smear
          n2 = mix(n2, texture2D(uTN, vW.xy * .031).rgb * aw.y + texture2D(uTN, vW.zy * .031).rgb * aw.x, st); n3 = mix(n3, texture2D(uTN, vW.xy * .13).rgb * aw.y + texture2D(uTN, vW.zy * .13).rgb * aw.x, st); }
        float up = WN.y, H = vW.y, nz = n1.r * .5 + n2.r * .3 + n3.r * .2;
        vec3 grassA = vec3(.125,.205,.05), grassB = vec3(.235,.29,.085), dry = vec3(.36,.33,.14);
        vec3 c = mix(grassA, grassB, smoothstep(.35,.65, n1.g * .6 + n2.r * .4)); c = mix(c, dry, smoothstep(.55,.8,n1.b*.5+n2.g*.5) * .55);
        // farmland: patchwork fields on the flatter valley floor
        float farm = (1. - uMtn) * smoothstep(.965,.99,up) * smoothstep(1.8,3.5,H) * smoothstep(34.,22.,H);
        #ifdef URBAN
        farm *= step(vZ, .02);
        #endif
        vec2 fq = vec2(vW.x * .82 + vW.z * .57, -vW.x * .57 + vW.z * .82) / vec2(74., 52.); fq.x += floor(fq.y) * .37; vec2 fi = floor(fq), ff = fract(fq);
        float fr = fract(sin(dot(fi, vec2(12.99,78.23))) * 43758.5), edge = min(min(ff.x,1.-ff.x)*74., min(ff.y,1.-ff.y)*52.);
        vec3 fc = fr < .25 ? vec3(.42,.36,.11) : fr < .45 ? vec3(.17,.27,.06) : fr < .6 ? vec3(.24,.17,.09) : fr < .72 ? vec3(.3,.34,.1) : c;
        if (fr < .72) { fc *= .93 + .13 * sin((fr < .4 ? ff.x * 74. : ff.y * 52.) * 2.4) * smoothstep(420., 90., vViewPosition.z); }
        fc = mix(vec3(.07,.12,.035), fc, smoothstep(.7, 1.6, edge)); c = mix(c, fc, farm * .85);
        // alpine meadow, scree, rock and snow
        vec3 alp = mix(vec3(.15,.2,.075), vec3(.27,.27,.13), n1.g); c = mix(c, alp, uMtn);
        float strat = sin((H + n1.r * 14.) * .9) * .5 + .5; vec3 rock = mix(vec3(.24,.225,.205), vec3(.42,.39,.35), n2.r * .55 + strat * .25 + n3.r * .2); rock = mix(rock, vec3(.33,.25,.17), (1.-uMtn)*.6);
        c = mix(c, rock, smoothstep(.86,.7, up + (n2.r-.5)*.16)); c = mix(c, rock * 1.05, uMtn * smoothstep(92.,128., H + (n1.r-.5)*50.));
        c = mix(c, vec3(.86,.9,.95), uMtn * smoothstep(118.,142., H + (nz-.5)*60.) * smoothstep(.55,.74, up));
        // shore
        c = mix(vec3(.44,.38,.26) * (.85+.3*n3.r), c, smoothstep(.6, 2.6, H + n2.r * 1.2)); c = mix(c, vec3(.05,.1,.09), smoothstep(-.2,-4.,H));
        #ifdef URBAN
        { // streets, on the same grid that src/core/city.js builds along
          vec2 q = vW.xz - uCity.xy; float U = q.x * uCity.z + q.y * uCity.w, V = -q.x * uCity.w + q.y * uCity.z, far = smoothstep(900., 200., vViewPosition.z); vec3 tar = vec3(.075,.078,.082) * (.85 + .4 * n3.r), kerb = vec3(.34,.33,.31) * (.85 + .3 * n3.g);
          if (vZ > 1.5) {
            float jv = floor(V / 68. + .5), dv = abs(V - jv * 68.), du = abs(U - floor(U / 92. + .5) * 92.), big = step(abs(mod(jv + .5, 3.) - .5), .1), hv = mix(7., 16., big), w = fwidth(U) + fwidth(V) + .02;
            float rv = 1. - smoothstep(hv - w, hv + w, dv), ru = 1. - smoothstep(7. - w, 7. + w, du), road = max(rv, ru); vec3 pave = mix(kerb, kerb * .8, step(.92, max(fract(U / 2.5), fract(V / 2.5))) * far);
            if (vZ > 2.5) pave = mix(c * 1.1, vec3(.42,.36,.25), 1. - smoothstep(1.2, 1.6, abs(mod(U + V, 74.) - 37.)));
            vec3 rd = tar; float cross_ = rv * ru; rd = mix(rd, vec3(.62,.5,.12), (1. - cross_) * far * .8 * (step(dv, .16) * (1. - big) * step(ru, .01) + step(du, .16) * step(rv, .01)));                 // centre lines
            float lane = abs(abs(dv - 9.) - 0.); rd = mix(rd, vec3(.6), big * (1. - cross_) * far * step(lane, .13) * step(.5, fract(U / 7.)) * step(ru, .01)); rd = mix(rd, vec3(.13,.2,.06), big * step(dv, 2.4) * step(ru, .01));       // lanes and a green median
            rd = mix(rd, vec3(.6), far * .75 * step(.5, fract(V / 1.5)) * rv * (1. - ru) * step(du, 10.) * step(7.6, du) * step(2.4 * big, dv));                                                                                     // crossings
            c = mix(pave, rd, road); if (H < 7.) c = mix(vec3(.33,.31,.28) * (.8 + .4 * n3.r), c, smoothstep(5., 7., H));
          } else if (vZ > .5) {
            float V2 = V + 9. * sin(U / 95.), dv = abs(V2 - floor(V2 / 66. + .5) * 66.), du = abs(U - floor(U / 118. + .5) * 118.), d = min(du, dv), w = fwidth(U) + fwidth(V) + .02; vec2 lot = floor(vec2(U / 17.5, V2 / 33.));
            vec3 lawn = mix(vec3(.13,.24,.06), vec3(.22,.32,.1), fract(sin(dot(lot, vec2(3.7, 9.1))) * 913.)) * (.85 + .3 * n3.r); c = mix(lawn, kerb * 1.05, (1. - smoothstep(5.9, 5.9 + w, d))); c = mix(c, tar * 1.25, 1. - smoothstep(4.5 - w, 4.5 + w, d));
          }
        }
        #endif
        // town ground, and earth opened up by cuttings and banks
        float td = min(distance(vW.xz, uTown.xy), distance(vW.xz, uTown.zw)); 
        c = mix(c, mix(vec3(.3,.25,.17), vec3(.42,.37,.28), n3.r) * (.8 + .4*n2.r), vCut * (up > .9 ? .8 : .92));
        c *= .78 + .44 * n3.r * smoothstep(700., 60., vViewPosition.z) + .22 * smoothstep(60.,700., vViewPosition.z);
        if (uContour > .01) { float k = H / 5., f = fract(k), w = fwidth(k) * 1.1, l = 1. - smoothstep(0., w, min(f, 1. - f)); float big = step(.5, 1. - abs(mod(floor(k + .5), 5.))) ; c = mix(c, vec3(.05,.07,.06), l * uContour * (.2 + .3 * big) * step(.5, H)); }
        diffuseColor.rgb *= c;`).replace("#include <normal_fragment_maps>","vec3 b1 = texture2D(uTN, vW.xz * .055).rgb; float bx = texture2D(uTN, (vW.xz + vec2(.6,0.)) * .055).r - b1.r, bz = texture2D(uTN, (vW.xz + vec2(0.,.6)) * .055).r - b1.r; normal = normalize(normal - (viewMatrix * vec4(bx, 0., bz, 0.)).xyz * (.75 + .4 * smoothstep(.9,.7,WN.y)) * smoothstep(900., 150., vViewPosition.z));")},this.mesh=new ee;let h=50;for(let f=0;f<n-1;f+=h)for(let x=0;x<e-1;x+=h){let m=Math.min(e-1,x+h),g=Math.min(n-1,f+h),v=new Uint32Array((m-x)*(g-f)*6),b=0,y=1e9,w=-1e9;for(let S=f;S<g;S++)for(let L=x;L<m;L++){let A=S*e+L,R=A+1,C=A+e,I=C+1;L+S&1?v.set([A,C,R,R,C,I],b):v.set([A,C,I,A,I,R],b),b+=6,y=Math.min(y,t.h[A]),w=Math.max(w,t.h[A])}let M=new pe;for(let S in i.attributes)M.setAttribute(S,i.attributes[S]);M.setIndex(new we(v,1)),M.boundingSphere=new In(new D((x+m)/2*o,(y+w)/2,(f+g)/2*o),Math.hypot((m-x)*o,(g-f)*o,w-y+24)/2);let _=new ue(M,c);_.receiveShadow=_.castShadow=!0,this.mesh.add(_)}let d=this.wm=new ye({color:"#1d4a4c",roughness:.09,metalness:.1,normalMap:cc,normalScale:new rt(.35,.35),transparent:!0,opacity:.87,envMapIntensity:1.2}),u=new un(t.W,t.D);u.rotateX(-Math.PI/2);let p=u.attributes.uv;for(let f=0;f<p.count;f++)p.setXY(f,p.getX(f)*t.W/46,p.getY(f)*t.D/46);this.water=new ue(u,d),this.water.position.set(t.W/2,t.WATER,t.D/2),this.water.receiveShadow=!0,this.group=new ee,this.group.add(this.mesh,this.water,this.skirt())}skirt(){let{t}=this,e=te.CELL,n=[],i=[],r=-26,o=(c,h,d,u,p,f)=>{n.push(c,d,h,c,r,h,u,f,p,u,f,p,c,r,h,u,r,p);for(let[x,m]of[[d,d],[r,d],[f,f],[f,f],[r,d],[r,f]]){let g=Ce((m-x)/40,0,1);i.push(.34-.2*g,.26-.15*g,.18-.1*g)}},a=(c,h)=>Math.max(t.h[h*t.nx+c],-2);for(let c=0;c<t.nx-1;c++)o((c+1)*e,0,a(c+1,0),c*e,0,a(c,0)),o(c*e,t.D,a(c,t.nz-1),(c+1)*e,t.D,a(c+1,t.nz-1));for(let c=0;c<t.nz-1;c++)o(0,c*e,a(0,c),0,(c+1)*e,a(0,c+1)),o(t.W,(c+1)*e,a(t.nx-1,c+1),t.W,c*e,a(t.nx-1,c));let l=new pe;return l.setAttribute("position",new Wt(n,3)),l.setAttribute("color",new Wt(i,3)),l.computeVertexNormals(),new ue(l,new ye({vertexColors:!0,roughness:1,side:Ee}))}normals(t,e,n,i){let{nx:r,nz:o}=this.t,a=this.h,l=this.geo.attributes.normal.array,c=te.CELL;for(let h=Math.max(0,e);h<=Math.min(o-1,i);h++)for(let d=Math.max(0,t);d<=Math.min(r-1,n);d++){let u=h*r+d,p=d?u-1:u,f=d<r-1?u+1:u,x=h?u-r:u,m=h<o-1?u+r:u,g=(a[p*3+1]-a[f*3+1])/((f-p)*c),v=(a[x*3+1]-a[m*3+1])/((m-x)/r*c),b=1/Math.hypot(g,1,v);l[u*3]=g*b,l[u*3+1]=b,l[u*3+2]=v*b}this.geo.attributes.normal.needsUpdate=!0}carve(t){let{nx:e,nz:n,h:i}=this.t,r=te.CELL,o=this.h,a=9,l=e,c=0,h=n,d=0,u=this.dirty;if(u)for(let g=u[1];g<=u[3];g++)for(let v=u[0];v<=u[2];v++){let b=g*e+v;o[b*3+1]=i[b],this.cut[b]=0}let p=new Map,f=[];for(let g=1;g<t.length;g++){let v=t[g-1],b=t[g];v.w===Be!=(b.w===Be)&&Math.hypot(v.x-b.x,v.z-b.z)<20&&f.push(v.w===Be?[v,-1]:[b,1])}let x=(g,v)=>f.some(([b,y])=>{let w=g-b.x,M=v-b.z,_=(w*Math.cos(b.th)+M*Math.sin(b.th))*y;return _>.5&&_<16&&Math.abs(-w*Math.sin(b.th)+M*Math.cos(b.th))<22});for(let g of t){if(g.w!==Ms)continue;let v=Math.round(g.x/r),b=Math.round(g.z/r);for(let y=Math.max(0,b-a);y<=Math.min(n-1,b+a);y++)for(let w=Math.max(0,v-a);w<=Math.min(e-1,v+a);w++){let M=y*e+w,_=Math.hypot(w*r-g.x,y*r-g.z),S=p.get(M);(!S||_<S[0])&&p.set(M,[_,g.y-.62])}}for(let[g,[v,b]]of p){if(f.length&&x(g%e*r,(g/e|0)*r))continue;let y=i[g],w=7.6,M=y;if(v<=w)M=b;else{let L=b+(v-w)*1.15,A=b-(v-w)*.72;M=Ce(y,A,L)}let _=g%e,S=g/e|0;(M!==y||v<=w)&&(o[g*3+1]=M,this.cut[g]=Ce(Math.abs(M-y)/1.4,0,1)*(v<=w?.75:1)),l=Math.min(l,_),c=Math.max(c,_),h=Math.min(h,S),d=Math.max(d,S)}this.u.uM.value.forEach((g,v)=>{let b=f[v];b?g.set(b[0].x,b[0].z,b[0].y,b[0].th+(b[1]<0?Math.PI:0)):g.set(0,0,-999,0)}),this.dirty=c>=l?[l,h,c,d]:null;let m=[u,this.dirty].filter(Boolean);m.length&&this.normals(Math.min(...m.map(g=>g[0]))-1,Math.min(...m.map(g=>g[1]))-1,Math.max(...m.map(g=>g[2]))+1,Math.max(...m.map(g=>g[3]))+1);for(let g of["position","aCut"])this.geo.attributes[g].needsUpdate=!0}tick(t){cc.offset.set(t*.012,t*.021)}};function Sp(s,t=!1){let e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new pe;l.morphTargetsRelative=a;let c=0;for(let h=0;h<s.length;++h){let d=s[h],u=0,p=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in d.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(d.attributes[f]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in d.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[f].length!==s[0].morphAttributes[f].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+f+'" morph attribute.'),null;o[f]===void 0&&(o[f]=[]),o[f].push(d.morphAttributes[f]),p++}if(p!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let f;if(e)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0,d=[];for(let u=0;u<s.length;++u){let p=s[u].index;for(let f=0;f<p.count;++f)d.push(p.getX(f)+h);h+=s[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=bp(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in o){let d=o[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let p=[];for(let x=0;x<o[h].length;++x)p.push(o[h][x][u]);let f=bp(p);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(f)}}}return l}function bp(s){let t,e,n,i=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=h.isInterleavedBufferAttribute?ln:h.gpuType;if(i===-1&&(i=d),i!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new we(o,e,n),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let u=0,p=h.count;u<p;u++)for(let f=0;f<e;f++){let x=h.getComponent(u,f);a.setComponent(u+d,f,x)}}else o.set(h.array,l);l+=h.count*e}return i!==void 0&&(a.gpuType=i),a}var ly=new Float64Array(1),cS=new Int32Array(ly.buffer);var wp={paint:new ds({vertexColors:!0,metalness:.25,roughness:.42,clearcoat:.6,clearcoatRoughness:.25}),metal:new ye({vertexColors:!0,metalness:.92,roughness:.32}),iron:new ye({vertexColors:!0,metalness:.55,roughness:.58}),matte:new ye({vertexColors:!0,metalness:0,roughness:.92}),glass:new ye({vertexColors:!0,metalness:.4,roughness:.08}),glow:new Ye({vertexColors:!0,toneMapped:!1})};wp.matte.side=Ee;var uc=new kt,mu=new ne,cy=new Oe,hy=new We,qi=(s,t,e)=>new D(s,t,e),de=class{constructor(){this.parts={},this.stack=[new ne]}at(t,e,n,i,r=0,o=0,a=0,l=1){let c=new ne().compose(qi(t,e,n),new Oe().setFromEuler(new We(r,o,a)),qi(...Array.isArray(l)?l:[l,l,l]));return this.stack.push(this.stack[this.stack.length-1].clone().multiply(c)),i(this),this.stack.pop(),this}add(t,e,n,i=0,r=0,o=0,a=0,l=0,c=0){var u;let h=t.index?t.toNonIndexed():t.clone();for(let p of Object.keys(h.attributes))["position","normal","uv","color"].includes(p)||h.deleteAttribute(p);if(mu.compose(qi(i,r,o),cy.setFromEuler(hy.set(a,l,c)),qi(1,1,1)).premultiply(this.stack[this.stack.length-1]),h.applyMatrix4(mu),mu.determinant()<0)for(let p in h.attributes){let f=h.attributes[p],x=f.itemSize;for(let m=0;m<f.count;m+=3)for(let g=0;g<x;g++){let v=f.array[(m+1)*x+g];f.array[(m+1)*x+g]=f.array[(m+2)*x+g],f.array[(m+2)*x+g]=v}}let d=h.attributes.position.count;if(!h.attributes.color){uc.set(n);let p=new Float32Array(d*3);for(let f=0;f<d;f++)p[f*3]=uc.r,p[f*3+1]=uc.g,p[f*3+2]=uc.b;h.setAttribute("color",new we(p,3))}return h.attributes.uv||h.setAttribute("uv",new we(new Float32Array(d*2),2)),((u=this.parts)[e]||(u[e]=[])).push(h),this}box(t,e,n,i,r,o,a,l,c,h,d){return this.add(new Pn(n,i,r),t,e,o,a,l,c,h,d)}cx(t,e,n,i,r,o,a,l=20,c=n){return this.add(new hn(c,n,i,l),t,e,r,o,a,0,0,-Math.PI/2)}cy(t,e,n,i,r,o,a,l=16,c=n){return this.add(new hn(c,n,i,l),t,e,r,o,a)}cz(t,e,n,i,r,o,a,l=20,c=n){return this.add(new hn(c,n,i,l),t,e,r,o,a,Math.PI/2,0,0)}pipe(t,e,n,i,r=0){let o=new lr(i.map(a=>qi(...a)),!1,"catmullrom",.25);return this.add(new uo(o,r||i.length*5,n,7),t,e)}bar(t,e,n,i,r,o=6){let a=qi(...i),l=qi(...r),c=a.distanceTo(l),h=new hn(n,n,c,o);h.applyQuaternion(new Oe().setFromUnitVectors(qi(0,1,0),l.clone().sub(a).normalize()));let d=a.add(l).multiplyScalar(.5);return this.add(h,t,e,d.x,d.y,d.z)}lathe(t,e,n,i,r,o,a,l,c,h){return this.add(new hs(n.map(d=>new rt(...d)),i),t,e,r,o,a,l,c,h)}extrude(t,e,n,i,r,o,a,l,c,h,d=0,u=10){return this.add(new ls(n,{depth:i,curveSegments:u,bevelEnabled:d>0,bevelSize:d,bevelThickness:d,bevelSegments:2}),t,e,r,o,a,l,c,h)}both(t){return t(this,1),t(this,-1),this}build(){let t=new ee;for(let e in this.parts){let n=new ue(Sp(this.parts[e]),wp[e]);n.castShadow=e!=="glow",n.receiveShadow=!0,t.add(n)}return t}};function dc(s){let t=new Re;return s.forEach((e,n)=>n?t.lineTo(...e):t.moveTo(...e)),t.closePath(),t}function Ep(s,t,e){let n=new Re,i=-s/2,r=-t/2;return n.moveTo(i+e,r),n.lineTo(i+s-e,r),n.quadraticCurveTo(i+s,r,i+s,r+e),n.lineTo(i+s,r+t-e),n.quadraticCurveTo(i+s,r+t,i+s-e,r+t),n.lineTo(i+e,r+t),n.quadraticCurveTo(i,r+t,i,r+t-e),n.lineTo(i,r+e),n.quadraticCurveTo(i,r,i+e,r),n}function li(s,t,e,n=!0){let i=document.createElement("canvas");i.width=s,i.height=t,e(i.getContext("2d"),s,t);let r=new Zr(i);return n&&(r.colorSpace=on),r.anisotropy=8,r}function $i(s,t,e,n,{font:i="700",family:r="Barlow Condensed",spacing:o=0}={}){let a=li(1024,Math.round(1024*e/t),(l,c,h)=>{l.fillStyle=n,l.textAlign="center",l.textBaseline="middle";let d=h*.9;"letterSpacing"in l&&(l.letterSpacing=`${o*h}px`),l.font=`${i} ${d}px "${r}", sans-serif`;let u=l.measureText(s).width;u>c*.96&&(d*=c*.96/u,l.font=`${i} ${d}px "${r}", sans-serif`),l.fillText(s,c/2,h*.54)});return new ue(new un(t,e),new ye({map:a,transparent:!0,metalness:.3,roughness:.45,polygonOffset:!0,polygonOffsetFactor:-2}))}var Ap=new ye({roughness:.9,metalness:0});Ap.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aLook; varying vec3 vL; flat varying vec3 vSz; flat varying vec3 vNo; flat varying vec3 vLook;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vSz = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz)); vL = position * vSz; vNo = normal; vLook = aLook;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vL; flat varying vec3 vSz; flat varying vec3 vNo; flat varying vec3 vLook; float gWin; float gLit; float h1(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 45758.5); }`).replace("#include <color_fragment>",`#include <color_fragment>
      gWin = 0.; gLit = 0.; float kind = vLook.x, seed = vLook.y; vec3 wall = diffuseColor.rgb;
      if (vNo.y > .5) { float e = min(vSz.x * .5 - abs(vL.x), vSz.z * .5 - abs(vL.z)); wall = mix(wall * .75, mix(vec3(.2), vec3(.33,.32,.3), h1(vec2(seed, 3.))), smoothstep(.35, .5, e)); }
      else if (kind < 3.5) {
        bool sideX = abs(vNo.x) > .5; float wide = sideX ? vSz.z : vSz.x, x = (sideX ? vL.z : vL.x) + wide * .5, y = vL.y - vLook.z;       // vLook.z = height of the ground line
        float fh = kind > 1.5 ? 3.3 : 2.9, bay = kind > 1.5 ? 2.2 + h1(vec2(seed, 1.)) * 1.2 : 2.1, n = max(1., floor(wide / bay)), fx = x / wide * n, fy = y / fh; vec2 id = floor(vec2(fx, fy)), f = fract(vec2(fx, fy)), w = fwidth(vec2(fx, fy)) * .8 + .01;
        float gl = kind > 1.5 ? h1(vec2(seed, 2.)) : 0.; vec2 m = gl > .55 ? vec2(.06, .1) : vec2(.24, .24);                                  // glass towers have wide windows
        float win = smoothstep(m.x - w.x, m.x + w.x, f.x) * smoothstep(m.x - w.x, m.x + w.x, 1. - f.x) * smoothstep(m.y - w.y, m.y + w.y, f.y) * smoothstep(m.y - w.y, m.y + w.y, 1. - f.y), top = vSz.y - vLook.z;
        win *= step(0., y) * step(fh * (id.y + 1.), top - .4); float r = h1(id + seed * 17.); vec3 glass = mix(vec3(.05,.075,.095), vec3(.13,.18,.22), r);
        if (kind < 2.5 && kind > .5 && y < fh && y > 0.) { float sw = 3.8, sx = fract(x / sw), sid = floor(x / sw); win = smoothstep(.07, .1, sx) * smoothstep(.07, .1, 1. - sx) * step(.35, y) * step(y, 2.); float aw = step(2., y) * step(y, 2.5); vec3 ac = mix(vec3(.5,.12,.08), vec3(.08,.27,.2), step(.5, h1(vec2(sid, seed)))); wall = mix(wall * .8, mix(ac, vec3(.75,.7,.6), step(.5, fract(x * 1.3)) * step(.6, h1(vec2(seed, sid + 9.)))), aw); }
        wall *= .93 + .1 * h1(vec2(floor(y * 2.), seed)); wall = mix(wall, wall * 1.22, step(top - .55, y)); wall *= mix(.72, 1., smoothstep(0., 1.5, y));
        gWin = win; gLit = win * step(.88, h1(id * 1.7 + seed)) * .5; wall = mix(wall, glass, win);
      }
      diffuseColor.rgb = wall;`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, .16, gWin);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += vec3(1., .72, .38) * gLit;`)};var uy=new Pn(1,1,1).translate(0,.5,0),dy={row:["#a5553d","#8d4a38","#b9785a","#c7b391","#7f5445","#9c8f7c","#b4634a"],block:["#a9694f","#cbb995","#9a8f80","#8d4d3b","#d3c8b0","#7d7f80"],tower:["#b9b2a2","#8b98a3","#6d7c88","#c9c0ac","#5f6b74","#a58f78"],shed:["#7e8a8d","#8c7461","#6f8278","#9a9488"]},fy={shed:0,row:1,block:2,tower:3,plain:4},fc=new ne,gu=new Oe,xu=new We,_u=new D,vu=new D,Tp=new kt,py=new ne().makeScale(0,0,0),pc=class{constructor(t){let e=this.group=new ee,n=ai(t.seed*5+9);this.t=t,this.of=new Map,this.gone=new Set;let i=new Map,r=[[],[],[],[],[]],o=[],a=(c,h,d,u,p,f,x,m=0,g=0)=>{let v=Math.cos(c.th),b=Math.sin(c.th),y=c.x+m*v-g*b,w=c.z+m*b+g*v,M=`${c.x/330|0},${c.z/330|0}`,_=i.get(M);_||i.set(M,_=[]),_.push({id:c.id,m:fc.clone().compose(_u.set(y,d,w),gu.setFromEuler(xu.set(0,-c.th,0)),vu.set(h,u,p)),col:f,look:x})};for(let c of t.buildings){if(!c)continue;let h=c.hx*2,d=c.hz*2,u=c.lo-1,p=c.y-u,f=g=>g[Math.floor(c.tone*997)%g.length];if(c.kind==="house"){r[Math.floor(c.tone*5)].push(c);continue}if(c.kind==="road"){e.add(this.road(c));continue}let x=f(dy[c.kind]),m=[fy[c.kind],c.tone*60,p];if(c.kind==="tower"){let g=.3+n()*.2,v=.62+n()*.18;a(c,h,u,p+c.h*g,d,x,m),a(c,h*.84,u,p+c.h*v,d*.84,x,m),a(c,h*.64,u,p+c.h*.95,d*.64,x,m),a(c,h*.34,c.y+c.h*.95,c.h*.05+1,d*.34,"#6b6f72",[4,0,0]),n()>.55&&a(c,.5,c.y+c.h,10+n()*12,.5,"#9aa0a4",[4,0,0])}else{a(c,h,u,p+c.h,d,x,m);let g=c.y+c.h;for(let v=0,b=c.kind==="block"?3:n()>.5?1:0;v<b;v++)a(c,1.2+n()*1.6,g,.8+n()*.9,1.2+n()*1.4,"#8f9496",[4,0,0],(n()-.5)*h*.7,(n()-.5)*d*.6);c.kind==="block"&&n()>.45&&o.push([c,(n()-.5)*h*.5,(n()-.5)*d*.5])}}let l=(c,h,d,u)=>{let p=this.of.get(c);p||this.of.set(c,p=[]),p.push([h,d,u])};for(let c of i.values()){let h=uy.clone(),d=new Float32Array(c.length*3),u=new Mn(h,Ap,c.length);c.forEach((p,f)=>{d.set(p.look,f*3),u.setMatrixAt(f,p.m),u.setColorAt(f,Tp.set(p.col)),l(p.id,u,f,p.m)}),h.setAttribute("aLook",new Ni(d,3)),u.castShadow=u.receiveShadow=!0,u.computeBoundingSphere(),e.add(u)}if(r.forEach((c,h)=>{if(!c.length)return;let d=5.4+h%2;for(let u of yu(h).build().children){let p=new Mn(u.geometry,u.material,c.length);c.forEach((f,x)=>{let m=f.hx*2/d,g=fc.clone().compose(_u.set(f.x,f.y-.3,f.z),gu.setFromEuler(xu.set(0,-f.th+(f.tone*100%1>.5?Math.PI:0),0)),vu.set(m,f.h/(5.3+h%3*.8),m));p.setMatrixAt(x,g),l(f.id,p,x,g)}),p.castShadow=p.receiveShadow=!0,p.computeBoundingSphere(),e.add(p)}}),o.length){let c=new de;c.cy("matte","#7a5b3f",1.25,2.4,0,3,0,14),c.cy("iron","#3b3f42",1.4,1,0,4.7,0,14,.05);for(let[h,d]of[[-.8,-.8],[.8,-.8],[-.8,.8],[.8,.8]])c.cy("matte","#4d3b2c",.12,2,h,1,d,5);for(let h of c.build().children){let d=new Mn(h.geometry,h.material,o.length);o.forEach(([u,p,f],x)=>{let m=Math.cos(u.th),g=Math.sin(u.th),v=fc.clone().makeTranslation(u.x+p*m-f*g,u.y+u.h,u.z+p*g+f*m);d.setMatrixAt(x,v),l(u.id,d,x,v)}),d.castShadow=!0,d.computeBoundingSphere(),e.add(d)}}this.cars(n)}road(t){let e=new de;e.box("matte","#8f8d86",t.hx*2,1.1,12.5,0,t.h-.6,0),e.box("matte","#2c2e30",t.hx*2-.4,.06,10,0,t.h,0),e.both((i,r)=>{i.box("iron","#3f6b5d",t.hx*2,1,.2,0,t.h+.5,6.1*r);for(let a of[-48,48])i.box("iron","#3f6b5d",1.6,30,1.3,a,t.h+9,6.6*r);let o=[];for(let a=-92;a<=92;a+=4){let l=Math.abs(a),c=l<48?23-20*(1-(l/48)**2):23*(1-(l-48)/44);o.push([a,t.h+Math.max(1,c),6.6*r])}i.pipe("iron","#3f6b5d",.22,o,80);for(let[a,l]of o)(a+92)%8===0&&i.bar("iron","#3f6b5d",.06,[a,t.h,6.4*r],[a,l,6.6*r],4)});for(let i of[-48,48])e.box("iron","#3f6b5d",1.4,1.4,13,i,t.h+22,0),e.box("matte","#8b8375",7,24,17,i,t.h-13,0);for(let i of[-t.hx+4,t.hx-4])e.box("matte","#8b8375",10,14,13,i,t.h-8,0);let n=e.build();return n.position.set(t.x,t.y,t.z),n.rotation.y=-t.th,n}cars(t){let e=this.t,{x:n,z:i,c:r,s:o}=e.origin,a=new de,l=En.city,c=En.suburb;a.box("paint","#ffffff",2.5,.62,1.15,0,.55,0),a.box("glass","#1b2329",1.35,.5,1.02,-.1,1.05,0);for(let p of[-.8,.8])a.cz("matte","#151515",.27,1.2,p,.27,0,9);let h=[],d=(p,f,x)=>{let m=n+p*r-f*o,g=i+p*o+f*r;if(m<20||g<20||m>e.W-20||g>e.D-20)return;let v=e.at(m,g);if(v<4)return;let b=e.zone[Math.round(g/4)*e.nx+Math.round(m/4)];h.push([m,v,g,x-e.A.th,b])};for(let p=0;p<2600;p++){let f=t()>.3,x=f?l:c,m=(t()-1)*2500+150,g=Math.floor(t()*24)-12,v=f&&(g%3+3)%3===0?l.boulevard:x.half,b=t()>.35,y=t()>.5?1:-1;b?d(m,g*x.V+y*(v-1.4)-(f?0:c.bend*Math.sin(m/c.wave)),y>0?0:Math.PI):d(Math.round(m/x.U)*x.U+y*(x.half-1.4),(t()-.5)*1500,y>0?Math.PI/2:-Math.PI/2);let w=h[h.length-1];w&&(f?w[4]!==2:w[4]!==1)&&h.pop()}this.parked=[];let u=["#b3261c","#e8e6e0","#22262a","#3b5f8a","#c9a13b","#6f777c","#2f5a4c","#d8d3c4"];for(let p of a.build().children){let f=new Mn(p.geometry,p.material,h.length),x=p.material.clearcoat>0;h.forEach(([m,g,v,b],y)=>{let w=fc.clone().compose(_u.set(m,g+.05,v),gu.setFromEuler(xu.set(0,b,0)),vu.set(1,1,1));f.setMatrixAt(y,w),x&&f.setColorAt(y,Tp.set(u[Math.floor(t()*8)])),this.parked.push({im:f,j:y,x:m,z:v,m:w,off:!1})}),f.castShadow=!0,f.receiveShadow=!0,this.group.add(f)}}clear(t){let e=t||new Set,n=new Set,i=(r,o)=>{for(let[a,l,c]of this.of.get(r)||[])a.setMatrixAt(l,o?py:c),n.add(a)};for(let r of e)this.gone.has(r)||i(r,!0);for(let r of this.gone)e.has(r)||i(r,!1);this.gone=new Set(e);for(let r of n)r.instanceMatrix.needsUpdate=!0}};var mc=new ne,Rp=new Oe,Cp=new We,Ip=new D,Pp=new D,my=new kt;function gy(s){let t=new de,e=ai(s.length+3);if(s==="pine"){t.cy("matte","#4a3524",.28,2,0,.9,0,5);for(let n=0;n<4;n++)t.add(new Qr(2.1-n*.45,2.7,7),"matte",["#33573a","#3a6141","#446f4a","#507d54"][n],0,2.3+n*1.55,0,0,n*.7,0)}else if(s==="oak"){t.cy("matte","#54412f",.34,2.2,0,1,0,5);for(let[n,i,r,o,a]of[[0,3.7,0,1.9,"#4c7030"],[1.1,3.1,.5,1.3,"#44652a"],[-1,3.2,.7,1.35,"#547a36"],[.1,3,-1.1,1.35,"#476a2d"]]){let l=new cs(o,n?0:1),c=l.attributes.position;for(let h=0;h<c.count;h++){let d=c.getX(h),u=c.getY(h),p=c.getZ(h),f=1+.13*Math.sin(d*5+u*3)*Math.cos(p*4+u*5);c.setXYZ(h,d*f,u*f*.86,p*f)}l.computeVertexNormals(),t.add(l,"matte",a,n,i,r)}}else t.add(new to(1,0),"matte","#7f7a72",0,.3,0,.4,.7,0);return t.build().children[0].geometry}var xy=new ye({vertexColors:!0,roughness:.95});function yu(s){let t=new de,e=["#d8cfba","#b9684a","#c9b68d","#a9b3ac","#e3ddcf"][s],n=["#6e3b2c","#4c5358","#7d4a35","#454b50","#5b3a2f"][s],i=5.4+s%2,r=4.4,o=3+s%3*.8;t.box("matte",e,i,o,r,0,o/2,0),t.box("matte","#8b8375",i+.2,3,r+.2,0,-1.3,0);let a=new Re;return a.moveTo(-r/2-.4,0),a.lineTo(0,2.3),a.lineTo(r/2+.4,0),a.closePath(),t.extrude("matte",n,a,i+.6,-i/2-.3,o,0,0,Math.PI/2,0),t.box("matte","#8a5a48",.7,2,.7,i*.28,o+1.7,.7),t.both((l,c)=>{for(let h of[-i*.3,0,i*.3]){if(h===0&&c>0){l.box("matte","#4a3323",.9,1.8,.1,0,.9,r/2*c);continue}l.box("glass","#5d6a70",.8,.95,.08,h,o*.5+.2,r/2*c),l.box("matte","#efeadd",.95,.1,.14,h,o*.5-.32,r/2*c)}}),t}function _y(s,t,e){let n=new ee,i=new de,r=7.4;if(i.box("matte","#8d8a82",118,.95,5.4,-62,.1,5.1),i.box("matte","#d8d3c4",118,.06,.35,-62,.61,2.75),e){for(let o=0;o<9;o++)i.cy("metal","#aeb6bb",.2,5.6,-14-o*12,3.2,6.4,10);i.extrude("paint","#e6eaec",(()=>{let o=new Re;return o.moveTo(-4.6,.6),o.quadraticCurveTo(0,-.7,4.6,.9),o.lineTo(4.6,1.2),o.quadraticCurveTo(0,-.2,-4.6,.9),o.closePath(),o})(),104,-114,5.9,5.9,0,Math.PI/2,0),i.box("glass","#5f7a86",40,4.6,5,-60,2.9,12),i.box("paint","#e6eaec",43,.5,7,-60,5.4,12);for(let o=0;o<14;o++)i.box("metal","#cfd5d8",.14,4.6,.14,-79+o*2.95,2.9,9.45)}else{i.box("matte","#a8533a",26,4.6,6.5,-58,2.8,12);let o=new Re;o.moveTo(-4.2,0),o.lineTo(0,3.2),o.lineTo(4.2,0),o.closePath(),i.extrude("matte","#474f54",o,27.4,-71.7,5.1,12,0,Math.PI/2,0),i.box("matte","#a8533a",5,7.4,6.9,-58,4.2,12),i.extrude("matte","#474f54",o,5.8,-60.9,7.9,12,0,Math.PI/2,0),i.cz("matte","#f4f0e2",.9,.1,-58,6.7,8.5,24),i.box("iron","#222",.08,.6,.05,-58,6.95,8.42),i.box("iron","#222",.42,.08,.05,-57.82,6.7,8.42);for(let a=0;a<9;a++){let l=-69+a*2.75;Math.abs(l+58)<1?i.box("matte","#3f2b1d",1.7,2.9,.12,l,2,8.7):(i.box("glass","#6b6a55",1.2,1.9,.1,l,2.8,8.72),i.box("matte","#efe7d2",1.5,.16,.22,l,1.75,8.7),i.box("matte","#efe7d2",1.5,.16,.22,l,3.85,8.7))}i.box("iron","#3a4a42",34,.16,4.2,-58,4.25,6.3,.09);for(let a=0;a<8;a++)i.cy("iron","#26382f",.11,3.7,-73+a*4.3,2.4,4.6,8);i.cy("matte","#7a5b3f",2.3,3.2,-12,8.2,8.2,18),i.cy("iron","#3b3f42",2.6,1.2,-12,10.4,8.2,18,.1);for(let[a,l]of[[-1.5,-1.5],[1.5,-1.5],[-1.5,1.5],[1.5,1.5]])i.cy("matte","#5d4530",.2,6.7,-12+a,3.3,8.2+l,6);i.pipe("iron","#333",.16,[[-12,6.8,6.1],[-12,6.6,4],[-12,5.7,3.2]],10)}for(let o of[-100,-30])i.cy("iron","#26382f",.09,2.6,o-2.4,1.6,7.2,8),i.cy("iron","#26382f",.09,2.6,o+2.4,1.6,7.2,8),i.box("paint","#143c30",5.8,1.15,.14,o,2.9,7.2);for(let o=0;o<6;o++){let a=-20-o*16;i.box("matte","#6b4b30",1.9,.1,.6,a,1,6.7),i.box("matte","#6b4b30",1.9,.5,.08,a,1.35,7)}n.add(i.build());for(let o of[-100,-30]){let a=$i(s.toUpperCase(),5.4,.95,"#f3ead6",{spacing:.06});a.position.set(o,2.9,7.115),a.rotation.y=Math.PI,n.add(a)}return n}var gc=class{constructor(t,e){this.group=new ee,this.t=t;let{A:n,B:i,N:r}=t,o=ai(t.seed*7+5),a=t.look==="mountain",l=!!t.zone,c=Xe[t.env],h=(y,w)=>[y.x+Math.cos(y.th)*te.STUB*w,y.z+Math.sin(y.th)*te.STUB*w],d=h(n,-1),u=h(i,1),p=(y,w)=>Math.min(ys(y,w,n.x,n.z,...d),ys(y,w,i.x,i.z,...u));for(let[y,w,M]of[[n,-1,c.from],[i,1,c.to]]){let _=_y(M,w,e);if(_.position.set(y.x,y.y,y.z),_.rotation.y=-y.th,w>0){let S=new ee;S.position.set(y.x+Math.cos(y.th)*128,y.y,y.z+Math.sin(y.th)*128),S.rotation.y=-y.th,_.position.set(0,0,0),_.rotation.y=0,S.add(_),this.group.add(S)}else this.group.add(_)}let f=[[],[],[],[],[]];if(this.lots=[],l&&(this.city=new pc(t),this.group.add(this.city.group)),!l)for(let[y,w]of[[n,-1],[i,1]])for(let M=0,_=0;M<900&&_<46;M++){let S=10+o()*190,L=o()>.32?1:-1,A=(L>0?24:12)+Math.pow(o(),1.4)*78,R=y.x+Math.cos(y.th)*S*w-Math.sin(y.th)*A*L,C=y.z+Math.sin(y.th)*S*w+Math.cos(y.th)*A*L;if(R<14||C<14||R>t.W-14||C>t.D-14)continue;let I=t.at(R,C);I<4||Math.abs(t.at(R+5,C)-I)>2.2||Math.abs(t.at(R,C+5)-I)>2.2||this.lots.some(F=>Math.hypot(F[0]-R,F[1]-C)<10.5)||(this.lots.push([R,C]),_++,f[o()*5|0].push([R,I-.4,C,-y.th+(o()>.5?Math.PI/2:0)+(o()-.5)*.16,.9+o()*.3]))}if(f.forEach((y,w)=>{if(y.length)for(let M of yu(w).build().children){let _=new Mn(M.geometry,M.material,y.length);y.forEach(([S,L,A,R,C],I)=>_.setMatrixAt(I,mc.compose(Ip.set(S,L,A),Rp.setFromEuler(Cp.set(0,R,0)),Pp.setScalar(C)))),_.castShadow=_.receiveShadow=!0,this.group.add(_)}}),!l)for(let[y,w]of[[n,-1],[i,1]]){let M=105*w,_=42,S=y.x+Math.cos(y.th)*M-Math.sin(y.th)*_,L=y.z+Math.sin(y.th)*M+Math.cos(y.th)*_;if(this.lots.some(I=>Math.hypot(I[0]-S,I[1]-L)<9))continue;let A=new de;A.box("matte","#cfc6b2",11,5,5.6,0,2.2,0);let R=new Re;R.moveTo(-3.2,0),R.lineTo(0,3.6),R.lineTo(3.2,0),R.closePath(),A.extrude("matte","#4b5256",R,11.6,-5.8,4.7,0,0,Math.PI/2,0),A.box("matte","#cfc6b2",3.4,10,3.4,-6.6,4.7,0),A.cy("matte","#4b5256",2.4,6.5,-6.6,12.8,0,4,0);let C=A.build();C.position.set(S,t.at(S,L),L),C.rotation.y=-y.th,this.group.add(C)}this.trees=[];let x=new Map,m=Math.round((a?4200:2900)*Math.min(1.7,t.W/1760)),g=t.origin,v=(y,w)=>t.zone[Math.round(w/4)*t.nx+Math.round(y/4)];for(let y=0,w=0;y<m*9&&w<m;y++){let M=8+o()*(t.W-16),_=8+o()*(t.D-16),S=t.at(M,_);if(S<2.6||p(M,_)<20||this.lots.some(k=>Math.abs(k[0]-M)<6&&Math.abs(k[1]-_)<6))continue;let L=Math.hypot(t.at(M+4,_)-S,t.at(M,_+4)-S)/4,A=r.fbm(M/130+40,_/130,3),R=Le(-.02,.3,A)+.035;if(a?R=Le(-.25,.2,A)*Le(125,88,S)*Le(1,.62,L)+.02*Le(130,90,S):R+=Le(.12,.3,L)*.35,l){let k=v(M,_);if(t.building(M,_))continue;let V=(M-g.x)*g.c+(_-g.z)*g.s,N=-(M-g.x)*g.s+(_-g.z)*g.c,X=(U,W)=>Math.abs((U%W+W*1.5)%W-W/2);if(k===1){if(X(V,En.suburb.U)<6.5||X(N+En.suburb.bend*Math.sin(V/En.suburb.wave),En.suburb.V)<6.5)continue;R=.3}else if(k===2){let U=Math.round(N/En.city.V),W=Math.abs(N-U*En.city.V),j=(U%3+3)%3===0;if(X(V,En.city.U)<9)continue;R=j&&W<1.5?1:j&&W>16.6&&W<18.6?.5:0}else k===3?R=.75:M>t.river(_)&&(R=0)}if(o()>R)continue;w++;let C=a?o()>.04?"pine":"rock":o()>.16?"oak":"pine",I=`${C},${M/220|0},${_/220|0}`,F=x.get(I);F||x.set(I,F={kind:C,l:[]}),F.l.push([M,S,_,o()*6.28,C==="rock"?.8+o()*2:.75+o()*.75,o()])}let b={};for(let{kind:y,l:w}of x.values()){let M=new Mn(b[y]||(b[y]=gy(y)),xy,w.length);w.forEach(([_,S,L,A,R,C],I)=>{M.setMatrixAt(I,mc.compose(Ip.set(_,S-.25,L),Rp.setFromEuler(Cp.set(0,A,0)),Pp.set(R,R*(.85+C*.35),R))),M.setColorAt(I,my.setRGB(.8+C*.45,.82+C*.3,.75+C*.3)),this.trees.push({im:M,j:I,x:_,z:L,m:mc.clone(),off:!1})}),M.castShadow=M.receiveShadow=!0,M.computeBoundingSphere(),this.group.add(M)}}clear(t,e){this.city&&this.city.clear(e);let n=new Set,i=(a,l)=>(a/8|0)*1e3+(l/8|0);for(let a of t)if(a.w!==2)for(let l=-1;l<=1;l++)for(let c=-1;c<=1;c++)n.add(i(a.x+l*8,a.z+c*8));let r=mc.makeScale(0,0,0).clone(),o=new Set;for(let a of this.city?[...this.trees,...this.city.parked]:this.trees){let l=n.has(i(a.x,a.z));l!==a.off&&(a.off=l,a.im.setMatrixAt(a.j,l?r:a.m),o.add(a.im))}for(let a of o)a.instanceMatrix.needsUpdate=!0}};var wi={valley:{sun:[-.55,.62,.5],sunCol:"#ffe9c6",sunI:3.1,top:"#3f7fc0",mid:"#a9cbe0",low:"#e8e6d6",fog:"#c5d6da",near:900,far:3400,env:.8},mountain:{sun:[.52,.5,.62],sunCol:"#ffe0b8",sunI:3.2,top:"#2f66a6",mid:"#96b9d6",low:"#e6ddd0",fog:"#b9c9d6",near:800,far:3200,env:.95}};wi.city={...wi.valley,sun:[-.62,.52,.42],sunCol:"#ffdfb4",top:"#4b86bf",mid:"#b5cddb",low:"#ece2cf",fog:"#cfd6d6",near:1e3,far:3800};wi.ranges={...wi.mountain,sun:[.6,.42,-.5],sunCol:"#ffd6a3",top:"#35619c",low:"#ecd9c2",near:1e3,far:3800};function Mu(s){let t=wi[s],e=r=>new kt(r),n=new dn({side:Je,depthWrite:!1,fog:!1,uniforms:{a:{value:e(t.top)},b:{value:e(t.mid)},d:{value:e(t.low)},s:{value:new D(...t.sun).normalize()},sc:{value:e(t.sunCol)},t:{value:0}},vertexShader:"varying vec3 p; void main(){ p = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:`varying vec3 p; uniform vec3 a,b,d,s,sc; uniform float t;
      float h(vec2 q){return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5);} float n(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);} float fb(vec2 q){float v=0.,k=.5;for(int i=0;i<5;i++){v+=k*n(q);q=q*2.1+7.;k*=.5;}return v;}
      void main(){ vec3 r=normalize(p); float y=max(r.y,0.); vec3 c=mix(d,b,smoothstep(0.,.16,y)); c=mix(c,a,smoothstep(.1,.75,y)); if(r.y<0.) c=mix(d,b*.62,smoothstep(0.,-.35,r.y));
        float g=max(dot(r,s),0.); c+=sc*(pow(g,900.)*6.+pow(g,24.)*.16+pow(g,5.)*.1); if(r.y>.02){ vec2 q=r.xz/(r.y+.14)*1.5+t*.004; float f=smoothstep(.5,.86,fb(q)); c=mix(c,vec3(1.)*(.86+.3*fb(q+s.xz*.25)),f*.8*smoothstep(.02,.22,r.y)); } gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),i=new ue(new Fi(4200,40,24),n);return i.frustumCulled=!1,i.renderOrder=-10,i}var xc=new ne,bu=new Oe,vy=new We,Lp=new D,CS=new D(1,1,1),Ln={rail:new ye({color:"#8b9095",metalness:.9,roughness:.35}),stone:new ye({color:"#8d8577",roughness:1,side:Ee}),slab:new ye({color:"#a9aaa6",roughness:.85,side:Ee}),lining:new Ye({vertexColors:!0,side:Ee}),lamp:new Ye,day:new Ye({color:"#dfe8ea",transparent:!0,opacity:0,visible:!1,side:Ee,depthWrite:!1,fog:!1}),dark:new ye({color:"#2a2724",roughness:1,side:Ee}),wire:new rr({color:"#2b3035",transparent:!0,opacity:.7})};function ws(s,t,e=!1){let n=t.length,i=e?n:n-1,r=[],o=[];for(let h of s){let d=-Math.sin(h.th),u=Math.cos(h.th);for(let[p,f]of t)r.push(h.x+d*p,h.y+f,h.z+u*p)}let a=[],l=(h,d)=>{let u=(h*n+d%n)*3;a.push(r[u],r[u+1],r[u+2])};for(let h=0;h<s.length-1;h++)for(let d=0;d<i;d++)l(h,d),l(h,d+1),l(h+1,d),l(h+1,d),l(h,d+1),l(h+1,d+1);let c=new pe;return c.setAttribute("position",new Wt(a,3)),c.computeVertexNormals(),c}var _r=(s,t,e=!0)=>{let n=new ue(s,t);return n.castShadow=e,n.receiveShadow=!0,n};function yy(s){let t=[],e=null;for(let n=0;n<s.length;n++){let i=s[n].w;!e||e.w!==i?(e&&e.s.push(s[n]),e={w:i,s:n&&s[n-1].w!==i?[s[n]]:[s[n]]},t.push(e)):e.s.push(s[n])}return t.filter(n=>n.s.length>1)}function Yi(s,t,e,n=t/2){let i=n,r=0,o=s[0].d;for(;;){for(;r<s.length-1&&s[r+1].d-o<i;)r++;if(r>=s.length-1)return;let a=s[r],l=s[r+1],c=(i-(a.d-o))/(l.d-a.d||1);e({x:a.x+(l.x-a.x)*c,y:a.y+(l.y-a.y)*c,z:a.z+(l.z-a.z)*c,th:a.th+(l.th-a.th)*c,g:a.g,gy:a.gy+(l.gy-a.gy)*c,d:i}),i+=t}}var Np=new Pn(1,1,1),Es=class{constructor(t){this.mat=t,this.m=[],this.c=[]}put(t,e,n,i,r,o,a=0,l=0,c=0,h){xc.compose(Lp.set(t,e,n),bu.setFromEuler(vy.set(c,-a,l,"YZX")),new D(i,r,o)),this.m.push(xc.clone()),this.c.push(h)}beam(t,e,n,i){let r=new D().subVectors(e,t),o=r.length();bu.setFromUnitVectors(new D(1,0,0),r.normalize()),xc.compose(Lp.addVectors(t,e).multiplyScalar(.5),bu,new D(o,n,n)),this.m.push(xc.clone()),this.c.push(i)}mesh(){if(!this.m.length)return null;let t=new Mn(Np,this.mat,this.m.length),e=new kt;return this.m.forEach((n,i)=>{t.setMatrixAt(i,n),t.setColorAt(i,e.set(this.c[i]||"#ffffff"))}),t.castShadow=t.receiveShadow=!0,t.computeBoundingSphere(),t}},Su=new ye({roughness:.9}),My=new ye({roughness:.6,metalness:.35}),by=()=>{let s=li(256,256,t=>{t.fillStyle="#8b8b8b",t.fillRect(0,0,256,256);for(let e=0;e<8;e++)for(let n=-1;n<4;n++){let i=205+(n*37+e*71)%13*4;t.fillStyle=`rgb(${i},${i},${i})`,t.fillRect(n*64+e%2*32+2,e*32+2,60,28)}});return s.wrapS=s.wrapT=Kn,s},Up=s=>{Ln.day.opacity=s,Ln.day.visible=s>.02};function Dp(s,t,e){let n=new ee,i=new Re;i.moveTo(-9,-3),i.lineTo(9,-3),i.lineTo(9,8.2),i.lineTo(-9,8.2),i.closePath();let r=new ei;r.moveTo(-2.9,-.7),r.lineTo(-2.9,3),r.absarc(0,3,2.9,Math.PI,0,!0),r.lineTo(2.9,-.7),r.closePath(),i.holes.push(r);let o=new de,a=e?"#a7a9a6":"#8a8173",l=e?"#c2c4c0":"#a39a88";o.extrude("matte",a,i,1.4,0,0,-.7);for(let h=0;h<=12;h++){let d=Math.PI*h/12;o.box("matte",h%2?l:"#948b7b",.8,.62,1.75,Math.cos(d)*3.25,3+Math.sin(d)*3.25,0,0,0,d)}for(let h of[-3.25,3.25])for(let d=0;d<5;d++)o.box("matte",d%2?l:"#948b7b",.8,.68,1.75,h,-.5+d*.72,0);if(o.box("matte",l,18.6,.5,2,0,8.3,0),!e)for(let h=0;h<9;h++)o.box("matte",a,1.1,.6,1.5,-8.2+h*2.05,8.8,0);let c=new ue(new ho(r.getPoints?new Re(r.getPoints(18)):i),Ln.day);return c.position.z=1.2,c.renderOrder=5,n.add(c),n.add(o.build()),n.position.set(s.x,s.y,s.z),n.rotation.y=-s.th+Math.PI/2*-t,n}function _c(s,{fast:t=!1,mountain:e=!1,ghost:n=!1}={}){var p;let i=new ee;if(s.length<2)return i;let r=0;s=s.map((f,x)=>(x&&(r+=Math.hypot(f.x-s[x-1].x,f.z-s[x-1].z)),{...f,d:r}));let o=new Es(Su),a=new Es(Su),l=new Es(My),c=new Es(Su),h=new Es(Ln.lamp);for(let f of[.76,-.76])i.add(_r(ws(s,[[f-.075,-.22],[f-.04,-.05],[f-.06,0],[f+.06,0],[f+.04,-.05],[f+.075,-.22]].reverse()),Ln.rail,!1));let d=f=>{let x=Math.sin(f*91.7)*4375.5;return x-Math.floor(x)},u=0;t?Yi(s,1.3,f=>o.put(f.x,f.y-.27,f.z,.42,.16,2.6,f.th,Math.atan(f.g),0,"#8d8f8c")):Yi(s,.86,f=>{let x=d(++u);o.put(f.x,f.y-.3,f.z,.3,.19,2.7+x*.12,f.th+(x-.5)*.03,Math.atan(f.g),0,x>.6?"#5a4634":x>.3?"#4d3b2c":"#66523f")});for(let f of yy(s)){let x=f.s,m=x[x.length-1].d-x[0].d;if(f.w===Ms&&i.add(_r(ws(x,t?[[2.9,-.75],[1.75,-.34],[-1.75,-.34],[-2.9,-.75]]:[[2.8,-.78],[1.65,-.33],[-1.65,-.33],[-2.8,-.78]]),t?Ln.slab:Ln.stone,!1)),f.w===Be){let g=[];for(let A=0;A<=14;A++){let R=Math.PI*A/14;g.push([Math.cos(R)*2.95,3+Math.sin(R)*2.95])}let v=[[2.95,-.5],...g,[-2.95,-.5],[2.95,-.5]],b=ws(x,v),y=v.length-1,w=[],M=[],_=16,S=t?[.55,.6,.63]:[.62,.42,.29],L=(A,R)=>{let C=(x[A].d-x[0].d)%_,I=Math.min(C,_-C),F=v[R%v.length][1],k=Math.max(0,1-Math.abs(F-3.4)/5),V=(.05+.95*Math.exp(-((I/3.6)**2))*k)*(R>=y-1?.35:1);return S.map(N=>N*V)};for(let A=0;A<x.length-1;A++)for(let R=0;R<y;R++)for(let[C,I]of[[A,R],[A,R+1],[A+1,R],[A+1,R],[A,R+1],[A+1,R+1]])w.push(...L(C,I)),M.push(x[C].d/1.7,I*.62/.9);b.setAttribute("color",new Wt(w,3)),b.setAttribute("uv",new Wt(M,2)),(p=Ln.lining).map||(p.map=by()),i.add(_r(b,Ln.lining,!1)),Yi(x,_,A=>{for(let R of[2.82,-2.82])h.put(A.x-Math.sin(A.th)*R,A.y+3.4,A.z+Math.cos(A.th)*R,.7,.34,.14,A.th,0,0,"#ffdf9e")},_),i.add(Dp(x[0],1,t),Dp(x[x.length-1],-1,t))}if(f.w===bi)if(t)i.add(_r(ws(x,[[2.6,.55],[2.6,-.6],[1.2,-.95],[.95,-2.5],[-.95,-2.5],[-1.2,-.95],[-2.6,-.6],[-2.6,.55],[-2.35,.55],[-2.35,-.35],[2.35,-.35],[2.35,.55],[2.6,.55]]),Ln.slab)),Yi(x,24,g=>{let v=g.y-2.5,b=Math.min(g.gy,g.y-3)-3,y=v-b;c.put(g.x,v-.35,g.z,2.2,.7,3,g.th,0,0,"#a4a6a2"),c.put(g.x,b+y/2,g.z,1.6,y,2.2,g.th,0,0,"#b0b1ad"),c.put(g.x,Math.max(g.gy,-2)+.2,g.z,3.4,1.6,4.2,g.th,0,0,"#9a9b97")},Math.min(12,m/2));else{let g=e?l:a,v=e?["#8f3a2b","#a04633","#7a3024"]:["#6d5238","#7b5e41","#5d4530"],b=(M,_,S,L=0)=>new D(M.x-Math.sin(M.th)*_+Math.cos(M.th)*L,S,M.z+Math.cos(M.th)*_+Math.sin(M.th)*L);for(let M of[1.05,-1.05])i.add(_r(ws(x,[[M-.16,-.4],[M-.16,-1.7],[M+.16,-1.7],[M+.16,-.4],[M-.16,-.4]]),e?new ye({color:"#8f3a2b",roughness:.6,metalness:.3}):new ye({color:"#5d4530",roughness:.95})));for(let M of[1.75,-1.75])i.add(_r(ws(x,[[M-.035,.95],[M-.035,.87],[M+.035,.87],[M+.035,.95],[M-.035,.95]]),Ln.dark,!1)),Yi(x,3,_=>{g.put(...b(_,M,_.y+.28).toArray(),.09,1.35,.09,_.th,0,0,v[0])});Yi(x,1.72,M=>g.put(M.x,M.y-.42,M.z,.32,.16,3.7,M.th,Math.atan(M.g),0,v[2]));let y=x.some(M=>M.gy<.3),w=null;Yi(x,11,M=>{let _=M.y-1.7,S=Math.max(M.gy,-3)-.6,L=_-S,A=C=>1.15+(_-C)*.13;if(M.gy<1.2){let C=Math.min(_,5+(_>14?1:99));if(c.put(M.x,(C+S)/2,M.z,2.6,C-S,5.4+Math.min(L,30)*.1,M.th,0,0,"#8b8375"),c.put(M.x,C-.25,M.z,3.2,.5,6+Math.min(L,30)*.1,M.th,0,0,"#a39a88"),C>=_-.1){w=null;return}R(M,_,C);return}R(M,_,S);function R(C,I,F){for(let V of[-1,1])g.beam(b(C,V*A(I),I),b(C,V*A(F),F),.42,v[0]);for(let V of[-.4,.4])g.beam(b(C,V,I),b(C,V*(1+(I-F)*.06),F),.34,v[1]);g.beam(b(C,-2.1,I-.1),b(C,2.1,I-.1),.5,v[2]);let k=Math.max(1,Math.round((I-F)/7));for(let V=0;V<k;V++){let N=I-(I-F)*V/k,X=I-(I-F)*(V+1)/k;if(g.beam(b(C,-A(N),N,.15),b(C,A(X),X,.15),.2,v[2]),g.beam(b(C,A(N),N,-.15),b(C,-A(X),X,-.15),.2,v[2]),V&&(g.beam(b(C,-A(N)-.2,N),b(C,A(N)+.2,N),.3,v[1]),w&&w.lev===k))for(let U of[-1,1])g.beam(b(w.p,U*A(N),w.top-(w.top-w.bot)*V/k),b(C,U*A(N),N),.2,v[2])}w={p:C,lev:k,top:I,bot:F}}},Math.min(5.5,m/2))}}if(t){let f=[],x=null;Yi(s,22,g=>{let v=Math.cos(g.th),b=Math.sin(g.th);if(s[Math.min(s.length-1,Math.round(g.d/r*(s.length-1)))].w===Be||(l.put(g.x+b*2.9,g.y+2.8,g.z-v*2.9,.16,7,.16,g.th,0,0,"#8b949b"),l.put(g.x+b*1.4,g.y+5.95,g.z-v*1.4,.08,.08,3,g.th,0,0,"#8b949b")),x){f.push(x.x,x.y+5.36,x.z,g.x,g.y+5.36,g.z);let w=[(x.x+g.x)/2,(x.y+g.y)/2+5.55,(x.z+g.z)/2];f.push(x.x,x.y+6.1,x.z,...w,...w,g.x,g.y+6.1,g.z)}x=g},6);let m=new pe;m.setAttribute("position",new Wt(f,3)),f.length&&i.add(new $r(m,Ln.wire))}for(let f of[o,a,l,c,h]){let x=f.mesh();x&&i.add(x)}return i}function Fp(s){s.traverse(t=>{t.isInstancedMesh?t.dispose():t.geometry&&t.geometry!==Np&&t.geometry.dispose()})}function wu(s,t,e=.35){return ws(s,[[t,e],[-t,e]])}var vr={ok:"#5fd07a",warn:"#ffb52e",join:"#ffd95e"},Ts=(s,t)=>li(128,128,e=>{e.fillStyle="rgba(8,20,17,.55)",e.beginPath(),e.arc(64,64,60,0,7),e.fill(),e.fillStyle=s,e.beginPath(),e.arc(64,64,t?50:40,0,7),e.fill(),t&&(e.strokeStyle="#fff",e.lineWidth=9,e.beginPath(),e.arc(64,64,50,0,7),e.stroke())}),vc=class{constructor(t,e,n){let i=wi[e.env],r=this.scene=new gi;this.terrain=e,this.fast=n==="speed",this.r=t,this.sky=Mu(e.env),r.add(this.sky),r.fog=new ss(i.fog,i.near,i.far);let o=new Wi(t),a=new gi;a.add(Mu(e.env)),this.envT=o.fromScene(a,.02,1,9e3),r.environment=this.envT.texture,r.environmentIntensity=i.env,o.dispose();let l=this.sun=new ki(i.sunCol,i.sunI);this.sd=new D(...i.sun).normalize(),l.castShadow=!0,l.shadow.mapSize.set(2048,2048),l.shadow.bias=-6e-4,l.shadow.normalBias=.35,r.add(l,l.target),this.ground=new hc(e),r.add(this.ground.group),this.scenery=new gc(e,this.fast),r.add(this.scenery.group),this.marks=new ee,r.add(this.marks),this.rails=null,this.fan=new ee,r.add(this.fan),this.tex={ok:Ts(vr.ok),warn:Ts(vr.warn),join:Ts(vr.join,!0),okB:Ts(vr.ok,!0),mark:Ts("#ffffff"),pick:Ts("#ffd95e",!0),warnB:Ts(vr.warn,!0)};let c=e.B;this.flag=this.makeFlag(),this.flag.position.set(c.x,c.y,c.z),r.add(this.flag)}makeFlag(){let t=new ee,e=new Ye({color:"#ffd95e",transparent:!0,opacity:.9,fog:!1}),n=new ue(new hn(.35,.35,42,8),e);n.position.y=21;let i=new ue(new us(7,.5,8,40),e);i.rotation.x=Math.PI/2,i.position.y=1,this.beaconRing=i;let r=new ue(new co(3.4),e);return r.position.y=45,this.beacon=r,t.add(n,i,r),t}setTrack(t){this.rails&&(this.scene.remove(this.rails),this.rails.traverse(a=>a.isGroup||0),Fp(this.rails));let e=a=>_c(a,{fast:this.fast,mountain:this.terrain.look==="mountain"||!!this.terrain.zone}),n=this.rails=new ee,i=new mn(t),r=this.terrain.B,o=[...i.pts];if(n.add(e(i.pts)),!t.done){let a=[];for(let l=0;l<=te.STUB;l+=6)a.push({x:r.x+Math.cos(r.th)*l,z:r.z+Math.sin(r.th)*l,y:r.y,th:r.th,k:0,g:0,w:0,gy:r.y});n.add(e(a)),o.push(...a)}for(let a of[...this.marks.children])this.marks.remove(a),a.material.dispose();for(let a of t.pieces)if(!a.joins){let l=a.end,c=new rs(new Di({map:this.tex.mark,sizeAttenuation:!1,depthTest:!1,fog:!1}));c.position.set(l.x,l.y+.6,l.z),c.scale.setScalar(.017),c.renderOrder=18,this.marks.add(c)}this.scene.add(n),this.ground.carve(o),this.scenery.clear(o,t.razed()),this.flag.visible=!t.done}dim(t){let e=wi[this.terrain.env];this.scene.environmentIntensity=e.env*(1-.82*t),this.sun.intensity=e.sunI*(1-t),Up(t)}showJoint(t,e){this.showFan([]);for(let r of[t.pieces[e],t.pieces[e+1]])if(r){let o=new ue(wu(r.samples,1.5,.5),new Ye({color:"#ffd95e",transparent:!0,opacity:.8,depthTest:!1,side:Ee,fog:!1}));o.renderOrder=21,this.fan.add(o,this.curtain(r))}let n=t.pieces[e].end,i=new rs(new Di({map:this.tex.pick,sizeAttenuation:!1,depthTest:!1,fog:!1}));i.position.set(n.x,n.y+.6,n.z),i.scale.setScalar(.042),i.renderOrder=22,this.fan.add(i)}showFan(t,e){for(let n of[...this.fan.children])this.fan.remove(n),n.isMesh&&n.geometry.dispose();for(let n of t){let i=n===e,r=vr[n.level],o=new ue(wu(n.p.samples,i?1.9:.55,.5),new Ye({color:r,transparent:!0,opacity:i?.85:.55,depthTest:!1,side:Ee,fog:!1}));o.renderOrder=i?21:20,this.fan.add(o),i&&this.fan.add(this.curtain(n.p));let a=new rs(new Di({map:this.tex[n.level==="join"?"join":n.level+(i?"B":"")],sizeAttenuation:!1,depthTest:!1,fog:!1})),l=n.p.end;a.position.set(l.x,l.y+1,l.z),a.scale.setScalar(i||n.level==="join"?.045:.03),a.renderOrder=22,this.fan.add(a)}}curtain(t){let e=[],n=[],i=t.samples,r=l=>l===bi?[.45,.8,1]:l===Be?[.75,.5,.32]:[1,.95,.75];for(let l=1;l<i.length;l++){let c=i[l-1],h=i[l],d=Math.max(c.gy,0),u=Math.max(h.gy,0);e.push(c.x,c.y,c.z,c.x,d,c.z,h.x,h.y,h.z,h.x,h.y,h.z,c.x,d,c.z,h.x,u,h.z);for(let p=0;p<6;p++)n.push(...r(h.w))}let o=new pe;o.setAttribute("position",new Wt(e,3)),o.setAttribute("color",new Wt(n,3));let a=new ue(o,new Ye({vertexColors:!0,transparent:!0,opacity:.34,side:Ee,depthWrite:!1,depthTest:!1,fog:!1}));return a.renderOrder=19,a}frame(t,e,n,i){let r=Math.min(520,Math.max(55,n*.85)),o=this.sun;o.target.position.copy(e),o.position.copy(e).addScaledVector(this.sd,700);let a=o.shadow.camera;Math.abs(a.right-r)>r*.08&&(a.left=-r,a.right=r,a.top=r,a.bottom=-r,a.near=150,a.far=1300,a.updateProjectionMatrix(),o.shadow.normalBias=r/420);let l=wi[this.terrain.env],c=this.scene.fog;c.near=Math.max(l.near,n*1.25),c.far=c.near+l.far-l.near,this.sky.position.copy(i.position),this.sky.material.uniforms.t.value=t,this.ground.tick(t),this.flag.visible&&(this.beacon.rotation.y=t*1.4,this.beacon.position.y=45+Math.sin(t*2)*1.3,this.beaconRing.scale.setScalar(1+.12*Math.sin(t*3)))}dispose(){this.scene.traverse(t=>{t.isInstancedMesh&&t.dispose(),t.geometry&&!t.userData.shared&&t.geometry.dispose()}),this.envT.dispose(),this.sun.shadow.map?.dispose()}};var yr=class{constructor(t){this.cam=t,this.t=new D,this.yaw=0,this.pitch=.7,this.dist=200,this.g={t:new D,yaw:0,pitch:.7,dist:200},this.min=14,this.max=1500,this.floor=null,this.pmin=.06}go(t,e){t.t&&this.g.t.copy(t.t);for(let n of["yaw","pitch","dist"])t[n]!==void 0&&(this.g[n]=t[n]);if(t.yaw!==void 0){for(;this.g.yaw-this.yaw>Math.PI;)this.yaw+=2*Math.PI;for(;this.g.yaw-this.yaw<-Math.PI;)this.yaw-=2*Math.PI}e&&(this.t.copy(this.g.t),this.yaw=this.g.yaw,this.pitch=this.g.pitch,this.dist=this.g.dist)}spin(t,e){this.g.yaw+=t*.005,this.g.pitch=Math.min(1.5,Math.max(this.pmin,this.g.pitch+e*.004))}pan(t,e,n){let i=2*Math.tan(this.cam.fov*Math.PI/360)*this.dist/n,r=Math.cos(this.yaw),o=Math.sin(this.yaw),a=e*i/Math.max(.35,Math.sin(this.pitch)),l=-t*i;this.g.t.x+=r*a-o*l,this.g.t.z+=o*a+r*l}zoom(t){this.g.dist=Math.min(this.max,Math.max(this.min,this.g.dist*t))}tick(t,e=7){let n=1-Math.exp(-t*e),i=this.g;this.t.lerp(i.t,n),this.yaw+=(i.yaw-this.yaw)*n,this.pitch+=(i.pitch-this.pitch)*n,this.dist+=(i.dist-this.dist)*n;let r=Math.cos(this.pitch)*this.dist,o=this.cam.position;o.set(this.t.x-Math.cos(this.yaw)*r,this.t.y+Math.sin(this.pitch)*this.dist,this.t.z-Math.sin(this.yaw)*r),this.floor&&(o.y=Math.max(o.y,this.floor(o.x,o.z)+3)),this.cam.up.set(0,1,0),this.cam.lookAt(this.t)}};var Mr="#17191b",xn="#3a3d40",Ne="#c3c8cc",fe="#26292b",Ei="#d9a441",Op="#b8693c",Tu="#a3261b",Mc={black:{name:"Coal black",body:"#1b1d1f",cab:"#1f2224",trim:"#d9a441",wheel:"#232527",tire:"#8f969b"},green:{name:"Forest green",body:"#1c4a34",cab:"#1c4a34",trim:"#e2b04e",wheel:"#7c2018",tire:"#8f969b"},blue:{name:"Lake blue",body:"#1b3f66",cab:"#1b3f66",trim:"#dfe3e6",wheel:"#1b3f66",tire:"#8f969b"},maroon:{name:"Crimson",body:"#6a1a1f",cab:"#6a1a1f",trim:"#e2b04e",wheel:"#6a1a1f",tire:"#8f969b"}},Sy={consolidation:{r:.74,cr:.33,drivers:[2.95,1.33,-.29,-1.91],main:2,axis:2.82,rb:.93,x0:-3,x1:4.7,sb:6.45,cyl:5,cylY:.92,pilot:[5.55],pr:.43,trail:null,cab:-4.75,front:7,back:-7.35,stack:5.65,len:15.1,num:"2814"},pacific:{r:.99,cr:.36,drivers:[2.75,.62,-1.51],main:1,axis:3.08,rb:.97,x0:-3.3,x1:5.5,sb:7.35,cyl:5.75,cylY:1.05,pilot:[4.95,6.6],pr:.46,trail:-4.35,cab:-5.5,front:8,back:-8.2,stack:6.5,len:16.9,num:"4622"}};function Bp(s,t,e,{weight:n=0,pin:i=0,cr:r=0}={}){let o=new de;o.add(new hs([[s-.075,-.06],[s-.075,.07],[s-.01,.075],[s,.05],[s,-.04],[s+.035,-.05],[s+.035,-.08],[s-.075,-.06]].map(a=>new rt(...a)),44),"metal",e.tire,0,0,0,-Math.PI/2),o.add(new us(s-.1,.042,8,44),"paint",e.wheel);for(let a=0;a<t;a++){let l=a/t*6.2832;o.add(new hn(.028,.045,s-.2,6),"paint",e.wheel,Math.sin(l)*s*.48,Math.cos(l)*s*.48,0,0,0,-l)}if(o.cz("paint",e.wheel,.17,.2,0,0,.01,20),o.cz("metal",Ne,.085,.26,0,0,.02,16),n){let a=new Re,l=Math.PI-n,c=Math.PI+n;a.absarc(0,0,s-.12,l,c),a.closePath(),o.extrude("paint",e.wheel,a,.09,0,0,-.02,0,0,0,.01,16)}return i&&(o.cz("paint",e.wheel,.12,.16,r,0,.02,16),o.box("paint",e.wheel,r,.18,.1,r/2,0,.02),o.cz("metal",Ne,.06,i,r,0,i/2+.05,14)),o}function yc(s,t,e,n=.11){let i=new de,r=dc([[0,-t*.8],[s,-t],[s,t],[0,t*.8]]);i.extrude("metal",e,r,.05,0,0,-.025,0,0,0,.008),i.box("metal","#8d9296",s-.5,t*.8,.062,s/2,0,0);for(let o of[0,s])i.cz("metal",Ne,n,.085,o,0,0,18),i.cz("metal",Ei,n*.5,.1,o,0,0,12);return i}function zp(s,t="black"){let e=Sy[s],n=Mc[t],i=new ee,r=new de,{r:o,axis:a,rb:l}=e,c=e.drivers,h=e.back+.5,d=e.front-.55,u=o+.12;r.both((H,z)=>{H.box("iron",Mr,d-h,.3,.1,(h+d)/2,u,.5*z);for(let J of c)H.box("iron",Mr,.46,.62,.14,J,o,.5*z),H.pipe("iron",fe,.03,[[J-.55,u+.34,.56*z],[J,u+.44,.56*z],[J+.55,u+.34,.56*z]]),H.bar("iron",fe,.03,[J-.55,u+.34,.56*z],[J-.55,u+.1,.56*z]),H.bar("iron",fe,.03,[J+.55,u+.34,.56*z],[J+.55,u+.1,.56*z]);for(let J of c)H.box("iron",xn,.09,.42,.13,J-o-.07,o+.05,.74*z,0,0,.12),H.bar("iron",xn,.025,[J-o-.12,o+.5,.74*z],[J-o-.1,o-.2,.74*z])}),r.box("iron",Mr,.35,.34,1.1,d,u,0);let p=e.x1-e.x0,f=[];f.push([l+.07,0],[l+.07,p*.38],[l,p*.62],[l,p]),r.lathe("paint",n.body,f,48,e.x0,a,0,0,0,-Math.PI/2);for(let H=0;H<=6;H++){let z=H/6,J=z<.38?l+.07:z<.62?l+.07*(1-(z-.38)/.24):l;r.cx(H===0||H===6?"metal":"paint",H===0||H===6?n.trim:n.body,J+.018,.07,e.x0+p*z,a,0,48)}let x=e.sb-e.x1,m=l+.035;r.cx("iron","#2b2d2f",m,x,e.x1+x/2,a,0,48),r.lathe("iron","#2b2d2f",[[0,.2],[.34,.19],[.62,.12],[.72,.03],[.74,0],[m-.02,0],[m,-.03]],48,e.sb,a,0,0,0,-Math.PI/2);for(let H=0;H<20;H++){let z=H/20*6.283;r.cx("metal",xn,.025,.05,e.sb+.02,a+Math.cos(z)*(m-.1),Math.sin(z)*(m-.1),6)}for(let H=0;H<8;H++){let z=H/8*6.283+.39;r.box("metal",xn,.05,.13,.06,e.sb+.05,a+Math.cos(z)*.72,Math.sin(z)*.72,z)}r.cx("metal",Ne,.07,.12,e.sb+.23,a,0,14),r.box("metal",Ne,.03,.36,.04,e.sb+.27,a,0,.5),r.box("metal",Ne,.03,.36,.04,e.sb+.3,a,0,-.9),r.box("iron",xn,.05,.08,.74,e.sb+.13,a+.3,.42),r.box("iron",xn,.05,.08,.74,e.sb+.13,a-.3,.42),r.cy("iron",xn,.04,.8,e.sb+.07,a,.78,8),r.add(new hn(.2,.2,.05,28),"metal",n.trim,e.sb+.2,a-.38,0,0,0,-Math.PI/2),r.extrude("iron",Mr,dc([[-.62,0],[.62,0],[.5,1.25],[-.5,1.25]]),1.1,e.stack-.55-.1,a-1.95,0,0,Math.PI/2,0),r.both((H,z)=>{let J=1.27*z,ut=e.cylY;H.cx("paint",n.body,.43,1.2,e.cyl,ut,J,30),H.cx("metal",Ne,.45,.07,e.cyl+.62,ut,J,30),H.cx("metal",Ne,.45,.07,e.cyl-.62,ut,J,30),H.cx("metal",n.trim,.2,.1,e.cyl+.68,ut,J,20),H.cx("paint",n.body,.27,1.35,e.cyl,ut+.63,J-.04*z,24),H.cx("metal",Ne,.28,.05,e.cyl+.69,ut+.63,J-.04*z,24),H.cx("metal",Ne,.28,.05,e.cyl-.69,ut+.63,J-.04*z,24),H.box("paint",n.body,1.1,.5,.5,e.cyl,ut+.3,J-.22*z);for(let B=0;B<10;B++){let ie=B/10*6.283;H.cx("metal",xn,.022,.04,e.cyl+.66,ut+Math.cos(ie)*.36,J+Math.sin(ie)*.36,6)}H.pipe("iron","#2b2d2f",.15,[[e.stack-.1,a+.35,.78*z],[e.stack-.1,a-.3,1.12*z],[e.cyl,ut+.85,1.2*z]],14);let Pt=e.cyl-.7,Ut=1.55;for(let B of[.17,-.17])H.box("metal","#9aa0a4",Ut,.055,.12,Pt-Ut/2,ut+B,J);H.box("iron",fe,.1,.95,.1,Pt-Ut,ut+.32,J-.05*z),H.box("iron",fe,.1,.1,.75,Pt-Ut,ut+.7,J-.35*z),H.cx("iron",fe,.03,.3,e.cyl-.4,ut-.5,J,8),H.cx("iron",fe,.03,.3,e.cyl+.4,ut-.5,J,8)});let g=a+m;r.lathe("iron","#232527",[[.62,-.12],[.5,.02],[.36,.1],[.31,.22],[.3,.85],[.36,.93],[.4,.96],[.4,1.03],[.34,1.06],[.27,1],[.26,.4]],32,e.stack,g-.05,0),r.lathe("metal",n.trim,[[.355,.9],[.41,.95],[.41,1.03],[.35,1.05]],32,e.stack,g-.045,0);let v=(H,z,J,ut)=>{r.lathe("paint",n.body,[[z+.2,-.14],[z+.06,0],[z,.12],[z,J*.62],[z*.9,J*.84],[z*.6,J*.97],[0,J]],36,H,a+l-.02,0),ut&&r.lathe("metal",n.trim,[[z+.1,-.03],[z+.045,.06],[z+.01,.1]],36,H,a+l-.015,0)},b=Math.max(2*o+.3,1.95),y=e.x0+p*.74,w=e.x0+p*.42;v(y,.4,.72,!0),v(w,.47,.84,!0),r.both((H,z)=>{for(let J of[c[0]+.3,c[1]+.3]){let ut=[];for(let Ut=0;Ut<=9;Ut++){let B=Ut/9,ie=.32+B*1.45,Jt=l+.06;ut.push([y+(J-y)*Math.min(1,B*1.15),a+Math.cos(ie)*Jt,Math.sin(ie)*Jt*z])}ut.push([J,b,1*z],[J,2*o+.1,.84*z],[J+.05,2*o-.1,.8*z]),H.pipe("metal",Op,.02,ut,44)}});for(let H of[-.16,.16])r.cy("metal",Ei,.07,.34,w-.95,a+l+.22,H,12,.05),r.cy("metal",Ne,.035,.2,w-.95,a+l+.45,H,8);r.cy("metal",Ei,.055,.42,w+.1,a+l+1,0,12),r.cy("metal",Ei,.085,.16,w+.1,a+l+1.2,0,12);let M=e.x0+p*.9;r.box("iron",fe,.1,.5,.06,M,a+l+.22,.26),r.box("iron",fe,.1,.5,.06,M,a+l+.22,-.26),r.bar("iron",fe,.03,[M,a+l+.45,-.28],[M,a+l+.45,.28]),r.lathe("metal",Ei,[[0,.3],[.07,.3],[.11,.22],[.13,.08],[.2,-.02],[.18,-.02],[.1,.06]],24,M,a+l+.13,0),r.cz("iron",fe,.12,.3,e.x0+.55,a+l+.22,.25,14),r.box("iron",fe,.3,.1,.4,e.x0+.55,a+l+.06,.2);let _=e.cab-.05,S=e.x0-_+.02,L=new Re,A=l+.1,R=-1.35;L.moveTo(-1.18,R),L.lineTo(-1.12,-.1),L.absarc(0,0,A,Math.PI*.97,Math.PI*.03,!0),L.lineTo(1.18,R),L.closePath(),r.extrude("paint",n.body,L,S,_,a,0,0,Math.PI/2,0,0,28),r.both((H,z)=>{for(let J=0;J<4;J++)for(let ut=0;ut<3;ut++)H.cz("metal",xn,.025,.05,_+.3+J*S/4.2,a-.35-ut*.3,1.15*z,6)}),r.box("iron","#1d1f20",S+.5,.5,1.7,_+S/2,a+R-.2,0);let C=e.cab-e.back-.15,I=e.cab-C/2,F=1.48,k=1.72,V=a+1.02,N=new Re,X=(H,z)=>{let J=new ei;return J.moveTo(H,V-.95),J.lineTo(H+z,V-.95),J.lineTo(H+z,V-.22),J.lineTo(H,V-.22),J.closePath(),J};N.moveTo(0,k-.45),N.lineTo(C-.55,k-.45),N.lineTo(C-.55,k+.3),N.quadraticCurveTo(C-.2,k+.9,C-.22,V-.2),N.lineTo(C-.02,V),N.lineTo(0,V),N.closePath(),N.holes.push(X(.28,.56),X(.94,.56)),r.both((H,z)=>{H.extrude("paint",n.cab,N,.06,e.cab,0,F*z+(z>0?-.06:0),0,0,0)}),r.parts.paint.splice(-2,2),r.at(e.cab,0,0,H=>H.both((z,J)=>{z.extrude("paint",n.cab,N,.06,0,0,F*J-.03,0,0,0);for(let[ut,Pt]of[[.28,.56],[.94,.56]])z.box("metal",n.trim,Pt+.08,.04,.09,ut+Pt/2,V-.95,F*J),z.box("metal",n.trim,Pt+.08,.04,.09,ut+Pt/2,V-.22,F*J),z.box("metal",n.trim,.04,.73,.09,ut,V-.585,F*J),z.box("metal",n.trim,.04,.73,.09,ut+Pt,V-.585,F*J);z.box("matte","#4a2d1c",1.25,.07,.14,.9,V-.99,(F+.05)*J),z.bar("metal",n.trim,.022,[C-.62,k-.3,(F+.06)*J],[C-.3,V-.3,(F+.06)*J]);for(let ut=0;ut<3;ut++)z.box("iron",fe,.42,.035,.28,C-.85,k-.55-ut*.33,(F-.12)*J);z.box("iron",fe,.04,1,.04,C-.66,k-.85,(F-.02)*J),z.box("iron",fe,.04,1,.04,C-1.05,k-.85,(F-.02)*J)}),0,0,0,[-1,1,1]);let U=new Re;U.moveTo(-F,k-.45),U.lineTo(F,k-.45),U.lineTo(F,V),U.quadraticCurveTo(0,V+.62,-F,V),U.closePath();for(let H of[1,-1]){let z=new ei;z.moveTo(H*1.36,V-.72),z.lineTo(H*1.36,V-.08),z.lineTo(H*.98,V-.02+.1),z.lineTo(H*1.16,V-.72),z.closePath(),U.holes.push(z)}r.extrude("paint",n.cab,U,.06,e.cab-.06,0,0,0,Math.PI/2,0);let W=new Re;W.moveTo(-F-.16,V-.06),W.quadraticCurveTo(0,V+.7,F+.16,V-.06),W.lineTo(F+.16,V),W.quadraticCurveTo(0,V+.78,-F-.16,V),W.closePath(),r.extrude("iron","#232527",W,C+.35,e.back-.05,0,0,0,Math.PI/2,0,0,18),r.box("iron","#232527",.8,.07,.9,I,V+.42,0),r.box("matte","#4b3a2a",C,.08,F*2-.1,I,k-.1,0);let j=e.cab-.12;r.cx("iron","#202224",1,.14,j,a-.15,0,32),r.box("iron","#101112",.06,.42,.56,j-.09,a-.82,0),r.box("glow","#ff7a1f",.02,.1,.4,j-.125,a-.82,0);for(let[H,z,J]of[[.42,0,.15],[.3,.38,.1],[.3,-.38,.1]])r.cx("metal",Ei,J+.02,.06,j-.1,a+H,z,18),r.cx("matte","#f4f0e2",J,.07,j-.105,a+H,z,18);r.bar("metal",Tu,.03,[j-.12,a+.05,.1],[j-.3,a+.05,.75]);for(let H of[-.5,.5])r.cy("metal",Ei,.03,.4,j-.12,a-.2,H,8),r.box("matte","#5a3220",.4,.1,.45,I-.1,k+.55,H*2.1);let nt=Math.max(2*o+.3,1.95),Rt=e.sb-.35;r.both((H,z)=>{H.box("iron","#232527",Rt-e.cab,.06,.62,(Rt+e.cab)/2,nt,1.2*z),H.box("metal",n.trim,Rt-e.cab,.05,.025,(Rt+e.cab)/2,nt-.01,1.52*z),H.pipe("iron","#232527",.035,[[Rt,nt,1.2*z],[Rt+.5,nt-.5,1.2*z],[e.front-.5,u+.42,1.2*z]],10);for(let Pt=1;Pt<4;Pt++)H.box("iron","#232527",.24,.04,.5,Rt+Pt*(e.front-.5-Rt)/4,nt-Pt*(nt-u-.42)/4-.03,1.15*z);let J=a+.42,ut=Math.sqrt(m*m-.42*.42)+.11;H.pipe("metal",Ne,.024,[[e.cab+.05,J,ut*z],[0,J,ut*z],[e.sb-.2,J,ut*z],[e.sb+.12,J+.1,(ut-.3)*z],[e.sb+.14,a+.8,.25*z]],40);for(let Pt=e.cab+.5;Pt<e.sb;Pt+=1.35)H.cz("metal",Ne,.018,.14,Pt,J,(ut-.06)*z,6);H.pipe("metal",Op,.034,[[e.cab,a-.25,1.13*z],[e.x0+.5,a-.22,1.1*z],[y+.3,a-.1,(l+.07)*z],[y+.7,a+.02,(l+.02)*z]],30),H.cz("metal",Ei,.09,.12,y+.7,a+.02,(l+.03)*z,12),H.pipe("iron",fe,.045,[[e.cab,nt-.14,1.3*z],[0,nt-.14,1.3*z],[Rt,nt-.14,1.3*z]],12),H.cx("iron",fe,.2,1.9,e.x0+p*.28,nt-.32,1.18*z,20),H.lathe("iron",fe,[[0,.06],[.13,.04],[.2,0]],20,e.x0+p*.28+.95,nt-.32,1.18*z,0,0,-Math.PI/2)});let Z=e.x0+p*.55;r.cy("metal","#6d7377",.15,.42,Z,nt+.62,1.16,16),r.cy("metal","#6d7377",.17,.42,Z,nt+.16,1.16,16),r.cy("metal",Ne,.05,.2,Z,nt+.39,1.16,8);for(let H=0;H<5;H++)r.cy("metal","#7f868a",.19,.025,Z,nt+.02+H*.075,1.16,16);r.box("paint",Tu,.16,.34,2.75,e.front-.5,u+.24,0),r.box("iron","#232527",1.15,.06,2.5,e.front-1.05,u+.43,0);let ht=e.front-.42;for(let H=-7;H<=7;H++){let z=H*.17;r.bar("iron",H%2?"#232527":"#2b2d2f",.034,[ht,u+.1,z],[ht+.95-Math.abs(H)*.085,.17,z*.92])}r.pipe("iron","#232527",.045,[[ht+.3,.15,1.2],[ht+.95,.15,.05],[ht+.95,.15,-.05],[ht+.3,.15,-1.2]],20),r.box("iron",xn,.5,.16,.18,ht+.15,u+.2,0),r.box("iron",xn,.18,.34,.26,ht+.42,u+.2,0),r.both((H,z)=>{H.cy("metal",n.trim,.02,.75,e.front-.6,u+.8,1.15*z,8),H.box("glow","#fff1c4",.07,.13,.1,e.front-.55,u+.62,.95*z),H.box("iron",fe,.13,.2,.15,e.front-.61,u+.62,.95*z)});let Mt=e.sb+.02,Dt=a+m+.16;r.box("iron",fe,.5,.06,.4,Mt-.08,Dt-.22,0),r.cx("iron",fe,.24,.46,Mt,Dt+.02,0,24),r.cx("metal",n.trim,.255,.05,Mt+.23,Dt+.02,0,24),r.cx("glow","#fff6d8",.2,.03,Mt+.25,Dt+.02,0,24),i.add(r.build());for(let H of[1,-1]){let z=$i(e.num,1.15,.42,n.trim);z.position.set(e.cab-C/2+.15,k+.02,(F+.045)*H),H<0&&(z.rotation.y=Math.PI),i.add(z)}let ct=$i(e.num.slice(0,2),.3,.2,"#17191b");ct.position.set(e.sb+.235,a-.38,0),ct.rotation.y=Math.PI/2,i.add(ct);let Et={spin:[],sides:[]},jt=c[e.main],Ht=c.map((H,z)=>Bp(o,o>.9?18:14,n,{weight:z===e.main?.75:.5,pin:z===e.main?.4:.26,cr:e.cr})).map(H=>H.build());c.forEach((H,z)=>{let J=new ee;J.position.set(H,o,0);for(let Pt of[1,-1]){let Ut=Ht[z].clone();Ut.position.z=.76*Pt,Pt<0&&(Ut.scale.z=-1,Ut.rotation.z=Math.PI/2),J.add(Ut)}let ut=new de;ut.cz("iron",fe,.09,1.5,0,0,0,12),J.add(ut.build()),i.add(J),Et.spin.push([J,o])});let Kt=Bp(e.pr,10,n).build(),it=(H,z)=>{let J=new ee,ut=new de;H.length>1?ut.both((Pt,Ut)=>Pt.box("iron",fe,H[1]-H[0]+.5,.16,.1,(H[0]+H[1])/2,z+.02,.56*Ut)):ut.box("iron",fe,.3,.2,1.3,H[0],z+.1,0),J.add(ut.build());for(let Pt of H){let Ut=new ee;Ut.position.set(Pt,z,0);for(let B of[1,-1]){let ie=Kt.clone();ie.scale.set(z/e.pr,z/e.pr,B),ie.position.z=.76*B,Ut.add(ie)}J.add(Ut),Et.spin.push([Ut,z])}i.add(J)};if(it(e.pilot,e.pr),e.trail){it([e.trail],.54);let H=new de;H.both((z,J)=>z.box("iron",fe,1.5,.3,.14,e.trail,.62,1*J)),i.add(H.build())}let pt=e.cyl-.7-jt-.78,ft=Math.max(...c)-Math.min(...c);for(let H of[1,-1]){let z={s:H,z:H,phase:H>0?0:Math.PI/2},J=new de;J.at(Math.min(...c),0,0,ie=>{var me;let Jt=yc(ft,.065,"#b9bfc3");for(let dt in Jt.parts)((me=J.parts)[dt]||(me[dt]=[])).push(...Jt.parts[dt].map(Me=>Me.applyMatrix4(J.stack[J.stack.length-1])))});for(let ie of c)J.cz("metal",Ne,.125,.09,ie,0,0,18),J.cz("metal",Ei,.05,.13,ie,0,0,10);z.couple=J.build(),z.main=yc(pt,.085,"#c6ccd0",.13).build();let ut=new de;ut.box("metal","#aab0b4",.42,.26,.16,0,0,0),ut.cx("metal",Ne,.045,1.5,.95,0,0,12),ut.box("metal",Ne,.08,.46,.05,0,-.28,.06*H),z.cross=ut.build();let Pt=new de;Pt.box("metal",Ne,.42,.09,.05,.1,0,0),z.ecc=Pt.build(),z.lx=jt+(e.cyl-jt)*.52,z.ly=nt-.42;let Ut=z.lx-jt;z.eLen=Math.hypot(Ut,z.ly-.42-o),z.er=yc(z.eLen,.035,"#b9bfc3",.06).build();let B=new de;B.box("metal","#9aa0a4",.09,.74,.07,0,-.02,0,0,0,0),B.cz("metal",Ne,.07,.12,0,0,0,12),z.link=B.build(),z.rad=yc(e.cyl-.75-z.lx,.03,"#b9bfc3",.05).build();for(let ie of[z.couple,z.main,z.cross,z.ecc,z.er,z.link,z.rad])i.add(ie);Et.sides.push(z)}let Ct=H=>{for(let[z,J]of Et.spin)z.rotation.z=-H/J;for(let z of Et.sides){let J=-H/o+(z.s<0?Math.PI/2:0),ut=Math.cos(J)*e.cr,Pt=Math.sin(J)*e.cr,Ut=z.s;z.couple.position.set(ut,o+Pt,.92*Ut);let B=jt+ut,ie=o+Pt,Jt=e.cylY-ie,me=B+Math.sqrt(pt*pt-Jt*Jt);z.main.position.set(B,ie,1.09*Ut),z.main.rotation.z=Math.atan2(Jt,me-B),z.cross.position.set(me,e.cylY,1.27*Ut);let dt=J+Math.PI/2,Me=jt+Math.cos(dt)*.2,Gt=o+Math.sin(dt)*.2;z.ecc.position.set(B,ie,1.17*Ut),z.ecc.rotation.z=Math.atan2(Gt-ie,Me-B);let Xt=Math.cos(dt)*.28,P=z.lx+Xt*.75,E=z.ly-.4;z.er.position.set(Me,Gt,1.22*Ut),z.er.rotation.z=Math.atan2(E-Gt,P-Me),z.link.position.set(z.lx,z.ly,1.22*Ut),z.link.rotation.z=Xt*1.7,z.rad.position.set(z.lx-Xt*.35,z.ly+.16,1.22*Ut),z.rad.rotation.z=Math.atan2(e.cylY+.63-z.ly-.16,e.cyl-.75-z.lx)}};return Ct(0),{group:i,update:Ct,len:e.len,bf:Math.max(...c),br:Math.min(...c),stack:new D(e.stack,g+1.05,0),cylinders:[e.cyl+.5,e.cylY,1.5],eye:new D(e.cab-.7,a+.95,1.98),wheelR:o,whistle:new D(w+.1,a+l+1.3,0)}}function Tn(s,t,e=.42){s.both((n,i)=>{let r=.98*i;n.box("iron",fe,2.35,.12,.1,t,e+.3,r),n.bar("iron",fe,.05,[t-1.1,e+.26,r],[t-.35,e-.12,r]),n.bar("iron",fe,.05,[t+1.1,e+.26,r],[t+.35,e-.12,r]),n.box("iron",fe,.85,.1,.1,t,e-.14,r);for(let o=-1;o<=1;o++)n.cy("iron","#4b4f52",.07,.34,t+o*.17,e+.08,r,8);for(let o of[-.88,.88])n.box("iron",fe,.3,.3,.16,t+o,e+.02,r),n.cz("metal","#777",.07,.18,t+o,e,r,10)}),s.box("iron",fe,.34,.22,2,t,e+.28,0)}var Eu;function wy(s=.42){if(!Eu){let e=new de;e.both((n,i)=>{n.lathe("metal","#a9adb0",[[0,.03],[.16,.03],[.2,-.01],[.33,0],[.36,.05],[.42,.05],[.42,-.05],[.465,-.06],[.465,-.09],[0,-.05]],26,0,0,.76*i,Math.PI/2*i),n.box("iron","#5d6164",.1,.26,.03,.18,0,.8*i)}),e.cz("iron",fe,.07,1.5,0,0,0,10),Eu=e.build()}let t=Eu.clone();return t.scale.setScalar(s/.42),t}function Ti(s,t,e=.42){return t.map(n=>{let i=wy(e);return i.position.set(n,e,0),s.add(i),[i,e]})}var ci=s=>t=>{for(let[e,n]of s)e.rotation.z=-t/n};function Au(s,t,e,n,i,r,o=1){let a=o*9301+7,l=()=>(a=(a*9301+49297)%233280)/233280,c=26,h=14,d=new un(t,e,c,h);d.rotateX(-Math.PI/2);let u=d.attributes.position,p=(x,m)=>n*Math.pow(Math.max(0,1-Math.pow(Math.abs(x)/(t/2),4)),.8)*Math.pow(Math.max(0,1-Math.pow(Math.abs(m)/(e/2),2.6)),.8);for(let x=0;x<u.count;x++)u.setY(x,p(u.getX(x),u.getZ(x))+(l()-.5)*.1);let f=d.toNonIndexed();f.computeVertexNormals(),s.add(f,"iron","#141517",i,r,0);for(let x=0;x<t*e*7;x++){let m=(l()-.5)*t*.94,g=(l()-.5)*e*.92,v=new cs(.07+l()*.11,0);s.add(v,"iron",l()>.5?"#1b1c1f":"#26282c",i+m,r+p(m,g)+.02,g,l()*3,l()*3,l()*3)}}function kp(s,t="black"){let e=Mc[t],n=new ee,i=new de,r=9.3,o=1.42,a=1.12,l=s==="pacific"?3.25:2.95;i.box("iron",Mr,r,.24,2.3,0,a-.06,0),i.box("iron",Mr,.24,.36,2.8,r/2-.1,a,0),i.box("paint",Tu,.24,.36,2.8,-r/2+.1,a,0);let c=Ep(r-.5,o*2,.28);i.add(new ls(c,{depth:l-a-.5,bevelEnabled:!1,curveSegments:6}),"paint",e.body,0,a+.06,0,-Math.PI/2),i.box("iron","#1b1d1f",3.2,.06,o*2-.1,-r/2+1.95,l-.42,0),i.both((d,u)=>{d.extrude("paint",e.body,dc([[0,0],[.07,0],[.07,.55],[.25,.95],[.2,.98],[0,.6]].map(([p,f])=>[p*u,f])),5.35,-1.2,l-.46,(o-.07)*u,0,Math.PI/2,0),d.box("metal",e.trim,r-.9,.035,.02,0,a+.32,(o+.005)*u),d.box("metal",e.trim,r-.9,.035,.02,0,l-.62,(o+.005)*u);for(let p=0;p<34;p++){let f=-r/2+.6+p*(r-1.2)/33;for(let x of[a+.16,l-.5])d.add(new Fi(.022,6,4),"paint",e.body,f,x,o*u)}for(let p of[-2.6,0,2.6])for(let f=0;f<9;f++)d.add(new Fi(.02,6,4),"paint",e.body,p,a+.25+f*(l-a-.8)/8,o*u);d.bar("metal",e.trim,.022,[r/2-.22,a+.2,(o+.07)*u],[r/2-.22,l-.1,(o+.07)*u]),d.bar("metal",e.trim,.022,[-r/2+.25,a+.2,(o+.05)*u],[-r/2+.25,l-.6,(o+.05)*u]);for(let p=0;p<2;p++)d.box("iron",fe,.5,.04,.26,r/2-.5,a-.35-p*.32,1.28*u);d.pipe("metal",Ne,.022,[[-r/2+.3,l-.42,o*.92*u],[-r/2+.3,l-.1,o*.92*u],[-1.6,l-.1,o*.92*u],[-1.4,l-.42,o*.92*u]],26)}),i.box("paint",e.body,.08,.95,o*2-.1,-1.24,l-.04,0),i.box("paint",e.body,.08,.5,o*2-.5,r/2-.5,l-.3,0),Au(i,5.1,o*2-.15,.85,1.4,l-.1,3),i.cy("iron",fe,.36,.16,-r/2+1.7,l-.32,0,24),i.cy("iron",xn,.32,.07,-r/2+1.7,l-.21,0,24),i.box("metal",Ne,.05,.05,.5,-r/2+1.7,l-.16,0);for(let d=0;d<6;d++)i.box("iron","#232527",.05,.035,.46,-r/2+.06,a+.35+d*.28,.85);i.both((d,u)=>d.bar("iron","#232527",.022,[-r/2+.06,a+.1,.85+.22*u],[-r/2+.06,l-.3,.85+.22*u])),i.cx("iron",fe,.17,.22,-r/2+.12,l-.1,0,18),i.cx("glow","#ffe9b0",.13,.03,-r/2-.005,l-.1,0,18),i.box("glow","#ff3a22",.04,.1,.08,-r/2-.03,a+.1,1.05),i.box("glow","#ff3a22",.04,.1,.08,-r/2-.03,a+.1,-1.05),i.box("iron",xn,.5,.16,.18,-r/2-.2,.92,0),i.box("iron",xn,.18,.34,.26,-r/2-.42,.92,0);let h=2.75;Tn(i,h),Tn(i,-h),n.add(i.build());for(let d of[1,-1]){let u=$i("GRANITE & WILLOW",6.6,.62,e.trim,{spacing:.08});u.position.set(0,(a+l)/2-.12,(o+.022)*d),d<0&&(u.rotation.y=Math.PI),n.add(u)}return{group:n,update:ci(Ti(n,[h-.88,h+.88,-h-.88,-h+.88])),len:r+.9,bf:h,br:-h}}var br="#26292b",Ji="#3a3d40",Ey="#c3c8cc";function Po(s,t,e=1){s.box("iron",br,t-.3,.22,.5,0,e-.12,0),s.both((n,i)=>{n.box("iron",br,t-.2,.2,.1,0,e-.06,1.3*i),n.box("iron",Ji,.45,.16,.18,(t/2+.1)*i,.92,0),n.box("iron",Ji,.18,.32,.26,(t/2+.3)*i,.92,0)}),s.cx("iron",Ji,.16,.9,.6,e-.38,.55,14),s.bar("iron",Ji,.025,[-t*.3,e-.4,.3],[t*.3,e-.4,.3])}var bc=(s,t,e,n,i,r)=>{for(let o=n;o<i;o+=.32)s.box("metal","#8a8f92",r?.03:.42,.03,r?.42:.03,t,o,e)};function As(s,t,e,n,i,r,o="#ece6d6",a=0){for(let l of[1,-1]){let c=$i(t,e,n,o);c.position.set(a*l,i,r*l),l<0&&(c.rotation.y=Math.PI),s.add(c)}}var Ty={hopper(s){let t=new ee,e=new de,n=10.4,i=s%2?"#4a2b22":"#2c3033",r=1.42;Po(e,n),e.both((a,l)=>{a.box("paint",i,n,1.75,.07,0,2.05,r*l),a.box("paint",i,n+.1,.12,.16,0,2.95,r*l);for(let c=0;c<=9;c++)a.box("paint",i,.1,1.75,.12,-n/2+.05+c*(n-.1)/9,2.05,(r+.07)*l);bc(a,(n/2-.4)*l,(r+.12)*l,1.2,2.9,!1)}),e.box("paint",i,.07,1,r*2,n/2-.02,2.45,0),e.box("paint",i,.07,1,r*2,-n/2+.02,2.45,0);for(let a of[1,-1])e.box("paint",i,2,.07,r*2,a*(n/2-.85),1.55,0,0,0,a*.62);for(let a of[-1.6,1.6])for(let l of[1,-1])e.box("iron","#212426",1.5,.07,2.4,a+l*.55,.88,0,0,0,l*.85);Au(e,n-.15,r*2-.1,.62,0,2.72,s+5),Tn(e,n/2-1.75),Tn(e,-n/2+1.75),t.add(e.build()),As(t,"G&W",2.2,.7,2.2,r+.145),As(t,String(5100+s*37),1.2,.32,1.55,r+.145);let o=n/2-1.75;return{group:t,bf:o,br:-o,update:ci(Ti(t,[o-.88,o+.88,-o-.88,-o+.88]))}},boxcar(s){let t=new ee,e=new de,n=11.4,i=["#7c2f22","#8a5a24","#3c5a48"][s%3],r=1.42,o=2.55;Po(e,n),e.box("paint",i,n,o,r*2,0,1.05+o/2,0);let a=new Re;a.moveTo(-r-.1,0),a.lineTo(0,.42),a.lineTo(r+.1,0),a.closePath(),e.extrude("iron","#4d5154",a,n+.1,-n/2-.05,1.05+o,0,0,Math.PI/2,0),e.box("matte","#6e5a41",n+.2,.06,.5,0,1.55+o,0),e.both((c,h)=>{for(let d=0;d<=14;d++){let u=-n/2+.08+d*(n-.16)/14;Math.abs(u)>1.2&&c.box("paint",i,.07,o,.06,u,1.05+o/2,(r+.02)*h)}c.box("paint",i,1.95,o-.25,.1,.1,1.05+o/2-.03,(r+.06)*h),c.box("metal","#8a8f92",4.2,.06,.1,1,1.02+o,(r+.1)*h),c.box("metal","#8a8f92",4.2,.06,.1,1,1.1,(r+.1)*h),c.box("metal",Ey,.05,.5,.06,.85,2.2,(r+.14)*h),bc(c,(n/2-.35)*h,(r+.08)*h,1.2,3.6,!1),bc(c,(n/2+.04)*h,.9,1.2,3.7,!0)}),e.cz("metal","#8a8f92",.26,.04,0,4.2,0,16),Tn(e,n/2-1.75),Tn(e,-n/2+1.75),t.add(e.build()),As(t,"GRANITE",2.6,.55,3,r+.062,"#ece6d6",-3.1),As(t,"& WILLOW",2.6,.5,2.45,r+.062,"#ece6d6",-3.1),As(t,String(20400+s*73),1.6,.36,1.75,r+.062,"#ece6d6",3.3);let l=n/2-1.75;return{group:t,bf:l,br:-l,update:ci(Ti(t,[l-.88,l+.88,-l-.88,-l+.88]))}},logs(s){let t=new ee,e=new de,n=11.8,i=1.4;Po(e,n),e.box("matte","#5d4a35",n,.12,i*2,0,1.1,0);let r=s*77+3,o=()=>(r=(r*9301+49297)%233280)/233280;e.both((l,c)=>{for(let h=0;h<6;h++)l.box("iron",Ji,.1,1.9,.1,-n/2+.8+h*(n-1.6)/5,2,(i-.02)*c),l.box("iron",Ji,.18,.3,.16,-n/2+.8+h*(n-1.6)/5,1.1,i*c)}),[[4,1.45],[3,1.99],[4,2.51],[3,3.03]].forEach(([l,c])=>{for(let h=0;h<l;h++){let d=.27+o()*.045,u=(h-(l-1)/2)*.64,p=n-.9+o()*.7,f=(o()-.5)*.4,x=["#6b4a30","#5a3d28","#7a5738"][o()*3|0];e.cx("matte",x,d,p,f,c,u,11,d*.92);for(let m of[1,-1])e.cx("matte","#d9b27a",d*.9,.02,f+m*(p/2+.005),c,u,11),e.cx("matte","#b98a52",d*.5,.02,f+m*(p/2+.012),c,u,9)}});for(let l of[-3,3])e.pipe("metal","#777",.02,[[l,1.2,i-.05],[l,2.9,i-.12],[l,3.42,.6],[l,3.42,-.6],[l,2.9,-i+.12],[l,1.2,-i+.05]],20);Tn(e,n/2-1.75),Tn(e,-n/2+1.75),t.add(e.build());let a=n/2-1.75;return{group:t,bf:a,br:-a,update:ci(Ti(t,[a-.88,a+.88,-a-.88,-a+.88]))}},tank(s){let t=new ee,e=new de,n=10.8,i=s%2?"#d9d4c5":"#22262a",r=1.22,o=2.5;Po(e,n),e.lathe("paint",i,[[0,0],[r*.6,.06],[r*.92,.22],[r,.42],[r,n-1],[r*.92,n-.8],[r*.6,n-.64],[0,n-.58]],36,n/2-.29,o,0,0,0,Math.PI/2);for(let l of[-3.6,-1.2,1.2,3.6])e.cx("metal","#6a7074",r+.015,.08,l,o,0,36);for(let l of[-3.4,3.4])e.box("iron",br,.5,.6,2.1,l,1.3,0);e.lathe("paint",i,[[.52,-.3],[.52,.42],[.44,.52],[0,.56]],24,0,o+r,0),e.cy("metal","#8a8f92",.2,.1,0,o+r+.6,0,16),e.box("metal","#8a8f92",2.2,.04,.5,-1.6,o+r-.02,0),e.both((l,c)=>{l.pipe("metal","#8a8f92",.025,[[-n/2+.4,o-.1,1.3*c],[0,o-.1,1.32*c],[n/2-.4,o-.1,1.3*c]],12),bc(l,.75,1.3*c,1.2,3.7,!1)}),Tn(e,n/2-1.75),Tn(e,-n/2+1.75),t.add(e.build());let a=n/2-1.75;return As(t,s%2?"DAIRY":"FAIRHAVEN OIL",3,.5,o+.12,r+.02,s%2?"#1c4a34":"#ece6d6",-2.4),{group:t,bf:a,br:-a,update:ci(Ti(t,[a-.88,a+.88,-a-.88,-a+.88]))}},coach(s,t){let e=new ee,n=new de,i=16.8,r=1.42,o={black:"#24382e",green:"#1c4a34",blue:"#1b3f66",maroon:"#6a1a1f"}[t]||"#24382e",a=1,l=2.05,c=2.95,h=3.3;Po(n,i,1.02),n.both((p,f)=>{p.box("paint",o,i-1.7,l-a,.08,0,(l+a)/2,r*f),p.box("paint",o,i-1.7,h-c,.08,0,(h+c)/2,r*f),p.box("glass","#8d7348",i-1.8,c-l,.02,0,(c+l)/2,(r-.05)*f);let x=12;for(let m=0;m<=x;m++)p.box("paint",o,m%2?.16:.26,c-l,.08,-(i-1.7)/2+.1+m*(i-1.9)/x,(c+l)/2,r*f);p.box("metal","#d9a441",i-1.7,.03,.02,0,l-.06,(r+.045)*f),p.box("metal","#d9a441",i-1.7,.03,.02,0,a+.12,(r+.045)*f),p.box("iron",br,.08,.5,2.5,(i/2-.06)*f,1.45,0);for(let m of[-1.3,1.3])p.cy("metal","#d9a441",.025,2.2,(i/2-.08)*f,2.15,m,8);p.box("paint",o,.08,h-a,r*2,(i/2-.86)*f,(h+a)/2,0),p.box("glass","#5b4630",.03,1.7,.8,(i/2-.8)*f,2.05,0);for(let m=0;m<3;m++)p.box("iron",br,.7,.05,.3,(i/2-.45)*f,.95-m*.27,1.25);for(let m=0;m<3;m++)p.box("iron",br,.7,.05,.3,(i/2-.45)*f,.95-m*.27,-1.25);p.pipe("iron",Ji,.035,[[-i*.34,.95,.9*f],[-i*.16,.55,.9*f],[i*.16,.55,.9*f],[i*.34,.95,.9*f]],16)}),n.box("matte","#4b3a2a",i,.1,r*2-.1,0,a,0);let d=new Re;d.moveTo(-r-.12,0),d.quadraticCurveTo(-r*.95,.36,-.72,.42),d.lineTo(-.72,.74),d.quadraticCurveTo(0,.95,.72,.74),d.lineTo(.72,.42),d.quadraticCurveTo(r*.95,.36,r+.12,0),d.closePath(),n.extrude("iron","#3b3f42",d,i+.1,-i/2-.05,h,0,0,Math.PI/2,0,0,10),n.both((p,f)=>{for(let x=0;x<10;x++)p.box("glass","#a08657",.9,.18,.02,-i/2+1.5+x*1.53,h+.58,.73*f)});for(let p=0;p<5;p++)n.cy("iron",Ji,.12,.16,-i/2+2+p*3.2,h+.95,0,10);let u=i/2-2.6;return Tn(n,u),Tn(n,-u),e.add(n.build()),As(e,"GRANITE & WILLOW",5.2,.28,3.13,r+.05,"#e2b04e"),{group:e,bf:u,br:-u,update:ci(Ti(e,[u-.88,u+.88,-u-.88,-u+.88]))}}},Ru={};function Hp(s,t=0,e){let n=`${s}${t%3}${s==="coach"?e:""}`,i=Ru[n]||(Ru[n]=Ty[s](t%3,e)),r=i.group.clone(),o=r.children.slice(-4).map(a=>[a,.42]);return{group:r,bf:i.bf,br:i.br,update:ci(o)}}var Cu={arctic:{name:"Arctic white",base:"#eef1f3",band:"#15324f",stripe:"#d5402b",roof:"#c9d0d5"},ember:{name:"Ember red",base:"#b3261c",band:"#1c1d20",stripe:"#f0ede4",roof:"#7f1b14"},mint:{name:"Sea green",base:"#e9ede8",band:"#0d6b5e",stripe:"#0d6b5e",roof:"#bfcac5"},night:{name:"Night silver",base:"#5d666e",band:"#14171a",stripe:"#e0a63a",roof:"#474e55"}},Ay=1.5,Lo=3.75,Ry=.55;function Cy(s,t,e,n){let i=s*Math.PI*2-Math.PI/2,r=3.4,o=Math.cos(i),a=Math.sin(i),l=(e+n)/2,c=(e-n)/2,h=Math.sign(o)*Math.pow(Math.abs(o),2/r)*t,d=l+Math.sign(a)*Math.pow(Math.abs(a),2/r)*c;return[d,h*(d>l?1-.1*Math.pow((d-l)/c,2):1)]}function Iy(s,t){let e=t?70:6,n=48,i=[],r=[],o=[];for(let l=0;l<=e;l++){let c=t?1-Math.pow(1-l/e,1.7):l/e,h=-s/2+c*s,d=t?Math.max(0,(h-(s/2-t))/t):0,u=Lo-(Lo-1.02)*Math.pow(d,2.1),p=Ay*Math.sqrt(Math.max(4e-4,1-Math.pow(d,3.2)))*(1-.12*d),f=Ry+.1*d*d,x=Math.max(f+.02,u-(d>.9?(d-.9)*3.2*(u-f):0));for(let m=0;m<=n;m++){let[g,v]=Cy(m/n,p,x,f);i.push(h,g,v),r.push(c,m/n)}}for(let l=0;l<e;l++)for(let c=0;c<n;c++){let h=l*(n+1)+c,d=h+n+1;o.push(h,d,h+1,d,d+1,h+1)}let a=new pe;return a.setAttribute("position",new Wt(i,3)),a.setAttribute("uv",new Wt(r,2)),a.setIndex(o),a.computeVertexNormals(),a}function Py(s,t,e){let r=(o,a)=>{let l=u=>1024*(1-u),c=[[u=>u,1],[u=>1-u,-1]],h=(u,p)=>o.fillStyle=a?`rgb(0,${p},${a===2?0:30})`:u;h(s.base,80),o.fillRect(0,0,2048,1024),h(s.roof,120),o.fillRect(0,l(.62),2048,l(.38)-l(.62));let d=t?.6:1;for(let[u]of c){let p=(f,x,m,g,v,b)=>{h(v,b);let y=l(u(m)),w=l(u(g));o.fillRect(f*2048,Math.min(y,w),(x-f)*2048,Math.abs(y-w))};p(0,1,0,.085,"#3a4046",150),p(0,t?.9:1,.262,.345,s.band,40),p(0,t?.97:1,.15,.163,s.stripe,80);for(let f=.1;f<d-.05;f+=1.75/e){let x=l(u(.272)),m=l(u(.335));o.fillStyle=a?"rgb(0,14,60)":"#0d1318",o.beginPath(),o.roundRect(f*2048,Math.min(x,m),1.35/e*2048,Math.abs(x-m),12),o.fill(),a||(o.fillStyle="rgba(255,226,170,.22)",o.fillRect(f*2048+6,Math.min(x,m)+8,1.35/e*2048-12,Math.abs(x-m)-16))}for(let f of t?[.03,d-.02]:[.03,.965-.9/e]){let x=l(u(.112)),m=l(u(.352));o.strokeStyle=a?"rgb(0,160,0)":"rgba(20,26,32,.75)",o.lineWidth=4,o.strokeRect(f*2048,Math.min(x,m),1/e*2048,Math.abs(x-m))}}if(t){o.fillStyle=a?"rgb(0,10,80)":"#0a0f14",o.beginPath(),o.moveTo(1464.32,l(.6)),o.quadraticCurveTo(1433.6,l(.5),1464.32,l(.4)),o.lineTo(1638.4,l(.385)),o.quadraticCurveTo(1689.6,l(.5),1638.4,l(.615)),o.closePath(),o.fill();for(let u of[.335,.665])o.fillStyle=a?"rgb(0,10,0)":"#0a0f14",o.beginPath(),o.ellipse(1904.64,l(u),60,30,0,0,7),o.fill(),a||(o.fillStyle="#fffbe8",o.beginPath(),o.ellipse(1914.88,l(u),34,15,0,0,7),o.fill())}};return new ds({map:li(2048,1024,o=>r(o,0)),roughnessMap:li(2048,1024,o=>r(o,1),!1),metalnessMap:null,roughness:1,metalness:.1,clearcoat:.8,clearcoatRoughness:.12,side:ni})}var Gp={};function Sc(s,t="arctic",e=!1){let n=`${s}${t}${e}`,i=Gp[n];if(!i){let a=Cu[t],l=s?23.4:20.6,c=new ee,h=new ue(Iy(l,s?8.6:0),Py(a,s,l));h.castShadow=h.receiveShadow=!0,c.add(h);let d=new de,u=l/2-(s?4.9:3.2),p=-l/2+3.2;d.box("iron","#1d2023",l-(s?5:1),.3,2.2,s?-1.8:0,.62,0);for(let x of[u,p])d.both((m,g)=>{m.box("iron","#2c3135",3.1,.34,.16,x,.58,1.06*g),m.cz("iron","#4a5157",.17,.24,x-.55,.72,1.08*g,14),m.cz("iron","#4a5157",.17,.24,x+.55,.72,1.08*g,14);for(let v of[-1.2,1.2])m.box("iron","#14171a",.4,.34,.26,x+v,.48,1.05*g)}),d.box("iron","#1d2023",.6,.3,2,x,.62,0);let f=2.15;for(let x=0;x<4;x++)d.box("matte","#1a1c1e",.1,2.75-x%2*.16,2.5-x%2*.16,-l/2-.05-x*.1,f,0);if(!s)for(let x=0;x<4;x++)d.box("matte","#1a1c1e",.1,2.75-x%2*.16,2.5-x%2*.16,l/2+.05+x*.1,f,0);for(let x of s?[-6.5,-1.5]:[-5.5,5.5]){d.box("paint",a.roof,3.4,.2,1.6,x,Lo+.02,0);for(let m=0;m<6;m++)d.box("iron","#3b4248",.3,.02,1.3,x-1.3+m*.52,Lo+.13,0)}if(e){let m=Lo;for(let g of[-.5,.5])for(let v of[-.6,.6])d.cy("matte","#6b2f22",.07,.28,0+v,m+.12,g,10);d.box("metal","#7a8288",1.5,.07,1.2,0,m+.28,0),d.both((g,v)=>{g.bar("metal","#7a8288",.035,[0-.6,m+.3,.42*v],[0+.75,m+.95,.3*v]),g.bar("metal","#7a8288",.03,[0+.75,m+.95,.3*v],[0-.1,m+1.62,.5*v])}),d.bar("metal","#c3c8cc",.04,[0-.1,m+1.62,-.85],[0-.1,m+1.62,.85])}c.add(d.build()),i=Gp[n]={group:c,bf:u,br:p,len:l}}let r=i.group.clone(),o=Ti(r,[i.bf-1.2,i.bf+1.2,i.br-1.2,i.br+1.2],.44);return{group:r,bf:i.bf,br:i.br,len:i.len,update:ci(o),eye:s?new D(Ly(i)-6.4,2.75,0):null}}var Ly=s=>s.len/2;var Sr=class{constructor(t,e){this.group=new ee,this.units=[];let n=0,i=(r,o)=>(r.off=n,r.span=o,n+=o,this.group.add(r.group),this.units.push(r),r);if(t==="steam"){let r=wn[e.engine],o=this.loco=zp(e.engine,e.livery),a=kp(e.engine,e.livery);i(o,o.len),i(a,r.len-o.len),e.cars.forEach((l,c)=>i(Hp(l,c,e.livery),Xi[l].len))}else{let r=Ge.speed,o=this.loco=i(Sc(!0,e.livery),r.endLen);for(let l=0;l<e.mids;l++)i(Sc(!1,e.livery,l===0||l===e.mids-1),r.midLen);let a=i(Sc(!0,e.livery),r.endLen);a.flip=!0}this.len=n,this.a={},this.b={}}onPath(t,e,n=e){let{a:i,b:r}=this;for(let o of this.units){let a=e-o.off-o.span/2,l=o.flip?-1:1;t.at(a+(l>0?o.bf:-o.br),i),t.at(a+(l>0?o.br:-o.bf),r);let c=i.x-r.x,h=i.y-r.y,d=i.z-r.z,u=Math.hypot(c,d),p=l>0?-o.br:o.bf,f=p/(o.bf-o.br);o.group.position.set(r.x+c*f,r.y+h*f,r.z+d*f),o.group.rotation.set(0,-Math.atan2(d,c)+(l<0?Math.PI:0),Math.atan2(h,u)*l,"YZX"),o.update(n*l)}}inRow(){for(let t of this.units)t.group.position.set(-(t.off+t.span/2),0,0),t.group.rotation.set(0,t.flip?Math.PI:0,0)}roll(t){for(let e of this.units)e.update(e.flip?-t:t)}};var wr=class{constructor(t=260){this.n=t,this.i=0,this.p=Array.from({length:t},()=>({a:9,l:1,x:0,y:0,z:0,vx:0,vy:0,vz:0,s:0,c:1,o:0}));let e=this.g=new pe;this.pos=new we(new Float32Array(t*3),3),this.dat=new we(new Float32Array(t*3),3),e.setAttribute("position",this.pos),e.setAttribute("dat",this.dat),this.mesh=new Yr(e,new dn({transparent:!0,depthWrite:!1,uniforms:{h:{value:800}},vertexShader:"attribute vec3 dat; varying vec2 v; uniform float h; void main(){ v=dat.yz; vec4 q=modelViewMatrix*vec4(position,1.); gl_PointSize=min(420.,dat.x*h/-q.z); gl_Position=projectionMatrix*q; }",fragmentShader:`varying vec2 v; void main(){ vec2 p=gl_PointCoord-.5; float d=length(p)*2.; float a=smoothstep(1.,.1,d)*v.x; if(a<.01) discard; float l=v.y*(1.05-.35*(p.y+.5)); gl_FragColor=vec4(vec3(l),a);
#include <colorspace_fragment>
}`})),this.mesh.frustumCulled=!1}puff(t,e,n,i,r,o,a,l,c,h){let d=this.p[this.i=(this.i+1)%this.n];Object.assign(d,{a:0,l:h,x:t,y:e,z:n,vx:i,vy:r,vz:o,s:a,c:l,o:c})}tick(t,e){this.mesh.material.uniforms.h.value=e,this.p.forEach((n,i)=>{n.a+=t;let r=n.a/n.l;if(r>=1){this.dat.setXYZ(i,0,0,0);return}let o=Math.exp(-1.6*t);n.vx=n.vx*o+1.1*t,n.vz*=o,n.vy=n.vy*o+.8*t,n.x+=n.vx*t,n.y+=n.vy*t,n.z+=n.vz*t,this.pos.setXYZ(i,n.x,n.y,n.z),this.dat.setXYZ(i,n.s*(1+r*4.2),n.o*(1-r)*Math.min(1,n.a*9),n.c+(1-n.c)*r*.5)}),this.pos.needsUpdate=this.dat.needsUpdate=!0}};var wc=class{constructor(t){let e=this.scene=new gi;e.background=new kt("#1a2320"),e.fog=new ss("#1a2320",60,210),this.cam=new qe(38,1,.1,500),this.rig=new yr(this.cam),this.rig.min=7,this.rig.max=90,this.rig.pmin=.03,this.r=t;let n=new gi,i=(u,p,f,x,m,g,v)=>{let b=new ue(new un(u,p),new Ye({color:new kt(g).multiplyScalar(v),side:Ee}));b.position.set(f,x,m),b.lookAt(0,0,0),n.add(b)};n.background=new kt("#141a18");for(let u=-3;u<=3;u++)i(5,13,u*9,9,26,"#dfeeff",7),i(5,13,u*9,9,-26,"#ffe4b8",5);i(60,7,0,26,0,"#fff6e6",4),i(80,80,0,-12,0,"#4a463e",.5);let r=new Wi(t);e.environment=r.fromScene(n,.02).texture,e.environmentIntensity=.85,r.dispose();let o=this.sun=new ki("#fff1da",2.4);o.position.set(26,34,30),o.castShadow=!0,o.shadow.mapSize.set(2048,2048),Object.assign(o.shadow.camera,{left:-34,right:34,top:30,bottom:-30,near:5,far:120}),o.shadow.normalBias=.04,o.shadow.bias=-4e-4,e.add(o,o.target);let a=new ki("#9fc4ff",.8);a.position.set(-20,12,-30),e.add(a);let l=li(512,512,u=>{u.fillStyle="#5b5a55",u.fillRect(0,0,512,512);for(let p=0;p<5e3;p++)u.fillStyle=`rgba(${Math.random()>.5?"255,255,255":"0,0,0"},${Math.random()*.06})`,u.beginPath(),u.arc(Math.random()*512,Math.random()*512,Math.random()*7,0,7),u.fill();u.strokeStyle="#3c3b38",u.lineWidth=3,u.strokeRect(0,0,512,512)});l.wrapS=l.wrapT=Kn,l.repeat.set(46,6);let c=new ue(new un(560,72),new ye({map:l,roughness:.62,metalness:.05}));c.rotation.x=-Math.PI/2,c.position.set(-110,-.16,0),c.receiveShadow=!0,e.add(c);let h=new de;for(let u=-28;u<12;u++){let p=u*13;for(let f of[27,-27]){h.box("iron","#26332e",1,20,1,p,9.8,f),h.box("matte","#6b3f30",12,4.6,.6,p+6.5,2.1,f+Math.sign(f)*.4),h.box("glow",f>0?"#8fa6b5":"#a98d62",8.6,10.5,.1,p+6.5,10.6,f+Math.sign(f)*.3);for(let x=1;x<4;x++)h.box("iron","#1b2421",.16,10.5,.2,p+2.2+x*2.15,10.6,f);for(let x=0;x<4;x++)h.box("iron","#1b2421",8.6,.16,.2,p+6.5,6.6+x*2.7,f);h.box("matte","#6b3f30",12,4.4,.6,p+6.5,18,f+Math.sign(f)*.4)}h.box("iron","#26332e",.5,.9,54,p,19.6,0),h.bar("iron","#26332e",.18,[p,19.6,-26],[p,24,0]),h.bar("iron","#26332e",.18,[p,19.6,26],[p,24,0])}e.add(h.build());let d=[];for(let u=-330;u<=60;u+=6)d.push({x:u,y:0,z:0,th:0,k:0,g:0,w:3,gy:0});e.add(_c(d)),this.smoke=new wr(80),e.add(this.smoke.mesh),this.d=0,this.v=0}set(t,e,n){this.train&&this.scene.remove(this.train.group),this.train=new Sr(t,e),this.train.inRow(),this.train.roll(this.d),this.scene.add(this.train.group),this.steam=t==="steam",n?this.view(0,!0):this.rig.g.t.x=Math.max(this.rig.g.t.x,-this.train.len+6)}view(t,e){let n=this.train.len,i=[{t:new D(this.steam?-11:-13,1.7,0),yaw:-2.15,pitch:.16,dist:30},{t:new D(this.steam?-9:-12,1.5,0),yaw:-1.57,pitch:.05,dist:17},{t:new D(this.steam?-20.5:-34,2.4,0),yaw:-1.95,pitch:.3,dist:17},{t:new D(-n/2,1.5,0),yaw:-1.8,pitch:.2,dist:Math.min(90,n*.8)}][t];this.rig.go(i,e)}tick(t){this.v+=((this.rolling?5:0)-this.v)*Math.min(1,t*1.5),this.d+=this.v*t,this.v>.01&&this.train.roll(this.d);let e=this.rig.g;e.t.x=Math.min(2,Math.max(-this.train.len,e.t.x)),e.t.z=Math.min(8,Math.max(-8,e.t.z)),e.t.y=Math.min(6,Math.max(.5,e.t.y)),this.rig.tick(t);let n=this.cam.position;if(n.z=Math.min(25,Math.max(-25,n.z)),n.y=Math.min(18,Math.max(.4,n.y)),this.cam.lookAt(this.rig.t),this.sun.position.set(this.rig.t.x+26,34,30),this.sun.target.position.set(this.rig.t.x,0,0),this.steam&&this.train.loco){let i=this.train.units[0],r=this.train.loco.stack;this.acc=(this.acc||0)+t*(1.5+this.v*2),this.acc>1&&(this.acc=0,this.smoke.puff(i.group.position.x+r.x,r.y,0,0,2.6,0,.8,.8,.28,2.2))}this.smoke.tick(t,this.r.domElement.height/2/Math.tan(this.cam.fov*Math.PI/360))}};var Lt=(s,t=document)=>t.querySelector(s);function Cs(s){let t=document.createElement("template");return t.innerHTML=s.trim(),t.content.firstElementChild}var Dy='<path d="M12 2.2l2.900 6.300 6.900.8-5.100 4.700 1.400 6.800L12 17.400l-6.100 3.400 1.400-6.800L2.200 9.300l6.900-.8z"/>',Iu=(s,t="st")=>`<span class="${t}" role="img" aria-label="${s} of 3 stars">${[0,1,2].map(e=>`<svg viewBox="0 0 24 24" class="${e<s?"y":""}">${Dy}</svg>`).join("")}</span>`,Rs=s=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round">${s}</svg>`,Xn={undo:Rs('<path d="M9 14 4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/>'),home:Rs('<path d="M4 11 12 4l8 7v9H4z"/>'),eye:Rs('<path d="M3 20 9 4h6l6 16"/><path d="M12 7v2M12 12v2M12 17v3"/>'),hint:Rs('<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.500 10.900c.6.5 1 1.300 1 2.100h5c0-.8.4-1.600 1-2.100A6 6 0 0 0 12 3z"/>'),sound:Rs('<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M17 8.500a5 5 0 0 1 0 7"/>'),mute:Rs('<path d="M4 9v6h4l5 4V5L8 9z"/><path d="m17 9 5 6M22 9l-5 6"/>'),map:Rs('<path d="M12 3v18M3 12h18"/><path d="m9 6 3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3"/>')};function Vp(s){let e=[],n=s.len;if(s.kind==="straight"){let o={40:11,80:20,160:30}[s.len];for(let a=0;a<=14;a++)e.push([17,32-o*a/14,0])}else{let o={90:1.25,200:.85,450:.5}[s.R],a={90:22,200:27,450:30}[s.R];for(let l=0;l<=14;l++){let c=o*l/14;e.push([17+s.dir*a/o*(1-Math.cos(c))-s.dir*a*o*.22,32-a/o*Math.sin(c),c*s.dir])}}let i=o=>"M"+e.map(([a,l,c])=>`${(a+Math.cos(c)*o).toFixed(1)} ${(l+Math.sin(c)*o).toFixed(1)}`).join("L");return`<svg viewBox="0 0 34 34" fill="none"><path d="${e.filter((o,a)=>a%2===1).map(([o,a,l])=>`M${(o-Math.cos(l)*5).toFixed(1)} ${(a-Math.sin(l)*5).toFixed(1)}L${(o+Math.cos(l)*5).toFixed(1)} ${(a+Math.sin(l)*5).toFixed(1)}`).join("")}" stroke="#a9bfb2" stroke-width="1.500"/><path d="${i(-2.8)}${i(2.8)}" stroke="#f3ead6" stroke-width="1.700" stroke-linecap="round"/></svg>`}function Pu(s,t,{extra:e,at:n,joints:i,sel:r,weak:o,lock:a}={}){let l=s.getBoundingClientRect(),c=Math.min(2,devicePixelRatio||1),h=l.width,d=l.height;if(!h)return null;(s.width!==Math.round(h*c)||s.height!==Math.round(d*c))&&(s.width=Math.round(h*c),s.height=Math.round(d*c));let u=s.getContext("2d");u.setTransform(c,0,0,c,0,0),u.clearRect(0,0,h,d);let p=t.terrain,f=p.B,x=[],m=[],g=0,v=(N,X,U)=>{for(let W of X)N.push({d:U+W.s,y:W.y,gy:W.gy,w:W.w,x:W.x,z:W.z})};t.pieces.forEach((N,X)=>{v(x,N.samples,g),g+=N.len,N.joins||m.push({k:X,d:g,y:N.end.y})});let b=g,y=[];e&&(v(y,e.samples,g),g+=e.len);let w=e?e.end:t.head,M=t.done||e?.joins?0:Math.hypot(f.x-w.x,f.z-w.z),_=[];for(let N=0;N<=80&&M;N++){let X=N/80,U=w.x+(f.x-w.x)*X,W=w.z+(f.z-w.z)*X;_.push({d:g+M*X,gy:p.at(U,W),x:U,z:W})}let S=[...x,...y,..._],L=g+M||1,A=0,R=40;for(let N of S)R=Math.max(R,N.gy,N.y||0),A=Math.min(A,N.gy,N.y??0);R+=5,a&&(A=a.lo,R=a.hi);let C=i?9:6,I=N=>N/L*(h-2*C-4)+C,F=N=>d-13-(N-A)/(R-A)*(d-20);if(p.roof){u.fillStyle="#6d7f8a";for(let N of[...x,...y,..._]){let X=p.building(N.x,N.z);X&&X.kind!=="road"&&u.fillRect(I(N.d)-.8,F(X.top),1.8,Math.max(0,F(N.gy)-F(X.top)))}}let k=(N,X)=>{if(N.length){u.fillStyle=X,u.beginPath(),u.moveTo(I(N[0].d),d-13);for(let U of N)u.lineTo(I(U.d),F(Math.max(U.gy,te.WATER)));u.lineTo(I(N[N.length-1].d),d-13),u.fill(),u.fillStyle="#4aa3c7";for(let U of N)U.gy<.3&&u.fillRect(I(U.d)-1,F(0),2.5,d-13-F(0))}};k(x,"#4f6b4f"),k(y,"#6f8c62"),k(_,"#34493d");let V=(N,X)=>{for(let U=1;U<N.length;U++)u.strokeStyle=N[U].w===bi?"#8fd3ff":N[U].w===Be?"#e0a066":"#f3ead6",u.lineWidth=X,u.beginPath(),u.moveTo(I(N[U-1].d),F(N[U-1].y)),u.lineTo(I(N[U].d),F(N[U].y)),u.stroke()};if(V(x,2.4),V(y,4),M&&(u.strokeStyle="#ffd95e88",u.setLineDash([3,4]),u.lineWidth=1.2,u.beginPath(),u.moveTo(I(g),F(w.y)),u.lineTo(I(L),F(f.y)),u.stroke(),u.setLineDash([])),u.fillStyle="#ffd95e",u.beginPath(),u.arc(I(L),F(f.y),4,0,7),u.fill(),o!==void 0&&x.length){let N=x.reduce((W,j)=>Math.abs(j.d-o)<Math.abs(W.d-o)?j:W,x[0]),X=I(N.d),U=F(N.y)-9;u.fillStyle="#ffb52e",u.beginPath(),u.moveTo(X,U),u.lineTo(X-5,U-8),u.lineTo(X+5,U-8),u.fill()}if(i)for(let N of m){let X=N.k===r,U=I(N.d),W=F(N.y);X&&(u.strokeStyle="#ffffff55",u.lineWidth=1,u.beginPath(),u.moveTo(U,4),u.lineTo(U,d-13),u.stroke()),u.fillStyle=X?"#ffd95e":"#fff",u.strokeStyle="#0b241d",u.lineWidth=X?2.5:1.5,u.beginPath(),u.arc(U,W,X?7.5:Math.min(4.2,2.4+h/L*12),0,7),u.fill(),u.stroke()}if(n!==void 0){u.fillStyle="#fff",u.strokeStyle="#0b241d",u.lineWidth=2;let N=x.reduce((X,U)=>Math.abs(U.d-n)<Math.abs(X.d-n)?U:X,x[0]);u.beginPath(),u.arc(I(Math.min(L,Math.max(0,n))),F(N.y)-1,5.5,0,7),u.fill(),u.stroke()}if(u.fillStyle="#a9bfb2",u.font='500 11px "Barlow Condensed"',u.textAlign="left",u.fillText("0",5,d-2),u.textAlign="right",u.fillText(`${(L/100).toFixed(1)} km`,h-4,d-2),b&&M){u.textAlign="center";let N=I(b);N>30&&N<h-60&&u.fillText((b/100).toFixed(1),N,d-2)}return{lo:A,hi:R,unitsPerPx:(R-A)/(d-20),joints:m.map(N=>({k:N.k,x:I(N.d),y:F(N.y)}))}}var Ec=class{constructor(t){this.on=t}wake(){if(this.c){this.c.state==="suspended"&&this.c.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.c=new t;this.out=e.createGain(),this.out.gain.value=this.on?.5:0,this.out.connect(e.destination);let n=this.nb=e.createBuffer(1,e.sampleRate*2,e.sampleRate),i=n.getChannelData(0);for(let r=0;r<i.length;r++)i[r]=Math.random()*2-1}set(t){this.on=t,this.wake(),this.out&&(this.out.gain.value=t?.5:0)}env(t,e,n,i){let r=this.c.currentTime;t.gain.setValueAtTime(1e-4,r),t.gain.linearRampToValueAtTime(n,r+e),t.gain.exponentialRampToValueAtTime(1e-4,r+e+i)}noise(t,e,n,i,r,o="bandpass"){if(!this.c||!this.on)return;let a=this.c.createBufferSource(),l=this.c.createBiquadFilter(),c=this.c.createGain();a.buffer=this.nb,a.loop=!0,l.type=o,l.frequency.value=t,l.Q.value=e,a.connect(l).connect(c).connect(this.out),this.env(c,i,n,r),a.start(0,Math.random()),a.stop(this.c.currentTime+i+r+.05)}tone(t,e,n,i,r,o){if(!this.c||!this.on)return;let a=this.c.createOscillator(),l=this.c.createGain();a.type=e,a.frequency.value=t,o&&a.frequency.exponentialRampToValueAtTime(o,this.c.currentTime+i+r),a.connect(l).connect(this.out),this.env(l,i,n,r),a.start(),a.stop(this.c.currentTime+i+r+.05)}lay(){this.noise(900,2,.5,.002,.09),this.tone(180,"triangle",.5,.002,.14,90),setTimeout(()=>{this.tone(1450,"sine",.12,.001,.22),this.noise(2600,6,.22,.001,.05)},70)}lift(){this.noise(600,1.5,.3,.005,.12),this.tone(260,"triangle",.22,.004,.12,420)}tick(){this.tone(900,"sine",.05,.001,.04)}no(){this.tone(170,"square",.08,.004,.14,120)}join(){[392,494,587,784].forEach((t,e)=>setTimeout(()=>this.tone(t,"triangle",.22,.01,.5),e*95))}chuff(t){this.noise(260+160*t,.8,.25+.5*t,.008,.11+.06*t),this.noise(1500,.7,.05+.09*t,.004,.07)}whistle(){for(let[t,e]of[[466,.1],[554,.1],[698,.08],[932,.03]])this.tone(t,"triangle",e,.09,1.15,t*.985);this.noise(1900,1.2,.07,.08,1.1)}horn(){for(let t of[370,466,555])this.tone(t,"sawtooth",.05,.03,.8)}star(t){this.tone([523,659,784][t]||880,"triangle",.28,.01,.6),this.tone(([523,659,784][t]||880)*2,"sine",.1,.01,.8)}hum(t,e){if(!this.c)return;if(!this.h){let i=this.c.createBufferSource(),r=this.c.createBiquadFilter(),o=this.c.createGain();i.buffer=this.nb,i.loop=!0,r.type="bandpass",o.gain.value=0,i.connect(r).connect(o).connect(this.out),i.start(),this.h={b:r,g:o}}let n=this.c.currentTime;this.h.b.frequency.setTargetAtTime(e==="speed"?180+900*t:90+160*t,n,.15),this.h.g.gain.setTargetAtTime(e==="speed"?t*.45:t*.22,n,.15)}};var Do=s=>(s/100).toFixed(s<1e3?2:1),Ai=s=>`$${s>=100?Math.round(s):s.toFixed(1)}M`,Tc=()=>new Promise(s=>setTimeout(s,0)),No=new URLSearchParams(location.search).has("still"),Lu=class{constructor(){this.save=new rc,this.snd=new Ec(this.save.d.sound);let t=this.cv=Lt("#c"),e=this.r=new Kl({canvas:t,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:No});e.shadowMap.enabled=!0,e.shadowMap.type=fs,e.toneMapping=go,e.toneMappingExposure=.95,this.cam=new qe(42,1,1,9e3),this.rig=new yr(this.cam),this.ui=Lt("#ui"),this.mode="menu",this.env="valley",this.time=0,this.grade="fit",addEventListener("resize",()=>this.size()),this.size(),this.input();let n=0,i=r=>{requestAnimationFrame(i);let o=Math.min(.05,(r-n)/1e3);n=r,!document.hidden&&(this.frame(o),this.pace(o))};this.dpr=2,No||requestAnimationFrame(i),document.addEventListener("visibilitychange",()=>{document.hidden&&this.snd.hum(0)})}async start(){await Promise.all([600,700].map(t=>document.fonts.load(`${t} 40px "Barlow Condensed"`).catch(()=>0))),await this.menu()}size(){let t=innerWidth,e=innerHeight;this.r.setPixelRatio(Math.min(devicePixelRatio||1,this.dpr||2)),this.r.setSize(t,e,!1),this.cam.aspect=t/e,this.cam.fov=t<e?58:42,this.cam.updateProjectionMatrix(),this.shop&&(this.shop.cam.aspect=t/e,this.shop.cam.fov=t<e?56:38,this.shop.cam.updateProjectionMatrix()),this.track&&this.mode==="build"&&this.refresh()}pace(t){if(this.mode==="menu"||(this.pn=(this.pn||0)+1,this.ps=(this.ps||0)+t,this.pn<90))return;let e=this.ps/this.pn;this.pn=this.ps=0,e>.027&&this.dpr>1&&(this.dpr=Math.max(1,this.dpr-.35),this.r.setPixelRatio(Math.min(devicePixelRatio||1,this.dpr)),this.r.setSize(innerWidth,innerHeight,!1))}busy(t){let e=Lt("#busy");e.hidden=!t,t&&(e.textContent=t)}async menu(){this.stopRun(),this.mode="menu";let t=this.env,e=this.save.d.seeds[t]||Xe[t].seed;await this.load(t,e,"steam");let n=this.terrain;this.world.showFan([]),this.world.flag.visible=!1;let i=Xe[t];this.ui.replaceChildren(Cs(`<section id="menu"><div class="panel"><h1>TrainTracks</h1><p class="lead">Lay a line across the land, build the train, then find out if it makes it.</p>
      <div class="tabs">${Object.keys(Xe).map(o=>`<button class="btn ${o===t?"on":""}" data-env="${o}">${Xe[o].name}<small>${Xe[o].level}</small></button>`).join("")}</div>
      <p class="lead" style="max-width:none">${i.blurb} ${i.from} to ${i.to}.</p>
      <div class="jobs">${["freight","coach","speed"].map(o=>{let a=oc(t,o,e);return`<button class="job" data-type="${o}"><b>${a.title}</b><span>${this.brief({...a,...a.budget?null:this.save.d.budgets[a.id]})}</span>${Iu(this.save.d.stars[a.id]||0)}</button>`}).join("")}</div>
      <div class="row"><span class="num" style="color:var(--soft)">Map ${e}${e===Xe[t].seed?", the original":""}</span><span class="sp"></span>${e!==Xe[t].seed?'<button class="btn" id="orig">Original map</button>':""}<button class="btn" id="fresh">New random map</button></div>
      <div class="row"><button class="btn" id="toshop">Train workshop</button><button class="btn sq" id="snd" aria-label="Sound on or off">${this.save.d.sound?Xn.sound:Xn.mute}</button></div></div></section>`));let r=Lt("#menu");r.onclick=o=>{this.snd.wake();let a=o.target.closest("button");a&&(a.dataset.env?(this.env=a.dataset.env,this.menu()):a.dataset.type&&this.play(oc(t,a.dataset.type,e)))},Lt("#fresh").onclick=o=>{o.stopPropagation(),this.save.d.seeds[t]=vp(t,e),this.save.put(),this.menu()},Lt("#orig")&&(Lt("#orig").onclick=o=>{o.stopPropagation(),delete this.save.d.seeds[t],this.save.put(),this.menu()}),Lt("#toshop").onclick=o=>{o.stopPropagation(),this.openShop("freight",()=>this.menu())},this.soundBtn(),this.rig.floor=(o,a)=>this.terrain.at(o,a),this.rig.go({t:new D(n.W*(t==="city"?.72:.4),20,n.D/2),yaw:-1.2,pitch:innerWidth<innerHeight?.62:.5,dist:innerWidth<innerHeight?520:760},!0)}soundBtn(){let t=Lt("#snd");t&&(t.onclick=e=>{e.stopPropagation(),this.save.d.sound=!this.save.d.sound,this.save.put(),this.snd.set(this.save.d.sound),t.innerHTML=this.save.d.sound?Xn.sound:Xn.mute})}brief(t){return t.type==="freight"?`Haul ${t.goal.tons} t of freight. Keep the hills gentle.`:t.type==="coach"?`Carry ${t.goal.pax} passengers by steam in ${gn(t.goal.time)}.`:`End to end by high-speed train in ${gn(t.goal.time)}.`}async load(t,e,n){let i=`${t}${e}${n==="speed"}`;if(this.key===i){this.track=new bs(this.terrain,n),this.world.setTrack(this.track);return}this.busy("Raising the hills"),await Tc(),await Tc(),this.world&&this.world.dispose(),this.terrain=new ec(t,e),this.world=new vc(this.r,this.terrain,n),this.key=i,this.track=new bs(this.terrain,n),this.world.setTrack(this.track),this.busy()}async play(t){this.job=t,await this.load(t.env,t.seed,t.train),t.budget||await this.budget(t),this.track.restore(this.save.d.tracks[t.id]||[]),this.hist=[],this.jk=null,this.world.setTrack(this.track),this.grade="fit",this.soft=t.type==="freight"?ac(t)[0].maxUp-.1:t.type==="coach"?1.8:2.4,this.build(!0)}async budget(t){let e=this.save.d.budgets;if(!e[t.id]?.goal){this.busy("Surveying the route"),await Tc();let n=null;for(let i of ac(t))if(n=await this.think(sc(this.terrain,t.train,i)),n)break;e[t.id]=n?_p(t,this.terrain,n):{budget:300*Ge[t.train].costMul,goal:{...t.goal,...t.type==="freight"?{}:{time:1800}}},this.save.put(),this.busy()}Object.assign(t,e[t.id])}async think(t){let e,n=performance.now();do e=t.next(),performance.now()-n>30&&(await Tc(),n=performance.now());while(!e.done);return e.value}get consist(){return this.save.consist(this.job.type)}build(t){this.lock=null,this.stopRun(),this.mode="build";let e=this.job,n=Xe[e.env],i=r=>{let o=_s.find(a=>a.id===r);return`<button class="pc" data-p="${r}" aria-label="${o.name}${o.dir?o.dir<0?" left":" right":""}" title="${o.name}${o.R?`, radius ${o.R/100} km`:`, ${o.len/100} km`}">${Vp(o)}<span>${o.kind==="curve",o.name.split(" ")[0]}</span></button>`};this.ui.replaceChildren(Cs(`<section id="build"><div id="bar"><button class="btn sq" id="back" aria-label="Back to contracts">${Xn.home}</button><div id="who" class="plate"><b>${e.title}</b><span>${n.from} to ${n.to}</span></div>
      <div class="meter plate" id="mg"></div><div class="meter plate" id="mb"></div><div id="stats" class="plate num"></div></div>
      <div id="coach" hidden></div><div id="tag" class="plate" hidden></div>
      <div id="prof" class="plate"><canvas aria-label="Side view of the line"></canvas></div>
      <div id="side"><button class="btn sq" id="hint" aria-label="Ask the surveyor for a hint" title="Ask the surveyor">${Xn.hint}</button><button class="btn sq" id="over" aria-label="See the whole map" title="Whole map (O)">${Xn.map}</button><button class="btn sq" id="find" aria-label="Go to the end of the track" title="End of track (F)">${Xn.eye}</button></div>
      <div id="tray"><button class="btn sq plate" id="undo" style="height:auto" aria-label="Lift the last piece" title="Lift the last piece (Z)">${Xn.undo}</button>
        <div id="pcs" class="plate">${["tl","ml","bl"].map(i).join("")}<i class="gap"></i>${["s","m","l"].map(i).join("")}<i class="gap"></i>${["br","mr","tr"].map(i).join("")}</div>
        <div id="grade" class="plate"><button class="btn" data-g="-1" aria-label="Slope down more" title="Slope down (Down arrow)">\u25BC</button><div class="val num"></div><button class="btn" data-g="1" aria-label="Slope up more" title="Slope up (Up arrow)">\u25B2</button><button class="btn" data-g="fit" title="Follow the land (G)">Fit</button><button class="btn" data-g="level" title="Hold level: bridges dips, tunnels hills (B)">Level</button></div>
        <button class="btn go" id="lay">Lay</button></div>
      <div id="jt" hidden><div class="plate"><button class="btn" data-j="prev" aria-label="Previous joint">\u25C0</button><div class="val num" id="jn"></div><button class="btn" data-j="next" aria-label="Next joint">\u25B6</button></div>
        <div class="plate"><button class="btn" data-j="down" aria-label="Lower this joint">\u25BC</button><div class="val num" id="jh"></div><button class="btn" data-j="up" aria-label="Raise this joint">\u25B2</button><button class="btn" data-j="even" title="Same slope on both sides (E)">Even out</button></div>
        <div class="plate"><button class="btn sq" data-j="undo" aria-label="Undo">${Xn.undo}</button><button class="btn" data-j="lift" title="Lift all the track after this joint">Lift from here</button></div><button class="btn go" data-j="done">Done</button></div></section>`)),this.jk=null,this.bindJoints(),Lt("#back").onclick=()=>this.menu(),Lt("#undo").onclick=()=>this.undo(),Lt("#lay").onclick=()=>this.lay(),Lt("#find").onclick=()=>this.toHead(),Lt("#over").onclick=()=>this.overview(),Lt("#hint").onclick=()=>this.hint(),Lt("#pcs").onclick=r=>{let o=r.target.closest(".pc");if(o&&!o.disabled){let a=o.dataset.p;if(this.sel&&this.sel.id===a&&this.touch)return this.lay();this.pick(this.items.find(l=>l.id===a)),this.snd.wake()}},Lt("#grade").onclick=r=>{let o=r.target.closest("button")?.dataset.g;o&&this.setGrade(o)},this.rig.floor=(r,o)=>this.terrain.at(r,o),this.rig.min=40,this.rig.max=5e3,this.want="l",this.refresh(),this.toHead(t),this.teach()}bindJoints(){let t={prev:()=>this.stepJoint(-1),next:()=>this.stepJoint(1),up:()=>this.nudge(1),down:()=>this.nudge(-1),even:()=>this.evenOut(),undo:()=>this.undo(),lift:()=>this.liftFrom(),done:()=>this.selectJoint(null)},e=Lt("#jt"),n=0,i=()=>{clearTimeout(n),clearInterval(n),n=0};e.onclick=a=>{let l=a.target.closest("button")?.dataset.j;!l||(l==="up"||l==="down")&&a.detail||t[l]()},e.onpointerdown=a=>{let l=a.target.closest("button")?.dataset.j;l!=="up"&&l!=="down"||(t[l](),i(),n=setTimeout(()=>{n=setInterval(t[l],80)},380))},e.onpointerup=e.onpointerleave=e.onpointercancel=i;let r=Lt("#prof canvas"),o=null;r.onpointerdown=a=>{if(!this.pmap||!this.pmap.joints.length)return;let l=r.getBoundingClientRect(),c=a.clientX-l.left,h=a.clientY-l.top,d=null,u=34;for(let f of this.pmap.joints){let x=Math.abs(f.x-c)+Math.abs(f.y-h)*.15;x<u&&(u=x,d=f)}if(!d)return;let p=this.jk===null;this.selectJoint(d.k,!0),r.setPointerCapture(a.pointerId),o={y0:a.clientY,h0:this.track.pieces[d.k].end.y,map:null,live:!1,fresh:p}},r.onpointermove=a=>{if(!o)return;let l=o.y0-a.clientY;if(!(!o.live&&Math.abs(l)<5)){if(!o.live){o.live=!0,o.map={...this.pmap},this.lock=o.map,o.y0=a.clientY;return}if(this.dragTo=o.h0+Math.round((o.y0-a.clientY)*o.map.unitsPerPx*2)/2,!this.dragQ){this.dragQ=1;let c=()=>{this.dragQ=0,this.moveJoint(this.dragTo,!0)};No?c():requestAnimationFrame(c)}}},r.onpointerup=r.onpointercancel=()=>{o?.live&&(this.lock=null,this.settle(0)),o=null}}get lastJoint(){let t=this.track.pieces.length;return this.track.done?t-2:t-1}selectJoint(t,e){if(t!==null&&(t<0||t>this.lastJoint))return;let n=this.jk;if(this.jk=t,t===n)return;this.fresh=!0;let i=t!==null;if(Lt("#tray").hidden=i,Lt("#jt").hidden=!i,Lt("#prof").classList.toggle("big",i),Lt("#build").classList.toggle("editing",i),i){let r=this.track.pieces[t].end;this.save.d.seen.j=1,this.j0={y:r.y,cost:this.track.totals().cost,v:lc(this.job,this.track,this.consist).v},this.snd.tick(),e&&this.rig.go({t:new D(r.x,r.y,r.z),dist:Math.min(this.rig.g.dist,260)})}else this.settle(0);this.refresh(),this.teach()}stepJoint(t){this.jk!==null&&this.selectJoint(Math.max(0,Math.min(this.lastJoint,this.jk+t)),!0)}snap(){(this.hist||(this.hist=[])).push(this.track.pieces.slice()),this.hist.length>80&&this.hist.shift()}nudge(t){this.jk!==null&&this.moveJoint(this.track.pieces[this.jk].end.y+t*.5)}evenOut(){if(this.jk!==null){if(this.jk===this.track.pieces.length-1)return this.say("This is the end of the line, so there is only one slope here.",3500);this.moveJoint(this.track.evenHeight(this.jk))}}moveJoint(t,e){if(this.jk===null)return;let n=this.track,i=n.pieces.slice(),r=n.setJoint(this.jk,t);r.moved&&(this.fresh&&((this.hist||(this.hist=[])).push(i),this.fresh=!1),this.snd.tick()),r.why&&!e&&(this.snd.no(),this.say(r.why+".",3500)),r.moved&&(r.why||this.say(""),this.refresh(),e||this.settle(160))}settle(t){clearTimeout(this.settleT);let e=()=>{this.world.setTrack(this.track),this.keep(),this.jk!==null&&this.world.showJoint(this.track,this.jk)};t&&!No?this.settleT=setTimeout(()=>{this.mode==="build"&&e()},t):e()}liftFrom(){let t=this.jk;if(t===null||t>=this.track.pieces.length-1)return this.selectJoint(null);this.snap(),this.track.pieces=this.track.pieces.slice(0,t+1),this.snd.lift(),this.world.setTrack(this.track),this.keep(),this.jk=-1,this.selectJoint(null),this.toHead()}paintJoint(){let t=this.jk,e=this.track,n=e.pieces[t],i=e.pieces[t+1],r=n.end,o=this.j0,a=e.totals(),l=v=>`${v>.04?"+":""}${v.toFixed(1)}%`,c=(r.y-o.y)*Ze.V,h=(r.y-n.samples[n.samples.length-1].gy)*Ze.V;Lt("#jn").innerHTML=`<b>Joint ${t+1}</b><span>of ${this.lastJoint+1}</span>`,Lt("#jh").innerHTML=`<b>${Math.abs(c)<.5?"As laid":`${c>0?"+":"\u2212"}${Math.abs(c).toFixed(0)} m`}</b><span>${Math.abs(h)<3?"at ground level":`${Math.abs(h).toFixed(0)} m ${h>0?"above":"below"} ground`}</span>`;let d=a.cost-o.cost,u=this.job.type==="freight",p=this.now.v,f=p-o.v,x=u?f>0:f<0,m=Lt("#tag"),g=[];Math.abs(d)>.05&&g.push(`<em class="${d<0?"g":"w"}">${d<0?"Saves":"Costs"} ${Ai(Math.abs(d))}${d<0?"":" more"}</em>`),Math.abs(f)>(u?4:.9)&&isFinite(f)&&g.push(`<em class="${x?"g":"w"}">${u?`Safe load ${f>0?"up":"down"} ${Math.round(Math.abs(f))} t`:`${Math.round(Math.abs(f))} s ${f<0?"faster":"slower"}`}</em>`),m.innerHTML=`<b class="num">${l(n.G)} in${i?`, ${l(i.G)} out`:""}</b>${g.join("")}`,m.hidden=!1,this.placeTag()}toHead(t){let e=this.track.head,n=62,i=this.track.done;this.rig.go({t:new D(e.x+Math.cos(e.th)*n,e.y,e.z+Math.sin(e.th)*n),yaw:e.th,pitch:.72,dist:i?320:innerWidth<innerHeight?300:innerHeight<560?262:225},t)}overview(){let t=this.terrain,e=innerWidth/innerHeight;this.rig.go({t:new D(t.W/2,10,t.D/2+20),yaw:-Math.PI/2,pitch:1.05,dist:Math.max(1250,t.W*(e<1?1.25:1.28/Math.max(1.35,e)))})}setGrade(t){let e=pn.GRADE_STEP,n=this.track.train.maxGrade,i=this.sel?this.sel.p.G:0;if(t==="fit")this.grade="fit";else if(t==="level")this.grade=0;else{let r=+t,o=this.grade==="fit"?(r>0?Math.floor(i/e+1e-6)+1:Math.ceil(i/e-1e-6)-1)*e:this.grade+r*e;Math.abs(o)>n+1e-6&&this.snd.no(),this.grade=Math.max(-n,Math.min(n,o))}this.snd.tick(),this.refresh()}refresh(){let t=this.track,e=this.job;if(this.mode!=="build")return;if(this.now=lc(e,t,this.consist),this.jk!==null){this.items=[],this.sel=null,this.world.showJoint(t,this.jk),this.paint(),this.paintJoint();return}let n=this.items=[],i=t.totals().cost;if(!t.done){let o=t.connect();this.join=o,o&&!o.why&&n.push({id:"join",p:o});for(let a of t.fan(this.grade,this.soft))a.blocked||n.push({id:a.def.id,p:a});this.blocked=Object.fromEntries(t.fan(this.grade,this.soft).filter(a=>a.blocked).map(a=>[a.def.id,a.blocked]));for(let a of n){a.h=lc(e,t,this.consist,a.p);let l=this.now.v,c=a.h.v,h=a.h.up?c<l*.97:c>l*1.02,d=a.p.end,u=t.terrain.B,p=a.id==="join"?0:Math.hypot(u.x-d.x,u.z-d.z);a.over=i+a.p.cost+p*.042*t.train.costMul>e.budget&&a.p.cost>a.p.len*.06*t.train.costMul,a.level=a.id==="join"&&a.h.ok?"join":a.over||!a.h.ok&&(this.now.ok||h)||e.type==="speed"&&a.p.minR<300?"warn":"ok"}}let r=n.find(o=>o.id==="join");this.sel=(r&&this.want!=="x"?r:null)||n.find(o=>o.id===this.want)||n.find(o=>o.id==="m")||n[0]||null,this.world.showFan(n,this.sel),this.paint()}pick(t,e){!t||t===this.sel||(this.sel=t,this.want=t.id,this.world.showFan(this.items,t),e||this.snd.tick(),this.paint())}paint(){let t=this.track,e=this.job,n=t.totals(),i=this.sel,r=i?i.h:this.now,o=Lt("#mg"),a=Lt("#mb");if(!o)return;let l=t.done;if(e.type==="freight"){let p=Math.max(e.goal.tons*1.6,840);o.innerHTML=`<div class="t"><span>Heaviest safe load</span><span>goal ${e.goal.tons} t</span></div><div class="v num ${this.now.ok?"ok":"bad"}">${Math.floor(this.now.v/10)*10} t</div><div class="track"><i style="width:${Math.min(100,this.now.v/p*100)}%;${this.now.ok?"":"background:var(--warn)"}"></i><u style="left:${e.goal.tons/p*100}%"></u></div>`}else{let p=e.goal.time*1.5;o.innerHTML=`<div class="t"><span>${l?"Trip time":"Trip time at best"}</span><span>goal ${gn(e.goal.time)}</span></div><div class="v num ${this.now.ok?"ok":"bad"}">${gn(this.now.v)}</div><div class="track"><i style="width:${Math.min(100,this.now.v/p*100)}%;${this.now.ok?"":"background:var(--warn)"}"></i><u style="left:${e.goal.time/p*100}%"></u></div>`}a.innerHTML=`<div class="t"><span>Spent</span><span>budget ${Ai(e.budget)}</span></div><div class="v num ${n.cost<=e.budget?"":"bad"}">${Ai(n.cost)}</div><div class="track"><i style="width:${Math.min(100,n.cost/e.budget*100)}%;background:${n.cost<=e.budget?"var(--cream)":"var(--warn)"}"></i></div>`;let c=(p,f,x)=>`<div class="${x||""}"><span>${p}</span><b>${f}</b></div>`;Lt("#stats").innerHTML=c("Length",Do(n.len)+" km")+c("Total climb",Math.round(n.climb*Ze.V)+" m")+c("Steepest",n.steep.toFixed(1)+"%")+c("Tightest",isFinite(n.minR)?(n.minR/100).toFixed(1)+" km":"straight")+c("Bridges",Do(n.bridge)+" km","x")+c("Tunnels",Do(n.tunnel)+" km","x")+(this.terrain.zone?c("Cleared",n.razed,"x"):"");for(let p of document.querySelectorAll(".pc")){let f=this.items.find(x=>x.id===p.dataset.p);p.disabled=!f,p.classList.toggle("on",!!f&&f===i),p.classList.toggle("warn",!!f&&f.level==="warn")}let h=i?i.p.G:0,d=Lt("#grade .val");d.innerHTML=`<b>${h>.04?"+":""}${h.toFixed(1)}%</b><span>${this.grade==="fit"?"fits the land":Math.abs(h)<.04?"level":h>0?"climbing":"falling"}</span>`,Lt("[data-g=fit]").classList.toggle("on",this.grade==="fit"),Lt("[data-g=level]").classList.toggle("on",this.grade===0);let u=Lt("#lay");u.disabled=!i&&!l,u.textContent=l?"Run train":i?.id==="join"?"Join":"Lay",u.className=`btn ${l||i?.id==="join"?"gold":"go"}`,Lt("#undo").disabled=!t.pieces.length&&!this.hist?.length,Lt("#pcs").style.visibility=Lt("#grade").style.visibility=l?"hidden":"",Lt("#hint").hidden=l,this.pmap=Pu(Lt("#prof canvas"),t,{extra:i?.p,joints:!0,sel:this.jk,weak:e.type==="freight"&&this.now.ruling>.4?this.now.at-te.STUB:void 0,lock:this.lock}),this.jk===null&&this.tag()}tag(){let t=Lt("#tag"),e=this.sel;if(!e){t.hidden=!0;return}let n=e.p,i=[];n.bridge>6&&i.push(`${Do(n.bridge)} km bridge`),n.tunnel>6&&i.push(`${Do(n.tunnel)} km tunnel`),n.razed.length&&i.push(`clears ${n.razed.length} building${n.razed.length>1?"s":""}`);let r=n.joins?"Join the station":n.def.name,o=this.job,a=this.now,l=e.h,c="";if(o.type==="freight"){let h=Math.floor(l.v/10)*10,d=Math.floor(a.v/10)*10;c=h<d?`<em class="${l.ok?"s":"w"}">Safe load falls to ${h} t</em>`:""}else{let h=l.v-a.v;c=h>1?`<em class="${l.ok?"s":"w"}">Adds ${Math.round(h)} s</em>`:"",o.type==="speed"&&isFinite(n.minR)&&(c+=`<em class="${n.minR<300?"w":"s"}">${Math.min(320,Math.round(du(n.minR)/5)*5)} km/h limit</em>`)}t.innerHTML=`<b>${r}</b><em class="num">${n.G>.04?"+":""}${n.G.toFixed(1)}%  \xB7  ${Ai(n.cost)}</em>${e.over?'<em class="w">Likely to break the budget</em>':""}${i.length?`<em class="s">${i.join(", ")}</em>`:""}${c}`,t.hidden=!1,this.placeTag()}clear(){let t=Lt("#coach"),e=Lt("#bar");return(t&&!t.hidden?t.getBoundingClientRect().bottom:e?e.getBoundingClientRect().bottom:60)+8}placeTag(){let t=Lt("#tag"),e=this.jk!==null?this.track.pieces[this.jk]?.end:this.sel?.p.end;if(!t||!e||t.hidden)return;let n=new D(e.x,e.y,e.z).project(this.cam),i=innerWidth,r=innerHeight;if(n.z>1){t.style.opacity=0;return}t.style.opacity=1;let o=t.offsetWidth,a=t.offsetHeight,l=(n.x+1)/2*i+26,c=(1-n.y)/2*r-a-14;l+o>i-8&&(l-=o+52),t.style.transform=`translate(${Math.round(Math.max(6,l))}px,${Math.round(Math.max(this.clear(),Math.min(r-a-90,c)))}px)`}lay(){if(this.mode!=="build")return;if(this.track.done)return this.dispatch();let t=this.sel;if(!t)return;this.snd.wake(),this.snap(),this.track.add(t.p),this.world.setTrack(this.track),this.keep(),t.p.joins?(this.snd.join(),this.want="l"):(this.snd.lay(),navigator.vibrate?.(12)),this.want=t.id==="join"?"l":t.id,this.refresh();let e=this.track.head,n=this.rig.g;this.rig.go({t:new D(e.x+Math.cos(e.th)*62,e.y,e.z+Math.sin(e.th)*62),yaw:n.yaw+Math.atan2(Math.sin(e.th-n.yaw),Math.cos(e.th-n.yaw))*(n.pitch<1?.6:0)}),this.teach(),this.track.done&&this.say("The line is joined up. Run the train when you are ready.")}undo(){if(this.mode!=="build"||!this.track.pieces.length&&!this.hist?.length)return;let t=this.hist?.pop(),e=this.jk!==null;if(t?this.track.pieces=t:this.track.undo(),e&&(this.fresh=!0,this.jk>this.lastJoint&&(this.jk=-1,this.selectJoint(null))),this.snd.lift(),this.world.setTrack(this.track),this.keep(),this.refresh(),e)return;let n=this.track.head;this.rig.go({t:new D(n.x+Math.cos(n.th)*62,n.y,n.z+Math.sin(n.th)*62)}),this.teach()}keep(){this.save.d.tracks[this.job.id]=this.track.serialize(),this.save.put()}async hint(){if(this.thinking||this.track.done)return;this.thinking=!0,this.say("The surveyor is looking for a route",9e4);let t=this.track.pieces.length,e=null;for(let i of[...ac(this.job),this.job.type==="speed"?{}:{maxUp:4}])if(e=await this.think(sc(this.terrain,this.job.train,{...i,from:this.track.head,budgetNodes:2500})),e)break;if(this.thinking=!1,this.mode!=="build"||t!==this.track.pieces.length)return this.say("");if(!e)return this.say("No good route from here. Lift a few pieces and try another way.",5e3);let n=e.pieces[0];n.joins?(this.want="join",this.refresh(),this.pick(this.items.find(i=>i.id==="join"))):(this.grade=n.G,this.want=n.def.id,this.refresh(),this.pick(this.items.find(i=>i.id===n.def.id))),this.say(`Try this one. ${e.pieces.length} pieces would finish it for about ${Ai(e.cost)}.`,6e3)}say(t,e=5e3){let n=Lt("#coach");n&&(clearTimeout(this.sayT),n.hidden=!t,n.textContent=t||"",t&&(this.sayT=setTimeout(()=>{n.hidden=!0,this.teach()},e)))}teach(){let t=this.save.d.seen,e=this.track.pieces.length,n=this.job.type;if(this.track.done)return;let i=matchMedia("(pointer:coarse)").matches,r=(a,l)=>{if(t[a])return!1;this.lesson!==a&&(this.lesson=a);let c=Lt("#coach");return clearTimeout(this.sayT),c.hidden=!1,c.textContent=l,!0};if(e>=1&&(t.a=1),e>=3&&(t.b=1),e>=6&&(t[n]=1),this.save.put(),this.jk!==null){Lt("#coach").hidden=!0;return}if(e===0&&r("a",i?"Tap a glowing end to try a piece. Tap it again to lay it.":"Point at a glowing end to try a piece. Click to lay it.")||e<3&&r("b",this.terrain.zone?"Climb over rooftops or tunnel under them. Clearing buildings costs extra, and towers cannot be moved.":"The track slopes to fit the land. Press Level to bridge a dip or tunnel through a hill.")||e<6&&r(n,n==="freight"?"Every climb cuts what the engine can pull. Amber pieces put the goal or the budget at risk.":n==="speed"?"Broad curves keep the speed up. Medium curves force the train to slow down.":"Steep climbs slow the train and tight curves limit its speed.")||e>=6&&r("j","Tap a white joint, on the line or in the side view, to change its height."))return;let o=Lt("#coach");o&&!this.thinking&&(o.hidden=!0)}dispatch(){let t=this.job,e=this.consist,n=new mn(this.track);if(this.ui.querySelector(".veil")?.remove(),t.type==="coach"){let a=Math.ceil(t.goal.pax/60),l=()=>Ss(this.track,Si("steam",e)).time>t.goal.time;for(;e.cars.length<a;)e.cars.push("coach");for(;e.cars.length>a&&l();)e.cars.pop()}if(t.train==="steam")for(;e.cars.length>1&&Ss(this.track,Si("steam",e)).state!=="arrived";)e.cars.pop();let i=Cs('<div class="veil"><div class="card" role="dialog" aria-label="Send the train"></div></div>'),r=i.firstChild;this.ui.append(i);let o=()=>{let a=Si(t.train,e),l=Ss(this.track,a),c=t.type==="freight",h=t.train==="steam"?Io(n,e.engine):null,d=["","This train can restart anywhere on the line."];l.state!=="arrived"?d=["bad",`Too heavy. It will stall on the ${h?h.ruling.toFixed(1)+"% ":""}climb.`]:h&&a.mass-wn[e.engine].mass>h.tons*80/60*1.01&&(d=["warn","Heavier than the safe load. It needs a run at the hill to get over."]);let u=l.state!=="arrived"?!1:c?a.load>=t.goal.tons:t.type==="coach"?a.pax>=t.goal.pax&&l.time<=t.goal.time:l.time<=t.goal.time,p=this.track.totals().cost;r.innerHTML=`<h2>${c?"How much will you haul?":t.type==="coach"?"How many coaches?":"Ready to depart"}</h2><div class="step"><button class="btn sq" id="less" aria-label="One fewer">\u2212</button><output class="num">${c?a.load+" t":a.pax}</output><button class="btn sq" id="more" aria-label="One more">+</button><span style="color:var(--soft)">${t.train==="steam"?`${e.cars.length} ${c?"cars":"coaches"} behind the ${wn[e.engine].name}`:`seats in ${e.mids+2} cars`}</span></div>
        <div class="risk ${d[0]}">${d[1]}</div><dl class="facts num"><dt>${c?`Goal: haul ${t.goal.tons} t`:t.type==="coach"?`Goal: ${t.goal.pax} passengers in ${gn(t.goal.time)}`:`Goal: arrive in ${gn(t.goal.time)}`}</dt><dd class="${u?"ok":"bad"}">${u?"On target":"Not yet"}</dd><dt>Expected trip</dt><dd>${gn(l.time)}</dd><dt>Line cost, budget ${Ai(t.budget)}</dt><dd class="${p<=t.budget?"ok":"bad"}">${Ai(p)}</dd></dl>
        <div class="row"><button class="btn" id="fix">Back to track</button><button class="btn" id="ws">Workshop</button><span class="sp"></span><button class="btn gold" id="send">Depart</button></div>`;let f=x=>{t.train==="speed"?e.mids=Math.max(1,Math.min(Ge.speed.maxCars,e.mids+x)):x>0&&e.cars.length<Ge.steam.maxCars?e.cars.push(c?lu[e.cars.length%4]:"coach"):x<0&&e.cars.length>1&&e.cars.pop(),this.save.put(),this.snd.tick(),o()};Lt("#less",r).onclick=()=>f(-1),Lt("#more",r).onclick=()=>f(1),Lt("#fix",r).onclick=()=>i.remove(),Lt("#ws",r).onclick=()=>this.openShop(t.type,()=>{this.build(),this.dispatch()}),Lt("#send",r).onclick=()=>this.depart()};o()}depart(){this.mode="run",this.world.showFan([]);let t=this.job,e=new mn(this.track),n=Si(t.train,this.consist);this.run=new Co(e,n),this.run.path=new mn(this.track),this.vis=e,this.model=new Sr(t.train,this.consist),this.world.scene.add(this.model.group),this.smoke||(this.smoke=new wr),this.world.scene.add(this.smoke.mesh),this.speedX=1,this.view=0,this.inTun=!1,this.back=null,this.puff=0,this.endT=0,this.shown=!1,this.snd.wake(),t.train==="steam"?this.snd.whistle():this.snd.horn(),this.ui.replaceChildren(Cs(`<section id="run"><div id="rprof" class="plate"><canvas></canvas></div><div id="dial" class="plate num"></div><div id="runbtn"><button class="btn" id="cam">Camera: chase</button><button class="btn" id="toot">${t.train==="steam"?"Whistle":"Horn"}</button><button class="btn" id="fast">Speed 1x</button><button class="btn" id="quit">Back to track</button></div></section>`)),Lt("#cam").onclick=()=>this.nextCam(),Lt("#toot").onclick=()=>{this.snd.wake(),t.train==="steam"?this.snd.whistle():this.snd.horn(),this.toot=.9},Lt("#fast").onclick=()=>{this.speedX=this.speedX===4?1:this.speedX*2,Lt("#fast").textContent=`Speed ${this.speedX}x`},Lt("#quit").onclick=()=>this.build(),this.rig.floor=(i,r)=>this.terrain.at(i,r),this.rig.min=12,this.rig.go({yaw:this.terrain.A.th+.75,pitch:.3,dist:58}),this.place(0),this.rig.go({},!0)}setView(t,e){this.view=t,Lt("#cam").textContent=`Camera: ${["chase","trackside","cab","sky"][t]}${e?" (tunnel)":""}`,this.side=null;let n=this.model?this.headTh:0;t===0&&this.rig.go({yaw:n+.75,pitch:.3,dist:58}),t===3&&this.rig.go({yaw:n,pitch:.8,dist:330})}nextCam(){if(this.back){let t=this.back;this.back=null,this.restore(t);return}this.setView((this.view+1)%4)}restore(t){this.setView(t.view),(t.view===0||t.view===3)&&this.rig.go({yaw:this.headTh+t.yaw,pitch:t.pitch,dist:t.dist}),this.place(0),this.rig.go({},!0)}hidden(t){if(t.view===1||t.view===2)return!1;let e=this.vis.at(this.run.s-4,{}),n=e.th+t.yaw,i=Math.cos(t.pitch)*t.dist,r=e.x-Math.cos(n)*i,o=e.z-Math.sin(n)*i,a=Math.max(e.y+2.5+Math.sin(t.pitch)*t.dist,this.terrain.at(r,o)+3);for(let l=1;l<16;l++){let c=l/16;if(this.terrain.at(e.x+(r-e.x)*c,e.z+(o-e.z)*c)>e.y+3+(a-e.y-3)*c)return!0}return!1}tunnelCam(){let t=this.to||(this.to={}),e=a=>this.vis.at(Math.max(0,Math.min(this.vis.len,a)),t).w===Be,n=this.run,i=n.s-(this.job.train==="steam"?13:7);if(!this.inTun&&e(n.s+2)){if(this.inTun=!0,this.view!==2){let a=this.rig.g;this.back={view:this.view,yaw:a.yaw-this.headTh,pitch:a.pitch,dist:a.dist},this.setView(2,!0)}}else this.inTun&&!e(n.s+2)&&!e(i)&&!e(n.s-4)&&(this.inTun=!1,this.outAt=n.s);if(!this.inTun&&this.back){let a=n.s-this.outAt>75;if(a||n.state!=="run"||!this.hidden(this.back)){let l=this.back;this.back=null,a&&(l.pitch=Math.max(l.pitch,.8)),this.restore(l)}}let r=0;if(this.view===2&&e(i))for(;r<90&&e(i+r);)r+=5;let o=Math.max(0,Math.min(1,(r-14)/60));this.dim=(this.dim||0)+(o-(this.dim||0))*.2,this.dim<.004&&(this.dim=0),this.world.dim(this.dim)}stopRun(){this.model&&(this.world.scene.remove(this.model.group,this.smoke.mesh),this.model=null,this.run=null,this.cam.near=1,this.cam.updateProjectionMatrix()),this.snd.hum(0),this.inTun=!1,this.back=null,this.dim&&(this.dim=0,this.world.dim(0))}place(t){let e=this.run,n=this.model,i=this.po||(this.po={});n.onPath(this.vis,e.s,e.s);let r=Math.min(n.len,60);this.vis.at(e.s-(this.view===3?n.len/2:r*.42),i);let o=this.headTh??i.th;if(this.headTh=i.th,this.view===0&&(this.rig.g.yaw+=i.th-o),this.rig.g.t.set(i.x,i.y+2.5,i.z),this.view===1){if(!this.side||Math.hypot(this.side.x-i.x,this.side.z-i.z)>110){let l=this.vis.at(Math.min(this.vis.len,e.s+70),{}),c=this.sideN=-(this.sideN||1),h=l.x-Math.sin(l.th)*17*c,d=l.z+Math.cos(l.th)*17*c;this.side=new D(h,Math.max(this.terrain.at(h,d),0,l.y-12)+4.5,d)}this.cam.position.copy(this.side),this.cam.lookAt(i.x,i.y+2.5,i.z)}else if(this.view===2){let l=n.loco.eye.clone(),c=n.units[0].group;c.updateMatrixWorld(),l.applyMatrix4(c.matrixWorld);let h=new D(1,-.045,0).transformDirection(c.matrixWorld);this.cam.position.copy(l),this.cam.lookAt(l.add(h))}else this.rig.tick(t||.016,9);let a=this.view===2?.15:1;this.cam.near!==a&&(this.cam.near=a,this.cam.updateProjectionMatrix())}tickRun(t){let e=this.run,n=this.job,i=n.train==="steam",r=Ge[n.train],o=t*r.timeScale*this.speedX;for(;o>0&&e.state==="run";){let d=Math.min(.25,o);e.step(d),o-=d}this.tunnelCam(),this.place(t);let a=e.v*3.6,l=Lt("#dial");if(i){let d=this.model.units[0].group,u=this.model.loco.stack.clone().applyMatrix4(d.matrixWorld),p=new D(1,0,0).transformDirection(d.matrixWorld),f=e.v*r.timeScale/10,x=this.vis.at(e.s-5,{}).w===Be,m=e.state==="run"?e.effort:.1;if(this.puff+=t*(e.state==="run"?2+Math.min(11,a/6):1.2),this.puff>1){if(this.puff=0,!x&&(this.smoke.puff(u.x,u.y,u.z,p.x*f*.35,4+5*m,p.z*f*.35,1.5+1.1*m,.93-.55*m*m,.3+.4*m,1.7+m*1.3),a<14&&e.state==="run")){let g=this.model.loco.cylinders;for(let v of[1,-1]){let b=new D(g[0],g[1]-.3,g[2]*v).applyMatrix4(d.matrixWorld);this.smoke.puff(b.x,b.y,b.z,-p.z*7*v,.4,p.x*7*v,.8,.97,.5,.9)}}e.state==="run"&&this.snd.chuff(.25+.75*m)}if(this.toot>0){this.toot-=t;let g=this.model.loco.whistle.clone().applyMatrix4(d.matrixWorld);this.smoke.puff(g.x,g.y,g.z,p.x*f*.5,8,p.z*f*.5,.7,1,.6,.7)}}this.smoke.tick(t,this.r.domElement.height/2/Math.tan(this.cam.fov*Math.PI/360)),this.snd.hum(e.state==="run"?Math.min(1,a/(i?90:300)):0,n.train);let c=e.grade||0,h=e.state==="stalled"?"Stalled":e.state==="arrived"?"Arrived":c>.3?`Climbing ${c.toFixed(1)}%${e.effort>.97&&i&&e.a<.02?", working hard":""}`:c<-.3?`Falling ${(-c).toFixed(1)}%`:e.a<-.1?"Braking":"Level track";l.innerHTML=`<div class="big">${Math.round(a)} <small>km/h</small></div><p>${h}</p><p>${gn(e.t)} elapsed</p>`,this.pt=(this.pt||0)+t,(this.pt>.1||No)&&(this.pt=0,Pu(Lt("#rprof canvas"),this.track,{at:e.s-this.vis.from})),e.state!=="run"&&(this.endT+=t,this.endT>1.6&&!this.shown&&(this.shown=!0,this.result()))}result(){let t=this.job,e=this.run,n=yp(t,this.track,e),i=this.track.totals(),r=Cs('<div class="veil"><div class="card" role="dialog" aria-label="Result"></div></div>'),o=r.firstChild,a=this.save.d.stars[t.id]||0;if(n.arrived){n.stars>a&&(this.save.d.stars[t.id]=n.stars,this.save.put());for(let c=0;c<n.stars;c++)setTimeout(()=>this.snd.star(c),200+c*260);let l=c=>c?"ok":"bad";o.innerHTML=`${Iu(n.stars,"stars")}<h2>${n.stars===3?`Welcome to ${Xe[t.env].to}`:`Arrived at ${Xe[t.env].to}`}</h2><dl class="facts num"><dt>Reached the station</dt><dd class="ok">Yes</dd><dt>${t.type==="freight"?`Hauled ${t.goal.tons} t or more`:t.type==="coach"?`${t.goal.pax} passengers in ${gn(t.goal.time)}`:`Arrived in ${gn(t.goal.time)}`}</dt><dd class="${l(n.goal)}">${t.type==="freight"?e.spec.load+" t":t.type==="coach"?`${e.spec.pax} in ${gn(e.t)}`:gn(e.t)}</dd><dt>Built for ${Ai(t.budget)} or less</dt><dd class="${l(n.budget)}">${Ai(i.cost)}</dd><dt>Trip time</dt><dd>${gn(e.t)}</dd><dt>Top speed</dt><dd>${Math.round(e.top)} km/h</dd></dl><div class="row"><button class="btn" id="fix">Improve the line</button><button class="btn" id="again">Run again</button><span class="sp"></span><button class="btn go" id="next">Contracts</button></div>`}else{this.snd.no();let l=Math.max(0,(e.s-this.vis.from)/100).toFixed(1);o.innerHTML=`<h2>Stalled at km ${l}</h2><p>The engine ran out of pull on the ${e.stallGrade.toFixed(1)}% climb with ${t.type==="freight"?e.spec.load+" t":e.spec.pax+" passengers"} behind it. Drop some cars, or lift the track there and ease the slope.</p><div class="row"><button class="btn" id="fix">Change the track</button><span class="sp"></span><button class="btn go" id="again">Change the load</button></div>`}this.ui.append(r),Lt("#fix",o).onclick=()=>this.build(),Lt("#again",o).onclick=()=>{this.build(),this.dispatch()},Lt("#next",o)&&(Lt("#next",o).onclick=()=>this.menu())}openShop(t,e){this.stopRun(),this.mode="shop",this.shop||(this.shop=new wc(this.r),this.size());let n=t,i=0,r=this.shop;r.rolling=!1;let o=Cs('<section id="shop"><header><h2>Train workshop</h2><div class="opt" id="kinds"></div><button class="btn go" id="ok">Done</button></header><div id="sp" class="plate"></div></section>');this.ui.replaceChildren(o);let a=l=>{let c=this.save.consist(n),h=n!=="speed";r.set(h?"steam":"speed",c,l);let d=h?Mc:Cu,u=Si(h?"steam":"speed",c);Lt("#kinds").innerHTML=[["freight","Freight"],["coach","Passenger"],["speed","High speed"]].map(([x,m])=>`<button class="btn ${x===n?"on":""}" data-k="${x}">${m}</button>`).join("");let p=h?[1,2,3].map(x=>{let m=wn[c.engine],g=Math.max(0,m.TE/(9.81*(.004+x/100))-m.mass);return`<dt>On a ${x}% climb</dt><dd>${n==="freight"?Math.min(Ge.steam.maxCars,Math.floor(g/80))+" cars":Math.min(Ge.steam.maxCars,Math.floor(g/42.8))+" coaches"}</dd>`}).join(""):`<dt>Top speed</dt><dd>${Ge.speed.vmax} km/h</dd><dt>Seats</dt><dd>${u.pax}</dd><dt>Weight</dt><dd>${u.mass} t</dd>`;Lt("#sp").innerHTML=`${h?`<div><h3>Engine</h3><div class="opt">${Object.entries(wn).map(([x,m])=>`<button class="btn ${c.engine===x?"on":""}" data-e="${x}">${m.name}<small>${m.tag}</small></button>`).join("")}</div></div>`:`<div><h3>Middle cars</h3><div class="step"><button class="btn sq" data-m="-1" aria-label="One fewer">\u2212</button><output>${c.mids}</output><button class="btn sq" data-m="1" aria-label="One more">+</button></div></div>`}<div><h3>Paint</h3><div class="opt">${Object.entries(d).map(([x,m])=>`<button class="sw ${c.livery===x?"on":""}" data-l="${x}" aria-label="${m.name}" title="${m.name}" style="background:linear-gradient(135deg, ${m.body||m.base} 55%, ${m.trim||m.band} 56%)"></button>`).join("")}</div></div>
        <div class="wide" style="min-width:0">${h?`<h3>${n==="freight"?"Add a car":"Add a coach"}. Tap one in the train to take it off.</h3><div class="opt">${(n==="freight"?lu:["coach"]).map(x=>`<button class="btn" data-a="${x}" ${c.cars.length>=Ge.steam.maxCars?"disabled":""}>+ ${Xi[x].name}</button>`).join("")}</div><div class="consist">${c.cars.map((x,m)=>`<button data-x="${m}" aria-label="Take off car ${m+1}, ${Xi[x].name}">${m+1}. ${Xi[x].short}</button>`).join("")}</div>`:""}</div>
        <div><h3>${h?"What it can pull":"This train"}</h3><dl class="pull num">${p}</dl><div class="opt" style="margin-top:8px"><button class="btn" id="roll">${r.rolling?"Stop wheels":"Run wheels"}</button><button class="btn" id="vw">Next view</button></div></div>`;let f=Lt(".consist");f&&(f.scrollLeft=9999)};o.onclick=l=>{let c=l.target.closest("button");if(!c)return;this.snd.wake();let h=this.save.consist(n),d=c.dataset,u=!1;if(c.id==="ok")return this.save.put(),r.rolling=!1,e();if(c.id==="vw")return i=(i+1)%4,r.view(i);if(c.id==="roll"){r.rolling=!r.rolling,c.textContent=r.rolling?"Stop wheels":"Run wheels";return}d.k&&(n=d.k,u=!0),d.e&&(h.engine=d.e),d.l&&(h.livery=d.l),d.m&&(h.mids=Math.max(1,Math.min(Ge.speed.maxCars,h.mids+ +d.m))),d.a&&h.cars.push(d.a),d.x&&h.cars.length>1&&h.cars.splice(+d.x,1),this.snd.lay(),this.save.put(),a(u)},a(!0)}input(){let t=this.cv,e=new Map,n=0,i=null,r=0,o=()=>this.mode==="shop"?this.shop.rig:this.rig;t.addEventListener("pointerdown",l=>{this.snd.wake(),t.setPointerCapture(l.pointerId),e.set(l.pointerId,[l.clientX,l.clientY]),n=0,r=l.button,this.touch=l.pointerType==="touch",i=null}),t.addEventListener("pointermove",l=>{let c=e.get(l.pointerId);if(!c){this.mode==="build"&&l.pointerType==="mouse"&&this.hover(l.clientX,l.clientY,80);return}let h=l.clientX-c[0],d=l.clientY-c[1];c[0]=l.clientX,c[1]=l.clientY,n+=Math.abs(h)+Math.abs(d);let u=o();if(e.size>=2){let[p,f]=[...e.values()],x=Math.hypot(p[0]-f[0],p[1]-f[1]),m=Math.atan2(f[1]-p[1],f[0]-p[0]),g=(p[1]+f[1])/2;if(i){u.zoom(i.d/x);let v=m-i.g;v>3&&(v-=6.283),v<-3&&(v+=6.283),u.g.yaw-=v,u.spin(0,(g-i.my)*.8)}i={d:x,g:m,my:g},n=99;return}n<7||(this.mode==="build"&&r===0?u.pan(h,d,innerHeight):this.mode==="shop"&&r===2?u.g.t.x+=h*.05:u.spin(h,d))});let a=l=>{let c=e.delete(l.pointerId);if(i=null,!(!c||e.size||l.type==="pointercancel")&&n<7&&this.mode==="build"&&r===0){let h=this.jointAt(l.clientX,l.clientY,this.touch?30:17);if(h!==null)return this.selectJoint(h);if(this.jk!==null)return;let d=this.hover(l.clientX,l.clientY,this.touch?62:90,!0);d&&(!this.touch||d.same)&&this.lay()}};t.addEventListener("pointerup",a),t.addEventListener("pointercancel",a),t.addEventListener("contextmenu",l=>l.preventDefault()),t.addEventListener("wheel",l=>{l.preventDefault(),o().zoom(Math.exp(l.deltaY*.001))},{passive:!1}),addEventListener("keydown",l=>{if(this.mode==="run"){l.key==="c"&&this.nextCam(),l.key===" "&&(l.preventDefault(),Lt("#toot")?.click());return}if(this.mode!=="build"||Lt(".veil"))return;let c=l.key;if(this.jk!==null){let f={ArrowUp:()=>this.nudge(1),ArrowDown:()=>this.nudge(-1),ArrowLeft:()=>this.stepJoint(-1),ArrowRight:()=>this.stepJoint(1),e:()=>this.evenOut(),z:()=>this.undo(),Escape:()=>this.selectJoint(null),Enter:()=>this.selectJoint(null)}[c];f&&!(c==="Enter"&&document.activeElement?.tagName==="BUTTON")&&(l.preventDefault(),f());return}if(c==="j")return l.preventDefault(),this.selectJoint(this.lastJoint>=0?this.lastJoint:null,!0);let h=["tl","ml","bl","s","m","l","br","mr","tr"],d=h.filter(f=>this.items.some(x=>x.id===f)),u=d.indexOf(this.sel?.id),p=document.activeElement?.tagName==="BUTTON";if(c==="ArrowLeft"||c==="a")this.pick(this.items.find(f=>f.id===d[Math.max(0,u-1)]));else if(c==="ArrowRight"||c==="d")this.pick(this.items.find(f=>f.id===d[Math.min(d.length-1,u+1)]));else if(c==="ArrowUp")this.setGrade("1");else if(c==="ArrowDown")this.setGrade("-1");else if(c==="g")this.setGrade("fit");else if(c==="b")this.setGrade("level");else if((c===" "||c==="Enter")&&!p)this.lay();else if(c==="z"||c==="Backspace")this.undo();else if(c==="o")this.overview();else if(c==="f")this.toHead();else return;l.preventDefault()}),document.addEventListener("mousedown",l=>{l.target.closest?.("#build button")&&l.preventDefault()})}jointAt(t,e,n){let i=new D,r=l=>(i.set(l.x,l.y,l.z).project(this.cam),i.z>1?1e9:Math.hypot((i.x+1)/2*innerWidth-t,(1-i.y)/2*innerHeight-e)),o=null,a=n;for(let l=0;l<=this.lastJoint;l++){let c=r(this.track.pieces[l].end);c<a&&(a=c,o=l)}if(o!==null&&this.jk===null){for(let l of this.items)if(r(l.p.end)<a+4)return null}return o}hover(t,e,n,i){if(!this.items?.length)return null;let r=new D,o=innerWidth,a=innerHeight,l=null,c=n,h=u=>(r.set(u.x,u.y,u.z).project(this.cam),r.z>1?1e9:Math.hypot((r.x+1)/2*o-t,(1-r.y)/2*a-e));for(let u of this.items){let p=u.p.samples,f=h(p[p.length-1])-(u.id==="join"?10:0);for(let x=p.length>>1;x<p.length-1;x+=4)f=Math.min(f,h(p[x])+22);f<c&&(c=f,l=u)}if(!l)return null;let d=l===this.sel;return this.pick(l,!i),{same:d}}frame(t){if(this.mode==="shop"){this.shop.tick(t),this.r.render(this.shop.scene,this.shop.cam);return}if(!this.world)return;if(this.time+=t,this.mode==="run")this.tickRun(t);else{let o=this.rig.g;if(this.mode==="menu"&&(o.yaw+=t*.02),o.t.x=Math.min(this.terrain.W,Math.max(0,o.t.x)),o.t.z=Math.min(this.terrain.D,Math.max(0,o.t.z)),this.mode==="build"){let a=Math.max(0,this.terrain.at(o.t.x,o.t.z));o.t.y+=(Math.max(a,Math.min(this.track.head.y,a+40))-o.t.y)*Math.min(1,t*3)}this.rig.tick(t)}let e=this.world.ground.u.uContour,n=this.mode==="build"?1:0;e.value+=(n-e.value)*Math.min(1,t*5);let i=this.mode==="run"?this.rig.g.t:this.rig.t,r=this.mode==="run"?this.view===3?this.rig.dist:95:this.rig.dist;this.world.marks.visible=this.mode==="build",this.world.frame(this.time,i,r,this.cam),this.r.render(this.world.scene,this.cam),this.mode==="build"&&this.placeTag()}},Wp=window.TT=new Lu;Wp.start().then(()=>{window.ready=1});Wp.jobX=(s,t="freight",e)=>oc(s,t,e);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
