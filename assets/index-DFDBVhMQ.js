(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var sr={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},_o={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},bo=`attached`,lc=1e3,i=1001,a=1002,o=1003,s=1004,c=1005,l=1006,u=1007,d=1008,f=1009,p=1010,m=1011,h=1012,g=1013,_=1014,v=1015,y=1016,b=1017,x=1018,S=1020,C=35902,w=35899,T=1021,E=1022,D=1023,O=1026,ee=1027,k=1028,A=1029,te=1030,j=1031,M=1033,N=33776,ne=33777,re=33778,ie=33779,P=35840,ae=35841,F=35842,I=35843,oe=36196,se=37492,ce=37496,le=37488,ue=37489,de=37490,fe=37491,pe=37808,me=37809,he=37810,ge=37811,_e=37812,ve=37813,ye=37814,be=37815,xe=37816,Se=37817,Ce=37818,we=37819,Te=37820,Ee=37821,et=36492,tt=36494,nt=36495,rt=36283,it=36284,at=36285,ot=36286,st=2300,ct=2301,L=2302,lt=2303,ut=2400,dt=2401,R=2402,ft=2500,z=3200,pt=`srgb`,B=`srgb-linear`,mt=`linear`,ht=`srgb`,gt=7680,_t=35044,vt=35048,yt=`300 es`,bt=2e3;function xt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var St={};function Ct(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function wt(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function V(...e){e=wt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function H(...e){e=wt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Tt(...e){let t=e.join(` `);t in St||(St[t]=!0,V(...e))}var Et={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},en=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},tn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),nn=1234567,rn=Math.PI/180,an=180/Math.PI;function on(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(tn[e&255]+tn[e>>8&255]+tn[e>>16&255]+tn[e>>24&255]+`-`+tn[t&255]+tn[t>>8&255]+`-`+tn[t>>16&15|64]+tn[t>>24&255]+`-`+tn[n&63|128]+tn[n>>8&255]+`-`+tn[n>>16&255]+tn[n>>24&255]+tn[r&255]+tn[r>>8&255]+tn[r>>16&255]+tn[r>>24&255]).toLowerCase()}function U(e,t,n){return Math.max(t,Math.min(n,e))}function sn(e,t){return(e%t+t)%t}function cn(e,t,n){return(1-n)*e+n*t}function ln(e){return 2**Math.floor(Math.log2(e))}function un(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function dn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=un(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function fn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=un(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var W={DEG2RAD:rn,RAD2DEG:an,generateUUID:on,clamp:U,euclideanModulo:sn,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:cn,damp:function(e,t,n,r){return cn(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(sn(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(nn=e);let t=nn+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*rn},radToDeg:function(e){return e*an},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:ln,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:V(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:fn,denormalize:dn},G=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=U(this.x,e.x,t.x),this.y=U(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=U(this.x,e,t),this.y=U(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(U(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(U(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},pn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:V(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(U(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},K=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(hn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(hn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=U(this.x,e.x,t.x),this.y=U(this.y,e.y,t.y),this.z=U(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=U(this.x,e,t),this.y=U(this.y,e,t),this.z=U(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(U(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return mn.copy(this).projectOnVector(e),this.sub(mn)}reflect(e){return this.sub(mn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(U(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},mn=new K,hn=new pn,q=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Tt(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(gn.makeScale(e,t)),this}rotate(e){return Tt(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(gn.makeRotation(-e)),this}translate(e,t){return Tt(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(gn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},gn=new q,_n=new q().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vn=new q().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),yn=function(){let e={enabled:!0,workingColorSpace:B,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=bn(e.r),e.g=bn(e.g),e.b=bn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=xn(e.r),e.g=xn(e.g),e.b=xn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?mt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[B]:{primaries:t,whitePoint:r,transfer:mt,toXYZ:_n,fromXYZ:vn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:pt},outputColorSpaceConfig:{drawingBufferColorSpace:pt}},[pt]:{primaries:t,whitePoint:r,transfer:ht,toXYZ:_n,fromXYZ:vn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:pt}}}),e}();function bn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function xn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Sn,Cn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Sn===void 0&&(Sn=xt(`canvas`)),Sn.width=e.width,Sn.height=e.height;let t=Sn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Sn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=xt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=bn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(bn(t[e]/255)*255):t[e]=bn(t[e]);return{data:t,width:e.width,height:e.height}}return V(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},wn=0,Tn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:wn++}),this.uuid=on(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(En(r[t].image)):e.push(En(r[t]))}else e=En(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function En(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Cn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(V(`Texture: Unable to serialize Texture.`),{})}var er=0,tr=new K,nr=class e extends en{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=i,a=i,o=l,s=d,c=D,u=f,p=e.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:er++}),this.uuid=on(),this.name=``,this.source=new Tn(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=o,this.minFilter=s,this.anisotropy=p,this.format=c,this.internalFormat=null,this.type=u,this.offset=new G(0,0),this.repeat=new G(1,1),this.center=new G(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new q,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(tr).x}get height(){return this.source.getSize(tr).y}get depth(){return this.source.getSize(tr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){V(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?V(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case lc:e.x-=Math.floor(e.x);break;case i:e.x=e.x<0?0:1;break;case a:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case lc:e.y-=Math.floor(e.y);break;case i:e.y=e.y<0?0:1;break;case a:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};nr.DEFAULT_IMAGE=null,nr.DEFAULT_MAPPING=300,nr.DEFAULT_ANISOTROPY=1;var rr=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=U(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=U(this.x,e.x,t.x),this.y=U(this.y,e.y,t.y),this.z=U(this.z,e.z,t.z),this.w=U(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=U(this.x,e,t),this.y=U(this.y,e,t),this.z=U(this.z,e,t),this.w=U(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(U(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ir=class extends en{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:l,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new rr(0,0,e,t),this.scissorTest=!1,this.viewport=new rr(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new nr({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:l,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Tn(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},ar=class extends ir{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},or=class extends nr{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=o,this.minFilter=o,this.wrapR=i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},e=class extends nr{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=o,this.minFilter=o,this.wrapR=i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},J=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/cr.setFromMatrixColumn(e,0).length(),i=1/cr.setFromMatrixColumn(e,1).length(),a=1/cr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ur,e,dr)}lookAt(e,t,n){let r=this.elements;return mr.subVectors(e,t),mr.lengthSq()===0&&(mr.z=1),mr.normalize(),fr.crossVectors(n,mr),fr.lengthSq()===0&&(Math.abs(n.z)===1?mr.x+=1e-4:mr.z+=1e-4,mr.normalize(),fr.crossVectors(n,mr)),fr.normalize(),pr.crossVectors(mr,fr),r[0]=fr.x,r[4]=pr.x,r[8]=mr.x,r[1]=fr.y,r[5]=pr.y,r[9]=mr.y,r[2]=fr.z,r[6]=pr.z,r[10]=mr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],ee=r[2],k=r[6],A=r[10],te=r[14],j=r[3],M=r[7],N=r[11],ne=r[15];return i[0]=a*x+o*T+s*ee+c*j,i[4]=a*S+o*E+s*k+c*M,i[8]=a*C+o*D+s*A+c*N,i[12]=a*w+o*O+s*te+c*ne,i[1]=l*x+u*T+d*ee+f*j,i[5]=l*S+u*E+d*k+f*M,i[9]=l*C+u*D+d*A+f*N,i[13]=l*w+u*O+d*te+f*ne,i[2]=p*x+m*T+h*ee+g*j,i[6]=p*S+m*E+h*k+g*M,i[10]=p*C+m*D+h*A+g*N,i[14]=p*w+m*O+h*te+g*ne,i[3]=_*x+v*T+y*ee+b*j,i[7]=_*S+v*E+y*k+b*M,i[11]=_*C+v*D+y*A+b*N,i[15]=_*w+v*O+y*te+b*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,ee=_*O-v*D+y*E+b*T-x*w+S*C;if(ee===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/ee;return e[0]=(o*O-s*D+c*E)*k,e[1]=(r*D-n*O-i*E)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*T-a*O-c*w)*k,e[5]=(t*O-r*T+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*D-o*T+c*C)*k,e[9]=(n*T-t*D-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*E-s*C)*k,e[13]=(t*E-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=cr.set(r[0],r[1],r[2]).length(),o=cr.set(r[4],r[5],r[6]).length(),s=cr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),lr.copy(this);let c=1/a,l=1/o,u=1/s;return lr.elements[0]*=c,lr.elements[1]*=c,lr.elements[2]*=c,lr.elements[4]*=l,lr.elements[5]*=l,lr.elements[6]*=l,lr.elements[8]*=u,lr.elements[9]*=u,lr.elements[10]*=u,t.setFromRotationMatrix(lr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=bt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=bt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},cr=new K,lr=new J,ur=new K(0,0,0),dr=new K(1,1,1),fr=new K,pr=new K,mr=new K,hr=new J,gr=new pn,_r=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(U(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-U(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(U(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-U(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(U(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-U(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:V(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return hr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return gr.setFromEuler(this),this.setFromQuaternion(gr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_r.DEFAULT_ORDER=`XYZ`;var vr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},yr=0,br=new K,xr=new pn,Sr=new J,Cr=new K,wr=new K,Tr=new K,Er=new pn,ei=new K(1,0,0),ti=new K(0,1,0),ni=new K(0,0,1),ri={type:`added`},ii={type:`removed`},ai={type:`childadded`,child:null},oi={type:`childremoved`,child:null},si=!0,ci=!0,li=class e extends en{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yr++}),this.uuid=on(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new K,n=new _r,r=new pn,i=new K(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new J},normalMatrix:{value:new q}}),this.matrix=new J,this.matrixWorld=new J,this.matrixAutoUpdate=si,this.matrixWorldAutoUpdate=ci,this.matrixWorldNeedsUpdate=!1,this.layers=new vr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xr.setFromAxisAngle(e,t),this.quaternion.multiply(xr),this}rotateOnWorldAxis(e,t){return xr.setFromAxisAngle(e,t),this.quaternion.premultiply(xr),this}rotateX(e){return this.rotateOnAxis(ei,e)}rotateY(e){return this.rotateOnAxis(ti,e)}rotateZ(e){return this.rotateOnAxis(ni,e)}translateOnAxis(e,t){return br.copy(e).applyQuaternion(this.quaternion),this.position.add(br.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ei,e)}translateY(e){return this.translateOnAxis(ti,e)}translateZ(e){return this.translateOnAxis(ni,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Sr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Cr.copy(e):Cr.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Sr.lookAt(wr,Cr,this.up):Sr.lookAt(Cr,wr,this.up),this.quaternion.setFromRotationMatrix(Sr),r&&(Sr.extractRotation(r.matrixWorld),xr.setFromRotationMatrix(Sr),this.quaternion.premultiply(xr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?H(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ri),ai.child=e,this.dispatchEvent(ai),ai.child=null):H(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ii),oi.child=e,this.dispatchEvent(oi),oi.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Sr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Sr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Sr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ri),ai.child=e,this.dispatchEvent(ai),ai.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,e,Tr),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,Er,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Tt(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),si}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Tt(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),si=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Tt(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ci}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Tt(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ci=e}};li.DEFAULT_UP=new K(0,1,0);var ui=class extends li{constructor(){super(),this.isGroup=!0,this.type=`Group`}},di={type:`move`},fi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ui,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ui,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ui,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(di)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ui;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},pi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},mi={h:0,s:0,l:0},hi={h:0,s:0,l:0};function gi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var Y=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,yn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=yn.workingColorSpace){return this.r=e,this.g=t,this.b=n,yn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=yn.workingColorSpace){if(e=sn(e,1),t=U(t,0,1),n=U(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=gi(i,r,e+1/3),this.g=gi(i,r,e),this.b=gi(i,r,e-1/3)}return yn.colorSpaceToWorking(this,r),this}setStyle(e,t=pt){function n(t){t!==void 0&&parseFloat(t)<1&&V(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:V(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);V(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=pt){let n=pi[e.toLowerCase()];return n===void 0?V(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=bn(e.r),this.g=bn(e.g),this.b=bn(e.b),this}copyLinearToSRGB(e){return this.r=xn(e.r),this.g=xn(e.g),this.b=xn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=pt){return yn.workingToColorSpace(_i.copy(this),e),Math.round(U(_i.r*255,0,255))*65536+Math.round(U(_i.g*255,0,255))*256+Math.round(U(_i.b*255,0,255))}getHexString(e=pt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=yn.workingColorSpace){yn.workingToColorSpace(_i.copy(this),t);let n=_i.r,r=_i.g,i=_i.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=yn.workingColorSpace){return yn.workingToColorSpace(_i.copy(this),t),e.r=_i.r,e.g=_i.g,e.b=_i.b,e}getStyle(e=pt){yn.workingToColorSpace(_i.copy(this),e);let t=_i.r,n=_i.g,r=_i.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(mi),this.setHSL(mi.h+e,mi.s+t,mi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(mi),e.getHSL(hi),mi.s===0&&(mi.h=hi.h),hi.s===0&&(hi.h=mi.h);let n=cn(mi.h,hi.h,t),r=cn(mi.s,hi.s,t),i=cn(mi.l,hi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_i=new Y;Y.NAMES=pi;var vi=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new Y(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},yi=class extends li{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _r,this.environmentIntensity=1,this.environmentRotation=new _r,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},bi=new K,xi=new K,Si=new K,Ci=new K,wi=new K,Ti=new K,Ei=new K,ea=new K,ta=new K,na=new K,ra=new rr,ia=new rr,aa=new rr,oa=class e{constructor(e=new K,t=new K,n=new K){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),bi.subVectors(e,t),r.cross(bi);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){bi.subVectors(r,t),xi.subVectors(n,t),Si.subVectors(e,t);let a=bi.dot(bi),o=bi.dot(xi),s=bi.dot(Si),c=xi.dot(xi),l=xi.dot(Si),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Ci)!==null&&Ci.x>=0&&Ci.y>=0&&Ci.x+Ci.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Ci)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Ci.x),s.addScaledVector(a,Ci.y),s.addScaledVector(o,Ci.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ra.setScalar(0),ia.setScalar(0),aa.setScalar(0),ra.fromBufferAttribute(e,t),ia.fromBufferAttribute(e,n),aa.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ra,i.x),a.addScaledVector(ia,i.y),a.addScaledVector(aa,i.z),a}static isFrontFacing(e,t,n,r){return bi.subVectors(n,t),xi.subVectors(e,t),bi.cross(xi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bi.subVectors(this.c,this.b),xi.subVectors(this.a,this.b),bi.cross(xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;wi.subVectors(r,n),Ti.subVectors(i,n),ea.subVectors(e,n);let s=wi.dot(ea),c=Ti.dot(ea);if(s<=0&&c<=0)return t.copy(n);ta.subVectors(e,r);let l=wi.dot(ta),u=Ti.dot(ta);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(wi,a);na.subVectors(e,i);let f=wi.dot(na),p=Ti.dot(na);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Ti,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Ei.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Ei,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(wi,a).addScaledVector(Ti,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},sa=class{constructor(e=new K(1/0,1/0,1/0),t=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(la.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(la.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=la.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,la):la.fromBufferAttribute(r,t),la.applyMatrix4(e.matrixWorld),this.expandByPoint(la);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ua.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ua.copy(e.boundingBox)),ua.applyMatrix4(e.matrixWorld),this.union(ua)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,la),la.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(_a),va.subVectors(this.max,_a),da.subVectors(e.a,_a),fa.subVectors(e.b,_a),pa.subVectors(e.c,_a),!Sa(xa,da,fa,pa,va)))return!1;ma.subVectors(fa,da),ha.subVectors(pa,fa),ga.subVectors(da,pa);let t=[0,-ma.z,ma.y,0,-ha.z,ha.y,0,-ga.z,ga.y,ma.z,0,-ma.x,ha.z,0,-ha.x,ga.z,0,-ga.x,-ma.y,ma.x,0,-ha.y,ha.x,0,-ga.y,ga.x,0];return Sa(t,da,fa,pa,va)?(ya.crossVectors(ma,ha),t=[ya.x,ya.y,ya.z],Sa(t,da,fa,pa,va)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,la).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(la).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ca[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ca[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ca[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ca[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ca[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ca[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ca[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ca[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ca)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ca=[new K,new K,new K,new K,new K,new K,new K,new K],la=new K,ua=new sa,da=new K,fa=new K,pa=new K,ma=new K,ha=new K,ga=new K,_a=new K,va=new K,ya=new K,ba=new K,xa=[1,0,0,0,1,0,0,0,1];function Sa(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){ba.fromArray(e,a);let o=i.x*Math.abs(ba.x)+i.y*Math.abs(ba.y)+i.z*Math.abs(ba.z),s=t.dot(ba),c=n.dot(ba),l=r.dot(ba);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Ca=new K,wa=new G,Ta=0,Ea=class extends en{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ta++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=_t,this.updateRanges=[],this.gpuType=v,this.version=0,this._normalizationScale=e===void 0?void 0:un(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)wa.fromBufferAttribute(this,t),wa.applyMatrix3(e),this.setXY(t,wa.x,wa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ca.fromBufferAttribute(this,t),Ca.applyMatrix3(e),this.setXYZ(t,Ca.x,Ca.y,Ca.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ca.fromBufferAttribute(this,t),Ca.applyMatrix4(e),this.setXYZ(t,Ca.x,Ca.y,Ca.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ca.fromBufferAttribute(this,t),Ca.applyNormalMatrix(e),this.setXYZ(t,Ca.x,Ca.y,Ca.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ca.fromBufferAttribute(this,t),Ca.transformDirection(e),this.setXYZ(t,Ca.x,Ca.y,Ca.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?dn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?fn(e,this.array):Math.round(e*t)}},eo=class extends Ea{constructor(e,t,n){super(new Uint16Array(e),t,n)}},to=class extends Ea{constructor(e,t,n){super(new Uint32Array(e),t,n)}},X=class extends Ea{constructor(e,t,n){super(new Float32Array(e),t,n)}},no=new sa,ro=new K,io=new K,ao=class{constructor(e=new K,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?no.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ro.subVectors(e,this.center);let t=ro.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(ro,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(io.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ro.copy(e.center).add(io)),this.expandByPoint(ro.copy(e.center).sub(io)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},oo=0,so=new J,co=new li,lo=new K,uo=new sa,fo=new sa,po=new K,mo=new K,ho=new K,go=class e extends en{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:oo++}),this.uuid=on(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?to:eo)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new q().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return so.makeRotationFromQuaternion(e),this.applyMatrix4(so),this}rotateX(e){return so.makeRotationX(e),this.applyMatrix4(so),this}rotateY(e){return so.makeRotationY(e),this.applyMatrix4(so),this}rotateZ(e){return so.makeRotationZ(e),this.applyMatrix4(so),this}translate(e,t,n){return so.makeTranslation(e,t,n),this.applyMatrix4(so),this}scale(e,t,n){return so.makeScale(e,t,n),this.applyMatrix4(so),this}lookAt(e){return co.lookAt(e),co.updateMatrix(),this.applyMatrix4(co.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(lo).negate(),this.translate(lo.x,lo.y,lo.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new X(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&V(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new sa);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)H(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];uo.setFromBufferAttribute(n),this.morphTargetsRelative?(mo.addVectors(this.boundingBox.min,uo.min),ho.addVectors(this.boundingBox.max,uo.max),this.boundingBox.expandByPoint(mo),this.boundingBox.expandByPoint(ho)):(this.boundingBox.expandByPoint(uo.min),this.boundingBox.expandByPoint(uo.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&H(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ao);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)H(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new K,1/0);else if(e){let n=this.boundingSphere.center;if(uo.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];fo.setFromBufferAttribute(n),this.morphTargetsRelative?(mo.addVectors(uo.min,fo.min),ho.addVectors(uo.max,fo.max),uo.expandByPoint(mo),uo.expandByPoint(ho)):(uo.expandByPoint(fo.min),uo.expandByPoint(fo.max))}uo.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)po.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(po));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)po.fromBufferAttribute(a,t),o&&(lo.fromBufferAttribute(e,t),po.add(lo)),r=Math.max(r,n.distanceToSquared(po))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&H(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){H(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Ea(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new K,s[e]=new K;let l=new K,u=new K,d=new K,f=new G,p=new G,m=new G,h=new K,g=new K;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new K,b=new K,x=new K,S=new K;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Ea(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new K,i=new K,a=new K,o=new K,s=new K,c=new K,l=new K,u=new K;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)po.fromBufferAttribute(e,t),po.normalize(),e.setXYZ(t,po.x,po.y,po.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Ea(a,r,i)}if(this.index===null)return V(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},t=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=_t,this.updateRanges=[],this.version=0,this.uuid=on()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=vo(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=vo(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function vo(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=on()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var yo=new K,n=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:un(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)yo.fromBufferAttribute(this,t),yo.applyMatrix4(e),this.setXYZ(t,yo.x,yo.y,yo.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)yo.fromBufferAttribute(this,t),yo.applyNormalMatrix(e),this.setXYZ(t,yo.x,yo.y,yo.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)yo.fromBufferAttribute(this,t),yo.transformDirection(e),this.setXYZ(t,yo.x,yo.y,yo.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){Ct(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new Ea(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ct(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?dn(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?fn(e,this.data.array):Math.round(e*t)}},xo=new K,So=new K,Co=new q,wo=class{constructor(e=new K(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=xo.subVectors(n,t).cross(So.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(xo),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Co.getNormalMatrix(e),r=this.coplanarPoint(xo).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},To=0,Eo=class extends en{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:To++}),this.uuid=on(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Y(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gt,this.stencilZFail=gt,this.stencilZPass=gt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){V(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?V(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Y().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new wo().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new G().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new G().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},es=new K,ts=new K,ns=class extends li{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this._transitionProgress=0,this.type=`LOD`,Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0,this.transition=!1}copy(e){super.copy(e,!1);let t=e.levels;for(let e=0,n=t.length;e<n;e++){let n=t[e];this.addLevel(n.object.clone(),n.distance,n.hysteresis)}return this.autoUpdate=e.autoUpdate,this.transition=e.transition,this}addLevel(e,t=0,n=0){t=Math.abs(t);let r=this.levels,i=0;for(;i<r.length&&!(t<r[i].distance);i++);return r.splice(i,0,{distance:t,hysteresis:n,object:e}),this.add(e),this}removeLevel(e){let t=this.levels;for(let n=0;n<t.length;n++)if(t[n].distance===e){let e=t.splice(n,1);return this.remove(e[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getTransitionProgress(){return this._transitionProgress}getObjectForDistance(e){let t=this.levels;if(t.length>0){let n,r;for(n=1,r=t.length;n<r;n++){let r=t[n].distance;if(t[n].object.visible&&this.transition===!1&&(r-=r*t[n].hysteresis),e<r)break}return t[n-1].object}return null}raycast(e,t){if(this.levels.length>0){es.setFromMatrixPosition(this.matrixWorld);let n=e.ray.origin.distanceTo(es);this.getObjectForDistance(n).raycast(e,t)}}update(e){let t=this.levels;if(t.length>1){es.setFromMatrixPosition(e.matrixWorld),ts.setFromMatrixPosition(this.matrixWorld);let n=es.distanceTo(ts)/e.zoom,r,i;for(t[0].object.visible=!0,r=1,i=t.length;r<i;r++){let e=t[r].distance;if(t[r].object.visible&&this.transition===!1&&(e-=e*t[r].hysteresis),n>=e)t[r-1].object.visible=!1,t[r].object.visible=!0;else break}if(this._currentLevel=r-1,this._transitionProgress=0,this.transition===!0&&r<i&&t[r].hysteresis>0){let e=t[r].distance,i=e*(1-Math.min(t[r].hysteresis,1));n>i&&(t[r].object.visible=!0,this._transitionProgress=(n-i)/(e-i),r++)}for(;r<i;r++)t[r].object.visible=!1}}toJSON(e){let t=super.toJSON(e);t.object.autoUpdate=this.autoUpdate,t.object.transition=this.transition,t.object.levels=[];let n=this.levels;for(let e=0,r=n.length;e<r;e++){let r=n[e];t.object.levels.push({object:r.object.uuid,distance:r.distance,hysteresis:r.hysteresis})}return t}},rs=new K,is=new K,as=new K,os=new K,ss=class{constructor(e=new K,t=new K(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,rs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=rs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(rs.copy(this.origin).addScaledVector(this.direction,t),rs.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){is.copy(e).add(t).multiplyScalar(.5),as.copy(t).sub(e).normalize(),os.copy(this.origin).sub(is);let i=e.distanceTo(t)*.5,a=-this.direction.dot(as),o=os.dot(this.direction),s=-os.dot(as),c=os.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(is).addScaledVector(as,d),f}intersectSphere(e,t){if(e.radius<0)return null;rs.subVectors(e.center,this.origin);let n=rs.dot(this.direction),r=rs.dot(rs)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,rs)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,ee,k,A,te,j;if(y>=b&&y>=x?(w=s,D=u,k=p,j=g,s>=0?(S=c,C=l,T=d,E=f,O=m,ee=h,A=_,te=v):(S=l,C=c,T=f,E=d,O=h,ee=m,A=v,te=_)):b>=x?(w=c,D=d,k=m,j=_,c>=0?(S=l,C=s,T=f,E=u,O=h,ee=p,A=v,te=g):(S=s,C=l,T=u,E=f,O=p,ee=h,A=g,te=v)):(w=l,D=f,k=h,j=v,l>=0?(S=s,C=c,T=u,E=d,O=p,ee=m,A=g,te=_):(S=c,C=s,T=d,E=u,O=m,ee=p,A=_,te=g)),w===0)return null;let M=S/w,N=C/w,ne=1/w,re=T-M*D,ie=E-N*D,P=O-M*k,ae=ee-N*k,F=A-M*j,I=te-N*j,oe=F*ae-I*P,se=re*I-ie*F,ce=P*ie-ae*re;if(r){if(oe<0||se<0||ce<0)return null}else if((oe<0||se<0||ce<0)&&(oe>0||se>0||ce>0))return null;let le=oe+se+ce;if(le===0)return null;let ue=ne*(oe*D+se*k+ce*j);return(le>0?ue<0:ue>0)?null:this.at(ue/le,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},cs=class extends Eo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new Y(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _r,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ls=new J,us=new ss,ds=new ao,fs=new K,ps=new K,ms=new K,hs=new K,gs=new K,_s=new K,vs=new K,ys=new G,bs=new G,xs=new G,Ss=new rr,Cs=new rr,ws=new K,Ts=new K,Z=class extends li{constructor(e=new go,t=new cs){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){Cs.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(Ss.fromBufferAttribute(a[e],t),o?Cs.addScaledVector(Ss,r):Cs.addScaledVector(Ss.sub(n),r))}n.add(Cs)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ds.copy(n.boundingSphere),ds.applyMatrix4(i),us.copy(e.ray).recast(e.near),ds.containsPoint(us.origin)===!1&&(us.intersectSphere(ds,fs)===null||us.origin.distanceToSquared(fs)>(e.far-e.near)**2)||(ls.copy(i).invert(),us.copy(e.ray).applyMatrix4(ls),(n.boundingBox===null||us.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,us)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=Es(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=Es(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=Es(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=Es(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Es(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,ps),e.getVertexAttribute(`position`,c,ms),e.getVertexAttribute(`position`,l,hs);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;Ts.copy(s),Ts.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(Ts);return c<n.near||c>n.far?null:{distance:c,point:Ts.clone(),object:e}}(e,t,n,r,ps,ms,hs,ws);if(u){let t=new K;oa.getBarycoord(ws,ps,ms,hs,t),i&&(e.getVertexAttribute(`uv`,s,ys),e.getVertexAttribute(`uv`,c,bs),e.getVertexAttribute(`uv`,l,xs),u.uv=new G().addScaledVector(ys,t.x).addScaledVector(bs,t.y).addScaledVector(xs,t.z)),a&&(e.getVertexAttribute(`uv1`,s,ys),e.getVertexAttribute(`uv1`,c,bs),e.getVertexAttribute(`uv1`,l,xs),u.uv1=new G().addScaledVector(ys,t.x).addScaledVector(bs,t.y).addScaledVector(xs,t.z)),o&&(e.getVertexAttribute(`normal`,s,gs),e.getVertexAttribute(`normal`,c,_s),e.getVertexAttribute(`normal`,l,vs),u.normal=new K().addScaledVector(gs,t.x).addScaledVector(_s,t.y).addScaledVector(vs,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new K,materialIndex:0};oa.getNormal(ps,ms,hs,n.normal),u.face=n,u.barycoord=t}return u}var ec=new rr,tc=new rr,nc=new rr,rc=new rr,ic=new rr,ac=new K,oc=new ao,sc=new J,cc=new ss,r=class extends Z{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=bo,this.bindMatrix=new J,this.bindMatrixInverse=new J,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new sa),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,ac),this.boundingBox.expandByPoint(ac)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ao),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,ac),this.boundingSphere.expandByPoint(ac)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),oc.copy(this.boundingSphere),oc.applyMatrix4(r),e.ray.intersectsSphere(oc)!==!1&&(sc.copy(r).invert(),cc.copy(e.ray).applyMatrix4(sc),this.boundingBox===null||cc.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,cc))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e===`position`?this.applyBoneTransform(t,n):(e===`normal`||e===`tangent`)&&(ic.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,ic),n.x=ic.x,n.y=ic.y,n.z=ic.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new rr,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():V(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;tc.fromBufferAttribute(r.attributes.skinIndex,e),nc.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(ec.copy(t),t.set(0,0,0,0)):(ec.set(t.x,t.y,t.z,1),t.set(0,0,0)),ec.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=nc.getComponent(e);if(r!==0){let i=tc.getComponent(e);rc.copy(ec).applyMatrix4(n.boneInverses[i]).applyMatrix4(n.bones[i].matrixWorld),t.addScaledVector(rc,r)}}return t.isVector4&&(t.w=ec.w),t.applyMatrix4(this.bindMatrixInverse)}},uc=class extends li{constructor(){super(),this.isBone=!0,this.type=`Bone`}},dc=class extends nr{constructor(e=null,t=1,n=1,r,i,a,s,c,l=o,u=o,d,f){super(null,a,s,c,l,u,r,i,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},fc=new J,pc=new J,mc=class e{constructor(e=[],t=[]){this.uuid=on(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){V(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new J)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new J;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:pc;fc.multiplyMatrices(i,t[r]),fc.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new dc(t,e,e,D,v);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(V(`Skeleton: No bone found with UUID:`,r),i=new uc),this.bones.push(i),this.boneInverses.push(new J().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},hc=class extends Ea{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},gc=new J,_c=new J,vc=[],yc=new sa,bc=new J,xc=new Z,Sc=new ao,Cc=class extends Z{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new hc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,bc)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new sa),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,gc),yc.copy(e.boundingBox).applyMatrix4(gc),this.boundingBox.union(yc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ao),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,gc),Sc.copy(e.boundingSphere).applyMatrix4(gc),this.boundingSphere.union(Sc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(xc.geometry=this.geometry,xc.material=this.material,xc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Sc.copy(this.boundingSphere),Sc.applyMatrix4(n),e.ray.intersectsSphere(Sc)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,gc),_c.multiplyMatrices(n,gc),xc.matrixWorld=_c,xc.raycast(e,vc);for(let e=0,n=vc.length;e<n;e++){let n=vc[e];n.instanceId=i,n.object=this,t.push(n)}vc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new hc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new dc(new Float32Array(r*this.count),r,this.count,k,v));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},wc=new ao,Tc=new G(.5,.5),Ec=new K,el=class{constructor(e=new wo,t=new wo,n=new wo,r=new wo,i=new wo,a=new wo){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=bt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),wc.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),wc.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(wc)}intersectsSprite(e){return wc.center.set(0,0,0),wc.radius=.7071067811865476+Tc.distanceTo(e.center),wc.applyMatrix4(e.matrixWorld),this.intersectsSphere(wc)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Ec.x=r.normal.x>0?e.max.x:e.min.x,Ec.y=r.normal.y>0?e.max.y:e.min.y,Ec.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ec)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},tl=new J,nl=class e{constructor(){this.coordinateSystem=bt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];tl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new el),n[e].setFromProjectionMatrix(tl,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new el),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},rl=class extends Eo{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new Y(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},il=new K,al=new K,ol=new J,sl=new ss,cl=new ao,ll=new K,ul=new K,dl=class extends li{constructor(e=new go,t=new rl){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)il.fromBufferAttribute(t,e-1),al.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=il.distanceTo(al);e.setAttribute(`lineDistance`,new X(n,1))}else V(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),cl.copy(n.boundingSphere),cl.applyMatrix4(r),cl.radius+=i,e.ray.intersectsSphere(cl)===!1)return;ol.copy(r).invert(),sl.copy(e.ray).applyMatrix4(ol);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=fl(this,e,sl,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=fl(this,e,sl,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=fl(this,e,sl,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=fl(this,e,sl,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function fl(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(il.fromBufferAttribute(s,i),al.fromBufferAttribute(s,a),n.distanceSqToSegment(il,al,ll,ul)>r)return;ll.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(ll);if(!(c<t.near||c>t.far))return{distance:c,point:ul.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var pl=new K,ml=new K,hl=class extends dl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)pl.fromBufferAttribute(t,e),ml.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+pl.distanceTo(ml);e.setAttribute(`lineDistance`,new X(n,1))}else V(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},gl=class extends dl{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},_l=class extends Eo{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new Y(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},vl=new J,yl=new ss,bl=new ao,xl=new K,Sl=class extends li{constructor(e=new go,t=new _l){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),bl.copy(n.boundingSphere),bl.applyMatrix4(r),bl.radius+=i,e.ray.intersectsSphere(bl)===!1)return;vl.copy(r).invert(),yl.copy(e.ray).applyMatrix4(vl);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);xl.fromBufferAttribute(l,n),Cl(xl,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)xl.fromBufferAttribute(l,a),Cl(xl,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Cl(e,t,n,r,i,a,o){let s=yl.distanceSqToPoint(e);if(s<n){let n=new K;yl.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var wl=class extends nr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Tl=class extends nr{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},El=class extends nr{constructor(e,t,n=_,r,i,a,s=o,c=o,l,u=O,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,i,a,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Tn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},eu=class extends El{constructor(e,t=_,n=301,r,i,a=o,s=o,c,l=O){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,i,a,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},tu=class extends nr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},nu=class e extends go{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new X(c,3)),this.setAttribute(`normal`,new X(l,3)),this.setAttribute(`uv`,new X(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new K;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ru=class e extends go{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new K,l=new G;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new X(a,3)),this.setAttribute(`normal`,new X(o,3)),this.setAttribute(`uv`,new X(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},iu=class e extends go{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new K,_=new K,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new X(u,3)),this.setAttribute(`normal`,new X(d,3)),this.setAttribute(`uv`,new X(f,2));function _(n){let i=p,a=new G,m=new K,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},au=class e extends iu{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ou=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){V(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new G:new K);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new K,r=[],i=[],a=[],o=new K,s=new J;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new K)}i[0]=new K,a[0]=new K;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(U(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(U(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},su=class extends ou{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new G){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},cu=class extends su{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function lu(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var uu=new K,du=new K,fu=new lu,pu=new lu,mu=new lu,hu=class extends ou{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new K){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(du.subVectors(n[0],n[1]).add(n[0]),s=du);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(uu.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=uu),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),fu.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),pu.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),mu.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(fu.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),pu.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),mu.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(fu.calc(o),pu.calc(o),mu.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new K().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function gu(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function _u(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function vu(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var yu=class extends ou{constructor(e=new G,t=new G,n=new G,r=new G){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new G){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(vu(e,n.x,r.x,i.x,a.x),vu(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},bu=class extends ou{constructor(e=new K,t=new K,n=new K,r=new K){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new K){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(vu(e,n.x,r.x,i.x,a.x),vu(e,n.y,r.y,i.y,a.y),vu(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},xu=class extends ou{constructor(e=new G,t=new G){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new G){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Su=class extends ou{constructor(e=new K,t=new K){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new K){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new K){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cu=class extends ou{constructor(e=new G,t=new G,n=new G){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new G){let n=this.v0,r=this.v1,i=this.v2;return t.set(_u(e,n.x,r.x,i.x),_u(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wu=class extends ou{constructor(e=new K,t=new K,n=new K){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new K){let n=this.v0,r=this.v1,i=this.v2;return t.set(_u(e,n.x,r.x,i.x),_u(e,n.y,r.y,i.y),_u(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Tu=class extends ou{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new G){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(gu(a,o.x,s.x,c.x,l.x),gu(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new G().fromArray(n))}return this}},Eu=Object.freeze({__proto__:null,ArcCurve:cu,CatmullRomCurve3:hu,CubicBezierCurve:yu,CubicBezierCurve3:bu,EllipseCurve:su,LineCurve:xu,LineCurve3:Su,QuadraticBezierCurve:Cu,QuadraticBezierCurve3:wu,SplineCurve:Tu}),ed=class extends ou{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new Eu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new Eu[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},td=class extends ed{constructor(e){super(),this.type=`Path`,this.currentPoint=new G,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new xu(this.currentPoint.clone(),new G(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new Cu(this.currentPoint.clone(),new G(e,t),new G(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new yu(this.currentPoint.clone(),new G(e,t),new G(n,r),new G(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new Tu([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new su(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},nd=class extends td{constructor(e){super(e),this.uuid=on(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new td().fromJSON(n))}return this}};function rd(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=id(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=id(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(hd(o))}i.sort(dd);for(let e=0;e<i.length;e++)n=fd(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return od(a,o,n,s,c,l,0),o}function id(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=Ed(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=Ed(i/r|0,e[i],e[i+1],a);return a&&bd(a,a.next)&&(ef(a),a=a.next),a}function ad(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(bd(n,n.next)||yd(n.prev,n,n.next)===0)){if(ef(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function od(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=md(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?cd(e,r,i,a):sd(e))t.push(c.i,e.i,l.i),ef(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=ld(ad(e),t),od(e,t,n,r,i,a,2)):o===2&&ud(e,t,n,r,i,a):od(ad(e),t,n,r,i,a,1);break}}}function sd(e){let t=e.prev,n=e.next;if(yd(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&_d(r,o,i,s,a,c,p.x,p.y)&&yd(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function cd(e,t,n,r){let i=e.prev,a=e.next;if(yd(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=md(f,p,t,n,r),_=md(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&_d(o,l,s,u,c,d,v.x,v.y)&&yd(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&_d(o,l,s,u,c,d,y.x,y.y)&&yd(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&_d(o,l,s,u,c,d,v.x,v.y)&&yd(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&_d(o,l,s,u,c,d,y.x,y.y)&&yd(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function ld(e,t){let n=e;do{let r=n.prev,i=n.next.next;!bd(r,i)&&xd(r,n,n.next,i)&&wd(r,i)&&wd(i,r)&&(t.push(r.i,n.i,i.i),ef(n),ef(n.next),n=e=i),n=n.next}while(n!==e);return ad(n)}function ud(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&vd(o,e)){let s=Td(o,e);o=ad(o,o.next),s=ad(s,s.next),od(o,t,n,r,i,a,0),od(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function dd(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function fd(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(bd(e,n))return n;do{if(bd(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&gd(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);wd(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&pd(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=Td(n,e);return ad(r,r.next),ad(n,n.next)}function pd(e,t){return yd(e.prev,e,t.prev)<0&&yd(t.next,e,e.next)<0}function md(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function hd(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function gd(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function _d(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&gd(e,t,n,r,i,a,o,s)}function vd(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&xd(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(wd(e,t)&&wd(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(yd(e.prev,e,t.prev)||yd(e,t.prev,t))||bd(e,t)&&yd(e.prev,e,e.next)>0&&yd(t.prev,t,t.next)>0)}function yd(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function bd(e,t){return e.x===t.x&&e.y===t.y}function xd(e,t,n,r){let i=Cd(yd(e,t,n)),a=Cd(yd(e,t,r)),o=Cd(yd(n,r,e)),s=Cd(yd(n,r,t));return!!(i!==a&&o!==s||i===0&&Sd(e,n,t)||a===0&&Sd(e,r,t)||o===0&&Sd(n,e,r)||s===0&&Sd(n,t,r))}function Sd(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Cd(e){return e>0?1:e<0?-1:0}function wd(e,t){return yd(e.prev,e,e.next)<0?yd(e,t,e.next)>=0&&yd(e,e.prev,t)>=0:yd(e,t,e.prev)<0||yd(e,e.next,t)<0}function Td(e,t){let n=tf(e.i,e.x,e.y),r=tf(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function Ed(e,t,n,r){let i=tf(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function ef(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function tf(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var nf=class{static triangulate(e,t,n=2){return rd(e,t,n)}},rf=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];af(e),of(n,e);let a=e.length;t.forEach(af);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,of(n,t[e]);let o=nf.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function af(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function of(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var sf=class e extends go{constructor(e=new nd([new G(.5,.5),new G(-.5,.5),new G(-.5,-.5),new G(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new X(r,3)),this.setAttribute(`uv`,new X(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?cf:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new K,b=new K,x=new K}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;rf.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];rf.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||H(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let ee=C.length;function k(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new G(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new G(r/a,i/a)}let A=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),A[e]=k(D[e],D[n],D[r]);let te=[],j,M=A.concat();for(let e=0,t=E;e<t;e++){let t=w[e];j=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),j[e]=k(t[e],t[r],t[i]);te.push(j),M=M.concat(j)}let N;if(p===0)N=rf.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],A[t],a);P(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];j=te[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],j[e],a);P(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}N=rf.triangulateShape(e,t)}let ne=N.length,re=d+f;for(let e=0;e<ee;e++){let t=l?O(C[e],M[e],re):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),P(x.x,x.y,x.z)):P(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<ee;t++){let n=l?O(C[t],M[t],re):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),P(x.x,x.y,x.z)):P(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],A[e],r);P(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];j=te[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],j[e],r);_?P(i.x,i.y+g[s-1].y,g[s-1].x+n):P(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=ee*e;for(let e=0;e<ne;e++){let n=N[e];ae(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=ee*e;for(let e=0;e<ne;e++){let n=N[e];ae(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<ne;e++){let t=N[e];ae(t[2],t[1],t[0])}for(let e=0;e<ne;e++){let t=N[e];ae(t[0]+ee*s,t[1]+ee*s,t[2]+ee*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;ie(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];ie(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function ie(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=ee*e,a=ee*(e+1);F(t+r+n,t+i+n,t+i+a,t+r+a)}}}function P(e,t,n){a.push(e),a.push(t),a.push(n)}function ae(e,t,i){I(e),I(t),I(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);oe(o[0]),oe(o[1]),oe(o[2])}function F(e,t,i,a){I(e),I(t),I(a),I(t),I(i),I(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);oe(s[0]),oe(s[1]),oe(s[3]),oe(s[1]),oe(s[2]),oe(s[3])}function I(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function oe(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Eu[i.type]().fromJSON(i)),new e(r,t.options)}},cf={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new G(a,o),new G(s,c),new G(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new G(o,1-c),new G(l,1-d),new G(f,1-m),new G(h,1-_)]:[new G(s,1-c),new G(u,1-d),new G(p,1-m),new G(g,1-_)]}},lf=class e extends go{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new X(p,3)),this.setAttribute(`normal`,new X(m,3)),this.setAttribute(`uv`,new X(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},uf=class e extends go{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new K,d=new K,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new X(p,3)),this.setAttribute(`normal`,new X(m,3)),this.setAttribute(`uv`,new X(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},df=class e extends go{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new K,f=new K,p=new K;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new X(c,3)),this.setAttribute(`normal`,new X(l,3)),this.setAttribute(`uv`,new X(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},ff=class e extends go{constructor(e=new wu(new K(-1,-1,0),new K(-1,1,0),new K(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new K,s=new K,c=new G,l=new K,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),function(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}()})(),this.setIndex(p),this.setAttribute(`position`,new X(u,3)),this.setAttribute(`normal`,new X(d,3)),this.setAttribute(`uv`,new X(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new Eu[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function pf(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(hf(i))i.isRenderTargetTexture?(V(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(hf(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function mf(e){let t={};for(let n=0;n<e.length;n++){let r=pf(e[n]);for(let e in r)t[e]=r[e]}return t}function hf(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function gf(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:yn.workingColorSpace}var _f={clone:pf,merge:mf},vf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bf=class extends Eo{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vf,this.fragmentShader=yf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=pf(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new Y().setHex(r.value);break;case`v2`:this.uniforms[n].value=new G().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new K().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new rr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new q().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new J().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},xf=class extends bf{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Sf=class extends Eo{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new Y(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Y(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new G(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _r,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Cf=class extends Sf{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new G(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Y(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Y(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Y(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return U(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Tt(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Tt(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},wf=class extends Eo{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new Y(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Y(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new G(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _r,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Tf=class extends Eo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=z,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ef=class extends Eo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ep(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function tp(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function np(e){let t=e.length,n=Array(t);for(let e=0;e!==t;++e)n[e]=e;return n.sort(function(t,n){return e[t]-e[n]}),n}function rp(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}var ip=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},ap=class extends ip{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ut,endingEnd:ut}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case dt:i=e,o=2*t-n;break;case R:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case dt:a=e,s=2*n-t;break;case R:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},op=class extends ip{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},sp=class extends ip{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},cp=class extends ip{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=dp(n,t,g,y,r);i[p]=lp(x,o,_,b,m)}return i}};function lp(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function up(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function dp(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=lp(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=up(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var fp=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=ep(t,this.TimeBufferType),this.values=ep(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ep(e.times,Array),values:ep(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),tp(e.settings)&&(n.settings={inTangents:ep(e.settings.inTangents,Array),outTangents:ep(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new sp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new op(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ap(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new cp(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case st:t=this.InterpolantFactoryMethodDiscrete;break;case ct:t=this.InterpolantFactoryMethodLinear;break;case L:t=this.InterpolantFactoryMethodSmooth;break;case lt:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return V(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return st;case this.InterpolantFactoryMethodLinear:return ct;case this.InterpolantFactoryMethodSmooth:return L;case this.InterpolantFactoryMethodBezier:return lt}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;tp(this.settings)&&(pp(this.settings.inTangents,e),pp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;tp(this.settings)&&(mp(this.settings.inTangents,e),mp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(H(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(H(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){H(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){H(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){H(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===L,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,tp(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function pp(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function mp(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}fp.prototype.ValueTypeName=``,fp.prototype.TimeBufferType=Float32Array,fp.prototype.ValueBufferType=Float32Array,fp.prototype.DefaultInterpolation=ct;var hp=class extends fp{constructor(e,t,n){super(e,t,n)}};hp.prototype.ValueTypeName=`bool`,hp.prototype.ValueBufferType=Array,hp.prototype.DefaultInterpolation=st,hp.prototype.InterpolantFactoryMethodLinear=void 0,hp.prototype.InterpolantFactoryMethodSmooth=void 0;var gp=class extends fp{constructor(e,t,n,r){super(e,t,n,r)}};gp.prototype.ValueTypeName=`color`;var _p=class extends fp{constructor(e,t,n,r){super(e,t,n,r)}};_p.prototype.ValueTypeName=`number`;var vp=class extends ip{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)pn.slerpFlat(i,0,a,c-o,a,c,s);return i}},yp=class extends fp{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new vp(this.times,this.values,this.getValueSize(),e)}};yp.prototype.ValueTypeName=`quaternion`,yp.prototype.InterpolantFactoryMethodSmooth=void 0;var bp=class extends fp{constructor(e,t,n){super(e,t,n)}};bp.prototype.ValueTypeName=`string`,bp.prototype.ValueBufferType=Array,bp.prototype.DefaultInterpolation=st,bp.prototype.InterpolantFactoryMethodLinear=void 0,bp.prototype.InterpolantFactoryMethodSmooth=void 0;var xp=class extends fp{constructor(e,t,n,r){super(e,t,n,r)}};xp.prototype.ValueTypeName=`vector`;var Sp=class{constructor(e=``,t=-1,n=[],r=ft){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=on(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(Cp(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i.userData=JSON.parse(e.userData||`{}`),i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let e=0,r=n.length;e!==r;++e)t.push(fp.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=np(o);o=rp(o,1,c),s=rp(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new _p(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;Array.isArray(e)||(n=e.geometry&&e.geometry.animations||e.animations);for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e&&=this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Cp(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=function(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return _p;case`vector`:case`vector2`:case`vector3`:case`vector4`:return xp;case`color`:return gp;case`quaternion`:return yp;case`bool`:case`boolean`:return hp;case`string`:return bp}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}(e.type),n;if(e.times===void 0){let t=[],n=[];(function(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0){if(Array.isArray(o))do(o=a[r])!==void 0&&(t.push(a.time),n.push(...o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do(o=a[r])!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do(o=a[r])!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}})(e.keys,t,n,`value`),e.times=t,e.values=n}return n=t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e),tp(e.settings)&&(n.settings={inTangents:ep(e.settings.inTangents,Float32Array),outTangents:ep(e.settings.outTangents,Float32Array)}),n}var wp={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(Tp(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!Tp(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function Tp(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var Ep=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},em=class{constructor(e){this.manager=e===void 0?Ep:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};em.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var tm={},nm=class extends Error{constructor(e,t){super(e),this.response=t}},rm=class extends em{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=wp.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(tm[e]!==void 0){tm[e].push({onLoad:t,onProgress:n,onError:r});return}tm[e]=[],tm[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&V(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=tm[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new nm(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{wp.add(`file:${e}`,t);let n=tm[e];delete tm[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=tm[e];if(n===void 0)throw this.manager.itemError(e),t;delete tm[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},im=new WeakMap,am=class extends em{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=wp.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=im.get(a);e===void 0&&(e=[],im.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=xt(`img`);function s(){l(),t&&t(this);let n=im.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}im.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),wp.remove(`image:${e}`);let n=im.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}im.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),wp.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},om=class extends em{constructor(e){super(e)}load(e,t,n,r){let i=new nr,a=new am(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},sm=class extends li{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new Y(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},cm=class extends sm{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(li.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Y(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},lm=new J,um=new K,dm=new K,fm=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new G(512,512),this.mapType=f,this.map=null,this.mapPass=null,this.matrix=new J,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new el,this._frameExtents=new G(1,1),this._viewportCount=1,this._viewports=[new rr(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;um.setFromMatrixPosition(e.matrixWorld),t.position.copy(um),dm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(dm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){lm.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(lm,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(lm)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},pm=new K,mm=new pn,hm=new K,gm=class extends li{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new J,this.projectionMatrix=new J,this.projectionMatrixInverse=new J,this.coordinateSystem=bt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(pm,mm,hm),hm.x===1&&hm.y===1&&hm.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pm,mm,hm.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(pm,mm,hm),hm.x===1&&hm.y===1&&hm.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pm,mm,hm.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},_m=new K,vm=new G,ym=new G,bm=class extends gm{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=an*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(rn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return an*2*Math.atan(Math.tan(rn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){_m.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(_m.x,_m.y).multiplyScalar(-e/_m.z),_m.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(_m.x,_m.y).multiplyScalar(-e/_m.z)}getViewSize(e,t){return this.getViewBounds(e,vm,ym),t.subVectors(ym,vm)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(rn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},xm=class extends fm{constructor(){super(new bm(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=an*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Sm=class extends sm{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(li.DEFAULT_UP),this.updateMatrix(),this.target=new li,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new xm}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Cm=class extends fm{constructor(){super(new bm(90,1,.5,500)),this.isPointLightShadow=!0}},wm=class extends sm{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new Cm}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Tm=class extends gm{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Em=class extends fm{constructor(){super(new Tm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},eh=class extends sm{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(li.DEFAULT_UP),this.updateMatrix(),this.target=new li,this.shadow=new Em}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},th=class{static extractUrlBase(e){let t=e.lastIndexOf(`/`);return t===-1?`./`:e.slice(0,t+1)}static resolveURL(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},nh=new WeakMap,rh=class extends em{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&V(`ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&V(`ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=wp.get(`image-bitmap:${e}`);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{nh.has(a)===!0?(r&&r(nh.get(a)),i.manager.itemError(e)):t&&t(n),i.manager.itemEnd(e)});return}setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!==`anonymous`?`include`:`same-origin`,o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign({},i.options,{colorSpaceConversion:`none`}))}).then(function(n){return wp.add(`image-bitmap:${e}`,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),nh.set(s,t),wp.remove(`image-bitmap:${e}`),i.manager.itemError(e),i.manager.itemEnd(e)});wp.add(`image-bitmap:${e}`,s),i.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},ih=-90,ah=1,oh=class extends li{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new bm(ih,ah,e,t);r.layers=this.layers,this.add(r);let i=new bm(ih,ah,e,t);i.layers=this.layers,this.add(i);let a=new bm(ih,ah,e,t);a.layers=this.layers,this.add(a);let o=new bm(ih,ah,e,t);o.layers=this.layers,this.add(o);let s=new bm(ih,ah,e,t);s.layers=this.layers,this.add(s);let c=new bm(ih,ah,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},sh=class extends bm{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},ch=RegExp(`[\\[\\]\\.:\\/]`,`g`),lh=`[^\\[\\]\\.:\\/]`,uh=`((?:WC+[\\/:])*)`.replace(`WC`,lh),dh=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,lh),fh=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,lh),ph=RegExp(`^`+uh+`([^\\[\\]:\\/]+)?`+dh+fh+`$`),mh=[`material`,`materials`,`bones`,`map`],hh=[`__proto__`,`constructor`,`prototype`],gh=class{constructor(e,t,n){let r=n||_h.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},_h=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(ch,``)}static parseTrackName(e){let t=ph.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);mh.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){V(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(hh.includes(r)||hh.includes(n.objectIndex)||hh.includes(i)||hh.includes(a)){H(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){H(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){H(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){H(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){H(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){H(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){H(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){H(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){H(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){H(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){H(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){H(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_h.Composite=gh,_h.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},_h.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},_h.prototype.GetterByBindingType=[_h.prototype._getValue_direct,_h.prototype._getValue_array,_h.prototype._getValue_arrayElement,_h.prototype._getValue_toArray],_h.prototype.SetterByBindingTypeAndVersioning=[[_h.prototype._setValue_direct,_h.prototype._setValue_direct_setNeedsUpdate,_h.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_h.prototype._setValue_array,_h.prototype._setValue_array_setNeedsUpdate,_h.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_h.prototype._setValue_arrayElement,_h.prototype._setValue_arrayElement_setNeedsUpdate,_h.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_h.prototype._setValue_fromArray,_h.prototype._setValue_fromArray_setNeedsUpdate,_h.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var vh=new J,yh=class{constructor(e,t,n=0,r=1/0){this.ray=new ss(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new vr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):H(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return vh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(vh),this}intersectObject(e,t=!0,n=[]){return xh(e,this,n,t),n.sort(bh),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)xh(e[r],this,n,t);return n.sort(bh),n}};function bh(e,t){return e.distance-t.distance}function xh(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)xh(r[e],t,n,!0)}}var Sh=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=U(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(U(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});var Ch=class extends en{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function wh(e,t,n,r){let i=function(e){switch(e){case f:case p:return{byteLength:1,components:1};case h:case m:case y:return{byteLength:2,components:1};case b:case x:return{byteLength:2,components:4};case _:case g:case v:return{byteLength:4,components:1};case C:case w:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case T:return e*t;case k:case A:return e*t/i.components*i.byteLength;case te:case j:return e*t*2/i.components*i.byteLength;case E:return e*t*3/i.components*i.byteLength;case D:case M:return e*t*4/i.components*i.byteLength;case N:case ne:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case re:case ie:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ae:case I:return Math.max(e,16)*Math.max(t,8)/4;case P:case F:return Math.max(e,8)*Math.max(t,8)/2;case oe:case se:case le:case ue:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ce:case de:case fe:case pe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case me:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case he:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ge:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ve:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case be:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case we:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Te:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Ee:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case et:case tt:case nt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case rt:case it:return Math.ceil(e/4)*Math.ceil(t/4)*8;case at:case ot:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?V(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function Th(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Eh(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var Q={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},eg=class extends ar{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new wl(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new nu(5,5,5),i=new bf({name:`CubemapFromEquirect`,uniforms:pf(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Z(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=l),new oh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},tg=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new oh(1,10,null),this._boxMesh=new Z(new nu(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=ag(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ig(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ag(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ig(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ng(e,t,n){return new eg(e,{minFilter:d,generateMipmaps:t,type:y,colorSpace:B,depthBuffer:n})}function rg(e,t,n){return new bf({name:e,uniforms:t,vertexShader:Q.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function ig(e){return rg(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function ag(e){return rg(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var og=256,sg=256,cg=512,lg=class{constructor(e){this._cubeMapGenerator=new tg(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(ln(6/i),16),og),o=Math.min(2*a,sg),s=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ng(a,!1,!1),n.texture.minFilter=l);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=rg(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`));let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ln(n),sg),cg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ng(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},$={common:{diffuse:{value:new Y(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new q},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new q}},envmap:{envMap:{value:null},envMapRotation:{value:new q},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new q}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new q}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new q},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new q},normalScale:{value:new G(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new q},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new q}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new q}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new q}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Y(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Y(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0},uvTransform:{value:new q}},sprite:{diffuse:{value:new Y(0xffffff)},opacity:{value:1},center:{value:new G(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new q},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0}}},ug={basic:{uniforms:mf([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.fog]),vertexShader:Q.meshbasic_vert,fragmentShader:Q.meshbasic_frag},lambert:{uniforms:mf([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.fog,$.lights,{emissive:{value:new Y(0)},envMapIntensity:{value:1}}]),vertexShader:Q.meshlambert_vert,fragmentShader:Q.meshlambert_frag},phong:{uniforms:mf([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.fog,$.lights,{emissive:{value:new Y(0)},specular:{value:new Y(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Q.meshphong_vert,fragmentShader:Q.meshphong_frag},standard:{uniforms:mf([$.common,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.roughnessmap,$.metalnessmap,$.fog,$.lights,{emissive:{value:new Y(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Q.meshphysical_vert,fragmentShader:Q.meshphysical_frag},toon:{uniforms:mf([$.common,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.gradientmap,$.fog,$.lights,{emissive:{value:new Y(0)}}]),vertexShader:Q.meshtoon_vert,fragmentShader:Q.meshtoon_frag},matcap:{uniforms:mf([$.common,$.bumpmap,$.normalmap,$.displacementmap,$.fog,{matcap:{value:null}}]),vertexShader:Q.meshmatcap_vert,fragmentShader:Q.meshmatcap_frag},points:{uniforms:mf([$.points,$.fog]),vertexShader:Q.points_vert,fragmentShader:Q.points_frag},dashed:{uniforms:mf([$.common,$.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Q.linedashed_vert,fragmentShader:Q.linedashed_frag},depth:{uniforms:mf([$.common,$.displacementmap]),vertexShader:Q.depth_vert,fragmentShader:Q.depth_frag},normal:{uniforms:mf([$.common,$.bumpmap,$.normalmap,$.displacementmap,{opacity:{value:1}}]),vertexShader:Q.meshnormal_vert,fragmentShader:Q.meshnormal_frag},sprite:{uniforms:mf([$.sprite,$.fog]),vertexShader:Q.sprite_vert,fragmentShader:Q.sprite_frag},background:{uniforms:{uvTransform:{value:new q},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Q.background_vert,fragmentShader:Q.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new q}},vertexShader:Q.backgroundCube_vert,fragmentShader:Q.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Q.cube_vert,fragmentShader:Q.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Q.equirect_vert,fragmentShader:Q.equirect_frag},distance:{uniforms:mf([$.common,$.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Q.distance_vert,fragmentShader:Q.distance_frag},shadow:{uniforms:mf([$.lights,$.fog,{color:{value:new Y(0)},opacity:{value:1}}]),vertexShader:Q.shadow_vert,fragmentShader:Q.shadow_frag}};ug.physical={uniforms:mf([ug.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new q},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new q},clearcoatNormalScale:{value:new G(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new q},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new q},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new q},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new q},sheen:{value:0},sheenColor:{value:new Y(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new q},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new q},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new q},transmissionSamplerSize:{value:new G},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new q},attenuationDistance:{value:0},attenuationColor:{value:new Y(0)},specularColor:{value:new Y(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new q},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new q},anisotropyVector:{value:new G},anisotropyMap:{value:null},anisotropyMapTransform:{value:new q}}]),vertexShader:Q.meshphysical_vert,fragmentShader:Q.meshphysical_frag};var dg={r:0,b:0,g:0},fg=new J,pg=new q;pg.set(-1,0,0,0,1,0,0,0,1);function mg(e,t,n,r,i,a){let o=new Y(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new lg(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(dg,gf(e)),n.buffers.color.setClear(dg.r,dg.g,dg.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new Z(new nu(1,1,1),new bf({name:`BackgroundCubeMaterial`,uniforms:pf(ug.backgroundCube.uniforms),vertexShader:ug.backgroundCube.vertexShader,fragmentShader:ug.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(fg.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(pg),l.material.toneMapped=yn.getTransfer(i.colorSpace)!==ht,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Z(new lf(2,2),new bf({name:`BackgroundMaterial`,uniforms:pf(ug.background.uniforms),vertexShader:ug.background.vertexShader,fragmentShader:ug.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=yn.getTransfer(i.colorSpace)!==ht,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function hg(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function gg(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function _g(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(V(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&V(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&V(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function vg(e){let t=this,n=null,r=0,i=!1,a=!1,o=new wo,s=new q,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var yg=256,bg=3,xg=20,Sg=256,Cg=16,wg=3,Tg=new K,Eg=new Y,e_=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new tg(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Tg}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Eg));let h=new oh(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(yg,ln(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?yg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ng(e,!1,!1),n=Math.log2(e)-bg;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ng(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=rg(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Sg}u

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
	`),this._integrationMaterial=rg(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Cg}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Cg);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-wg)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Sg*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=rg(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${xg}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function t_(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new e_(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new e_(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new eg(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function n_(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Tt(`WebGLRenderer: `+e+` extension not supported.`),t}}}function r_(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?to:eo)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function i_(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function a_(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:H(`WebGLInfo: Unknown draw mode:`,r)}}}}function o_(e,t,n){let r=new WeakMap,i=new rr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new or(h,p,m,u);g.type=v,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function y(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}d={count:u,texture:g,size:new G(p,m)},r.set(o,d),o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function s_(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var c_={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function l_(e,t,n,r,i,a){let o=new ar(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new go;u.setAttribute(`position`,new X([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new X([0,2,0,0,2,0],2));let d=new xf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Z(u,d),p=new Tm(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,b=[],x=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<b.length;n++){let r=b[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){b=e,x=b.length>0&&b[0].isRenderPass===!0;let t=o.width,n=o.height;b.length>0&&s===null&&(s=new ar(t,n,{type:y,depthBuffer:!1,stencilBuffer:!1}),c=new ar(t,n,{type:y,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&b.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new El(t,n),a===!0&&(l.format=ee,l.type=S)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<b.length;e++){let i=b[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&b.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return x===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return x},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<b.length;t++){let a=b[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},yn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=c_[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var u_=new nr,d_=new El(1,1),f_=new eu(1),p_=new or,m_=new e,h_=new wl,g_=[],__=[],v_=new Float32Array(16),y_=new Float32Array(9),b_=new Float32Array(4);function x_(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=g_[i];if(a===void 0&&(a=new Float32Array(i),g_[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function S_(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function C_(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function w_(e,t){let n=__[t];n===void 0&&(n=new Int32Array(t),__[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function T_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function E_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(S_(n,t))return;e.uniform2fv(this.addr,t),C_(n,t)}}function e1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(S_(n,t))return;e.uniform3fv(this.addr,t),C_(n,t)}}function t1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(S_(n,t))return;e.uniform4fv(this.addr,t),C_(n,t)}}function n1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(S_(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),C_(n,t)}else{if(S_(n,r))return;b_.set(r),e.uniformMatrix2fv(this.addr,!1,b_),C_(n,r)}}function r1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(S_(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),C_(n,t)}else{if(S_(n,r))return;y_.set(r),e.uniformMatrix3fv(this.addr,!1,y_),C_(n,r)}}function i1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(S_(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),C_(n,t)}else{if(S_(n,r))return;v_.set(r),e.uniformMatrix4fv(this.addr,!1,v_),C_(n,r)}}function a1(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function o1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(S_(n,t))return;e.uniform2iv(this.addr,t),C_(n,t)}}function s1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(S_(n,t))return;e.uniform3iv(this.addr,t),C_(n,t)}}function c1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(S_(n,t))return;e.uniform4iv(this.addr,t),C_(n,t)}}function l1(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function u1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(S_(n,t))return;e.uniform2uiv(this.addr,t),C_(n,t)}}function d1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(S_(n,t))return;e.uniform3uiv(this.addr,t),C_(n,t)}}function f1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(S_(n,t))return;e.uniform4uiv(this.addr,t),C_(n,t)}}function p1(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function m1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?p1(d_):u_,n.setTexture2D(t||a,i)}function h1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||m_,i)}function g1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?p1(f_):h_,n.setTextureCube(t||a,i)}function _1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||p_,i)}function v1(e,t){e.uniform1fv(this.addr,t)}function y1(e,t){let n=x_(t,this.size,2);e.uniform2fv(this.addr,n)}function b1(e,t){let n=x_(t,this.size,3);e.uniform3fv(this.addr,n)}function x1(e,t){let n=x_(t,this.size,4);e.uniform4fv(this.addr,n)}function S1(e,t){let n=x_(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function C1(e,t){let n=x_(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function w1(e,t){let n=x_(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function T1(e,t){e.uniform1iv(this.addr,t)}function E1(e,t){e.uniform2iv(this.addr,t)}function e0(e,t){e.uniform3iv(this.addr,t)}function t0(e,t){e.uniform4iv(this.addr,t)}function n0(e,t){e.uniform1uiv(this.addr,t)}function r0(e,t){e.uniform2uiv(this.addr,t)}function i0(e,t){e.uniform3uiv(this.addr,t)}function a0(e,t){e.uniform4uiv(this.addr,t)}function o0(e,t,n){let r=this.cache,i=t.length,a=w_(n,i),o;S_(r,a)||(e.uniform1iv(this.addr,a),C_(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?p1(d_):u_;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function s0(e,t,n){let r=this.cache,i=t.length,a=w_(n,i);S_(r,a)||(e.uniform1iv(this.addr,a),C_(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||m_,a[e])}function c0(e,t,n){let r=this.cache,i=t.length,a=w_(n,i),o;S_(r,a)||(e.uniform1iv(this.addr,a),C_(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?p1(f_):h_;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function l0(e,t,n){let r=this.cache,i=t.length,a=w_(n,i);S_(r,a)||(e.uniform1iv(this.addr,a),C_(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||p_,a[e])}var u0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return T_;case 35664:return E_;case 35665:return e1;case 35666:return t1;case 35674:return n1;case 35675:return r1;case 35676:return i1;case 5124:case 35670:return a1;case 35667:case 35671:return o1;case 35668:case 35672:return s1;case 35669:case 35673:return c1;case 5125:return l1;case 36294:return u1;case 36295:return d1;case 36296:return f1;case 35678:case 36198:case 36298:case 36306:case 35682:return m1;case 35679:case 36299:case 36307:return h1;case 35680:case 36300:case 36308:case 36293:return g1;case 36289:case 36303:case 36311:case 36292:return _1}}(t.type)}},d0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return v1;case 35664:return y1;case 35665:return b1;case 35666:return x1;case 35674:return S1;case 35675:return C1;case 35676:return w1;case 5124:case 35670:return T1;case 35667:case 35671:return E1;case 35668:case 35672:return e0;case 35669:case 35673:return t0;case 5125:return n0;case 36294:return r0;case 36295:return i0;case 36296:return a0;case 35678:case 36198:case 36298:case 36306:case 35682:return o0;case 35679:case 36299:case 36307:return s0;case 35680:case 36300:case 36308:case 36293:return c0;case 36289:case 36303:case 36311:case 36292:return l0}}(t.type)}},f0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},p0=/(\w+)(\])?(\[|\.)?/g;function m0(e,t){e.seq.push(t),e.map[t.id]=t}function h0(e,t,n){let r=e.name,i=r.length;for(p0.lastIndex=0;;){let a=p0.exec(r),o=p0.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){m0(n,l===void 0?new u0(s,e,t):new d0(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new f0(s),m0(n,e)),n=e}}}var g0=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);h0(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function _0(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var v0=37297,y0=0,b0=new q;function x0(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var S0={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},C0=new K;function w0(e){return e!==``}function T0(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function E0(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ev=/^[ \t]*#include +<([\w\d./]+)>/gm;function tv(e){return e.replace(ev,nv)}function nv(e,t){let n=Q[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return tv(n)}var rv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function iv(e){return e.replace(rv,av)}function av(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function ov(e){let t=`precision ${e.precision} float;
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
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var sv={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},cv={302:`ENVMAP_MODE_REFRACTION`},lv={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function uv(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return sv[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:cv[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:lv[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(w0).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(w0).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(w0).join(`
`)).length>0&&(g+=`
`)):(h=[ov(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(w0).join(`
`),g=[ov(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Q.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=S0[t];return n===void 0?(V(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Q.colorspace_pars_fragment,function(e,t){let n=function(e){yn._getMatrix(b0,yn.workingColorSpace,e);let t=`mat3( ${b0.elements.map(e=>e.toFixed(4))} )`;switch(yn.getTransfer(e)){case mt:return[t,`LinearTransferOETF`];case ht:return[t,`sRGBTransferOETF`];default:return V(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(yn.getLuminanceCoefficients(C0),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${C0.x.toFixed(4)}, ${C0.y.toFixed(4)}, ${C0.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(w0).join(`
`)),o=tv(o),o=T0(o,n),o=E0(o,n),s=tv(s),s=T0(s,n),s=E0(s,n),o=iv(o),s=iv(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=_0(i,i.VERTEX_SHADER,v),x=_0(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=x0(i,b,`vertex`),n=x0(i,x,`fragment`);H(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):V(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new g0(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,v0)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=y0++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var dv=0,fv=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new pv(e),t.set(e,n)),n}},pv=class{constructor(e){this.id=dv++,this.code=e,this.usedTimes=0}};function mv(e,t,n,r,i,a){let o=new vr,s=new fv,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&V(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,ee,k;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=ug[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),ee=e.id,k=t.id}let A=e.getRenderTarget(),te=e.state.buffers.depth.getReversed(),j=m.isInstancedMesh===!0,M=m.isBatchedMesh===!0,N=!!i.map,ne=!!i.matcap,re=!!x,ie=re&&x.isPMREMTexture===!0,P=!!i.aoMap,ae=!!i.lightMap,F=!!i.bumpMap&&i.wireframe===!1,I=!!i.normalMap,oe=!!i.displacementMap,se=!!i.emissiveMap,ce=!!i.metalnessMap,le=!!i.roughnessMap,ue=i.anisotropy>0,de=i.clearcoat>0,fe=i.diffuseRoughness>0,pe=i.dispersion>0,me=i.retroreflectivity>0,he=i.iridescence>0,ge=i.sheen>0,_e=i.transmission>0,ve=ue&&!!i.anisotropyMap,ye=de&&!!i.clearcoatMap,be=de&&!!i.clearcoatNormalMap,xe=de&&!!i.clearcoatRoughnessMap,Se=fe&&!!i.diffuseRoughnessMap,Ce=he&&!!i.iridescenceMap,we=he&&!!i.iridescenceThicknessMap,Te=ge&&!!i.sheenColorMap,Ee=ge&&!!i.sheenRoughnessMap,et=!!i.specularMap,tt=!!i.specularColorMap,nt=!!i.specularIntensityMap,rt=_e&&!!i.transmissionMap,it=_e&&!!i.thicknessMap,at=!!i.gradientMap,ot=!!i.alphaMap,st=i.alphaTest>0,ct=!!i.alphaHash,L=!!i.extensions,lt=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(lt=e.toneMapping);let ut=ie?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,dt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:ee,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:M,batchingColor:M&&m._colorsTexture!==null,instancing:j,instancingColor:j&&m.instanceColor!==null,instancingMorph:j&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:yn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:N,matcap:ne,envMap:re,envMapMode:re&&x.mapping,envMapPMREM:ie,envMapMaxLod:ie?ut.length-1:null,envMapSize:ie?ut[0].width:null,aoMap:P,lightMap:ae,bumpMap:F,normalMap:I,displacementMap:oe,emissiveMap:se,normalMapObjectSpace:I&&i.normalMapType===1,normalMapTangentSpace:I&&i.normalMapType===0,packedNormalMap:I&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ce,roughnessMap:le,anisotropy:ue,anisotropyMap:ve,clearcoat:de,clearcoatMap:ye,clearcoatNormalMap:be,clearcoatRoughnessMap:xe,diffuseRoughness:fe,diffuseRoughnessMap:Se,dispersion:pe,retroreflection:me,iridescence:he,iridescenceMap:Ce,iridescenceThicknessMap:we,sheen:ge,sheenColorMap:Te,sheenRoughnessMap:Ee,specularMap:et,specularColorMap:tt,specularIntensityMap:nt,transmission:_e,transmissionMap:rt,thicknessMap:it,gradientMap:at,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ot,alphaTest:st,alphaHash:ct,combine:i.combine,mapUv:N&&p(i.map.channel),aoMapUv:P&&p(i.aoMap.channel),lightMapUv:ae&&p(i.lightMap.channel),bumpMapUv:F&&p(i.bumpMap.channel),normalMapUv:I&&p(i.normalMap.channel),displacementMapUv:oe&&p(i.displacementMap.channel),emissiveMapUv:se&&p(i.emissiveMap.channel),metalnessMapUv:ce&&p(i.metalnessMap.channel),roughnessMapUv:le&&p(i.roughnessMap.channel),anisotropyMapUv:ve&&p(i.anisotropyMap.channel),clearcoatMapUv:ye&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:be&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Se&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ce&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:we&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&p(i.sheenRoughnessMap.channel),specularMapUv:et&&p(i.specularMap.channel),specularColorMapUv:tt&&p(i.specularColorMap.channel),specularIntensityMapUv:nt&&p(i.specularIntensityMap.channel),transmissionMapUv:rt&&p(i.transmissionMap.channel),thicknessMapUv:it&&p(i.thicknessMap.channel),alphaMapUv:ot&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(I||ue),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(N||ot),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&I===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:te,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:lt,decodeVideoTexture:N&&i.map.isVideoTexture===!0&&yn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:se&&i.emissiveMap.isVideoTexture===!0&&yn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:L&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(L&&i.extensions.multiDraw===!0||M)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return dt.vertexUv1s=c.has(1),dt.vertexUv2s=c.has(2),dt.vertexUv3s=c.has(3),c.clear(),dt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=ug[t];n=_f.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new uv(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function hv(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function gv(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function _v(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function vv(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||gv),r.length>1&&r.sort(t||_v),i.length>1&&i.sort(t||_v)}}}function yv(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new vv,e.set(t,[i])):n>=r.length?(i=new vv,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function bv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new K,color:new Y};break;case`SpotLight`:n={position:new K,direction:new K,color:new Y,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new K,color:new Y,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new K,skyColor:new Y,groundColor:new Y};break;case`RectAreaLight`:n={color:new Y,position:new K,halfWidth:new K,halfHeight:new K}}return e[t.id]=n,n}}}var xv=0;function Sv(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Cv(e){let t=new bv,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new G};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new G,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new K,a=new J,o=new J;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(Sv);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=$.LTC_FLOAT_1,r.rectAreaLTC2=$.LTC_FLOAT_2):(r.rectAreaLTC1=$.LTC_HALF_1,r.rectAreaLTC2=$.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=xv++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function wv(e){let t=new Cv(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function Tv(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new wv(e),t.set(n,[a])):r>=i.length?(a=new wv(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var Ev=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ey=`uniform sampler2D shadow_pass;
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
}`,ty=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],ny=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],ry=new J,iy=new K,ay=new K;function oy(e,t,n){let r=new el,i=new G,a=new G,s=new rr,c=new Tf,u=new Ef,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new bf({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new G},radius:{value:4}},vertexShader:Ev,fragmentShader:ey}),h=m.clone();h.defines.HORIZONTAL_PASS=1;let g=new go;g.setAttribute(`position`,new Ea(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Z(g,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,c){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(V(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let h=S!==this.type;h&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){V(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;i.copy(p.mapSize);let g=p.getFrameExtents();i.multiply(g),a.copy(p.mapSize),(i.x>f||i.y>f)&&(i.x>f&&(a.x=Math.floor(f/g.x),i.x=a.x*g.x,p.mapSize.x=a.x),i.y>f&&(a.y=Math.floor(f/g.y),i.y=a.y*g.y,p.mapSize.y=a.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||h===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){V(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new ar(i.x,i.y,{format:te,type:y,minFilter:l,magFilter:l,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new El(i.x,i.y,v),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=O,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=o,p.map.depthTexture.magFilter=o}else d.isPointLight?(p.map=new eg(i.x),p.map.depthTexture=new eu(i.x,_)):(p.map=new ar(i.x,i.y),p.map.depthTexture=new El(i.x,i.y,_)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=O,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=l,p.map.depthTexture.magFilter=l):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=o,p.map.depthTexture.magFilter=o);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==i.x||p.map.height!==i.y)&&p.map.setSize(i.x,i.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,c);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:c.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),iy.setFromMatrixPosition(d.matrixWorld),e.position.copy(iy),ay.copy(e.position),ay.add(ty[t]),e.up.copy(ny[t]),e.lookAt(ay),e.updateMatrixWorld(),n.makeTranslation(-iy.x,-iy.y,-iy.z),ry.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(ry,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);s.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),m.viewport(s)}r=p.getFrustum(t),T(n,c,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,c),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let a=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,h.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,h.needsUpdate=!0),n.mapPass===null?n.mapPass=new ar(i.x,i.y,{format:te,type:y}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,m,b,null),h.uniforms.shadow_pass.value=n.mapPass.texture,h.uniforms.resolution.value.set(n.map.width,n.map.height),h.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,h,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function sy(e,t){let n=new function(){let t=!1,n=new rr,r=null,i=new rr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?F(e.DEPTH_TEST):I(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Et[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?F(e.STENCIL_TEST):I(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new Y(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,A=0,te=e.getParameter(e.VERSION);te.indexOf(`WebGL`)===-1?te.indexOf(`OpenGL ES`)!==-1&&(A=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),k=A>=2):(A=parseFloat(/^WebGL (\d)/.exec(te)[1]),k=A>=1);let j=null,M={},N=e.getParameter(e.SCISSOR_BOX),ne=e.getParameter(e.VIEWPORT),re=new rr().fromArray(N),ie=new rr().fromArray(ne);function P(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ae={};ae[e.TEXTURE_2D]=P(e.TEXTURE_2D,e.TEXTURE_2D,1),ae[e.TEXTURE_CUBE_MAP]=P(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[e.TEXTURE_2D_ARRAY]=P(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ae[e.TEXTURE_3D]=P(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),F(e.DEPTH_TEST),r.setFunc(3),le(!1),ue(1),F(e.CULL_FACE),ce(0);function F(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function I(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let oe={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};oe[103]=e.MIN,oe[104]=e.MAX;let se={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ce(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(I(e.BLEND),p=!1);else if(p===!1&&(F(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:H(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:H(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:H(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:H(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(oe[n],oe[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(se[r],se[i],se[o],se[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function le(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function ue(t){t===0?I(e.CULL_FACE):(F(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function de(t,n,i){t?(F(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):I(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:F,disable:I,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ce,setMaterial:function(t,a){t.side===2?I(e.CULL_FACE):F(e.CULL_FACE);let o=t.side===1;a&&(o=!o),le(o),t.blending===1&&t.transparent===!1?ce(0):ce(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),de(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?F(e.SAMPLE_ALPHA_TO_COVERAGE):I(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:le,setCullFace:ue,setLineWidth:function(t){t!==E&&(k&&e.lineWidth(t),E=t)},setPolygonOffset:de,setScissorTest:function(t){t?F(e.SCISSOR_TEST):I(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+ee-1),j!==t&&(e.activeTexture(t),j=t)},bindTexture:function(t,n,r){r===void 0&&(r=j===null?e.TEXTURE0+ee-1:j);let i=M[r];i===void 0&&(i={type:void 0,texture:void 0},M[r]=i),(i.type!==t||i.texture!==n)&&(j!==r&&(e.activeTexture(r),j=r),e.bindTexture(t,n||ae[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=M[j];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},scissor:function(t){re.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),re.copy(t))},viewport:function(t){ie.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ie.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},j=null,M={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new Y(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,re.set(0,0,e.canvas.width,e.canvas.height),ie.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function cy(e,t,n,r,f,p,m){let h=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,g=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),_=new G,v=new WeakMap,y=new Set,b,x=new WeakMap,S=new Set,C=new FinalizationRegistry(e=>S.delete(e)),w=!1;try{w=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function T(e,t){return w?new OffscreenCanvas(e,t):xt(`canvas`)}function E(e,t,n){let r=1,i=Se(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);b===void 0&&(b=T(n,a));let o=t?T(n,a):b;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),V(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&V(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function D(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function O(t){e.generateMipmap(t)}function k(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function A(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];V(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||V(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?mt:yn.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function te(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,V(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function j(e,t){return D(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function M(e){let t=new WeakRef(e);r.get(e).__ref=t,S.add(t),C.register(e,t,t)}function N(e){let t=r.get(e).__ref;t!==void 0&&(S.delete(t),C.unregister(t))}function ne(e){ie(e.target)}function re(e){P(e.target)}function ie(e){e.removeEventListener(`dispose`,ne),N(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=x.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ae(e),Object.keys(i).length===0&&x.delete(n)}r.remove(e)}(e),e.isVideoTexture&&v.delete(e),e.isHTMLTexture&&y.delete(e)}function P(t){t.removeEventListener(`dispose`,re),N(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ie(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),m.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function ae(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=x.get(i);delete a[n.__cacheKey],m.memory.textures--}let F=0;function I(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=m.render.frame;v.get(e)!==t&&(v.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)V(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)V(`WebGLRenderer: Texture marked for update but image is incomplete`);else{pe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function oe(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?function(t,i,a){if(i.image.length!==6)return;let o=de(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=yn.getPrimaries(yn.workingColorSpace),r=i.colorSpace===``?null:yn.getPrimaries(i.colorSpace),l=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,l);let u=i.isCompressedTexture||i.image[0].isCompressedTexture,d=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!u&&!d?m[e]=E(i.image[e],!0,f.maxCubemapSize):m[e]=d?i.image[e].image:i.image[e],m[e]=xe(i,m[e]);let h=m[0],g=p.convert(i.format,i.colorSpace),_=p.convert(i.type),v=A(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=j(i,h),C;if(ue(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(v=te(i.format===ee,i.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(u){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let a=C[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(C=i.mipmaps,y&&b){C.length>0&&S++;let t=Se(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(d){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}D(i)&&i.mipmapsAutoUpdate===!0&&O(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let se={[lc]:e.REPEAT,[i]:e.CLAMP_TO_EDGE,[a]:e.MIRRORED_REPEAT},ce={[o]:e.NEAREST,[s]:e.NEAREST_MIPMAP_NEAREST,[c]:e.NEAREST_MIPMAP_LINEAR,[l]:e.LINEAR,[u]:e.LINEAR_MIPMAP_NEAREST,[d]:e.LINEAR_MIPMAP_LINEAR},le={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ue(n,i){let a=i.magFilter,c=i.minFilter;if(i.type===1015&&i.format!==1026&&i.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((a!==1003||c!==1003&&c!==1004)&&Tt(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),a=o,c=c!==1003&&c!==1006&&i.mipmaps.length>0?s:o),e.texParameteri(n,e.TEXTURE_WRAP_S,se[i.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,se[i.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,se[i.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ce[a]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ce[c]),i.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,le[i.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(i.magFilter===1003||i.minFilter!==1005&&i.minFilter!==1008||i.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(i.anisotropy>1||r.get(i).__currentAnisotropy){let a=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,a.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(i.anisotropy,f.getMaxAnisotropy())),r.get(i).__currentAnisotropy=i.anisotropy}}}function de(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,ne),M(n));let i=n.source,a=x.get(i);a===void 0&&(a={},x.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},m.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ae(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function fe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function pe(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=de(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let l=r.get(c);if(c.version!==l.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=yn.getPrimaries(yn.workingColorSpace),r=i.colorSpace===``?null:yn.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let r=E(i.image,!1,f.maxTextureSize);r=xe(i,r);let u=p.convert(i.format,i.colorSpace),d=p.convert(i.type),m=A(i.internalFormat,u,d,i.normalized,i.colorSpace,i.isVideoTexture);ue(o,i);let h,g=i.mipmaps,_=i.isVideoTexture!==!0,v=l.__version===void 0||s===!0,b=c.dataReady,x=j(i,r);if(i.isDepthTexture)m=te(i.format===ee,i.type),v&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,u,d,null));else if(i.isDataTexture){if(g.length>0){_&&v&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],_?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,u,d,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,u,d,h.data);i.generateMipmaps=!1}else _?(v&&n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height),b&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=fe(n.start,r.width,4),c=fe(t.start,r.width,4);n.start<=i+1&&a===c&&fe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(i,r,u,d)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,u,d,r.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){_&&v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,g[0].width,g[0].height,r.depth);for(let t=0,a=g.length;t<a;t++)if(h=g[t],i.format!==1023){if(u!==null){if(_){if(b){if(i.layerUpdates.size>0){let r=wh(h.width,h.height,i.format,i.type);for(let a of i.layerUpdates){let i=h.data.subarray(a*r/h.data.BYTES_PER_ELEMENT,(a+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,h.width,h.height,1,u,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,u,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,h.data,0,0)}else V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,u,d,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,u,d,h.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{_&&v&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],i.format===1023?_?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,u,d,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,u,d,h.data):u===null?V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,u,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(i.isDataArrayTexture){if(_){if(v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,r.width,r.height,r.depth),b){if(i.layerUpdates.size>0){let t=wh(r.width,r.height,i.format,i.type);for(let a of i.layerUpdates){let i=r.data.subarray(a*t/r.data.BYTES_PER_ELEMENT,(a+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,r.width,r.height,1,u,d,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,u,d,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,u,d,r.data)}else if(i.isData3DTexture)_?(v&&n.texStorage3D(e.TEXTURE_3D,x,m,r.width,r.height,r.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,u,d,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,u,d,r.data);else if(i.isFramebufferTexture){if(v){if(_)n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,u,d,null),t>>=1,i>>=1}}}else if(i.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let a=e.canvas,o;if(a.getAttribute(`content`)!==`drawable`&&a.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==a){a.appendChild(r),y.add(i),a.onpaint=e=>{let t=e.changedElements;for(let e of y)t.includes(e.image)&&(e.needsUpdate=!0)},a.requestPaint();return}try{o=a.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;a.requestPaint();return}let s=Math.ceil(o.width),c=Math.ceil(o.height);if(s===0||c===0)return;(v||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&v){let t=Se(g[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,r=g.length;t<r;t++)h=g[t],_?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,u,d,h):n.texImage2D(e.TEXTURE_2D,t,m,u,d,h);i.generateMipmaps=!1}else if(_){if(v){let t=Se(r);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,u,d,r)}else n.texImage2D(e.TEXTURE_2D,0,m,u,d,r);D(i)&&i.mipmapsAutoUpdate===!0&&O(o),l.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function me(t,i,a,o,s,c){let l=p.convert(a.format,a.colorSpace),u=p.convert(a.type),d=A(a.internalFormat,l,u,a.normalized,a.colorSpace),f=r.get(i),m=r.get(a);if(m.__renderTarget=i,!f.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,d,t,r,i.depth,0,l,u,null):n.texImage2D(s,c,d,t,r,0,l,u,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),be(i)?h.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,m.__webglTexture,0,ye(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,m.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function he(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=te(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;be(n)?h.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ye(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ye(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=p.convert(a.format,a.colorSpace),s=p.convert(a.type),c=A(a.internalFormat,o,s,a.normalized,a.colorSpace);be(n)?h.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ye(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ye(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ge(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?oe(i.depthTexture,0):I(i.depthTexture,0);let l=s.__webglTexture,u=ye(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,f=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)be(i)?h.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else if(i.depthTexture.format===1027)be(i)?h.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function _e(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ge(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ge(i.__webglFramebuffer[0],t,0):ge(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),he(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),he(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ve=[];function ye(e){return Math.min(f.maxSamples,e.samples)}function be(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function xe(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(yn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&V(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):H(`WebGLTextures: Unsupported texture color space:`,n)),t}function Se(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(_.width=e.naturalWidth||e.width,_.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(_.width=e.displayWidth,_.height=e.displayHeight):(_.width=e.width,_.height=e.height),_}this.allocateTextureUnit=function(){let e=F;return e>=f.maxTextures&&V(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+f.maxTextures),F+=1,e},this.resetTextureUnits=function(){F=0},this.getTextureUnits=function(){return F},this.setTextureUnits=function(e){F=e},this.setTexture2D=I,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?pe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?pe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=oe,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&me(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&_e(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,re),M(t);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,m.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),m.memory.textures++)}if(t.samples>0&&be(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=p.convert(r.format,r.colorSpace),o=p.convert(r.type),c=A(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=ye(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),he(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),ue(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)me(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else me(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);D(i)?O(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),ue(l,o),me(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),D(o)&&O(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),ue(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)me(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else me(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);D(i)?O(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&_e(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(D(a)&&a.mipmapsAutoUpdate===!0){let t=k(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),O(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(be(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),g===!0&&(ve.length=0,ve.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ve.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ve))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&g){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=me,this.useMultisampledRTT=be,this.dispose=function(){for(let e of S){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?P(t):ie(t))}S.clear(),y.clear()}}function ly(e,t){return{convert:function(n,r=``){let i,a=yn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var uy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,dy=`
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

}`,fy=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new tu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new bf({vertexShader:uy,fragmentShader:dy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Z(new lf(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},py=class extends en{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,p=null,m=null,h=typeof XRWebGLBinding<`u`,g=new fy,v={},y=t.getContextAttributes(),b=null,x=null,C=[],w=[],T=new G,E=null,k=null,A=new bm;A.viewport=new rr;let te=new bm;te.viewport=new rr;let j=[A,te],M=new sh,N=null,ne=null;function re(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ie(){r.removeEventListener(`select`,re),r.removeEventListener(`selectstart`,re),r.removeEventListener(`selectend`,re),r.removeEventListener(`squeeze`,re),r.removeEventListener(`squeezestart`,re),r.removeEventListener(`squeezeend`,re),r.removeEventListener(`end`,ie),r.removeEventListener(`inputsourceschange`,P);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}N=null,ne=null,g.reset();for(let e in v)delete v[e];if(e.setRenderTarget(b),p=null,d=null,u=null,r=null,x=null,I.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(T.width,T.height,!1),k!==null){let e=k.camera;e.fov=k.fov,e.zoom=k.zoom,e.updateProjectionMatrix(),k=null}n.dispatchEvent({type:`sessionend`})}function P(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function ae(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new fi,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new fi,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new fi,C[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&V(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&V(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?p:d},this.getBinding=function(){return u===null&&h&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(b=e.getRenderTarget(),r.addEventListener(`select`,re),r.addEventListener(`selectstart`,re),r.addEventListener(`selectend`,re),r.addEventListener(`squeeze`,re),r.addEventListener(`squeezestart`,re),r.addEventListener(`squeezeend`,re),r.addEventListener(`end`,ie),r.addEventListener(`inputsourceschange`,P),y.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(T),h&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?ee:O,a=y.stencil?S:_);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new ar(d.textureWidth,d.textureHeight,{format:D,type:f,depthTexture:new El(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new ar(p.framebufferWidth,p.framebufferHeight,{format:D,type:f,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),I.setContext(r),I.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;g.texture!==null&&(g.depthNear>0&&(t=g.depthNear),g.depthFar>0&&(n=g.depthFar)),M.near=te.near=A.near=t,M.far=te.far=A.far=n,(N!==M.near||ne!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),N=M.near,ne=M.far),M.layers.mask=e.layers.mask|6,A.layers.mask=M.layers.mask&-5,te.layers.mask=M.layers.mask&-3;let i=e.parent,a=M.cameras;ae(M,i);for(let e=0;e<a.length;e++)ae(a[e],i);M.projectionMatrix.copy(A.projectionMatrix),M.projectionMatrixInverse.copy(A.projectionMatrixInverse),k===null&&e.isPerspectiveCamera&&(k={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=an*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,M,i)},this.getCamera=function(){return M},this.getFoveation=function(){if(d!==null||p!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(M)},this.getCameraTexture=function(e){return v[e]};let F=null,I=new Th;I.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let i=!1;t.length!==M.cameras.length&&(M.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(x,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(x))}let o=j[n];o===void 0&&(o=new bm,o.layers.enable(n),o.viewport=new rr,j[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),i===!0&&M.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&h){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&g.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&h){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new tu,v[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}F&&F(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){F=e},this.dispose=function(){}}},my=new J,hy=new q;hy.set(-1,0,0,0,1,0,0,0,1);function gy(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(my.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(hy),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,gf(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function _y(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?V(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):V(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var vy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),yy=null,by=class{constructor(e={}){let{canvas:t=function(){let e=xt(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:a=!1,alpha:o=!1,antialias:s=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:u=!1,powerPreference:p=`default`,failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:g=!1,outputBufferType:v=f}=e;this.isWebGLRenderer=!0;let C;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);C=n.getContextAttributes().alpha}else C=o;let w=v,T=new Set([M,j,A]),E=new Set([f,_,h,S,b,x]),D=new Uint32Array(4),O=new Int32Array(4),ee={textures:[],min:[],max:[],resolution:[],intensity:[]},k=null,N=null,ne=[],re=[],ie=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,ae=!1,F=null,I=null,oe=null,se=null;this._outputColorSpace=pt;let ce=0,le=0,ue=null,de=-1,fe=null,pe=new rr,me=new rr,he=null,ge=new Y(0),_e=0,ve=t.width,ye=t.height,be=1,xe=null,Se=null,Ce=new rr(0,0,ve,ye),we=new rr(0,0,ve,ye),Te=!1,Ee=new el,et=new nl,tt=!1,nt=!1,rt=new J,it=new K,at=new rr,ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},st=!1;function ct(){return ue===null?be:1}let L=n;function lt(e,n){return t.getContext(e,n)}let ut,dt,R,ft,z,B,mt,ht,gt,_t,vt,yt,St,wt,Tt,Et,en,tn,nn,rn,an,on,U;try{let e={alpha:!0,depth:r,stencil:a,antialias:s,premultipliedAlpha:c,preserveDrawingBuffer:u,powerPreference:p,failIfMajorPerformanceCaveat:m};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,ln,!1),t.addEventListener(`webglcontextrestored`,un,!1),t.addEventListener(`webglcontextcreationerror`,dn,!1),L===null){let t=`webgl2`;if((L=lt(t,e))===null)throw lt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}sn()}catch(e){throw t.removeEventListener(`webglcontextlost`,ln,!1),t.removeEventListener(`webglcontextrestored`,un,!1),t.removeEventListener(`webglcontextcreationerror`,dn,!1),H(`WebGLRenderer: `+e.message),e}function sn(){ut=new n_(L),ut.init(),an=new ly(L,ut),dt=new _g(L,ut,e,an),R=new sy(L,ut),dt.reversedDepthBuffer&&g&&R.buffers.depth.setReversed(!0),I=L.createFramebuffer(),oe=L.createFramebuffer(),se=L.createFramebuffer(),ft=new a_(L),z=new hv,B=new cy(L,ut,R,z,dt,an,ft),mt=new t_(P),ht=new Eh(L),on=new hg(L,ht),gt=new r_(L,ht,ft,on),_t=new s_(L,gt,ht,on,ft),tn=new o_(L,dt,B),Tt=new vg(z),vt=new mv(P,mt,ut,dt,on,Tt),yt=new gy(P,z),St=new yv,wt=new Tv(ut),en=new mg(P,mt,R,_t,C,c),Et=new oy(P,_t,dt),U=new _y(L,ft,dt,R),nn=new gg(L,ut,ft),rn=new i_(L,ut,ft),ft.programs=vt.programs,P.capabilities=dt,P.extensions=ut,P.properties=z,P.renderLists=St,P.shadowMap=Et,P.state=R,P.info=ft}w!==1009&&(ie=new l_(w,t.width,t.height,s,r,a));let cn=new py(P,L);function ln(e){e.preventDefault(),Ct(`WebGLRenderer: Context Lost.`),ae=!0}function un(){Ct(`WebGLRenderer: Context Restored.`),ae=!1;let e=ft.autoReset,t=Et.enabled,n=Et.autoUpdate,r=Et.needsUpdate,i=Et.type;sn(),ft.autoReset=e,Et.enabled=t,Et.autoUpdate=n,Et.needsUpdate=r,Et.type=i}function dn(e){H(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function fn(e){let t=e.target;t.removeEventListener(`dispose`,fn),function(e){(function(e){let t=z.get(e).programs;t!==void 0&&(t.forEach(function(e){vt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&vt.releaseShaderCache(e)})(e),z.remove(e)}(t)}function W(e,t,n,r){F!==null&&e.isNodeMaterial&&F.setObject(r,e),tt===!0&&Tt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Sn(e,t,r),e.side=0,e.needsUpdate=!0,Sn(e,t,r),e.side=2):Sn(e,t,r)}this.xr=cn,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let e=ut.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ut.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return be},this.setPixelRatio=function(e){e!==void 0&&e!==be&&(be=e,this.setSize(ve,ye,!1))},this.getSize=function(e){return e.set(ve,ye)},this.setSize=function(e,n,r=!0){cn.isPresenting?V(`WebGLRenderer: Can't change size while VR device is presenting.`):(ve=e,ye=n,t.width=Math.floor(e*be),t.height=Math.floor(n*be),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ie!==null&&ie.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ve*be,ye*be).floor()},this.setDrawingBufferSize=function(e,n,r){ve=e,ye=n,be=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),ie!==null&&ie.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(w===1009)H(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){V(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ie.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(pe)},this.getViewport=function(e){return e.copy(Ce)},this.setViewport=function(e,t,n,r){e.isVector4?Ce.set(e.x,e.y,e.z,e.w):Ce.set(e,t,n,r),R.viewport(pe.copy(Ce).multiplyScalar(ct()).round())},this.getScissor=function(e){return e.copy(we)},this.setScissor=function(e,t,n,r){e.isVector4?we.set(e.x,e.y,e.z,e.w):we.set(e,t,n,r),R.scissor(me.copy(we).multiplyScalar(ct()).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(e){R.setScissorTest(Te=e)},this.setOpaqueSort=function(e){xe=e},this.setTransparentSort=function(e){Se=e},this.getClearColor=function(e){return e.copy(en.getClearColor())},this.setClearColor=function(){en.setClearColor(...arguments)},this.getClearAlpha=function(){return en.getClearAlpha()},this.setClearAlpha=function(){en.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(ue!==null){let t=ue.texture.format;e=T.has(t)}if(e){let e=ue.texture.type,t=E.has(e),n=en.getClearColor(),r=en.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(D[0]=i,D[1]=a,D[2]=o,D[3]=r,L.clearBufferuiv(L.COLOR,0,D)):(O[0]=i,O[1]=a,O[2]=o,O[3]=r,L.clearBufferiv(L.COLOR,0,O))}else r|=L.COLOR_BUFFER_BIT}t&&(r|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&L.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),F=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ln,!1),t.removeEventListener(`webglcontextrestored`,un,!1),t.removeEventListener(`webglcontextcreationerror`,dn,!1),ie!==null&&ie.dispose(),en.dispose(),St.dispose(),wt.dispose(),B.dispose(),z.dispose(),mt.dispose(),_t.dispose(),gt.dispose(),on.dispose(),U.dispose(),vt.dispose(),cn.dispose(),cn.removeEventListener(`sessionstart`,pn),cn.removeEventListener(`sessionend`,mn),hn.stop()},this.renderBufferDirect=function(e,t,n,r,a,o){t===null&&(t=ot);let s=a.isMesh&&a.matrixWorld.determinantAffine()<0,c=function(e,t,n,r,a){t.isScene!==!0&&(t=ot),B.resetTextureUnits();let o=t.fog,s=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=ue===null?P.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:yn.workingColorSpace,u=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,d=mt.get(r.envMap||s,u),f=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,p=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),m=!!n.morphAttributes.position,h=!!n.morphAttributes.normal,g=!!n.morphAttributes.color,_=0;r.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(_=P.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,b=v===void 0?0:v.length,x=z.get(r),S=N.state.lights;if(tt===!0&&(nt===!0||e!==fe)){let t=e===fe&&r.id===de;Tt.setState(r,e,t)}let C=!1,w=!1;r.version===x.__version?x.needsLights&&x.lightsStateVersion!==S.state.version||a.isBatchedMesh&&x.batching===!1||!a.isBatchedMesh&&x.batching===!0||a.isBatchedMesh&&x.batchingColor===!0&&a._colorsTexture===null||a.isBatchedMesh&&x.batchingColor===!1&&a._colorsTexture!==null||a.isInstancedMesh&&x.instancing===!1||!a.isInstancedMesh&&x.instancing===!0||a.isSkinnedMesh&&x.skinning===!1||!a.isSkinnedMesh&&x.skinning===!0||a.isInstancedMesh&&x.instancingColor===!0&&a.instanceColor===null||a.isInstancedMesh&&x.instancingColor===!1&&a.instanceColor!==null||a.isInstancedMesh&&x.instancingMorph===!0&&a.morphTexture===null||a.isInstancedMesh&&x.instancingMorph===!1&&a.morphTexture!==null?C=!0:x.envMap===d?r.fog===!0&&x.fog!==o||x.numClippingPlanes!==void 0&&(x.numClippingPlanes!==Tt.numPlanes||x.numIntersection!==Tt.numIntersection)?C=!0:x.vertexAlphas===f&&x.vertexTangents===p&&x.morphTargets===m&&x.morphNormals===h&&x.morphColors===g&&x.morphTargetsCount===b&&x.numLightProbeGrids===xn(N.state.lightProbeGridArray)?(x.outputColorSpace!==c||x.toneMapping!==_)&&(w=!0):C=!0:C=!0:(C=!0,x.__version=r.version);let T=x.currentProgram;(C===!0||w===!0)&&(T=w===!0?function(e,t,n,r,i){let a=z.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Sn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,a,c,_):Sn(r,t,a),F&&r.isNodeMaterial&&F.onUpdateProgram(r,T,x));let E=!1,D=!1,O=!1,k=T.getUniforms(),A=x.uniforms;if(R.useProgram(T.program)&&(O=D=E=!0),r.id!==de&&(de=r.id,D=!0),E||fe!==e){R.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),k.setValue(L,`projectionMatrix`,e.projectionMatrix),k.setValue(L,`viewMatrix`,e.matrixWorldInverse);let t=k.map.cameraPosition;t!==void 0&&t.setValue(L,it.setFromMatrixPosition(e.matrixWorld)),dt.logarithmicDepthBuffer&&k.setValue(L,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&k.setValue(L,`isOrthographic`,e.isOrthographicCamera===!0),fe!==e&&(fe=e,O=D=!0)}if(x.needsLights&&(S.state.sunShadowMap.length>0&&k.setValue(L,`sunShadowMap`,S.state.sunShadowMap,B),S.state.directionalShadowMap.length>0&&k.setValue(L,`directionalShadowMap`,S.state.directionalShadowMap,B),S.state.spotShadowMap.length>0&&k.setValue(L,`spotShadowMap`,S.state.spotShadowMap,B),S.state.pointShadowMap.length>0&&k.setValue(L,`pointShadowMap`,S.state.pointShadowMap,B)),a.isSkinnedMesh){k.setOptional(L,a,`bindMatrix`),k.setOptional(L,a,`bindMatrixInverse`);let e=a.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),k.setValue(L,`boneTexture`,e.boneTexture,B))}a.isBatchedMesh&&(k.setOptional(L,a,`batchingTexture`),k.setValue(L,`batchingTexture`,a._matricesTexture,B),k.setOptional(L,a,`batchingIdTexture`),k.setValue(L,`batchingIdTexture`,a._indirectTexture,B),k.setOptional(L,a,`batchingColorTexture`),a._colorsTexture!==null&&k.setValue(L,`batchingColorTexture`,a._colorsTexture,B));let j=n.morphAttributes;if((j.position!==void 0||j.normal!==void 0||j.color!==void 0)&&tn.update(a,n,T),(D||x.receiveShadow!==a.receiveShadow)&&(x.receiveShadow=a.receiveShadow,k.setValue(L,`receiveShadow`,a.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(A.envMapIntensity.value=t.environmentIntensity),A.dfgLUT!==void 0&&(A.dfgLUT.value=(yy===null&&(yy=new dc(vy,16,16,te,y),yy.name=`DFG_LUT`,yy.minFilter=l,yy.magFilter=l,yy.wrapS=i,yy.wrapT=i,yy.generateMipmaps=!1,yy.needsUpdate=!0),yy)),D){if(k.setValue(L,`toneMappingExposure`,P.toneMappingExposure),x.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(A,O),o&&r.fog===!0&&yt.refreshFogUniforms(A,o),yt.refreshMaterialUniforms(A,r,be,ye,N.state.transmissionRenderTarget[e.id]),x.needsLights&&x.numLightProbeGrids>0){let e=ee,t=0;for(let n of N.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;A.probesSH.value=e.textures,A.probesMin.value=e.min,A.probesMax.value=e.max,A.probesResolution.value=e.resolution,A.probesIntensity.value=e.intensity}g0.upload(L,Cn(x),A,B)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(g0.upload(L,Cn(x),A,B),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&k.setValue(L,`center`,a.center),k.setValue(L,`modelViewMatrix`,a.modelViewMatrix),k.setValue(L,`normalMatrix`,a.normalMatrix),k.setValue(L,`modelMatrix`,a.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];U.update(n,T),U.bind(n,T)}}return T}(e,t,n,r,a);R.setMaterial(r,s);let u=n.index,d=1;if(r.wireframe===!0){if((u=gt.getWireframeAttribute(n))===void 0)return;d=2}let f=n.drawRange,p=n.attributes.position,m=f.start*d,h=(f.start+f.count)*d;o!==null&&(m=Math.max(m,o.start*d),h=Math.min(h,(o.start+o.count)*d)),u===null?p!=null&&(m=Math.max(m,0),h=Math.min(h,p.count)):(m=Math.max(m,0),h=Math.min(h,u.count));let g=h-m;if(g<0||g===1/0)return;on.setup(a,r,c,n,u);let _,v=nn;if(u!==null&&(_=ht.get(u),(v=rn).setIndex(_)),a.isMesh)r.wireframe===!0?(R.setLineWidth(r.wireframeLinewidth*ct()),v.setMode(L.LINES)):v.setMode(L.TRIANGLES);else if(a.isLine){let e=r.linewidth;e===void 0&&(e=1),R.setLineWidth(e*ct()),a.isLineSegments?v.setMode(L.LINES):a.isLineLoop?v.setMode(L.LINE_LOOP):v.setMode(L.LINE_STRIP)}else a.isPoints?v.setMode(L.POINTS):a.isSprite&&v.setMode(L.TRIANGLES);if(a.isBatchedMesh){if(ut.get(`WEBGL_multi_draw`))v.renderMultiDraw(a._multiDrawStarts,a._multiDrawCounts,a._multiDrawCount);else{let e=a._multiDrawStarts,t=a._multiDrawCounts,n=a._multiDrawCount,i=u?ht.get(u).bytesPerElement:1,o=z.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(L,`_gl_DrawID`,r),v.render(e[r]/i,t[r])}}else if(a.isInstancedMesh)v.renderInstances(m,g,a.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(m,g,t)}else v.render(m,g)},this.compile=function(e,t,n=null){n===null&&(n=e),F!==null&&F.renderStart(e,t,n),N=wt.get(n),N.init(t),re.push(N),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(N.pushLight(e),e.castShadow&&N.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(N.pushLight(e),e.castShadow&&N.pushShadow(e))}),N.setupLights(),F!==null&&F.updateLights(N.state.lightsArray),nt=this.localClippingEnabled,(tt=Tt.init(this.clippingPlanes,nt))===!0&&Tt.setGlobalState(this.clippingPlanes,t),F!==null&&Et.render(N.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];W(o,n,t,e),r.add(o)}else W(i,n,t,e),r.add(i)}}),N=re.pop(),F!==null&&F.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=z.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ut.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let G=null;function pn(){hn.stop()}function mn(){hn.start()}let hn=new Th;function q(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)N.pushLight(e),e.castShadow&&N.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?et:Ee;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&at.setFromMatrixPosition(e.matrixWorld).applyMatrix4(rt);let i=_t.update(e),a=e.material;a.visible&&k.push(e,i,a,n,at.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?et:Ee;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=_t.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),at.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),at.copy(e.boundingSphere.center)),at.applyMatrix4(e.matrixWorld).applyMatrix4(rt)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&k.push(e,i,c,n,at.z,s,t)}}else a.visible&&k.push(e,i,a,n,at.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)q(i[e],t,n,r)}function gn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;N.setupLightsView(n),tt===!0&&Tt.setGlobalState(P.clippingPlanes,n),r&&R.viewport(pe.copy(r)),i.length>0&&vn(i,t,n),a.length>0&&vn(a,t,n),o.length>0&&vn(o,t,n),R.buffers.depth.setTest(!0),R.buffers.depth.setMask(!0),R.buffers.color.setMask(!0),R.setPolygonOffset(!1)}function _n(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(N.state.transmissionRenderTarget[r.id]===void 0){let e=ut.has(`EXT_color_buffer_half_float`)||ut.has(`EXT_color_buffer_float`);N.state.transmissionRenderTarget[r.id]=new ar(1,1,{generateMipmaps:!0,type:e?y:f,minFilter:d,samples:Math.max(4,dt.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:yn.workingColorSpace})}let i=N.state.transmissionRenderTarget[r.id],o=r.viewport||pe;i.setSize(o.z*P.transmissionResolutionScale,o.w*P.transmissionResolutionScale);let s=P.getRenderTarget(),c=P.getActiveCubeFace(),l=P.getActiveMipmapLevel();P.setRenderTarget(i),P.getClearColor(ge),(_e=P.getClearAlpha())<1&&P.setClearColor(0xffffff,.5),P.clear(),st&&en.render(n);let u=P.toneMapping;P.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),N.setupLightsView(r),tt===!0&&Tt.setGlobalState(P.clippingPlanes,r),vn(e,n,r),B.updateMultisampleRenderTarget(i),B.updateRenderTargetMipmap(i),ut.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,bn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(B.updateMultisampleRenderTarget(i),B.updateRenderTargetMipmap(i))}P.setRenderTarget(s,c,l),P.setClearColor(ge,_e),p!==void 0&&(r.viewport=p),P.toneMapping=u}function vn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&bn(o,t,n,s,l,c)}}function bn(e,t,n,r,i,a){F!==null&&i.isNodeMaterial&&F.setObject(e,i),e.onBeforeRender(P,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(P,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=2):P.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(P,t,n,r,i,a)}function xn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Sn(e,t,n){t.isScene!==!0&&(t=ot);let r=z.get(e),i=N.state.lights,a=N.state.shadowsArray,o=i.state.version,s=vt.getParameters(e,i.state,a,t,n,N.state.lightProbeGridArray),c=vt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=mt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,fn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return wn(e,s),d}else s.uniforms=vt.getUniforms(e),F!==null&&e.isNodeMaterial&&F.build(e,n,s),e.onBeforeCompile(s,P),d=vt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Tt.uniform),wn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=xn(N.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Cn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=g0.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function wn(e,t){let n=z.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Tn(e){let t=z.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=dt.textureFormatReadable(e.format),t.__typeReadable=dt.textureTypeReadable(e.type)),t}hn.setAnimationLoop(function(e){G&&G(e)}),typeof self<`u`&&hn.setContext(self),this.setAnimationLoop=function(e){G=e,cn.setAnimationLoop(e),e===null?hn.stop():hn.start()},cn.addEventListener(`sessionstart`,pn),cn.addEventListener(`sessionend`,mn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){H(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ae===!0)return;F!==null&&F.renderStart(e,t);let n=cn.enabled===!0&&cn.isPresenting===!0,r=ie!==null&&(ue===null||n)&&ie.begin(P,ue);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),cn.enabled===!0&&cn.isPresenting===!0&&(ie===null||ie.isCompositing()===!1)&&(cn.cameraAutoUpdate===!0&&cn.updateCamera(t),t=cn.getCamera()),e.isScene===!0&&e.onBeforeRender(P,e,t,ue),N=wt.get(e,re.length),N.init(t),N.state.textureUnits=B.getTextureUnits(),re.push(N),rt.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?et.setFromArrayCamera(t):Ee.setFromProjectionMatrix(rt,bt,t.reversedDepth),nt=this.localClippingEnabled,tt=Tt.init(this.clippingPlanes,nt),k=St.get(e,ne.length),k.init(),ne.push(k),this.info.render.frame++,cn.enabled===!0&&cn.isPresenting===!0){let e=P.xr.getDepthSensingMesh();e!==null&&q(e,t,-1/0,P.sortObjects)}q(e,t,0,P.sortObjects),k.finish(),F!==null&&F.updateLights(N.state.lightsArray),P.sortObjects===!0&&k.sort(xe,Se),(st=cn.enabled===!1||cn.isPresenting===!1||cn.hasDepthSensing()===!1)&&en.addToRenderList(k,e),this.info.autoReset===!0&&this.info.reset(),tt===!0&&Tt.beginShadows();let i=N.state.shadowsArray;if(Et.render(i,e,t),tt===!0&&Tt.endShadows(),(r&&ie.hasRenderPass())===!1){let n=k.opaque,r=k.transmissive;if(N.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)_n(n,r,e,i[t]);st&&en.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];gn(k,e,n,n.viewport)}}else r.length>0&&_n(n,r,e,t),st&&en.render(e),gn(k,e,t)}ue!==null&&le===0&&(B.updateMultisampleRenderTarget(ue),B.updateRenderTargetMipmap(ue)),r&&ie.end(P),e.isScene===!0&&e.onAfterRender(P,e,t),on.resetDefaultState(),de=-1,fe=null,re.pop(),re.length>0?(N=re[re.length-1],B.setTextureUnits(N.state.textureUnits),tt===!0&&Tt.setGlobalState(P.clippingPlanes,N.state.camera)):N=null,ne.pop(),k=ne.length>0?ne[ne.length-1]:null,F!==null&&F.renderEnd()},this.getActiveCubeFace=function(){return ce},this.getActiveMipmapLevel=function(){return le},this.getRenderTarget=function(){return ue},this.setRenderTargetTextures=function(e,t,n){let r=z.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),z.get(e.texture).__webglTexture=t,z.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=z.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){ue=e,ce=t,le=n;let r=null,i=!1,a=!1;if(e){let o=z.get(e);if(o.__useDefaultFramebuffer!==void 0){R.bindFramebuffer(L.FRAMEBUFFER,o.__webglFramebuffer),pe.copy(e.viewport),me.copy(e.scissor),he=e.scissorTest,R.viewport(pe),R.scissor(me),R.setScissorTest(he),de=-1;return}if(o.__webglFramebuffer===void 0)B.setupRenderTarget(e);else if(o.__hasExternalTextures)B.rebindTextures(e,z.get(e.texture).__webglTexture,z.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&z.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);B.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=z.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&B.useMultisampledRTT(e)===!1?z.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,pe.copy(e.viewport),me.copy(e.scissor),he=e.scissorTest}else pe.copy(Ce).multiplyScalar(be).round(),me.copy(we).multiplyScalar(be).round(),he=Te;if(n!==0&&(r=I),R.bindFramebuffer(L.FRAMEBUFFER,r)&&R.drawBuffers(e,r),R.viewport(pe),R.scissor(me),R.setScissorTest(he),i){let r=z.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=z.get(e.textures[r]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=z.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,t.__webglTexture,n)}de=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=R.getBoundFramebuffer(L.READ_FRAMEBUFFER);R.bindFramebuffer(L.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let u=Tn(o);if(u.__formatReadable===!1){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&L.readPixels(t,n,r,i,an.convert(c),an.convert(l),a)}finally{R.bindFramebuffer(L.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=R.getBoundFramebuffer(L.READ_FRAMEBUFFER);R.bindFramebuffer(L.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let f=Tn(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,p),L.bufferData(L.PIXEL_PACK_BUFFER,a.byteLength,L.STREAM_READ),L.readPixels(t,n,r,i,an.convert(u),an.convert(d),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),R.bindFramebuffer(L.READ_FRAMEBUFFER,o);let m=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(L,m,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,p),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,a),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(p),L.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;B.setTexture2D(e,0),R.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,n,0,0,o,s,i,a),R.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=an.convert(t.format),_=an.convert(t.type),v;t.isData3DTexture?(B.setTexture3D(t,0),v=L.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(B.setTexture2DArray(t,0),v=L.TEXTURE_2D_ARRAY):(B.setTexture2D(t,0),v=L.TEXTURE_2D),R.activeTexture(L.TEXTURE0),R.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,t.flipY),R.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),R.pixelStorei(L.UNPACK_ALIGNMENT,t.unpackAlignment);let y=R.getParameter(L.UNPACK_ROW_LENGTH),b=R.getParameter(L.UNPACK_IMAGE_HEIGHT),x=R.getParameter(L.UNPACK_SKIP_PIXELS),S=R.getParameter(L.UNPACK_SKIP_ROWS),C=R.getParameter(L.UNPACK_SKIP_IMAGES);R.pixelStorei(L.UNPACK_ROW_LENGTH,h.width),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,h.height),R.pixelStorei(L.UNPACK_SKIP_PIXELS,l),R.pixelStorei(L.UNPACK_SKIP_ROWS,u),R.pixelStorei(L.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=z.get(e),r=z.get(t),h=z.get(n.__renderTarget),g=z.get(r.__renderTarget);R.bindFramebuffer(L.READ_FRAMEBUFFER,h.__webglFramebuffer),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,z.get(e).__webglTexture,i,d+n),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,z.get(t).__webglTexture,a,m+n)),L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.DEPTH_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||z.has(e)){let n=z.get(e),r=z.get(t);R.bindFramebuffer(L.READ_FRAMEBUFFER,oe),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,se);for(let e=0;e<c;e++)w?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,n.__webglTexture,i),T?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,r.__webglTexture,a),i===0?T?L.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):L.copyTexSubImage2D(v,a,f,p,l,u,o,s):L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.COLOR_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?L.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h);R.pixelStorei(L.UNPACK_ROW_LENGTH,y),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,b),R.pixelStorei(L.UNPACK_SKIP_PIXELS,x),R.pixelStorei(L.UNPACK_SKIP_ROWS,S),R.pixelStorei(L.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&L.generateMipmap(v),R.unbindTexture()},this.initRenderTarget=function(e){z.get(e).__webglFramebuffer===void 0&&B.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?B.setTextureCube(e,0):e.isData3DTexture?B.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?B.setTexture2DArray(e,0):B.setTexture2D(e,0),R.unbindTexture()},this.resetState=function(){ce=0,le=0,ue=null,R.reset(),on.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return bt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=yn._getDrawingBufferColorSpace(e),t.unpackColorSpace=yn._getUnpackColorSpace()}},xy=[{id:`aventador`,brand:`Lamborghini`,name:`Aventador SVJ`,country:`Ý`,color:6274337,colorName:`Xanh lá tốc độ`,accent:1581093,description:`Đường nét sắc cạnh. Đèn chữ Y. Cánh gió khí động học rộng.`,character:`GÓC CẠNH & TÁO BẠO`,length:4.78,width:2.06,frontAxle:1.38,rearAxle:-1.32,frontRadius:.35,rearRadius:.38,spokes:5,splitSpokes:!0,rim:4475728,body:[[-2.39,.84,.7],[-2.05,1.02,.77],[-1.32,1.03,.76],[-.55,.96,.73],[.5,.94,.7],[1.38,1,.67],[1.95,.96,.59],[2.39,.78,.48]],cabin:[[-1.04,.66,.87,.8],[-.53,.73,1.17,.79],[.26,.72,1.18,.78],[.96,.72,.83,.77]],roof:[-.48,.23],angular:!0},{id:`sf90`,brand:`Ferrari`,name:`SF90 Stradale`,country:`Ý`,color:0xd51c2c,colorName:`Đỏ đua Ý`,accent:1448736,description:`Thân xe điêu khắc, mui tương phản và bốn cụm đèn hậu dẹt.`,character:`THANH THOÁT & CHÍNH XÁC`,length:4.7,width:2,frontAxle:1.33,rearAxle:-1.31,frontRadius:.35,rearRadius:.37,spokes:5,splitSpokes:!1,rim:0xb7bec5,body:[[-2.35,.78,.72],[-1.95,.97,.77],[-1.31,1,.76],[-.5,.91,.74],[.55,.91,.7],[1.33,.99,.68],[1.95,.95,.59],[2.35,.75,.5]],cabin:[[-1.12,.55,.89,.81],[-.48,.69,1.2,.8],[.3,.69,1.21,.79],[1.02,.72,.85,.78]],roof:[-.42,.25],darkRoof:!0},{id:`720s`,brand:`McLaren`,name:`720S`,country:`Anh`,color:0xff780d,colorName:`Cam bứt phá`,accent:2106666,description:`Khoang kính giọt nước, hốc đèn sâu và đường cong liền mạch.`,character:`MỀM MẠI & LINH HOẠT`,length:4.55,width:1.96,frontAxle:1.32,rearAxle:-1.3,frontRadius:.35,rearRadius:.37,spokes:5,splitSpokes:!0,rim:0x989fa6,body:[[-2.275,.75,.68],[-1.9,.94,.75],[-1.3,.98,.75],[-.45,.86,.72],[.55,.88,.68],[1.32,.96,.65],[1.9,.89,.57],[2.275,.73,.48]],cabin:[[-1.19,.44,.85,.78],[-.58,.68,1.18,.78],[.17,.68,1.19,.76],[.98,.68,.81,.75]],roof:[-.51,.13],darkRoof:!0},{id:`chiron`,brand:`Bugatti`,name:`Chiron Pur Sport`,country:`Pháp`,color:1270736,colorName:`Xanh lam hai tông`,accent:1055286,description:`Mặt ca-lăng móng ngựa, tám mắt đèn và đường viền chữ C.`,character:`UY LỰC & SANG TRỌNG`,length:4.79,width:2.04,frontAxle:1.35,rearAxle:-1.36,frontRadius:.37,rearRadius:.39,spokes:8,splitSpokes:!1,rim:0xc6cbd0,body:[[-2.395,.79,.74],[-1.98,.99,.8],[-1.36,1.02,.8],[-.55,.98,.78],[.45,.96,.75],[1.35,1,.73],[1.98,.95,.68],[2.395,.77,.6]],cabin:[[-1.2,.65,.95,.85],[-.55,.73,1.28,.83],[.27,.71,1.27,.81],[.97,.73,.89,.8]],roof:[-.48,.23]},{id:`gt3rs`,brand:`Porsche`,name:`911 GT3 RS`,country:`Đức`,color:0xc9d4df,colorName:`Bạc băng · điểm nhấn đỏ`,accent:0xb51b2b,description:`Thế hệ 991.2, đèn tròn và cánh gió cố định kiểu đường đua.`,character:`THUẦN CHẤT ĐƯỜNG ĐUA`,length:4.55,width:1.98,frontAxle:1.24,rearAxle:-1.22,frontRadius:.35,rearRadius:.38,spokes:10,splitSpokes:!1,rim:0xb91c32,body:[[-2.275,.75,.72],[-1.89,.96,.78],[-1.22,.99,.77],[-.5,.89,.73],[.6,.88,.7],[1.24,.96,.66],[1.85,.9,.59],[2.275,.73,.5]],cabin:[[-1.55,.5,.91,.84],[-.72,.7,1.27,.83],[.02,.72,1.3,.81],[.78,.72,.91,.77]],roof:[-.7,.01]}],Sy=`aventador`,Cy=e=>xy.find(t=>t.id===e)||xy[0],wy=Object.freeze({medium:{name:`Medium · Trung bình`,pixel:1.25,mobilePixel:1,shadow:1024,ao:!1,body:112,cross:24,tire:40,tireProfile:24,tube:8,nearCars:1,nearDistance:26,sceneryDistance:180,weatherRain:600,weatherDust:300,skyStars:!1,npcActive:12,npcDistance:48,npcHz:30},high:{name:`High · Cao`,pixel:1.75,mobilePixel:1.25,shadow:2048,ao:!0,body:144,cross:28,tire:64,tireProfile:32,tube:10,nearCars:3,nearDistance:48,sceneryDistance:260,weatherRain:1400,weatherDust:700,skyStars:!0,npcActive:20,npcDistance:72,npcHz:45},ultra:{name:`Ultra · Tối đa`,pixel:2,mobilePixel:1.5,shadow:3072,ao:!0,body:192,cross:40,tire:80,tireProfile:40,tube:12,nearCars:4,nearDistance:65,sceneryDistance:340,weatherRain:2200,weatherDust:1200,skyStars:!0,npcActive:28,npcDistance:95,npcHz:60}}),Ty=e=>e===`low`?`medium`:Object.hasOwn(wy,e)?e:`high`,Ey=e=>wy[Ty(e)];function e2(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new go;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=t2(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=t2(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function t2(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?v:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new Ea(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);function n2(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}var r2=new class{constructor(e=2){this.entries=new Map,this.queue=[],this.active=0,this.concurrency=e}register(e,t,n){this.entries.set(e,{loader:t,dispose:n,listeners:new Set,users:0,generation:0,status:{phase:`idle`,loaded:0,total:0}})}get(e){return this.entries.get(e)?.asset}retain(e){let t=this.entries.get(e);t.users++;let n=!1;return()=>{n||(n=!0,t.users--,!t.users&&!t.asset&&t.promise&&this.dispose(e))}}status(e){return{...this.entries.get(e).status}}subscribe(e,t){let n=this.entries.get(e);return n.listeners.add(t),t({...n.status}),()=>n.listeners.delete(t)}emit(e,t){e.status={...e.status,...t};for(let t of e.listeners)t({...e.status})}load(e,t={}){let n=this.entries.get(e);if(n.asset)return Promise.resolve(n.asset);if(n.promise)return n.promise;let r=n.generation;return this.emit(n,{phase:`queued`,loaded:0,total:0,error:null}),n.controller=new AbortController,n.promise=new Promise((e,i)=>{this.queue.push(async()=>{if(r!==n.generation)i(Error(`Đã hủy tải model.`));else{this.emit(n,{phase:`loading`});try{let i=await n.loader({...t,signal:n.controller.signal,onProgress:e=>{r===n.generation&&this.emit(n,e)}});if(r!==n.generation)throw n.dispose(i),Error(`Đã hủy tải model.`);n.asset=i,this.emit(n,{phase:`ready`}),e(i)}catch(e){r===n.generation&&(n.promise=null,this.emit(n,{phase:`error`,error:e.message})),i(e)}}})}),this.pump(),n.promise}pump(){for(;this.active<this.concurrency&&this.queue.length;){let e=this.queue.shift();this.active++,e().finally(()=>{this.active--,this.pump()})}}dispose(e){let t=this.entries.get(e);t.generation++,t.controller?.abort(),t.asset&&t.dispose(t.asset),t.asset=void 0,t.promise=null,this.emit(t,{phase:`idle`,loaded:0,total:0,error:null})}}(2);async function i2(e,{signal:t,onProgress:n=()=>{}}={}){let r=typeof DecompressionStream==`function`,i=await fetch(r?e.replace(`.glb?`,`.glb.gz?`):e,{signal:t,cache:`force-cache`});if(r&&i.status===404&&(i=await fetch(e,{signal:t,cache:`force-cache`})),!i.ok)throw Error(`Không tải được model (HTTP ${i.status}).`);let a=i.headers.get(`content-encoding`)?0:Number(i.headers.get(`content-length`))||0,o=[],s=0;if(i.body){let e=i.body.getReader();for(;;){let{done:t,value:r}=await e.read();if(t)break;o.push(r),s+=r.byteLength,n({phase:`loading`,loaded:s,total:a})}}else{let e=new Uint8Array(await i.arrayBuffer());o.push(e),s=e.length}n({phase:`decoding`,loaded:s,total:a||s});let c=new Blob(o),l=new Uint8Array(await c.slice(0,2).arrayBuffer());return l[0]===31&&l[1]===139?new Response(c.stream().pipeThrough(new DecompressionStream(`gzip`))).arrayBuffer():c.arrayBuffer()}var a2=`modulepreload`,o2={},s2={},c2=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},l2=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=function(e){return`/`+e}(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=i.pathname.endsWith(`.css`);return c2(o2,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?s2[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:a2,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete s2[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(s2[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},u2=`/models/aventador-svj.glb?v=4c56b1baafe861dc`;r2.register(`aventador`,async({data:e,signal:t,onProgress:n})=>{let[{GLTFLoader:r},i]=await Promise.all([l2(()=>import(`./GLTFLoader-h_fHVdGm.js`),[]),e?Promise.resolve(e):i2(u2,{signal:t,onProgress:n})]);return n({phase:`decoding`}),function(e){let t=e.getObjectByName(`WheelFrLeft_6`),n=e.getObjectByName(`WheelFrLeft001_12`),r=e.getObjectByName(`WheelRearLeft_9`);if(!t||!n||!r)throw Error(`Cấu trúc bánh xe GLB không đúng phiên bản được cung cấp.`);t.rotation.set(0,0,0),n.rotation.set(0,Math.PI,0),e.updateMatrixWorld(!0);let i=new sa().setFromObject(e),a=4.78/i.getSize(new K).z,o=i.getCenter(new K),s=new J().makeScale(a,a,a);s.setPosition(-o.x*a,.018-i.min.y*a,-o.z*a);let c=new ui,l=new ui,u=[];function d(e,t){let n=e.geometry.clone().applyMatrix4(new J().multiplyMatrices(s,e.matrixWorld));if(!t)return n;let r=n.attributes.position,i=n.index.array,a=[];for(let e=0;e<i.length;e+=3){let n=r.getX(i[e])+r.getX(i[e+1])+r.getX(i[e+2]);Math.sign(n)===t&&a.push(i[e],i[e+1],i[e+2])}n.setIndex(a);let o=n.toNonIndexed();return n.dispose(),o}function f(t,n,r,i){let a=new ui,o=new ui;a.name=`${r?`front`:`rear`}-steering-${n}`,o.name=`wheel-spin`,t.traverse(e=>{e.isMesh&&o.add(new Z(d(e,r?0:n),e.material))});let s=o.children.find(e=>e.material.name===`WheelTireBump`);s.geometry.computeBoundingBox();let l=s.geometry.boundingBox,f=l.getCenter(new K),p=l.getSize(new K).y/2;o.children.forEach(e=>e.geometry.translate(-f.x,-f.y,-f.z)),a.position.copy(f),a.add(o),c.add(a),e.getObjectByName(i)?.traverse(e=>{e.isMesh&&a.add(new Z(d(e).translate(-f.x,-f.y,-f.z),e.material))}),u.push({pivot:a,spin:o,radius:p,front:r})}c.name=`aventador-svj-glb`,l.name=`than-xe`,c.add(l),f(t,1,!0,`BrakeFrLeft_7`),f(n,-1,!0,`BrakeFrRight_8`),f(r,1,!1,`BrakeRearLeft_10`),f(r,-1,!1);let p=new Set([t,n,r,...[`BrakeFrLeft_7`,`BrakeFrRight_8`,`BrakeRearLeft_10`].map(t=>e.getObjectByName(t))]);for(let t of e.getObjectByName(`GLTF_SceneRootNode`).children)p.has(t)||t.traverse(e=>{e.isMesh&&l.add(new Z(d(e),e.material))});let m=new Map;for(let e of[...l.children]){let t=e.geometry;t.attributes.uv1||t.setAttribute(`uv1`,new X(new Float32Array(t.attributes.position.count*2),2)),m.has(e.material)||m.set(e.material,[]),m.get(e.material).push(t),l.remove(e)}for(let[e,t]of m){let n=e2(t);if(!n)throw Error(`Không thể ghép vật liệu ${e.name} của GLB.`);t.forEach(e=>e.dispose()),l.add(new Z(n,e))}c.traverse(e=>{if(e.isMesh){e.castShadow=e.receiveShadow=!0,e.geometry.userData.vehicleAssetShared=!0,e.geometry.computeBoundingBox(),e.geometry.computeBoundingSphere();for(let t of Object.values(e.material))t?.isTexture&&(t.userData.vehicleAssetShared=!0,t.anisotropy=4)}});let h=new Set;return e.traverse(e=>{e.geometry&&h.add(e.geometry)}),h.forEach(e=>e.dispose()),{root:c,wheels:u,source:`aventador-svj.glb`,triangles:508324}}((await new r().parseAsync(i,``)).scene)},function(e){let t=new Set,n=new Set,r=new Set;e.root.traverse(e=>{e.geometry&&t.add(e.geometry),e.material&&n.add(e.material)});for(let e of n){for(let t of Object.values(e))t?.isTexture&&r.add(t);e.dispose()}t.forEach(e=>e.dispose()),r.forEach(e=>{e.dispose(),e.source.data?.close?.()})});function d2({data:e,onProgress:t}={}){let n=t?r2.subscribe(`aventador`,t):()=>{};return r2.load(`aventador`,{data:e}).finally(n)}var f2=()=>!!r2.get(`aventador`),p2=e=>{let t=r2.retain(`aventador`),n=r2.subscribe(`aventador`,e);return()=>{n(),t()}};function m2(e,t,n){let r=n.root.clone(!0),i=new Map;r.name=`${t.brand} ${t.name}`,r.rotation.set(0,0,0),Object.assign(r.userData,{carId:t.id,quality:t.quality,sculpted:!0,modelRevision:n.revision??`svj-user-glb-01`,modelSource:n.source,sharedVehicleAsset:!0});let a=[];if(r.traverse(e=>{e.isMesh&&(i.has(e.material)||i.set(e.material,e.material.clone()),e.material=i.get(e.material),(n.paintNames??[`CARROSSERIE`]).includes(e.material.name)&&(e.material.userData.vehiclePaint=!0,a.includes(e.material)||a.push(e.material)))}),!a.length)throw Error(`Không tìm thấy vật liệu sơn trong `+t.name);for(let e of a){e.color.setHex(t.color);let n=e.userData.paintMapReference;n&&(e.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,`#include <map_fragment>
 diffuseColor.rgb /= vec3(`+n.join(`,`)+`);`)},e.customProgramCacheKey=()=>`vehicle-paint-atlas-v1`)}let o=n.wheels.map(e=>{let t=r.getObjectByName(e.pivot.name),n=t.getObjectByName(`wheel-spin`);return t.rotation.set(0,0,0),n.rotation.set(0,0,0),{pivot:t,spin:n,front:e.front,radius:e.radius}}),s=new au(.085,.9,7),c=new cs({color:5562367,transparent:!0,opacity:.85,depthWrite:!1}),l=[-.22,.22].map(e=>{let n=new Z(s,c);return n.name=`nitro-flame`,n.rotation.x=-Math.PI/2,n.position.set(e,.4,-t.length/2-.43),n.visible=!1,r.add(n),n});e.add(r);let u=0,d=!1;return{group:r,spec:t,wheels:o,getColor(){return a[0].color.getHex()},setColor(e){a.forEach(t=>t.color.setHex(e))},update(e,t,n,r){u+=r;for(let n of o)n.spin.rotation.x=(n.spin.rotation.x+e*r/n.radius)%(Math.PI*2),n.pivot.rotation.y=n.front?-t*.3:0;for(let e of l)e.visible=n,e.scale.y=.85+Math.sin(u*47)*.15},dispose(){if(!d){d=!0,r.removeFromParent();for(let e of i.values())e.dispose();s.dispose(),c.dispose()}}}}function h2(e,t){return m2(e,t,function(){let e=r2.get(`aventador`);if(!e)throw Error(`Model Aventador SVJ chưa tải xong. Gọi loadVehicleAssets trước khi tạo Game.`);return e}())}function g2(e){let t=new Set,n=new Set,r=new Set;e.root.traverse(e=>{e.geometry&&t.add(e.geometry),e.material&&n.add(e.material)});for(let e of n){for(let t of Object.values(e))t?.isTexture&&r.add(t);e.dispose()}t.forEach(e=>e.dispose()),r.forEach(e=>{e.dispose(),e.source.data?.close?.()})}function _2(e,t,n){n.straightWheels&&e.traverse(e=>{/^3DWheel_(Front|Rear)_[LR]$/.test(e.name)&&e.rotation.set(0,e.name.endsWith(`_L`)?0:Math.PI,0)}),e.updateMatrixWorld(!0);let r=new J().makeRotationY(n.yaw||0),i=new sa,a=[];e.traverse(e=>{if(e.isMesh){if(e.isSkinnedMesh||Array.isArray(e.material))throw Error(`Cấu trúc mesh chưa hỗ trợ: ${e.name}`);e.geometry.computeBoundingBox(),i.union(e.geometry.boundingBox.clone().applyMatrix4(new J().multiplyMatrices(r,e.matrixWorld))),a.push(e)}});let o=i.getSize(new K),s=i.getCenter(new K),c=t.length/o.z,l=new J().makeScale(c,c,c).multiply(r);l.setPosition(-s.x*c,.018-i.min.y*c,-s.z*c);let u=new ui,d=new ui,f=new Map,p=new Set;d.name=`than-xe`,u.add(d);let m=(e,t)=>{for(let n=e.parent;n;n=n.parent)if(t.test(n.name))return n.name;return null};function h(e){if(n.layout===`named`){let t=m(e,/^3DWheel_(Front|Rear)_[LR]$/);if(t)return{wheel:t.includes(`Front`)?`front`:`rear`,side:t.endsWith(`_L`)?1:-1,spin:!0};let n=m(e,/^Calliper_(Front|Rear)_[LR](?:_\d+)?$/);if(n)return{wheel:n.includes(`Front`)?`front`:`rear`,side:/_L(?:_|$)/.test(n)?1:-1,spin:!1}}else if(n.layout===`mclaren`){if([`tyres`,`rims`,`brake_dics_and_caps`].includes(e.material.name))return{split:!0,spin:!0}}else if(n.layout===`bugatti`&&m(e,/^(Front_(Left|Right)_Wheel|Rear_Wheels)_\d+$/))return{split:!0,spin:e.material.name!==`Caliper`};return null}function g(e,t){let n=e.attributes.position,r=e.index,i=[],a=e=>r?r.getX(e):e,o=r?.count??n.count;for(let e=0;e<o;e+=3){let r=a(e),o=a(e+1),s=a(e+2);t((n.getX(r)+n.getX(o)+n.getX(s))/3,(n.getZ(r)+n.getZ(o)+n.getZ(s))/3)&&i.push(r,o,s)}if(!i.length)return null;let s=e.clone();s.setIndex(i);let c=s.toNonIndexed();return s.dispose(),c}for(let e of a){p.add(e.geometry);let t=new J().multiplyMatrices(l,e.matrixWorld),n=e.geometry.clone().applyMatrix4(t);if(t.determinant()<0){n.index||n.setIndex(Array.from({length:n.attributes.position.count},(e,t)=>t));for(let e=0;e<n.index.count;e+=3){let t=n.index.getX(e+1);n.index.setX(e+1,n.index.getX(e+2)),n.index.setX(e+2,t)}}let r=h(e);if(!r){d.add(new Z(n,e.material));continue}function i(t,n,i){let a=`${t}-${n}`;f.has(a)||f.set(a,{front:t===`front`,side:n,spin:[],brake:[]}),i&&f.get(a)[r.spin?`spin`:`brake`].push(new Z(i,e.material))}if(r.split){for(let e of[!0,!1])for(let t of[-1,1]){let r=g(n,(n,r)=>Math.sign(n)===t&&(e?r>0:r<0));r&&i(e?`front`:`rear`,t,r)}n.dispose()}else i(r.wheel,r.side,n)}let _=[];for(let[e,r]of f){let i=r.spin.find(e=>n.tire.test(e.material.name));if(!i)throw Error(`Không tìm thấy lốp ${e} trong ${t.name}.`);i.geometry.computeBoundingBox();let a=i.geometry.boundingBox,o=a.getCenter(new K),s=a.getSize(new K).y/2,c=new ui,l=new ui;c.name=e,l.name=`wheel-spin`,c.position.copy(o);for(let e of r.spin)e.geometry.translate(-o.x,-o.y,-o.z),l.add(e);for(let e of r.brake)e.geometry.translate(-o.x,-o.y,-o.z),c.add(e);c.add(l),u.add(c),_.push({pivot:c,spin:l,radius:s,front:r.front})}if(_.length!==4)throw Error(`${t.name} phải có bốn bánh riêng, hiện có ${_.length}.`);function v(e){let t=new Map;for(let n of[...e.children]){if(!n.isMesh)continue;let r=n.material.uuid+`:`+!!n.geometry.index+`:`+Object.keys(n.geometry.attributes).sort().join(`,`);t.has(r)||t.set(r,{material:n.material,geometries:[]}),t.get(r).geometries.push(n.geometry),e.remove(n)}for(let{material:n,geometries:r}of t.values()){let t=r.length===1?r[0]:e2(r);if(!t)throw Error(`Không ghép được mesh ${n.name}.`);r.length>1&&r.forEach(e=>e.dispose()),e.add(new Z(t,n))}}v(d);for(let e of _)v(e.spin),v(e.pivot);let y=new Set;u.traverse(e=>{if(e.isMesh){y.add(e.material),e.castShadow=e.receiveShadow=!0,e.geometry.userData.vehicleAssetShared=!0,e.geometry.computeBoundingBox(),e.geometry.computeBoundingSphere();for(let t of Object.values(e.material))t?.isTexture&&(t.userData.vehicleAssetShared=!0,t.anisotropy=4)}});for(let e of y)e.userData.vehiclePaint=n.paint.includes(e.name),e.transmission>0&&(e.transmission=0),n.materials?.(e);p.forEach(e=>e.dispose());let b=0,x=0;if(u.traverse(e=>{e.isMesh&&(b+=(e.geometry.index?.count??e.geometry.attributes.position.count)/3,x++)}),b!==n.triangles)throw Error(`Sai số tam giác ${t.id}: ${b}/${n.triangles}`);return{root:u,wheels:_,source:n.file,revision:`${t.id}-user-glb-01`,paintNames:n.paint,triangles:b,draws:x}}var v2={sf90:{file:`ferrari-sf90.glb`,version:`a7669915564bcc91`,triangles:237896,layout:`named`,straightWheels:!0,paint:[`bodyPaintSG1`],tire:/Wheel1A_3D/,materials:e=>{e.name===`ferFerrari_SF90Stradale_2020InteriorA_Material1`&&(e.emissiveIntensity=.2)}},"720s":{file:`mclaren-720s.glb`,version:`156805e5d8a69c30`,triangles:6915,layout:`mclaren`,yaw:Math.PI/2,paint:[`body`],tire:/^tyres$/,materials:e=>{e.name===`body`&&(e.userData.paintMapReference=new Y(0xc43d18).toArray()),e.name===`lights`&&(e.emissive.setHex(0xffffff),e.emissiveMap=e.map,e.emissiveIntensity=1.5)}},chiron:{file:`bugatti-chiron.glb`,version:`6a8a6680b19655e1`,triangles:128421,layout:`bugatti`,yaw:Math.PI,paint:[`Paint`],tire:/^Tire$/},gt3rs:{file:`porsche-gt3rs.glb`,version:`ea6fc2b4b37ab86d`,triangles:109406,layout:`named`,straightWheels:!0,paint:[`991_2phong2SG1`],tire:/Wheel1A_3D/,materials:e=>{e.name===`991_2phong12SG1`&&(e.emissive.setHex(0xff1020),e.emissiveIntensity=.8),e.name===`991_2phong13SG1`&&(e.emissive.setHex(0xffffff),e.emissiveIntensity=.5)}}};for(let[e,t]of Object.entries(v2))r2.register(e,async({data:n,signal:r,onProgress:i})=>{let a=`/models/${t.file}?v=${t.version}`,[{GLTFLoader:o},s]=await Promise.all([l2(()=>import(`./GLTFLoader-h_fHVdGm.js`),[]),n?Promise.resolve(n):i2(a,{signal:r,onProgress:i})]);return i({phase:`decoding`}),_2((await new o().parseAsync(s,``)).scene,Cy(e),t)},g2);var y2=(e,t={})=>r2.load(e,t);function b2(e,t,{load:n,subscribe:r,create:i}){let a=new ui,o=[],s=new Set;a.name=`${t.brand} ${t.name}`,Object.assign(a.userData,{carId:t.id,quality:t.quality,sculpted:!0,assetState:`loading`}),e.add(a);let c,l=!1,u=t.color,d={phase:`loading`,loaded:0,total:0},f,p=e=>{d=e,a.userData.assetState=e.phase;for(let t of s)t(e)},m={group:a,spec:t,wheels:o,get isReady(){return!!c},get loadStatus(){return{...d}},subscribe(e){return s.add(e),e({...d}),()=>s.delete(e)},getColor(){return u},setColor(e){u=e,c?.setColor(e)},update(...e){c?.update(...e)},retry(){return!l&&d.phase===`error`&&h(),m.ready},dispose(){l||(l=!0,f?.(),s.clear(),c?.dispose(),a.removeFromParent())}};function h(){f?.(),f=r(e=>{e.phase!==`ready`&&p(e)}),m.ready=n().then(()=>l?null:(c=i(new ui),c.setColor(u),a.add(c.group),Object.assign(a.userData,c.group.userData),c.group.traverse(e=>{e.layers.mask=a.layers.mask}),o.push(...c.wheels),p({phase:`ready`,loaded:d.loaded,total:d.total}),m)).catch(e=>{throw l||p({...d,phase:`error`,error:e.message}),e}),m.ready.catch(()=>{})}return h(),m}function x2(e,t=Sy,n={}){let r={...Cy(t),highDetail:!0,quality:Ty(n.quality)};if(r.id===`aventador`)return f2()?h2(e,r):b2(e,r,{load:()=>d2(),subscribe:p2,create:e=>h2(e,r)});let i=e=>m2(e,r,r2.get(r.id));return r2.get(r.id)?i(e):b2(e,r,{load:()=>y2(r.id),subscribe:e=>function(e,t){let n=r2.retain(e),r=r2.subscribe(e,t);return()=>{r(),n()}}(r.id,e),create:i})}var S2={"720s":[[.45,2.14],[.43,1.94],[.57,1.64],[.73,1.67],[.85,1.94],[.76,2.16]],aventador:[[.5,1.79],[.84,1.76],[.82,2.17],[.57,2.2]],sf90:[[.49,1.98],[.84,1.92],[.84,2.16],[.55,2.18]],chiron:[[.3,2.14],[.84,2.1],[.84,2.24],[.31,2.27]]},C2=(e,t,n)=>(t[0]-e[0])*(n[1]-e[1])-(t[1]-e[1])*(n[0]-e[0]);function w2(e){let t=e.slice().sort((e,t)=>e[0]-t[0]||e[1]-t[1]),n=e=>{let t=[];for(let n of e){for(;t.length>1&&C2(t.at(-2),t.at(-1),n)<=0;)t.pop();t.push(n)}return t},r=n(t),i=n(t.slice().reverse());return r.pop(),i.pop(),[...r,...i]}function T2(e,t,n){let r=[],i=[];for(let a=0;a<e.length;a++){let o=e[a],s=e[(a+1)%e.length],c=C2(t,n,o),l=C2(t,n,s),u=c>=-1e-10,d=l>=-1e-10;if((u?r:i).push(o),u!==d){let e=c/(c-l),t=o.map((t,n)=>t+(s[n]-t)*e);r.push(t),i.push(t)}}return{inside:r,outside:i}}function E2(e,t){let n=e,r=[];for(let e=0;e<t.length&&n.length>2;e++){let i=T2(n,t[e],t[(e+1)%t.length]);i.outside.length>2&&r.push(i.outside),n=i.inside}return r}var e4=new K;function t4(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;e4.copy(t),e4[r]=0,e4.normalize();let l=.5*o/(o+s),u=1-e4.angleTo(e)/c;return Math.sign(e4[n])===1?u*l:s/(o+s)+l+l*(1-u)}var n4=class e extends nu{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new K,c=new K,l=new K(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new K,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=t4(m,c,`z`,`y`,i,n),f[a+1]=1-t4(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-t4(m,c,`z`,`y`,i,n),f[a+1]=1-t4(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-t4(m,c,`x`,`z`,i,e),f[a+1]=t4(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-t4(m,c,`x`,`z`,i,e),f[a+1]=1-t4(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-t4(m,c,`x`,`y`,i,e),f[a+1]=1-t4(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=t4(m,c,`x`,`y`,i,e),f[a+1]=1-t4(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}};function r4(e,t){let n=e.length;if(t<=e[0][0])return e[0].slice(1);if(t>=e[n-1][0])return e[n-1].slice(1);let r=0;for(;t>e[r+1][0];)r++;let i=e[r],a=e[r+1],o=a[0]-i[0],s=(t-i[0])/o;return i.slice(1).map((t,i)=>{let c=i+1,l=t=>(e[t+1][c]-e[t][c])/(e[t+1][0]-e[t][0]),u=e=>{if(e===0)return l(0);if(e===n-1)return l(n-2);let t=l(e-1),r=l(e);return t*r<=0?0:2*t*r/(t+r)};return(2*s**3-3*s*s+1)*t+(s**3-2*s*s+s)*o*u(r)+(-2*s**3+3*s*s)*a[c]+(s**3-s*s)*o*u(r+1)})}function i4(e,t,n,r=!1){let i=[],a=[];for(let r=0;r<=e;r++)for(let a=0;a<=t;a++)i.push(...n(r/e,a/t));for(let n=0;n<e;n++)for(let e=0;e<t;e++){let i=n*(t+1)+e,o=i+t+1;r?a.push(i,i+1,o,i+1,o+1,o):a.push(i,o,i+1,i+1,o,o+1)}let o=new go;return o.setAttribute(`position`,new X(i,3)),o.setIndex(a),o.computeVertexNormals(),o}function a4(e,t){let[n,r]=r4(e.body,t),i=function(e,t){let n=.22;for(let[r,i]of[[e.frontAxle,e.frontRadius],[e.rearAxle,e.rearRadius]]){let e=Math.abs(t-r),a=i+.035;e<a&&(n=Math.max(n,i+.018+Math.sqrt(a**2-e**2)))}return n}(e,t);return{width:n,center:r,arch:i,shoulder:Math.max(r+.035,i+.028),inner:Math.min(n*.64,n-.34)}}function o4(e,t,n,r=0){let{width:i,center:a,shoulder:o}=a4(e,n),s=Math.min(1,Math.abs(t)/i),c=[[0,a],[.5,a+.018],[.76,a+(o-a)*.7],[.92,o],[1,o-.025]],l=(e.id===`gt3rs`?[0,.4,.58,.7,.82,.92,1]:[0,.5,.76,.92,1]).map(t=>{let r=e.id===`gt3rs`?.22*Math.exp(-(((t*i-.64)/.21)**2+((n-1.58)/.38)**2)):0;return[t,r4(c,t)[0]+r]}),u=0;for(;u<l.length-2&&s>l[u+1][0];)u++;let d=(s-l[u][0])/(l[u+1][0]-l[u][0]);return[t,(e.highDetail?r4(l,s)[0]:W.lerp(l[u][1],l[u+1][1],d))+r,n]}function s4(e,t,n,r,i=0){let{width:a,shoulder:o,arch:s}=a4(e,r);n=W.clamp(n,s+.003,o-.028);let c=W.clamp((n-s)/Math.max(.03,o-.025-s),0,1);return[t*(a*(e.highDetail?.94+.06*c-.025*Math.sin(Math.PI*c):.965+.035*c)+i),n,r]}function c4(e,t=-e.length/2,n=e.length/2){let r=[],i=Ey(e.quality),a=Math.max(8,Math.round((e.proxy?40:e.highDetail?i.body:e.id===`gt3rs`?96:128)*(n-t)/e.length));for(let o=0;o<=a;o++){let s=W.lerp(t,n,o/a),{width:c,arch:l,shoulder:u,inner:d}=a4(e,s),f=(e.highDetail?Array.from({length:(e.proxy?10:i.cross)+1},(t,n)=>n/(e.proxy?10:i.cross)):e.id===`gt3rs`?[0,.4,.58,.7,.82,.92,1]:[0,.5,.76,.92,1]).map(t=>o4(e,c*t,s)),p=e.highDetail?Array.from({length:6},(t,n)=>s4(e,1,W.lerp(u-.028,l+.003,(n+1)/6),s)):[[c*.965,l,s]];r.push([...f,...p,[d,l,s],[d,.205,s],[-d,.205,s],[-d,l,s],...p.slice().reverse().map(([e,t,n])=>[-e,t,n]),...f.slice(1).reverse().map(([e,t,n])=>[-e,t,n])])}let o=r[0].length,s=r.flat(2),c=[],l=[];for(let t=0;t<r.length-1;t++)for(let n=0;n<o;n++){let r=t*o+n,a=t*o+(n+1)%o;c.push(r,r+o,a,a,r+o,a+o);let s=e.proxy?10:i.cross,u=e.highDetail&&(n<s||n>=o-s);l.push(u,u)}for(let e of[0,r.length-1]){let t=r[e],n=rf.triangulateShape(t.map(e=>new G(e[0],e[1])),[]);for(let t of n){let n=t.map(t=>e*o+t);c.push(...e===0?n.reverse():n),l.push(!1)}}let u=new go;return u.setAttribute(`position`,new X(s,3)),u.setIndex(c),u.computeVertexNormals(),e.highDetail&&!e.proxy?function(e,t,n,r){let i=[-1,1].map(e=>function(e,t){return e.id===`aventador`?w2([[.56,2.14],[.66,1.96],[.92,1.83],[.88,2.09],[.69,2.19]].map(([e,n])=>[t*e,n])):w2(S2[e.id]?new hu(S2[e.id].map(([e,n])=>new K(t*e,n,0)),!0,`centripetal`).getPoints(32).slice(0,-1).map(e=>[e.x,e.y]):Array.from({length:32},(e,n)=>{let r=n/32*Math.PI*2;return[t*(.64+Math.cos(r)*.15),1.84+Math.sin(r)*.17]}))}(t,e)),a=i.map(e=>({minX:Math.min(...e.map(e=>e[0])),maxX:Math.max(...e.map(e=>e[0])),minZ:Math.min(...e.map(e=>e[1])),maxZ:Math.max(...e.map(e=>e[1]))})),o=e.attributes.position,s=e.attributes.normal,c=e.index,l=[],u=[];for(let e=0;e<c.count/3;e++){let t=[c.getX(e*3),c.getX(e*3+1),c.getX(e*3+2)],d=t.map(e=>[o.getX(e),o.getY(e),o.getZ(e)]),f=d.map(e=>e[0]),p=d.map(e=>e[2]),m=n[e]?a.map((e,t)=>({b:e,h:t})).filter(({b:e})=>Math.max(...f)>=e.minX&&Math.min(...f)<=e.maxX&&Math.max(...p)>=e.minZ&&Math.min(...p)<=e.maxZ):[];if(!m.length){for(let e=0;e<3;e++)l.push(...d[e]),u.push(s.getX(t[e]),s.getY(t[e]),s.getZ(t[e]));continue}let h=[d.map(e=>[e[0],e[2]])];for(let{h:e}of m)h=h.flatMap(t=>E2(t,i[e]));for(let e of h)for(let t=1;t<e.length-1;t++){let n=[e[0],e[t],e[t+1]];if(!(Math.abs(C2(...n))<1e-10))for(let[e,t]of n){let n=r(e,t),i=(r(e+5e-4,t)[1]-r(e-5e-4,t)[1])/.001,a=(r(e,t+5e-4)[1]-r(e,t-5e-4)[1])/.001,o=new K(-i,1,-a).normalize();l.push(...n),u.push(o.x,o.y,o.z)}}}let d=new go;return d.setAttribute(`position`,new X(l,3)),d.setAttribute(`normal`,new X(u,3)),e.dispose(),d}(u,e,l,(t,n)=>o4(e,t,n)):u}function l4(e,t,n={}){let r=n.highDetail,i=Ey(n.quality),a=(n,r=t.paint,i=``)=>{let a=new Z(n,r);return a.name=i,a.castShadow=!0,a.receiveShadow=!0,e.add(a),a};return{add:a,box:(e,n,i=t.paint,o=[0,0,0])=>{let s=a(r?new n4(...e,2,Math.min(...e)*.2):new nu(...e),i);return s.position.set(...n),s.rotation.set(...o),s},ellipsoid:(e,i,o=t.paint,s=[0,0,0])=>{let c=Math.max(...e)<.04,l=a(new uf(1,r?c?12:n.quality===`medium`?24:32:c?8:16,r?c?8:n.quality===`medium`?14:18:c?6:8),o);return l.scale.set(...e),l.position.set(...i),l.rotation.set(...s),l},tube:(e,o=.02,s=t.trim,c=!1,l=!1)=>{let u=e.map(e=>new K(...e)),d;if(c)d=new hu(u,l,`centripetal`);else{d=new ed;for(let e=0;e<u.length-1;e++)d.add(new Su(u[e],u[e+1]));l&&d.add(new Su(u.at(-1),u[0]))}return a(new ff(d,c?r?n.quality===`medium`?48:80:48:Math.min(160,Math.max(r?2:8,e.length-1)),o,r?o<.004?4:i.tube:6,l),s)},panel:(e,n=t.black)=>{let r=new go;r.setAttribute(`position`,new X(e.flat(),3));let i=[];for(let t=1;t<e.length-1;t++)i.push(0,t,t+1);return r.setIndex(i),r.computeVertexNormals(),a(r,n)},ring:(e,t,n,i=[1,1,1],o=[0,0,0],s=.022)=>{let c=a(new df(t,s,r?s<.004?4:8:6,r?64:32),n);return c.position.set(...e),c.scale.set(...i),c.rotation.set(...o),c}}}function u4(e){e.updateMatrixWorld(!0);let t=new Map;for(let n of[...e.children]){if(!n.isMesh)continue;let r=n.geometry.clone().applyMatrix4(n.matrix);if(n.material.normalMap){let e=r.attributes.position,t=[];for(let n=0;n<e.count;n++)t.push(e.getX(n)+e.getY(n)*.37,e.getZ(n)+e.getY(n)*.53);r.setAttribute(`uv`,new X(t,2))}else n.material.map||r.deleteAttribute(`uv`);let i=r.index?r.toNonIndexed():r;i!==r&&r.dispose(),t.has(n.material)||t.set(n.material,[]),t.get(n.material).push(i),n.geometry.dispose(),e.remove(n)}for(let[n,r]of t){let t=e2(r,!1);r.forEach(e=>e.dispose());let i=new Z(t,n);i.castShadow=!0,i.receiveShadow=!0,e.add(i)}}function d4(e,t=[]){let n=new Set,r=new Set(t),i=new Set;e.traverse(e=>{e.isInstancedMesh&&e.dispose(),e.shadow?.dispose(),e.geometry&&n.add(e.geometry),e.material&&[e.material].flat().forEach(e=>r.add(e))}),n.forEach(e=>e.dispose()),r.forEach(e=>{for(let t of Object.values(e))t?.isTexture&&i.add(t);e.dispose()}),i.forEach(e=>e.dispose()),e.removeFromParent()}var f4=Object.freeze({"three-quarter":[1.2,.68,1.5],front:[0,.32,1],rear:[0,.35,-1],side:[1,.25,0],top:[.001,1,.001]});function p4(e){let t=new sa;return e.group.updateWorldMatrix(!0,!0),e.group.traverse(e=>{e.isMesh&&e.name!==`nitro-flame`&&(e.geometry.computeBoundingBox(),t.union(e.geometry.boundingBox.clone().applyMatrix4(e.matrixWorld)))}),t.isEmpty()&&t.set(new K(-e.spec.width/2,.018,-e.spec.length/2),new K(e.spec.width/2,1.2,e.spec.length/2)),t}function m4(e,t,n=`three-quarter`){let r=t.getCenter(new K),i=new K(...f4[n]||f4[`three-quarter`]).normalize(),a=[];for(let e of[t.min.x,t.max.x])for(let n of[t.min.y,t.max.y])for(let r of[t.min.z,t.max.z])a.push(new K(e,n,r));let o=new K,s=new K,c=[];if(n===`three-quarter`)for(let e=0;e<24;e++)c.push(i.clone().applyAxisAngle(new K(0,1,0),e*Math.PI/12));else c.push(i);let l=2,u=30;for(let t=0;t<22;t++){let t=(l+u)/2,n=!0;for(let i of c){e.position.copy(r).add(s.copy(i).multiplyScalar(t)),e.lookAt(r),e.updateMatrixWorld();for(let t of a)if(o.copy(t).project(e),Math.abs(o.x)>.86||Math.abs(o.y)>.78||o.z>=1){n=!1;break}if(!n)break}n?u=t:l=t}return e.position.copy(r).addScaledVector(i,u),e.lookAt(r),e.updateMatrixWorld(),{target:r,distance:u,direction:i}}function h4(e,t,{onReady:n,onRetry:r}={}){if(!e?.appendChild||!t.subscribe)return()=>{};let i=document.createElement(`div`);i.className=`vehicle-loading`,i.setAttribute(`role`,`status`);let a=document.createElement(`strong`),o=document.createElement(`span`),s=document.createElement(`progress`),c=document.createElement(`button`);a.textContent=t.spec.name,c.textContent=`THỬ TẢI LẠI`,c.type=`button`,i.append(a,o,s,c),e.appendChild(i);let l=()=>{t.retry(),r?.()};c.addEventListener(`click`,l);let u=!1,d=t.subscribe(t=>{e.dataset.modelState=t.phase,e.dataset.ready=String(t.phase===`ready`),i.hidden=t.phase===`ready`,c.hidden=t.phase!==`error`,s.hidden=t.phase===`error`,t.total?(s.max=t.total,s.value=Math.min(t.loaded,t.total)):s.removeAttribute(`value`),o.textContent=t.phase===`error`?`Chưa tải được xe. Bạn vẫn có thể chọn xe khác.`:t.phase===`decoding`?`Đang chuẩn bị model 3D…`:t.phase===`queued`?`Đang chờ tải xe…`:`Đang tải xe… ${t.total?Math.min(100,Math.round(t.loaded/t.total*100))+`%`:(t.loaded/1048576).toFixed(1)+` MB`}`,t.phase===`ready`&&!u&&(u=!0,n?.())});return()=>{d(),c.removeEventListener(`click`,l),i.remove(),delete e.dataset.modelState}}var g4=class{constructor(e,t,n){this.renderer=e,this.raceViewport=t,this.presentation=n,this.active=!1,this.scene=new yi,this.scene.background=new Y(1053718),this.scene.fog=new vi(1053718,15,36),this.presentation.attach(this.scene),this.scene.environmentIntensity=.62,this.camera=new bm(32,1,.1,70),this.target=new K(0,.61,0),this.distance=8,this.elapsed=0,this.renderElapsed=0,this.scene.add(new cm(0xe5eff9,2434857,.9)),this.key=new eh(0xfff0df,3),this.key.position.set(3,7,5),this.key.castShadow=!0,Object.assign(this.key.shadow.camera,{left:-4.5,right:4.5,top:4.5,bottom:-4.5,near:.1,far:20}),this.key.shadow.camera.updateProjectionMatrix(),this.key.shadow.bias=-18e-5,this.key.shadow.normalBias=.02,this.key.shadow.autoUpdate=!1,this.scene.add(this.key);let r=new eh(0xbacfe8,1.4);r.position.set(-5,3,-2),this.scene.add(r);let i=new eh(0xffffff,1.6);i.position.set(0,4,-6),this.scene.add(i),this.stage=new ui,this.stage.name=`main-menu-motorsport-stage`,this.scene.add(this.stage);let a=new Sf({color:1185820,roughness:.85,metalness:.08,envMapIntensity:.1}),o=new Sf({color:1317406,roughness:.88}),s=new cs({color:3160640}),c=new cs({color:0xff6338}),l=new cs({color:6647929}),u=new Z(new lf(60,60),a);u.rotation.x=-Math.PI/2,u.position.y=-.01,u.receiveShadow=!0,this.stage.add(u);let d=(e,t,n,r=0)=>{let i=new Z(new nu(...e),n);return i.position.set(...t),i.rotation.y=r,this.stage.add(i),i};d([25,8,.2],[0,3.9,-8.7],o);for(let e=-5;e<=5;e++)d([.018,6,.025],[e*2.4,2.9,-8.55],s);for(let e of[-5.1,-3.7,4.7,6.1])d([22,.006,.018],[0,.004,e],s);for(let e of[-6.5,6.5])d([.035,.008,27],[e,.009,0],l);for(let e=0;e<3;e++){let t=d([.13,3.7,.12],[-1.6+e*.7,2,-8.35],c);t.rotation.z=-.42}d([14,.045,.045],[1,4.7,-8.3],l),d([4.8,.009,.045],[0,.014,3.7],c),this.observer=new ResizeObserver(()=>{this.active&&this.resize()})}open(e,t,{quality:n=`high`,paint:r}={}){this.active||(this.active=!0,this.host=e,this.quality=Ty(n),this.saved={exposure:this.renderer.toneMappingExposure,ratio:this.renderer.getPixelRatio(),size:this.renderer.getSize(new G),aria:this.renderer.domElement.getAttribute(`aria-label`)},e.appendChild(this.renderer.domElement),this.renderer.domElement.setAttribute(`aria-label`,`Siêu xe 3D đang chọn — trình diễn Main Menu`),this.renderer.toneMappingExposure=.82,this.renderer.setPixelRatio(Math.min(globalThis.devicePixelRatio||1,this.quality===`medium`?1:1.35)),this.car=x2(this.scene,t,{quality:this.quality===`medium`?`medium`:`high`}),r!=null&&this.car.setColor(r),this.bounds=p4(this.car),this.key.shadow.mapSize.set(this.quality===`medium`?512:1024,this.quality===`medium`?512:1024),this.key.shadow.needsUpdate=!0,this.reducedMotion=globalThis.matchMedia?.(`(prefers-reduced-motion: reduce)`)?.matches??!1,this.elapsed=0,this.renderElapsed=0,this.needsRender=!0,this.observer.observe(e),this.resize(),e.dataset.ready=String(this.car.isReady!==!1),this.stopModelLoading=h4(e,this.car,{onReady:()=>{this.active&&(this.bounds=p4(this.car),this.resize(),this.key.shadow.needsUpdate=!0,this.needsRender=!0)}}))}compose(e=.79){this.camera.position.set(Math.sin(e)*this.distance,1.9+this.distance*.05,Math.cos(e)*this.distance),this.camera.lookAt(this.target),this.camera.updateMatrixWorld()}resize(){if(!this.active)return;let{width:e,height:t}=this.host.getBoundingClientRect();if(e<1||t<1)return;this.renderer.setSize(e,t),this.camera.aspect=e/t,this.camera.updateProjectionMatrix();let n=new K,r=4,i=18;for(let e=0;e<20;e++){this.distance=(r+i)/2,this.compose();let e=1,t=-1,a=1,o=-1;for(let r of[this.bounds.min.x,this.bounds.max.x])for(let i of[this.bounds.min.y,this.bounds.max.y])for(let s of[this.bounds.min.z,this.bounds.max.z])n.set(r,i,s).project(this.camera),e=Math.min(e,n.x),t=Math.max(t,n.x),a=Math.min(a,n.y),o=Math.max(o,n.y);t-e>1.8||o-a>1.5||a<-.78?r=this.distance:i=this.distance}this.distance=i,this.compose(),this.needsRender=!0}update(e){if(!this.active)return!1;let t=W.clamp(e,0,.1);return this.elapsed+=t,this.renderElapsed+=t,!this.needsRender&&(this.reducedMotion||this.renderElapsed<1/30)?!1:(this.renderElapsed%=1/30,this.compose(.79+(this.reducedMotion?0:Math.sin(this.elapsed*.16)*.045)),this.presentation.render(this.scene,this.camera),this.needsRender=!1,!0)}close(){this.active&&(this.active=!1,this.stopModelLoading?.(),this.observer.disconnect(),this.car?.dispose(),this.car=null,this.key.shadow.map?.dispose(),this.key.shadow.map=null,this.renderer.toneMappingExposure=this.saved.exposure,this.renderer.setPixelRatio(this.saved.ratio),this.renderer.setSize(this.saved.size.x,this.saved.size.y),this.saved.aria==null?this.renderer.domElement.removeAttribute(`aria-label`):this.renderer.domElement.setAttribute(`aria-label`,this.saved.aria),delete this.host.dataset.ready,this.raceViewport.appendChild(this.renderer.domElement),this.host=null)}dispose(){this.close(),this.observer.disconnect(),this.scene.traverse(e=>e.shadow?.dispose()),d4(this.scene)}},_4=class extends yi{constructor(){super(),this.name=`RoomEnvironment`,this.position.y=-3.5;let e=new nu;e.deleteAttribute(`uv`);let t=new Sf({side:1}),n=new Sf,r=new wm(0xffffff,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let i=new Z(e,t);i.position.set(-.757,13.219,.717),i.scale.set(31.713,28.305,28.591),this.add(i);let a=new Cc(e,n,6),o=new li;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let s=new Z(e,v4(50));s.position.set(-16.116,14.37,8.208),s.scale.set(.1,2.428,2.739),this.add(s);let c=new Z(e,v4(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let l=new Z(e,v4(17));l.position.set(14.904,12.198,-1.832),l.scale.set(.15,4.265,6.331),this.add(l);let u=new Z(e,v4(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new Z(e,v4(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new Z(e,v4(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function v4(e){return new wf({color:0,emissive:0xffffff,emissiveIntensity:e})}var y4=new Tm(-1,1,1,-1,0,1),b4=new class extends go{constructor(){super(),this.setAttribute(`position`,new X([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new X([0,2,0,0,2,0],2))}},x4=class{constructor(e){this._mesh=new Z(b4,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,y4)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},S4={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},C4=class{constructor(e){this.renderer=e,e.info.autoReset=!1,this.size=new G,this.quality=`high`;let t=new _4,n=new e_(e);this.environment=n.fromScene(t,.055),t.dispose(),n.dispose(),this.target=new ar(1,1,{type:y,depthTexture:new El(1,1,_),samples:4}),this.uniforms={..._f.clone(S4.uniforms),tDepth:{value:this.target.depthTexture},inverseProjection:{value:new J},resolution:{value:new G(1,1)},strength:{value:.3}},this.material=new xf({name:`ArcadeAOOutput`,uniforms:this.uniforms,defines:{ACES_FILMIC_TONE_MAPPING:``,SRGB_TRANSFER:``},glslVersion:yt,vertexShader:S4.vertexShader.replaceAll(`attribute `,`in `).replaceAll(`varying `,`out `),fragmentShader:S4.fragmentShader.replaceAll(`varying `,`in `).replaceAll(`texture2D(`,`texture(`).replaceAll(`gl_FragColor`,`outColor`).replace(`uniform sampler2D tDiffuse;`,`out vec4 outColor; uniform sampler2D tDiffuse;`).replace(`void main() {`,`
      uniform sampler2D tDepth; uniform mat4 inverseProjection; uniform vec2 resolution; uniform float strength;
      vec3 positionAt(vec2 uv){float d=textureLod(tDepth,uv,0.0).x;vec4 p=inverseProjection*vec4(uv*2.0-1.0,d*2.0-1.0,1.0);return p.xyz/p.w;}
      float ambientOcclusion(vec2 uv){
        float depth=textureLod(tDepth,uv,0.0).x;if(depth>.99998)return 1.0;
        vec3 p=positionAt(uv),n=normalize(cross(positionAt(uv+vec2(1.0/resolution.x,0.0))-p,positionAt(uv+vec2(0.0,1.0/resolution.y))-p));if(n.z<0.0)n=-n;
        float occlusion=0.0;float pixelRadius=clamp(110.0/max(2.0,-p.z),1.0,22.0);
        float angle=.35;
        for(int i=0;i<12;i++){
          float a=angle+float(i)*2.399963,rr=sqrt((float(i)+.5)/12.0)*pixelRadius;
          vec2 q=clamp(uv+vec2(cos(a),sin(a))*rr/resolution,vec2(.001),vec2(.999));
          vec3 delta=positionAt(q)-p;float dist=length(delta);
          occlusion+=max(0.0,dot(n,delta/max(.001,dist))-.12)*(1.0-smoothstep(.04,2.2,dist));
        }
        return clamp(1.0-occlusion*strength*.6,.72,1.0);
      }
    
void main() {`).replace(`outColor = texture( tDiffuse, vUv );`,`outColor = texture( tDiffuse, vUv );outColor.rgb *= ambientOcclusion(vUv);`),depthTest:!1,depthWrite:!1}),this.quad=new x4(this.material)}setQuality(e){this.quality=Ty(e),this.uniforms.strength.value=this.quality===`ultra`?.28:.2,Ey(this.quality).ao||this.target.setSize(1,1)}attach(e,t=!1){e.environment=this.environment.texture,e.environmentIntensity=t?.42:.64}render(e,t){let n=this.renderer;if(n.info.reset(),!Ey(this.quality).ao){n.render(e,t);return}n.getDrawingBufferSize(this.size),(this.target.width!==this.size.x||this.target.height!==this.size.y)&&this.target.setSize(this.size.x,this.size.y),this.uniforms.tDiffuse.value=this.target.texture,this.uniforms.tDepth.value=this.target.depthTexture,this.uniforms.toneMappingExposure.value=n.toneMappingExposure,this.uniforms.inverseProjection.value.copy(t.projectionMatrixInverse),this.uniforms.resolution.value.copy(this.size);let r=n.getRenderTarget();n.setRenderTarget(this.target),n.render(e,t),n.setRenderTarget(r),this.quad.render(n)}dispose(){this.target.dispose(),this.quad.dispose(),this.material.dispose(),this.environment.dispose()}},w4=[{id:`coastal`,name:`COASTAL HIGHWAY`,title:`Đại lộ ven biển`,difficulty:`Dễ`,level:1,width:22,seed:17,accent:`#57d5dd`,weather:`NẮNG VEN BIỂN`,temperature:`27°`,description:`Lướt qua biển xanh, cầu vượt mặt nước và những khúc cua rộng.`,tags:`Biển xanh · Cầu vượt · Cua rộng`,sky:0xa9d9ed,ground:0xc6bb8b,points:[[0,7,0],[0,7,-170],[-80,10,-290],[-260,16,-320],[-440,18,-230],[-470,12,-40],[-350,7,100],[-170,7,210],[30,7,160],[80,7,65]]},{id:`mountain`,name:`MOUNTAIN PASS`,title:`Đèo mây`,difficulty:`Khó`,level:3,width:14,seed:43,accent:`#b5c9f1`,weather:`GIÓ TRÊN ĐỈNH`,temperature:`14°`,description:`Leo dốc, ôm cua tay áo và chinh phục con đèo giữa các vách núi.`,tags:`Dốc cao · Cua tay áo · Vách đá`,sky:0xb8cbdc,ground:7832426,points:[[0,18,0],[0,23,-130],[-65,38,-210],[-190,52,-220],[-240,63,-280],[-190,76,-340],[-60,87,-360],[10,99,-435],[-80,110,-510],[-290,100,-510],[-405,79,-385],[-430,55,-180],[-340,34,20],[-160,18,100]]},{id:`desert`,name:`DESERT CANYON`,title:`Hẻm núi cát`,difficulty:`Trung bình`,level:2,width:21,seed:79,accent:`#f1b66f`,weather:`NẮNG SA MẠC`,temperature:`36°`,description:`Tăng tốc trên cao nguyên cát, băng qua các khối đá đỏ hùng vĩ.`,tags:`Sa mạc · Hẻm núi · Địa hình rộng`,sky:0xe9c7a4,ground:0xc99a62,points:[[0,0,0],[0,0,-220],[-90,0,-340],[-310,0,-350],[-440,0,-240],[-370,0,-120],[-480,0,35],[-365,0,200],[-140,0,230],[65,0,140],[100,0,45]]},{id:`city`,name:`CITY NIGHT`,title:`Thành phố không ngủ`,difficulty:`Trung bình`,level:2,width:18,seed:101,accent:`#d17fff`,weather:`ĐÊM ĐÔ THỊ`,temperature:`22°`,description:`Đua dưới ánh đèn neon, qua các đại lộ và góc phố giữa những tòa cao ốc.`,tags:`Ban đêm · Neon · Góc phố`,sky:725031,ground:2107191,points:[[0,0,0],[0,0,-200],[-55,0,-255],[-250,0,-255],[-310,0,-310],[-480,0,-310],[-535,0,-235],[-535,0,85],[-470,0,155],[-280,0,155],[-215,0,80],[-70,0,80]]},{id:`forest`,name:`FOREST CIRCUIT`,title:`Vòng đua rừng xanh`,difficulty:`Khó`,level:3,width:16,seed:29,accent:`#8bd09b`,weather:`NẮNG XUYÊN RỪNG`,temperature:`24°`,description:`Len giữa rừng thông dày, nối tiếp các khúc cua chữ S và khoảng rừng thoáng.`,tags:`Rừng thông · Cua chữ S · Kỹ thuật`,sky:0xc9e0d7,ground:6587211,points:[[0,0,0],[0,0,-135],[-48,0,-235],[-170,0,-260],[-285,0,-190],[-300,0,-70],[-230,0,0],[-210,0,115],[-110,0,180],[20,0,145],[62,0,70]]}],T4=e=>w4.find(t=>t.id===e)||w4[0],E4=Object.freeze({quick:{name:`QUICK RACE`,label:`Đua nhanh`,tag:`VÀO ĐUA NGAY`,description:`Chọn siêu xe, chọn đường. Đối đầu cùng tối đa 7 tay đua AI.`},championship:{name:`CHAMPIONSHIP`,label:`Giải vô địch`,tag:`5 CHẶNG · 1 CHIẾC CÚP`,description:`Chinh phục World Tour. Tích điểm qua năm chặng để nâng cúp vô địch.`},trial:{name:`TIME TRIAL`,label:`Đua tính giờ`,tag:`BẠN VÀ ĐỒNG HỒ`,description:`Đường đua dành riêng cho bạn. Phá kỷ lục và tìm vòng chạy hoàn hảo.`}}),e3=e=>Math.max(1,Math.min(9,Math.floor(Number(e)||3)));function t3(e={}){let t=Object.hasOwn(E4,e.mode)?e.mode:`quick`,n=Number(e.opponents);return{mode:t,laps:e3(e.laps),opponents:t===`trial`?0:Number.isFinite(n)?Math.max(1,Math.min(7,Math.floor(n))):7,difficulty:t!==`trial`&&[`easy`,`normal`,`hard`].includes(e.difficulty)?e.difficulty:`normal`}}var n3=(e,t)=>{let n=t3(t);return[n.mode,e,n.laps,n.opponents,n.difficulty].join(`:`)},r3=Object.freeze([25,18,15,12,10,8,6,4]);function i3(e=w4[0].id){let t=w4.map(e=>e.id),n=Math.max(0,t.indexOf(e));return[...t.slice(n),...t.slice(0,n)]}var a3=class e{constructor(e={},t=`aventador`,n=w4[0].id){this.setup=t3({...e,mode:`championship`}),this.carId=t,this.tracks=i3(n),this.index=0,this.rounds=[]}get complete(){return this.rounds.length===this.tracks.length}get scored(){return this.rounds.length>this.index}get trackId(){return this.tracks[this.index]}record(e){if(this.scored||this.complete||!Array.isArray(e)||e.length!==this.setup.opponents+1)return!1;let t=new Set(e.map(e=>e.id)),n=new Set(e.map(e=>e.rank));return t.size!==e.length||n.size!==e.length||!t.has(`player`)||e.some(t=>!(e=>e===`player`||/^ai-[1-7]$/.test(e))(t.id)||t.id!==`player`&&Number(t.id.slice(3))>this.setup.opponents||!Number.isInteger(t.rank)||t.rank<1||t.rank>e.length||!t.dnf&&!(Number.isFinite(t.finishTime)&&t.finishTime>0))?!1:(this.rounds.push({trackId:this.trackId,rows:e.map(e=>({id:e.id,rank:e.rank,dnf:!!e.dnf,finishTime:e.dnf?null:e.finishTime,points:e.dnf?0:r3[e.rank-1]}))}),!0)}next(){return!this.scored||this.complete?!1:(this.index++,!0)}standings(){let e=[`player`,...Array.from({length:this.setup.opponents},(e,t)=>`ai-`+(t+1))].map(e=>({id:e,points:0,wins:0,finishes:Array(8).fill(0),time:0,lastPoints:0}));for(let t of this.rounds)for(let n of t.rows){let t=e.find(e=>e.id===n.id);t.points+=n.points,t.lastPoints=n.points,n.dnf||(t.finishes[n.rank-1]++,t.time+=n.finishTime,n.rank===1&&t.wins++)}return e.sort((e,t)=>{if(t.points!==e.points)return t.points-e.points;for(let n=0;n<8;n++)if(t.finishes[n]!==e.finishes[n])return t.finishes[n]-e.finishes[n];return e.time-t.time||e.id.localeCompare(t.id)}),e.map((e,t)=>({...e,rank:t+1}))}static restore(t){try{if(!t||!Array.isArray(t.rounds)||t.rounds.length>5||!Number.isInteger(t.index))return null;let n=new e(t.setup,t.carId,t.tracks?.[0]);if(t.tracks!==void 0&&(!Array.isArray(t.tracks)||t.tracks.length!==n.tracks.length||t.tracks.some((e,t)=>e!==n.tracks[t])))return null;for(let e of t.rounds){if(e.trackId!==n.trackId||!n.record(e.rows))return null;n.rounds.length<t.rounds.length&&n.next()}let r=Math.max(0,n.rounds.length-1);return t.index!==r&&t.index!==n.rounds.length||t.index>=5?null:(n.index=t.index,n)}catch{return null}}},o3=`ha-arcade-profile-v1`,s3=e=>Number.isFinite(e)&&e>0,c3=class{constructor(e){this.storage=e;let t;try{t=JSON.parse((e??globalThis.localStorage)?.getItem(o3)||`null`)}catch{}this.settings=t3(t?.settings),this.records={},this.trialLaps={};for(let[e,n]of Object.entries(t?.records||{}).slice(0,2e3))/^(quick|trial|championship):[a-z]+:[1-9]:[0-7]:(easy|normal|hard)$/.test(e)&&s3(n?.total)&&(this.records[e]={total:n.total,bestLap:s3(n.bestLap)?n.bestLap:null,carId:n.carId==null?null:Cy(n.carId).id});for(let e of w4){let n=t?.trialLaps?.[e.id];s3(n?.time)&&(this.trialLaps[e.id]={time:n.time,carId:Cy(n.carId).id})}let n=e=>Math.max(0,Math.min(1e9,Math.floor(Number(e)||0)));this.stats={races:n(t?.stats?.races),wins:n(t?.stats?.wins),cups:n(t?.stats?.cups)},this.championship=a3.restore(t?.championship),this.saveFailed=!1;let r=!1,i=t=>{try{return Number((e??globalThis.localStorage)?.getItem(t))}catch{return NaN}};for(let e of w4)for(let t of[`trial`,`quick`])for(let n of t===`trial`?[`normal`]:[`easy`,`normal`,`hard`])for(let a=t===`trial`?0:1;a<=(t===`trial`?0:7);a++){let o=n3(e.id,{mode:t,laps:3,opponents:a,difficulty:n}),s=i(`ha-best-manual-v1-`+e.id+(a?`-`+n+`-`+a:``));s3(s)&&(!this.records[o]||s<this.records[o].total)&&(this.records[o]={total:s,bestLap:null,carId:null},r=!0)}r&&this.save()}save(){try{(this.storage??globalThis.localStorage)?.setItem(o3,JSON.stringify({settings:this.settings,records:this.records,trialLaps:this.trialLaps,stats:this.stats,championship:this.championship})),this.saveFailed=!1}catch{this.saveFailed=!0}}setSettings(e){this.settings=t3(e),this.save()}best(e,t){return this.records[n3(e,t)]?.total??null}recordLap(e,t,n){return!s3(t)||this.trialLaps[e]?.time<=t?!1:(this.trialLaps[e]={time:t,carId:Cy(n).id},this.save(),!0)}recordRace(e,t,n){if(!s3(n.finishTime))return!1;let r=n3(e,t),i=this.records[r],a=!i||n.finishTime<i.total;return a&&(this.records[r]={total:n.finishTime,bestLap:n.bestLap,carId:n.carId}),this.stats.races++,n.rank===1&&t.mode!==`trial`&&this.stats.wins++,this.save(),a}},l3=class{constructor(e){this.game=e,this.profile=new c3(e.storage),this.setup={...this.profile.settings},this.cup=this.profile.championship,this.setup.mode===`championship`&&!this.cup&&(this.setup={...this.setup,mode:`quick`}),this.draft={...this.setup},this.returnScreen=null}config(){return{...this.setup,playMode:this.setup.mode,stage:this.setup.mode===`championship`?this.cup?.index+1:null}}home(){let e=this.game;[`racing`,`countdown`].includes(e.state.mode)&&e.pause(),e.input.clear(),e.audio?.silence(),e.ui.showHome(this.profile,e.selectedCar,e.state.mode===`paused`)}chooseMode(e){let t=this.game;[`racing`,`countdown`].includes(t.state.mode)&&t.pause(),this.draft=t3({...this.profile.settings,mode:e}),t.previewTrackId=t.track.definition.id,this.showSetup()}showSetup(){let e=this.game;e.ui.showTracks(e.previewTrackId,e.previewImages,{...this.draft,arcade:!0,carId:e.selectedCar})}start(e){let t=this.game;e=e??t.previewTrackId??t.track.definition.id;let n=function(e,t,n){return xy.some(t=>t.id===e)?w4.some(e=>e.id===t)?!n||!Object.hasOwn(E4,n.mode)?`Chế độ đua không hợp lệ. Hãy chọn lại từ menu chính.`:!Number.isInteger(n.laps)||n.laps<1||n.laps>9?`Số vòng phải là số nguyên từ 1 đến 9.`:n.mode===`trial`?null:[`easy`,`normal`,`hard`].includes(n.difficulty)?!Number.isInteger(n.opponents)||n.opponents<1||n.opponents>7?`Hãy chọn từ 1 đến 7 xe đối thủ AI.`:null:`Hãy chọn độ khó AI: Easy, Normal hoặc Hard.`:`Chưa chọn đường đua hợp lệ. Hãy chọn một trong 5 chặng.`:`Chưa chọn siêu xe hợp lệ. Hãy mở Garage và chọn xe.`}(t.selectedCar,e,this.draft);return n?(t.ui.showTrackError?.(n),!1):(t.previewTrackId=e,this.setup=t3(this.draft),this.profile.setSettings(this.setup),this.setup.mode===`championship`&&(this.cup=new a3(this.setup,t.selectedCar,e),this.profile.championship=this.cup,this.profile.save(),e=this.cup.trackId),t.raceOptions={opponents:this.setup.opponents,difficulty:this.setup.difficulty},t.save(`ha-race-opponents`,this.setup.opponents),t.save(`ha-ai-difficulty`,this.setup.difficulty),t.selectTrack(e),t.begin(),!0)}resumeCup(){this.cup&&(this.cup.scored?this.showCup():(this.setup={...this.cup.setup},this.game.equipCar(this.cup.carId),this.startStage()))}startStage(){let e=this.game;this.profile.setSettings(this.setup),e.raceOptions={opponents:this.setup.opponents,difficulty:this.setup.difficulty},e.selectTrack(this.cup.trackId),e.begin()}showCup(){this.game.ui.showChampionship(this.cup)}afterReset(e){e.setup={...this.setup},e.cup=this.setup.mode===`championship`?this.cup:null,this.game.ui.setLapRecord?.(this.profile.trialLaps[this.game.track.definition.id]?.time??null)}onFinish(){let e=this.game,t=e.race;t.playMode===`trial`&&(e=>Number.isFinite(e)&&e>0)(t.player.bestLap)&&(this.profile.recordLap(e.track.definition.id,t.player.bestLap,t.player.carId),e.ui.setLapRecord?.(this.profile.trialLaps[e.track.definition.id].time));let n=this.profile.recordRace(e.track.definition.id,t.setup,t.player);return e.best=this.profile.best(e.track.definition.id,t.setup),n}afterStep(){let e=this.game,t=e.race,n=t.player;t.playMode===`trial`&&n.bestLap!==null&&this.profile.recordLap(e.track.definition.id,n.bestLap,n.carId)&&e.ui.setLapRecord?.(n.bestLap),t.phase===`complete`&&t.cup&&t.cup===this.cup&&!this.cup.scored&&this.cup.record(t.results())&&(this.cup.complete&&this.cup.standings()[0].id===`player`&&this.profile.stats.cups++,this.profile.save()),e.ui.setSaveStatus?.(this.profile.saveFailed)}resultData(){let e=this.game,t=e.race;return{playMode:t.playMode,laps:t.laps,bestLap:t.player.bestLap,lapRecord:this.profile.trialLaps[e.track.definition.id]?.time??null,championship:t.cup!==null&&!!t.cup}}auxiliaryReturn(){let e=this.game.ui.screen?.();[`home`,`tracks`,`championship`].includes(e)&&(this.returnScreen=e)}restoreScreen(){let e=this.returnScreen;return this.returnScreen=null,e===`home`&&this.home(),e===`tracks`&&this.showSetup(),e===`championship`&&this.showCup(),!!e}action(e,t){let n=this.game;return[`garage`,`menu-garage`,`help`,`settings`].includes(e)?(this.auxiliaryReturn(),!1):e===`home`||e===`return-menu`?(this.home(),!0):e===`mode-select`?(this.chooseMode(t.dataset.mode),!0):e===`track`?(this.chooseMode(this.setup.mode),!0):e===`track-preview`?(n.previewTrackId=T4(t.dataset.track).id,this.showSetup(),!0):e===`race-config`?(this.draft=t3({...this.draft,...n.ui.getRaceOptions()}),n.ui.updateSetup?.(this.draft),!0):e===`track-equip`?(this.start(n.previewTrackId??t?.dataset.track),!0):e===`championship-resume`?(this.resumeCup(),!0):e===`championship-table`?(this.cup?.scored&&this.showCup(),!0):e===`championship-next`?(this.cup?.next()&&(this.setup={...this.cup.setup},n.equipCar(this.cup.carId),this.profile.save(),this.startStage()),!0):e===`restart`&&n.race.cup?.scored?(this.showCup(),!0):!1}};function u3(e){let t=T4(e),n=t.width,r=n/2+2.8,i=new hu(t.points.map(e=>new K(...e)),!0,`centripetal`);i.arcLengthDivisions=3e3;let a=i.getLength(),o=new K(0,1,0),s=(e,t=0)=>{e=(e%1+1)%1;let n=i.getPointAt(e),r=i.getTangentAt(e).normalize(),a=new K().crossVectors(r,o).normalize(),s=new K().crossVectors(a,r).normalize(),c=new pn().setFromRotationMatrix(new J().makeBasis(a.clone().negate(),s,r));return n.addScaledVector(a,t),{position:n,tangent:r,right:a,up:s,quaternion:c}};return{definition:t,curve:i,length:a,width:n,barrierOffset:r,offsetLimit:r-1.7,frame:s,checkpoints:[.16,.33,.5,.67,.84],samples:Array.from({length:720},(e,t)=>s(t/720).position)}}function d3(e,t,n,r=0){let i=e.barrierOffset+r+2;return e.samples.every((r,a)=>{let o=e.samples[(a+1)%e.samples.length],s=o.x-r.x,c=o.z-r.z,l=W.clamp(((t-r.x)*s+(n-r.z)*c)/(s*s+c*c||1),0,1);return(t-r.x-s*l)**2+(n-r.z-c*l)**2>i**2})}var f3,p3=(e,t,n)=>Math.max(t,Math.min(n,e));function m3(e,t,n){let r=Math.imul(e+n,374761393)^Math.imul(t+31,668265263);return(((r=Math.imul(r^r>>>13,0x4bf19f61))^r>>>16)>>>0)/0xffffffff}function h3(e,t,n,r,i){let a=e*n,o=t*r,s=Math.floor(a),c=Math.floor(o),l=a-s,u=o-c,d=l*l*(3-2*l),f=u*u*(3-2*u),p=(e,t)=>m3((e+n)%n,(t+r)%r,i);return(p(s,c)*(1-d)+p(s+1,c)*d)*(1-f)+(p(s,c+1)*(1-d)+p(s+1,c+1)*d)*f}var g3=Object.freeze({coastal:{color:6187118,dry:.93,wet:.43,wear:.55},mountain:{color:5001816,dry:.94,wet:.45,wear:.95},desert:{color:6446681,dry:.95,wet:.46,wear:.6},city:{color:3489095,dry:.9,wet:.39,wear:.8},forest:{color:5332054,dry:.92,wet:.43,wear:.7}}),_3={medium:{grain:.55,bump:.009,anisotropy:2},high:{grain:.8,bump:.013,anisotropy:4},ultra:{grain:1,bump:.016,anisotropy:8}};function v3(e,t){let n=e.userData.roadSurface;if(!n)return;let r=Ty(t);if(n.quality===r)return;n.quality=r;let i=_3[r];n.uniforms.roadDetail.value=i.grain,e.bumpScale=i.bump;for(let t of[e.map,e.roughnessMap])t.anisotropy!==i.anisotropy&&(t.anisotropy=i.anisotropy,t.needsUpdate=!0)}function y3(e,t=0,n=0,r=0){let i=e.userData.roadSurface;if(i)for(let[e,a]of[[`roadWetness`,t],[`roadDust`,n],[`roadNight`,r]]){let t=i.uniforms[e],n=W.clamp(a,0,1);(n===0||n===1?t.value!==n:Math.abs(t.value-n)>1e-5)&&(t.value=n)}}function b3(e){let t=g3[e.definition.id]||g3.coastal,{map:n,surface:r,tiles:i}=function(e){let t=function(){if(f3)return f3;let e=new Uint8Array(512**2*4),t=new Uint8Array(e.length);for(let n=0;n<512;n++)for(let r=0;r<512;r++){let i=r/512,a=n/512,o=(n*512+r)*4,s=m3(r,n,31415)*2-1,c=h3(i,a,16,16,73)*2-1,l=h3(i,a,4,4,101)*2-1,u=h3(i,a,32,2,47),d=Math.round(p3(228+s*10+c*7+l*4-u*3,199,251));e.set([d,d,d,255],o),t.set([Math.round(128+s*21+c*4),Math.round(p3(225+c*17+s*5-u*17,179,249)),Math.round(128+l*100),255],o)}return f3={albedo:e,surface:t}}(),n=Math.max(1,Math.round(e/5)),r=(t,r,i)=>{let a=new dc(t,512,512,D);return a.name=i,a.colorSpace=r,a.wrapS=a.wrapT=lc,a.minFilter=d,a.magFilter=l,a.generateMipmaps=!0,a.repeat.set(1,n*5/e),a.needsUpdate=!0,a};return{map:r(t.albedo,pt,`asphalt-color`),surface:r(t.surface,``,`asphalt-height-roughness-macro`),tiles:n}}(e.length),a=new Sf({name:`Procedural asphalt · `+e.definition.id,color:t.color,roughness:t.dry,metalness:0,map:n,bumpMap:r,roughnessMap:r,bumpScale:.013}),o=e.definition.id===`city`,s={roadSurfaceMap:{value:r},roadDetail:{value:.8},roadWetness:{value:0},roadDust:{value:0},roadNight:{value:0},roadWear:{value:t.wear},roadScale:{value:new rr(e.width/2,i,e.length,Math.max(1,Math.round(e.length/90)))},roadSeed:{value:e.definition.seed*.071}},c=a.userData.roadSurface={version:1,profile:t,uniforms:s,quality:null,neon:null};if(a.onBeforeCompile=e=>{Object.assign(e.uniforms,s),e.fragmentShader=`uniform sampler2D roadSurfaceMap;
      uniform float roadDetail,roadWetness,roadDust,roadNight,roadWear,roadSeed;
      uniform vec4 roadScale;
      ${o?`uniform sampler2D roadNeonMap;`:``}
      `+e.fragmentShader,e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,`vec3 roadBaseColor=diffuseColor.rgb;
      #include <map_fragment>
      diffuseColor.rgb=mix(roadBaseColor*.78,diffuseColor.rgb,roadDetail);
      vec2 roadMacroUv=vec2(vMapUv.x*.31+roadSeed,vMapUv.y*roadScale.w/roadScale.y+roadSeed*.37);
      float roadMacro=texture2D(roadSurfaceMap,roadMacroUv).b;
      float roadEdge=smoothstep(.68,1.0,abs(vMapUv.x*5.0)/roadScale.x);
      diffuseColor.rgb*=mix(.88,1.12,roadMacro);
      diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.14,1.06,.95),roadEdge*roadDust*.6);
    `),e.fragmentShader=e.fragmentShader.replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
      roughnessFactor=clamp(roughnessFactor+(1.0-smoothstep(.2,.78,roadMacro))*roadWetness*.14-(roadMacro-.5)*roadWear*.035,.26,.98);
    `),o&&(e.uniforms.roadNeonMap=s.roadNeonMap,e.fragmentShader=e.fragmentShader.replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
        if(roadWetness>.001&&roadNight>.001){
          vec2 roadLights=texture2D(roadNeonMap,vec2(fract(vMapUv.y/roadScale.y),.5)).rg;
          float roadSide=vMapUv.x*5.0/roadScale.x;
          float leftLobe=exp(-pow((roadSide+.72)*1.8,2.0));
          float rightLobe=exp(-pow((roadSide-.72)*1.8,2.0));
          float roadFresnel=pow(1.0-clamp(dot(normal,normalize(vViewPosition)),0.0,1.0),2.0);
          vec3 roadGlow=vec3(.40,.08,.65)*roadLights.r*leftLobe+vec3(.03,.50,.65)*roadLights.g*rightLobe+vec3(.10,.07,.035)*dot(roadLights,vec2(.5));
          reflectedLight.indirectSpecular+=roadGlow*roadWetness*roadNight*roadFresnel*(1.0-roughnessFactor)*(.4+roadMacro*.6);
        }
      `))},o){let e=new dc(new Uint8Array(2048),512,1);e.name=`city-road-neon-footprints`,e.colorSpace=``,e.wrapS=lc,e.minFilter=d,e.magFilter=l,e.generateMipmaps=!0,e.needsUpdate=!0,c.neon=e,s.roadNeonMap={value:e};let t=!1;a.addEventListener(`dispose`,()=>{t||(t=!0,e.dispose())})}return a.customProgramCacheKey=()=>o?`asphalt-v1-city`:`asphalt-v1`,v3(a,`high`),a}function x3(e){let t=new Set,n=new Set,r=new Set;e.traverse(e=>{e.isInstancedMesh&&e.dispose(),e.geometry&&t.add(e.geometry);for(let t of[e.material].flat().filter(Boolean)){n.add(t);for(let e of Object.values(t))e?.isTexture&&r.add(e)}}),t.forEach(e=>e.dispose()),r.forEach(e=>e.dispose()),n.forEach(e=>e.dispose()),e.removeFromParent()}function S3(e,t,{roadMaterial:n=b3}={}){let r=u3(t),{frame:i,length:a,width:o,barrierOffset:s}=r,c=o/2,l=new ui;l.name=`world-${r.definition.id}`,e.add(l);let u=(e,t={})=>new Sf({color:e,roughness:.88,...t});function d(e,t,n,r=.04,o=!1){let s=[],c=[],u=[],d=[];for(let n=0;n<720;n++){let o=new Y(Math.floor(n/4)%2?0xf2eee0:0xe85b3c);for(let[l,d]of[[n/720,e],[n/720,t],[(n+1)/720,e],[(n+1)/720,t]]){let e=i(l,d).position;s.push(e.x,e.y+r,e.z),c.push(o.r,o.g,o.b),u.push(d/5,l*a/5)}let l=n*4;d.push(l,l+1,l+2,l+1,l+3,l+2)}let f=new go;f.setAttribute(`position`,new X(s,3)),f.setAttribute(`uv`,new X(u,2)),o&&f.setAttribute(`color`,new X(c,3)),f.setIndex(d),f.computeVertexNormals();let p=new Z(f,n);return p.receiveShadow=!0,l.add(p),p}if(r.definition.id!==`coastal`&&d(-s-5,s+5,u(r.definition.ground),-.16),r.definition.id===`mountain`){let e=[],t=[];for(let n of[-1,1])for(let r=0;r<720;r++){let a=i(r/720,n*(s+5)).position,o=i((r+1)/720,n*(s+5)).position,c=e.length/3;e.push(a.x,a.y-.16,a.z,o.x,o.y-.16,o.z,a.x,a.y-18,a.z,o.x,o.y-18,o.z),t.push(c,c+1,c+2,c+1,c+3,c+2)}let n=new go;n.setAttribute(`position`,new X(e,3)),n.setIndex(t),n.computeVertexNormals(),l.add(new Z(n,u(6911336,{side:2})))}d(-s,s,u(8947064),.015);let f=n(r);d(-c,c,f,.05);let p=u(0xffffff,{vertexColors:!0}),m=u(0xf3f0dd);d(-c-.85,-c,p,.07,!0),d(c,c+.85,p,.07,!0),d(-c+.35,-c+.48,m,.075),d(c-.48,c-.35,m,.075);let h=new li;function g(e,t,n,r,a){let o=i(n,r);h.position.copy(o.position),h.position.y+=a,h.quaternion.copy(o.quaternion),h.scale.set(1,1,1),h.updateMatrix(),e.setMatrixAt(t,h.matrix)}let _=Math.floor(a/10),v=new Cc(new nu(.16,.015,4),m,_);for(let e=0;e<_;e++)g(v,e,e/_,0,.09);l.add(v);let y=Math.round(o),b=new Cc(new nu(o/y,.018,1),u(0xffffff),y*2);for(let e=0;e<y*2;e++){let t=Math.floor(e/y),n=e%y;g(b,e,t/a,(n+.5)*o/y-c,.1),b.setColorAt(e,new Y((t+n)%2?0xf5f1e8:2107185))}l.add(b);let x=u(0xadb8bd,{metalness:.55,roughness:.45}),S=Math.ceil(a/4),C=new Cc(function(e){let t=new nd;t.moveTo(-.1,-.35),t.lineTo(.1,-.35),t.quadraticCurveTo(.18,-.32,.1,-.21),t.lineTo(-.035,-.07),t.quadraticCurveTo(-.075,0,-.035,.07),t.lineTo(.1,.21),t.quadraticCurveTo(.18,.32,.1,.35),t.lineTo(-.1,.35),t.lineTo(-.15,.29),t.lineTo(-.15,.22),t.lineTo(-.055,.065),t.lineTo(-.055,-.065),t.lineTo(-.15,-.22),t.lineTo(-.15,-.29),t.closePath();let n=new sf(t,{depth:e,bevelEnabled:!1,curveSegments:5,steps:1});return n.translate(0,0,-e/2),n}(a/S+.12),x,S*2),w=new Cc(new n4(.2,1.25,.2,2,.025),x,S*2);for(let e=0;e<S;e++)for(let t=0;t<2;t++)g(C,e*2+t,e/S,(t?1:-1)*s,.9),g(w,e*2+t,e/S,(t?1:-1)*s,.6);l.add(C,w);let T=u(2505536,{metalness:.5}),E=u(6216675,{emissive:3062728,emissiveIntensity:.55});function D(e,t,n){let r=new ui,a=i(e),c=t?8:6.6,u=s*2+1.2;for(let e of[-u/2,u/2]){let n=new Z(new n4(t?.65:.25,c,.45,2,.04),t?T:E);n.position.set(e,c/2,0),n.castShadow=t,r.add(n)}let d=new Z(new n4(u+.5,t?1.5:.16,.5,2,.04),t?T:E);d.position.y=c,r.add(d);let f=document.createElement(`canvas`);f.width=1024,f.height=128;let p=f.getContext(`2d`);p.fillStyle=t?`#203238`:`#14535d`,p.fillRect(0,0,1024,128),p.fillStyle=t?`#ff723a`:`#8fffff`,p.fillRect(0,0,14,128),p.fillStyle=`#fff`,p.textAlign=`center`,p.font=`bold 56px Arial`,p.fillText(t?`XUẤT PHÁT / ĐÍCH`:`CHECKPOINT ${String(n+1).padStart(2,`0`)}`,512,84);let m=new Tl(f);m.colorSpace=pt;for(let e of[-1,1]){let n=new Z(new lf(t?o:6,t?1.3:.75),new cs({map:m}));n.position.set(0,t?c:c-.5,e*.27),e<0&&(n.rotation.y=Math.PI),r.add(n)}r.position.copy(a.position),r.quaternion.copy(a.quaternion),l.add(r)}return D(0,!0,0),r.checkpoints.forEach((e,t)=>D(e,!1,t)),function(e,t){let n=new Sf({color:8295837,metalness:.7,roughness:.36}),r=new Sf({color:0xffa22f,emissive:0xff831d,emissiveIntensity:.35}),i=new Sf({color:1384490,roughness:.5}),a=new li,o=[],s=[[],[]],c=[],l=(e,t,n)=>{a.position.copy(n.position),a.position.y+=n.y,a.quaternion.copy(n.quaternion),a.scale.set(1,1,1),a.updateMatrix(),e.setMatrixAt(t,a.matrix)},u=Math.ceil(e.length/8);for(let t=0;t<u;t++)for(let n of[-1,1]){let r=e.frame(t/u,n*e.barrierOffset);o.push({...r,y:.98})}let d=new iu(.043,.043,.06,6);d.rotateZ(Math.PI/2);let f=new Cc(d,n,o.length);o.forEach((e,t)=>l(f,t,e)),t.add(f);for(let t=0;t<e.length/32;t++){let n=t*32/e.length;e.frame(n);let r=e.frame(n-.007).tangent,i=e.frame(n+.007).tangent,a=r.clone().cross(i).y;if(Math.abs(a)<.033)continue;let o=a>0?-1:1,l={...e.frame(n,o*(e.barrierOffset+1.75)),y:2.1};s[+(a>0)].push(l),c.push({...l,y:.95})}let p=new Cc(new iu(.065,.09,1.9,12),n,c.length);c.forEach((e,t)=>l(p,t,e)),t.add(p);let m=s.flat(),h=new Cc(new n4(1.75,.9,.12,2,.07),r,m.length);m.forEach((e,t)=>l(h,t,e)),t.add(h);for(let e=0;e<2;e++){let n=e?1:-1,r=new nd;r.moveTo(n*-.4,-.27),r.lineTo(n*.02,-.27),r.lineTo(n*.4,0),r.lineTo(n*.02,.27),r.lineTo(n*-.4,.27),r.lineTo(n*-.04,0),r.closePath();let a=new sf(r,{depth:.15,bevelEnabled:!0,bevelSize:.01,bevelThickness:.01,bevelSegments:2});a.translate(0,0,-.075);let o=new Cc(a,i,s[e].length);s[e].forEach((e,t)=>l(o,t,e)),t.add(o)}}(r,l),{...r,group:l,roadMaterial:f,dispose(){x3(l)}}}function C3(e,t){if(!Number.isFinite(e.heading)){let n=t.frame(e.distance/t.length).tangent;e.heading=Math.atan2(n.x,n.z)}}function w3(e,t){let n=e.frame((t.distance??t.progress*e.length)/e.length,t.offset);if(!Number.isFinite(t.heading)||t.finishTime!=null)return n;let r=new K(Math.sin(t.heading),0,Math.cos(t.heading)),i=n.up||new K(0,1,0);return r.y=-(r.x*i.x+r.z*i.z)/i.y,n.tangent.copy(r.normalize()),n.right.crossVectors(n.tangent,i).normalize(),n.quaternion.setFromRotationMatrix(new J().makeBasis(n.right.clone().negate(),i,n.tangent)),n}var T3=class{constructor(e){this.length=e.length,this.points=e.checkpoints,this.reset()}reset(){this.started=!1,this.completed=0,this.next=0,this.missed=!1}advance(e,t,n=!0){if(!(t<=e))for(let r=Math.floor(e/this.length);r<=Math.floor(t/this.length);r++)for(let[i,a]of[0,...this.points].entries()){let o=(r+a)*this.length;if(!(o<=e||o>t||o<0)){if(i===0)this.started?n&&this.next===this.points.length&&!this.missed&&this.completed++:this.started=n,this.next=0,this.missed=!1;else if(this.started){if(i-1<this.next)continue;n&&i-1===this.next&&!this.missed?this.next++:this.missed=!0}}}}},E3={aventador:`https://www.lamborghini.com/en-en/history/aventador-svj`,sf90:`https://www.ferrari.com/en-EN/magazine/articles/ferrari-sf90-stradale-hybrid`,"720s":`https://news.dupontregistry.com/wp-content/uploads/2017/03/McLaren-720s-Coupe-Order-Summary.pdf`,chiron:`https://newsroom.bugatti.com/en/press-releases/the-technology-of-the-bugatti-chiron-pur-sport-in-detail`,gt3rs:`https://newsroom.porsche.com/en/products/porsche-911-gt3-rs-world-premiere-motorsport-naturally-aspired-engine-geneva-motor-show-weissach-aerodynamics-interior-chassis-technology-clubsport-14896.html`},e6=Object.freeze(Object.fromEntries(Object.entries({aventador:{variant:`Aventador SVJ · V12 6.5L`,topSpeedKph:350,topSpeedQualifier:`>`,zeroTo100:2.8,powerPS:770,drive:`AWD`,brake:14.8},sf90:{variant:`SF90 Stradale · V8 hybrid`,topSpeedKph:340,zeroTo100:2.5,powerPS:1e3,drive:`AWD`,brake:15.7},"720s":{variant:`720S Coupé · 2017`,topSpeedKph:341,zeroTo100:2.9,powerPS:720,drive:`RWD`,brake:15.1},chiron:{variant:`Chiron Pur Sport · W16 8.0L`,topSpeedKph:350,zeroTo100:2.3,powerPS:1500,drive:`AWD`,brake:14.2},gt3rs:{variant:`911 GT3 RS · 991.2 / 2019`,topSpeedKph:312,zeroTo100:3.2,powerPS:520,drive:`RWD`,brake:15.9}}).map(([e,{brake:t,...n}])=>[e,Object.freeze({...n,source:E3[e],physics:Object.freeze({maxSpeed:n.topSpeedKph/3.6,boostSpeed:n.topSpeedKph/3.6*1.18,acceleration:100/3.6/n.zeroTo100,brake:t,coast:3.2})})]))),t6=e=>e6[e]??e6.aventador;function n6(e,t,n=!1){let r=100/3.6,i=n?t.boostSpeed:t.maxSpeed,a=Math.max(r,e),o=Math.max(.04,(1-(a/i)**3)/(1-(r/i)**3));return t.acceleration*(r/a)*o*(n?1.55:1)}function r6(e){e.boosting=!1,e.nitroTime=0}function i6(e,t,n=!0){t&&n&&e.nitro>0&&!(e.nitroTime>0)&&e.finishTime==null&&!e.dnf&&(e.nitro--,e.nitroTime=3,e.nitroUsed=(e.nitroUsed||0)+1),e.boosting=n&&e.nitroTime>0&&e.finishTime==null&&!e.dnf,n||r6(e)}function a6(e,t){e.nitroTime=Math.max(0,(e.nitroTime||0)-t),e.nitroTime<1e-8&&r6(e),e.pickupFlash=Math.max(0,(e.pickupFlash||0)-t)}var o6=Object.freeze({easy:{label:`Easy · Dễ`,maxSpeed:57,acceleration:17,brake:28,grip:28,laneSpeed:2.1},normal:{label:`Normal · Bình thường`,maxSpeed:70,acceleration:22,brake:37,grip:50,laneSpeed:2.7},hard:{label:`Hard · Khó`,maxSpeed:81,acceleration:28,brake:46,grip:86,laneSpeed:3.2}});function s6(e={}){let t=Number(e.opponents);return{opponents:Number.isFinite(t)?Math.max(0,Math.min(7,Math.floor(t))):7,difficulty:Object.hasOwn(o6,e.difficulty)?e.difficulty:`normal`}}var c6=(e,t)=>(e%t+t)%t,l6=(e,t,n)=>c6(t-e+n/2,n)-n/2,u6=e=>Math.min(3.35,e.width/2-2);function d6(e,t,n,r,i=!1){let a=Math.min(t6(e.carId).physics[i?`boostSpeed`:`maxSpeed`],r.maxSpeed*e.skill*(i?1.18:1)),o=Math.max(40,e.speed*e.speed/(2*r.brake)+18);for(let i=0;i<=o;i+=7){let o=Math.floor(c6(e.distance+i,t.length)/t.length*n.count)%n.count,s=Math.max(n.curvature[o],n.curvature[(o+1)%n.count]),c=Math.sqrt(r.grip/Math.max(1e-4,s*1.12));a=Math.min(a,Math.sqrt(c*c+2*r.brake*Math.max(0,i-7)))}return a}function f6(e,t,n,r){return n.every(n=>{if(n===e||n.dnf)return!0;let i=l6(e.distance,n.distance,r.length);if(Math.min(Math.abs(n.offset-t),Math.abs((n.targetLane??n.offset)-t))>5.95)return!0;let a=i+(n.speed-e.speed)*1.25;return Math.min(i,a)>24||Math.max(i,a)<-16})}function p6(e,t,n,r,i,a,o){let s=t6(e.carId).physics,c=i;i={...c,maxSpeed:s.maxSpeed*c.maxSpeed/o6.hard.maxSpeed,brake:s.brake*c.brake/o6.hard.brake};let l=d6(e,n,r,i),u=null,d=1/0;for(let r of t){if(r===e||r.dnf)continue;let t=l6(e.distance,r.distance,n.length);t>0&&t<d&&Math.abs(r.offset-e.offset)<5.8&&(u=r,d=t)}if(e.decisionTimer-=a,e.decisionTimer<=0&&e.avoidId==null){if(e.decisionTimer=.18,u&&d<Math.max(38,e.speed*1.2)&&u.speed<l+2){let r=e.targetLane>0?-u6(n):u6(n);f6(e,r,t,n)?(e.targetLane=r,e.overtaking=!0):e.overtaking=!1}else e.overtaking=!1}let f=o?.avoid(e,t,i,f6)??1/0,p=e.nitro>0||e.nitroTime>0,m=p?d6(e,n,r,i,!0):l,h=p&&e.finishTime===null&&e.contactTimer<=0&&e.avoidId==null&&Math.abs(e.targetLane-e.offset)<.3&&(!u||d>Math.max(65,e.speed*1.5))&&m>i.maxSpeed*e.skill*1.1&&(o?.clearAhead(e,Math.max(100,e.speed*3))??!0);i6(e,h&&e.nitro>0,h),e.boosting&&(l=m),l=Math.min(l,f);let g=Math.max(-i.laneSpeed*a,Math.min(i.laneSpeed*a,(e.targetLane-e.offset)*2));if(u&&d<90&&Math.abs(u.offset-(e.offset+g))<5.9){let t=7+e.speed*.18;l=Math.min(l,Math.max(0,u.speed+(d-t)*.8),Math.sqrt(u.speed**2+2*i.brake*Math.max(0,d-6)))}e.finishTime!==null&&(l=Math.min(l,52)),e.targetSpeed=l,e.braking=e.speed>l+.8,e.throttle=e.speed<l-.5;let _=e.braking?-i.brake:e.throttle?n6(e.speed,s,e.boosting)*c.acceleration/o6.hard.acceleration:0,v=Math.max(0,e.speed+_*a);e.speed=_>0?Math.min(l,v):_<0?Math.max(l,v):v,e.offset+=g,e.offset=Math.max(-n.width/2+1.6,Math.min(n.width/2-1.6,e.offset)),e.steering=e.speed>1?Math.max(-1,Math.min(1,g/a/(e.speed*.15))):0,e.distance+=e.speed*a,e.offroad=!1,a6(e,a)}var m6=Object.freeze({response:6.5,returnResponse:14,maxYaw:1.5,lateralLimit:55,assistFraction:.2,assistMaxYaw:.12}),h6=e=>Math.max(0,Math.min(e*.12,m6.maxYaw,m6.lateralLimit/Math.max(e,1))),g6=e=>Math.atan2(Math.sin(e),Math.cos(e)),_6=e=>Math.atan2(e.tangent.x,e.tangent.z),v6=Object.freeze({soVong:3,lucCan:7,tocDoTrenCo:27,thoiGianDemNguoc:3}),y6=(e,t,n)=>Math.max(t,Math.min(n,e)),b6=e=>`${Math.floor(e/60).toString().padStart(2,`0`)}:${(e%60).toFixed(2).padStart(5,`0`)}`;function x6(e,t,n,r){C3(e,n);let i=t.consumeNitro?t.consumeNitro():t.nitro&&!e.nitroHeld;e.nitroHeld=!!t.nitro,i6(e,i,t.throttle&&!t.brake&&!e.offroad);let a=t6(e.carId).physics,o=t.brake?-a.brake:t.throttle?n6(e.speed,a,e.boosting):-a.coast,s=e.boosting?a.boostSpeed:a.maxSpeed;e.speed=y6(e.speed+o*r,0,e.speed>s?Math.max(s,e.speed-16*r):s),function(e,t,n,r){let i=W.clamp(t.steer,-1,1);e.steering=W.damp(e.steering,i,i===0?m6.returnResponse:m6.response,r);let a=h6(e.speed),o=(e.wallContact||e.wallRecovery>0)&&t.throttle&&!t.brake,s=-e.steering*(o?Math.max(.9,a):a);e.heading+=(s+function(e,t,n,r){if(Math.abs(t.steer)<.08||e.speed<4||e.wallContact||e.wallRecovery>0||e.contactTimer>0||Math.abs(e.offset)>n.width/2-1.5)return 0;let i=n.frame(e.distance/n.length,e.offset),a=_6(i);if(Math.abs(g6(e.heading-a))>.65)return 0;let o=W.clamp(6+e.speed*.55,10,36),s=n.frame((e.distance+o)/n.length,e.offset),c=g6(_6(s)-a);if(Math.abs(c)<.012||Math.sign(c)!==Math.sign(-t.steer))return 0;let l=g6(Math.atan2(s.position.x-i.position.x,s.position.z-i.position.z)-e.heading),u=Math.min(m6.assistMaxYaw,Math.abs(r)*m6.assistFraction)*W.clamp((e.speed-4)/14,0,1),d=2*e.speed*Math.sin(l)/o;return W.clamp(d-r,-u,u)}(e,t,n,s))*r}(e,t,n,r);let c=w3(n,e),l=function(e,t,n){let r=n;for(let n=0;n<7;n++){let{tangent:n,position:i}=e.frame(r/e.length),a=n.x*n.x+n.z*n.z,o=((t.x-i.x)*n.x+(t.z-i.z)*n.z)/a;if(r+=W.clamp(o,-4,4),Math.abs(o)<1e-6)break}let i=e.frame(r/e.length),a=t.clone().sub(i.position).dot(i.right);return{distance:r,offset:a,frame:i}}(n,c.position.addScaledVector(c.tangent,e.speed*r),e.distance),u=function(e,t,n){let r=new K(Math.sin(t),0,Math.cos(t)),i=Math.abs(r.dot(n.right)),a=Math.sqrt(Math.max(0,1-i*i)),o=2.75*i+1.35*a;return Math.min(e.offsetLimit,(e.barrierOffset??e.offsetLimit+1.7)-o-.22)}(n,e.heading,l.frame);if(e.distance=l.distance,e.offset=y6(l.offset,-u,u),e.offroad=Math.abs(e.offset)>n.width/2-.9,e.offroad&&(e.speed=Math.max(0,e.speed-Math.max(0,e.speed-v6.tocDoTrenCo)*3*r)),e.wallContact=Math.abs(l.offset)>u,e.wallRecovery=e.wallContact?1:Math.max(0,(e.wallRecovery??0)-r),e.wallContact){let t=Math.abs(c.tangent.dot(l.frame.right));e.speed=Math.max(0,e.speed*(1-t*.65)-8*r)}e.throttle=!!t.throttle,e.braking=!!t.brake,a6(e,r)}var S6=5.735,C6=(e,t,n=t.distance,r=t.offset)=>e.frame(n/e.length,r).position,w6=(e,t)=>(e.x-t.x)**2+(e.y-t.y)**2+(e.z-t.z)**2;function T6(e,t){!e.contactTimer&&!t.contactTimer&&(e.collisions++,t.collisions++),e.contactTimer=.24,t.contactTimer=.24}var E6=new WeakMap,eb=(e,t)=>(e%t+t)%t,tb=(e,t,n)=>Math.abs(eb(e-t+n/2,n)-n/2);function nb(e){if(E6.has(e))return E6.get(e);let t=[],n=[],r=e.length;if(!e.definition)return{pickups:t,obstacles:n};let i=[0,...e.checkpoints].map(e=>e*r);function a(t,n,a=[]){let o=null,s=1/0;for(let c=-30;c<=30;c++){let l=eb(t*r+c*2,r);if(i.some(e=>tb(l,e,r)<n)||a.some(e=>tb(l,e.distance,r)<65))continue;let u=e.frame((l-35)/r).tangent,d=e.frame((l+35)/r).tangent,f=Math.acos(Math.max(-1,Math.min(1,u.dot(d))))+Math.abs(c)*.004;f<s&&(s=f,o=l)}return o}e.definition.id===`city`&&[[`cone`,.45,.45,1],[`barrier`,1.5,.6,1.3],[`crate`,.85,.85,1.5],[`van`,1.15,2.7,2.7],[`parked`,1.05,2.3,1.4],[`fence`,1.7,.3,2]].forEach(([t,r,i,o],s)=>{let c=a([.09,.255,.42,.58,.745,.92][s],52,n);if(c===null)return;let l=(s%2?1:-1)*(e.width/2-r-1.4),u=(e,a)=>n.push({id:n.length,type:t,distance:e,offset:a,halfWidth:r,halfLength:i,height:o});u(c,l),t===`cone`&&(u(c-4,l+.2),u(c+4,l-.2)),t===`crate`&&u(c+3,l)});for(let r of[.075,.23,.405,.575,.745,.92]){let i=a(r,32,n);if(i===null)continue;let o=Math.min(3.35,e.width/2-2);for(let e of[-o,o])t.push({id:t.length,distance:i,offset:e})}let o=Object.freeze({pickups:Object.freeze(t),obstacles:Object.freeze(n)});return E6.set(e,o),o}function rb(e,t,n,r,i,a){let o=0,s=1,c=0,l=0;for(let[u,d,f,p]of[[e,n,i,1],[t,r,a,2]]){if(Math.abs(d)<1e-10){if(Math.abs(u)>f)return null;continue}let e=(-f-u)/d,t=(f-u)/d,n=-1;if(e>t&&([e,t]=[t,e],n=1),e>=o&&(o=e,c=p,l=n),s=Math.min(s,t),o>s)return null}return o>=0&&o<=1&&s>=0?{time:o,axis:c,sign:l}:null}function ib(e,t){if(!e.isPlayer)return[2.7,1.25];let n=t.frame(e.distance/t.length).tangent,r=(e.heading??Math.atan2(n.x,n.z))-Math.atan2(n.x,n.z),i=Math.abs(Math.cos(r)),a=Math.abs(Math.sin(r));return[2.7*i+1.25*a,1.25*i+2.7*a]}var ab=class{constructor(e,{enabled:t=!0}={}){this.track=e,this.layout=t?nb(e):{pickups:[],obstacles:[]},this.availableAt=new Float64Array(this.layout.pickups.length),this.serial=0,this.lastPickup=null,this.obstacleHits=0,this.time=0}collect(e,t){this.time=t;for(let n of this.layout.pickups){if(this.availableAt[n.id]>t)continue;let r=null,i=1/0;for(let t of e){if(t.finishTime!=null||t.dnf||t.nitro>=3)continue;let e=t.previousDistance??t.distance,a=t.distance-e,o=t.offset-(t.previousOffset??t.offset),s=l6(n.distance,e,this.track.length),c=(t.previousOffset??t.offset)-n.offset;if(Math.abs(s)>Math.abs(a)+4||Math.abs(c)>Math.abs(o)+2)continue;let l=rb(s,c,a,o,3,1.75);l&&(l.time<i||l.time===i&&t.grid<(r?.grid??1/0))&&(i=l.time,r=t)}r&&(r.nitro++,r.nitroCollected++,r.pickupFlash=.65,this.availableAt[n.id]=t+8,this.lastPickup=n,this.serial++)}}collide(e){if(this.layout.obstacles.length)for(let t of e){if(t.dnf)continue;let[e,n]=ib(t,this.track),r=t.previousDistance??t.distance,i=t.previousOffset??t.offset;for(let a of this.layout.obstacles){let o=l6(a.distance,r,this.track.length),s=i-a.offset,c=t.distance-r,l=t.offset-i,u=a.halfLength+e,d=a.halfWidth+n;if(Math.abs(o)>Math.abs(c)+u+.1||Math.abs(s)>Math.abs(l)+d+.1)continue;let f=rb(o,s,c,l,u,d);f&&(f.axis===1?t.distance=r+c*f.time+f.sign*.025:f.axis===2?t.offset=i+l*f.time+f.sign*.025:(t.offset=a.offset+(s>=0?1:-1)*(d+.025),t.offset=Math.max(-this.track.width/2+n,Math.min(this.track.width/2-n,t.offset)),Math.abs(t.offset-a.offset)<d&&(t.distance=r+(o>=0?1:-1)*(u-Math.abs(o)+.025))),t.obstacleContact>0||(t.speed*=a.type===`cone`?.75:.4,t.collisions++,this.obstacleHits++),t.obstacleContact=.25,t.contactTimer=.3,t.wallRecovery=1,r6(t))}}}avoid(e,t,n,r){let i=null,a=1/0,o=Math.max(65,e.speed*2.8+25);for(let t of this.layout.obstacles){let n=l6(e.distance,t.distance,this.track.length);n>-(t.halfLength+5)&&n<o&&n<a&&(Math.abs(e.offset-t.offset)<t.halfWidth+1.6||Math.abs(e.targetLane-t.offset)<t.halfWidth+1.6||e.avoidId===t.id)&&(i=t,a=n)}if(!i)return e.avoidId!=null&&(e.targetLane=e.returnLane??e.targetLane,e.avoidId=null,e.returnLane=null),1/0;let s=i;if(e.avoidId!==s.id){let n=this.track.width/2-1.6,i=[s.offset-s.halfWidth-1.5,s.offset+s.halfWidth+1.5].filter(e=>Math.abs(e)<=n).sort((t,n)=>Math.abs(t-e.offset)-Math.abs(n-e.offset)),a=n=>Math.abs(n-e.offset)<.65&&t.every(t=>{if(t===e||t.dnf)return!0;let r=l6(e.distance,t.distance,this.track.length),i=r+(t.speed-e.speed)*.4,a=Math.min(Math.abs(t.offset-e.offset),Math.abs(t.offset-n));return Math.min(r*r,i*i)+a*a>5.95**2&&r*i>=0}),o=i.find(n=>r(e,n,t,this.track)||a(n));o!==void 0&&(e.returnLane=e.returnLane??e.targetLane,e.targetLane=o,e.avoidId=s.id,e.avoidanceCount=(e.avoidanceCount||0)+1)}if(Math.abs(e.offset-s.offset)>s.halfWidth+1.45)return 1/0;let c=Math.abs(e.targetLane-e.offset)/n.laneSpeed+.35,l=Math.max(0,a-s.halfLength-4);return Math.min(Math.sqrt(2*n.brake*l),l/Math.max(.5,c))}clearAhead(e,t){return!this.layout.obstacles.some(n=>{let r=l6(e.distance,n.distance,this.track.length);return r>-6&&r<t})}},ob=[`Minh Khang`,`Bảo Long`,`Ngọc Anh`,`Gia Huy`,`Tuấn Kiệt`,`Quang Minh`,`Khánh Linh`],sb=[0xe84d3c,0xffac32,4244702,0xb383ef,0xe9edef,0xf1d047,4053157],cb=class{constructor(e,t={},n=null,r=null){this.laps=e3(t.laps),this.playMode=t.playMode||`quick`,this.stage=t.stage||null,this.track=e,this.options=s6(t),this.time=n?.time||0,this.phase=`racing`,this.finishDeadline=1/0;let i=this.options.opponents+1,a=Math.max(0,i-2),o=(t,a,o,s,c=!1,l=0)=>{let u=i===1?0:(a%2?1:-1)*u6(e),d=c&&n?n:{mode:`ready`,speed:0,distance:i===1?-16:-8-Math.floor(a/2)*8-(a%2?1:0),progress:0,offset:u,steering:0,lap:1,time:0,nitro:0,nitroTime:0,boosting:!1,offroad:!1,checkpoint:0,missedCheckpoint:!1};return Object.assign(d,{id:t,grid:a,carId:o,name:s,isPlayer:c,paint:sb[l%sb.length],skill:.94+l*7%9*.012,finishTime:null,dnf:!1,collisions:0,contactTimer:0,topSpeed:0,bestLap:null,lapStartedAt:0,lastLap:null,lapTimes:[],targetLane:d.offset,decisionTimer:0,overtaking:!1}),function(e){Object.assign(e,{nitro:0,nitroTime:0,nitroHeld:!1,boosting:!1,nitroUsed:0,nitroCollected:0,pickupFlash:0})}(d),d.tracker=c&&r?r:new T3(e),d.progress=c6(d.distance,e.length)/e.length,d};this.player=o(`player`,a,Cy(t.playerCarId).id,`BẠN`,!0),C3(this.player,e),this.racers=[this.player];let s=0;for(let e=0;e<i;e++)e!==a&&(this.racers.push(o(`ai-${s+1}`,e,xy[(s+1)%5].id,ob[s],!1,s)),s++);this.features=new ab(e,{enabled:t.trackFeatures!==!1}),this.line=i>1?function(e){let t=1024,n=e.length/t,r=new Float32Array(t),i=new Float32Array(t),a=Array.from({length:t},(n,r)=>e.frame(r/t).tangent);for(let e=0;e<t;e++){let o=a[(e+t-1)%t],s=a[(e+1)%t],c=(o.x*s.x+o.z*s.z)/(Math.hypot(o.x,o.z)*Math.hypot(s.x,s.z));r[e]=Math.acos(Math.max(-1,Math.min(1,c)))/(n*2),i[e]=a[e].y}return{curvature:r,grade:i,count:t,step:n}}(e):null,this.updateRanks()}step(e,t){if(this.phase===`complete`)return;let n=this.time;this.time+=e;for(let t of this.racers)t.previousDistance=t.distance,t.previousOffset=t.offset,t.contactTimer=Math.max(0,t.contactTimer-e),t.obstacleContact=Math.max(0,(t.obstacleContact||0)-e);for(let n of this.racers)n.dnf||(n.isPlayer||(n.mode=n.finishTime===null?`racing`:`finished`),n.isPlayer&&n.finishTime===null?(x6(n,t,this.track,e),n.targetLane=n.offset):this.line&&p6(n,this.racers,this.track,this.line,o6[this.options.difficulty],e,this.features));this.features.collide(this.racers),function(e,t){if(e.length<2)return;for(let n=0;n<e.length;n++)for(let r=n+1;r<e.length;r++){let i=e[n],a=e[r];if(i.dnf||a.dnf)continue;let o=Math.abs(i.distance-i.previousDistance)+Math.abs(a.distance-a.previousDistance)+14;if(Math.abs(l6(i.previousDistance,a.previousDistance,t.length))>o)continue;let s=C6(t,i,i.previousDistance,i.previousOffset),c=C6(t,a,a.previousDistance,a.previousOffset),l=C6(t,i),u=C6(t,a),d=s.clone().sub(c),f=l.clone().sub(s).sub(u.clone().sub(c)),p=f.lengthSq(),m=2*d.dot(f),h=d.lengthSq()-S6**2,g=m*m-4*p*h;if(h>0&&p>1e-12&&m<0&&g>=0){let e=(-m-Math.sqrt(g))/(2*p);if(e>=0&&e<1){let n=Math.max(0,e-1e-4),r=l6(i.previousDistance,a.previousDistance,t.length),o=r>0?i:r<0?a:i.grid>a.grid?i:a,s=o===i?a:i;o.distance=o.previousDistance+(o.distance-o.previousDistance)*n,o.offset=o.previousOffset+(o.offset-o.previousOffset)*n,o.speed=Math.min(o.speed,s.speed),T6(i,a)}}}let n=[...e].sort((e,t)=>t.distance-e.distance);for(let r=0;r<e.length+2;r++){let e=!1;for(let r=0;r<n.length;r++)for(let i=r+1;i<n.length;i++){let a=n[r],o=n[i];if(a.dnf||o.dnf||Math.abs(l6(a.distance,o.distance,t.length))>14)continue;let s=C6(t,a),c=C6(t,o);if(w6(s,c)>=S6**2-1e-7)continue;let l=l6(a.distance,o.distance,t.length),u=l>0?a:l<0?o:a.grid>o.grid?a:o,d=u===a?o:a,f=u===a?c:s,p=u.distance,m=0,h=1;for(;h<32&&w6(C6(t,u,p-h),f)<S6**2;)h*=2;for(let e=0;e<15;e++){let e=(m+h)/2;w6(C6(t,u,p-e),f)<S6**2?m=e:h=e}u.distance=p-h-1e-4,u.speed=Math.min(u.speed,d.speed),T6(u,d),e=!0}if(!e)break}}(this.racers,this.track),this.features.collide(this.racers),this.features.collect(this.racers,this.time);for(let t of this.racers){if(t.progress=c6(t.distance,this.track.length)/this.track.length,t.topSpeed=Math.max(t.topSpeed,t.speed),t.finishTime!==null||t.dnf)continue;let r=t.tracker.completed;if(t.tracker.advance(t.previousDistance,t.distance,Math.abs(t.offset)<=this.track.width/2),t.checkpoint=t.tracker.next,t.missedCheckpoint=t.tracker.missed,t.lap=t.tracker.completed+1,t.time=this.time,t.tracker.completed>r){let r=Math.floor(t.distance/this.track.length)*this.track.length,i=n+e*Math.max(0,Math.min(1,(r-t.previousDistance)/(t.distance-t.previousDistance||1))),a=i-t.lapStartedAt;t.lastLap=a,t.lapTimes.push(a),t.bestLap=t.bestLap===null?a:Math.min(t.bestLap,a),t.lapStartedAt=i,t.tracker.completed>=this.laps&&(t.finishTime=i,t.time=i,r6(t),t.isPlayer||(t.mode=`finished`),t.isPlayer&&(this.phase=`finishing`,this.finishDeadline=this.time+60,t.targetLane=t.offset>=0?u6(this.track):-u6(this.track)))}}if(this.time>=this.finishDeadline)for(let e of this.racers)e.finishTime===null&&(e.dnf=!0,e.speed=0,r6(e));if(this.player.finishTime!==null&&this.racers.every(e=>e.finishTime!==null||e.dnf)){this.phase=`complete`;for(let e of this.racers)e.speed=0,e.throttle=!1,e.braking=!1,e.boosting=!1,e.contactTimer=0}this.updateRanks()}score(e){if(e.finishTime!==null)return this.laps*this.track.length;if(!e.tracker.started)return Math.min(0,e.distance);let t=(this.track.checkpoints[e.tracker.next]??1)*this.track.length;return e.tracker.completed*this.track.length+Math.min(c6(e.distance,this.track.length),t)}updateRanks(){this.standings=[...this.racers].sort((e,t)=>e.finishTime!==null&&t.finishTime!==null?e.finishTime-t.finishTime||e.grid-t.grid:e.finishTime===null?t.finishTime===null?e.dnf===t.dnf?this.score(t)-this.score(e)||e.grid-t.grid:e.dnf?1:-1:1:-1),this.standings.forEach((e,t)=>e.rank=t+1),this.player.position=this.player.rank,this.player.totalCars=this.racers.length}results(){let e=Math.min(...this.racers.map(e=>e.bestLap??1/0));return this.standings.map(t=>({id:t.id,rank:t.rank,name:t.name,car:Cy(t.carId).name,isPlayer:t.isPlayer,finishTime:t.finishTime,bestLap:t.bestLap,topSpeed:t.topSpeed*3.6,collisions:t.collisions,dnf:t.dnf,achievement:t.dnf?`Không hoàn thành`:t.finishTime===null?`Đang đua`:this.playMode===`trial`?`Hoàn thành tính giờ`:t.rank===1?`Vô địch`:t.bestLap===e?`Vòng nhanh nhất`:t.collisions===0?`Đua sạch`:`Hoàn thành`}))}};function lb(e,t,n){let r=Cy(t),i=new ui,a={paint:new Sf({color:n,roughness:.42,metalness:.25}),glass:new Sf({color:1586502,roughness:.25}),black:new Sf({color:1251872})},o=l4(i,a);o.add(c4({...r,proxy:!0,highDetail:!0}),a.paint),o.add(function(e){return i4(40,12,(t,n)=>function(e,t,n){let[r,i,a]=function(e,t){let[n,r]=r4(e.cabin,t),i=o4(e,n,t)[1]+.006,a=W.clamp(Math.min((t-e.cabin[0][0])/.14,(e.cabin.at(-1)[0]-t)/.14),0,1);return[n,i+Math.max(0,r-i)*a,i]}(e,t),o=Math.abs(n),s=Math.sign(n),c=e.id===`gt3rs`?.63:.76,l;l=o<=c?i+Math.min(.018,(i-a)*.2)*(1-(o/c)**2):W.lerp(i-.006,a,(o-c)/(1-c));let u=s*r*o,d=W.clamp(Math.min((t-e.cabin[0][0])/.14,(e.cabin.at(-1)[0]-t)/.14),0,1);return[u,W.lerp(o4(e,u,t)[1]+.006,l,d),t]}(e,W.lerp(e.cabin[0][0],e.cabin.at(-1)[0],t),-1+n*2))}({...r,highDetail:!0}),a.glass),o.box([1.2,.06,.18],[0,.57,-r.length/2],new cs({color:0xef3442})),[`aventador`,`gt3rs`].includes(t)&&o.box([r.width,.07,.34],[0,1.12,-r.length/2+.35],a.black),u4(i),i.traverse(e=>{e.isMesh&&(e.castShadow=!1)});let s=new Cc(new au(.1,.9,7),new cs({color:5562367}),2),c=new li;for(let e=0;e<2;e++)c.position.set(e?.22:-.22,.4,-r.length/2-.43),c.rotation.x=-Math.PI/2,c.updateMatrix(),s.setMatrixAt(e,c.matrix);s.name=`nitro-flame`,s.visible=!1,i.add(s);let l=new iu(1,1,1,20);l.rotateZ(Math.PI/2);let u=new Float32Array(l.attributes.position.count*3);for(let e of l.groups)for(let t=e.start;t<e.start+e.count;t++){let n=l.index.getX(t),r=l.attributes.position,i=new Y(e.materialIndex===0?1250842:Math.sin(Math.atan2(r.getY(n),r.getZ(n))*5)>.1?0xb1bbc3:3490634);u.set([i.r,i.g,i.b],n*3)}l.clearGroups(),l.setAttribute(`color`,new Ea(u,3));let d=new Cc(l,new Sf({vertexColors:!0,roughness:.65}),4);i.add(d),e.add(i);let f=new li,p=0;return{group:i,spec:r,update(e,t,n,i){p=(p+e*i/.36)%(Math.PI*2);let a=0;for(let e of[-1,1])for(let n of[!1,!0]){let i=n?r.frontRadius:r.rearRadius;f.position.set(e*(r.width/2-.14),i+.018,n?r.frontAxle:r.rearAxle),f.rotation.set(p,n?-t*.3:0,0),f.scale.set(.26,i,i),f.updateMatrix(),d.setMatrixAt(a++,f.matrix)}d.instanceMatrix.needsUpdate=!0,s.visible=n},dispose(){d4(i,Object.values(a))}}}var ub=class{constructor(e){this.scene=e,this.cars=new Map}sync(e){let t=new Set(e.racers.filter(e=>!e.isPlayer).map(e=>e.id));for(let[n,r]of this.cars)t.has(n)&&e.racers.find(e=>e.id===n).carId===r.carId||(r.full?.dispose(),r.proxy.dispose(),this.cars.delete(n));for(let t of e.racers)!t.isPlayer&&!this.cars.has(t.id)&&this.cars.set(t.id,{carId:t.carId,proxy:lb(this.scene,t.carId,t.paint),full:null})}update(e,t,n,r=!0){n=Ty(n);let i=Ey(n),a=e.track.frame(e.player.progress,e.player.offset).position,o=e.racers.filter(e=>!e.isPlayer).map(t=>{let n=e.track.frame(t.progress,t.offset);return{r:t,frame:n,distance:n.position.distanceTo(a)}}),s=o.filter(e=>!e.r.dnf&&e.distance<i.nearDistance).sort((e,t)=>e.distance-t.distance).slice(0,i.nearCars).map(e=>e.r.id);for(let{r:e,frame:a,distance:c}of o){let o=this.cars.get(e.id),l=r&&s.includes(e.id);!l&&o.full&&c>i.nearDistance*1.6&&(o.full.dispose(),o.full=null),o.full&&o.full.group.userData.quality!==n&&(o.full.dispose(),o.full=null),l&&!o.full&&(o.full=x2(this.scene,e.carId,{quality:n}),o.full.setColor(e.paint));let u=l&&o.full?.isReady!==!1;o.proxy.group.visible=!u&&!e.dnf,o.full&&(o.full.group.visible=u&&!e.dnf);let d=u?o.full:o.proxy;d.group.position.copy(a.position),d.group.position.y+=.055,d.group.quaternion.copy(a.quaternion),d.group.rotateY(-e.steering*.08),d.group.rotateZ(-e.steering*e.speed*9e-4),d.update(e.speed,e.steering,e.boosting,t),o.full&&o.full.group.traverse(t=>{t.isMesh&&(t.castShadow=n!==`medium`&&s.indexOf(e.id)>=0&&s.indexOf(e.id)<2&&c<20)}),e.worldPosition=a.position}}dispose(){for(let e of this.cars.values())e.full?.dispose(),e.proxy.dispose();this.cars.clear()}},db=class{constructor(e){this.count=128,this.cursor=0,this.time=0,this.accumulator=0,this.particles=Array.from({length:this.count},()=>({age:2,life:1,position:new K,velocity:new K}));let t=this.geometry=new go;t.setAttribute(`position`,new Ea(new Float32Array(this.count*3),3)),t.setAttribute(`alpha`,new Ea(new Float32Array(this.count),1)),t.setAttribute(`size`,new Ea(new Float32Array(this.count),1)),this.material=new bf({transparent:!0,depthWrite:!1,uniforms:{},vertexShader:`attribute float alpha;attribute float size;varying float opacity;void main(){opacity=alpha;vec4 mv=modelViewMatrix*vec4(position,1.0);gl_PointSize=clamp(size*450.0/max(1.0,-mv.z),1.0,50.0);gl_Position=projectionMatrix*mv;}`,fragmentShader:`varying float opacity;void main(){float d=length(gl_PointCoord-vec2(0.5))*2.0;float a=(1.0-smoothstep(0.2,1.0,d))*opacity;if(a<0.005)discard;gl_FragColor=vec4(0.73,0.77,0.78,a);}`}),this.points=new Sl(t,this.material),this.points.frustumCulled=!1,this.points.name=`khoi-lop-xe`,e.add(this.points)}reset(){for(let e of this.particles)e.age=e.life;this.geometry.attributes.alpha.array.fill(0),this.geometry.attributes.alpha.needsUpdate=!0,this.time=0,this.accumulator=0,this.cursor=0}emit(e,t){let n=this.particles[this.cursor++%this.count],r=this.cursor*2.39996;n.age=0,n.life=.65+this.cursor%7*.055,n.position.copy(e.position).addScaledVector(e.tangent,-1.5).addScaledVector(e.right,t*.9),n.position.y+=.3,n.velocity.set(Math.sin(r)*.5,.7+this.cursor%5*.12,Math.cos(r)*.5).addScaledVector(e.tangent,-1)}update(e,t,n){if(!n)return;if(this.time+=t,this.accumulator+=t,this.accumulator>1/24){this.accumulator=0;for(let t of e.racers){if(t.dnf)continue;let n=Math.abs(t.distance-e.player.distance)%e.track.length;if(!(Math.min(n,e.track.length-n)>70)&&(t.throttle&&t.speed<15||t.braking&&t.speed>25||t.contactTimer>0||t.boosting)){let n=t.isPlayer?w3(e.track,t):e.track.frame(t.progress,t.offset);this.emit(n,-1),this.emit(n,1)}}}let r=this.geometry.attributes.position,i=this.geometry.attributes.alpha,a=this.geometry.attributes.size;this.particles.forEach((e,n)=>{if(e.age+=t,e.age<e.life){e.position.addScaledVector(e.velocity,t);let o=e.age/e.life;r.setXYZ(n,e.position.x,e.position.y,e.position.z),i.setX(n,(1-o)*.32),a.setX(n,.4+o*1.1)}else i.setX(n,0)}),r.needsUpdate=!0,i.needsUpdate=!0,a.needsUpdate=!0}dispose(){this.points.removeFromParent(),this.geometry.dispose(),this.material.dispose()}},fb=class{constructor(e=!0){this.enabled=e,this.context=null,this.failed=!1}unlock(){if(this.enabled&&!this.failed)try{if(!this.context){let e=globalThis.AudioContext||globalThis.webkitAudioContext;if(!e){this.failed=!0;return}let t=this.context=new e,n=this.master=t.createGain(),r=t.createBiquadFilter();n.gain.value=0,r.type=`lowpass`,r.frequency.value=850,r.Q.value=.5,n.connect(r),r.connect(t.destination),this.engine=t.createOscillator(),this.engine.type=`sawtooth`,this.engine.frequency.value=35,this.engine.connect(n),this.engine.start(),this.harmonic=t.createOscillator(),this.harmonic.type=`triangle`,this.harmonic.frequency.value=70;let i=t.createGain();i.gain.value=.28,this.harmonic.connect(i),i.connect(n),this.harmonic.start(),this.traffic=t.createOscillator(),this.traffic.type=`sawtooth`,this.traffic.frequency.value=45,this.trafficGain=t.createGain(),this.trafficGain.gain.value=0,this.traffic.connect(this.trafficGain),this.trafficGain.connect(r),this.traffic.start();let a=t.createBuffer(1,t.sampleRate,t.sampleRate),o=a.getChannelData(0);for(let e=0;e<o.length;e++)o[e]=Math.random()*2-1;this.boost=t.createBufferSource(),this.boost.buffer=a,this.boost.loop=!0,this.boostGain=t.createGain(),this.boostGain.gain.value=0;let s=t.createBiquadFilter();s.type=`bandpass`,s.frequency.value=1900,s.Q.value=.7,this.boost.connect(s),s.connect(this.boostGain),this.boostGain.connect(t.destination),this.boost.start()}this.context.resume()?.catch(()=>{this.failed=!0})}catch{this.failed=!0}}setEnabled(e){this.enabled=e,e?this.unlock():this.silence()}silence(){this.context&&(this.master.gain.setTargetAtTime(0,this.context.currentTime,.03),this.trafficGain.gain.setTargetAtTime(0,this.context.currentTime,.03),this.boostGain.gain.setTargetAtTime(0,this.context.currentTime,.03))}update(e,t){if(!this.context)return;let n=this.context.currentTime,r=e.player,i=this.enabled&&t&&!this.failed;this.boostGain.gain.setTargetAtTime(i?r.boosting?.055:r.pickupFlash>0?.02:0:0,n,.04),this.master.gain.setTargetAtTime(i?r.throttle?.045:.023:0,n,.06),this.engine.frequency.setTargetAtTime(32+r.speed*.95+(r.boosting?18:0),n,.07),this.harmonic.frequency.setTargetAtTime((32+r.speed*.95)*2,n,.07);let a=1/0,o=0;for(let t of e.racers)if(!t.isPlayer&&!t.dnf){let n=Math.abs(((t.distance-r.distance+e.track.length/2)%e.track.length+e.track.length)%e.track.length-e.track.length/2);n<a&&(a=n,o=t.speed)}this.traffic.frequency.setTargetAtTime(38+o*.9,n,.1),this.trafficGain.gain.setTargetAtTime(i?.018*Math.max(0,1-a/65):0,n,.1)}dispose(){this.engine?.stop(),this.harmonic?.stop(),this.traffic?.stop(),this.boost?.stop(),this.context?.close()?.catch(()=>{}),this.context=null}},pb=(e,t={})=>new Sf({color:e,roughness:.85,...t}),mb=(e=1,t=1,n=1,r=.06)=>new n4(e,t,n,2,r);function hb(e){let t=e.map(e=>(e.deleteAttribute(`uv`),e.index?e.toNonIndexed():e)),n=e2(t);return new Set([...e,...t]).forEach(e=>e.dispose()),n}function gb(e=0,t=32,n=12){let r=new uf(1,t,n),i=r.attributes.position,a=[],o=new Y;for(let t=0;t<i.count;t++){let n=i.getX(t),r=i.getY(t),s=i.getZ(t),c=Math.atan2(s,n),l=1+.1*Math.sin(c*5+e+r*4)+.05*Math.cos(c*9-r*7+e);i.setXYZ(t,n*l*(1+.1*Math.sin(r*8+e)),r,s*l);let u=.5+.5*Math.sin(r*33+e);o.setRGB(.79+u*.14,.77+u*.16,.72+u*.19),a.push(o.r,o.g,o.b)}return r.setAttribute(`color`,new X(a,3)),r.computeVertexNormals(),r}function _b(e=0,t=!1,n=!1){let r=[],i=new iu(n?.18:.16,n?.32:.3,n?8:5,t?7:12,t?1:5);i.translate(0,n?4:2.5,0),r.push(i);let a=[];if(n)for(let n=0;n<(t?6:9);n++){let r=n/(t?6:9)*Math.PI*2+e,i=[],o=[],s=t?6:16;for(let e=0;e<=s;e++)for(let t of[-1,1]){let n=e/s,a=n*4.1,o=Math.sin(n*Math.PI)*.55,c=8+Math.sin(n*Math.PI)*1.1-n*n*1.5;i.push(Math.sin(r)*a+Math.cos(r)*o*t,c,Math.cos(r)*a-Math.sin(r)*o*t)}for(let e=0;e<s;e++){let t=e*2;o.push(t,t+2,t+1,t+1,t+2,t+3)}let c=new go;c.setAttribute(`position`,new X(i,3)),c.setIndex(o),c.computeVertexNormals(),a.push(c)}else{let n=t?3:5;for(let i=0;i<n;i++){let n=3+i*(t?1.7:1.1),o=3.1-i*(t?.7:.43),s=t?1:3;for(let r=0;r<s;r++){let c=new uf(1,t?8:10,t?5:7),l=c.attributes.position,u=r/s*Math.PI*2+e*.8+i*.66,d=t?0:o*.38;for(let n=0;n<l.count;n++){let r=Math.atan2(l.getZ(n),l.getX(n)),a=1+.1*Math.sin(r*5+i+e+l.getY(n)*3);l.setXYZ(n,l.getX(n)*o*a*(t?1:.72),l.getY(n)*(t?1:.68),l.getZ(n)*o*a*(t?.88:.62))}c.rotateY(u),c.rotateZ(t?0:Math.sin(i+r+e)*.14),c.translate(Math.sin(u)*d+Math.sin(i+e)*.3,n+Math.sin(r+e)*.14,Math.cos(u)*d+Math.cos(i*2+e)*.3),c.computeVertexNormals(),a.push(c)}if(!t)for(let t=0;t<5;t++){let a=t/5*Math.PI*2+e+i*.7,s=new hu([new K(0,n-.6,0),new K(Math.sin(a)*o*.5,n-.1,Math.cos(a)*o*.5),new K(Math.sin(a)*o*.92,n-.5,Math.cos(a)*o*.92)]);r.push(new ff(s,5,.045,5,!1))}}}return{wood:hb(r),leaves:hb(a)}}function vb(e,t,n,r=e.track.samples.filter((e,t)=>t%4==0)){let i=e.track.definition.id;if(i===`mountain`)return e.baseHeight(t,n);if(i===`city`)return-.2;let a=1/0;for(let e of r)a=Math.min(a,Math.hypot(e.x-t,e.z-n));let o=1-Math.exp(-Math.max(0,a-42)/90),s=Math.sin(t*.013+Math.cos(n*.017)*2)*Math.cos(n*.012);return-.65+o*(i===`desert`?12+s*10:8+s*7)}function yb(e){let{track:t,group:n,baseHeight:r}=e,i=t.definition.id,a=new lf(2400,2400,i===`city`?1:144,i===`city`?1:144);a.rotateX(-Math.PI/2);let o=a.attributes.position,s=[],c=new Y(t.definition.ground),l=t.samples.filter((e,t)=>t%4==0);for(let t=0;t<o.count;t++){let n=o.getX(t),r=o.getZ(t),i=vb(e,n,r,l);for(let t of e.basins??[]){let e=Math.hypot(n-t.x,r-t.z)/t.radius;if(e<1.6){let n=W.smoothstep(e,1,1.6);i=W.lerp(t.waterY-1.6,i,n)}}o.setY(t,i);let a=.92+.08*Math.sin(n*.07)*Math.cos(r*.06);s.push(c.r*a,c.g*a,c.b*a)}a.setAttribute(`color`,new X(s,3)),a.computeVertexNormals();let u=new Z(a,pb(0xffffff,{vertexColors:!0}));u.name=`terrain`,u.receiveShadow=!0,n.add(u)}function bb(e,t,n,r,i=35,a=10){for(let o=0;o<a;o++)for(let a of[0,.012,-.012,.025,-.025]){let s=e.track.frame(t+a,n*(i+o*14)).position;if(!e.safe(s.x,s.z,r+3)||e.colliders.some(e=>Math.hypot(e.x-s.x,e.z-s.z)<e.radius+r+2))continue;let c=e.group.getObjectByName(e.track.definition.id===`coastal`?`coastal-island`:`terrain`),l=[],u=[[0,0],...Array.from({length:8},(e,t)=>[Math.cos(t*Math.PI/4)*r*.96,Math.sin(t*Math.PI/4)*r*.96])];for(let[t,n]of u)if(c){c.updateWorldMatrix(!0,!1);let e=new yh(new K(s.x+t,500,s.z+n),new K(0,-1,0)).intersectObject(c)[0];e&&l.push(e.point.y)}else l.push(vb(e,s.x+t,s.z+n));if(l.length!==u.length||e.track.definition.id===`coastal`&&Math.min(...l)<-2.5)continue;let d=e.track.frame(t+a).position;return{x:s.x,z:s.z,y:Math.max(...l)+.12,bottom:Math.min(...l)-.5,radius:r,yaw:Math.atan2(d.x-s.x,d.z-s.z)}}return null}function xb(e){let t=new Map,n=new Map,r=[],i=new ui;i.name=`phase4a-environment`,e.group.add(i);let a=e=>(t.has(e)||t.set(e,e===`rock`?gb(2,16,8).scale(.5,.5,.5):e===`cylinder`?new iu(.5,.5,1,12):e===`cone`?new au(.5,1,12):new nu(1,1,1)),t.get(e)),o=(e,t)=>{let r=e+`:`+t;return n.has(r)||n.set(r,t?new cs({color:e}):pb(e,{roughness:.72})),n.get(r)};return{feature:function(t,n,s,{foundation:c=!0,range:l=1.6}={}){if(!n)return;let u=new ns,d=new ui,f=new ui,p=new Map;u.name=t,u.position.set(n.x,n.y,n.z),u.rotation.y=n.yaw,u.autoUpdate=!1,u.userData.distanceScale=l;function m(e,t,n,r,i,a,o,s,c=!1,l=0){let u=e+`:`+t+`:`+c;p.has(u)||p.set(u,{shape:e,color:t,glow:c,items:[]}),p.get(u).items.push({x:n,y:r,z:i,sx:a,sy:o,sz:s,rot:l})}let h=(e,t,n,r,i,a,o,s=!1,c=0)=>m(`box`,e,t,n,r,i,a,o,s,c);c&&h(e.track.definition.id===`desert`?0x9c7654:6712161,0,-(n.y-n.bottom)/2,0,n.radius*1.35,n.y-n.bottom,n.radius*1.35),s({box:h,cylinder:(e,t,n,r,i,a,o=i)=>m(`cylinder`,e,t,n,r,i,a,o),cone:(e,t,n,r,i,a)=>m(`cone`,e,t,n,r,i,a,i),rock:(e,t,n,r,i,a,o=i)=>m(`rock`,e,t,n,r,i,a,o)});for(let t of p.values())e.batch(a(t.shape),o(t.color,t.glow),t.items,!1,d);u.addLevel(d,0),u.addLevel(f,300),i.add(u),e.lods.push(u),r.push({...n,name:t}),e.reservations.push({x:n.x,z:n.z,radius:n.radius})},sign:function(e,t,n=0xffbf76,r=3.16,a=4.75){let o=document.createElement(`canvas`);o.width=1024,o.height=128;let s=o.getContext(`2d`);s.fillStyle=`#18262a`,s.fillRect(0,0,1024,128),s.fillStyle=`#f2efda`,s.font=`bold 56px Arial`,s.textAlign=`center`,s.fillText(t,512,84);let c=new Tl(o);c.colorSpace=pt;let l=new Z(new lf(7,.7),new cs({map:c,color:n}));l.position.set(e.x+Math.sin(e.yaw)*r,e.y+a,e.z+Math.cos(e.yaw)*r),l.rotation.y=e.yaw,i.add(l)},done:()=>{i.userData.provenance=`Original procedural geometry; HOÀNG ANH RACING Phase 4A`,e.track.group.userData.immersiveEnvironment={phase:`4A`,sites:r},e.track.group.userData.themeFeatures.push(`layered-landmarks`,`distance-culled-landmarks`)}}}var Sb=Object.freeze({clear:{name:`Trời quang`,rain:0,sand:0,fog:0,cloud:0,far:1,tint:0},rain:{name:`Mưa`,rain:.7,sand:0,fog:.35,cloud:.35,far:.48,tint:9282220},fog:{name:`Sương mù`,rain:0,sand:0,fog:1,cloud:.12,far:.22,tint:0xb1c5c5},storm:{name:`Giông bão`,rain:1,sand:0,fog:.75,cloud:.65,far:.25,tint:7439246},sandstorm:{name:`Bão cát`,rain:0,sand:1,fog:.85,cloud:.25,far:.2,tint:0xc09b6d}});function Cb(e){if(typeof e==`string`)try{e=JSON.parse(e)}catch{e=null}return{type:Object.hasOwn(Sb,e?.type)?e.type:`clear`,intensity:Number.isFinite(e?.intensity)?Math.max(0,Math.min(1,e.intensity)):.7,enabled:e?.enabled!==!1}}var wb=`
uniform float uTime,uStrength,uFloor,uDust;
uniform vec3 uAnchor,uWind;
attribute float aTip,aSize;
varying float vAlpha;
void main(){
  vec3 span=vec3(160.,64.,160.);
  vec3 p=mod(position*span+uWind*uTime-uAnchor,span)-span*.5+uAnchor;
  p.y+=22.;
  p+=uWind*aTip*.026;
  vec4 mv=viewMatrix*vec4(p,1.);
  float depth=-mv.z;
  vAlpha=uStrength*smoothstep(3.,9.,depth)*(1.-smoothstep(65.,105.,depth))*smoothstep(uFloor,uFloor+2.,p.y);
  gl_Position=projectionMatrix*mv;
  gl_PointSize=clamp(aSize*220./max(depth,3.),1.,9.);
}`,Tb=`
uniform vec3 uColor;
uniform float uDust;
varying float vAlpha;
void main(){
  float shape=1.;
  if(uDust>.5){float r=length(gl_PointCoord-.5)*2.;if(r>1.)discard;shape=exp(-r*r*4.);}
  gl_FragColor=vec4(uColor,vAlpha*shape*(uDust>.5?.085:.32));
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,Eb=class{constructor(e,t){this.scene=e,this.track=t,this.settings=Cb(),this.quality=`high`,this.time=0,this.disposed=!1,this.group=new ui,this.group.name=`weather-effects`,t.group.add(this.group),this.particles=function(e){let t=[],n=new K,r=new Y(0xb8cbd5);function i(i,a){let o=i?a:a*2,s=new Float32Array(o*3),c=new Float32Array(o),l=new Float32Array(o),u=27183,d=()=>(u=Math.imul(u,1664525)+0x3c6ef35f>>>0)/4294967296;for(let e=0;e<a;e++){let t=d(),n=d(),r=d(),a=2+d()*3;for(let o=0;o<(i?1:2);o++){let u=i?e:e*2+o;s.set([t,n,r],u*3),c[u]=o,l[u]=a}}let f=new go;f.setAttribute(`position`,new Ea(s,3)),f.setAttribute(`aTip`,new Ea(c,1)),f.setAttribute(`aSize`,new Ea(l,1));let p=new bf({uniforms:{uTime:{value:0},uStrength:{value:0},uFloor:{value:0},uDust:{value:+!!i},uAnchor:{value:n},uColor:{value:i?new Y(0xcaa87c):r},uWind:{value:i?new K(15,1.2,4):new K(-6,-42,2)}},vertexShader:wb,fragmentShader:Tb,transparent:!0,depthWrite:!1,depthTest:!0}),m=i?new Sl(f,p):new hl(f,p);return m.name=i?`weather-dust`:`weather-rain`,m.renderOrder=3,m.visible=!1,f.boundingSphere=new ao(new K,130),e.add(m),t.push(m),m}let a=i(!1,2200),o=i(!0,1200);return{rain:a,dust:o,anchor:n,color:r,update(e,r,i,a,s,c){r.getWorldPosition(n);let l=i?.position?.y??n.y-2.5;n.y=l;for(let r of t){let t=r===o,i=t?s:a,u=r.material.uniforms;u.uTime.value=e,u.uStrength.value=i,u.uFloor.value=l+.1,r.visible=i>.002,r.geometry.setDrawRange(0,Math.ceil((t?c.weatherDust:c.weatherRain)*i)*(t?1:2)),r.geometry.boundingSphere.center.copy(n),r.geometry.boundingSphere.center.y+=22}},dispose(){for(let e of t)e.removeFromParent(),e.geometry.dispose(),e.material.dispose()}}}(this.group),this.base={background:e.background,fog:e.fog,color:e.background.clone(),fogColor:e.fog.color.clone(),near:e.fog.near,far:e.fog.far},this.tint=new Y,this.sky=new Y,this.fogColor=new Y,this.weights={rain:0,sand:0,fog:0,cloud:0},this.lightState={cloud:0,sand:0,flash:0},this.roads=[];for(let e of t.group.children)for(let t of[e.material].flat().filter(Boolean))t.isMeshStandardMaterial&&t.bumpMap&&this.roads.push({material:t,color:t.color.clone(),roughness:t.roughness,envMapIntensity:t.envMapIntensity})}setWeather(e,t=this.settings.intensity){return this.disposed||(this.settings=Cb({type:e,intensity:t,enabled:this.settings.enabled})),this.settings}setEnabled(e){if(!this.disposed&&(this.settings.enabled=!!e,!e)){for(let e in this.weights)this.weights[e]=0;this.restore(),this.particles.rain.visible=!1,this.particles.dust.visible=!1}}setQuality(e){this.quality=Ty(e);for(let e of this.roads)v3(e.material,this.quality)}setEnvironment(e){this.environment=e}setLighting(e){this.lighting=e,this.track.dayNight?.setLighting(e)}updateWeather(e,t,n){if(this.disposed||!t)return;e=Number.isFinite(e)?Math.max(0,Math.min(.1,e)):0,this.time+=e;let r=Sb[this.settings.type],i=this.settings.enabled?this.settings.intensity:0,a=1-Math.exp(-e*3);for(let e in this.weights)this.weights[e]=W.lerp(this.weights[e],r[e]*i,a);let o=this.weights,s=this.environment||this.base,c=s.night??+(this.track.definition.id===`city`);this.tint.setHex(r.tint).multiplyScalar(1-c*.7),this.fogColor.copy(s.fogColor).lerp(this.tint,(o.fog+o.cloud*.3)*.68),this.sky.copy(s.color).lerp(this.fogColor,this.environment?Math.min(.85,o.fog+o.cloud*.5):.7).multiplyScalar(1-o.cloud*.28),this.scene.background?.isColor&&this.scene.background.copy(this.sky),this.scene.fog&&(this.scene.fog.color.copy(this.fogColor),this.scene.fog.near=W.lerp(s.near,35,o.fog),this.scene.fog.far=W.lerp(s.far,Math.max(180,s.far*r.far),Math.min(1,o.fog+o.cloud*.5)));for(let e of this.roads)e.material.roughness=W.lerp(e.roughness,e.material.userData.roadSurface?.profile.wet??.24,e.material.userData.roadSurface?1-(1-o.rain)**2:o.rain),e.material.envMapIntensity=W.lerp(e.envMapIntensity,1.45,o.rain),e.material.color.copy(e.color).multiplyScalar(1-o.rain*.12),y3(e.material,o.rain,o.sand,c);let l=this.time%17-12.5;this.lightState.cloud=o.cloud,this.lightState.sand=o.sand,this.lightState.flash=this.settings.enabled&&this.settings.type===`storm`&&l>=0&&l<.24?Math.sin(l/.24*Math.PI)**2*.22*i:0,this.lighting?.setWeather(this.lightState),this.particles.update(this.time,t,n,o.rain,o.sand,Ey(this.quality))}restore(){let e=!this.disposed&&this.environment||this.base;this.sky.copy(e.color),this.fogColor.copy(e.fogColor),this.scene.background===this.base.background&&this.scene.background.copy(e.color),this.scene.fog===this.base.fog&&(this.scene.fog.color.copy(e.fogColor),this.scene.fog.near=e.near,this.scene.fog.far=e.far);for(let t of this.roads)t.material.color.copy(t.color),t.material.roughness=t.roughness,t.material.envMapIntensity=t.envMapIntensity,y3(t.material,0,0,e.night??0);this.lightState.cloud=0,this.lightState.sand=0,this.lightState.flash=0,this.lighting?.setWeather(this.lightState)}disposeWeather(){this.disposed||(this.disposed=!0,this.restore(),this.particles.dispose(),this.group.removeFromParent(),this.lighting=null)}};Object.freeze({dawn:6,morning:8,noon:12,sunset:18,night:22});var e8=Object.freeze({coastal:{start:8,ground:6519920,sky:6397633,sun:1,ambient:1,fog:1},mountain:{start:8,ground:7501676,sky:9152187,sun:.94,ambient:1,fog:.82},desert:{start:12,ground:0x9a7953,sky:9352655,sun:1.06,ambient:1.02,fog:1.1},city:{start:21,ground:3357005,sky:1121077,sun:1,ambient:1,fog:1},forest:{start:9,ground:5663818,sky:9023157,sun:.92,ambient:1.04,fog:.88}}),t8=e=>(e%24+24)%24,n8=[[0,594731,2502727,1977920,0xaec9ef,8494542,.8,1.2,1],[4,858161,3159631,2832715,0xaec9ef,8887758,.8,1.2,1],[6,6716318,0xf2ad7e,0xbba69c,0xffba80,0xc1c5d6,1.75,1.75,.38],[8,7581137,0xd3e4eb,0xb4ced7,0xffe6bc,0xe0efff,2.75,2.15,0],[12,6397643,0xc4e0ed,0xb3cfdb,0xfff2db,0xe7f5ff,3.1,2.2,0],[16,8563655,0xe7d0b5,0xcac1b5,0xffdbab,0xdde6ef,2.7,2.05,0],[18,6643341,0xf79c65,0xb79a97,0xffac6f,0xb9b6d3,1.8,1.7,.38],[20,1055545,4930905,3489874,0xaec9ef,8887758,.82,1.25,1],[24,594731,2502727,1977920,0xaec9ef,8494542,.8,1.2,1]].map(([e,t,n,r,i,a,o,s,c])=>({hour:e,sky:new Y(t),horizon:new Y(n),fog:new Y(r),sun:new Y(i),hemi:new Y(a),direct:o,ambient:s,night:c})),r8=new Y(1055024),i8=new Y(3160137),a8=new Y(7952746),o8=new Y(2504006),s8=new Y(0xadc7ff),c8=new Y(8623848),l8=class{constructor(e,t){this.scene=e,this.profile=e8[t.definition.id],this.startTime=this.profile.start,this.timeOfDay=this.startTime,this.visualTime=this.startTime,this.timeScale=72,this.enabled=!0,this.disposed=!1,this.originalEnvironmentIntensity=e.environmentIntensity,this.state={color:new Y,horizon:new Y,fogColor:new Y,sunColor:new Y,hemiColor:new Y,groundColor:new Y,trackSky:new Y(this.profile.sky),direction:new K,solarDirection:new K},this.glows=[];let n=new Set,r=new Set([2707036,9615285,4618114,0xa1bdac]);t.group.getObjectByName(`phase4a-environment`)?.traverse(e=>{for(let t of[e.material].flat().filter(Boolean))t.isMeshStandardMaterial&&r.has(t.color.getHex())&&!n.has(t)&&(n.add(t),this.glows.push({material:t,color:t.emissive.clone(),intensity:t.emissiveIntensity}),t.emissive.set(0xffd294))}),this.updateDayNight(0),e.background.copy(this.state.color),e.fog.color.copy(this.state.fogColor),e.fog.near=this.state.near,e.fog.far=this.state.far,this.sky=function(e,t){let n={uZenith:{value:t.color.clone()},uHorizon:{value:t.horizon.clone()},uFog:{value:t.fogColor.clone()},uSun:{value:t.solarDirection},uMoon:{value:t.direction},uNight:{value:t.night},uCloud:{value:0},uStars:{value:1}},r=new bf({side:1,depthWrite:!1,depthTest:!1,uniforms:n,vertexShader:`varying vec3 vDirection;void main(){vDirection=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
      varying vec3 vDirection;
      uniform vec3 uZenith,uHorizon,uFog,uSun,uMoon;
      uniform float uNight,uCloud,uStars;
      float hash(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}
      void main(){
        vec3 d=normalize(vDirection);
        vec3 color=mix(uHorizon,uZenith,smoothstep(0.,.72,d.y));
        color=mix(uFog,color,smoothstep(-.12,.015,d.y));
        float sun=dot(d,uSun),moon=dot(d,uMoon);
        float sunlight=(smoothstep(.9993,.9998,sun)*1.4+pow(max(sun,0.),180.)*.22)*smoothstep(-.06,.06,uSun.y)*(1.-uNight);
        float moonlight=smoothstep(.9996,.99985,moon)*smoothstep(.6,1.,uNight)*.8;
        float stars=0.;
        if(uStars>.5&&uNight>.01&&d.y>.08)stars=step(.9986,hash(floor(d*700.)))*smoothstep(.08,.4,d.y)*uNight*.32;
        color+=(vec3(1.,.7,.4)*sunlight+vec3(.65,.78,1.)*moonlight+stars)*(1.-uCloud);
        gl_FragColor=vec4(color,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),i=new Z(new uf(1,32,16),r);return i.name=`day-night-sky`,i.renderOrder=-100,i.frustumCulled=!1,e.add(i),{mesh:i,uniforms:n,update(e,r,a){e.getWorldPosition(i.position),i.scale.setScalar(e.far*.85),n.uZenith.value.copy(r.sky),n.uFog.value.copy(r.fogColor);let o=r.weights,s=Math.min(1,o.cloud+o.sand*.65+o.fog*.45);n.uHorizon.value.copy(t.horizon).lerp(r.fogColor,s),n.uNight.value=t.night,n.uCloud.value=s,n.uStars.value=+!!a},dispose(){i.removeFromParent(),i.geometry.dispose(),r.dispose()}}}(e,this.state)}setLighting(e){this.lighting=e,e.setTimeOfDay(this.state)}setTimeOfDay(e,{immediate:t=!1}={}){return this.disposed||!Number.isFinite(e)||(this.timeOfDay=t8(e),t&&(this.visualTime=this.timeOfDay,this.updateDayNight(0))),this.timeOfDay}setStartTime(e){return Number.isFinite(e)&&(this.startTime=t8(e)),this.startTime}reset(){this.setTimeOfDay(this.startTime,{immediate:!0})}setTimeScale(e){return Number.isFinite(e)&&(this.timeScale=W.clamp(e,0,3600)),this.timeScale}setEnabled(e){this.enabled=!!e}updateDayNight(e){if(this.disposed)return;if(e=Number.isFinite(e)?W.clamp(e,0,.1):0,this.enabled){let t=e*this.timeScale/3600;this.timeOfDay=t8(this.timeOfDay+t),this.visualTime=t8(this.visualTime+t)}let t=(this.timeOfDay-this.visualTime+36)%24-12;this.visualTime=t8(this.visualTime+t*(1-Math.exp(-e*2.8))),function(e,t,n){e=t8(e);let r=0;for(;r<n8.length-2&&e>n8[r+1].hour;)r++;let i=n8[r],a=n8[r+1],o=W.smoothstep(e,i.hour,a.hour),s=W.lerp;if(n.color.copy(i.sky).lerp(a.sky,o),n.horizon.copy(i.horizon).lerp(a.horizon,o),n.fogColor.copy(i.fog).lerp(a.fog,o),n.sunColor.copy(i.sun).lerp(a.sun,o),n.hemiColor.copy(i.hemi).lerp(a.hemi,o),n.groundColor.set(t.ground),n.night=s(i.night,a.night,o),n.sunIntensity=s(i.direct,a.direct,o)*t.sun,n.hemiIntensity=s(i.ambient,a.ambient,o)*t.ambient,n.color.lerp(n.trackSky,(1-n.night)*.16),n.near=260*t.fog,n.far=1250*t.fog,t===e8.mountain||t===e8.forest){let t=1-W.smoothstep(Math.abs(t8(e-6+12)-12),0,3);n.near*=1-t*.25,n.far*=1-t*.2}if(t===e8.city){let t=Math.exp(-(((e-6)/1.6)**2))+Math.exp(-(((e-18)/1.6)**2));n.color.copy(r8),n.horizon.copy(i8).lerp(a8,t*.65),n.fogColor.copy(o8).lerp(a8,t*.18),n.sunColor.copy(s8),n.hemiColor.copy(c8),n.night=1-t*.12,n.sunIntensity=1.05+t*.1,n.hemiIntensity=1.5+t*.1,n.near=150,n.far=850}let c=(e-6)*Math.PI/12,l=Math.sin(c);n.direction.set(Math.cos(c),.16+Math.max(0,l)*.84+Math.max(0,-l)*.35,Math.sin(c)*.45).normalize(),n.solarDirection.set(Math.cos(c),l,Math.sin(c)*.45).normalize(),n.environmentIntensity=s(.64,.26,n.night),t===e8.city&&(n.environmentIntensity=.42),n.phase=e<5||e>=20?`night`:e<7?`dawn`:e<11?`morning`:e<16?`noon`:e<19?`sunset`:`night`}(this.visualTime,this.profile,this.state),this.scene.environmentIntensity=this.state.environmentIntensity;for(let e of this.glows)e.material.emissiveIntensity=e.intensity*(1-this.state.night)+.75*this.state.night;this.lighting?.setTimeOfDay(this.state)}updateSky(e,t,n){!this.disposed&&e&&this.sky.update(e,t,Ey(n).skyStars)}disposeDayNight(){if(!this.disposed){this.disposed=!0,this.sky.dispose(),this.scene.environmentIntensity=this.originalEnvironmentIntensity;for(let e of this.glows)e.material.emissive.copy(e.color),e.material.emissiveIntensity=e.intensity;this.glows.length=0,this.lighting?.setTimeOfDay(null),this.lighting=null}}},u8=[0xf1c6a5,0xc78f6d,0xe4b18c,9922382,0xf5d2b4],d8=[3156279,5454386,2442064,0x9b6941,3878995,0xd6b678],f8=[0xe78566,5810605,0xe6b953,8095940,0xc878a2,9219958,0xe8dfc8,5670572],p8=[3491159,5591909,7169367,3428171];function m8(e,t=`watch`){let n=new li,r=new li,i=new li,a=[];n.add(r),r.position.y=.91,r.add(i),i.position.y=.7;let o=new Y(u8[e%u8.length]),s=new Y(d8[(e*5+2)%d8.length]),c=new Y(f8[e%f8.length]),l=new Y(p8[e%p8.length]),u=new Y(0xf7f0db),d=new Y(2370360);function f(e,t,n,r,i,o,s,c=s,l=s,u=0,d=0,f=0){let p=new li;p.position.set(r,i,o),p.rotation.set(u,d,f),p.scale.set(s,c,l),p.updateMatrix(),a.push({shape:e,bone:t,color:n.isColor?n:new Y(n),matrix:p.matrix.clone()})}f(`round`,r,c,0,.24,0,.43,.55,.27),f(`round`,r,c,0,-.035,0,.36,.2,.28),f(`round`,r,u,0,.27,.145,.035,.43,.012);for(let e of[-1,1])f(`round`,r,u,e*.09,.47,.13,.13,.09,.03,0,0,-e*.32);f(`round`,r,d,-.155,.24,.151,.035,.42,.021,0,0,-.1),f(`round`,r,u,.12,.28,.15,.09,.07,.018),f(`sphere`,r,o,0,.53,0,.085,.105,.085),f(`sphere`,i,o,0,0,0,.2,.244,.185);for(let t of[-1,1])f(`sphere`,i,o,t*.195,-.015,0,.04,.066,.045),f(`sphere`,i,0xc67f6f,t*.111,-.075,.154,.042,.019,.012),f(`sphere`,i,d,t*.079,.028,.17,.061,.078,.018),f(`sphere`,i,u,t*.079,.023,.183,.049,.063,.016),f(`sphere`,i,e%2?4550265:7955018,t*.076,.017,.197,.025,.045,.01),f(`sphere`,i,d,t*.076,.017,.206,.013,.034,.006),f(`sphere`,i,u,t*.076-.008,.038,.212,.009,.013,.004),f(`round`,i,s,t*.08,.122,.166,.085,.012,.012,0,0,-t*.1);f(`sphere`,i,o,0,-.045,.18,.024,.033,.026),f(`smile`,i,t===`cheer`?8603470:0x9b5d54,0,-.099,.175,1,t===`cheer`?1.4:.7,1,0,0,Math.PI),f(`hair`,i,s,0,0,-.005,1);let p=e%4;for(let e=0;e<5;e++)f(`sphere`,i,s,(e-2)*.061,.171-Math.abs(e-2)*.014,.155,.045,.1+e%2*.025,.055,0,0,(e-2)*-.2);if(p===0)for(let e of[-1,1])f(`sphere`,i,s,e*.177,-.075,-.065,.078,.21,.14,0,0,e*.1);else if(p===1)f(`sphere`,i,c,.1,.11,-.2,.055),f(`sphere`,i,s,.13,-.025,-.25,.095,.19,.1,-.35,0,-.25);else if(p===2)for(let e=0;e<3;e++)f(`sphere`,i,s,(e-1)*.09,.23,-.065,.062,.13,.1,0,0,(e-1)*-.5);else f(`cylinder`,i,c,0,.205,-.015,.235,.095,.22),f(`round`,i,c,0,.17,.17,.44,.035,.23),f(`round`,i,u,0,.245,.182,.09,.04,.02);let m=[],h=[];for(let e of[-1,1]){let t=new li,n=new li;t.position.set(e*.256,.425,0),n.position.y=-.245,r.add(t),t.add(n),m.push({upper:t,lower:n,side:e}),f(`round`,t,c,0,-.09,0,.15,.23,.17),f(`sphere`,n,o,0,-.102,0,.062,.13,.066),f(`round`,t,u,0,-.2,0,.154,.035,.174),f(`sphere`,n,o,0,-.23,.01,.071,.086,.053),f(`round`,n,d,0,-.17,0,.131,.024,.137);let i=new li,a=new li;i.position.set(e*.105,-.075,0),a.position.y=-.37,r.add(i),i.add(a),h.push({upper:i,lower:a,side:e}),f(`round`,i,l,0,-.17,0,.165,.38,.2),f(`round`,a,l,0,-.155,0,.14,.33,.17),f(`round`,a,u,0,-.326,.053,.175,.12,.32),f(`round`,a,d,0,-.384,.053,.18,.028,.32),f(`round`,a,c,0,-.29,.14,.12,.025,.1)}return t===`photo`&&(f(`round`,r,d,0,.53,.43,.22,.14,.08),f(`cylinder`,r,4609893,0,.53,.49,.048,.09,.048,Math.PI/2),f(`sphere`,r,8897998,0,.53,.541,.028,.028,.008),f(`round`,r,c,-.06,.62,.43,.06,.035,.06)),t===`fish`&&(f(`cylinder`,r,7033921,.19,.34,.85,.012,1.8,.012,Math.PI/2-.35),f(`cylinder`,r,0xced6c2,.19,-.58,1.69,.002,1.2,.002)),{root:n,hips:r,head:i,arms:m,legs:h,parts:a,skin:o,shirt:c,hair:s,style:p,role:t,index:e,height:1.99}}function h8(e,t,n=!1){let{hips:r,head:i,arms:a,legs:o,role:s,index:c}=e,l=t+c*.79,u=s===`walk`,d=s===`sit`||s===`fish`,f=s===`wave`||s===`cheer`||n;r.position.y=d?.58:.855+(u?Math.abs(Math.sin(l*4))*.018:Math.sin(l*1.5)*.008),r.rotation.y=s===`talk`?Math.sin(l*.7)*.08:0,i.rotation.set(0,s===`watch`?Math.sin(l*.4)*.13:s===`talk`?Math.sin(l)*.12:0,Math.sin(l*1.1)*.025);for(let e=0;e<2;e++){let t=a[e],n=o[e],r=t.side,c=l*4+e*Math.PI;t.upper.rotation.set(u?-Math.sin(c)*.42:s===`talk`?-.35+Math.sin(l*2+e)*.22:d?-.6:.04,0,r*.1),t.lower.rotation.set(-.12,0,0),n.upper.rotation.set(d?-Math.PI/2:u?Math.sin(c)*.48:0,0,0),n.lower.rotation.set(d?Math.PI/2:u?Math.max(0,-Math.sin(c))*.55:0,0,0),f&&(e===1||s===`cheer`)&&(t.upper.rotation.set(-.15,0,r*(2.25+Math.sin(l*4+e)*.14)),t.lower.rotation.set(-.15,0,r*(.3+Math.sin(l*6)*.25))),s===`photo`&&(t.upper.rotation.set(-1.05,0,-r*.28),t.lower.rotation.set(-1.08,0,0),i.rotation.y=0),s===`fish`&&(t.upper.rotation.set(-.7,0,-r*.15),t.lower.rotation.set(-.65,0,0))}e.root.updateMatrixWorld(!0)}function g8(e){let t={round:new nu(1,1,1),sphere:new uf(1,8,5),hair:new uf(1,8,5,0,Math.PI*2,0,1.3).scale(.225,.259,.218)};function n(e){let n=e.map(([e,n,r,i,a,o,s,c])=>{let l=t[e].clone();l.scale(o,s,c),l.translate(r,i,a);let u=new Y(n),d=new Float32Array(l.attributes.position.count*3);for(let e=0;e<d.length;e+=3)d[e]=u.r,d[e+1]=u.g,d[e+2]=u.b;return l.setAttribute(`color`,new Ea(d,3)),l}),r=e2(n);return n.forEach(e=>e.dispose()),r}let r={};for(let e of[!1,!0]){let t=e?-.275:0,i=e?`seated`:`standing`;r[i+`Body`]=n([[`round`,0xffffff,0,1.075+t,0,.43,.59,.28],...[-1,1].flatMap(n=>e?[[`round`,7502734,n*.105,.505,.18,.16,.16,.45],[`round`,7502734,n*.105,.29,.37,.14,.44,.17],[`round`,0xf3eddf,n*.105,.08,.43,.18,.12,.31],[`round`,0xffffff,n*.28,1.035+t,0,.15,.48,.17]]:[[`round`,7502734,n*.105,.405,0,.16,.79,.19],[`round`,0xf3eddf,n*.105,.025,.06,.18,.12,.31],[`round`,0xffffff,n*.28,1.035,0,.15,.48,.17]])]),r[i+`Head`]=n([[`sphere`,0xffffff,0,1.555+t,0,.2,.244,.185],[`hair`,2565687,0,1.555+t,-.005,1,1,1],...[-1,1].map(e=>[`round`,2698040,e*.079,1.585+t,.177,.065,.095,.025])])}return Object.values(t).forEach(e=>e.dispose()),r}var _8={coastal:{accent:5615283,wood:0xbaa07b,flower:0xf198ae,label:`Quảng trường ven biển`},mountain:{accent:7835566,wood:9729884,flower:0xe3b569,label:`Điểm nghỉ đèo mây`},desert:{accent:0xda8f61,wood:0xa37a53,flower:0xf2c56d,label:`Trạm nghỉ hẻm núi`},city:{accent:0xa07bc2,wood:5399924,flower:6736064,label:`Phố cổ vũ`},forest:{accent:7905418,wood:9206105,flower:0xd7b3d8,label:`Sân nghỉ rừng xanh`}};function v8(e,t,n,r){let i=Math.sin(e.yaw),a=Math.cos(e.yaw);return{x:e.x+a*t+i*r,y:e.y+n,z:e.z-i*t+a*r}}var y8=28,b8=class{constructor(e,t){this.scene=e,this.track=t.track,this.plan=function(e){let{track:t}=e,n=t.definition.id,r=_8[n],i=[],a=[],o=[],s=[...e.reservations],c=e.group.getObjectByName(n===`coastal`?`coastal-island`:`terrain`),l=new yh(new K,new K(0,-1,0)),u=[];c?.updateWorldMatrix(!0,!1);function d(e,t){return u.length=0,l.ray.origin.set(e,500,t),c&&l.intersectObject(c,!1,u),u[0]?.point.y}function f(e,t,n,r,i,a,s,c=s,l=s,u=0){let d=v8(e,r,i,a),f=new li;f.position.set(d.x,d.y,d.z),f.rotation.set(0,e.yaw,u),f.scale.set(s,c,l),f.updateMatrix(),o.push({shape:t,color:new Y(n),matrix:f.matrix.clone(),site:e})}function p(e,n,r,i,o=0,s=0,c=0){let l=v8(e,r,o,i);if(!d3(t,l.x,l.z,.65+c))return;let u=.92+a.length%5*.023;a.push({...l,site:e,role:n,yaw:e.yaw+s,scale:u,walkRadius:c,index:a.length})}function m(e,t,n){f(e,`round`,r.wood,t,.44,n,1.75,.16,.52),f(e,`round`,r.wood,t,.87,n-.27,1.75,.64,.11);for(let r of[-1,1])f(e,`round`,4213584,t+r*.65,.21,n,.1,.42,.43)}function h(e,t,i){f(e,`round`,r.wood,t,.24,i,.9,.48,.9);for(let r of[-1,0,1])f(e,`sphere`,n===`desert`?7901814:7118192,t+r*.22,.59,i,.32,.31,.31);if(n===`forest`)for(let n of[-1,1])f(e,`cylinder`,0xe7d8b9,t+n*.22,.62,i+.13,.035,.2,.035),f(e,`sphere`,0xc78375,t+n*.22,.74,i+.13,.13,.065,.13);else for(let n=0;n<5;n++){let a=n*2.4,o=t+Math.sin(a)*.27,s=i+Math.cos(a)*.27;f(e,`cylinder`,7180130,o,.87,s,.012,.4,.012);for(let t=0;t<5;t++){let n=t/5*Math.PI*2;f(e,`sphere`,r.flower,o+Math.sin(n)*.065,1.06,s+Math.cos(n)*.065,.058,.025,.058)}f(e,`sphere`,0xf4d79c,o,1.075,s,.035,.018,.035)}}function g(e){for(let t of[-4.7,-2.35,0,2.35,4.7])f(e,`round`,r.wood,t,.58,3.7,.1,1.16,.1);for(let t of[.35,.95])f(e,`round`,r.wood,0,t,3.7,9.5,.1,.11);for(let t of[-3.5,0,3.5])f(e,`round`,r.accent,t,.67,3.76,1.7,.4,.035)}function _(a,o,c){for(let l of[t.width/2+14,t.width/2+20,t.width/2+32,t.width/2+46,t.width/2+62])for(let u of[0,.01,-.01,.022,-.022,.04,-.04,.065,-.065]){let _=t.frame(a+u,o*l).position;if(!e.safe(_.x,_.z,8.8)||s.some(e=>Math.hypot(_.x-e.x,_.z-e.z)<7.8+e.radius+1)||e.colliders.some(e=>e.radius>1.7&&Math.hypot(_.x-e.x,_.z-e.z)<7.8+e.radius+1))continue;let v=[[0,0],[-5,-4],[-5,4],[5,-4],[5,4]].map(([e,t])=>d(_.x+e,_.z+t));if(v.some(e=>e===void 0)||Math.max(...v)-Math.min(...v)>2||n===`coastal`&&Math.min(...v)<-2.5)continue;let y=t.frame(a+u).position,b={x:_.x,z:_.z,y:Math.max(...v)+.85,bottom:Math.min(...v)-.15,yaw:Math.atan2(y.x-_.x,y.z-_.z),radius:7.8,name:`${n}-spectators-${c}`,kind:`plaza`,label:r.label};i.push(b),s.push(b);let x=b.y-b.bottom;f(b,`round`,n===`city`?6648958:0xb6ac92,0,-x/2,0,11,x,8.7),f(b,`round`,n===`city`?9147292:0xd0c5a8,0,.015,0,10.8,.06,8.5),f(b,`round`,r.wood,5.7,-.23,1.8,1,.4,1.8),f(b,`round`,r.wood,6.4,-.57,1.8,.65,.3,1.8),g(b),m(b,2,-1.9),f(b,`round`,r.accent,-2.7,.6,-2.1,2.7,1.2,1.6),f(b,`round`,0xeee4cb,-2.7,1.24,-1.9,3,.15,2);for(let e of[-4,-1.4])f(b,`cylinder`,r.wood,e,1.53,-2.5,.045,3.06,.045);f(b,`round`,r.accent,-2.7,3.08,-2.1,3.4,.16,2.7);for(let e of[-4.6,4.6])f(b,`cylinder`,5859189,e,1.8,-3.5,.035,3.6,.035),f(b,`round`,r.accent,e+.28,3.3,-3.5,.6,.5,.035),h(b,e,-.2);return p(b,`cheer`,-3.6,2.45,.05),p(b,`wave`,-1.2,2.45,.05),p(b,`photo`,1.2,2.45,.05),p(b,`watch`,3.6,2.45,.05),p(b,`sit`,2,-1.85,.1),p(b,`talk`,-2.7,-.7,.05),b}return null}for(let[e,t]of[.015,.29,.63].entries())_(t,e===1?1:-1,e);for(let e of t.group.userData.immersiveEnvironment?.sites??[]){let t=e.name;if(/waterfall|skyline/.test(t))continue;let n={...e,kind:`landmark`,label:t};if(i.push(n),t.includes(`village`))p(n,`talk`,-5.8,6.8,0,Math.PI/2),p(n,`talk`,-4,6.8,0,-Math.PI/2),p(n,`photo`,5.7,6.5),p(n,`walk`,0,6.7,0,0,1.8),m(n,1,5.3),h(n,7.7,6.5);else if(t.includes(`lighthouse`))p(n,`photo`,-2.8,5.2),p(n,`watch`,1,5.2),h(n,-3.8,4.9);else if(t.includes(`lookout`))p(n,`photo`,-5,5.7,.31),p(n,`wave`,5,5.7,.31),p(n,`walk`,0,4.5,.31,0,1.8),h(n,-7,4.5);else if(t.includes(`rest-stop`))p(n,`talk`,-6,5.1,0,Math.PI),p(n,`talk`,-6,3.6),p(n,`walk`,0,4.9,0,0,1.4),p(n,`photo`,6,5),m(n,7,0),h(n,-8,0);else if(t.includes(`water-tower`))p(n,`watch`,-3,7,1),p(n,`photo`,3,7,1);else if(t.includes(`streetfront`))p(n,`talk`,-7,5,0,Math.PI/2),p(n,`talk`,-5.6,5,0,-Math.PI/2),p(n,`photo`,5.6,5),p(n,`walk`,0,5,0,0,1.8),h(n,-9,4.4),h(n,9,4.4);else if(t===`forest-lake`){f(n,`round`,r.wood,0,.96,12.3,.52,.12,.52);for(let e of[-.18,.18])for(let t of[-.18,.18])f(n,`round`,5004368,e,.75,12.3+t,.055,.35,.055);p(n,`fish`,0,12.3,.58,Math.PI),p(n,`photo`,0,23,.58,Math.PI/2)}else t.includes(`ranger-cabin`)&&(p(n,`watch`,-2.5,4.6,.53),p(n,`talk`,0,4.6,.53),p(n,`photo`,2.5,4.6,.53),h(n,-4.5,5))}return{sites:i,people:a,props:o,theme:r}}(t),this.group=new ui,this.group.name=`phase5a-living-world`,this.group.userData.provenance=`Original procedural characters and props; HOÀNG ANH RACING Phase 5A`,e.add(this.group),this.enabled=!0,this.disposed=!1,this.time=0,this.selectionTime=1,this.animationTime=1,this.quality=null,this.people=this.plan.people.map(e=>({...e,rig:m8(e.index,e.role),distance:1/0,near:!1})),this.library={round:new n4(1,1,1,2,.16),sphere:new uf(1,12,8),hair:function(){let e=[],t=[];for(let t=0;t<=12;t++)for(let n=0;n<=20;n++){let r=n/20*Math.PI*2,i=t/12*(1.95-.76*Math.max(0,Math.sin(r)));e.push(Math.cos(r)*Math.sin(i)*.225,Math.cos(i)*.259,Math.sin(r)*Math.sin(i)*.218)}for(let e=0;e<12;e++)for(let n=0;n<20;n++){let r=e*21+n;t.push(r,r+1,r+20+1,r+1,r+20+2,r+20+1)}let n=new go;return n.setAttribute(`position`,new X(e,3)),n.setIndex(t),n.computeVertexNormals(),n}(),smile:new df(.042,.007,5,12,Math.PI),cylinder:new iu(1,1,1,12)},this.matrix=new J,this.cameraPosition=new K,this.vehiclePosition=new K,this.near=[],this.candidates=[],this.batches={},this.proxies={},this.propBatches={};let n=new Sf({color:0xffffff,roughness:.78,emissive:0xffffff,emissiveIntensity:.025}),r=n.clone();r.vertexColors=!0;let i=(e,t,n,r,i=!1)=>{let a=new Cc(e,t,Math.max(1,n));return a.name=r,a.count=0,a.frustumCulled=!1,a.castShadow=i,a.receiveShadow=!0,a.instanceMatrix.setUsage(vt),a.boundingSphere=new sa().setFromPoints(this.track.samples).expandByScalar(350).getBoundingSphere(new ao),a.setColorAt(0,new Y(0xffffff)),a.instanceColor.setUsage(vt),this.group.add(a),a};for(let[e,t]of Object.entries(this.library)){let r=0;for(let t of this.people)r=Math.max(r,t.rig.parts.filter(t=>t.shape===e).length);this.batches[e]=i(t,n,y8*r,`npc-detail-`+e,!0);let a=this.plan.props.filter(t=>t.shape===e);a.length&&(this.propBatches[e]={mesh:i(t,n,a.length,`living-props-`+e),rows:a})}for(let[e,t]of Object.entries(g8(this.library)))this.proxies[e]=i(t,r,this.people.length,`npc-far-`+e);this.batchList=Object.values(this.batches),this.proxyList=Object.values(this.proxies),this.propList=Object.values(this.propBatches),this.stats={total:this.people.length,active:0,far:0,hidden:this.people.length,sites:this.plan.sites.length,plazas:this.plan.sites.filter(e=>e.kind===`plaza`).length,propInstances:this.plan.props.length,animationHz:0}}setEnabled(e){this.disposed||(this.enabled=!!e,this.group.visible=this.enabled,this.selectionTime=1,this.enabled||(this.stats.active=0,this.stats.far=0,this.stats.hidden=this.people.length))}place(e){let t=e.rig;if(t.root.position.set(e.x,e.y,e.z),t.root.rotation.y=e.yaw,t.root.scale.setScalar(e.scale),e.walkRadius){let n=this.time*.32+e.index*.7,r=e.walkRadius,i=Math.sin(e.yaw),a=Math.cos(e.yaw),o=Math.cos(n)*r,s=Math.sin(n)*.35*r;t.root.position.x+=a*o+i*s,t.root.position.z+=-i*o+a*s,t.root.rotation.y=e.yaw+Math.atan2(-Math.sin(n)*r,Math.cos(n)*.35*r)}return t}select(e,t){e.getWorldPosition(this.cameraPosition),this.candidates.length=0,this.near.length=0;for(let e of this.people)e.distance=this.cameraPosition.distanceToSquared(e),e.near=!1,e.distance<t.npcDistance*t.npcDistance&&this.candidates.push(e);this.candidates.sort((e,t)=>e.distance-t.distance||e.index-t.index);for(let e of this.candidates){if(this.near.length>=t.npcActive)break;e.near=!0,this.near.push(e)}for(let e of this.proxyList)e.count=0;let n=0;for(let e of this.people){if(e.near||e.distance>t.sceneryDistance*t.sceneryDistance)continue;let r=this.place(e);r.root.updateMatrix();let i=e.role===`sit`||e.role===`fish`?`seated`:`standing`,a=this.proxies[i+`Body`],o=this.proxies[i+`Head`],s=a.count++;o.count++,a.setMatrixAt(s,r.root.matrix),a.setColorAt(s,r.shirt),o.setMatrixAt(s,r.root.matrix),o.setColorAt(s,r.skin),n++}for(let e of this.proxyList)e.instanceMatrix.needsUpdate=!0,e.instanceColor.needsUpdate=!0;for(let{mesh:e,rows:n}of this.propList){e.count=0;for(let r of n){if(this.cameraPosition.distanceToSquared(r.site)>t.sceneryDistance*t.sceneryDistance)continue;let n=e.count++;e.setMatrixAt(n,r.matrix),e.setColorAt(n,r.color)}e.instanceMatrix.needsUpdate=!0,e.instanceColor.needsUpdate=!0}this.stats.active=this.near.length,this.stats.far=n,this.stats.hidden=this.people.length-this.near.length-n}animate(e){e?.getWorldPosition?e.getWorldPosition(this.vehiclePosition):e?.position&&this.vehiclePosition.copy(e.position);for(let e of this.batchList)e.count=0;for(let t of this.near){let n=this.place(t),r=!!e&&(t.role===`watch`||t.role===`wave`)&&this.vehiclePosition.distanceToSquared(n.root.position)<1764;h8(n,this.time,r);for(let e of n.parts){let t=this.batches[e.shape],n=t.count++;t.setMatrixAt(n,this.matrix.multiplyMatrices(e.bone.matrixWorld,e.matrix)),t.setColorAt(n,e.color)}}for(let e of this.batchList)e.instanceMatrix.needsUpdate=!0,e.instanceColor.needsUpdate=!0}update(e,t,n=`high`,r){if(this.disposed||!this.enabled||!t)return;let i=Number.isFinite(e)?W.clamp(e,0,.1):0,a=Ey(n);this.time+=i,this.selectionTime+=i,this.animationTime+=i;let o=this.quality!==a;this.quality=a;let s=!1;(this.selectionTime>=.25||o)&&(this.selectionTime=0,this.select(t,a),s=!0),(this.animationTime>=1/a.npcHz||s)&&(this.animationTime=s?0:this.animationTime%(1/a.npcHz),this.animate(r)),this.stats.animationHz=a.npcHz}dispose(){this.disposed||(this.disposed=!0,x3(this.group),this.group.clear(),this.near.length=0,this.candidates.length=0,this.people.length=0,this.plan.people.length=0,this.plan.props.length=0,this.plan.sites.length=0)}},x8=class{constructor(e,t){this.track=t,this.layout=nb(t),this.root=new ui,this.root.name=`phase5b-track-features`,this.staticRoot=new ui,this.staticRoot.name=`phase5b-obstacles`,t.group.add(this.staticRoot),e.add(this.root),this.dummy=new li,this.pools=[],this.time=0,this.serial=0,this.race=null,this.disposed=!1,this.enabled=!0;let n=new nu(1,1,1),r=new iu(1,1,1,12),i=new au(1,1,12),a=new df(1,.045,5,24),o=new iu(1,1,1,12);o.rotateZ(Math.PI/2);let s=(e,t={})=>new Sf({color:e,roughness:.55,...t}),c=s(2082800,{emissive:48616,emissiveIntensity:1.1,metalness:.35}),l=s(1583668),u=s(0xe6ecec,{emissive:0xc8dfed,emissiveIntensity:.2}),d=s(0xff6432,{emissive:0xff4919,emissiveIntensity:.18}),f=s(0x9c6a3c),p=s(2707046,{metalness:.5}),m=s(6650503);this.library={geometry:[n,r,i,a,o],materials:[c,l,u,d,f,p,m]};let h=[{geo:r,mat:c,pos:[0,1.4,0],size:[.43,1.25,.43]},{geo:r,mat:u,pos:[0,1.85,0],size:[.46,.16,.46]},{geo:n,mat:l,pos:[0,2.1,0],size:[.24,.35,.25]},{geo:n,mat:u,pos:[0,1.35,.435],size:[.13,.6,.04]}];for(let e of h)this.makePool(this.root,this.layout.pickups,e,!0);let g=(e,t,n,r)=>({geo:e,mat:t,pos:n,size:r});for(let e of[`cone`,`barrier`,`crate`,`van`,`parked`,`fence`]){let t=this.layout.obstacles.filter(t=>t.type===e);if(!t.length)continue;let a=[];if(e===`cone`&&(a=[g(n,l,[0,.1,0],[.9,.2,.9]),g(i,d,[0,.6,0],[.4,1,.4]),g(r,u,[0,.65,0],[.23,.15,.23])]),e===`barrier`&&(a=[g(n,d,[0,.8,0],[3,.65,.4]),...[-.23,.23].flatMap(e=>[-.8,.8].map(t=>g(n,u,[t,.8,e],[.38,.6,.05]))),...[-1.15,1.15].map(e=>g(n,m,[e,.4,0],[.14,.8,1.2]))]),e===`crate`&&(a=[g(n,f,[0,.75,0],[1.7,1.5,1.7]),...[-.65,.65].map(e=>g(n,l,[e,.75,.86],[.12,1.5,.035]))]),e===`fence`&&(a=[...[.4,1.8].map(e=>g(n,m,[0,e,0],[3.4,.12,.15])),...[-1.6,-.96,-.32,.32,.96,1.6].map(e=>g(n,m,[e,1.05,0],[.065,1.65,.1])),g(n,d,[0,1.2,.1],[2,.3,.05]),...[-1.5,1.5].map(e=>g(n,l,[e,.1,0],[.3,.2,.6]))]),e===`van`||e===`parked`){let t=e===`van`,r=t?5.4:4.6,i=t?2.3:2.1;a=[g(n,t?u:d,[0,t?1.4:.7,t?-.5:0],[i,t?2.3:.8,t?3.8:r]),g(n,p,[0,t?1.4:1.3,t?1.65:.1],[i*.9,t?1.5:.7,t?1.5:2.4]),g(n,u,[0,.65,r/2+.02],[i*.85,.2,.08])],t&&(a=[g(n,u,[0,.65,0],[i,.7,r]),g(n,u,[0,1.7,-.7],[i,1.95,4]),g(n,p,[0,1.6,1.75],[i*.9,1.2,1.65]),g(n,u,[0,1.03,2.15],[i,.18,1.1]),g(n,u,[0,2.25,1.7],[i,.15,1.95]),g(n,l,[0,1.6,-2.72],[.035,1.9,.04]),g(n,l,[0,.4,-2.73],[i,.18,.08]),...[-.85,.85].map(e=>g(n,d,[e,.95,-2.73],[.2,.4,.05])),...[-.14,.14].map(e=>g(n,l,[e,1.4,-2.74],[.07,.22,.045])),g(n,u,[0,.8,2.72],[i*.85,.18,.05])]);for(let e of[-i/2,i/2])for(let t of[-r*.32,r*.32])a.push(g(o,l,[e,.42,t],[.22,.42,.42]))}for(let e of a)this.makePool(this.staticRoot,t,e,!1)}let _=new Map;for(let e of this.pools.filter(e=>!e.animated)){let t=e.part.geo.id+`:`+e.part.mat.id;_.has(t)||_.set(t,[]),_.get(t).push(e)}let v=new J;for(let e of _.values()){let t=new Cc(e[0].part.geo,e[0].part.mat,e.reduce((e,t)=>e+t.mesh.count,0));t.name=`traffic-obstacles`;let n=0;for(let r of e){for(let e=0;e<r.mesh.count;e++)r.mesh.getMatrixAt(e,v),t.setMatrixAt(n++,v);r.mesh.removeFromParent(),r.mesh.dispose()}this.staticRoot.add(t)}let y=new cs({color:7468799,transparent:!0,opacity:0,depthWrite:!1});this.library.materials.push(y),this.flash=new Z(a,y),this.flash.rotation.x=-Math.PI/2,this.flash.visible=!1,this.root.add(this.flash),this.flashTime=0,this.update(0,null,`high`)}makePool(e,t,n,r){let i=new Cc(n.geo,n.mat,t.length);i.name=r?`nitro-bottles`:`traffic-obstacles`,i.instanceMatrix.setUsage(r?vt:_t),i.frustumCulled=!1,i.castShadow=!1,e.add(i);let a={mesh:i,rows:t,part:n,frames:t.map(e=>this.track.frame(e.distance/this.track.length,e.offset)),animated:r};this.pools.push(a),this.pack(a,null,1/0)}pack(e,t,n){let r=0,i=this.dummy;for(let a=0;a<e.rows.length;a++){let o=e.rows[a],s=e.frames[a];t&&s.position.distanceToSquared(t.position)>n*n||e.animated&&this.race&&this.race.availableAt[o.id]>this.raceTime||(i.position.copy(s.position),i.quaternion.copy(s.quaternion),i.scale.set(...e.part.size),e.animated&&i.rotateY(this.time*.45),i.translateX(e.part.pos[0]),i.translateY(e.part.pos[1]+(e.animated?Math.sin(this.time*2+o.id)*.17:0)),i.translateZ(e.part.pos[2]),i.updateMatrix(),e.mesh.setMatrixAt(r++,i.matrix))}e.mesh.count=r,e.mesh.instanceMatrix.needsUpdate=!0}bindRace(e){this.race=e,this.serial=e?.serial??0,this.flashTime=0,this.flash.visible=!1}setEnabled(e){this.enabled=e,this.root.visible=e,this.staticRoot.visible=e}update(e,t,n=`high`){if(this.disposed||!this.enabled)return;this.time+=e,this.raceTime=this.race?.time??0;let r=Ey(n).sceneryDistance;for(let e of this.pools)e.animated&&this.pack(e,t,r);if(this.race&&this.race.serial!==this.serial){this.serial=this.race.serial,this.flashTime=.6;let e=this.race.lastPickup;this.flash.position.copy(this.track.frame(e.distance/this.track.length,e.offset).position),this.flash.position.y+=.6}this.flashTime=Math.max(0,this.flashTime-e),this.flash.visible=this.flashTime>0,this.flash.scale.setScalar(1+(1-this.flashTime/.6)*4),this.flash.material.opacity=this.flashTime/.6}dispose(){if(this.disposed)return;this.disposed=!0,this.root.add(this.staticRoot),x3(this.root);let e=new Set(this.pools.map(e=>e.part.geo));e.add(this.flash.geometry);for(let t of this.library.geometry)e.has(t)||t.dispose();let t=new Set(this.pools.map(e=>e.part.mat));t.add(this.flash.material);for(let e of this.library.materials)t.has(e)||e.dispose();this.race=null}},S8={coastal:function(e){let{track:t,group:n,random:r,batch:i,scatter:a,vegetation:o,safe:s}=e,c=new lf(3200,3200,160,160);c.rotateX(-Math.PI/2);let l=c.attributes.position;for(let e=0;e<l.count;e++)l.setY(e,.12*Math.sin(l.getX(e)*.09)*Math.cos(l.getZ(e)*.11));c.computeVertexNormals();let u={value:0},d=pb(2461095,{metalness:.48,roughness:.23});d.onBeforeCompile=e=>{e.uniforms.waveTime=u,e.vertexShader=`uniform float waveTime;
`+e.vertexShader,e.vertexShader=e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
transformed.y += sin(position.x*.065+waveTime*.9)*.14+cos(position.z*.071+waveTime*.7)*.10;`)},d.customProgramCacheKey=()=>`coastal-waves-v1`;let f=new Z(c,d);f.position.y=-5,f.name=`ocean-waves`,f.receiveShadow=!0,n.add(f),e.animations.push(e=>u.value+=e);let p=[],m=[],h=[],g=new Y;for(let e=0;e<=48;e++)for(let t=0;t<=160;t++){let n=t/160*Math.PI*2,r=e/48*(330+11*Math.sin(n*5)+8*Math.cos(n*3)),i=-210+Math.cos(n)*r,a=-35+Math.sin(n)*r,o=e/48,s=o<.76?-.5+Math.sin(i*.026)*Math.cos(a*.023)*.7:W.lerp(-.6,-5.3,((o-.76)/.24)**1.4);p.push(i,s,a),g.set(o>.8?0xe4cc9d:7508835),m.push(g.r,g.g,g.b)}for(let e=0;e<48;e++)for(let t=0;t<160;t++){let n=e*161+t;h.push(n,n+1,n+161,n+1,n+162,n+161)}let _=new go;_.setAttribute(`position`,new X(p,3)),_.setAttribute(`color`,new X(m,3)),_.setIndex(h),_.computeVertexNormals();let v=new Z(_,pb(0xffffff,{vertexColors:!0,side:2}));v.name=`coastal-island`,v.receiveShadow=!0,n.add(v),o(a(105,{margin:90,radius:4.7,accept:(e,t)=>Math.hypot(e+210,t+35)<250}),{palm:!0});let y=a(65,{margin:110,radius:18,scale:[.8,1.6],accept:(e,t)=>{let n=Math.hypot(e+210,t+35);return n>210&&n<285}});for(let e=0;e<3;e++)i(gb(e),pb(e===1?0xbeb99d:9346186,{vertexColors:!0}),y.filter((t,n)=>n%3===e).map(e=>({...e,y:e.y+3*e.s,sx:8*e.s,sy:(5+r()*7)*e.s,sz:(7+r()*6)*e.s})),!0);let b=[];for(let e=0;e<180;e++){let t=e/180*Math.PI*2,n=330+11*Math.sin(t*5)+8*Math.cos(t*3);b.push({x:-210+Math.cos(t)*n,y:-4.84,z:-35+Math.sin(t)*n,sx:2+r()*4,sy:.025,sz:.35,rot:-t+Math.PI/2})}i(mb(1,1,1,.06),pb(0xc8f0e9,{roughness:.7}),b);let x=[],S=[];for(let e=0;e<t.length/30;e++){let n=e*30/t.length,r=t.frame(n);for(let e of[-1,1]){let r=t.frame(n,e*(t.width/2-1)).position;x.push({x:r.x,y:(r.y-5)/2-.5,z:r.z,sx:1.35,sy:r.y+4,sz:1.35})}S.push({x:r.position.x,y:r.position.y-.65,z:r.position.z,q:r.quaternion})}i(new iu(.82,1.1,1,16,2),pb(0xa8b1a8),x,!0),i(new ff(new hu(Array.from({length:25},(e,t)=>new K(0,-6+5.5*Math.sin(t/24*Math.PI),(t/24-.5)*24))),36,.32,10,!1),pb(8559005,{metalness:.35}),S);let C=[];for(let e=0;e<t.length/8;e++){let n=t.frame(e*8/t.length);C.push({x:n.position.x,y:n.position.y-.43,z:n.position.z,sx:t.barrierOffset*2,sy:.7,sz:8.2,q:n.quaternion})}i(mb(),pb(0xaeb9ad),C),t.group.userData.themeFeatures=[`organic-shore`,`layered-cliffs`,`palm-fronds`,`animated-ocean`,`arched-bridge`],function(e){let t=xb(e);for(let[n,r]of[.035,.22,.58,.84].entries()){let i=bb(e,r,n%2?1:-1,13,40);t.feature(`coastal-village-`+n,i,({box:e,cylinder:t})=>{for(let t=0;t<3;t++){let n=(t-1)*6.5,r=t%2?-3:2,i=4.5+t%2*2;e([0xe9d7b7,0xd7dfe0,0xf0e8d3][t],n,i/2,r,5.7,i,5),e(0xbe7252,n,i+.2,r,6.1,.4,5.4);for(let t of[-1,1])e(2707036,n+t*1.45,2.7,r+2.55,1.1,1.5,.1);e(0xb99b6a,n,.7,r+2.7,1.2,1.4,.2)}for(let n of[-10,10])t(0xf1e8d0,n,1.3,5,.18,2.6),e(4886162,n,2.6,5,3,.12,2.8)})}let n=bb(e,.41,-1,10,48);t.feature(`coastal-lighthouse`,n,({box:e,cylinder:t,cone:n})=>{t(0xe9e1ce,0,8,0,5,16),t(0xc27551,0,10,0,5.08,2),t(3226945,0,16,0,6.5,.5),t(0xc8ddda,0,17.3,0,4.2,2),n(0xb36444,0,19,0,6.5,1.5),e(0xffe6a5,0,17.3,2.15,2,.65,.1,!0);for(let t of[-5,5])e(0xa4aaa2,t,.8,0,.5,1.6,7)},{range:3}),t.done()}(e)},mountain:function(e){yb(e);let{track:t,group:n,random:r,batch:i,scatter:a,vegetation:o}=e;o(a(330,{margin:135,radius:4,scale:[.7,1.7]}));let s=a(105,{margin:165,radius:25,scale:[.6,1.5]});for(let e=0;e<3;e++)i(gb(e,40,24),pb(e===1?8950156:6913402,{vertexColors:!0}),s.filter((t,n)=>n%3===e).map(e=>({...e,y:e.y+18*e.s,sx:(15+r()*3)*e.s,sy:(20+r()*25)*e.s,sz:(15+r()*3)*e.s})),!0);let c=[];for(let e=0;e<28;e++){let t=e/28*Math.PI*2,n=-170+Math.cos(t)*920,i=-210+Math.sin(t)*920;c.push({x:n,y:55,z:i,sx:90+r()*90,sy:180+r()*160,sz:80+r()*70,rot:r()*6})}i(gb(5,48,32),pb(8493463,{vertexColors:!0}),c);let l=t.barrierOffset+2.5,u=[],d=[];for(let e=0;e<=24;e++)for(let n=0;n<=40;n++){let r=.435+e/24*.03,i=n/40*Math.PI,a=t.frame(r),o=a.position.clone().addScaledVector(a.right,Math.cos(i)*l).addScaledVector(a.up,Math.sin(i)*l+.4);u.push(o.x,o.y,o.z)}for(let e=0;e<24;e++)for(let t=0;t<40;t++){let n=e*41+t;d.push(n,n+1,n+40+1,n+1,n+40+2,n+40+1)}let f=new go;f.setAttribute(`position`,new X(u,3)),f.setIndex(d),f.computeVertexNormals();let p=new Z(f,pb(7900044,{side:2}));p.name=`tunnel-vault`,p.castShadow=!0,p.receiveShadow=!0,n.add(p);let m=[];for(let e=0;e<7;e++){let n=t.frame(.435+e/6*.03);m.push({x:n.position.x,y:n.position.y,z:n.position.z,q:n.quaternion})}i(new ff(new hu(Array.from({length:41},(e,t)=>new K(Math.cos(t/40*Math.PI)*l,Math.sin(t/40*Math.PI)*l+.4,0))),64,.22,12,!1),pb(0xabb7b3,{metalness:.15}),m,!0);let h=[];for(let e=0;e<t.length/42;e++)for(let n of[-1,1]){let r=t.frame(e*42/t.length,n*(t.barrierOffset+1)).position;h.push({x:r.x,y:r.y+.5,z:r.z})}i(mb(.2,1,.2,.04),pb(0xe3e0c6),h),t.group.userData.themeFeatures=[`stratified-crags`,`smooth-valley-terrain`,`layered-trees`,`spline-tunnel`,`elevated-pass`],function(e){let t=xb(e);for(let[n,r]of[.07,.31,.69].entries()){let i=bb(e,r,n%2?1:-1,13,42);t.feature(`mountain-lookout-`+n,i,({box:e,cylinder:t,cone:n})=>{e(8154198,0,1.8,-2,9,3.6,6),n(3427660,0,5,-2,12,3),e(0xb4b0a1,0,.15,4,17,.3,7);for(let n of[-7,0,7])t(7693904,n,1.1,7,.2,2.2),e(0xb5a687,n,2.1,7,7,.12,.18);e(9615285,0,2.2,1.04,4,1.3,.1)},{range:2})}let n=bb(e,.53,-1,20,70,26);t.feature(`mountain-waterfall`,n,({box:e,cylinder:t,rock:r})=>{let i=Math.max(4,n.y-n.bottom+2);r(7439740,0,-i/2,0,34,i+2,34);for(let[e,t,n,i]of[[-8,-2,13,32],[5,-3,17,38],[0,4,11,26]])r(8163984,e,i/2-1,t,n,i);e(8163984,0,16,8.1,5,30,3.8),e(8046287,0,16,10.2,3.8,28,.3),e(0xc6e4df,-.9,16,10.38,.22,27,.06,!0),e(0xafdfdd,.7,16,10.38,.16,28,.06,!0),t(6848120,0,.1,6,19,.5,15),t(6465715,0,.4,6,17,.12,13)},{foundation:!1,range:3}),t.done()}(e)},desert:function(e){yb(e);let{track:t,random:n,batch:r,scatter:i}=e,a=i(135,{margin:180,radius:24,scale:[.65,1.8]});for(let e=0;e<3;e++)r(gb(e,40,24),pb(e===1?0xc18a61:e===2?0xaf7050:0xc98155,{vertexColors:!0}),a.filter((t,n)=>n%3===e).map(e=>({...e,y:e.y+13*e.s,sx:(12+n()*5)*e.s,sy:(16+n()*17)*e.s,sz:(12+n()*5)*e.s})),!0);let o=i(160,{margin:90,radius:3.6,scale:[.3,1.5]});for(let e=0;e<3;e++)r(gb(e,24,16),pb(0xc9966c,{vertexColors:!0}),o.filter((t,n)=>n%3===e).map(e=>({...e,y:e.y+1.3*e.s,sx:2.3*e.s,sy:1.4*e.s,sz:2.1*e.s})),!0);let s=i(115,{margin:100,radius:2,scale:[.5,1.4]}),c=[],l=new iu(.3,.39,3.6,16,5);l.translate(0,1.8,0),c.push(l);for(let e of[-1,1]){let t=new hu([new K(0,1.3,0),new K(e*.7,1.5,0),new K(e*.9,2.4,0)]);c.push(new ff(t,16,.2,12,!1));let n=new uf(.2,12,8);n.translate(e*.9,2.4,0),c.push(n)}r(hb(c),pb(6388309),s,!0);let u=i(120,{margin:100,radius:1.5,scale:[.5,1.3]});r(gb(3,16,10),pb(0x99916a),u.map(e=>({...e,y:e.y+.35*e.s,sx:1.1*e.s,sy:.5*e.s,sz:.9*e.s})));let d=[];for(let e=0;e<25;e++){let t=e/25*Math.PI*2;d.push({x:-170+Math.sin(t)*1e3,y:12,z:-80+Math.cos(t)*1e3,sx:70+n()*70,sy:80+n()*100,sz:60+n()*55,rot:n()*6})}r(gb(4,48,32),pb(0xb88969,{vertexColors:!0}),d),t.group.userData.themeFeatures=[`eroded-sandstone`,`smooth-dunes`,`varied-boulders`,`branched-cacti`,`desert-shrubs`],function(e){let t=xb(e);for(let[n,r]of[.035,.48].entries()){let i=bb(e,r,n?1:-1,16,45);t.feature(`desert-rest-stop-`+n,i,({box:e,cylinder:t})=>{e(0xd7b182,0,2.5,-5,15,5,7),e(0x9a684d,0,5.2,-5,16,.5,8);for(let n of[-5,0,5])e(4618114,n,2.5,-1.45,3.5,2.5,.1),t(0xc3ad80,n,2.5,7,.3,5);e(9198659,0,5.2,4,19,.35,10);for(let t of[-4,4])e(0xe9d8b8,t,1,3,1,2,.9),e(3424064,t,1.55,3.5,.7,.6,.08);for(let t of[-6,-3,0,3,6])e(2903651,t,5.46,4,2.5,.08,6)},{range:2}),i&&t.sign(i,n?`CANYON MOTOR LODGE`:`TRẠM DỪNG ÁNH DƯƠNG`,0xffbf76,9.03,5.2)}let n=bb(e,.77,-1,12,55);t.feature(`desert-water-tower`,n,({box:e,cylinder:t})=>{for(let t of[-3,3])for(let n of[-3,3])e(7759448,t,5,n,.4,10,.4);t(0xb5a185,0,11.5,0,9,4),t(7888971,0,13.6,0,9.5,.3),e(0xa28a66,0,.5,7,10,1,3)},{range:2.5}),t.done()}(e)},city:function(e){yb(e);let{track:t,group:n,random:r,batch:i,scatter:a,safe:o}=e,s=a(145,{margin:135,radius:14,scale:[.7,1.7]}),c=[[],[],[]],l=[],u=[],d=[],f=[],p=[],m=[];s.forEach((e,t)=>{let n=12*e.s,i=(10+r()*3)*e.s,a=25+r()*95,o=t%3;c[o].push({x:e.x,y:a/2,z:e.z,sx:n,sy:a,sz:i,color:o===0?2439501:o===1?3095635:3422025}),l.push({x:e.x,y:2,z:e.z,sx:n+2,sy:4,sz:i+2}),m.push({x:e.x,y:a+.06,z:e.z,sx:n+.12,sy:.12,sz:i+.12,color:o===0?5430503:o===1?0xaa74f2:0xf1a66c});for(let t of[-1,1]){u.push({x:e.x+t*(n/2+.035),y:a/2,z:e.z,sx:.1,sy:a,sz:i+.12});for(let o=5;o<a-3;o+=4.2)for(let a=-n/2+1.7;a<n/2-1;a+=3)r()>.24&&d.push({x:e.x+a,y:o,z:e.z+t*(i/2+.3*e.s),sx:1.25,sy:2,sz:1,rot:t<0?Math.PI:0,color:r()>.36?6991822:0xe6b17c});for(let o=5;o<a-3;o+=4.2)for(let a=-i/2+1.8;a<i/2-1;a+=3.2)r()>.3&&d.push({x:e.x+t*(n/2+.3*e.s),y:o,z:e.z+a,sx:1.2,sy:1.9,sz:1,rot:t*Math.PI/2,color:8101083})}if(t%3==1)for(let t=9;t<a-8;t+=9){f.push({x:e.x,y:t,z:e.z+i/2+.6,sx:n*.7,sy:.16,sz:1.4}),p.push({x:e.x,y:t+.82,z:e.z+i/2+1.25,sx:n*.7,sy:.05,sz:.05});for(let r=-n*.3;r<=n*.3;r+=1.1)p.push({x:e.x+r,y:t+.42,z:e.z+i/2+1.25,sx:.045,sy:.8,sz:.045})}});for(let e=0;e<3;e++){let t=new nd;e===2?(t.moveTo(-.5,-.4),t.lineTo(-.3,-.5),t.lineTo(.4,-.5),t.lineTo(.5,-.25),t.lineTo(.5,.35),t.lineTo(.25,.5),t.lineTo(-.5,.5),t.closePath()):(t.moveTo(-.42,-.5),t.lineTo(.42,-.5),t.quadraticCurveTo(.5,-.5,.5,-.42),t.lineTo(.5,.42),t.quadraticCurveTo(.5,.5,.42,.5),t.lineTo(-.42,.5),t.quadraticCurveTo(-.5,.5,-.5,.42),t.lineTo(-.5,-.42),t.quadraticCurveTo(-.5,-.5,-.42,-.5));let n=new sf(t,{depth:1,bevelEnabled:!0,bevelSize:.012,bevelThickness:.01,bevelSegments:2,curveSegments:8,steps:1});n.translate(0,0,-.5),n.rotateX(Math.PI/2),i(n,pb(0xffffff,{metalness:.35,roughness:.42}),c[e],!0)}i(mb(),pb(2372674,{metalness:.4}),l,!0),i(mb(),pb(5467008,{metalness:.6}),u),i(new lf(1,1),new cs({color:0xffffff}),d),i(mb(),pb(4609901,{metalness:.4}),f),i(mb(),pb(8624562,{metalness:.7}),p),i(mb(),new cs({color:0xffffff}),m);let h=[],g=[],_=[],v=[],y=[],b=[];for(let e=0;e<t.length/30;e++)for(let n of[-1,1]){let r=t.frame(e*30/t.length,n*(t.barrierOffset+2.8)),i=r.position;if(!o(i.x,i.z,.7))continue;b.push({distance:e*30,side:n});let a={x:i.x,y:i.y,z:i.z,q:r.quaternion};h.push(a),g.push({...a}),_.push({...a,color:n<0?9460712:4445670}),y.push({...a,y:i.y+.65}),v.push({x:i.x,y:i.y-.12,z:i.z,sx:2.7,sy:.22,sz:30.4,q:r.quaternion})}let x=new hu([new K(0,0,0),new K(0,5.3,0),new K(0,6.2,-.4),new K(0,6.3,-1.7)]);(function(e,t,n){let r=e?.userData.roadSurface?.neon;if(!r)return;let i=r.image.data;i.fill(0);for(let e=0;e<512;e++){let r=(e+.5)/512*n;for(let a of t){let t=Math.abs((r-a.distance+n*1.5)%n-n/2);if(t>15)continue;let o=a.side<0?0:1;i[e*4+o]=Math.max(i[e*4+o],Math.round(Math.exp(-((t/6)**2))*255))}i[e*4+3]=255}r.needsUpdate=!0})(t.roadMaterial,b,t.length),i(new ff(x,24,.1,12,!1),pb(5729923,{metalness:.7}),h,!0);let S=mb(.7,.12,1.55,.05);S.translate(0,6.23,-1.6),i(S,new cs({color:0xffecc7}),g);let C=mb(.1,.18,13,.03);C.translate(0,.25,0),i(C,new cs({color:0xffffff}),_),i(mb(),pb(4674662,{roughness:.65}),v),i(mb(.6,1.2,.6,.08),pb(1845557,{metalness:.35}),y.filter((e,t)=>t%5==0));for(let[e,t]of[`HOÀNG ANH GAMES`,`LÀM CHỦ TỐC ĐỘ`,`ĐÊM KHÔNG GIỚI HẠN`].entries()){let r=s[e*7+2],i=document.createElement(`canvas`);i.width=1024,i.height=256;let a=i.getContext(`2d`);a.fillStyle=[`#203f56`,`#4a244d`,`#254340`][e],a.fillRect(0,0,1024,256),a.fillStyle=[`#8be8ee`,`#f6b2e2`,`#b9f1be`][e],a.textAlign=`center`,a.font=`700 54px Arial`,a.fillText(t,512,145);let o=new Tl(i);o.colorSpace=pt;let c=new Z(new lf(13,3.25),new cs({map:o}));c.position.set(r.x,13,r.z+8.5*r.s),n.add(c)}t.group.userData.themeFeatures=[`bevelled-towers`,`four-sided-windows`,`balconies`,`curved-streetlights`,`neon-billboards`,`pavements`],function(e){let t=xb(e);for(let[n,r]of[.025,.2,.43,.66,.85].entries()){let i=bb(e,r,n%2?1:-1,13,34);t.feature(`city-streetfront-`+n,i,({box:e,cylinder:t})=>{e(2372158,0,4,-2,22,8,10);for(let[t,n]of[4835277,0xca76b6,0xd6b378].entries()){let r=(t-1)*7;e(1386029,r,2,3.06,5.6,3.4,.1),e(n,r,4.2,3.3,6.2,.25,1.5,!0),e(7115436,r,6,3.08,4.5,1.7,.1,!0)}for(let n of[-10,10])t(8689819,n,2.2,6,.1,4.4),e(0xffd991,n,4.4,6,.6,.15,.6,!0);for(let t of[-6,5]){e(t<0?5604762:9989989,t,.65,8,4.2,1.1,1.9),e(1516589,t,1.4,8,2.2,.6,1.7);for(let n of[-1.4,1.4])e(1383200,t+n,.4,8,.55,.7,2.1)}},{range:2}),i&&n<3&&t.sign(i,[`LUMEN GARAGE`,`QUÁN ĐÊM HẢI ĐĂNG`,`APEX ELECTRIC`][n],0x9edbea)}for(let[n,r]of[.12,.55,.9].entries()){let i=bb(e,r,-1,25,230);t.feature(`city-skyline-`+n,i,({box:e})=>{for(let t=0;t<4;t++){let r=(t-1.5)*11,i=75+(t*17+n*13)%65;e(2635595,r,i/2,0,9,i,12),e(6389664,r,i+.2,0,9,.4,12,!0)}},{range:4})}t.done()}(e)},forest:function(e){let t=function(e){let t=bb(e,.13,-1,44,80);if(!t)return null;let n=vb(e,t.x,t.z)-1,r={...t,radius:28,waterY:n};return e.basins.push(r),e.reservations.push({x:t.x,z:t.z,radius:46}),r}(e);yb(e);let{track:n,group:r,random:i,batch:a,scatter:o,vegetation:s}=e;s(o(850,{margin:120,radius:4.6,scale:[.65,1.75]}));let c=o(155,{margin:100,radius:4.5,scale:[.5,1.4]});for(let e=0;e<3;e++)a(gb(e,28,18),pb(e===0?8557696:7176568,{vertexColors:!0}),c.filter((t,n)=>n%3===e).map(e=>({...e,y:e.y+1.1*e.s,sx:2.5*e.s,sy:(1.2+i())*e.s,sz:2.5*e.s})),!0);let l=o(260,{margin:100,radius:1.9,scale:[.5,1.7]});a(gb(2,20,12),pb(6720333),l.map(e=>({...e,y:e.y+.55*e.s,sx:1.1*e.s,sy:.7*e.s,sz:1.1*e.s})),!0);let u=o(1700,{margin:70,radius:1,scale:[.45,1]}),d=[],f=[];for(let e=0;e<9;e++){let t=e/9*Math.PI*2,n=.45+e%3*.15,r=d.length/3;d.push(-Math.cos(t)*.055,0,Math.sin(t)*.055,Math.cos(t)*.055,0,-Math.sin(t)*.055,Math.sin(t)*.17,n*.7,Math.cos(t)*.17,Math.sin(t)*.35,n,Math.cos(t)*.35),f.push(r,r+1,r+2,r+1,r+3,r+2)}let p=new go;p.setAttribute(`position`,new X(d,3)),p.setIndex(f),p.computeVertexNormals(),a(p,pb(7969364,{side:2}),u.map(e=>({...e,color:new Y().setHSL(.24+i()*.09,.35,.25+i()*.13)})));let m=[],h=[],g=[],_=[];for(let e=0;e<40;e++){let t=.235+e/39*.024,r=n.frame(t);if(m.push({x:r.position.x,y:r.position.y-.12,z:r.position.z,sx:n.barrierOffset*2+2.8,sy:.2,sz:.72,q:r.quaternion}),e%4==0)for(let e of[-1,1]){let i=n.frame(t,e*(n.barrierOffset+1)).position;g.push({x:i.x,y:i.y+.6,z:i.z,q:r.quaternion}),_.push({x:i.x,y:i.y+1.18,z:i.z,q:r.quaternion})}for(let e of[-1,1])for(let i of[.45,.95]){let a=n.frame(t,e*(n.barrierOffset+1)).position;h.push({x:a.x,y:a.y+i,z:a.z,q:r.quaternion})}}a(mb(),pb(7492920),m),a(mb(.16,.12,.8,.035),pb(9268293),h),a(mb(.25,1.35,.25,.04),pb(6442039),g,!0),a(mb(.32,.12,.32,.04),pb(0xabb49a,{metalness:.5}),_),n.group.userData.themeFeatures=[`branched-multilayer-trees`,`spatial-vegetation-lod`,`forest-hills`,`grass-tufts`,`timber-bridge`,`mossy-boulders`],function(e,t){let n=xb(e);t&&n.feature(`forest-lake`,{...t,radius:31,y:t.waterY,bottom:t.waterY-1.7},({cylinder:e,box:t})=>{e(4685688,0,0,0,56,.1);for(let t=0;t<18;t++){let n=t/18*Math.PI*2;e(7371364,Math.cos(n)*29,.2,Math.sin(n)*29,3,.65,2.4)}t(8348996,0,.4,20.5,3,.35,19);for(let e of[-1.2,1.2])for(let n of[13,20,26])t(5656118,e,-.2,n,.22,2,.22)},{foundation:!1,range:2.3});for(let[t,r]of[.04,.42,.78].entries()){let i=bb(e,r,t%2?1:-1,11,34);n.feature(`forest-ranger-cabin-`+t,i,({box:e,cylinder:t,cone:n})=>{e(6706495,0,2,0,8,4,6),n(3492927,0,5,0,11,2.5),e(0xa1bdac,0,2.5,3.05,2.7,1.5,.1),e(9861459,0,.3,5,10,.45,4);for(let e of[-4,4])t(8285260,e,1.8,6,.22,3.6);e(0xc4bb9b,0,2.7,6,8,.12,.18)})}n.done()}(e,t)}};function C8(e,t,{living:n=!0,features:r=!0}={}){let i=t.definition,a=i.id===`city`;e.background=new Y(i.sky),e.fog=new vi(i.sky,a?150:260,a?850:1250);let o=function(e,t){let n=t.definition.seed,r=.3,i=()=>(n=n*1664525+0x3c6ef35f>>>0)/4294967296,a=t.group,o=[],s=[],c=[],l=[],u=new li,d=new sa().setFromPoints(t.samples),f=[],p=(e,t,n,r=!1,i=a)=>{if(!n.length)return e.dispose(),null;let o=new Cc(e,t,n.length);return n.forEach((e,t)=>{u.position.set(e.x,e.y??0,e.z),u.scale.set(e.sx??e.s??1,e.sy??e.s??1,e.sz??e.s??1),u.quaternion.identity(),e.q?u.quaternion.copy(e.q):u.rotation.set(e.rx??0,e.rot??0,e.rz??0),u.updateMatrix(),o.setMatrixAt(t,u.matrix),e.color&&o.setColorAt(t,new Y(e.color))}),o.castShadow=r,o.receiveShadow=!0,o.computeBoundingSphere(),i.add(o),o},m=(e,n)=>{if(t.definition.id!==`mountain`)return t.definition.id===`coastal`?-.6:-.2;let r=t.samples[0],i=1/0;for(let a=0;a<t.samples.length;a+=4){let o=t.samples[a],s=(o.x-e)**2+(o.z-n)**2;s<i&&(i=s,r=o)}return r.y-10+Math.max(0,Math.sqrt(i)-38)*.22*(.7+.3*Math.sin(e*.017)*Math.cos(n*.02))},h=(e,n,r=0)=>d3(t,e,n,r)&&c.every(t=>Math.hypot(e-t.x,n-t.z)>t.radius+r),g=(e,{margin:t=100,radius:n=4,accept:r=()=>!0,scale:a=[.7,1.8]}={})=>{let o=[];for(let c=0;c<e*60&&o.length<e;c++){let e=d.min.x-t+i()*(d.max.x-d.min.x+2*t),c=d.min.z-t+i()*(d.max.z-d.min.z+2*t),l=a[0]+i()*(a[1]-a[0]),u=n*l;if(!h(e,c,u)||!r(e,c))continue;let f={x:e,y:m(e,c),z:c,s:l,rot:i()*Math.PI*2,rx:(i()-.5)*.04,rz:(i()-.5)*.04,radius:u};o.push(f),s.push(f)}return o},_,v,y=(e,{palm:n=!1}={})=>{_??=pb(7558718),v??=pb(0xffffff,{side:2,roughness:.88});let r=new Map,s=Array.from({length:3},(e,t)=>({near:_b(t,!1,n),far:_b(t,!0,n)}));e.forEach((e,t)=>{let a=Math.floor(e.x/220)+`:`+Math.floor(e.z/220);r.has(a)||r.set(a,[]),r.get(a).push({...e,color:new Y().setHSL(n?.37:.29+i()*.07,.43+i()*.16,.1+i()*.1),variant:t%3})});for(let e of r.values()){let t=e.reduce((e,t)=>e.add(new K(t.x,t.y,t.z)),new K).multiplyScalar(1/e.length),n=new ns;n.position.copy(t),n.autoUpdate=!1;for(let r of[`near`,`far`]){let i=new ui;for(let n=0;n<3;n++){let a=e.filter(e=>e.variant===n).map(e=>({...e,x:e.x-t.x,y:e.y-t.y,z:e.z-t.z})),o=s[n][r];a.length&&(p(o.wood,_,a,r===`near`,i),p(o.leaves,v,a,r===`near`,i))}n.addLevel(i,r===`near`?0:220)}n.updateMatrixWorld(!0),a.add(n),o.push(n)}t.group.userData.lods=o.length;let c=new Set;a.traverse(e=>{e.geometry&&c.add(e.geometry)});for(let e of s)for(let t of Object.values(e))for(let e of Object.values(t))c.has(e)||e.dispose()};return t.scenery=s,t.updateVisuals=(e,t,n=`high`)=>{if(r+=e,f.forEach(t=>t(e)),r<.3)return;r=0,t.updateMatrixWorld();let i=Ey(n).sceneryDistance;for(let e of o)e.levels[1].distance=i*(e.userData.distanceScale??1),e.update(t)},t.group.userData.graphics=`high-poly-stylized`,t.group.userData.lods=0,{scene:e,track:t,group:a,random:i,batch:p,scatter:g,safe:h,baseHeight:m,vegetation:y,bounds:d,animations:f,colliders:s,reservations:c,basins:l,lods:o}}(e,t);S8[i.id](o);let s=t.living=n?new b8(e,o):null,c=t.featuresView=r?new x8(e,t):null,l=t.dayNight=new l8(e,t),u=t.weather=new Eb(e,t),d=t.updateVisuals,f=t.dispose;u.setEnvironment(l.state);let p=!1;return t.updateVisuals=(e,t,n=`high`,r)=>{d?.(e,t,n),s?.update(e,t,n,r),c?.update(e,t,n),l.updateDayNight(e),u.setQuality(n),u.updateWeather(e,t,r),l.updateSky(t,u,n)},t.dispose=()=>{p||(p=!0,c?.dispose(),s?.dispose(),u.disposeWeather(),l.disposeDayNight(),f())},u}function w8(e){let t=new cm(0xe7f5ff,6715971,2.2),n=new eh(0xfff0d8,3.1);n.castShadow=!0,n.shadow.mapSize.set(2048,2048),Object.assign(n.shadow.camera,{left:-65,right:65,top:65,bottom:-65,near:1,far:240}),n.shadow.bias=-25e-5,n.shadow.normalBias=.035,n.shadow.camera.updateProjectionMatrix(),e.add(t,n,n.target);let r=new Sm(0xd5ecff,90,80,.55,.6,1);r.castShadow=!1,e.add(r,r.target);let i=!1,a=null,o=new K(0,0,-1),s=new K,c=new Y,l=new Y,u=new Y(0xc9aa81);return{update(e,t){s.copy(e),n.position.copy(e),a?n.position.addScaledVector(a.direction,120):n.position.add(o.set(65,100,40)),n.target.position.copy(e),r.position.copy(e),r.position.y+=1,r.target.position.copy(e).addScaledVector(t?.tangent||o.set(0,0,-1),30),r.target.position.y+=.1},setTheme(e){a=null,i=e.id===`city`,t.color.set(i?8623848:0xe7f5ff),t.groundColor.set(i?3357005:6715971),t.intensity=i?1.6:2.2,n.color.set(i?0xadc7ff:0xfff0d8),n.intensity=i?1.15:3.1,r.visible=i},setTimeOfDay(e){a=e,e&&(t.groundColor.copy(e.groundColor),r.visible=e.night>.08,r.intensity=90*e.night,n.position.copy(s).addScaledVector(e.direction,120))},setWeather({cloud:e=0,sand:r=0,flash:o=0}={}){a?(c.copy(a.sunColor),l.copy(a.hemiColor)):(c.set(i?0xadc7ff:0xfff0d8),l.set(i?8623848:0xe7f5ff)),n.color.copy(c).lerp(u,r*.3),t.color.copy(l).lerp(u,r*.2),n.intensity=(a?.sunIntensity??(i?1.15:3.1))*(1-e*.62)+o,t.intensity=(a?.hemiIntensity??(i?1.6:2.2))*(1-e*.28)+o*.45},setQuality(e){if(n.castShadow=e!==!1,typeof e==`string`){let t=Ey(e);(n.shadow.mapSize.x!==t.shadow||n.shadow.mapSize.y!==t.shadow)&&(n.shadow.map?.dispose(),n.shadow.map=null,n.shadow.mapSize.set(t.shadow,t.shadow)),n.shadow.radius=2.5}}}}var T8={type:`change`},E8={type:`start`},ex={type:`end`},tx=new ss,nx=new wo,rx=Math.cos(70*W.DEG2RAD),ix=new K,ax=2*Math.PI,ox={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},sx=1e-6,cx=class extends Ch{constructor(e,t=null){super(e,t),this.state=ox.NONE,this.target=new K,this.cursor=new K,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:`ArrowLeft`,UP:`ArrowUp`,RIGHT:`ArrowRight`,BOTTOM:`ArrowDown`},this.mouseButtons={LEFT:sr.ROTATE,MIDDLE:sr.DOLLY,RIGHT:sr.PAN},this.touches={ONE:_o.ROTATE,TWO:_o.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle=``,this._domElementKeyEvents=null,this._lastPosition=new K,this._lastQuaternion=new pn,this._lastTargetPosition=new K,this._quat=new pn().setFromUnitVectors(e.up,new K(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Sh,this._sphericalDelta=new Sh,this._scale=1,this._panOffset=new K,this._rotateStart=new G,this._rotateEnd=new G,this._rotateDelta=new G,this._panStart=new G,this._panEnd=new G,this._panDelta=new G,this._dollyStart=new G,this._dollyEnd=new G,this._dollyDelta=new G,this._dollyDirection=new K,this._mouse=new G,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=ux.bind(this),this._onPointerDown=lx.bind(this),this._onPointerUp=dx.bind(this),this._onContextMenu=vx.bind(this),this._onMouseWheel=mx.bind(this),this._onKeyDown=hx.bind(this),this._onTouchStart=gx.bind(this),this._onTouchMove=_x.bind(this),this._onMouseDown=fx.bind(this),this._onMouseMove=px.bind(this),this._interceptControlDown=yx.bind(this),this._interceptControlUp=bx.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e===`grab`?this.domElement.style.cursor=`grab`:this.domElement.style.cursor=``}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener(`pointerdown`,this._onPointerDown),this.domElement.addEventListener(`pointercancel`,this._onPointerUp),this.domElement.addEventListener(`contextmenu`,this._onContextMenu),this.domElement.addEventListener(`wheel`,this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener(`keydown`,this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction=`none`}disconnect(){this.state=ox.NONE,this.domElement.removeEventListener(`pointerdown`,this._onPointerDown),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.domElement.removeEventListener(`pointercancel`,this._onPointerUp),this.domElement.removeEventListener(`wheel`,this._onMouseWheel),this.domElement.removeEventListener(`contextmenu`,this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener(`keydown`,this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction=``,this._cursorStyle===`grab`&&(this.domElement.style.cursor=``)}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(T8),this.update(),this.state=ox.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;ix.copy(t).sub(this.target),ix.applyQuaternion(this._quat),this._spherical.setFromVector3(ix),this.autoRotate&&this.state===ox.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=ax:n>Math.PI&&(n-=ax),r<-Math.PI?r+=ax:r>Math.PI&&(r-=ax),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let i=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let e=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),i=e!=this._spherical.radius}if(ix.setFromSpherical(this._spherical),ix.applyQuaternion(this._quatInverse),t.copy(this.target).add(ix),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let e=null;if(this.object.isPerspectiveCamera){let t=ix.length();e=this._clampDistance(t*this._scale);let n=t-e;this.object.position.addScaledVector(this._dollyDirection,n),this.object.updateMatrixWorld(),i=!!n}else if(this.object.isOrthographicCamera){let t=new K(this._mouse.x,this._mouse.y,0);t.unproject(this.object);let n=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),i=n!==this.object.zoom;let r=new K(this._mouse.x,this._mouse.y,0);r.unproject(this.object),this.object.position.sub(r).add(t),this.object.updateMatrixWorld(),e=ix.length()}else console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled.`),this.zoomToCursor=!1;e!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(e).add(this.object.position):(tx.origin.copy(this.object.position),tx.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(tx.direction))<rx?this.object.lookAt(this.target):(nx.setFromNormalAndCoplanarPoint(this.object.up,this.target),tx.intersectPlane(nx,this.target))))}else if(this.object.isOrthographicCamera){let e=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),e!==this.object.zoom&&(this.object.updateProjectionMatrix(),i=!0)}return this._scale=1,this._performCursorZoom=!1,i||this._lastPosition.distanceToSquared(this.object.position)>sx||8*(1-this._lastQuaternion.dot(this.object.quaternion))>sx||this._lastTargetPosition.distanceToSquared(this.target)>sx?(this.dispatchEvent(T8),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e===null?ax/60/60*this.autoRotateSpeed:ax/60*this.autoRotateSpeed*e}_getZoomScale(e){let t=Math.abs(e*.01);return .95**(this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){ix.setFromMatrixColumn(t,0),ix.multiplyScalar(-e),this._panOffset.add(ix)}_panUp(e,t){this.screenSpacePanning===!0?ix.setFromMatrixColumn(t,1):(ix.setFromMatrixColumn(t,0),ix.crossVectors(this.object.up,ix)),ix.multiplyScalar(e),this._panOffset.add(ix)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;ix.copy(r).sub(this.target);let i=ix.length();i*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*i/n.clientHeight,this.object.matrix),this._panUp(2*t*i/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - pan disabled.`),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,i=t-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(i/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(ax*this._rotateDelta.x/t.clientHeight),this._rotateUp(ax*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(ax*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-ax*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(ax*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-ax*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyStart.set(0,i)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateEnd.set(n,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(ax*this._rotateDelta.x/t.clientHeight),this._rotateUp(ax*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,i),this._dollyDelta.set(0,(this._dollyEnd.y/this._dollyStart.y)**+this.zoomSpeed),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new G,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function lx(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.ownerDocument.addEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.addEventListener(`pointerup`,this._onPointerUp)),this._isTrackingPointer(e)||(this._addPointer(e),e.pointerType===`touch`?this._onTouchStart(e):this._onMouseDown(e),this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grabbing`)))}function ux(e){this.enabled!==!1&&(e.pointerType===`touch`?this._onTouchMove(e):this._onMouseMove(e))}function dx(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.dispatchEvent(ex),this.state=ox.NONE,this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grab`);break;case 1:let t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y})}}function fx(e){let t;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case sr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=ox.DOLLY;break;case sr.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=ox.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=ox.ROTATE}break;case sr.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=ox.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=ox.PAN}break;default:this.state=ox.NONE}this.state!==ox.NONE&&this.dispatchEvent(E8)}function px(e){switch(this.state){case ox.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case ox.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case ox.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e)}}function mx(e){this.enabled!==!1&&this.enableZoom!==!1&&this.state===ox.NONE&&(e.preventDefault(),this.dispatchEvent(E8),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(ex))}function hx(e){this.enabled!==!1&&this._handleKeyDown(e)}function gx(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case _o.ROTATE:if(this.enableRotate===!1){this.state=ox.NONE;break}this._handleTouchStartRotate(e),this.state=ox.TOUCH_ROTATE;break;case _o.PAN:if(this.enablePan===!1){this.state=ox.NONE;break}this._handleTouchStartPan(e),this.state=ox.TOUCH_PAN;break;default:this.state=ox.NONE}break;case 2:switch(this.touches.TWO){case _o.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=ox.TOUCH_DOLLY_PAN;break;case _o.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=ox.TOUCH_DOLLY_ROTATE;break;default:this.state=ox.NONE}break;default:this.state=ox.NONE}this.state!==ox.NONE&&this.dispatchEvent(E8)}function _x(e){switch(this._trackPointer(e),this.state){case ox.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case ox.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case ox.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case ox.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=ox.NONE}}function vx(e){this.enabled!==!1&&e.preventDefault()}function yx(e){e.key===`Control`&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}function bx(e){e.key===`Control`&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}var xx=class{constructor(e,t,n){if(this.renderer=e,this.raceViewport=t,this.presentation=n,this.active=!1,this.scene=new yi,this.scene.background=new Y(1317406),this.scene.fog=new vi(1317406,14,32),this.camera=new bm(36,1,.1,65),n)n.attach(this.scene);else{let t=new _4,n=new e_(e);this.environment=n.fromScene(t,.04),this.scene.environment=this.environment.texture,t.dispose(),n.dispose()}this.scene.environmentIntensity=.65,this.controls=new cx(this.camera,e.domElement),this.controls.enabled=!1,this.controls.enableDamping=!0,this.controls.dampingFactor=.07,this.controls.enablePan=!1,this.controls.minPolarAngle=.025,this.controls.maxPolarAngle=Math.PI/2-.045,this.controls.autoRotateSpeed=.45,this.controls.zoomSpeed=.65,this.controls.rotateSpeed=.65,this.onChange=()=>{this.needsRender=!0},this.controls.addEventListener(`change`,this.onChange),this.scene.add(new cm(0xe6eef7,4278608,1.25)),this.key=new eh(0xfff0df,3.1),this.key.position.set(3.5,7,5),this.key.castShadow=!0,Object.assign(this.key.shadow.camera,{left:-4.4,right:4.4,top:4.4,bottom:-4.4,near:.1,far:20}),this.key.shadow.bias=-18e-5,this.key.shadow.normalBias=.018,this.key.shadow.autoUpdate=!1,this.key.shadow.camera.updateProjectionMatrix(),this.scene.add(this.key);let r=new eh(0xbacfe7,1.8);r.position.set(-5,3,2),this.scene.add(r);let i=new eh(0xe6f0fa,2.2);i.position.set(2,4,-5),this.scene.add(i),this.architecture=function(e){let t=new ui;t.name=`premium-motorsport-showroom`,e.add(t);let n={paint:new Sf({color:1646886,metalness:.55,roughness:.38}),floor:new Cf({color:2107179,metalness:.12,roughness:.48,clearcoat:.1,clearcoatRoughness:.4,envMapIntensity:.04}),black:new Sf({color:1053718,metalness:.2,roughness:.65}),trim:new Sf({color:5726569,metalness:.8,roughness:.26}),orange:new cs({color:0xff6338}),light:new cs({color:0xdce7ee})},r=l4(t,n,{highDetail:!0,quality:`high`}),i=r.add(new ru(24,128),n.black,`showroom-floor`);i.rotation.x=-Math.PI/2,i.position.y=-.13;let a=new li,o=new Cc(new nu(1.992,.045,1.992),n.floor,225),s=0;for(let e=-7;e<=7;e++)for(let t=-7;t<=7;t++)a.position.set(e*2,-.085,t*2),a.updateMatrix(),o.setMatrixAt(s++,a.matrix);o.receiveShadow=!0,o.name=`polished-concrete-tiles`;let c=r.add(new iu(3.3,3.36,.07,128,2),n.trim,`display-plinth`);c.position.y=-.038;let l=r.add(new iu(3.26,3.26,.025,128),n.floor,`display-deck`);l.position.y=-.0125,r.ring([0,-.009,0],3.31,n.orange,[1,1,1],[Math.PI/2,0,0],.008),r.ring([0,.002,0],3.09,n.trim,[1,1,1],[Math.PI/2,0,0],.006);for(let e=0;e<16;e++){let t=e/16*Math.PI*2,i=Math.sin(t)*16,a=Math.cos(t)*16;r.box([6.25,5.6,.18],[i,2.66,a],n.paint,[0,t,0]),r.box([.045,5.6,.035],[Math.sin(t+.188)*15.85,2.66,Math.cos(t+.188)*15.85],n.trim,[0,t,0]),r.box([5.6,.018,.025],[Math.sin(t)*15.86,.15,Math.cos(t)*15.86],n.trim,[0,t,0])}for(let e of[4.5,7.2])r.ring([0,5.8,0],e,n.black,[1,1,1],[Math.PI/2,0,0],.12),r.ring([0,5.66,0],e,n.light,[1,1,1],[Math.PI/2,0,0],.022);for(let e of[-6,6])r.box([1.3,.12,9],[e,5.85,0],n.black),r.box([1.08,.025,8.6],[e,5.77,0],n.light);for(let e of[-10.4,10.4])r.box([10,.06,.07],[0,4.5,e],n.trim),r.box([3.3,.025,.04],[-2,4.44,e],n.orange);for(let e=0;e<3;e++)r.box([.18,.65+e*.19,.055],[-2.1+e*.29,2.9,-15.82],n.orange,[0,0,-.35]);u4(t),t.add(o),t.traverse(e=>{e.isMesh&&(e.castShadow=!1)});let u=document.createElement(`canvas`);u.width=1024,u.height=160;let d=u.getContext(`2d`);d.clearRect(0,0,1024,160),d.fillStyle=`#d7e0e6`,d.font=`700 62px Arial`,d.textAlign=`center`,d.fillText(`HOÀNG ANH GAMES`,512,75),d.font=`20px Arial`,d.fillStyle=`#929da3`,d.fillText(`PERFORMANCE DIVISION  /  THE GARAGE`,512,125);let f=new Tl(u);f.colorSpace=pt;let p=new Z(new lf(5,.78),new cs({map:f,transparent:!0,depthWrite:!1}));return p.position.set(.9,2.9,-15.8),t.add(p),t}(this.scene),this.quality=`high`,this.view=`three-quarter`,this.renderElapsed=0,this.observer=new ResizeObserver(()=>{this.active&&this.resize()})}open(e,t){this.active||(this.active=!0,this.host=e,this.saved={exposure:this.renderer.toneMappingExposure,ratio:this.renderer.getPixelRatio(),size:this.renderer.getSize(new G),aria:this.renderer.domElement.getAttribute(`aria-label`)},this.renderer.toneMappingExposure=.84,this.renderer.setPixelRatio(Math.min(globalThis.devicePixelRatio||1,this.quality===`medium`?1:1.5)),e.appendChild(this.renderer.domElement),this.renderer.domElement.setAttribute(`aria-label`,`Showroom siêu xe 3D; kéo để xoay, cuộn hoặc chụm hai ngón để phóng to`),this.controls.enabled=!0,this.controls.autoRotate=!1,this.spinWheels=!1,this.reducedMotion=globalThis.matchMedia?.(`(prefers-reduced-motion: reduce)`)?.matches??!1,this.renderElapsed=0,this.select(t),this.observer.observe(e),this.resize(),e.dataset.ready=String(this.car.isReady!==!1))}select(e){this.stopModelLoading?.(),this.car?.dispose(),this.car=x2(this.scene,e,{quality:this.quality}),this.selectedId=this.car.spec.id,this.bounds=p4(this.car),this.setView(`three-quarter`),this.key.shadow.needsUpdate=!0,this.needsRender=!0,this.host.dataset.ready=String(this.car.isReady!==!1),this.stopModelLoading=h4(this.host,this.car,{onReady:()=>{this.active&&(this.bounds=p4(this.car),this.setView(this.view),this.key.shadow.needsUpdate=!0,this.needsRender=!0)}})}setView(e){if(this.view=Object.hasOwn(f4,e)?e:`three-quarter`,!this.bounds)return;this.controls.reset();let t=m4(this.camera,this.bounds,this.view);this.controls.target.copy(t.target);let n=this.bounds.getSize(new K).length()/2;this.controls.minDistance=Math.max(n+1,t.distance*.6),this.controls.maxDistance=Math.min(14.2,Math.max(t.distance*1.7,this.controls.minDistance+2)),this.controls.update(),this.needsRender=!0}resetView(){this.controls.autoRotate=!1,this.setView(`three-quarter`)}resize(){if(!this.active)return;let{width:e,height:t}=this.host.getBoundingClientRect();if(e<1||t<1)return;let n=Math.abs((this.camera.aspect||1)-e/t)>.001;this.renderer.setSize(e,t),this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),n&&this.setView(this.view),this.needsRender=!0}setQuality(e){let t=Ty(e),n=this.quality!==t;this.quality=t;let r=t===`medium`?512:1024;if(this.key.shadow.mapSize.x!==r&&(this.key.shadow.map?.dispose(),this.key.shadow.map=null,this.key.shadow.mapSize.set(r,r),this.key.shadow.needsUpdate=!0),this.active&&this.car&&n){let e=this.car.getColor();this.select(this.selectedId),this.car.setColor(e)}}update(e){if(!this.active)return!1;let t=W.clamp(e,0,.1);if(this.renderElapsed+=t,this.controls.update(t),this.spinWheels&&(this.car.update(2.3,0,!1,t),this.key.shadow.needsUpdate=!0,this.needsRender=!0),!this.needsRender)return!1;let n=this.camera.aspect<1.2;return this.renderElapsed<1/(n?30:60)?!1:(this.renderElapsed=0,this.presentation?this.presentation.render(this.scene,this.camera):this.renderer.render(this.scene,this.camera),this.needsRender=!1,!0)}close(){this.active&&(this.active=!1,this.stopModelLoading?.(),this.controls.enabled=!1,this.controls.autoRotate=!1,this.observer.disconnect(),this.car?.dispose(),this.car=null,this.key.shadow.map?.dispose(),this.key.shadow.map=null,this.renderer.toneMappingExposure=this.saved.exposure,this.renderer.setPixelRatio(this.saved.ratio),this.renderer.setSize(this.saved.size.x,this.saved.size.y),this.saved.aria==null?this.renderer.domElement.removeAttribute(`aria-label`):this.renderer.domElement.setAttribute(`aria-label`,this.saved.aria),delete this.host.dataset.ready,this.raceViewport.appendChild(this.renderer.domElement),this.host=null)}dispose(){this.close(),this.controls.removeEventListener(`change`,this.onChange),this.controls.dispose(),this.observer.disconnect(),this.environment?.dispose(),d4(this.scene)}},Sx=Object.freeze([{id:`original`,name:`Màu nguyên bản`,label:`ORIGINAL`,color:null},{id:`cam`,name:`Cam đua`,label:`RACING ORANGE`,color:0xff5b20},{id:`do`,name:`Đỏ metallic`,label:`METALLIC RED`,color:0xcd2435},{id:`lam`,name:`Xanh điện`,label:`ELECTRIC BLUE`,color:2391279},{id:`vang`,name:`Vàng đua`,label:`RACING YELLOW`,color:0xf7c643},{id:`trang`,name:`Trắng ngọc`,label:`PEARL WHITE`,color:0xe9edef},{id:`den`,name:`Đen`,label:`OBSIDIAN BLACK`,color:1448736},{id:`xam`,name:`Xám kim loại`,label:`GUNMETAL GREY`,color:6713723},{id:`xanh`,name:`Xanh ngọc`,label:`RACING TURQUOISE`,color:2600905}]),Cx=e=>Sx.find(t=>t.id===e)||Sx[0],wx=[{id:`close`,name:`CHASE CLOSE`,label:`BÁM ĐUÔI GẦN`},{id:`far`,name:`CHASE FAR`,label:`BÁM ĐUÔI XA`},{id:`hood`,name:`HOOD VIEW`,label:`TRÊN NẮP CAPO`},{id:`cockpit`,name:`COCKPIT VIEW`,label:`TRONG BUỒNG LÁI`},{id:`cinematic`,name:`CINEMATIC VIEW`,label:`GÓC ĐIỆN ẢNH`}],Tx=Object.freeze({mode:`close`,distance:1,height:1,angle:3.5,fov:50,smoothness:.45}),Ex={distance:[.7,1.5,.01],height:[.65,1.5,.01],angle:[2,18,.5],fov:[40,70,1],smoothness:[0,1,.01]},e5=`ha-camera-v1`;function t5(e={}){let t={...Tx,mode:wx.some(t=>t.id===e?.mode)?e.mode:`close`};for(let[n,[r,i]]of Object.entries(Ex))typeof e?.[n]==`number`&&Number.isFinite(e[n])&&(t[n]=W.clamp(e[n],r,i));return t}function n5(e,t,n){e.updateMatrixWorld();let r=1/0,i=1/0,a=-1/0,o=-1/0,s=n||[t.min.x,t.max.x].flatMap(e=>[t.min.y,t.max.y].flatMap(n=>[t.min.z,t.max.z].map(t=>new K(e,n,t))));for(let t of s){let n=t.clone().project(e);r=Math.min(r,n.x),a=Math.max(a,n.x),i=Math.min(i,n.y),o=Math.max(o,n.y)}return{height:(o-i)/2,width:(a-r)/2,centerY:(2-i-o)/4,minY:i,maxY:o,minX:r,maxX:a}}var r5=class{constructor(e){this.cells=new Map,this.large=[],this.owned=[],this.raycaster=new yh,this.ray=new ss,this.point=new K,this.material=new cs({side:2}),this.probe=new Z(void 0,this.material),this.probe.matrixAutoUpdate=!1,this.direction=new K,this.origin=new K,this.up=new K(0,1,0),this.side=new K,this.candidates=new Set,this.hits=[],this.offsets=[new K,this.side,new K,new K(0,.18,0),new K(0,-.18,0)];let t=new J,n=new J,r=new Set;e.updateWorldMatrix(!0,!0),e.traverse(i=>{if(!i.isMesh)return;let a=i.parent;for(;a&&a!==e;){if(a.parent?.isLOD&&a!==a.parent.levels[0].object)return;a=a.parent}r.has(i.geometry)||(i.geometry.computeBoundingBox(),r.add(i.geometry));for(let e=0;e<(i.isInstancedMesh?i.count:1);e++){i.isInstancedMesh?(i.getMatrixAt(e,n),t.multiplyMatrices(i.matrixWorld,n)):t.copy(i.matrixWorld);let r=i.geometry.boundingBox.clone().applyMatrix4(t).expandByScalar(.22),a={box:r,geometry:i.geometry,matrix:t.clone()},o=Math.floor(r.min.x/20),s=Math.floor(r.max.x/20),c=Math.floor(r.min.z/20),l=Math.floor(r.max.z/20);if((s-o+1)*(l-c+1)>100){let e=i.geometry,n=e.index,r=e.attributes.position,o=n?.count??r.count;if(o>3e3){let i=new Map,a=new K,s=new K,c=new K;for(let e=0;e<o;e+=3){let o=[0,1,2].map(t=>n?n.getX(e+t):e+t);a.fromBufferAttribute(r,o[0]).applyMatrix4(t),s.fromBufferAttribute(r,o[1]).applyMatrix4(t),c.fromBufferAttribute(r,o[2]).applyMatrix4(t);let l=Math.floor((a.x+s.x+c.x)/60)+`:`+Math.floor((a.z+s.z+c.z)/60);i.has(l)||i.set(l,{indices:[],box:new sa});let u=i.get(l);u.indices.push(...o),u.box.expandByPoint(a).expandByPoint(s).expandByPoint(c)}for(let n of i.values()){let i=new go;i.setAttribute(`position`,r),i.setIndex(n.indices),i.boundingBox=e.boundingBox.clone(),e.boundingSphere||e.computeBoundingSphere(),i.boundingSphere=e.boundingSphere.clone(),this.owned.push(i);let a={box:n.box.expandByScalar(.22),geometry:i,matrix:t.clone()};for(let e=Math.floor(a.box.min.x/20);e<=Math.floor(a.box.max.x/20);e++)for(let t=Math.floor(a.box.min.z/20);t<=Math.floor(a.box.max.z/20);t++){let n=e+`:`+t;this.cells.has(n)||this.cells.set(n,[]),this.cells.get(n).push(a)}}}else this.large.push(a)}else for(let e=o;e<=s;e++)for(let t=c;t<=l;t++){let n=e+`:`+t;this.cells.has(n)||this.cells.set(n,[]),this.cells.get(n).push(a)}}})}constrain(e,t){let n=this.direction.copy(t).sub(e),r=n.length();if(r<.001)return t;n.divideScalar(r),this.ray.set(e,n),this.raycaster.set(e,n),this.raycaster.near=.01,this.raycaster.far=r+.25;let i=this.candidates;i.clear();for(let e of this.large)i.add(e);let a=Math.floor(Math.min(e.x,t.x)/20),o=Math.floor(Math.max(e.x,t.x)/20),s=Math.floor(Math.min(e.z,t.z)/20),c=Math.floor(Math.max(e.z,t.z)/20);for(let e=a;e<=o;e++)for(let t=s;t<=c;t++)for(let n of this.cells.get(e+`:`+t)||[])i.add(n);let l=r,u=this.side.crossVectors(n,this.up).normalize().multiplyScalar(.18),d=this.offsets;d[2].copy(u).negate();for(let t of i)if(this.ray.intersectBox(t.box,this.point)||t.box.containsPoint(e)){this.probe.geometry=t.geometry,this.probe.matrixWorld.copy(t.matrix);for(let t of d){this.raycaster.set(this.origin.copy(e).add(t),n);let r=this.hits;r.length=0,this.probe.raycast(this.raycaster,r);for(let e of r)e.distance<l+.24&&(l=Math.max(.15,e.distance-.24))}}return t.copy(e).addScaledVector(n,l)}dispose(){this.cells.clear(),this.large.length=0,this.candidates.clear(),this.hits.length=0,this.material.dispose(),this.owned.forEach(e=>e.dispose()),this.owned.length=0}};function i5({storage:e=globalThis.localStorage,onChange:t=()=>{}}={}){let n=new bm(50,(globalThis.innerWidth||1280)/(globalThis.innerHeight||720),.06,1600);n.layers.enable(1);let r=function(e){let t=new ui;t.name=`camera-driver-interior`,e.add(t);let n=new Sf({color:1383202,roughness:.8}),r=new Sf({color:5463400,metalness:.65,roughness:.35}),i=new cs({color:5626851});function a(e,r,i,a,o,s,c=n){let l=new Z(new nu(e,r,i),c);return l.position.set(a,o,s),t.add(l),l}a(1.8,.2,.35,0,-.39,-.66),a(.48,.12,.08,-.2,-.25,-.74,r),a(.36,.065,.012,-.2,-.23,-.69,i);let o=new ui;o.position.set(-.2,-.26,-.6),t.add(o);let s=new Z(new df(.16,.022,8,32),n);o.add(s);for(let e of[0,2.1,4.2]){let t=new Z(new nu(.018,.14,.025),r);t.position.set(Math.sin(e)*.065,Math.cos(e)*.065,0),t.rotation.z=-e,o.add(t)}let c=new Z(new iu(.045,.045,.035,16),n);c.rotation.x=Math.PI/2,o.add(c);for(let e of[-.78,.78]){let t=a(.045,1.25,.06,e,.03,-.83,r);t.rotation.z=-Math.sign(e)*.2}return t.traverse(e=>e.layers.set(2)),t.visible=!1,{update(e,n=0){t.visible=e,o.rotation.z=-n*.42},dispose(){let e=new Set;t.traverse(t=>{t.geometry&&e.add(t.geometry)}),e.forEach(e=>e.dispose());for(let e of[n,r,i])e.dispose();t.removeFromParent()}}}(n),i=new K,a=new pn,o=new K,s=new K,c=new K,l=new K,u=new K,d=new K,f=new K,p=function(e){try{return t5(JSON.parse(e?.getItem(`ha-camera-v1`)||`{}`))}catch{return{...Tx}}}(e),m,h,g=``,_=!0,v,y=0,b=0,x=0,S=0,C=!1,w=!1,T=0;function E(n){let r=p.mode;p=t5({...p,...n}),g=``,r!==p.mode&&(w=!0,x=0),function(){try{e?.setItem(e5,JSON.stringify(p))}catch{}t({...p})}()}return{camera:n,get settings(){return{...p}},get vehicle(){return m},setVehicle(e){m=function(e){let t=new sa,n=new J,r=e.group.matrixWorld.clone().invert();e.group.updateWorldMatrix(!0,!0),r.copy(e.group.matrixWorld).invert(),e.group.traverse(e=>{e.isMesh&&e.name!==`nitro-flame`&&(e.geometry.computeBoundingBox(),n.multiplyMatrices(r,e.matrixWorld),t.union(e.geometry.boundingBox.clone().applyMatrix4(n)))}),t.isEmpty()&&t.set(new K(-e.spec.width/2,.018,-e.spec.length/2),new K(e.spec.width/2,1.2,e.spec.length/2));let i=t.getSize(new K),a=t.getCenter(new K),o=new Map,s=new K;return e.group.traverse(e=>{if(!e.isMesh||e.name===`nitro-flame`)return;n.multiplyMatrices(r,e.matrixWorld);let a=e.geometry.attributes.position;for(let e=0;e<a.count;e++){s.fromBufferAttribute(a,e).applyMatrix4(n);let r=Math.floor((s.x-t.min.x)/i.x*16)+`:`+Math.floor((s.z-t.min.z)/i.z*32),c=o.get(r);c?(s.y<c[0].y&&c[0].copy(s),s.y>c[1].y&&c[1].copy(s)):o.set(r,[s.clone(),s.clone()])}}),{bounds:t,size:i,center:a,points:o.size?[...o.values()].flat():[t.min.x,t.max.x].flatMap(e=>[t.min.y,t.max.y].flatMap(n=>[t.min.z,t.max.z].map(t=>new K(e,n,t)))),spec:e.spec}}(e),e.group.traverse(e=>e.layers.set(1)),g=``,_=!0},setWorld(e){v?.dispose(),v=e?.group?new r5(e.group):null,_=!0},toggle(){E({mode:wx[(wx.findIndex(e=>e.id===p.mode)+1)%wx.length].id})},setSettings:E,reset(){E({...Tx}),_=!0},zoom(e){return[`close`,`far`].includes(p.mode)?(E({distance:p.distance*Math.exp(W.clamp(e,-120,120)*.0012)}),!0):!1},update(e,t,E,D=!1,O={}){if(!m)return;E=W.clamp(E,0,.1),S+=E;let ee=[`hood`,`cockpit`].includes(p.mode),k=p.mode===`cockpit`,A=_||D||w,te=W.lerp(34,15,p.smoothness),j=W.lerp(24,7,p.smoothness);if(A)i.copy(e.position),a.copy(e.quaternion),o.copy(e.position),s.set(0,0,0),b=0,x=0,y=t;else if(E>0){let t=e.position.clone().sub(o).divideScalar(E);t.length()>180?(i.copy(e.position),s.set(0,0,0)):s.lerp(t,1-Math.exp(-12*E)),l.copy(e.position).addScaledVector(s,1/te),i.lerp(l,1-Math.exp(-te*E)),a.slerp(e.quaternion,1-Math.exp(-(ee?35:j)*E))}o.copy(e.position),u.set(0,0,1).applyQuaternion(a),d.set(0,1,0).applyQuaternion(a),f.set(1,0,0).applyQuaternion(a);let M=W.clamp((.8-n.aspect)/.24,0,1),N=p.angle+M*3,ne=[n.aspect,p.fov,N].join(`:`);ne!==g&&(h=function(e,t,n,r){let i=new bm(n,t,.06,1600),a=e.size.y*.95+e.size.z*.23,o=W.degToRad(r),s=new K(0,-Math.sin(o),Math.cos(o)),c=e.size.z*.7,l=e.size.z*5;for(let t=0;t<22;t++){let t=(c+l)/2;i.position.set(0,a,-t),i.lookAt(i.position.clone().add(s));let n=n5(i,e.bounds,e.points);n.height>.205||n.width>.59||n.minY<-.87?c=t:l=t}return{distance:l,height:a}}(m,n.aspect,p.fov,N),g=ne);let re=E>0?(t-y)/E:0;y=t;let ie=W.clamp(t/85,0,1)*.48+W.clamp(re/35,-1,1)*.14-(O.braking?.2:0);b=W.damp(b,ie,4,E);let P=O.contactTimer>0||O.wallContact;P&&!C&&!A&&(x=.045),C=P,x=W.damp(x,0,14,E);let ae=W.degToRad(N),F=m.size,I=h.distance*p.distance+b,oe=h.height*p.height,se=m.size.x*.3*M;if(p.mode===`far`&&(I*=1.48,oe*=1.35),p.mode===`cinematic`&&(I*=1.16,oe*=1.12,se=F.x*1.55),c.copy(i).addScaledVector(u,-I).addScaledVector(d,oe).addScaledVector(f,se),ee){let t=k?F.z*.035:F.z*.27,n=k?Math.max(...m.spec.cabin.map(e=>e[2]))-.17:o4(m.spec,0,t)[1]+.23;c.copy(e.position).addScaledVector(e.tangent,t).addScaledVector(e.up||d,n).addScaledVector(f,k?-.25:0),i.copy(e.position)}x>1e-4&&!ee&&(c.addScaledVector(f,Math.sin(S*63)*x),c.addScaledVector(d,Math.sin(S*81)*x*.6));let ce=e.position.clone().addScaledVector(e.up||d,m.bounds.max.y+.25);if(v&&!ee){v.constrain(ce,c);let e=c.distanceTo(ce);T=A||e<T?e:W.damp(T,e,18,E),e>.001&&c.sub(ce).multiplyScalar(T/e).add(ce),A||v.constrain(n.position,c),v.constrain(ce,c)}n.position.copy(c),l.copy(n.position).addScaledVector(u,Math.cos(ae)*30).addScaledVector(d,-Math.sin(ae)*30),p.mode===`cinematic`&&l.copy(e.position).addScaledVector(e.tangent,8).addScaledVector(d,.75),ee&&l.copy(n.position).addScaledVector(u,30).addScaledVector(d,-Math.tan(W.degToRad(p.angle*.35))*30),n.up.copy(d),n.lookAt(l);let le=p.fov+(ee?4:W.clamp(t/85,0,1)*2.5);n.fov=A?le:W.damp(n.fov,le,5,E),n.updateProjectionMatrix(),n.updateMatrixWorld(),n.layers.set(0),k?n.layers.enable(2):n.layers.enable(1),r.update(k,O.steering),_=!1,w=!1},dispose(){v?.dispose(),r.dispose()}}}var a5=(e,t)=>{try{return(t??globalThis.localStorage)?.getItem(e)??null}catch{return null}},o5=(e,t,n)=>{try{(n??globalThis.localStorage)?.setItem(e,String(t))}catch{}},s5=class{constructor(e,{storage:t}={}){this.storage=t,this.ui=e,this.scene=new yi,this.renderer=new by({antialias:!0,powerPreference:`high-performance`}),this.renderer.outputColorSpace=pt,this.renderer.toneMapping=4,this.renderer.toneMappingExposure=.96,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=1,e.viewport.appendChild(this.renderer.domElement),this.quality=Ty(this.read(`ha-quality`)),this.presentation=new C4(this.renderer),this.presentation.attach(this.scene),this.track=S3(this.scene,this.read(`ha-track`)),C8(this.scene,this.track),this.selectedCar=Cy(this.read(`ha-car`)).id,this.lighting=w8(this.scene),this.car=x2(this.scene,this.selectedCar,{quality:this.quality}),this.chase=i5({storage:{getItem:e=>this.read(e),setItem:(e,t)=>this.save(e,t)},onChange:e=>this.ui.setCamera?.(e)}),this.configureCameraVehicle(),this.chase.setWorld(this.track),this.scene.add(this.chase.camera),this.ui.setCamera?.(this.chase.settings),this.input=function(){let e=new Set,t=new Set,n=new Map,r=[...document.querySelectorAll(`[data-drive]`)],i=!1;function a(t){document.querySelector(`dialog[open]`)||t.target.matches(`input, select, textarea, button`)||([`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`,`Space`].includes(t.code)&&t.preventDefault(),[`ShiftLeft`,`ShiftRight`].includes(t.code)&&!e.has(t.code)&&!t.repeat&&(i=!0),e.add(t.code))}function o(t){e.delete(t.code)}function s(){e.clear(),t.clear(),n.clear(),i=!1,r.forEach(e=>e.classList.remove(`is-held`))}let c=()=>{document.hidden&&s()};window.addEventListener(`keydown`,a),window.addEventListener(`keyup`,o),window.addEventListener(`blur`,s),document.addEventListener?.(`visibilitychange`,c);let l=[];r.forEach(e=>{let r=e.dataset.drive,a=a=>{document.querySelector(`dialog[open]`)||a.pointerType===`mouse`&&a.button!==0||(a.preventDefault(),e.setPointerCapture(a.pointerId),r===`ShiftLeft`&&!t.has(r)&&(i=!0),n.set(a.pointerId,r),t.add(r),e.classList.add(`is-held`))},o=i=>{n.get(i.pointerId)===r&&(n.delete(i.pointerId),[...n.values()].includes(r)||(t.delete(r),e.classList.remove(`is-held`)))},s=e=>e.preventDefault(),c=e=>{r===`ShiftLeft`&&e.detail===0&&!document.querySelector(`dialog[open]`)&&(i=!0)};for(let[t,n]of[[`pointerdown`,a],[`pointerup`,o],[`pointercancel`,o],[`lostpointercapture`,o],[`contextmenu`,s],[`click`,c]])e.addEventListener(t,n),l.push(()=>e.removeEventListener(t,n))});let u=(...n)=>n.some(n=>e.has(n)||t.has(n));return{get throttle(){return u(`KeyW`,`ArrowUp`)},get brake(){return u(`KeyS`,`ArrowDown`,`Space`)},get steer(){return Number(u(`KeyD`,`ArrowRight`))-Number(u(`KeyA`,`ArrowLeft`))},get nitro(){return u(`ShiftLeft`,`ShiftRight`)},clear:s,consumeNitro(){let e=i;return i=!1,e},dispose(){s(),window.removeEventListener(`keydown`,a),window.removeEventListener(`keyup`,o),window.removeEventListener(`blur`,s),document.removeEventListener?.(`visibilitychange`,c),l.forEach(e=>e())}}}(),this.lighting.setTheme(this.track.definition),this.presentation.attach(this.scene,this.track.definition.id===`city`),this.weatherSettings=Cb(this.read(`ha-weather-v1`)),this.track.weather.setLighting(this.lighting),this.setWeather(this.weatherSettings.type,this.weatherSettings.intensity,this.weatherSettings.enabled),this.previewImages={},this.previewQueue=w4.map(e=>e.id),this.quality=Ty(this.read(`ha-quality`)),this.raceOptions=s6({opponents:this.read(`ha-race-opponents`)??7,difficulty:this.read(`ha-ai-difficulty`)}),this.opponentFleet=new ub(this.scene),this.effects=new db(this.scene),this.audio=new fb(this.read(`ha-engine-muted`)!==`true`),e.setSound(this.audio.enabled),this.arcade=new l3(this),this.color=this.readPaint(this.selectedCar),this.applyPaint(this.car,this.color),e.setCarName(this.car.spec.name),this.loadBest(),e.setTrack(this.track),e.setBest(this.best),this.setQuality(this.quality),this.reset(),e.onAction((e,t)=>this.action(e,t)),e.onClose(()=>{this.mainMenu?.active&&(this.mainMenu.close(),this.resize()),this.garage?.active&&(this.garage.close(),this.resize()),this.input.clear(),this.arcade?.restoreScreen()||this.state.mode===`paused`&&(this.audio?.unlock(),this.state.mode=this.beforePause||`racing`,this.ui.setMode(this.state.mode),this.last=performance.now())}),this.onResize=()=>this.resize(),this.onKey=t=>{t.repeat||t.defaultPrevented||t.target.closest(`button,a,input,select,textarea,[contenteditable="true"]`)||(t.code===`Escape`&&!e.isModalOpen()&&(t.preventDefault(),this.pause()),e.isModalOpen()||(t.code===`Enter`&&this.state.mode===`ready`&&this.begin(),t.code===`KeyR`&&this.action(`restart`),t.code===`KeyC`&&this.chase.toggle()))},this.onWheel=e=>{if(e.ctrlKey||this.ui.isModalOpen()||![`ready`,`countdown`,`racing`,`finished`].includes(this.state.mode))return;let t=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?this.ui.viewport.clientHeight:1);this.chase.zoom(t)&&e.preventDefault()},this.wheelHost=e.viewport.parentElement,this.wheelHost.addEventListener(`wheel`,this.onWheel,{passive:!1}),this.onVisibility=()=>{document.hidden&&this.pause()},this.onBlur=()=>this.pause(),this.onContextLost=t=>{t.preventDefault(),this.pause(),e.showError(`Kết nối đồ họa bị gián đoạn. Tải lại trang để khôi phục cuộc đua.`)},window.addEventListener(`resize`,this.onResize),window.addEventListener(`keydown`,this.onKey),document.addEventListener(`visibilitychange`,this.onVisibility),window.addEventListener(`blur`,this.onBlur),this.renderer.domElement.addEventListener(`webglcontextlost`,this.onContextLost),this.resize(),this.arcade.home()}read(e){return a5(e,this.storage)}save(e,t){o5(e,t,this.storage)}loadBest(){if(this.arcade){this.best=this.arcade.profile.best(this.track.definition.id,this.arcade.setup);return}this.bestKey=this.raceOptions?.opponents?`ha-best-manual-v1-${this.track.definition.id}-${this.raceOptions.difficulty}-${this.raceOptions.opponents}`:`ha-best-manual-v1-${this.track.definition.id}`;let e=Number(this.read(this.bestKey));this.best=Number.isFinite(e)&&e>0?e:null}openTracks(){this.arcade?this.arcade.chooseMode(this.arcade.setup.mode):([`racing`,`countdown`].includes(this.state.mode)&&this.pause(),this.garage?.active&&(this.garage.close(),this.resize()),this.input.clear(),this.previewTrackId=this.track.definition.id,this.pendingRaceOptions={...this.raceOptions||{opponents:0,difficulty:`normal`}},this.ui.showTracks(this.previewTrackId,this.previewImages,this.pendingRaceOptions))}selectTrack(e){let t=T4(e);this.track.definition.id!==t.id&&(this.track.dispose(),this.track=S3(this.scene,t.id),C8(this.scene,this.track),this.chase.setWorld(this.track),this.lighting.setTheme(t),this.presentation?.attach(this.scene,t.id===`city`),this.track.weather.setLighting(this.lighting),this.setWeather(this.weatherSettings?.type,this.weatherSettings?.intensity,this.weatherSettings?.enabled)),this.save(`ha-track`,t.id),this.loadBest(),this.ui.setTrack(this.track),this.ui.setBest(this.best),this.reset()}renderNextPreview(){let e=this.previewQueue.shift();if(!e)return;let t=new yi,n=S3(t,e);C8(t,n),t.fog=null,this.presentation.attach(t,e===`city`);let r=w8(t);r.setTheme(n.definition),r.setQuality(!1),n.weather.setLighting(r);let i=new sa().setFromPoints(n.samples),a=i.getCenter(new K),o=i.getSize(new K),s=new bm(45,960/540,1,2400),c=Math.max(o.x,o.z*1.3);s.position.copy(a).add(new K(c*.48,c*.65,c*.65).multiplyScalar(1.18)),s.lookAt(a),r.update(a,n.frame(0));let l=this.renderer.getSize(new G),u=this.renderer.shadowMap.enabled,d=this.renderer.getPixelRatio();try{this.renderer.shadowMap.enabled=!1,this.renderer.setPixelRatio(1),this.renderer.setSize(960,540,!1),n.updateVisuals(0,s,this.quality),this.renderer.render(t,s),this.previewImages[e]=this.renderer.domElement.toDataURL(`image/jpeg`,.85),this.ui.updateTrackPreview(e,this.previewImages[e],this.previewTrackId)}finally{n.dispose(),x3(t),t.traverse(e=>e.shadow?.dispose()),this.renderer.shadowMap.enabled=u,this.renderer.setPixelRatio(d),this.renderer.setSize(l.x,l.y,!1)}}reset(){this.cancelModelStart(),this.track.dayNight?.reset(),this.race=new cb(this.track,{...this.arcade?.config()||this.raceOptions||{opponents:0,difficulty:`normal`},playerCarId:this.selectedCar}),this.track.featuresView?.bindRace(this.race.features),this.arcade?.afterReset(this.race),this.state=this.race.player,this.state.mode=`ready`,this.checkpoints=this.state.tracker,this.finishHandled=!1,this.goRemaining=0,this.accumulator=0,this.opponentFleet?.sync(this.race),this.effects?.reset(),this.audio?.silence(),this.input.clear(),this.ui.close(),this.ui.setMode(`ready`),this.ui.countdown(null),this.positionCar(0,!0),this.opponentFleet?.update(this.race,0,this.quality,!1),this.ui.updateRace?.(this.race),this.ui.update(this.state)}cancelModelStart(){this.pendingModelStart=null,this.stopStartLoading?.(),this.stopStartLoading=null}begin(){if(this.race?.cup?.scored)this.arcade?.showCup();else if(this.state.mode===`ready`){if(this.car?.isReady===!1){let e=this.car,t=e.ready,n=this.race;if(this.pendingModelStart?.ready===t)return;this.cancelModelStart();let r={car:e,ready:t};this.pendingModelStart=r,this.audio?.unlock(),this.stopStartLoading=h4(this.ui.viewport,e,{onRetry:()=>this.begin()}),t.then(()=>{this.pendingModelStart===r&&this.car===e&&this.race===n&&this.state.mode===`ready`&&!this.ui.isModalOpen?.()&&this.begin()}).catch(()=>{})}else this.cancelModelStart(),this.audio?.unlock(),this.state.mode=`countdown`,this.countdown=v6.thoiGianDemNguoc,this.ui.setMode(`countdown`),this.ui.countdown(`3`)}}showResults(){this.ui.showModal(`finished`,{time:this.state.finishTime,record:this.finishRecord,position:this.state.rank,total:this.race.racers.length,...this.arcade?.resultData()}),this.ui.updateRace?.(this.race)}pause(){[`racing`,`countdown`].includes(this.state.mode)&&(this.beforePause=this.state.mode,this.state.mode=`paused`,this.state.boosting=!1,this.input.clear(),this.audio?.silence(),this.ui.countdown(null),this.ui.setMode(`paused`),this.ui.showModal(`paused`))}readPaint(e){return(e=>Sx.some(t=>t.id===e)?e:`original`)(this.read(`ha-paint-${e}`))}equipCar(e){this.selectedCar=Cy(e).id,this.race?.player&&(this.race.player.carId=this.selectedCar),this.state&&(this.state.carId=this.selectedCar),this.car.dispose(),this.car=x2(this.scene,this.selectedCar,{quality:this.quality}),this.color=this.readPaint(this.selectedCar),this.applyPaint(this.car,this.color),this.configureCameraVehicle(),this.ui.setCarName(this.car.spec.name),this.save(`ha-car`,this.selectedCar)}configureCameraVehicle(){if(this.chase?.setVehicle(this.car),this.watchedModel!==this.car){this.stopPlayerLoading?.();let e=this.car;this.watchedModel=e,this.stopPlayerLoading=e.subscribe?.(t=>{t.phase===`ready`&&this.car===e&&!this.disposed&&(this.configureCameraVehicle(),this.state&&this.positionCar(0,!0))})}this.scene.traverse(e=>{e.shadow?.camera&&e.shadow.camera.layers.enable(1)})}applyPaint(e,t){e.setColor(Cx(t).color??e.spec.color),e===this.garage?.car&&(this.garage.needsRender=!0)}openGarage(){this.input.clear(),this.ui.showModal(`garage`),this.garage??=new xx(this.renderer,this.ui.viewport,this.presentation),this.garage.presentation=this.presentation,this.garage.setQuality(this.quality),this.garage.open(this.ui.garageHost(),this.selectedCar),this.previewPaint=this.readPaint(this.selectedCar),this.applyPaint(this.garage.car,this.previewPaint),this.ui.updateGarage(this.selectedCar,this.selectedCar,this.previewPaint,this.readPaint(this.selectedCar))}action(e,t){if([`home`,`track`,`mode-select`,`menu-garage`,`garage`,`settings`,`help`,`restart`,`return-menu`,`championship-resume`,`championship-next`].includes(e)&&this.cancelModelStart(),this.mainMenu?.active&&(this.mainMenu.close(),this.resize()),!this.arcade?.action(e,t)){if(e===`start`&&this.begin(),e===`restart`&&this.reset(),e===`pause`&&(this.state.mode===`paused`?this.ui.close():this.pause()),(e===`resume`||e===`close`)&&this.ui.close(),e===`camera`&&this.chase.toggle(),e===`camera-config`&&this.chase.setSettings(this.ui.getCameraSettings()),e===`camera-reset`&&(this.chase.reset(),this.ui.syncCameraSettings?.(this.chase.settings)),e===`track`&&this.openTracks(),e===`track-preview`&&(this.previewTrackId=T4(t.dataset.track).id,this.ui.showTracks(this.previewTrackId,this.previewImages,this.pendingRaceOptions)),e===`race-config`&&(this.pendingRaceOptions=s6(this.ui.getRaceOptions())),e===`track-equip`&&(this.raceOptions=s6(this.pendingRaceOptions),this.save(`ha-race-opponents`,this.raceOptions.opponents),this.save(`ha-ai-difficulty`,this.raceOptions.difficulty),this.selectTrack(t.dataset.track)),e===`return-menu`&&(this.reset(),this.openTracks()),e===`results`&&this.state.mode===`finished`&&this.showResults(),e===`sound`&&(this.audio.setEnabled(!this.audio.enabled),this.save(`ha-engine-muted`,!this.audio.enabled),this.ui.setSound(this.audio.enabled,this.audio.failed)),e===`menu-garage`&&this.openGarage(),[`garage`,`help`,`settings`].includes(e)&&([`racing`,`countdown`].includes(this.state.mode)&&this.pause(),e===`garage`?this.openGarage():this.ui.showModal(e,{quality:this.quality,camera:this.chase.settings,weather:this.weatherSettings})),e===`garage-car`&&(this.garage.select(t.dataset.car),this.previewPaint=this.readPaint(this.garage.selectedId),this.applyPaint(this.garage.car,this.previewPaint),this.ui.updateGarage(this.garage.selectedId,this.selectedCar,this.previewPaint,this.readPaint(this.garage.selectedId))),e===`garage-color`&&(this.previewPaint=t.dataset.color,this.applyPaint(this.garage.car,this.previewPaint),this.ui.updateGarage(this.garage.selectedId,this.selectedCar,this.previewPaint,this.readPaint(this.garage.selectedId))),e===`garage-view`&&(this.garage.setView(t.dataset.view),this.ui.setGarageView?.(t.dataset.view)),e===`garage-reset`&&(this.garage.resetView(),this.ui.setGarageView?.(`three-quarter`),this.ui.setGarageRotation?.(!1)),e===`garage-rotate`&&(this.garage.controls.autoRotate=!this.garage.controls.autoRotate,t.setAttribute(`aria-pressed`,String(this.garage.controls.autoRotate))),e===`garage-wheels`&&(this.garage.spinWheels=!this.garage.spinWheels,t.setAttribute(`aria-pressed`,String(this.garage.spinWheels))),e===`garage-equip`&&(this.selectedCar=this.garage.selectedId,this.color=this.previewPaint,this.car.dispose(),this.car=x2(this.scene,this.selectedCar,{quality:this.quality}),this.applyPaint(this.car,this.color),this.save(`ha-car`,this.selectedCar),this.save(`ha-paint-${this.selectedCar}`,this.color),this.race&&(this.race.player.carId=this.selectedCar,this.ui.updateRace?.(this.race)),this.arcade?.setup.mode===`championship`&&this.arcade.cup&&!this.arcade.cup.complete&&(this.arcade.cup.carId=this.selectedCar,this.arcade.profile.save()),this.configureCameraVehicle(),this.ui.setCarName(this.car.spec.name),this.positionCar(0,!0),this.ui.screen?.()===`garage`?this.ui.updateGarage(this.selectedCar,this.selectedCar,this.color,this.color):this.ui.close()),e===`save-settings`){this.chase.setSettings(this.ui.getCameraSettings()),this.setQuality(this.ui.getQuality());let e=this.ui.getWeather?.();e&&this.setWeather(e.type,e.intensity,e.enabled),this.ui.close()}e===`fullscreen`&&(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.())?.catch(()=>{})}}setTimeOfDay(e,t){return this.track.dayNight.setTimeOfDay(e,t)}setRaceStartTime(e){this.track.dayNight.setStartTime(e),this.track.dayNight.reset()}setTimeScale(e){return this.track.dayNight.setTimeScale(e)}setDayNightEnabled(e){this.track.dayNight.setEnabled(e)}setWeather(e,t=.7,n=!0){this.weatherSettings=Cb({type:e,intensity:t,enabled:n}),this.track.weather?.setWeather(this.weatherSettings.type,this.weatherSettings.intensity),this.track.weather?.setEnabled(this.weatherSettings.enabled),this.ui.setWeather?.(this.weatherSettings,this.track),this.save(`ha-weather-v1`,JSON.stringify(this.weatherSettings))}setQuality(e){let t=this.quality;this.quality=Ty(e);let n=Ey(this.quality),r=window.innerWidth<=800||window.matchMedia?.(`(pointer:coarse)`)?.matches;if(this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,r?n.mobilePixel:n.pixel)),this.renderer.shadowMap.enabled=!0,this.lighting.setQuality(this.quality),this.presentation?.setQuality(this.quality),this.garage?.setQuality(this.quality),this.track.weather?.setQuality(this.quality),this.car&&t!==this.quality){let e=this.car.getColor();this.car.dispose(),this.car=x2(this.scene,this.selectedCar,{quality:this.quality}),this.car.setColor(e),this.configureCameraVehicle(),this.state&&this.positionCar(0,!0)}this.ui.setQuality(this.quality),this.save(`ha-quality`,this.quality)}resize(){if(this.mainMenu?.active){this.mainMenu.resize();return}if(this.garage?.active){this.garage.resize(),this.ui.ensureGarageSelectionVisible?.();return}let{width:e,height:t}=this.ui.viewport.getBoundingClientRect();this.renderer.setSize(e,t),this.chase.camera.aspect=e/t,this.chase.camera.updateProjectionMatrix()}update(e){let t=this.state;this.race||=new cb(this.track,{opponents:0,playerCarId:this.selectedCar},t,this.checkpoints),t.mode===`countdown`?(this.countdown-=e,this.ui.countdown(this.countdown>0?String(Math.ceil(this.countdown)):null),this.countdown<=0&&(t.mode=`racing`,this.goRemaining=.9,this.ui.setMode(`racing`),this.ui.countdown(`GO!`))):(t.mode===`racing`||t.mode===`finished`&&this.race.phase===`finishing`)&&(this.race.step(e,this.input),this.goRemaining>0&&(this.goRemaining=Math.max(0,this.goRemaining-e),this.ui.countdown(this.goRemaining>0?`GO!`:null)),t.finishTime!==null&&!this.finishHandled&&(this.finishHandled=!0,t.mode=`finished`,this.goRemaining=0,this.ui.countdown(null),this.input.clear?.(),this.finishRecord=this.arcade?this.arcade.onFinish():!this.best||t.finishTime<this.best,this.arcade?this.ui.setBest(this.best):this.finishRecord&&(this.best=t.finishTime,this.save(this.bestKey,this.best),this.ui.setBest(this.best)),this.ui.setMode(`finished`),this.showResults())),this.arcade?.afterStep(),this.positionCar(e)}positionCar(e,t=!1){let n=this.state,r=w3(this.track,n);this.car.group.position.copy(r.position),this.car.group.position.y+=.055,this.car.group.quaternion.copy(r.quaternion),this.car.group.rotateZ(-n.steering*n.speed*9e-4),r.lookAhead=r.position.clone().addScaledVector(r.tangent,20+n.speed*.12),this.car.update(n.mode===`racing`||this.race?.phase===`finishing`?n.speed:0,n.steering,n.boosting,e),this.chase.update(r,n.speed,e,t,n),this.lighting.update(r.position,r)}startLoop(){this.last=performance.now();let e=0;this.renderer.setAnimationLoop(t=>{let n=Math.min((t-this.last)/1e3,.1);if(this.last=t,this.accumulator=(this.accumulator||0)+n,this.ui.screen?.()===`home`){if(this.mainMenu??=new g4(this.renderer,this.ui.viewport,this.presentation),this.mainMenu.active||this.mainMenu.open(this.ui.mainMenuHost(),this.selectedCar,{quality:this.quality,paint:this.car.getColor()}),this.state.mode===`finished`&&this.race.phase===`finishing`)for(;this.accumulator>=1/120;)this.update(1/120),this.accumulator-=1/120;else this.accumulator=0;this.audio.silence(),this.mainMenu.update(n);return}if(this.mainMenu?.active&&(this.mainMenu.close(),this.resize()),this.garage?.active){this.audio.silence(),this.accumulator=0,this.garage.update(n);return}if(this.ui.isTrackMenuOpen()){if(this.previewQueue.length&&this.renderNextPreview(),this.state.mode===`finished`&&this.race.phase===`finishing`)for(;this.accumulator>=1/120;)this.update(1/120),this.accumulator-=1/120;else this.accumulator=0,this.positionCar(n);this.audio.silence(),this.track.updateVisuals?.(n,this.chase.camera,this.quality,this.car.group);return}if([`racing`,`countdown`].includes(this.state.mode)||this.state.mode===`finished`&&this.race.phase===`finishing`)for(;this.accumulator>=1/120;)this.update(1/120),this.accumulator-=1/120;else this.accumulator=0,this.positionCar(n);e+=n;let r=this.state.mode===`racing`||this.state.mode===`finished`&&this.race.phase===`finishing`;this.opponentFleet.update(this.race,r?n:0,this.quality,r||this.state.mode===`countdown`),this.effects.update(this.race,n,r),this.audio.update(this.race,r),e>.05&&(this.ui.updateRace(this.race),this.ui.update(this.state),this.ui.setSound(this.audio.enabled,this.audio.failed),e=0),this.track.updateVisuals?.(n,this.chase.camera,this.quality,this.car.group),this.presentation.render(this.scene,this.chase.camera)})}dispose(){this.disposed=!0,this.cancelModelStart(),this.stopPlayerLoading?.(),this.renderer.setAnimationLoop(null),this.input.dispose(),this.chase.dispose(),this.wheelHost.removeEventListener(`wheel`,this.onWheel),this.mainMenu?.dispose(),this.track?.dispose(),this.garage?.dispose(),this.opponentFleet?.dispose(),this.effects?.dispose(),this.audio?.dispose(),this.car.dispose(),window.removeEventListener(`resize`,this.onResize),window.removeEventListener(`keydown`,this.onKey),document.removeEventListener(`visibilitychange`,this.onVisibility),window.removeEventListener(`blur`,this.onBlur),this.renderer.domElement.removeEventListener(`webglcontextlost`,this.onContextLost);let e=new Set,t=new Set,n=new Set;this.scene.traverse(r=>{if(r.shadow?.dispose(),r.geometry&&e.add(r.geometry),r.material)for(let e of[r.material].flat())t.add(e),e.map&&n.add(e.map)}),e.forEach(e=>e.dispose()),t.forEach(e=>e.dispose()),n.forEach(e=>e.dispose()),this.presentation?.dispose(),this.renderer.dispose(),this.renderer.domElement.remove()}},c5=[[`distance`,`Khoảng cách camera`,`Tỷ lệ theo kích thước của từng xe`],[`height`,`Độ cao camera`,`Áp dụng cho các góc nhìn phía sau`],[`angle`,`Góc nghiêng camera`,`Hướng xuống mặt đường`],[`fov`,`Field of View`,`Góc nhìn cơ bản, tốc độ chỉ tăng nhẹ`],[`smoothness`,`Độ mượt bám xe`,`Thấp: nhanh nhạy · Cao: mềm mại`]],l5=(e,t)=>e===`angle`||e===`fov`?t+`°`:Math.round(t*100)+`%`;function u5(e=Tx){return`<fieldset class="camera-settings"><legend>CAMERA ĐUA XE</legend><label class="camera-mode-setting"><span>Góc nhìn</span><select data-camera="mode">${wx.map(t=>`<option value="${t.id}" ${t.id===e.mode?`selected`:``}>${t.name} · ${t.label}</option>`).join(``)}</select></label>${c5.map(([t,n,r])=>{let[i,a,o]=Ex[t];return`<label class="camera-range"><span>${n}<small>${r}</small></span><output data-camera-output="${t}">${l5(t,e[t])}</output><input type="range" data-camera="${t}" aria-label="${n}" min="${i}" max="${a}" step="${o}" value="${e[t]}"></label>`}).join(``)}<p class="camera-hint">C: chuyển 5 góc nhìn · Cuộn chuột: gần/xa trong Chase. Thay đổi được xem trước và lưu ngay trên trình duyệt.</p><button class="secondary-button" data-action="camera-reset">Khôi phục camera mặc định</button></fieldset>`}function d5(e,t){for(let n of e.querySelectorAll(`[data-camera]`))n.value=t[n.dataset.camera];for(let n of e.querySelectorAll(`[data-camera-output]`))n.textContent=l5(n.dataset.cameraOutput,t[n.dataset.cameraOutput])}function f5(e,t){let n=Cb(e);return n.enabled&&n.intensity>0&&n.type!==`clear`?Sb[n.type].name.toLocaleUpperCase(`vi-VN`):t.weather}var p5={name:`hoanganh-racing`,version:`0.0.0`,private:!0,type:`module`,scripts:{"prepare:models":`node scripts/compress-models.mjs`,predev:`npm run prepare:models`,prebuild:`npm run prepare:models`,dev:`vite`,build:`vite build`,preview:`vite preview`,test:`node --import ./tests/helpers/load-models.js --test`},devDependencies:{"@vitejs/devtools":`^0.9.2`,"@vitejs/devtools-rolldown":`^0.9.2`,"@vitejs/devtools-vite":`^0.9.2`,vite:`^8.4.5`},dependencies:{three:`^0.188.0`}},m5=`<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 12h15m-6-6 6 6-6 6" stroke="currentColor" stroke-width="1.6"/></svg>`,h5={quick:`<path d="M6 21V4m0 1c4-4 8 4 12 0v9c-4 4-8-4-12 0"/>`,championship:`<path d="M7 4h10v5c0 5-2 7-5 7s-5-2-5-7V4ZM7 6H3v3c0 3 2 4 5 4m9-7h4v3c0 3-2 4-5 4M12 16v5m-4 0h8"/>`,trial:`<circle cx="12" cy="14" r="8"/><path d="M12 9v5l3 2M9 2h6m-3 0v4m7 1 2-2"/>`},g5=()=>`<span class="main-menu-brand-symbol" aria-hidden="true"></span><span class="main-menu-wordmark">HOÀNG ANH<small>GAMES</small></span>`,_5=e=>new Intl.NumberFormat(`vi-VN`).format(e);function v5(e,t,n=!1,{version:r=p5.version,year:i=new Date().getFullYear()}={}){let a=Cy(t),o=xy.indexOf(a)+1,s=e.championship;return`<section class="main-menu" aria-label="Menu chính HOÀNG ANH RACING">
    <header class="main-menu-header">
      <button class="main-menu-brand" data-action="home" aria-label="HOÀNG ANH GAMES — trang chủ">${g5()}</button>
      <nav class="main-menu-nav" aria-label="Điều hướng Main Menu"><button class="is-current" data-action="home" aria-current="page">TRANG CHỦ</button><button data-action="menu-garage">GARAGE</button><button data-action="track">TRACKS</button></nav>
      <button class="main-menu-settings" data-action="settings" aria-label="Cài đặt Main Menu"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m9 3-1 3-3 1-2 4 2 3 1 4 4 1 3 2 4-2 3-3-1-4 1-4-3-1-3-3Zm3 6a3 3 0 1 0 0 6 3 3 0 0 0 0-6" stroke="currentColor" stroke-width="1.5"/></svg><span>SETTINGS</span></button>
    </header>
    <div class="main-menu-hero">
      <div class="main-menu-backtype" aria-hidden="true">RACING</div>
      <figure class="main-menu-car" aria-label="Trình diễn ${a.brand} ${a.name}">
        <div id="main-menu-stage" class="main-menu-stage" aria-label="Siêu xe ${a.name} trong không gian 3D"><span class="main-menu-loading">ĐANG CHUẨN BỊ SIÊU XE<span></span></span></div>
        <figcaption class="main-menu-car-caption"><span class="main-menu-car-index">0${o}<small>/ 05</small></span><div><span>${a.brand.toUpperCase()} / ${a.country.toUpperCase()}</span><strong>${a.name}</strong></div><span class="main-menu-car-label">SIÊU XE ĐANG CHỌN</span></figcaption>
      </figure>
      <div class="main-menu-copy">
        <div class="main-menu-kicker"><span></span> PURE ARCADE. REAL RACING.</div>
        <h2 class="main-menu-title"><span>HOÀNG ANH</span><em>RACING<span class="main-menu-dot">.</span></em></h2>
        <p class="main-menu-description">Chạm giới hạn.<br>Làm chủ mọi đường đua.</p>
        <div class="main-menu-actions"><button class="main-menu-play" autofocus data-action="mode-select" data-mode="quick"><span>PLAY NOW<small>BẮT ĐẦU CUỘC ĐUA</small></span>${m5}</button><div class="main-menu-secondary"><button data-action="menu-garage"><span>GARAGE<small>Chọn siêu xe</small></span>${m5}</button><button data-action="track"><span>TRACKS<small>Khám phá đường đua</small></span>${m5}</button></div></div>
        ${n?`<button class="main-menu-resume" data-action="resume">TIẾP TỤC CUỘC ĐUA ĐANG DỞ `+m5+`</button>`:``}
        ${s?`<button class="main-menu-cup" data-action="championship-resume"><span>WORLD TOUR <b>${s.complete?`ĐÃ HOÀN THÀNH`:`CHẶNG ${s.index+1} / 5`}</b><small>${s.rounds.length} chặng đã ghi điểm · ${s.complete?`Xem cúp & tổng điểm`:`Tiếp tục giải đấu`}</small></span>${m5}</button>`:``}
        <div class="main-menu-profile" aria-label="Thành tích trên máy"><div><b>${_5(e.stats.races)}</b><span>LƯỢT ĐUA</span></div><div><b>${_5(e.stats.wins)}</b><span>CHIẾN THẮNG</span></div><div><b>${_5(e.stats.cups)}</b><span>CÚP VÔ ĐỊCH</span></div></div>
      </div>
      <div class="main-menu-coordinate" aria-hidden="true"><span>HOÀNG ANH MOTORSPORT</span><b>05 CARS / 05 TRACKS</b></div>
    </div>
    <section class="main-menu-modes" aria-label="Chế độ đua"><div class="main-menu-mode-heading"><span>CHỌN THỬ THÁCH</span><small>YOUR NEXT RACE</small></div>${Object.entries(E4).map(([e,t],n)=>`<button class="main-menu-mode" data-action="mode-select" data-mode="${e}"><span class="main-menu-mode-number">0${n+1}</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" aria-hidden="true">${h5[e]}</svg><span class="main-menu-mode-copy"><small>${t.tag}</small><strong>${t.name}</strong><span>${t.description}</span></span>${m5}</button>`).join(``)}</section>
    <footer class="main-menu-footer"><div class="main-menu-copyright"><strong>HOÀNG ANH GAMES</strong><span>© ${i} · All rights reserved.</span><span class="main-menu-version">v${r}</span></div><div class="main-menu-utilities"><details class="main-menu-records"><summary>KỶ LỤC VÒNG <span>↗</span></summary><section class="main-menu-record-panel" aria-label="Kỷ lục Time Trial"><header><b>TIME TRIAL / KỶ LỤC VÒNG</b><span>Lưu trên trình duyệt này</span></header><div>${w4.map((t,n)=>`<div><span>0${n+1} / ${t.name}</span><strong>${e.trialLaps[t.id]?b6(e.trialLaps[t.id].time):`— — : — —`}</strong></div>`).join(``)}</div></section></details><button data-action="help">HƯỚNG DẪN</button><span class="main-menu-input-hint">WASD / MŨI TÊN</span></div></footer>
    <p class="main-menu-save-warning" data-save-warning ${e.saveFailed?``:`hidden`}>Không thể lưu vào trình duyệt. Thành tích được giữ trong phiên chơi này.</p>
  </section>`}var y5=[`BẠN`,`Minh Khang`,`Bảo Long`,`Ngọc Anh`,`Gia Huy`,`Tuấn Kiệt`,`Quang Minh`,`Khánh Linh`],b5=e=>y5[e===`player`?0:Number(e.slice(3))]||`Tay đua`,x5=e=>e.toFixed(1).replace(`.`,`,`);function S5(e=`aventador`){let t=t6(e);return[{id:`speed`,label:`TỐC ĐỘ TỐI ĐA`,value:(t.topSpeedQualifier??``)+t.topSpeedKph,unit:`km/h`,hint:`Theo công bố của hãng`},{id:`acceleration`,label:`TĂNG TỐC 0–100`,value:x5(t.zeroTo100),unit:`giây`,hint:`0–100 km/h`},{id:`power`,label:`CÔNG SUẤT`,value:t.powerPS,unit:`PS`,hint:e===`sf90`?`Tổng hệ thống hybrid`:`Mã lực mét (PS/CV)`},{id:`drive`,label:`DẪN ĐỘNG`,value:t.drive,unit:``,hint:t.drive===`AWD`?`Dẫn động bốn bánh`:`Dẫn động cầu sau`}]}var C5=e=>S5(e).map(e=>`<div><span>${e.label}</span><strong data-garage-stat="${e.id}">${e.value}<small>${e.unit}</small></strong><em>${e.hint}</em></div>`).join(``);function w5(e){let t=t6(e);return`${t.variant} · <a href="${t.source}" target="_blank" rel="noopener">Nguồn thông số ↗</a><br>Nitro arcade: ${Math.round(t.physics.boostSpeed*3.6)} km/h · Phanh/lái: arcade.${t.topSpeedQualifier?`<br>Hãng: >350 km/h · Giới hạn game: 350 km/h.`:``}`}var T5=e=>`#${e.toString(16).padStart(6,`0`)}`;function E5(e,t,n,r=`original`,i=`original`){let a=Cy(t),o=xy.findIndex(e=>e.id===a.id)+1,s=t===n&&r===i;e.style.setProperty(`--car-color`,T5(a.color)),e.querySelector(`.garage-stat-grid`).innerHTML=C5(a.id),e.querySelector(`.garage-stat-note`).innerHTML=w5(a.id);let c=(t,n)=>{e.querySelector(t).textContent=n};c(`#garage-brand`,a.brand.toLocaleUpperCase(`vi-VN`)),c(`#garage-country`,a.country.toLocaleUpperCase(`vi-VN`)),c(`#garage-name`,a.name),c(`#garage-stage-name`,a.name),c(`#garage-stage-index`,`0${o} / 05 · ${a.brand.toLocaleUpperCase(`vi-VN`)}`),c(`#garage-description`,a.description),c(`#garage-character`,a.character),c(`#garage-length`,a.length.toFixed(2).replace(`.`,`,`)+` m`),c(`#garage-width`,a.width.toFixed(2).replace(`.`,`,`)+` m`),c(`#garage-color-name`,r===`original`?a.colorName:Cx(r).name),c(`#garage-select-label`,s?`ĐANG SỬ DỤNG`:`SELECT THIS CAR`),c(`#garage-equipped-status`,s?`ĐÃ CHỌN · SẴN SÀNG LĂN BÁNH`:`XEM TRƯỚC · CHƯA LƯU LỰA CHỌN`),e.querySelector(`[data-action="garage-equip"]`).setAttribute(`aria-pressed`,String(s)),e.querySelectorAll(`[data-car]`).forEach(e=>{e.setAttribute(`aria-pressed`,String(e.dataset.car===t)),e.querySelector(`.equipped-tag`).hidden=e.dataset.car!==n}),e.querySelectorAll(`[data-color]`).forEach(e=>e.setAttribute(`aria-pressed`,String(e.dataset.color===r))),e.dataset.garageCar!==t&&(e.classList.remove(`garage-switching`),e.offsetWidth,e.classList.add(`garage-switching`),e.dataset.garageCar=t,e7(e),e.querySelectorAll(`[data-view]`).forEach(e=>e.setAttribute(`aria-pressed`,String(e.dataset.view===`three-quarter`))))}function e7(e,t=!0){let n=e.querySelector(`.garage-cars`),r=n?.querySelector(`[aria-pressed="true"]`);if(!r||n.scrollWidth<=n.clientWidth)return;let i=n.scrollLeft+r.getBoundingClientRect().left-n.getBoundingClientRect().left-(n.clientWidth-r.clientWidth)/2;n.scrollTo({left:i,behavior:t&&!globalThis.matchMedia?.(`(prefers-reduced-motion: reduce)`)?.matches?`smooth`:`auto`})}function t7(e={}){let t=e.arcade?t3(e):{...s6(e),laps:e.laps||3,mode:e.mode||`quick`},n=t.mode===`trial`;return`<div class="race-setup" id="race-setup" data-mode="`+t.mode+`" aria-label="Thiết lập cuộc đua"><div><b>`+E4[t.mode].name+`</b><small>`+(n?`Đua một mình · Kỷ lục vòng riêng từng đường`:t.mode===`championship`?`5 chặng liên tiếp · Tích điểm và nhận cúp`:`Chọn đối thủ, số vòng và bắt đầu`)+`</small></div><label>SỐ VÒNG ĐUA<select id="race-laps" data-race-option>`+Array.from({length:9},(e,n)=>`<option value="`+(n+1)+`" `+(t.laps===n+1?`selected`:``)+`>`+(n+1)+` vòng</option>`).join(``)+`</select></label><label>SỐ XE ĐỐI THỦ<select id="race-opponents" data-race-option `+(n?`disabled`:``)+`>`+(n?`<option value="0">0 · Đua một mình</option>`:Array.from({length:e.arcade?7:8},(n,r)=>{let i=r+ +!!e.arcade;return`<option value="`+i+`" `+(t.opponents===i?`selected`:``)+`>`+i+` AI · `+(i+1)+` xe</option>`}).join(``))+`</select></label><label>ĐỘ KHÓ AI<select id="race-difficulty" data-race-option `+(n?`disabled`:``)+`>`+Object.entries(o6).map(([e,n])=>`<option value="`+e+`" `+(t.difficulty===e?`selected`:``)+`>`+n.label+`</option>`).join(``)+`</select></label></div>`}var n7=new Map;function r7(e){if(n7.has(e))return n7.get(e);let t=u3(e),n=t.samples,r=n.map(e=>e.x),i=n.map(e=>e.z),a=Math.min(...r),o=Math.max(...r),s=Math.min(...i),c=Math.max(...i),l=Math.min(430/(o-a),220/(c-s)),u=e=>[260+(e.x-(a+o)/2)*l,145+(e.z-(s+c)/2)*l],d=n.map(u),f=u(t.frame(0).position),p=u(t.frame(.055).position),m=u(t.frame(.06).position),h={id:t.definition.id,length:t.length,width:t.width,points:d,start:f,checkpoints:t.checkpoints.map(e=>u(t.frame(e).position)),direction:p,angle:Math.atan2(m[1]-p[1],m[0]-p[0])*180/Math.PI,path:d.map((e,t)=>(t?`L`:`M`)+e.map(e=>e.toFixed(2)).join(` `)).join(` `)+` Z`};return n7.set(e,h),h}function i7(e){let t=r7(e);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 290" role="img" aria-label="Bản đồ đường đua, điểm START màu cam, mũi tên chỉ hướng đua và `+t.checkpoints.length+` checkpoint"><path d="`+t.path+`" fill="none" stroke="#303a40" stroke-width="14" stroke-linejoin="round"/><path d="`+t.path+`" fill="none" stroke="#d7dfe0" stroke-width="4" stroke-linejoin="round"/>`+t.checkpoints.map((e,t)=>`<circle data-checkpoint="`+(t+1)+`" cx="`+e[0].toFixed(2)+`" cy="`+e[1].toFixed(2)+`" r="5" fill="#101416" stroke="#929da3" stroke-width="2"/>`).join(``)+`<g transform="translate(`+t.direction.map(e=>e.toFixed(2)).join(` `)+`) rotate(`+t.angle.toFixed(2)+`)"><path d="M-8-7 5 0-8 7" fill="none" stroke="#ff6338" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></g><circle cx="`+t.start[0].toFixed(2)+`" cy="`+t.start[1].toFixed(2)+`" r="7" fill="#ff6338" stroke="#101416" stroke-width="3"/><text x="`+(t.start[0]+13).toFixed(2)+`" y="`+(t.start[1]+5).toFixed(2)+`" fill="#ff6338" font-size="13" font-family="Arial" font-weight="700">START</text></svg>`}var a7=e=>`data:image/svg+xml,`+encodeURIComponent(i7(e)),o7=e=>(r7(e).length/1e3).toFixed(2).replace(`.`,`,`)+` km`;function s7(e,t={},n={}){let r=T4(e),i=t3(n),a=Cy(n.carId),o=w4.indexOf(r)+1,s=r7(r.id),c=!!t[r.id];return`<section class="track-picker" data-selected-track="${r.id}" aria-label="Lựa chọn đường đua">
    <header class="track-picker-header"><button class="track-studio" data-action="home" aria-label="HOÀNG ANH GAMES — Menu chính"><img src="/ha-games.svg" alt=""/><span>HOÀNG ANH<small>GAMES</small></span></button><div class="track-tour-heading"><span>WORLD TOUR</span><b>CHỌN ĐƯỜNG ĐUA</b></div><div class="track-header-actions"><button data-action="menu-garage">GARAGE <span>↗</span></button><button data-action="home">← <span>MENU CHÍNH</span></button></div></header>
    <div class="track-picker-body">
      <div class="track-picker-heading"><div><span class="track-section-kicker">YOUR NEXT DESTINATION</span><h2>Chinh phục từng giới hạn<span>.</span></h2></div><span class="track-mode-label">${E4[i.mode].name} <b>05 ĐƯỜNG ĐUA</b></span></div>
      <div class="track-workspace">
        <article class="track-feature" aria-label="Đường đua đang chọn">
          <figure class="track-feature-visual" data-preview-ready="${c}"><img id="track-feature-image" src="${t[r.id]||a7(r.id)}" alt="${c?`Toàn cảnh 3D`:`Sơ đồ tuyến`} ${r.name}"><span id="track-preview-label" class="track-preview-label">${c?`CẢNH QUAN 3D TRONG GAME`:`SƠ ĐỒ TUYẾN · ĐANG CHUẨN BỊ CẢNH 3D`}</span><span class="track-feature-number" aria-hidden="true">0${o}<small>/ 05</small></span></figure>
          <div class="track-feature-caption"><div><span class="track-theme">${r.title}</span><h3 aria-live="polite">${r.name}<span>.</span></h3><p>${r.description}</p></div><span class="track-weather"><b>${r.temperature}</b><span>${r.weather}</span></span></div>
          <div class="track-terrain"><span>ĐỊA HÌNH <b>${r.tags}</b></span>${i.mode===`championship`?`<details class="track-tour-route"><summary>05 CHẶNG · LỘ TRÌNH ↗</summary><ol>${i3(r.id).map(e=>`<li>`+T4(e).name+`</li>`).join(``)}</ol></details>`:`<span>ĐƯỜNG ĐUA KHÉP KÍN</span>`}</div>
        </article>
        <aside class="track-intel" aria-label="Bản đồ và cấu hình cuộc đua"><section class="track-map-panel"><header><span>TRACK LAYOUT</span><small>0${o} / WORLD TOUR</small></header><div class="track-layout-map" data-map-track="${r.id}">${i7(r.id)}</div><div class="track-map-legend"><span><i></i> XUẤT PHÁT / HƯỚNG ĐUA</span><span><i></i> CHECKPOINT</span></div></section>
          <dl class="track-facts"><div><dt>CHIỀU DÀI</dt><dd>${o7(r.id)}</dd></div><div><dt>ĐỘ KHÓ TUYẾN</dt><dd><span class="track-difficulty-dots" aria-hidden="true">${`●`.repeat(r.level)}${`○`.repeat(3-r.level)}</span> ${r.difficulty}</dd></div><div><dt>CHECKPOINT</dt><dd>${String(s.checkpoints.length).padStart(2,`0`)} <small>/ VÒNG</small></dd></div></dl>
          ${t7({...i,arcade:!0})}
        </aside>
      </div>
      <section class="track-collection" aria-label="Danh sách 5 đường đua"><div class="track-collection-heading"><span>CHỌN CHẶNG ĐUA</span><small>01 — 05</small></div><div class="track-grid">${w4.map((e,n)=>`<button class="track-option" data-action="track-preview" data-track="${e.id}" aria-label="${e.name}, ${e.title}, ${e.difficulty}" aria-pressed="${e.id===r.id}"><div class="track-thumb"><img data-preview="${e.id}" src="${t[e.id]||a7(e.id)}" alt="" loading="eager"><span class="track-option-index">0${n+1}</span><span class="track-selected-mark" aria-hidden="true">✓</span></div><div class="track-option-copy"><strong>${e.name}</strong><span>${e.title}</span></div></button>`).join(``)}</div></section>
    </div>
    <footer class="track-picker-footer"><div class="track-ready-car"><span>SIÊU XE ĐANG CHỌN</span><strong>${a.brand} <b>${a.name}</b></strong></div><div class="track-start-summary"><b id="setup-laps-label">${i.laps} vòng · ${s.checkpoints.length} checkpoint / vòng</b><span id="setup-rivals-label">${c7(i)}</span></div><div class="track-start-action"><p id="track-setup-error" role="alert" hidden></p><button class="track-start-button" data-action="track-equip" data-track="${r.id}"><span>${i.mode===`championship`?`START WORLD TOUR`:`START RACE`}<small>${i.mode===`championship`?`BẮT ĐẦU GIẢI ĐẤU`:`BẮT ĐẦU CUỘC ĐUA`}</small></span><span aria-hidden="true">→</span></button></div></footer>
  </section>`}function c7(e){return e.mode===`trial`?`TIME TRIAL · Đua một mình`:e.opponents+1+` xe · AI `+e.difficulty.toUpperCase()}var l7={flag:`M4 21V4m0 1c4-4 8 4 12 0v9c-4 4-8-4-12 0`,wheel:`M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM4 10h16M12 13v8m-3-8 3-3 3 3`,car:`m4 10 2-5h12l2 5M3 10h18v8H3zm2 8v3m14-3v3M6 14h2m8 0h2`,help:`M9 8a3 3 0 0 1 6 0c0 3-3 2-3 5m0 3v1M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20`,settings:`m9 3-1 3-3 1-2 4 2 3 1 4 4 1 3 2 4-2 3-3-1-4 1-4-3-1-3-3Zm3 6a3 3 0 1 0 0 6 3 3 0 0 0 0-6`,expand:`M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5`,arrow:`M5 12h14m-6-6 6 6-6 6`,pause:`M8 5v14m8-14v14`,reset:`M4 10a8 8 0 1 1 1 8M4 4v6h6`,sun:`M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8m0-6v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2`,bolt:`m13 2-9 12h7l-1 8 10-13h-7z`,camera:`M3 7h5l2-3h4l2 3h5v13H3zM12 10a3 3 0 1 0 0 6 3 3 0 0 0 0-6`,close:`m6 6 12 12M6 18 18 6`},u7=e=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${l7[e]}"/></svg>`,d7=function(e){e.innerHTML=`
    <header class="header">
      <button class="brand" data-action="home" aria-label="Hoàng Anh Games — menu chính"><img class="games-symbol" src="/ha-games.svg" alt=""/><span>HOÀNG ANH<small>GAMES</small></span></button>
      <nav aria-label="Điều hướng chính"><button class="nav-item" data-action="home" aria-label="Menu chính">${u7(`wheel`)}<span>MENU</span></button><button class="nav-item active" data-action="track" aria-label="Đường đua">${u7(`flag`)}<span>ĐƯỜNG ĐUA</span></button><button class="nav-item" data-action="garage" aria-label="Gara xe">${u7(`car`)}<span>GARA XE</span></button><button class="nav-item" data-action="help" aria-label="Hướng dẫn">${u7(`help`)}<span>HƯỚNG DẪN</span></button></nav>
      <div class="header-actions"><span class="online"><i></i> SẴN SÀNG LĂN BÁNH</span><button class="icon-button" data-action="settings" title="Cài đặt" aria-label="Cài đặt">${u7(`settings`)}</button></div>
    </header>
    <main class="race-shell">
      <div id="viewport" aria-label="Môi trường đua xe 3D"></div><div class="vignette"></div>
      <section class="track-title"><div class="eyebrow"><span class="orange-line"></span> <span id="track-region">WORLD TOUR · ĐƯỜNG ĐUA 01</span></div><h1><span id="track-name">COASTAL HIGHWAY</span><span class="title-dot">.</span></h1><div class="track-meta"><span>${u7(`flag`)} <span id="race-format">Đua 8 xe</span></span><b>·</b><span id="track-length">1,5 km</span><b>·</b><span id="race-laps-meta">${v6.soVong} vòng đua</span></div></section>
      <div class="weather" id="track-weather">${u7(`sun`)}<div>TRỜI QUANG<small>Điều kiện lý tưởng</small></div><span class="weather-temp">24°</span></div>
      <section class="race-stats" aria-label="Thông số lượt đua"><div class="lap-stat"><span class="label">VÒNG ĐUA</span><div><strong id="lap">01</strong><span> / <span id="lap-total">${String(v6.soVong).padStart(2,`0`)}</span></span></div></div><div><span class="label">THỜI GIAN</span><strong class="timer" id="time">00:00.00</strong></div><div class="best-stat"><span class="label">${u7(`flag`)} KỶ LỤC CỦA BẠN</span><strong class="best-time" id="best">--:--.--</strong></div></section>
      <section class="race-leaderboard" aria-label="Bảng xếp hạng trực tiếp"><div class="standings-heading"><span class="standings-title">THỨ HẠNG TRỰC TIẾP</span><button class="mobile-standings-toggle" data-hud-toggle="standings" aria-label="Mở bảng xếp hạng" aria-expanded="false" aria-controls="race-standings">HẠNG <span aria-hidden="true">⌄</span></button><strong id="race-position" class="race-position">7 <small>/ 8</small></strong></div><ol id="race-standings"></ol></section><section class="lap-timing" aria-label="Thời gian vòng"><div><span>VÒNG HIỆN TẠI</span><b id="current-lap-time">00:00.00</b></div><div><span>VÒNG NHANH NHẤT</span><b id="fastest-lap-time">—</b></div><div id="trial-record-block" hidden><span>KỶ LỤC ĐƯỜNG</span><b id="lap-record-time">—</b></div></section><div class="view-label"><i></i> <span id="camera-view-name">CHASE CLOSE</span> <span id="camera-view-shortcut">C</span></div>
      <section class="map-card"><div class="map-heading"><span>${u7(`flag`)} SƠ ĐỒ ĐƯỜNG ĐUA</span><span class="map-north">B ↑</span></div><canvas id="minimap" width="440" height="300" aria-label="Sơ đồ đường đua và vị trí xe"></canvas><div class="checkpoint-status" id="checkpoint-status">CHECKPOINT 00 / 05</div><div class="map-footer"><span><i></i> Vị trí của bạn</span><span id="distance">0 / 0 m</span></div></section>
      <section class="launch-panel" id="launch-panel"><div class="eyebrow">ĐƯỜNG ĐUA LÀ CỦA BẠN</div><h2>Sẵn sàng bứt phá?</h2><p id="race-launch-meta" class="race-launch-meta">8 xe · AI Normal · 3 vòng đua</p><button class="primary-button" data-action="start">BẮT ĐẦU ĐUA ${u7(`arrow`)}</button><span class="enter-hint">hoặc nhấn <kbd>Enter</kbd></span></section>
      <div class="driving-message" id="driving-message" role="status"></div>
      <section class="speed-cluster" aria-label="Đồng hồ tốc độ"><svg class="speed-arc" viewBox="0 0 260 190"><path class="arc-base" d="M29 164a111 111 0 1 1 202 0"/><path id="speed-arc-fill" class="arc-fill" d="M29 164a111 111 0 1 1 202 0" pathLength="100"/><g class="gauge-labels"><text x="27" y="182">0</text><text x="20" y="93">110</text><text x="117" y="35">220</text><text x="219" y="93">330</text><text x="218" y="182">440</text></g></svg><div class="speed-number"><span id="speed">000</span><small>KM/H</small></div><div class="gear"><span id="gear">N</span><small id="selected-car-name">AVENTADOR SVJ</small></div><div class="nitro-heading"><span>${u7(`bolt`)} NITRO</span><button type="button" class="nitro-activate" data-drive="ShiftLeft" aria-label="Kích hoạt Nitro" aria-disabled="true"><kbd>SHIFT</kbd> <b id="nitro-number">0 / 3</b><small id="nitro-time"></small></button></div><div class="nitro-track"><div id="nitro-fill"></div></div></section>
      <div class="start-burst"></div><div class="countdown" id="countdown" aria-live="polite" hidden><div class="start-lights" aria-hidden="true"><i></i><i></i><i></i></div><span class="count-number"></span></div>
      <div class="scene-credit"><span class="live-dot"></span> TRẢI NGHIỆM 3D TRỰC TIẾP <span class="credit-divider">/</span> <span id="quality-label">ĐỒ HỌA CAO</span></div>
      <div class="scene-tools"><button class="icon-button sound-button" data-action="sound" id="sound-button" aria-label="Bật hoặc tắt âm thanh động cơ" aria-pressed="true" title="Âm thanh động cơ">🔊</button><button class="icon-button" data-action="camera" title="Đổi camera (C)" aria-label="Chuyển góc nhìn camera">${u7(`camera`)}</button><button class="icon-button" data-action="fullscreen" title="Toàn màn hình" aria-label="Toàn màn hình">${u7(`expand`)}</button></div>
      <div class="mobile-race-tools"><button class="icon-button" data-action="home" aria-label="Menu chính">${u7(`wheel`)}</button><button class="icon-button" data-action="pause" aria-label="Tạm dừng cuộc đua">${u7(`pause`)}</button></div>
      <div class="touch-controls" aria-label="Điều khiển cảm ứng"><button data-drive="KeyA" aria-label="Lái trái">←</button><button data-drive="KeyD" aria-label="Lái phải">→</button><button data-drive="ShiftLeft" aria-label="Nitro" aria-disabled="true">${u7(`bolt`)}<small id="touch-nitro-count">0 / 3</small></button><button data-drive="KeyS" aria-label="Phanh">PHANH</button><button data-drive="KeyW" aria-label="Tăng tốc">GA ↑</button></div>
    </main>
    <footer class="control-bar"><div class="control-caption">${u7(`wheel`)} LÀM CHỦ TỐC ĐỘ</div><div class="keyboard-controls"><span><kbd>W</kbd><kbd>↑</kbd> Tăng tốc</span><span><kbd>S</kbd><kbd>↓</kbd> Phanh</span><span><kbd>A</kbd><kbd>D</kbd> Lái xe</span><span><kbd>SHIFT</kbd> Nitro</span></div><div class="footer-actions"><button data-action="results" id="results-button" hidden>Kết quả</button><button data-action="restart" title="Chơi lại (R)">${u7(`reset`)}<span>Chơi lại</span><kbd>R</kbd></button><button data-action="pause" id="pause-button" title="Tạm dừng (Esc)">${u7(`pause`)}<span>Tạm dừng</span><kbd>ESC</kbd></button></div></footer>
    <div class="scene-fade" aria-hidden="true"></div><dialog id="modal"><div class="modal-top"><span class="eyebrow">HOÀNG ANH RACING</span><button class="icon-button" data-action="close" aria-label="Đóng">${u7(`close`)}</button></div><div id="modal-content"></div></dialog>`;let t=t=>e.querySelector(t),n=Object.fromEntries([`lap`,`time`,`best`,`speed`,`gear`,`nitro-fill`,`nitro-number`,`speed-arc-fill`,`distance`,`driving-message`,`countdown`].map(e=>[e,t(`#${e}`)])),r=t(`#modal`),i=t(`#modal-content`),a=()=>{},o=()=>{},s,c,l,u=``,d=null,f=``,p=``,m=t=>{let n=t.target.closest(`[data-hud-toggle]`);if(n){let t=e.classList.toggle(`standings-expanded`);n.setAttribute(`aria-expanded`,String(t)),n.setAttribute(`aria-label`,t?`Thu gọn bảng xếp hạng`:`Mở bảng xếp hạng`);return}let r=t.target.closest(`[data-action]`);r&&(a(r.dataset.action,r),r.blur())};e.addEventListener(`click`,m);let h=e=>{e.target.matches(`[data-race-option]`)&&a(`race-config`,e.target),e.target.matches(`[data-camera="mode"]`)&&a(`camera-config`,e.target)},g=e=>{e.target.matches(`input[data-camera]`)&&a(`camera-config`,e.target)};e.addEventListener(`input`,g),e.addEventListener(`change`,h);let _=()=>o();r.addEventListener(`close`,_);let v=()=>{r.scrollTop=0,i.classList.remove(`screen-enter`),i.offsetWidth,i.classList.add(`screen-enter`)},y=n=>{e.classList.remove(`standings-expanded`),t(`.mobile-standings-toggle`).setAttribute(`aria-expanded`,`false`),t(`.mobile-standings-toggle`).setAttribute(`aria-label`,`Mở bảng xếp hạng`),r.classList.remove(`garage-dialog`,`results-dialog`,`track-dialog`,`home-dialog`,`championship-dialog`),r.dataset.type=n},b=t(`#minimap`),x=b.getContext(`2d`);function S(e=0,t=0,n=0){if(!c)return;x.clearRect(0,0,b.width,b.height),x.beginPath(),c.forEach(([e,t],n)=>n?x.lineTo(e,t):x.moveTo(e,t)),x.closePath(),x.strokeStyle=`#445350`,x.lineWidth=15,x.lineJoin=`round`,x.stroke(),x.strokeStyle=`#a6b2aa`,x.lineWidth=6,x.stroke();let r=c[0];if(x.fillStyle=`#ecf0e9`,x.fillRect(r[0]-7,r[1]-4,14,8),s.checkpoints.forEach((e,t)=>{let[r,i]=l(s.frame(e).position);x.beginPath(),x.arc(r,i,t===n?7:5,0,Math.PI*2),x.fillStyle=t<n?`#6de4bd`:t===n?`#66e3ed`:`#c0ced4`,x.fill(),x.strokeStyle=`#20333d`,x.lineWidth=2,x.stroke()}),d){for(let e of d.racers)if(!e.isPlayer&&!e.dnf){let[t,n]=l(s.frame(e.progress,e.offset).position);x.beginPath(),x.arc(t,n,4.5,0,Math.PI*2),x.fillStyle=`#`+e.paint.toString(16).padStart(6,`0`),x.fill(),x.strokeStyle=`#10262e`,x.lineWidth=1.5,x.stroke()}}let[i,a]=l(s.frame(e,t).position);x.beginPath(),x.arc(i,a,14,0,Math.PI*2),x.fillStyle=`#ff6b3328`,x.fill(),x.beginPath(),x.arc(i,a,6,0,Math.PI*2),x.fillStyle=`#ff6b33`,x.fill(),x.strokeStyle=`#fff`,x.lineWidth=2,x.stroke()}return{viewport:t(`#viewport`),onAction(e){a=e},onClose(e){o=e},setTrack(e){s=e,t(`#track-name`).textContent=s.definition.name,t(`#track-region`).textContent=`WORLD TOUR · `+s.definition.title.toLocaleUpperCase(`vi-VN`),t(`#track-weather>div`).innerHTML=f5(s.weather?.settings,s.definition)+`<small>`+s.definition.difficulty+` · `+s.width+` m mặt đường</small>`,t(`.weather-temp`).textContent=s.definition.temperature;let n=s.samples.map(e=>e.x),r=s.samples.map(e=>e.z),i=Math.min(...n),a=Math.max(...n),o=Math.min(...r),u=Math.max(...r),d=Math.min(350/(a-i),230/(u-o));l=e=>[220+(e.x-(i+a)/2)*d,150+(e.z-(o+u)/2)*d],c=s.samples.map(l),t(`#track-length`).textContent=`${(s.length/1e3).toFixed(2).replace(`.`,`,`)} km`,S()},update(r){n.lap.textContent=String(Math.min(r.lap,d?.laps||v6.soVong)).padStart(2,`0`),n.time.textContent=b6(r.time),t(`#current-lap-time`).textContent=b6(Math.max(0,r.finishTime==null?r.time-(r.lapStartedAt||0):r.lastLap||0)),t(`#fastest-lap-time`).textContent=r.bestLap?b6(r.bestLap):`—`,n.speed.textContent=String(Math.round(r.speed*3.6)).padStart(3,`0`),n.gear.textContent=r.speed<.5?`N`:String(Math.min(6,1+Math.floor(r.speed/14))),n[`nitro-fill`].style.width=`${r.boosting?(r.nitroTime||0)/3*100:(r.nitro||0)/3*100}%`,n[`nitro-number`].textContent=`${r.nitro||0} / 3`,t(`#touch-nitro-count`).textContent=r.boosting?(r.nitroTime||0).toFixed(1)+`s`:(r.nitro||0)+` / 3`,t(`#nitro-time`).textContent=r.boosting?(r.nitroTime||0).toFixed(1)+`s`:``,e.classList.toggle(`nitro-active`,!!r.boosting),e.classList.toggle(`nitro-collected`,r.pickupFlash>0),e.querySelectorAll(`[data-drive="ShiftLeft"]`).forEach(e=>e.setAttribute(`aria-disabled`,String(!r.nitro||r.boosting||r.mode!==`racing`))),n[`speed-arc-fill`].style.strokeDashoffset=100-Math.min(1,r.speed*3.6/440)*100,n.distance.textContent=`${Math.max(0,Math.floor(r.distance%s.length))} / ${Math.round(s.length)} m`;let i=r.contactTimer>0?`VA CHẠM · GIỮ KHOẢNG CÁCH`:r.offroad?`HÃY TRỞ LẠI ĐƯỜNG ĐUA`:r.boosting?`NITRO ĐANG KÍCH HOẠT`:r.mode===`racing`&&r.speed<1?`GIỮ GA / W / ↑ ĐỂ TĂNG TỐC`:``;i!==u&&(n[`driving-message`].textContent=i,u=i),S(r.progress,r.offset,r.checkpoint||0),t(`#checkpoint-status`).textContent=r.missedCheckpoint?`BỎ LỠ CHECKPOINT · VÒNG NÀY KHÔNG TÍNH`:`CHECKPOINT `+String(r.checkpoint||0).padStart(2,`0`)+` / 05 · `+(r.checkpoint===5?`VỀ ĐÍCH`:`TIẾP THEO `+String((r.checkpoint||0)+1).padStart(2,`0`))},setMode(n){n===`countdown`&&(e.classList.remove(`scene-changing`),e.offsetWidth,e.classList.add(`scene-changing`)),t(`#launch-panel`).hidden=n!==`ready`,t(`#results-button`).hidden=n!==`finished`,e.dataset.mode=n,t(`#pause-button span`).textContent=n===`paused`?`Tiếp tục`:`Tạm dừng`,t(`#pause-button`).disabled=[`ready`,`finished`].includes(n)},setBest(e){n.best.textContent=e?b6(e):`--:--.--`},countdown(t){n.countdown.hidden=!t,n.countdown.dataset.phase=t||``,n.countdown.querySelector(`.count-number`).textContent=t||``,e.classList.toggle(`go-burst`,t===`GO!`)},isModalOpen(){return r.open},close(){r.close()},showModal(e,t={}){y(e),r.classList.toggle(`garage-dialog`,e===`garage`),r.classList.toggle(`results-dialog`,e===`finished`),e===`garage`&&(i.innerHTML=`<section class="garage-showroom" aria-label="Showroom siêu xe 3D">
    <header class="garage-header">
      <div class="garage-studio"><img src="/ha-games.svg" alt=""/><span>HOÀNG ANH<small>GAMES</small></span></div>
      <div class="garage-heading"><span>PERFORMANCE DIVISION</span><h2>THE GARAGE<span>.</span></h2></div>
      <button class="garage-back" data-action="close" aria-label="Quay lại từ Garage"><span>←</span> QUAY LẠI</button>
    </header>
    <div class="garage-layout">
      <div class="garage-main">
        <div class="garage-stage">
          <div id="garage-viewport" aria-label="Khu vực trưng bày xe 3D"></div>
          <div class="garage-stage-label"><span class="garage-live"><i></i> LIVE SHOWROOM / 3D</span><strong id="garage-stage-name"></strong><small id="garage-stage-index"></small></div>
          <span class="garage-stage-coordinate" aria-hidden="true">HA / ATELIER<br>EST. FOR SPEED</span>
          <span class="garage-orbit-hint">Kéo để xoay 360° <b>·</b> Cuộn chuột / chụm hai ngón để zoom</span>
        </div>
        <div class="garage-toolbar" aria-label="Góc quan sát xe">
          <div class="garage-views">${[[`three-quarter`,`3/4`],[`front`,`TRƯỚC`],[`side`,`HÔNG`],[`rear`,`SAU`],[`top`,`TRÊN`]].map(([e,t])=>`<button data-action="garage-view" data-view="${e}" aria-label="Góc ${t}" aria-pressed="${e===`three-quarter`}">${t}</button>`).join(``)}</div>
          <div class="garage-motion"><button data-action="garage-rotate" aria-pressed="false">AUTO ROTATE <span>↻</span></button><button data-action="garage-reset">RESET VIEW <span>⤾</span></button><button data-action="garage-wheels" aria-pressed="false">THỬ BÁNH XE</button></div>
        </div>
      </div>
      <aside class="garage-details" aria-label="Thông tin và tùy chỉnh xe">
        <div class="garage-model-heading"><div class="garage-model-kicker"><span id="garage-brand"></span><span id="garage-country"></span></div><h3 id="garage-name" aria-live="polite"></h3><span class="garage-segment">SIÊU XE / ARCADE COLLECTION</span><p id="garage-description"></p><strong id="garage-character"></strong></div>
        <section class="garage-performance" aria-label="Thông số xe theo hãng"><header><span>PERFORMANCE</span><small>THÔNG SỐ HÃNG</small></header><div class="garage-stat-grid">${C5(`aventador`)}</div><p class="garage-stat-note">${w5(`aventador`)}</p><div class="garage-dimensions"><span>DÀI <b id="garage-length"></b></span><span>RỘNG <b id="garage-width"></b></span></div></section>
        <section class="garage-paint" aria-label="Chọn màu sơn thân xe"><div class="garage-section-heading"><span>PAINT FINISH</span><small id="garage-color-name" aria-live="polite"></small></div><div class="swatches garage-swatches">${Sx.map(e=>`<button data-action="garage-color" data-color="${e.id}" aria-label="${e.name}" title="${e.label} · ${e.name}" style="--swatch:${e.color==null?`var(--car-color)`:T5(e.color)}" aria-pressed="false">${e.id===`original`?`<span>↺</span>`:``}</button>`).join(``)}</div><p class="garage-paint-hint">Sơn thân xe · Giữ nguyên kính, carbon và nội thất.</p></section>
        <div class="garage-selection"><span id="garage-equipped-status" role="status"></span><button class="primary-button" data-action="garage-equip"><span id="garage-select-label">SELECT THIS CAR</span><span>→</span></button><span class="garage-selection-note">Chọn xe để lưu mẫu xe và màu sơn trên máy.</span></div>
      </aside>
    </div>
    <section class="garage-collection" aria-label="Chọn mẫu siêu xe"><div class="collection-heading"><span>BỘ SƯU TẬP</span><b>05 <small>SUPERCARS</small></b></div><div class="garage-cars">${xy.map((e,t)=>`<button class="garage-car" data-action="garage-car" data-car="${e.id}" style="--car-color:${T5(e.color)}" aria-label="${e.brand} ${e.name}" aria-pressed="false"><span class="car-index">0${t+1}</span><span class="car-card-copy"><small>${e.brand}</small><strong>${e.name}</strong><em>${e.country}<span class="equipped-tag" hidden> · ĐANG SỬ DỤNG</span></em></span><span class="car-color-dot"></span></button>`).join(``)}</div></section>
  </section>`),e===`help`&&(i.innerHTML=`<h2>Từng khúc cua. Từng giới hạn.</h2><p>Đi qua đủ 5 checkpoint theo thứ tự trong mỗi vòng, hoàn thành số vòng đã chọn và lập kỷ lục riêng cho đường đang chọn.</p><div class="help-list"><div><kbd>W / ↑</kbd><span>Tăng tốc</span></div><div><kbd>S / ↓ / SPACE</kbd><span>Phanh và giảm tốc</span></div><div><kbd>A / D · ← / →</kbd><span>Chuyển hướng trái / phải</span></div><div><kbd>SHIFT</kbd><span>Nhặt tối đa 3 bình · nhấn Shift để dùng 1 bình / 3 giây</span></div><div><kbd>C</kbd><span>Chuyển 5 góc nhìn · cuộn chuột để gần/xa</span></div><div><kbd>ESC / R</kbd><span>Tạm dừng / chơi lại</span></div></div><p class="tip">Mẹo: Quick Race: 1–7 AI. Championship: 5 chặng tích điểm. Time Trial: đua một mình và lưu vòng nhanh nhất. Chọn 1–9 vòng trong menu đường đua. Quan sát minimap, chuyển sang làn trống để vượt. Nhả ga trước khúc cua, giữ xe trên mặt nhựa. Lái ra cỏ sẽ làm xe chậm lại. Giữ ↑/W chỉ tăng ga; dùng ←/→ hoặc A/D để tự đánh lái qua cua.</p><button class="primary-button" data-action="close">ĐÃ HIỂU ${u7(`arrow`)}</button>`),e===`settings`&&(i.innerHTML=`<h2>Theo nhịp máy của bạn.</h2><p>Tùy chỉnh chất lượng cho trải nghiệm mượt mà.</p><label class="setting-row"><span>Chất lượng đồ họa<small>Medium: tiết kiệm · High/Ultra: AO, bóng và LOD xa hơn</small></span><select id="quality">${Object.entries(wy).map(([e,n])=>`<option value="${e}" ${Ty(t.quality)===e?`selected`:``}>${n.name}</option>`).join(``)}</select></label><p class="tip">Chọn Medium nếu máy nóng hoặc chuyển động bị giật. Cài đặt được lưu trên trình duyệt này.</p>${function(e){let t=Cb(e);return`<fieldset class="camera-settings"><legend>THỜI TIẾT · HIỆU ỨNG HÌNH ẢNH</legend><label class="setting-row"><span>Thời tiết<small>Bão cát phù hợp nhất với Desert Canyon</small></span><select id="weather-type" aria-label="Thời tiết">${Object.entries(Sb).map(([e,n])=>`<option value="${e}" ${t.type===e?`selected`:``}>${n.name}</option>`).join(``)}</select></label><label class="setting-row"><span>Cường độ<small>0: tắt hiệu ứng · 100: mạnh nhất</small></span><input id="weather-intensity" aria-label="Cường độ thời tiết" type="range" min="0" max="1" step=".05" value="${t.intensity}"></label><label class="setting-row"><span>Bật hiệu ứng thời tiết</span><input id="weather-enabled" aria-label="Bật hiệu ứng thời tiết" type="checkbox" ${t.enabled?`checked`:``}></label><p class="tip">Chỉ thay đổi hình ảnh. Độ bám, phanh, gia tốc và AI giữ nguyên.</p></fieldset>`}(t.weather)}${u5(t.camera)}<button class="primary-button" data-action="save-settings">LƯU CÀI ĐẶT ${u7(`arrow`)}</button>`),e===`paused`&&(i.innerHTML=`<div class="modal-symbol">${u7(`pause`)}</div><h2>Nghỉ một nhịp.</h2><p>Đường đua vẫn đang chờ bạn.</p><button class="primary-button" data-action="resume">TIẾP TỤC ĐUA ${u7(`arrow`)}</button><button class="secondary-button" data-action="restart">Bắt đầu lại lượt đua</button>`),e===`finished`&&(i.innerHTML=`<section class="race-results"><div class="eyebrow">CỜ CA RÔ · ${t.laps||v6.soVong} VÒNG HỢP LỆ</div><h2>${t.playMode===`trial`?`Đánh bại đồng hồ`:`Đã về đích`}<span>.</span></h2><p id="results-summary">${t.record?`Kỷ lục cá nhân mới. `:``}${t.playMode===`trial`?`Hoàn thành lượt đua tính giờ.`:`Thứ hạng của bạn: <strong>`+t.position+` / `+t.total+`</strong>`}</p><div class="result-lap-highlight">VÒNG NHANH NHẤT <strong>${t.bestLap?b6(t.bestLap):`—`}</strong>${t.playMode===`trial`?`<span>Kỷ lục đường: `+(t.lapRecord?b6(t.lapRecord):`—`)+`</span>`:``}</div><div class="results-scroll"><table><thead><tr><th>HẠNG</th><th>TAY ĐUA / XE</th><th>THỜI GIAN</th><th>VÒNG NHANH</th><th>THÀNH TÍCH</th></tr></thead><tbody id="results-body"></tbody></table></div><p id="results-status" role="status"></p><div class="results-actions">${t.championship?`<button class="primary-button" id="championship-results-button" data-action="championship-table" disabled>XEM TỔNG ĐIỂM →</button>`:`<button class="primary-button" data-action="restart">ĐUA LẠI →</button>`}<button class="secondary-button" data-action="return-menu">VỀ MENU</button></div></section>`),e===`help`&&i.insertAdjacentHTML(`beforeend`,`<p class="tip">Model 3D do người dùng cung cấp · <a href="/models/credits.txt" target="_blank" rel="noopener">Tác giả, nguồn &amp; giấy phép của 5 xe</a>. Ferrari và Porsche: CC BY-NC-SA 4.0; các xe còn lại: CC BY 4.0.</p>`),v(),r.open||r.showModal()},showTracks(e,t,n){let a=r.open&&r.dataset.type===`tracks`,o=i.querySelector(`.track-picker-body`)?.scrollTop||0,s=i.querySelector(`.track-grid`)?.scrollLeft||0,c=a&&document.activeElement?.matches(`.track-option`);y(`tracks`),r.classList.add(`track-dialog`),i.innerHTML=s7(e,t,n),a&&(i.querySelector(`.track-picker-body`).scrollTop=o,i.querySelector(`.track-grid`).scrollLeft=s),c&&i.querySelector(`.track-option[aria-pressed="true"]`)?.focus({preventScroll:!0}),r.open||r.showModal()},showHome(e,t,n){y(`home`),r.classList.add(`home-dialog`),i.innerHTML=v5(e,t,n),v(),r.open||r.showModal()},showChampionship(e){y(`championship`),r.classList.add(`championship-dialog`),i.innerHTML=function(e){let t=e.standings(),n=t[0],r=e.rounds.length,i=e.scored?e.index+1:e.index,a=e.tracks.map(e=>T4(e));return`<section class="championship-board race-results" aria-label="Bảng tổng điểm Championship"><div class="eyebrow">HOÀNG ANH GAMES / WORLD TOUR</div><div class="cup-heading"><svg class="trophy" viewBox="0 0 120 120" fill="none" aria-hidden="true"><path d="M35 20h50v25c0 22-11 33-25 33S35 67 35 45V20Z" fill="currentColor"/><path d="M35 28H19v15c0 17 9 24 22 24M85 28h16v15c0 17-9 24-22 24" stroke="currentColor" stroke-width="7"/><path d="M60 77v20M41 102h38" stroke="currentColor" stroke-width="8"/><path d="m60 32 4 9 10 1-8 7 2 10-8-5-8 5 2-10-8-7 10-1 4-9Z" fill="#7d501f"/></svg><div><h2>`+(e.complete?`Nhà vô địch World Tour.`:`Mỗi chặng. Gần hơn tới cúp.`)+`</h2><p>`+(e.complete?b5(n.id)+` giành cúp với `+n.points+` điểm.`:`Đã hoàn thành `+r+`/5 chặng · `+(e.scored?a[e.index].name:`Chuẩn bị chặng tiếp theo`))+`</p></div></div><div class="tour-stages">`+a.map((e,t)=>`<div class="`+(t<r?`done`:t===i?`current`:``)+`"><b>`+String(t+1).padStart(2,`0`)+`</b><span>`+e.name+`</span><small>`+(t<r?`ĐÃ GHI ĐIỂM`:t===i?`CHẶNG TIẾP THEO`:`SẮP TỚI`)+`</small></div>`).join(``)+`</div><div class="results-scroll"><table><thead><tr><th>HẠNG</th><th>TAY ĐUA</th><th>ĐIỂM CHẶNG</th><th>CHIẾN THẮNG</th><th>TỔNG ĐIỂM</th></tr></thead><tbody>`+t.map(t=>`<tr class="`+(t.id===`player`?`you`:``)+`"><td><b>`+t.rank+`</b></td><td>`+b5(t.id)+(e.complete&&t.rank===1?` · VÔ ĐỊCH`:``)+`</td><td>+`+t.lastPoints+`</td><td>`+t.wins+`</td><td><strong>`+t.points+`</strong></td></tr>`).join(``)+`</tbody></table></div><p class="points-rule">ĐIỂM: 25 · 18 · 15 · 12 · 10 · 8 · 6 · 4. DNF: 0 điểm. Hòa điểm: đếm thứ hạng tốt nhất, rồi tổng thời gian.</p><div class="results-actions">`+(e.complete?``:`<button class="primary-button" data-action="championship-next">CHẶNG TIẾP THEO →</button>`)+`<button class="secondary-button" data-action="home">VỀ MENU CHÍNH</button></div></section>`}(e),v(),r.open||r.showModal()},screen(){return r.open?r.dataset.type:null},setLapRecord(e){t(`#lap-record-time`).textContent=e?b6(e):`—`},setSaveStatus(t){e.querySelectorAll(`[data-save-warning]`).forEach(e=>e.hidden=!t)},isTrackMenuOpen(){return r.open&&r.dataset.type===`tracks`},updateTrackPreview(e,n,r){let a=i.querySelector(`[data-preview="`+e+`"]`);if(a&&(a.src=n),e===r&&i.querySelector(`.track-picker`)?.dataset.selectedTrack===e){let r=t(`#track-feature-image`);r.src=n,r.alt=`Toàn cảnh 3D `+T4(e).name,r.closest(`figure`).dataset.previewReady=`true`,t(`#track-preview-label`).textContent=`CẢNH QUAN 3D TRONG GAME`}},updateSetup(e){let n=t(`#setup-laps-label`),r=i.querySelector(`.track-picker`)?.dataset.selectedTrack;n&&r&&(n.textContent=e.laps+` vòng · `+r7(r).checkpoints.length+` checkpoint / vòng`);let a=t(`#setup-rivals-label`);a&&(a.textContent=c7(e));let o=t(`#track-setup-error`);o&&(o.hidden=!0)},showTrackError(e){let n=t(`#track-setup-error`);n&&(n.textContent=e,n.hidden=!1)},getRaceOptions(){return{opponents:Number(t(`#race-opponents`).value),difficulty:t(`#race-difficulty`).value,laps:Number(t(`#race-laps`).value),mode:t(`#race-setup`).dataset.mode}},setSound(e,n=!1){let r=t(`#sound-button`);r.setAttribute(`aria-pressed`,String(e&&!n)),r.title=n?`Âm thanh không khả dụng trên trình duyệt này`:e?`Tắt âm thanh động cơ`:`Bật âm thanh động cơ`},updateRace(n){d=n,e.dataset.playMode=n.playMode,e.classList.toggle(`pack-race`,n.racers.length>1),t(`.race-leaderboard`).hidden=n.racers.length===1,t(`#race-format`).textContent=(E4[n.playMode]?.name||`QUICK RACE`)+(n.stage?` · CHẶNG `+n.stage+`/5`:n.racers.length>1?` · `+n.racers.length+` XE`:``),t(`#race-laps-meta`).textContent=n.laps+` vòng đua`,t(`#lap-total`).textContent=String(n.laps).padStart(2,`0`),t(`#trial-record-block`).hidden=n.playMode!==`trial`,t(`#race-launch-meta`).textContent=(n.playMode===`trial`?`TIME TRIAL`:n.racers.length+` xe · AI `+n.options.difficulty.toUpperCase())+` · `+n.laps+` vòng đua`,t(`#race-position`).innerHTML=n.player.rank+` <small>/ `+n.racers.length+`</small>`;let i=function(e){let t=e.standings[0];return e.standings.map(n=>`<li class="${n.isPlayer?`you`:``}" ${n.isPlayer?`aria-current="true"`:``}><b>${n.rank}</b><i style="--racer-color:${n.isPlayer?`#ff773e`:`#`+n.paint.toString(16).padStart(6,`0`)}"></i><span>${n.name}<small>${Cy(n.carId).name}</small></span><em>${n.finishTime===null?n.dnf?`DNF`:n.rank===1?`DẪN ĐẦU`:Math.max(0,Math.round(e.score(t)-e.score(n)))+` m`:`ĐÍCH`}</em></li>`).join(``)}(n);if(i!==f&&(t(`#race-standings`).innerHTML=i,f=i),r.open&&r.dataset.type===`finished`){let e=n.results().map(e=>`<tr class="${e.isPlayer?`you`:``}"><td><b>${String(e.rank).padStart(2,`0`)}</b></td><td>${e.name}<small>${e.car}</small></td><td>${e.finishTime===null?e.dnf?`DNF`:`Đang đua`:b6(e.finishTime)}</td><td>${e.bestLap===null?`—`:b6(e.bestLap)}</td><td>${e.achievement}<small>${Math.round(e.topSpeed)} km/h · ${e.collisions} va chạm</small></td></tr>`).join(``);e===p&&t(`#results-body`).innerHTML||(t(`#results-body`).innerHTML=e,p=e);let r=t(`#championship-results-button`);r&&(r.disabled=!n.cup?.scored),t(`#results-status`).textContent=n.phase===`complete`?`Kết quả cuối cùng · Thời gian thực tại vạch đích.`:`Các đối thủ còn lại đang về đích. Bảng sẽ cập nhật thời gian hoàn thành thực tế; tối đa 60 giây chờ.`}},mainMenuHost(){return t(`#main-menu-stage`)},garageHost(){return t(`#garage-viewport`)},updateGarage(e,t,n,r){E5(i,e,t,n,r)},ensureGarageSelectionVisible(){e7(i,!1)},setGarageView(e){i.querySelectorAll(`[data-view]`).forEach(t=>t.setAttribute(`aria-pressed`,String(t.dataset.view===e)))},setGarageRotation(e){i.querySelector(`[data-action="garage-rotate"]`)?.setAttribute(`aria-pressed`,String(e))},setCarName(e){t(`#selected-car-name`).textContent=e.toLocaleUpperCase(`vi-VN`)},getCameraSettings(){return function(e){return Object.fromEntries([...e.querySelectorAll(`[data-camera]`)].map(e=>[e.dataset.camera,e.dataset.camera===`mode`?e.value:Number(e.value)]))}(i)},syncCameraSettings(e){d5(i,e)},setCamera(e){let n=wx.find(t=>t.id===e.mode)||wx[0];t(`#camera-view-name`).textContent=n.name;let r=t(`[data-action="camera"]`);r.title=n.name+` · chuyển góc nhìn (C)`,r.setAttribute(`aria-label`,`Chuyển góc nhìn camera · hiện tại `+n.name),d5(i,e)},getQuality(){return t(`#quality`).value},getWeather(){var e=i;return Cb({type:e.querySelector(`#weather-type`)?.value,intensity:Number(e.querySelector(`#weather-intensity`)?.value??.7),enabled:e.querySelector(`#weather-enabled`)?.checked??!0})},setWeather(e,n=s){n&&(t(`#track-weather>div`).innerHTML=f5(e,n.definition)+`<small>`+n.definition.difficulty+` · `+n.width+` m mặt đường</small>`)},setQuality(e){t(`#quality-label`).textContent=`ĐỒ HỌA `+Ty(e).toLocaleUpperCase(`vi-VN`)},selectColor(t){e.querySelectorAll(`[data-color]`).forEach(e=>e.setAttribute(`aria-pressed`,String(e.dataset.color===t)))},showError(e){t(`#launch-panel`).hidden=!1,t(`#launch-panel`).innerHTML=`<h2>Chưa thể vào đường đua</h2><p>${e}</p>`},dispose(){e.removeEventListener(`click`,m),e.removeEventListener(`change`,h),e.removeEventListener(`input`,g),r.removeEventListener(`close`,_)}}}(document.querySelector(`#app`));try{new s5(d7).startLoop()}catch(e){console.error(e),d7.showError(`Không thể tải model xe hoặc khởi tạo đồ họa 3D. Kiểm tra kết nối, bật tăng tốc đồ họa trong Chrome rồi tải lại trang.`)}export{pt as $,th as A,c as B,gl as C,u as D,d as E,cs as F,bm as G,_p as H,Cf as I,_l as J,wm as K,Sf as L,W as M,J as N,B as O,Z as P,lc as Q,a as R,rl as S,l as T,li as U,s as V,Tm as W,pn as X,_h as Y,yp as Z,n as _,Ea as a,om as at,ct as b,Y as c,xp as ct,rm as d,mc as et,ui as f,t as g,Cc as h,sa as i,nr as it,Eo as j,em as k,yn as l,hc as m,Sp as n,ao as nt,go as o,G as ot,rh as p,Sl as q,uc as r,Sm as rt,i as s,K as st,n2 as t,r as tt,eh as u,ip as v,hl as w,dl as x,st as y,o as z};