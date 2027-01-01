(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const $o="180",_l=0,va=1,vl=2,Tc=1,Ac=2,Fn=3,Zn=0,zt=1,on=2,Yn=0,Hi=1,to=2,xa=3,Ma=4,xl=5,ui=100,Ml=101,yl=102,Sl=103,bl=104,El=200,wl=201,Tl=202,Al=203,no=204,io=205,Rl=206,Cl=207,Pl=208,Il=209,Ll=210,Dl=211,Ul=212,Nl=213,Fl=214,ro=0,so=1,oo=2,qi=3,ao=4,co=5,lo=6,uo=7,Rc=0,Ol=1,Bl=2,$n=0,zl=1,kl=2,Gl=3,Hl=4,Vl=5,Wl=6,Xl=7,Cc=300,Yi=301,$i=302,ho=303,fo=304,us=306,dr=1e3,hi=1001,po=1002,en=1003,ql=1004,br=1005,Rt=1006,xs=1007,fi=1008,wn=1009,Pc=1010,Ic=1011,hr=1012,Ko=1013,Jn=1014,bn=1015,gi=1016,jo=1017,Zo=1018,fr=1020,Lc=35902,Dc=35899,Uc=1021,Nc=1022,fn=1023,pr=1026,mr=1027,Jo=1028,Qo=1029,Fc=1030,ea=1031,ta=1033,$r=33776,Kr=33777,jr=33778,Zr=33779,mo=35840,go=35841,_o=35842,vo=35843,xo=36196,Mo=37492,yo=37496,So=37808,bo=37809,Eo=37810,wo=37811,To=37812,Ao=37813,Ro=37814,Co=37815,Po=37816,Io=37817,Lo=37818,Do=37819,Uo=37820,No=37821,Fo=36492,Oo=36494,Bo=36495,zo=36283,ko=36284,Go=36285,Ho=36286,Yl=3200,$l=3201,Oc=0,Kl=1,Wn="",Jt="srgb",_i="srgb-linear",ts="linear",ct="srgb",Si=7680,ya=519,jl=512,Zl=513,Jl=514,Bc=515,Ql=516,eu=517,tu=518,nu=519,Sa=35044,iu=35048,ba="300 es",En=2e3,ns=2001;class Ji{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const r=n[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const Lt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ms=Math.PI/180,Vo=180/Math.PI;function _r(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Lt[i&255]+Lt[i>>8&255]+Lt[i>>16&255]+Lt[i>>24&255]+"-"+Lt[e&255]+Lt[e>>8&255]+"-"+Lt[e>>16&15|64]+Lt[e>>24&255]+"-"+Lt[t&63|128]+Lt[t>>8&255]+"-"+Lt[t>>16&255]+Lt[t>>24&255]+Lt[n&255]+Lt[n>>8&255]+Lt[n>>16&255]+Lt[n>>24&255]).toLowerCase()}function et(i,e,t){return Math.max(e,Math.min(t,i))}function ru(i,e){return(i%e+e)%e}function ys(i,e,t){return(1-t)*i+t*e}function tr(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ht(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class Ie{constructor(e=0,t=0){Ie.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class vr{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let u=n[r+0],l=n[r+1],h=n[r+2],d=n[r+3];const f=s[o+0],p=s[o+1],_=s[o+2],g=s[o+3];if(a===0){e[t+0]=u,e[t+1]=l,e[t+2]=h,e[t+3]=d;return}if(a===1){e[t+0]=f,e[t+1]=p,e[t+2]=_,e[t+3]=g;return}if(d!==g||u!==f||l!==p||h!==_){let m=1-a;const c=u*f+l*p+h*_+d*g,v=c>=0?1:-1,E=1-c*c;if(E>Number.EPSILON){const P=Math.sqrt(E),T=Math.atan2(P,c*v);m=Math.sin(m*T)/P,a=Math.sin(a*T)/P}const S=a*v;if(u=u*m+f*S,l=l*m+p*S,h=h*m+_*S,d=d*m+g*S,m===1-a){const P=1/Math.sqrt(u*u+l*l+h*h+d*d);u*=P,l*=P,h*=P,d*=P}}e[t]=u,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,r,s,o){const a=n[r],u=n[r+1],l=n[r+2],h=n[r+3],d=s[o],f=s[o+1],p=s[o+2],_=s[o+3];return e[t]=a*_+h*d+u*p-l*f,e[t+1]=u*_+h*f+l*d-a*p,e[t+2]=l*_+h*p+a*f-u*d,e[t+3]=h*_-a*d-u*f-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,u=Math.sin,l=a(n/2),h=a(r/2),d=a(s/2),f=u(n/2),p=u(r/2),_=u(s/2);switch(o){case"XYZ":this._x=f*h*d+l*p*_,this._y=l*p*d-f*h*_,this._z=l*h*_+f*p*d,this._w=l*h*d-f*p*_;break;case"YXZ":this._x=f*h*d+l*p*_,this._y=l*p*d-f*h*_,this._z=l*h*_-f*p*d,this._w=l*h*d+f*p*_;break;case"ZXY":this._x=f*h*d-l*p*_,this._y=l*p*d+f*h*_,this._z=l*h*_+f*p*d,this._w=l*h*d-f*p*_;break;case"ZYX":this._x=f*h*d-l*p*_,this._y=l*p*d+f*h*_,this._z=l*h*_-f*p*d,this._w=l*h*d+f*p*_;break;case"YZX":this._x=f*h*d+l*p*_,this._y=l*p*d+f*h*_,this._z=l*h*_-f*p*d,this._w=l*h*d-f*p*_;break;case"XZY":this._x=f*h*d-l*p*_,this._y=l*p*d-f*h*_,this._z=l*h*_+f*p*d,this._w=l*h*d+f*p*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],u=t[9],l=t[2],h=t[6],d=t[10],f=n+a+d;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-u)*p,this._y=(s-l)*p,this._z=(o-r)*p}else if(n>a&&n>d){const p=2*Math.sqrt(1+n-a-d);this._w=(h-u)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+l)/p}else if(a>d){const p=2*Math.sqrt(1+a-n-d);this._w=(s-l)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(u+h)/p}else{const p=2*Math.sqrt(1+d-n-a);this._w=(o-r)/p,this._x=(s+l)/p,this._y=(u+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,u=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+r*l-s*u,this._y=r*h+o*u+s*a-n*l,this._z=s*h+o*l+n*u-r*a,this._w=o*h-n*a-r*u-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,r=this._y,s=this._z,o=this._w;let a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;const u=1-a*a;if(u<=Number.EPSILON){const p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}const l=Math.sqrt(u),h=Math.atan2(l,a),d=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=o*d+this._w*f,this._x=n*d+this._x*f,this._y=r*d+this._y*f,this._z=s*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class q{constructor(e=0,t=0,n=0){q.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ea.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ea.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,u=e.w,l=2*(o*r-a*n),h=2*(a*t-s*r),d=2*(s*n-o*t);return this.x=t+u*l+o*d-a*h,this.y=n+u*h+a*l-s*d,this.z=r+u*d+s*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,u=t.z;return this.x=r*u-s*a,this.y=s*o-n*u,this.z=n*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ss.copy(this).projectOnVector(e),this.sub(Ss)}reflect(e){return this.sub(Ss.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ss=new q,Ea=new vr;class je{constructor(e,t,n,r,s,o,a,u,l){je.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,u,l)}set(e,t,n,r,s,o,a,u,l){const h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=t,h[4]=s,h[5]=u,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],u=n[6],l=n[1],h=n[4],d=n[7],f=n[2],p=n[5],_=n[8],g=r[0],m=r[3],c=r[6],v=r[1],E=r[4],S=r[7],P=r[2],T=r[5],I=r[8];return s[0]=o*g+a*v+u*P,s[3]=o*m+a*E+u*T,s[6]=o*c+a*S+u*I,s[1]=l*g+h*v+d*P,s[4]=l*m+h*E+d*T,s[7]=l*c+h*S+d*I,s[2]=f*g+p*v+_*P,s[5]=f*m+p*E+_*T,s[8]=f*c+p*S+_*I,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],u=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*s*h+n*a*u+r*s*l-r*o*u}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],u=e[6],l=e[7],h=e[8],d=h*o-a*l,f=a*u-h*s,p=l*s-o*u,_=t*d+n*f+r*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/_;return e[0]=d*g,e[1]=(r*l-h*n)*g,e[2]=(a*n-r*o)*g,e[3]=f*g,e[4]=(h*t-r*u)*g,e[5]=(r*s-a*t)*g,e[6]=p*g,e[7]=(n*u-l*t)*g,e[8]=(o*t-n*s)*g,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){const u=Math.cos(s),l=Math.sin(s);return this.set(n*u,n*l,-n*(u*o+l*a)+o+e,-r*l,r*u,-r*(-l*o+u*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(bs.makeScale(e,t)),this}rotate(e){return this.premultiply(bs.makeRotation(-e)),this}translate(e,t){return this.premultiply(bs.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const bs=new je;function zc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function is(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function su(){const i=is("canvas");return i.style.display="block",i}const wa={};function gr(i){i in wa||(wa[i]=!0,console.warn(i))}function ou(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}const Ta=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Aa=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function au(){const i={enabled:!0,workingColorSpace:_i,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===ct&&(r.r=On(r.r),r.g=On(r.g),r.b=On(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ct&&(r.r=Vi(r.r),r.g=Vi(r.g),r.b=Vi(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Wn?ts:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return gr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return gr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[_i]:{primaries:e,whitePoint:n,transfer:ts,toXYZ:Ta,fromXYZ:Aa,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Jt},outputColorSpaceConfig:{drawingBufferColorSpace:Jt}},[Jt]:{primaries:e,whitePoint:n,transfer:ct,toXYZ:Ta,fromXYZ:Aa,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Jt}}}),i}const it=au();function On(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Vi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let bi;class cu{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{bi===void 0&&(bi=is("canvas")),bi.width=e.width,bi.height=e.height;const r=bi.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=bi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=is("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=On(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(On(t[n]/255)*255):t[n]=On(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let lu=0;class na{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:lu++}),this.uuid=_r(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Es(r[o].image)):s.push(Es(r[o]))}else s=Es(r);n.url=s}return t||(e.images[this.uuid]=n),n}}function Es(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?cu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let uu=0;const ws=new q;class Nt extends Ji{constructor(e=Nt.DEFAULT_IMAGE,t=Nt.DEFAULT_MAPPING,n=hi,r=hi,s=Rt,o=fi,a=fn,u=wn,l=Nt.DEFAULT_ANISOTROPY,h=Wn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:uu++}),this.uuid=_r(),this.name="",this.source=new na(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=u,this.offset=new Ie(0,0),this.repeat=new Ie(1,1),this.center=new Ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ws).x}get height(){return this.source.getSize(ws).y}get depth(){return this.source.getSize(ws).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Cc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case dr:e.x=e.x-Math.floor(e.x);break;case hi:e.x=e.x<0?0:1;break;case po:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case dr:e.y=e.y-Math.floor(e.y);break;case hi:e.y=e.y<0?0:1;break;case po:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Nt.DEFAULT_IMAGE=null;Nt.DEFAULT_MAPPING=Cc;Nt.DEFAULT_ANISOTROPY=1;class vt{constructor(e=0,t=0,n=0,r=1){vt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s;const u=e.elements,l=u[0],h=u[4],d=u[8],f=u[1],p=u[5],_=u[9],g=u[2],m=u[6],c=u[10];if(Math.abs(h-f)<.01&&Math.abs(d-g)<.01&&Math.abs(_-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+g)<.1&&Math.abs(_+m)<.1&&Math.abs(l+p+c-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const E=(l+1)/2,S=(p+1)/2,P=(c+1)/2,T=(h+f)/4,I=(d+g)/4,R=(_+m)/4;return E>S&&E>P?E<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(E),r=T/n,s=I/n):S>P?S<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),n=T/r,s=R/r):P<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(P),n=I/s,r=R/s),this.set(n,r,s,t),this}let v=Math.sqrt((m-_)*(m-_)+(d-g)*(d-g)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(m-_)/v,this.y=(d-g)/v,this.z=(f-h)/v,this.w=Math.acos((l+p+c-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class du extends Ji{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new vt(0,0,e,t),this.scissorTest=!1,this.viewport=new vt(0,0,e,t);const r={width:e,height:t,depth:n.depth},s=new Nt(r);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:Rt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new na(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class pn extends du{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class kc extends Nt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=en,this.minFilter=en,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class hu extends Nt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=en,this.minFilter=en,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Mi{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(an.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(an.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=an.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,an):an.fromBufferAttribute(s,o),an.applyMatrix4(e.matrixWorld),this.expandByPoint(an);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Er.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Er.copy(n.boundingBox)),Er.applyMatrix4(e.matrixWorld),this.union(Er)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,an),an.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(nr),wr.subVectors(this.max,nr),Ei.subVectors(e.a,nr),wi.subVectors(e.b,nr),Ti.subVectors(e.c,nr),Bn.subVectors(wi,Ei),zn.subVectors(Ti,wi),ni.subVectors(Ei,Ti);let t=[0,-Bn.z,Bn.y,0,-zn.z,zn.y,0,-ni.z,ni.y,Bn.z,0,-Bn.x,zn.z,0,-zn.x,ni.z,0,-ni.x,-Bn.y,Bn.x,0,-zn.y,zn.x,0,-ni.y,ni.x,0];return!Ts(t,Ei,wi,Ti,wr)||(t=[1,0,0,0,1,0,0,0,1],!Ts(t,Ei,wi,Ti,wr))?!1:(Tr.crossVectors(Bn,zn),t=[Tr.x,Tr.y,Tr.z],Ts(t,Ei,wi,Ti,wr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,an).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(an).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Cn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Cn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Cn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Cn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Cn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Cn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Cn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Cn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Cn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Cn=[new q,new q,new q,new q,new q,new q,new q,new q],an=new q,Er=new Mi,Ei=new q,wi=new q,Ti=new q,Bn=new q,zn=new q,ni=new q,nr=new q,wr=new q,Tr=new q,ii=new q;function Ts(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){ii.fromArray(i,s);const a=r.x*Math.abs(ii.x)+r.y*Math.abs(ii.y)+r.z*Math.abs(ii.z),u=e.dot(ii),l=t.dot(ii),h=n.dot(ii);if(Math.max(-Math.max(u,l,h),Math.min(u,l,h))>a)return!1}return!0}const fu=new Mi,ir=new q,As=new q;class xr{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):fu.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ir.subVectors(e,this.center);const t=ir.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(ir,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(As.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ir.copy(e.center).add(As)),this.expandByPoint(ir.copy(e.center).sub(As))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Pn=new q,Rs=new q,Ar=new q,kn=new q,Cs=new q,Rr=new q,Ps=new q;class pu{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Pn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Pn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Pn.copy(this.origin).addScaledVector(this.direction,t),Pn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Rs.copy(e).add(t).multiplyScalar(.5),Ar.copy(t).sub(e).normalize(),kn.copy(this.origin).sub(Rs);const s=e.distanceTo(t)*.5,o=-this.direction.dot(Ar),a=kn.dot(this.direction),u=-kn.dot(Ar),l=kn.lengthSq(),h=Math.abs(1-o*o);let d,f,p,_;if(h>0)if(d=o*u-a,f=o*a-u,_=s*h,d>=0)if(f>=-_)if(f<=_){const g=1/h;d*=g,f*=g,p=d*(d+o*f+2*a)+f*(o*d+f+2*u)+l}else f=s,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*u)+l;else f=-s,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*u)+l;else f<=-_?(d=Math.max(0,-(-o*s+a)),f=d>0?-s:Math.min(Math.max(-s,-u),s),p=-d*d+f*(f+2*u)+l):f<=_?(d=0,f=Math.min(Math.max(-s,-u),s),p=f*(f+2*u)+l):(d=Math.max(0,-(o*s+a)),f=d>0?s:Math.min(Math.max(-s,-u),s),p=-d*d+f*(f+2*u)+l);else f=o>0?-s:s,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*u)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Rs).addScaledVector(Ar,f),p}intersectSphere(e,t){Pn.subVectors(e.center,this.origin);const n=Pn.dot(this.direction),r=Pn.dot(Pn)-n*n,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=n-o,u=n+o;return u<0?null:a<0?this.at(u,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,u;const l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,r=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,r=(e.min.x-f.x)*l),h>=0?(s=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(s=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),d>=0?(a=(e.min.z-f.z)*d,u=(e.max.z-f.z)*d):(a=(e.max.z-f.z)*d,u=(e.min.z-f.z)*d),n>u||a>r)||((a>n||n!==n)&&(n=a),(u<r||r!==r)&&(r=u),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Pn)!==null}intersectTriangle(e,t,n,r,s){Cs.subVectors(t,e),Rr.subVectors(n,e),Ps.crossVectors(Cs,Rr);let o=this.direction.dot(Ps),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;kn.subVectors(this.origin,e);const u=a*this.direction.dot(Rr.crossVectors(kn,Rr));if(u<0)return null;const l=a*this.direction.dot(Cs.cross(kn));if(l<0||u+l>o)return null;const h=-a*kn.dot(Ps);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ft{constructor(e,t,n,r,s,o,a,u,l,h,d,f,p,_,g,m){ft.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,u,l,h,d,f,p,_,g,m)}set(e,t,n,r,s,o,a,u,l,h,d,f,p,_,g,m){const c=this.elements;return c[0]=e,c[4]=t,c[8]=n,c[12]=r,c[1]=s,c[5]=o,c[9]=a,c[13]=u,c[2]=l,c[6]=h,c[10]=d,c[14]=f,c[3]=p,c[7]=_,c[11]=g,c[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ft().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,r=1/Ai.setFromMatrixColumn(e,0).length(),s=1/Ai.setFromMatrixColumn(e,1).length(),o=1/Ai.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),u=Math.cos(r),l=Math.sin(r),h=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const f=o*h,p=o*d,_=a*h,g=a*d;t[0]=u*h,t[4]=-u*d,t[8]=l,t[1]=p+_*l,t[5]=f-g*l,t[9]=-a*u,t[2]=g-f*l,t[6]=_+p*l,t[10]=o*u}else if(e.order==="YXZ"){const f=u*h,p=u*d,_=l*h,g=l*d;t[0]=f+g*a,t[4]=_*a-p,t[8]=o*l,t[1]=o*d,t[5]=o*h,t[9]=-a,t[2]=p*a-_,t[6]=g+f*a,t[10]=o*u}else if(e.order==="ZXY"){const f=u*h,p=u*d,_=l*h,g=l*d;t[0]=f-g*a,t[4]=-o*d,t[8]=_+p*a,t[1]=p+_*a,t[5]=o*h,t[9]=g-f*a,t[2]=-o*l,t[6]=a,t[10]=o*u}else if(e.order==="ZYX"){const f=o*h,p=o*d,_=a*h,g=a*d;t[0]=u*h,t[4]=_*l-p,t[8]=f*l+g,t[1]=u*d,t[5]=g*l+f,t[9]=p*l-_,t[2]=-l,t[6]=a*u,t[10]=o*u}else if(e.order==="YZX"){const f=o*u,p=o*l,_=a*u,g=a*l;t[0]=u*h,t[4]=g-f*d,t[8]=_*d+p,t[1]=d,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=p*d+_,t[10]=f-g*d}else if(e.order==="XZY"){const f=o*u,p=o*l,_=a*u,g=a*l;t[0]=u*h,t[4]=-d,t[8]=l*h,t[1]=f*d+g,t[5]=o*h,t[9]=p*d-_,t[2]=_*d-p,t[6]=a*h,t[10]=g*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(mu,e,gu)}lookAt(e,t,n){const r=this.elements;return jt.subVectors(e,t),jt.lengthSq()===0&&(jt.z=1),jt.normalize(),Gn.crossVectors(n,jt),Gn.lengthSq()===0&&(Math.abs(n.z)===1?jt.x+=1e-4:jt.z+=1e-4,jt.normalize(),Gn.crossVectors(n,jt)),Gn.normalize(),Cr.crossVectors(jt,Gn),r[0]=Gn.x,r[4]=Cr.x,r[8]=jt.x,r[1]=Gn.y,r[5]=Cr.y,r[9]=jt.y,r[2]=Gn.z,r[6]=Cr.z,r[10]=jt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],u=n[8],l=n[12],h=n[1],d=n[5],f=n[9],p=n[13],_=n[2],g=n[6],m=n[10],c=n[14],v=n[3],E=n[7],S=n[11],P=n[15],T=r[0],I=r[4],R=r[8],y=r[12],M=r[1],U=r[5],z=r[9],k=r[13],$=r[2],B=r[6],V=r[10],Z=r[14],j=r[3],se=r[7],me=r[11],be=r[15];return s[0]=o*T+a*M+u*$+l*j,s[4]=o*I+a*U+u*B+l*se,s[8]=o*R+a*z+u*V+l*me,s[12]=o*y+a*k+u*Z+l*be,s[1]=h*T+d*M+f*$+p*j,s[5]=h*I+d*U+f*B+p*se,s[9]=h*R+d*z+f*V+p*me,s[13]=h*y+d*k+f*Z+p*be,s[2]=_*T+g*M+m*$+c*j,s[6]=_*I+g*U+m*B+c*se,s[10]=_*R+g*z+m*V+c*me,s[14]=_*y+g*k+m*Z+c*be,s[3]=v*T+E*M+S*$+P*j,s[7]=v*I+E*U+S*B+P*se,s[11]=v*R+E*z+S*V+P*me,s[15]=v*y+E*k+S*Z+P*be,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],u=e[9],l=e[13],h=e[2],d=e[6],f=e[10],p=e[14],_=e[3],g=e[7],m=e[11],c=e[15];return _*(+s*u*d-r*l*d-s*a*f+n*l*f+r*a*p-n*u*p)+g*(+t*u*p-t*l*f+s*o*f-r*o*p+r*l*h-s*u*h)+m*(+t*l*d-t*a*p-s*o*d+n*o*p+s*a*h-n*l*h)+c*(-r*a*h-t*u*d+t*a*f+r*o*d-n*o*f+n*u*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],u=e[6],l=e[7],h=e[8],d=e[9],f=e[10],p=e[11],_=e[12],g=e[13],m=e[14],c=e[15],v=d*m*l-g*f*l+g*u*p-a*m*p-d*u*c+a*f*c,E=_*f*l-h*m*l-_*u*p+o*m*p+h*u*c-o*f*c,S=h*g*l-_*d*l+_*a*p-o*g*p-h*a*c+o*d*c,P=_*d*u-h*g*u-_*a*f+o*g*f+h*a*m-o*d*m,T=t*v+n*E+r*S+s*P;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const I=1/T;return e[0]=v*I,e[1]=(g*f*s-d*m*s-g*r*p+n*m*p+d*r*c-n*f*c)*I,e[2]=(a*m*s-g*u*s+g*r*l-n*m*l-a*r*c+n*u*c)*I,e[3]=(d*u*s-a*f*s-d*r*l+n*f*l+a*r*p-n*u*p)*I,e[4]=E*I,e[5]=(h*m*s-_*f*s+_*r*p-t*m*p-h*r*c+t*f*c)*I,e[6]=(_*u*s-o*m*s-_*r*l+t*m*l+o*r*c-t*u*c)*I,e[7]=(o*f*s-h*u*s+h*r*l-t*f*l-o*r*p+t*u*p)*I,e[8]=S*I,e[9]=(_*d*s-h*g*s-_*n*p+t*g*p+h*n*c-t*d*c)*I,e[10]=(o*g*s-_*a*s+_*n*l-t*g*l-o*n*c+t*a*c)*I,e[11]=(h*a*s-o*d*s-h*n*l+t*d*l+o*n*p-t*a*p)*I,e[12]=P*I,e[13]=(h*g*r-_*d*r+_*n*f-t*g*f-h*n*m+t*d*m)*I,e[14]=(_*a*r-o*g*r-_*n*u+t*g*u+o*n*m-t*a*m)*I,e[15]=(o*d*r-h*a*r+h*n*u-t*d*u-o*n*f+t*a*f)*I,this}scale(e){const t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,u=e.z,l=s*o,h=s*a;return this.set(l*o+n,l*a-r*u,l*u+r*a,0,l*a+r*u,h*a+n,h*u-r*o,0,l*u-r*a,h*u+r*o,s*u*u+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,s=t._x,o=t._y,a=t._z,u=t._w,l=s+s,h=o+o,d=a+a,f=s*l,p=s*h,_=s*d,g=o*h,m=o*d,c=a*d,v=u*l,E=u*h,S=u*d,P=n.x,T=n.y,I=n.z;return r[0]=(1-(g+c))*P,r[1]=(p+S)*P,r[2]=(_-E)*P,r[3]=0,r[4]=(p-S)*T,r[5]=(1-(f+c))*T,r[6]=(m+v)*T,r[7]=0,r[8]=(_+E)*I,r[9]=(m-v)*I,r[10]=(1-(f+g))*I,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;let s=Ai.set(r[0],r[1],r[2]).length();const o=Ai.set(r[4],r[5],r[6]).length(),a=Ai.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],cn.copy(this);const l=1/s,h=1/o,d=1/a;return cn.elements[0]*=l,cn.elements[1]*=l,cn.elements[2]*=l,cn.elements[4]*=h,cn.elements[5]*=h,cn.elements[6]*=h,cn.elements[8]*=d,cn.elements[9]*=d,cn.elements[10]*=d,t.setFromRotationMatrix(cn),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=En,u=!1){const l=this.elements,h=2*s/(t-e),d=2*s/(n-r),f=(t+e)/(t-e),p=(n+r)/(n-r);let _,g;if(u)_=s/(o-s),g=o*s/(o-s);else if(a===En)_=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===ns)_=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=d,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=_,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=En,u=!1){const l=this.elements,h=2/(t-e),d=2/(n-r),f=-(t+e)/(t-e),p=-(n+r)/(n-r);let _,g;if(u)_=1/(o-s),g=o/(o-s);else if(a===En)_=-2/(o-s),g=-(o+s)/(o-s);else if(a===ns)_=-1/(o-s),g=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=d,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=_,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Ai=new q,cn=new ft,mu=new q(0,0,0),gu=new q(1,1,1),Gn=new q,Cr=new q,jt=new q,Ra=new ft,Ca=new vr;class Tn{constructor(e=0,t=0,n=0,r=Tn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],u=r[1],l=r[5],h=r[9],d=r[2],f=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-et(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(u,l)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(et(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(u,s));break;case"ZYX":this._y=Math.asin(-et(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(u,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(et(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ra.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ra,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ca.setFromEuler(this),this.setFromQuaternion(Ca,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Tn.DEFAULT_ORDER="XYZ";class Gc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let _u=0;const Pa=new q,Ri=new vr,In=new ft,Pr=new q,rr=new q,vu=new q,xu=new vr,Ia=new q(1,0,0),La=new q(0,1,0),Da=new q(0,0,1),Ua={type:"added"},Mu={type:"removed"},Ci={type:"childadded",child:null},Is={type:"childremoved",child:null};class Pt extends Ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_u++}),this.uuid=_r(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Pt.DEFAULT_UP.clone();const e=new q,t=new Tn,n=new vr,r=new q(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ft},normalMatrix:{value:new je}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=Pt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Gc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ri.setFromAxisAngle(e,t),this.quaternion.multiply(Ri),this}rotateOnWorldAxis(e,t){return Ri.setFromAxisAngle(e,t),this.quaternion.premultiply(Ri),this}rotateX(e){return this.rotateOnAxis(Ia,e)}rotateY(e){return this.rotateOnAxis(La,e)}rotateZ(e){return this.rotateOnAxis(Da,e)}translateOnAxis(e,t){return Pa.copy(e).applyQuaternion(this.quaternion),this.position.add(Pa.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ia,e)}translateY(e){return this.translateOnAxis(La,e)}translateZ(e){return this.translateOnAxis(Da,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(In.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Pr.copy(e):Pr.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),rr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?In.lookAt(rr,Pr,this.up):In.lookAt(Pr,rr,this.up),this.quaternion.setFromRotationMatrix(In),r&&(In.extractRotation(r.matrixWorld),Ri.setFromRotationMatrix(In),this.quaternion.premultiply(Ri.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ua),Ci.child=e,this.dispatchEvent(Ci),Ci.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Mu),Is.child=e,this.dispatchEvent(Is),Is.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),In.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),In.multiply(e.parent.matrixWorld)),e.applyMatrix4(In),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ua),Ci.child=e,this.dispatchEvent(Ci),Ci.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rr,e,vu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rr,xu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,u){return a[u.uuid]===void 0&&(a[u.uuid]=u.toJSON(e)),u.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const u=a.shapes;if(Array.isArray(u))for(let l=0,h=u.length;l<h;l++){const d=u[l];s(e.shapes,d)}else s(e.shapes,u)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let u=0,l=this.material.length;u<l;u++)a.push(s(e.materials,this.material[u]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const u=this.animations[a];r.animations.push(s(e.animations,u))}}if(t){const a=o(e.geometries),u=o(e.materials),l=o(e.textures),h=o(e.images),d=o(e.shapes),f=o(e.skeletons),p=o(e.animations),_=o(e.nodes);a.length>0&&(n.geometries=a),u.length>0&&(n.materials=u),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),_.length>0&&(n.nodes=_)}return n.object=r,n;function o(a){const u=[];for(const l in a){const h=a[l];delete h.metadata,u.push(h)}return u}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}}Pt.DEFAULT_UP=new q(0,1,0);Pt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ln=new q,Ln=new q,Ls=new q,Dn=new q,Pi=new q,Ii=new q,Na=new q,Ds=new q,Us=new q,Ns=new q,Fs=new vt,Os=new vt,Bs=new vt;class un{constructor(e=new q,t=new q,n=new q){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ln.subVectors(e,t),r.cross(ln);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){ln.subVectors(r,t),Ln.subVectors(n,t),Ls.subVectors(e,t);const o=ln.dot(ln),a=ln.dot(Ln),u=ln.dot(Ls),l=Ln.dot(Ln),h=Ln.dot(Ls),d=o*l-a*a;if(d===0)return s.set(0,0,0),null;const f=1/d,p=(l*u-a*h)*f,_=(o*h-a*u)*f;return s.set(1-p-_,_,p)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Dn)===null?!1:Dn.x>=0&&Dn.y>=0&&Dn.x+Dn.y<=1}static getInterpolation(e,t,n,r,s,o,a,u){return this.getBarycoord(e,t,n,r,Dn)===null?(u.x=0,u.y=0,"z"in u&&(u.z=0),"w"in u&&(u.w=0),null):(u.setScalar(0),u.addScaledVector(s,Dn.x),u.addScaledVector(o,Dn.y),u.addScaledVector(a,Dn.z),u)}static getInterpolatedAttribute(e,t,n,r,s,o){return Fs.setScalar(0),Os.setScalar(0),Bs.setScalar(0),Fs.fromBufferAttribute(e,t),Os.fromBufferAttribute(e,n),Bs.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Fs,s.x),o.addScaledVector(Os,s.y),o.addScaledVector(Bs,s.z),o}static isFrontFacing(e,t,n,r){return ln.subVectors(n,t),Ln.subVectors(e,t),ln.cross(Ln).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ln.subVectors(this.c,this.b),Ln.subVectors(this.a,this.b),ln.cross(Ln).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return un.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return un.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return un.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return un.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return un.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,s=this.c;let o,a;Pi.subVectors(r,n),Ii.subVectors(s,n),Ds.subVectors(e,n);const u=Pi.dot(Ds),l=Ii.dot(Ds);if(u<=0&&l<=0)return t.copy(n);Us.subVectors(e,r);const h=Pi.dot(Us),d=Ii.dot(Us);if(h>=0&&d<=h)return t.copy(r);const f=u*d-h*l;if(f<=0&&u>=0&&h<=0)return o=u/(u-h),t.copy(n).addScaledVector(Pi,o);Ns.subVectors(e,s);const p=Pi.dot(Ns),_=Ii.dot(Ns);if(_>=0&&p<=_)return t.copy(s);const g=p*l-u*_;if(g<=0&&l>=0&&_<=0)return a=l/(l-_),t.copy(n).addScaledVector(Ii,a);const m=h*_-p*d;if(m<=0&&d-h>=0&&p-_>=0)return Na.subVectors(s,r),a=(d-h)/(d-h+(p-_)),t.copy(r).addScaledVector(Na,a);const c=1/(m+g+f);return o=g*c,a=f*c,t.copy(n).addScaledVector(Pi,o).addScaledVector(Ii,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Hc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hn={h:0,s:0,l:0},Ir={h:0,s:0,l:0};function zs(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Ve{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Jt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=it.workingColorSpace){return this.r=e,this.g=t,this.b=n,it.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=it.workingColorSpace){if(e=ru(e,1),t=et(t,0,1),n=et(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=zs(o,s,e+1/3),this.g=zs(o,s,e),this.b=zs(o,s,e-1/3)}return it.colorSpaceToWorking(this,r),this}setStyle(e,t=Jt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Jt){const n=Hc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=On(e.r),this.g=On(e.g),this.b=On(e.b),this}copyLinearToSRGB(e){return this.r=Vi(e.r),this.g=Vi(e.g),this.b=Vi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Jt){return it.workingToColorSpace(Dt.copy(this),e),Math.round(et(Dt.r*255,0,255))*65536+Math.round(et(Dt.g*255,0,255))*256+Math.round(et(Dt.b*255,0,255))}getHexString(e=Jt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(Dt.copy(this),t);const n=Dt.r,r=Dt.g,s=Dt.b,o=Math.max(n,r,s),a=Math.min(n,r,s);let u,l;const h=(a+o)/2;if(a===o)u=0,l=0;else{const d=o-a;switch(l=h<=.5?d/(o+a):d/(2-o-a),o){case n:u=(r-s)/d+(r<s?6:0);break;case r:u=(s-n)/d+2;break;case s:u=(n-r)/d+4;break}u/=6}return e.h=u,e.s=l,e.l=h,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(Dt.copy(this),t),e.r=Dt.r,e.g=Dt.g,e.b=Dt.b,e}getStyle(e=Jt){it.workingToColorSpace(Dt.copy(this),e);const t=Dt.r,n=Dt.g,r=Dt.b;return e!==Jt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Hn),this.setHSL(Hn.h+e,Hn.s+t,Hn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Hn),e.getHSL(Ir);const n=ys(Hn.h,Ir.h,t),r=ys(Hn.s,Ir.s,t),s=ys(Hn.l,Ir.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Dt=new Ve;Ve.NAMES=Hc;let yu=0;class Mr extends Ji{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yu++}),this.uuid=_r(),this.name="",this.type="Material",this.blending=Hi,this.side=Zn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=no,this.blendDst=io,this.blendEquation=ui,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ve(0,0,0),this.blendAlpha=0,this.depthFunc=qi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ya,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Si,this.stencilZFail=Si,this.stencilZPass=Si,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Hi&&(n.blending=this.blending),this.side!==Zn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==no&&(n.blendSrc=this.blendSrc),this.blendDst!==io&&(n.blendDst=this.blendDst),this.blendEquation!==ui&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==qi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ya&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Si&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Si&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Si&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const o=[];for(const a in s){const u=s[a];delete u.metadata,o.push(u)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Ct extends Mr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=Rc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Mt=new q,Lr=new Ie;let Su=0;class gn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Su++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Sa,this.updateRanges=[],this.gpuType=bn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Lr.fromBufferAttribute(this,t),Lr.applyMatrix3(e),this.setXY(t,Lr.x,Lr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix3(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix4(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.applyNormalMatrix(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.transformDirection(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=tr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ht(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=tr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=tr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=tr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=tr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ht(t,this.array),n=Ht(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Ht(t,this.array),n=Ht(n,this.array),r=Ht(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=Ht(t,this.array),n=Ht(n,this.array),r=Ht(r,this.array),s=Ht(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Sa&&(e.usage=this.usage),e}}class Vc extends gn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Wc extends gn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class rt extends gn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let bu=0;const rn=new ft,ks=new Pt,Li=new q,Zt=new Mi,sr=new Mi,At=new q;class kt extends Ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bu++}),this.uuid=_r(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(zc(e)?Wc:Vc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new je().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return rn.makeRotationFromQuaternion(e),this.applyMatrix4(rn),this}rotateX(e){return rn.makeRotationX(e),this.applyMatrix4(rn),this}rotateY(e){return rn.makeRotationY(e),this.applyMatrix4(rn),this}rotateZ(e){return rn.makeRotationZ(e),this.applyMatrix4(rn),this}translate(e,t,n){return rn.makeTranslation(e,t,n),this.applyMatrix4(rn),this}scale(e,t,n){return rn.makeScale(e,t,n),this.applyMatrix4(rn),this}lookAt(e){return ks.lookAt(e),ks.updateMatrix(),this.applyMatrix4(ks.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Li).negate(),this.translate(Li.x,Li.y,Li.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new rt(n,3))}else{const n=Math.min(e.length,t.count);for(let r=0;r<n;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const s=t[n];Zt.setFromBufferAttribute(s),this.morphTargetsRelative?(At.addVectors(this.boundingBox.min,Zt.min),this.boundingBox.expandByPoint(At),At.addVectors(this.boundingBox.max,Zt.max),this.boundingBox.expandByPoint(At)):(this.boundingBox.expandByPoint(Zt.min),this.boundingBox.expandByPoint(Zt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(e){const n=this.boundingSphere.center;if(Zt.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];sr.setFromBufferAttribute(a),this.morphTargetsRelative?(At.addVectors(Zt.min,sr.min),Zt.expandByPoint(At),At.addVectors(Zt.max,sr.max),Zt.expandByPoint(At)):(Zt.expandByPoint(sr.min),Zt.expandByPoint(sr.max))}Zt.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)At.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(At));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],u=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)At.fromBufferAttribute(a,l),u&&(Li.fromBufferAttribute(e,l),At.add(Li)),r=Math.max(r,n.distanceToSquared(At))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new gn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],u=[];for(let R=0;R<n.count;R++)a[R]=new q,u[R]=new q;const l=new q,h=new q,d=new q,f=new Ie,p=new Ie,_=new Ie,g=new q,m=new q;function c(R,y,M){l.fromBufferAttribute(n,R),h.fromBufferAttribute(n,y),d.fromBufferAttribute(n,M),f.fromBufferAttribute(s,R),p.fromBufferAttribute(s,y),_.fromBufferAttribute(s,M),h.sub(l),d.sub(l),p.sub(f),_.sub(f);const U=1/(p.x*_.y-_.x*p.y);isFinite(U)&&(g.copy(h).multiplyScalar(_.y).addScaledVector(d,-p.y).multiplyScalar(U),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-_.x).multiplyScalar(U),a[R].add(g),a[y].add(g),a[M].add(g),u[R].add(m),u[y].add(m),u[M].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let R=0,y=v.length;R<y;++R){const M=v[R],U=M.start,z=M.count;for(let k=U,$=U+z;k<$;k+=3)c(e.getX(k+0),e.getX(k+1),e.getX(k+2))}const E=new q,S=new q,P=new q,T=new q;function I(R){P.fromBufferAttribute(r,R),T.copy(P);const y=a[R];E.copy(y),E.sub(P.multiplyScalar(P.dot(y))).normalize(),S.crossVectors(T,y);const U=S.dot(u[R])<0?-1:1;o.setXYZW(R,E.x,E.y,E.z,U)}for(let R=0,y=v.length;R<y;++R){const M=v[R],U=M.start,z=M.count;for(let k=U,$=U+z;k<$;k+=3)I(e.getX(k+0)),I(e.getX(k+1)),I(e.getX(k+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new gn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);const r=new q,s=new q,o=new q,a=new q,u=new q,l=new q,h=new q,d=new q;if(e)for(let f=0,p=e.count;f<p;f+=3){const _=e.getX(f+0),g=e.getX(f+1),m=e.getX(f+2);r.fromBufferAttribute(t,_),s.fromBufferAttribute(t,g),o.fromBufferAttribute(t,m),h.subVectors(o,s),d.subVectors(r,s),h.cross(d),a.fromBufferAttribute(n,_),u.fromBufferAttribute(n,g),l.fromBufferAttribute(n,m),a.add(h),u.add(h),l.add(h),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(g,u.x,u.y,u.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,p=t.count;f<p;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,s),d.subVectors(r,s),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)At.fromBufferAttribute(e,t),At.normalize(),e.setXYZ(t,At.x,At.y,At.z)}toNonIndexed(){function e(a,u){const l=a.array,h=a.itemSize,d=a.normalized,f=new l.constructor(u.length*h);let p=0,_=0;for(let g=0,m=u.length;g<m;g++){a.isInterleavedBufferAttribute?p=u[g]*a.data.stride+a.offset:p=u[g]*h;for(let c=0;c<h;c++)f[_++]=l[p++]}return new gn(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new kt,n=this.index.array,r=this.attributes;for(const a in r){const u=r[a],l=e(u,n);t.setAttribute(a,l)}const s=this.morphAttributes;for(const a in s){const u=[],l=s[a];for(let h=0,d=l.length;h<d;h++){const f=l[h],p=e(f,n);u.push(p)}t.morphAttributes[a]=u}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,u=o.length;a<u;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const u=this.parameters;for(const l in u)u[l]!==void 0&&(e[l]=u[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const u in n){const l=n[u];e.data.attributes[u]=l.toJSON(e.data)}const r={};let s=!1;for(const u in this.morphAttributes){const l=this.morphAttributes[u],h=[];for(let d=0,f=l.length;d<f;d++){const p=l[d];h.push(p.toJSON(e.data))}h.length>0&&(r[u]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const r=e.attributes;for(const l in r){const h=r[l];this.setAttribute(l,h.clone(t))}const s=e.morphAttributes;for(const l in s){const h=[],d=s[l];for(let f=0,p=d.length;f<p;f++)h.push(d[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,h=o.length;l<h;l++){const d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const u=e.boundingSphere;return u!==null&&(this.boundingSphere=u.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Fa=new ft,ri=new pu,Dr=new xr,Oa=new q,Ur=new q,Nr=new q,Fr=new q,Gs=new q,Or=new q,Ba=new q,Br=new q;class O extends Pt{constructor(e=new kt,t=new Ct){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){Or.set(0,0,0);for(let u=0,l=s.length;u<l;u++){const h=a[u],d=s[u];h!==0&&(Gs.fromBufferAttribute(d,e),o?Or.addScaledVector(Gs,h):Or.addScaledVector(Gs.sub(t),h))}t.add(Or)}return t}raycast(e,t){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Dr.copy(n.boundingSphere),Dr.applyMatrix4(s),ri.copy(e.ray).recast(e.near),!(Dr.containsPoint(ri.origin)===!1&&(ri.intersectSphere(Dr,Oa)===null||ri.origin.distanceToSquared(Oa)>(e.far-e.near)**2))&&(Fa.copy(s).invert(),ri.copy(e.ray).applyMatrix4(Fa),!(n.boundingBox!==null&&ri.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ri)))}_computeIntersections(e,t,n){let r;const s=this.geometry,o=this.material,a=s.index,u=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,f=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,g=f.length;_<g;_++){const m=f[_],c=o[m.materialIndex],v=Math.max(m.start,p.start),E=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let S=v,P=E;S<P;S+=3){const T=a.getX(S),I=a.getX(S+1),R=a.getX(S+2);r=zr(this,c,e,n,l,h,d,T,I,R),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const _=Math.max(0,p.start),g=Math.min(a.count,p.start+p.count);for(let m=_,c=g;m<c;m+=3){const v=a.getX(m),E=a.getX(m+1),S=a.getX(m+2);r=zr(this,o,e,n,l,h,d,v,E,S),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(u!==void 0)if(Array.isArray(o))for(let _=0,g=f.length;_<g;_++){const m=f[_],c=o[m.materialIndex],v=Math.max(m.start,p.start),E=Math.min(u.count,Math.min(m.start+m.count,p.start+p.count));for(let S=v,P=E;S<P;S+=3){const T=S,I=S+1,R=S+2;r=zr(this,c,e,n,l,h,d,T,I,R),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const _=Math.max(0,p.start),g=Math.min(u.count,p.start+p.count);for(let m=_,c=g;m<c;m+=3){const v=m,E=m+1,S=m+2;r=zr(this,o,e,n,l,h,d,v,E,S),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function Eu(i,e,t,n,r,s,o,a){let u;if(e.side===zt?u=n.intersectTriangle(o,s,r,!0,a):u=n.intersectTriangle(r,s,o,e.side===Zn,a),u===null)return null;Br.copy(a),Br.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Br);return l<t.near||l>t.far?null:{distance:l,point:Br.clone(),object:i}}function zr(i,e,t,n,r,s,o,a,u,l){i.getVertexPosition(a,Ur),i.getVertexPosition(u,Nr),i.getVertexPosition(l,Fr);const h=Eu(i,e,t,n,Ur,Nr,Fr,Ba);if(h){const d=new q;un.getBarycoord(Ba,Ur,Nr,Fr,d),r&&(h.uv=un.getInterpolatedAttribute(r,a,u,l,d,new Ie)),s&&(h.uv1=un.getInterpolatedAttribute(s,a,u,l,d,new Ie)),o&&(h.normal=un.getInterpolatedAttribute(o,a,u,l,d,new q),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:u,c:l,normal:new q,materialIndex:0};un.getNormal(Ur,Nr,Fr,f.normal),h.face=f,h.barycoord=d}return h}class Be extends kt{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const u=[],l=[],h=[],d=[];let f=0,p=0;_("z","y","x",-1,-1,n,t,e,o,s,0),_("z","y","x",1,-1,n,t,-e,o,s,1),_("x","z","y",1,1,e,n,t,r,o,2),_("x","z","y",1,-1,e,n,-t,r,o,3),_("x","y","z",1,-1,e,t,n,r,s,4),_("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(u),this.setAttribute("position",new rt(l,3)),this.setAttribute("normal",new rt(h,3)),this.setAttribute("uv",new rt(d,2));function _(g,m,c,v,E,S,P,T,I,R,y){const M=S/I,U=P/R,z=S/2,k=P/2,$=T/2,B=I+1,V=R+1;let Z=0,j=0;const se=new q;for(let me=0;me<V;me++){const be=me*U-k;for(let Ge=0;Ge<B;Ge++){const Je=Ge*M-z;se[g]=Je*v,se[m]=be*E,se[c]=$,l.push(se.x,se.y,se.z),se[g]=0,se[m]=0,se[c]=T>0?1:-1,h.push(se.x,se.y,se.z),d.push(Ge/I),d.push(1-me/R),Z+=1}}for(let me=0;me<R;me++)for(let be=0;be<I;be++){const Ge=f+be+B*me,Je=f+be+B*(me+1),A=f+(be+1)+B*(me+1),Y=f+(be+1)+B*me;u.push(Ge,Je,Y),u.push(Je,A,Y),j+=6}a.addGroup(p,j,y),p+=j,f+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Be(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ki(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Bt(i){const e={};for(let t=0;t<i.length;t++){const n=Ki(i[t]);for(const r in n)e[r]=n[r]}return e}function wu(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Xc(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}const Tu={clone:Ki,merge:Bt};var Au=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ru=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class _n extends Mr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Au,this.fragmentShader=Ru,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ki(e.uniforms),this.uniformsGroups=wu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class ia extends Pt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft,this.coordinateSystem=En,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Vn=new q,za=new Ie,ka=new Ie;class sn extends ia{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Vo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ms*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Vo*2*Math.atan(Math.tan(Ms*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Vn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Vn.x,Vn.y).multiplyScalar(-e/Vn.z),Vn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Vn.x,Vn.y).multiplyScalar(-e/Vn.z)}getViewSize(e,t){return this.getViewBounds(e,za,ka),t.subVectors(ka,za)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ms*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const u=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/u,t-=o.offsetY*n/l,r*=o.width/u,n*=o.height/l}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Di=-90,Ui=1;class Cu extends Pt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new sn(Di,Ui,e,t);r.layers=this.layers,this.add(r);const s=new sn(Di,Ui,e,t);s.layers=this.layers,this.add(s);const o=new sn(Di,Ui,e,t);o.layers=this.layers,this.add(o);const a=new sn(Di,Ui,e,t);a.layers=this.layers,this.add(a);const u=new sn(Di,Ui,e,t);u.layers=this.layers,this.add(u);const l=new sn(Di,Ui,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,u]=t;for(const l of t)this.remove(l);if(e===En)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),u.up.set(0,1,0),u.lookAt(0,0,-1);else if(e===ns)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),u.up.set(0,-1,0),u.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,u,l,h]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,u),e.setRenderTarget(n,4,r),e.render(t,l),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,r),e.render(t,h),e.setRenderTarget(d,f,p),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class qc extends Nt{constructor(e=[],t=Yi,n,r,s,o,a,u,l,h){super(e,t,n,r,s,o,a,u,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Pu extends pn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new qc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Be(5,5,5),s=new _n({name:"CubemapFromEquirect",uniforms:Ki(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:zt,blending:Yn});s.uniforms.tEquirect.value=t;const o=new O(r,s),a=t.minFilter;return t.minFilter===fi&&(t.minFilter=Rt),new Cu(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}}class Qe extends Pt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Iu={type:"move"};class Hs{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null;const a=this._targetRay,u=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const g of e.hand.values()){const m=t.getJointPose(g,n),c=this._getHandJoint(l,g);m!==null&&(c.matrix.fromArray(m.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,c.jointRadius=m.radius),c.visible=m!==null}const h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=h.position.distanceTo(d.position),p=.02,_=.005;l.inputState.pinching&&f>p+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=p-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else u!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(u.matrix.fromArray(s.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,s.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(s.linearVelocity)):u.hasLinearVelocity=!1,s.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(s.angularVelocity)):u.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Iu)))}return a!==null&&(a.visible=r!==null),u!==null&&(u.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Qe;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class ra{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ve(e),this.near=t,this.far=n}clone(){return new ra(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class sa extends Pt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Tn,this.environmentIntensity=1,this.environmentRotation=new Tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Lu extends Nt{constructor(e=null,t=1,n=1,r,s,o,a,u,l=en,h=en,d,f){super(null,o,a,u,l,h,r,s,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ga extends gn{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ni=new ft,Ha=new ft,kr=[],Va=new Mi,Du=new ft,or=new O,ar=new xr;class Uu extends O{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ga(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Du)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Mi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ni),Va.copy(e.boundingBox).applyMatrix4(Ni),this.boundingBox.union(Va)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new xr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ni),ar.copy(e.boundingSphere).applyMatrix4(Ni),this.boundingSphere.union(ar)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){const n=this.matrixWorld,r=this.count;if(or.geometry=this.geometry,or.material=this.material,or.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ar.copy(this.boundingSphere),ar.applyMatrix4(n),e.ray.intersectsSphere(ar)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Ni),Ha.multiplyMatrices(n,Ni),or.matrixWorld=Ha,or.raycast(e,kr);for(let o=0,a=kr.length;o<a;o++){const u=kr[o];u.instanceId=s,u.object=this,t.push(u)}kr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ga(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Lu(new Float32Array(r*this.count),r,this.count,Jo,bn));const s=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,u=r*e;s[u]=a,s.set(n,u+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Vs=new q,Nu=new q,Fu=new je;class ci{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=Vs.subVectors(n,t).cross(Nu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Vs),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Fu.getNormalMatrix(e),r=this.coplanarPoint(Vs).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const si=new xr,Ou=new Ie(.5,.5),Gr=new q;class oa{constructor(e=new ci,t=new ci,n=new ci,r=new ci,s=new ci,o=new ci){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=En,n=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],u=s[2],l=s[3],h=s[4],d=s[5],f=s[6],p=s[7],_=s[8],g=s[9],m=s[10],c=s[11],v=s[12],E=s[13],S=s[14],P=s[15];if(r[0].setComponents(l-o,p-h,c-_,P-v).normalize(),r[1].setComponents(l+o,p+h,c+_,P+v).normalize(),r[2].setComponents(l+a,p+d,c+g,P+E).normalize(),r[3].setComponents(l-a,p-d,c-g,P-E).normalize(),n)r[4].setComponents(u,f,m,S).normalize(),r[5].setComponents(l-u,p-f,c-m,P-S).normalize();else if(r[4].setComponents(l-u,p-f,c-m,P-S).normalize(),t===En)r[5].setComponents(l+u,p+f,c+m,P+S).normalize();else if(t===ns)r[5].setComponents(u,f,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),si.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),si.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(si)}intersectsSprite(e){si.center.set(0,0,0);const t=Ou.distanceTo(e.center);return si.radius=.7071067811865476+t,si.applyMatrix4(e.matrixWorld),this.intersectsSphere(si)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(Gr.x=r.normal.x>0?e.max.x:e.min.x,Gr.y=r.normal.y>0?e.max.y:e.min.y,Gr.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Gr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Bu extends Nt{constructor(e,t,n,r,s,o,a,u,l){super(e,t,n,r,s,o,a,u,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class aa extends Nt{constructor(e,t,n=Jn,r,s,o,a=en,u=en,l,h=pr,d=1){if(h!==pr&&h!==mr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:d};super(f,r,s,o,a,u,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new na(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Yc extends Nt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Kn extends kt{constructor(e=1,t=1,n=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:s},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const o=[],a=[],u=[],l=[],h=t/2,d=Math.PI/2*e,f=t,p=2*d+f,_=n*2+s,g=r+1,m=new q,c=new q;for(let v=0;v<=_;v++){let E=0,S=0,P=0,T=0;if(v<=n){const y=v/n,M=y*Math.PI/2;S=-h-e*Math.cos(M),P=e*Math.sin(M),T=-e*Math.cos(M),E=y*d}else if(v<=n+s){const y=(v-n)/s;S=-h+y*t,P=e,T=0,E=d+y*f}else{const y=(v-n-s)/n,M=y*Math.PI/2;S=h+e*Math.sin(M),P=e*Math.cos(M),T=e*Math.sin(M),E=d+f+y*d}const I=Math.max(0,Math.min(1,E/p));let R=0;v===0?R=.5/r:v===_&&(R=-.5/r);for(let y=0;y<=r;y++){const M=y/r,U=M*Math.PI*2,z=Math.sin(U),k=Math.cos(U);c.x=-P*k,c.y=S,c.z=P*z,a.push(c.x,c.y,c.z),m.set(-P*k,T,P*z),m.normalize(),u.push(m.x,m.y,m.z),l.push(M+R,I)}if(v>0){const y=(v-1)*g;for(let M=0;M<r;M++){const U=y+M,z=y+M+1,k=v*g+M,$=v*g+M+1;o.push(U,z,k),o.push(z,$,k)}}}this.setIndex(o),this.setAttribute("position",new rt(a,3)),this.setAttribute("normal",new rt(u,3)),this.setAttribute("uv",new rt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Kn(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Qn extends kt{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);const s=[],o=[],a=[],u=[],l=new q,h=new Ie;o.push(0,0,0),a.push(0,0,1),u.push(.5,.5);for(let d=0,f=3;d<=t;d++,f+=3){const p=n+d/t*r;l.x=e*Math.cos(p),l.y=e*Math.sin(p),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,u.push(h.x,h.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new rt(o,3)),this.setAttribute("normal",new rt(a,3)),this.setAttribute("uv",new rt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qn(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class qe extends kt{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,u=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:u};const l=this;r=Math.floor(r),s=Math.floor(s);const h=[],d=[],f=[],p=[];let _=0;const g=[],m=n/2;let c=0;v(),o===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new rt(d,3)),this.setAttribute("normal",new rt(f,3)),this.setAttribute("uv",new rt(p,2));function v(){const S=new q,P=new q;let T=0;const I=(t-e)/n;for(let R=0;R<=s;R++){const y=[],M=R/s,U=M*(t-e)+e;for(let z=0;z<=r;z++){const k=z/r,$=k*u+a,B=Math.sin($),V=Math.cos($);P.x=U*B,P.y=-M*n+m,P.z=U*V,d.push(P.x,P.y,P.z),S.set(B,I,V).normalize(),f.push(S.x,S.y,S.z),p.push(k,1-M),y.push(_++)}g.push(y)}for(let R=0;R<r;R++)for(let y=0;y<s;y++){const M=g[y][R],U=g[y+1][R],z=g[y+1][R+1],k=g[y][R+1];(e>0||y!==0)&&(h.push(M,U,k),T+=3),(t>0||y!==s-1)&&(h.push(U,z,k),T+=3)}l.addGroup(c,T,0),c+=T}function E(S){const P=_,T=new Ie,I=new q;let R=0;const y=S===!0?e:t,M=S===!0?1:-1;for(let z=1;z<=r;z++)d.push(0,m*M,0),f.push(0,M,0),p.push(.5,.5),_++;const U=_;for(let z=0;z<=r;z++){const $=z/r*u+a,B=Math.cos($),V=Math.sin($);I.x=y*V,I.y=m*M,I.z=y*B,d.push(I.x,I.y,I.z),f.push(0,M,0),T.x=B*.5+.5,T.y=V*.5*M+.5,p.push(T.x,T.y),_++}for(let z=0;z<r;z++){const k=P+z,$=U+z;S===!0?h.push($,$+1,k):h.push($+1,$,k),R+=3}l.addGroup(c,R,S===!0?1:2),c+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qe(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class dn extends qe{constructor(e=1,t=1,n=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,n,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new dn(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ca extends kt{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};const s=[],o=[];a(r),l(n),h(),this.setAttribute("position",new rt(s,3)),this.setAttribute("normal",new rt(s.slice(),3)),this.setAttribute("uv",new rt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(v){const E=new q,S=new q,P=new q;for(let T=0;T<t.length;T+=3)p(t[T+0],E),p(t[T+1],S),p(t[T+2],P),u(E,S,P,v)}function u(v,E,S,P){const T=P+1,I=[];for(let R=0;R<=T;R++){I[R]=[];const y=v.clone().lerp(S,R/T),M=E.clone().lerp(S,R/T),U=T-R;for(let z=0;z<=U;z++)z===0&&R===T?I[R][z]=y:I[R][z]=y.clone().lerp(M,z/U)}for(let R=0;R<T;R++)for(let y=0;y<2*(T-R)-1;y++){const M=Math.floor(y/2);y%2===0?(f(I[R][M+1]),f(I[R+1][M]),f(I[R][M])):(f(I[R][M+1]),f(I[R+1][M+1]),f(I[R+1][M]))}}function l(v){const E=new q;for(let S=0;S<s.length;S+=3)E.x=s[S+0],E.y=s[S+1],E.z=s[S+2],E.normalize().multiplyScalar(v),s[S+0]=E.x,s[S+1]=E.y,s[S+2]=E.z}function h(){const v=new q;for(let E=0;E<s.length;E+=3){v.x=s[E+0],v.y=s[E+1],v.z=s[E+2];const S=m(v)/2/Math.PI+.5,P=c(v)/Math.PI+.5;o.push(S,1-P)}_(),d()}function d(){for(let v=0;v<o.length;v+=6){const E=o[v+0],S=o[v+2],P=o[v+4],T=Math.max(E,S,P),I=Math.min(E,S,P);T>.9&&I<.1&&(E<.2&&(o[v+0]+=1),S<.2&&(o[v+2]+=1),P<.2&&(o[v+4]+=1))}}function f(v){s.push(v.x,v.y,v.z)}function p(v,E){const S=v*3;E.x=e[S+0],E.y=e[S+1],E.z=e[S+2]}function _(){const v=new q,E=new q,S=new q,P=new q,T=new Ie,I=new Ie,R=new Ie;for(let y=0,M=0;y<s.length;y+=9,M+=6){v.set(s[y+0],s[y+1],s[y+2]),E.set(s[y+3],s[y+4],s[y+5]),S.set(s[y+6],s[y+7],s[y+8]),T.set(o[M+0],o[M+1]),I.set(o[M+2],o[M+3]),R.set(o[M+4],o[M+5]),P.copy(v).add(E).add(S).divideScalar(3);const U=m(P);g(T,M+0,v,U),g(I,M+2,E,U),g(R,M+4,S,U)}}function g(v,E,S,P){P<0&&v.x===1&&(o[E]=v.x-1),S.x===0&&S.z===0&&(o[E]=P/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function c(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ca(e.vertices,e.indices,e.radius,e.details)}}class ds extends ca{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,r=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ds(e.radius,e.detail)}}class hs extends kt{constructor(e=[new Ie(0,-.5),new Ie(.5,0),new Ie(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=et(r,0,Math.PI*2);const s=[],o=[],a=[],u=[],l=[],h=1/t,d=new q,f=new Ie,p=new q,_=new q,g=new q;let m=0,c=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,c=e[v+1].y-e[v].y,p.x=c*1,p.y=-m,p.z=c*0,g.copy(p),p.normalize(),u.push(p.x,p.y,p.z);break;case e.length-1:u.push(g.x,g.y,g.z);break;default:m=e[v+1].x-e[v].x,c=e[v+1].y-e[v].y,p.x=c*1,p.y=-m,p.z=c*0,_.copy(p),p.x+=g.x,p.y+=g.y,p.z+=g.z,p.normalize(),u.push(p.x,p.y,p.z),g.copy(_)}for(let v=0;v<=t;v++){const E=n+v*h*r,S=Math.sin(E),P=Math.cos(E);for(let T=0;T<=e.length-1;T++){d.x=e[T].x*S,d.y=e[T].y,d.z=e[T].x*P,o.push(d.x,d.y,d.z),f.x=v/t,f.y=T/(e.length-1),a.push(f.x,f.y);const I=u[3*T+0]*S,R=u[3*T+1],y=u[3*T+0]*P;l.push(I,R,y)}}for(let v=0;v<t;v++)for(let E=0;E<e.length-1;E++){const S=E+v*e.length,P=S,T=S+e.length,I=S+e.length+1,R=S+1;s.push(P,T,R),s.push(I,R,T)}this.setIndex(s),this.setAttribute("position",new rt(o,3)),this.setAttribute("uv",new rt(a,2)),this.setAttribute("normal",new rt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hs(e.points,e.segments,e.phiStart,e.phiLength)}}class Qt extends kt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(n),u=Math.floor(r),l=a+1,h=u+1,d=e/a,f=t/u,p=[],_=[],g=[],m=[];for(let c=0;c<h;c++){const v=c*f-o;for(let E=0;E<l;E++){const S=E*d-s;_.push(S,-v,0),g.push(0,0,1),m.push(E/a),m.push(1-c/u)}}for(let c=0;c<u;c++)for(let v=0;v<a;v++){const E=v+l*c,S=v+l*(c+1),P=v+1+l*(c+1),T=v+1+l*c;p.push(E,S,T),p.push(S,P,T)}this.setIndex(p),this.setAttribute("position",new rt(_,3)),this.setAttribute("normal",new rt(g,3)),this.setAttribute("uv",new rt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qt(e.width,e.height,e.widthSegments,e.heightSegments)}}class fs extends kt{constructor(e=.5,t=1,n=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:o},n=Math.max(3,n),r=Math.max(1,r);const a=[],u=[],l=[],h=[];let d=e;const f=(t-e)/r,p=new q,_=new Ie;for(let g=0;g<=r;g++){for(let m=0;m<=n;m++){const c=s+m/n*o;p.x=d*Math.cos(c),p.y=d*Math.sin(c),u.push(p.x,p.y,p.z),l.push(0,0,1),_.x=(p.x/t+1)/2,_.y=(p.y/t+1)/2,h.push(_.x,_.y)}d+=f}for(let g=0;g<r;g++){const m=g*(n+1);for(let c=0;c<n;c++){const v=c+m,E=v,S=v+n+1,P=v+n+2,T=v+1;a.push(E,S,T),a.push(S,P,T)}}this.setIndex(a),this.setAttribute("position",new rt(u,3)),this.setAttribute("normal",new rt(l,3)),this.setAttribute("uv",new rt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fs(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Xe extends kt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const u=Math.min(o+a,Math.PI);let l=0;const h=[],d=new q,f=new q,p=[],_=[],g=[],m=[];for(let c=0;c<=n;c++){const v=[],E=c/n;let S=0;c===0&&o===0?S=.5/t:c===n&&u===Math.PI&&(S=-.5/t);for(let P=0;P<=t;P++){const T=P/t;d.x=-e*Math.cos(r+T*s)*Math.sin(o+E*a),d.y=e*Math.cos(o+E*a),d.z=e*Math.sin(r+T*s)*Math.sin(o+E*a),_.push(d.x,d.y,d.z),f.copy(d).normalize(),g.push(f.x,f.y,f.z),m.push(T+S,1-E),v.push(l++)}h.push(v)}for(let c=0;c<n;c++)for(let v=0;v<t;v++){const E=h[c][v+1],S=h[c][v],P=h[c+1][v],T=h[c+1][v+1];(c!==0||o>0)&&p.push(E,S,T),(c!==n-1||u<Math.PI)&&p.push(S,P,T)}this.setIndex(p),this.setAttribute("position",new rt(_,3)),this.setAttribute("normal",new rt(g,3)),this.setAttribute("uv",new rt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xe(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class bt extends kt{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);const o=[],a=[],u=[],l=[],h=new q,d=new q,f=new q;for(let p=0;p<=n;p++)for(let _=0;_<=r;_++){const g=_/r*s,m=p/n*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(g),d.y=(e+t*Math.cos(m))*Math.sin(g),d.z=t*Math.sin(m),a.push(d.x,d.y,d.z),h.x=e*Math.cos(g),h.y=e*Math.sin(g),f.subVectors(d,h).normalize(),u.push(f.x,f.y,f.z),l.push(_/r),l.push(p/n)}for(let p=1;p<=n;p++)for(let _=1;_<=r;_++){const g=(r+1)*p+_-1,m=(r+1)*(p-1)+_-1,c=(r+1)*(p-1)+_,v=(r+1)*p+_;o.push(g,m,v),o.push(m,c,v)}this.setIndex(o),this.setAttribute("position",new rt(a,3)),this.setAttribute("normal",new rt(u,3)),this.setAttribute("uv",new rt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bt(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class ot extends Mr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Oc,this.normalScale=new Ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class $c extends ot{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ie(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return et(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ve(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ve(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ve(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class zu extends Mr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yl,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class ku extends Mr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Kc extends Pt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ve(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Gu extends Kc{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ve(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Ws=new ft,Wa=new q,Xa=new q;class Hu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ie(512,512),this.mapType=wn,this.map=null,this.mapPass=null,this.matrix=new ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new oa,this._frameExtents=new Ie(1,1),this._viewportCount=1,this._viewports=[new vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Wa.setFromMatrixPosition(e.matrixWorld),t.position.copy(Wa),Xa.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Xa),t.updateMatrixWorld(),Ws.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ws,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ws)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class jc extends ia{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-e,o=n+e,a=r+t,u=r-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=h*this.view.offsetY,u=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,u,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Vu extends Hu{constructor(){super(new jc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class la extends Kc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.target=new Pt,this.shadow=new Vu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Wu extends sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}function qa(i,e,t,n){const r=Xu(n);switch(t){case Uc:return i*e;case Jo:return i*e/r.components*r.byteLength;case Qo:return i*e/r.components*r.byteLength;case Fc:return i*e*2/r.components*r.byteLength;case ea:return i*e*2/r.components*r.byteLength;case Nc:return i*e*3/r.components*r.byteLength;case fn:return i*e*4/r.components*r.byteLength;case ta:return i*e*4/r.components*r.byteLength;case $r:case Kr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case jr:case Zr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case go:case vo:return Math.max(i,16)*Math.max(e,8)/4;case mo:case _o:return Math.max(i,8)*Math.max(e,8)/2;case xo:case Mo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case yo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case So:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case bo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Eo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case wo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case To:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ao:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ro:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Co:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Po:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Io:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Lo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Do:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Uo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case No:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Fo:case Oo:case Bo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case zo:case ko:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Go:case Ho:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Xu(i){switch(i){case wn:case Pc:return{byteLength:1,components:1};case hr:case Ic:case gi:return{byteLength:2,components:1};case jo:case Zo:return{byteLength:2,components:4};case Jn:case Ko:case bn:return{byteLength:4,components:1};case Lc:case Dc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:$o}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=$o);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Zc(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function qu(i){const e=new WeakMap;function t(a,u){const l=a.array,h=a.usage,d=l.byteLength,f=i.createBuffer();i.bindBuffer(u,f),i.bufferData(u,l,h),a.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,u,l){const h=u.array,d=u.updateRanges;if(i.bindBuffer(l,a),d.length===0)i.bufferSubData(l,0,h);else{d.sort((p,_)=>p.start-_.start);let f=0;for(let p=1;p<d.length;p++){const _=d[f],g=d[p];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++f,d[f]=g)}d.length=f+1;for(let p=0,_=d.length;p<_;p++){const g=d[p];i.bufferSubData(l,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}u.clearUpdateRanges()}u.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const u=e.get(a);u&&(i.deleteBuffer(u.buffer),e.delete(a))}function o(a,u){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,u));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,u),l.version=a.version}}return{get:r,remove:s,update:o}}var Yu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$u=`#ifdef USE_ALPHAHASH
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
#endif`,Ku=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ju=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ju=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qu=`#ifdef USE_AOMAP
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
#endif`,ed=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,td=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,nd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,id=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,od=`#ifdef USE_IRIDESCENCE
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
#endif`,ad=`#ifdef USE_BUMPMAP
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
#endif`,cd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ld=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ud=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,dd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,fd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,pd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,md=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,gd=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,_d=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,vd=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,xd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Md=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Sd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ed=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Td=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ad=`#ifdef USE_ENVMAP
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
#endif`,Rd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Cd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Pd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Id=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ld=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Dd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ud=`#ifdef USE_GRADIENTMAP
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
}`,Nd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Od=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Bd=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,zd=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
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
	#endif
#endif`,kd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Gd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Hd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Wd=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Xd=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
	vec3 f0 = material.specularColor;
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,qd=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Yd=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,$d=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Kd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Qd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,eh=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,th=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,nh=`#if defined( USE_POINTS_UV )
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
#endif`,ih=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,rh=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sh=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,oh=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ah=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ch=`#ifdef USE_MORPHTARGETS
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
#endif`,lh=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,uh=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,dh=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,hh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ph=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,mh=`#ifdef USE_NORMALMAP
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
#endif`,gh=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_h=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vh=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xh=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Mh=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,yh=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Sh=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bh=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Eh=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wh=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Th=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ah=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Rh=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Ch=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Ph=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Ih=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Lh=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Dh=`#ifdef USE_SKINNING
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
#endif`,Uh=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Nh=`#ifdef USE_SKINNING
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
#endif`,Fh=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Oh=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Bh=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zh=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,kh=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Gh=`#ifdef USE_TRANSMISSION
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
#endif`,Hh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xh=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const qh=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Yh=`uniform sampler2D t2D;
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
}`,$h=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kh=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zh=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jh=`#include <common>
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
}`,Qh=`#if DEPTH_PACKING == 3200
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
}`,ef=`#define DISTANCE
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
}`,tf=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,nf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,rf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sf=`uniform float scale;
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
}`,of=`uniform vec3 diffuse;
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
}`,af=`#include <common>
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
}`,cf=`uniform vec3 diffuse;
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
}`,lf=`#define LAMBERT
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
}`,uf=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,df=`#define MATCAP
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
}`,hf=`#define MATCAP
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
}`,ff=`#define NORMAL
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
}`,pf=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,mf=`#define PHONG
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
}`,gf=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,_f=`#define STANDARD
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
}`,vf=`#define STANDARD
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
#include <packing>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,xf=`#define TOON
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
}`,Mf=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,yf=`uniform float size;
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
}`,Sf=`uniform vec3 diffuse;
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
}`,bf=`#include <common>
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
}`,Ef=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,wf=`uniform float rotation;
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
}`,Tf=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:Yu,alphahash_pars_fragment:$u,alphamap_fragment:Ku,alphamap_pars_fragment:ju,alphatest_fragment:Zu,alphatest_pars_fragment:Ju,aomap_fragment:Qu,aomap_pars_fragment:ed,batching_pars_vertex:td,batching_vertex:nd,begin_vertex:id,beginnormal_vertex:rd,bsdfs:sd,iridescence_fragment:od,bumpmap_pars_fragment:ad,clipping_planes_fragment:cd,clipping_planes_pars_fragment:ld,clipping_planes_pars_vertex:ud,clipping_planes_vertex:dd,color_fragment:hd,color_pars_fragment:fd,color_pars_vertex:pd,color_vertex:md,common:gd,cube_uv_reflection_fragment:_d,defaultnormal_vertex:vd,displacementmap_pars_vertex:xd,displacementmap_vertex:Md,emissivemap_fragment:yd,emissivemap_pars_fragment:Sd,colorspace_fragment:bd,colorspace_pars_fragment:Ed,envmap_fragment:wd,envmap_common_pars_fragment:Td,envmap_pars_fragment:Ad,envmap_pars_vertex:Rd,envmap_physical_pars_fragment:zd,envmap_vertex:Cd,fog_vertex:Pd,fog_pars_vertex:Id,fog_fragment:Ld,fog_pars_fragment:Dd,gradientmap_pars_fragment:Ud,lightmap_pars_fragment:Nd,lights_lambert_fragment:Fd,lights_lambert_pars_fragment:Od,lights_pars_begin:Bd,lights_toon_fragment:kd,lights_toon_pars_fragment:Gd,lights_phong_fragment:Hd,lights_phong_pars_fragment:Vd,lights_physical_fragment:Wd,lights_physical_pars_fragment:Xd,lights_fragment_begin:qd,lights_fragment_maps:Yd,lights_fragment_end:$d,logdepthbuf_fragment:Kd,logdepthbuf_pars_fragment:jd,logdepthbuf_pars_vertex:Zd,logdepthbuf_vertex:Jd,map_fragment:Qd,map_pars_fragment:eh,map_particle_fragment:th,map_particle_pars_fragment:nh,metalnessmap_fragment:ih,metalnessmap_pars_fragment:rh,morphinstance_vertex:sh,morphcolor_vertex:oh,morphnormal_vertex:ah,morphtarget_pars_vertex:ch,morphtarget_vertex:lh,normal_fragment_begin:uh,normal_fragment_maps:dh,normal_pars_fragment:hh,normal_pars_vertex:fh,normal_vertex:ph,normalmap_pars_fragment:mh,clearcoat_normal_fragment_begin:gh,clearcoat_normal_fragment_maps:_h,clearcoat_pars_fragment:vh,iridescence_pars_fragment:xh,opaque_fragment:Mh,packing:yh,premultiplied_alpha_fragment:Sh,project_vertex:bh,dithering_fragment:Eh,dithering_pars_fragment:wh,roughnessmap_fragment:Th,roughnessmap_pars_fragment:Ah,shadowmap_pars_fragment:Rh,shadowmap_pars_vertex:Ch,shadowmap_vertex:Ph,shadowmask_pars_fragment:Ih,skinbase_vertex:Lh,skinning_pars_vertex:Dh,skinning_vertex:Uh,skinnormal_vertex:Nh,specularmap_fragment:Fh,specularmap_pars_fragment:Oh,tonemapping_fragment:Bh,tonemapping_pars_fragment:zh,transmission_fragment:kh,transmission_pars_fragment:Gh,uv_pars_fragment:Hh,uv_pars_vertex:Vh,uv_vertex:Wh,worldpos_vertex:Xh,background_vert:qh,background_frag:Yh,backgroundCube_vert:$h,backgroundCube_frag:Kh,cube_vert:jh,cube_frag:Zh,depth_vert:Jh,depth_frag:Qh,distanceRGBA_vert:ef,distanceRGBA_frag:tf,equirect_vert:nf,equirect_frag:rf,linedashed_vert:sf,linedashed_frag:of,meshbasic_vert:af,meshbasic_frag:cf,meshlambert_vert:lf,meshlambert_frag:uf,meshmatcap_vert:df,meshmatcap_frag:hf,meshnormal_vert:ff,meshnormal_frag:pf,meshphong_vert:mf,meshphong_frag:gf,meshphysical_vert:_f,meshphysical_frag:vf,meshtoon_vert:xf,meshtoon_frag:Mf,points_vert:yf,points_frag:Sf,shadow_vert:bf,shadow_frag:Ef,sprite_vert:wf,sprite_frag:Tf},_e={common:{diffuse:{value:new Ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new Ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new Ve(16777215)},opacity:{value:1},center:{value:new Ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},Mn={basic:{uniforms:Bt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:Bt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Ve(0)}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:Bt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Ve(0)},specular:{value:new Ve(1118481)},shininess:{value:30}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:Bt([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new Ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:Bt([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new Ve(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:Bt([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:Bt([_e.points,_e.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:Bt([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:Bt([_e.common,_e.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:Bt([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:Bt([_e.sprite,_e.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distanceRGBA:{uniforms:Bt([_e.common,_e.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distanceRGBA_vert,fragmentShader:Ze.distanceRGBA_frag},shadow:{uniforms:Bt([_e.lights,_e.fog,{color:{value:new Ve(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};Mn.physical={uniforms:Bt([Mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new Ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new Ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new Ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new Ve(0)},specularColor:{value:new Ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new Ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};const Hr={r:0,b:0,g:0},oi=new Tn,Af=new ft;function Rf(i,e,t,n,r,s,o){const a=new Ve(0);let u=s===!0?0:1,l,h,d=null,f=0,p=null;function _(E){let S=E.isScene===!0?E.background:null;return S&&S.isTexture&&(S=(E.backgroundBlurriness>0?t:e).get(S)),S}function g(E){let S=!1;const P=_(E);P===null?c(a,u):P&&P.isColor&&(c(P,1),S=!0);const T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(E,S){const P=_(S);P&&(P.isCubeTexture||P.mapping===us)?(h===void 0&&(h=new O(new Be(1,1,1),new _n({name:"BackgroundCubeMaterial",uniforms:Ki(Mn.backgroundCube.uniforms),vertexShader:Mn.backgroundCube.vertexShader,fragmentShader:Mn.backgroundCube.fragmentShader,side:zt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,I,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),oi.copy(S.backgroundRotation),oi.x*=-1,oi.y*=-1,oi.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(oi.y*=-1,oi.z*=-1),h.material.uniforms.envMap.value=P,h.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Af.makeRotationFromEuler(oi)),h.material.toneMapped=it.getTransfer(P.colorSpace)!==ct,(d!==P||f!==P.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,d=P,f=P.version,p=i.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):P&&P.isTexture&&(l===void 0&&(l=new O(new Qt(2,2),new _n({name:"BackgroundMaterial",uniforms:Ki(Mn.background.uniforms),vertexShader:Mn.background.vertexShader,fragmentShader:Mn.background.fragmentShader,side:Zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=P,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=it.getTransfer(P.colorSpace)!==ct,P.matrixAutoUpdate===!0&&P.updateMatrix(),l.material.uniforms.uvTransform.value.copy(P.matrix),(d!==P||f!==P.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,d=P,f=P.version,p=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function c(E,S){E.getRGB(Hr,Xc(i)),n.buffers.color.setClear(Hr.r,Hr.g,Hr.b,S,o)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(E,S=1){a.set(E),u=S,c(a,u)},getClearAlpha:function(){return u},setClearAlpha:function(E){u=E,c(a,u)},render:g,addToRenderList:m,dispose:v}}function Cf(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null);let s=r,o=!1;function a(M,U,z,k,$){let B=!1;const V=d(k,z,U);s!==V&&(s=V,l(s.object)),B=p(M,k,z,$),B&&_(M,k,z,$),$!==null&&e.update($,i.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,S(M,U,z,k),$!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function u(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function d(M,U,z){const k=z.wireframe===!0;let $=n[M.id];$===void 0&&($={},n[M.id]=$);let B=$[U.id];B===void 0&&(B={},$[U.id]=B);let V=B[k];return V===void 0&&(V=f(u()),B[k]=V),V}function f(M){const U=[],z=[],k=[];for(let $=0;$<t;$++)U[$]=0,z[$]=0,k[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:z,attributeDivisors:k,object:M,attributes:{},index:null}}function p(M,U,z,k){const $=s.attributes,B=U.attributes;let V=0;const Z=z.getAttributes();for(const j in Z)if(Z[j].location>=0){const me=$[j];let be=B[j];if(be===void 0&&(j==="instanceMatrix"&&M.instanceMatrix&&(be=M.instanceMatrix),j==="instanceColor"&&M.instanceColor&&(be=M.instanceColor)),me===void 0||me.attribute!==be||be&&me.data!==be.data)return!0;V++}return s.attributesNum!==V||s.index!==k}function _(M,U,z,k){const $={},B=U.attributes;let V=0;const Z=z.getAttributes();for(const j in Z)if(Z[j].location>=0){let me=B[j];me===void 0&&(j==="instanceMatrix"&&M.instanceMatrix&&(me=M.instanceMatrix),j==="instanceColor"&&M.instanceColor&&(me=M.instanceColor));const be={};be.attribute=me,me&&me.data&&(be.data=me.data),$[j]=be,V++}s.attributes=$,s.attributesNum=V,s.index=k}function g(){const M=s.newAttributes;for(let U=0,z=M.length;U<z;U++)M[U]=0}function m(M){c(M,0)}function c(M,U){const z=s.newAttributes,k=s.enabledAttributes,$=s.attributeDivisors;z[M]=1,k[M]===0&&(i.enableVertexAttribArray(M),k[M]=1),$[M]!==U&&(i.vertexAttribDivisor(M,U),$[M]=U)}function v(){const M=s.newAttributes,U=s.enabledAttributes;for(let z=0,k=U.length;z<k;z++)U[z]!==M[z]&&(i.disableVertexAttribArray(z),U[z]=0)}function E(M,U,z,k,$,B,V){V===!0?i.vertexAttribIPointer(M,U,z,$,B):i.vertexAttribPointer(M,U,z,k,$,B)}function S(M,U,z,k){g();const $=k.attributes,B=z.getAttributes(),V=U.defaultAttributeValues;for(const Z in B){const j=B[Z];if(j.location>=0){let se=$[Z];if(se===void 0&&(Z==="instanceMatrix"&&M.instanceMatrix&&(se=M.instanceMatrix),Z==="instanceColor"&&M.instanceColor&&(se=M.instanceColor)),se!==void 0){const me=se.normalized,be=se.itemSize,Ge=e.get(se);if(Ge===void 0)continue;const Je=Ge.buffer,A=Ge.type,Y=Ge.bytesPerElement,x=A===i.INT||A===i.UNSIGNED_INT||se.gpuType===Ko;if(se.isInterleavedBufferAttribute){const L=se.data,N=L.stride,F=se.offset;if(L.isInstancedInterleavedBuffer){for(let H=0;H<j.locationSize;H++)c(j.location+H,L.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=L.meshPerAttribute*L.count)}else for(let H=0;H<j.locationSize;H++)m(j.location+H);i.bindBuffer(i.ARRAY_BUFFER,Je);for(let H=0;H<j.locationSize;H++)E(j.location+H,be/j.locationSize,A,me,N*Y,(F+be/j.locationSize*H)*Y,x)}else{if(se.isInstancedBufferAttribute){for(let L=0;L<j.locationSize;L++)c(j.location+L,se.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let L=0;L<j.locationSize;L++)m(j.location+L);i.bindBuffer(i.ARRAY_BUFFER,Je);for(let L=0;L<j.locationSize;L++)E(j.location+L,be/j.locationSize,A,me,be*Y,be/j.locationSize*L*Y,x)}}else if(V!==void 0){const me=V[Z];if(me!==void 0)switch(me.length){case 2:i.vertexAttrib2fv(j.location,me);break;case 3:i.vertexAttrib3fv(j.location,me);break;case 4:i.vertexAttrib4fv(j.location,me);break;default:i.vertexAttrib1fv(j.location,me)}}}}v()}function P(){R();for(const M in n){const U=n[M];for(const z in U){const k=U[z];for(const $ in k)h(k[$].object),delete k[$];delete U[z]}delete n[M]}}function T(M){if(n[M.id]===void 0)return;const U=n[M.id];for(const z in U){const k=U[z];for(const $ in k)h(k[$].object),delete k[$];delete U[z]}delete n[M.id]}function I(M){for(const U in n){const z=n[U];if(z[M.id]===void 0)continue;const k=z[M.id];for(const $ in k)h(k[$].object),delete k[$];delete z[M.id]}}function R(){y(),o=!0,s!==r&&(s=r,l(s.object))}function y(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:R,resetDefaultState:y,dispose:P,releaseStatesOfGeometry:T,releaseStatesOfProgram:I,initAttributes:g,enableAttribute:m,disableUnusedAttributes:v}}function Pf(i,e,t){let n;function r(l){n=l}function s(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,d){d!==0&&(i.drawArraysInstanced(n,l,h,d),t.update(h,n,d))}function a(l,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let p=0;for(let _=0;_<d;_++)p+=h[_];t.update(p,n,1)}function u(l,h,d,f){if(d===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let _=0;_<l.length;_++)o(l[_],h[_],f[_]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,d);let _=0;for(let g=0;g<d;g++)_+=h[g]*f[g];t.update(_,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=u}function If(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const I=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(I){return!(I!==fn&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){const R=I===gi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==wn&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==bn&&!R)}function u(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const h=u(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const d=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),c=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=_>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:u,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:_,maxTextureSize:g,maxCubemapSize:m,maxAttributes:c,maxVertexUniforms:v,maxVaryings:E,maxFragmentUniforms:S,vertexTextures:P,maxSamples:T}}function Lf(i){const e=this;let t=null,n=0,r=!1,s=!1;const o=new ci,a=new je,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const p=d.length!==0||f||n!==0||r;return r=f,n=d.length,p},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,f){t=h(d,f,0)},this.setState=function(d,f,p){const _=d.clippingPlanes,g=d.clipIntersection,m=d.clipShadows,c=i.get(d);if(!r||_===null||_.length===0||s&&!m)s?h(null):l();else{const v=s?0:n,E=v*4;let S=c.clippingState||null;u.value=S,S=h(_,f,E,p);for(let P=0;P!==E;++P)S[P]=t[P];c.clippingState=S,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}};function l(){u.value!==t&&(u.value=t,u.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,f,p,_){const g=d!==null?d.length:0;let m=null;if(g!==0){if(m=u.value,_!==!0||m===null){const c=p+g*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<c)&&(m=new Float32Array(c));for(let E=0,S=p;E!==g;++E,S+=4)o.copy(d[E]).applyMatrix4(v,a),o.normal.toArray(m,S),m[S+3]=o.constant}u.value=m,u.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}function Df(i){let e=new WeakMap;function t(o,a){return a===ho?o.mapping=Yi:a===fo&&(o.mapping=$i),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===ho||a===fo)if(e.has(o)){const u=e.get(o).texture;return t(u,o.mapping)}else{const u=o.image;if(u&&u.height>0){const l=new Pu(u.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",r),t(l.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const u=e.get(a);u!==void 0&&(e.delete(a),u.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}const Bi=4,Ya=[.125,.215,.35,.446,.526,.582],di=20,Xs=new jc,$a=new Ve;let qs=null,Ys=0,$s=0,Ks=!1;const li=(1+Math.sqrt(5))/2,Fi=1/li,Ka=[new q(-li,Fi,0),new q(li,Fi,0),new q(-Fi,0,li),new q(Fi,0,li),new q(0,li,-Fi),new q(0,li,Fi),new q(-1,1,-1),new q(1,1,-1),new q(-1,1,1),new q(1,1,1)],Uf=new q;class Wo{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){const{size:o=256,position:a=Uf}=s;qs=this._renderer.getRenderTarget(),Ys=this._renderer.getActiveCubeFace(),$s=this._renderer.getActiveMipmapLevel(),Ks=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const u=this._allocateTargets();return u.depthBuffer=!0,this._sceneToCubeUV(e,n,r,u,a),t>0&&this._blur(u,0,0,t),this._applyPMREM(u),this._cleanup(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ja(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Za(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(qs,Ys,$s),this._renderer.xr.enabled=Ks,e.scissorTest=!1,Vr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Yi||e.mapping===$i?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),qs=this._renderer.getRenderTarget(),Ys=this._renderer.getActiveCubeFace(),$s=this._renderer.getActiveMipmapLevel(),Ks=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Rt,minFilter:Rt,generateMipmaps:!1,type:gi,format:fn,colorSpace:_i,depthBuffer:!1},r=ja(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ja(e,t,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Nf(s)),this._blurMaterial=Ff(s,e,t)}return r}_compileMaterial(e){const t=new O(this._lodPlanes[0],e);this._renderer.compile(t,Xs)}_sceneToCubeUV(e,t,n,r,s){const u=new sn(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,p=d.toneMapping;d.getClearColor($a),d.toneMapping=$n,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(r),d.clearDepth(),d.setRenderTarget(null));const g=new Ct({name:"PMREM.Background",side:zt,depthWrite:!1,depthTest:!1}),m=new O(new Be,g);let c=!1;const v=e.background;v?v.isColor&&(g.color.copy(v),e.background=null,c=!0):(g.color.copy($a),c=!0);for(let E=0;E<6;E++){const S=E%3;S===0?(u.up.set(0,l[E],0),u.position.set(s.x,s.y,s.z),u.lookAt(s.x+h[E],s.y,s.z)):S===1?(u.up.set(0,0,l[E]),u.position.set(s.x,s.y,s.z),u.lookAt(s.x,s.y+h[E],s.z)):(u.up.set(0,l[E],0),u.position.set(s.x,s.y,s.z),u.lookAt(s.x,s.y,s.z+h[E]));const P=this._cubeSize;Vr(r,S*P,E>2?P:0,P,P),d.setRenderTarget(r),c&&d.render(m,u),d.render(e,u)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=p,d.autoClear=f,e.background=v}_textureToCubeUV(e,t){const n=this._renderer,r=e.mapping===Yi||e.mapping===$i;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ja()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Za());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new O(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const u=this._cubeSize;Vr(t,0,0,3*u,2*u),n.setRenderTarget(t),n.render(o,Xs)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Ka[(r-s-1)%Ka.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){const u=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new O(this._lodPlanes[r],l),f=l.uniforms,p=this._sizeLods[n]-1,_=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*di-1),g=s/_,m=isFinite(s)?1+Math.floor(h*g):di;m>di&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${di}`);const c=[];let v=0;for(let I=0;I<di;++I){const R=I/g,y=Math.exp(-R*R/2);c.push(y),I===0?v+=y:I<m&&(v+=2*y)}for(let I=0;I<c.length;I++)c[I]=c[I]/v;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=c,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:E}=this;f.dTheta.value=_,f.mipInt.value=E-n;const S=this._sizeLods[r],P=3*S*(r>E-Bi?r-E+Bi:0),T=4*(this._cubeSize-S);Vr(t,P,T,3*S,2*S),u.setRenderTarget(t),u.render(d,Xs)}}function Nf(i){const e=[],t=[],n=[];let r=i;const s=i-Bi+1+Ya.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);t.push(a);let u=1/a;o>i-Bi?u=Ya[o-i+Bi-1]:o===0&&(u=0),n.push(u);const l=1/(a-2),h=-l,d=1+l,f=[h,h,d,h,d,d,h,h,d,d,h,d],p=6,_=6,g=3,m=2,c=1,v=new Float32Array(g*_*p),E=new Float32Array(m*_*p),S=new Float32Array(c*_*p);for(let T=0;T<p;T++){const I=T%3*2/3-1,R=T>2?0:-1,y=[I,R,0,I+2/3,R,0,I+2/3,R+1,0,I,R,0,I+2/3,R+1,0,I,R+1,0];v.set(y,g*_*T),E.set(f,m*_*T);const M=[T,T,T,T,T,T];S.set(M,c*_*T)}const P=new kt;P.setAttribute("position",new gn(v,g)),P.setAttribute("uv",new gn(E,m)),P.setAttribute("faceIndex",new gn(S,c)),e.push(P),r>Bi&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function ja(i,e,t){const n=new pn(i,e,t);return n.texture.mapping=us,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Vr(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function Ff(i,e,t){const n=new Float32Array(di),r=new q(0,1,0);return new _n({name:"SphericalGaussianBlur",defines:{n:di,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:ua(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function Za(){return new _n({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ua(),fragmentShader:`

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
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function Ja(){return new _n({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ua(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function ua(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Of(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const u=a.mapping,l=u===ho||u===fo,h=u===Yi||u===$i;if(l||h){let d=e.get(a);const f=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Wo(i)),d=l?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{const p=a.image;return l&&p&&p.height>0||h&&p&&r(p)?(t===null&&(t=new Wo(i)),d=l?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",s),d.texture):null}}}return a}function r(a){let u=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&u++;return u===l}function s(a){const u=a.target;u.removeEventListener("dispose",s);const l=e.get(u);l!==void 0&&(e.delete(u),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Bf(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&gr("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function zf(i,e,t,n){const r={},s=new WeakMap;function o(d){const f=d.target;f.index!==null&&e.remove(f.index);for(const _ in f.attributes)e.remove(f.attributes[_]);f.removeEventListener("dispose",o),delete r[f.id];const p=s.get(f);p&&(e.remove(p),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(d,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,t.memory.geometries++),f}function u(d){const f=d.attributes;for(const p in f)e.update(f[p],i.ARRAY_BUFFER)}function l(d){const f=[],p=d.index,_=d.attributes.position;let g=0;if(p!==null){const v=p.array;g=p.version;for(let E=0,S=v.length;E<S;E+=3){const P=v[E+0],T=v[E+1],I=v[E+2];f.push(P,T,T,I,I,P)}}else if(_!==void 0){const v=_.array;g=_.version;for(let E=0,S=v.length/3-1;E<S;E+=3){const P=E+0,T=E+1,I=E+2;f.push(P,T,T,I,I,P)}}else return;const m=new(zc(f)?Wc:Vc)(f,1);m.version=g;const c=s.get(d);c&&e.remove(c),s.set(d,m)}function h(d){const f=s.get(d);if(f){const p=d.index;p!==null&&f.version<p.version&&l(d)}else l(d);return s.get(d)}return{get:a,update:u,getWireframeAttribute:h}}function kf(i,e,t){let n;function r(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function u(f,p){i.drawElements(n,p,s,f*o),t.update(p,n,1)}function l(f,p,_){_!==0&&(i.drawElementsInstanced(n,p,s,f*o,_),t.update(p,n,_))}function h(f,p,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,s,f,0,_);let m=0;for(let c=0;c<_;c++)m+=p[c];t.update(m,n,1)}function d(f,p,_,g){if(_===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let c=0;c<f.length;c++)l(f[c]/o,p[c],g[c]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,s,f,0,g,0,_);let c=0;for(let v=0;v<_;v++)c+=p[v]*g[v];t.update(c,n,1)}}this.setMode=r,this.setIndex=a,this.render=u,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Gf(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function Hf(i,e,t){const n=new WeakMap,r=new vt;function s(o,a,u){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==d){let M=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",M)};var p=M;f!==void 0&&f.texture.dispose();const _=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,c=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],E=a.morphAttributes.color||[];let S=0;_===!0&&(S=1),g===!0&&(S=2),m===!0&&(S=3);let P=a.attributes.position.count*S,T=1;P>e.maxTextureSize&&(T=Math.ceil(P/e.maxTextureSize),P=e.maxTextureSize);const I=new Float32Array(P*T*4*d),R=new kc(I,P,T,d);R.type=bn,R.needsUpdate=!0;const y=S*4;for(let U=0;U<d;U++){const z=c[U],k=v[U],$=E[U],B=P*T*4*U;for(let V=0;V<z.count;V++){const Z=V*y;_===!0&&(r.fromBufferAttribute(z,V),I[B+Z+0]=r.x,I[B+Z+1]=r.y,I[B+Z+2]=r.z,I[B+Z+3]=0),g===!0&&(r.fromBufferAttribute(k,V),I[B+Z+4]=r.x,I[B+Z+5]=r.y,I[B+Z+6]=r.z,I[B+Z+7]=0),m===!0&&(r.fromBufferAttribute($,V),I[B+Z+8]=r.x,I[B+Z+9]=r.y,I[B+Z+10]=r.z,I[B+Z+11]=$.itemSize===4?r.w:1)}}f={count:d,texture:R,size:new Ie(P,T)},n.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)u.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let _=0;for(let m=0;m<l.length;m++)_+=l[m];const g=a.morphTargetsRelative?1:1-_;u.getUniforms().setValue(i,"morphTargetBaseInfluence",g),u.getUniforms().setValue(i,"morphTargetInfluences",l)}u.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),u.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function Vf(i,e,t,n){let r=new WeakMap;function s(u){const l=n.render.frame,h=u.geometry,d=e.get(u,h);if(r.get(d)!==l&&(e.update(d),r.set(d,l)),u.isInstancedMesh&&(u.hasEventListener("dispose",a)===!1&&u.addEventListener("dispose",a),r.get(u)!==l&&(t.update(u.instanceMatrix,i.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,i.ARRAY_BUFFER),r.set(u,l))),u.isSkinnedMesh){const f=u.skeleton;r.get(f)!==l&&(f.update(),r.set(f,l))}return d}function o(){r=new WeakMap}function a(u){const l=u.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}const Jc=new Nt,Qa=new aa(1,1),Qc=new kc,el=new hu,tl=new qc,ec=[],tc=[],nc=new Float32Array(16),ic=new Float32Array(9),rc=new Float32Array(4);function Qi(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let s=ec[r];if(s===void 0&&(s=new Float32Array(r),ec[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function Et(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function wt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ps(i,e){let t=tc[e];t===void 0&&(t=new Int32Array(e),tc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Wf(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Xf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;i.uniform2fv(this.addr,e),wt(t,e)}}function qf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Et(t,e))return;i.uniform3fv(this.addr,e),wt(t,e)}}function Yf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;i.uniform4fv(this.addr,e),wt(t,e)}}function $f(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Et(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),wt(t,e)}else{if(Et(t,n))return;rc.set(n),i.uniformMatrix2fv(this.addr,!1,rc),wt(t,n)}}function Kf(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Et(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),wt(t,e)}else{if(Et(t,n))return;ic.set(n),i.uniformMatrix3fv(this.addr,!1,ic),wt(t,n)}}function jf(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Et(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),wt(t,e)}else{if(Et(t,n))return;nc.set(n),i.uniformMatrix4fv(this.addr,!1,nc),wt(t,n)}}function Zf(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Jf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;i.uniform2iv(this.addr,e),wt(t,e)}}function Qf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;i.uniform3iv(this.addr,e),wt(t,e)}}function ep(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;i.uniform4iv(this.addr,e),wt(t,e)}}function tp(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function np(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;i.uniform2uiv(this.addr,e),wt(t,e)}}function ip(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;i.uniform3uiv(this.addr,e),wt(t,e)}}function rp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;i.uniform4uiv(this.addr,e),wt(t,e)}}function sp(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Qa.compareFunction=Bc,s=Qa):s=Jc,t.setTexture2D(e||s,r)}function op(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||el,r)}function ap(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||tl,r)}function cp(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Qc,r)}function lp(i){switch(i){case 5126:return Wf;case 35664:return Xf;case 35665:return qf;case 35666:return Yf;case 35674:return $f;case 35675:return Kf;case 35676:return jf;case 5124:case 35670:return Zf;case 35667:case 35671:return Jf;case 35668:case 35672:return Qf;case 35669:case 35673:return ep;case 5125:return tp;case 36294:return np;case 36295:return ip;case 36296:return rp;case 35678:case 36198:case 36298:case 36306:case 35682:return sp;case 35679:case 36299:case 36307:return op;case 35680:case 36300:case 36308:case 36293:return ap;case 36289:case 36303:case 36311:case 36292:return cp}}function up(i,e){i.uniform1fv(this.addr,e)}function dp(i,e){const t=Qi(e,this.size,2);i.uniform2fv(this.addr,t)}function hp(i,e){const t=Qi(e,this.size,3);i.uniform3fv(this.addr,t)}function fp(i,e){const t=Qi(e,this.size,4);i.uniform4fv(this.addr,t)}function pp(i,e){const t=Qi(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function mp(i,e){const t=Qi(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function gp(i,e){const t=Qi(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function _p(i,e){i.uniform1iv(this.addr,e)}function vp(i,e){i.uniform2iv(this.addr,e)}function xp(i,e){i.uniform3iv(this.addr,e)}function Mp(i,e){i.uniform4iv(this.addr,e)}function yp(i,e){i.uniform1uiv(this.addr,e)}function Sp(i,e){i.uniform2uiv(this.addr,e)}function bp(i,e){i.uniform3uiv(this.addr,e)}function Ep(i,e){i.uniform4uiv(this.addr,e)}function wp(i,e,t){const n=this.cache,r=e.length,s=ps(t,r);Et(n,s)||(i.uniform1iv(this.addr,s),wt(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Jc,s[o])}function Tp(i,e,t){const n=this.cache,r=e.length,s=ps(t,r);Et(n,s)||(i.uniform1iv(this.addr,s),wt(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||el,s[o])}function Ap(i,e,t){const n=this.cache,r=e.length,s=ps(t,r);Et(n,s)||(i.uniform1iv(this.addr,s),wt(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||tl,s[o])}function Rp(i,e,t){const n=this.cache,r=e.length,s=ps(t,r);Et(n,s)||(i.uniform1iv(this.addr,s),wt(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Qc,s[o])}function Cp(i){switch(i){case 5126:return up;case 35664:return dp;case 35665:return hp;case 35666:return fp;case 35674:return pp;case 35675:return mp;case 35676:return gp;case 5124:case 35670:return _p;case 35667:case 35671:return vp;case 35668:case 35672:return xp;case 35669:case 35673:return Mp;case 5125:return yp;case 36294:return Sp;case 36295:return bp;case 36296:return Ep;case 35678:case 36198:case 36298:case 36306:case 35682:return wp;case 35679:case 36299:case 36307:return Tp;case 35680:case 36300:case 36308:case 36293:return Ap;case 36289:case 36303:case 36311:case 36292:return Rp}}class Pp{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=lp(t.type)}}class Ip{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Cp(t.type)}}class Lp{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],n)}}}const js=/(\w+)(\])?(\[|\.)?/g;function sc(i,e){i.seq.push(e),i.map[e.id]=e}function Dp(i,e,t){const n=i.name,r=n.length;for(js.lastIndex=0;;){const s=js.exec(n),o=js.lastIndex;let a=s[1];const u=s[2]==="]",l=s[3];if(u&&(a=a|0),l===void 0||l==="["&&o+2===r){sc(t,l===void 0?new Pp(a,i,e):new Ip(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new Lp(a),sc(t,d)),t=d}}}class Jr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);Dp(s,o,this)}}setValue(e,t,n,r){const s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],u=n[a.id];u.needsUpdate!==!1&&a.setValue(e,u.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&n.push(o)}return n}}function oc(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Up=37297;let Np=0;function Fp(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const ac=new je;function Op(i){it._getMatrix(ac,it.workingColorSpace,i);const e=`mat3( ${ac.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(i)){case ts:return[e,"LinearTransferOETF"];case ct:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function cc(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+Fp(i.getShaderSource(e),a)}else return s}function Bp(i,e){const t=Op(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function zp(i,e){let t;switch(e){case zl:t="Linear";break;case kl:t="Reinhard";break;case Gl:t="Cineon";break;case Hl:t="ACESFilmic";break;case Wl:t="AgX";break;case Xl:t="Neutral";break;case Vl:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Wr=new q;function kp(){it.getLuminanceCoefficients(Wr);const i=Wr.x.toFixed(4),e=Wr.y.toFixed(4),t=Wr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Gp(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ur).join(`
`)}function Hp(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Vp(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(e,r),o=s.name;let a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ur(i){return i!==""}function lc(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function uc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Wp=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xo(i){return i.replace(Wp,qp)}const Xp=new Map;function qp(i,e){let t=Ze[e];if(t===void 0){const n=Xp.get(e);if(n!==void 0)t=Ze[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Xo(t)}const Yp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dc(i){return i.replace(Yp,$p)}function $p(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function hc(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Kp(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Tc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ac?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Fn&&(e="SHADOWMAP_TYPE_VSM"),e}function jp(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Yi:case $i:e="ENVMAP_TYPE_CUBE";break;case us:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Zp(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case $i:e="ENVMAP_MODE_REFRACTION";break}return e}function Jp(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Rc:e="ENVMAP_BLENDING_MULTIPLY";break;case Ol:e="ENVMAP_BLENDING_MIX";break;case Bl:e="ENVMAP_BLENDING_ADD";break}return e}function Qp(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function em(i,e,t,n){const r=i.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const u=Kp(t),l=jp(t),h=Zp(t),d=Jp(t),f=Qp(t),p=Gp(t),_=Hp(s),g=r.createProgram();let m,c,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(ur).join(`
`),m.length>0&&(m+=`
`),c=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(ur).join(`
`),c.length>0&&(c+=`
`)):(m=[hc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ur).join(`
`),c=[hc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==$n?"#define TONE_MAPPING":"",t.toneMapping!==$n?Ze.tonemapping_pars_fragment:"",t.toneMapping!==$n?zp("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,Bp("linearToOutputTexel",t.outputColorSpace),kp(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ur).join(`
`)),o=Xo(o),o=lc(o,t),o=uc(o,t),a=Xo(a),a=lc(a,t),a=uc(a,t),o=dc(o),a=dc(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,c=["#define varying in",t.glslVersion===ba?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ba?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+c);const E=v+m+o,S=v+c+a,P=oc(r,r.VERTEX_SHADER,E),T=oc(r,r.FRAGMENT_SHADER,S);r.attachShader(g,P),r.attachShader(g,T),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function I(U){if(i.debug.checkShaderErrors){const z=r.getProgramInfoLog(g)||"",k=r.getShaderInfoLog(P)||"",$=r.getShaderInfoLog(T)||"",B=z.trim(),V=k.trim(),Z=$.trim();let j=!0,se=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,g,P,T);else{const me=cc(r,P,"vertex"),be=cc(r,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+B+`
`+me+`
`+be)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(V===""||Z==="")&&(se=!1);se&&(U.diagnostics={runnable:j,programLog:B,vertexShader:{log:V,prefix:m},fragmentShader:{log:Z,prefix:c}})}r.deleteShader(P),r.deleteShader(T),R=new Jr(r,g),y=Vp(r,g)}let R;this.getUniforms=function(){return R===void 0&&I(this),R};let y;this.getAttributes=function(){return y===void 0&&I(this),y};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=r.getProgramParameter(g,Up)),M},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Np++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=P,this.fragmentShader=T,this}let tm=0;class nm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new im(e),t.set(e,n)),n}}class im{constructor(e){this.id=tm++,this.code=e,this.usedTimes=0}}function rm(i,e,t,n,r,s,o){const a=new Gc,u=new nm,l=new Set,h=[],d=r.logarithmicDepthBuffer,f=r.vertexTextures;let p=r.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(y){return l.add(y),y===0?"uv":`uv${y}`}function m(y,M,U,z,k){const $=z.fog,B=k.geometry,V=y.isMeshStandardMaterial?z.environment:null,Z=(y.isMeshStandardMaterial?t:e).get(y.envMap||V),j=Z&&Z.mapping===us?Z.image.height:null,se=_[y.type];y.precision!==null&&(p=r.getMaxPrecision(y.precision),p!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",p,"instead."));const me=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,be=me!==void 0?me.length:0;let Ge=0;B.morphAttributes.position!==void 0&&(Ge=1),B.morphAttributes.normal!==void 0&&(Ge=2),B.morphAttributes.color!==void 0&&(Ge=3);let Je,A,Y,x;if(se){const st=Mn[se];Je=st.vertexShader,A=st.fragmentShader}else Je=y.vertexShader,A=y.fragmentShader,u.update(y),Y=u.getVertexShaderID(y),x=u.getFragmentShaderID(y);const L=i.getRenderTarget(),N=i.state.buffers.depth.getReversed(),F=k.isInstancedMesh===!0,H=k.isBatchedMesh===!0,J=!!y.map,ve=!!y.matcap,C=!!Z,Le=!!y.aoMap,oe=!!y.lightMap,ne=!!y.bumpMap,ae=!!y.normalMap,we=!!y.displacementMap,fe=!!y.emissiveMap,Ce=!!y.metalnessMap,Tt=!!y.roughnessMap,xt=y.anisotropy>0,D=y.clearcoat>0,b=y.dispersion>0,K=y.iridescence>0,ie=y.sheen>0,ce=y.transmission>0,te=xt&&!!y.anisotropyMap,Oe=D&&!!y.clearcoatMap,pe=D&&!!y.clearcoatNormalMap,Ue=D&&!!y.clearcoatRoughnessMap,Ne=K&&!!y.iridescenceMap,de=K&&!!y.iridescenceThicknessMap,Se=ie&&!!y.sheenColorMap,We=ie&&!!y.sheenRoughnessMap,Fe=!!y.specularMap,xe=!!y.specularColorMap,Ke=!!y.specularIntensityMap,G=ce&&!!y.transmissionMap,he=ce&&!!y.thicknessMap,ge=!!y.gradientMap,Re=!!y.alphaMap,le=y.alphaTest>0,re=!!y.alphaHash,De=!!y.extensions;let $e=$n;y.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&($e=i.toneMapping);const dt={shaderID:se,shaderType:y.type,shaderName:y.name,vertexShader:Je,fragmentShader:A,defines:y.defines,customVertexShaderID:Y,customFragmentShaderID:x,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:p,batching:H,batchingColor:H&&k._colorsTexture!==null,instancing:F,instancingColor:F&&k.instanceColor!==null,instancingMorph:F&&k.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:L===null?i.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:_i,alphaToCoverage:!!y.alphaToCoverage,map:J,matcap:ve,envMap:C,envMapMode:C&&Z.mapping,envMapCubeUVHeight:j,aoMap:Le,lightMap:oe,bumpMap:ne,normalMap:ae,displacementMap:f&&we,emissiveMap:fe,normalMapObjectSpace:ae&&y.normalMapType===Kl,normalMapTangentSpace:ae&&y.normalMapType===Oc,metalnessMap:Ce,roughnessMap:Tt,anisotropy:xt,anisotropyMap:te,clearcoat:D,clearcoatMap:Oe,clearcoatNormalMap:pe,clearcoatRoughnessMap:Ue,dispersion:b,iridescence:K,iridescenceMap:Ne,iridescenceThicknessMap:de,sheen:ie,sheenColorMap:Se,sheenRoughnessMap:We,specularMap:Fe,specularColorMap:xe,specularIntensityMap:Ke,transmission:ce,transmissionMap:G,thicknessMap:he,gradientMap:ge,opaque:y.transparent===!1&&y.blending===Hi&&y.alphaToCoverage===!1,alphaMap:Re,alphaTest:le,alphaHash:re,combine:y.combine,mapUv:J&&g(y.map.channel),aoMapUv:Le&&g(y.aoMap.channel),lightMapUv:oe&&g(y.lightMap.channel),bumpMapUv:ne&&g(y.bumpMap.channel),normalMapUv:ae&&g(y.normalMap.channel),displacementMapUv:we&&g(y.displacementMap.channel),emissiveMapUv:fe&&g(y.emissiveMap.channel),metalnessMapUv:Ce&&g(y.metalnessMap.channel),roughnessMapUv:Tt&&g(y.roughnessMap.channel),anisotropyMapUv:te&&g(y.anisotropyMap.channel),clearcoatMapUv:Oe&&g(y.clearcoatMap.channel),clearcoatNormalMapUv:pe&&g(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ue&&g(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Ne&&g(y.iridescenceMap.channel),iridescenceThicknessMapUv:de&&g(y.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&g(y.sheenColorMap.channel),sheenRoughnessMapUv:We&&g(y.sheenRoughnessMap.channel),specularMapUv:Fe&&g(y.specularMap.channel),specularColorMapUv:xe&&g(y.specularColorMap.channel),specularIntensityMapUv:Ke&&g(y.specularIntensityMap.channel),transmissionMapUv:G&&g(y.transmissionMap.channel),thicknessMapUv:he&&g(y.thicknessMap.channel),alphaMapUv:Re&&g(y.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(ae||xt),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!B.attributes.uv&&(J||Re),fog:!!$,useFog:y.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:N,skinning:k.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:be,morphTextureStride:Ge,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:$e,decodeVideoTexture:J&&y.map.isVideoTexture===!0&&it.getTransfer(y.map.colorSpace)===ct,decodeVideoTextureEmissive:fe&&y.emissiveMap.isVideoTexture===!0&&it.getTransfer(y.emissiveMap.colorSpace)===ct,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===on,flipSided:y.side===zt,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:De&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(De&&y.extensions.multiDraw===!0||H)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return dt.vertexUv1s=l.has(1),dt.vertexUv2s=l.has(2),dt.vertexUv3s=l.has(3),l.clear(),dt}function c(y){const M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(const U in y.defines)M.push(U),M.push(y.defines[U]);return y.isRawShaderMaterial===!1&&(v(M,y),E(M,y),M.push(i.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function v(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapCubeUVHeight),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.morphAttributeCount),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function E(y,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),y.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),y.push(a.mask)}function S(y){const M=_[y.type];let U;if(M){const z=Mn[M];U=Tu.clone(z.uniforms)}else U=y.uniforms;return U}function P(y,M){let U;for(let z=0,k=h.length;z<k;z++){const $=h[z];if($.cacheKey===M){U=$,++U.usedTimes;break}}return U===void 0&&(U=new em(i,M,y,s),h.push(U)),U}function T(y){if(--y.usedTimes===0){const M=h.indexOf(y);h[M]=h[h.length-1],h.pop(),y.destroy()}}function I(y){u.remove(y)}function R(){u.dispose()}return{getParameters:m,getProgramCacheKey:c,getUniforms:S,acquireProgram:P,releaseProgram:T,releaseShaderCache:I,programs:h,dispose:R}}function sm(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,u){i.get(o)[a]=u}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function om(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function fc(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function pc(){const i=[];let e=0;const t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(d,f,p,_,g,m){let c=i[e];return c===void 0?(c={id:d.id,object:d,geometry:f,material:p,groupOrder:_,renderOrder:d.renderOrder,z:g,group:m},i[e]=c):(c.id=d.id,c.object=d,c.geometry=f,c.material=p,c.groupOrder=_,c.renderOrder=d.renderOrder,c.z=g,c.group=m),e++,c}function a(d,f,p,_,g,m){const c=o(d,f,p,_,g,m);p.transmission>0?n.push(c):p.transparent===!0?r.push(c):t.push(c)}function u(d,f,p,_,g,m){const c=o(d,f,p,_,g,m);p.transmission>0?n.unshift(c):p.transparent===!0?r.unshift(c):t.unshift(c)}function l(d,f){t.length>1&&t.sort(d||om),n.length>1&&n.sort(f||fc),r.length>1&&r.sort(f||fc)}function h(){for(let d=e,f=i.length;d<f;d++){const p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:u,finish:h,sort:l}}function am(){let i=new WeakMap;function e(n,r){const s=i.get(n);let o;return s===void 0?(o=new pc,i.set(n,[o])):r>=s.length?(o=new pc,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function cm(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new q,color:new Ve};break;case"SpotLight":t={position:new q,direction:new q,color:new Ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new q,color:new Ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new q,skyColor:new Ve,groundColor:new Ve};break;case"RectAreaLight":t={color:new Ve,position:new q,halfWidth:new q,halfHeight:new q};break}return i[e.id]=t,t}}}function lm(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let um=0;function dm(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function hm(i){const e=new cm,t=lm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new q);const r=new q,s=new ft,o=new ft;function a(l){let h=0,d=0,f=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let p=0,_=0,g=0,m=0,c=0,v=0,E=0,S=0,P=0,T=0,I=0;l.sort(dm);for(let y=0,M=l.length;y<M;y++){const U=l[y],z=U.color,k=U.intensity,$=U.distance,B=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)h+=z.r*k,d+=z.g*k,f+=z.b*k;else if(U.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(U.sh.coefficients[V],k);I++}else if(U.isDirectionalLight){const V=e.get(U);if(V.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const Z=U.shadow,j=t.get(U);j.shadowIntensity=Z.intensity,j.shadowBias=Z.bias,j.shadowNormalBias=Z.normalBias,j.shadowRadius=Z.radius,j.shadowMapSize=Z.mapSize,n.directionalShadow[p]=j,n.directionalShadowMap[p]=B,n.directionalShadowMatrix[p]=U.shadow.matrix,v++}n.directional[p]=V,p++}else if(U.isSpotLight){const V=e.get(U);V.position.setFromMatrixPosition(U.matrixWorld),V.color.copy(z).multiplyScalar(k),V.distance=$,V.coneCos=Math.cos(U.angle),V.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),V.decay=U.decay,n.spot[g]=V;const Z=U.shadow;if(U.map&&(n.spotLightMap[P]=U.map,P++,Z.updateMatrices(U),U.castShadow&&T++),n.spotLightMatrix[g]=Z.matrix,U.castShadow){const j=t.get(U);j.shadowIntensity=Z.intensity,j.shadowBias=Z.bias,j.shadowNormalBias=Z.normalBias,j.shadowRadius=Z.radius,j.shadowMapSize=Z.mapSize,n.spotShadow[g]=j,n.spotShadowMap[g]=B,S++}g++}else if(U.isRectAreaLight){const V=e.get(U);V.color.copy(z).multiplyScalar(k),V.halfWidth.set(U.width*.5,0,0),V.halfHeight.set(0,U.height*.5,0),n.rectArea[m]=V,m++}else if(U.isPointLight){const V=e.get(U);if(V.color.copy(U.color).multiplyScalar(U.intensity),V.distance=U.distance,V.decay=U.decay,U.castShadow){const Z=U.shadow,j=t.get(U);j.shadowIntensity=Z.intensity,j.shadowBias=Z.bias,j.shadowNormalBias=Z.normalBias,j.shadowRadius=Z.radius,j.shadowMapSize=Z.mapSize,j.shadowCameraNear=Z.camera.near,j.shadowCameraFar=Z.camera.far,n.pointShadow[_]=j,n.pointShadowMap[_]=B,n.pointShadowMatrix[_]=U.shadow.matrix,E++}n.point[_]=V,_++}else if(U.isHemisphereLight){const V=e.get(U);V.skyColor.copy(U.color).multiplyScalar(k),V.groundColor.copy(U.groundColor).multiplyScalar(k),n.hemi[c]=V,c++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_e.LTC_FLOAT_1,n.rectAreaLTC2=_e.LTC_FLOAT_2):(n.rectAreaLTC1=_e.LTC_HALF_1,n.rectAreaLTC2=_e.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;const R=n.hash;(R.directionalLength!==p||R.pointLength!==_||R.spotLength!==g||R.rectAreaLength!==m||R.hemiLength!==c||R.numDirectionalShadows!==v||R.numPointShadows!==E||R.numSpotShadows!==S||R.numSpotMaps!==P||R.numLightProbes!==I)&&(n.directional.length=p,n.spot.length=g,n.rectArea.length=m,n.point.length=_,n.hemi.length=c,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=E,n.pointShadowMap.length=E,n.spotShadow.length=S,n.spotShadowMap.length=S,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=E,n.spotLightMatrix.length=S+P-T,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=I,R.directionalLength=p,R.pointLength=_,R.spotLength=g,R.rectAreaLength=m,R.hemiLength=c,R.numDirectionalShadows=v,R.numPointShadows=E,R.numSpotShadows=S,R.numSpotMaps=P,R.numLightProbes=I,n.version=um++)}function u(l,h){let d=0,f=0,p=0,_=0,g=0;const m=h.matrixWorldInverse;for(let c=0,v=l.length;c<v;c++){const E=l[c];if(E.isDirectionalLight){const S=n.directional[d];S.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(m),d++}else if(E.isSpotLight){const S=n.spot[p];S.position.setFromMatrixPosition(E.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(m),p++}else if(E.isRectAreaLight){const S=n.rectArea[_];S.position.setFromMatrixPosition(E.matrixWorld),S.position.applyMatrix4(m),o.identity(),s.copy(E.matrixWorld),s.premultiply(m),o.extractRotation(s),S.halfWidth.set(E.width*.5,0,0),S.halfHeight.set(0,E.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),_++}else if(E.isPointLight){const S=n.point[f];S.position.setFromMatrixPosition(E.matrixWorld),S.position.applyMatrix4(m),f++}else if(E.isHemisphereLight){const S=n.hemi[g];S.direction.setFromMatrixPosition(E.matrixWorld),S.direction.transformDirection(m),g++}}}return{setup:a,setupView:u,state:n}}function mc(i){const e=new hm(i),t=[],n=[];function r(h){l.camera=h,t.length=0,n.length=0}function s(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function u(h){e.setupView(t,h)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:u,pushLight:s,pushShadow:o}}function fm(i){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new mc(i),e.set(r,[a])):s>=o.length?(a=new mc(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const pm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mm=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function gm(i,e,t){let n=new oa;const r=new Ie,s=new Ie,o=new vt,a=new zu({depthPacking:$l}),u=new ku,l={},h=t.maxTextureSize,d={[Zn]:zt,[zt]:Zn,[on]:on},f=new _n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ie},radius:{value:4}},vertexShader:pm,fragmentShader:mm}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const _=new kt;_.setAttribute("position",new gn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new O(_,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Tc;let c=this.type;this.render=function(T,I,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const y=i.getRenderTarget(),M=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),z=i.state;z.setBlending(Yn),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const k=c!==Fn&&this.type===Fn,$=c===Fn&&this.type!==Fn;for(let B=0,V=T.length;B<V;B++){const Z=T[B],j=Z.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;r.copy(j.mapSize);const se=j.getFrameExtents();if(r.multiply(se),s.copy(j.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/se.x),r.x=s.x*se.x,j.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/se.y),r.y=s.y*se.y,j.mapSize.y=s.y)),j.map===null||k===!0||$===!0){const be=this.type!==Fn?{minFilter:en,magFilter:en}:{};j.map!==null&&j.map.dispose(),j.map=new pn(r.x,r.y,be),j.map.texture.name=Z.name+".shadowMap",j.camera.updateProjectionMatrix()}i.setRenderTarget(j.map),i.clear();const me=j.getViewportCount();for(let be=0;be<me;be++){const Ge=j.getViewport(be);o.set(s.x*Ge.x,s.y*Ge.y,s.x*Ge.z,s.y*Ge.w),z.viewport(o),j.updateMatrices(Z,be),n=j.getFrustum(),S(I,R,j.camera,Z,this.type)}j.isPointLightShadow!==!0&&this.type===Fn&&v(j,R),j.needsUpdate=!1}c=this.type,m.needsUpdate=!1,i.setRenderTarget(y,M,U)};function v(T,I){const R=e.update(g);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new pn(r.x,r.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(I,null,R,f,g,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(I,null,R,p,g,null)}function E(T,I,R,y){let M=null;const U=R.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(U!==void 0)M=U;else if(M=R.isPointLight===!0?u:a,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){const z=M.uuid,k=I.uuid;let $=l[z];$===void 0&&($={},l[z]=$);let B=$[k];B===void 0&&(B=M.clone(),$[k]=B,I.addEventListener("dispose",P)),M=B}if(M.visible=I.visible,M.wireframe=I.wireframe,y===Fn?M.side=I.shadowSide!==null?I.shadowSide:I.side:M.side=I.shadowSide!==null?I.shadowSide:d[I.side],M.alphaMap=I.alphaMap,M.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,M.map=I.map,M.clipShadows=I.clipShadows,M.clippingPlanes=I.clippingPlanes,M.clipIntersection=I.clipIntersection,M.displacementMap=I.displacementMap,M.displacementScale=I.displacementScale,M.displacementBias=I.displacementBias,M.wireframeLinewidth=I.wireframeLinewidth,M.linewidth=I.linewidth,R.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const z=i.properties.get(M);z.light=R}return M}function S(T,I,R,y,M){if(T.visible===!1)return;if(T.layers.test(I.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===Fn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,T.matrixWorld);const k=e.update(T),$=T.material;if(Array.isArray($)){const B=k.groups;for(let V=0,Z=B.length;V<Z;V++){const j=B[V],se=$[j.materialIndex];if(se&&se.visible){const me=E(T,se,y,M);T.onBeforeShadow(i,T,I,R,k,me,j),i.renderBufferDirect(R,null,k,me,T,j),T.onAfterShadow(i,T,I,R,k,me,j)}}}else if($.visible){const B=E(T,$,y,M);T.onBeforeShadow(i,T,I,R,k,B,null),i.renderBufferDirect(R,null,k,B,T,null),T.onAfterShadow(i,T,I,R,k,B,null)}}const z=T.children;for(let k=0,$=z.length;k<$;k++)S(z[k],I,R,y,M)}function P(T){T.target.removeEventListener("dispose",P);for(const R in l){const y=l[R],M=T.target.uuid;M in y&&(y[M].dispose(),delete y[M])}}}const _m={[ro]:so,[oo]:lo,[ao]:uo,[qi]:co,[so]:ro,[lo]:oo,[uo]:ao,[co]:qi};function vm(i,e){function t(){let G=!1;const he=new vt;let ge=null;const Re=new vt(0,0,0,0);return{setMask:function(le){ge!==le&&!G&&(i.colorMask(le,le,le,le),ge=le)},setLocked:function(le){G=le},setClear:function(le,re,De,$e,dt){dt===!0&&(le*=$e,re*=$e,De*=$e),he.set(le,re,De,$e),Re.equals(he)===!1&&(i.clearColor(le,re,De,$e),Re.copy(he))},reset:function(){G=!1,ge=null,Re.set(-1,0,0,0)}}}function n(){let G=!1,he=!1,ge=null,Re=null,le=null;return{setReversed:function(re){if(he!==re){const De=e.get("EXT_clip_control");re?De.clipControlEXT(De.LOWER_LEFT_EXT,De.ZERO_TO_ONE_EXT):De.clipControlEXT(De.LOWER_LEFT_EXT,De.NEGATIVE_ONE_TO_ONE_EXT),he=re;const $e=le;le=null,this.setClear($e)}},getReversed:function(){return he},setTest:function(re){re?L(i.DEPTH_TEST):N(i.DEPTH_TEST)},setMask:function(re){ge!==re&&!G&&(i.depthMask(re),ge=re)},setFunc:function(re){if(he&&(re=_m[re]),Re!==re){switch(re){case ro:i.depthFunc(i.NEVER);break;case so:i.depthFunc(i.ALWAYS);break;case oo:i.depthFunc(i.LESS);break;case qi:i.depthFunc(i.LEQUAL);break;case ao:i.depthFunc(i.EQUAL);break;case co:i.depthFunc(i.GEQUAL);break;case lo:i.depthFunc(i.GREATER);break;case uo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Re=re}},setLocked:function(re){G=re},setClear:function(re){le!==re&&(he&&(re=1-re),i.clearDepth(re),le=re)},reset:function(){G=!1,ge=null,Re=null,le=null,he=!1}}}function r(){let G=!1,he=null,ge=null,Re=null,le=null,re=null,De=null,$e=null,dt=null;return{setTest:function(st){G||(st?L(i.STENCIL_TEST):N(i.STENCIL_TEST))},setMask:function(st){he!==st&&!G&&(i.stencilMask(st),he=st)},setFunc:function(st,Rn,vn){(ge!==st||Re!==Rn||le!==vn)&&(i.stencilFunc(st,Rn,vn),ge=st,Re=Rn,le=vn)},setOp:function(st,Rn,vn){(re!==st||De!==Rn||$e!==vn)&&(i.stencilOp(st,Rn,vn),re=st,De=Rn,$e=vn)},setLocked:function(st){G=st},setClear:function(st){dt!==st&&(i.clearStencil(st),dt=st)},reset:function(){G=!1,he=null,ge=null,Re=null,le=null,re=null,De=null,$e=null,dt=null}}}const s=new t,o=new n,a=new r,u=new WeakMap,l=new WeakMap;let h={},d={},f=new WeakMap,p=[],_=null,g=!1,m=null,c=null,v=null,E=null,S=null,P=null,T=null,I=new Ve(0,0,0),R=0,y=!1,M=null,U=null,z=null,k=null,$=null;const B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,Z=0;const j=i.getParameter(i.VERSION);j.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(j)[1]),V=Z>=1):j.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),V=Z>=2);let se=null,me={};const be=i.getParameter(i.SCISSOR_BOX),Ge=i.getParameter(i.VIEWPORT),Je=new vt().fromArray(be),A=new vt().fromArray(Ge);function Y(G,he,ge,Re){const le=new Uint8Array(4),re=i.createTexture();i.bindTexture(G,re),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let De=0;De<ge;De++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(he,0,i.RGBA,1,1,Re,0,i.RGBA,i.UNSIGNED_BYTE,le):i.texImage2D(he+De,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,le);return re}const x={};x[i.TEXTURE_2D]=Y(i.TEXTURE_2D,i.TEXTURE_2D,1),x[i.TEXTURE_CUBE_MAP]=Y(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),x[i.TEXTURE_2D_ARRAY]=Y(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),x[i.TEXTURE_3D]=Y(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),L(i.DEPTH_TEST),o.setFunc(qi),ne(!1),ae(va),L(i.CULL_FACE),Le(Yn);function L(G){h[G]!==!0&&(i.enable(G),h[G]=!0)}function N(G){h[G]!==!1&&(i.disable(G),h[G]=!1)}function F(G,he){return d[G]!==he?(i.bindFramebuffer(G,he),d[G]=he,G===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=he),G===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=he),!0):!1}function H(G,he){let ge=p,Re=!1;if(G){ge=f.get(he),ge===void 0&&(ge=[],f.set(he,ge));const le=G.textures;if(ge.length!==le.length||ge[0]!==i.COLOR_ATTACHMENT0){for(let re=0,De=le.length;re<De;re++)ge[re]=i.COLOR_ATTACHMENT0+re;ge.length=le.length,Re=!0}}else ge[0]!==i.BACK&&(ge[0]=i.BACK,Re=!0);Re&&i.drawBuffers(ge)}function J(G){return _!==G?(i.useProgram(G),_=G,!0):!1}const ve={[ui]:i.FUNC_ADD,[Ml]:i.FUNC_SUBTRACT,[yl]:i.FUNC_REVERSE_SUBTRACT};ve[Sl]=i.MIN,ve[bl]=i.MAX;const C={[El]:i.ZERO,[wl]:i.ONE,[Tl]:i.SRC_COLOR,[no]:i.SRC_ALPHA,[Ll]:i.SRC_ALPHA_SATURATE,[Pl]:i.DST_COLOR,[Rl]:i.DST_ALPHA,[Al]:i.ONE_MINUS_SRC_COLOR,[io]:i.ONE_MINUS_SRC_ALPHA,[Il]:i.ONE_MINUS_DST_COLOR,[Cl]:i.ONE_MINUS_DST_ALPHA,[Dl]:i.CONSTANT_COLOR,[Ul]:i.ONE_MINUS_CONSTANT_COLOR,[Nl]:i.CONSTANT_ALPHA,[Fl]:i.ONE_MINUS_CONSTANT_ALPHA};function Le(G,he,ge,Re,le,re,De,$e,dt,st){if(G===Yn){g===!0&&(N(i.BLEND),g=!1);return}if(g===!1&&(L(i.BLEND),g=!0),G!==xl){if(G!==m||st!==y){if((c!==ui||S!==ui)&&(i.blendEquation(i.FUNC_ADD),c=ui,S=ui),st)switch(G){case Hi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case to:i.blendFunc(i.ONE,i.ONE);break;case xa:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ma:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Hi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case to:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case xa:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ma:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}v=null,E=null,P=null,T=null,I.set(0,0,0),R=0,m=G,y=st}return}le=le||he,re=re||ge,De=De||Re,(he!==c||le!==S)&&(i.blendEquationSeparate(ve[he],ve[le]),c=he,S=le),(ge!==v||Re!==E||re!==P||De!==T)&&(i.blendFuncSeparate(C[ge],C[Re],C[re],C[De]),v=ge,E=Re,P=re,T=De),($e.equals(I)===!1||dt!==R)&&(i.blendColor($e.r,$e.g,$e.b,dt),I.copy($e),R=dt),m=G,y=!1}function oe(G,he){G.side===on?N(i.CULL_FACE):L(i.CULL_FACE);let ge=G.side===zt;he&&(ge=!ge),ne(ge),G.blending===Hi&&G.transparent===!1?Le(Yn):Le(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),s.setMask(G.colorWrite);const Re=G.stencilWrite;a.setTest(Re),Re&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),fe(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?L(i.SAMPLE_ALPHA_TO_COVERAGE):N(i.SAMPLE_ALPHA_TO_COVERAGE)}function ne(G){M!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),M=G)}function ae(G){G!==_l?(L(i.CULL_FACE),G!==U&&(G===va?i.cullFace(i.BACK):G===vl?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):N(i.CULL_FACE),U=G}function we(G){G!==z&&(V&&i.lineWidth(G),z=G)}function fe(G,he,ge){G?(L(i.POLYGON_OFFSET_FILL),(k!==he||$!==ge)&&(i.polygonOffset(he,ge),k=he,$=ge)):N(i.POLYGON_OFFSET_FILL)}function Ce(G){G?L(i.SCISSOR_TEST):N(i.SCISSOR_TEST)}function Tt(G){G===void 0&&(G=i.TEXTURE0+B-1),se!==G&&(i.activeTexture(G),se=G)}function xt(G,he,ge){ge===void 0&&(se===null?ge=i.TEXTURE0+B-1:ge=se);let Re=me[ge];Re===void 0&&(Re={type:void 0,texture:void 0},me[ge]=Re),(Re.type!==G||Re.texture!==he)&&(se!==ge&&(i.activeTexture(ge),se=ge),i.bindTexture(G,he||x[G]),Re.type=G,Re.texture=he)}function D(){const G=me[se];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function b(){try{i.compressedTexImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function K(){try{i.compressedTexImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ie(){try{i.texSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ce(){try{i.texSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function te(){try{i.compressedTexSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Oe(){try{i.compressedTexSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function pe(){try{i.texStorage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ue(){try{i.texStorage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ne(){try{i.texImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function de(){try{i.texImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Se(G){Je.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),Je.copy(G))}function We(G){A.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),A.copy(G))}function Fe(G,he){let ge=l.get(he);ge===void 0&&(ge=new WeakMap,l.set(he,ge));let Re=ge.get(G);Re===void 0&&(Re=i.getUniformBlockIndex(he,G.name),ge.set(G,Re))}function xe(G,he){const Re=l.get(he).get(G);u.get(he)!==Re&&(i.uniformBlockBinding(he,Re,G.__bindingPointIndex),u.set(he,Re))}function Ke(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},se=null,me={},d={},f=new WeakMap,p=[],_=null,g=!1,m=null,c=null,v=null,E=null,S=null,P=null,T=null,I=new Ve(0,0,0),R=0,y=!1,M=null,U=null,z=null,k=null,$=null,Je.set(0,0,i.canvas.width,i.canvas.height),A.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:L,disable:N,bindFramebuffer:F,drawBuffers:H,useProgram:J,setBlending:Le,setMaterial:oe,setFlipSided:ne,setCullFace:ae,setLineWidth:we,setPolygonOffset:fe,setScissorTest:Ce,activeTexture:Tt,bindTexture:xt,unbindTexture:D,compressedTexImage2D:b,compressedTexImage3D:K,texImage2D:Ne,texImage3D:de,updateUBOMapping:Fe,uniformBlockBinding:xe,texStorage2D:pe,texStorage3D:Ue,texSubImage2D:ie,texSubImage3D:ce,compressedTexSubImage2D:te,compressedTexSubImage3D:Oe,scissor:Se,viewport:We,reset:Ke}}function xm(i,e,t,n,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ie,h=new WeakMap;let d;const f=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(D,b){return p?new OffscreenCanvas(D,b):is("canvas")}function g(D,b,K){let ie=1;const ce=xt(D);if((ce.width>K||ce.height>K)&&(ie=K/Math.max(ce.width,ce.height)),ie<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const te=Math.floor(ie*ce.width),Oe=Math.floor(ie*ce.height);d===void 0&&(d=_(te,Oe));const pe=b?_(te,Oe):d;return pe.width=te,pe.height=Oe,pe.getContext("2d").drawImage(D,0,0,te,Oe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+te+"x"+Oe+")."),pe}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),D;return D}function m(D){return D.generateMipmaps}function c(D){i.generateMipmap(D)}function v(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(D,b,K,ie,ce=!1){if(D!==null){if(i[D]!==void 0)return i[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let te=b;if(b===i.RED&&(K===i.FLOAT&&(te=i.R32F),K===i.HALF_FLOAT&&(te=i.R16F),K===i.UNSIGNED_BYTE&&(te=i.R8)),b===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(te=i.R8UI),K===i.UNSIGNED_SHORT&&(te=i.R16UI),K===i.UNSIGNED_INT&&(te=i.R32UI),K===i.BYTE&&(te=i.R8I),K===i.SHORT&&(te=i.R16I),K===i.INT&&(te=i.R32I)),b===i.RG&&(K===i.FLOAT&&(te=i.RG32F),K===i.HALF_FLOAT&&(te=i.RG16F),K===i.UNSIGNED_BYTE&&(te=i.RG8)),b===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(te=i.RG8UI),K===i.UNSIGNED_SHORT&&(te=i.RG16UI),K===i.UNSIGNED_INT&&(te=i.RG32UI),K===i.BYTE&&(te=i.RG8I),K===i.SHORT&&(te=i.RG16I),K===i.INT&&(te=i.RG32I)),b===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(te=i.RGB8UI),K===i.UNSIGNED_SHORT&&(te=i.RGB16UI),K===i.UNSIGNED_INT&&(te=i.RGB32UI),K===i.BYTE&&(te=i.RGB8I),K===i.SHORT&&(te=i.RGB16I),K===i.INT&&(te=i.RGB32I)),b===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(te=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(te=i.RGBA16UI),K===i.UNSIGNED_INT&&(te=i.RGBA32UI),K===i.BYTE&&(te=i.RGBA8I),K===i.SHORT&&(te=i.RGBA16I),K===i.INT&&(te=i.RGBA32I)),b===i.RGB&&(K===i.UNSIGNED_INT_5_9_9_9_REV&&(te=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(te=i.R11F_G11F_B10F)),b===i.RGBA){const Oe=ce?ts:it.getTransfer(ie);K===i.FLOAT&&(te=i.RGBA32F),K===i.HALF_FLOAT&&(te=i.RGBA16F),K===i.UNSIGNED_BYTE&&(te=Oe===ct?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT_4_4_4_4&&(te=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(te=i.RGB5_A1)}return(te===i.R16F||te===i.R32F||te===i.RG16F||te===i.RG32F||te===i.RGBA16F||te===i.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function S(D,b){let K;return D?b===null||b===Jn||b===fr?K=i.DEPTH24_STENCIL8:b===bn?K=i.DEPTH32F_STENCIL8:b===hr&&(K=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Jn||b===fr?K=i.DEPTH_COMPONENT24:b===bn?K=i.DEPTH_COMPONENT32F:b===hr&&(K=i.DEPTH_COMPONENT16),K}function P(D,b){return m(D)===!0||D.isFramebufferTexture&&D.minFilter!==en&&D.minFilter!==Rt?Math.log2(Math.max(b.width,b.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?b.mipmaps.length:1}function T(D){const b=D.target;b.removeEventListener("dispose",T),R(b),b.isVideoTexture&&h.delete(b)}function I(D){const b=D.target;b.removeEventListener("dispose",I),M(b)}function R(D){const b=n.get(D);if(b.__webglInit===void 0)return;const K=D.source,ie=f.get(K);if(ie){const ce=ie[b.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&y(D),Object.keys(ie).length===0&&f.delete(K)}n.remove(D)}function y(D){const b=n.get(D);i.deleteTexture(b.__webglTexture);const K=D.source,ie=f.get(K);delete ie[b.__cacheKey],o.memory.textures--}function M(D){const b=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(b.__webglFramebuffer[ie]))for(let ce=0;ce<b.__webglFramebuffer[ie].length;ce++)i.deleteFramebuffer(b.__webglFramebuffer[ie][ce]);else i.deleteFramebuffer(b.__webglFramebuffer[ie]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[ie])}else{if(Array.isArray(b.__webglFramebuffer))for(let ie=0;ie<b.__webglFramebuffer.length;ie++)i.deleteFramebuffer(b.__webglFramebuffer[ie]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ie=0;ie<b.__webglColorRenderbuffer.length;ie++)b.__webglColorRenderbuffer[ie]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[ie]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const K=D.textures;for(let ie=0,ce=K.length;ie<ce;ie++){const te=n.get(K[ie]);te.__webglTexture&&(i.deleteTexture(te.__webglTexture),o.memory.textures--),n.remove(K[ie])}n.remove(D)}let U=0;function z(){U=0}function k(){const D=U;return D>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+r.maxTextures),U+=1,D}function $(D){const b=[];return b.push(D.wrapS),b.push(D.wrapT),b.push(D.wrapR||0),b.push(D.magFilter),b.push(D.minFilter),b.push(D.anisotropy),b.push(D.internalFormat),b.push(D.format),b.push(D.type),b.push(D.generateMipmaps),b.push(D.premultiplyAlpha),b.push(D.flipY),b.push(D.unpackAlignment),b.push(D.colorSpace),b.join()}function B(D,b){const K=n.get(D);if(D.isVideoTexture&&Ce(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&K.__version!==D.version){const ie=D.image;if(ie===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{x(K,D,b);return}}else D.isExternalTexture&&(K.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+b)}function V(D,b){const K=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&K.__version!==D.version){x(K,D,b);return}t.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+b)}function Z(D,b){const K=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&K.__version!==D.version){x(K,D,b);return}t.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+b)}function j(D,b){const K=n.get(D);if(D.version>0&&K.__version!==D.version){L(K,D,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+b)}const se={[dr]:i.REPEAT,[hi]:i.CLAMP_TO_EDGE,[po]:i.MIRRORED_REPEAT},me={[en]:i.NEAREST,[ql]:i.NEAREST_MIPMAP_NEAREST,[br]:i.NEAREST_MIPMAP_LINEAR,[Rt]:i.LINEAR,[xs]:i.LINEAR_MIPMAP_NEAREST,[fi]:i.LINEAR_MIPMAP_LINEAR},be={[jl]:i.NEVER,[nu]:i.ALWAYS,[Zl]:i.LESS,[Bc]:i.LEQUAL,[Jl]:i.EQUAL,[tu]:i.GEQUAL,[Ql]:i.GREATER,[eu]:i.NOTEQUAL};function Ge(D,b){if(b.type===bn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Rt||b.magFilter===xs||b.magFilter===br||b.magFilter===fi||b.minFilter===Rt||b.minFilter===xs||b.minFilter===br||b.minFilter===fi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,se[b.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,se[b.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,se[b.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,me[b.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,me[b.minFilter]),b.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,be[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===en||b.minFilter!==br&&b.minFilter!==fi||b.type===bn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const K=e.get("EXT_texture_filter_anisotropic");i.texParameterf(D,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,r.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Je(D,b){let K=!1;D.__webglInit===void 0&&(D.__webglInit=!0,b.addEventListener("dispose",T));const ie=b.source;let ce=f.get(ie);ce===void 0&&(ce={},f.set(ie,ce));const te=$(b);if(te!==D.__cacheKey){ce[te]===void 0&&(ce[te]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,K=!0),ce[te].usedTimes++;const Oe=ce[D.__cacheKey];Oe!==void 0&&(ce[D.__cacheKey].usedTimes--,Oe.usedTimes===0&&y(b)),D.__cacheKey=te,D.__webglTexture=ce[te].texture}return K}function A(D,b,K){return Math.floor(Math.floor(D/K)/b)}function Y(D,b,K,ie){const te=D.updateRanges;if(te.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,K,ie,b.data);else{te.sort((de,Se)=>de.start-Se.start);let Oe=0;for(let de=1;de<te.length;de++){const Se=te[Oe],We=te[de],Fe=Se.start+Se.count,xe=A(We.start,b.width,4),Ke=A(Se.start,b.width,4);We.start<=Fe+1&&xe===Ke&&A(We.start+We.count-1,b.width,4)===xe?Se.count=Math.max(Se.count,We.start+We.count-Se.start):(++Oe,te[Oe]=We)}te.length=Oe+1;const pe=i.getParameter(i.UNPACK_ROW_LENGTH),Ue=i.getParameter(i.UNPACK_SKIP_PIXELS),Ne=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let de=0,Se=te.length;de<Se;de++){const We=te[de],Fe=Math.floor(We.start/4),xe=Math.ceil(We.count/4),Ke=Fe%b.width,G=Math.floor(Fe/b.width),he=xe,ge=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ke),i.pixelStorei(i.UNPACK_SKIP_ROWS,G),t.texSubImage2D(i.TEXTURE_2D,0,Ke,G,he,ge,K,ie,b.data)}D.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,pe),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ue),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ne)}}function x(D,b,K){let ie=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ie=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ie=i.TEXTURE_3D);const ce=Je(D,b),te=b.source;t.bindTexture(ie,D.__webglTexture,i.TEXTURE0+K);const Oe=n.get(te);if(te.version!==Oe.__version||ce===!0){t.activeTexture(i.TEXTURE0+K);const pe=it.getPrimaries(it.workingColorSpace),Ue=b.colorSpace===Wn?null:it.getPrimaries(b.colorSpace),Ne=b.colorSpace===Wn||pe===Ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);let de=g(b.image,!1,r.maxTextureSize);de=Tt(b,de);const Se=s.convert(b.format,b.colorSpace),We=s.convert(b.type);let Fe=E(b.internalFormat,Se,We,b.colorSpace,b.isVideoTexture);Ge(ie,b);let xe;const Ke=b.mipmaps,G=b.isVideoTexture!==!0,he=Oe.__version===void 0||ce===!0,ge=te.dataReady,Re=P(b,de);if(b.isDepthTexture)Fe=S(b.format===mr,b.type),he&&(G?t.texStorage2D(i.TEXTURE_2D,1,Fe,de.width,de.height):t.texImage2D(i.TEXTURE_2D,0,Fe,de.width,de.height,0,Se,We,null));else if(b.isDataTexture)if(Ke.length>0){G&&he&&t.texStorage2D(i.TEXTURE_2D,Re,Fe,Ke[0].width,Ke[0].height);for(let le=0,re=Ke.length;le<re;le++)xe=Ke[le],G?ge&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,xe.width,xe.height,Se,We,xe.data):t.texImage2D(i.TEXTURE_2D,le,Fe,xe.width,xe.height,0,Se,We,xe.data);b.generateMipmaps=!1}else G?(he&&t.texStorage2D(i.TEXTURE_2D,Re,Fe,de.width,de.height),ge&&Y(b,de,Se,We)):t.texImage2D(i.TEXTURE_2D,0,Fe,de.width,de.height,0,Se,We,de.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){G&&he&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Re,Fe,Ke[0].width,Ke[0].height,de.depth);for(let le=0,re=Ke.length;le<re;le++)if(xe=Ke[le],b.format!==fn)if(Se!==null)if(G){if(ge)if(b.layerUpdates.size>0){const De=qa(xe.width,xe.height,b.format,b.type);for(const $e of b.layerUpdates){const dt=xe.data.subarray($e*De/xe.data.BYTES_PER_ELEMENT,($e+1)*De/xe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,$e,xe.width,xe.height,1,Se,dt)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,xe.width,xe.height,de.depth,Se,xe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,le,Fe,xe.width,xe.height,de.depth,0,xe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else G?ge&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,xe.width,xe.height,de.depth,Se,We,xe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,le,Fe,xe.width,xe.height,de.depth,0,Se,We,xe.data)}else{G&&he&&t.texStorage2D(i.TEXTURE_2D,Re,Fe,Ke[0].width,Ke[0].height);for(let le=0,re=Ke.length;le<re;le++)xe=Ke[le],b.format!==fn?Se!==null?G?ge&&t.compressedTexSubImage2D(i.TEXTURE_2D,le,0,0,xe.width,xe.height,Se,xe.data):t.compressedTexImage2D(i.TEXTURE_2D,le,Fe,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):G?ge&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,xe.width,xe.height,Se,We,xe.data):t.texImage2D(i.TEXTURE_2D,le,Fe,xe.width,xe.height,0,Se,We,xe.data)}else if(b.isDataArrayTexture)if(G){if(he&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Re,Fe,de.width,de.height,de.depth),ge)if(b.layerUpdates.size>0){const le=qa(de.width,de.height,b.format,b.type);for(const re of b.layerUpdates){const De=de.data.subarray(re*le/de.data.BYTES_PER_ELEMENT,(re+1)*le/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,re,de.width,de.height,1,Se,We,De)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,Se,We,de.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Fe,de.width,de.height,de.depth,0,Se,We,de.data);else if(b.isData3DTexture)G?(he&&t.texStorage3D(i.TEXTURE_3D,Re,Fe,de.width,de.height,de.depth),ge&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,Se,We,de.data)):t.texImage3D(i.TEXTURE_3D,0,Fe,de.width,de.height,de.depth,0,Se,We,de.data);else if(b.isFramebufferTexture){if(he)if(G)t.texStorage2D(i.TEXTURE_2D,Re,Fe,de.width,de.height);else{let le=de.width,re=de.height;for(let De=0;De<Re;De++)t.texImage2D(i.TEXTURE_2D,De,Fe,le,re,0,Se,We,null),le>>=1,re>>=1}}else if(Ke.length>0){if(G&&he){const le=xt(Ke[0]);t.texStorage2D(i.TEXTURE_2D,Re,Fe,le.width,le.height)}for(let le=0,re=Ke.length;le<re;le++)xe=Ke[le],G?ge&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,Se,We,xe):t.texImage2D(i.TEXTURE_2D,le,Fe,Se,We,xe);b.generateMipmaps=!1}else if(G){if(he){const le=xt(de);t.texStorage2D(i.TEXTURE_2D,Re,Fe,le.width,le.height)}ge&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Se,We,de)}else t.texImage2D(i.TEXTURE_2D,0,Fe,Se,We,de);m(b)&&c(ie),Oe.__version=te.version,b.onUpdate&&b.onUpdate(b)}D.__version=b.version}function L(D,b,K){if(b.image.length!==6)return;const ie=Je(D,b),ce=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+K);const te=n.get(ce);if(ce.version!==te.__version||ie===!0){t.activeTexture(i.TEXTURE0+K);const Oe=it.getPrimaries(it.workingColorSpace),pe=b.colorSpace===Wn?null:it.getPrimaries(b.colorSpace),Ue=b.colorSpace===Wn||Oe===pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);const Ne=b.isCompressedTexture||b.image[0].isCompressedTexture,de=b.image[0]&&b.image[0].isDataTexture,Se=[];for(let re=0;re<6;re++)!Ne&&!de?Se[re]=g(b.image[re],!0,r.maxCubemapSize):Se[re]=de?b.image[re].image:b.image[re],Se[re]=Tt(b,Se[re]);const We=Se[0],Fe=s.convert(b.format,b.colorSpace),xe=s.convert(b.type),Ke=E(b.internalFormat,Fe,xe,b.colorSpace),G=b.isVideoTexture!==!0,he=te.__version===void 0||ie===!0,ge=ce.dataReady;let Re=P(b,We);Ge(i.TEXTURE_CUBE_MAP,b);let le;if(Ne){G&&he&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Re,Ke,We.width,We.height);for(let re=0;re<6;re++){le=Se[re].mipmaps;for(let De=0;De<le.length;De++){const $e=le[De];b.format!==fn?Fe!==null?G?ge&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,De,0,0,$e.width,$e.height,Fe,$e.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,De,Ke,$e.width,$e.height,0,$e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):G?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,De,0,0,$e.width,$e.height,Fe,xe,$e.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,De,Ke,$e.width,$e.height,0,Fe,xe,$e.data)}}}else{if(le=b.mipmaps,G&&he){le.length>0&&Re++;const re=xt(Se[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Re,Ke,re.width,re.height)}for(let re=0;re<6;re++)if(de){G?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,Se[re].width,Se[re].height,Fe,xe,Se[re].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,Ke,Se[re].width,Se[re].height,0,Fe,xe,Se[re].data);for(let De=0;De<le.length;De++){const dt=le[De].image[re].image;G?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,De+1,0,0,dt.width,dt.height,Fe,xe,dt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,De+1,Ke,dt.width,dt.height,0,Fe,xe,dt.data)}}else{G?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,Fe,xe,Se[re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,Ke,Fe,xe,Se[re]);for(let De=0;De<le.length;De++){const $e=le[De];G?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,De+1,0,0,Fe,xe,$e.image[re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,De+1,Ke,Fe,xe,$e.image[re])}}}m(b)&&c(i.TEXTURE_CUBE_MAP),te.__version=ce.version,b.onUpdate&&b.onUpdate(b)}D.__version=b.version}function N(D,b,K,ie,ce,te){const Oe=s.convert(K.format,K.colorSpace),pe=s.convert(K.type),Ue=E(K.internalFormat,Oe,pe,K.colorSpace),Ne=n.get(b),de=n.get(K);if(de.__renderTarget=b,!Ne.__hasExternalTextures){const Se=Math.max(1,b.width>>te),We=Math.max(1,b.height>>te);ce===i.TEXTURE_3D||ce===i.TEXTURE_2D_ARRAY?t.texImage3D(ce,te,Ue,Se,We,b.depth,0,Oe,pe,null):t.texImage2D(ce,te,Ue,Se,We,0,Oe,pe,null)}t.bindFramebuffer(i.FRAMEBUFFER,D),fe(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ie,ce,de.__webglTexture,0,we(b)):(ce===i.TEXTURE_2D||ce>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ie,ce,de.__webglTexture,te),t.bindFramebuffer(i.FRAMEBUFFER,null)}function F(D,b,K){if(i.bindRenderbuffer(i.RENDERBUFFER,D),b.depthBuffer){const ie=b.depthTexture,ce=ie&&ie.isDepthTexture?ie.type:null,te=S(b.stencilBuffer,ce),Oe=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=we(b);fe(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pe,te,b.width,b.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,pe,te,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,te,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Oe,i.RENDERBUFFER,D)}else{const ie=b.textures;for(let ce=0;ce<ie.length;ce++){const te=ie[ce],Oe=s.convert(te.format,te.colorSpace),pe=s.convert(te.type),Ue=E(te.internalFormat,Oe,pe,te.colorSpace),Ne=we(b);K&&fe(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ne,Ue,b.width,b.height):fe(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ne,Ue,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Ue,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function H(D,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,D),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ie=n.get(b.depthTexture);ie.__renderTarget=b,(!ie.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),B(b.depthTexture,0);const ce=ie.__webglTexture,te=we(b);if(b.depthTexture.format===pr)fe(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ce,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ce,0);else if(b.depthTexture.format===mr)fe(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ce,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ce,0);else throw new Error("Unknown depthTexture format")}function J(D){const b=n.get(D),K=D.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==D.depthTexture){const ie=D.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ie){const ce=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ie.removeEventListener("dispose",ce)};ie.addEventListener("dispose",ce),b.__depthDisposeCallback=ce}b.__boundDepthTexture=ie}if(D.depthTexture&&!b.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");const ie=D.texture.mipmaps;ie&&ie.length>0?H(b.__webglFramebuffer[0],D):H(b.__webglFramebuffer,D)}else if(K){b.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[ie]),b.__webglDepthbuffer[ie]===void 0)b.__webglDepthbuffer[ie]=i.createRenderbuffer(),F(b.__webglDepthbuffer[ie],D,!1);else{const ce=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,te=b.__webglDepthbuffer[ie];i.bindRenderbuffer(i.RENDERBUFFER,te),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,te)}}else{const ie=D.texture.mipmaps;if(ie&&ie.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),F(b.__webglDepthbuffer,D,!1);else{const ce=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,te=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,te),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,te)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ve(D,b,K){const ie=n.get(D);b!==void 0&&N(ie.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&J(D)}function C(D){const b=D.texture,K=n.get(D),ie=n.get(b);D.addEventListener("dispose",I);const ce=D.textures,te=D.isWebGLCubeRenderTarget===!0,Oe=ce.length>1;if(Oe||(ie.__webglTexture===void 0&&(ie.__webglTexture=i.createTexture()),ie.__version=b.version,o.memory.textures++),te){K.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(b.mipmaps&&b.mipmaps.length>0){K.__webglFramebuffer[pe]=[];for(let Ue=0;Ue<b.mipmaps.length;Ue++)K.__webglFramebuffer[pe][Ue]=i.createFramebuffer()}else K.__webglFramebuffer[pe]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){K.__webglFramebuffer=[];for(let pe=0;pe<b.mipmaps.length;pe++)K.__webglFramebuffer[pe]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(Oe)for(let pe=0,Ue=ce.length;pe<Ue;pe++){const Ne=n.get(ce[pe]);Ne.__webglTexture===void 0&&(Ne.__webglTexture=i.createTexture(),o.memory.textures++)}if(D.samples>0&&fe(D)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let pe=0;pe<ce.length;pe++){const Ue=ce[pe];K.__webglColorRenderbuffer[pe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[pe]);const Ne=s.convert(Ue.format,Ue.colorSpace),de=s.convert(Ue.type),Se=E(Ue.internalFormat,Ne,de,Ue.colorSpace,D.isXRRenderTarget===!0),We=we(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,We,Se,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,K.__webglColorRenderbuffer[pe])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),F(K.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(te){t.bindTexture(i.TEXTURE_CUBE_MAP,ie.__webglTexture),Ge(i.TEXTURE_CUBE_MAP,b);for(let pe=0;pe<6;pe++)if(b.mipmaps&&b.mipmaps.length>0)for(let Ue=0;Ue<b.mipmaps.length;Ue++)N(K.__webglFramebuffer[pe][Ue],D,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ue);else N(K.__webglFramebuffer[pe],D,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);m(b)&&c(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Oe){for(let pe=0,Ue=ce.length;pe<Ue;pe++){const Ne=ce[pe],de=n.get(Ne);let Se=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Se=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Se,de.__webglTexture),Ge(Se,Ne),N(K.__webglFramebuffer,D,Ne,i.COLOR_ATTACHMENT0+pe,Se,0),m(Ne)&&c(Se)}t.unbindTexture()}else{let pe=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(pe=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(pe,ie.__webglTexture),Ge(pe,b),b.mipmaps&&b.mipmaps.length>0)for(let Ue=0;Ue<b.mipmaps.length;Ue++)N(K.__webglFramebuffer[Ue],D,b,i.COLOR_ATTACHMENT0,pe,Ue);else N(K.__webglFramebuffer,D,b,i.COLOR_ATTACHMENT0,pe,0);m(b)&&c(pe),t.unbindTexture()}D.depthBuffer&&J(D)}function Le(D){const b=D.textures;for(let K=0,ie=b.length;K<ie;K++){const ce=b[K];if(m(ce)){const te=v(D),Oe=n.get(ce).__webglTexture;t.bindTexture(te,Oe),c(te),t.unbindTexture()}}}const oe=[],ne=[];function ae(D){if(D.samples>0){if(fe(D)===!1){const b=D.textures,K=D.width,ie=D.height;let ce=i.COLOR_BUFFER_BIT;const te=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Oe=n.get(D),pe=b.length>1;if(pe)for(let Ne=0;Ne<b.length;Ne++)t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer);const Ue=D.texture.mipmaps;Ue&&Ue.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let Ne=0;Ne<b.length;Ne++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ce|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ce|=i.STENCIL_BUFFER_BIT)),pe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Oe.__webglColorRenderbuffer[Ne]);const de=n.get(b[Ne]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,de,0)}i.blitFramebuffer(0,0,K,ie,0,0,K,ie,ce,i.NEAREST),u===!0&&(oe.length=0,ne.length=0,oe.push(i.COLOR_ATTACHMENT0+Ne),D.depthBuffer&&D.resolveDepthBuffer===!1&&(oe.push(te),ne.push(te),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ne)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,oe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pe)for(let Ne=0;Ne<b.length;Ne++){t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,Oe.__webglColorRenderbuffer[Ne]);const de=n.get(b[Ne]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,de,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&u){const b=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function we(D){return Math.min(r.maxSamples,D.samples)}function fe(D){const b=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ce(D){const b=o.render.frame;h.get(D)!==b&&(h.set(D,b),D.update())}function Tt(D,b){const K=D.colorSpace,ie=D.format,ce=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||K!==_i&&K!==Wn&&(it.getTransfer(K)===ct?(ie!==fn||ce!==wn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),b}function xt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=k,this.resetTextureUnits=z,this.setTexture2D=B,this.setTexture2DArray=V,this.setTexture3D=Z,this.setTextureCube=j,this.rebindTextures=ve,this.setupRenderTarget=C,this.updateRenderTargetMipmap=Le,this.updateMultisampleRenderTarget=ae,this.setupDepthRenderbuffer=J,this.setupFrameBufferTexture=N,this.useMultisampledRTT=fe}function Mm(i,e){function t(n,r=Wn){let s;const o=it.getTransfer(r);if(n===wn)return i.UNSIGNED_BYTE;if(n===jo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Zo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Lc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Dc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Pc)return i.BYTE;if(n===Ic)return i.SHORT;if(n===hr)return i.UNSIGNED_SHORT;if(n===Ko)return i.INT;if(n===Jn)return i.UNSIGNED_INT;if(n===bn)return i.FLOAT;if(n===gi)return i.HALF_FLOAT;if(n===Uc)return i.ALPHA;if(n===Nc)return i.RGB;if(n===fn)return i.RGBA;if(n===pr)return i.DEPTH_COMPONENT;if(n===mr)return i.DEPTH_STENCIL;if(n===Jo)return i.RED;if(n===Qo)return i.RED_INTEGER;if(n===Fc)return i.RG;if(n===ea)return i.RG_INTEGER;if(n===ta)return i.RGBA_INTEGER;if(n===$r||n===Kr||n===jr||n===Zr)if(o===ct)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===$r)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Kr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===jr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Zr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===$r)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Kr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===jr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Zr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===mo||n===go||n===_o||n===vo)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===mo)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===go)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_o)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===vo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===xo||n===Mo||n===yo)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===xo||n===Mo)return o===ct?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===yo)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===So||n===bo||n===Eo||n===wo||n===To||n===Ao||n===Ro||n===Co||n===Po||n===Io||n===Lo||n===Do||n===Uo||n===No)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===So)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===bo)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Eo)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===wo)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===To)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ao)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ro)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Co)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Po)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Io)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Lo)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Do)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Uo)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===No)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Fo||n===Oo||n===Bo)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Fo)return o===ct?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Oo)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Bo)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===zo||n===ko||n===Go||n===Ho)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===zo)return s.COMPRESSED_RED_RGTC1_EXT;if(n===ko)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Go)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ho)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===fr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const ym=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Sm=`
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

}`;class bm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Yc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new _n({vertexShader:ym,fragmentShader:Sm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new O(new Qt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Em extends Ji{constructor(e,t){super();const n=this;let r=null,s=1,o=null,a="local-floor",u=1,l=null,h=null,d=null,f=null,p=null,_=null;const g=typeof XRWebGLBinding<"u",m=new bm,c={},v=t.getContextAttributes();let E=null,S=null;const P=[],T=[],I=new Ie;let R=null;const y=new sn;y.viewport=new vt;const M=new sn;M.viewport=new vt;const U=[y,M],z=new Wu;let k=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(x){let L=P[x];return L===void 0&&(L=new Hs,P[x]=L),L.getTargetRaySpace()},this.getControllerGrip=function(x){let L=P[x];return L===void 0&&(L=new Hs,P[x]=L),L.getGripSpace()},this.getHand=function(x){let L=P[x];return L===void 0&&(L=new Hs,P[x]=L),L.getHandSpace()};function B(x){const L=T.indexOf(x.inputSource);if(L===-1)return;const N=P[L];N!==void 0&&(N.update(x.inputSource,x.frame,l||o),N.dispatchEvent({type:x.type,data:x.inputSource}))}function V(){r.removeEventListener("select",B),r.removeEventListener("selectstart",B),r.removeEventListener("selectend",B),r.removeEventListener("squeeze",B),r.removeEventListener("squeezestart",B),r.removeEventListener("squeezeend",B),r.removeEventListener("end",V),r.removeEventListener("inputsourceschange",Z);for(let x=0;x<P.length;x++){const L=T[x];L!==null&&(T[x]=null,P[x].disconnect(L))}k=null,$=null,m.reset();for(const x in c)delete c[x];e.setRenderTarget(E),p=null,f=null,d=null,r=null,S=null,Y.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(x){s=x,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(x){a=x,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(x){l=x},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(x){if(r=x,r!==null){if(E=e.getRenderTarget(),r.addEventListener("select",B),r.addEventListener("selectstart",B),r.addEventListener("selectend",B),r.addEventListener("squeeze",B),r.addEventListener("squeezestart",B),r.addEventListener("squeezeend",B),r.addEventListener("end",V),r.addEventListener("inputsourceschange",Z),v.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(I),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let N=null,F=null,H=null;v.depth&&(H=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,N=v.stencil?mr:pr,F=v.stencil?fr:Jn);const J={colorFormat:t.RGBA8,depthFormat:H,scaleFactor:s};d=this.getBinding(),f=d.createProjectionLayer(J),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new pn(f.textureWidth,f.textureHeight,{format:fn,type:wn,depthTexture:new aa(f.textureWidth,f.textureHeight,F,void 0,void 0,void 0,void 0,void 0,void 0,N),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const N={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,N),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new pn(p.framebufferWidth,p.framebufferHeight,{format:fn,type:wn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(u),l=null,o=await r.requestReferenceSpace(a),Y.setContext(r),Y.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Z(x){for(let L=0;L<x.removed.length;L++){const N=x.removed[L],F=T.indexOf(N);F>=0&&(T[F]=null,P[F].disconnect(N))}for(let L=0;L<x.added.length;L++){const N=x.added[L];let F=T.indexOf(N);if(F===-1){for(let J=0;J<P.length;J++)if(J>=T.length){T.push(N),F=J;break}else if(T[J]===null){T[J]=N,F=J;break}if(F===-1)break}const H=P[F];H&&H.connect(N)}}const j=new q,se=new q;function me(x,L,N){j.setFromMatrixPosition(L.matrixWorld),se.setFromMatrixPosition(N.matrixWorld);const F=j.distanceTo(se),H=L.projectionMatrix.elements,J=N.projectionMatrix.elements,ve=H[14]/(H[10]-1),C=H[14]/(H[10]+1),Le=(H[9]+1)/H[5],oe=(H[9]-1)/H[5],ne=(H[8]-1)/H[0],ae=(J[8]+1)/J[0],we=ve*ne,fe=ve*ae,Ce=F/(-ne+ae),Tt=Ce*-ne;if(L.matrixWorld.decompose(x.position,x.quaternion,x.scale),x.translateX(Tt),x.translateZ(Ce),x.matrixWorld.compose(x.position,x.quaternion,x.scale),x.matrixWorldInverse.copy(x.matrixWorld).invert(),H[10]===-1)x.projectionMatrix.copy(L.projectionMatrix),x.projectionMatrixInverse.copy(L.projectionMatrixInverse);else{const xt=ve+Ce,D=C+Ce,b=we-Tt,K=fe+(F-Tt),ie=Le*C/D*xt,ce=oe*C/D*xt;x.projectionMatrix.makePerspective(b,K,ie,ce,xt,D),x.projectionMatrixInverse.copy(x.projectionMatrix).invert()}}function be(x,L){L===null?x.matrixWorld.copy(x.matrix):x.matrixWorld.multiplyMatrices(L.matrixWorld,x.matrix),x.matrixWorldInverse.copy(x.matrixWorld).invert()}this.updateCamera=function(x){if(r===null)return;let L=x.near,N=x.far;m.texture!==null&&(m.depthNear>0&&(L=m.depthNear),m.depthFar>0&&(N=m.depthFar)),z.near=M.near=y.near=L,z.far=M.far=y.far=N,(k!==z.near||$!==z.far)&&(r.updateRenderState({depthNear:z.near,depthFar:z.far}),k=z.near,$=z.far),z.layers.mask=x.layers.mask|6,y.layers.mask=z.layers.mask&3,M.layers.mask=z.layers.mask&5;const F=x.parent,H=z.cameras;be(z,F);for(let J=0;J<H.length;J++)be(H[J],F);H.length===2?me(z,y,M):z.projectionMatrix.copy(y.projectionMatrix),Ge(x,z,F)};function Ge(x,L,N){N===null?x.matrix.copy(L.matrixWorld):(x.matrix.copy(N.matrixWorld),x.matrix.invert(),x.matrix.multiply(L.matrixWorld)),x.matrix.decompose(x.position,x.quaternion,x.scale),x.updateMatrixWorld(!0),x.projectionMatrix.copy(L.projectionMatrix),x.projectionMatrixInverse.copy(L.projectionMatrixInverse),x.isPerspectiveCamera&&(x.fov=Vo*2*Math.atan(1/x.projectionMatrix.elements[5]),x.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(f===null&&p===null))return u},this.setFoveation=function(x){u=x,f!==null&&(f.fixedFoveation=x),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=x)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(z)},this.getCameraTexture=function(x){return c[x]};let Je=null;function A(x,L){if(h=L.getViewerPose(l||o),_=L,h!==null){const N=h.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let F=!1;N.length!==z.cameras.length&&(z.cameras.length=0,F=!0);for(let C=0;C<N.length;C++){const Le=N[C];let oe=null;if(p!==null)oe=p.getViewport(Le);else{const ae=d.getViewSubImage(f,Le);oe=ae.viewport,C===0&&(e.setRenderTargetTextures(S,ae.colorTexture,ae.depthStencilTexture),e.setRenderTarget(S))}let ne=U[C];ne===void 0&&(ne=new sn,ne.layers.enable(C),ne.viewport=new vt,U[C]=ne),ne.matrix.fromArray(Le.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(Le.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(oe.x,oe.y,oe.width,oe.height),C===0&&(z.matrix.copy(ne.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),F===!0&&z.cameras.push(ne)}const H=r.enabledFeatures;if(H&&H.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&g){d=n.getBinding();const C=d.getDepthInformation(N[0]);C&&C.isValid&&C.texture&&m.init(C,r.renderState)}if(H&&H.includes("camera-access")&&g){e.state.unbindTexture(),d=n.getBinding();for(let C=0;C<N.length;C++){const Le=N[C].camera;if(Le){let oe=c[Le];oe||(oe=new Yc,c[Le]=oe);const ne=d.getCameraImage(Le);oe.sourceTexture=ne}}}}for(let N=0;N<P.length;N++){const F=T[N],H=P[N];F!==null&&H!==void 0&&H.update(F,L,l||o)}Je&&Je(x,L),L.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:L}),_=null}const Y=new Zc;Y.setAnimationLoop(A),this.setAnimationLoop=function(x){Je=x},this.dispose=function(){}}}const ai=new Tn,wm=new ft;function Tm(i,e){function t(m,c){m.matrixAutoUpdate===!0&&m.updateMatrix(),c.value.copy(m.matrix)}function n(m,c){c.color.getRGB(m.fogColor.value,Xc(i)),c.isFog?(m.fogNear.value=c.near,m.fogFar.value=c.far):c.isFogExp2&&(m.fogDensity.value=c.density)}function r(m,c,v,E,S){c.isMeshBasicMaterial||c.isMeshLambertMaterial?s(m,c):c.isMeshToonMaterial?(s(m,c),d(m,c)):c.isMeshPhongMaterial?(s(m,c),h(m,c)):c.isMeshStandardMaterial?(s(m,c),f(m,c),c.isMeshPhysicalMaterial&&p(m,c,S)):c.isMeshMatcapMaterial?(s(m,c),_(m,c)):c.isMeshDepthMaterial?s(m,c):c.isMeshDistanceMaterial?(s(m,c),g(m,c)):c.isMeshNormalMaterial?s(m,c):c.isLineBasicMaterial?(o(m,c),c.isLineDashedMaterial&&a(m,c)):c.isPointsMaterial?u(m,c,v,E):c.isSpriteMaterial?l(m,c):c.isShadowMaterial?(m.color.value.copy(c.color),m.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}function s(m,c){m.opacity.value=c.opacity,c.color&&m.diffuse.value.copy(c.color),c.emissive&&m.emissive.value.copy(c.emissive).multiplyScalar(c.emissiveIntensity),c.map&&(m.map.value=c.map,t(c.map,m.mapTransform)),c.alphaMap&&(m.alphaMap.value=c.alphaMap,t(c.alphaMap,m.alphaMapTransform)),c.bumpMap&&(m.bumpMap.value=c.bumpMap,t(c.bumpMap,m.bumpMapTransform),m.bumpScale.value=c.bumpScale,c.side===zt&&(m.bumpScale.value*=-1)),c.normalMap&&(m.normalMap.value=c.normalMap,t(c.normalMap,m.normalMapTransform),m.normalScale.value.copy(c.normalScale),c.side===zt&&m.normalScale.value.negate()),c.displacementMap&&(m.displacementMap.value=c.displacementMap,t(c.displacementMap,m.displacementMapTransform),m.displacementScale.value=c.displacementScale,m.displacementBias.value=c.displacementBias),c.emissiveMap&&(m.emissiveMap.value=c.emissiveMap,t(c.emissiveMap,m.emissiveMapTransform)),c.specularMap&&(m.specularMap.value=c.specularMap,t(c.specularMap,m.specularMapTransform)),c.alphaTest>0&&(m.alphaTest.value=c.alphaTest);const v=e.get(c),E=v.envMap,S=v.envMapRotation;E&&(m.envMap.value=E,ai.copy(S),ai.x*=-1,ai.y*=-1,ai.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(ai.y*=-1,ai.z*=-1),m.envMapRotation.value.setFromMatrix4(wm.makeRotationFromEuler(ai)),m.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=c.reflectivity,m.ior.value=c.ior,m.refractionRatio.value=c.refractionRatio),c.lightMap&&(m.lightMap.value=c.lightMap,m.lightMapIntensity.value=c.lightMapIntensity,t(c.lightMap,m.lightMapTransform)),c.aoMap&&(m.aoMap.value=c.aoMap,m.aoMapIntensity.value=c.aoMapIntensity,t(c.aoMap,m.aoMapTransform))}function o(m,c){m.diffuse.value.copy(c.color),m.opacity.value=c.opacity,c.map&&(m.map.value=c.map,t(c.map,m.mapTransform))}function a(m,c){m.dashSize.value=c.dashSize,m.totalSize.value=c.dashSize+c.gapSize,m.scale.value=c.scale}function u(m,c,v,E){m.diffuse.value.copy(c.color),m.opacity.value=c.opacity,m.size.value=c.size*v,m.scale.value=E*.5,c.map&&(m.map.value=c.map,t(c.map,m.uvTransform)),c.alphaMap&&(m.alphaMap.value=c.alphaMap,t(c.alphaMap,m.alphaMapTransform)),c.alphaTest>0&&(m.alphaTest.value=c.alphaTest)}function l(m,c){m.diffuse.value.copy(c.color),m.opacity.value=c.opacity,m.rotation.value=c.rotation,c.map&&(m.map.value=c.map,t(c.map,m.mapTransform)),c.alphaMap&&(m.alphaMap.value=c.alphaMap,t(c.alphaMap,m.alphaMapTransform)),c.alphaTest>0&&(m.alphaTest.value=c.alphaTest)}function h(m,c){m.specular.value.copy(c.specular),m.shininess.value=Math.max(c.shininess,1e-4)}function d(m,c){c.gradientMap&&(m.gradientMap.value=c.gradientMap)}function f(m,c){m.metalness.value=c.metalness,c.metalnessMap&&(m.metalnessMap.value=c.metalnessMap,t(c.metalnessMap,m.metalnessMapTransform)),m.roughness.value=c.roughness,c.roughnessMap&&(m.roughnessMap.value=c.roughnessMap,t(c.roughnessMap,m.roughnessMapTransform)),c.envMap&&(m.envMapIntensity.value=c.envMapIntensity)}function p(m,c,v){m.ior.value=c.ior,c.sheen>0&&(m.sheenColor.value.copy(c.sheenColor).multiplyScalar(c.sheen),m.sheenRoughness.value=c.sheenRoughness,c.sheenColorMap&&(m.sheenColorMap.value=c.sheenColorMap,t(c.sheenColorMap,m.sheenColorMapTransform)),c.sheenRoughnessMap&&(m.sheenRoughnessMap.value=c.sheenRoughnessMap,t(c.sheenRoughnessMap,m.sheenRoughnessMapTransform))),c.clearcoat>0&&(m.clearcoat.value=c.clearcoat,m.clearcoatRoughness.value=c.clearcoatRoughness,c.clearcoatMap&&(m.clearcoatMap.value=c.clearcoatMap,t(c.clearcoatMap,m.clearcoatMapTransform)),c.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=c.clearcoatRoughnessMap,t(c.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),c.clearcoatNormalMap&&(m.clearcoatNormalMap.value=c.clearcoatNormalMap,t(c.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(c.clearcoatNormalScale),c.side===zt&&m.clearcoatNormalScale.value.negate())),c.dispersion>0&&(m.dispersion.value=c.dispersion),c.iridescence>0&&(m.iridescence.value=c.iridescence,m.iridescenceIOR.value=c.iridescenceIOR,m.iridescenceThicknessMinimum.value=c.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=c.iridescenceThicknessRange[1],c.iridescenceMap&&(m.iridescenceMap.value=c.iridescenceMap,t(c.iridescenceMap,m.iridescenceMapTransform)),c.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=c.iridescenceThicknessMap,t(c.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),c.transmission>0&&(m.transmission.value=c.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),c.transmissionMap&&(m.transmissionMap.value=c.transmissionMap,t(c.transmissionMap,m.transmissionMapTransform)),m.thickness.value=c.thickness,c.thicknessMap&&(m.thicknessMap.value=c.thicknessMap,t(c.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=c.attenuationDistance,m.attenuationColor.value.copy(c.attenuationColor)),c.anisotropy>0&&(m.anisotropyVector.value.set(c.anisotropy*Math.cos(c.anisotropyRotation),c.anisotropy*Math.sin(c.anisotropyRotation)),c.anisotropyMap&&(m.anisotropyMap.value=c.anisotropyMap,t(c.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=c.specularIntensity,m.specularColor.value.copy(c.specularColor),c.specularColorMap&&(m.specularColorMap.value=c.specularColorMap,t(c.specularColorMap,m.specularColorMapTransform)),c.specularIntensityMap&&(m.specularIntensityMap.value=c.specularIntensityMap,t(c.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,c){c.matcap&&(m.matcap.value=c.matcap)}function g(m,c){const v=e.get(c).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Am(i,e,t,n){let r={},s={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function u(v,E){const S=E.program;n.uniformBlockBinding(v,S)}function l(v,E){let S=r[v.id];S===void 0&&(_(v),S=h(v),r[v.id]=S,v.addEventListener("dispose",m));const P=E.program;n.updateUBOMapping(v,P);const T=e.render.frame;s[v.id]!==T&&(f(v),s[v.id]=T)}function h(v){const E=d();v.__bindingPointIndex=E;const S=i.createBuffer(),P=v.__size,T=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,P,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,E,S),S}function d(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){const E=r[v.id],S=v.uniforms,P=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let T=0,I=S.length;T<I;T++){const R=Array.isArray(S[T])?S[T]:[S[T]];for(let y=0,M=R.length;y<M;y++){const U=R[y];if(p(U,T,y,P)===!0){const z=U.__offset,k=Array.isArray(U.value)?U.value:[U.value];let $=0;for(let B=0;B<k.length;B++){const V=k[B],Z=g(V);typeof V=="number"||typeof V=="boolean"?(U.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,z+$,U.__data)):V.isMatrix3?(U.__data[0]=V.elements[0],U.__data[1]=V.elements[1],U.__data[2]=V.elements[2],U.__data[3]=0,U.__data[4]=V.elements[3],U.__data[5]=V.elements[4],U.__data[6]=V.elements[5],U.__data[7]=0,U.__data[8]=V.elements[6],U.__data[9]=V.elements[7],U.__data[10]=V.elements[8],U.__data[11]=0):(V.toArray(U.__data,$),$+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,z,U.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(v,E,S,P){const T=v.value,I=E+"_"+S;if(P[I]===void 0)return typeof T=="number"||typeof T=="boolean"?P[I]=T:P[I]=T.clone(),!0;{const R=P[I];if(typeof T=="number"||typeof T=="boolean"){if(R!==T)return P[I]=T,!0}else if(R.equals(T)===!1)return R.copy(T),!0}return!1}function _(v){const E=v.uniforms;let S=0;const P=16;for(let I=0,R=E.length;I<R;I++){const y=Array.isArray(E[I])?E[I]:[E[I]];for(let M=0,U=y.length;M<U;M++){const z=y[M],k=Array.isArray(z.value)?z.value:[z.value];for(let $=0,B=k.length;$<B;$++){const V=k[$],Z=g(V),j=S%P,se=j%Z.boundary,me=j+se;S+=se,me!==0&&P-me<Z.storage&&(S+=P-me),z.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=S,S+=Z.storage}}}const T=S%P;return T>0&&(S+=P-T),v.__size=S,v.__cache={},this}function g(v){const E={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(E.boundary=4,E.storage=4):v.isVector2?(E.boundary=8,E.storage=8):v.isVector3||v.isColor?(E.boundary=16,E.storage=12):v.isVector4?(E.boundary=16,E.storage=16):v.isMatrix3?(E.boundary=48,E.storage=48):v.isMatrix4?(E.boundary=64,E.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),E}function m(v){const E=v.target;E.removeEventListener("dispose",m);const S=o.indexOf(E.__bindingPointIndex);o.splice(S,1),i.deleteBuffer(r[E.id]),delete r[E.id],delete s[E.id]}function c(){for(const v in r)i.deleteBuffer(r[v]);o=[],r={},s={}}return{bind:u,update:l,dispose:c}}class Rm{constructor(e={}){const{canvas:t=su(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;const _=new Uint32Array(4),g=new Int32Array(4);let m=null,c=null;const v=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$n,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const S=this;let P=!1;this._outputColorSpace=Jt;let T=0,I=0,R=null,y=-1,M=null;const U=new vt,z=new vt;let k=null;const $=new Ve(0);let B=0,V=t.width,Z=t.height,j=1,se=null,me=null;const be=new vt(0,0,V,Z),Ge=new vt(0,0,V,Z);let Je=!1;const A=new oa;let Y=!1,x=!1;const L=new ft,N=new q,F=new vt,H={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let J=!1;function ve(){return R===null?j:1}let C=n;function Le(w,W){return t.getContext(w,W)}try{const w={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:u,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${$o}`),t.addEventListener("webglcontextlost",ge,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",le,!1),C===null){const W="webgl2";if(C=Le(W,w),C===null)throw Le(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let oe,ne,ae,we,fe,Ce,Tt,xt,D,b,K,ie,ce,te,Oe,pe,Ue,Ne,de,Se,We,Fe,xe,Ke;function G(){oe=new Bf(C),oe.init(),Fe=new Mm(C,oe),ne=new If(C,oe,e,Fe),ae=new vm(C,oe),ne.reversedDepthBuffer&&f&&ae.buffers.depth.setReversed(!0),we=new Gf(C),fe=new sm,Ce=new xm(C,oe,ae,fe,ne,Fe,we),Tt=new Df(S),xt=new Of(S),D=new qu(C),xe=new Cf(C,D),b=new zf(C,D,we,xe),K=new Vf(C,b,D,we),de=new Hf(C,ne,Ce),pe=new Lf(fe),ie=new rm(S,Tt,xt,oe,ne,xe,pe),ce=new Tm(S,fe),te=new am,Oe=new fm(oe),Ne=new Rf(S,Tt,xt,ae,K,p,u),Ue=new gm(S,K,ne),Ke=new Am(C,we,ne,ae),Se=new Pf(C,oe,we),We=new kf(C,oe,we),we.programs=ie.programs,S.capabilities=ne,S.extensions=oe,S.properties=fe,S.renderLists=te,S.shadowMap=Ue,S.state=ae,S.info=we}G();const he=new Em(S,C);this.xr=he,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){const w=oe.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=oe.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(w){w!==void 0&&(j=w,this.setSize(V,Z,!1))},this.getSize=function(w){return w.set(V,Z)},this.setSize=function(w,W,Q=!0){if(he.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=w,Z=W,t.width=Math.floor(w*j),t.height=Math.floor(W*j),Q===!0&&(t.style.width=w+"px",t.style.height=W+"px"),this.setViewport(0,0,w,W)},this.getDrawingBufferSize=function(w){return w.set(V*j,Z*j).floor()},this.setDrawingBufferSize=function(w,W,Q){V=w,Z=W,j=Q,t.width=Math.floor(w*Q),t.height=Math.floor(W*Q),this.setViewport(0,0,w,W)},this.getCurrentViewport=function(w){return w.copy(U)},this.getViewport=function(w){return w.copy(be)},this.setViewport=function(w,W,Q,ee){w.isVector4?be.set(w.x,w.y,w.z,w.w):be.set(w,W,Q,ee),ae.viewport(U.copy(be).multiplyScalar(j).round())},this.getScissor=function(w){return w.copy(Ge)},this.setScissor=function(w,W,Q,ee){w.isVector4?Ge.set(w.x,w.y,w.z,w.w):Ge.set(w,W,Q,ee),ae.scissor(z.copy(Ge).multiplyScalar(j).round())},this.getScissorTest=function(){return Je},this.setScissorTest=function(w){ae.setScissorTest(Je=w)},this.setOpaqueSort=function(w){se=w},this.setTransparentSort=function(w){me=w},this.getClearColor=function(w){return w.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor(...arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha(...arguments)},this.clear=function(w=!0,W=!0,Q=!0){let ee=0;if(w){let X=!1;if(R!==null){const ue=R.texture.format;X=ue===ta||ue===ea||ue===Qo}if(X){const ue=R.texture.type,ye=ue===wn||ue===Jn||ue===hr||ue===fr||ue===jo||ue===Zo,Pe=Ne.getClearColor(),Te=Ne.getClearAlpha(),He=Pe.r,Ye=Pe.g,ze=Pe.b;ye?(_[0]=He,_[1]=Ye,_[2]=ze,_[3]=Te,C.clearBufferuiv(C.COLOR,0,_)):(g[0]=He,g[1]=Ye,g[2]=ze,g[3]=Te,C.clearBufferiv(C.COLOR,0,g))}else ee|=C.COLOR_BUFFER_BIT}W&&(ee|=C.DEPTH_BUFFER_BIT),Q&&(ee|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",le,!1),Ne.dispose(),te.dispose(),Oe.dispose(),fe.dispose(),Tt.dispose(),xt.dispose(),K.dispose(),xe.dispose(),Ke.dispose(),ie.dispose(),he.dispose(),he.removeEventListener("sessionstart",vn),he.removeEventListener("sessionend",ha),ei.stop()};function ge(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function Re(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const w=we.autoReset,W=Ue.enabled,Q=Ue.autoUpdate,ee=Ue.needsUpdate,X=Ue.type;G(),we.autoReset=w,Ue.enabled=W,Ue.autoUpdate=Q,Ue.needsUpdate=ee,Ue.type=X}function le(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function re(w){const W=w.target;W.removeEventListener("dispose",re),De(W)}function De(w){$e(w),fe.remove(w)}function $e(w){const W=fe.get(w).programs;W!==void 0&&(W.forEach(function(Q){ie.releaseProgram(Q)}),w.isShaderMaterial&&ie.releaseShaderCache(w))}this.renderBufferDirect=function(w,W,Q,ee,X,ue){W===null&&(W=H);const ye=X.isMesh&&X.matrixWorld.determinant()<0,Pe=dl(w,W,Q,ee,X);ae.setMaterial(ee,ye);let Te=Q.index,He=1;if(ee.wireframe===!0){if(Te=b.getWireframeAttribute(Q),Te===void 0)return;He=2}const Ye=Q.drawRange,ze=Q.attributes.position;let tt=Ye.start*He,at=(Ye.start+Ye.count)*He;ue!==null&&(tt=Math.max(tt,ue.start*He),at=Math.min(at,(ue.start+ue.count)*He)),Te!==null?(tt=Math.max(tt,0),at=Math.min(at,Te.count)):ze!=null&&(tt=Math.max(tt,0),at=Math.min(at,ze.count));const gt=at-tt;if(gt<0||gt===1/0)return;xe.setup(X,ee,Pe,Q,Te);let ht,lt=Se;if(Te!==null&&(ht=D.get(Te),lt=We,lt.setIndex(ht)),X.isMesh)ee.wireframe===!0?(ae.setLineWidth(ee.wireframeLinewidth*ve()),lt.setMode(C.LINES)):lt.setMode(C.TRIANGLES);else if(X.isLine){let ke=ee.linewidth;ke===void 0&&(ke=1),ae.setLineWidth(ke*ve()),X.isLineSegments?lt.setMode(C.LINES):X.isLineLoop?lt.setMode(C.LINE_LOOP):lt.setMode(C.LINE_STRIP)}else X.isPoints?lt.setMode(C.POINTS):X.isSprite&&lt.setMode(C.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)gr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),lt.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(oe.get("WEBGL_multi_draw"))lt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const ke=X._multiDrawStarts,pt=X._multiDrawCounts,nt=X._multiDrawCount,$t=Te?D.get(Te).bytesPerElement:1,yi=fe.get(ee).currentProgram.getUniforms();for(let Kt=0;Kt<nt;Kt++)yi.setValue(C,"_gl_DrawID",Kt),lt.render(ke[Kt]/$t,pt[Kt])}else if(X.isInstancedMesh)lt.renderInstances(tt,gt,X.count);else if(Q.isInstancedBufferGeometry){const ke=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,pt=Math.min(Q.instanceCount,ke);lt.renderInstances(tt,gt,pt)}else lt.render(tt,gt)};function dt(w,W,Q){w.transparent===!0&&w.side===on&&w.forceSinglePass===!1?(w.side=zt,w.needsUpdate=!0,Sr(w,W,Q),w.side=Zn,w.needsUpdate=!0,Sr(w,W,Q),w.side=on):Sr(w,W,Q)}this.compile=function(w,W,Q=null){Q===null&&(Q=w),c=Oe.get(Q),c.init(W),E.push(c),Q.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(c.pushLight(X),X.castShadow&&c.pushShadow(X))}),w!==Q&&w.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(c.pushLight(X),X.castShadow&&c.pushShadow(X))}),c.setupLights();const ee=new Set;return w.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const ue=X.material;if(ue)if(Array.isArray(ue))for(let ye=0;ye<ue.length;ye++){const Pe=ue[ye];dt(Pe,Q,X),ee.add(Pe)}else dt(ue,Q,X),ee.add(ue)}),c=E.pop(),ee},this.compileAsync=function(w,W,Q=null){const ee=this.compile(w,W,Q);return new Promise(X=>{function ue(){if(ee.forEach(function(ye){fe.get(ye).currentProgram.isReady()&&ee.delete(ye)}),ee.size===0){X(w);return}setTimeout(ue,10)}oe.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let st=null;function Rn(w){st&&st(w)}function vn(){ei.stop()}function ha(){ei.start()}const ei=new Zc;ei.setAnimationLoop(Rn),typeof self<"u"&&ei.setContext(self),this.setAnimationLoop=function(w){st=w,he.setAnimationLoop(w),w===null?ei.stop():ei.start()},he.addEventListener("sessionstart",vn),he.addEventListener("sessionend",ha),this.render=function(w,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(he.cameraAutoUpdate===!0&&he.updateCamera(W),W=he.getCamera()),w.isScene===!0&&w.onBeforeRender(S,w,W,R),c=Oe.get(w,E.length),c.init(W),E.push(c),L.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),A.setFromProjectionMatrix(L,En,W.reversedDepth),x=this.localClippingEnabled,Y=pe.init(this.clippingPlanes,x),m=te.get(w,v.length),m.init(),v.push(m),he.enabled===!0&&he.isPresenting===!0){const ue=S.xr.getDepthSensingMesh();ue!==null&&_s(ue,W,-1/0,S.sortObjects)}_s(w,W,0,S.sortObjects),m.finish(),S.sortObjects===!0&&m.sort(se,me),J=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,J&&Ne.addToRenderList(m,w),this.info.render.frame++,Y===!0&&pe.beginShadows();const Q=c.state.shadowsArray;Ue.render(Q,w,W),Y===!0&&pe.endShadows(),this.info.autoReset===!0&&this.info.reset();const ee=m.opaque,X=m.transmissive;if(c.setupLights(),W.isArrayCamera){const ue=W.cameras;if(X.length>0)for(let ye=0,Pe=ue.length;ye<Pe;ye++){const Te=ue[ye];pa(ee,X,w,Te)}J&&Ne.render(w);for(let ye=0,Pe=ue.length;ye<Pe;ye++){const Te=ue[ye];fa(m,w,Te,Te.viewport)}}else X.length>0&&pa(ee,X,w,W),J&&Ne.render(w),fa(m,w,W);R!==null&&I===0&&(Ce.updateMultisampleRenderTarget(R),Ce.updateRenderTargetMipmap(R)),w.isScene===!0&&w.onAfterRender(S,w,W),xe.resetDefaultState(),y=-1,M=null,E.pop(),E.length>0?(c=E[E.length-1],Y===!0&&pe.setGlobalState(S.clippingPlanes,c.state.camera)):c=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function _s(w,W,Q,ee){if(w.visible===!1)return;if(w.layers.test(W.layers)){if(w.isGroup)Q=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(W);else if(w.isLight)c.pushLight(w),w.castShadow&&c.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||A.intersectsSprite(w)){ee&&F.setFromMatrixPosition(w.matrixWorld).applyMatrix4(L);const ye=K.update(w),Pe=w.material;Pe.visible&&m.push(w,ye,Pe,Q,F.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||A.intersectsObject(w))){const ye=K.update(w),Pe=w.material;if(ee&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),F.copy(w.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),F.copy(ye.boundingSphere.center)),F.applyMatrix4(w.matrixWorld).applyMatrix4(L)),Array.isArray(Pe)){const Te=ye.groups;for(let He=0,Ye=Te.length;He<Ye;He++){const ze=Te[He],tt=Pe[ze.materialIndex];tt&&tt.visible&&m.push(w,ye,tt,Q,F.z,ze)}}else Pe.visible&&m.push(w,ye,Pe,Q,F.z,null)}}const ue=w.children;for(let ye=0,Pe=ue.length;ye<Pe;ye++)_s(ue[ye],W,Q,ee)}function fa(w,W,Q,ee){const X=w.opaque,ue=w.transmissive,ye=w.transparent;c.setupLightsView(Q),Y===!0&&pe.setGlobalState(S.clippingPlanes,Q),ee&&ae.viewport(U.copy(ee)),X.length>0&&yr(X,W,Q),ue.length>0&&yr(ue,W,Q),ye.length>0&&yr(ye,W,Q),ae.buffers.depth.setTest(!0),ae.buffers.depth.setMask(!0),ae.buffers.color.setMask(!0),ae.setPolygonOffset(!1)}function pa(w,W,Q,ee){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;c.state.transmissionRenderTarget[ee.id]===void 0&&(c.state.transmissionRenderTarget[ee.id]=new pn(1,1,{generateMipmaps:!0,type:oe.has("EXT_color_buffer_half_float")||oe.has("EXT_color_buffer_float")?gi:wn,minFilter:fi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:it.workingColorSpace}));const ue=c.state.transmissionRenderTarget[ee.id],ye=ee.viewport||U;ue.setSize(ye.z*S.transmissionResolutionScale,ye.w*S.transmissionResolutionScale);const Pe=S.getRenderTarget(),Te=S.getActiveCubeFace(),He=S.getActiveMipmapLevel();S.setRenderTarget(ue),S.getClearColor($),B=S.getClearAlpha(),B<1&&S.setClearColor(16777215,.5),S.clear(),J&&Ne.render(Q);const Ye=S.toneMapping;S.toneMapping=$n;const ze=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),c.setupLightsView(ee),Y===!0&&pe.setGlobalState(S.clippingPlanes,ee),yr(w,Q,ee),Ce.updateMultisampleRenderTarget(ue),Ce.updateRenderTargetMipmap(ue),oe.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let at=0,gt=W.length;at<gt;at++){const ht=W[at],lt=ht.object,ke=ht.geometry,pt=ht.material,nt=ht.group;if(pt.side===on&&lt.layers.test(ee.layers)){const $t=pt.side;pt.side=zt,pt.needsUpdate=!0,ma(lt,Q,ee,ke,pt,nt),pt.side=$t,pt.needsUpdate=!0,tt=!0}}tt===!0&&(Ce.updateMultisampleRenderTarget(ue),Ce.updateRenderTargetMipmap(ue))}S.setRenderTarget(Pe,Te,He),S.setClearColor($,B),ze!==void 0&&(ee.viewport=ze),S.toneMapping=Ye}function yr(w,W,Q){const ee=W.isScene===!0?W.overrideMaterial:null;for(let X=0,ue=w.length;X<ue;X++){const ye=w[X],Pe=ye.object,Te=ye.geometry,He=ye.group;let Ye=ye.material;Ye.allowOverride===!0&&ee!==null&&(Ye=ee),Pe.layers.test(Q.layers)&&ma(Pe,W,Q,Te,Ye,He)}}function ma(w,W,Q,ee,X,ue){w.onBeforeRender(S,W,Q,ee,X,ue),w.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),X.onBeforeRender(S,W,Q,ee,w,ue),X.transparent===!0&&X.side===on&&X.forceSinglePass===!1?(X.side=zt,X.needsUpdate=!0,S.renderBufferDirect(Q,W,ee,X,w,ue),X.side=Zn,X.needsUpdate=!0,S.renderBufferDirect(Q,W,ee,X,w,ue),X.side=on):S.renderBufferDirect(Q,W,ee,X,w,ue),w.onAfterRender(S,W,Q,ee,X,ue)}function Sr(w,W,Q){W.isScene!==!0&&(W=H);const ee=fe.get(w),X=c.state.lights,ue=c.state.shadowsArray,ye=X.state.version,Pe=ie.getParameters(w,X.state,ue,W,Q),Te=ie.getProgramCacheKey(Pe);let He=ee.programs;ee.environment=w.isMeshStandardMaterial?W.environment:null,ee.fog=W.fog,ee.envMap=(w.isMeshStandardMaterial?xt:Tt).get(w.envMap||ee.environment),ee.envMapRotation=ee.environment!==null&&w.envMap===null?W.environmentRotation:w.envMapRotation,He===void 0&&(w.addEventListener("dispose",re),He=new Map,ee.programs=He);let Ye=He.get(Te);if(Ye!==void 0){if(ee.currentProgram===Ye&&ee.lightsStateVersion===ye)return _a(w,Pe),Ye}else Pe.uniforms=ie.getUniforms(w),w.onBeforeCompile(Pe,S),Ye=ie.acquireProgram(Pe,Te),He.set(Te,Ye),ee.uniforms=Pe.uniforms;const ze=ee.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(ze.clippingPlanes=pe.uniform),_a(w,Pe),ee.needsLights=fl(w),ee.lightsStateVersion=ye,ee.needsLights&&(ze.ambientLightColor.value=X.state.ambient,ze.lightProbe.value=X.state.probe,ze.directionalLights.value=X.state.directional,ze.directionalLightShadows.value=X.state.directionalShadow,ze.spotLights.value=X.state.spot,ze.spotLightShadows.value=X.state.spotShadow,ze.rectAreaLights.value=X.state.rectArea,ze.ltc_1.value=X.state.rectAreaLTC1,ze.ltc_2.value=X.state.rectAreaLTC2,ze.pointLights.value=X.state.point,ze.pointLightShadows.value=X.state.pointShadow,ze.hemisphereLights.value=X.state.hemi,ze.directionalShadowMap.value=X.state.directionalShadowMap,ze.directionalShadowMatrix.value=X.state.directionalShadowMatrix,ze.spotShadowMap.value=X.state.spotShadowMap,ze.spotLightMatrix.value=X.state.spotLightMatrix,ze.spotLightMap.value=X.state.spotLightMap,ze.pointShadowMap.value=X.state.pointShadowMap,ze.pointShadowMatrix.value=X.state.pointShadowMatrix),ee.currentProgram=Ye,ee.uniformsList=null,Ye}function ga(w){if(w.uniformsList===null){const W=w.currentProgram.getUniforms();w.uniformsList=Jr.seqWithValue(W.seq,w.uniforms)}return w.uniformsList}function _a(w,W){const Q=fe.get(w);Q.outputColorSpace=W.outputColorSpace,Q.batching=W.batching,Q.batchingColor=W.batchingColor,Q.instancing=W.instancing,Q.instancingColor=W.instancingColor,Q.instancingMorph=W.instancingMorph,Q.skinning=W.skinning,Q.morphTargets=W.morphTargets,Q.morphNormals=W.morphNormals,Q.morphColors=W.morphColors,Q.morphTargetsCount=W.morphTargetsCount,Q.numClippingPlanes=W.numClippingPlanes,Q.numIntersection=W.numClipIntersection,Q.vertexAlphas=W.vertexAlphas,Q.vertexTangents=W.vertexTangents,Q.toneMapping=W.toneMapping}function dl(w,W,Q,ee,X){W.isScene!==!0&&(W=H),Ce.resetTextureUnits();const ue=W.fog,ye=ee.isMeshStandardMaterial?W.environment:null,Pe=R===null?S.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:_i,Te=(ee.isMeshStandardMaterial?xt:Tt).get(ee.envMap||ye),He=ee.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,Ye=!!Q.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),ze=!!Q.morphAttributes.position,tt=!!Q.morphAttributes.normal,at=!!Q.morphAttributes.color;let gt=$n;ee.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(gt=S.toneMapping);const ht=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,lt=ht!==void 0?ht.length:0,ke=fe.get(ee),pt=c.state.lights;if(Y===!0&&(x===!0||w!==M)){const Ft=w===M&&ee.id===y;pe.setState(ee,w,Ft)}let nt=!1;ee.version===ke.__version?(ke.needsLights&&ke.lightsStateVersion!==pt.state.version||ke.outputColorSpace!==Pe||X.isBatchedMesh&&ke.batching===!1||!X.isBatchedMesh&&ke.batching===!0||X.isBatchedMesh&&ke.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&ke.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&ke.instancing===!1||!X.isInstancedMesh&&ke.instancing===!0||X.isSkinnedMesh&&ke.skinning===!1||!X.isSkinnedMesh&&ke.skinning===!0||X.isInstancedMesh&&ke.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&ke.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&ke.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&ke.instancingMorph===!1&&X.morphTexture!==null||ke.envMap!==Te||ee.fog===!0&&ke.fog!==ue||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==pe.numPlanes||ke.numIntersection!==pe.numIntersection)||ke.vertexAlphas!==He||ke.vertexTangents!==Ye||ke.morphTargets!==ze||ke.morphNormals!==tt||ke.morphColors!==at||ke.toneMapping!==gt||ke.morphTargetsCount!==lt)&&(nt=!0):(nt=!0,ke.__version=ee.version);let $t=ke.currentProgram;nt===!0&&($t=Sr(ee,W,X));let yi=!1,Kt=!1,er=!1;const mt=$t.getUniforms(),tn=ke.uniforms;if(ae.useProgram($t.program)&&(yi=!0,Kt=!0,er=!0),ee.id!==y&&(y=ee.id,Kt=!0),yi||M!==w){ae.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),mt.setValue(C,"projectionMatrix",w.projectionMatrix),mt.setValue(C,"viewMatrix",w.matrixWorldInverse);const Gt=mt.map.cameraPosition;Gt!==void 0&&Gt.setValue(C,N.setFromMatrixPosition(w.matrixWorld)),ne.logarithmicDepthBuffer&&mt.setValue(C,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&mt.setValue(C,"isOrthographic",w.isOrthographicCamera===!0),M!==w&&(M=w,Kt=!0,er=!0)}if(X.isSkinnedMesh){mt.setOptional(C,X,"bindMatrix"),mt.setOptional(C,X,"bindMatrixInverse");const Ft=X.skeleton;Ft&&(Ft.boneTexture===null&&Ft.computeBoneTexture(),mt.setValue(C,"boneTexture",Ft.boneTexture,Ce))}X.isBatchedMesh&&(mt.setOptional(C,X,"batchingTexture"),mt.setValue(C,"batchingTexture",X._matricesTexture,Ce),mt.setOptional(C,X,"batchingIdTexture"),mt.setValue(C,"batchingIdTexture",X._indirectTexture,Ce),mt.setOptional(C,X,"batchingColorTexture"),X._colorsTexture!==null&&mt.setValue(C,"batchingColorTexture",X._colorsTexture,Ce));const nn=Q.morphAttributes;if((nn.position!==void 0||nn.normal!==void 0||nn.color!==void 0)&&de.update(X,Q,$t),(Kt||ke.receiveShadow!==X.receiveShadow)&&(ke.receiveShadow=X.receiveShadow,mt.setValue(C,"receiveShadow",X.receiveShadow)),ee.isMeshGouraudMaterial&&ee.envMap!==null&&(tn.envMap.value=Te,tn.flipEnvMap.value=Te.isCubeTexture&&Te.isRenderTargetTexture===!1?-1:1),ee.isMeshStandardMaterial&&ee.envMap===null&&W.environment!==null&&(tn.envMapIntensity.value=W.environmentIntensity),Kt&&(mt.setValue(C,"toneMappingExposure",S.toneMappingExposure),ke.needsLights&&hl(tn,er),ue&&ee.fog===!0&&ce.refreshFogUniforms(tn,ue),ce.refreshMaterialUniforms(tn,ee,j,Z,c.state.transmissionRenderTarget[w.id]),Jr.upload(C,ga(ke),tn,Ce)),ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(Jr.upload(C,ga(ke),tn,Ce),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&mt.setValue(C,"center",X.center),mt.setValue(C,"modelViewMatrix",X.modelViewMatrix),mt.setValue(C,"normalMatrix",X.normalMatrix),mt.setValue(C,"modelMatrix",X.matrixWorld),ee.isShaderMaterial||ee.isRawShaderMaterial){const Ft=ee.uniformsGroups;for(let Gt=0,vs=Ft.length;Gt<vs;Gt++){const ti=Ft[Gt];Ke.update(ti,$t),Ke.bind(ti,$t)}}return $t}function hl(w,W){w.ambientLightColor.needsUpdate=W,w.lightProbe.needsUpdate=W,w.directionalLights.needsUpdate=W,w.directionalLightShadows.needsUpdate=W,w.pointLights.needsUpdate=W,w.pointLightShadows.needsUpdate=W,w.spotLights.needsUpdate=W,w.spotLightShadows.needsUpdate=W,w.rectAreaLights.needsUpdate=W,w.hemisphereLights.needsUpdate=W}function fl(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(w,W,Q){const ee=fe.get(w);ee.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),fe.get(w.texture).__webglTexture=W,fe.get(w.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:Q,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,W){const Q=fe.get(w);Q.__webglFramebuffer=W,Q.__useDefaultFramebuffer=W===void 0};const pl=C.createFramebuffer();this.setRenderTarget=function(w,W=0,Q=0){R=w,T=W,I=Q;let ee=!0,X=null,ue=!1,ye=!1;if(w){const Te=fe.get(w);if(Te.__useDefaultFramebuffer!==void 0)ae.bindFramebuffer(C.FRAMEBUFFER,null),ee=!1;else if(Te.__webglFramebuffer===void 0)Ce.setupRenderTarget(w);else if(Te.__hasExternalTextures)Ce.rebindTextures(w,fe.get(w.texture).__webglTexture,fe.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const ze=w.depthTexture;if(Te.__boundDepthTexture!==ze){if(ze!==null&&fe.has(ze)&&(w.width!==ze.image.width||w.height!==ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ce.setupDepthRenderbuffer(w)}}const He=w.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(ye=!0);const Ye=fe.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ye[W])?X=Ye[W][Q]:X=Ye[W],ue=!0):w.samples>0&&Ce.useMultisampledRTT(w)===!1?X=fe.get(w).__webglMultisampledFramebuffer:Array.isArray(Ye)?X=Ye[Q]:X=Ye,U.copy(w.viewport),z.copy(w.scissor),k=w.scissorTest}else U.copy(be).multiplyScalar(j).floor(),z.copy(Ge).multiplyScalar(j).floor(),k=Je;if(Q!==0&&(X=pl),ae.bindFramebuffer(C.FRAMEBUFFER,X)&&ee&&ae.drawBuffers(w,X),ae.viewport(U),ae.scissor(z),ae.setScissorTest(k),ue){const Te=fe.get(w.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+W,Te.__webglTexture,Q)}else if(ye){const Te=W;for(let He=0;He<w.textures.length;He++){const Ye=fe.get(w.textures[He]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+He,Ye.__webglTexture,Q,Te)}}else if(w!==null&&Q!==0){const Te=fe.get(w.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Te.__webglTexture,Q)}y=-1},this.readRenderTargetPixels=function(w,W,Q,ee,X,ue,ye,Pe=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=fe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ye!==void 0&&(Te=Te[ye]),Te){ae.bindFramebuffer(C.FRAMEBUFFER,Te);try{const He=w.textures[Pe],Ye=He.format,ze=He.type;if(!ne.textureFormatReadable(Ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ne.textureTypeReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=w.width-ee&&Q>=0&&Q<=w.height-X&&(w.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Pe),C.readPixels(W,Q,ee,X,Fe.convert(Ye),Fe.convert(ze),ue))}finally{const He=R!==null?fe.get(R).__webglFramebuffer:null;ae.bindFramebuffer(C.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(w,W,Q,ee,X,ue,ye,Pe=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=fe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ye!==void 0&&(Te=Te[ye]),Te)if(W>=0&&W<=w.width-ee&&Q>=0&&Q<=w.height-X){ae.bindFramebuffer(C.FRAMEBUFFER,Te);const He=w.textures[Pe],Ye=He.format,ze=He.type;if(!ne.textureFormatReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ne.textureTypeReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const tt=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,tt),C.bufferData(C.PIXEL_PACK_BUFFER,ue.byteLength,C.STREAM_READ),w.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Pe),C.readPixels(W,Q,ee,X,Fe.convert(Ye),Fe.convert(ze),0);const at=R!==null?fe.get(R).__webglFramebuffer:null;ae.bindFramebuffer(C.FRAMEBUFFER,at);const gt=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await ou(C,gt,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,tt),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,ue),C.deleteBuffer(tt),C.deleteSync(gt),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,W=null,Q=0){const ee=Math.pow(2,-Q),X=Math.floor(w.image.width*ee),ue=Math.floor(w.image.height*ee),ye=W!==null?W.x:0,Pe=W!==null?W.y:0;Ce.setTexture2D(w,0),C.copyTexSubImage2D(C.TEXTURE_2D,Q,0,0,ye,Pe,X,ue),ae.unbindTexture()};const ml=C.createFramebuffer(),gl=C.createFramebuffer();this.copyTextureToTexture=function(w,W,Q=null,ee=null,X=0,ue=null){ue===null&&(X!==0?(gr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ue=X,X=0):ue=0);let ye,Pe,Te,He,Ye,ze,tt,at,gt;const ht=w.isCompressedTexture?w.mipmaps[ue]:w.image;if(Q!==null)ye=Q.max.x-Q.min.x,Pe=Q.max.y-Q.min.y,Te=Q.isBox3?Q.max.z-Q.min.z:1,He=Q.min.x,Ye=Q.min.y,ze=Q.isBox3?Q.min.z:0;else{const nn=Math.pow(2,-X);ye=Math.floor(ht.width*nn),Pe=Math.floor(ht.height*nn),w.isDataArrayTexture?Te=ht.depth:w.isData3DTexture?Te=Math.floor(ht.depth*nn):Te=1,He=0,Ye=0,ze=0}ee!==null?(tt=ee.x,at=ee.y,gt=ee.z):(tt=0,at=0,gt=0);const lt=Fe.convert(W.format),ke=Fe.convert(W.type);let pt;W.isData3DTexture?(Ce.setTexture3D(W,0),pt=C.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(Ce.setTexture2DArray(W,0),pt=C.TEXTURE_2D_ARRAY):(Ce.setTexture2D(W,0),pt=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,W.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,W.unpackAlignment);const nt=C.getParameter(C.UNPACK_ROW_LENGTH),$t=C.getParameter(C.UNPACK_IMAGE_HEIGHT),yi=C.getParameter(C.UNPACK_SKIP_PIXELS),Kt=C.getParameter(C.UNPACK_SKIP_ROWS),er=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,ht.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,ht.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,He),C.pixelStorei(C.UNPACK_SKIP_ROWS,Ye),C.pixelStorei(C.UNPACK_SKIP_IMAGES,ze);const mt=w.isDataArrayTexture||w.isData3DTexture,tn=W.isDataArrayTexture||W.isData3DTexture;if(w.isDepthTexture){const nn=fe.get(w),Ft=fe.get(W),Gt=fe.get(nn.__renderTarget),vs=fe.get(Ft.__renderTarget);ae.bindFramebuffer(C.READ_FRAMEBUFFER,Gt.__webglFramebuffer),ae.bindFramebuffer(C.DRAW_FRAMEBUFFER,vs.__webglFramebuffer);for(let ti=0;ti<Te;ti++)mt&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,fe.get(w).__webglTexture,X,ze+ti),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,fe.get(W).__webglTexture,ue,gt+ti)),C.blitFramebuffer(He,Ye,ye,Pe,tt,at,ye,Pe,C.DEPTH_BUFFER_BIT,C.NEAREST);ae.bindFramebuffer(C.READ_FRAMEBUFFER,null),ae.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(X!==0||w.isRenderTargetTexture||fe.has(w)){const nn=fe.get(w),Ft=fe.get(W);ae.bindFramebuffer(C.READ_FRAMEBUFFER,ml),ae.bindFramebuffer(C.DRAW_FRAMEBUFFER,gl);for(let Gt=0;Gt<Te;Gt++)mt?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,nn.__webglTexture,X,ze+Gt):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,nn.__webglTexture,X),tn?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ft.__webglTexture,ue,gt+Gt):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Ft.__webglTexture,ue),X!==0?C.blitFramebuffer(He,Ye,ye,Pe,tt,at,ye,Pe,C.COLOR_BUFFER_BIT,C.NEAREST):tn?C.copyTexSubImage3D(pt,ue,tt,at,gt+Gt,He,Ye,ye,Pe):C.copyTexSubImage2D(pt,ue,tt,at,He,Ye,ye,Pe);ae.bindFramebuffer(C.READ_FRAMEBUFFER,null),ae.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else tn?w.isDataTexture||w.isData3DTexture?C.texSubImage3D(pt,ue,tt,at,gt,ye,Pe,Te,lt,ke,ht.data):W.isCompressedArrayTexture?C.compressedTexSubImage3D(pt,ue,tt,at,gt,ye,Pe,Te,lt,ht.data):C.texSubImage3D(pt,ue,tt,at,gt,ye,Pe,Te,lt,ke,ht):w.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,ue,tt,at,ye,Pe,lt,ke,ht.data):w.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,ue,tt,at,ht.width,ht.height,lt,ht.data):C.texSubImage2D(C.TEXTURE_2D,ue,tt,at,ye,Pe,lt,ke,ht);C.pixelStorei(C.UNPACK_ROW_LENGTH,nt),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,$t),C.pixelStorei(C.UNPACK_SKIP_PIXELS,yi),C.pixelStorei(C.UNPACK_SKIP_ROWS,Kt),C.pixelStorei(C.UNPACK_SKIP_IMAGES,er),ue===0&&W.generateMipmaps&&C.generateMipmap(pt),ae.unbindTexture()},this.initRenderTarget=function(w){fe.get(w).__webglFramebuffer===void 0&&Ce.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Ce.setTextureCube(w,0):w.isData3DTexture?Ce.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Ce.setTexture2DArray(w,0):Ce.setTexture2D(w,0),ae.unbindTexture()},this.resetState=function(){T=0,I=0,R=null,ae.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return En}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}}const Ee=1.6,Ae={FLOOR:"floor",COUNTER:"counter",CRATE:"crate",CHOPPING:"chopping",STOVE:"stove",SERVING:"serving",PLATE_RETURN:"plate_return",SINK:"sink",TRASH:"trash",CONVEYOR:"conveyor"},Cm={".":{type:Ae.FLOOR},"#":{type:Ae.COUNTER},C:{type:Ae.CHOPPING},S:{type:Ae.STOVE,initial:"pot"},F:{type:Ae.STOVE,initial:"pan"},T:{type:Ae.CRATE,ingredient:"tomato"},O:{type:Ae.CRATE,ingredient:"onion"},L:{type:Ae.CRATE,ingredient:"lettuce"},M:{type:Ae.CRATE,ingredient:"meat"},B:{type:Ae.CRATE,ingredient:"bun"},H:{type:Ae.CRATE,ingredient:"cheese"},P:{type:Ae.COUNTER,initial:"plate"},E:{type:Ae.COUNTER,initial:"extinguisher"},">":{type:Ae.CONVEYOR,conveyorDir:{x:1,z:0}},"<":{type:Ae.CONVEYOR,conveyorDir:{x:-1,z:0}},V:{type:Ae.SERVING},R:{type:Ae.PLATE_RETURN},W:{type:Ae.SINK},X:{type:Ae.TRASH}},pi=[{id:"bistro_sunlit",name:"Bistro Matahari",subtitle:"Sup & Salad Klasik",difficulty:1,duration:180,starThresholds:[140,280,420],recipes:["tomato_soup","onion_soup","garden_salad"],orderInterval:17,cookSpeedMult:1,theme:{name:"sunlit",skyTop:"#ffefd5",skyBottom:"#e76f51",wallColor:"#dfb88d",trimColor:"#4e2a16",floorA:"#e0c39a",floorB:"#b95331",counterBase:"#274c3a",counterTop:"#a86c34",sunColor:"#ffdfaa",sunIntensity:1.55,fillColor:"#6d94d6",fillIntensity:.32,hemiSky:"#ffe8c4",hemiGround:"#4a2e1b",accentGradient:["#f97316","#e11d48"]},grid:["#T#O#L#S#S#","#.........#","C.........P","C.........P","E.........V","X.........R","#W#W#P#P###"],spawns:[{col:3.5,row:2.5},{col:7.5,row:2.5},{col:3.5,row:4.5},{col:7.5,row:4.5}]},{id:"burger_express",name:"Burger Express",subtitle:"Sabuk Conveyor Cepat",difficulty:2,duration:180,starThresholds:[170,340,500],recipes:["classic_burger","cheese_burger","deluxe_burger"],orderInterval:16,cookSpeedMult:1.12,theme:{name:"diner",skyTop:"#dbeafe",skyBottom:"#f87171",wallColor:"#b8cbe0",trimColor:"#132743",floorA:"#d9e2ec",floorB:"#0284c7",counterBase:"#9a3412",counterTop:"#c68a47",sunColor:"#ffe9c2",sunIntensity:1.5,fillColor:"#60a5fa",fillIntensity:.36,hemiSky:"#dbeafe",hemiGround:"#3d2c32",accentGradient:["#06b6d4","#ea580c"]},grid:["#B#M#H#L#T##","#..........#","C...>>>>...F","C...<<<<...F","E..........V","X..........R","#W#W#P#P#P##"],spawns:[{col:2.5,row:1.8},{col:8.5,row:1.8},{col:2.5,row:4.6},{col:8.5,row:4.6}]},{id:"inferno_split",name:"Dapur Api Nusantara",subtitle:"Pulau Terbelah & Lempar",difficulty:3,duration:180,starThresholds:[190,380,560],recipes:["tomato_soup","garden_salad","cheese_burger","deluxe_burger"],orderInterval:15,cookSpeedMult:1.28,theme:{name:"sunset",skyTop:"#fca5a5",skyBottom:"#6d28d9",wallColor:"#cfab99",trimColor:"#361119",floorA:"#dbb895",floorB:"#581c3a",counterBase:"#1f2937",counterTop:"#b07239",sunColor:"#ffbe7d",sunIntensity:1.65,fillColor:"#8b5cf6",fillIntensity:.38,hemiSky:"#ffd9b3",hemiGround:"#2f1423",accentGradient:["#e11d48","#7c3aed"]},grid:["#T#O#L#M#B#H","#..........#","C....##....S","C....##....F","E....##....F","X..........V","R....PP....#","#W#W####P#P#"],spawns:[{col:2.5,row:2.5},{col:8.5,row:2.5},{col:2.5,row:5},{col:8.5,row:5}]}],ji=Object.fromEntries(pi.map(i=>[i.id,i]));function nl(i){const e=i.grid.length,t=i.grid[0].length,n=[];for(let r=0;r<e;r++){const s=i.grid[r];for(let o=0;o<t;o++){const a=s[o]||"#",u=Cm[a]||{type:Ae.COUNTER};n.push({col:o,row:r,x:(o-(t-1)/2)*Ee,z:(r-(e-1)/2)*Ee,type:u.type,ingredient:u.ingredient||null,conveyorDir:u.conveyorDir||null,initial:u.initial||null,item:null,fire:0,fireSpreadTimer:0,conveyorProgress:0})}}return{rows:e,cols:t,tiles:n}}function Pm(i,e,t,n){return{x:(i-(t-1)/2)*Ee,z:(e-(n-1)/2)*Ee}}const jn={tomato:{id:"tomato",name:"Tomat",color:"#ef4444",accent:"#fca5a5",choppable:!0,cookMethod:"pot",chopTime:1.9,cookTime:9,burnTime:10},onion:{id:"onion",name:"Bawang",color:"#f59e0b",accent:"#fde68a",choppable:!0,cookMethod:"pot",chopTime:1.9,cookTime:9,burnTime:10},lettuce:{id:"lettuce",name:"Selada",color:"#22c55e",accent:"#86efac",choppable:!0,cookMethod:null,chopTime:1.7,cookTime:0,burnTime:0},meat:{id:"meat",name:"Daging",color:"#b45309",accent:"#fdba74",choppable:!0,cookMethod:"pan",chopTime:2,cookTime:8.5,burnTime:9.5},bun:{id:"bun",name:"Roti",color:"#eab308",accent:"#fef08a",choppable:!1,cookMethod:null,chopTime:0,cookTime:0,burnTime:0},cheese:{id:"cheese",name:"Keju",color:"#facc15",accent:"#fef9c3",choppable:!0,cookMethod:null,chopTime:1.6,cookTime:0,burnTime:0}},il={tomato_soup:{id:"tomato_soup",name:"Sup Tomat",shortName:"Sup Tomat",points:60,timeLimit:65,kind:"soup",soupColor:"#e53935",requires:[{type:"tomato",state:"cooked"},{type:"tomato",state:"cooked"},{type:"tomato",state:"cooked"}],icons:["tomato","tomato","tomato"],badgeGradient:["#ff6b4a","#d92638"]},onion_soup:{id:"onion_soup",name:"Sup Bawang",shortName:"Sup Bawang",points:60,timeLimit:65,kind:"soup",soupColor:"#e6a23c",requires:[{type:"onion",state:"cooked"},{type:"onion",state:"cooked"},{type:"onion",state:"cooked"}],icons:["onion","onion","onion"],badgeGradient:["#ffb84d","#d97706"]},garden_salad:{id:"garden_salad",name:"Salad Segar",shortName:"Salad",points:50,timeLimit:55,kind:"salad",requires:[{type:"lettuce",state:"chopped"},{type:"tomato",state:"chopped"}],icons:["lettuce","tomato"],badgeGradient:["#34d399","#059669"]},classic_burger:{id:"classic_burger",name:"Burger Klasik",shortName:"Burger",points:70,timeLimit:70,kind:"burger",requires:[{type:"bun",state:"raw"},{type:"meat",state:"cooked"}],icons:["bun","meat"],badgeGradient:["#f59e0b","#b45309"]},cheese_burger:{id:"cheese_burger",name:"Cheeseburger",shortName:"Cheese Brg",points:85,timeLimit:75,kind:"burger",requires:[{type:"bun",state:"raw"},{type:"meat",state:"cooked"},{type:"cheese",state:"chopped"}],icons:["bun","meat","cheese"],badgeGradient:["#fbbf24","#ea580c"]},deluxe_burger:{id:"deluxe_burger",name:"Burger Spesial",shortName:"Deluxe Brg",points:110,timeLimit:85,kind:"burger",requires:[{type:"bun",state:"raw"},{type:"meat",state:"cooked"},{type:"cheese",state:"chopped"},{type:"lettuce",state:"chopped"},{type:"tomato",state:"chopped"}],icons:["bun","meat","cheese","lettuce","tomato"],badgeGradient:["#fb7185","#f59e0b"]}};function gc(i){return i.map(e=>`${e.type}:${e.state}`).sort().join("|")}function Im(i,e){if(!i||i.kind!=="plate"||i.dirty||!i.contents.length)return!1;const t=il[e];return t?gc(i.contents)===gc(t.requires):!1}function _c(i,e){if(!i||!e||e.kind!=="ingredient"||i.burned||e.state!=="chopped")return!1;const t=jn[e.type];return t?i.kind==="pot"?!(t.cookMethod!=="pot"||i.ingredients.length>=3||i.ingredients.length>0&&i.ingredients[0].type!==e.type):i.kind==="pan"?!(t.cookMethod!=="pan"||i.ingredients.length>=1):!1:!1}function qo(i,e,t){if(!i||i.kind!=="plate"||i.dirty||t==="burned")return!1;const n=i.contents.some(o=>(o.type==="tomato"||o.type==="onion")&&o.state==="cooked"),r=(e==="tomato"||e==="onion")&&t==="cooked";if(n||r)return!(!r||i.contents.length>=3||i.contents.length>0&&i.contents[0].type!==e);const s=jn[e];return!(!s||s.choppable&&t==="raw"||s.cookMethod==="pan"&&t!=="cooked"||i.contents.some(o=>o.type===e)||i.contents.length>=5)}function vc(i,e){if(!i||!e||e.kind!=="plate"||e.dirty||i.burned||i.cookProgress<1)return!1;if(i.kind==="pot")return!(i.ingredients.length<3||e.contents.length>0);if(i.kind==="pan"){if(i.ingredients.length<1)return!1;const t=i.ingredients[0];return qo(e,t.type,"cooked")}return!1}function Lm(i){if(!i||!i.ingredients.length)return 9;const e=jn[i.ingredients[0].type];return e?e.cookTime:9}function Dm(i){if(!i||!i.ingredients.length)return 10;const e=jn[i.ingredients[0].type];return e?e.burnTime:10}const Um=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`;function cr(i,e={},t={}){return new _n({vertexShader:Um,fragmentShader:i,uniforms:e,depthTest:!1,depthWrite:!1,...t})}class Nm{constructor(e,t,n){this.r=e,this.quad=new O(new Qt(2,2)),this.quad.frustumCulled=!1,this.qs=new sa,this.qs.add(this.quad),this.qc=new ia,this.aoMat=cr(`
      precision highp float;
      varying vec2 vUv;
      uniform sampler2D uDepth;
      uniform vec2 uPx;
      uniform float uNear;
      uniform float uFar;
      float lin(float z) {
        return (2.0 * uNear * uFar) / (uFar + uNear - (z * 2.0 - 1.0) * (uFar - uNear));
      }
      void main() {
        float d0 = lin(texture2D(uDepth, vUv).r);
        if (d0 >= uFar * 0.9) { gl_FragColor = vec4(1.0); return; }
        float occ = 0.0;
        vec2 dirs[8];
        dirs[0] = vec2(1.0, 0.0); dirs[1] = vec2(-1.0, 0.0);
        dirs[2] = vec2(0.0, 1.0); dirs[3] = vec2(0.0, -1.0);
        dirs[4] = vec2(0.7, 0.7); dirs[5] = vec2(-0.7, 0.7);
        dirs[6] = vec2(0.7, -0.7); dirs[7] = vec2(-0.7, -0.7);
        float radius = clamp(32.0 / max(d0, 4.0), 1.8, 7.5);
        for (int i = 0; i < 8; i++) {
          float ds = lin(texture2D(uDepth, vUv + dirs[i] * uPx * radius).r);
          float diff = d0 - ds;
          if (diff > 0.05 && diff < 1.65) {
            occ += smoothstep(0.05, 0.32, diff) * (1.0 - smoothstep(0.65, 1.65, diff));
          }
        }
        float ao = clamp(1.0 - occ * 0.165, 0.36, 1.0);
        gl_FragColor = vec4(ao, ao, ao, 1.0);
      }`,{uDepth:{value:null},uPx:{value:new Ie},uNear:{value:.5},uFar:{value:90}}),this.downMat=cr(`
      precision highp float;
      varying vec2 vUv;
      uniform sampler2D uC;
      uniform vec2 uPx;
      uniform float uFirst;
      vec3 tap(vec2 o) {
        vec3 c = min(texture2D(uC, vUv + o * uPx).rgb, vec3(16.0));
        if (uFirst > 0.5) {
          float lum = max(c.r, max(c.g, c.b));
          c *= smoothstep(1.65, 2.85, lum);
        }
        return c;
      }
      void main() {
        vec3 col = tap(vec2(0.0)) * 0.25
          + (tap(vec2(1.0, 1.0)) + tap(vec2(-1.0, 1.0)) + tap(vec2(1.0, -1.0)) + tap(vec2(-1.0, -1.0))) * 0.125
          + (tap(vec2(2.0, 0.0)) + tap(vec2(-2.0, 0.0)) + tap(vec2(0.0, 2.0)) + tap(vec2(0.0, -2.0))) * 0.0625;
        gl_FragColor = vec4(col, 1.0);
      }`,{uC:{value:null},uPx:{value:new Ie},uFirst:{value:0}}),this.upMat=cr(`
      precision highp float;
      varying vec2 vUv;
      uniform sampler2D uC;
      uniform vec2 uPx;
      void main() {
        vec3 s = texture2D(uC, vUv).rgb * 4.0;
        s += (texture2D(uC, vUv + vec2(1.0, 0.0) * uPx).rgb + texture2D(uC, vUv + vec2(-1.0, 0.0) * uPx).rgb +
              texture2D(uC, vUv + vec2(0.0, 1.0) * uPx).rgb + texture2D(uC, vUv + vec2(0.0, -1.0) * uPx).rgb) * 2.0;
        s += texture2D(uC, vUv + vec2(1.0, 1.0) * uPx).rgb + texture2D(uC, vUv + vec2(-1.0, 1.0) * uPx).rgb +
             texture2D(uC, vUv + vec2(1.0, -1.0) * uPx).rgb + texture2D(uC, vUv + vec2(-1.0, -1.0) * uPx).rgb;
        gl_FragColor = vec4(s / 16.0 * 0.88, 1.0);
      }`,{uC:{value:null},uPx:{value:new Ie}},{transparent:!0,blending:to}),this.finalMat=cr(`
      precision highp float;
      varying vec2 vUv;
      uniform sampler2D uC;
      uniform sampler2D uB;
      uniform sampler2D uAO;
      uniform float uBloom;
      uniform float uExposure;
      uniform float uTime;
      uniform float uPanic;

      vec3 agxDefaultContrastApprox(vec3 x) {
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

      vec3 agxTone(vec3 col) {
        const mat3 inset = mat3(
          0.84247906, 0.04232824, 0.04237565,
          0.0784336,  0.87846864, 0.0784336,
          0.07922375, 0.07916613, 0.87914297
        );
        const mat3 outset = mat3(
           1.1968790, -0.05289685, -0.05297164,
          -0.09802088, 1.15190313, -0.09804345,
          -0.09902974,-0.09896118,  1.15107368
        );
        col = inset * max(col, vec3(0.0));
        col = clamp(log2(max(col, vec3(1e-6))), -12.47393, 4.026069);
        col = (col - (-12.47393)) / (4.026069 - (-12.47393));
        col = agxDefaultContrastApprox(col);
        col = outset * col;
        return clamp(col, 0.0, 1.0);
      }

      void main() {
        vec2 d = vUv - 0.5;
        vec3 col = texture2D(uC, vUv).rgb;
        float ao = texture2D(uAO, vUv).r;
        col *= mix(1.0, ao, 0.9);
        col += texture2D(uB, vUv).rgb * uBloom;

        col = agxTone(col * uExposure);
        // Linear -> sRGB
        col = mix(col * 12.92, 1.055 * pow(max(col, vec3(1e-5)), vec3(1.0 / 2.4)) - 0.055, step(vec3(0.0031308), col));

        // Rich Pixar/Overcooked vibrance + crisp warm-cool split-tone color grading
        float lum = dot(col, vec3(0.2126, 0.7152, 0.0722));
        float satBoost = 1.32 - 0.1 * lum;
        col = mix(vec3(lum), col, satBoost);
        vec3 shadowTint = vec3(-0.028, -0.014, 0.036);
        vec3 highlightTint = vec3(0.044, 0.016, -0.030);
        col += mix(shadowTint, highlightTint, smoothstep(0.16, 0.76, lum));

        // Punchy filmic S-curve contrast
        col = mix(col, col * col * (3.0 - 2.0 * col), 0.56);

        // Cozy vignette (pulses softly red during final 30s panic!)
        float vig = dot(d * vec2(1.04, 1.1), d * vec2(1.04, 1.1));
        float vigAmt = vig * 0.48;
        vec3 vigCol = mix(vec3(0.04, 0.015, 0.01), vec3(0.68, 0.06, 0.05), uPanic * (0.45 + 0.35 * sin(uTime * 6.5)));
        col = mix(col, vigCol, clamp(vigAmt + uPanic * vig * 0.45, 0.0, 0.65));

        gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
      }`,{uC:{value:null},uB:{value:null},uAO:{value:null},uBloom:{value:.16},uExposure:{value:.58},uTime:{value:0},uPanic:{value:0}}),this.fxaaMat=cr(`
      precision highp float;
      varying vec2 vUv;
      uniform sampler2D uC;
      uniform vec2 uPx;
      float luma(vec3 c) { return dot(c, vec3(0.299, 0.587, 0.114)); }
      void main() {
        vec3 m = texture2D(uC, vUv).rgb;
        float M = luma(m);
        float a = luma(texture2D(uC, vUv + vec2(-1.0, -1.0) * uPx).rgb);
        float b = luma(texture2D(uC, vUv + vec2(1.0, -1.0) * uPx).rgb);
        float c = luma(texture2D(uC, vUv + vec2(-1.0, 1.0) * uPx).rgb);
        float d = luma(texture2D(uC, vUv + vec2(1.0, 1.0) * uPx).rgb);
        float mn = min(M, min(min(a, b), min(c, d)));
        float mx = max(M, max(max(a, b), max(c, d)));
        if (mx - mn < max(0.04, mx * 0.09)) { gl_FragColor = vec4(m, 1.0); return; }
        vec2 g = vec2(-((a + b) - (c + d)), (a + c) - (b + d));
        float r = max((a + b + c + d) * 0.03125, 0.0078);
        g = clamp(g / (min(abs(g.x), abs(g.y)) + r), -8.0, 8.0) * uPx;
        vec3 A = 0.5 * (texture2D(uC, vUv - g / 6.0).rgb + texture2D(uC, vUv + g / 6.0).rgb);
        vec3 B = A * 0.5 + 0.25 * (texture2D(uC, vUv - g * 0.5).rgb + texture2D(uC, vUv + g * 0.5).rgb);
        float q = luma(B);
        gl_FragColor = vec4((q < mn || q > mx) ? A : B, 1.0);
      }`,{uC:{value:null},uPx:{value:new Ie}}),this.allTargets=[],this.usePost=!0,this.resize(t,n)}blit(e,t){this.quad.material=e,this.r.setRenderTarget(t),this.r.render(this.qs,this.qc)}resize(e,t){for(const s of this.allTargets)s.dispose();this.w=Math.max(2,Math.floor(e)),this.h=Math.max(2,Math.floor(t));const n={type:gi,depthBuffer:!1,minFilter:Rt,magFilter:Rt},r=new aa(this.w,this.h,Jn);this.A=new pn(this.w,this.h,{type:gi,depthTexture:r,minFilter:Rt,magFilter:Rt}),this.C=new pn(Math.max(2,this.w>>1),Math.max(2,this.h>>1),{depthBuffer:!1,minFilter:Rt,magFilter:Rt}),this.D=new pn(this.w,this.h,{depthBuffer:!1,minFilter:Rt,magFilter:Rt}),this.M=[1,2,3,4,5].map(s=>new pn(Math.max(2,this.w>>s),Math.max(2,this.h>>s),n)),this.allTargets=[this.A,this.C,this.D,...this.M]}render(e,t,n,r=0){if(!this.usePost){this.r.setRenderTarget(null),this.r.render(e,t);return}const{r:s,A:o,C:a,D:u,M:l}=this;s.autoClear=!0,s.setRenderTarget(o),s.clear(),s.render(e,t),this.aoMat.uniforms.uDepth.value=o.depthTexture,this.aoMat.uniforms.uPx.value.set(1/a.width,1/a.height),this.aoMat.uniforms.uNear.value=t.near,this.aoMat.uniforms.uFar.value=t.far,this.blit(this.aoMat,a);let h=o;for(let f=0;f<l.length;f++)this.downMat.uniforms.uC.value=h.texture,this.downMat.uniforms.uPx.value.set(1/h.width,1/h.height),this.downMat.uniforms.uFirst.value=f===0?1:0,this.blit(this.downMat,l[f]),h=l[f];for(let f=l.length-1;f>0;f--)this.upMat.uniforms.uC.value=l[f].texture,this.upMat.uniforms.uPx.value.set(1/l[f].width,1/l[f].height),this.blit(this.upMat,l[f-1]);const d=this.finalMat.uniforms;d.uC.value=o.texture,d.uB.value=l[0].texture,d.uAO.value=a.texture,d.uTime.value=n,d.uPanic.value=r,this.blit(this.finalMat,u),this.fxaaMat.uniforms.uC.value=u.texture,this.fxaaMat.uniforms.uPx.value.set(1/this.w,1/this.h),this.blit(this.fxaaMat,null)}}function ms(i){let e=i>>>0;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Xt(i,e){const t=document.createElement("canvas");return t.width=i,t.height=e,[t,t.getContext("2d")]}function qt(i,e=!1,t=1,n=1){const r=new Bu(i);return r.wrapS=dr,r.wrapT=dr,r.repeat.set(t,n),e&&(r.colorSpace=Jt),r.anisotropy=8,r}function Fm(i="#c88c4b",e=11){const[n,r]=Xt(512,512),[s,o]=Xt(512,512),[a,u]=Xt(512,512),l=ms(e);r.fillStyle=i,r.fillRect(0,0,512,512),o.fillStyle="#808080",o.fillRect(0,0,512,512),u.fillStyle="#9e9e9e",u.fillRect(0,0,512,512);const h=6,d=512/h;for(let f=0;f<h;f++){const p=f*d,_=(l()-.5)*26;r.fillStyle=`rgba(${_>0?255:40}, ${_>0?225:20}, ${_>0?170:10}, ${Math.abs(_)/190})`,r.fillRect(0,p,512,d);const g=Math.round(118+l()*58);u.fillStyle=`rgb(${g},${g},${g})`,u.fillRect(0,p,512,d);for(let m=0;m<65;m++){const c=p+l()*d,v=l()<.65;r.strokeStyle=v?`rgba(74, 38, 12, ${.08+l()*.14})`:`rgba(255, 224, 178, ${.06+l()*.11})`,r.lineWidth=1+l()*2.5,r.beginPath(),r.moveTo(0,c);const E=(l()-.5)*6;r.bezierCurveTo(512*.33,c+E,512*.66,c-E,512,c+(l()-.5)*2),r.stroke(),o.strokeStyle=v?"rgba(95,95,95,0.35)":"rgba(155,155,155,0.3)",o.lineWidth=1.2,o.stroke()}r.fillStyle="rgba(42, 22, 10, 0.5)",r.fillRect(0,p,512,3),o.fillStyle="#202020",o.fillRect(0,p,512,4),u.fillStyle="#efefef",u.fillRect(0,p,512,4)}return{map:qt(n,!0),bumpMap:qt(s,!1),roughnessMap:qt(a,!1)}}function Om(i="#f5e8d3",e="#d97b54",t=23){const[r,s]=Xt(512,512),[o,a]=Xt(512,512),[u,l]=Xt(512,512),h=ms(t),d=512/2,f=(p,_,g)=>{s.fillStyle=g,s.fillRect(p,_,d,d);for(let v=0;v<90;v++){const E=h()<.5;s.fillStyle=E?`rgba(60,40,30,${.02+h()*.04})`:`rgba(255,255,255,${.03+h()*.05})`;const S=4+h()*14;s.fillRect(p+h()*(d-S),_+h()*(d-S),S,S)}const m=s.createRadialGradient(p+d*.5,_+d*.5,d*.1,p+d*.5,_+d*.5,d*.72);m.addColorStop(0,"rgba(255,255,255,0.08)"),m.addColorStop(1,"rgba(30,18,12,0.09)"),s.fillStyle=m,s.fillRect(p,_,d,d),a.fillStyle="#cfcfcf",a.fillRect(p+8,_+8,d-16,d-16);const c=Math.round(78+h()*28);l.fillStyle=`rgb(${c},${c},${c})`,l.fillRect(p+6,_+6,d-12,d-12)};return s.fillStyle="#8b7b6b",s.fillRect(0,0,512,512),a.fillStyle="#252525",a.fillRect(0,0,512,512),l.fillStyle="#f0f0f0",l.fillRect(0,0,512,512),f(5,5,i),f(d+5,5,e),f(5,d+5,e),f(d+5,d+5,i),{map:qt(r,!0),bumpMap:qt(o,!1),roughnessMap:qt(u,!1)}}function Bm(i=31){const[t,n]=Xt(256,256),[r,s]=Xt(256,256),[o,a]=Xt(256,256),u=ms(i);n.fillStyle="#cfd6de",n.fillRect(0,0,256,256),s.fillStyle="#808080",s.fillRect(0,0,256,256),a.fillStyle="#5c5c5c",a.fillRect(0,0,256,256);for(let l=0;l<420;l++){const h=u()*256,d=u()<.5;n.fillStyle=d?"rgba(255,255,255,0.08)":"rgba(60,72,88,0.08)",n.fillRect(0,h,256,1+u()*1.4),s.fillStyle=d?"rgba(155,155,155,0.3)":"rgba(95,95,95,0.3)",s.fillRect(0,h,256,1);const f=Math.round(58+u()*48);a.fillStyle=`rgb(${f},${f},${f})`,a.fillRect(0,h,256,1.5)}return{map:qt(t,!0),bumpMap:qt(r,!1),roughnessMap:qt(o,!1)}}function zm(i=44){const[t,n]=Xt(256,256),[r,s]=Xt(256,256),o=ms(i);n.fillStyle="#b97a3e",n.fillRect(0,0,256,256),s.fillStyle="#8c8c8c",s.fillRect(0,0,256,256);for(let a=0;a<4;a++){const u=a*64;n.fillStyle=`rgba(${a%2?255:50}, ${a%2?210:25}, 12, 0.08)`,n.fillRect(0,u,256,256/4);for(let l=0;l<18;l++)n.fillStyle=`rgba(60, 30, 8, ${.06+o()*.1})`,n.fillRect(0,u+o()*(256/4),256,1.5);n.fillStyle="#4a2912",n.fillRect(0,u,256,4),s.fillStyle="#181818",s.fillRect(0,u,256,5)}n.strokeStyle="#8c5523",n.lineWidth=22,n.strokeRect(11,11,234,234),s.strokeStyle="#d8d8d8",s.lineWidth=22,s.strokeRect(11,11,234,234);for(const[a,u]of[[22,22],[234,22],[22,234],[234,234]])n.fillStyle="#333b44",n.beginPath(),n.arc(a,u,6,0,Math.PI*2),n.fill();return{map:qt(t,!0),bumpMap:qt(r,!1)}}function km(){const[e,t]=Xt(256,256),[n,r]=Xt(256,256);t.fillStyle="#2c333d",t.fillRect(0,0,256,256),r.fillStyle="#606060",r.fillRect(0,0,256,256);for(let s=0;s<256;s+=32)t.fillStyle="#1e242c",t.fillRect(s,0,8,256),r.fillStyle="#222222",r.fillRect(s,0,8,256);t.strokeStyle="#fbbf24",t.lineWidth=14,t.lineCap="round",t.lineJoin="round";for(let s=-32;s<320;s+=128)t.beginPath(),t.moveTo(s+28,256*.24),t.lineTo(s+76,256*.5),t.lineTo(s+28,256*.76),t.stroke();return{map:qt(e,!0),bumpMap:qt(n,!1)}}function Gm(i="#e11d48",e="#fff7ed"){const[n,r]=Xt(256,256),s=6,o=256/s;for(let u=0;u<s;u++)r.fillStyle=u%2===0?i:e,r.fillRect(u*o,0,o+1,256);const a=r.createLinearGradient(0,0,0,256);return a.addColorStop(0,"rgba(255,255,255,0.18)"),a.addColorStop(1,"rgba(40,12,12,0.18)"),r.fillStyle=a,r.fillRect(0,0,256,256),{map:qt(n,!0)}}function Hm(i){const e=new Wo(i);e.compileEquirectangularShader();const t=new sa,n=new O(new Xe(30,24,16),new _n({side:zt,uniforms:{},vertexShader:"varying vec3 vPos; void main(){ vPos = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
        varying vec3 vPos;
        void main(){
          float h = clamp(normalize(vPos).y * 0.5 + 0.5, 0.0, 1.0);
          vec3 bot = vec3(0.35, 0.22, 0.14);
          vec3 mid = vec3(0.85, 0.78, 0.68);
          vec3 top = vec3(0.70, 0.85, 1.05);
          vec3 col = h < 0.45 ? mix(bot, mid, h/0.45) : mix(mid, top, (h-0.45)/0.55);
          gl_FragColor = vec4(col, 1.0);
        }
      `}));t.add(n);const r=new Ct({color:new Ve(1.9,1.65,1.25)}),s=new O(new Qt(14,10),r);s.position.set(0,16,4),s.rotation.x=Math.PI/2,t.add(s);const o=new O(new Qt(10,12),new Ct({color:new Ve(2.4,1.8,1.05)}));o.position.set(16,8,-10),o.lookAt(0,0,0),t.add(o);const a=new O(new Qt(12,10),new Ct({color:new Ve(.8,1.1,1.7)}));a.position.set(-16,7,10),a.lookAt(0,0,0),t.add(a);const u=e.fromScene(t,.04).texture;return e.dispose(),u}const Wi=new Map;function ut(i,e){return Wi.has(i)||Wi.set(i,new ot(e)),Wi.get(i)}function Xi(i,e){return Wi.has(i)||Wi.set(i,new $c(e)),Wi.get(i)}function rs(i,e="raw"){const t=new Qe,n=e==="burned";if(i==="tomato"){const r=Xi(n?"burned":"tomato",{color:n?"#1c1917":"#dc1f1f",roughness:.22,metalness:.02,clearcoat:.72,clearcoatRoughness:.16});if(e==="raw"){const s=new O(new Xe(.24,18,14),r);s.scale.set(1.08,.86,1.08),s.position.y=.2,s.castShadow=!0,t.add(s);const o=new O(new dn(.1,.08,5),ut("leafDark",{color:"#15803d",roughness:.6}));o.position.y=.41,o.rotation.x=Math.PI,t.add(o)}else for(let s=0;s<3;s++){const o=new O(new qe(.18,.18,.06,14),r);if(o.position.set((s-1)*.08,.05+s*.055,(s%2?1:-1)*.06),o.rotation.z=(s-1)*.2,o.castShadow=!0,t.add(o),!n){const a=new O(new qe(.11,.11,.065,10),ut("tomatoCore",{color:"#ff8a80",roughness:.3}));o.add(a)}}}else if(i==="onion"){const r=ut(n?"burned":"onion",{color:n?"#27272a":"#f3c16c",roughness:.42});if(e==="raw"){const s=new O(new Xe(.23,18,14),r);s.scale.set(1,.96,1),s.position.y=.21,s.castShadow=!0,t.add(s);const o=new O(new dn(.08,.14,10),r);o.position.y=.45,t.add(o)}else{const s=ut("onionRing",{color:"#fef3c7",roughness:.35});for(let o=0;o<3;o++){const a=new O(new bt(.14,.032,8,16),s);a.position.set((o-1)*.07,.05+o*.045,(o%2?-1:1)*.05),a.rotation.x=Math.PI/2+(o-1)*.15,a.castShadow=!0,t.add(a)}}}else if(i==="lettuce"){const r=ut("lettuce",{color:"#22c55e",roughness:.52}),s=ut("lettuceLight",{color:"#4ade80",roughness:.55});if(e==="raw")for(let o=0;o<6;o++){const a=o/6*Math.PI*2,u=new O(new ds(.19,1),o%2?r:s);u.scale.set(1,.85,.8),u.position.set(Math.cos(a)*.09,.2+o%2*.05,Math.sin(a)*.09),u.castShadow=!0,t.add(u)}else for(let o=0;o<5;o++){const a=o/5*Math.PI*2,u=new O(new Be(.22,.04,.13),o%2?r:s);u.position.set(Math.cos(a)*.09,.05+o*.02,Math.sin(a)*.08),u.rotation.set(.2*(o-2),a,.18),u.castShadow=!0,t.add(u)}}else if(i==="meat")if(e==="raw"){const r=new O(new Be(.38,.2,.28),ut("meatRaw",{color:"#dc4a4a",roughness:.45}));r.position.y=.11,r.castShadow=!0,t.add(r);const s=new O(new Be(.16,.21,.08),ut("meatFat",{color:"#ffe4e6",roughness:.5}));s.position.set(.06,.11,.02),t.add(s)}else{const r=e==="cooked"?"#6b3315":e==="burned"?"#1c1917":"#d9534f",s=new O(new qe(.24,.24,.095,18),ut(`patty_${e}`,{color:r,roughness:e==="cooked"?.55:.42}));s.position.y=.06,s.castShadow=!0,t.add(s)}else if(i==="bun"){const r=ut("bun",{color:"#e6a84c",roughness:.65}),s=new O(new qe(.25,.24,.09,18),r);s.position.y=.05,s.castShadow=!0;const o=new O(new Xe(.25,18,12,0,Math.PI*2,0,Math.PI*.5),r);o.scale.y=.72,o.position.y=.1,o.castShadow=!0,t.add(s,o);const a=ut("sesame",{color:"#fef3c7",roughness:.5});for(let u=0;u<6;u++){const l=u/6*Math.PI*2+.2,h=new O(new Xe(.02,6,4),a);h.scale.set(1.5,.6,.9),h.position.set(Math.cos(l)*.12,.245,Math.sin(l)*.12),t.add(h)}}else if(i==="cheese"){const r=ut("cheese",{color:"#facc15",roughness:.38});if(e==="raw"){const s=new O(new qe(.24,.24,.18,3),r);s.position.y=.1,s.rotation.y=.4,s.castShadow=!0,t.add(s)}else{const s=new O(new Be(.38,.04,.38),r);s.position.y=.04,s.rotation.y=Math.PI/4,s.castShadow=!0,t.add(s)}}return t}function Vm(i,e){const t=new Qe,n=e?ut("cwSteel",{color:"#dde3ea",map:e.map,bumpMap:e.bumpMap,bumpScale:.015,roughnessMap:e.roughnessMap,metalness:.88,roughness:.28}):ut("cwSteelFallback",{color:"#d4dce6",metalness:.88,roughness:.26}),r=ut("handle",{color:"#1f2937",roughness:.55,metalness:.2});if(i==="pot"){const s=[new Ie(0,0),new Ie(.34,0),new Ie(.38,.06),new Ie(.39,.42),new Ie(.42,.45),new Ie(.35,.45),new Ie(.34,.06),new Ie(0,.06)],o=new O(new hs(s,24),n);o.castShadow=!0,o.receiveShadow=!0,t.add(o);for(const u of[-1,1]){const l=new O(new bt(.11,.028,8,12,Math.PI),r);l.position.set(u*.39,.33,0),l.rotation.z=u>0?-Math.PI/2:Math.PI/2,t.add(l)}const a=new O(new Qn(.34,24),new $c({color:"#e53935",roughness:.14,clearcoat:.9,emissive:"#000000",emissiveIntensity:0}));a.rotation.x=-Math.PI/2,a.position.y=.25,a.visible=!1,a.name="liquid",t.add(a)}else{const s=ut("panDark",{color:"#272c35",metalness:.72,roughness:.36}),o=new O(new qe(.38,.33,.11,24),s);o.position.y=.06,o.castShadow=!0,o.receiveShadow=!0,t.add(o);const a=new O(new bt(.36,.032,10,24),n);a.rotation.x=Math.PI/2,a.position.y=.12,t.add(a);const u=new O(new qe(.035,.042,.44,10),r);u.rotation.z=Math.PI/2-.18,u.position.set(.56,.16,0),u.castShadow=!0,t.add(u);const l=new Qe;l.position.y=.09,l.name="panSlot",t.add(l)}return t}function Wm(i){const e=new Qe,t=i.dirty,n=Xi(t?"plateDirty":"plateClean",{color:t?"#b8a99a":"#ffffff",roughness:t?.65:.12,metalness:.02,clearcoat:t?.1:1,clearcoatRoughness:.08}),r=[new Ie(0,0),new Ie(.28,0),new Ie(.42,.06),new Ie(.45,.09),new Ie(.41,.1),new Ie(.26,.045),new Ie(0,.045)],s=new O(new hs(r,24),n);s.castShadow=!0,s.receiveShadow=!0,e.add(s);const o=new O(new bt(.39,.012,8,24),ut("plateRim",{color:t?"#78716c":"#3b82f6",roughness:.25}));if(o.rotation.x=Math.PI/2,o.position.y=.082,e.add(o),t){const d=ut("stain",{color:"#6b4c35",roughness:.75});for(let f=0;f<4;f++){const p=f*1.65,_=new O(new qe(.09+f%2*.04,.09,.01,10),d);_.position.set(Math.cos(p)*.14,.052,Math.sin(p)*.14),e.add(_)}return e}const a=i.contents||[];if(!a.length)return e;const u=a.find(d=>(d.type==="tomato"||d.type==="onion")&&d.state==="cooked");if(u){const d=Xi("soupBowl",{color:"#fef3c7",roughness:.18,clearcoat:.9}),f=new O(new qe(.31,.21,.22,20),d);f.position.y=.15,f.castShadow=!0,e.add(f);const p=u.type==="tomato"?"#ef4444":"#f59e0b",_=new O(new Qn(.285,20),Xi(`broth_${u.type}`,{color:p,roughness:.1,clearcoat:1}));_.rotation.x=-Math.PI/2,_.position.y=.255,e.add(_);const g=new O(new bt(.09,.018,6,16),ut("cream",{color:"#fffbeb",roughness:.3}));return g.rotation.x=Math.PI/2,g.position.y=.262,e.add(g),e}if(a.some(d=>d.type==="bun")){const d=ut("bun",{color:"#e6a84c",roughness:.65}),f=new O(new qe(.26,.25,.08,18),d);f.position.y=.09,f.castShadow=!0,e.add(f);let p=.14;const _=["lettuce","meat","cheese","tomato"];for(const m of _)if(a.some(c=>c.type===m)){if(m==="lettuce"){const c=new O(new qe(.28,.28,.035,10),ut("lettuce",{color:"#22c55e",roughness:.52}));c.position.y=p+.015,e.add(c),p+=.04}else if(m==="meat"){const c=new O(new qe(.25,.25,.085,18),ut("patty_cooked",{color:"#6b3315",roughness:.55}));c.position.y=p+.04,c.castShadow=!0,e.add(c),p+=.085}else if(m==="cheese"){const c=new O(new Be(.38,.032,.38),ut("cheese",{color:"#facc15",roughness:.35}));c.position.y=p+.012,c.rotation.y=Math.PI/4,e.add(c),p+=.035}else if(m==="tomato"){const c=new O(new qe(.22,.22,.045,16),ut("tomato",{color:"#ef2f2f",roughness:.25}));c.position.y=p+.02,e.add(c),p+=.048}}const g=new O(new Xe(.26,18,12,0,Math.PI*2,0,Math.PI*.5),d);return g.scale.y=.7,g.position.y=p,g.castShadow=!0,e.add(g),e}let h=.06;for(const d of a){const f=rs(d.type,d.state);f.scale.setScalar(.88),f.position.y=h,e.add(f),h+=.05}return e}function Xm(){const i=new Qe,e=new O(new qe(.17,.17,.56,16),Xi("extRed",{color:"#dc2626",roughness:.25,metalness:.35,clearcoat:.85}));e.position.y=.28,e.castShadow=!0,i.add(e);const t=new O(new Xe(.17,16,10,0,Math.PI*2,0,Math.PI*.5),Xi("extRed",{color:"#dc2626",roughness:.25,metalness:.35,clearcoat:.85}));t.position.y=.56,i.add(t);const n=new O(new qe(.06,.06,.12,10),ut("brass",{color:"#eab308",metalness:.85,roughness:.25}));n.position.y=.74,i.add(n);const r=new O(new qe(.032,.048,.34,10),ut("handle",{color:"#1f2937",roughness:.55}));r.rotation.z=Math.PI/2-.35,r.position.set(.18,.68,.06),i.add(r);const s=new O(new qe(.174,.174,.16,16),ut("extLabel",{color:"#fef2f2",roughness:.4}));return s.position.y=.31,i.add(s),i}function ss(i,e){return i?i.kind==="ingredient"?rs(i.type,i.state):i.kind==="pot"||i.kind==="pan"?Vm(i.kind,e):i.kind==="plate"?Wm(i):i.kind==="extinguisher"?Xm():null:null}function da(i){if(!i)return"none";if(i.kind==="ingredient")return`ing:${i.type}:${i.state}`;if(i.kind==="plate"){const e=(i.contents||[]).map(t=>`${t.type}:${t.state}`).join(",");return`plate:${i.dirty?1:0}:${e}`}if(i.kind==="pot"||i.kind==="pan"){const e=(i.ingredients||[]).map(t=>t.type).join(",");return`${i.kind}:${e}:${i.burned?1:0}:${i.cookProgress>=1?1:0}`}return i.kind}function qm(i,e){const{rows:t,cols:n,tiles:r}=e,s=i.theme,o=new Qe,a=Fm(s.counterTop,11),u=Om(s.floorA,s.floorB,23);u.map.repeat.set(n*.5,t*.5),u.bumpMap.repeat.set(n*.5,t*.5),u.roughnessMap.repeat.set(n*.5,t*.5);const l=Bm(31),h=zm(44),d=km(),f=Gm("#dc2626","#fff2df"),p=new ot({color:s.counterBase,roughness:.62,metalness:.06}),_=new ot({map:a.map,bumpMap:a.bumpMap,bumpScale:.025,roughnessMap:a.roughnessMap,roughness:.6}),g=new ot({map:l.map,bumpMap:l.bumpMap,bumpScale:.015,roughnessMap:l.roughnessMap,metalness:.85,roughness:.28}),m=new ot({map:h.map,bumpMap:h.bumpMap,bumpScale:.04,roughness:.78}),c=new ot({color:s.trimColor,roughness:.68}),v=new ot({color:s.wallColor,roughness:.88}),E=new ot({color:"#1f2937",metalness:.6,roughness:.4}),S=new ot({color:"#eab308",metalness:.88,roughness:.22}),P=n*Ee,T=t*Ee,I=new Be(P+.6,.4,T+.6),R=new ot({map:u.map,bumpMap:u.bumpMap,bumpScale:.025,roughnessMap:u.roughnessMap,roughness:.52}),y=new O(I,R);y.position.y=-.2,y.receiveShadow=!0,o.add(y);const M=new O(new Be(P+1.6,1.4,T+1.6),new ot({color:"#3b2416",roughness:.8}));M.position.y=-1.1,M.receiveShadow=!0,o.add(M);const U=new O(new Qt(140,140),new ot({color:s.trimColor,roughness:.95}));U.rotation.x=-Math.PI/2,U.position.y=-1.82,o.add(U);const z=5.4,k=new O(new Be(P+1.4,z,.45),v);k.position.set(0,z*.5-.1,-T*.5-.45),k.receiveShadow=!0,o.add(k);const $=new O(new Be(P+1.45,1.7,.52),c);$.position.set(0,.78,-T*.5-.45),o.add($);const B=3,V=new Ct({color:new Ve(s.sunColor).multiplyScalar(1.05)});for(let x=0;x<B;x++){const L=(x-(B-1)/2)/B*(P-1.5),N=new Qe;N.position.set(L,3.1,-T*.5-.21);const F=new O(new Qt(2.6,2.2),V);N.add(F);const H=new O(new Be(2.86,.18,.18),c);H.position.y=1.15;const J=H.clone();J.position.y=-1.15;const ve=new O(new Be(.18,2.48,.18),c);ve.position.x=-1.34;const C=ve.clone();C.position.x=1.34;const Le=new O(new Be(.08,2.2,.1),c),oe=new O(new Be(2.6,.08,.1),c);N.add(H,J,ve,C,Le,oe),o.add(N)}const Z=new ot({color:"#d97745",metalness:.85,roughness:.24});for(const x of[-1,1]){const L=new O(new qe(.04,.04,2.2,8),E);L.rotation.z=Math.PI/2,L.position.set(x*(P*.34),3.3,-T*.5-.08),o.add(L);for(let N=-1;N<=1;N++){const F=new O(new qe(.24,.21,.07,16),Z);F.rotation.x=Math.PI/2,F.position.set(L.position.x+N*.62,2.8,L.position.z),o.add(F);const H=new O(new Be(.05,.42,.04),E);H.position.set(F.position.x,3.12,F.position.z),o.add(H)}}const j=new ot({color:"#c2593f",roughness:.65}),se=new ot({color:"#22c55e",roughness:.55});for(const x of[-1,1]){const L=new Qe;L.position.set(x*(P*.5+.35),.15,-T*.5-.25);const N=new O(new qe(.42,.3,.65,14),j);N.position.y=.32,N.castShadow=!0,L.add(N);for(let F=0;F<6;F++){const H=F/6*Math.PI*2,J=new O(new ds(.28,1),se);J.position.set(Math.cos(H)*.18,.8+F%2*.16,Math.sin(H)*.18),J.castShadow=!0,L.add(J)}o.add(L)}const me=new Ct({color:new Ve(3.2,2.4,1.3)});for(const x of[-P*.28,0,P*.28]){const L=new Qe;L.position.set(x,5.1,-T*.5+.9);const N=new O(new dn(.55,.45,16,1,!0),new ot({color:"#2b2d42",roughness:.45,side:on})),F=new O(new Xe(.14,12,10),me);F.position.y=-.18;const H=new O(new qe(.02,.02,2.2,6),E);H.position.y=1.2,L.add(N,F,H),o.add(L)}const be=[],Ge=[],Je=[];for(let x=0;x<r.length;x++){const L=r[x],N={tile:L,itemAnchor:null,itemKey:"none",itemMesh:null,burnerMat:null,knife:null,fireGroup:null};if(L.type!==Ae.FLOOR){const F=new Qe;F.position.set(L.x,0,L.z),o.add(F);const H=new O(new Qt(Ee*1.12,Ee*1.12),new Ct({color:"#140904",transparent:!0,opacity:.36,depthWrite:!1}));if(H.rotation.x=-Math.PI/2,H.position.y=.012,F.add(H),L.type===Ae.COUNTER||L.type===Ae.PLATE_RETURN){const oe=new O(new Be(Ee*.96,.9,Ee*.96),p);oe.position.y=.45,oe.castShadow=!0,oe.receiveShadow=!0,F.add(oe);const ne=new O(new Be(Ee*1,.14,Ee*1),_);ne.position.y=.97,ne.castShadow=!0,ne.receiveShadow=!0,F.add(ne);const ae=new O(new Be(.42,.05,.06),S);if(ae.position.set(0,.62,Ee*.49),F.add(ae),L.type===Ae.PLATE_RETURN){const we=new O(new qe(.48,.48,.04,20),new ot({color:"#64748b",metalness:.5,roughness:.35}));we.position.y=1.06,F.add(we)}}else if(L.type===Ae.CRATE){const oe=new O(new Be(Ee*.94,.96,Ee*.94),m);oe.position.y=.48,oe.castShadow=!0,oe.receiveShadow=!0,F.add(oe);const ne=rs(L.ingredient,"raw");ne.position.y=.96,ne.scale.setScalar(1.18),F.add(ne)}else if(L.type===Ae.CHOPPING){const oe=new O(new Be(Ee*.96,.9,Ee*.96),p);oe.position.y=.45,oe.castShadow=!0,oe.receiveShadow=!0,F.add(oe);const ne=new O(new Be(Ee*1,.14,Ee*1),_);ne.position.y=.97,ne.castShadow=!0,ne.receiveShadow=!0,F.add(ne);const ae=new O(new Be(Ee*.78,.06,Ee*.62),new ot({color:"#f3d8a8",roughness:.65}));ae.position.y=1.07,ae.receiveShadow=!0,F.add(ae);const we=new Qe;we.position.set(.45,1.12,.16),we.rotation.y=-.35;const fe=new O(new Be(.11,.02,.42),g),Ce=new O(new qe(.03,.035,.22,8),E);Ce.rotation.x=Math.PI/2,Ce.position.z=.28,we.add(fe,Ce),F.add(we),N.knife=we}else if(L.type===Ae.STOVE){const oe=new O(new Be(Ee*.96,.9,Ee*.96),E);oe.position.y=.45,oe.castShadow=!0,oe.receiveShadow=!0,F.add(oe);const ne=new O(new Be(Ee*1,.14,Ee*1),g);ne.position.y=.97,ne.castShadow=!0,ne.receiveShadow=!0,F.add(ne);const ae=new ot({color:"#1e293b",emissive:"#ff5500",emissiveIntensity:.45,roughness:.3}),we=new O(new bt(.36,.048,10,24),ae);we.rotation.x=Math.PI/2,we.position.y=1.05,F.add(we),N.burnerMat=ae;for(let fe=-1;fe<=1;fe++){const Ce=new O(new qe(.06,.06,.07,10),S);Ce.rotation.x=Math.PI/2,Ce.position.set(fe*.28,.72,Ee*.5),F.add(Ce)}}else if(L.type===Ae.SINK){const oe=new O(new Be(Ee*.96,.9,Ee*.96),p);oe.position.y=.45,oe.castShadow=!0,F.add(oe);const ne=new O(new Be(Ee*1,.14,Ee*1),g);ne.position.y=.97,ne.receiveShadow=!0,F.add(ne);const ae=new _n({uniforms:{uTime:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
            varying vec2 vUv;
            uniform float uTime;
            void main() {
              float w = sin(vUv.x * 18.0 + uTime * 3.0) * 0.5 + cos(vUv.y * 18.0 - uTime * 2.4) * 0.5;
              vec3 deep = vec3(0.14, 0.58, 0.85);
              vec3 foam = vec3(0.82, 0.96, 1.0);
              vec3 col = mix(deep, foam, smoothstep(0.2, 0.9, w * 0.6 + 0.35));
              gl_FragColor = vec4(col, 1.0);
            }
          `}),we=new O(new Qt(Ee*.74,Ee*.74),ae);we.rotation.x=-Math.PI/2,we.position.y=1.05,F.add(we),Ge.push(ae);const fe=new O(new qe(.05,.06,.52,10),g);fe.position.set(0,1.28,-.46);const Ce=new O(new qe(.04,.04,.36,10),g);Ce.rotation.x=Math.PI/2,Ce.position.set(0,1.5,-.32),F.add(fe,Ce)}else if(L.type===Ae.SERVING){const oe=new O(new Be(Ee*.96,.9,Ee*.96),new ot({color:"#1e293b",roughness:.55}));oe.position.y=.45,oe.castShadow=!0,F.add(oe);const ne=new ot({map:d.map.clone(),bumpMap:d.bumpMap,bumpScale:.03,roughness:.65});ne.map.needsUpdate=!0;const ae=new O(new Be(Ee*.96,.14,Ee*.96),ne);ae.position.y=.97,ae.receiveShadow=!0,F.add(ae),Je.push({mat:ne,dir:1});const we=new O(new Be(Ee*1.1,.18,Ee*1.1),new ot({map:f.map,roughness:.5}));we.position.set(0,2.05,0),we.rotation.z=-.18,we.castShadow=!0,F.add(we);const fe=new O(new Xe(.14,14,10,0,Math.PI*2,0,Math.PI*.5),S);fe.position.set(.32,1.04,.42),F.add(fe);const Ce=new O(new Be(.1,.12,Ee*.9),new Ct({color:new Ve(1.4,2.8,1.2)}));Ce.position.set(-Ee*.44,1.05,0),F.add(Ce)}else if(L.type===Ae.TRASH){const oe=new O(new qe(.56,.48,.92,16),new ot({color:"#475569",metalness:.65,roughness:.35}));oe.position.y=.46,oe.castShadow=!0,F.add(oe);const ne=new O(new bt(.52,.06,8,20),new ot({color:"#ef4444",roughness:.4}));ne.rotation.x=Math.PI/2,ne.position.y=.94,F.add(ne);const ae=new O(new Qn(.46,16),new Ct({color:"#0f172a"}));ae.rotation.x=-Math.PI/2,ae.position.y=.935,F.add(ae)}else if(L.type===Ae.CONVEYOR){const oe=new O(new Be(Ee*.96,.88,Ee*.96),E);oe.position.y=.44,oe.castShadow=!0,F.add(oe);const ne=new ot({map:d.map.clone(),bumpMap:d.bumpMap,bumpScale:.03,roughness:.65});ne.map.needsUpdate=!0;const ae=L.conveyorDir?L.conveyorDir.x:1;ae<0&&(ne.map.repeat.set(-1,1),ne.map.offset.x=1);const we=new O(new Be(Ee*1,.14,Ee*.92),ne);we.position.y=.96,we.receiveShadow=!0,F.add(we),Je.push({mat:ne,dir:ae});for(const fe of[-1,1]){const Ce=new O(new Be(Ee*1,.12,.08),S);Ce.position.set(0,1.06,fe*.46),F.add(Ce)}}const J=new Qe;J.position.y=L.type===Ae.CHOPPING?1.11:1.04,F.add(J),N.itemAnchor=J;const ve=new Qe;ve.position.y=1.1,ve.visible=!1;const C=new Ct({color:new Ve(2.6,.72,.1)}),Le=new Ct({color:new Ve(3.2,2.2,.4)});for(let oe=0;oe<4;oe++){const ne=new O(new dn(.28-oe*.04,.85+oe*.1,8),oe<2?C:Le);ne.position.set((oe-1.5)*.16,.4,oe%2?.12:-.12),ve.add(ne)}F.add(ve),N.fireGroup=ve}be.push(N)}const A=new O(new fs(Ee*.46,Ee*.56,4),new Ct({color:new Ve(2.2,1.85,.45),side:on,transparent:!0,opacity:.9,depthWrite:!1}));A.rotation.x=-Math.PI/2,A.rotation.z=Math.PI/4,A.position.y=1.06,A.visible=!1,o.add(A);function Y(x,L,N){for(const H of Ge)H.uniforms.uTime.value=N;for(const H of Je)H.mat.map.offset.x=-N*.55*H.dir;const F=new Map;if(x&&x.tiles)for(const H of x.tiles)F.set(H.i,H);for(let H=0;H<be.length;H++){const J=be[H];if(!J.itemAnchor)continue;const ve=F.get(H),C=ve?ve.item:null,Le=ve?ve.fire:0,oe=da(C);if(oe!==J.itemKey&&(J.itemMesh&&(J.itemAnchor.remove(J.itemMesh),J.itemMesh=null),J.itemKey=oe,C&&(J.itemMesh=ss(C,l),J.itemMesh&&J.itemAnchor.add(J.itemMesh))),J.tile.type===Ae.CONVEYOR&&ve){const ne=J.tile.conveyorDir?J.tile.conveyorDir.x:1;J.itemAnchor.position.x=(ve.cp-.1)*ne*(Ee*.45)}if(J.itemMesh&&C&&(C.kind==="pot"||C.kind==="pan"))if(C.kind==="pot"){const ne=J.itemMesh.getObjectByName("liquid");if(ne){const ae=C.ingredients||[];if(ne.visible=ae.length>0,ae.length>0){const we=ae[0].type==="onion",fe=C.burned?"#1c1917":we?"#f59e0b":"#ef4444";ne.material.color.set(fe),ne.position.y=.18+ae.length*.065;const Ce=C.cookProgress>=1&&!C.burned;ne.material.emissive.set(Ce?"#ff7b00":"#000000"),ne.material.emissiveIntensity=Ce?.25+Math.sin(N*8)*.15:0}}}else{const ne=J.itemMesh.getObjectByName("panSlot");if(ne){ne.clear();const ae=C.ingredients||[];if(ae.length>0){const we=C.burned?"burned":C.cookProgress>=1?"cooked":"chopped",fe=rs(ae[0].type,we);ne.add(fe)}}}if(J.burnerMat){const ne=C&&(C.kind==="pot"||C.kind==="pan")&&C.ingredients.length>0,ae=C&&C.burnProgress>.45;J.burnerMat.emissiveIntensity=Le>0?2.2:ae?1.5+Math.sin(N*16)*.8:ne?1.15+Math.sin(N*7)*.25:.28}if(J.knife&&(x&&x.chefs&&x.chefs.some(ae=>ae.chopping&&ae.targetTileIndex===H)?(J.knife.position.set(0,1.32+Math.sin(N*26)*.14,.02),J.knife.rotation.set(Math.sin(N*26)*.3,0,0)):(J.knife.position.set(.45,1.12,.16),J.knife.rotation.set(0,-.35,0))),J.fireGroup&&(J.fireGroup.visible=Le>0,Le>0)){const ne=.6+Le*.65;J.fireGroup.scale.set(ne,ne*(.9+Math.sin(N*18+H)*.22),ne),J.fireGroup.rotation.y=N*4+H}}if(L>=0&&be[L]){const H=be[L].tile;A.visible=!0,A.position.set(H.x,H.type===Ae.CHOPPING?1.14:1.07,H.z);const J=1+Math.sin(N*7)*.04;A.scale.set(J,J,1)}else A.visible=!1}return{group:o,steelTex:l,syncSnapshot:Y}}const mn=["chef_classic","chef_pastry","chef_wok","chef_barista"],xc=["cust_office","cust_student","cust_grandma","cust_critic","cust_kid"],Ym={chef_classic:{id:"chef_classic",name:"Koki Klasik",role:"Head Chef",color:"#e06d44",emoji:"👨‍🍳"},chef_pastry:{id:"chef_pastry",name:"Koki Pastry",role:"Baker Manis",color:"#ec4899",emoji:"🧁"},chef_wok:{id:"chef_wok",name:"Koki Wok",role:"Enerjik",color:"#3b82f6",emoji:"🔥"},chef_barista:{id:"chef_barista",name:"Koki Barista",role:"Modern",color:"#10b981",emoji:"☕"}};function Me(i,e=.65,t=.05){return new ot({color:i,roughness:e,metalness:t})}function $m(i){i.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)})}function Un(i={}){const{skinColor:e="#ffdbbe",eyeScale:t=1,eyebrowColor:n="#4a3228",eyebrowThickness:r=1,eyelashes:s=!1,blushColor:o="#ff7b89",blushOpacity:a=.5,noseScale:u=1,freckles:l=!1,skepticalBrow:h=!1}=i,d=new Qe,f=new O(new Xe(.37,28,24),Me(e,.56));f.scale.set(1.03,.98,.98),d.add(f);const p=new Xe(.075,14,12),_=new O(p,Me(e,.6));_.position.set(-.37,-.02,0),_.scale.set(.65,1,.75);const g=_.clone();g.position.x=.37,d.add(_,g);const m=new Ve(e).offsetHSL(0,.06,-.06),c=new O(new Xe(.048*u,14,12),Me(m,.48));c.position.set(0,-.025,.375),c.scale.set(1.05,.88,1.15),d.add(c);const v=new ot({color:"#1b1412",roughness:.08,metalness:.15}),E=new Ct({color:"#ffffff"});function S(Je){const A=new Qe,Y=new O(new Xe(.054*t,16,14),v);Y.scale.set(.95,1.1,.65),A.add(Y);const x=new O(new Xe(.017*t,8,8),E);x.position.set(-.016*t,.02*t,.032*t),A.add(x);const L=new O(new Xe(.008*t,6,6),E);if(L.position.set(.015*t,-.018*t,.03*t),A.add(L),s){const N=new O(new Kn(.009,.032,4,8),Me("#2b1d17",.4));N.position.set(Je?-.045*t:.045*t,.032*t,.015),N.rotation.z=Je?.6:-.6,A.add(N)}return A}const P=new Qe;P.add(S(!0)),P.position.set(-.13,.045,.335),P.rotation.y=-.22;const T=new Qe;T.add(S(!1)),T.position.set(.13,.045,.335),T.rotation.y=.22,d.add(P,T);const I=new Kn(.018*r,.075,6,10),R=Me(n,.7),y=new O(I,R);y.rotation.z=Math.PI/2,y.position.set(-.13,.145,.335);const M=new O(I,R);M.rotation.z=Math.PI/2,M.position.set(.13,.145,.335),d.add(y,M);const U=new ot({color:o,roughness:.85,transparent:!0,opacity:a}),z=new Xe(.062,12,10),k=new O(z,U);k.scale.set(1.2,.72,.35),k.position.set(-.205,-.045,.305),k.rotation.y=-.45;const $=k.clone();if($.position.x=.205,$.rotation.y=.45,d.add(k,$),l){const Je=Me("#b56b49",.8),A=new Xe(.008,6,6);[[-.17,-.03,.33],[-.21,-.05,.31],[-.19,-.065,.32],[.17,-.03,.33],[.21,-.05,.31],[.19,-.065,.32]].forEach(([x,L,N])=>{const F=new O(A,Je);F.position.set(x,L,N),d.add(F)})}const B=new Qe;B.position.set(0,-.125,.345);const V=Me("#7a2e2e",.4),Z=new O(new bt(.065,.016,8,18,Math.PI*.85),V);Z.rotation.z=Math.PI+Math.PI*.075,Z.position.y=.035;const j=new O(new Kn(.013,.065,6,10),V);j.rotation.z=Math.PI/2;const se=new Qe,me=new O(new bt(.038,.014,8,16),V),be=new O(new Xe(.034,10,10),Me("#4a1414",.5));be.scale.set(1,1,.4),se.add(me,be);const Ge=new O(new bt(.062,.016,8,18,Math.PI*.85),V);return Ge.rotation.z=Math.PI*.075,Ge.position.y=-.04,B.add(Z,j,se,Ge),d.add(B),d.userData.faceRig={leftEyeWrap:P,rightEyeWrap:T,leftBrow:y,rightBrow:M,blushMat:U,baseBlushOpacity:a,skepticalBrow:h,mouths:{happy:Z,neutral:j,hungry:se,angry:Ge}},d}function os(i,e){const t=i.userData.faceRig;if(!t||i.userData.currentExpr===e)return;i.userData.currentExpr=e;for(const r of Object.keys(t.mouths))t.mouths[r].visible=r===e;const n=.145;e==="happy"?(t.leftBrow.position.y=n+.012,t.rightBrow.position.y=n+(t.skepticalBrow?.032:.012),t.leftBrow.rotation.z=Math.PI/2+.12,t.rightBrow.rotation.z=Math.PI/2-.12,t.blushMat.opacity=Math.min(t.baseBlushOpacity+.15,.85)):e==="neutral"?(t.leftBrow.position.y=n,t.rightBrow.position.y=n+(t.skepticalBrow?.025:0),t.leftBrow.rotation.z=Math.PI/2,t.rightBrow.rotation.z=Math.PI/2,t.blushMat.opacity=t.baseBlushOpacity):e==="hungry"?(t.leftBrow.position.y=n+.035,t.rightBrow.position.y=n+.035,t.leftBrow.rotation.z=Math.PI/2+.18,t.rightBrow.rotation.z=Math.PI/2-.18,t.blushMat.opacity=t.baseBlushOpacity):e==="angry"&&(t.leftBrow.position.y=n-.022,t.rightBrow.position.y=n-.022,t.leftBrow.rotation.z=Math.PI/2-.38,t.rightBrow.rotation.z=Math.PI/2+.38,t.blushMat.opacity=.82)}function Nn({torsoColor:i="#ffffff",pantsColor:e="#3a404d",shoeColor:t="#262220",skinColor:n="#ffdbbe",torsoRadiusTop:r=.23,torsoRadiusBot:s=.29,torsoHeight:o=.56,legHeight:a=.24,sleeveColor:u=null}){const l=new Qe,h=Me(e,.75),d=Me(t,.45);function f(I){const R=new Qe;R.position.set(I,a+.06,0);const y=new O(new qe(.072,.068,a,14),h);y.position.y=-a/2,R.add(y);const M=new O(new Xe(.095,14,12),d);return M.scale.set(.95,.62,1.35),M.position.set(0,-a,.035),R.add(M),R}const p=f(-.12),_=f(.12);l.add(p,_);const g=a+.06+o/2,m=new O(new qe(r,s,o,22),Me(i,.66));m.position.y=g,l.add(m);const c=new O(new Xe(r,18,12),Me(i,.66));c.scale.set(1,.45,1),c.position.y=g+o/2,l.add(c);const v=u||i;function E(I){const R=new Qe;R.position.set(I*(r+.055),g+o*.32,0);const y=new O(new Kn(.068,.22,8,12),Me(v,.66));y.position.y=-.14,R.add(y);const M=new O(new Xe(.072,14,12),Me(n,.55));return M.position.y=-.29,R.add(M),R.rotation.z=I*.16,R}const S=E(-1),P=E(1);l.add(S,P);const T=g+o/2+.03;return{bodyGroup:l,leftArm:S,rightArm:P,leftLeg:p,rightLeg:_,torsoY:g,neckY:T}}function Zs({type:i="round",color:e="#332924",yOffset:t=.045,zOffset:n=.37}){const r=new Qe,s=Me(e,.25,.7),o=new ot({color:"#dff4ff",roughness:.05,metalness:.1,transparent:!0,opacity:.28});i==="round"?[-.13,.13].forEach(u=>{const l=new O(new bt(.078,.011,8,22),s);l.position.set(u,t,n);const h=new O(new Qn(.074,18),o);h.position.set(u,t,n),r.add(l,h)}):[-.135,.135].forEach(u=>{const l=new Qe,h=.15,d=.105,f=.014,p=new O(new Be(h,f,f),s);p.position.y=d/2;const _=p.clone();_.position.y=-d/2;const g=new O(new Be(f,d,f),s);g.position.x=-h/2;const m=g.clone();m.position.x=h/2;const c=new O(new Qt(h-.01,d-.01),o);l.add(p,_,g,m,c),l.position.set(u,t,n),r.add(l)});const a=new O(new Be(.11,.012,.012),s);return a.position.set(0,t+.01,n),r.add(a),r}function rl(i){const e=new Qe;let t,n,r=1;if(i==="chef_classic"){n=Nn({torsoColor:"#f7f3ee",pantsColor:"#3a3f4a",shoeColor:"#1f1d1c"}),t=Un({skinColor:"#f8cfa9",eyebrowColor:"#4a3228",eyebrowThickness:1.25}),t.position.y=n.neckY+.34;const s=Me("#4a3228",.7);[-1,1].forEach(g=>{const m=new O(new Kn(.028,.09,6,10),s);m.position.set(g*.075,-.072,.365),m.rotation.z=g*-1.25;const c=new O(new Xe(.022,10,10),s);c.position.set(g*.145,-.055,.345),t.add(m,c)});const o=new O(new Xe(.36,18,14,0,Math.PI*2,0,Math.PI*.55),Me("#4a3228",.8));o.position.set(0,.03,-.02),t.add(o);const a=new Qe;a.position.set(0,.28,-.01);const u=new O(new qe(.32,.34,.26,22),Me("#f8f5f0",.55));u.position.y=.12,a.add(u);const l=Me("#f8f5f0",.5),h=new O(new Xe(.26,16,14),l);h.position.y=.36,a.add(h);for(let g=0;g<6;g++){const m=g/6*Math.PI*2,c=new O(new Xe(.16,12,10),l);c.position.set(Math.cos(m)*.22,.32,Math.sin(m)*.22),a.add(c)}t.add(a);const d=new O(new bt(.21,.048,10,22),Me("#d93838",.62));d.rotation.x=Math.PI/2,d.position.y=n.neckY-.02;const f=new O(new dn(.055,.16,10),Me("#d93838",.62));f.position.set(.06,n.neckY-.11,.23),f.rotation.x=Math.PI,n.bodyGroup.add(d,f);const p=Me("#2b2625",.35);for(let g=0;g<3;g++)[-.075,.075].forEach(m=>{const c=new O(new Xe(.022,8,8),p);c.position.set(m,n.torsoY+.13-g*.1,.255+g*.012),n.bodyGroup.add(c)});const _=new O(new qe(.285,.31,.32,18,1,!1,-Math.PI*.45,Math.PI*.9),Me("#ecdcc7",.75));_.position.y=n.torsoY-.17,n.bodyGroup.add(_)}else if(i==="chef_pastry"){n=Nn({torsoColor:"#fcebf0",pantsColor:"#e492a8",shoeColor:"#7a384e"}),t=Un({skinColor:"#fbd4b6",eyeScale:1.15,eyelashes:!0,eyebrowColor:"#7a4b3a",blushColor:"#ff6d97",blushOpacity:.62,noseScale:.85}),t.position.y=n.neckY+.34;const s=Me("#7a4b3a",.7),o=new O(new Xe(.39,22,18,0,Math.PI*2,0,Math.PI*.68),s);o.position.set(0,.01,-.025);const a=new O(new Xe(.14,14,12),s);a.position.set(-.34,.12,-.14),t.add(o,a);const u=new Qe;u.position.set(.05,.33,0),u.rotation.z=-.22;const l=new O(new Xe(.34,20,14),Me("#f48fb1",.62));l.scale.set(1.1,.48,1.1);const h=new O(new qe(.28,.29,.09,18),Me("#fff0f4",.6));h.position.y=-.08,u.add(l,h),t.add(u);const d=Me("#e11d64",.52),f=new O(new dn(.05,.09,8),d);f.rotation.z=-Math.PI/2,f.position.set(-.045,n.neckY-.05,.24);const p=f.clone();p.rotation.z=Math.PI/2,p.position.x=.045;const _=new O(new Xe(.028,10,10),d);_.position.set(0,n.neckY-.05,.25),n.bodyGroup.add(f,p,_);const g=new O(new qe(.265,.305,.44,18,1,!1,-Math.PI*.4,Math.PI*.8),Me("#f5a6bc",.7));g.position.y=n.torsoY-.08;const m=new O(new Be(.18,.13,.04),Me("#e8789a",.7));m.position.set(0,n.torsoY-.14,.295);const c=new O(new qe(.014,.014,.16,8),Me("#d9a066",.6));c.position.set(.04,n.torsoY-.06,.305),c.rotation.z=-.25;const v=new O(new Be(.06,.075,.015),Me("#e11d64",.4));v.position.set(.065,n.torsoY+.02,.305),v.rotation.z=-.25,n.bodyGroup.add(g,m,c,v)}else if(i==="chef_wok"){n=Nn({torsoColor:"#253b59",pantsColor:"#1c2430",shoeColor:"#222222",skinColor:"#f1c69c"}),t=Un({skinColor:"#f1c69c",eyebrowColor:"#1e1c1c",eyebrowThickness:1.35,blushOpacity:.38}),t.position.y=n.neckY+.34;const s=Me("#1e1c1c",.7),o=new O(new Xe(.37,18,14,0,Math.PI*2,0,Math.PI*.55),s);o.position.y=.04,t.add(o),[[0,.44,.05,0,0],[-.14,.41,.08,.2,.35],[.14,.41,.08,.2,-.35],[-.22,.34,-.05,-.2,.6],[.22,.34,-.05,-.2,-.6],[0,.41,-.15,-.45,0]].forEach(([f,p,_,g,m])=>{const c=new O(new dn(.085,.22,8),s);c.position.set(f,p,_),c.rotation.set(g,0,m),t.add(c)});const u=new O(new bt(.365,.042,8,24),Me("#f8f5f0",.6));u.rotation.x=Math.PI/2,u.position.y=.21;const l=new O(new Xe(.046,10,10),Me("#d93838",.5));l.scale.set(1,1,.4),l.position.set(0,.21,.39),t.add(u,l),[-.06,.06].forEach((f,p)=>{const _=new O(new Be(.06,.26,.015),Me("#d93838",.6));_.position.set(f,.11,-.39),_.rotation.set(.35,0,p===0?.2:-.2),t.add(_)});const h=new O(new Be(.05,.42,.04),Me("#d93838",.6));h.position.set(.02,n.torsoY+.06,.25),h.rotation.z=-.38;const d=new O(new qe(.285,.295,.1,20),Me("#d93838",.7));d.position.y=n.torsoY-.14,n.bodyGroup.add(h,d),[n.leftArm,n.rightArm].forEach(f=>{const p=new O(new qe(.073,.073,.06,12),Me("#d93838",.65));p.position.y=-.22,f.add(p)})}else if(i==="chef_barista"){n=Nn({torsoColor:"#5c8563",pantsColor:"#3d3530",shoeColor:"#4a3525",skinColor:"#f4cba8"}),t=Un({skinColor:"#f4cba8",eyebrowColor:"#5c3c28"}),t.position.y=n.neckY+.34;const s=new O(new Xe(.385,20,16,0,Math.PI*2,0,Math.PI*.6),Me("#5c3c28",.75));s.position.set(0,.02,-.02);const o=new O(new Xe(.38,20,14,0,Math.PI*2,0,Math.PI*.45),Me("#4a3222",.8));o.position.y=.09;const a=new O(new qe(.28,.3,.03,16,1,!1,-Math.PI*.4,Math.PI*.8),Me("#3a2518",.8));a.position.set(0,.21,.19),a.rotation.x=.12,t.add(s,o,a,Zs({type:"round",color:"#2b221e"}));const u=new O(new qe(.265,.305,.46,18,1,!1,-Math.PI*.42,Math.PI*.84),Me("#7c4d32",.75));u.position.y=n.torsoY-.05,n.bodyGroup.add(u),[-.38,.38].forEach(f=>{const p=new O(new Be(.045,.42,.03),Me("#593520",.75));p.position.set(0,n.torsoY+.06,-.255),p.rotation.z=f,n.bodyGroup.add(p)});const l=new O(new Be(.18,.12,.04),Me("#613922",.75));l.position.set(0,n.torsoY-.11,.295);const h=new O(new qe(.013,.013,.16,8),Me("#deb27c",.6));h.position.set(-.04,n.torsoY-.03,.305),h.rotation.z=.2;const d=new O(new Xe(.032,10,8),Me("#deb27c",.6));d.scale.set(.8,1.2,.45),d.position.set(-.06,n.torsoY+.05,.305),n.bodyGroup.add(l,h,d)}else if(i==="cust_office"){n=Nn({torsoColor:"#24354f",pantsColor:"#1d2738",shoeColor:"#1a1817"}),t=Un({skinColor:"#f8cfa9",eyebrowColor:"#2b221e"}),t.position.y=n.neckY+.34;const s=Me("#2b221e",.45),o=new O(new Xe(.38,20,16,0,Math.PI*2,0,Math.PI*.56),s);o.position.set(0,.03,-.015);const a=new O(new Xe(.18,14,12),s);a.scale.set(1.3,.6,.9),a.position.set(.12,.31,.14),a.rotation.z=-.25,t.add(o,a,Zs({type:"square",color:"#222222"}));const u=new O(new dn(.12,.24,4),Me("#f8f5f0",.6));u.rotation.x=Math.PI,u.position.set(0,n.torsoY+.16,.22);const l=new O(new Be(.055,.26,.03),Me("#c93232",.5));l.position.set(0,n.torsoY+.09,.26),n.bodyGroup.add(u,l);const h=new Qe,d=new O(new Be(.09,.24,.32),Me("#5c3a21",.55)),f=new O(new bt(.055,.014,8,12,Math.PI),Me("#3a2312",.5));f.position.y=.12,f.rotation.y=Math.PI/2,h.add(d,f),h.position.set(.05,-.42,0),n.rightArm.add(h)}else if(i==="cust_student"){n=Nn({torsoColor:"#e5a324",pantsColor:"#3b587c",shoeColor:"#f3eee8",skinColor:"#f9d4b4"}),t=Un({skinColor:"#f9d4b4",eyebrowColor:"#4f3524",freckles:!0}),t.position.y=n.neckY+.34;const s=Me("#4f3524",.75),o=new O(new Xe(.39,20,16,0,Math.PI*2,0,Math.PI*.6),s);o.position.set(0,.02,-.02),t.add(o),[-.14,0,.14].forEach((h,d)=>{const f=new O(new Xe(.11,10,10),s);f.scale.set(.9,1.15,.65),f.position.set(h,.23-(d===1?.02:0),.29),t.add(f)});const a=new O(new bt(.22,.024,8,22),Me("#2c2c2c",.35));a.rotation.x=Math.PI/2,a.position.y=n.neckY-.02,[-.19,.19].forEach(h=>{const d=new O(new qe(.065,.065,.05,14),Me("#e04f3e",.35));d.rotation.z=Math.PI/2,d.position.set(h,n.neckY-.03,.12),n.bodyGroup.add(d)}),[-.06,.06].forEach(h=>{const d=new O(new qe(.011,.011,.18,8),Me("#fff6e5",.7));d.position.set(h,n.torsoY+.14,.255),n.bodyGroup.add(d)});const u=new O(new Xe(.18,14,10),Me("#cc8e1c",.75));u.scale.set(1.2,.7,.8),u.position.set(0,n.neckY-.06,-.22);const l=new O(new Be(.32,.36,.18),Me("#3a506b",.7));l.position.set(0,n.torsoY-.02,-.32),n.bodyGroup.add(a,u,l)}else if(i==="cust_grandma"){n=Nn({torsoColor:"#9e82c4",pantsColor:"#5e4c78",shoeColor:"#403452",torsoRadiusTop:.25,torsoRadiusBot:.33,torsoHeight:.48,legHeight:.19}),t=Un({skinColor:"#f7d4be",eyebrowColor:"#dcdce6",blushColor:"#f59bb2",blushOpacity:.52}),t.position.y=n.neckY+.33;const s=Me("#e8e8f0",.75),o=new O(new Xe(.385,20,16,0,Math.PI*2,0,Math.PI*.62),s);o.position.set(0,.02,-.02);const a=new O(new Xe(.16,14,12),s);a.position.set(0,.16,-.37);const u=new O(new qe(.012,.012,.42,8),Me("#d46a8c",.35));u.rotation.z=Math.PI/2.4,u.position.set(0,.18,-.37);const l=Zs({type:"round",color:"#c9a24b",yOffset:.01,zOffset:.385});l.scale.setScalar(.85),t.add(o,a,u,l);for(let d=0;d<11;d++){const f=-Math.PI*.4+d/10*Math.PI*.8,p=new O(new Xe(.026,8,8),Me("#fffaf5",.2,.1));p.position.set(Math.sin(f)*.24,n.neckY-.05,Math.cos(f)*.24),n.bodyGroup.add(p)}const h=new O(new Be(.1,.18,.22),Me("#d48ca8",.6));h.position.set(-.04,-.38,.02),n.leftArm.add(h)}else if(i==="cust_critic"){n=Nn({torsoColor:"#5e212e",pantsColor:"#241c1f",shoeColor:"#1a1416",torsoHeight:.62}),t=Un({skinColor:"#f2c8a8",eyebrowColor:"#362825",skepticalBrow:!0,blushOpacity:.25}),t.position.y=n.neckY+.34;const s=Me("#362825",.7),o=new O(new dn(.055,.11,10),s);o.rotation.x=Math.PI,o.position.set(0,-.22,.32);const a=new O(new Kn(.014,.14,6,10),s);a.rotation.z=Math.PI/2,a.position.set(0,-.075,.365);const u=new O(new bt(.075,.012,8,22),Me("#e0b341",.2,.85));u.position.set(.13,.045,.375);const l=new Qe;l.position.set(-.04,.34,0),l.rotation.z=.2;const h=new O(new Xe(.35,20,14),Me("#7a1c32",.7));h.scale.set(1.12,.42,1.12);const d=new O(new qe(.015,.015,.08,8),Me("#7a1c32",.7));d.position.y=.16,l.add(h,d),t.add(o,a,u,l);const f=new O(new bt(.22,.052,10,22),Me("#d9c2a3",.75));f.rotation.x=Math.PI/2,f.position.y=n.neckY-.02;const p=new O(new Be(.1,.34,.04),Me("#d9c2a3",.75));p.position.set(-.09,n.neckY-.18,.24);const _=new O(new Be(.14,.18,.03),Me("#2b2625",.6));_.position.set(.02,-.32,.09),_.rotation.x=-.5,n.leftArm.add(_),n.bodyGroup.add(f,p)}else{n=Nn({torsoColor:"#f26b3a",pantsColor:"#3b6ea5",shoeColor:"#e04f3e",torsoRadiusTop:.2,torsoRadiusBot:.24,torsoHeight:.4,legHeight:.17}),t=Un({skinColor:"#fbd4b6",eyeScale:1.28,blushColor:"#ff6f6f",blushOpacity:.65,noseScale:.8}),t.position.y=n.neckY+.33;const s=new O(new Xe(.385,20,14,0,Math.PI*2,0,Math.PI*.48),Me("#2589cc",.6));s.position.y=.05;const o=new O(new qe(.28,.3,.03,16,1,!1,Math.PI*.6,Math.PI*.8),Me("#f2c94c",.6));o.position.set(0,.13,-.22),o.rotation.x=-.15,t.add(s,o);const a=new O(new qe(.23,.255,.26,18),Me("#3b6ea5",.75));a.position.y=n.torsoY-.08,n.bodyGroup.add(a),[-.09,.09].forEach(u=>{const l=new O(new Be(.045,.22,.04),Me("#3b6ea5",.75));l.position.set(u,n.torsoY+.09,.2);const h=new O(new Xe(.024,8,8),Me("#f2c94c",.4));h.position.set(u,n.torsoY+.04,.235),n.bodyGroup.add(l,h)}),r=.84}return e.add(n.bodyGroup,t),$m(e),e.userData.faceRig=t.userData.faceRig,e.userData.baseScale=r,e.userData.animRig={head:t,body:n.bodyGroup,leftArm:n.leftArm,rightArm:n.rightArm,leftLeg:n.leftLeg,rightLeg:n.rightLeg,baseHeadY:t.position.y,holdY:n.torsoY+.08,blinkTimer:Math.random()*2.5+1.5,isBlinking:!1},os(e,"happy"),e}function sl(i,e=!1,t="chef_classic"){const n=new Qe,r=new Qe;n.add(r);const s=mn.includes(t)?t:mn[0],o=rl(s),a=1.24*(o.userData.baseScale||1);o.scale.setScalar(a),r.add(o);const u=new O(new Qn(.66,24),new Ct({color:"#120804",transparent:!0,opacity:.52,depthWrite:!1}));u.rotation.x=-Math.PI/2,u.position.y=.025,n.add(u);const l=new O(new fs(.58,.72,32),new Ct({color:i,side:on,transparent:!0,opacity:e?.9:.45,depthWrite:!1}));l.rotation.x=-Math.PI/2,l.position.y=.04,l.name="selectRing",n.add(l);const h=new Qe;h.position.set(0,.78,.68),r.add(h);const d=o.userData.animRig,f=o.userData.faceRig,p={walkPhase:Math.random()*6.28,heldKey:"none",heldMesh:null};function _(g,m,c,v,E){n.position.set(g.x,0,g.z),n.rotation.y=g.rot;const S=c?1+Math.sin(v*6)*.08:1;l.scale.setScalar(S),l.material.opacity=c?.92:.36;const P=g.speed>.25;P&&(p.walkPhase+=m*(g.dashTimer>0?22:13.5));const T=P?Math.abs(Math.sin(p.walkPhase))*.14:Math.sin(v*2.6)*.02,I=g.dashTimer>0?.32:P?.09:0,R=(g.actionAnim||0)*.14;r.position.y=T,r.rotation.x=I;const y=1+(P?Math.sin(p.walkPhase*2)*.05:Math.sin(v*2.6)*.015)+R,M=1/Math.sqrt(Math.max(.75,y));if(r.scale.set(M,y,M),d.leftLeg&&d.rightLeg){const $=P?Math.sin(p.walkPhase)*.7:0;d.leftLeg.rotation.x=$,d.rightLeg.rotation.x=-$}d.head.position.y=d.baseHeadY+(P?Math.sin(p.walkPhase*2)*.015:Math.sin(v*2.6)*.012),d.head.rotation.z=P?Math.sin(p.walkPhase)*.06:0,d.blinkTimer-=m,d.blinkTimer<=0&&(d.isBlinking=!d.isBlinking,d.blinkTimer=d.isBlinking?.11:2.1+Math.random()*2.8);const U=d.isBlinking?.1:1;f.leftEyeWrap.scale.y+=(U-f.leftEyeWrap.scale.y)*.35,f.rightEyeWrap.scale.y+=(U-f.rightEyeWrap.scale.y)*.35;let z="happy";if(g.spraying||g.chopping?z="angry":g.dashTimer>0||g.throwAnim>.15?z="hungry":g.washing&&(z="neutral"),os(o,z),g.chopping){const $=Math.sin(v*28);d.rightArm.rotation.set(-1.35+$*.55,0,.15),d.leftArm.rotation.set(-.95,0,-.2)}else if(g.washing){const $=Math.sin(v*16);d.rightArm.rotation.set(-1.1+$*.22,-.25,.1),d.leftArm.rotation.set(-1.1-$*.22,.25,-.1)}else if(g.heldItem)d.leftArm.rotation.set(-1.25,.22,-.15),d.rightArm.rotation.set(-1.25,-.22,.15);else{const $=P?Math.sin(p.walkPhase)*.65:Math.sin(v*2.1)*.08;d.leftArm.rotation.set($,0,-.16),d.rightArm.rotation.set(-$,0,.16)}const k=da(g.heldItem);if(k!==p.heldKey&&(p.heldMesh&&(h.remove(p.heldMesh),p.heldMesh=null),p.heldKey=k,g.heldItem&&(p.heldMesh=ss(g.heldItem,E),p.heldMesh&&h.add(p.heldMesh))),p.heldMesh&&g.heldItem&&g.heldItem.kind==="pot"){const $=p.heldMesh.getObjectByName("liquid");if($){const B=g.heldItem.ingredients||[];if($.visible=B.length>0,B.length>0){const V=B[0].type==="onion";$.material.color.set(g.heldItem.burned?"#1c1917":V?"#f59e0b":"#ef4444"),$.position.y=.18+B.length*.065}}}}return{root:n,update:_}}const Mc=[{id:0,modelId:"cust_office",name:"Pekerja Kantoran",skin:"#f8cfa9",hair:"#2b221e",shirt:"#24354f",accent:"#c93232",style:"office"},{id:1,modelId:"cust_student",name:"Mahasiswa Foodie",skin:"#f9d4b4",hair:"#4f3524",shirt:"#e5a324",accent:"#e04f3e",style:"student"},{id:2,modelId:"cust_grandma",name:"Nenek Ramah",skin:"#f7d4be",hair:"#e8e8f0",shirt:"#9e82c4",accent:"#c9a24b",style:"grandma"},{id:3,modelId:"cust_critic",name:"Kritikus VIP",skin:"#f2c8a8",hair:"#362825",shirt:"#5e212e",accent:"#7a1c32",style:"critic"},{id:4,modelId:"cust_kid",name:"Bocah Ceria",skin:"#fbd4b6",hair:"#4a2e1b",shirt:"#f26b3a",accent:"#2589cc",style:"kid"}];function yc(i){const e=Math.abs(Number(i)||0)%Mc.length;return Mc[e]}function Yo(i){return i>.55?"happy":i>.25?"impatient":"angry"}function Sc(i,e="happy"){let t="",n="";i.style==="office"?(t=`<path d="M12 24 C12 11 36 11 36 24 C32 16 17 16 12 24 Z" fill="${i.hair}"/><path d="M22 12 Q32 10 35 19" fill="${i.hair}"/>`,n=`
      <rect x="14.5" y="24" width="7.5" height="5.5" rx="1.2" fill="rgba(220,245,255,0.35)" stroke="#222" stroke-width="1.3"/>
      <rect x="26" y="24" width="7.5" height="5.5" rx="1.2" fill="rgba(220,245,255,0.35)" stroke="#222" stroke-width="1.3"/>
      <line x1="22" y1="26.5" x2="26" y2="26.5" stroke="#222" stroke-width="1.3"/>
      <polygon points="24,39 21.5,48 26.5,48" fill="${i.accent}"/>
    `):i.style==="student"?(t=`<path d="M11 25 C11 10 37 10 37 25 L34 20 L30 23 L24 19 L18 23 L14 20 Z" fill="${i.hair}"/>`,n=`
      <circle cx="15" cy="30" r="0.8" fill="#b56b49"/><circle cx="17" cy="31.5" r="0.8" fill="#b56b49"/>
      <circle cx="33" cy="30" r="0.8" fill="#b56b49"/><circle cx="31" cy="31.5" r="0.8" fill="#b56b49"/>
      <rect x="12" y="38" width="4" height="6" rx="2" fill="${i.accent}"/>
      <rect x="32" y="38" width="4" height="6" rx="2" fill="${i.accent}"/>
    `):i.style==="grandma"?(t=`<circle cx="24" cy="10" r="6" fill="${i.hair}" stroke="#cbd5e1" stroke-width="0.8"/><path d="M11 26 C11 11 37 11 37 26 C33 18 15 18 11 26 Z" fill="${i.hair}"/>`,n=`
      <circle cx="18.5" cy="28" r="3.8" fill="rgba(220,245,255,0.3)" stroke="${i.accent}" stroke-width="1.3"/>
      <circle cx="29.5" cy="28" r="3.8" fill="rgba(220,245,255,0.3)" stroke="${i.accent}" stroke-width="1.3"/>
      <line x1="22.3" y1="28" x2="25.7" y2="28" stroke="${i.accent}" stroke-width="1.2"/>
      <circle cx="20" cy="40.5" r="1.4" fill="#fffaf5"/><circle cx="24" cy="41.5" r="1.4" fill="#fffaf5"/><circle cx="28" cy="40.5" r="1.4" fill="#fffaf5"/>
    `):i.style==="critic"?(t=`<ellipse cx="23" cy="14" rx="14" ry="6.5" fill="${i.accent}" transform="rotate(-10 23 14)"/><rect x="22" y="6" width="2" height="4" fill="${i.accent}"/>`,n=`
      <circle cx="29.5" cy="27" r="4.2" fill="rgba(255,248,220,0.22)" stroke="#e0b341" stroke-width="1.5"/>
      <line x1="19" y1="31.5" x2="29" y2="31.5" stroke="#362825" stroke-width="1.6" stroke-linecap="round"/>
      <polygon points="22,36.5 26,36.5 24,40" fill="#362825"/>
    `):(t=`<path d="M12 24 C12 10 36 10 36 24 Z" fill="${i.accent}"/><rect x="8" y="20" width="10" height="4" rx="2" fill="#f2c94c"/>`,n=`
      <rect x="17" y="40" width="3" height="8" fill="#3b6ea5"/><rect x="28" y="40" width="3" height="8" fill="#3b6ea5"/>
      <circle cx="18.5" cy="43" r="1.2" fill="#f2c94c"/><circle cx="29.5" cy="43" r="1.2" fill="#f2c94c"/>
    `);let r="";return e==="happy"?r=`
      <circle cx="19" cy="27" r="2.2" fill="#1f2937"/>
      <circle cx="29" cy="27" r="2.2" fill="#1f2937"/>
      <circle cx="19.8" cy="26.2" r="0.8" fill="#fff"/>
      <circle cx="29.8" cy="26.2" r="0.8" fill="#fff"/>
      <ellipse cx="15" cy="31" rx="2.5" ry="1.4" fill="#fb7185" opacity="0.55"/>
      <ellipse cx="33" cy="31" rx="2.5" ry="1.4" fill="#fb7185" opacity="0.55"/>
      <path d="M19 32.5 Q24 37.5 29 32.5" stroke="#1f2937" stroke-width="2" fill="none" stroke-linecap="round"/>
    `:e==="impatient"?r=`
      <line x1="16" y1="23.5" x2="21.5" y2="24.5" stroke="#1f2937" stroke-width="1.8" stroke-linecap="round"/>
      <line x1="32" y1="23.5" x2="26.5" y2="24.5" stroke="#1f2937" stroke-width="1.8" stroke-linecap="round"/>
      <circle cx="19" cy="27.5" r="2" fill="#1f2937"/>
      <circle cx="29" cy="27.5" r="2" fill="#1f2937"/>
      <circle cx="24" cy="33.5" r="2.5" fill="#7a2e2e"/>
      <path d="M36 19 C38 22 39 24.5 36 26 C33 24.5 34 22 36 19 Z" fill="#38bdf8" stroke="#0284c7" stroke-width="0.6"/>
    `:r=`
      <circle cx="24" cy="26" r="12.5" fill="#fca5a5" opacity="0.3"/>
      <line x1="15.5" y1="22.5" x2="22" y2="25.5" stroke="#7f1d1d" stroke-width="2.2" stroke-linecap="round"/>
      <line x1="32.5" y1="22.5" x2="26" y2="25.5" stroke="#7f1d1d" stroke-width="2.2" stroke-linecap="round"/>
      <circle cx="19" cy="28" r="2.2" fill="#1f2937"/>
      <circle cx="29" cy="28" r="2.2" fill="#1f2937"/>
      <path d="M19 35.5 Q24 31 29 35.5" stroke="#7f1d1d" stroke-width="2.2" fill="none" stroke-linecap="round"/>
    `,`
    <svg viewBox="0 0 48 48" width="100%" height="100%" aria-hidden="true">
      <path d="M11 48 C11 37 37 37 37 48 Z" fill="${i.shirt}"/>
      <circle cx="24" cy="26" r="12.5" fill="${i.skin}" stroke="#3b2316" stroke-width="1.2"/>
      ${t}
      ${r}
      ${n}
    </svg>
  `}function Km(i){const e=new Qe,t=new Qe;e.add(t);const n=xc[Math.abs(Number(i)||0)%xc.length],r=rl(n),s=1.24*(r.userData.baseScale||1);r.scale.setScalar(s),t.add(r);const o=new O(new Qn(.6,20),new Ct({color:"#120804",transparent:!0,opacity:.48,depthWrite:!1}));return o.rotation.x=-Math.PI/2,o.position.y=.03,e.add(o),e.rotation.y=-Math.PI/2,{root:e,bodyPivot:t,model:r,rig:r.userData.animRig,face:r.userData.faceRig}}function jm(i){const e=new Qe;i.add(e);let t=new q(10.5,0,1.6);const n=new Map;let r=[];function s(l,h){t.set(l,0,h)}function o(l){const h=n.get(l);h&&(h.celebrateTimer=.78,os(h.actor.model,"happy"),r.push(h),n.delete(l))}function a(){for(const l of n.values())e.remove(l.actor.root);n.clear();for(const l of r)e.remove(l.actor.root);r=[]}function u(l,h,d){const f=(l||[]).slice(0,3),p=new Set(f.map(g=>g.id));for(const[g,m]of n.entries())p.has(g)||(e.remove(m.actor.root),n.delete(g));const _=[];f.forEach((g,m)=>{let c=n.get(g.id);const v=t.x+1.9+m*1.55,E=t.z+(m===0?0:m===1?-.65:.68);if(!c){const z=Km(g.id);z.root.position.set(v+2.2,0,E),e.add(z.root),c={orderId:g.id,actor:z,x:v+2.2,z:E,mood:"happy",kind:g.kind},n.set(g.id,c)}const S=Math.max(0,Math.min(1,g.timeLeft/g.timeLimit));c.mood=Yo(S),c.x+=(v-c.x)*Math.min(1,h*6),c.z+=(E-c.z)*Math.min(1,h*6),c.actor.root.position.set(c.x,0,c.z);const P=c.mood==="angry"?"angry":c.mood==="impatient"?"hungry":"happy";os(c.actor.model,P);const{rig:T,face:I,bodyPivot:R}=c.actor,y=c.mood==="angry"?14:c.mood==="impatient"?7.5:3.2,M=c.mood==="angry"?.14:c.mood==="impatient"?.08:.035;R.position.y=Math.abs(Math.sin(d*y+m))*M,R.rotation.z=c.mood==="angry"?Math.sin(d*18)*.11:0,T.body.scale.y=1+Math.sin(d*2.8+m)*.02,T.blinkTimer-=h,T.blinkTimer<=0&&(T.isBlinking=!T.isBlinking,T.blinkTimer=T.isBlinking?.11:2.2+Math.random()*2.6);const U=T.isBlinking?.1:1;I.leftEyeWrap.scale.y+=(U-I.leftEyeWrap.scale.y)*.35,I.rightEyeWrap.scale.y+=(U-I.rightEyeWrap.scale.y)*.35,c.mood==="angry"?(T.leftArm.rotation.x=-2.2+Math.sin(d*18)*.35,T.rightArm.rotation.x=-2.2-Math.sin(d*18)*.35):c.mood==="impatient"?(T.leftArm.rotation.x=-.45+Math.sin(d*7)*.15,T.rightArm.rotation.x=-.45-Math.sin(d*7)*.15):(T.leftArm.rotation.x=Math.sin(d*2.2+m)*.12,T.rightArm.rotation.x=-Math.sin(d*2.2+m)*.12),_.push({orderId:g.id,kind:g.kind,mood:c.mood,x:c.x,y:2.55,z:c.z})});for(let g=r.length-1;g>=0;g--){const m=r[g];if(m.celebrateTimer-=h,m.celebrateTimer<=0){e.remove(m.actor.root),r.splice(g,1);continue}const c=1-m.celebrateTimer/.78;m.actor.root.position.x+=h*2.2,m.actor.bodyPivot.position.y=Math.sin(c*Math.PI)*1.25,m.actor.rig.leftArm.rotation.x=-2.6,m.actor.rig.rightArm.rotation.x=-2.6,m.actor.root.rotation.y+=h*10}return _}return{setServingAnchor:s,triggerServe:o,clear:a,sync:u}}const Xr=520;function Zm(i){const e=new Be(.14,.14,.14),t=new Ct({color:16777215,transparent:!0,opacity:.92}),n=new Uu(e,t,Xr);n.instanceMatrix.setUsage(iu),n.frustumCulled=!1;const r=new Pt,s=new Ve,o=[];for(let m=0;m<Xr;m++)o.push({active:!1,x:0,y:-50,z:0,vx:0,vy:0,vz:0,life:0,maxLife:1,scale:1,grow:0,gravity:0,rotSpeed:0,r:1,g:1,b:1}),r.position.set(0,-50,0),r.scale.setScalar(.001),r.updateMatrix(),n.setMatrixAt(m,r.matrix),n.setColorAt(m,s.setRGB(1,1,1));n.instanceMatrix.needsUpdate=!0,n.instanceColor&&(n.instanceColor.needsUpdate=!0),i.add(n);let a=0;function u(m){const c=o[a];a=(a+1)%Xr,c.active=!0,c.x=m.x,c.y=m.y,c.z=m.z,c.vx=m.vx||0,c.vy=m.vy||0,c.vz=m.vz||0,c.life=0,c.maxLife=m.life||.6,c.scale=m.scale||1,c.grow=m.grow||0,c.gravity=m.gravity||0,c.rotSpeed=m.rotSpeed||3,s.set(m.color||"#ffffff"),c.r=s.r,c.g=s.g,c.b=s.b}function l(m,c,v=1.65){u({x:m+(Math.random()-.5)*.35,y:v,z:c+(Math.random()-.5)*.35,vx:(Math.random()-.5)*.35,vy:1.45+Math.random()*.6,vz:(Math.random()-.5)*.35,life:.75+Math.random()*.35,scale:.9,grow:1.4,color:"#f8fafc",rotSpeed:1.8})}function h(m,c,v=1.65){u({x:m+(Math.random()-.5)*.4,y:v,z:c+(Math.random()-.5)*.4,vx:(Math.random()-.5)*.55,vy:2.1+Math.random()*.9,vz:(Math.random()-.5)*.55,life:.95+Math.random()*.4,scale:1.35,grow:1.8,color:Math.random()<.35?"#fb923c":"#27272a",rotSpeed:2.2})}function d(m,c,v="#ef4444"){for(let E=0;E<6;E++)u({x:m+(Math.random()-.5)*.25,y:1.25,z:c+(Math.random()-.5)*.25,vx:(Math.random()-.5)*3.2,vy:2.4+Math.random()*1.8,vz:(Math.random()-.5)*3.2,life:.38+Math.random()*.2,scale:.65,gravity:11,color:v,rotSpeed:9})}function f(m,c){for(let v=0;v<5;v++)u({x:m+(Math.random()-.5)*.45,y:.2,z:c+(Math.random()-.5)*.45,vx:(Math.random()-.5)*1.4,vy:.8+Math.random()*.6,vz:(Math.random()-.5)*1.4,life:.4+Math.random()*.2,scale:1,grow:1.2,color:"#fef3c7",rotSpeed:2})}function p(m,c,v){const E=Math.sin(v),S=Math.cos(v);for(let P=0;P<3;P++)u({x:m+E*.75+(Math.random()-.5)*.25,y:1.15,z:c+S*.75+(Math.random()-.5)*.25,vx:E*(4.5+Math.random()*2.2)+(Math.random()-.5)*1.4,vy:.8+(Math.random()-.5)*.8,vz:S*(4.5+Math.random()*2.2)+(Math.random()-.5)*1.4,life:.42+Math.random()*.2,scale:1.1,grow:1.5,color:"#f0f9ff",rotSpeed:4})}function _(m,c){const v=["#fbbf24","#fb7185","#34d399","#38bdf8","#fde047"];for(let E=0;E<24;E++){const S=Math.random()*Math.PI*2,P=2+Math.random()*3.8;u({x:m,y:1.45,z:c,vx:Math.cos(S)*P,vy:4.5+Math.random()*3.5,vz:Math.sin(S)*P,life:.9+Math.random()*.45,scale:.8+Math.random()*.45,gravity:9.5,color:v[E%v.length],rotSpeed:11})}}function g(m){for(let c=0;c<Xr;c++){const v=o[c];if(!v.active)continue;if(v.life+=m,v.life>=v.maxLife){v.active=!1,r.position.set(0,-50,0),r.scale.setScalar(.001),r.updateMatrix(),n.setMatrixAt(c,r.matrix);continue}const E=v.life/v.maxLife;v.vy-=v.gravity*m,v.x+=v.vx*m,v.y+=v.vy*m,v.z+=v.vz*m;const S=Math.max(.001,(v.scale+v.grow*E)*(1-E*E));r.position.set(v.x,v.y,v.z),r.rotation.set(v.life*v.rotSpeed,v.life*v.rotSpeed*.7,0),r.scale.setScalar(S),r.updateMatrix(),n.setMatrixAt(c,r.matrix),n.setColorAt(c,s.setRGB(v.r,v.g,v.b))}n.instanceMatrix.needsUpdate=!0,n.instanceColor&&(n.instanceColor.needsUpdate=!0)}return{burstSteam:l,burstSmoke:h,burstChop:d,burstDash:f,burstFoam:p,burstServeConfetti:_,update:g}}function Jm(){let i=null,e=null,t=null,n=null,r=!1,s=null,o=0,a=!1,u=!1,l=1;function h(){if(!i){const I=window.AudioContext||window.webkitAudioContext;if(!I)return;i=new I,e=i.createGain(),e.gain.value=r?0:.72,e.connect(i.destination),t=i.createGain(),t.gain.value=.2,t.connect(e),n=i.createGain(),n.gain.value=.88,n.connect(e)}i.state==="suspended"&&i.resume().catch(()=>{})}function d(I){r=I,e&&i&&e.gain.setTargetAtTime(r?0:.72,i.currentTime,.03)}function f(){return d(!r),r}function p(I=.55){l=Math.min(l,I)}function _(I,R,y="sine",M=.25,U=0,z=null){if(!i||r)return;const k=i.currentTime,$=i.createOscillator(),B=i.createGain(),V=i.createStereoPanner?i.createStereoPanner():null;$.type=y,$.frequency.setValueAtTime(I,k),z&&$.frequency.exponentialRampToValueAtTime(z,k+R),B.gain.setValueAtTime(.001,k),B.gain.linearRampToValueAtTime(M,k+.012),B.gain.exponentialRampToValueAtTime(.001,k+R),$.connect(B),V?(V.pan.value=Math.max(-.75,Math.min(.75,U/9)),B.connect(V),V.connect(n)):B.connect(n),$.start(k),$.stop(k+R+.02)}function g(I,R=1200,y=.2,M=0){if(!i||r)return;const U=Math.max(1,Math.floor(i.sampleRate*I)),z=i.createBuffer(1,U,i.sampleRate),k=z.getChannelData(0);for(let j=0;j<U;j++)k[j]=(Math.random()*2-1)*(1-j/U);const $=i.createBufferSource();$.buffer=z;const B=i.createBiquadFilter();B.type="bandpass",B.frequency.value=R,B.Q.value=1.2;const V=i.createGain();V.gain.value=y;const Z=i.createStereoPanner?i.createStereoPanner():null;$.connect(B),B.connect(V),Z?(Z.pan.value=Math.max(-.75,Math.min(.75,M/9)),V.connect(Z),Z.connect(n)):V.connect(n),$.start()}function m(I){if(!i||r)return;const R=I.x||0;switch(I.type){case"pickup":_(420,.09,"triangle",.22,R,640);break;case"drop":_(340,.08,"triangle",.2,R,210);break;case"chop_hit":g(.06,1700,.22,R),_(190,.06,"triangle",.22,R,95);break;case"chop_done":_(523,.1,"triangle",.22,R),setTimeout(()=>_(784,.14,"triangle",.24,R),60);break;case"cook_add":g(.18,2800,.15,R),_(310,.1,"sine",.16,R,460);break;case"cook_done":_(880,.16,"sine",.25,R),setTimeout(()=>_(1174,.24,"sine",.28,R),90);break;case"plate_add":_(760,.08,"sine",.18,R,920);break;case"dash":g(.14,900,.24,R),_(220,.12,"sine",.14,R,440);break;case"throw":_(380,.11,"sine",.16,R,720);break;case"wash_tick":g(.1,2400,.14,R);break;case"wash_done":_(660,.11,"sine",.2,R),setTimeout(()=>_(990,.18,"sine",.22,R),75);break;case"burn_warn":_(940,.12,"square",.14,R),setTimeout(()=>_(940,.12,"square",.14,R),160);break;case"fire_start":p(.45),g(.4,520,.34,R),_(180,.35,"sawtooth",.22,R,80);break;case"fire_out":g(.28,3200,.2,R),_(523,.14,"triangle",.2,R,784);break;case"serve_ok":p(.45),_(1568,.48,"sine",.32,R),_(3136,.32,"sine",.14,R),setTimeout(()=>_(523,.18,"triangle",.22,R),70),setTimeout(()=>_(659,.18,"triangle",.22,R),140),setTimeout(()=>_(784,.25,"triangle",.24,R),210);break;case"serve_wrong":case"order_expire":p(.5),_(240,.18,"sawtooth",.18,R,190),setTimeout(()=>_(175,.28,"sawtooth",.2,R,130),150);break;case"trash":_(240,.14,"triangle",.18,R,110);break;case"game_over":P(),_(523,.22,"triangle",.26),setTimeout(()=>_(659,.22,"triangle",.26),170),setTimeout(()=>_(784,.22,"triangle",.26),340),setTimeout(()=>_(1046,.55,"triangle",.3),510);break}}const c=[130.8,130.8,164.8,196,146.8,146.8,174.6,196],v=[523.3,659.3,784,659.3,587.3,698.5,880,784,659.3,523.3,587.3,659.3,784,659.3,587.3,523.3];function E(){if(!a||!i)return;const I=u?185:235;if(!r){const R=i.currentTime;if(l+=(1-l)*.25,t.gain.setTargetAtTime(.18*l,R,.04),o%2===0){const z=c[(o>>1)%c.length]*(u?1.06:1),k=i.createOscillator(),$=i.createGain();k.type="triangle",k.frequency.value=z,$.gain.setValueAtTime(.001,R),$.gain.linearRampToValueAtTime(.28,R+.015),$.gain.exponentialRampToValueAtTime(.001,R+.21),k.connect($),$.connect(t),k.start(R),k.stop(R+.24)}const y=v[o%v.length]*(u?1.06:1),M=i.createOscillator(),U=i.createGain();M.type="sine",M.frequency.value=y,U.gain.setValueAtTime(.001,R),U.gain.linearRampToValueAtTime(.16,R+.01),U.gain.exponentialRampToValueAtTime(.001,R+.16),M.connect(U),U.connect(t),M.start(R),M.stop(R+.18)}o++,s=setTimeout(E,I)}function S(){a||(h(),a=!0,o=0,E())}function P(){a=!1,s&&(clearTimeout(s),s=null)}function T(I){u=I}return{unlock:h,toggleMute:f,isMuted:()=>r,playEvent:m,startMusic:S,stopMusic:P,setPanic:T}}function Qm(i){const e=new Set;let t=!1,n=!1,r=!1,s=!1;function o(d){const f=d.target?.tagName;if(f==="INPUT"||f==="TEXTAREA")return;const p=d.code;["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space","Tab"].includes(p)&&d.preventDefault();const _=!e.has(p);e.add(p),_&&(p==="Space"||p==="KeyK"?i.onAction?.("interact"):p==="KeyE"||p==="KeyJ"?i.onAction?.("work"):p==="ShiftLeft"||p==="ShiftRight"||p==="KeyL"?i.onAction?.("dash"):p==="Tab"||p==="KeyQ"?i.onSwitchChef?.():p==="KeyM"&&i.onToggleMute?.())}function a(d){e.delete(d.code)}function u(){e.clear()}window.addEventListener("keydown",o),window.addEventListener("keyup",a),window.addEventListener("blur",u);function l(){let d=0,f=0;(e.has("KeyA")||e.has("ArrowLeft"))&&(d-=1),(e.has("KeyD")||e.has("ArrowRight"))&&(d+=1),(e.has("KeyW")||e.has("ArrowUp"))&&(f-=1),(e.has("KeyS")||e.has("ArrowDown"))&&(f+=1);let p=e.has("KeyE")||e.has("KeyJ");const _=navigator.getGamepads?navigator.getGamepads():[],g=_&&_[0];if(g){const m=g.axes[0]||0,c=g.axes[1]||0;Math.abs(m)>.2&&(d=m),Math.abs(c)>.2&&(f=c);const v=!!g.buttons[0]?.pressed,E=!!g.buttons[2]?.pressed,S=!!g.buttons[1]?.pressed,P=!!g.buttons[3]?.pressed;v&&!t&&i.onAction?.("interact"),E&&!n&&i.onAction?.("work"),S&&!r&&i.onAction?.("dash"),P&&!s&&i.onSwitchChef?.(),E&&(p=!0),t=v,n=E,r=S,s=P}return{moveX:d,moveZ:f,workHold:p}}function h(){window.removeEventListener("keydown",o),window.removeEventListener("keyup",a),window.removeEventListener("blur",u)}return{read:l,dispose:h}}const Oi=.42*Ee,bc=5.4,Ec=14.5,e0=.16,t0=1.05,n0=1.75,i0=5,r0=5.2,s0=19,zi=["#ff5c5c","#3b82f6","#10b981","#f59e0b"];function xn(i,e,t){return i<e?e:i>t?t:i}function lr(i){return i&&i.type!==Ae.FLOOR}function o0(i,e=[],t={}){const n=ji[i]||ji.bistro_sunlit,{rows:r,cols:s,tiles:o}=nl(n),a=t.rng||Math.random;let u=1,l=1;function h(A){return{id:u++,...A}}function d(A,Y="raw"){return h({kind:"ingredient",type:A,state:Y,chopProgress:Y==="raw"?0:1})}function f(A){return h({kind:A,ingredients:[],cookProgress:0,burnProgress:0,burned:!1,warned:!1})}function p(A=!1){return h({kind:"plate",dirty:A,washProgress:A?0:1,contents:[]})}function _(){return h({kind:"extinguisher"})}for(const A of o)A.initial==="pot"?A.item=f("pot"):A.initial==="pan"?A.item=f("pan"):A.initial==="plate"?A.item=p(!1):A.initial==="extinguisher"&&(A.item=_());const m=(e.length>0?e:[{id:"p1",name:"Chef 1",color:zi[0]},{id:"p2",name:"Chef 2",color:zi[1]}]).slice(0,4).map((A,Y)=>{const x=n.spawns[Y]||n.spawns[0],L=Pm(x.col,x.row,s,r);return{id:A.id,name:A.name||`Chef ${Y+1}`,color:A.color||zi[Y%zi.length],x:L.x,z:L.z,vx:0,vz:0,rot:0,speed:0,dashTimer:0,dashCooldown:0,dashDirX:0,dashDirZ:1,heldItem:null,targetTileIndex:-1,chopping:!1,washing:!1,spraying:!1,chopTickTimer:0,input:{moveX:0,moveZ:0,workHold:!1},actionAnim:0,throwAnim:0}}),c={levelId:n.id,levelDef:n,cols:s,rows:r,tiles:o,chefs:m,orders:[],floorItems:[],projectiles:[],pendingPlates:[],events:[],time:0,timeLeft:n.duration,score:0,combo:0,servedCount:0,failedCount:0,tipsTotal:0,firesOut:0,maxCombo:0,orderTimer:1.5,gameOver:!1,paused:!1};function v(A,Y={}){c.events.push({type:A,...Y})}function E(A,Y){return A<0||A>=s||Y<0||Y>=r?null:o[Y*s+A]}function S(A){return A?A.row*s+A.col:-1}function P(A,Y){const x=Math.round(A/Ee+(s-1)/2),L=Math.round(Y/Ee+(r-1)/2);return{col:x,row:L}}function T(A){return c.chefs.find(Y=>Y.id===A)||null}function I(){if(c.orders.length>=i0)return;const A=n.recipes,Y=A[Math.floor(a()*A.length)],x=il[Y],L={id:l++,recipeId:Y,name:x.name,shortName:x.shortName,points:x.points,timeLeft:x.timeLimit,timeLimit:x.timeLimit,icons:x.icons,kind:x.kind,badgeGradient:x.badgeGradient};c.orders.push(L),v("order_new",{orderId:L.id,recipeId:Y})}I(),I();function R(A){const Y=Math.sin(A.rot),x=Math.cos(A.rot);let L=-1,N=1/0;const F=Math.round(A.x/Ee+(s-1)/2),H=Math.round(A.z/Ee+(r-1)/2);for(let J=H-1;J<=H+1;J++)for(let ve=F-1;ve<=F+1;ve++){const C=E(ve,J);if(!lr(C))continue;const Le=C.x-A.x,oe=C.z-A.z,ne=Math.hypot(Le,oe);if(ne>Ee*1.48||ne<.01)continue;const ae=(Le*Y+oe*x)/ne;if(ae<.25)continue;const we=ne-ae*.72;we<N&&(N=we,L=S(C))}A.targetTileIndex=L}function y(A){const Y=-((s-1)/2)*Ee,x=(s-1)/2*Ee,L=-((r-1)/2)*Ee,N=(r-1)/2*Ee;A.x=xn(A.x,Y,x),A.z=xn(A.z,L,N);const F=Ee*.5;for(let H=0;H<2;H++)for(let J=0;J<o.length;J++){const ve=o[J];if(!lr(ve))continue;const C=xn(A.x,ve.x-F,ve.x+F),Le=xn(A.z,ve.z-F,ve.z+F),oe=A.x-C,ne=A.z-Le,ae=oe*oe+ne*ne;if(ae<Oi*Oi)if(ae>1e-6){const we=Math.sqrt(ae),fe=Oi-we;A.x+=oe/we*fe,A.z+=ne/we*fe}else{const we=F+Oi-Math.abs(A.x-ve.x),fe=F+Oi-Math.abs(A.z-ve.z);we<fe?A.x+=A.x<ve.x?-we:we:A.z+=A.z<ve.z?-fe:fe}}}function M(A){let Y=-1,x=Ee*.95;for(let L=0;L<c.floorItems.length;L++){const N=c.floorItems[L],F=Math.hypot(N.x-A.x,N.z-A.z);F<x&&(x=F,Y=L)}return Y}function U(A,Y,x){let L=-1,N=1/0;for(let F=0;F<c.orders.length;F++){const H=c.orders[F];Im(Y,H.recipeId)&&H.timeLeft<N&&(N=H.timeLeft,L=F)}if(A.heldItem=null,A.actionAnim=1,c.pendingPlates.push(r0),L>=0){const F=c.orders.splice(L,1)[0];c.combo=Math.min(4,c.combo+1),c.maxCombo=Math.max(c.maxCombo,c.combo);const H=xn(F.timeLeft/F.timeLimit,0,1),J=Math.round(F.points*.25*H*(.7+c.combo*.3)),ve=F.points+J;c.score+=ve,c.tipsTotal+=J,c.servedCount+=1,v("serve_ok",{orderId:F.id,x:x.x,z:x.z,recipeId:F.recipeId,points:F.points,tip:J,total:ve,combo:c.combo}),c.orders.length<2&&I()}else{c.combo=0,c.failedCount+=1;const F=Math.min(c.score,15);c.score-=F,v("serve_wrong",{x:x.x,z:x.z,penalty:F})}}function z(A){if(c.gameOver||c.paused)return;A.chopping=!1,A.washing=!1,R(A);const Y=A.targetTileIndex>=0?o[A.targetTileIndex]:null,x=A.heldItem;if(!x&&(!Y||!Y.item&&Y.type!==Ae.CRATE)){const N=M(A);if(N>=0){const F=c.floorItems.splice(N,1)[0];A.heldItem=F.item,A.actionAnim=1,v("pickup",{x:F.x,z:F.z,chefId:A.id});return}}if(!Y){if(x){const N=A.x+Math.sin(A.rot)*(Ee*.55),F=A.z+Math.cos(A.rot)*(Ee*.55),H=P(N,F),J=E(H.col,H.row);J&&!lr(J)&&(c.floorItems.push({x:N,z:F,item:x}),A.heldItem=null,A.actionAnim=1,v("drop",{x:N,z:F,chefId:A.id}))}return}const L=Y.item;if(Y.type===Ae.SERVING){x&&x.kind==="plate"&&!x.dirty&&x.contents.length>0?U(A,x,Y):v("bump",{x:Y.x,z:Y.z});return}if(Y.type===Ae.TRASH){if(!x)return;x.kind==="ingredient"?(A.heldItem=null,A.actionAnim=1,v("trash",{x:Y.x,z:Y.z})):x.kind==="plate"&&!x.dirty&&x.contents.length>0?(x.contents=[],A.actionAnim=1,v("trash",{x:Y.x,z:Y.z})):(x.kind==="pot"||x.kind==="pan")&&(x.ingredients.length>0||x.burned)&&(x.ingredients=[],x.cookProgress=0,x.burnProgress=0,x.burned=!1,x.warned=!1,A.actionAnim=1,v("trash",{x:Y.x,z:Y.z}));return}if(Y.type===Ae.CRATE&&!x&&!L){A.heldItem=d(Y.ingredient,"raw"),A.actionAnim=1,v("pickup",{x:Y.x,z:Y.z,chefId:A.id,ingredient:Y.ingredient});return}if(x&&L){if((L.kind==="pot"||L.kind==="pan")&&_c(L,x)){L.ingredients.push({type:x.type,state:"chopped"}),L.cookProgress>=1&&(L.cookProgress=Math.max(.15,L.cookProgress*.55),L.burnProgress=0,L.warned=!1),A.heldItem=null,A.actionAnim=1,v("cook_add",{x:Y.x,z:Y.z,kind:L.kind,ingredient:x.type});return}if(L.kind==="plate"&&x.kind==="ingredient"&&qo(L,x.type,x.state)){L.contents.push({type:x.type,state:x.state}),A.heldItem=null,A.actionAnim=1,v("plate_add",{x:Y.x,z:Y.z,ingredient:x.type});return}if(x.kind==="plate"&&(L.kind==="pot"||L.kind==="pan")&&vc(L,x)){for(const N of L.ingredients)x.contents.push({type:N.type,state:"cooked"});L.ingredients=[],L.cookProgress=0,L.burnProgress=0,L.burned=!1,L.warned=!1,A.actionAnim=1,v("plate_add",{x:Y.x,z:Y.z,kind:L.kind});return}if((x.kind==="pot"||x.kind==="pan")&&L.kind==="plate"&&vc(x,L)){for(const N of x.ingredients)L.contents.push({type:N.type,state:"cooked"});x.ingredients=[],x.cookProgress=0,x.burnProgress=0,x.burned=!1,x.warned=!1,A.actionAnim=1,v("plate_add",{x:Y.x,z:Y.z,kind:x.kind});return}if(x.kind==="plate"&&L.kind==="ingredient"&&qo(x,L.type,L.state)){x.contents.push({type:L.type,state:L.state}),Y.item=null,A.actionAnim=1,v("plate_add",{x:Y.x,z:Y.z,ingredient:L.type});return}if(Y.type===Ae.STOVE)return;(Y.type===Ae.COUNTER||Y.type===Ae.CHOPPING||Y.type===Ae.CONVEYOR)&&(Y.item=x,A.heldItem=L,A.actionAnim=1,v("drop",{x:Y.x,z:Y.z,chefId:A.id}));return}if(!x&&L){Y.type===Ae.SINK&&L.kind==="plate"&&L.dirty&&L.washProgress<1,A.heldItem=L,Y.item=null,A.actionAnim=1,v("pickup",{x:Y.x,z:Y.z,chefId:A.id});return}if(x&&!L){if(Y.type===Ae.STOVE){(x.kind==="pot"||x.kind==="pan")&&(Y.item=x,A.heldItem=null,A.actionAnim=1,v("drop",{x:Y.x,z:Y.z,chefId:A.id}));return}if(Y.type===Ae.SINK){x.kind==="plate"&&x.dirty&&(Y.item=x,A.heldItem=null,A.actionAnim=1,v("drop",{x:Y.x,z:Y.z,chefId:A.id}));return}if(Y.type===Ae.PLATE_RETURN)return;Y.item=x,A.heldItem=null,A.actionAnim=1,v("drop",{x:Y.x,z:Y.z,chefId:A.id})}}function k(A){if(c.gameOver||c.paused||!A.heldItem||A.heldItem.kind!=="ingredient")return;const Y=Math.sin(A.rot),x=Math.cos(A.rot),L=9.2;c.projectiles.push({id:u++,x:A.x+Y*.45,y:1.35,z:A.z+x*.45,vx:Y*L,vy:4.8,vz:x*L,item:A.heldItem,ownerId:A.id,age:0}),A.heldItem=null,A.throwAnim=1,v("throw",{x:A.x,z:A.z,chefId:A.id})}function $(A){if(c.gameOver||c.paused)return;R(A);const Y=A.targetTileIndex>=0?o[A.targetTileIndex]:null;A.heldItem&&A.heldItem.kind==="extinguisher"||!A.heldItem&&Y&&Y.type===Ae.CHOPPING&&Y.item&&Y.item.kind==="ingredient"&&Y.item.state==="raw"&&jn[Y.item.type]?.choppable||!A.heldItem&&Y&&Y.type===Ae.SINK&&Y.item&&Y.item.kind==="plate"&&Y.item.dirty||A.heldItem&&A.heldItem.kind==="ingredient"&&k(A)}function B(A){c.gameOver||c.paused||A.dashCooldown>0||(A.dashTimer=e0,A.dashCooldown=t0,A.dashDirX=Math.sin(A.rot),A.dashDirZ=Math.cos(A.rot),v("dash",{x:A.x,z:A.z,chefId:A.id}))}function V(A,Y){const x=T(A);x&&(x.input.moveX=xn(Number(Y.moveX)||0,-1,1),x.input.moveZ=xn(Number(Y.moveZ)||0,-1,1),x.input.workHold=!!Y.workHold)}function Z(A,Y){const x=T(A);x&&(Y==="interact"?z(x):Y==="dash"?B(x):Y==="throw"?k(x):Y==="work"&&$(x))}function j(A){for(let Y=c.projectiles.length-1;Y>=0;Y--){const x=c.projectiles[Y];x.age+=A,x.x+=x.vx*A,x.z+=x.vz*A,x.vy-=s0*A,x.y+=x.vy*A;const L=P(x.x,x.z),N=E(L.col,L.row);if(N&&N.item&&(N.item.kind==="pot"||N.item.kind==="pan")&&x.y<=1.65&&x.vy<0&&_c(N.item,x.item)){N.item.ingredients.push({type:x.item.type,state:"chopped"}),v("cook_add",{x:N.x,z:N.z,kind:N.item.kind,ingredient:x.item.type}),c.projectiles.splice(Y,1);continue}if(N&&lr(N)&&x.y<=1.15&&x.vy<0&&x.age>.08){if(!N.item&&(N.type===Ae.COUNTER||N.type===Ae.CHOPPING||N.type===Ae.CONVEYOR)){N.item=x.item,v("drop",{x:N.x,z:N.z}),c.projectiles.splice(Y,1);continue}if(N.type===Ae.TRASH){v("trash",{x:N.x,z:N.z}),c.projectiles.splice(Y,1);continue}x.vx*=-.25,x.vz*=-.25,x.vy=0}if(x.y<=.25||x.age>2.5){const F=-((s-1)/2)*Ee,H=(s-1)/2*Ee,J=-((r-1)/2)*Ee,ve=(r-1)/2*Ee,C=xn(x.x,F,H),Le=xn(x.z,J,ve);c.floorItems.push({x:C,z:Le,item:x.item}),v("drop",{x:C,z:Le}),c.projectiles.splice(Y,1)}}}function se(A){const x=new Set;for(const L of o)if(!(L.type!==Ae.CONVEYOR||!L.item)&&!x.has(L.item.id)&&(L.conveyorProgress+=.72*A,L.conveyorProgress>=1)){const N=L.col+L.conveyorDir.x,F=L.row+L.conveyorDir.z,H=E(N,F);if(H&&H.type===Ae.CONVEYOR&&!H.item)H.item=L.item,H.conveyorProgress=0,L.item=null,L.conveyorProgress=0,x.add(H.item.id);else{const J=-L.conveyorDir.x;let ve=L.col;for(;;){const Le=E(ve+J,L.row);if(Le&&Le.type===Ae.CONVEYOR)ve+=J;else break}const C=E(ve,L.row);C&&C!==L&&!C.item?(C.item=L.item,C.conveyorProgress=0,L.item=null,L.conveyorProgress=0,x.add(C.item.id)):L.conveyorProgress=.99}}}function me(A){if(c.gameOver||c.paused)return;if(A=xn(A,0,.05),c.time+=A,c.timeLeft=Math.max(0,c.timeLeft-A),c.timeLeft<=0){c.gameOver=!0,v("game_over",{score:c.score,stars:be()});return}c.orderTimer-=A,c.orderTimer<=0&&(I(),c.orderTimer=n.orderInterval*(c.timeLeft<60?.85:1));for(let x=c.orders.length-1;x>=0;x--){const L=c.orders[x];if(L.timeLeft-=A,L.timeLeft<=0){c.orders.splice(x,1),c.combo=0,c.failedCount+=1;const N=Math.min(c.score,20);c.score-=N,v("order_expire",{orderId:L.id,penalty:N})}}for(let x=c.pendingPlates.length-1;x>=0;x--)if(c.pendingPlates[x]-=A,c.pendingPlates[x]<=0){const L=o.find(N=>N.type===Ae.PLATE_RETURN&&!N.item)||o.find(N=>N.type===Ae.COUNTER&&!N.item);L?(L.item=p(!0),c.pendingPlates.splice(x,1),v("plate_return",{x:L.x,z:L.z})):c.pendingPlates[x]=1}for(const x of c.chefs){x.actionAnim=Math.max(0,x.actionAnim-A*5),x.throwAnim=Math.max(0,x.throwAnim-A*4),x.dashCooldown=Math.max(0,x.dashCooldown-A),x.chopping=!1,x.washing=!1,x.spraying=!1;let L=x.input.moveX,N=x.input.moveZ;const F=Math.hypot(L,N);if(F>1&&(L/=F,N/=F),x.dashTimer>0)x.dashTimer=Math.max(0,x.dashTimer-A),x.vx=x.dashDirX*Ec,x.vz=x.dashDirZ*Ec;else{const H=L*bc,J=N*bc,ve=1-Math.exp(-A*18);if(x.vx+=(H-x.vx)*ve,x.vz+=(J-x.vz)*ve,F>.08){let Le=Math.atan2(L,N)-x.rot;for(;Le>Math.PI;)Le-=Math.PI*2;for(;Le<-Math.PI;)Le+=Math.PI*2;x.rot+=Le*Math.min(1,A*16)}}if(x.x+=x.vx*A,x.z+=x.vz*A,x.speed=Math.hypot(x.vx,x.vz),y(x),R(x),x.input.workHold){const H=x.targetTileIndex>=0?o[x.targetTileIndex]:null;if(x.heldItem&&x.heldItem.kind==="extinguisher"){x.spraying=!0;const J=Math.sin(x.rot),ve=Math.cos(x.rot);for(const C of o){if(C.fire<=0)continue;const Le=C.x-x.x,oe=C.z-x.z,ne=Math.hypot(Le,oe);ne<Ee*2.5&&(Le*J+oe*ve)/Math.max(.01,ne)>.55&&(C.fire=Math.max(0,C.fire-A*.95),C.fire<=0&&(C.fireSpreadTimer=0,c.firesOut+=1,v("fire_out",{x:C.x,z:C.z})))}}else if(H&&H.type===Ae.CHOPPING&&H.item&&H.item.kind==="ingredient"&&H.item.state==="raw"&&jn[H.item.type]?.choppable){x.chopping=!0;const J=jn[H.item.type];H.item.chopProgress=Math.min(1,H.item.chopProgress+A/J.chopTime),x.chopTickTimer-=A,x.chopTickTimer<=0&&(x.chopTickTimer=.24,v("chop_hit",{x:H.x,z:H.z,ingredient:H.item.type})),H.item.chopProgress>=1&&(H.item.state="chopped",v("chop_done",{x:H.x,z:H.z,ingredient:H.item.type}))}else H&&H.type===Ae.SINK&&H.item&&H.item.kind==="plate"&&H.item.dirty&&(x.washing=!0,H.item.washProgress=Math.min(1,H.item.washProgress+A/n0),x.chopTickTimer-=A,x.chopTickTimer<=0&&(x.chopTickTimer=.35,v("wash_tick",{x:H.x,z:H.z})),H.item.washProgress>=1&&(H.item.dirty=!1,H.item.contents=[],v("wash_done",{x:H.x,z:H.z})))}}for(let x=0;x<c.chefs.length;x++)for(let L=x+1;L<c.chefs.length;L++){const N=c.chefs[x],F=c.chefs[L],H=F.x-N.x,J=F.z-N.z,ve=Math.hypot(H,J),C=Oi*1.85;if(ve<C&&ve>1e-4){const Le=(C-ve)*.5,oe=H/ve,ne=J/ve;N.x-=oe*Le,N.z-=ne*Le,F.x+=oe*Le,F.z+=ne*Le,y(N),y(F)}}const Y=n.cookSpeedMult||1;for(const x of o){if(x.type===Ae.STOVE&&x.item&&(x.item.kind==="pot"||x.item.kind==="pan")){const L=x.item,N=L.kind==="pot"?3:1;if(L.ingredients.length>0&&!L.burned){if(L.cookProgress<1){const F=Lm(L)/Y,H=L.ingredients.length>=N?1:.45;L.cookProgress=Math.min(1,L.cookProgress+A/F*H),L.cookProgress>=1&&v("cook_done",{x:x.x,z:x.z,kind:L.kind})}else if(L.ingredients.length>=N){const F=Dm(L)/Y;L.burnProgress=Math.min(1,L.burnProgress+A/F),L.burnProgress>.45&&!L.warned&&(L.warned=!0,v("burn_warn",{x:x.x,z:x.z})),L.burnProgress>=1&&(L.burned=!0,x.fire=1,x.fireSpreadTimer=11,v("fire_start",{x:x.x,z:x.z}))}}}if(x.fire>0&&(x.fire=Math.min(1,x.fire+A*.08),x.fireSpreadTimer-=A,x.fireSpreadTimer<=0)){x.fireSpreadTimer=12;const N=[[1,0],[-1,0],[0,1],[0,-1]].map(([F,H])=>E(x.col+F,x.row+H)).filter(F=>F&&lr(F)&&F.fire<=0&&F.type!==Ae.SINK&&F.type!==Ae.SERVING);if(N.length>0){const F=N[Math.floor(a()*N.length)];F.fire=.75,F.fireSpreadTimer=12,v("fire_start",{x:F.x,z:F.z})}}}se(A),j(A)}function be(){const[A,Y,x]=n.starThresholds;return c.score>=x?3:c.score>=Y?2:c.score>=A?1:0}function Ge(){if(c.events.length===0)return[];const A=c.events;return c.events=[],A}function Je(){return{levelId:c.levelId,time:+c.time.toFixed(2),timeLeft:+c.timeLeft.toFixed(2),score:c.score,combo:c.combo,maxCombo:c.maxCombo,servedCount:c.servedCount,failedCount:c.failedCount,tipsTotal:c.tipsTotal,firesOut:c.firesOut,gameOver:c.gameOver,stars:be(),orders:c.orders.map(A=>({id:A.id,recipeId:A.recipeId,name:A.name,shortName:A.shortName,points:A.points,timeLeft:+A.timeLeft.toFixed(2),timeLimit:A.timeLimit,icons:A.icons,kind:A.kind,badgeGradient:A.badgeGradient})),chefs:c.chefs.map(A=>({id:A.id,name:A.name,color:A.color,x:+A.x.toFixed(3),z:+A.z.toFixed(3),rot:+A.rot.toFixed(3),speed:+A.speed.toFixed(2),dashTimer:+A.dashTimer.toFixed(3),dashCooldown:+A.dashCooldown.toFixed(2),heldItem:A.heldItem,targetTileIndex:A.targetTileIndex,chopping:A.chopping,washing:A.washing,spraying:A.spraying,actionAnim:+A.actionAnim.toFixed(2),throwAnim:+A.throwAnim.toFixed(2)})),tiles:o.map((A,Y)=>A.item||A.fire>0?{i:Y,item:A.item,fire:+A.fire.toFixed(2),cp:+A.conveyorProgress.toFixed(2)}:null).filter(Boolean),floorItems:c.floorItems.map(A=>({x:+A.x.toFixed(2),z:+A.z.toFixed(2),item:A.item})),projectiles:c.projectiles.map(A=>({id:A.id,x:+A.x.toFixed(2),y:+A.y.toFixed(2),z:+A.z.toFixed(2),item:A.item}))}}return{sim:c,step:me,setInput:V,triggerAction:Z,getSnapshot:Je,drainEvents:Ge,getStarRating:be}}function a0(i){let e=null,t="idle",n=null,r=null,s=null,o=0,a=0;function u(){return e&&(e.readyState===WebSocket.OPEN||e.readyState===WebSocket.CONNECTING)?Promise.resolve(e):new Promise((T,I)=>{const y=`${location.protocol==="https:"?"wss:":"ws:"}//${location.host}/ws`,M=new WebSocket(y);e=M;const U=setTimeout(()=>{M.readyState!==WebSocket.OPEN&&(M.close(),I(new Error("Tidak dapat terhubung ke server multiplayer. Pastikan server aktif!")))},4500);M.onopen=()=>{clearTimeout(U),T(M)},M.onerror=()=>{clearTimeout(U),I(new Error("Koneksi WebSocket gagal. Coba jalankan npm run dev."))},M.onclose=()=>{t==="online"&&i.onError?.("Terputus dari server multiplayer."),e=null},M.onmessage=z=>{let k;try{k=JSON.parse(z.data)}catch{return}k.type==="welcome"?n=k.playerId:k.type==="room_joined"?(n=k.playerId,r=k.room,t="online",i.onRoomUpdate?.(r,n)):k.type==="room_state"?(r=k.room,i.onRoomUpdate?.(r,n)):k.type==="game_started"?(r=k.room,i.onGameStart?.(r,k.snapshot,n,"online")):k.type==="returned_lobby"?(r=k.room,i.onReturnLobby?.(r,n)):k.type==="snapshot"?i.onSnapshot?.(k.snapshot):k.type==="events"?i.onEvents?.(k.events):k.type==="error"&&i.onError?.(k.message)}})}function l(T){e&&e.readyState===WebSocket.OPEN&&e.send(JSON.stringify(T))}async function h(T,I){await u(),l({type:"create_room",name:T,levelId:I})}async function d(T,I){await u(),l({type:"join_room",code:T.toUpperCase().trim(),name:I})}function f(T){t==="online"&&l({type:"select_level",levelId:T})}function p(){l({type:"start_game"})}function _(T){t==="solo"?c(T||s?.sim.levelId||"bistro_sunlit",r?.players?.[0]?.name||"Chef"):t==="online"&&l({type:"restart_game"})}function g(){t==="online"?l({type:"return_lobby"}):(s=null,t="idle",i.onReturnMenu?.())}function m(){t==="online"&&l({type:"leave_room"}),s=null,r=null,t="idle"}function c(T,I="Chef"){t="solo",o=0,n="p1";const R=[{id:"p1",name:I,color:zi[0]},{id:"p2",name:"Partner",color:zi[1]}];r={code:"SOLO",hostId:"p1",levelId:T,status:"playing",players:R},s=o0(T,R),i.onGameStart?.(r,s.getSnapshot(),"p1","solo")}function v(){if(t!=="solo"||!s)return;const T=s.sim.chefs[o];return T&&s.setInput(T.id,{moveX:0,moveZ:0,workHold:!1}),o=(o+1)%s.sim.chefs.length,n=s.sim.chefs[o].id,n}function E(T,I){if(t==="solo"&&s){const R=s.sim.chefs[o];R&&s.setInput(R.id,T)}else if(t==="online"){if(I-a<33)return;a=I,l({type:"input",input:T})}}function S(T){if(t==="solo"&&s){const I=s.sim.chefs[o];I&&s.triggerAction(I.id,T)}else t==="online"&&l({type:"input",action:T})}function P(T){if(t!=="solo"||!s)return;s.step(T);const I=s.drainEvents();I.length>0&&i.onEvents?.(I),i.onSnapshot?.(s.getSnapshot())}return{createRoom:h,joinRoom:d,selectLevel:f,startOnlineGame:p,startSolo:c,restartGame:_,returnLobby:g,leave:m,switchSoloChef:v,sendInput:E,sendAction:S,stepSolo:P,getMode:()=>t,getPlayerId:()=>n,getRoom:()=>r,isHost:()=>!r||r.hostId===n}}const c0={tomato:"🍅",onion:"🧅",lettuce:"🥬",meat:"🥩",bun:"🍔",cheese:"🧀"},l0={soup:"🍜",salad:"🥗",burger:"🍔"};function Ot(i){return String(i).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function u0(i,e){let t="menu",n=pi[0].id,r=localStorage.getItem("bistro_chef")||mn[0];mn.includes(r)||(r=mn[0]);let s=localStorage.getItem("bistro_name")||"KokiHebat",o="",a="",u=null,l=null,h=null,d="solo";const f=[],p=document.createElement("div"),_=document.createElement("div");_.className="world-layer",i.appendChild(_),i.appendChild(p);let g=null;function m(B){a=B,clearTimeout(u),v(),u=setTimeout(()=>{a="",v()},2200)}let c=null;function v(){c&&(c.remove(),c=null),a&&(c=document.createElement("div"),c.className="toast",c.textContent=a,i.appendChild(c))}function E(B){s=(B||"").trim().slice(0,14)||"Koki";try{localStorage.setItem("bistro_name",s)}catch{}}function S(B,V,Z,j="#fde047"){f.push({x:B,y:2.1,z:V,text:Z,color:j,born:performance.now()})}function P(B,V="#fde047"){const Z=document.createElement("div");Z.className="cust-burst",Z.style.color=V,Z.textContent=B,i.appendChild(Z),setTimeout(()=>Z.remove(),1100)}function T(B){o=B||"",(t==="menu"||t==="lobby")&&k()}function I(B,V={}){t=B,V.room!==void 0&&(l=V.room),V.playerId!==void 0&&(h=V.playerId),V.mode!==void 0&&(d=V.mode),V.error!==void 0?o=V.error:B!=="menu"&&(o=""),_.innerHTML="",g=null,k()}function R(B){return pi.map(V=>{V.id===n||l&&(l.levelId,V.id);const Z=t==="lobby"&&l?l.levelId===V.id:V.id===n,j=`linear-gradient(135deg, ${V.theme.accentGradient[0]}, ${V.theme.accentGradient[1]})`,se="★".repeat(V.difficulty)+"☆".repeat(3-V.difficulty);return`
        <button class="stage-card ${Z?"active":""}" data-level="${V.id}" ${B?"":"disabled"}>
          <div class="stage-bar" style="background:${j}"></div>
          <div class="stage-name">${Ot(V.name)}</div>
          <div class="stage-sub">${Ot(V.subtitle)}</div>
          <div class="stage-stars">${se}</div>
        </button>
      `}).join("")}function y(){const B=new URLSearchParams(location.search).get("room")||"",V=mn.map(se=>{const me=Ym[se];return`
        <button class="chef-pick ${se===r?"active":""}" data-chef="${se}" type="button">
          <span>${me.emoji}</span>
          <span>${Ot(me.name.replace("Koki ",""))}</span>
        </button>
      `}).join("");p.innerHTML=`
      <div class="overlay-backdrop">
        <div class="glass-card menu-card">
          <div class="brand-row">
            <div class="brand-pill">🔥 3D Stylized • Online Multiplayer</div>
            <h1 class="brand-title">Bistro Chaos 3D</h1>
            <p class="brand-sub">Masak cepat, lempar bahan, padamkan api &amp; capai 3 bintang bersama teman secara online!</p>
          </div>

          ${o?`<div class="error-banner">${Ot(o)}</div>`:""}

          <div class="stage-grid">
            ${R(!0)}
          </div>

          <div class="menu-controls">
            <div class="panel-box">
              <label class="field-label" for="inp-name">Nama &amp; Karakter Koki</label>
              <input id="inp-name" class="text-input" maxlength="14" value="${Ot(s)}" placeholder="Misal: ChefBudi" />
              <div class="chef-picker">${V}</div>
            </div>
            <div class="panel-box">
              <label class="field-label" for="inp-code">Gabung Room Teman</label>
              <div class="join-row">
                <input id="inp-code" class="text-input code-input" maxlength="4" value="${Ot(B.toUpperCase())}" placeholder="ABCD" />
                <button id="btn-join" class="btn btn-ocean">Gabung</button>
              </div>
              <div style="font-size:11.5px;color:var(--text-muted);margin-top:9px;">
                4 Koki HD &amp; 5 Pembeli Ekspresif siap meramaikan dapurmu!
              </div>
            </div>
          </div>

          <div class="action-row">
            <button id="btn-create" class="btn btn-primary">🌐 Buat Room Online</button>
            <button id="btn-solo" class="btn btn-gold">🍳 Main Solo (2 Chef)</button>
          </div>
        </div>
      </div>
    `;const Z=p.querySelector("#inp-name"),j=p.querySelector("#inp-code");Z.addEventListener("input",se=>E(se.target.value)),p.querySelectorAll("[data-chef]").forEach(se=>{se.addEventListener("click",()=>{r=se.dataset.chef;try{localStorage.setItem("bistro_chef",r)}catch{}e.onSelectChef?.(r),k()})}),p.querySelectorAll("[data-level]").forEach(se=>{se.addEventListener("click",()=>{n=se.dataset.level,e.onPreviewLevel?.(n),k()})}),p.querySelector("#btn-create").addEventListener("click",()=>{E(Z.value),e.onCreateRoom?.(s,n)}),p.querySelector("#btn-join").addEventListener("click",()=>{E(Z.value);const se=j.value.trim().toUpperCase();if(se.length<3){T("Masukkan kode room 4 huruf terlebih dahulu.");return}e.onJoinRoom?.(se,s)}),p.querySelector("#btn-solo").addEventListener("click",()=>{E(Z.value),e.onStartSolo?.(n,s)})}function M(){if(!l)return;const B=l.hostId===h;n=l.levelId;const V=[];for(let Z=0;Z<4;Z++){const j=l.players[Z];j?V.push(`
          <div class="player-slot filled">
            <div class="chef-dot" style="background:${j.color}">👨‍🍳</div>
            <div style="font-family:Fredoka,sans-serif;font-weight:600;font-size:15px;">${Ot(j.name)}</div>
            <div style="font-size:11px;color:#fde047;margin-top:2px;">${j.isHost?"👑 Host":"Siap Masak"}</div>
          </div>
        `):V.push(`
          <div class="player-slot">
            <div class="chef-dot" style="background:rgba(255,255,255,0.08);opacity:0.5;">＋</div>
            <div style="font-size:13px;color:rgba(255,240,220,0.45);">Menunggu...</div>
          </div>
        `)}p.innerHTML=`
      <div class="overlay-backdrop">
        <div class="glass-card menu-card">
          <div class="brand-row" style="margin-bottom:14px;">
            <div class="brand-pill">🌐 Lobby Online Multiplayer</div>
            <h2 class="brand-title" style="font-size:36px;">Siapkan Tim Dapur!</h2>
          </div>

          <div class="room-code-hero">
            <span style="font-size:13px;font-weight:700;color:var(--text-muted);">KODE ROOM:</span>
            <div class="room-badge-big">${Ot(l.code)}</div>
            <button id="btn-copy-link" class="btn btn-mint btn-icon">📋 Salin Link Undangan</button>
          </div>

          ${o?`<div class="error-banner">${Ot(o)}</div>`:""}

          <div class="player-grid">${V.join("")}</div>

          <div class="stage-grid">${R(B)}</div>

          <div class="action-row">
            ${B?'<button id="btn-start-match" class="btn btn-primary">🔥 Mulai Masak Sekarang!</button>':'<div class="btn btn-ghost" style="cursor:default;">⏳ Menunggu Host memulai...</div>'}
            <button id="btn-leave" class="btn btn-ghost">← Keluar</button>
          </div>
        </div>
      </div>
    `,p.querySelector("#btn-copy-link").addEventListener("click",()=>{const Z=`${location.origin}${location.pathname}?room=${encodeURIComponent(l.code)}`;navigator.clipboard?.writeText(Z).catch(()=>{}),m(`Link room ${l.code} disalin!`)}),B&&(p.querySelectorAll("[data-level]").forEach(Z=>{Z.addEventListener("click",()=>{e.onSelectLevel?.(Z.dataset.level)})}),p.querySelector("#btn-start-match")?.addEventListener("click",()=>{e.onStartOnline?.()})),p.querySelector("#btn-leave").addEventListener("click",()=>{e.onLeave?.()})}function U(){const B=d==="online"&&l?`Room: ${l.code}`:"SOLO • Tab Ganti Chef";p.innerHTML=`
      <div id="hud-orders" class="hud-orders"></div>
      <div class="hud-toolbar">
        <button id="btn-room-chip" class="room-chip">${Ot(B)}</button>
        <button id="btn-mute" class="btn btn-ghost btn-icon">${e.isMuted?.()?"🔇":"🔊"}</button>
        <button id="btn-exit" class="btn btn-ghost btn-icon">↩ Menu</button>
      </div>
      <div class="hud-score">
        <div class="score-pill">
          <div class="score-label">Skor Dapur</div>
          <div id="hud-score-val" class="score-val">0</div>
        </div>
        <div id="hud-combo" class="combo-badge" style="display:none;">x2 🔥</div>
      </div>
      <div class="hud-keys">
        <span><span class="keycap">WASD</span>Gerak</span>
        <span><span class="keycap">Space</span>Ambil/Taruh</span>
        <span><span class="keycap">E</span>Potong/Cuci/Lempar</span>
        <span><span class="keycap">Shift</span>Dash</span>
        ${d==="solo"?'<span><span class="keycap">Tab</span>Ganti Chef</span>':""}
      </div>
      <div id="hud-timer" class="hud-timer">
        <svg viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="8" />
          <circle id="timer-ring" cx="50" cy="50" r="42" fill="none" stroke="#34d399" stroke-width="8" stroke-linecap="round" stroke-dasharray="264" stroke-dashoffset="0" />
        </svg>
        <div id="timer-text" class="timer-text">3:00</div>
      </div>
    `,g={ordersEl:p.querySelector("#hud-orders"),scoreVal:p.querySelector("#hud-score-val"),comboEl:p.querySelector("#hud-combo"),timerEl:p.querySelector("#hud-timer"),timerRing:p.querySelector("#timer-ring"),timerText:p.querySelector("#timer-text"),muteBtn:p.querySelector("#btn-mute"),lastOrderSig:""},p.querySelector("#btn-room-chip").addEventListener("click",()=>{if(d==="online"&&l){const V=`${location.origin}${location.pathname}?room=${encodeURIComponent(l.code)}`;navigator.clipboard?.writeText(V).catch(()=>{}),m(`Link room ${l.code} disalin!`)}else e.onSwitchChef?.()}),g.muteBtn.addEventListener("click",()=>{const V=e.onToggleMute?.();g.muteBtn.textContent=V?"🔇":"🔊"}),p.querySelector("#btn-exit").addEventListener("click",()=>{e.onLeave?.()})}function z(B){const V=ji[B.levelId]||pi[0],Z=B.stars||0,j=[0,1,2].map(me=>`<span class="${me<Z?"star-on":"star-off"}" style="animation-delay:${me*.14}s">⭐</span>`).join(""),se=d==="solo"||!l||l.hostId===h;p.innerHTML=`
      <div class="overlay-backdrop">
        <div class="glass-card result-card">
          <div class="brand-pill">${Ot(V.name)}</div>
          <h2 class="brand-title" style="font-size:38px;">Shift Selesai!</h2>
          <div class="stars-row">${j}</div>
          <div class="score-val" style="font-size:52px;">${B.score}</div>
          <div style="font-size:12px;color:var(--text-muted);margin-top:4px;">
            Target Bintang: ${V.starThresholds.join(" / ")}
          </div>
          <div class="stats-grid">
            <div class="stat-box">
              <div class="stat-val">${B.servedCount}</div>
              <div class="stat-lbl">Pesanan Selesai</div>
            </div>
            <div class="stat-box">
              <div class="stat-val">+${B.tipsTotal}</div>
              <div class="stat-lbl">Total Tip</div>
            </div>
            <div class="stat-box">
              <div class="stat-val">x${Math.max(1,B.maxCombo)}</div>
              <div class="stat-lbl">Max Combo</div>
            </div>
            <div class="stat-box">
              <div class="stat-val">${B.failedCount}</div>
              <div class="stat-lbl">Gagal / Hangus</div>
            </div>
          </div>
          <div class="action-row">
            ${se?'<button id="btn-replay" class="btn btn-primary">🔁 Main Lagi</button>':""}
            <button id="btn-back" class="btn btn-ghost">← ${d==="online"?"Lobby":"Menu"}</button>
          </div>
        </div>
      </div>
    `,p.querySelector("#btn-replay")?.addEventListener("click",()=>{e.onRestart?.(B.levelId)}),p.querySelector("#btn-back").addEventListener("click",()=>{e.onReturnLobby?.()})}function k(B=null){t==="menu"?y():t==="lobby"?M():t==="play"?U():t==="gameover"&&B&&z(B)}function $(B,V,Z,j=[]){if(t!=="play"||!g||!B)return;g.scoreVal.textContent=String(B.score),B.combo>=2?(g.comboEl.style.display="inline-block",g.comboEl.textContent=`x${B.combo} 🔥`):g.comboEl.style.display="none";const se=Math.ceil(B.timeLeft),me=Math.floor(se/60),be=se%60;g.timerText.textContent=`${me}:${String(be).padStart(2,"0")}`;const Ge=(ji[B.levelId]||pi[0]).duration,Je=Math.max(0,Math.min(1,B.timeLeft/Ge));g.timerRing.setAttribute("stroke-dashoffset",String(264*(1-Je)));const A=B.timeLeft<=30?"#ef4444":B.timeLeft<=60?"#fbbf24":"#34d399";g.timerRing.setAttribute("stroke",A),g.timerEl.classList.toggle("panic",B.timeLeft<=30);const Y=B.orders.map(N=>N.id).join(",");Y!==g.lastOrderSig&&(g.lastOrderSig=Y,g.ordersEl.innerHTML=B.orders.map(N=>{const F=yc(N.id),H=Math.max(0,Math.min(1,N.timeLeft/N.timeLimit)),J=Yo(H),ve=`linear-gradient(135deg, ${N.badgeGradient[0]}, ${N.badgeGradient[1]})`,C=N.icons.map(Le=>`<div class="ing-chip">${c0[Le]||"🍽️"}</div>`).join("");return`
            <div class="order-ticket" data-oid="${N.id}" data-mood="${J}">
              <div class="customer-avatar mood-${J}" title="${Ot(F.name)}">
                ${Sc(F,J)}
              </div>
              <div class="order-timer-bar"><div class="order-timer-fill" style="width:${H*100}%;background:#10b981;"></div></div>
              <div class="order-head">
                <div class="order-title">${Ot(N.name)}</div>
                <div class="order-pts" style="background:${ve};">+${N.points}</div>
              </div>
              <div class="order-icons">${C}</div>
            </div>
          `}).join(""));for(const N of B.orders){const F=g.ordersEl.querySelector(`[data-oid="${N.id}"]`);if(!F)continue;const H=Math.max(0,Math.min(1,N.timeLeft/N.timeLimit)),J=Yo(H),ve=F.querySelector(".order-timer-fill");if(ve.style.width=`${H*100}%`,ve.style.backgroundColor=J==="angry"?"#ef4444":J==="impatient"?"#f59e0b":"#10b981",F.classList.toggle("urgent",J==="angry"),F.dataset.mood!==J){F.dataset.mood=J;const C=F.querySelector(".customer-avatar");C&&(C.className=`customer-avatar mood-${J}`,C.innerHTML=Sc(yc(N.id),J))}}const x=[];if(B.tiles&&V)for(const N of B.tiles){const F=V[N.i];if(!F)continue;const H=N.item;if(N.fire>0){const J=Z(F.x,2.35,F.z);J&&x.push(`<div class="w-alert" style="left:${J.x}px;top:${J.y}px;">🔥!</div>`);continue}if(H){if(H.kind==="ingredient"&&H.chopProgress>0&&H.chopProgress<1){const J=Z(F.x,1.85,F.z);J&&x.push(`<div class="w-progress" style="left:${J.x}px;top:${J.y}px;"><div style="width:${H.chopProgress*100}%;background:linear-gradient(90deg,#fbbf24,#22c55e);"></div></div>`)}if(H.kind==="plate"&&H.dirty&&H.washProgress>0&&H.washProgress<1){const J=Z(F.x,1.85,F.z);J&&x.push(`<div class="w-progress" style="left:${J.x}px;top:${J.y}px;"><div style="width:${H.washProgress*100}%;background:linear-gradient(90deg,#38bdf8,#34d399);"></div></div>`)}if((H.kind==="pot"||H.kind==="pan")&&H.ingredients.length>0&&!H.burned){const J=Z(F.x,2.05,F.z);if(J)if(H.cookProgress<1)x.push(`<div class="w-progress" style="left:${J.x}px;top:${J.y}px;"><div style="width:${H.cookProgress*100}%;background:linear-gradient(90deg,#f59e0b,#22c55e);"></div></div>`);else if(H.burnProgress>.05){const ve=H.burnProgress>.45?"#ef4444":"#fbbf24";x.push(`<div class="w-progress" style="left:${J.x}px;top:${J.y}px;"><div style="width:${H.burnProgress*100}%;background:${ve};"></div></div>`),H.burnProgress>.45&&x.push(`<div class="w-alert" style="left:${J.x}px;top:${J.y-12}px;">⚠️</div>`)}else x.push(`<div class="w-tag" style="left:${J.x}px;top:${J.y}px;color:#4ade80;">SIAP!</div>`)}}}for(const N of j){const F=Z(N.x,N.y,N.z);F&&x.push(`<div class="cust-bubble mood-${N.mood}" style="left:${F.x}px;top:${F.y}px;">${l0[N.kind]||"🍽️"}</div>`)}for(const N of B.chefs){const F=Z(N.x,2.38,N.z);F&&x.push(`<div class="w-tag" style="left:${F.x}px;top:${F.y}px;color:${N.color};">${Ot(N.name)}</div>`)}const L=performance.now();for(let N=f.length-1;N>=0;N--){const F=f[N];if((L-F.born)/1150>=1){f.splice(N,1);continue}const J=Z(F.x,F.y,F.z);J&&x.push(`<div class="score-popup" style="left:${J.x}px;top:${J.y}px;color:${F.color};">${Ot(F.text)}</div>`)}_.innerHTML=x.join("")}return{setScreen:I,setError:T,showToast:m,addPopup:S,showCustomerBurst:P,updatePlayHud:$,renderGameOver:B=>{t="gameover",_.innerHTML="",z(B)},getSelectedLevel:()=>n,getSelectedChef:()=>r}}const ol=document.getElementById("game-canvas"),d0=document.getElementById("ui-root"),An=new Rm({canvas:ol,antialias:!1,powerPreference:"high-performance"});An.outputColorSpace=_i;An.shadowMap.enabled=!0;An.shadowMap.type=Ac;let Zi=1;const al=()=>[Math.max(320,Math.round(window.innerWidth*Math.min(window.devicePixelRatio||1,1.75)*Zi)),Math.max(240,Math.round(window.innerHeight*Math.min(window.devicePixelRatio||1,1.75)*Zi))],[h0,f0]=al();An.setSize(window.innerWidth,window.innerHeight,!1);An.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75)*Zi);const as=new Nm(An,h0,f0),_t=new sa;_t.environment=Hm(An);_t.environmentIntensity=.35;const yn=new sn(36,window.innerWidth/window.innerHeight,.5,90),Qr=new q(0,17.2,15.2);yn.position.copy(Qr);yn.lookAt(.4,.6,.4);const es=new Gu("#ffe8c4","#4a2e1b",.42),Yt=new la("#ffdfaa",1.55);Yt.position.set(10,19,10);Yt.castShadow=!0;Yt.shadow.mapSize.set(2048,2048);Yt.shadow.camera.near=2;Yt.shadow.camera.far=48;const gs=15;Yt.shadow.camera.left=-gs;Yt.shadow.camera.right=gs;Yt.shadow.camera.top=gs;Yt.shadow.camera.bottom=-gs;Yt.shadow.bias=-5e-4;Yt.shadow.normalBias=.03;const cs=new la("#6d94d6",.32);cs.position.set(-12,10,-8);const cl=new la("#ffc98a",.28);cl.position.set(0,8,-14);_t.add(es,Yt,cs,cl);const Wt=Jm();let mi=Zm(_t);const ls=jm(_t);let vi=pi[0].id,xi=localStorage.getItem("bistro_chef")||mn[0];mn.includes(xi)||(xi=mn[0]);let Xn=null,hn=null;const Sn=new Map,ki=new Map,Gi=new Map;let It=null,yt="menu",Vt=0,Js=0,Qs=0;function qn(i){vi=ji[i]?i:pi[0].id;const e=ji[vi];Xn=nl(e),hn&&_t.remove(hn.group);for(const o of Sn.values())_t.remove(o.root);Sn.clear();for(const o of ki.values())_t.remove(o.mesh);ki.clear();for(const o of Gi.values())_t.remove(o.mesh);Gi.clear();const t=e.theme;_t.background=new Ve(t.trimColor).multiplyScalar(.5),_t.fog=new ra(new Ve(t.trimColor).multiplyScalar(.5),58,115),es.color.set(t.hemiSky),es.groundColor.set(t.hemiGround),es.intensity=.42,Yt.color.set(t.sunColor),Yt.intensity=t.sunIntensity,cs.color.set(t.fillColor),cs.intensity=t.fillIntensity,hn=qm(e,Xn),_t.add(hn.group),ls.clear();const n=Xn.tiles.find(o=>o.type===Ae.SERVING);n&&ls.setServingAnchor(n.x,n.z);const r=[xi,...mn.filter(o=>o!==xi)],s=["#e06d44","#ec4899","#3b82f6","#10b981"];e.spawns.slice(0,4).forEach((o,a)=>{const u=sl(s[a%4],a===0,r[a%r.length]),l=(o.col-(Xn.cols-1)/2)*1.6,h=(o.row-(Xn.rows-1)/2)*1.6;u.root.position.set(l,0,h),_t.add(u.root),Sn.set(`preview_${a}`,u)})}function p0(){for(const[i,e]of Sn.entries())i.startsWith("preview_")&&(_t.remove(e.root),Sn.delete(i))}qn(vi);function m0(i){for(const e of i)if(Wt.playEvent(e),e.type==="chop_hit"){const t=jn[e.ingredient];mi.burstChop(e.x,e.z,t?.color||"#ef4444")}else e.type==="dash"?mi.burstDash(e.x,e.z):e.type==="serve_ok"?(mi.burstServeConfetti(e.x,e.z),Vt=Math.max(Vt,.25),e.orderId!=null&&ls.triggerServe(e.orderId),St.showCustomerBurst(`❤️ ⭐ +${e.total}`,"#fde047"),St.addPopup(e.x,e.z,`+${e.total}${e.tip>0?` (Tip +${e.tip})`:""}`,"#fde047")):e.type==="serve_wrong"?(Vt=Math.max(Vt,.35),St.addPopup(e.x,e.z,`SALAH -${e.penalty}`,"#fb7185")):e.type==="order_expire"?(Vt=Math.max(Vt,.38),St.showCustomerBurst(`💢 Kecewa -${e.penalty}`,"#fb7185"),St.addPopup(0,-1.5,`TELAT -${e.penalty}`,"#fb7185")):e.type==="fire_start"?(Vt=Math.max(Vt,.45),St.addPopup(e.x,e.z,"API! 🔥","#fb923c")):e.type==="fire_out"?St.addPopup(e.x,e.z,"PADAM! ✓","#38bdf8"):e.type==="game_over"&&(yt="gameover",It&&(It.gameOver=!0,It.score=e.score,It.stars=e.stars,St.renderGameOver(It)))}const Ut=a0({onRoomUpdate(i,e){i.levelId!==vi&&qn(i.levelId),yt="lobby",St.setScreen("lobby",{room:i,playerId:e,mode:"online"})},onGameStart(i,e,t,n){Wt.unlock(),Wt.startMusic(),Wt.setPanic(!1),qn(i.levelId),p0(),It=e,yt="play",St.setScreen("play",{room:i,playerId:t,mode:n})},onReturnLobby(i,e){Wt.stopMusic(),yt="lobby",qn(i.levelId),St.setScreen("lobby",{room:i,playerId:e,mode:"online"})},onReturnMenu(){Wt.stopMusic(),yt="menu",qn(vi),St.setScreen("menu")},onSnapshot(i){It=i,i.gameOver&&yt!=="gameover"&&(yt="gameover",St.renderGameOver(i))},onEvents:m0,onError(i){St.setError(i)}}),St=u0(d0,{onPreviewLevel(i){qn(i)},onSelectChef(i){xi=i,yt==="menu"&&qn(vi)},async onCreateRoom(i,e){Wt.unlock();try{await Ut.createRoom(i,e)}catch(t){St.setError(t.message)}},async onJoinRoom(i,e){Wt.unlock();try{await Ut.joinRoom(i,e)}catch(t){St.setError(t.message)}},onSelectLevel(i){Ut.selectLevel(i)},onStartOnline(){Ut.startOnlineGame()},onStartSolo(i,e){Ut.startSolo(i,e)},onRestart(i){Ut.restartGame(i)},onReturnLobby(){Ut.returnLobby()},onLeave(){Wt.stopMusic(),Ut.leave(),yt="menu",qn(vi),St.setScreen("menu")},onSwitchChef(){Ut.switchSoloChef()},onToggleMute:()=>Wt.toggleMute(),isMuted:()=>Wt.isMuted()});St.setScreen("menu");const g0=Qm({onAction(i){yt==="play"&&(Wt.unlock(),Ut.sendAction(i))},onSwitchChef(){yt==="play"&&Ut.getMode()==="solo"&&Ut.switchSoloChef()},onToggleMute(){Wt.toggleMute()}}),qr=new q;function _0(i,e,t){return qr.set(i,e,t).project(yn),qr.z>1?null:{x:(qr.x*.5+.5)*window.innerWidth,y:(.5-qr.y*.5)*window.innerHeight}}function v0(i){const e=new Set;for(const n of i.floorItems||[]){const r=n.item.id;e.add(r);const s=da(n.item);let o=ki.get(r);if(!o||o.key!==s){o&&_t.remove(o.mesh);const a=ss(n.item,hn.steelTex);a&&(_t.add(a),o={key:s,mesh:a},ki.set(r,o))}o&&o.mesh.position.set(n.x,.04,n.z)}for(const[n,r]of ki.entries())e.has(n)||(_t.remove(r.mesh),ki.delete(n));const t=new Set;for(const n of i.projectiles||[]){t.add(n.id);let r=Gi.get(n.id);if(!r){const s=ss(n.item,hn.steelTex);s&&(_t.add(s),r={mesh:s},Gi.set(n.id,r))}r&&(r.mesh.position.set(n.x,n.y,n.z),r.mesh.rotation.y+=.25,r.mesh.rotation.x+=.14)}for(const[n,r]of Gi.entries())t.has(n)||(_t.remove(r.mesh),Gi.delete(n))}function ll(){yn.aspect=window.innerWidth/window.innerHeight,yn.updateProjectionMatrix();const[i,e]=al();An.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75)*Zi),An.setSize(window.innerWidth,window.innerHeight,!1),as.resize(i,e)}window.addEventListener("resize",ll);ol.addEventListener("webglcontextlost",i=>{i.preventDefault()});function x0(){try{const i=An.getContext();!i.getExtension("EXT_color_buffer_float")&&!i.getExtension("EXT_color_buffer_half_float")&&(as.usePost=!1)}catch{as.usePost=!1}}x0();let wc=performance.now(),Yr=0,eo=0;function ul(i){requestAnimationFrame(ul);const e=Math.min(.05,(i-wc)/1e3);wc=i;const t=i/1e3;if(yt==="play"){const r=g0.read();Ut.sendInput(r,i),Ut.getMode()==="solo"&&Ut.stepSolo(e)}if(yt==="menu"||yt==="lobby")yn.position.set(Math.sin(t*.22)*3.8,15+Math.sin(t*.35)*.6,15.6+Math.cos(t*.22)*1.4),yn.lookAt(0,.8,-.4);else{Vt=Math.max(0,Vt-e*1.8);const r=Vt>0?(Math.random()-.5)*Vt*.8:0,s=Vt>0?(Math.random()-.5)*Vt*.8:0;yn.position.set(Qr.x+r,Qr.y,Qr.z+s),yn.lookAt(0,.5,.5)}let n=0;if(It&&(yt==="play"||yt==="gameover")){const r=Ut.getPlayerId(),s=It.chefs.find(h=>h.id===r),o=s?s.targetTileIndex:-1;hn.syncSnapshot(It,yt==="play"?o:-1,t),v0(It);const a=[xi,...mn.filter(h=>h!==xi)],u=new Set;It.chefs.forEach((h,d)=>{u.add(h.id);let f=Sn.get(h.id);if(!f){const p=a[d%a.length];f=sl(h.color,h.id===r,p),_t.add(f.root),Sn.set(h.id,f)}f.update(h,e,h.id===r,t,hn.steelTex),h.spraying&&mi.burstFoam(h.x,h.z,h.rot)});for(const[h,d]of Sn.entries())u.has(h)||(_t.remove(d.root),Sn.delete(h));if(Js+=e,Qs+=e,Js>.22){Js=0;for(const h of It.tiles)if(h.item&&(h.item.kind==="pot"||h.item.kind==="pan")&&h.item.ingredients.length>0&&!h.item.burned){const d=Xn.tiles[h.i];d&&mi.burstSteam(d.x,d.z,h.item.kind==="pot"?1.65:1.28)}}if(Qs>.14){Qs=0;for(const h of It.tiles)if(h.fire>0||h.item&&h.item.burnProgress>.5){const d=Xn.tiles[h.i];d&&mi.burstSmoke(d.x,d.z,1.7)}}n=yt==="play"&&It.timeLeft<=30?1:0,Wt.setPanic(n>.5);const l=ls.sync(It.orders,e,t);yt==="play"&&St.updatePlayHud(It,Xn.tiles,_0,l)}else if(hn){hn.syncSnapshot(null,-1,t);for(const[r,s]of Sn.entries())if(r.startsWith("preview_")){const o=Number(r.split("_")[1])||0;s.update({x:s.root.position.x,z:s.root.position.z,rot:Math.sin(t*.9+o*2)*.65,speed:0,dashTimer:0,actionAnim:0,chopping:!1,washing:!1,heldItem:null},e,!1,t,hn.steelTex)}}mi.update(e),as.render(_t,yn,t,n),++eo>60&&(Yr=Yr*.95+e*.05,eo>150&&Yr>1/38&&Zi>.55&&(Zi*=.85,ll(),eo=0,Yr=0))}requestAnimationFrame(ul);
