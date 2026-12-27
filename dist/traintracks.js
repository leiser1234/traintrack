(()=>{var Sd=0,oh=1,wd=2;var rs=1,Ed=2,er=3,Yn=0,We=1,Ie=2,as=0,nr=1,lh=2,ch=3,hh=4,Td=5;var os=100,Ad=101,Rd=102,Cd=103,Id=104,Pd=200,Ld=201,Dd=202,Nd=203,uh=204,dh=205,Ud=206,Fd=207,Od=208,Bd=209,zd=210,kd=211,Hd=212,Gd=213,Vd=214,go=0,xo=1,_o=2,Os=3,vo=4,yo=5,Mo=6,bo=7,fh=0,Wd=1,Xd=2,Zn=0,ph=1,mh=2,gh=3,ha=4,xh=5,_h=6,vh=7;var yh=300,hi=301,Ci=302,ua=303,da=304,Mi=1e3,Hn=1001,So=1002,Re=1003,nl=1004;var Mh=1005;var Ve=1006,qd=1007;var ui=1008;var hn=1009,bh=1010,Sh=1011,ir=1012,il=1013,Un=1014,rn=1015,Fn=1016,sl=1017,rl=1018,ls=1020,wh=35902,Eh=35899,Th=1021,Ah=1022,On=1023,Gn=1026,Jn=1027,al=1028,ol=1029,Ii=1030,ll=1031;var cl=1033,fa=33776,pa=33777,ma=33778,ga=33779,hl=35840,ul=35841,dl=35842,fl=35843,pl=36196,ml=37492,gl=37496,xl=37488,_l=37489,xa=37490,vl=37491,yl=37808,Ml=37809,bl=37810,Sl=37811,wl=37812,El=37813,Tl=37814,Al=37815,Rl=37816,Cl=37817,Il=37818,Pl=37819,Ll=37820,Dl=37821,Nl=36492,Ul=36494,Fl=36495,Ol=36283,Bl=36284,_a=36285,zl=36286;var Nr=2300,wo=2301,po=2302,Jc=2303,Kc=2400,jc=2401,Qc=2402;var $d=3200;var kl=0,Yd=1,di="",nn="srgb",Ur="srgb-linear",Fr="linear",_e="srgb";var mo=7680;var Zd=519,Jd=512,Kd=513,jd=514,Rh=515,Qd=516,tf=517,Ch=518,Ih=519,Ph=35044;var Lh="300 es",wn=2e3,Bs=2001;function Bp(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var zp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(zp.Float16Array=Float16Array);function kp(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Or(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function ef(){let s=Or("canvas");return s.style.display="block",s}var Nu={},zs=null;function Br(...s){let t="THREE."+s.shift();zs?zs("log",t,...s):console.log(t,...s)}function nf(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function qt(...s){s=nf(s);let t="THREE."+s.shift();if(zs)zs("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Xt(...s){s=nf(s);let t="THREE."+s.shift();if(zs)zs("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function En(...s){let t=s.join(" ");t in Nu||(Nu[t]=!0,qt(...s))}function sf(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var rf={[go]:go,[_o]:Mo,[vo]:vo,[Os]:yo,[xo]:xo,[Mo]:_o,[bo]:bo,[yo]:Os},Vn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},Ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Mc=Math.PI/180,Eo=180/Math.PI;function Pi(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ze[s&255]+Ze[s>>8&255]+Ze[s>>16&255]+Ze[s>>24&255]+"-"+Ze[t&255]+Ze[t>>8&255]+"-"+Ze[t>>16&15|64]+Ze[t>>24&255]+"-"+Ze[e&63|128]+Ze[e>>8&255]+"-"+Ze[e>>16&255]+Ze[e>>24&255]+Ze[n&255]+Ze[n>>8&255]+Ze[n>>16&255]+Ze[n>>24&255]).toLowerCase()}function ne(s,t,e){return Math.max(t,Math.min(e,s))}function Hp(s,t){return(s%t+t)%t}function bc(s,t,e){return(1-e)*s+e*t}function Hl(s){return Math.pow(2,Math.floor(Math.log2(s)))}function Gl(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function af(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Gl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function of(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Gl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var Bh=class Bh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Bh.prototype.isVector2=!0;var at=Bh,He=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],f=n[i+3],u=r[a+0],d=r[a+1],p=r[a+2],x=r[a+3];if(f!==x||l!==u||c!==d||h!==p){let g=l*u+c*d+h*p+f*x;g<0&&(u=-u,d=-d,p=-p,x=-x,g=-g);let m=1-o;if(g<.9995){let v=Math.acos(g),M=Math.sin(v);m=Math.sin(m*v)/M,o=Math.sin(o*v)/M,l=l*m+u*o,c=c*m+d*o,h=h*m+p*o,f=f*m+x*o}else{l=l*m+u*o,c=c*m+d*o,h=h*m+p*o,f=f*m+x*o;let v=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=v,c*=v,h*=v,f*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],f=r[a],u=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+h*f+l*d-c*u,t[e+1]=l*p+h*u+c*f-o*d,t[e+2]=c*p+h*d+o*u-l*f,t[e+3]=h*p-o*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),f=o(r/2),u=l(n/2),d=l(i/2),p=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"YZX":this._x=u*h*f+c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f-u*d*p;break;case"XZY":this._x=u*h*f-c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f+u*d*p;break;default:qt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-i)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-c)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-i)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ne(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},zh=class zh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Uu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Uu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=i+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Sc.copy(this).projectOnVector(t),this.sub(Sc)}reflect(t){return this.sub(Sc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};zh.prototype.isVector3=!0;var P=zh,Sc=new P,Uu=new He,kh=class kh{constructor(t,e,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],p=n[8],x=i[0],g=i[3],m=i[6],v=i[1],M=i[4],y=i[7],T=i[2],S=i[5],_=i[8];return r[0]=a*x+o*v+l*T,r[3]=a*g+o*M+l*S,r[6]=a*m+o*y+l*_,r[1]=c*x+h*v+f*T,r[4]=c*g+h*M+f*S,r[7]=c*m+h*y+f*_,r[2]=u*x+d*v+p*T,r[5]=u*g+d*M+p*S,r[8]=u*m+d*y+p*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,u=o*l-h*r,d=c*r-a*l,p=e*f+n*u+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=f*x,t[1]=(i*c-h*n)*x,t[2]=(o*n-i*a)*x,t[3]=u*x,t[4]=(h*e-i*l)*x,t[5]=(i*r-o*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return En("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(wc.makeScale(t,e)),this}rotate(t){return En("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(wc.makeRotation(-t)),this}translate(t,e){return En("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(wc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};kh.prototype.isMatrix3=!0;var Kt=kh,wc=new Kt,Fu=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ou=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Gp(){let s={enabled:!0,workingColorSpace:Ur,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===_e&&(i.r=oi(i.r),i.g=oi(i.g),i.b=oi(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===_e&&(i.r=Fs(i.r),i.g=Fs(i.g),i.b=Fs(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===di?Fr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Ur]:{primaries:t,whitePoint:n,transfer:Fr,toXYZ:Fu,fromXYZ:Ou,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:t,whitePoint:n,transfer:_e,toXYZ:Fu,fromXYZ:Ou,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}}),s}var ce=Gp();function oi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Fs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var _s,To=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{_s===void 0&&(_s=Or("canvas")),_s.width=t.width,_s.height=t.height;let i=_s.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=_s}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Or("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=oi(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(oi(e[n]/255)*255):e[n]=oi(e[n]);return{data:e,width:t.width,height:t.height}}else return qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Vp=0,ks=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Vp++}),this.uuid=Pi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Ec(i[a].image)):r.push(Ec(i[a]))}else r=Ec(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ec(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?To.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(qt("Texture: Unable to serialize Texture."),{})}var Wp=0,Tc=new P,sn=class s extends Vn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Hn,i=Hn,r=Ve,a=ui,o=On,l=hn,c=s.DEFAULT_ANISOTROPY,h=di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=Pi(),this.name="",this.source=new ks(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Tc).x}get height(){return this.source.getSize(Tc).y}get depth(){return this.source.getSize(Tc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){qt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==yh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Mi:t.x=t.x-Math.floor(t.x);break;case Hn:t.x=t.x<0?0:1;break;case So:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Mi:t.y=t.y-Math.floor(t.y);break;case Hn:t.y=t.y<0?0:1;break;case So:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=yh;sn.DEFAULT_ANISOTROPY=1;var Hh=class Hh{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ne(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,y=(d+1)/2,T=(m+1)/2,S=(h+u)/4,_=(f+x)/4,b=(p+g)/4;return M>y&&M>T?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=S/n,r=_/n):y>T?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=S/i,r=b/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=_/r,i=b/r),this.set(n,i,r,e),this}let v=Math.sqrt((g-p)*(g-p)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(f-x)/v,this.z=(u-h)/v,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this.w=ne(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this.w=ne(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Hh.prototype.isVector4=!0;var ve=Hh,Ao=class extends Vn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ve,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ve(0,0,t,e),this.scissorTest=!1,this.viewport=new ve(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new sn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ve,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new ks(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},xn=class extends Ao{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},zr=class extends sn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Re,this.minFilter=Re,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ro=class extends sn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Re,this.minFilter=Re,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var el=class el{constructor(t,e,n,i,r,a,o,l,c,h,f,u,d,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,f,u,d,p,x,g)}set(t,e,n,i,r,a,o,l,c,h,f,u,d,p,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=u,m[3]=d,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new el().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/vs.setFromMatrixColumn(t,0).length(),r=1/vs.setFromMatrixColumn(t,1).length(),a=1/vs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,d=a*f,p=o*h,x=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+p*c,e[5]=u-x*c,e[9]=-o*l,e[2]=x-u*c,e[6]=p+d*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,p=c*h,x=c*f;e[0]=u+x*o,e[4]=p*o-d,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=d*o-p,e[6]=x+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,p=c*h,x=c*f;e[0]=u-x*o,e[4]=-a*f,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*h,e[9]=x-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,d=a*f,p=o*h,x=o*f;e[0]=l*h,e[4]=p*c-d,e[8]=u*c+x,e[1]=l*f,e[5]=x*c+u,e[9]=d*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,d=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=x-u*f,e[8]=p*f+d,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*f+p,e[10]=u-x*f}else if(t.order==="XZY"){let u=a*l,d=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+x,e[5]=a*h,e[9]=d*f-p,e[2]=p*f-d,e[6]=o*h,e[10]=x*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Xp,t,qp)}lookAt(t,e,n){let i=this.elements;return mn.subVectors(t,e),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),xi.crossVectors(n,mn),xi.lengthSq()===0&&(Math.abs(n.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),xi.crossVectors(n,mn)),xi.normalize(),La.crossVectors(mn,xi),i[0]=xi.x,i[4]=La.x,i[8]=mn.x,i[1]=xi.y,i[5]=La.y,i[9]=mn.y,i[2]=xi.z,i[6]=La.z,i[10]=mn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],p=n[2],x=n[6],g=n[10],m=n[14],v=n[3],M=n[7],y=n[11],T=n[15],S=i[0],_=i[4],b=i[8],C=i[12],A=i[1],I=i[5],F=i[9],L=i[13],O=i[2],G=i[6],z=i[10],H=i[14],Z=i[3],V=i[7],tt=i[11],ot=i[15];return r[0]=a*S+o*A+l*O+c*Z,r[4]=a*_+o*I+l*G+c*V,r[8]=a*b+o*F+l*z+c*tt,r[12]=a*C+o*L+l*H+c*ot,r[1]=h*S+f*A+u*O+d*Z,r[5]=h*_+f*I+u*G+d*V,r[9]=h*b+f*F+u*z+d*tt,r[13]=h*C+f*L+u*H+d*ot,r[2]=p*S+x*A+g*O+m*Z,r[6]=p*_+x*I+g*G+m*V,r[10]=p*b+x*F+g*z+m*tt,r[14]=p*C+x*L+g*H+m*ot,r[3]=v*S+M*A+y*O+T*Z,r[7]=v*_+M*I+y*G+T*V,r[11]=v*b+M*F+y*z+T*tt,r[15]=v*C+M*L+y*H+T*ot,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],p=t[3],x=t[7],g=t[11],m=t[15],v=l*d-c*u,M=o*d-c*f,y=o*u-l*f,T=a*d-c*h,S=a*u-l*h,_=a*f-o*h;return e*(x*v-g*M+m*y)-n*(p*v-g*T+m*S)+i*(p*M-x*T+m*_)-r*(p*y-x*S+g*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+i*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],p=t[12],x=t[13],g=t[14],m=t[15],v=e*o-n*a,M=e*l-i*a,y=e*c-r*a,T=n*l-i*o,S=n*c-r*o,_=i*c-r*l,b=h*x-f*p,C=h*g-u*p,A=h*m-d*p,I=f*g-u*x,F=f*m-d*x,L=u*m-d*g,O=v*L-M*F+y*I+T*A-S*C+_*b;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/O;return t[0]=(o*L-l*F+c*I)*G,t[1]=(i*F-n*L-r*I)*G,t[2]=(x*_-g*S+m*T)*G,t[3]=(u*S-f*_-d*T)*G,t[4]=(l*A-a*L-c*C)*G,t[5]=(e*L-i*A+r*C)*G,t[6]=(g*y-p*_-m*M)*G,t[7]=(h*_-u*y+d*M)*G,t[8]=(a*F-o*A+c*b)*G,t[9]=(n*A-e*F-r*b)*G,t[10]=(p*S-x*y+m*v)*G,t[11]=(f*y-h*S-d*v)*G,t[12]=(o*C-a*I-l*b)*G,t[13]=(e*I-n*C+i*b)*G,t[14]=(x*M-p*T-g*v)*G,t[15]=(h*T-f*M+u*v)*G,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,u=r*c,d=r*h,p=r*f,x=a*h,g=a*f,m=o*f,v=l*c,M=l*h,y=l*f,T=n.x,S=n.y,_=n.z;return i[0]=(1-(x+m))*T,i[1]=(d+y)*T,i[2]=(p-M)*T,i[3]=0,i[4]=(d-y)*S,i[5]=(1-(u+m))*S,i[6]=(g+v)*S,i[7]=0,i[8]=(p+M)*_,i[9]=(g-v)*_,i[10]=(1-(u+x))*_,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=vs.set(i[0],i[1],i[2]).length(),o=vs.set(i[4],i[5],i[6]).length(),l=vs.set(i[8],i[9],i[10]).length();r<0&&(a=-a),Cn.copy(this);let c=1/a,h=1/o,f=1/l;return Cn.elements[0]*=c,Cn.elements[1]*=c,Cn.elements[2]*=c,Cn.elements[4]*=h,Cn.elements[5]*=h,Cn.elements[6]*=h,Cn.elements[8]*=f,Cn.elements[9]*=f,Cn.elements[10]*=f,e.setFromRotationMatrix(Cn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,i,r,a,o=wn,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===wn)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Bs)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=wn,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-i),u=-(e+t)/(e-t),d=-(n+i)/(n-i),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===wn)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===Bs)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};el.prototype.isMatrix4=!0;var se=el,vs=new P,Cn=new se,Xp=new P(0,0,0),qp=new P(1,1,1),xi=new P,La=new P,mn=new P,Bu=new se,zu=new He,Ke=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],f=i[2],u=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ne(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ne(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ne(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ne(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Bu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Bu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return zu.setFromEuler(this),this.setFromQuaternion(zu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ke.DEFAULT_ORDER="XYZ";var kr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},$p=0,ku=new P,ys=new He,ni=new se,Da=new P,Mr=new P,Yp=new P,Zp=new He,Hu=new P(1,0,0),Gu=new P(0,1,0),Vu=new P(0,0,1),Wu={type:"added"},Jp={type:"removed"},Ms={type:"childadded",child:null},Ac={type:"childremoved",child:null},Rc=!0,Cc=!0,je=class s extends Vn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$p++}),this.uuid=Pi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new P,e=new Ke,n=new He,i=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new se},normalMatrix:{value:new Kt}}),this.matrix=new se,this.matrixWorld=new se,this.matrixAutoUpdate=Rc,this.matrixWorldAutoUpdate=Cc,this.matrixWorldNeedsUpdate=!1,this.layers=new kr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ys.setFromAxisAngle(t,e),this.quaternion.multiply(ys),this}rotateOnWorldAxis(t,e){return ys.setFromAxisAngle(t,e),this.quaternion.premultiply(ys),this}rotateX(t){return this.rotateOnAxis(Hu,t)}rotateY(t){return this.rotateOnAxis(Gu,t)}rotateZ(t){return this.rotateOnAxis(Vu,t)}translateOnAxis(t,e){return ku.copy(t).applyQuaternion(this.quaternion),this.position.add(ku.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Hu,t)}translateY(t){return this.translateOnAxis(Gu,t)}translateZ(t){return this.translateOnAxis(Vu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ni.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Da.copy(t):Da.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ni.lookAt(Mr,Da,this.up):ni.lookAt(Da,Mr,this.up),this.quaternion.setFromRotationMatrix(ni),i&&(ni.extractRotation(i.matrixWorld),ys.setFromRotationMatrix(ni),this.quaternion.premultiply(ys.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Xt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Wu),Ms.child=t,this.dispatchEvent(Ms),Ms.child=null):Xt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Jp),Ac.child=t,this.dispatchEvent(Ac),Ac.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ni.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ni.multiply(t.parent.matrixWorld)),t.applyMatrix4(ni),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Wu),Ms.child=t,this.dispatchEvent(Ms),Ms.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,t,Yp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,Zp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return En('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Rc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){En('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Rc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return En('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Cc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){En('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Cc=t}};je.DEFAULT_UP=new P(0,1,0);var ae=class extends je{constructor(){super(),this.isGroup=!0,this.type="Group"}},Kp={type:"move"},Hs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ae,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ae,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ae,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&u>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Kp)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ae;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},lf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},In={h:0,s:0,l:0},Xi={h:0,s:0,l:0};function Ic(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Ht=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,ce.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ce.workingColorSpace){if(t=Hp(t,1),e=ne(e,0,1),n=ne(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ic(a,r,t+1/3),this.g=Ic(a,r,t),this.b=Ic(a,r,t-1/3)}return ce.colorSpaceToWorking(this,i),this}setStyle(t,e=nn){function n(r){r!==void 0&&parseFloat(r)<1&&qt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:qt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=nn){let n=lf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=oi(t.r),this.g=oi(t.g),this.b=oi(t.b),this}copyLinearToSRGB(t){return this.r=Fs(t.r),this.g=Fs(t.g),this.b=Fs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=nn){return ce.workingToColorSpace(Je.copy(this),t),Math.round(ne(Je.r*255,0,255))*65536+Math.round(ne(Je.g*255,0,255))*256+Math.round(ne(Je.b*255,0,255))}getHexString(t=nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.workingToColorSpace(Je.copy(this),e);let n=Je.r,i=Je.g,r=Je.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(i-r)/f+(i<r?6:0);break;case i:l=(r-n)/f+2;break;case r:l=(n-i)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ce.workingColorSpace){return ce.workingToColorSpace(Je.copy(this),e),t.r=Je.r,t.g=Je.g,t.b=Je.b,t}getStyle(t=nn){ce.workingToColorSpace(Je.copy(this),t);let e=Je.r,n=Je.g,i=Je.b;return t!==nn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(In),this.setHSL(In.h+t,In.s+e,In.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(In),t.getHSL(Xi),In.s===0&&(In.h=Xi.h),Xi.s===0&&(Xi.h=In.h);let n=bc(In.h,Xi.h,e),i=bc(In.s,Xi.s,e),r=bc(In.l,Xi.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Je=new Ht;Ht.NAMES=lf;var Ki=class s{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ht(t),this.near=e,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},li=class extends je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ke,this.environmentIntensity=1,this.environmentRotation=new Ke,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Pn=new P,ii=new P,Pc=new P,si=new P,bs=new P,Ss=new P,Xu=new P,Lc=new P,Dc=new P,Nc=new P,Uc=new ve,Fc=new ve,Oc=new ve,Gs=class s{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Pn.subVectors(t,e),i.cross(Pn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Pn.subVectors(i,e),ii.subVectors(n,e),Pc.subVectors(t,e);let a=Pn.dot(Pn),o=Pn.dot(ii),l=Pn.dot(Pc),c=ii.dot(ii),h=ii.dot(Pc),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-o*h)*u,p=(a*h-o*l)*u;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,si)===null?!1:si.x>=0&&si.y>=0&&si.x+si.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,si)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,si.x),l.addScaledVector(a,si.y),l.addScaledVector(o,si.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return Uc.setScalar(0),Fc.setScalar(0),Oc.setScalar(0),Uc.fromBufferAttribute(t,e),Fc.fromBufferAttribute(t,n),Oc.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Uc,r.x),a.addScaledVector(Fc,r.y),a.addScaledVector(Oc,r.z),a}static isFrontFacing(t,e,n,i){return Pn.subVectors(n,e),ii.subVectors(t,e),Pn.cross(ii).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Pn.subVectors(this.c,this.b),ii.subVectors(this.a,this.b),Pn.cross(ii).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;bs.subVectors(i,n),Ss.subVectors(r,n),Lc.subVectors(t,n);let l=bs.dot(Lc),c=Ss.dot(Lc);if(l<=0&&c<=0)return e.copy(n);Dc.subVectors(t,i);let h=bs.dot(Dc),f=Ss.dot(Dc);if(h>=0&&f<=h)return e.copy(i);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(bs,a);Nc.subVectors(t,r);let d=bs.dot(Nc),p=Ss.dot(Nc);if(p>=0&&d<=p)return e.copy(r);let x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(Ss,o);let g=h*p-d*f;if(g<=0&&f-h>=0&&d-p>=0)return Xu.subVectors(r,i),o=(f-h)/(f-h+(d-p)),e.copy(i).addScaledVector(Xu,o);let m=1/(g+x+u);return a=x*m,o=u*m,e.copy(n).addScaledVector(bs,a).addScaledVector(Ss,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Wn=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ln.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ln.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ln.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ln):Ln.fromBufferAttribute(r,a),Ln.applyMatrix4(t.matrixWorld),this.expandByPoint(Ln);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Na.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Na.copy(n.boundingBox)),Na.applyMatrix4(t.matrixWorld),this.union(Na)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Ln),Ln.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(br),Ua.subVectors(this.max,br),ws.subVectors(t.a,br),Es.subVectors(t.b,br),Ts.subVectors(t.c,br),!Bc(jp,ws,Es,Ts,Ua)))return!1;_i.subVectors(Es,ws),vi.subVectors(Ts,Es),qi.subVectors(ws,Ts);let e=[0,-_i.z,_i.y,0,-vi.z,vi.y,0,-qi.z,qi.y,_i.z,0,-_i.x,vi.z,0,-vi.x,qi.z,0,-qi.x,-_i.y,_i.x,0,-vi.y,vi.x,0,-qi.y,qi.x,0];return Bc(e,ws,Es,Ts,Ua)?(Fa.crossVectors(_i,vi),e=[Fa.x,Fa.y,Fa.z],Bc(e,ws,Es,Ts,Ua)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ln).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ln).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ri),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ri=[new P,new P,new P,new P,new P,new P,new P,new P],Ln=new P,Na=new Wn,ws=new P,Es=new P,Ts=new P,_i=new P,vi=new P,qi=new P,br=new P,Ua=new P,Fa=new P,$i=new P,jp=[1,0,0,0,1,0,0,0,1];function Bc(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){$i.fromArray(s,r);let o=i.x*Math.abs($i.x)+i.y*Math.abs($i.y)+i.z*Math.abs($i.z),l=t.dot($i),c=e.dot($i),h=n.dot($i);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ue=new P,Oa=new at,Qp=0,Te=class extends Vn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Qp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ph,this.updateRanges=[],this.gpuType=rn,this.version=0,this._normalizationScale=t!==void 0?Gl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Oa.fromBufferAttribute(this,e),Oa.applyMatrix3(t),this.setXY(e,Oa.x,Oa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix3(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix4(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyNormalMatrix(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.transformDirection(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):af(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):of(t,this.array)}};var Vs=class extends Te{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ws=class extends Te{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Jt=class extends Te{constructor(t,e,n){super(new Float32Array(t),e,n)}},tm=new Wn,Sr=new P,zc=new P,Xn=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):tm.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Sr.subVectors(t,this.center);let e=Sr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Sr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(zc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Sr.copy(t.center).add(zc)),this.expandByPoint(Sr.copy(t.center).sub(zc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},em=0,Sn=new se,kc=new je,As=new P,gn=new Wn,wr=new Wn,zn=new P,Ba=new P,za=new P,me=class s extends Vn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=Pi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Bp(t)?Ws:Vs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Kt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Sn.makeRotationFromQuaternion(t),this.applyMatrix4(Sn),this}rotateX(t){return Sn.makeRotationX(t),this.applyMatrix4(Sn),this}rotateY(t){return Sn.makeRotationY(t),this.applyMatrix4(Sn),this}rotateZ(t){return Sn.makeRotationZ(t),this.applyMatrix4(Sn),this}translate(t,e,n){return Sn.makeTranslation(t,e,n),this.applyMatrix4(Sn),this}scale(t,e,n){return Sn.makeScale(t,e,n),this.applyMatrix4(Sn),this}lookAt(t){return kc.lookAt(t),kc.updateMatrix(),this.applyMatrix4(kc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(As).negate(),this.translate(As.x,As.y,As.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Jt(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];gn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ba.addVectors(this.boundingBox.min,gn.min),za.addVectors(this.boundingBox.max,gn.max),this.boundingBox.expandByPoint(Ba),this.boundingBox.expandByPoint(za)):(this.boundingBox.expandByPoint(gn.min),this.boundingBox.expandByPoint(gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let n=this.boundingSphere.center;if(gn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];wr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ba.addVectors(gn.min,wr.min),za.addVectors(gn.max,wr.max),gn.expandByPoint(Ba),gn.expandByPoint(za)):(gn.expandByPoint(wr.min),gn.expandByPoint(wr.max))}gn.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)zn.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(zn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)zn.fromBufferAttribute(o,c),l&&(As.fromBufferAttribute(t,c),zn.add(As)),i=Math.max(i,n.distanceToSquared(zn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Xt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Xt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Te(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new P,l[C]=new P;let h=new P,f=new P,u=new P,d=new at,p=new at,x=new at,g=new P,m=new P;function v(C,A,I){c[C]=c[A]=c[I]=1,h.fromBufferAttribute(n,C),f.fromBufferAttribute(n,A),u.fromBufferAttribute(n,I),d.fromBufferAttribute(r,C),p.fromBufferAttribute(r,A),x.fromBufferAttribute(r,I),f.sub(h),u.sub(h),p.sub(d),x.sub(d);let F=1/(p.x*x.y-x.x*p.y);isFinite(F)&&(g.copy(f).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(F),m.copy(u).multiplyScalar(p.x).addScaledVector(f,-x.x).multiplyScalar(F),o[C].add(g),o[A].add(g),o[I].add(g),l[C].add(m),l[A].add(m),l[I].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let C=0,A=M.length;C<A;++C){let I=M[C],F=I.start,L=I.count;for(let O=F,G=Math.min(t.count,F+L);O<G;O+=3)v(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let y=new P,T=new P,S=new P,_=new P;function b(C){S.fromBufferAttribute(i,C),_.copy(S);let A=o[C];y.copy(A),y.sub(S.multiplyScalar(S.dot(A))).normalize(),y.lengthSq()===0&&(Math.abs(_.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(_,y).normalize()),T.crossVectors(_,A);let F=T.dot(l[C])<0?-1:1;a.setXYZW(C,y.x,y.y,y.z,F)}for(let C=0,A=n.count;C<A;++C)c[C]&&b(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Te(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let i=new P,r=new P,a=new P,o=new P,l=new P,c=new P,h=new P,f=new P;if(t)for(let u=0,d=t.count;u<d;u+=3){let p=t.getX(u+0),x=t.getX(u+1),g=t.getX(u+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),h.subVectors(a,r),f.subVectors(i,r),h.cross(f),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)i.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(i,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)zn.fromBufferAttribute(t,e),zn.normalize(),t.setXYZ(e,zn.x,zn.y,zn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),d=0,p=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*h;for(let m=0;m<h;m++)u[p++]=c[d++]}return new Te(u,h,f)}if(this.index===null)return qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ph,this.updateRanges=[],this.version=0,this.uuid=Pi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=qu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=qu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function qu(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Pi()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var en=new P,Xs=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i,this._normalizationScale=t!==void 0?Gl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyMatrix4(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyNormalMatrix(t),this.setXYZ(e,en.x,en.y,en.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.transformDirection(t),this.setXYZ(e,en.x,en.y,en.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Br("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new Te(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Br("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):af(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):of(t,this.data.array)}},Hc=new P,nm=new P,im=new Kt,Dn=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Hc.subVectors(n,e).cross(nm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Hc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||im.getNormalMatrix(t),i=this.coplanarPoint(Hc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},sm=0,Nn=class extends Vn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sm++}),this.uuid=Pi(),this.name="",this.type="Material",this.blending=nr,this.side=Yn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=uh,this.blendDst=dh,this.blendEquation=os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ht(0,0,0),this.blendAlpha=0,this.depthFunc=Os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mo,this.stencilZFail=mo,this.stencilZPass=mo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){qt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ht().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Dn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new at().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new at().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},qs=class extends Nn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ht(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Rs,Er=new P,Cs=new P,Is=new P,Ps=new at,Tr=new at,cf=new se,ka=new P,Ar=new P,Ha=new P,$u=new at,Gc=new at,Yu=new at,Gr=class extends je{constructor(t=new qs){if(super(),this.isSprite=!0,this.type="Sprite",Rs===void 0){Rs=new me;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Hr(e,5);Rs.setIndex([0,1,2,0,2,3]),Rs.setAttribute("position",new Xs(n,3,0,!1)),Rs.setAttribute("uv",new Xs(n,2,3,!1))}this.geometry=Rs,this.material=t,this.center=new at(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Xt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Cs.setFromMatrixScale(this.matrixWorld),cf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Is.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Cs.multiplyScalar(-Is.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;Ga(ka.set(-.5,-.5,0),Is,a,Cs,i,r),Ga(Ar.set(.5,-.5,0),Is,a,Cs,i,r),Ga(Ha.set(.5,.5,0),Is,a,Cs,i,r),$u.set(0,0),Gc.set(1,0),Yu.set(1,1);let o=t.ray.intersectTriangle(ka,Ar,Ha,!1,Er);if(o===null&&(Ga(Ar.set(-.5,.5,0),Is,a,Cs,i,r),Gc.set(0,1),o=t.ray.intersectTriangle(ka,Ha,Ar,!1,Er),o===null))return;let l=t.ray.origin.distanceTo(Er);l<t.near||l>t.far||e.push({distance:l,point:Er.clone(),uv:Gs.getInterpolation(Er,ka,Ar,Ha,$u,Gc,Yu,new at),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Ga(s,t,e,n,i,r){Ps.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(Tr.x=r*Ps.x-i*Ps.y,Tr.y=i*Ps.x+r*Ps.y):Tr.copy(Ps),s.copy(t),s.x+=Tr.x,s.y+=Tr.y,s.applyMatrix4(cf)}var ai=new P,Vc=new P,Va=new P,Wa=new P,$s=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ai)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ai.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ai.copy(this.origin).addScaledVector(this.direction,e),ai.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Vc.copy(t).add(e).multiplyScalar(.5),Va.copy(e).sub(t).normalize(),Wa.copy(this.origin).sub(Vc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Va),o=Wa.dot(this.direction),l=-Wa.dot(Va),c=Wa.lengthSq(),h=Math.abs(1-a*a),f,u,d,p;if(h>0)if(f=a*l-o,u=a*o-l,p=r*h,f>=0)if(u>=-p)if(u<=p){let x=1/h;f*=x,u*=x,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-p?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=p?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(Vc).addScaledVector(Va,u),d}intersectSphere(t,e){if(t.radius<0)return null;ai.subVectors(t.center,this.origin);let n=ai.dot(this.direction),i=ai.dot(ai)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,i=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,i=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,ai)!==null}intersectTriangle(t,e,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,u=t.y-a.y,d=t.z-a.z,p=e.x-a.x,x=e.y-a.y,g=e.z-a.z,m=n.x-a.x,v=n.y-a.y,M=n.z-a.z,y=Math.abs(l),T=Math.abs(c),S=Math.abs(h),_,b,C,A,I,F,L,O,G,z,H,Z;if(y>=T&&y>=S?(C=l,F=f,G=p,Z=m,l>=0?(_=c,b=h,A=u,I=d,L=x,O=g,z=v,H=M):(_=h,b=c,A=d,I=u,L=g,O=x,z=M,H=v)):T>=S?(C=c,F=u,G=x,Z=v,c>=0?(_=h,b=l,A=d,I=f,L=g,O=p,z=M,H=m):(_=l,b=h,A=f,I=d,L=p,O=g,z=m,H=M)):(C=h,F=d,G=g,Z=M,h>=0?(_=l,b=c,A=f,I=u,L=p,O=x,z=m,H=v):(_=c,b=l,A=u,I=f,L=x,O=p,z=v,H=m)),C===0)return null;let V=_/C,tt=b/C,ot=1/C,ht=A-V*F,zt=I-tt*F,J=L-V*G,pt=O-tt*G,Tt=z-V*Z,Bt=H-tt*Z,xt=Tt*pt-Bt*J,Ut=ht*Bt-zt*Tt,pe=J*zt-pt*ht;if(i){if(xt<0||Ut<0||pe<0)return null}else if((xt<0||Ut<0||pe<0)&&(xt>0||Ut>0||pe>0))return null;let Vt=xt+Ut+pe;if(Vt===0)return null;let jt=ot*(xt*F+Ut*G+pe*Z);return(Vt>0?jt<0:jt>0)?null:this.at(jt/Vt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Tn=class extends Nn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ke,this.combine=fh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Zu=new se,Yi=new $s,Xa=new Xn,Ju=new P,qa=new P,$a=new P,Ya=new P,Ku=new P,ju=new P,Qu=new P,Za=new at,Ja=new at,Ka=new at,Wc=new ve,ja=new ve,td=new P,Qa=new P,ue=class extends je{constructor(t=new me,e=new Tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,r=i.attributes[t],a=i.morphAttributes[t],o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){ja.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(Wc.fromBufferAttribute(a[c],e),o?ja.addScaledVector(Wc,f):ja.addScaledVector(Wc.sub(n),f))}n.add(ja)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Xa.copy(n.boundingSphere),Xa.applyMatrix4(r),Yi.copy(t.ray).recast(t.near),!(Xa.containsPoint(Yi.origin)===!1&&(Yi.intersectSphere(Xa,Ju)===null||Yi.origin.distanceToSquared(Ju)>(t.far-t.near)**2))&&(Zu.copy(r).invert(),Yi.copy(t.ray).applyMatrix4(Zu),!(n.boundingBox!==null&&Yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Yi)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){let g=u[p],m=a[g.materialIndex],v=Math.max(g.start,d.start),M=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let y=v,T=M;y<T;y+=3){let S=o.getX(y),_=o.getX(y+1),b=o.getX(y+2);i=to(this,m,t,n,c,h,f,S,_,b),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let p=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let v=o.getX(g),M=o.getX(g+1),y=o.getX(g+2);i=to(this,a,t,n,c,h,f,v,M,y),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){let g=u[p],m=a[g.materialIndex],v=Math.max(g.start,d.start),M=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let y=v,T=M;y<T;y+=3){let S=y,_=y+1,b=y+2;i=to(this,m,t,n,c,h,f,S,_,b),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let v=g,M=g+1,y=g+2;i=to(this,a,t,n,c,h,f,v,M,y),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}};function rm(s,t,e,n,i,r,a,o){let l;if(t.side===We?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===Yn,o),l===null)return null;Qa.copy(o),Qa.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Qa);return c<e.near||c>e.far?null:{distance:c,point:Qa.clone(),object:s}}function to(s,t,e,n,i,r,a,o,l,c){s.getVertexAttribute("position",o,qa),s.getVertexAttribute("position",l,$a),s.getVertexAttribute("position",c,Ya);let h=rm(s,t,e,n,qa,$a,Ya,td);if(h){let f=new P;Gs.getBarycoord(td,qa,$a,Ya,f),i&&(s.getVertexAttribute("uv",o,Za),s.getVertexAttribute("uv",l,Ja),s.getVertexAttribute("uv",c,Ka),h.uv=new at().addScaledVector(Za,f.x).addScaledVector(Ja,f.y).addScaledVector(Ka,f.z)),r&&(s.getVertexAttribute("uv1",o,Za),s.getVertexAttribute("uv1",l,Ja),s.getVertexAttribute("uv1",c,Ka),h.uv1=new at().addScaledVector(Za,f.x).addScaledVector(Ja,f.y).addScaledVector(Ka,f.z)),a&&(s.getVertexAttribute("normal",o,Ku),s.getVertexAttribute("normal",l,ju),s.getVertexAttribute("normal",c,Qu),h.normal=new P().addScaledVector(Ku,f.x).addScaledVector(ju,f.y).addScaledVector(Qu,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new P,materialIndex:0};Gs.getNormal(qa,$a,Ya,u.normal),h.face=u,h.barycoord=f}return h}var ji=class extends sn{constructor(t=null,e=1,n=1,i,r,a,o,l,c=Re,h=Re,f,u){super(null,a,o,l,c,h,i,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ys=class extends Te{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ls=new se,ed=new se,eo=[],nd=new Wn,am=new se,Rr=new ue,Cr=new Xn,bi=class extends ue{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ys(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,am)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Wn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ls),nd.copy(t.boundingBox).applyMatrix4(Ls),this.boundingBox.union(nd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ls),Cr.copy(t.boundingSphere).applyMatrix4(Ls),this.boundingSphere.union(Cr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Rr.geometry=this.geometry,Rr.material=this.material,Rr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Cr.copy(this.boundingSphere),Cr.applyMatrix4(n),t.ray.intersectsSphere(Cr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Ls),ed.multiplyMatrices(n,Ls),Rr.matrixWorld=ed,Rr.raycast(t,eo);for(let a=0,o=eo.length;a<o;a++){let l=eo[a];l.instanceId=r,l.object=this,e.push(l)}eo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ys(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new ji(new Float32Array(i*this.count),i,this.count,al,rn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Zi=new Xn,om=new at(.5,.5),no=new P,Si=class{constructor(t=new Dn,e=new Dn,n=new Dn,i=new Dn,r=new Dn,a=new Dn){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=wn,n=!1){let i=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],p=r[8],x=r[9],g=r[10],m=r[11],v=r[12],M=r[13],y=r[14],T=r[15];if(i[0].setComponents(c-a,d-h,m-p,T-v).normalize(),i[1].setComponents(c+a,d+h,m+p,T+v).normalize(),i[2].setComponents(c+o,d+f,m+x,T+M).normalize(),i[3].setComponents(c-o,d-f,m-x,T-M).normalize(),n)i[4].setComponents(l,u,g,y).normalize(),i[5].setComponents(c-l,d-u,m-g,T-y).normalize();else if(i[4].setComponents(c-l,d-u,m-g,T-y).normalize(),e===wn)i[5].setComponents(c+l,d+u,m+g,T+y).normalize();else if(e===Bs)i[5].setComponents(l,u,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Zi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Zi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Zi)}intersectsSprite(t){Zi.center.set(0,0,0);let e=om.distanceTo(t.center);return Zi.radius=.7071067811865476+e,Zi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Zi)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(no.x=i.normal.x>0?t.max.x:t.min.x,no.y=i.normal.y>0?t.max.y:t.min.y,no.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(no)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},id=new se,Co=class s{constructor(){this.coordinateSystem=wn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];id.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Si),n[i].setFromProjectionMatrix(id,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new Si),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};var Zs=class extends Nn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ht(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Io=new P,Po=new P,sd=new se,Ir=new $s,io=new Xn,Xc=new P,rd=new P,Lo=class extends je{constructor(t=new me,e=new Zs){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Io.fromBufferAttribute(e,i-1),Po.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Io.distanceTo(Po);t.setAttribute("lineDistance",new Jt(n,1))}else qt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),io.copy(n.boundingSphere),io.applyMatrix4(i),io.radius+=r,t.ray.intersectsSphere(io)===!1)return;sd.copy(i).invert(),Ir.copy(t.ray).applyMatrix4(sd);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=d,g=p-1;x<g;x+=c){let m=h.getX(x),v=h.getX(x+1),M=so(this,t,Ir,l,m,v,x);M&&e.push(M)}if(this.isLineLoop){let x=h.getX(p-1),g=h.getX(d),m=so(this,t,Ir,l,x,g,p-1);m&&e.push(m)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let x=d,g=p-1;x<g;x+=c){let m=so(this,t,Ir,l,x,x+1,x);m&&e.push(m)}if(this.isLineLoop){let x=so(this,t,Ir,l,p-1,d,p-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function so(s,t,e,n,i,r,a){let o=s.geometry.attributes.position;if(Io.fromBufferAttribute(o,i),Po.fromBufferAttribute(o,r),e.distanceSqToSegment(Io,Po,Xc,rd)>n)return;Xc.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Xc);if(!(c<t.near||c>t.far))return{distance:c,point:rd.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var ad=new P,od=new P,Vr=class extends Lo{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)ad.fromBufferAttribute(e,i),od.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+ad.distanceTo(od);t.setAttribute("lineDistance",new Jt(n,1))}else qt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Do=class extends Nn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ht(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ld=new se,th=new $s,ro=new Xn,ao=new P,Wr=class extends je{constructor(t=new me,e=new Do){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ro.copy(n.boundingSphere),ro.applyMatrix4(i),ro.radius+=r,t.ray.intersectsSphere(ro)===!1)return;ld.copy(i).invert(),th.copy(t.ray).applyMatrix4(ld);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=u,x=d;p<x;p++){let g=c.getX(p);ao.fromBufferAttribute(f,g),cd(ao,g,l,i,t,e,this)}}else{let u=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let p=u,x=d;p<x;p++)ao.fromBufferAttribute(f,p),cd(ao,p,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function cd(s,t,e,n,i,r,a){let o=th.distanceSqToPoint(s);if(o<e){let l=new P;th.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Xr=class extends sn{constructor(t=[],e=hi,n,i,r,a,o,l,c,h){super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},qr=class extends sn{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ci=class extends sn{constructor(t,e,n=Un,i,r,a,o=Re,l=Re,c,h=Gn,f=1){if(h!==Gn&&h!==Jn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ks(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},$r=class extends ci{constructor(t,e=Un,n=hi,i,r,a=Re,o=Re,l,c=Gn){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,i,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Yr=class extends sn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},qn=class s extends me{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,d=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,i,a,2),p("x","z","y",1,-1,t,n,-e,i,a,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Jt(c,3)),this.setAttribute("normal",new Jt(h,3)),this.setAttribute("uv",new Jt(f,2));function p(x,g,m,v,M,y,T,S,_,b,C){let A=y/_,I=T/b,F=y/2,L=T/2,O=S/2,G=_+1,z=b+1,H=0,Z=0,V=new P;for(let tt=0;tt<z;tt++){let ot=tt*I-L;for(let ht=0;ht<G;ht++){let zt=ht*A-F;V[x]=zt*v,V[g]=ot*M,V[m]=O,c.push(V.x,V.y,V.z),V[x]=0,V[g]=0,V[m]=S>0?1:-1,h.push(V.x,V.y,V.z),f.push(ht/_),f.push(1-tt/b),H+=1}}for(let tt=0;tt<b;tt++)for(let ot=0;ot<_;ot++){let ht=u+ot+G*tt,zt=u+ot+G*(tt+1),J=u+(ot+1)+G*(tt+1),pt=u+(ot+1)+G*tt;l.push(ht,zt,pt),l.push(zt,J,pt),Z+=6}o.addGroup(d,Z,C),d+=Z,u+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var on=class s extends me{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],f=[],u=[],d=[],p=0,x=[],g=n/2,m=0;v(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Jt(f,3)),this.setAttribute("normal",new Jt(u,3)),this.setAttribute("uv",new Jt(d,2));function v(){let y=new P,T=new P,S=0,_=(e-t)/n;for(let b=0;b<=r;b++){let C=[],A=b/r,I=A*(e-t)+t;for(let F=0;F<=i;F++){let L=F/i,O=L*l+o,G=Math.sin(O),z=Math.cos(O);T.x=I*G,T.y=-A*n+g,T.z=I*z,f.push(T.x,T.y,T.z),y.set(G,_,z).normalize(),u.push(y.x,y.y,y.z),d.push(L,1-A),C.push(p++)}x.push(C)}for(let b=0;b<i;b++)for(let C=0;C<r;C++){let A=x[C][b],I=x[C+1][b],F=x[C+1][b+1],L=x[C][b+1];(t>0||C!==0)&&(h.push(A,I,L),S+=3),(e>0||C!==r-1)&&(h.push(I,F,L),S+=3)}c.addGroup(m,S,0),m+=S}function M(y){let T=p,S=new at,_=new P,b=0,C=y===!0?t:e,A=y===!0?1:-1;for(let F=1;F<=i;F++)f.push(0,g*A,0),u.push(0,A,0),d.push(.5,.5),p++;let I=p;for(let F=0;F<=i;F++){let O=F/i*l+o,G=Math.cos(O),z=Math.sin(O);_.x=C*z,_.y=g*A,_.z=C*G,f.push(_.x,_.y,_.z),u.push(0,A,0),S.x=G*.5+.5,S.y=z*.5*A+.5,d.push(S.x,S.y),p++}for(let F=0;F<i;F++){let L=T+F,O=I+F;y===!0?h.push(O,O+1,L):h.push(O+1,O,L),b+=3}c.addGroup(m,b,y===!0?1:2),m+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Zr=class s extends on{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Js=class s extends me{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new Jt(r,3)),this.setAttribute("normal",new Jt(r.slice(),3)),this.setAttribute("uv",new Jt(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let M=new P,y=new P,T=new P;for(let S=0;S<e.length;S+=3)d(e[S+0],M),d(e[S+1],y),d(e[S+2],T),l(M,y,T,v)}function l(v,M,y,T){let S=T+1,_=[];for(let b=0;b<=S;b++){_[b]=[];let C=v.clone().lerp(y,b/S),A=M.clone().lerp(y,b/S),I=S-b;for(let F=0;F<=I;F++)F===0&&b===S?_[b][F]=C:_[b][F]=C.clone().lerp(A,F/I)}for(let b=0;b<S;b++)for(let C=0;C<2*(S-b)-1;C++){let A=Math.floor(C/2);C%2===0?(u(_[b][A+1]),u(_[b+1][A]),u(_[b][A])):(u(_[b][A+1]),u(_[b+1][A+1]),u(_[b+1][A]))}}function c(v){let M=new P;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(v),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function h(){let v=new P;for(let M=0;M<r.length;M+=3){v.x=r[M+0],v.y=r[M+1],v.z=r[M+2];let y=g(v)/2/Math.PI+.5,T=m(v)/Math.PI+.5;a.push(y,1-T)}p(),f()}function f(){for(let v=0;v<a.length;v+=6){let M=a[v+0],y=a[v+2],T=a[v+4],S=Math.max(M,y,T),_=Math.min(M,y,T);S>.9&&_<.1&&(M<.2&&(a[v+0]+=1),y<.2&&(a[v+2]+=1),T<.2&&(a[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function d(v,M){let y=v*3;M.x=t[y+0],M.y=t[y+1],M.z=t[y+2]}function p(){let v=new P,M=new P,y=new P,T=new P,S=new at,_=new at,b=new at;for(let C=0,A=0;C<r.length;C+=9,A+=6){v.set(r[C+0],r[C+1],r[C+2]),M.set(r[C+3],r[C+4],r[C+5]),y.set(r[C+6],r[C+7],r[C+8]),S.set(a[A+0],a[A+1]),_.set(a[A+2],a[A+3]),b.set(a[A+4],a[A+5]),T.copy(v).add(M).add(y).divideScalar(3);let I=g(T);x(S,A+0,v,I),x(_,A+2,M,I),x(b,A+4,y,I)}}function x(v,M,y,T){T<0&&v.x===1&&(a[M]=v.x-1),y.x===0&&y.z===0&&(a[M]=T/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}},Jr=class s extends Js{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var _n=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){qt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let h=n[i],u=n[i+1]-h,d=(a-h)/u;return(i+d)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new at:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new P,i=[],r=[],a=[],o=new P,l=new se;for(let d=0;d<=t;d++){let p=d/t;i[d]=this.getTangentAt(p,new P)}r[0]=new P,a[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),f=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(ne(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(i[d],r[d])}if(e===!0){let d=Math.acos(ne(r[0].dot(r[t]),-1,1));d/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],d*p)),a[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Ks=class extends _n{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new at){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},No=class extends Ks{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Dh(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+f)+(l-o)/f;u*=h,d*=h,i(a,o,u,d)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+n*o}}}var hd=new P,ud=new P,qc=new Dh,$c=new Dh,Yc=new Dh,js=class extends _n{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new P){let n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(ud.subVectors(i[0],i[1]).add(i[0]),c=ud);let f=i[o%r],u=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(hd.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=hd),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(h),d);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),qc.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,p,x,g),$c.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,p,x,g),Yc.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&(qc.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),$c.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Yc.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(qc.calc(l),$c.calc(l),Yc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new P().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function dd(s,t,e,n,i){let r=(n-t)*.5,a=(i-e)*.5,o=s*s,l=s*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*s+e}function lm(s,t){let e=1-s;return e*e*t}function cm(s,t){return 2*(1-s)*s*t}function hm(s,t){return s*s*t}function Lr(s,t,e,n){return lm(s,t)+cm(s,e)+hm(s,n)}function um(s,t){let e=1-s;return e*e*e*t}function dm(s,t){let e=1-s;return 3*e*e*s*t}function fm(s,t){return 3*(1-s)*s*s*t}function pm(s,t){return s*s*s*t}function Dr(s,t,e,n,i){return um(s,t)+dm(s,e)+fm(s,n)+pm(s,i)}var Kr=class extends _n{constructor(t=new at,e=new at,n=new at,i=new at){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new at){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Dr(t,i.x,r.x,a.x,o.x),Dr(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Uo=class extends _n{constructor(t=new P,e=new P,n=new P,i=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new P){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Dr(t,i.x,r.x,a.x,o.x),Dr(t,i.y,r.y,a.y,o.y),Dr(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},jr=class extends _n{constructor(t=new at,e=new at){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new at){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new at){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fo=class extends _n{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qr=class extends _n{constructor(t=new at,e=new at,n=new at){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new at){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Lr(t,i.x,r.x,a.x),Lr(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ta=class extends _n{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Lr(t,i.x,r.x,a.x),Lr(t,i.y,r.y,a.y),Lr(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ea=class extends _n{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new at){let n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],f=i[a>i.length-3?i.length-1:a+2];return n.set(dd(o,l.x,c.x,h.x,f.x),dd(o,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new at().fromArray(i))}return this}},Oo=Object.freeze({__proto__:null,ArcCurve:No,CatmullRomCurve3:js,CubicBezierCurve:Kr,CubicBezierCurve3:Uo,EllipseCurve:Ks,LineCurve:jr,LineCurve3:Fo,QuadraticBezierCurve:Qr,QuadraticBezierCurve3:ta,SplineCurve:ea}),Bo=class extends _n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Oo[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Oo[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},$n=class extends Bo{constructor(t){super(),this.type="Path",this.currentPoint=new at,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new jr(this.currentPoint.clone(),new at(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new Qr(this.currentPoint.clone(),new at(t,e),new at(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){let o=new Kr(this.currentPoint.clone(),new at(t,e),new at(n,i),new at(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ea(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,a,o,l),this}absellipse(t,e,n,i,r,a,o,l){let c=new Ks(t,e,n,i,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ce=class extends $n{constructor(t){super(t),this.uuid=Pi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new $n().fromJSON(i))}return this}};function mm(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=hf(s,0,i,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=ym(s,t,r,e)),s.length>80*e){o=s[0],l=s[1];let h=o,f=l;for(let u=e;u<i;u+=e){let d=s[u],p=s[u+1];d<o&&(o=d),p<l&&(l=p),d>h&&(h=d),p>f&&(f=p)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return na(r,a,e,o,l,c,0),a}function hf(s,t,e,n,i){let r;if(i===Pm(s,t,e,n)>0)for(let a=t;a<e;a+=n)r=fd(a/n|0,s[a],s[a+1],r);else for(let a=e-n;a>=t;a-=n)r=fd(a/n|0,s[a],s[a+1],r);return r&&Qs(r,r.next)&&(sa(r),r=r.next),r}function Qi(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Qs(e,e.next)||Ae(e.prev,e,e.next)===0)){if(sa(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function na(s,t,e,n,i,r,a){if(!s)return;!a&&r&&Em(s,n,i,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?xm(s,n,i,r):gm(s)){t.push(l.i,s.i,c.i),sa(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=_m(Qi(s),t),na(s,t,e,n,i,r,2)):a===2&&vm(s,t,e,n,i,r):na(Qi(s),t,e,n,i,r,1);break}}}function gm(s){let t=s.prev,e=s,n=s.next;if(Ae(t,e,n)>=0)return!1;let i=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(i,r,a),f=Math.min(o,l,c),u=Math.max(i,r,a),d=Math.max(o,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=f&&p.y<=d&&Pr(i,o,r,l,a,c,p.x,p.y)&&Ae(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function xm(s,t,e,n){let i=s.prev,r=s,a=s.next;if(Ae(i,r,a)>=0)return!1;let o=i.x,l=r.x,c=a.x,h=i.y,f=r.y,u=a.y,d=Math.min(o,l,c),p=Math.min(h,f,u),x=Math.max(o,l,c),g=Math.max(h,f,u),m=eh(d,p,t,e,n),v=eh(x,g,t,e,n),M=s.prevZ,y=s.nextZ;for(;M&&M.z>=m&&y&&y.z<=v;){if(M.x>=d&&M.x<=x&&M.y>=p&&M.y<=g&&M!==i&&M!==a&&Pr(o,h,l,f,c,u,M.x,M.y)&&Ae(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=d&&y.x<=x&&y.y>=p&&y.y<=g&&y!==i&&y!==a&&Pr(o,h,l,f,c,u,y.x,y.y)&&Ae(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=m;){if(M.x>=d&&M.x<=x&&M.y>=p&&M.y<=g&&M!==i&&M!==a&&Pr(o,h,l,f,c,u,M.x,M.y)&&Ae(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=v;){if(y.x>=d&&y.x<=x&&y.y>=p&&y.y<=g&&y!==i&&y!==a&&Pr(o,h,l,f,c,u,y.x,y.y)&&Ae(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function _m(s,t){let e=s;do{let n=e.prev,i=e.next.next;!Qs(n,i)&&df(n,e,e.next,i)&&ia(n,i)&&ia(i,n)&&(t.push(n.i,e.i,i.i),sa(e),sa(e.next),e=s=i),e=e.next}while(e!==s);return Qi(e)}function vm(s,t,e,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Rm(a,o)){let l=ff(a,o);a=Qi(a,a.next),l=Qi(l,l.next),na(a,t,e,n,i,r,0),na(l,t,e,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function ym(s,t,e,n){let i=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:s.length,c=hf(s,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(Am(c))}i.sort(Mm);for(let r=0;r<i.length;r++)e=bm(i[r],e);return e}function Mm(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function bm(s,t){let e=Sm(s,t);if(!e)return t;let n=ff(e,s);return Qi(n,n.next),Qi(e,e.next)}function Sm(s,t){let e=t,n=s.x,i=s.y,r=-1/0,a;if(Qs(s,e))return e;do{if(Qs(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let f=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,a=e.x<e.next.x?e:e.next,f===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&uf(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){let f=Math.abs(i-e.y)/(n-e.x);ia(e,s)&&(f<h||f===h&&(e.x>a.x||e.x===a.x&&wm(a,e)))&&(a=e,h=f)}e=e.next}while(e!==o);return a}function wm(s,t){return Ae(s.prev,s,t.prev)<0&&Ae(t.next,s,s.next)<0}function Em(s,t,e,n){let i=s;do i.z===0&&(i.z=eh(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Tm(i)}function Tm(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,e*=2}while(t>1);return s}function eh(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Am(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function uf(s,t,e,n,i,r,a,o){return(i-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(i-a)*(n-o)}function Pr(s,t,e,n,i,r,a,o){return!(s===a&&t===o)&&uf(s,t,e,n,i,r,a,o)}function Rm(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Cm(s,t)&&(ia(s,t)&&ia(t,s)&&Im(s,t)&&(Ae(s.prev,s,t.prev)||Ae(s,t.prev,t))||Qs(s,t)&&Ae(s.prev,s,s.next)>0&&Ae(t.prev,t,t.next)>0)}function Ae(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Qs(s,t){return s.x===t.x&&s.y===t.y}function df(s,t,e,n){let i=lo(Ae(s,t,e)),r=lo(Ae(s,t,n)),a=lo(Ae(e,n,s)),o=lo(Ae(e,n,t));return!!(i!==r&&a!==o||i===0&&oo(s,e,t)||r===0&&oo(s,n,t)||a===0&&oo(e,s,n)||o===0&&oo(e,t,n))}function oo(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function lo(s){return s>0?1:s<0?-1:0}function Cm(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&df(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function ia(s,t){return Ae(s.prev,s,s.next)<0?Ae(s,t,s.next)>=0&&Ae(s,s.prev,t)>=0:Ae(s,t,s.prev)<0||Ae(s,s.next,t)<0}function Im(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function ff(s,t){let e=nh(s.i,s.x,s.y),n=nh(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function fd(s,t,e,n){let i=nh(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function sa(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function nh(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Pm(s,t,e,n){let i=0;for(let r=t,a=e-n;r<e;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var ih=class{static triangulate(t,e,n=2){return mm(t,e,n)}},Ji=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];pd(t),md(n,t);let a=t.length;e.forEach(pd);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,md(n,e[l]);let o=ih.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function pd(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function md(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var ts=class s extends me{constructor(t=new Ce([new at(.5,.5),new at(-.5,.5),new at(-.5,-.5),new at(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Jt(i,3)),this.setAttribute("uv",new Jt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Lm,M,y=!1,T,S,_,b;if(m){M=m.getSpacedPoints(h),y=!0,u=!1;let nt=m.isCatmullRomCurve3?m.closed:!1;T=m.computeFrenetFrames(h,nt),S=new P,_=new P,b=new P}u||(g=0,d=0,p=0,x=0);let C=o.extractPoints(c),A=C.shape,I=C.holes;!Ji.isClockWise(A)&&(A=A.reverse());for(let nt=0,ft=I.length;nt<ft;nt++){let ut=I[nt];Ji.isClockWise(ut)&&(I[nt]=ut.reverse())}function L(nt){let ut=10000000000000001e-36,At=nt[0];for(let k=1;k<=nt.length;k++){let U=k%nt.length,$=nt[U],lt=$.x-At.x,Rt=$.y-At.y,Pt=lt*lt+Rt*Rt,N=Math.max(Math.abs($.x),Math.abs($.y),Math.abs(At.x),Math.abs(At.y)),Qt=ut*N*N;if(Pt<=Qt){nt.splice(U,1),k--;continue}At=$}}L(A),I.forEach(L);let O=I.length,G=A;for(let nt=0;nt<O;nt++){let ft=I[nt];A=A.concat(ft)}function z(nt,ft,ut){return ft||Xt("ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(ft,ut)}let H=A.length;function Z(nt,ft,ut){let At,k,U,$=nt.x-ft.x,lt=nt.y-ft.y,Rt=ut.x-nt.x,Pt=ut.y-nt.y,N=$*$+lt*lt,Qt=$*Pt-lt*Rt;if(Math.abs(Qt)>Number.EPSILON){let Yt=Math.sqrt(N),de=Math.sqrt(Rt*Rt+Pt*Pt),ct=ft.x-lt/Yt,ye=ft.y+$/Yt,kt=ut.x-Pt/de,Wt=ut.y+Rt/de,R=((kt-ct)*Pt-(Wt-ye)*Rt)/($*Pt-lt*Rt);At=ct+$*R-nt.x,k=ye+lt*R-nt.y;let w=At*At+k*k;if(w<=2)return new at(At,k);U=Math.sqrt(w/2)}else{let Yt=!1;$>Number.EPSILON?Rt>Number.EPSILON&&(Yt=!0):$<-Number.EPSILON?Rt<-Number.EPSILON&&(Yt=!0):Math.sign(lt)===Math.sign(Pt)&&(Yt=!0),Yt?(At=-lt,k=$,U=Math.sqrt(N)):(At=$,k=lt,U=Math.sqrt(N/2))}return new at(At/U,k/U)}let V=[];for(let nt=0,ft=G.length,ut=ft-1,At=nt+1;nt<ft;nt++,ut++,At++)ut===ft&&(ut=0),At===ft&&(At=0),V[nt]=Z(G[nt],G[ut],G[At]);let tt=[],ot,ht=V.concat();for(let nt=0,ft=O;nt<ft;nt++){let ut=I[nt];ot=[];for(let At=0,k=ut.length,U=k-1,$=At+1;At<k;At++,U++,$++)U===k&&(U=0),$===k&&($=0),ot[At]=Z(ut[At],ut[U],ut[$]);tt.push(ot),ht=ht.concat(ot)}let zt;if(g===0)zt=Ji.triangulateShape(G,I);else{let nt=[],ft=[];for(let ut=0;ut<g;ut++){let At=ut/g,k=d*Math.cos(At*Math.PI/2),U=p*Math.sin(At*Math.PI/2)+x;for(let $=0,lt=G.length;$<lt;$++){let Rt=z(G[$],V[$],U);Ut(Rt.x,Rt.y,-k),At===0&&nt.push(Rt)}for(let $=0,lt=O;$<lt;$++){let Rt=I[$];ot=tt[$];let Pt=[];for(let N=0,Qt=Rt.length;N<Qt;N++){let Yt=z(Rt[N],ot[N],U);Ut(Yt.x,Yt.y,-k),At===0&&Pt.push(Yt)}At===0&&ft.push(Pt)}}zt=Ji.triangulateShape(nt,ft)}let J=zt.length,pt=p+x;for(let nt=0;nt<H;nt++){let ft=u?z(A[nt],ht[nt],pt):A[nt];y?(_.copy(T.normals[0]).multiplyScalar(ft.x),S.copy(T.binormals[0]).multiplyScalar(ft.y),b.copy(M[0]).add(_).add(S),Ut(b.x,b.y,b.z)):Ut(ft.x,ft.y,0)}for(let nt=1;nt<=h;nt++)for(let ft=0;ft<H;ft++){let ut=u?z(A[ft],ht[ft],pt):A[ft];y?(_.copy(T.normals[nt]).multiplyScalar(ut.x),S.copy(T.binormals[nt]).multiplyScalar(ut.y),b.copy(M[nt]).add(_).add(S),Ut(b.x,b.y,b.z)):Ut(ut.x,ut.y,f/h*nt)}for(let nt=g-1;nt>=0;nt--){let ft=nt/g,ut=d*Math.cos(ft*Math.PI/2),At=p*Math.sin(ft*Math.PI/2)+x;for(let k=0,U=G.length;k<U;k++){let $=z(G[k],V[k],At);Ut($.x,$.y,f+ut)}for(let k=0,U=I.length;k<U;k++){let $=I[k];ot=tt[k];for(let lt=0,Rt=$.length;lt<Rt;lt++){let Pt=z($[lt],ot[lt],At);y?Ut(Pt.x,Pt.y+M[h-1].y,M[h-1].x+ut):Ut(Pt.x,Pt.y,f+ut)}}}Tt(),Bt();function Tt(){let nt=i.length/3;if(u){let ft=0,ut=H*ft;for(let At=0;At<J;At++){let k=zt[At];pe(k[2]+ut,k[1]+ut,k[0]+ut)}ft=h+g*2,ut=H*ft;for(let At=0;At<J;At++){let k=zt[At];pe(k[0]+ut,k[1]+ut,k[2]+ut)}}else{for(let ft=0;ft<J;ft++){let ut=zt[ft];pe(ut[2],ut[1],ut[0])}for(let ft=0;ft<J;ft++){let ut=zt[ft];pe(ut[0]+H*h,ut[1]+H*h,ut[2]+H*h)}}n.addGroup(nt,i.length/3-nt,0)}function Bt(){let nt=i.length/3,ft=0;xt(G,ft),ft+=G.length;for(let ut=0,At=I.length;ut<At;ut++){let k=I[ut];xt(k,ft),ft+=k.length}n.addGroup(nt,i.length/3-nt,1)}function xt(nt,ft){let ut=nt.length;for(;--ut>=0;){let At=ut,k=ut-1;k<0&&(k=nt.length-1);for(let U=0,$=h+g*2;U<$;U++){let lt=H*U,Rt=H*(U+1),Pt=ft+At+lt,N=ft+k+lt,Qt=ft+k+Rt,Yt=ft+At+Rt;Vt(Pt,N,Qt,Yt)}}}function Ut(nt,ft,ut){l.push(nt),l.push(ft),l.push(ut)}function pe(nt,ft,ut){jt(nt),jt(ft),jt(ut);let At=i.length/3,k=v.generateTopUV(n,i,At-3,At-2,At-1);oe(k[0]),oe(k[1]),oe(k[2])}function Vt(nt,ft,ut,At){jt(nt),jt(ft),jt(At),jt(ft),jt(ut),jt(At);let k=i.length/3,U=v.generateSideWallUV(n,i,k-6,k-3,k-2,k-1);oe(U[0]),oe(U[1]),oe(U[3]),oe(U[1]),oe(U[2]),oe(U[3])}function jt(nt){i.push(l[nt*3+0]),i.push(l[nt*3+1]),i.push(l[nt*3+2])}function oe(nt){r.push(nt.x),r.push(nt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Dm(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Oo[i.type]().fromJSON(i)),new s(n,t.options)}},Lm={generateTopUV:function(s,t,e,n,i){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new at(r,a),new at(o,l),new at(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[i*3],d=t[i*3+1],p=t[i*3+2],x=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new at(a,1-l),new at(c,1-f),new at(u,1-p),new at(x,1-m)]:[new at(o,1-l),new at(h,1-f),new at(d,1-p),new at(g,1-m)]}};function Dm(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var es=class s extends Js{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},ns=class s extends me{constructor(t=[new at(0,-.5),new at(.5,0),new at(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=ne(i,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,f=new P,u=new at,d=new P,p=new P,x=new P,g=0,m=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:g=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,d.x=m*1,d.y=-g,d.z=m*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:g=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,d.x=m*1,d.y=-g,d.z=m*0,p.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(p)}for(let v=0;v<=e;v++){let M=n+v*h*i,y=Math.sin(M),T=Math.cos(M);for(let S=0;S<=t.length-1;S++){f.x=t[S].x*y,f.y=t[S].y,f.z=t[S].x*T,a.push(f.x,f.y,f.z),u.x=v/e,u.y=S/(t.length-1),o.push(u.x,u.y);let _=l[3*S+0]*y,b=l[3*S+1],C=l[3*S+0]*T;c.push(_,b,C)}}for(let v=0;v<e;v++)for(let M=0;M<t.length-1;M++){let y=M+v*t.length,T=y,S=y+t.length,_=y+t.length+1,b=y+1;r.push(T,S,b),r.push(_,b,S)}this.setIndex(r),this.setAttribute("position",new Jt(a,3)),this.setAttribute("uv",new Jt(o,2)),this.setAttribute("normal",new Jt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}},ra=class s extends Js{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},ln=class s extends me{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,f=t/o,u=e/l,d=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let v=m*u-a;for(let M=0;M<c;M++){let y=M*f-r;p.push(y,-v,0),x.push(0,0,1),g.push(M/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){let M=v+c*m,y=v+c*(m+1),T=v+1+c*(m+1),S=v+1+c*m;d.push(M,y,S),d.push(y,T,S)}this.setIndex(d),this.setAttribute("position",new Jt(p,3)),this.setAttribute("normal",new Jt(x,3)),this.setAttribute("uv",new Jt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var wi=class s extends me{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new P,u=new P,d=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let v=[],M=m/n,y=a+M*o,T=t*Math.cos(y),S=Math.sqrt(t*t-T*T),_=0;m===0&&a===0?_=.5/e:m===n&&l===Math.PI&&(_=-.5/e);for(let b=0;b<=e;b++){let C=b/e,A=i+C*r;f.x=-S*Math.cos(A),f.y=T,f.z=S*Math.sin(A),p.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),g.push(C+_,1-M),v.push(c++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<e;v++){let M=h[m][v+1],y=h[m][v],T=h[m+1][v],S=h[m+1][v+1];(m!==0||a>0)&&d.push(M,y,S),(m!==n-1||l<Math.PI)&&d.push(y,T,S)}this.setIndex(d),this.setAttribute("position",new Jt(p,3)),this.setAttribute("normal",new Jt(x,3)),this.setAttribute("uv",new Jt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var is=class s extends me{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],f=[],u=new P,d=new P,p=new P;for(let x=0;x<=n;x++){let g=a+x/n*o;for(let m=0;m<=i;m++){let v=m/i*r;d.x=(t+e*Math.cos(g))*Math.cos(v),d.y=(t+e*Math.cos(g))*Math.sin(v),d.z=e*Math.sin(g),c.push(d.x,d.y,d.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),p.subVectors(d,u).normalize(),h.push(p.x,p.y,p.z),f.push(m/i),f.push(x/n)}}for(let x=1;x<=n;x++)for(let g=1;g<=i;g++){let m=(i+1)*x+g-1,v=(i+1)*(x-1)+g-1,M=(i+1)*(x-1)+g,y=(i+1)*x+g;l.push(m,v,y),l.push(v,M,y)}this.setIndex(l),this.setAttribute("position",new Jt(c,3)),this.setAttribute("normal",new Jt(h,3)),this.setAttribute("uv",new Jt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var aa=class s extends me{constructor(t=new ta(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new P,l=new P,c=new at,h=new P,f=[],u=[],d=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Jt(f,3)),this.setAttribute("normal",new Jt(u,3)),this.setAttribute("uv",new Jt(d,2));function x(){for(let M=0;M<e;M++)g(M);g(r===!1?e:0),v(),m()}function g(M){h=t.getPointAt(M/e,h);let y=a.normals[M],T=a.binormals[M];for(let S=0;S<=i;S++){let _=S/i*Math.PI*2,b=Math.sin(_),C=-Math.cos(_);l.x=C*y.x+b*T.x,l.y=C*y.y+b*T.y,l.z=C*y.z+b*T.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,f.push(o.x,o.y,o.z)}}function m(){for(let M=1;M<=e;M++)for(let y=1;y<=i;y++){let T=(i+1)*(M-1)+(y-1),S=(i+1)*M+(y-1),_=(i+1)*M+y,b=(i+1)*(M-1)+y;p.push(T,S,b),p.push(S,_,b)}}function v(){for(let M=0;M<=e;M++)for(let y=0;y<=i;y++)c.x=M/e,c.y=y/i,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new Oo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function cs(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(gd(i))i.isRenderTargetTexture?(qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(gd(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function Qe(s){let t={};for(let e=0;e<s.length;e++){let n=cs(s[e]);for(let i in n)t[i]=n[i]}return t}function gd(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Nm(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Nh(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}var pf={clone:cs,merge:Qe},Um=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Fm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,cn=class extends Nn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Um,this.fragmentShader=Fm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=cs(t.uniforms),this.uniformsGroups=Nm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Ht().setHex(i.value);break;case"v2":this.uniforms[n].value=new at().fromArray(i.value);break;case"v3":this.uniforms[n].value=new P().fromArray(i.value);break;case"v4":this.uniforms[n].value=new ve().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Kt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new se().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},zo=class extends cn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},be=class extends Nn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=kl,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ke,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ss=class extends be{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new at(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ht(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ht(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ht(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return ne(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return En('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){En('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var ko=class extends Nn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$d,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ho=class extends Nn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ds(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function co(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Ei=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Go=class extends Ei{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Kc,endingEnd:Kc}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case jc:r=t,o=2*e-n;break;case Qc:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case jc:a=t,l=2*n-e;break;case Qc:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(n-e)/(i-e),x=p*p,g=x*p,m=-u*g+2*u*x-u*p,v=(1+u)*g+(-1.5-2*u)*x+(-.5+u)*p+1,M=(-1-d)*g+(1.5+d)*x+.5*p,y=d*g-d*x;for(let T=0;T!==o;++T)r[T]=m*a[h+T]+v*a[c+T]+M*a[l+T]+y*a[f+T];return r}},Vo=class extends Ei{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},Wo=class extends Ei{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Xo=class extends Ei{interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(n-e)/(i-e),x=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*x+a[l+g]*p;return r}let u=o*2,d=t-1;for(let p=0;p!==o;++p){let x=a[c+p],g=a[l+p],m=d*u+p*2,v=f[m],M=f[m+1],y=t*u+p*2,T=h[y],S=h[y+1],_=Bm(n,e,v,T,i);r[p]=mf(_,x,M,S,g)}return r}};function mf(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function Om(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function Bm(s,t,e,n,i){let r=(s-t)/(i-t);for(let a=0;a<8;a++){let o=mf(r,t,e,n,i)-s;if(Math.abs(o)<1e-10)break;let l=Om(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var vn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ds(e,this.TimeBufferType),this.values=Ds(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ds(t.times,Array),values:Ds(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),co(t.settings)&&(n.settings={inTangents:Ds(t.settings.inTangents,Array),outTangents:Ds(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Wo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Vo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Go(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Xo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Nr:e=this.InterpolantFactoryMethodDiscrete;break;case wo:e=this.InterpolantFactoryMethodLinear;break;case po:e=this.InterpolantFactoryMethodSmooth;break;case Jc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return qt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Nr;case this.InterpolantFactoryMethodLinear:return wo;case this.InterpolantFactoryMethodSmooth:return po;case this.InterpolantFactoryMethodBezier:return Jc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;co(this.settings)&&(xd(this.settings.inTangents,t),xd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;co(this.settings)&&(_d(this.settings.inTangents,t),_d(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Xt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Xt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Xt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Xt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&kp(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){Xt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===po,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(i)l=!0;else{let f=o*n,u=f-n,d=f+n;for(let p=0;p!==n;++p){let x=e[f+p];if(x!==e[u+p]||x!==e[d+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,u=a*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,co(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function xd(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function _d(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}vn.prototype.ValueTypeName="";vn.prototype.TimeBufferType=Float32Array;vn.prototype.ValueBufferType=Float32Array;vn.prototype.DefaultInterpolation=wo;var Ti=class extends vn{constructor(t,e,n){super(t,e,n)}};Ti.prototype.ValueTypeName="bool";Ti.prototype.ValueBufferType=Array;Ti.prototype.DefaultInterpolation=Nr;Ti.prototype.InterpolantFactoryMethodLinear=void 0;Ti.prototype.InterpolantFactoryMethodSmooth=void 0;var qo=class extends vn{constructor(t,e,n,i){super(t,e,n,i)}};qo.prototype.ValueTypeName="color";var $o=class extends vn{constructor(t,e,n,i){super(t,e,n,i)}};$o.prototype.ValueTypeName="number";var Yo=class extends Ei{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let h=c+o;c!==h;c+=4)He.slerpFlat(r,0,a,c-o,a,c,l);return r}},oa=class extends vn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Yo(this.times,this.values,this.getValueSize(),t)}};oa.prototype.ValueTypeName="quaternion";oa.prototype.InterpolantFactoryMethodSmooth=void 0;var Ai=class extends vn{constructor(t,e,n){super(t,e,n)}};Ai.prototype.ValueTypeName="string";Ai.prototype.ValueBufferType=Array;Ai.prototype.DefaultInterpolation=Nr;Ai.prototype.InterpolantFactoryMethodLinear=void 0;Ai.prototype.InterpolantFactoryMethodSmooth=void 0;var Zo=class extends vn{constructor(t,e,n,i){super(t,e,n,i)}};Zo.prototype.ValueTypeName="vector";var Jo=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},gf=new Jo,Ko=class{constructor(t){this.manager=t!==void 0?t:gf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ko.DEFAULT_MATERIAL_NAME="__DEFAULT";var jo=class extends je{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ht(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var Zc=new se,vd=new P,yd=new P,Qo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new at(512,512),this.mapType=hn,this.map=null,this.mapPass=null,this.matrix=new se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Si,this._frameExtents=new at(1,1),this._viewportCount=1,this._viewports=[new ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;vd.setFromMatrixPosition(t.matrixWorld),e.position.copy(vd),yd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(yd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){Zc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Zc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;t.coordinateSystem===Bs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Zc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ho=new P,uo=new He,kn=new P,la=class extends je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new se,this.projectionMatrix=new se,this.projectionMatrixInverse=new se,this.coordinateSystem=wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ho,uo,kn),kn.x===1&&kn.y===1&&kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ho,uo,kn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(ho,uo,kn),kn.x===1&&kn.y===1&&kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ho,uo,kn.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},yi=new P,Md=new at,bd=new at,Ge=class extends la{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Eo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Mc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Eo*2*Math.atan(Math.tan(Mc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(yi.x,yi.y).multiplyScalar(-t/yi.z),yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(yi.x,yi.y).multiplyScalar(-t/yi.z)}getViewSize(t,e){return this.getViewBounds(t,Md,bd),e.subVectors(bd,Md)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Mc*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ca=class extends la{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},sh=class extends Qo{constructor(){super(new ca(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ri=class extends jo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.target=new je,this.shadow=new sh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ns=-90,Us=1,tr=class extends je{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ge(Ns,Us,t,e);i.layers=this.layers,this.add(i);let r=new Ge(Ns,Us,t,e);r.layers=this.layers,this.add(r);let a=new Ge(Ns,Us,t,e);a.layers=this.layers,this.add(a);let o=new Ge(Ns,Us,t,e);o.layers=this.layers,this.add(o);let l=new Ge(Ns,Us,t,e);l.layers=this.layers,this.add(l);let c=new Ge(Ns,Us,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===wn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Bs)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},tl=class extends Ge{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Uh="\\[\\]\\.:\\/",zm=new RegExp("["+Uh+"]","g"),Fh="[^"+Uh+"]",km="[^"+Uh.replace("\\.","")+"]",Hm=/((?:WC+[\/:])*)/.source.replace("WC",Fh),Gm=/(WCOD+)?/.source.replace("WCOD",km),Vm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fh),Wm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fh),Xm=new RegExp("^"+Hm+Gm+Vm+Wm+"$"),qm=["material","materials","bones","map"],fo=["__proto__","constructor","prototype"],rh=class{constructor(t,e,n){let i=n||Ee.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ee=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(zm,"")}static parseTrackName(t){let e=Xm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);qm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(fo.includes(n)||fo.includes(e.objectIndex)||fo.includes(i)||fo.includes(r)){Xt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Xt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Xt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Xt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Xt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Xt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;Xt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Xt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ee.Composite=rh;Ee.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ee.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ee.prototype.GetterByBindingType=[Ee.prototype._getValue_direct,Ee.prototype._getValue_array,Ee.prototype._getValue_arrayElement,Ee.prototype._getValue_toArray];Ee.prototype.SetterByBindingTypeAndVersioning=[[Ee.prototype._setValue_direct,Ee.prototype._setValue_direct_setNeedsUpdate,Ee.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_array,Ee.prototype._setValue_array_setNeedsUpdate,Ee.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_arrayElement,Ee.prototype._setValue_arrayElement_setNeedsUpdate,Ee.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_fromArray,Ee.prototype._setValue_fromArray_setNeedsUpdate,Ee.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var gy=new Float32Array(1);var Gh=class Gh{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};Gh.prototype.isMatrix2=!0;var ah=Gh;function Oh(s,t,e,n){let i=$m(n);switch(e){case Th:return s*t;case al:return s*t/i.components*i.byteLength;case ol:return s*t/i.components*i.byteLength;case Ii:return s*t*2/i.components*i.byteLength;case ll:return s*t*2/i.components*i.byteLength;case Ah:return s*t*3/i.components*i.byteLength;case On:return s*t*4/i.components*i.byteLength;case cl:return s*t*4/i.components*i.byteLength;case fa:case pa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ma:case ga:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ul:case fl:return Math.max(s,16)*Math.max(t,8)/4;case hl:case dl:return Math.max(s,8)*Math.max(t,8)/2;case pl:case ml:case xl:case _l:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case gl:case xa:case vl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case yl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ml:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case bl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Sl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case wl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case El:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Tl:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Al:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Rl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Cl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Il:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Pl:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Ll:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Dl:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Nl:case Ul:case Fl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Ol:case Bl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case _a:case zl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function $m(s){switch(s){case hn:case bh:return{byteLength:1,components:1};case ir:case Sh:case Fn:return{byteLength:2,components:1};case sl:case rl:return{byteLength:2,components:4};case Un:case il:case rn:return{byteLength:4,components:1};case wh:case Eh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Bf(){let s=null,t=!1,e=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Qm(s){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,u=h.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,h,f),l.onUploadCallback();let p;if(h instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=s.HALF_FLOAT;else if(h instanceof Uint16Array)p=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=s.SHORT;else if(h instanceof Uint32Array)p=s.UNSIGNED_INT;else if(h instanceof Int32Array)p=s.INT;else if(h instanceof Int8Array)p=s.BYTE;else if(h instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let f=c.array,u=c.updateRanges;if(s.bindBuffer(h,l),u.length===0)s.bufferSubData(h,0,f);else{u.sort(i);let d=0;for(let p=1;p<u.length;p++){let x=u[d],g=u[p];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++d,u[d]=g)}u.length=d+1;for(let p=0,x=u.length;p<x;p++){let g=u[p];s.bufferSubData(h,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var t0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,e0=`#ifdef USE_ALPHAHASH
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
#endif`,n0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,i0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,s0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,r0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,a0=`#ifdef USE_AOMAP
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
#endif`,o0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,l0=`#ifdef USE_BATCHING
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
#endif`,c0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,h0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,u0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,d0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,f0=`#ifdef USE_IRIDESCENCE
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
#endif`,p0=`#ifdef USE_BUMPMAP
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
#endif`,m0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,g0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,x0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,v0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,y0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,M0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,b0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,S0=`#define PI 3.141592653589793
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
} // validated`,w0=`vec3 transformedNormal = objectNormal;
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
#endif`,E0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,T0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,A0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,R0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,C0="gl_FragColor = linearToOutputTexel( gl_FragColor );",I0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,P0=`#ifdef USE_ENVMAP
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
#endif`,L0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,D0=`#ifdef USE_ENVMAP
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
#endif`,N0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,U0=`#ifdef USE_ENVMAP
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
#endif`,F0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,O0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,B0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,z0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,k0=`#ifdef USE_GRADIENTMAP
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
}`,H0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,G0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,V0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,W0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,X0=`#ifdef USE_ANISOTROPY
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
#endif`,q0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Y0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Z0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,J0=`PhysicalMaterial material;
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
#endif`,K0=`uniform sampler2D dfgLUT;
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
}`,j0=`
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
#endif`,Q0=`#if defined( RE_IndirectDiffuse )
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
#endif`,tg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,eg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ng=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ig=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ag=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,og=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,cg=`#if defined( USE_POINTS_UV )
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
#endif`,hg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ug=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fg=`#if defined( USE_MORPHCOLORS )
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
#endif`,pg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mg=`#ifdef USE_MORPHTARGETS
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
#endif`,gg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,_g=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,vg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,bg=`#ifdef USE_NORMALMAP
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
#endif`,Sg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Eg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Tg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ag=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Rg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Cg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ig=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Pg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Lg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Dg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ng=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ug=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Og=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Bg=`float getShadowMask() {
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
}`,zg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,kg=`#ifdef USE_SKINNING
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
#endif`,Hg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gg=`#ifdef USE_SKINNING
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
#endif`,Vg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$g=`#ifdef USE_TRANSMISSION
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
#endif`,Yg=`#ifdef USE_TRANSMISSION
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
#endif`,Zg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Qg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tx=`uniform sampler2D t2D;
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
}`,ex=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nx=`uniform float backgroundBlurriness;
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
}`,ix=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rx=`#include <common>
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
}`,ax=`#if DEPTH_PACKING == 3200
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
}`,ox=`#define DISTANCE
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
}`,lx=`#define DISTANCE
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
}`,cx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ux=`uniform float scale;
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
}`,dx=`uniform vec3 diffuse;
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
}`,fx=`#include <common>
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
}`,px=`uniform vec3 diffuse;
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
}`,mx=`#define LAMBERT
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
}`,gx=`#define LAMBERT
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
}`,xx=`#define MATCAP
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
}`,_x=`#define MATCAP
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
}`,vx=`#define NORMAL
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
}`,yx=`#define NORMAL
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
}`,Mx=`#define PHONG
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
}`,bx=`#define PHONG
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
}`,Sx=`#define STANDARD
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
}`,wx=`#define STANDARD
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
}`,Ex=`#define TOON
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
}`,Tx=`#define TOON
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
}`,Ax=`uniform float size;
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
}`,Rx=`uniform vec3 diffuse;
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
}`,Cx=`#include <common>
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
}`,Ix=`uniform vec3 color;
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
}`,Px=`uniform float rotation;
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
}`,Lx=`uniform vec3 diffuse;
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
}`,ie={alphahash_fragment:t0,alphahash_pars_fragment:e0,alphamap_fragment:n0,alphamap_pars_fragment:i0,alphatest_fragment:s0,alphatest_pars_fragment:r0,aomap_fragment:a0,aomap_pars_fragment:o0,batching_pars_vertex:l0,batching_vertex:c0,begin_vertex:h0,beginnormal_vertex:u0,bsdfs:d0,iridescence_fragment:f0,bumpmap_pars_fragment:p0,clipping_planes_fragment:m0,clipping_planes_pars_fragment:g0,clipping_planes_pars_vertex:x0,clipping_planes_vertex:_0,color_fragment:v0,color_pars_fragment:y0,color_pars_vertex:M0,color_vertex:b0,common:S0,defaultnormal_vertex:w0,displacementmap_pars_vertex:E0,displacementmap_vertex:T0,emissivemap_fragment:A0,emissivemap_pars_fragment:R0,colorspace_fragment:C0,colorspace_pars_fragment:I0,envmap_fragment:P0,envmap_common_pars_fragment:L0,envmap_pars_fragment:D0,envmap_pars_vertex:N0,envmap_physical_pars_fragment:X0,envmap_vertex:U0,fog_vertex:F0,fog_pars_vertex:O0,fog_fragment:B0,fog_pars_fragment:z0,gradientmap_pars_fragment:k0,lightmap_pars_fragment:H0,lights_lambert_fragment:G0,lights_lambert_pars_fragment:V0,lights_pars_begin:W0,lights_toon_fragment:q0,lights_toon_pars_fragment:$0,lights_phong_fragment:Y0,lights_phong_pars_fragment:Z0,lights_physical_fragment:J0,lights_physical_pars_fragment:K0,lights_fragment_begin:j0,lights_fragment_maps:Q0,lights_fragment_end:tg,lightprobes_pars_fragment:eg,logdepthbuf_fragment:ng,logdepthbuf_pars_fragment:ig,logdepthbuf_pars_vertex:sg,logdepthbuf_vertex:rg,map_fragment:ag,map_pars_fragment:og,map_particle_fragment:lg,map_particle_pars_fragment:cg,metalnessmap_fragment:hg,metalnessmap_pars_fragment:ug,morphinstance_vertex:dg,morphcolor_vertex:fg,morphnormal_vertex:pg,morphtarget_pars_vertex:mg,morphtarget_vertex:gg,normal_fragment_begin:xg,normal_fragment_maps:_g,normal_pars_fragment:vg,normal_pars_vertex:yg,normal_vertex:Mg,normalmap_pars_fragment:bg,clearcoat_normal_fragment_begin:Sg,clearcoat_normal_fragment_maps:wg,clearcoat_pars_fragment:Eg,iridescence_pars_fragment:Tg,opaque_fragment:Ag,packing:Rg,premultiplied_alpha_fragment:Cg,project_vertex:Ig,dithering_fragment:Pg,dithering_pars_fragment:Lg,roughnessmap_fragment:Dg,roughnessmap_pars_fragment:Ng,shadowmap_pars_fragment:Ug,shadowmap_pars_vertex:Fg,shadowmap_vertex:Og,shadowmask_pars_fragment:Bg,skinbase_vertex:zg,skinning_pars_vertex:kg,skinning_vertex:Hg,skinnormal_vertex:Gg,specularmap_fragment:Vg,specularmap_pars_fragment:Wg,tonemapping_fragment:Xg,tonemapping_pars_fragment:qg,transmission_fragment:$g,transmission_pars_fragment:Yg,uv_pars_fragment:Zg,uv_pars_vertex:Jg,uv_vertex:Kg,worldpos_vertex:jg,background_vert:Qg,background_frag:tx,backgroundCube_vert:ex,backgroundCube_frag:nx,cube_vert:ix,cube_frag:sx,depth_vert:rx,depth_frag:ax,distance_vert:ox,distance_frag:lx,equirect_vert:cx,equirect_frag:hx,linedashed_vert:ux,linedashed_frag:dx,meshbasic_vert:fx,meshbasic_frag:px,meshlambert_vert:mx,meshlambert_frag:gx,meshmatcap_vert:xx,meshmatcap_frag:_x,meshnormal_vert:vx,meshnormal_frag:yx,meshphong_vert:Mx,meshphong_frag:bx,meshphysical_vert:Sx,meshphysical_frag:wx,meshtoon_vert:Ex,meshtoon_frag:Tx,points_vert:Ax,points_frag:Rx,shadow_vert:Cx,shadow_frag:Ix,sprite_vert:Px,sprite_frag:Lx},Ma=class extends xn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Xr(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new qn(5,5,5),r=new cn({name:"CubemapFromEquirect",uniforms:cs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:We,blending:as});r.uniforms.tEquirect.value=e;let a=new ue(i,r),o=e.minFilter;return e.minFilter===ui&&(e.minFilter=Ve),new tr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},Xl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new tr(1,10,null),this._boxMesh=new ue(new qn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===hi||t.mapping===Ci?(this._cubemapMaterial===null&&(this._cubemapMaterial=_f(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=xf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_f(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ql(s,t,e){return new Ma(s,{minFilter:ui,generateMipmaps:t,type:Fn,colorSpace:Ur,depthBuffer:e})}function rr(s,t,e){return new cn({name:s,uniforms:t,vertexShader:ie.cube_vert,fragmentShader:e,side:We,blending:as,depthTest:!1,depthWrite:!1})}function xf(s){return rr(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function _f(s){return rr(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Dx=256,vf=256,Nx=512,Xh=class{constructor(t){this._cubeMapGenerator=new Xl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(Hl(6/r),16),Dx),o=Math.min(2*a,vf),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ql(a,!1,!1),n.texture.minFilter=Ve);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Ux());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===hi||t.mapping===Ci?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Hl(i),vf),Nx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ql(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Ux(){return rr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var wt={common:{diffuse:{value:new Ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ht(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new Ht(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},jn={basic:{uniforms:Qe([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:Qe([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Ht(0)},envMapIntensity:{value:1}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:Qe([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Ht(0)},specular:{value:new Ht(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:Qe([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new Ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:Qe([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new Ht(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:Qe([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:Qe([wt.points,wt.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:Qe([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:Qe([wt.common,wt.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:Qe([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:Qe([wt.sprite,wt.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distance:{uniforms:Qe([wt.common,wt.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distance_vert,fragmentShader:ie.distance_frag},shadow:{uniforms:Qe([wt.lights,wt.fog,{color:{value:new Ht(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};jn.physical={uniforms:Qe([jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Kt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new Ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new Ht(0)},specularColor:{value:new Ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};var Vl={r:0,b:0,g:0},Fx=new se,zf=new Kt;zf.set(-1,0,0,0,1,0,0,0,1);function Ox(s,t,e,n,i,r){let a=new Ht(0),o=i===!0?0:1,l,c,h=null,f=0,u=null,d=new WeakMap,p=null;function x(T){let S=T.isScene===!0?T.background:null;if(S&&S.isTexture){let _=S.mapping;(_===hi||_===Ci||_===ua||_===da)&&T.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=g(T):S=t.get(S)}return S}function g(T){let S=T.background,_=d.get(T);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},d.set(T,_));let b=T.backgroundBlurriness;if(_.texture!==S||_.version!==S.pmremVersion||_.blurriness!==b){let C=S.image;if(!(C&&(S.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;p===null&&(p=new Xh(s)),_.renderTarget=p.fromTexture(S,b,_.renderTarget),_.texture!==S&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),S.addEventListener("dispose",_.onTextureDispose),_.texture=S),_.version=S.pmremVersion,_.blurriness=b}return _.renderTarget.texture}function m(T){let S=!1,_=x(T);_===null?M(a,o):_&&_.isColor&&(M(_,1),S=!0);let b=s.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(T,S){let _=x(S);_&&_.isCubeTexture?(c===void 0&&(c=new ue(new qn(1,1,1),new cn({name:"BackgroundCubeMaterial",uniforms:cs(jn.backgroundCube.uniforms),vertexShader:jn.backgroundCube.vertexShader,fragmentShader:jn.backgroundCube.fragmentShader,side:We,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,C,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Fx.makeRotationFromEuler(S.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(zf),c.material.toneMapped=ce.getTransfer(_.colorSpace)!==_e,(h!==_||f!==_.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,h=_,f=_.version,u=s.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new ue(new ln(2,2),new cn({name:"BackgroundMaterial",uniforms:cs(jn.background.uniforms),vertexShader:jn.background.vertexShader,fragmentShader:jn.background.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ce.getTransfer(_.colorSpace)!==_e,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||f!==_.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,h=_,f=_.version,u=s.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function M(T,S){T.getRGB(Vl,Nh(s)),e.buffers.color.setClear(Vl.r,Vl.g,Vl.b,S,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(T,S=1){a.set(T),o=S,M(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,M(a,o)},render:m,addToRenderList:v,dispose:y}}function Bx(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null),r=i,a=!1;function o(I,F,L,O,G){let z=!1,H=f(I,O,L,F);r!==H&&(r=H,c(r.object)),z=d(I,O,L,G),z&&p(I,O,L,G),G!==null&&t.update(G,s.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,y(I,F,L,O),G!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return s.createVertexArray()}function c(I){return s.bindVertexArray(I)}function h(I){return s.deleteVertexArray(I)}function f(I,F,L,O){let G=O.wireframe===!0,z=n[F.id];z===void 0&&(z={},n[F.id]=z);let H=I.isInstancedMesh===!0?I.id:0,Z=z[H];Z===void 0&&(Z={},z[H]=Z);let V=Z[L.id];V===void 0&&(V={},Z[L.id]=V);let tt=V[G];return tt===void 0&&(tt=u(l()),V[G]=tt),tt}function u(I){let F=[],L=[],O=[];for(let G=0;G<e;G++)F[G]=0,L[G]=0,O[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:L,attributeDivisors:O,object:I,attributes:{},index:null}}function d(I,F,L,O){let G=r.attributes,z=F.attributes,H=0,Z=L.getAttributes();for(let V in Z)if(Z[V].location>=0){let ot=G[V],ht=z[V];if(ht===void 0&&(V==="instanceMatrix"&&I.instanceMatrix&&(ht=I.instanceMatrix),V==="instanceColor"&&I.instanceColor&&(ht=I.instanceColor)),ot===void 0||ot.attribute!==ht||ht&&ot.data!==ht.data)return!0;H++}return r.attributesNum!==H||r.index!==O}function p(I,F,L,O){let G={},z=F.attributes,H=0,Z=L.getAttributes();for(let V in Z)if(Z[V].location>=0){let ot=z[V];ot===void 0&&(V==="instanceMatrix"&&I.instanceMatrix&&(ot=I.instanceMatrix),V==="instanceColor"&&I.instanceColor&&(ot=I.instanceColor));let ht={};ht.attribute=ot,ot&&ot.data&&(ht.data=ot.data),G[V]=ht,H++}r.attributes=G,r.attributesNum=H,r.index=O}function x(){let I=r.newAttributes;for(let F=0,L=I.length;F<L;F++)I[F]=0}function g(I){m(I,0)}function m(I,F){let L=r.newAttributes,O=r.enabledAttributes,G=r.attributeDivisors;L[I]=1,O[I]===0&&(s.enableVertexAttribArray(I),O[I]=1),G[I]!==F&&(s.vertexAttribDivisor(I,F),G[I]=F)}function v(){let I=r.newAttributes,F=r.enabledAttributes;for(let L=0,O=F.length;L<O;L++)F[L]!==I[L]&&(s.disableVertexAttribArray(L),F[L]=0)}function M(I,F,L,O,G,z,H){H===!0?s.vertexAttribIPointer(I,F,L,G,z):s.vertexAttribPointer(I,F,L,O,G,z)}function y(I,F,L,O){x();let G=O.attributes,z=L.getAttributes(),H=F.defaultAttributeValues;for(let Z in z){let V=z[Z];if(V.location>=0){let tt=G[Z];if(tt===void 0&&(Z==="instanceMatrix"&&I.instanceMatrix&&(tt=I.instanceMatrix),Z==="instanceColor"&&I.instanceColor&&(tt=I.instanceColor)),tt!==void 0){let ot=tt.normalized,ht=tt.itemSize,zt=t.get(tt);if(zt===void 0)continue;let J=zt.buffer,pt=zt.type,Tt=zt.bytesPerElement,Bt=pt===s.INT||pt===s.UNSIGNED_INT||tt.gpuType===il;if(tt.isInterleavedBufferAttribute){let xt=tt.data,Ut=xt.isInterleavedBuffer===!0?xt.stride:xt.itemSize,pe=tt.offset;if(xt.isInstancedInterleavedBuffer||xt.isInstancedBufferAttribute){for(let Vt=0;Vt<V.locationSize;Vt++)m(V.location+Vt,xt.meshPerAttribute);I.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let Vt=0;Vt<V.locationSize;Vt++)g(V.location+Vt);s.bindBuffer(s.ARRAY_BUFFER,J);for(let Vt=0;Vt<V.locationSize;Vt++)M(V.location+Vt,ht/V.locationSize,pt,ot,Ut*Tt,(pe+ht/V.locationSize*Vt)*Tt,Bt)}else{if(tt.isInstancedBufferAttribute){for(let xt=0;xt<V.locationSize;xt++)m(V.location+xt,tt.meshPerAttribute);I.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let xt=0;xt<V.locationSize;xt++)g(V.location+xt);s.bindBuffer(s.ARRAY_BUFFER,J);for(let xt=0;xt<V.locationSize;xt++)M(V.location+xt,ht/V.locationSize,pt,ot,ht*Tt,ht/V.locationSize*xt*Tt,Bt)}}else if(H!==void 0){let ot=H[Z];if(ot!==void 0)switch(ot.length){case 2:s.vertexAttrib2fv(V.location,ot);break;case 3:s.vertexAttrib3fv(V.location,ot);break;case 4:s.vertexAttrib4fv(V.location,ot);break;default:s.vertexAttrib1fv(V.location,ot)}}}}v()}function T(){C();for(let I in n){let F=n[I];for(let L in F){let O=F[L];for(let G in O){let z=O[G];for(let H in z)h(z[H].object),delete z[H];delete O[G]}}delete n[I]}}function S(I){if(n[I.id]===void 0)return;let F=n[I.id];for(let L in F){let O=F[L];for(let G in O){let z=O[G];for(let H in z)h(z[H].object),delete z[H];delete O[G]}}delete n[I.id]}function _(I){for(let F in n){let L=n[F];for(let O in L){let G=L[O];if(G[I.id]===void 0)continue;let z=G[I.id];for(let H in z)h(z[H].object),delete z[H];delete G[I.id]}}}function b(I){for(let F in n){let L=n[F],O=I.isInstancedMesh===!0?I.id:0,G=L[O];if(G!==void 0){for(let z in G){let H=G[z];for(let Z in H)h(H[Z].object),delete H[Z];delete G[z]}delete L[O],Object.keys(L).length===0&&delete n[F]}}}function C(){A(),a=!0,r!==i&&(r=i,c(r.object))}function A(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:C,resetDefaultState:A,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function zx(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];e.update(u,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function kx(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(_){return!(_!==On&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let b=_===Fn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==hn&&_!==rn&&!b&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(qt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&qt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=s.getParameter(s.MAX_SAMPLES),S=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:y,maxSamples:T,samples:S}}function Hx(s){let t=this,e=null,n=0,i=!1,r=!1,a=new Dn,o=new Kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||i;return i=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,x=f.clipIntersection,g=f.clipShadows,m=s.get(f);if(!i||p===null||p.length===0||r&&!g)r?h(null):c();else{let v=r?0:n,M=v*4,y=m.clippingState||null;l.value=y,y=h(p,u,M,d);for(let T=0;T!==M;++T)y[T]=e[T];m.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,p){let x=f!==null?f.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=d+x*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let M=0,y=d;M!==x;++M,y+=4)a.copy(f[M]).applyMatrix4(v,o),a.normal.toArray(g,y),g[y+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}var yf=256,Gx=3,Vx=20,kf=256,Hf=16,Wx=3,Xx=new P,qx=new Ht,Li=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Xl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:a=256,position:o=Xx}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(qx));let g=new tr(n,i,h);return g.position.copy(o),g.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(yf,Hl(t))}_fromTexture(t,e){t.mapping===hi||t.mapping===Ci?this._setSize(t.image.length===0?yf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=ql(t,!1,!1),n=Math.log2(t)-Gx;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ql(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=$x(),this._integrationMaterial=Yx());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Hf);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-Wx)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(kf*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Zx());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function $x(){return rr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${kf}u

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
	`)}function Yx(){return rr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Hf}},`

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
	`)}function Zx(){return rr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Vx}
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
	`)}function Jx(s){let t=new WeakMap,e=new WeakMap,n=null;function i(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===ua||d===da)if(t.has(u)){let p=t.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let x=new Ma(p.height);return x.fromEquirectangularTexture(s,u),t.set(u,x),u.addEventListener("dispose",c),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,p=d===ua||d===da,x=d===hi||d===Ci;if(p||x){let g=e.get(u),m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new Li(s)),g=p?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let v=u.image;return p&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new Li(s)),g=p?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,d){return d===ua?u.mapping=hi:d===da&&(u.mapping=Ci),u}function l(u){let d=0,p=6;for(let x=0;x<p;x++)u[x]!==void 0&&d++;return d===p}function c(u){let d=u.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:f}}function Kx(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&En("WebGLRenderer: "+n+" extension not supported."),i}}}function jx(s,t,e,n){let i={},r=new WeakMap,a=new FinalizationRegistry(p=>delete i[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete i[p.id],a.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return i[x.id]!==void 0||(x.addEventListener("dispose",o),i[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let g in x)t.update(x[g],s.ARRAY_BUFFER)}function f(p){let x=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let v=x!==null?x.count:g.count-1,M=g.count>=65535?Ws:Vs,y=new M(Math.ceil(v/3)*6,1),T=y.array;if(x!==null){let _=x.array;m=x.version;for(let b=0,C=0;b<v;b+=3){let A=_[b+0],I=_[b+1],F=_[b+2];T[C++]=A,T[C++]=I,T[C++]=I,T[C++]=F,T[C++]=F,T[C++]=A}}else{m=g.version;for(let _=0,b=0;_<v;_+=3){let C=_+0,A=_+1,I=_+2;T[b++]=C,T[b++]=A,T[b++]=A,T[b++]=I,T[b++]=I,T[b++]=C}}y.version=m;let S=r.get(p);S&&t.remove(S),r.set(p,y)}function u(p){let x=r.get(p);if(x){let g=p.index;g!==null&&x.version<g.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in i){let x=i[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function Qx(s,t,e){let n;function i(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){s.drawElements(n,u,r,f*a),e.update(u,n,1)}function c(f,u,d){d!==0&&(s.drawElementsInstanced(n,u,r,f*a,d),e.update(u,n,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let x=0;for(let g=0;g<d;g++)x+=u[g];e.update(x,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function t_(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:Xt("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function e_(s,t,e){let n=new WeakMap,i=new ve;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let C=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",C)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],M=0;d===!0&&(M=1),p===!0&&(M=2),x===!0&&(M=3);let y=o.attributes.position.count*M,T=1;y>t.maxTextureSize&&(T=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let S=new Float32Array(y*T*4*f),_=new zr(S,y,T,f);_.type=rn,_.needsUpdate=!0;let b=M*4;for(let A=0;A<f;A++){let I=g[A],F=m[A],L=v[A],O=y*T*4*A;for(let G=0;G<I.count;G++){let z=G*b;d===!0&&(i.fromBufferAttribute(I,G),S[O+z+0]=i.x,S[O+z+1]=i.y,S[O+z+2]=i.z,S[O+z+3]=0),p===!0&&(i.fromBufferAttribute(F,G),S[O+z+4]=i.x,S[O+z+5]=i.y,S[O+z+6]=i.z,S[O+z+7]=0),x===!0&&(i.fromBufferAttribute(L,G),S[O+z+8]=i.x,S[O+z+9]=i.y,S[O+z+10]=i.z,S[O+z+11]=L.itemSize===4?i.w:1)}}u={count:f,texture:_,size:new at(y,T)},n.set(o,u),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function n_(s,t,e,n,i){let r=new WeakMap;function a(c){let h=i.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var i_={[ph]:"LINEAR_TONE_MAPPING",[mh]:"REINHARD_TONE_MAPPING",[gh]:"CINEON_TONE_MAPPING",[ha]:"ACES_FILMIC_TONE_MAPPING",[_h]:"AGX_TONE_MAPPING",[vh]:"NEUTRAL_TONE_MAPPING",[xh]:"CUSTOM_TONE_MAPPING"};function s_(s,t,e,n,i,r){let a=new xn(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new me;h.setAttribute("position",new Jt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Jt([0,2,0,0,2,0],2));let f=new zo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ue(h,f),d=new ca(-1,1,1,-1,0,1),p=null,x=null,g=!1,m,v=null,M=[],y=!1,T=performance.now();this.setSize=function(S,_){a.setSize(S,_),o!==null&&o.setSize(S,_),l!==null&&l.setSize(S,_);for(let b=0;b<M.length;b++){let C=M[b];C.setSize&&C.setSize(S,_)}},this.setEffects=function(S){M=S,y=M.length>0&&M[0].isRenderPass===!0;let _=a.width,b=a.height;M.length>0&&o===null&&(o=new xn(_,b,{type:Fn,depthBuffer:!1,stencilBuffer:!1}),l=new xn(_,b,{type:Fn,depthBuffer:!1,stencilBuffer:!1}));let C=i===!0&&M.some(A=>A.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new ci(_,b),r===!0&&(c.format=Jn,c.type=ls)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let A=0;A<M.length;A++){let I=M[A];I.setSize&&I.setSize(_,b),C&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(S,_){if(g||S.toneMapping===Zn&&M.length===0)return!1;if(v=_,_!==null){let b=_.width,C=_.height;(a.width!==b||a.height!==C)&&this.setSize(b,C)}return y===!1&&S.setRenderTarget(a),m=S.toneMapping,S.toneMapping=Zn,!0},this.hasRenderPass=function(){return y},this.end=function(S){S.toneMapping=m,g=!0;let _=performance.now(),b=(_-T)/1e3;T=_;let C=a,A=o;for(let I=0;I<M.length;I++){let F=M[I];F.enabled!==!1&&(F.render(S,A,C,b),F.needsSwap!==!1&&(C=A,A=A===o?l:o))}if(p!==S.outputColorSpace||x!==S.toneMapping){p=S.outputColorSpace,x=S.toneMapping,f.defines={},ce.getTransfer(p)===_e&&(f.defines.SRGB_TRANSFER="");let I=i_[x];I&&(f.defines[I]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=C.texture,S.setRenderTarget(v),S.render(u,d),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var Gf=new sn,Vf=new ci(1,1),Wf=new $r(1),Xf=new zr,qf=new Ro,$f=new Xr,Mf=[],bf=[],Sf=new Float32Array(16),wf=new Float32Array(9),Ef=new Float32Array(4);function ar(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Mf[i];if(r===void 0&&(r=new Float32Array(i),Mf[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Be(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function ze(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Yl(s,t){let e=bf[t];e===void 0&&(e=new Int32Array(t),bf[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function r_(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function a_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;s.uniform2fv(this.addr,t),ze(e,t)}}function o_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Be(e,t))return;s.uniform3fv(this.addr,t),ze(e,t)}}function l_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;s.uniform4fv(this.addr,t),ze(e,t)}}function c_(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),ze(e,t)}else{if(Be(e,n))return;Ef.set(n),s.uniformMatrix2fv(this.addr,!1,Ef),ze(e,n)}}function h_(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),ze(e,t)}else{if(Be(e,n))return;wf.set(n),s.uniformMatrix3fv(this.addr,!1,wf),ze(e,n)}}function u_(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),ze(e,t)}else{if(Be(e,n))return;Sf.set(n),s.uniformMatrix4fv(this.addr,!1,Sf),ze(e,n)}}function d_(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function f_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;s.uniform2iv(this.addr,t),ze(e,t)}}function p_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;s.uniform3iv(this.addr,t),ze(e,t)}}function m_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;s.uniform4iv(this.addr,t),ze(e,t)}}function g_(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function x_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;s.uniform2uiv(this.addr,t),ze(e,t)}}function __(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;s.uniform3uiv(this.addr,t),ze(e,t)}}function v_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;s.uniform4uiv(this.addr,t),ze(e,t)}}function Zl(s){return s.version===0&&(s.compareFunction=Ih,s.needsUpdate=!0),s}function y_(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=Zl(Vf):r=Gf,e.setTexture2D(t||r,i)}function M_(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||qf,i)}function b_(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Zl(Wf):r=$f,e.setTextureCube(t||r,i)}function S_(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Xf,i)}function w_(s){switch(s){case 5126:return r_;case 35664:return a_;case 35665:return o_;case 35666:return l_;case 35674:return c_;case 35675:return h_;case 35676:return u_;case 5124:case 35670:return d_;case 35667:case 35671:return f_;case 35668:case 35672:return p_;case 35669:case 35673:return m_;case 5125:return g_;case 36294:return x_;case 36295:return __;case 36296:return v_;case 35678:case 36198:case 36298:case 36306:case 35682:return y_;case 35679:case 36299:case 36307:return M_;case 35680:case 36300:case 36308:case 36293:return b_;case 36289:case 36303:case 36311:case 36292:return S_}}function E_(s,t){s.uniform1fv(this.addr,t)}function T_(s,t){let e=ar(t,this.size,2);s.uniform2fv(this.addr,e)}function A_(s,t){let e=ar(t,this.size,3);s.uniform3fv(this.addr,e)}function R_(s,t){let e=ar(t,this.size,4);s.uniform4fv(this.addr,e)}function C_(s,t){let e=ar(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function I_(s,t){let e=ar(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function P_(s,t){let e=ar(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function L_(s,t){s.uniform1iv(this.addr,t)}function D_(s,t){s.uniform2iv(this.addr,t)}function N_(s,t){s.uniform3iv(this.addr,t)}function U_(s,t){s.uniform4iv(this.addr,t)}function F_(s,t){s.uniform1uiv(this.addr,t)}function O_(s,t){s.uniform2uiv(this.addr,t)}function B_(s,t){s.uniform3uiv(this.addr,t)}function z_(s,t){s.uniform4uiv(this.addr,t)}function k_(s,t,e){let n=this.cache,i=t.length,r=Yl(e,i);Be(n,r)||(s.uniform1iv(this.addr,r),ze(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=Zl(Vf):a=Gf;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,r[o])}function H_(s,t,e){let n=this.cache,i=t.length,r=Yl(e,i);Be(n,r)||(s.uniform1iv(this.addr,r),ze(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||qf,r[a])}function G_(s,t,e){let n=this.cache,i=t.length,r=Yl(e,i);Be(n,r)||(s.uniform1iv(this.addr,r),ze(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Zl(Wf):a=$f;for(let o=0;o!==i;++o)e.setTextureCube(t[o]||a,r[o])}function V_(s,t,e){let n=this.cache,i=t.length,r=Yl(e,i);Be(n,r)||(s.uniform1iv(this.addr,r),ze(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||Xf,r[a])}function W_(s){switch(s){case 5126:return E_;case 35664:return T_;case 35665:return A_;case 35666:return R_;case 35674:return C_;case 35675:return I_;case 35676:return P_;case 5124:case 35670:return L_;case 35667:case 35671:return D_;case 35668:case 35672:return N_;case 35669:case 35673:return U_;case 5125:return F_;case 36294:return O_;case 36295:return B_;case 36296:return z_;case 35678:case 36198:case 36298:case 36306:case 35682:return k_;case 35679:case 36299:case 36307:return H_;case 35680:case 36300:case 36308:case 36293:return G_;case 36289:case 36303:case 36311:case 36292:return V_}}var qh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=w_(e.type)}},$h=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=W_(e.type)}},Yh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},Vh=/(\w+)(\])?(\[|\.)?/g;function Tf(s,t){s.seq.push(t),s.map[t.id]=t}function X_(s,t,e){let n=s.name,i=n.length;for(Vh.lastIndex=0;;){let r=Vh.exec(n),a=Vh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Tf(e,c===void 0?new qh(o,s,t):new $h(o,s,t));break}else{let f=e.map[o];f===void 0&&(f=new Yh(o),Tf(e,f)),e=f}}}var sr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);X_(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function Af(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var q_=37297,$_=0;function Y_(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Rf=new Kt;function Z_(s){ce._getMatrix(Rf,ce.workingColorSpace,s);let t=`mat3( ${Rf.elements.map(e=>e.toFixed(4))} )`;switch(ce.getTransfer(s)){case Fr:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return qt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Cf(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Y_(s.getShaderSource(t),o)}else return r}function J_(s,t){let e=Z_(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var K_={[ph]:"Linear",[mh]:"Reinhard",[gh]:"Cineon",[ha]:"ACESFilmic",[_h]:"AgX",[vh]:"Neutral",[xh]:"Custom"};function j_(s,t){let e=K_[t];return e===void 0?(qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Wl=new P;function Q_(){ce.getLuminanceCoefficients(Wl);let s=Wl.x.toFixed(4),t=Wl.y.toFixed(4),e=Wl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function tv(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ya).join(`
`)}function ev(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function nv(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function ya(s){return s!==""}function If(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Pf(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var iv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zh(s){return s.replace(iv,sv)}function sv(s,t){let e=ie[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Zh(e)}var rv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Lf(s){return s.replace(rv,av)}function av(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Df(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var ov={[rs]:"SHADOWMAP_TYPE_PCF",[er]:"SHADOWMAP_TYPE_VSM"};function lv(s){return ov[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var cv={[Ci]:"ENVMAP_MODE_REFRACTION"};function hv(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":cv[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var uv={[fh]:"ENVMAP_BLENDING_MULTIPLY",[Wd]:"ENVMAP_BLENDING_MIX",[Xd]:"ENVMAP_BLENDING_ADD"};function dv(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":uv[s.combine]||"ENVMAP_BLENDING_NONE"}function fv(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=lv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=hv(e),f=dv(e),u=tv(e),d=ev(r),p=i.createProgram(),x,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ya).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ya).join(`
`),g.length>0&&(g+=`
`)):(x=[Df(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ya).join(`
`),g=[Df(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Zn?"#define TONE_MAPPING":"",e.toneMapping!==Zn?ie.tonemapping_pars_fragment:"",e.toneMapping!==Zn?j_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,J_("linearToOutputTexel",e.outputColorSpace),Q_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ya).join(`
`)),a=Zh(a),a=If(a,e),a=Pf(a,e),o=Zh(o),o=If(o,e),o=Pf(o,e),a=Lf(a),o=Lf(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",e.glslVersion===Lh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Lh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=m+x+a,M=m+g+o,y=Af(i,i.VERTEX_SHADER,v),T=Af(i,i.FRAGMENT_SHADER,M);i.attachShader(p,y),i.attachShader(p,T),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function S(A){if(s.debug.checkShaderErrors){let I=i.getProgramInfoLog(p)||"",F=i.getShaderInfoLog(y)||"",L=i.getShaderInfoLog(T)||"",O=I.trim(),G=F.trim(),z=L.trim(),H=!0,Z=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(H=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,y,T);else{let V=Cf(i,y,"vertex"),tt=Cf(i,T,"fragment");Xt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+O+`
`+V+`
`+tt)}else O!==""?qt("WebGLProgram: Program Info Log:",O):(G===""||z==="")&&(Z=!1);Z&&(A.diagnostics={runnable:H,programLog:O,vertexShader:{log:G,prefix:x},fragmentShader:{log:z,prefix:g}})}i.deleteShader(y),i.deleteShader(T),_=new sr(i,p),b=nv(i,p)}let _;this.getUniforms=function(){return _===void 0&&S(this),_};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=i.getProgramParameter(p,q_)),C},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=$_++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=T,this}var pv=0,Jh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Kh(t),e.set(t,n)),n}},Kh=class{constructor(t){this.id=pv++,this.code=t,this.usedTimes=0}};function mv(s){return s===Ii||s===xa||s===_a}function gv(s,t,e,n,i,r){let a=new kr,o=new Jh,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,b,C,A,I,F){let L=A.fog,O=I.geometry,G=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?A.environment:null,z=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,H=t.get(_.envMap||G,z),Z=u[_.type],V=n.precision;_.precision!==null&&(V=n.getMaxPrecision(_.precision),V!==_.precision&&qt("WebGLProgram.getParameters:",_.precision,"not supported, using",V,"instead."));let tt=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ot=tt!==void 0?tt.length:0,ht=0;O.morphAttributes.position!==void 0&&(ht=1),O.morphAttributes.normal!==void 0&&(ht=2),O.morphAttributes.color!==void 0&&(ht=3);let zt,J,pt,Tt;if(Z){let St=jn[Z];zt=St.vertexShader,J=St.fragmentShader}else{zt=_.vertexShader,J=_.fragmentShader;let St=o.getVertexShaderStage(_),ee=o.getFragmentShaderStage(_);o.update(_,St,ee),pt=St.id,Tt=ee.id}let Bt=s.getRenderTarget(),xt=s.state.buffers.depth.getReversed(),Ut=I.isInstancedMesh===!0,pe=I.isBatchedMesh===!0,Vt=!!_.map,jt=!!_.matcap,oe=!!H,nt=oe&&H.isPMREMTexture===!0,ft=!!_.aoMap,ut=!!_.lightMap,At=!!_.bumpMap&&_.wireframe===!1,k=!!_.normalMap,U=!!_.displacementMap,$=!!_.emissiveMap,lt=!!_.metalnessMap,Rt=!!_.roughnessMap,Pt=_.anisotropy>0,N=_.clearcoat>0,Qt=_.diffuseRoughness>0,Yt=_.dispersion>0,de=_.retroreflectivity>0,ct=_.iridescence>0,ye=_.sheen>0,kt=_.transmission>0,Wt=Pt&&!!_.anisotropyMap,R=N&&!!_.clearcoatMap,w=N&&!!_.clearcoatNormalMap,W=N&&!!_.clearcoatRoughnessMap,it=Qt&&!!_.diffuseRoughnessMap,et=ct&&!!_.iridescenceMap,mt=ct&&!!_.iridescenceThicknessMap,_t=ye&&!!_.sheenColorMap,j=ye&&!!_.sheenRoughnessMap,Q=!!_.specularMap,gt=!!_.specularColorMap,It=!!_.specularIntensityMap,D=kt&&!!_.transmissionMap,K=kt&&!!_.thicknessMap,st=!!_.gradientMap,dt=!!_.alphaMap,Mt=_.alphaTest>0,bt=!!_.alphaHash,$t=!!_.extensions,rt=Zn;_.toneMapped&&(Bt===null||Bt.isXRRenderTarget===!0)&&(rt=s.toneMapping);let te=nt?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Ft={shaderID:Z,shaderType:_.type,shaderName:_.name,vertexShader:zt,fragmentShader:J,defines:_.defines,customVertexShaderID:pt,customFragmentShaderID:Tt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:V,batching:pe,batchingColor:pe&&I._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&I.instanceColor!==null,instancingMorph:Ut&&I.morphTexture!==null,outputColorSpace:Bt===null?s.outputColorSpace:Bt.isXRRenderTarget===!0?Bt.texture.colorSpace:ce.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Vt,matcap:jt,envMap:oe,envMapMode:oe&&H.mapping,envMapPMREM:nt,envMapMaxLod:nt?te.length-1:null,envMapSize:nt?te[0].width:null,aoMap:ft,lightMap:ut,bumpMap:At,normalMap:k,displacementMap:U,emissiveMap:$,normalMapObjectSpace:k&&_.normalMapType===Yd,normalMapTangentSpace:k&&_.normalMapType===kl,packedNormalMap:k&&_.normalMapType===kl&&mv(_.normalMap.format),metalnessMap:lt,roughnessMap:Rt,anisotropy:Pt,anisotropyMap:Wt,clearcoat:N,clearcoatMap:R,clearcoatNormalMap:w,clearcoatRoughnessMap:W,diffuseRoughness:Qt,diffuseRoughnessMap:it,dispersion:Yt,retroreflection:de,iridescence:ct,iridescenceMap:et,iridescenceThicknessMap:mt,sheen:ye,sheenColorMap:_t,sheenRoughnessMap:j,specularMap:Q,specularColorMap:gt,specularIntensityMap:It,transmission:kt,transmissionMap:D,thicknessMap:K,gradientMap:st,opaque:_.transparent===!1&&_.blending===nr&&_.alphaToCoverage===!1,alphaMap:dt,alphaTest:Mt,alphaHash:bt,combine:_.combine,mapUv:Vt&&d(_.map.channel),aoMapUv:ft&&d(_.aoMap.channel),lightMapUv:ut&&d(_.lightMap.channel),bumpMapUv:At&&d(_.bumpMap.channel),normalMapUv:k&&d(_.normalMap.channel),displacementMapUv:U&&d(_.displacementMap.channel),emissiveMapUv:$&&d(_.emissiveMap.channel),metalnessMapUv:lt&&d(_.metalnessMap.channel),roughnessMapUv:Rt&&d(_.roughnessMap.channel),anisotropyMapUv:Wt&&d(_.anisotropyMap.channel),clearcoatMapUv:R&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:w&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:it&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:et&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:_t&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:j&&d(_.sheenRoughnessMap.channel),specularMapUv:Q&&d(_.specularMap.channel),specularColorMapUv:gt&&d(_.specularColorMap.channel),specularIntensityMapUv:It&&d(_.specularIntensityMap.channel),transmissionMapUv:D&&d(_.transmissionMap.channel),thicknessMapUv:K&&d(_.thicknessMap.channel),alphaMapUv:dt&&d(_.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(k||Pt),vertexNormals:!!O.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!O.attributes.uv&&(Vt||dt),fog:!!L,useFog:_.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||O.attributes.normal===void 0&&k===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:xt,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ot,morphTextureStride:ht,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(St=>St.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:rt,decodeVideoTexture:Vt&&_.map.isVideoTexture===!0&&ce.getTransfer(_.map.colorSpace)===_e,decodeVideoTextureEmissive:$&&_.emissiveMap.isVideoTexture===!0&&ce.getTransfer(_.emissiveMap.colorSpace)===_e,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ie,flipSided:_.side===We,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:$t&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&_.extensions.multiDraw===!0||pe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ft.vertexUv1s=l.has(1),Ft.vertexUv2s=l.has(2),Ft.vertexUv3s=l.has(3),l.clear(),Ft}function x(_){let b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(let C in _.defines)b.push(C),b.push(_.defines[C]);return _.isRawShaderMaterial===!1&&(g(b,_),m(b,_)),b.push(_.customProgramCacheKey),b.join()}function g(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function m(_,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){let b=u[_.type],C;if(b){let A=jn[b];C=pf.clone(A.uniforms)}else C=_.uniforms;return C}function M(_,b){let C=h.get(b);return C!==void 0?++C.usedTimes:(C=new fv(s,b,_,i),c.push(C),h.set(b,C)),C}function y(_){if(--_.usedTimes===0){let b=c.indexOf(_);c[b]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function T(_){o.remove(_)}function S(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:v,acquireProgram:M,releaseProgram:y,releaseShaderCache:T,programs:c,dispose:S}}function xv(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function _v(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Nf(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Uf(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,p,x,g,m){let v=s[t];return v===void 0?(v={id:u.id,object:u,geometry:d,material:p,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:g,group:m},s[t]=v):(v.id=u.id,v.object=u,v.geometry=d,v.material=p,v.materialVariant=a(u),v.groupOrder=x,v.renderOrder=u.renderOrder,v.z=g,v.group=m),t++,v}function l(u,d,p,x,g,m,v){v.reversedDepth===!0&&(g=-g);let M=o(u,d,p,x,g,m);p.transmission>0?n.push(M):p.transparent===!0?i.push(M):e.push(M)}function c(u,d,p,x,g,m){let v=o(u,d,p,x,g,m);p.transmission>0?n.unshift(v):p.transparent===!0?i.unshift(v):e.unshift(v)}function h(u,d){e.length>1&&e.sort(u||_v),n.length>1&&n.sort(d||Nf),i.length>1&&i.sort(d||Nf)}function f(){for(let u=t,d=s.length;u<d;u++){let p=s[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:f,sort:h}}function vv(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new Uf,s.set(n,[a])):i>=r.length?(a=new Uf,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function yv(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new P,color:new Ht};break;case"SpotLight":e={position:new P,direction:new P,color:new Ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new Ht,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new Ht,groundColor:new Ht};break;case"RectAreaLight":e={color:new Ht,position:new P,halfWidth:new P,halfHeight:new P};break}return s[t.id]=e,e}}}function Mv(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var bv=0;function Sv(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function wv(s){let t=new yv,e=Mv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new P,r=new se,a=new se;function o(c){let h=0,f=0,u=0,d=0,p=0,x=0,g=0,m=0,v=0,M=0,y=0,T=0,S=0,_=0,b=0,C=0;c.sort(Sv);for(let I=0,F=c.length;I<F;I++){let L=c[I],O=L.color,G=L.intensity,z=L.distance,H=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Ii?H=L.shadow.map.texture:H=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=O.r*G,f+=O.g*G,u+=O.b*G;else if(L.isSunLight){let Z=t.get(L);if(Z.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let V=L.shadow,tt=e.get(L);tt.shadowIntensity=V.intensity,tt.shadowBias=V.bias,tt.shadowNormalBias=V.normalBias,tt.shadowRadius=V.radius,tt.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[p]=tt,n.sunShadowMap[p]=H;let ot=V.getViewportCount();for(let ht=0;ht<ot;ht++)n.sunShadowMatrix[x+ht]=V.getMatrix(ht),n.sunShadowCascade[x+ht]=V._cascadeData[ht];x+=ot,p++}n.sun[d]=Z,d++}else if(L.isDirectionalLight){let Z=t.get(L);if(Z.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let V=L.shadow,tt=e.get(L);tt.shadowIntensity=V.intensity,tt.shadowBias=V.bias,tt.shadowNormalBias=V.normalBias,tt.shadowRadius=V.radius,tt.shadowMapSize=V.mapSize,n.directionalShadow[g]=tt,n.directionalShadowMap[g]=H,n.directionalShadowMatrix[g]=L.shadow.matrix,T++}n.directional[g]=Z,g++}else if(L.isSpotLight){let Z=t.get(L);Z.position.setFromMatrixPosition(L.matrixWorld),Z.color.copy(O).multiplyScalar(G),Z.distance=z,Z.coneCos=Math.cos(L.angle),Z.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Z.decay=L.decay,n.spot[v]=Z;let V=L.shadow;if(L.map&&(n.spotLightMap[b]=L.map,b++,V.updateMatrices(L),L.castShadow&&C++),n.spotLightMatrix[v]=V.matrix,L.castShadow){let tt=e.get(L);tt.shadowIntensity=V.intensity,tt.shadowBias=V.bias,tt.shadowNormalBias=V.normalBias,tt.shadowRadius=V.radius,tt.shadowMapSize=V.mapSize,n.spotShadow[v]=tt,n.spotShadowMap[v]=H,_++}v++}else if(L.isRectAreaLight){let Z=t.get(L);Z.color.copy(O).multiplyScalar(G),Z.halfWidth.set(L.width*.5,0,0),Z.halfHeight.set(0,L.height*.5,0),n.rectArea[M]=Z,M++}else if(L.isPointLight){let Z=t.get(L);if(Z.color.copy(L.color).multiplyScalar(L.intensity),Z.distance=L.distance,Z.decay=L.decay,L.castShadow){let V=L.shadow,tt=e.get(L);tt.shadowIntensity=V.intensity,tt.shadowBias=V.bias,tt.shadowNormalBias=V.normalBias,tt.shadowRadius=V.radius,tt.shadowMapSize=V.mapSize,tt.shadowCameraNear=V.camera.near,tt.shadowCameraFar=V.camera.far,n.pointShadow[m]=tt,n.pointShadowMap[m]=H,n.pointShadowMatrix[m]=L.shadow.matrix,S++}n.point[m]=Z,m++}else if(L.isHemisphereLight){let Z=t.get(L);Z.skyColor.copy(L.color).multiplyScalar(G),Z.groundColor.copy(L.groundColor).multiplyScalar(G),n.hemi[y]=Z,y++}}M>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=wt.LTC_FLOAT_1,n.rectAreaLTC2=wt.LTC_FLOAT_2):(n.rectAreaLTC1=wt.LTC_HALF_1,n.rectAreaLTC2=wt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let A=n.hash;(A.sunLength!==d||A.directionalLength!==g||A.pointLength!==m||A.spotLength!==v||A.rectAreaLength!==M||A.hemiLength!==y||A.numSunShadows!==p||A.numDirectionalShadows!==T||A.numPointShadows!==S||A.numSpotShadows!==_||A.numSpotMaps!==b)&&(n.sun.length=d,n.directional.length=g,n.spot.length=v,n.rectArea.length=M,n.point.length=m,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+b-C,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=C,A.sunLength=d,A.directionalLength=g,A.pointLength=m,A.spotLength=v,A.rectAreaLength=M,A.hemiLength=y,A.numSunShadows=p,A.numDirectionalShadows=T,A.numPointShadows=S,A.numSpotShadows=_,A.numSpotMaps=b,n.version=bv++)}function l(c,h){let f=0,u=0,d=0,p=0,x=0,g=0,m=h.matrixWorldInverse;for(let v=0,M=c.length;v<M;v++){let y=c[v];if(y.isSunLight){let T=n.sun[f];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(m),f++}else if(y.isDirectionalLight){let T=n.directional[u];T.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(m),u++}else if(y.isSpotLight){let T=n.spot[p];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(m),p++}else if(y.isRectAreaLight){let T=n.rectArea[x];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),T.halfWidth.set(y.width*.5,0,0),T.halfHeight.set(0,y.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){let T=n.point[d];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){let T=n.hemi[g];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function Ff(s){let t=new wv(s),e=[],n=[],i=[];function r(f){h.camera=f,e.length=0,n.length=0,i.length=0}function a(f){f.isLightProbeGrid?i.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),i.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Ev(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),o;return a===void 0?(o=new Ff(s),t.set(i,[o])):r>=a.length?(o=new Ff(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Tv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Av=`uniform sampler2D shadow_pass;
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
}`,Rv=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],Cv=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],Of=new se,va=new P,Wh=new P;function Iv(s,t,e){let n=new Si,i=new at,r=new at,a=new ve,o=new ko,l=new Ho,c={},h=e.maxTextureSize,f={[Yn]:We,[We]:Yn,[Ie]:Ie},u=new cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:Tv,fragmentShader:Av}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new me;p.setAttribute("position",new Te(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ue(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rs;let m=this.type;this.render=function(S,_,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===Ed&&(qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=rs);let C=s.getRenderTarget(),A=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),F=s.state;F.setBlending(as),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let L=m!==this.type;L&&_.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(G=>G.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,G=S.length;O<G;O++){let z=S[O],H=z.shadow;if(H===void 0){qt("WebGLShadowMap:",z,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;i.copy(H.mapSize);let Z=H.getFrameExtents();i.multiply(Z),r.copy(H.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/Z.x),i.x=r.x*Z.x,H.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/Z.y),i.y=r.y*Z.y,H.mapSize.y=r.y));let V=s.state.buffers.depth.getReversed();if(H.camera._reversedDepth=V,H.map===null||L===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===er){if(z.isPointLight){qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new xn(i.x,i.y,{format:Ii,type:Fn,minFilter:Ve,magFilter:Ve,generateMipmaps:!1}),H.map.texture.name=z.name+".shadowMap",H.map.depthTexture=new ci(i.x,i.y,rn),H.map.depthTexture.name=z.name+".shadowMapDepth",H.map.depthTexture.format=Gn,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Re,H.map.depthTexture.magFilter=Re}else z.isPointLight?(H.map=new Ma(i.x),H.map.depthTexture=new $r(i.x,Un)):(H.map=new xn(i.x,i.y),H.map.depthTexture=new ci(i.x,i.y,Un)),H.map.depthTexture.name=z.name+".shadowMap",H.map.depthTexture.format=Gn,this.type===rs?(H.map.depthTexture.compareFunction=V?Ch:Rh,H.map.depthTexture.minFilter=Ve,H.map.depthTexture.magFilter=Ve):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Re,H.map.depthTexture.magFilter=Re);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==i.x||H.map.height!==i.y)&&H.map.setSize(i.x,i.y);let tt=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();z.isPointLight!==!0&&H.updateMatrices(z,b);let ot=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:b.layers;for(let ht=0;ht<tt;ht++){let zt=H.getCamera(ht);if(z.isPointLight){let J=H.camera,pt=H.matrix,Tt=z.distance||J.far;Tt!==J.far&&(J.far=Tt,J.updateProjectionMatrix()),va.setFromMatrixPosition(z.matrixWorld),J.position.copy(va),Wh.copy(J.position),Wh.add(Rv[ht]),J.up.copy(Cv[ht]),J.lookAt(Wh),J.updateMatrixWorld(),pt.makeTranslation(-va.x,-va.y,-va.z),Of.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Of,J.coordinateSystem,J.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)s.setRenderTarget(H.map,ht),s.clear();else{ht===0&&(s.setRenderTarget(H.map),s.clear());let J=H.getViewport(ht);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),F.viewport(a)}n=H.getFrustum(ht),y(_,b,zt,z,ot,this.type)}H.isPointLightShadow!==!0&&this.type===er&&v(H,b),H.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(C,A,I)};function v(S,_){let b=t.update(x);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new xn(i.x,i.y,{format:Ii,type:Fn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(_,null,b,u,x,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(_,null,b,d,x,null)}function M(S,_,b,C){let A=null,I=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(I!==void 0)A=I;else if(A=b.isPointLight===!0?l:o,s.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let F=A.uuid,L=_.uuid,O=c[F];O===void 0&&(O={},c[F]=O);let G=O[L];G===void 0&&(G=A.clone(),O[L]=G,_.addEventListener("dispose",T)),A=G}if(A.visible=_.visible,A.wireframe=_.wireframe,C===er?A.side=_.shadowSide!==null?_.shadowSide:_.side:A.side=_.shadowSide!==null?_.shadowSide:f[_.side],A.alphaMap=_.alphaMap,A.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,A.map=_.map,A.clipShadows=_.clipShadows,A.clippingPlanes=_.clippingPlanes,A.clipIntersection=_.clipIntersection,A.displacementMap=_.displacementMap,A.displacementScale=_.displacementScale,A.displacementBias=_.displacementBias,A.wireframeLinewidth=_.wireframeLinewidth,A.linewidth=_.linewidth,b.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let F=s.properties.get(A);F.light=b}return A}function y(S,_,b,C,A,I){if(S.visible===!1)return;if(S.layers.test(A)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&I===er)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let O=t.update(S),G=S.material;if(Array.isArray(G)){let z=O.groups;for(let H=0,Z=z.length;H<Z;H++){let V=z[H],tt=G[V.materialIndex];if(tt&&tt.visible){let ot=M(S,tt,C,I);S.onBeforeShadow(s,S,_,b,O,ot,V),s.renderBufferDirect(b,null,O,ot,S,V),S.onAfterShadow(s,S,_,b,O,ot,V)}}}else if(G.visible){let z=M(S,G,C,I);S.onBeforeShadow(s,S,_,b,O,z,null),s.renderBufferDirect(b,null,O,z,S,null),S.onAfterShadow(s,S,_,b,O,z,null)}}let L=S.children;for(let O=0,G=L.length;O<G;O++)y(L[O],_,b,C,A,I)}function T(S){S.target.removeEventListener("dispose",T);for(let b in c){let C=c[b],A=S.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}function Pv(s,t){function e(){let D=!1,K=new ve,st=null,dt=new ve(0,0,0,0);return{setMask:function(Mt){st!==Mt&&!D&&(s.colorMask(Mt,Mt,Mt,Mt),st=Mt)},setLocked:function(Mt){D=Mt},setClear:function(Mt,bt,$t,rt,te){te===!0&&(Mt*=rt,bt*=rt,$t*=rt),K.set(Mt,bt,$t,rt),dt.equals(K)===!1&&(s.clearColor(Mt,bt,$t,rt),dt.copy(K))},reset:function(){D=!1,st=null,dt.set(-1,0,0,0)}}}function n(){let D=!1,K=!1,st=null,dt=null,Mt=null;return{setReversed:function(bt){if(K!==bt){let $t=t.get("EXT_clip_control");bt?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT),K=bt;let rt=Mt;Mt=null,this.setClear(rt)}},getReversed:function(){return K},setTest:function(bt){bt?xt(s.DEPTH_TEST):Ut(s.DEPTH_TEST)},setMask:function(bt){st!==bt&&!D&&(s.depthMask(bt),st=bt)},setFunc:function(bt){if(K&&(bt=rf[bt]),dt!==bt){switch(bt){case go:s.depthFunc(s.NEVER);break;case xo:s.depthFunc(s.ALWAYS);break;case _o:s.depthFunc(s.LESS);break;case Os:s.depthFunc(s.LEQUAL);break;case vo:s.depthFunc(s.EQUAL);break;case yo:s.depthFunc(s.GEQUAL);break;case Mo:s.depthFunc(s.GREATER);break;case bo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}dt=bt}},setLocked:function(bt){D=bt},setClear:function(bt){Mt!==bt&&(Mt=bt,K&&(bt=1-bt),s.clearDepth(bt))},reset:function(){D=!1,st=null,dt=null,Mt=null,K=!1}}}function i(){let D=!1,K=null,st=null,dt=null,Mt=null,bt=null,$t=null,rt=null,te=null;return{setTest:function(Ft){D||(Ft?xt(s.STENCIL_TEST):Ut(s.STENCIL_TEST))},setMask:function(Ft){K!==Ft&&!D&&(s.stencilMask(Ft),K=Ft)},setFunc:function(Ft,St,ee){(st!==Ft||dt!==St||Mt!==ee)&&(s.stencilFunc(Ft,St,ee),st=Ft,dt=St,Mt=ee)},setOp:function(Ft,St,ee){(bt!==Ft||$t!==St||rt!==ee)&&(s.stencilOp(Ft,St,ee),bt=Ft,$t=St,rt=ee)},setLocked:function(Ft){D=Ft},setClear:function(Ft){te!==Ft&&(s.clearStencil(Ft),te=Ft)},reset:function(){D=!1,K=null,st=null,dt=null,Mt=null,bt=null,$t=null,rt=null,te=null}}}let r=new e,a=new n,o=new i,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,p=[],x=null,g=!1,m=null,v=null,M=null,y=null,T=null,S=null,_=null,b=new Ht(0,0,0),C=0,A=!1,I=null,F=null,L=null,O=null,G=null,z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,Z=0,V=s.getParameter(s.VERSION);V.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(V)[1]),H=Z>=1):V.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),H=Z>=2);let tt=null,ot={},ht=s.getParameter(s.SCISSOR_BOX),zt=s.getParameter(s.VIEWPORT),J=new ve().fromArray(ht),pt=new ve().fromArray(zt);function Tt(D,K,st,dt){let Mt=new Uint8Array(4),bt=s.createTexture();s.bindTexture(D,bt),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let $t=0;$t<st;$t++)D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY?s.texImage3D(K,0,s.RGBA,1,1,dt,0,s.RGBA,s.UNSIGNED_BYTE,Mt):s.texImage2D(K+$t,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Mt);return bt}let Bt={};Bt[s.TEXTURE_2D]=Tt(s.TEXTURE_2D,s.TEXTURE_2D,1),Bt[s.TEXTURE_CUBE_MAP]=Tt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Bt[s.TEXTURE_2D_ARRAY]=Tt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Bt[s.TEXTURE_3D]=Tt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),xt(s.DEPTH_TEST),a.setFunc(Os),k(!1),U(oh),xt(s.CULL_FACE),ut(as);function xt(D){h[D]!==!0&&(s.enable(D),h[D]=!0)}function Ut(D){h[D]!==!1&&(s.disable(D),h[D]=!1)}function pe(D,K){return D===s.FRAMEBUFFER?u[s.DRAW_FRAMEBUFFER]===K&&u[s.READ_FRAMEBUFFER]===K?!1:(s.bindFramebuffer(s.FRAMEBUFFER,K),u[s.DRAW_FRAMEBUFFER]=K,u[s.READ_FRAMEBUFFER]=K,!0):u[D]===K?!1:(s.bindFramebuffer(D,K),u[D]=K,!0)}function Vt(D){return D===s.FRAMEBUFFER&&(D=s.DRAW_FRAMEBUFFER),u[D]||null}function jt(D,K){let st=p,dt=!1;if(D){st=d.get(K),st===void 0&&(st=[],d.set(K,st));let Mt=D.textures;if(st.length!==Mt.length||st[0]!==s.COLOR_ATTACHMENT0){for(let bt=0,$t=Mt.length;bt<$t;bt++)st[bt]=s.COLOR_ATTACHMENT0+bt;st.length=Mt.length,dt=!0}}else st[0]!==s.BACK&&(st[0]=s.BACK,dt=!0);dt&&s.drawBuffers(st)}function oe(D){return x!==D?(s.useProgram(D),x=D,!0):!1}let nt={[os]:s.FUNC_ADD,[Ad]:s.FUNC_SUBTRACT,[Rd]:s.FUNC_REVERSE_SUBTRACT};nt[Cd]=s.MIN,nt[Id]=s.MAX;let ft={[Pd]:s.ZERO,[Ld]:s.ONE,[Dd]:s.SRC_COLOR,[uh]:s.SRC_ALPHA,[zd]:s.SRC_ALPHA_SATURATE,[Od]:s.DST_COLOR,[Ud]:s.DST_ALPHA,[Nd]:s.ONE_MINUS_SRC_COLOR,[dh]:s.ONE_MINUS_SRC_ALPHA,[Bd]:s.ONE_MINUS_DST_COLOR,[Fd]:s.ONE_MINUS_DST_ALPHA,[kd]:s.CONSTANT_COLOR,[Hd]:s.ONE_MINUS_CONSTANT_COLOR,[Gd]:s.CONSTANT_ALPHA,[Vd]:s.ONE_MINUS_CONSTANT_ALPHA};function ut(D,K,st,dt,Mt,bt,$t,rt,te,Ft){if(D===as){g===!0&&(Ut(s.BLEND),g=!1);return}if(g===!1&&(xt(s.BLEND),g=!0),D!==Td){if(D!==m||Ft!==A){if((v!==os||T!==os)&&(s.blendEquation(s.FUNC_ADD),v=os,T=os),Ft)switch(D){case nr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case lh:s.blendFunc(s.ONE,s.ONE);break;case ch:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case hh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Xt("WebGLState: Invalid blending: ",D);break}else switch(D){case nr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case lh:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case ch:Xt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case hh:Xt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xt("WebGLState: Invalid blending: ",D);break}M=null,y=null,S=null,_=null,b.set(0,0,0),C=0,m=D,A=Ft}return}Mt=Mt||K,bt=bt||st,$t=$t||dt,(K!==v||Mt!==T)&&(s.blendEquationSeparate(nt[K],nt[Mt]),v=K,T=Mt),(st!==M||dt!==y||bt!==S||$t!==_)&&(s.blendFuncSeparate(ft[st],ft[dt],ft[bt],ft[$t]),M=st,y=dt,S=bt,_=$t),(rt.equals(b)===!1||te!==C)&&(s.blendColor(rt.r,rt.g,rt.b,te),b.copy(rt),C=te),m=D,A=!1}function At(D,K){D.side===Ie?Ut(s.CULL_FACE):xt(s.CULL_FACE);let st=D.side===We;K&&(st=!st),k(st),D.blending===nr&&D.transparent===!1?ut(as):ut(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let dt=D.stencilWrite;o.setTest(dt),dt&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),lt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?xt(s.SAMPLE_ALPHA_TO_COVERAGE):Ut(s.SAMPLE_ALPHA_TO_COVERAGE)}function k(D){I!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),I=D)}function U(D){D!==Sd?(xt(s.CULL_FACE),D!==F&&(D===oh?s.cullFace(s.BACK):D===wd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ut(s.CULL_FACE),F=D}function $(D){D!==L&&(H&&s.lineWidth(D),L=D)}function lt(D,K,st){D?(xt(s.POLYGON_OFFSET_FILL),(O!==K||G!==st)&&(O=K,G=st,a.getReversed()&&(K=-K,st=-st),s.polygonOffset(K,st))):Ut(s.POLYGON_OFFSET_FILL)}function Rt(D){D?xt(s.SCISSOR_TEST):Ut(s.SCISSOR_TEST)}function Pt(D){D===void 0&&(D=s.TEXTURE0+z-1),tt!==D&&(s.activeTexture(D),tt=D)}function N(D,K,st){st===void 0&&(tt===null?st=s.TEXTURE0+z-1:st=tt);let dt=ot[st];dt===void 0&&(dt={type:void 0,texture:void 0},ot[st]=dt),(dt.type!==D||dt.texture!==K)&&(tt!==st&&(s.activeTexture(st),tt=st),s.bindTexture(D,K||Bt[D]),dt.type=D,dt.texture=K)}function Qt(){let D=ot[tt];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Yt(){try{s.compressedTexImage2D(...arguments)}catch(D){Xt("WebGLState:",D)}}function de(){try{s.compressedTexImage3D(...arguments)}catch(D){Xt("WebGLState:",D)}}function ct(){try{s.texSubImage2D(...arguments)}catch(D){Xt("WebGLState:",D)}}function ye(){try{s.texSubImage3D(...arguments)}catch(D){Xt("WebGLState:",D)}}function kt(){try{s.compressedTexSubImage2D(...arguments)}catch(D){Xt("WebGLState:",D)}}function Wt(){try{s.compressedTexSubImage3D(...arguments)}catch(D){Xt("WebGLState:",D)}}function R(){try{s.texStorage2D(...arguments)}catch(D){Xt("WebGLState:",D)}}function w(){try{s.texStorage3D(...arguments)}catch(D){Xt("WebGLState:",D)}}function W(){try{s.texImage2D(...arguments)}catch(D){Xt("WebGLState:",D)}}function it(){try{s.texImage3D(...arguments)}catch(D){Xt("WebGLState:",D)}}function et(D){return f[D]!==void 0?f[D]:s.getParameter(D)}function mt(D,K){f[D]!==K&&(s.pixelStorei(D,K),f[D]=K)}function _t(D){J.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),J.copy(D))}function j(D){pt.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),pt.copy(D))}function Q(D,K){let st=c.get(K);st===void 0&&(st=new WeakMap,c.set(K,st));let dt=st.get(D);dt===void 0&&(dt=s.getUniformBlockIndex(K,D.name),s.uniformBlockBinding(K,dt,dt),st.set(D,dt))}function gt(D,K,st){let Mt=c.get(K).get(D);l[Mt]!==st&&(s.bindBufferBase(s.UNIFORM_BUFFER,Mt,st),l[Mt]=st)}function It(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},f={},tt=null,ot={},u={},l={},d=new WeakMap,p=[],x=null,g=!1,m=null,v=null,M=null,y=null,T=null,S=null,_=null,b=new Ht(0,0,0),C=0,A=!1,I=null,F=null,L=null,O=null,G=null,J.set(0,0,s.canvas.width,s.canvas.height),pt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:xt,disable:Ut,bindFramebuffer:pe,getBoundFramebuffer:Vt,drawBuffers:jt,useProgram:oe,setBlending:ut,setMaterial:At,setFlipSided:k,setCullFace:U,setLineWidth:$,setPolygonOffset:lt,setScissorTest:Rt,activeTexture:Pt,bindTexture:N,unbindTexture:Qt,compressedTexImage2D:Yt,compressedTexImage3D:de,texImage2D:W,texImage3D:it,pixelStorei:mt,getParameter:et,updateUBOMapping:Q,uniformBlockBinding:gt,texStorage2D:R,texStorage3D:w,texSubImage2D:ct,texSubImage3D:ye,compressedTexSubImage2D:kt,compressedTexSubImage3D:Wt,scissor:_t,viewport:j,reset:It}}function Lv(s,t,e,n,i,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new at,h=new WeakMap,f=new Set,u,d=new WeakMap,p=new Set,x=new FinalizationRegistry(R=>p.delete(R)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,w){return g?new OffscreenCanvas(R,w):Or("canvas")}function v(R,w,W){let it=1,et=Wt(R);if((et.width>W||et.height>W)&&(it=W/Math.max(et.width,et.height)),it<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let mt=Math.floor(it*et.width),_t=Math.floor(it*et.height);u===void 0&&(u=m(mt,_t));let j=w?m(mt,_t):u;return j.width=mt,j.height=_t,j.getContext("2d").drawImage(R,0,0,mt,_t),qt("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+mt+"x"+_t+")."),j}else return"data"in R&&qt("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),R;return R}function M(R){return R.type===rn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function y(R){s.generateMipmap(R)}function T(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(R,w,W,it,et,mt=!1){if(R!==null){if(s[R]!==void 0)return s[R];qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let _t;it&&(_t=t.get("EXT_texture_norm16"),_t||qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=w;if(w===s.RED&&(W===s.FLOAT&&(j=s.R32F),W===s.HALF_FLOAT&&(j=s.R16F),W===s.UNSIGNED_BYTE&&(j=s.R8),W===s.UNSIGNED_SHORT&&_t&&(j=_t.R16_EXT),W===s.SHORT&&_t&&(j=_t.R16_SNORM_EXT)),w===s.RED_INTEGER&&(W===s.UNSIGNED_BYTE&&(j=s.R8UI),W===s.UNSIGNED_SHORT&&(j=s.R16UI),W===s.UNSIGNED_INT&&(j=s.R32UI),W===s.BYTE&&(j=s.R8I),W===s.SHORT&&(j=s.R16I),W===s.INT&&(j=s.R32I)),w===s.RG&&(W===s.FLOAT&&(j=s.RG32F),W===s.HALF_FLOAT&&(j=s.RG16F),W===s.UNSIGNED_BYTE&&(j=s.RG8),W===s.UNSIGNED_SHORT&&_t&&(j=_t.RG16_EXT),W===s.SHORT&&_t&&(j=_t.RG16_SNORM_EXT)),w===s.RG_INTEGER&&(W===s.UNSIGNED_BYTE&&(j=s.RG8UI),W===s.UNSIGNED_SHORT&&(j=s.RG16UI),W===s.UNSIGNED_INT&&(j=s.RG32UI),W===s.BYTE&&(j=s.RG8I),W===s.SHORT&&(j=s.RG16I),W===s.INT&&(j=s.RG32I)),w===s.RGB_INTEGER&&(W===s.UNSIGNED_BYTE&&(j=s.RGB8UI),W===s.UNSIGNED_SHORT&&(j=s.RGB16UI),W===s.UNSIGNED_INT&&(j=s.RGB32UI),W===s.BYTE&&(j=s.RGB8I),W===s.SHORT&&(j=s.RGB16I),W===s.INT&&(j=s.RGB32I)),w===s.RGBA_INTEGER&&(W===s.UNSIGNED_BYTE&&(j=s.RGBA8UI),W===s.UNSIGNED_SHORT&&(j=s.RGBA16UI),W===s.UNSIGNED_INT&&(j=s.RGBA32UI),W===s.BYTE&&(j=s.RGBA8I),W===s.SHORT&&(j=s.RGBA16I),W===s.INT&&(j=s.RGBA32I)),w===s.RGB&&(W===s.UNSIGNED_SHORT&&_t&&(j=_t.RGB16_EXT),W===s.SHORT&&_t&&(j=_t.RGB16_SNORM_EXT),W===s.UNSIGNED_INT_5_9_9_9_REV&&(j=s.RGB9_E5),W===s.UNSIGNED_INT_10F_11F_11F_REV&&(j=s.R11F_G11F_B10F)),w===s.RGBA){let Q=mt?Fr:ce.getTransfer(et);W===s.FLOAT&&(j=s.RGBA32F),W===s.HALF_FLOAT&&(j=s.RGBA16F),W===s.UNSIGNED_BYTE&&(j=Q===_e?s.SRGB8_ALPHA8:s.RGBA8),W===s.UNSIGNED_SHORT&&_t&&(j=_t.RGBA16_EXT),W===s.SHORT&&_t&&(j=_t.RGBA16_SNORM_EXT),W===s.UNSIGNED_SHORT_4_4_4_4&&(j=s.RGBA4),W===s.UNSIGNED_SHORT_5_5_5_1&&(j=s.RGB5_A1)}return(j===s.R16F||j===s.R32F||j===s.RG16F||j===s.RG32F||j===s.RGBA16F||j===s.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function _(R,w){let W;return R?w===null||w===Un||w===ls?W=s.DEPTH24_STENCIL8:w===rn?W=s.DEPTH32F_STENCIL8:w===ir&&(W=s.DEPTH24_STENCIL8,qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Un||w===ls?W=s.DEPTH_COMPONENT24:w===rn?W=s.DEPTH_COMPONENT32F:w===ir&&(W=s.DEPTH_COMPONENT16),W}function b(R,w){return M(R)===!0||R.isFramebufferTexture&&R.minFilter!==Re&&R.minFilter!==Ve?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function C(R){let w=new WeakRef(R);n.get(R).__ref=w,p.add(w),x.register(R,w,w)}function A(R){let w=n.get(R).__ref;w!==void 0&&(p.delete(w),x.unregister(w))}function I(R){L(R.target)}function F(R){O(R.target)}function L(R){R.removeEventListener("dispose",I),A(R),z(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&f.delete(R)}function O(R){R.removeEventListener("dispose",F),A(R),Z(R)}function G(){for(let R of p){let w=R.deref();w!==void 0&&(w.isRenderTarget===!0?O(w):L(w))}p.clear(),f.clear()}function z(R){let w=n.get(R);if(w.__webglInit===void 0)return;let W=R.source,it=d.get(W);if(it){let et=it[w.__cacheKey];et.usedTimes--,et.usedTimes===0&&H(R),Object.keys(it).length===0&&d.delete(W)}n.remove(R)}function H(R){let w=n.get(R);s.deleteTexture(w.__webglTexture);let W=R.source,it=d.get(W);delete it[w.__cacheKey],a.memory.textures--}function Z(R){let w=n.get(R);w.__depthDisposeCallback&&w.__depthDisposeCallback();let W=R.depthTexture;if(W&&W.renderTarget===R&&L(W),R.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(w.__webglFramebuffer[et]))for(let mt=0;mt<w.__webglFramebuffer[et].length;mt++)s.deleteFramebuffer(w.__webglFramebuffer[et][mt]);else s.deleteFramebuffer(w.__webglFramebuffer[et]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[et])}else{if(Array.isArray(w.__webglFramebuffer))for(let et=0;et<w.__webglFramebuffer.length;et++)s.deleteFramebuffer(w.__webglFramebuffer[et]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let et=0;et<w.__webglColorRenderbuffer.length;et++)w.__webglColorRenderbuffer[et]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[et]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let it=R.textures;for(let et=0,mt=it.length;et<mt;et++){let _t=n.get(it[et]);_t.__webglTexture&&(s.deleteTexture(_t.__webglTexture),a.memory.textures--),n.remove(it[et])}n.remove(R)}let V=0;function tt(){V=0}function ot(){return V}function ht(R){V=R}function zt(){let R=V;return R>=i.maxTextures&&qt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+i.maxTextures),V+=1,R}function J(R){let w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.mipmapsAutoUpdate),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function pt(R,w){let W=n.get(R);if(R.isVideoTexture&&ye(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&W.__version!==R.version){let it=R.image;if(it===null)qt("WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)qt("WebGLRenderer: Texture marked for update but image is incomplete");else{ut(W,R,w);return}}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,W.__webglTexture,s.TEXTURE0+w)}function Tt(R,w){let W=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){ut(W,R,w);return}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,W.__webglTexture,s.TEXTURE0+w)}function Bt(R,w){let W=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){ut(W,R,w);return}e.bindTexture(s.TEXTURE_3D,W.__webglTexture,s.TEXTURE0+w)}function xt(R,w){let W=n.get(R);if(R.version>0&&W.__version!==R.version){At(W,R,w);return}e.bindTexture(s.TEXTURE_CUBE_MAP,W.__webglTexture,s.TEXTURE0+w)}let Ut={[Mi]:s.REPEAT,[Hn]:s.CLAMP_TO_EDGE,[So]:s.MIRRORED_REPEAT},pe={[Re]:s.NEAREST,[nl]:s.NEAREST_MIPMAP_NEAREST,[Mh]:s.NEAREST_MIPMAP_LINEAR,[Ve]:s.LINEAR,[qd]:s.LINEAR_MIPMAP_NEAREST,[ui]:s.LINEAR_MIPMAP_LINEAR},Vt={[Jd]:s.NEVER,[Ih]:s.ALWAYS,[Kd]:s.LESS,[Rh]:s.LEQUAL,[jd]:s.EQUAL,[Ch]:s.GEQUAL,[Qd]:s.GREATER,[tf]:s.NOTEQUAL};function jt(R,w){let W=w.magFilter,it=w.minFilter;if(w.type===rn&&w.format!==Gn&&w.format!==Jn&&t.has("OES_texture_float_linear")===!1&&((W!==Re||it!==Re&&it!==nl)&&En("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=Re,it=it!==Re&&it!==Ve&&w.mipmaps.length>0?nl:Re),s.texParameteri(R,s.TEXTURE_WRAP_S,Ut[w.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,Ut[w.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,Ut[w.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,pe[W]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,pe[it]),w.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,Vt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Re||w.minFilter!==Mh&&w.minFilter!==ui||w.type===rn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let et=t.get("EXT_texture_filter_anisotropic");s.texParameterf(R,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function oe(R,w){let W=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",I),C(w));let it=w.source,et=d.get(it);et===void 0&&(et={},d.set(it,et));let mt=J(w);if(mt!==R.__cacheKey){et[mt]===void 0&&(et[mt]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,W=!0),et[mt].usedTimes++;let _t=et[R.__cacheKey];_t!==void 0&&(et[R.__cacheKey].usedTimes--,_t.usedTimes===0&&H(w)),R.__cacheKey=mt,R.__webglTexture=et[mt].texture}return W}function nt(R,w,W){return Math.floor(Math.floor(R/W)/w)}function ft(R,w,W,it){let mt=R.updateRanges;if(mt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,w.width,w.height,W,it,w.data);else{mt.sort((It,D)=>It.start-D.start);let _t=0;for(let It=1;It<mt.length;It++){let D=mt[_t],K=mt[It],st=D.start+D.count,dt=nt(K.start,w.width,4),Mt=nt(D.start,w.width,4);K.start<=st+1&&dt===Mt&&nt(K.start+K.count-1,w.width,4)===dt?D.count=Math.max(D.count,K.start+K.count-D.start):(++_t,mt[_t]=K)}mt.length=_t+1;let j=e.getParameter(s.UNPACK_ROW_LENGTH),Q=e.getParameter(s.UNPACK_SKIP_PIXELS),gt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,w.width);for(let It=0,D=mt.length;It<D;It++){let K=mt[It],st=Math.floor(K.start/4),dt=Math.ceil(K.count/4),Mt=st%w.width,bt=Math.floor(st/w.width),$t=dt,rt=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,Mt),e.pixelStorei(s.UNPACK_SKIP_ROWS,bt),e.texSubImage2D(s.TEXTURE_2D,0,Mt,bt,$t,rt,W,it,w.data)}R.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,j),e.pixelStorei(s.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(s.UNPACK_SKIP_ROWS,gt)}}function ut(R,w,W){let it=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(it=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(it=s.TEXTURE_3D);let et=oe(R,w),mt=w.source;e.bindTexture(it,R.__webglTexture,s.TEXTURE0+W);let _t=n.get(mt);if(mt.version!==_t.__version||et===!0){if(e.activeTexture(s.TEXTURE0+W),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let rt=ce.getPrimaries(ce.workingColorSpace),te=w.colorSpace===di?null:ce.getPrimaries(w.colorSpace),Ft=w.colorSpace===di||rt===te?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft)}e.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment);let Q=v(w.image,!1,i.maxTextureSize);Q=kt(w,Q);let gt=r.convert(w.format,w.colorSpace),It=r.convert(w.type),D=S(w.internalFormat,gt,It,w.normalized,w.colorSpace,w.isVideoTexture);jt(it,w);let K,st=w.mipmaps,dt=w.isVideoTexture!==!0,Mt=_t.__version===void 0||et===!0,bt=mt.dataReady,$t=b(w,Q);if(w.isDepthTexture)D=_(w.format===Jn,w.type),Mt&&(dt?e.texStorage2D(s.TEXTURE_2D,1,D,Q.width,Q.height):e.texImage2D(s.TEXTURE_2D,0,D,Q.width,Q.height,0,gt,It,null));else if(w.isDataTexture)if(st.length>0){dt&&Mt&&e.texStorage2D(s.TEXTURE_2D,$t,D,st[0].width,st[0].height);for(let rt=0,te=st.length;rt<te;rt++)K=st[rt],dt?bt&&e.texSubImage2D(s.TEXTURE_2D,rt,0,0,K.width,K.height,gt,It,K.data):e.texImage2D(s.TEXTURE_2D,rt,D,K.width,K.height,0,gt,It,K.data);w.generateMipmaps=!1}else dt?(Mt&&e.texStorage2D(s.TEXTURE_2D,$t,D,Q.width,Q.height),bt&&ft(w,Q,gt,It)):e.texImage2D(s.TEXTURE_2D,0,D,Q.width,Q.height,0,gt,It,Q.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){dt&&Mt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,$t,D,st[0].width,st[0].height,Q.depth);for(let rt=0,te=st.length;rt<te;rt++)if(K=st[rt],w.format!==On)if(gt!==null)if(dt){if(bt)if(w.layerUpdates.size>0){let Ft=Oh(K.width,K.height,w.format,w.type);for(let St of w.layerUpdates){let ee=K.data.subarray(St*Ft/K.data.BYTES_PER_ELEMENT,(St+1)*Ft/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,rt,0,0,St,K.width,K.height,1,gt,ee)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,rt,0,0,0,K.width,K.height,Q.depth,gt,K.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,rt,D,K.width,K.height,Q.depth,0,K.data,0,0);else qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else dt?bt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,rt,0,0,0,K.width,K.height,Q.depth,gt,It,K.data):e.texImage3D(s.TEXTURE_2D_ARRAY,rt,D,K.width,K.height,Q.depth,0,gt,It,K.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{dt&&Mt&&e.texStorage2D(s.TEXTURE_2D,$t,D,st[0].width,st[0].height);for(let rt=0,te=st.length;rt<te;rt++)K=st[rt],w.format!==On?gt!==null?dt?bt&&e.compressedTexSubImage2D(s.TEXTURE_2D,rt,0,0,K.width,K.height,gt,K.data):e.compressedTexImage2D(s.TEXTURE_2D,rt,D,K.width,K.height,0,K.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):dt?bt&&e.texSubImage2D(s.TEXTURE_2D,rt,0,0,K.width,K.height,gt,It,K.data):e.texImage2D(s.TEXTURE_2D,rt,D,K.width,K.height,0,gt,It,K.data)}else if(w.isDataArrayTexture)if(dt){if(Mt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,$t,D,Q.width,Q.height,Q.depth),bt)if(w.layerUpdates.size>0){let rt=Oh(Q.width,Q.height,w.format,w.type);for(let te of w.layerUpdates){let Ft=Q.data.subarray(te*rt/Q.data.BYTES_PER_ELEMENT,(te+1)*rt/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,te,Q.width,Q.height,1,gt,It,Ft)}w.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,gt,It,Q.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,D,Q.width,Q.height,Q.depth,0,gt,It,Q.data);else if(w.isData3DTexture)dt?(Mt&&e.texStorage3D(s.TEXTURE_3D,$t,D,Q.width,Q.height,Q.depth),bt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,gt,It,Q.data)):e.texImage3D(s.TEXTURE_3D,0,D,Q.width,Q.height,Q.depth,0,gt,It,Q.data);else if(w.isFramebufferTexture){if(Mt)if(dt)e.texStorage2D(s.TEXTURE_2D,$t,D,Q.width,Q.height);else{let rt=Q.width,te=Q.height;for(let Ft=0;Ft<$t;Ft++)e.texImage2D(s.TEXTURE_2D,Ft,D,rt,te,0,gt,It,null),rt>>=1,te>>=1}}else if(w.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let rt=s.canvas;if(rt.getAttribute("content")!=="drawable"&&rt.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==rt){rt.appendChild(Q),f.add(w),rt.onpaint=ee=>{let Ne=ee.changedElements;for(let An of f)Ne.includes(An.image)&&(An.needsUpdate=!0)},rt.requestPaint();return}let te;try{te=rt.getElementImageDefaultSize(Q)}catch(ee){if(ee.name!=="InvalidStateError")throw ee;rt.requestPaint();return}let Ft=Math.ceil(te.width),St=Math.ceil(te.height);if(Ft===0||St===0)return;(Mt||R.__width!==Ft||R.__height!==St)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Ft,St,0,s.RGBA,s.UNSIGNED_BYTE,null),R.__width=Ft,R.__height=St),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,Q,{width:Ft,height:St}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(st.length>0){if(dt&&Mt){let rt=Wt(st[0]);e.texStorage2D(s.TEXTURE_2D,$t,D,rt.width,rt.height)}for(let rt=0,te=st.length;rt<te;rt++)K=st[rt],dt?bt&&e.texSubImage2D(s.TEXTURE_2D,rt,0,0,gt,It,K):e.texImage2D(s.TEXTURE_2D,rt,D,gt,It,K);w.generateMipmaps=!1}else if(dt){if(Mt){let rt=Wt(Q);e.texStorage2D(s.TEXTURE_2D,$t,D,rt.width,rt.height)}bt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,gt,It,Q)}else e.texImage2D(s.TEXTURE_2D,0,D,gt,It,Q);M(w)&&w.mipmapsAutoUpdate===!0&&y(it),_t.__version=mt.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function At(R,w,W){if(w.image.length!==6)return;let it=oe(R,w),et=w.source;e.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+W);let mt=n.get(et);if(et.version!==mt.__version||it===!0){e.activeTexture(s.TEXTURE0+W);let _t=ce.getPrimaries(ce.workingColorSpace),j=w.colorSpace===di?null:ce.getPrimaries(w.colorSpace),Q=w.colorSpace===di||_t===j?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let gt=w.isCompressedTexture||w.image[0].isCompressedTexture,It=w.image[0]&&w.image[0].isDataTexture,D=[];for(let St=0;St<6;St++)!gt&&!It?D[St]=v(w.image[St],!0,i.maxCubemapSize):D[St]=It?w.image[St].image:w.image[St],D[St]=kt(w,D[St]);let K=D[0],st=r.convert(w.format,w.colorSpace),dt=r.convert(w.type),Mt=S(w.internalFormat,st,dt,w.normalized,w.colorSpace),bt=w.isVideoTexture!==!0,$t=mt.__version===void 0||it===!0,rt=et.dataReady,te=b(w,K);jt(s.TEXTURE_CUBE_MAP,w);let Ft;if(w.isDepthTexture){if(Mt=_(w.format===Jn,w.type),$t)if(bt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,Mt,K.width,K.height);else for(let St=0;St<6;St++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,Mt,K.width,K.height,0,st,dt,null)}else if(gt){bt&&$t&&e.texStorage2D(s.TEXTURE_CUBE_MAP,te,Mt,K.width,K.height);for(let St=0;St<6;St++){Ft=D[St].mipmaps;for(let ee=0;ee<Ft.length;ee++){let Ne=Ft[ee];w.format!==On?st!==null?bt?rt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,ee,0,0,Ne.width,Ne.height,st,Ne.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,ee,Mt,Ne.width,Ne.height,0,Ne.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):bt?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,ee,0,0,Ne.width,Ne.height,st,dt,Ne.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,ee,Mt,Ne.width,Ne.height,0,st,dt,Ne.data)}}}else{if(Ft=w.mipmaps,bt&&$t){Ft.length>0&&te++;let St=Wt(D[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,te,Mt,St.width,St.height)}for(let St=0;St<6;St++)if(It){bt?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,D[St].width,D[St].height,st,dt,D[St].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,Mt,D[St].width,D[St].height,0,st,dt,D[St].data);for(let ee=0;ee<Ft.length;ee++){let An=Ft[ee].image[St].image;bt?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,ee+1,0,0,An.width,An.height,st,dt,An.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,ee+1,Mt,An.width,An.height,0,st,dt,An.data)}}else{bt?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,st,dt,D[St]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,Mt,st,dt,D[St]);for(let ee=0;ee<Ft.length;ee++){let Ne=Ft[ee];bt?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,ee+1,0,0,st,dt,Ne.image[St]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,ee+1,Mt,st,dt,Ne.image[St])}}}M(w)&&w.mipmapsAutoUpdate===!0&&y(s.TEXTURE_CUBE_MAP),mt.__version=et.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function k(R,w,W,it,et,mt){let _t=r.convert(W.format,W.colorSpace),j=r.convert(W.type),Q=S(W.internalFormat,_t,j,W.normalized,W.colorSpace),gt=n.get(w),It=n.get(W);if(It.__renderTarget=w,!gt.__hasExternalTextures){let D=Math.max(1,w.width>>mt),K=Math.max(1,w.height>>mt);et===s.TEXTURE_3D||et===s.TEXTURE_2D_ARRAY?e.texImage3D(et,mt,Q,D,K,w.depth,0,_t,j,null):e.texImage2D(et,mt,Q,D,K,0,_t,j,null)}e.bindFramebuffer(s.FRAMEBUFFER,R),ct(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,it,et,It.__webglTexture,0,de(w)):(et===s.TEXTURE_2D||et>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,it,et,It.__webglTexture,mt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function U(R,w,W){if(s.bindRenderbuffer(s.RENDERBUFFER,R),w.depthBuffer){let it=w.depthTexture,et=it&&it.isDepthTexture?it.type:null,mt=_(w.stencilBuffer,et),_t=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ct(w)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,de(w),mt,w.width,w.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,de(w),mt,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,mt,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,_t,s.RENDERBUFFER,R)}else{let it=w.textures;for(let et=0;et<it.length;et++){let mt=it[et],_t=r.convert(mt.format,mt.colorSpace),j=r.convert(mt.type),Q=S(mt.internalFormat,_t,j,mt.normalized,mt.colorSpace);ct(w)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,de(w),Q,w.width,w.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,de(w),Q,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,Q,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function $(R,w,W){let it=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=n.get(w.depthTexture);et.__renderTarget=w;let mt=it?w.depthTexture.image[0]:w.depthTexture.image;(!et.__webglTexture||mt.width!==w.width||mt.height!==w.height)&&(mt.width=w.width,mt.height=w.height,w.depthTexture.needsUpdate=!0),it?xt(w.depthTexture,0):pt(w.depthTexture,0);let _t=et.__webglTexture,j=de(w),Q=it?s.TEXTURE_CUBE_MAP_POSITIVE_X+W:s.TEXTURE_2D,gt=w.depthTexture.format===Jn?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(w.depthTexture.format===Gn)ct(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,gt,Q,_t,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,gt,Q,_t,0);else if(w.depthTexture.format===Jn)ct(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,gt,Q,_t,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,gt,Q,_t,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function lt(R){let w=n.get(R),W=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){let it=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),it){let et=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,it.removeEventListener("dispose",et)};it.addEventListener("dispose",et),w.__depthDisposeCallback=et}w.__boundDepthTexture=it}if(R.depthTexture&&!w.__autoAllocateDepthBuffer)if(W)for(let it=0;it<6;it++)$(w.__webglFramebuffer[it],R,it);else R.texture.mipmaps.length>0?$(w.__webglFramebuffer[0],R,0):$(w.__webglFramebuffer,R,0);else if(W){w.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[it]),w.__webglDepthbuffer[it]===void 0)w.__webglDepthbuffer[it]=s.createRenderbuffer(),U(w.__webglDepthbuffer[it],R,!1);else{let et=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,mt=w.__webglDepthbuffer[it];s.bindRenderbuffer(s.RENDERBUFFER,mt),s.framebufferRenderbuffer(s.FRAMEBUFFER,et,s.RENDERBUFFER,mt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),U(w.__webglDepthbuffer,R,!1);else{let et=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,mt=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,mt),s.framebufferRenderbuffer(s.FRAMEBUFFER,et,s.RENDERBUFFER,mt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Rt(R,w,W){let it=n.get(R);w!==void 0&&k(it.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),W!==void 0&&lt(R)}function Pt(R){let w=R.texture,W=n.get(R),it=n.get(w);R.addEventListener("dispose",F),C(R);let et=R.textures,mt=R.isWebGLCubeRenderTarget===!0,_t=et.length>1;if(_t||(it.__webglTexture===void 0&&(it.__webglTexture=s.createTexture()),it.__version=w.version,a.memory.textures++),mt){W.__webglFramebuffer=[];for(let j=0;j<6;j++)if(w.mipmaps.length>0){W.__webglFramebuffer[j]=[];for(let Q=0;Q<w.mipmaps.length;Q++)W.__webglFramebuffer[j][Q]=s.createFramebuffer()}else W.__webglFramebuffer[j]=s.createFramebuffer()}else{if(w.mipmaps.length>0){W.__webglFramebuffer=[];for(let j=0;j<w.mipmaps.length;j++)W.__webglFramebuffer[j]=s.createFramebuffer()}else W.__webglFramebuffer=s.createFramebuffer();if(_t)for(let j=0,Q=et.length;j<Q;j++){let gt=n.get(et[j]);gt.__webglTexture===void 0&&(gt.__webglTexture=s.createTexture(),a.memory.textures++)}if(R.samples>0&&ct(R)===!1){W.__webglMultisampledFramebuffer=s.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let j=0;j<et.length;j++){let Q=et[j];W.__webglColorRenderbuffer[j]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,W.__webglColorRenderbuffer[j]);let gt=r.convert(Q.format,Q.colorSpace),It=r.convert(Q.type),D=S(Q.internalFormat,gt,It,Q.normalized,Q.colorSpace,R.isXRRenderTarget===!0),K=de(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,K,D,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+j,s.RENDERBUFFER,W.__webglColorRenderbuffer[j])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(W.__webglDepthRenderbuffer=s.createRenderbuffer(),U(W.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(mt){e.bindTexture(s.TEXTURE_CUBE_MAP,it.__webglTexture),jt(s.TEXTURE_CUBE_MAP,w);for(let j=0;j<6;j++)if(w.mipmaps.length>0)for(let Q=0;Q<w.mipmaps.length;Q++)k(W.__webglFramebuffer[j][Q],R,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+j,Q);else k(W.__webglFramebuffer[j],R,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);M(w)?y(s.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(_t){for(let j=0,Q=et.length;j<Q;j++){let gt=et[j],It=n.get(gt),D=s.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(D=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(D,It.__webglTexture),jt(D,gt),k(W.__webglFramebuffer,R,gt,s.COLOR_ATTACHMENT0+j,D,0),M(gt)&&y(D)}e.unbindTexture()}else{let j=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(j=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(j,it.__webglTexture),jt(j,w),w.mipmaps.length>0)for(let Q=0;Q<w.mipmaps.length;Q++)k(W.__webglFramebuffer[Q],R,w,s.COLOR_ATTACHMENT0,j,Q);else k(W.__webglFramebuffer,R,w,s.COLOR_ATTACHMENT0,j,0);M(w)?y(j):w.mipmaps.length>0&&s.texParameteri(j,s.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&lt(R)}function N(R){let w=R.textures;for(let W=0,it=w.length;W<it;W++){let et=w[W];if(M(et)&&et.mipmapsAutoUpdate===!0){let mt=T(R),_t=n.get(et).__webglTexture;e.bindTexture(mt,_t),y(mt),e.unbindTexture()}}}let Qt=[];function Yt(R){if(R.samples>0){if(ct(R)===!1){let w=R.textures,W=R.width,it=R.height,et=s.COLOR_BUFFER_BIT,mt=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,_t=n.get(R),j=w.length>1;if(j)for(let gt=0;gt<w.length;gt++)e.bindFramebuffer(s.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,_t.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,_t.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let gt=0;gt<w.length;gt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(et|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(et|=s.STENCIL_BUFFER_BIT)),j){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,_t.__webglColorRenderbuffer[gt]);let It=n.get(w[gt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,It,0)}s.blitFramebuffer(0,0,W,it,0,0,W,it,et,s.NEAREST),l===!0&&(Qt.length=0,Qt.push(s.COLOR_ATTACHMENT0+gt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Qt.push(mt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Qt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),j)for(let gt=0;gt<w.length;gt++){e.bindFramebuffer(s.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.RENDERBUFFER,_t.__webglColorRenderbuffer[gt]);let It=n.get(w[gt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,_t.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.TEXTURE_2D,It,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let w=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function de(R){return Math.min(i.maxSamples,R.samples)}function ct(R){let w=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ye(R){let w=a.render.frame;h.get(R)!==w&&(h.set(R,w),R.update())}function kt(R,w){let W=R.colorSpace,it=R.format,et=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||W!==Ur&&W!==di&&(ce.getTransfer(W)===_e?(it!==On||et!==hn)&&qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xt("WebGLTextures: Unsupported texture color space:",W)),w}function Wt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=zt,this.resetTextureUnits=tt,this.getTextureUnits=ot,this.setTextureUnits=ht,this.setTexture2D=pt,this.setTexture2DArray=Tt,this.setTexture3D=Bt,this.setTextureCube=xt,this.rebindTextures=Rt,this.setupRenderTarget=Pt,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=Yt,this.setupDepthRenderbuffer=lt,this.setupFrameBufferTexture=k,this.useMultisampledRTT=ct,this.dispose=G}function Dv(s,t){function e(n,i=di){let r,a=ce.getTransfer(i);if(n===hn)return s.UNSIGNED_BYTE;if(n===sl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===rl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===wh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Eh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===bh)return s.BYTE;if(n===Sh)return s.SHORT;if(n===ir)return s.UNSIGNED_SHORT;if(n===il)return s.INT;if(n===Un)return s.UNSIGNED_INT;if(n===rn)return s.FLOAT;if(n===Fn)return s.HALF_FLOAT;if(n===Th)return s.ALPHA;if(n===Ah)return s.RGB;if(n===On)return s.RGBA;if(n===Gn)return s.DEPTH_COMPONENT;if(n===Jn)return s.DEPTH_STENCIL;if(n===al)return s.RED;if(n===ol)return s.RED_INTEGER;if(n===Ii)return s.RG;if(n===ll)return s.RG_INTEGER;if(n===cl)return s.RGBA_INTEGER;if(n===fa||n===pa||n===ma||n===ga)if(a===_e)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===fa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===fa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===pa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ma)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ga)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===hl||n===ul||n===dl||n===fl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===hl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ul)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===dl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===fl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===pl||n===ml||n===gl||n===xl||n===_l||n===xa||n===vl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===pl||n===ml)return a===_e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===gl)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===xl)return r.COMPRESSED_R11_EAC;if(n===_l)return r.COMPRESSED_SIGNED_R11_EAC;if(n===xa)return r.COMPRESSED_RG11_EAC;if(n===vl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===yl||n===Ml||n===bl||n===Sl||n===wl||n===El||n===Tl||n===Al||n===Rl||n===Cl||n===Il||n===Pl||n===Ll||n===Dl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===yl)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ml)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===bl)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Sl)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===wl)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===El)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Tl)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Al)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Rl)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Cl)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Il)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Pl)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ll)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Dl)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Nl||n===Ul||n===Fl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Nl)return a===_e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ul)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Fl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ol||n===Bl||n===_a||n===zl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ol)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Bl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===_a)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===zl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ls?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var Nv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Uv=`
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

}`,jh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Yr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new cn({vertexShader:Nv,fragmentShader:Uv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ue(new ln(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Qh=class extends Vn{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,p=null,x=typeof XRWebGLBinding<"u",g=new jh,m={},v=e.getContextAttributes(),M=null,y=null,T=[],S=[],_=new at,b=null,C=null,A=new Ge;A.viewport=new ve;let I=new Ge;I.viewport=new ve;let F=[A,I],L=new tl,O=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let pt=T[J];return pt===void 0&&(pt=new Hs,T[J]=pt),pt.getTargetRaySpace()},this.getControllerGrip=function(J){let pt=T[J];return pt===void 0&&(pt=new Hs,T[J]=pt),pt.getGripSpace()},this.getHand=function(J){let pt=T[J];return pt===void 0&&(pt=new Hs,T[J]=pt),pt.getHandSpace()};function z(J){let pt=S.indexOf(J.inputSource);if(pt===-1)return;let Tt=T[pt];Tt!==void 0&&(Tt.update(J.inputSource,J.frame,c||a),Tt.dispatchEvent({type:J.type,data:J.inputSource}))}function H(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",H),i.removeEventListener("inputsourceschange",Z);for(let J=0;J<T.length;J++){let pt=S[J];pt!==null&&(S[J]=null,T[J].disconnect(pt))}O=null,G=null,g.reset();for(let J in m)delete m[J];if(t.setRenderTarget(M),d=null,u=null,f=null,i=null,y=null,zt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(_.width,_.height,!1),C!==null){let J=C.camera;J.fov=C.fov,J.zoom=C.zoom,J.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(i,e)),f},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(J){if(i=J,i!==null){if(M=t.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",H),i.addEventListener("inputsourceschange",Z),v.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Tt=null,Bt=null,xt=null;v.depth&&(xt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Tt=v.stencil?Jn:Gn,Bt=v.stencil?ls:Un);let Ut={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Ut),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new xn(u.textureWidth,u.textureHeight,{format:On,type:hn,depthTexture:new ci(u.textureWidth,u.textureHeight,Bt,void 0,void 0,void 0,void 0,void 0,void 0,Tt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Tt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,Tt),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new xn(d.framebufferWidth,d.framebufferHeight,{format:On,type:hn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),zt.setContext(i),zt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Z(J){for(let pt=0;pt<J.removed.length;pt++){let Tt=J.removed[pt],Bt=S.indexOf(Tt);Bt>=0&&(S[Bt]=null,T[Bt].disconnect(Tt))}for(let pt=0;pt<J.added.length;pt++){let Tt=J.added[pt],Bt=S.indexOf(Tt);if(Bt===-1){for(let Ut=0;Ut<T.length;Ut++)if(Ut>=S.length){S.push(Tt),Bt=Ut;break}else if(S[Ut]===null){S[Ut]=Tt,Bt=Ut;break}if(Bt===-1)break}let xt=T[Bt];xt&&xt.connect(Tt)}}function V(J,pt){pt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(pt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(i===null)return;let pt=J.near,Tt=J.far;g.texture!==null&&(g.depthNear>0&&(pt=g.depthNear),g.depthFar>0&&(Tt=g.depthFar)),L.near=I.near=A.near=pt,L.far=I.far=A.far=Tt,(O!==L.near||G!==L.far)&&(i.updateRenderState({depthNear:L.near,depthFar:L.far}),O=L.near,G=L.far),L.layers.mask=J.layers.mask|6,A.layers.mask=L.layers.mask&-5,I.layers.mask=L.layers.mask&-3;let Bt=J.parent,xt=L.cameras;V(L,Bt);for(let Ut=0;Ut<xt.length;Ut++)V(xt[Ut],Bt);L.projectionMatrix.copy(A.projectionMatrix),L.projectionMatrixInverse.copy(A.projectionMatrixInverse),C===null&&J.isPerspectiveCamera&&(C={camera:J,fov:J.fov,zoom:J.zoom}),tt(J,L,Bt)};function tt(J,pt,Tt){Tt===null?J.matrix.copy(pt.matrixWorld):(J.matrix.copy(Tt.matrixWorld),J.matrix.invert(),J.matrix.multiply(pt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(pt.projectionMatrix),J.projectionMatrixInverse.copy(pt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Eo*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(J){l=J,u!==null&&(u.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function(J){return m[J]};let ot=null;function ht(J,pt){if(h=pt.getViewerPose(c||a),p=pt,h!==null){let Tt=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let Bt=!1;Tt.length!==L.cameras.length&&(L.cameras.length=0,Bt=!0);for(let Vt=0;Vt<Tt.length;Vt++){let jt=Tt[Vt],oe=null;if(d!==null)oe=d.getViewport(jt);else{let ft=f.getViewSubImage(u,jt);oe=ft.viewport,Vt===0&&(t.setRenderTargetTextures(y,ft.colorTexture,ft.depthStencilTexture),t.setRenderTarget(y))}let nt=F[Vt];nt===void 0&&(nt=new Ge,nt.layers.enable(Vt),nt.viewport=new ve,F[Vt]=nt),nt.matrix.fromArray(jt.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(jt.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(oe.x,oe.y,oe.width,oe.height),Vt===0&&(L.matrix.copy(nt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Bt===!0&&L.cameras.push(nt)}let xt=i.enabledFeatures;if(xt&&xt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let Vt=f.getDepthInformation(Tt[0]);Vt&&Vt.isValid&&Vt.texture&&g.init(Vt,i.renderState)}if(xt&&xt.includes("camera-access")&&x){t.state.unbindTexture(),f=n.getBinding();for(let Vt=0;Vt<Tt.length;Vt++){let jt=Tt[Vt].camera;if(jt){let oe=m[jt];oe||(oe=new Yr,m[jt]=oe);let nt=f.getCameraImage(jt);oe.sourceTexture=nt}}}}for(let Tt=0;Tt<T.length;Tt++){let Bt=S[Tt],xt=T[Tt];Bt!==null&&xt!==void 0&&xt.update(Bt,pt,c||a)}ot&&ot(J,pt),pt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:pt}),p=null}let zt=new Bf;zt.setAnimationLoop(ht),this.setAnimationLoop=function(J){ot=J},this.dispose=function(){}}},Fv=new se,Yf=new Kt;Yf.set(-1,0,0,0,1,0,0,0,1);function Ov(s,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Nh(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,v,M,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&d(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,v,M):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===We&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===We&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let v=t.get(m),M=v.envMap,y=v.envMapRotation;M&&(g.envMap.value=M,g.envMapRotation.value.setFromMatrix4(Fv.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Yf),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,v,M){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=M*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,v){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===We&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let v=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Bv(s,t,e,n){let i={},r={};function a(v,M){let y=M.program;n.uniformBlockBinding(v,y,i[v.id])}function o(v,M){let y=i[v.id];y===void 0&&(p(v),y=l(v),i[v.id]=y,v.addEventListener("dispose",g));let T=M.program;n.updateUBOMapping(v,T);let S=t.render.frame;r[v.id]!==S&&(c(v),r[v.id]=S)}function l(v){let M=s.createBuffer(),y=v.__size,T=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,y,T),s.bindBuffer(s.UNIFORM_BUFFER,null),M}function c(v){let M=i[v.id],y=v.uniforms,T=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let S=0,_=y.length;S<_;S++){let b=y[S];if(Array.isArray(b))for(let C=0,A=b.length;C<A;C++)h(b[C],S,C,T);else h(b,S,0,T)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(v,M,y,T){if(u(v,M,y,T)===!0){let S=v.__offset,_=v.value;if(Array.isArray(_)){let b=0;for(let C=0;C<_.length;C++){let A=_[C],I=x(A,!0);f(A,v.__data,b),b+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,S,v.__data)}}function f(v,M,y){typeof v=="number"||typeof v=="boolean"?M[y]=v:v.isMatrix3?(M[y]=v.elements[0],M[y+1]=v.elements[1],M[y+2]=v.elements[2],M[y+3]=0,M[y+4]=v.elements[3],M[y+5]=v.elements[4],M[y+6]=v.elements[5],M[y+7]=0,M[y+8]=v.elements[6],M[y+9]=v.elements[7],M[y+10]=v.elements[8],M[y+11]=0):ArrayBuffer.isView(v)?M.set(v.subarray(0,M.length-y),y):v.toArray(M,y)}function u(v,M,y,T){let S=v.value,_=M+"_"+y;if(Array.isArray(S)){T[_]===void 0&&(T[_]=[]);let b=T[_],C=!1;for(let A=0;A<S.length;A++)d(S[A],b,A)===!0&&(C=!0);return C}return d(S,T,_)}function d(v,M,y){if(M[y]===void 0)return typeof v=="number"||typeof v=="boolean"?M[y]=v:ArrayBuffer.isView(v)?M[y]=v.slice():M[y]=v.clone(),!0;{let T=M[y];if(typeof v=="number"||typeof v=="boolean"){if(T!==v)return M[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(T.equals(v)===!1)return T.copy(v),!0}}return!1}function p(v){let M=v.uniforms,y=0,T=16;for(let _=0,b=M.length;_<b;_++){let C=Array.isArray(M[_])?M[_]:[M[_]];for(let A=0,I=C.length;A<I;A++){let F=C[A],L=Array.isArray(F.value)?F.value:[F.value],O=Array.isArray(M[_])||Array.isArray(F.value),G=y;for(let H=0,Z=L.length;H<Z;H++){let V=L[H],tt=x(V,O),ot=y%T,ht=ot%tt.boundary,zt=ot+ht;y+=ht,zt!==0&&T-zt<tt.storage&&(y+=T-zt),H===0&&(G=y),y+=tt.storage}let z=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new z((y-G)/Float32Array.BYTES_PER_ELEMENT),F.__offset=G}}let S=y%T;return S>0&&(y+=T-S),v.__size=y,v.__cache={},this}function x(v,M){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):qt("WebGLRenderer: Unsupported uniform value type.",v),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(v){let M=v.target;M.removeEventListener("dispose",g),s.deleteBuffer(i[M.id]),delete i[M.id],delete r[M.id]}function m(){for(let v in i)s.deleteBuffer(i[v]);i={},r={}}return{bind:a,update:o,dispose:m}}var zv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Kn=null;function kv(){return Kn===null&&(Kn=new ji(zv,16,16,Ii,Fn),Kn.name="DFG_LUT",Kn.minFilter=Ve,Kn.magFilter=Ve,Kn.wrapS=Hn,Kn.wrapT=Hn,Kn.generateMipmaps=!1,Kn.needsUpdate=!0),Kn}var $l=class{constructor(t={}){let{canvas:e=ef(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=hn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=d,g=new Set([cl,ll,ol]),m=new Set([hn,Un,ir,ls,sl,rl]),v=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,S=null,_=[],b=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,I=!1,F=null,L=null,O=null,G=null;this._outputColorSpace=nn;let z=0,H=0,Z=null,V=-1,tt=null,ot=new ve,ht=new ve,zt=null,J=new Ht(0),pt=0,Tt=e.width,Bt=e.height,xt=1,Ut=null,pe=null,Vt=new ve(0,0,Tt,Bt),jt=new ve(0,0,Tt,Bt),oe=!1,nt=new Si,ft=new Co,ut=!1,At=!1,k=new se,U=new P,$=new ve,lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Rt=!1;function Pt(){return Z===null?xt:1}let N=n;function Qt(E,B){return e.getContext(E,B)}let Yt,de,ct,ye,kt,Wt,R,w,W,it,et,mt,_t,j,Q,gt,It,D,K,st,dt,Mt,bt;try{let E={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",te,!1),e.addEventListener("webglcontextrestored",Ft,!1),e.addEventListener("webglcontextcreationerror",St,!1),N===null){let B="webgl2";if(N=Qt(B,E),N===null)throw Qt(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$t()}catch(E){throw e.removeEventListener("webglcontextlost",te,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",St,!1),Xt("WebGLRenderer: "+E.message),E}function $t(){Yt=new Kx(N),Yt.init(),dt=new Dv(N,Yt),de=new kx(N,Yt,t,dt),ct=new Pv(N,Yt),de.reversedDepthBuffer&&u&&ct.buffers.depth.setReversed(!0),L=N.createFramebuffer(),O=N.createFramebuffer(),G=N.createFramebuffer(),ye=new t_(N),kt=new xv,Wt=new Lv(N,Yt,ct,kt,de,dt,ye),R=new Jx(A),w=new Qm(N),Mt=new Bx(N,w),W=new jx(N,w,ye,Mt),it=new n_(N,W,w,Mt,ye),D=new e_(N,de,Wt),Q=new Hx(kt),et=new gv(A,R,Yt,de,Mt,Q),mt=new Ov(A,kt),_t=new vv,j=new Ev(Yt),It=new Ox(A,R,ct,it,p,l),gt=new Iv(A,it,de),bt=new Bv(N,ye,de,ct),K=new zx(N,Yt,ye),st=new Qx(N,Yt,ye),ye.programs=et.programs,A.capabilities=de,A.extensions=Yt,A.properties=kt,A.renderLists=_t,A.shadowMap=gt,A.state=ct,A.info=ye}x!==hn&&(C=new s_(x,e.width,e.height,o,i,r));let rt=new Qh(A,N);this.xr=rt,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let E=Yt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Yt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return xt},this.setPixelRatio=function(E){E===void 0||E===xt||(xt=E,this.setSize(Tt,Bt,!1))},this.getSize=function(E){return E.set(Tt,Bt)},this.setSize=function(E,B,Y=!0){if(rt.isPresenting){qt("WebGLRenderer: Can't change size while VR device is presenting.");return}Tt=E,Bt=B,e.width=Math.floor(E*xt),e.height=Math.floor(B*xt),Y===!0&&(e.style.width=E+"px",e.style.height=B+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,E,B)},this.getDrawingBufferSize=function(E){return E.set(Tt*xt,Bt*xt).floor()},this.setDrawingBufferSize=function(E,B,Y){Tt=E,Bt=B,xt=Y,e.width=Math.floor(E*Y),e.height=Math.floor(B*Y),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,E,B)},this.setEffects=function(E){if(x===hn){Xt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let B=0;B<E.length;B++)if(E[B].isOutputPass===!0){qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(ot)},this.getViewport=function(E){return E.copy(Vt)},this.setViewport=function(E,B,Y,X){E.isVector4?Vt.set(E.x,E.y,E.z,E.w):Vt.set(E,B,Y,X),ct.viewport(ot.copy(Vt).multiplyScalar(Pt()).round())},this.getScissor=function(E){return E.copy(jt)},this.setScissor=function(E,B,Y,X){E.isVector4?jt.set(E.x,E.y,E.z,E.w):jt.set(E,B,Y,X),ct.scissor(ht.copy(jt).multiplyScalar(Pt()).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(E){ct.setScissorTest(oe=E)},this.setOpaqueSort=function(E){Ut=E},this.setTransparentSort=function(E){pe=E},this.getClearColor=function(E){return E.copy(It.getClearColor())},this.setClearColor=function(){It.setClearColor(...arguments)},this.getClearAlpha=function(){return It.getClearAlpha()},this.setClearAlpha=function(){It.setClearAlpha(...arguments)},this.clear=function(E=!0,B=!0,Y=!0){let X=0;if(E){let q=!1;if(Z!==null){let vt=Z.texture.format;q=g.has(vt)}if(q){let vt=Z.texture.type,Lt=m.has(vt),yt=It.getClearColor(),Et=It.getClearAlpha(),Gt=yt.r,Zt=yt.g,le=yt.b;Lt?(v[0]=Gt,v[1]=Zt,v[2]=le,v[3]=Et,N.clearBufferuiv(N.COLOR,0,v)):(M[0]=Gt,M[1]=Zt,M[2]=le,M[3]=Et,N.clearBufferiv(N.COLOR,0,M))}else X|=N.COLOR_BUFFER_BIT}B&&(X|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(X|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&N.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),F=E},this.dispose=function(){e.removeEventListener("webglcontextlost",te,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",St,!1),C!==null&&C.dispose(),It.dispose(),_t.dispose(),j.dispose(),Wt.dispose(),kt.dispose(),R.dispose(),it.dispose(),W.dispose(),Mt.dispose(),bt.dispose(),et.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",wu),rt.removeEventListener("sessionend",Eu),Gi.stop()};function te(E){E.preventDefault(),Br("WebGLRenderer: Context Lost."),I=!0}function Ft(){Br("WebGLRenderer: Context Restored."),I=!1;let E=ye.autoReset,B=gt.enabled,Y=gt.autoUpdate,X=gt.needsUpdate,q=gt.type;$t(),ye.autoReset=E,gt.enabled=B,gt.autoUpdate=Y,gt.needsUpdate=X,gt.type=q}function St(E){Xt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ee(E){let B=E.target;B.removeEventListener("dispose",ee),Ne(B)}function Ne(E){An(E),kt.remove(E)}function An(E){let B=kt.get(E).programs;B!==void 0&&(B.forEach(function(Y){et.releaseProgram(Y)}),(E.isShaderMaterial||E.isNodeMaterial)&&et.releaseShaderCache(E))}this.renderBufferDirect=function(E,B,Y,X,q,vt){B===null&&(B=lt);let Lt=q.isMesh&&q.matrixWorld.determinantAffine()<0,yt=Up(E,B,Y,X,q);ct.setMaterial(X,Lt);let Et=Y.index,Gt=1;if(X.wireframe===!0){if(Et=W.getWireframeAttribute(Y),Et===void 0)return;Gt=2}let Zt=Y.drawRange,le=Y.attributes.position,Nt=Zt.start*Gt,re=(Zt.start+Zt.count)*Gt;vt!==null&&(Nt=Math.max(Nt,vt.start*Gt),re=Math.min(re,(vt.start+vt.count)*Gt)),Et!==null?(Nt=Math.max(Nt,0),re=Math.min(re,Et.count)):le!=null&&(Nt=Math.max(Nt,0),re=Math.min(re,le.count));let Le=re-Nt;if(Le<0||Le===1/0)return;Mt.setup(q,X,yt,Y,Et);let Se,Me=K;if(Et!==null&&(Se=w.get(Et),Me=st,Me.setIndex(Se)),q.isMesh)X.wireframe===!0?(ct.setLineWidth(X.wireframeLinewidth*Pt()),Me.setMode(N.LINES)):Me.setMode(N.TRIANGLES);else if(q.isLine){let $e=X.linewidth;$e===void 0&&($e=1),ct.setLineWidth($e*Pt()),q.isLineSegments?Me.setMode(N.LINES):q.isLineLoop?Me.setMode(N.LINE_LOOP):Me.setMode(N.LINE_STRIP)}else q.isPoints?Me.setMode(N.POINTS):q.isSprite&&Me.setMode(N.TRIANGLES);if(q.isBatchedMesh)if(Yt.get("WEBGL_multi_draw"))Me.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let $e=q._multiDrawStarts,Dt=q._multiDrawCounts,tn=q._multiDrawCount,xe=Et?w.get(Et).bytesPerElement:1,Vi=kt.get(X).currentProgram.getUniforms();for(let Ye=0;Ye<tn;Ye++)Vi.setValue(N,"_gl_DrawID",Ye),Me.render($e[Ye]/xe,Dt[Ye])}else if(q.isInstancedMesh)Me.renderInstances(Nt,Le,q.count);else if(Y.isInstancedBufferGeometry){let $e=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Dt=Math.min(Y.instanceCount,$e);Me.renderInstances(Nt,Le,Dt)}else Me.render(Nt,Le)};function Su(E,B,Y,X){F!==null&&E.isNodeMaterial&&F.setObject(X,E),ut===!0&&Q.setState(E,Y,!1),E.transparent===!0&&E.side===Ie&&E.forceSinglePass===!1?(E.side=We,E.needsUpdate=!0,yr(E,B,X),E.side=Yn,E.needsUpdate=!0,yr(E,B,X),E.side=Ie):yr(E,B,X)}this.compile=function(E,B,Y=null){Y===null&&(Y=E),F!==null&&F.renderStart(E,B,Y),S=j.get(Y),S.init(B),b.push(S),Y.traverseVisible(function(q){q.isLight&&q.layers.test(B.layers)&&(S.pushLight(q),q.castShadow&&S.pushShadow(q))}),E!==Y&&E.traverseVisible(function(q){q.isLight&&q.layers.test(B.layers)&&(S.pushLight(q),q.castShadow&&S.pushShadow(q))}),S.setupLights(),F!==null&&F.updateLights(S.state.lightsArray),At=this.localClippingEnabled,ut=Q.init(this.clippingPlanes,At),ut===!0&&Q.setGlobalState(this.clippingPlanes,B),F!==null&&gt.render(S.state.shadowsArray,Y,B);let X=new Set;return E.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let vt=q.material;if(vt)if(Array.isArray(vt))for(let Lt=0;Lt<vt.length;Lt++){let yt=vt[Lt];Su(yt,Y,B,q),X.add(yt)}else Su(vt,Y,B,q),X.add(vt)}),S=b.pop(),F!==null&&F.renderEnd(),X},this.compileAsync=function(E,B,Y=null){let X=this.compile(E,B,Y);return new Promise(q=>{function vt(){if(X.forEach(function(Lt){let Et=kt.get(Lt).currentProgram;(Et===void 0||Et.isReady())&&X.delete(Lt)}),X.size===0){q(E);return}setTimeout(vt,10)}Yt.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let vc=null;function Dp(E){vc&&vc(E)}function wu(){Gi.stop()}function Eu(){Gi.start()}let Gi=new Bf;Gi.setAnimationLoop(Dp),typeof self<"u"&&Gi.setContext(self),this.setAnimationLoop=function(E){vc=E,rt.setAnimationLoop(E),E===null?Gi.stop():Gi.start()},rt.addEventListener("sessionstart",wu),rt.addEventListener("sessionend",Eu),this.render=function(E,B){if(B!==void 0&&B.isCamera!==!0){Xt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;F!==null&&F.renderStart(E,B);let Y=rt.enabled===!0&&rt.isPresenting===!0,X=C!==null&&(Z===null||Y)&&C.begin(A,Z);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(B),B=rt.getCamera()),E.isScene===!0&&E.onBeforeRender(A,E,B,Z),S=j.get(E,b.length),S.init(B),S.state.textureUnits=Wt.getTextureUnits(),b.push(S),k.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?ft.setFromArrayCamera(B):nt.setFromProjectionMatrix(k,wn,B.reversedDepth),At=this.localClippingEnabled,ut=Q.init(this.clippingPlanes,At),T=_t.get(E,_.length),T.init(),_.push(T),this.info.render.frame++,rt.enabled===!0&&rt.isPresenting===!0){let Lt=A.xr.getDepthSensingMesh();Lt!==null&&yc(Lt,B,-1/0,A.sortObjects)}yc(E,B,0,A.sortObjects),T.finish(),F!==null&&F.updateLights(S.state.lightsArray),A.sortObjects===!0&&T.sort(Ut,pe),Rt=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,Rt&&It.addToRenderList(T,E),this.info.autoReset===!0&&this.info.reset(),ut===!0&&Q.beginShadows();let q=S.state.shadowsArray;if(gt.render(q,E,B),ut===!0&&Q.endShadows(),(X&&C.hasRenderPass())===!1){let Lt=T.opaque,yt=T.transmissive;if(S.setupLights(),B.isArrayCamera){let Et=B.cameras;if(yt.length>0)for(let Gt=0,Zt=Et.length;Gt<Zt;Gt++){let le=Et[Gt];Au(Lt,yt,E,le)}Rt&&It.render(E);for(let Gt=0,Zt=Et.length;Gt<Zt;Gt++){let le=Et[Gt];Tu(T,E,le,le.viewport)}}else yt.length>0&&Au(Lt,yt,E,B),Rt&&It.render(E),Tu(T,E,B)}Z!==null&&H===0&&(Wt.updateMultisampleRenderTarget(Z),Wt.updateRenderTargetMipmap(Z)),X&&C.end(A),E.isScene===!0&&E.onAfterRender(A,E,B),Mt.resetDefaultState(),V=-1,tt=null,b.pop(),b.length>0?(S=b[b.length-1],Wt.setTextureUnits(S.state.textureUnits),ut===!0&&Q.setGlobalState(A.clippingPlanes,S.state.camera)):S=null,_.pop(),_.length>0?T=_[_.length-1]:T=null,F!==null&&F.renderEnd()};function yc(E,B,Y,X){if(E.visible===!1)return;if(E.layers.test(B.layers)){if(E.isGroup)Y=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(B);else if(E.isLight)S.pushLight(E),E.castShadow&&S.pushShadow(E);else if(E.isSprite){let Lt=B.isArrayCamera?ft:nt;if(!E.frustumCulled||E.intersectsFrustum(Lt)){X&&$.setFromMatrixPosition(E.matrixWorld).applyMatrix4(k);let yt=it.update(E),Et=E.material;Et.visible&&T.push(E,yt,Et,Y,$.z,null,B)}}else if(E.isMesh||E.isLine||E.isPoints){let Lt=B.isArrayCamera?ft:nt;if(!E.frustumCulled||E.intersectsFrustum(Lt)){let yt=it.update(E),Et=E.material;if(X&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),$.copy(E.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),$.copy(yt.boundingSphere.center)),$.applyMatrix4(E.matrixWorld).applyMatrix4(k)),Array.isArray(Et)){let Gt=yt.groups;for(let Zt=0,le=Gt.length;Zt<le;Zt++){let Nt=Gt[Zt],re=Et[Nt.materialIndex];re&&re.visible&&T.push(E,yt,re,Y,$.z,Nt,B)}}else Et.visible&&T.push(E,yt,Et,Y,$.z,null,B)}}}let vt=E.children;for(let Lt=0,yt=vt.length;Lt<yt;Lt++)yc(vt[Lt],B,Y,X)}function Tu(E,B,Y,X){let{opaque:q,transmissive:vt,transparent:Lt}=E;S.setupLightsView(Y),ut===!0&&Q.setGlobalState(A.clippingPlanes,Y),X&&ct.viewport(ot.copy(X)),q.length>0&&Ia(q,B,Y),vt.length>0&&Ia(vt,B,Y),Lt.length>0&&Ia(Lt,B,Y),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function Au(E,B,Y,X){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[X.id]===void 0){let Nt=Yt.has("EXT_color_buffer_half_float")||Yt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[X.id]=new xn(1,1,{generateMipmaps:!0,type:Nt?Fn:hn,minFilter:ui,samples:Math.max(4,de.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ce.workingColorSpace})}let vt=S.state.transmissionRenderTarget[X.id],Lt=X.viewport||ot;vt.setSize(Lt.z*A.transmissionResolutionScale,Lt.w*A.transmissionResolutionScale);let yt=A.getRenderTarget(),Et=A.getActiveCubeFace(),Gt=A.getActiveMipmapLevel();A.setRenderTarget(vt),A.getClearColor(J),pt=A.getClearAlpha(),pt<1&&A.setClearColor(16777215,.5),A.clear(),Rt&&It.render(Y);let Zt=A.toneMapping;A.toneMapping=Zn;let le=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),S.setupLightsView(X),ut===!0&&Q.setGlobalState(A.clippingPlanes,X),Ia(E,Y,X),Wt.updateMultisampleRenderTarget(vt),Wt.updateRenderTargetMipmap(vt),Yt.has("WEBGL_multisampled_render_to_texture")===!1){let Nt=!1;for(let re=0,Le=B.length;re<Le;re++){let Se=B[re],{object:Me,geometry:$e,material:Dt,group:tn}=Se;if(Dt.side===Ie&&Me.layers.test(X.layers)){let xe=Dt.side;Dt.side=We,Dt.needsUpdate=!0,Ru(Me,Y,X,$e,Dt,tn),Dt.side=xe,Dt.needsUpdate=!0,Nt=!0}}Nt===!0&&(Wt.updateMultisampleRenderTarget(vt),Wt.updateRenderTargetMipmap(vt))}A.setRenderTarget(yt,Et,Gt),A.setClearColor(J,pt),le!==void 0&&(X.viewport=le),A.toneMapping=Zt}function Ia(E,B,Y){let X=B.isScene===!0?B.overrideMaterial:null;for(let q=0,vt=E.length;q<vt;q++){let Lt=E[q],{object:yt,geometry:Et,group:Gt}=Lt,Zt=Lt.material;Zt.allowOverride===!0&&X!==null&&(Zt=X),yt.layers.test(Y.layers)&&Ru(yt,B,Y,Et,Zt,Gt)}}function Ru(E,B,Y,X,q,vt){F!==null&&q.isNodeMaterial&&F.setObject(E,q),E.onBeforeRender(A,B,Y,X,q,vt),E.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),q.onBeforeRender(A,B,Y,X,E,vt),q.transparent===!0&&q.side===Ie&&q.forceSinglePass===!1?(q.side=We,q.needsUpdate=!0,A.renderBufferDirect(Y,B,X,q,E,vt),q.side=Yn,q.needsUpdate=!0,A.renderBufferDirect(Y,B,X,q,E,vt),q.side=Ie):A.renderBufferDirect(Y,B,X,q,E,vt),E.onAfterRender(A,B,Y,X,q,vt)}function Cu(E){let B=0;for(let Y of E)Y.texture!==null&&B++;return B}function yr(E,B,Y){B.isScene!==!0&&(B=lt);let X=kt.get(E),q=S.state.lights,vt=S.state.shadowsArray,Lt=q.state.version,yt=et.getParameters(E,q.state,vt,B,Y,S.state.lightProbeGridArray),Et=et.getProgramCacheKey(yt),Gt=X.programs;X.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?B.environment:null,X.fog=B.fog;let Zt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;X.envMap=R.get(E.envMap||X.environment,Zt),X.envMapRotation=X.environment!==null&&E.envMap===null?B.environmentRotation:E.envMapRotation,Gt===void 0&&(E.addEventListener("dispose",ee),Gt=new Map,X.programs=Gt,X.programVariants=new Map);let le=Gt.get(Et);if(le!==void 0){if(X.currentProgram===le&&X.lightsStateVersion===Lt)return Pu(E,yt),le}else yt.uniforms=et.getUniforms(E),F!==null&&E.isNodeMaterial&&F.build(E,Y,yt),E.onBeforeCompile(yt,A),le=et.acquireProgram(yt,Et),Gt.set(Et,le),X.uniforms=yt.uniforms;let Nt=X.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Nt.clippingPlanes=Q.uniform),Pu(E,yt),X.needsLights=Op(E),X.lightsStateVersion=Lt,X.needsLights&&(Nt.ambientLightColor.value=q.state.ambient,Nt.sunLights.value=q.state.sun,Nt.sunLightShadows.value=q.state.sunShadow,Nt.directionalLights.value=q.state.directional,Nt.directionalLightShadows.value=q.state.directionalShadow,Nt.spotLights.value=q.state.spot,Nt.spotLightShadows.value=q.state.spotShadow,Nt.rectAreaLights.value=q.state.rectArea,Nt.ltc_1.value=q.state.rectAreaLTC1,Nt.ltc_2.value=q.state.rectAreaLTC2,Nt.pointLights.value=q.state.point,Nt.pointLightShadows.value=q.state.pointShadow,Nt.hemisphereLights.value=q.state.hemi,Nt.sunShadowMatrix.value=q.state.sunShadowMatrix,Nt.sunShadowCascade.value=q.state.sunShadowCascade,Nt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Nt.spotLightMatrix.value=q.state.spotLightMatrix,Nt.spotLightMap.value=q.state.spotLightMap,Nt.pointShadowMatrix.value=q.state.pointShadowMatrix),X.numLightProbeGrids=Cu(S.state.lightProbeGridArray),X.currentProgram=le,X.uniformsList=null,le}function Np(E,B,Y,X,q){let vt=kt.get(E),Lt=vt.currentProgram.id+","+X+","+q,yt=vt.programVariants.get(Lt);return yt===void 0?(yt=yr(E,B,Y),vt.programVariants.set(Lt,yt)):(vt.currentProgram=yt,vt.uniformsList=null,vt.outputColorSpace=X,vt.toneMapping=q),yt}function Iu(E){if(E.uniformsList===null){let B=E.currentProgram.getUniforms();E.uniformsList=sr.seqWithValue(B.seq,E.uniforms)}return E.uniformsList}function Pu(E,B){let Y=kt.get(E);Y.outputColorSpace=B.outputColorSpace,Y.batching=B.batching,Y.batchingColor=B.batchingColor,Y.instancing=B.instancing,Y.instancingColor=B.instancingColor,Y.instancingMorph=B.instancingMorph,Y.skinning=B.skinning,Y.morphTargets=B.morphTargets,Y.morphNormals=B.morphNormals,Y.morphColors=B.morphColors,Y.morphTargetsCount=B.morphTargetsCount,Y.numClippingPlanes=B.numClippingPlanes,Y.numIntersection=B.numClipIntersection,Y.vertexAlphas=B.vertexAlphas,Y.vertexTangents=B.vertexTangents,Y.toneMapping=B.toneMapping}function Up(E,B,Y,X,q){B.isScene!==!0&&(B=lt),Wt.resetTextureUnits();let vt=B.fog,Lt=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?B.environment:null,yt=Z===null?A.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:ce.workingColorSpace,Et=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Gt=R.get(X.envMap||Lt,Et),Zt=X.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,le=!!Y.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Nt=!!Y.morphAttributes.position,re=!!Y.morphAttributes.normal,Le=!!Y.morphAttributes.color,Se=Zn;X.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Se=A.toneMapping);let Me=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,$e=Me!==void 0?Me.length:0,Dt=kt.get(X),tn=S.state.lights;if(ut===!0&&(At===!0||E!==tt)){let we=E===tt&&X.id===V;Q.setState(X,E,we)}let xe=!1,Vi=!1;X.version===Dt.__version?Dt.needsLights&&Dt.lightsStateVersion!==tn.state.version||q.isBatchedMesh&&Dt.batching===!1||!q.isBatchedMesh&&Dt.batching===!0||q.isBatchedMesh&&Dt.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Dt.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Dt.instancing===!1||!q.isInstancedMesh&&Dt.instancing===!0||q.isSkinnedMesh&&Dt.skinning===!1||!q.isSkinnedMesh&&Dt.skinning===!0||q.isInstancedMesh&&Dt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Dt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Dt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Dt.instancingMorph===!1&&q.morphTexture!==null||Dt.envMap!==Gt||X.fog===!0&&Dt.fog!==vt||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==Q.numPlanes||Dt.numIntersection!==Q.numIntersection)||Dt.vertexAlphas!==Zt||Dt.vertexTangents!==le||Dt.morphTargets!==Nt||Dt.morphNormals!==re||Dt.morphColors!==Le||Dt.morphTargetsCount!==$e||Dt.numLightProbeGrids!==Cu(S.state.lightProbeGridArray)?xe=!0:(Dt.outputColorSpace!==yt||Dt.toneMapping!==Se)&&(Vi=!0):(xe=!0,Dt.__version=X.version);let Ye=Dt.currentProgram;(xe===!0||Vi===!0)&&(Ye=Vi===!0?Np(X,B,q,yt,Se):yr(X,B,q),F&&X.isNodeMaterial&&F.onUpdateProgram(X,Ye,Dt));let Pa=!1,gi=!1,Wi=!1,fe=Ye.getUniforms(),ke=Dt.uniforms;if(ct.useProgram(Ye.program)&&(Pa=!0,gi=!0,Wi=!0),X.id!==V&&(V=X.id,gi=!0),Pa||tt!==E){ct.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),fe.setValue(N,"projectionMatrix",E.projectionMatrix),fe.setValue(N,"viewMatrix",E.matrixWorldInverse);let Oe=fe.map.cameraPosition;Oe!==void 0&&Oe.setValue(N,U.setFromMatrixPosition(E.matrixWorld)),de.logarithmicDepthBuffer&&fe.setValue(N,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&fe.setValue(N,"isOrthographic",E.isOrthographicCamera===!0),tt!==E&&(tt=E,gi=!0,Wi=!0)}if(Dt.needsLights&&(tn.state.sunShadowMap.length>0&&fe.setValue(N,"sunShadowMap",tn.state.sunShadowMap,Wt),tn.state.directionalShadowMap.length>0&&fe.setValue(N,"directionalShadowMap",tn.state.directionalShadowMap,Wt),tn.state.spotShadowMap.length>0&&fe.setValue(N,"spotShadowMap",tn.state.spotShadowMap,Wt),tn.state.pointShadowMap.length>0&&fe.setValue(N,"pointShadowMap",tn.state.pointShadowMap,Wt)),q.isSkinnedMesh){fe.setOptional(N,q,"bindMatrix"),fe.setOptional(N,q,"bindMatrixInverse");let we=q.skeleton;we&&(we.boneTexture===null&&we.computeBoneTexture(),fe.setValue(N,"boneTexture",we.boneTexture,Wt))}q.isBatchedMesh&&(fe.setOptional(N,q,"batchingTexture"),fe.setValue(N,"batchingTexture",q._matricesTexture,Wt),fe.setOptional(N,q,"batchingIdTexture"),fe.setValue(N,"batchingIdTexture",q._indirectTexture,Wt),fe.setOptional(N,q,"batchingColorTexture"),q._colorsTexture!==null&&fe.setValue(N,"batchingColorTexture",q._colorsTexture,Wt));let Rn=Y.morphAttributes;if((Rn.position!==void 0||Rn.normal!==void 0||Rn.color!==void 0)&&D.update(q,Y,Ye),(gi||Dt.receiveShadow!==q.receiveShadow)&&(Dt.receiveShadow=q.receiveShadow,fe.setValue(N,"receiveShadow",q.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&B.environment!==null&&(ke.envMapIntensity.value=B.environmentIntensity),ke.dfgLUT!==void 0&&(ke.dfgLUT.value=kv()),gi){if(fe.setValue(N,"toneMappingExposure",A.toneMappingExposure),Dt.needsLights&&Fp(ke,Wi),vt&&X.fog===!0&&mt.refreshFogUniforms(ke,vt),mt.refreshMaterialUniforms(ke,X,xt,Bt,S.state.transmissionRenderTarget[E.id]),Dt.needsLights&&Dt.numLightProbeGrids>0){let we=y,Oe=0;for(let Bn of S.state.lightProbeGridArray)Bn.texture!==null&&(we.textures[Oe]=Bn.texture,we.min[Oe]=Bn.boundingBox.min,we.max[Oe]=Bn.boundingBox.max,we.resolution[Oe]=Bn.resolution,we.intensity[Oe]=Bn.intensity,Oe++);for(let Bn in we)we[Bn].length=Oe;ke.probesSH.value=we.textures,ke.probesMin.value=we.min,ke.probesMax.value=we.max,ke.probesResolution.value=we.resolution,ke.probesIntensity.value=we.intensity}sr.upload(N,Iu(Dt),ke,Wt)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(sr.upload(N,Iu(Dt),ke,Wt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&fe.setValue(N,"center",q.center),fe.setValue(N,"modelViewMatrix",q.modelViewMatrix),fe.setValue(N,"normalMatrix",q.normalMatrix),fe.setValue(N,"modelMatrix",q.matrixWorld),X.uniformsGroups!==void 0){let we=X.uniformsGroups;for(let Oe=0,Bn=we.length;Oe<Bn;Oe++){let Du=we[Oe];bt.update(Du,Ye),bt.bind(Du,Ye)}}return Ye}function Fp(E,B){E.ambientLightColor.needsUpdate=B,E.sunLights.needsUpdate=B,E.sunLightShadows.needsUpdate=B,E.directionalLights.needsUpdate=B,E.directionalLightShadows.needsUpdate=B,E.pointLights.needsUpdate=B,E.pointLightShadows.needsUpdate=B,E.spotLights.needsUpdate=B,E.spotLightShadows.needsUpdate=B,E.rectAreaLights.needsUpdate=B,E.hemisphereLights.needsUpdate=B}function Op(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(E,B,Y){let X=kt.get(E);X.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),kt.get(E.texture).__webglTexture=B,kt.get(E.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:Y,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,B){let Y=kt.get(E);Y.__webglFramebuffer=B,Y.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(E,B=0,Y=0){Z=E,z=B,H=Y;let X=null,q=!1,vt=!1;if(E){let yt=kt.get(E);if(yt.__useDefaultFramebuffer!==void 0){ct.bindFramebuffer(N.FRAMEBUFFER,yt.__webglFramebuffer),ot.copy(E.viewport),ht.copy(E.scissor),zt=E.scissorTest,ct.viewport(ot),ct.scissor(ht),ct.setScissorTest(zt),V=-1;return}else if(yt.__webglFramebuffer===void 0)Wt.setupRenderTarget(E);else if(yt.__hasExternalTextures)Wt.rebindTextures(E,kt.get(E.texture).__webglTexture,kt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Zt=E.depthTexture;if(yt.__boundDepthTexture!==Zt){if(Zt!==null&&kt.has(Zt)&&(E.width!==Zt.image.width||E.height!==Zt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Wt.setupDepthRenderbuffer(E)}}let Et=E.texture;(Et.isData3DTexture||Et.isDataArrayTexture||Et.isCompressedArrayTexture)&&(vt=!0);let Gt=kt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Gt[B])?X=Gt[B][Y]:X=Gt[B],q=!0):E.samples>0&&Wt.useMultisampledRTT(E)===!1?X=kt.get(E).__webglMultisampledFramebuffer:Array.isArray(Gt)?X=Gt[Y]:X=Gt,ot.copy(E.viewport),ht.copy(E.scissor),zt=E.scissorTest}else ot.copy(Vt).multiplyScalar(xt).round(),ht.copy(jt).multiplyScalar(xt).round(),zt=oe;if(Y!==0&&(X=L),ct.bindFramebuffer(N.FRAMEBUFFER,X)&&ct.drawBuffers(E,X),ct.viewport(ot),ct.scissor(ht),ct.setScissorTest(zt),q){let yt=kt.get(E.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+B,yt.__webglTexture,Y)}else if(vt){let yt=B;for(let Et=0;Et<E.textures.length;Et++){let Gt=kt.get(E.textures[Et]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Et,Gt.__webglTexture,Y,yt)}}else if(E!==null&&Y!==0){let yt=kt.get(E.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,yt.__webglTexture,Y)}V=-1};function Lu(E){let B=kt.get(E);return(B.__readFormat!==E.format||B.__readType!==E.type)&&(B.__readFormat=E.format,B.__readType=E.type,B.__formatReadable=de.textureFormatReadable(E.format),B.__typeReadable=de.textureTypeReadable(E.type)),B}this.readRenderTargetPixels=function(E,B,Y,X,q,vt,Lt,yt=0){if(!(E&&E.isWebGLRenderTarget)){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=kt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Lt!==void 0&&(Et=Et[Lt]),Array.isArray(Et)&&(Et=Et[0]),Et){let Gt=ct.getBoundFramebuffer(N.READ_FRAMEBUFFER);ct.bindFramebuffer(N.READ_FRAMEBUFFER,Et);try{let Zt=E.textures[yt],le=Zt.format,Nt=Zt.type;E.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+yt);let re=Lu(Zt);if(re.__formatReadable===!1){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(re.__typeReadable===!1){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=E.width-X&&Y>=0&&Y<=E.height-q&&N.readPixels(B,Y,X,q,dt.convert(le),dt.convert(Nt),vt)}finally{ct.bindFramebuffer(N.READ_FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(E,B,Y,X,q,vt,Lt,yt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=kt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Lt!==void 0&&(Et=Et[Lt]),Array.isArray(Et)&&(Et=Et[0]),Et)if(B>=0&&B<=E.width-X&&Y>=0&&Y<=E.height-q){let Gt=ct.getBoundFramebuffer(N.READ_FRAMEBUFFER);ct.bindFramebuffer(N.READ_FRAMEBUFFER,Et);let Zt=E.textures[yt],le=Zt.format,Nt=Zt.type;E.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+yt);let re=Lu(Zt);if(re.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(re.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Le=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Le),N.bufferData(N.PIXEL_PACK_BUFFER,vt.byteLength,N.STREAM_READ),N.readPixels(B,Y,X,q,dt.convert(le),dt.convert(Nt),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),ct.bindFramebuffer(N.READ_FRAMEBUFFER,Gt);let Se=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await sf(N,Se,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Le),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,vt),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(Le),N.deleteSync(Se),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,B=null,Y=0){let X=Math.pow(2,-Y),q=Math.floor(E.image.width*X),vt=Math.floor(E.image.height*X),Lt=B!==null?B.x:0,yt=B!==null?B.y:0;Wt.setTexture2D(E,0),ct.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,Y,0,0,Lt,yt,q,vt),ct.unbindTexture()},this.copyTextureToTexture=function(E,B,Y=null,X=null,q=0,vt=0){let Lt,yt,Et,Gt,Zt,le,Nt,re,Le,Se=E.isCompressedTexture?E.mipmaps[vt]:E.image;if(Y!==null)Lt=Y.max.x-Y.min.x,yt=Y.max.y-Y.min.y,Et=Y.isBox3?Y.max.z-Y.min.z:1,Gt=Y.min.x,Zt=Y.min.y,le=Y.isBox3?Y.min.z:0;else{let fe=Math.pow(2,-q);Lt=Math.floor(E.width*fe),yt=Math.floor(E.height*fe),E.isDataArrayTexture?Et=Se.depth:E.isData3DTexture?Et=Math.floor(Se.depth*fe):Et=1,Gt=0,Zt=0,le=0}X!==null?(Nt=X.x,re=X.y,Le=X.z):(Nt=0,re=0,Le=0);let Me=dt.convert(B.format),$e=dt.convert(B.type),Dt;B.isData3DTexture?(Wt.setTexture3D(B,0),Dt=N.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Wt.setTexture2DArray(B,0),Dt=N.TEXTURE_2D_ARRAY):(Wt.setTexture2D(B,0),Dt=N.TEXTURE_2D),ct.activeTexture(N.TEXTURE0),ct.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,B.flipY),ct.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),ct.pixelStorei(N.UNPACK_ALIGNMENT,B.unpackAlignment);let tn=ct.getParameter(N.UNPACK_ROW_LENGTH),xe=ct.getParameter(N.UNPACK_IMAGE_HEIGHT),Vi=ct.getParameter(N.UNPACK_SKIP_PIXELS),Ye=ct.getParameter(N.UNPACK_SKIP_ROWS),Pa=ct.getParameter(N.UNPACK_SKIP_IMAGES);ct.pixelStorei(N.UNPACK_ROW_LENGTH,Se.width),ct.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Se.height),ct.pixelStorei(N.UNPACK_SKIP_PIXELS,Gt),ct.pixelStorei(N.UNPACK_SKIP_ROWS,Zt),ct.pixelStorei(N.UNPACK_SKIP_IMAGES,le);let gi=E.isDataArrayTexture||E.isData3DTexture,Wi=B.isDataArrayTexture||B.isData3DTexture;if(E.isDepthTexture){let fe=kt.get(E),ke=kt.get(B),Rn=kt.get(fe.__renderTarget),we=kt.get(ke.__renderTarget);ct.bindFramebuffer(N.READ_FRAMEBUFFER,Rn.__webglFramebuffer),ct.bindFramebuffer(N.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let Oe=0;Oe<Et;Oe++)gi&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,kt.get(E).__webglTexture,q,le+Oe),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,kt.get(B).__webglTexture,vt,Le+Oe)),N.blitFramebuffer(Gt,Zt,Gt+Lt,Zt+yt,Nt,re,Nt+Lt,re+yt,N.DEPTH_BUFFER_BIT,N.NEAREST);ct.bindFramebuffer(N.READ_FRAMEBUFFER,null),ct.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(q!==0||E.isRenderTargetTexture||kt.has(E)){let fe=kt.get(E),ke=kt.get(B);ct.bindFramebuffer(N.READ_FRAMEBUFFER,O),ct.bindFramebuffer(N.DRAW_FRAMEBUFFER,G);for(let Rn=0;Rn<Et;Rn++)gi?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,fe.__webglTexture,q,le+Rn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,fe.__webglTexture,q),Wi?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ke.__webglTexture,vt,Le+Rn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ke.__webglTexture,vt),q!==0?N.blitFramebuffer(Gt,Zt,Gt+Lt,Zt+yt,Nt,re,Nt+Lt,re+yt,N.COLOR_BUFFER_BIT,N.NEAREST):Wi?N.copyTexSubImage3D(Dt,vt,Nt,re,Le+Rn,Gt,Zt,Lt,yt):N.copyTexSubImage2D(Dt,vt,Nt,re,Gt,Zt,Lt,yt);ct.bindFramebuffer(N.READ_FRAMEBUFFER,null),ct.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Wi?E.isDataTexture||E.isData3DTexture?N.texSubImage3D(Dt,vt,Nt,re,Le,Lt,yt,Et,Me,$e,Se.data):B.isCompressedArrayTexture?N.compressedTexSubImage3D(Dt,vt,Nt,re,Le,Se.width,Se.height,Et,Me,Se.data):N.texSubImage3D(Dt,vt,Nt,re,Le,Lt,yt,Et,Me,$e,Se):E.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,vt,Nt,re,Lt,yt,Me,$e,Se.data):E.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,vt,Nt,re,Se.width,Se.height,Me,Se.data):N.texSubImage2D(N.TEXTURE_2D,vt,Nt,re,Lt,yt,Me,$e,Se);ct.pixelStorei(N.UNPACK_ROW_LENGTH,tn),ct.pixelStorei(N.UNPACK_IMAGE_HEIGHT,xe),ct.pixelStorei(N.UNPACK_SKIP_PIXELS,Vi),ct.pixelStorei(N.UNPACK_SKIP_ROWS,Ye),ct.pixelStorei(N.UNPACK_SKIP_IMAGES,Pa),vt===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&N.generateMipmap(Dt),ct.unbindTexture()},this.initRenderTarget=function(E){kt.get(E).__webglFramebuffer===void 0&&Wt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Wt.setTextureCube(E,0):E.isData3DTexture?Wt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Wt.setTexture2DArray(E,0):Wt.setTexture2D(E,0),ct.unbindTexture()},this.resetState=function(){z=0,H=0,Z=null,ct.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}};var an={H:10,V:4},Qn=s=>s*an.V/an.H*100,ba=s=>s/100*an.H/an.V,Ct={W:1760,D:1100,CELL:4,STUB:210,WATER:0},Zf=Math.PI/180,or=(s,t,e,n,i)=>({id:s,name:t,kind:"curve",R:e,angle:n*Zf,dir:i,len:e*n*Zf}),hs=[or("tl","Tight curve",90,30,-1),or("ml","Medium curve",200,25,-1),or("bl","Broad curve",450,18,-1),{id:"s",name:"Short straight",kind:"straight",len:40},{id:"m",name:"Medium straight",kind:"straight",len:80},{id:"l",name:"Long straight",kind:"straight",len:160},or("br","Broad curve",450,18,1),or("mr","Medium curve",200,25,1),or("tr","Tight curve",90,30,1)],Jf=Object.fromEntries(hs.map(s=>[s.id,s])),yn={SAMPLE:4,EASE:24,BRIDGE_AT:5,TUNNEL_AT:10,WATER_CLEAR:5,MAX_BRIDGE:75,GRADE_STEP:.5,CONNECT_RANGE:330},lr={ground:.03,earth:.0012,bridge:.12,bridgeH:.003,tunnel:.3},Mn={consolidation:{name:"Consolidation 2-8-0",tag:"Pulls hardest",TE:205,P:1250,mass:130,vmax:75,len:25.6},pacific:{name:"Pacific 4-6-2",tag:"Runs fastest",TE:150,P:1900,mass:150,vmax:120,len:28.2}},Di={hopper:{name:"Coal hopper",short:"Hopper",tare:20,load:60,pax:0,len:11.2},boxcar:{name:"Boxcar",short:"Boxcar",tare:20,load:60,pax:0,len:12.2},logs:{name:"Log flat",short:"Logs",tare:20,load:60,pax:0,len:12.6},tank:{name:"Tank car",short:"Tank",tare:20,load:60,pax:0,len:11.6},coach:{name:"Passenger coach",short:"Coach",tare:38,load:0,pax:60,len:17.6}},tu=["hopper","boxcar","logs","tank"],Fe={steam:{name:"Steam train",minR:80,maxGrade:4,costMul:1,brake:.35,accel:.4,timeScale:13,maxCars:14},speed:{name:"High-speed train",minR:180,maxGrade:3.5,costMul:3,brake:.7,accel:.9,timeScale:8,maxCars:6,TE:420,P:13e3,vmax:320,endMass:68,midMass:52,endLen:24,midLen:21,paxMid:90,paxEnd:40}},fi={valley:{name:"Willow Valley",blurb:"Rolling farmland cut by a wide river.",from:"Alder Mill",to:"Fairhaven"},mountain:{name:"Granite Pass",blurb:"A river gorge, then a wall of peaks with one gap through.",from:"Ironbridge",to:"Summit Falls"}},Kf=[{id:"v-freight",env:"valley",seed:7,train:"steam",type:"freight",title:"Coal for Fairhaven",goal:{tons:540},budget:80},{id:"v-coach",env:"valley",seed:7,train:"steam",type:"coach",title:"The Market Day train",goal:{pax:360,time:630},budget:66},{id:"v-speed",env:"valley",seed:7,train:"speed",type:"speed",title:"Valley Express",goal:{time:310},budget:245},{id:"m-freight",env:"mountain",seed:3,train:"steam",type:"freight",title:"Ore over the pass",goal:{tons:420},budget:84},{id:"m-coach",env:"mountain",seed:3,train:"steam",type:"coach",title:"The Summit Mail",goal:{pax:240,time:690},budget:78},{id:"m-speed",env:"mountain",seed:3,train:"speed",type:"speed",title:"Granite Bullet",goal:{time:330},budget:300}],jf={valley:{freight:{tons:480},coach:{pax:300,time:660},speed:{time:330}},mountain:{freight:{tons:420},coach:{pax:240,time:720},speed:{time:345}}};function cr(s){let t=s*2654435761>>>0||1;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Jl(s){let t=cr(s),e=new Uint8Array(512),n=new Float32Array(512),i=Array.from({length:256},(c,h)=>h);for(let c=255;c>0;c--){let h=t()*(c+1)|0;[i[c],i[h]]=[i[h],i[c]]}for(let c=0;c<512;c++)e[c]=i[c&255];for(let c=0;c<256;c++){let h=t()*Math.PI*2;n[c*2]=Math.cos(h),n[c*2+1]=Math.sin(h)}let r=c=>c*c*c*(c*(c*6-15)+10),a=(c,h)=>{let f=Math.floor(c),u=Math.floor(h),d=c-f,p=h-u,x=f&255,g=u&255,m=(b,C,A,I)=>{let F=e[e[b&255]+(C&255)];return n[F*2]*A+n[F*2+1]*I},v=r(d),M=r(p),y=m(x,g,d,p),T=m(x+1,g,d-1,p),S=m(x,g+1,d,p-1),_=m(x+1,g+1,d-1,p-1);return((y+(T-y)*v)*(1-M)+(S+(_-S)*v)*M)*1.5};return{n2:a,fbm:(c,h,f=4)=>{let u=0,d=1,p=0;for(let x=0;x<f;x++)u+=d*a(c,h),p+=d,d*=.5,c=c*2.03+17.1,h=h*2.03+9.7;return u/p},ridge:(c,h,f=4)=>{let u=0,d=1,p=0;for(let x=0;x<f;x++){let g=1-Math.abs(a(c,h));u+=d*g*g,p+=d,d*=.5,c=c*2.05+31.7,h=h*2.05+5.3}return u/p}}}var Pe=(s,t,e)=>s<t?t:s>e?e:s,hr=(s,t,e)=>s+(t-s)*e,Xe=(s,t,e)=>{let n=Pe((e-s)/(t-s),0,1);return n*n*(3-2*n)};var Kl=class{constructor(t,e){this.env=t,this.seed=e,this.nx=Math.round(Ct.W/Ct.CELL)+1,this.nz=Math.round(Ct.D/Ct.CELL)+1,this.h=new Float32Array(this.nx*this.nz);let n=Jl(e*31+(t==="valley"?1:2)),i=cr(e+100);this.N=n;let r=i()*6.28,a=Ct.D*(.38+i()*.24),o=Ct.D*(.34+i()*.32),l=(i()-.5)*.3,c=(i()-.5)*.4;this.river=t==="valley"?p=>660+110*Math.sin(p/200+r)+34*Math.sin(p/83+r*2):p=>505+55*Math.sin(p/190+r)+20*Math.sin(p/71+r*2),this.passZ=p=>Ct.D/2+125*Math.sin((p-900)/150+r);let h=t==="valley"?this.valley.bind(this):this.mountain.bind(this),f=(p,x)=>{let g=0;for(let m=0;m<9;m++)g+=h(p+(m%3-1)*40,x+((m/3|0)-1)*40);return g/9},u=245,d=1505;this.A={x:u,z:a,th:l,y:Pe(f(u-60,a),9,t==="valley"?17:38)},this.B={x:d,z:o,th:c,y:Pe(f(d+60,o),9,t==="valley"?20:46)};for(let p=0;p<this.nz;p++)for(let x=0;x<this.nx;x++){let g=x*Ct.CELL,m=p*Ct.CELL,v=h(g,m);for(let[M,y]of[[this.A,-1],[this.B,1]]){let T=M.x+Math.cos(M.th)*Ct.STUB*y,S=M.z+Math.sin(M.th)*Ct.STUB*y,_=jl(g,m,M.x,M.z,T,S),b=Xe(34,120,_);b<1&&(v=hr(M.y-.55,v,b))}this.h[p*this.nx+x]=v}}valley(t,e){let n=this.N,i=17+n.fbm(t/330,e/330,3)*38+n.fbm(t/120,e/120,3)*13,r=Math.exp(-(((t-1080-70*Math.sin(e/170))/130)**2));i+=r*(14+48*Xe(-.35,.4,n.n2(e/190+3.3,7.7))),i=i<6?3+3*Math.exp((i-6)/3):i;let a=Math.abs(t-this.river(e))*.92,o=21;return i=hr(3.2+n.n2(t/60,e/60),i,Xe(o,150,a)),hr(-6,i,Xe(o*.5,o*1.3,a))}mountain(t,e){let n=this.N,i=36+n.fbm(t/300,e/300,3)*18+n.fbm(t/90,e/90,3)*5,r=Math.exp(-Math.pow(Math.abs(t-960)/270,2.6)),a=Math.abs(e-this.passZ(t)),o=Xe(16,170,a),l=60+110*n.ridge(t/260,e/260,5);i+=r*(o*l+27);let c=Math.max(Xe(210,0,e),Xe(Ct.D-210,Ct.D,e));i+=c*c*(30+80*n.ridge(t/220+9,e/220,4));let h=Math.abs(t-this.river(e))*.95+n.n2(t/40,e/40)*5;return i=hr(4,i,Xe(14,72,h)),hr(-7,i,Xe(8,20,h))}at(t,e){let n=Pe(t/Ct.CELL,0,this.nx-1.001),i=Pe(e/Ct.CELL,0,this.nz-1.001),r=n|0,a=i|0,o=n-r,l=i-a,c=a*this.nx+r,h=this.h;return(h[c]*(1-o)+h[c+1]*o)*(1-l)+(h[c+this.nx]*(1-o)+h[c+this.nx+1]*o)*l}};function jl(s,t,e,n,i,r){let a=i-e,o=r-n,l=Pe(((s-e)*a+(t-n)*o)/(a*a+o*o),0,1);return Math.hypot(s-e-a*l,t-n-o*l)}function Hv(s){return[{len:s.len,k:s.kind==="curve"?s.dir/s.R:0}]}function eu(s,t,e){let n=[],{x:i,z:r,th:a}=s,o=0;for(let l of t){let c=Math.max(2,Math.ceil(l.len/e));for(let f=n.length?1:0;f<=c;f++){let u=l.len*f/c,d=a+l.k*u,p,x;Math.abs(l.k)<1e-7?(p=i+Math.cos(a)*u,x=r+Math.sin(a)*u):(p=i+(Math.sin(d)-Math.sin(a))/l.k,x=r-(Math.cos(d)-Math.cos(a))/l.k),n.push({x:p,z:x,th:d,k:l.k,s:o+u})}let h=n[n.length-1];i=h.x,r=h.z,a=h.th,o+=l.len}return n}function nu(s,t,e,n,i){let r=s[s.length-1].s,a=Math.min(yn.EASE,r*(i===void 0?.6:.4));for(let o of s){let l=o.s;if(l<a?(o.y=t+e*l+(n-e)*l*l/(2*a),o.g=e+(n-e)*l/a):(o.y=t+(e+n)/2*a+n*(l-a),o.g=n),i!==void 0&&l>r-a){let c=l-(r-a);o.y+=(i-n)*c*c/(2*a),o.g=n+(i-n)*c/a}}}var Ni=0,Ui=1,qe=2;function Qf(s,t){for(let[e,n]of[[qe,26],[Ni,9]])for(let i=0;i<s.length;){if(s[i].w!==e){i++;continue}let r=i;for(;r<s.length-1&&s[r+1].w===e;)r++;let a=i>0&&r<s.length-1;if(s[r].s-s[i].s<n&&(a||t)){let l=e===qe?Ni:a&&s[i-1].w===s[r+1].w?s[i-1].w:e;for(let c=i;c<=r;c++)s[c].w=l}i=r+1}}function tp(s,t,e){for(let l of s){l.gy=t.at(l.x,l.z);let c=l.y-l.gy;l.w=l.gy<Ct.WATER+.3||c>yn.BRIDGE_AT?Ui:c<-yn.TUNNEL_AT?qe:Ni}Qf(s);let n=0,i=0,r=0,a=null,o=0;for(let l=0;l<s.length;l++){let c=s[l],h=c.y-c.gy,f=c.gy<Ct.WATER+.3;if(c.y<Ct.WATER+yn.WATER_CLEAR&&(f||c.w!==Ni||c.y<1.5)&&(a="Too low over water"),h>yn.MAX_BRIDGE&&(a="Too high above the ground"),(c.x<12||c.z<12||c.x>Ct.W-12||c.z>Ct.D-12)&&(a="Off the edge of the map"),o=Math.max(o,h),!l)continue;let u=c.s-s[l-1].s;c.w===Ui?(n+=u*(lr.bridge+lr.bridgeH*Math.max(0,h)),i+=u):c.w===qe?(n+=u*lr.tunnel,r+=u):n+=u*(lr.ground+lr.earth*Math.pow(Math.abs(h),1.5))}return{cost:n*e,bridge:i,tunnel:r,bad:a,maxH:o}}function ep(s,t,e,n,i){let r=tp(t,e,n.costMul),a=t.length-1,o=t[a],l=o.s,c=-9,h=9,f=0,u=0;for(let d=0;d<=a;d++){let p=t[d];c=Math.max(c,p.g),h=Math.min(h,p.g),f=Math.max(f,Math.abs(p.k)),d&&(u+=Math.max(0,p.y-t[d-1].y))}return{def:s,samples:t,len:l,end:{x:o.x,z:o.z,th:o.th,y:o.y,g:o.g},...r,grade:Qn(Math.abs(h)>c?h:c),minR:f?1/f:1/0,climb:u,blocked:r.bad,...i}}function Gv(s,t,e,n,i){let r=n.maxGrade,a=eu(t,s,8),o=a[a.length-1],l=[];for(let u=0;u<=4;u++)l.push(e.at(o.x+Math.cos(o.th)*u*18,o.z+Math.sin(o.th)*u*18));let c=l.reduce((u,d)=>u+Math.max(d,Ct.WATER+yn.WATER_CLEAR+1),0)/l.length,h=0,f=1/0;for(let u=-r;u<=r+1e-6;u+=.25){nu(a,t.y,t.g,ba(u));let d=tp(a,e,1),p=Math.abs(o.y-c),x=d.cost+(d.bad?50:0)+p*.09+o.s*.014*Math.max(0,Math.abs(u)-i)**1.2+o.s*.002*Math.abs(u);x<f&&(f=x,h=u)}return h}function iu(s,t,e,n,i,r=1.5){let a=Hv(s),o=e==="fit"?Gv(a,t,n,i,r):Pe(e,-i.maxGrade,i.maxGrade),l=eu(t,a,yn.SAMPLE);nu(l,t.y,t.g,ba(o));let c=ep(s,l,n,i,{G:o});return s.R&&s.R<i.minR&&(c.blocked="Too sharp for this train"),c}function Vv(s,t){let e=Math.cos(s.th),n=Math.sin(s.th),i=Math.cos(t.th),r=Math.sin(t.th),a=t.x-s.x,o=t.z-s.z,l=e+i,c=n+r,h=a*l+o*c,f=a*a+o*o,u=2*(1-(e*i+n*r));if(a*e+o*n<=0||a*i+o*r<=0)return null;let d;if(u<1e-6){let M=a*i+o*r;d=f/(4*M)}else d=(-h+Math.sqrt(h*h+u*f))/u;if(!(d>0)||!isFinite(d))return null;let p=(s.x+e*d+t.x-i*d)/2,x=(s.z+n*d+t.z-r*d)/2,g=(M,y,T,S,_,b)=>{let C=_-M,A=b-y,I=C*C+A*A,F=T*A-S*C,L=T*C+S*A,O=2*F/I,G=2*Math.atan2(F,L);return{k:Math.abs(O)<1e-6?0:O,len:Math.abs(O)<1e-6?Math.sqrt(I):G/O}},m=g(s.x,s.z,e,n,p,x),v=g(t.x,t.z,-i,-r,p,x);return[m,{len:v.len,k:-v.k}]}var Wv={id:"join",name:"Join the station",kind:"join"};function su(s,t,e,n){let i=Math.hypot(t.x-s.x,t.z-s.z);if(i>yn.CONNECT_RANGE||i<4)return null;let r=Vv(s,t);if(!r||r.some(u=>!(u.len>0)||u.len>500||Math.abs(u.k*u.len)>2.2))return{why:"Turn to face the station"};let a=r[0].len+r[1].len;if(Math.min(...r.map(u=>u.k?1/Math.abs(u.k):1/0))<n.minR)return{why:"Too sharp a turn to join from here"};let l=Math.min(yn.EASE,a*.4),c=(t.y-s.y-s.g*l/2)/(a-l);if(Math.abs(Qn(c))>n.maxGrade+.01)return{why:`Station is ${Math.round(Math.abs(t.y-s.y)*an.V)} m ${t.y>s.y?"above":"below"} you. Too steep to join`};let h=eu(s,r,yn.SAMPLE);nu(h,s.y,s.g,c,0);let f=ep(Wv,h,e,n,{G:Qn(c),joins:!0});return f.blocked?{why:f.blocked}:f}var us=class{constructor(t,e){this.terrain=t,this.train=Fe[e],this.trainId=e,this.pieces=[],this.start={...t.A,g:0}}get head(){return this.pieces.length?this.pieces[this.pieces.length-1].end:this.start}get done(){return this.pieces.length>0&&!!this.pieces[this.pieces.length-1].joins}clash(t){let e=[],n=this.start,i=0;for(let r=this.pieces.length-1;r>=0;r--){let a=this.pieces[r];for(let o of a.samples)e.push({x:o.x,z:o.z,y:o.y,back:i+a.len-o.s});i+=a.len}for(let r=8;r<Ct.STUB;r+=8)e.push({x:n.x-Math.cos(n.th)*r,z:n.z-Math.sin(n.th)*r,y:n.y,back:i+r});for(let r of e)for(let a of t.samples)if(!(r.back+a.s<52)&&Math.abs(a.x-r.x)<8&&Math.abs(a.z-r.z)<8&&Math.abs(a.y-r.y)<8)return!0;return!1}piece(t,e,n){let i=iu(Jf[t],this.head,e,this.terrain,this.train,n);return!i.blocked&&this.pieces.length>1&&this.clash(i)&&(i.blocked="Runs into your own track"),i}fan(t,e){return hs.map(n=>this.piece(n.id,t,e))}connect(){return su(this.head,this.terrain.B,this.terrain,this.train)}add(t){if(t.blocked)throw new Error(t.blocked);return this.pieces.push(t),t}undo(){return this.pieces.pop()}serialize(){return this.pieces.map(t=>t.joins?["join"]:[t.def.id,t.G])}restore(t){for(let[e,n]of t){let i=e==="join"?this.connect():this.piece(e,n);if(!i||i.why||i.blocked)break;this.pieces.push(i)}}totals(){let t={len:0,climb:0,drop:0,cost:0,bridge:0,tunnel:0,steep:0,minR:1/0};for(let e of this.pieces)t.len+=e.len,t.climb+=e.climb,t.cost+=e.cost,t.bridge+=e.bridge,t.tunnel+=e.tunnel,t.steep=Math.max(t.steep,Qn(Math.max(...e.samples.map(n=>n.g)))),t.minR=Math.min(t.minR,e.minR);return t}},dn=class{constructor(t,e=t.done,n){let{A:i,B:r}=t.terrain,a=[],o=(c,h,f)=>{for(let u=h;u<=f;u+=6)a.push({x:c.x+Math.cos(c.th)*u,z:c.z+Math.sin(c.th)*u,y:c.y,th:c.th,k:0,g:0,w:0,s:0,gy:c.y})};o(i,-Ct.STUB,-6),this.from=Ct.STUB;for(let c of n?[...t.pieces,n]:t.pieces)for(let h=a.length>Ct.STUB/6?1:0;h<c.samples.length;h++)a.push({...c.samples[h]});if(e||n?.joins){let c=a[a.length-1].th,h=r.th+Math.round((c-r.th)/(2*Math.PI))*2*Math.PI;o({...r,th:h},6,Ct.STUB)}let l=0;a[0].s=0;for(let c=1;c<a.length;c++){let h=a[c-1],f=a[c];l+=Math.hypot(f.x-h.x,f.z-h.z),f.s=l}Qf(a,!0),this.pts=a,this.len=l,this.to=e||n?.joins?l-Ct.STUB:l,this.i=0}at(t,e={}){let n=this.pts;t=Pe(t,0,this.len);let i=this.i;for(i>=n.length-1&&(i=0);i>0&&n[i].s>t;)i--;for(;i<n.length-2&&n[i+1].s<t;)i++;this.i=i;let r=n[i],a=n[i+1],o=Pe((t-r.s)/(a.s-r.s||1),0,1);return e.x=r.x+(a.x-r.x)*o,e.y=r.y+(a.y-r.y)*o,e.z=r.z+(a.z-r.z)*o,e.th=r.th+(a.th-r.th)*o,e.g=r.g+(a.g-r.g)*o,e.k=o<.5?r.k:a.k,e.w=o<.5?r.w:a.w,e.s=t,e}};var ip=9.81,sp=.004,Xv=.7,ru=s=>4.47*Math.sqrt(s*an.H);function Fi(s,t){let e=Fe[s],n=[];if(s==="steam"){let i=Mn[t.engine];n.push({type:t.engine,len:i.len,mass:i.mass});let r=0,a=0;for(let o of t.cars){let l=Di[o];n.push({type:o,len:l.len,mass:l.tare+l.load+l.pax*.08}),r+=l.load,a+=l.pax}return np({v:n,TE:i.TE,P:i.P,vmax:t.cars.some(o=>o!=="coach")?Math.min(i.vmax,80):i.vmax,load:r,pax:a,drag:7+t.cars.length,T:e})}n.push({type:"end",len:e.endLen,mass:e.endMass});for(let i=0;i<t.mids;i++)n.push({type:"mid",len:e.midLen,mass:e.midMass});return n.push({type:"end",len:e.endLen,mass:e.endMass,flip:!0}),np({v:n,TE:e.TE,P:e.P,vmax:e.vmax,load:0,pax:t.mids*e.paxMid+2*e.paxEnd,drag:6+t.mids*.5,T:e})}function np(s){let t=0,e=0;for(let n of s.v)n.off=t,t+=n.len,e+=n.mass;return s.len=t,s.mass=e,s}var rp=s=>Qn(s.g)/100+(Math.abs(s.k)>1e-6?Xv/(an.H/Math.abs(s.k)):0);function wa(s,t="consolidation"){let e=Mn[t],n=95,i=0,r=0,a=5,o=Math.floor(s.len/a),l=new Float32Array(o+1),c=Math.round(n/a),h={},f=0;for(let d=0;d<=o;d++){l[d]=rp(s.at(d*a,h)),f+=l[d],d>=c&&(f-=l[d-c]);let p=f/c;p>i&&(i=p,r=d*a-n/2)}let u=e.TE/(ip*(sp+i))-e.mass;return{tons:Pe(u*60/80,0,Fe.steam.maxCars*60),ruling:i*100,at:r}}var Sa=class{constructor(t,e,{stop:n=!0}={}){this.path=t,this.spec=e,this.s=t.from-8,this.v=0,this.t=0,this.state="run",this.top=0,this.stuck=0,this.stop=n?t.len-14:t.len,this.o={};let i=t.pts,r=i.length,a=new Float32Array(r);for(let o=0;o<r;o++)a[o]=Math.min(e.vmax,Math.abs(i[o].k)>1e-6?ru(1/Math.abs(i[o].k)):999)/3.6;if(n)for(let o=r-1;o>=0&&i[o].s>this.stop;o--)a[o]=0;for(let o=r-2;o>=0;o--)a[o]=Math.min(a[o],Math.sqrt(a[o+1]**2+2*e.T.brake*(i[o+1].s-i[o].s)*an.H));this.lim=a,this.k=0}limit(){let t=this.path.pts,e=this.k;for(;e<t.length-2&&t[e+1].s<this.s;)e++;this.k=e;let n=this.lim[e+1],i=Math.max(0,t[e+1].s-this.s)*an.H;return Math.min(Math.sqrt(n*n+2*this.spec.T.brake*i),Math.max(this.lim[e],n))}step(t){if(this.state!=="run")return;let{spec:e,path:n,o:i}=this,r=0;for(let c of e.v)n.at(this.s-c.off-c.len/2,i),r+=c.mass*ip*(sp+rp(i));r+=6e-4*e.drag*this.v*this.v,this.grade=Qn(n.at(this.s-e.len/2,i).g);let a=this.limit(),o=Math.min(e.TE,e.P/Math.max(this.v,.5)),l=(o-r)/e.mass;this.effort=1,this.v+l*t>a&&(l=Pe((a-this.v)/t,-e.T.brake*1.6,l),this.effort=Pe((l*e.mass+r)/o,0,1)),l=Math.min(l,e.T.accel),this.a=l,this.v=Math.max(0,this.v+l*t),this.s+=this.v*t/an.H,this.t+=t,this.top=Math.max(this.top,this.v*3.6),this.s>=this.stop-.4?(this.state="arrived",this.v=0):this.v<.15&&o-r<=0?(this.stuck+=t,this.stuck>6&&(this.state="stalled",this.stallGrade=this.grade)):this.stuck=0}};function ur(s,t,e){let n=e?e.end:s.head,i=s.terrain.B,r;if(s.done||e?.joins)r=new dn(s,!0,e);else{let l=Math.hypot(i.x-n.x,i.z-n.z),c=ba(s.train.maxGrade),h=Pe((i.y-n.y)/Math.max(l,1),-c,c),f=Math.atan2(i.z-n.z,i.x-n.x),u=[];for(let p=0;p<=l;p+=20)u.push({x:n.x+Math.cos(f)*p,z:n.z+Math.sin(f)*p,y:n.y+h*p,th:f,g:h,k:0,w:0,s:p});let d={samples:u,joins:!0};r=new dn({terrain:s.terrain,pieces:e?[...s.pieces,e]:s.pieces,done:!1},!0,d)}let a=new Sa(r,t),o=0;for(;a.state==="run"&&o++<6e3;)a.step(1);return{time:a.state==="arrived"?a.t:1/0,top:a.top,avg:a.state==="arrived"?(r.len-r.from)*an.H/a.t*3.6:0,state:a.state}}function*Ql(s,t,{from:e,maxUp:n=9,minR:i=0,budgetNodes:r=3e3,greed:a=1.15,tries:o=3}={}){let l=Fe[t],c=s.B,h=.034*l.costMul,f=e||{...s.A,g:0},u=qv(s,c,l,Math.min(l.maxGrade,n)),d=Math.cos(c.th),p=Math.sin(c.th),x=Math.max(i,l.minR),g=z=>(c.x-z.x)*d+(c.z-z.z)*p,m=z=>{let H=Math.max(0,g(z)),Z=Math.abs(-(c.x-z.x)*p+(c.z-z.z)*d),V=Math.abs(Math.atan2(Math.sin(z.th-c.th),Math.cos(z.th-c.th)));return Math.max(0,Z-H*H/(4*x))*1.5+Math.max(0,V*x-H*.5)},v=z=>(u(z)+m(z)*h*2+Math.max(0,Math.abs(c.y-z.y)/.05-Math.hypot(c.x-z.x,c.z-z.z))*1.5*h)*a,M=[],y=z=>{let H=M.push(z)-1;for(;H;){let Z=H-1>>1;if(M[Z].f<=M[H].f)break;[M[H],M[Z]]=[M[Z],M[H]],H=Z}},T=()=>{let z=M[0],H=M.pop();if(M.length){M[0]=H;let Z=0;for(;;){let V=2*Z+1;if(V>=M.length||(V+1<M.length&&M[V+1].f<M[V].f&&V++,M[Z].f<=M[V].f))break;[M[Z],M[V]]=[M[V],M[Z]],Z=V}}return z},S=t==="speed",[_,b]=S?[16,.11]:[22,.22],C=new Map,A=z=>`${Math.round(z.x/_)},${Math.round(z.z/_)},${Math.round(z.th/b)},${Math.round(z.y/5)}${S?","+Math.round(z.g/.05):""}`,I=Math.min(l.maxGrade,n),F=["fit",0,I,I/2,-l.maxGrade,-l.maxGrade/2];y({pose:f,g:0,f:v(f),via:null,up:null});let L=null,O=0;for(;M.length&&O<r;){let z=T();if(L&&z.f>=L.g)break;let H=A(z.pose);if(C.has(H)&&C.get(H)<=z.g)continue;C.set(H,z.g),O++,O%40===0&&(yield O/r);let Z=su(z.pose,c,s,l);if(Z&&!Z.why&&Qn(Math.max(...Z.samples.map(V=>V.g)))<=I+.05&&Z.minR>=i){let V=z.g+Z.cost;(!L||V<L.g)&&(L={g:V,via:Z,up:z})}for(let V of hs)if(!(V.R&&(V.R<l.minR||V.R<i))&&!(V.len===40&&z.via))for(let tt of F){let ot=iu(V,z.pose,tt,s,l,Math.min(t==="speed"?2.8:1.5,I));if(ot.blocked||ot.G>I+.01||Math.abs(ot.end.th-c.th)>2.4||g(ot.end)<30)continue;let ht=z.g+ot.cost+(V.R?.3:.12)*l.costMul;y({pose:ot.end,g:ht,f:ht+v(ot.end),via:ot,up:z})}}if(!L)return o>1?yield*Ql(s,t,{from:e,maxUp:n,minR:i,budgetNodes:r,tries:o-1,greed:a<1.6?1.8:3.2}):null;let G=[];for(let z=L;z&&z.via;z=z.up)G.unshift(z.via);return{pieces:G,cost:G.reduce((z,H)=>z+H.cost,0),nodes:O}}function qv(s,t,e,n){let r=Math.floor(Ct.W/40),a=Math.floor(Ct.D/40),o=new Float64Array(r*a).fill(1/0),l=new Float32Array(r*a);for(let d=0;d<a;d++)for(let p=0;p<r;p++){let x=0;for(let[g,m]of[[.25,.25],[.75,.25],[.25,.75],[.75,.75],[.5,.5]])x+=s.at((p+g)*40,(d+m)*40);l[d*r+p]=x/5}let c=n*.025,h=[],f=Math.min(r-1,t.x/40|0),u=Math.min(a-1,t.z/40|0);for(o[u*r+f]=0,h.push([0,f,u]);h.length;){let d=0;for(let m=1;m<h.length;m++)h[m][0]<h[d][0]&&(d=m);let[p,x,g]=h[d];if(h[d]=h[h.length-1],h.pop(),!(p>o[g*r+x]))for(let m=-1;m<=1;m++)for(let v=-1;v<=1;v++){let M=x+m,y=g+v;if(!m&&!v||M<0||y<0||M>=r||y>=a)continue;let T=Math.hypot(m,v)*40,S=Math.abs(l[y*r+M]-l[g*r+x]),_=Math.max(0,S-c*T),b=Math.min(.3,.034+.012*_+(l[y*r+M]<3?.05:0)),C=p+T*b*e.costMul;C<o[y*r+M]&&(o[y*r+M]=C,h.push([C,M,y]))}}return d=>{let p=Math.min(r-1.01,Math.max(0,d.x/40-.5)),x=Math.min(a-1.01,Math.max(0,d.z/40-.5)),g=p|0,m=x|0,v=p-g,M=x-m,y=m*r+g;return(o[y]*(1-v)+o[y+1]*v)*(1-M)+(o[y+r]*(1-v)+o[y+r+1]*v)*M}}var ap="traintracks.v1",op={read(){try{return JSON.parse(localStorage.getItem(ap))||{}}catch{return{}}},write(s){try{localStorage.setItem(ap,JSON.stringify(s))}catch{}}},$v={freight:{engine:"consolidation",livery:"black",cars:["hopper","hopper","boxcar","logs","tank","hopper","boxcar","hopper","tank"]},coach:{engine:"pacific",livery:"green",cars:Array(6).fill("coach")},speed:{livery:"arctic",mids:4}},tc=class{constructor(){this.d={stars:{},tracks:{},consist:{},budgets:{},seen:{},sound:!0,seeds:{},...op.read()}}put(){op.write(this.d)}consist(t){var e;return(e=this.d.consist)[t]||(e[t]=structuredClone($v[t]))}};var au={valley:{10:{freight:[76,480],coach:[65,660],speed:[228,330]},11:{freight:[84,480],coach:[77,770],speed:[331,330]},12:{freight:[73,480],coach:[60,660],speed:[192,330]},13:{freight:[72,480],coach:[75,660],speed:[269,350]},14:{freight:[70,480],coach:[67,660],speed:[213,330]},15:{freight:[71,480],coach:[63,670],speed:[198,330]},16:{freight:[86,480],coach:[71,660],speed:[244,330]},17:{freight:[72,480],coach:[68,660],speed:[253,330]},18:{freight:[76,480],coach:[68,660],speed:[370,330]},19:{freight:[67,480],coach:[62,660],speed:[190,330]},20:{freight:[72,480],coach:[62,660],speed:[200,330]},22:{freight:[71,480],coach:[66,660],speed:[197,330]},23:{freight:[72,480],coach:[65,690],speed:[197,330]},24:{freight:[80,480],coach:[70,680],speed:[304,330]},25:{freight:[70,480],coach:[62,660],speed:[212,330]},26:{freight:[67,480],coach:[61,660],speed:[187,330]},27:{freight:[82,480],coach:[69,720],speed:[197,330]},28:{freight:[73,480],coach:[66,660],speed:[251,330]},29:{freight:[76,480],coach:[68,660],speed:[206,330]},30:{freight:[78,480],coach:[69,660],speed:[219,330]},32:{freight:[69,480],coach:[62,660],speed:[181,330]},33:{freight:[72,480],coach:[66,660],speed:[218,330]},34:{freight:[67,480],coach:[64,660],speed:[194,340]},36:{freight:[76,480],coach:[67,680],speed:[228,330]},37:{freight:[73,480],coach:[64,690],speed:[207,330]},38:{freight:[78,480],coach:[65,660],speed:[231,330]},39:{freight:[74,480],coach:[71,670],speed:[231,330]},40:{freight:[71,480],coach:[63,670],speed:[268,330]},41:{freight:[72,480],coach:[63,680],speed:[203,330]},42:{freight:[74,480],coach:[62,660],speed:[207,330]},43:{freight:[74,480],coach:[66,660],speed:[187,330]},45:{freight:[59,480],coach:[58,660],speed:[182,330]},46:{freight:[76,480],coach:[69,660],speed:[285,330]},47:{freight:[79,480],coach:[62,710],speed:[189,350]},48:{freight:[69,480],coach:[64,660],speed:[200,330]},49:{freight:[69,480],coach:[69,660],speed:[212,330]},50:{freight:[65,480],coach:[64,660],speed:[184,330]},51:{freight:[69,480],coach:[65,660],speed:[191,330]},52:{freight:[68,480],coach:[58,660],speed:[181,330]}},mountain:{10:{freight:[90,420],coach:[84,730],speed:[268,350]},12:{freight:[89,420],coach:[87,720],speed:[262,350]},13:{freight:[87,420],coach:[81,720],speed:[249,360]},14:{freight:[88,420],coach:[84,720],speed:[257,350]},15:{freight:[96,420],coach:[79,720],speed:[246,345]},16:{freight:[87,420],coach:[88,720],speed:[275,345]},17:{freight:[89,420],coach:[92,720],speed:[268,350]},18:{freight:[92,420],coach:[89,720],speed:[263,360]},19:{freight:[90,420],coach:[85,720],speed:[254,345]},20:{freight:[82,420],coach:[73,720],speed:[241,345]},21:{freight:[81,420],coach:[90,720],speed:[238,345]},24:{freight:[86,420],coach:[76,720],speed:[251,360]},25:{freight:[88,420],coach:[80,720],speed:[234,345]},26:{freight:[87,420],coach:[80,720],speed:[263,345]},27:{freight:[79,420],coach:[77,720],speed:[289,345]},28:{freight:[85,420],coach:[83,720],speed:[246,345]},29:{freight:[84,420],coach:[78,720],speed:[231,360]},30:{freight:[103,420],coach:[89,720],speed:[279,345]},31:{freight:[95,420],coach:[90,740],speed:[276,350]},33:{freight:[89,420],coach:[77,720],speed:[240,345]},34:{freight:[88,420],coach:[81,720],speed:[247,360]},35:{freight:[95,420],coach:[86,720],speed:[284,345]},36:{freight:[89,420],coach:[80,720],speed:[273,360]},37:{freight:[87,420],coach:[81,720],speed:[240,350]},38:{freight:[93,420],coach:[85,720],speed:[259,345]},39:{freight:[89,420],coach:[78,720],speed:[238,370]},42:{freight:[94,420],coach:[85,720],speed:[248,360]},43:{freight:[116,420],coach:[83,720],speed:[257,345]},45:{freight:[89,420],coach:[83,720],speed:[259,350]},46:{freight:[87,420],coach:[78,720],speed:[245,345]},47:{freight:[88,420],coach:[82,720],speed:[285,345]},48:{freight:[87,420],coach:[83,720],speed:[259,345]},50:{freight:[90,420],coach:[80,720],speed:[253,360]},51:{freight:[95,420],coach:[76,720],speed:[251,345]},52:{freight:[89,420],coach:[82,720],speed:[263,350]},53:{freight:[89,420],coach:[84,720],speed:[272,350]},54:{freight:[81,420],coach:[81,720],speed:[237,360]},55:{freight:[99,420],coach:[83,720],speed:[300,350]},56:{freight:[92,420],coach:[85,720],speed:[253,370]},58:{freight:[76,420],coach:[74,720],speed:[263,345]}}};var Ea={valley:7,mountain:3};function ec(s,t,e){let n=Kf.find(a=>a.env===s&&a.type===t);if(e===n.seed)return n;let i=au[s][e]?.[t],r=jf[s][t];return{...n,id:`${s}-${t}-${e}`,seed:e,goal:i?{...r,[t==="freight"?"tons":"time"]:i[1]}:r,budget:i?i[0]:null}}function lp(s,t,e){if(!e)return{budget:95*Fe[s.train].costMul,goal:s.goal};let n=new us(t,s.train);n.pieces=e.pieces;let i={...s.goal};if(s.type==="freight")i.tons=Math.max(60,Math.min(i.tons,Math.floor(wa(new dn(n)).tons/60)*60));else{let r=s.type==="coach"?{engine:"pacific",cars:Array(i.pax/60).fill("coach")}:{mids:4},a=ur(n,Fi(s.train,r));isFinite(a.time)&&(i.time=Math.max(i.time,Math.ceil(a.time*1.04/10)*10))}return{budget:Math.round(e.cost*1.2),goal:i}}function nc(s){if(s.type==="speed")return[{minR:400},{minR:180}];let t=s.type==="freight"?Mn.consolidation:Mn.pacific,e=s.type==="freight"?s.goal.tons*80/60:s.goal.pax/60*43,n=Math.min(4,(t.TE/(9.81*(e+t.mass))-.004)*100-.15);return[{maxUp:n},{maxUp:Math.min(4,n+.6)}]}var cp=(s,t)=>{let e=Object.keys(au[s]).map(Number).filter(n=>n!==t);return e[Math.floor(Math.random()*e.length)]};function ou(s,t,e,n){if(s.type==="freight"){let a=new dn(t,!1,n),o=wa(a,e.engine);return{v:o.tons,goal:s.goal.tons,ok:o.tons>=s.goal.tons,up:!0,ruling:o.ruling,at:o.at}}let i=s.type==="coach"?{...e,cars:Array(Math.ceil(s.goal.pax/60)).fill("coach")}:e,r=ur(t,Fi(s.train,i),n);return{v:r.time,goal:s.goal.time,ok:r.time<=s.goal.time,up:!1,top:r.top,avg:r.avg}}function hp(s,t,e){let n=e.spec,i=t.totals(),r=e.state==="arrived",a=r&&(s.type==="freight"?n.load>=s.goal.tons:s.type==="coach"?n.pax>=s.goal.pax&&e.t<=s.goal.time:e.t<=s.goal.time),o=r&&i.cost<=s.budget;return{arrived:r,goal:a,budget:o,stars:r+a+o}}var fn=s=>isFinite(s)?`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,"0")}`:"Stalls";function up(s,t){let e=Jl(5),n=new Uint8Array(s*s*4),i=new Float32Array(s*s),r=8,a=(l,c,h)=>{let f=l/s*h,u=c/s*h,d=l/s,p=c/s;return(e.n2(f,u)*(1-d)+e.n2(f-h,u)*d)*(1-p)+(e.n2(f,u-h)*(1-d)+e.n2(f-h,u-h)*d)*p};for(let l=0;l<s;l++)for(let c=0;c<s;c++)i[l*s+c]=a(c,l,r)*.5+a(c,l,r*2.5)*.3+a(c,l,r*6)*.22;for(let l=0;l<s;l++)for(let c=0;c<s;c++){let h=(l*s+c)*4,f=i[l*s+c];if(t){let u=i[l*s+(c+1)%s]-f,d=i[(l+1)%s*s+c]-f;n[h]=128-u*520,n[h+1]=128-d*520,n[h+2]=255}else n[h]=Pe(128+f*150,0,255),n[h+1]=Pe(128+a(c,l,3)*160,0,255),n[h+2]=Pe(128+a(c,l,14)*160,0,255);n[h+3]=255}let o=new ji(n,s,s);return o.wrapS=o.wrapT=Mi,o.magFilter=Ve,o.minFilter=ui,o.generateMipmaps=!0,o.anisotropy=8,o.needsUpdate=!0,o}var lu,ic,sc=class{constructor(t){this.t=t;let{nx:e,nz:n}=t,i=this.geo=new me,r=e*n,a=Ct.CELL;lu||(lu=up(256,!1)),ic||(ic=up(256,!0));let o=new Float32Array(r*3),l=new Uint32Array((e-1)*(n-1)*6);this.cut=new Float32Array(r);for(let d=0,p=0;d<n;d++)for(let x=0;x<e;x++,p++)o[p*3]=x*a,o[p*3+1]=t.h[p],o[p*3+2]=d*a;for(let d=0,p=0;d<n-1;d++)for(let x=0;x<e-1;x++){let g=d*e+x,m=g+1,v=g+e,M=v+1;x+d&1?l.set([g,v,m,m,v,M],p):l.set([g,v,M,g,M,m],p),p+=6}i.setAttribute("position",new Te(o,3)),i.setAttribute("normal",new Te(new Float32Array(r*3),3)),i.setAttribute("aCut",new Te(this.cut,1)),i.setIndex(new Te(l,1)),this.h=o,this.normals(0,0,e-1,n-1),i.computeBoundingSphere();let c=this.mat=new be({roughness:.95,metalness:0});this.u={uTN:{value:lu},uContour:{value:1},uMtn:{value:t.env==="mountain"?1:0},uM:{value:Array.from({length:16},()=>new ve(0,0,-999,0))},uTown:{value:new ve(t.A.x,t.A.z,t.B.x,t.B.z)}},c.onBeforeCompile=d=>{Object.assign(d.uniforms,this.u),d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
attribute float aCut; varying float vCut; varying vec3 vW; varying vec3 vWN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vCut = aCut; vW = position; vWN = normal;`),d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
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
        // town ground, and earth opened up by cuttings and banks
        float td = min(distance(vW.xz, uTown.xy), distance(vW.xz, uTown.zw)); 
        c = mix(c, mix(vec3(.3,.25,.17), vec3(.42,.37,.28), n3.r) * (.8 + .4*n2.r), vCut * (up > .9 ? .8 : .92));
        c *= .78 + .44 * n3.r * smoothstep(700., 60., vViewPosition.z) + .22 * smoothstep(60.,700., vViewPosition.z);
        if (uContour > .01) { float k = H / 5., f = fract(k), w = fwidth(k) * 1.1, l = 1. - smoothstep(0., w, min(f, 1. - f)); float big = step(.5, 1. - abs(mod(floor(k + .5), 5.))) ; c = mix(c, vec3(.05,.07,.06), l * uContour * (.2 + .3 * big) * step(.5, H)); }
        diffuseColor.rgb *= c;`).replace("#include <normal_fragment_maps>","vec3 b1 = texture2D(uTN, vW.xz * .055).rgb; float bx = texture2D(uTN, (vW.xz + vec2(.6,0.)) * .055).r - b1.r, bz = texture2D(uTN, (vW.xz + vec2(0.,.6)) * .055).r - b1.r; normal = normalize(normal - (viewMatrix * vec4(bx, 0., bz, 0.)).xyz * (.75 + .4 * smoothstep(.9,.7,WN.y)) * smoothstep(900., 150., vViewPosition.z));")},this.mesh=new ue(i,c),this.mesh.receiveShadow=!0,this.mesh.castShadow=!0;let h=this.wm=new be({color:"#1d4a4c",roughness:.09,metalness:.1,normalMap:ic,normalScale:new at(.35,.35),transparent:!0,opacity:.87,envMapIntensity:1.2}),f=new ln(Ct.W,Ct.D);f.rotateX(-Math.PI/2);let u=f.attributes.uv;for(let d=0;d<u.count;d++)u.setXY(d,u.getX(d)*Ct.W/46,u.getY(d)*Ct.D/46);this.water=new ue(f,h),this.water.position.set(Ct.W/2,Ct.WATER,Ct.D/2),this.water.receiveShadow=!0,this.group=new ae,this.group.add(this.mesh,this.water,this.skirt())}skirt(){let{t}=this,e=Ct.CELL,n=[],i=[],r=-26,a=(c,h,f,u,d,p)=>{n.push(c,f,h,c,r,h,u,p,d,u,p,d,c,r,h,u,r,d);for(let[x,g]of[[f,f],[r,f],[p,p],[p,p],[r,f],[r,p]]){let m=Pe((g-x)/40,0,1);i.push(.34-.2*m,.26-.15*m,.18-.1*m)}},o=(c,h)=>Math.max(t.h[h*t.nx+c],-2);for(let c=0;c<t.nx-1;c++)a((c+1)*e,0,o(c+1,0),c*e,0,o(c,0)),a(c*e,Ct.D,o(c,t.nz-1),(c+1)*e,Ct.D,o(c+1,t.nz-1));for(let c=0;c<t.nz-1;c++)a(0,c*e,o(0,c),0,(c+1)*e,o(0,c+1)),a(Ct.W,(c+1)*e,o(t.nx-1,c+1),Ct.W,c*e,o(t.nx-1,c));let l=new me;return l.setAttribute("position",new Jt(n,3)),l.setAttribute("color",new Jt(i,3)),l.computeVertexNormals(),new ue(l,new be({vertexColors:!0,roughness:1,side:Ie}))}normals(t,e,n,i){let{nx:r,nz:a}=this.t,o=this.h,l=this.geo.attributes.normal.array,c=Ct.CELL;for(let h=Math.max(0,e);h<=Math.min(a-1,i);h++)for(let f=Math.max(0,t);f<=Math.min(r-1,n);f++){let u=h*r+f,d=f?u-1:u,p=f<r-1?u+1:u,x=h?u-r:u,g=h<a-1?u+r:u,m=(o[d*3+1]-o[p*3+1])/((p-d)*c),v=(o[x*3+1]-o[g*3+1])/((g-x)/r*c),M=1/Math.hypot(m,1,v);l[u*3]=m*M,l[u*3+1]=M,l[u*3+2]=v*M}this.geo.attributes.normal.needsUpdate=!0}carve(t){let{nx:e,nz:n,h:i}=this.t,r=Ct.CELL,a=this.h,o=9,l=e,c=0,h=n,f=0,u=this.dirty;if(u)for(let m=u[1];m<=u[3];m++)for(let v=u[0];v<=u[2];v++){let M=m*e+v;a[M*3+1]=i[M],this.cut[M]=0}let d=new Map,p=[];for(let m=1;m<t.length;m++){let v=t[m-1],M=t[m];v.w===qe!=(M.w===qe)&&Math.hypot(v.x-M.x,v.z-M.z)<20&&p.push(v.w===qe?[v,-1]:[M,1])}let x=(m,v)=>p.some(([M,y])=>{let T=m-M.x,S=v-M.z,_=(T*Math.cos(M.th)+S*Math.sin(M.th))*y;return _>.5&&_<16&&Math.abs(-T*Math.sin(M.th)+S*Math.cos(M.th))<22});for(let m of t){if(m.w!==Ni)continue;let v=Math.round(m.x/r),M=Math.round(m.z/r);for(let y=Math.max(0,M-o);y<=Math.min(n-1,M+o);y++)for(let T=Math.max(0,v-o);T<=Math.min(e-1,v+o);T++){let S=y*e+T,_=Math.hypot(T*r-m.x,y*r-m.z),b=d.get(S);(!b||_<b[0])&&d.set(S,[_,m.y-.62])}}for(let[m,[v,M]]of d){if(p.length&&x(m%e*r,(m/e|0)*r))continue;let y=i[m],T=7.6,S=y;if(v<=T)S=M;else{let C=M+(v-T)*1.15,A=M-(v-T)*.72;S=Pe(y,A,C)}let _=m%e,b=m/e|0;(S!==y||v<=T)&&(a[m*3+1]=S,this.cut[m]=Pe(Math.abs(S-y)/1.4,0,1)*(v<=T?.75:1)),l=Math.min(l,_),c=Math.max(c,_),h=Math.min(h,b),f=Math.max(f,b)}this.u.uM.value.forEach((m,v)=>{let M=p[v];M?m.set(M[0].x,M[0].z,M[0].y,M[0].th+(M[1]<0?Math.PI:0)):m.set(0,0,-999,0)}),this.dirty=c>=l?[l,h,c,f]:null;let g=[u,this.dirty].filter(Boolean);g.length&&this.normals(Math.min(...g.map(m=>m[0]))-1,Math.min(...g.map(m=>m[1]))-1,Math.max(...g.map(m=>m[2]))+1,Math.max(...g.map(m=>m[3]))+1);for(let m of["position","aCut"])this.geo.attributes[m].needsUpdate=!0}tick(t){ic.offset.set(t*.012,t*.021)}};function fp(s,t=!1){let e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new me;l.morphTargetsRelative=o;let c=0;for(let h=0;h<s.length;++h){let f=s[h],u=0,d=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[p].length!==s[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(f.morphAttributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,f=[];for(let u=0;u<s.length;++u){let d=s[u].index;for(let p=0;p<d.count;++p)f.push(d.getX(p)+h);h+=s[u].attributes.position.count}l.setIndex(f)}for(let h in r){let f=dp(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let x=0;x<a[h].length;++x)d.push(a[h][x][u]);let p=dp(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function dp(s){let t,e,n,i=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=h.isInterleavedBufferAttribute?rn:h.gpuType;if(i===-1&&(i=f),i!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Te(a,e,n),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let u=0,d=h.count;u<d;u++)for(let p=0;p<e;p++){let x=h.getComponent(u,p);o.setComponent(u+f,p,x)}}else a.set(h.array,l);l+=h.count*e}return i!==void 0&&(o.gpuType=i),o}var Yv=new Float64Array(1),H1=new Int32Array(Yv.buffer);var pp={paint:new ss({vertexColors:!0,metalness:.25,roughness:.42,clearcoat:.6,clearcoatRoughness:.25}),metal:new be({vertexColors:!0,metalness:.92,roughness:.32}),iron:new be({vertexColors:!0,metalness:.55,roughness:.58}),matte:new be({vertexColors:!0,metalness:0,roughness:.92}),glass:new be({vertexColors:!0,metalness:.4,roughness:.08}),glow:new Tn({vertexColors:!0,toneMapped:!1})};pp.matte.side=Ie;var rc=new Ht,cu=new se,Zv=new He,Jv=new Ke,Oi=(s,t,e)=>new P(s,t,e),ge=class{constructor(){this.parts={},this.stack=[new se]}at(t,e,n,i,r=0,a=0,o=0,l=1){let c=new se().compose(Oi(t,e,n),new He().setFromEuler(new Ke(r,a,o)),Oi(...Array.isArray(l)?l:[l,l,l]));return this.stack.push(this.stack[this.stack.length-1].clone().multiply(c)),i(this),this.stack.pop(),this}add(t,e,n,i=0,r=0,a=0,o=0,l=0,c=0){var u;let h=t.index?t.toNonIndexed():t.clone();for(let d of Object.keys(h.attributes))["position","normal","uv","color"].includes(d)||h.deleteAttribute(d);if(cu.compose(Oi(i,r,a),Zv.setFromEuler(Jv.set(o,l,c)),Oi(1,1,1)).premultiply(this.stack[this.stack.length-1]),h.applyMatrix4(cu),cu.determinant()<0)for(let d in h.attributes){let p=h.attributes[d],x=p.itemSize;for(let g=0;g<p.count;g+=3)for(let m=0;m<x;m++){let v=p.array[(g+1)*x+m];p.array[(g+1)*x+m]=p.array[(g+2)*x+m],p.array[(g+2)*x+m]=v}}let f=h.attributes.position.count;if(!h.attributes.color){rc.set(n);let d=new Float32Array(f*3);for(let p=0;p<f;p++)d[p*3]=rc.r,d[p*3+1]=rc.g,d[p*3+2]=rc.b;h.setAttribute("color",new Te(d,3))}return h.attributes.uv||h.setAttribute("uv",new Te(new Float32Array(f*2),2)),((u=this.parts)[e]||(u[e]=[])).push(h),this}box(t,e,n,i,r,a,o,l,c,h,f){return this.add(new qn(n,i,r),t,e,a,o,l,c,h,f)}cx(t,e,n,i,r,a,o,l=20,c=n){return this.add(new on(c,n,i,l),t,e,r,a,o,0,0,-Math.PI/2)}cy(t,e,n,i,r,a,o,l=16,c=n){return this.add(new on(c,n,i,l),t,e,r,a,o)}cz(t,e,n,i,r,a,o,l=20,c=n){return this.add(new on(c,n,i,l),t,e,r,a,o,Math.PI/2,0,0)}pipe(t,e,n,i,r=0){let a=new js(i.map(o=>Oi(...o)),!1,"catmullrom",.25);return this.add(new aa(a,r||i.length*5,n,7),t,e)}bar(t,e,n,i,r,a=6){let o=Oi(...i),l=Oi(...r),c=o.distanceTo(l),h=new on(n,n,c,a);h.applyQuaternion(new He().setFromUnitVectors(Oi(0,1,0),l.clone().sub(o).normalize()));let f=o.add(l).multiplyScalar(.5);return this.add(h,t,e,f.x,f.y,f.z)}lathe(t,e,n,i,r,a,o,l,c,h){return this.add(new ns(n.map(f=>new at(...f)),i),t,e,r,a,o,l,c,h)}extrude(t,e,n,i,r,a,o,l,c,h,f=0,u=10){return this.add(new ts(n,{depth:i,curveSegments:u,bevelEnabled:f>0,bevelSize:f,bevelThickness:f,bevelSegments:2}),t,e,r,a,o,l,c,h)}both(t){return t(this,1),t(this,-1),this}build(){let t=new ae;for(let e in this.parts){let n=new ue(fp(this.parts[e]),pp[e]);n.castShadow=e!=="glow",n.receiveShadow=!0,t.add(n)}return t}};function ac(s){let t=new Ce;return s.forEach((e,n)=>n?t.lineTo(...e):t.moveTo(...e)),t.closePath(),t}function mp(s,t,e){let n=new Ce,i=-s/2,r=-t/2;return n.moveTo(i+e,r),n.lineTo(i+s-e,r),n.quadraticCurveTo(i+s,r,i+s,r+e),n.lineTo(i+s,r+t-e),n.quadraticCurveTo(i+s,r+t,i+s-e,r+t),n.lineTo(i+e,r+t),n.quadraticCurveTo(i,r+t,i,r+t-e),n.lineTo(i,r+e),n.quadraticCurveTo(i,r,i+e,r),n}function Bi(s,t,e,n=!0){let i=document.createElement("canvas");i.width=s,i.height=t,e(i.getContext("2d"),s,t);let r=new qr(i);return n&&(r.colorSpace=nn),r.anisotropy=8,r}function zi(s,t,e,n,{font:i="700",family:r="Barlow Condensed",spacing:a=0}={}){let o=Bi(1024,Math.round(1024*e/t),(l,c,h)=>{l.fillStyle=n,l.textAlign="center",l.textBaseline="middle";let f=h*.9;"letterSpacing"in l&&(l.letterSpacing=`${a*h}px`),l.font=`${i} ${f}px "${r}", sans-serif`;let u=l.measureText(s).width;u>c*.96&&(f*=c*.96/u,l.font=`${i} ${f}px "${r}", sans-serif`),l.fillText(s,c/2,h*.54)});return new ue(new ln(t,e),new be({map:o,transparent:!0,metalness:.3,roughness:.45,polygonOffset:!0,polygonOffsetFactor:-2}))}var oc=new se,gp=new He,xp=new Ke,_p=new P,vp=new P,Kv=new Ht;function jv(s){let t=new ge,e=cr(s.length+3);if(s==="pine"){t.cy("matte","#4a3524",.28,2,0,.9,0,5);for(let n=0;n<4;n++)t.add(new Zr(2.1-n*.45,2.7,7),"matte",["#33573a","#3a6141","#446f4a","#507d54"][n],0,2.3+n*1.55,0,0,n*.7,0)}else if(s==="oak"){t.cy("matte","#54412f",.34,2.2,0,1,0,5);for(let[n,i,r,a,o]of[[0,3.7,0,1.9,"#4c7030"],[1.1,3.1,.5,1.3,"#44652a"],[-1,3.2,.7,1.35,"#547a36"],[.1,3,-1.1,1.35,"#476a2d"]]){let l=new es(a,n?0:1),c=l.attributes.position;for(let h=0;h<c.count;h++){let f=c.getX(h),u=c.getY(h),d=c.getZ(h),p=1+.13*Math.sin(f*5+u*3)*Math.cos(d*4+u*5);c.setXYZ(h,f*p,u*p*.86,d*p)}l.computeVertexNormals(),t.add(l,"matte",o,n,i,r)}}else t.add(new Jr(1,0),"matte","#7f7a72",0,.3,0,.4,.7,0);return t.build().children[0].geometry}var Qv=new be({vertexColors:!0,roughness:.95});function ty(s){let t=new ge,e=["#d8cfba","#b9684a","#c9b68d","#a9b3ac","#e3ddcf"][s],n=["#6e3b2c","#4c5358","#7d4a35","#454b50","#5b3a2f"][s],i=5.4+s%2,r=4.4,a=3+s%3*.8;t.box("matte",e,i,a,r,0,a/2,0),t.box("matte","#8b8375",i+.2,3,r+.2,0,-1.3,0);let o=new Ce;return o.moveTo(-r/2-.4,0),o.lineTo(0,2.3),o.lineTo(r/2+.4,0),o.closePath(),t.extrude("matte",n,o,i+.6,-i/2-.3,a,0,0,Math.PI/2,0),t.box("matte","#8a5a48",.7,2,.7,i*.28,a+1.7,.7),t.both((l,c)=>{for(let h of[-i*.3,0,i*.3]){if(h===0&&c>0){l.box("matte","#4a3323",.9,1.8,.1,0,.9,r/2*c);continue}l.box("glass","#5d6a70",.8,.95,.08,h,a*.5+.2,r/2*c),l.box("matte","#efeadd",.95,.1,.14,h,a*.5-.32,r/2*c)}}),t}function ey(s,t,e){let n=new ae,i=new ge,r=7.4;if(i.box("matte","#8d8a82",118,.95,5.4,-62,.1,5.1),i.box("matte","#d8d3c4",118,.06,.35,-62,.61,2.75),e){for(let a=0;a<9;a++)i.cy("metal","#aeb6bb",.2,5.6,-14-a*12,3.2,6.4,10);i.extrude("paint","#e6eaec",(()=>{let a=new Ce;return a.moveTo(-4.6,.6),a.quadraticCurveTo(0,-.7,4.6,.9),a.lineTo(4.6,1.2),a.quadraticCurveTo(0,-.2,-4.6,.9),a.closePath(),a})(),104,-114,5.9,5.9,0,Math.PI/2,0),i.box("glass","#5f7a86",40,4.6,5,-60,2.9,12),i.box("paint","#e6eaec",43,.5,7,-60,5.4,12);for(let a=0;a<14;a++)i.box("metal","#cfd5d8",.14,4.6,.14,-79+a*2.95,2.9,9.45)}else{i.box("matte","#a8533a",26,4.6,6.5,-58,2.8,12);let a=new Ce;a.moveTo(-4.2,0),a.lineTo(0,3.2),a.lineTo(4.2,0),a.closePath(),i.extrude("matte","#474f54",a,27.4,-71.7,5.1,12,0,Math.PI/2,0),i.box("matte","#a8533a",5,7.4,6.9,-58,4.2,12),i.extrude("matte","#474f54",a,5.8,-60.9,7.9,12,0,Math.PI/2,0),i.cz("matte","#f4f0e2",.9,.1,-58,6.7,8.5,24),i.box("iron","#222",.08,.6,.05,-58,6.95,8.42),i.box("iron","#222",.42,.08,.05,-57.82,6.7,8.42);for(let o=0;o<9;o++){let l=-69+o*2.75;Math.abs(l+58)<1?i.box("matte","#3f2b1d",1.7,2.9,.12,l,2,8.7):(i.box("glass","#6b6a55",1.2,1.9,.1,l,2.8,8.72),i.box("matte","#efe7d2",1.5,.16,.22,l,1.75,8.7),i.box("matte","#efe7d2",1.5,.16,.22,l,3.85,8.7))}i.box("iron","#3a4a42",34,.16,4.2,-58,4.25,6.3,.09);for(let o=0;o<8;o++)i.cy("iron","#26382f",.11,3.7,-73+o*4.3,2.4,4.6,8);i.cy("matte","#7a5b3f",2.3,3.2,-12,8.2,8.2,18),i.cy("iron","#3b3f42",2.6,1.2,-12,10.4,8.2,18,.1);for(let[o,l]of[[-1.5,-1.5],[1.5,-1.5],[-1.5,1.5],[1.5,1.5]])i.cy("matte","#5d4530",.2,6.7,-12+o,3.3,8.2+l,6);i.pipe("iron","#333",.16,[[-12,6.8,6.1],[-12,6.6,4],[-12,5.7,3.2]],10)}for(let a of[-100,-30])i.cy("iron","#26382f",.09,2.6,a-2.4,1.6,7.2,8),i.cy("iron","#26382f",.09,2.6,a+2.4,1.6,7.2,8),i.box("paint","#143c30",5.8,1.15,.14,a,2.9,7.2);for(let a=0;a<6;a++){let o=-20-a*16;i.box("matte","#6b4b30",1.9,.1,.6,o,1,6.7),i.box("matte","#6b4b30",1.9,.5,.08,o,1.35,7)}n.add(i.build());for(let a of[-100,-30]){let o=zi(s.toUpperCase(),5.4,.95,"#f3ead6",{spacing:.06});o.position.set(a,2.9,7.115),o.rotation.y=Math.PI,n.add(o)}return n}var lc=class{constructor(t,e){this.group=new ae,this.t=t;let{A:n,B:i,N:r}=t,a=cr(t.seed*7+5),o=t.env==="mountain",l=fi[t.env],c=(m,v)=>[m.x+Math.cos(m.th)*Ct.STUB*v,m.z+Math.sin(m.th)*Ct.STUB*v],h=c(n,-1),f=c(i,1),u=(m,v)=>Math.min(jl(m,v,n.x,n.z,...h),jl(m,v,i.x,i.z,...f));for(let[m,v,M]of[[n,-1,l.from],[i,1,l.to]]){let y=ey(M,v,e);if(y.position.set(m.x,m.y,m.z),y.rotation.y=-m.th,v>0){let T=new ae;T.position.set(m.x+Math.cos(m.th)*128,m.y,m.z+Math.sin(m.th)*128),T.rotation.y=-m.th,y.position.set(0,0,0),y.rotation.y=0,T.add(y),this.group.add(T)}else this.group.add(y)}let d=[[],[],[],[],[]];this.lots=[];for(let[m,v]of[[n,-1],[i,1]])for(let M=0,y=0;M<900&&y<46;M++){let T=10+a()*190,S=a()>.32?1:-1,_=(S>0?24:12)+Math.pow(a(),1.4)*78,b=m.x+Math.cos(m.th)*T*v-Math.sin(m.th)*_*S,C=m.z+Math.sin(m.th)*T*v+Math.cos(m.th)*_*S;if(b<14||C<14||b>Ct.W-14||C>Ct.D-14)continue;let A=t.at(b,C);A<4||Math.abs(t.at(b+5,C)-A)>2.2||Math.abs(t.at(b,C+5)-A)>2.2||this.lots.some(I=>Math.hypot(I[0]-b,I[1]-C)<10.5)||(this.lots.push([b,C]),y++,d[a()*5|0].push([b,A-.4,C,-m.th+(a()>.5?Math.PI/2:0)+(a()-.5)*.16,.9+a()*.3]))}d.forEach((m,v)=>{if(m.length)for(let M of ty(v).build().children){let y=new bi(M.geometry,M.material,m.length);m.forEach(([T,S,_,b,C],A)=>y.setMatrixAt(A,oc.compose(_p.set(T,S,_),gp.setFromEuler(xp.set(0,b,0)),vp.setScalar(C)))),y.castShadow=y.receiveShadow=!0,this.group.add(y)}});for(let[m,v]of[[n,-1],[i,1]]){let M=105*v,y=42,T=m.x+Math.cos(m.th)*M-Math.sin(m.th)*y,S=m.z+Math.sin(m.th)*M+Math.cos(m.th)*y;if(this.lots.some(A=>Math.hypot(A[0]-T,A[1]-S)<9))continue;let _=new ge;_.box("matte","#cfc6b2",11,5,5.6,0,2.2,0);let b=new Ce;b.moveTo(-3.2,0),b.lineTo(0,3.6),b.lineTo(3.2,0),b.closePath(),_.extrude("matte","#4b5256",b,11.6,-5.8,4.7,0,0,Math.PI/2,0),_.box("matte","#cfc6b2",3.4,10,3.4,-6.6,4.7,0),_.cy("matte","#4b5256",2.4,6.5,-6.6,12.8,0,4,0);let C=_.build();C.position.set(T,t.at(T,S),S),C.rotation.y=-m.th,this.group.add(C)}this.trees=[];let p=new Map,x=o?4200:2900;for(let m=0,v=0;m<x*9&&v<x;m++){let M=8+a()*(Ct.W-16),y=8+a()*(Ct.D-16),T=t.at(M,y);if(T<2.6||u(M,y)<20||this.lots.some(F=>Math.abs(F[0]-M)<6&&Math.abs(F[1]-y)<6))continue;let S=Math.hypot(t.at(M+4,y)-T,t.at(M,y+4)-T)/4,_=r.fbm(M/130+40,y/130,3),b=Xe(-.02,.3,_)+.035;if(o?b=Xe(-.25,.2,_)*Xe(125,88,T)*Xe(1,.62,S)+.02*Xe(130,90,T):b+=Xe(.12,.3,S)*.35,a()>b)continue;v++;let C=o?a()>.04?"pine":"rock":a()>.16?"oak":"pine",A=`${C},${M/220|0},${y/220|0}`,I=p.get(A);I||p.set(A,I={kind:C,l:[]}),I.l.push([M,T,y,a()*6.28,C==="rock"?.8+a()*2:.75+a()*.75,a()])}let g={};for(let{kind:m,l:v}of p.values()){let M=new bi(g[m]||(g[m]=jv(m)),Qv,v.length);v.forEach(([y,T,S,_,b,C],A)=>{M.setMatrixAt(A,oc.compose(_p.set(y,T-.25,S),gp.setFromEuler(xp.set(0,_,0)),vp.set(b,b*(.85+C*.35),b))),M.setColorAt(A,Kv.setRGB(.8+C*.45,.82+C*.3,.75+C*.3)),this.trees.push({im:M,j:A,x:y,z:S,m:oc.clone(),off:!1})}),M.castShadow=M.receiveShadow=!0,M.computeBoundingSphere(),this.group.add(M)}}clear(t){let e=new Set,n=(a,o)=>(a/8|0)*1e3+(o/8|0);for(let a of t)if(a.w!==2)for(let o=-1;o<=1;o++)for(let l=-1;l<=1;l++)e.add(n(a.x+o*8,a.z+l*8));let i=oc.makeScale(0,0,0).clone(),r=new Set;for(let a of this.trees){let o=e.has(n(a.x,a.z));o!==a.off&&(a.off=o,a.im.setMatrixAt(a.j,o?i:a.m),r.add(a.im))}for(let a of r)a.instanceMatrix.needsUpdate=!0}};var hu={valley:{sun:[-.55,.62,.5],sunCol:"#ffe9c6",sunI:3.1,top:"#3f7fc0",mid:"#a9cbe0",low:"#e8e6d6",fog:"#c5d6da",near:900,far:3400,env:.8},mountain:{sun:[.52,.5,.62],sunCol:"#ffe0b8",sunI:3.2,top:"#2f66a6",mid:"#96b9d6",low:"#e6ddd0",fog:"#b9c9d6",near:800,far:3200,env:.95}};function uu(s){let t=hu[s],e=r=>new Ht(r),n=new cn({side:We,depthWrite:!1,fog:!1,uniforms:{a:{value:e(t.top)},b:{value:e(t.mid)},d:{value:e(t.low)},s:{value:new P(...t.sun).normalize()},sc:{value:e(t.sunCol)},t:{value:0}},vertexShader:"varying vec3 p; void main(){ p = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:`varying vec3 p; uniform vec3 a,b,d,s,sc; uniform float t;
      float h(vec2 q){return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5);} float n(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);} float fb(vec2 q){float v=0.,k=.5;for(int i=0;i<5;i++){v+=k*n(q);q=q*2.1+7.;k*=.5;}return v;}
      void main(){ vec3 r=normalize(p); float y=max(r.y,0.); vec3 c=mix(d,b,smoothstep(0.,.16,y)); c=mix(c,a,smoothstep(.1,.75,y)); if(r.y<0.) c=mix(d,b*.62,smoothstep(0.,-.35,r.y));
        float g=max(dot(r,s),0.); c+=sc*(pow(g,900.)*6.+pow(g,24.)*.16+pow(g,5.)*.1); if(r.y>.02){ vec2 q=r.xz/(r.y+.14)*1.5+t*.004; float f=smoothstep(.5,.86,fb(q)); c=mix(c,vec3(1.)*(.86+.3*fb(q+s.xz*.25)),f*.8*smoothstep(.02,.22,r.y)); } gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),i=new ue(new wi(4200,40,24),n);return i.frustumCulled=!1,i.renderOrder=-10,i}var cc=new se,du=new He,ny=new Ke,yp=new P,tS=new P(1,1,1),ds={rail:new be({color:"#8b9095",metalness:.9,roughness:.35}),stone:new be({color:"#8d8577",roughness:1,side:Ie}),slab:new be({color:"#a9aaa6",roughness:.85,side:Ie}),dark:new be({color:"#2a2724",roughness:1,side:Ie}),wire:new Zs({color:"#2b3035",transparent:!0,opacity:.7})};function ps(s,t,e=!1){let n=t.length,i=e?n:n-1,r=[],a=[];for(let h of s){let f=-Math.sin(h.th),u=Math.cos(h.th);for(let[d,p]of t)r.push(h.x+f*d,h.y+p,h.z+u*d)}let o=[],l=(h,f)=>{let u=(h*n+f%n)*3;o.push(r[u],r[u+1],r[u+2])};for(let h=0;h<s.length-1;h++)for(let f=0;f<i;f++)l(h,f),l(h,f+1),l(h+1,f),l(h+1,f),l(h,f+1),l(h+1,f+1);let c=new me;return c.setAttribute("position",new Jt(o,3)),c.computeVertexNormals(),c}var dr=(s,t,e=!0)=>{let n=new ue(s,t);return n.castShadow=e,n.receiveShadow=!0,n};function iy(s){let t=[],e=null;for(let n=0;n<s.length;n++){let i=s[n].w;!e||e.w!==i?(e&&e.s.push(s[n]),e={w:i,s:n&&s[n-1].w!==i?[s[n]]:[s[n]]},t.push(e)):e.s.push(s[n])}return t.filter(n=>n.s.length>1)}function fs(s,t,e,n=t/2){let i=n,r=0,a=s[0].d;for(;;){for(;r<s.length-1&&s[r+1].d-a<i;)r++;if(r>=s.length-1)return;let o=s[r],l=s[r+1],c=(i-(o.d-a))/(l.d-o.d||1);e({x:o.x+(l.x-o.x)*c,y:o.y+(l.y-o.y)*c,z:o.z+(l.z-o.z)*c,th:o.th+(l.th-o.th)*c,g:o.g,gy:o.gy+(l.gy-o.gy)*c,d:i}),i+=t}}var bp=new qn(1,1,1),fr=class{constructor(t){this.mat=t,this.m=[],this.c=[]}put(t,e,n,i,r,a,o=0,l=0,c=0,h){cc.compose(yp.set(t,e,n),du.setFromEuler(ny.set(c,-o,l,"YZX")),new P(i,r,a)),this.m.push(cc.clone()),this.c.push(h)}beam(t,e,n,i){let r=new P().subVectors(e,t),a=r.length();du.setFromUnitVectors(new P(1,0,0),r.normalize()),cc.compose(yp.addVectors(t,e).multiplyScalar(.5),du,new P(a,n,n)),this.m.push(cc.clone()),this.c.push(i)}mesh(){if(!this.m.length)return null;let t=new bi(bp,this.mat,this.m.length),e=new Ht;return this.m.forEach((n,i)=>{t.setMatrixAt(i,n),t.setColorAt(i,e.set(this.c[i]||"#ffffff"))}),t.castShadow=t.receiveShadow=!0,t.computeBoundingSphere(),t}},fu=new be({roughness:.9}),sy=new be({roughness:.6,metalness:.35});function Mp(s,t,e){let n=new ae,i=new Ce;i.moveTo(-9,-3),i.lineTo(9,-3),i.lineTo(9,8.2),i.lineTo(-9,8.2),i.closePath();let r=new $n;r.moveTo(-2.9,-.7),r.lineTo(-2.9,3),r.absarc(0,3,2.9,Math.PI,0,!0),r.lineTo(2.9,-.7),r.closePath(),i.holes.push(r);let a=new ge,o=e?"#a7a9a6":"#8a8173",l=e?"#c2c4c0":"#a39a88";a.extrude("matte",o,i,1.4,0,0,-.7);for(let c=0;c<=12;c++){let h=Math.PI*c/12;a.box("matte",c%2?l:"#948b7b",.8,.62,1.75,Math.cos(h)*3.25,3+Math.sin(h)*3.25,0,0,0,h)}for(let c of[-3.25,3.25])for(let h=0;h<5;h++)a.box("matte",h%2?l:"#948b7b",.8,.68,1.75,c,-.5+h*.72,0);if(a.box("matte",l,18.6,.5,2,0,8.3,0),!e)for(let c=0;c<9;c++)a.box("matte",o,1.1,.6,1.5,-8.2+c*2.05,8.8,0);return n.add(a.build()),n.position.set(s.x,s.y,s.z),n.rotation.y=-s.th+Math.PI/2*-t,n}function hc(s,{fast:t=!1,mountain:e=!1,ghost:n=!1}={}){let i=new ae;if(s.length<2)return i;let r=0;s=s.map((u,d)=>(d&&(r+=Math.hypot(u.x-s[d-1].x,u.z-s[d-1].z)),{...u,d:r}));let a=new fr(fu),o=new fr(fu),l=new fr(sy),c=new fr(fu);for(let u of[.76,-.76])i.add(dr(ps(s,[[u-.075,-.22],[u-.04,-.05],[u-.06,0],[u+.06,0],[u+.04,-.05],[u+.075,-.22]].reverse()),ds.rail,!1));let h=u=>{let d=Math.sin(u*91.7)*4375.5;return d-Math.floor(d)},f=0;t?fs(s,1.3,u=>a.put(u.x,u.y-.27,u.z,.42,.16,2.6,u.th,Math.atan(u.g),0,"#8d8f8c")):fs(s,.86,u=>{let d=h(++f);a.put(u.x,u.y-.3,u.z,.3,.19,2.7+d*.12,u.th+(d-.5)*.03,Math.atan(u.g),0,d>.6?"#5a4634":d>.3?"#4d3b2c":"#66523f")});for(let u of iy(s)){let d=u.s,p=d[d.length-1].d-d[0].d;if(u.w===Ni&&i.add(dr(ps(d,t?[[2.9,-.75],[1.75,-.34],[-1.75,-.34],[-2.9,-.75]]:[[2.8,-.78],[1.65,-.33],[-1.65,-.33],[-2.8,-.78]]),t?ds.slab:ds.stone,!1)),u.w===qe){let x=[];for(let g=0;g<=14;g++){let m=Math.PI*g/14;x.push([Math.cos(m)*2.95,3+Math.sin(m)*2.95])}i.add(dr(ps(d,[[2.95,-.5],...x,[-2.95,-.5],[2.95,-.5]]),ds.dark,!1)),i.add(Mp(d[0],1,t),Mp(d[d.length-1],-1,t))}if(u.w===Ui)if(t)i.add(dr(ps(d,[[2.6,.55],[2.6,-.6],[1.2,-.95],[.95,-2.5],[-.95,-2.5],[-1.2,-.95],[-2.6,-.6],[-2.6,.55],[-2.35,.55],[-2.35,-.35],[2.35,-.35],[2.35,.55],[2.6,.55]]),ds.slab)),fs(d,24,x=>{let g=x.y-2.5,m=Math.min(x.gy,x.y-3)-3,v=g-m;c.put(x.x,g-.35,x.z,2.2,.7,3,x.th,0,0,"#a4a6a2"),c.put(x.x,m+v/2,x.z,1.6,v,2.2,x.th,0,0,"#b0b1ad"),c.put(x.x,Math.max(x.gy,-2)+.2,x.z,3.4,1.6,4.2,x.th,0,0,"#9a9b97")},Math.min(12,p/2));else{let x=e?l:o,g=e?["#8f3a2b","#a04633","#7a3024"]:["#6d5238","#7b5e41","#5d4530"],m=(y,T,S,_=0)=>new P(y.x-Math.sin(y.th)*T+Math.cos(y.th)*_,S,y.z+Math.cos(y.th)*T+Math.sin(y.th)*_);for(let y of[1.05,-1.05])i.add(dr(ps(d,[[y-.16,-.4],[y-.16,-1.7],[y+.16,-1.7],[y+.16,-.4],[y-.16,-.4]]),e?new be({color:"#8f3a2b",roughness:.6,metalness:.3}):new be({color:"#5d4530",roughness:.95})));for(let y of[1.75,-1.75])i.add(dr(ps(d,[[y-.035,.95],[y-.035,.87],[y+.035,.87],[y+.035,.95],[y-.035,.95]]),ds.dark,!1)),fs(d,3,T=>{x.put(...m(T,y,T.y+.28).toArray(),.09,1.35,.09,T.th,0,0,g[0])});fs(d,1.72,y=>x.put(y.x,y.y-.42,y.z,.32,.16,3.7,y.th,Math.atan(y.g),0,g[2]));let v=d.some(y=>y.gy<.3),M=null;fs(d,11,y=>{let T=y.y-1.7,S=Math.max(y.gy,-3)-.6,_=T-S,b=A=>1.15+(T-A)*.13;if(y.gy<1.2){let A=Math.min(T,5+(T>14?1:99));if(c.put(y.x,(A+S)/2,y.z,2.6,A-S,5.4+Math.min(_,30)*.1,y.th,0,0,"#8b8375"),c.put(y.x,A-.25,y.z,3.2,.5,6+Math.min(_,30)*.1,y.th,0,0,"#a39a88"),A>=T-.1){M=null;return}C(y,T,A);return}C(y,T,S);function C(A,I,F){for(let O of[-1,1])x.beam(m(A,O*b(I),I),m(A,O*b(F),F),.42,g[0]);for(let O of[-.4,.4])x.beam(m(A,O,I),m(A,O*(1+(I-F)*.06),F),.34,g[1]);x.beam(m(A,-2.1,I-.1),m(A,2.1,I-.1),.5,g[2]);let L=Math.max(1,Math.round((I-F)/7));for(let O=0;O<L;O++){let G=I-(I-F)*O/L,z=I-(I-F)*(O+1)/L;if(x.beam(m(A,-b(G),G,.15),m(A,b(z),z,.15),.2,g[2]),x.beam(m(A,b(G),G,-.15),m(A,-b(z),z,-.15),.2,g[2]),O&&(x.beam(m(A,-b(G)-.2,G),m(A,b(G)+.2,G),.3,g[1]),M&&M.lev===L))for(let H of[-1,1])x.beam(m(M.p,H*b(G),M.top-(M.top-M.bot)*O/L),m(A,H*b(G),G),.2,g[2])}M={p:A,lev:L,top:I,bot:F}}},Math.min(5.5,p/2))}}if(t){let u=[],d=null;fs(s,22,x=>{let g=Math.cos(x.th),m=Math.sin(x.th);if(s[Math.min(s.length-1,Math.round(x.d/r*(s.length-1)))].w===qe||(l.put(x.x+m*2.9,x.y+2.8,x.z-g*2.9,.16,7,.16,x.th,0,0,"#8b949b"),l.put(x.x+m*1.4,x.y+5.95,x.z-g*1.4,.08,.08,3,x.th,0,0,"#8b949b")),d){u.push(d.x,d.y+5.36,d.z,x.x,x.y+5.36,x.z);let M=[(d.x+x.x)/2,(d.y+x.y)/2+5.55,(d.z+x.z)/2];u.push(d.x,d.y+6.1,d.z,...M,...M,x.x,x.y+6.1,x.z)}d=x},6);let p=new me;p.setAttribute("position",new Jt(u,3)),u.length&&i.add(new Vr(p,ds.wire))}for(let u of[a,o,l,c]){let d=u.mesh();d&&i.add(d)}return i}function Sp(s){s.traverse(t=>{t.isInstancedMesh?t.dispose():t.geometry&&t.geometry!==bp&&t.geometry.dispose()})}function wp(s,t,e=.35){return ps(s,[[t,e],[-t,e]])}var pr={ok:"#5fd07a",warn:"#ffb52e",join:"#ffd95e"},Ta=(s,t)=>Bi(128,128,e=>{e.fillStyle="rgba(8,20,17,.55)",e.beginPath(),e.arc(64,64,60,0,7),e.fill(),e.fillStyle=s,e.beginPath(),e.arc(64,64,t?50:40,0,7),e.fill(),t&&(e.strokeStyle="#fff",e.lineWidth=9,e.beginPath(),e.arc(64,64,50,0,7),e.stroke())}),uc=class{constructor(t,e,n){let i=hu[e.env],r=this.scene=new li;this.terrain=e,this.fast=n==="speed",this.r=t,this.sky=uu(e.env),r.add(this.sky),r.fog=new Ki(i.fog,i.near,i.far);let a=new Li(t),o=new li;o.add(uu(e.env)),this.envT=a.fromScene(o,.02,1,9e3),r.environment=this.envT.texture,r.environmentIntensity=i.env,a.dispose();let l=this.sun=new Ri(i.sunCol,i.sunI);this.sd=new P(...i.sun).normalize(),l.castShadow=!0,l.shadow.mapSize.set(2048,2048),l.shadow.bias=-6e-4,l.shadow.normalBias=.35,r.add(l,l.target),this.ground=new sc(e),r.add(this.ground.group),this.scenery=new lc(e,this.fast),r.add(this.scenery.group),this.rails=null,this.fan=new ae,r.add(this.fan),this.tex={ok:Ta(pr.ok),warn:Ta(pr.warn),join:Ta(pr.join,!0),okB:Ta(pr.ok,!0),warnB:Ta(pr.warn,!0)};let c=e.B;this.flag=this.makeFlag(),this.flag.position.set(c.x,c.y,c.z),r.add(this.flag)}makeFlag(){let t=new ae,e=new Tn({color:"#ffd95e",transparent:!0,opacity:.9,fog:!1}),n=new ue(new on(.35,.35,42,8),e);n.position.y=21;let i=new ue(new is(7,.5,8,40),e);i.rotation.x=Math.PI/2,i.position.y=1,this.beaconRing=i;let r=new ue(new ra(3.4),e);return r.position.y=45,this.beacon=r,t.add(n,i,r),t}setTrack(t){this.rails&&(this.scene.remove(this.rails),this.rails.traverse(o=>o.isGroup||0),Sp(this.rails));let e=o=>hc(o,{fast:this.fast,mountain:this.terrain.env==="mountain"}),n=this.rails=new ae,i=new dn(t),r=this.terrain.B,a=[...i.pts];if(n.add(e(i.pts)),!t.done){let o=[];for(let l=0;l<=Ct.STUB;l+=6)o.push({x:r.x+Math.cos(r.th)*l,z:r.z+Math.sin(r.th)*l,y:r.y,th:r.th,k:0,g:0,w:0,gy:r.y});n.add(e(o)),a.push(...o)}this.scene.add(n),this.ground.carve(a),this.scenery.clear(a),this.flag.visible=!t.done}showFan(t,e){for(let n of[...this.fan.children])this.fan.remove(n),n.isMesh&&n.geometry.dispose();for(let n of t){let i=n===e,r=pr[n.level],a=new ue(wp(n.p.samples,i?1.9:.55,.5),new Tn({color:r,transparent:!0,opacity:i?.85:.55,depthTest:!1,side:Ie,fog:!1}));a.renderOrder=i?21:20,this.fan.add(a),i&&this.fan.add(this.curtain(n.p));let o=new Gr(new qs({map:this.tex[n.level==="join"?"join":n.level+(i?"B":"")],sizeAttenuation:!1,depthTest:!1,fog:!1})),l=n.p.end;o.position.set(l.x,l.y+1,l.z),o.scale.setScalar(i||n.level==="join"?.045:.03),o.renderOrder=22,this.fan.add(o)}}curtain(t){let e=[],n=[],i=t.samples,r=l=>l===Ui?[.45,.8,1]:l===qe?[.75,.5,.32]:[1,.95,.75];for(let l=1;l<i.length;l++){let c=i[l-1],h=i[l],f=Math.max(c.gy,0),u=Math.max(h.gy,0);e.push(c.x,c.y,c.z,c.x,f,c.z,h.x,h.y,h.z,h.x,h.y,h.z,c.x,f,c.z,h.x,u,h.z);for(let d=0;d<6;d++)n.push(...r(h.w))}let a=new me;a.setAttribute("position",new Jt(e,3)),a.setAttribute("color",new Jt(n,3));let o=new ue(a,new Tn({vertexColors:!0,transparent:!0,opacity:.34,side:Ie,depthWrite:!1,depthTest:!1,fog:!1}));return o.renderOrder=19,o}frame(t,e,n,i){let r=Math.min(520,Math.max(55,n*.85)),a=this.sun;a.target.position.copy(e),a.position.copy(e).addScaledVector(this.sd,700);let o=a.shadow.camera;Math.abs(o.right-r)>r*.08&&(o.left=-r,o.right=r,o.top=r,o.bottom=-r,o.near=150,o.far=1300,o.updateProjectionMatrix(),a.shadow.normalBias=r/420),this.sky.position.copy(i.position),this.sky.material.uniforms.t.value=t,this.ground.tick(t),this.flag.visible&&(this.beacon.rotation.y=t*1.4,this.beacon.position.y=45+Math.sin(t*2)*1.3,this.beaconRing.scale.setScalar(1+.12*Math.sin(t*3)))}dispose(){this.scene.traverse(t=>{t.isInstancedMesh&&t.dispose(),t.geometry&&!t.userData.shared&&t.geometry.dispose()}),this.envT.dispose(),this.sun.shadow.map?.dispose()}};var mr=class{constructor(t){this.cam=t,this.t=new P,this.yaw=0,this.pitch=.7,this.dist=200,this.g={t:new P,yaw:0,pitch:.7,dist:200},this.min=14,this.max=1500,this.floor=null,this.pmin=.06}go(t,e){t.t&&this.g.t.copy(t.t);for(let n of["yaw","pitch","dist"])t[n]!==void 0&&(this.g[n]=t[n]);if(t.yaw!==void 0){for(;this.g.yaw-this.yaw>Math.PI;)this.yaw+=2*Math.PI;for(;this.g.yaw-this.yaw<-Math.PI;)this.yaw-=2*Math.PI}e&&(this.t.copy(this.g.t),this.yaw=this.g.yaw,this.pitch=this.g.pitch,this.dist=this.g.dist)}spin(t,e){this.g.yaw+=t*.005,this.g.pitch=Math.min(1.5,Math.max(this.pmin,this.g.pitch+e*.004))}pan(t,e,n){let i=2*Math.tan(this.cam.fov*Math.PI/360)*this.dist/n,r=Math.cos(this.yaw),a=Math.sin(this.yaw),o=e*i/Math.max(.35,Math.sin(this.pitch)),l=-t*i;this.g.t.x+=r*o-a*l,this.g.t.z+=a*o+r*l}zoom(t){this.g.dist=Math.min(this.max,Math.max(this.min,this.g.dist*t))}tick(t,e=7){let n=1-Math.exp(-t*e),i=this.g;this.t.lerp(i.t,n),this.yaw+=(i.yaw-this.yaw)*n,this.pitch+=(i.pitch-this.pitch)*n,this.dist+=(i.dist-this.dist)*n;let r=Math.cos(this.pitch)*this.dist,a=this.cam.position;a.set(this.t.x-Math.cos(this.yaw)*r,this.t.y+Math.sin(this.pitch)*this.dist,this.t.z-Math.sin(this.yaw)*r),this.floor&&(a.y=Math.max(a.y,this.floor(a.x,a.z)+3)),this.cam.up.set(0,1,0),this.cam.lookAt(this.t)}};var gr="#17191b",pn="#3a3d40",De="#c3c8cc",he="#26292b",pi="#d9a441",Ep="#b8693c",mu="#a3261b",fc={black:{name:"Coal black",body:"#1b1d1f",cab:"#1f2224",trim:"#d9a441",wheel:"#232527",tire:"#8f969b"},green:{name:"Forest green",body:"#1c4a34",cab:"#1c4a34",trim:"#e2b04e",wheel:"#7c2018",tire:"#8f969b"},blue:{name:"Lake blue",body:"#1b3f66",cab:"#1b3f66",trim:"#dfe3e6",wheel:"#1b3f66",tire:"#8f969b"},maroon:{name:"Crimson",body:"#6a1a1f",cab:"#6a1a1f",trim:"#e2b04e",wheel:"#6a1a1f",tire:"#8f969b"}},ry={consolidation:{r:.74,cr:.33,drivers:[2.95,1.33,-.29,-1.91],main:2,axis:2.82,rb:.93,x0:-3,x1:4.7,sb:6.45,cyl:5,cylY:.92,pilot:[5.55],pr:.43,trail:null,cab:-4.75,front:7,back:-7.35,stack:5.65,len:15.1,num:"2814"},pacific:{r:.99,cr:.36,drivers:[2.75,.62,-1.51],main:1,axis:3.08,rb:.97,x0:-3.3,x1:5.5,sb:7.35,cyl:5.75,cylY:1.05,pilot:[4.95,6.6],pr:.46,trail:-4.35,cab:-5.5,front:8,back:-8.2,stack:6.5,len:16.9,num:"4622"}};function Tp(s,t,e,{weight:n=0,pin:i=0,cr:r=0}={}){let a=new ge;a.add(new ns([[s-.075,-.06],[s-.075,.07],[s-.01,.075],[s,.05],[s,-.04],[s+.035,-.05],[s+.035,-.08],[s-.075,-.06]].map(o=>new at(...o)),44),"metal",e.tire,0,0,0,-Math.PI/2),a.add(new is(s-.1,.042,8,44),"paint",e.wheel);for(let o=0;o<t;o++){let l=o/t*6.2832;a.add(new on(.028,.045,s-.2,6),"paint",e.wheel,Math.sin(l)*s*.48,Math.cos(l)*s*.48,0,0,0,-l)}if(a.cz("paint",e.wheel,.17,.2,0,0,.01,20),a.cz("metal",De,.085,.26,0,0,.02,16),n){let o=new Ce,l=Math.PI-n,c=Math.PI+n;o.absarc(0,0,s-.12,l,c),o.closePath(),a.extrude("paint",e.wheel,o,.09,0,0,-.02,0,0,0,.01,16)}return i&&(a.cz("paint",e.wheel,.12,.16,r,0,.02,16),a.box("paint",e.wheel,r,.18,.1,r/2,0,.02),a.cz("metal",De,.06,i,r,0,i/2+.05,14)),a}function dc(s,t,e,n=.11){let i=new ge,r=ac([[0,-t*.8],[s,-t],[s,t],[0,t*.8]]);i.extrude("metal",e,r,.05,0,0,-.025,0,0,0,.008),i.box("metal","#8d9296",s-.5,t*.8,.062,s/2,0,0);for(let a of[0,s])i.cz("metal",De,n,.085,a,0,0,18),i.cz("metal",pi,n*.5,.1,a,0,0,12);return i}function Ap(s,t="black"){let e=ry[s],n=fc[t],i=new ae,r=new ge,{r:a,axis:o,rb:l}=e,c=e.drivers,h=e.back+.5,f=e.front-.55,u=a+.12;r.both((k,U)=>{k.box("iron",gr,f-h,.3,.1,(h+f)/2,u,.5*U);for(let $ of c)k.box("iron",gr,.46,.62,.14,$,a,.5*U),k.pipe("iron",he,.03,[[$-.55,u+.34,.56*U],[$,u+.44,.56*U],[$+.55,u+.34,.56*U]]),k.bar("iron",he,.03,[$-.55,u+.34,.56*U],[$-.55,u+.1,.56*U]),k.bar("iron",he,.03,[$+.55,u+.34,.56*U],[$+.55,u+.1,.56*U]);for(let $ of c)k.box("iron",pn,.09,.42,.13,$-a-.07,a+.05,.74*U,0,0,.12),k.bar("iron",pn,.025,[$-a-.12,a+.5,.74*U],[$-a-.1,a-.2,.74*U])}),r.box("iron",gr,.35,.34,1.1,f,u,0);let d=e.x1-e.x0,p=[];p.push([l+.07,0],[l+.07,d*.38],[l,d*.62],[l,d]),r.lathe("paint",n.body,p,48,e.x0,o,0,0,0,-Math.PI/2);for(let k=0;k<=6;k++){let U=k/6,$=U<.38?l+.07:U<.62?l+.07*(1-(U-.38)/.24):l;r.cx(k===0||k===6?"metal":"paint",k===0||k===6?n.trim:n.body,$+.018,.07,e.x0+d*U,o,0,48)}let x=e.sb-e.x1,g=l+.035;r.cx("iron","#2b2d2f",g,x,e.x1+x/2,o,0,48),r.lathe("iron","#2b2d2f",[[0,.2],[.34,.19],[.62,.12],[.72,.03],[.74,0],[g-.02,0],[g,-.03]],48,e.sb,o,0,0,0,-Math.PI/2);for(let k=0;k<20;k++){let U=k/20*6.283;r.cx("metal",pn,.025,.05,e.sb+.02,o+Math.cos(U)*(g-.1),Math.sin(U)*(g-.1),6)}for(let k=0;k<8;k++){let U=k/8*6.283+.39;r.box("metal",pn,.05,.13,.06,e.sb+.05,o+Math.cos(U)*.72,Math.sin(U)*.72,U)}r.cx("metal",De,.07,.12,e.sb+.23,o,0,14),r.box("metal",De,.03,.36,.04,e.sb+.27,o,0,.5),r.box("metal",De,.03,.36,.04,e.sb+.3,o,0,-.9),r.box("iron",pn,.05,.08,.74,e.sb+.13,o+.3,.42),r.box("iron",pn,.05,.08,.74,e.sb+.13,o-.3,.42),r.cy("iron",pn,.04,.8,e.sb+.07,o,.78,8),r.add(new on(.2,.2,.05,28),"metal",n.trim,e.sb+.2,o-.38,0,0,0,-Math.PI/2),r.extrude("iron",gr,ac([[-.62,0],[.62,0],[.5,1.25],[-.5,1.25]]),1.1,e.stack-.55-.1,o-1.95,0,0,Math.PI/2,0),r.both((k,U)=>{let $=1.27*U,lt=e.cylY;k.cx("paint",n.body,.43,1.2,e.cyl,lt,$,30),k.cx("metal",De,.45,.07,e.cyl+.62,lt,$,30),k.cx("metal",De,.45,.07,e.cyl-.62,lt,$,30),k.cx("metal",n.trim,.2,.1,e.cyl+.68,lt,$,20),k.cx("paint",n.body,.27,1.35,e.cyl,lt+.63,$-.04*U,24),k.cx("metal",De,.28,.05,e.cyl+.69,lt+.63,$-.04*U,24),k.cx("metal",De,.28,.05,e.cyl-.69,lt+.63,$-.04*U,24),k.box("paint",n.body,1.1,.5,.5,e.cyl,lt+.3,$-.22*U);for(let N=0;N<10;N++){let Qt=N/10*6.283;k.cx("metal",pn,.022,.04,e.cyl+.66,lt+Math.cos(Qt)*.36,$+Math.sin(Qt)*.36,6)}k.pipe("iron","#2b2d2f",.15,[[e.stack-.1,o+.35,.78*U],[e.stack-.1,o-.3,1.12*U],[e.cyl,lt+.85,1.2*U]],14);let Rt=e.cyl-.7,Pt=1.55;for(let N of[.17,-.17])k.box("metal","#9aa0a4",Pt,.055,.12,Rt-Pt/2,lt+N,$);k.box("iron",he,.1,.95,.1,Rt-Pt,lt+.32,$-.05*U),k.box("iron",he,.1,.1,.75,Rt-Pt,lt+.7,$-.35*U),k.cx("iron",he,.03,.3,e.cyl-.4,lt-.5,$,8),k.cx("iron",he,.03,.3,e.cyl+.4,lt-.5,$,8)});let m=o+g;r.lathe("iron","#232527",[[.62,-.12],[.5,.02],[.36,.1],[.31,.22],[.3,.85],[.36,.93],[.4,.96],[.4,1.03],[.34,1.06],[.27,1],[.26,.4]],32,e.stack,m-.05,0),r.lathe("metal",n.trim,[[.355,.9],[.41,.95],[.41,1.03],[.35,1.05]],32,e.stack,m-.045,0);let v=(k,U,$,lt)=>{r.lathe("paint",n.body,[[U+.2,-.14],[U+.06,0],[U,.12],[U,$*.62],[U*.9,$*.84],[U*.6,$*.97],[0,$]],36,k,o+l-.02,0),lt&&r.lathe("metal",n.trim,[[U+.1,-.03],[U+.045,.06],[U+.01,.1]],36,k,o+l-.015,0)},M=Math.max(2*a+.3,1.95),y=e.x0+d*.74,T=e.x0+d*.42;v(y,.4,.72,!0),v(T,.47,.84,!0),r.both((k,U)=>{for(let $ of[c[0]+.3,c[1]+.3]){let lt=[];for(let Pt=0;Pt<=9;Pt++){let N=Pt/9,Qt=.32+N*1.45,Yt=l+.06;lt.push([y+($-y)*Math.min(1,N*1.15),o+Math.cos(Qt)*Yt,Math.sin(Qt)*Yt*U])}lt.push([$,M,1*U],[$,2*a+.1,.84*U],[$+.05,2*a-.1,.8*U]),k.pipe("metal",Ep,.02,lt,44)}});for(let k of[-.16,.16])r.cy("metal",pi,.07,.34,T-.95,o+l+.22,k,12,.05),r.cy("metal",De,.035,.2,T-.95,o+l+.45,k,8);r.cy("metal",pi,.055,.42,T+.1,o+l+1,0,12),r.cy("metal",pi,.085,.16,T+.1,o+l+1.2,0,12);let S=e.x0+d*.9;r.box("iron",he,.1,.5,.06,S,o+l+.22,.26),r.box("iron",he,.1,.5,.06,S,o+l+.22,-.26),r.bar("iron",he,.03,[S,o+l+.45,-.28],[S,o+l+.45,.28]),r.lathe("metal",pi,[[0,.3],[.07,.3],[.11,.22],[.13,.08],[.2,-.02],[.18,-.02],[.1,.06]],24,S,o+l+.13,0),r.cz("iron",he,.12,.3,e.x0+.55,o+l+.22,.25,14),r.box("iron",he,.3,.1,.4,e.x0+.55,o+l+.06,.2);let _=e.cab-.05,b=e.x0-_+.02,C=new Ce,A=l+.1,I=-1.35;C.moveTo(-1.18,I),C.lineTo(-1.12,-.1),C.absarc(0,0,A,Math.PI*.97,Math.PI*.03,!0),C.lineTo(1.18,I),C.closePath(),r.extrude("paint",n.body,C,b,_,o,0,0,Math.PI/2,0,0,28),r.both((k,U)=>{for(let $=0;$<4;$++)for(let lt=0;lt<3;lt++)k.cz("metal",pn,.025,.05,_+.3+$*b/4.2,o-.35-lt*.3,1.15*U,6)}),r.box("iron","#1d1f20",b+.5,.5,1.7,_+b/2,o+I-.2,0);let F=e.cab-e.back-.15,L=e.cab-F/2,O=1.48,G=1.72,z=o+1.02,H=new Ce,Z=(k,U)=>{let $=new $n;return $.moveTo(k,z-.95),$.lineTo(k+U,z-.95),$.lineTo(k+U,z-.22),$.lineTo(k,z-.22),$.closePath(),$};H.moveTo(0,G-.45),H.lineTo(F-.55,G-.45),H.lineTo(F-.55,G+.3),H.quadraticCurveTo(F-.2,G+.9,F-.22,z-.2),H.lineTo(F-.02,z),H.lineTo(0,z),H.closePath(),H.holes.push(Z(.28,.56),Z(.94,.56)),r.both((k,U)=>{k.extrude("paint",n.cab,H,.06,e.cab,0,O*U+(U>0?-.06:0),0,0,0)}),r.parts.paint.splice(-2,2),r.at(e.cab,0,0,k=>k.both((U,$)=>{U.extrude("paint",n.cab,H,.06,0,0,O*$-.03,0,0,0);for(let[lt,Rt]of[[.28,.56],[.94,.56]])U.box("metal",n.trim,Rt+.08,.04,.09,lt+Rt/2,z-.95,O*$),U.box("metal",n.trim,Rt+.08,.04,.09,lt+Rt/2,z-.22,O*$),U.box("metal",n.trim,.04,.73,.09,lt,z-.585,O*$),U.box("metal",n.trim,.04,.73,.09,lt+Rt,z-.585,O*$);U.box("matte","#4a2d1c",1.25,.07,.14,.9,z-.99,(O+.05)*$),U.bar("metal",n.trim,.022,[F-.62,G-.3,(O+.06)*$],[F-.3,z-.3,(O+.06)*$]);for(let lt=0;lt<3;lt++)U.box("iron",he,.42,.035,.28,F-.85,G-.55-lt*.33,(O-.12)*$);U.box("iron",he,.04,1,.04,F-.66,G-.85,(O-.02)*$),U.box("iron",he,.04,1,.04,F-1.05,G-.85,(O-.02)*$)}),0,0,0,[-1,1,1]);let V=new Ce;V.moveTo(-O,G-.45),V.lineTo(O,G-.45),V.lineTo(O,z),V.quadraticCurveTo(0,z+.62,-O,z),V.closePath();for(let k of[1,-1]){let U=new $n;U.moveTo(k*1.36,z-.72),U.lineTo(k*1.36,z-.08),U.lineTo(k*.98,z-.02+.1),U.lineTo(k*1.16,z-.72),U.closePath(),V.holes.push(U)}r.extrude("paint",n.cab,V,.06,e.cab-.06,0,0,0,Math.PI/2,0);let tt=new Ce;tt.moveTo(-O-.16,z-.06),tt.quadraticCurveTo(0,z+.7,O+.16,z-.06),tt.lineTo(O+.16,z),tt.quadraticCurveTo(0,z+.78,-O-.16,z),tt.closePath(),r.extrude("iron","#232527",tt,F+.35,e.back-.05,0,0,0,Math.PI/2,0,0,18),r.box("iron","#232527",.8,.07,.9,L,z+.42,0),r.box("matte","#4b3a2a",F,.08,O*2-.1,L,G-.1,0);let ot=e.cab-.12;r.cx("iron","#202224",1,.14,ot,o-.15,0,32),r.box("iron","#101112",.06,.42,.56,ot-.09,o-.82,0),r.box("glow","#ff7a1f",.02,.1,.4,ot-.125,o-.82,0);for(let[k,U,$]of[[.42,0,.15],[.3,.38,.1],[.3,-.38,.1]])r.cx("metal",pi,$+.02,.06,ot-.1,o+k,U,18),r.cx("matte","#f4f0e2",$,.07,ot-.105,o+k,U,18);r.bar("metal",mu,.03,[ot-.12,o+.05,.1],[ot-.3,o+.05,.75]);for(let k of[-.5,.5])r.cy("metal",pi,.03,.4,ot-.12,o-.2,k,8),r.box("matte","#5a3220",.4,.1,.45,L-.1,G+.55,k*2.1);let ht=Math.max(2*a+.3,1.95),zt=e.sb-.35;r.both((k,U)=>{k.box("iron","#232527",zt-e.cab,.06,.62,(zt+e.cab)/2,ht,1.2*U),k.box("metal",n.trim,zt-e.cab,.05,.025,(zt+e.cab)/2,ht-.01,1.52*U),k.pipe("iron","#232527",.035,[[zt,ht,1.2*U],[zt+.5,ht-.5,1.2*U],[e.front-.5,u+.42,1.2*U]],10);for(let Rt=1;Rt<4;Rt++)k.box("iron","#232527",.24,.04,.5,zt+Rt*(e.front-.5-zt)/4,ht-Rt*(ht-u-.42)/4-.03,1.15*U);let $=o+.42,lt=Math.sqrt(g*g-.42*.42)+.11;k.pipe("metal",De,.024,[[e.cab+.05,$,lt*U],[0,$,lt*U],[e.sb-.2,$,lt*U],[e.sb+.12,$+.1,(lt-.3)*U],[e.sb+.14,o+.8,.25*U]],40);for(let Rt=e.cab+.5;Rt<e.sb;Rt+=1.35)k.cz("metal",De,.018,.14,Rt,$,(lt-.06)*U,6);k.pipe("metal",Ep,.034,[[e.cab,o-.25,1.13*U],[e.x0+.5,o-.22,1.1*U],[y+.3,o-.1,(l+.07)*U],[y+.7,o+.02,(l+.02)*U]],30),k.cz("metal",pi,.09,.12,y+.7,o+.02,(l+.03)*U,12),k.pipe("iron",he,.045,[[e.cab,ht-.14,1.3*U],[0,ht-.14,1.3*U],[zt,ht-.14,1.3*U]],12),k.cx("iron",he,.2,1.9,e.x0+d*.28,ht-.32,1.18*U,20),k.lathe("iron",he,[[0,.06],[.13,.04],[.2,0]],20,e.x0+d*.28+.95,ht-.32,1.18*U,0,0,-Math.PI/2)});let J=e.x0+d*.55;r.cy("metal","#6d7377",.15,.42,J,ht+.62,1.16,16),r.cy("metal","#6d7377",.17,.42,J,ht+.16,1.16,16),r.cy("metal",De,.05,.2,J,ht+.39,1.16,8);for(let k=0;k<5;k++)r.cy("metal","#7f868a",.19,.025,J,ht+.02+k*.075,1.16,16);r.box("paint",mu,.16,.34,2.75,e.front-.5,u+.24,0),r.box("iron","#232527",1.15,.06,2.5,e.front-1.05,u+.43,0);let pt=e.front-.42;for(let k=-7;k<=7;k++){let U=k*.17;r.bar("iron",k%2?"#232527":"#2b2d2f",.034,[pt,u+.1,U],[pt+.95-Math.abs(k)*.085,.17,U*.92])}r.pipe("iron","#232527",.045,[[pt+.3,.15,1.2],[pt+.95,.15,.05],[pt+.95,.15,-.05],[pt+.3,.15,-1.2]],20),r.box("iron",pn,.5,.16,.18,pt+.15,u+.2,0),r.box("iron",pn,.18,.34,.26,pt+.42,u+.2,0),r.both((k,U)=>{k.cy("metal",n.trim,.02,.75,e.front-.6,u+.8,1.15*U,8),k.box("glow","#fff1c4",.07,.13,.1,e.front-.55,u+.62,.95*U),k.box("iron",he,.13,.2,.15,e.front-.61,u+.62,.95*U)});let Tt=e.sb+.02,Bt=o+g+.16;r.box("iron",he,.5,.06,.4,Tt-.08,Bt-.22,0),r.cx("iron",he,.24,.46,Tt,Bt+.02,0,24),r.cx("metal",n.trim,.255,.05,Tt+.23,Bt+.02,0,24),r.cx("glow","#fff6d8",.2,.03,Tt+.25,Bt+.02,0,24),i.add(r.build());for(let k of[1,-1]){let U=zi(e.num,1.15,.42,n.trim);U.position.set(e.cab-F/2+.15,G+.02,(O+.045)*k),k<0&&(U.rotation.y=Math.PI),i.add(U)}let xt=zi(e.num.slice(0,2),.3,.2,"#17191b");xt.position.set(e.sb+.235,o-.38,0),xt.rotation.y=Math.PI/2,i.add(xt);let Ut={spin:[],sides:[]},pe=c[e.main],jt=c.map((k,U)=>Tp(a,a>.9?18:14,n,{weight:U===e.main?.75:.5,pin:U===e.main?.4:.26,cr:e.cr})).map(k=>k.build());c.forEach((k,U)=>{let $=new ae;$.position.set(k,a,0);for(let Rt of[1,-1]){let Pt=jt[U].clone();Pt.position.z=.76*Rt,Rt<0&&(Pt.scale.z=-1,Pt.rotation.z=Math.PI/2),$.add(Pt)}let lt=new ge;lt.cz("iron",he,.09,1.5,0,0,0,12),$.add(lt.build()),i.add($),Ut.spin.push([$,a])});let oe=Tp(e.pr,10,n).build(),nt=(k,U)=>{let $=new ae,lt=new ge;k.length>1?lt.both((Rt,Pt)=>Rt.box("iron",he,k[1]-k[0]+.5,.16,.1,(k[0]+k[1])/2,U+.02,.56*Pt)):lt.box("iron",he,.3,.2,1.3,k[0],U+.1,0),$.add(lt.build());for(let Rt of k){let Pt=new ae;Pt.position.set(Rt,U,0);for(let N of[1,-1]){let Qt=oe.clone();Qt.scale.set(U/e.pr,U/e.pr,N),Qt.position.z=.76*N,Pt.add(Qt)}$.add(Pt),Ut.spin.push([Pt,U])}i.add($)};if(nt(e.pilot,e.pr),e.trail){nt([e.trail],.54);let k=new ge;k.both((U,$)=>U.box("iron",he,1.5,.3,.14,e.trail,.62,1*$)),i.add(k.build())}let ft=e.cyl-.7-pe-.78,ut=Math.max(...c)-Math.min(...c);for(let k of[1,-1]){let U={s:k,z:k,phase:k>0?0:Math.PI/2},$=new ge;$.at(Math.min(...c),0,0,Qt=>{var de;let Yt=dc(ut,.065,"#b9bfc3");for(let ct in Yt.parts)((de=$.parts)[ct]||(de[ct]=[])).push(...Yt.parts[ct].map(ye=>ye.applyMatrix4($.stack[$.stack.length-1])))});for(let Qt of c)$.cz("metal",De,.125,.09,Qt,0,0,18),$.cz("metal",pi,.05,.13,Qt,0,0,10);U.couple=$.build(),U.main=dc(ft,.085,"#c6ccd0",.13).build();let lt=new ge;lt.box("metal","#aab0b4",.42,.26,.16,0,0,0),lt.cx("metal",De,.045,1.5,.95,0,0,12),lt.box("metal",De,.08,.46,.05,0,-.28,.06*k),U.cross=lt.build();let Rt=new ge;Rt.box("metal",De,.42,.09,.05,.1,0,0),U.ecc=Rt.build(),U.lx=pe+(e.cyl-pe)*.52,U.ly=ht-.42;let Pt=U.lx-pe;U.eLen=Math.hypot(Pt,U.ly-.42-a),U.er=dc(U.eLen,.035,"#b9bfc3",.06).build();let N=new ge;N.box("metal","#9aa0a4",.09,.74,.07,0,-.02,0,0,0,0),N.cz("metal",De,.07,.12,0,0,0,12),U.link=N.build(),U.rad=dc(e.cyl-.75-U.lx,.03,"#b9bfc3",.05).build();for(let Qt of[U.couple,U.main,U.cross,U.ecc,U.er,U.link,U.rad])i.add(Qt);Ut.sides.push(U)}let At=k=>{for(let[U,$]of Ut.spin)U.rotation.z=-k/$;for(let U of Ut.sides){let $=-k/a+(U.s<0?Math.PI/2:0),lt=Math.cos($)*e.cr,Rt=Math.sin($)*e.cr,Pt=U.s;U.couple.position.set(lt,a+Rt,.92*Pt);let N=pe+lt,Qt=a+Rt,Yt=e.cylY-Qt,de=N+Math.sqrt(ft*ft-Yt*Yt);U.main.position.set(N,Qt,1.09*Pt),U.main.rotation.z=Math.atan2(Yt,de-N),U.cross.position.set(de,e.cylY,1.27*Pt);let ct=$+Math.PI/2,ye=pe+Math.cos(ct)*.2,kt=a+Math.sin(ct)*.2;U.ecc.position.set(N,Qt,1.17*Pt),U.ecc.rotation.z=Math.atan2(kt-Qt,ye-N);let Wt=Math.cos(ct)*.28,R=U.lx+Wt*.75,w=U.ly-.4;U.er.position.set(ye,kt,1.22*Pt),U.er.rotation.z=Math.atan2(w-kt,R-ye),U.link.position.set(U.lx,U.ly,1.22*Pt),U.link.rotation.z=Wt*1.7,U.rad.position.set(U.lx-Wt*.35,U.ly+.16,1.22*Pt),U.rad.rotation.z=Math.atan2(e.cylY+.63-U.ly-.16,e.cyl-.75-U.lx)}};return At(0),{group:i,update:At,len:e.len,bf:Math.max(...c),br:Math.min(...c),stack:new P(e.stack,m+1.05,0),cylinders:[e.cyl+.5,e.cylY,1.5],eye:new P(e.cab-.7,o+.95,1.98),wheelR:a,whistle:new P(T+.1,o+l+1.3,0)}}function bn(s,t,e=.42){s.both((n,i)=>{let r=.98*i;n.box("iron",he,2.35,.12,.1,t,e+.3,r),n.bar("iron",he,.05,[t-1.1,e+.26,r],[t-.35,e-.12,r]),n.bar("iron",he,.05,[t+1.1,e+.26,r],[t+.35,e-.12,r]),n.box("iron",he,.85,.1,.1,t,e-.14,r);for(let a=-1;a<=1;a++)n.cy("iron","#4b4f52",.07,.34,t+a*.17,e+.08,r,8);for(let a of[-.88,.88])n.box("iron",he,.3,.3,.16,t+a,e+.02,r),n.cz("metal","#777",.07,.18,t+a,e,r,10)}),s.box("iron",he,.34,.22,2,t,e+.28,0)}var pu;function ay(s=.42){if(!pu){let e=new ge;e.both((n,i)=>{n.lathe("metal","#a9adb0",[[0,.03],[.16,.03],[.2,-.01],[.33,0],[.36,.05],[.42,.05],[.42,-.05],[.465,-.06],[.465,-.09],[0,-.05]],26,0,0,.76*i,Math.PI/2*i),n.box("iron","#5d6164",.1,.26,.03,.18,0,.8*i)}),e.cz("iron",he,.07,1.5,0,0,0,10),pu=e.build()}let t=pu.clone();return t.scale.setScalar(s/.42),t}function mi(s,t,e=.42){return t.map(n=>{let i=ay(e);return i.position.set(n,e,0),s.add(i),[i,e]})}var ti=s=>t=>{for(let[e,n]of s)e.rotation.z=-t/n};function gu(s,t,e,n,i,r,a=1){let o=a*9301+7,l=()=>(o=(o*9301+49297)%233280)/233280,c=26,h=14,f=new ln(t,e,c,h);f.rotateX(-Math.PI/2);let u=f.attributes.position,d=(x,g)=>n*Math.pow(Math.max(0,1-Math.pow(Math.abs(x)/(t/2),4)),.8)*Math.pow(Math.max(0,1-Math.pow(Math.abs(g)/(e/2),2.6)),.8);for(let x=0;x<u.count;x++)u.setY(x,d(u.getX(x),u.getZ(x))+(l()-.5)*.1);let p=f.toNonIndexed();p.computeVertexNormals(),s.add(p,"iron","#141517",i,r,0);for(let x=0;x<t*e*7;x++){let g=(l()-.5)*t*.94,m=(l()-.5)*e*.92,v=new es(.07+l()*.11,0);s.add(v,"iron",l()>.5?"#1b1c1f":"#26282c",i+g,r+d(g,m)+.02,m,l()*3,l()*3,l()*3)}}function Rp(s,t="black"){let e=fc[t],n=new ae,i=new ge,r=9.3,a=1.42,o=1.12,l=s==="pacific"?3.25:2.95;i.box("iron",gr,r,.24,2.3,0,o-.06,0),i.box("iron",gr,.24,.36,2.8,r/2-.1,o,0),i.box("paint",mu,.24,.36,2.8,-r/2+.1,o,0);let c=mp(r-.5,a*2,.28);i.add(new ts(c,{depth:l-o-.5,bevelEnabled:!1,curveSegments:6}),"paint",e.body,0,o+.06,0,-Math.PI/2),i.box("iron","#1b1d1f",3.2,.06,a*2-.1,-r/2+1.95,l-.42,0),i.both((f,u)=>{f.extrude("paint",e.body,ac([[0,0],[.07,0],[.07,.55],[.25,.95],[.2,.98],[0,.6]].map(([d,p])=>[d*u,p])),5.35,-1.2,l-.46,(a-.07)*u,0,Math.PI/2,0),f.box("metal",e.trim,r-.9,.035,.02,0,o+.32,(a+.005)*u),f.box("metal",e.trim,r-.9,.035,.02,0,l-.62,(a+.005)*u);for(let d=0;d<34;d++){let p=-r/2+.6+d*(r-1.2)/33;for(let x of[o+.16,l-.5])f.add(new wi(.022,6,4),"paint",e.body,p,x,a*u)}for(let d of[-2.6,0,2.6])for(let p=0;p<9;p++)f.add(new wi(.02,6,4),"paint",e.body,d,o+.25+p*(l-o-.8)/8,a*u);f.bar("metal",e.trim,.022,[r/2-.22,o+.2,(a+.07)*u],[r/2-.22,l-.1,(a+.07)*u]),f.bar("metal",e.trim,.022,[-r/2+.25,o+.2,(a+.05)*u],[-r/2+.25,l-.6,(a+.05)*u]);for(let d=0;d<2;d++)f.box("iron",he,.5,.04,.26,r/2-.5,o-.35-d*.32,1.28*u);f.pipe("metal",De,.022,[[-r/2+.3,l-.42,a*.92*u],[-r/2+.3,l-.1,a*.92*u],[-1.6,l-.1,a*.92*u],[-1.4,l-.42,a*.92*u]],26)}),i.box("paint",e.body,.08,.95,a*2-.1,-1.24,l-.04,0),i.box("paint",e.body,.08,.5,a*2-.5,r/2-.5,l-.3,0),gu(i,5.1,a*2-.15,.85,1.4,l-.1,3),i.cy("iron",he,.36,.16,-r/2+1.7,l-.32,0,24),i.cy("iron",pn,.32,.07,-r/2+1.7,l-.21,0,24),i.box("metal",De,.05,.05,.5,-r/2+1.7,l-.16,0);for(let f=0;f<6;f++)i.box("iron","#232527",.05,.035,.46,-r/2+.06,o+.35+f*.28,.85);i.both((f,u)=>f.bar("iron","#232527",.022,[-r/2+.06,o+.1,.85+.22*u],[-r/2+.06,l-.3,.85+.22*u])),i.cx("iron",he,.17,.22,-r/2+.12,l-.1,0,18),i.cx("glow","#ffe9b0",.13,.03,-r/2-.005,l-.1,0,18),i.box("glow","#ff3a22",.04,.1,.08,-r/2-.03,o+.1,1.05),i.box("glow","#ff3a22",.04,.1,.08,-r/2-.03,o+.1,-1.05),i.box("iron",pn,.5,.16,.18,-r/2-.2,.92,0),i.box("iron",pn,.18,.34,.26,-r/2-.42,.92,0);let h=2.75;bn(i,h),bn(i,-h),n.add(i.build());for(let f of[1,-1]){let u=zi("GRANITE & WILLOW",6.6,.62,e.trim,{spacing:.08});u.position.set(0,(o+l)/2-.12,(a+.022)*f),f<0&&(u.rotation.y=Math.PI),n.add(u)}return{group:n,update:ti(mi(n,[h-.88,h+.88,-h-.88,-h+.88])),len:r+.9,bf:h,br:-h}}var xr="#26292b",ki="#3a3d40",oy="#c3c8cc";function Aa(s,t,e=1){s.box("iron",xr,t-.3,.22,.5,0,e-.12,0),s.both((n,i)=>{n.box("iron",xr,t-.2,.2,.1,0,e-.06,1.3*i),n.box("iron",ki,.45,.16,.18,(t/2+.1)*i,.92,0),n.box("iron",ki,.18,.32,.26,(t/2+.3)*i,.92,0)}),s.cx("iron",ki,.16,.9,.6,e-.38,.55,14),s.bar("iron",ki,.025,[-t*.3,e-.4,.3],[t*.3,e-.4,.3])}var pc=(s,t,e,n,i,r)=>{for(let a=n;a<i;a+=.32)s.box("metal","#8a8f92",r?.03:.42,.03,r?.42:.03,t,a,e)};function ms(s,t,e,n,i,r,a="#ece6d6",o=0){for(let l of[1,-1]){let c=zi(t,e,n,a);c.position.set(o*l,i,r*l),l<0&&(c.rotation.y=Math.PI),s.add(c)}}var ly={hopper(s){let t=new ae,e=new ge,n=10.4,i=s%2?"#4a2b22":"#2c3033",r=1.42;Aa(e,n),e.both((o,l)=>{o.box("paint",i,n,1.75,.07,0,2.05,r*l),o.box("paint",i,n+.1,.12,.16,0,2.95,r*l);for(let c=0;c<=9;c++)o.box("paint",i,.1,1.75,.12,-n/2+.05+c*(n-.1)/9,2.05,(r+.07)*l);pc(o,(n/2-.4)*l,(r+.12)*l,1.2,2.9,!1)}),e.box("paint",i,.07,1,r*2,n/2-.02,2.45,0),e.box("paint",i,.07,1,r*2,-n/2+.02,2.45,0);for(let o of[1,-1])e.box("paint",i,2,.07,r*2,o*(n/2-.85),1.55,0,0,0,o*.62);for(let o of[-1.6,1.6])for(let l of[1,-1])e.box("iron","#212426",1.5,.07,2.4,o+l*.55,.88,0,0,0,l*.85);gu(e,n-.15,r*2-.1,.62,0,2.72,s+5),bn(e,n/2-1.75),bn(e,-n/2+1.75),t.add(e.build()),ms(t,"G&W",2.2,.7,2.2,r+.145),ms(t,String(5100+s*37),1.2,.32,1.55,r+.145);let a=n/2-1.75;return{group:t,bf:a,br:-a,update:ti(mi(t,[a-.88,a+.88,-a-.88,-a+.88]))}},boxcar(s){let t=new ae,e=new ge,n=11.4,i=["#7c2f22","#8a5a24","#3c5a48"][s%3],r=1.42,a=2.55;Aa(e,n),e.box("paint",i,n,a,r*2,0,1.05+a/2,0);let o=new Ce;o.moveTo(-r-.1,0),o.lineTo(0,.42),o.lineTo(r+.1,0),o.closePath(),e.extrude("iron","#4d5154",o,n+.1,-n/2-.05,1.05+a,0,0,Math.PI/2,0),e.box("matte","#6e5a41",n+.2,.06,.5,0,1.55+a,0),e.both((c,h)=>{for(let f=0;f<=14;f++){let u=-n/2+.08+f*(n-.16)/14;Math.abs(u)>1.2&&c.box("paint",i,.07,a,.06,u,1.05+a/2,(r+.02)*h)}c.box("paint",i,1.95,a-.25,.1,.1,1.05+a/2-.03,(r+.06)*h),c.box("metal","#8a8f92",4.2,.06,.1,1,1.02+a,(r+.1)*h),c.box("metal","#8a8f92",4.2,.06,.1,1,1.1,(r+.1)*h),c.box("metal",oy,.05,.5,.06,.85,2.2,(r+.14)*h),pc(c,(n/2-.35)*h,(r+.08)*h,1.2,3.6,!1),pc(c,(n/2+.04)*h,.9,1.2,3.7,!0)}),e.cz("metal","#8a8f92",.26,.04,0,4.2,0,16),bn(e,n/2-1.75),bn(e,-n/2+1.75),t.add(e.build()),ms(t,"GRANITE",2.6,.55,3,r+.062,"#ece6d6",-3.1),ms(t,"& WILLOW",2.6,.5,2.45,r+.062,"#ece6d6",-3.1),ms(t,String(20400+s*73),1.6,.36,1.75,r+.062,"#ece6d6",3.3);let l=n/2-1.75;return{group:t,bf:l,br:-l,update:ti(mi(t,[l-.88,l+.88,-l-.88,-l+.88]))}},logs(s){let t=new ae,e=new ge,n=11.8,i=1.4;Aa(e,n),e.box("matte","#5d4a35",n,.12,i*2,0,1.1,0);let r=s*77+3,a=()=>(r=(r*9301+49297)%233280)/233280;e.both((l,c)=>{for(let h=0;h<6;h++)l.box("iron",ki,.1,1.9,.1,-n/2+.8+h*(n-1.6)/5,2,(i-.02)*c),l.box("iron",ki,.18,.3,.16,-n/2+.8+h*(n-1.6)/5,1.1,i*c)}),[[4,1.45],[3,1.99],[4,2.51],[3,3.03]].forEach(([l,c])=>{for(let h=0;h<l;h++){let f=.27+a()*.045,u=(h-(l-1)/2)*.64,d=n-.9+a()*.7,p=(a()-.5)*.4,x=["#6b4a30","#5a3d28","#7a5738"][a()*3|0];e.cx("matte",x,f,d,p,c,u,11,f*.92);for(let g of[1,-1])e.cx("matte","#d9b27a",f*.9,.02,p+g*(d/2+.005),c,u,11),e.cx("matte","#b98a52",f*.5,.02,p+g*(d/2+.012),c,u,9)}});for(let l of[-3,3])e.pipe("metal","#777",.02,[[l,1.2,i-.05],[l,2.9,i-.12],[l,3.42,.6],[l,3.42,-.6],[l,2.9,-i+.12],[l,1.2,-i+.05]],20);bn(e,n/2-1.75),bn(e,-n/2+1.75),t.add(e.build());let o=n/2-1.75;return{group:t,bf:o,br:-o,update:ti(mi(t,[o-.88,o+.88,-o-.88,-o+.88]))}},tank(s){let t=new ae,e=new ge,n=10.8,i=s%2?"#d9d4c5":"#22262a",r=1.22,a=2.5;Aa(e,n),e.lathe("paint",i,[[0,0],[r*.6,.06],[r*.92,.22],[r,.42],[r,n-1],[r*.92,n-.8],[r*.6,n-.64],[0,n-.58]],36,n/2-.29,a,0,0,0,Math.PI/2);for(let l of[-3.6,-1.2,1.2,3.6])e.cx("metal","#6a7074",r+.015,.08,l,a,0,36);for(let l of[-3.4,3.4])e.box("iron",xr,.5,.6,2.1,l,1.3,0);e.lathe("paint",i,[[.52,-.3],[.52,.42],[.44,.52],[0,.56]],24,0,a+r,0),e.cy("metal","#8a8f92",.2,.1,0,a+r+.6,0,16),e.box("metal","#8a8f92",2.2,.04,.5,-1.6,a+r-.02,0),e.both((l,c)=>{l.pipe("metal","#8a8f92",.025,[[-n/2+.4,a-.1,1.3*c],[0,a-.1,1.32*c],[n/2-.4,a-.1,1.3*c]],12),pc(l,.75,1.3*c,1.2,3.7,!1)}),bn(e,n/2-1.75),bn(e,-n/2+1.75),t.add(e.build());let o=n/2-1.75;return ms(t,s%2?"DAIRY":"FAIRHAVEN OIL",3,.5,a+.12,r+.02,s%2?"#1c4a34":"#ece6d6",-2.4),{group:t,bf:o,br:-o,update:ti(mi(t,[o-.88,o+.88,-o-.88,-o+.88]))}},coach(s,t){let e=new ae,n=new ge,i=16.8,r=1.42,a={black:"#24382e",green:"#1c4a34",blue:"#1b3f66",maroon:"#6a1a1f"}[t]||"#24382e",o=1,l=2.05,c=2.95,h=3.3;Aa(n,i,1.02),n.both((d,p)=>{d.box("paint",a,i-1.7,l-o,.08,0,(l+o)/2,r*p),d.box("paint",a,i-1.7,h-c,.08,0,(h+c)/2,r*p),d.box("glass","#8d7348",i-1.8,c-l,.02,0,(c+l)/2,(r-.05)*p);let x=12;for(let g=0;g<=x;g++)d.box("paint",a,g%2?.16:.26,c-l,.08,-(i-1.7)/2+.1+g*(i-1.9)/x,(c+l)/2,r*p);d.box("metal","#d9a441",i-1.7,.03,.02,0,l-.06,(r+.045)*p),d.box("metal","#d9a441",i-1.7,.03,.02,0,o+.12,(r+.045)*p),d.box("iron",xr,.08,.5,2.5,(i/2-.06)*p,1.45,0);for(let g of[-1.3,1.3])d.cy("metal","#d9a441",.025,2.2,(i/2-.08)*p,2.15,g,8);d.box("paint",a,.08,h-o,r*2,(i/2-.86)*p,(h+o)/2,0),d.box("glass","#5b4630",.03,1.7,.8,(i/2-.8)*p,2.05,0);for(let g=0;g<3;g++)d.box("iron",xr,.7,.05,.3,(i/2-.45)*p,.95-g*.27,1.25);for(let g=0;g<3;g++)d.box("iron",xr,.7,.05,.3,(i/2-.45)*p,.95-g*.27,-1.25);d.pipe("iron",ki,.035,[[-i*.34,.95,.9*p],[-i*.16,.55,.9*p],[i*.16,.55,.9*p],[i*.34,.95,.9*p]],16)}),n.box("matte","#4b3a2a",i,.1,r*2-.1,0,o,0);let f=new Ce;f.moveTo(-r-.12,0),f.quadraticCurveTo(-r*.95,.36,-.72,.42),f.lineTo(-.72,.74),f.quadraticCurveTo(0,.95,.72,.74),f.lineTo(.72,.42),f.quadraticCurveTo(r*.95,.36,r+.12,0),f.closePath(),n.extrude("iron","#3b3f42",f,i+.1,-i/2-.05,h,0,0,Math.PI/2,0,0,10),n.both((d,p)=>{for(let x=0;x<10;x++)d.box("glass","#a08657",.9,.18,.02,-i/2+1.5+x*1.53,h+.58,.73*p)});for(let d=0;d<5;d++)n.cy("iron",ki,.12,.16,-i/2+2+d*3.2,h+.95,0,10);let u=i/2-2.6;return bn(n,u),bn(n,-u),e.add(n.build()),ms(e,"GRANITE & WILLOW",5.2,.28,3.13,r+.05,"#e2b04e"),{group:e,bf:u,br:-u,update:ti(mi(e,[u-.88,u+.88,-u-.88,-u+.88]))}}},xu={};function Cp(s,t=0,e){let n=`${s}${t%3}${s==="coach"?e:""}`,i=xu[n]||(xu[n]=ly[s](t%3,e)),r=i.group.clone(),a=r.children.slice(-4).map(o=>[o,.42]);return{group:r,bf:i.bf,br:i.br,update:ti(a)}}var _u={arctic:{name:"Arctic white",base:"#eef1f3",band:"#15324f",stripe:"#d5402b",roof:"#c9d0d5"},ember:{name:"Ember red",base:"#b3261c",band:"#1c1d20",stripe:"#f0ede4",roof:"#7f1b14"},mint:{name:"Sea green",base:"#e9ede8",band:"#0d6b5e",stripe:"#0d6b5e",roof:"#bfcac5"},night:{name:"Night silver",base:"#5d666e",band:"#14171a",stripe:"#e0a63a",roof:"#474e55"}},cy=1.5,Ra=3.75,hy=.55;function uy(s,t,e,n){let i=s*Math.PI*2-Math.PI/2,r=3.4,a=Math.cos(i),o=Math.sin(i),l=(e+n)/2,c=(e-n)/2,h=Math.sign(a)*Math.pow(Math.abs(a),2/r)*t,f=l+Math.sign(o)*Math.pow(Math.abs(o),2/r)*c;return[f,h*(f>l?1-.1*Math.pow((f-l)/c,2):1)]}function dy(s,t){let e=t?70:6,n=48,i=[],r=[],a=[];for(let l=0;l<=e;l++){let c=t?1-Math.pow(1-l/e,1.7):l/e,h=-s/2+c*s,f=t?Math.max(0,(h-(s/2-t))/t):0,u=Ra-(Ra-1.02)*Math.pow(f,2.1),d=cy*Math.sqrt(Math.max(4e-4,1-Math.pow(f,3.2)))*(1-.12*f),p=hy+.1*f*f,x=Math.max(p+.02,u-(f>.9?(f-.9)*3.2*(u-p):0));for(let g=0;g<=n;g++){let[m,v]=uy(g/n,d,x,p);i.push(h,m,v),r.push(c,g/n)}}for(let l=0;l<e;l++)for(let c=0;c<n;c++){let h=l*(n+1)+c,f=h+n+1;a.push(h,f,h+1,f,f+1,h+1)}let o=new me;return o.setAttribute("position",new Jt(i,3)),o.setAttribute("uv",new Jt(r,2)),o.setIndex(a),o.computeVertexNormals(),o}function fy(s,t,e){let r=(a,o)=>{let l=u=>1024*(1-u),c=[[u=>u,1],[u=>1-u,-1]],h=(u,d)=>a.fillStyle=o?`rgb(0,${d},${o===2?0:30})`:u;h(s.base,80),a.fillRect(0,0,2048,1024),h(s.roof,120),a.fillRect(0,l(.62),2048,l(.38)-l(.62));let f=t?.6:1;for(let[u]of c){let d=(p,x,g,m,v,M)=>{h(v,M);let y=l(u(g)),T=l(u(m));a.fillRect(p*2048,Math.min(y,T),(x-p)*2048,Math.abs(y-T))};d(0,1,0,.085,"#3a4046",150),d(0,t?.9:1,.262,.345,s.band,40),d(0,t?.97:1,.15,.163,s.stripe,80);for(let p=.1;p<f-.05;p+=1.75/e){let x=l(u(.272)),g=l(u(.335));a.fillStyle=o?"rgb(0,14,60)":"#0d1318",a.beginPath(),a.roundRect(p*2048,Math.min(x,g),1.35/e*2048,Math.abs(x-g),12),a.fill(),o||(a.fillStyle="rgba(255,226,170,.22)",a.fillRect(p*2048+6,Math.min(x,g)+8,1.35/e*2048-12,Math.abs(x-g)-16))}for(let p of t?[.03,f-.02]:[.03,.965-.9/e]){let x=l(u(.112)),g=l(u(.352));a.strokeStyle=o?"rgb(0,160,0)":"rgba(20,26,32,.75)",a.lineWidth=4,a.strokeRect(p*2048,Math.min(x,g),1/e*2048,Math.abs(x-g))}}if(t){a.fillStyle=o?"rgb(0,10,80)":"#0a0f14",a.beginPath(),a.moveTo(1464.32,l(.6)),a.quadraticCurveTo(1433.6,l(.5),1464.32,l(.4)),a.lineTo(1638.4,l(.385)),a.quadraticCurveTo(1689.6,l(.5),1638.4,l(.615)),a.closePath(),a.fill();for(let u of[.335,.665])a.fillStyle=o?"rgb(0,10,0)":"#0a0f14",a.beginPath(),a.ellipse(1904.64,l(u),60,30,0,0,7),a.fill(),o||(a.fillStyle="#fffbe8",a.beginPath(),a.ellipse(1914.88,l(u),34,15,0,0,7),a.fill())}};return new ss({map:Bi(2048,1024,a=>r(a,0)),roughnessMap:Bi(2048,1024,a=>r(a,1),!1),metalnessMap:null,roughness:1,metalness:.1,clearcoat:.8,clearcoatRoughness:.12,side:Yn})}var Ip={};function mc(s,t="arctic",e=!1){let n=`${s}${t}${e}`,i=Ip[n];if(!i){let o=_u[t],l=s?23.4:20.6,c=new ae,h=new ue(dy(l,s?8.6:0),fy(o,s,l));h.castShadow=h.receiveShadow=!0,c.add(h);let f=new ge,u=l/2-(s?4.9:3.2),d=-l/2+3.2;f.box("iron","#1d2023",l-(s?5:1),.3,2.2,s?-1.8:0,.62,0);for(let x of[u,d])f.both((g,m)=>{g.box("iron","#2c3135",3.1,.34,.16,x,.58,1.06*m),g.cz("iron","#4a5157",.17,.24,x-.55,.72,1.08*m,14),g.cz("iron","#4a5157",.17,.24,x+.55,.72,1.08*m,14);for(let v of[-1.2,1.2])g.box("iron","#14171a",.4,.34,.26,x+v,.48,1.05*m)}),f.box("iron","#1d2023",.6,.3,2,x,.62,0);let p=2.15;for(let x=0;x<4;x++)f.box("matte","#1a1c1e",.1,2.75-x%2*.16,2.5-x%2*.16,-l/2-.05-x*.1,p,0);if(!s)for(let x=0;x<4;x++)f.box("matte","#1a1c1e",.1,2.75-x%2*.16,2.5-x%2*.16,l/2+.05+x*.1,p,0);for(let x of s?[-6.5,-1.5]:[-5.5,5.5]){f.box("paint",o.roof,3.4,.2,1.6,x,Ra+.02,0);for(let g=0;g<6;g++)f.box("iron","#3b4248",.3,.02,1.3,x-1.3+g*.52,Ra+.13,0)}if(e){let g=Ra;for(let m of[-.5,.5])for(let v of[-.6,.6])f.cy("matte","#6b2f22",.07,.28,0+v,g+.12,m,10);f.box("metal","#7a8288",1.5,.07,1.2,0,g+.28,0),f.both((m,v)=>{m.bar("metal","#7a8288",.035,[0-.6,g+.3,.42*v],[0+.75,g+.95,.3*v]),m.bar("metal","#7a8288",.03,[0+.75,g+.95,.3*v],[0-.1,g+1.62,.5*v])}),f.bar("metal","#c3c8cc",.04,[0-.1,g+1.62,-.85],[0-.1,g+1.62,.85])}c.add(f.build()),i=Ip[n]={group:c,bf:u,br:d,len:l}}let r=i.group.clone(),a=mi(r,[i.bf-1.2,i.bf+1.2,i.br-1.2,i.br+1.2],.44);return{group:r,bf:i.bf,br:i.br,len:i.len,update:ti(a),eye:s?new P(py(i)-6.4,2.75,0):null}}var py=s=>s.len/2;var _r=class{constructor(t,e){this.group=new ae,this.units=[];let n=0,i=(r,a)=>(r.off=n,r.span=a,n+=a,this.group.add(r.group),this.units.push(r),r);if(t==="steam"){let r=Mn[e.engine],a=this.loco=Ap(e.engine,e.livery),o=Rp(e.engine,e.livery);i(a,a.len),i(o,r.len-a.len),e.cars.forEach((l,c)=>i(Cp(l,c,e.livery),Di[l].len))}else{let r=Fe.speed,a=this.loco=i(mc(!0,e.livery),r.endLen);for(let l=0;l<e.mids;l++)i(mc(!1,e.livery,l===0||l===e.mids-1),r.midLen);let o=i(mc(!0,e.livery),r.endLen);o.flip=!0}this.len=n,this.a={},this.b={}}onPath(t,e,n=e){let{a:i,b:r}=this;for(let a of this.units){let o=e-a.off-a.span/2,l=a.flip?-1:1;t.at(o+(l>0?a.bf:-a.br),i),t.at(o+(l>0?a.br:-a.bf),r);let c=i.x-r.x,h=i.y-r.y,f=i.z-r.z,u=Math.hypot(c,f),d=l>0?-a.br:a.bf,p=d/(a.bf-a.br);a.group.position.set(r.x+c*p,r.y+h*p,r.z+f*p),a.group.rotation.set(0,-Math.atan2(f,c)+(l<0?Math.PI:0),Math.atan2(h,u)*l,"YZX"),a.update(n*l)}}inRow(){for(let t of this.units)t.group.position.set(-(t.off+t.span/2),0,0),t.group.rotation.set(0,t.flip?Math.PI:0,0)}roll(t){for(let e of this.units)e.update(e.flip?-t:t)}};var vr=class{constructor(t=260){this.n=t,this.i=0,this.p=Array.from({length:t},()=>({a:9,l:1,x:0,y:0,z:0,vx:0,vy:0,vz:0,s:0,c:1,o:0}));let e=this.g=new me;this.pos=new Te(new Float32Array(t*3),3),this.dat=new Te(new Float32Array(t*3),3),e.setAttribute("position",this.pos),e.setAttribute("dat",this.dat),this.mesh=new Wr(e,new cn({transparent:!0,depthWrite:!1,uniforms:{h:{value:800}},vertexShader:"attribute vec3 dat; varying vec2 v; uniform float h; void main(){ v=dat.yz; vec4 q=modelViewMatrix*vec4(position,1.); gl_PointSize=min(420.,dat.x*h/-q.z); gl_Position=projectionMatrix*q; }",fragmentShader:`varying vec2 v; void main(){ vec2 p=gl_PointCoord-.5; float d=length(p)*2.; float a=smoothstep(1.,.1,d)*v.x; if(a<.01) discard; float l=v.y*(1.05-.35*(p.y+.5)); gl_FragColor=vec4(vec3(l),a);
#include <colorspace_fragment>
}`})),this.mesh.frustumCulled=!1}puff(t,e,n,i,r,a,o,l,c,h){let f=this.p[this.i=(this.i+1)%this.n];Object.assign(f,{a:0,l:h,x:t,y:e,z:n,vx:i,vy:r,vz:a,s:o,c:l,o:c})}tick(t,e){this.mesh.material.uniforms.h.value=e,this.p.forEach((n,i)=>{n.a+=t;let r=n.a/n.l;if(r>=1){this.dat.setXYZ(i,0,0,0);return}let a=Math.exp(-1.6*t);n.vx=n.vx*a+1.1*t,n.vz*=a,n.vy=n.vy*a+.8*t,n.x+=n.vx*t,n.y+=n.vy*t,n.z+=n.vz*t,this.pos.setXYZ(i,n.x,n.y,n.z),this.dat.setXYZ(i,n.s*(1+r*4.2),n.o*(1-r)*Math.min(1,n.a*9),n.c+(1-n.c)*r*.5)}),this.pos.needsUpdate=this.dat.needsUpdate=!0}};var gc=class{constructor(t){let e=this.scene=new li;e.background=new Ht("#1a2320"),e.fog=new Ki("#1a2320",60,210),this.cam=new Ge(38,1,.1,500),this.rig=new mr(this.cam),this.rig.min=7,this.rig.max=90,this.rig.pmin=.03,this.r=t;let n=new li,i=(u,d,p,x,g,m,v)=>{let M=new ue(new ln(u,d),new Tn({color:new Ht(m).multiplyScalar(v),side:Ie}));M.position.set(p,x,g),M.lookAt(0,0,0),n.add(M)};n.background=new Ht("#141a18");for(let u=-3;u<=3;u++)i(5,13,u*9,9,26,"#dfeeff",7),i(5,13,u*9,9,-26,"#ffe4b8",5);i(60,7,0,26,0,"#fff6e6",4),i(80,80,0,-12,0,"#4a463e",.5);let r=new Li(t);e.environment=r.fromScene(n,.02).texture,e.environmentIntensity=.85,r.dispose();let a=this.sun=new Ri("#fff1da",2.4);a.position.set(26,34,30),a.castShadow=!0,a.shadow.mapSize.set(2048,2048),Object.assign(a.shadow.camera,{left:-34,right:34,top:30,bottom:-30,near:5,far:120}),a.shadow.normalBias=.04,a.shadow.bias=-4e-4,e.add(a,a.target);let o=new Ri("#9fc4ff",.8);o.position.set(-20,12,-30),e.add(o);let l=Bi(512,512,u=>{u.fillStyle="#5b5a55",u.fillRect(0,0,512,512);for(let d=0;d<5e3;d++)u.fillStyle=`rgba(${Math.random()>.5?"255,255,255":"0,0,0"},${Math.random()*.06})`,u.beginPath(),u.arc(Math.random()*512,Math.random()*512,Math.random()*7,0,7),u.fill();u.strokeStyle="#3c3b38",u.lineWidth=3,u.strokeRect(0,0,512,512)});l.wrapS=l.wrapT=Mi,l.repeat.set(46,6);let c=new ue(new ln(560,72),new be({map:l,roughness:.62,metalness:.05}));c.rotation.x=-Math.PI/2,c.position.set(-110,-.16,0),c.receiveShadow=!0,e.add(c);let h=new ge;for(let u=-28;u<12;u++){let d=u*13;for(let p of[27,-27]){h.box("iron","#26332e",1,20,1,d,9.8,p),h.box("matte","#6b3f30",12,4.6,.6,d+6.5,2.1,p+Math.sign(p)*.4),h.box("glow",p>0?"#8fa6b5":"#a98d62",8.6,10.5,.1,d+6.5,10.6,p+Math.sign(p)*.3);for(let x=1;x<4;x++)h.box("iron","#1b2421",.16,10.5,.2,d+2.2+x*2.15,10.6,p);for(let x=0;x<4;x++)h.box("iron","#1b2421",8.6,.16,.2,d+6.5,6.6+x*2.7,p);h.box("matte","#6b3f30",12,4.4,.6,d+6.5,18,p+Math.sign(p)*.4)}h.box("iron","#26332e",.5,.9,54,d,19.6,0),h.bar("iron","#26332e",.18,[d,19.6,-26],[d,24,0]),h.bar("iron","#26332e",.18,[d,19.6,26],[d,24,0])}e.add(h.build());let f=[];for(let u=-330;u<=60;u+=6)f.push({x:u,y:0,z:0,th:0,k:0,g:0,w:3,gy:0});e.add(hc(f)),this.smoke=new vr(80),e.add(this.smoke.mesh),this.d=0,this.v=0}set(t,e,n){this.train&&this.scene.remove(this.train.group),this.train=new _r(t,e),this.train.inRow(),this.train.roll(this.d),this.scene.add(this.train.group),this.steam=t==="steam",n?this.view(0,!0):this.rig.g.t.x=Math.max(this.rig.g.t.x,-this.train.len+6)}view(t,e){let n=this.train.len,i=[{t:new P(this.steam?-11:-13,1.7,0),yaw:-2.15,pitch:.16,dist:30},{t:new P(this.steam?-9:-12,1.5,0),yaw:-1.57,pitch:.05,dist:17},{t:new P(this.steam?-20.5:-34,2.4,0),yaw:-1.95,pitch:.3,dist:17},{t:new P(-n/2,1.5,0),yaw:-1.8,pitch:.2,dist:Math.min(90,n*.8)}][t];this.rig.go(i,e)}tick(t){this.v+=((this.rolling?5:0)-this.v)*Math.min(1,t*1.5),this.d+=this.v*t,this.v>.01&&this.train.roll(this.d);let e=this.rig.g;e.t.x=Math.min(2,Math.max(-this.train.len,e.t.x)),e.t.z=Math.min(8,Math.max(-8,e.t.z)),e.t.y=Math.min(6,Math.max(.5,e.t.y)),this.rig.tick(t);let n=this.cam.position;if(n.z=Math.min(25,Math.max(-25,n.z)),n.y=Math.min(18,Math.max(.4,n.y)),this.cam.lookAt(this.rig.t),this.sun.position.set(this.rig.t.x+26,34,30),this.sun.target.position.set(this.rig.t.x,0,0),this.steam&&this.train.loco){let i=this.train.units[0],r=this.train.loco.stack;this.acc=(this.acc||0)+t*(1.5+this.v*2),this.acc>1&&(this.acc=0,this.smoke.puff(i.group.position.x+r.x,r.y,0,0,2.6,0,.8,.8,.28,2.2))}this.smoke.tick(t,this.r.domElement.height/2/Math.tan(this.cam.fov*Math.PI/360))}};var Ot=(s,t=document)=>t.querySelector(s);function xs(s){let t=document.createElement("template");return t.innerHTML=s.trim(),t.content.firstElementChild}var my='<path d="M12 2.2l2.900 6.300 6.900.8-5.100 4.700 1.400 6.800L12 17.400l-6.100 3.400 1.400-6.800L2.200 9.300l6.900-.8z"/>',vu=(s,t="st")=>`<span class="${t}" role="img" aria-label="${s} of 3 stars">${[0,1,2].map(e=>`<svg viewBox="0 0 24 24" class="${e<s?"y":""}">${my}</svg>`).join("")}</span>`,gs=s=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round">${s}</svg>`,ei={undo:gs('<path d="M9 14 4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/>'),home:gs('<path d="M4 11 12 4l8 7v9H4z"/>'),eye:gs('<path d="M3 20 9 4h6l6 16"/><path d="M12 7v2M12 12v2M12 17v3"/>'),hint:gs('<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.500 10.900c.6.5 1 1.300 1 2.100h5c0-.8.4-1.600 1-2.100A6 6 0 0 0 12 3z"/>'),sound:gs('<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M17 8.500a5 5 0 0 1 0 7"/>'),mute:gs('<path d="M4 9v6h4l5 4V5L8 9z"/><path d="m17 9 5 6M22 9l-5 6"/>'),map:gs('<path d="M12 3v18M3 12h18"/><path d="m9 6 3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3"/>')};function Pp(s){let e=[],n=s.len;if(s.kind==="straight"){let a={40:11,80:20,160:30}[s.len];for(let o=0;o<=14;o++)e.push([17,32-a*o/14,0])}else{let a={90:1.25,200:.85,450:.5}[s.R],o={90:22,200:27,450:30}[s.R];for(let l=0;l<=14;l++){let c=a*l/14;e.push([17+s.dir*o/a*(1-Math.cos(c))-s.dir*o*a*.22,32-o/a*Math.sin(c),c*s.dir])}}let i=a=>"M"+e.map(([o,l,c])=>`${(o+Math.cos(c)*a).toFixed(1)} ${(l+Math.sin(c)*a).toFixed(1)}`).join("L");return`<svg viewBox="0 0 34 34" fill="none"><path d="${e.filter((a,o)=>o%2===1).map(([a,o,l])=>`M${(a-Math.cos(l)*5).toFixed(1)} ${(o-Math.sin(l)*5).toFixed(1)}L${(a+Math.cos(l)*5).toFixed(1)} ${(o+Math.sin(l)*5).toFixed(1)}`).join("")}" stroke="#a9bfb2" stroke-width="1.500"/><path d="${i(-2.8)}${i(2.8)}" stroke="#f3ead6" stroke-width="1.700" stroke-linecap="round"/></svg>`}function yu(s,t,{extra:e,at:n}={}){let i=s.getBoundingClientRect(),r=Math.min(2,devicePixelRatio||1),a=i.width,o=i.height;if(!a)return;s.width!==Math.round(a*r)&&(s.width=Math.round(a*r),s.height=Math.round(o*r));let l=s.getContext("2d");l.setTransform(r,0,0,r,0,0),l.clearRect(0,0,a,o);let c=t.terrain,h=c.B,f=[],u=0,d=(I,F,L)=>{for(let O of F)I.push({d:L+O.s,y:O.y,gy:O.gy,w:O.w})};for(let I of t.pieces)d(f,I.samples,u),u+=I.len;let p=u,x=[];e&&(d(x,e.samples,u),u+=e.len);let g=e?e.end:t.head,m=t.done||e?.joins?0:Math.hypot(h.x-g.x,h.z-g.z),v=[];for(let I=0;I<=60&&m;I++){let F=I/60;v.push({d:u+m*F,gy:c.at(g.x+(h.x-g.x)*F,g.z+(h.z-g.z)*F)})}let M=[...f,...x,...v],y=u+m||1,T=0,S=40;for(let I of M)S=Math.max(S,I.gy,I.y||0),T=Math.min(T,I.gy);S+=5;let _=I=>I/y*(a-14)+5,b=I=>o-13-(I-T)/(S-T)*(o-20),C=(I,F)=>{if(I.length){l.fillStyle=F,l.beginPath(),l.moveTo(_(I[0].d),o-13);for(let L of I)l.lineTo(_(L.d),b(Math.max(L.gy,Ct.WATER)));l.lineTo(_(I[I.length-1].d),o-13),l.fill(),l.fillStyle="#4aa3c7";for(let L of I)L.gy<.3&&l.fillRect(_(L.d)-1,b(0),2.5,o-13-b(0))}};C(f,"#4f6b4f"),C(x,"#6f8c62"),C(v,"#34493d");let A=(I,F)=>{for(let L=1;L<I.length;L++)l.strokeStyle=I[L].w===Ui?"#8fd3ff":I[L].w===qe?"#d59a62":"#f3ead6",l.lineWidth=F,l.beginPath(),l.moveTo(_(I[L-1].d),b(I[L-1].y)),l.lineTo(_(I[L].d),b(I[L].y)),l.stroke()};if(A(f,2.4),A(x,4),m&&(l.strokeStyle="#ffd95e88",l.setLineDash([3,4]),l.lineWidth=1.2,l.beginPath(),l.moveTo(_(u),b(g.y)),l.lineTo(_(y),b(h.y)),l.stroke(),l.setLineDash([])),l.fillStyle="#ffd95e",l.beginPath(),l.arc(_(y),b(h.y),4,0,7),l.fill(),n!==void 0){l.fillStyle="#fff",l.strokeStyle="#0b241d",l.lineWidth=2;let I=f.reduce((F,L)=>Math.abs(L.d-n)<Math.abs(F.d-n)?L:F,f[0]);l.beginPath(),l.arc(_(Math.min(y,Math.max(0,n))),b(I.y)-1,5.5,0,7),l.fill(),l.stroke()}if(l.fillStyle="#a9bfb2",l.font='500 11px "Barlow Condensed"',l.textAlign="left",l.fillText("0",5,o-2),l.textAlign="right",l.fillText(`${(y/100).toFixed(1)} km`,a-4,o-2),p&&m){l.textAlign="center";let I=_(p);I>30&&I<a-60&&l.fillText((p/100).toFixed(1),I,o-2)}}var xc=class{constructor(t){this.on=t}wake(){if(this.c){this.c.state==="suspended"&&this.c.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.c=new t;this.out=e.createGain(),this.out.gain.value=this.on?.5:0,this.out.connect(e.destination);let n=this.nb=e.createBuffer(1,e.sampleRate*2,e.sampleRate),i=n.getChannelData(0);for(let r=0;r<i.length;r++)i[r]=Math.random()*2-1}set(t){this.on=t,this.wake(),this.out&&(this.out.gain.value=t?.5:0)}env(t,e,n,i){let r=this.c.currentTime;t.gain.setValueAtTime(1e-4,r),t.gain.linearRampToValueAtTime(n,r+e),t.gain.exponentialRampToValueAtTime(1e-4,r+e+i)}noise(t,e,n,i,r,a="bandpass"){if(!this.c||!this.on)return;let o=this.c.createBufferSource(),l=this.c.createBiquadFilter(),c=this.c.createGain();o.buffer=this.nb,o.loop=!0,l.type=a,l.frequency.value=t,l.Q.value=e,o.connect(l).connect(c).connect(this.out),this.env(c,i,n,r),o.start(0,Math.random()),o.stop(this.c.currentTime+i+r+.05)}tone(t,e,n,i,r,a){if(!this.c||!this.on)return;let o=this.c.createOscillator(),l=this.c.createGain();o.type=e,o.frequency.value=t,a&&o.frequency.exponentialRampToValueAtTime(a,this.c.currentTime+i+r),o.connect(l).connect(this.out),this.env(l,i,n,r),o.start(),o.stop(this.c.currentTime+i+r+.05)}lay(){this.noise(900,2,.5,.002,.09),this.tone(180,"triangle",.5,.002,.14,90),setTimeout(()=>{this.tone(1450,"sine",.12,.001,.22),this.noise(2600,6,.22,.001,.05)},70)}lift(){this.noise(600,1.5,.3,.005,.12),this.tone(260,"triangle",.22,.004,.12,420)}tick(){this.tone(900,"sine",.05,.001,.04)}no(){this.tone(170,"square",.08,.004,.14,120)}join(){[392,494,587,784].forEach((t,e)=>setTimeout(()=>this.tone(t,"triangle",.22,.01,.5),e*95))}chuff(t){this.noise(260+160*t,.8,.25+.5*t,.008,.11+.06*t),this.noise(1500,.7,.05+.09*t,.004,.07)}whistle(){for(let[t,e]of[[466,.1],[554,.1],[698,.08],[932,.03]])this.tone(t,"triangle",e,.09,1.15,t*.985);this.noise(1900,1.2,.07,.08,1.1)}horn(){for(let t of[370,466,555])this.tone(t,"sawtooth",.05,.03,.8)}star(t){this.tone([523,659,784][t]||880,"triangle",.28,.01,.6),this.tone(([523,659,784][t]||880)*2,"sine",.1,.01,.8)}hum(t,e){if(!this.c)return;if(!this.h){let i=this.c.createBufferSource(),r=this.c.createBiquadFilter(),a=this.c.createGain();i.buffer=this.nb,i.loop=!0,r.type="bandpass",a.gain.value=0,i.connect(r).connect(a).connect(this.out),i.start(),this.h={b:r,g:a}}let n=this.c.currentTime;this.h.b.frequency.setTargetAtTime(e==="speed"?180+900*t:90+160*t,n,.15),this.h.g.gain.setTargetAtTime(e==="speed"?t*.45:t*.22,n,.15)}};var Ca=s=>(s/100).toFixed(s<1e3?2:1),Hi=s=>`$${s>=100?Math.round(s):s.toFixed(1)}M`,_c=()=>new Promise(s=>setTimeout(s,0)),Mu=new URLSearchParams(location.search).has("still"),bu=class{constructor(){this.save=new tc,this.snd=new xc(this.save.d.sound);let t=this.cv=Ot("#c"),e=this.r=new $l({canvas:t,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:Mu});e.shadowMap.enabled=!0,e.shadowMap.type=rs,e.toneMapping=ha,e.toneMappingExposure=.95,this.cam=new Ge(42,1,1,9e3),this.rig=new mr(this.cam),this.ui=Ot("#ui"),this.mode="menu",this.env="valley",this.time=0,this.grade="fit",addEventListener("resize",()=>this.size()),this.size(),this.input();let n=0,i=r=>{requestAnimationFrame(i);let a=Math.min(.05,(r-n)/1e3);n=r,!document.hidden&&(this.frame(a),this.pace(a))};this.dpr=2,Mu||requestAnimationFrame(i),document.addEventListener("visibilitychange",()=>{document.hidden&&this.snd.hum(0)})}async start(){await Promise.all([600,700].map(t=>document.fonts.load(`${t} 40px "Barlow Condensed"`).catch(()=>0))),await this.menu()}size(){let t=innerWidth,e=innerHeight;this.r.setPixelRatio(Math.min(devicePixelRatio||1,this.dpr||2)),this.r.setSize(t,e,!1),this.cam.aspect=t/e,this.cam.fov=t<e?58:42,this.cam.updateProjectionMatrix(),this.shop&&(this.shop.cam.aspect=t/e,this.shop.cam.fov=t<e?56:38,this.shop.cam.updateProjectionMatrix()),this.track&&this.mode==="build"&&this.refresh()}pace(t){if(this.mode==="menu"||(this.pn=(this.pn||0)+1,this.ps=(this.ps||0)+t,this.pn<90))return;let e=this.ps/this.pn;this.pn=this.ps=0,e>.027&&this.dpr>1&&(this.dpr=Math.max(1,this.dpr-.35),this.r.setPixelRatio(Math.min(devicePixelRatio||1,this.dpr)),this.r.setSize(innerWidth,innerHeight,!1))}busy(t){let e=Ot("#busy");e.hidden=!t,t&&(e.textContent=t)}async menu(){this.stopRun(),this.mode="menu";let t=this.env,e=this.save.d.seeds[t]||Ea[t];await this.load(t,e,"steam"),this.world.showFan([]),this.world.flag.visible=!1;let n=fi[t];this.ui.replaceChildren(xs(`<section id="menu"><div class="panel"><h1>TrainTracks</h1><p class="lead">Lay a line across the land, build the train, then find out if it makes it.</p>
      <div class="tabs">${Object.keys(fi).map(r=>`<button class="btn ${r===t?"on":""}" data-env="${r}">${fi[r].name}</button>`).join("")}</div>
      <p class="lead" style="max-width:none">${n.blurb} ${n.from} to ${n.to}.</p>
      <div class="jobs">${["freight","coach","speed"].map(r=>{let a=ec(t,r,e);return`<button class="job" data-type="${r}"><b>${a.title}</b><span>${this.brief({...a,...a.budget?null:this.save.d.budgets[a.id]})}</span>${vu(this.save.d.stars[a.id]||0)}</button>`}).join("")}</div>
      <div class="row"><span class="num" style="color:var(--soft)">Map ${e}${e===Ea[t]?", the original":""}</span><span class="sp"></span>${e!==Ea[t]?'<button class="btn" id="orig">Original map</button>':""}<button class="btn" id="fresh">New random map</button></div>
      <div class="row"><button class="btn" id="toshop">Train workshop</button><button class="btn sq" id="snd" aria-label="Sound on or off">${this.save.d.sound?ei.sound:ei.mute}</button></div></div></section>`));let i=Ot("#menu");i.onclick=r=>{this.snd.wake();let a=r.target.closest("button");a&&(a.dataset.env?(this.env=a.dataset.env,this.menu()):a.dataset.type&&this.play(ec(t,a.dataset.type,e)))},Ot("#fresh").onclick=r=>{r.stopPropagation(),this.save.d.seeds[t]=cp(t,e),this.save.put(),this.menu()},Ot("#orig")&&(Ot("#orig").onclick=r=>{r.stopPropagation(),delete this.save.d.seeds[t],this.save.put(),this.menu()}),Ot("#toshop").onclick=r=>{r.stopPropagation(),this.openShop("freight",()=>this.menu())},this.soundBtn(),this.rig.floor=(r,a)=>this.terrain.at(r,a),this.rig.go({t:new P(Ct.W*.47,20,Ct.D/2),yaw:-1.2,pitch:innerWidth<innerHeight?.62:.5,dist:innerWidth<innerHeight?520:760},!0)}soundBtn(){let t=Ot("#snd");t&&(t.onclick=e=>{e.stopPropagation(),this.save.d.sound=!this.save.d.sound,this.save.put(),this.snd.set(this.save.d.sound),t.innerHTML=this.save.d.sound?ei.sound:ei.mute})}brief(t){return t.type==="freight"?`Haul ${t.goal.tons} t of freight. Keep the hills gentle.`:t.type==="coach"?`Carry ${t.goal.pax} passengers by steam in ${fn(t.goal.time)}.`:`End to end by high-speed train in ${fn(t.goal.time)}.`}async load(t,e,n){let i=`${t}${e}${n==="speed"}`;if(this.key===i){this.track=new us(this.terrain,n),this.world.setTrack(this.track);return}this.busy("Raising the hills"),await _c(),await _c(),this.world&&this.world.dispose(),this.terrain=new Kl(t,e),this.world=new uc(this.r,this.terrain,n),this.key=i,this.track=new us(this.terrain,n),this.world.setTrack(this.track),this.busy()}async play(t){this.job=t,await this.load(t.env,t.seed,t.train),t.budget||await this.budget(t),this.track.restore(this.save.d.tracks[t.id]||[]),this.world.setTrack(this.track),this.grade="fit",this.soft=t.type==="freight"?nc(t)[0].maxUp-.1:t.type==="coach"?1.8:2.4,this.build(!0)}async budget(t){let e=this.save.d.budgets;if(!e[t.id]?.goal){this.busy("Surveying the route"),await _c();let n=null;for(let i of nc(t))if(n=await this.think(Ql(this.terrain,t.train,i)),n)break;e[t.id]=lp(t,this.terrain,n),this.save.put(),this.busy()}Object.assign(t,e[t.id])}async think(t){let e,n=performance.now();do e=t.next(),performance.now()-n>30&&(await _c(),n=performance.now());while(!e.done);return e.value}get consist(){return this.save.consist(this.job.type)}build(t){this.stopRun(),this.mode="build";let e=this.job,n=fi[e.env],i=r=>{let a=hs.find(o=>o.id===r);return`<button class="pc" data-p="${r}" aria-label="${a.name}${a.dir?a.dir<0?" left":" right":""}" title="${a.name}${a.R?`, radius ${a.R/100} km`:`, ${a.len/100} km`}">${Pp(a)}<span>${a.kind==="curve",a.name.split(" ")[0]}</span></button>`};this.ui.replaceChildren(xs(`<section id="build"><div id="bar"><button class="btn sq" id="back" aria-label="Back to contracts">${ei.home}</button><div id="who" class="plate"><b>${e.title}</b><span>${n.from} to ${n.to}</span></div>
      <div class="meter plate" id="mg"></div><div class="meter plate" id="mb"></div><div id="stats" class="plate num"></div></div>
      <div id="coach" hidden></div><div id="tag" class="plate" hidden></div>
      <div id="prof" class="plate"><canvas aria-label="Side view of the line"></canvas></div>
      <div id="side"><button class="btn sq" id="hint" aria-label="Ask the surveyor for a hint" title="Ask the surveyor">${ei.hint}</button><button class="btn sq" id="over" aria-label="See the whole map" title="Whole map (O)">${ei.map}</button><button class="btn sq" id="find" aria-label="Go to the end of the track" title="End of track (F)">${ei.eye}</button></div>
      <div id="tray"><button class="btn sq plate" id="undo" style="height:auto" aria-label="Lift the last piece" title="Lift the last piece (Z)">${ei.undo}</button>
        <div id="pcs" class="plate">${["tl","ml","bl"].map(i).join("")}<i class="gap"></i>${["s","m","l"].map(i).join("")}<i class="gap"></i>${["br","mr","tr"].map(i).join("")}</div>
        <div id="grade" class="plate"><button class="btn" data-g="-1" aria-label="Slope down more" title="Slope down (Down arrow)">\u25BC</button><div class="val num"></div><button class="btn" data-g="1" aria-label="Slope up more" title="Slope up (Up arrow)">\u25B2</button><button class="btn" data-g="fit" title="Follow the land (G)">Fit</button><button class="btn" data-g="level" title="Hold level: bridges dips, tunnels hills (B)">Level</button></div>
        <button class="btn go" id="lay">Lay</button></div></section>`)),Ot("#back").onclick=()=>this.menu(),Ot("#undo").onclick=()=>this.undo(),Ot("#lay").onclick=()=>this.lay(),Ot("#find").onclick=()=>this.toHead(),Ot("#over").onclick=()=>this.overview(),Ot("#hint").onclick=()=>this.hint(),Ot("#pcs").onclick=r=>{let a=r.target.closest(".pc");if(a&&!a.disabled){let o=a.dataset.p;if(this.sel&&this.sel.id===o&&this.touch)return this.lay();this.pick(this.items.find(l=>l.id===o)),this.snd.wake()}},Ot("#grade").onclick=r=>{let a=r.target.closest("button")?.dataset.g;a&&this.setGrade(a)},this.rig.floor=(r,a)=>this.terrain.at(r,a),this.rig.min=40,this.want="l",this.refresh(),this.toHead(t),this.teach()}toHead(t){let e=this.track.head,n=62,i=this.track.done;this.rig.go({t:new P(e.x+Math.cos(e.th)*n,e.y,e.z+Math.sin(e.th)*n),yaw:e.th,pitch:.72,dist:i?320:innerWidth<innerHeight?300:innerHeight<560?262:225},t)}overview(){this.rig.go({t:new P(Ct.W/2,10,Ct.D/2+20),yaw:-Math.PI/2,pitch:1.05,dist:innerWidth<innerHeight?1500:1250})}setGrade(t){let e=yn.GRADE_STEP,n=this.track.train.maxGrade,i=this.sel?this.sel.p.G:0;if(t==="fit")this.grade="fit";else if(t==="level")this.grade=0;else{let r=+t,a=this.grade==="fit"?(r>0?Math.floor(i/e+1e-6)+1:Math.ceil(i/e-1e-6)-1)*e:this.grade+r*e;Math.abs(a)>n+1e-6&&this.snd.no(),this.grade=Math.max(-n,Math.min(n,a))}this.snd.tick(),this.refresh()}refresh(){let t=this.track,e=this.job;if(this.mode!=="build")return;this.now=ou(e,t,this.consist);let n=this.items=[],i=t.totals().cost;if(!t.done){let a=t.connect();this.join=a,a&&!a.why&&n.push({id:"join",p:a});for(let o of t.fan(this.grade,this.soft))o.blocked||n.push({id:o.def.id,p:o});this.blocked=Object.fromEntries(t.fan(this.grade,this.soft).filter(o=>o.blocked).map(o=>[o.def.id,o.blocked]));for(let o of n){o.h=ou(e,t,this.consist,o.p);let l=this.now.v,c=o.h.v,h=o.h.up?c<l*.97:c>l*1.02,f=o.p.end,u=t.terrain.B,d=o.id==="join"?0:Math.hypot(u.x-f.x,u.z-f.z);o.over=i+o.p.cost+d*.042*t.train.costMul>e.budget&&o.p.cost>o.p.len*.06*t.train.costMul,o.level=o.id==="join"&&o.h.ok?"join":o.over||!o.h.ok&&(this.now.ok||h)||e.type==="speed"&&o.p.minR<300?"warn":"ok"}}let r=n.find(a=>a.id==="join");this.sel=(r&&this.want!=="x"?r:null)||n.find(a=>a.id===this.want)||n.find(a=>a.id==="m")||n[0]||null,this.world.showFan(n,this.sel),this.paint()}pick(t,e){!t||t===this.sel||(this.sel=t,this.want=t.id,this.world.showFan(this.items,t),e||this.snd.tick(),this.paint())}paint(){let t=this.track,e=this.job,n=t.totals(),i=this.sel,r=i?i.h:this.now,a=Ot("#mg"),o=Ot("#mb");if(!a)return;let l=t.done;if(e.type==="freight"){let d=Math.max(e.goal.tons*1.6,840);a.innerHTML=`<div class="t"><span>Heaviest safe load</span><span>goal ${e.goal.tons} t</span></div><div class="v num ${this.now.ok?"ok":"bad"}">${Math.floor(this.now.v/10)*10} t</div><div class="track"><i style="width:${Math.min(100,this.now.v/d*100)}%;${this.now.ok?"":"background:var(--warn)"}"></i><u style="left:${e.goal.tons/d*100}%"></u></div>`}else{let d=e.goal.time*1.5;a.innerHTML=`<div class="t"><span>${l?"Trip time":"Trip time at best"}</span><span>goal ${fn(e.goal.time)}</span></div><div class="v num ${this.now.ok?"ok":"bad"}">${fn(this.now.v)}</div><div class="track"><i style="width:${Math.min(100,this.now.v/d*100)}%;${this.now.ok?"":"background:var(--warn)"}"></i><u style="left:${e.goal.time/d*100}%"></u></div>`}o.innerHTML=`<div class="t"><span>Spent</span><span>budget ${Hi(e.budget)}</span></div><div class="v num ${n.cost<=e.budget?"":"bad"}">${Hi(n.cost)}</div><div class="track"><i style="width:${Math.min(100,n.cost/e.budget*100)}%;background:${n.cost<=e.budget?"var(--cream)":"var(--warn)"}"></i></div>`;let c=(d,p,x)=>`<div class="${x||""}"><span>${d}</span><b>${p}</b></div>`;Ot("#stats").innerHTML=c("Length",Ca(n.len)+" km")+c("Total climb",Math.round(n.climb*an.V)+" m")+c("Steepest",n.steep.toFixed(1)+"%")+c("Tightest",isFinite(n.minR)?(n.minR/100).toFixed(1)+" km":"straight")+c("Bridges",Ca(n.bridge)+" km","x")+c("Tunnels",Ca(n.tunnel)+" km","x");for(let d of document.querySelectorAll(".pc")){let p=this.items.find(x=>x.id===d.dataset.p);d.disabled=!p,d.classList.toggle("on",!!p&&p===i),d.classList.toggle("warn",!!p&&p.level==="warn")}let h=i?i.p.G:0,f=Ot("#grade .val");f.innerHTML=`<b>${h>.04?"+":""}${h.toFixed(1)}%</b><span>${this.grade==="fit"?"fits the land":Math.abs(h)<.04?"level":h>0?"climbing":"falling"}</span>`,Ot("[data-g=fit]").classList.toggle("on",this.grade==="fit"),Ot("[data-g=level]").classList.toggle("on",this.grade===0);let u=Ot("#lay");u.disabled=!i&&!l,u.textContent=l?"Run train":i?.id==="join"?"Join":"Lay",u.className=`btn ${l||i?.id==="join"?"gold":"go"}`,Ot("#undo").disabled=!t.pieces.length,Ot("#pcs").style.visibility=Ot("#grade").style.visibility=l?"hidden":"",Ot("#hint").hidden=l,yu(Ot("#prof canvas"),t,{extra:i?.p}),this.tag()}tag(){let t=Ot("#tag"),e=this.sel;if(!e){t.hidden=!0;return}let n=e.p,i=[];n.bridge>6&&i.push(`${Ca(n.bridge)} km bridge`),n.tunnel>6&&i.push(`${Ca(n.tunnel)} km tunnel`);let r=n.joins?"Join the station":n.def.name,a=this.job,o=this.now,l=e.h,c="";if(a.type==="freight"){let h=Math.floor(l.v/10)*10,f=Math.floor(o.v/10)*10;c=h<f?`<em class="${l.ok?"s":"w"}">Safe load falls to ${h} t</em>`:""}else{let h=l.v-o.v;c=h>1?`<em class="${l.ok?"s":"w"}">Adds ${Math.round(h)} s</em>`:"",a.type==="speed"&&isFinite(n.minR)&&(c+=`<em class="${n.minR<300?"w":"s"}">${Math.min(320,Math.round(ru(n.minR)/5)*5)} km/h limit</em>`)}t.innerHTML=`<b>${r}</b><em class="num">${n.G>.04?"+":""}${n.G.toFixed(1)}%  \xB7  ${Hi(n.cost)}</em>${e.over?'<em class="w">Likely to break the budget</em>':""}${i.length?`<em class="s">${i.join(", ")}</em>`:""}${c}`,t.hidden=!1,this.placeTag()}clear(){let t=Ot("#coach"),e=Ot("#bar");return(t&&!t.hidden?t.getBoundingClientRect().bottom:e?e.getBoundingClientRect().bottom:60)+8}placeTag(){let t=Ot("#tag"),e=this.sel;if(!t||!e||t.hidden)return;let n=new P(e.p.end.x,e.p.end.y,e.p.end.z).project(this.cam),i=innerWidth,r=innerHeight;if(n.z>1){t.style.opacity=0;return}t.style.opacity=1;let a=t.offsetWidth,o=t.offsetHeight,l=(n.x+1)/2*i+26,c=(1-n.y)/2*r-o-14;l+a>i-8&&(l-=a+52),t.style.transform=`translate(${Math.round(Math.max(6,l))}px,${Math.round(Math.max(this.clear(),Math.min(r-o-90,c)))}px)`}lay(){if(this.mode!=="build")return;if(this.track.done)return this.dispatch();let t=this.sel;if(!t)return;this.snd.wake(),this.track.add(t.p),this.world.setTrack(this.track),this.keep(),t.p.joins?(this.snd.join(),this.want="l"):(this.snd.lay(),navigator.vibrate?.(12)),this.want=t.id==="join"?"l":t.id,this.refresh();let e=this.track.head,n=this.rig.g;this.rig.go({t:new P(e.x+Math.cos(e.th)*62,e.y,e.z+Math.sin(e.th)*62),yaw:n.yaw+Math.atan2(Math.sin(e.th-n.yaw),Math.cos(e.th-n.yaw))*(n.pitch<1?.6:0)}),this.teach(),this.track.done&&this.say("The line is joined up. Run the train when you are ready.")}undo(){if(this.mode!=="build"||!this.track.pieces.length)return;this.track.undo(),this.snd.lift(),this.world.setTrack(this.track),this.keep(),this.refresh();let t=this.track.head;this.rig.go({t:new P(t.x+Math.cos(t.th)*62,t.y,t.z+Math.sin(t.th)*62)}),this.teach()}keep(){this.save.d.tracks[this.job.id]=this.track.serialize(),this.save.put()}async hint(){if(this.thinking||this.track.done)return;this.thinking=!0,this.say("The surveyor is looking for a route",9e4);let t=this.track.pieces.length,e=null;for(let i of[...nc(this.job),this.job.type==="speed"?{}:{maxUp:4}])if(e=await this.think(Ql(this.terrain,this.job.train,{...i,from:this.track.head,budgetNodes:2500})),e)break;if(this.thinking=!1,this.mode!=="build"||t!==this.track.pieces.length)return this.say("");if(!e)return this.say("No good route from here. Lift a few pieces and try another way.",5e3);let n=e.pieces[0];n.joins?(this.want="join",this.refresh(),this.pick(this.items.find(i=>i.id==="join"))):(this.grade=n.G,this.want=n.def.id,this.refresh(),this.pick(this.items.find(i=>i.id===n.def.id))),this.say(`Try this one. ${e.pieces.length} pieces would finish it for about ${Hi(e.cost)}.`,6e3)}say(t,e=5e3){let n=Ot("#coach");n&&(clearTimeout(this.sayT),n.hidden=!t,n.textContent=t||"",t&&(this.sayT=setTimeout(()=>{n.hidden=!0,this.teach()},e)))}teach(){let t=this.save.d.seen,e=this.track.pieces.length,n=this.job.type;if(this.track.done)return;let i=matchMedia("(pointer:coarse)").matches,r=(o,l)=>{if(t[o])return!1;this.lesson!==o&&(this.lesson=o);let c=Ot("#coach");return clearTimeout(this.sayT),c.hidden=!1,c.textContent=l,!0};if(e>=1&&(t.a=1),e>=3&&(t.b=1),e>=6&&(t[n]=1),this.save.put(),e===0&&r("a",i?"Tap a glowing end to try a piece. Tap it again to lay it.":"Point at a glowing end to try a piece. Click to lay it.")||e<3&&r("b","The track slopes to fit the land. Press Level to bridge a dip or tunnel through a hill.")||e<6&&r(n,n==="freight"?"Every climb cuts what the engine can pull. Amber pieces put the goal or the budget at risk.":n==="speed"?"Broad curves keep the speed up. Medium curves force the train to slow down.":"Steep climbs slow the train and tight curves limit its speed."))return;let a=Ot("#coach");a&&!this.thinking&&(a.hidden=!0)}dispatch(){let t=this.job,e=this.consist,n=new dn(this.track);if(this.ui.querySelector(".veil")?.remove(),t.train==="steam")for(;e.cars.length>1&&ur(this.track,Fi("steam",e)).state!=="arrived";)e.cars.pop();let i=xs('<div class="veil"><div class="card" role="dialog" aria-label="Send the train"></div></div>'),r=i.firstChild;this.ui.append(i);let a=()=>{let o=Fi(t.train,e),l=ur(this.track,o),c=t.type==="freight",h=t.train==="steam"?wa(n,e.engine):null,f=["","This train can restart anywhere on the line."];l.state!=="arrived"?f=["bad",`Too heavy. It will stall on the ${h?h.ruling.toFixed(1)+"% ":""}climb.`]:h&&o.mass-Mn[e.engine].mass>h.tons*80/60*1.01&&(f=["warn","Heavier than the safe load. It needs a run at the hill to get over."]);let u=l.state!=="arrived"?!1:c?o.load>=t.goal.tons:t.type==="coach"?o.pax>=t.goal.pax&&l.time<=t.goal.time:l.time<=t.goal.time,d=this.track.totals().cost;r.innerHTML=`<h2>${c?"How much will you haul?":t.type==="coach"?"How many coaches?":"Ready to depart"}</h2><div class="step"><button class="btn sq" id="less" aria-label="One fewer">\u2212</button><output class="num">${c?o.load+" t":o.pax}</output><button class="btn sq" id="more" aria-label="One more">+</button><span style="color:var(--soft)">${t.train==="steam"?`${e.cars.length} ${c?"cars":"coaches"} behind the ${Mn[e.engine].name}`:`seats in ${e.mids+2} cars`}</span></div>
        <div class="risk ${f[0]}">${f[1]}</div><dl class="facts num"><dt>${c?`Goal: haul ${t.goal.tons} t`:t.type==="coach"?`Goal: ${t.goal.pax} passengers in ${fn(t.goal.time)}`:`Goal: arrive in ${fn(t.goal.time)}`}</dt><dd class="${u?"ok":"bad"}">${u?"On target":"Not yet"}</dd><dt>Expected trip</dt><dd>${fn(l.time)}</dd><dt>Line cost, budget ${Hi(t.budget)}</dt><dd class="${d<=t.budget?"ok":"bad"}">${Hi(d)}</dd></dl>
        <div class="row"><button class="btn" id="fix">Back to track</button><button class="btn" id="ws">Workshop</button><span class="sp"></span><button class="btn gold" id="send">Depart</button></div>`;let p=x=>{t.train==="speed"?e.mids=Math.max(1,Math.min(Fe.speed.maxCars,e.mids+x)):x>0&&e.cars.length<Fe.steam.maxCars?e.cars.push(c?tu[e.cars.length%4]:"coach"):x<0&&e.cars.length>1&&e.cars.pop(),this.save.put(),this.snd.tick(),a()};Ot("#less",r).onclick=()=>p(-1),Ot("#more",r).onclick=()=>p(1),Ot("#fix",r).onclick=()=>i.remove(),Ot("#ws",r).onclick=()=>this.openShop(t.type,()=>{this.build(),this.dispatch()}),Ot("#send",r).onclick=()=>this.depart()};a()}depart(){this.mode="run",this.world.showFan([]);let t=this.job,e=new dn(this.track),n=Fi(t.train,this.consist);this.run=new Sa(e,n),this.run.path=new dn(this.track),this.vis=e,this.model=new _r(t.train,this.consist),this.world.scene.add(this.model.group),this.smoke||(this.smoke=new vr),this.world.scene.add(this.smoke.mesh),this.speedX=1,this.view=0,this.puff=0,this.endT=0,this.shown=!1,this.snd.wake(),t.train==="steam"?this.snd.whistle():this.snd.horn(),this.ui.replaceChildren(xs(`<section id="run"><div id="rprof" class="plate"><canvas></canvas></div><div id="dial" class="plate num"></div><div id="runbtn"><button class="btn" id="cam">Camera: chase</button><button class="btn" id="toot">${t.train==="steam"?"Whistle":"Horn"}</button><button class="btn" id="fast">Speed 1x</button><button class="btn" id="quit">Back to track</button></div></section>`)),Ot("#cam").onclick=()=>this.nextCam(),Ot("#toot").onclick=()=>{this.snd.wake(),t.train==="steam"?this.snd.whistle():this.snd.horn(),this.toot=.9},Ot("#fast").onclick=()=>{this.speedX=this.speedX===4?1:this.speedX*2,Ot("#fast").textContent=`Speed ${this.speedX}x`},Ot("#quit").onclick=()=>this.build(),this.rig.floor=(i,r)=>this.terrain.at(i,r),this.rig.min=12,this.rig.go({yaw:this.terrain.A.th+.75,pitch:.3,dist:58}),this.place(0),this.rig.go({},!0)}nextCam(){this.view=(this.view+1)%4,Ot("#cam").textContent=`Camera: ${["chase","trackside","cab","sky"][this.view]}`,this.side=null;let t=this.model?this.headTh:0;this.view===0&&this.rig.go({yaw:t+.75,pitch:.3,dist:58}),this.view===3&&this.rig.go({yaw:t,pitch:.8,dist:330})}stopRun(){this.model&&(this.world.scene.remove(this.model.group,this.smoke.mesh),this.model=null,this.run=null,this.cam.near=1,this.cam.updateProjectionMatrix()),this.snd.hum(0)}place(t){let e=this.run,n=this.model,i=this.po||(this.po={});n.onPath(this.vis,e.s,e.s);let r=Math.min(n.len,60);this.vis.at(e.s-(this.view===3?n.len/2:r*.42),i);let a=this.headTh??i.th;if(this.headTh=i.th,this.view===0&&(this.rig.g.yaw+=i.th-a),this.rig.g.t.set(i.x,i.y+2.5,i.z),this.view===1){if(!this.side||Math.hypot(this.side.x-i.x,this.side.z-i.z)>110){let l=this.vis.at(Math.min(this.vis.len,e.s+70),{}),c=this.sideN=-(this.sideN||1),h=l.x-Math.sin(l.th)*17*c,f=l.z+Math.cos(l.th)*17*c;this.side=new P(h,Math.max(this.terrain.at(h,f),0,l.y-12)+4.5,f)}this.cam.position.copy(this.side),this.cam.lookAt(i.x,i.y+2.5,i.z)}else if(this.view===2){let l=n.loco.eye.clone(),c=n.units[0].group;c.updateMatrixWorld(),l.applyMatrix4(c.matrixWorld);let h=new P(1,-.045,0).transformDirection(c.matrixWorld);this.cam.position.copy(l),this.cam.lookAt(l.add(h))}else this.rig.tick(t||.016,9);let o=this.view===2?.15:1;this.cam.near!==o&&(this.cam.near=o,this.cam.updateProjectionMatrix())}tickRun(t){let e=this.run,n=this.job,i=n.train==="steam",r=Fe[n.train],a=t*r.timeScale*this.speedX;for(;a>0&&e.state==="run";){let f=Math.min(.25,a);e.step(f),a-=f}this.place(t);let o=e.v*3.6,l=Ot("#dial");if(i){let f=this.model.units[0].group,u=this.model.loco.stack.clone().applyMatrix4(f.matrixWorld),d=new P(1,0,0).transformDirection(f.matrixWorld),p=e.v*r.timeScale/10,x=this.vis.at(e.s-5,{}).w===qe,g=e.state==="run"?e.effort:.1;if(this.puff+=t*(e.state==="run"?2+Math.min(11,o/6):1.2),this.puff>1){if(this.puff=0,!x&&(this.smoke.puff(u.x,u.y,u.z,d.x*p*.35,4+5*g,d.z*p*.35,1.5+1.1*g,.93-.55*g*g,.3+.4*g,1.7+g*1.3),o<14&&e.state==="run")){let m=this.model.loco.cylinders;for(let v of[1,-1]){let M=new P(m[0],m[1]-.3,m[2]*v).applyMatrix4(f.matrixWorld);this.smoke.puff(M.x,M.y,M.z,-d.z*7*v,.4,d.x*7*v,.8,.97,.5,.9)}}e.state==="run"&&this.snd.chuff(.25+.75*g)}if(this.toot>0){this.toot-=t;let m=this.model.loco.whistle.clone().applyMatrix4(f.matrixWorld);this.smoke.puff(m.x,m.y,m.z,d.x*p*.5,8,d.z*p*.5,.7,1,.6,.7)}}this.smoke.tick(t,this.r.domElement.height/2/Math.tan(this.cam.fov*Math.PI/360)),this.snd.hum(e.state==="run"?Math.min(1,o/(i?90:300)):0,n.train);let c=e.grade||0,h=e.state==="stalled"?"Stalled":e.state==="arrived"?"Arrived":c>.3?`Climbing ${c.toFixed(1)}%${e.effort>.97&&i&&e.a<.02?", working hard":""}`:c<-.3?`Falling ${(-c).toFixed(1)}%`:e.a<-.1?"Braking":"Level track";l.innerHTML=`<div class="big">${Math.round(o)} <small>km/h</small></div><p>${h}</p><p>${fn(e.t)} elapsed</p>`,this.pt=(this.pt||0)+t,(this.pt>.1||Mu)&&(this.pt=0,yu(Ot("#rprof canvas"),this.track,{at:e.s-this.vis.from})),e.state!=="run"&&(this.endT+=t,this.endT>1.6&&!this.shown&&(this.shown=!0,this.result()))}result(){let t=this.job,e=this.run,n=hp(t,this.track,e),i=this.track.totals(),r=xs('<div class="veil"><div class="card" role="dialog" aria-label="Result"></div></div>'),a=r.firstChild,o=this.save.d.stars[t.id]||0;if(n.arrived){n.stars>o&&(this.save.d.stars[t.id]=n.stars,this.save.put());for(let c=0;c<n.stars;c++)setTimeout(()=>this.snd.star(c),200+c*260);let l=c=>c?"ok":"bad";a.innerHTML=`${vu(n.stars,"stars")}<h2>${n.stars===3?`Welcome to ${fi[t.env].to}`:`Arrived at ${fi[t.env].to}`}</h2><dl class="facts num"><dt>Reached the station</dt><dd class="ok">Yes</dd><dt>${t.type==="freight"?`Hauled ${t.goal.tons} t or more`:t.type==="coach"?`${t.goal.pax} passengers in ${fn(t.goal.time)}`:`Arrived in ${fn(t.goal.time)}`}</dt><dd class="${l(n.goal)}">${t.type==="freight"?e.spec.load+" t":t.type==="coach"?`${e.spec.pax} in ${fn(e.t)}`:fn(e.t)}</dd><dt>Built for ${Hi(t.budget)} or less</dt><dd class="${l(n.budget)}">${Hi(i.cost)}</dd><dt>Trip time</dt><dd>${fn(e.t)}</dd><dt>Top speed</dt><dd>${Math.round(e.top)} km/h</dd></dl><div class="row"><button class="btn" id="fix">Improve the line</button><button class="btn" id="again">Run again</button><span class="sp"></span><button class="btn go" id="next">Contracts</button></div>`}else{this.snd.no();let l=Math.max(0,(e.s-this.vis.from)/100).toFixed(1);a.innerHTML=`<h2>Stalled at km ${l}</h2><p>The engine ran out of pull on the ${e.stallGrade.toFixed(1)}% climb with ${t.type==="freight"?e.spec.load+" t":e.spec.pax+" passengers"} behind it. Drop some cars, or lift the track there and ease the slope.</p><div class="row"><button class="btn" id="fix">Change the track</button><span class="sp"></span><button class="btn go" id="again">Change the load</button></div>`}this.ui.append(r),Ot("#fix",a).onclick=()=>this.build(),Ot("#again",a).onclick=()=>{this.build(),this.dispatch()},Ot("#next",a)&&(Ot("#next",a).onclick=()=>this.menu())}openShop(t,e){this.stopRun(),this.mode="shop",this.shop||(this.shop=new gc(this.r),this.size());let n=t,i=0,r=this.shop;r.rolling=!1;let a=xs('<section id="shop"><header><h2>Train workshop</h2><div class="opt" id="kinds"></div><button class="btn go" id="ok">Done</button></header><div id="sp" class="plate"></div></section>');this.ui.replaceChildren(a);let o=l=>{let c=this.save.consist(n),h=n!=="speed";r.set(h?"steam":"speed",c,l);let f=h?fc:_u,u=Fi(h?"steam":"speed",c);Ot("#kinds").innerHTML=[["freight","Freight"],["coach","Passenger"],["speed","High speed"]].map(([x,g])=>`<button class="btn ${x===n?"on":""}" data-k="${x}">${g}</button>`).join("");let d=h?[1,2,3].map(x=>{let g=Mn[c.engine],m=Math.max(0,g.TE/(9.81*(.004+x/100))-g.mass);return`<dt>On a ${x}% climb</dt><dd>${n==="freight"?Math.min(Fe.steam.maxCars,Math.floor(m/80))+" cars":Math.min(Fe.steam.maxCars,Math.floor(m/42.8))+" coaches"}</dd>`}).join(""):`<dt>Top speed</dt><dd>${Fe.speed.vmax} km/h</dd><dt>Seats</dt><dd>${u.pax}</dd><dt>Weight</dt><dd>${u.mass} t</dd>`;Ot("#sp").innerHTML=`${h?`<div><h3>Engine</h3><div class="opt">${Object.entries(Mn).map(([x,g])=>`<button class="btn ${c.engine===x?"on":""}" data-e="${x}">${g.name}<small>${g.tag}</small></button>`).join("")}</div></div>`:`<div><h3>Middle cars</h3><div class="step"><button class="btn sq" data-m="-1" aria-label="One fewer">\u2212</button><output>${c.mids}</output><button class="btn sq" data-m="1" aria-label="One more">+</button></div></div>`}<div><h3>Paint</h3><div class="opt">${Object.entries(f).map(([x,g])=>`<button class="sw ${c.livery===x?"on":""}" data-l="${x}" aria-label="${g.name}" title="${g.name}" style="background:linear-gradient(135deg, ${g.body||g.base} 55%, ${g.trim||g.band} 56%)"></button>`).join("")}</div></div>
        <div class="wide" style="min-width:0">${h?`<h3>${n==="freight"?"Add a car":"Add a coach"}. Tap one in the train to take it off.</h3><div class="opt">${(n==="freight"?tu:["coach"]).map(x=>`<button class="btn" data-a="${x}" ${c.cars.length>=Fe.steam.maxCars?"disabled":""}>+ ${Di[x].name}</button>`).join("")}</div><div class="consist">${c.cars.map((x,g)=>`<button data-x="${g}" aria-label="Take off car ${g+1}, ${Di[x].name}">${g+1}. ${Di[x].short}</button>`).join("")}</div>`:""}</div>
        <div><h3>${h?"What it can pull":"This train"}</h3><dl class="pull num">${d}</dl><div class="opt" style="margin-top:8px"><button class="btn" id="roll">${r.rolling?"Stop wheels":"Run wheels"}</button><button class="btn" id="vw">Next view</button></div></div>`;let p=Ot(".consist");p&&(p.scrollLeft=9999)};a.onclick=l=>{let c=l.target.closest("button");if(!c)return;this.snd.wake();let h=this.save.consist(n),f=c.dataset,u=!1;if(c.id==="ok")return this.save.put(),r.rolling=!1,e();if(c.id==="vw")return i=(i+1)%4,r.view(i);if(c.id==="roll"){r.rolling=!r.rolling,c.textContent=r.rolling?"Stop wheels":"Run wheels";return}f.k&&(n=f.k,u=!0),f.e&&(h.engine=f.e),f.l&&(h.livery=f.l),f.m&&(h.mids=Math.max(1,Math.min(Fe.speed.maxCars,h.mids+ +f.m))),f.a&&h.cars.push(f.a),f.x&&h.cars.length>1&&h.cars.splice(+f.x,1),this.snd.lay(),this.save.put(),o(u)},o(!0)}input(){let t=this.cv,e=new Map,n=0,i=null,r=0,a=()=>this.mode==="shop"?this.shop.rig:this.rig;t.addEventListener("pointerdown",l=>{this.snd.wake(),t.setPointerCapture(l.pointerId),e.set(l.pointerId,[l.clientX,l.clientY]),n=0,r=l.button,this.touch=l.pointerType==="touch",i=null}),t.addEventListener("pointermove",l=>{let c=e.get(l.pointerId);if(!c){this.mode==="build"&&l.pointerType==="mouse"&&this.hover(l.clientX,l.clientY,80);return}let h=l.clientX-c[0],f=l.clientY-c[1];c[0]=l.clientX,c[1]=l.clientY,n+=Math.abs(h)+Math.abs(f);let u=a();if(e.size>=2){let[d,p]=[...e.values()],x=Math.hypot(d[0]-p[0],d[1]-p[1]),g=Math.atan2(p[1]-d[1],p[0]-d[0]),m=(d[1]+p[1])/2;if(i){u.zoom(i.d/x);let v=g-i.g;v>3&&(v-=6.283),v<-3&&(v+=6.283),u.g.yaw-=v,u.spin(0,(m-i.my)*.8)}i={d:x,g,my:m},n=99;return}n<7||(this.mode==="build"&&r===0?u.pan(h,f,innerHeight):this.mode==="shop"&&r===2?u.g.t.x+=h*.05:u.spin(h,f))});let o=l=>{let c=e.delete(l.pointerId);if(i=null,!(!c||e.size||l.type==="pointercancel")&&n<7&&this.mode==="build"&&r===0){let h=this.hover(l.clientX,l.clientY,this.touch?62:90,!0);h&&(!this.touch||h.same)&&this.lay()}};t.addEventListener("pointerup",o),t.addEventListener("pointercancel",o),t.addEventListener("contextmenu",l=>l.preventDefault()),t.addEventListener("wheel",l=>{l.preventDefault(),a().zoom(Math.exp(l.deltaY*.001))},{passive:!1}),addEventListener("keydown",l=>{if(this.mode==="run"){l.key==="c"&&this.nextCam(),l.key===" "&&(l.preventDefault(),Ot("#toot")?.click());return}if(this.mode!=="build"||Ot(".veil"))return;let c=l.key,h=["tl","ml","bl","s","m","l","br","mr","tr"],f=h.filter(p=>this.items.some(x=>x.id===p)),u=f.indexOf(this.sel?.id),d=document.activeElement?.tagName==="BUTTON";if(c==="ArrowLeft"||c==="a")this.pick(this.items.find(p=>p.id===f[Math.max(0,u-1)]));else if(c==="ArrowRight"||c==="d")this.pick(this.items.find(p=>p.id===f[Math.min(f.length-1,u+1)]));else if(c==="ArrowUp")this.setGrade("1");else if(c==="ArrowDown")this.setGrade("-1");else if(c==="g")this.setGrade("fit");else if(c==="b")this.setGrade("level");else if((c===" "||c==="Enter")&&!d)this.lay();else if(c==="z"||c==="Backspace")this.undo();else if(c==="o")this.overview();else if(c==="f")this.toHead();else return;l.preventDefault()}),document.addEventListener("mousedown",l=>{l.target.closest?.("#build button")&&l.preventDefault()})}hover(t,e,n,i){if(!this.items?.length)return null;let r=new P,a=innerWidth,o=innerHeight,l=null,c=n,h=u=>(r.set(u.x,u.y,u.z).project(this.cam),r.z>1?1e9:Math.hypot((r.x+1)/2*a-t,(1-r.y)/2*o-e));for(let u of this.items){let d=u.p.samples,p=h(d[d.length-1])-(u.id==="join"?10:0);for(let x=d.length>>1;x<d.length-1;x+=4)p=Math.min(p,h(d[x])+22);p<c&&(c=p,l=u)}if(!l)return null;let f=l===this.sel;return this.pick(l,!i),{same:f}}frame(t){if(this.mode==="shop"){this.shop.tick(t),this.r.render(this.shop.scene,this.shop.cam);return}if(!this.world)return;if(this.time+=t,this.mode==="run")this.tickRun(t);else{let a=this.rig.g;if(this.mode==="menu"&&(a.yaw+=t*.02),a.t.x=Math.min(Ct.W,Math.max(0,a.t.x)),a.t.z=Math.min(Ct.D,Math.max(0,a.t.z)),this.mode==="build"){let o=Math.max(0,this.terrain.at(a.t.x,a.t.z));a.t.y+=(Math.max(o,Math.min(this.track.head.y,o+40))-a.t.y)*Math.min(1,t*3)}this.rig.tick(t)}let e=this.world.ground.u.uContour,n=this.mode==="build"?1:0;e.value+=(n-e.value)*Math.min(1,t*5);let i=this.mode==="run"?this.rig.g.t:this.rig.t,r=this.mode==="run"?this.view===3?this.rig.dist:95:this.rig.dist;this.world.frame(this.time,i,r,this.cam),this.r.render(this.world.scene,this.cam),this.mode==="build"&&this.placeTag()}},Lp=window.TT=new bu;Lp.start().then(()=>{window.ready=1});Lp.jobX=(s,t="freight",e=Ea[s])=>ec(s,t,e);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
