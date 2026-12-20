(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e=`attached`,t=1e3,n=1001,r=1002,i=1003,a=1004,o=1005,s=1006,c=1007,l=1008,u=1009,d=1010,f=1011,p=1012,m=1013,h=1014,g=1015,_=1016,v=1017,y=1018,b=1020,x=35902,S=35899,C=1021,w=1022,T=1023,E=1026,D=1027,O=1028,k=1029,A=1030,j=1031,M=1033,N=33776,P=33777,F=33778,I=33779,ee=35840,L=35841,te=35842,ne=35843,re=36196,R=37492,ie=37496,z=37488,ae=37489,oe=37490,se=37491,ce=37808,le=37809,ue=37810,de=37811,fe=37812,pe=37813,me=37814,he=37815,ge=37816,_e=37817,ve=37818,ye=37819,be=37820,xe=37821,Se=36492,Ce=36494,we=36495,Te=36283,Ee=36284,et=36285,tt=36286,nt=2201,B=2202,rt=2300,it=2301,at=2302,V=2303,ot=2400,H=2401,st=2402,ct=2500,lt=2501,ut=3200,dt=`srgb`,ft=`srgb-linear`,pt=`linear`,mt=`srgb`,ht=7680,gt=35044,_t=35048,vt=2e3;function yt(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function bt(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function xt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function St(){let e=xt(`canvas`);return e.style.display=`block`,e}var Ct={};function wt(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Tt(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function U(...e){e=Tt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function W(...e){e=Tt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Et(...e){let t=e.join(` `);t in Ct||(Ct[t]=!0,U(...e))}function en(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var tn={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},nn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},rn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),an=1234567,on=Math.PI/180,sn=180/Math.PI;function cn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(rn[e&255]+rn[e>>8&255]+rn[e>>16&255]+rn[e>>24&255]+`-`+rn[t&255]+rn[t>>8&255]+`-`+rn[t>>16&15|64]+rn[t>>24&255]+`-`+rn[n&63|128]+rn[n>>8&255]+`-`+rn[n>>16&255]+rn[n>>24&255]+rn[r&255]+rn[r>>8&255]+rn[r>>16&255]+rn[r>>24&255]).toLowerCase()}function ln(e,t,n){return Math.max(t,Math.min(n,e))}function un(e,t){return(e%t+t)%t}function dn(e,t,n){return(1-n)*e+n*t}function fn(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function pn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function mn(e,t){if(t.constructor===Float32Array)return e;let n=pn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function hn(e,t){if(t.constructor===Float32Array)return e;let n=pn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var gn={DEG2RAD:on,RAD2DEG:sn,generateUUID:cn,clamp:ln,euclideanModulo:un,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:dn,damp:function(e,t,n,r){return dn(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(un(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(an=e);let t=an+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*on},radToDeg:function(e){return e*sn},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log(e)/Math.LN2)},floorPowerOfTwo:fn,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:U(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:hn,denormalize:mn},_n=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ln(this.x,e.x,t.x),this.y=ln(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ln(this.x,e,t),this.y=ln(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ln(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ln(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},vn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:U(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ln(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(bn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(bn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ln(this.x,e.x,t.x),this.y=ln(this.y,e.y,t.y),this.z=ln(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ln(this.x,e,t),this.y=ln(this.y,e,t),this.z=ln(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ln(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return yn.copy(this).projectOnVector(e),this.sub(yn)}reflect(e){return this.sub(yn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ln(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},yn=new G,bn=new vn,K=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Et(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(xn.makeScale(e,t)),this}rotate(e){return Et(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(xn.makeRotation(-e)),this}translate(e,t){return Et(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(xn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},xn=new K,Sn=new K().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cn=new K().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),wn=function(){let e={enabled:!0,workingColorSpace:ft,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Tn(e.r),e.g=Tn(e.g),e.b=Tn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=En(e.r),e.g=En(e.g),e.b=En(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?pt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[ft]:{primaries:t,whitePoint:r,transfer:pt,toXYZ:Sn,fromXYZ:Cn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:dt},outputColorSpaceConfig:{drawingBufferColorSpace:dt}},[dt]:{primaries:t,whitePoint:r,transfer:mt,toXYZ:Sn,fromXYZ:Cn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:dt}}}),e}();function Tn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function En(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var er,tr=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{er===void 0&&(er=xt(`canvas`)),er.width=e.width,er.height=e.height;let t=er.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=er}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=xt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Tn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Tn(t[e]/255)*255):t[e]=Tn(t[e]);return{data:t,width:e.width,height:e.height}}return U(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},nr=0,rr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:nr++}),this.uuid=cn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(ir(r[t].image)):e.push(ir(r[t]))}else e=ir(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function ir(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?tr.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(U(`Texture: Unable to serialize Texture.`),{})}var ar=0,or=new G,sr=class e extends nn{constructor(t=e.DEFAULT_IMAGE,r=e.DEFAULT_MAPPING,i=n,a=n,o=s,c=l,d=T,f=u,p=e.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ar++}),this.uuid=cn(),this.name=``,this.source=new rr(t),this.mipmaps=[],this.mapping=r,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=o,this.minFilter=c,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new _n(0,0),this.repeat=new _n(1,1),this.center=new _n(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new K,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(or).x}get height(){return this.source.getSize(or).y}get depth(){return this.source.getSize(or).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){U(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?U(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case t:e.x-=Math.floor(e.x);break;case n:e.x=e.x<0?0:1;break;case r:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case t:e.y-=Math.floor(e.y);break;case n:e.y=e.y<0?0:1;break;case r:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};sr.DEFAULT_IMAGE=null,sr.DEFAULT_MAPPING=300,sr.DEFAULT_ANISOTROPY=1;var cr=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ln(this.x,e.x,t.x),this.y=ln(this.y,e.y,t.y),this.z=ln(this.z,e.z,t.z),this.w=ln(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ln(this.x,e,t),this.y=ln(this.y,e,t),this.z=ln(this.z,e,t),this.w=ln(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ln(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},lr=class extends nn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:s,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new cr(0,0,e,t),this.scissorTest=!1,this.viewport=new cr(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new sr({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:s,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new rr(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},ur=class extends lr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},dr=class extends sr{constructor(e=null,t=1,r=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=i,this.minFilter=i,this.wrapR=n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},fr=class extends sr{constructor(e=null,t=1,r=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=i,this.minFilter=i,this.wrapR=n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},q=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/pr.setFromMatrixColumn(e,0).length(),i=1/pr.setFromMatrixColumn(e,1).length(),a=1/pr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(hr,e,gr)}lookAt(e,t,n){let r=this.elements;return yr.subVectors(e,t),yr.lengthSq()===0&&(yr.z=1),yr.normalize(),_r.crossVectors(n,yr),_r.lengthSq()===0&&(Math.abs(n.z)===1?yr.x+=1e-4:yr.z+=1e-4,yr.normalize(),_r.crossVectors(n,yr)),_r.normalize(),vr.crossVectors(yr,_r),r[0]=_r.x,r[4]=vr.x,r[8]=yr.x,r[1]=_r.y,r[5]=vr.y,r[9]=yr.y,r[2]=_r.z,r[6]=vr.z,r[10]=yr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],I=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*I,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*I,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*I,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=pr.set(r[0],r[1],r[2]).length(),o=pr.set(r[4],r[5],r[6]).length(),s=pr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),mr.copy(this);let c=1/a,l=1/o,u=1/s;return mr.elements[0]*=c,mr.elements[1]*=c,mr.elements[2]*=c,mr.elements[4]*=l,mr.elements[5]*=l,mr.elements[6]*=l,mr.elements[8]*=u,mr.elements[9]*=u,mr.elements[10]*=u,t.setFromRotationMatrix(mr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=vt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=vt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},pr=new G,mr=new q,hr=new G(0,0,0),gr=new G(1,1,1),_r=new G,vr=new G,yr=new G,br=new q,xr=new vn,Sr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(ln(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-ln(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(ln(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-ln(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(ln(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-ln(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:U(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return br.makeRotationFromQuaternion(e),this.setFromRotationMatrix(br,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return xr.setFromEuler(this),this.setFromQuaternion(xr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Sr.DEFAULT_ORDER=`XYZ`;var Cr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},wr=0,Tr=new G,Er=new vn,ei=new q,ti=new G,ni=new G,ri=new G,ii=new vn,ai=new G(1,0,0),oi=new G(0,1,0),si=new G(0,0,1),ci={type:`added`},li={type:`removed`},ui={type:`childadded`,child:null},di={type:`childremoved`,child:null},fi=class e extends nn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wr++}),this.uuid=cn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new G,n=new Sr,r=new vn,i=new G(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new q},normalMatrix:{value:new K}}),this.matrix=new q,this.matrixWorld=new q,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Er.setFromAxisAngle(e,t),this.quaternion.multiply(Er),this}rotateOnWorldAxis(e,t){return Er.setFromAxisAngle(e,t),this.quaternion.premultiply(Er),this}rotateX(e){return this.rotateOnAxis(ai,e)}rotateY(e){return this.rotateOnAxis(oi,e)}rotateZ(e){return this.rotateOnAxis(si,e)}translateOnAxis(e,t){return Tr.copy(e).applyQuaternion(this.quaternion),this.position.add(Tr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ai,e)}translateY(e){return this.translateOnAxis(oi,e)}translateZ(e){return this.translateOnAxis(si,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ei.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ti.copy(e):ti.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ni.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ei.lookAt(ni,ti,this.up):ei.lookAt(ti,ni,this.up),this.quaternion.setFromRotationMatrix(ei),r&&(ei.extractRotation(r.matrixWorld),Er.setFromRotationMatrix(ei),this.quaternion.premultiply(Er.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(W(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ci),ui.child=e,this.dispatchEvent(ui),ui.child=null):W(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(li),di.child=e,this.dispatchEvent(di),di.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ei.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ei.multiply(e.parent.matrixWorld)),e.applyMatrix4(ei),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ci),ui.child=e,this.dispatchEvent(ui),ui.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ni,e,ri),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ni,ii,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};fi.DEFAULT_UP=new G(0,1,0),fi.DEFAULT_MATRIX_AUTO_UPDATE=!0,fi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var pi=class extends fi{constructor(){super(),this.isGroup=!0,this.type=`Group`}},mi={type:`move`},hi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(mi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new pi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},gi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},_i={h:0,s:0,l:0},vi={h:0,s:0,l:0};function yi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var J=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=dt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,wn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=wn.workingColorSpace){return this.r=e,this.g=t,this.b=n,wn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=wn.workingColorSpace){if(e=un(e,1),t=ln(t,0,1),n=ln(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=yi(i,r,e+1/3),this.g=yi(i,r,e),this.b=yi(i,r,e-1/3)}return wn.colorSpaceToWorking(this,r),this}setStyle(e,t=dt){function n(t){t!==void 0&&parseFloat(t)<1&&U(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:U(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);U(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=dt){let n=gi[e.toLowerCase()];return n===void 0?U(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Tn(e.r),this.g=Tn(e.g),this.b=Tn(e.b),this}copyLinearToSRGB(e){return this.r=En(e.r),this.g=En(e.g),this.b=En(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=dt){return wn.workingToColorSpace(bi.copy(this),e),Math.round(ln(bi.r*255,0,255))*65536+Math.round(ln(bi.g*255,0,255))*256+Math.round(ln(bi.b*255,0,255))}getHexString(e=dt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=wn.workingColorSpace){wn.workingToColorSpace(bi.copy(this),t);let n=bi.r,r=bi.g,i=bi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=wn.workingColorSpace){return wn.workingToColorSpace(bi.copy(this),t),e.r=bi.r,e.g=bi.g,e.b=bi.b,e}getStyle(e=dt){wn.workingToColorSpace(bi.copy(this),e);let t=bi.r,n=bi.g,r=bi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(_i),this.setHSL(_i.h+e,_i.s+t,_i.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(_i),e.getHSL(vi);let n=dn(_i.h,vi.h,t),r=dn(_i.s,vi.s,t),i=dn(_i.l,vi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bi=new J;J.NAMES=gi;var xi=class extends fi{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sr,this.environmentIntensity=1,this.environmentRotation=new Sr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Si=new G,Ci=new G,wi=new G,Ti=new G,Ei=new G,ea=new G,ta=new G,na=new G,ra=new G,ia=new G,aa=new cr,oa=new cr,sa=new cr,ca=class e{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Si.subVectors(e,t),r.cross(Si);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Si.subVectors(r,t),Ci.subVectors(n,t),wi.subVectors(e,t);let a=Si.dot(Si),o=Si.dot(Ci),s=Si.dot(wi),c=Ci.dot(Ci),l=Ci.dot(wi),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Ti)!==null&&Ti.x>=0&&Ti.y>=0&&Ti.x+Ti.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Ti)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Ti.x),s.addScaledVector(a,Ti.y),s.addScaledVector(o,Ti.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return aa.setScalar(0),oa.setScalar(0),sa.setScalar(0),aa.fromBufferAttribute(e,t),oa.fromBufferAttribute(e,n),sa.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(aa,i.x),a.addScaledVector(oa,i.y),a.addScaledVector(sa,i.z),a}static isFrontFacing(e,t,n,r){return Si.subVectors(n,t),Ci.subVectors(e,t),Si.cross(Ci).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Si.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),Si.cross(Ci).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Ei.subVectors(r,n),ea.subVectors(i,n),na.subVectors(e,n);let s=Ei.dot(na),c=ea.dot(na);if(s<=0&&c<=0)return t.copy(n);ra.subVectors(e,r);let l=Ei.dot(ra),u=ea.dot(ra);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Ei,a);ia.subVectors(e,i);let f=Ei.dot(ia),p=ea.dot(ia);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ea,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return ta.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(ta,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Ei,a).addScaledVector(ea,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},la=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(da.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(da.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=da.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,da):da.fromBufferAttribute(r,t),da.applyMatrix4(e.matrixWorld),this.expandByPoint(da);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),fa.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),fa.copy(e.boundingBox)),fa.applyMatrix4(e.matrixWorld),this.union(fa)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,da),da.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ya),ba.subVectors(this.max,ya),pa.subVectors(e.a,ya),ma.subVectors(e.b,ya),ha.subVectors(e.c,ya),ga.subVectors(ma,pa),_a.subVectors(ha,ma),va.subVectors(pa,ha);let t=[0,-ga.z,ga.y,0,-_a.z,_a.y,0,-va.z,va.y,ga.z,0,-ga.x,_a.z,0,-_a.x,va.z,0,-va.x,-ga.y,ga.x,0,-_a.y,_a.x,0,-va.y,va.x,0];return!Ca(t,pa,ma,ha,ba)||(t=[1,0,0,0,1,0,0,0,1],!Ca(t,pa,ma,ha,ba))?!1:(xa.crossVectors(ga,_a),t=[xa.x,xa.y,xa.z],Ca(t,pa,ma,ha,ba))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,da).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(da).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ua[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ua[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ua[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ua[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ua[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ua[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ua[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ua[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ua)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ua=[new G,new G,new G,new G,new G,new G,new G,new G],da=new G,fa=new la,pa=new G,ma=new G,ha=new G,ga=new G,_a=new G,va=new G,ya=new G,ba=new G,xa=new G,Sa=new G;function Ca(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Sa.fromArray(e,a);let o=i.x*Math.abs(Sa.x)+i.y*Math.abs(Sa.y)+i.z*Math.abs(Sa.z),s=t.dot(Sa),c=n.dot(Sa),l=r.dot(Sa);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var wa=function(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),r=new Uint32Array(512),i=new Uint32Array(512);for(let e=0;e<256;++e){let t=e-127;t<-27?(r[e]=0,r[e|256]=32768,i[e]=24,i[e|256]=24):t<-14?(r[e]=1024>>-t-14,r[e|256]=1024>>-t-14|32768,i[e]=-t-1,i[e|256]=-t-1):t<=15?(r[e]=t+15<<10,r[e|256]=t+15<<10|32768,i[e]=13,i[e|256]=13):t<128?(r[e]=31744,r[e|256]=64512,i[e]=24,i[e|256]=24):(r[e]=31744,r[e|256]=64512,i[e]=13,i[e|256]=13)}let a=new Uint32Array(2048),o=new Uint32Array(64),s=new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(t&8388608);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,a[e]=t|n}for(let e=1024;e<2048;++e)a[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)o[e]=e<<23;o[31]=0x47800000,o[32]=0x80000000;for(let e=33;e<63;++e)o[e]=0x80000000+(e-32<<23);o[63]=0xc7800000;for(let e=1;e<64;++e)e!==32&&(s[e]=1024);return{floatView:t,uint32View:n,baseTable:r,shiftTable:i,mantissaTable:a,exponentTable:o,offsetTable:s}}();function Ta(e){Math.abs(e)>65504&&U(`DataUtils.toHalfFloat(): Value out of range.`),e=ln(e,-65504,65504),wa.floatView[0]=e;let t=wa.uint32View[0],n=t>>23&511;return wa.baseTable[n]+((t&8388607)>>wa.shiftTable[n])}function Ea(e){let t=e>>10;return wa.uint32View[0]=wa.mantissaTable[wa.offsetTable[t]+(e&1023)]+wa.exponentTable[t],wa.floatView[0]}var eo=class{static toHalfFloat(e){return Ta(e)}static fromHalfFloat(e){return Ea(e)}},to=new G,no=new _n,ro=0,io=class extends nn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ro++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=gt,this.updateRanges=[],this.gpuType=g,this.version=0,this._normalizationScale=e===void 0?void 0:pn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)no.fromBufferAttribute(this,t),no.applyMatrix3(e),this.setXY(t,no.x,no.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)to.fromBufferAttribute(this,t),to.applyMatrix3(e),this.setXYZ(t,to.x,to.y,to.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)to.fromBufferAttribute(this,t),to.applyMatrix4(e),this.setXYZ(t,to.x,to.y,to.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)to.fromBufferAttribute(this,t),to.applyNormalMatrix(e),this.setXYZ(t,to.x,to.y,to.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)to.fromBufferAttribute(this,t),to.transformDirection(e),this.setXYZ(t,to.x,to.y,to.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?mn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?hn(e,this.array):Math.round(e*t)}},ao=class extends io{constructor(e,t,n){super(new Uint16Array(e),t,n)}},oo=class extends io{constructor(e,t,n){super(new Uint32Array(e),t,n)}},so=class extends io{constructor(e,t,n){super(new Float32Array(e),t,n)}},co=new la,lo=new G,uo=new G,fo=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?co.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;lo.subVectors(e,this.center);let t=lo.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(lo,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(uo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(lo.copy(e.center).add(uo)),this.expandByPoint(lo.copy(e.center).sub(uo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},po=0,mo=new q,ho=new fi,go=new G,_o=new la,vo=new la,yo=new G,bo=class e extends nn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:po++}),this.uuid=cn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(yt(e)?oo:ao)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new K().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return mo.makeRotationFromQuaternion(e),this.applyMatrix4(mo),this}rotateX(e){return mo.makeRotationX(e),this.applyMatrix4(mo),this}rotateY(e){return mo.makeRotationY(e),this.applyMatrix4(mo),this}rotateZ(e){return mo.makeRotationZ(e),this.applyMatrix4(mo),this}translate(e,t,n){return mo.makeTranslation(e,t,n),this.applyMatrix4(mo),this}scale(e,t,n){return mo.makeScale(e,t,n),this.applyMatrix4(mo),this}lookAt(e){return ho.lookAt(e),ho.updateMatrix(),this.applyMatrix4(ho.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(go).negate(),this.translate(go.x,go.y,go.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new so(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&U(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new la);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)W(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];_o.setFromBufferAttribute(n),this.morphTargetsRelative?(yo.addVectors(this.boundingBox.min,_o.min),this.boundingBox.expandByPoint(yo),yo.addVectors(this.boundingBox.max,_o.max),this.boundingBox.expandByPoint(yo)):(this.boundingBox.expandByPoint(_o.min),this.boundingBox.expandByPoint(_o.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&W(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)W(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new G,1/0);else if(e){let n=this.boundingSphere.center;if(_o.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];vo.setFromBufferAttribute(n),this.morphTargetsRelative?(yo.addVectors(_o.min,vo.min),_o.expandByPoint(yo),yo.addVectors(_o.max,vo.max),_o.expandByPoint(yo)):(_o.expandByPoint(vo.min),_o.expandByPoint(vo.max))}_o.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)yo.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(yo));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)yo.fromBufferAttribute(a,t),o&&(go.fromBufferAttribute(e,t),yo.add(go)),r=Math.max(r,n.distanceToSquared(yo))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&W(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){W(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new io(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new G,s[e]=new G;let l=new G,u=new G,d=new G,f=new _n,p=new _n,m=new _n,h=new G,g=new G;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new G,b=new G,x=new G,S=new G;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new io(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new G,i=new G,a=new G,o=new G,s=new G,c=new G,l=new G,u=new G;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)yo.fromBufferAttribute(e,t),yo.normalize(),e.setXYZ(t,yo.x,yo.y,yo.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new io(a,r,i)}if(this.index===null)return U(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},xo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=gt,this.updateRanges=[],this.version=0,this.uuid=cn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=So(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=So(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function So(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=cn()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var Co=new G,wo=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:pn(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Co.fromBufferAttribute(this,t),Co.applyMatrix4(e),this.setXYZ(t,Co.x,Co.y,Co.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Co.fromBufferAttribute(this,t),Co.applyNormalMatrix(e),this.setXYZ(t,Co.x,Co.y,Co.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Co.fromBufferAttribute(this,t),Co.transformDirection(e),this.setXYZ(t,Co.x,Co.y,Co.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){wt(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new io(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){wt(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?mn(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?hn(e,this.data.array):Math.round(e*t)}},To=new G,Eo=new G,es=new K,ts=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=To.subVectors(n,t).cross(Eo.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(To),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||es.getNormalMatrix(e),r=this.coplanarPoint(To).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ns=0,rs=class extends nn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ns++}),this.uuid=cn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new J(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ht,this.stencilZFail=ht,this.stencilZPass=ht,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){U(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?U(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new J().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new ts().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new _n().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new _n().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},is=new G,as=new G,os=new G,ss=new G,cs=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,is)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=is.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(is.copy(this.origin).addScaledVector(this.direction,t),is.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){as.copy(e).add(t).multiplyScalar(.5),os.copy(t).sub(e).normalize(),ss.copy(this.origin).sub(as);let i=e.distanceTo(t)*.5,a=-this.direction.dot(os),o=ss.dot(this.direction),s=-ss.dot(os),c=ss.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(as).addScaledVector(os,d),f}intersectSphere(e,t){if(e.radius<0)return null;is.subVectors(e.center,this.origin);let n=is.dot(this.direction),r=is.dot(is)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,is)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,F=C/w,I=1/w,ee=T-P*D,L=E-F*D,te=O-P*A,ne=k-F*A,re=j-P*N,R=M-F*N,ie=re*ne-R*te,z=ee*R-L*re,ae=te*L-ne*ee;if(r){if(ie<0||z<0||ae<0)return null}else if((ie<0||z<0||ae<0)&&(ie>0||z>0||ae>0))return null;let oe=ie+z+ae;if(oe===0)return null;let se=I*(ie*D+z*A+ae*N);return(oe>0?se<0:se>0)?null:this.at(se/oe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ls=class extends rs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new J(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},us=new q,ds=new cs,fs=new fo,ps=new G,ms=new G,hs=new G,gs=new G,_s=new G,vs=new G,ys=new G,bs=new G,xs=class extends fi{constructor(e=new bo,t=new ls){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){vs.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(_s.fromBufferAttribute(s,e),a?vs.addScaledVector(_s,r):vs.addScaledVector(_s.sub(t),r))}t.add(vs)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fs.copy(n.boundingSphere),fs.applyMatrix4(i),ds.copy(e.ray).recast(e.near),fs.containsPoint(ds.origin)===!1&&(ds.intersectSphere(fs,ps)===null||ds.origin.distanceToSquared(ps)>(e.far-e.near)**2)||(us.copy(i).invert(),ds.copy(e.ray).applyMatrix4(us),(n.boundingBox===null||ds.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ds)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=Cs(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=Cs(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=Cs(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=Cs(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Ss(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;bs.copy(s),bs.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(bs);return c<n.near||c>n.far?null:{distance:c,point:bs.clone(),object:e}}function Cs(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,ms),e.getVertexPosition(c,hs),e.getVertexPosition(l,gs);let u=Ss(e,t,n,r,ms,hs,gs,ys);if(u){let e=new G;ca.getBarycoord(ys,ms,hs,gs,e),i&&(u.uv=ca.getInterpolatedAttribute(i,s,c,l,e,new _n)),a&&(u.uv1=ca.getInterpolatedAttribute(a,s,c,l,e,new _n)),o&&(u.normal=ca.getInterpolatedAttribute(o,s,c,l,e,new G),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new G,materialIndex:0};ca.getNormal(ms,hs,gs,t.normal),u.face=t,u.barycoord=e}return u}var ws=new cr,Ts=new cr,Es=new cr,ec=new cr,tc=new q,nc=new G,rc=new fo,ic=new q,ac=new cs,oc=class extends xs{constructor(t,n){super(t,n),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=e,this.bindMatrix=new q,this.bindMatrixInverse=new q,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new la),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,nc),this.boundingBox.expandByPoint(nc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new fo),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,nc),this.boundingSphere.expandByPoint(nc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rc.copy(this.boundingSphere),rc.applyMatrix4(r),e.ray.intersectsSphere(rc)!==!1&&(ic.copy(r).invert(),ac.copy(e.ray).applyMatrix4(ic),this.boundingBox===null||ac.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,ac))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new cr,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():U(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;Ts.fromBufferAttribute(r.attributes.skinIndex,e),Es.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(ws.copy(t),t.set(0,0,0,0)):(ws.set(t.x,t.y,t.z,1),t.set(0,0,0)),ws.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=Es.getComponent(e);if(r!==0){let i=Ts.getComponent(e);tc.multiplyMatrices(n.bones[i].matrixWorld,n.boneInverses[i]),t.addScaledVector(ec.copy(ws).applyMatrix4(tc),r)}}return t.isVector4&&(t.w=ws.w),t.applyMatrix4(this.bindMatrixInverse)}},sc=class extends fi{constructor(){super(),this.isBone=!0,this.type=`Bone`}},cc=class extends sr{constructor(e=null,t=1,n=1,r,a,o,s,c,l=i,u=i,d,f){super(null,o,s,c,l,u,r,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},lc=new q,uc=new q,dc=class e{constructor(e=[],t=[]){this.uuid=cn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){U(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new q)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new q;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:uc;lc.multiplyMatrices(i,t[r]),lc.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new cc(t,e,e,T,g);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(U(`Skeleton: No bone found with UUID:`,r),i=new sc),this.bones.push(i),this.boneInverses.push(new q().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},fc=class extends io{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},pc=new q,mc=new q,hc=[],gc=new la,_c=new q,vc=new xs,yc=new fo,bc=class extends xs{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new fc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,_c)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new la),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,pc),gc.copy(e.boundingBox).applyMatrix4(pc),this.boundingBox.union(gc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new fo),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,pc),yc.copy(e.boundingSphere).applyMatrix4(pc),this.boundingSphere.union(yc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(vc.geometry=this.geometry,vc.material=this.material,vc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yc.copy(this.boundingSphere),yc.applyMatrix4(n),e.ray.intersectsSphere(yc)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,pc),mc.multiplyMatrices(n,pc),vc.matrixWorld=mc,vc.raycast(e,hc);for(let e=0,n=hc.length;e<n;e++){let n=hc[e];n.instanceId=i,n.object=this,t.push(n)}hc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new fc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new cc(new Float32Array(r*this.count),r,this.count,O,g));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},xc=new fo,Sc=new _n(.5,.5),Cc=new G,wc=class{constructor(e=new ts,t=new ts,n=new ts,r=new ts,i=new ts,a=new ts){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=vt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xc.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),xc.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xc)}intersectsSprite(e){return xc.center.set(0,0,0),xc.radius=.7071067811865476+Sc.distanceTo(e.center),xc.applyMatrix4(e.matrixWorld),this.intersectsSphere(xc)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Cc.x=r.normal.x>0?e.max.x:e.min.x,Cc.y=r.normal.y>0?e.max.y:e.min.y,Cc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Cc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Tc=new q,Ec=class e{constructor(){this.coordinateSystem=vt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Tc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new wc),n[e].setFromProjectionMatrix(Tc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new wc),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},el=class extends rs{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new J(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},tl=new G,nl=new G,rl=new q,il=new cs,al=new fo,ol=new G,sl=new G,cl=class extends fi{constructor(e=new bo,t=new el){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)tl.fromBufferAttribute(t,e-1),nl.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=tl.distanceTo(nl);e.setAttribute(`lineDistance`,new so(n,1))}else U(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),al.copy(n.boundingSphere),al.applyMatrix4(r),al.radius+=i,e.ray.intersectsSphere(al)===!1)return;rl.copy(r).invert(),il.copy(e.ray).applyMatrix4(rl);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=ll(this,e,il,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=ll(this,e,il,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=ll(this,e,il,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=ll(this,e,il,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function ll(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(tl.fromBufferAttribute(s,i),nl.fromBufferAttribute(s,a),n.distanceSqToSegment(tl,nl,ol,sl)>r)return;ol.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(ol);if(!(c<t.near||c>t.far))return{distance:c,point:sl.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var ul=new G,dl=new G,fl=class extends cl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)ul.fromBufferAttribute(t,e),dl.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+ul.distanceTo(dl);e.setAttribute(`lineDistance`,new so(n,1))}else U(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},pl=class extends cl{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},ml=class extends rs{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new J(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},hl=new q,gl=new cs,_l=new fo,vl=new G,yl=class extends fi{constructor(e=new bo,t=new ml){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_l.copy(n.boundingSphere),_l.applyMatrix4(r),_l.radius+=i,e.ray.intersectsSphere(_l)===!1)return;hl.copy(r).invert(),gl.copy(e.ray).applyMatrix4(hl);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);vl.fromBufferAttribute(l,n),bl(vl,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)vl.fromBufferAttribute(l,a),bl(vl,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function bl(e,t,n,r,i,a,o){let s=gl.distanceSqToPoint(e);if(s<n){let n=new G;gl.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var xl=class extends sr{constructor(e=[],t,n,r,i,a,o,s,c,l,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}},Sl=class extends xl{constructor(e,t,r,i,a,o){super(e,t,r,a,o),this.isCompressedArrayTexture=!0,this.image.depth=i,this.wrapR=n,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Cl=class extends xl{constructor(e,t,n){super(void 0,e[0].width,e[0].height,t,n,301),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=e}},wl=class extends sr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Tl=class extends sr{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},El=class extends sr{constructor(e,t,n=h,r,a,o,s=i,c=i,l,u=E,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new rr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},eu=class extends El{constructor(e,t=h,n=301,r,a,o=i,s=i,c,l=E){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},tu=class extends sr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},nu=class e extends bo{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new so(c,3)),this.setAttribute(`normal`,new so(l,3)),this.setAttribute(`uv`,new so(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new G;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ru=class e extends bo{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new G,l=new _n;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new so(a,3)),this.setAttribute(`normal`,new so(o,3)),this.setAttribute(`uv`,new so(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},iu=class e extends bo{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new G,_=new G,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new so(u,3)),this.setAttribute(`normal`,new so(d,3)),this.setAttribute(`uv`,new so(f,2));function _(n){let i=p,a=new _n,m=new G,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},au=class e extends bo{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new so(p,3)),this.setAttribute(`normal`,new so(m,3)),this.setAttribute(`uv`,new so(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},ou=class e extends bo{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new G,d=new G,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new so(p,3)),this.setAttribute(`normal`,new so(m,3)),this.setAttribute(`uv`,new so(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function su(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(lu(i))i.isRenderTargetTexture?(U(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(lu(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function cu(e){let t={};for(let n=0;n<e.length;n++){let r=su(e[n]);for(let e in r)t[e]=r[e]}return t}function lu(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function uu(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function du(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:wn.workingColorSpace}var fu={clone:su,merge:cu},pu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,hu=class extends rs{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pu,this.fragmentShader=mu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=su(e.uniforms),this.uniformsGroups=uu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new J().setHex(r.value);break;case`v2`:this.uniforms[n].value=new _n().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new G().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new cr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new K().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new q().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},gu=class extends hu{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},_u=class extends rs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new J(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new J(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new _n(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},vu=class extends _u{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new _n(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ln(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new J(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new J(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new J(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Et(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Et(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},yu=class extends rs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=ut,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},bu=class extends rs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function xu(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Su(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function Cu(e){let t=e.length,n=Array(t);for(let e=0;e!==t;++e)n[e]=e;return n.sort(function(t,n){return e[t]-e[n]}),n}function wu(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}function Tu(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0){if(Array.isArray(o))do(o=a[r])!==void 0&&(t.push(a.time),n.push(...o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do(o=a[r])!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do(o=a[r])!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}}var Eu=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},ed=class extends Eu{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ot,endingEnd:ot}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case H:i=e,o=2*t-n;break;case st:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case H:a=e,s=2*n-t;break;case st:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},td=class extends Eu{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},nd=class extends Eu{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},rd=class extends Eu{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=od(n,t,g,y,r);i[p]=id(x,o,_,b,m)}return i}};function id(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function ad(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function od(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=id(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=ad(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var sd=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=xu(t,this.TimeBufferType),this.values=xu(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:xu(e.times,Array),values:xu(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Su(e.settings)&&(n.settings={inTangents:xu(e.settings.inTangents,Array),outTangents:xu(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new nd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new td(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ed(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new rd(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case rt:t=this.InterpolantFactoryMethodDiscrete;break;case it:t=this.InterpolantFactoryMethodLinear;break;case at:t=this.InterpolantFactoryMethodSmooth;break;case V:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return U(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return rt;case this.InterpolantFactoryMethodLinear:return it;case this.InterpolantFactoryMethodSmooth:return at;case this.InterpolantFactoryMethodBezier:return V}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Su(this.settings)&&(cd(this.settings.inTangents,e),cd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Su(this.settings)&&(ld(this.settings.inTangents,e),ld(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(W(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(W(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){W(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){W(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&bt(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){W(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===at,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Su(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function cd(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function ld(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}sd.prototype.ValueTypeName=``,sd.prototype.TimeBufferType=Float32Array,sd.prototype.ValueBufferType=Float32Array,sd.prototype.DefaultInterpolation=it;var ud=class extends sd{constructor(e,t,n){super(e,t,n)}};ud.prototype.ValueTypeName=`bool`,ud.prototype.ValueBufferType=Array,ud.prototype.DefaultInterpolation=rt,ud.prototype.InterpolantFactoryMethodLinear=void 0,ud.prototype.InterpolantFactoryMethodSmooth=void 0;var dd=class extends sd{constructor(e,t,n,r){super(e,t,n,r)}};dd.prototype.ValueTypeName=`color`;var fd=class extends sd{constructor(e,t,n,r){super(e,t,n,r)}};fd.prototype.ValueTypeName=`number`;var pd=class extends Eu{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)vn.slerpFlat(i,0,a,c-o,a,c,s);return i}},md=class extends sd{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new pd(this.times,this.values,this.getValueSize(),e)}};md.prototype.ValueTypeName=`quaternion`,md.prototype.InterpolantFactoryMethodSmooth=void 0;var hd=class extends sd{constructor(e,t,n){super(e,t,n)}};hd.prototype.ValueTypeName=`string`,hd.prototype.ValueBufferType=Array,hd.prototype.DefaultInterpolation=rt,hd.prototype.InterpolantFactoryMethodLinear=void 0,hd.prototype.InterpolantFactoryMethodSmooth=void 0;var gd=class extends sd{constructor(e,t,n,r){super(e,t,n,r)}};gd.prototype.ValueTypeName=`vector`;var _d=class{constructor(e=``,t=-1,n=[],r=ct){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=cn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(yd(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i.userData=JSON.parse(e.userData||`{}`),i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let e=0,r=n.length;e!==r;++e)t.push(sd.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=Cu(o);o=wu(o,1,c),s=wu(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new fd(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let t=e;n=t.geometry&&t.geometry.animations||t.animations}for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e&&=this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function vd(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return fd;case`vector`:case`vector2`:case`vector3`:case`vector4`:return gd;case`color`:return dd;case`quaternion`:return md;case`bool`:case`boolean`:return ud;case`string`:return hd}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}function yd(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=vd(e.type),n;if(e.times===void 0){let t=[],n=[];Tu(e.keys,t,n,`value`),e.times=t,e.values=n}return n=t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e),Su(e.settings)&&(n.settings={inTangents:xu(e.settings.inTangents,Float32Array),outTangents:xu(e.settings.outTangents,Float32Array)}),n}var bd={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(xd(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!xd(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function xd(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var Sd=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},Cd=class{constructor(e){this.manager=e===void 0?Sd:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Cd.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var wd={},Td=class extends Error{constructor(e,t){super(e),this.response=t}},Ed=class extends Cd{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=bd.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(wd[e]!==void 0){wd[e].push({onLoad:t,onProgress:n,onError:r});return}wd[e]=[],wd[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&U(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=wd[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new Td(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{bd.add(`file:${e}`,t);let n=wd[e];delete wd[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=wd[e];if(n===void 0)throw this.manager.itemError(e),t;delete wd[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},ef=new WeakMap,tf=class extends Cd{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=bd.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=ef.get(a);e===void 0&&(e=[],ef.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=xt(`img`);function s(){l(),t&&t(this);let n=ef.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}ef.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),bd.remove(`image:${e}`);let n=ef.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}ef.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),bd.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},nf=class extends Cd{constructor(e){super(e)}load(e,t,n,r){let i=this,a=new cc,o=new Ed(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setResponseType(`arraybuffer`),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(i.withCredentials),o.load(e,function(e){let n;try{n=i.parse(e)}catch(e){r===void 0?W(e):r(e);return}i._applyTexData(a,n),t&&t(a,n)},n,r),a}createDataTexture(e){let t=new cc;return this._applyTexData(t,this.parse(e)),t}_applyTexData(e,t){t.image===void 0?t.data!==void 0&&(e.image.width=t.width,e.image.height=t.height,e.image.data=t.data):e.image=t.image,e.wrapS=t.wrapS===void 0?n:t.wrapS,e.wrapT=t.wrapT===void 0?n:t.wrapT,e.magFilter=t.magFilter===void 0?s:t.magFilter,e.minFilter=t.minFilter===void 0?s:t.minFilter,e.anisotropy=t.anisotropy===void 0?1:t.anisotropy,t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.mipmaps!==void 0&&(e.mipmaps=t.mipmaps,e.minFilter=l),t.mipmapCount===1&&(e.minFilter=s),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),e.needsUpdate=!0}},rf=class extends Cd{constructor(e){super(e)}load(e,t,n,r){let i=new sr,a=new tf(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},af=class extends fi{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new J(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},of=new q,sf=new G,cf=new G,lf=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _n(512,512),this.mapType=u,this.map=null,this.mapPass=null,this.matrix=new q,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wc,this._frameExtents=new _n(1,1),this._viewportCount=1,this._viewports=[new cr(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;sf.setFromMatrixPosition(e.matrixWorld),t.position.copy(sf),cf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(cf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){of.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(of,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(of)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},uf=new G,df=new vn,ff=new G,pf=class extends fi{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new q,this.projectionMatrix=new q,this.projectionMatrixInverse=new q,this.coordinateSystem=vt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(uf,df,ff),ff.x===1&&ff.y===1&&ff.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uf,df,ff.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(uf,df,ff),ff.x===1&&ff.y===1&&ff.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uf,df,ff.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},mf=new G,hf=new _n,gf=new _n,_f=class extends pf{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=sn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(on*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return sn*2*Math.atan(Math.tan(on*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){mf.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(mf.x,mf.y).multiplyScalar(-e/mf.z),mf.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(mf.x,mf.y).multiplyScalar(-e/mf.z)}getViewSize(e,t){return this.getViewBounds(e,hf,gf),t.subVectors(gf,hf)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(on*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},vf=class extends lf{constructor(){super(new _f(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=sn*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},yf=class extends af{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(fi.DEFAULT_UP),this.updateMatrix(),this.target=new fi,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new vf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},bf=class extends lf{constructor(){super(new _f(90,1,.5,500)),this.isPointLightShadow=!0}},xf=class extends af{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new bf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Sf=class extends pf{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Cf=class extends lf{constructor(){super(new Sf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},wf=class extends af{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(fi.DEFAULT_UP),this.updateMatrix(),this.target=new fi,this.shadow=new Cf}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Tf=class{static extractUrlBase(e){let t=e.lastIndexOf(`/`);return t===-1?`./`:e.slice(0,t+1)}static resolveURL(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Ef=class extends bo{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},ep=new WeakMap,tp=class extends Cd{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&U(`ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&U(`ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=bd.get(`image-bitmap:${e}`);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{ep.has(a)===!0?(r&&r(ep.get(a)),i.manager.itemError(e),i.manager.itemEnd(e)):(t&&t(n),i.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!==`anonymous`?`include`:`same-origin`,o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign({},i.options,{colorSpaceConversion:`none`}))}).then(function(n){return bd.add(`image-bitmap:${e}`,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),ep.set(s,t),bd.remove(`image-bitmap:${e}`),i.manager.itemError(e),i.manager.itemEnd(e)});bd.add(`image-bitmap:${e}`,s),i.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},np=-90,rp=1,ip=class extends fi{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new _f(np,rp,e,t);r.layers=this.layers,this.add(r);let i=new _f(np,rp,e,t);i.layers=this.layers,this.add(i);let a=new _f(np,rp,e,t);a.layers=this.layers,this.add(a);let o=new _f(np,rp,e,t);o.layers=this.layers,this.add(o);let s=new _f(np,rp,e,t);s.layers=this.layers,this.add(s);let c=new _f(np,rp,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ap=class extends _f{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},op=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let r,i,a;switch(t){case`quaternion`:r=this._slerp,i=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case`string`:case`bool`:r=this._select,i=this._select,a=this._setAdditiveIdentityOther,this.buffer=Array(n*5);break;default:r=this._lerp,i=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=r,this._mixBufferRegionAdditive=i,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,r=this.valueSize,i=e*r+r,a=this.cumulativeWeight;if(a===0){for(let e=0;e!==r;++e)n[i+e]=n[e];a=t}else{a+=t;let e=t/a;this._mixBufferRegion(n,i,0,e,r)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,r=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,r,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,r=e*t+t,i=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,i<1){let e=t*this._origIndex;this._mixBufferRegion(n,r,e,1-i,t)}a>0&&this._mixBufferRegionAdditive(n,r,this._addIndex*t,1,t);for(let e=t,i=t+t;e!==i;++e)if(n[e]!==n[e+t]){o.setValue(n,r);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,r=n*this._origIndex;e.getValue(t,r);for(let e=n,i=r;e!==i;++e)t[e]=t[r+e%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,r,i){if(r>=.5)for(let r=0;r!==i;++r)e[t+r]=e[n+r]}_slerp(e,t,n,r){vn.slerpFlat(e,t,e,t,e,n,r)}_slerpAdditive(e,t,n,r,i){let a=this._workIndex*i;vn.multiplyQuaternionsFlat(e,a,e,t,e,n),vn.slerpFlat(e,t,e,t,e,a,r)}_lerp(e,t,n,r,i){let a=1-r;for(let o=0;o!==i;++o){let i=t+o;e[i]=e[i]*a+e[n+o]*r}}_lerpAdditive(e,t,n,r,i){for(let a=0;a!==i;++a){let i=t+a;e[i]=e[i]+e[n+a]*r}}},sp=RegExp(`[\\[\\]\\.:\\/]`,`g`),cp=`[^\\[\\]\\.:\\/]`,lp=`((?:WC+[\\/:])*)`.replace(`WC`,cp),up=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,cp),dp=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,cp),fp=RegExp(`^`+lp+`([^\\[\\]:\\/]+)?`+up+dp+`$`),pp=[`material`,`materials`,`bones`,`map`],mp=class{constructor(e,t,n){let r=n||hp.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},hp=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(sp,``)}static parseTrackName(e){let t=fp.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);pp.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){U(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){W(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){W(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){W(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){W(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){W(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){W(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){W(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){W(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){W(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){W(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};hp.Composite=mp,hp.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},hp.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},hp.prototype.GetterByBindingType=[hp.prototype._getValue_direct,hp.prototype._getValue_array,hp.prototype._getValue_arrayElement,hp.prototype._getValue_toArray],hp.prototype.SetterByBindingTypeAndVersioning=[[hp.prototype._setValue_direct,hp.prototype._setValue_direct_setNeedsUpdate,hp.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[hp.prototype._setValue_array,hp.prototype._setValue_array_setNeedsUpdate,hp.prototype._setValue_array_setMatrixWorldNeedsUpdate],[hp.prototype._setValue_arrayElement,hp.prototype._setValue_arrayElement_setNeedsUpdate,hp.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[hp.prototype._setValue_fromArray,hp.prototype._setValue_fromArray_setNeedsUpdate,hp.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var gp=class{constructor(e,t,n=null,r=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=r;let i=t.tracks,a=i.length,o=Array(a),s={endingStart:ot,endingEnd:ot};for(let e=0;e!==a;++e){let t=i[e].createInterpolant(null);o[e]=t,t.settings=s}this._interpolantSettings=s,this._interpolants=o,this._propertyBindings=Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=nt,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let n=this._clip.duration,r=e._clip.duration,i=r/n,a=n/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,i,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let r=this._mixer,i=r.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=r._lendControlInterpolant(),this._timeScaleInterpolant=o);let s=o.parameterPositions,c=o.sampleValues;return s[0]=i,s[1]=i+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,r){if(!this.enabled){this._updateWeight(e);return}let i=this._startTime;if(i!==null){let r=(e-i)*n;r<0||n===0?t=0:(this._startTime=null,t=n*r)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let e=this._interpolants,t=this._propertyBindings;switch(this.blendMode){case lt:for(let n=0,r=e.length;n!==r;++n)e[n].evaluate(a),t[n].accumulateAdditive(o);break;case ct:default:for(let n=0,i=e.length;n!==i;++n)e[n].evaluate(a),t[n].accumulate(r,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(this.stopFading(),r===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,r=this.time+e,i=this._loopCount,a=n===B;if(e===0)return i===-1?r:a&&(i&1)==1?t-r:r;if(n===2200){i===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(r>=t)r=t;else if(r<0)r=0;else{this.time=r;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=r,this._mixer.dispatchEvent({type:`finished`,action:this,direction:e<0?-1:1})}}else{if(i===-1&&(e>=0?(i=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),r>=t||r<0){let n=Math.floor(r/t);r-=t*n,i+=Math.abs(n);let o=this.repetitions-i;if(o<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,r=e>0?t:0,this.time=r,this._mixer.dispatchEvent({type:`finished`,action:this,direction:e>0?1:-1});else{if(o===1){let t=e<0;this._setEndings(t,!t,a)}else this._setEndings(!1,!1,a);this._loopCount=i,this.time=r,this._mixer.dispatchEvent({type:`loop`,action:this,loopDelta:n})}}else this._loopCount=i,this.time=r;if(a&&(i&1)==1)return t-r}return r}_setEndings(e,t,n){let r=this._interpolantSettings;n?(r.endingStart=H,r.endingEnd=H):(r.endingStart=e?this.zeroSlopeAtStart?H:ot:st,r.endingEnd=t?this.zeroSlopeAtEnd?H:ot:st)}_scheduleFading(e,t,n){let r=this._mixer,i=r.time,a=this._weightInterpolant;a===null&&(a=r._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,s=a.sampleValues;return o[0]=i,s[0]=t,o[1]=i+e,s[1]=n,this}},_p=new Float32Array(1),vp=class extends nn{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,r=e._clip.tracks,i=r.length,a=e._propertyBindings,o=e._interpolants,s=n.uuid,c=this._bindingsByRootAndName,l=c[s];l===void 0&&(l={},c[s]=l);for(let e=0;e!==i;++e){let i=r[e],c=i.name,u=l[c];if(u!==void 0)++u.referenceCount,a[e]=u;else{if((u=a[e])!==void 0){u._cacheIndex===null&&(++u.referenceCount,this._addInactiveBinding(u,s,c));continue}let r=t&&t._propertyBindings[e].binding.parsedPath;u=new op(hp.create(n,c,r),i.ValueTypeName,i.getValueSize()),++u.referenceCount,this._addInactiveBinding(u,s,c),a[e]=u}o[e].resultBuffer=u.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let t=(e._localRoot||this._root).uuid,n=e._clip.uuid,r=this._actionsByClip[n];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,n,t)}let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];n.useCount++===0&&(this._lendBinding(n),n.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];--n.useCount===0&&(n.restoreOriginalState(),this._takeBackBinding(n))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let r=this._actions,i=this._actionsByClip,a=i[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,i[t]=a;else{let t=a.knownActions;e._byClipCacheIndex=t.length,t.push(e)}e._cacheIndex=r.length,r.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],r=e._cacheIndex;n._cacheIndex=r,t[r]=n,t.pop(),e._cacheIndex=null;let i=e._clip.uuid,a=this._actionsByClip,o=a[i],s=o.knownActions,c=s[s.length-1],l=e._byClipCacheIndex;c._byClipCacheIndex=l,s[l]=c,s.pop(),e._byClipCacheIndex=null;let u=o.actionByRoot,d=(e._localRoot||this._root).uuid;delete u[d],s.length===0&&delete a[i],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];--n.referenceCount===0&&this._removeInactiveBinding(n)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,r=this._nActiveActions++,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,r=--this._nActiveActions,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_addInactiveBinding(e,t,n){let r=this._bindingsByRootAndName,i=this._bindings,a=r[t];a===void 0&&(a={},r[t]=a),a[n]=e,e._cacheIndex=i.length,i.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,r=n.rootNode.uuid,i=n.path,a=this._bindingsByRootAndName,o=a[r],s=t[t.length-1],c=e._cacheIndex;s._cacheIndex=c,t[c]=s,t.pop(),delete o[i],Object.keys(o).length===0&&delete a[r]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,r=this._nActiveBindings++,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,r=--this._nActiveBindings,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new td(new Float32Array(2),new Float32Array(2),1,_p),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,r=--this._nActiveControlInterpolants,i=t[r];e.__cacheIndex=r,t[r]=e,i.__cacheIndex=n,t[n]=i}clipAction(e,t,n){let r=t||this._root,i=r.uuid,a=typeof e==`string`?_d.findByName(r,e):e,o=a===null?e:a.uuid,s=this._actionsByClip[o],c=null;if(n===void 0&&(n=a===null?ct:a.blendMode),s!==void 0){let e=s.actionByRoot[i];if(e!==void 0&&e.blendMode===n)return e;c=s.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let l=new gp(this,a,t,n);return this._bindAction(l,c),this._addInactiveAction(l,o,i),l}existingAction(e,t){let n=t||this._root,r=n.uuid,i=typeof e==`string`?_d.findByName(n,e):e,a=i?i.uuid:e,o=this._actionsByClip[a];return o===void 0?null:o.actionByRoot[r]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,r=this.time+=e,i=Math.sign(e),a=this._accuIndex^=1;for(let o=0;o!==n;++o)t[o]._update(r,e,i,a);let o=this._bindings,s=this._nActiveBindings;for(let e=0;e!==s;++e)o[e].apply(a);return this}setTime(e){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,r=this._actionsByClip,i=r[n];if(i!==void 0){let e=i.knownActions;for(let n=0,r=e.length;n!==r;++n){let r=e[n];this._deactivateAction(r);let i=r._cacheIndex,a=t[t.length-1];r._cacheIndex=null,r._byClipCacheIndex=null,a._cacheIndex=i,t[i]=a,t.pop(),this._removeInactiveBindingsForAction(r)}delete r[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let e in n){let r=n[e].actionByRoot[t];r!==void 0&&(this._deactivateAction(r),this._removeInactiveAction(r))}let r=this._bindingsByRootAndName[t];if(r!==void 0)for(let e in r){let t=r[e];t.restoreOriginalState(),this._removeInactiveBinding(t)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});var yp=new G,bp=new G,xp=new G,Sp=new G,Cp=new G,wp=new G,Tp=new G,Ep=class{constructor(e=new G,t=new G){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){yp.subVectors(e,this.start),bp.subVectors(this.end,this.start);let n=bp.dot(bp);if(n===0)return 0;let r=bp.dot(yp)/n;return t&&(r=ln(r,0,1)),r}closestPointToPoint(e,t,n){let r=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(r).add(this.start)}distanceSqToLine3(e,t=wp,n=Tp){let r=1e-8*1e-8,i,a,o=this.start,s=e.start,c=this.end,l=e.end;xp.subVectors(c,o),Sp.subVectors(l,s),Cp.subVectors(o,s);let u=xp.dot(xp),d=Sp.dot(Sp),f=Sp.dot(Cp);if(u<=r&&d<=r)return t.copy(o),n.copy(s),t.distanceToSquared(n);if(u<=r)i=0,a=f/d,a=ln(a,0,1);else{let e=xp.dot(Cp);if(d<=r)a=0,i=ln(-e/u,0,1);else{let t=xp.dot(Sp),n=u*d-t*t;i=n===0?0:ln((t*f-e*d)/n,0,1),(a=(t*i+f)/d)<0?(a=0,i=ln(-e/u,0,1)):a>1&&(a=1,i=ln((t-e)/u,0,1))}}return t.copy(o).addScaledVector(xp,i),n.copy(s).addScaledVector(Sp,a),t.distanceToSquared(n)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function em(e,t,n,r){let i=tm(r);switch(n){case C:return e*t;case O:case k:return e*t/i.components*i.byteLength;case A:case j:return e*t*2/i.components*i.byteLength;case w:return e*t*3/i.components*i.byteLength;case T:case M:return e*t*4/i.components*i.byteLength;case N:case P:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case F:case I:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case L:case ne:return Math.max(e,16)*Math.max(t,8)/4;case ee:case te:return Math.max(e,8)*Math.max(t,8)/2;case re:case R:case z:case ae:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ie:case oe:case se:case ce:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case le:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ue:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case de:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case fe:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case pe:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case me:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case he:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ge:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case ve:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case ye:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case be:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case xe:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Se:case Ce:case we:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Te:case Ee:return Math.ceil(e/4)*Math.ceil(t/4)*8;case et:case tt:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function tm(e){switch(e){case u:case d:return{byteLength:1,components:1};case p:case f:case _:return{byteLength:2,components:1};case v:case y:return{byteLength:2,components:4};case h:case m:case g:return{byteLength:4,components:1};case x:case S:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?U(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function nm(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function rm(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var im={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
				#ifdef ENVMAP_TYPE_PMREM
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
		return vec3( texture2D( gradientMap, coord ).r );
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
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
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
}`},Y={common:{diffuse:{value:new J(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new K},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new K}},envmap:{envMap:{value:null},envMapRotation:{value:new K},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new K}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new K}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new K},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new K},normalScale:{value:new _n(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new K},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new K}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new K}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new K}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new J(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new J(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0},uvTransform:{value:new K}},sprite:{diffuse:{value:new J(0xffffff)},opacity:{value:1},center:{value:new _n(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new K},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0}}},am={basic:{uniforms:cu([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.fog]),vertexShader:im.meshbasic_vert,fragmentShader:im.meshbasic_frag},lambert:{uniforms:cu([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new J(0)},envMapIntensity:{value:1}}]),vertexShader:im.meshlambert_vert,fragmentShader:im.meshlambert_frag},phong:{uniforms:cu([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new J(0)},specular:{value:new J(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:im.meshphong_vert,fragmentShader:im.meshphong_frag},standard:{uniforms:cu([Y.common,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.roughnessmap,Y.metalnessmap,Y.fog,Y.lights,{emissive:{value:new J(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:im.meshphysical_vert,fragmentShader:im.meshphysical_frag},toon:{uniforms:cu([Y.common,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.gradientmap,Y.fog,Y.lights,{emissive:{value:new J(0)}}]),vertexShader:im.meshtoon_vert,fragmentShader:im.meshtoon_frag},matcap:{uniforms:cu([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,{matcap:{value:null}}]),vertexShader:im.meshmatcap_vert,fragmentShader:im.meshmatcap_frag},points:{uniforms:cu([Y.points,Y.fog]),vertexShader:im.points_vert,fragmentShader:im.points_frag},dashed:{uniforms:cu([Y.common,Y.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:im.linedashed_vert,fragmentShader:im.linedashed_frag},depth:{uniforms:cu([Y.common,Y.displacementmap]),vertexShader:im.depth_vert,fragmentShader:im.depth_frag},normal:{uniforms:cu([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,{opacity:{value:1}}]),vertexShader:im.meshnormal_vert,fragmentShader:im.meshnormal_frag},sprite:{uniforms:cu([Y.sprite,Y.fog]),vertexShader:im.sprite_vert,fragmentShader:im.sprite_frag},background:{uniforms:{uvTransform:{value:new K},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:im.background_vert,fragmentShader:im.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new K}},vertexShader:im.backgroundCube_vert,fragmentShader:im.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:im.cube_vert,fragmentShader:im.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:im.equirect_vert,fragmentShader:im.equirect_frag},distance:{uniforms:cu([Y.common,Y.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:im.distance_vert,fragmentShader:im.distance_frag},shadow:{uniforms:cu([Y.lights,Y.fog,{color:{value:new J(0)},opacity:{value:1}}]),vertexShader:im.shadow_vert,fragmentShader:im.shadow_frag}};am.physical={uniforms:cu([am.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new K},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new K},clearcoatNormalScale:{value:new _n(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new K},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new K},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new K},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new K},sheen:{value:0},sheenColor:{value:new J(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new K},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new K},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new K},transmissionSamplerSize:{value:new _n},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new K},attenuationDistance:{value:0},attenuationColor:{value:new J(0)},specularColor:{value:new J(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new K},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new K},anisotropyVector:{value:new _n},anisotropyMap:{value:null},anisotropyMapTransform:{value:new K}}]),vertexShader:im.meshphysical_vert,fragmentShader:im.meshphysical_frag};var om={r:0,b:0,g:0},sm=new q,cm=new K;cm.set(-1,0,0,0,1,0,0,0,1);function lm(e,t,n,r,i,a){let o=new J(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t,r){t.getRGB(om,du(e)),n.buffers.color.setClear(om.r,om.g,om.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,m(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,m(o,s)},render:function(t){let r=!1,i=p(t);i===null?m(o,s):i&&i.isColor&&(m(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new xs(new nu(1,1,1),new hu({name:`BackgroundCubeMaterial`,uniforms:su(am.backgroundCube.uniforms),vertexShader:am.backgroundCube.vertexShader,fragmentShader:am.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(sm.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(cm),l.material.toneMapped=wn.getTransfer(i.colorSpace)!==mt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new xs(new au(2,2),new hu({name:`BackgroundMaterial`,uniforms:su(am.background.uniforms),vertexShader:am.background.vertexShader,fragmentShader:am.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=wn.getTransfer(i.colorSpace)!==mt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function um(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function dm(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function fm(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(U(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&U(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&U(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function pm(e){let t=this,n=null,r=0,i=!1,a=!1,o=new ts,s=new K,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var mm=class extends ur{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new wl(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new nu(5,5,5),i=new hu({name:`CubemapFromEquirect`,uniforms:su(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new xs(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=s),new ip(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},hm=256,gm=3,_m=20,vm=256,ym=16,bm=3,xm=new G,Sm=new J,Cm=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ip(1,10,null),this._boxMesh=new xs(new nu(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=xm}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Sm));let h=new ip(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(hm,fn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?hm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=wm(e,!1,!1),n=Math.log2(e)-gm;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=wm(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=rh()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=nh()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Em(),this._integrationMaterial=eh());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/ym);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-bm)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(vm*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=th());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function wm(e,t,n){return new mm(e,{minFilter:l,generateMipmaps:t,type:_,colorSpace:ft,depthBuffer:n})}function Tm(e,t,n){return new hu({name:e,uniforms:t,vertexShader:im.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Em(){return Tm(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function eh(){return Tm(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ym}},`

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
	`)}function th(){return Tm(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${_m}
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
	`)}function nh(){return Tm(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function rh(){return Tm(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ih(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new mm(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new Cm(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new Cm(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function ah(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Et(`WebGLRenderer: `+e+` extension not supported.`),t}}}function oh(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?oo:ao)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function sh(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function ch(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:W(`WebGLInfo: Unknown draw mode:`,r)}}}}function lh(e,t,n){let r=new WeakMap,i=new cr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),_=new dr(h,p,m,u);_.type=g,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new _n(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function uh(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var dh={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function fh(e,t,n,r,i,a){let o=new ur(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new bo;u.setAttribute(`position`,new so([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new so([0,2,0,0,2,0],2));let d=new gu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new xs(u,d),p=new Sf(-1,1,1,-1,0,1),m=null,h=null,g=!1,v,y=null,x=[],S=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new ur(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}),c=new ur(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new El(t,n),a===!0&&(l.format=D,l.type=b)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&x.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e,t){e.toneMapping=v,g=!0;let n=o,r=s;for(let i=0;i<x.length;i++){let a=x[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},wn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=dh[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(y),e.render(f,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var ph=new sr,mh=new El(1,1),hh=new eu(1),gh=new dr,_h=new fr,vh=new wl,yh=[],bh=[],xh=new Float32Array(16),Sh=new Float32Array(9),Ch=new Float32Array(4);function wh(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=yh[i];if(a===void 0&&(a=new Float32Array(i),yh[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Th(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Eh(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function eg(e,t){let n=bh[t];n===void 0&&(n=new Int32Array(t),bh[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function tg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function ng(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Th(n,t))return;e.uniform2fv(this.addr,t),Eh(n,t)}}function rg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Th(n,t))return;e.uniform3fv(this.addr,t),Eh(n,t)}}function ig(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Th(n,t))return;e.uniform4fv(this.addr,t),Eh(n,t)}}function ag(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Th(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Eh(n,t)}else{if(Th(n,r))return;Ch.set(r),e.uniformMatrix2fv(this.addr,!1,Ch),Eh(n,r)}}function og(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Th(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Eh(n,t)}else{if(Th(n,r))return;Sh.set(r),e.uniformMatrix3fv(this.addr,!1,Sh),Eh(n,r)}}function sg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Th(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Eh(n,t)}else{if(Th(n,r))return;xh.set(r),e.uniformMatrix4fv(this.addr,!1,xh),Eh(n,r)}}function cg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function lg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Th(n,t))return;e.uniform2iv(this.addr,t),Eh(n,t)}}function ug(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Th(n,t))return;e.uniform3iv(this.addr,t),Eh(n,t)}}function dg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Th(n,t))return;e.uniform4iv(this.addr,t),Eh(n,t)}}function fg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function pg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Th(n,t))return;e.uniform2uiv(this.addr,t),Eh(n,t)}}function mg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Th(n,t))return;e.uniform3uiv(this.addr,t),Eh(n,t)}}function hg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Th(n,t))return;e.uniform4uiv(this.addr,t),Eh(n,t)}}function gg(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function _g(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?gg(mh):ph,n.setTexture2D(t||a,i)}function vg(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||_h,i)}function yg(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?gg(hh):vh,n.setTextureCube(t||a,i)}function bg(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||gh,i)}function xg(e){switch(e){case 5126:return tg;case 35664:return ng;case 35665:return rg;case 35666:return ig;case 35674:return ag;case 35675:return og;case 35676:return sg;case 5124:case 35670:return cg;case 35667:case 35671:return lg;case 35668:case 35672:return ug;case 35669:case 35673:return dg;case 5125:return fg;case 36294:return pg;case 36295:return mg;case 36296:return hg;case 35678:case 36198:case 36298:case 36306:case 35682:return _g;case 35679:case 36299:case 36307:return vg;case 35680:case 36300:case 36308:case 36293:return yg;case 36289:case 36303:case 36311:case 36292:return bg}}function Sg(e,t){e.uniform1fv(this.addr,t)}function Cg(e,t){let n=wh(t,this.size,2);e.uniform2fv(this.addr,n)}function wg(e,t){let n=wh(t,this.size,3);e.uniform3fv(this.addr,n)}function Tg(e,t){let n=wh(t,this.size,4);e.uniform4fv(this.addr,n)}function Eg(e,t){let n=wh(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function e_(e,t){let n=wh(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function t_(e,t){let n=wh(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function n_(e,t){e.uniform1iv(this.addr,t)}function r_(e,t){e.uniform2iv(this.addr,t)}function i_(e,t){e.uniform3iv(this.addr,t)}function a_(e,t){e.uniform4iv(this.addr,t)}function o_(e,t){e.uniform1uiv(this.addr,t)}function s_(e,t){e.uniform2uiv(this.addr,t)}function c_(e,t){e.uniform3uiv(this.addr,t)}function l_(e,t){e.uniform4uiv(this.addr,t)}function u_(e,t,n){let r=this.cache,i=t.length,a=eg(n,i),o;Th(r,a)||(e.uniform1iv(this.addr,a),Eh(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?gg(mh):ph;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function d_(e,t,n){let r=this.cache,i=t.length,a=eg(n,i);Th(r,a)||(e.uniform1iv(this.addr,a),Eh(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||_h,a[e])}function f_(e,t,n){let r=this.cache,i=t.length,a=eg(n,i),o;Th(r,a)||(e.uniform1iv(this.addr,a),Eh(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?gg(hh):vh;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function p_(e,t,n){let r=this.cache,i=t.length,a=eg(n,i);Th(r,a)||(e.uniform1iv(this.addr,a),Eh(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||gh,a[e])}function m_(e){switch(e){case 5126:return Sg;case 35664:return Cg;case 35665:return wg;case 35666:return Tg;case 35674:return Eg;case 35675:return e_;case 35676:return t_;case 5124:case 35670:return n_;case 35667:case 35671:return r_;case 35668:case 35672:return i_;case 35669:case 35673:return a_;case 5125:return o_;case 36294:return s_;case 36295:return c_;case 36296:return l_;case 35678:case 36198:case 36298:case 36306:case 35682:return u_;case 35679:case 36299:case 36307:return d_;case 35680:case 36300:case 36308:case 36293:return f_;case 36289:case 36303:case 36311:case 36292:return p_}}var h_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=xg(t.type)}},g_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=m_(t.type)}},__=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},v_=/(\w+)(\])?(\[|\.)?/g;function y_(e,t){e.seq.push(t),e.map[t.id]=t}function b_(e,t,n){let r=e.name,i=r.length;for(v_.lastIndex=0;;){let a=v_.exec(r),o=v_.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){y_(n,l===void 0?new h_(s,e,t):new g_(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new __(s),y_(n,e)),n=e}}}var x_=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);b_(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function S_(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var C_=37297,w_=0;function T_(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var E_=new K;function e1(e){wn._getMatrix(E_,wn.workingColorSpace,e);let t=`mat3( ${E_.elements.map(e=>e.toFixed(4))} )`;switch(wn.getTransfer(e)){case pt:return[t,`LinearTransferOETF`];case mt:return[t,`sRGBTransferOETF`];default:return U(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function t1(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+T_(e.getShaderSource(t),r)}return i}var n1={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},r1=new G;function i1(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function a1(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function o1(e){return e!==``}function s1(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function c1(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var l1=/^[ \t]*#include +<([\w\d./]+)>/gm;function u1(e){return e.replace(l1,d1)}function d1(e,t){let n=im[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return u1(n)}var f1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function p1(e){return e.replace(f1,m1)}function m1(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function h1(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var g1={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},_1={302:`ENVMAP_MODE_REFRACTION`},v1={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function y1(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return g1[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:_1[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:v1[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(o1).join(`
`),p=i1(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(o1).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(o1).join(`
`)).length>0&&(g+=`
`)):(h=[h1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(o1).join(`
`),g=[h1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:im.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=n1[t];return n===void 0?(U(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,im.colorspace_pars_fragment,function(e,t){let n=e1(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(wn.getLuminanceCoefficients(r1),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${r1.x.toFixed(4)}, ${r1.y.toFixed(4)}, ${r1.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(o1).join(`
`)),o=u1(o),o=s1(o,n),o=c1(o,n),s=u1(s),s=s1(s,n),s=c1(s,n),o=p1(o),s=p1(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=S_(i,i.VERTEX_SHADER,v),x=S_(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=t1(i,b,`vertex`),n=t1(i,x,`fragment`);W(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):U(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new x_(i,m),w=a1(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,C_)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=w_++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var b1=0,x1=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new S1(e),t.set(e,n)),n}},S1=class{constructor(e){this.id=b1++,this.code=e,this.usedTimes=0}};function C1(e,t,n,r,i,a){let o=new Cr,s=new x1,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&U(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=am[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,P=m.isBatchedMesh===!0,F=!!i.map,I=!!i.matcap,ee=!!x,L=ee&&x.isPMREMTexture===!0,te=!!i.aoMap,ne=!!i.lightMap,re=!!i.bumpMap&&i.wireframe===!1,R=!!i.normalMap,ie=!!i.displacementMap,z=!!i.emissiveMap,ae=!!i.metalnessMap,oe=!!i.roughnessMap,se=i.anisotropy>0,ce=i.clearcoat>0,le=i.diffuseRoughness>0,ue=i.dispersion>0,de=i.retroreflectivity>0,fe=i.iridescence>0,pe=i.sheen>0,me=i.transmission>0,he=se&&!!i.anisotropyMap,ge=ce&&!!i.clearcoatMap,_e=ce&&!!i.clearcoatNormalMap,ve=ce&&!!i.clearcoatRoughnessMap,ye=le&&!!i.diffuseRoughnessMap,be=fe&&!!i.iridescenceMap,xe=fe&&!!i.iridescenceThicknessMap,Se=pe&&!!i.sheenColorMap,Ce=pe&&!!i.sheenRoughnessMap,we=!!i.specularMap,Te=!!i.specularColorMap,Ee=!!i.specularIntensityMap,et=me&&!!i.transmissionMap,tt=me&&!!i.thicknessMap,nt=!!i.gradientMap,B=!!i.alphaMap,rt=i.alphaTest>0,it=!!i.alphaHash,at=!!i.extensions,V=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(V=e.toneMapping);let ot=L?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,H={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:P,batchingColor:P&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:wn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:F,matcap:I,envMap:ee,envMapMode:ee&&x.mapping,envMapPMREM:L,envMapMaxLod:L?ot.length-1:null,envMapSize:L?ot[0].width:null,aoMap:te,lightMap:ne,bumpMap:re,normalMap:R,displacementMap:ie,emissiveMap:z,normalMapObjectSpace:R&&i.normalMapType===1,normalMapTangentSpace:R&&i.normalMapType===0,packedNormalMap:R&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ae,roughnessMap:oe,anisotropy:se,anisotropyMap:he,clearcoat:ce,clearcoatMap:ge,clearcoatNormalMap:_e,clearcoatRoughnessMap:ve,diffuseRoughness:le,diffuseRoughnessMap:ye,dispersion:ue,retroreflection:de,iridescence:fe,iridescenceMap:be,iridescenceThicknessMap:xe,sheen:pe,sheenColorMap:Se,sheenRoughnessMap:Ce,specularMap:we,specularColorMap:Te,specularIntensityMap:Ee,transmission:me,transmissionMap:et,thicknessMap:tt,gradientMap:nt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:B,alphaTest:rt,alphaHash:it,combine:i.combine,mapUv:F&&p(i.map.channel),aoMapUv:te&&p(i.aoMap.channel),lightMapUv:ne&&p(i.lightMap.channel),bumpMapUv:re&&p(i.bumpMap.channel),normalMapUv:R&&p(i.normalMap.channel),displacementMapUv:ie&&p(i.displacementMap.channel),emissiveMapUv:z&&p(i.emissiveMap.channel),metalnessMapUv:ae&&p(i.metalnessMap.channel),roughnessMapUv:oe&&p(i.roughnessMap.channel),anisotropyMapUv:he&&p(i.anisotropyMap.channel),clearcoatMapUv:ge&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:_e&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ve&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ye&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:be&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Ce&&p(i.sheenRoughnessMap.channel),specularMapUv:we&&p(i.specularMap.channel),specularColorMapUv:Te&&p(i.specularColorMap.channel),specularIntensityMapUv:Ee&&p(i.specularIntensityMap.channel),transmissionMapUv:et&&p(i.transmissionMap.channel),thicknessMapUv:tt&&p(i.thicknessMap.channel),alphaMapUv:B&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(R||se),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(F||B),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&R===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:V,decodeVideoTexture:F&&i.map.isVideoTexture===!0&&wn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:z&&i.emissiveMap.isVideoTexture===!0&&wn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:at&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(at&&i.extensions.multiDraw===!0||P)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return H.vertexUv1s=c.has(1),H.vertexUv2s=c.has(2),H.vertexUv3s=c.has(3),c.clear(),H},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(m(n,t),h(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=am[t];n=fu.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new y1(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function w1(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function T1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function E1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function e0(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||T1),r.length>1&&r.sort(t||E1),i.length>1&&i.sort(t||E1)}}}function t0(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new e0,e.set(t,[i])):n>=r.length?(i=new e0,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function n0(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new G,color:new J};break;case`SpotLight`:n={position:new G,direction:new G,color:new J,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new G,color:new J,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new G,skyColor:new J,groundColor:new J};break;case`RectAreaLight`:n={color:new J,position:new G,halfWidth:new G,halfHeight:new G}}return e[t.id]=n,n}}}function r0(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _n};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _n,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var i0=0;function a0(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function o0(e){let t=new n0,n=r0(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new G);let i=new G,a=new q,o=new q;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(a0);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Y.LTC_FLOAT_1,r.rectAreaLTC2=Y.LTC_FLOAT_2):(r.rectAreaLTC1=Y.LTC_HALF_1,r.rectAreaLTC2=Y.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=i0++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function s0(e){let t=new o0(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function c0(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new s0(e),t.set(n,[a])):r>=i.length?(a=new s0(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var l0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,u0=`uniform sampler2D shadow_pass;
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
}`,d0=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],f0=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],p0=new q,m0=new G,h0=new G;function g0(e,t,n){let r=new wc,a=new _n,o=new _n,c=new cr,l=new yu,u=new bu,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new hu({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _n},radius:{value:4}},vertexShader:l0,fragmentShader:u0}),v=m.clone();v.defines.HORIZONTAL_PASS=1;let y=new bo;y.setAttribute(`position`,new io(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new xs(y,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(U(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){U(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),o.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(o.x=Math.floor(f/y.x),a.x=o.x*y.x,p.mapSize.x=o.x),a.y>f&&(o.y=Math.floor(f/y.y),a.y=o.y*y.y,p.mapSize.y=o.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){U(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new ur(a.x,a.y,{format:A,type:_,minFilter:s,magFilter:s,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new El(a.x,a.y,g),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=E,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i}else d.isPointLight?(p.map=new mm(a.x),p.map.depthTexture=new eu(a.x,h)):(p.map=new ur(a.x,a.y),p.map.depthTexture=new El(a.x,a.y,h)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=E,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=s,p.map.depthTexture.magFilter=s):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),m0.setFromMatrixPosition(d.matrixWorld),e.position.copy(m0),h0.copy(e.position),h0.add(d0[t]),e.up.copy(f0[t]),e.lookAt(h0),e.updateMatrixWorld(),n.makeTranslation(-m0.x,-m0.y,-m0.z),p0.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(p0,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),m.viewport(c)}r=p.getFrustum(t),T(n,l,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new ur(a.x,a.y,{format:A,type:_}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,m,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function _0(e,t){let n=new function(){let t=!1,n=new cr,r=null,i=new cr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?re(e.DEPTH_TEST):R(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=tn[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?re(e.STENCIL_TEST):R(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new J(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,P={},F=e.getParameter(e.SCISSOR_BOX),I=e.getParameter(e.VIEWPORT),ee=new cr().fromArray(F),L=new cr().fromArray(I);function te(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ne={};ne[e.TEXTURE_2D]=te(e.TEXTURE_2D,e.TEXTURE_2D,1),ne[e.TEXTURE_CUBE_MAP]=te(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ne[e.TEXTURE_2D_ARRAY]=te(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ne[e.TEXTURE_3D]=te(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),re(e.DEPTH_TEST),r.setFunc(3),oe(!1),se(1),re(e.CULL_FACE),ae(0);function re(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function R(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ie={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ie[103]=e.MIN,ie[104]=e.MAX;let z={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ae(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(R(e.BLEND),p=!1);else if(p===!1&&(re(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:W(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:W(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:W(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:W(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ie[n],ie[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(z[r],z[i],z[o],z[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function oe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function se(t){t===0?R(e.CULL_FACE):(re(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function ce(t,n,i){t?(re(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):R(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:re,disable:R,bindFramebuffer:function(t,n){return l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,t===e.DRAW_FRAMEBUFFER&&(l[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(l[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ae,setMaterial:function(t,a){t.side===2?R(e.CULL_FACE):re(e.CULL_FACE);let o=t.side===1;a&&(o=!o),oe(o),t.blending===1&&t.transparent===!1?ae(0):ae(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ce(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?re(e.SAMPLE_ALPHA_TO_COVERAGE):R(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:oe,setCullFace:se,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:ce,setScissorTest:function(t){t?re(e.SCISSOR_TEST):R(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||ne[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){W(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){W(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}},scissor:function(t){ee.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ee.copy(t))},viewport:function(t){L.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),L.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,P={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new J(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ee.set(0,0,e.canvas.width,e.canvas.height),L.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function v0(e,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new _n,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):xt(`canvas`)}function O(e,t,n){let r=1,i=Te(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),U(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&U(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function k(e){return e.generateMipmaps}function A(t){e.generateMipmap(t)}function j(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function M(t,n,r,i,a,o=!1){if(t!==null){if(e[t]!==void 0)return e[t];U(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+t+`'`)}let s;i&&((s=u.get(`EXT_texture_norm16`))||U(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let c=n;if(n===e.RED&&(r===e.FLOAT&&(c=e.R32F),r===e.HALF_FLOAT&&(c=e.R16F),r===e.UNSIGNED_BYTE&&(c=e.R8),r===e.UNSIGNED_SHORT&&s&&(c=s.R16_EXT),r===e.SHORT&&s&&(c=s.R16_SNORM_EXT)),n===e.RED_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.R8UI),r===e.UNSIGNED_SHORT&&(c=e.R16UI),r===e.UNSIGNED_INT&&(c=e.R32UI),r===e.BYTE&&(c=e.R8I),r===e.SHORT&&(c=e.R16I),r===e.INT&&(c=e.R32I)),n===e.RG&&(r===e.FLOAT&&(c=e.RG32F),r===e.HALF_FLOAT&&(c=e.RG16F),r===e.UNSIGNED_BYTE&&(c=e.RG8),r===e.UNSIGNED_SHORT&&s&&(c=s.RG16_EXT),r===e.SHORT&&s&&(c=s.RG16_SNORM_EXT)),n===e.RG_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.RG8UI),r===e.UNSIGNED_SHORT&&(c=e.RG16UI),r===e.UNSIGNED_INT&&(c=e.RG32UI),r===e.BYTE&&(c=e.RG8I),r===e.SHORT&&(c=e.RG16I),r===e.INT&&(c=e.RG32I)),n===e.RGB_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.RGB8UI),r===e.UNSIGNED_SHORT&&(c=e.RGB16UI),r===e.UNSIGNED_INT&&(c=e.RGB32UI),r===e.BYTE&&(c=e.RGB8I),r===e.SHORT&&(c=e.RGB16I),r===e.INT&&(c=e.RGB32I)),n===e.RGBA_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.RGBA8UI),r===e.UNSIGNED_SHORT&&(c=e.RGBA16UI),r===e.UNSIGNED_INT&&(c=e.RGBA32UI),r===e.BYTE&&(c=e.RGBA8I),r===e.SHORT&&(c=e.RGBA16I),r===e.INT&&(c=e.RGBA32I)),n===e.RGB&&(r===e.UNSIGNED_SHORT&&s&&(c=s.RGB16_EXT),r===e.SHORT&&s&&(c=s.RGB16_SNORM_EXT),r===e.UNSIGNED_INT_5_9_9_9_REV&&(c=e.RGB9_E5),r===e.UNSIGNED_INT_10F_11F_11F_REV&&(c=e.R11F_G11F_B10F)),n===e.RGBA){let t=o?pt:wn.getTransfer(a);r===e.FLOAT&&(c=e.RGBA32F),r===e.HALF_FLOAT&&(c=e.RGBA16F),r===e.UNSIGNED_BYTE&&(c=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),r===e.UNSIGNED_SHORT&&s&&(c=s.RGBA16_EXT),r===e.SHORT&&s&&(c=s.RGBA16_SNORM_EXT),r===e.UNSIGNED_SHORT_4_4_4_4&&(c=e.RGBA4),r===e.UNSIGNED_SHORT_5_5_5_1&&(c=e.RGB5_A1)}return(c===e.R16F||c===e.R32F||c===e.RG16F||c===e.RG32F||c===e.RGBA16F||c===e.RGBA32F)&&u.get(`EXT_color_buffer_float`),c}function N(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,U(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function P(e,t){return k(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function F(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function I(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function ee(e){te(e.target)}function L(e){ne(e.target)}function te(e){e.removeEventListener(`dispose`,ee),I(e),re(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function ne(e){e.removeEventListener(`dispose`,L),I(e),ie(e)}function re(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&R(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function R(t){let n=f.get(t);e.deleteTexture(n.__webglTexture);let r=t.source,i=S.get(r);delete i[n.__cacheKey],h.memory.textures--}function ie(t){let n=f.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let r=t.depthTexture;if(r&&r.renderTarget===t&&te(r),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=f.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),h.memory.textures--),f.remove(i[t])}f.remove(t)}let z=0;function ae(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function oe(t,n){let r=f.get(t);if(t.isVideoTexture&&function(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&r.__version!==t.version){let e=t.image;if(e===null)U(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)U(`WebGLRenderer: Texture marked for update but image is incomplete`);else{he(r,t,n);return}}else t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null);d.bindTexture(e.TEXTURE_2D,r.__webglTexture,e.TEXTURE0+n)}function se(t,n){let r=f.get(t);t.version>0&&r.__version!==t.version?ge(r,t,n):d.bindTexture(e.TEXTURE_CUBE_MAP,r.__webglTexture,e.TEXTURE0+n)}let ce={[t]:e.REPEAT,[n]:e.CLAMP_TO_EDGE,[r]:e.MIRRORED_REPEAT},le={[i]:e.NEAREST,[a]:e.NEAREST_MIPMAP_NEAREST,[o]:e.NEAREST_MIPMAP_LINEAR,[s]:e.LINEAR,[c]:e.LINEAR_MIPMAP_NEAREST,[l]:e.LINEAR_MIPMAP_LINEAR},ue={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function de(t,n){if(n.type===1015&&u.has(`OES_texture_float_linear`)===!1&&(n.magFilter===1006||n.magFilter===1007||n.magFilter===1005||n.magFilter===1008||n.minFilter===1006||n.minFilter===1007||n.minFilter===1005||n.minFilter===1008)&&U(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(t,e.TEXTURE_WRAP_S,ce[n.wrapS]),e.texParameteri(t,e.TEXTURE_WRAP_T,ce[n.wrapT]),(t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY)&&e.texParameteri(t,e.TEXTURE_WRAP_R,ce[n.wrapR]),e.texParameteri(t,e.TEXTURE_MAG_FILTER,le[n.magFilter]),e.texParameteri(t,e.TEXTURE_MIN_FILTER,le[n.minFilter]),n.compareFunction&&(e.texParameteri(t,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(t,e.TEXTURE_COMPARE_FUNC,ue[n.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(n.magFilter===1003||n.minFilter!==1005&&n.minFilter!==1008||n.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(n.anisotropy>1||f.get(n).__currentAnisotropy){let r=u.get(`EXT_texture_filter_anisotropic`);e.texParameterf(t,r.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(n.anisotropy,p.getMaxAnisotropy())),f.get(n).__currentAnisotropy=n.anisotropy}}}function fe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,ee),F(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let o=ae(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},h.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&R(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function pe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function me(t,n,r,i){let a=t.updateRanges;if(a.length===0)d.texSubImage2D(e.TEXTURE_2D,0,0,0,n.width,n.height,r,i,n.data);else{a.sort((e,t)=>e.start-t.start);let o=0;for(let e=1;e<a.length;e++){let t=a[o],r=a[e],i=t.start+t.count,s=pe(r.start,n.width,4),c=pe(t.start,n.width,4);r.start<=i+1&&s===c&&pe(r.start+r.count-1,n.width,4)===s?t.count=Math.max(t.count,r.start+r.count-t.start):(++o,a[o]=r)}a.length=o+1;let s=d.getParameter(e.UNPACK_ROW_LENGTH),c=d.getParameter(e.UNPACK_SKIP_PIXELS),l=d.getParameter(e.UNPACK_SKIP_ROWS);d.pixelStorei(e.UNPACK_ROW_LENGTH,n.width);for(let t=0,o=a.length;t<o;t++){let o=a[t],s=Math.floor(o.start/4),c=Math.ceil(o.count/4),l=s%n.width,u=Math.floor(s/n.width),f=c;d.pixelStorei(e.UNPACK_SKIP_PIXELS,l),d.pixelStorei(e.UNPACK_SKIP_ROWS,u),d.texSubImage2D(e.TEXTURE_2D,0,l,u,f,1,r,i,n.data)}t.clearUpdateRanges(),d.pixelStorei(e.UNPACK_ROW_LENGTH,s),d.pixelStorei(e.UNPACK_SKIP_PIXELS,c),d.pixelStorei(e.UNPACK_SKIP_ROWS,l)}}function he(t,n,r){let i=e.TEXTURE_2D;(n.isDataArrayTexture||n.isCompressedArrayTexture)&&(i=e.TEXTURE_2D_ARRAY),n.isData3DTexture&&(i=e.TEXTURE_3D);let a=fe(t,n),o=n.source;d.bindTexture(i,t.__webglTexture,e.TEXTURE0+r);let s=f.get(o);if(o.version!==s.__version||a===!0){if(d.activeTexture(e.TEXTURE0+r),!(typeof ImageBitmap<`u`&&n.image instanceof ImageBitmap)){let t=wn.getPrimaries(wn.workingColorSpace),r=n.colorSpace===``?null:wn.getPrimaries(n.colorSpace),i=n.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;d.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),d.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),d.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}d.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment);let t=O(n.image,!1,p.maxTextureSize);t=we(n,t);let c=m.convert(n.format,n.colorSpace),l=m.convert(n.type),u=M(n.internalFormat,c,l,n.normalized,n.colorSpace,n.isVideoTexture);de(i,n);let f,h=n.mipmaps,g=n.isVideoTexture!==!0,_=s.__version===void 0||a===!0,v=o.dataReady,y=P(n,t);if(n.isDepthTexture)u=N(n.format===D,n.type),_&&(g?d.texStorage2D(e.TEXTURE_2D,1,u,t.width,t.height):d.texImage2D(e.TEXTURE_2D,0,u,t.width,t.height,0,c,l,null));else if(n.isDataTexture){if(h.length>0){g&&_&&d.texStorage2D(e.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let t=0,n=h.length;t<n;t++)f=h[t],g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,l,f.data):d.texImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,c,l,f.data);n.generateMipmaps=!1}else g?(_&&d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height),v&&me(n,t,c,l)):d.texImage2D(e.TEXTURE_2D,0,u,t.width,t.height,0,c,l,t.data)}else if(n.isCompressedTexture){if(n.isCompressedArrayTexture){g&&_&&d.texStorage3D(e.TEXTURE_2D_ARRAY,y,u,h[0].width,h[0].height,t.depth);for(let r=0,i=h.length;r<i;r++)if(f=h[r],n.format!==1023){if(c!==null){if(g){if(v){if(n.layerUpdates.size>0){let t=em(f.width,f.height,n.format,n.type);for(let i of n.layerUpdates){let n=f.data.subarray(i*t/f.data.BYTES_PER_ELEMENT,(i+1)*t/f.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,i,f.width,f.height,1,c,n)}}else d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,0,f.width,f.height,t.depth,c,f.data)}}else d.compressedTexImage3D(e.TEXTURE_2D_ARRAY,r,u,f.width,f.height,t.depth,0,f.data,0,0)}else U(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&d.texSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,0,f.width,f.height,t.depth,c,l,f.data):d.texImage3D(e.TEXTURE_2D_ARRAY,r,u,f.width,f.height,t.depth,0,c,l,f.data);n.layerUpdates.size>0&&n.clearLayerUpdates()}else{g&&_&&d.texStorage2D(e.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let t=0,r=h.length;t<r;t++)f=h[t],n.format===1023?g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,l,f.data):d.texImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,c,l,f.data):c===null?U(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&d.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,f.data):d.compressedTexImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,f.data)}}else if(n.isDataArrayTexture){if(g){if(_&&d.texStorage3D(e.TEXTURE_2D_ARRAY,y,u,t.width,t.height,t.depth),v){if(n.layerUpdates.size>0){let r=em(t.width,t.height,n.format,n.type);for(let i of n.layerUpdates){let n=t.data.subarray(i*r/t.data.BYTES_PER_ELEMENT,(i+1)*r/t.data.BYTES_PER_ELEMENT);d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,t.width,t.height,1,c,l,n)}n.clearLayerUpdates()}else d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,c,l,t.data)}}else d.texImage3D(e.TEXTURE_2D_ARRAY,0,u,t.width,t.height,t.depth,0,c,l,t.data)}else if(n.isData3DTexture)g?(_&&d.texStorage3D(e.TEXTURE_3D,y,u,t.width,t.height,t.depth),v&&d.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,c,l,t.data)):d.texImage3D(e.TEXTURE_3D,0,u,t.width,t.height,t.depth,0,c,l,t.data);else if(n.isFramebufferTexture){if(_){if(g)d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height);else{let n=t.width,r=t.height;for(let t=0;t<y;t++)d.texImage2D(e.TEXTURE_2D,t,u,n,r,0,c,l,null),n>>=1,r>>=1}}}else if(n.isHTMLTexture){if(`texElementImage2D`in e){let r=e.canvas;if(r.hasAttribute(`layoutsubtree`)||r.setAttribute(`layoutsubtree`,`true`),t.parentNode!==r){r.appendChild(t),b.add(n),r.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},r.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let t=Te(h[0]);d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height)}for(let t=0,n=h.length;t<n;t++)f=h[t],g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,c,l,f):d.texImage2D(e.TEXTURE_2D,t,u,c,l,f);n.generateMipmaps=!1}else if(g){if(_){let n=Te(t);d.texStorage2D(e.TEXTURE_2D,y,u,n.width,n.height)}v&&d.texSubImage2D(e.TEXTURE_2D,0,0,0,c,l,t)}else d.texImage2D(e.TEXTURE_2D,0,u,c,l,t);k(n)&&n.mipmapsAutoUpdate===!0&&A(i),s.__version=o.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function ge(t,n,r){if(n.image.length!==6)return;let i=fe(t,n),a=n.source;d.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+r);let o=f.get(a);if(a.version!==o.__version||i===!0){d.activeTexture(e.TEXTURE0+r);let t=wn.getPrimaries(wn.workingColorSpace),s=n.colorSpace===``?null:wn.getPrimaries(n.colorSpace),c=n.colorSpace===``||t===s?e.NONE:e.BROWSER_DEFAULT_WEBGL;d.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),d.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),d.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment),d.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,c);let l=n.isCompressedTexture||n.image[0].isCompressedTexture,u=n.image[0]&&n.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!l&&!u?f[e]=O(n.image[e],!0,p.maxCubemapSize):f[e]=u?n.image[e].image:n.image[e],f[e]=we(n,f[e]);let h=f[0],g=m.convert(n.format,n.colorSpace),_=m.convert(n.type),v=M(n.internalFormat,g,_,n.normalized,n.colorSpace),y=n.isVideoTexture!==!0,b=o.__version===void 0||i===!0,x=a.dataReady,S=P(n,h),C;if(de(e.TEXTURE_CUBE_MAP,n),n.isDepthTexture){if(v=N(n.format===D,n.type),b){if(y)d.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(l){y&&b&&d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=f[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];n.format===1023?y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?U(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):d.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=n.mipmaps,y&&b){C.length>0&&S++;let t=Te(f[0]);d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(u){y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,f[t].width,f[t].height,g,_,f[t].data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,f[t].width,f[t].height,0,g,_,f[t].data);for(let n=0;n<C.length;n++){let r=C[n].image[t].image;y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,r.width,r.height,g,_,r.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,r.width,r.height,0,g,_,r.data)}}else{y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,f[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,f[t]);for(let n=0;n<C.length;n++){let r=C[n];y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,g,_,r.image[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,g,_,r.image[t])}}}k(n)&&n.mipmapsAutoUpdate===!0&&A(e.TEXTURE_CUBE_MAP),o.__version=a.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function _e(t,n,r,i,a,o){let s=m.convert(r.format,r.colorSpace),c=m.convert(r.type),l=M(r.internalFormat,s,c,r.normalized,r.colorSpace),u=f.get(n),p=f.get(r);if(p.__renderTarget=n,!u.__hasExternalTextures){let t=Math.max(1,n.width>>o),r=Math.max(1,n.height>>o);a===e.TEXTURE_3D||a===e.TEXTURE_2D_ARRAY?d.texImage3D(a,o,l,t,r,n.depth,0,s,c,null):d.texImage2D(a,o,l,t,r,0,s,c,null)}d.bindFramebuffer(e.FRAMEBUFFER,t),Ce(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,i,a,p.__webglTexture,0,Se(n)):(a===e.TEXTURE_2D||a>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&a<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,i,a,p.__webglTexture,o),d.bindFramebuffer(e.FRAMEBUFFER,null)}function ve(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=N(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Ce(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Se(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Se(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=m.convert(a.format,a.colorSpace),s=m.convert(a.type),c=M(a.internalFormat,o,s,a.normalized,a.colorSpace);Ce(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Se(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Se(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ye(t,n,r){let i=n.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(e.FRAMEBUFFER,t),!(n.depthTexture&&n.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let a=f.get(n.depthTexture);a.__renderTarget=n;let o=i?n.depthTexture.image[0]:n.depthTexture.image;a.__webglTexture&&o.width===n.width&&o.height===n.height||(o.width=n.width,o.height=n.height,n.depthTexture.needsUpdate=!0),i?se(n.depthTexture,0):oe(n.depthTexture,0);let s=a.__webglTexture,c=Se(n),l=i?e.TEXTURE_CUBE_MAP_POSITIVE_X+r:e.TEXTURE_2D,u=n.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(n.depthTexture.format===1026)Ce(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,u,l,s,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,u,l,s,0);else if(n.depthTexture.format===1027)Ce(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,u,l,s,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,u,l,s,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function be(t){let n=f.get(t),r=t.isWebGLCubeRenderTarget===!0;if(n.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(n.__depthDisposeCallback&&n.__depthDisposeCallback(),e){let t=()=>{delete n.__boundDepthTexture,delete n.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),n.__depthDisposeCallback=t}n.__boundDepthTexture=e}if(t.depthTexture&&!n.__autoAllocateDepthBuffer){if(r)for(let e=0;e<6;e++)ye(n.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ye(n.__webglFramebuffer[0],t,0):ye(n.__webglFramebuffer,t,0)}else if(r){n.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[r]),n.__webglDepthbuffer[r]===void 0)n.__webglDepthbuffer[r]=e.createRenderbuffer(),ve(n.__webglDepthbuffer[r],t,!1);else{let i=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=n.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,i,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[0]):d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer),n.__webglDepthbuffer===void 0)n.__webglDepthbuffer=e.createRenderbuffer(),ve(n.__webglDepthbuffer,t,!1);else{let r=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,i=n.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,r,e.RENDERBUFFER,i)}d.bindFramebuffer(e.FRAMEBUFFER,null)}let xe=[];function Se(e){return Math.min(p.maxSamples,e.samples)}function Ce(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function we(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(wn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&U(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):W(`WebGLTextures: Unsupported texture color space:`,n)),t}function Te(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=z;return e>=p.maxTextures&&U(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),z+=1,e},this.resetTextureUnits=function(){z=0},this.getTextureUnits=function(){return z},this.setTextureUnits=function(e){z=e},this.setTexture2D=oe,this.setTexture2DArray=function(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?he(r,t,n):(t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null),d.bindTexture(e.TEXTURE_2D_ARRAY,r.__webglTexture,e.TEXTURE0+n))},this.setTexture3D=function(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?he(r,t,n):d.bindTexture(e.TEXTURE_3D,r.__webglTexture,e.TEXTURE0+n)},this.setTextureCube=se,this.rebindTextures=function(t,n,r){let i=f.get(t);n!==void 0&&_e(i.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),r!==void 0&&be(t)},this.setupRenderTarget=function(t){let n=t.texture,r=f.get(t),i=f.get(n);t.addEventListener(`dispose`,L),F(t);let a=t.textures,o=t.isWebGLCubeRenderTarget===!0,s=a.length>1;if(s||(i.__webglTexture===void 0&&(i.__webglTexture=e.createTexture()),i.__version=n.version,h.memory.textures++),o){r.__webglFramebuffer=[];for(let t=0;t<6;t++)if(n.mipmaps.length>0){r.__webglFramebuffer[t]=[];for(let i=0;i<n.mipmaps.length;i++)r.__webglFramebuffer[t][i]=e.createFramebuffer()}else r.__webglFramebuffer[t]=e.createFramebuffer()}else{if(n.mipmaps.length>0){r.__webglFramebuffer=[];for(let t=0;t<n.mipmaps.length;t++)r.__webglFramebuffer[t]=e.createFramebuffer()}else r.__webglFramebuffer=e.createFramebuffer();if(s)for(let t=0,n=a.length;t<n;t++){let n=f.get(a[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),h.memory.textures++)}if(t.samples>0&&Ce(t)===!1){r.__webglMultisampledFramebuffer=e.createFramebuffer(),r.__webglColorRenderbuffer=[],d.bindFramebuffer(e.FRAMEBUFFER,r.__webglMultisampledFramebuffer);for(let n=0;n<a.length;n++){let i=a[n];r.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,r.__webglColorRenderbuffer[n]);let o=m.convert(i.format,i.colorSpace),s=m.convert(i.type),c=M(i.internalFormat,o,s,i.normalized,i.colorSpace,t.isXRRenderTarget===!0),l=Se(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,r.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(r.__webglDepthRenderbuffer=e.createRenderbuffer(),ve(r.__webglDepthRenderbuffer,t,!0)),d.bindFramebuffer(e.FRAMEBUFFER,null)}}if(o){d.bindTexture(e.TEXTURE_CUBE_MAP,i.__webglTexture),de(e.TEXTURE_CUBE_MAP,n);for(let i=0;i<6;i++)if(n.mipmaps.length>0)for(let a=0;a<n.mipmaps.length;a++)_e(r.__webglFramebuffer[i][a],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,a);else _e(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,0);k(n)?A(e.TEXTURE_CUBE_MAP):n.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),d.unbindTexture()}else if(s){for(let n=0,i=a.length;n<i;n++){let i=a[n],o=f.get(i),s=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(s=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(s,o.__webglTexture),de(s,i),_e(r.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0+n,s,0),k(i)&&A(s)}d.unbindTexture()}else{let a=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(a=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(a,i.__webglTexture),de(a,n),n.mipmaps.length>0)for(let i=0;i<n.mipmaps.length;i++)_e(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,a,i);else _e(r.__webglFramebuffer,t,n,e.COLOR_ATTACHMENT0,a,0);k(n)?A(a):n.mipmaps.length>0&&e.texParameteri(a,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),d.unbindTexture()}t.depthBuffer&&be(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(k(r)&&r.mipmapsAutoUpdate===!0){let t=j(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),A(t),d.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(Ce(t)===!1){let n=t.textures,r=t.width,i=t.height,a=e.COLOR_BUFFER_BIT,o=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,s=f.get(t),c=n.length>1;if(c)for(let t=0;t<n.length;t++)d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);d.bindFramebuffer(e.READ_FRAMEBUFFER,s.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer[0]):d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer);for(let l=0;l<n.length;l++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(a|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(a|=e.STENCIL_BUFFER_BIT)),c){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,s.__webglColorRenderbuffer[l]);let t=f.get(n[l]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,r,i,0,0,r,i,a,e.NEAREST),_===!0&&(xe.length=0,xe.push(e.COLOR_ATTACHMENT0+l),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&xe.push(o),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,xe))}if(d.bindFramebuffer(e.READ_FRAMEBUFFER,null),d.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),c)for(let t=0;t<n.length;t++){d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,s.__webglColorRenderbuffer[t]);let r=f.get(n[t]).__webglTexture;d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,r,0)}d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=be,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=Ce,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ne(t):te(t))}C.clear(),b.clear()}}function y0(e,t){return{convert:function(n,r=``){let i,a=wn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var b0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,x0=`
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

}`,S0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new tu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new hu({vertexShader:b0,fragmentShader:x0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new xs(new au(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},C0=class extends nn{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,d=null,f=null,p=null,m=null,g=typeof XRWebGLBinding<`u`,_=new S0,v={},y=t.getContextAttributes(),x=null,S=null,C=[],w=[],O=new _n,k=null,A=null,j=new _f;j.viewport=new cr;let M=new _f;M.viewport=new cr;let N=[j,M],P=new ap,F=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new hi,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new hi,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new hi,C[e]=t),t.getHandSpace()};function ee(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function L(){r.removeEventListener(`select`,ee),r.removeEventListener(`selectstart`,ee),r.removeEventListener(`selectend`,ee),r.removeEventListener(`squeeze`,ee),r.removeEventListener(`squeezestart`,ee),r.removeEventListener(`squeezeend`,ee),r.removeEventListener(`end`,L),r.removeEventListener(`inputsourceschange`,te);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}F=null,I=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,ie.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&U(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&U(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,ee),r.addEventListener(`selectstart`,ee),r.addEventListener(`selectend`,ee),r.addEventListener(`squeeze`,ee),r.addEventListener(`squeezestart`,ee),r.addEventListener(`squeezeend`,ee),r.addEventListener(`end`,L),r.addEventListener(`inputsourceschange`,te),y.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?D:E,a=y.stencil?b:h);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new ur(f.textureWidth,f.textureHeight,{format:T,type:u,depthTexture:new El(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new ur(p.framebufferWidth,p.framebufferHeight,{format:T,type:u,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ie.setContext(r),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function te(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function ne(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),P.near=M.near=j.near=t,P.far=M.far=j.far=n,(F!==P.near||I!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),F=P.near,I=P.far),P.layers.mask=e.layers.mask|6,j.layers.mask=P.layers.mask&-5,M.layers.mask=P.layers.mask&-3;let i=e.parent,a=P.cameras;ne(P,i);for(let e=0;e<a.length;e++)ne(a[e],i);P.projectionMatrix.copy(j.projectionMatrix),P.projectionMatrixInverse.copy(j.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),re(e,P,i)};function re(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=sn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(P)},this.getCameraTexture=function(e){return v[e]};let R=null,ie=new nm;ie.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==P.cameras.length&&(P.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=N[n];o===void 0&&(o=new _f,o.layers.enable(n),o.viewport=new cr,N[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(P.matrix.copy(o.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),i===!0&&P.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new tu,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}R&&R(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){R=e},this.dispose=function(){}}},w0=new q,T0=new K;T0.set(-1,0,0,0,1,0,0,0,1);function E0(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(w0.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(T0),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,du(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function ev(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?U(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):U(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var tv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),nv=null;function rv(){return nv===null&&(nv=new cc(tv,16,16,A,_),nv.name=`DFG_LUT`,nv.minFilter=s,nv.magFilter=s,nv.wrapS=n,nv.wrapT=n,nv.generateMipmaps=!1,nv.needsUpdate=!0),nv}var iv=class{constructor(e={}){let{canvas:t=St(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:m=!1,outputBufferType:g=u}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let S=g,C=new Set([M,j,k]),w=new Set([u,h,p,b,v,y]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[]},O=null,A=null,N=[],P=[],F=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,ee=!1,L=null,te=null,ne=null,re=null;this._outputColorSpace=dt;let R=0,ie=0,z=null,ae=-1,oe=null,se=new cr,ce=new cr,le=null,ue=new J(0),de=0,fe=t.width,pe=t.height,me=1,he=null,ge=null,_e=new cr(0,0,fe,pe),ve=new cr(0,0,fe,pe),ye=!1,be=new wc,xe=new Ec,Se=!1,Ce=!1,we=new q,Te=new G,Ee=new cr,et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},tt=!1;function nt(){return z===null?me:1}let B=n;function rt(e,n){return t.getContext(e,n)}let it,at,V,ot,H,st,ct,lt,ut,ft,pt,mt,ht,gt,_t,yt,bt,xt,Ct,Tt,Et,tn,nn;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:f};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,on,!1),t.addEventListener(`webglcontextrestored`,sn,!1),t.addEventListener(`webglcontextcreationerror`,cn,!1),B===null){let t=`webgl2`;if((B=rt(t,e))===null)throw rt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}rn()}catch(e){throw t.removeEventListener(`webglcontextlost`,on,!1),t.removeEventListener(`webglcontextrestored`,sn,!1),t.removeEventListener(`webglcontextcreationerror`,cn,!1),W(`WebGLRenderer: `+e.message),e}function rn(){it=new ah(B),it.init(),Et=new y0(B,it),at=new fm(B,it,e,Et),V=new _0(B,it),at.reversedDepthBuffer&&m&&V.buffers.depth.setReversed(!0),te=B.createFramebuffer(),ne=B.createFramebuffer(),re=B.createFramebuffer(),ot=new ch(B),H=new w1,st=new v0(B,it,V,H,at,Et,ot),ct=new ih(I),lt=new rm(B),tn=new um(B,lt),ut=new oh(B,lt,ot,tn),ft=new uh(B,ut,lt,tn,ot),xt=new lh(B,at,st),_t=new pm(H),pt=new C1(I,ct,it,at,tn,_t),mt=new E0(I,H),ht=new t0,gt=new c0(it),bt=new lm(I,ct,V,ft,x,s),yt=new g0(I,ft,at),nn=new ev(B,ot,at,V),Ct=new dm(B,it,ot),Tt=new sh(B,it,ot),ot.programs=pt.programs,I.capabilities=at,I.extensions=it,I.properties=H,I.renderLists=ht,I.shadowMap=yt,I.state=V,I.info=ot}S!==1009&&(F=new fh(S,t.width,t.height,o,r,i));let an=new C0(I,B);this.xr=an,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let e=it.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=it.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return me},this.setPixelRatio=function(e){e!==void 0&&(me=e,this.setSize(fe,pe,!1))},this.getSize=function(e){return e.set(fe,pe)},this.setSize=function(e,n,r=!0){an.isPresenting?U(`WebGLRenderer: Can't change size while VR device is presenting.`):(fe=e,pe=n,t.width=Math.floor(e*me),t.height=Math.floor(n*me),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(fe*me,pe*me).floor()},this.setDrawingBufferSize=function(e,n,r){fe=e,pe=n,me=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)W(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){U(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}F.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(se)},this.getViewport=function(e){return e.copy(_e)},this.setViewport=function(e,t,n,r){e.isVector4?_e.set(e.x,e.y,e.z,e.w):_e.set(e,t,n,r),V.viewport(se.copy(_e).multiplyScalar(nt()).round())},this.getScissor=function(e){return e.copy(ve)},this.setScissor=function(e,t,n,r){e.isVector4?ve.set(e.x,e.y,e.z,e.w):ve.set(e,t,n,r),V.scissor(ce.copy(ve).multiplyScalar(nt()).round())},this.getScissorTest=function(){return ye},this.setScissorTest=function(e){V.setScissorTest(ye=e)},this.setOpaqueSort=function(e){he=e},this.setTransparentSort=function(e){ge=e},this.getClearColor=function(e){return e.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor(...arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(z!==null){let t=z.texture.format;e=C.has(t)}if(e){let e=z.texture.type,t=w.has(e),n=bt.getClearColor(),r=bt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,B.clearBufferuiv(B.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,B.clearBufferiv(B.COLOR,0,E))}else r|=B.COLOR_BUFFER_BIT}t&&(r|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&B.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),L=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,on,!1),t.removeEventListener(`webglcontextrestored`,sn,!1),t.removeEventListener(`webglcontextcreationerror`,cn,!1),bt.dispose(),ht.dispose(),gt.dispose(),st.dispose(),H.dispose(),ct.dispose(),ft.dispose(),ut.dispose(),tn.dispose(),nn.dispose(),pt.dispose(),an.dispose(),an.removeEventListener(`sessionstart`,fn),an.removeEventListener(`sessionend`,pn),mn.stop()};function on(e){e.preventDefault(),wt(`WebGLRenderer: Context Lost.`),ee=!0}function sn(){wt(`WebGLRenderer: Context Restored.`),ee=!1;let e=ot.autoReset,t=yt.enabled,n=yt.autoUpdate,r=yt.needsUpdate,i=yt.type;rn(),ot.autoReset=e,yt.enabled=t,yt.autoUpdate=n,yt.needsUpdate=r,yt.type=i}function cn(e){W(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ln(e){let t=e.target;t.removeEventListener(`dispose`,ln),function(e){(function(e){let t=H.get(e).programs;t!==void 0&&(t.forEach(function(e){pt.releaseProgram(e)}),e.isShaderMaterial&&pt.releaseShaderCache(e))})(e),H.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=et);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Tn(e,t,n,r,i);V.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=ut.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;tn.setup(i,r,s,n,c);let h,g=Ct;if(c!==null&&(h=lt.get(c),(g=Tt).setIndex(h)),i.isMesh)r.wireframe===!0?(V.setLineWidth(r.wireframeLinewidth*nt()),g.setMode(B.LINES)):g.setMode(B.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),V.setLineWidth(e*nt()),i.isLineSegments?g.setMode(B.LINES):i.isLineLoop?g.setMode(B.LINE_LOOP):g.setMode(B.LINE_STRIP)}else i.isPoints?g.setMode(B.POINTS):i.isSprite&&g.setMode(B.TRIANGLES);if(i.isBatchedMesh){if(it.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?lt.get(c).bytesPerElement:1,o=H.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(B,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function un(e,t,n,r){L!==null&&e.isNodeMaterial&&L.setObject(r,e),Se===!0&&_t.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,K(e,t,r),e.side=0,e.needsUpdate=!0,K(e,t,r),e.side=2):K(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),L!==null&&L.renderStart(e,t,n),A=gt.get(n),A.init(t),P.push(A),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),A.setupLights(),L!==null&&L.updateLights(A.state.lightsArray),Ce=this.localClippingEnabled,(Se=_t.init(this.clippingPlanes,Ce))===!0&&_t.setGlobalState(this.clippingPlanes,t),L!==null&&yt.render(A.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];un(o,n,t,e),r.add(o)}else un(i,n,t,e),r.add(i)}}),A=P.pop(),L!==null&&L.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=H.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}it.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let dn=null;function fn(){mn.stop()}function pn(){mn.start()}let mn=new nm;mn.setAnimationLoop(function(e){dn&&dn(e)}),typeof self<`u`&&mn.setContext(self),this.setAnimationLoop=function(e){dn=e,an.setAnimationLoop(e),e===null?mn.stop():mn.start()},an.addEventListener(`sessionstart`,fn),an.addEventListener(`sessionend`,pn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){W(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ee===!0)return;L!==null&&L.renderStart(e,t);let n=an.enabled===!0&&an.isPresenting===!0,r=F!==null&&(z===null||n)&&F.begin(I,z);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),an.enabled===!0&&an.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(an.cameraAutoUpdate===!0&&an.updateCamera(t),t=an.getCamera()),e.isScene===!0&&e.onBeforeRender(I,e,t,z),A=gt.get(e,P.length),A.init(t),A.state.textureUnits=st.getTextureUnits(),P.push(A),we.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?xe.setFromArrayCamera(t):be.setFromProjectionMatrix(we,vt,t.reversedDepth),Ce=this.localClippingEnabled,Se=_t.init(this.clippingPlanes,Ce),O=ht.get(e,N.length),O.init(),N.push(O),this.info.render.frame++,an.enabled===!0&&an.isPresenting===!0){let e=I.xr.getDepthSensingMesh();e!==null&&hn(e,t,-1/0,I.sortObjects)}hn(e,t,0,I.sortObjects),O.finish(),L!==null&&L.updateLights(A.state.lightsArray),I.sortObjects===!0&&O.sort(he,ge),(tt=an.enabled===!1||an.isPresenting===!1||an.hasDepthSensing()===!1)&&bt.addToRenderList(O,e),this.info.autoReset===!0&&this.info.reset(),Se===!0&&_t.beginShadows();let i=A.state.shadowsArray;if(yt.render(i,e,t),Se===!0&&_t.endShadows(),(r&&F.hasRenderPass())===!1){let n=O.opaque,r=O.transmissive;if(A.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)_n(n,r,e,i[t]);tt&&bt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];gn(O,e,n,n.viewport)}}else r.length>0&&_n(n,r,e,t),tt&&bt.render(e),gn(O,e,t)}z!==null&&ie===0&&(st.updateMultisampleRenderTarget(z),st.updateRenderTargetMipmap(z)),r&&F.end(I),e.isScene===!0&&e.onAfterRender(I,e,t),tn.resetDefaultState(),ae=-1,oe=null,P.pop(),P.length>0?(A=P[P.length-1],st.setTextureUnits(A.state.textureUnits),Se===!0&&_t.setGlobalState(I.clippingPlanes,A.state.camera)):A=null,N.pop(),O=N.length>0?N[N.length-1]:null,L!==null&&L.renderEnd()};function hn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)A.pushLight(e),e.castShadow&&A.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?xe:be;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Ee.setFromMatrixPosition(e.matrixWorld).applyMatrix4(we);let i=ft.update(e),a=e.material;a.visible&&O.push(e,i,a,n,Ee.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?xe:be;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=ft.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Ee.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Ee.copy(e.boundingSphere.center)),Ee.applyMatrix4(e.matrixWorld).applyMatrix4(we)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&O.push(e,i,c,n,Ee.z,s,t)}}else a.visible&&O.push(e,i,a,n,Ee.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)hn(i[e],t,n,r)}function gn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;A.setupLightsView(n),Se===!0&&_t.setGlobalState(I.clippingPlanes,n),r&&V.viewport(se.copy(r)),i.length>0&&vn(i,t,n),a.length>0&&vn(a,t,n),o.length>0&&vn(o,t,n),V.buffers.depth.setTest(!0),V.buffers.depth.setMask(!0),V.buffers.color.setMask(!0),V.setPolygonOffset(!1)}function _n(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[r.id]===void 0){let e=it.has(`EXT_color_buffer_half_float`)||it.has(`EXT_color_buffer_float`);A.state.transmissionRenderTarget[r.id]=new ur(1,1,{generateMipmaps:!0,type:e?_:u,minFilter:l,samples:Math.max(4,at.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:wn.workingColorSpace})}let a=A.state.transmissionRenderTarget[r.id],o=r.viewport||se;a.setSize(o.z*I.transmissionResolutionScale,o.w*I.transmissionResolutionScale);let s=I.getRenderTarget(),c=I.getActiveCubeFace(),d=I.getActiveMipmapLevel();I.setRenderTarget(a),I.getClearColor(ue),(de=I.getClearAlpha())<1&&I.setClearColor(0xffffff,.5),I.clear(),tt&&bt.render(n);let f=I.toneMapping;I.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),A.setupLightsView(r),Se===!0&&_t.setGlobalState(I.clippingPlanes,r),vn(e,n,r),st.updateMultisampleRenderTarget(a),st.updateRenderTargetMipmap(a),it.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,yn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(st.updateMultisampleRenderTarget(a),st.updateRenderTargetMipmap(a))}I.setRenderTarget(s,c,d),I.setClearColor(ue,de),p!==void 0&&(r.viewport=p),I.toneMapping=f}function vn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&yn(o,t,n,s,l,c)}}function yn(e,t,n,r,i,a){L!==null&&i.isNodeMaterial&&L.setObject(e,i),e.onBeforeRender(I,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(I,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,I.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,I.renderBufferDirect(n,t,r,i,e,a),i.side=2):I.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(I,t,n,r,i,a)}function bn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function K(e,t,n){t.isScene!==!0&&(t=et);let r=H.get(e),i=A.state.lights,a=A.state.shadowsArray,o=i.state.version,s=pt.getParameters(e,i.state,a,t,n,A.state.lightProbeGridArray),c=pt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ct.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ln),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Cn(e,s),d}else s.uniforms=pt.getUniforms(e),L!==null&&e.isNodeMaterial&&L.build(e,n,s),e.onBeforeCompile(s,I),d=pt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=_t.uniform),Cn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=bn(A.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function xn(e,t,n,r,i){let a=H.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=K(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Sn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=x_.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Cn(e,t){let n=H.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Tn(e,t,n,r,i){t.isScene!==!0&&(t=et),st.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=z===null?I.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:wn.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ct.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(h=I.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=H.get(r),y=A.state.lights;if(Se===!0&&(Ce===!0||e!==oe)){let t=e===oe&&r.id===ae;_t.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==_t.numPlanes||v.numIntersection!==_t.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===bn(A.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?xn(r,t,i,s,h):K(r,t,i),L&&r.isNodeMaterial&&L.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(V.useProgram(S.program)&&(T=w=C=!0),r.id!==ae&&(ae=r.id,w=!0),C||oe!==e){V.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(B,`projectionMatrix`,e.projectionMatrix),E.setValue(B,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(B,Te.setFromMatrixPosition(e.matrixWorld)),at.logarithmicDepthBuffer&&E.setValue(B,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(B,`isOrthographic`,e.isOrthographicCamera===!0),oe!==e&&(oe=e,T=w=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(B,`sunShadowMap`,y.state.sunShadowMap,st),y.state.directionalShadowMap.length>0&&E.setValue(B,`directionalShadowMap`,y.state.directionalShadowMap,st),y.state.spotShadowMap.length>0&&E.setValue(B,`spotShadowMap`,y.state.spotShadowMap,st),y.state.pointShadowMap.length>0&&E.setValue(B,`pointShadowMap`,y.state.pointShadowMap,st)),i.isSkinnedMesh){E.setOptional(B,i,`bindMatrix`),E.setOptional(B,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(B,`boneTexture`,e.boneTexture,st))}i.isBatchedMesh&&(E.setOptional(B,i,`batchingTexture`),E.setValue(B,`batchingTexture`,i._matricesTexture,st),E.setOptional(B,i,`batchingIdTexture`),E.setValue(B,`batchingIdTexture`,i._indirectTexture,st),E.setOptional(B,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(B,`batchingColorTexture`,i._colorsTexture,st));let k=n.morphAttributes;if((k.position!==void 0||k.normal!==void 0||k.color!==void 0)&&xt.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(B,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=rv()),w){if(E.setValue(B,`toneMappingExposure`,I.toneMappingExposure),v.needsLights&&En(O,T),a&&r.fog===!0&&mt.refreshFogUniforms(O,a),mt.refreshMaterialUniforms(O,r,me,pe,A.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of A.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution}x_.upload(B,Sn(v),O,st)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(x_.upload(B,Sn(v),O,st),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(B,`center`,i.center),E.setValue(B,`modelViewMatrix`,i.modelViewMatrix),E.setValue(B,`normalMatrix`,i.normalMatrix),E.setValue(B,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];nn.update(n,S),nn.bind(n,S)}}return S}function En(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return ie},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(e,t,n){let r=H.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),H.get(e.texture).__webglTexture=t,H.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=H.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){z=e,R=t,ie=n;let r=null,i=!1,a=!1;if(e){let o=H.get(e);if(o.__useDefaultFramebuffer!==void 0){V.bindFramebuffer(B.FRAMEBUFFER,o.__webglFramebuffer),se.copy(e.viewport),ce.copy(e.scissor),le=e.scissorTest,V.viewport(se),V.scissor(ce),V.setScissorTest(le),ae=-1;return}if(o.__webglFramebuffer===void 0)st.setupRenderTarget(e);else if(o.__hasExternalTextures)st.rebindTextures(e,H.get(e.texture).__webglTexture,H.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&H.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);st.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=H.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&st.useMultisampledRTT(e)===!1?H.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,se.copy(e.viewport),ce.copy(e.scissor),le=e.scissorTest}else se.copy(_e).multiplyScalar(me).floor(),ce.copy(ve).multiplyScalar(me).floor(),le=ye;if(n!==0&&(r=te),V.bindFramebuffer(B.FRAMEBUFFER,r)&&V.drawBuffers(e,r),V.viewport(se),V.scissor(ce),V.setScissorTest(le),i){let r=H.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=H.get(e.textures[t]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=H.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,t.__webglTexture,n)}ae=-1};function er(e){let t=H.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=at.textureFormatReadable(e.format),t.__typeReadable=at.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){W(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=H.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){V.bindFramebuffer(B.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s);let u=er(o);if(u.__formatReadable===!1){W(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){W(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&B.readPixels(t,n,r,i,Et.convert(c),Et.convert(l),a)}finally{let e=z===null?null:H.get(z).__webglFramebuffer;V.bindFramebuffer(B.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=H.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){V.bindFramebuffer(B.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s);let d=er(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,f),B.bufferData(B.PIXEL_PACK_BUFFER,a.byteLength,B.STREAM_READ),B.readPixels(t,n,r,i,Et.convert(l),Et.convert(u),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let p=z===null?null:H.get(z).__webglFramebuffer;V.bindFramebuffer(B.FRAMEBUFFER,p);let m=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await en(B,m,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,f),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,a),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(f),B.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;st.setTexture2D(e,0),B.copyTexSubImage2D(B.TEXTURE_2D,n,0,0,o,s,i,a),V.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=Et.convert(t.format),_=Et.convert(t.type),v;t.isData3DTexture?(st.setTexture3D(t,0),v=B.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(st.setTexture2DArray(t,0),v=B.TEXTURE_2D_ARRAY):(st.setTexture2D(t,0),v=B.TEXTURE_2D),V.activeTexture(B.TEXTURE0),V.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,t.flipY),V.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),V.pixelStorei(B.UNPACK_ALIGNMENT,t.unpackAlignment);let y=V.getParameter(B.UNPACK_ROW_LENGTH),b=V.getParameter(B.UNPACK_IMAGE_HEIGHT),x=V.getParameter(B.UNPACK_SKIP_PIXELS),S=V.getParameter(B.UNPACK_SKIP_ROWS),C=V.getParameter(B.UNPACK_SKIP_IMAGES);V.pixelStorei(B.UNPACK_ROW_LENGTH,h.width),V.pixelStorei(B.UNPACK_IMAGE_HEIGHT,h.height),V.pixelStorei(B.UNPACK_SKIP_PIXELS,l),V.pixelStorei(B.UNPACK_SKIP_ROWS,u),V.pixelStorei(B.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=H.get(e),r=H.get(t),h=H.get(n.__renderTarget),g=H.get(r.__renderTarget);V.bindFramebuffer(B.READ_FRAMEBUFFER,h.__webglFramebuffer),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,H.get(e).__webglTexture,i,d+n),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,H.get(t).__webglTexture,a,m+n)),B.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,B.DEPTH_BUFFER_BIT,B.NEAREST);V.bindFramebuffer(B.READ_FRAMEBUFFER,null),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||H.has(e)){let n=H.get(e),r=H.get(t);V.bindFramebuffer(B.READ_FRAMEBUFFER,ne),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,re);for(let e=0;e<c;e++)w?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,n.__webglTexture,i),T?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,r.__webglTexture,a),i===0?T?B.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):B.copyTexSubImage2D(v,a,f,p,l,u,o,s):B.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,B.COLOR_BUFFER_BIT,B.NEAREST);V.bindFramebuffer(B.READ_FRAMEBUFFER,null),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?B.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h);V.pixelStorei(B.UNPACK_ROW_LENGTH,y),V.pixelStorei(B.UNPACK_IMAGE_HEIGHT,b),V.pixelStorei(B.UNPACK_SKIP_PIXELS,x),V.pixelStorei(B.UNPACK_SKIP_ROWS,S),V.pixelStorei(B.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&B.generateMipmap(v),V.unbindTexture()},this.initRenderTarget=function(e){H.get(e).__webglFramebuffer===void 0&&st.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?st.setTextureCube(e,0):e.isData3DTexture?st.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?st.setTexture2DArray(e,0):st.setTexture2D(e,0),V.unbindTexture()},this.resetState=function(){R=0,ie=0,z=null,V.reset(),tn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return vt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=wn._getDrawingBufferColorSpace(e),t.unpackColorSpace=wn._getUnpackColorSpace()}},av=Math.PI,ov=2*av,X=(e,t,n)=>e+(t-e)*n,sv=(e,t=0,n=1)=>Math.min(n,Math.max(t,e));function Z(e,t,n){let r=sv((n-e)/(t-e));return r*r*(3-2*r)}function cv(e){return(t=0,n=1)=>{let r=e=e+0x6d2b79f5|0;return r=Math.imul(r^r>>>15,r|1),r^=r+Math.imul(r^r>>>7,r|61),X(t,n,((r^r>>>14)>>>0)/4294967296)}}var lv=cv(1281),uv=Float32Array.from({length:65536},()=>lv(-1,1));function dv(e,t){return uv[(t&255)*256+(e&255)]}function fv(e,t){let n=Math.floor(e),r=Math.floor(t),i=Z(0,1,e-n),a=Z(0,1,t-r);return X(X(dv(n,r),dv(n+1,r),i),X(dv(n,r+1),dv(n+1,r+1),i),a)}var pv={x:1.25,z:3.15},mv={x:pv.x,near:1.25,far:-6.45,width:3.06,base:.77,rise:.57},Q={x:2.65,z:-10.25,width:3.65,count:13,tread:.38,riser:.154,base:.91},hv=Q.base+Q.count*Q.riser,gv={x:Q.x,z:-21.7,width:7.2,depth:4.9,floor:hv+.81},_v={x:-7.8,z:-10.75,floor:1.07},vv={x:8.25,z:-9.35,floor:.84,spout:-.157},yv={x:-3.236,z:15.197,yaw:2.464},bv={right:-2.935,depth:14.026,bottom:.991,width:1.312,height:2.253},xv={x:-8.4,z:6.7},Sv=-.04,Cv={x:-.36,z:12.35,yaw:.084,pitch:-.054};function wv(e){return e<mv.far?X(pv.x,Q.x,Z(mv.far,-10.8,e)):pv.x-1.8*Z(4.1,12,e)+.52*Math.sin(e*.55-1.6)*Z(3,9,e)-3.8*Z(13,21,e)}function Tv(e){return .69-.76*Z(2.4,15.6,e)+.069*Z(4,1.25,e)+.45*Z(14,20,e)}function Ev(e){return-2.6+.68*Math.sin((e-mv.x)*.32)+1.65*Z(-5,-16,e)}function ey(e){let t=sv((mv.near-e)/(mv.near-mv.far));return mv.base+mv.rise*(4*t*(1-t))}function ty(e,t){let n=Math.abs(e-wv(t))-(t<-15?1.75:1.15),r=Math.abs(t+9.18-.18*Math.sin(e*.75))-.87+Math.max(0,Math.abs(e)-8),i=Math.abs(t-(7.9+.54*Math.sin(e*.64)+.09*e))-.67+Math.max(0,-8-e,e);return Math.min(n,r,i)}function ny(e,t){let n=Math.abs(e-wv(t)),r=Math.abs(t-Ev(e)),i=t>Ev(e),a=Z(.35,3.9,ty(e,t)),o=.26*fv(e*.7,t*.7)+.111*fv(e*1.62,t*1.62)+.047*fv(e*4,t*4),s=Z(8.7,18,e)*(3.6+2.15*fv(.24*e,.17*t))+Z(15,26,t)*(3.9+1.55*fv(.24*e,.3*t))+Z(-22,-34,t)*(5.1+2.8*fv(.18*e,.27*t)),c=i?Tv(t):.72+.12*Z(-6.3,-10,t);if(i)c=X(c,.34,Z(-4,-7.5,e)*Z(4,6.55,t)),c+=.5*Z(2,5,n)*a*Z(4.5,8.5,t);else{let r=Z(Q.width*.49,Q.width*.63,n),i=X(sv((Q.z-t)/(Q.count*Q.tread)),Z(-13.8,-15.1,t),r);c+=i*(hv-.87),c+=.8*Z(-3,-8,e)*Z(-11.9,-15,t)*(1-i)}c+=s*(.35+.65*a)+o*(.06+a)+.025*fv(e*3.3,t*3.3),c+=.45*a*Z(4,9,n)*fv(e*.29+4,t*.3),c-=Z(-9.6,-15.2,e)*9.2;let l=.27*fv(e*.5,t*.51)+.4*Math.sin(e*.46)*Z(1,6,n),u=Z(2+l,3.66+l,r);return X(-.62+o*.78+Z(9.7,13,e)*3.6-Z(-9.6,-15.2,e)*6,c,u)}function ry(e,t){return Math.abs(e-mv.x)<mv.width*.54&&t<=mv.near&&t>=mv.far?ey(t):Math.abs(e-Q.x)<Q.width*.53&&t<=Q.z&&t>-15.45?function(e){return Q.base+Q.riser*sv((Q.z-e)/Q.tread+.45,0,Q.count)}(t):Math.abs(e-gv.x)<1.6&&t<=-17.55&&t>-19.4?function(e){return hv+.81*sv((-17.55-e)/1.65)}(t):Math.abs(e-gv.x)<4.1&&t<=-19.22&&t>-24.45?gv.floor:Math.abs(e-_v.x)<=2.26&&Math.abs(t-_v.z)<2.24?_v.floor:t>mv.near&&Math.abs(e-wv(t))<1.36&&t<17?Tv(t)+.059:ny(e,t)+.055}var $=(e=0,t=0,n=0)=>new G(e,t,n),iy=$(0,1,0),ay=$(0,0,1),oy=new J,sy=14,cy=24576,ly=class{parent;material;kind;variants;count=0;data=new Float32Array;indices=[];reduced=[];copied=0;color=new J;moss=0;wet=0;wind=0;phase=cv(142);constructor(e,t,n,r){this.parent=e,this.material=t,this.kind=n,this.variants=r}paint(e,t=1,n=0,r=0,i=0){return this.color.set(e).multiplyScalar(t),this.moss=n,this.wet=r,this.wind=i,this}reserve(e){this.count&&this.count+e>cy&&this.flush();let t=(this.count+e)*sy;if(this.data.length<t){let e=new Float32Array(Math.max(t,this.data.length*2,4096));e.set(this.data),this.data=e}return this.count}add(e,t,n,r,i=1,a=this.wind,o=this.moss,s=this.wet){let c=this.count++*sy,l=this.data,u=this.color;return l[c]=e.x,l[c+1]=e.y,l[c+2]=e.z,l[c+3]=t.x,l[c+4]=t.y,l[c+5]=t.z,l[c+6]=n,l[c+7]=r,l[c+8]=u.r*i,l[c+9]=u.g*i,l[c+10]=u.b*i,l[c+11]=o,l[c+12]=s,l[c+13]=a,this.count-1}tri(e,t,n){this.indices.push(e,t,n)}reduce(e,...t){let n=this.indices.length-e*3;for(let e=this.copied;e<n;e++)this.reduced.push(this.indices[e]);this.reduced.push(...t),this.copied=this.indices.length}face(e,t,n,r){this.indices.push(e,t,r,t,n,r)}quad(e,t,n,r,i=1,a=1){let o=t.clone().sub(e).cross(r.clone().sub(e)).normalize(),s=this.reserve(4),c=this.phase(0,2),l=this.phase(0,2),u=e.distanceTo(t)/i,d=e.distanceTo(r)/i;this.add(e,o,c,l,a),this.add(t,o,c+u,l,a),this.add(n,o,c+u,l+d),this.add(r,o,c,l+d),this.face(s,s+1,s+2,s+3)}dressed(e,t,n,r=.007,i=1.7,a=iy){let o=t*.5,s=n*.5,c=Math.min(r,o*.47,s*.47),l=[[-o+c,-s],[o-c,-s],[o,-s+c],[o,s-c],[o-c,s],[-o+c,s],[-o,s-c],[-o,-s+c]],u=e.map((t,n)=>{let r=e[Math.min(n+1,e.length-1)].clone().sub(e[Math.max(0,n-1)]).normalize(),i=$().crossVectors(r,Math.abs(r.dot(a))>.999?ay:a).normalize();return{across:i,rise:$().crossVectors(i,r).normalize(),dir:r,p:t}}),d=this.phase(.1,1.8),f=this.phase(.1,1.8),p=$(),m=$();for(let t=0;t<8;t++){let[n,r]=l[t],[a,o]=l[(t+1)%8],s=Math.hypot(a-n,o-r);this.reserve(e.length*2);let c=f;for(let[l,{p:f,across:h,rise:g}]of u.entries()){l&&(c+=e[l-1].distanceTo(f)/i),m.copy(h).multiplyScalar(o-r).addScaledVector(g,n-a).normalize();let u=this.add(p.copy(f).addScaledVector(h,n).addScaledVector(g,r),m,d,c,t%2?1.11:1);this.add(p.copy(f).addScaledVector(h,a).addScaledVector(g,o),m,d+s/i,c),l&&this.face(u-2,u-1,u+1,u)}d+=s/i}for(let e of[0,u.length-1]){let{p:t,across:n,rise:r,dir:i}=u[e];m.copy(i).multiplyScalar(e?1:-1);let a=this.reserve(8);for(let i=0;i<8;i++){let[o,s]=l[e?i:7-i];this.add(p.copy(t).addScaledVector(n,o).addScaledVector(r,s),m,o+.5,s+.5,.64),i>1&&this.tri(a,a+i-1,a+i)}}}beam(e,t,n,r=n,i=iy,a=1.7){let o=t.clone().sub(e).normalize();Math.abs(o.dot(i))>.998&&(i=ay);let s=$().crossVectors(o,i).normalize(),c=$().crossVectors(s,o).normalize().multiplyScalar(r*.5);s.multiplyScalar(n*.5);let l=e=>[e.clone().sub(s).sub(c),e.clone().add(s).sub(c),e.clone().add(s).add(c),e.clone().sub(s).add(c)],u=l(e),d=l(t);for(let e=0;e<4;e++){let t=e+1&3;this.quad(u[e],u[t],d[t],d[e],a)}this.quad(u[3],u[2],u[1],u[0],a),this.quad(d[0],d[1],d[2],d[3],a)}box(e,t,n,r,i,a,o){(o??=i>Math.max(r,a)?`y`:a>r?`z`:`x`)===`x`&&this.beam($(e-r/2,t,n),$(e+r/2,t,n),a,i),o===`y`&&this.beam($(e,t-i/2,n),$(e,t+i/2,n),r,a),o===`z`&&this.beam($(e,t,n-a/2),$(e,t,n+a/2),r,i)}tube(e,t,n=8,r=!0,i=1.6,a=0){let o=this.reserve(e.length*(n+1)+(r?2*(n+2):0)),s=$(),c=$(),l=$(),u=$(),d=$(),f=this.phase(),p=this.phase(),m=this.phase(0,10),h=Math.max(.2,Math.round(t[0]*ov/i));for(let r=0;r<e.length;r++){let o=Math.max(0,r-1),g=Math.min(e.length-1,r+1);s.subVectors(e[g],e[o]).normalize(),r||c.crossVectors(s,Math.abs(s.y)>.899?ay:iy).normalize(),l.crossVectors(s,c).normalize(),c.crossVectors(l,s).normalize(),r&&(f+=e[r].distanceTo(e[o])/i);let _=(t[o]-t[g])/Math.max(.001,e[o].distanceTo(e[g]));for(let i=0;i<=n;i++){let o=i/n*ov;u.copy(c).multiplyScalar(Math.cos(o)).addScaledVector(l,Math.sin(o));let g=t[r]*(1+a*(Math.sin(o*5+m+r*.38)+.48*Math.sin(o*11)));d.copy(e[r]).addScaledVector(u,g),u.addScaledVector(s,_).normalize();let v=this.add(d,u,p+i/n*h,f,1-a*(r?.28:2));r&&i&&this.face(v-n-2,v-n-1,v,v-1)}}if(r)for(let t of[0,e.length-1]){let r=o+t*(n+1);u.subVectors(e[t],e[t?t-1:1]).normalize();let i=this.add(e[t],u,.5,.5);for(let e=0;e<=n;e++){d.fromArray(this.data,(r+e)*sy);let t=e/n*ov,a=this.add(d,u,.5+.5*Math.cos(t),.5+.5*Math.sin(t));e&&this.tri(i,a-1,a)}}}rod(e,t,n,r=n,i=9,a=!0){this.tube([e,t],[n,r],i,a)}pillar(e,t,n,r,i,a=i,o=16){this.rod($(e,t,n),$(e,t+r,n),i,a,o)}lathe(e,t,n,r,i=24,a=1,o=0){let s=$(),c=$();this.reserve((r.length-1)*2*(i+1));for(let l=1;l<r.length;l++){let[u,d]=r[l-1],[f,p]=r[l];for(let r=0;r<=i;r++){let l=r/i*ov+o,m=Math.cos(l),h=Math.sin(l);s.set(m*(f-u),d-p,h*(f-u)/a).normalize(),this.add(c.set(e+m*d,t+u,n+h*d*a),s,r/i,u);let g=this.add(c.set(e+m*p,t+f,n+h*p*a),s,r/i,f);r&&this.face(g-3,g-2,g,g-1)}}}frond(e,t,n,r,i,a=.55,o=.5,s=0){let c=t.clone().sub(e).cross(n).normalize();c.y<0&&c.negate(),this.kind!==`cedar`&&c.lerp(iy,o).normalize();let l=$();if(s>0){let o=n.length()*s,u=t.clone().sub(e).normalize(),d=n.clone().normalize(),f=this.reserve(9);for(let s=0;s<3;s++)for(let p=0;p<3;p++){let m=s*.5,h=(p-1)*.5;l.lerpVectors(e,t,m).addScaledVector(n,h),l.y+=4*m*(1-m)*r-o*h*h*(1.34+m),l.addScaledVector(u,-o*h*m);let g=c.clone().addScaledVector(d,h*.32).addScaledVector(u,m*.2).normalize(),_=this.add(l,g,h+.5,m,X(a,1,m)*(1-.04*h),i*m);_>=f+3&&p&&this.face(_-4,_-3,_,_-1)}}else{this.reserve(6);for(let o=0;o<3;o++){let s=o*.5;for(let u of[-.5,.5]){l.lerpVectors(e,t,s).addScaledVector(n,u),o===1&&(l.y+=r);let d=this.add(l,c,u+.5,s,X(a,1,s),i*s);o&&u>0&&this.face(d-3,d-2,d,d-1)}}}}flush(){if(!this.count)return;let e=new bo,t=new xo(this.data.slice(0,this.count*sy),sy);for(let[n,r,i]of[[`position`,3,0],[`normal`,3,3],[`uv`,2,6],[`tint`,3,8],[`traits`,3,11]])e.setAttribute(n,new wo(t,r,i));e.setIndex(this.indices),e.computeBoundingSphere();let n=new xs(e,this.material);if(n.name=this.kind,n.renderOrder=this.kind===`ridge`?78:this.kind===`river`?54:this.kind===`soil`?50:this.kind===`stone`?44:0,this.parent.add(n),this.copied){this.reduce(0);let t=new bo;for(let[n,r]of Object.entries(e.attributes))t.setAttribute(n,r);t.setIndex(this.reduced),t.boundingSphere=e.boundingSphere,this.variants.push({mesh:n,near:e,far:t,close:!0}),this.reduced=[],this.copied=0}this.count=0,this.indices=[],this.data=new Float32Array}},uy=class e{root;palette;batches=new Map;variants=[];select=e=>{for(let t of this.variants){let{center:n,radius:r}=t.near.boundingSphere,i=r+(t.close?10.8:9.73);t.close=!e||e.position.distanceToSquared(n)<i*i,t.mesh.geometry=t.close?t.near:t.far}};mirror=e=>{for(let{mesh:t,near:n,far:r,close:i}of this.variants)t.geometry=e||!i?r:n};constructor(e,t){this.root=e,this.palette=t}partition(e){return new ly(this.root,this.palette[e],e,this.variants)}use(e,t=0xffffff,n=1,r=0,i=0,a=0){return this.batches.has(e)||this.batches.set(e,this.partition(e)),this.batches.get(e).paint(oy.set(t),n,r,i,a)}group(){let t=new pi;return this.root.add(t),new e(t,this.palette)}flush(){this.batches.forEach(e=>e.flush())}};function dy(e,t){let n=new Uint8Array(139776);for(let e=0;e<156;e++)for(let r=0;r<448;r++){let i=(r+.5)/448*24-12,a=(e+.5)/156*8-6.6,o=t.ground(i,a,-.537,.653)??ny(i,a);n[2*(r+e*448)]=255*sv((Sv+.053-o)/1.28)}for(let e=0;e<156;e++)for(let t=0;t<448;t++){let r=2*(t+e*448),i=0;for(let e=-3;e<23;e++){if(t+e<0||t+e>=448)continue;let a=e<0?1+e/4:1-e/23,o=2*Math.round(Math.abs(e)*.21),s=r+e*2;for(let e of[-1,0,1]){let t=n[s+e*o*448];t<39&&(i=Math.max(i,(1-t/39)*a))}}n[r+1]=i*255}let r=new cc(n,448,156,A);r.magFilter=r.minFilter=s,r.needsUpdate=!0,e.shared.channels.value=r}function fy(e,t){let n=e.use(`cascade`),r=cv(12955),i=[],a=[],o=(e,t,o,s,c,l,u,d)=>{let f=t<2.03,p=c>.22,m=Math.ceil(s/.027),h=n=>t+.034*fv(o*1.3+n*4,e)+.024*Math.sin(n*7);for(let i=0;i<3;i++){let a=i?Math.ceil(m*.159):1;for(let g=0;g<a;g++){let a=i?r(.041,.959):.5,g=i===0?1:i===1?r(.04,.246):r(.008,.046),_=i?r(-.028,.019):0,v=i?5:m,y=f?36:51,b=n.reserve((v+1)*y),x=r(.12,4.53)+(f?8:0),S=i?r(-.13,.188):0;for(let r=0;r<y;r++){let m=(r-5)/(y-6),C=Math.max(0,m),w=C*C,T=Z(.73,1,C),E=1-Z(.012,.161,Math.abs(m));for(let y=0;y<=v;y++){let D=y/v,O=a+(D-.5)*g,k=O-.5,A=.13*fv(o*3+O*6,1.1)+.037*Math.sin(O*26+o),j=Math.sin(O*21+2*C+x)*.043+.027*Math.cos(O*43+C*7),M=h(O)+_,N=(l+S+A)*C,P=e+Math.max(-m,0)*(f?2.32:14.9)-N+.14*A+.025*Math.sin(m*9+x),F=f?E*(.032+.037*Math.sin(O*23+x))-.195*Z(0,.154,-m):0,I=p?.083*T*Math.sin(O*19+x):0,ee=$(P,X(M,c-(p?.18:.135),w)+.12*Math.max(-m,0)+j*C+F+I,o+k*s*(1+.067*w-.236*Math.sin(av*C)+(p?.234:.073)*T)+j+d*C),L=$(-2*C*(t-c),l,.19*Math.sin(O*28)).normalize();if(n.add(ee,L,D,m,1,Math.sqrt(4.905/(t-c+.126)),x,i+u*.1),r&&y){let e=b+r*(v+1)+y;n.face(e-v-2,e-v-1,e,e-1)}}}}}let g=Math.sqrt((t-c)*19.62);for(let t=0;t<Math.floor(s*565);t++){let n=r(0,ov),u=r(.18,1.97),f=t%9==0;i.push(e-l+r(-.211,.098),c+r(.013,p?.135:.082),o+d+r(-.54,.54)*s),a.push(f?-.2*r(.68,1.42):Math.sin(n)*u-.81,f?r(.17,.514):r(.28,.874+.28*g),Math.cos(n)*u*(f?.17:.67),f?-r(.001,1):r(.001,1))}};return o(12.063,3.072,-3.824,.825,Sv,2.968,.935,.146),o(11.913,3.058,-4.313,.179,2.051,1.662,.431,.025),o(10.212,2.069,-4.24,.23,Sv,1.606,.423,.221),o(12.082,3.067,-3.183,.648,1.582,1.639,.93,.15),o(12.132,3.057,-2.86,.33,1.663,1.638,.609,.232),o(10.303,1.473,-3.182,.5,Sv,1.958,.946,-.201),o(10.318,1.594,-2.621,.44,.688,1.265,.879,.208),o(9.162,.708,-2.464,.469,Sv,.861,.762,.169),o(11.917,3.047,-1.917,.723,1.266,1.558,.969,-.124),o(11.649,3.092,-1.462,.34,1.053,1.322,.747,-.083),o(10.322,1.242,-1.948,.756,Sv,1.474,.948,.084),o(10.213,1.042,-1.399,.458,Sv,1.711,.67,.03),n.flush(),py(t,i,a)}function py(e,t,n){let r=new bo;r.setAttribute(`position`,new so(t,3)),r.setAttribute(`velocity`,new so(n,4));let i={value:1080},a=new yl(r,new hu({uniforms:{...e.shared,resolution:i},transparent:!0,depthWrite:!1,vertexShader:`
      uniform float clock,resolution,breeze;
      attribute vec4 velocity;
      varying float weight,isMist;
      void main(){
        vec3 p=position;
        float r=abs(velocity.w);
        isMist=step(velocity.w,0.);
        float life=mix(velocity.y*.206,1.5+r,isMist);
        float t=fract(r+clock/life);
        float age=life*t;
        vec3 drift=velocity.xyz*age;
        drift.y-=4.905*age*age*(1.-isMist);
        drift.x-=.19*sin(7.*t+position.z)*isMist*age*breeze;
        p+=drift;
        weight=mix(.536,.041,isMist)*smoothstep(.0,.136,t)*(1.-smoothstep(.24,1.,t));
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
        float radius=mix(.004+.022*r,.237+.534*t,isMist);
        gl_PointSize=clamp(radius*resolution/max(.1,gl_Position.w),.96,298.);
      }
    `,fragmentShader:`
      varying float weight,isMist;
      uniform float daylight;
      void main(){
        vec2 p=(gl_PointCoord-.5)*2.;
        float alpha=exp(-dot(p,p)*mix(2.9,4.93,isMist));
        gl_FragColor=vec4(vec3(.57,.686,.713)*(.17+daylight*.83),weight*alpha);
      }
    `}));return a.name=`Spindrift`,a.renderOrder=6,e.scene.add(a),(t=!0)=>{a.visible=t,i.value=e.renderer.domElement.height}}function my(){return`
varying vec3 W,dye,N;
varying vec2 st,feature;
uniform mat4 mirrorUV;
uniform sampler2D mirrored,channels,riverbed,gravel;
${Ty}
${t2}
void main(){
  vec3 ray=W-cameraPosition;
  float dist=length(ray);
  ray/=dist;
  float t=clock;
  vec3 light=mix(vec3(.21,.36,.58),vec3(1.),daylight);
  #ifdef CASCADE
    float age=max(0.,st.y);
    float layer=floor(feature.y);
    float density=fract(feature.y)*10.;
    float phase=feature.x;
    float running=dye.x;
    // Surface tension divides the sheet into thin veils and broken droplets.
    vec2 uv=vec2(.893*W.z+.081*phase,running*.48);
    float curl=texture(weather,uv*vec2(.38,.8)).r;
    vec3 a=texture(weather,uv*vec2(1.43,.49)+.029*curl).rgb;
    vec3 b=texture(weather,uv*vec2(3.38,.85)-.037*a.r).rgb;
    vec3 c=texture(weather,uv*vec2(7.6,3.14)+a.g*.113).rgb;
    float rebound=step(7.,phase);
    float crest=rebound*(1.-smoothstep(.032,.338,abs(st.y+.012+.161*(a.g-.5))));
    float landing=smoothstep(.836,1.,age);
    float horizon=mix(smoothstep(-.17,.19,age),1.,rebound);
    float edge=sin(clamp(st.x,0.,1.)*pi);
    float ribbon=smoothstep(.08,.27,age)*(.46*(a.r-.49)+.46*(curl-.5));
    float rim=smoothstep(.0,.298,edge);
    float veil=rim*smoothstep(.073,.519,edge+.274*(a.g-.5)+.143*(curl-.5)+ribbon);
    float eddy=max(crest,landing);
    float spume=texture(weather,W.zy*vec2(.784,.937)+vec2(.083*t,-.624*t)+.073*a.gr).g;
    float froth=smoothstep(.23,.855,.42*a.r+.24*b.r+.2*b.g+.14*c.g+.038*age);
    float breakup=mix(.79+.18*a.g,smoothstep(.18,.683,a.r*.56+b.r*.31+c.g*.22),smoothstep(.03,.91,age));
    float debris=texture(weather,vec2(W.z*2.896,running*1.87)+.114*c.rg).g;
    float swash=smoothstep(.223,.669,a.g*.39+b.r*.29+c.r*.29+debris*.243);
    float fine=clamp(1.-.51*layer+.287*swash,.19,.98);
    float tumble=.45*spume+.32*c.g+.23*b.g;
    float alpha=veil*(.261+.479*froth)*breakup*density*fine*swash;
    alpha*=smoothstep(-.095-.045*rebound,.061-.108*rebound,st.y)*(.732+.268*debris);
    alpha+=.368*crest*veil*smoothstep(-.112,.01,st.y)*smoothstep(.137,.714,tumble);
    alpha*=1.-smoothstep(.976,1.079,age+.069*(1.-tumble));
    alpha*=mix(1.,smoothstep(.134,.53,tumble),eddy*.588);
    float strike=texture(weather,vec2(W.z*3.05,running*2.961)+.036*vec2(curl,a.r)).r;
    alpha*=.704+.649*smoothstep(.226,.67,strike+.266*(a.g-.5));
    vec3 n=normalize(N+vec3(.29*(a.g-.5),.37*(c.r-.5),.72*(a.r-.5)+.39*(b.r-.5)));
    float shaft=shade(W,n);
    vec3 highlight=groveRadiance(reflect(ray,n),.166);
    vec3 clear=vec3(.042,.121,.116)*light+highlight*.13;
    vec3 white=vec3(.65,.76,.778)*light*(.93+.28*b.g);
    float foam=clamp(.024+froth*(.46+.363*age)+.149*layer+.34*smoothstep(.81,.99,age),0.,1.);
    foam=mix(foam,clamp(.467+1.13*(tumble-.34),.16,1.),eddy);
    vec3 col=mix(clear,white,foam*horizon);
    col*=.472+.425*spume+.618*strike;
    col*=(.624+.411*shaft)*(.71+.32*debris+.314*c.g);
    vec2 thread=vec2(W.z*7.391,running*14.3);
    float spark=texture(weather,thread).g;
    float sparkle=smoothstep(.652,.962,spark);
    col+=vec3(.31,.386,.40)*(smoothstep(.663,.932,c.r)*.55+sparkle)*light;
    col+=vec3(.114,.183,.191)*smoothstep(.14,.63,age)*spark*light;
    alpha*=.69+.619*spark;
    gl_FragColor=vec4(air(col,ray,dist,W.y),alpha);
  #else
    vec2 p=W.xz;
    vec2 sampleUV=(p+vec2(12.,6.6))/vec2(24.,8.);
    vec2 bed=texture(channels,sampleUV).rg;
    float depth=max(.0,bed.x*1.28-.053);
    float wake=bed.y;
    vec2 toImpact=p-vec2(9.08,-2.41);
    float impact=exp(-dot(toImpact*vec2(.92,.462),toImpact*vec2(.92,.462)));
    float pour=smoothstep(9.43,11.14,-W.x);
    float bank=1.-smoothstep(.0,.19,depth);
    vec3 pattern=texture(weather,p*vec2(.158,.321)+vec2(.086*t,.014*t)).rgb;
    vec2 flow=p+vec2(.49,.064*sin(.92*p.x)) * t;
    vec3 a=texture(weather,p*vec2(.216,.49)+vec2(.153*t,.024*t)+.074*pattern.rg).rgb;
    vec3 b=texture(weather,p*vec2(.524,.387)+vec2(.181*t,-.026*t)+.042*a.gr).rgb;
    vec3 ripple=texture(weather,p*vec2(1.162,.644)+vec2(.46*t,.053*t)-.046*b.rr).rgb;
    vec2 d=(a.rg+b.gr*.76+pattern.gr*.41-1.085)*vec2(.096,.131)+.023*(ripple.rg-.5);
    d*=.753+wake*.96+impact*1.23;
    vec3 n=normalize(vec3(d.x,1.,d.y));
    float direct=shade(W,n)*walkerShade(W,n);
    float fres=.045+.911*pow(1.-clamp(-dot(n,ray),0.,1.),4.12);
    vec4 s=mirrorUV*vec4(W,1.);
    vec2 reflectedUV=s.xy/s.w*.5+.5+d*vec2(.23,.295);
    vec3 reflection=texture(mirrored,clamp(reflectedUV,vec2(.002),vec2(.998))).rgb;
    vec3 refracted=refract(ray,n,.751);
    vec2 stoneUV=(p+refracted.xz*depth/max(.31,-refracted.y))*.581;
    vec3 pebble=texture(riverbed,stoneUV).rgb;
    vec3 detail=texture(gravel,stoneUV).rgb;
    float focus=1.-smoothstep(.05,.23,abs(a.r-b.g));
    vec3 unit=exp(-depth*vec3(2.73,1.57,1.333));
    vec3 sub=pebble*vec3(.668,.862,.857)*(.71+.41*detail.r+.31*detail.g);
    float skylight=.46+direct*(1.648+focus*1.416);
    vec3 bottom=(unit*sub+(1.-unit)*vec3(.023,.062,.068))*skylight*light;
    vec3 color=mix(bottom,reflection,fres);
    float seam=texture(weather,vec2(flow.x*.131,p.y*1.776)+.112*a.rg).g;
    float lather=(.27*seam+.26*a.r+.25*b.g+.22*ripple.r);
    float whitewater=smoothstep(.68,.823,lather+.15*wake+.263*impact+.09*bank);
    float stream=whitewater*clamp(.089+.97*wake+.99*impact+.46*bank,0.,1.);
    stream+=pour*smoothstep(.341,.66,lather+.072*wake)*.69;
    color*=1.-.323*pour;
    vec3 white=vec3(.55,.716,.743)*(.53+direct*.67)*light;
    if(W.x>5.55){
      // Aeration around three distinct jets. Trails advect between the
      // stones and break up into patches instead of forming a white disk.
      vec2 unstable=p+.29*(a.rg-.5)+.161*(pattern.gr-.5);
      vec2 jet=(unstable-vec2(9.107,-3.676))*vec2(1.481,2.258);
      vec2 middle=(unstable-vec2(8.32,-2.618))*vec2(1.63,1.95);
      vec2 toe=(unstable-vec2(8.768,-1.718))*vec2(1.39,1.87);
      float churn=exp(-dot(jet,jet))+exp(-dot(middle,middle))+exp(-dot(toe,toe));
      float bubbles=texture(weather,p*vec2(1.815,1.383)+vec2(t*.46,0.)+.067*b.rg).g;
      float boil=.33*bubbles+.328*ripple.g+.339*pattern.r;
      float pocket=smoothstep(.366,.726,boil);
      float hit=clamp(churn*(.372+pocket)+lather*.89-.194,0.,1.);
      float islands=hit*(.066+.914*pocket)+.133*smoothstep(.69,.92,bubbles);
      stream=mix(stream,clamp(islands+stream*.109,0.,1.),smoothstep(.01,.58,impact));
      white*=.69+.58*bubbles+.27*smoothstep(.453,.813,boil);
    }
    color=mix(color,white,min(1.,stream));
    float sparkle=pow(max(0.,dot(sunDir,reflect(ray,n))),474.);
    color+=vec3(11.,7.4,3.77)*sparkle*direct*daylight;
    color+=vec3(1.,.431,.156)*warmth(W,n)*(.111+.37*pattern.g);
    gl_FragColor=vec4(air(color,ray,dist,W.y),1.);
  #endif
}
`}function hy(e,t,n){let{x:r,z:i,floor:a}=vv,o=$(r+vv.spout,a+.737,i+.115),s={value:0},c={value:0},u=new mm(256,{type:_,generateMipmaps:!0,minFilter:l}),d=new ip(.034,68,u);d.position.set(r,a+.804,i),e.shared.shelter.value=u.texture;let f={value:$(r,a+.737,i)},p=$(),m=$(),h={value:1},g={...e.shared,pool:f,jetEnd:h,impact:{value:o},cup:{value:n.position},agitation:s,age:c},v=new hu({uniforms:g,transparent:!0,depthWrite:!0,side:2,vertexShader:`
      varying vec3 wp;
      void main(){
        wp=(modelMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
      }
    `,fragmentShader:`
      uniform float agitation,age,jetEnd;
      uniform vec3 impact,cup,pool;
      uniform samplerCube shelter;
      varying vec3 wp;
      ${Ty}
      ${t2}
      vec2 rings(vec2 pos,float rate,float radius,float fall,float strength){
        float r=length(pos);
        return strength*pos/max(.005,r)*sin(rate*r-clock*radius)*exp(-r*fall);
      }
      void main(){
        vec2 p=wp.xz-impact.xz;
        vec2 center=wp.xz-pool.xz;
        vec2 axis=center/vec2(.801,.512);
        float edge=length(axis);
        float d=length(p);
        float rip=1.+.33*sin(clock*3.218)+.19*cos(clock*7.07);
        vec3 grain=texture(weather,wp.xz*.458+vec2(.031,-.062)*clock).rgb;
        vec2 offset=.019*(grain.rg-.5);
        float feed=smoothstep(.81,.992,jetEnd);
        offset+=rings(p,114.,31.,8.43,.127*rip*feed);
        offset+=rings(p,69.,24.,6.57,.041*feed);
        offset+=rings(p+vec2(.024,-.012),166.,37.,9.91,.053*feed);
        vec2 strike=center+vec2(.194,.015);
        float distDip=length(strike);
        float impactWave=smoothstep(.849,.899,age)*exp(-9.*abs(distDip-(age-.867)*.91));
        float retreat=smoothstep(1.409,1.503,age)*exp(-10.*abs(distDip-(age-1.455)*1.03));
        offset+=rings(strike,61.,26.,1.33,.078*agitation+.19*impactWave+.154*retreat);
        offset+=rings(wp.xz-cup.xz,97.,29.,3.36,agitation*.109);
        vec2 drip=strike-vec2(.018,.044);
        float wave=smoothstep(1.553,1.615,age)*exp(-24.*abs(length(drip)-(age-1.596)*.836));
        offset+=rings(drip,107.,34.,4.53,.152*wave);
        offset-=axis*.21*smoothstep(.955,1.003,edge);
        vec3 n=normalize(vec3(offset.x,1.,offset.y));
        vec3 v=cameraPosition-wp;
        float len=length(v);
        v/=len;
        vec3 r=reflect(-v,n);
        vec3 lamp=normalize(pool+vec3(1.07,1.17,.041)-wp);
        vec3 bamboo=normalize(impact+vec3(.0,.53,-.15)-wp);
        float fres=.072+.83*pow(1.-max(.0,dot(v,n)),4.);
        vec3 dir=normalize(r+vec3(center.x,-.036,center.y)*.62);
        vec3 glint=textureLod(shelter,dir,1.42+length(offset)*6.).rgb;
        vec3 reflections=glint*mix(vec3(.27,.39,.64),vec3(1.),daylight);
        float splash=exp(-d*d*435.)*rip*feed;
        vec3 c=vec3(.013,.047,.044)*(.67+.52*grain.r)*(.24+.76*daylight);
        c*=.742+.27*(1.-smoothstep(.66,1.,edge));
        c=mix(c,reflections,min(1.,fres*1.93+.173));
        float spec=pow(max(dot(r,lamp),0.),138.);
        c+=vec3(1.,.43,.129)*spec*(1.73+.56*sin(clock*8.3));
        c+=vec3(1.,.49,.19)*.24*pow(max(dot(r,lamp),0.),11.);
        c+=vec3(.11,.089,.036)*pow(max(dot(r,bamboo),0.),169.);
        c+=vec3(.19,.283,.301)*splash*(.71+.4*grain.g);
        c+=vec3(.14,.184,.234)*length(offset)*1.94;
        c*=1.-.53*exp(-dot(wp.xz-cup.xz,wp.xz-cup.xz)*42.);
        gl_FragColor=vec4(air(c,-v,len,wp.y),.81+.188*fres);
      }
    `}),y=new xs(new ru(.824,84),v);y.rotation.x=-av/2,y.scale.y=.637,y.position.set(r,a+.737,i),y.name=`Spring pool`,y.renderOrder=2,e.scene.add(y);let b=new xs(new iu(1,1,1,18,43,!0),new hu({transparent:!0,depthWrite:!1,uniforms:g,vertexShader:`
      uniform float clock;
      varying vec3 W,N;
      varying float t;
      void main(){
        t=.5-position.y;
        float phase=4.4*sqrt(t+.011)-13.*clock;
        float radius=.0224*pow(1.+14.3*t,-.273)*(1.+.095*sin(phase*3.2)+.057*cos(phase*6.3));
        vec3 p=position*vec3(radius,.508,radius);
        p.z+=.169*sqrt(t+.008)-.015+.0013*sin(phase);
        p.x+=.0011*cos(phase*1.53)+.0014*sin(phase*2.83)*t;
        N=normalize(normal+vec3(.176*sin(phase*3.),.16*normal.z/sqrt(t+.05),.117*cos(phase*4.)));
        W=(modelMatrix*vec4(p,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(W,1.);
      }
    `,fragmentShader:`
      varying vec3 W,N;
      varying float t;
      uniform float clock;
      uniform float jetEnd;
      ${Ty}
      void main(){
        if(t>jetEnd)discard;
        vec3 v=normalize(cameraPosition-W),n=normalize(N);
        vec3 r=reflect(-v,n);
        float edge=pow(1.-clamp(dot(n,v),0.,1.),2.);
        vec3 glass=groveRadiance(r,.113);
        float speck=pow(max(.0,dot(r,normalize(vec3(.973,.31,-.13)))),21.);
        vec3 water=vec3(.119,.216,.217)*(.42+.58*daylight);
        vec3 color=mix(water,glass*.36,edge+.28)+vec3(1.,.49,.13)*speck;
        color+=vec3(.32,.387,.399)*smoothstep(.887,1.,t);
        gl_FragColor=vec4(color,.53+.33*edge+.09*sin(t*154.-clock*53.));
      }
    `}));b.position.set(r+vv.spout,a+.98,i-.035),b.name=`Flowing spring`,b.renderOrder=3,e.scene.add(b);let x=cv(432302),S=[],C=[];for(let e=0;e<104;e++){let e=x(0,ov),t=x(.14,.73);S.push(o.x+x(-.013,.013),o.y,o.z+x(-.019,.017)),C.push(Math.cos(e)*t*.71+.77,t,Math.sin(e)*t*.81+.24,x(.001,.28))}let w=py(e,S,C),T=new bc(new ou(1,9,6),new ls({color:0xadc8ca,transparent:!0,opacity:.56}),12),E=new fi;T.frustumCulled=!1,T.renderOrder=5,e.scene.add(T),e.sleepers.push(T);let D=new xs(new ru(.127,36),new ls({color:4350305,transparent:!0,opacity:.71,side:2}));return D.rotation.x=-av/2,D.renderOrder=3,n.add(D),e.onBake.push(()=>{let t=[];e.scene.traverseVisible(r=>{(r===e.dynamic||r===y||r===b||r===n||r instanceof yl||r instanceof xs&&(r.material===e.palette.river||r.material===e.palette.cascade))&&t.push(r)}),t.forEach(e=>e.visible=!1),d.update(e.renderer,e.scene),t.forEach(e=>e.visible=!0)}),()=>{let e=t.time-t.triggered.basin-.488;if(h.value=1,e>.23&&e<2.29){p.set(0,1,0).applyQuaternion(n.quaternion);for(let e=0;e<96;e++){let t=e/96;m.copy(b.position).sub(n.position),m.y+=.508*(.5-t),m.z+=.169*Math.sqrt(t+.008)-.015;let r=m.dot(p);if(r>=0&&r<.127&&m.lengthSq()-r*r<.136*.136){h.value=t;break}}}if(w(h.value>.97),c.value=e,s.value=Z(.861,.968,e)*(1-Z(1.37,1.477,e)),T.count=0,e>1.449&&e<2.049){for(let t=0;t<12;t++){let n=e-(1.468+t*.023),o=.039+.036*t-4.905*n*n;n<0||o<0||(E.position.set(r-.195+.049*Math.cos(t*3.68)+.157*n,a+.738+o,i+.017+.069*Math.sin(t*2.77)),E.scale.set(.004,.006+.031*n,.004),E.updateMatrix(),T.setMatrixAt(T.count++,E.matrix))}T.instanceMatrix.needsUpdate=!0}T.visible=T.count>0;let o=Z(.88,1.29,e)*(1-Z(1.63,2.17,e));D.visible=o>.01,D.position.y=.023+.107*o}}var gy=class extends nf{constructor(e){super(e),this.type=_}parse(e){let t=function(e,t){switch(e){case 1:throw Error(`THREE.HDRLoader: Read Error: `+(t||``));case 2:throw Error(`THREE.HDRLoader: Write Error: `+(t||``));case 3:throw Error(`THREE.HDRLoader: Bad File Format: `+(t||``));default:case 4:throw Error(`THREE.HDRLoader: Memory Error: `+(t||``))}},n=function(e,t,n){t||=1024;let r=e.pos,i=-1,a=0,o=``,s=String.fromCharCode.apply(null,new Uint16Array(e.subarray(r,r+128)));for(;0>(i=s.indexOf(`
`))&&a<t&&r<e.byteLength;)o+=s,a+=s.length,r+=128,s=String.fromCharCode.apply(null,new Uint16Array(e.subarray(r,r+128)));return-1<i&&(!1!==n&&(e.pos+=a+i+1),o+s.slice(0,i))},r=function(e){let r=/^#\?(\S+)/,i=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,a=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,o=/^\s*FORMAT=(\S+)\s*$/,s=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,c={valid:0,string:``,comments:``,programtype:`RGBE`,format:``,gamma:1,exposure:1,width:0,height:0},l,u;for((e.pos>=e.byteLength||!(l=n(e)))&&t(1,`no header found`),(u=l.match(r))||t(3,`bad initial token`),c.valid|=1,c.programtype=u[1],c.string+=l+`
`;l=n(e),!1!==l;)if(c.string+=l+`
`,l.charAt(0)===`#`)c.comments+=l+`
`;else if((u=l.match(i))&&(c.gamma=parseFloat(u[1])),(u=l.match(a))&&(c.exposure=parseFloat(u[1])),(u=l.match(o))&&(c.valid|=2,c.format=u[1]),(u=l.match(s))&&(c.valid|=4,c.height=parseInt(u[1],10),c.width=parseInt(u[2],10)),c.valid&2&&c.valid&4)break;return c.valid&2||t(3,`missing format specifier`),c.valid&4||t(3,`missing image size specifier`),c},i=function(e,n,r){let i=n;if(i<8||i>32767||e[0]!==2||e[1]!==2||e[2]&128)return new Uint8Array(e);i!==(e[2]<<8|e[3])&&t(3,`wrong scanline width`);let a=new Uint8Array(4*n*r);a.length||t(4,`unable to allocate buffer space`);let o=0,s=0,c=4*i,l=new Uint8Array(4),u=new Uint8Array(c),d=r;for(;d>0&&s<e.byteLength;){s+4>e.byteLength&&t(1),l[0]=e[s++],l[1]=e[s++],l[2]=e[s++],l[3]=e[s++],(l[0]!=2||l[1]!=2||(l[2]<<8|l[3])!=i)&&t(3,`bad rgbe scanline format`);let n=0,r;for(;n<c&&s<e.byteLength;){r=e[s++];let i=r>128;if(i&&(r-=128),(r===0||n+r>c)&&t(3,`bad scanline data`),i){let t=e[s++];for(let e=0;e<r;e++)u[n++]=t}else u.set(e.subarray(s,s+r),n),n+=r,s+=r}let f=i;for(let e=0;e<f;e++){let t=0;a[o]=u[e+t],t+=i,a[o+1]=u[e+t],t+=i,a[o+2]=u[e+t],t+=i,a[o+3]=u[e+t],o+=4}d--}return a},a=function(e,t,n,r){let i=2**(e[t+3]-128)/255;n[r+0]=e[t+0]*i,n[r+1]=e[t+1]*i,n[r+2]=e[t+2]*i,n[r+3]=1},o=function(e,t,n,r){let i=2**(e[t+3]-128)/255;n[r+0]=eo.toHalfFloat(Math.min(e[t+0]*i,65504)),n[r+1]=eo.toHalfFloat(Math.min(e[t+1]*i,65504)),n[r+2]=eo.toHalfFloat(Math.min(e[t+2]*i,65504)),n[r+3]=eo.toHalfFloat(1)},c=new Uint8Array(e);c.pos=0;let l=r(c),u=l.width,d=l.height,f=i(c.subarray(c.pos),u,d),p,m,h;switch(this.type){case g:h=f.length/4;let e=new Float32Array(h*4);for(let t=0;t<h;t++)a(f,t*4,e,t*4);p=e,m=g;break;case _:h=f.length/4;let t=new Uint16Array(h*4);for(let e=0;e<h;e++)o(f,e*4,t,e*4);p=t,m=_;break;default:throw Error(`THREE.HDRLoader: Unsupported type: `+this.type)}return{width:u,height:d,data:p,header:l.string,gamma:l.gamma,exposure:l.exposure,type:m,colorSpace:ft,minFilter:s,magFilter:s,generateMipmaps:!1,flipY:!0}}setDataType(e){return this.type=e,this}},_y=[`slate`,`moss`,`sugi`,`sugi-n`,`kaede`,`kaede-n`,`granite`,`granite-n`,`floor`,`floor-n`,`needles`,`needles-n`,`river`,`river-n`,`timber`,`vermilion`,`fern`,`maple`,`cedar`,`valley`,`hills`];function vy(){let e=document.createElement(`canvas`);e.width=1464,e.height=228;let t=e.getContext(`2d`),n=cv(51921);t.fillStyle=t.strokeStyle=`white`;for(let e=0;e<12;e++){let r=122*(e+.5),i=n(-8,8),a=t=>r+i*(1-t)+3*Math.sin(7*t+e),o=(e,n,r,i,a)=>{t.lineWidth=a,t.beginPath(),t.moveTo(e,n),t.lineTo(r,i),t.stroke()},s=n(.62,1.41);for(let e=0;e<76;e++){let t=(e+.5)/77,r=226*t+2,i=a(t);o(i,r,a(t+.019),r+4.295,1+t*4.198);let c=(e%2?1:-1)*n(17,46)*t**s,l=.29*Math.abs(c)+n(-5,8);o(i,r,i+c,r+l,1+t*2);for(let e=0;e<21;e++){let e=n(.23,1),a=i+c*e,s=r+l*e;o(a,s,a+c*n(.017,.29),s+n(-14,17)*t,n(.67,4.7))}}}let r=new Tl(e);return r.anisotropy=2,r}function yy(){let e=new Uint8Array(1048576),n=cv(793);for(let t=0;t<262144;t++){let r=t%512/512,i=Math.floor(t/512)/512,a=0,o=0;for(let e=0;e<6;e++){let t=8<<e,n=r*t,s=i*t,c=Math.floor(n),l=Math.floor(s),u=(n,r)=>fv(n%t+e*3,r%t+e*47),d=n-c,f=s-l,p=u(c,l)*(1-d)+u(c+1,l)*d,m=u(c,l+1)*(1-d)+u(c+1,l+1)*d,h=p*(1-f)+m*f;a+=h*.56**e,e>=3&&(o+=h*.62**(e-3))}e[t*4]=Math.max(0,Math.min(255,128+88*a)),e[t*4+1]=Math.max(0,Math.min(255,128+88*o)),e[t*4+2]=n(0,256),e[t*4+3]=255}let r=new cc(e,512,512);return r.generateMipmaps=!0,r.minFilter=l,r.magFilter=s,r.wrapS=r.wrapT=t,r.needsUpdate=!0,r}async function by(){let e=await(await fetch(`/kasumi-pass/indirect.bin`)).arrayBuffer();if(e.byteLength!==2580480)throw Error(`Missing light probes`);let t=new fr(new Uint8Array(e),96,40,168);return t.format=T,t.minFilter=t.magFilter=s,t.needsUpdate=!0,t}async function xy(e){let n=new rf,i=by(),a=new gy().loadAsync(`/kasumi-pass/materials/grove.hdr`),o=await Promise.all(_y.map(async i=>{let a=/^(granite|needles|floor|river|kaede|sugi)(-n)?$/.test(i)?await e.loadAsync(`/kasumi-pass/materials/`+i+`.ktx2`):await n.loadAsync(`/kasumi-pass/materials/`+i+`.webp`);return i.endsWith(`-n`)||(a.colorSpace=dt),[`fern`,`maple`,`cedar`,`valley`].includes(i)?i!==`valley`&&(a.anisotropy=2):(a.wrapS=a.wrapT=[`slate`,`moss`,`timber`,`vermilion`,`hills`].includes(i)?r:t,a.anisotropy=i.endsWith(`-n`)?2:4),[i,a]})),s=await a;return s.wrapS=t,s.minFilter=l,s.generateMipmaps=!0,s.needsUpdate=!0,{...Object.fromEntries(o),grove:s,indirect:await i}}var Sy=new G(-.5,.38,-.81).normalize();function Cy(e){return{clock:{value:0},sunPower:{value:1},indirect:{value:e.indirect},breeze:{value:.6},sunDir:{value:Sy},shadowTex:{value:null},lightSpace:{value:new q},movingSpace:{value:new q},movingDepth:{value:null},traveler:{value:new G(0,-25,0)},silhouette:{value:1},soles:{value:[new G(0,-25,0),new G(0,-25,0)]},weather:{value:yy()},mossMap:{value:e.moss},slateMap:{value:e.slate},valley:{value:e.valley},grove:{value:e.grove},shelter:{value:null},channels:{value:null},mirrored:{value:null},mirrorUV:{value:new q},reflecting:{value:0},reliefMode:{value:0},lamps:{value:Array.from({length:12},()=>new cr(0,-50,0,0))},daylight:{value:1}}}var wy=`
attribute vec3 tint;
attribute vec3 traits;
varying vec3 W;
varying vec3 N;
varying vec3 dye;
varying vec2 feature;
varying vec2 st;
uniform float clock, breeze;
uniform vec3 traveler;
void main(){
  mat4 model=modelMatrix;
  #ifdef USE_INSTANCING
    model=modelMatrix*instanceMatrix;
  #endif
  W = (model * vec4(position,1.)).xyz;
  N = normalize(mat3(model) * normal);
  dye = tint;
  #ifdef USE_INSTANCING_COLOR
    dye *= instanceColor;
  #endif
  feature = traits.xy;
  st = uv;
  #ifdef RIDGE
    // Draw the outer ring in a compressed frustum, preserving the parallax
    // of actual distances of 0.34 to 2.5 km across the gorge.
    W+=cameraPosition*(.861+.093*feature.x);
  #endif
  #if defined(LEAF) && defined(USE_INSTANCING)
    vec3 stem=instanceMatrix[3].xyz;
    float fade=smoothstep(.27,.71,distance(cameraPosition,stem));
    W=mix(stem,W,fade);
  #endif
  #ifdef WIND
    float phase = .97 * clock - W.x * .9 + W.z * 1.15 + W.y * .69;
    float sway = sin(phase) + .32 * cos(2.35 * phase - clock * 2.0 + W.z * 6.);
    float ripple = cos(phase * 1.41 + W.x * 6.7 + clock * 1.9);
    W += breeze * traits.z * vec3(.37 + .6 * sway, .22 * ripple, .32 * ripple - .29 * sway);
  #endif
  #if defined(GRASS) || defined(FERN)
    vec3 d=W-traveler;
    float brush=(1.-smoothstep(.173,.653,length(d.xz)))*smoothstep(.019,.183,d.y)*(1.-smoothstep(.62,1.26,d.y));
    W.xz+=d.xz*brush*.61;
    W.y-=min(.111,abs(d.y)*.473)*brush;
  #endif
  #ifdef CASCADE
    dye.x=st.y-clock*traits.z*(1.+.031*sin(feature.x));
    float a=feature.x+dye.x*6.3;
    float volume=max(0.,st.y);
    W.x+=volume*(.046*sin(a+W.z*4.2)+.021*cos(2.51*a+st.x));
    W.y+=volume*.03*sin(1.3*a+W.z*6.6);
    W.z+=volume*(.037*cos(a*2.1+W.z)+.021*sin(1.16*a-st.x*3.));
    float lip=step(7.,feature.x)*(1.-smoothstep(.0,.38,abs(st.y)));
    float flutter=.019*sin(5.116*a+W.z*32.317)+.016*cos(3.112*a+st.x*24.12);
    W.x-=flutter*(volume+lip);
    W.z+=volume*flutter;
    W.y+=lip*(.042*sin(3.774*a+W.z*14.857)+.52*flutter);
  #endif
  gl_Position = projectionMatrix * viewMatrix * vec4(W, 1.);
}
`,Ty=`
uniform vec3 sunDir;
uniform float daylight, sunPower;
uniform sampler2D valley, grove;
const float pi = 3.14159265;
// The clipped solar disk is evaluated separately by the key light.
vec3 groveRadiance(vec3 r, float roughness){
  vec2 p=vec2(.688+atan(r.x,-r.z)*.159155,.5+asin(clamp(r.y,-1.,1.))*.31831);
  float lod=clamp(1.+roughness*7.83,1.,8.);
  vec3 col=textureLod(grove,p,lod).rgb;
  return col*mix(vec3(.105,.207,.417),vec3(1.),daylight);
}
vec3 air(vec3 c, vec3 ray, float dist, float height){
  float sun = pow(max(0., dot(ray, sunDir)), 5.);
  float fog = 1. - exp(-max(0.,dist-2.) * (.0087 + .013 * exp(-max(0.,height) * .18)));
  vec3 haze = mix(vec3(.19,.274,.34),vec3(.92,.73,.48),sun);
  haze *= mix(vec3(.18,.35,.55), vec3(1.), daylight);
  return mix(c, haze, fog);
}
`,Ey=`
varying vec2 st;
uniform sampler2D baseMap;
void main(){
  
  #ifdef CUTOUT
    vec4 sampled = texture(baseMap, st);
    if (sampled.a < .395) discard;
  #endif

  gl_FragColor = vec4(1.);
}
`,e2=`
vec3 emboss(vec3 p,vec3 n,vec2 uv,vec2 xy,float strength){
  vec3 q0=dFdx(p),q1=dFdy(p);
  vec2 s=dFdx(uv),t=dFdy(uv);
  vec3 a=cross(q1,n),b=cross(n,q0);
  vec3 T=a*s.x+b*t.x, B=a*s.y+b*t.y;
  xy=(xy*2.-1.)*strength;
  float k=inversesqrt(max(1.e-21,max(dot(T,T),dot(B,B))));
  return normalize((T*xy.x+B*xy.y)*k+n*sqrt(max(.03,1.-dot(xy,xy))));
}
vec3 projectWeights(vec3 n){
  vec3 w=n*n;
  w*=w;
  return w / max(.0001,w.x+w.y+w.z);
}
vec3 triplanar(sampler2D source,vec3 p,vec3 weights){
  return texture(source,p.zy).rgb*weights.x+texture(source,p.xz).rgb*weights.y+texture(source,p.xy).rgb*weights.z;
}
`,t2=`
uniform highp sampler2DShadow shadowTex;
uniform mat4 lightSpace, movingSpace;
uniform vec3 traveler, soles[2];
uniform float silhouette;
uniform highp sampler2DShadow movingDepth;
uniform vec4 lamps[12];
uniform float clock;
uniform sampler2D weather;
uniform float reflecting, reliefMode;
uniform highp sampler3D indirect;

// Filtered 25 cm probes in world space (Blender BVH). RGB stores reflected
// irradiance, alpha stores cosine-weighted visibility of the upper hemisphere.
vec4 probeAt(vec3 p, vec3 n){
  vec3 uv=(p+n*.157-vec3(-12.,-1.,-23.))/vec3(24.,10.,42.);
  vec3 edge=abs(uv-.5);
  float blend=1.-smoothstep(.429,.50,max(edge.x,max(edge.y,edge.z)));
  vec4 bake=texture(indirect,uv);
  return mix(vec4(.108,.069,.044,.62),bake,blend);
}
vec3 indirectLight(vec3 ambient, vec4 local, vec3 n) {
  float sky=.37+.808*local.a;
  vec3 bleeding=local.rgb*vec3(.517,.464,.397)*(.85-.22*n.y);
  bleeding*=mix(vec3(.127,.248,.499),vec3(sunPower),daylight);
  return sky*ambient+bleeding;
}

float shade(vec3 p, vec3 n){
  vec3 s = (lightSpace * vec4(p + n * .012,1.)).xyz * .5 + .5;
  float edge = max(abs(s.x-.5),abs(s.y-.5));
  if (edge > .5) return .68;
  s.z -= .00016;
  #if defined(CUTOUT) || defined(GRASS)
    return texture(shadowTex,s);
  #else
    const float r = .00037;
    float sha = texture(shadowTex,s) * .2;
    sha += texture(shadowTex, s + vec3(r,r*.42,0.)) * .2;
    sha += texture(shadowTex, s - vec3(r,r*.42,0.)) * .2;
    sha += texture(shadowTex, s + vec3(-r*.42,r,0.)) * .2;
    sha += texture(shadowTex, s - vec3(-r*.42,r,0.)) * .2;
    return mix(sha,.68,smoothstep(.463,.5,edge));
  #endif
}

float walkerShade(vec3 p, vec3 n){
  vec3 d=p-traveler;
  if(dot(d,d)>26.)return 1.;
  vec3 q=(movingSpace*vec4(p+n*.0035,1.)).xyz*.5+.5;
  if(max(abs(q.x-.5),abs(q.y-.5))>=.497 || q.z<0. || q.z>1.)return 1.;
  q.z-=.00051;
  float r=.0016+.0021*max(0.,q.z-.34);
  return .25*(texture(movingDepth,q+vec3(r,0.,0.))+texture(movingDepth,q-vec3(r,0.,0.))
    +texture(movingDepth,q-vec3(0.,r,0.))+texture(movingDepth,q+vec3(0.,r,0.)));
}
float contact(vec3 p) {
  vec3 d=(p-traveler)*vec3(1.,1.2,1.);
  float r=dot(d,d);
  if(r>1.54)return 1.;
  float c=1.-.48*exp(-6.1*r);
  for(int j=0;j<2;j++){
    d=(p-soles[j])*vec3(1.,1.92,1.);
    c*=1.-.67*exp(-58.*dot(d,d));
  }
  return c;
}

float nearbyLamp(vec4 lamp, vec3 w, vec3 n){
  vec3 delta=lamp.xyz-w;
  float d=dot(delta,delta)+.065;
  float incidence=max(0.,dot(n,delta)*inversesqrt(d));
  return max(0.,1./d-.072)*lamp.w*(.23+.77*incidence);
}
float warmth(vec3 w, vec3 n){
  // An emitter's attenuation reaches zero at 3.72 m. Clip whole rows of
  // lamps against the path before normalizing their light directions.
  const float reach=3.73;
  float sum=0.;
  if(w.z>lamps[0].z-reach && w.z<lamps[1].z+reach){
    sum=nearbyLamp(lamps[0],w,n)+nearbyLamp(lamps[1],w,n);
  }
  if(w.z<lamps[2].z+reach && w.z>lamps[8].z-reach){
    sum+=nearbyLamp(lamps[2],w,n)+nearbyLamp(lamps[3],w,n)
        +nearbyLamp(lamps[8],w,n)+nearbyLamp(lamps[9],w,n);
  }
  if(w.z<lamps[4].z+reach && w.z>lamps[10].z-reach){
    sum+=nearbyLamp(lamps[4],w,n)+nearbyLamp(lamps[5],w,n)
        +nearbyLamp(lamps[6],w,n)+nearbyLamp(lamps[7],w,n)
        +nearbyLamp(lamps[10],w,n);
  }
  return sum * (1. + .037*sin(clock*9.) + .03*cos(clock*16.5+1.36)) * (1.91-.783*daylight);
}
vec3 perturb(vec3 p, vec3 n, float h, float amount){
  vec3 a = dFdx(p), b = dFdy(p);
  vec3 r = cross(b,n), s = cross(n,a);
  float d = dot(a,r);
  vec3 grad = sign(d)*(dFdx(h)*r + dFdy(h)*s);
  return normalize(max(1.e-9, abs(d)) * n - amount * grad);
}
`,n2=`
varying vec3 W, N, dye;
varying vec2 feature, st;
uniform sampler2D baseMap, mossMap, reliefMap, detailMap, bumpMap;
${e2}
${Ty}
${t2}

// Use the dominant tangent plane only for marching. The resulting offset
// is in object space, keeping the three projected textures registered.
vec2 planeOf(vec3 p,vec3 n) {
  vec2 uv=mix(p.zy,p.xy,step(n.x,n.z));
  return mix(uv,p.xz,step(max(n.x,n.z),n.y));
}
vec3 surfacePoint(vec3 p,vec3 ray,vec3 n,vec3 weights,vec3 scale,float height,float dist){
  vec2 uv=planeOf(p*scale,weights);
  vec2 dx=dFdx(uv),dy=dFdy(uv);
  float facing=clamp(-dot(ray,n),0.,1.);
  float fade=(1.-smoothstep(2.61,5.73,dist))*smoothstep(.146,.318,facing);
  if(reliefMode<.5||reflecting>.5||fade<.001)return p;
  vec3 travel=(ray/max(.318,facing)+n)*(height*fade);
  vec2 delta=planeOf(travel*scale,weights);
  vec2 start=uv-delta*.5;
  float u=0.,f=0.;
  for(int i=0;i<10;i++){
    u+=.1;
    float next=u-1.+textureGrad(reliefMap,start+u*delta,dx,dy).a;
    if(next>=0.){
      u-=.1*next/max(.00002,next-f);
      break;
    }
    f=next;
  }
  return p+travel*(u-.5);
}
void main(){
  #ifdef CUTOUT
    vec4 sampled=texture(baseMap,st);
    #if defined(CEDAR)
      // A cedar spray bows through two planes. Use the shared branch
      // normal so the turn of the bough cannot erase only the outer half.
      sampled.a*=smoothstep(.038,.261,abs(dot(normalize(W-cameraPosition),normalize(N))));
    #elif defined(MAPLE)
      // Reject grazing sprays by the eccentricity of their texture footprint.
      // The screen-space Jacobian catches both perspective and geometric skew.
      vec2 dx=dFdx(st),dy=dFdy(st);
      float aspect=abs(dx.x*dy.y-dx.y*dy.x)/max(1.e-12,dot(dx,dx)+dot(dy,dy));
      sampled.a*=smoothstep(.167,.399,aspect);
    #endif
    float footprint=max(fwidth(st.x),fwidth(st.y))*float(textureSize(baseMap,0).x);
    #if defined(MAPLE)
      float cutoff=.395+.04*smoothstep(1.,9.,footprint);
    #elif defined(CEDAR)
      float cutoff=.395+.067*smoothstep(1.,9.,footprint);
    #else
      float cutoff=.395+.11*smoothstep(1.,9.,footprint);
    #endif
    if(sampled.a < cutoff) discard;
  #endif
  vec3 ray = W - cameraPosition;
  float dist = length(ray);
  ray /= dist;
  vec3 n = normalize(N);
  if (dot(n, ray) > 0.) n = -n;
  vec3 albedo = dye;
  float wet = feature.y;
  float shine = .0055;
  #if defined(FLAME)
    float f = (.97 + .08*texture(weather,vec2(W.x+W.z,W.y)*2.).g) * (.76 + .058*sin(clock*11. + W.z) + .07*sin(clock*5.2 - W.x));
    vec3 filterColor=vec3(1.);
    if(feature.x>.5){
      int lamp=clamp(int(feature.x)-1,0,11);
      vec3 center=lamps[lamp].xyz;
      vec3 d=(W-center)/max(.11,feature.y);
      float paper=texture(weather,st*vec2(.63,.71)).g;
      float fiber=texture(weather,st*vec2(2.78,1.37)).g;
      float spread=length(d);
      float hot=exp(-dot(d*vec3(2.,6.7,2.),d*vec3(2.,6.7,2.)));
      float fade=1.-smoothstep(.156,.254,spread);
      float wick=sin(clock*4.67+float(lamp)*3.32)+.38*cos(clock*10.51);
      f*=(.467+.381*hot+.396*fade)*(.78+.285*paper+.144*fiber+.045*wick);
      filterColor=mix(vec3(.79,.47,.234),vec3(1.,1.17,1.29),.26+.74*hot);
    }
    gl_FragColor = vec4(air(dye*f*filterColor, ray, dist, W.y),1.);
    return;
  #elif defined(RIDGE)
    {
    // Sample in arc length and altitude so steep ridges keep their detail.
    float high=feature.x;
    bool pine=feature.y>.5;
    vec3 local=W-cameraPosition*(.861+.093*high);
    vec2 uv=pine?vec2(atan(-local.z,-local.x)*length(local.xz),local.y):st;
    float alpha=texture(baseMap,st).a;
    if(pine && alpha<.362)discard;
    vec3 fleck=texture(weather,uv*vec2(.219,.146)).rgb;
    vec3 clump=texture(weather,uv*vec2(.041,.057)).rgb;
    float puff=texture(weather,uv*vec2(.007,.042)+clock*vec2(-.00069,.000026)).r;
    float mist=smoothstep(-2.,12.,-local.y+5.*(puff-.37));
    float toward=pow(max(0.,dot(ray,sunDir)),4.);
    float copse=smoothstep(.394,.896,clump.r*.548+fleck.r*.357+fleck.g*.261);
    vec2 slope=(uv+vec2(0.,.341*clump.r))*(.863+.42*high)/vec2(18.71,10.497)+high*2.637;
    vec3 mixedwood=texture(detailMap,slope).rgb;
    vec3 forest=texture(detailMap,slope*vec2(.721,.781)+.28).rgb;
    mixedwood=mix(forest,mixedwood,smoothstep(.231,.849,clump.g));
    vec3 pigment=dye*(.536+.288*fleck.r+.191*fleck.b+.19*clump.g);
    pigment+=vec3(.018,.007,.003)*copse*(1.-.76*high);
    pigment+=mixedwood*(1.013-.728*high)*vec3(.563,.54,.531)*(.188+.871*clump.g);
    vec3 haze=vec3(.106,.159,.203)+vec3(.368,.281,.174)*toward;
    vec3 c=mix(pigment,haze,.027+.146*high+(.139+.515*puff)*mist+.188*toward);
    c+=vec3(.73,.41,.197)*toward*.093*(.648+.817*puff);
    c*=mix(vec3(.201,.318,.468),vec3(1.),daylight);
    gl_FragColor=vec4(c,1.);
    return;
    }
  #elif defined(CUTOUT)
    albedo *= sampled.rgb;
    #if defined(MAPLE)
      albedo=mix(vec3(dot(albedo,vec3(.231,.662,.107))),albedo,.642+.358*daylight);
    #endif
    #if defined(MAPLE)
      // Leaf pigment changes with exposure and position within each crown.
      float pigment = sampled.r * .89 + sampled.g * .6;
      albedo = mix(albedo, dye*vec3(pigment,pigment*.63,pigment*.24),feature.x);
    #endif
    #ifdef CEDAR
      n=normalize(mix(N,vec3(0.,1.,0.),.373));
    #else
      n = normalize(mix(abs(N.y) > .001 ? N : n,vec3(0.,1.,0.),.13));
    #endif
  #elif defined(GRASS) || defined(LEAF)
    n = normalize(mix(n,vec3(0.,1.,0.),.45));
    #ifdef LEAF
      vec3 leaf=texture(weather,st*.165+W.xz*.24).rgb;
      float decay=smoothstep(.634,.753,.631*leaf.r+.337*leaf.g+.119*leaf.b);
      float rib=1.-smoothstep(0.,.129,abs(st.x));
      float filaments=abs(fract((st.y-.187*abs(st.x))*6.36)-.5);
      float veins=(1.-smoothstep(.0,.082,filaments))*(1.-smoothstep(.035,.23,fwidth(st.x)));
      albedo*=.688+.534*leaf.g+.11*veins-.53*decay;
      albedo+=vec3(.073,.034,.003)*rib;
    #endif
  #else
    vec2 planar = W.xz + vec2(.48,-.88) * W.y;
    vec3 pattern = texture(weather, planar * .17).rgb;
    vec3 grain = texture(baseMap, st).rgb;
    float bump = .0045;
    float moss = 0.;
    #if defined(STONE)
      vec3 blend=projectWeights(n);
      pattern=triplanar(weather,W*.191,blend);
      #if defined(BANK)
        vec3 shifted=W;
      #else
        vec3 shifted=surfacePoint(W,ray,n,blend,vec3(.75),.016,dist);
      #endif
      vec3 p=shifted*.75;
      vec3 slate=triplanar(baseMap,p,blend);
      vec3 seam=triplanar(detailMap,p,blend);
      float lichen=smoothstep(.098,.27,dot(seam,vec3(.23,.62,.15)))*(.28+.62*pattern.r);
      grain=mix(slate,vec3(.235,.244,.218),lichen*.76)*(.69+.51*pattern.g);
      grain*=.85+.3*pattern.r;
      float spread=feature.x+.323*(pattern.r-.5)+.47*(pattern.g-.5)+.14*(n.y-.6);
      moss=smoothstep(.43,.724,spread);
      vec3 green=triplanar(mossMap,shifted*.81,blend)*vec3(.72,.854,.88);
      vec2 projected=planeOf(p,blend);
      vec4 detail=texture(reliefMap,projected);
      #ifdef BANK
        // Pale lichen grows over fissures. Leave damp, dark scars where
        // pieces of the bank have sheared away between the courses.
        float fissure=1.-smoothstep(.14,.32,detail.a);
        float pale=smoothstep(.092,.258,dot(seam,vec3(.211,.669,.12)));
        vec3 stone=mix(grain*.91,vec3(.295,.307,.275),pale*.792);
        vec3 flakes=texture(baseMap,projected*2.807).rgb;
        grain=stone*(.46+2.51*flakes+.226*pattern.g+.235*detail.a);
        grain*=1.-.421*fissure;
        moss=smoothstep(.455,.812,spread+.139*pattern.b-.079);
        n=emboss(W,n,planeOf(W*.75,blend),detail.rg,(.933-.5*moss)*(1.-smoothstep(7.,15.,dist)));
      #else
        n=emboss(W,n,planeOf(W*.75,blend),detail.rg,(.449-.25*moss)*(1.-smoothstep(5.,15.,dist)));
      #endif
      grain=mix(grain,green,moss);
      float crevice=smoothstep(.18,.84,pattern.r+.146*pattern.g);
      wet*=smoothstep(.3,.94,crevice)*(1.-.94*moss)*(.96-.26*detail.b);
      bump=.0037;
    #elif defined(SOIL)
      float accum=smoothstep(.21,.85,feature.x+.64*(pattern.r-.5)+.22*(pattern.g-.5));
      vec2 groundUV=st*.854+.021*pattern.r;
      vec2 patchUV=mat2(.81,.586,-.586,.81)*st*.863;
      vec3 soil=texture(baseMap,groundUV).rgb;
      vec3 litter=texture(detailMap,patchUV).rgb;
      vec3 soilN=texture(bumpMap,groundUV).rgb;
      vec3 litterN=texture(reliefMap,patchUV).rgb;
      grain=mix(soil*vec3(.341,.487,.587),litter*vec3(.387,.571,.67),accum);
      moss=smoothstep(.63,.995,feature.x+.92*(pattern.r-.5)+.26*(pattern.g-.5));
      grain=mix(grain,texture(mossMap,st*1.78).rgb*vec3(.61,.72,.77),moss);
      vec3 a=emboss(W,n,groundUV,soilN.rg,.82);
      vec3 b=emboss(W,n,patchUV,litterN.rg,.86);
      n=normalize(mix(n,mix(a,b,accum),1.-smoothstep(4.,18.,dist)));
      wet*=.51*(1.-moss*.91)*(1.-.66*mix(soilN.b,litterN.b,accum));
      bump=.0023;
    #elif defined(ACER)
      vec3 axis=projectWeights(n);
      vec3 scale=vec3(.917,.594,.917);
      vec3 skin=surfacePoint(W,ray,n,axis,scale,.029,dist)*scale;
      vec3 solid=triplanar(baseMap,skin,axis);
      
      vec3 spore=triplanar(weather,W*.258,axis);
      moss=smoothstep(.571,.95,feature.x+.428*(spore.r-.5)+.278*(spore.g-.5)+.134*n.y);
      float blemish=smoothstep(.62,.86,spore.g*.831+.29*pattern.r);
      vec3 sheen=texture(baseMap,planeOf(skin*1.733,axis)).rgb;
      grain=solid*vec3(.779,.837,.882)*(.616+.612*spore.r+sheen*.844);
      grain=mix(grain,solid*vec3(1.56,1.997,1.663),blemish*.837);
      grain=mix(grain,triplanar(mossMap,W*.701,axis)*.77,moss);
      // Project in each tangent frame before blending. Averaging raw XY
      // across the three projections would flatten the bark at forks.
      vec3 a=texture(reliefMap,skin.zy).rgb;
      vec3 b=texture(reliefMap,skin.xz).rgb;
      vec3 c=texture(reliefMap,skin.xy).rgb;
      vec3 barkN=emboss(W,n,skin.zy,a.xy,.831)*axis.x
                +emboss(W,n,skin.xz,b.xy,.831)*axis.y
                +emboss(W,n,skin.xy,c.xy,.831)*axis.z;
      n=normalize(mix(n,barkN,1.-smoothstep(7.,18.,dist)));
      wet*=.63*(1.-dot(vec3(a.z,b.z,c.z),axis)*.77);
      bump=.002;
    #elif defined(BARK)
      #if defined(KAEDE)
        vec2 cambium=st*vec2(1.,1.62);
      #else
        vec2 cambium=st*vec2(1.,.71);
      #endif
      vec3 cambiumN=texture(reliefMap,cambium).rgb;
      grain=texture(baseMap,cambium).rgb*vec3(.76,.86,.97)*(.86+.37*pattern.r);
      vec3 weights=projectWeights(n);
      vec3 spore=triplanar(weather,W*.241,weights);
      moss=smoothstep(.57,.93,feature.x+.41*(spore.r-.5)+.33*(spore.g-.5)+.093*n.y);
      grain=mix(grain,triplanar(mossMap,W*.71,weights)*.65,moss);
      n=emboss(W,n,cambium,cambiumN.rg,.76*(1.-smoothstep(5.,23.,dist)));
      wet*=.53*(1.-cambiumN.b*.65);
      bump=.0019;
    #elif defined(RED)
      // Uneven pigmented lacquer thins on exposed edges and at hand height.
      vec3 scar=texture(weather,st*vec2(.97,.177)+pattern.rb*.0183).rgb;
      vec3 pores=texture(weather,st*vec2(5.83,.399)).rgb;
      float exposed=pow(1.-abs(abs(n.y)-.68),5.)*.25;
      float handrail=1.-smoothstep(.048,.121,abs(abs(W.x-1.25)-1.451));
      handrail*=step(-6.46,W.z)*step(W.z,1.26)*max(0.,n.y);
      float wear=smoothstep(.879,1.018,scar.r*.36+scar.g*.238+pores.g*.19+pattern.g*.219+exposed+handrail*.179);
      float stain=smoothstep(.63,.88,scar.r*.46+pattern.r*.54);
      grain*=vec3(1.598,2.08,2.045)*(.943+.123*pores.g-.326*stain);
      float scuff=smoothstep(.725,.961,pores.r*.229+scar.r*.442+pattern.g*.339+.082*handrail);
      wear=max(wear,scuff*mix(.32,.77,pores.b));
      grain=mix(grain,vec3(.448,.297,.173)*(.617+.59*pores.g),wear);
      shine=mix(.022,.008,wear);
      bump=.0023;
    #elif defined(WOOD)
      vec3 pores=texture(weather,st*vec2(4.3,.128)).rgb;
      vec3 age=texture(weather,st*vec2(.83,.19)+pattern.gr*.014).rgb;
      float damage=smoothstep(.71,.96,age.r*.39+pattern.r*.23+pores.g*.38);
      grain=mix(grain,vec3(dot(grain,vec3(.27,.62,.11))),.21+damage*.77);
      grain*=(.747+.36*pores.g+.191*age.r);
      grain*=1.-.279*smoothstep(.18,.49,pattern.g*.5)*damage;
      // Cup contact and the darkening around a post touching its footing.
      float contactHeight=clamp(1.-abs(W.y-1.724)*23.,0.,1.);
      vec2 dip=W.xz-vec2(8.675,-9.573);
      grain*=1.-.52*contactHeight*exp(-36.*dot(dip,dip));
      bump=.0033;
      shine=.016;
      wet*=smoothstep(.27,.77,pattern.r+pores.g*.128);
    #elif defined(ENDGRAIN)
      vec2 rings=texture(weather,st*.563).rg;
      vec2 radial=(st-vec2(.413,.527))*vec2(1.047,.912);
      radial+=.039*(rings-.5);
      float radius=length(radial);
      float line=fract(radius*39.+rings.g*.82+sin(radius*39.+rings.r*2.3)*.428);
      float ring=smoothstep(.04,.31,line)*(1.-smoothstep(.76,.99,line));
      float split=1.-smoothstep(.001,.011,abs(radial.y+.433*radial.x+.017*rings.g));
      grain=mix(grain,vec3(.473)+.29*rings.g,.67)*(.779+.274*ring+.17*pattern.b);
      grain*=1.-split*smoothstep(.123,.421,radial.x)*.81;
      bump=.0023;
    #elif defined(BAMBOO)
      vec3 strand=texture(weather,st*vec2(4.1,.109)).rgb;
      grain=(.47+.34*strand.g+.19*strand.r)*vec3(.793,.823,.72);
      grain*=.71+.36*pattern.r;
      bump=.0007;
      shine=.051;
      wet=.47;
    #elif defined(METAL)
      grain = mix(vec3(.52), grain * 1.3, .65);
      if(feature.x>1.5){
        vec3 frost=texture(weather,W.xy*1.61+W.zz).rgb;
        float tarnish=smoothstep(.461,.771,.441*pattern.r+.32*frost.r+.24*frost.g);
        albedo=mix(albedo,vec3(.064,.126,.116),tarnish*.846);
        grain*=.784+.52*frost.g;
      }
      shine = .20;
      wet = .72;
      bump = .0016;
    #elif defined(CLOTH)
      grain = vec3(.88 + .24*pattern.g + .1*pattern.b);
      if(feature.x< -1.5){
        vec2 veins=texture(weather,st*vec2(.154,.279)+W.xy*.48).rg;
        float rib=1.-smoothstep(.012,.082,abs(st.x));
        float lines=abs(fract((st.y-.203*abs(st.x)+.024*veins.y)*8.)-.5);
        float strand=(1.-smoothstep(.009,.087,lines))*(1.-smoothstep(.032,.17,fwidth(st.x)));
        grain=vec3(.63+.39*veins.g+.18*strand+.23*veins.r);
        grain+=vec3(.74,.49,.206)*rib;
        shine=.076;
      }else if(feature.x>.5){
        // A diagonally woven cloth with a narrow selvage. Resolve the
        // individual threads only where they're wider than a screen pixel.
        vec2 thread=st*vec2(33.,113.)*feature.x;
        vec3 fiber=texture(weather,st*vec2(1.21,4.13)).rgb;
        thread+=.271*(fiber.gr-.49);
        vec2 warp=thread*6.283;
        float yarn=cos(warp.x+.61*sin(warp.y*.5))*cos(.5*warp.y);
        float twill=sin((warp.y-warp.x)*.5+fiber.g);
        float fade=1.-smoothstep(.203,.799,max(fwidth(thread.x),fwidth(thread.y)));
        float border=min(st.x,1.-st.x);
        float seam=1.-smoothstep(.006,.029,abs(border-.043));
        float stitch=seam*(.67+.33*cos(.5*warp.y));
        float nap=(.378*yarn+.164*twill)*fade;
        grain=vec3(.428+.431*fiber.g+.285*fiber.b+.181*fiber.r+nap+.036*sin(17.*st.x));
        grain+=vec3(.42,.482,.447)*stitch;
        shine=.025+.012*nap;
      }
      bump = .001;
    #elif defined(ROPE)
      float strand=.5+.5*sin(6.283*(st.x*7.+st.y*42.+pattern.g*.071));
      grain=(.741+strand*.267+.173*pattern.g)*mix(vec3(.725),grain*1.61,.31);
      bump = .003;
    #endif
    albedo *= grain;
    float lum = dot(grain,vec3(.27,.61,.12));
    n = perturb(W,n,sqrt(lum),1.35*bump*(1.-.78*smoothstep(4.,15.,dist)));
    albedo *= (1.-.22*wet);
  #endif
  vec3 skyLight = vec3(.541,.65,.75) * mix(vec3(.34,.5,.80),vec3(1.),daylight);
  vec3 bounce = vec3(.16,.137,.122)*mix(vec3(.377,.461,.668),vec3(1.),daylight);
  vec3 ambient = mix(bounce, skyLight, clamp(.56+.54*n.y,0.,1.));
  #if !defined(CUTOUT) && !defined(GRASS)
    vec4 local=probeAt(W,n);
    ambient=indirectLight(ambient,local,n);
    skyLight*=.51+.674*local.a;
  #endif
  vec3 sunLight = vec3(4.85,3.34,1.96)*(daylight*sunPower);
  float ndl = dot(n,sunDir);
  float visible = shade(W,n)*walkerShade(W,n);
  float facing = max(ndl,0.);
  vec3 spec = vec3(0.);
  float warmthLocal = 0.;
  #if defined(CUTOUT) || defined(GRASS) || defined(LEAF)
    float through = max(0., dot(ray,sunDir));
    facing = max(0.,ndl*.58+.42) + pow(through,3.)*.55;
    visible = visible*.928 + .072;
    #ifdef MAPLE
      facing += .21;
      ambient += vec3(.103,.079,.043) * daylight;
    #endif
  #else
    vec3 h = normalize(sunDir - ray);
    float nh = max(0.,dot(n,h));
    float nv = max(0.,-dot(n,ray));
    float fres = pow(1.-nv,4.);
    shine += wet * .06;
    float gloss = mix(17.,136.,wet);
    spec = sunLight * visible * vec3((shine+fres*.55) * pow(nh,gloss) * (gloss+.2) * .13 * facing);
    spec += skyLight * (shine*.44 + fres*(.05 + wet*.51)) * max(0.,reflect(ray,n).y);
    vec3 twilight=vec3(.084,.139,.196)*max(0.,dot(n,sunDir)+.237);
    spec+=twilight*(.133+fres*.711)*(1.-daylight)*(.413+.578*local.a);
    warmthLocal=warmth(W,n);
    #if defined(RED)
      // Lacquer in the lantern's near field retains the timber's midtones.
      warmthLocal=warmthLocal/(1.+.324*warmthLocal);
      if(W.z< -17.4 && W.y>3.78){
        float hot=smoothstep(.079,.973,warmthLocal);
        vec3 L=vec3(2.65+sign(W.x-2.65)*1.82,5.679,-19.646)-W;
        vec3 r=reflect(ray,n);
        float glint=pow(max(.0,dot(r,normalize(L))),12.);
        spec+=vec3(.084,.047,.017)*(.16+.73*glint)*hot;
        albedo=mix(albedo,vec3(dot(albedo,vec3(.34,.56,.1))),.17*hot);
        warmthLocal*=.789;
      }
    #elif defined(METAL)
      if(feature.x>1.5) {
        float lip=smoothstep(2.2,2.831,feature.x);
        warmthLocal=min(warmthLocal*.213,.498+lip);
        spec+=groveRadiance(reflect(ray,n),.47)*(.047+lip*.128)*local.a;
        spec+=vec3(.139,.067,.016)*lip*(.44+.31*n.y);
      }
    #endif
    #ifdef CLOTH
      if(feature.x>.5)spec+=skyLight*(.005+.081*fres+.013*(1.-nv));
      if(feature.x< -1.5){
        vec3 L=normalize(vec3(2.65+sign(W.x-2.65)*1.82,5.679,-19.646)-W);
        warmthLocal+=.39*max(0.,-dot(n,L));
        spec+=vec3(.27,.172,.054)*pow(max(0.,dot(reflect(ray,n),L)),14.);
      }
    #endif
  #endif
  vec3 light = ambient + sunLight * (visible * facing) + vec3(1.,.36,.085) * warmthLocal;
  vec3 color = albedo * light + spec;
  #if defined(WOOD) || defined(METAL)
    // Sub-probe scale contacts on the two surfaces carrying small offerings.
    if(feature.x<-.5 && abs(N.y)>.68) {
      if(feature.x< -1.5) {
        vec2 a=vec2(abs(W.x-2.65)-.481,W.z+19.924);
        vec2 b=W.xz-vec2(2.65,-19.828);
        float shadow=max(1.-smoothstep(.051,.136,length(a)),1.-smoothstep(.097,.211,length(b)));
        color*=1.-.922*shadow;
      }else{
        vec2 a=W.xz-vec2(-8.4,7.419);
        vec2 b=mat2(.968,.249,-.249,.968)*(W.xz-vec2(-8.419,6.722));
        b=vec2(abs(b.x)-.081,max(0.,abs(b.y)-.081));
        float shadow=max(1.-smoothstep(.329,.394,length(a)),1.-smoothstep(.034,.096,length(b)));
        color*=1.-.737*shadow;
      }
    }
  #endif
  #ifdef WOOD
    // The small contacts disappear between probes. Add a tight umbra
    // at each column collar and a wider penumbra under the offering table.
    if(abs(W.y-3.722)<.014 && W.z< -19.121 && n.y>.89){
      float x=abs(W.x-2.65);
      vec2 column=vec2(min(abs(x-1.28),abs(x-3.5)),abs(W.z+21.7)-1.41);
      vec2 base=vec2(x-.464,abs(W.z+19.945)-.226);
      float shadow=1.-smoothstep(.153,.324,length(column));
      shadow=max(shadow,1.-smoothstep(.049,.157,length(base)));
      shadow=max(shadow,.63*(1.-smoothstep(.0,.226,length(max(base,vec2(0.))))));
      color*=1.-.875*shadow;
    }
  #endif
  #if !defined(CUTOUT)
    color*=contact(W);
  #endif
  gl_FragColor = vec4(air(color,ray,dist,W.y), 1.);
}
`;function r2(e,t){let n={soil:`needles`,stone:`slate`,wood:`timber`,red:`vermilion`,bark:`sugi`,kaede:`kaede`,metal:`slate`,endgrain:`timber`,bamboo:`timber`,cloth:`timber`,rope:`timber`,grass:`moss`,fern:`fern`,maple:`maple`,cedar:`cedar`,leaf:`maple`,flame:`timber`,ridge:`moss`,river:`slate`,cascade:`slate`},r={},i=new Map,a=new ls({colorWrite:!1,side:2});for(let o of Object.keys(n)){let s=[`maple`,`fern`,`cedar`].includes(o),c=o===`river`||o===`cascade`,l={[o.toUpperCase()]:1};o===`kaede`&&(l.BARK=1),s&&(l.CUTOUT=1),(s||o===`grass`||o===`cloth`)&&(l.WIND=1);let u={...t,baseMap:{value:o===`ridge`?vy():e[n[o]]},detailMap:{value:o===`ridge`?e.hills:o===`soil`?e.floor:e.granite},reliefMap:{value:o===`soil`?e[`floor-n`]:o===`bark`?e[`sugi-n`]:o===`kaede`?e[`kaede-n`]:e[`granite-n`]},bumpMap:{value:e[`needles-n`]},riverbed:{value:e.river},gravel:{value:e[`river-n`]}},d=new hu({name:o,uniforms:u,defines:l,side:2,vertexShader:wy,fragmentShader:c?my():n2,transparent:o===`cascade`,depthWrite:o!==`cascade`});r[o]=d,s?i.set(d,new hu({name:o+`Shadow`,uniforms:u,defines:l,side:2,vertexShader:wy,fragmentShader:Ey,colorWrite:!1})):!c&&![`ridge`,`flame`,`leaf`].includes(o)&&i.set(d,a)}return{palette:r,depth:i}}var{right:i2,depth:a2,bottom:o2,width:s2,height:c2}=bv,l2=i2-s2,u2=o2+c2,d2=`
uniform float clock,breeze,opening;
varying vec3 W;
varying vec2 st,script;
uniform mat4 press;
uniform float panelWidth;
void main(){
  st=uv;
  vec3 p=position;
  float t=clock*.79;
  float x=st.x;
  float y=1.-st.y;
  float freeEnd=smoothstep(.0,.86,y);
  float fold=sin(12.5*x-.83*y+.29*sin(2.2*y+t))+.335*cos(x*31.+y*4.+.1*cos(t*1.94));
  float edge=smoothstep(.57,1.,x);
  float wind=(.36+.64*freeEnd)*breeze;
  float curl=sin(4.1*x-6.3*y+1.87*t);
  p.z+=.023*fold+.018*edge*fold+.012*cos(6.4*x+y*2.2);
  p.z+=wind*(.038*curl+.023*cos(13.*x-7.*y+t*.73)+.084*edge*freeEnd);
  p.x+=freeEnd*wind*(.013*sin(1.52*t-y*4.2)+.031*edge*curl)+.009*fold;
  p.x+=edge*(.008*sin(24.*y+t*1.83)+.018*cos(7.*y-t*.812));
  p.y+=freeEnd*(.017*fold+.037*wind*curl*edge);
  p.z=mix(position.z,p.z,smoothstep(.0,.071,y));
  W=(modelMatrix*vec4(p,1.)).xyz;
  // Lay out the lettering on the relaxed fabric. Weave motion still
  // carries some ink without bending the lines enough to disrupt reading.
  vec4 q=press*vec4(mix(position,W,.878),1.);
  script=(.5+.5*q.xy/q.w)/vec2(panelWidth,1.);
  gl_Position=projectionMatrix*viewMatrix*vec4(W,1.);
}
`,f2=`
uniform sampler2D fabric, ink, weather;
uniform float clock,opening;
${Ty}
uniform vec3 choices,rows;
varying vec3 W;
varying vec2 st,script;
void main(){
  vec3 linen=texture(fabric,st).rgb;
  vec3 inked=texture(ink,script).rgb;
  vec3 n=normalize(cross(dFdx(W),dFdy(W)));
  vec3 sampleThread=texture(weather,st*vec2(3.1,5.2)).rgb;
  vec2 cloud=texture(weather,st*vec2(.332,.574)-.005*vec2(sin(.83*clock),cos(.64*clock))).rg;
  float facing=max(0.,dot(n,normalize(vec3(.921,.222,.324))));
  float sun=smoothstep(.387,.817,cloud.r*.73+.27*cloud.g+.14*st.x);
  float fold=clamp(.72+.48*facing+.187*n.x+.13*n.y,.42,1.3);
  float tip=smoothstep(.636,1.,st.x);
  float raw=smoothstep(.956,1.,st.x);
  float glint=sun*tip*pow(.487+.504*facing,5.);
  float transmission=tip*tip*(.16+1.27*sun)+raw*.69;
  float yarn=clamp(linen.g*40.+sampleThread.r*.43,.15,1.6);
  vec3 rim=vec3(.139,.075,.039)*(glint*yarn+transmission*raw*sampleThread.r);
  vec3 cloth=linen*(1.05+1.53*sun*tip+.34*cloud.g)*fold+rim;
  vec3 selection=1.-smoothstep(vec3(.0),vec3(.043),abs(vec3(script.y)-rows));
  float chosen=dot(choices,selection);
  float thread=clamp(.661+linen.g*14.+sampleThread.g*.33,.433,1.);
  float stamp=max(0.,inked.r-inked.g);
  float pointer=max(0.,inked.b-inked.r);
  float lettering=min(inked.r,inked.g);
  float words=max(0.,inked.g-inked.r);
  vec3 chalk=vec3(1.52,1.29,.972)*(.894+.137*fold+.19*sun)*thread;
  vec3 printColor=chalk*lettering+vec3(.81,.061,.016)*stamp*thread;
  printColor+=chalk*(words*(.324+.59*chosen)+pointer*chosen*.832);
  // The bronze three-petal badge on the shrine doors, worn into the dye.
  vec2 knot=(st-vec2(.5,.622))*vec2(1.,1.718);
  float rad=length(knot);
  float signal=1.-smoothstep(.004,.007,abs(rad-.206));
  signal+=1.-smoothstep(.001,.004,abs(rad-.18));
  float a=atan(knot.x,knot.y);
  float petalAngle=mod(a+1.04719755,2.0943951)-1.04719755;
  vec2 local=vec2(sin(petalAngle),cos(petalAngle))*rad;
  float loop=length((local-vec2(0.,.09))/vec2(.046,.073));
  signal+=1.-smoothstep(.119,.21,abs(1.-loop));
  signal+=(1.-smoothstep(.0,.003,abs(local.x)-.011*(1.-smoothstep(.05,.16,local.y))))*(1.-smoothstep(.117,.153,rad));
  float distress=smoothstep(.26,.69,.671*cloud.r+.49*sampleThread.r);
  float crest=clamp(signal,0.,1.)*distress*(.38+yarn*.45);
  cloth+=vec3(.074,.092,.104)*crest*(gl_FrontFacing?1.-opening:1.)*fold;
  float plate=gl_FrontFacing?opening:0.;
  float mark=max(inked.r,max(inked.g,inked.b*chosen));
  vec3 col=cloth*(1.-mark*plate)+printColor*plate;
  vec3 ray=W-cameraPosition;
  float depth=length(ray);
  vec3 shade=col*mix(vec3(.203,.306,.536),vec3(1.),daylight);
  gl_FragColor=vec4(air(shade,ray/max(.001,depth),depth,W.y),1.);
}
`;function p2(e,t){let n=l2-.009,r=a2-.098,i=ny(n,r),a=u2+.09,o=e.use(`wood`,7885624);o.pillar(n,i-.213,r,a+.138-i+.213,.066,.051,16),o.tube([$(l2-.106,a,a2),$(l2+.29,a-.011,a2),$(i2+.058,a,a2)],[.039,.032,.028],13),t.circle(n,r,.083),t.box((l2+i2)*.5,a2,s2,.086);let s=e.use(`rope`,0xb4946c,.782);for(let e=0;e<8;e++){let t=l2+.047+e*(s2-.094)/7,n=[];for(let e=0;e<=18;e++){let r=ov*e/18;n.push($(t+.002*Math.sin(3*r),a-.066+.112*Math.cos(r),a2+.049*Math.sin(r)))}s.tube(n,n.map(()=>.009),7,!1)}for(let e=0;e<5;e++){let t=[];for(let r=0;r<=26;r++){let i=ov*r/26;t.push($(n+.083*Math.sin(i),a+.049*Math.sin(i)+(e-2)*.016,a2-.047+.119*Math.cos(i)))}s.tube(t,t.map(()=>.009),6,!1)}let c=e.use(`metal`,8940878,.68);for(let e of[i+.217,a+.084,a-.106])c.pillar(n,e,r,.052,.068,.067,18);e.flush()}function m2(e,t,n,r){let i=innerHeight,a=innerWidth,o=t.getContext(`2d`),s=1-Z(.57,1.66,e.aspect),c=.302+.23*s,l=(e,n)=>({x:t.width*e/c,y:t.height*n}),u=.052+.039*Z(1.8,2.41,e.aspect)+.016*s,d=l(u,.274),f=l(c-.049-.032*s,.274),p=f.x-d.x;o.fillStyle=`#000`,o.fillRect(0,0,t.width,t.height);let m=(l(u,.51).y-l(u,.49).y)/(.02*i),h=(f.x-d.x)/((c-.049-.032*s-u)*a)/m,g=(e,t,n=`Cormorant`)=>{o.font=e+` `+t+`px `+n},_=(e,t,n,r)=>{o.save(),o.translate(t,n),o.scale(r,1),o.fillText(e,0,0),o.restore()};g(556,218);let v=Math.min(p*218/(o.measureText(`Kasumi`).width*h),.161*i*m);g(556,v),o.fillStyle=`#fff`;let y=d.y+v*.378;_(`Kasumi`,d.x,y,h);let b=y+.813*v;_(`Pass`,d.x,b,h);let x=d.x+o.measureText(`Pass`).width*h+.161*v*h,S=v*.32;o.save(),o.translate(x,b-.334*v),o.scale(h,1),o.rotate(-.065),o.fillStyle=`#f00`,o.fillRect(0,0,S,S*1.109),o.lineWidth=.021*S,o.strokeStyle=`#fff`,o.strokeRect(.067*S,.067*S,.866*S,.974*S),o.fillStyle=`#fff`,o.textAlign=`center`,g(600,S*.744,`"Hiragino Mincho ProN","Yu Mincho",serif`),o.fillText(`霞`,S*.5,S*.82),o.restore();let C=Math.min(i*.131,Math.max(45,.071*i)),w=.654+.032*s,T=Math.max(12.5,Math.min(38,i*.0224,a*(c-u-.03)/7.76));g(510,T*m,`Inter`);let E=cv(61);for(let[e,d]of n.entries()){let n=w+(e-1)*C/i,f=l(u+.005+.018*s,n);r.setComponent(e,1-f.y/t.height),o.fillStyle=`#0f0`,o.letterSpacing=.165*T*m+`px`,_(d.textContent.toUpperCase().replace(`30S`,`30s`),f.x,f.y+.366*T*m,h);let p=h*T*m;o.fillStyle=`#00f`;for(let e=0;e<19;e++)o.fillRect(f.x-E(1.127,1.385)*p,f.y+E(-.036,.036)*p,p*E(.34,.623),.028*p);Object.assign(d.style,{left:`0px`,top:n*i-C*.5+`px`,width:c*a+`px`,height:C+`px`})}}function h2(e,t,n,r){p2(t,n),r.colorSpace=dt,r.anisotropy=8;let i=document.createElement(`canvas`);i.width=1792,i.height=3072;let a=new Tl(i);a.anisotropy=8;let o=Array.from(document.querySelectorAll(`#opening button`)),s=$(),c=$(1,0,0),l=c.clone(),u={value:1},d={value:new q},f={value:1},p=new hu({name:`Indigo`,vertexShader:d2,fragmentShader:f2,side:2,uniforms:{...e.shared,fabric:{value:r},ink:{value:a},opening:u,press:d,panelWidth:f,choices:{value:c},rows:{value:s}}}),m=new au(s2,c2,89,105);m.translate((l2+i2)*.5,o2+c2*.5,a2);let h=new xs(m,p);h.name=`Banner`,e.caster(p),e.scene.add(h);let g=-1,_=0,v=0,y=-1;return(t,n,r,p)=>{let m=Math.max(0,t-g);g=t,n&&(_!==innerWidth||v!==innerHeight)&&(_=innerWidth,v=innerHeight,e.camera.updateMatrixWorld(),d.value.multiplyMatrices(e.camera.projectionMatrix,e.camera.matrixWorldInverse),f.value=.302+.23*(1-Z(.57,1.66,e.camera.aspect)),m2(e.camera,i,o,s),a.needsUpdate=!0),n?y=-1:y<0&&(y=t),u.value=r?0:n?1:1-Z(.09,.593,t-y),l.set(0,0,0).setComponent(p,1),c.lerp(l,1-Math.exp(-m*17))}}function g2(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new bo;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=_2(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=_2(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function _2(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new io(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}function v2(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}function y2(e){let t=new Map,n=new Map,r=e.clone();return b2(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=e,i=t.get(e),a=i.skeleton.bones;r.skeleton=i.skeleton.clone(),r.bindMatrix.copy(i.bindMatrix),r.skeleton.bones=a.map(function(e){return n.get(e)}),r.bind(r.skeleton,r.bindMatrix)}),r}function b2(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)b2(e.children[r],t.children[r],n)}var x2=class extends Cd{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new t4(e)}),this.register(function(e){return new n4(e)}),this.register(function(e){return new r4(e)}),this.register(function(e){return new f4(e)}),this.register(function(e){return new p4(e)}),this.register(function(e){return new m4(e)}),this.register(function(e){return new a4(e)}),this.register(function(e){return new o4(e)}),this.register(function(e){return new s4(e)}),this.register(function(e){return new c4(e)}),this.register(function(e){return new e4(e)}),this.register(function(e){return new l4(e)}),this.register(function(e){return new i4(e)}),this.register(function(e){return new d4(e)}),this.register(function(e){return new u4(e)}),this.register(function(e){return new T2(e)}),this.register(function(e){return new h4(e,w2.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new h4(e,w2.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new g4(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=Tf.extractUrlBase(e);a=Tf.resolveURL(t,this.path)}else a=Tf.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new Ed(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===_4){try{a[w2.KHR_BINARY_GLTF]=new b4(e)}catch(e){r&&r(e);return}i=JSON.parse(a[w2.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new y3(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case w2.KHR_MATERIALS_UNLIT:a[t]=new E2;break;case w2.KHR_DRACO_MESH_COMPRESSION:a[t]=new x4(i,this.dracoLoader);break;case w2.KHR_TEXTURE_TRANSFORM:a[t]=new S4;break;case w2.KHR_MESH_QUANTIZATION:a[t]=new C4;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function S2(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function C2(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var w2={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DIFFUSE_ROUGHNESS:`KHR_materials_diffuse_roughness`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},T2=class{constructor(e){this.parser=e,this.name=w2.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new J(0xffffff);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],ft);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:(o=new wf(s)).target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new xf(s),o.distance=c;break;case`spot`:o=new yf(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),d3(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},E2=class{constructor(){this.name=w2.KHR_MATERIALS_UNLIT}getMaterialType(){return ls}extendParams(e,t,n){let r=[];e.color=new J(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],ft),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,dt))}return Promise.all(r)}},e4=class{constructor(e){this.parser=e,this.name=w2.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=C2(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},t4=class{constructor(e){this.parser=e,this.name=w2.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return C2(this.parser,e,this.name)===null?null:vu}extendMaterialParams(e,t){let n=C2(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new _n(e,e)}return Promise.all(r)}},n4=class{constructor(e){this.parser=e,this.name=w2.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return C2(this.parser,e,this.name)===null?null:vu}extendMaterialParams(e,t){let n=C2(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor===void 0?0:n.diffuseRoughnessFactor,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`diffuseRoughnessMap`,n.diffuseRoughnessTexture)),Promise.all(r)}},r4=class{constructor(e){this.parser=e,this.name=w2.KHR_MATERIALS_DISPERSION}getMaterialType(e){return C2(this.parser,e,this.name)===null?null:vu}extendMaterialParams(e,t){let n=C2(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},i4=class{constructor(e){this.parser=e,this.name=w2.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return C2(this.parser,e,this.name)===null?null:vu}extendMaterialParams(e,t){let n=C2(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},a4=class{constructor(e){this.parser=e,this.name=w2.KHR_MATERIALS_SHEEN}getMaterialType(e){return C2(this.parser,e,this.name)===null?null:vu}extendMaterialParams(e,t){let n=C2(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new J(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],ft)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,dt)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},o4=class{constructor(e){this.parser=e,this.name=w2.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return C2(this.parser,e,this.name)===null?null:vu}extendMaterialParams(e,t){let n=C2(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},s4=class{constructor(e){this.parser=e,this.name=w2.KHR_MATERIALS_VOLUME}getMaterialType(e){return C2(this.parser,e,this.name)===null?null:vu}extendMaterialParams(e,t){let n=C2(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new J().setRGB(i[0],i[1],i[2],ft),Promise.all(r)}},c4=class{constructor(e){this.parser=e,this.name=w2.KHR_MATERIALS_IOR}getMaterialType(e){return C2(this.parser,e,this.name)===null?null:vu}extendMaterialParams(e,t){let n=C2(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},l4=class{constructor(e){this.parser=e,this.name=w2.KHR_MATERIALS_SPECULAR}getMaterialType(e){return C2(this.parser,e,this.name)===null?null:vu}extendMaterialParams(e,t){let n=C2(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new J().setRGB(i[0],i[1],i[2],ft),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,dt)),Promise.all(r)}},u4=class{constructor(e){this.parser=e,this.name=w2.EXT_MATERIALS_BUMP}getMaterialType(e){return C2(this.parser,e,this.name)===null?null:vu}extendMaterialParams(e,t){let n=C2(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},d4=class{constructor(e){this.parser=e,this.name=w2.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return C2(this.parser,e,this.name)===null?null:vu}extendMaterialParams(e,t){let n=C2(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},f4=class{constructor(e){this.parser=e,this.name=w2.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},p4=class{constructor(e){this.parser=e,this.name=w2.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},m4=class{constructor(e){this.parser=e,this.name=w2.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},h4=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},g4=class{constructor(e){this.name=w2.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==e3.TRIANGLES&&e.mode!==e3.TRIANGLE_STRIP&&e.mode!==e3.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new q,n=new G,a=new vn,s=new G(1,1,1),c=new bc(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let l=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new fc(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(l===null){let e=c.geometry;l=new bo,l.name=e.name;for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)l.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&l.setIndex(e.index),l.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)l.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(l.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(l.boundingSphere=e.boundingSphere.clone()),l.drawRange.start=e.drawRange.start,l.drawRange.count=e.drawRange.count,l.userData=Object.assign({},e.userData),c.geometry=l}let t=o[e];l.setAttribute(e,new fc(t.array,t.itemSize,t.normalized))}fi.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},_4=`glTF`,v4=12,y4={JSON:0x4e4f534a,BIN:5130562},b4=class{constructor(e){this.name=w2.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,v4),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==_4)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-v4,i=new DataView(e,v4),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===y4.JSON){let r=new Uint8Array(e,v4+a,t);this.content=n.decode(r)}else if(r===y4.BIN){let n=v4+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},x4=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=w2.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=a3[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=a3[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=t3[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,ft,n)})})}},S4=class{constructor(){this.name=w2.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},C4=class{constructor(){this.name=w2.KHR_MESH_QUANTIZATION}},w4=class extends Eu{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},T4=new vn,E4=class extends w4{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return T4.fromArray(i).normalize().toArray(i),i}},e3={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},t3={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},n3={9728:i,9729:s,9984:a,9985:c,9986:o,9987:l},r3={33071:n,33648:r,10497:t},i3={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},a3={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},o3={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},s3={CUBICSPLINE:void 0,LINEAR:it,STEP:rt},c3={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function l3(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new _u({color:0xffffff,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function u3(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function d3(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function f3(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}function p3(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function m3(e){let t,n=e.extensions&&e.extensions[w2.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+h3(n.attributes):e.indices+`:`+h3(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+h3(e.targets[n]);return t}function h3(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function g3(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}function _3(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?`image/jpeg`:e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?`image/webp`:e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`}var v3=new q,y3=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new S2,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>`u`||n&&r<17||i&&a<98?(this.textureLoader=new rf(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new tp(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ed(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType(`arraybuffer`),(this.options.withCredentials||this.options.crossOrigin===`use-credentials`)&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return u3(i,a,r),d3(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(!(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)})))throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[w2.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(Tf.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=i3[r.type],t=t3[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new io(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=i3[r.type],o=t3[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new xo(f,u/s),t.cache.add(n,c)),p=new wo(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new io(f,a,d);if(r.sparse!==void 0){let t=i3.SCALAR,n=t3[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new io(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=n3[n.magFilter]||1006,t.minFilter=n3[n.minFilter]||1008,t.wrapS=r3[n.wrapS]||1e3,t.wrapT=r3[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1,l;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)l=n.getDependency(`bufferView`,a.bufferView).then(function(e){return new Promise(function(n,r){t.parse(e,n,r)})});else{if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t)});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new sr(e);t.needsUpdate=!0,n(t)}),t.load(Tf.resolveURL(e,i.path),a,void 0,r)})})}let u=l.then(function(e){return c===!0&&o.revokeObjectURL(s),d3(e,a),e.userData.mimeType=a.mimeType||_3(a.uri),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[w2.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[w2.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[w2.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new ml,rs.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new el,rs.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return _u}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[w2.KHR_MATERIALS_UNLIT]){let e=r[w2.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new J(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],ft),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,dt)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||c3.OPAQUE;if(l===c3.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===c3.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==ls&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new _n(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==ls&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==ls){let e=i.emissiveFactor;o.emissive=new J().setRGB(e[0],e[1],e[2],ft)}return i.emissiveTexture!==void 0&&a!==ls&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,dt)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),d3(n,i),t.associations.set(n,{materials:e}),i.extensions&&u3(r,n,i),n})}createUniqueName(e){let t=hp.sanitizeNodeName(e||``);return t in this.nodeNamesUsed?t+`_`+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[w2.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return x3(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=m3(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[w2.KHR_DRACO_MESH_COMPRESSION]?i(o):x3(new bo,o,t),o.mode===e3.TRIANGLE_STRIP?e=e.then(e=>v2(e,1)):o.mode===e3.TRIANGLE_FAN&&(e=e.then(e=>v2(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?l3(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===e3.TRIANGLES||u.mode===e3.TRIANGLE_STRIP||u.mode===e3.TRIANGLE_FAN||u.mode===void 0){let e=i.isSkinnedMesh===!0,t=l.hasAttribute(`skinIndex`)&&l.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),d=e&&t?new oc(l,f):new xs(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(u.mode===e3.LINES)d=new fl(l,f);else if(u.mode===e3.LINE_STRIP)d=new cl(l,f);else if(u.mode===e3.LINE_LOOP)d=new pl(l,f);else if(u.mode===e3.POINTS)d=new yl(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&p3(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),d3(d,i),u.extensions&&u3(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&u3(r,c[0],i),c[0];let l=new pi;i.extensions&&u3(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new _f(gn.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new Sf(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),d3(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=e,i=[],a=[];for(let e=0,o=r.length;e<o;e++){let o=r[e];if(o){i.push(o);let t=new q;n!==null&&t.fromArray(n.array,e*16),a.push(t)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[e])}return new dc(i,a)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new _d(i,void 0,l);return d3(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,v3)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new G().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if((o=i.isBone===!0?new sc:t.length>1?new pi:t.length===1?t[0]:new fi)!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),d3(o,i),i.extensions&&u3(n,o,i),i.matrix!==void 0){let e=new q;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new pi;n.name&&(i.name=r.createUniqueName(n.name)),d3(i,n),n.extensions&&u3(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(y2(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof rs||e instanceof sr)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[],c;function l(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}switch(o3[i.path]===o3.weights?(l(e),e.isGroup&&e.children.forEach(l)):s.push(o),o3[i.path]){case o3.weights:c=fd;break;case o3.rotation:c=md;break;case o3.translation:case o3.scale:c=gd;break;default:c=n.itemSize===1?fd:gd}let u=r.interpolation===void 0?it:s3[r.interpolation],d=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new c(s[e]+`.`+o3[i.path],t.array,d,u);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=g3(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof md?E4:w4)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function b3(e,t,n){let r=t.attributes,i=new la;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new G(t[0],t[1],t[2]),new G(a[0],a[1],a[2])),e.normalized){let t=g3(t3[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new G,t=new G;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=g3(t3[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new fo;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}function x3(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=a3[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return wn.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${wn.workingColorSpace}" not supported.`),d3(e,t),b3(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:f3(e,t.targets,n)})}var S3={Ochre:[`ochre`,6],Lichen:[`lichen`,7],Cliff:[`cliff`,1],Log:[`log`,1],Stump:[`stump`,1],Fern:[`fronds`,4]};async function C3(e){let t=async(t,n=!0)=>{let r=await e.loadAsync(`/kasumi-pass/materials/`+t+`.ktx2`);return r.flipY=!1,n&&(r.colorSpace=dt),r.anisotropy=n?4:2,r},n=new x2().loadAsync(`/kasumi-pass/woodland.glb`),r=new x2().loadAsync(`/kasumi-pass/maples.glb`),i=await Promise.all(Object.keys(S3).map(async e=>{let n=S3[e][0],[r,i]=await Promise.all([t(n),e===`Fern`?null:t(n+`-n`,!1)]);return[e,{color:r,normal:i}]}));return{source:(await n).scene,trees:(await r).scene,maps:Object.fromEntries(i)}}var w3=`
uniform float clock,breeze;
uniform vec3 traveler;
varying vec3 W,N,exposure,variation;
varying vec2 st;
void main(){
  mat3 basis=mat3(instanceMatrix);
  N=normalize(basis*(normal/vec3(dot(basis[0],basis[0]),dot(basis[1],basis[1]),dot(basis[2],basis[2]))));
  W=(instanceMatrix*vec4(position,1.)).xyz;
  #ifdef FROND
    float a=clock*.97-.9*W.x+1.15*W.z+W.y*.69;
    float wave=sin(a)+.25*cos(2.35*a-clock*2.+W.z*6.);
    float w=length(W.xz-instanceMatrix[3].xz);
    vec3 d=W-traveler;
    float bend=(1.-smoothstep(.218,.657,length(d.xz)))*smoothstep(.079,.36,w);
    W+=vec3(d.x*.475,-.108,d.z*.475)*bend;
    W+=breeze*w*vec3(.035+.052*wave,.059*cos(a*1.41+clock*1.9),-.039*wave);
  #endif
  st=uv;
  exposure=color.rgb;
  variation=instanceColor;
  gl_Position=projectionMatrix*viewMatrix*vec4(W,1.);
}
`,T3=`
varying vec3 W,N,exposure,variation;
varying vec2 st;
uniform sampler2D albedoMap,detailMap,mossMap,slateMap;
${Ty}
${t2}
${e2}
void main(){
  vec4 texel=texture(albedoMap,st);
  #ifdef FROND
    float footprint=max(fwidth(st.x),fwidth(st.y))*1536.;
    float cutoff=.38+.103*smoothstep(1.,9.,footprint);
    if(texel.a<cutoff)discard;
  #endif
  vec3 v=cameraPosition-W;
  float d=length(v);
  v/=d;
  vec3 ng=normalize(N);
  if(dot(ng,v)<0.) ng=-ng;
  vec3 n=ng;
  float visible=shade(W,ng)*walkerShade(W,ng);
  vec3 sunlight=vec3(4.85,3.34,1.96)*(daylight*sunPower);
  vec3 skyLight=vec3(.541,.65,.75)*mix(vec3(.34,.5,.8),vec3(1.),daylight);
  float ao=mix(.46,1.,smoothstep(.0,.56,exposure.b))*mix(.13,1.,exposure.r);
  vec3 albedo=texel.rgb*variation;
  vec3 reflected=vec3(0.);
  float side=0.;
  #ifdef FROND
    n=normalize(vec3(ng.x,abs(ng.y)+.45,ng.z));
    side=max(0.,-dot(ng,sunDir))*.47+pow(max(0.,-dot(v,sunDir)),4.)*.316;
  #else
    vec3 detail=texture(detailMap,st).rgb;
    n=emboss(W,ng,st,detail.rg,.841);
    float roughness=clamp(detail.b,.25,.98);
    ao*=mix(.77,1.12,exposure.g);
    #ifndef LIGNIN
      vec3 weights=projectWeights(ng);
      vec3 patchiness=triplanar(weather,W*.288,weights);
      float moss=smoothstep(.73,1.12,patchiness.r*.68+patchiness.g*.37+ng.y*.43+.6*(.51-exposure.g));
      float run=(1.-smoothstep(1.38,2.03,abs(W.z+2.57)))*smoothstep(8.38,10.27,W.x);
      moss*=1.-run*.82;
      vec3 living=triplanar(mossMap,W*.638,weights)*vec3(.73,.86,.78);
      float dark=dot(albedo,vec3(.3,.58,.12));
      albedo=mix(mix(vec3(dark),albedo,.687)*vec3(.996,.964,.958),living,moss*.89);
      // The atlas records the broad stains and chipped shape. Close inspection
      // needs a separate grain scale independent of the placed rock's size.
      // The grain layer reaches zero before the near-field branch ends.
      // Keep texture derivatives explicit at the outside of the branch.
      vec3 pos=W*.872;
      vec3 dx=dFdx(pos),dy=dFdy(pos);
      float cascade=run*(1.-smoothstep(3.17,4.23,W.y));
      if(d<6.69+9.46*cascade && reflecting<.5){
        float crisp=(1.-smoothstep(4.03+6.13*cascade,6.48+9.29*cascade,d))*(1.-.94*moss);
        vec3 coarse=textureGrad(slateMap,pos.zy,dx.zy,dy.zy).rgb*weights.x+
          textureGrad(slateMap,pos.xz,dx.xz,dy.xz).rgb*weights.y+
          textureGrad(slateMap,pos.xy,dx.xy,dy.xy).rgb*weights.z;
        float grain=dot(coarse,vec3(.28,.61,.11));
        albedo*=mix(1.,clamp(.478+grain*4.22,.57,1.45),crisp*.867);
        n=perturb(W,n,sqrt(grain),mix(.0047,.0028,visible)*crisp);
      }
      float wet=max(mix(.54,.884,.43+.57*patchiness.g)*run,1.-smoothstep(-.086,.56,W.y-.17*patchiness.g))*(1.-moss*.72);
      albedo*=1.-wet*.38;
      roughness=mix(roughness,.286,wet);
      n=perturb(W,n,dot(living,vec3(.24,.67,.09)),.0052*moss);
    #endif
    float nv=clamp(dot(n,v),0.,1.);
    float fres=pow(1.-nv,5.);
    float power=mix(218.,8.,sqrt(roughness));
    float gloss=pow(max(0.,dot(n,normalize(sunDir+v))),power)*(.107*power+.31);
    float energy=.024+.21*fres;
    reflected=energy*sunlight*visible*gloss*max(0.,dot(n,sunDir));
    reflected+=skyLight*(.008+(.34-.302*roughness)*fres)*ao*max(.06,reflect(-v,n).y);
  #endif
  vec4 local=probeAt(W,ng);
  vec3 soilLight=vec3(.16,.137,.122)*mix(vec3(.37,.48,.67),vec3(1.),daylight);
  vec3 ambient=indirectLight(mix(soilLight,skyLight,clamp(.56+.54*n.y,0.,1.)),local,n)*ao;
  float lambert=max(0.,dot(n,sunDir));
  vec3 light=ambient+sunlight*visible*(lambert+side)+vec3(1.,.36,.085)*warmth(W,n);
  vec3 radiance=(albedo*light+reflected)*contact(W);
  gl_FragColor=vec4(air(radiance,-v,d,W.y),1.);
}
`;function E3(e,t){let{source:n,maps:r,trees:i}=t,a=e.palette.kaede,o=new hu({name:`Acer`,uniforms:a.uniforms,defines:{BARK:1,ACER:1},vertexShader:a.vertexShader,fragmentShader:a.fragmentShader,side:2});e.caster(o);for(let t of[...i.children]){if(!(t instanceof xs))continue;let n=t.geometry,r=n.getAttribute(`uv`),i=new Float32Array(r.count*3),a=new Float32Array(r.count*3);for(let e=0;e<r.count;e++){let t=.23+.77*r.getX(e),n=.261+.493*r.getY(e);a.set([t*.973,t*1.009,t*1.036],e*3),i.set([n,.36,0],e*3)}n.setAttribute(`traits`,new io(i,3)),n.setAttribute(`tint`,new io(a,3)),t.name=`kaede`,t.material=o,e.scene.add(t)}let s=new Map,c=new Map,l=cv(422834),u=e=>n.getObjectByName(e).geometry;function d(t,n){let i=t+n,a=s.get(i);if(a)return a;let o=c.get(t);if(!o){let{color:n,normal:i}=r[t],a={};t===`Fern`&&(a.FROND=a.CUTOUT=1),(t===`Log`||t===`Stump`)&&(a.LIGNIN=1),o=new hu({name:t,defines:a,vertexShader:w3,fragmentShader:T3,uniforms:{...e.shared,albedoMap:{value:n},detailMap:{value:i}},vertexColors:!0,side:t===`Fern`?2:0}),c.set(t,o),t===`Fern`?e.caster(o,new hu({defines:a,uniforms:o.uniforms,vertexColors:!0,vertexShader:w3,colorWrite:!1,side:2,fragmentShader:`
          uniform sampler2D albedoMap;
          varying vec2 st;
          void main(){
            if(texture(albedoMap,st).a<.48)discard;
            gl_FragColor=vec4(1.);
          }
        `})):e.caster(o)}let l=u(i+`H`),d=u(i+`L`);l.computeBoundingBox(),l.computeBoundingSphere();let f={family:t,name:i,big:l,small:d,size:l.boundingBox.getSize($()),material:o,list:[]};return s.set(i,f),f}function f(e,t,n,r,i,a,o=0,s=0,c=0xffffff,u){let f=d(e,u??Math.floor(l(0,S3[e][1]))),p=new vn().setFromEuler(new Sr(o,i,s,`YXZ`)),m=typeof a==`number`?$(a,a,a):a.clone().divide(f.size),h=new q().compose($(t,n,r),p,m),g=f.big.boundingSphere.clone().applyMatrix4(h),_=new J(c).multiplyScalar(l(.741,1.106));f.list.push({matrix:h,color:_,sphere:g,near:!0})}function p(e,t,n,r,i,a,o){let s=l()<.47+.28*o?`Lichen`:`Ochre`,c=l(0,ov),u=i/Math.max(r,a)>.84?s===`Ochre`?3:l()<.5?4:6:void 0,d=$(r*1.974,i*1.872,a*2.024),p=s===`Ochre`?0xe0eaf1:0xe7edf2;f(s,e,t+.013*i,n,c,d,l(-.258,.258),l(-.183,.191),p,u)}return{grow:function(e){f(`Log`,-2.18,.661,17.82,-.219,$(5.86,1.42,1.59),-.14,.058,0xcfc6b4),e.box(-2.18,17.82,5.75,1.06),f(`Stump`,-5.13,ny(-5.13,17.01)+.178,17.01,-.11,1.78,-.082,-.108,0xb0bcb7),f(`Cliff`,-1.38,1.376,21.42,-.24,$(7.6,5.4,5.6),.08,-.15,0xacbdc7),f(`Cliff`,-7.11,1.175,22.66,.48,$(7.7,6.6,5.7),-.27,.18,0xbfd1d5),f(`Cliff`,5.11,2.393,20.83,-.87,$(8.8,6.1,6.1),-.151,.22,0xadbfbf);for(let[t,n,r,i]of[[-3.43,10.16,-.213,.883],[3.38,6.51,.659,1.08],[-3.493,-7.52,1.84,.803],[6.38,-6.47,3.06,1.37],[5.74,-16.04,.044,.851],[-7.32,3.68,1.41,1.58],[3.86,14.16,3.72,1.12]])f(`Stump`,t,ny(t,n)+.066*i,n,r,i,.09,.072,0xb4bdc2),e.circle(t,n,.318*i);f(`Log`,6.34,.611,3.79,-.27,$(4.42,.753,.82),-.59,.1,0xc7cbd5),f(`Log`,-5.58,.176,-5.65,.317,$(3.78,.63,.722),.76,.221,9739672),f(`Log`,-6.92,1.046,12.92,-.94,$(5.79,1.41,1.21),.7,.067,0xaca895),f(`Cliff`,13.57,1.32,-5.7,-.862,$(5.45,4.95,6.18),.214,.26,0xb7bbc6),f(`Cliff`,13.87,1.49,1.58,-2.14,$(5.91,4.44,5.42),-.23,-.16,0xb0bbc3),f(`Cliff`,12.01,1.88,-10.23,-1.22,$(5.71,4.74,5.63),.3,.082,0xa2b9c2);for(let[e,t,n,r,i,a]of[[12.71,1.45,-2.51,1.13,1.42,2.13],[11.96,.74,-2.42,1.03,.946,1.74],[11.61,1.453,-4.94,1.391,1.944,1.08],[10.324,.84,-4.69,.989,1.652,.755],[11.325,1.42,-.163,1.443,1.691,1.22],[10.455,.869,-.283,1.368,.986,.82],[10.424,.464,-1.552,1.248,.643,1.134],[9.472,.177,-1.462,.721,.411,.491],[10.463,.749,-2.846,.991,1.016,.757],[8.622,.08,-3.941,.619,.361,.609],[9.281,.094,-.358,.873,.636,.739],[8.372,.021,-.917,.478,.341,.713],[12.16,2.812,-2.475,.606,.434,.445],[11.835,2.815,-.825,.824,.618,.642],[13.356,3.023,-5.597,1.76,1.851,1.39],[13.65,2.8,.14,1.36,1.534,1.079],[16.749,3.98,-2.52,2.15,1.916,1.958]])p(e,t,n,r,i,a,.71);f(`Lichen`,10.91,1.421,-2.798,-.067,$(1.88,.694,1.128),.073,.037,8688519,3),p(9.683,.113,-2.826,.838,.724,.683,.66),p(9.118,.044,-2.749,.474,.524,.356,.77);for(let[e,t,n,r,i,a]of[[-10.363,-.016,-3.479,.889,.52,1.33],[-10.783,-.194,-2.62,.683,.606,.633],[-10.548,-.34,-1.837,.62,.381,.72],[-10.032,-.093,-1.066,.813,.27,.436],[-9.935,-.016,-.48,.965,.589,.664],[-9.413,-.014,-.37,.786,.824,.613],[-10.415,-.109,-4.451,1.36,1.12,.89],[-11.665,-1.39,-1.539,1.69,1.12,3.428]])p(e,t,n,r,i,a,.55);let t=cv(97356),n=(e,n,r)=>{let i=ny(e,n);if(i<.01)return;let a=Math.floor(t(0,4));f(`Fern`,e,i+.41*(d(`Fern`,a).size.y*r),n,t(0,ov),r,t(-.141,.135),t(-.1,.1),t()<.33?0xf6be70:0xb1c69e,a)};for(let[e,r]of[[-2.183,11.04],[2.35,10.13],[3.224,6.97],[-2.51,4.35],[-1.61,16.55],[-2.74,16.74],[-2.85,-7.33],[9.3,-8.486],[6.628,-9.51],[-5.389,-11.94],[5.03,-14.79]])for(let i=0;i<5;i++)n(e+t(-.447,.555),r+t(-.52,.614),t(.88,1.76));for(let e=0;e<580;e++){let e=t(-11.5,11.5),r=t(-18.771,18.71);Math.abs(r-Ev(e))<2.27||r<-14.06&&Math.abs(e-wv(r))<2.31||ty(e,r)<.56||e<-5.68&&r<-7.97||e>6.8&&Math.abs(r+9.35)<1.32||n(e,r,t(.75,1.67))}},stone:p,build:function(){let t=[],n=Array.from(s.values()).map(n=>{let{name:r,big:i,small:a,material:o,list:s,family:c}=n,l=c===`Fern`,u=(t,n)=>{let i=new bc(t,o,s.length);return i.name=r+n,i.instanceMatrix.setUsage(_t),i.setColorAt(0,s[0].color),i.instanceColor.setUsage(_t),i.frustumCulled=!1,e.scene.add(i),i},d=u(i,`H`),f=u(a,`L`),p=u(a,`R`);if(p.visible=!1,!l)for(let e of s){let n=new bo;n.setAttribute(`position`,a.getAttribute(`position`).clone()),n.setIndex(a.index),n.applyMatrix4(e.matrix),t.push(new xs(n,o))}return{list:s,near:d,far:f,reflected:p,plant:l}}),r=new wc,i=new q;e.onMirror.push(e=>{e&&r.setFromProjectionMatrix(i.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse));for(let{list:t,near:i,far:a,reflected:o,plant:s}of n)if(i.visible=!e&&i.count>0,a.visible=!e&&a.count>0,o.visible=!1,e){o.count=0;for(let{sphere:n,matrix:i,color:a}of t){if(!r.intersectsSphere(n))continue;let t=s?10.82:n.radius*97;e.position.distanceToSquared(n.center)>t*t||(o.setMatrixAt(o.count,i),o.setColorAt(o.count++,a))}o.count&&(o.visible=!0,o.instanceMatrix.needsUpdate=!0,o.instanceColor.needsUpdate=!0)}});let a=e.camera;return{proxies:t,select:function(e=!1){a.updateMatrixWorld(),i.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),r.setFromProjectionMatrix(i);for(let{list:t,near:i,far:o,plant:s}of n){i.count=o.count=0;for(let n of t){if(!e&&!r.intersectsSphere(n.sphere))continue;let t=a.position.distanceTo(n.sphere.center);if(s&&t>(e?21:18))continue;let c=n.sphere.radius/(t+.1);e||(n.near=c>(s?.12:.097)*(n.near?.884:1.04));let l=(e?!s:n.near)?i:o;l.setMatrixAt(l.count,n.matrix),l.setColorAt(l.count++,n.color)}for(let e of[i,o])e.visible=e.count>0,e.visible&&(e.instanceMatrix.needsUpdate=!0,e.instanceColor.needsUpdate=!0)}}}}}}var e6=`
varying vec3 W, N, pigment;
#ifdef SIDEARM
  varying vec3 objectPoint;
#endif
varying vec2 finish;
varying float occlusion;
void main(){
  W=(modelMatrix*vec4(position,1.)).xyz;
  N=normalize(mat3(modelMatrix)*normal);
  #ifdef SIDEARM
    objectPoint=position;
  #endif
  pigment=color.rgb;
  occlusion=color.a;
  finish=uv;
  gl_Position=projectionMatrix*viewMatrix*vec4(W,1.);
}
`,t6=`
varying vec3 W,N,pigment;
#ifdef SIDEARM
  varying vec3 objectPoint;
#endif
#ifdef VOTIVE
  uniform sampler2D slateMap, mossMap;
#endif
varying vec2 finish;
varying float occlusion;
${Ty}
${t2}
${e2}
void main(){
  vec3 v=cameraPosition-W;
  float d=length(v);
  v/=d;
  vec3 n=normalize(N);
  if(dot(n,v)<0.) n*=-1.;
  vec3 project=projectWeights(n);
  #ifdef SIDEARM
    vec3 grains=texture(weather,vec2(objectPoint.x+objectPoint.y,objectPoint.z)*2.46).rgb;
  #else
    vec3 grains=triplanar(weather,W*3.2,project);
  #endif
  vec3 stain=triplanar(weather,W*.312,project);
  float metal=finish.y, rough=finish.x, ao=occlusion;
  vec3 albedo=pigment;
  #ifdef CASTING
    float tarnish=smoothstep(.474,.761,.53*stain.r+.27*grains.r+.19*grains.g+.22*(1.-ao));
    float worn=smoothstep(.37,.88,stain.g+grains.g*.12)*ao;
    albedo=mix(albedo,vec3(.061,.141,.12),tarnish*.761*metal);
    albedo=mix(albedo,albedo*vec3(1.58,1.31,.88),worn);
    rough=clamp(rough+.19*tarnish-.22*worn,.23,.89);
    metal=clamp(metal-.51*tarnish,0.,.96);
    n=perturb(W,n,grains.g*.5+stain.g*.5,.00059);
    albedo*=.712+.47*grains.g;
  #elif defined(VOTIVE)
    vec3 mineral=triplanar(slateMap,W*1.56,project);
    float grit=dot(mineral,vec3(.3,.59,.11));
    float growth=1.-smoothstep(.16,.38,W.y);
    float lime=smoothstep(.694,.94,stain.r*.362+grains.r*.454+.147*n.y+.29*(1.-ao)+.491*growth);
    vec3 pad=triplanar(mossMap,W*1.8,project);
    albedo*=mix(.482,1.16,clamp(grit*3.39+.16*grains.g,.03,1.));
    albedo=mix(albedo,pad*vec3(.659,.752,.608),lime);
    n=perturb(W,n,sqrt(grit)+.3*grains.g,.00163);
  #elif defined(IVORY)
    // Throwing rings and a faint pooling of the ash glaze at the foot.
    float right=step(2.65,W.x);
    float stripe=sin((213.+27.*right)*W.y+stain.r*4.+1.2*grains.g);
    float pool=(1.-smoothstep(4.556,4.619,W.y))*(.5+.59*stain.r);
    float ash=smoothstep(.69,.87,grains.b*.57+grains.g*.43);
    albedo*=mix(vec3(.86,.945,.936),vec3(1.01,.946,.81),right);
    albedo*=.81+stain.r*.226+.046*stripe-.29*pool-.169*ash;
    rough=clamp(rough+.17*stain.r-.145*pool,.162,.516);
    n=perturb(W,n,stripe+.65*grains.r,.000146);
  #elif defined(HAT)
    albedo*=.61+.72*grains.g;
  #elif defined(SIDEARM)
    if(reflecting<.5 && silhouette<.19)discard;
    // Silk nap, pebbled skin under the braid, and small areas of worn gilt.
    vec3 fleck=texture(weather,vec2(objectPoint.x+objectPoint.z,objectPoint.y)*1.43).rgb;
    float fiber=.48*grains.b+.52*fleck.r;
    if(metal<.1 && rough>.59) {
      albedo*=.658+.682*fiber;
      n=perturb(W,n,fiber,.000563);
    }else {
      albedo*=.829+.311*grains.g;
      rough=clamp(rough+.154*(fleck.r-.211),.16,.883);
      n=perturb(W,n,grains.g,.00041);
    }
  #endif
  float nv=clamp(dot(n,v),0.,1.);
  float nl=max(0.,dot(n,sunDir));
  float fres=pow(1.-nv,5.);
  float power=mix(236.,9.,rough*rough);
  vec3 f0=mix(vec3(.039),albedo,metal);
  vec3 F=f0+fres*(1.-f0)*(.91-.49*rough);
  vec3 diffuse=albedo*(1.-.77*metal);
  vec3 ambient=mix(vec3(.183,.151,.12),vec3(.58,.69,.83),clamp(n.y*.54+.51,0.,1.));
  ambient*=mix(vec3(.24,.39,.63),vec3(1.),daylight);
  vec4 local=probeAt(W,n);
  ambient=indirectLight(ambient,local,n);
  float visible=shade(W,n)*walkerShade(W,n);
  vec3 sun=vec3(4.85,3.34,1.96)*(daylight*sunPower)*visible;
  vec3 h=normalize(v+sunDir);
  vec3 env=groveRadiance(reflect(-v,n),rough)*(.59+.646*local.a);
  float sp=pow(max(dot(n,h),.0),power)*(.125*power+.25);
  vec3 color=(diffuse*ambient+env*F*vec3(.855,.871,.901))*mix(.148,1.,ao);
  color+=sun*(diffuse+F*sp)*nl;
  vec3 fire=vec3(1.,.398,.097);
  #ifdef IVORY
    fire*=1.64;
    color*=mix(.42,1.,smoothstep(4.543,4.594,W.y));
  #endif
  float warmthLocal=warmth(W,n);
  color+=fire*warmthLocal*(diffuse+.055)*(.48+.52*ao);
  for(int i=0;i<12;i++){
    vec3 l=lamps[i].xyz-W;
    float d2=dot(l,l)+.0001;
    if(d2>8.)continue;
    vec3 halfVector=normalize(v+l*inversesqrt(d2));
    float angle=max(dot(n,halfVector),0.);
    color+=fire*F*lamps[i].w*pow(angle,power*.67)*(.052*power+.23)/(d2+.014);
  }
  gl_FragColor=vec4(air(color,-v,d,W.y),1.);
}
`,n6=()=>new x2().loadAsync(`/kasumi-pass/craft.glb`);function r6(e,t){let n=e=>{let n=new hu({name:e,uniforms:t.shared,defines:{[e]:1},vertexColors:!0,vertexShader:e6,fragmentShader:t6,side:2});return e!==`SIDEARM`&&t.caster(n),n},r=n(`CASTING`),i=n(`IVORY`);function a(t,n,r,i,a=1,o=0){let s=s=>e.scene.getObjectByName(t+s).geometry.clone().scale(a,a,a).rotateY(o).translate(n,r,i);return[s(``),s(`Far`)]}function o(e,n=r,i=8){let a=t=>e.length===1?e[0][t]:g2(e.map(e=>e[t])),o=a(0),s=a(1);o.computeBoundingSphere();let{center:c,radius:l}=o.boundingSphere,u=new xs(o,n);u.name=`metal`,t.scene.add(u);let d=!0;t.onView.push(e=>{let t=l+i*(d?1.064:.95);d=!e||e.position.distanceToSquared(c)<t*t,u.geometry=d?o:s}),t.onMirror.push(e=>{u.geometry=!e&&d?o:s})}function s(e,t,n,r,i){o([a(e,n,r,i)],t,e===`Bell`?11:e===`Kasa`?8:6)}let c=t.palette.stone,l=new hu({name:`Fieldstone`,uniforms:c.uniforms,defines:{STONE:1,BANK:1},vertexShader:c.vertexShader,fragmentShader:c.fragmentShader,side:0});t.caster(l);for(let n of[`Left bank`,`Right bank`]){let r=e.scene.getObjectByName(hp.sanitizeNodeName(n)).geometry,i=r.getAttribute(`color`),a=r.getAttribute(`uv`),o=new io(new Float32Array(3*i.count),3),s=new io(new Float32Array(3*i.count),3);for(let e=0;e<i.count;e++){let t=.207+.92*i.getW(e);o.setXYZ(e,t*i.getX(e),t*i.getY(e),t*i.getZ(e)),s.setXYZ(e,a.getX(e),.51,0)}r.setAttribute(`tint`,o),r.setAttribute(`traits`,s);let c=new xs(r,l);c.name=`stone`,c.renderOrder=42,t.scene.add(c)}s(`Bell`,r,_v.x,_v.floor,_v.z),s(`Censer`,r,gv.x,gv.floor+.821,-19.828);for(let e of[-1,1])s(`Porcelain`,i,gv.x+.481*e,gv.floor+.821,-19.924);let u=n(`HAT`),d=ny(xv.x,xv.z)+.535;s(`Kasa`,u,xv.x,d,xv.z+.719),o([a(`Waraji`,xv.x-.019,d+.002,xv.z+.022,1.04,.252)],u);for(let e of[-1,1]){let t=[];for(let n=0;n<=6;n++){let r=X(mv.far,mv.near,n/6),i=mv.x+e*(mv.width*.5-.079),o=n===0||n===6;t.push(a(o?`Bud`:`Cap`,i,ey(r)+(o?1.121:.966),r,o?1:.988))}o(t)}let f=ny(yv.x,yv.z);for(let[e,t]of[[`Wayfarer`,n(`VOTIVE`)],[`AutumnGift`,u],[`Shakujo`,r]])o([a(e,yv.x,f,yv.z,1.081,yv.yaw)],t);let p=[];for(let e of[-1,1])p.push(a(`Pull`,gv.x+.397*e,gv.floor+1.508,gv.z+1.474)),p.push(a(`Bud`,gv.x+1.713*e,gv.floor+.949,gv.z+2.327,.862));p.push(a(`Crest`,gv.x,gv.floor+2.631,gv.z+2.908,.863)),p.push(a(`Crest`,gv.x,gv.floor+.406,-19.606,.697)),o(p);let m=e.scene.getObjectByName(`Tachi`);return m.material=n(`SIDEARM`),m}function i6(e,t,n){let r=n.getObjectByName(`LeftArm`),i=n.getObjectByName(`RightArm`),a=n.getObjectByName(`neck`),o=n.getObjectByName(`Spine02`),s=$(),c=$(),l=$(),u=$(),d=$(),f=$(),p=$(),m=$(),h=cv(517);function g(n,r,i){let a=n/17,o=Array.from({length:18},()=>({now:$(),old:$()})),g=Array.from({length:27},()=>h(-.012,.003)),_=new bo,v=new J(i>0?7356225:7026749),y=[],b=[],x=[],S=[];for(let e=0;e<=17;e++)for(let t=0;t<=26;t++){let n=e*27+t;b.push(t/26,e/17),x.push(r/.099,0,0);let i=e===16||t===1||t===25?1.17:1;S.push(...v.clone().multiplyScalar((.69+.36*Z(0,.31,e/17))*i*h(.89,1.17)).toArray()),t&&e&&y.push(n-26-2,n-1,n,n,n-26-1,n-26-2)}let C=Array.from({length:26},(e,t)=>{let n=b.length/2,i=459+t;for(let e of[.23,.67])b.push((t+e)/26,1.015),x.push(r/.099,0,0),S.push(...v.clone().multiplyScalar(h(.65,1.48)).toArray());return y.push(i,i+1,n,n,i+1,n+1),{j:i,length:h(.001,.009),spread:h(.11,.38)}}),w=new io(new Float32Array(b.length/2*3),3).setUsage(_t);_.setIndex(y),_.setAttribute(`position`,w),_.setAttribute(`uv`,new so(b,2)),_.setAttribute(`tint`,new so(S,3)),_.setAttribute(`traits`,new so(x,3));let T=new xs(_,e.palette.cloth);T.name=`Travel scarf`,T.frustumCulled=!1,e.dynamic.add(T);function E(e,t){d.subVectors(e,s);let r=d.dot(u),a=X(.076,.146+.008*i,Z(0,.311,t))+.015*Math.sin(t*2.8);r<a&&e.addScaledVector(u,a-r);let o=sv(d.dot(c)+t*n,-.1,.28);e.addScaledVector(c,-Math.max(0,o-.202)*.34)}let D=1/120;return(e,n)=>{p.copy(s).addScaledVector(u,.071).addScaledVector(l,.026+.004*i);let h=Math.round(e*120);(e>.17||o[0].now.distanceTo(p)>.245)&&(o.forEach(({now:e,old:t},n)=>{e.copy(p).addScaledVector(c,-a*n).addScaledVector(u,.111*Z(0,.32,n/17)).addScaledVector(l,.035*n/17),t.copy(e)}),e=1/60);let v=sv(h,1,7),y=e/v;for(let r=0;r<v&&e>0;r++){o[0].now.copy(p);for(let e=1;e<=17;e++){let{now:r,old:a}=o[e],s=e/17,c=n*3.9-s*4.9+i*.55;f.subVectors(r,a).multiplyScalar(Math.exp(-y*8.13)*sv(y/D,.35,1.65)).clampLength(0,.036),a.copy(r),r.add(f),r.y-=y*y*12.4,r.x+=y*y*t.gust*(4.7+3.2*Math.sin(c)),r.addScaledVector(u,y*y*(1.83+t.speed*t.speed*.97)*(1+.49*Math.cos(c))),r.addScaledVector(l,y*y*(i*1.57+.84*Math.sin(c)))}D=y;for(let e=0;e<8;e++)for(let e=1;e<=17;e++){let t=o[e-1].now,n=o[e].now;d.subVectors(n,t);let r=1-a/Math.max(1e-4,d.length());e>1&&t.addScaledVector(d,.5*r),n.addScaledVector(d,(e>1?-.5:-1)*r),E(n,e/17),e<=5&&n.lerp(d.copy(p).addScaledVector(u,.092*Z(0,.371,e/17)).addScaledVector(c,-a*e*.785).addScaledVector(l,.014*e/5),.36*(6-e)/5)}}let b=0;for(let e=0;e<=17;e++){let t=e/17,a=r*X(.514,1,Z(0,.43,t)),s=.32*Math.sin(t*5-n*2.42+i)*t-.092;m.copy(l).multiplyScalar(Math.cos(s)).addScaledVector(u,Math.sin(s));for(let n=0;n<=26;n++){let r=n/26;d.copy(o[e].now).addScaledVector(m,(r-.5)*a),d.addScaledVector(u,.0092*Math.cos(r*15.2-t*1.8)+.0036*Math.cos(t*27+r*12.3)),e===17&&d.addScaledVector(c,g[n]+r*.01),w.setXYZ(b++,d.x,d.y,d.z)}}for(let e of C){let{j:t,length:i,spread:a}=e;d.fromBufferAttribute(w,t),p.fromBufferAttribute(w,t+1),d.lerp(p,.5).addScaledVector(c,-i),d.addScaledVector(u,.002*Math.cos(n*3.13+t*.85));for(let e of[-1,1])p.copy(d).addScaledVector(m,r*a*e/26),w.setXYZ(b++,p.x,p.y,p.z)}w.needsUpdate=!0,_.computeVertexNormals()}}let _=g(.345,.099,1),v=g(.249,.077,-1);return e=>{a.getWorldPosition(s),c.subVectors(s,o.getWorldPosition(d)).normalize(),r.getWorldPosition(l),l.sub(i.getWorldPosition(d)).normalize(),u.crossVectors(c,l).normalize(),s.addScaledVector(c,.073),_(e,t.time),v(e,t.time)}}function a6(e){return Z(.379,1.219,e)*(1-Z(1.89,2.704,e))}var o6={bell:{x:_v.x+.15,z:_v.z+.35,y:_v.floor+1.42,reach:3.25},basin:{x:vv.x,z:vv.z,y:vv.floor+.87,reach:2.4},incense:{x:gv.x,z:-19.87,y:gv.floor+.84,reach:2.75},rest:{x:xv.x,z:xv.z,y:.89,reach:2.45}},s6={bell:{x:_v.x+1.715,z:_v.z+.521},basin:{x:vv.x+.09,z:vv.z+.971}},c6=Object.keys(o6),l6={side:0,forward:0,turn:0,tilt:0,quick:!1,focus:!1},u6=class{blocks=[];circle(e,t,n){this.blocks.push({x:e,z:t,w:0,d:0,r:n+.26})}box(e,t,n,r){this.blocks.push({x:e,z:t,w:n*.5,d:r*.5,r:.27})}constructor(){for(let e of[-1,1]){this.box(mv.x+e*(mv.width/2-.05),(mv.far+mv.near)/2,.17,mv.near-mv.far+.22),this.circle(pv.x+e*2.23,pv.z,.47),this.box(Q.x+e*(Q.width/2+.105),-12.75,.27,5.32),this.box(Q.x+e*5.94,-14.13,8.02,1.24),this.box(gv.x+e*2.85,-19.2,2.58,.22),this.box(gv.x+e*3.91,gv.z,.13,5.2);for(let t of[-1.76,1.76])this.circle(_v.x+e*1.76,_v.z+t,.23)}this.box(gv.x,gv.z-.3,7.55,3.55),this.box(gv.x,-19.93,1.47,2.36),this.circle(_v.x,_v.z,.81),this.circle(yv.x,yv.z,.447),this.box(_v.x+1.12,_v.z,1.45,.34),this.box(_v.x-1.76,_v.z,.16,3.54),this.box(vv.x,vv.z,2.12,1.35),this.box(xv.x,xv.z,.6,2.3),this.box(-9.6,6.35,.17,5.82)}legal(e,t){if(e<-9.65||e>10.15||t>17.16||t<-21.25)return!1;let n=Math.abs(e-mv.x);return n<mv.width*.47&&t<mv.near+.1&&t>mv.far-.1||!(Math.abs(t-Ev(e))<3.13||t>mv.near&&t<mv.near+.42&&n>1.41&&n<1.87||t<-15&&(e<-4.2||e>9.6||t<-19.1&&Math.abs(e-gv.x)>3.83)||t>11.8&&Math.abs(e+1.5)>8.3-(t-11.8)*.76)}move(e,t,n){let r=Math.max(1,Math.ceil(Math.hypot(t,n)/.075));for(let i=0;i<r;i++){let i=e.x+t/r,a=e.z+n/r;for(let e=0;e<2;e++)for(let e of this.blocks){let t=i-e.x,n=a-e.z;if(Math.abs(t)>=e.w+e.r||Math.abs(n)>=e.d+e.r)continue;let r=t-sv(t,-e.w,e.w),o=n-sv(n,-e.d,e.d),s=Math.hypot(r,o);s<e.r&&s>1e-5&&(i+=r*(e.r/s-1),a+=o*(e.r/s-1))}if(!this.legal(i,a)){if(this.legal(e.x,a))i=e.x;else if(this.legal(i,e.z))a=e.z;else continue}Math.abs(ry(i,a)-ry(e.x,e.z))>.345||(e.x=i,e.z=a)}}},d6=class{random=cv(1727);next=39;alarm=-100;crossing=!1;entered=!1;start=-100;direction=1;called=!1;x=-18;y=0;z=20;age=100;startled=!1;get heading(){return this.startled?-2.31:this.direction>0?-.692:-2.37}get visible(){return this.age<8.51}defer(e){this.next=e+39,this.crossing=this.entered=!1}advance(e){let t=e.time,n=e.triggered.bell,r=Math.abs(e.x-mv.x)<1.4&&e.z<-.63&&e.z>mv.far,i=r&&!this.crossing&&!this.entered;this.crossing=r,r&&(this.entered=!0);let a=n>this.alarm&&t-n>1.399;(a||i&&!this.visible||t>this.next)&&(this.start=t,this.alarm=a?n:this.alarm,this.next=t+this.random(34,68),this.direction=i||this.random()>.49?1:-1,this.startled=a,this.called=!1);let o=this.age=t-this.start;this.visible&&(this.startled?(this.x=-16.2-5.67*o,this.z=-16.7+5.469*o,this.y=-.755+6.8*(1-Math.exp(-o*.914))+.617*o):(this.x=-15.67-5.36*o,this.z=(23.96-7.29*o)*this.direction-.97,this.y=1.75+1.743*o+.503*Math.sin(o*1.61)),!this.called&&o>(this.startled?.855:2.316)&&(this.called=!0,e.onCall?.(this.startled)))}},f6=class{x=Cv.x;z=Cv.z;y=ry(this.x,this.z);yaw=Cv.yaw;pitch=Cv.pitch;heading=Cv.yaw;time=0;fov=1.073;aspect=1.6;phase=0;speed=0;turn=0;aimed=!1;stride=.76;focus=0;vx=0;vz=0;approach;approachTime=0;acting;dusk=!1;daylight=1;triggered={bell:-100,basin:-100,incense:-100,rest:-100};flock=new d6;onCall;onStep;onAction;paths;constructor(e){this.paths=e}reset(){Object.assign(this,Cv),this.y=ry(this.x,this.z),this.heading=Cv.yaw,this.flock.defer(this.time),this.aimed=!1,this.approach=this.acting=void 0,this.vx=this.vz=this.speed=this.turn=this.phase=this.focus=0}look(e,t){Math.abs(e)+Math.abs(t)>.002&&(this.aimed=!0),this.yaw+=e*(1-.48*this.focus),this.pitch=sv(this.pitch+t*(1-.48*this.focus),-1.08,.67)}get gust(){let e=this.time,t=e-this.triggered.bell;return .49+.19*Math.sin(e*.9)+.29*(.5+.5*Math.cos(e*.45))**5+.94*Z(.12,1.9,t)*(1-Z(2,6,t))}get ground(){return Math.abs(this.x-mv.x)<mv.width*.5&&this.z<=mv.near&&this.z>=mv.far||this.z<-19.22&&this.y>hv+.6||Math.abs(this.x-_v.x)<2.24&&Math.abs(this.z-_v.z)<2.24?`wood`:Math.abs(this.x-wv(this.z))<1.8||this.z<-15?`stone`:`leaves`}nearby(){for(let e of c6){let t=o6[e];if(e===`bell`&&(this.x<_v.x+.38||this.z<_v.z-.32)||e===`basin`&&this.z<vv.z+.54)continue;let n=t.x-this.x,r=t.z-this.z,i=t.y-(this.y+1.57),a=Math.hypot(n,r),o=(n*Math.sin(this.yaw)-r*Math.cos(this.yaw))/Math.max(.001,a),s=Math.abs(Math.atan2(i*Math.cos(this.pitch)-a*Math.sin(this.pitch),1.91+a*Math.cos(this.pitch))),c=Math.atan(this.aspect*Math.tan(this.fov*.5));if(a<t.reach&&o>Math.cos(c+.13)&&s<this.fov*.52+.12&&this.pitch<.46&&this.pitch>-.99)return e}}label(e){return e===`bell`?`Strike the bell`:e===`basin`?`Draw water`:e===`incense`?`Offer a prayer`:this.dusk?`Return to sunset`:`Rest until dusk`}act(){let e=this.nearby();return!e||!this.ready(e)?!1:(e===`bell`||e===`basin`?(this.approach=e,this.approachTime=this.time):this.perform(e),!0)}perform(e){this.approach=void 0,this.acting=e,this.triggered[e]=this.time,this.vx=this.vz=0,e===`rest`&&(this.dusk=!this.dusk),this.onAction?.(e)}ready(e){return this.approach||this.action?!1:this.time-this.triggered[e]>{bell:4,basin:2.7,incense:5,rest:3}[e]}get stairStride(){return Math.abs(this.x-Q.x)>Q.width*.6?0:this.z<=Q.z+.28&&this.z>Q.z-Q.tread*Q.count-.21?Q.tread:this.z<=-17.27&&this.z>-19.25?.33:0}get ascent(){return sv((Q.z-this.z)/(Q.count*Q.tread))}get action(){let e=this.acting;if(!e)return;let t=this.time-this.triggered[e],n={bell:2.01,basin:3.34,incense:3.09,rest:2.35}[e];if(t<n)return{id:e,age:t,duration:n,site:o6[e]}}get performing(){return this.approach??this.action?.id}tick(e,t){this.time+=e,this.flock.advance(this),this.daylight=X(this.daylight,this.dusk?.025:1,1-Math.exp(-e*.86)),this.focus=X(this.focus,+!!t.focus,1-Math.exp(-e*8)),this.look(t.turn*e*1.82,t.tilt*e*1.34);let n=Math.cos(this.yaw),r=Math.sin(this.yaw),i=Math.max(1,Math.hypot(t.forward,t.side)),a=this.stairStride,o=(a?a*(t.quick?3.42:2.66):t.quick?3.82:1.77)*(1-.47*this.focus)/i,s=1-Math.exp(-e*12),c=(r*t.forward+n*t.side)*o,l=(-n*t.forward+r*t.side)*o;if(a===Q.tread&&l<0){let e=this.ascent,n=1+(.091*Math.sin(e*6.28+.296)-.039*Math.cos(e*13.61-.6))*(t.quick?.37:1)*sv(-l/o);c*=n,l*=n}if(this.approach){let e=this.approach,{x:n,z:r}=s6[e],i=Math.hypot(n-this.x,r-this.z),a=this.z<r-.045&&Math.abs(this.x-n)>.32,o=a?e===`basin`?this.x:n+.49:n,s=a?r+.13:r,u=Math.min(6,1.58/Math.max(.03,Math.hypot(o-this.x,s-this.z)));c=(o-this.x)*u,l=(s-this.z)*u,i<.036?this.perform(e):(this.time-this.approachTime>3.35||t.forward<-.55&&this.time-this.approachTime>.18)&&(this.approach=void 0)}let u=this.action;u&&(c=l=0),this.vx=X(this.vx,c,s),this.vz=X(this.vz,l,s);let d=this.x,f=this.z;Math.abs(this.vx)+Math.abs(this.vz)>5e-4&&this.paths.move(this,this.vx*e,this.vz*e),this.y=X(this.y,ry(this.x,this.z),1-Math.exp(-e*19));let p=Math.hypot(this.x-d,this.z-f);this.speed=X(this.speed,p/Math.max(1e-4,e),s);let m=Math.floor(this.phase);this.stride=X(this.stride,a||X(.745,1.52,Z(1.75,3.82,this.speed)),s),this.phase+=p/this.stride;let h=this.heading,g=this.approach||u?.id;if(g){let{x:t,z:n}=o6[g],r=g===`basin`||g===`bell`,i=r?Math.hypot(this.x-s6[g].x,this.z-s6[g].z):0;h=r?0:Math.atan2(t-this.x,this.z-n),i>.33&&p>e*.155&&(h=Math.atan2(this.x-d,f-this.z));let a=(g===`bell`?-.953:g===`basin`?-.461:Math.atan2(t-this.x,this.z-n)-.313)-this.yaw,o=this.approach?.87:u?1-Z(.24,1.13,u.age):0;this.yaw+=Math.atan2(Math.sin(a),Math.cos(a))*(1-Math.exp(-e*3.22*o)),this.pitch=X(this.pitch,g===`basin`?-.411:g===`bell`?-.077:g===`incense`?-.065:-.053,1-Math.exp(-e*3.73*o))}else p>e*.155&&p>2e-4&&(h=Math.atan2(this.x-d,f-this.z));let _=h-this.heading,v=Math.atan2(Math.sin(_),Math.cos(_));this.heading+=v*(1-Math.exp(-e*(t.quick?13.2:11))),this.turn=X(this.turn,sv(v,-1,1),s),m!==Math.floor(this.phase)&&this.onStep?.(this.ground,sv(.47+this.speed*.16))}},p6=class{from;prayed=!1;constructor(e){this.from=e.time,e.flock.defer(this.from)}sample(e,t){let n=e.time-this.from;if(Object.assign(t,l6),n>=30)return!1;if(this.prayed)return!0;let r=(e,t)=>Z(e,t,n);if(e.yaw=.084-.051*r(0,6)+.092*r(13.2,17.8)-1.372*(r(8.12,11.19)-r(12.99,16.03))-.12*r(15.88,18.55)-.021*r(21.88,25.12),e.pitch=.024-.17*r(2,6.7)+.124*r(8.29,11.25)-.027*r(12.95,16.25)+.194*r(17.12,19.44)-.138*r(20.25,21.9)-.036*r(22.74,25.12),e.z<-18.28&&e.nearby()===`incense`)return this.prayed=e.act(),!0;let i=r(.46,1.25)*(1-r(9.91,10.87)+r(14.14,14.91)),a=.0836+.056*r(13.8,17)-.038*r(17.7,19)-e.yaw;return t.forward=Math.cos(a)*i,t.side=Math.sin(a)*i,!0}},m6=class{upper;middle;end;a=$();b=$();c=$();u=$();v=$();d=$();bend=$();joint=$();q=new vn;correction=new vn;orientation=new vn;constructor(e,t,n){this.upper=e.getObjectByName(t+(n?`UpLeg`:`Arm`)),this.middle=e.getObjectByName(t+(n?`Leg`:`ForeArm`)),this.end=e.getObjectByName(t+(n?`Foot`:`Hand`))}aim(e,t,n){e.getWorldPosition(this.d),t.getWorldPosition(this.u).sub(this.d).normalize(),this.v.subVectors(n,this.d).normalize(),e.parent.getWorldQuaternion(this.q),this.correction.setFromUnitVectors(this.u,this.v).multiply(this.q).premultiply(this.q.invert()),e.quaternion.premultiply(this.correction)}solve(e,t,n,r=1){if(n<.001)return;this.upper.getWorldPosition(this.a),this.middle.getWorldPosition(this.b),this.end.getWorldPosition(this.c),this.end.getWorldQuaternion(this.orientation);let i=this.a.distanceTo(this.b),a=this.b.distanceTo(this.c);this.c.lerp(e,n),this.u.subVectors(this.c,this.a).normalize();let o=sv(this.a.distanceTo(this.c),Math.abs(i-a)+5e-4,i+a-5e-4),s=(o*o+i*i-a*a)/Math.max(1e-4,2*o),c=Math.sqrt(Math.max(0,i*i-s*s)),l=this.bend.subVectors(this.b,this.a);l.addScaledVector(this.u,-l.dot(this.u)).normalize().lerp(t,n),l.addScaledVector(this.u,-l.dot(this.u)).normalize(),this.joint.copy(this.a).addScaledVector(this.u,s).addScaledVector(l,c),this.aim(this.upper,this.middle,this.joint),this.aim(this.middle,this.end,this.c),this.middle.getWorldQuaternion(this.q),this.end.quaternion.slerp(this.orientation.premultiply(this.q.invert()),r)}};function h6(e,t=0){let n=e>-16,r=n?Q.z:-17.55,i=n?Q.tread:.33,a=n?Q.count:5,o=(r-e)/i,s=Math.round(o),c=sv(t>0?s-1+Z(-t,t,o-s):Math.floor(o),-1,a);return{center:c===-1?Math.max(e,r+i*.5):c===a?Math.min(e,r-(c+.5)*i):r-(c+.5)*i,y:(n?Q.base:hv)+(n?Q.riser:.162)*sv(c+1,0,a)}}var g6=$(.264577,.086092,.194117),_6=new vn(.078441,.486201,.869212,.043877).normalize();function v6(e,t,n,r,i,a,o){let s=[new m6(e,`Left`,!0),new m6(e,`Right`,!0)],c=[e.getObjectByName(`LeftToeBase`),e.getObjectByName(`RightToeBase`)],l=[new m6(e,`Left`,!1),new m6(e,`Right`,!1)],u=$(),d=$(),f=$(),p=$(),m=$(),h=$(),g=$(),_=[0,1].map(()=>({lock:$(),planted:!1})),v=$(),y=new vn,b=new vn,x=new vn,S=new Sr,C=$(),w=$(),T=0;return(E,D,O)=>{let k=t.heading,A=t.action;d.set(Math.sin(k),0,-Math.cos(k)),u.set(Math.cos(k),0,Math.sin(k)),v.set(t.x,t.y,t.z);let j=t.stairStride;T=X(T,+!!j,1-Math.exp(-E*8));let M=t.z>-16,N=M?Q.tread:.33,P=t.z-(M?Q.z:-17.55),F=Math.abs(t.x-Q.x)<Q.width*.53&&d.z<0&&P>-.29?1-Z(.4,.76,P):0,I=A?Z(.01,.45,A.age)*(1-Z(A.duration-.438,A.duration,A.age)):0;for(let e=0;e<2;e++){let i=e?1:-1,a=_[e],o=s[e],l=(t.phase+e)%2,g=X(.93,.48,O),x=Z(g-.04,1.48,l)*(1-Z(1.59,2,l)),S=1-Z(g-.13,g+.091,l)+Z(1.83,2,l);o.end.getWorldPosition(f),p.copy(f).addScaledVector(d,.046);let C=l<1?1:Z(1.15,1.76,l),w=N*((l<1?.51:2.51)-l),k=F*C*(1-Z(.26,.52,P-w)),A=Math.max(T,k)*D*(1-Z(.48,.92,Math.abs(d.x))),I=n.ground(p.x,p.z,ry(p.x,p.z),.217)??ry(p.x,p.z);if(A>.001){let n=l<1?.51-l:-.49+Z(1,2,l);m.copy(v).addScaledVector(d,N*n+.026).addScaledVector(u,.113*i);let r=l<1?0:sv(1.89-l,0,.56),o=.026+F*sv((t.stride-N)*(.27+r),0,.34),s=t.z+d.z*(w+o),c=a.planted&&S>.38&&Math.abs(a.lock.z-s)<N?a.lock.z:s,f=l<1?0:.28*(1-Z(1.57,1.883,l)),h=h6(c,f),g=l<1?1-Z(.84,1,l):Z(1.49,1.94,l);m.z=X(m.z,h.center+d.z*.024,g),m.y=p.y,p.lerp(m,A);let _=h.y;l>=1&&(_=X(h6(s-d.z*2*N,f).y,h.y,Z(.99,1.86,l))),h.center<Q.z-Q.count*Q.tread&&h.center>-17.55&&(_=X(_,I,l<1?1:g)),I=X(I,_+(e?.002:.009),A)}S>.38&&D>.51?((!a.planted||E>.21||a.lock.distanceTo(p)>.29||Math.abs(t.turn)>.46)&&(a.lock.copy(p),a.planted=!0),a.lock.y=p.y,p.lerp(a.lock,S*D*.87)):a.planted=!1;let ee=T*(1-D)*(1-Z(.48,.92,Math.abs(d.x)));if(ee>.001&&j&&d.z<0){let n=h6(M?t.z+d.z*(e?-.5:.5)*j:t.z),r=e?.072:M?-.012:-.041,i=M?ee:Z(0,.76,ee);p.z=X(p.z,n.center+d.z*r,i);let a=n.y+(e?.01:.024);I=X(I,a,i)}let L=X(.14,.146,D),te=I+L+.001,ne=f.y+sv(I-t.y,-.152,.152)*.41,re=x*(.014+.208*A),R=X(te,Math.max(te+re,ne),(1-S)*D);m.copy(p).addScaledVector(d,-.046),m.y=f.y+sv(R-f.y,-.259,.372),h.copy(d).addScaledVector(u,i*.196),o.solve(m,h,sv(.88+A*.12-O*(1-S)*.78)),o.end.getWorldPosition(f),c[e].getWorldPosition(m).sub(f);let ie=(Math.atan2(m.dot(u),m.dot(d))-i*(e?.374:.179))*(1-D)*.871;o.middle.getWorldQuaternion(y),b.setFromAxisAngle(iy,ie).multiply(y).premultiply(y.invert()),o.end.quaternion.premultiply(b),c[e].getWorldPosition(m).sub(f),m.y=0,m.normalize(),r[e].copy(f).addScaledVector(m,.054),r[e].y=Math.max(I+.004,f.y-L)}for(let n=0;n<2;n++){let r=n?1:-1,s=l[n];s.end.getWorldPosition(g),m.copy(v).addScaledVector(u,r*(n?.267:.249)).addScaledVector(d,n?.016:.222),m.y+=n?.846:1.006;let c=n?D*(1-O)*(1-I):0,f=c*T*Math.abs(d.z),_=n?1-D+.286*c+.361*f:1;if(f>0){let e=Z(.22,.55,t.ascent)-Z(.71,.96,t.ascent);m.addScaledVector(d,(.046+.032*e)*f),m.y+=f*(.029+.046*e+.018*Math.cos(t.phase*av+.42))}n||o.localToWorld(m.copy(g6));let E=A?.id===`incense`?I:0,k=n?E:Z(.1,.92,E),j=A?a6(A.age):0;if(g.lerp(m,_),A&&I>0){let e=I,t=A.age;A.id===`basin`&&n?(a.localToWorld(m.set(0,.046,.769)),m.y+=.056,m.addScaledVector(d,-.069),e=Z(.016,.48,t)*(1-Z(2.903,3.321,t))):A.id===`bell`&&n?(i.localToWorld(m.set(.404,-2.016,.079)),m.addScaledVector(d,-.073),m.y+=.034,e=Z(.01,.42,t)*(1-Z(.881,1.475,t))):A.id===`incense`?(e=k,n||(o.getWorldQuaternion(y).multiply(_6),g.addScaledVector(w.set(-.042,-.065,0).applyQuaternion(y),Z(0,.16,I))),m.copy(v).addScaledVector(u,r*.0314).addScaledVector(d,.242+.112*j),m.y+=1.222-.107*j):A.id===`rest`&&n?(m.copy(v).addScaledVector(u,r*.222).addScaledVector(d,.22),m.y+=.943):e=0,g.lerp(m,e),n||(g.y+=.043*Math.sin(av*k))}let M=Z(.036,.218,(g.x-v.x)*d.x+(g.z-v.z)*d.z)*(c*.14+f*.449);if(h.copy(u).multiplyScalar(r*(.415-c*.13-f*.084-M)).addScaledVector(d,-.91).addScaledVector(iy,-.67).normalize(),E>0&&(C.copy(u).multiplyScalar(r*.48).addScaledVector(d,-.52).addScaledVector(iy,-.91).normalize(),h.lerp(C,E).normalize()),s.solve(g,h,sv(_+I),n?A?.id===`basin`?.36:.29+.16*f:.66),(!n||E>0)&&(n?s.end.getWorldQuaternion(y):o.getWorldQuaternion(y).multiply(_6),E>0&&(e.getWorldQuaternion(x).multiply(b.setFromEuler(S.set(av-.158-.254*j,r*.71,av,`ZXY`))),y.slerp(x,k)),s.end.quaternion.copy(s.middle.getWorldQuaternion(b).invert().multiply(y))),n&&A?.id===`basin`&&I>0){let e=Z(.016,.48,A.age)*(1-Z(2.903,3.321,A.age));s.end.localToWorld(p.set(-1.04,9.28,-.18)),a.localToWorld(m.set(0,.052,.769)),s.end.getWorldPosition(g).addScaledVector(m.sub(p),e),s.solve(g,h,1,1)}}}}var y6=`
#include <skinning_pars_vertex>
#ifndef USE_TANGENT
attribute vec4 tangent;
#endif
attribute float _ao;
varying vec3 W, N, T, weave;
varying vec2 st;
varying float occlusion, handed;
void main(){
  weave=position;
  vec3 transformed=position;
  vec3 objectNormal=normal;
  vec3 objectTangent=tangent.xyz;
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  #include <skinning_vertex>
  #if defined(USE_SKINNING) && !defined(USE_TANGENT)
    objectTangent = mat3(skinMatrix)*objectTangent;
  #endif
  W=(modelMatrix*vec4(transformed,1.)).xyz;
  N=normalize(mat3(modelMatrix)*objectNormal);
  T=normalize(mat3(modelMatrix)*objectTangent);
  occlusion=_ao;
  st=uv;
  handed=tangent.w;
  gl_Position=projectionMatrix*viewMatrix*vec4(W,1.);
}
`,b6=`
varying vec3 W, N, T, weave;
varying vec2 st;
varying float occlusion,handed;
uniform sampler2D baseMap, finishMap, normalMap;
${Ty}
${t2}

// Beneath the wrists the source UVs fall into soft, occluded texels.
// Continue the lacing there from the intact neighboring panel. Fit the
// rows in bind space so each tie follows the skirt through skinning.
vec3 sideLacing(vec3 original){
  vec3 p=weave;
  float side=abs(p.x);
  if(side<.145||side>.28||p.y<.766||p.y>1.066||abs(p.z)>.093)return original;
  float facing=smoothstep(.145,.168,side)*(1.-smoothstep(.267,.28,side));
  float z=p.z*sign(-p.x);
  float q=smoothstep(.839,.999,p.y);
  float soft=1.-smoothstep(.049,.066,abs(z+.012*q-.002));
  float y=p.y+z*z*.81;
  float mask=facing*soft*smoothstep(.766,.777,y)*(1.-smoothstep(1.051,1.063,y));
  if(mask<=0.)return original;
  vec2 uv;
  float blend=mask;
  if(y<.985){
    float t=2644.+(z+.018*q-.002)*1401.+(.945-y)*121.;
    float row=457.+(.944-y)*2085.-.055*(t-2640.);
    uv=vec2(row,t);
    blend*=1.-smoothstep(.978,.985,y);
  } else if(y<1.023){
    float t=3197.+(z+.016)*1297.;
    uv=vec2(t,322.+(1.001-y)*943.-.092*(t-3202.));
    blend*=smoothstep(.985,.99,y)*(1.-smoothstep(1.013,1.023,y));
  } else {
    float t=2869.+(z+.016)*1267.;
    uv=vec2(t,504.+(1.045-y)*1293.-.055*(t-2886.));
    blend*=smoothstep(1.029,1.037,y);
  }
  vec3 panel=texture(baseMap,uv/4096.).rgb;
  return mix(original,panel*.922,blend);
}
float sqr(float x){ return x*x; }
void main(){
  vec3 v=cameraPosition-W;
  float distanceToEye=length(v);
  v/=distanceToEye;
  if(reflecting<.5){
    float alpha=silhouette*smoothstep(.093,.333,distanceToEye);
    if(alpha<1. && alpha<=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00583)))))discard;
  }
  vec3 Ng=normalize(N);
  vec3 tex=sideLacing(texture(baseMap,st).rgb);
  vec3 tangent=normalize(T-dot(T,Ng)*Ng);
  vec3 bi=cross(Ng,tangent)*sign(handed);
  vec3 height=texture(normalMap,st).rgb*2.-1.;
  vec3 n=normalize(mat3(tangent,bi,Ng)*(height*vec3(.95,.95,1.)));
  vec2 orm=texture(finishMap,st).gb;
  float skin=smoothstep(.091,.41,tex.r)*smoothstep(.018,.13,tex.r-tex.b);
  float lacquer=1.-smoothstep(.62,.93,orm.x);
  float metal=clamp(.51*orm.y + .18*lacquer,0.,.85);
  float rough=clamp(orm.x*.74-.087*lacquer,.27,.87);
  float gloss=rough*rough;
  float nv=clamp(dot(v,n),.001,1.);
  float nl=clamp(dot(n,sunDir),.0,1.);
  vec3 halfDir=normalize(sunDir+v);
  float nh=max(0.,dot(n,halfDir));
  float vh=max(0.,dot(v,halfDir));
  vec3 f0=mix(vec3(.036),tex,metal);
  vec3 F=f0+(1.-f0)*pow(1.-vh,5.);
  float k=sqr(1.+rough)*.125;
  float D=sqr(gloss/max(.0001,(nh*nh*(gloss*gloss-1.)+1.)));
  float brdf=D*.25/(mix(nv,1.,k)*mix(nl,1.,k));
  float ao=mix(.17,1.,occlusion);
  float sun=shade(W,Ng)*walkerShade(W,Ng);
  vec3 sunColor=(daylight*sunPower)*vec3(4.89,3.38,1.93);
  vec3 base=tex*(1.-metal);
  float wrap=skin*max(0.,.5+.42*dot(n,sunDir))*.187;
  vec3 direct=(base*(nl+wrap)+F*nl*brdf)*sun*sunColor;
  direct*=1.-.407*skin;
  vec3 ambient=mix(vec3(.16,.135,.131),vec3(.65,.72,.85),clamp(.49+.52*n.y,0.,1.));
  ambient*=mix(vec3(.23,.39,.62),vec3(1.),daylight);
  vec4 local=probeAt(W,Ng);
  ambient=indirectLight(ambient,local,n);
  float rim=pow(1.-nv,4.);
  vec3 reflectDir=reflect(-v,n);
  vec3 env=groveRadiance(reflectDir,rough)*(.631+.599*local.a);
  vec3 spec=env*(f0*(1.-.37*rough)+rim*(1.-rough)*.49);
  // Fuzz on grazing fabric and warm transmission around the skin and hair.
  float sheen=pow(1.-nv,3.)*max(0.,dot(n,sunDir)+.42);
  direct+=sunColor*sun*sheen*vec3(.167,.133,.117);
  float horizon=max(0.,dot(n,normalize(vec3(-.926,.552,-.489)))+.17);
  vec3 west=mix(vec3(.191,.303,.461),vec3(.329,.363,.423),daylight);
  spec+=west*(rim*(.331-.239*daylight)+.017)*horizon*(.51+.82*local.a);
  spec+=vec3(.272,.129,.037)*horizon*rim*daylight*(.441+.56*local.a);
  ambient+=west*horizon*(.86-.64*daylight);
  vec3 lampsLit=vec3(1.,.442,.15)*warmth(W,n);
  vec3 color=direct+(base*ambient+spec)*ao+lampsLit*(base+.038+.123*rim)*mix(.41,1.,ao);
  gl_FragColor=vec4(air(color,-v,distanceToEye,W.y),1.);
}
`;function x6(e,t){let{map:n,metalnessMap:r,normalMap:i}=e;if(!n||!r||!i)throw Error(`Missing armor maps`);return n.anisotropy=i.anisotropy=4,new hu({name:`Lacquer, linen and leather`,uniforms:{...t,baseMap:{value:n},normalMap:{value:i},finishMap:{value:r}},vertexShader:y6,fragmentShader:b6})}async function S6(e){let t=await new x2().setKTX2Loader(e).loadAsync(`/kasumi-pass/traveler.glb`),{parser:n}=t,{waterIndex:r,shadowIndex:i}=n.json.meshes[0].extras,[a,o]=await Promise.all([i,r].map(e=>n.getDependency(`accessor`,e)));return{gltf:t,shadow:a,water:o}}var C6=new vn,w6=new vn;function T6(e,t,n){e.parent.getWorldQuaternion(C6),w6.setFromAxisAngle(t,n),w6.multiply(C6).premultiply(C6.invert()),e.quaternion.premultiply(w6)}function E6(e,t,n,r,i,a,o){let{gltf:s,shadow:c,water:l}=e,u=s.scene;u.name=`Traveler`;let d=u.getObjectByName(`char1`);d.frustumCulled=!1,d.material=x6(d.material,t.shared),u.add(o),t.dynamic.add(u);let f=e=>u.getObjectByName(e),p=f(`Head`),m=f(`Spine02`),h=f(`Hips`),g=i6(t,n,u),_=sb(d),v=d.geometry;function y(e){let t=new bo;for(let[e,n]of Object.entries(v.attributes))t.setAttribute(e,n);return t.setIndex(e),t}let b=y(l),x=y(c);t.onMirror.push(e=>{d.geometry=e?b:v}),t.onActorDepth.push(e=>{d.geometry=e?x:v});let S=v6(u,n,r,t.shared.soles.value,i,a,o),C=d.skeleton.bones.map(e=>({b:e,q:e.quaternion.clone()})),w=new vp(u),T=s.animations.map(e=>w.clipAction(e).play()),[E,D,O]=T;for(let e of T)e.paused=!0;let k=0,A=0,j=0,M=0,N=0,P=-1,F=$();return()=>{let e=n.time,r=sv(e-P,0,1);P=e;let i=n.action,a=i?Z(0,.47,i.age)*(1-Z(i.duration-.443,i.duration,i.age)):0,s=1-Math.exp(-r*13);A=X(A,Z(.024,.71,n.speed),s),k=X(k,Z(2.2,3.42,n.speed),s),E.time=E.getClip().duration-(1-a)*.308*(1-Math.cos(e*1.26)),D.time=D.getClip().duration*((9/31+n.phase*.5)%1),O.time=O.getClip().duration*((6/19+n.phase*.5)%1),E.setEffectiveWeight(1-A),D.setEffectiveWeight(A*(1-k)),O.setEffectiveWeight(A*k);for(let{b:e,q:t}of C)e.quaternion.copy(t);w.update(0);for(let{b:e,q:t}of C)t.copy(e.quaternion);let c=.0036*Math.sin(e*1.46)*(1-A);j=X(j,+!!n.stairStride,1-Math.exp(-r*7.16));let l=n.y+X(.004,-.024+k*.003,A)+c-j*.036;u.position.set(n.x,l,n.z),u.rotation.y=av-n.heading,F.set(Math.cos(n.heading),0,Math.sin(n.heading));let d=i?.id===`incense`?.371*a6(i.age):i?.id===`basin`?.374:i?.id===`bell`?.15:.118,f=Z(.1,.93,Math.cos(n.heading)),v=j*A,y=n.ascent,b=(Z(.028,.601,y)-Z(.67,1,y))*f,x=Math.sin(n.phase*2*av-.61),T=v*(.026+f*.162+b*.044+(.014+f*.025+b*.014)*x);T6(m,F,.094*(1-A)-.013*Math.sin(e*1.46)-a*d-T);let I=Math.sin(n.yaw-n.heading)*(1-a);M=X(M,I,r>.21?1:1-Math.exp(-r*(a?11.7:3.51)));let ee=n.flock,L=Math.atan2(ee.x-n.x,n.z-ee.z),te=Math.atan2(Math.sin(L-n.heading),Math.cos(L-n.heading)),ne=ee.startled?.97:2.45,re=ee.visible?Z(ne,ne+.56,ee.age)*(1-Z(ne+1.98,ne+2.91,ee.age))*Z(.227,.797,Math.cos(L-n.yaw))*(1-Z(1.78,2.49,Math.abs(te)))*(1-a)*(1-.84*A):0;N=X(N,re,1-Math.exp(-r*(a?12:5.4)));let R=sv(te,-1,1)*N,ie=.015*b*v*Math.sin(n.phase*av-.88);T6(m,iy,-M*(.201-.148*A)-R*.047+ie),T6(m,F,.028*N),T6(p,iy,-M*.461-.121*R-.041*(1-a)*(1-A)*Math.sin(e*1.13+.719));let z=n.heading+M*(.662-.148*A)+.168*R;F.set(Math.cos(z),0,Math.sin(z)),T6(p,F,T*.446+v*f*(.058*Z(.642,.972,y)-.039*(1-Z(.21,.453,y)))+n.pitch*.27-a*.18+.028*Math.sin(.63*e)+N*(.084+.022*Math.sin(ee.age*2.1))),t.shared.traveler.value.set(n.x,n.y,n.z),h.getWorldPosition(o.position),u.worldToLocal(o.position),o.position.x*=.46,o.position.z=0,o.rotation.set(.038*A*Math.sin(n.phase*av-.74)+.062*n.turn,.063*A*Math.sin(n.phase*av+.37),-.017*Math.sin(e*1.39)),_(i?.id===`incense`?a:0,a),S(r,A,k),g(r)}}var eb=$(-.048,.395,1).normalize(),tb=$(0,1,-.395).normalize(),nb=$().crossVectors(tb,eb),rb=g6.clone().sub($(.238,-.013,.213)).multiplyScalar(100),ib=_6.clone().invert();function ab(e,t){let n=e.y;e.applyQuaternion(_6).add(rb);let r=e.dot(nb),i=e.dot(tb),a=e.dot(eb),o=Math.atan2(-i/1.3,r),s=Math.hypot(r,i/1.3),c=Z(3.23,8.32,n)*Z(-1.192,-.068,o)*Z(1.63,4.02,a)*(1-Z(1.93,2.617,o))*t,l=s-(1.6+(1-Z(5.91,11.074,a))*(1.12+.958*Z(-.3,.78,o))),u=1.462+(.61+.212*(1-Z(.53,1.51,o)))*.5*(l+Math.hypot(l,.09)),d=o+(.561+.335*(1-Z(8.33,13,a)))*Z(-.61,1.21,o);return e.addScaledVector(nb,c*(Math.cos(d)*u-r)).addScaledVector(tb,c*(-1.335*Math.sin(d)*u-i)).addScaledVector(eb,-c*.379*Z(5,13,a)),e.sub(rb).applyQuaternion(ib)}function ob(e,t){let n=Math.cos(.71),r=Math.sin(.71),i=e.x*n+e.z*r,a=-e.x*r+e.z*n,o=1-Z(-3.8,3.46,a),s=9.62-1.06*o,c=t*Z(s-1.43,s+1,e.y)*(1-Z(3.87,4.6,a)),l=c*(.237+.156*o),u=.51-o*1.18,d=e.y,f=u+(i-u)*Math.cos(l)-(d-s)*Math.sin(l),p=s+(i-u)*Math.sin(l)+(d-s)*Math.cos(l),m=13.21-1.774*o,h=c*.167*Z(m-1.2,m+1.12,d),g=f-u+1.09,_=p-(m-.193);return f+=g*(Math.cos(h)-1)-_*Math.sin(h),p+=g*Math.sin(h)+_*(Math.cos(h)-1),e.set(n*f-r*a,p,r*f+n*a)}function sb(e){let{position:t,normal:n,skinIndex:r,skinWeight:i}=e.geometry.attributes,a=e.skeleton.bones.findIndex(e=>e.name===`LeftHand`),o=e.skeleton.bones.findIndex(e=>e.name===`RightHand`),s=[],c=new q,l=$(),u=$(),d=new q,f=$(),p=Math.cos(.71),m=Math.sin(.71);for(let h=0;h<t.count;h++){let g=r.getX(h);if(g!==a&&g!==o)continue;let _=g===a?-1:1;d.multiplyMatrices(e.skeleton.boneInverses[g],e.bindMatrix);let v=$().fromBufferAttribute(t,h);f.copy(v).applyMatrix4(d);let y=_*p*f.x+m*f.z,b=f.y;if(b<.24)continue;c.copy(d).invert();let x=-_*m*f.x+p*f.z-.47*_*Z(3,12,b),S=Math.exp(-(((b-10.51)/4.37)**2)),C=y*(1-.23*Z(4.3,12,b))-2.17*S;C+=.217*Z(12,17,b),C=-3.134+.5*(C+3.134+Math.hypot(C+3.134,.092));let w=b+(_<0?.059:.161)*Math.max(0,b-9.27);f.set(_*(p*C-m*x),w,m*C+p*x).applyMatrix4(c);let T=Z(.23,3,b)*Z(.32,.86,i.getX(h)),E=v.clone().lerp(f,T),D=$().fromBufferAttribute(n,h),O=v.clone(),k=D.clone();{l.crossVectors(D,Math.abs(D.y)>.8?eb:iy).normalize(),u.crossVectors(D,l);let e=_<0?ab:ob,t=t=>e(t.applyMatrix4(d),T).applyMatrix4(c);t(O),t(l.multiplyScalar(16e-5).add(v)).sub(O),t(u.multiplyScalar(16e-5).add(v)).sub(O),l.lengthSq()*u.lengthSq()>1e-21&&k.crossVectors(l,u).normalize()}s.push({i:h,side:_,rest:v,open:E,held:O,n:D,curved:k})}let h=-1,g=-1;return(e,r)=>{let i=Z(0,.17,r);if(h===e&&i===g)return;h=e,g=i;let a=1-Z(.01,.178,e),o=Z(.17,.88,e);for(let e of s){let r=e.side<0?a:1-i;f.lerpVectors(e.rest,e.held,r).lerp(e.open,o),t.setXYZ(e.i,f.x,f.y,f.z),f.lerpVectors(e.n,e.curved,r).normalize(),n.setXYZ(e.i,f.x,f.y,f.z)}t.needsUpdate=n.needsUpdate=!0}}function cb(e){let t=new uy(new pi,e.palette),n=t.use(`leaf`,0xffffff);for(let e=-3;e<=3;e++){let t=e*.59,r=1-(Math.abs(e)/3)**1.6*.58,i=Math.sin(t),a=-Math.cos(t),o=$(),s=$(),c=n.reserve(5);n.add(o.set(0,0,0),iy,0,0,.71);for(let e of[-1,1])s.set(a*e*.36,1,-i*e*.36).normalize(),n.add(o.set((i*.48+a*e*.192)*r,.074*r,(a*.48-i*e*.192)*r),s,e,.48,e>0?1:.86);n.add(o.set(i*r*.53,.025*r,a*r*.53),iy,0,.53,1.32),n.add(o.set(i*r,.135*r,a*r),iy,0,1,.96),n.tri(c,c+1,c+3),n.tri(c+3,c+1,c+4),n.tri(c,c+3,c+2),n.tri(c+2,c+3,c+4)}return n.paint(0xefab56,.63),n.quad($(-.019,.021,.02),$(.019,.021,.02),$(.03,.086,.62),$(.01,.086,.62)),t.flush(),t.root.children[0].geometry}function lb(e,t,n){let r=fv(t*.39,n*.31)*.51+e(0,1);return new J(r<.18?9127977:r<.36?0xbc381a:r<.56?0xce5621:r<.65?0xd27d25:r<.94?8406057:0xd5983b).multiplyScalar(e(.43,1.2))}function ub(e,t,n,r,i){let a=cb(e),o=new fi,s=$(),c=cv(782),l=new Map;for(let e=0;e<16500;e++){let e=c(-19.15,17.4),n=c()<.68?wv(e)+c(-2.61,2.61):c(-9.69,10.12),r=Math.abs(n-mv.x)<1.39&&e<mv.near&&e>mv.far,i=ty(n,e);if(!r&&Math.abs(e-Ev(n))<2.97||i>1.11)continue;let a=fv(n*2.61,e*2.43)*.52+fv(n*.72,e*.83)*.54,u=X(.042,.76,Z(-.96,.04,i+.48*a))*(.86+.87*a);if(r&&(u=Math.abs(n-mv.x)>1.17?.49:.084),(Math.abs(n-_v.x)<2&&Math.abs(e-_v.z)<2||e<-17.36)&&(u*=.26),c()>u)continue;let d=t.ground(n,e,ry(n,e),.24,s);if(d===void 0||s.y<.743)continue;o.quaternion.setFromUnitVectors(iy,s),o.rotateY(c(0,ov)),o.scale.setScalar(c(.025,.077)),o.position.set(n,d+.006,e),o.updateMatrix();let f=Math.floor((n+3)/6)+10*Math.floor(e/6);l.has(f)||l.set(f,[]),l.get(f).push({matrix:o.matrix.clone(),dye:lb(c,n,e).multiplyScalar(.78)})}let u=Array.from(l.values(),t=>{let n=new bc(a,e.palette.leaf,t.length);return n.name=`Fallen maple leaves`,n.instanceMatrix.setUsage(_t),t.forEach(({matrix:e,dye:t},r)=>{n.setMatrixAt(r,e),n.setColorAt(r,t)}),n.computeBoundingSphere(),n.boundingSphere.radius+=.52,e.root.add(n),n}),d=Array.from({length:165},()=>{let e=c(-10,11.2),t=c(-19,15),n=ry(e,t);return{x:e,z:t,y:Math.max(Sv,n),fall:c(7.21,14.06),lift:c(4.63,9.25),phase:c(),swirl:c(.42,1.27),size:c(.043,.086)}}),f=Array.from({length:91},()=>({phase:c(),z:c(-2.15,2.15),p:c(.43,1.35),size:c(.042,.087)})),p=new bc(a,e.palette.leaf,d.length+f.length);p.name=`Wind and waterborne leaves`,p.frustumCulled=!1,p.instanceMatrix.setUsage(_t);for(let e=0;e<p.count;e++)p.setColorAt(e,lb(c,c(-10,10),c(-20,15)));e.root.add(p);let m=fb(e,t,n,u,r,i),h=0,g=n.time;return()=>{m();let e=n.time;h+=n.gust*(e-g),g=e;let t=0;for(let n of d){let r=(e/n.fall+n.phase)%1,i=e*n.swirl+ov*n.phase,a=n.x+(r-1)*3.8+Math.cos(2.13*i)*.59-.47*Math.cos(i-h),s=n.z+.56*Math.sin(i*2.15)+Math.sin(i)*.56,c=n.y+n.lift*(1-r)+.137*Math.sin(4.3*i),l=n.size*Z(0,.079,r)*(1-Z(.9,1,r));o.position.set(a,c,s),o.rotation.set(.75*Math.cos(5.13*i),i*1.82,1.25*Math.sin(i*4.4)),o.scale.setScalar(l),o.updateMatrix(),p.setMatrixAt(t++,o.matrix)}for(let n of f){let r=(n.phase+e*n.p/31)%1,i=9.12-r*20.81,a=Ev(i)+n.z+.14*Math.sin(n.p*e);o.position.set(i,Sv+.012,a),o.rotation.set(.068*Math.cos(e*2.3+n.p),e*n.p*.74,.15*Math.sin(e*2.91+n.p)),o.scale.setScalar(n.size*sv((1-r)*17)),o.updateMatrix(),p.setMatrixAt(t++,o.matrix)}p.instanceMatrix.needsUpdate=!0}}function db(e,t,n,r){let i=new io(new Float32Array(6552),3).setUsage(_t),a=new io(new Float32Array(4368),2).setUsage(_t),o=[],s=[];for(let e=0;e<24;e++)for(let t=0;t<=12;t++)for(let n=0;n<=6;n++)if(s.push(n/6*2-1,t/12*2-1),t&&n){let r=e*91+t*7+n;o.push(r-6-2,r-6-1,r,r,r-1,r-6-2)}let c=new bo;c.setAttribute(`position`,i),c.setAttribute(`life`,a),c.setAttribute(`uv`,new so(s,2)),c.setIndex(o);let l=new xs(c,new hu({uniforms:e.palette.wood.uniforms,side:2,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`
      attribute vec2 life;
      varying vec2 st;
      varying vec3 W;
      varying float pressure;
      uniform float clock;
      void main(){
        float age=clock-life.x;
        pressure=life.y*(1.-smoothstep(2.34,10.91,age));
        W=position;
        st=uv;
        gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
      }
    `,fragmentShader:`
      uniform sampler2D weather;
      varying vec2 st;
      varying vec3 W;
      varying float pressure;
      void main(){
        vec3 grain=texture(weather,W.xz*1.91).rgb;
        float shape=.738+.096*st.y-.084*cos(st.y*6.)+.145*(grain.r-.5);
        float edge=length(st*vec2(1./shape,1.147));
        float mask=1.-smoothstep(.812,1.037,edge);
        float lacing=.78+.173*cos(147.*st.y+.779*st.x+grain.g*1.12);
        float toe=smoothstep(.17,.88,st.y)+.62*smoothstep(.026,.78,-st.y);
        float opacity=mask*lacing*(.31+.83*toe)*pressure*smoothstep(.024,.872,grain.g);
        gl_FragColor=vec4(.005,.006,.006,opacity);
      }
    `}));l.frustumCulled=!1,l.name=`Damp footsteps`,l.visible=!1,l.renderOrder=2,e.root.add(l),r.push(l);let u=0,d=-99;return(e,r=0)=>{if(e){let o=Math.cos(n.heading+r*.081),s=Math.sin(n.heading+r*.081),c=n.ground===`wood`?.24:n.ground===`stone`?.541:.694,l=u*91;for(let r=0;r<=12;r++)for(let u=0;u<=6;u++){let d=(u/6-.5)*.151,f=(r/12-.5)*.312+.021,p=e.x+o*d+s*f,m=e.z+s*d-o*f,h=t.ground(p,m,e.y,.077),g=l+r*7+u,_=h!==void 0&&Math.abs(h-e.y)<.073;i.setXYZ(g,p,_?h+.0024:e.y-.061,m),a.setXY(g,n.time,_?c:0)}u=(u+1)%24,i.needsUpdate=a.needsUpdate=!0,d=n.time}l.visible=n.time-d<11}}function fb(e,t,n,r,i,a){let o=db(e,t,n,a),s=cv(521),c=new fi,l=new q,u=$(),d=[],f=new vn,p=0;return()=>{let e=Math.floor(n.phase);if(e>p&&n.speed>.14){let a=i[e%2];o(a,e%2?1:-1);let p=.206+.039*n.speed;for(let e of r){if(e.boundingSphere.distanceToPoint(a)>p)continue;let r=e.instanceMatrix.array;for(let i=0;i<e.count&&d.length<22;i++){let o=i*16+12,m=r[o]-a.x,h=r[o+2]-a.z,g=m*m+h*h;if(g>p*p||Math.abs(r[o+1]-a.y)>.173||d.some(t=>t.id===i&&t.patch===e))continue;let _=s(.088,.216)*(.8+.231*n.speed)*(1-.48*Math.sqrt(g)/p),v=Math.atan2(h,m)+s(-.68,.68),y=r[o]+Math.cos(v)*_+n.vx*.043,b=r[o+2]+Math.sin(v)*_+n.vz*.043,x=t.ground(y,b,r[o+1],.257,u);x===void 0||u.y<.61||x-r[o+1]>.119||(e.getMatrixAt(i,l),l.decompose(c.position,c.quaternion,c.scale),f.setFromAxisAngle(iy,s(-3.1,3.1)),d.push({id:i,patch:e,from:c.position.clone(),to:$(y,x+.005,b),turn:c.quaternion.clone(),land:new vn().setFromUnitVectors(iy,u).multiply(f),size:c.scale.x,spin:s(-1.47,1.47),begin:n.time,duration:s(.179,.341)}))}}}else o();if(p=e,d.length)for(let e=d.length-1;e>=0;e--){let t=d[e],r=sv((n.time-t.begin)/t.duration);c.position.lerpVectors(t.from,t.to,r),c.position.y+=4.905*t.duration**2*r*(1-r),c.quaternion.slerpQuaternions(t.turn,t.land,r),c.rotateX(t.spin*Math.sin(r*3.14159)),c.scale.setScalar(t.size),c.updateMatrix(),t.patch.setMatrixAt(t.id,c.matrix),t.patch.instanceMatrix.addUpdateRange(t.id*16,16),t.patch.instanceMatrix.needsUpdate=!0,t.patch.boundingSphere.expandByPoint(c.position),r>=1&&d.splice(e,1)}}}var pb=1.25,mb=65535,hb=2**-24,gb=Symbol(`SKIP_GENERATION`),_b={strategy:0,maxDepth:40,targetLeafSize:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null,[gb]:!1};function vb(e,t,n){return n.min.x=t[e],n.min.y=t[e+1],n.min.z=t[e+2],n.max.x=t[e+3],n.max.y=t[e+4],n.max.z=t[e+5],n}function yb(e){let t=-1,n=-1/0;for(let r=0;r<3;r++){let i=e[r+3]-e[r];i>n&&(n=i,t=r)}return t}function bb(e,t,n){for(let r=0;r<3;r++){let i=t[e+2*r],a=t[e+2*r+1],o=i-a,s=i+a;o<n[r]&&(n[r]=o),s>n[r+3]&&(n[r+3]=s)}}function xb(e){let t=e[3]-e[0],n=e[4]-e[1],r=e[5]-e[2];return 2*(t*n+n*r+r*t)}function Sb(e,t){return t[e+15]===mb}function Cb(e,t){return t[e+6]}function wb(e,t){return t[e+14]}function Tb(e){return e+8}function Eb(e,t){return e+t[e+6]*8}function e8(e,t){return t[e+7]}function t8(e){return e}function n8(e,t,n,r,i){let a=1/0,o=1/0,s=1/0,c=-1/0,l=-1/0,u=-1/0,d=1/0,f=1/0,p=1/0,m=-1/0,h=-1/0,g=-1/0,_=e.offset||0;for(let r=(t-_)*6,i=(t+n-_)*6;r<i;r+=6){let t=e[r+0],n=e[r+1],i=t-n,_=t+n;i<a&&(a=i),_>c&&(c=_),t<d&&(d=t),t>m&&(m=t);let v=e[r+2],y=e[r+3],b=v-y,x=v+y;b<o&&(o=b),x>l&&(l=x),v<f&&(f=v),v>h&&(h=v);let S=e[r+4],C=e[r+5],w=S-C,T=S+C;w<s&&(s=w),T>u&&(u=T),S<p&&(p=S),S>g&&(g=S)}r[0]=a,r[1]=o,r[2]=s,r[3]=c,r[4]=l,r[5]=u,i[0]=d,i[1]=f,i[2]=p,i[3]=m,i[4]=h,i[5]=g}var r8=8,i8=8,a8=new Int32Array(r8),o8=new Float32Array(48),s8=new Float32Array(48),c8=new Float32Array(6),l8=new Float32Array(6),u8=new Int32Array(i8),d8=new Float32Array(48);function f8(e,t,n,r){for(let i=0;i<3;i++){let a=t[e+2*i],o=t[e+2*i+1],s=a-o,c=a+o;s<n[r+i]&&(n[r+i]=s),c>n[r+i+3]&&(n[r+i+3]=c)}}function p8(e,t){let n=e[t+3]-e[t],r=e[t+4]-e[t+1],i=e[t+5]-e[t+2];return 2*(n*r+r*i+i*n)}function m8(e,t,n,r,i,a){let o=-1,s=0;if(a===0)(o=yb(t))!==-1&&(s=(t[o]+t[o+3])/2);else if(a===1)(o=yb(e))!==-1&&(s=h8(n,r,i,o));else if(a===2){let a=xb(e),c=pb*i,l=n.offset||0,u=(r-l)*6,d=(r+i-l)*6;for(let e=0;e<3;e++){let r=t[e],l=(t[e+3]-r)/r8;if(i<i8){for(let t=0;t<i;t++){let r=u+t*6,i=n[r+2*e],a=t;for(;a>0&&n[u8[a-1]+2*e]>i;)u8[a]=u8[a-1],a--;u8[a]=r}for(let e=0;e<3;e++)c8[e]=1/0,c8[e+3]=-1/0,l8[e]=1/0,l8[e+3]=-1/0;for(let e=i-1;e>=0;e--)bb(u8[e],n,l8),d8.set(l8,e*6);for(let t=0;t<i-1;t++){bb(u8[t],n,c8);let r=n[u8[t+1]+2*e];if(n[u8[t]+2*e]===r)continue;let l=t+1,u=i-l,d=xb(c8)/a,f=p8(d8,l*6)/a,p=1+pb*(d*l+f*u);p<c&&(o=e,c=p,s=r)}}else{for(let e=0;e<r8;e++){a8[e]=0;for(let t=0;t<3;t++)o8[e*6+t]=1/0,o8[e*6+t+3]=-1/0}for(let t=u;t<d;t+=6){let i=~~((n[t+2*e]-r)/l);i>=r8&&(i=7),a8[i]++,f8(t,n,o8,i*6)}for(let e=0;e<6;e++)s8[42+e]=o8[42+e];for(let e=6;e>=0;e--){let t=e*6,n=t+6;for(let e=0;e<3;e++)s8[t+e]=Math.min(o8[t+e],s8[n+e]),s8[t+e+3]=Math.max(o8[t+e+3],s8[n+e+3])}let t=0;for(let n=0;n<7;n++){let u=n*6,d=a8[n];if(d!==0)for(let e=0;e<3;e++)t===0?(c8[e]=o8[u+e],c8[e+3]=o8[u+e+3]):(c8[e]=Math.min(c8[e],o8[u+e]),c8[e+3]=Math.max(c8[e+3],o8[u+e+3]));t+=d;let f=0,p=0;t!==0&&(f=xb(c8)/a);let m=i-t;m!==0&&(p=p8(s8,u+6)/a);let h=1+pb*(f*t+p*m);h<c&&(o=e,c=h,s=r+l+n*l)}}}}else typeof a==`function`?{axis:o,pos:s}=a(e,t,n,r,i,n.offset):console.warn(`BVH: Invalid build strategy value ${a} used.`);return{axis:o,pos:s}}function h8(e,t,n,r){let i=0,a=e.offset;for(let o=t,s=t+n;o<s;o++)i+=e[(o-a)*6+r*2];return i/n}function g8(e,t,n,r,i,a){let o=r,s=r+i-1,c=a.pos,l=a.axis*2,u=n.offset||0;for(;;){for(;o<=s&&n[(o-u)*6+l]<c;)o++;for(;o<=s&&n[(s-u)*6+l]>=c;)s--;if(o<s){for(let n=0;n<t;n++){let r=e[o*t+n];e[o*t+n]=e[s*t+n],e[s*t+n]=r}for(let e=0;e<6;e++){let t=o-u,r=s-u,i=n[t*6+e];n[t*6+e]=n[r*6+e],n[r*6+e]=i}o++,s--}else return o}}var _8=2**32,v8=new Float32Array(6),y8=new Float32Array(6);function b8(e,t,n,r,i,a){let{maxDepth:o,verbose:s,targetLeafSize:c,_strictLeafSize:l=1/0,strategy:u,onProgress:d,useSharedArrayBuffer:f=!1}=i,p=e.primitiveBuffer,m=e.primitiveBufferStride,h=new(f?SharedArrayBuffer:ArrayBuffer)(32*Math.max(1,2*Math.ceil(r)-1)),g=new Float32Array(h),_=new Uint32Array(h),v=new Uint16Array(h),y=0,b=!1;return n8(t,n,r,v8,y8),S(n,r,0),h.slice(0,y*32);function x(e,t,n){let r=e*2;_[e+6]=t,v[r+14]=n,v[r+15]=mb,function(e){d&&d((e-a.offset)/a.count)}(t+n)}function S(e,n,r){let i=y++,a=i*8;g.set(v8,a),!b&&r>=o&&(b=!0,s&&console.warn(`BVH: Max depth of ${o} reached when generating BVH. Consider increasing maxDepth.`));let d=n>l;if(n<=c&&!d||r>=o){x(a,e,n);return}let f=m8(v8,y8,t,e,n,u),h=f.axis===-1?-1:g8(p,m,t,e,n,f);if(f.axis===-1||h===e||h===e+n){if(!d){x(a,e,n);return}f.axis=Math.max(0,yb(v8)),h=e+Math.max(1,Math.floor(n/2))}_[a+7]=f.axis;let v=h-e;n8(t,e,v,v8,y8),S(e,v,r+1);let C=y-i;if(C>_8)throw Error(`MeshBVH: Cannot store relative child node offset greater than 32 bits.`);_[a+6]=C;let w=n-v;n8(t,h,w,v8,y8),S(h,w,r+1)}}function x8(e,t){let n=e.getRootRanges(t.range),r=n[0],i=n[n.length-1],a={offset:r.offset,count:i.offset+i.count-r.offset},o=new Float32Array(6*a.count);o.offset=a.offset,e.computePrimitiveBounds(a.offset,a.count,o),e._roots=n.map(n=>b8(e,o,n.offset,n.count,t,a))}var S8=class{constructor(e){this._getNewPrimitive=e,this._primitives=[]}getPrimitive(){let e=this._primitives;return e.length===0?this._getNewPrimitive():e.pop()}releasePrimitive(e){this._primitives.push(e)}},C8=new class{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;let e=[],t=null;this.setBuffer=n=>{t&&e.push(t),t=n,this.float32Array=new Float32Array(n),this.uint16Array=new Uint16Array(n),this.uint32Array=new Uint32Array(n)},this.clearBuffer=()=>{t=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,e.length!==0&&this.setBuffer(e.pop())}}},w8,T8,E8=[],ex=new S8(()=>new la);function tx(e,t,n,r,i,a){w8=ex.getPrimitive(),T8=ex.getPrimitive(),E8.push(w8,T8),C8.setBuffer(e._roots[t]);let o=nx(0,e.geometry,n,r,i,a);C8.clearBuffer(),ex.releasePrimitive(w8),ex.releasePrimitive(T8),E8.pop(),E8.pop();let s=E8.length;return s>0&&(T8=E8[s-1],w8=E8[s-2]),o}function nx(e,t,n,r,i=null,a=0,o=0){let{float32Array:s,uint16Array:c,uint32Array:l}=C8,u=e*2;if(Sb(u,c)){let t=Cb(e,l),n=wb(u,c);return vb(t8(e),s,w8),r(t,n,!1,o,a+e/8,w8)}{let u=Tb(e),d=Eb(e,l),f=u,p=d,m,h,g,_;if(i&&(g=w8,_=T8,vb(t8(f),s,g),vb(t8(p),s,_),m=i(g),(h=i(_))<m)){f=d,p=u;let e=m;m=h,h=e,g=_}g||(g=w8,vb(t8(f),s,g));let v=Sb(f*2,c),y=n(g,v,m,o+1,a+f/8),b;if(y===2){let e=w(f);b=r(e,T(f)-e,!0,o+1,a+f/8,g)}else b=y&&nx(f,t,n,r,i,a,o+1);if(b)return!0;_=T8,vb(t8(p),s,_);let x=Sb(p*2,c),S=n(_,x,h,o+1,a+p/8),C;if(S===2){let e=w(p);C=r(e,T(p)-e,!0,o+1,a+p/8,_)}else C=S&&nx(p,t,n,r,i,a,o+1);return!!C;function w(e){let{uint16Array:t,uint32Array:n}=C8,r=e*2;for(;!Sb(r,t);)e=Tb(e),r=e*2;return Cb(e,n)}function T(e){let{uint16Array:t,uint32Array:n}=C8,r=e*2;for(;!Sb(r,t);)e=Eb(e,n),r=e*2;return Cb(e,n)+wb(r,t)}}}var rx=new C8.constructor,ix=new C8.constructor,ax=new S8(()=>new la),ox=new la,sx=new la,cx=new la,lx=new la,ux=!1;function dx(e,t,n,r){if(ux)throw Error(`MeshBVH: Recursive calls to bvhcast not supported.`);ux=!0;let i=e._roots,a=t._roots,o,s=0,c=0,l=new q().copy(n).invert();for(let e=0,t=i.length;e<t;e++){rx.setBuffer(i[e]),c=0;let t=ax.getPrimitive();vb(t8(0),rx.float32Array,t),t.applyMatrix4(l);for(let e=0,i=a.length;e<i&&(ix.setBuffer(a[e]),o=fx(0,0,n,l,r,s,c,0,0,t),ix.clearBuffer(),c+=a[e].byteLength/32,!o);e++);if(ax.releasePrimitive(t),rx.clearBuffer(),s+=i[e].byteLength/32,o)break}return ux=!1,o}function fx(e,t,n,r,i,a=0,o=0,s=0,c=0,l=null,u=!1){let d,f;u?(d=ix,f=rx):(d=rx,f=ix);let p=d.float32Array,m=d.uint32Array,h=d.uint16Array,g=f.float32Array,_=f.uint32Array,v=f.uint16Array,y=e*2,b=t*2,x=Sb(y,h),S=Sb(b,v),C=!1;if(S&&x)C=u?i(Cb(t,_),wb(t*2,v),Cb(e,m),wb(e*2,h),c,o+t/8,s,a+e/8):i(Cb(e,m),wb(e*2,h),Cb(t,_),wb(t*2,v),s,a+e/8,c,o+t/8);else if(S){let l=ax.getPrimitive();vb(t8(t),g,l),l.applyMatrix4(n);let d=Tb(e),f=Eb(e,m);vb(t8(d),p,ox),vb(t8(f),p,sx);let h=l.intersectsBox(ox),_=l.intersectsBox(sx);C=h&&fx(t,d,r,n,i,o,a,c,s+1,l,!u)||_&&fx(t,f,r,n,i,o,a,c,s+1,l,!u),ax.releasePrimitive(l)}else{let d=Tb(t),f=Eb(t,_);vb(t8(d),g,cx),vb(t8(f),g,lx);let h=l.intersectsBox(cx),v=l.intersectsBox(lx);if(h&&v)C=fx(e,d,n,r,i,a,o,s,c+1,l,u)||fx(e,f,n,r,i,a,o,s,c+1,l,u);else if(h){if(x)C=fx(e,d,n,r,i,a,o,s,c+1,l,u);else{let t=ax.getPrimitive();t.copy(cx).applyMatrix4(n);let l=Tb(e),f=Eb(e,m);vb(t8(l),p,ox),vb(t8(f),p,sx);let h=t.intersectsBox(ox),g=t.intersectsBox(sx);C=h&&fx(d,l,r,n,i,o,a,c,s+1,t,!u)||g&&fx(d,f,r,n,i,o,a,c,s+1,t,!u),ax.releasePrimitive(t)}}else if(v){if(x)C=fx(e,f,n,r,i,a,o,s,c+1,l,u);else{let t=ax.getPrimitive();t.copy(lx).applyMatrix4(n);let l=Tb(e),d=Eb(e,m);vb(t8(l),p,ox),vb(t8(d),p,sx);let h=t.intersectsBox(ox),g=t.intersectsBox(sx);C=h&&fx(f,l,r,n,i,o,a,c,s+1,t,!u)||g&&fx(f,d,r,n,i,o,a,c,s+1,t,!u),ax.releasePrimitive(t)}}}return C}var px=new class{constructor(){let e=null,t=null,n=null,r=!1;this.root=null,this.buffer=null,this.uint32Array=null,this.uint16Array=null,this.setBVH=(i,a)=>{if(r)throw Error(`BVHTraversalHelper: cannot call setBVH during an active traversal.`);this.root=a,this.buffer=e=i._roots[a],this.uint16Array=n=new Uint16Array(e),this.uint32Array=t=new Uint32Array(e)},this.reset=()=>{this.root=null,this.buffer=e=null,this.uint16Array=n=null,this.uint32Array=t=null},this.getRangeStart=e=>{let r=e*2;for(;!Sb(r,n);)e=Tb(e),r=e*2;return Cb(e,t)},this.getRangeEnd=e=>{let r=e*2;for(;!Sb(r,n);)e=Eb(e,t),r=e*2;return Cb(e,t)+wb(r,n)};let i=(e,r,a)=>{let o=Sb(r*2,n);if(!e(a,o,r)&&!o){let n=Tb(r),o=Eb(r,t);i(e,n,a+1),i(e,o,a+1)}};this.traverseBuffer=e=>{if(r)throw Error(`BVHTraversalHelper: cannot start a traversal during an active traversal.`);r=!0;try{i(e,0,0)}finally{r=!1}},this.traverse=r=>{this.traverseBuffer((i,a,o)=>{if(a){let s=o*2,c=t[o+6],l=n[s+14];return r(i,a,new Float32Array(e,o*4,6),c,l)}{let n=e8(o,t);return r(i,a,new Float32Array(e,o*4,6),n)}})}}},mx=new la,hx=new Float32Array(6);typeof window<`u`&&(window.__THREE_MESH_BVH__?console.warn(`three-mesh-bvh: Multiple instances of three-mesh-bvh being imported.`):window.__THREE_MESH_BVH__=`0.10.1`);var gx=class{constructor(){this._roots=null,this.primitiveBuffer=null,this.primitiveBufferStride=null}init(e){e={..._b,...e},x8(this,e)}getRootRanges(){throw Error(`BVH: getRootRanges() not implemented`)}writePrimitiveBounds(){throw Error(`BVH: writePrimitiveBounds() not implemented`)}writePrimitiveRangeBounds(e,t,n,r){let i=1/0,a=1/0,o=1/0,s=-1/0,c=-1/0,l=-1/0;for(let n=e,r=e+t;n<r;n++){this.writePrimitiveBounds(n,hx,0);let[e,t,r,u,d,f]=hx;e<i&&(i=e),u>s&&(s=u),t<a&&(a=t),d>c&&(c=d),r<o&&(o=r),f>l&&(l=f)}return n[r+0]=i,n[r+1]=a,n[r+2]=o,n[r+3]=s,n[r+4]=c,n[r+5]=l,n}computePrimitiveBounds(e,t,n){let r=n.offset||0;for(let i=e,a=e+t;i<a;i++){this.writePrimitiveBounds(i,hx,0);let[e,t,a,o,s,c]=hx,l=(e+o)/2,u=(t+s)/2,d=(a+c)/2,f=(o-e)/2,p=(s-t)/2,m=(c-a)/2,h=(i-r)*6;n[h+0]=l,n[h+1]=f+(Math.abs(l)+f)*hb,n[h+2]=u,n[h+3]=p+(Math.abs(u)+p)*hb,n[h+4]=d,n[h+5]=m+(Math.abs(d)+m)*hb}return n}shiftPrimitiveOffsets(e){let t=this._indirectBuffer;if(t){if(t.BYTES_PER_ELEMENT===2&&t.some(t=>t+e>=2**16)){let e=t.buffer.constructor;(t=new Uint32Array(new e(4*t.length))).set(this._indirectBuffer),this._indirectBuffer=t}for(let n=0,r=t.length;n<r;n++)t[n]+=e}else{let t=this._roots;for(let n=0;n<t.length;n++){let r=t[n],i=new Uint32Array(r),a=new Uint16Array(r),o=r.byteLength/32;for(let t=0;t<o;t++){let n=8*t;Sb(2*n,a)&&(i[n+6]+=e)}}}}traverse(e,t=0){px.setBVH(this,t),px.traverse(e),px.reset()}refit(){let e=this._roots;for(let t=0,n=e.length;t<n;t++){let n=e[t],r=new Uint32Array(n),i=new Uint16Array(n),a=new Float32Array(n),o=n.byteLength/32;for(let e=o-1;e>=0;e--){let t=e*8,n=t*2;if(Sb(n,i)){let e=Cb(t,r),o=wb(n,i);this.writePrimitiveRangeBounds(e,o,hx,0),a.set(hx,t)}else{let e=Tb(t),n=Eb(t,r);for(let r=0;r<3;r++){let i=a[e+r],o=a[e+r+3],s=a[n+r],c=a[n+r+3];a[t+r]=i<s?i:s,a[t+r+3]=o>c?o:c}}}}}getBoundingBox(e){return e.makeEmpty(),this._roots.forEach(t=>{vb(0,new Float32Array(t),mx),e.union(mx)}),e}shapecast(e){let{boundsTraverseOrder:t,intersectsBounds:n,intersectsRange:r,intersectsPrimitive:i,scratchPrimitive:a,iterate:o}=e;if(r&&i){let e=r;r=(t,n,r,s,c)=>e(t,n,r,s,c)?!0:o(t,n,this,i,r,s,a)}else r||=i?(e,t,n,r)=>o(e,t,this,i,n,r,a):(e,t,n)=>n;let s=!1,c=0,l=this._roots;for(let e=0,i=l.length;e<i;e++){let i=l[e];if(s=tx(this,e,n,r,t,c))break;c+=i.byteLength/32}return s}bvhcast(e,t,n){let{intersectsRanges:r}=n;return dx(this,e,t,r)}};function _x(){return typeof SharedArrayBuffer<`u`}function vx(e){return e.index?e.index.count:e.attributes.position.count}function yx(e){return vx(e)/3}function bx(e,t=ArrayBuffer){return e>65535?new Uint32Array(new t(4*e)):new Uint16Array(new t(2*e))}function xx(e,t){if(!e.index){let n=e.attributes.position.count,r=bx(n,t.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer);e.setIndex(new io(r,1));for(let e=0;e<n;e++)r[e]=e}}function Sx(e,t,n){let r=function(e,t,n){let r=vx(e)/n,i=t||e.drawRange,a=i.start/n,o=(i.start+i.count)/n,s=Math.max(0,a),c=Math.min(r,o)-s;return{offset:Math.floor(s),count:Math.floor(c)}}(e,t,n),i=function(e,t){return e.groups.map(e=>({offset:e.start/t,count:e.count/t}))}(e,n);if(!i.length)return[r];let a=[],o=r.offset,s=r.offset+r.count,c=vx(e)/n,l=[];for(let e of i){let{offset:t,count:n}=e,r=t,i=t+(isFinite(n)?n:c-t);r<s&&i>o&&(l.push({pos:Math.max(o,r),isStart:!0}),l.push({pos:Math.min(s,i),isStart:!1}))}l.sort((e,t)=>e.pos===t.pos?e.type===`end`?-1:1:e.pos-t.pos);let u=0,d=null;for(let e of l){let t=e.pos;u!==0&&t!==d&&a.push({offset:d,count:t-d}),u+=e.isStart?1:-1,d=t}return a}function Cx(e,t){let n=e[e.length-1],r=n.offset+n.count>2**16,i=e.reduce((e,t)=>e+t.count,0),a=r?4:2,o=t?new SharedArrayBuffer(i*a):new ArrayBuffer(i*a),s=r?new Uint32Array(o):new Uint16Array(o),c=0;for(let t=0;t<e.length;t++){let{offset:n,count:r}=e[t];for(let e=0;e<r;e++)s[c+e]=n+e;c+=r}return s}var wx=class extends gx{get indirect(){return!!this._indirectBuffer}get primitiveStride(){return null}get primitiveBufferStride(){return this.indirect?1:this.primitiveStride}set primitiveBufferStride(e){}get primitiveBuffer(){return this.indirect?this._indirectBuffer:this.geometry.index.array}set primitiveBuffer(e){}constructor(e,t={}){if(!e.isBufferGeometry)throw Error(`BVH: Only BufferGeometries are supported.`);if(e.index&&e.index.isInterleavedBufferAttribute)throw Error(`BVH: InterleavedBufferAttribute is not supported for the index attribute.`);if(t.useSharedArrayBuffer&&!_x())throw Error(`BVH: SharedArrayBuffer is not available.`);super(),this.geometry=e,this.resolvePrimitiveIndex=t.indirect?e=>this._indirectBuffer[e]:e=>e,this.primitiveBuffer=null,this.primitiveBufferStride=null,this._indirectBuffer=null,(t={..._b,...t})[gb]||this.init(t)}init(e){let{geometry:t,primitiveStride:n}=this;if(e.indirect){let r=Cx(Sx(t,e.range,n),e.useSharedArrayBuffer);this._indirectBuffer=r}else xx(t,e);super.init(e),!t.boundingBox&&e.setBoundingBox&&(t.boundingBox=this.getBoundingBox(new la))}getRootRanges(e){return this.indirect?[{offset:0,count:this._indirectBuffer.length}]:Sx(this.geometry,e,this.primitiveStride)}raycastObject3D(){throw Error(`BVH: raycastObject3D() not implemented`)}},Tx=class{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(e,t){let n=1/0,r=-1/0;for(let i=0,a=e.length;i<a;i++){let a=e[i][t];n=a<n?a:n,r=a>r?a:r}this.min=n,this.max=r}setFromPoints(e,t){let n=1/0,r=-1/0;for(let i=0,a=t.length;i<a;i++){let a=t[i],o=e.dot(a);n=o<n?o:n,r=o>r?o:r}this.min=n,this.max=r}isSeparated(e){return this.min>e.max||e.min>this.max}};Tx.prototype.setFromBox=(function(){let e=new G;return function(t,n){let r=n.min,i=n.max,a=1/0,o=-1/0;for(let n=0;n<=1;n++)for(let s=0;s<=1;s++)for(let c=0;c<=1;c++){e.x=r.x*n+i.x*(1-n),e.y=r.y*s+i.y*(1-s),e.z=r.z*c+i.z*(1-c);let l=t.dot(e);a=Math.min(l,a),o=Math.max(l,o)}this.min=a,this.max=o}})();var Ex=(function(){let e=new G,t=new G,n=new G;return function(r,i,a){let o=r.start,s=e,c=i.start,l=t;n.subVectors(o,c),e.subVectors(r.end,r.start),t.subVectors(i.end,i.start);let u=n.dot(l),d=l.dot(s),f=l.dot(l),p=n.dot(s),m=s.dot(s)*f-d*d,h,g;h=m===0?0:(u*d-p*f)/m,g=(u+h*d)/f,a.x=h,a.y=g}})(),e5=(function(){let e=new _n,t=new G,n=new G;return function(r,i,a,o){Ex(r,i,e);let s=e.x,c=e.y;if(s>=0&&s<=1&&c>=0&&c<=1)r.at(s,a),i.at(c,o);else if(s>=0&&s<=1)c<0?i.at(0,o):i.at(1,o),r.closestPointToPoint(o,!0,a);else if(c>=0&&c<=1)s<0?r.at(0,a):r.at(1,a),i.closestPointToPoint(a,!0,o);else{let e,l;e=s<0?r.start:r.end,l=c<0?i.start:i.end;let u=t,d=n;if(r.closestPointToPoint(l,!0,t),i.closestPointToPoint(e,!0,n),u.distanceToSquared(l)<=d.distanceToSquared(e)){a.copy(u),o.copy(l);return}a.copy(e),o.copy(d)}}})(),t5=(function(){let e=new G,t=new G,n=new ts,r=new Ep;return function(i,a){let{radius:o,center:s}=i,{a:c,b:l,c:u}=a;if(r.start=c,r.end=l,r.closestPointToPoint(s,!0,e).distanceTo(s)<=o||(r.start=c,r.end=u,r.closestPointToPoint(s,!0,e).distanceTo(s)<=o)||(r.start=l,r.end=u,r.closestPointToPoint(s,!0,e).distanceTo(s)<=o))return!0;let d=a.getPlane(n);if(Math.abs(d.distanceToPoint(s))<=o){let e=d.projectPoint(s,t);if(a.containsPoint(e))return!0}return!1}})(),n5=[`x`,`y`,`z`],r5=1e-15,i5=r5*r5;function a5(e){return Math.abs(e)<r5}var o5=class extends ca{constructor(...e){super(...e),this.isExtendedTriangle=!0,this.satAxes=[,,,,].fill().map(()=>new G),this.satBounds=[,,,,].fill().map(()=>new Tx),this.points=[this.a,this.b,this.c],this.plane=new ts,this.isDegenerateIntoSegment=!1,this.isDegenerateIntoPoint=!1,this.degenerateSegment=new Ep,this.needsUpdate=!0}intersectsSphere(e){return t5(e,this)}update(){let e=this.a,t=this.b,n=this.c,r=this.points,i=this.satAxes,a=this.satBounds,o=i[0],s=a[0];this.getNormal(o),s.setFromPoints(o,r);let c=i[1],l=a[1];c.subVectors(e,t),l.setFromPoints(c,r);let u=i[2],d=a[2];u.subVectors(t,n),d.setFromPoints(u,r);let f=i[3],p=a[3];f.subVectors(n,e),p.setFromPoints(f,r);let m=c.length(),h=u.length(),g=f.length();this.isDegenerateIntoPoint=!1,this.isDegenerateIntoSegment=!1,m<r5?h<r5||g<r5?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(e),this.degenerateSegment.end.copy(n)):h<r5?g<r5?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(t),this.degenerateSegment.end.copy(e)):g<r5&&(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(n),this.degenerateSegment.end.copy(t)),this.plane.setFromNormalAndCoplanarPoint(o,e),this.needsUpdate=!1}};o5.prototype.closestPointToSegment=(function(){let e=new G,t=new G,n=new Ep;return function(r,i=null,a=null){this.needsUpdate&&this.update();let{start:o,end:s}=r,c=this.points,l,u=1/0;if(this.plane.distanceToPoint(o)*this.plane.distanceToPoint(s)<0&&this.plane.intersectLine(r,e)!==null&&this.containsPoint(e))return i&&i.copy(e),a&&a.copy(e),0;for(let o=0;o<3;o++){let s=(o+1)%3;n.start.copy(c[o]),n.end.copy(c[s]),e5(n,r,e,t),(l=e.distanceToSquared(t))<u&&(u=l,i&&i.copy(e),a&&a.copy(t))}return this.closestPointToPoint(o,e),(l=o.distanceToSquared(e))<u&&(u=l,i&&i.copy(e),a&&a.copy(o)),this.closestPointToPoint(s,e),(l=s.distanceToSquared(e))<u&&(u=l,i&&i.copy(e),a&&a.copy(s)),Math.sqrt(u)}})(),o5.prototype.intersectsTriangle=(function(){let e=new o5,t=new Tx,n=new Tx,r=new G,i=new G,a=new G,o=new G,s=new Ep,c=new Ep,l=new G,u=new _n,d=new _n;function f(e,i,a,s){let c=r;!e.isDegenerateIntoPoint&&!e.isDegenerateIntoSegment?c.copy(e.plane.normal):c.copy(i.plane.normal);let l=e.satBounds,u=e.satAxes;for(let r=1;r<4;r++){let a=l[r],s=u[r];if(t.setFromPoints(s,i.points),a.isSeparated(t)||(o.copy(c).cross(s),t.setFromPoints(o,e.points),n.setFromPoints(o,i.points),t.isSeparated(n)))return!1}let d=i.satBounds,f=i.satAxes;for(let r=1;r<4;r++){let a=d[r],s=f[r];if(t.setFromPoints(s,e.points),a.isSeparated(t)||(o.crossVectors(c,s),t.setFromPoints(o,e.points),n.setFromPoints(o,i.points),t.isSeparated(n)))return!1}return a&&(s||console.warn(`ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0.`),a.start.set(0,0,0),a.end.set(0,0,0)),!0}function p(e,t,n,r,i,a,o,s,c,l,u){let d=o/(o-s);l.x=r+(i-r)*d,u.start.subVectors(t,e).multiplyScalar(d).add(e),d=o/(o-c),l.y=r+(a-r)*d,u.end.subVectors(n,e).multiplyScalar(d).add(e)}function m(e,t,n,r,i,a,o,s,c,l,u){if(i>0)p(e.c,e.a,e.b,r,t,n,c,o,s,l,u);else if(a>0)p(e.b,e.a,e.c,n,t,r,s,o,c,l,u);else if(s*c>0||o!=0)p(e.a,e.b,e.c,t,n,r,o,s,c,l,u);else if(s!=0)p(e.b,e.a,e.c,n,t,r,s,o,c,l,u);else if(c!=0)p(e.c,e.a,e.b,r,t,n,c,o,s,l,u);else return!0;return!1}function h(e,t,n,i){let a=t.degenerateSegment,o=e.plane.distanceToPoint(a.start),s=e.plane.distanceToPoint(a.end);return a5(o)?a5(s)?f(e,t,n,i):(n&&(n.start.copy(a.start),n.end.copy(a.start)),e.containsPoint(a.start)):a5(s)?(n&&(n.start.copy(a.end),n.end.copy(a.end)),e.containsPoint(a.end)):e.plane.intersectLine(a,r)!=null&&(n&&(n.start.copy(r),n.end.copy(r)),e.containsPoint(r))}function g(e,t,n){let r=t.a;return a5(e.plane.distanceToPoint(r))&&e.containsPoint(r)?(n&&(n.start.copy(r),n.end.copy(r)),!0):!1}function _(e,t,n){let i=e.degenerateSegment,a=t.a;return i.closestPointToPoint(a,!0,r),a.distanceToSquared(r)<i5&&(n&&(n.start.copy(a),n.end.copy(a)),!0)}function v(e,t,n,o){if(e.isDegenerateIntoSegment){if(t.isDegenerateIntoSegment){let o=e.degenerateSegment,s=t.degenerateSegment,c=i,l=a;o.delta(c),s.delta(l);let u=r.subVectors(s.start,o.start),d=c.x*l.y-c.y*l.x;if(a5(d))return!1;let f=(u.x*l.y-u.y*l.x)/d,p=-(c.x*u.y-c.y*u.x)/d;return f<0||f>1||p<0||p>1?!1:a5(o.start.z+c.z*f-(s.start.z+l.z*p))?(n&&(n.start.copy(o.start).addScaledVector(c,f),n.end.copy(o.start).addScaledVector(c,f)),!0):!1}return t.isDegenerateIntoPoint?_(e,t,n):h(t,e,n,o)}if(e.isDegenerateIntoPoint)return t.isDegenerateIntoPoint?t.a.distanceToSquared(e.a)<i5&&(n&&(n.start.copy(e.a),n.end.copy(e.a)),!0):t.isDegenerateIntoSegment?_(t,e,n):g(t,e,n);if(t.isDegenerateIntoPoint)return g(e,t,n);if(t.isDegenerateIntoSegment)return h(e,t,n,o)}return function(t,n=null,r=!1){this.needsUpdate&&this.update(),t.isExtendedTriangle?t.needsUpdate&&t.update():(e.copy(t),e.update(),t=e);let o=v(this,t,n,r);if(o!==void 0)return o;let p=this.plane,h=t.plane,g=h.distanceToPoint(this.a),_=h.distanceToPoint(this.b),y=h.distanceToPoint(this.c);a5(g)&&(g=0),a5(_)&&(_=0),a5(y)&&(y=0);let b=g*_,x=g*y;if(b>0&&x>0)return!1;let S=p.distanceToPoint(t.a),C=p.distanceToPoint(t.b),w=p.distanceToPoint(t.c);a5(S)&&(S=0),a5(C)&&(C=0),a5(w)&&(w=0);let T=S*C,E=S*w;if(T>0&&E>0)return!1;i.copy(p.normal),a.copy(h.normal);let D=i.cross(a),O=0,k=Math.abs(D.x),A=Math.abs(D.y);A>k&&(k=A,O=1),Math.abs(D.z)>k&&(O=2);let j=n5[O],M=this.a[j],N=this.b[j],P=this.c[j],F=t.a[j],I=t.b[j],ee=t.c[j];if(m(this,M,N,P,b,x,g,_,y,u,s)||m(t,F,I,ee,T,E,S,C,w,d,c))return f(this,t,n,r);if(u.y<u.x){let e=u.y;u.y=u.x,u.x=e,l.copy(s.start),s.start.copy(s.end),s.end.copy(l)}if(d.y<d.x){let e=d.y;d.y=d.x,d.x=e,l.copy(c.start),c.start.copy(c.end),c.end.copy(l)}return u.y<d.x||d.y<u.x?!1:(n&&(d.x>u.x?n.start.copy(c.start):n.start.copy(s.start),d.y<u.y?n.end.copy(c.end):n.end.copy(s.end)),!0)}})(),o5.prototype.distanceToPoint=(function(){let e=new G;return function(t){return this.closestPointToPoint(t,e),t.distanceTo(e)}})(),o5.prototype.distanceToTriangle=(function(){let e=new G,t=new G,n=[`a`,`b`,`c`],r=new Ep,i=new Ep;return function(a,o=null,s=null){let c=o||s?r:null;if(this.intersectsTriangle(a,c,!0))return(o||s)&&(o&&c.getCenter(o),s&&c.getCenter(s)),0;let l=1/0;for(let t=0;t<3;t++){let r,i=n[t],c=a[i];this.closestPointToPoint(c,e),(r=c.distanceToSquared(e))<l&&(l=r,o&&o.copy(e),s&&s.copy(c));let u=this[i];a.closestPointToPoint(u,e),(r=u.distanceToSquared(e))<l&&(l=r,o&&o.copy(u),s&&s.copy(e))}for(let c=0;c<3;c++){let u=n[c],d=n[(c+1)%3];r.set(this[u],this[d]);for(let c=0;c<3;c++){let u=n[c],d=n[(c+1)%3];i.set(a[u],a[d]),e5(r,i,e,t);let f=e.distanceToSquared(t);f<l&&(l=f,o&&o.copy(e),s&&s.copy(t))}}return Math.sqrt(l)}})();var s5=class{constructor(e,t,n){this.isOrientedBox=!0,this.min=new G,this.max=new G,this.matrix=new q,this.invMatrix=new q,this.points=Array(8).fill().map(()=>new G),this.satAxes=[,,,].fill().map(()=>new G),this.satBounds=[,,,].fill().map(()=>new Tx),this.alignedSatBounds=[,,,].fill().map(()=>new Tx),this.needsUpdate=!1,e&&this.min.copy(e),t&&this.max.copy(t),n&&this.matrix.copy(n)}set(e,t,n){this.min.copy(e),this.max.copy(t),this.matrix.copy(n),this.needsUpdate=!0}copy(e){this.min.copy(e.min),this.max.copy(e.max),this.matrix.copy(e.matrix),this.needsUpdate=!0}};s5.prototype.update=function(){let e=this.matrix,t=this.min,n=this.max,r=this.points;for(let i=0;i<=1;i++)for(let a=0;a<=1;a++)for(let o=0;o<=1;o++){let s=r[+i|2*a|4*o];s.x=i?n.x:t.x,s.y=a?n.y:t.y,s.z=o?n.z:t.z,s.applyMatrix4(e)}let i=this.satBounds,a=this.satAxes,o=r[0];for(let e=0;e<3;e++){let t=a[e],n=i[e],s=r[1<<e];t.subVectors(o,s),n.setFromPoints(t,r)}let s=this.alignedSatBounds;s[0].setFromPointsField(r,`x`),s[1].setFromPointsField(r,`y`),s[2].setFromPointsField(r,`z`),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1},s5.prototype.intersectsBox=(function(){let e=new Tx;return function(t){this.needsUpdate&&this.update();let n=t.min,r=t.max,i=this.satBounds,a=this.satAxes,o=this.alignedSatBounds;if(e.min=n.x,e.max=r.x,o[0].isSeparated(e)||(e.min=n.y,e.max=r.y,o[1].isSeparated(e))||(e.min=n.z,e.max=r.z,o[2].isSeparated(e)))return!1;for(let n=0;n<3;n++){let r=a[n],o=i[n];if(e.setFromBox(r,t),o.isSeparated(e))return!1}return!0}})(),s5.prototype.intersectsTriangle=(function(){let e=new o5,t=[,,,],n=new Tx,r=new Tx,i=new G;return function(a){this.needsUpdate&&this.update(),a.isExtendedTriangle?a.needsUpdate&&a.update():(e.copy(a),e.update(),a=e);let o=this.satBounds,s=this.satAxes;t[0]=a.a,t[1]=a.b,t[2]=a.c;for(let e=0;e<3;e++){let r=o[e],i=s[e];if(n.setFromPoints(i,t),r.isSeparated(n))return!1}let c=a.satBounds,l=a.satAxes,u=this.points;for(let e=0;e<3;e++){let t=c[e],r=l[e];if(n.setFromPoints(r,u),t.isSeparated(n))return!1}for(let e=0;e<3;e++){let a=s[e];for(let e=0;e<4;e++){let o=l[e];if(i.crossVectors(a,o),n.setFromPoints(i,t),r.setFromPoints(i,u),n.isSeparated(r))return!1}}return!0}})(),s5.prototype.closestPointToPoint=function(e,t){return this.needsUpdate&&this.update(),t.copy(e).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),t},s5.prototype.distanceToPoint=(function(){let e=new G;return function(t){return this.closestPointToPoint(t,e),t.distanceTo(e)}})(),s5.prototype.distanceToBox=(function(){let e=[`x`,`y`,`z`],t=Array(12).fill().map(()=>new Ep),n=Array(12).fill().map(()=>new Ep),r=new G,i=new G;return function(a,o=0,s=null,c=null){if(this.needsUpdate&&this.update(),this.intersectsBox(a))return(s||c)&&(a.getCenter(i),this.closestPointToPoint(i,r),a.clampPoint(r,i),s&&s.copy(r),c&&c.copy(i)),0;let l=o*o,u=a.min,d=a.max,f=this.points,p=1/0;for(let e=0;e<8;e++){let t=f[e];i.copy(t).clamp(u,d);let n=t.distanceToSquared(i);if(n<p&&(p=n,s&&s.copy(t),c&&c.copy(i),n<l))return Math.sqrt(n)}let m=0;for(let r=0;r<3;r++)for(let i=0;i<=1;i++)for(let a=0;a<=1;a++){let o=(r+1)%3,s=(r+2)%3,c=i<<o|a<<s,l=1<<r|i<<o|a<<s,p=f[c],h=f[l];t[m].set(p,h);let g=e[r],_=e[o],v=e[s],y=n[m],b=y.start,x=y.end;b[g]=u[g],b[_]=i?u[_]:d[_],b[v]=a?u[v]:d[v],x[g]=d[g],x[_]=i?u[_]:d[_],x[v]=a?u[v]:d[v],m++}for(let e=0;e<=1;e++)for(let t=0;t<=1;t++)for(let n=0;n<=1;n++){i.x=e?d.x:u.x,i.y=t?d.y:u.y,i.z=n?d.z:u.z,this.closestPointToPoint(i,r);let a=i.distanceToSquared(r);if(a<p&&(p=a,s&&s.copy(r),c&&c.copy(i),a<l))return Math.sqrt(a)}for(let e=0;e<12;e++){let a=t[e];for(let e=0;e<12;e++){e5(a,n[e],r,i);let t=r.distanceToSquared(i);if(t<p&&(p=t,s&&s.copy(r),c&&c.copy(i),t<l))return Math.sqrt(t)}}return Math.sqrt(p)}})();var c5=new class extends S8{constructor(){super(()=>new o5)}},l5=new G,u5=new G;function d5(e,t,n={},r=0,i=1/0){let a=r*r,o=i*i,s=1/0,c=null;if(e.shapecast({boundsTraverseOrder:e=>(l5.copy(t).clamp(e.min,e.max),l5.distanceToSquared(t)),intersectsBounds:(e,t,n)=>n<s&&n<o,intersectsTriangle:(e,n)=>{e.closestPointToPoint(t,l5);let r=t.distanceToSquared(l5);return r<s&&(u5.copy(l5),s=r,c=n),r<a}}),s===1/0)return null;let l=Math.sqrt(s);return n.point?n.point.copy(u5):n.point=u5.clone(),n.distance=l,n.faceIndex=c,n}var f5=!0,p5=new G,m5=new G,h5=new G,g5=new _n,_5=new _n,v5=new _n,y5=new G,b5=new G,x5=new G,S5=new G;function C5(e,t,n,r,i,a,o,s){if((a===1?e.intersectTriangle(r,n,t,!0,i):e.intersectTriangle(t,n,r,a!==2,i))===null)return null;let c=e.origin.distanceTo(i);return c<o||c>s?null:{distance:c,point:i.clone()}}function w5(e,t,n,r,i,a,o,s,c,l,u){p5.fromBufferAttribute(t,a),m5.fromBufferAttribute(t,o),h5.fromBufferAttribute(t,s);let d=C5(e,p5,m5,h5,S5,c,l,u);if(d){if(r){g5.fromBufferAttribute(r,a),_5.fromBufferAttribute(r,o),v5.fromBufferAttribute(r,s),d.uv=new _n;let e=ca.getInterpolation(S5,p5,m5,h5,g5,_5,v5,d.uv);f5||(d.uv=e)}if(i){g5.fromBufferAttribute(i,a),_5.fromBufferAttribute(i,o),v5.fromBufferAttribute(i,s),d.uv1=new _n;let e=ca.getInterpolation(S5,p5,m5,h5,g5,_5,v5,d.uv1);f5||(d.uv1=e)}if(n){y5.fromBufferAttribute(n,a),b5.fromBufferAttribute(n,o),x5.fromBufferAttribute(n,s),d.normal=new G;let t=ca.getInterpolation(S5,p5,m5,h5,y5,b5,x5,d.normal);d.normal.dot(e.direction)>0&&d.normal.multiplyScalar(-1),f5||(d.normal=t)}let t={a,b:o,c:s,normal:new G,materialIndex:0};if(ca.getNormal(p5,m5,h5,t.normal),d.face=t,d.faceIndex=a,f5){let e=new G;ca.getBarycoord(S5,p5,m5,h5,e),d.barycoord=e}}return d}function T5(e){return e&&e.isMaterial?e.side:e}function E5(e,t,n,r,i,a,o){let s=r*3,c=s+0,l=s+1,u=s+2,{index:d,groups:f}=e;e.index&&(c=d.getX(c),l=d.getX(l),u=d.getX(u));let{position:p,normal:m,uv:h,uv1:g}=e.attributes;if(Array.isArray(t)){let e=r*3;for(let s=0,d=f.length;s<d;s++){let{start:d,count:_,materialIndex:v}=f[s];if(e>=d&&e<d+_){let e=T5(t[v]),s=w5(n,p,m,h,g,c,l,u,e,a,o);if(s){if(s.faceIndex=r,s.face.materialIndex=v,i)i.push(s);else return s}}}}else{let e=T5(t),s=w5(n,p,m,h,g,c,l,u,e,a,o);if(s){if(s.faceIndex=r,s.face.materialIndex=0,i)i.push(s);else return s}}return null}function e7(e,t,n,r){let i=e.a,a=e.b,o=e.c,s=t,c=t+1,l=t+2;n&&(s=n.getX(s),c=n.getX(c),l=n.getX(l)),i.x=r.getX(s),i.y=r.getY(s),i.z=r.getZ(s),a.x=r.getX(c),a.y=r.getY(c),a.z=r.getZ(c),o.x=r.getX(l),o.y=r.getY(l),o.z=r.getZ(l)}function t7(e,t,n,r,i,a,o){let{geometry:s,_indirectBuffer:c}=e,l=1/0,u=null;for(let e=r,c=r+i;e<c;e++){let r;(r=E5(s,t,n,e,null,a,o))&&r.distance<l&&(u=r,l=r.distance)}return u}function n7(e,t,n,r,i,a,o){let{geometry:s}=n,{index:c}=s,l=s.attributes.position;for(let n=e,s=t+e;n<s;n++){let e;if(e=n,e7(o,e*3,c,l),o.needsUpdate=!0,r(o,e,i,a))return!0}return!1}function r7(e,t=null){t&&Array.isArray(t)&&(t=new Set(t));let n=e.geometry,r=n.index?n.index.array:null,i=n.attributes.position,a,o,s,c,l=0,u=e._roots;for(let e=0,t=u.length;e<t;e++)a=u[e],o=new Uint32Array(a),s=new Uint16Array(a),c=new Float32Array(a),d(0,l),l+=a.byteLength;function d(e,n,a=!1){let l=e*2;if(Sb(l,s)){let t=Cb(e,o),n=wb(l,s),a=1/0,u=1/0,d=1/0,f=-1/0,p=-1/0,m=-1/0;for(let e=3*t,o=3*(t+n);e<o;e++){let t=r[e],n=i.getX(t),o=i.getY(t),s=i.getZ(t);n<a&&(a=n),n>f&&(f=n),o<u&&(u=o),o>p&&(p=o),s<d&&(d=s),s>m&&(m=s)}return c[e+0]!==a||c[e+1]!==u||c[e+2]!==d||c[e+3]!==f||c[e+4]!==p||c[e+5]!==m?(c[e+0]=a,c[e+1]=u,c[e+2]=d,c[e+3]=f,c[e+4]=p,c[e+5]=m,!0):!1}{let r=Tb(e),i=Eb(e,o),s=a,l=!1,u=!1;if(t){if(!s){let e=r/8+n/32,a=i/8+n/32;l=t.has(e),u=t.has(a),s=!l&&!u}}else l=!0,u=!0;let f=s||l,p=s||u,m=!1;f&&(m=d(r,n,s));let h=!1;p&&(h=d(i,n,s));let g=m||h;if(g)for(let t=0;t<3;t++){let n=r+t,a=i+t,o=c[n],s=c[n+3],l=c[a],u=c[a+3];c[e+t]=o<l?o:l,c[e+t+3]=s>u?s:u}return g}}}function i7(e,t,n,r,i){let a,o,s,c,l,u,d=1/n.direction.x,f=1/n.direction.y,p=1/n.direction.z,m=n.origin.x,h=n.origin.y,g=n.origin.z,_=t[e],v=t[e+3],y=t[e+1],b=t[e+3+1],x=t[e+2],S=t[e+3+2];return d>=0?(a=(_-m)*d,o=(v-m)*d):(a=(v-m)*d,o=(_-m)*d),f>=0?(s=(y-h)*f,c=(b-h)*f):(s=(b-h)*f,c=(y-h)*f),a>c||s>o||((s>a||isNaN(a))&&(a=s),(c<o||isNaN(o))&&(o=c),p>=0?(l=(x-g)*p,u=(S-g)*p):(l=(S-g)*p,u=(x-g)*p),a>u||l>o)?!1:((l>a||a!==a)&&(a=l),(u<o||o!==o)&&(o=u),a<=i&&o>=r)}function a7(e,t,n,r,i,a,o){let{geometry:s,_indirectBuffer:c}=e,l=1/0,u=null;for(let e=r,d=r+i;e<d;e++){let r;(r=E5(s,t,n,c?c[e]:e,null,a,o))&&r.distance<l&&(u=r,l=r.distance)}return u}function o7(e,t,n,r,i,a,o){let{geometry:s}=n,{index:c}=s,l=s.attributes.position;for(let s=e,u=t+e;s<u;s++){let e;if(e=n.resolveTriangleIndex(s),e7(o,e*3,c,l),o.needsUpdate=!0,r(o,e,i,a))return!0}return!1}function s7(e,t,n,r,i,a,o){C8.setBuffer(e._roots[t]),i7(0,C8.float32Array,r,a,o)&&c7(0,e,n,r,i,a,o),C8.clearBuffer()}function c7(e,t,n,r,i,a,o){let{float32Array:s,uint16Array:c,uint32Array:l}=C8,u=e*2;if(Sb(u,c))(function(e,t,n,r,i,a,o,s){let{geometry:c,_indirectBuffer:l}=e;for(let e=r,l=r+i;e<l;e++)E5(c,t,n,e,a,o,s)})(t,n,r,Cb(e,l),wb(u,c),i,a,o);else{let c=Tb(e);i7(c,s,r,a,o)&&c7(c,t,n,r,i,a,o);let u=Eb(e,l);i7(u,s,r,a,o)&&c7(u,t,n,r,i,a,o)}}var l7=[`x`,`y`,`z`];function u7(e,t,n,r,i,a){C8.setBuffer(e._roots[t]);let o=null;return i7(0,C8.float32Array,r,i,a)&&(o=d7(0,e,n,r,i,a)),C8.clearBuffer(),o}function d7(e,t,n,r,i,a){let{float32Array:o,uint16Array:s,uint32Array:c}=C8,l=e*2;if(Sb(l,s))return t7(t,n,r,Cb(e,c),wb(l,s),i,a);{let s=e8(e,c),l=l7[s],u=r.direction[l]>=0,d,f;u?(d=Tb(e),f=Eb(e,c)):(d=Eb(e,c),f=Tb(e));let p=i7(d,o,r,i,a)?d7(d,t,n,r,i,a):null;if(p){let e=p.point[l];if(u?e<=o[f+s]:e>=o[f+s+3])return p}let m=i7(f,o,r,i,a)?d7(f,t,n,r,i,a):null;return p&&m?p.distance<=m.distance?p:m:p||m||null}}var f7=new la,p7=new o5,m7=new o5,h7=new q,g7=new s5,_7=new s5;function v7(e,t,n,r){C8.setBuffer(e._roots[t]);let i=y7(0,e,n,r);return C8.clearBuffer(),i}function y7(e,t,n,r,i=null){let{float32Array:a,uint16Array:o,uint32Array:s}=C8,c=e*2;if(i===null&&(n.boundingBox||n.computeBoundingBox(),g7.set(n.boundingBox.min,n.boundingBox.max,r),i=g7),Sb(c,o)){let i=t.geometry,l=i.index,u=i.attributes.position,d=n.index,f=n.attributes.position,p=Cb(e,s),m=wb(c,o);if(h7.copy(r).invert(),n.boundsTree)return vb(t8(e),a,_7),_7.matrix.copy(h7),_7.needsUpdate=!0,n.boundsTree.shapecast({intersectsBounds:e=>_7.intersectsBox(e),intersectsTriangle:e=>{e.a.applyMatrix4(r),e.b.applyMatrix4(r),e.c.applyMatrix4(r),e.needsUpdate=!0;for(let t=p*3,n=(m+p)*3;t<n;t+=3)if(e7(m7,t,l,u),m7.needsUpdate=!0,e.intersectsTriangle(m7))return!0;return!1}});{let e=yx(n);for(let t=p*3,n=(m+p)*3;t<n;t+=3){e7(p7,t,l,u),p7.a.applyMatrix4(h7),p7.b.applyMatrix4(h7),p7.c.applyMatrix4(h7),p7.needsUpdate=!0;for(let t=0,n=e*3;t<n;t+=3)if(e7(m7,t,d,f),m7.needsUpdate=!0,p7.intersectsTriangle(m7))return!0}}}else{let o=Tb(e),c=Eb(e,s);return vb(t8(o),a,f7),!!(i.intersectsBox(f7)&&y7(o,t,n,r,i)||(vb(t8(c),a,f7),i.intersectsBox(f7)&&y7(c,t,n,r,i)))}}var b7=new q,x7=new s5,S7=new s5,C7=new G,w7=new G,T7=new G,E7=new G;function e9(e,t,n,r={},i={},a=0,o=1/0){t.boundingBox||t.computeBoundingBox(),x7.set(t.boundingBox.min,t.boundingBox.max,n),x7.needsUpdate=!0;let s=e.geometry,c=s.attributes.position,l=s.index,u=t.attributes.position,d=t.index,f=c5.getPrimitive(),p=c5.getPrimitive(),m=C7,h=w7,g=null,_=null;i&&(g=T7,_=E7);let v=1/0,y=null,b=null;return b7.copy(n).invert(),S7.matrix.copy(b7),e.shapecast({boundsTraverseOrder:e=>x7.distanceToBox(e),intersectsBounds:(e,t,n)=>n<v&&n<o&&(t&&(S7.min.copy(e.min),S7.max.copy(e.max),S7.needsUpdate=!0),!0),intersectsRange:(e,r)=>{if(t.boundsTree)return t.boundsTree.shapecast({boundsTraverseOrder:e=>S7.distanceToBox(e),intersectsBounds:(e,t,n)=>n<v&&n<o,intersectsRange:(t,i)=>{for(let o=t,s=t+i;o<s;o++){e7(p,3*o,d,u),p.a.applyMatrix4(n),p.b.applyMatrix4(n),p.c.applyMatrix4(n),p.needsUpdate=!0;for(let t=e,n=e+r;t<n;t++){e7(f,3*t,l,c),f.needsUpdate=!0;let e=f.distanceToTriangle(p,m,g);if(e<v&&(h.copy(m),_&&_.copy(g),v=e,y=t,b=o),e<a)return!0}}}});{let i=yx(t);for(let t=0,o=i;t<o;t++){e7(p,3*t,d,u),p.a.applyMatrix4(n),p.b.applyMatrix4(n),p.c.applyMatrix4(n),p.needsUpdate=!0;for(let n=e,i=e+r;n<i;n++){e7(f,3*n,l,c),f.needsUpdate=!0;let e=f.distanceToTriangle(p,m,g);if(e<v&&(h.copy(m),_&&_.copy(g),v=e,y=n,b=t),e<a)return!0}}}}}),c5.releasePrimitive(f),c5.releasePrimitive(p),v===1/0?null:(r.point?r.point.copy(h):r.point=h.clone(),r.distance=v,r.faceIndex=y,i&&(i.point?i.point.copy(_):i.point=_.clone(),i.point.applyMatrix4(b7),h.applyMatrix4(b7),i.distance=h.sub(i.point).length(),i.faceIndex=b),r)}function t9(e,t=null){t&&Array.isArray(t)&&(t=new Set(t));let n=e.geometry,r=n.index?n.index.array:null,i=n.attributes.position,a,o,s,c,l=0,u=e._roots;for(let e=0,t=u.length;e<t;e++)a=u[e],o=new Uint32Array(a),s=new Uint16Array(a),c=new Float32Array(a),d(0,l),l+=a.byteLength;function d(n,a,l=!1){let u=n*2;if(Sb(u,s)){let t=Cb(n,o),a=wb(u,s),l=1/0,d=1/0,f=1/0,p=-1/0,m=-1/0,h=-1/0;for(let n=t,o=t+a;n<o;n++){let t=3*e.resolveTriangleIndex(n);for(let e=0;e<3;e++){let n=t+e;n=r?r[n]:n;let a=i.getX(n),o=i.getY(n),s=i.getZ(n);a<l&&(l=a),a>p&&(p=a),o<d&&(d=o),o>m&&(m=o),s<f&&(f=s),s>h&&(h=s)}}return c[n+0]!==l||c[n+1]!==d||c[n+2]!==f||c[n+3]!==p||c[n+4]!==m||c[n+5]!==h?(c[n+0]=l,c[n+1]=d,c[n+2]=f,c[n+3]=p,c[n+4]=m,c[n+5]=h,!0):!1}{let e=Tb(n),r=Eb(n,o),i=l,s=!1,u=!1;if(t){if(!i){let n=e/8+a/32,o=r/8+a/32;s=t.has(n),u=t.has(o),i=!s&&!u}}else s=!0,u=!0;let f=i||s,p=i||u,m=!1;f&&(m=d(e,a,i));let h=!1;p&&(h=d(r,a,i));let g=m||h;if(g)for(let t=0;t<3;t++){let i=e+t,a=r+t,o=c[i],s=c[i+3],l=c[a],u=c[a+3];c[n+t]=o<l?o:l,c[n+t+3]=s>u?s:u}return g}}}function n9(e,t,n,r,i,a,o){C8.setBuffer(e._roots[t]),i7(0,C8.float32Array,r,a,o)&&r9(0,e,n,r,i,a,o),C8.clearBuffer()}function r9(e,t,n,r,i,a,o){let{float32Array:s,uint16Array:c,uint32Array:l}=C8,u=e*2;if(Sb(u,c))(function(e,t,n,r,i,a,o,s){let{geometry:c,_indirectBuffer:l}=e;for(let e=r,u=r+i;e<u;e++)E5(c,t,n,l?l[e]:e,a,o,s)})(t,n,r,Cb(e,l),wb(u,c),i,a,o);else{let c=Tb(e);i7(c,s,r,a,o)&&r9(c,t,n,r,i,a,o);let u=Eb(e,l);i7(u,s,r,a,o)&&r9(u,t,n,r,i,a,o)}}var i9=[`x`,`y`,`z`];function a9(e,t,n,r,i,a){C8.setBuffer(e._roots[t]);let o=null;return i7(0,C8.float32Array,r,i,a)&&(o=o9(0,e,n,r,i,a)),C8.clearBuffer(),o}function o9(e,t,n,r,i,a){let{float32Array:o,uint16Array:s,uint32Array:c}=C8,l=e*2;if(Sb(l,s))return a7(t,n,r,Cb(e,c),wb(l,s),i,a);{let s=e8(e,c),l=i9[s],u=r.direction[l]>=0,d,f;u?(d=Tb(e),f=Eb(e,c)):(d=Eb(e,c),f=Tb(e));let p=i7(d,o,r,i,a)?o9(d,t,n,r,i,a):null;if(p){let e=p.point[l];if(u?e<=o[f+s]:e>=o[f+s+3])return p}let m=i7(f,o,r,i,a)?o9(f,t,n,r,i,a):null;return p&&m?p.distance<=m.distance?p:m:p||m||null}}var s9=new la,c9=new o5,l9=new o5,u9=new q,d9=new s5,f9=new s5;function p9(e,t,n,r){C8.setBuffer(e._roots[t]);let i=m9(0,e,n,r);return C8.clearBuffer(),i}function m9(e,t,n,r,i=null){let{float32Array:a,uint16Array:o,uint32Array:s}=C8,c=e*2;if(i===null&&(n.boundingBox||n.computeBoundingBox(),d9.set(n.boundingBox.min,n.boundingBox.max,r),i=d9),Sb(c,o)){let i=t.geometry,l=i.index,u=i.attributes.position,d=n.index,f=n.attributes.position,p=Cb(e,s),m=wb(c,o);if(u9.copy(r).invert(),n.boundsTree)return vb(t8(e),a,f9),f9.matrix.copy(u9),f9.needsUpdate=!0,n.boundsTree.shapecast({intersectsBounds:e=>f9.intersectsBox(e),intersectsTriangle:e=>{e.a.applyMatrix4(r),e.b.applyMatrix4(r),e.c.applyMatrix4(r),e.needsUpdate=!0;for(let n=p,r=m+p;n<r;n++)if(e7(l9,3*t.resolveTriangleIndex(n),l,u),l9.needsUpdate=!0,e.intersectsTriangle(l9))return!0;return!1}});{let e=yx(n);for(let n=p,r=m+p;n<r;n++){e7(c9,3*t.resolveTriangleIndex(n),l,u),c9.a.applyMatrix4(u9),c9.b.applyMatrix4(u9),c9.c.applyMatrix4(u9),c9.needsUpdate=!0;for(let t=0,n=e*3;t<n;t+=3)if(e7(l9,t,d,f),l9.needsUpdate=!0,c9.intersectsTriangle(l9))return!0}}}else{let o=Tb(e),c=Eb(e,s);return vb(t8(o),a,s9),!!(i.intersectsBox(s9)&&m9(o,t,n,r,i)||(vb(t8(c),a,s9),i.intersectsBox(s9)&&m9(c,t,n,r,i)))}}var h9=new q,g9=new s5,_9=new s5,v9=new G,y9=new G,b9=new G,x9=new G;function S9(e,t,n,r={},i={},a=0,o=1/0){t.boundingBox||t.computeBoundingBox(),g9.set(t.boundingBox.min,t.boundingBox.max,n),g9.needsUpdate=!0;let s=e.geometry,c=s.attributes.position,l=s.index,u=t.attributes.position,d=t.index,f=c5.getPrimitive(),p=c5.getPrimitive(),m=v9,h=y9,g=null,_=null;i&&(g=b9,_=x9);let v=1/0,y=null,b=null;return h9.copy(n).invert(),_9.matrix.copy(h9),e.shapecast({boundsTraverseOrder:e=>g9.distanceToBox(e),intersectsBounds:(e,t,n)=>n<v&&n<o&&(t&&(_9.min.copy(e.min),_9.max.copy(e.max),_9.needsUpdate=!0),!0),intersectsRange:(r,i)=>{if(t.boundsTree){let s=t.boundsTree;return s.shapecast({boundsTraverseOrder:e=>_9.distanceToBox(e),intersectsBounds:(e,t,n)=>n<v&&n<o,intersectsRange:(t,o)=>{for(let x=t,S=t+o;x<S;x++){let t=s.resolveTriangleIndex(x);e7(p,3*t,d,u),p.a.applyMatrix4(n),p.b.applyMatrix4(n),p.c.applyMatrix4(n),p.needsUpdate=!0;for(let t=r,n=r+i;t<n;t++){let n=e.resolveTriangleIndex(t);e7(f,3*n,l,c),f.needsUpdate=!0;let r=f.distanceToTriangle(p,m,g);if(r<v&&(h.copy(m),_&&_.copy(g),v=r,y=t,b=x),r<a)return!0}}}})}{let o=yx(t);for(let t=0,s=o;t<s;t++){e7(p,3*t,d,u),p.a.applyMatrix4(n),p.b.applyMatrix4(n),p.c.applyMatrix4(n),p.needsUpdate=!0;for(let n=r,o=r+i;n<o;n++){let r=e.resolveTriangleIndex(n);e7(f,3*r,l,c),f.needsUpdate=!0;let i=f.distanceToTriangle(p,m,g);if(i<v&&(h.copy(m),_&&_.copy(g),v=i,y=n,b=t),i<a)return!0}}}}}),c5.releasePrimitive(f),c5.releasePrimitive(p),v===1/0?null:(r.point?r.point.copy(h):r.point=h.clone(),r.distance=v,r.faceIndex=y,i&&(i.point?i.point.copy(_):i.point=_.clone(),i.point.applyMatrix4(h9),h.applyMatrix4(h9),i.distance=h.sub(i.point).length(),i.faceIndex=b),r)}function C9(e,t,n){return e===null?null:(e.point.applyMatrix4(t.matrixWorld),e.distance=e.point.distanceTo(n.ray.origin),e.object=t,e)}var w9=new s5,T9=new cs,E9=new G,eS=new q,tS=new G,nS=[`getX`,`getY`,`getZ`],rS=class e extends wx{static serialize(e,t={}){t={cloneBuffers:!0,...t};let n=e.geometry,r=e._roots,i=e._indirectBuffer,a=n.getIndex(),o={version:1,roots:null,index:null,indirectBuffer:null};return t.cloneBuffers?(o.roots=r.map(e=>e.slice()),o.index=a?a.array.slice():null,o.indirectBuffer=i?i.slice():null):(o.roots=r,o.index=a?a.array:null,o.indirectBuffer=i),o}static deserialize(t,n,r={}){r={setIndex:!0,indirect:!!t.indirectBuffer,...r};let{index:i,roots:a,indirectBuffer:o}=t;t.version||(console.warn(`MeshBVH.deserialize: Serialization format has been changed and will be fixed up. It is recommended to regenerate any stored serialized data.`),function(e){for(let t=0;t<e.length;t++){let n=e[t],r=new Uint32Array(n),i=new Uint16Array(n);for(let e=0,t=n.byteLength/32;e<t;e++){let t=8*e;Sb(2*t,i)||(r[t+6]=r[t+6]/8-e)}}}(a));let s=new e(n,{...r,[gb]:!0});if(s._roots=a,s._indirectBuffer=o||null,r.setIndex){let e=n.getIndex();if(e===null){let e=new io(t.index,1,!1);n.setIndex(e)}else e.array!==i&&(e.array.set(i),e.needsUpdate=!0)}return s}get primitiveStride(){return 3}get resolveTriangleIndex(){return this.resolvePrimitiveIndex}shiftTriangleOffsets(e){return super.shiftPrimitiveOffsets(e)}writePrimitiveBounds(e,t,n){let r=this.geometry,i=this._indirectBuffer,a=r.attributes.position,o=r.index?r.index.array:null,s=(i?i[e]:e)*3,c=s+0,l=s+1,u=s+2;o&&(c=o[c],l=o[l],u=o[u]);for(let e=0;e<3;e++){let r=a[nS[e]](c),i=a[nS[e]](l),o=a[nS[e]](u),s=r;i<s&&(s=i),o<s&&(s=o);let d=r;i>d&&(d=i),o>d&&(d=o),t[n+e]=s,t[n+e+3]=d}return t}computePrimitiveBounds(e,t,n){let r=this.geometry,i=this._indirectBuffer,a=r.attributes.position,o=r.index?r.index.array:null,s=a.normalized;if(e<0||t+e-n.offset>n.length/6)throw Error(`MeshBVH: compute triangle bounds range is invalid.`);let c=a.array,l=a.offset||0,u=3;a.isInterleavedBufferAttribute&&(u=a.data.stride);let d=[`getX`,`getY`,`getZ`],f=n.offset;for(let r=e,p=e+t;r<p;r++){let e=(i?i[r]:r)*3,t=(r-f)*6,p=e+0,m=e+1,h=e+2;o&&(p=o[p],m=o[m],h=o[h]),s||(p=p*u+l,m=m*u+l,h=h*u+l);for(let e=0;e<3;e++){let r,i,o;s?(r=a[d[e]](p),i=a[d[e]](m),o=a[d[e]](h)):(r=c[p+e],i=c[m+e],o=c[h+e]);let l=r;i<l&&(l=i),o<l&&(l=o);let u=r;i>u&&(u=i),o>u&&(u=o);let f=(u-l)/2,g=e*2;n[t+g+0]=l+f,n[t+g+1]=f+(Math.abs(l)+f)*hb}}return n}raycastObject3D(e,t,n=[]){let{material:r}=e;if(r===void 0)return;eS.copy(e.matrixWorld).invert(),T9.copy(t.ray).applyMatrix4(eS),tS.setFromMatrixScale(e.matrixWorld),E9.copy(T9.direction).multiply(tS);let i=E9.length(),a=t.near/i,o=t.far/i;if(t.firstHitOnly===!0){let i=this.raycastFirst(T9,r,a,o);(i=C9(i,e,t))&&n.push(i)}else{let i=this.raycast(T9,r,a,o);for(let r=0,a=i.length;r<a;r++){let a=C9(i[r],e,t);a&&n.push(a)}}return n}refit(e=null){return(this.indirect?t9:r7)(this,e)}raycast(e,t=0,n=0,r=1/0){let i=this._roots,a=[],o=this.indirect?n9:s7;for(let s=0,c=i.length;s<c;s++)o(this,s,t,e,a,n,r);return a}raycastFirst(e,t=0,n=0,r=1/0){let i=this._roots,a=null,o=this.indirect?a9:u7;for(let s=0,c=i.length;s<c;s++){let i=o(this,s,t,e,n,r);i!=null&&(a==null||i.distance<a.distance)&&(a=i)}return a}intersectsGeometry(e,t){let n=!1,r=this._roots,i=this.indirect?p9:v7;for(let a=0,o=r.length;a<o&&!(n=i(this,a,e,t));a++);return n}shapecast(e){let t=c5.getPrimitive(),n=super.shapecast({...e,intersectsPrimitive:e.intersectsTriangle,scratchPrimitive:t,iterate:this.indirect?o7:n7});return c5.releasePrimitive(t),n}bvhcast(t,n,r){let{intersectsRanges:i,intersectsTriangles:a}=r,o=c5.getPrimitive(),s=this.geometry.index,c=this.geometry.attributes.position,l=c5.getPrimitive(),u=t.geometry.index,d=t.geometry.attributes.position;if(a){if(!(t instanceof e))throw Error(`MeshBVH: "intersectsTriangles" callback can only be used with another MeshBVH.`);let r=(e,r,i,f,p,m,h,g)=>{for(let _=i,v=i+f;_<v;_++){let i=t.resolveTriangleIndex(_);e7(l,i*3,u,d),l.a.applyMatrix4(n),l.b.applyMatrix4(n),l.c.applyMatrix4(n),l.needsUpdate=!0;for(let t=e,n=e+r;t<n;t++){let e=this.resolveTriangleIndex(t);if(e7(o,e*3,s,c),o.needsUpdate=!0,a(o,l,e,i,p,m,h,g))return!0}}return!1};if(i){let e=i;i=function(t,n,i,a,o,s,c,l){return e(t,n,i,a,o,s,c,l)?!0:r(t,n,i,a,o,s,c,l)}}else i=r}return super.bvhcast(t,n,{intersectsRanges:i})}intersectsBox(e,t){return w9.set(e.min,e.max,t),w9.needsUpdate=!0,this.shapecast({intersectsBounds:e=>w9.intersectsBox(e),intersectsTriangle:e=>w9.intersectsTriangle(e)})}intersectsSphere(e){return this.shapecast({intersectsBounds:t=>e.intersectsBox(t),intersectsTriangle:t=>t.intersectsSphere(e)})}closestPointToGeometry(e,t,n={},r={},i=0,a=1/0){return(this.indirect?S9:e9)(this,e,t,n,r,i,a)}closestPointToPoint(e,t={},n=0,r=1/0){return d5(this,e,t,n,r)}};function iS(e,t=[]){let n=new Set([`stone`,`wood`,`soil`,`red`,`bark`,`kaede`,`metal`,`Banner`]),r=e.children.filter(e=>e instanceof xs&&n.has(e.name)&&e.geometry.index!==null).concat(t),i=new Float32Array(r.reduce((e,t)=>e+3*t.geometry.attributes.position.count,0)),a=new Uint32Array(r.reduce((e,t)=>e+t.geometry.index.count,0)),o=0,s=0;for(let e of r){let t=e.geometry.attributes.position,n=e.geometry.index.array,r=o;for(let e=0;e<t.count;e++)i[o*3]=t.getX(e),i[o*3+1]=t.getY(e),i[o*3+2]=t.getZ(e),++o;for(let e=0;e<n.length;e+=3){let t=r+n[e],o=r+n[e+1],c=r+n[e+2],l=i[t*3],u=i[t*3+1],d=i[t*3+2];u>8&&i[o*3+1]>8&&i[c*3+1]>8||Math.abs(l)>17||d>24||d<-28||(a[s++]=t,a[s++]=o,a[s++]=c)}}let c=new bo;c.setAttribute(`position`,new io(i,3)),c.setIndex(new io(a.slice(0,s),1));let l=new rS(c),u=new cs,d=$(),f=[[0,0],[-1,-1],[-1,1],[1,-1],[1,1]];return{boom:function(e,t,n,r,i,a){let o=u.direction.subVectors(t,e).length();u.direction.normalize();let s=o;for(let[t,o]of f){d.copy(n).multiplyScalar(i*t).addScaledVector(r,a*o),u.origin.copy(e).add(d);let c=l.raycastFirst(u,2,0,s+.085);c&&(s=Math.min(s,Math.max(.04,c.distance-.085)))}return s},ground:function(e,t,n=ry(e,t),r=.27,i){u.origin.set(e,n+r,t),u.direction.set(0,-1,0);let a=l.raycastFirst(u,2,0,r*2+.12);return i&&a?.face&&(i.copy(a.face.normal),i.y<0&&i.negate()),a?.point.y}}}function aS(e,t,n,r,i){let a=1-i;return a*a*a*e+3*a*a*i*t+3*a*i*i*n+i*i*i*r}function oS(e){let t=1-Z(.57,1.66,e),n=48.55+7*t,r=.075-.029*t,i=16.137+.05*t-.066*Z(1.602,1.79,e)-.192*Z(1.8,2.37,e)-.298*Z(2.39,3.09,e),a=2*Math.tan(n*Math.PI/360)*e/Math.cos(r),o=.302+.23*t,s=.643+.133*t-.037*Z(1.84,2.43,e),c=Math.atan((s-.5)*a),l=c-Math.atan((o-.5)*a),u=-4.98,d=1.08;for(let e=0;e<18;e++){let e=(u+d)*.5;Math.atan2(1.25-e,i-3.15)-Math.atan2(bv.right-e,i-bv.depth)<l?u=e:d=e}return{x:u,y:1.894,z:i,yaw:Math.atan2(1.25-u,i-3.15)-c,pitch:r,fov:n}}function sS(e,t,n){let r=$(),i=$(),a=$(),o=$(),s=$(),c=$(),l=ry(Cv.x,Cv.z),u=oS(e.aspect),d=e.aspect,f=5,p=0,m=1,h=-1,g=-1,_=0,v=-1,y=t.x,b=t.z,x=0,S=0;return(C,w,T)=>{let E=t,D=E.time,O=Math.max(0,D-h),k=h<0||O>.26||Math.hypot(E.x-y,E.z-b)>.85;h=D,y=E.x,b=E.z,!C&&g<0&&(g=D),C&&(g=v=-1),!C&&E.aimed&&v<0&&(v=D);let A=v<0?0:D-v;e.aspect!==d&&(u=oS(d=e.aspect));let j=u;m=C?1:T?0:(1-Z(0,2.18,D-g))*(1-Z(0,.692,A));let M=E.nearby();_=X(_,+!!M,k?1:1-Math.exp(-O*4.1)),p=X(p,E.speed,k?1:1-Math.exp(-O*4));let N=Z(1.8,3.95,p),P=w?Math.min(1.32,p*.5)*(1-E.focus)*(1-m):0,F=Math.PI*E.phase,I=.014*Math.sin(F)*P,ee=.012*Math.sin(2*F+.65)*P,L=1-Z(.55,1.43,e.aspect),te=X(54.5+N*4.7+L*14.4-E.focus*12.8,j.fov,m);Math.abs(e.fov-te)>1e-4&&(e.fov=te,e.updateProjectionMatrix()),E.fov=e.fov*Math.PI/180,E.aspect=e.aspect;let ne=0;if(M){let{x:e,z:t}=o6[M],n=Math.atan2(e-E.x,E.z-t),r=Math.atan2(Math.sin(n-E.yaw),Math.cos(n-E.yaw)),i=M===`rest`?.59:M===`incense`?.421:.354,a=Math.min(i,Math.max(0,i-Math.max(0,r)));ne=M===`basin`&&E.performing?0:-a*(1-Z(.12,.86,Math.abs(r)))*(1-E.focus*.44)}x=X(x,ne,k?1:1-Math.exp(-O*3.25));let re=E.yaw+x,R=E.pitch,ie=Math.cos(re),z=Math.sin(re),ae=Math.cos(R),oe=Math.sin(R);s.set(z*ae,oe,-ie*ae),i.set(ie,0,z),a.crossVectors(i,s),S=X(S,M===`basin`?-.053:M===`incense`?.078:M?.14:0,k?1:1-Math.exp(-O*4.1));let se=1.58+.045*E.focus-.08*N-S,ce=2.05+.42*N-.54*E.focus-.18*_,le=(.597+.097*_-.094*E.focus)*X(1,.51,L)*Math.min(1,e.aspect*1.67);r.set(E.x,E.y+se+ee,E.z),o.copy(r).addScaledVector(i,le+I).addScaledVector(s,-ce);let ue=e.near*Math.tan(E.fov*.5),de=n.boom(r,o,i,a,.056+ue*e.aspect,.063+ue);if(f=de<f||k?de:X(f,de,1-Math.exp(-O*5.7)),c.subVectors(o,r).setLength(f),e.position.copy(r).add(c),e.rotation.set(R,-re,I*.146,`YXZ`),m>0){let t=1-m,n=E.x-Cv.x,r=E.y-l,i=E.z-Cv.z;e.position.set(aS(j.x+n,j.x+.51+n,-.189+n,e.position.x,t),aS(j.y+r,1.733+r,1.843+r,e.position.y,t),aS(j.z+i,15.469+i,14.499+i,e.position.z,t));let a=aS(j.yaw,j.yaw+.042,.147,Cv.yaw,t),o=Z(-.021,.186,A)*(v<0?0:1),s=aS(j.pitch,.097,.019,R,t)+(R-Cv.pitch)*o*(1-t*t*t);return e.rotation.set(s,-a-(re-Cv.yaw)*X(Z(.33,1,t),1,o),0,`YXZ`),Z(.435,.82,Math.hypot(e.position.x-E.x,e.position.z-E.z))}return Z(.36,.87,f)}}function cS(e){let t=e.use(`soil`),n=(e,t,n)=>Array.from({length:e+1},(r,i)=>{let a=2*i/e-1;return t+a*n+a**9*13}),r=n(230,2,16.2),i=n(306,-3,22.5),a=$(),o=$();for(let e=0;e<i.length-1;e+=52)for(let n=0;n<r.length-1;n+=58){let s=Math.min(59,r.length-n),c=Math.min(53,i.length-e);t.reserve(s*c);for(let l=0;l<c;l++)for(let c=0;c<s;c++){let u=r[n+c],d=i[e+l],f=ny(u,d),p=.081;a.set(u,f,d),o.set(ny(u-p,d)-ny(u+p,d),p*2,ny(u,d-p)-ny(u,d+p)).normalize();let m=ty(u,d),h=fv(u*.78,d*.78),g=Z(-.74,1.45,m+.81*h),_=.46+.54*Z(-.17,.4,f),v=(1+.23*h+.19*fv(u*2.25,d*2.25))*_,y=t.add(a,o,u*.43+d*.13,d*.43-u*.13,v,0,g*.85+.08,.59);c&&l&&t.face(y-s-1,y-1,y,y-s)}t.flush()}}var lS=(e,t)=>Math.sign(e)*Math.abs(e)**+t;function uS(e,t,n,r,i,a,o,s,c=.65,l=1,u){let d=t(0,ov),f=Math.cos(d),p=Math.sin(d),m=t(.48,.94),h=t(-.31,.31),g=l===0?4:l===1?7:11,_=l===0?7:l===1?11:17,v=t(1,300),y=t(-.24,.24),b=[],x=(u??e.use(`stone`)).paint(t()<.58?0xbebbb7:0xc4c9c6,t(.54,1.12),c,.78),S=x.reserve((g+1)*_);for(let e=0;e<=g;e++){let t=(e/g-.5)*av,c=lS(Math.cos(t),m);for(let e=0;e<_;e++){let l=e/_*ov,u=c*lS(Math.cos(l),m),d=c*lS(Math.sin(l),m),g=lS(Math.sin(t),m),x=1+.16*fv(v+u*1.8+d,g*2.2-d*1.4)+.073*fv(v+d*5+g*2,u*5.5+g),S=(u*x+g*h)*a,C=d*x*s;b.push($(n+f*S+p*C,r+(g*x+y*u)*o,i+f*C-p*S))}}let C=$(),w=$();for(let e=0;e<=g;e++)for(let t=0;t<_;t++){let n=e*_+t,i=b[n];!e||e===g?C.set(0,e?1:-1,0):C.subVectors(b[n+_],b[n-_]).cross(w.subVectors(b[e*_+(t+1)%_],b[e*_+(t+_-1)%_])).normalize();let a=sv((i.y-r)/o);if(x.add(i,C,0,0,.57+.43*Z(.13,.68,e/g),0,c*(.22+.87*a)+.14*fv(i.x*2,i.z*2)),e){let r=S+e*_+(t+1)%_;e>1&&x.tri(S+n-_,S+n,r-_),e<g&&x.tri(S+n,r,r-_)}}if(u&&g===4){let e=[],t=S+2*_;for(let n=0;n<_;n++){let r=t+n,i=t+(n+1)%_;e.push(r,i,S,r,S+g*_,i)}u.reduce((g-1)*_*2,...e)}}function dS(e,t,n,r,i,a,o,s,c=.21,l=0,u=0,d=.86,f=1){let p=a/2,m=s/2,h=Math.cos(l),g=Math.sin(l),_=(e,t)=>[e,t],v=Math.min(p,m)*d,y=[_(-p+v*t(.23,.85),-m),_(p-v*t(.25,.71),-m),_(p,-m+v*t(.2,.72)),_(p,m-v*t(.2,.79)),_(p-v*t(.2,.78),m),_(-p+v*t(.23,.86),m),_(-p,m-v*t(.2,.77)),_(-p,-m+v*t(.3,.8))],b=Math.min(p*.19,m*.21,o*.24)*t(.58,1.22),x=e.use(`stone`,0xcbd1d1,f*t(.71,1.19),c,.94),S=x.reserve(25),C=$(),w=$();for(let[e,[a,s]]of y.entries()){let c=a*h+s*g+t(-.02,.02)*d,l=s*h-a*g+t(-.024,.024)*d,f=r+l*u+t(-.009,.009)*d,_=c/p,v=l/m,y=Number(Math.abs(a)===p)*Math.sign(a),T=Number(Math.abs(s)===m)*Math.sign(s);w.set(y*h+T*g,.18,T*h-y*g).normalize(),x.add(C.set(n+c*.98,f-o,i+l*.98),w,a,s,.52),w.y=.41,x.add(C.set(n+c,f-b,i+l),w.normalize(),a,s,.89),w.set(_*.139,1,v*.139).normalize(),x.add(C.set(n+c*(1-b/p),f,i+l*(1-b/m)),w,a,s);let E=S+e*3,D=S+(e+1)%8*3;x.face(E,E+1,D+1,D),x.face(E+1,E+2,D+2,D+1),x.tri(E+2,S+24,D+2)}x.add(C.set(n,r+.003,i),iy,0,0,1,0,c*.56)}function fS(e,t,n,r,i,a){let o=cv(Math.trunc(r*88353+t*79923)),s=r<-17,c=e.use(`stone`,o()<.67?0xc9cdd1:0xd2cebf,o(.803,1.037)),l=Math.ceil(i/.043),u=o(.012,.028),d=o(.001,.006),f=Q.x+o(-.197,.146),p=o(.44,.78),m=Array.from({length:Math.ceil(i*o(.66,2.1))},()=>({x:o(-i*.49,i*.49),span:o(.078,.22),height:o(.008,.052),lean:o(-.558,.558)})),h=[],g=[],_=[],v=[],y=a*.5;for(let e=0;e<=l;e++){let a=e/l-.5,o=t+i*a,s=Z(p,.023,Math.abs(o-f))*.47+Z(1.4,.15,Math.abs(o-f))*.53,c=Z(.068,0,i*(.5-Math.abs(a))),b=fv(o*8,r*14),x=0;for(let e of m){let t=(i*a-e.x)/e.span;x=Math.max(x,e.height*sv(1-Math.abs(t)/(1+Math.sign(t)*e.lean)))}let S=.012*s+.012*c-.0041*b-.003*fv(o*3.5,r*1.9),C=u+.013*s+.009*c+.004*b,w=y-.011*s-.007*c+.007*b+.005*fv(o*18,r*22),T=(e,t,i=0)=>$(o-Math.sign(a)*c*i,n+e,r+t),E=[T(-.241,w-.021,.007),T(-.134+.012*b,w-.003,.005),T(-S-C*1.21-x*.863,w-x*.122,.004),T(-S-C*.48-x*.678,w-C*.182-x*.574,.008),T(-S-.002-x*.197,w-.72*C-x,.012),T(-S*.73,y-.104-x*.35,.017),T(d-.51*S,-y*.346,.013),T(-.004-.63*S,-y+.011,.018),T(-.067,-y,.008),T(-.235,-y+.006,.003)];h.push(E),g.push(E.map(()=>$())),_.push(s),v.push(x/.045)}let b=h[0].length,x=c.reserve(h.length*b+2*b),S=$(),C=$();for(let e=0;e<=l;e++)for(let t=0;t<b;t++){S.subVectors(h[Math.min(l,e+1)][t],h[Math.max(0,e-1)][t]).normalize();let n=h[e][Math.max(t-1,0)],i=h[e][Math.min(b-1,t+1)];C.subVectors(i,n).normalize();let a=g[e][t].crossVectors(S,C).normalize();t===2&&(a.y*=.37),t===4&&(a.z*=.417),(e===0||e===l)&&(a.x+=(e===0?-1:1)*.62),a.normalize();let o=_[e],u=t>1&&t<5?v[e]:0,d=(s?.378:.458)-o*.276+.069*fv(h[e][t].x*5,9*r)-u*.35,f=([.297,.704,.951,1,1,1,.966,.657,.491,.318][t]+.31*u)*(1+.116*o),p=c.add(h[e][t],a,e/l,t*.125,f,0,d,.66+.438*o);t&&e&&c.face(p-b-1,p-1,p,p-b)}let w=[];for(let e=0;e<l;e+=4){let t=x+e*b,n=x+Math.min(l,e+4)*b;for(let e=1;e<b;e++){let r=t+e,i=n+e;w.push(r-1,i-1,r,i-1,i,r)}}c.reduce(2*l*(b-1),...w);for(let e of[0,l]){let t=$(e?-1:1,0,0).negate(),n=x+(l+1)*b+(e?b:0);for(let r=0;r<b;r++)c.add(h[e][r],t,0,0,.648,0,.361,.63),r>=2&&c.tri(n,n+r-1,n+r)}}function pS(e){let t=cv(2410);function n(n,r,i,a){let o=n;for(;o>r+.03;){let n=Math.min(o-r,t(.44,.89)),s=o-n*.5,c=wv(s)-i/2+t(-.13,.13),l=c;for(let r=0;r<5;r++){let r=t(.51,1.28),o=c+i-l+t(-.15,.12);o-r<.43&&(r=o);let u=l+r/2,d=Z(.53,1.3,Math.abs(u-wv(s)));if(t()>.06*d&&r>.09&&dS(e,t,u,a(s)+t(-.014,.011),s,r-.008,.184,n-.014,.11+.3*d,t(-.045,.045),(a(s+.25)-a(s-.25))*2),l+=r,r>=o)break}o-=n}}n(17.4,mv.near,2.76,e=>Tv(e)+.056),e.use(`stone`).flush(),n(mv.far,Q.z,2.93,e=>X(.77,.907,Z(-6.45,-10.25,e))),n(-15.19,-17.65,3.24,()=>hv+.047);for(let n=-8;n<.1;n+=t(.47,.78)){let r=7.9+.54*Math.sin(n*.64)+.09*n;dS(e,t,n,ny(n,r)+.053,r,t(.49,.8),.17,t(.79,1.42),t(.25,.51),t(-.21,.21))}for(let n=-5.7;n<7.5;n+=t(.44,.68)){if(Math.abs(n-2.3)<1.75)continue;let r=-9.18+.18*Math.sin(n*.75)+t(-.12,.12);dS(e,t,n,ny(n,r)+.048,r,t(.53,.77),.175,t(.9,1.4),.37,t(-.29,.29))}e.use(`stone`).flush();for(let n=0;n<Q.count;n++){let r=Q.base+(n+1)*Q.riser,i=Q.z-(n+.5)*Q.tread,a=t(.27,.67)*Q.width;for(let[t,n]of[[0,a],[a,Q.width-a]])fS(e,Q.x-Q.width/2+t+n*.5,r,i,n-.008,Q.tread+.022);for(let n of[-1,1])dS(e,t,Q.x+n*(Q.width/2+.195),r+.239,i,.404,.49,Q.tread+.012,.59,0,0,.29)}e.use(`stone`).flush();let r=cv(1336);for(let t of[-1,1]){let n=(e,t)=>[.667,1.24,1.708,2.15,2.484,2.934][t]+.061*Math.sin(e*1.74+t*.83)+.032*Math.sin(e*3.674-t)+.064*Math.cos(.573*e+t*.939),i=e=>-13.301-.283*(e-.731);for(let a=0;a<61;a++){let o=Q.x+t*r(2.25,10.03),s=a<22,c=n(o,s?5:Math.floor(r(1,5))),l=i(c)-(s?.243:.009);if(!s&&r()<.56){uS(e,r,o,c,l-.041,r(.064,.212),r(.045,.133),r(.086,.146),.89,0);continue}s&&r()<.67&&uS(e,r,o,c-.01,l-.182,r(.114,.312),r(.059,.157),r(.174,.284),.88,0);let u=$(o,c-.061,l),d=e.use(`fern`,r()<.24?0xc9a865:8561499,r(.677,1.317)),f=s?8:4;for(let e=0;e<f;e++){let e=r(.13,.426)*(s?1:.71),t=r(-1.717,1.717),n=u.clone().add($(Math.sin(t)*e,e*r(s?-.4:-.72,s?.69:.42),Math.cos(t)*e+.069)),i=$(Math.cos(t),r(-.312,.192),-Math.sin(t)).multiplyScalar(e*r(.56,1.06));d.frond(u,n,i,e*.31,e*.106,.327,.316)}}for(let a=0;a<3;a++){let o=Q.x+t*(a*2.167+r(2.94,3.72)),s=n(o,5),c=r(1.12,2.42),l=r(-.61,.61),u=[],d=[];for(let e=0;e<=12;e++){let t=e/12,n=X(s+.136,c,t),f=o+l*t+.129*Math.sin(7.148*t+3.16*a),p=e===0?-.889:e===1?-.183:e===12?-.23:.021+r(-.041,.054);u.push($(f,n,i(n)+p)),d.push(.003+.073*(1-t)**1.48*r(.74,1.21))}let f=e.use(`bark`,0xae845e,.99,.753,.49);f.tube(u,d,9,!1,.76,.09);for(let e=2;e<10;e+=2){let t=u[e],n=u[e+2].clone().add($(r(-.51,.52),-.15,-.012)),i=n.clone().lerp(t,.528).add($(r(-.16,.167),.138,.042));f.tube([t,i,n],[d[e]*.686,.011,.003],6,!1,.76)}}}for(let t=0;t<5;t++){let n=-17.55-.33*(t+.5);fS(e,gv.x,hv+(t+1)*.162,n,3.24,.356)}e.use(`stone`).flush()}function mS(e,t){return Math.abs(e-_v.x)<2.65&&Math.abs(t-_v.z)<2.53||Math.abs(e-vv.x)<1.45&&Math.abs(t-vv.z)<1.15||Math.abs(e-gv.x)<4.4&&t<-18.8||Math.abs(e-Q.x)<2.35&&t<Q.z&&t>-15.25}function hS(e,t,n){let r=cv(14587);function i(i,a,o,s,c,l=.73){let u=ny(i,a);if(i>1.95&&i<5.5&&a>5.4&&a<10.7&&(o*=.62,s*=.32,c*=.63),i<-.73&&i>-5.5&&a>3.6&&a<9&&(o*=.69,s*=.51,c*=.69),i>-2.28&&i<1.32&&a<-13&&a>-18.86&&(o*=.59,s*=.28,c*=.57),Math.abs(a-Ev(i))<3.3&&(o*=.78,s*=.63,c*=.73),o>.356&&a<19.5&&a>-23.5){n.stone(i,u-.09*s,a,o,s,c,l);for(let e=0;e<7;e++)r()}else uS(e,r,i,u-.09*s,a,o,s,c,l,o>1?2:o<.17?0:1);s>.37&&u>-.16&&t.circle(i,a,.81*Math.min(o,c))}for(let e of[-1,1]){for(let t=2.15;t<16;t+=r(.44,1.18)){let n=r(.32,1.17),a=wv(t)+e*(2.14+r(.32,1.47));ty(a,t)>.39&&Math.abs(t-3.15)>.61&&i(a,t,n,n*r(.42,1.22),n*r(.67,.97))}for(let t=-11.4;t<12.1;t+=r(.33,.85)){if(Math.abs(t-mv.x)<1.48)continue;let n=Ev(t)+e*r(2.04,3.08),a=r(.31,1.23);i(t,n,a,a*r(.6,1.22),a*r(.81,1.16),r(.41,.9))}}for(let e=0;e<235;e++){let e=r(-12.2,15.8),t=r(-26,21),n=ty(e,t);if(mS(e,t)||n<1.3||e<-6&&t>4.4&&t<9||Math.abs(t-Ev(e))<3.1)continue;let a=Math.min(n-.42,r(.42,1.43)+Z(10,15,e)*.69);i(e,t,a,r(.51,1.38)*a,a*r(.61,1.29),r(.36,.91))}for(let e=0;e<24;e++){let e=r(11.2,15.8),t=Ev(e)+r(-4,4),i=r(.71,1.69);Math.abs(t+2.59)>2.47&&n.stone(e,ny(e,t)-.47,t,i*.81,i*.81,i*.85,.61);for(let e=0;e<7;e++)r()}for(let t=0;t<114;t++){let t=r(-11.4,11),i=Ev(t)+r(-2.35,2.35),a=r(.072,.58);if(a>.284){n.stone(t,Sv-a*.59,i,a,r(.54,1.23)*a,a*r(.71,1.35),r(.05,.57));for(let e=0;e<7;e++)r()}else uS(e,r,t,Sv-a*.58,i,a,r(.47,1.35)*a,a*r(.71,1.35),r(.05,.57),0)}let a=Array.from({length:5},()=>e.partition(`stone`));for(let t=0;t<1980;t++){let t=r(-17.65,16.8),n=wv(t)+(r()<.5?-1:1)*r(1.31,3.05);if(mS(n,t)||Math.abs(t-Ev(n))<3.5||ty(n,t)<-.04)continue;let i=.018+.118*r()**2;uS(e,r,n,ny(n,t)+.008,t,i,i*r(.38,.83),i*r(.58,1.33),r(.08,.49),0,a[Math.floor((t+17.65)/7)])}for(let e of a)e.flush();e.flush()}function gS(e){let t=e.use(`river`),n=$(),r=t.reserve(3825);for(let e=0;e<25;e++)for(let i=0;i<153;i++){let a=i/152,o=e/24,s=X(-14.47,11.7,a),c=Ev(s)+(o-.5)*7.57,l=Math.max(0,-s-10.296+.33*fv(c*1.6,s*.3)),u=.031*Math.sin(c*12+s*9)*Z(0,.73,l)-Math.min(7,l*l*.86),d=Z(.25,.9,Math.abs(o-.5)*2)*.61+Z(6.8,10.3,s)*.59+.11;t.paint(0xffffff,d).add(n.set(s,Sv+u,c),iy,a,o);let f=r+e*153+i;i&&e&&t.face(f-153-1,f-1,f,f-153)}}function _S(e){let t=cv(11617),n=[112,86,64,47];for(let r=0;r<n.length;r++){let i=n[r],a=1-r/3,o=[2637399,2175560,1649716,1121315][r],s=[5.09,3.3,3.9,2.9][r],c=e=>{let t=Math.cos(s*e+r*2.91+1.28),n=.026*fv(e*6.26,47*r+33.6)+.012*fv(e*19,53*r)+.0038*fv(e*73,12*r),a=Math.exp(-11*(e-.324)*(e-.324));return[1.32,-2.45,-3.31,-5.24][r]+i*(t*(.036+.013*r)+n-a*.09-.054*Math.exp(-44*(e-.011)*(e-.011)))},l=(e,t)=>{let n=i*(1-.131*t)+3.74*fv(e*3.9+16*r,t*.71);return $(-Math.cos(e)*n,c(e)-t*(13+i*.163)+t*1.8*fv(e*13,6*r+t*3),0-Math.sin(e)*n)},u=e.use(`ridge`,o,1,a,0);u.reserve(5019);for(let e=0;e<=716;e++){let t=X(-1.594,1.6,e/716);for(let n=0;n<=6;n++){let a=n/6,o=l(t,a),s=1+.147*fv(t*17+n*.26,71*r)+.197*fv(t*6-a*1.12,11*r+3.2),c=u.add(o,iy,t*i,o.y,s);e&&n&&u.face(c-6-2,c-6-1,c,c-1)}}e.flush();let d=e.use(`ridge`,o,.931,a,1),f=4300-r*528;for(let e=0;e<f;e++){let n=X(-1.55,1.55,(e+t(-.73,.73))/f),r=l(n,t(0,.061)**1.47),i=t(.307,.999)*(.746+fv(23*n,1.137)*.19)*(1-.32*a),o=i*t(.157,.339),s=t(-.089,.085)*i,c=t(.73,1.17),u=Math.floor(t(0,12)),p=$(-Math.sin(n),0,Math.cos(n));r.y-=.21,r.x+=Math.cos(n)*.21,r.z+=Math.sin(n)*.21;let m=d.reserve(4);for(let e of[0,1])for(let t of[-1,1]){let n=r.clone().addScaledVector(p,o*t+s*e);n.y+=(i+.21)*e,d.add(n,iy,(u+.5+t*.49)/12,e,c)}d.face(m,m+1,m+3,m+2)}e.flush()}}var vS=4608073,yS=3419946,bS=0xce9c55,xS=0xb78b68,SS=class{world;flames=[];constructor(e){this.world=e}add(e,t,n,r=1){this.world.shared.lamps.value[this.flames.length]?.set(e,t,n,r),this.flames.push($(e,t,n))}};function CS(e,t,n,r,i,a){let o=document.createElement(`canvas`);o.width=512,o.height=1024;let s=o.getContext(`2d`);s.scale(2,2),s.fillStyle=`#000`,s.fillRect(0,0,256,512),s.fillStyle=`#f00`;let c=e=>s.fill(new Path2D(e));s.save(),s.translate(26,45),s.rotate(-.042),c(`M82 17 Q94 8 116 21 Q120 25 115 37 L102 160 L89 161 Q93 98 92 41 Q91 25 82 17`),c(`M14 60 Q28 58 39 72 Q42 77 39 85 Q34 124 36 152 Q97 147 160 151 L161 162 Q56 163 32 177 Q22 175 17 159 Q25 98 14 60`),c(`M149 62 Q159 58 177 71 Q181 74 177 86 Q174 139 171 169 Q168 181 160 188 Q152 184 152 165 Q158 87 149 62`),s.restore(),s.save(),s.translate(27,245),s.rotate(-.034),c(`M22 10 Q48 16 53 32 Q54 42 45 45 Q40 45 34 36 Q28 21 22 10`),c(`M4 61 Q26 59 55 49 Q63 51 71 63 C49 90 36 118 -4 137 Q31 95 44 65 Q8 82 4 61`),c(`M33 106 L48 91 Q52 96 50 114 Q50 168 46 194 Q40 209 32 186 Q40 140 33 106`),c(`M48 99 Q73 105 73 121 Q71 134 62 125 L48 104`),c(`M71 51 Q82 49 90 58 L96 144 Q92 156 85 149 L78 101 Q76 74 71 51`),c(`M84 56 Q130 53 169 44 Q181 46 190 57 Q181 77 179 131 Q176 149 168 149 L160 138 Q166 90 164 59 L86 67`),c(`M92 95 C115 91 147 84 150 88 L162 95 L94 105`),c(`M91 129 L169 124 L166 136 L92 141`),c(`M111 9 Q125 6 140 19 L136 47 Q135 170 128 196 Q121 211 119 190 L119 40 Q119 22 111 9`),s.restore(),s.strokeStyle=`#0f0`,s.lineWidth=2,s.strokeRect(9,9,238,494),s.lineWidth=4,s.beginPath(),s.moveTo(17,43),s.lineTo(17,469),s.arc(17,495,26,-av/2,0),s.lineTo(213,495),s.arc(239,495,26,av,1.5*av),s.lineTo(239,43),s.arc(239,17,26,av/2,av),s.lineTo(43,17),s.arc(17,17,26,0,av/2),s.stroke();for(let o of[-1,1])for(let c of[-1,1]){let l=128+104*o,u=256+232*c;s.beginPath(),s.arc(l,u,6,0,ov),s.stroke();let d=t+(l/256-.5)*i,f=n+(.5-u/512)*a;e.use(`metal`,0xe0b273).rod($(d,f,r-.004),$(d,f,r+.011),.01,.006,9)}let l=new Tl(o);l.anisotropy=4;let u=new xs(new au(i,a),new hu({uniforms:{...e.palette.wood.uniforms,inscription:{value:l}},vertexShader:`
      varying vec2 st;
      varying vec3 W;
      void main(){
        st=uv;
        W=(modelMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(W,1.);
      }
    `,fragmentShader:`
      varying vec2 st;
      varying vec3 W;
      uniform sampler2D inscription,baseMap;
      ${Ty}
      ${t2}
      void main(){
        vec3 ray=W-cameraPosition;
        vec3 n=vec3(0.,0.,1.);
        vec2 stain=texture(weather,st*vec2(.21,.32)).rg;
        vec2 fiber=texture(weather,st*vec2(1.23,.386)).gb;
        vec3 growth=texture(baseMap,st*vec2(.323,.632)).rgb;
        vec2 here=st+.005*(fiber-.5);
        vec2 mark=texture(inscription,here).rg;
        float at=max(mark.x,mark.y);
        float wear=smoothstep(.635,.867,.337*stain.y+.25*stain.x+.31*fiber.x+.17*fiber.y);
        float gold=at*(1.-.747*wear);
        vec2 dv=vec2(.004,.0023);
        float edge=texture(inscription,here+dv).r-texture(inscription,here-dv).r;
        float shadow=texture(inscription,here+2.5*dv*vec2(1.,-1.)).r;
        float h=at*(1.-wear*.3)+.161*growth.r+.105*fiber.x;
        n=perturb(W,n,h,.004);
        float sunward=max(.0,dot(n,normalize(vec3(-.56,.71,.43))));
        float wet=clamp(.66+.61*sunward+.23*edge+.23*(stain.r-.5),.41,1.39);
        vec3 brass=vec3(.895,.597,.226)*mix(.46,1.,mark.r)*wet;
        vec3 lacquer=vec3(.014,.012,.009)+growth*vec3(.076,.071,.06);
        lacquer*=(.73+.34*stain.g+.39*fiber.r)*(1.-.56*shadow);
        vec3 col=mix(lacquer,brass,gold)*mix(vec3(.22,.284,.427),vec3(1.09,1.07,.982),daylight);
        col+=groveRadiance(reflect(normalize(ray),n),.39)*(.017+.218*gold*wet);
        float dist=length(ray);
        gl_FragColor=vec4(air(col,ray/dist,dist,W.y),1.);
      }
    `}));u.position.set(t,n,r),e.root.add(u)}function wS(e,t,n,r,i,a){let o=cv(a),s=e.use(`cloth`,0xfff5dc,o(.79,.936)),c=$(t,n,r),l=o(-.45,.45),u=i*o(.078,.103),d=i*o(.94,1.091),f=$(u*Math.cos(l),0,u*Math.sin(l)),p=o(-.018,.023);for(let e=0;e<5;e++){let t=e%2==0?1:-1,n=(e+1)/5,r=t*(e===0?.067:o(.098,.139)),a=c.clone().add($((r+p)*d,-o(.083,.11)*d,(t*o(.009,.041)+l*r+.019*n)*d)),m=l+o(-.366,.379)*n,h=$(u*Math.cos(m),u*o(-.072,.072),u*Math.sin(m)),g=a.clone().sub(c).cross(f).normalize(),_=c.clone().lerp(a,.5).addScaledVector(g,.008*i);s.reserve(6);for(let t=0;t<=2;t++){let n=.5*t,r=f.clone().lerp(h,n),l=t===1?_:t===0?c:a,u=(e+n)*.011*i,d=(t===2&&e<4?.732:1)*o(.875,1),p=s.add(l,g,0,(e+n)*.2,.937*d,u);s.add(l.clone().add(r),g,1,(e+n)*.2,d,u),t>0&&s.face(p-2,p-1,p+1,p)}c=a,f=h}}function TS(e,t,n,r,i,a,o=1){let s=cv(Math.round((t+r)*213)),c=e.use(`rope`,0xddad67,1.2),l=e=>n-a*(4*e*(1-e)),u=e=>o*(.058+.043*Math.sin(e*av));for(let e=0;e<3;e++){let n=[],a=[],s=Math.floor(i*28);for(let c=0;c<=s;c++){let d=c/s,f=d*i*14/o+e*ov/3,p=u(d);n.push($(t+(d-.5)*i,l(d)+Math.cos(f)*p*.43,r+p*.43*Math.sin(f))),a.push(p*.59)}c.tube(n,a,7,!1,.44)}for(let n=1;n<10;n++){let a=n/10,c=t+(a-.5)*i,d=l(a),f=u(a);if(n%2==0)wS(e,c,d,r+.023,o*.82,n*76);else{let t=e.use(`rope`,0xbb8648,1.2);t.pillar(c,d-.191*o,r,.18*o,.046*o,.026*o,7);for(let e=0;e<29;e++){let e=s(0,ov),n=s(.008,.086)*o;t.rod($(c+.01*Math.sin(e),d-.111*o,r+.01*Math.cos(e)),$(c+n*Math.sin(e),d-s(.271,.369)*o,r+n*Math.cos(e)),.0083*o,.002,3,!1)}}for(let t=-1;t<=1;t++){let n=[];for(let e=0;e<=9;e++)n.push($(c+t*.012,d+f*1.03*Math.cos(e*ov/9),r+f*1.03*Math.sin(e*ov/9)));e.use(`rope`,0xffd892).tube(n,n.map(()=>.007),4,!1)}}}function ES(e){let{x:t,z:n}=pv,r=Tv(n)+.028,i=cv(5938);for(let a of[-1,1]){let o=t+a*2.23,s=t+a*2.015;dS(e,i,o,r+.092,n,1.33,.51,1.29,.58,.02*a,0,.31),e.use(`stone`,0xbbc1c2,.87,.37,.84).lathe(o,r+.075,n,[[0,.579],[.085,.57],[.108,.531],[.149,.523],[.193,.46],[.203,.384],[.206,0]],24);let c=(t,i,a,c,l,u,d=1)=>{e.use(l,u,d,0,.31).rod($(X(o,s,t/4.84),r+t,n),$(X(o,s,i/4.84),r+i,n),a,c,36)};c(.23,4.84,.343,.293,`red`,0xffffff),c(.262,.896,.357,.347,`wood`,3485225);for(let e of[.287,.775,.895,3.51,4.52]){let t=e>2?.324:.364;c(e,e+.053,t,t,`metal`,e===.775?bS:yS)}c(4.58,4.78,.4,.405,`metal`,yS),c(4.63,4.66,.409,.409,`metal`,bS),c(4.735,4.801,.431,.428,`red`,0xf9cf97);for(let t=0;t<12;t++){let i=t*ov/12;e.use(`metal`,bS).rod($(o+Math.cos(i)*.331,r+.824,n+Math.sin(i)*.331),$(o+Math.cos(i)*.379,r+.824,n+Math.sin(i)*.379),.025,.018,7)}for(let i of[-1,1]){let o=t+a*3.16;e.use(`metal`,yS).box(o,r+3.921,n+i*.009,.17,.36,.34),e.use(`metal`,bS).box(o-a*.095,r+3.921,n+i*.008,.021,.343,.324),e.use(`red`,0xe9b9a1).box(t+a*2.47,r+4.122,n+i*.042,.45,.081,.225)}}e.use(`red`).box(t,r+3.92,n,6.39,.325,.307),e.use(`red`,0xdcbaa2).box(t,r+4.38,n,.51,.72,.31);function a(i,a,o,s,c,l,u){let d=e.use(l,u,1,0,.58),f=e=>$(t+i*e,r+a+c*Math.abs(e)**3.3,n);for(let e=0;e<36;e++){let t=f(e/18-1),n=f((e+1)/18-1),r=n.clone().sub(t).normalize().multiplyScalar(.007);d.beam(t.sub(r),n.add(r),o,s)}}a(3.59,4.876,.578,.27,.33,`red`,0xffd9ba),a(3.79,5.054,.722,.116,.4,`red`,0xfff3d9),a(3.89,5.178,.825,.176,.422,`wood`,3353640),a(3.91,5.288,.844,.056,.437,`metal`,4800563);for(let i of[-1,1])if(e.use(`wood`,5649443).box(t,r+4.41,n+.194*i,.62,1.004,.133),e.use(`metal`,i>0?9200698:4535081).box(t,r+4.41,n+.27*i,.555,.949,.056),i<0){e.use(`wood`,7490870).box(t,r+4.41,n-.299,.507,.867,.025);for(let i of[-1,1])for(let a of[-1,1])e.use(`metal`,9070921).rod($(t+i*.212,r+4.41+a*.372,n-.298),$(t+i*.212,r+4.41+a*.372,n-.326),.025,.02,10)}CS(e,t,r+4.406,n+.306,.489,.886),TS(e,t,r+3.68,n+.216,4.28,.437,.98)}function eC(e,t,n,r,i,a,o=1){let s=e.use(`stone`,0xd6d5c6,.89,.54,.63),c=(e,t=8)=>s.lathe(r,i,a,e.map(([e,t])=>[e*o,t*o]),t,1,av/t);c([[-.26,.44],[.011,.462],[.073,.448],[.113,.361],[.16,.356],[.222,.26],[.228,0]]),c([[.18,.234],[.255,.234],[.32,.169],[.39,.132],[.841,.127],[.93,.16],[.967,.176],[1.005,.205]],12),c([[.96,.211],[1.032,.327],[1.06,.39],[1.126,.39],[1.147,.35],[1.184,.314],[1.185,0]],4);for(let e of[-1,1])for(let t of[-1,1])s.box(r+e*.186*o,i+1.385*o,a+t*.186*o,.087*o,.458*o,.087*o);c([[1.593,0],[1.593,.337],[1.63,.353],[1.666,.511],[1.727,.529],[1.745,.434],[1.823,.254],[1.908,.122],[1.923,0]],4),c([[1.887,.12],[1.948,.147],[1.996,.09],[2.04,.11],[2.096,.123],[2.146,.09],[2.225,.008]],12);for(let t of[-1,1]){for(let n of[-1,0,1]){let s=e.use(`metal`,yS);s.box(r+n*.091*o,i+1.396*o,a+t*.181*o,.014*o,.409*o,.015*o),s.box(r+t*.181*o,i+1.396*o,a+n*.091*o,.015*o,.409*o,.014*o)}for(let n of[1.24,1.526]){let s=e.use(`metal`,yS);s.box(r,i+n*o,a+t*.183*o,.389*o,.015*o,.019*o),s.box(r+t*.183*o,i+n*o,a,.019*o,.015*o,.389*o)}}e.use(`flame`,0xffac59,3.74,t.flames.length+1,o).box(r,i+1.384*o,a,.344*o,.394*o,.344*o),t.add(r,i+1.38*o,a,1.22*o),n.circle(r,a,.32*o)}function tC(e){let{x:t,near:n,far:r,width:i}=mv,a=cv(1503),o=n-r;for(let r=0;r<38;r++){let s=n-o*(r+.5)/38,c=ey(s),l=$(0,1,(ey(s-.05)-ey(s+.05))*10).normalize(),u=t-i*.5-a(0,.026),d=t+i*.5+a(0,.026);e.use(`wood`,0xb59d84,a(.76,1.26),0,.64).dressed([$(u,c-.071,s),$(d,c-.071,s)],o/38-.004,.135,a(.002,.005),1.951,l);for(let n of[-1,1])for(let r of[-.45,-.51])e.use(`metal`,yS).pillar(t+n*(i*.5+r),c-.013,s,.017,.014,.014,6)}for(let o of[-1,1]){let s=t+o*(i/2-.079);for(let t=0;t<7;t++){let i=X(r,n,t/6),a=ey(i),c=t===0||t===6,l=c?.188:.116,u=c?1.06:.91;e.use(`wood`,8808521,1.11,0,.43).dressed([$(s,a-.5,i),$(s,a+u+.026,i)],l,l,.0065),e.use(`metal`,yS).box(s,a+.137,i,l+.021,.154,l+.025);let d=e.use(`metal`,6573881,1.09,0,.293);d.box(s,a+u+.038,i,l+.024,.056,l+.026),d.box(s,a+u+.012,i,l+.034,.009,l+.036);for(let t of[.22,.715]){let n=a+t;e.use(`metal`,7559215).rod($(s-o*(l*.5-.005),n,i),$(s-o*(l*.5+.012),n,i),.024,.021,10)}}for(let t=0;t<3;t++)for(let[i,c,l,u]of[[-.218,.298,.245,0],[-.257,.326,.218,-.825],[.185,.137,.171,0],[.526,.09,.092,0],[.879,.101,.156,0]]){let d=i>.86,f=d?e.use(`red`,0xe2a57d,a(.73,.969),0,.51):e.use(`wood`,9598042,a(.78,.942),0,.35),p=Array.from({length:13},(e,a)=>{let c=X(r,n,t/3+a/36)+(a===0?.002:a===12?-.002:0);return $(s+u*o,ey(c)+i,c)});f.dressed(p,l,c,d?.009:.005,2.64)}for(let t=1;t<=5;t++){let i=X(r,n,t/6),a=ey(i);for(let t of[-1,1]){let n=i+.096*t;e.use(`metal`,8414788,.74).dressed([$(s,ey(n-.015)+.879,n-.015),$(s,ey(n+.015)+.879,n+.015)],.16,.104,.009);for(let n of[.223,.547,.822])e.use(`wood`,0x9b7549).beam($(s,a+n,i),$(s,a+n+(n<.4?.11:-.085),i+t*.163),.048,.048)}}for(let t of[-1,1]){let i=(n+r)/2+t*2.35,a=ey(i);e.use(`wood`,7297349).pillar(s,-.92,i,a+.71,.179,.146),e.use(`wood`,9925466).beam($(s,-.11,i),$(s,a-.29,i-t*1.45),.205,.205)}}}function nC(e,t,n){ES(e),tC(e);for(let[r,i,a]of[[-2.04,5.47,.99],[3.48,7.32,1.06],[-1.38,-7.84,.86],[5.15,-8.58,.86],[.04,-15.67,.91],[5.32,-15.67,.91]])eC(e,t,n,r,ny(r,i),i,a);e.flush()}var rC=[-1,1],iC=(e,t)=>e.clone().add($(0,t,0));function aC(e,t,n,r,i,a,o,s,c){let l=cv(Math.floor(t*219)),u=i*.18,d=5327164;function f(e,l,d){let f=i-c*(1-l),p=(.12+.43*l*l)*Math.abs(e)**3.7*u,m=s*(1-l)**1.63;return $(t+e*f,n+m+p,r+(d>0?a:-o)*l)}for(let t of rC){for(let n=0;n<24;n++){let r=2*n/24-1,i=2*(n+1)/24-1,a=f(r,1,t),o=f(i,1,t);for(let a=0;a<15;a++){let o=f(r,a/15,t),s=f(i,a/15,t),c=f(i,(a+1)/15,t),u=f(r,(a+1)/15,t);e.use(`wood`,d,l(.93,1.26),0,.53).quad(o,s,c,u,1.27),e.use(`wood`,7754041,.79).quad(iC(o,-.178),iC(s,-.178),iC(c,-.178),iC(u,-.178),2.2),e.use(`wood`,4603187,.93).beam(u,c,.026,.032),n%2==0&&(e.use(`wood`,0xa06a47,.74).beam(iC(o,-.212),iC(u,-.212),.114,.139),a===14&&e.use(`metal`,0xaa7740).box(u.x,u.y-.22,u.z,.126,.133,.11))}for(let[t,n,r,i]of[[-.08,4930096,.156,.221],[-.205,0xb57a44,.079,.06],[-.277,6109480,.146,.093],[.032,4342075,.166,.065]])e.use(`wood`,n,1.13,0,.35).beam(iC(a,t*u),iC(o,t*u),r*u,i*u)}for(let n of rC){let r=[];for(let e=0;e<=15;e++)r.push(f(n,e/15,t));e.use(`metal`,7628628).tube(r,r.map(()=>.105*u),9);for(let t=0;t<15;t++){let n=r[t],i=r[t+1];e.use(`wood`,6834226).beam(iC(n,-.134),iC(i,-.134),.19,.31),e.use(`wood`,0xa06e45).beam(iC(n,-.266),iC(i,-.266),.22,.043)}let i=r[15];e.use(`metal`,vS,2.2).rod(i,i.clone().add($(.096*n,.108,.112*t)),.126*u,.086*u,9)}}for(let t of rC){for(let n=0;n<15;n++){let r=n/15,i=(n+1)/15,a=f(t,r,1),o=f(t,r,-1),s=f(t,i,-1),c=f(t,i,1);e.use(`wood`,d,l(.8,1.32),0,.36).quad(a,o,s,c),e.use(`wood`,6833195).quad(iC(a,-.19),iC(o,-.19),iC(s,-.19),iC(c,-.19)),e.use(`wood`,4076590).beam(s,c,.034,.031)}let n=f(t,1,1),r=f(t,1,-1);e.use(`wood`,5389616).beam(iC(n,-.127),iC(r,-.127),.16,.289),e.use(`wood`,0xb17a47).beam(iC(n,-.24),iC(r,-.24),.185,.048)}let p=i-c+.24,m=n+s;for(let n=0;n<6;n++){let i=p+.066*n;e.use(`wood`,4800052,1.2,0,.45).box(t,m+n*.079,r,i*2,.085,.53-.04*n)}e.use(`metal`,5460549).rod($(t-p-.46,m+.444,r),$(t+p+.46,m+.444,r),.153,.153,16);for(let n of rC){let i=t+(p+.32)*n;e.use(`metal`,vS,1.36).box(i,m+.376,r,.27,.496,.46),e.use(`metal`,bS).rod($(i,m+.356,r+.22),$(i,m+.356,r+.25),.098,.084,18),e.use(`metal`,yS).beam($(i,m+.565,r),$(i+.14*n,m+.69,r),.49,.097)}}function oC(e,t,n,r,i,a=1){e.use(`metal`,yS).pillar(n,r+a*.32,i,.88*a,.013,.013,6);let o=(t,o,s=1,c=6,l=!1)=>{e.use(`metal`,o,s,l?3:2).lathe(n,r,i,t.map(([e,t])=>[e*a,t*a]),c)},s=0xc09353,c=7099715;o([[-.418,.01],[-.405,.022],[-.391,.031],[-.371,.034],[-.342,.067],[-.335,.067],[-.318,.046],[-.302,.085],[-.261,.149],[-.245,.175],[-.234,.193],[-.204,.207],[-.187,.205],[-.17,.179],[-.156,.154]],c,1.04),o([[.157,.152],[.179,.188],[.192,.246],[.199,.261],[.213,.262],[.219,.243],[.231,.221],[.269,.128],[.306,.081],[.327,.043],[.341,.053],[.363,.03],[.383,.014]],c,1.09),o([[-.224,.199],[-.218,.211],[-.21,.212],[-.206,.207]],s,1.22,6,!0),o([[-.191,.202],[-.188,.209],[-.178,.205],[-.174,.184]],s,1.12,6,!0),o([[.195,.253],[.202,.269],[.211,.269],[.215,.254]],s,1.11,6,!0),o([[-.345,.059],[-.342,.068],[-.331,.069],[-.324,.054]],s,1.35,16,!0);for(let t=0;t<6;t++){let o=ov*t/6,c=o+ov/12,l=n+.167*a*Math.cos(o),u=i+.167*a*Math.sin(o);e.use(`metal`,7492663,1,2).pillar(l,r-.19*a,u,.39*a,.011*a,.011*a,8);for(let t of[-.156,.136])e.use(`metal`,s,1,3).pillar(l,r+t*a,u,.022*a,.014*a,.015*a,8);let d=(e,t)=>$(n+a*Math.cos(c)*e,r+a*t,i+a*Math.sin(c)*e);for(let t=-1;t<=1;t++){let n=d(.151,-.248+.006*Math.abs(t));n.x+=.048*a*t*Math.sin(c),n.z-=.048*a*t*Math.cos(c);let r=n.clone().add($(-.023*Math.cos(c)*a,.016*a,-.023*Math.sin(c)*a)),i=n.clone().add($(.011*Math.cos(c)*a,-.006*a,.011*Math.sin(c)*a));e.use(`metal`,s,1.12,3).rod(r,i,(t?.012:.021)*a,(t?.007:.014)*a,10)}let f=[.038,.079,.132,.218,.258].map((e,t)=>$(n+Math.cos(o)*a*e,r+a*[.343,.311,.272,.236,.218][t],i+Math.sin(o)*a*e));e.use(`metal`,9860159,1.13,2).tube(f,f.map(()=>.008*a),6)}e.use(`flame`,0xffa451,4.13,t.flames.length+1,a).pillar(n,r-.17*a,i,.35*a,.162*a,.162*a,6);for(let e of[-.129,-.082,-.041,.005,.047,.09,.132])o([[e,.164],[e+.004,.164]],7031593,.89,6,!0);t.add(n,r,i,1.106*a)}function sC(e,t,n,r,i){for(let a=0;a<3;a++){let o=n+a*.147,s=.412+a*.235;e.use(`wood`,0x9e593b).box(t,o,r,s,.139,s*.42),e.use(`wood`,0x9a4931).box(t,o+.067,r,s*.43,.122,s+.11);for(let n of rC)e.use(`wood`,9000505).box(t+n*(s*.5-.062),o+.063,r,.114,.182,.226),e.use(`metal`,bS,.64).box(t,o+.064,r+i*(s*.5+.056),.176,.105,.017)}}function cC(e,t,n,r,i){let a=cv(i<0?4881:7318);function o(t,n,r,i){let o=$().crossVectors(n,$(.2,.97,.15)).normalize();o.applyAxisAngle(n,a(-.79,.81));let s=$().crossVectors(o,n).normalize(),c=r*a(.148,.231),l=a(.156,.453)*r,u=a(-.11,.091)*r,d=i?0xa2b858:a()<.39?6718790:5862464,f=e.use(`cloth`,d,a(.759,1.28),-2,.228);f.reserve(21);let p=[.02,.66,.921,1,.867,.493,.017];for(let e=0;e<7;e++){let i=e/6,a=t.clone().addScaledVector(n,i*r).addScaledVector(o,i*i*u);a.y+=l*(.493*i-i*i);let d=s.clone().addScaledVector(n,l/r*(2*i-.493)).normalize(),m=p[e]*c;for(let t=-1;t<=1;t++){let n=a.clone().addScaledVector(o,m*t).addScaledVector(s,m*.27*Math.abs(t)),r=d.clone().addScaledVector(o,-.34*t).normalize(),c=f.add(n,r,t,i,.64+.407*i,.0091*i);e&&t>-1&&f.face(c-4,c-3,c,c-1)}}}let s=$(t,n-.056,r);for(let c=0;c<3;c++){let l=c===0?i<0?.111:.212:c===1?.138:i<0?-.046:.014,u=c===0?i>0?.383:.312:a(.176,.265)*(i>0&&c===2?.545:1),d=$(t+a(-.014,.014),n+.027,r+a(-.012,.012)),f=$(t+l*i*.56,n+u*.586,r+a(-.041,.053)),p=$(t+l*i,n+u,r+a(-.068,.061));e.use(`wood`,0xd3af6e,1.913).tube([s,d,f,p],[.0068,.0052,.0037,.0021],7,!1,.268);let m=a(0,ov),h=c===0?10:7;for(let t=0;t<h;t++){m+=a(2.29,3.3);let n=.162+.837*(t+.85)/h,r=n<=.56?d.clone().lerp(f,n/.56):f.clone().lerp(p,(n-.56)/.44),i=$(Math.cos(m),a(.097,.65)+.459*n,Math.sin(m)*.682).normalize();t===h-1&&(i.y+=.67);let s=r.clone().addScaledVector(i,.014);e.use(`wood`,0xf6cd88,1.55).rod(r,s,.0019,82e-5,5,!1),o(s,i.normalize(),a(.072,.119),t>=h-2)}}}function lC(e,t){let{x:n,z:r,floor:i}=gv,a=cv(214),o=r+1.404;e.use(`stone`,0xc0b6a1,.77,.4).box(n,hv+.19,r,7.644,.65,4.93);for(let t=0;t<33;t++){let o=n-3.84+t*.24;e.use(`wood`,0xba936e,a(.78,1.21),0,.27).box(o,i-.075,r,.236,.15,5.14)}e.use(`wood`,8803126).box(n,i-.24,r+2.475,7.99,.215,.181);for(let t=0;t<13;t++){let a=n+(t-6)*.603;e.use(`wood`,6305316).box(a,i-.437,r+2.44,.228,.667,.247),e.use(`metal`,yS).box(a,i-.635,r+2.44,.259,.192,.272)}e.use(`wood`,5058849).box(n,i+1.5,r-.347,7.21,3.03,3.37);for(let t of[-3.5,-1.28,1.28,3.5]){let a=n+t;for(let t of rC){let n=r+t*1.41;e.use(`red`,0xb69882,.779).pillar(a,i,n,2.99,.173,.16,20),e.use(`metal`,yS).pillar(a,i,n,.165,.184,.184,12);for(let t of[.127,2.38])e.use(`metal`,bS).pillar(a,i+t,n,.024,.189,.189,16);sC(e,a,i+2.619,n,t)}}for(let s of rC){let c=n+s*2.381;e.use(`flame`,0xff9548,.73).box(c,i+1.425,o-.046,1.94,1.87,.043);for(let t=0;t<18;t++){let n=c+(t-8.5)*.11;e.use(`wood`,0x9b603a,a(.84,1.26)).box(n,i+1.41,o-.012,.098,2.487,.063)}for(let t=0;t<=8;t++)e.use(`wood`,7290148).box(c,i+.37+t*.259,o+.051,1.97,.053,.112);let l=n+.54*s;e.use(`wood`,4535078,.52).box(l,i+1.26,o-.01,1.061,2.52,.078,`y`);for(let t=0;t<5;t++){let n=l+(t-2)*.209,r=o-.003+.0018*Math.sin(82*n);e.use(`red`,t%2?0xa69876:0x99775b,.709+.159*Math.cos(27*n)).dressed([$(n,i,r),$(n,i+2.517,r)],.207,.129,.004)}for(let t of rC){e.use(`wood`,9921603).box(l+t*.494,i+1.28,o+.091,.073,2.54,.1);for(let n of[.242,1.69,2.32]){t===1&&e.use(`wood`,8934969).dressed([$(l-.527,i+n,o+.105),$(l+.527,i+n,o+.105)],.124,.132,.006),e.use(`metal`,9987627,1.68).box(l+t*.391,i+n,o+.181,.263,.087,.03);for(let r of[-1,0,1]){let a=l+t*.391+r*.085;e.use(`metal`,bS).rod($(a,i+n,o+.199),$(a,i+n,o+.222),.021,.013)}}}e.use(`metal`,5588012).rod($(n+.397*s,i+1.508,o+.059),$(n+.397*s,i+1.508,o+.072),.102,.098,24),oC(e,t,n+s*1.82,i+1.959,r+2.054,1.31);let u=n+s*3.847;for(let t=0;t<4;t++)e.use(`red`,0xa78869).box(u,i+.407,r+2.31-t*1.42,.11,.91,.12),e.use(`metal`,yS).box(u,i+.898,r+2.31-t*1.42,.139,.073,.144);for(let t of[.173,.76])e.use(`red`,0xbd8d77).box(u,i+t,r,.103,.127,5.004),e.use(`red`,0xbd8d77).box(n+s*2.794,i+t,r+2.327,2.24,.12,.112);e.use(`red`,0xb49981).box(n+s*1.713,i+.48,r+2.327,.139,1.04,.147),e.use(`metal`,5653043).box(n+s*1.713,i+.941,r+2.327,.176,.057,.174)}for(let t of[0,.38])e.use(`red`,0xd69a7c,.94).box(n,i+2.59+t,r+1.44,8.573,.237,.314),e.use(`wood`,0xb88344).box(n,i+2.706+t,r+1.507,8.734,.038,.26);for(let t=-3;t<=3;t++){let r=n+t*1.119;e.use(`wood`,8540213).beam($(r,i+2.983,o),$(r,i+2.718,o+1.415),.167,.236),e.use(`wood`,6501663).beam($(r,i+2.424,o),$(r,i+2.79,o+.848),.115,.152)}e.use(`wood`,8277037).box(n,i+2.823,o+1.27,8.792,.237,.175),aC(e,n,i+3.06,r-.42,4.938,3.733,2.829,2.192,1.52),e.use(`metal`,6372386).box(n,i+2.635,o+1.422,.42,.434,.133),e.use(`wood`,5189665).box(n,i+2.635,o+1.488,.381,.397,.04);for(let t of rC){let r=n+t*2.334,a=i+2.454,s=o+.58;e.use(`wood`,0xa76d3f).dressed([$(r,a+.066,o+.01),$(r,a,s+.127)],.111,.116,.013),e.use(`metal`,0xad7942,.811).box(r,a,s+.118,.125,.125,.049),e.use(`metal`,bS).rod($(r,a,s+.135),$(r,a,s+.152),.033,.025,16);let c=e.use(`rope`,0xc3a16e,1.062);for(let e=-2;e<=2;e++){let n=[];for(let i=0;i<=22;i++){let o=i*ov/22;n.push($(r+t*(e*.013+.036*Math.sin(o)),a+.033+.105*Math.cos(o),s+.07*Math.sin(o)+e*.004))}c.tube(n,n.map(()=>.0084),6,!1,.39)}}TS(e,n,i+2.535,o+.58,4.735,.271,.792);let s=-19.945;e.use(`wood`,8475191).box(n,i+.393,s,1.084,.65,.577);for(let t of[.118,.654,.769])e.use(`wood`,0x9b5d35,1,t===.769?-2:0).box(n,i+t,s,1.182,.082,.68),e.use(`metal`,0xbc8541,.87,t===.769?-2:0).box(n,i+t+.046,s,1.166,.014,.651);for(let t=0;t<13;t++)e.use(`wood`,5781279).box(n+(t-6)*.077,i+.392,-19.657,.039,.499,.041);for(let t of rC)for(let r of rC)e.use(`wood`,7950908).box(n+t*.464,i+.056,s+r*.226,.115,.11,.121);for(let t of rC)cC(e,n+.481*t,i+1.101,-19.924,t);e.use(`stone`,0xfff6eb,2.11).pillar(n,i+1.033,-19.828,.017,.202,.201,32),e.flush()}function uC(e,t,n,r){let i=t.distanceTo(n)/(r*6.73),a=Math.ceil(i*8);for(let o=0;o<3;o++){let s=[];for(let e=0;e<=a;e++){let c=e/a,l=ov*(i*c+o/3);s.push(t.clone().lerp(n,c).add($(Math.cos(l)*r*.459,0,Math.sin(l)*r*.459)))}e.use(`rope`,o===1?0xb99461:0xbd9f70).tube(s,s.map(()=>r*.581),5,!0,.38)}}function dC(e,t){let{x:n,z:r,floor:i}=_v,a=cv(839);e.use(`stone`,0xb2b3a5,1,.43).box(n,i-.36,r,4.79,.467,4.79);for(let t=0;t<26;t++)e.use(`wood`,0xb69d7f,a(.72,1.17),0,.43).box(n,i-.072,r+(t-12.5)*.18,4.67,.139,.177);for(let t of rC){for(let a of rC){let o=n+t*1.76,s=r+a*1.76;e.use(`stone`,0xc8c4b6,.93,.37).lathe(o,i,s,[[0,.359],[.118,.349],[.153,.31],[.154,0]],12),e.use(`wood`,9922632,.72).pillar(o,i+.12,s,3.37,.235,.202,21);for(let t of[.16,2.31,2.64])e.use(`metal`,4998198).pillar(o,i+t,s,.093,.25,.25,18),e.use(`metal`,bS,.94).pillar(o,i+t+.018,s,.018,.253,.253,18);sC(e,o,i+2.78,s,a),e.use(`wood`,xS,.82).beam($(o,i+2.14,s),$(o-.676*t,i+2.78,s),.128,.137),e.use(`wood`,xS,.82).beam($(o,i+2.14,s),$(o,i+2.78,s-.676*a),.128,.137)}for(let a of[2.57,2.827,3.035])e.use(`wood`,xS).box(n,i+a,r+t*1.76,4.66,.184,.209),e.use(`wood`,xS).box(n+t*1.76,i+a,r,.191,.18,4.66);if(t<0)for(let a of[.27,.76])e.use(`wood`,7885365).box(n+t*1.76,i+a,r,.123,.117,3.52)}e.use(`wood`,8409907).box(n,i+3.066,r,4.27,.27,.333),e.use(`wood`,8409907).box(n,i+3.139,r,.311,.27,4.27),aC(e,n,i+3.42,r,2.975,2.91,2.91,1.872,1.92),oC(e,t,n-1.63,i+2.016,r+.816,.899);let o=e.group();o.root.position.set(n+1.284,i+2.953,r),o.use(`wood`,0xca9562,.88).rod($(-.426,-1.673,0),$(.449,-1.673,0),.112,.122,23);for(let e of rC){o.use(`metal`,7953989).rod($(e*.352,-1.673,0),$(e*.407,-1.673,0),.124,.124,22);for(let t of rC){uC(o,$(e*.245,0,t*.096),$(e*.245,-1.694,t*.127),.019);for(let n=0;n<4;n++){let r=$(e*.245,-1.479-.018*n,t*.125);o.use(`rope`,0xa17b49).rod(r,iC(r,-.016),.024,.025,11)}}for(let t=-2;t<=2;t++){let n=e*.244+t*.026;o.use(`rope`,0xbe925a,a(.79,1.15)).rod($(n,-1.673,0),$(n+.021,-1.673,0),.135,.135,14)}}o.use(`endgrain`,0x9d703d).rod($(.447,-1.673,0),$(.451,-1.673,0),.121,.118,36);let s=$(.39,-2.163,.088);uC(o,$(.402,-1.693,.059),s,.028),o.use(`rope`,0xb4915f).lathe(.39,-2.166,.088,[[-.048,.021],[-.031,.04],[-.013,.051],[.021,.049],[.04,.028],[.064,.031]],12);for(let e=0;e<47;e++){let t=a(0,ov),n=a(.018,.073),r=$(Math.cos(t)*n,a(-.251,-.155),Math.sin(t)*n);o.use(`rope`,e%3?0xc6a370:0xccac7b,a(.716,1.284)).tube([s,s.clone().addScaledVector(r,.32),s.clone().add(r)],[.0073,.0064,.0019],4,!1)}return o.flush(),e.flush(),o.root}function fC(e,t,n,r,i,a){let o=e.use(`wood`,9140057),s=$();for(let c=0;c<=a;c++){let l=X(t,r,c/a),u=X(n,i,c/a),d=$(l,ny(l,u),u);if(o.rod(iC(d,-.28),iC(d,1.07),.078,.067,10),c)for(let t of[.359,.866]){o.rod(iC(s,t),iC(d,t),.043,.043,8);for(let n of[-1,0,1])e.use(`rope`,8021063).pillar(l,d.y+t+.021*n,u,.018,.097,.097,12)}s=d}}function pC(e,t){let{x:n,z:r}=xv,i=ny(n,r)+.47;fC(e,-9.55,3.128,-9.55,9.82,5),fC(e,-9.56,9.82,-5.04,13.15,4),fC(e,-9.55,3.128,-6.14,2.723,3);for(let e=0;e<5;e++){let n=X(-9.55,-5.04,(e+.5)/5),r=X(9.82,13.15,(e+.5)/5);t.circle(n,r,.485)}for(let t of rC){e.use(`wood`,0xb39b76,.86,-1,.38).box(n+t*.142,i,r,.265,.131,2.28),e.use(`wood`,8808776).box(n,i-.146,r+t*.752,.663,.129,.121);for(let a of rC)e.use(`wood`,6836791).pillar(n+a*.194,i-.754,r+t*.752,.562,.073,.078,9),e.use(`metal`,yS).pillar(n+a*.146,i+.062,r+t*.75,.012,.018,.021,9)}let a=$(n+.535,ny(n+.535,r-1.04)-.042,r-1.04),o=$(n-.113,i+1.04,r-1.218);e.use(`wood`,0xad9060,1.17).rod(a,o,.028,.022,13);let s=e=>a.clone().lerp(o,e);e.use(`metal`,yS).rod(a,s(.083),.03,.03,13),e.use(`rope`,9794130).rod(s(.838),s(.993),.03,.028,13);for(let t=0;t<4;t++){let n=.831+(t>>1)*.147+t%2*.009;e.use(`rope`,7294251).rod(s(n),s(n+.007),.033,.033,14)}}function mC(e,t){let{x:n,z:r,floor:i}=vv,a=cv(371);dS(e,a,n,i+.097,r,2.86,.399,1.974,.593,0,0,.46),e.use(`stone`,0xb4b6ad,1,.35,.61).lathe(n,i,r,[[.073,.787],[.154,.821],[.247,.899],[.267,.899],[.554,.992],[.644,1.022],[.731,1.043],[.762,1.04],[.818,.995],[.843,.97],[.852,.936],[.851,.866],[.816,.83],[.802,.828],[.637,.766],[.343,.668],[.341,0]],34,.638),e.use(`stone`,5468523,.73,.16,.931).lathe(n,i,r,[[.72,.804],[.74,.804],[.751,.808]],34,.637);for(let t of rC){let a=n+vv.spout+t*.153;e.use(`wood`,0x9e9357).pillar(a,i-.14,r-.74,1.765,.064,.061,14);for(let t=0;t<5;t++)e.use(`wood`,0xb2a474).pillar(a,i+.237+t*.307,r-.74,.024,.071,.069,12)}let o=$(n+vv.spout,i+1.469,r-.912),s=$(n+vv.spout,i+1.289,r-.034);e.use(`bamboo`,0xaa9a65).rod(o,s,.093,.083,32,!1);let c=$(0,-.2,.9798),l=s.clone().addScaledVector(c,.004),u=e.use(`bamboo`,0xe2be84),d=u.reserve(132);for(let[e,[t,n,r]]of[[.083,-.004,.33],[.08,0,.018],[.067,0,-.05],[.064,-.004,-.46]].entries())for(let i=0;i<=32;i++){let a=i/32*ov,o=$(Math.cos(a),Math.sin(a)*.9798,Math.sin(a)*.2),s=l.clone().addScaledVector(o,t).addScaledVector(c,n),f=c.clone().addScaledVector(o,r).normalize(),p=d+e*33+i;u.add(s,f,i/32,e*.046,1-.12*(e===3)),e&&i&&u.face(p-34,p-33,p,p-1)}e.use(`bamboo`,6443829,.71).rod(s.clone().lerp(o,.414),s,.065,.064,32,!1),e.use(`wood`,1906448,.24).rod(s.clone().lerp(o,.394),s.clone().lerp(o,.39),.066,.066,32);for(let t=0;t<14;t++){let t=a(0,ov),n=Math.cos(t),r=Math.sin(t),i=$(n*.071,r*.069,r*.014),o=l.clone().add(i);e.use(`bamboo`,0xe6bd84).rod(o,o.clone().addScaledVector(c,a(.004,.013)),.0017,74e-5,4,!1)}let f=n+vv.spout,p=r-.74;e.use(`bamboo`,9925711).rod($(f-.254,i+1.309,p),$(f+.254,i+1.309,p),.037,.036,15);for(let t of rC){let n=[],r=[];for(let e=0;e<3;e++)for(let a of rC)for(let o=0;o<=9;o++){let s=o/9,c=(s-.5)*ov*.5,l=1.433+t*(.113+.019*(e+(s+(a+1)*.5)*.5));n.push($(f+a*(.153+.072*Math.cos(c)),i+l,p+a*.072*Math.sin(c))),r.push(.0106)}e.use(`rope`,0xac8852).tube(n,r,7,!0)}for(let t of rC){let n=[],r=[];for(let e=0;e<=32;e++){let a=e/32*ov;n.push($(f+.147*t*Math.cos(a),i+1.434+.156*Math.sin(a),p+.078*t*Math.sin(a+.23))),r.push(.0079)}e.use(`rope`,9926740).tube(n,r,6,!0)}for(let t of[.15,.53,.94]){let n=e.use(`bamboo`,8483405,.88),r=.093-.01*t;n.tube([t-.013,t,t+.008,t+.021,t+.027].map(e=>o.clone().lerp(s,e)),[0,.005,.007,.006,0].map(e=>e+r),26,!1),e.use(`bamboo`,0xd9b381).rod(o.clone().lerp(s,t+.003),o.clone().lerp(s,t+.009),r+.0067,r+.0072,26,!1)}for(let t of[-1,1]){e.use(`wood`,0xc1aa6d).rod($(n+.425+t*.096,i+.879,r-.895),$(n+.425+t*.096,i+.879,r+.895),.028,.028,14);for(let a of rC){let o=n+.425+t*.096,s=r+.896*a;e.use(`endgrain`,0xbd9659).rod($(o,i+.879,s),$(o,i+.879,s+.006*a),.027,.025,14)}}let m=e.group();m.use(`bamboo`,0xcbac7b).lathe(0,0,0,[[0,0],[0,.124],[.003,.132],[.161,.148],[.168,.146],[.17,.138],[.168,.133],[.021,.116],[.02,0]],36),m.use(`bamboo`,0xd2ac72).rod($(0,.049,.097),$(0,.043,.886),.024,.018,11);for(let e of[.024,.13])m.use(`metal`,9200173).lathe(0,0,0,[[e-.001,.132+e*.097],[e,.135+e*.098],[e+.007,.135+e*.098],[e+.008,.132+e*.097]],36);m.flush();for(let t of rC){let a=n+t*1.269;e.use(`wood`,9200720).box(a,i+1.076,r-.931,.146,2.498,.146),e.use(`wood`,xS).beam($(a,i+2.064,r-.933),$(a,i+2.58,r-.083),.117,.132)}e.use(`wood`,xS).box(n,i+2.348,r-.942,3.149,.19,.18);for(let t=0;t<21;t++){let o=n+(t-10)*.167;e.use(`wood`,7755840,a(.88,1.24),0,.36).beam($(o,i+2.358,r-1.33),$(o,i+2.743,r+.346),.172,.106)}return e.use(`wood`,xS).box(n,i+2.672,r+.31,3.568,.178,.104),oC(e,t,n+1.07,i+1.908,r+.041,.72),e.flush(),m.root}function hC(e,t,n=0){return $(Math.cos(e)*t,n,Math.sin(e)*t)}function gC(e,t,n,r,i){let a=e.use(`bark`,0xe6d5b8,1.02,.52,.38);for(let e=0;e<9;e++){let o=ov*e/9+t(-.23,.23),s=n.clone().add(hC(o,.39*r,t(.56,1.58)*r)),c=n.clone().add(hC(o,1.05*r,.22*r)),l=n.clone().add(hC(o+t(-.35,.35),t(1.51,2.6)*r));l.y=ny(l.x,l.z)+.058;let u=n.clone().add(hC(o+t(-.31,.31),t(2.87,4.9)*r));u.y=ny(u.x,u.z)-.06;let d=t(.19,.58)*r;i?i([s,c,l,u],[d,d*.82,d*.55,.016]):a.tube([s,c,l,u],[d,d*.82,d*.55,.016],6,!1,1.4,.12)}}function _C(e,t,n,r,i,a,o){let s=$(n,ny(n,r)-.07,r),c=t(0,ov),l=t(.018,.068)*i,u=e.use(`bark`,0xf8f6ee,t(.93,1.58),.18,.21),d=e=>s.clone().add(hC(c,l*(.68*e+.34*e*e),i*e)),f=o?[[-.08,1.63],[.002,1.371],[.014,1.187],[.043,1.015],[.076,.94],[.142,.847],[.221,.77],[.32,.717],[.41,.66],[.54,.56],[.64,.45],[.81,.22],[1,.025]]:[[-.08,1.42],[.035,1.06],[.093,.91],[.22,.77],[.41,.66],[.64,.45],[.81,.22],[1,.025]],p=f.map(([e])=>d(e));u.tube(p,f.map(([,e])=>e*a),o?29:7,!1,o?1.62:2.7,.055),o&&gC(e,t,s,a);let m=t(.23,.52),h=!o&&n<-10.61&&r<18.7&&r>11.85,g=cv(Math.round(n*1926-r*3757)),_=o?37:22,v=t(.78,1.17),y=e.use(`bark`,0xdecdb3,.87,.08);for(let n=0;n<_;n++){let r=(n+t(-.28,.37))/_,s=X(m,.99,r),l=c+2.4*n+t(-.39,.39),u=Math.min(5.4,i*.205)*(.22+.83*(1-r)**.75)*v*t(.58,1.23),f=d(s),p=f.clone().add(hC(l,u*.38,t(-.21,.18)*u)),b=f.clone().add(hC(l+.07,u*.88,u*t(-.17,.29))),x=a*X(.112,.023,r);(o||h)&&y.tube([f,p,b],[x,x*.64,.008],5,!1);let S=o?5:3;for(let i=0;i<S;i++){let a=t(.1,.48)+.1*i,s=a<.41?f.clone().lerp(p,a/.41):p.clone().lerp(b,(a-.41)/.59),c=l+(i%2==0?1:-1)*t(.21,.94),d=u*t(.36,.72)*(o?1:1.45),m=s.clone().add(hC(c,d,t(-.65,.34)*d)),_=hC(c+av/2,d*t(.94,1.48),t(-.49,.55)*d),v=e.use(`cedar`,9546156,t(.54,1.51)*X(.64,1.26,r)),S=d*t(.03,.23);if(!h&&!(o&&n<7&&s.y<10.5))v.frond(s,m,_,S,.056*d,.29,.24);else{let e=s.clone().lerp(m,.412);e.y+=.261*S;let t=s.clone().lerp(m,.596);y.tube([s,e,t],[x*.449,.011,.0018],5,!1);let n=m.clone().sub(t).multiplyScalar(1.18),r=_.clone().multiplyScalar(.428);r.y-=.149*d;let i=t.clone().addScaledVector(r,.161),a=t.clone().addScaledVector(n,.192).addScaledVector(iy,.263*S),o=t.clone().lerp(a,.48).addScaledVector(r,-.012);y.tube([t,o,a],[.0061,.0042,.0011],5,!1),v.frond(i,i.clone().add(n),r,S*.684,.036*d,.51,.32,.036);let c=cv(Math.round(7126*t.z+8384*t.y));for(let e=0;e<(h?5:3);e++){let i=e%2==0?1:-1,o=t.clone().lerp(a,c(.07,.84)),s=n.clone().multiplyScalar(c(.32,.68)).addScaledVector(r,i*c(.058,.334));s.y-=c(.019,.155)*d;let l=r.clone().multiplyScalar(.39).applyAxisAngle(n.clone().normalize(),i*c(.17,1.34));o.addScaledVector(l,.155),v.frond(o,o.clone().add(s),l,S*c(.19,.38),.024*d,.49,.27)}if(h)for(let i=0;i<2;i++){let a=e.clone().lerp(t,i?.786:.441),o=n.clone().multiplyScalar(c(.289,.39)).addScaledVector(r,i?.135:-.178);o.y-=d*c(.049,.141);let s=r.clone().multiplyScalar(.34);s.y+=(i?-.243:.221)*d,a.addScaledVector(s,.163),v.frond(a,a.clone().add(o),s,S*c(.197,.365),.021*d,.53)}for(let n=0;n<6;n++){let r=s.clone().lerp(e,.11+n%3*.28).lerp(t,n>2?.372:0),i=t.clone().sub(s).multiplyScalar(g(.37,.72));i.addScaledVector(_,(n%2==0?.16:-.16)*g(.43,1.23)),i.y-=d*g(.032,.245);let a=_.clone().multiplyScalar(g(.258,.447));a.y+=g(-.233,.17)*d,v.frond(r,r.clone().add(i),a,S*g(.315,.718),.037*d,.43,.372)}}}}if(o)for(let e=0;e<19;e++){let e=t(.08,m+.043),n=d(e),r=t(0,ov),i=a*X(.94,.53,e),o=t(.12,1.13)**2,s=i*.84+(.079+.49*o)*Z(.061,.24,e),c=t(-.19,.47),l=n.clone().add(hC(r,s,c*s*.6)),u=.021+.071*o,f=n.clone().add(hC(r,i*.66,-.04)),p=f.clone().lerp(l,.422).addScaledVector(iy,.028);if(y.tube([f,p,l],[u*1.74,u,.53*u],7,!0,.77,.117),t()<.47){let e=t(.136,.499)*o,n=t(-.181,.198),i=l.clone().add(hC(r+.51,e,n));o>.275&&y.tube([l,l.clone().lerp(i,.51).addScaledVector(iy,-.036),i],[u*.52,.019,.005],6,!0)}}}function vC(e,t,n,r,i,a,o,s,c,l){let u=$(n,ny(n,r)-.064,r),d=i*t(.025,.045),f=cv(Math.round(n*991+r*1731)),p=e.use(`kaede`,0xf7f1eb,.84,.31,.24),m=u.clone().add(hC(c+.67,a*.108,i*.173)),h=u.clone().add(hC(c,a*.231,i*.31)),g=n===-5.617;if(g&&(m.z-=.053,h.z+=.132,h.x+=.121,h.y-=.097),s){let e=u.clone().lerp(m,.24).add(hC(c-.4,.081)),t=m.clone().lerp(h,.46).add(hC(c+.76,.064)),n=[u.clone().addScaledVector(iy,-.39),u,e,m,t,h],r=[1.59,1.36,1.04,.993,.885,.76].map(e=>e*d);l?l(n,r):p.tube(n,r,21,!0,1.54,.084)}else p.tube([u.clone().addScaledVector(iy,-.39),u,m,h],[d*1.42,d*1.26,d*.98,d*.77],7,!1,1.69,.107);s&&gC(e,t,u,d,l);let _=0;function v(n,r,c,d,m){let h=n.distanceTo(r),y=n.clone().lerp(r,t(.37,.69)).add(hC(m+av*.5,t(-.12,.12)*h,t(-.059,.15)*h));if(g&&d===2){let e=[.172,-.107,.074,-.091,.316,.178,-.094,.125][_];y.z+=e,y.x+=.247*Math.cos(_*2.383),(_===0||_===1)&&(y.y+=.361)}if(s||d>=1){let e=t(.68,.93);if(s&&d>0){let t=n.clone().lerp(y,.22).add(hC(m+.91,.052*h)),i=y.clone().lerp(r,.43).add(hC(m-.56,h*.018,h*.024)),a=[n,t,y,i,r],o=[1.297,1.008,e,.58,.47].map(e=>e*c);if(g){for(let e=0;e<o.length;e++)o[e]*=1.01-.116*e;i.z+=.161*Math.cos(_*1.36+m)}l?l(a,o):p.tube(a,o,d>=2?12:7,!0,1.23,.06)}else if(g){let e=n.clone().lerp(y,.47).add(hC(m+1.6,h*.116,h*.063)),t=y.clone().lerp(r,.314).add(hC(m-1.3,h*.052,-h*.041));p.tube([n,e,y,t,r],[c*.616,c*.51,c*.376,c*.217,.003],6,!1,1.04,.08)}else p.tube([n,y,r],[c,c*e,c*(d?.51:.16)],d>=2?8:5,!1,1.04,.08)}if(d>0){let e=s?3:2;for(let n=0;n<e;n++){let e=m+(n-1)*t(.67,1.44)+t(-.39,.39),o=n===0?y:r,s=a*t(.24,.51)*(d===2?1:.73),l=o.clone().add(hC(e,s,d===2?i*t(-.024,.23):i*t(-.09,.17)));g&&_===1&&(l.y+=d===2&&n===0?.722:.106,l.z+=.151),v(o,l,c*t(.29,.58),d-1,e)}return}let b=s?9:6;for(let n=0;n<b;n++){let c=m+t(-1.86,1.86),l=y.clone().lerp(r,t(-.27,1.25)),d=t(.17,.36)*a*(s?1:1.47),p=l.clone().add(hC(c,d*t(.62,1.2),d*t(-.56,.63))),h=hC(c+av/2,d*t(.84,1.31),d*t(-.77,.79)),g=t(.61,1.22)*X(.71,1.25,Z(.32,.93,(r.y-u.y)/i)),_=o>.69?0xffd88c:o>.29?0xffa778:0xffc2a2,v=e.use(`maple`,_,g,Math.min(1,o*t(.54,1.29)),0),b=d*t(-.12,.18),x=d*t(.044,.126),S=s&&p.y<8&&d>.61;if(v.frond(l,p,h,b,x,.49,.47,S?.218:0),S&&(n%2==0||l.y<4.4)){let e=l.clone().lerp(p,f(.072,.4)),t=hC(c+f(-.754,.824),d*f(.299,.669),d*f(-.62,-.173)),n=h.clone().multiplyScalar(f(.399,.788));n.y+=d*f(-.393,.486),v.frond(e,e.clone().add(t),n,b*.49,x*.83,.45,.41,.226)}}}let y=s?8:7;for(let e=0;e<y;e++){let n=c+e*2.4+t(-.3,.3),r=e===0||e===1?m:h,o=(e+.5)/y,s=r.clone().add(hC(n,a*t(.39,.88)*(1-o*.71),i*(.27+.41*o)));_=e,g&&(s.z+=[.172,.113,.128,-.04,.16,.236,.09,.13][e],e<2&&(s.y+=.184)),v(r,s,d*t(.29,.67),2,n)}}function yC(e,t,n){let r=cv(8279);for(let[i,a,o,s,c,l]of[[-4.61,9.69,24,.64,-1,0],[4.33,9.31,19,.49,-1,0],[5.94,5.44,8.51,2.58,.09,2.92],[-5.41,2.44,8.31,2.99,.68,-.61],[6.61,2.72,21,.51,-1,0],[-5.9,11.33,18,.41,-1,0],[-4.2,1.02,17.4,.36,-1,0],[-7.84,2.87,17.4,.42,-1,0],[8.55,6.96,9.7,3.8,.46,1.4],[3.91,13.64,7.65,3.69,.72,4.44],[-4.23,15.46,7.22,3.4,.24,.97],[-8.6,11.4,9.3,3.28,.043,3.81],[-5.617,-5.963,8.1,2.367,.15,3.62],[6.12,-5.79,8.24,2.52,.81,.13],[-.58,-12.26,9.22,3.53,.14,2.66],[6.47,-12.02,16.71,.52,-1,0],[8.41,-14.79,8.5,3.51,.19,-.8],[-4.28,-16.119,18.91,.71,-1,0],[-5.88,-16.72,6.5,3,.77,2.3],[9.84,-17.22,19,.78,-1,0],[-2.87,-18.68,14.8,.43,-1,0],[9.92,-21.38,7.93,2.67,.18,.69],[10.34,-6.46,17.43,.44,-1,0],[10.58,1.35,10.6,4.1,.088,-1.85]])c<0?_C(e,r,i,a,o,s,!0):vC(e,r,i,a,o,s,c,!0,l,n),t.circle(i,a,c<0?s*1.16:.38);e.flush();for(let t=-38;t<27;t+=10)for(let n=-20;n<27;n+=10){for(let i=0;i<21;i++){let i=n+r(0,10),a=t+r(0,10);i<9.84&&i>-10.69&&a<16.8&&a>-22.9||i<-8.8&&a<11.86&&a>-17.6||a<-22.9&&a>-25.2&&i>-2.23&&i<7.31||Math.abs(Ev(i)-a)<2.6&&i<14.1||i>23.7||a>28||(r()<.123?vC(e,r,i,a,r(5.1,11.49),r(2.7,4.34),r(.19,1),!1,r(0,ov)):_C(e,r,i,a,r(11,29),r(.17,.54),!1))}e.flush()}}function bC(e,t,n,r,i){let a=ny(n,r)-.017,o=e.use(`fern`,t()<.29?0xe3c684:0xa5bdab,t(.71,1.21));for(let e=0;e<8;e++){let s=e*2.4+t(-.42,.42),c=t(.38,.95)*i,l=$(n,a,r),u=l.clone().add(hC(s,c,i*t(.03,.57)));o.frond(l,u,hC(s+av*.5,c*.8,t(-.31,.31)*i),i*t(.17,.33),i*.099,.24,.54)}}function xC(e,t,n,r,i,a){let o=e.use(`grass`,a<.38?7635523:a<.6?0x9d9349:0xb69b61,t(.59,1.18)),s=ny(n,r)-.033,c=7+Math.floor(i*13);i*=X(.045,1,Z(.536,1.03,Math.hypot(n-yv.x,r-yv.z)));let l=$(),u=$(),d=i>.21&&ty(n,r)<2.1?4:2;for(let e=0;e<c;e++){let a=e*2.4+t(-.27,.27),c=Math.cos(a),f=Math.sin(a),p=i*t(.53,1.23),m=t(.18,.89)*p,h=t(.003,.014)*(.57+i),g=n+t(-.11,.11),_=r+t(-.11,.11);o.reserve(d*2+1);let v=m*m/p;for(let e=0;e<=d;e++){let t=e/d,n=g+c*m*t*t+.027*t*t,r=_+f*m*t*t,i=s+p*t-.74*v*t*t*t,a=h*(1-t**1.5),y=p*t*t*.203,b=.118+.87*t**.69;if(u.set(-c,.31+1.76*t*m/p,-f).normalize(),e<d){let s=o.add(l.set(n+f*a,i,r-c*a),u,0,t,b,y);o.add(l.set(n-f*a,i+.001,r+c*a),u,1,t,b,y),e&&o.face(s-2,s-1,s+1,s)}else{let e=o.add(l.set(n,i,r),u,.5,1,1.07,y);o.tri(e-2,e-1,e),d===4?o.reduce(7,e-8,e-7,e-4,e-7,e-3,e-4,e-4,e-3,e):p<.43&&o.reduce(3,e-4,e-3,e)}}}}function SC(e,t,n,r,i){Math.hypot(n-yv.x,r-yv.z)<.86&&(i*=.12);let a=$(n,ny(n,r)-.021,r),o=e.use(`grass`,9015370,.54),s=t(0,ov),c=a.clone().add(hC(s,i*.71,i*.923)),l=a.clone().lerp(c,.64).addScaledVector(iy,.087);o.tube([a,l,c],[.006,.0045,.002],4,!1);for(let n=0;n<9;n++){let r=t(.25,.86),o=n>3?l.clone().lerp(c,(n-3)*.163):a.clone().lerp(l,r),u=s+n*2.38+t(-.341,.38),d=i*t(.28,.643),f=d*t(.092,.154),p=o.clone().add(hC(u,d,t(-.49,.39)*d)),m=o.clone().lerp(p,.473).addScaledVector(iy,d*.204),h=hC(u+av*.5,f,t(-.06,.06)*d),g=t(.52,1.22),_=e.use(`grass`,t()<.16?0xa08a4d:5860401,g),v=_.reserve(18),y=hC(u+.4,.36,.8).normalize(),b=$(),x=u*.69+f*3;for(let e=0;e<=5;e++){let t=e/5,n=Math.sin(t*av),r=(.036+.964*n**.75)*(1.2-.37*t),i=o.clone().lerp(p,t);i.y+=n*(m.y-i.y)*.56-.041*d*t*t,i.addScaledVector(h,Math.sin(x)*.32*n);for(let a=-1;a<=1;a++){let o=r*a*(a<0?.839:1);b.copy(i).addScaledVector(h,o),b.y+=f*(.24*Math.abs(o)+a*.284*Math.sin(x+t*3.1)*r);let s=.428+.66*t+.13*n,c=_.add(b,y,(a+1)*.5,t,s*(a<0?.86:a?.976:1.14),t*d*.207);e&&a!==-1&&_.face(c-4,c-3,c,c-1)}}let S=v;_.reduce(20,S+1,S+8,S+6,S+6,S+8,S+9,S+8,S+11,S+9,S+9,S+11,S+16)}}function CC(e){let t=cv(62182),n=cv(965438);for(let r=-24;r<19;r+=6)for(let i=-12;i<12;i+=6){for(let n=0;n<369;n++){let n=i+t(0,6),a=r+t(0,6);if(mS(n,a)||Math.abs(Ev(n)-a)<2.58)continue;let o=Z(-.14,.92,ty(n,a));if(t()>o*.81)continue;let s=fv(n*.49,a*.68),c=(.08+.48*o*t(.17,1.08))*(1+.73*s);s>-.31&&t()<.184?bC(e,t,n,a,t(.31,.89)):xC(e,t,n,a,c,fv(n*.74,a*.78)+t(.14,.49))}for(let t=0;t<10;t++){let t=i+n(0,6),a=r+n(0,6);if(mS(t,a)||Math.abs(Ev(t)-a)<3.08||ty(t,a)<1.03||fv(t*.31,a*.49)<-.23)continue;let o=n(.27,.71);for(let r=0;r<9;r++)SC(e,n,t+n(-.55,.59),a+n(-.423,.419),o*n(.75,1.43))}e.flush()}}var wC=class{constructor(e=4){this.pool=e,this.queue=[],this.workers=[],this.workersResolve=[],this.workerStatus=0,this.workerCreator=null}_initWorker(e){if(!this.workers[e]){let t=this.workerCreator();t.addEventListener(`message`,this._onMessage.bind(this,e)),this.workers[e]=t}}_getIdleWorker(){for(let e=0;e<this.pool;e++)if(!(this.workerStatus&1<<e))return e;return-1}_onMessage(e,t){let n=this.workersResolve[e];if(n&&n(t),this.queue.length){let{resolve:t,msg:n,transfer:r}=this.queue.shift();this.workersResolve[e]=t,this.workers[e].postMessage(n,r)}else this.workerStatus^=1<<e}setWorkerCreator(e){this.workerCreator=e}setWorkerLimit(e){this.pool=e}postMessage(e,t){return new Promise(n=>{let r=this._getIdleWorker();r===-1?this.queue.push({resolve:n,msg:e,transfer:t}):(this._initWorker(r),this.workerStatus|=1<<r,this.workersResolve[r]=n,this.workers[r].postMessage(e,t))})}dispose(){this.workers.forEach(e=>e.terminate()),this.workersResolve.length=0,this.workers.length=0,this.queue.length=0,this.workerStatus=0}},TC=1000054e3,EC=0x3b9b9cf1,ew=0x3b9b9cf4,tw=0x3b9b9cf5,nw=1000066e3,rw=0x3b9bcbd4,iw=class{constructor(e,t,n,r){this._dataView=void 0,this._littleEndian=void 0,this._offset=void 0,this._dataView=new DataView(e.buffer,e.byteOffset+t,n),this._littleEndian=r,this._offset=0}_nextUint8(){let e=this._dataView.getUint8(this._offset);return this._offset+=1,e}_nextUint16(){let e=this._dataView.getUint16(this._offset,this._littleEndian);return this._offset+=2,e}_nextUint32(){let e=this._dataView.getUint32(this._offset,this._littleEndian);return this._offset+=4,e}_nextUint64(){let e=this._dataView.getUint32(this._offset,this._littleEndian)+2**32*this._dataView.getUint32(this._offset+4,this._littleEndian);return this._offset+=8,e}_nextInt32(){let e=this._dataView.getInt32(this._offset,this._littleEndian);return this._offset+=4,e}_nextUint8Array(e){let t=new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+this._offset,e);return this._offset+=e,t}_skip(e){return this._offset+=e,this}_scan(e,t=0){let n=this._offset,r=0;for(;this._dataView.getUint8(this._offset)!==t&&r<e;)r++,this._offset++;return r<e&&this._offset++,new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+n,r)}};new Uint8Array([0]);var aw=[171,75,84,88,32,50,48,187,13,10,26,10];function ow(e){return new TextDecoder().decode(e)}function sw(e){let t=new Uint8Array(e.buffer,e.byteOffset,aw.length);if(t[0]!==aw[0]||t[1]!==aw[1]||t[2]!==aw[2]||t[3]!==aw[3]||t[4]!==aw[4]||t[5]!==aw[5]||t[6]!==aw[6]||t[7]!==aw[7]||t[8]!==aw[8]||t[9]!==aw[9]||t[10]!==aw[10]||t[11]!==aw[11])throw Error(`Missing KTX 2.0 identifier.`);let n={vkFormat:0,typeSize:1,pixelWidth:0,pixelHeight:0,pixelDepth:0,layerCount:0,faceCount:1,levelCount:0,supercompressionScheme:0,levels:[],dataFormatDescriptor:[{vendorId:0,descriptorType:0,versionNumber:2,colorModel:0,colorPrimaries:1,transferFunction:2,flags:0,texelBlockDimension:[0,0,0,0],bytesPlane:[0,0,0,0,0,0,0,0],samples:[]}],keyValue:{},globalData:null},r=17*Uint32Array.BYTES_PER_ELEMENT,i=new iw(e,aw.length,r,!0);n.vkFormat=i._nextUint32(),n.typeSize=i._nextUint32(),n.pixelWidth=i._nextUint32(),n.pixelHeight=i._nextUint32(),n.pixelDepth=i._nextUint32(),n.layerCount=i._nextUint32(),n.faceCount=i._nextUint32(),n.levelCount=i._nextUint32(),n.supercompressionScheme=i._nextUint32();let a=i._nextUint32(),o=i._nextUint32(),s=i._nextUint32(),c=i._nextUint32(),l=i._nextUint64(),u=i._nextUint64(),d=3*Math.max(n.levelCount,1)*8,f=new iw(e,aw.length+r,d,!0);for(let t=0,r=Math.max(n.levelCount,1);t<r;t++)n.levels.push({levelData:new Uint8Array(e.buffer,e.byteOffset+f._nextUint64(),f._nextUint64()),uncompressedByteLength:f._nextUint64()});let p=new iw(e,a,o,!0);p._skip(4);let m=p._nextUint16(),h=p._nextUint16(),g=p._nextUint16(),_=p._nextUint16(),v={vendorId:m,descriptorType:h,versionNumber:g,colorModel:p._nextUint8(),colorPrimaries:p._nextUint8(),transferFunction:p._nextUint8(),flags:p._nextUint8(),texelBlockDimension:[p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8()],bytesPlane:[p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8()],samples:[]},y=(_/4-6)/4;for(let e=0;e<y;e++){let t={bitOffset:p._nextUint16(),bitLength:p._nextUint8(),channelType:p._nextUint8(),samplePosition:[p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8()],sampleLower:-1/0,sampleUpper:1/0};64&t.channelType?(t.sampleLower=p._nextInt32(),t.sampleUpper=p._nextInt32()):(t.sampleLower=p._nextUint32(),t.sampleUpper=p._nextUint32()),v.samples[e]=t}n.dataFormatDescriptor.length=0,n.dataFormatDescriptor.push(v);let b=new iw(e,s,c,!0);for(;b._offset<c;){let e=b._nextUint32(),t=b._scan(e),r=ow(t);if(n.keyValue[r]=b._nextUint8Array(e-t.byteLength-1),r.match(/^ktx/i)){let e=ow(n.keyValue[r]);n.keyValue[r]=e.substring(0,e.lastIndexOf(`\0`))}b._skip(e%4?4-e%4:0)}if(u<=0)return n;let x=new iw(e,l,u,!0),S=x._nextUint16(),C=x._nextUint16(),w=x._nextUint32(),T=x._nextUint32(),E=x._nextUint32(),D=x._nextUint32(),O=[];for(let e=0,t=Math.max(n.levelCount,1);e<t;e++)O.push({imageFlags:x._nextUint32(),rgbSliceByteOffset:x._nextUint32(),rgbSliceByteLength:x._nextUint32(),alphaSliceByteOffset:x._nextUint32(),alphaSliceByteLength:x._nextUint32()});let k=l+x._offset,A=k+w,j=A+T,M=j+E;return n.globalData={endpointCount:S,selectorCount:C,imageDescs:O,endpointsData:new Uint8Array(e.buffer,e.byteOffset+k,w),selectorsData:new Uint8Array(e.buffer,e.byteOffset+A,T),tablesData:new Uint8Array(e.buffer,e.byteOffset+j,E),extendedData:new Uint8Array(e.buffer,e.byteOffset+M,D)},n}var cw,lw,uw,dw={env:{emscripten_notify_memory_growth:function(e){uw=new Uint8Array(lw.exports.memory.buffer)}}},fw=class{init(){return cw||=typeof fetch<`u`?fetch(`data:application/wasm;base64,`+pw).then(e=>e.arrayBuffer()).then(e=>WebAssembly.instantiate(e,dw)).then(this._init):WebAssembly.instantiate(Buffer.from(pw,`base64`),dw).then(this._init)}_init(e){lw=e.instance,dw.env.emscripten_notify_memory_growth(0)}decode(e,t=0){if(!lw)throw Error(`ZSTDDecoder: Await .init() before decoding.`);let n=e.byteLength,r=lw.exports.malloc(n);uw.set(e,r),t||=Number(lw.exports.ZSTD_findDecompressedSize(r,n));let i=lw.exports.malloc(t),a=lw.exports.ZSTD_decompress(i,t,r,n),o=uw.slice(i,i+a);return lw.exports.free(r),lw.exports.free(i),o}},pw=`AGFzbQEAAAABpQEVYAF/AX9gAn9/AGADf39/AX9gBX9/f39/AX9gAX8AYAJ/fwF/YAR/f39/AX9gA39/fwBgBn9/f39/fwF/YAd/f39/f39/AX9gAn9/AX5gAn5+AX5gAABgBX9/f39/AGAGf39/f39/AGAIf39/f39/f38AYAl/f39/f39/f38AYAABf2AIf39/f39/f38Bf2ANf39/f39/f39/f39/fwF/YAF/AX4CJwEDZW52H2Vtc2NyaXB0ZW5fbm90aWZ5X21lbW9yeV9ncm93dGgABANpaAEFAAAFAgEFCwACAQABAgIFBQcAAwABDgsBAQcAEhMHAAUBDAQEAAANBwQCAgYCBAgDAwMDBgEACQkHBgICAAYGAgQUBwYGAwIGAAMCAQgBBwUGCgoEEQAEBAEIAwgDBQgDEA8IAAcABAUBcAECAgUEAQCAAgYJAX8BQaCgwAILB2AHBm1lbW9yeQIABm1hbGxvYwAoBGZyZWUAJgxaU1REX2lzRXJyb3IAaBlaU1REX2ZpbmREZWNvbXByZXNzZWRTaXplAFQPWlNURF9kZWNvbXByZXNzAEoGX3N0YXJ0ACQJBwEAQQELASQKussBaA8AIAAgACgCBCABajYCBAsZACAAKAIAIAAoAgRBH3F0QQAgAWtBH3F2CwgAIABBiH9LC34BBH9BAyEBIAAoAgQiA0EgTQRAIAAoAggiASAAKAIQTwRAIAAQDQ8LIAAoAgwiAiABRgRAQQFBAiADQSBJGw8LIAAgASABIAJrIANBA3YiBCABIARrIAJJIgEbIgJrIgQ2AgggACADIAJBA3RrNgIEIAAgBCgAADYCAAsgAQsUAQF/IAAgARACIQIgACABEAEgAgv3AQECfyACRQRAIABCADcCACAAQQA2AhAgAEIANwIIQbh/DwsgACABNgIMIAAgAUEEajYCECACQQRPBEAgACABIAJqIgFBfGoiAzYCCCAAIAMoAAA2AgAgAUF/ai0AACIBBEAgAEEIIAEQFGs2AgQgAg8LIABBADYCBEF/DwsgACABNgIIIAAgAS0AACIDNgIAIAJBfmoiBEEBTQRAIARBAWtFBEAgACABLQACQRB0IANyIgM2AgALIAAgAS0AAUEIdCADajYCAAsgASACakF/ai0AACIBRQRAIABBADYCBEFsDwsgAEEoIAEQFCACQQN0ams2AgQgAgsWACAAIAEpAAA3AAAgACABKQAINwAICy8BAX8gAUECdEGgHWooAgAgACgCAEEgIAEgACgCBGprQR9xdnEhAiAAIAEQASACCyEAIAFCz9bTvtLHq9lCfiAAfEIfiUKHla+vmLbem55/fgsdAQF/IAAoAgggACgCDEYEfyAAKAIEQSBGBUEACwuCBAEDfyACQYDAAE8EQCAAIAEgAhBnIAAPCyAAIAJqIQMCQCAAIAFzQQNxRQRAAkAgAkEBSARAIAAhAgwBCyAAQQNxRQRAIAAhAgwBCyAAIQIDQCACIAEtAAA6AAAgAUEBaiEBIAJBAWoiAiADTw0BIAJBA3ENAAsLAkAgA0F8cSIEQcAASQ0AIAIgBEFAaiIFSw0AA0AgAiABKAIANgIAIAIgASgCBDYCBCACIAEoAgg2AgggAiABKAIMNgIMIAIgASgCEDYCECACIAEoAhQ2AhQgAiABKAIYNgIYIAIgASgCHDYCHCACIAEoAiA2AiAgAiABKAIkNgIkIAIgASgCKDYCKCACIAEoAiw2AiwgAiABKAIwNgIwIAIgASgCNDYCNCACIAEoAjg2AjggAiABKAI8NgI8IAFBQGshASACQUBrIgIgBU0NAAsLIAIgBE8NAQNAIAIgASgCADYCACABQQRqIQEgAkEEaiICIARJDQALDAELIANBBEkEQCAAIQIMAQsgA0F8aiIEIABJBEAgACECDAELIAAhAgNAIAIgAS0AADoAACACIAEtAAE6AAEgAiABLQACOgACIAIgAS0AAzoAAyABQQRqIQEgAkEEaiICIARNDQALCyACIANJBEADQCACIAEtAAA6AAAgAUEBaiEBIAJBAWoiAiADRw0ACwsgAAsMACAAIAEpAAA3AAALQQECfyAAKAIIIgEgACgCEEkEQEEDDwsgACAAKAIEIgJBB3E2AgQgACABIAJBA3ZrIgE2AgggACABKAAANgIAQQALDAAgACABKAIANgAAC/cCAQJ/AkAgACABRg0AAkAgASACaiAASwRAIAAgAmoiBCABSw0BCyAAIAEgAhALDwsgACABc0EDcSEDAkACQCAAIAFJBEAgAwRAIAAhAwwDCyAAQQNxRQRAIAAhAwwCCyAAIQMDQCACRQ0EIAMgAS0AADoAACABQQFqIQEgAkF/aiECIANBAWoiA0EDcQ0ACwwBCwJAIAMNACAEQQNxBEADQCACRQ0FIAAgAkF/aiICaiIDIAEgAmotAAA6AAAgA0EDcQ0ACwsgAkEDTQ0AA0AgACACQXxqIgJqIAEgAmooAgA2AgAgAkEDSw0ACwsgAkUNAgNAIAAgAkF/aiICaiABIAJqLQAAOgAAIAINAAsMAgsgAkEDTQ0AIAIhBANAIAMgASgCADYCACABQQRqIQEgA0EEaiEDIARBfGoiBEEDSw0ACyACQQNxIQILIAJFDQADQCADIAEtAAA6AAAgA0EBaiEDIAFBAWohASACQX9qIgINAAsLIAAL8wICAn8BfgJAIAJFDQAgACACaiIDQX9qIAE6AAAgACABOgAAIAJBA0kNACADQX5qIAE6AAAgACABOgABIANBfWogAToAACAAIAE6AAIgAkEHSQ0AIANBfGogAToAACAAIAE6AAMgAkEJSQ0AIABBACAAa0EDcSIEaiIDIAFB/wFxQYGChAhsIgE2AgAgAyACIARrQXxxIgRqIgJBfGogATYCACAEQQlJDQAgAyABNgIIIAMgATYCBCACQXhqIAE2AgAgAkF0aiABNgIAIARBGUkNACADIAE2AhggAyABNgIUIAMgATYCECADIAE2AgwgAkFwaiABNgIAIAJBbGogATYCACACQWhqIAE2AgAgAkFkaiABNgIAIAQgA0EEcUEYciIEayICQSBJDQAgAa0iBUIghiAFhCEFIAMgBGohAQNAIAEgBTcDGCABIAU3AxAgASAFNwMIIAEgBTcDACABQSBqIQEgAkFgaiICQR9LDQALCyAACy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAIajYCACADCy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAFajYCACADCx8AIAAgASACKAIEEAg2AgAgARAEGiAAIAJBCGo2AgQLCAAgAGdBH3MLugUBDX8jAEEQayIKJAACfyAEQQNNBEAgCkEANgIMIApBDGogAyAEEAsaIAAgASACIApBDGpBBBAVIgBBbCAAEAMbIAAgACAESxsMAQsgAEEAIAEoAgBBAXRBAmoQECENQVQgAygAACIGQQ9xIgBBCksNABogAiAAQQVqNgIAIAMgBGoiAkF8aiEMIAJBeWohDiACQXtqIRAgAEEGaiELQQQhBSAGQQR2IQRBICAAdCIAQQFyIQkgASgCACEPQQAhAiADIQYCQANAIAlBAkggAiAPS3JFBEAgAiEHAkAgCARAA0AgBEH//wNxQf//A0YEQCAHQRhqIQcgBiAQSQR/IAZBAmoiBigAACAFdgUgBUEQaiEFIARBEHYLIQQMAQsLA0AgBEEDcSIIQQNGBEAgBUECaiEFIARBAnYhBCAHQQNqIQcMAQsLIAcgCGoiByAPSw0EIAVBAmohBQNAIAIgB0kEQCANIAJBAXRqQQA7AQAgAkEBaiECDAELCyAGIA5LQQAgBiAFQQN1aiIHIAxLG0UEQCAHKAAAIAVBB3EiBXYhBAwCCyAEQQJ2IQQLIAYhBwsCfyALQX9qIAQgAEF/anEiBiAAQQF0QX9qIgggCWsiEUkNABogBCAIcSIEQQAgESAEIABIG2shBiALCyEIIA0gAkEBdGogBkF/aiIEOwEAIAlBASAGayAEIAZBAUgbayEJA0AgCSAASARAIABBAXUhACALQX9qIQsMAQsLAn8gByAOS0EAIAcgBSAIaiIFQQN1aiIGIAxLG0UEQCAFQQdxDAELIAUgDCIGIAdrQQN0awshBSACQQFqIQIgBEUhCCAGKAAAIAVBH3F2IQQMAQsLQWwgCUEBRyAFQSBKcg0BGiABIAJBf2o2AgAgBiAFQQdqQQN1aiADawwBC0FQCyEAIApBEGokACAACwkAQQFBBSAAGwsMACAAIAEoAAA2AAALqgMBCn8jAEHwAGsiCiQAIAJBAWohDiAAQQhqIQtBgIAEIAVBf2p0QRB1IQxBACECQQEhBkEBIAV0IglBf2oiDyEIA0AgAiAORkUEQAJAIAEgAkEBdCINai8BACIHQf//A0YEQCALIAhBA3RqIAI2AgQgCEF/aiEIQQEhBwwBCyAGQQAgDCAHQRB0QRB1ShshBgsgCiANaiAHOwEAIAJBAWohAgwBCwsgACAFNgIEIAAgBjYCACAJQQN2IAlBAXZqQQNqIQxBACEAQQAhBkEAIQIDQCAGIA5GBEADQAJAIAAgCUYNACAKIAsgAEEDdGoiASgCBCIGQQF0aiICIAIvAQAiAkEBajsBACABIAUgAhAUayIIOgADIAEgAiAIQf8BcXQgCWs7AQAgASAEIAZBAnQiAmooAgA6AAIgASACIANqKAIANgIEIABBAWohAAwBCwsFIAEgBkEBdGouAQAhDUEAIQcDQCAHIA1ORQRAIAsgAkEDdGogBjYCBANAIAIgDGogD3EiAiAISw0ACyAHQQFqIQcMAQsLIAZBAWohBgwBCwsgCkHwAGokAAsjAEIAIAEQCSAAhUKHla+vmLbem55/fkLj3MqV/M7y9YV/fAsQACAAQn43AwggACABNgIACyQBAX8gAARAIAEoAgQiAgRAIAEoAgggACACEQEADwsgABAmCwsfACAAIAEgAi8BABAINgIAIAEQBBogACACQQRqNgIEC0oBAX9BoCAoAgAiASAAaiIAQX9MBEBBiCBBMDYCAEF/DwsCQCAAPwBBEHRNDQAgABBmDQBBiCBBMDYCAEF/DwtBoCAgADYCACABC9cBAQh/Qbp/IQoCQCACKAIEIgggAigCACIJaiIOIAEgAGtLDQBBbCEKIAkgBCADKAIAIgtrSw0AIAAgCWoiBCACKAIIIgxrIQ0gACABQWBqIg8gCyAJQQAQKSADIAkgC2o2AgACQAJAIAwgBCAFa00EQCANIQUMAQsgDCAEIAZrSw0CIAcgDSAFayIAaiIBIAhqIAdNBEAgBCABIAgQDxoMAgsgBCABQQAgAGsQDyEBIAIgACAIaiIINgIEIAEgAGshBAsgBCAPIAUgCEEBECkLIA4hCgsgCgubAgEBfyMAQYABayINJAAgDSADNgJ8AkAgAkEDSwRAQX8hCQwBCwJAAkACQAJAIAJBAWsOAwADAgELIAZFBEBBuH8hCQwEC0FsIQkgBS0AACICIANLDQMgACAHIAJBAnQiAmooAgAgAiAIaigCABA7IAEgADYCAEEBIQkMAwsgASAJNgIAQQAhCQwCCyAKRQRAQWwhCQwCC0EAIQkgC0UgDEEZSHINAUEIIAR0QQhqIQBBACECA0AgAiAATw0CIAJBQGshAgwAAAsAC0FsIQkgDSANQfwAaiANQfgAaiAFIAYQFSICEAMNACANKAJ4IgMgBEsNACAAIA0gDSgCfCAHIAggAxAYIAEgADYCACACIQkLIA1BgAFqJAAgCQsLACAAIAEgAhALGgsQACAALwAAIAAtAAJBEHRyCy8AAn9BuH8gAUEISQ0AGkFyIAAoAAQiAEF3Sw0AGkG4fyAAQQhqIgAgACABSxsLCwkAIAAgATsAAAsDAAELigYBBX8gACAAKAIAIgVBfnE2AgBBACAAIAVBAXZqQYQgKAIAIgQgAEYbIQECQAJAIAAoAgQiAkUNACACKAIAIgNBAXENACACQQhqIgUgA0EBdkF4aiIDQQggA0EISxtnQR9zQQJ0QYAfaiIDKAIARgRAIAMgAigCDDYCAAsgAigCCCIDBEAgAyACKAIMNgIECyACKAIMIgMEQCADIAIoAgg2AgALIAIgAigCACAAKAIAQX5xajYCAEGEICEAAkACQCABRQ0AIAEgAjYCBCABKAIAIgNBAXENASADQQF2QXhqIgNBCCADQQhLG2dBH3NBAnRBgB9qIgMoAgAgAUEIakYEQCADIAEoAgw2AgALIAEoAggiAwRAIAMgASgCDDYCBAsgASgCDCIDBEAgAyABKAIINgIAQYQgKAIAIQQLIAIgAigCACABKAIAQX5xajYCACABIARGDQAgASABKAIAQQF2akEEaiEACyAAIAI2AgALIAIoAgBBAXZBeGoiAEEIIABBCEsbZ0Efc0ECdEGAH2oiASgCACEAIAEgBTYCACACIAA2AgwgAkEANgIIIABFDQEgACAFNgIADwsCQCABRQ0AIAEoAgAiAkEBcQ0AIAJBAXZBeGoiAkEIIAJBCEsbZ0Efc0ECdEGAH2oiAigCACABQQhqRgRAIAIgASgCDDYCAAsgASgCCCICBEAgAiABKAIMNgIECyABKAIMIgIEQCACIAEoAgg2AgBBhCAoAgAhBAsgACAAKAIAIAEoAgBBfnFqIgI2AgACQCABIARHBEAgASABKAIAQQF2aiAANgIEIAAoAgAhAgwBC0GEICAANgIACyACQQF2QXhqIgFBCCABQQhLG2dBH3NBAnRBgB9qIgIoAgAhASACIABBCGoiAjYCACAAIAE2AgwgAEEANgIIIAFFDQEgASACNgIADwsgBUEBdkF4aiIBQQggAUEISxtnQR9zQQJ0QYAfaiICKAIAIQEgAiAAQQhqIgI2AgAgACABNgIMIABBADYCCCABRQ0AIAEgAjYCAAsLDgAgAARAIABBeGoQJQsLgAIBA38CQCAAQQ9qQXhxQYQgKAIAKAIAQQF2ayICEB1Bf0YNAAJAQYQgKAIAIgAoAgAiAUEBcQ0AIAFBAXZBeGoiAUEIIAFBCEsbZ0Efc0ECdEGAH2oiASgCACAAQQhqRgRAIAEgACgCDDYCAAsgACgCCCIBBEAgASAAKAIMNgIECyAAKAIMIgFFDQAgASAAKAIINgIAC0EBIQEgACAAKAIAIAJBAXRqIgI2AgAgAkEBcQ0AIAJBAXZBeGoiAkEIIAJBCEsbZ0Efc0ECdEGAH2oiAygCACECIAMgAEEIaiIDNgIAIAAgAjYCDCAAQQA2AgggAkUNACACIAM2AgALIAELtwIBA38CQAJAIABBASAAGyICEDgiAA0AAkACQEGEICgCACIARQ0AIAAoAgAiA0EBcQ0AIAAgA0EBcjYCACADQQF2QXhqIgFBCCABQQhLG2dBH3NBAnRBgB9qIgEoAgAgAEEIakYEQCABIAAoAgw2AgALIAAoAggiAQRAIAEgACgCDDYCBAsgACgCDCIBBEAgASAAKAIINgIACyACECchAkEAIQFBhCAoAgAhACACDQEgACAAKAIAQX5xNgIAQQAPCyACQQ9qQXhxIgMQHSICQX9GDQIgAkEHakF4cSIAIAJHBEAgACACaxAdQX9GDQMLAkBBhCAoAgAiAUUEQEGAICAANgIADAELIAAgATYCBAtBhCAgADYCACAAIANBAXRBAXI2AgAMAQsgAEUNAQsgAEEIaiEBCyABC7kDAQJ/IAAgA2ohBQJAIANBB0wEQANAIAAgBU8NAiAAIAItAAA6AAAgAEEBaiEAIAJBAWohAgwAAAsACyAEQQFGBEACQCAAIAJrIgZBB00EQCAAIAItAAA6AAAgACACLQABOgABIAAgAi0AAjoAAiAAIAItAAM6AAMgAEEEaiACIAZBAnQiBkHAHmooAgBqIgIQFyACIAZB4B5qKAIAayECDAELIAAgAhAMCyACQQhqIQIgAEEIaiEACwJAAkACQAJAIAUgAU0EQCAAIANqIQEgBEEBRyAAIAJrQQ9Kcg0BA0AgACACEAwgAkEIaiECIABBCGoiACABSQ0ACwwFCyAAIAFLBEAgACEBDAQLIARBAUcgACACa0EPSnINASAAIQMgAiEEA0AgAyAEEAwgBEEIaiEEIANBCGoiAyABSQ0ACwwCCwNAIAAgAhAHIAJBEGohAiAAQRBqIgAgAUkNAAsMAwsgACEDIAIhBANAIAMgBBAHIARBEGohBCADQRBqIgMgAUkNAAsLIAIgASAAa2ohAgsDQCABIAVPDQEgASACLQAAOgAAIAFBAWohASACQQFqIQIMAAALAAsLQQECfyAAIAAoArjgASIDNgLE4AEgACgCvOABIQQgACABNgK84AEgACABIAJqNgK44AEgACABIAQgA2tqNgLA4AELpgEBAX8gACAAKALs4QEQFjYCyOABIABCADcD+OABIABCADcDuOABIABBwOABakIANwMAIABBqNAAaiIBQYyAgOAANgIAIABBADYCmOIBIABCADcDiOEBIABCAzcDgOEBIABBrNABakHgEikCADcCACAAQbTQAWpB6BIoAgA2AgAgACABNgIMIAAgAEGYIGo2AgggACAAQaAwajYCBCAAIABBEGo2AgALYQEBf0G4fyEDAkAgAUEDSQ0AIAIgABAhIgFBA3YiADYCCCACIAFBAXE2AgQgAiABQQF2QQNxIgM2AgACQCADQX9qIgFBAksNAAJAIAFBAWsOAgEAAgtBbA8LIAAhAwsgAwsMACAAIAEgAkEAEC4LiAQCA38CfiADEBYhBCAAQQBBKBAQIQAgBCACSwRAIAQPCyABRQRAQX8PCwJAAkAgA0EBRg0AIAEoAAAiBkGo6r5pRg0AQXYhAyAGQXBxQdDUtMIBRw0BQQghAyACQQhJDQEgAEEAQSgQECEAIAEoAAQhASAAQQE2AhQgACABrTcDAEEADwsgASACIAMQLyIDIAJLDQAgACADNgIYQXIhAyABIARqIgVBf2otAAAiAkEIcQ0AIAJBIHEiBkUEQEFwIQMgBS0AACIFQacBSw0BIAVBB3GtQgEgBUEDdkEKaq2GIgdCA4h+IAd8IQggBEEBaiEECyACQQZ2IQMgAkECdiEFAkAgAkEDcUF/aiICQQJLBEBBACECDAELAkACQAJAIAJBAWsOAgECAAsgASAEai0AACECIARBAWohBAwCCyABIARqLwAAIQIgBEECaiEEDAELIAEgBGooAAAhAiAEQQRqIQQLIAVBAXEhBQJ+AkACQAJAIANBf2oiA0ECTQRAIANBAWsOAgIDAQtCfyAGRQ0DGiABIARqMQAADAMLIAEgBGovAACtQoACfAwCCyABIARqKAAArQwBCyABIARqKQAACyEHIAAgBTYCICAAIAI2AhwgACAHNwMAQQAhAyAAQQA2AhQgACAHIAggBhsiBzcDCCAAIAdCgIAIIAdCgIAIVBs+AhALIAMLWwEBf0G4fyEDIAIQFiICIAFNBH8gACACakF/ai0AACIAQQNxQQJ0QaAeaigCACACaiAAQQZ2IgFBAnRBsB5qKAIAaiAAQSBxIgBFaiABRSAAQQV2cWoFQbh/CwsdACAAKAKQ4gEQWiAAQQA2AqDiASAAQgA3A5DiAQu1AwEFfyMAQZACayIKJABBuH8hBgJAIAVFDQAgBCwAACIIQf8BcSEHAkAgCEF/TARAIAdBgn9qQQF2IgggBU8NAkFsIQYgB0GBf2oiBUGAAk8NAiAEQQFqIQdBACEGA0AgBiAFTwRAIAUhBiAIIQcMAwUgACAGaiAHIAZBAXZqIgQtAABBBHY6AAAgACAGQQFyaiAELQAAQQ9xOgAAIAZBAmohBgwBCwAACwALIAcgBU8NASAAIARBAWogByAKEFMiBhADDQELIAYhBEEAIQYgAUEAQTQQECEJQQAhBQNAIAQgBkcEQCAAIAZqIggtAAAiAUELSwRAQWwhBgwDBSAJIAFBAnRqIgEgASgCAEEBajYCACAGQQFqIQZBASAILQAAdEEBdSAFaiEFDAILAAsLQWwhBiAFRQ0AIAUQFEEBaiIBQQxLDQAgAyABNgIAQQFBASABdCAFayIDEBQiAXQgA0cNACAAIARqIAFBAWoiADoAACAJIABBAnRqIgAgACgCAEEBajYCACAJKAIEIgBBAkkgAEEBcXINACACIARBAWo2AgAgB0EBaiEGCyAKQZACaiQAIAYLxhEBDH8jAEHwAGsiBSQAQWwhCwJAIANBCkkNACACLwAAIQogAi8AAiEJIAIvAAQhByAFQQhqIAQQDgJAIAMgByAJIApqakEGaiIMSQ0AIAUtAAohCCAFQdgAaiACQQZqIgIgChAGIgsQAw0BIAVBQGsgAiAKaiICIAkQBiILEAMNASAFQShqIAIgCWoiAiAHEAYiCxADDQEgBUEQaiACIAdqIAMgDGsQBiILEAMNASAAIAFqIg9BfWohECAEQQRqIQZBASELIAAgAUEDakECdiIDaiIMIANqIgIgA2oiDiEDIAIhBCAMIQcDQCALIAMgEElxBEAgACAGIAVB2ABqIAgQAkECdGoiCS8BADsAACAFQdgAaiAJLQACEAEgCS0AAyELIAcgBiAFQUBrIAgQAkECdGoiCS8BADsAACAFQUBrIAktAAIQASAJLQADIQogBCAGIAVBKGogCBACQQJ0aiIJLwEAOwAAIAVBKGogCS0AAhABIAktAAMhCSADIAYgBUEQaiAIEAJBAnRqIg0vAQA7AAAgBUEQaiANLQACEAEgDS0AAyENIAAgC2oiCyAGIAVB2ABqIAgQAkECdGoiAC8BADsAACAFQdgAaiAALQACEAEgAC0AAyEAIAcgCmoiCiAGIAVBQGsgCBACQQJ0aiIHLwEAOwAAIAVBQGsgBy0AAhABIActAAMhByAEIAlqIgkgBiAFQShqIAgQAkECdGoiBC8BADsAACAFQShqIAQtAAIQASAELQADIQQgAyANaiIDIAYgBUEQaiAIEAJBAnRqIg0vAQA7AAAgBUEQaiANLQACEAEgACALaiEAIAcgCmohByAEIAlqIQQgAyANLQADaiEDIAVB2ABqEA0gBUFAaxANciAFQShqEA1yIAVBEGoQDXJFIQsMAQsLIAQgDksgByACS3INAEFsIQsgACAMSw0BIAxBfWohCQNAQQAgACAJSSAFQdgAahAEGwRAIAAgBiAFQdgAaiAIEAJBAnRqIgovAQA7AAAgBUHYAGogCi0AAhABIAAgCi0AA2oiACAGIAVB2ABqIAgQAkECdGoiCi8BADsAACAFQdgAaiAKLQACEAEgACAKLQADaiEADAEFIAxBfmohCgNAIAVB2ABqEAQgACAKS3JFBEAgACAGIAVB2ABqIAgQAkECdGoiCS8BADsAACAFQdgAaiAJLQACEAEgACAJLQADaiEADAELCwNAIAAgCk0EQCAAIAYgBUHYAGogCBACQQJ0aiIJLwEAOwAAIAVB2ABqIAktAAIQASAAIAktAANqIQAMAQsLAkAgACAMTw0AIAAgBiAFQdgAaiAIEAIiAEECdGoiDC0AADoAACAMLQADQQFGBEAgBUHYAGogDC0AAhABDAELIAUoAlxBH0sNACAFQdgAaiAGIABBAnRqLQACEAEgBSgCXEEhSQ0AIAVBIDYCXAsgAkF9aiEMA0BBACAHIAxJIAVBQGsQBBsEQCAHIAYgBUFAayAIEAJBAnRqIgAvAQA7AAAgBUFAayAALQACEAEgByAALQADaiIAIAYgBUFAayAIEAJBAnRqIgcvAQA7AAAgBUFAayAHLQACEAEgACAHLQADaiEHDAEFIAJBfmohDANAIAVBQGsQBCAHIAxLckUEQCAHIAYgBUFAayAIEAJBAnRqIgAvAQA7AAAgBUFAayAALQACEAEgByAALQADaiEHDAELCwNAIAcgDE0EQCAHIAYgBUFAayAIEAJBAnRqIgAvAQA7AAAgBUFAayAALQACEAEgByAALQADaiEHDAELCwJAIAcgAk8NACAHIAYgBUFAayAIEAIiAEECdGoiAi0AADoAACACLQADQQFGBEAgBUFAayACLQACEAEMAQsgBSgCREEfSw0AIAVBQGsgBiAAQQJ0ai0AAhABIAUoAkRBIUkNACAFQSA2AkQLIA5BfWohAgNAQQAgBCACSSAFQShqEAQbBEAgBCAGIAVBKGogCBACQQJ0aiIALwEAOwAAIAVBKGogAC0AAhABIAQgAC0AA2oiACAGIAVBKGogCBACQQJ0aiIELwEAOwAAIAVBKGogBC0AAhABIAAgBC0AA2ohBAwBBSAOQX5qIQIDQCAFQShqEAQgBCACS3JFBEAgBCAGIAVBKGogCBACQQJ0aiIALwEAOwAAIAVBKGogAC0AAhABIAQgAC0AA2ohBAwBCwsDQCAEIAJNBEAgBCAGIAVBKGogCBACQQJ0aiIALwEAOwAAIAVBKGogAC0AAhABIAQgAC0AA2ohBAwBCwsCQCAEIA5PDQAgBCAGIAVBKGogCBACIgBBAnRqIgItAAA6AAAgAi0AA0EBRgRAIAVBKGogAi0AAhABDAELIAUoAixBH0sNACAFQShqIAYgAEECdGotAAIQASAFKAIsQSFJDQAgBUEgNgIsCwNAQQAgAyAQSSAFQRBqEAQbBEAgAyAGIAVBEGogCBACQQJ0aiIALwEAOwAAIAVBEGogAC0AAhABIAMgAC0AA2oiACAGIAVBEGogCBACQQJ0aiICLwEAOwAAIAVBEGogAi0AAhABIAAgAi0AA2ohAwwBBSAPQX5qIQIDQCAFQRBqEAQgAyACS3JFBEAgAyAGIAVBEGogCBACQQJ0aiIALwEAOwAAIAVBEGogAC0AAhABIAMgAC0AA2ohAwwBCwsDQCADIAJNBEAgAyAGIAVBEGogCBACQQJ0aiIALwEAOwAAIAVBEGogAC0AAhABIAMgAC0AA2ohAwwBCwsCQCADIA9PDQAgAyAGIAVBEGogCBACIgBBAnRqIgItAAA6AAAgAi0AA0EBRgRAIAVBEGogAi0AAhABDAELIAUoAhRBH0sNACAFQRBqIAYgAEECdGotAAIQASAFKAIUQSFJDQAgBUEgNgIUCyABQWwgBUHYAGoQCiAFQUBrEApxIAVBKGoQCnEgBUEQahAKcRshCwwJCwAACwALAAALAAsAAAsACwAACwALQWwhCwsgBUHwAGokACALC7UEAQ5/IwBBEGsiBiQAIAZBBGogABAOQVQhBQJAIARB3AtJDQAgBi0ABCEHIANB8ARqQQBB7AAQECEIIAdBDEsNACADQdwJaiIJIAggBkEIaiAGQQxqIAEgAhAxIhAQA0UEQCAGKAIMIgQgB0sNASADQdwFaiEPIANBpAVqIREgAEEEaiESIANBqAVqIQEgBCEFA0AgBSICQX9qIQUgCCACQQJ0aigCAEUNAAsgAkEBaiEOQQEhBQNAIAUgDk9FBEAgCCAFQQJ0IgtqKAIAIQwgASALaiAKNgIAIAVBAWohBSAKIAxqIQoMAQsLIAEgCjYCAEEAIQUgBigCCCELA0AgBSALRkUEQCABIAUgCWotAAAiDEECdGoiDSANKAIAIg1BAWo2AgAgDyANQQF0aiINIAw6AAEgDSAFOgAAIAVBAWohBQwBCwtBACEBIANBADYCqAUgBEF/cyAHaiEJQQEhBQNAIAUgDk9FBEAgCCAFQQJ0IgtqKAIAIQwgAyALaiABNgIAIAwgBSAJanQgAWohASAFQQFqIQUMAQsLIAcgBEEBaiIBIAJrIgRrQQFqIQgDQEEBIQUgBCAIT0UEQANAIAUgDk9FBEAgBUECdCIJIAMgBEE0bGpqIAMgCWooAgAgBHY2AgAgBUEBaiEFDAELCyAEQQFqIQQMAQsLIBIgByAPIAogESADIAIgARBkIAZBAToABSAGIAc6AAYgACAGKAIENgIACyAQIQULIAZBEGokACAFC8ENAQt/IwBB8ABrIgUkAEFsIQkCQCADQQpJDQAgAi8AACEKIAIvAAIhDCACLwAEIQYgBUEIaiAEEA4CQCADIAYgCiAMampBBmoiDUkNACAFLQAKIQcgBUHYAGogAkEGaiICIAoQBiIJEAMNASAFQUBrIAIgCmoiAiAMEAYiCRADDQEgBUEoaiACIAxqIgIgBhAGIgkQAw0BIAVBEGogAiAGaiADIA1rEAYiCRADDQEgACABaiIOQX1qIQ8gBEEEaiEGQQEhCSAAIAFBA2pBAnYiAmoiCiACaiIMIAJqIg0hAyAMIQQgCiECA0AgCSADIA9JcQRAIAYgBUHYAGogBxACQQF0aiIILQAAIQsgBUHYAGogCC0AARABIAAgCzoAACAGIAVBQGsgBxACQQF0aiIILQAAIQsgBUFAayAILQABEAEgAiALOgAAIAYgBUEoaiAHEAJBAXRqIggtAAAhCyAFQShqIAgtAAEQASAEIAs6AAAgBiAFQRBqIAcQAkEBdGoiCC0AACELIAVBEGogCC0AARABIAMgCzoAACAGIAVB2ABqIAcQAkEBdGoiCC0AACELIAVB2ABqIAgtAAEQASAAIAs6AAEgBiAFQUBrIAcQAkEBdGoiCC0AACELIAVBQGsgCC0AARABIAIgCzoAASAGIAVBKGogBxACQQF0aiIILQAAIQsgBUEoaiAILQABEAEgBCALOgABIAYgBUEQaiAHEAJBAXRqIggtAAAhCyAFQRBqIAgtAAEQASADIAs6AAEgA0ECaiEDIARBAmohBCACQQJqIQIgAEECaiEAIAkgBUHYAGoQDUVxIAVBQGsQDUVxIAVBKGoQDUVxIAVBEGoQDUVxIQkMAQsLIAQgDUsgAiAMS3INAEFsIQkgACAKSw0BIApBfWohCQNAIAVB2ABqEAQgACAJT3JFBEAgBiAFQdgAaiAHEAJBAXRqIggtAAAhCyAFQdgAaiAILQABEAEgACALOgAAIAYgBUHYAGogBxACQQF0aiIILQAAIQsgBUHYAGogCC0AARABIAAgCzoAASAAQQJqIQAMAQsLA0AgBUHYAGoQBCAAIApPckUEQCAGIAVB2ABqIAcQAkEBdGoiCS0AACEIIAVB2ABqIAktAAEQASAAIAg6AAAgAEEBaiEADAELCwNAIAAgCkkEQCAGIAVB2ABqIAcQAkEBdGoiCS0AACEIIAVB2ABqIAktAAEQASAAIAg6AAAgAEEBaiEADAELCyAMQX1qIQADQCAFQUBrEAQgAiAAT3JFBEAgBiAFQUBrIAcQAkEBdGoiCi0AACEJIAVBQGsgCi0AARABIAIgCToAACAGIAVBQGsgBxACQQF0aiIKLQAAIQkgBUFAayAKLQABEAEgAiAJOgABIAJBAmohAgwBCwsDQCAFQUBrEAQgAiAMT3JFBEAgBiAFQUBrIAcQAkEBdGoiAC0AACEKIAVBQGsgAC0AARABIAIgCjoAACACQQFqIQIMAQsLA0AgAiAMSQRAIAYgBUFAayAHEAJBAXRqIgAtAAAhCiAFQUBrIAAtAAEQASACIAo6AAAgAkEBaiECDAELCyANQX1qIQADQCAFQShqEAQgBCAAT3JFBEAgBiAFQShqIAcQAkEBdGoiAi0AACEKIAVBKGogAi0AARABIAQgCjoAACAGIAVBKGogBxACQQF0aiICLQAAIQogBUEoaiACLQABEAEgBCAKOgABIARBAmohBAwBCwsDQCAFQShqEAQgBCANT3JFBEAgBiAFQShqIAcQAkEBdGoiAC0AACECIAVBKGogAC0AARABIAQgAjoAACAEQQFqIQQMAQsLA0AgBCANSQRAIAYgBUEoaiAHEAJBAXRqIgAtAAAhAiAFQShqIAAtAAEQASAEIAI6AAAgBEEBaiEEDAELCwNAIAVBEGoQBCADIA9PckUEQCAGIAVBEGogBxACQQF0aiIALQAAIQIgBUEQaiAALQABEAEgAyACOgAAIAYgBUEQaiAHEAJBAXRqIgAtAAAhAiAFQRBqIAAtAAEQASADIAI6AAEgA0ECaiEDDAELCwNAIAVBEGoQBCADIA5PckUEQCAGIAVBEGogBxACQQF0aiIALQAAIQIgBUEQaiAALQABEAEgAyACOgAAIANBAWohAwwBCwsDQCADIA5JBEAgBiAFQRBqIAcQAkEBdGoiAC0AACECIAVBEGogAC0AARABIAMgAjoAACADQQFqIQMMAQsLIAFBbCAFQdgAahAKIAVBQGsQCnEgBUEoahAKcSAFQRBqEApxGyEJDAELQWwhCQsgBUHwAGokACAJC8oCAQR/IwBBIGsiBSQAIAUgBBAOIAUtAAIhByAFQQhqIAIgAxAGIgIQA0UEQCAEQQRqIQIgACABaiIDQX1qIQQDQCAFQQhqEAQgACAET3JFBEAgAiAFQQhqIAcQAkEBdGoiBi0AACEIIAVBCGogBi0AARABIAAgCDoAACACIAVBCGogBxACQQF0aiIGLQAAIQggBUEIaiAGLQABEAEgACAIOgABIABBAmohAAwBCwsDQCAFQQhqEAQgACADT3JFBEAgAiAFQQhqIAcQAkEBdGoiBC0AACEGIAVBCGogBC0AARABIAAgBjoAACAAQQFqIQAMAQsLA0AgACADT0UEQCACIAVBCGogBxACQQF0aiIELQAAIQYgBUEIaiAELQABEAEgACAGOgAAIABBAWohAAwBCwsgAUFsIAVBCGoQChshAgsgBUEgaiQAIAILtgMBCX8jAEEQayIGJAAgBkEANgIMIAZBADYCCEFUIQQCQAJAIANBQGsiDCADIAZBCGogBkEMaiABIAIQMSICEAMNACAGQQRqIAAQDiAGKAIMIgcgBi0ABEEBaksNASAAQQRqIQogBkEAOgAFIAYgBzoABiAAIAYoAgQ2AgAgB0EBaiEJQQEhBANAIAQgCUkEQCADIARBAnRqIgEoAgAhACABIAU2AgAgACAEQX9qdCAFaiEFIARBAWohBAwBCwsgB0EBaiEHQQAhBSAGKAIIIQkDQCAFIAlGDQEgAyAFIAxqLQAAIgRBAnRqIgBBASAEdEEBdSILIAAoAgAiAWoiADYCACAHIARrIQhBACEEAkAgC0EDTQRAA0AgBCALRg0CIAogASAEakEBdGoiACAIOgABIAAgBToAACAEQQFqIQQMAAALAAsDQCABIABPDQEgCiABQQF0aiIEIAg6AAEgBCAFOgAAIAQgCDoAAyAEIAU6AAIgBCAIOgAFIAQgBToABCAEIAg6AAcgBCAFOgAGIAFBBGohAQwAAAsACyAFQQFqIQUMAAALAAsgAiEECyAGQRBqJAAgBAutAQECfwJAQYQgKAIAIABHIAAoAgBBAXYiAyABa0F4aiICQXhxQQhHcgR/IAIFIAMQJ0UNASACQQhqC0EQSQ0AIAAgACgCACICQQFxIAAgAWpBD2pBeHEiASAAa0EBdHI2AgAgASAANgIEIAEgASgCAEEBcSAAIAJBAXZqIAFrIgJBAXRyNgIAQYQgIAEgAkH/////B3FqQQRqQYQgKAIAIABGGyABNgIAIAEQJQsLygIBBX8CQAJAAkAgAEEIIABBCEsbZ0EfcyAAaUEBR2oiAUEESSAAIAF2cg0AIAFBAnRB/B5qKAIAIgJFDQADQCACQXhqIgMoAgBBAXZBeGoiBSAATwRAIAIgBUEIIAVBCEsbZ0Efc0ECdEGAH2oiASgCAEYEQCABIAIoAgQ2AgALDAMLIARBHksNASAEQQFqIQQgAigCBCICDQALC0EAIQMgAUEgTw0BA0AgAUECdEGAH2ooAgAiAkUEQCABQR5LIQIgAUEBaiEBIAJFDQEMAwsLIAIgAkF4aiIDKAIAQQF2QXhqIgFBCCABQQhLG2dBH3NBAnRBgB9qIgEoAgBGBEAgASACKAIENgIACwsgAigCACIBBEAgASACKAIENgIECyACKAIEIgEEQCABIAIoAgA2AgALIAMgAygCAEEBcjYCACADIAAQNwsgAwvhCwINfwV+IwBB8ABrIgckACAHIAAoAvDhASIINgJcIAEgAmohDSAIIAAoAoDiAWohDwJAAkAgBUUEQCABIQQMAQsgACgCxOABIRAgACgCwOABIREgACgCvOABIQ4gAEEBNgKM4QFBACEIA0AgCEEDRwRAIAcgCEECdCICaiAAIAJqQazQAWooAgA2AkQgCEEBaiEIDAELC0FsIQwgB0EYaiADIAQQBhADDQEgB0EsaiAHQRhqIAAoAgAQEyAHQTRqIAdBGGogACgCCBATIAdBPGogB0EYaiAAKAIEEBMgDUFgaiESIAEhBEEAIQwDQCAHKAIwIAcoAixBA3RqKQIAIhRCEIinQf8BcSEIIAcoAkAgBygCPEEDdGopAgAiFUIQiKdB/wFxIQsgBygCOCAHKAI0QQN0aikCACIWQiCIpyEJIBVCIIghFyAUQiCIpyECAkAgFkIQiKdB/wFxIgNBAk8EQAJAIAZFIANBGUlyRQRAIAkgB0EYaiADQSAgBygCHGsiCiAKIANLGyIKEAUgAyAKayIDdGohCSAHQRhqEAQaIANFDQEgB0EYaiADEAUgCWohCQwBCyAHQRhqIAMQBSAJaiEJIAdBGGoQBBoLIAcpAkQhGCAHIAk2AkQgByAYNwNIDAELAkAgA0UEQCACBEAgBygCRCEJDAMLIAcoAkghCQwBCwJAAkAgB0EYakEBEAUgCSACRWpqIgNBA0YEQCAHKAJEQX9qIgMgA0VqIQkMAQsgA0ECdCAHaigCRCIJIAlFaiEJIANBAUYNAQsgByAHKAJINgJMCwsgByAHKAJENgJIIAcgCTYCRAsgF6chAyALBEAgB0EYaiALEAUgA2ohAwsgCCALakEUTwRAIAdBGGoQBBoLIAgEQCAHQRhqIAgQBSACaiECCyAHQRhqEAQaIAcgB0EYaiAUQhiIp0H/AXEQCCAUp0H//wNxajYCLCAHIAdBGGogFUIYiKdB/wFxEAggFadB//8DcWo2AjwgB0EYahAEGiAHIAdBGGogFkIYiKdB/wFxEAggFqdB//8DcWo2AjQgByACNgJgIAcoAlwhCiAHIAk2AmggByADNgJkAkACQAJAIAQgAiADaiILaiASSw0AIAIgCmoiEyAPSw0AIA0gBGsgC0Egak8NAQsgByAHKQNoNwMQIAcgBykDYDcDCCAEIA0gB0EIaiAHQdwAaiAPIA4gESAQEB4hCwwBCyACIARqIQggBCAKEAcgAkERTwRAIARBEGohAgNAIAIgCkEQaiIKEAcgAkEQaiICIAhJDQALCyAIIAlrIQIgByATNgJcIAkgCCAOa0sEQCAJIAggEWtLBEBBbCELDAILIBAgAiAOayICaiIKIANqIBBNBEAgCCAKIAMQDxoMAgsgCCAKQQAgAmsQDyEIIAcgAiADaiIDNgJkIAggAmshCCAOIQILIAlBEE8EQCADIAhqIQMDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALDAELAkAgCUEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgCUECdCIDQcAeaigCAGoiAhAXIAIgA0HgHmooAgBrIQIgBygCZCEDDAELIAggAhAMCyADQQlJDQAgAyAIaiEDIAhBCGoiCCACQQhqIgJrQQ9MBEADQCAIIAIQDCACQQhqIQIgCEEIaiIIIANJDQAMAgALAAsDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALCyAHQRhqEAQaIAsgDCALEAMiAhshDCAEIAQgC2ogAhshBCAFQX9qIgUNAAsgDBADDQFBbCEMIAdBGGoQBEECSQ0BQQAhCANAIAhBA0cEQCAAIAhBAnQiAmpBrNABaiACIAdqKAJENgIAIAhBAWohCAwBCwsgBygCXCEIC0G6fyEMIA8gCGsiACANIARrSw0AIAQEfyAEIAggABALIABqBUEACyABayEMCyAHQfAAaiQAIAwLkRcCFn8FfiMAQdABayIHJAAgByAAKALw4QEiCDYCvAEgASACaiESIAggACgCgOIBaiETAkACQCAFRQRAIAEhAwwBCyAAKALE4AEhESAAKALA4AEhFSAAKAK84AEhDyAAQQE2AozhAUEAIQgDQCAIQQNHBEAgByAIQQJ0IgJqIAAgAmpBrNABaigCADYCVCAIQQFqIQgMAQsLIAcgETYCZCAHIA82AmAgByABIA9rNgJoQWwhECAHQShqIAMgBBAGEAMNASAFQQQgBUEESBshFyAHQTxqIAdBKGogACgCABATIAdBxABqIAdBKGogACgCCBATIAdBzABqIAdBKGogACgCBBATQQAhBCAHQeAAaiEMIAdB5ABqIQoDQCAHQShqEARBAksgBCAXTnJFBEAgBygCQCAHKAI8QQN0aikCACIdQhCIp0H/AXEhCyAHKAJQIAcoAkxBA3RqKQIAIh5CEIinQf8BcSEJIAcoAkggBygCREEDdGopAgAiH0IgiKchCCAeQiCIISAgHUIgiKchAgJAIB9CEIinQf8BcSIDQQJPBEACQCAGRSADQRlJckUEQCAIIAdBKGogA0EgIAcoAixrIg0gDSADSxsiDRAFIAMgDWsiA3RqIQggB0EoahAEGiADRQ0BIAdBKGogAxAFIAhqIQgMAQsgB0EoaiADEAUgCGohCCAHQShqEAQaCyAHKQJUISEgByAINgJUIAcgITcDWAwBCwJAIANFBEAgAgRAIAcoAlQhCAwDCyAHKAJYIQgMAQsCQAJAIAdBKGpBARAFIAggAkVqaiIDQQNGBEAgBygCVEF/aiIDIANFaiEIDAELIANBAnQgB2ooAlQiCCAIRWohCCADQQFGDQELIAcgBygCWDYCXAsLIAcgBygCVDYCWCAHIAg2AlQLICCnIQMgCQRAIAdBKGogCRAFIANqIQMLIAkgC2pBFE8EQCAHQShqEAQaCyALBEAgB0EoaiALEAUgAmohAgsgB0EoahAEGiAHIAcoAmggAmoiCSADajYCaCAKIAwgCCAJSxsoAgAhDSAHIAdBKGogHUIYiKdB/wFxEAggHadB//8DcWo2AjwgByAHQShqIB5CGIinQf8BcRAIIB6nQf//A3FqNgJMIAdBKGoQBBogB0EoaiAfQhiIp0H/AXEQCCEOIAdB8ABqIARBBHRqIgsgCSANaiAIazYCDCALIAg2AgggCyADNgIEIAsgAjYCACAHIA4gH6dB//8DcWo2AkQgBEEBaiEEDAELCyAEIBdIDQEgEkFgaiEYIAdB4ABqIRogB0HkAGohGyABIQMDQCAHQShqEARBAksgBCAFTnJFBEAgBygCQCAHKAI8QQN0aikCACIdQhCIp0H/AXEhCyAHKAJQIAcoAkxBA3RqKQIAIh5CEIinQf8BcSEIIAcoAkggBygCREEDdGopAgAiH0IgiKchCSAeQiCIISAgHUIgiKchDAJAIB9CEIinQf8BcSICQQJPBEACQCAGRSACQRlJckUEQCAJIAdBKGogAkEgIAcoAixrIgogCiACSxsiChAFIAIgCmsiAnRqIQkgB0EoahAEGiACRQ0BIAdBKGogAhAFIAlqIQkMAQsgB0EoaiACEAUgCWohCSAHQShqEAQaCyAHKQJUISEgByAJNgJUIAcgITcDWAwBCwJAIAJFBEAgDARAIAcoAlQhCQwDCyAHKAJYIQkMAQsCQAJAIAdBKGpBARAFIAkgDEVqaiICQQNGBEAgBygCVEF/aiICIAJFaiEJDAELIAJBAnQgB2ooAlQiCSAJRWohCSACQQFGDQELIAcgBygCWDYCXAsLIAcgBygCVDYCWCAHIAk2AlQLICCnIRQgCARAIAdBKGogCBAFIBRqIRQLIAggC2pBFE8EQCAHQShqEAQaCyALBEAgB0EoaiALEAUgDGohDAsgB0EoahAEGiAHIAcoAmggDGoiGSAUajYCaCAbIBogCSAZSxsoAgAhHCAHIAdBKGogHUIYiKdB/wFxEAggHadB//8DcWo2AjwgByAHQShqIB5CGIinQf8BcRAIIB6nQf//A3FqNgJMIAdBKGoQBBogByAHQShqIB9CGIinQf8BcRAIIB+nQf//A3FqNgJEIAcgB0HwAGogBEEDcUEEdGoiDSkDCCIdNwPIASAHIA0pAwAiHjcDwAECQAJAAkAgBygCvAEiDiAepyICaiIWIBNLDQAgAyAHKALEASIKIAJqIgtqIBhLDQAgEiADayALQSBqTw0BCyAHIAcpA8gBNwMQIAcgBykDwAE3AwggAyASIAdBCGogB0G8AWogEyAPIBUgERAeIQsMAQsgAiADaiEIIAMgDhAHIAJBEU8EQCADQRBqIQIDQCACIA5BEGoiDhAHIAJBEGoiAiAISQ0ACwsgCCAdpyIOayECIAcgFjYCvAEgDiAIIA9rSwRAIA4gCCAVa0sEQEFsIQsMAgsgESACIA9rIgJqIhYgCmogEU0EQCAIIBYgChAPGgwCCyAIIBZBACACaxAPIQggByACIApqIgo2AsQBIAggAmshCCAPIQILIA5BEE8EQCAIIApqIQoDQCAIIAIQByACQRBqIQIgCEEQaiIIIApJDQALDAELAkAgDkEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgDkECdCIKQcAeaigCAGoiAhAXIAIgCkHgHmooAgBrIQIgBygCxAEhCgwBCyAIIAIQDAsgCkEJSQ0AIAggCmohCiAIQQhqIgggAkEIaiICa0EPTARAA0AgCCACEAwgAkEIaiECIAhBCGoiCCAKSQ0ADAIACwALA0AgCCACEAcgAkEQaiECIAhBEGoiCCAKSQ0ACwsgCxADBEAgCyEQDAQFIA0gDDYCACANIBkgHGogCWs2AgwgDSAJNgIIIA0gFDYCBCAEQQFqIQQgAyALaiEDDAILAAsLIAQgBUgNASAEIBdrIQtBACEEA0AgCyAFSARAIAcgB0HwAGogC0EDcUEEdGoiAikDCCIdNwPIASAHIAIpAwAiHjcDwAECQAJAAkAgBygCvAEiDCAepyICaiIKIBNLDQAgAyAHKALEASIJIAJqIhBqIBhLDQAgEiADayAQQSBqTw0BCyAHIAcpA8gBNwMgIAcgBykDwAE3AxggAyASIAdBGGogB0G8AWogEyAPIBUgERAeIRAMAQsgAiADaiEIIAMgDBAHIAJBEU8EQCADQRBqIQIDQCACIAxBEGoiDBAHIAJBEGoiAiAISQ0ACwsgCCAdpyIGayECIAcgCjYCvAEgBiAIIA9rSwRAIAYgCCAVa0sEQEFsIRAMAgsgESACIA9rIgJqIgwgCWogEU0EQCAIIAwgCRAPGgwCCyAIIAxBACACaxAPIQggByACIAlqIgk2AsQBIAggAmshCCAPIQILIAZBEE8EQCAIIAlqIQYDQCAIIAIQByACQRBqIQIgCEEQaiIIIAZJDQALDAELAkAgBkEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgBkECdCIGQcAeaigCAGoiAhAXIAIgBkHgHmooAgBrIQIgBygCxAEhCQwBCyAIIAIQDAsgCUEJSQ0AIAggCWohBiAIQQhqIgggAkEIaiICa0EPTARAA0AgCCACEAwgAkEIaiECIAhBCGoiCCAGSQ0ADAIACwALA0AgCCACEAcgAkEQaiECIAhBEGoiCCAGSQ0ACwsgEBADDQMgC0EBaiELIAMgEGohAwwBCwsDQCAEQQNHBEAgACAEQQJ0IgJqQazQAWogAiAHaigCVDYCACAEQQFqIQQMAQsLIAcoArwBIQgLQbp/IRAgEyAIayIAIBIgA2tLDQAgAwR/IAMgCCAAEAsgAGoFQQALIAFrIRALIAdB0AFqJAAgEAslACAAQgA3AgAgAEEAOwEIIABBADoACyAAIAE2AgwgACACOgAKC7QFAQN/IwBBMGsiBCQAIABB/wFqIgVBfWohBgJAIAMvAQIEQCAEQRhqIAEgAhAGIgIQAw0BIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahASOgAAIAMgBEEIaiAEQRhqEBI6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0FIAEgBEEQaiAEQRhqEBI6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBSABIARBCGogBEEYahASOgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEjoAACABIAJqIABrIQIMAwsgAyAEQRBqIARBGGoQEjoAAiADIARBCGogBEEYahASOgADIANBBGohAwwAAAsACyAEQRhqIAEgAhAGIgIQAw0AIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahAROgAAIAMgBEEIaiAEQRhqEBE6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0EIAEgBEEQaiAEQRhqEBE6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBCABIARBCGogBEEYahAROgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEToAACABIAJqIABrIQIMAgsgAyAEQRBqIARBGGoQEToAAiADIARBCGogBEEYahAROgADIANBBGohAwwAAAsACyAEQTBqJAAgAgtpAQF/An8CQAJAIAJBB00NACABKAAAQbfIwuF+Rw0AIAAgASgABDYCmOIBQWIgAEEQaiABIAIQPiIDEAMNAhogAEKBgICAEDcDiOEBIAAgASADaiACIANrECoMAQsgACABIAIQKgtBAAsLrQMBBn8jAEGAAWsiAyQAQWIhCAJAIAJBCUkNACAAQZjQAGogAUEIaiIEIAJBeGogAEGY0AAQMyIFEAMiBg0AIANBHzYCfCADIANB/ABqIANB+ABqIAQgBCAFaiAGGyIEIAEgAmoiAiAEaxAVIgUQAw0AIAMoAnwiBkEfSw0AIAMoAngiB0EJTw0AIABBiCBqIAMgBkGAC0GADCAHEBggA0E0NgJ8IAMgA0H8AGogA0H4AGogBCAFaiIEIAIgBGsQFSIFEAMNACADKAJ8IgZBNEsNACADKAJ4IgdBCk8NACAAQZAwaiADIAZBgA1B4A4gBxAYIANBIzYCfCADIANB/ABqIANB+ABqIAQgBWoiBCACIARrEBUiBRADDQAgAygCfCIGQSNLDQAgAygCeCIHQQpPDQAgACADIAZBwBBB0BEgBxAYIAQgBWoiBEEMaiIFIAJLDQAgAiAFayEFQQAhAgNAIAJBA0cEQCAEKAAAIgZBf2ogBU8NAiAAIAJBAnRqQZzQAWogBjYCACACQQFqIQIgBEEEaiEEDAELCyAEIAFrIQgLIANBgAFqJAAgCAtGAQN/IABBCGohAyAAKAIEIQJBACEAA0AgACACdkUEQCABIAMgAEEDdGotAAJBFktqIQEgAEEBaiEADAELCyABQQggAmt0C4YDAQV/Qbh/IQcCQCADRQ0AIAItAAAiBEUEQCABQQA2AgBBAUG4fyADQQFGGw8LAn8gAkEBaiIFIARBGHRBGHUiBkF/Sg0AGiAGQX9GBEAgA0EDSA0CIAUvAABBgP4BaiEEIAJBA2oMAQsgA0ECSA0BIAItAAEgBEEIdHJBgIB+aiEEIAJBAmoLIQUgASAENgIAIAVBAWoiASACIANqIgNLDQBBbCEHIABBEGogACAFLQAAIgVBBnZBI0EJIAEgAyABa0HAEEHQEUHwEiAAKAKM4QEgACgCnOIBIAQQHyIGEAMiCA0AIABBmCBqIABBCGogBUEEdkEDcUEfQQggASABIAZqIAgbIgEgAyABa0GAC0GADEGAFyAAKAKM4QEgACgCnOIBIAQQHyIGEAMiCA0AIABBoDBqIABBBGogBUECdkEDcUE0QQkgASABIAZqIAgbIgEgAyABa0GADUHgDkGQGSAAKAKM4QEgACgCnOIBIAQQHyIAEAMNACAAIAFqIAJrIQcLIAcLrQMBCn8jAEGABGsiCCQAAn9BUiACQf8BSw0AGkFUIANBDEsNABogAkEBaiELIABBBGohCUGAgAQgA0F/anRBEHUhCkEAIQJBASEEQQEgA3QiB0F/aiIMIQUDQCACIAtGRQRAAkAgASACQQF0Ig1qLwEAIgZB//8DRgRAIAkgBUECdGogAjoAAiAFQX9qIQVBASEGDAELIARBACAKIAZBEHRBEHVKGyEECyAIIA1qIAY7AQAgAkEBaiECDAELCyAAIAQ7AQIgACADOwEAIAdBA3YgB0EBdmpBA2ohBkEAIQRBACECA0AgBCALRkUEQCABIARBAXRqLgEAIQpBACEAA0AgACAKTkUEQCAJIAJBAnRqIAQ6AAIDQCACIAZqIAxxIgIgBUsNAAsgAEEBaiEADAELCyAEQQFqIQQMAQsLQX8gAg0AGkEAIQIDfyACIAdGBH9BAAUgCCAJIAJBAnRqIgAtAAJBAXRqIgEgAS8BACIBQQFqOwEAIAAgAyABEBRrIgU6AAMgACABIAVB/wFxdCAHazsBACACQQFqIQIMAQsLCyEFIAhBgARqJAAgBQvjBgEIf0FsIQcCQCACQQNJDQACQAJAAkACQCABLQAAIgNBA3EiCUEBaw4DAwEAAgsgACgCiOEBDQBBYg8LIAJBBUkNAkEDIQYgASgAACEFAn8CQAJAIANBAnZBA3EiCEF+aiIEQQFNBEAgBEEBaw0BDAILIAVBDnZB/wdxIQQgBUEEdkH/B3EhAyAIRQwCCyAFQRJ2IQRBBCEGIAVBBHZB//8AcSEDQQAMAQsgBUEEdkH//w9xIgNBgIAISw0DIAEtAARBCnQgBUEWdnIhBEEFIQZBAAshBSAEIAZqIgogAksNAgJAIANBgQZJDQAgACgCnOIBRQ0AQQAhAgNAIAJBg4ABSw0BIAJBQGshAgwAAAsACwJ/IAlBA0YEQCABIAZqIQEgAEHw4gFqIQIgACgCDCEGIAUEQCACIAMgASAEIAYQXwwCCyACIAMgASAEIAYQXQwBCyAAQbjQAWohAiABIAZqIQEgAEHw4gFqIQYgAEGo0ABqIQggBQRAIAggBiADIAEgBCACEF4MAQsgCCAGIAMgASAEIAIQXAsQAw0CIAAgAzYCgOIBIABBATYCiOEBIAAgAEHw4gFqNgLw4QEgCUECRgRAIAAgAEGo0ABqNgIMCyAAIANqIgBBiOMBakIANwAAIABBgOMBakIANwAAIABB+OIBakIANwAAIABB8OIBakIANwAAIAoPCwJ/AkACQAJAIANBAnZBA3FBf2oiBEECSw0AIARBAWsOAgACAQtBASEEIANBA3YMAgtBAiEEIAEvAABBBHYMAQtBAyEEIAEQIUEEdgsiAyAEaiIFQSBqIAJLBEAgBSACSw0CIABB8OIBaiABIARqIAMQCyEBIAAgAzYCgOIBIAAgATYC8OEBIAEgA2oiAEIANwAYIABCADcAECAAQgA3AAggAEIANwAAIAUPCyAAIAM2AoDiASAAIAEgBGo2AvDhASAFDwsCfwJAAkACQCADQQJ2QQNxQX9qIgRBAksNACAEQQFrDgIAAgELQQEhByADQQN2DAILQQIhByABLwAAQQR2DAELIAJBBEkgARAhIgJBj4CAAUtyDQFBAyEHIAJBBHYLIQIgAEHw4gFqIAEgB2otAAAgAkEgahAQIQEgACACNgKA4gEgACABNgLw4QEgB0EBaiEHCyAHC0sAIABC+erQ0OfJoeThADcDICAAQgA3AxggAELP1tO+0ser2UI3AxAgAELW64Lu6v2J9eAANwMIIABCADcDACAAQShqQQBBKBAQGgviAgICfwV+IABBKGoiASAAKAJIaiECAn4gACkDACIDQiBaBEAgACkDECIEQgeJIAApAwgiBUIBiXwgACkDGCIGQgyJfCAAKQMgIgdCEol8IAUQGSAEEBkgBhAZIAcQGQwBCyAAKQMYQsXP2bLx5brqJ3wLIAN8IQMDQCABQQhqIgAgAk0EQEIAIAEpAAAQCSADhUIbiUKHla+vmLbem55/fkLj3MqV/M7y9YV/fCEDIAAhAQwBCwsCQCABQQRqIgAgAksEQCABIQAMAQsgASgAAK1Ch5Wvr5i23puef34gA4VCF4lCz9bTvtLHq9lCfkL5893xmfaZqxZ8IQMLA0AgACACSQRAIAAxAABCxc/ZsvHluuonfiADhUILiUKHla+vmLbem55/fiEDIABBAWohAAwBCwsgA0IhiCADhULP1tO+0ser2UJ+IgNCHYggA4VC+fPd8Zn2masWfiIDQiCIIAOFC+8CAgJ/BH4gACAAKQMAIAKtfDcDAAJAAkAgACgCSCIDIAJqIgRBH00EQCABRQ0BIAAgA2pBKGogASACECAgACgCSCACaiEEDAELIAEgAmohAgJ/IAMEQCAAQShqIgQgA2ogAUEgIANrECAgACAAKQMIIAQpAAAQCTcDCCAAIAApAxAgACkAMBAJNwMQIAAgACkDGCAAKQA4EAk3AxggACAAKQMgIABBQGspAAAQCTcDICAAKAJIIQMgAEEANgJIIAEgA2tBIGohAQsgAUEgaiACTQsEQCACQWBqIQMgACkDICEFIAApAxghBiAAKQMQIQcgACkDCCEIA0AgCCABKQAAEAkhCCAHIAEpAAgQCSEHIAYgASkAEBAJIQYgBSABKQAYEAkhBSABQSBqIgEgA00NAAsgACAFNwMgIAAgBjcDGCAAIAc3AxAgACAINwMICyABIAJPDQEgAEEoaiABIAIgAWsiBBAgCyAAIAQ2AkgLCy8BAX8gAEUEQEG2f0EAIAMbDwtBun8hBCADIAFNBH8gACACIAMQEBogAwVBun8LCy8BAX8gAEUEQEG2f0EAIAMbDwtBun8hBCADIAFNBH8gACACIAMQCxogAwVBun8LC6gCAQZ/IwBBEGsiByQAIABB2OABaikDAEKAgIAQViEIQbh/IQUCQCAEQf//B0sNACAAIAMgBBBCIgUQAyIGDQAgACgCnOIBIQkgACAHQQxqIAMgAyAFaiAGGyIKIARBACAFIAYbayIGEEAiAxADBEAgAyEFDAELIAcoAgwhBCABRQRAQbp/IQUgBEEASg0BCyAGIANrIQUgAyAKaiEDAkAgCQRAIABBADYCnOIBDAELAkACQAJAIARBBUgNACAAQdjgAWopAwBCgICACFgNAAwBCyAAQQA2ApziAQwBCyAAKAIIED8hBiAAQQA2ApziASAGQRRPDQELIAAgASACIAMgBSAEIAgQOSEFDAELIAAgASACIAMgBSAEIAgQOiEFCyAHQRBqJAAgBQtnACAAQdDgAWogASACIAAoAuzhARAuIgEQAwRAIAEPC0G4fyECAkAgAQ0AIABB7OABaigCACIBBEBBYCECIAAoApjiASABRw0BC0EAIQIgAEHw4AFqKAIARQ0AIABBkOEBahBDCyACCycBAX8QVyIERQRAQUAPCyAEIAAgASACIAMgBBBLEE8hACAEEFYgAAs/AQF/AkACQAJAIAAoAqDiAUEBaiIBQQJLDQAgAUEBaw4CAAECCyAAEDBBAA8LIABBADYCoOIBCyAAKAKU4gELvAMCB38BfiMAQRBrIgkkAEG4fyEGAkAgBCgCACIIQQVBCSAAKALs4QEiBRtJDQAgAygCACIHQQFBBSAFGyAFEC8iBRADBEAgBSEGDAELIAggBUEDakkNACAAIAcgBRBJIgYQAw0AIAEgAmohCiAAQZDhAWohCyAIIAVrIQIgBSAHaiEHIAEhBQNAIAcgAiAJECwiBhADDQEgAkF9aiICIAZJBEBBuH8hBgwCCyAJKAIAIghBAksEQEFsIQYMAgsgB0EDaiEHAn8CQAJAAkAgCEEBaw4CAgABCyAAIAUgCiAFayAHIAYQSAwCCyAFIAogBWsgByAGEEcMAQsgBSAKIAVrIActAAAgCSgCCBBGCyIIEAMEQCAIIQYMAgsgACgC8OABBEAgCyAFIAgQRQsgAiAGayECIAYgB2ohByAFIAhqIQUgCSgCBEUNAAsgACkD0OABIgxCf1IEQEFsIQYgDCAFIAFrrFINAQsgACgC8OABBEBBaiEGIAJBBEkNASALEEQhDCAHKAAAIAynRw0BIAdBBGohByACQXxqIQILIAMgBzYCACAEIAI2AgAgBSABayEGCyAJQRBqJAAgBgsuACAAECsCf0EAQQAQAw0AGiABRSACRXJFBEBBYiAAIAEgAhA9EAMNARoLQQALCzcAIAEEQCAAIAAoAsTgASABKAIEIAEoAghqRzYCnOIBCyAAECtBABADIAFFckUEQCAAIAEQWwsL0QIBB38jAEEQayIGJAAgBiAENgIIIAYgAzYCDCAFBEAgBSgCBCEKIAUoAgghCQsgASEIAkACQANAIAAoAuzhARAWIQsCQANAIAQgC0kNASADKAAAQXBxQdDUtMIBRgRAIAMgBBAiIgcQAw0EIAQgB2shBCADIAdqIQMMAQsLIAYgAzYCDCAGIAQ2AggCQCAFBEAgACAFEE5BACEHQQAQA0UNAQwFCyAAIAogCRBNIgcQAw0ECyAAIAgQUCAMQQFHQQAgACAIIAIgBkEMaiAGQQhqEEwiByIDa0EAIAMQAxtBCkdyRQRAQbh/IQcMBAsgBxADDQMgAiAHayECIAcgCGohCEEBIQwgBigCDCEDIAYoAgghBAwBCwsgBiADNgIMIAYgBDYCCEG4fyEHIAQNASAIIAFrIQcMAQsgBiADNgIMIAYgBDYCCAsgBkEQaiQAIAcLRgECfyABIAAoArjgASICRwRAIAAgAjYCxOABIAAgATYCuOABIAAoArzgASEDIAAgATYCvOABIAAgASADIAJrajYCwOABCwutAgIEfwF+IwBBQGoiBCQAAkACQCACQQhJDQAgASgAAEFwcUHQ1LTCAUcNACABIAIQIiEBIABCADcDCCAAQQA2AgQgACABNgIADAELIARBGGogASACEC0iAxADBEAgACADEBoMAQsgAwRAIABBuH8QGgwBCyACIAQoAjAiA2shAiABIANqIQMDQAJAIAAgAyACIARBCGoQLCIFEAMEfyAFBSACIAVBA2oiBU8NAUG4fwsQGgwCCyAGQQFqIQYgAiAFayECIAMgBWohAyAEKAIMRQ0ACyAEKAI4BEAgAkEDTQRAIABBuH8QGgwCCyADQQRqIQMLIAQoAighAiAEKQMYIQcgAEEANgIEIAAgAyABazYCACAAIAIgBmytIAcgB0J/URs3AwgLIARBQGskAAslAQF/IwBBEGsiAiQAIAIgACABEFEgAigCACEAIAJBEGokACAAC30BBH8jAEGQBGsiBCQAIARB/wE2AggCQCAEQRBqIARBCGogBEEMaiABIAIQFSIGEAMEQCAGIQUMAQtBVCEFIAQoAgwiB0EGSw0AIAMgBEEQaiAEKAIIIAcQQSIFEAMNACAAIAEgBmogAiAGayADEDwhBQsgBEGQBGokACAFC4cBAgJ/An5BABAWIQMCQANAIAEgA08EQAJAIAAoAABBcHFB0NS0wgFGBEAgACABECIiAhADRQ0BQn4PCyAAIAEQVSIEQn1WDQMgBCAFfCIFIARUIQJCfiEEIAINAyAAIAEQUiICEAMNAwsgASACayEBIAAgAmohAAwBCwtCfiAFIAEbIQQLIAQLPwIBfwF+IwBBMGsiAiQAAn5CfiACQQhqIAAgARAtDQAaQgAgAigCHEEBRg0AGiACKQMICyEDIAJBMGokACADC40BAQJ/IwBBMGsiASQAAkAgAEUNACAAKAKI4gENACABIABB/OEBaigCADYCKCABIAApAvThATcDICAAEDAgACgCqOIBIQIgASABKAIoNgIYIAEgASkDIDcDECACIAFBEGoQGyAAQQA2AqjiASABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALKgECfyMAQRBrIgAkACAAQQA2AgggAEIANwMAIAAQWCEBIABBEGokACABC4cBAQN/IwBBEGsiAiQAAkAgACgCAEUgACgCBEVzDQAgAiAAKAIINgIIIAIgACkCADcDAAJ/IAIoAgAiAQRAIAIoAghBqOMJIAERBQAMAQtBqOMJECgLIgFFDQAgASAAKQIANwL04QEgAUH84QFqIAAoAgg2AgAgARBZIAEhAwsgAkEQaiQAIAMLywEBAn8jAEEgayIBJAAgAEGBgIDAADYCtOIBIABBADYCiOIBIABBADYC7OEBIABCADcDkOIBIABBADYCpOMJIABBADYC3OIBIABCADcCzOIBIABBADYCvOIBIABBADYCxOABIABCADcCnOIBIABBpOIBakIANwIAIABBrOIBakEANgIAIAFCADcCECABQgA3AhggASABKQMYNwMIIAEgASkDEDcDACABKAIIQQh2QQFxIQIgAEEANgLg4gEgACACNgKM4gEgAUEgaiQAC3YBA38jAEEwayIBJAAgAARAIAEgAEHE0AFqIgIoAgA2AiggASAAKQK80AE3AyAgACgCACEDIAEgAigCADYCGCABIAApArzQATcDECADIAFBEGoQGyABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALzAEBAX8gACABKAK00AE2ApjiASAAIAEoAgQiAjYCwOABIAAgAjYCvOABIAAgAiABKAIIaiICNgK44AEgACACNgLE4AEgASgCuNABBEAgAEKBgICAEDcDiOEBIAAgAUGk0ABqNgIMIAAgAUGUIGo2AgggACABQZwwajYCBCAAIAFBDGo2AgAgAEGs0AFqIAFBqNABaigCADYCACAAQbDQAWogAUGs0AFqKAIANgIAIABBtNABaiABQbDQAWooAgA2AgAPCyAAQgA3A4jhAQs7ACACRQRAQbp/DwsgBEUEQEFsDwsgAiAEEGAEQCAAIAEgAiADIAQgBRBhDwsgACABIAIgAyAEIAUQZQtGAQF/IwBBEGsiBSQAIAVBCGogBBAOAn8gBS0ACQRAIAAgASACIAMgBBAyDAELIAAgASACIAMgBBA0CyEAIAVBEGokACAACzQAIAAgAyAEIAUQNiIFEAMEQCAFDwsgBSAESQR/IAEgAiADIAVqIAQgBWsgABA1BUG4fwsLRgEBfyMAQRBrIgUkACAFQQhqIAQQDgJ/IAUtAAkEQCAAIAEgAiADIAQQYgwBCyAAIAEgAiADIAQQNQshACAFQRBqJAAgAAtZAQF/QQ8hAiABIABJBEAgAUEEdCAAbiECCyAAQQh2IgEgAkEYbCIAQYwIaigCAGwgAEGICGooAgBqIgJBA3YgAmogAEGACGooAgAgAEGECGooAgAgAWxqSQs3ACAAIAMgBCAFQYAQEDMiBRADBEAgBQ8LIAUgBEkEfyABIAIgAyAFaiAEIAVrIAAQMgVBuH8LC78DAQN/IwBBIGsiBSQAIAVBCGogAiADEAYiAhADRQRAIAAgAWoiB0F9aiEGIAUgBBAOIARBBGohAiAFLQACIQMDQEEAIAAgBkkgBUEIahAEGwRAIAAgAiAFQQhqIAMQAkECdGoiBC8BADsAACAFQQhqIAQtAAIQASAAIAQtAANqIgQgAiAFQQhqIAMQAkECdGoiAC8BADsAACAFQQhqIAAtAAIQASAEIAAtAANqIQAMAQUgB0F+aiEEA0AgBUEIahAEIAAgBEtyRQRAIAAgAiAFQQhqIAMQAkECdGoiBi8BADsAACAFQQhqIAYtAAIQASAAIAYtAANqIQAMAQsLA0AgACAES0UEQCAAIAIgBUEIaiADEAJBAnRqIgYvAQA7AAAgBUEIaiAGLQACEAEgACAGLQADaiEADAELCwJAIAAgB08NACAAIAIgBUEIaiADEAIiA0ECdGoiAC0AADoAACAALQADQQFGBEAgBUEIaiAALQACEAEMAQsgBSgCDEEfSw0AIAVBCGogAiADQQJ0ai0AAhABIAUoAgxBIUkNACAFQSA2AgwLIAFBbCAFQQhqEAobIQILCwsgBUEgaiQAIAILkgIBBH8jAEFAaiIJJAAgCSADQTQQCyEDAkAgBEECSA0AIAMgBEECdGooAgAhCSADQTxqIAgQIyADQQE6AD8gAyACOgA+QQAhBCADKAI8IQoDQCAEIAlGDQEgACAEQQJ0aiAKNgEAIARBAWohBAwAAAsAC0EAIQkDQCAGIAlGRQRAIAMgBSAJQQF0aiIKLQABIgtBAnRqIgwoAgAhBCADQTxqIAotAABBCHQgCGpB//8DcRAjIANBAjoAPyADIAcgC2siCiACajoAPiAEQQEgASAKa3RqIQogAygCPCELA0AgACAEQQJ0aiALNgEAIARBAWoiBCAKSQ0ACyAMIAo2AgAgCUEBaiEJDAELCyADQUBrJAALowIBCX8jAEHQAGsiCSQAIAlBEGogBUE0EAsaIAcgBmshDyAHIAFrIRADQAJAIAMgCkcEQEEBIAEgByACIApBAXRqIgYtAAEiDGsiCGsiC3QhDSAGLQAAIQ4gCUEQaiAMQQJ0aiIMKAIAIQYgCyAPTwRAIAAgBkECdGogCyAIIAUgCEE0bGogCCAQaiIIQQEgCEEBShsiCCACIAQgCEECdGooAgAiCEEBdGogAyAIayAHIA4QYyAGIA1qIQgMAgsgCUEMaiAOECMgCUEBOgAPIAkgCDoADiAGIA1qIQggCSgCDCELA0AgBiAITw0CIAAgBkECdGogCzYBACAGQQFqIQYMAAALAAsgCUHQAGokAA8LIAwgCDYCACAKQQFqIQoMAAALAAs0ACAAIAMgBCAFEDYiBRADBEAgBQ8LIAUgBEkEfyABIAIgAyAFaiAEIAVrIAAQNAVBuH8LCyMAIAA/AEEQdGtB//8DakEQdkAAQX9GBEBBAA8LQQAQAEEBCzsBAX8gAgRAA0AgACABIAJBgCAgAkGAIEkbIgMQCyEAIAFBgCBqIQEgAEGAIGohACACIANrIgINAAsLCwYAIAAQAwsLqBUJAEGICAsNAQAAAAEAAAACAAAAAgBBoAgLswYBAAAAAQAAAAIAAAACAAAAJgAAAIIAAAAhBQAASgAAAGcIAAAmAAAAwAEAAIAAAABJBQAASgAAAL4IAAApAAAALAIAAIAAAABJBQAASgAAAL4IAAAvAAAAygIAAIAAAACKBQAASgAAAIQJAAA1AAAAcwMAAIAAAACdBQAASgAAAKAJAAA9AAAAgQMAAIAAAADrBQAASwAAAD4KAABEAAAAngMAAIAAAABNBgAASwAAAKoKAABLAAAAswMAAIAAAADBBgAATQAAAB8NAABNAAAAUwQAAIAAAAAjCAAAUQAAAKYPAABUAAAAmQQAAIAAAABLCQAAVwAAALESAABYAAAA2gQAAIAAAABvCQAAXQAAACMUAABUAAAARQUAAIAAAABUCgAAagAAAIwUAABqAAAArwUAAIAAAAB2CQAAfAAAAE4QAAB8AAAA0gIAAIAAAABjBwAAkQAAAJAHAACSAAAAAAAAAAEAAAABAAAABQAAAA0AAAAdAAAAPQAAAH0AAAD9AAAA/QEAAP0DAAD9BwAA/Q8AAP0fAAD9PwAA/X8AAP3/AAD9/wEA/f8DAP3/BwD9/w8A/f8fAP3/PwD9/38A/f//AP3//wH9//8D/f//B/3//w/9//8f/f//P/3//38AAAAAAQAAAAIAAAADAAAABAAAAAUAAAAGAAAABwAAAAgAAAAJAAAACgAAAAsAAAAMAAAADQAAAA4AAAAPAAAAEAAAABEAAAASAAAAEwAAABQAAAAVAAAAFgAAABcAAAAYAAAAGQAAABoAAAAbAAAAHAAAAB0AAAAeAAAAHwAAAAMAAAAEAAAABQAAAAYAAAAHAAAACAAAAAkAAAAKAAAACwAAAAwAAAANAAAADgAAAA8AAAAQAAAAEQAAABIAAAATAAAAFAAAABUAAAAWAAAAFwAAABgAAAAZAAAAGgAAABsAAAAcAAAAHQAAAB4AAAAfAAAAIAAAACEAAAAiAAAAIwAAACUAAAAnAAAAKQAAACsAAAAvAAAAMwAAADsAAABDAAAAUwAAAGMAAACDAAAAAwEAAAMCAAADBAAAAwgAAAMQAAADIAAAA0AAAAOAAAADAAEAQeAPC1EBAAAAAQAAAAEAAAABAAAAAgAAAAIAAAADAAAAAwAAAAQAAAAEAAAABQAAAAcAAAAIAAAACQAAAAoAAAALAAAADAAAAA0AAAAOAAAADwAAABAAQcQQC4sBAQAAAAIAAAADAAAABAAAAAUAAAAGAAAABwAAAAgAAAAJAAAACgAAAAsAAAAMAAAADQAAAA4AAAAPAAAAEAAAABIAAAAUAAAAFgAAABgAAAAcAAAAIAAAACgAAAAwAAAAQAAAAIAAAAAAAQAAAAIAAAAEAAAACAAAABAAAAAgAAAAQAAAAIAAAAAAAQBBkBIL5gQBAAAAAQAAAAEAAAABAAAAAgAAAAIAAAADAAAAAwAAAAQAAAAGAAAABwAAAAgAAAAJAAAACgAAAAsAAAAMAAAADQAAAA4AAAAPAAAAEAAAAAEAAAAEAAAACAAAAAAAAAABAAEBBgAAAAAAAAQAAAAAEAAABAAAAAAgAAAFAQAAAAAAAAUDAAAAAAAABQQAAAAAAAAFBgAAAAAAAAUHAAAAAAAABQkAAAAAAAAFCgAAAAAAAAUMAAAAAAAABg4AAAAAAAEFEAAAAAAAAQUUAAAAAAABBRYAAAAAAAIFHAAAAAAAAwUgAAAAAAAEBTAAAAAgAAYFQAAAAAAABwWAAAAAAAAIBgABAAAAAAoGAAQAAAAADAYAEAAAIAAABAAAAAAAAAAEAQAAAAAAAAUCAAAAIAAABQQAAAAAAAAFBQAAACAAAAUHAAAAAAAABQgAAAAgAAAFCgAAAAAAAAULAAAAAAAABg0AAAAgAAEFEAAAAAAAAQUSAAAAIAABBRYAAAAAAAIFGAAAACAAAwUgAAAAAAADBSgAAAAAAAYEQAAAABAABgRAAAAAIAAHBYAAAAAAAAkGAAIAAAAACwYACAAAMAAABAAAAAAQAAAEAQAAACAAAAUCAAAAIAAABQMAAAAgAAAFBQAAACAAAAUGAAAAIAAABQgAAAAgAAAFCQAAACAAAAULAAAAIAAABQwAAAAAAAAGDwAAACAAAQUSAAAAIAABBRQAAAAgAAIFGAAAACAAAgUcAAAAIAADBSgAAAAgAAQFMAAAAAAAEAYAAAEAAAAPBgCAAAAAAA4GAEAAAAAADQYAIABBgBcLhwIBAAEBBQAAAAAAAAUAAAAAAAAGBD0AAAAAAAkF/QEAAAAADwX9fwAAAAAVBf3/HwAAAAMFBQAAAAAABwR9AAAAAAAMBf0PAAAAABIF/f8DAAAAFwX9/38AAAAFBR0AAAAAAAgE/QAAAAAADgX9PwAAAAAUBf3/DwAAAAIFAQAAABAABwR9AAAAAAALBf0HAAAAABEF/f8BAAAAFgX9/z8AAAAEBQ0AAAAQAAgE/QAAAAAADQX9HwAAAAATBf3/BwAAAAEFAQAAABAABgQ9AAAAAAAKBf0DAAAAABAF/f8AAAAAHAX9//8PAAAbBf3//wcAABoF/f//AwAAGQX9//8BAAAYBf3//wBBkBkLhgQBAAEBBgAAAAAAAAYDAAAAAAAABAQAAAAgAAAFBQAAAAAAAAUGAAAAAAAABQgAAAAAAAAFCQAAAAAAAAULAAAAAAAABg0AAAAAAAAGEAAAAAAAAAYTAAAAAAAABhYAAAAAAAAGGQAAAAAAAAYcAAAAAAAABh8AAAAAAAAGIgAAAAAAAQYlAAAAAAABBikAAAAAAAIGLwAAAAAAAwY7AAAAAAAEBlMAAAAAAAcGgwAAAAAACQYDAgAAEAAABAQAAAAAAAAEBQAAACAAAAUGAAAAAAAABQcAAAAgAAAFCQAAAAAAAAUKAAAAAAAABgwAAAAAAAAGDwAAAAAAAAYSAAAAAAAABhUAAAAAAAAGGAAAAAAAAAYbAAAAAAAABh4AAAAAAAAGIQAAAAAAAQYjAAAAAAABBicAAAAAAAIGKwAAAAAAAwYzAAAAAAAEBkMAAAAAAAUGYwAAAAAACAYDAQAAIAAABAQAAAAwAAAEBAAAABAAAAQFAAAAIAAABQcAAAAgAAAFCAAAACAAAAUKAAAAIAAABQsAAAAAAAAGDgAAAAAAAAYRAAAAAAAABhQAAAAAAAAGFwAAAAAAAAYaAAAAAAAABh0AAAAAAAAGIAAAAAAAEAYDAAEAAAAPBgOAAAAAAA4GA0AAAAAADQYDIAAAAAAMBgMQAAAAAAsGAwgAAAAACgYDBABBpB0L2QEBAAAAAwAAAAcAAAAPAAAAHwAAAD8AAAB/AAAA/wAAAP8BAAD/AwAA/wcAAP8PAAD/HwAA/z8AAP9/AAD//wAA//8BAP//AwD//wcA//8PAP//HwD//z8A//9/AP///wD///8B////A////wf///8P////H////z////9/AAAAAAEAAAACAAAABAAAAAAAAAACAAAABAAAAAgAAAAAAAAAAQAAAAIAAAABAAAABAAAAAQAAAAEAAAABAAAAAgAAAAIAAAACAAAAAcAAAAIAAAACQAAAAoAAAALAEGgIAsDwBBQ`,mw=`display-p3`,hw=`display-p3-linear`;({...wn.spaces[dt]});var gw=new URL(`/kasumi-pass/assets/basis_transcoder-VXdx5NbI.wasm`,``+import.meta.url).toString(),_w=new URL(`/kasumi-pass/assets/basis_transcoder-o4Hde_L7.js`,``+import.meta.url).toString(),vw=new WeakMap,yw=0,bw,xw=class e extends Cd{constructor(e){super(e),this.isKTX2Loader=!0,this.transcoderPath=``,this.transcoderBinary=null,this.transcoderPending=null,this.workerPool=new wC,this.workerSourceURL=``,this.workerConfig=null,typeof MSC_TRANSCODER<`u`&&console.warn(`THREE.KTX2Loader: Please update to latest "basis_transcoder". "msc_basis_transcoder" is no longer supported in three.js r125+.`)}setTranscoderPath(e){return this.transcoderPath=e,this}setWorkerLimit(e){return this.workerPool.setWorkerLimit(e),this}async detectSupportAsync(e){return console.warn(`KTX2Loader: "detectSupportAsync()" has been deprecated. Use "detectSupport()" and "await renderer.init();" when creating the renderer.`),await e.init(),this.detectSupport(e)}detectSupport(e){return e.isWebGPURenderer===!0?this.workerConfig={astcSupported:e.hasFeature(`texture-compression-astc`),astcHDRSupported:!1,etc1Supported:e.hasFeature(`texture-compression-etc1`),etc2Supported:e.hasFeature(`texture-compression-etc2`),dxtSupported:e.hasFeature(`texture-compression-s3tc`),bptcSupported:e.hasFeature(`texture-compression-bc`),pvrtcSupported:e.hasFeature(`texture-compression-pvrtc`)}:(this.workerConfig={astcSupported:e.extensions.has(`WEBGL_compressed_texture_astc`),astcHDRSupported:e.extensions.has(`WEBGL_compressed_texture_astc`)&&e.extensions.get(`WEBGL_compressed_texture_astc`).getSupportedProfiles().includes(`hdr`),etc1Supported:e.extensions.has(`WEBGL_compressed_texture_etc1`),etc2Supported:e.extensions.has(`WEBGL_compressed_texture_etc`),dxtSupported:e.extensions.has(`WEBGL_compressed_texture_s3tc`),bptcSupported:e.extensions.has(`EXT_texture_compression_bptc`),pvrtcSupported:e.extensions.has(`WEBGL_compressed_texture_pvrtc`)||e.extensions.has(`WEBKIT_WEBGL_compressed_texture_pvrtc`)},typeof navigator<`u`&&navigator.platform!==void 0&&navigator.userAgent!==void 0&&navigator.platform.indexOf(`Linux`)>=0&&navigator.userAgent.indexOf(`Android`)<0&&this.workerConfig.astcSupported&&this.workerConfig.etc2Supported&&this.workerConfig.bptcSupported&&this.workerConfig.dxtSupported&&(this.workerConfig.astcSupported=!1,this.workerConfig.etc1Supported=!1,this.workerConfig.etc2Supported=!1)),this}init(){if(!this.transcoderPending){let t=new Ed(this.manager);t.setPriority(this.priority),t.setCache(this.cache),t.setWithCredentials(this.withCredentials);let n=new Ed(this.manager),r,i;n.setPriority(this.priority),n.setCache(this.cache),n.setWithCredentials(this.withCredentials),n.setResponseType(`arraybuffer`),this.transcoderPath===``?(r=t.loadAsync(_w),i=n.loadAsync(gw)):(t.setPath(this.transcoderPath),r=t.loadAsync(`basis_transcoder.js`),n.setPath(this.transcoderPath),i=n.loadAsync(`basis_transcoder.wasm`)),this.transcoderPending=Promise.all([r,i]).then(([t,n])=>{let r=e.BasisWorker.toString(),i=[`/* constants */`,`let _EngineFormat = `+JSON.stringify(e.EngineFormat),`let _EngineType = `+JSON.stringify(e.EngineType),`let _TranscoderFormat = `+JSON.stringify(e.TranscoderFormat),`let _BasisFormat = `+JSON.stringify(e.BasisFormat),`/* basis_transcoder.js */`,t,`/* worker */`,r.substring(r.indexOf(`{`)+1,r.lastIndexOf(`}`))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([i])),this.transcoderBinary=n,this.workerPool.setWorkerCreator(()=>{let e=new Worker(this.workerSourceURL),t=this.transcoderBinary.slice(0);return e.postMessage({type:`init`,config:this.workerConfig,transcoderBinary:t},[t]),e})}),yw>0&&console.warn(`THREE.KTX2Loader: Multiple active KTX2 loaders may cause performance issues. Use a single KTX2Loader instance, or call .dispose() on old instances.`),yw++}return this.transcoderPending}load(e,t,n,r){if(this.workerConfig===null)throw Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");let i=new Ed(this.manager);i.setPriority(this.priority),i.setCache(this.cache),i.setPath(this.path),i.setCrossOrigin(this.crossOrigin),i.setWithCredentials(this.withCredentials),i.setRequestHeader(this.requestHeader),i.setResponseType(`arraybuffer`),i.load(e,e=>{this.parse(e,t,r)},n,r)}parse(e,t,n){if(this.workerConfig===null)throw Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");if(vw.has(e))return vw.get(e).promise.then(t).catch(n);this._createTexture(e).then(e=>t?t(e):null).catch(n)}_createTextureFrom(e,t){let{type:n,error:r,data:{faces:i,width:a,height:o,format:c,type:u,dfdFlags:d}}=e,f;if(n===`error`)return Promise.reject(r);if(t.faceCount===6)f=new Cl(i,c,u);else{let e=i[0].mipmaps;f=t.layerCount>1?new Sl(e,a,o,t.layerCount,c,u):new xl(e,a,o,c,u)}return f.minFilter=i[0].mipmaps.length===1?s:l,f.magFilter=s,f.generateMipmaps=!1,f.needsUpdate=!0,f.colorSpace=eT(t),f.premultiplyAlpha=!!(d&1),f}async _createTexture(e,t={}){let n=sw(new Uint8Array(e)),r=n.vkFormat===1000066e3&&n.dataFormatDescriptor[0].colorModel===167;if(!(n.vkFormat===0||r&&!this.workerConfig.astcHDRSupported))return Ew(n);let i=t,a=this.init().then(()=>this.workerPool.postMessage({type:`transcode`,buffer:e,taskConfig:i},[e])).then(e=>this._createTextureFrom(e.data,n));return vw.set(e,{promise:a}),a}dispose(){this.workerPool.dispose(),this.workerSourceURL&&URL.revokeObjectURL(this.workerSourceURL),yw--}};xw.BasisFormat={ETC1S:0,UASTC:1,UASTC_HDR:2},xw.TranscoderFormat={ETC1:0,ETC2:1,BC1:2,BC3:3,BC4:4,BC5:5,BC7_M6_OPAQUE_ONLY:6,BC7_M5:7,PVRTC1_4_RGB:8,PVRTC1_4_RGBA:9,ASTC_4x4:10,ATC_RGB:11,ATC_RGBA_INTERPOLATED_ALPHA:12,RGBA32:13,RGB565:14,BGR565:15,RGBA4444:16,BC6H:22,RGB_HALF:24,RGBA_HALF:25},xw.EngineFormat={RGBAFormat:T,RGBA_ASTC_4x4_Format:ce,RGB_BPTC_UNSIGNED_Format:we,RGBA_BPTC_Format:Se,RGBA_ETC2_EAC_Format:ie,RGBA_PVRTC_4BPPV1_Format:te,RGBA_S3TC_DXT5_Format:I,RGB_ETC1_Format:re,RGB_ETC2_Format:R,RGB_PVRTC_4BPPV1_Format:ee,RGBA_S3TC_DXT1_Format:P},xw.EngineType={UnsignedByteType:u,HalfFloatType:_,FloatType:g},xw.BasisWorker=function(){let e,t,n,r=_EngineFormat,i=_EngineType,a=_TranscoderFormat,o=_BasisFormat;self.addEventListener(`message`,function(n){let r=n.data;switch(r.type){case`init`:e=r.config,s(r.transcoderBinary);break;case`transcode`:t.then(()=>{try{let{faces:e,buffers:t,width:n,height:i,hasAlpha:a,format:o,type:s,dfdFlags:l}=c(r.buffer);self.postMessage({type:`transcode`,id:r.id,data:{faces:e,width:n,height:i,hasAlpha:a,format:o,type:s,dfdFlags:l}},t)}catch(e){console.error(e),self.postMessage({type:`error`,id:r.id,error:e.message})}})}});function s(e){t=new Promise(t=>{n={wasmBinary:e,onRuntimeInitialized:t},BASIS(n)}).then(()=>{n.initializeBasis(),n.KTX2File===void 0&&console.warn(`THREE.KTX2Loader: Please update Basis Universal transcoder.`)})}function c(e){let t=new n.KTX2File(new Uint8Array(e)),r;function a(){t.close(),t.delete()}if(!t.isValid())throw a(),Error(`THREE.KTX2Loader:	Invalid or unsupported .ktx2 file`);if(t.isUASTC())r=o.UASTC;else if(t.isETC1S())r=o.ETC1S;else if(t.isHDR())r=o.UASTC_HDR;else throw Error(`THREE.KTX2Loader: Unknown Basis encoding`);let s=t.getWidth(),c=t.getHeight(),l=t.getLayers()||1,u=t.getLevels(),f=t.getFaces(),m=t.getHasAlpha(),h=t.getDFDFlags(),{transcoderFormat:g,engineFormat:_,engineType:v}=d(r,s,c,m);if(!s||!c||!u)throw a(),Error(`THREE.KTX2Loader:	Invalid texture`);if(!t.startTranscoding())throw a(),Error(`THREE.KTX2Loader: .startTranscoding failed`);let y=[],b=[];for(let e=0;e<f;e++){let n=[];for(let r=0;r<u;r++){let o=[],s,c;for(let n=0;n<l;n++){let l=t.getImageLevelInfo(r,n,e);e===0&&r===0&&n===0&&(l.origWidth%4!=0||l.origHeight%4!=0)&&console.warn(`THREE.KTX2Loader: ETC1S and UASTC textures should use multiple-of-four dimensions.`),u>1?(s=l.origWidth,c=l.origHeight):(s=l.width,c=l.height);let d=new Uint8Array(t.getImageTranscodedSizeInBytes(r,n,0,g)),f=t.transcodeImage(d,r,n,e,g,0,-1,-1);if(v===i.HalfFloatType&&(d=new Uint16Array(d.buffer,d.byteOffset,d.byteLength/Uint16Array.BYTES_PER_ELEMENT)),!f)throw a(),Error(`THREE.KTX2Loader: .transcodeImage failed.`);o.push(d)}let d=p(o);n.push({data:d,width:s,height:c}),b.push(d.buffer)}y.push({mipmaps:n,width:s,height:c,format:_,type:v})}return a(),{faces:y,buffers:b,width:s,height:c,hasAlpha:m,dfdFlags:h,format:_,type:v}}let l=[{if:`astcSupported`,basisFormat:[o.UASTC],transcoderFormat:[a.ASTC_4x4,a.ASTC_4x4],engineFormat:[r.RGBA_ASTC_4x4_Format,r.RGBA_ASTC_4x4_Format],engineType:[i.UnsignedByteType],priorityETC1S:1/0,priorityUASTC:1,needsPowerOfTwo:!1},{if:`bptcSupported`,basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[a.BC7_M5,a.BC7_M5],engineFormat:[r.RGBA_BPTC_Format,r.RGBA_BPTC_Format],engineType:[i.UnsignedByteType],priorityETC1S:3,priorityUASTC:2,needsPowerOfTwo:!1},{if:`dxtSupported`,basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[a.BC1,a.BC3],engineFormat:[r.RGBA_S3TC_DXT1_Format,r.RGBA_S3TC_DXT5_Format],engineType:[i.UnsignedByteType],priorityETC1S:4,priorityUASTC:5,needsPowerOfTwo:!1},{if:`etc2Supported`,basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[a.ETC1,a.ETC2],engineFormat:[r.RGB_ETC2_Format,r.RGBA_ETC2_EAC_Format],engineType:[i.UnsignedByteType],priorityETC1S:1,priorityUASTC:3,needsPowerOfTwo:!1},{if:`etc1Supported`,basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[a.ETC1],engineFormat:[r.RGB_ETC1_Format],engineType:[i.UnsignedByteType],priorityETC1S:2,priorityUASTC:4,needsPowerOfTwo:!1},{if:`pvrtcSupported`,basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[a.PVRTC1_4_RGB,a.PVRTC1_4_RGBA],engineFormat:[r.RGB_PVRTC_4BPPV1_Format,r.RGBA_PVRTC_4BPPV1_Format],engineType:[i.UnsignedByteType],priorityETC1S:5,priorityUASTC:6,needsPowerOfTwo:!0},{if:`bptcSupported`,basisFormat:[o.UASTC_HDR],transcoderFormat:[a.BC6H],engineFormat:[r.RGB_BPTC_UNSIGNED_Format],engineType:[i.HalfFloatType],priorityHDR:1,needsPowerOfTwo:!1},{basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[a.RGBA32,a.RGBA32],engineFormat:[r.RGBAFormat,r.RGBAFormat],engineType:[i.UnsignedByteType,i.UnsignedByteType],priorityETC1S:100,priorityUASTC:100,needsPowerOfTwo:!1},{basisFormat:[o.UASTC_HDR],transcoderFormat:[a.RGBA_HALF],engineFormat:[r.RGBAFormat],engineType:[i.HalfFloatType],priorityHDR:100,needsPowerOfTwo:!1}],u={[o.ETC1S]:l.filter(e=>e.basisFormat.includes(o.ETC1S)).sort((e,t)=>e.priorityETC1S-t.priorityETC1S),[o.UASTC]:l.filter(e=>e.basisFormat.includes(o.UASTC)).sort((e,t)=>e.priorityUASTC-t.priorityUASTC),[o.UASTC_HDR]:l.filter(e=>e.basisFormat.includes(o.UASTC_HDR)).sort((e,t)=>e.priorityHDR-t.priorityHDR)};function d(t,n,r,i){let a=u[t];for(let o=0;o<a.length;o++){let s=a[o];if((!s.if||e[s.if])&&s.basisFormat.includes(t)&&!(i&&s.transcoderFormat.length<2)&&(!s.needsPowerOfTwo||f(n)&&f(r)))return{transcoderFormat:s.transcoderFormat[+!!i],engineFormat:s.engineFormat[+!!i],engineType:s.engineType[0]}}throw Error(`THREE.KTX2Loader: Failed to identify transcoding target.`)}function f(e){return e<=2||!(e&e-1)&&e!==0}function p(e){if(e.length===1)return e[0];let t=0;for(let n=0;n<e.length;n++){let r=e[n];t+=r.byteLength}let n=new Uint8Array(t),r=0;for(let t=0;t<e.length;t++){let i=e[t];n.set(i,r),r+=i.byteLength}return n}};var Sw=new Set([T,w,A,O]),Cw=new Set([91]),ww={109:T,103:A,100:O,97:T,83:A,76:O,91:T,43:T,37:T,22:A,16:A,15:O,9:O,123:w,122:w,152:ie,148:R,153:z,154:ae,155:oe,156:se,[nw]:ce,158:ce,157:ce,[rw]:fe,166:fe,165:fe,134:P,133:P,132:N,131:N,138:I,137:I,140:Ee,139:Te,142:tt,141:et,146:Se,145:Se,[tw]:te,[EC]:te,[ew]:ne,[TC]:ne},Tw={109:g,103:g,100:g,97:_,83:_,76:_,91:p,43:u,37:u,22:u,16:u,15:u,9:u,123:x,122:S,152:u,148:u,153:u,154:u,155:u,156:u,[nw]:_,158:u,157:u,[rw]:_,166:u,165:u,134:u,133:u,132:u,131:u,138:u,137:u,140:u,139:u,142:u,141:u,146:u,145:u,[tw]:u,[EC]:u,[ew]:u,[TC]:u};async function Ew(e){let{vkFormat:t}=e,n;if(ww[t]===void 0)throw Error(`THREE.KTX2Loader: Unsupported vkFormat: `+t);Tw[t]===void 0&&console.warn(`THREE.KTX2Loader: Missing ".type" for vkFormat: `+t),e.supercompressionScheme===2&&(bw||=new Promise(async e=>{let t=new fw;await t.init(),e(t)}),n=await bw);let r=[];for(let i=0;i<e.levels.length;i++){let a=Math.max(1,e.pixelWidth>>i),o=Math.max(1,e.pixelHeight>>i),s=e.pixelDepth?Math.max(1,e.pixelDepth>>i):0,c=e.levels[i],l,u;if(e.supercompressionScheme===0)l=c.levelData;else if(e.supercompressionScheme===2)l=n.decode(c.levelData,c.uncompressedByteLength);else throw Error(`THREE.KTX2Loader: Unsupported supercompressionScheme.`);u=Tw[t]===1015?new Float32Array(l.buffer,l.byteOffset,l.byteLength/Float32Array.BYTES_PER_ELEMENT):Tw[t]===1016||Tw[t]===1012?new Uint16Array(l.buffer,l.byteOffset,l.byteLength/Uint16Array.BYTES_PER_ELEMENT):Tw[t]===35902||Tw[t]===35899?new Uint32Array(l.buffer,l.byteOffset,l.byteLength/Uint32Array.BYTES_PER_ELEMENT):l,r.push({data:u,width:a,height:o,depth:s})}let o=e.levelCount===0||r.length>1,c;if(Sw.has(ww[t]))c=e.pixelDepth===0?new cc(r[0].data,e.pixelWidth,e.pixelHeight):new fr(r[0].data,e.pixelWidth,e.pixelHeight,e.pixelDepth),c.mipmaps=r,c.minFilter=o?a:i,c.magFilter=i,c.generateMipmaps=e.levelCount===0,c.normalized=Cw.has(t);else{if(e.pixelDepth>0)throw Error(`THREE.KTX2Loader: Unsupported pixelDepth.`);if(e.faceCount===6){let t=[];for(let n=0;n<6;n++){let i=[];for(let e of r){let t=e.data.length/6;i.push({data:e.data.subarray(n*t,(n+1)*t),width:e.width,height:e.height})}t.push({mipmaps:i,width:e.pixelWidth,height:e.pixelHeight})}c=new Cl(t)}else c=new xl(r,e.pixelWidth,e.pixelHeight);c.minFilter=o?l:s,c.magFilter=s}return c.type=Tw[t],c.format=ww[t],c.colorSpace=eT(e),c.needsUpdate=!0,c}function eT(e){let t=e.dataFormatDescriptor[0];return t.colorPrimaries===1?t.transferFunction===2?dt:ft:t.colorPrimaries===10?t.transferFunction===2?mw:hw:(t.colorPrimaries===0||console.warn(`THREE.KTX2Loader: Unsupported color primaries, "${t.colorPrimaries}"`),``)}var tT=`
varying vec2 vUv;
void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }
`,nT=`
varying vec2 vUv;
uniform vec2 pixel;
uniform sampler2D sceneDepth, sceneColor, weather;
uniform highp sampler2DShadow shadowTex;
uniform mat4 lightSpace, worldFromClip;
uniform vec3 eye, sunDir;
uniform float daylight, sunPower, clock, quality;

float linearD(vec2 uv) {
  return .045 / (1.0003 - texture(sceneDepth, uv).x);
}
float interleave(vec2 p){
  return fract(52.982 * fract(dot(p,vec2(.06711056,.00583715))));
}
void main(){
  vec2 uv = vUv;
  float z = texture(sceneDepth,uv).x;
  vec4 p = worldFromClip * vec4(uv*2.-1., z*2.-1.,1.);
  vec3 line = p.xyz/p.w-eye;
  float range = length(line);
  vec3 dir = line/max(.0001,range);
  float jitter = interleave(gl_FragCoord.xy);
  float dist = min(38.,range);
  float steps = floor(mix(9.,22.,quality)+.5);
  vec3 a = (lightSpace*vec4(eye,1.)).xyz*.5+.5;
  vec3 b = mat3(lightSpace)*dir*dist*.5/steps;
  float scattering = 0.;
  for (int i = 0; i<22; i++) {
    if(float(i) >= steps) break;
    vec3 sampleAt = a + b*(float(i)+jitter);
    float sun = texture(shadowTex,sampleAt);
    scattering += sun*(1.-.64*float(i)/steps);
  }
  float w = texture(weather, (eye.xz+dir.xz*dist*.68)*.043-vec2(.007,.0013)*clock).r;
  float towards = pow(max(0.,dot(dir,sunDir)),4.);
  float shaft = scattering / steps * (1.-exp(-dist*.059)) * (.084+1.04*towards) * (daylight*sunPower) * (.72 + .52*w);
  float center = linearD(uv);
  float ao = 0.;
  if (center < 24.) {
    float radius = clamp(.37/center, .003, .13);
    float angle = jitter * 6.283;
    vec2 q = vec2(cos(angle),sin(angle));
    for(int i=0;i<6;i++){
      vec2 off = q*vec2(pixel.x/pixel.y,1.) * radius * (.10 + float(i)*.132);
      float f = center - linearD(uv + off);
      float g = center - linearD(uv - off);
      float thickness = .46 + center*.012;
      float weight = smoothstep(.003, .04, f+g-.0019*center);
      ao += weight * ((1.-smoothstep(.01,thickness,abs(f)))*step(.008,f)
                   + (1.-smoothstep(.01,thickness,abs(g)))*step(.008,g));
      q = mat2(-.73737,.67549,-.67549,-.73737)*q;
    }
    ao *= .106 * (1.-smoothstep(13.,24.,center));
  }
  vec3 c = texture(sceneColor, uv).rgb;
  float energy=dot(c,vec3(.36,.5,.14));
  // The translucent falls leave the rear cliff in the depth buffer.
  // Attenuate its contact only through bright, aerated water. Otherwise
  // even a nearly white sheet inherits a dark stripe from every ledge.
  vec3 hit=eye+line;
  float spray=smoothstep(7.46,8.81,hit.x)*(1.-smoothstep(3.24,3.93,hit.y));
  spray*=1.-smoothstep(2.23,3.45,abs(hit.z+2.61));
  ao*=1.-spray*smoothstep(.041,.151,energy)*.94;
  float bloom = max(0.,energy-.83);
  gl_FragColor = vec4(shaft, min(.65,ao), min(bloom,5.), center);
}
`,rT=`
varying vec2 vUv;
uniform vec2 pixel;
uniform sampler2D sceneColor, sceneDepth, history;
uniform vec3 traveler, travel;
uniform mat4 unjitteredInv, priorVP;
uniform float confidence, elapsed;
float energy(vec3 x){return dot(x,vec3(.267,.641,.092));}
vec3 encodeLight(vec3 x){return x/(1.+energy(x));}
vec3 expandLight(vec3 x){return x/max(.004,1.-energy(x));}
vec3 current(vec2 uv){return encodeLight(texture(sceneColor,uv).rgb);}
void main(){
  float depth=texture(sceneDepth,vUv).x;
  vec4 h=unjitteredInv*vec4(vUv*2.-1.,depth*2.-1.,1.);
  vec3 position=h.xyz/h.w;
  float z=1./h.w;
  vec3 p=position-traveler;
  // Resolve the close silhouette in the walker's translating frame. Keep
  // accumulation short on the moving limbs and independently animated scarf.
  float rig=(1.-smoothstep(.48,.74,length(p.xz)))*smoothstep(.0,.45,p.y)*(1.-smoothstep(1.92,2.12,p.y));
  vec4 last=priorVP*vec4(position-travel*rig,1.);
  vec2 uv=last.xy/max(.001,last.w)*.5+.5;
  vec2 bounds=abs(uv-.5);
  float valid=confidence*step(max(bounds.x,bounds.y),.4999);
  vec4 old=texture(history,uv);
  vec2 motion=(uv-vUv)/pixel;
  float speed=length(motion);
  float dz=abs(last.w-old.w);
  float limit=.023+.015*z;
  float disocclusion=smoothstep(limit,limit*4.,dz);
  vec3 m=current(vUv);
  vec3 a=current(vUv+vec2(pixel.x,0.));
  vec3 b=current(vUv-vec2(pixel.x,0.));
  vec3 c=current(vUv+vec2(0.,pixel.y));
  vec3 d=current(vUv-vec2(0.,pixel.y));
  vec3 mean=.2*(a+b+c+d+m);
  vec3 variance=.2*(a*a+b*b+c*c+d*d+m*m)-mean*mean;
  vec3 spread=sqrt(max(vec3(0.),variance));
  vec3 radius=spread*mix(1.67,1.17,smoothstep(.5,28.,speed))+.0021;
  vec3 diff=encodeLight(old.rgb)-mean;
  vec3 amount=abs(diff)/radius;
  vec3 prior=mean+diff/max(1.,max(amount.x,max(amount.y,amount.z)));
  float change=abs(energy(prior-m))/(.073+energy(m));
  float weight=.847-.242*smoothstep(.32,17.,speed)-.177*rig;
  weight-=.133*rig*smoothstep(.021,.048,elapsed);
  weight*=1.-disocclusion*mix(.432,.91,smoothstep(.36,3.,speed));
  weight*=1.-.47*smoothstep(.29,.87,change);
  gl_FragColor=vec4(expandLight(mix(m,prior,weight*valid)),z);
}
`,iT=`
varying vec2 vUv;
uniform vec2 pixel;
uniform sampler2D sceneColor, airTex, sceneDepth;
uniform float clock, daylight, accumulated;
float luma(vec3 c){return dot(c,vec3(.28,.6,.12));}

vec3 filtered(vec2 p){
  vec3 m = texture(sceneColor,p).rgb;
  vec3 n = texture(sceneColor,p+vec2(0.,pixel.y)).rgb;
  vec3 s = texture(sceneColor,p-vec2(0.,pixel.y)).rgb;
  vec3 e = texture(sceneColor,p+vec2(pixel.x,0.)).rgb;
  vec3 w = texture(sceneColor,p-vec2(pixel.x,0.)).rgb;
  vec3 avg = (n+s+e+w)*.25;
  if(accumulated>.5){
    vec3 high=max(max(n,s),max(e,w));
    vec3 low=min(min(n,s),min(e,w));
    // History is rejected at a moving silhouette. Soften the brightest
    // steps along that contour while preserving the surrounding weave.
    float span = abs(luma(n-s)) + abs(luma(w-e));
    float inv = 1. / (.072 + luma(avg+m));
    float fringe = smoothstep(.23,.61,span*inv)*smoothstep(.044,.182,abs(luma(m-avg))*inv);
    vec3 crisp=m+mix(.397,-.495,fringe)*(m-avg);
    return max(vec3(0.),clamp(crisp,min(low,m)*.947,max(high,m)*1.045));
  }
  float contrast = abs(luma(avg-m))/(luma(m)+.08);
  vec2 edge = vec2(luma(n-s),luma(w-e));
  edge /= max(.001,max(abs(edge.x),abs(edge.y)));
  vec3 smoothEdge = (texture(sceneColor,p + edge*pixel*.59).rgb + texture(sceneColor,p - edge*pixel*.59).rgb)*.5;
  return max(vec3(0.),mix(m+.26*(m-avg), mix(smoothEdge,avg,.18),smoothstep(.14,.67,contrast)*.64));
}
vec3 curve(vec3 c) {
  vec3 v = max(vec3(0.),c);
  vec3 x = (v*(2.51*v+.03))/(v*(2.43*v+.59)+.14);
  return clamp(x,0.,1.);
}
void main(){
  vec3 color = filtered(vUv);
  vec4 center = texture(airTex,vUv);
  // Joint upsample. A close shoulder and the distant mist behind it often
  // share one scattering texel. Reject the distant depth at the silhouette.
  float linearZ=.045/(1.0003-texture(sceneDepth,vUv).x);
  float diff=abs(linearZ-center.w);
  float scale=1./(.044+.066*linearZ);
  float valid=1./(1.+diff*scale);
  vec3 soft = center.xyz*(valid*2.);
  float total = valid*2.;
  float bloom = center.z;
  for(int i=0; i<4; i++){
    float u = float(i)*2.4;
    vec2 v = vec2(cos(u),sin(u))*pixel;
    vec4 ar = texture(airTex,vUv+v*(2.+1.13*float(i)));
    float weight = 1. / (1. + scale*abs(ar.w-linearZ));
    soft += ar.xyz * weight; total += weight;
    bloom += texture(airTex,vUv+v*(7.+6.89*float(i))).z;
  }
  soft /= max(.67,total);
  color *= 1.-mix(soft.y,center.y,.29*valid);
  color += soft.x*vec3(1.,.718,.40);
  color += vec3(1.,.76,.49)*(.049*soft.z+.018*bloom);
  vec2 q=vUv*2.-1.;
  float vignette=1.-.27*smoothstep(.22,1.72,dot(q,q));
  color = curve(color*vignette*.89);
  float l=luma(color);
  color = mix(vec3(l),color,1.025);
  color = mix(color,vec3(.016,.024,.029),.167*pow(1.-l,5.));
  color *= mix(vec3(.91,1.00,1.018),vec3(1.044,1.005,.964),smoothstep(.05,.87,l));
  color = pow(max(color,vec3(0.)),vec3(1./2.22));
  float grain = fract(52.982*fract(dot(gl_FragCoord.xy+floor(clock*20.),vec2(.06711,.00583))));
  color += .009*(grain-.5);
  gl_FragColor = vec4(color,1.);
}
`;function aT(e=!1,t=!1){let n=new ur(1,1,t?{format:w,type:S,depthBuffer:e}:{type:_,depthBuffer:e});return e&&(n.depthTexture=new El(1,1,h)),n}function oT(e,t){let n=e===`low`,r=(n?[1440,1600,1800]:t?[1200,1440,1600,1792,1920]:[1600,1800,2048,2304,2560,2880,3200,3520,3840]).map(e=>e*e*9/16);n&&r.push(2304e3);let i=n?r.length-1:t?3:5,a=0,o=0,s=0,c=0;return{sample:function(e,t){if(!(e>0&&e<=.5)||(a=Math.max(0,a-e),e>.021&&s++,++c<80&&s<8)||n&&i===1&&c<32)return!1;let l=i;if(s>=3&&i>0&&t>r[0]*1.05){for(;i>0&&r[i-1]>t*.94;)i--;i=Math.max(n&&(i>1||s<6)?1:0,i-(s>=8&&c<32?2:1)),a=n?4:i<=3?3.42:6.5,o=0}else o=s===0?o+c:Math.max(0,o-70*s),a<.001&&o>=(n?240:i<=3?160:320)&&i<r.length-1&&t>=.98*r[i]&&(i++,o=0);return s=c=0,i!==l},resetTiming(){c=o=s=a=0},get pixels(){return r[i]}}}async function sT({renderer:e,atlas:t}){let n=e.domElement,r=new xi,i=new _f(61.5,1,.045,150);i.rotation.order=`YXZ`;let a=await xy(t),o=Cy(a),{palette:c,depth:l}=r2(a,o),u=(e,t)=>l.set(e,t??l.get(c.stone));r.add(function(e){let t=new xs(new nu(1,1,1),new hu({uniforms:e,side:1,depthWrite:!1,depthTest:!0,vertexShader:`
        varying vec3 ray;
        void main(){
          ray=position;
          vec4 coord = projectionMatrix * vec4(mat3(viewMatrix)*position, 1.);
          gl_Position=coord.xyww;
        }
      `,fragmentShader:`
        varying vec3 ray;
        ${Ty}
        uniform float clock;
        uniform sampler2D weather;
vec3 sky(vec3 ray){
  float a = atan(ray.x, -ray.z) - atan(sunDir.x, -sunDir.z);
  float h = asin(clamp(ray.y,-1.,1.));
  float u = .5 + (acos(cos(a + 1.427)) - 1.5707963) * .31830989;
  // The photo describes clouds and distant light. Sample the horizon band
  // at a softer mip and put a pair of stable, fine ridges into its haze.
  vec2 arc=vec2(cos(a),sin(a));
  float horizon=1.-smoothstep(.046,.117,abs(h+.027));
  float clouds=smoothstep(.052,.316,h);
  float drift=.0023*sin(clock*.0245)+.0018*cos(clock*.051)-.0018;
  vec2 uv=vec2(u+drift*clouds, clamp(.46+h*.46,.002,.997));
  vec3 c = textureLod(valley,uv,.061+1.083*horizon).rgb;
  if(horizon>0.){
    vec3 group=textureLod(weather,arc*.321+.192,0.).rgb-.5;
    vec3 fine=textureLod(weather,arc*2.164,0.).rgb-.5;
    float relief=group.r*.021+group.g*.008+fine.r*.0043+fine.g*.0029+fine.b*.0011;
    float crest=.021*sin(9.*a+1.29)+.017*cos(17.*a-.632)+.0073*sin(31.*a)+relief;
    float distant=1.-smoothstep(-.005,.004,h-crest+.025);
    float close=1.-smoothstep(-.0027,.0021,h+.061+.036*sin(6.*a+1.722)-relief*.897-.008*sin(a*46.));
    float sky=textureLod(weather,arc*.053+clock*.00011,1.).r;
    vec3 haze=textureLod(valley,vec2(u,.487+.014*h+.0035*group.g),2.29).rgb;
    vec3 mountain=textureLod(valley,vec2(u,.411+.037*h),1.98).rgb;
    vec3 distantHill=mix(haze,mountain,(.28+.19*sky)*distant+.25*close);
    distantHill+=vec3(.012,.016,.026)*distant;
    c=mix(c,distantHill,.534*horizon);
  }
  if(clouds>.002){
    vec3 filaments=textureLod(weather,vec2(ray.x+ray.z,ray.y)*vec2(.48,.927)-vec2(drift*3.,0.),.51).rgb;
    c*=1.+clouds*(.061*(filaments.g-.5)+.084*(filaments.r-.5));
  }
  float toward = max(0., dot(ray, sunDir));
  c *= mix(vec3(.27,.43,.67), vec3(1.32,1.15,.95), .20+.80*pow(toward,2.));
  c = mix(c, vec3(.19,.31,.47), smoothstep(.43, 1.26, h));
  c *= 1.32;
  c += vec3(1.5,.93,.43) * (pow(toward, 21.) * .49 + pow(toward, 650.) * 3.5 + pow(toward, 13000.) * 11.);
  // Deep, desaturated blue at last light, with a rose band below the clouds.
  float glow=pow(max(0.,1.-abs(h-.02)),5.)*(.064+.057*toward);
  vec3 dusk=c*vec3(.153,.222,.363)+vec3(.91,.373,.251)*glow;
  return mix(dusk,c*(.72+.28*sunPower),daylight);
}
        void main(){ gl_FragColor = vec4(sky(normalize(ray)), 1.); }
      `}));return t.name=`Valley`,t.frustumCulled=!1,t.renderOrder=950,t}(o));let d=new Sf(-30,30,23,-23,1,101),f=new G(0,3,-4);d.position.copy(f).addScaledVector(Sy,52),d.lookAt(f),d.updateMatrixWorld();let p=Math.min(4096,e.capabilities.maxTextureSize),m=new ur(p,p,{format:O}),g=new El(p,p,h);g.magFilter=g.minFilter=s,g.compareFunction=515,m.depthTexture=g,o.shadowTex.value=g,o.lightSpace.value.multiplyMatrices(d.projectionMatrix,d.matrixWorldInverse);let v=new xi;r.add(v);let y=new ls({colorWrite:!1,side:2}),b=new Sf(-1.42,1.42,1.42,-1.42,.12,9),x=new ur(768,768,{format:O}),S=new El(768,768,h);S.magFilter=S.minFilter=s,S.compareFunction=515,o.movingDepth.value=x.depthTexture=S;let C=new G,w=[];function T(){C.copy(o.traveler.value),C.y+=.92,b.position.copy(C).addScaledVector(Sy,3.5),b.lookAt(C),b.updateMatrixWorld(),o.movingSpace.value.multiplyMatrices(b.projectionMatrix,b.matrixWorldInverse),v.overrideMaterial=y,e.setRenderTarget(x);for(let e of w)e(!0);e.render(v,b);for(let e of w)e(!1);v.overrideMaterial=null}let E=[],D=[],k=[],A=e.getContext(),j=aT(!0,function(){if(!A.getExtension(`EXT_color_buffer_float`))return!1;let t=aT(!0,!0);e.setRenderTarget(t);let n=A.checkFramebufferStatus(A.FRAMEBUFFER)===A.FRAMEBUFFER_COMPLETE;return e.setRenderTarget(null),t.dispose(),n}()),M=aT(),N=[aT(),aT()],P=!1,F=0,I=-1,ee=new q,L=new q,te=new G,ne=[[.0547,-.167],[-.1953,.167],[.3047,-.389],[-.3203,-.056],[.1797,.278],[-.0703,-.278],[.4297,.056],[-.3828,.389]],re=new ur(640,360,{type:_});n.addEventListener(`webglcontextlost`,()=>{for(let e of[j,M,re,m,x,...N])e.dispose()});let R=i.clone(),ie=new G,z=new G(0,1,0),ae=new ts,oe=new cr,se=new cr;function ce(){ae.set(z,.05).applyMatrix4(R.matrixWorldInverse);let e=ae.normal;oe.set(e.x,e.y,e.z,ae.constant);let t=R.projectionMatrix.elements;se.set((Math.sign(e.x)+t[8])/t[0],(Math.sign(e.y)+t[9])/t[5],-1,(1+t[10])/t[14]);let n=oe.dot(se);n<.001||(oe.multiplyScalar(2/n),t[2]=oe.x,t[6]=oe.y,t[10]=oe.z+1,t[14]=oe.w,R.projectionMatrixInverse.copy(R.projectionMatrix).invert())}o.mirrored.value=re.texture;let le=new Sf(-1,1,1,-1,0,1),ue=new au(2,2),de={...o,pixel:{value:new _n(1,1)},sceneColor:{value:j.texture},sceneDepth:{value:j.depthTexture},history:{value:N[0].texture},travel:{value:new G},confidence:{value:0},elapsed:{value:0},accumulated:{value:0},unjitteredInv:{value:new q},priorVP:{value:ee},airTex:{value:M.texture},eye:{value:i.position},worldFromClip:{value:new q},quality:{value:1}},fe=e=>new xs(ue,new hu({vertexShader:tT,fragmentShader:e,uniforms:de,depthTest:!1,depthWrite:!1})),pe=fe(nT),me=fe(iT),he=fe(rT),ge={value:j.texture};me.material.uniforms={...de,sceneColor:ge};let _e=matchMedia(`(pointer:coarse)`).matches,ve=`auto`,ye={auto:oT(`auto`,_e),low:oT(`low`,_e),high:void 0,native:void 0},be=!0,xe=-1;function Se(t=ve){be=!0,ve!==t&&ye[t]?.resetTiming(),ve=t;let r=Math.max(1,n.clientWidth),a=Math.max(1,n.clientHeight),s=ye[ve]?.pixels??(ve===`high`?8294400:16777216),c=Math.min(ve===`high`?4:ve===`auto`&&!_e?Math.max(1.38,devicePixelRatio):devicePixelRatio,Math.sqrt(s/(r*a)),e.capabilities.maxTextureSize/Math.max(r,a)),l=Math.max(1,Math.round(r*c)),u=Math.max(1,Math.round(a*c));P=ve===`native`,de.accumulated.value=+!!P,F=0;for(let e of N)e.setSize(P?l:1,P?u:1);o.reliefMode.value=+!!P,(l!==n.width||u!==n.height)&&e.setSize(l,u,!1),i.aspect=r/a,i.updateProjectionMatrix(),j.setSize(l,u);let d=Math.min(.5,Math.sqrt((t===`native`?145e4:t===`high`?7e5:t===`auto`?533e3:288e3)/(l*u)));M.setSize(Math.ceil(l*d),Math.ceil(u*d)),de.pixel.value.set(1/l,1/u),de.quality.value=t===`low`?0:t===`auto`?.385:t===`high`?.615:1;let f=t===`low`?480:t===`auto`?864:1152;re.setSize(f,Math.min(f*2,Math.ceil(f*a/r))),xe=-1}let Ce=[],we=[],Te=[],Ee=null,et=!0,tt=!1;n.addEventListener(`webglcontextlost`,()=>{Ee=null,et=!0,tt=!1});let nt=new la(new G(-11,-.25,-6.4),new G(12,0,1.3)),B=new wc,rt=new q,it=[[-11.8,-6.83],[11.81,-6.83],[11.81,2.14],[-11.8,2.14]].map(([e,t])=>new cr(e,Sv,t,1)),at=it.map(()=>new cr);function V(){let{width:e,height:t}=re,n=1,r=-1;for(let e=0;e<4;e++){let t=at[e].copy(it[e]).applyMatrix4(o.mirrorUV.value);t.w>.01&&(n=Math.min(n,t.y/t.w),r=Math.max(r,t.y/t.w))}for(let e=0;e<4;e++){let t=at[e],i=at[(e+1)%4];if(t.w>.01==i.w>.01)continue;let a=(t.y+(i.y-t.y)*(.01-t.w)/(i.w-t.w))/.01;n=Math.min(n,a),r=Math.max(r,a)}let i=Math.max(0,Math.floor((.394+.5*n)*t)),a=Math.min(t,Math.ceil((.606+.5*r)*t)),s=a-i;if(s<=0||s===t){re.viewport.set(0,0,e,t);return}re.viewport.set(0,i,e,s);let c=R.projectionMatrix.elements,l=(a+i)/t-1;for(let e=1;e<16;e+=4)c[e]=(c[e]-l*c[e+2])*t/s;R.projectionMatrixInverse.copy(R.projectionMatrix).invert()}function ot(t){if(Ee&&!tt&&A.getQueryParameter(Ee,A.QUERY_RESULT_AVAILABLE)&&(et=!!A.getQueryParameter(Ee,A.QUERY_RESULT),A.deleteQuery(Ee),Ee=null),xe>=0&&t>=xe&&(!et||t-xe<(ve===`low`?.095:.042))||(rt.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),xe>=0&&!B.setFromProjectionMatrix(rt).intersectsBox(nt))||(we.length||r.traverse(e=>{e instanceof xs&&(e.material===c.river&&function(e){e.onBeforeRender=(e,t,n)=>{n!==i||Ee||(Ee=A.createQuery())&&(A.beginQuery(A.ANY_SAMPLES_PASSED_CONSERVATIVE,Ee),tt=!0)},e.onAfterRender=()=>{tt&&=(A.endQuery(A.ANY_SAMPLES_PASSED_CONSERVATIVE),!1)}}(e),(e.material===c.leaf||e.material===c.grass||e.material===c.fern)&&Te.push(e),e.material===c.river||e.material===c.cascade)&&we.push(e)}),!we.length))return;let n=i.getWorldDirection(ie);n.y=-n.y,R.position.copy(i.position),R.position.y=2*Sv-i.position.y,R.up.set(0,-1,0),R.lookAt(ie.add(R.position)),R.projectionMatrix.copy(i.projectionMatrix),R.updateMatrixWorld(),ce(),o.mirrorUV.value.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse),V(),o.reflecting.value=1;for(let e of we)e.visible=!1;let a=Te.map(e=>e.visible);for(let e of Te)e.visible=!1;for(let e of Ce)e(R);e.setRenderTarget(re),e.render(r,R);for(let e of Ce)e(null);Te.forEach((e,t)=>{e.visible=a[t]});for(let e of we)e.visible=!0;o.reflecting.value=0,xe=t}return e.info.autoReset=!1,Se(),{renderer:e,scene:r,dynamic:v,camera:i,palette:c,shared:o,caster:u,bake:function(){for(let e of k)e(null);let t=[];v.visible=!1,r.traverse(e=>{if(!(e instanceof xs||e instanceof yl))return;let n=e.material,r=e.visible,i=e.geometry.boundingSphere?.center,a=i&&i.x<-8&&i.z<-17&&[`bark`,`kaede`,`maple`,`cedar`].includes(e.name)?void 0:l.get(n);a?e.material=a:e.visible=!1,t.push(()=>{e.material=n,e.visible=r})}),e.setRenderTarget(m),e.render(r,d),e.setRenderTarget(null),t.forEach(e=>e()),v.visible=!0,e.setRenderTarget(x),e.clear(),e.setRenderTarget(null);for(let e of E)e()},onBake:E,onView:k,onMirror:Ce,onActorDepth:w,prewarm:async function(){e.setRenderTarget(j);try{await e.compileAsync(r,i);for(let t of[j,re]){e.setRenderTarget(t);for(let t of D){let n=!t.visible;t.visible=!0,e.render(t,i),t.visible=!n}}}finally{e.setRenderTarget(null)}},sleepers:D,resize:Se,draw:function(t){be=!1,e.info.reset(),o.clock.value=t,i.updateMatrixWorld(),T();for(let e of k)e(i);if(ot(t),P){L.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),de.unjitteredInv.value.copy(L).invert();let[e,t]=ne[F%8],r=i.projectionMatrix.elements;r[8]+=2*e/n.width,r[9]+=2*t/n.height,i.projectionMatrixInverse.copy(i.projectionMatrix).invert()}if(de.worldFromClip.value.multiplyMatrices(i.matrixWorld,i.projectionMatrixInverse),e.setRenderTarget(j),e.render(r,i),e.setRenderTarget(M),e.render(pe,le),P){i.updateProjectionMatrix();let n=N[F%2];de.history.value=N[(F+1)%2].texture,de.travel.value.subVectors(o.traveler.value,te),de.elapsed.value=t-I,de.confidence.value=+(F>0&&t>=I&&t-I<.115&&de.travel.value.lengthSq()<.415),e.setRenderTarget(n),e.render(he,le),ge.value=n.texture,F++,ee.copy(L),te.copy(o.traveler.value),I=t}else ge.value=j.texture;e.setRenderTarget(null),e.render(me,le)},adjust:function(e){ye[ve]?.sample(e,n.width*n.height)&&Se()},get dirty(){return be}}}function cT(e,t){let n=new hu({uniforms:e.shared,transparent:!0,depthWrite:!1,blending:2,vertexShader:`
      varying vec2 vUv;
      attribute vec3 anchor;
      void main(){
        vUv=uv;
        vec4 p=viewMatrix*vec4(anchor,1.);
        p.xyz += normalize(-p.xyz)*.36;
        p.xy += position.xy * clamp(-p.z*.53,.55,2.24);
        gl_Position=projectionMatrix*p;
      }
    `,fragmentShader:`
      varying vec2 vUv;
      uniform float clock, daylight;
      void main(){
        float q=length(vUv-.5)*2.;
        float halo=exp(-q*5.7) * (1.-smoothstep(.58,1.,q));
        gl_FragColor=vec4(vec3(1.,.394,.094),halo*(.48-.23*daylight)*(.92+.04*sin(clock*13.)));
      }
    `}),r=new au(1,1),i=new Ef;i.setIndex(r.index),i.setAttribute(`position`,r.attributes.position),i.setAttribute(`uv`,r.attributes.uv),i.setAttribute(`anchor`,new fc(new Float32Array(t.flames.flatMap(e=>e.toArray())),3)),i.instanceCount=t.flames.length;let a=new xs(i,n);a.frustumCulled=!1,a.name=`Lantern glow`,e.scene.add(a)}function lT(e,t){let n=cv(424),r=new bo,i=[],a=[];for(let e=0;e<1350;e++){let e=n(-12,11),t=n(-21,15),r=(t<-14?3.12:.38)+n(.16,6.44);i.push(e,r,t),a.push(n(0,ov),n(.45,1.65),n(.34,1.29))}r.setAttribute(`position`,new so(i,3)),r.setAttribute(`params`,new so(a,3));let o={value:0},s=new yl(r,new hu({uniforms:{...e.shared,screen:o},transparent:!0,blending:2,depthWrite:!1,vertexShader:`
      varying float alpha;
      attribute vec3 params;
      uniform float clock, screen, breeze, daylight;
      uniform mat4 lightSpace;
      uniform highp sampler2DShadow shadowTex;
      void main(){
        float t=clock*.29*params.y+params.x;
        vec3 p=position;
        p.x+=sin(t*.6)*1.8+.16*breeze;
        p.y+=cos(t+position.x)*.49;
        p.z+=sin(t*1.2)*.64;
        vec4 v=viewMatrix*vec4(p,1.);
        float sun=texture(shadowTex,(lightSpace*vec4(p,1.)).xyz*.5+.5);
        alpha=(.13+.87*sun)*(.63+.36*sin(t*4.))+(.73*(1.-daylight))*pow(max(0.,cos(t*4.14)),3.);
        alpha*=smoothstep(.5,2.,-v.z)*(1.-smoothstep(7.,17.,-v.z));
        gl_PointSize=clamp((.027-.007*daylight)*params.z*screen/max(.01,-v.z),1.6,21.);
        gl_Position=projectionMatrix*v;
      }
    `,fragmentShader:`
      varying float alpha;
      void main(){
        float q=length(gl_PointCoord-.5)*2.;
        gl_FragColor=vec4(1.,.76,.42,alpha*(.47*exp(-q*q*22.)+.162*(1.-smoothstep(0.,1.,q))));
      }
    `}));s.name=`Airborne pollen`,e.scene.add(s);let c=new bo,l=[];for(let e=0;e<3;e++)for(let t=0;t<138;t++)l.push(t/138,e-1,n(-.5,.5));c.setAttribute(`position`,new so(l,3));let u=$(gv.x,gv.floor+1.36,-19.824),d={value:0},f=new yl(c,new hu({uniforms:{...e.shared,screen:o,origin:{value:u},age:d},transparent:!0,depthWrite:!1,vertexShader:`
      uniform float clock,screen,age,breeze;
      uniform vec3 origin;
      varying float weight;
      void main(){
        float h=fract(position.x+clock*.239);
        float t=clock*.9+position.y*.38;
        float twist=h*12.3-2.3*t;
        vec3 p=origin;
        p.y+=h*1.24;
        p.x+=.062*position.y + h*(.145*sin(6.*h-t)+breeze*.31*h) + h*position.z*.072;
        p.x+=sin(twist)*(.016+.069*h);
        p.z+=.045*position.y+h*.12*cos(twist*.78);
        vec4 v=viewMatrix*vec4(p,1.);
        weight=(.017+.022*smoothstep(h*2.,h*2.+.38,age)*(1.-smoothstep(1.1,14.,age)))*(1.-h);
        gl_PointSize=clamp((.044+.27*h)*screen/max(.1,-v.z),1.,167.);
        gl_Position=projectionMatrix*v;
      }
    `,fragmentShader:`
      varying float weight;
      void main(){
        float v=length(gl_PointCoord-.5)*2.;
        gl_FragColor=vec4(.65,.63,.59,weight*exp(-v*v*5.1));
      }
    `}));return f.frustumCulled=!1,f.name=`Incense smoke`,e.scene.add(f),()=>{o.value=e.renderer.domElement.height,d.value=Math.max(0,t.time-t.triggered.incense-.626)}}function uT(e,t,n){let r=n.group();for(let e of[-1,0,1]){let t=$(e*.067+.016,.337-.046*e*e-.022*e,e*.043);r.use(`wood`,0xaf7738,1.093).rod($(e*.028,0,0),t,.0049,.0038,9);let n=dT(t,.005);r.use(`flame`,0xff631b,3.28+e*.461).rod(t,n,.0047,.0044,9),r.use(`stone`,0xc1b7a7,.831).rod(n,dT(n,.008-.004*e),.0043,.0026,8)}r.flush(),r.root.position.set(gv.x,gv.floor+1.038,-19.829);let i=e.shared.lamps.value[10];return()=>{let e=t.time-t.triggered.incense;i.set(gv.x,gv.floor+1.35,-19.814,.025+Z(.23,.6,e)*(.16*(1-Z(.67,1.79,e))))}}function dT(e,t){return e.clone().add($(0,t,0))}function fT(e,t,n,r,i,a){cT(t,r);let o=pT(t,n),s=fy(e,t),c=lT(t,n),l=hy(t,n,a),u=uT(t,n,e);return()=>{o(),s(),c(),u();let e=Math.max(0,n.time-n.triggered.bell-.434);i.rotation.z=e<.69?.223*Z(0,.429,e)-.322*Z(.43,.694,e):-.094*Math.exp(-(e-.69)*1.73)*Math.cos((e-.69)*9.26);let t=n.time-n.triggered.basin-.488,r=Z(.02,.378,t)-Z(2.121,2.391,t),d=Z(.247,.86,t)-Z(1.757,2.284,t),f=Z(.61,1.009,t)-Z(1.285,1.76,t),p=Z(.335,.805,d)*(1-f);a.position.set(vv.x+.425-d*.61,vv.floor+.907+r*.251-f*.514-.184*p,vv.z-.223+d*.229),a.rotation.set(-.49*f,d*.24,.51*f+.33*Z(1.374,1.736,t)*(1-Z(1.822,2.083,t))),l()}}function pT(e,t){let n=cv(679),r=[],i=[],a=(e,t,n)=>(r.push(e,t,n),r.length/3-1),o=[[-.322,.003,.039],[-.246,.027,.041],[-.204,.055,.047],[-.149,.064,.046],[-.059,.084,.012],[.029,.083,0],[.107,.061,-.012],[.17,.023,-.019]];for(let e=0;e<o.length;e++){let[t,n,r]=o[e];for(let o=0;o<9;o++){let s=o/8*ov,c=a(Math.cos(s)*n,r+Math.sin(s)*n*.94,t);o&&e&&i.push(c-10,c-9,c,c-10,c,c-1)}}for(let e of[-1,1]){let t=a(0,.033,-.102),r=a(e*.197,.058,-.091),o=a(e*.374,.05,-.183),s=a(0,.011,.13);for(let n=1;n<=11;n++){let r=n/11,o=a(r*.384*e,.011-n%2*.009,.146-.044*r*r);i.push(t,s,o),s=o}i.push(t,r,s,r,o,s);for(let t=0;t<8;t++){let r=t/8,c=a(e*.344,.018,-.158+r*.141),l=.577+.077*Math.sin(r*5+.03),u=-.14+r*.361,d=a(e*l,.041+n(-.011,.017),u),f=a(e*(l-.037),.028,u+.037);i.push(o,c,d,d,f,c,c,f,s)}let c=a(0,-.014,.092),l=a(e*.104,-.029,.302),u=a(0,-.029,.327);i.push(c,l,u)}let s=new bo;s.setAttribute(`position`,new so(r,3)),s.setIndex(i);let c=new bc(s,new hu({side:2,uniforms:e.shared,vertexShader:`
      uniform float clock,breeze;
      varying vec3 W;
      void main(){
        vec3 p=position;
        float seed=float(gl_InstanceID)*27.371;
        float phase=clock*(23.18+sin(seed)*1.81)+seed;
        float burst=smoothstep(-.69,-.22,sin(clock*2.27+seed*.323)+.16*breeze);
        float u=abs(p.x);
        float joint=clamp((u-.263)*2.613,0.,1.);
        float f=.85*sin(phase-joint*1.129)+.13;
        float lift=mix(.133,f,burst);
        float beat=smoothstep(.061,.188,u);
        p.x*=mix(1.,cos(lift),beat);
        p.y+=beat*sin(lift)*(u-.046);
        p.y-=.021*burst*sin(phase);
        p.z+=joint*.093*burst*cos(phase);
        W=(modelMatrix*instanceMatrix*vec4(p,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(W,1.);
      }
    `,fragmentShader:`
      varying vec3 W;
      uniform float daylight;
      uniform vec3 sunDir;
      void main(){
        vec3 line=W-cameraPosition;
        float sun=pow(max(dot(normalize(line),sunDir),0.),4.);
        vec3 ambient=mix(vec3(.113,.156,.186),vec3(.41,.26,.153),sun);
        float amount=1.-exp(-.0083*length(line));
        vec3 c=mix(vec3(.0045,.0048,.0054),ambient,amount);
        gl_FragColor=vec4(c*mix(vec3(.16,.22,.38),vec3(1.),daylight),1.);
      }
    `}),6);c.frustumCulled=!1,c.name=`Carrion crows`,c.visible=!1,c.instanceMatrix.setUsage(_t);let l=new fi,u=t.flock,d=Array.from({length:6},(e,t)=>({u:n(-2.7,2.7),v:n(-1.16,1.477),w:(t-3)*2.539+n(-1.197,1.57),size:n(.734,1.011),phase:n(0,ov)}));return e.scene.add(c),e.sleepers.push(c),()=>{if(c.visible=u.visible,!c.visible)return;let e=u.age;c.count=u.startled?6:4;for(let t=0;t<c.count;t++){let n=d[t],r=e*1.12+n.phase,i=u.startled?.179+Z(0,2.55,e):.91;l.position.set(u.x+n.u*i+.451*Math.cos(r),u.y+n.v*i+.657*Math.sin(r),u.z+n.w*i+.46*Math.cos(r*1.64)),l.rotation.set(.127+.081*Math.cos(r)+(u.startled?.661*Math.exp(-e*1.42):0),-u.heading+.129*Math.cos(r),.278*Math.sin(r)+.187*Math.cos(e*.89),`YXZ`),l.scale.setScalar(n.size*Z(0,.631,e)*(1-Z(6.69,8.48,e))),l.updateMatrix(),c.setMatrixAt(t,l.matrix)}c.instanceMatrix.needsUpdate=!0}}var mT=[`forest`,`leaves`,`brook`,`spring`],hT=[...mT,`crow`,`bell`,`steps`,`stone`,`planks`],gT={stone:[.646,1.27,1.99,2.695,3.442,4.032,4.788,5.452,6.258],leaves:[.685,1.34,2.013,2.585,3.292,3.914,4.536,5.114,5.69,6.867],wood:[.214,.881,1.502,2.141,2.754,3.347,4.01,4.648]},_T=.39;function vT(e,t){let n=Math.round(t.sampleRate*_T),r=e.createBuffer(t.numberOfChannels,t.length-n,t.sampleRate);for(let e=0;e<t.numberOfChannels;e++){let i=t.getChannelData(e),a=r.getChannelData(e);a.set(i.subarray(n));for(let e=0;e<n;e++){let t=e/n*Math.PI*.5;a[a.length-n+e]=i[i.length-n+e]*Math.cos(t)+i[e]*Math.sin(t)}}return r}function yT(e,t){let n=cv(t?562233:321486),r=e.sampleRate,i=e.createBuffer(1,Math.floor(r*(t?1.47:1.26)),r),a=i.getChannelData(0),o=.004,s=t?2:4;for(let e=0;e<s;e++){let i=t?e===0?21:11:Math.round(n(3.1,5.1)),s=n(.991,1.009)*(t?4842:4037),c=n(.71,.99);for(let e=0;e<i;e++){let l=n(.012,.021)+(t?.013:0),u=Math.floor(o*r),d=Math.floor(l*r),f=(e+.45)/i,p=c*n(.704,1)*Math.sin(Math.PI*f)**.48,m=s*n(.982,1.016)*(1.014-.018*f),h=n(.1,5.7);for(let e=0;e<d&&u+e<a.length;e++){let t=e/d;h+=m*(.975+.079*t-.04*t*t+n(-.029,.029))*Math.PI*2/r;let i=Math.sin(Math.PI*t)**1.3*(1.24-.644*t);a[u+e]+=p*i*(Math.sin(h)+.073*Math.sin(1.977*h)+n(-.041,.041))}o+=t?n(.026,.032)+.004*f:n(.019,.024)}o+=t?.261:n(.155,.219)}return i}var bT=class{ctx;bus;buffers=new Map;layers=new Map;pending=[];started=!1;dice=cv(79);crows;lastStep=-1;side=1;suspendTimer=0;active=!1;gong;accents=cv(17864);moving=!1;turned=!1;shifted=-10;lastBow=-10;evening=!1;insects=[{x:-8.98,z:4.11,voice:`long`,next:.47,level:0},{x:-6.49,z:9.24,voice:`short`,next:1.77,level:0},{x:-1.16,z:-12.54,voice:`short`,next:.71,level:0},{x:6.02,z:-16.93,voice:`long`,next:1.94,level:0}];volume=.72;muted=!1;async load(e){await Promise.all(hT.map(async t=>{try{let n=await fetch(`/kasumi-pass/audio/`+t+`.mp3`);if(!n.ok)throw Error(`Missing `+t);let r=await e.decodeAudioData(await n.arrayBuffer());if(mT.includes(t)){let n=t,i=e.createBufferSource();i.buffer=vT(e,r),this.buffers.set(t,i.buffer),i.loop=!0;let a=this.chain(0,0);this.layers.set(n,a),i.connect(a.pan),this.started?i.start(0,this.dice(0,i.buffer.duration)):this.pending.push(i)}else this.buffers.set(t,r)}catch(e){console.warn(`Could not load sound`,t,e)}}))}chain(e,t){let n=this.ctx,r=n.createGain(),i=n.createStereoPanner();return i.pan.value=sv(t,-1,1),r.gain.value=e,i.connect(r),r.connect(this.bus),{gain:r,pan:i}}prepare(){if(window.AudioContext&&!this.ctx)try{let e=new AudioContext({latencyHint:`interactive`});this.active||e.suspend().catch(()=>{});let t=this.bus=e.createGain(),n=e.createDynamicsCompressor();n.threshold.value=-8,n.knee.value=5,n.ratio.value=7,n.attack.value=.005,n.release.value=.22,t.gain.value=0,t.connect(n),n.connect(e.destination),this.ctx=e,this.load(e),this.buffers.set(`short`,yT(e,!1)),this.buffers.set(`long`,yT(e,!0))}catch{this.active&&console.warn(`Audio output is unavailable`)}}start(){if(clearTimeout(this.suspendTimer),this.active=!0,this.prepare(),this.ctx){this.started=!0;for(let e of this.pending)e.start(0,this.dice(0,e.buffer.duration));this.pending.length=0,this.ctx.resume().catch(()=>{}),this.setLevel()}}pause(){this.active=!1,this.setLevel(),clearTimeout(this.suspendTimer),this.suspendTimer=window.setTimeout(()=>{this.active||this.ctx?.suspend()},280)}setLevel(){this.bus?.gain.setTargetAtTime(this.muted||!this.active?0:this.volume,this.ctx.currentTime,.051)}play(e,t,n,r=1,i=0,a=0,o){let s=this.ctx,c=this.buffers.get(e);if(!s||!c||!this.active)return;let l=s.createBufferSource();l.buffer=c,l.playbackRate.value=r;let u=this.chain(t,n);l.connect(u.pan);let d=s.currentTime+i,f=this.layers.has(e)?Math.max(0,a-_T):a,p=o??c.duration-f,m=u.gain.gain,h=e===`leaves`&&p<.27;return m.setValueAtTime(0,d),m.linearRampToValueAtTime(t,d+(h?.016:.006)),m.setValueAtTime(t,d+p/r-(h?.046:Math.min(.081,.26*p))),m.linearRampToValueAtTime(0,d+p/r),l.start(d,f,p),l.onended=()=>{u.pan.disconnect(),u.gain.disconnect(),this.gong===u&&(this.gong=void 0),this.crows===u&&(this.crows=void 0);for(let e of this.insects)e.channel===u&&(e.channel=void 0)},u}step(e,t){let n=gT[e],r=Math.floor(this.dice(0,n.length));r===this.lastStep&&(r=(r+1)%n.length),this.lastStep=r,this.side*=-1;let i=e===`wood`;this.play(i?`planks`:e===`stone`?`stone`:`steps`,t*(i?.68:2.59),this.side*.077,this.dice(.81,1.03),0,n[r],i?.45:.411),i||this.play(`planks`,.125*t,0,this.dice(.81,1.01),.009,gT.wood[r%6],.218)}call(e){this.crows=this.play(`crow`,e?.123:.068,0,this.dice(.82,1.035),0,0,e?3.83:2.3)}action(e){e===`bell`&&(this.play(`planks`,.32,0,.77,.494,2.141,.42),this.gong=this.play(`bell`,.69,0,.79,1.12),this.play(`planks`,.61,0,.68,1.091,3.347,.21)),e===`basin`&&(this.play(`planks`,.17,.21,1.63,.558,.87,.32),this.play(`spring`,16,0,.75,1.22,3.8,1.473),this.play(`planks`,.28,.23,1.84,2.798,.84,.32)),e===`incense`&&(this.play(`steps`,1.44,0,1.12,0,1.31,.49),this.play(`leaves`,3.08,.12,1.38,.25,1.33,1.46)),e===`rest`&&this.play(`leaves`,4,0,.78,0,7.2,3.55)}clothing(e){let{speed:t,turn:n,time:r,triggered:i}=e,a=t>(this.moving?.217:.72),o=Math.abs(n)>(this.turned?.147:.426),s=r-i.incense,c=s>1.999&&s<2.711&&i.incense>this.lastBow;if(c&&(this.lastBow=i.incense),r-this.shifted>.693&&(a!==this.moving||!this.turned&&o||c)){let e=this.accents(.677,.876),t=this.accents(.115,.148)*e;this.play(`leaves`,c?1.483:1.706,o?n*.211:-.097,e,.025,this.accents(5.26,6.19),t),this.shifted=r}this.moving=a,this.turned=o}update(e){if(!this.ctx||!this.active)return;let t=this.ctx.currentTime,n=(t,n)=>((t-e.x)*Math.cos(e.yaw)+(n-e.z)*Math.sin(e.yaw))/Math.max(2,Math.hypot(t-e.x,n-e.z)),r=(e,n,r,i=.17)=>{let a=this.layers.get(e);a?.gain.gain.setTargetAtTime(n,t,i),a?.pan.pan.setTargetAtTime(r,t,.095)},i=1/(1+.031*(e.z-Ev(e.x))**2),a=Math.hypot(e.x-vv.x,e.z-vv.z);this.clothing(e);let o=Z(.853,.047,e.daylight),s=o>.339,c=s&&!this.evening;this.evening=s;for(let r of this.insects){if(c&&(r.next=t+this.accents(.125,.958)+(r.voice===`long`?.811:0)),!r.channel&&!s)continue;let a=Math.hypot(e.x-r.x,e.z-r.z);if(!r.channel&&t<r.next)continue;let l=.89*n(r.x,r.z),u=o*o*(1-.72*i)*Z(.7,1.774,a)/(1+.044*a*a);a<2.18&&e.speed>.942&&(r.next<t+1.4&&(r.next=t+this.accents(2.17,4.264)),r.level=0),r.channel?(r.channel.pan.pan.setTargetAtTime(l,t,.087),r.channel.gain.gain.setTargetAtTime(r.level*u,t,.136)):t>=r.next&&u>.071&&(r.level=this.accents(.065,.086)*(r.voice===`long`?1:1.17),r.channel=this.play(r.voice,r.level*u,l,this.accents(.951,1.016)),r.next=t+this.accents(1.89,4.286))}r(`forest`,5.16-3.95*o,0),r(`leaves`,1.55+e.gust*2.12,Math.sin(e.time*.41)*.29,.55),r(`brook`,.45+5.23*i,.51*n(7,Ev(7))),r(`spring`,11.6/(1+a**2*.167),.84*n(vv.x,vv.z)),this.gong&&this.gong.pan.pan.setTargetAtTime(n(_v.x,_v.z)*.79,t,.139),this.crows&&this.crows.pan.pan.setTargetAtTime(n(e.flock.x,e.flock.z)*.866,t,.126)}},xT=e=>document.getElementById(e),ST=[`KeyW`,`KeyA`,`KeyS`,`KeyD`,`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`,`KeyF`,`KeyE`,`ShiftLeft`,`ShiftRight`];function CT(e,t){let n=new bT;n.prepare();let r=e.renderer.domElement,i=new Set,a=xT(`stick`),o=xT(`guide`),s=xT(`mobileHint`),c=xT(`interact`),l=xT(`level`),u=xT(`look`),d=xT(`detail`),f=xT(`sway`),p={...l6},m=matchMedia(`(pointer:coarse)`).matches,h=matchMedia(`(prefers-reduced-motion: reduce)`).matches;f.checked=!h;let g=`title`,_=`title`,v=!1,y=`begin`,b=-100,x=0,S=-1e4,C=-1,w=-1,T=0,E=0,D=0,O=0,k=0,A=0,j=!1,M;function N(){M&&(M=void 0,b=t.time,xT(`play`).hidden=g!==`walking`)}let P=!1,F=e=>Number(i.has(e));t.onCall=e=>n.call(e),t.onStep=(e,t)=>n.step(e,t),t.onAction=e=>n.action(e);function I(e){clearTimeout(x);let t=xT(`notice`);t.textContent=e,t.hidden=!1,x=window.setTimeout(()=>t.hidden=!0,1800)}function ee(){i.clear(),C=w=-1,j=!1,k=A=0,a.hidden=c.hidden=!0,Object.assign(p,l6),t.vx=t.vz=t.speed=0}function L(e){ee(),g=e,document.body.dataset.mode=g,xT(`opening`).hidden=g!==`title`,xT(`menu`).hidden=g!==`menu`,xT(`play`).hidden=g!==`walking`||!!M,xT(`tools`).hidden=g!==`menu`,xT(`tools`).classList.toggle(`inMenu`,g===`menu`),g!==`walking`&&document.pointerLockElement===r&&document.exitPointerLock(),g===`menu`&&(xT(`menuTitle`).textContent=_===`title`?`Settings`:`Walk paused`,xT(`resume`).querySelector(`span`).textContent=_===`title`?`Back`:`Resume`,xT(`restart`).hidden=xT(`returnTitle`).hidden=_===`title`,xT(`menu`).scrollTop=0,_===`walking`&&n.pause(),xT(`resume`).focus({preventScroll:!0,focusVisible:!1})),g===`title`&&(xT(`notice`).hidden=!0)}function te(){xT(`mouseHint`).textContent=`Drag`,g===`walking`&&!m&&(b=t.time,xT(`pauseBtn`).classList.add(`floating`)),P=!1}function ne(){if(!(m||P||document.pointerLockElement===r)){if(!r.requestPointerLock)te();else{P=!0;try{let e=r.requestPointerLock();e&&e.catch(te)}catch{te()}}}}function re(e=!0){L(`walking`),r.focus({preventScroll:!0}),v||(b=t.time),v=!0,n.start(),e?ne():te()}function R(){g!==`menu`&&(g===`title`&&(y=se.id),_=g,L(`menu`))}function ie(){_===`walking`?re():(L(`title`),xT(y).focus({preventScroll:!0}))}function z(){let e=xT(`sound`),t=n.muted||n.volume===0;e.setAttribute(`aria-label`,t?`Enable sound`:`Mute sound`),e.setAttribute(`title`,(t?`Enable sound`:`Mute sound`)+` (M)`),e.querySelector(`use`).setAttribute(`href`,t?`#mute`:`#volume`)}function ae(){n.volume===0?(n.volume=.72,n.muted=!1):n.muted=!n.muted,l.value=String(n.muted?0:Math.round(n.volume*100)),z(),n.muted||v&&g!==`walking`||n.start(),n.setLevel(),g===`walking`&&I(n.muted?`Sound off`:`Sound on`)}xT(`sound`).onclick=ae,l.oninput=()=>{n.volume=Number(l.value)*.01,n.muted=!1,n.setLevel(),z(),g===`menu`&&_===`title`&&n.start()},d.onchange=()=>e.resize(d.value),xT(`menuFull`).hidden=xT(`fullscreen`).hidden=!document.fullscreenEnabled,xT(`menuFull`).onclick=()=>xT(`fullscreen`).click(),xT(`fullscreen`).onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{I(`Full screen unavailable`)}},document.addEventListener(`fullscreenchange`,()=>{let e=xT(`fullscreen`),t=document.fullscreenElement?`Exit full screen`:`Full screen`;xT(`menuFull`).textContent=t,e.setAttribute(`title`,t),e.setAttribute(`aria-label`,t),e.querySelector(`use`).setAttribute(`href`,document.fullscreenElement?`#shrink`:`#expand`)});let oe=[`begin`,`tour`,`openSettings`].map(e=>xT(e)),se=oe[0];for(let e of oe){let t=()=>{se=e};e.addEventListener(`pointerenter`,t),e.addEventListener(`focus`,t)}xT(`openSettings`).onclick=()=>{n.start(),R()},xT(`begin`).onclick=()=>re(),xT(`tour`).onclick=()=>{M=new p6(t),re()},xT(`returnTitle`).onclick=()=>{N(),t.reset(),t.dusk=!1,t.daylight=1,v=!1,L(`title`),n.start(),oe[0].focus({preventScroll:!0})},xT(`pauseBtn`).onclick=R,xT(`resume`).onclick=ie,xT(`restart`).onclick=()=>{N(),t.reset(),b=t.time,re()},c.onclick=()=>{g===`walking`&&t.act()},document.addEventListener(`pointerlockchange`,()=>{if(P=!1,document.pointerLockElement===r){if(g!==`walking`){document.exitPointerLock();return}xT(`mouseHint`).textContent=`Mouse`,xT(`pauseBtn`).classList.remove(`floating`)}else g===`walking`&&(S=performance.now(),R())}),document.addEventListener(`pointerlockerror`,te),window.addEventListener(`blur`,()=>{g===`walking`?R():ee()}),document.addEventListener(`visibilitychange`,()=>{document.hidden&&(g===`walking`&&R(),n.pause())}),window.addEventListener(`keydown`,e=>{if(!(e.metaKey||e.ctrlKey||e.altKey)){if(e.code===`Escape`&&!e.repeat)g===`walking`?R():g===`menu`&&performance.now()-S>180&&ie();else if(e.code===`KeyM`&&!e.repeat)ae();else if(g!==`menu`){if(g===`title`){if(e.code===`ArrowUp`||e.code===`ArrowDown`){e.preventDefault(),n.start();let t=oe.indexOf(se),r=((t===-1?0:t)+(e.code===`ArrowUp`?-1:1)+oe.length)%oe.length;oe[r].focus({preventScroll:!0});return}if([`KeyW`,`KeyA`,`KeyS`,`KeyD`].includes(e.code))re();else if(e.code===`Enter`||e.code===`Space`){e.preventDefault(),e.repeat||se.click();return}else return}ST.includes(e.code)&&(e.preventDefault(),N(),i.add(e.code),e.code===`KeyE`&&!e.repeat&&t.act())}}}),window.addEventListener(`keyup`,e=>i.delete(e.code));function ce(e,n,r){if(M)return;let i=Number(u.value)*.01*(r?.0055:.00233);t.look(sv(e,-240,240)*i,-sv(n,-240,240)*i)}document.addEventListener(`mousemove`,e=>{g===`walking`&&document.pointerLockElement===r&&ce(e.movementX,e.movementY,!1)}),r.oncontextmenu=e=>e.preventDefault(),r.addEventListener(`pointerdown`,e=>{g===`title`&&(re(e.pointerType===`mouse`),e.pointerType===`mouse`)||g===`walking`&&(M&&(N(),document.pointerLockElement===r)||(e.button===2?j=!0:document.pointerLockElement===r?e.button===0&&!c.hidden&&t.act():(r.setPointerCapture(e.pointerId),e.pointerType!==`mouse`&&e.clientX<innerWidth*.48&&w===-1?(w=e.pointerId,D=e.clientX,O=e.clientY,a.style.left=D+`px`,a.style.top=O+`px`,a.hidden=!1,a.firstElementChild.setAttribute(`style`,`transform:none`)):(C=e.pointerId,T=e.clientX,E=e.clientY))))}),r.addEventListener(`pointermove`,e=>{g===`walking`&&document.pointerLockElement!==r&&(e.pointerId===C?(ce(e.clientX-T,e.clientY-E,e.pointerType!==`mouse`),T=e.clientX,E=e.clientY):e.pointerId===w&&(k=sv((e.clientX-D)/45,-1,1),A=sv((O-e.clientY)/45,-1,1),a.firstElementChild.setAttribute(`style`,`transform:translate(`+k*36+`px,`+-A*36+`px)`)))});function le(e){e.pointerId===C&&(C=-1),e.pointerId===w&&(w=-1,a.hidden=!0,k=A=0),(e.button===2||e.type===`pointercancel`)&&(j=!1)}return window.addEventListener(`pointerup`,le),window.addEventListener(`pointercancel`,le),{pause:R,change:L,input:p,update:function(e=!0){if(p.forward=F(`KeyW`)-F(`KeyS`)+A,p.side=F(`KeyD`)-F(`KeyA`)+k,p.turn=F(`ArrowRight`)-F(`ArrowLeft`),p.tilt=F(`ArrowUp`)-F(`ArrowDown`),p.quick=i.has(`ShiftLeft`)||i.has(`ShiftRight`),p.focus=j||i.has(`KeyF`),e&&(!v||g!==`menu`)&&n.update(t),g!==`walking`)return;if(M){if(M.sample(t,p))return;N()}if(!e)return;let r=t.nearby();if(c.hidden=!r||!t.ready(r),!c.hidden&&r){let e=c.querySelector(`span`),n=t.label(r);e.textContent!==n&&(e.textContent=n)}let a=c.hidden&&t.time-b<6.4?`1`:`0`;o.style.opacity!==a&&(o.style.opacity=s.style.opacity=a)},sound:n,reduced:h,get highlighted(){return oe.indexOf(se)},get sway(){return f.checked},get opening(){return!v},get mode(){return g}}}var wT=document.querySelector(`#world`),TT=document.querySelector(`#loadText`),ET=document.querySelector(`#retry`);ET.onclick=()=>location.reload();var eE=()=>new Promise(e=>requestAnimationFrame(e));(async function(){let e=function(e){let t=new iv({canvas:e,alpha:!1,antialias:!1,powerPreference:`high-performance`});return{renderer:t,atlas:new xw().setWorkerLimit(3).detectSupport(t)}}(wT),[t,n,r,i,a]=await Promise.all([sT(e),S6(e.atlas),n6(),C3(e.atlas),Promise.all([new rf().loadAsync(`/kasumi-pass/materials/indigo.webp`),document.fonts.load(`560 70px Cormorant`),document.fonts.load(`510 22px Inter`)]).then(([e])=>e)]);e.atlas.dispose();let{camera:o,scene:s,palette:c,shared:l}=t,u=new u6,d=new f6(u),f=new uy(s,c);t.onView.push(f.select),t.onMirror.push(f.mirror);let p=new SS(t);cS(f),_S(f),pS(f);let m=E3(t,i);hS(f,u,m),m.grow(u);let{proxies:h,select:g}=m.build();gS(f),nC(f,p,u),lC(f,p);let _=dC(f,p),v=mC(f,p);pC(f,u),yC(f,u,()=>{}),CC(f);let y=fT(f,t,d,p,_,v);f.flush();let b=h2(t,f,u,a),x=r6(r,t),S=iS(s,h);dy(t,S);let C=ub(f,S,d,l.soles.value,t.sleepers),w=sS(o,d,S),T=E6(n,t,d,S,_,v,x),E=CT(t,d),D=()=>{l.silhouette.value=w(E.opening,E.sway,E.reduced),l.daylight.value=d.daylight,l.breeze.value=d.gust;let e=d.time;l.sunPower.value=.954+.061*Math.cos(e*.291+.7)+.076*Math.sin(e*.158-.73)+.029*Math.sin(e*.478),b(e,E.opening,E.mode===`menu`,E.highlighted),y(),T(),C(),g(),t.draw(d.time)};await eE(),g(!0),t.bake(),await t.prewarm(),D();let O=!1,k=0;wT.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),O=!0,E.mode===`walking`&&E.pause(),document.body.dataset.mode=`loading`,TT.textContent=`Restoring the landscape…`}),wT.addEventListener(`webglcontextrestored`,()=>{t.resize(),g(!0),t.bake(),D(),E.change(E.mode),k=0,O=!1}),window.addEventListener(`resize`,()=>{O||t.resize()}),await eE(),await eE(),E.change(`title`);let A=!1;function j(e){if(requestAnimationFrame(j),O||document.hidden||E.mode===`menu`&&A&&!t.dirty){k=0;return}A=E.mode===`menu`;let n=k?(e-k)*.001:0;k=e,E.mode===`menu`?E.update():(function(e,t,n){let r=sv(e,0,.5),i=Math.max(1,Math.ceil(r*24));for(let e=0;e<i;e++)n.update(e===i-1),t.tick(r/i,n.input)}(n,d,E),t.adjust(n)),D()}requestAnimationFrame(j)})().catch(e=>{console.error(e),TT.textContent=`The pass could not load. Check that WebGL 2 is available in this browser.`,ET.hidden=!1});