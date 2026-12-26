(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Iu="170",v_=0,Zd=1,y_=2,a0=1,x_=2,Bi=3,Xi=0,_n=1,pn=2,_s=0,Lr=1,ii=2,Jd=3,Qd=4,S_=5,Ns=100,M_=101,b_=102,E_=103,w_=104,T_=200,A_=201,C_=202,P_=203,fh=204,ph=205,R_=206,L_=207,I_=208,D_=209,F_=210,U_=211,k_=212,N_=213,B_=214,mh=0,gh=1,_h=2,Or=3,vh=4,yh=5,xh=6,Sh=7,l0=0,O_=1,z_=2,Hi=0,G_=1,V_=2,H_=3,W_=4,X_=5,q_=6,Y_=7,c0=300,zr=301,Gr=302,Mh=303,bh=304,Sl=306,Eh=1e3,zi=1001,wh=1002,An=1003,j_=1004,fa=1005,mn=1006,Zl=1007,Gi=1008,Mi=1009,h0=1010,u0=1011,Yo=1012,Du=1013,Ys=1014,yi=1015,so=1016,Fu=1017,Uu=1018,Vr=1020,d0=35902,f0=1021,p0=1022,Hn=1023,m0=1024,g0=1025,Ir=1026,Hr=1027,_0=1028,ku=1029,v0=1030,Nu=1031,Bu=1033,tl=33776,el=33777,nl=33778,il=33779,Th=35840,Ah=35841,Ch=35842,Ph=35843,Rh=36196,Lh=37492,Ih=37496,Dh=37808,Fh=37809,Uh=37810,kh=37811,Nh=37812,Bh=37813,Oh=37814,zh=37815,Gh=37816,Vh=37817,Hh=37818,Wh=37819,Xh=37820,qh=37821,sl=36492,Yh=36494,jh=36495,y0=36283,$h=36284,Kh=36285,Zh=36286,$_=3200,K_=3201,Z_=0,J_=1,ps="",cn="srgb",ro="srgb-linear",Ml="linear",ae="srgb",sr=7680,tf=519,Q_=512,t2=513,e2=514,x0=515,n2=516,i2=517,s2=518,r2=519,ef=35044,o2=35048,Tn="300 es",Vi=2e3,cl=2001;class oo{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let nf=1234567;const Oo=Math.PI/180,jo=180/Math.PI;function ao(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Je[n&255]+Je[n>>8&255]+Je[n>>16&255]+Je[n>>24&255]+"-"+Je[t&255]+Je[t>>8&255]+"-"+Je[t>>16&15|64]+Je[t>>24&255]+"-"+Je[e&63|128]+Je[e>>8&255]+"-"+Je[e>>16&255]+Je[e>>24&255]+Je[i&255]+Je[i>>8&255]+Je[i>>16&255]+Je[i>>24&255]).toLowerCase()}function hn(n,t,e){return Math.max(t,Math.min(e,n))}function Ou(n,t){return(n%t+t)%t}function a2(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function l2(n,t,e){return n!==t?(e-n)/(t-n):0}function zo(n,t,e){return(1-e)*n+e*t}function c2(n,t,e,i){return zo(n,t,1-Math.exp(-e*i))}function h2(n,t=1){return t-Math.abs(Ou(n,t*2)-t)}function u2(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function d2(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function f2(n,t){return n+Math.floor(Math.random()*(t-n+1))}function p2(n,t){return n+Math.random()*(t-n)}function m2(n){return n*(.5-Math.random())}function g2(n){n!==void 0&&(nf=n);let t=nf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function _2(n){return n*Oo}function v2(n){return n*jo}function y2(n){return(n&n-1)===0&&n!==0}function x2(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function S2(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function M2(n,t,e,i,s){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),d=o((t-i)/2),f=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*u,l*d,a*c);break;case"YZY":n.set(l*d,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*d,a*h,a*c);break;case"XZX":n.set(a*h,l*g,l*f,a*c);break;case"YXY":n.set(l*f,a*h,l*g,a*c);break;case"ZYZ":n.set(l*g,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function wr(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function on(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Gs={DEG2RAD:Oo,RAD2DEG:jo,generateUUID:ao,clamp:hn,euclideanModulo:Ou,mapLinear:a2,inverseLerp:l2,lerp:zo,damp:c2,pingpong:h2,smoothstep:u2,smootherstep:d2,randInt:f2,randFloat:p2,randFloatSpread:m2,seededRandom:g2,degToRad:_2,radToDeg:v2,isPowerOfTwo:y2,ceilPowerOfTwo:x2,floorPowerOfTwo:S2,setQuaternionFromProperEuler:M2,normalize:on,denormalize:wr};class Vt{constructor(t=0,e=0){Vt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(hn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Bt{constructor(t,e,i,s,r,o,a,l,c){Bt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],_=s[0],m=s[3],p=s[6],S=s[1],x=s[4],v=s[7],R=s[2],b=s[5],w=s[8];return r[0]=o*_+a*S+l*R,r[3]=o*m+a*x+l*b,r[6]=o*p+a*v+l*w,r[1]=c*_+h*S+u*R,r[4]=c*m+h*x+u*b,r[7]=c*p+h*v+u*w,r[2]=d*_+f*S+g*R,r[5]=d*m+f*x+g*b,r[8]=d*p+f*v+g*w,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,g=e*u+i*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=u*_,t[1]=(s*c-h*i)*_,t[2]=(a*i-s*o)*_,t[3]=d*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=f*_,t[7]=(i*l-c*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Jl.makeScale(t,e)),this}rotate(t){return this.premultiply(Jl.makeRotation(-t)),this}translate(t,e){return this.premultiply(Jl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Jl=new Bt;function S0(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function hl(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function b2(){const n=hl("canvas");return n.style.display="block",n}const sf={};function Fo(n){n in sf||(sf[n]=!0,console.warn(n))}function E2(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function w2(n){const t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function T2(n){const t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Kt={enabled:!0,workingColorSpace:ro,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ae&&(n.r=Wi(n.r),n.g=Wi(n.g),n.b=Wi(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ae&&(n.r=Dr(n.r),n.g=Dr(n.g),n.b=Dr(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===ps?Ml:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Wi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Dr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const rf=[.64,.33,.3,.6,.15,.06],of=[.2126,.7152,.0722],af=[.3127,.329],lf=new Bt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cf=new Bt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Kt.define({[ro]:{primaries:rf,whitePoint:af,transfer:Ml,toXYZ:lf,fromXYZ:cf,luminanceCoefficients:of,workingColorSpaceConfig:{unpackColorSpace:cn},outputColorSpaceConfig:{drawingBufferColorSpace:cn}},[cn]:{primaries:rf,whitePoint:af,transfer:ae,toXYZ:lf,fromXYZ:cf,luminanceCoefficients:of,outputColorSpaceConfig:{drawingBufferColorSpace:cn}}});let rr;class A2{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{rr===void 0&&(rr=hl("canvas")),rr.width=t.width,rr.height=t.height;const i=rr.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=rr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=hl("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Wi(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Wi(e[i]/255)*255):e[i]=Wi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let C2=0;class M0{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:C2++}),this.uuid=ao(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ql(s[o].image)):r.push(Ql(s[o]))}else r=Ql(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function Ql(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?A2.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let P2=0;class $e extends oo{constructor(t=$e.DEFAULT_IMAGE,e=$e.DEFAULT_MAPPING,i=zi,s=zi,r=mn,o=Gi,a=Hn,l=Mi,c=$e.DEFAULT_ANISOTROPY,h=ps){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:P2++}),this.uuid=ao(),this.name="",this.source=new M0(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Vt(0,0),this.repeat=new Vt(1,1),this.center=new Vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Bt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==c0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Eh:t.x=t.x-Math.floor(t.x);break;case zi:t.x=t.x<0?0:1;break;case wh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Eh:t.y=t.y-Math.floor(t.y);break;case zi:t.y=t.y<0?0:1;break;case wh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}$e.DEFAULT_IMAGE=null;$e.DEFAULT_MAPPING=c0;$e.DEFAULT_ANISOTROPY=1;class De{constructor(t=0,e=0,i=0,s=1){De.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(c+1)/2,v=(f+1)/2,R=(p+1)/2,b=(h+d)/4,w=(u+_)/4,P=(g+m)/4;return x>v&&x>R?x<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(x),s=b/i,r=w/i):v>R?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=b/s,r=P/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=w/r,s=P/r),this.set(i,s,r,e),this}let S=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(u-_)/S,this.z=(d-h)/S,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class R2 extends oo{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new De(0,0,t,e),this.scissorTest=!1,this.viewport=new De(0,0,t,e);const s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const r=new $e(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new M0(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class xs extends R2{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class b0 extends $e{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=An,this.minFilter=An,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class L2 extends $e{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=An,this.minFilter=An,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Qo{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3];const d=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(u!==_||l!==d||c!==f||h!==g){let m=1-a;const p=l*d+c*f+h*g+u*_,S=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const R=Math.sqrt(x),b=Math.atan2(R,p*S);m=Math.sin(m*b)/R,a=Math.sin(a*b)/R}const v=a*S;if(l=l*m+d*v,c=c*m+f*v,h=h*m+g*v,u=u*m+_*v,m===1-a){const R=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=R,c*=R,h*=R,u*=R}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){const a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-a*f,t[e+2]=c*g+h*f+a*d-l*u,t[e+3]=h*g-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),d=l(i/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>u){const f=2*Math.sqrt(1+i-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){const f=2*Math.sqrt(1+a-i-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(hn(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(t=0,e=0,i=0){U.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(hf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(hf.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return tc.copy(this).projectOnVector(t),this.sub(tc)}reflect(t){return this.sub(tc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(hn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const tc=new U,hf=new Qo;class ta{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Zn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Zn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Zn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Zn):Zn.fromBufferAttribute(r,o),Zn.applyMatrix4(t.matrixWorld),this.expandByPoint(Zn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),pa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),pa.copy(i.boundingBox)),pa.applyMatrix4(t.matrixWorld),this.union(pa)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Zn),Zn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(wo),ma.subVectors(this.max,wo),or.subVectors(t.a,wo),ar.subVectors(t.b,wo),lr.subVectors(t.c,wo),Qi.subVectors(ar,or),ts.subVectors(lr,ar),Ts.subVectors(or,lr);let e=[0,-Qi.z,Qi.y,0,-ts.z,ts.y,0,-Ts.z,Ts.y,Qi.z,0,-Qi.x,ts.z,0,-ts.x,Ts.z,0,-Ts.x,-Qi.y,Qi.x,0,-ts.y,ts.x,0,-Ts.y,Ts.x,0];return!ec(e,or,ar,lr,ma)||(e=[1,0,0,0,1,0,0,0,1],!ec(e,or,ar,lr,ma))?!1:(ga.crossVectors(Qi,ts),e=[ga.x,ga.y,ga.z],ec(e,or,ar,lr,ma))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Zn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Zn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Li),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Li=[new U,new U,new U,new U,new U,new U,new U,new U],Zn=new U,pa=new ta,or=new U,ar=new U,lr=new U,Qi=new U,ts=new U,Ts=new U,wo=new U,ma=new U,ga=new U,As=new U;function ec(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){As.fromArray(n,r);const a=s.x*Math.abs(As.x)+s.y*Math.abs(As.y)+s.z*Math.abs(As.z),l=t.dot(As),c=e.dot(As),h=i.dot(As);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const I2=new ta,To=new U,nc=new U;class bl{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):I2.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;To.subVectors(t,this.center);const e=To.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(To,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(nc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(To.copy(t.center).add(nc)),this.expandByPoint(To.copy(t.center).sub(nc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ii=new U,ic=new U,_a=new U,es=new U,sc=new U,va=new U,rc=new U;class El{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ii)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Ii.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ii.copy(this.origin).addScaledVector(this.direction,e),Ii.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){ic.copy(t).add(e).multiplyScalar(.5),_a.copy(e).sub(t).normalize(),es.copy(this.origin).sub(ic);const r=t.distanceTo(e)*.5,o=-this.direction.dot(_a),a=es.dot(this.direction),l=-es.dot(_a),c=es.lengthSq(),h=Math.abs(1-o*o);let u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){const _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ic).addScaledVector(_a,d),f}intersectSphere(t,e){Ii.subVectors(t.center,this.origin);const i=Ii.dot(this.direction),s=Ii.dot(Ii)-i*i,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ii)!==null}intersectTriangle(t,e,i,s,r){sc.subVectors(e,t),va.subVectors(i,t),rc.crossVectors(sc,va);let o=this.direction.dot(rc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;es.subVectors(this.origin,t);const l=a*this.direction.dot(va.crossVectors(es,va));if(l<0)return null;const c=a*this.direction.dot(sc.cross(es));if(c<0||l+c>o)return null;const h=-a*es.dot(rc);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class fe{constructor(t,e,i,s,r,o,a,l,c,h,u,d,f,g,_,m){fe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,d,f,g,_,m)}set(t,e,i,s,r,o,a,l,c,h,u,d,f,g,_,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new fe().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/cr.setFromMatrixColumn(t,0).length(),r=1/cr.setFromMatrixColumn(t,1).length(),o=1/cr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=o*h,f=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-_*c,e[9]=-a*l,e[2]=_-d*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,g=c*h,_=c*u;e[0]=d+_*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=_+d*a,e[10]=o*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,g=c*h,_=c*u;e[0]=d-_*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=_-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const d=o*h,f=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const d=o*l,f=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=_-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-_*u}else if(t.order==="XZY"){const d=o*l,f=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(D2,t,F2)}lookAt(t,e,i){const s=this.elements;return xn.subVectors(t,e),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),ns.crossVectors(i,xn),ns.lengthSq()===0&&(Math.abs(i.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),ns.crossVectors(i,xn)),ns.normalize(),ya.crossVectors(xn,ns),s[0]=ns.x,s[4]=ya.x,s[8]=xn.x,s[1]=ns.y,s[5]=ya.y,s[9]=xn.y,s[2]=ns.z,s[6]=ya.z,s[10]=xn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],_=i[6],m=i[10],p=i[14],S=i[3],x=i[7],v=i[11],R=i[15],b=s[0],w=s[4],P=s[8],M=s[12],y=s[1],C=s[5],I=s[9],F=s[13],z=s[2],j=s[6],X=s[10],D=s[14],A=s[3],G=s[7],V=s[11],Z=s[15];return r[0]=o*b+a*y+l*z+c*A,r[4]=o*w+a*C+l*j+c*G,r[8]=o*P+a*I+l*X+c*V,r[12]=o*M+a*F+l*D+c*Z,r[1]=h*b+u*y+d*z+f*A,r[5]=h*w+u*C+d*j+f*G,r[9]=h*P+u*I+d*X+f*V,r[13]=h*M+u*F+d*D+f*Z,r[2]=g*b+_*y+m*z+p*A,r[6]=g*w+_*C+m*j+p*G,r[10]=g*P+_*I+m*X+p*V,r[14]=g*M+_*F+m*D+p*Z,r[3]=S*b+x*y+v*z+R*A,r[7]=S*w+x*C+v*j+R*G,r[11]=S*P+x*I+v*X+R*V,r[15]=S*M+x*F+v*D+R*Z,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+r*l*u-s*c*u-r*a*d+i*c*d+s*a*f-i*l*f)+_*(+e*l*f-e*c*d+r*o*d-s*o*f+s*c*h-r*l*h)+m*(+e*c*u-e*a*f-r*o*u+i*o*f+r*a*h-i*c*h)+p*(-s*a*h-e*l*u+e*a*d+s*o*u-i*o*d+i*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],_=t[13],m=t[14],p=t[15],S=u*m*c-_*d*c+_*l*f-a*m*f-u*l*p+a*d*p,x=g*d*c-h*m*c-g*l*f+o*m*f+h*l*p-o*d*p,v=h*_*c-g*u*c+g*a*f-o*_*f-h*a*p+o*u*p,R=g*u*l-h*_*l-g*a*d+o*_*d+h*a*m-o*u*m,b=e*S+i*x+s*v+r*R;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/b;return t[0]=S*w,t[1]=(_*d*r-u*m*r-_*s*f+i*m*f+u*s*p-i*d*p)*w,t[2]=(a*m*r-_*l*r+_*s*c-i*m*c-a*s*p+i*l*p)*w,t[3]=(u*l*r-a*d*r-u*s*c+i*d*c+a*s*f-i*l*f)*w,t[4]=x*w,t[5]=(h*m*r-g*d*r+g*s*f-e*m*f-h*s*p+e*d*p)*w,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*p-e*l*p)*w,t[7]=(o*d*r-h*l*r+h*s*c-e*d*c-o*s*f+e*l*f)*w,t[8]=v*w,t[9]=(g*u*r-h*_*r-g*i*f+e*_*f+h*i*p-e*u*p)*w,t[10]=(o*_*r-g*a*r+g*i*c-e*_*c-o*i*p+e*a*p)*w,t[11]=(h*a*r-o*u*r-h*i*c+e*u*c+o*i*f-e*a*f)*w,t[12]=R*w,t[13]=(h*_*s-g*u*s+g*i*d-e*_*d-h*i*m+e*u*m)*w,t[14]=(g*a*s-o*_*s-g*i*l+e*_*l+o*i*m-e*a*m)*w,t[15]=(o*u*s-h*a*s+h*i*l-e*u*l-o*i*d+e*a*d)*w,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,g=r*u,_=o*h,m=o*u,p=a*u,S=l*c,x=l*h,v=l*u,R=i.x,b=i.y,w=i.z;return s[0]=(1-(_+p))*R,s[1]=(f+v)*R,s[2]=(g-x)*R,s[3]=0,s[4]=(f-v)*b,s[5]=(1-(d+p))*b,s[6]=(m+S)*b,s[7]=0,s[8]=(g+x)*w,s[9]=(m-S)*w,s[10]=(1-(d+_))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=cr.set(s[0],s[1],s[2]).length();const o=cr.set(s[4],s[5],s[6]).length(),a=cr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Jn.copy(this);const c=1/r,h=1/o,u=1/a;return Jn.elements[0]*=c,Jn.elements[1]*=c,Jn.elements[2]*=c,Jn.elements[4]*=h,Jn.elements[5]*=h,Jn.elements[6]*=h,Jn.elements[8]*=u,Jn.elements[9]*=u,Jn.elements[10]*=u,e.setFromRotationMatrix(Jn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Vi){const l=this.elements,c=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s);let f,g;if(a===Vi)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===cl)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Vi){const l=this.elements,c=1/(e-t),h=1/(i-s),u=1/(o-r),d=(e+t)*c,f=(i+s)*h;let g,_;if(a===Vi)g=(o+r)*u,_=-2*u;else if(a===cl)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const cr=new U,Jn=new fe,D2=new U(0,0,0),F2=new U(1,1,1),ns=new U,ya=new U,xn=new U,uf=new fe,df=new Qo;class qi{constructor(t=0,e=0,i=0,s=qi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(hn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-hn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(hn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-hn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(hn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-hn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return uf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(uf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return df.setFromEuler(this),this.setFromQuaternion(df,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}qi.DEFAULT_ORDER="XYZ";class zu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let U2=0;const ff=new U,hr=new Qo,Di=new fe,xa=new U,Ao=new U,k2=new U,N2=new Qo,pf=new U(1,0,0),mf=new U(0,1,0),gf=new U(0,0,1),_f={type:"added"},B2={type:"removed"},ur={type:"childadded",child:null},oc={type:"childremoved",child:null};class un extends oo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:U2++}),this.uuid=ao(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=un.DEFAULT_UP.clone();const t=new U,e=new qi,i=new Qo,s=new U(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new fe},normalMatrix:{value:new Bt}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=un.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return hr.setFromAxisAngle(t,e),this.quaternion.multiply(hr),this}rotateOnWorldAxis(t,e){return hr.setFromAxisAngle(t,e),this.quaternion.premultiply(hr),this}rotateX(t){return this.rotateOnAxis(pf,t)}rotateY(t){return this.rotateOnAxis(mf,t)}rotateZ(t){return this.rotateOnAxis(gf,t)}translateOnAxis(t,e){return ff.copy(t).applyQuaternion(this.quaternion),this.position.add(ff.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(pf,t)}translateY(t){return this.translateOnAxis(mf,t)}translateZ(t){return this.translateOnAxis(gf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Di.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?xa.copy(t):xa.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Ao.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Di.lookAt(Ao,xa,this.up):Di.lookAt(xa,Ao,this.up),this.quaternion.setFromRotationMatrix(Di),s&&(Di.extractRotation(s.matrixWorld),hr.setFromRotationMatrix(Di),this.quaternion.premultiply(hr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(_f),ur.child=t,this.dispatchEvent(ur),ur.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(B2),oc.child=t,this.dispatchEvent(oc),oc.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Di.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Di.multiply(t.parent.matrixWorld)),t.applyMatrix4(Di),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(_f),ur.child=t,this.dispatchEvent(ur),ur.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ao,t,k2),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ao,N2,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}un.DEFAULT_UP=new U(0,1,0);un.DEFAULT_MATRIX_AUTO_UPDATE=!0;un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Qn=new U,Fi=new U,ac=new U,Ui=new U,dr=new U,fr=new U,vf=new U,lc=new U,cc=new U,hc=new U,uc=new De,dc=new De,fc=new De;class ni{constructor(t=new U,e=new U,i=new U){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Qn.subVectors(t,e),s.cross(Qn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Qn.subVectors(s,e),Fi.subVectors(i,e),ac.subVectors(t,e);const o=Qn.dot(Qn),a=Qn.dot(Fi),l=Qn.dot(ac),c=Fi.dot(Fi),h=Fi.dot(ac),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ui)===null?!1:Ui.x>=0&&Ui.y>=0&&Ui.x+Ui.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ui.x),l.addScaledVector(o,Ui.y),l.addScaledVector(a,Ui.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return uc.setScalar(0),dc.setScalar(0),fc.setScalar(0),uc.fromBufferAttribute(t,e),dc.fromBufferAttribute(t,i),fc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(uc,r.x),o.addScaledVector(dc,r.y),o.addScaledVector(fc,r.z),o}static isFrontFacing(t,e,i,s){return Qn.subVectors(i,e),Fi.subVectors(t,e),Qn.cross(Fi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Qn.subVectors(this.c,this.b),Fi.subVectors(this.a,this.b),Qn.cross(Fi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ni.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ni.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return ni.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return ni.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ni.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let o,a;dr.subVectors(s,i),fr.subVectors(r,i),lc.subVectors(t,i);const l=dr.dot(lc),c=fr.dot(lc);if(l<=0&&c<=0)return e.copy(i);cc.subVectors(t,s);const h=dr.dot(cc),u=fr.dot(cc);if(h>=0&&u<=h)return e.copy(s);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(dr,o);hc.subVectors(t,r);const f=dr.dot(hc),g=fr.dot(hc);if(g>=0&&f<=g)return e.copy(r);const _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(fr,a);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return vf.subVectors(r,s),a=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(vf,a);const p=1/(m+_+d);return o=_*p,a=d*p,e.copy(i).addScaledVector(dr,o).addScaledVector(fr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const E0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},is={h:0,s:0,l:0},Sa={h:0,s:0,l:0};function pc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Zt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=cn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Kt.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=Kt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Kt.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=Kt.workingColorSpace){if(t=Ou(t,1),e=hn(e,0,1),i=hn(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=pc(o,r,t+1/3),this.g=pc(o,r,t),this.b=pc(o,r,t-1/3)}return Kt.toWorkingColorSpace(this,s),this}setStyle(t,e=cn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=cn){const i=E0[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Wi(t.r),this.g=Wi(t.g),this.b=Wi(t.b),this}copyLinearToSRGB(t){return this.r=Dr(t.r),this.g=Dr(t.g),this.b=Dr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=cn){return Kt.fromWorkingColorSpace(Qe.copy(this),t),Math.round(hn(Qe.r*255,0,255))*65536+Math.round(hn(Qe.g*255,0,255))*256+Math.round(hn(Qe.b*255,0,255))}getHexString(t=cn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Kt.workingColorSpace){Kt.fromWorkingColorSpace(Qe.copy(this),e);const i=Qe.r,s=Qe.g,r=Qe.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Kt.workingColorSpace){return Kt.fromWorkingColorSpace(Qe.copy(this),e),t.r=Qe.r,t.g=Qe.g,t.b=Qe.b,t}getStyle(t=cn){Kt.fromWorkingColorSpace(Qe.copy(this),t);const e=Qe.r,i=Qe.g,s=Qe.b;return t!==cn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(is),this.setHSL(is.h+t,is.s+e,is.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(is),t.getHSL(Sa);const i=zo(is.h,Sa.h,e),s=zo(is.s,Sa.s,e),r=zo(is.l,Sa.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Qe=new Zt;Zt.NAMES=E0;let O2=0;class ea extends oo{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:O2++}),this.uuid=ao(),this.name="",this.blending=Lr,this.side=Xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fh,this.blendDst=ph,this.blendEquation=Ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=Or,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=sr,this.stencilZFail=sr,this.stencilZPass=sr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Lr&&(i.blending=this.blending),this.side!==Xi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==fh&&(i.blendSrc=this.blendSrc),this.blendDst!==ph&&(i.blendDst=this.blendDst),this.blendEquation!==Ns&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Or&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==tf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==sr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==sr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==sr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Go extends ea{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qi,this.combine=l0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ue=new U,Ma=new Vt;class ve{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=ef,this.updateRanges=[],this.gpuType=yi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ma.fromBufferAttribute(this,e),Ma.applyMatrix3(t),this.setXY(e,Ma.x,Ma.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix3(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix4(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.applyNormalMatrix(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.transformDirection(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=wr(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=on(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=wr(e,this.array)),e}setX(t,e){return this.normalized&&(e=on(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=wr(e,this.array)),e}setY(t,e){return this.normalized&&(e=on(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=wr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=on(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=wr(e,this.array)),e}setW(t,e){return this.normalized&&(e=on(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=on(e,this.array),i=on(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=on(e,this.array),i=on(i,this.array),s=on(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=on(e,this.array),i=on(i,this.array),s=on(s,this.array),r=on(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ef&&(t.usage=this.usage),t}}class w0 extends ve{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class T0 extends ve{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Ht extends ve{constructor(t,e,i){super(new Float32Array(t),e,i)}}let z2=0;const Nn=new fe,mc=new un,pr=new U,Sn=new ta,Co=new ta,qe=new U;class Fe extends oo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:z2++}),this.uuid=ao(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(S0(t)?T0:w0)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Bt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Nn.makeRotationFromQuaternion(t),this.applyMatrix4(Nn),this}rotateX(t){return Nn.makeRotationX(t),this.applyMatrix4(Nn),this}rotateY(t){return Nn.makeRotationY(t),this.applyMatrix4(Nn),this}rotateZ(t){return Nn.makeRotationZ(t),this.applyMatrix4(Nn),this}translate(t,e,i){return Nn.makeTranslation(t,e,i),this.applyMatrix4(Nn),this}scale(t,e,i){return Nn.makeScale(t,e,i),this.applyMatrix4(Nn),this}lookAt(t){return mc.lookAt(t),mc.updateMatrix(),this.applyMatrix4(mc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(pr).negate(),this.translate(pr.x,pr.y,pr.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ht(i,3))}else{for(let i=0,s=e.count;i<s;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ta);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];Sn.setFromBufferAttribute(r),this.morphTargetsRelative?(qe.addVectors(this.boundingBox.min,Sn.min),this.boundingBox.expandByPoint(qe),qe.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(qe)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bl);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){const i=this.boundingSphere.center;if(Sn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Co.setFromBufferAttribute(a),this.morphTargetsRelative?(qe.addVectors(Sn.min,Co.min),Sn.expandByPoint(qe),qe.addVectors(Sn.max,Co.max),Sn.expandByPoint(qe)):(Sn.expandByPoint(Co.min),Sn.expandByPoint(Co.max))}Sn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)qe.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(qe));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)qe.fromBufferAttribute(a,c),l&&(pr.fromBufferAttribute(t,c),qe.add(pr)),s=Math.max(s,i.distanceToSquared(qe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ve(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<i.count;P++)a[P]=new U,l[P]=new U;const c=new U,h=new U,u=new U,d=new Vt,f=new Vt,g=new Vt,_=new U,m=new U;function p(P,M,y){c.fromBufferAttribute(i,P),h.fromBufferAttribute(i,M),u.fromBufferAttribute(i,y),d.fromBufferAttribute(r,P),f.fromBufferAttribute(r,M),g.fromBufferAttribute(r,y),h.sub(c),u.sub(c),f.sub(d),g.sub(d);const C=1/(f.x*g.y-g.x*f.y);isFinite(C)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(C),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(C),a[P].add(_),a[M].add(_),a[y].add(_),l[P].add(m),l[M].add(m),l[y].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let P=0,M=S.length;P<M;++P){const y=S[P],C=y.start,I=y.count;for(let F=C,z=C+I;F<z;F+=3)p(t.getX(F+0),t.getX(F+1),t.getX(F+2))}const x=new U,v=new U,R=new U,b=new U;function w(P){R.fromBufferAttribute(s,P),b.copy(R);const M=a[P];x.copy(M),x.sub(R.multiplyScalar(R.dot(M))).normalize(),v.crossVectors(b,M);const C=v.dot(l[P])<0?-1:1;o.setXYZW(P,x.x,x.y,x.z,C)}for(let P=0,M=S.length;P<M;++P){const y=S[P],C=y.start,I=y.count;for(let F=C,z=C+I;F<z;F+=3)w(t.getX(F+0)),w(t.getX(F+1)),w(t.getX(F+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ve(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);const s=new U,r=new U,o=new U,a=new U,l=new U,c=new U,h=new U,u=new U;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)qe.fromBufferAttribute(t,e),qe.normalize(),t.setXYZ(e,qe.x,qe.y,qe.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h);let f=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new ve(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Fe,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,i);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const yf=new fe,Cs=new El,ba=new bl,xf=new U,Ea=new U,wa=new U,Ta=new U,gc=new U,Aa=new U,Sf=new U,Ca=new U;class Ee extends un{constructor(t=new Fe,e=new Go){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Aa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(gc.fromBufferAttribute(u,t),o?Aa.addScaledVector(gc,h):Aa.addScaledVector(gc.sub(e),h))}e.add(Aa)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ba.copy(i.boundingSphere),ba.applyMatrix4(r),Cs.copy(t.ray).recast(t.near),!(ba.containsPoint(Cs.origin)===!1&&(Cs.intersectSphere(ba,xf)===null||Cs.origin.distanceToSquared(xf)>(t.far-t.near)**2))&&(yf.copy(r).invert(),Cs.copy(t.ray).applyMatrix4(yf),!(i.boundingBox!==null&&Cs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Cs)))}_computeIntersections(t,e,i){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=o[m.materialIndex],S=Math.max(m.start,f.start),x=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let v=S,R=x;v<R;v+=3){const b=a.getX(v),w=a.getX(v+1),P=a.getX(v+2);s=Pa(this,p,t,i,c,h,u,b,w,P),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const S=a.getX(m),x=a.getX(m+1),v=a.getX(m+2);s=Pa(this,o,t,i,c,h,u,S,x,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=o[m.materialIndex],S=Math.max(m.start,f.start),x=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=S,R=x;v<R;v+=3){const b=v,w=v+1,P=v+2;s=Pa(this,p,t,i,c,h,u,b,w,P),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const S=m,x=m+1,v=m+2;s=Pa(this,o,t,i,c,h,u,S,x,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function G2(n,t,e,i,s,r,o,a){let l;if(t.side===_n?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Xi,a),l===null)return null;Ca.copy(a),Ca.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Ca);return c<e.near||c>e.far?null:{distance:c,point:Ca.clone(),object:n}}function Pa(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,Ea),n.getVertexPosition(l,wa),n.getVertexPosition(c,Ta);const h=G2(n,t,e,i,Ea,wa,Ta,Sf);if(h){const u=new U;ni.getBarycoord(Sf,Ea,wa,Ta,u),s&&(h.uv=ni.getInterpolatedAttribute(s,a,l,c,u,new Vt)),r&&(h.uv1=ni.getInterpolatedAttribute(r,a,l,c,u,new Vt)),o&&(h.normal=ni.getInterpolatedAttribute(o,a,l,c,u,new U),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new U,materialIndex:0};ni.getNormal(Ea,wa,Ta,d.normal),h.face=d,h.barycoord=u}return h}class na extends Fe{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Ht(c,3)),this.setAttribute("normal",new Ht(h,3)),this.setAttribute("uv",new Ht(u,2));function g(_,m,p,S,x,v,R,b,w,P,M){const y=v/w,C=R/P,I=v/2,F=R/2,z=b/2,j=w+1,X=P+1;let D=0,A=0;const G=new U;for(let V=0;V<X;V++){const Z=V*C-F;for(let ot=0;ot<j;ot++){const pt=ot*y-I;G[_]=pt*S,G[m]=Z*x,G[p]=z,c.push(G.x,G.y,G.z),G[_]=0,G[m]=0,G[p]=b>0?1:-1,h.push(G.x,G.y,G.z),u.push(ot/w),u.push(1-V/P),D+=1}}for(let V=0;V<P;V++)for(let Z=0;Z<w;Z++){const ot=d+Z+j*V,pt=d+Z+j*(V+1),q=d+(Z+1)+j*(V+1),J=d+(Z+1)+j*V;l.push(ot,pt,J),l.push(pt,q,J),A+=6}a.addGroup(f,A,M),f+=A,d+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new na(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Wr(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function an(n){const t={};for(let e=0;e<n.length;e++){const i=Wr(n[e]);for(const s in i)t[s]=i[s]}return t}function V2(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function A0(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Kt.workingColorSpace}const H2={clone:Wr,merge:an};var W2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,X2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ye extends ea{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=W2,this.fragmentShader=X2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Wr(t.uniforms),this.uniformsGroups=V2(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class C0 extends un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fe,this.projectionMatrix=new fe,this.projectionMatrixInverse=new fe,this.coordinateSystem=Vi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ss=new U,Mf=new Vt,bf=new Vt;class wn extends C0{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=jo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Oo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return jo*2*Math.atan(Math.tan(Oo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ss.x,ss.y).multiplyScalar(-t/ss.z),ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ss.x,ss.y).multiplyScalar(-t/ss.z)}getViewSize(t,e){return this.getViewBounds(t,Mf,bf),e.subVectors(bf,Mf)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Oo*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const mr=-90,gr=1;class q2 extends un{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new wn(mr,gr,t,e);s.layers=this.layers,this.add(s);const r=new wn(mr,gr,t,e);r.layers=this.layers,this.add(r);const o=new wn(mr,gr,t,e);o.layers=this.layers,this.add(o);const a=new wn(mr,gr,t,e);a.layers=this.layers,this.add(a);const l=new wn(mr,gr,t,e);l.layers=this.layers,this.add(l);const c=new wn(mr,gr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===Vi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===cl)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class P0 extends $e{constructor(t,e,i,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:zr,super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Y2 extends xs{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new P0(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:mn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new na(5,5,5),r=new ye({name:"CubemapFromEquirect",uniforms:Wr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:_n,blending:_s});r.uniforms.tEquirect.value=e;const o=new Ee(s,r),a=e.minFilter;return e.minFilter===Gi&&(e.minFilter=mn),new q2(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}}const _c=new U,j2=new U,$2=new Bt;class ds{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=_c.subVectors(i,e).cross(j2.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(_c),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||$2.getNormalMatrix(t),s=this.coplanarPoint(_c).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ps=new bl,Ra=new U;class R0{constructor(t=new ds,e=new ds,i=new ds,s=new ds,r=new ds,o=new ds){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Vi){const i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],_=s[10],m=s[11],p=s[12],S=s[13],x=s[14],v=s[15];if(i[0].setComponents(l-r,d-c,m-f,v-p).normalize(),i[1].setComponents(l+r,d+c,m+f,v+p).normalize(),i[2].setComponents(l+o,d+h,m+g,v+S).normalize(),i[3].setComponents(l-o,d-h,m-g,v-S).normalize(),i[4].setComponents(l-a,d-u,m-_,v-x).normalize(),e===Vi)i[5].setComponents(l+a,d+u,m+_,v+x).normalize();else if(e===cl)i[5].setComponents(a,u,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ps.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ps.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ps)}intersectsSprite(t){return Ps.center.set(0,0,0),Ps.radius=.7071067811865476,Ps.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ps)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(Ra.x=s.normal.x>0?t.max.x:t.min.x,Ra.y=s.normal.y>0?t.max.y:t.min.y,Ra.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ra)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function L0(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function K2(n){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){const h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const _=u[f];n.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}class Ss extends Fe{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){const S=p*d-o;for(let x=0;x<c;x++){const v=x*u-r;g.push(v,-S,0),_.push(0,0,1),m.push(x/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<a;S++){const x=S+c*p,v=S+c*(p+1),R=S+1+c*(p+1),b=S+1+c*p;f.push(x,v,b),f.push(v,R,b)}this.setIndex(f),this.setAttribute("position",new Ht(g,3)),this.setAttribute("normal",new Ht(_,3)),this.setAttribute("uv",new Ht(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ss(t.width,t.height,t.widthSegments,t.heightSegments)}}var Z2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,J2=`#ifdef USE_ALPHAHASH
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
#endif`,Q2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,tv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ev=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,nv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,iv=`#ifdef USE_AOMAP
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
#endif`,sv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,rv=`#ifdef USE_BATCHING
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
#endif`,ov=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,av=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,lv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,hv=`#ifdef USE_IRIDESCENCE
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
#endif`,uv=`#ifdef USE_BUMPMAP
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
#endif`,dv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,fv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,pv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,mv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,_v=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,vv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,yv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,xv=`#define PI 3.141592653589793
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
} // validated`,Sv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Mv=`vec3 transformedNormal = objectNormal;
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
#endif`,bv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ev=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Tv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Av="gl_FragColor = linearToOutputTexel( gl_FragColor );",Cv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Pv=`#ifdef USE_ENVMAP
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
#endif`,Rv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Lv=`#ifdef USE_ENVMAP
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
#endif`,Iv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Dv=`#ifdef USE_ENVMAP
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
#endif`,Fv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Uv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Nv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Bv=`#ifdef USE_GRADIENTMAP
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
}`,Ov=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vv=`uniform bool receiveShadow;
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
#endif`,Hv=`#ifdef USE_ENVMAP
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
#endif`,Wv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Yv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jv=`PhysicalMaterial material;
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
#endif`,$v=`struct PhysicalMaterial {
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
}`,Kv=`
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
#endif`,Zv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Jv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Qv=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ty=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ey=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ny=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,iy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ry=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,oy=`#if defined( USE_POINTS_UV )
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
#endif`,ay=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ly=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,uy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dy=`#ifdef USE_MORPHTARGETS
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
#endif`,fy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,py=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,my=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,gy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_y=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,yy=`#ifdef USE_NORMALMAP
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
#endif`,xy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,My=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,by=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ey=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ty=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ay=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Py=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ry=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ly=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Iy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,Dy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Uy=`float getShadowMask() {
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
}`,ky=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ny=`#ifdef USE_SKINNING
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
#endif`,By=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Oy=`#ifdef USE_SKINNING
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
#endif`,zy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Gy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Vy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Hy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Wy=`#ifdef USE_TRANSMISSION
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
#endif`,Xy=`#ifdef USE_TRANSMISSION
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
#endif`,qy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$y=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Ky=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Zy=`uniform sampler2D t2D;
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
}`,Jy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,tx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ex=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nx=`#include <common>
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
}`,ix=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,sx=`#define DISTANCE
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
}`,rx=`#define DISTANCE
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
}`,ox=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ax=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lx=`uniform float scale;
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
}`,cx=`uniform vec3 diffuse;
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
}`,hx=`#include <common>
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
}`,ux=`uniform vec3 diffuse;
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
}`,dx=`#define LAMBERT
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
}`,fx=`#define LAMBERT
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
}`,px=`#define MATCAP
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
}`,mx=`#define MATCAP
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
}`,gx=`#define NORMAL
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
}`,_x=`#define NORMAL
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
}`,vx=`#define PHONG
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
}`,yx=`#define PHONG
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
}`,xx=`#define STANDARD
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
}`,Sx=`#define STANDARD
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
}`,Mx=`#define TOON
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
}`,bx=`#define TOON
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
}`,Ex=`uniform float size;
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
}`,wx=`uniform vec3 diffuse;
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
}`,Tx=`#include <common>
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
}`,Ax=`uniform vec3 color;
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
}`,Cx=`uniform float rotation;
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
}`,Px=`uniform vec3 diffuse;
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
}`,zt={alphahash_fragment:Z2,alphahash_pars_fragment:J2,alphamap_fragment:Q2,alphamap_pars_fragment:tv,alphatest_fragment:ev,alphatest_pars_fragment:nv,aomap_fragment:iv,aomap_pars_fragment:sv,batching_pars_vertex:rv,batching_vertex:ov,begin_vertex:av,beginnormal_vertex:lv,bsdfs:cv,iridescence_fragment:hv,bumpmap_pars_fragment:uv,clipping_planes_fragment:dv,clipping_planes_pars_fragment:fv,clipping_planes_pars_vertex:pv,clipping_planes_vertex:mv,color_fragment:gv,color_pars_fragment:_v,color_pars_vertex:vv,color_vertex:yv,common:xv,cube_uv_reflection_fragment:Sv,defaultnormal_vertex:Mv,displacementmap_pars_vertex:bv,displacementmap_vertex:Ev,emissivemap_fragment:wv,emissivemap_pars_fragment:Tv,colorspace_fragment:Av,colorspace_pars_fragment:Cv,envmap_fragment:Pv,envmap_common_pars_fragment:Rv,envmap_pars_fragment:Lv,envmap_pars_vertex:Iv,envmap_physical_pars_fragment:Hv,envmap_vertex:Dv,fog_vertex:Fv,fog_pars_vertex:Uv,fog_fragment:kv,fog_pars_fragment:Nv,gradientmap_pars_fragment:Bv,lightmap_pars_fragment:Ov,lights_lambert_fragment:zv,lights_lambert_pars_fragment:Gv,lights_pars_begin:Vv,lights_toon_fragment:Wv,lights_toon_pars_fragment:Xv,lights_phong_fragment:qv,lights_phong_pars_fragment:Yv,lights_physical_fragment:jv,lights_physical_pars_fragment:$v,lights_fragment_begin:Kv,lights_fragment_maps:Zv,lights_fragment_end:Jv,logdepthbuf_fragment:Qv,logdepthbuf_pars_fragment:ty,logdepthbuf_pars_vertex:ey,logdepthbuf_vertex:ny,map_fragment:iy,map_pars_fragment:sy,map_particle_fragment:ry,map_particle_pars_fragment:oy,metalnessmap_fragment:ay,metalnessmap_pars_fragment:ly,morphinstance_vertex:cy,morphcolor_vertex:hy,morphnormal_vertex:uy,morphtarget_pars_vertex:dy,morphtarget_vertex:fy,normal_fragment_begin:py,normal_fragment_maps:my,normal_pars_fragment:gy,normal_pars_vertex:_y,normal_vertex:vy,normalmap_pars_fragment:yy,clearcoat_normal_fragment_begin:xy,clearcoat_normal_fragment_maps:Sy,clearcoat_pars_fragment:My,iridescence_pars_fragment:by,opaque_fragment:Ey,packing:wy,premultiplied_alpha_fragment:Ty,project_vertex:Ay,dithering_fragment:Cy,dithering_pars_fragment:Py,roughnessmap_fragment:Ry,roughnessmap_pars_fragment:Ly,shadowmap_pars_fragment:Iy,shadowmap_pars_vertex:Dy,shadowmap_vertex:Fy,shadowmask_pars_fragment:Uy,skinbase_vertex:ky,skinning_pars_vertex:Ny,skinning_vertex:By,skinnormal_vertex:Oy,specularmap_fragment:zy,specularmap_pars_fragment:Gy,tonemapping_fragment:Vy,tonemapping_pars_fragment:Hy,transmission_fragment:Wy,transmission_pars_fragment:Xy,uv_pars_fragment:qy,uv_pars_vertex:Yy,uv_vertex:jy,worldpos_vertex:$y,background_vert:Ky,background_frag:Zy,backgroundCube_vert:Jy,backgroundCube_frag:Qy,cube_vert:tx,cube_frag:ex,depth_vert:nx,depth_frag:ix,distanceRGBA_vert:sx,distanceRGBA_frag:rx,equirect_vert:ox,equirect_frag:ax,linedashed_vert:lx,linedashed_frag:cx,meshbasic_vert:hx,meshbasic_frag:ux,meshlambert_vert:dx,meshlambert_frag:fx,meshmatcap_vert:px,meshmatcap_frag:mx,meshnormal_vert:gx,meshnormal_frag:_x,meshphong_vert:vx,meshphong_frag:yx,meshphysical_vert:xx,meshphysical_frag:Sx,meshtoon_vert:Mx,meshtoon_frag:bx,points_vert:Ex,points_frag:wx,shadow_vert:Tx,shadow_frag:Ax,sprite_vert:Cx,sprite_frag:Px},at={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Bt}},envmap:{envMap:{value:null},envMapRotation:{value:new Bt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Bt},normalScale:{value:new Vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0},uvTransform:{value:new Bt}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new Vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}}},vi={basic:{uniforms:an([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.fog]),vertexShader:zt.meshbasic_vert,fragmentShader:zt.meshbasic_frag},lambert:{uniforms:an([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new Zt(0)}}]),vertexShader:zt.meshlambert_vert,fragmentShader:zt.meshlambert_frag},phong:{uniforms:an([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30}}]),vertexShader:zt.meshphong_vert,fragmentShader:zt.meshphong_frag},standard:{uniforms:an([at.common,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.roughnessmap,at.metalnessmap,at.fog,at.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag},toon:{uniforms:an([at.common,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.gradientmap,at.fog,at.lights,{emissive:{value:new Zt(0)}}]),vertexShader:zt.meshtoon_vert,fragmentShader:zt.meshtoon_frag},matcap:{uniforms:an([at.common,at.bumpmap,at.normalmap,at.displacementmap,at.fog,{matcap:{value:null}}]),vertexShader:zt.meshmatcap_vert,fragmentShader:zt.meshmatcap_frag},points:{uniforms:an([at.points,at.fog]),vertexShader:zt.points_vert,fragmentShader:zt.points_frag},dashed:{uniforms:an([at.common,at.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:zt.linedashed_vert,fragmentShader:zt.linedashed_frag},depth:{uniforms:an([at.common,at.displacementmap]),vertexShader:zt.depth_vert,fragmentShader:zt.depth_frag},normal:{uniforms:an([at.common,at.bumpmap,at.normalmap,at.displacementmap,{opacity:{value:1}}]),vertexShader:zt.meshnormal_vert,fragmentShader:zt.meshnormal_frag},sprite:{uniforms:an([at.sprite,at.fog]),vertexShader:zt.sprite_vert,fragmentShader:zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:zt.background_vert,fragmentShader:zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Bt}},vertexShader:zt.backgroundCube_vert,fragmentShader:zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:zt.cube_vert,fragmentShader:zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:zt.equirect_vert,fragmentShader:zt.equirect_frag},distanceRGBA:{uniforms:an([at.common,at.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:zt.distanceRGBA_vert,fragmentShader:zt.distanceRGBA_frag},shadow:{uniforms:an([at.lights,at.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:zt.shadow_vert,fragmentShader:zt.shadow_frag}};vi.physical={uniforms:an([vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Bt},clearcoatNormalScale:{value:new Vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Bt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Bt},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Bt},transmissionSamplerSize:{value:new Vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Bt},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Bt},anisotropyVector:{value:new Vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Bt}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag};const La={r:0,b:0,g:0},Rs=new qi,Rx=new fe;function Lx(n,t,e,i,s,r,o){const a=new Zt(0);let l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(S){let x=S.isScene===!0?S.background:null;return x&&x.isTexture&&(x=(S.backgroundBlurriness>0?e:t).get(x)),x}function _(S){let x=!1;const v=g(S);v===null?p(a,l):v&&v.isColor&&(p(v,1),x=!0);const R=n.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(S,x){const v=g(x);v&&(v.isCubeTexture||v.mapping===Sl)?(h===void 0&&(h=new Ee(new na(1,1,1),new ye({name:"BackgroundCubeMaterial",uniforms:Wr(vi.backgroundCube.uniforms),vertexShader:vi.backgroundCube.vertexShader,fragmentShader:vi.backgroundCube.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,b,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Rs.copy(x.backgroundRotation),Rs.x*=-1,Rs.y*=-1,Rs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Rs.y*=-1,Rs.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Rx.makeRotationFromEuler(Rs)),h.material.toneMapped=Kt.getTransfer(v.colorSpace)!==ae,(u!==v||d!==v.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,f=n.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Ee(new Ss(2,2),new ye({name:"BackgroundMaterial",uniforms:Wr(vi.background.uniforms),vertexShader:vi.background.vertexShader,fragmentShader:vi.background.fragmentShader,side:Xi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=Kt.getTransfer(v.colorSpace)!==ae,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=v,d=v.version,f=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function p(S,x){S.getRGB(La,A0(n)),i.buffers.color.setClear(La.r,La.g,La.b,x,o)}return{getClearColor:function(){return a},setClearColor:function(S,x=1){a.set(S),l=x,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,p(a,l)},render:_,addToRenderList:m}}function Ix(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null);let r=s,o=!1;function a(y,C,I,F,z){let j=!1;const X=u(F,I,C);r!==X&&(r=X,c(r.object)),j=f(y,F,I,z),j&&g(y,F,I,z),z!==null&&t.update(z,n.ELEMENT_ARRAY_BUFFER),(j||o)&&(o=!1,v(y,C,I,F),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return n.createVertexArray()}function c(y){return n.bindVertexArray(y)}function h(y){return n.deleteVertexArray(y)}function u(y,C,I){const F=I.wireframe===!0;let z=i[y.id];z===void 0&&(z={},i[y.id]=z);let j=z[C.id];j===void 0&&(j={},z[C.id]=j);let X=j[F];return X===void 0&&(X=d(l()),j[F]=X),X}function d(y){const C=[],I=[],F=[];for(let z=0;z<e;z++)C[z]=0,I[z]=0,F[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:I,attributeDivisors:F,object:y,attributes:{},index:null}}function f(y,C,I,F){const z=r.attributes,j=C.attributes;let X=0;const D=I.getAttributes();for(const A in D)if(D[A].location>=0){const V=z[A];let Z=j[A];if(Z===void 0&&(A==="instanceMatrix"&&y.instanceMatrix&&(Z=y.instanceMatrix),A==="instanceColor"&&y.instanceColor&&(Z=y.instanceColor)),V===void 0||V.attribute!==Z||Z&&V.data!==Z.data)return!0;X++}return r.attributesNum!==X||r.index!==F}function g(y,C,I,F){const z={},j=C.attributes;let X=0;const D=I.getAttributes();for(const A in D)if(D[A].location>=0){let V=j[A];V===void 0&&(A==="instanceMatrix"&&y.instanceMatrix&&(V=y.instanceMatrix),A==="instanceColor"&&y.instanceColor&&(V=y.instanceColor));const Z={};Z.attribute=V,V&&V.data&&(Z.data=V.data),z[A]=Z,X++}r.attributes=z,r.attributesNum=X,r.index=F}function _(){const y=r.newAttributes;for(let C=0,I=y.length;C<I;C++)y[C]=0}function m(y){p(y,0)}function p(y,C){const I=r.newAttributes,F=r.enabledAttributes,z=r.attributeDivisors;I[y]=1,F[y]===0&&(n.enableVertexAttribArray(y),F[y]=1),z[y]!==C&&(n.vertexAttribDivisor(y,C),z[y]=C)}function S(){const y=r.newAttributes,C=r.enabledAttributes;for(let I=0,F=C.length;I<F;I++)C[I]!==y[I]&&(n.disableVertexAttribArray(I),C[I]=0)}function x(y,C,I,F,z,j,X){X===!0?n.vertexAttribIPointer(y,C,I,z,j):n.vertexAttribPointer(y,C,I,F,z,j)}function v(y,C,I,F){_();const z=F.attributes,j=I.getAttributes(),X=C.defaultAttributeValues;for(const D in j){const A=j[D];if(A.location>=0){let G=z[D];if(G===void 0&&(D==="instanceMatrix"&&y.instanceMatrix&&(G=y.instanceMatrix),D==="instanceColor"&&y.instanceColor&&(G=y.instanceColor)),G!==void 0){const V=G.normalized,Z=G.itemSize,ot=t.get(G);if(ot===void 0)continue;const pt=ot.buffer,q=ot.type,J=ot.bytesPerElement,it=q===n.INT||q===n.UNSIGNED_INT||G.gpuType===Du;if(G.isInterleavedBufferAttribute){const et=G.data,ct=et.stride,wt=G.offset;if(et.isInstancedInterleavedBuffer){for(let Ut=0;Ut<A.locationSize;Ut++)p(A.location+Ut,et.meshPerAttribute);y.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let Ut=0;Ut<A.locationSize;Ut++)m(A.location+Ut);n.bindBuffer(n.ARRAY_BUFFER,pt);for(let Ut=0;Ut<A.locationSize;Ut++)x(A.location+Ut,Z/A.locationSize,q,V,ct*J,(wt+Z/A.locationSize*Ut)*J,it)}else{if(G.isInstancedBufferAttribute){for(let et=0;et<A.locationSize;et++)p(A.location+et,G.meshPerAttribute);y.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let et=0;et<A.locationSize;et++)m(A.location+et);n.bindBuffer(n.ARRAY_BUFFER,pt);for(let et=0;et<A.locationSize;et++)x(A.location+et,Z/A.locationSize,q,V,Z*J,Z/A.locationSize*et*J,it)}}else if(X!==void 0){const V=X[D];if(V!==void 0)switch(V.length){case 2:n.vertexAttrib2fv(A.location,V);break;case 3:n.vertexAttrib3fv(A.location,V);break;case 4:n.vertexAttrib4fv(A.location,V);break;default:n.vertexAttrib1fv(A.location,V)}}}}S()}function R(){P();for(const y in i){const C=i[y];for(const I in C){const F=C[I];for(const z in F)h(F[z].object),delete F[z];delete C[I]}delete i[y]}}function b(y){if(i[y.id]===void 0)return;const C=i[y.id];for(const I in C){const F=C[I];for(const z in F)h(F[z].object),delete F[z];delete C[I]}delete i[y.id]}function w(y){for(const C in i){const I=i[C];if(I[y.id]===void 0)continue;const F=I[y.id];for(const z in F)h(F[z].object),delete F[z];delete I[y.id]}}function P(){M(),o=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:M,dispose:R,releaseStatesOfGeometry:b,releaseStatesOfProgram:w,initAttributes:_,enableAttribute:m,disableUnusedAttributes:S}}function Dx(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,i,1)}function l(c,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Fx(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const w=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==Hn&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){const P=w===so&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==Mi&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==yi&&!P)}function l(w){if(w==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,b=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:x,maxFragmentUniforms:v,vertexTextures:R,maxSamples:b}}function Ux(n){const t=this;let e=null,i=0,s=!1,r=!1;const o=new ds,a=new Bt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{const S=r?0:i,x=S*4;let v=p.clippingState||null;l.value=v,v=h(g,d,x,f);for(let R=0;R!==x;++R)v[R]=e[R];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const p=f+_*4,S=d.matrixWorldInverse;a.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,v=f;x!==_;++x,v+=4)o.copy(u[x]).applyMatrix4(S,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function kx(n){let t=new WeakMap;function e(o,a){return a===Mh?o.mapping=zr:a===bh&&(o.mapping=Gr),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===Mh||a===bh)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Y2(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}class I0 extends C0{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Pr=4,Ef=[.125,.215,.35,.446,.526,.582],Bs=20,vc=new I0,wf=new Zt;let yc=null,xc=0,Sc=0,Mc=!1;const Us=(1+Math.sqrt(5))/2,_r=1/Us,Tf=[new U(-Us,_r,0),new U(Us,_r,0),new U(-_r,0,Us),new U(_r,0,Us),new U(0,Us,-_r),new U(0,Us,_r),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)];class Af{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){yc=this._renderer.getRenderTarget(),xc=this._renderer.getActiveCubeFace(),Sc=this._renderer.getActiveMipmapLevel(),Mc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(yc,xc,Sc),this._renderer.xr.enabled=Mc,t.scissorTest=!1,Ia(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===zr||t.mapping===Gr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),yc=this._renderer.getRenderTarget(),xc=this._renderer.getActiveCubeFace(),Sc=this._renderer.getActiveMipmapLevel(),Mc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:mn,minFilter:mn,generateMipmaps:!1,type:so,format:Hn,colorSpace:ro,depthBuffer:!1},s=Cf(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Cf(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Nx(r)),this._blurMaterial=Bx(r,t,e)}return s}_compileMaterial(t){const e=new Ee(this._lodPlanes[0],t);this._renderer.compile(e,vc)}_sceneToCubeUV(t,e,i,s){const a=new wn(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(wf),h.toneMapping=Hi,h.autoClear=!1;const f=new Go({name:"PMREM.Background",side:_n,depthWrite:!1,depthTest:!1}),g=new Ee(new na,f);let _=!1;const m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,_=!0):(f.color.copy(wf),_=!0);for(let p=0;p<6;p++){const S=p%3;S===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):S===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));const x=this._cubeSize;Ia(s,S*x,p>2?x:0,x,x),h.setRenderTarget(s),_&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===zr||t.mapping===Gr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Pf());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ee(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;Ia(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,vc)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Tf[(s-r-1)%Tf.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Ee(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Bs-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):Bs;m>Bs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Bs}`);const p=[];let S=0;for(let w=0;w<Bs;++w){const P=w/_,M=Math.exp(-P*P/2);p.push(M),w===0?S+=M:w<m&&(S+=2*M)}for(let w=0;w<p.length;w++)p[w]=p[w]/S;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:x}=this;d.dTheta.value=g,d.mipInt.value=x-i;const v=this._sizeLods[s],R=3*v*(s>x-Pr?s-x+Pr:0),b=4*(this._cubeSize-v);Ia(e,R,b,3*v,2*v),l.setRenderTarget(e),l.render(u,vc)}}function Nx(n){const t=[],e=[],i=[];let s=n;const r=n-Pr+1+Ef.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>n-Pr?l=Ef[o-n+Pr-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,_=3,m=2,p=1,S=new Float32Array(_*g*f),x=new Float32Array(m*g*f),v=new Float32Array(p*g*f);for(let b=0;b<f;b++){const w=b%3*2/3-1,P=b>2?0:-1,M=[w,P,0,w+2/3,P,0,w+2/3,P+1,0,w,P,0,w+2/3,P+1,0,w,P+1,0];S.set(M,_*g*b),x.set(d,m*g*b);const y=[b,b,b,b,b,b];v.set(y,p*g*b)}const R=new Fe;R.setAttribute("position",new ve(S,_)),R.setAttribute("uv",new ve(x,m)),R.setAttribute("faceIndex",new ve(v,p)),t.push(R),s>Pr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Cf(n,t,e){const i=new xs(n,t,e);return i.texture.mapping=Sl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ia(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Bx(n,t,e){const i=new Float32Array(Bs),s=new U(0,1,0);return new ye({name:"SphericalGaussianBlur",defines:{n:Bs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Gu(),fragmentShader:`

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
		`,blending:_s,depthTest:!1,depthWrite:!1})}function Pf(){return new ye({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Gu(),fragmentShader:`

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
		`,blending:_s,depthTest:!1,depthWrite:!1})}function Rf(){return new ye({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Gu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:_s,depthTest:!1,depthWrite:!1})}function Gu(){return`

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
	`}function Ox(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===Mh||l===bh,h=l===zr||l===Gr;if(c||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Af(n)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new Af(n)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function zx(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&Fo("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Gx(n,t,e,i){const s={},r=new WeakMap;function o(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);for(const g in d.morphAttributes){const _=d.morphAttributes[g];for(let m=0,p=_.length;m<p;m++)t.remove(_[m])}d.removeEventListener("dispose",o),delete s[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const g in d)t.update(d[g],n.ARRAY_BUFFER);const f=u.morphAttributes;for(const g in f){const _=f[g];for(let m=0,p=_.length;m<p;m++)t.update(_[m],n.ARRAY_BUFFER)}}function c(u){const d=[],f=u.index,g=u.attributes.position;let _=0;if(f!==null){const S=f.array;_=f.version;for(let x=0,v=S.length;x<v;x+=3){const R=S[x+0],b=S[x+1],w=S[x+2];d.push(R,b,b,w,w,R)}}else if(g!==void 0){const S=g.array;_=g.version;for(let x=0,v=S.length/3-1;x<v;x+=3){const R=x+0,b=x+1,w=x+2;d.push(R,b,b,w,w,R)}}else return;const m=new(S0(d)?T0:w0)(d,1);m.version=_;const p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Vx(n,t,e){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){n.drawElements(i,f,r,d*o),e.update(f,i,1)}function c(d,f,g){g!==0&&(n.drawElementsInstanced(i,f,r,d*o,g),e.update(f,i,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,i,1)}function u(d,f,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,_,0,g);let p=0;for(let S=0;S<g;S++)p+=f[S]*_[S];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Hx(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Wx(n,t,e){const i=new WeakMap,s=new De;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=i.get(a);if(d===void 0||d.count!==u){let y=function(){P.dispose(),i.delete(a),a.removeEventListener("dispose",y)};var f=y;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],S=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let v=0;g===!0&&(v=1),_===!0&&(v=2),m===!0&&(v=3);let R=a.attributes.position.count*v,b=1;R>t.maxTextureSize&&(b=Math.ceil(R/t.maxTextureSize),R=t.maxTextureSize);const w=new Float32Array(R*b*4*u),P=new b0(w,R,b,u);P.type=yi,P.needsUpdate=!0;const M=v*4;for(let C=0;C<u;C++){const I=p[C],F=S[C],z=x[C],j=R*b*4*C;for(let X=0;X<I.count;X++){const D=X*M;g===!0&&(s.fromBufferAttribute(I,X),w[j+D+0]=s.x,w[j+D+1]=s.y,w[j+D+2]=s.z,w[j+D+3]=0),_===!0&&(s.fromBufferAttribute(F,X),w[j+D+4]=s.x,w[j+D+5]=s.y,w[j+D+6]=s.z,w[j+D+7]=0),m===!0&&(s.fromBufferAttribute(z,X),w[j+D+8]=s.x,w[j+D+9]=s.y,w[j+D+10]=s.z,w[j+D+11]=z.itemSize===4?s.w:1)}}d={count:u,texture:P,size:new Vt(R,b)},i.set(a,d),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const _=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Xx(n,t,e,i){let s=new WeakMap;function r(l){const c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}class D0 extends $e{constructor(t,e,i,s,r,o,a,l,c,h=Ir){if(h!==Ir&&h!==Hr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Ir&&(i=Ys),i===void 0&&h===Hr&&(i=Vr),super(null,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:An,this.minFilter=l!==void 0?l:An,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const F0=new $e,Lf=new D0(1,1),U0=new b0,k0=new L2,N0=new P0,If=[],Df=[],Ff=new Float32Array(16),Uf=new Float32Array(9),kf=new Float32Array(4);function lo(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=If[s];if(r===void 0&&(r=new Float32Array(s),If[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function He(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function We(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function wl(n,t){let e=Df[t];e===void 0&&(e=new Int32Array(t),Df[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function qx(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Yx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;n.uniform2fv(this.addr,t),We(e,t)}}function jx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(He(e,t))return;n.uniform3fv(this.addr,t),We(e,t)}}function $x(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;n.uniform4fv(this.addr,t),We(e,t)}}function Kx(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(He(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),We(e,t)}else{if(He(e,i))return;kf.set(i),n.uniformMatrix2fv(this.addr,!1,kf),We(e,i)}}function Zx(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(He(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),We(e,t)}else{if(He(e,i))return;Uf.set(i),n.uniformMatrix3fv(this.addr,!1,Uf),We(e,i)}}function Jx(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(He(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),We(e,t)}else{if(He(e,i))return;Ff.set(i),n.uniformMatrix4fv(this.addr,!1,Ff),We(e,i)}}function Qx(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function t3(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;n.uniform2iv(this.addr,t),We(e,t)}}function e3(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;n.uniform3iv(this.addr,t),We(e,t)}}function n3(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;n.uniform4iv(this.addr,t),We(e,t)}}function i3(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function s3(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;n.uniform2uiv(this.addr,t),We(e,t)}}function r3(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;n.uniform3uiv(this.addr,t),We(e,t)}}function o3(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;n.uniform4uiv(this.addr,t),We(e,t)}}function a3(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Lf.compareFunction=x0,r=Lf):r=F0,e.setTexture2D(t||r,s)}function l3(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||k0,s)}function c3(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||N0,s)}function h3(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||U0,s)}function u3(n){switch(n){case 5126:return qx;case 35664:return Yx;case 35665:return jx;case 35666:return $x;case 35674:return Kx;case 35675:return Zx;case 35676:return Jx;case 5124:case 35670:return Qx;case 35667:case 35671:return t3;case 35668:case 35672:return e3;case 35669:case 35673:return n3;case 5125:return i3;case 36294:return s3;case 36295:return r3;case 36296:return o3;case 35678:case 36198:case 36298:case 36306:case 35682:return a3;case 35679:case 36299:case 36307:return l3;case 35680:case 36300:case 36308:case 36293:return c3;case 36289:case 36303:case 36311:case 36292:return h3}}function d3(n,t){n.uniform1fv(this.addr,t)}function f3(n,t){const e=lo(t,this.size,2);n.uniform2fv(this.addr,e)}function p3(n,t){const e=lo(t,this.size,3);n.uniform3fv(this.addr,e)}function m3(n,t){const e=lo(t,this.size,4);n.uniform4fv(this.addr,e)}function g3(n,t){const e=lo(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function _3(n,t){const e=lo(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function v3(n,t){const e=lo(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function y3(n,t){n.uniform1iv(this.addr,t)}function x3(n,t){n.uniform2iv(this.addr,t)}function S3(n,t){n.uniform3iv(this.addr,t)}function M3(n,t){n.uniform4iv(this.addr,t)}function b3(n,t){n.uniform1uiv(this.addr,t)}function E3(n,t){n.uniform2uiv(this.addr,t)}function w3(n,t){n.uniform3uiv(this.addr,t)}function T3(n,t){n.uniform4uiv(this.addr,t)}function A3(n,t,e){const i=this.cache,s=t.length,r=wl(e,s);He(i,r)||(n.uniform1iv(this.addr,r),We(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||F0,r[o])}function C3(n,t,e){const i=this.cache,s=t.length,r=wl(e,s);He(i,r)||(n.uniform1iv(this.addr,r),We(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||k0,r[o])}function P3(n,t,e){const i=this.cache,s=t.length,r=wl(e,s);He(i,r)||(n.uniform1iv(this.addr,r),We(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||N0,r[o])}function R3(n,t,e){const i=this.cache,s=t.length,r=wl(e,s);He(i,r)||(n.uniform1iv(this.addr,r),We(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||U0,r[o])}function L3(n){switch(n){case 5126:return d3;case 35664:return f3;case 35665:return p3;case 35666:return m3;case 35674:return g3;case 35675:return _3;case 35676:return v3;case 5124:case 35670:return y3;case 35667:case 35671:return x3;case 35668:case 35672:return S3;case 35669:case 35673:return M3;case 5125:return b3;case 36294:return E3;case 36295:return w3;case 36296:return T3;case 35678:case 36198:case 36298:case 36306:case 35682:return A3;case 35679:case 36299:case 36307:return C3;case 35680:case 36300:case 36308:case 36293:return P3;case 36289:case 36303:case 36311:case 36292:return R3}}class I3{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=u3(e.type)}}class D3{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=L3(e.type)}}class F3{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],i)}}}const bc=/(\w+)(\])?(\[|\.)?/g;function Nf(n,t){n.seq.push(t),n.map[t.id]=t}function U3(n,t,e){const i=n.name,s=i.length;for(bc.lastIndex=0;;){const r=bc.exec(i),o=bc.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Nf(e,c===void 0?new I3(a,n,t):new D3(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new F3(a),Nf(e,u)),e=u}}}class rl{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);U3(r,o,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&i.push(o)}return i}}function Bf(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const k3=37297;let N3=0;function B3(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}const Of=new Bt;function O3(n){Kt._getMatrix(Of,Kt.workingColorSpace,n);const t=`mat3( ${Of.elements.map(e=>e.toFixed(4))} )`;switch(Kt.getTransfer(n)){case Ml:return[t,"LinearTransferOETF"];case ae:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function zf(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+B3(n.getShaderSource(t),o)}else return s}function z3(n,t){const e=O3(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function G3(n,t){let e;switch(t){case G_:e="Linear";break;case V_:e="Reinhard";break;case H_:e="Cineon";break;case W_:e="ACESFilmic";break;case q_:e="AgX";break;case Y_:e="Neutral";break;case X_:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Da=new U;function V3(){Kt.getLuminanceCoefficients(Da);const n=Da.x.toFixed(4),t=Da.y.toFixed(4),e=Da.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function H3(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Uo).join(`
`)}function W3(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function X3(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Uo(n){return n!==""}function Gf(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Vf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const q3=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jh(n){return n.replace(q3,j3)}const Y3=new Map;function j3(n,t){let e=zt[t];if(e===void 0){const i=Y3.get(t);if(i!==void 0)e=zt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Jh(e)}const $3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hf(n){return n.replace($3,K3)}function K3(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Wf(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function Z3(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===a0?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===x_?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Bi&&(t="SHADOWMAP_TYPE_VSM"),t}function J3(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case zr:case Gr:t="ENVMAP_TYPE_CUBE";break;case Sl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Q3(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Gr:t="ENVMAP_MODE_REFRACTION";break}return t}function tS(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case l0:t="ENVMAP_BLENDING_MULTIPLY";break;case O_:t="ENVMAP_BLENDING_MIX";break;case z_:t="ENVMAP_BLENDING_ADD";break}return t}function eS(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function nS(n,t,e,i){const s=n.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=Z3(e),c=J3(e),h=Q3(e),u=tS(e),d=eS(e),f=H3(e),g=W3(r),_=s.createProgram();let m,p,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Uo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Uo).join(`
`),p.length>0&&(p+=`
`)):(m=[Wf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Uo).join(`
`),p=[Wf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Hi?"#define TONE_MAPPING":"",e.toneMapping!==Hi?zt.tonemapping_pars_fragment:"",e.toneMapping!==Hi?G3("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",zt.colorspace_pars_fragment,z3("linearToOutputTexel",e.outputColorSpace),V3(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Uo).join(`
`)),o=Jh(o),o=Gf(o,e),o=Vf(o,e),a=Jh(a),a=Gf(a,e),a=Vf(a,e),o=Hf(o),a=Hf(a),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Tn?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Tn?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=S+m+o,v=S+p+a,R=Bf(s,s.VERTEX_SHADER,x),b=Bf(s,s.FRAGMENT_SHADER,v);s.attachShader(_,R),s.attachShader(_,b),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function w(C){if(n.debug.checkShaderErrors){const I=s.getProgramInfoLog(_).trim(),F=s.getShaderInfoLog(R).trim(),z=s.getShaderInfoLog(b).trim();let j=!0,X=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(j=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,R,b);else{const D=zf(s,R,"vertex"),A=zf(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+I+`
`+D+`
`+A)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(F===""||z==="")&&(X=!1);X&&(C.diagnostics={runnable:j,programLog:I,vertexShader:{log:F,prefix:m},fragmentShader:{log:z,prefix:p}})}s.deleteShader(R),s.deleteShader(b),P=new rl(s,_),M=X3(s,_)}let P;this.getUniforms=function(){return P===void 0&&w(this),P};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(_,k3)),y},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=N3++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=R,this.fragmentShader=b,this}let iS=0;class sS{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new rS(t),e.set(t,i)),i}}class rS{constructor(t){this.id=iS++,this.code=t,this.usedTimes=0}}function oS(n,t,e,i,s,r,o){const a=new zu,l=new sS,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,y,C,I,F){const z=I.fog,j=F.geometry,X=M.isMeshStandardMaterial?I.environment:null,D=(M.isMeshStandardMaterial?e:t).get(M.envMap||X),A=D&&D.mapping===Sl?D.image.height:null,G=g[M.type];M.precision!==null&&(f=s.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));const V=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Z=V!==void 0?V.length:0;let ot=0;j.morphAttributes.position!==void 0&&(ot=1),j.morphAttributes.normal!==void 0&&(ot=2),j.morphAttributes.color!==void 0&&(ot=3);let pt,q,J,it;if(G){const oe=vi[G];pt=oe.vertexShader,q=oe.fragmentShader}else pt=M.vertexShader,q=M.fragmentShader,l.update(M),J=l.getVertexShaderID(M),it=l.getFragmentShaderID(M);const et=n.getRenderTarget(),ct=n.state.buffers.depth.getReversed(),wt=F.isInstancedMesh===!0,Ut=F.isBatchedMesh===!0,pe=!!M.map,jt=!!M.matcap,Le=!!D,O=!!M.aoMap,Un=!!M.lightMap,Wt=!!M.bumpMap,Xt=!!M.normalMap,Lt=!!M.displacementMap,me=!!M.emissiveMap,Rt=!!M.metalnessMap,L=!!M.roughnessMap,E=M.anisotropy>0,H=M.clearcoat>0,Q=M.dispersion>0,nt=M.iridescence>0,K=M.sheen>0,Tt=M.transmission>0,ht=E&&!!M.anisotropyMap,mt=H&&!!M.clearcoatMap,$t=H&&!!M.clearcoatNormalMap,st=H&&!!M.clearcoatRoughnessMap,_t=nt&&!!M.iridescenceMap,It=nt&&!!M.iridescenceThicknessMap,Dt=K&&!!M.sheenColorMap,vt=K&&!!M.sheenRoughnessMap,qt=!!M.specularMap,Ot=!!M.specularColorMap,ue=!!M.specularIntensityMap,k=Tt&&!!M.transmissionMap,lt=Tt&&!!M.thicknessMap,$=!!M.gradientMap,tt=!!M.alphaMap,ft=M.alphaTest>0,ut=!!M.alphaHash,kt=!!M.extensions;let Ce=Hi;M.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(Ce=n.toneMapping);const Ze={shaderID:G,shaderType:M.type,shaderName:M.name,vertexShader:pt,fragmentShader:q,defines:M.defines,customVertexShaderID:J,customFragmentShaderID:it,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:Ut,batchingColor:Ut&&F._colorsTexture!==null,instancing:wt,instancingColor:wt&&F.instanceColor!==null,instancingMorph:wt&&F.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:et===null?n.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:ro,alphaToCoverage:!!M.alphaToCoverage,map:pe,matcap:jt,envMap:Le,envMapMode:Le&&D.mapping,envMapCubeUVHeight:A,aoMap:O,lightMap:Un,bumpMap:Wt,normalMap:Xt,displacementMap:d&&Lt,emissiveMap:me,normalMapObjectSpace:Xt&&M.normalMapType===J_,normalMapTangentSpace:Xt&&M.normalMapType===Z_,metalnessMap:Rt,roughnessMap:L,anisotropy:E,anisotropyMap:ht,clearcoat:H,clearcoatMap:mt,clearcoatNormalMap:$t,clearcoatRoughnessMap:st,dispersion:Q,iridescence:nt,iridescenceMap:_t,iridescenceThicknessMap:It,sheen:K,sheenColorMap:Dt,sheenRoughnessMap:vt,specularMap:qt,specularColorMap:Ot,specularIntensityMap:ue,transmission:Tt,transmissionMap:k,thicknessMap:lt,gradientMap:$,opaque:M.transparent===!1&&M.blending===Lr&&M.alphaToCoverage===!1,alphaMap:tt,alphaTest:ft,alphaHash:ut,combine:M.combine,mapUv:pe&&_(M.map.channel),aoMapUv:O&&_(M.aoMap.channel),lightMapUv:Un&&_(M.lightMap.channel),bumpMapUv:Wt&&_(M.bumpMap.channel),normalMapUv:Xt&&_(M.normalMap.channel),displacementMapUv:Lt&&_(M.displacementMap.channel),emissiveMapUv:me&&_(M.emissiveMap.channel),metalnessMapUv:Rt&&_(M.metalnessMap.channel),roughnessMapUv:L&&_(M.roughnessMap.channel),anisotropyMapUv:ht&&_(M.anisotropyMap.channel),clearcoatMapUv:mt&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:$t&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:st&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:_t&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:It&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:vt&&_(M.sheenRoughnessMap.channel),specularMapUv:qt&&_(M.specularMap.channel),specularColorMapUv:Ot&&_(M.specularColorMap.channel),specularIntensityMapUv:ue&&_(M.specularIntensityMap.channel),transmissionMapUv:k&&_(M.transmissionMap.channel),thicknessMapUv:lt&&_(M.thicknessMap.channel),alphaMapUv:tt&&_(M.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(Xt||E),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!j.attributes.uv&&(pe||tt),fog:!!z,useFog:M.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:ct,skinning:F.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:ot,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ce,decodeVideoTexture:pe&&M.map.isVideoTexture===!0&&Kt.getTransfer(M.map.colorSpace)===ae,decodeVideoTextureEmissive:me&&M.emissiveMap.isVideoTexture===!0&&Kt.getTransfer(M.emissiveMap.colorSpace)===ae,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===pn,flipSided:M.side===_n,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:kt&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kt&&M.extensions.multiDraw===!0||Ut)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Ze.vertexUv1s=c.has(1),Ze.vertexUv2s=c.has(2),Ze.vertexUv3s=c.has(3),c.clear(),Ze}function p(M){const y=[];if(M.shaderID?y.push(M.shaderID):(y.push(M.customVertexShaderID),y.push(M.customFragmentShaderID)),M.defines!==void 0)for(const C in M.defines)y.push(C),y.push(M.defines[C]);return M.isRawShaderMaterial===!1&&(S(y,M),x(y,M),y.push(n.outputColorSpace)),y.push(M.customProgramCacheKey),y.join()}function S(M,y){M.push(y.precision),M.push(y.outputColorSpace),M.push(y.envMapMode),M.push(y.envMapCubeUVHeight),M.push(y.mapUv),M.push(y.alphaMapUv),M.push(y.lightMapUv),M.push(y.aoMapUv),M.push(y.bumpMapUv),M.push(y.normalMapUv),M.push(y.displacementMapUv),M.push(y.emissiveMapUv),M.push(y.metalnessMapUv),M.push(y.roughnessMapUv),M.push(y.anisotropyMapUv),M.push(y.clearcoatMapUv),M.push(y.clearcoatNormalMapUv),M.push(y.clearcoatRoughnessMapUv),M.push(y.iridescenceMapUv),M.push(y.iridescenceThicknessMapUv),M.push(y.sheenColorMapUv),M.push(y.sheenRoughnessMapUv),M.push(y.specularMapUv),M.push(y.specularColorMapUv),M.push(y.specularIntensityMapUv),M.push(y.transmissionMapUv),M.push(y.thicknessMapUv),M.push(y.combine),M.push(y.fogExp2),M.push(y.sizeAttenuation),M.push(y.morphTargetsCount),M.push(y.morphAttributeCount),M.push(y.numDirLights),M.push(y.numPointLights),M.push(y.numSpotLights),M.push(y.numSpotLightMaps),M.push(y.numHemiLights),M.push(y.numRectAreaLights),M.push(y.numDirLightShadows),M.push(y.numPointLightShadows),M.push(y.numSpotLightShadows),M.push(y.numSpotLightShadowsWithMaps),M.push(y.numLightProbes),M.push(y.shadowMapType),M.push(y.toneMapping),M.push(y.numClippingPlanes),M.push(y.numClipIntersection),M.push(y.depthPacking)}function x(M,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),M.push(a.mask)}function v(M){const y=g[M.type];let C;if(y){const I=vi[y];C=H2.clone(I.uniforms)}else C=M.uniforms;return C}function R(M,y){let C;for(let I=0,F=h.length;I<F;I++){const z=h[I];if(z.cacheKey===y){C=z,++C.usedTimes;break}}return C===void 0&&(C=new nS(n,y,M,r),h.push(C)),C}function b(M){if(--M.usedTimes===0){const y=h.indexOf(M);h[y]=h[h.length-1],h.pop(),M.destroy()}}function w(M){l.remove(M)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:R,releaseProgram:b,releaseShaderCache:w,programs:h,dispose:P}}function aS(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function lS(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Xf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function qf(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,d,f,g,_,m){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},n[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),t++,p}function a(u,d,f,g,_,m){const p=o(u,d,f,g,_,m);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,d,f,g,_,m){const p=o(u,d,f,g,_,m);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||lS),i.length>1&&i.sort(d||Xf),s.length>1&&s.sort(d||Xf)}function h(){for(let u=t,d=n.length;u<d;u++){const f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function cS(){let n=new WeakMap;function t(i,s){const r=n.get(i);let o;return r===void 0?(o=new qf,n.set(i,[o])):s>=r.length?(o=new qf,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function hS(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new Zt};break;case"SpotLight":e={position:new U,direction:new U,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":e={color:new Zt,position:new U,halfWidth:new U,halfHeight:new U};break}return n[t.id]=e,e}}}function uS(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let dS=0;function fS(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function pS(n){const t=new hS,e=uS(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new U);const s=new U,r=new fe,o=new fe;function a(c){let h=0,u=0,d=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,S=0,x=0,v=0,R=0,b=0,w=0;c.sort(fS);for(let M=0,y=c.length;M<y;M++){const C=c[M],I=C.color,F=C.intensity,z=C.distance,j=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=I.r*F,u+=I.g*F,d+=I.b*F;else if(C.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(C.sh.coefficients[X],F);w++}else if(C.isDirectionalLight){const X=t.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const D=C.shadow,A=e.get(C);A.shadowIntensity=D.intensity,A.shadowBias=D.bias,A.shadowNormalBias=D.normalBias,A.shadowRadius=D.radius,A.shadowMapSize=D.mapSize,i.directionalShadow[f]=A,i.directionalShadowMap[f]=j,i.directionalShadowMatrix[f]=C.shadow.matrix,S++}i.directional[f]=X,f++}else if(C.isSpotLight){const X=t.get(C);X.position.setFromMatrixPosition(C.matrixWorld),X.color.copy(I).multiplyScalar(F),X.distance=z,X.coneCos=Math.cos(C.angle),X.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),X.decay=C.decay,i.spot[_]=X;const D=C.shadow;if(C.map&&(i.spotLightMap[R]=C.map,R++,D.updateMatrices(C),C.castShadow&&b++),i.spotLightMatrix[_]=D.matrix,C.castShadow){const A=e.get(C);A.shadowIntensity=D.intensity,A.shadowBias=D.bias,A.shadowNormalBias=D.normalBias,A.shadowRadius=D.radius,A.shadowMapSize=D.mapSize,i.spotShadow[_]=A,i.spotShadowMap[_]=j,v++}_++}else if(C.isRectAreaLight){const X=t.get(C);X.color.copy(I).multiplyScalar(F),X.halfWidth.set(C.width*.5,0,0),X.halfHeight.set(0,C.height*.5,0),i.rectArea[m]=X,m++}else if(C.isPointLight){const X=t.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),X.distance=C.distance,X.decay=C.decay,C.castShadow){const D=C.shadow,A=e.get(C);A.shadowIntensity=D.intensity,A.shadowBias=D.bias,A.shadowNormalBias=D.normalBias,A.shadowRadius=D.radius,A.shadowMapSize=D.mapSize,A.shadowCameraNear=D.camera.near,A.shadowCameraFar=D.camera.far,i.pointShadow[g]=A,i.pointShadowMap[g]=j,i.pointShadowMatrix[g]=C.shadow.matrix,x++}i.point[g]=X,g++}else if(C.isHemisphereLight){const X=t.get(C);X.skyColor.copy(C.color).multiplyScalar(F),X.groundColor.copy(C.groundColor).multiplyScalar(F),i.hemi[p]=X,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=at.LTC_FLOAT_1,i.rectAreaLTC2=at.LTC_FLOAT_2):(i.rectAreaLTC1=at.LTC_HALF_1,i.rectAreaLTC2=at.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;const P=i.hash;(P.directionalLength!==f||P.pointLength!==g||P.spotLength!==_||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==S||P.numPointShadows!==x||P.numSpotShadows!==v||P.numSpotMaps!==R||P.numLightProbes!==w)&&(i.directional.length=f,i.spot.length=_,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=S,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=v+R-b,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=w,P.directionalLength=f,P.pointLength=g,P.spotLength=_,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=S,P.numPointShadows=x,P.numSpotShadows=v,P.numSpotMaps=R,P.numLightProbes=w,i.version=dS++)}function l(c,h){let u=0,d=0,f=0,g=0,_=0;const m=h.matrixWorldInverse;for(let p=0,S=c.length;p<S;p++){const x=c[p];if(x.isDirectionalLight){const v=i.directional[u];v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(x.isSpotLight){const v=i.spot[f];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),f++}else if(x.isRectAreaLight){const v=i.rectArea[g];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(x.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(x.width*.5,0,0),v.halfHeight.set(0,x.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(x.isPointLight){const v=i.point[d];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),d++}else if(x.isHemisphereLight){const v=i.hemi[_];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:i}}function Yf(n){const t=new pS(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function mS(n){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Yf(n),t.set(s,[a])):r>=o.length?(a=new Yf(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}class gS extends ea{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=$_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class _S extends ea{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const vS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yS=`uniform sampler2D shadow_pass;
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
}`;function xS(n,t,e){let i=new R0;const s=new Vt,r=new Vt,o=new De,a=new gS({depthPacking:K_}),l=new _S,c={},h=e.maxTextureSize,u={[Xi]:_n,[_n]:Xi,[pn]:pn},d=new ye({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Vt},radius:{value:4}},vertexShader:vS,fragmentShader:yS}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new Fe;g.setAttribute("position",new ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Ee(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=a0;let p=this.type;this.render=function(b,w,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;const M=n.getRenderTarget(),y=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),I=n.state;I.setBlending(_s),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const F=p!==Bi&&this.type===Bi,z=p===Bi&&this.type!==Bi;for(let j=0,X=b.length;j<X;j++){const D=b[j],A=D.shadow;if(A===void 0){console.warn("THREE.WebGLShadowMap:",D,"has no shadow.");continue}if(A.autoUpdate===!1&&A.needsUpdate===!1)continue;s.copy(A.mapSize);const G=A.getFrameExtents();if(s.multiply(G),r.copy(A.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/G.x),s.x=r.x*G.x,A.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/G.y),s.y=r.y*G.y,A.mapSize.y=r.y)),A.map===null||F===!0||z===!0){const Z=this.type!==Bi?{minFilter:An,magFilter:An}:{};A.map!==null&&A.map.dispose(),A.map=new xs(s.x,s.y,Z),A.map.texture.name=D.name+".shadowMap",A.camera.updateProjectionMatrix()}n.setRenderTarget(A.map),n.clear();const V=A.getViewportCount();for(let Z=0;Z<V;Z++){const ot=A.getViewport(Z);o.set(r.x*ot.x,r.y*ot.y,r.x*ot.z,r.y*ot.w),I.viewport(o),A.updateMatrices(D,Z),i=A.getFrustum(),v(w,P,A.camera,D,this.type)}A.isPointLightShadow!==!0&&this.type===Bi&&S(A,P),A.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(M,y,C)};function S(b,w){const P=t.update(_);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new xs(s.x,s.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(w,null,P,d,_,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(w,null,P,f,_,null)}function x(b,w,P,M){let y=null;const C=P.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(C!==void 0)y=C;else if(y=P.isPointLight===!0?l:a,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){const I=y.uuid,F=w.uuid;let z=c[I];z===void 0&&(z={},c[I]=z);let j=z[F];j===void 0&&(j=y.clone(),z[F]=j,w.addEventListener("dispose",R)),y=j}if(y.visible=w.visible,y.wireframe=w.wireframe,M===Bi?y.side=w.shadowSide!==null?w.shadowSide:w.side:y.side=w.shadowSide!==null?w.shadowSide:u[w.side],y.alphaMap=w.alphaMap,y.alphaTest=w.alphaTest,y.map=w.map,y.clipShadows=w.clipShadows,y.clippingPlanes=w.clippingPlanes,y.clipIntersection=w.clipIntersection,y.displacementMap=w.displacementMap,y.displacementScale=w.displacementScale,y.displacementBias=w.displacementBias,y.wireframeLinewidth=w.wireframeLinewidth,y.linewidth=w.linewidth,P.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const I=n.properties.get(y);I.light=P}return y}function v(b,w,P,M,y){if(b.visible===!1)return;if(b.layers.test(w.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&y===Bi)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,b.matrixWorld);const F=t.update(b),z=b.material;if(Array.isArray(z)){const j=F.groups;for(let X=0,D=j.length;X<D;X++){const A=j[X],G=z[A.materialIndex];if(G&&G.visible){const V=x(b,G,M,y);b.onBeforeShadow(n,b,w,P,F,V,A),n.renderBufferDirect(P,null,F,V,b,A),b.onAfterShadow(n,b,w,P,F,V,A)}}}else if(z.visible){const j=x(b,z,M,y);b.onBeforeShadow(n,b,w,P,F,j,null),n.renderBufferDirect(P,null,F,j,b,null),b.onAfterShadow(n,b,w,P,F,j,null)}}const I=b.children;for(let F=0,z=I.length;F<z;F++)v(I[F],w,P,M,y)}function R(b){b.target.removeEventListener("dispose",R);for(const P in c){const M=c[P],y=b.target.uuid;y in M&&(M[y].dispose(),delete M[y])}}}const SS={[mh]:gh,[_h]:xh,[vh]:Sh,[Or]:yh,[gh]:mh,[xh]:_h,[Sh]:vh,[yh]:Or};function MS(n,t){function e(){let k=!1;const lt=new De;let $=null;const tt=new De(0,0,0,0);return{setMask:function(ft){$!==ft&&!k&&(n.colorMask(ft,ft,ft,ft),$=ft)},setLocked:function(ft){k=ft},setClear:function(ft,ut,kt,Ce,Ze){Ze===!0&&(ft*=Ce,ut*=Ce,kt*=Ce),lt.set(ft,ut,kt,Ce),tt.equals(lt)===!1&&(n.clearColor(ft,ut,kt,Ce),tt.copy(lt))},reset:function(){k=!1,$=null,tt.set(-1,0,0,0)}}}function i(){let k=!1,lt=!1,$=null,tt=null,ft=null;return{setReversed:function(ut){if(lt!==ut){const kt=t.get("EXT_clip_control");lt?kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.ZERO_TO_ONE_EXT):kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.NEGATIVE_ONE_TO_ONE_EXT);const Ce=ft;ft=null,this.setClear(Ce)}lt=ut},getReversed:function(){return lt},setTest:function(ut){ut?et(n.DEPTH_TEST):ct(n.DEPTH_TEST)},setMask:function(ut){$!==ut&&!k&&(n.depthMask(ut),$=ut)},setFunc:function(ut){if(lt&&(ut=SS[ut]),tt!==ut){switch(ut){case mh:n.depthFunc(n.NEVER);break;case gh:n.depthFunc(n.ALWAYS);break;case _h:n.depthFunc(n.LESS);break;case Or:n.depthFunc(n.LEQUAL);break;case vh:n.depthFunc(n.EQUAL);break;case yh:n.depthFunc(n.GEQUAL);break;case xh:n.depthFunc(n.GREATER);break;case Sh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}tt=ut}},setLocked:function(ut){k=ut},setClear:function(ut){ft!==ut&&(lt&&(ut=1-ut),n.clearDepth(ut),ft=ut)},reset:function(){k=!1,$=null,tt=null,ft=null,lt=!1}}}function s(){let k=!1,lt=null,$=null,tt=null,ft=null,ut=null,kt=null,Ce=null,Ze=null;return{setTest:function(oe){k||(oe?et(n.STENCIL_TEST):ct(n.STENCIL_TEST))},setMask:function(oe){lt!==oe&&!k&&(n.stencilMask(oe),lt=oe)},setFunc:function(oe,$n,Pi){($!==oe||tt!==$n||ft!==Pi)&&(n.stencilFunc(oe,$n,Pi),$=oe,tt=$n,ft=Pi)},setOp:function(oe,$n,Pi){(ut!==oe||kt!==$n||Ce!==Pi)&&(n.stencilOp(oe,$n,Pi),ut=oe,kt=$n,Ce=Pi)},setLocked:function(oe){k=oe},setClear:function(oe){Ze!==oe&&(n.clearStencil(oe),Ze=oe)},reset:function(){k=!1,lt=null,$=null,tt=null,ft=null,ut=null,kt=null,Ce=null,Ze=null}}}const r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,S=null,x=null,v=null,R=null,b=null,w=new Zt(0,0,0),P=0,M=!1,y=null,C=null,I=null,F=null,z=null;const j=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,D=0;const A=n.getParameter(n.VERSION);A.indexOf("WebGL")!==-1?(D=parseFloat(/^WebGL (\d)/.exec(A)[1]),X=D>=1):A.indexOf("OpenGL ES")!==-1&&(D=parseFloat(/^OpenGL ES (\d)/.exec(A)[1]),X=D>=2);let G=null,V={};const Z=n.getParameter(n.SCISSOR_BOX),ot=n.getParameter(n.VIEWPORT),pt=new De().fromArray(Z),q=new De().fromArray(ot);function J(k,lt,$,tt){const ft=new Uint8Array(4),ut=n.createTexture();n.bindTexture(k,ut),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let kt=0;kt<$;kt++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(lt,0,n.RGBA,1,1,tt,0,n.RGBA,n.UNSIGNED_BYTE,ft):n.texImage2D(lt+kt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ft);return ut}const it={};it[n.TEXTURE_2D]=J(n.TEXTURE_2D,n.TEXTURE_2D,1),it[n.TEXTURE_CUBE_MAP]=J(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),it[n.TEXTURE_2D_ARRAY]=J(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),it[n.TEXTURE_3D]=J(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),et(n.DEPTH_TEST),o.setFunc(Or),Wt(!1),Xt(Zd),et(n.CULL_FACE),O(_s);function et(k){h[k]!==!0&&(n.enable(k),h[k]=!0)}function ct(k){h[k]!==!1&&(n.disable(k),h[k]=!1)}function wt(k,lt){return u[k]!==lt?(n.bindFramebuffer(k,lt),u[k]=lt,k===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=lt),k===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=lt),!0):!1}function Ut(k,lt){let $=f,tt=!1;if(k){$=d.get(lt),$===void 0&&($=[],d.set(lt,$));const ft=k.textures;if($.length!==ft.length||$[0]!==n.COLOR_ATTACHMENT0){for(let ut=0,kt=ft.length;ut<kt;ut++)$[ut]=n.COLOR_ATTACHMENT0+ut;$.length=ft.length,tt=!0}}else $[0]!==n.BACK&&($[0]=n.BACK,tt=!0);tt&&n.drawBuffers($)}function pe(k){return g!==k?(n.useProgram(k),g=k,!0):!1}const jt={[Ns]:n.FUNC_ADD,[M_]:n.FUNC_SUBTRACT,[b_]:n.FUNC_REVERSE_SUBTRACT};jt[E_]=n.MIN,jt[w_]=n.MAX;const Le={[T_]:n.ZERO,[A_]:n.ONE,[C_]:n.SRC_COLOR,[fh]:n.SRC_ALPHA,[F_]:n.SRC_ALPHA_SATURATE,[I_]:n.DST_COLOR,[R_]:n.DST_ALPHA,[P_]:n.ONE_MINUS_SRC_COLOR,[ph]:n.ONE_MINUS_SRC_ALPHA,[D_]:n.ONE_MINUS_DST_COLOR,[L_]:n.ONE_MINUS_DST_ALPHA,[U_]:n.CONSTANT_COLOR,[k_]:n.ONE_MINUS_CONSTANT_COLOR,[N_]:n.CONSTANT_ALPHA,[B_]:n.ONE_MINUS_CONSTANT_ALPHA};function O(k,lt,$,tt,ft,ut,kt,Ce,Ze,oe){if(k===_s){_===!0&&(ct(n.BLEND),_=!1);return}if(_===!1&&(et(n.BLEND),_=!0),k!==S_){if(k!==m||oe!==M){if((p!==Ns||v!==Ns)&&(n.blendEquation(n.FUNC_ADD),p=Ns,v=Ns),oe)switch(k){case Lr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ii:n.blendFunc(n.ONE,n.ONE);break;case Jd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Qd:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Lr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ii:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Jd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Qd:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}S=null,x=null,R=null,b=null,w.set(0,0,0),P=0,m=k,M=oe}return}ft=ft||lt,ut=ut||$,kt=kt||tt,(lt!==p||ft!==v)&&(n.blendEquationSeparate(jt[lt],jt[ft]),p=lt,v=ft),($!==S||tt!==x||ut!==R||kt!==b)&&(n.blendFuncSeparate(Le[$],Le[tt],Le[ut],Le[kt]),S=$,x=tt,R=ut,b=kt),(Ce.equals(w)===!1||Ze!==P)&&(n.blendColor(Ce.r,Ce.g,Ce.b,Ze),w.copy(Ce),P=Ze),m=k,M=!1}function Un(k,lt){k.side===pn?ct(n.CULL_FACE):et(n.CULL_FACE);let $=k.side===_n;lt&&($=!$),Wt($),k.blending===Lr&&k.transparent===!1?O(_s):O(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);const tt=k.stencilWrite;a.setTest(tt),tt&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),me(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?et(n.SAMPLE_ALPHA_TO_COVERAGE):ct(n.SAMPLE_ALPHA_TO_COVERAGE)}function Wt(k){y!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),y=k)}function Xt(k){k!==v_?(et(n.CULL_FACE),k!==C&&(k===Zd?n.cullFace(n.BACK):k===y_?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ct(n.CULL_FACE),C=k}function Lt(k){k!==I&&(X&&n.lineWidth(k),I=k)}function me(k,lt,$){k?(et(n.POLYGON_OFFSET_FILL),(F!==lt||z!==$)&&(n.polygonOffset(lt,$),F=lt,z=$)):ct(n.POLYGON_OFFSET_FILL)}function Rt(k){k?et(n.SCISSOR_TEST):ct(n.SCISSOR_TEST)}function L(k){k===void 0&&(k=n.TEXTURE0+j-1),G!==k&&(n.activeTexture(k),G=k)}function E(k,lt,$){$===void 0&&(G===null?$=n.TEXTURE0+j-1:$=G);let tt=V[$];tt===void 0&&(tt={type:void 0,texture:void 0},V[$]=tt),(tt.type!==k||tt.texture!==lt)&&(G!==$&&(n.activeTexture($),G=$),n.bindTexture(k,lt||it[k]),tt.type=k,tt.texture=lt)}function H(){const k=V[G];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function Q(){try{n.compressedTexImage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function nt(){try{n.compressedTexImage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function K(){try{n.texSubImage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Tt(){try{n.texSubImage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ht(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function mt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function $t(){try{n.texStorage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function st(){try{n.texStorage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function _t(){try{n.texImage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function It(){try{n.texImage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Dt(k){pt.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),pt.copy(k))}function vt(k){q.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),q.copy(k))}function qt(k,lt){let $=c.get(lt);$===void 0&&($=new WeakMap,c.set(lt,$));let tt=$.get(k);tt===void 0&&(tt=n.getUniformBlockIndex(lt,k.name),$.set(k,tt))}function Ot(k,lt){const tt=c.get(lt).get(k);l.get(lt)!==tt&&(n.uniformBlockBinding(lt,tt,k.__bindingPointIndex),l.set(lt,tt))}function ue(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},G=null,V={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,S=null,x=null,v=null,R=null,b=null,w=new Zt(0,0,0),P=0,M=!1,y=null,C=null,I=null,F=null,z=null,pt.set(0,0,n.canvas.width,n.canvas.height),q.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:et,disable:ct,bindFramebuffer:wt,drawBuffers:Ut,useProgram:pe,setBlending:O,setMaterial:Un,setFlipSided:Wt,setCullFace:Xt,setLineWidth:Lt,setPolygonOffset:me,setScissorTest:Rt,activeTexture:L,bindTexture:E,unbindTexture:H,compressedTexImage2D:Q,compressedTexImage3D:nt,texImage2D:_t,texImage3D:It,updateUBOMapping:qt,uniformBlockBinding:Ot,texStorage2D:$t,texStorage3D:st,texSubImage2D:K,texSubImage3D:Tt,compressedTexSubImage2D:ht,compressedTexSubImage3D:mt,scissor:Dt,viewport:vt,reset:ue}}function jf(n,t,e,i){const s=bS(i);switch(e){case f0:return n*t;case m0:return n*t;case g0:return n*t*2;case _0:return n*t/s.components*s.byteLength;case ku:return n*t/s.components*s.byteLength;case v0:return n*t*2/s.components*s.byteLength;case Nu:return n*t*2/s.components*s.byteLength;case p0:return n*t*3/s.components*s.byteLength;case Hn:return n*t*4/s.components*s.byteLength;case Bu:return n*t*4/s.components*s.byteLength;case tl:case el:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case nl:case il:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ah:case Ph:return Math.max(n,16)*Math.max(t,8)/4;case Th:case Ch:return Math.max(n,8)*Math.max(t,8)/2;case Rh:case Lh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ih:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Dh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Fh:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Uh:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case kh:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Nh:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Bh:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Oh:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case zh:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Gh:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Vh:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Hh:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Wh:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Xh:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case qh:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case sl:case Yh:case jh:return Math.ceil(n/4)*Math.ceil(t/4)*16;case y0:case $h:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Kh:case Zh:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function bS(n){switch(n){case Mi:case h0:return{byteLength:1,components:1};case Yo:case u0:case so:return{byteLength:2,components:1};case Fu:case Uu:return{byteLength:2,components:4};case Ys:case Du:case yi:return{byteLength:4,components:1};case d0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function ES(n,t,e,i,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Vt,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,E){return f?new OffscreenCanvas(L,E):hl("canvas")}function _(L,E,H){let Q=1;const nt=Rt(L);if((nt.width>H||nt.height>H)&&(Q=H/Math.max(nt.width,nt.height)),Q<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const K=Math.floor(Q*nt.width),Tt=Math.floor(Q*nt.height);u===void 0&&(u=g(K,Tt));const ht=E?g(K,Tt):u;return ht.width=K,ht.height=Tt,ht.getContext("2d").drawImage(L,0,0,K,Tt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+K+"x"+Tt+")."),ht}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),L;return L}function m(L){return L.generateMipmaps}function p(L){n.generateMipmap(L)}function S(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(L,E,H,Q,nt=!1){if(L!==null){if(n[L]!==void 0)return n[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let K=E;if(E===n.RED&&(H===n.FLOAT&&(K=n.R32F),H===n.HALF_FLOAT&&(K=n.R16F),H===n.UNSIGNED_BYTE&&(K=n.R8)),E===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(K=n.R8UI),H===n.UNSIGNED_SHORT&&(K=n.R16UI),H===n.UNSIGNED_INT&&(K=n.R32UI),H===n.BYTE&&(K=n.R8I),H===n.SHORT&&(K=n.R16I),H===n.INT&&(K=n.R32I)),E===n.RG&&(H===n.FLOAT&&(K=n.RG32F),H===n.HALF_FLOAT&&(K=n.RG16F),H===n.UNSIGNED_BYTE&&(K=n.RG8)),E===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(K=n.RG8UI),H===n.UNSIGNED_SHORT&&(K=n.RG16UI),H===n.UNSIGNED_INT&&(K=n.RG32UI),H===n.BYTE&&(K=n.RG8I),H===n.SHORT&&(K=n.RG16I),H===n.INT&&(K=n.RG32I)),E===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(K=n.RGB8UI),H===n.UNSIGNED_SHORT&&(K=n.RGB16UI),H===n.UNSIGNED_INT&&(K=n.RGB32UI),H===n.BYTE&&(K=n.RGB8I),H===n.SHORT&&(K=n.RGB16I),H===n.INT&&(K=n.RGB32I)),E===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),H===n.UNSIGNED_INT&&(K=n.RGBA32UI),H===n.BYTE&&(K=n.RGBA8I),H===n.SHORT&&(K=n.RGBA16I),H===n.INT&&(K=n.RGBA32I)),E===n.RGB&&H===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),E===n.RGBA){const Tt=nt?Ml:Kt.getTransfer(Q);H===n.FLOAT&&(K=n.RGBA32F),H===n.HALF_FLOAT&&(K=n.RGBA16F),H===n.UNSIGNED_BYTE&&(K=Tt===ae?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function v(L,E){let H;return L?E===null||E===Ys||E===Vr?H=n.DEPTH24_STENCIL8:E===yi?H=n.DEPTH32F_STENCIL8:E===Yo&&(H=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ys||E===Vr?H=n.DEPTH_COMPONENT24:E===yi?H=n.DEPTH_COMPONENT32F:E===Yo&&(H=n.DEPTH_COMPONENT16),H}function R(L,E){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==An&&L.minFilter!==mn?Math.log2(Math.max(E.width,E.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?E.mipmaps.length:1}function b(L){const E=L.target;E.removeEventListener("dispose",b),P(E),E.isVideoTexture&&h.delete(E)}function w(L){const E=L.target;E.removeEventListener("dispose",w),y(E)}function P(L){const E=i.get(L);if(E.__webglInit===void 0)return;const H=L.source,Q=d.get(H);if(Q){const nt=Q[E.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&M(L),Object.keys(Q).length===0&&d.delete(H)}i.remove(L)}function M(L){const E=i.get(L);n.deleteTexture(E.__webglTexture);const H=L.source,Q=d.get(H);delete Q[E.__cacheKey],o.memory.textures--}function y(L){const E=i.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),i.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(E.__webglFramebuffer[Q]))for(let nt=0;nt<E.__webglFramebuffer[Q].length;nt++)n.deleteFramebuffer(E.__webglFramebuffer[Q][nt]);else n.deleteFramebuffer(E.__webglFramebuffer[Q]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[Q])}else{if(Array.isArray(E.__webglFramebuffer))for(let Q=0;Q<E.__webglFramebuffer.length;Q++)n.deleteFramebuffer(E.__webglFramebuffer[Q]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let Q=0;Q<E.__webglColorRenderbuffer.length;Q++)E.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[Q]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const H=L.textures;for(let Q=0,nt=H.length;Q<nt;Q++){const K=i.get(H[Q]);K.__webglTexture&&(n.deleteTexture(K.__webglTexture),o.memory.textures--),i.remove(H[Q])}i.remove(L)}let C=0;function I(){C=0}function F(){const L=C;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),C+=1,L}function z(L){const E=[];return E.push(L.wrapS),E.push(L.wrapT),E.push(L.wrapR||0),E.push(L.magFilter),E.push(L.minFilter),E.push(L.anisotropy),E.push(L.internalFormat),E.push(L.format),E.push(L.type),E.push(L.generateMipmaps),E.push(L.premultiplyAlpha),E.push(L.flipY),E.push(L.unpackAlignment),E.push(L.colorSpace),E.join()}function j(L,E){const H=i.get(L);if(L.isVideoTexture&&Lt(L),L.isRenderTargetTexture===!1&&L.version>0&&H.__version!==L.version){const Q=L.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(H,L,E);return}}e.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+E)}function X(L,E){const H=i.get(L);if(L.version>0&&H.__version!==L.version){q(H,L,E);return}e.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+E)}function D(L,E){const H=i.get(L);if(L.version>0&&H.__version!==L.version){q(H,L,E);return}e.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+E)}function A(L,E){const H=i.get(L);if(L.version>0&&H.__version!==L.version){J(H,L,E);return}e.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+E)}const G={[Eh]:n.REPEAT,[zi]:n.CLAMP_TO_EDGE,[wh]:n.MIRRORED_REPEAT},V={[An]:n.NEAREST,[j_]:n.NEAREST_MIPMAP_NEAREST,[fa]:n.NEAREST_MIPMAP_LINEAR,[mn]:n.LINEAR,[Zl]:n.LINEAR_MIPMAP_NEAREST,[Gi]:n.LINEAR_MIPMAP_LINEAR},Z={[Q_]:n.NEVER,[r2]:n.ALWAYS,[t2]:n.LESS,[x0]:n.LEQUAL,[e2]:n.EQUAL,[s2]:n.GEQUAL,[n2]:n.GREATER,[i2]:n.NOTEQUAL};function ot(L,E){if(E.type===yi&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===mn||E.magFilter===Zl||E.magFilter===fa||E.magFilter===Gi||E.minFilter===mn||E.minFilter===Zl||E.minFilter===fa||E.minFilter===Gi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,G[E.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,G[E.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,G[E.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,V[E.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,V[E.minFilter]),E.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,Z[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===An||E.minFilter!==fa&&E.minFilter!==Gi||E.type===yi&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){const H=t.get("EXT_texture_filter_anisotropic");n.texParameterf(L,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function pt(L,E){let H=!1;L.__webglInit===void 0&&(L.__webglInit=!0,E.addEventListener("dispose",b));const Q=E.source;let nt=d.get(Q);nt===void 0&&(nt={},d.set(Q,nt));const K=z(E);if(K!==L.__cacheKey){nt[K]===void 0&&(nt[K]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,H=!0),nt[K].usedTimes++;const Tt=nt[L.__cacheKey];Tt!==void 0&&(nt[L.__cacheKey].usedTimes--,Tt.usedTimes===0&&M(E)),L.__cacheKey=K,L.__webglTexture=nt[K].texture}return H}function q(L,E,H){let Q=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(Q=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(Q=n.TEXTURE_3D);const nt=pt(L,E),K=E.source;e.bindTexture(Q,L.__webglTexture,n.TEXTURE0+H);const Tt=i.get(K);if(K.version!==Tt.__version||nt===!0){e.activeTexture(n.TEXTURE0+H);const ht=Kt.getPrimaries(Kt.workingColorSpace),mt=E.colorSpace===ps?null:Kt.getPrimaries(E.colorSpace),$t=E.colorSpace===ps||ht===mt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,$t);let st=_(E.image,!1,s.maxTextureSize);st=me(E,st);const _t=r.convert(E.format,E.colorSpace),It=r.convert(E.type);let Dt=x(E.internalFormat,_t,It,E.colorSpace,E.isVideoTexture);ot(Q,E);let vt;const qt=E.mipmaps,Ot=E.isVideoTexture!==!0,ue=Tt.__version===void 0||nt===!0,k=K.dataReady,lt=R(E,st);if(E.isDepthTexture)Dt=v(E.format===Hr,E.type),ue&&(Ot?e.texStorage2D(n.TEXTURE_2D,1,Dt,st.width,st.height):e.texImage2D(n.TEXTURE_2D,0,Dt,st.width,st.height,0,_t,It,null));else if(E.isDataTexture)if(qt.length>0){Ot&&ue&&e.texStorage2D(n.TEXTURE_2D,lt,Dt,qt[0].width,qt[0].height);for(let $=0,tt=qt.length;$<tt;$++)vt=qt[$],Ot?k&&e.texSubImage2D(n.TEXTURE_2D,$,0,0,vt.width,vt.height,_t,It,vt.data):e.texImage2D(n.TEXTURE_2D,$,Dt,vt.width,vt.height,0,_t,It,vt.data);E.generateMipmaps=!1}else Ot?(ue&&e.texStorage2D(n.TEXTURE_2D,lt,Dt,st.width,st.height),k&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,st.width,st.height,_t,It,st.data)):e.texImage2D(n.TEXTURE_2D,0,Dt,st.width,st.height,0,_t,It,st.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Ot&&ue&&e.texStorage3D(n.TEXTURE_2D_ARRAY,lt,Dt,qt[0].width,qt[0].height,st.depth);for(let $=0,tt=qt.length;$<tt;$++)if(vt=qt[$],E.format!==Hn)if(_t!==null)if(Ot){if(k)if(E.layerUpdates.size>0){const ft=jf(vt.width,vt.height,E.format,E.type);for(const ut of E.layerUpdates){const kt=vt.data.subarray(ut*ft/vt.data.BYTES_PER_ELEMENT,(ut+1)*ft/vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,ut,vt.width,vt.height,1,_t,kt)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,0,vt.width,vt.height,st.depth,_t,vt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,$,Dt,vt.width,vt.height,st.depth,0,vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ot?k&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,0,vt.width,vt.height,st.depth,_t,It,vt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,$,Dt,vt.width,vt.height,st.depth,0,_t,It,vt.data)}else{Ot&&ue&&e.texStorage2D(n.TEXTURE_2D,lt,Dt,qt[0].width,qt[0].height);for(let $=0,tt=qt.length;$<tt;$++)vt=qt[$],E.format!==Hn?_t!==null?Ot?k&&e.compressedTexSubImage2D(n.TEXTURE_2D,$,0,0,vt.width,vt.height,_t,vt.data):e.compressedTexImage2D(n.TEXTURE_2D,$,Dt,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ot?k&&e.texSubImage2D(n.TEXTURE_2D,$,0,0,vt.width,vt.height,_t,It,vt.data):e.texImage2D(n.TEXTURE_2D,$,Dt,vt.width,vt.height,0,_t,It,vt.data)}else if(E.isDataArrayTexture)if(Ot){if(ue&&e.texStorage3D(n.TEXTURE_2D_ARRAY,lt,Dt,st.width,st.height,st.depth),k)if(E.layerUpdates.size>0){const $=jf(st.width,st.height,E.format,E.type);for(const tt of E.layerUpdates){const ft=st.data.subarray(tt*$/st.data.BYTES_PER_ELEMENT,(tt+1)*$/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,tt,st.width,st.height,1,_t,It,ft)}E.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,_t,It,st.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Dt,st.width,st.height,st.depth,0,_t,It,st.data);else if(E.isData3DTexture)Ot?(ue&&e.texStorage3D(n.TEXTURE_3D,lt,Dt,st.width,st.height,st.depth),k&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,_t,It,st.data)):e.texImage3D(n.TEXTURE_3D,0,Dt,st.width,st.height,st.depth,0,_t,It,st.data);else if(E.isFramebufferTexture){if(ue)if(Ot)e.texStorage2D(n.TEXTURE_2D,lt,Dt,st.width,st.height);else{let $=st.width,tt=st.height;for(let ft=0;ft<lt;ft++)e.texImage2D(n.TEXTURE_2D,ft,Dt,$,tt,0,_t,It,null),$>>=1,tt>>=1}}else if(qt.length>0){if(Ot&&ue){const $=Rt(qt[0]);e.texStorage2D(n.TEXTURE_2D,lt,Dt,$.width,$.height)}for(let $=0,tt=qt.length;$<tt;$++)vt=qt[$],Ot?k&&e.texSubImage2D(n.TEXTURE_2D,$,0,0,_t,It,vt):e.texImage2D(n.TEXTURE_2D,$,Dt,_t,It,vt);E.generateMipmaps=!1}else if(Ot){if(ue){const $=Rt(st);e.texStorage2D(n.TEXTURE_2D,lt,Dt,$.width,$.height)}k&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,_t,It,st)}else e.texImage2D(n.TEXTURE_2D,0,Dt,_t,It,st);m(E)&&p(Q),Tt.__version=K.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function J(L,E,H){if(E.image.length!==6)return;const Q=pt(L,E),nt=E.source;e.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+H);const K=i.get(nt);if(nt.version!==K.__version||Q===!0){e.activeTexture(n.TEXTURE0+H);const Tt=Kt.getPrimaries(Kt.workingColorSpace),ht=E.colorSpace===ps?null:Kt.getPrimaries(E.colorSpace),mt=E.colorSpace===ps||Tt===ht?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);const $t=E.isCompressedTexture||E.image[0].isCompressedTexture,st=E.image[0]&&E.image[0].isDataTexture,_t=[];for(let tt=0;tt<6;tt++)!$t&&!st?_t[tt]=_(E.image[tt],!0,s.maxCubemapSize):_t[tt]=st?E.image[tt].image:E.image[tt],_t[tt]=me(E,_t[tt]);const It=_t[0],Dt=r.convert(E.format,E.colorSpace),vt=r.convert(E.type),qt=x(E.internalFormat,Dt,vt,E.colorSpace),Ot=E.isVideoTexture!==!0,ue=K.__version===void 0||Q===!0,k=nt.dataReady;let lt=R(E,It);ot(n.TEXTURE_CUBE_MAP,E);let $;if($t){Ot&&ue&&e.texStorage2D(n.TEXTURE_CUBE_MAP,lt,qt,It.width,It.height);for(let tt=0;tt<6;tt++){$=_t[tt].mipmaps;for(let ft=0;ft<$.length;ft++){const ut=$[ft];E.format!==Hn?Dt!==null?Ot?k&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,ft,0,0,ut.width,ut.height,Dt,ut.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,ft,qt,ut.width,ut.height,0,ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ot?k&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,ft,0,0,ut.width,ut.height,Dt,vt,ut.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,ft,qt,ut.width,ut.height,0,Dt,vt,ut.data)}}}else{if($=E.mipmaps,Ot&&ue){$.length>0&&lt++;const tt=Rt(_t[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,lt,qt,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(st){Ot?k&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,_t[tt].width,_t[tt].height,Dt,vt,_t[tt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,qt,_t[tt].width,_t[tt].height,0,Dt,vt,_t[tt].data);for(let ft=0;ft<$.length;ft++){const kt=$[ft].image[tt].image;Ot?k&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,ft+1,0,0,kt.width,kt.height,Dt,vt,kt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,ft+1,qt,kt.width,kt.height,0,Dt,vt,kt.data)}}else{Ot?k&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Dt,vt,_t[tt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,qt,Dt,vt,_t[tt]);for(let ft=0;ft<$.length;ft++){const ut=$[ft];Ot?k&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,ft+1,0,0,Dt,vt,ut.image[tt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,ft+1,qt,Dt,vt,ut.image[tt])}}}m(E)&&p(n.TEXTURE_CUBE_MAP),K.__version=nt.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function it(L,E,H,Q,nt,K){const Tt=r.convert(H.format,H.colorSpace),ht=r.convert(H.type),mt=x(H.internalFormat,Tt,ht,H.colorSpace),$t=i.get(E),st=i.get(H);if(st.__renderTarget=E,!$t.__hasExternalTextures){const _t=Math.max(1,E.width>>K),It=Math.max(1,E.height>>K);nt===n.TEXTURE_3D||nt===n.TEXTURE_2D_ARRAY?e.texImage3D(nt,K,mt,_t,It,E.depth,0,Tt,ht,null):e.texImage2D(nt,K,mt,_t,It,0,Tt,ht,null)}e.bindFramebuffer(n.FRAMEBUFFER,L),Xt(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Q,nt,st.__webglTexture,0,Wt(E)):(nt===n.TEXTURE_2D||nt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Q,nt,st.__webglTexture,K),e.bindFramebuffer(n.FRAMEBUFFER,null)}function et(L,E,H){if(n.bindRenderbuffer(n.RENDERBUFFER,L),E.depthBuffer){const Q=E.depthTexture,nt=Q&&Q.isDepthTexture?Q.type:null,K=v(E.stencilBuffer,nt),Tt=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ht=Wt(E);Xt(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ht,K,E.width,E.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,ht,K,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,K,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Tt,n.RENDERBUFFER,L)}else{const Q=E.textures;for(let nt=0;nt<Q.length;nt++){const K=Q[nt],Tt=r.convert(K.format,K.colorSpace),ht=r.convert(K.type),mt=x(K.internalFormat,Tt,ht,K.colorSpace),$t=Wt(E);H&&Xt(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,$t,mt,E.width,E.height):Xt(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,$t,mt,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,mt,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ct(L,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,L),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Q=i.get(E.depthTexture);Q.__renderTarget=E,(!Q.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),j(E.depthTexture,0);const nt=Q.__webglTexture,K=Wt(E);if(E.depthTexture.format===Ir)Xt(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,nt,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,nt,0);else if(E.depthTexture.format===Hr)Xt(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,nt,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function wt(L){const E=i.get(L),H=L.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==L.depthTexture){const Q=L.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),Q){const nt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,Q.removeEventListener("dispose",nt)};Q.addEventListener("dispose",nt),E.__depthDisposeCallback=nt}E.__boundDepthTexture=Q}if(L.depthTexture&&!E.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");ct(E.__webglFramebuffer,L)}else if(H){E.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[Q]),E.__webglDepthbuffer[Q]===void 0)E.__webglDepthbuffer[Q]=n.createRenderbuffer(),et(E.__webglDepthbuffer[Q],L,!1);else{const nt=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=E.__webglDepthbuffer[Q];n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,K)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),et(E.__webglDepthbuffer,L,!1);else{const Q=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,nt=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,nt),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,nt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ut(L,E,H){const Q=i.get(L);E!==void 0&&it(Q.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&wt(L)}function pe(L){const E=L.texture,H=i.get(L),Q=i.get(E);L.addEventListener("dispose",w);const nt=L.textures,K=L.isWebGLCubeRenderTarget===!0,Tt=nt.length>1;if(Tt||(Q.__webglTexture===void 0&&(Q.__webglTexture=n.createTexture()),Q.__version=E.version,o.memory.textures++),K){H.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(E.mipmaps&&E.mipmaps.length>0){H.__webglFramebuffer[ht]=[];for(let mt=0;mt<E.mipmaps.length;mt++)H.__webglFramebuffer[ht][mt]=n.createFramebuffer()}else H.__webglFramebuffer[ht]=n.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){H.__webglFramebuffer=[];for(let ht=0;ht<E.mipmaps.length;ht++)H.__webglFramebuffer[ht]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(Tt)for(let ht=0,mt=nt.length;ht<mt;ht++){const $t=i.get(nt[ht]);$t.__webglTexture===void 0&&($t.__webglTexture=n.createTexture(),o.memory.textures++)}if(L.samples>0&&Xt(L)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ht=0;ht<nt.length;ht++){const mt=nt[ht];H.__webglColorRenderbuffer[ht]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[ht]);const $t=r.convert(mt.format,mt.colorSpace),st=r.convert(mt.type),_t=x(mt.internalFormat,$t,st,mt.colorSpace,L.isXRRenderTarget===!0),It=Wt(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,It,_t,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,H.__webglColorRenderbuffer[ht])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),et(H.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(K){e.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture),ot(n.TEXTURE_CUBE_MAP,E);for(let ht=0;ht<6;ht++)if(E.mipmaps&&E.mipmaps.length>0)for(let mt=0;mt<E.mipmaps.length;mt++)it(H.__webglFramebuffer[ht][mt],L,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,mt);else it(H.__webglFramebuffer[ht],L,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);m(E)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Tt){for(let ht=0,mt=nt.length;ht<mt;ht++){const $t=nt[ht],st=i.get($t);e.bindTexture(n.TEXTURE_2D,st.__webglTexture),ot(n.TEXTURE_2D,$t),it(H.__webglFramebuffer,L,$t,n.COLOR_ATTACHMENT0+ht,n.TEXTURE_2D,0),m($t)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let ht=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ht=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ht,Q.__webglTexture),ot(ht,E),E.mipmaps&&E.mipmaps.length>0)for(let mt=0;mt<E.mipmaps.length;mt++)it(H.__webglFramebuffer[mt],L,E,n.COLOR_ATTACHMENT0,ht,mt);else it(H.__webglFramebuffer,L,E,n.COLOR_ATTACHMENT0,ht,0);m(E)&&p(ht),e.unbindTexture()}L.depthBuffer&&wt(L)}function jt(L){const E=L.textures;for(let H=0,Q=E.length;H<Q;H++){const nt=E[H];if(m(nt)){const K=S(L),Tt=i.get(nt).__webglTexture;e.bindTexture(K,Tt),p(K),e.unbindTexture()}}}const Le=[],O=[];function Un(L){if(L.samples>0){if(Xt(L)===!1){const E=L.textures,H=L.width,Q=L.height;let nt=n.COLOR_BUFFER_BIT;const K=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Tt=i.get(L),ht=E.length>1;if(ht)for(let mt=0;mt<E.length;mt++)e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let mt=0;mt<E.length;mt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(nt|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(nt|=n.STENCIL_BUFFER_BIT)),ht){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Tt.__webglColorRenderbuffer[mt]);const $t=i.get(E[mt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,$t,0)}n.blitFramebuffer(0,0,H,Q,0,0,H,Q,nt,n.NEAREST),l===!0&&(Le.length=0,O.length=0,Le.push(n.COLOR_ATTACHMENT0+mt),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Le.push(K),O.push(K),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,O)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Le))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ht)for(let mt=0;mt<E.length;mt++){e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.RENDERBUFFER,Tt.__webglColorRenderbuffer[mt]);const $t=i.get(E[mt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.TEXTURE_2D,$t,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){const E=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function Wt(L){return Math.min(s.maxSamples,L.samples)}function Xt(L){const E=i.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Lt(L){const E=o.render.frame;h.get(L)!==E&&(h.set(L,E),L.update())}function me(L,E){const H=L.colorSpace,Q=L.format,nt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||H!==ro&&H!==ps&&(Kt.getTransfer(H)===ae?(Q!==Hn||nt!==Mi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),E}function Rt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=I,this.setTexture2D=j,this.setTexture2DArray=X,this.setTexture3D=D,this.setTextureCube=A,this.rebindTextures=Ut,this.setupRenderTarget=pe,this.updateRenderTargetMipmap=jt,this.updateMultisampleRenderTarget=Un,this.setupDepthRenderbuffer=wt,this.setupFrameBufferTexture=it,this.useMultisampledRTT=Xt}function wS(n,t){function e(i,s=ps){let r;const o=Kt.getTransfer(s);if(i===Mi)return n.UNSIGNED_BYTE;if(i===Fu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Uu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===d0)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===h0)return n.BYTE;if(i===u0)return n.SHORT;if(i===Yo)return n.UNSIGNED_SHORT;if(i===Du)return n.INT;if(i===Ys)return n.UNSIGNED_INT;if(i===yi)return n.FLOAT;if(i===so)return n.HALF_FLOAT;if(i===f0)return n.ALPHA;if(i===p0)return n.RGB;if(i===Hn)return n.RGBA;if(i===m0)return n.LUMINANCE;if(i===g0)return n.LUMINANCE_ALPHA;if(i===Ir)return n.DEPTH_COMPONENT;if(i===Hr)return n.DEPTH_STENCIL;if(i===_0)return n.RED;if(i===ku)return n.RED_INTEGER;if(i===v0)return n.RG;if(i===Nu)return n.RG_INTEGER;if(i===Bu)return n.RGBA_INTEGER;if(i===tl||i===el||i===nl||i===il)if(o===ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===tl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===el)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===nl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===il)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===tl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===el)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===nl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===il)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Th||i===Ah||i===Ch||i===Ph)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Th)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ah)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ch)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ph)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Rh||i===Lh||i===Ih)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Rh||i===Lh)return o===ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ih)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Dh||i===Fh||i===Uh||i===kh||i===Nh||i===Bh||i===Oh||i===zh||i===Gh||i===Vh||i===Hh||i===Wh||i===Xh||i===qh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Dh)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Fh)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Uh)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===kh)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Nh)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Bh)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Oh)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===zh)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Gh)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Vh)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Hh)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Wh)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Xh)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===qh)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===sl||i===Yh||i===jh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===sl)return o===ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Yh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===jh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===y0||i===$h||i===Kh||i===Zh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===sl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===$h)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Kh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Zh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Vr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}class TS extends wn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Wn extends un{constructor(){super(),this.isGroup=!0,this.type="Group"}}const AS={type:"move"};class Ec{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Wn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Wn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Wn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,i),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(AS)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Wn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const CS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,PS=`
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

}`;class RS{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const s=new $e,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new ye({vertexShader:CS,fragmentShader:PS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ee(new Ss(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class LS extends oo{constructor(t,e){super();const i=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null;const _=new RS,m=e.getContextAttributes();let p=null,S=null;const x=[],v=[],R=new Vt;let b=null;const w=new wn;w.viewport=new De;const P=new wn;P.viewport=new De;const M=[w,P],y=new TS;let C=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let J=x[q];return J===void 0&&(J=new Ec,x[q]=J),J.getTargetRaySpace()},this.getControllerGrip=function(q){let J=x[q];return J===void 0&&(J=new Ec,x[q]=J),J.getGripSpace()},this.getHand=function(q){let J=x[q];return J===void 0&&(J=new Ec,x[q]=J),J.getHandSpace()};function F(q){const J=v.indexOf(q.inputSource);if(J===-1)return;const it=x[J];it!==void 0&&(it.update(q.inputSource,q.frame,c||o),it.dispatchEvent({type:q.type,data:q.inputSource}))}function z(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",j);for(let q=0;q<x.length;q++){const J=v[q];J!==null&&(v[q]=null,x[q].disconnect(J))}C=null,I=null,_.reset(),t.setRenderTarget(p),f=null,d=null,u=null,s=null,S=null,pt.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",z),s.addEventListener("inputsourceschange",j),m.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(R),s.renderState.layers===void 0){const J={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,J),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new xs(f.framebufferWidth,f.framebufferHeight,{format:Hn,type:Mi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let J=null,it=null,et=null;m.depth&&(et=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,J=m.stencil?Hr:Ir,it=m.stencil?Vr:Ys);const ct={colorFormat:e.RGBA8,depthFormat:et,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(ct),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),S=new xs(d.textureWidth,d.textureHeight,{format:Hn,type:Mi,depthTexture:new D0(d.textureWidth,d.textureHeight,it,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),pt.setContext(s),pt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function j(q){for(let J=0;J<q.removed.length;J++){const it=q.removed[J],et=v.indexOf(it);et>=0&&(v[et]=null,x[et].disconnect(it))}for(let J=0;J<q.added.length;J++){const it=q.added[J];let et=v.indexOf(it);if(et===-1){for(let wt=0;wt<x.length;wt++)if(wt>=v.length){v.push(it),et=wt;break}else if(v[wt]===null){v[wt]=it,et=wt;break}if(et===-1)break}const ct=x[et];ct&&ct.connect(it)}}const X=new U,D=new U;function A(q,J,it){X.setFromMatrixPosition(J.matrixWorld),D.setFromMatrixPosition(it.matrixWorld);const et=X.distanceTo(D),ct=J.projectionMatrix.elements,wt=it.projectionMatrix.elements,Ut=ct[14]/(ct[10]-1),pe=ct[14]/(ct[10]+1),jt=(ct[9]+1)/ct[5],Le=(ct[9]-1)/ct[5],O=(ct[8]-1)/ct[0],Un=(wt[8]+1)/wt[0],Wt=Ut*O,Xt=Ut*Un,Lt=et/(-O+Un),me=Lt*-O;if(J.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(me),q.translateZ(Lt),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),ct[10]===-1)q.projectionMatrix.copy(J.projectionMatrix),q.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{const Rt=Ut+Lt,L=pe+Lt,E=Wt-me,H=Xt+(et-me),Q=jt*pe/L*Rt,nt=Le*pe/L*Rt;q.projectionMatrix.makePerspective(E,H,Q,nt,Rt,L),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function G(q,J){J===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(J.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let J=q.near,it=q.far;_.texture!==null&&(_.depthNear>0&&(J=_.depthNear),_.depthFar>0&&(it=_.depthFar)),y.near=P.near=w.near=J,y.far=P.far=w.far=it,(C!==y.near||I!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),C=y.near,I=y.far),w.layers.mask=q.layers.mask|2,P.layers.mask=q.layers.mask|4,y.layers.mask=w.layers.mask|P.layers.mask;const et=q.parent,ct=y.cameras;G(y,et);for(let wt=0;wt<ct.length;wt++)G(ct[wt],et);ct.length===2?A(y,w,P):y.projectionMatrix.copy(w.projectionMatrix),V(q,y,et)};function V(q,J,it){it===null?q.matrix.copy(J.matrixWorld):(q.matrix.copy(it.matrixWorld),q.matrix.invert(),q.matrix.multiply(J.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(J.projectionMatrix),q.projectionMatrixInverse.copy(J.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=jo*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(y)};let Z=null;function ot(q,J){if(h=J.getViewerPose(c||o),g=J,h!==null){const it=h.views;f!==null&&(t.setRenderTargetFramebuffer(S,f.framebuffer),t.setRenderTarget(S));let et=!1;it.length!==y.cameras.length&&(y.cameras.length=0,et=!0);for(let wt=0;wt<it.length;wt++){const Ut=it[wt];let pe=null;if(f!==null)pe=f.getViewport(Ut);else{const Le=u.getViewSubImage(d,Ut);pe=Le.viewport,wt===0&&(t.setRenderTargetTextures(S,Le.colorTexture,d.ignoreDepthValues?void 0:Le.depthStencilTexture),t.setRenderTarget(S))}let jt=M[wt];jt===void 0&&(jt=new wn,jt.layers.enable(wt),jt.viewport=new De,M[wt]=jt),jt.matrix.fromArray(Ut.transform.matrix),jt.matrix.decompose(jt.position,jt.quaternion,jt.scale),jt.projectionMatrix.fromArray(Ut.projectionMatrix),jt.projectionMatrixInverse.copy(jt.projectionMatrix).invert(),jt.viewport.set(pe.x,pe.y,pe.width,pe.height),wt===0&&(y.matrix.copy(jt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),et===!0&&y.cameras.push(jt)}const ct=s.enabledFeatures;if(ct&&ct.includes("depth-sensing")){const wt=u.getDepthInformation(it[0]);wt&&wt.isValid&&wt.texture&&_.init(t,wt,s.renderState)}}for(let it=0;it<x.length;it++){const et=v[it],ct=x[it];et!==null&&ct!==void 0&&ct.update(et,J,c||o)}Z&&Z(q,J),J.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:J}),g=null}const pt=new L0;pt.setAnimationLoop(ot),this.setAnimationLoop=function(q){Z=q},this.dispose=function(){}}}const Ls=new qi,IS=new fe;function DS(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,A0(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,S,x,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,S,x):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===_n&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===_n&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const S=t.get(p),x=S.envMap,v=S.envMapRotation;x&&(m.envMap.value=x,Ls.copy(v),Ls.x*=-1,Ls.y*=-1,Ls.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Ls.y*=-1,Ls.z*=-1),m.envMapRotation.value.setFromMatrix4(IS.makeRotationFromEuler(Ls)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,S,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=x*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,S){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===_n&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const S=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function FS(n,t,e,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,x){const v=x.program;i.uniformBlockBinding(S,v)}function c(S,x){let v=s[S.id];v===void 0&&(g(S),v=h(S),s[S.id]=v,S.addEventListener("dispose",m));const R=x.program;i.updateUBOMapping(S,R);const b=t.render.frame;r[S.id]!==b&&(d(S),r[S.id]=b)}function h(S){const x=u();S.__bindingPointIndex=x;const v=n.createBuffer(),R=S.__size,b=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,R,b),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,v),v}function u(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){const x=s[S.id],v=S.uniforms,R=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let b=0,w=v.length;b<w;b++){const P=Array.isArray(v[b])?v[b]:[v[b]];for(let M=0,y=P.length;M<y;M++){const C=P[M];if(f(C,b,M,R)===!0){const I=C.__offset,F=Array.isArray(C.value)?C.value:[C.value];let z=0;for(let j=0;j<F.length;j++){const X=F[j],D=_(X);typeof X=="number"||typeof X=="boolean"?(C.__data[0]=X,n.bufferSubData(n.UNIFORM_BUFFER,I+z,C.__data)):X.isMatrix3?(C.__data[0]=X.elements[0],C.__data[1]=X.elements[1],C.__data[2]=X.elements[2],C.__data[3]=0,C.__data[4]=X.elements[3],C.__data[5]=X.elements[4],C.__data[6]=X.elements[5],C.__data[7]=0,C.__data[8]=X.elements[6],C.__data[9]=X.elements[7],C.__data[10]=X.elements[8],C.__data[11]=0):(X.toArray(C.__data,z),z+=D.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,I,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(S,x,v,R){const b=S.value,w=x+"_"+v;if(R[w]===void 0)return typeof b=="number"||typeof b=="boolean"?R[w]=b:R[w]=b.clone(),!0;{const P=R[w];if(typeof b=="number"||typeof b=="boolean"){if(P!==b)return R[w]=b,!0}else if(P.equals(b)===!1)return P.copy(b),!0}return!1}function g(S){const x=S.uniforms;let v=0;const R=16;for(let w=0,P=x.length;w<P;w++){const M=Array.isArray(x[w])?x[w]:[x[w]];for(let y=0,C=M.length;y<C;y++){const I=M[y],F=Array.isArray(I.value)?I.value:[I.value];for(let z=0,j=F.length;z<j;z++){const X=F[z],D=_(X),A=v%R,G=A%D.boundary,V=A+G;v+=G,V!==0&&R-V<D.storage&&(v+=R-V),I.__data=new Float32Array(D.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=v,v+=D.storage}}}const b=v%R;return b>0&&(v+=R-b),S.__size=v,S.__cache={},this}function _(S){const x={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(x.boundary=4,x.storage=4):S.isVector2?(x.boundary=8,x.storage=8):S.isVector3||S.isColor?(x.boundary=16,x.storage=12):S.isVector4?(x.boundary=16,x.storage=16):S.isMatrix3?(x.boundary=48,x.storage=48):S.isMatrix4?(x.boundary=64,x.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),x}function m(S){const x=S.target;x.removeEventListener("dispose",m);const v=o.indexOf(x.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(const S in s)n.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}class US{constructor(t={}){const{canvas:e=b2(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const S=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=cn,this.toneMapping=Hi,this.toneMappingExposure=1;const v=this;let R=!1,b=0,w=0,P=null,M=-1,y=null;const C=new De,I=new De;let F=null;const z=new Zt(0);let j=0,X=e.width,D=e.height,A=1,G=null,V=null;const Z=new De(0,0,X,D),ot=new De(0,0,X,D);let pt=!1;const q=new R0;let J=!1,it=!1;const et=new fe,ct=new fe,wt=new U,Ut=new De,pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let jt=!1;function Le(){return P===null?A:1}let O=i;function Un(T,N){return e.getContext(T,N)}try{const T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Iu}`),e.addEventListener("webglcontextlost",tt,!1),e.addEventListener("webglcontextrestored",ft,!1),e.addEventListener("webglcontextcreationerror",ut,!1),O===null){const N="webgl2";if(O=Un(N,T),O===null)throw Un(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Wt,Xt,Lt,me,Rt,L,E,H,Q,nt,K,Tt,ht,mt,$t,st,_t,It,Dt,vt,qt,Ot,ue,k;function lt(){Wt=new zx(O),Wt.init(),Ot=new wS(O,Wt),Xt=new Fx(O,Wt,t,Ot),Lt=new MS(O,Wt),Xt.reverseDepthBuffer&&d&&Lt.buffers.depth.setReversed(!0),me=new Hx(O),Rt=new aS,L=new ES(O,Wt,Lt,Rt,Xt,Ot,me),E=new kx(v),H=new Ox(v),Q=new K2(O),ue=new Ix(O,Q),nt=new Gx(O,Q,me,ue),K=new Xx(O,nt,Q,me),Dt=new Wx(O,Xt,L),st=new Ux(Rt),Tt=new oS(v,E,H,Wt,Xt,ue,st),ht=new DS(v,Rt),mt=new cS,$t=new mS(Wt),It=new Lx(v,E,H,Lt,K,f,l),_t=new xS(v,K,Xt),k=new FS(O,me,Xt,Lt),vt=new Dx(O,Wt,me),qt=new Vx(O,Wt,me),me.programs=Tt.programs,v.capabilities=Xt,v.extensions=Wt,v.properties=Rt,v.renderLists=mt,v.shadowMap=_t,v.state=Lt,v.info=me}lt();const $=new LS(v,O);this.xr=$,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const T=Wt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=Wt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return A},this.setPixelRatio=function(T){T!==void 0&&(A=T,this.setSize(X,D,!1))},this.getSize=function(T){return T.set(X,D)},this.setSize=function(T,N,W=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=T,D=N,e.width=Math.floor(T*A),e.height=Math.floor(N*A),W===!0&&(e.style.width=T+"px",e.style.height=N+"px"),this.setViewport(0,0,T,N)},this.getDrawingBufferSize=function(T){return T.set(X*A,D*A).floor()},this.setDrawingBufferSize=function(T,N,W){X=T,D=N,A=W,e.width=Math.floor(T*W),e.height=Math.floor(N*W),this.setViewport(0,0,T,N)},this.getCurrentViewport=function(T){return T.copy(C)},this.getViewport=function(T){return T.copy(Z)},this.setViewport=function(T,N,W,Y){T.isVector4?Z.set(T.x,T.y,T.z,T.w):Z.set(T,N,W,Y),Lt.viewport(C.copy(Z).multiplyScalar(A).round())},this.getScissor=function(T){return T.copy(ot)},this.setScissor=function(T,N,W,Y){T.isVector4?ot.set(T.x,T.y,T.z,T.w):ot.set(T,N,W,Y),Lt.scissor(I.copy(ot).multiplyScalar(A).round())},this.getScissorTest=function(){return pt},this.setScissorTest=function(T){Lt.setScissorTest(pt=T)},this.setOpaqueSort=function(T){G=T},this.setTransparentSort=function(T){V=T},this.getClearColor=function(T){return T.copy(It.getClearColor())},this.setClearColor=function(){It.setClearColor.apply(It,arguments)},this.getClearAlpha=function(){return It.getClearAlpha()},this.setClearAlpha=function(){It.setClearAlpha.apply(It,arguments)},this.clear=function(T=!0,N=!0,W=!0){let Y=0;if(T){let B=!1;if(P!==null){const rt=P.texture.format;B=rt===Bu||rt===Nu||rt===ku}if(B){const rt=P.texture.type,dt=rt===Mi||rt===Ys||rt===Yo||rt===Vr||rt===Fu||rt===Uu,yt=It.getClearColor(),xt=It.getClearAlpha(),Ft=yt.r,Nt=yt.g,St=yt.b;dt?(g[0]=Ft,g[1]=Nt,g[2]=St,g[3]=xt,O.clearBufferuiv(O.COLOR,0,g)):(_[0]=Ft,_[1]=Nt,_[2]=St,_[3]=xt,O.clearBufferiv(O.COLOR,0,_))}else Y|=O.COLOR_BUFFER_BIT}N&&(Y|=O.DEPTH_BUFFER_BIT),W&&(Y|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",tt,!1),e.removeEventListener("webglcontextrestored",ft,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),mt.dispose(),$t.dispose(),Rt.dispose(),E.dispose(),H.dispose(),K.dispose(),ue.dispose(),k.dispose(),Tt.dispose(),$.dispose(),$.removeEventListener("sessionstart",Hd),$.removeEventListener("sessionend",Wd),ws.stop()};function tt(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function ft(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const T=me.autoReset,N=_t.enabled,W=_t.autoUpdate,Y=_t.needsUpdate,B=_t.type;lt(),me.autoReset=T,_t.enabled=N,_t.autoUpdate=W,_t.needsUpdate=Y,_t.type=B}function ut(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function kt(T){const N=T.target;N.removeEventListener("dispose",kt),Ce(N)}function Ce(T){Ze(T),Rt.remove(T)}function Ze(T){const N=Rt.get(T).programs;N!==void 0&&(N.forEach(function(W){Tt.releaseProgram(W)}),T.isShaderMaterial&&Tt.releaseShaderCache(T))}this.renderBufferDirect=function(T,N,W,Y,B,rt){N===null&&(N=pe);const dt=B.isMesh&&B.matrixWorld.determinant()<0,yt=m_(T,N,W,Y,B);Lt.setMaterial(Y,dt);let xt=W.index,Ft=1;if(Y.wireframe===!0){if(xt=nt.getWireframeAttribute(W),xt===void 0)return;Ft=2}const Nt=W.drawRange,St=W.attributes.position;let Qt=Nt.start*Ft,de=(Nt.start+Nt.count)*Ft;rt!==null&&(Qt=Math.max(Qt,rt.start*Ft),de=Math.min(de,(rt.start+rt.count)*Ft)),xt!==null?(Qt=Math.max(Qt,0),de=Math.min(de,xt.count)):St!=null&&(Qt=Math.max(Qt,0),de=Math.min(de,St.count));const ge=de-Qt;if(ge<0||ge===1/0)return;ue.setup(B,Y,yt,W,xt);let dn,ne=vt;if(xt!==null&&(dn=Q.get(xt),ne=qt,ne.setIndex(dn)),B.isMesh)Y.wireframe===!0?(Lt.setLineWidth(Y.wireframeLinewidth*Le()),ne.setMode(O.LINES)):ne.setMode(O.TRIANGLES);else if(B.isLine){let At=Y.linewidth;At===void 0&&(At=1),Lt.setLineWidth(At*Le()),B.isLineSegments?ne.setMode(O.LINES):B.isLineLoop?ne.setMode(O.LINE_LOOP):ne.setMode(O.LINE_STRIP)}else B.isPoints?ne.setMode(O.POINTS):B.isSprite&&ne.setMode(O.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)ne.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Wt.get("WEBGL_multi_draw"))ne.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const At=B._multiDrawStarts,Ri=B._multiDrawCounts,ie=B._multiDrawCount,Kn=xt?Q.get(xt).bytesPerElement:1,ir=Rt.get(Y).currentProgram.getUniforms();for(let yn=0;yn<ie;yn++)ir.setValue(O,"_gl_DrawID",yn),ne.render(At[yn]/Kn,Ri[yn])}else if(B.isInstancedMesh)ne.renderInstances(Qt,ge,B.count);else if(W.isInstancedBufferGeometry){const At=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Ri=Math.min(W.instanceCount,At);ne.renderInstances(Qt,ge,Ri)}else ne.render(Qt,ge)};function oe(T,N,W){T.transparent===!0&&T.side===pn&&T.forceSinglePass===!1?(T.side=_n,T.needsUpdate=!0,da(T,N,W),T.side=Xi,T.needsUpdate=!0,da(T,N,W),T.side=pn):da(T,N,W)}this.compile=function(T,N,W=null){W===null&&(W=T),p=$t.get(W),p.init(N),x.push(p),W.traverseVisible(function(B){B.isLight&&B.layers.test(N.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),T!==W&&T.traverseVisible(function(B){B.isLight&&B.layers.test(N.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();const Y=new Set;return T.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const rt=B.material;if(rt)if(Array.isArray(rt))for(let dt=0;dt<rt.length;dt++){const yt=rt[dt];oe(yt,W,B),Y.add(yt)}else oe(rt,W,B),Y.add(rt)}),x.pop(),p=null,Y},this.compileAsync=function(T,N,W=null){const Y=this.compile(T,N,W);return new Promise(B=>{function rt(){if(Y.forEach(function(dt){Rt.get(dt).currentProgram.isReady()&&Y.delete(dt)}),Y.size===0){B(T);return}setTimeout(rt,10)}Wt.get("KHR_parallel_shader_compile")!==null?rt():setTimeout(rt,10)})};let $n=null;function Pi(T){$n&&$n(T)}function Hd(){ws.stop()}function Wd(){ws.start()}const ws=new L0;ws.setAnimationLoop(Pi),typeof self<"u"&&ws.setContext(self),this.setAnimationLoop=function(T){$n=T,$.setAnimationLoop(T),T===null?ws.stop():ws.start()},$.addEventListener("sessionstart",Hd),$.addEventListener("sessionend",Wd),this.render=function(T,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(N),N=$.getCamera()),T.isScene===!0&&T.onBeforeRender(v,T,N,P),p=$t.get(T,x.length),p.init(N),x.push(p),ct.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),q.setFromProjectionMatrix(ct),it=this.localClippingEnabled,J=st.init(this.clippingPlanes,it),m=mt.get(T,S.length),m.init(),S.push(m),$.enabled===!0&&$.isPresenting===!0){const rt=v.xr.getDepthSensingMesh();rt!==null&&Kl(rt,N,-1/0,v.sortObjects)}Kl(T,N,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(G,V),jt=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,jt&&It.addToRenderList(m,T),this.info.render.frame++,J===!0&&st.beginShadows();const W=p.state.shadowsArray;_t.render(W,T,N),J===!0&&st.endShadows(),this.info.autoReset===!0&&this.info.reset();const Y=m.opaque,B=m.transmissive;if(p.setupLights(),N.isArrayCamera){const rt=N.cameras;if(B.length>0)for(let dt=0,yt=rt.length;dt<yt;dt++){const xt=rt[dt];qd(Y,B,T,xt)}jt&&It.render(T);for(let dt=0,yt=rt.length;dt<yt;dt++){const xt=rt[dt];Xd(m,T,xt,xt.viewport)}}else B.length>0&&qd(Y,B,T,N),jt&&It.render(T),Xd(m,T,N);P!==null&&(L.updateMultisampleRenderTarget(P),L.updateRenderTargetMipmap(P)),T.isScene===!0&&T.onAfterRender(v,T,N),ue.resetDefaultState(),M=-1,y=null,x.pop(),x.length>0?(p=x[x.length-1],J===!0&&st.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function Kl(T,N,W,Y){if(T.visible===!1)return;if(T.layers.test(N.layers)){if(T.isGroup)W=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(N);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||q.intersectsSprite(T)){Y&&Ut.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ct);const dt=K.update(T),yt=T.material;yt.visible&&m.push(T,dt,yt,W,Ut.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||q.intersectsObject(T))){const dt=K.update(T),yt=T.material;if(Y&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ut.copy(T.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),Ut.copy(dt.boundingSphere.center)),Ut.applyMatrix4(T.matrixWorld).applyMatrix4(ct)),Array.isArray(yt)){const xt=dt.groups;for(let Ft=0,Nt=xt.length;Ft<Nt;Ft++){const St=xt[Ft],Qt=yt[St.materialIndex];Qt&&Qt.visible&&m.push(T,dt,Qt,W,Ut.z,St)}}else yt.visible&&m.push(T,dt,yt,W,Ut.z,null)}}const rt=T.children;for(let dt=0,yt=rt.length;dt<yt;dt++)Kl(rt[dt],N,W,Y)}function Xd(T,N,W,Y){const B=T.opaque,rt=T.transmissive,dt=T.transparent;p.setupLightsView(W),J===!0&&st.setGlobalState(v.clippingPlanes,W),Y&&Lt.viewport(C.copy(Y)),B.length>0&&ua(B,N,W),rt.length>0&&ua(rt,N,W),dt.length>0&&ua(dt,N,W),Lt.buffers.depth.setTest(!0),Lt.buffers.depth.setMask(!0),Lt.buffers.color.setMask(!0),Lt.setPolygonOffset(!1)}function qd(T,N,W,Y){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Y.id]===void 0&&(p.state.transmissionRenderTarget[Y.id]=new xs(1,1,{generateMipmaps:!0,type:Wt.has("EXT_color_buffer_half_float")||Wt.has("EXT_color_buffer_float")?so:Mi,minFilter:Gi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Kt.workingColorSpace}));const rt=p.state.transmissionRenderTarget[Y.id],dt=Y.viewport||C;rt.setSize(dt.z,dt.w);const yt=v.getRenderTarget();v.setRenderTarget(rt),v.getClearColor(z),j=v.getClearAlpha(),j<1&&v.setClearColor(16777215,.5),v.clear(),jt&&It.render(W);const xt=v.toneMapping;v.toneMapping=Hi;const Ft=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),p.setupLightsView(Y),J===!0&&st.setGlobalState(v.clippingPlanes,Y),ua(T,W,Y),L.updateMultisampleRenderTarget(rt),L.updateRenderTargetMipmap(rt),Wt.has("WEBGL_multisampled_render_to_texture")===!1){let Nt=!1;for(let St=0,Qt=N.length;St<Qt;St++){const de=N[St],ge=de.object,dn=de.geometry,ne=de.material,At=de.group;if(ne.side===pn&&ge.layers.test(Y.layers)){const Ri=ne.side;ne.side=_n,ne.needsUpdate=!0,Yd(ge,W,Y,dn,ne,At),ne.side=Ri,ne.needsUpdate=!0,Nt=!0}}Nt===!0&&(L.updateMultisampleRenderTarget(rt),L.updateRenderTargetMipmap(rt))}v.setRenderTarget(yt),v.setClearColor(z,j),Ft!==void 0&&(Y.viewport=Ft),v.toneMapping=xt}function ua(T,N,W){const Y=N.isScene===!0?N.overrideMaterial:null;for(let B=0,rt=T.length;B<rt;B++){const dt=T[B],yt=dt.object,xt=dt.geometry,Ft=Y===null?dt.material:Y,Nt=dt.group;yt.layers.test(W.layers)&&Yd(yt,N,W,xt,Ft,Nt)}}function Yd(T,N,W,Y,B,rt){T.onBeforeRender(v,N,W,Y,B,rt),T.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),B.onBeforeRender(v,N,W,Y,T,rt),B.transparent===!0&&B.side===pn&&B.forceSinglePass===!1?(B.side=_n,B.needsUpdate=!0,v.renderBufferDirect(W,N,Y,B,T,rt),B.side=Xi,B.needsUpdate=!0,v.renderBufferDirect(W,N,Y,B,T,rt),B.side=pn):v.renderBufferDirect(W,N,Y,B,T,rt),T.onAfterRender(v,N,W,Y,B,rt)}function da(T,N,W){N.isScene!==!0&&(N=pe);const Y=Rt.get(T),B=p.state.lights,rt=p.state.shadowsArray,dt=B.state.version,yt=Tt.getParameters(T,B.state,rt,N,W),xt=Tt.getProgramCacheKey(yt);let Ft=Y.programs;Y.environment=T.isMeshStandardMaterial?N.environment:null,Y.fog=N.fog,Y.envMap=(T.isMeshStandardMaterial?H:E).get(T.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&T.envMap===null?N.environmentRotation:T.envMapRotation,Ft===void 0&&(T.addEventListener("dispose",kt),Ft=new Map,Y.programs=Ft);let Nt=Ft.get(xt);if(Nt!==void 0){if(Y.currentProgram===Nt&&Y.lightsStateVersion===dt)return $d(T,yt),Nt}else yt.uniforms=Tt.getUniforms(T),T.onBeforeCompile(yt,v),Nt=Tt.acquireProgram(yt,xt),Ft.set(xt,Nt),Y.uniforms=yt.uniforms;const St=Y.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(St.clippingPlanes=st.uniform),$d(T,yt),Y.needsLights=__(T),Y.lightsStateVersion=dt,Y.needsLights&&(St.ambientLightColor.value=B.state.ambient,St.lightProbe.value=B.state.probe,St.directionalLights.value=B.state.directional,St.directionalLightShadows.value=B.state.directionalShadow,St.spotLights.value=B.state.spot,St.spotLightShadows.value=B.state.spotShadow,St.rectAreaLights.value=B.state.rectArea,St.ltc_1.value=B.state.rectAreaLTC1,St.ltc_2.value=B.state.rectAreaLTC2,St.pointLights.value=B.state.point,St.pointLightShadows.value=B.state.pointShadow,St.hemisphereLights.value=B.state.hemi,St.directionalShadowMap.value=B.state.directionalShadowMap,St.directionalShadowMatrix.value=B.state.directionalShadowMatrix,St.spotShadowMap.value=B.state.spotShadowMap,St.spotLightMatrix.value=B.state.spotLightMatrix,St.spotLightMap.value=B.state.spotLightMap,St.pointShadowMap.value=B.state.pointShadowMap,St.pointShadowMatrix.value=B.state.pointShadowMatrix),Y.currentProgram=Nt,Y.uniformsList=null,Nt}function jd(T){if(T.uniformsList===null){const N=T.currentProgram.getUniforms();T.uniformsList=rl.seqWithValue(N.seq,T.uniforms)}return T.uniformsList}function $d(T,N){const W=Rt.get(T);W.outputColorSpace=N.outputColorSpace,W.batching=N.batching,W.batchingColor=N.batchingColor,W.instancing=N.instancing,W.instancingColor=N.instancingColor,W.instancingMorph=N.instancingMorph,W.skinning=N.skinning,W.morphTargets=N.morphTargets,W.morphNormals=N.morphNormals,W.morphColors=N.morphColors,W.morphTargetsCount=N.morphTargetsCount,W.numClippingPlanes=N.numClippingPlanes,W.numIntersection=N.numClipIntersection,W.vertexAlphas=N.vertexAlphas,W.vertexTangents=N.vertexTangents,W.toneMapping=N.toneMapping}function m_(T,N,W,Y,B){N.isScene!==!0&&(N=pe),L.resetTextureUnits();const rt=N.fog,dt=Y.isMeshStandardMaterial?N.environment:null,yt=P===null?v.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:ro,xt=(Y.isMeshStandardMaterial?H:E).get(Y.envMap||dt),Ft=Y.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Nt=!!W.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),St=!!W.morphAttributes.position,Qt=!!W.morphAttributes.normal,de=!!W.morphAttributes.color;let ge=Hi;Y.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(ge=v.toneMapping);const dn=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ne=dn!==void 0?dn.length:0,At=Rt.get(Y),Ri=p.state.lights;if(J===!0&&(it===!0||T!==y)){const kn=T===y&&Y.id===M;st.setState(Y,T,kn)}let ie=!1;Y.version===At.__version?(At.needsLights&&At.lightsStateVersion!==Ri.state.version||At.outputColorSpace!==yt||B.isBatchedMesh&&At.batching===!1||!B.isBatchedMesh&&At.batching===!0||B.isBatchedMesh&&At.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&At.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&At.instancing===!1||!B.isInstancedMesh&&At.instancing===!0||B.isSkinnedMesh&&At.skinning===!1||!B.isSkinnedMesh&&At.skinning===!0||B.isInstancedMesh&&At.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&At.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&At.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&At.instancingMorph===!1&&B.morphTexture!==null||At.envMap!==xt||Y.fog===!0&&At.fog!==rt||At.numClippingPlanes!==void 0&&(At.numClippingPlanes!==st.numPlanes||At.numIntersection!==st.numIntersection)||At.vertexAlphas!==Ft||At.vertexTangents!==Nt||At.morphTargets!==St||At.morphNormals!==Qt||At.morphColors!==de||At.toneMapping!==ge||At.morphTargetsCount!==ne)&&(ie=!0):(ie=!0,At.__version=Y.version);let Kn=At.currentProgram;ie===!0&&(Kn=da(Y,N,B));let ir=!1,yn=!1,bo=!1;const _e=Kn.getUniforms(),ci=At.uniforms;if(Lt.useProgram(Kn.program)&&(ir=!0,yn=!0,bo=!0),Y.id!==M&&(M=Y.id,yn=!0),ir||y!==T){Lt.buffers.depth.getReversed()?(et.copy(T.projectionMatrix),w2(et),T2(et),_e.setValue(O,"projectionMatrix",et)):_e.setValue(O,"projectionMatrix",T.projectionMatrix),_e.setValue(O,"viewMatrix",T.matrixWorldInverse);const Zi=_e.map.cameraPosition;Zi!==void 0&&Zi.setValue(O,wt.setFromMatrixPosition(T.matrixWorld)),Xt.logarithmicDepthBuffer&&_e.setValue(O,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&_e.setValue(O,"isOrthographic",T.isOrthographicCamera===!0),y!==T&&(y=T,yn=!0,bo=!0)}if(B.isSkinnedMesh){_e.setOptional(O,B,"bindMatrix"),_e.setOptional(O,B,"bindMatrixInverse");const kn=B.skeleton;kn&&(kn.boneTexture===null&&kn.computeBoneTexture(),_e.setValue(O,"boneTexture",kn.boneTexture,L))}B.isBatchedMesh&&(_e.setOptional(O,B,"batchingTexture"),_e.setValue(O,"batchingTexture",B._matricesTexture,L),_e.setOptional(O,B,"batchingIdTexture"),_e.setValue(O,"batchingIdTexture",B._indirectTexture,L),_e.setOptional(O,B,"batchingColorTexture"),B._colorsTexture!==null&&_e.setValue(O,"batchingColorTexture",B._colorsTexture,L));const Eo=W.morphAttributes;if((Eo.position!==void 0||Eo.normal!==void 0||Eo.color!==void 0)&&Dt.update(B,W,Kn),(yn||At.receiveShadow!==B.receiveShadow)&&(At.receiveShadow=B.receiveShadow,_e.setValue(O,"receiveShadow",B.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(ci.envMap.value=xt,ci.flipEnvMap.value=xt.isCubeTexture&&xt.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&N.environment!==null&&(ci.envMapIntensity.value=N.environmentIntensity),yn&&(_e.setValue(O,"toneMappingExposure",v.toneMappingExposure),At.needsLights&&g_(ci,bo),rt&&Y.fog===!0&&ht.refreshFogUniforms(ci,rt),ht.refreshMaterialUniforms(ci,Y,A,D,p.state.transmissionRenderTarget[T.id]),rl.upload(O,jd(At),ci,L)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(rl.upload(O,jd(At),ci,L),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&_e.setValue(O,"center",B.center),_e.setValue(O,"modelViewMatrix",B.modelViewMatrix),_e.setValue(O,"normalMatrix",B.normalMatrix),_e.setValue(O,"modelMatrix",B.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){const kn=Y.uniformsGroups;for(let Zi=0,Ji=kn.length;Zi<Ji;Zi++){const Kd=kn[Zi];k.update(Kd,Kn),k.bind(Kd,Kn)}}return Kn}function g_(T,N){T.ambientLightColor.needsUpdate=N,T.lightProbe.needsUpdate=N,T.directionalLights.needsUpdate=N,T.directionalLightShadows.needsUpdate=N,T.pointLights.needsUpdate=N,T.pointLightShadows.needsUpdate=N,T.spotLights.needsUpdate=N,T.spotLightShadows.needsUpdate=N,T.rectAreaLights.needsUpdate=N,T.hemisphereLights.needsUpdate=N}function __(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(T,N,W){Rt.get(T.texture).__webglTexture=N,Rt.get(T.depthTexture).__webglTexture=W;const Y=Rt.get(T);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=W===void 0,Y.__autoAllocateDepthBuffer||Wt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,N){const W=Rt.get(T);W.__webglFramebuffer=N,W.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(T,N=0,W=0){P=T,b=N,w=W;let Y=!0,B=null,rt=!1,dt=!1;if(T){const xt=Rt.get(T);if(xt.__useDefaultFramebuffer!==void 0)Lt.bindFramebuffer(O.FRAMEBUFFER,null),Y=!1;else if(xt.__webglFramebuffer===void 0)L.setupRenderTarget(T);else if(xt.__hasExternalTextures)L.rebindTextures(T,Rt.get(T.texture).__webglTexture,Rt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const St=T.depthTexture;if(xt.__boundDepthTexture!==St){if(St!==null&&Rt.has(St)&&(T.width!==St.image.width||T.height!==St.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(T)}}const Ft=T.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(dt=!0);const Nt=Rt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Nt[N])?B=Nt[N][W]:B=Nt[N],rt=!0):T.samples>0&&L.useMultisampledRTT(T)===!1?B=Rt.get(T).__webglMultisampledFramebuffer:Array.isArray(Nt)?B=Nt[W]:B=Nt,C.copy(T.viewport),I.copy(T.scissor),F=T.scissorTest}else C.copy(Z).multiplyScalar(A).floor(),I.copy(ot).multiplyScalar(A).floor(),F=pt;if(Lt.bindFramebuffer(O.FRAMEBUFFER,B)&&Y&&Lt.drawBuffers(T,B),Lt.viewport(C),Lt.scissor(I),Lt.setScissorTest(F),rt){const xt=Rt.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+N,xt.__webglTexture,W)}else if(dt){const xt=Rt.get(T.texture),Ft=N||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,xt.__webglTexture,W||0,Ft)}M=-1},this.readRenderTargetPixels=function(T,N,W,Y,B,rt,dt){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=Rt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&dt!==void 0&&(yt=yt[dt]),yt){Lt.bindFramebuffer(O.FRAMEBUFFER,yt);try{const xt=T.texture,Ft=xt.format,Nt=xt.type;if(!Xt.textureFormatReadable(Ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Xt.textureTypeReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=T.width-Y&&W>=0&&W<=T.height-B&&O.readPixels(N,W,Y,B,Ot.convert(Ft),Ot.convert(Nt),rt)}finally{const xt=P!==null?Rt.get(P).__webglFramebuffer:null;Lt.bindFramebuffer(O.FRAMEBUFFER,xt)}}},this.readRenderTargetPixelsAsync=async function(T,N,W,Y,B,rt,dt){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=Rt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&dt!==void 0&&(yt=yt[dt]),yt){const xt=T.texture,Ft=xt.format,Nt=xt.type;if(!Xt.textureFormatReadable(Ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Xt.textureTypeReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=T.width-Y&&W>=0&&W<=T.height-B){Lt.bindFramebuffer(O.FRAMEBUFFER,yt);const St=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,St),O.bufferData(O.PIXEL_PACK_BUFFER,rt.byteLength,O.STREAM_READ),O.readPixels(N,W,Y,B,Ot.convert(Ft),Ot.convert(Nt),0);const Qt=P!==null?Rt.get(P).__webglFramebuffer:null;Lt.bindFramebuffer(O.FRAMEBUFFER,Qt);const de=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await E2(O,de,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,St),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,rt),O.deleteBuffer(St),O.deleteSync(de),rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,N=null,W=0){T.isTexture!==!0&&(Fo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,T=arguments[1]);const Y=Math.pow(2,-W),B=Math.floor(T.image.width*Y),rt=Math.floor(T.image.height*Y),dt=N!==null?N.x:0,yt=N!==null?N.y:0;L.setTexture2D(T,0),O.copyTexSubImage2D(O.TEXTURE_2D,W,0,0,dt,yt,B,rt),Lt.unbindTexture()},this.copyTextureToTexture=function(T,N,W=null,Y=null,B=0){T.isTexture!==!0&&(Fo("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,T=arguments[1],N=arguments[2],B=arguments[3]||0,W=null);let rt,dt,yt,xt,Ft,Nt,St,Qt,de;const ge=T.isCompressedTexture?T.mipmaps[B]:T.image;W!==null?(rt=W.max.x-W.min.x,dt=W.max.y-W.min.y,yt=W.isBox3?W.max.z-W.min.z:1,xt=W.min.x,Ft=W.min.y,Nt=W.isBox3?W.min.z:0):(rt=ge.width,dt=ge.height,yt=ge.depth||1,xt=0,Ft=0,Nt=0),Y!==null?(St=Y.x,Qt=Y.y,de=Y.z):(St=0,Qt=0,de=0);const dn=Ot.convert(N.format),ne=Ot.convert(N.type);let At;N.isData3DTexture?(L.setTexture3D(N,0),At=O.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(L.setTexture2DArray(N,0),At=O.TEXTURE_2D_ARRAY):(L.setTexture2D(N,0),At=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,N.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,N.unpackAlignment);const Ri=O.getParameter(O.UNPACK_ROW_LENGTH),ie=O.getParameter(O.UNPACK_IMAGE_HEIGHT),Kn=O.getParameter(O.UNPACK_SKIP_PIXELS),ir=O.getParameter(O.UNPACK_SKIP_ROWS),yn=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,ge.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ge.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,xt),O.pixelStorei(O.UNPACK_SKIP_ROWS,Ft),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Nt);const bo=T.isDataArrayTexture||T.isData3DTexture,_e=N.isDataArrayTexture||N.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){const ci=Rt.get(T),Eo=Rt.get(N),kn=Rt.get(ci.__renderTarget),Zi=Rt.get(Eo.__renderTarget);Lt.bindFramebuffer(O.READ_FRAMEBUFFER,kn.__webglFramebuffer),Lt.bindFramebuffer(O.DRAW_FRAMEBUFFER,Zi.__webglFramebuffer);for(let Ji=0;Ji<yt;Ji++)bo&&O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Rt.get(T).__webglTexture,B,Nt+Ji),T.isDepthTexture?(_e&&O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Rt.get(N).__webglTexture,B,de+Ji),O.blitFramebuffer(xt,Ft,rt,dt,St,Qt,rt,dt,O.DEPTH_BUFFER_BIT,O.NEAREST)):_e?O.copyTexSubImage3D(At,B,St,Qt,de+Ji,xt,Ft,rt,dt):O.copyTexSubImage2D(At,B,St,Qt,de+Ji,xt,Ft,rt,dt);Lt.bindFramebuffer(O.READ_FRAMEBUFFER,null),Lt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else _e?T.isDataTexture||T.isData3DTexture?O.texSubImage3D(At,B,St,Qt,de,rt,dt,yt,dn,ne,ge.data):N.isCompressedArrayTexture?O.compressedTexSubImage3D(At,B,St,Qt,de,rt,dt,yt,dn,ge.data):O.texSubImage3D(At,B,St,Qt,de,rt,dt,yt,dn,ne,ge):T.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,B,St,Qt,rt,dt,dn,ne,ge.data):T.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,B,St,Qt,ge.width,ge.height,dn,ge.data):O.texSubImage2D(O.TEXTURE_2D,B,St,Qt,rt,dt,dn,ne,ge);O.pixelStorei(O.UNPACK_ROW_LENGTH,Ri),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ie),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Kn),O.pixelStorei(O.UNPACK_SKIP_ROWS,ir),O.pixelStorei(O.UNPACK_SKIP_IMAGES,yn),B===0&&N.generateMipmaps&&O.generateMipmap(At),Lt.unbindTexture()},this.copyTextureToTexture3D=function(T,N,W=null,Y=null,B=0){return T.isTexture!==!0&&(Fo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,Y=arguments[1]||null,T=arguments[2],N=arguments[3],B=arguments[4]||0),Fo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,N,W,Y,B)},this.initRenderTarget=function(T){Rt.get(T).__webglFramebuffer===void 0&&L.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?L.setTextureCube(T,0):T.isData3DTexture?L.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?L.setTexture2DArray(T,0):L.setTexture2D(T,0),Lt.unbindTexture()},this.resetState=function(){b=0,w=0,P=null,Lt.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Kt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Kt._getUnpackColorSpace()}}class Tr extends un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qi,this.environmentIntensity=1,this.environmentRotation=new qi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class kS extends $e{constructor(t=null,e=1,i=1,s,r,o,a,l,c=An,h=An,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class NS extends ea{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const $f=new fe,Qh=new El,Fa=new bl,Ua=new U;class ms extends un{constructor(t=new Fe,e=new NS){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Fa.copy(i.boundingSphere),Fa.applyMatrix4(s),Fa.radius+=r,t.ray.intersectsSphere(Fa)===!1)return;$f.copy(s).invert(),Qh.copy(t.ray).applyMatrix4($f);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){const d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,_=f;g<_;g++){const m=c.getX(g);Ua.fromBufferAttribute(u,m),Kf(Ua,m,l,s,t,e,this)}}else{const d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,_=f;g<_;g++)Ua.fromBufferAttribute(u,g),Kf(Ua,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Kf(n,t,e,i,s,r,o){const a=Qh.distanceSqToPoint(n);if(a<e){const l=new U;Qh.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class BS extends $e{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ul extends Fe{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new U,h=new Vt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=i+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ht(o,3)),this.setAttribute("normal",new Ht(a,3)),this.setAttribute("uv",new Ht(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ul(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Vu extends Fe{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],f=[];let g=0;const _=[],m=i/2;let p=0;S(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Ht(u,3)),this.setAttribute("normal",new Ht(d,3)),this.setAttribute("uv",new Ht(f,2));function S(){const v=new U,R=new U;let b=0;const w=(e-t)/i;for(let P=0;P<=r;P++){const M=[],y=P/r,C=y*(e-t)+t;for(let I=0;I<=s;I++){const F=I/s,z=F*l+a,j=Math.sin(z),X=Math.cos(z);R.x=C*j,R.y=-y*i+m,R.z=C*X,u.push(R.x,R.y,R.z),v.set(j,w,X).normalize(),d.push(v.x,v.y,v.z),f.push(F,1-y),M.push(g++)}_.push(M)}for(let P=0;P<s;P++)for(let M=0;M<r;M++){const y=_[M][P],C=_[M+1][P],I=_[M+1][P+1],F=_[M][P+1];(t>0||M!==0)&&(h.push(y,C,F),b+=3),(e>0||M!==r-1)&&(h.push(C,I,F),b+=3)}c.addGroup(p,b,0),p+=b}function x(v){const R=g,b=new Vt,w=new U;let P=0;const M=v===!0?t:e,y=v===!0?1:-1;for(let I=1;I<=s;I++)u.push(0,m*y,0),d.push(0,y,0),f.push(.5,.5),g++;const C=g;for(let I=0;I<=s;I++){const z=I/s*l+a,j=Math.cos(z),X=Math.sin(z);w.x=M*X,w.y=m*y,w.z=M*j,u.push(w.x,w.y,w.z),d.push(0,y,0),b.x=j*.5+.5,b.y=X*.5*y+.5,f.push(b.x,b.y),g++}for(let I=0;I<s;I++){const F=R+I,z=C+I;v===!0?h.push(z,z+1,F):h.push(z+1,z,F),P+=3}c.addGroup(p,P,v===!0?1:2),p+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vu(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}const Zf=new fe;class B0{constructor(t,e,i=0,s=1/0){this.ray=new El(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new zu,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Zf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Zf),this}intersectObject(t,e=!0,i=[]){return tu(t,this,i,e),i.sort(Jf),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)tu(t[s],this,i,e);return i.sort(Jf),i}}function Jf(n,t){return n.distance-t.distance}function tu(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let o=0,a=r.length;o<a;o++)tu(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Iu}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Iu);const si={pinkGold:{id:"pinkGold",name:"粉金星河",swatch:"linear-gradient(135deg, #f9dda0 0%, #f3a6d2 100%)",accent:"#f9dda0",accentSoft:"rgba(249, 221, 160, 0.24)",palette:[[2.35,1.85,.96],[2.15,1.18,1.72],[3.15,2.86,3],[1.65,.78,1.32],[3.65,2.85,1.65]],starBody:[3.55,2.26,.75],starCore:[9.5,8.6,6.8],skyBase:[.006,.004,.006],skyGlow:[.015,.007,.005],floorHaze:[.03,.015,.008],ribbonColor:[2.75,2.18,2.52],textColor:"#f7e4f0",textShadow:"0 1px 2px #000, 0 0 6px #f5c9e9, 0 0 18px #e79abc",sparkColors:[[3.8,2.8,1.4],[3.6,2.1,2.9],[4.2,3.9,3.5]],cake:{tiers:["#f1c1d2","#f7d6c2","#fff2e8"],cut:"#f8dfc4",frost:"#fff9f4",pipe:"#fffaf5",drip:"#f6b7cc",accent:"#edc586",candle:"#fff4ea",board:"#d8ae6e"}},auroraIce:{id:"auroraIce",name:"冰蓝极光",swatch:"linear-gradient(135deg, #a8f5ff 0%, #6d9bff 100%)",accent:"#9eeeff",accentSoft:"rgba(158, 238, 255, 0.24)",palette:[[1.35,2.3,2.85],[.95,2.35,2.05],[2.85,3.15,3.45],[.68,1.28,2.15],[2.6,3.55,3.85]],starBody:[1.65,2.85,3.85],starCore:[8.4,9.5,10.2],skyBase:[.003,.006,.011],skyGlow:[.005,.013,.02],floorHaze:[.008,.022,.036],ribbonColor:[1.85,2.85,3.35],textColor:"#e4f6ff",textShadow:"0 1px 2px #000, 0 0 6px #9ae8ff, 0 0 18px #58a6ff",sparkColors:[[1.9,3.4,4.1],[1.6,3.8,3.1],[3.8,4.1,4.4]],cake:{tiers:["#c4dcee","#d9e9f6","#f4faff"],cut:"#e0eef8",frost:"#f8fcff",pipe:"#ffffff",drip:"#c7e4f4",accent:"#d2dbe8",candle:"#f4fbff",board:"#b6c6d9"}},classicEmerald:{id:"classicEmerald",name:"经典绿金",swatch:"linear-gradient(135deg, #f8d47b 0%, #37b874 100%)",accent:"#f8d47b",accentSoft:"rgba(248, 212, 123, 0.24)",palette:[[2.55,2,.88],[.82,2.05,1.18],[3.15,2.95,2.35],[.48,1.38,.76],[3.65,1.72,1.15]],starBody:[3.65,2.35,.72],starCore:[9.8,8.9,6.5],skyBase:[.004,.007,.005],skyGlow:[.007,.015,.008],floorHaze:[.02,.024,.009],ribbonColor:[2.95,2.48,1.48],textColor:"#fdf2d6",textShadow:"0 1px 2px #000, 0 0 6px #f6d37b, 0 0 18px #d78a35",sparkColors:[[3.9,2.9,1.1],[1.6,3.3,1.9],[4,2,1.4]],cake:{tiers:["#efd6bf","#e3a5b2","#fbf1e6"],cut:"#eed2ae",frost:"#fffaf3",pipe:"#fff7ee",drip:"#f2c0cf",accent:"#e8c17c",candle:"#fff4e4",board:"#d4a45c"}},violetNebula:{id:"violetNebula",name:"紫罗兰星云",swatch:"linear-gradient(135deg, #c9a0ff 0%, #ff7ec9 100%)",accent:"#dbb6ff",accentSoft:"rgba(219, 182, 255, 0.24)",palette:[[1.92,1.42,2.75],[2.32,1.15,2.38],[3.12,2.76,3.45],[1.18,.72,2.05],[2.65,2.35,3.95]],starBody:[2.85,2.05,3.65],starCore:[9.4,8.8,10.2],skyBase:[.006,.004,.011],skyGlow:[.013,.006,.021],floorHaze:[.022,.01,.032],ribbonColor:[2.58,1.92,3.15],textColor:"#f3e7ff",textShadow:"0 1px 2px #000, 0 0 6px #d6a4ff, 0 0 18px #a15eff",sparkColors:[[3.2,2.1,4.2],[3.8,1.9,3.3],[4.1,3.8,4.5]],cake:{tiers:["#dcc2f1","#efc3e1","#f9f2ff"],cut:"#ead1ec",frost:"#fcf7ff",pipe:"#ffffff",drip:"#e0c1f1",accent:"#dcb9f4",candle:"#f9f2ff",board:"#c8aadb"}}},O0=["classicEmerald","pinkGold","auroraIce","violetNebula"],ka={low:{id:"low",label:"流畅",scaleDesktop:.16,scaleMobile:.12,maxDpr:1,maxDim:1280,sizeBoost:1.24},medium:{id:"medium",label:"标准",scaleDesktop:.3,scaleMobile:.2,maxDpr:1.5,maxDim:1920,sizeBoost:1.14},high:{id:"high",label:"精细",scaleDesktop:.56,scaleMobile:.35,maxDpr:2,maxDim:2560,sizeBoost:1.04}},OS=[{text:"生日快乐",x:.09,y:.345,size:"lg",delay:0,duration:6.4},{text:"前程似锦",x:.905,y:.27,size:"md",delay:.25,duration:7},{text:"岁岁平安",x:.085,y:.455,size:"md",delay:.5,duration:6.8},{text:"平安喜乐",x:.915,y:.4,size:"md",delay:.75,duration:7.2},{text:"所愿皆成",x:.105,y:.565,size:"md",delay:1,duration:6.6},{text:"万事胜意",x:.895,y:.53,size:"md",delay:1.25,duration:7.4},{text:"心想事成",x:.085,y:.675,size:"md",delay:1.5,duration:6.9},{text:"好运常伴",x:.915,y:.66,size:"md",delay:1.75,duration:7.1},{text:"笑口常开",x:.105,y:.785,size:"md",delay:2,duration:6.5},{text:"未来可期",x:.895,y:.79,size:"md",delay:2.25,duration:7.3},{text:"永远被爱",x:.095,y:.895,size:"md",delay:2.5,duration:6.7}],qn={tierRadii:[4.25,3.25,2.3],tierTops:[2.55,4.45,6.05],tierBottom:.45,candleCount:5,candleRingR:1.32,candleHeight:1.55,sliceCount:5},zS=.16,GS=2.4,VS=1.5,HS="许愿成功 · 蜡烛吹灭啦",ol={count:108,fallingCount:14,innerRadius:4.9,outerRadius:13.6,minY:.06,maxY:.18,scaleMin:.78,scaleMax:1.4,colors:["#e8457a","#f27aa6","#ff9fbe","#ffd1dd","#fff1e6","#d92d63"],fallHeight:8.2,fallSpeedMin:.05,fallSpeedMax:.09,floatInnerRadius:6,floatOuterRadius:12},ce=Math.PI*2,Vo=(n,t,e)=>Math.max(t,Math.min(e,n)),hi=n=>{const t=Vo(n,0,1);return t*t*(3-2*t)},mi=qn.tierRadii,ei=qn.tierTops,WS=[qn.tierBottom,ei[0],ei[1]],z0=ei[2],Na=mi.map((n,t)=>({r:n,y0:WS[t],y1:ei[t]})),Fr=qn.candleCount,dl=qn.candleRingR,G0=qn.candleHeight,XS=z0+.02,Ur=XS+G0+.06,qS=Ur+.28,vs=qn.sliceCount,Zs=ce/vs,co=-Math.PI/2-Zs*.5,YS=6.1,re={candleCount:Fr,sliceCount:vs,sliceBase:co,sliceStep:Zs,cakeTop:z0,candleHeight:G0,flameBaseY:Ur,blowStagger:zS,blowDuration:GS,sliceDuration:VS,restoreDuration:1.2,slicePivotR:.6,slicePivotY:3.1,sliceTilt:.12,sliceSlide:3.7,sliceLift:.18};function eu(n){const t=co+(n+.5)*Zs;return{angle:t,x:Math.cos(t)*dl,y:Ur+.22,z:Math.sin(t)*dl}}function jS(n){const t=co+(n+.5)*Zs;return{angle:t,x:Math.cos(t),z:Math.sin(t)}}function rs(n,t){const e=((Math.atan2(t,n)-co)%ce+ce)%ce;return Math.min(vs-1,Math.floor(e/Zs))}const Ar=512,wc=["M -30 -42 C -13 -62 31 -57 28 -31 C 27 -15 12 -7 -7 -5 C 15 -8 37 1 35 24 C 32 53 -9 60 -33 41","M -34 -32 C -26 -58 27 -62 33 -33 C 39 -10 -3 9 -31 48 Q -2 43 34 48","M -21 -25 Q -4 -34 8 -52 Q 3 -3 4 47"];function $S(){const n=new Float32Array(Ar*wc.length*4),t=document.createElementNS("http://www.w3.org/2000/svg","path");wc.forEach((i,s)=>{t.setAttribute("d",i);const r=t.getTotalLength();for(let o=0;o<Ar;o++){const a=t.getPointAtLength(r*o/(Ar-1)),l=(s*Ar+o)*4;n[l]=a.x*.01,n[l+1]=-a.y*.01}});const e=new kS(n,Ar,wc.length,Hn,yi);return e.needsUpdate=!0,e}let Tc=class{constructor(t=2026){this.s=t|0||1}rand(){let t=this.s;return t^=t<<13,t^=t>>>17,t^=t<<5,this.s=t,(t>>>0)/4294967296}between(t,e){return t+(e-t)*this.rand()}int(t){return Math.floor(this.rand()*t)}normal(t=0,e=1){const i=Math.max(1e-7,this.rand()),s=this.rand();return t+e*Math.sqrt(-2*Math.log(i))*Math.cos(ce*s)}pick(t,e){if(!e)return t[this.int(t.length)];let i=this.rand();for(let s=0;s<t.length;s++)if(i-=e[s],i<=0)return t[s];return t[t.length-1]}};function KS(n,t=0){const e=Vo(n,0,1),i=YS+.32*Math.sin(Math.PI*e),s=ce*1.5*e+.35+t,r=1.35+e*5.6;return[i,s,r]}function ZS(n){return .3+.1*Math.sin(n*ce*2.2+.4)}const Qf=`
uniform float u_time;
uniform float u_pixelScale;
uniform float u_sizeBoost;
uniform float u_scatter;
uniform float u_scatterTwist;
uniform float u_countdown;
uniform float u_countdownRestore;
uniform bool u_treeVisible;
uniform float u_decorPass; // 0 = 主场景粒子，1 = 实体蛋糕之上的装饰粒子（糖珠/糖针/烛焰/光晕/青烟/蛋糕星芒）
uniform highp sampler2D u_digits;
uniform float u_intro;
uniform vec3 u_palette[5];
uniform vec3 u_skyAtmo;
uniform vec3 u_pulseOrigin;
uniform float u_pulseAge;
uniform float u_pulseStrength;
uniform float u_candleExt[${Fr}];
uniform float u_sliceProg[${vs}];

attribute vec3 aScatterPos;
attribute vec3 aColorSpec; // x: 主色调索引(0..4), y: 亮度增益, z: 辅助色混合权重
attribute float aSize;
attribute float aPhase;
attribute float aKind;
attribute float aSpeed;
attribute float aSlice;  // 蛋糕扇形块索引 0..4；-1 表示盘子/星空/背景
attribute float aCandle; // 蜡烛索引 0..4；-1 表示非蜡烛

out vec3 v_color;
out float v_phase;
out float v_speed;
out float v_rippleBoost;
flat out int v_kind;

const float SLICE_STEP = ${Zs.toFixed(8)};
const float SLICE_BASE = ${co.toFixed(8)};
const float FLAME_DEAD = 0.14;

vec2 rot2(vec2 v, float a) {
  float c = cos(a);
  float s = sin(a);
  return mat2(c, -s, s, c) * v;
}

float candleExt(float id) {
  int ci = int(clamp(floor(id + 0.5), 0.0, ${Fr-1}.0));
  if (ci == 0) return u_candleExt[0];
  if (ci == 1) return u_candleExt[1];
  if (ci == 2) return u_candleExt[2];
  if (ci == 3) return u_candleExt[3];
  return u_candleExt[4];
}

float sliceProg(float id) {
  int si = int(clamp(floor(id + 0.5), 0.0, ${vs-1}.0));
  if (si == 0) return u_sliceProg[0];
  if (si == 1) return u_sliceProg[1];
  if (si == 2) return u_sliceProg[2];
  if (si == 3) return u_sliceProg[3];
  return u_sliceProg[4];
}

vec3 resolveRoleColor(float role, float secondaryBlend, float yPos) {
  int idx = int(clamp(floor(role + 0.5), 0.0, 4.0));
  vec3 c0 = u_palette[0];
  vec3 base = c0;
  if (idx == 1) base = u_palette[1];
  else if (idx == 2) base = u_palette[2];
  else if (idx == 3) base = u_palette[3];
  else if (idx == 4) base = u_palette[4];

  base = mix(base, c0, secondaryBlend * 0.45);
  float crown = smoothstep(6.6, 8.8, yPos);
  return mix(base, c0 * 1.18 + vec3(0.25, 0.16, 0.04), crown * 0.36);
}

void main() {
  int kind = int(aKind + 0.5);
  bool candleKind = kind == 15 || kind == 16 || kind == 17 || kind == 18;
  bool treeBody = kind == 1 || kind == 2 || kind == 3 || kind == 8 || kind == 11 || kind == 19
    || kind == 15 || kind == 16 || kind == 17
    || (kind == 10 && position.y >= 0.4);
  if (!u_treeVisible && (treeBody || kind == 6 || kind == 18)) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }
  // 装饰粒子单独在实体蛋糕之后渲染（不被实体蛋糕遮挡），其余粒子留在主场景
  bool decorKind = kind == 11 || kind == 16 || kind == 17 || kind == 18 || kind == 19
    || (kind == 10 && position.y >= 0.4);
  if (u_decorPass > 0.5 ? !decorKind : decorKind) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }

  float ext = candleKind ? candleExt(aCandle) : 0.0;
  float flameAlive = 1.0;
  float smokeVis = 0.0;
  if (kind == 16 || kind == 17) {
    flameAlive = 1.0 - smoothstep(0.0, FLAME_DEAD, ext);
    if (flameAlive <= 0.001) {
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      gl_PointSize = 0.0;
      return;
    }
  } else if (kind == 18) {
    smokeVis = smoothstep(0.02, 0.10, ext) * (1.0 - smoothstep(0.62, 1.0, ext));
    if (smokeVis <= 0.002) {
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      gl_PointSize = 0.0;
      return;
    }
  }

  vec3 pTree = position;

  // 1. 蛋糕模式动态（Y-up）
  if (kind == 5 || kind == 12) {
    // 飘落的糖针彩屑与前景柔焦光斑
    pTree.y = mod(position.y - u_time * aSpeed + 38.0, 29.0) - 4.0;
    pTree.x += sin(u_time * 0.39 + aPhase) * 0.85;
    pTree.z += cos(u_time * 0.28 + aPhase * 0.81) * 0.48;
  } else if (kind == 1 || kind == 2 || kind == 3 || kind == 7 || kind == 8 || kind == 10 || kind == 11
    || kind == 15 || kind == 16 || kind == 17 || kind == 18 || kind == 19) {
    // 蛋糕本体不再自转（视角仍由相机自动环绕），保证实体蛋糕、粒子切块与糖珠装饰完全对齐
    if (pTree.y < 0.40) {
      pTree.xz = rot2(pTree.xz, u_time * 0.014);
      pTree.xz += 0.010 * clamp(pTree.y / 8.5, 0.0, 1.0) * vec2(sin(u_time * 1.2 + aPhase), cos(u_time * 1.1 + aPhase));
    }
    if (kind == 16 || kind == 17) {
      // 烛焰与烛光光晕闪烁摇曳
      float flick = sin(u_time * 9.0 + aPhase * 3.1) + 0.5 * sin(u_time * 15.3 + aPhase * 7.0);
      pTree.x += flick * 0.028;
      pTree.z += cos(u_time * 8.3 + aPhase * 2.3) * 0.022;
      pTree.y += 0.045 * sin(u_time * 11.7 + aPhase * 5.0) + (1.0 - flameAlive) * -0.04;
    } else if (kind == 18) {
      // 吹灭后的青烟：随熄灭进度向上飘散并轻轻卷曲
      pTree.y += ext * (1.30 + aSpeed * 1.15) + 0.10 * sin(u_time * 2.2 + aPhase);
      pTree.x += sin(ext * 6.0 + aPhase * 4.0) * (0.10 + 0.30 * ext);
      pTree.z += cos(ext * 5.0 + aPhase * 3.0) * (0.10 + 0.30 * ext);
    }
  } else if (kind == 0 || kind == 13 || kind == 14) {
    pTree.xz = rot2(pTree.xz, u_time * 0.014);
    if (kind == 14) {
      pTree.y += 0.13 * sin(u_time * aSpeed + aPhase);
      pTree.xz += 0.18 * vec2(sin(u_time * 0.19 + aPhase), cos(u_time * 0.17 + aPhase));
    }
  }

  // 1b. 切蛋糕：被切下的扇形块刚性滑出、微微倾斜，露出切口
  if (aSlice >= 0.0) {
    float pr = sliceProg(aSlice);
    if (pr > 0.0001) {
      int si = int(clamp(floor(aSlice + 0.5), 0.0, ${vs-1}.0));
      float ang = SLICE_BASE + (float(si) + 0.5) * SLICE_STEP;
      float dc = cos(ang);
      float ds = sin(ang);
      float radial = pTree.x * dc + pTree.z * ds;
      float tangent = -pTree.x * ds + pTree.z * dc;
      float ease = pr * pr * (3.0 - 2.0 * pr);
      float uu = radial - ${re.slicePivotR.toFixed(2)};
      float vv = pTree.y - ${re.slicePivotY.toFixed(2)};
      float phi = ease * ${re.sliceTilt.toFixed(3)};
      float cu = cos(phi);
      float su = sin(phi);
      float u2 = uu * cu + vv * su;
      float v2 = -uu * su + vv * cu;
      float r2 = ${re.slicePivotR.toFixed(2)} + u2 + ease * ${re.sliceSlide.toFixed(2)};
      float y2 = ${re.slicePivotY.toFixed(2)} + v2 + sin(pr * 3.14159265) * ${re.sliceLift.toFixed(2)};
      pTree = vec3(dc * r2 - ds * tangent, y2, ds * r2 + dc * tangent);
    }
  }

  // 2. 开场自底向上生长动画
  float introFade = 1.0;
  float introLead = 0.0;
  float introScale = 1.0;

  if (u_intro < 0.999) {
    if (kind == 4 || kind == 5 || kind == 12) {
      introFade = smoothstep(0.0, 0.22, u_intro);
    } else if (kind == 0 || kind == 6 || kind == 7 || kind == 13 || kind == 14) {
      float floorP = smoothstep(0.0, 0.38, u_intro);
      if (floorP <= 0.001) {
        gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
        gl_PointSize = 0.0;
        return;
      }
      pTree.xz = rot2(pTree.xz * mix(0.06, 1.0, floorP), (1.0 - floorP) * 2.1);
      introFade = floorP;
      introScale = mix(0.45, 1.0, floorP);
    } else {
      float h = clamp((position.y - 0.35) / 8.0, 0.0, 1.0);
      float front = smoothstep(0.14, 0.78, u_intro);
      float appear = smoothstep(h - 0.07, h + 0.06, front * 1.07);
      if (appear <= 0.001) {
        gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
        gl_PointSize = 0.0;
        return;
      }
      pTree.xz = rot2(pTree.xz * mix(1.42, 1.0, appear), (1.0 - appear) * 1.9);
      pTree.y -= (1.0 - appear) * 0.35;
      introFade = appear;
      introScale = mix(0.35, 1.0, appear);
      introLead = sin(appear * 3.14159265) * 1.35 * (1.0 - smoothstep(0.76, 0.92, u_intro));
    }
  }

  // 仅蛋糕主体粒子重组。数字随相机朝向排列，保留薄薄一层景深。
  float digitAmount = 0.0;
  float sparkle = 0.0;
  if (u_countdown >= 0.0 && treeBody) {
    float phase = min(u_countdown, 2.999);
    int digit = int(phase);
    float seed = fract(aPhase * 19.431 + aSpeed * 0.391);
    int sampleId = int(seed * ${Ar}.0);
    sparkle = fract(aPhase * 37.127 + aSpeed * 5.391);
    float delay = 0.12 * sparkle;
    float fly = smoothstep(delay, delay + 0.56, fract(phase));
    vec2 stroke = texelFetch(u_digits, ivec2(sampleId, digit), 0).rg;
    if (digit > 0) {
      vec2 previous = texelFetch(u_digits, ivec2(sampleId, digit - 1), 0).rg;
      stroke = mix(previous, stroke, fly);
    }

    float aspect = projectionMatrix[1][1] / projectionMatrix[0][0];
    float scale = mix(5.55, 6.9, smoothstep(0.5, 1.3, aspect));
    float spreadRadius = 0.069 * sqrt(fract(aPhase * 77.75 + aSpeed * 56.33));
    vec2 spread = vec2(cos(aPhase * 12.4), sin(aPhase * 12.4)) * spreadRadius;
    vec3 target = vec3((stroke + spread) * scale, (seed - 0.5) * 0.7);
    target += vec3(cos(aPhase), sin(aPhase * 2.7), sin(aPhase * 1.8)) * sin(fly * 3.14159265) * 0.48;
    vec3 digitPos = vec3(0.0, 5.43, 0.0) + transpose(mat3(modelViewMatrix)) * target;
    digitAmount = (digit == 0 ? fly : 1.0) * (1.0 - u_countdownRestore);
    pTree = mix(pTree, digitPos, digitAmount);
  }

  // 3. 蛋糕 <-> 星愿星海 平滑变形（u_scatter <= 0.001 时直接走快速路径跳过星海运算）
  vec3 p = pTree;
  float morph = 0.0;
  if (u_scatter > 0.001) {
    morph = smoothstep(0.0, 1.0, u_scatter);
    if (kind != 4 && kind != 5 && kind != 12) {
      // 星愿星海态只保留 75% 粒子，兼顾通透美感与高帧率
      float scatterHash = fract(aPhase * 13.719 + float(kind) * 0.173);
      if (scatterHash > 0.75) {
        float keepFade = 1.0 - smoothstep(0.08, 0.55, morph);
        if (keepFade <= 0.001) {
          gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
          gl_PointSize = 0.0;
          return;
        }
        introFade *= keepFade;
        introScale *= mix(0.3, 1.0, keepFade);
      }
    }
    vec3 pScatter = aScatterPos;
    if (kind != 4 && kind != 5 && kind != 12) {
      float sSpin = u_time * 0.025 + aSpeed * 0.02;
      pScatter.xz = rot2(pScatter.xz, sSpin);
      pScatter.y += 0.18 * sin(u_time * 0.7 + aPhase);
    } else if (kind == 5 || kind == 12) {
      pScatter.y = pTree.y;
      pScatter.xz = pTree.xz;
    }
    p = mix(pTree, pScatter, morph);
    if (kind != 4 && kind != 5 && kind != 12) {
      float swirl = sin(morph * 3.14159265) * u_scatterTwist;
      float radialAtten = clamp(length(p.xz) * 0.16, 0.15, 1.45);
      p.xz = rot2(p.xz, swirl * radialAtten);
    }
  }

  // 4. 点击 / 捏合触发的 3D 星光脉冲波纹
  v_rippleBoost = introLead;
  if (u_pulseStrength > 0.001 && kind != 4 && kind != 5 && kind != 12) {
    vec3 diff = p - u_pulseOrigin;
    float dist = length(diff);
    float waveRadius = u_pulseAge * 13.0;
    float band = exp(-pow((dist - waveRadius) * 0.72, 2.0));
    float env = exp(-u_pulseAge * 1.45) * u_pulseStrength;
    float wave = band * env;
    vec3 pushDir = dist > 0.001 ? diff / dist : vec3(0.0, 1.0, 0.0);
    p += pushDir * wave * 0.36;
    v_rippleBoost += wave * 1.55;
  }

  // 4b. 蛋糕奶油花边 / 蛋糕胚同步流光脉冲
  if ((kind == 1 || kind == 2) && u_intro > 0.85 && morph < 0.85) {
    float hNorm = clamp(pTree.y / 8.5, 0.0, 1.0);
    float c1 = fract(u_time * 0.155);
    float c2 = fract(u_time * 0.155 + 0.5);
    float d1 = hNorm - c1;
    if (d1 > 0.5) d1 -= 1.0; else if (d1 < -0.5) d1 += 1.0;
    float d2 = hNorm - c2;
    if (d2 > 0.5) d2 -= 1.0; else if (d2 < -0.5) d2 += 1.0;
    float w1 = exp(-pow(d1 * (d1 > 0.0 ? 28.0 : 10.5), 2.0));
    float w2 = exp(-pow(d2 * (d2 > 0.0 ? 28.0 : 10.5), 2.0)) * 0.65;
    float cometBoost = (w1 + w2) * smoothstep(0.85, 1.0, u_intro) * (1.0 - smoothstep(0.15, 0.85, morph));
    v_rippleBoost += cometBoost * (kind == 2 ? 0.92 : 0.52);
  }

  vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
  vec4 clip = projectionMatrix * mvPos;
  gl_Position = clip;

  float sz = aSize * u_pixelScale * u_sizeBoost * introScale / max(clip.w, 0.1);
  if (kind == 6) sz *= 1.0 + 0.11 * sin(u_time * 3.4 + aPhase);
  else if (kind == 0) sz *= 1.36;
  else if (kind == 13) sz *= 1.15;
  else if (kind == 1) sz *= 1.12;
  else if (kind == 5) sz *= 1.25;
  else if (kind == 16) sz *= flameAlive * (0.88 + 0.12 * sin(u_time * 11.0 + aPhase * 7.0));
  else if (kind == 17) sz *= flameAlive * (0.92 + 0.08 * sin(u_time * 7.3 + aPhase * 4.0));
  else if (kind == 18) sz *= (0.55 + 1.15 * ext) * smokeVis;
  else if (kind == 19) sz *= 1.05;

  if (v_rippleBoost > 0.01) sz *= 1.0 + min(0.55, v_rippleBoost * 0.30);

  float maxSize = (kind == 6) ? 96.0
    : ((kind == 17) ? 120.0
    : ((kind == 12) ? 52.0
    : ((kind == 16) ? 42.0
    : ((kind == 5) ? 16.0
    : ((kind == 18) ? 44.0
    : ((kind == 13) ? 10.0
    : ((kind == 11 || kind == 10) ? 24.0
    : ((kind == 4 || kind == 7) ? 9.0
    : ((kind == 19) ? 16.0 : 12.0)))))))));
  gl_PointSize = clamp(sz, 1.5, maxSize);

  vec3 col = resolveRoleColor(aColorSpec.x, aColorSpec.z, p.y) * aColorSpec.y * introFade;
  if (kind == 15) {
    col = resolveRoleColor(aColorSpec.x, aColorSpec.z, p.y) * aColorSpec.y * introFade;
  } else if (kind == 16) {
    // 烛焰：外焰暖橙 → 焰心暖白
    float coreMix = clamp(aColorSpec.x / 2.0, 0.0, 1.0);
    col = mix(vec3(2.9, 1.30, 0.30), vec3(4.2, 3.4, 1.9), coreMix) * aColorSpec.y * introFade * flameAlive;
  } else if (kind == 17) {
    col = vec3(2.45, 1.45, 0.52) * aColorSpec.y * introFade * flameAlive;
  } else if (kind == 18) {
    col = vec3(1.20, 1.28, 1.46) * aColorSpec.y * introFade * smokeVis;
  } else if (kind == 19) {
    col = resolveRoleColor(aColorSpec.x, aColorSpec.z, p.y) * aColorSpec.y * introFade;
  }

  // 利用 modelViewMatrix 第 2 列 + 第 4 列直接求轴心 clip.w，避免额外矩阵乘法
  vec4 axisClip = projectionMatrix * vec4(modelViewMatrix[3].xyz + modelViewMatrix[1].xyz * p.y, 1.0);
  float facing = clamp((axisClip.w - clip.w) / max(length(p.xz), 0.05), -1.0, 1.0);

  if (kind == 1 || kind == 2 || kind == 8) {
    col *= mix(0.48 + 0.52 * smoothstep(-0.65, 0.65, facing), 1.0, morph * 0.65);
  } else if (kind == 3 || kind == 11) {
    col *= mix(0.78 + 0.22 * smoothstep(-0.65, 0.65, facing), 1.0, morph * 0.65);
  } else if (kind == 15) {
    col *= 0.72 + 0.28 * smoothstep(-0.65, 0.65, facing);
  }

  // 大气透视：远端粒子略暗并向主题夜空色调融合，增强空间纵深感
  if (kind != 4 && kind != 6 && kind != 16 && kind != 17 && kind != 18) {
    float depthNorm = clamp((clip.w - 8.0) / 28.0, 0.0, 1.0);
    float depthAtten = mix(1.12, 0.72, depthNorm);
    float luma = dot(col, vec3(0.299, 0.587, 0.114));
    vec3 atmoTint = vec3(luma) * 0.82 + u_skyAtmo * 14.0;
    col = mix(col, atmoTint, depthNorm * 0.22) * depthAtten;
  }

  // 盘子外圈星尘与画面底缘柔和渐暗。
  if (kind == 0 || kind == 13 || kind == 14 || kind == 7 || (kind == 10 && position.y < 0.4)) {
    float outer = smoothstep(6.8, 13.0, length(position.xz));
    float foreground = smoothstep(0.35, 1.0, -clip.y / max(clip.w, 0.1));
    col *= 1.0 - outer * (0.32 + 0.14 * foreground) * (1.0 - morph);
  }
  float digitLight = digitAmount * (1.0 - morph);
  if (digitLight > 0.0) {
    float glint = pow(sparkle, 8.0);
    vec3 gold = vec3(1.0, 0.81, 0.49);
    col = mix(col, gold * (0.18 + 3.0 * glint), digitLight);
    float digitSize = mix(2.25, 6.7, glint) * clamp(u_pixelScale / 850.0, 0.92, 1.40);
    gl_PointSize = mix(gl_PointSize, digitSize, digitLight);
    v_rippleBoost *= 1.0 - digitLight;
  }
  v_color = col;
  v_phase = aPhase;
  v_speed = aSpeed;
  v_kind = digitLight > 0.5 ? 1 : kind;
}
`,tp=`
uniform float u_time;
uniform float u_densityNormalizer;
uniform vec3 u_starCore;

in vec3 v_color;
in float v_phase;
in float v_speed;
in float v_rippleBoost;
flat in int v_kind;

out vec4 fragColor;

void main() {
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float rr = dot(p, p);
  if (rr > 1.0) discard;

  float glow = 0.0;
  float gain = 0.46;
  float pulse = 0.84 + 0.16 * sin(u_time * (1.5 + v_speed) + v_phase * 7.2);
  float normalization = u_densityNormalizer;

  // 高占比圆点粒子的快速合并路径（避免深层分支发散）
  if (v_kind <= 3 || v_kind == 8 || v_kind == 13 || v_kind == 14) {
    float expK = (v_kind == 2) ? 18.0 : ((v_kind == 0) ? 15.0 : 13.0);
    float haloK = (v_kind == 8) ? 0.045 : ((v_kind == 1) ? 0.035 : 0.018);
    glow = 0.92 * exp(-rr * expK) + haloK * exp(-rr * 2.8);
    if (v_kind == 1) gain = 0.34;
    else if (v_kind == 2) gain = 0.38;
    else if (v_kind == 3) gain = 0.42;
    else if (v_kind == 8) gain = 0.33;
    else if (v_kind == 13) gain = 0.72;
    else if (v_kind == 14) gain = 0.76;
  } else if (v_kind == 4) {
    glow = 0.90 * exp(-rr * 12.0) + 0.018 * exp(-rr * 3.0);
    pulse = 0.70 + 0.30 * pow(0.5 + 0.5 * sin(u_time * 2.3 + v_phase * 6.8), 3.0);
    gain = 1.05;
  } else if (v_kind == 5) {
    float a = v_phase * 1.9;
    vec2 q = mat2(cos(a), -sin(a), sin(a), cos(a)) * p;
    float diamond = 1.0 - smoothstep(0.30, 0.62, abs(q.x) + 1.35 * abs(q.y));
    float shape = fract(v_phase * 3.34) > 0.45 ? diamond : exp(-rr * 9.0);
    glow = 0.60 * exp(-rr * 10.0) + (fract(v_phase * 3.34) > 0.45 ? 0.42 : 0.14) * shape;
    gain = 0.72;
  } else if (v_kind == 7 || v_kind == 10) {
    float sharp = (v_kind == 10) ? 30.0 : 24.0;
    float crossRay = exp(-abs(p.x) * sharp) * exp(-abs(p.y) * 2.6)
                   + exp(-abs(p.y) * sharp) * exp(-abs(p.x) * 2.6);
    glow = 1.05 * exp(-rr * (v_kind == 10 ? 35.0 : 25.0)) + (v_kind == 10 ? 0.20 : 0.075) * crossRay;
    if (v_kind == 10) {
      pulse = 0.35 + 0.65 * pow(0.5 + 0.5 * sin(u_time * (1.4 + v_speed) + v_phase), 5.0);
      gain = 1.12;
    } else {
      gain = 0.88;
    }
  } else if (v_kind == 11) {
    glow = 0.95 * exp(-rr * 9.0) + 0.07 * exp(-rr * 2.7);
    pulse = 0.80 + 0.20 * sin(u_time * (1.1 + v_speed) + v_phase);
    gain = 0.60;
  } else if (v_kind == 12) {
    glow = 0.25 * (1.0 - smoothstep(0.55, 1.0, sqrt(rr))) + 0.18 * exp(-rr * 3.0);
    pulse = 0.95 + 0.05 * sin(u_time * 1.3 + v_phase);
    gain = 0.45;
  } else if (v_kind == 15) {
    // 蜡烛柱体
    glow = 0.94 * exp(-rr * 16.0) + 0.05 * exp(-rr * 3.0);
    pulse = 0.90 + 0.10 * sin(u_time * 1.8 + v_phase * 5.0);
    gain = 0.44;
  } else if (v_kind == 16) {
    // 烛焰：竖向拉长的水滴暖光
    vec2 fp = vec2(p.x * 1.72, p.y * 0.94 + 0.10);
    float fr = dot(fp, fp);
    glow = 1.15 * exp(-fr * 11.0) + 0.34 * exp(-fr * 3.0);
    pulse = 0.88 + 0.12 * sin(u_time * 12.0 + v_phase * 8.0);
    gain = 0.90;
    normalization = 0.50;
  } else if (v_kind == 17) {
    // 烛光光晕
    glow = 0.92 * exp(-rr * 3.4) + 0.20 * exp(-rr * 1.35);
    pulse = 0.88 + 0.12 * sin(u_time * 7.0 + v_phase * 5.0);
    gain = 0.90;
    normalization = 0.50;
  } else if (v_kind == 18) {
    // 吹灭后的青烟：柔软烟雾团
    float wisp = 0.72 + 0.28 * sin(p.x * 4.6 + v_phase * 6.0 + u_time * 2.2);
    glow = (0.52 * exp(-rr * 4.4) + 0.13 * exp(-rr * 1.8)) * (1.0 - smoothstep(0.55, 1.0, sqrt(rr))) * wisp;
    pulse = 1.0;
    gain = 1.15;
    normalization = 1.0;
  } else if (v_kind == 19) {
    // 糖针：旋转的圆角彩色短棒
    float a = v_phase * 2.3;
    vec2 sp = mat2(cos(a), -sin(a), sin(a), cos(a)) * p;
    vec2 cap = vec2(max(abs(sp.x) - 0.46, 0.0), sp.y * 1.05);
    float d = length(cap) - 0.26;
    float body = 1.0 - smoothstep(-0.10, 0.10, d);
    glow = body * 0.95 + 0.10 * exp(-rr * 3.2);
    pulse = 0.93 + 0.07 * sin(u_time * 2.1 + v_phase * 9.0);
    gain = 0.64;
  } else {
    glow = 0.95 * exp(-rr * 7.0) + 0.025 * exp(-rr * 2.0);
    pulse = 0.95 + 0.05 * sin(u_time * 1.3 + v_phase);
    gain = 0.75;
  }

  vec3 emission = v_color * glow;
  if (v_kind == 11) {
    emission += vec3(1.0, 0.94, 0.95) * 0.34 * exp(-rr * 40.0);
  }
  if (v_rippleBoost > 0.01) {
    emission += (u_starCore * 0.12 + v_color * 0.72) * glow * v_rippleBoost;
  }

  fragColor = vec4(emission * pulse * gain * normalization, 1.0);
}
`,Ba=Array.from({length:16},(n,t)=>{const e=t/16*ce;return[Math.cos(e),Math.sin(e)]}),V0=5.1,nu=2.15,H0=.82,JS=1,W0=224,ep=`
uniform float u_time;
uniform float u_pixelScale;
uniform float u_scatter;
uniform float u_intro;
uniform float u_countdownVisibility;
uniform float u_litCount;

out float v_flash;
out float v_flicker;

void main() {
  float morph = smoothstep(0.0, 1.0, u_scatter);
  vec3 p = mix(position, vec3(0.0, ${V0.toFixed(2)}, 0.0), morph);

  float starP = smoothstep(0.70, 0.92, u_intro) * u_countdownVisibility;
  // 蜡烛全部吹灭后，顶部大光晕随之熄灭；星愿星海态保留核心光
  float power = mix(0.05, 1.0, max(u_litCount, morph));
  v_flash = starP * power;
  v_flicker = 0.86 + 0.14 * sin(u_time * 6.3) + 0.06 * sin(u_time * 15.7);
  if (starP <= 0.001 || v_flash <= 0.002) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }

  float pop = starP * (1.0 + 0.24 * sin(starP * 3.14159265));
  vec4 clip = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  gl_Position = clip;
  float sz = ${H0.toFixed(2)} * ${nu.toFixed(2)} * u_pixelScale * pop / max(clip.w, 0.1);
  gl_PointSize = clamp(sz, 2.0, ${W0}.0);
}
`,np=`
uniform float u_time;
uniform vec3 u_starBody;
uniform vec3 u_starCore;
uniform bool u_depthOnly;

in float v_flash;
in float v_flicker;
out vec4 fragColor;

void main() {
  if (v_flash <= 0.001) discard;
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float r = length(p);
  if (r > 1.0) discard;
  if (u_depthOnly) {
    fragColor = vec4(0.0);
    return;
  }
  float core = exp(-r * r * 8.5);
  float halo = exp(-r * r * 2.9) * 0.50;
  float ang = atan(p.y, p.x);
  float rays = pow(abs(cos(ang * 2.0 + 0.3)), 20.0) * exp(-r * 2.6) * 0.20
             + pow(abs(cos(ang * 2.0 + 1.8708)), 26.0) * exp(-r * 3.4) * 0.14;
  float edge = 1.0 - smoothstep(0.70, 0.98, r);
  vec3 warmOuter = vec3(1.55, 0.80, 0.26);
  vec3 warmCore = vec3(2.35, 1.95, 1.20);
  vec3 color = warmOuter * (halo + rays) + warmCore * core;
  fragColor = vec4(color * edge * v_flicker * v_flash, 1.0);
}
`,QS=`
uniform float u_time;
uniform float u_pixelScale;
uniform float u_intro;

attribute float aSize;
attribute float aPhase;
attribute float aSpeed;
attribute float aSpin;

uniform float u_scatter;
out float v_alpha;
out float v_rot;
out float v_phase;
out float v_shape;
out float v_tintMix;

void main() {
  vec3 p = position;
  float drift = u_time * 0.20 + sin(u_time * 0.19) * 0.7;
  p.y = mod(position.y - u_time * aSpeed + 30.0, 24.0) - 2.5;
  p.x = mod(position.x + drift * (0.6 + aSpeed * 0.3) + sin(u_time * 0.48 + aPhase) * 1.15 + 14.0, 28.0) - 14.0;
  p.z = position.z + cos(u_time * 0.36 + aPhase * 0.7) * 0.85;

  vec4 clip = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  gl_Position = clip;

  float wrapFade = smoothstep(-2.3, 0.4, p.y)
    * (1.0 - smoothstep(18.5, 21.3, p.y))
    * smoothstep(3.5, 7.5, clip.w);
  float introFade = smoothstep(0.18, 0.55, u_intro);
  v_alpha = wrapFade * introFade * (1.0 - smoothstep(12.5, 14.0, abs(p.x)));
  v_rot = aPhase + u_time * aSpin * 1.8;
  v_phase = aPhase;
  v_shape = aSpin >= 0.0 ? 1.0 : 0.0;
  v_tintMix = fract(aPhase * 2.37);

  gl_PointSize = clamp(aSize / max(clip.w, 0.1), 0.014, 0.085) * u_pixelScale;
}
`,tM=`
uniform float u_time;
uniform vec3 u_tint;
uniform vec3 u_accent;

in float v_alpha;
in float v_rot;
in float v_phase;
in float v_shape;
in float v_tintMix;
out vec4 fragColor;

void main() {
  if (v_alpha <= 0.005) discard;
  vec2 uv = gl_PointCoord * 2.0 - 1.0;
  float r = length(uv);
  if (r > 1.0) discard;
  float c = cos(v_rot);
  float s = sin(v_rot);
  vec2 q = mat2(c, -s, s, c) * uv;
  vec3 tint = mix(u_tint, u_accent, v_tintMix);
  vec3 col;
  if (v_shape > 0.5) {
    // 四角星芒
    float sx = exp(-abs(q.x) * 16.0) * exp(-abs(q.y) * 2.2)
             + exp(-abs(q.y) * 16.0) * exp(-abs(q.x) * 2.2);
    float core = exp(-dot(q, q) * 12.0);
    float twinkle = 0.70 + 0.30 * sin(u_time * (2.4 + v_phase) + v_phase * 5.0);
    col = (tint * (sx * 0.9 + core * 0.8) + vec3(0.55)) * twinkle;
  } else {
    // 飘落的糖果彩屑小纸片
    vec2 cap = vec2(max(abs(q.x) - 0.34, 0.0), q.y * 0.78);
    float d = length(cap) - 0.24;
    float body = 1.0 - smoothstep(-0.08, 0.10, d);
    float sheen = 0.72 + 0.28 * sin(u_time * 3.1 + v_phase * 4.0 + q.y * 5.0);
    float halo = exp(-dot(q, q) * 5.0) * 0.22;
    col = tint * (body * 1.25 * sheen + halo);
  }
  float mask = 1.0 - smoothstep(0.86, 1.0, r);
  fragColor = vec4(col * mask * v_alpha, 1.0);
}
`;class eM{constructor(t){this.particleCount=0,this.group=new Wn,this.geometry=new Fe,this.uniforms={u_time:{value:0},u_pixelScale:{value:500},u_sizeBoost:{value:1.14},u_densityNormalizer:{value:1.45},u_scatter:{value:0},u_scatterTwist:{value:1.35},u_countdown:{value:-1},u_countdownRestore:{value:0},u_treeVisible:{value:!0},u_decorPass:{value:0},u_digits:{value:null},u_intro:{value:0},u_palette:{value:t.palette.map(f=>new U(f[0],f[1],f[2]))},u_skyAtmo:{value:new U(...t.skyGlow)},u_starCore:{value:new U(...t.starCore)},u_pulseOrigin:{value:new U(0,4.6,0)},u_pulseAge:{value:10},u_pulseStrength:{value:0},u_candleExt:{value:new Float32Array(Fr)},u_sliceProg:{value:new Float32Array(vs)}},this.material=new ye({glslVersion:Tn,uniforms:this.uniforms,vertexShader:Qf,fragmentShader:tp,transparent:!0,depthWrite:!1,depthTest:!1,blending:ii}),this.points=new ms(this.geometry,this.material),this.points.frustumCulled=!1,this.decorUniforms={...this.uniforms,u_decorPass:{value:1}},this.decorMaterial=new ye({glslVersion:Tn,uniforms:this.decorUniforms,vertexShader:Qf,fragmentShader:tp,transparent:!0,depthWrite:!1,depthTest:!1,blending:ii}),this.decorPoints=new ms(this.geometry,this.decorMaterial),this.decorPoints.frustumCulled=!1,this.starGeometry=new Fe,this.starGeometry.setAttribute("position",new Ht([0,qS,0],3)),this.starUniforms={u_time:{value:0},u_pixelScale:{value:500},u_scatter:{value:0},u_intro:{value:0},u_countdownVisibility:{value:1},u_litCount:{value:1},u_starBody:{value:new U(...t.starBody)},u_starCore:{value:new U(...t.starCore)},u_depthOnly:{value:!1}},this.starMaterial=new ye({glslVersion:Tn,uniforms:this.starUniforms,vertexShader:ep,fragmentShader:np,transparent:!0,depthWrite:!1,depthTest:!1,blending:ii}),this.starPoints=new ms(this.starGeometry,this.starMaterial),this.starPoints.frustumCulled=!1,this._starHitPoint=new U,this.starDepthPoints=new ms(this.starGeometry,new ye({glslVersion:Tn,uniforms:{...this.starUniforms,u_depthOnly:{value:!0}},vertexShader:ep,fragmentShader:np,colorWrite:!1,depthWrite:!0})),this.starDepthPoints.frustumCulled=!1;const e=new Tc(992026),i=22,s=new Float32Array(i*3),r=new Float32Array(i),o=new Float32Array(i),a=new Float32Array(i),l=new Float32Array(i);for(let f=0;f<i;f++)s[f*3]=e.between(-13.5,13.5),s[f*3+1]=e.between(-2,21.5),s[f*3+2]=e.between(-7,10.5),r[f]=e.between(.72,1.36),o[f]=e.between(0,ce),a[f]=e.between(.46,.92),l[f]=(e.rand()<.45?1:-1)*e.between(.16,.4);this.bigSnowGeometry=new Fe,this.bigSnowGeometry.setAttribute("position",new ve(s,3)),this.bigSnowGeometry.setAttribute("aSize",new ve(r,1)),this.bigSnowGeometry.setAttribute("aPhase",new ve(o,1)),this.bigSnowGeometry.setAttribute("aSpeed",new ve(a,1)),this.bigSnowGeometry.setAttribute("aSpin",new ve(l,1));const c=t.palette[2],h=t.palette[4],u=Math.max(1,c[0],c[1],c[2]),d=Math.max(1,h[0],h[1],h[2]);this.bigSnowUniforms={u_scatter:this.uniforms.u_scatter,u_time:{value:0},u_pixelScale:{value:500},u_intro:{value:0},u_tint:{value:new U(c[0]/u,c[1]/u,c[2]/u)},u_accent:{value:new U(h[0]/d,h[1]/d,h[2]/d)}},this.bigSnowMaterial=new ye({glslVersion:Tn,uniforms:this.bigSnowUniforms,vertexShader:QS,fragmentShader:tM,transparent:!0,depthWrite:!1,depthTest:!1,blending:ii}),this.bigSnowPoints=new ms(this.bigSnowGeometry,this.bigSnowMaterial),this.bigSnowPoints.frustumCulled=!1,this.group.add(this.points),this.group.add(this.starPoints),this.group.add(this.bigSnowPoints)}rebuild(t,e=1.14){const i=new Tc(2026),s=new Tc(8202026),r=[],o=[],a=[],l=[],c=[],h=[],u=[],d=[],f=[],g=D=>Math.max(1,Math.round(D*t)),_=(D,A,G,V,Z)=>{if(V===4||V===5||V===12)return[D,A,G];const ot=Math.atan2(G,D)+Z.normal(0,.65)+A*.22,pt=V===0||V===13||V===14?Z.between(6.5,19.5):Z.between(3.2,13.8),q=Z.between(-.68,.78),J=4.6+Math.sin(q)*pt*.68+Z.normal(0,.45),it=Math.cos(q)*pt;return[it*Math.cos(ot),J,it*Math.sin(ot)]},m=(D,A,G,V,Z,ot,pt,q,J=0,it=i,et=-1,ct=-1)=>{r.push(D,A,G);const[wt,Ut,pe]=_(D,A,G,q,it);o.push(wt,Ut,pe),a.push(V,Z,ot),l.push(pt),c.push(it.between(0,ce)),h.push(q),u.push(J),d.push(et),f.push(ct)},p=[2,2.7,3.5,4.4,5.4,6.5,7.7,9,10.4,11.9,13.5,15.3],S=p.map(D=>Math.pow(D,.8)),x=S.reduce((D,A)=>D+A,0),v=()=>{let D=i.rand()*x;for(let A=0;A<p.length;A++)if(D-=S[A],D<=0)return A;return p.length-1};for(let D=0;D<g(52e3);D++){const A=p[v()],G=i.between(0,ce);let V=A+.075*Math.sin(3*G+A*.8)+.04*Math.sin(7*G-A)+i.normal(0,.1+A*.016);const Z=hi((V-10.5)/6.5);V+=.1*Math.pow(Math.max(0,V-10),2);const ot=i.pick([0,1,2],[.46,.34,.2]),pt=i.between(.45,.95)*(1-Z);m(V*Math.cos(G),i.normal(.02,.04),V*Math.sin(G),ot,pt,.25,i.between(.045,.095),0)}for(let D=0;D<g(44e3);D++){let A=Math.sqrt(i.between(4,275.56000000000006));const G=i.between(0,ce),V=hi((A-10.5)/6.5);A+=.1*Math.pow(Math.max(0,A-10),2);const Z=i.pick([0,1,3],[.44,.32,.24]),ot=i.between(.25,.72)*(1-V);m(A*Math.cos(G),i.normal(.01,.05),A*Math.sin(G),Z,ot,.18,i.between(.044,.096),0)}for(let D=0;D<g(2e4);D++){const A=i.int(4);let G=i.between(2.5,16);const V=A*Math.PI/2+G*.33+i.normal(0,.1),Z=i.between(.28,.8)*(1-hi((G-10.5)/6.5));G+=.1*Math.pow(Math.max(0,G-10),2);const ot=A===1?1:0;m(G*Math.cos(V),i.normal(.04,.035),G*Math.sin(V),ot,Z,.2,i.between(.05,.102),0)}for(let D=0;D<g(3600);D++){let A=Math.sqrt(i.between(6.25,256));const G=i.between(0,ce),V=1-hi((A-10.5)/6.5);A+=.1*Math.pow(Math.max(0,A-10),2);const Z=i.pick([4,0,1],[.45,.29,.26]);m(A*Math.cos(G),i.between(.03,.12),A*Math.sin(G),Z,1.15*V,.2,i.between(.094,.21),7)}for(let D=0;D<g(500);D++){const A=Math.abs(i.normal(.2,.11)),G=i.between(0,ce);m(A*Math.cos(G),i.normal(.4,.18),A*Math.sin(G),0,i.between(.9,1.25),.1,i.between(.055,.11),7)}m(0,.35,0,0,.55,0,1.45,6),m(0,.39,0,0,1.05,.2,.52,6);const R=Na.map(D=>ce*D.r*(D.y1-D.y0)),b=R.reduce((D,A)=>D+A,0),w=()=>{let D=i.rand()*b;for(let A=0;A<R.length;A++)if(D-=R[A],D<=0)return A;return R.length-1};for(let D=0;D<g(18e3);D++){const A=w(),G=Na[A],V=i.between(0,ce),Z=i.between(G.y0,G.y1),ot=.035*Math.sin(V*18+Z*2.4+A*1.7)+.02*Math.sin(Z*5.2+V*3),pt=G.r+ot+i.normal(0,.028),q=(Z-G.y0)/(G.y1-G.y0),J=.86+.14*Math.sin(Z*3.6+A),it=i.between(.6,1)*(.8+.2*q)*J,et=A===0?0:A===1?1:2,ct=pt*Math.cos(V),wt=pt*Math.sin(V);m(ct,Z,wt,et,it,.22,i.between(.055,.115),1,0,i,rs(ct,wt))}const P=[[mi[1],mi[0],ei[0]],[mi[2],mi[1],ei[1]],[0,mi[2],ei[2]]],M=P.map(([D,A])=>Math.PI*(A*A-D*D)),y=M.reduce((D,A)=>D+A,0),C=()=>{let D=i.rand()*y;for(let A=0;A<M.length;A++)if(D-=M[A],D<=0)return A;return M.length-1};for(let D=0;D<g(8e3);D++){const A=C(),[G,V,Z]=P[A],ot=i.between(0,ce),pt=Math.sqrt(i.between(G*G,V*V)),q=pt*Math.cos(ot),J=pt*Math.sin(ot),it=.86+.18*Math.sin(ot*3+pt*4.5+A*1.3),et=i.pick([2,0,1],[.62,.24,.14]),ct=i.between(.52,.94)*it;m(q,Z+.035+i.normal(0,.03),J,et,ct,.2,i.between(.05,.1),3,0,i,rs(q,J))}const I=[{r:mi[0]+.1,y:qn.tierBottom+.03,k:34,w:26.7},{r:mi[0]+.1,y:ei[0]+.04,k:46,w:26.7},{r:mi[1]+.1,y:ei[1]+.04,k:36,w:20.4},{r:mi[2]+.1,y:ei[2]+.04,k:26,w:14.4}],F=I.reduce((D,A)=>D+A.w,0),z=()=>{let D=i.rand()*F;for(let A=0;A<I.length;A++)if(D-=I[A].w,D<=0)return I[A];return I[I.length-1]};for(let D=0;D<g(8500);D++){const A=z(),G=i.between(0,ce),V=.5+.5*Math.cos(G*A.k),Z=A.r+.075*V+i.normal(0,.02),ot=A.y+.2*V+i.normal(0,.024),pt=Z*Math.cos(G),q=Z*Math.sin(G);m(pt,ot,q,2,i.between(.9,1.3),.25,i.between(.055,.1),2,0,i,rs(pt,q))}for(let D=0;D<g(1e3);D++){const A=i.rand(),G=A*ce*2.2+.4+i.normal(0,.05),V=1.95-1.42*A+i.normal(0,.035),Z=V*Math.cos(G),ot=V*Math.sin(G);m(Z,ei[2]+.075+i.normal(0,.02),ot,2,i.between(.95,1.3),.25,i.between(.05,.095),2,0,i,rs(Z,ot))}const j=[{tier:0,k:22},{tier:1,k:17},{tier:2,k:12}];for(let D=0;D<g(6e3);D++){const A=j[i.int(j.length)],G=Na[A.tier],V=i.between(0,ce),Z=Math.abs(Math.sin(V*A.k+A.tier*1.3)+.35*Math.sin(V*A.k*2.7)),ot=Math.min(G.y1-G.y0-.25,.22+1.05*Math.pow(Z,1.35)),pt=Math.pow(i.rand(),1.5),q=G.y1-.02-pt*ot,J=G.r+.06+.025*Math.sin(V*A.k*2+pt*3)+i.normal(0,.022),it=J*Math.cos(V),et=J*Math.sin(V),ct=i.between(.82,1.14)*(1-.22*pt);m(it,q,et,2,ct,.2,i.between(.05,.085),8,0,i,rs(it,et))}const X=()=>{if(i.rand()<.42){const pt=C(),[q,J,it]=P[pt],et=i.between(0,ce),ct=Math.sqrt(i.between(q*q,J*J));return{x:ct*Math.cos(et),y:it+.08,z:ct*Math.sin(et)}}const A=w(),G=Na[A],V=i.between(0,ce),Z=i.between(G.y0+.1,G.y1-.05),ot=G.r+.09;return{x:ot*Math.cos(V),y:Z,z:ot*Math.sin(V)}};for(let D=0;D<g(430);D++){const A=X(),G=i.pick([4,1,0,2],[.4,.28,.18,.14]),V=i.rand()<.12?i.between(.3,.4):i.between(.14,.26);m(A.x,A.y,A.z,G,1.2,.2,V,11,i.between(.15,.8),i,rs(A.x,A.z))}for(let D=0;D<g(560);D++){const A=X(),G=i.pick([4,1,0,2],[.38,.3,.18,.14]);m(A.x,A.y,A.z,G,i.between(1.15,1.75),.15,i.between(.12,.18),19,0,i,rs(A.x,A.z))}for(let D=0;D<g(90);D++){const A=X(),G=i.pick([2,4,0]);m(A.x,A.y,A.z,G,1.35,.25,i.between(.3,.56),10,i.between(.2,1.3),i,rs(A.x,A.z))}for(let D=0;D<g(140);D++){const A=i.between(3.5,15),G=i.between(0,ce),V=i.pick([4,0,1],[.45,.3,.25]);m(A*Math.cos(G),i.between(.05,.18),A*Math.sin(G),V,1.2,.2,i.between(.24,.48),10,i.between(.2,1.2))}for(let D=0;D<Fr;D++){const A=co+(D+.5)*Zs,G=Math.cos(A)*dl,V=Math.sin(A)*dl;for(let Z=0;Z<g(130);Z++){const ot=Math.pow(i.rand(),.82),q=.125*Math.sin(Math.PI*Math.pow(ot,.72))*Math.sqrt(i.rand())*.92,J=i.between(0,ce),it=i.rand()<.4,et=it?2:0,ct=it?i.between(2.6,3.4):i.between(1.5,2.1),wt=it?i.between(.1,.145):i.between(.14,.22);m(G+q*Math.cos(J),Ur+ot*.48,V+q*Math.sin(J),et,ct,.1,wt,16,i.between(.1,1),i,D,D)}for(let Z=0;Z<g(4);Z++)m(G+i.normal(0,.05),Ur+.22+i.normal(0,.05),V+i.normal(0,.05),1,i.between(.22,.34),.1,i.between(.55,.85),17,i.between(.2,.9),i,D,D);for(let Z=0;Z<g(34);Z++){const ot=i.between(0,ce),pt=i.between(0,.055);m(G+pt*Math.cos(ot),Ur+.26+i.between(-.04,.05),V+pt*Math.sin(ot),0,i.between(.62,1),.1,i.between(.16,.3),18,i.between(.2,1),i,D,D)}}for(let D=0;D<g(18e3);D++){const A=i.pick([0,2,1],[.43,.32,.25]);m(i.between(-45,45),i.between(-7,33),i.between(-45,45),A,i.between(.45,1.15),.15,i.between(.09,.216),4)}for(let D=0;D<g(3200);D++){const A=i.pick([4,1,0,2],[.32,.26,.24,.18]);m(i.between(-18,18),i.between(-4,27),i.between(-18,18),A,i.between(.8,1.35),.2,i.between(.1125,.275),5,i.between(.35,.95))}for(let D=0;D<g(65);D++){const A=i.pick([0,2,1],[.42,.32,.26]);m(i.between(-16,16),i.between(-3,20),i.between(-10,12),A,.26,.15,i.between(.5,1.12),12,i.between(.35,.85))}for(let D=0;D<g(8e3);D++){let A=Math.sqrt(s.between(14.44,272.25));const G=s.between(0,ce),V=s.between(.65,1.15)*(1-hi((A-10.5)/6.5));A+=.1*Math.pow(Math.max(0,A-10),2);const Z=s.pick([4,2,1],[.44,.3,.26]);m(A*Math.cos(G),s.between(.025,.1),A*Math.sin(G),Z,V,.2,s.between(.105,.22),13,0,s)}for(let D=0;D<g(4e3);D++){const A=Math.sqrt(s.between(49,484)),G=s.between(0,ce),V=-Math.log(Math.max(1e-7,s.rand()))+.08,Z=(1-hi((A-10)/13))*Math.exp(-V*.13),ot=s.pick([0,2,1],[.45,.3,.25]);m(A*Math.cos(G),V,A*Math.sin(G),ot,Z*s.between(.38,.82),.15,s.between(.085,.205),14,s.between(.2,.65),s)}return this.particleCount=r.length/3+1,this.uniforms.u_densityNormalizer.value=Vo(Math.pow(.75/t,.55),.75,2.15),this.uniforms.u_sizeBoost.value=e,this.geometry.setAttribute("position",new Ht(r,3)),this.geometry.setAttribute("aScatterPos",new Ht(o,3)),this.geometry.setAttribute("aColorSpec",new Ht(a,3)),this.geometry.setAttribute("aSize",new Ht(l,1)),this.geometry.setAttribute("aPhase",new Ht(c,1)),this.geometry.setAttribute("aKind",new Ht(h,1)),this.geometry.setAttribute("aSpeed",new Ht(u,1)),this.geometry.setAttribute("aSlice",new Ht(d,1)),this.geometry.setAttribute("aCandle",new Ht(f,1)),this.geometry.computeBoundingSphere(),this.particleCount}triggerPulse(t){this.uniforms.u_pulseOrigin.value.copy(t),this.uniforms.u_pulseAge.value=0,this.uniforms.u_pulseStrength.value=1}prepareCountdown(){var t;(t=this.uniforms.u_digits).value??(t.value=$S())}setTreeVisible(t){this.uniforms.u_treeVisible.value=t,this.starPoints.visible=t,this.starDepthPoints.visible=t,this.decorPoints.visible=t}setCandleExt(t){const e=this.uniforms.u_candleExt.value;for(let i=0;i<Fr;i++)e[i]=t[i]||0}setSliceProgress(t){const e=this.uniforms.u_sliceProg.value;for(let i=0;i<vs;i++)e[i]=t[i]||0}setLitCount(t){this.starUniforms.u_litCount.value=Vo(t,0,1)}update(t,e,i,s,r=1,o=-1,a=0){this.uniforms.u_time.value=e,this.uniforms.u_pixelScale.value=i,this.uniforms.u_scatter.value=s,this.uniforms.u_intro.value=r,this.uniforms.u_countdown.value=o,this.uniforms.u_countdownRestore.value=a,this.starUniforms.u_time.value=e,this.starUniforms.u_pixelScale.value=i,this.starUniforms.u_scatter.value=s,this.starUniforms.u_intro.value=r,this.starUniforms.u_countdownVisibility.value=1-hi(o/.58)*(1-hi(s))*(1-a),this.bigSnowUniforms.u_time.value=e,this.bigSnowUniforms.u_pixelScale.value=i,this.bigSnowUniforms.u_intro.value=r,this.uniforms.u_pulseStrength.value>.001&&(this.uniforms.u_pulseAge.value+=t,this.uniforms.u_pulseAge.value>3.2&&(this.uniforms.u_pulseStrength.value=0))}setLerpedTheme(t,e,i,s){for(let c=0;c<5;c++)this.uniforms.u_palette.value[c].copy(t[c]);s&&this.uniforms.u_skyAtmo.value.copy(s),this.uniforms.u_starCore.value.copy(i),this.starUniforms.u_starBody.value.copy(e),this.starUniforms.u_starCore.value.copy(i);const r=t[2],o=Math.max(1,r.x,r.y,r.z);this.bigSnowUniforms.u_tint.value.set(r.x/o,r.y/o,r.z/o);const a=t[4],l=Math.max(1,a.x,a.y,a.z);this.bigSnowUniforms.u_accent.value.set(a.x/l,a.y/l,a.z/l)}starBodyDepthAtNDC(t,e,i,s,r,o){const a=this.starUniforms,l=hi((a.u_intro.value-.7)/.22)*a.u_countdownVisibility.value;if(l<=.001)return 1/0;const c=this._starHitPoint.fromBufferAttribute(this.starGeometry.getAttribute("position"),0);c.y=Gs.lerp(c.y,V0,hi(a.u_scatter.value)),t.updateMatrixWorld(),this.starPoints.localToWorld(c).applyMatrix4(t.matrixWorldInverse);const h=-c.z;if(h<t.near||h>t.far)return 1/0;c.applyMatrix4(t.projectionMatrix);const u=l*(1+.24*Math.sin(Math.PI*l)),d=Vo(H0*nu*a.u_pixelScale.value*u/Math.max(h,.1),2,Math.min(W0,o)),f=nu/(d*JS),g=(e-c.x)*s*f,_=(i-c.y)*r*f;if(Math.abs(g)>1||Math.abs(_)>1)return 1/0;let m=!1;for(let p=0;p<Ba.length;p++){const[S,x]=Ba[p],[v,R]=Ba[(p+1)%Ba.length];x>_!=R>_&&g<S+(v-S)*(_-x)/(R-x)&&(m=!m)}return m?h:1/0}dispose(){var t;(t=this.uniforms.u_digits.value)==null||t.dispose(),this.geometry.dispose(),this.material.dispose(),this.decorMaterial.dispose(),this.starGeometry.dispose(),this.starMaterial.dispose(),this.starDepthPoints.material.dispose(),this.bigSnowGeometry.dispose(),this.bigSnowMaterial.dispose()}}const nM=`
uniform float u_time;

attribute float aEdge;
attribute float aProgress;

out float v_edge;
out float v_progress;
out float v_facing;

void main() {
  vec3 p = position;
  float a = u_time * 0.065;
  float c = cos(a);
  float s = sin(a);
  p.xz = mat2(c, -s, s, c) * p.xz;

  vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
  vec4 clip = projectionMatrix * mvPos;
  gl_Position = clip;

  vec4 axisClip = projectionMatrix * vec4(modelViewMatrix[3].xyz + modelViewMatrix[1].xyz * p.y, 1.0);
  v_facing = clamp((axisClip.w - clip.w) / max(length(p.xz), 0.05), -1.0, 1.0);
  v_edge = aEdge;
  v_progress = aProgress;
}
`,iM=`
uniform float u_time;
uniform float u_scatter;
uniform float u_intro;
uniform vec3 u_ribbonColor;

in float v_edge;
in float v_progress;
in float v_facing;

out vec4 fragColor;

void main() {
  float fadeScatter = 1.0 - smoothstep(0.0, 0.48, u_scatter);
  if (fadeScatter <= 0.001) discard;

  float ribbonFront = smoothstep(0.14, 0.78, u_intro);
  float reveal = 1.0 - smoothstep(ribbonFront - 0.06, ribbonFront + 0.01, v_progress);
  if (reveal <= 0.001) discard;

  float center = pow(max(0.0, 1.0 - abs(v_edge)), 0.80);
  float shimmer = 0.84 + 0.16 * sin(v_progress * 200.0 - u_time * 1.6);
  float envelope = smoothstep(0.0, 0.018, v_progress) * (1.0 - smoothstep(0.97, 1.0, v_progress));
  float depth = 0.48 + 0.52 * smoothstep(-0.65, 0.65, v_facing);

  float leadGlow = exp(-pow((v_progress - ribbonFront) * 18.0, 2.0)) * (1.0 - smoothstep(0.74, 0.86, u_intro));

  float c1 = fract(u_time * 0.155);
  float c2 = fract(u_time * 0.155 + 0.5);
  float d1 = v_progress - c1;
  if (d1 > 0.5) d1 -= 1.0; else if (d1 < -0.5) d1 += 1.0;
  float comet1 = exp(-pow(d1 * (d1 > 0.0 ? 34.0 : 11.5), 2.0));

  float d2 = v_progress - c2;
  if (d2 > 0.5) d2 -= 1.0; else if (d2 < -0.5) d2 += 1.0;
  float comet2 = exp(-pow(d2 * (d2 > 0.0 ? 34.0 : 11.5), 2.0)) * 0.72;

  float comet = (comet1 + comet2) * smoothstep(0.85, 1.0, u_intro) * fadeScatter * envelope;

  float intensity = 0.062 * center * shimmer * envelope * fadeScatter * reveal;
  vec3 col = u_ribbonColor * depth * intensity
           + u_ribbonColor * leadGlow * center * 0.18
           + (u_ribbonColor * 0.16 + vec3(0.08, 0.07, 0.05)) * comet * center * depth;

  fragColor = vec4(col, intensity + leadGlow * 0.08 + comet * center * 0.06);
}
`;class sM{constructor(t){this.geometry=this._buildGeometry(),this.uniforms={u_time:{value:0},u_scatter:{value:0},u_intro:{value:0},u_ribbonColor:{value:new U(...t.ribbonColor)}},this.material=new ye({glslVersion:Tn,uniforms:this.uniforms,vertexShader:nM,fragmentShader:iM,transparent:!0,depthWrite:!1,depthTest:!1,side:pn,blending:ii}),this.mesh=new Ee(this.geometry,this.material),this.mesh.frustumCulled=!1}_buildGeometry(){const o=[],a=[],l=[],c=[];for(let u=0;u<2;u++){const d=o.length/3,f=u*Math.PI;for(let g=0;g<760;g++){const _=g/759,m=6.95-(6.95-4.62)*_,p=f+_*Math.PI*2*2.6+.35,S=ZS(_)*(u===0?1:.72),x=Math.cos(p),v=Math.sin(p);for(const R of[-1,1]){const b=m-R*S*.5,w=.23+R*S*.06+.04*Math.sin(_*Math.PI*8+f);o.push(b*x,w,b*v),a.push(R),l.push(_)}}for(let g=0;g<759;g++){const _=d+g*2;c.push(_,_+1,_+2,_+1,_+3,_+2)}}const h=new Fe;return h.setAttribute("position",new Ht(o,3)),h.setAttribute("aEdge",new Ht(a,1)),h.setAttribute("aProgress",new Ht(l,1)),h.setIndex(c),h}update(t,e,i,s=1){this.uniforms.u_time.value=t,this.uniforms.u_scatter.value=e,this.uniforms.u_intro.value=s,this.uniforms.u_ribbonColor.value.copy(i)}dispose(){this.geometry.dispose(),this.material.dispose()}}const ki=600,rM=`
uniform float u_pixelScale;

attribute vec3 aColor;
attribute float aSize;
attribute float aLife;

out vec3 v_color;
out float v_life;

void main() {
  v_color = aColor;
  v_life = aLife;
  if (aLife <= 0.001) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }
  vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
  vec4 clip = projectionMatrix * mvPos;
  gl_Position = clip;
  float sz = aSize * u_pixelScale / max(clip.w, 0.1);
  gl_PointSize = clamp(sz * (0.4 + 0.8 * sin(aLife * 3.14159)), 0.0, 42.0);
}
`,oM=`
in vec3 v_color;
in float v_life;

out vec4 fragColor;

void main() {
  if (v_life <= 0.001) discard;
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float rr = dot(p, p);
  if (rr > 1.0) discard;

  float rays = exp(-abs(p.x) * 20.0) * exp(-abs(p.y) * 2.5)
             + exp(-abs(p.y) * 20.0) * exp(-abs(p.x) * 2.5);
  float glow = 1.05 * exp(-rr * 18.0) + 0.24 * rays;
  float fade = pow(v_life, 0.75);

  fragColor = vec4(v_color * glow * fade, 1.0);
}
`;class aM{constructor(){this.positions=new Float32Array(ki*3),this.velocities=new Float32Array(ki*3),this.colors=new Float32Array(ki*3),this.sizes=new Float32Array(ki),this.ages=new Float32Array(ki),this.maxAges=new Float32Array(ki),this.lives=new Float32Array(ki),this.cursor=0,this.geometry=new Fe,this.geometry.setAttribute("position",new ve(this.positions,3)),this.geometry.setAttribute("aColor",new ve(this.colors,3)),this.geometry.setAttribute("aSize",new ve(this.sizes,1)),this.geometry.setAttribute("aLife",new ve(this.lives,1)),this.uniforms={u_pixelScale:{value:500}},this.material=new ye({glslVersion:Tn,uniforms:this.uniforms,vertexShader:rM,fragmentShader:oM,transparent:!0,depthWrite:!1,depthTest:!1,blending:ii}),this.points=new ms(this.geometry,this.material),this.points.frustumCulled=!1}trigger(t,e){for(let s=0;s<90;s++){const r=this.cursor;this.cursor=(this.cursor+1)%ki;const o=r*3;this.positions[o]=t.x+(Math.random()-.5)*.25,this.positions[o+1]=t.y+(Math.random()-.5)*.25,this.positions[o+2]=t.z+(Math.random()-.5)*.25;const a=Math.random()*Math.PI*2,l=Math.acos(2*Math.random()-1),c=1.6+Math.random()*4.2;this.velocities[o]=Math.sin(l)*Math.cos(a)*c,this.velocities[o+1]=Math.cos(l)*c*.85+.85,this.velocities[o+2]=Math.sin(l)*Math.sin(a)*c;const h=e[s%e.length];this.colors[o]=h[0],this.colors[o+1]=h[1],this.colors[o+2]=h[2],this.sizes[r]=.2+Math.random()*.34,this.ages[r]=0,this.maxAges[r]=.75+Math.random()*.85,this.lives[r]=1}this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.aColor.needsUpdate=!0,this.geometry.attributes.aSize.needsUpdate=!0,this.geometry.attributes.aLife.needsUpdate=!0}update(t,e){this.uniforms.u_pixelScale.value=e;let i=!1;for(let s=0;s<ki;s++){if(this.lives[s]<=0)continue;i=!0,this.ages[s]+=t;const r=this.ages[s]/this.maxAges[s];if(r>=1){this.lives[s]=0;continue}this.lives[s]=1-r;const o=s*3,a=Math.exp(-t*2.1);this.velocities[o]*=a,this.velocities[o+1]=this.velocities[o+1]*a-.75*t,this.velocities[o+2]*=a,this.positions[o]+=this.velocities[o]*t,this.positions[o+1]+=this.velocities[o+1]*t,this.positions[o+2]+=this.velocities[o+2]*t}i&&(this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.aLife.needsUpdate=!0)}dispose(){this.geometry.dispose(),this.material.dispose()}}const lM=`
out vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,cM=`
uniform vec3 u_color;
uniform float u_opacity;
in vec2 vUv;
out vec4 fragColor;

void main() {
  float side = (vUv.y - 0.5) * 2.0;
  float along = clamp(vUv.x, 0.0, 1.0);
  float headGlow = exp(-pow((along - 0.94) * 18.0, 2.0)) * exp(-side * side * 5.0);
  float tail = pow(along, 2.3) * smoothstep(0.0, 0.12, along);
  float core = exp(-side * side * (10.5 - 5.5 * along));
  vec3 col = u_color * (tail * core * 0.72 + headGlow * 1.1)
           + vec3(1.0, 0.96, 0.90) * (headGlow * 1.45 + tail * core * 0.35 * pow(along, 4.0));
  fragColor = vec4(col * u_opacity, 1.0);
}
`;class hM{constructor(t=3.5){this.positions=new Float32Array(12),this.geometry=new Fe,this.posAttr=new ve(this.positions,3),this.posAttr.setUsage(o2),this.geometry.setAttribute("position",this.posAttr),this.geometry.setAttribute("uv",new ve(new Float32Array([0,0,0,1,1,0,1,1]),2)),this.geometry.setIndex([0,1,2,2,1,3]),this.uniforms={u_color:{value:new U(1,.9,.7)},u_opacity:{value:0}},this.material=new ye({glslVersion:Tn,uniforms:this.uniforms,vertexShader:lM,fragmentShader:cM,transparent:!0,depthWrite:!1,depthTest:!1,side:pn,blending:ii}),this.mesh=new Ee(this.geometry,this.material),this.mesh.frustumCulled=!1,this.mesh.visible=!1,this.active=!1,this.cooldown=t,this.age=0,this.duration=1.4,this.speed=24,this.trailLength=16,this.halfWidth=.22,this.startPos=new U,this.dir=new U,this._head=new U,this._tail=new U,this._forwardXZ=new U,this._rightXZ=new U,this._viewDir=new U,this._side=new U}_spawn(t){this._forwardXZ.set(-t.position.x,0,-t.position.z),this._forwardXZ.lengthSq()<1e-4?this._forwardXZ.set(0,0,-1):this._forwardXZ.normalize(),this._rightXZ.set(-this._forwardXZ.z,0,this._forwardXZ.x);const e=26+Math.random()*11,i=Math.random()<.5?1:-1,s=i*(7+Math.random()*9),r=11.5+Math.random()*7.5;this.startPos.copy(this._forwardXZ).multiplyScalar(e).addScaledVector(this._rightXZ,s),this.startPos.y=r;const o=-i*(15+Math.random()*11),a=-(5+Math.random()*4.5),l=(Math.random()-.5)*6;this.dir.set(0,a,0).addScaledVector(this._rightXZ,o).addScaledVector(this._forwardXZ,l).normalize(),this.duration=1.2+Math.random()*.45,this.speed=21+Math.random()*9,this.trailLength=13+Math.random()*6,this.halfWidth=.18+Math.random()*.08,this.age=0,this.active=!0,this.mesh.visible=!0}update(t,e,i,s){if(i<.98){this.mesh.visible=!1;return}if(!this.active){if(this.cooldown-=t,this.cooldown>0)return;this._spawn(e)}this.age+=t;const r=this.age/this.duration;if(r>=1){this.active=!1,this.mesh.visible=!1,this.cooldown=6.5+Math.random()*5;return}const o=Math.min(1,r/.15),a=1-Math.max(0,Math.min(1,(r-.65)/.35)),l=o*o*a*a;s&&this.uniforms.u_color.value.copy(s),this.uniforms.u_opacity.value=l*.95;const c=this.speed*this.age;this._head.copy(this.startPos).addScaledVector(this.dir,c);const h=Math.min(this.trailLength,c*.85+.6);this._tail.copy(this._head).addScaledVector(this.dir,-h),this._viewDir.subVectors(e.position,this._head).normalize(),this._side.crossVectors(this.dir,this._viewDir),this._side.lengthSq()<1e-6?this._side.set(0,1,0):this._side.normalize(),this._side.multiplyScalar(this.halfWidth);const u=this.positions;u[0]=this._tail.x-this._side.x,u[1]=this._tail.y-this._side.y,u[2]=this._tail.z-this._side.z,u[3]=this._tail.x+this._side.x,u[4]=this._tail.y+this._side.y,u[5]=this._tail.z+this._side.z,u[6]=this._head.x-this._side.x,u[7]=this._head.y-this._side.y,u[8]=this._head.z-this._side.z,u[9]=this._head.x+this._side.x,u[10]=this._head.y+this._side.y,u[11]=this._head.z+this._side.z,this.posAttr.needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose()}}const ks=(n,t,e)=>Math.max(t,Math.min(e,n)),Oa=(n,t,e)=>{const i=ks((e-n)/(t-n),0,1);return i*i*(3-2*i)},uM=2.399963229728653,Po=Math.PI*2,vr=1.2;class dM{constructor(t){this.renderer=t,this.group=new Wn,this.items=[],this.visible=!0,this.anyOpacityVisible=!1,this.themeAccent=new Zt("#f9dda0"),this._camDir=new U,this._targetPos=new U,this._lookDummy=new un,this._projVec=new U,this._worldPos=new U,this._camRight=new U,this._camUp=new U,this._raycaster=new B0,this._pointer=new Vt,this._localRay=new El,this._inverse=new fe,this.photoRadius=.46,this.frameSize=1.24,this.sharedPhotoGeom=new ul(this.photoRadius,64),this.sharedBackGeom=this.sharedPhotoGeom.clone();const e=this.sharedBackGeom.getAttribute("uv");for(let i=0;i<e.count;i++)e.setX(i,1-e.getX(i));this.sharedFrameGeom=new ul(this.frameSize*.5,64),this.sharedFrameTex=this._createLuminousRingTexture(),this.sharedRimGeom=new Vu(.505,.505,.038,64,1,!0),this.sharedRimGeom.rotateX(Math.PI/2),this._sortList=[],this._layoutList=[]}hasVisiblePhotos(){return this.visible&&this.items.length>0}shouldRender(){return this.hasVisiblePhotos()&&this.anyOpacityVisible}setVisible(t){this.visible=!!t,this.visible||(this.anyOpacityVisible=!1,this.group.visible=!1)}setThemeAccent(t){this.themeAccent.set(t);const e=new Zt("#ffffff").lerp(this.themeAccent,.15);for(const i of this.items)i.frameMat.color.copy(e)}_createLuminousRingTexture(){var f,g,_;const s=this.photoRadius/this.frameSize*512-2,r=209,o=document.createElement("canvas");o.width=512,o.height=512;const a=o.getContext("2d",{colorSpace:"srgb"})||o.getContext("2d"),l=a.createRadialGradient(256,256,r-1,256,256,246);l.addColorStop(0,"rgba(255, 220, 151, 0.18)"),l.addColorStop(.45,"rgba(255, 210, 125, 0.06)"),l.addColorStop(1,"rgba(255, 190, 80, 0)"),a.fillStyle=l,a.beginPath(),a.arc(256,256,246,0,Po),a.arc(256,256,r-1,0,Po),a.fill("evenodd"),a.save(),a.beginPath(),a.arc(256,256,r,0,Math.PI*2),a.arc(256,256,s,0,Math.PI*2),a.clip("evenodd");const c=a.createLinearGradient(256-r,256-r,256+r,256+r);c.addColorStop(0,"#f8dfaf"),c.addColorStop(.24,"#d9a85b"),c.addColorStop(.5,"#8f642f"),c.addColorStop(.76,"#ebc587"),c.addColorStop(1,"#a27035"),a.fillStyle=c,a.fillRect(0,0,512,512);const h=(s+r)*.5,u=a.createRadialGradient(256,256,s,256,256,r);u.addColorStop(0,"rgba(255, 237, 194, 0.12)"),u.addColorStop(.58,"rgba(255, 242, 215, 0.31)"),u.addColorStop(1,"rgba(255, 232, 188, 0.10)"),a.strokeStyle=u,a.lineWidth=r-s,a.beginPath(),a.arc(256,256,h,0,Math.PI*2),a.stroke(),a.restore(),a.strokeStyle="rgba(255, 235, 190, 0.66)",a.lineWidth=2,a.beginPath(),a.arc(256,256,r-1.5,0,Math.PI*2),a.stroke(),a.strokeStyle="rgba(255, 229, 179, 0.45)",a.lineWidth=1.5,a.beginPath(),a.arc(256,256,s+2.5,0,Math.PI*2),a.stroke(),a.strokeStyle="rgba(255, 242, 213, 0.58)",a.lineWidth=3,a.lineCap="round",a.beginPath(),a.arc(256,256,r-5,-2.38,-1.72),a.stroke();const d=new BS(o);return d.colorSpace=cn,d.generateMipmaps=!0,d.minFilter=Gi,d.magFilter=mn,d.anisotropy=Math.min(8,((_=(g=(f=this.renderer)==null?void 0:f.capabilities)==null?void 0:g.getMaxAnisotropy)==null?void 0:_.call(g))||4),d}addPhoto({id:t,dataUrl:e}){var m,p,S;if(this.items.some(x=>x.id===t))return;const i=new Wn;i.scale.setScalar(.001),i.visible=!1;const s=new $e;s.colorSpace=cn,s.generateMipmaps=!0,s.minFilter=Gi,s.magFilter=mn,s.anisotropy=Math.min(8,((S=(p=(m=this.renderer)==null?void 0:m.capabilities)==null?void 0:p.getMaxAnisotropy)==null?void 0:S.call(p))||4);const r=new Image;/^https?:\/\//i.test(e)&&(r.crossOrigin="anonymous"),r.onload=()=>{const x=Math.min(r.width,r.height),v=(r.width-x)*.5,R=(r.height-x)*.5,b=Math.min(1536,Math.max(256,x)),w=document.createElement("canvas");w.width=b,w.height=b;const P=w.getContext("2d",{colorSpace:"srgb"})||w.getContext("2d");P?(P.imageSmoothingEnabled=!0,P.imageSmoothingQuality="high",P.drawImage(r,v,R,x,x,0,0,b,b),s.image=w):s.image=r,s.needsUpdate=!0},r.src=e;const o=new Go({map:s,transparent:!0,opacity:1,toneMapped:!1,depthWrite:!1,depthTest:!0}),a=new Ee(this.sharedPhotoGeom,o);a.position.z=.02;const l=new Wn,c=new Go({color:"#a47944",transparent:!0,toneMapped:!1,depthWrite:!1,depthTest:!0}),h=new Ee(this.sharedRimGeom,c),u=new Ee(this.sharedBackGeom,o);u.rotation.y=Math.PI,u.position.z=-a.position.z;const d=new Zt("#ffffff").lerp(this.themeAccent,.15),f=new Go({map:this.sharedFrameTex,color:d,transparent:!0,opacity:0,toneMapped:!1,depthWrite:!1,depthTest:!0,side:pn}),g=new Ee(this.sharedFrameGeom,f);l.add(h,g,u,a),i.add(l),this.group.add(i);const _=(this.items.length*1.618+.37)%1;this.items.push({id:t,dataUrl:e,cardW:1.1,cardH:1.1,cardGroup:i,coin:l,rim:h,back:u,metal:c,frameMesh:g,photoMesh:a,photoMat:o,frameMat:f,tex:s,treeBase:new U,scatterBase:new U,targetPos:new U,screenPos:new Vt,baseScreenPos:new Vt,screenRadius:0,depth:0,phase:_*Math.PI*2,isFocused:!1,flipTime:vr,flipStart:0,currentOpacity:0,sortDepth:0}),this._relayout()}removePhoto(t){const e=this.items.findIndex(s=>s.id===t);if(e===-1)return;const[i]=this.items.splice(e,1);this._disposeItem(i),this._relayout()}clear(){for(const t of this.items)this._disposeItem(t);this.items=[]}_disposeItem(t){this.group.remove(t.cardGroup),t.tex.dispose(),t.photoMat.dispose(),t.frameMat.dispose(),t.metal.dispose()}_relayout(){const t=this.items.length;if(t)for(let e=0;e<t;e++){const i=this.items[e],s=t===1?.44:.16+e/(t-1)*.62,[r,,o]=KS(s),a=r+.18,l=e*uM+.5;i.treeBase.set(a*Math.cos(l),o,a*Math.sin(l));const c=e/t*Math.PI*2+.4,h=6.8+e%3*1.5,u=2.2+e*.618%1*5;i.scatterBase.set(h*Math.cos(c),u,h*Math.sin(c))}}pickNearestToScreenPoint(t,e=0,i=0,s=null,r=1/0){if(!this.items.length)return null;let o=null,a=1/0;for(const l of this.items){if(this.items.length>1&&l.id===s||Number.isFinite(r)&&!l.cardGroup.visible||(l.cardGroup.getWorldPosition(this._worldPos),this._projVec.copy(this._worldPos).project(t),this._projVec.z<-1||this._projVec.z>1))continue;const c=Math.hypot(this._projVec.x-e,this._projVec.y-i);c<=r&&c<a&&(a=c,o=l.id)}return o||(Number.isFinite(r)?null:this.items[0].id)}focusFlipRemaining(t){const e=this.items.find(i=>i.id===t);return e?e.isFocused?vr-e.flipTime:vr:0}pickAtScreenPoint(t,e,i,s,r=0,o=1/0){if(!this.shouldRender()||Math.abs(e)>1||Math.abs(i)>1)return null;t.updateMatrixWorld(),this._raycaster.setFromCamera(this._pointer.set(e,i),t);const a=t.projectionMatrix.elements[5]*s*.5;let l=null,c=1/0,h=null,u=!1;for(const d of this.items){if(!d.cardGroup.visible||d.currentOpacity<.55)continue;d.photoMesh.updateWorldMatrix(!0,!1);const f=d.photoMesh.matrixWorld,g=-this._worldPos.setFromMatrixPosition(f).applyMatrix4(t.matrixWorldInverse).z;if(g<=t.near||g>=t.far)continue;const _=this._localRay.copy(this._raycaster.ray).applyMatrix4(this._inverse.copy(f).invert());if(Math.abs(_.direction.z)<1e-5)continue;const m=-_.origin.z/_.direction.z;if(m<=0)continue;_.at(m,this._worldPos);const p=Math.hypot(this._worldPos.x,this._worldPos.y);if(Number.isFinite(o)&&-this._worldPos.applyMatrix4(f).applyMatrix4(t.matrixWorldInverse).z>o)continue;const S=d.cardGroup.scale.x,x=m*S;p<=this.photoRadius&&x<c?(l=d.id,c=x):r&&p>this.photoRadius&&p<=this.photoRadius+r*g/(a*S)&&(u||(u=h!==null),h=d.id)}return l||(u?null:h)}_spaceCards(t,e,i,s){const r=this._layoutList;r.length=0;const o=t.aspect,a=o<.9;let l=1,c=a?1.22:1;for(const h of this.items){if(h.depth=-this._projVec.copy(h.targetPos).applyMatrix4(t.matrixWorldInverse).z,h.depth<=t.near)continue;const u=h.depth*s;if(this._projVec.copy(h.targetPos).project(t),h.screenPos.set(this._projVec.x*o,this._projVec.y),h.screenRadius=Math.min(.24,this.frameSize*.44*i/u),a){const d=h.screenRadius+.025;l=Math.min(l,(o-d)/Math.max(.01,Math.abs(h.screenPos.x))),c=Math.min(c,(.84-d)/Math.max(.01,Math.abs(h.screenPos.y)))}else if(Math.abs(h.screenPos.x)>o||Math.abs(h.screenPos.y)>1)continue;h.baseScreenPos.copy(h.screenPos),r.push(h)}for(const h of r)h.screenPos.x*=Math.max(0,l),h.screenPos.y*=c;for(let h=0;h<4;h++)for(let u=0;u<r.length;u++){const d=r[u];for(let f=u+1;f<r.length;f++){const g=r[f],_=g.screenPos.x-d.screenPos.x,m=g.screenPos.y-d.screenPos.y,p=d.screenRadius+g.screenRadius+.026,S=Math.hypot(_,m);if(S>=p)continue;const x=(p-S)*.5,v=S>1e-6?_/S*x:x,R=S>1e-6?m/S*x:0;d.screenPos.x=ks(d.screenPos.x-v,-o+d.screenRadius,o-d.screenRadius),d.screenPos.y=ks(d.screenPos.y-R,-1+d.screenRadius,1-d.screenRadius),g.screenPos.x=ks(g.screenPos.x+v,-o+g.screenRadius,o-g.screenRadius),g.screenPos.y=ks(g.screenPos.y+R,-1+g.screenRadius,1-g.screenRadius)}}this._camRight.setFromMatrixColumn(t.matrixWorld,0),this._camUp.setFromMatrixColumn(t.matrixWorld,1);for(const h of r){const u=h.depth*s*e;h.targetPos.addScaledVector(this._camRight,(h.screenPos.x-h.baseScreenPos.x)*u),h.targetPos.addScaledVector(this._camUp,(h.screenPos.y-h.baseScreenPos.y)*u)}}update(t,e,i,s,r,o,a,l=null){if(!this.hasVisiblePhotos())return;const c=Oa(.68,.96,a);if(c<=.001){this.group.visible=!1;return}this.group.visible=!0;const h=Oa(0,1,o),u=Oa(.18,.72,o),d=0,f=Math.cos(d),g=Math.sin(d),_=e*.025,m=Math.cos(_),p=Math.sin(_);i.updateMatrixWorld(),i.getWorldDirection(this._camDir);const S=i.fov*Math.PI/180,x=Math.tan(S*.5);let v=0;this._sortList.length=0;const R=(.05+1.15*u)*c*Math.min(1,.8+i.aspect*.2)*ks(Math.sqrt(14/this.items.length),.76,1);for(const b of this.items){const w=b.treeBase.x*f-b.treeBase.z*g,P=b.treeBase.x*g+b.treeBase.z*f,M=e*.65+b.phase,y=b.scatterBase.x*m-b.scatterBase.z*p+Math.cos(M*.73)*.18,C=b.scatterBase.x*p+b.scatterBase.z*m,I=b.scatterBase.y+Math.sin(M)*.2;b.targetPos.set(w+(y-w)*h,b.treeBase.y+(I-b.treeBase.y)*h,P+(C-P)*h)}u>.01&&this._spaceCards(i,h,R,x);for(const b of this.items){const w=s==="FOCUS"&&b.id===r,P=s==="SCATTER"&&b.id===l,M=w?1:R,y=w?1:(s==="FOCUS"?.16:1)*u*c,C=this._targetPos.copy(b.targetPos);if(w){const X=b.cardW*.5/(.59*x*Math.max(.55,i.aspect)),D=b.cardH*.5/(.51*x),A=ks(Math.max(X,D),1.65,5.8);C.copy(i.position).addScaledVector(this._camDir,A),b.isFocused||(b.flipTime=0,b.flipStart=b.coin.rotation.y%Po)}if(b.isFocused=w,b.flipTime<vr){b.flipTime=Math.min(vr,b.flipTime+t);const X=b.flipTime/vr,D=(2+Math.ceil(b.flipStart/Po))*Po;b.coin.rotation.y=Gs.lerp(b.flipStart,D,Oa(0,1,X)),b.coin.rotation.z=.12*Math.sin(Math.PI*X)}this._lookDummy.position.copy(C),this._lookDummy.lookAt(i.position),w||this._lookDummy.rotateZ(.037*Math.sin(e*.65+b.phase));const I=1-Math.exp(-t*(w?6.2:5.5));b.cardGroup.position.lerp(C,I),b.cardGroup.quaternion.slerp(this._lookDummy.quaternion,I);const F=b.cardGroup.scale.x,z=F+(M-F)*I;b.cardGroup.scale.setScalar(z),b.currentOpacity+=(y-b.currentOpacity)*(1-Math.exp(-t*8)),y===0&&b.currentOpacity<.004&&(b.currentOpacity=0);const j=b.currentOpacity>.004;b.cardGroup.visible=j,j&&(b.photoMat.opacity=b.currentOpacity,b.metal.opacity=b.currentOpacity,b.frameMat.opacity+=(b.currentOpacity*(P?1:.88)-b.frameMat.opacity)*(1-Math.exp(-t*12)),b.sortDepth=w?-1:-this._projVec.copy(b.cardGroup.position).applyMatrix4(i.matrixWorldInverse).z,this._sortList.push(b),v=Math.max(v,b.currentOpacity))}if(this._sortList.length>0){this._sortList.sort((b,w)=>w.sortDepth-b.sortDepth);for(let b=0;b<this._sortList.length;b++){const w=this._sortList[b],P=b*4;w.rim.renderOrder=P,w.frameMesh.renderOrder=P+1,w.back.renderOrder=P+2,w.photoMesh.renderOrder=P+3}}this.anyOpacityVisible=v>.004,this.group.visible=this.anyOpacityVisible}dispose(){this.clear(),this.sharedPhotoGeom.dispose(),this.sharedBackGeom.dispose(),this.sharedFrameGeom.dispose(),this.sharedFrameTex.dispose(),this.sharedRimGeom.dispose()}}const Hu=8,X0=36,fM=2*Hu*Math.tan(Gs.degToRad(X0/2)),iu=4.55,kr=.64,pM=1,q0=1.2,su=228,za=6,mM=[.5,.5,.9,.82],gM={2:[[.46,.285,.84,.39],[.54,.715,.84,.39]],3:[[.49,.5,.84,.265],[.46,.2,.84,.265],[.54,.79,.84,.265]]},_M={2:[[.25,.5,.44,.8],[.75,.5,.44,.8]],3:[[.5,.5,.32,.78],[.165,.47,.3,.78],[.835,.53,.3,.78]]},vM=[.5,.5,.92,.9],yM={2:[[.49,.265,.9,.43],[.51,.735,.9,.43]],3:[[.5,.5,.9,.288],[.49,.182,.9,.288],[.51,.818,.9,.288]]},xM={2:[[.25,.5,.453,.89],[.75,.5,.453,.89]],3:[[.5,.5,.32,.89],[.164,.5,.302,.89],[.836,.5,.302,.89]]},SM=[[],[1],[2],[1,2],[1,2,1],[2,1,2]];function MM(n,t,e,i,s=1,r=!1){const c=n/t<q0?r?yM:gM:r?xM:_M,h=r?vM:mM,[u,d,f,g]=s===1?h:c[s][i],_=Math.min(n*f,t*g*e);return{x:n*u,y:t*d,width:_,height:_/e}}function bM(n,t,e){const i=[],s=[],r=[];for(let o=0;o<e;o++)for(let a=0;a<t;a++){const l=(o*t+a)*4,c=n[l+3]/255;if(c<.08)continue;const h=(a+.5)/t-.5,u=.5-(o+.5)/e,d=Math.sin((l+1)*12.9898)*43758.5453;i.push(h,u,d-Math.floor(d)),s.push(n[l]/255,n[l+1]/255,n[l+2]/255),r.push(c)}return{positions:new Float32Array(i),colors:new Float32Array(s),opacity:new Float32Array(r),aspect:t/e,width:t,height:e}}async function EM(n){const t=new Image;/^https?:\/\//i.test(n)&&(t.crossOrigin="anonymous"),t.src=n,await t.decode();const e=t.naturalWidth,i=t.naturalHeight,s=Math.min(310/Math.max(e,i),Math.sqrt(38e3/(e*i))),r=document.createElement("canvas");r.width=Math.max(1,Math.round(e*s)),r.height=Math.max(1,Math.round(i*s));const o=r.getContext("2d",{willReadFrequently:!0});o.drawImage(t,0,0,r.width,r.height);const{data:a}=o.getImageData(0,0,r.width,r.height),l=bM(a,r.width,r.height);return l.aspect=e/i,l.source=t,l}const wM=`
uniform float u_age;
uniform float u_size;
uniform float u_motion;
uniform float u_detail;
uniform vec2 u_extent;
attribute vec3 aColor;
attribute float aOpacity;
varying vec3 v_color;
varying float v_alpha;

void main() {
  float seed = position.z;
  float form = smoothstep(${kr}, 1.72, u_age);
  float release = smoothstep(3.20 + seed * 0.22, ${iu}, u_age);
  float burst = sin(form * 3.14159265);
  vec2 uv = position.xy;
  vec2 direction = normalize(uv + vec2(0.001));
  vec2 tremble = vec2(sin(seed * 73.0 + u_age * 3.0), cos(seed * 47.0 + u_age * 2.4));
  vec2 spread = uv * (mix(0.14, 1.0, form) + (0.28 * burst + 0.11 * release) * u_motion);
  spread += (direction * (seed - 0.35) * 0.12 * burst
    + tremble * (mix(0.003, 0.00045, u_detail) + 0.014 * release)) * u_motion;
  spread.y -= 0.06 * release * u_motion;
  float luma = dot(aColor, vec3(0.2126, 0.7152, 0.0722));
  float relief = (0.17 * luma + 0.045 * (seed - 0.5)) * mix(1.0, 0.10, u_detail)
    + 0.16 * burst * (seed - 0.5);
  vec3 p = vec3(spread * u_extent, relief * min(u_extent.x, u_extent.y));
  float turn = 0.15 * sin(u_age * 1.2) * u_motion * (1.0 - u_detail);
  p.xz = mat2(cos(turn), -sin(turn), sin(turn), cos(turn)) * p.xz;
  vec4 view = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * view;
  gl_PointSize = clamp(u_size * (${Hu}.0 / -view.z) * (0.81 + 0.33 * seed), 1.0, 5.0);
  vec2 edgeUv = abs(uv);
  float edge = max(edgeUv.x, edgeUv.y) + 0.10 * min(edgeUv.x, edgeUv.y);
  v_alpha = aOpacity * smoothstep(${kr}, 1.24, u_age) * (1.0 - release) * mix(1.0, 0.52, u_detail);
  v_alpha *= 1.0 - smoothstep(0.37, 0.51, edge + 0.045 * (seed - 0.5));
  vec3 litColor = clamp(aColor * (1.08 + 0.12 * seed) + vec3(0.035), 0.0, 1.0);
  v_color = mix(litColor, aColor, u_detail);
}
`,TM=`
uniform float u_age;
uniform float u_sparkSize;
uniform float u_motion;
uniform vec2 u_extent;
uniform vec2 u_sparkExtent;
uniform vec3 u_accent;
varying vec3 v_color;
varying float v_alpha;

void main() {
  float i = position.x;
  float tail = position.y;
  float seed = fract(sin(i * 17.483 + 0.5) * 47531.33);
  float cooling = fract(sin(i * 41.231 + 2.17) * 46271.71);
  float angle = i * 2.399963;
  float size = 1.0;
  vec3 p;
  if (u_age < ${kr}) {
    float trail = max(0.0, u_age - i * 0.013);
    float t = clamp(trail / ${kr}, 0.0, 1.0);
    p = vec3((1.0 - t) * 0.11 + sin(t * 5.0) * 0.024 * (1.0 - t),
      mix(-0.57, 0.0, 1.0 - pow(1.0 - t, 1.45)), (seed - 0.5) * 0.1);
    p.xy *= u_extent;
    v_alpha = (1.0 - i / 25.0) * step(i, 24.0) * step(tail, 0.0) * smoothstep(0.0, 0.08, trail);
    size = 2.0 - min(i, 25.0) * 0.032;
  } else {
    // 尾迹沿同一条飞行轨迹错时采样。火星受阻减速，随后略向下坠。
    float t = u_age - ${kr} - seed * 0.075 - tail * (0.22 + 0.15 * cooling);
    float flight = max(0.0, t);
    float radius = (1.0 - exp(-2.9 * flight)) * (0.57 + 0.39 * seed) * mix(0.70, 1.0, u_motion);
    float z = 1.0 - 2.0 * (i + 0.5) / ${su}.0;
    float planar = sqrt(max(0.0, 1.0 - z * z));
    p = vec3(vec2(cos(angle), sin(angle)) * planar, z * 0.26) * radius;
    p.y -= min(0.13, 0.026 * flight * flight) * u_motion;
    p.xy *= u_sparkExtent;

    float lifetime = 1.60 + 1.80 * cooling;
    float heat = 1.0 - smoothstep(0.23, lifetime, flight);
    vec2 photoDistance = abs(2.0 * p.xy / max(u_extent, vec2(0.001)));
    float outside = smoothstep(0.66, 1.02, max(photoDistance.x, photoDistance.y));
    float clearCenter = mix(1.0, mix(0.025, 1.0, outside), smoothstep(0.92, 1.84, u_age));
    v_alpha = smoothstep(0.0, 0.085, t) * heat * pow(1.0 - tail, 1.65) * clearCenter;
    v_alpha *= 0.86 + 0.14 * sin(i + u_age * 11.0);
    size = (0.65 + 0.74 * seed) * mix(1.0, 0.52, tail) * (0.53 + 0.47 * heat);
  }
  p.z *= min(u_sparkExtent.x, u_sparkExtent.y) * u_motion;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  gl_PointSize = clamp(size * u_sparkSize, 1.0, 6.0);
  float heatTint = 1.0 - smoothstep(0.85, 2.8, u_age);
  vec3 ember = mix(u_accent, vec3(1.0, 0.52, 0.23), 0.46);
  v_color = mix(ember, vec3(1.0, 0.94, 0.78), heatTint * (0.55 + seed * 0.45));
  v_alpha *= mix(0.4, 1.0, u_motion);
}
`,AM=`
varying vec3 v_color;
varying float v_alpha;
void main() {
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float alpha = v_alpha * (1.0 - smoothstep(0.25, 1.0, dot(p, p)));
  if (alpha < 0.008) discard;
  gl_FragColor = vec4(v_color, alpha);
}
`,ip=`
varying vec2 v_uv;
void main() { v_uv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
`,CM=`
uniform sampler2D u_image;
uniform float u_detail;
varying vec2 v_uv;

void main() {
  vec4 photo = texture2D(u_image, v_uv);
  vec2 p = abs(v_uv * 2.0 - 1.0);
  float edge = 1.0 - smoothstep(0.68, 0.995, max(p.x, p.y) + 0.08 * min(p.x, p.y));
  float grain = fract(52.9829189 * fract(dot(floor(gl_FragCoord.xy), vec2(0.06711056, 0.00583715))));
  gl_FragColor = vec4(photo.rgb, photo.a * u_detail * edge * (0.90 + 0.08 * grain));
}
`;class PM{constructor(){this.shot=null,this.stage=new Wn,this.stage.visible=!1,this.uniforms={u_age:{value:0},u_extent:{value:new Vt},u_size:{value:2},u_sparkSize:{value:3},u_sparkExtent:{value:new Vt},u_motion:{value:1},u_detail:{value:0},u_accent:{value:new Zt}};const t=i=>new ye({uniforms:this.uniforms,vertexShader:i,fragmentShader:AM,transparent:!0,depthTest:!1,depthWrite:!1});this.photo=new ms(new Fe,t(wM)),this.sparks=new ms(new Fe,t(TM)),this.sparks.material.blending=ii;const e=new Float32Array(su*za*3);for(let i=0;i<su;i++)for(let s=0;s<za;s++){const r=(i*za+s)*3;e[r]=i,e[r+1]=s/za}this.sparks.geometry.setAttribute("position",new ve(e,3)),this.backdrop=new Ee(new Ss(1,1),new ye({uniforms:{u_age:this.uniforms.u_age},vertexShader:ip,fragmentShader:`
        uniform float u_age;
        varying vec2 v_uv;
        void main() {
          vec2 p = abs(v_uv * 2.0 - 1.0);
          float edge = 1.0 - smoothstep(0.56, 1.0, max(p.x, p.y) + 0.16 * min(p.x, p.y));
          float reveal = smoothstep(0.75, 1.5, u_age) * (1.0 - smoothstep(3.24, ${iu}, u_age));
          gl_FragColor = vec4(0.009, 0.013, 0.023, edge * reveal * 0.78);
        }
      `,transparent:!0,depthTest:!1,depthWrite:!1})),this.detail=new Ee(new Ss(1,1),new ye({uniforms:{u_detail:this.uniforms.u_detail,u_image:{value:null}},vertexShader:ip,fragmentShader:CM,transparent:!0,depthTest:!1,depthWrite:!1})),this.detail.visible=!1,this.photo.frustumCulled=!1,this.sparks.frustumCulled=!1,this.detail.renderOrder=1,this.photo.renderOrder=2,this.sparks.renderOrder=3,this.stage.add(this.backdrop,this.detail,this.photo,this.sparks)}clear(){var e;if(!this.shot)return;this.shot=null,this.stage.visible=!1,this.photo.geometry.dispose(),this.photo.geometry=new Fe;const t=this.detail.material.uniforms.u_image;(e=t.value)==null||e.dispose(),t.value=null,this.detail.visible=!1}start(t,e){if(this.uniforms.u_motion.value=e?0:1,this.photo.geometry.setAttribute("position",new ve(t.positions,3)),this.photo.geometry.setAttribute("aColor",new ve(t.colors,3)),this.photo.geometry.setAttribute("aOpacity",new ve(t.opacity,1)),t.source){const i=new $e(t.source);i.needsUpdate=!0,this.detail.material.uniforms.u_image.value=i}this.shot={age:0,aspect:t.aspect,cols:t.width,rows:t.height,launched:!1,bursted:!1}}update(t,e,i,s,r,o,a,l){const c=this.shot;if(!c)return!1;if(c.age+=t,c.age>=iu)return this.clear(),!1;const h=MM(e,i,c.aspect,r,o,a),u=e>0?Math.max(-.75,Math.min(.75,(h.x/e-.5)*1.5)):0;c.launched||(c.launched=!0,l==null||l("launch",{pan:u,big:o===1})),c.age>=kr&&!c.bursted&&(c.bursted=!0,l==null||l("burst",{pan:u,big:o===1}));const d=fM/i,f=e/i<q0,g=f?e/2:e/(2*o),_=f&&o>1?i/(2*o):i*.43;return this.stage.position.set((h.x-e*.5)*d,(i*.5-h.y)*d,0),this.uniforms.u_extent.value.set(h.width*d,h.height*d),this.uniforms.u_sparkExtent.value.set(Math.min(h.x,e-h.x,g)*.94*d,Math.min(Math.min(h.y,i-h.y)*.94,_)*d),this.uniforms.u_sparkSize.value=Gs.clamp(i/240,2.3,4.6),this.uniforms.u_age.value=c.age,this.uniforms.u_size.value=Math.max(1.15,Math.min(h.width/c.cols,h.height/c.rows)*1.58),this.uniforms.u_accent.value.set(s).convertLinearToSRGB(),this.backdrop.scale.set(1.08*h.width*d,1.08*h.height*d,1),this.uniforms.u_detail.value=Gs.smoothstep(c.age,1.52,2.02)*(1-Gs.smoothstep(c.age,3.1,3.62)),this.detail.scale.set(h.width*d,h.height*d,1),this.detail.visible=this.uniforms.u_detail.value>.001&&this.detail.material.uniforms.u_image.value!==null,this.stage.visible=!0,!0}dispose(){for(const t of[this.backdrop,this.detail,this.photo,this.sparks])t.geometry.dispose(),t.material.dispose()}}class RM{constructor(t=()=>{},e=EM,i=r=>r(),s=()=>{}){this.onChange=t,this.decode=e,this.playWithoutPhotos=i,this.onSound=s,this.run=null,this.slots=[],this.scene=new Tr,this.scene.visible=!1,this.camera=new wn(X0,1,.1,30),this.camera.position.z=Hu}get playing(){return this.run!==null}get hasPhotos(){var t;return!!((t=this.run)!=null&&t.photos.length)}start(t,e=!1,i=!1){if(this.playing)return!1;const s=i?[]:null;if(s){for(let a=t.length;a>=6;a-=6)s.push(1,2,3);s.push(...SM[t.length%6])}const r=s?Math.max(0,...s):Math.min(3,Math.ceil(t.length/6));for(;this.slots.length<r;){const a=new PM;this.slots.push(a),this.scene.add(a.stage)}const o={photos:[...t],slots:this.slots.slice(0,r),reducedMotion:e,index:0,shown:0,pending:[],groupSizes:s,group:null,loading:!1,launchDelay:0,plainStarted:!1};return this.run=o,this.onChange(!0),r&&this._loadNext(o),!0}stop(t="stopped"){if(!this.run)return;const{slots:e}=this.run,i=t==="completed"?{hadPhotos:this.hasPhotos}:void 0;this.run=null,this.scene.visible=!1;for(const s of e)s.clear();this.onChange(!1,t==="failed",i)}async _loadNext(t){t.loading=!0;const e=t.groupSizes?t.groupSizes.shift():1;for(;this.run===t&&t.pending.length<e&&t.index<t.photos.length;){let i;try{i=await this.decode(t.photos[t.index++])}catch{continue}this.run!==t||!i.positions.length||t.pending.push(i)}t.loading=!1,this.run===t&&!t.pending.length&&!t.group&&!this.scene.visible&&this.stop(t.shown>0?"completed":"failed")}update(t,e,i,s,r="#ffcf87"){var u,d;const o=this.run;if(!o||!e)return;if(!this.hasPhotos){o.plainStarted||(o.plainStarted=!0,this.playWithoutPhotos(()=>{this.run===o&&this.stop("completed")}));return}const a=!!o.groupSizes;a&&!o.group&&!o.loading&&o.pending.length&&(o.group={photos:o.pending,size:o.pending.length},o.pending=[]);const l=((u=o.group)==null?void 0:u.size)??o.slots.length,c=a?(d=o.group)==null?void 0:d.photos:o.pending;if(o.launchDelay=Math.max(0,o.launchDelay-t),c!=null&&c.length&&o.launchDelay===0){const f=o.slots.find(g=>!g.shot);f&&(f.start(c.shift(),o.reducedMotion),o.launchDelay=l>1?pM:0,o.shown++)}let h=!1;for(const[f,g]of o.slots.entries())g.update(t,i,s,r,f,l,a,this.onSound)&&(h=!0);!h&&o.group&&!o.group.photos.length&&(o.group=null),this.scene.visible=h,h&&this.camera.aspect!==i/s&&(this.camera.aspect=i/s,this.camera.updateProjectionMatrix()),!o.loading&&!o.pending.length&&(a||l>1||!h)&&(o.index<o.photos.length?this._loadNext(o):!h&&!o.group&&this.stop(o.shown>0?"completed":"failed"))}dispose(){this.stop();for(const t of this.slots)t.dispose()}}const LM=`
out vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,IM=`
uniform float u_intensity;
uniform float u_time;
in vec2 vUv;
out vec4 fragColor;

void main() {
  float across = (vUv.x - 0.5) * 2.0;
  float core = exp(-across * across * 15.0);
  float edge = exp(-across * across * 3.2) * 0.35;
  float along = smoothstep(0.0, 0.12, vUv.y) * (1.0 - smoothstep(0.84, 1.0, vUv.y));
  float shimmer = 0.82 + 0.18 * sin(vUv.y * 42.0 - u_time * 26.0);
  vec3 col = vec3(1.0, 0.86, 0.58) * (core * 1.55 + edge) * along * shimmer * u_intensity;
  col += vec3(1.0, 0.97, 0.9) * core * core * along * u_intensity * 0.6;
  fragColor = vec4(max(col, vec3(0.0)), 1.0);
}
`;class DM{constructor(){this.group=new Wn,this.group.visible=!1,this.active=!1,this.start=0,this.duration=.42,this.radius=1.9,this.dir=new U(1,0,0),this.uniforms={u_intensity:{value:0},u_time:{value:0}},this.geometry=new Ss(.62,7.2,1,1),this.material=new ye({glslVersion:Tn,uniforms:this.uniforms,vertexShader:LM,fragmentShader:IM,transparent:!0,depthWrite:!1,depthTest:!1,side:pn,blending:ii});const t=new Ee(this.geometry,this.material),e=new Ee(this.geometry,this.material);e.rotation.y=Math.PI/2,t.frustumCulled=!1,e.frustumCulled=!1,this.group.add(t,e)}play(t,e,i,s=1.9){this.active=!0,this.start=t,this.radius=s,this.dir.set(e,0,i),this.group.rotation.y=-Math.atan2(i,e),this.group.visible=!0}cancel(){this.active=!1,this.group.visible=!1,this.uniforms.u_intensity.value=0}update(t,e=!1){if(!this.active)return;if(e){this.group.visible=!1;return}const i=(t-this.start)/this.duration;if(i>=1){this.cancel();return}const s=Math.max(0,i),o=8.1-(1-(1-s)*(1-s))*7.7;this.group.position.set(this.dir.x*this.radius,o,this.dir.z*this.radius);const a=Math.sin(Math.min(1,s*1.12)*Math.PI);this.uniforms.u_intensity.value=.45+a,this.uniforms.u_time.value=t,this.group.visible=!0}dispose(){this.geometry.dispose(),this.material.dispose()}}const gn=Math.PI*2,sp=re.sliceBase,Bn=re.sliceStep,Ga=re.sliceCount,hs=qn.tierRadii,_i=qn.tierTops,us=[qn.tierBottom,_i[0],_i[1]],rp=4.92,FM=.29,op=qn.tierBottom,yr=hs.map((n,t)=>({r:n,y0:us[t],y1:_i[t]})),ap=re.slicePivotR,UM=re.slicePivotY,kM=re.sliceTilt,NM=re.sliceSlide,BM=re.sliceLift,lp={tiers:["#f4cf9c","#f8bcc7","#fff1dc"],cut:"#f7dfb6",frost:"#fff7ea",pipe:"#fffaf0",drip:"#ffe3cf",accent:"#f8d47b",candle:"#fff4e6",board:"#e8c07a"};function ti(n){const t=String(n||"#ffffff").trim(),e=t.startsWith("#")?t.slice(1):t,i=e.length===3?e.split("").map(r=>r+r).join(""):e.padEnd(6,"f"),s=parseInt(i.slice(0,6),16)||0;return new U((s>>16&255)/255,(s>>8&255)/255,(s&255)/255)}function ru(n){const t={...lp,...(n==null?void 0:n.cake)||{}},e=Array.isArray(t.tiers)&&t.tiers.length>=3?t.tiers:lp.tiers;return{tier0:ti(e[0]),tier1:ti(e[1]),tier2:ti(e[2]),cut:ti(t.cut),frost:ti(t.frost),pipe:ti(t.pipe),drip:ti(t.drip),accent:ti(t.accent),candle:ti(t.candle),board:ti(t.board)}}function OM(n){const t={};for(const e of Object.keys(n))t[e]=n[e].clone();return t}function zM(n,t,e){for(const i of Object.keys(n))t[i]&&n[i].lerp(t[i],e);return n}let GM=class{constructor(t=1){this.s=t|0||1}rand(){let t=this.s;return t^=t<<13,t^=t>>>17,t^=t<<5,this.s=t,(t>>>0)/4294967296}between(t,e){return t+(e-t)*this.rand()}};class cp{constructor(){this.positions=[],this.normals=[],this.regions=[],this.stripes=[]}tri(t,e,i,s,r,o,a,l=0,c=0,h=0){let u=e,d=i,f=r,g=o,_=c,m=h;const p=u[0]-t[0],S=u[1]-t[1],x=u[2]-t[2],v=d[0]-t[0],R=d[1]-t[1],b=d[2]-t[2],w=S*b-x*R,P=x*v-p*b,M=p*R-S*v,y=s[0]+f[0]+g[0],C=s[1]+f[1]+g[1],I=s[2]+f[2]+g[2];w*y+P*C+M*I<0&&(u=i,d=e,f=o,g=r,_=h,m=c),this.positions.push(t[0],t[1],t[2],u[0],u[1],u[2],d[0],d[1],d[2]),this.normals.push(s[0],s[1],s[2],f[0],f[1],f[2],g[0],g[1],g[2]),this.regions.push(a,a,a),this.stripes.push(l,_,m)}quad(t,e,i,s,r,o,a=0,l=0,c=0,h=0){this.tri(t,e,i,r,r,r,o,a,l,c),this.tri(t,i,s,r,r,r,o,a,c,h)}toGeometry(){const t=new Fe;return t.setAttribute("position",new Ht(this.positions,3)),t.setAttribute("normal",new Ht(this.normals,3)),t.setAttribute("aRegion",new Ht(this.regions,1)),t.setAttribute("aStripe",new Ht(this.stripes,1)),t.computeBoundingSphere(),t}}function Ac(n,t,e,i,s,r,o,a){for(let l=0;l<o;l++){const c=s+(r-s)*l/o,h=s+(r-s)*(l+1)/o,u=[Math.cos(c),0,Math.sin(c)],d=[Math.cos(h),0,Math.sin(h)],f=[t*u[0],e,t*u[2]],g=[t*d[0],e,t*d[2]],_=[t*d[0],i,t*d[2]],m=[t*u[0],i,t*u[2]];n.tri(f,g,_,u,d,d,a),n.tri(f,_,m,u,d,u,a)}}function hp(n,t,e,i,s,r,o,a){const l=[0,1,0];for(let c=0;c<o;c++){const h=t*c/o,u=t*(c+1)/o;for(let d=0;d<r;d++){const f=i+(s-i)*d/r,g=i+(s-i)*(d+1)/r,_=[u*Math.cos(f),e,u*Math.sin(f)],m=[u*Math.cos(g),e,u*Math.sin(g)];if(h<1e-6)n.tri([0,e,0],_,m,l,l,l,a);else{const p=[h*Math.cos(f),e,h*Math.sin(f)],S=[h*Math.cos(g),e,h*Math.sin(g)];n.quad(p,_,m,S,l,a)}}}}function up(n,t,e,i,s,r,o){const a=Math.cos(t),l=Math.sin(t),c=3;for(let h=0;h<c;h++){const u=e*h/c,d=e*(h+1)/c,f=[u*a,i,u*l],g=[d*a,i,d*l],_=[d*a,s,d*l],m=[u*a,s,u*l];n.quad(f,g,_,m,r,o)}}function VM(n,t,e,i,s,r,o){const a=[];for(let l=0;l<=i;l++){const c=t+(e-t)*l/i,{radius:h,y:u,tube:d}=r(c),f=[Math.cos(c),0,Math.sin(c)],g=h*f[0],_=h*f[2],m=[];for(let p=0;p<s;p++){const S=p/s*gn,x=Math.cos(S),v=Math.sin(S);m.push({p:[g+f[0]*x*d,u+v*d,_+f[2]*x*d],n:[f[0]*x,v,f[2]*x]})}a.push(m)}for(let l=0;l<i;l++){const c=a[l],h=a[l+1];for(let u=0;u<s;u++){const d=(u+1)%s,f=c[u],g=h[u],_=h[d],m=c[d];n.tri(f.p,g.p,_.p,f.n,g.n,_.n,o),n.tri(f.p,_.p,m.p,f.n,_.n,m.n,o)}}}function HM(n,t,e,i,s,r,o){const c=[];for(let h=0;h<=7;h++){const u=h/7,d=r+.02-u*i,f=u>.76?Math.sqrt(Math.max(0,1-Math.pow((u-.76)/.24,2))):1,g=(1-.18*u)*f,_=[];for(let m=0;m<=6;m++){const p=-1+2*m/6,S=t+p*e*g,x=Math.cos(p*Math.PI/2),v=s+.015+.072*x*(.5+.5*g)+.012*x*Math.sin(u*Math.PI),R=[Math.cos(S),0,Math.sin(S)];_.push({p:[v*R[0],d,v*R[2]],n:R})}c.push(_)}for(let h=0;h<7;h++)for(let u=0;u<6;u++){const d=c[h][u],f=c[h][u+1],g=c[h+1][u+1],_=c[h+1][u];n.tri(d.p,f.p,g.p,d.n,f.n,g.n,o),n.tri(d.p,g.p,_.p,d.n,g.n,_.n,o)}}function WM(n,t){const e=eu(t),i=e.x,s=e.z,r=re.cakeTop+.02,o=r+re.candleHeight,a=.095,l=14,c=(u,d)=>Math.sin(u*2+d*6.2+t*1.7);for(let u=0;u<l;u++){const d=u/l*gn,f=(u+1)/l*gn,g=[Math.cos(d),0,Math.sin(d)],_=[Math.cos(f),0,Math.sin(f)],m=[i+a*g[0],r,s+a*g[2]],p=[i+a*_[0],r,s+a*_[2]],S=[i+a*_[0],o,s+a*_[2]],x=[i+a*g[0],o,s+a*g[2]];n.tri(m,p,S,g,_,_,7,c(d,r),c(f,r),c(f,o)),n.tri(m,S,x,g,_,g,7,c(d,r),c(f,o),c(d,o))}const h=[0,1,0];for(let u=0;u<l;u++){const d=u/l*gn,f=(u+1)/l*gn,g=[i+a*Math.cos(d),o,s+a*Math.sin(d)],_=[i+a*Math.cos(f),o,s+a*Math.sin(f)];n.tri([i,o,s],g,_,h,h,h,7,c(0,o),c(d,o),c(f,o))}XM(n,i,s,.21,r,r+.1,12,5),qM(n,i,s,.21,r+.1,12,5)}function XM(n,t,e,i,s,r,o,a){for(let l=0;l<o;l++){const c=l/o*gn,h=(l+1)/o*gn,u=[Math.cos(c),0,Math.sin(c)],d=[Math.cos(h),0,Math.sin(h)],f=[t+i*u[0],s,e+i*u[2]],g=[t+i*d[0],s,e+i*d[2]],_=[t+i*d[0],r,e+i*d[2]],m=[t+i*u[0],r,e+i*u[2]];n.tri(f,g,_,u,d,d,a),n.tri(f,_,m,u,d,u,a)}}function qM(n,t,e,i,s,r,o){const a=[0,1,0];for(let l=0;l<r;l++){const c=l/r*gn,h=(l+1)/r*gn,u=[t+i*Math.cos(c),s,e+i*Math.sin(c)],d=[t+i*Math.cos(h),s,e+i*Math.sin(h)];n.tri([t,s,e],u,d,a,a,a,o)}}function Y0(n,t,e,i,s,r,o){const a=[];for(const l of s){const c=[];for(let h=0;h<r;h++){const u=h/r*gn,d=Math.cos(u),f=Math.sin(u);c.push({p:[t+d*l.r,e+l.y,i+f*l.r],n:[d,l.n??.35,f]})}a.push(c)}for(let l=0;l<a.length-1;l++){const c=a[l],h=a[l+1];for(let u=0;u<r;u++){const d=(u+1)%r,f=c[u],g=h[u],_=h[d],m=c[d];n.tri(f.p,g.p,_.p,f.n,g.n,_.n,o),n.tri(f.p,_.p,m.p,f.n,_.n,m.n,o)}}}function dp(n,t,e,i,s,r,o,a,l){const c=[];for(let f=0;f<=9;f++){const g=f/9,_=1+.06*Math.sin(o*9+g*7),m=Math.max(.004,s*Math.pow(Math.sin(Math.PI*(.06+.88*g)),.72)*_);c.push({r:m,y:r*g,n:.55-1.1*g})}Y0(n,t,e,i,c,12,a);const u=e+r*.985,d=[0,1,0];for(let f=0;f<5;f++){const g=f/5*gn+.4+o,_=g+.34,m=g-.34,p=[t+Math.cos(g)*s*.95,u-.03,i+Math.sin(g)*s*.95],S=[t+Math.cos(_)*s*.22,u+.03,i+Math.sin(_)*s*.22],x=[t+Math.cos(m)*s*.22,u+.03,i+Math.sin(m)*s*.22];n.tri([t,u+.05,i],S,p,d,d,d,l),n.tri([t,u+.05,i],p,x,d,d,d,l)}}function Va(n,t,e,i,s,r,o=10,a=6){const l=[];for(let c=0;c<=a;c++){const h=c/a,u=Math.PI*h;l.push({r:Math.max(.004,s*Math.sin(u)),y:-s*Math.cos(u),n:Math.cos(u)})}Y0(n,t,e,i,l,o,r)}const YM=`
uniform float u_intro;

attribute float aRegion;
attribute float aStripe;

out vec3 vViewPos;
out vec3 vNormal;
out vec3 vLocal;
out float vRegion;
out float vStripe;
out float vAppear;

void main() {
  vec3 p = position;
  float h = clamp((position.y - 0.30) / 8.0, 0.0, 1.0);
  float front = smoothstep(0.14, 0.80, u_intro);
  float appear = smoothstep(h - 0.07, h + 0.06, front * 1.07);
  vAppear = appear;
  if (u_intro < 0.999) {
    p.xz *= mix(1.32, 1.0, appear);
    p.y -= (1.0 - appear) * 0.28;
  }
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  vViewPos = mv.xyz;
  vNormal = normalize(normalMatrix * normal);
  vLocal = position;
  vRegion = aRegion;
  vStripe = aStripe;
  gl_Position = projectionMatrix * mv;
}
`,jM=`
uniform float u_time;
uniform float u_intro;
uniform float u_scatter;
uniform float u_countdownVis;
uniform vec3 u_tier0;
uniform vec3 u_tier1;
uniform vec3 u_tier2;
uniform vec3 u_cut;
uniform vec3 u_frost;
uniform vec3 u_pipe;
uniform vec3 u_drip;
uniform vec3 u_accent;
uniform vec3 u_candle;
uniform vec3 u_board;

in vec3 vViewPos;
in vec3 vNormal;
in vec3 vLocal;
in float vRegion;
in float vStripe;
in float vAppear;

out vec4 fragColor;

void main() {
  float gate = smoothstep(0.02, 0.16, u_intro);
  float scatterFade = 1.0 - smoothstep(0.0, 0.50, u_scatter);
  float appearAlpha = smoothstep(0.15, 0.80, vAppear);
  float alpha = appearAlpha * gate * scatterFade * u_countdownVis;
  if (alpha <= 0.012) discard;

  vec3 base;
  float gloss = 0.0;
  if (vRegion < 0.5) {
    base = u_tier0;
    // 蛋糕胚横向抹面纹理
    float ang = atan(vLocal.z, vLocal.x);
    base *= 0.962 + 0.038 * sin(ang * 54.0 + vLocal.y * 0.45);
  } else if (vRegion < 1.5) {
    base = u_tier1;
    float ang = atan(vLocal.z, vLocal.x);
    base *= 0.962 + 0.038 * sin(ang * 54.0 + vLocal.y * 0.45);
  } else if (vRegion < 2.5) {
    base = u_tier2;
    float ang = atan(vLocal.z, vLocal.x);
    base *= 0.962 + 0.038 * sin(ang * 54.0 + vLocal.y * 0.45);
  } else if (vRegion < 3.5) {
    // 切面：蛋糕胚 + 奶油夹层条纹
    base = mix(u_cut, u_frost, 0.28);
    float band = abs(fract(vLocal.y * 1.45 + 0.18) - 0.5);
    float cream = smoothstep(0.30, 0.10, band);
    base = mix(base, u_frost, cream * 0.55);
    base *= 0.95 + 0.05 * sin(vLocal.y * 26.0 + vLocal.x * 6.0 + vLocal.z * 6.0);
  } else if (vRegion < 4.5) {
    // 顶面奶油抹面：带轻微旋涡纹
    float r = length(vLocal.xz);
    float swirl = 0.5 + 0.5 * sin(r * 3.4 + atan(vLocal.z, vLocal.x) * 2.0);
    base = mix(u_frost, u_drip, 0.10 + 0.12 * swirl);
    gloss = 0.25;
  } else if (vRegion < 5.5) {
    // 奶油裱花边 / 蜡烛底托
    base = u_pipe;
    gloss = 0.45;
  } else if (vRegion < 6.5) {
    // 糖霜滴落
    base = u_drip;
    gloss = 0.7;
  } else if (vRegion < 7.5) {
    // 实体蜡烛：斜纹
    float stripe = smoothstep(-0.15, 0.25, vStripe);
    base = mix(u_candle, u_accent, stripe * 0.78);
    gloss = 0.35;
  } else if (vRegion < 8.5) {
    // 金色蛋糕托板
    float ring = length(vLocal.xz);
    base = mix(u_board, u_accent, 0.18 + 0.16 * smoothstep(4.15, 4.9, ring));
    float groove = smoothstep(0.055, 0.0, abs(ring - 4.68));
    base = mix(base, u_drip, groove * 0.30);
    // 蛋糕底部接触阴影，托板更有层次
    base *= 0.80 + 0.20 * smoothstep(3.9, 4.55, ring);
    gloss = 0.8;
  } else if (vRegion < 9.5) {
    // 金色缎带 / 金箔饰带
    base = mix(u_accent * 1.12, vec3(1.0, 0.95, 0.78), 0.36);
    gloss = 1.6;
  } else if (vRegion < 10.5) {
    // 草莓：红润渐变 + 细籽微光
    float seed = 0.5 + 0.5 * sin(vStripe * 38.0);
    base = mix(vec3(0.78, 0.05, 0.13), vec3(0.95, 0.22, 0.24), seed * 0.32);
    gloss = 1.05;
  } else if (vRegion < 11.5) {
    // 草莓叶蒂
    base = vec3(0.17, 0.43, 0.15);
    gloss = 0.25;
  } else if (vRegion < 12.5) {
    // 蓝莓
    base = vec3(0.10, 0.12, 0.31);
    gloss = 1.0;
  } else {
    // 金色糖珠
    base = mix(u_accent * 1.16, vec3(1.0, 0.96, 0.82), 0.46);
    gloss = 1.8;
  }

  vec3 N = normalize(vNormal);
  if (!gl_FrontFacing) N = -N;
  vec3 V = normalize(-vViewPos);
  vec3 L1 = normalize(vec3(-0.45, 0.62, 0.64));
  vec3 L2 = normalize(vec3(0.65, 0.15, 0.64));
  float wrap = 0.5 + 0.5 * dot(N, L1);
  float diff1 = max(dot(N, L1), 0.0);
  float diff2 = max(dot(N, L2), 0.0);
  float shade = 0.40 + 0.34 * wrap + 0.20 * diff1 + 0.12 * diff2;
  // 随高度轻微明暗：底部略沉，顶部奶油更亮
  shade *= mix(0.88, 1.05, smoothstep(0.4, 7.4, vLocal.y));
  float rim = pow(1.0 - max(dot(N, V), 0.0), 2.6);
  vec3 col = base * shade;
  // 轮廓泛光（暖金/主题辅色），保留星河氛围
  col += (base * 0.42 + u_accent * 0.36) * rim * 0.46;
  // 高光：宽柔光 + 尖锐湿亮反光（奶油/糖霜/水果更立体）
  vec3 H1 = normalize(L1 + V);
  float specWide = pow(max(dot(N, H1), 0.0), 10.0);
  float specTight = pow(max(dot(N, H1), 0.0), 42.0);
  col += (vec3(1.0, 0.96, 0.88) * 0.55 + u_accent * 0.35) * (specWide * 0.16 + specTight * 0.55) * gloss;
  // 奶油面上的细小金箔星点（主题金闪，随烛光轻闪）
  if (vRegion < 7.5) {
    float sang = atan(vLocal.z, vLocal.x);
    vec2 cell = floor(vec2(sang * 24.0, vLocal.y * 22.0));
    float rnd = fract(sin(dot(cell, vec2(12.9898, 78.233))) * 43758.5453);
    float tw = 0.55 + 0.45 * sin(u_time * 2.6 + rnd * 43.0);
    float speck = smoothstep(0.984, 0.998, rnd) * tw;
    col += (vec3(1.0, 0.86, 0.58) * 0.65 + u_accent * 0.45) * speck;
  }
  // 开场生长前缘的暖金亮边
  float growth = smoothstep(0.42, 0.82, vAppear) * (1.0 - smoothstep(0.84, 0.995, vAppear));
  col += u_accent * growth * 0.55;

  fragColor = vec4(clamp(col, 0.0, 1.0), alpha);
}
`;class $M{constructor(t){this.root=new Wn,this.root.name="solid-cake",this.sliceCount=Ga,this.triangleCount=0,this.uniforms={u_time:{value:0},u_intro:{value:0},u_scatter:{value:0},u_countdownVis:{value:1},u_tier0:{value:new U},u_tier1:{value:new U},u_tier2:{value:new U},u_cut:{value:new U},u_frost:{value:new U},u_pipe:{value:new U},u_drip:{value:new U},u_accent:{value:new U},u_candle:{value:new U},u_board:{value:new U}},this.material=new ye({glslVersion:Tn,uniforms:this.uniforms,vertexShader:YM,fragmentShader:jM,transparent:!0,depthTest:!0,depthWrite:!0,side:Xi}),this.geometries=[],this.sliceGroups=[];for(let e=0;e<Ga;e++){const i=this._buildSliceGeometry(e);this.geometries.push(i),this.triangleCount+=i.getAttribute("position").count/3;const s=new Wn;s.name=`cake-slice-${e}`,s.matrixAutoUpdate=!1;const r=new Ee(i,this.material);r.frustumCulled=!1,r.renderOrder=2,s.add(r),this.root.add(s),this.sliceGroups.push(s)}this.boardGeometry=this._buildBoardGeometry(),this.triangleCount+=this.boardGeometry.getAttribute("position").count/3,this.boardMesh=new Ee(this.boardGeometry,this.material),this.boardMesh.frustumCulled=!1,this.boardMesh.renderOrder=1,this.root.add(this.boardMesh),this._sliceProgress=new Array(Ga).fill(0),this._tmpRot=new fe,this._tmpT1=new fe,this._tmpT2=new fe,this._tmpAxis=new U,this.setPalette(ru(t)),this.setSliceProgress(this._sliceProgress)}_buildSliceGeometry(t){const e=new cp,i=sp+t*Bn,s=i+Bn,r=12;for(let m=0;m<yr.length;m++){const p=yr[m].r,S=yr[m].y0,x=yr[m].y1;Ac(e,p,S,x,i,s,r,m),hp(e,p,x,i,s,r,3,4),up(e,i,p,S,x,[Math.sin(i),0,-Math.cos(i)],3),up(e,s,p,S,x,[-Math.sin(s),0,Math.cos(s)],3)}const o=[{r:hs[0]+.06,y:us[0]+.08,k:34,tube:.105,ampR:.035,ampY:.055,phase:0},{r:hs[0]+.05,y:_i[0]+.07,k:46,tube:.105,ampR:.035,ampY:.06,phase:.4},{r:hs[1]+.05,y:_i[1]+.07,k:36,tube:.1,ampR:.03,ampY:.055,phase:.9},{r:hs[2]+.05,y:_i[2]+.07,k:26,tube:.1,ampR:.03,ampY:.055,phase:1.4},{r:1.72,y:_i[2]+.055,k:18,tube:.075,ampR:.02,ampY:.04,phase:.7}];for(const m of o){const p=Math.max(12,Math.round(m.k*(Bn/gn)*3));VM(e,i,s,p,8,S=>{const x=Math.cos(S*m.k+m.phase);return{radius:m.r+m.ampR*x,y:m.y+m.ampY*(.5+.5*x),tube:m.tube*(.86+.24*x)}},5)}const a=new GM(7e3+t*131),l=[5,4,3];for(let m=0;m<yr.length;m++){const p=yr[m],S=l[m],x=p.y1-p.y0;for(let v=0;v<S;v++){const R=i+(v+.5+a.between(-.28,.28))/S*Bn,w=a.between(.095,.155)/p.r,P=Math.min(x-.28,a.between(.28,.98));HM(e,R,w,P,p.r,p.y1,6)}}const c=[{r:hs[0]+.025,y0:us[0]+.06,y1:us[0]+.17},{r:hs[1]+.025,y0:us[1]+.05,y1:us[1]+.16},{r:hs[2]+.025,y0:us[2]+.05,y1:us[2]+.16}];for(const m of c)Ac(e,m.r,m.y0,m.y1,i,s,r,9);const h=_i[2]+.03,u=i+Bn*.5;dp(e,Math.cos(u)*2,h,Math.sin(u)*2,.27,.62,t*1.3,10,11),[i+Bn*.26,i+Bn*.74].forEach((m,p)=>{const S=1.86+p*.08;Va(e,Math.cos(m)*S,h+.09,Math.sin(m)*S,.105,12,9,5)});const f=_i[1]+.03;for(let m=0;m<2;m++){const p=i+Bn*(.28+m*.44),S=2.86+(m?.1:-.04);Va(e,Math.cos(p)*S,f+.09,Math.sin(p)*S,.1,12,9,5);const x=i+Bn*(.18+m*.62);Va(e,Math.cos(x)*2.62,f+.055,Math.sin(x)*2.62,.058,13,8,4)}const g=_i[0]+.03,_=i+Bn*.5;dp(e,Math.cos(_)*3.82,g,Math.sin(_)*3.82,.2,.46,t*2.1+.7,10,11);for(let m=0;m<3;m++){const p=i+Bn*(.2+m*.3),S=3.52+m%2*.16;Va(e,Math.cos(p)*S,g+.055,Math.sin(p)*S,.062,13,8,4)}return WM(e,t),e.toGeometry()}_buildBoardGeometry(){const t=new cp;return Ac(t,rp,FM,op,0,gn,64,8),hp(t,rp,op,0,gn,64,4,8),t.toGeometry()}setPalette(t){if(!t)return;const e=this.uniforms;e.u_tier0.value.copy(t.tier0),e.u_tier1.value.copy(t.tier1),e.u_tier2.value.copy(t.tier2),e.u_cut.value.copy(t.cut),e.u_frost.value.copy(t.frost),e.u_pipe.value.copy(t.pipe),e.u_drip.value.copy(t.drip),e.u_accent.value.copy(t.accent),e.u_candle.value.copy(t.candle),e.u_board.value.copy(t.board)}setUniforms({intro:t=1,scatter:e=0,time:i=0,countdownVis:s=1}={}){const r=this.uniforms;r.u_intro.value=t,r.u_scatter.value=e,r.u_time.value=i,r.u_countdownVis.value=s}setSliceProgress(t){for(let e=0;e<Ga;e++){const i=Math.max(0,Math.min(1,(t==null?void 0:t[e])??this._sliceProgress[e]??0));this._sliceProgress[e]=i,this._applySliceTransform(e,i)}}_applySliceTransform(t,e){const i=this.sliceGroups[t];if(!(e>1e-4)){i.matrix.identity();return}const s=sp+(t+.5)*Bn,r=Math.cos(s),o=Math.sin(s),a=e*e*(3-2*e),l=a*kM,c=a*NM,h=Math.sin(e*Math.PI)*BM,u=ap*r,d=UM,f=ap*o;this._tmpAxis.set(-o,0,r),this._tmpRot.makeRotationAxis(this._tmpAxis,-l),this._tmpT1.makeTranslation(-u,-d,-f),this._tmpT2.makeTranslation(u+r*c,d+h,f+o*c),i.matrix.copy(this._tmpT2).multiply(this._tmpRot).multiply(this._tmpT1)}getSliceMatrix(t){var e;return((e=this.sliceGroups[t])==null?void 0:e.matrix)||null}getSliceProgress(){return[...this._sliceProgress]}dispose(){for(const t of this.geometries)t.dispose();this.boardGeometry.dispose(),this.material.dispose()}}const Ha=Math.PI*2;class KM{constructor(t=1){this.s=t|0||1}rand(){let t=this.s;return t^=t<<13,t^=t>>>17,t^=t<<5,this.s=t,(t>>>0)/4294967296}between(t,e){return t+(e-t)*this.rand()}}const ZM=`
uniform float u_time;
uniform float u_intro;
uniform float u_scatter;
uniform float u_fallHeight;

attribute vec3 aCenter;
attribute vec3 aColor;
attribute float aSeed;
attribute float aMode;

out vec3 vColor;
out vec3 vNormal;
out vec3 vViewPos;
out float vAlpha;
out float vSeed;

void main() {
  vec3 pLocal = position;
  vec3 nLocal = normal;
  vec3 center = aCenter;
  float shapeAlpha = 1.0;
  float sway = sin(u_time * (0.6 + aSeed * 0.8) + aSeed * 6.2831);

  if (aMode > 0.5) {
    // 空中缓缓飘落并翻滚的花瓣
    float speed = ${ol.fallSpeedMin.toFixed(4)} + aSeed * ${(ol.fallSpeedMax-ol.fallSpeedMin).toFixed(4)};
    float fall = fract(u_time * speed + aSeed * 7.31);
    center.y = mix(u_fallHeight, 0.12, fall) + sin(u_time * 1.7 + aSeed * 10.0) * 0.16;
    center.x += sin(u_time * 0.55 + aSeed * 12.0) * 0.85;
    center.z += cos(u_time * 0.45 + aSeed * 9.0) * 0.65;
    float ta = u_time * (1.05 + aSeed * 1.25) + aSeed * 8.0;
    float ct = cos(ta);
    float st = sin(ta);
    pLocal = vec3(pLocal.x, pLocal.y * ct - pLocal.z * st, pLocal.y * st + pLocal.z * ct);
    nLocal = vec3(nLocal.x, nLocal.y * ct - nLocal.z * st, nLocal.y * st + nLocal.z * ct);
    shapeAlpha = smoothstep(0.0, 0.06, fall) * (1.0 - smoothstep(0.88, 1.0, fall));
  } else {
    // 地面花瓣：轻微旋转摇摆 + 极小起伏
    float ya = sway * 0.26;
    float ca = cos(ya);
    float sa = sin(ya);
    pLocal = vec3(pLocal.x * ca - pLocal.z * sa, pLocal.y, pLocal.x * sa + pLocal.z * ca);
    nLocal = vec3(nLocal.x * ca - nLocal.z * sa, nLocal.y, nLocal.x * sa + nLocal.z * ca);
    center.y += 0.012 * sin(u_time * 0.9 + aSeed * 5.0);
  }

  vec3 p = center + pLocal;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  vViewPos = mv.xyz;
  vNormal = normalize(normalMatrix * nLocal);
  vColor = aColor;
  vSeed = aSeed;
  float introFade = smoothstep(0.04, 0.42, u_intro);
  float scatterFade = 1.0 - smoothstep(0.0, 0.45, u_scatter);
  vAlpha = introFade * scatterFade * shapeAlpha;
  gl_Position = projectionMatrix * mv;
}
`,JM=`
uniform vec3 u_accent;

in vec3 vColor;
in vec3 vNormal;
in vec3 vViewPos;
in float vAlpha;
in float vSeed;

out vec4 fragColor;

void main() {
  if (vAlpha <= 0.01) discard;
  vec3 N = normalize(vNormal);
  if (!gl_FrontFacing) N = -N;
  vec3 V = normalize(-vViewPos);
  vec3 L1 = normalize(vec3(-0.42, 0.66, 0.62));
  vec3 L2 = normalize(vec3(0.62, 0.18, 0.62));
  float wrap = 0.5 + 0.5 * dot(N, L1);
  float diff2 = max(dot(N, L2), 0.0);
  float shade = 0.50 + 0.42 * wrap + 0.14 * diff2;
  float rim = pow(1.0 - max(dot(N, V), 0.0), 3.0);
  // 花瓣边缘略带柔光，并混一点主题辅色
  vec3 col = vColor * shade;
  col += (vColor * 0.55 + u_accent * 0.22) * rim * 0.32;
  col += vec3(1.0, 0.94, 0.9) * pow(wrap, 10.0) * 0.08;
  fragColor = vec4(clamp(col, 0.0, 1.0), vAlpha * 0.96);
}
`;function ko(n,t,e){const i=Math.pow(Math.max(1e-4,Math.sin(Math.PI*(n+1)/2)),.62),s=.5+.5*i,r=n*.5,o=t*.36*i*(.86+.22*(.5+.5*n)),a=.06*t*t*s+.04*n*n+.014*Math.sin(n*3.1+e*5)-.03;return[r,a,o]}function QM(n,t,e){const s=Math.max(-.999,Math.min(.999,n)),r=ko(s-.01,t,e),o=ko(s+.01,t,e),a=ko(s,t-.01,e),l=ko(s,t+.01,e),c=[(o[0]-r[0])/(2*.01),(o[1]-r[1])/(2*.01),(o[2]-r[2])/(2*.01)],h=[(l[0]-a[0])/(2*.01),(l[1]-a[1])/(2*.01),(l[2]-a[2])/(2*.01)];let u=c[1]*h[2]-c[2]*h[1],d=c[2]*h[0]-c[0]*h[2],f=c[0]*h[1]-c[1]*h[0];const g=Math.hypot(u,d,f)||1;return u/=g,d/=g,f/=g,d<0&&(u=-u,d=-d,f=-f),[u,d,f]}function tb(n,t,e){const i=Math.cos(n),s=Math.sin(n),r=Math.cos(t),o=Math.sin(t),a=Math.cos(e),l=Math.sin(e),c=[i,0,s,0,1,0,-s,0,i],h=[1,0,0,0,r,-o,0,o,r],u=[a,-l,0,l,a,0,0,0,1],d=(f,g)=>{const _=new Array(9).fill(0);for(let m=0;m<3;m++)for(let p=0;p<3;p++)_[m*3+p]=f[m*3]*g[p]+f[m*3+1]*g[3+p]+f[m*3+2]*g[6+p];return _};return d(d(c,h),u)}const fp=(n,t)=>[n[0]*t[0]+n[1]*t[1]+n[2]*t[2],n[3]*t[0]+n[4]*t[1]+n[5]*t[2],n[6]*t[0]+n[7]*t[1]+n[8]*t[2]];class eb{constructor(t=ol,e=null){this.layout=t,this.petalCount=t.count+t.fallingCount,this.uniforms={u_time:{value:0},u_intro:{value:0},u_scatter:{value:0},u_fallHeight:{value:t.fallHeight},u_accent:{value:e?e.clone():new U(1,.86,.65)}},this.geometry=this._buildGeometry(t),this.material=new ye({glslVersion:Tn,uniforms:this.uniforms,vertexShader:ZM,fragmentShader:JM,transparent:!0,depthTest:!0,depthWrite:!0,side:pn}),this.mesh=new Ee(this.geometry,this.material),this.mesh.frustumCulled=!1,this.mesh.renderOrder=0,this.mesh.name="rose-petals"}_buildGeometry(t){var _;const e=new KM(20261224),i=((_=t.colors)!=null&&_.length?t.colors:["#e8457a","#f27aa6","#fff1e6"]).map(ti),s=[],r=[],o=[],a=[],l=[],c=[],h=6,u=4,d=(m,p,S,x,v,R,b,w)=>{const P=tb(p,S,x),M=[];for(let C=0;C<=u;C++){const I=-1+2*C/u,F=[];for(let z=0;z<=h;z++){const j=-1+2*z/h,X=ko(j,I,b),D=QM(j,I,b),A=fp(P,X),G=fp(P,D);F.push({p:[A[0]*v,A[1]*v,A[2]*v],n:G})}M.push(F)}const y=C=>{s.push(C.p[0],C.p[1],C.p[2]),r.push(C.n[0],C.n[1],C.n[2]),o.push(m[0],m[1],m[2]),a.push(R[0],R[1],R[2]),l.push(b),c.push(w)};for(let C=0;C<u;C++)for(let I=0;I<h;I++){const F=M[C][I],z=M[C][I+1],j=M[C+1][I+1],X=M[C+1][I];y(F),y(z),y(j),y(F),y(j),y(X)}},f=()=>{const m=i[Math.floor(e.rand()*i.length)],p=e.between(.82,1.04);return[Math.min(1,m.x*p),Math.min(1,m.y*p),Math.min(1,m.z*p)]};for(let m=0;m<t.count;m++){const p=Math.pow(e.rand(),1.55),S=t.innerRadius+(t.outerRadius-t.innerRadius)*p,x=e.between(0,Ha),v=[Math.cos(x)*S,t.minY+e.rand()*(t.maxY-t.minY)+.03,Math.sin(x)*S],R=e.between(t.scaleMin,t.scaleMax),b=e.between(0,Ha),w=e.between(-.26,.26),P=e.between(-.22,.22);d(v,b,w,P,R,f(),e.rand(),0)}for(let m=0;m<t.fallingCount;m++){const p=e.between(t.floatInnerRadius,t.floatOuterRadius),S=e.between(0,Ha),x=[Math.cos(S)*p,0,Math.sin(S)*p],v=e.between(t.scaleMin,t.scaleMax)*.8,R=e.between(0,Ha);d(x,R,e.between(-.2,.2),e.between(-.2,.2),v,f(),e.rand(),1)}const g=new Fe;return g.setAttribute("position",new Ht(s,3)),g.setAttribute("normal",new Ht(r,3)),g.setAttribute("aCenter",new Ht(o,3)),g.setAttribute("aColor",new Ht(a,3)),g.setAttribute("aSeed",new Ht(l,1)),g.setAttribute("aMode",new Ht(c,1)),g.computeBoundingSphere(),this.triangleCount=s.length/9,g}setAccent(t){t&&this.uniforms.u_accent.value.copy(t)}setUniforms({intro:t=1,scatter:e=0,time:i=0,accent:s=null}={}){const r=this.uniforms;r.u_intro.value=t,r.u_scatter.value=e,r.u_time.value=i,s&&r.u_accent.value.copy(s)}dispose(){this.geometry.dispose(),this.material.dispose()}}class nb{constructor({tapsNeeded:t=5,windowMs:e=4e3,cooldownMs:i=1500}={}){this.tapsNeeded=Math.max(1,t|0),this.windowMs=Math.max(1,e),this.cooldownMs=Math.max(0,i),this.timestamps=[],this.cooldownUntil=-1/0}_prune(t){this.timestamps=this.timestamps.filter(e=>t-e<=this.windowMs)}cooldownRemaining(t){const e=Number(t)||0;return Math.max(0,Math.ceil(this.cooldownUntil-e))}register(t){const e=Number.isFinite(Number(t))?Number(t):0,i=this.cooldownRemaining(e);return i>0?(this._prune(e),{triggered:!1,count:this.timestamps.length,remaining:Math.max(0,this.tapsNeeded-this.timestamps.length),cooling:!0,cooldownMs:i}):(this._prune(e),this.timestamps.push(e),this.timestamps.length>=this.tapsNeeded?(this.timestamps=[],this.cooldownUntil=e+this.cooldownMs,{triggered:!0,count:this.tapsNeeded,remaining:0,cooling:!1,cooldownMs:this.cooldownMs}):{triggered:!1,count:this.timestamps.length,remaining:this.tapsNeeded-this.timestamps.length,cooling:!1,cooldownMs:0})}reset(){this.timestamps=[],this.cooldownUntil=-1/0}}const ou="landscape-rotated";function Xr(){const n=globalThis.document;return(n==null?void 0:n.fullscreenElement)||(n==null?void 0:n.webkitFullscreenElement)||null}function j0(){const n=globalThis.document,t=n==null?void 0:n.documentElement;return!t||n.fullscreenEnabled===!1&&n.webkitFullscreenEnabled!==!0?!1:typeof t.requestFullscreen=="function"||typeof t.webkitRequestFullscreen=="function"}async function $0(){if(Xr())return!0;if(!j0())return!1;const n=globalThis.document.documentElement;try{return await(typeof n.requestFullscreen=="function"?n.requestFullscreen():n.webkitRequestFullscreen()),!0}catch{return!1}}async function K0(){if(!Xr())return!0;const n=globalThis.document;try{const t=n.exitFullscreen||n.webkitExitFullscreen;return typeof t!="function"?!1:(await t.call(n),!0)}catch{return!1}}function ib(n,t,e,i=()=>{}){if(!e)return;const s=window.matchMedia("(orientation: portrait)");let r=!1,o=s.matches?"intro":null,a=!1,l=!1,c=!1,h;const u=document.body.classList,d=()=>{const p=r&&s.matches,S=o==="intro",x=u.contains(ou)!==p;u.toggle(ou,p),u.toggle("mobile-playback",a),u.toggle("playback-controls-hidden",l),n.hidden=!a||l&&!S||!r&&(!o||!s.matches),n.classList.toggle("landscape-toggle-intro",S),t.hidden=!r&&!s.matches,n.textContent=t.textContent=r?"退出横屏":"横屏",x&&window.dispatchEvent(new Event("resize"))},f=p=>{a!==p&&(a=p,l=a,a||(window.clearTimeout(h),o=null),d(),i())},g=()=>{a&&(l=!l,d(),l&&i())},_=()=>{var p,S,x;if(window.clearTimeout(h),o=null,r=!r,d(),i(),r)$0().then(v=>{var R,b,w,P,M;if(!(!v||!r)){c=!0;try{(M=(P=(w=(b=(R=globalThis.screen)==null?void 0:R.orientation)==null?void 0:b.lock)==null?void 0:w.call(b,"landscape"))==null?void 0:P.catch)==null||M.call(P,()=>{})}catch{}}});else{try{(x=(S=(p=globalThis.screen)==null?void 0:p.orientation)==null?void 0:S.unlock)==null||x.call(S)}catch{}(c||Xr())&&(c=!1,K0())}},m=()=>{Xr()||(c=!1)};return typeof document.addEventListener=="function"&&(document.addEventListener("fullscreenchange",m),document.addEventListener("webkitfullscreenchange",m)),n.addEventListener("click",_),t.addEventListener("click",_),s.addEventListener("change",d),d(),s.matches&&(h=window.setTimeout(()=>{o="corner",d()},4e3)),{setPlaying:f,toggleControls:g}}function au(){return document.body.classList.contains(ou)}function pp(n,t,e){const i=n.getBoundingClientRect();return au()?[e-i.top,i.right-t]:[t-i.left,e-i.top]}const ke=(n,t,e)=>Math.max(t,Math.min(e,n)),mp=3.46,Cc=(n,t,e)=>{const i=ke((e-n)/(t-n),0,1);return i*i*(3-2*i)},Pc=[[3.8,2.8,1.4],[3.6,2.1,2.9],[1.9,3.3,2.6],[4.2,3.9,3.5],[3.4,3.6,4.1]],sb=[[3.9,2.9,1.2],[4.1,2.6,3.2],[2,3.4,2.9],[4.2,3.9,3.4]],Rc=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,rb=`
uniform sampler2D u_scene;
uniform float u_threshold;
varying vec2 vUv;

void main() {
  vec3 c = texture2D(u_scene, vUv).rgb;
  gl_FragColor = vec4(max(c - vec3(u_threshold), vec3(0.0)), 1.0);
}
`,ob=`
uniform sampler2D u_tex;
uniform vec2 u_step;
varying vec2 vUv;

void main() {
  vec3 c = texture2D(u_tex, vUv).rgb * 0.2270270;
  c += texture2D(u_tex, vUv + u_step * 1.3846154).rgb * 0.3162162;
  c += texture2D(u_tex, vUv - u_step * 1.3846154).rgb * 0.3162162;
  c += texture2D(u_tex, vUv + u_step * 3.2307692).rgb * 0.0702703;
  c += texture2D(u_tex, vUv - u_step * 3.2307692).rgb * 0.0702703;
  gl_FragColor = vec4(c, 1.0);
}
`,ab=`
uniform sampler2D u_scene;
uniform sampler2D u_bloom;
uniform float u_bloomStrength;
uniform float u_exposure;
uniform float u_aspect;
uniform vec3 u_skyBase;
uniform vec3 u_skyGlow;
uniform vec3 u_floorHaze;
uniform float u_time;
varying vec2 vUv;

void main() {
  vec3 hdr = texture2D(u_scene, vUv).rgb
           + texture2D(u_bloom, vUv).rgb * u_bloomStrength;
  vec3 color = vec3(1.0) - exp(-max(hdr, vec3(0.0)) * u_exposure);
  color = pow(color, vec3(1.04));

  vec2 uv = (vUv - 0.5) * vec2(u_aspect, 1.0);
  vec3 sky = u_skyBase + u_skyGlow * exp(-dot(uv, uv) * 1.3);
  vec2 floorCloud = uv - vec2(0.0, -0.34);
  float haze = exp(-((floorCloud.x * floorCloud.x) / 0.21 + (floorCloud.y * floorCloud.y) / 0.045));
  sky += u_floorHaze * haze;

  float vig = 1.0 - 0.24 * smoothstep(0.28, 1.32, length(uv));
  vec3 finalCol = (color + sky) * vig;
  float ign = fract(52.9829189 * fract(dot(gl_FragCoord.xy + fract(u_time * 13.7) * 64.0, vec2(0.06711056, 0.00583715))));
  finalCol += (ign - 0.5) * (1.35 / 255.0);
  gl_FragColor = vec4(max(finalCol, vec3(0.0)), 1.0);
}
`;class lb{constructor(t,e={}){this.canvas=t,this.onStatus=e.onStatus||(()=>{}),this.onError=e.onError||(()=>{}),this.onSpark=e.onSpark||(()=>{}),this.onCanvasTap=e.onCanvasTap||(()=>{}),this.onIntroStart=e.onIntroStart||(()=>{}),this.onFirstFrame=e.onFirstFrame||(()=>{}),this._firstFrameRendered=!1,this.onIntroReveal=e.onIntroReveal||(()=>{}),this.onIntroComplete=e.onIntroComplete||(()=>{}),this.onFocusChange=e.onFocusChange||(()=>{}),this.onReticleUpdate=e.onReticleUpdate||(()=>{}),this.onPhotoFireworksChange=e.onPhotoFireworksChange||(()=>{}),this.playFireworksWithoutPhotos=e.playFireworksWithoutPhotos||(s=>s()),this.onFireworkSound=e.onFireworkSound||(()=>{}),this.onCandleStateChange=e.onCandleStateChange||(()=>{}),this.onSliceStart=e.onSliceStart||(()=>{}),this.onSliceComplete=e.onSliceComplete||(()=>{}),this.onCakeReset=e.onCakeReset||(()=>{}),this.onRestoreStart=e.onRestoreStart||(()=>{}),this.onCakeRestored=e.onCakeRestored||(()=>{}),this.onTapProgress=e.onTapProgress||(()=>{}),this.onTapFireworks=e.onTapFireworks||(()=>!1),this.candleExt=new Array(re.candleCount).fill(0),this.candleExtStart=new Array(re.candleCount).fill(null),this.candleState="lit",this.sliceProgress=new Array(re.sliceCount).fill(0),this.sliceOrder=[0,2,4,1,3],this.sliceAnim=null,this.restoreAnim=null,this.slicesStarted=0,this.cutCount=0,this.tapCombo=new nb({tapsNeeded:5,windowMs:4e3,cooldownMs:1500}),this.tapCount=0,this.lastTapAccepted=null,this._fxQueue=[],this._sliceFxIndex=0,this._tmpCakeWorld=new U,this.mobile=window.matchMedia("(pointer: coarse)").matches||Math.min(window.innerWidth,window.innerHeight)<650,this.quality="medium",this.themeId="classicEmerald",this.targetTheme=si[this.themeId],this.lerpState={palette:this.targetTheme.palette.map(s=>new U(...s)),starBody:new U(...this.targetTheme.starBody),starCore:new U(...this.targetTheme.starCore),skyBase:new U(...this.targetTheme.skyBase),skyGlow:new U(...this.targetTheme.skyGlow),floorHaze:new U(...this.targetTheme.floorHaze),ribbonColor:new U(...this.targetTheme.ribbonColor)},this._targetCakePalette=ru(this.targetTheme),this.cakeLerp=OM(this._targetCakePalette),this.solidCountdownVis=1,this.mode="TREE",this.modeBeforeFocus="TREE",this.focusedPhotoId=null,this.hoveredPhotoId=null,this.photoFocusFromPinch=!1,this.photoReleaseAt=1/0,this.gesturePerformanceMode=!1,this._handAim=new Vt,this._reticleVisible=!1,this.scatterFactor=0,this.countdownElapsed=null,this.fireworkCountdown=!1,this.autoRotate=!0,this.introDuration=3.6,this.introElapsed=0,this.introProgress=0,this.introStarBurstDone=!1,this.introUiRevealed=!1,this.introCompleted=!1;const i=this._defaultDistance();this.yaw=-Math.PI*.85,this.pitch=.2,this.distance=i*1.22,this.targetYaw=-Math.PI/2,this.targetPitch=.36,this.targetDistance=i,this.lastPortrait=this._isPortraitPhone(),this.elapsed=0,this.lastTs=0,this.active=!0,this.rafId=0,this.renderW=0,this.renderH=0,this.fpsFrames=0,this.fpsWindowStart=performance.now(),this.currentFps=0,this.dragging=new Map,this.lastPinchDist=0,this.pointerDownMeta=null,this._handDetected=!1,this._handSmoothX=null,this._handSmoothY=null,this._handMovingX=!1,this._handMovingY=!1,this._tmpVec=new U,this._crownVec=new U(0,re.flameBaseY+.22,0),this._raycaster=new B0,this._ndc=new Vt,this._hitPlane=new ds,this._hitPoint=new U,this._camDir=new U,this._initRenderer(),this._initScene(),this._initPostprocessing(),this._bindEvents(),this.setQuality(this.quality),this._resize(),this._startLoop()}_isPortraitPhone(){return this.mobile&&this.canvas.clientHeight>this.canvas.clientWidth*1.1}_defaultDistance(){return this._isPortraitPhone()?22:23}_initRenderer(){this.renderer=new US({canvas:this.canvas,antialias:!1,alpha:!1,depth:!0,stencil:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1}),this.renderer.toneMapping=Hi,this.renderer.outputColorSpace=cn,this.renderer.autoClear=!1;const t=this.renderer.getContext();this.starPointLimit=t.getParameter(t.ALIASED_POINT_SIZE_RANGE)[1]}_initScene(){var t;this.scene=new Tr,this.photoScene=new Tr,this.camera=new wn(47,1,.1,180),this.treeParticles=new eM(this.targetTheme),this.ribbonMesh=new sM(this.targetTheme),this.sparkBurst=new aM,this.shootingStars=[1.5,4,6.5].map(e=>new hM(e)),this.photoWall=new dM(this.renderer),this.photoFireworks=new RM((e,i,s)=>{s?(s.hadPhotos&&(this.scatterFactor=1),this.setMode("SCATTER")):!e&&this.fireworkCountdown&&this.cancelCountdown(),this.onPhotoFireworksChange(e,i)},void 0,this.playFireworksWithoutPhotos,this.onFireworkSound),this.scene.add(this.treeParticles.group),this.scene.add(this.ribbonMesh.mesh),this.scene.add(...this.shootingStars.map(e=>e.mesh)),this.solidScene=new Tr,this.solidCake=new $M(this.targetTheme),this.cakeLerp&&this.solidCake.setPalette(this.cakeLerp),this.petals=new eb(void 0,((t=this.cakeLerp)==null?void 0:t.accent)||null),this.solidScene.add(this.petals.mesh),this.solidScene.add(this.solidCake.root),this.decorScene=new Tr,this.decorScene.add(this.treeParticles.decorPoints),this.decorScene.add(this.sparkBurst.points),this.cutFlash=new DM,this.decorScene.add(this.cutFlash.group),this.photoScene.add(this.treeParticles.starDepthPoints),this.photoScene.add(this.photoWall.group)}_initPostprocessing(){this.postScene=new Tr,this.postCamera=new I0(-1,1,1,-1,0,1),this.extractMat=new ye({uniforms:{u_scene:{value:null},u_threshold:{value:.56}},vertexShader:Rc,fragmentShader:rb,depthTest:!1,depthWrite:!1}),this.blurMat=new ye({uniforms:{u_tex:{value:null},u_step:{value:new Vt(.002,0)}},vertexShader:Rc,fragmentShader:ob,depthTest:!1,depthWrite:!1}),this.compositeMat=new ye({uniforms:{u_scene:{value:null},u_bloom:{value:null},u_bloomStrength:{value:.44},u_exposure:{value:.92},u_aspect:{value:1},u_skyBase:{value:new U(...this.targetTheme.skyBase)},u_skyGlow:{value:new U(...this.targetTheme.skyGlow)},u_floorHaze:{value:new U(...this.targetTheme.floorHaze)},u_time:{value:0}},vertexShader:Rc,fragmentShader:ab,depthTest:!1,depthWrite:!1}),this.quadMesh=new Ee(new Ss(2,2),this.compositeMat),this.quadMesh.frustumCulled=!1,this.postScene.add(this.quadMesh),this.mainTarget=null,this.bloomA=null,this.bloomB=null,this.bloomReady=!1}_makeRenderTarget(t,e,i){return new xs(t,e,{type:i?so:Mi,minFilter:mn,magFilter:mn,wrapS:zi,wrapT:zi,depthBuffer:!1,stencilBuffer:!1})}_rebuildTargets(t,e){var r,o,a;(r=this.mainTarget)==null||r.dispose(),(o=this.bloomA)==null||o.dispose(),(a=this.bloomB)==null||a.dispose();const i=this.renderer.getContext(),s=this.renderer.capabilities.isWebGL2&&!!(i.getExtension("EXT_color_buffer_float")||i.getExtension("EXT_color_buffer_half_float"));this.mainTarget=this._makeRenderTarget(t,e,s),this.bloomA=this._makeRenderTarget(Math.max(1,t>>2),Math.max(1,e>>2),s),this.bloomB=this._makeRenderTarget(Math.max(1,t>>2),Math.max(1,e>>2),s),this.bloomReady=!0}_emitStatus(t){this.onStatus({count:this.treeParticles.particleCount,ms:t,mode:this.mode,theme:this.targetTheme.name,fps:this.currentFps})}setQuality(t){const e=ka[t]||ka.medium;this.quality=e.id;const i=this.mobile?e.scaleMobile:e.scaleDesktop,s=performance.now(),r=this.treeParticles.rebuild(i,e.sizeBoost),o=Math.round(performance.now()-s);this._resize(),this.onStatus({count:r,ms:o,mode:this.mode,theme:this.targetTheme.name,fps:this.currentFps})}setTheme(t){si[t]&&(this.themeId=t,this.targetTheme=si[t],this._targetCakePalette=ru(this.targetTheme),this.photoWall.setThemeAccent(this.targetTheme.accent),this._emitStatus())}setMode(t){this.resetTapCombo(),this.photoFireworks.stop(),this.cancelCountdown(),t!=="FOCUS"?(this.focusedPhotoId=null,this.hoveredPhotoId=null,this.photoFocusFromPinch=!1,this.photoReleaseAt=1/0,this.mode=t==="SCATTER"?"SCATTER":"TREE",this.modeBeforeFocus=this.mode):this.mode="FOCUS",this.mode!=="SCATTER"&&(this._reticleVisible=!1,this.onReticleUpdate({visible:!1})),this.onFocusChange(this.focusedPhotoId),this._emitStatus()}startCountdown(){this.mode==="TREE"&&(this.treeParticles.prepareCountdown(),this.countdownElapsed=0,this.countdownReducedMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches)}startPhotoFireworks(){const t=this.photoWall.items.map(i=>i.dataUrl).filter(Boolean);this.setMode("TREE");const e=window.matchMedia("(prefers-reduced-motion: reduce)").matches;return this.fireworkCountdown=this.photoFireworks.start(t,e,this.mobile),this.fireworkCountdown}cancelCountdown(){this.countdownElapsed=null,this.fireworkCountdown=!1}_advanceCountdown(t,e){if(!this.fireworkCountdown)return;if(this.countdownElapsed===null){e&&this.startCountdown();return}this.countdownElapsed+=t;const i=this.photoFireworks.hasPhotos?3:mp;this.countdownElapsed>=i&&this.cancelCountdown()}_candleWorldPos(t,e=0,i=this._tmpCakeWorld){const s=eu(t);if(!e)return i.set(s.x,s.y,s.z);const r=Math.cos(e),o=Math.sin(e);return i.set(s.x*r-s.z*o,s.y,s.x*o+s.z*r)}_scheduleFx(t,e,i){this._fxQueue.push({at:t,scope:e,fn:i})}_updateFx(){if(!this._fxQueue.length)return;const t=[];this._fxQueue=this._fxQueue.filter(e=>e.at<=this.elapsed?(t.push(e),!1):!0);for(const e of t)e.fn()}_burst(t,e=Pc){this.sparkBurst.trigger(t,e),this.treeParticles.triggerPulse(t)}getCakeState(){const t=this.candleExt.reduce((e,i)=>e+(1-Cc(0,.14,i)),0);return{candleState:this.candleState,candleExt:this.candleExt.map(e=>Number(e.toFixed(3))),litCandles:Math.round(t),blowOrder:this.lastBlowOrder||[],cutCount:this.cutCount,slicesStarted:this.slicesStarted,slicing:!!this.sliceAnim,restoring:!!this.restoreAnim,canRestore:this.cutCount>0&&!this.sliceAnim&&!this.restoreAnim,sliceProgress:this.sliceProgress.map(e=>Number(e.toFixed(3))),maxCuts:re.sliceCount,candleCount:re.candleCount}}blowCandles(){if(this.candleState!=="lit")return{started:!1,reason:this.candleState};const t=new U().setFromMatrixColumn(this.camera.matrixWorld,0),e=[];for(let s=0;s<re.candleCount;s++){const r=eu(s);e.push({i:s,screen:r.x*t.x+r.z*t.z})}e.sort((s,r)=>s.screen-r.screen);const i=this.elapsed+.06;return e.forEach(({i:s},r)=>{this.candleExtStart[s]=i+r*re.blowStagger}),this.lastBlowOrder=e.map(s=>s.i),this.candleState="blowing",this.onCandleStateChange("blowing"),e.forEach(({i:s},r)=>{const o=i+r*re.blowStagger+re.blowDuration*.08,a=()=>{const l=this._candleWorldPos(s,0,new U);this._burst(l,Pc)};this._fxQueue.push({at:o,scope:"cake",blowFx:!0,fn:a})}),{started:!0,order:this.lastBlowOrder}}relightCandles(){return this.candleState==="lit"?!1:(this._fxQueue=this._fxQueue.filter(t=>t.blowFx!==!0),this.candleExtStart.fill(null),this.candleExt.fill(0),this.candleState="lit",this.lastBlowOrder=[],this.treeParticles.setCandleExt(this.candleExt),this.treeParticles.setLitCount(1),this.onCandleStateChange("lit"),!0)}_celebrateWish(){for(let t=0;t<6;t++){const e=t/6*Math.PI*2+.35,i=2.5+t%2*1,s=new U(Math.cos(e)*i,7.3+t%3*.55,Math.sin(e)*i);this._scheduleFx(this.elapsed+.08+t*.11,"cake",()=>this._burst(s,Pc))}this._scheduleFx(this.elapsed+.1,"cake",()=>{this.onFireworkSound("burst",{pan:0,big:!1})})}cutCake(){if(this.candleState!=="out")return{ok:!1,reason:"candles-lit"};if(this.sliceAnim||this.restoreAnim)return{ok:!1,reason:"busy"};if(this.slicesStarted>=re.sliceCount)return{ok:!1,reason:"done"};const t=this.sliceOrder[this.slicesStarted];return this.slicesStarted+=1,this.sliceAnim={slice:t,start:this.elapsed},this.onSliceStart(t,this.slicesStarted),this._startSliceFx(t),{ok:!0,slice:t,index:this.slicesStarted}}restoreCake(){if(this.restoreAnim)return{ok:!1,reason:"restoring"};if(this.sliceAnim)return{ok:!1,reason:"slicing"};if(this.cutCount<=0)return{ok:!1,reason:"nothing"};const t=re.restoreDuration;return this.restoreAnim={start:this.elapsed,duration:t,from:this.sliceProgress.map(e=>e)},this.onRestoreStart(),{ok:!0,duration:t}}_startSliceFx(t){var s;const e=jS(t);(s=this.cutFlash)==null||s.play(this.elapsed,e.x,e.z,1.9);const i=[[1.4,6.6,.12],[2.3,4.6,.38],[3.2,2.4,.66],[5.9,1.7,1.22],[6.5,2.3,1.3]];for(const[r,o,a]of i)this._scheduleFx(this.elapsed+a,"cake",()=>{this._burst(new U(e.x*r,o,e.z*r),sb)});this._scheduleFx(this.elapsed+.06,"cake",()=>{this.onFireworkSound("burst",{pan:ke(e.x*.4,-.6,.6),big:!1})})}resetCake(){var t,e,i,s;this._fxQueue=[],this.candleExtStart.fill(null),this.candleExt.fill(0),this.candleState="lit",this.lastBlowOrder=[],this.sliceProgress.fill(0),this.sliceAnim=null,this.restoreAnim=null,this.slicesStarted=0,this.cutCount=0,this.lastBlowOrder=[],(t=this.cutFlash)==null||t.cancel(),(e=this.treeParticles)==null||e.setCandleExt(this.candleExt),(i=this.treeParticles)==null||i.setSliceProgress(this.sliceProgress),(s=this.treeParticles)==null||s.setLitCount(1),this.onCandleStateChange("lit"),this.onCakeReset()}resetTapCombo(){var t;(t=this.tapCombo)==null||t.reset(),this.tapCount=0}_registerCakeTap(){if(!this.tapCombo)return null;const t=(this.elapsed||0)*1e3,e=this.tapCombo.register(t);if(this.tapCount=e.triggered?0:e.count,e.triggered){const i=!!this.onTapFireworks(e);return this.lastTapAccepted=i,{...e,accepted:i}}return this.onTapProgress(e),e}getTapState(){var e,i;const t=(this.elapsed||0)*1e3;return{count:this.tapCount||0,required:((e=this.tapCombo)==null?void 0:e.tapsNeeded)??5,windowMs:((i=this.tapCombo)==null?void 0:i.windowMs)??4e3,cooldownMs:this.tapCombo?this.tapCombo.cooldownRemaining(t):0,lastAccepted:this.lastTapAccepted}}_updateCake(t){const e=re;let i=!1;for(let r=0;r<e.candleCount;r++){const o=this.candleExtStart[r],a=o===null?0:ke((this.elapsed-o)/e.blowDuration,0,1);a!==this.candleExt[r]&&(i=!0),this.candleExt[r]=a}if(this.candleState==="blowing"){const r=e.blowDuration*.14;this.candleExtStart.every(a=>a!==null&&this.elapsed-a>=r)&&(this.candleState="out",this.onCandleStateChange("out"),this._celebrateWish())}if(this.sliceAnim){const{slice:r,start:o}=this.sliceAnim,a=ke((this.elapsed-o)/e.sliceDuration,0,1);this.sliceProgress[r]=a*a*(3-2*a),a>=1&&(this.sliceAnim=null,this.cutCount+=1,this.onSliceComplete(this.cutCount,r))}else if(this.restoreAnim){const{start:r,duration:o,from:a}=this.restoreAnim,l=ke((this.elapsed-r)/o,0,1),c=l*l*(3-2*l);for(let h=0;h<this.sliceProgress.length;h++)this.sliceProgress[h]=(a[h]||0)*(1-c);l>=1&&(this.restoreAnim=null,this.sliceProgress.fill(0),this.sliceAnim=null,this.slicesStarted=0,this.cutCount=0,this.onCakeRestored())}i&&this.treeParticles.setCandleExt(this.candleExt),this.treeParticles.setSliceProgress(this.sliceProgress);let s=0;for(let r=0;r<e.candleCount;r++)s+=1-Cc(0,.14,this.candleExt[r]);this.treeParticles.setLitCount(s/e.candleCount)}_updateTree(t,e){const i=this.countdownElapsed??-1,s=this.fireworkCountdown?Gs.smoothstep(i,3,mp):0;let r=Math.min(3,i);r>=0&&this.countdownReducedMotion&&(r=Math.min(3,Math.floor(r)+.75));const o=Math.max(this.scatterFactor,ke(r/.65,0,1)*(1-s));this.treeParticles.update(t,this.elapsed,e,this.scatterFactor,this.introProgress,r,s),this.ribbonMesh.update(this.elapsed,o,this.lerpState.ribbonColor,this.introProgress),this.solidCountdownVis=1-Cc(0,.58,r)*(1-s)}_syncSolid(){var s,r;if(!this.solidCake)return;const t=this.introProgress??1,e=this.scatterFactor??0,i=this.elapsed??0;this.solidCake.setUniforms({intro:t,scatter:e,time:i,countdownVis:this.solidCountdownVis??1}),this.solidCake.setSliceProgress(this.sliceProgress||[]),this.cakeLerp&&this.solidCake.setPalette(this.cakeLerp),(r=this.petals)==null||r.setUniforms({intro:t,scatter:e,time:i,accent:((s=this.cakeLerp)==null?void 0:s.accent)||null})}resolvePhotoAtNDC(t,e,i=0){const s=this.treeParticles.starBodyDepthAtNDC(this.camera,t,e,this.renderW,this.renderH,this.starPointLimit);return this.photoWall.pickAtScreenPoint(this.camera,t,e,this.canvas.clientHeight,i,s)}resolveHandPhotoAtNDC(t,e){return this.resolvePhotoAtNDC(t,e,10)}focusPhoto(t,e=!1){return!t||!this.photoWall.hasVisiblePhotos()||!this.photoWall.items.some(i=>i.id===t)?!1:(this.photoFireworks.stop(),this.mode!=="FOCUS"&&(this.modeBeforeFocus=this.mode),this.focusedPhotoId=t,this.hoveredPhotoId=null,this._reticleVisible=!1,this.photoFocusFromPinch=e,this.photoReleaseAt=1/0,this.mode="FOCUS",this.targetYaw=this.yaw,this.targetPitch=this.pitch,this.targetDistance=this.distance,this.onReticleUpdate({visible:!1}),this.onFocusChange(t),this._emitStatus(),!0)}grabNearestPhoto(t=0,e=0,i=!1){if(!this.photoWall.hasVisiblePhotos())return!1;let s=null;if(i){if(this.mode!=="SCATTER")return!1;const r=this._reticleVisible?this._handAim:null;if(s=r&&this.hoveredPhotoId,!s)return this.triggerSparkAtNDC(r?r.x*2-1:t,r?1-r.y*2:e),!1}else s=this.photoWall.pickNearestToScreenPoint(this.camera,t,e,this.focusedPhotoId);return s?this.focusPhoto(s,i):!1}releasePinchedPhoto(){if(this.mode!=="FOCUS"||!this.photoFocusFromPinch)return;this.photoFocusFromPinch=!1;const t=this.photoWall.focusFlipRemaining(this.focusedPhotoId);t>0?this.photoReleaseAt=this.elapsed+t+.55:this.exitFocus()}exitFocus(t){if(this.mode!=="FOCUS"&&!this.focusedPhotoId)return;const e=t||this.modeBeforeFocus||"TREE";this.focusedPhotoId=null,this.photoFocusFromPinch=!1,this.photoReleaseAt=1/0,this.mode=e==="SCATTER"?"SCATTER":"TREE",this.onFocusChange(null),this._emitStatus()}setAutoRotate(t){this.autoRotate=!!t}resetView(){this.focusedPhotoId=null,this.targetYaw=-Math.PI/2,this.targetPitch=.36,this.targetDistance=this._defaultDistance(),this.setMode("TREE")}replayIntro(){this.resetTapCombo(),this.resetCake(),this.focusedPhotoId=null,this.setMode("TREE"),this.introElapsed=0,this.introProgress=0,this.introStarBurstDone=!1,this.introUiRevealed=!1,this.introCompleted=!1;const t=this._defaultDistance();this.yaw=-Math.PI*.85,this.pitch=.2,this.distance=t*1.22,this.targetYaw=-Math.PI/2,this.targetPitch=.36,this.targetDistance=t,this.onIntroStart()}triggerSparkAtClient(t,e){this._setPointerNDC(t,e),this.triggerSparkAtNDC(this._ndc.x,this._ndc.y)}_setPointerNDC(t,e){const[i,s]=pp(this.canvas,t,e);this._ndc.x=i/Math.max(1,this.canvas.clientWidth)*2-1,this._ndc.y=1-s/Math.max(1,this.canvas.clientHeight)*2}triggerSparkAtNDC(t,e){this._ndc.set(ke(t,-.95,.95),ke(e,-.95,.95)),this._raycaster.setFromCamera(this._ndc,this.camera);const i=this._isPortraitPhone()?5.15:4.35;this._tmpVec.set(0,i,0),this.camera.getWorldDirection(this._camDir),this._hitPlane.setFromNormalAndCoplanarPoint(this._camDir.negate(),this._tmpVec),this._raycaster.ray.intersectPlane(this._hitPlane,this._hitPoint)?(this._hitPoint.x=ke(this._hitPoint.x,-8,8),this._hitPoint.y=ke(this._hitPoint.y,.3,10.6),this._hitPoint.z=ke(this._hitPoint.z,-8,8)):this._hitPoint.copy(this._tmpVec),this.sparkBurst.trigger(this._hitPoint,this.targetTheme.sparkColors),this.treeParticles.triggerPulse(this._hitPoint),this.onSpark(this._hitPoint)}applyHandInput(t,e){const i=!!(t!=null&&t.detected&&this.mode==="SCATTER"&&this.photoWall.shouldRender());if(i){const s=this._handAim;if(!this._reticleVisible)s.set(t.pointerX,t.pointerY);else if(!t.aimFrozen){const o=t.pointerX-s.x,a=t.pointerY-s.y,l=Math.hypot(o*this.canvas.clientWidth,a*this.canvas.clientHeight);if(l>2.5){const c=14+8*ke((l-8)/48,0,1),h=(1-Math.exp(-e*c))*(1-2.5/l);s.x+=o*h,s.y+=a*h}}const r=this.hoveredPhotoId;this.hoveredPhotoId=this.resolveHandPhotoAtNDC(s.x*2-1,1-s.y*2),this.hoveredPhotoId&&!r&&(this.targetYaw=this.yaw,this.targetPitch=this.pitch,this.targetDistance=this.distance),this._reticleVisible=!0,this.onReticleUpdate({visible:!0,x:s.x,y:s.y,locked:!!this.hoveredPhotoId,pinching:!!t.pinching})}else this.hoveredPhotoId=null,this._reticleVisible=!1,this.onReticleUpdate({visible:!1});if(!t||!t.detected){this._handDetected=!1,this._handSmoothX=null,this._handSmoothY=null,this._handMovingX=!1,this._handMovingY=!1;return}if(this._handDetected=!0,this.mode==="FOCUS"||t.pinching||i&&(t.aimFrozen||this.hoveredPhotoId)){this._handSmoothX=t.x,this._handSmoothY=t.y,this._handMovingX=!1,this._handMovingY=!1;return}if(this._handSmoothX==null||this._handSmoothY==null)this._handSmoothX=t.x,this._handSmoothY=t.y,this._handMovingX=!1,this._handMovingY=!1;else{const l=1-Math.exp(-e*18),c=t.x-this._handSmoothX;if(!this._handMovingX&&Math.abs(c)>.016&&(this._handMovingX=!0),this._handMovingX)if(Math.abs(c)<=.002)this._handSmoothX=t.x,this._handMovingX=!1;else{const u=ke(c*l,-.25,.25);this._handSmoothX+=u,this.targetYaw-=u*2.72}const h=t.y-this._handSmoothY;if(!this._handMovingY&&Math.abs(h)>.016&&(this._handMovingY=!0),this._handMovingY)if(Math.abs(h)<=.002)this._handSmoothY=t.y,this._handMovingY=!1;else{const u=ke(h*l,-.25,.25);this._handSmoothY+=u,this.targetPitch=ke(this.targetPitch+u*.98,-.08,1.12)}}if(t.zoomFactor!==null&&t.zoomFactor!==void 0&&this.mode!=="FOCUS"){const s=33.5-t.zoomFactor*17.5,r=1-Math.exp(-e*4.5);this.targetDistance=ke(this.targetDistance+(s-this.targetDistance)*r,12,36)}}captureTreePosterFrame(){const t=this.yaw,e=this.pitch,i=this.distance,s=this.scatterFactor,r=this.introProgress,o=this.photoWall.visible,a=this.photoWall.anyOpacityVisible,l=this.photoWall.group.visible,c=this.renderH*.5/Math.tan(47*Math.PI/360);try{this.yaw=-Math.PI/2,this.pitch=.22,this.distance=25.5,this.scatterFactor=0,this.introProgress=1,this.photoWall.setVisible(!1),this.treeParticles.update(0,this.elapsed,c,0,1),this.ribbonMesh.update(this.elapsed,0,this.lerpState.ribbonColor,1),this._updateCamera(!1),this._renderFrame(!1);const h=this.renderer.domElement,u=document.createElement("canvas");u.width=h.width,u.height=h.height;const d=u.getContext("2d");if(!d)throw new Error("无法创建海报画布");return d.drawImage(h,0,0),u}finally{this.yaw=t,this.pitch=e,this.distance=i,this.scatterFactor=s,this.introProgress=r,this.photoWall.visible=o,this.photoWall.anyOpacityVisible=a,this.photoWall.group.visible=l,this._updateTree(0,c),this._updateCamera(),this._renderFrame()}}captureScreenshot(t,e){this._updateCamera(),this._renderFrame();const i=this.renderer.domElement,s=document.createElement("canvas");s.width=i.width,s.height=i.height;const r=s.getContext("2d");if(!r)throw new Error("无法创建图片绘图环境");if(r.drawImage(i,0,0),t&&e){const o=s.width/Math.max(1,this.canvas.clientWidth),a=s.height/Math.max(1,this.canvas.clientHeight),l=e.rect,c=au(),[h,u]=pp(this.canvas,c?l.right:l.left,l.top),d=c?l.width:l.height,f=Math.max(16,parseFloat(e.fontSize)*o);r.save(),r.font=`italic ${f}px ${e.fontFamily}`,r.fillStyle=e.color,r.shadowColor=e.glowColor,r.shadowBlur=14*o,r.textBaseline="alphabetic";const g=e.centered?s.width/2:h*o;r.textAlign=e.centered?"center":"left",r.fillText(t,g,(u+d*.8)*a),r.restore()}s.toBlob(o=>{if(!o)return;const a=URL.createObjectURL(o),l=document.createElement("a");l.href=a,l.download=`Birthday-Cake-${this.themeId}.png`,document.body.appendChild(l),l.click(),l.remove(),setTimeout(()=>URL.revokeObjectURL(a),1500)},"image/png")}_lerpTheme(t){var o,a;const e=1-Math.exp(-t*5.2),i=this.targetTheme,s=this._tmpVec;for(let l=0;l<5;l++)s.set(i.palette[l][0],i.palette[l][1],i.palette[l][2]),this.lerpState.palette[l].lerp(s,e);this.lerpState.starBody.lerp(s.set(...i.starBody),e),this.lerpState.starCore.lerp(s.set(...i.starCore),e),this.lerpState.skyBase.lerp(s.set(...i.skyBase),e),this.lerpState.skyGlow.lerp(s.set(...i.skyGlow),e),this.lerpState.floorHaze.lerp(s.set(...i.floorHaze),e),this.lerpState.ribbonColor.lerp(s.set(...i.ribbonColor),e),this.treeParticles.setLerpedTheme(this.lerpState.palette,this.lerpState.starBody,this.lerpState.starCore,this.lerpState.skyGlow),this._targetCakePalette&&this.cakeLerp&&(zM(this.cakeLerp,this._targetCakePalette,e),(o=this.solidCake)==null||o.setPalette(this.cakeLerp),(a=this.petals)==null||a.setAccent(this.cakeLerp.accent));const r=this.compositeMat.uniforms;r.u_skyBase.value.copy(this.lerpState.skyBase),r.u_skyGlow.value.copy(this.lerpState.skyGlow),r.u_floorHaze.value.copy(this.lerpState.floorHaze)}_updateCamera(t=!0){const e=Math.cos(this.pitch),i=Math.sin(this.pitch),s=Math.cos(this.yaw),r=Math.sin(this.yaw),o=this._isPortraitPhone()?5.15:4.25,a=t&&!this.mobile&&window.innerWidth>820?ke((this.camera.aspect-1.1)/.45,0,1):0,l=this.distance/(1+.12*a*(1-this.scatterFactor));this.camera.position.set(l*e*s,o+l*i,l*e*r),this.camera.lookAt(0,o,0)}setGesturePerformanceMode(t){const e=!!t;this.gesturePerformanceMode!==e&&(this.gesturePerformanceMode=e,this._resize())}_resize(){const t=Math.max(1,this.canvas.clientWidth||window.innerWidth),e=Math.max(1,this.canvas.clientHeight||window.innerHeight),i=ka[this.quality]||ka.medium;let s=Math.min(window.devicePixelRatio||1,this.mobile?Math.min(1.2,i.maxDpr):i.maxDpr),r=this.mobile?960:i.maxDim;this.gesturePerformanceMode&&(s=Math.min(s,this.mobile?.95:1.15),r=Math.min(r,this.mobile?760:1280));let o=Math.max(1,Math.round(t*s)),a=Math.max(1,Math.round(e*s));const l=Math.min(1,r/Math.max(o,a));o=Math.max(1,Math.round(o*l)),a=Math.max(1,Math.round(a*l));const c=this._isPortraitPhone();c!==this.lastPortrait&&(this.lastPortrait=c,this.targetDistance=this._defaultDistance()),!(o===this.renderW&&a===this.renderH)&&(this.renderW=o,this.renderH=a,this.renderer.setPixelRatio(1),this.renderer.setSize(o,a,!1),this._rebuildTargets(o,a),this.camera.aspect=o/a,this.camera.updateProjectionMatrix(),this.compositeMat.uniforms.u_aspect.value=o/a)}_renderFrame(t=!0){this._syncSolid();const e=t&&this.photoFireworks.hasPhotos&&!this.fireworkCountdown;this.treeParticles.setTreeVisible(!e),this.ribbonMesh.mesh.visible=!e,this.renderer.setRenderTarget(this.mainTarget),this.renderer.setClearColor(0,1),this.renderer.clear(!0,!1,!1),this.renderer.render(this.scene,this.camera),this.bloomReady&&(this.extractMat.uniforms.u_scene.value=this.mainTarget.texture,this.quadMesh.material=this.extractMat,this.renderer.setRenderTarget(this.bloomA),this.renderer.clear(!0,!1,!1),this.renderer.render(this.postScene,this.postCamera),this.blurMat.uniforms.u_tex.value=this.bloomA.texture,this.blurMat.uniforms.u_step.value.set(1/this.bloomA.width,0),this.quadMesh.material=this.blurMat,this.renderer.setRenderTarget(this.bloomB),this.renderer.render(this.postScene,this.postCamera),this.blurMat.uniforms.u_tex.value=this.bloomB.texture,this.blurMat.uniforms.u_step.value.set(0,1/this.bloomB.height),this.renderer.setRenderTarget(this.bloomA),this.renderer.render(this.postScene,this.postCamera)),this.compositeMat.uniforms.u_scene.value=this.mainTarget.texture,this.compositeMat.uniforms.u_bloom.value=this.bloomReady?this.bloomA.texture:this.mainTarget.texture,this.quadMesh.material=this.compositeMat,this.renderer.setRenderTarget(null),this.renderer.render(this.postScene,this.postCamera);const i=this.scatterFactor??0;!e&&this.solidCake&&this.solidScene&&i<.985?(this.solidCake.root.visible=(this.solidCountdownVis??1)>.01,this.petals.mesh.visible=!0,this.renderer.clearDepth(),this.renderer.render(this.solidScene,this.camera),this.decorScene&&this.renderer.render(this.decorScene,this.camera)):!e&&this.decorScene&&i<.985&&this.renderer.render(this.decorScene,this.camera),!e&&this.photoWall.shouldRender()&&(this.renderer.clearDepth(),this.renderer.render(this.photoScene,this.camera)),t&&this.photoFireworks.scene.visible&&this.renderer.render(this.photoFireworks.scene,this.photoFireworks.camera)}_bindEvents(){this._onResize=()=>this._resize(),window.addEventListener("resize",this._onResize),this._onVisibility=()=>{this.lastTs=0},document.addEventListener("visibilitychange",this._onVisibility),this._onContextLost=t=>{t.preventDefault(),this.active=!1,this.onError("图形上下文丢失，请刷新页面重新加载星河。")},this.canvas.addEventListener("webglcontextlost",this._onContextLost),this._onPointerDown=t=>{try{this.canvas.setPointerCapture(t.pointerId)}catch{}if(this.dragging.set(t.pointerId,[t.clientX,t.clientY]),this.dragging.size===1?this.pointerDownMeta={x:t.clientX,y:t.clientY,t:performance.now(),moved:!1}:this.pointerDownMeta=null,this.dragging.size===2){const e=[...this.dragging.values()];this.lastPinchDist=Math.hypot(e[0][0]-e[1][0],e[0][1]-e[1][1])}},this._onPointerMove=t=>{if(!this.dragging.has(t.pointerId))return;const e=this.dragging.get(t.pointerId),i=t.clientX-e[0],s=t.clientY-e[1];if(this.dragging.set(t.pointerId,[t.clientX,t.clientY]),this.pointerDownMeta&&Math.hypot(t.clientX-this.pointerDownMeta.x,t.clientY-this.pointerDownMeta.y)>7&&(this.pointerDownMeta.moved=!0),this.dragging.size===1){const r=t.pointerType==="touch"||this.mobile?1:-1,o=au();this.targetYaw+=(o?s:i)*.0065*r,this.targetPitch=ke(this.targetPitch+(o?-i:s)*.0048,-.08,1.12)}else if(this.dragging.size===2){const r=[...this.dragging.values()],o=Math.hypot(r[0][0]-r[1][0],r[0][1]-r[1][1]);this.lastPinchDist&&(this.targetDistance=ke(this.targetDistance+(this.lastPinchDist-o)*.045,12,36)),this.lastPinchDist=o}},this._onPointerUp=t=>{const e=this.pointerDownMeta;if(this.dragging.size===1&&e&&!e.moved&&performance.now()-e.t<320){t.type==="pointerup"&&this.onCanvasTap();let i=!1;if(this.photoWall.shouldRender()&&(this.mode==="SCATTER"||this.mode==="FOCUS")&&this.introProgress>=.72){this._setPointerNDC(t.clientX,t.clientY);const s=this.resolvePhotoAtNDC(this._ndc.x,this._ndc.y,4);this.mode==="FOCUS"?(this.exitFocus(),i=!0):s&&(i=this.focusPhoto(s))}i||(this.triggerSparkAtClient(t.clientX,t.clientY),this._registerCakeTap())}this.dragging.delete(t.pointerId),this.dragging.size<2&&(this.lastPinchDist=0),this.dragging.size===0&&(this.pointerDownMeta=null)},this._onWheel=t=>{t.preventDefault(),this.targetDistance=ke(this.targetDistance+t.deltaY*.013,12,36)},this.canvas.addEventListener("pointerdown",this._onPointerDown),this.canvas.addEventListener("pointermove",this._onPointerMove),this.canvas.addEventListener("pointerup",this._onPointerUp),this.canvas.addEventListener("pointercancel",this._onPointerUp),this.canvas.addEventListener("lostpointercapture",this._onPointerUp),this.canvas.addEventListener("wheel",this._onWheel,{passive:!1})}_startLoop(){const t=e=>{var h;if(!this.active)return;this.rafId=requestAnimationFrame(t);const i=this.lastTs?Math.min((e-this.lastTs)/1e3,.08):.016;if(this.lastTs=e,this.elapsed+=i,this.elapsed>=this.photoReleaseAt&&this.exitFocus(),this.introProgress<1&&(this.introElapsed+=i,this.introProgress=Math.min(1,this.introElapsed/this.introDuration),!this.introStarBurstDone&&this.introProgress>=.74&&(this.introStarBurstDone=!0,this.sparkBurst.trigger(this._crownVec,this.targetTheme.sparkColors),this.treeParticles.triggerPulse(this._crownVec)),!this.introUiRevealed&&this.introProgress>=.72&&(this.introUiRevealed=!0,this.onIntroReveal()),this.introProgress>=1&&!this.introCompleted&&(this.introCompleted=!0,this.onIntroComplete())),!this.dragging.size&&!this._handDetected&&this.autoRotate&&this.mode!=="FOCUS"&&!this.hoveredPhotoId){const u=this.mode==="SCATTER"?.045:.08;this.targetYaw+=i*u}const s=1-Math.exp(-i*(this.introProgress<.9?3.2:11));this.yaw+=(this.targetYaw-this.yaw)*s,this.pitch+=(this.targetPitch-this.pitch)*s,this.distance+=(this.targetDistance-this.distance)*s;const r=this.mode==="SCATTER"||this.mode==="FOCUS"&&this.modeBeforeFocus==="SCATTER"?1:0;this.scatterFactor+=(r-this.scatterFactor)*(1-Math.exp(-i*3.4));const o=this.introCompleted&&this.scatterFactor<.03;this._advanceCountdown(i,o);const a=o&&!this.fireworkCountdown;this.photoFireworks.update(i,a,this.renderW,this.renderH,this.targetTheme.accent),this._lerpTheme(i),this._updateCamera();const l=this.renderH*.5/Math.tan(47*Math.PI/360);this.compositeMat.uniforms.u_time.value=this.elapsed,this._updateFx(),this._updateCake(i),(h=this.cutFlash)==null||h.update(this.elapsed,this.photoFireworks.hasPhotos&&!this.fireworkCountdown),this._updateTree(i,l),this.sparkBurst.update(i,l);for(const u of this.shootingStars)u.update(i,this.camera,this.introProgress,this.lerpState.ribbonColor);this.photoWall.update(i,this.elapsed,this.camera,this.mode,this.focusedPhotoId,this.scatterFactor,this.introProgress,this.hoveredPhotoId),this._renderFrame(),this._firstFrameRendered||(this._firstFrameRendered=!0,this.onFirstFrame()),this.fpsFrames++;const c=e-this.fpsWindowStart;c>=500&&(this.currentFps=Math.round(this.fpsFrames*1e3/c),this.fpsFrames=0,this.fpsWindowStart=e,this._emitStatus())};this.rafId=requestAnimationFrame(t)}dispose(){var t,e,i,s,r,o;this.active=!1,cancelAnimationFrame(this.rafId),window.removeEventListener("resize",this._onResize),document.removeEventListener("visibilitychange",this._onVisibility),this.canvas.removeEventListener("webglcontextlost",this._onContextLost),this.canvas.removeEventListener("pointerdown",this._onPointerDown),this.canvas.removeEventListener("pointermove",this._onPointerMove),this.canvas.removeEventListener("pointerup",this._onPointerUp),this.canvas.removeEventListener("pointercancel",this._onPointerUp),this.canvas.removeEventListener("lostpointercapture",this._onPointerUp),this.canvas.removeEventListener("wheel",this._onWheel),(t=this.mainTarget)==null||t.dispose(),(e=this.bloomA)==null||e.dispose(),(i=this.bloomB)==null||i.dispose(),this.extractMat.dispose(),this.blurMat.dispose(),this.compositeMat.dispose(),this.quadMesh.geometry.dispose(),this.treeParticles.dispose(),this.ribbonMesh.dispose(),this.sparkBurst.dispose(),(s=this.cutFlash)==null||s.dispose(),(r=this.solidCake)==null||r.dispose(),(o=this.petals)==null||o.dispose();for(const a of this.shootingStars)a.dispose();this.photoWall.dispose(),this.photoFireworks.dispose(),this.renderer.dispose()}}var qr=typeof self<"u"?self:{};function Z0(n,t){t:{for(var e=["CLOSURE_FLAGS"],i=qr,s=0;s<e.length;s++)if((i=i[e[s]])==null){e=null;break t}e=i}return(n=e&&e[n])!=null?n:t}function Is(){throw Error("Invalid UTF8")}function gp(n,t){return t=String.fromCharCode.apply(null,t),n==null?t:n+t}let Wa,Lc;const cb=typeof TextDecoder<"u";let hb;const ub=typeof TextEncoder<"u";function J0(n){if(ub)n=(hb||(hb=new TextEncoder)).encode(n);else{let e=0;const i=new Uint8Array(3*n.length);for(let s=0;s<n.length;s++){var t=n.charCodeAt(s);if(t<128)i[e++]=t;else{if(t<2048)i[e++]=t>>6|192;else{if(t>=55296&&t<=57343){if(t<=56319&&s<n.length){const r=n.charCodeAt(++s);if(r>=56320&&r<=57343){t=1024*(t-55296)+r-56320+65536,i[e++]=t>>18|240,i[e++]=t>>12&63|128,i[e++]=t>>6&63|128,i[e++]=63&t|128;continue}s--}t=65533}i[e++]=t>>12|224,i[e++]=t>>6&63|128}i[e++]=63&t|128}}n=e===i.length?i:i.subarray(0,e)}return n}function Q0(n){qr.setTimeout((()=>{throw n}),0)}var lu,db=Z0(610401301,!1),_p=Z0(748402147,!0);function vp(){var n=qr.navigator;return n&&(n=n.userAgent)?n:""}const yp=qr.navigator;function Tl(n){return Tl[" "](n),n}lu=yp&&yp.userAgentData||null,Tl[" "]=function(){};const tg={};let No=null;function fb(n){const t=n.length;let e=3*t/4;e%3?e=Math.floor(e):"=.".indexOf(n[t-1])!=-1&&(e="=.".indexOf(n[t-2])!=-1?e-2:e-1);const i=new Uint8Array(e);let s=0;return(function(r,o){function a(c){for(;l<r.length;){const h=r.charAt(l++),u=No[h];if(u!=null)return u;if(!/^[\s\xa0]*$/.test(h))throw Error("Unknown base64 encoding at char: "+h)}return c}eg();let l=0;for(;;){const c=a(-1),h=a(0),u=a(64),d=a(64);if(d===64&&c===-1)break;o(c<<2|h>>4),u!=64&&(o(h<<4&240|u>>2),d!=64&&o(u<<6&192|d))}})(n,(function(r){i[s++]=r})),s!==e?i.subarray(0,s):i}function eg(){if(!No){No={};var n="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".split(""),t=["+/=","+/","-_=","-_.","-_"];for(let e=0;e<5;e++){const i=n.concat(t[e].split(""));tg[e]=i;for(let s=0;s<i.length;s++){const r=i[s];No[r]===void 0&&(No[r]=s)}}}}var pb=typeof Uint8Array<"u",ng=!(!(db&&lu&&lu.brands.length>0)&&(vp().indexOf("Trident")!=-1||vp().indexOf("MSIE")!=-1))&&typeof btoa=="function";const xp=/[-_.]/g,mb={"-":"+",_:"/",".":"="};function gb(n){return mb[n]||""}function ig(n){if(!ng)return fb(n);n=xp.test(n)?n.replace(xp,gb):n,n=atob(n);const t=new Uint8Array(n.length);for(let e=0;e<n.length;e++)t[e]=n.charCodeAt(e);return t}function Wu(n){return pb&&n!=null&&n instanceof Uint8Array}var Yr={};function js(){return _b||(_b=new Si(null,Yr))}function Xu(n){sg(Yr);var t=n.g;return(t=t==null||Wu(t)?t:typeof t=="string"?ig(t):null)==null?t:n.g=t}var Si=class{h(){return new Uint8Array(Xu(this)||0)}constructor(n,t){if(sg(t),this.g=n,n!=null&&n.length===0)throw Error("ByteString should be constructed with non-empty values")}};let _b,vb;function sg(n){if(n!==Yr)throw Error("illegal external caller")}function rg(n,t){n.__closure__error__context__984382||(n.__closure__error__context__984382={}),n.__closure__error__context__984382.severity=t}function cu(n){return rg(n=Error(n),"warning"),n}function jr(n,t){if(n!=null){var e=vb??(vb={}),i=e[n]||0;i>=t||(e[n]=i+1,rg(n=Error(),"incident"),Q0(n))}}function ho(){return typeof BigInt=="function"}var uo=typeof Symbol=="function"&&typeof Symbol()=="symbol";function Ei(n,t,e=!1){return typeof Symbol=="function"&&typeof Symbol()=="symbol"?e&&Symbol.for&&n?Symbol.for(n):n!=null?Symbol(n):Symbol():t}var yb=Ei("jas",void 0,!0),Sp=Ei(void 0,"0di"),Ro=Ei(void 0,"1oa"),Cn=Ei(void 0,Symbol()),xb=Ei(void 0,"0ub"),Sb=Ei(void 0,"0ubs"),hu=Ei(void 0,"0ubsb"),Mb=Ei(void 0,"0actk"),$r=Ei("m_m","Pa",!0),Mp=Ei();const og={Ga:{value:0,configurable:!0,writable:!0,enumerable:!1}},ag=Object.defineProperties,Mt=uo?yb:"Ga";var Js;const bp=[];function ia(n,t){uo||Mt in n||ag(n,og),n[Mt]|=t}function Xe(n,t){uo||Mt in n||ag(n,og),n[Mt]=t}function sa(n){return ia(n,34),n}function $o(n){return ia(n,8192),n}Xe(bp,7),Js=Object.freeze(bp);var Kr={};function Rn(n,t){return t===void 0?n.h!==$s&&!!(2&(0|n.v[Mt])):!!(2&t)&&n.h!==$s}const $s={};function qu(n,t){if(n!=null){if(typeof n=="string")n=n?new Si(n,Yr):js();else if(n.constructor!==Si)if(Wu(n))n=n.length?new Si(new Uint8Array(n),Yr):js();else{if(!t)throw Error();n=void 0}}return n}class Ep{constructor(t,e,i){this.g=t,this.h=e,this.l=i}next(){const t=this.g.next();return t.done||(t.value=this.h.call(this.l,t.value)),t}[Symbol.iterator](){return this}}var bb=Object.freeze({});function lg(n,t,e){const i=128&t?0:-1,s=n.length;var r;(r=!!s)&&(r=(r=n[s-1])!=null&&typeof r=="object"&&r.constructor===Object);const o=s+(r?-1:0);for(t=128&t?1:0;t<o;t++)e(t-i,n[t]);if(r){n=n[s-1];for(const a in n)!isNaN(a)&&e(+a,n[a])}}var cg={};function fo(n){return 128&n?cg:void 0}function Al(n){return n.Na=!0,n}var Eb=Al((n=>typeof n=="number")),wp=Al((n=>typeof n=="string")),wb=Al((n=>typeof n=="boolean")),Cl=typeof qr.BigInt=="function"&&typeof qr.BigInt(0)=="bigint";function Pn(n){var t=n;if(wp(t)){if(!/^\s*(?:-?[1-9]\d*|0)?\s*$/.test(t))throw Error(String(t))}else if(Eb(t)&&!Number.isSafeInteger(t))throw Error(String(t));return Cl?BigInt(n):n=wb(n)?n?"1":"0":wp(n)?n.trim()||"0":String(n)}var uu=Al((n=>Cl?n>=Ab&&n<=Pb:n[0]==="-"?Tp(n,Tb):Tp(n,Cb)));const Tb=Number.MIN_SAFE_INTEGER.toString(),Ab=Cl?BigInt(Number.MIN_SAFE_INTEGER):void 0,Cb=Number.MAX_SAFE_INTEGER.toString(),Pb=Cl?BigInt(Number.MAX_SAFE_INTEGER):void 0;function Tp(n,t){if(n.length>t.length)return!1;if(n.length<t.length||n===t)return!0;for(let e=0;e<n.length;e++){const i=n[e],s=t[e];if(i>s)return!1;if(i<s)return!0}}const Rb=typeof Uint8Array.prototype.slice=="function";let Lb,be=0,Ne=0;function Ap(n){const t=n>>>0;be=t,Ne=(n-t)/4294967296>>>0}function Zr(n){if(n<0){Ap(-n);const[t,e]=$u(be,Ne);be=t>>>0,Ne=e>>>0}else Ap(n)}function Yu(n){const t=Lb||(Lb=new DataView(new ArrayBuffer(8)));t.setFloat32(0,+n,!0),Ne=0,be=t.getUint32(0,!0)}function hg(n,t){const e=4294967296*t+(n>>>0);return Number.isSafeInteger(e)?e:Ko(n,t)}function Ib(n,t){return Pn(ho()?BigInt.asUintN(64,(BigInt(t>>>0)<<BigInt(32))+BigInt(n>>>0)):Ko(n,t))}function ug(n,t){return ho()?Pn(BigInt.asIntN(64,(BigInt.asUintN(32,BigInt(t))<<BigInt(32))+BigInt.asUintN(32,BigInt(n)))):Pn(ju(n,t))}function Ko(n,t){if(n>>>=0,(t>>>=0)<=2097151)var e=""+(4294967296*t+n);else ho()?e=""+(BigInt(t)<<BigInt(32)|BigInt(n)):(n=(16777215&n)+6777216*(e=16777215&(n>>>24|t<<8))+6710656*(t=t>>16&65535),e+=8147497*t,t*=2,n>=1e7&&(e+=n/1e7>>>0,n%=1e7),e>=1e7&&(t+=e/1e7>>>0,e%=1e7),e=t+Cp(e)+Cp(n));return e}function Cp(n){return n=String(n),"0000000".slice(n.length)+n}function ju(n,t){if(2147483648&t)if(ho())n=""+(BigInt(0|t)<<BigInt(32)|BigInt(n>>>0));else{const[e,i]=$u(n,t);n="-"+Ko(e,i)}else n=Ko(n,t);return n}function Pl(n){if(n.length<16)Zr(Number(n));else if(ho())n=BigInt(n),be=Number(n&BigInt(4294967295))>>>0,Ne=Number(n>>BigInt(32)&BigInt(4294967295));else{const t=+(n[0]==="-");Ne=be=0;const e=n.length;for(let i=t,s=(e-t)%6+t;s<=e;i=s,s+=6){const r=Number(n.slice(i,s));Ne*=1e6,be=1e6*be+r,be>=4294967296&&(Ne+=Math.trunc(be/4294967296),Ne>>>=0,be>>>=0)}if(t){const[i,s]=$u(be,Ne);be=i,Ne=s}}}function $u(n,t){return t=~t,n?n=1+~n:t+=1,[n,t]}function ri(n){return Array.prototype.slice.call(n)}const ra=typeof BigInt=="function"?BigInt.asIntN:void 0,Db=typeof BigInt=="function"?BigInt.asUintN:void 0,Ks=Number.isSafeInteger,Rl=Number.isFinite,Jr=Math.trunc,Fb=Pn(0);function Bo(n){if(n!=null&&typeof n!="number")throw Error(`Value of float/double field must be a number, found ${typeof n}: ${n}`);return n}function xi(n){return n==null||typeof n=="number"?n:n==="NaN"||n==="Infinity"||n==="-Infinity"?Number(n):void 0}function Zo(n){if(n!=null&&typeof n!="boolean"){var t=typeof n;throw Error(`Expected boolean but got ${t!="object"?t:n?Array.isArray(n)?"array":t:"null"}: ${n}`)}return n}function dg(n){return n==null||typeof n=="boolean"?n:typeof n=="number"?!!n:void 0}const Ub=/^-?([1-9][0-9]*|0)(\.[0-9]+)?$/;function oa(n){switch(typeof n){case"bigint":return!0;case"number":return Rl(n);case"string":return Ub.test(n);default:return!1}}function po(n){if(n==null)return n;if(typeof n=="string"&&n)n=+n;else if(typeof n!="number")return;return Rl(n)?0|n:void 0}function fg(n){if(n==null)return n;if(typeof n=="string"&&n)n=+n;else if(typeof n!="number")return;return Rl(n)?n>>>0:void 0}function pg(n){const t=n.length;return(n[0]==="-"?t<20||t===20&&n<="-9223372036854775808":t<19||t===19&&n<="9223372036854775807")?n:(Pl(n),ju(be,Ne))}function Ku(n){if(n=Jr(n),!Ks(n)){Zr(n);var t=be,e=Ne;(n=2147483648&e)&&(e=~e>>>0,(t=1+~t>>>0)==0&&(e=e+1>>>0)),n=typeof(t=hg(t,e))=="number"?n?-t:t:n?"-"+t:t}return n}function mg(n){var t=Jr(Number(n));return Ks(t)?String(t):((t=n.indexOf("."))!==-1&&(n=n.substring(0,t)),pg(n))}function gg(n){var t=Jr(Number(n));return Ks(t)?Pn(t):((t=n.indexOf("."))!==-1&&(n=n.substring(0,t)),ho()?Pn(ra(64,BigInt(n))):Pn(pg(n)))}function _g(n){return Ks(n)?n=Pn(Ku(n)):(n=Jr(n),Ks(n)?n=String(n):(Zr(n),n=ju(be,Ne)),n=Pn(n)),n}function fl(n){const t=typeof n;return n==null?n:t==="bigint"?Pn(ra(64,n)):oa(n)?t==="string"?gg(n):_g(n):void 0}function vg(n){if(typeof n!="string")throw Error();return n}function aa(n){if(n!=null&&typeof n!="string")throw Error();return n}function Ke(n){return n==null||typeof n=="string"?n:void 0}function Zu(n,t,e,i){return n!=null&&n[$r]===Kr?n:Array.isArray(n)?((i=(e=0|n[Mt])|32&i|2&i)!==e&&Xe(n,i),new t(n)):(e?2&i?((n=t[Sp])||(sa((n=new t).v),n=t[Sp]=n),t=n):t=new t:t=void 0,t)}function kb(n,t,e){if(t)t:{if(!oa(t=n))throw cu("int64");switch(typeof t){case"string":t=gg(t);break t;case"bigint":t=Pn(ra(64,t));break t;default:t=_g(t)}}else t=fl(n);return(n=t)==null?e?Fb:void 0:n}const Nb={};let Bb=(function(){try{return Tl(new class extends Map{constructor(){super()}}),!1}catch{return!0}})();class Ic{constructor(){this.g=new Map}get(t){return this.g.get(t)}set(t,e){return this.g.set(t,e),this.size=this.g.size,this}delete(t){return t=this.g.delete(t),this.size=this.g.size,t}clear(){this.g.clear(),this.size=this.g.size}has(t){return this.g.has(t)}entries(){return this.g.entries()}keys(){return this.g.keys()}values(){return this.g.values()}forEach(t,e){return this.g.forEach(t,e)}[Symbol.iterator](){return this.entries()}}const Ob=Bb?(Object.setPrototypeOf(Ic.prototype,Map.prototype),Object.defineProperties(Ic.prototype,{size:{value:0,configurable:!0,enumerable:!0,writable:!0}}),Ic):class extends Map{constructor(){super()}};function Pp(n){return n}function Dc(n){if(2&n.J)throw Error("Cannot mutate an immutable Map")}var Yi=class extends Ob{constructor(n,t,e=Pp,i=Pp){super(),this.J=0|n[Mt],this.K=t,this.S=e,this.fa=this.K?zb:i;for(let s=0;s<n.length;s++){const r=n[s],o=e(r[0],!1,!0);let a=r[1];t?a===void 0&&(a=null):a=i(r[1],!1,!0,void 0,void 0,this.J),super.set(o,a)}}V(n){return $o(Array.from(super.entries(),n))}clear(){Dc(this),super.clear()}delete(n){return Dc(this),super.delete(this.S(n,!0,!1))}entries(){if(this.K){var n=super.keys();n=new Ep(n,Gb,this)}else n=super.entries();return n}values(){if(this.K){var n=super.keys();n=new Ep(n,Yi.prototype.get,this)}else n=super.values();return n}forEach(n,t){this.K?super.forEach(((e,i,s)=>{n.call(t,s.get(i),i,s)})):super.forEach(n,t)}set(n,t){return Dc(this),(n=this.S(n,!0,!1))==null?this:t==null?(super.delete(n),this):super.set(n,this.fa(t,!0,!0,this.K,!1,this.J))}Ma(n){const t=this.S(n[0],!1,!0);n=n[1],n=this.K?n===void 0?null:n:this.fa(n,!1,!0,void 0,!1,this.J),super.set(t,n)}has(n){return super.has(this.S(n,!1,!1))}get(n){n=this.S(n,!1,!1);const t=super.get(n);if(t!==void 0){var e=this.K;return e?((e=this.fa(t,!1,!0,e,this.ra,this.J))!==t&&super.set(n,e),e):t}}[Symbol.iterator](){return this.entries()}};function zb(n,t,e,i,s,r){return n=Zu(n,i,e,r),s&&(n=Qu(n)),n}function Gb(n){return[n,this.get(n)]}let Vb;function Rp(){return Vb||(Vb=new Yi(sa([]),void 0,void 0,void 0,Nb))}function Ll(n){return Cn?n[Cn]:void 0}function pl(n,t){for(const e in n)!isNaN(e)&&t(n,+e,n[e])}Yi.prototype.toJSON=void 0;var du=class{};const Hb={Ka:!0};function Wb(n,t){t<100||jr(Sb,1)}function Il(n,t,e,i){const s=i!==void 0;i=!!i;var r,o=Cn;!s&&uo&&o&&(r=n[o])&&pl(r,Wb),o=[];var a=n.length;let l;r=4294967295;let c=!1;const h=!!(64&t),u=h?128&t?0:-1:void 0;1&t||(l=a&&n[a-1],l!=null&&typeof l=="object"&&l.constructor===Object?r=--a:l=void 0,!h||128&t||s||(c=!0,r=r-u+u)),t=void 0;for(var d=0;d<a;d++){let f=n[d];if(f!=null&&(f=e(f,i))!=null)if(h&&d>=r){const g=d-u;(t??(t={}))[g]=f}else o[d]=f}if(l)for(let f in l){if((a=l[f])==null||(a=e(a,i))==null)continue;let g;d=+f,h&&!Number.isNaN(d)&&(g=d+u)<r?o[g]=a:(t??(t={}))[f]=a}return t&&(c?o.push(t):o[r]=t),s&&Cn&&(n=Ll(n))&&n instanceof du&&(o[Cn]=(function(f){const g=new du;return pl(f,((_,m,p)=>{g[m]=ri(p)})),g.da=f.da,g})(n)),o}function Xb(n){return n[0]=Jo(n[0]),n[1]=Jo(n[1]),n}function Jo(n){switch(typeof n){case"number":return Number.isFinite(n)?n:""+n;case"bigint":return uu(n)?Number(n):""+n;case"boolean":return n?1:0;case"object":if(Array.isArray(n)){var t=0|n[Mt];return n.length===0&&1&t?void 0:Il(n,t,Jo)}if(n!=null&&n[$r]===Kr)return yg(n);if(n instanceof Si){if((t=n.g)==null)n="";else if(typeof t=="string")n=t;else{if(ng){for(var e="",i=0,s=t.length-10240;i<s;)e+=String.fromCharCode.apply(null,t.subarray(i,i+=10240));e+=String.fromCharCode.apply(null,i?t.subarray(i):t),t=btoa(e)}else{e===void 0&&(e=0),eg(),e=tg[e],i=Array(Math.floor(t.length/3)),s=e[64]||"";let c=0,h=0;for(;c<t.length-2;c+=3){var r=t[c],o=t[c+1],a=t[c+2],l=e[r>>2];r=e[(3&r)<<4|o>>4],o=e[(15&o)<<2|a>>6],a=e[63&a],i[h++]=l+r+o+a}switch(l=0,a=s,t.length-c){case 2:a=e[(15&(l=t[c+1]))<<2]||s;case 1:t=t[c],i[h]=e[t>>2]+e[(3&t)<<4|l>>4]+a+s}t=i.join("")}n=n.g=t}return n}return n instanceof Yi?n=n.size!==0?n.V(Xb):void 0:void 0}return n}let qb,Yb;function yg(n){return Il(n=n.v,0|n[Mt],Jo)}function Vs(n,t){return xg(n,t[0],t[1])}function xg(n,t,e,i=0){if(n==null){var s=32;e?(n=[e],s|=128):n=[],t&&(s=-16760833&s|(1023&t)<<14)}else{if(!Array.isArray(n))throw Error("narr");if(s=0|n[Mt],_p&&1&s)throw Error("rfarr");if(2048&s&&!(2&s)&&(function(){if(_p)throw Error("carr");jr(Mb,5)})(),256&s)throw Error("farr");if(64&s)return(s|i)!==s&&Xe(n,s|i),n;if(e&&(s|=128,e!==n[0]))throw Error("mid");t:{s|=64;var r=(e=n).length;if(r){var o=r-1;const l=e[o];if(l!=null&&typeof l=="object"&&l.constructor===Object){if((o-=t=128&s?0:-1)>=1024)throw Error("pvtlmt");for(var a in l)(r=+a)<o&&(e[r+t]=l[a],delete l[a]);s=-16760833&s|(1023&o)<<14;break t}}if(t){if((a=Math.max(t,r-(128&s?0:-1)))>1024)throw Error("spvt");s=-16760833&s|(1023&a)<<14}}}return Xe(n,64|s|i),n}function jb(n,t){if(typeof n!="object")return n;if(Array.isArray(n)){var e=0|n[Mt];return n.length===0&&1&e?void 0:Lp(n,e,t)}if(n!=null&&n[$r]===Kr)return Ip(n);if(n instanceof Yi){if(2&(t=n.J))return n;if(!n.size)return;if(e=sa(n.V()),n.K)for(n=0;n<e.length;n++){const i=e[n];let s=i[1];s=s==null||typeof s!="object"?void 0:s!=null&&s[$r]===Kr?Ip(s):Array.isArray(s)?Lp(s,0|s[Mt],!!(32&t)):void 0,i[1]=s}return e}return n instanceof Si?n:void 0}function Lp(n,t,e){return 2&t||(!e||4096&t||16&t?n=mo(n,t,!1,e&&!(16&t)):(ia(n,34),4&t&&Object.freeze(n))),n}function Ju(n,t,e){return n=new n.constructor(t),e&&(n.h=$s),n.m=$s,n}function Ip(n){const t=n.v,e=0|t[Mt];return Rn(n,e)?n:td(n,t,e)?Ju(n,t):mo(t,e)}function mo(n,t,e,i){return i??(i=!!(34&t)),n=Il(n,t,jb,i),i=32,e&&(i|=2),Xe(n,t=16769217&t|i),n}function Qu(n){const t=n.v,e=0|t[Mt];return Rn(n,e)?td(n,t,e)?Ju(n,t,!0):new n.constructor(mo(t,e,!1)):n}function go(n){if(n.h!==$s)return!1;var t=n.v;return ia(t=mo(t,0|t[Mt]),2048),n.v=t,n.h=void 0,n.m=void 0,!0}function _o(n){if(!go(n)&&Rn(n,0|n.v[Mt]))throw Error()}function Qs(n,t){t===void 0&&(t=0|n[Mt]),32&t&&!(4096&t)&&Xe(n,4096|t)}function td(n,t,e){return!!(2&e)||!(!(32&e)||4096&e)&&(Xe(t,2|e),n.h=$s,!0)}const Sg=Pn(0),os={};function we(n,t,e,i,s){if((t=ji(n.v,t,e,s))!==null||i&&n.m!==$s)return t}function ji(n,t,e,i){if(t===-1)return null;const s=t+(e?0:-1),r=n.length-1;let o,a;if(!(r<1+(e?0:-1))){if(s>=r)if(o=n[r],o!=null&&typeof o=="object"&&o.constructor===Object)e=o[t],a=!0;else{if(s!==r)return;e=o}else e=n[s];if(i&&e!=null){if((i=i(e))==null)return i;if(!Object.is(i,e))return a?o[t]=i:n[s]=i,i}return e}}function le(n,t,e,i){_o(n),Ge(n=n.v,0|n[Mt],t,e,i)}function Ge(n,t,e,i,s){const r=e+(s?0:-1);var o=n.length-1;if(o>=1+(s?0:-1)&&r>=o){const a=n[o];if(a!=null&&typeof a=="object"&&a.constructor===Object)return a[e]=i,t}return r<=o?(n[r]=i,t):(i!==void 0&&(e>=(o=(t??(t=0|n[Mt]))>>14&1023||536870912)?i!=null&&(n[o+(s?0:-1)]={[e]:i}):n[r]=i),t)}function Os(){return bb===void 0?2:4}function zs(n,t,e,i,s){let r=n.v,o=0|r[Mt];i=Rn(n,o)?1:i,s=!!s||i===3,i===2&&go(n)&&(r=n.v,o=0|r[Mt]);let a=(n=ed(r,t))===Js?7:0|n[Mt],l=nd(a,o);var c=!(4&l);if(c){4&l&&(n=ri(n),a=0,l=Ws(l,o),o=Ge(r,o,t,n));let h=0,u=0;for(;h<n.length;h++){const d=e(n[h]);d!=null&&(n[u++]=d)}u<h&&(n.length=u),e=-513&(4|l),l=e&=-1025,l&=-4097}return l!==a&&(Xe(n,l),2&l&&Object.freeze(n)),Mg(n,l,r,o,t,i,c,s)}function Mg(n,t,e,i,s,r,o,a){let l=t;return r===1||r===4&&(2&t||!(16&t)&&32&i)?Hs(t)||((t|=!n.length||o&&!(4096&t)||32&i&&!(4096&t||16&t)?2:256)!==l&&Xe(n,t),Object.freeze(n)):(r===2&&Hs(t)&&(n=ri(n),l=0,t=Ws(t,i),i=Ge(e,i,s,n)),Hs(t)||(a||(t|=16),t!==l&&Xe(n,t))),2&t||!(4096&t||16&t)||Qs(e,i),n}function ed(n,t,e){return n=ji(n,t,e),Array.isArray(n)?n:Js}function nd(n,t){return 2&t&&(n|=2),1|n}function Hs(n){return!!(2&n)&&!!(4&n)||!!(256&n)}function bg(n){return qu(n,!0)}function Eg(n){n=ri(n);for(let t=0;t<n.length;t++){const e=n[t]=ri(n[t]);Array.isArray(e[1])&&(e[1]=sa(e[1]))}return $o(n)}function fs(n,t,e,i){_o(n),Ge(n=n.v,0|n[Mt],t,(i==="0"?Number(e)===0:e===i)?void 0:e)}function vo(n,t,e){if(2&t)throw Error();const i=fo(t);let s=ed(n,e,i),r=s===Js?7:0|s[Mt],o=nd(r,t);return(2&o||Hs(o)||16&o)&&(o===r||Hs(o)||Xe(s,o),s=ri(s),r=0,o=Ws(o,t),Ge(n,t,e,s,i)),o&=-13,o!==r&&Xe(s,o),s}function Fc(n,t){var e=m1;return sd(id(n=n.v),n,void 0,e)===t?t:-1}function id(n){if(uo)return n[Ro]??(n[Ro]=new Map);if(Ro in n)return n[Ro];const t=new Map;return Object.defineProperty(n,Ro,{value:t}),t}function wg(n,t,e,i,s){const r=id(n),o=sd(r,n,t,e,s);return o!==i&&(o&&(t=Ge(n,t,o,void 0,s)),r.set(e,i)),t}function sd(n,t,e,i,s){let r=n.get(i);if(r!=null)return r;r=0;for(let o=0;o<i.length;o++){const a=i[o];ji(t,a,s)!=null&&(r!==0&&(e=Ge(t,e,r,void 0,s)),r=a)}return n.set(i,r),r}function rd(n,t,e){let i=0|n[Mt];const s=fo(i),r=ji(n,e,s);let o;if(r!=null&&r[$r]===Kr){if(!Rn(r))return go(r),r.v;o=r.v}else Array.isArray(r)&&(o=r);if(o){const a=0|o[Mt];2&a&&(o=mo(o,a))}return o=Vs(o,t),o!==r&&Ge(n,i,e,o,s),o}function Tg(n,t,e,i,s){let r=!1;if((i=ji(n,i,s,(o=>{const a=Zu(o,e,!1,t);return r=a!==o&&a!=null,a})))!=null)return r&&!Rn(i)&&Qs(n,t),i}function te(n,t,e,i){let s=n.v,r=0|s[Mt];if((t=Tg(s,r,t,e,i))==null)return t;if(r=0|s[Mt],!Rn(n,r)){const o=Qu(t);o!==t&&(go(n)&&(s=n.v,r=0|s[Mt]),r=Ge(s,r,e,t=o,i),Qs(s,r))}return t}function Ag(n,t,e,i,s,r,o,a){var l=Rn(n,e);r=l?1:r,o=!!o||r===3,l=a&&!l,(r===2||l)&&go(n)&&(e=0|(t=n.v)[Mt]);var c=(n=ed(t,s))===Js?7:0|n[Mt],h=nd(c,e);if(a=!(4&h)){var u=n,d=e;const f=!!(2&h);f&&(d|=2);let g=!f,_=!0,m=0,p=0;for(;m<u.length;m++){const S=Zu(u[m],i,!1,d);if(S instanceof i){if(!f){const x=Rn(S);g&&(g=!x),_&&(_=x)}u[p++]=S}}p<m&&(u.length=p),h|=4,h=_?-4097&h:4096|h,h=g?8|h:-9&h}if(h!==c&&(Xe(n,h),2&h&&Object.freeze(n)),l&&!(8&h||!n.length&&(r===1||r===4&&(2&h||!(16&h)&&32&e)))){for(Hs(h)&&(n=ri(n),h=Ws(h,e),e=Ge(t,e,s,n)),i=n,l=h,c=0;c<i.length;c++)(u=i[c])!==(h=Qu(u))&&(i[c]=h);l|=8,Xe(n,h=l=i.length?4096|l:-4097&l)}return Mg(n,h,t,e,s,r,a,o)}function $i(n,t,e){const i=n.v;return Ag(n,i,0|i[Mt],t,e,Os(),!1,!0)}function Cg(n){return n==null&&(n=void 0),n}function Pt(n,t,e,i,s){return le(n,e,i=Cg(i),s),i&&!Rn(i)&&Qs(n.v),n}function Ho(n,t,e,i){t:{var s=i=Cg(i);_o(n);const r=n.v;let o=0|r[Mt];if(s==null){const a=id(r);if(sd(a,r,o,e)!==t)break t;a.set(e,0)}else o=wg(r,o,e,t);Ge(r,o,t,s)}i&&!Rn(i)&&Qs(n.v)}function Ws(n,t){return-273&(2&t?2|n:-3&n)}function od(n,t,e,i){var s=i;_o(n),n=Ag(n,i=n.v,0|i[Mt],e,t,2,!0),s=s??new e,n.push(s),t=e=n===Js?7:0|n[Mt],(s=Rn(s))?(e&=-9,n.length===1&&(e&=-4097)):e|=4096,e!==t&&Xe(n,e),s||Qs(i)}function Xn(n,t,e){return po(we(n,t,void 0,e))}function Ie(n,t){return we(n,t,void 0,void 0,xi)??0}function Ki(n,t,e){if(e!=null){if(typeof e!="number"||!Rl(e))throw cu("int32");e|=0}le(n,t,e)}function Ct(n,t,e){le(n,t,Bo(e))}function Ln(n,t,e){fs(n,t,aa(e),"")}function ml(n,t,e){{_o(n);const o=n.v;let a=0|o[Mt];if(e==null)Ge(o,a,t);else{var i=n=e===Js?7:0|e[Mt],s=Hs(n),r=s||Object.isFrozen(e);for(s||(n=0),r||(e=ri(e),i=0,n=Ws(n,a),r=!1),n|=5,n|=(4&n?512&n?512:1024&n?1024:0:void 0)??1024,s=0;s<e.length;s++){const l=e[s],c=vg(l);Object.is(l,c)||(r&&(e=ri(e),i=0,n=Ws(n,a),r=!1),e[s]=c)}n!==i&&(r&&(e=ri(e),n=Ws(n,a)),Xe(e,n)),Ge(o,a,t,e)}}}function Dl(n,t,e){_o(n),zs(n,t,Ke,2,!0).push(vg(e))}var xr=class{constructor(n,t,e){if(this.buffer=n,e&&!t)throw Error();this.g=t}};function ad(n,t){if(typeof n=="string")return new xr(ig(n),t);if(Array.isArray(n))return new xr(new Uint8Array(n),t);if(n.constructor===Uint8Array)return new xr(n,!1);if(n.constructor===ArrayBuffer)return n=new Uint8Array(n),new xr(n,!1);if(n.constructor===Si)return t=Xu(n)||new Uint8Array(0),new xr(t,!0,n);if(n instanceof Uint8Array)return n=n.constructor===Uint8Array?n:new Uint8Array(n.buffer,n.byteOffset,n.byteLength),new xr(n,!1);throw Error()}function ld(n,t){let e,i=0,s=0,r=0;const o=n.h;let a=n.g;do e=o[a++],i|=(127&e)<<r,r+=7;while(r<32&&128&e);if(r>32)for(s|=(127&e)>>4,r=3;r<32&&128&e;r+=7)e=o[a++],s|=(127&e)<<r;if(Xs(n,a),!(128&e))return t(i>>>0,s>>>0);throw Error()}function cd(n){let t=0,e=n.g;const i=e+10,s=n.h;for(;e<i;){const r=s[e++];if(t|=r,(128&r)==0)return Xs(n,e),!!(127&t)}throw Error()}function Ms(n){const t=n.h;let e=n.g,i=t[e++],s=127&i;if(128&i&&(i=t[e++],s|=(127&i)<<7,128&i&&(i=t[e++],s|=(127&i)<<14,128&i&&(i=t[e++],s|=(127&i)<<21,128&i&&(i=t[e++],s|=i<<28,128&i&&128&t[e++]&&128&t[e++]&&128&t[e++]&&128&t[e++]&&128&t[e++])))))throw Error();return Xs(n,e),s}function bi(n){return Ms(n)>>>0}function gl(n){var t=n.h;const e=n.g;var i=t[e],s=t[e+1];const r=t[e+2];return t=t[e+3],Xs(n,n.g+4),n=2*((s=(i<<0|s<<8|r<<16|t<<24)>>>0)>>31)+1,i=s>>>23&255,s&=8388607,i==255?s?NaN:n*(1/0):i==0?1401298464324817e-60*n*s:n*Math.pow(2,i-150)*(s+8388608)}function $b(n){return Ms(n)}function Xs(n,t){if(n.g=t,t>n.l)throw Error()}function Pg(n,t){if(t<0)throw Error();const e=n.g;if((t=e+t)>n.l)throw Error();return n.g=t,e}function Rg(n,t){if(t==0)return js();var e=Pg(n,t);return n.Y&&n.j?e=n.h.subarray(e,e+t):(n=n.h,e=e===(t=e+t)?new Uint8Array(0):Rb?n.slice(e,t):new Uint8Array(n.subarray(e,t))),e.length==0?js():new Si(e,Yr)}var Dp=[];function Lg(n,t,e,i){if(_l.length){const s=_l.pop();return s.o(i),s.g.init(n,t,e,i),s}return new Kb(n,t,e,i)}function Ig(n){n.g.clear(),n.l=-1,n.h=-1,_l.length<100&&_l.push(n)}function Dg(n){var t=n.g;if(t.g==t.l)return!1;n.m=n.g.g;var e=bi(n.g);if(t=e>>>3,!((e&=7)>=0&&e<=5)||t<1)throw Error();return n.l=t,n.h=e,!0}function al(n){switch(n.h){case 0:n.h!=0?al(n):cd(n.g);break;case 1:Xs(n=n.g,n.g+8);break;case 2:if(n.h!=2)al(n);else{var t=bi(n.g);Xs(n=n.g,n.g+t)}break;case 5:Xs(n=n.g,n.g+4);break;case 3:for(t=n.l;;){if(!Dg(n))throw Error();if(n.h==4){if(n.l!=t)throw Error();break}al(n)}break;default:throw Error()}}function la(n,t,e){const i=n.g.l;var s=bi(n.g);let r=(s=n.g.g+s)-i;if(r<=0&&(n.g.l=s,e(t,n,void 0,void 0,void 0),r=s-n.g.g),r)throw Error();return n.g.g=s,n.g.l=i,t}function hd(n){var t=bi(n.g),e=Pg(n=n.g,t);if(n=n.h,cb){var i,s=n;(i=Lc)||(i=Lc=new TextDecoder("utf-8",{fatal:!0})),t=e+t,s=e===0&&t===s.length?s:s.subarray(e,t);try{var r=i.decode(s)}catch(a){if(Wa===void 0){try{i.decode(new Uint8Array([128]))}catch{}try{i.decode(new Uint8Array([97])),Wa=!0}catch{Wa=!1}}throw!Wa&&(Lc=void 0),a}}else{t=(r=e)+t,e=[];let a,l=null;for(;r<t;){var o=n[r++];o<128?e.push(o):o<224?r>=t?Is():(a=n[r++],o<194||(192&a)!=128?(r--,Is()):e.push((31&o)<<6|63&a)):o<240?r>=t-1?Is():(a=n[r++],(192&a)!=128||o===224&&a<160||o===237&&a>=160||(192&(i=n[r++]))!=128?(r--,Is()):e.push((15&o)<<12|(63&a)<<6|63&i)):o<=244?r>=t-2?Is():(a=n[r++],(192&a)!=128||a-144+(o<<28)>>30!=0||(192&(i=n[r++]))!=128||(192&(s=n[r++]))!=128?(r--,Is()):(o=(7&o)<<18|(63&a)<<12|(63&i)<<6|63&s,o-=65536,e.push(55296+(o>>10&1023),56320+(1023&o)))):Is(),e.length>=8192&&(l=gp(l,e),e.length=0)}r=gp(l,e)}return r}function Fg(n){const t=bi(n.g);return Rg(n.g,t)}function Fl(n,t,e){var i=bi(n.g);for(i=n.g.g+i;n.g.g<i;)e.push(t(n.g))}var Kb=class{constructor(n,t,e,i){if(Dp.length){const s=Dp.pop();s.init(n,t,e,i),n=s}else n=new class{constructor(s,r,o,a){this.h=null,this.j=!1,this.g=this.l=this.m=0,this.init(s,r,o,a)}init(s,r,o,{Y:a=!1,ea:l=!1}={}){this.Y=a,this.ea=l,s&&(s=ad(s,this.ea),this.h=s.buffer,this.j=s.g,this.m=r||0,this.l=o!==void 0?this.m+o:this.h.length,this.g=this.m)}clear(){this.h=null,this.j=!1,this.g=this.l=this.m=0,this.Y=!1}}(n,t,e,i);this.g=n,this.m=this.g.g,this.h=this.l=-1,this.o(i)}o({ha:n=!1}={}){this.ha=n}},_l=[];function Fp(n){return n?/^\d+$/.test(n)?(Pl(n),new fu(be,Ne)):null:Zb||(Zb=new fu(0,0))}var fu=class{constructor(n,t){this.h=n>>>0,this.g=t>>>0}};let Zb;function Up(n){return n?/^-?\d+$/.test(n)?(Pl(n),new pu(be,Ne)):null:Jb||(Jb=new pu(0,0))}var pu=class{constructor(n,t){this.h=n>>>0,this.g=t>>>0}};let Jb;function Nr(n,t,e){for(;e>0||t>127;)n.g.push(127&t|128),t=(t>>>7|e<<25)>>>0,e>>>=7;n.g.push(t)}function yo(n,t){for(;t>127;)n.g.push(127&t|128),t>>>=7;n.g.push(t)}function Ul(n,t){if(t>=0)yo(n,t);else{for(let e=0;e<9;e++)n.g.push(127&t|128),t>>=7;n.g.push(1)}}function ud(n){var t=be;n.g.push(t>>>0&255),n.g.push(t>>>8&255),n.g.push(t>>>16&255),n.g.push(t>>>24&255)}function Qr(n,t){t.length!==0&&(n.l.push(t),n.h+=t.length)}function Yn(n,t,e){yo(n.g,8*t+e)}function dd(n,t){return Yn(n,t,2),t=n.g.end(),Qr(n,t),t.push(n.h),t}function fd(n,t){var e=t.pop();for(e=n.h+n.g.length()-e;e>127;)t.push(127&e|128),e>>>=7,n.h++;t.push(e),n.h++}function kl(n,t,e){Yn(n,t,2),yo(n.g,e.length),Qr(n,n.g.end()),Qr(n,e)}function vl(n,t,e,i){e!=null&&(t=dd(n,t),i(e,n),fd(n,t))}function wi(){const n=class{constructor(){throw Error()}};return Object.setPrototypeOf(n,n.prototype),n}var pd=wi(),Ug=wi(),md=wi(),gd=wi(),_d=wi(),kg=wi(),Qb=wi(),Nl=wi(),Ng=wi(),Bg=wi();function Ti(n,t,e){var i=n.v;Cn&&Cn in i&&(i=i[Cn])&&delete i[t.g],t.h?t.j(n,t.h,t.g,e,t.l):t.j(n,t.g,e,t.l)}var bt=class{constructor(n,t){this.v=xg(n,t,void 0,2048)}toJSON(){return yg(this)}j(){var s;var n=FE,t=this.v,e=n.g,i=Cn;if(uo&&i&&((s=t[i])==null?void 0:s[e])!=null&&jr(xb,3),t=n.g,Mp&&Cn&&Mp===void 0&&(i=(e=this.v)[Cn])&&(i=i.da))try{i(e,t,Hb)}catch(r){Q0(r)}return n.h?n.m(this,n.h,n.g,n.l):n.m(this,n.g,n.defaultValue,n.l)}clone(){const n=this.v,t=0|n[Mt];return td(this,n,t)?Ju(this,n,!0):new this.constructor(mo(n,t,!1))}};bt.prototype[$r]=Kr,bt.prototype.toString=function(){return this.v.toString()};var xo=class{constructor(n,t,e){this.g=n,this.h=t,n=pd,this.l=!!n&&e===n||!1}};function Bl(n,t){return new xo(n,t,pd)}function Og(n,t,e,i,s){vl(n,e,Hg(t,i),s)}const tE=Bl((function(n,t,e,i,s){return n.h===2&&(la(n,rd(t,i,e),s),!0)}),Og),eE=Bl((function(n,t,e,i,s){return n.h===2&&(la(n,rd(t,i,e),s),!0)}),Og);var Ol=Symbol(),zl=Symbol(),mu=Symbol(),kp=Symbol(),Np=Symbol();let zg,Gg;function tr(n,t,e,i){var s=i[n];if(s)return s;(s={}).qa=i,s.T=(function(u){switch(typeof u){case"boolean":return qb||(qb=[0,void 0,!0]);case"number":return u>0?void 0:u===0?Yb||(Yb=[0,void 0]):[-u,void 0];case"string":return[0,u];case"object":return u}})(i[0]);var r=i[1];let o=1;r&&r.constructor===Object&&(s.ba=r,typeof(r=i[++o])=="function"&&(s.ma=!0,zg??(zg=r),Gg??(Gg=i[o+1]),r=i[o+=2]));const a={};for(;r&&Array.isArray(r)&&r.length&&typeof r[0]=="number"&&r[0]>0;){for(var l=0;l<r.length;l++)a[r[l]]=r;r=i[++o]}for(l=1;r!==void 0;){let u;typeof r=="number"&&(l+=r,r=i[++o]);var c=void 0;if(r instanceof xo?u=r:(u=tE,o--),u==null?void 0:u.l){r=i[++o],c=i;var h=o;typeof r=="function"&&(r=r(),c[h]=r),c=r}for(h=l+1,typeof(r=i[++o])=="number"&&r<0&&(h-=r,r=i[++o]);l<h;l++){const d=a[l];c?e(s,l,u,c,d):t(s,l,u,d)}}return i[n]=s}function Vg(n){return Array.isArray(n)?n[0]instanceof xo?n:[eE,n]:[n,void 0]}function Hg(n,t){return n instanceof bt?n.v:Array.isArray(n)?Vs(n,t):void 0}function vd(n,t,e,i){const s=e.g;n[t]=i?(r,o,a)=>s(r,o,a,i):s}function yd(n,t,e,i,s){const r=e.g;let o,a;n[t]=(l,c,h)=>r(l,c,h,a||(a=tr(zl,vd,yd,i).T),o||(o=xd(i)),s)}function xd(n){let t=n[mu];if(t!=null)return t;const e=tr(zl,vd,yd,n);return t=e.ma?(i,s)=>zg(i,s,e):(i,s)=>{for(;Dg(s)&&s.h!=4;){var r=s.l,o=e[r];if(o==null){var a=e.ba;a&&(a=a[r])&&(a=iE(a))!=null&&(o=e[r]=a)}if(o==null||!o(s,i,r)){if(o=(a=s).m,al(a),a.ha)var l=void 0;else l=a.g.g-o,a.g.g=o,l=Rg(a.g,l);o=void 0,a=i,l&&((o=a[Cn]??(a[Cn]=new du))[r]??(o[r]=[])).push(l)}}return(i=Ll(i))&&(i.da=e.qa[Np]),!0},n[mu]=t,n[Np]=nE.bind(n),t}function nE(n,t,e,i){var s=this[zl];const r=this[mu],o=Vs(void 0,s.T),a=Ll(n);if(a){var l=!1,c=s.ba;if(c){if(s=(h,u,d)=>{if(d.length!==0)if(c[u])for(const f of d){h=Lg(f);try{l=!0,r(o,h)}finally{Ig(h)}}else i==null||i(n,u,d)},t==null)pl(a,s);else if(a!=null){const h=a[t];h&&s(a,t,h)}if(l){let h=0|n[Mt];if(2&h&&2048&h&&!(e!=null&&e.Ka))throw Error();const u=fo(h),d=(f,g)=>{if(ji(n,f,u)!=null){if((e==null?void 0:e.Qa)===1)return;throw Error()}g!=null&&(h=Ge(n,h,f,g,u)),delete a[f]};t==null?lg(o,0|o[Mt],((f,g)=>{d(f,g)})):d(t,ji(o,t,u))}}}}function iE(n){const t=(n=Vg(n))[0].g;if(n=n[1]){const e=xd(n),i=tr(zl,vd,yd,n).T;return(s,r,o)=>t(s,r,o,i,e)}return t}function Gl(n,t,e){n[t]=e.h}function Vl(n,t,e,i){let s,r;const o=e.h;n[t]=(a,l,c)=>o(a,l,c,r||(r=tr(Ol,Gl,Vl,i).T),s||(s=Wg(i)))}function Wg(n){let t=n[kp];if(!t){const e=tr(Ol,Gl,Vl,n);t=(i,s)=>Xg(i,s,e),n[kp]=t}return t}function Xg(n,t,e){lg(n,0|n[Mt],((i,s)=>{if(s!=null){var r=(function(o,a){var l=o[a];if(l)return l;if((l=o.ba)&&(l=l[a])){var c=(l=Vg(l))[0].h;if(l=l[1]){const h=Wg(l),u=tr(Ol,Gl,Vl,l).T;l=o.ma?Gg(u,h):(d,f,g)=>c(d,f,g,u,h)}else l=c;return o[a]=l}})(e,i);r?r(t,s,i):i<500||jr(hu,3)}})),(n=Ll(n))&&pl(n,((i,s,r)=>{for(Qr(t,t.g.end()),i=0;i<r.length;i++)Qr(t,Xu(r[i])||new Uint8Array(0))}))}const sE=Pn(0);function So(n,t){if(Array.isArray(t)){var e=0|t[Mt];if(4&e)return t;for(var i=0,s=0;i<t.length;i++){const r=n(t[i]);r!=null&&(t[s++]=r)}return s<i&&(t.length=s),(n=-1537&(5|e))!==e&&Xe(t,n),2&n&&Object.freeze(t),t}}function sn(n,t,e){return new xo(n,t,e)}function Mo(n,t,e){return new xo(n,t,e)}function rn(n,t,e){Ge(n,0|n[Mt],t,e,fo(0|n[Mt]))}var rE=Bl((function(n,t,e,i,s){if(n.h!==2)return!1;if(n=ri(n=la(n,Vs([void 0,void 0],i),s)),s=fo(i=0|t[Mt]),2&i)throw Error();let r=ji(t,e,s);if(r instanceof Yi)(2&r.J)!=0?(r=r.V(),r.push(n),Ge(t,i,e,r,s)):r.Ma(n);else if(Array.isArray(r)){var o=0|r[Mt];8192&o||Xe(r,o|=8192),2&o&&(r=Eg(r),Ge(t,i,e,r,s)),r.push(n)}else Ge(t,i,e,$o([n]),s);return!0}),(function(n,t,e,i,s){if(t instanceof Yi)t.forEach(((r,o)=>{vl(n,e,Vs([o,r],i),s)}));else if(Array.isArray(t)){for(let r=0;r<t.length;r++){const o=t[r];Array.isArray(o)&&vl(n,e,Vs(o,i),s)}$o(t)}}));function qg(n,t,e){(t=xi(t))!=null&&(Yn(n,e,5),n=n.g,Yu(t),ud(n))}function Yg(n,t,e){if(t=(function(i){if(i==null)return i;const s=typeof i;if(s==="bigint")return String(ra(64,i));if(oa(i)){if(s==="string")return mg(i);if(s==="number")return Ku(i)}})(t),t!=null&&(typeof t=="string"&&Up(t),t!=null))switch(Yn(n,e,0),typeof t){case"number":n=n.g,Zr(t),Nr(n,be,Ne);break;case"bigint":e=BigInt.asUintN(64,t),e=new pu(Number(e&BigInt(4294967295)),Number(e>>BigInt(32))),Nr(n.g,e.h,e.g);break;default:e=Up(t),Nr(n.g,e.h,e.g)}}function jg(n,t,e){(t=po(t))!=null&&t!=null&&(Yn(n,e,0),Ul(n.g,t))}function $g(n,t,e){(t=dg(t))!=null&&(Yn(n,e,0),n.g.g.push(t?1:0))}function Kg(n,t,e){(t=Ke(t))!=null&&kl(n,e,J0(t))}function Zg(n,t,e,i,s){vl(n,e,Hg(t,i),s)}function Jg(n,t,e){(t=t==null||typeof t=="string"||t instanceof Si?t:void 0)!=null&&kl(n,e,ad(t,!0).buffer)}function Qg(n,t,e){(t=fg(t))!=null&&t!=null&&(Yn(n,e,0),yo(n.g,t))}function t1(n,t,e){return(n.h===5||n.h===2)&&(t=vo(t,0|t[Mt],e),n.h==2?Fl(n,gl,t):t.push(gl(n.g)),!0)}var Be=sn((function(n,t,e){return n.h===5&&(rn(t,e,gl(n.g)),!0)}),qg,Nl),oE=Mo(t1,(function(n,t,e){if((t=So(xi,t))!=null)for(let o=0;o<t.length;o++){var i=n,s=e,r=t[o];r!=null&&(Yn(i,s,5),i=i.g,Yu(r),ud(i))}}),Nl),Sd=Mo(t1,(function(n,t,e){if((t=So(xi,t))!=null&&t.length){Yn(n,e,2),yo(n.g,4*t.length);for(let i=0;i<t.length;i++)e=n.g,Yu(t[i]),ud(e)}}),Nl),aE=sn((function(n,t,e){return n.h===5&&(rn(t,e,(n=gl(n.g))===0?void 0:n),!0)}),qg,Nl),bs=sn((function(n,t,e){return n.h!==0?n=!1:(rn(t,e,ld(n.g,ug)),n=!0),n}),Yg,kg),Uc=sn((function(n,t,e){return n.h!==0?t=!1:(rn(t,e,(n=ld(n.g,ug))===sE?void 0:n),t=!0),t}),Yg,kg),lE=sn((function(n,t,e){return n.h!==0?n=!1:(rn(t,e,ld(n.g,Ib)),n=!0),n}),(function(n,t,e){if(t=(function(i){if(i==null)return i;var s=typeof i;if(s==="bigint")return String(Db(64,i));if(oa(i)){if(s==="string")return s=Jr(Number(i)),Ks(s)&&s>=0?i=String(s):((s=i.indexOf("."))!==-1&&(i=i.substring(0,s)),(s=i[0]!=="-"&&((s=i.length)<20||s===20&&i<="18446744073709551615"))||(Pl(i),i=Ko(be,Ne))),i;if(s==="number")return(i=Jr(i))>=0&&Ks(i)||(Zr(i),i=hg(be,Ne)),i}})(t),t!=null&&(typeof t=="string"&&Fp(t),t!=null))switch(Yn(n,e,0),typeof t){case"number":n=n.g,Zr(t),Nr(n,be,Ne);break;case"bigint":e=BigInt.asUintN(64,t),e=new fu(Number(e&BigInt(4294967295)),Number(e>>BigInt(32))),Nr(n.g,e.h,e.g);break;default:e=Fp(t),Nr(n.g,e.h,e.g)}}),Qb),ze=sn((function(n,t,e){return n.h===0&&(rn(t,e,Ms(n.g)),!0)}),jg,gd),ca=Mo((function(n,t,e){return(n.h===0||n.h===2)&&(t=vo(t,0|t[Mt],e),n.h==2?Fl(n,Ms,t):t.push(Ms(n.g)),!0)}),(function(n,t,e){if((t=So(po,t))!=null&&t.length){e=dd(n,e);for(let i=0;i<t.length;i++)Ul(n.g,t[i]);fd(n,e)}}),gd),Rr=sn((function(n,t,e){return n.h===0&&(rn(t,e,(n=Ms(n.g))===0?void 0:n),!0)}),jg,gd),Te=sn((function(n,t,e){return n.h===0&&(rn(t,e,cd(n.g)),!0)}),$g,Ug),qs=sn((function(n,t,e){return n.h===0&&(rn(t,e,(n=cd(n.g))===!1?void 0:n),!0)}),$g,Ug),tn=Mo((function(n,t,e){return n.h===2&&(n=hd(n),vo(t,0|t[Mt],e).push(n),!0)}),(function(n,t,e){if((t=So(Ke,t))!=null)for(let o=0;o<t.length;o++){var i=n,s=e,r=t[o];r!=null&&kl(i,s,J0(r))}}),md),gs=sn((function(n,t,e){return n.h===2&&(rn(t,e,(n=hd(n))===""?void 0:n),!0)}),Kg,md),he=sn((function(n,t,e){return n.h===2&&(rn(t,e,hd(n)),!0)}),Kg,md),je=(function(n,t,e=pd){return new xo(n,t,e)})((function(n,t,e,i,s){return n.h===2&&(i=Vs(void 0,i),vo(t,0|t[Mt],e).push(i),la(n,i,s),!0)}),(function(n,t,e,i,s){if(Array.isArray(t)){for(let r=0;r<t.length;r++)Zg(n,t[r],e,i,s);1&(n=0|t[Mt])||Xe(t,1|n)}})),Se=Bl((function(n,t,e,i,s,r){if(n.h!==2)return!1;let o=0|t[Mt];return wg(t,o,r,e,fo(o)),la(n,t=rd(t,i,e),s),!0}),Zg),e1=sn((function(n,t,e){return n.h===2&&(rn(t,e,Fg(n)),!0)}),Jg,Ng),cE=Mo((function(n,t,e){return(n.h===0||n.h===2)&&(t=vo(t,0|t[Mt],e),n.h==2?Fl(n,bi,t):t.push(bi(n.g)),!0)}),(function(n,t,e){if((t=So(fg,t))!=null)for(let o=0;o<t.length;o++){var i=n,s=e,r=t[o];r!=null&&(Yn(i,s,0),yo(i.g,r))}}),_d),hE=sn((function(n,t,e){return n.h===0&&(rn(t,e,(n=bi(n.g))===0?void 0:n),!0)}),Qg,_d),nn=sn((function(n,t,e){return n.h===0&&(rn(t,e,Ms(n.g)),!0)}),(function(n,t,e){(t=po(t))!=null&&(t=parseInt(t,10),Yn(n,e,0),Ul(n.g,t))}),Bg);class uE{constructor(t,e){var i=Dn;this.g=t,this.h=e,this.m=te,this.j=Pt,this.defaultValue=void 0,this.l=i.Oa!=null?cg:void 0}register(){Tl(this)}}function Ai(n,t){return new uE(n,t)}function Es(n,t){return(e,i)=>{{const r={ea:!0};i&&Object.assign(r,i),e=Lg(e,void 0,void 0,r);try{const o=new n,a=o.v;xd(t)(a,e);var s=o}finally{Ig(e)}}return s}}function Hl(n){return function(){const t=new class{constructor(){this.l=[],this.h=0,this.g=new class{constructor(){this.g=[]}length(){return this.g.length}end(){const o=this.g;return this.g=[],o}}}};Xg(this.v,t,tr(Ol,Gl,Vl,n)),Qr(t,t.g.end());const e=new Uint8Array(t.h),i=t.l,s=i.length;let r=0;for(let o=0;o<s;o++){const a=i[o];e.set(a,r),r+=a.length}return t.l=[e],e}}var Bp=class extends bt{constructor(n){super(n)}},Op=[0,gs,sn((function(n,t,e){return n.h===2&&(rn(t,e,(n=Fg(n))===js()?void 0:n),!0)}),(function(n,t,e){if(t!=null){if(t instanceof bt){const i=t.Ra;return void(i?(t=i(t),t!=null&&kl(n,e,ad(t,!0).buffer)):jr(hu,3))}if(Array.isArray(t))return void jr(hu,3)}Jg(n,t,e)}),Ng)];let kc,zp=globalThis.trustedTypes;function Gp(n){var t;return kc===void 0&&(kc=(function(){let e=null;if(!zp)return e;try{const i=s=>s;e=zp.createPolicy("goog#html",{createHTML:i,createScript:i,createScriptURL:i})}catch{}return e})()),n=(t=kc)?t.createScriptURL(n):n,new class{constructor(e){this.g=e}toString(){return this.g+""}}(n)}function Xa(n,...t){if(t.length===0)return Gp(n[0]);let e=n[0];for(let i=0;i<t.length;i++)e+=encodeURIComponent(t[i])+n[i+1];return Gp(e)}var n1=[0,ze,nn,Te,-1,ca,nn,-1,Te],dE=class extends bt{constructor(n){super(n)}},i1=[0,Te,he,Te,nn,-1,Mo((function(n,t,e){return(n.h===0||n.h===2)&&(t=vo(t,0|t[Mt],e),n.h==2?Fl(n,$b,t):t.push(Ms(n.g)),!0)}),(function(n,t,e){if((t=So(po,t))!=null&&t.length){e=dd(n,e);for(let i=0;i<t.length;i++)Ul(n.g,t[i]);fd(n,e)}}),Bg),he,-1,[0,Te,-1],nn,Te,-1],s1=[0,3,Te,-1,2,[0,[2],ze,Se,[0,sn((function(n,t,e){return n.h===0&&(rn(t,e,bi(n.g)),!0)}),Qg,_d)]],[0,nn,Te,nn,Te,nn,Te,he,-1],[0,[3,4],he,-1,Se,[0,ze],Se,[0,nn]],[0]],r1=[0,he,-2],Vp=class extends bt{constructor(n){super(n)}},o1=[0],a1=[0,ze,Te,1,Te,-4],Dn=class extends bt{constructor(n){super(n,2)}},Ve={};Ve[336783863]=[0,he,Te,-1,ze,[0,[1,2,3,4,5,6,7,8,9],Se,o1,Se,i1,Se,r1,Se,a1,Se,n1,Se,[0,he,-2],Se,[0,he,nn],Se,s1,Se,[0,nn,-1,Te]],[0,he],Te,[0,[1,3],[2,4],Se,[0,ca],-1,Se,[0,tn],-1,je,[0,he,-1]],he];var Hp=[0,Uc,-1,qs,-3,Uc,ca,gs,Rr,Uc,-1,qs,Rr,qs,-2,gs];function Me(n,t){Dl(n,3,t)}function Yt(n,t){Dl(n,4,t)}var vn=class extends bt{constructor(n){super(n,500)}o(n){return Pt(this,0,7,n)}},Wo=[-1,{}],Wp=[0,he,1,Wo],Xp=[0,he,tn,Wo];function jn(n,t){od(n,1,vn,t)}function Ae(n,t){Dl(n,10,t)}function ee(n,t){Dl(n,15,t)}var Fn=class extends bt{constructor(n){super(n,500)}o(n){return Pt(this,0,1001,n)}},l1=[-500,je,[-500,gs,-1,tn,-3,[-2,Ve,Te],je,Op,Rr,-1,Wp,Xp,je,[0,gs,qs],gs,Hp,Rr,tn,987,tn],4,je,[-500,he,-1,[-1,{}],998,he],je,[-500,he,tn,-1,[-2,{},Te],997,tn,-1],Rr,je,[-500,he,tn,Wo,998,tn],tn,Rr,Wp,Xp,je,[0,gs,-1,Wo],tn,-2,Hp,gs,-1,qs,[0,qs,hE],978,Wo,je,Op];Fn.prototype.g=Hl(l1);var fE=Es(Fn,l1),pE=class extends bt{constructor(n){super(n)}},c1=class extends bt{constructor(n){super(n)}g(){return $i(this,pE,1)}},h1=[0,je,[0,ze,Be,he,-1]],Wl=Es(c1,h1),mE=class extends bt{constructor(n){super(n)}},gE=class extends bt{constructor(n){super(n)}},Nc=class extends bt{constructor(n){super(n)}l(){return te(this,mE,2)}g(){return $i(this,gE,5)}},u1=Es(class extends bt{constructor(n){super(n)}},[0,tn,ca,Sd,[0,nn,[0,ze,-3],[0,Be,-3],[0,ze,-1,[0,je,[0,ze,-2]]],je,[0,Be,-1,he,Be]],he,-1,bs,je,[0,ze,Be],tn,bs]),d1=class extends bt{constructor(n){super(n)}},Br=Es(class extends bt{constructor(n){super(n)}},[0,je,[0,Be,-4]]),f1=class extends bt{constructor(n){super(n)}},ha=Es(class extends bt{constructor(n){super(n)}},[0,je,[0,Be,-4]]),_E=class extends bt{constructor(n){super(n)}},vE=[0,ze,-1,Sd,nn],p1=class extends bt{constructor(n){super(n)}};p1.prototype.g=Hl([0,Be,-4,bs]);var yE=class extends bt{constructor(n){super(n)}},xE=Es(class extends bt{constructor(n){super(n)}},[0,je,[0,1,ze,he,h1],bs]),qp=class extends bt{constructor(n){super(n)}},SE=class extends bt{constructor(n){super(n)}na(){const n=we(this,1,void 0,void 0,bg);return n??js()}},ME=class extends bt{constructor(n){super(n)}},m1=[1,2],bE=Es(class extends bt{constructor(n){super(n)}},[0,je,[0,m1,Se,[0,Sd],Se,[0,e1],ze,he],bs]),Md=class extends bt{constructor(n){super(n)}},g1=[0,he,ze,Be,tn,-1],Yp=class extends bt{constructor(n){super(n)}},EE=[0,Te,-1],jp=class extends bt{constructor(n){super(n)}},ll=[1,2,3,4,5,6],yl=class extends bt{constructor(n){super(n)}g(){return we(this,1,void 0,void 0,bg)!=null}l(){return Ke(we(this,2))!=null}},Re=class extends bt{constructor(n){super(n)}g(){return dg(we(this,2))??!1}},_1=[0,e1,he,[0,ze,bs,-1],[0,lE,bs]],Oe=[0,_1,Te,[0,ll,Se,a1,Se,i1,Se,n1,Se,o1,Se,r1,Se,s1],nn],Xl=class extends bt{constructor(n){super(n)}},bd=[0,Oe,Be,-1,ze],wE=Ai(502141897,Xl);Ve[502141897]=bd;var TE=Es(class extends bt{constructor(n){super(n)}},[0,[0,nn,-1,oE,cE],vE]),v1=class extends bt{constructor(n){super(n)}},y1=class extends bt{constructor(n){super(n)}},gu=[0,Oe,Be,[0,Oe],Te],AE=Ai(508968150,y1);Ve[508968150]=[0,Oe,bd,gu,Be,[0,[0,_1]]],Ve[508968149]=gu;var Sr=class extends bt{constructor(n){super(n)}l(){return te(this,Md,2)}g(){le(this,2)}},x1=[0,Oe,g1];Ve[478825465]=x1;var CE=class extends bt{constructor(n){super(n)}},S1=class extends bt{constructor(n){super(n)}},Ed=class extends bt{constructor(n){super(n)}},wd=class extends bt{constructor(n){super(n)}},M1=class extends bt{constructor(n){super(n)}},$p=[0,Oe,[0,Oe],x1,-1],b1=[0,Oe,Be,ze],Td=[0,Oe,Be],E1=[0,Oe,b1,Td,Be],PE=Ai(479097054,M1);Ve[479097054]=[0,Oe,E1,$p],Ve[463370452]=$p,Ve[464864288]=b1;var RE=Ai(462713202,wd);Ve[462713202]=E1,Ve[474472470]=Td;var LE=class extends bt{constructor(n){super(n)}},w1=class extends bt{constructor(n){super(n)}},T1=class extends bt{constructor(n){super(n)}},A1=class extends bt{constructor(n){super(n)}},Ad=[0,Oe,Be,-1,ze],_u=[0,Oe,Be,Te];A1.prototype.g=Hl([0,Oe,Td,[0,Oe],bd,gu,Ad,_u]);var C1=class extends bt{constructor(n){super(n)}},IE=Ai(456383383,C1);Ve[456383383]=[0,Oe,g1];var P1=class extends bt{constructor(n){super(n)}},DE=Ai(476348187,P1);Ve[476348187]=[0,Oe,EE];var R1=class extends bt{constructor(n){super(n)}},Kp=class extends bt{constructor(n){super(n)}},L1=[0,nn,-1],FE=Ai(458105876,class extends bt{constructor(n){super(n)}g(){let n;var t=this.v;const e=0|t[Mt];return n=Rn(this,e),t=(function(i,s,r,o){var a=Kp;!o&&go(i)&&(r=0|(s=i.v)[Mt]);var l=ji(s,2);if(i=!1,l==null){if(o)return Rp();l=[]}else if(l.constructor===Yi){if(!(2&l.J)||o)return l;l=l.V()}else Array.isArray(l)?i=!!(2&(0|l[Mt])):l=[];if(o){if(!l.length)return Rp();i||(i=!0,sa(l))}else i&&(i=!1,$o(l),l=Eg(l));return!i&&32&r&&ia(l,32),r=Ge(s,r,2,o=new Yi(l,a,kb,void 0)),i||Qs(s,r),o})(this,t,e,n),!n&&Kp&&(t.ra=!0),t}});Ve[458105876]=[0,L1,rE,[!0,bs,[0,he,-1,tn]],[0,ca,Te,nn]];var Cd=class extends bt{constructor(n){super(n)}},I1=Ai(458105758,Cd);Ve[458105758]=[0,Oe,he,L1];var Bc=class extends bt{constructor(n){super(n)}},Zp=[0,aE,-1,qs],UE=class extends bt{constructor(n){super(n)}},D1=class extends bt{constructor(n){super(n)}},vu=[1,2];D1.prototype.g=Hl([0,vu,Se,Zp,Se,[0,je,Zp]]);var F1=class extends bt{constructor(n){super(n)}},kE=Ai(443442058,F1);Ve[443442058]=[0,Oe,he,ze,Be,tn,-1,Te,Be],Ve[514774813]=Ad;var U1=class extends bt{constructor(n){super(n)}},NE=Ai(516587230,U1);function yu(n,t){return t=t?t.clone():new Md,n.displayNamesLocale!==void 0?le(t,1,aa(n.displayNamesLocale)):n.displayNamesLocale===void 0&&le(t,1),n.maxResults!==void 0?Ki(t,2,n.maxResults):"maxResults"in n&&le(t,2),n.scoreThreshold!==void 0?Ct(t,3,n.scoreThreshold):"scoreThreshold"in n&&le(t,3),n.categoryAllowlist!==void 0?ml(t,4,n.categoryAllowlist):"categoryAllowlist"in n&&le(t,4),n.categoryDenylist!==void 0?ml(t,5,n.categoryDenylist):"categoryDenylist"in n&&le(t,5),t}function k1(n){const t=Number(n);return Number.isSafeInteger(t)?t:String(n)}function Pd(n,t=-1,e=""){return{categories:n.map((i=>({index:Xn(i,1)??0??-1,score:Ie(i,2)??0,categoryName:Ke(we(i,3))??""??"",displayName:Ke(we(i,4))??""??""}))),headIndex:t,headName:e}}function BE(n){const t={classifications:$i(n,yE,1).map((e=>{var i;return Pd(((i=te(e,c1,4))==null?void 0:i.g())??[],Xn(e,2)??0,Ke(we(e,3))??"")}))};return(function(e){return e==null?e:typeof e=="bigint"?(uu(e)?e=Number(e):(e=ra(64,e),e=uu(e)?Number(e):String(e)),e):oa(e)?typeof e=="number"?Ku(e):mg(e):void 0})(we(n,2,void 0,void 0,fl))!=null&&(t.timestampMs=k1(we(n,2,void 0,void 0,fl)??Sg)),t}function N1(n){var o,a;var t=zs(n,3,xi,Os()),e=zs(n,2,po,Os()),i=zs(n,1,Ke,Os()),s=zs(n,9,Ke,Os());const r={categories:[],keypoints:[]};for(let l=0;l<t.length;l++)r.categories.push({score:t[l],index:e[l]??-1,categoryName:i[l]??"",displayName:s[l]??""});if((t=(o=te(n,Nc,4))==null?void 0:o.l())&&(r.boundingBox={originX:Xn(t,1,os)??0,originY:Xn(t,2,os)??0,width:Xn(t,3,os)??0,height:Xn(t,4,os)??0,angle:0}),(a=te(n,Nc,4))==null?void 0:a.g().length)for(const l of te(n,Nc,4).g())r.keypoints.push({x:we(l,1,void 0,os,xi)??0,y:we(l,2,void 0,os,xi)??0,score:we(l,4,void 0,os,xi)??0,label:Ke(we(l,3,void 0,os))??""});return r}function ql(n){const t=[];for(const e of $i(n,f1,1))t.push({x:Ie(e,1)??0,y:Ie(e,2)??0,z:Ie(e,3)??0,visibility:Ie(e,4)??0});return t}function Xo(n){const t=[];for(const e of $i(n,d1,1))t.push({x:Ie(e,1)??0,y:Ie(e,2)??0,z:Ie(e,3)??0,visibility:Ie(e,4)??0});return t}function Jp(n){return Array.from(n,(t=>t>127?t-256:t))}function Qp(n,t){if(n.length!==t.length)throw Error(`Cannot compute cosine similarity between embeddings of different sizes (${n.length} vs. ${t.length}).`);let e=0,i=0,s=0;for(let r=0;r<n.length;r++)e+=n[r]*t[r],i+=n[r]*n[r],s+=t[r]*t[r];if(i<=0||s<=0)throw Error("Cannot compute cosine similarity on embedding with 0 norm.");return e/Math.sqrt(i*s)}let qa;Ve[516587230]=[0,Oe,Ad,_u,Be],Ve[518928384]=_u;const OE=new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11]);async function B1(n){if(n)return!0;if(qa===void 0)try{await WebAssembly.instantiate(OE),qa=!0}catch{qa=!1}return qa}async function Ya(n,t,e){return{wasmLoaderPath:`${t}/${n}_${e=`wasm${e?"_module":""}${await B1(e)?"":"_nosimd"}_internal`}.js`,wasmBinaryPath:`${t}/${n}_${e}.wasm`}}var Cr=class{};function O1(){var n=navigator;return typeof OffscreenCanvas<"u"&&(!(function(t=navigator){return(t=t.userAgent).includes("Safari")&&!t.includes("Chrome")})(n)||!!((n=n.userAgent.match(/Version\/([\d]+).*Safari/))&&n.length>=1&&Number(n[1])>=17))}async function tm(n){if(typeof importScripts!="function"){const t=document.createElement("script");return t.src=n.toString(),t.crossOrigin="anonymous",new Promise(((e,i)=>{t.addEventListener("load",(()=>{e()}),!1),t.addEventListener("error",(s=>{i(s)}),!1),document.body.appendChild(t)}))}try{importScripts(n.toString())}catch(t){if(!(t instanceof TypeError))throw t;{const e=self.import;e?await e(n.toString()):await import(n.toString())}}}function z1(n){return n.videoWidth!==void 0?[n.videoWidth,n.videoHeight]:n.naturalWidth!==void 0?[n.naturalWidth,n.naturalHeight]:n.displayWidth!==void 0?[n.displayWidth,n.displayHeight]:[n.width,n.height]}function Et(n,t,e){n.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target"),e(t=n.i.stringToNewUTF8(t)),n.i._free(t)}function em(n,t,e){if(!n.i.canvas)throw Error("No OpenGL canvas configured.");if(e?n.i._bindTextureToStream(e):n.i._bindTextureToCanvas(),!(e=n.i.canvas.getContext("webgl2")||n.i.canvas.getContext("webgl")))throw Error("Failed to obtain WebGL context from the provided canvas. `getContext()` should only be invoked with `webgl` or `webgl2`.");n.i.gpuOriginForWebTexturesIsBottomLeft&&e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!0),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,t),n.i.gpuOriginForWebTexturesIsBottomLeft&&e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1);const[i,s]=z1(t);return!n.l||i===n.i.canvas.width&&s===n.i.canvas.height||(n.i.canvas.width=i,n.i.canvas.height=s),[i,s]}function nm(n,t,e){n.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target");const i=new Uint32Array(t.length);for(let s=0;s<t.length;s++)i[s]=n.i.stringToNewUTF8(t[s]);t=n.i._malloc(4*i.length),n.i.HEAPU32.set(i,t>>2),e(t);for(const s of i)n.i._free(s);n.i._free(t)}function ui(n,t,e){n.i.simpleListeners=n.i.simpleListeners||{},n.i.simpleListeners[t]=e}function as(n,t,e){let i=[];n.i.simpleListeners=n.i.simpleListeners||{},n.i.simpleListeners[t]=(s,r,o)=>{r?(e(i,o),i=[]):i.push(s)}}Cr.forVisionTasks=function(n,t=!1){return Ya("vision",n??Xa``,t)},Cr.forTextTasks=function(n,t=!1){return Ya("text",n??Xa``,t)},Cr.forGenAiTasks=function(n,t=!1){return Ya("genai",n??Xa``,t)},Cr.forAudioTasks=function(n,t=!1){return Ya("audio",n??Xa``,t)},Cr.isSimdSupported=function(n=!1){return B1(n)};async function zE(n,t,e,i){return n=await(async(s,r,o,a,l)=>{if(r&&await tm(r),!self.ModuleFactory||o&&(await tm(o),!self.ModuleFactory))throw Error("ModuleFactory not set.");return self.Module&&l&&((r=self.Module).locateFile=l.locateFile,l.mainScriptUrlOrBlob&&(r.mainScriptUrlOrBlob=l.mainScriptUrlOrBlob)),l=await self.ModuleFactory(self.Module||l),self.ModuleFactory=self.Module=void 0,new s(l,a)})(n,e.wasmLoaderPath,e.assetLoaderPath,t,{locateFile:s=>s.endsWith(".wasm")?e.wasmBinaryPath.toString():e.assetBinaryPath&&s.endsWith(".data")?e.assetBinaryPath.toString():s}),await n.o(i),n}function Oc(n,t){const e=te(n.baseOptions,yl,1)||new yl;typeof t=="string"?(le(e,2,aa(t)),le(e,1)):t instanceof Uint8Array&&(le(e,1,qu(t,!1)),le(e,2)),Pt(n.baseOptions,0,1,e)}function im(n){try{const t=n.H.length;if(t===1)throw Error(n.H[0].message);if(t>1)throw Error("Encountered multiple errors: "+n.H.map((e=>e.message)).join(", "))}finally{n.H=[]}}function gt(n,t){n.C=Math.max(n.C,t)}function Yl(n,t){n.B=new vn,Ln(n.B,2,"PassThroughCalculator"),Me(n.B,"free_memory"),Yt(n.B,"free_memory_unused_out"),Ae(t,"free_memory"),jn(t,n.B)}function to(n,t){Me(n.B,t),Yt(n.B,t+"_unused_out")}function jl(n){n.g.addBoolToStream(!0,"free_memory",n.C)}var xu=class{constructor(n){this.g=n,this.H=[],this.C=0,this.g.setAutoRenderToScreen(!1)}l(n,t=!0){var e,i,s,r,o,a;if(t){const l=n.baseOptions||{};if((e=n.baseOptions)!=null&&e.modelAssetBuffer&&((i=n.baseOptions)!=null&&i.modelAssetPath))throw Error("Cannot set both baseOptions.modelAssetPath and baseOptions.modelAssetBuffer");if(!((s=te(this.baseOptions,yl,1))!=null&&s.g()||(r=te(this.baseOptions,yl,1))!=null&&r.l()||(o=n.baseOptions)!=null&&o.modelAssetBuffer||(a=n.baseOptions)!=null&&a.modelAssetPath))throw Error("Either baseOptions.modelAssetPath or baseOptions.modelAssetBuffer must be set");if((function(c,h){let u=te(c.baseOptions,jp,3);if(!u){var d=u=new jp,f=new Vp;Ho(d,4,ll,f)}"delegate"in h&&(h.delegate==="GPU"?(h=u,d=new dE,Ho(h,2,ll,d)):(h=u,d=new Vp,Ho(h,4,ll,d))),Pt(c.baseOptions,0,3,u)})(this,l),l.modelAssetPath)return fetch(l.modelAssetPath.toString()).then((c=>{if(c.ok)return c.arrayBuffer();throw Error(`Failed to fetch model: ${l.modelAssetPath} (${c.status})`)})).then((c=>{try{this.g.i.FS_unlink("/model.dat")}catch{}this.g.i.FS_createDataFile("/","model.dat",new Uint8Array(c),!0,!1,!1),Oc(this,"/model.dat"),this.m(),this.L()}));if(l.modelAssetBuffer instanceof Uint8Array)Oc(this,l.modelAssetBuffer);else if(l.modelAssetBuffer)return(async function(c){const h=[];for(var u=0;;){const{done:d,value:f}=await c.read();if(d)break;h.push(f),u+=f.length}if(h.length===0)return new Uint8Array(0);if(h.length===1)return h[0];c=new Uint8Array(u),u=0;for(const d of h)c.set(d,u),u+=d.length;return c})(l.modelAssetBuffer).then((c=>{Oc(this,c),this.m(),this.L()}))}return this.m(),this.L(),Promise.resolve()}L(){}ca(){let n;if(this.g.ca((t=>{n=fE(t)})),!n)throw Error("Failed to retrieve CalculatorGraphConfig");return n}setGraph(n,t){this.g.attachErrorListener(((e,i)=>{this.H.push(Error(i))})),this.g.Ja(),this.g.setGraph(n,t),this.B=void 0,im(this)}finishProcessing(){this.g.finishProcessing(),im(this)}close(){this.B=void 0,this.g.closeGraph()}};function ys(n,t){if(!n)throw Error(`Unable to obtain required WebGL resource: ${t}`);return n}xu.prototype.close=xu.prototype.close;class GE{constructor(t,e,i,s){this.g=t,this.h=e,this.m=i,this.l=s}bind(){this.g.bindVertexArray(this.h)}close(){this.g.deleteVertexArray(this.h),this.g.deleteBuffer(this.m),this.g.deleteBuffer(this.l)}}function sm(n,t,e){const i=n.g;if(e=ys(i.createShader(e),"Failed to create WebGL shader"),i.shaderSource(e,t),i.compileShader(e),!i.getShaderParameter(e,i.COMPILE_STATUS))throw Error(`Could not compile WebGL shader: ${i.getShaderInfoLog(e)}`);return i.attachShader(n.h,e),e}function rm(n,t){const e=n.g,i=ys(e.createVertexArray(),"Failed to create vertex array");e.bindVertexArray(i);const s=ys(e.createBuffer(),"Failed to create buffer");e.bindBuffer(e.ARRAY_BUFFER,s),e.enableVertexAttribArray(n.O),e.vertexAttribPointer(n.O,2,e.FLOAT,!1,0,0),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,-1,1,1,1,1,-1]),e.STATIC_DRAW);const r=ys(e.createBuffer(),"Failed to create buffer");return e.bindBuffer(e.ARRAY_BUFFER,r),e.enableVertexAttribArray(n.L),e.vertexAttribPointer(n.L,2,e.FLOAT,!1,0,0),e.bufferData(e.ARRAY_BUFFER,new Float32Array(t?[0,1,0,0,1,0,1,1]:[0,0,0,1,1,1,1,0]),e.STATIC_DRAW),e.bindBuffer(e.ARRAY_BUFFER,null),e.bindVertexArray(null),new GE(e,i,s,r)}function Rd(n,t){if(n.g){if(t!==n.g)throw Error("Cannot change GL context once initialized")}else n.g=t}function VE(n,t,e,i){return Rd(n,t),n.h||(n.m(),n.D()),e?(n.u||(n.u=rm(n,!0)),e=n.u):(n.A||(n.A=rm(n,!1)),e=n.A),t.useProgram(n.h),e.bind(),n.l(),n=i(),e.g.bindVertexArray(null),n}function G1(n,t,e){return Rd(n,t),n=ys(t.createTexture(),"Failed to create texture"),t.bindTexture(t.TEXTURE_2D,n),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,e??t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,e??t.LINEAR),t.bindTexture(t.TEXTURE_2D,null),n}function V1(n,t,e){Rd(n,t),n.B||(n.B=ys(t.createFramebuffer(),"Failed to create framebuffe.")),t.bindFramebuffer(t.FRAMEBUFFER,n.B),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,e,0)}function HE(n){var t;(t=n.g)==null||t.bindFramebuffer(n.g.FRAMEBUFFER,null)}var H1=class{H(){return`
  precision mediump float;
  varying vec2 vTex;
  uniform sampler2D inputTexture;
  void main() {
    gl_FragColor = texture2D(inputTexture, vTex);
  }
 `}m(){const n=this.g;if(this.h=ys(n.createProgram(),"Failed to create WebGL program"),this.X=sm(this,`
  attribute vec2 aVertex;
  attribute vec2 aTex;
  varying vec2 vTex;
  void main(void) {
    gl_Position = vec4(aVertex, 0.0, 1.0);
    vTex = aTex;
  }`,n.VERTEX_SHADER),this.W=sm(this,this.H(),n.FRAGMENT_SHADER),n.linkProgram(this.h),!n.getProgramParameter(this.h,n.LINK_STATUS))throw Error(`Error during program linking: ${n.getProgramInfoLog(this.h)}`);this.O=n.getAttribLocation(this.h,"aVertex"),this.L=n.getAttribLocation(this.h,"aTex")}D(){}l(){}close(){if(this.h){const n=this.g;n.deleteProgram(this.h),n.deleteShader(this.X),n.deleteShader(this.W)}this.B&&this.g.deleteFramebuffer(this.B),this.A&&this.A.close(),this.u&&this.u.close()}};function Oi(n,t){switch(t){case 0:return n.g.find((e=>e instanceof Uint8Array));case 1:return n.g.find((e=>e instanceof Float32Array));case 2:return n.g.find((e=>typeof WebGLTexture<"u"&&e instanceof WebGLTexture));default:throw Error(`Type is not supported: ${t}`)}}function Su(n){var t=Oi(n,1);if(!t){if(t=Oi(n,0))t=new Float32Array(t).map((i=>i/255));else{t=new Float32Array(n.width*n.height);const i=eo(n);var e=Ld(n);if(V1(e,i,W1(n)),"iPad Simulator;iPhone Simulator;iPod Simulator;iPad;iPhone;iPod".split(";").includes(navigator.platform)||navigator.userAgent.includes("Mac")&&"document"in self&&"ontouchend"in self.document){e=new Float32Array(n.width*n.height*4),i.readPixels(0,0,n.width,n.height,i.RGBA,i.FLOAT,e);for(let s=0,r=0;s<t.length;++s,r+=4)t[s]=e[r]}else i.readPixels(0,0,n.width,n.height,i.RED,i.FLOAT,t)}n.g.push(t)}return t}function W1(n){let t=Oi(n,2);if(!t){const e=eo(n);t=q1(n);const i=Su(n),s=X1(n);e.texImage2D(e.TEXTURE_2D,0,s,n.width,n.height,0,e.RED,e.FLOAT,i),Mu(n)}return t}function eo(n){if(!n.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return n.h||(n.h=ys(n.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),n.h}function X1(n){if(n=eo(n),!ja)if(n.getExtension("EXT_color_buffer_float")&&n.getExtension("OES_texture_float_linear")&&n.getExtension("EXT_float_blend"))ja=n.R32F;else{if(!n.getExtension("EXT_color_buffer_half_float"))throw Error("GPU does not fully support 4-channel float32 or float16 formats");ja=n.R16F}return ja}function Ld(n){return n.l||(n.l=new H1),n.l}function q1(n){const t=eo(n);t.viewport(0,0,n.width,n.height),t.activeTexture(t.TEXTURE0);let e=Oi(n,2);return e||(e=G1(Ld(n),t,n.m?t.LINEAR:t.NEAREST),n.g.push(e),n.j=!0),t.bindTexture(t.TEXTURE_2D,e),e}function Mu(n){n.h.bindTexture(n.h.TEXTURE_2D,null)}var ja,Ye=class{constructor(n,t,e,i,s,r,o){this.g=n,this.m=t,this.j=e,this.canvas=i,this.l=s,this.width=r,this.height=o,this.j&&--om===0&&console.error("You seem to be creating MPMask instances without invoking .close(). This leaks resources.")}Fa(){return!!Oi(this,0)}ka(){return!!Oi(this,1)}R(){return!!Oi(this,2)}ja(){return(t=Oi(n=this,0))||(t=Su(n),t=new Uint8Array(t.map((e=>Math.round(255*e)))),n.g.push(t)),t;var n,t}ia(){return Su(this)}N(){return W1(this)}clone(){const n=[];for(const t of this.g){let e;if(t instanceof Uint8Array)e=new Uint8Array(t);else if(t instanceof Float32Array)e=new Float32Array(t);else{if(!(t instanceof WebGLTexture))throw Error(`Type is not supported: ${t}`);{const i=eo(this),s=Ld(this);i.activeTexture(i.TEXTURE1),e=G1(s,i,this.m?i.LINEAR:i.NEAREST),i.bindTexture(i.TEXTURE_2D,e);const r=X1(this);i.texImage2D(i.TEXTURE_2D,0,r,this.width,this.height,0,i.RED,i.FLOAT,null),i.bindTexture(i.TEXTURE_2D,null),V1(s,i,e),VE(s,i,!1,(()=>{q1(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),Mu(this)})),HE(s),Mu(this)}}n.push(e)}return new Ye(n,this.m,this.R(),this.canvas,this.l,this.width,this.height)}close(){this.j&&eo(this).deleteTexture(Oi(this,2)),om=-1}};Ye.prototype.close=Ye.prototype.close,Ye.prototype.clone=Ye.prototype.clone,Ye.prototype.getAsWebGLTexture=Ye.prototype.N,Ye.prototype.getAsFloat32Array=Ye.prototype.ia,Ye.prototype.getAsUint8Array=Ye.prototype.ja,Ye.prototype.hasWebGLTexture=Ye.prototype.R,Ye.prototype.hasFloat32Array=Ye.prototype.ka,Ye.prototype.hasUint8Array=Ye.prototype.Fa;var om=250;function oi(...n){return n.map((([t,e])=>({start:t,end:e})))}const WE=(function(n){return class extends n{Ja(){this.i._registerModelResourcesGraphService()}}})((am=class{constructor(n,t){this.l=!0,this.i=n,this.g=null,this.h=0,this.m=typeof this.i._addIntToInputStream=="function",t!==void 0?this.i.canvas=t:O1()?this.i.canvas=new OffscreenCanvas(1,1):(console.warn("OffscreenCanvas not supported and GraphRunner constructor glCanvas parameter is undefined. Creating backup canvas."),this.i.canvas=document.createElement("canvas"))}async initializeGraph(n){const t=await(await fetch(n)).arrayBuffer();n=!(n.endsWith(".pbtxt")||n.endsWith(".textproto")),this.setGraph(new Uint8Array(t),n)}setGraphFromString(n){this.setGraph(new TextEncoder().encode(n),!1)}setGraph(n,t){const e=n.length,i=this.i._malloc(e);this.i.HEAPU8.set(n,i),t?this.i._changeBinaryGraph(e,i):this.i._changeTextGraph(e,i),this.i._free(i)}configureAudio(n,t,e,i,s){this.i._configureAudio||console.warn('Attempting to use configureAudio without support for input audio. Is build dep ":gl_graph_runner_audio" missing?'),Et(this,i||"input_audio",(r=>{Et(this,s=s||"audio_header",(o=>{this.i._configureAudio(r,o,n,t??0,e)}))}))}setAutoResizeCanvas(n){this.l=n}setAutoRenderToScreen(n){this.i._setAutoRenderToScreen(n)}setGpuBufferVerticalFlip(n){this.i.gpuOriginForWebTexturesIsBottomLeft=n}ca(n){ui(this,"__graph_config__",(t=>{n(t)})),Et(this,"__graph_config__",(t=>{this.i._getGraphConfig(t,void 0)})),delete this.i.simpleListeners.__graph_config__}attachErrorListener(n){this.i.errorListener=n}attachEmptyPacketListener(n,t){this.i.emptyPacketListeners=this.i.emptyPacketListeners||{},this.i.emptyPacketListeners[n]=t}addAudioToStream(n,t,e){this.addAudioToStreamWithShape(n,0,0,t,e)}addAudioToStreamWithShape(n,t,e,i,s){const r=4*n.length;this.h!==r&&(this.g&&this.i._free(this.g),this.g=this.i._malloc(r),this.h=r),this.i.HEAPF32.set(n,this.g/4),Et(this,i,(o=>{this.i._addAudioToInputStream(this.g,t,e,o,s)}))}addGpuBufferToStream(n,t,e){Et(this,t,(i=>{const[s,r]=em(this,n,i);this.i._addBoundTextureToStream(i,s,r,e)}))}addBoolToStream(n,t,e){Et(this,t,(i=>{this.i._addBoolToInputStream(n,i,e)}))}addDoubleToStream(n,t,e){Et(this,t,(i=>{this.i._addDoubleToInputStream(n,i,e)}))}addFloatToStream(n,t,e){Et(this,t,(i=>{this.i._addFloatToInputStream(n,i,e)}))}addIntToStream(n,t,e){Et(this,t,(i=>{this.i._addIntToInputStream(n,i,e)}))}addUintToStream(n,t,e){Et(this,t,(i=>{this.i._addUintToInputStream(n,i,e)}))}addStringToStream(n,t,e){Et(this,t,(i=>{Et(this,n,(s=>{this.i._addStringToInputStream(s,i,e)}))}))}addStringRecordToStream(n,t,e){Et(this,t,(i=>{nm(this,Object.keys(n),(s=>{nm(this,Object.values(n),(r=>{this.i._addFlatHashMapToInputStream(s,r,Object.keys(n).length,i,e)}))}))}))}addProtoToStream(n,t,e,i){Et(this,e,(s=>{Et(this,t,(r=>{const o=this.i._malloc(n.length);this.i.HEAPU8.set(n,o),this.i._addProtoToInputStream(o,n.length,r,s,i),this.i._free(o)}))}))}addEmptyPacketToStream(n,t){Et(this,n,(e=>{this.i._addEmptyPacketToInputStream(e,t)}))}addBoolVectorToStream(n,t,e){Et(this,t,(i=>{const s=this.i._allocateBoolVector(n.length);if(!s)throw Error("Unable to allocate new bool vector on heap.");for(const r of n)this.i._addBoolVectorEntry(s,r);this.i._addBoolVectorToInputStream(s,i,e)}))}addDoubleVectorToStream(n,t,e){Et(this,t,(i=>{const s=this.i._allocateDoubleVector(n.length);if(!s)throw Error("Unable to allocate new double vector on heap.");for(const r of n)this.i._addDoubleVectorEntry(s,r);this.i._addDoubleVectorToInputStream(s,i,e)}))}addFloatVectorToStream(n,t,e){Et(this,t,(i=>{const s=this.i._allocateFloatVector(n.length);if(!s)throw Error("Unable to allocate new float vector on heap.");for(const r of n)this.i._addFloatVectorEntry(s,r);this.i._addFloatVectorToInputStream(s,i,e)}))}addIntVectorToStream(n,t,e){Et(this,t,(i=>{const s=this.i._allocateIntVector(n.length);if(!s)throw Error("Unable to allocate new int vector on heap.");for(const r of n)this.i._addIntVectorEntry(s,r);this.i._addIntVectorToInputStream(s,i,e)}))}addUintVectorToStream(n,t,e){Et(this,t,(i=>{const s=this.i._allocateUintVector(n.length);if(!s)throw Error("Unable to allocate new unsigned int vector on heap.");for(const r of n)this.i._addUintVectorEntry(s,r);this.i._addUintVectorToInputStream(s,i,e)}))}addStringVectorToStream(n,t,e){Et(this,t,(i=>{const s=this.i._allocateStringVector(n.length);if(!s)throw Error("Unable to allocate new string vector on heap.");for(const r of n)Et(this,r,(o=>{this.i._addStringVectorEntry(s,o)}));this.i._addStringVectorToInputStream(s,i,e)}))}addBoolToInputSidePacket(n,t){Et(this,t,(e=>{this.i._addBoolToInputSidePacket(n,e)}))}addDoubleToInputSidePacket(n,t){Et(this,t,(e=>{this.i._addDoubleToInputSidePacket(n,e)}))}addFloatToInputSidePacket(n,t){Et(this,t,(e=>{this.i._addFloatToInputSidePacket(n,e)}))}addIntToInputSidePacket(n,t){Et(this,t,(e=>{this.i._addIntToInputSidePacket(n,e)}))}addUintToInputSidePacket(n,t){Et(this,t,(e=>{this.i._addUintToInputSidePacket(n,e)}))}addStringToInputSidePacket(n,t){Et(this,t,(e=>{Et(this,n,(i=>{this.i._addStringToInputSidePacket(i,e)}))}))}addProtoToInputSidePacket(n,t,e){Et(this,e,(i=>{Et(this,t,(s=>{const r=this.i._malloc(n.length);this.i.HEAPU8.set(n,r),this.i._addProtoToInputSidePacket(r,n.length,s,i),this.i._free(r)}))}))}addBoolVectorToInputSidePacket(n,t){Et(this,t,(e=>{const i=this.i._allocateBoolVector(n.length);if(!i)throw Error("Unable to allocate new bool vector on heap.");for(const s of n)this.i._addBoolVectorEntry(i,s);this.i._addBoolVectorToInputSidePacket(i,e)}))}addDoubleVectorToInputSidePacket(n,t){Et(this,t,(e=>{const i=this.i._allocateDoubleVector(n.length);if(!i)throw Error("Unable to allocate new double vector on heap.");for(const s of n)this.i._addDoubleVectorEntry(i,s);this.i._addDoubleVectorToInputSidePacket(i,e)}))}addFloatVectorToInputSidePacket(n,t){Et(this,t,(e=>{const i=this.i._allocateFloatVector(n.length);if(!i)throw Error("Unable to allocate new float vector on heap.");for(const s of n)this.i._addFloatVectorEntry(i,s);this.i._addFloatVectorToInputSidePacket(i,e)}))}addIntVectorToInputSidePacket(n,t){Et(this,t,(e=>{const i=this.i._allocateIntVector(n.length);if(!i)throw Error("Unable to allocate new int vector on heap.");for(const s of n)this.i._addIntVectorEntry(i,s);this.i._addIntVectorToInputSidePacket(i,e)}))}addUintVectorToInputSidePacket(n,t){Et(this,t,(e=>{const i=this.i._allocateUintVector(n.length);if(!i)throw Error("Unable to allocate new unsigned int vector on heap.");for(const s of n)this.i._addUintVectorEntry(i,s);this.i._addUintVectorToInputSidePacket(i,e)}))}addStringVectorToInputSidePacket(n,t){Et(this,t,(e=>{const i=this.i._allocateStringVector(n.length);if(!i)throw Error("Unable to allocate new string vector on heap.");for(const s of n)Et(this,s,(r=>{this.i._addStringVectorEntry(i,r)}));this.i._addStringVectorToInputSidePacket(i,e)}))}attachBoolListener(n,t){ui(this,n,t),Et(this,n,(e=>{this.i._attachBoolListener(e)}))}attachBoolVectorListener(n,t){as(this,n,t),Et(this,n,(e=>{this.i._attachBoolVectorListener(e)}))}attachIntListener(n,t){ui(this,n,t),Et(this,n,(e=>{this.i._attachIntListener(e)}))}attachIntVectorListener(n,t){as(this,n,t),Et(this,n,(e=>{this.i._attachIntVectorListener(e)}))}attachUintListener(n,t){ui(this,n,t),Et(this,n,(e=>{this.i._attachUintListener(e)}))}attachUintVectorListener(n,t){as(this,n,t),Et(this,n,(e=>{this.i._attachUintVectorListener(e)}))}attachDoubleListener(n,t){ui(this,n,t),Et(this,n,(e=>{this.i._attachDoubleListener(e)}))}attachDoubleVectorListener(n,t){as(this,n,t),Et(this,n,(e=>{this.i._attachDoubleVectorListener(e)}))}attachFloatListener(n,t){ui(this,n,t),Et(this,n,(e=>{this.i._attachFloatListener(e)}))}attachFloatVectorListener(n,t){as(this,n,t),Et(this,n,(e=>{this.i._attachFloatVectorListener(e)}))}attachStringListener(n,t){ui(this,n,t),Et(this,n,(e=>{this.i._attachStringListener(e)}))}attachStringVectorListener(n,t){as(this,n,t),Et(this,n,(e=>{this.i._attachStringVectorListener(e)}))}attachProtoListener(n,t,e){ui(this,n,t),Et(this,n,(i=>{this.i._attachProtoListener(i,e||!1)}))}attachProtoVectorListener(n,t,e){as(this,n,t),Et(this,n,(i=>{this.i._attachProtoVectorListener(i,e||!1)}))}attachAudioListener(n,t,e){this.i._attachAudioListener||console.warn('Attempting to use attachAudioListener without support for output audio. Is build dep ":gl_graph_runner_audio_out" missing?'),ui(this,n,((i,s)=>{i=new Float32Array(i.buffer,i.byteOffset,i.length/4),t(i,s)})),Et(this,n,(i=>{this.i._attachAudioListener(i,e||!1)}))}finishProcessing(){this.i._waitUntilIdle()}closeGraph(){this.i._closeGraph(),this.i.simpleListeners=void 0,this.i.emptyPacketListeners=void 0}},class extends am{get ga(){return this.i}pa(n,t,e){Et(this,t,(i=>{const[s,r]=em(this,n,i);this.ga._addBoundTextureAsImageToStream(i,s,r,e)}))}Z(n,t){ui(this,n,t),Et(this,n,(e=>{this.ga._attachImageListener(e)}))}aa(n,t){as(this,n,t),Et(this,n,(e=>{this.ga._attachImageVectorListener(e)}))}}));var am,ai=class extends WE{};async function Jt(n,t,e){return(async function(i,s,r,o){return zE(i,s,r,o)})(n,e.canvas??(O1()?void 0:document.createElement("canvas")),t,e)}function Y1(n,t,e,i){if(n.U){const r=new p1;if(e!=null&&e.regionOfInterest){if(!n.oa)throw Error("This task doesn't support region-of-interest.");var s=e.regionOfInterest;if(s.left>=s.right||s.top>=s.bottom)throw Error("Expected RectF with left < right and top < bottom.");if(s.left<0||s.top<0||s.right>1||s.bottom>1)throw Error("Expected RectF values to be in [0,1].");Ct(r,1,(s.left+s.right)/2),Ct(r,2,(s.top+s.bottom)/2),Ct(r,4,s.right-s.left),Ct(r,3,s.bottom-s.top)}else Ct(r,1,.5),Ct(r,2,.5),Ct(r,4,1),Ct(r,3,1);if(e!=null&&e.rotationDegrees){if((e==null?void 0:e.rotationDegrees)%90!=0)throw Error("Expected rotation to be a multiple of 90°.");if(Ct(r,5,-Math.PI*e.rotationDegrees/180),(e==null?void 0:e.rotationDegrees)%180!=0){const[o,a]=z1(t);e=Ie(r,3)*a/o,s=Ie(r,4)*o/a,Ct(r,4,e),Ct(r,3,s)}}n.g.addProtoToStream(r.g(),"mediapipe.NormalizedRect",n.U,i)}n.g.pa(t,n.X,i??performance.now()),n.finishProcessing()}function li(n,t,e){var i;if((i=n.baseOptions)!=null&&i.g())throw Error("Task is not initialized with image mode. 'runningMode' must be set to 'IMAGE'.");Y1(n,t,e,n.C+1)}function Ci(n,t,e,i){var s;if(!((s=n.baseOptions)!=null&&s.g()))throw Error("Task is not initialized with video mode. 'runningMode' must be set to 'VIDEO'.");Y1(n,t,e,i)}function no(n,t,e,i){var s=t.data;const r=t.width,o=r*(t=t.height);if((s instanceof Uint8Array||s instanceof Float32Array)&&s.length!==o)throw Error("Unsupported channel count: "+s.length/o);return n=new Ye([s],e,!1,n.g.i.canvas,n.P,r,t),i?n.clone():n}var In=class extends xu{constructor(n,t,e,i){super(n),this.g=n,this.X=t,this.U=e,this.oa=i,this.P=new H1}l(n,t=!0){if("runningMode"in n&&le(this.baseOptions,2,Zo(!!n.runningMode&&n.runningMode!=="IMAGE")),n.canvas!==void 0&&this.g.i.canvas!==n.canvas)throw Error("You must create a new task to reset the canvas.");return super.l(n,t)}close(){this.P.close(),super.close()}};In.prototype.close=In.prototype.close;var On=class extends In{constructor(n,t){super(new ai(n,t),"image_in","norm_rect_in",!1),this.j={detections:[]},Pt(n=this.h=new Xl,0,1,t=new Re),Ct(this.h,2,.5),Ct(this.h,3,.3)}get baseOptions(){return te(this.h,Re,1)}set baseOptions(n){Pt(this.h,0,1,n)}o(n){return"minDetectionConfidence"in n&&Ct(this.h,2,n.minDetectionConfidence??.5),"minSuppressionThreshold"in n&&Ct(this.h,3,n.minSuppressionThreshold??.3),this.l(n)}F(n,t){return this.j={detections:[]},li(this,n,t),this.j}G(n,t,e){return this.j={detections:[]},Ci(this,n,e,t),this.j}m(){var n=new Fn;Ae(n,"image_in"),Ae(n,"norm_rect_in"),ee(n,"detections");const t=new Dn;Ti(t,wE,this.h);const e=new vn;Ln(e,2,"mediapipe.tasks.vision.face_detector.FaceDetectorGraph"),Me(e,"IMAGE:image_in"),Me(e,"NORM_RECT:norm_rect_in"),Yt(e,"DETECTIONS:detections"),e.o(t),jn(n,e),this.g.attachProtoVectorListener("detections",((i,s)=>{for(const r of i)i=u1(r),this.j.detections.push(N1(i));gt(this,s)})),this.g.attachEmptyPacketListener("detections",(i=>{gt(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};On.prototype.detectForVideo=On.prototype.G,On.prototype.detect=On.prototype.F,On.prototype.setOptions=On.prototype.o,On.createFromModelPath=async function(n,t){return Jt(On,n,{baseOptions:{modelAssetPath:t}})},On.createFromModelBuffer=function(n,t){return Jt(On,n,{baseOptions:{modelAssetBuffer:t}})},On.createFromOptions=function(n,t){return Jt(On,n,t)};var Id=oi([61,146],[146,91],[91,181],[181,84],[84,17],[17,314],[314,405],[405,321],[321,375],[375,291],[61,185],[185,40],[40,39],[39,37],[37,0],[0,267],[267,269],[269,270],[270,409],[409,291],[78,95],[95,88],[88,178],[178,87],[87,14],[14,317],[317,402],[402,318],[318,324],[324,308],[78,191],[191,80],[80,81],[81,82],[82,13],[13,312],[312,311],[311,310],[310,415],[415,308]),Dd=oi([263,249],[249,390],[390,373],[373,374],[374,380],[380,381],[381,382],[382,362],[263,466],[466,388],[388,387],[387,386],[386,385],[385,384],[384,398],[398,362]),Fd=oi([276,283],[283,282],[282,295],[295,285],[300,293],[293,334],[334,296],[296,336]),j1=oi([474,475],[475,476],[476,477],[477,474]),Ud=oi([33,7],[7,163],[163,144],[144,145],[145,153],[153,154],[154,155],[155,133],[33,246],[246,161],[161,160],[160,159],[159,158],[158,157],[157,173],[173,133]),kd=oi([46,53],[53,52],[52,65],[65,55],[70,63],[63,105],[105,66],[66,107]),$1=oi([469,470],[470,471],[471,472],[472,469]),Nd=oi([10,338],[338,297],[297,332],[332,284],[284,251],[251,389],[389,356],[356,454],[454,323],[323,361],[361,288],[288,397],[397,365],[365,379],[379,378],[378,400],[400,377],[377,152],[152,148],[148,176],[176,149],[149,150],[150,136],[136,172],[172,58],[58,132],[132,93],[93,234],[234,127],[127,162],[162,21],[21,54],[54,103],[103,67],[67,109],[109,10]),K1=[...Id,...Dd,...Fd,...Ud,...kd,...Nd],Z1=oi([127,34],[34,139],[139,127],[11,0],[0,37],[37,11],[232,231],[231,120],[120,232],[72,37],[37,39],[39,72],[128,121],[121,47],[47,128],[232,121],[121,128],[128,232],[104,69],[69,67],[67,104],[175,171],[171,148],[148,175],[118,50],[50,101],[101,118],[73,39],[39,40],[40,73],[9,151],[151,108],[108,9],[48,115],[115,131],[131,48],[194,204],[204,211],[211,194],[74,40],[40,185],[185,74],[80,42],[42,183],[183,80],[40,92],[92,186],[186,40],[230,229],[229,118],[118,230],[202,212],[212,214],[214,202],[83,18],[18,17],[17,83],[76,61],[61,146],[146,76],[160,29],[29,30],[30,160],[56,157],[157,173],[173,56],[106,204],[204,194],[194,106],[135,214],[214,192],[192,135],[203,165],[165,98],[98,203],[21,71],[71,68],[68,21],[51,45],[45,4],[4,51],[144,24],[24,23],[23,144],[77,146],[146,91],[91,77],[205,50],[50,187],[187,205],[201,200],[200,18],[18,201],[91,106],[106,182],[182,91],[90,91],[91,181],[181,90],[85,84],[84,17],[17,85],[206,203],[203,36],[36,206],[148,171],[171,140],[140,148],[92,40],[40,39],[39,92],[193,189],[189,244],[244,193],[159,158],[158,28],[28,159],[247,246],[246,161],[161,247],[236,3],[3,196],[196,236],[54,68],[68,104],[104,54],[193,168],[168,8],[8,193],[117,228],[228,31],[31,117],[189,193],[193,55],[55,189],[98,97],[97,99],[99,98],[126,47],[47,100],[100,126],[166,79],[79,218],[218,166],[155,154],[154,26],[26,155],[209,49],[49,131],[131,209],[135,136],[136,150],[150,135],[47,126],[126,217],[217,47],[223,52],[52,53],[53,223],[45,51],[51,134],[134,45],[211,170],[170,140],[140,211],[67,69],[69,108],[108,67],[43,106],[106,91],[91,43],[230,119],[119,120],[120,230],[226,130],[130,247],[247,226],[63,53],[53,52],[52,63],[238,20],[20,242],[242,238],[46,70],[70,156],[156,46],[78,62],[62,96],[96,78],[46,53],[53,63],[63,46],[143,34],[34,227],[227,143],[123,117],[117,111],[111,123],[44,125],[125,19],[19,44],[236,134],[134,51],[51,236],[216,206],[206,205],[205,216],[154,153],[153,22],[22,154],[39,37],[37,167],[167,39],[200,201],[201,208],[208,200],[36,142],[142,100],[100,36],[57,212],[212,202],[202,57],[20,60],[60,99],[99,20],[28,158],[158,157],[157,28],[35,226],[226,113],[113,35],[160,159],[159,27],[27,160],[204,202],[202,210],[210,204],[113,225],[225,46],[46,113],[43,202],[202,204],[204,43],[62,76],[76,77],[77,62],[137,123],[123,116],[116,137],[41,38],[38,72],[72,41],[203,129],[129,142],[142,203],[64,98],[98,240],[240,64],[49,102],[102,64],[64,49],[41,73],[73,74],[74,41],[212,216],[216,207],[207,212],[42,74],[74,184],[184,42],[169,170],[170,211],[211,169],[170,149],[149,176],[176,170],[105,66],[66,69],[69,105],[122,6],[6,168],[168,122],[123,147],[147,187],[187,123],[96,77],[77,90],[90,96],[65,55],[55,107],[107,65],[89,90],[90,180],[180,89],[101,100],[100,120],[120,101],[63,105],[105,104],[104,63],[93,137],[137,227],[227,93],[15,86],[86,85],[85,15],[129,102],[102,49],[49,129],[14,87],[87,86],[86,14],[55,8],[8,9],[9,55],[100,47],[47,121],[121,100],[145,23],[23,22],[22,145],[88,89],[89,179],[179,88],[6,122],[122,196],[196,6],[88,95],[95,96],[96,88],[138,172],[172,136],[136,138],[215,58],[58,172],[172,215],[115,48],[48,219],[219,115],[42,80],[80,81],[81,42],[195,3],[3,51],[51,195],[43,146],[146,61],[61,43],[171,175],[175,199],[199,171],[81,82],[82,38],[38,81],[53,46],[46,225],[225,53],[144,163],[163,110],[110,144],[52,65],[65,66],[66,52],[229,228],[228,117],[117,229],[34,127],[127,234],[234,34],[107,108],[108,69],[69,107],[109,108],[108,151],[151,109],[48,64],[64,235],[235,48],[62,78],[78,191],[191,62],[129,209],[209,126],[126,129],[111,35],[35,143],[143,111],[117,123],[123,50],[50,117],[222,65],[65,52],[52,222],[19,125],[125,141],[141,19],[221,55],[55,65],[65,221],[3,195],[195,197],[197,3],[25,7],[7,33],[33,25],[220,237],[237,44],[44,220],[70,71],[71,139],[139,70],[122,193],[193,245],[245,122],[247,130],[130,33],[33,247],[71,21],[21,162],[162,71],[170,169],[169,150],[150,170],[188,174],[174,196],[196,188],[216,186],[186,92],[92,216],[2,97],[97,167],[167,2],[141,125],[125,241],[241,141],[164,167],[167,37],[37,164],[72,38],[38,12],[12,72],[38,82],[82,13],[13,38],[63,68],[68,71],[71,63],[226,35],[35,111],[111,226],[101,50],[50,205],[205,101],[206,92],[92,165],[165,206],[209,198],[198,217],[217,209],[165,167],[167,97],[97,165],[220,115],[115,218],[218,220],[133,112],[112,243],[243,133],[239,238],[238,241],[241,239],[214,135],[135,169],[169,214],[190,173],[173,133],[133,190],[171,208],[208,32],[32,171],[125,44],[44,237],[237,125],[86,87],[87,178],[178,86],[85,86],[86,179],[179,85],[84,85],[85,180],[180,84],[83,84],[84,181],[181,83],[201,83],[83,182],[182,201],[137,93],[93,132],[132,137],[76,62],[62,183],[183,76],[61,76],[76,184],[184,61],[57,61],[61,185],[185,57],[212,57],[57,186],[186,212],[214,207],[207,187],[187,214],[34,143],[143,156],[156,34],[79,239],[239,237],[237,79],[123,137],[137,177],[177,123],[44,1],[1,4],[4,44],[201,194],[194,32],[32,201],[64,102],[102,129],[129,64],[213,215],[215,138],[138,213],[59,166],[166,219],[219,59],[242,99],[99,97],[97,242],[2,94],[94,141],[141,2],[75,59],[59,235],[235,75],[24,110],[110,228],[228,24],[25,130],[130,226],[226,25],[23,24],[24,229],[229,23],[22,23],[23,230],[230,22],[26,22],[22,231],[231,26],[112,26],[26,232],[232,112],[189,190],[190,243],[243,189],[221,56],[56,190],[190,221],[28,56],[56,221],[221,28],[27,28],[28,222],[222,27],[29,27],[27,223],[223,29],[30,29],[29,224],[224,30],[247,30],[30,225],[225,247],[238,79],[79,20],[20,238],[166,59],[59,75],[75,166],[60,75],[75,240],[240,60],[147,177],[177,215],[215,147],[20,79],[79,166],[166,20],[187,147],[147,213],[213,187],[112,233],[233,244],[244,112],[233,128],[128,245],[245,233],[128,114],[114,188],[188,128],[114,217],[217,174],[174,114],[131,115],[115,220],[220,131],[217,198],[198,236],[236,217],[198,131],[131,134],[134,198],[177,132],[132,58],[58,177],[143,35],[35,124],[124,143],[110,163],[163,7],[7,110],[228,110],[110,25],[25,228],[356,389],[389,368],[368,356],[11,302],[302,267],[267,11],[452,350],[350,349],[349,452],[302,303],[303,269],[269,302],[357,343],[343,277],[277,357],[452,453],[453,357],[357,452],[333,332],[332,297],[297,333],[175,152],[152,377],[377,175],[347,348],[348,330],[330,347],[303,304],[304,270],[270,303],[9,336],[336,337],[337,9],[278,279],[279,360],[360,278],[418,262],[262,431],[431,418],[304,408],[408,409],[409,304],[310,415],[415,407],[407,310],[270,409],[409,410],[410,270],[450,348],[348,347],[347,450],[422,430],[430,434],[434,422],[313,314],[314,17],[17,313],[306,307],[307,375],[375,306],[387,388],[388,260],[260,387],[286,414],[414,398],[398,286],[335,406],[406,418],[418,335],[364,367],[367,416],[416,364],[423,358],[358,327],[327,423],[251,284],[284,298],[298,251],[281,5],[5,4],[4,281],[373,374],[374,253],[253,373],[307,320],[320,321],[321,307],[425,427],[427,411],[411,425],[421,313],[313,18],[18,421],[321,405],[405,406],[406,321],[320,404],[404,405],[405,320],[315,16],[16,17],[17,315],[426,425],[425,266],[266,426],[377,400],[400,369],[369,377],[322,391],[391,269],[269,322],[417,465],[465,464],[464,417],[386,257],[257,258],[258,386],[466,260],[260,388],[388,466],[456,399],[399,419],[419,456],[284,332],[332,333],[333,284],[417,285],[285,8],[8,417],[346,340],[340,261],[261,346],[413,441],[441,285],[285,413],[327,460],[460,328],[328,327],[355,371],[371,329],[329,355],[392,439],[439,438],[438,392],[382,341],[341,256],[256,382],[429,420],[420,360],[360,429],[364,394],[394,379],[379,364],[277,343],[343,437],[437,277],[443,444],[444,283],[283,443],[275,440],[440,363],[363,275],[431,262],[262,369],[369,431],[297,338],[338,337],[337,297],[273,375],[375,321],[321,273],[450,451],[451,349],[349,450],[446,342],[342,467],[467,446],[293,334],[334,282],[282,293],[458,461],[461,462],[462,458],[276,353],[353,383],[383,276],[308,324],[324,325],[325,308],[276,300],[300,293],[293,276],[372,345],[345,447],[447,372],[352,345],[345,340],[340,352],[274,1],[1,19],[19,274],[456,248],[248,281],[281,456],[436,427],[427,425],[425,436],[381,256],[256,252],[252,381],[269,391],[391,393],[393,269],[200,199],[199,428],[428,200],[266,330],[330,329],[329,266],[287,273],[273,422],[422,287],[250,462],[462,328],[328,250],[258,286],[286,384],[384,258],[265,353],[353,342],[342,265],[387,259],[259,257],[257,387],[424,431],[431,430],[430,424],[342,353],[353,276],[276,342],[273,335],[335,424],[424,273],[292,325],[325,307],[307,292],[366,447],[447,345],[345,366],[271,303],[303,302],[302,271],[423,266],[266,371],[371,423],[294,455],[455,460],[460,294],[279,278],[278,294],[294,279],[271,272],[272,304],[304,271],[432,434],[434,427],[427,432],[272,407],[407,408],[408,272],[394,430],[430,431],[431,394],[395,369],[369,400],[400,395],[334,333],[333,299],[299,334],[351,417],[417,168],[168,351],[352,280],[280,411],[411,352],[325,319],[319,320],[320,325],[295,296],[296,336],[336,295],[319,403],[403,404],[404,319],[330,348],[348,349],[349,330],[293,298],[298,333],[333,293],[323,454],[454,447],[447,323],[15,16],[16,315],[315,15],[358,429],[429,279],[279,358],[14,15],[15,316],[316,14],[285,336],[336,9],[9,285],[329,349],[349,350],[350,329],[374,380],[380,252],[252,374],[318,402],[402,403],[403,318],[6,197],[197,419],[419,6],[318,319],[319,325],[325,318],[367,364],[364,365],[365,367],[435,367],[367,397],[397,435],[344,438],[438,439],[439,344],[272,271],[271,311],[311,272],[195,5],[5,281],[281,195],[273,287],[287,291],[291,273],[396,428],[428,199],[199,396],[311,271],[271,268],[268,311],[283,444],[444,445],[445,283],[373,254],[254,339],[339,373],[282,334],[334,296],[296,282],[449,347],[347,346],[346,449],[264,447],[447,454],[454,264],[336,296],[296,299],[299,336],[338,10],[10,151],[151,338],[278,439],[439,455],[455,278],[292,407],[407,415],[415,292],[358,371],[371,355],[355,358],[340,345],[345,372],[372,340],[346,347],[347,280],[280,346],[442,443],[443,282],[282,442],[19,94],[94,370],[370,19],[441,442],[442,295],[295,441],[248,419],[419,197],[197,248],[263,255],[255,359],[359,263],[440,275],[275,274],[274,440],[300,383],[383,368],[368,300],[351,412],[412,465],[465,351],[263,467],[467,466],[466,263],[301,368],[368,389],[389,301],[395,378],[378,379],[379,395],[412,351],[351,419],[419,412],[436,426],[426,322],[322,436],[2,164],[164,393],[393,2],[370,462],[462,461],[461,370],[164,0],[0,267],[267,164],[302,11],[11,12],[12,302],[268,12],[12,13],[13,268],[293,300],[300,301],[301,293],[446,261],[261,340],[340,446],[330,266],[266,425],[425,330],[426,423],[423,391],[391,426],[429,355],[355,437],[437,429],[391,327],[327,326],[326,391],[440,457],[457,438],[438,440],[341,382],[382,362],[362,341],[459,457],[457,461],[461,459],[434,430],[430,394],[394,434],[414,463],[463,362],[362,414],[396,369],[369,262],[262,396],[354,461],[461,457],[457,354],[316,403],[403,402],[402,316],[315,404],[404,403],[403,315],[314,405],[405,404],[404,314],[313,406],[406,405],[405,313],[421,418],[418,406],[406,421],[366,401],[401,361],[361,366],[306,408],[408,407],[407,306],[291,409],[409,408],[408,291],[287,410],[410,409],[409,287],[432,436],[436,410],[410,432],[434,416],[416,411],[411,434],[264,368],[368,383],[383,264],[309,438],[438,457],[457,309],[352,376],[376,401],[401,352],[274,275],[275,4],[4,274],[421,428],[428,262],[262,421],[294,327],[327,358],[358,294],[433,416],[416,367],[367,433],[289,455],[455,439],[439,289],[462,370],[370,326],[326,462],[2,326],[326,370],[370,2],[305,460],[460,455],[455,305],[254,449],[449,448],[448,254],[255,261],[261,446],[446,255],[253,450],[450,449],[449,253],[252,451],[451,450],[450,252],[256,452],[452,451],[451,256],[341,453],[453,452],[452,341],[413,464],[464,463],[463,413],[441,413],[413,414],[414,441],[258,442],[442,441],[441,258],[257,443],[443,442],[442,257],[259,444],[444,443],[443,259],[260,445],[445,444],[444,260],[467,342],[342,445],[445,467],[459,458],[458,250],[250,459],[289,392],[392,290],[290,289],[290,328],[328,460],[460,290],[376,433],[433,435],[435,376],[250,290],[290,392],[392,250],[411,416],[416,433],[433,411],[341,463],[463,464],[464,341],[453,464],[464,465],[465,453],[357,465],[465,412],[412,357],[343,412],[412,399],[399,343],[360,363],[363,440],[440,360],[437,399],[399,456],[456,437],[420,456],[456,363],[363,420],[401,435],[435,288],[288,401],[372,383],[383,353],[353,372],[339,255],[255,249],[249,339],[448,261],[261,255],[255,448],[133,243],[243,190],[190,133],[133,155],[155,112],[112,133],[33,246],[246,247],[247,33],[33,130],[130,25],[25,33],[398,384],[384,286],[286,398],[362,398],[398,414],[414,362],[362,463],[463,341],[341,362],[263,359],[359,467],[467,263],[263,249],[249,255],[255,263],[466,467],[467,260],[260,466],[75,60],[60,166],[166,75],[238,239],[239,79],[79,238],[162,127],[127,139],[139,162],[72,11],[11,37],[37,72],[121,232],[232,120],[120,121],[73,72],[72,39],[39,73],[114,128],[128,47],[47,114],[233,232],[232,128],[128,233],[103,104],[104,67],[67,103],[152,175],[175,148],[148,152],[119,118],[118,101],[101,119],[74,73],[73,40],[40,74],[107,9],[9,108],[108,107],[49,48],[48,131],[131,49],[32,194],[194,211],[211,32],[184,74],[74,185],[185,184],[191,80],[80,183],[183,191],[185,40],[40,186],[186,185],[119,230],[230,118],[118,119],[210,202],[202,214],[214,210],[84,83],[83,17],[17,84],[77,76],[76,146],[146,77],[161,160],[160,30],[30,161],[190,56],[56,173],[173,190],[182,106],[106,194],[194,182],[138,135],[135,192],[192,138],[129,203],[203,98],[98,129],[54,21],[21,68],[68,54],[5,51],[51,4],[4,5],[145,144],[144,23],[23,145],[90,77],[77,91],[91,90],[207,205],[205,187],[187,207],[83,201],[201,18],[18,83],[181,91],[91,182],[182,181],[180,90],[90,181],[181,180],[16,85],[85,17],[17,16],[205,206],[206,36],[36,205],[176,148],[148,140],[140,176],[165,92],[92,39],[39,165],[245,193],[193,244],[244,245],[27,159],[159,28],[28,27],[30,247],[247,161],[161,30],[174,236],[236,196],[196,174],[103,54],[54,104],[104,103],[55,193],[193,8],[8,55],[111,117],[117,31],[31,111],[221,189],[189,55],[55,221],[240,98],[98,99],[99,240],[142,126],[126,100],[100,142],[219,166],[166,218],[218,219],[112,155],[155,26],[26,112],[198,209],[209,131],[131,198],[169,135],[135,150],[150,169],[114,47],[47,217],[217,114],[224,223],[223,53],[53,224],[220,45],[45,134],[134,220],[32,211],[211,140],[140,32],[109,67],[67,108],[108,109],[146,43],[43,91],[91,146],[231,230],[230,120],[120,231],[113,226],[226,247],[247,113],[105,63],[63,52],[52,105],[241,238],[238,242],[242,241],[124,46],[46,156],[156,124],[95,78],[78,96],[96,95],[70,46],[46,63],[63,70],[116,143],[143,227],[227,116],[116,123],[123,111],[111,116],[1,44],[44,19],[19,1],[3,236],[236,51],[51,3],[207,216],[216,205],[205,207],[26,154],[154,22],[22,26],[165,39],[39,167],[167,165],[199,200],[200,208],[208,199],[101,36],[36,100],[100,101],[43,57],[57,202],[202,43],[242,20],[20,99],[99,242],[56,28],[28,157],[157,56],[124,35],[35,113],[113,124],[29,160],[160,27],[27,29],[211,204],[204,210],[210,211],[124,113],[113,46],[46,124],[106,43],[43,204],[204,106],[96,62],[62,77],[77,96],[227,137],[137,116],[116,227],[73,41],[41,72],[72,73],[36,203],[203,142],[142,36],[235,64],[64,240],[240,235],[48,49],[49,64],[64,48],[42,41],[41,74],[74,42],[214,212],[212,207],[207,214],[183,42],[42,184],[184,183],[210,169],[169,211],[211,210],[140,170],[170,176],[176,140],[104,105],[105,69],[69,104],[193,122],[122,168],[168,193],[50,123],[123,187],[187,50],[89,96],[96,90],[90,89],[66,65],[65,107],[107,66],[179,89],[89,180],[180,179],[119,101],[101,120],[120,119],[68,63],[63,104],[104,68],[234,93],[93,227],[227,234],[16,15],[15,85],[85,16],[209,129],[129,49],[49,209],[15,14],[14,86],[86,15],[107,55],[55,9],[9,107],[120,100],[100,121],[121,120],[153,145],[145,22],[22,153],[178,88],[88,179],[179,178],[197,6],[6,196],[196,197],[89,88],[88,96],[96,89],[135,138],[138,136],[136,135],[138,215],[215,172],[172,138],[218,115],[115,219],[219,218],[41,42],[42,81],[81,41],[5,195],[195,51],[51,5],[57,43],[43,61],[61,57],[208,171],[171,199],[199,208],[41,81],[81,38],[38,41],[224,53],[53,225],[225,224],[24,144],[144,110],[110,24],[105,52],[52,66],[66,105],[118,229],[229,117],[117,118],[227,34],[34,234],[234,227],[66,107],[107,69],[69,66],[10,109],[109,151],[151,10],[219,48],[48,235],[235,219],[183,62],[62,191],[191,183],[142,129],[129,126],[126,142],[116,111],[111,143],[143,116],[118,117],[117,50],[50,118],[223,222],[222,52],[52,223],[94,19],[19,141],[141,94],[222,221],[221,65],[65,222],[196,3],[3,197],[197,196],[45,220],[220,44],[44,45],[156,70],[70,139],[139,156],[188,122],[122,245],[245,188],[139,71],[71,162],[162,139],[149,170],[170,150],[150,149],[122,188],[188,196],[196,122],[206,216],[216,92],[92,206],[164,2],[2,167],[167,164],[242,141],[141,241],[241,242],[0,164],[164,37],[37,0],[11,72],[72,12],[12,11],[12,38],[38,13],[13,12],[70,63],[63,71],[71,70],[31,226],[226,111],[111,31],[36,101],[101,205],[205,36],[203,206],[206,165],[165,203],[126,209],[209,217],[217,126],[98,165],[165,97],[97,98],[237,220],[220,218],[218,237],[237,239],[239,241],[241,237],[210,214],[214,169],[169,210],[140,171],[171,32],[32,140],[241,125],[125,237],[237,241],[179,86],[86,178],[178,179],[180,85],[85,179],[179,180],[181,84],[84,180],[180,181],[182,83],[83,181],[181,182],[194,201],[201,182],[182,194],[177,137],[137,132],[132,177],[184,76],[76,183],[183,184],[185,61],[61,184],[184,185],[186,57],[57,185],[185,186],[216,212],[212,186],[186,216],[192,214],[214,187],[187,192],[139,34],[34,156],[156,139],[218,79],[79,237],[237,218],[147,123],[123,177],[177,147],[45,44],[44,4],[4,45],[208,201],[201,32],[32,208],[98,64],[64,129],[129,98],[192,213],[213,138],[138,192],[235,59],[59,219],[219,235],[141,242],[242,97],[97,141],[97,2],[2,141],[141,97],[240,75],[75,235],[235,240],[229,24],[24,228],[228,229],[31,25],[25,226],[226,31],[230,23],[23,229],[229,230],[231,22],[22,230],[230,231],[232,26],[26,231],[231,232],[233,112],[112,232],[232,233],[244,189],[189,243],[243,244],[189,221],[221,190],[190,189],[222,28],[28,221],[221,222],[223,27],[27,222],[222,223],[224,29],[29,223],[223,224],[225,30],[30,224],[224,225],[113,247],[247,225],[225,113],[99,60],[60,240],[240,99],[213,147],[147,215],[215,213],[60,20],[20,166],[166,60],[192,187],[187,213],[213,192],[243,112],[112,244],[244,243],[244,233],[233,245],[245,244],[245,128],[128,188],[188,245],[188,114],[114,174],[174,188],[134,131],[131,220],[220,134],[174,217],[217,236],[236,174],[236,198],[198,134],[134,236],[215,177],[177,58],[58,215],[156,143],[143,124],[124,156],[25,110],[110,7],[7,25],[31,228],[228,25],[25,31],[264,356],[356,368],[368,264],[0,11],[11,267],[267,0],[451,452],[452,349],[349,451],[267,302],[302,269],[269,267],[350,357],[357,277],[277,350],[350,452],[452,357],[357,350],[299,333],[333,297],[297,299],[396,175],[175,377],[377,396],[280,347],[347,330],[330,280],[269,303],[303,270],[270,269],[151,9],[9,337],[337,151],[344,278],[278,360],[360,344],[424,418],[418,431],[431,424],[270,304],[304,409],[409,270],[272,310],[310,407],[407,272],[322,270],[270,410],[410,322],[449,450],[450,347],[347,449],[432,422],[422,434],[434,432],[18,313],[313,17],[17,18],[291,306],[306,375],[375,291],[259,387],[387,260],[260,259],[424,335],[335,418],[418,424],[434,364],[364,416],[416,434],[391,423],[423,327],[327,391],[301,251],[251,298],[298,301],[275,281],[281,4],[4,275],[254,373],[373,253],[253,254],[375,307],[307,321],[321,375],[280,425],[425,411],[411,280],[200,421],[421,18],[18,200],[335,321],[321,406],[406,335],[321,320],[320,405],[405,321],[314,315],[315,17],[17,314],[423,426],[426,266],[266,423],[396,377],[377,369],[369,396],[270,322],[322,269],[269,270],[413,417],[417,464],[464,413],[385,386],[386,258],[258,385],[248,456],[456,419],[419,248],[298,284],[284,333],[333,298],[168,417],[417,8],[8,168],[448,346],[346,261],[261,448],[417,413],[413,285],[285,417],[326,327],[327,328],[328,326],[277,355],[355,329],[329,277],[309,392],[392,438],[438,309],[381,382],[382,256],[256,381],[279,429],[429,360],[360,279],[365,364],[364,379],[379,365],[355,277],[277,437],[437,355],[282,443],[443,283],[283,282],[281,275],[275,363],[363,281],[395,431],[431,369],[369,395],[299,297],[297,337],[337,299],[335,273],[273,321],[321,335],[348,450],[450,349],[349,348],[359,446],[446,467],[467,359],[283,293],[293,282],[282,283],[250,458],[458,462],[462,250],[300,276],[276,383],[383,300],[292,308],[308,325],[325,292],[283,276],[276,293],[293,283],[264,372],[372,447],[447,264],[346,352],[352,340],[340,346],[354,274],[274,19],[19,354],[363,456],[456,281],[281,363],[426,436],[436,425],[425,426],[380,381],[381,252],[252,380],[267,269],[269,393],[393,267],[421,200],[200,428],[428,421],[371,266],[266,329],[329,371],[432,287],[287,422],[422,432],[290,250],[250,328],[328,290],[385,258],[258,384],[384,385],[446,265],[265,342],[342,446],[386,387],[387,257],[257,386],[422,424],[424,430],[430,422],[445,342],[342,276],[276,445],[422,273],[273,424],[424,422],[306,292],[292,307],[307,306],[352,366],[366,345],[345,352],[268,271],[271,302],[302,268],[358,423],[423,371],[371,358],[327,294],[294,460],[460,327],[331,279],[279,294],[294,331],[303,271],[271,304],[304,303],[436,432],[432,427],[427,436],[304,272],[272,408],[408,304],[395,394],[394,431],[431,395],[378,395],[395,400],[400,378],[296,334],[334,299],[299,296],[6,351],[351,168],[168,6],[376,352],[352,411],[411,376],[307,325],[325,320],[320,307],[285,295],[295,336],[336,285],[320,319],[319,404],[404,320],[329,330],[330,349],[349,329],[334,293],[293,333],[333,334],[366,323],[323,447],[447,366],[316,15],[15,315],[315,316],[331,358],[358,279],[279,331],[317,14],[14,316],[316,317],[8,285],[285,9],[9,8],[277,329],[329,350],[350,277],[253,374],[374,252],[252,253],[319,318],[318,403],[403,319],[351,6],[6,419],[419,351],[324,318],[318,325],[325,324],[397,367],[367,365],[365,397],[288,435],[435,397],[397,288],[278,344],[344,439],[439,278],[310,272],[272,311],[311,310],[248,195],[195,281],[281,248],[375,273],[273,291],[291,375],[175,396],[396,199],[199,175],[312,311],[311,268],[268,312],[276,283],[283,445],[445,276],[390,373],[373,339],[339,390],[295,282],[282,296],[296,295],[448,449],[449,346],[346,448],[356,264],[264,454],[454,356],[337,336],[336,299],[299,337],[337,338],[338,151],[151,337],[294,278],[278,455],[455,294],[308,292],[292,415],[415,308],[429,358],[358,355],[355,429],[265,340],[340,372],[372,265],[352,346],[346,280],[280,352],[295,442],[442,282],[282,295],[354,19],[19,370],[370,354],[285,441],[441,295],[295,285],[195,248],[248,197],[197,195],[457,440],[440,274],[274,457],[301,300],[300,368],[368,301],[417,351],[351,465],[465,417],[251,301],[301,389],[389,251],[394,395],[395,379],[379,394],[399,412],[412,419],[419,399],[410,436],[436,322],[322,410],[326,2],[2,393],[393,326],[354,370],[370,461],[461,354],[393,164],[164,267],[267,393],[268,302],[302,12],[12,268],[312,268],[268,13],[13,312],[298,293],[293,301],[301,298],[265,446],[446,340],[340,265],[280,330],[330,425],[425,280],[322,426],[426,391],[391,322],[420,429],[429,437],[437,420],[393,391],[391,326],[326,393],[344,440],[440,438],[438,344],[458,459],[459,461],[461,458],[364,434],[434,394],[394,364],[428,396],[396,262],[262,428],[274,354],[354,457],[457,274],[317,316],[316,402],[402,317],[316,315],[315,403],[403,316],[315,314],[314,404],[404,315],[314,313],[313,405],[405,314],[313,421],[421,406],[406,313],[323,366],[366,361],[361,323],[292,306],[306,407],[407,292],[306,291],[291,408],[408,306],[291,287],[287,409],[409,291],[287,432],[432,410],[410,287],[427,434],[434,411],[411,427],[372,264],[264,383],[383,372],[459,309],[309,457],[457,459],[366,352],[352,401],[401,366],[1,274],[274,4],[4,1],[418,421],[421,262],[262,418],[331,294],[294,358],[358,331],[435,433],[433,367],[367,435],[392,289],[289,439],[439,392],[328,462],[462,326],[326,328],[94,2],[2,370],[370,94],[289,305],[305,455],[455,289],[339,254],[254,448],[448,339],[359,255],[255,446],[446,359],[254,253],[253,449],[449,254],[253,252],[252,450],[450,253],[252,256],[256,451],[451,252],[256,341],[341,452],[452,256],[414,413],[413,463],[463,414],[286,441],[441,414],[414,286],[286,258],[258,441],[441,286],[258,257],[257,442],[442,258],[257,259],[259,443],[443,257],[259,260],[260,444],[444,259],[260,467],[467,445],[445,260],[309,459],[459,250],[250,309],[305,289],[289,290],[290,305],[305,290],[290,460],[460,305],[401,376],[376,435],[435,401],[309,250],[250,392],[392,309],[376,411],[411,433],[433,376],[453,341],[341,464],[464,453],[357,453],[453,465],[465,357],[343,357],[357,412],[412,343],[437,343],[343,399],[399,437],[344,360],[360,440],[440,344],[420,437],[437,456],[456,420],[360,420],[420,363],[363,360],[361,401],[401,288],[288,361],[265,372],[372,353],[353,265],[390,339],[339,249],[249,390],[339,448],[448,255],[255,339]);function lm(n){n.j={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]}}var Pe=class extends In{constructor(n,t){super(new ai(n,t),"image_in","norm_rect",!1),this.j={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]},this.outputFacialTransformationMatrixes=this.outputFaceBlendshapes=!1,Pt(n=this.h=new y1,0,1,t=new Re),this.A=new v1,Pt(this.h,0,3,this.A),this.u=new Xl,Pt(this.h,0,2,this.u),Ki(this.u,4,1),Ct(this.u,2,.5),Ct(this.A,2,.5),Ct(this.h,4,.5)}get baseOptions(){return te(this.h,Re,1)}set baseOptions(n){Pt(this.h,0,1,n)}o(n){return"numFaces"in n&&Ki(this.u,4,n.numFaces??1),"minFaceDetectionConfidence"in n&&Ct(this.u,2,n.minFaceDetectionConfidence??.5),"minTrackingConfidence"in n&&Ct(this.h,4,n.minTrackingConfidence??.5),"minFacePresenceConfidence"in n&&Ct(this.A,2,n.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in n&&(this.outputFaceBlendshapes=!!n.outputFaceBlendshapes),"outputFacialTransformationMatrixes"in n&&(this.outputFacialTransformationMatrixes=!!n.outputFacialTransformationMatrixes),this.l(n)}F(n,t){return lm(this),li(this,n,t),this.j}G(n,t,e){return lm(this),Ci(this,n,e,t),this.j}m(){var n=new Fn;Ae(n,"image_in"),Ae(n,"norm_rect"),ee(n,"face_landmarks");const t=new Dn;Ti(t,AE,this.h);const e=new vn;Ln(e,2,"mediapipe.tasks.vision.face_landmarker.FaceLandmarkerGraph"),Me(e,"IMAGE:image_in"),Me(e,"NORM_RECT:norm_rect"),Yt(e,"NORM_LANDMARKS:face_landmarks"),e.o(t),jn(n,e),this.g.attachProtoVectorListener("face_landmarks",((i,s)=>{for(const r of i)i=ha(r),this.j.faceLandmarks.push(ql(i));gt(this,s)})),this.g.attachEmptyPacketListener("face_landmarks",(i=>{gt(this,i)})),this.outputFaceBlendshapes&&(ee(n,"blendshapes"),Yt(e,"BLENDSHAPES:blendshapes"),this.g.attachProtoVectorListener("blendshapes",((i,s)=>{if(this.outputFaceBlendshapes)for(const r of i)i=Wl(r),this.j.faceBlendshapes.push(Pd(i.g()??[]));gt(this,s)})),this.g.attachEmptyPacketListener("blendshapes",(i=>{gt(this,i)}))),this.outputFacialTransformationMatrixes&&(ee(n,"face_geometry"),Yt(e,"FACE_GEOMETRY:face_geometry"),this.g.attachProtoVectorListener("face_geometry",((i,s)=>{if(this.outputFacialTransformationMatrixes)for(const r of i)(i=te(i=TE(r),_E,2))&&this.j.facialTransformationMatrixes.push({rows:Xn(i,1)??0??0,columns:Xn(i,2)??0??0,data:zs(i,3,xi,Os()).slice()??[]});gt(this,s)})),this.g.attachEmptyPacketListener("face_geometry",(i=>{gt(this,i)}))),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};Pe.prototype.detectForVideo=Pe.prototype.G,Pe.prototype.detect=Pe.prototype.F,Pe.prototype.setOptions=Pe.prototype.o,Pe.createFromModelPath=function(n,t){return Jt(Pe,n,{baseOptions:{modelAssetPath:t}})},Pe.createFromModelBuffer=function(n,t){return Jt(Pe,n,{baseOptions:{modelAssetBuffer:t}})},Pe.createFromOptions=function(n,t){return Jt(Pe,n,t)},Pe.FACE_LANDMARKS_LIPS=Id,Pe.FACE_LANDMARKS_LEFT_EYE=Dd,Pe.FACE_LANDMARKS_LEFT_EYEBROW=Fd,Pe.FACE_LANDMARKS_LEFT_IRIS=j1,Pe.FACE_LANDMARKS_RIGHT_EYE=Ud,Pe.FACE_LANDMARKS_RIGHT_EYEBROW=kd,Pe.FACE_LANDMARKS_RIGHT_IRIS=$1,Pe.FACE_LANDMARKS_FACE_OVAL=Nd,Pe.FACE_LANDMARKS_CONTOURS=K1,Pe.FACE_LANDMARKS_TESSELATION=Z1;var Bd=oi([0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[0,17],[17,18],[18,19],[19,20]);function cm(n){n.gestures=[],n.landmarks=[],n.worldLandmarks=[],n.handedness=[]}function hm(n){return n.gestures.length===0?{gestures:[],landmarks:[],worldLandmarks:[],handedness:[],handednesses:[]}:{gestures:n.gestures,landmarks:n.landmarks,worldLandmarks:n.worldLandmarks,handedness:n.handedness,handednesses:n.handedness}}function um(n,t=!0){const e=[];for(const s of n){var i=Wl(s);n=[];for(const r of i.g())i=t&&Xn(r,1)!=null?Xn(r,1)??0:-1,n.push({score:Ie(r,2)??0,index:i,categoryName:Ke(we(r,3))??""??"",displayName:Ke(we(r,4))??""??""});e.push(n)}return e}var Mn=class extends In{constructor(n,t){super(new ai(n,t),"image_in","norm_rect",!1),this.gestures=[],this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Pt(n=this.j=new M1,0,1,t=new Re),this.u=new wd,Pt(this.j,0,2,this.u),this.D=new Ed,Pt(this.u,0,3,this.D),this.A=new S1,Pt(this.u,0,2,this.A),this.h=new CE,Pt(this.j,0,3,this.h),Ct(this.A,2,.5),Ct(this.u,4,.5),Ct(this.D,2,.5)}get baseOptions(){return te(this.j,Re,1)}set baseOptions(n){Pt(this.j,0,1,n)}o(n){var s,r,o,a;if(Ki(this.A,3,n.numHands??1),"minHandDetectionConfidence"in n&&Ct(this.A,2,n.minHandDetectionConfidence??.5),"minTrackingConfidence"in n&&Ct(this.u,4,n.minTrackingConfidence??.5),"minHandPresenceConfidence"in n&&Ct(this.D,2,n.minHandPresenceConfidence??.5),n.cannedGesturesClassifierOptions){var t=new Sr,e=t,i=yu(n.cannedGesturesClassifierOptions,(s=te(this.h,Sr,3))==null?void 0:s.l());Pt(e,0,2,i),Pt(this.h,0,3,t)}else n.cannedGesturesClassifierOptions===void 0&&((r=te(this.h,Sr,3))==null||r.g());return n.customGesturesClassifierOptions?(Pt(e=t=new Sr,0,2,i=yu(n.customGesturesClassifierOptions,(o=te(this.h,Sr,4))==null?void 0:o.l())),Pt(this.h,0,4,t)):n.customGesturesClassifierOptions===void 0&&((a=te(this.h,Sr,4))==null||a.g()),this.l(n)}Ha(n,t){return cm(this),li(this,n,t),hm(this)}Ia(n,t,e){return cm(this),Ci(this,n,e,t),hm(this)}m(){var n=new Fn;Ae(n,"image_in"),Ae(n,"norm_rect"),ee(n,"hand_gestures"),ee(n,"hand_landmarks"),ee(n,"world_hand_landmarks"),ee(n,"handedness");const t=new Dn;Ti(t,PE,this.j);const e=new vn;Ln(e,2,"mediapipe.tasks.vision.gesture_recognizer.GestureRecognizerGraph"),Me(e,"IMAGE:image_in"),Me(e,"NORM_RECT:norm_rect"),Yt(e,"HAND_GESTURES:hand_gestures"),Yt(e,"LANDMARKS:hand_landmarks"),Yt(e,"WORLD_LANDMARKS:world_hand_landmarks"),Yt(e,"HANDEDNESS:handedness"),e.o(t),jn(n,e),this.g.attachProtoVectorListener("hand_landmarks",((i,s)=>{for(const r of i){i=ha(r);const o=[];for(const a of $i(i,f1,1))o.push({x:Ie(a,1)??0,y:Ie(a,2)??0,z:Ie(a,3)??0,visibility:Ie(a,4)??0});this.landmarks.push(o)}gt(this,s)})),this.g.attachEmptyPacketListener("hand_landmarks",(i=>{gt(this,i)})),this.g.attachProtoVectorListener("world_hand_landmarks",((i,s)=>{for(const r of i){i=Br(r);const o=[];for(const a of $i(i,d1,1))o.push({x:Ie(a,1)??0,y:Ie(a,2)??0,z:Ie(a,3)??0,visibility:Ie(a,4)??0});this.worldLandmarks.push(o)}gt(this,s)})),this.g.attachEmptyPacketListener("world_hand_landmarks",(i=>{gt(this,i)})),this.g.attachProtoVectorListener("hand_gestures",((i,s)=>{this.gestures.push(...um(i,!1)),gt(this,s)})),this.g.attachEmptyPacketListener("hand_gestures",(i=>{gt(this,i)})),this.g.attachProtoVectorListener("handedness",((i,s)=>{this.handedness.push(...um(i)),gt(this,s)})),this.g.attachEmptyPacketListener("handedness",(i=>{gt(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};function dm(n){return{landmarks:n.landmarks,worldLandmarks:n.worldLandmarks,handednesses:n.handedness,handedness:n.handedness}}Mn.prototype.recognizeForVideo=Mn.prototype.Ia,Mn.prototype.recognize=Mn.prototype.Ha,Mn.prototype.setOptions=Mn.prototype.o,Mn.createFromModelPath=function(n,t){return Jt(Mn,n,{baseOptions:{modelAssetPath:t}})},Mn.createFromModelBuffer=function(n,t){return Jt(Mn,n,{baseOptions:{modelAssetBuffer:t}})},Mn.createFromOptions=function(n,t){return Jt(Mn,n,t)},Mn.HAND_CONNECTIONS=Bd;var ln=class extends In{constructor(n,t){super(new ai(n,t),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Pt(n=this.h=new wd,0,1,t=new Re),this.u=new Ed,Pt(this.h,0,3,this.u),this.j=new S1,Pt(this.h,0,2,this.j),Ki(this.j,3,1),Ct(this.j,2,.5),Ct(this.u,2,.5),Ct(this.h,4,.5)}get baseOptions(){return te(this.h,Re,1)}set baseOptions(n){Pt(this.h,0,1,n)}o(n){return"numHands"in n&&Ki(this.j,3,n.numHands??1),"minHandDetectionConfidence"in n&&Ct(this.j,2,n.minHandDetectionConfidence??.5),"minTrackingConfidence"in n&&Ct(this.h,4,n.minTrackingConfidence??.5),"minHandPresenceConfidence"in n&&Ct(this.u,2,n.minHandPresenceConfidence??.5),this.l(n)}F(n,t){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],li(this,n,t),dm(this)}G(n,t,e){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Ci(this,n,e,t),dm(this)}m(){var n=new Fn;Ae(n,"image_in"),Ae(n,"norm_rect"),ee(n,"hand_landmarks"),ee(n,"world_hand_landmarks"),ee(n,"handedness");const t=new Dn;Ti(t,RE,this.h);const e=new vn;Ln(e,2,"mediapipe.tasks.vision.hand_landmarker.HandLandmarkerGraph"),Me(e,"IMAGE:image_in"),Me(e,"NORM_RECT:norm_rect"),Yt(e,"LANDMARKS:hand_landmarks"),Yt(e,"WORLD_LANDMARKS:world_hand_landmarks"),Yt(e,"HANDEDNESS:handedness"),e.o(t),jn(n,e),this.g.attachProtoVectorListener("hand_landmarks",((i,s)=>{for(const r of i)i=ha(r),this.landmarks.push(ql(i));gt(this,s)})),this.g.attachEmptyPacketListener("hand_landmarks",(i=>{gt(this,i)})),this.g.attachProtoVectorListener("world_hand_landmarks",((i,s)=>{for(const r of i)i=Br(r),this.worldLandmarks.push(Xo(i));gt(this,s)})),this.g.attachEmptyPacketListener("world_hand_landmarks",(i=>{gt(this,i)})),this.g.attachProtoVectorListener("handedness",((i,s)=>{var r=this.handedness,o=r.push;const a=[];for(const l of i){i=Wl(l);const c=[];for(const h of i.g())c.push({score:Ie(h,2)??0,index:Xn(h,1)??0??-1,categoryName:Ke(we(h,3))??""??"",displayName:Ke(we(h,4))??""??""});a.push(c)}o.call(r,...a),gt(this,s)})),this.g.attachEmptyPacketListener("handedness",(i=>{gt(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};ln.prototype.detectForVideo=ln.prototype.G,ln.prototype.detect=ln.prototype.F,ln.prototype.setOptions=ln.prototype.o,ln.createFromModelPath=function(n,t){return Jt(ln,n,{baseOptions:{modelAssetPath:t}})},ln.createFromModelBuffer=function(n,t){return Jt(ln,n,{baseOptions:{modelAssetBuffer:t}})},ln.createFromOptions=function(n,t){return Jt(ln,n,t)},ln.HAND_CONNECTIONS=Bd;var J1=oi([0,1],[1,2],[2,3],[3,7],[0,4],[4,5],[5,6],[6,8],[9,10],[11,12],[11,13],[13,15],[15,17],[15,19],[15,21],[17,19],[12,14],[14,16],[16,18],[16,20],[16,22],[18,20],[11,23],[12,24],[23,24],[23,25],[24,26],[25,27],[26,28],[27,29],[28,30],[29,31],[30,32],[27,31],[28,32]);function fm(n){n.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]}}function pm(n){try{if(!n.D)return n.h;n.D(n.h)}finally{jl(n)}}function $a(n,t){n=ha(n),t.push(ql(n))}var xe=class extends In{constructor(n,t){super(new ai(n,t),"input_frames_image",null,!1),this.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]},this.outputPoseSegmentationMasks=this.outputFaceBlendshapes=!1,Pt(n=this.j=new A1,0,1,t=new Re),this.I=new Ed,Pt(this.j,0,2,this.I),this.W=new LE,Pt(this.j,0,3,this.W),this.u=new Xl,Pt(this.j,0,4,this.u),this.O=new v1,Pt(this.j,0,5,this.O),this.A=new w1,Pt(this.j,0,6,this.A),this.M=new T1,Pt(this.j,0,7,this.M),Ct(this.u,2,.5),Ct(this.u,3,.3),Ct(this.O,2,.5),Ct(this.A,2,.5),Ct(this.A,3,.3),Ct(this.M,2,.5),Ct(this.I,2,.5)}get baseOptions(){return te(this.j,Re,1)}set baseOptions(n){Pt(this.j,0,1,n)}o(n){return"minFaceDetectionConfidence"in n&&Ct(this.u,2,n.minFaceDetectionConfidence??.5),"minFaceSuppressionThreshold"in n&&Ct(this.u,3,n.minFaceSuppressionThreshold??.3),"minFacePresenceConfidence"in n&&Ct(this.O,2,n.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in n&&(this.outputFaceBlendshapes=!!n.outputFaceBlendshapes),"minPoseDetectionConfidence"in n&&Ct(this.A,2,n.minPoseDetectionConfidence??.5),"minPoseSuppressionThreshold"in n&&Ct(this.A,3,n.minPoseSuppressionThreshold??.3),"minPosePresenceConfidence"in n&&Ct(this.M,2,n.minPosePresenceConfidence??.5),"outputPoseSegmentationMasks"in n&&(this.outputPoseSegmentationMasks=!!n.outputPoseSegmentationMasks),"minHandLandmarksConfidence"in n&&Ct(this.I,2,n.minHandLandmarksConfidence??.5),this.l(n)}F(n,t,e){const i=typeof t!="function"?t:{};return this.D=typeof t=="function"?t:e,fm(this),li(this,n,i),pm(this)}G(n,t,e,i){const s=typeof e!="function"?e:{};return this.D=typeof e=="function"?e:i,fm(this),Ci(this,n,s,t),pm(this)}m(){var n=new Fn;Ae(n,"input_frames_image"),ee(n,"pose_landmarks"),ee(n,"pose_world_landmarks"),ee(n,"face_landmarks"),ee(n,"left_hand_landmarks"),ee(n,"left_hand_world_landmarks"),ee(n,"right_hand_landmarks"),ee(n,"right_hand_world_landmarks");const t=new Dn,e=new Bp;Ln(e,1,"type.googleapis.com/mediapipe.tasks.vision.holistic_landmarker.proto.HolisticLandmarkerGraphOptions"),(function(s,r){if(r!=null)if(Array.isArray(r))le(s,2,Il(r,0,Jo));else{if(!(typeof r=="string"||r instanceof Si||Wu(r)))throw Error("invalid value in Any.value field: "+r+" expected a ByteString, a base64 encoded string, a Uint8Array or a jspb array");fs(s,2,qu(r,!1),js())}})(e,this.j.g());const i=new vn;Ln(i,2,"mediapipe.tasks.vision.holistic_landmarker.HolisticLandmarkerGraph"),od(i,8,Bp,e),Me(i,"IMAGE:input_frames_image"),Yt(i,"POSE_LANDMARKS:pose_landmarks"),Yt(i,"POSE_WORLD_LANDMARKS:pose_world_landmarks"),Yt(i,"FACE_LANDMARKS:face_landmarks"),Yt(i,"LEFT_HAND_LANDMARKS:left_hand_landmarks"),Yt(i,"LEFT_HAND_WORLD_LANDMARKS:left_hand_world_landmarks"),Yt(i,"RIGHT_HAND_LANDMARKS:right_hand_landmarks"),Yt(i,"RIGHT_HAND_WORLD_LANDMARKS:right_hand_world_landmarks"),i.o(t),jn(n,i),Yl(this,n),this.g.attachProtoListener("pose_landmarks",((s,r)=>{$a(s,this.h.poseLandmarks),gt(this,r)})),this.g.attachEmptyPacketListener("pose_landmarks",(s=>{gt(this,s)})),this.g.attachProtoListener("pose_world_landmarks",((s,r)=>{var o=this.h.poseWorldLandmarks;s=Br(s),o.push(Xo(s)),gt(this,r)})),this.g.attachEmptyPacketListener("pose_world_landmarks",(s=>{gt(this,s)})),this.outputPoseSegmentationMasks&&(Yt(i,"POSE_SEGMENTATION_MASK:pose_segmentation_mask"),to(this,"pose_segmentation_mask"),this.g.Z("pose_segmentation_mask",((s,r)=>{this.h.poseSegmentationMasks=[no(this,s,!0,!this.D)],gt(this,r)})),this.g.attachEmptyPacketListener("pose_segmentation_mask",(s=>{this.h.poseSegmentationMasks=[],gt(this,s)}))),this.g.attachProtoListener("face_landmarks",((s,r)=>{$a(s,this.h.faceLandmarks),gt(this,r)})),this.g.attachEmptyPacketListener("face_landmarks",(s=>{gt(this,s)})),this.outputFaceBlendshapes&&(ee(n,"extra_blendshapes"),Yt(i,"FACE_BLENDSHAPES:extra_blendshapes"),this.g.attachProtoListener("extra_blendshapes",((s,r)=>{var o=this.h.faceBlendshapes;this.outputFaceBlendshapes&&(s=Wl(s),o.push(Pd(s.g()??[]))),gt(this,r)})),this.g.attachEmptyPacketListener("extra_blendshapes",(s=>{gt(this,s)}))),this.g.attachProtoListener("left_hand_landmarks",((s,r)=>{$a(s,this.h.leftHandLandmarks),gt(this,r)})),this.g.attachEmptyPacketListener("left_hand_landmarks",(s=>{gt(this,s)})),this.g.attachProtoListener("left_hand_world_landmarks",((s,r)=>{var o=this.h.leftHandWorldLandmarks;s=Br(s),o.push(Xo(s)),gt(this,r)})),this.g.attachEmptyPacketListener("left_hand_world_landmarks",(s=>{gt(this,s)})),this.g.attachProtoListener("right_hand_landmarks",((s,r)=>{$a(s,this.h.rightHandLandmarks),gt(this,r)})),this.g.attachEmptyPacketListener("right_hand_landmarks",(s=>{gt(this,s)})),this.g.attachProtoListener("right_hand_world_landmarks",((s,r)=>{var o=this.h.rightHandWorldLandmarks;s=Br(s),o.push(Xo(s)),gt(this,r)})),this.g.attachEmptyPacketListener("right_hand_world_landmarks",(s=>{gt(this,s)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};xe.prototype.detectForVideo=xe.prototype.G,xe.prototype.detect=xe.prototype.F,xe.prototype.setOptions=xe.prototype.o,xe.createFromModelPath=function(n,t){return Jt(xe,n,{baseOptions:{modelAssetPath:t}})},xe.createFromModelBuffer=function(n,t){return Jt(xe,n,{baseOptions:{modelAssetBuffer:t}})},xe.createFromOptions=function(n,t){return Jt(xe,n,t)},xe.HAND_CONNECTIONS=Bd,xe.POSE_CONNECTIONS=J1,xe.FACE_LANDMARKS_LIPS=Id,xe.FACE_LANDMARKS_LEFT_EYE=Dd,xe.FACE_LANDMARKS_LEFT_EYEBROW=Fd,xe.FACE_LANDMARKS_LEFT_IRIS=j1,xe.FACE_LANDMARKS_RIGHT_EYE=Ud,xe.FACE_LANDMARKS_RIGHT_EYEBROW=kd,xe.FACE_LANDMARKS_RIGHT_IRIS=$1,xe.FACE_LANDMARKS_FACE_OVAL=Nd,xe.FACE_LANDMARKS_CONTOURS=K1,xe.FACE_LANDMARKS_TESSELATION=Z1;var zn=class extends In{constructor(n,t){super(new ai(n,t),"input_image","norm_rect",!0),this.j={classifications:[]},Pt(n=this.h=new C1,0,1,t=new Re)}get baseOptions(){return te(this.h,Re,1)}set baseOptions(n){Pt(this.h,0,1,n)}o(n){return Pt(this.h,0,2,yu(n,te(this.h,Md,2))),this.l(n)}sa(n,t){return this.j={classifications:[]},li(this,n,t),this.j}ta(n,t,e){return this.j={classifications:[]},Ci(this,n,e,t),this.j}m(){var n=new Fn;Ae(n,"input_image"),Ae(n,"norm_rect"),ee(n,"classifications");const t=new Dn;Ti(t,IE,this.h);const e=new vn;Ln(e,2,"mediapipe.tasks.vision.image_classifier.ImageClassifierGraph"),Me(e,"IMAGE:input_image"),Me(e,"NORM_RECT:norm_rect"),Yt(e,"CLASSIFICATIONS:classifications"),e.o(t),jn(n,e),this.g.attachProtoListener("classifications",((i,s)=>{this.j=BE(xE(i)),gt(this,s)})),this.g.attachEmptyPacketListener("classifications",(i=>{gt(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};zn.prototype.classifyForVideo=zn.prototype.ta,zn.prototype.classify=zn.prototype.sa,zn.prototype.setOptions=zn.prototype.o,zn.createFromModelPath=function(n,t){return Jt(zn,n,{baseOptions:{modelAssetPath:t}})},zn.createFromModelBuffer=function(n,t){return Jt(zn,n,{baseOptions:{modelAssetBuffer:t}})},zn.createFromOptions=function(n,t){return Jt(zn,n,t)};var bn=class extends In{constructor(n,t){super(new ai(n,t),"image_in","norm_rect",!0),this.h=new P1,this.embeddings={embeddings:[]},Pt(n=this.h,0,1,t=new Re)}get baseOptions(){return te(this.h,Re,1)}set baseOptions(n){Pt(this.h,0,1,n)}o(n){var t=this.h,e=te(this.h,Yp,2);return e=e?e.clone():new Yp,n.l2Normalize!==void 0?le(e,1,Zo(n.l2Normalize)):"l2Normalize"in n&&le(e,1),n.quantize!==void 0?le(e,2,Zo(n.quantize)):"quantize"in n&&le(e,2),Pt(t,0,2,e),this.l(n)}za(n,t){return li(this,n,t),this.embeddings}Aa(n,t,e){return Ci(this,n,e,t),this.embeddings}m(){var n=new Fn;Ae(n,"image_in"),Ae(n,"norm_rect"),ee(n,"embeddings_out");const t=new Dn;Ti(t,DE,this.h);const e=new vn;Ln(e,2,"mediapipe.tasks.vision.image_embedder.ImageEmbedderGraph"),Me(e,"IMAGE:image_in"),Me(e,"NORM_RECT:norm_rect"),Yt(e,"EMBEDDINGS:embeddings_out"),e.o(t),jn(n,e),this.g.attachProtoListener("embeddings_out",((i,s)=>{i=bE(i),this.embeddings=(function(r){return{embeddings:$i(r,ME,1).map((o=>{var c,h;const a={headIndex:Xn(o,3)??0??-1,headName:Ke(we(o,4))??""??""};var l=o.v;return Tg(l,0|l[Mt],qp,Fc(o,1))!==void 0?(o=zs(o=te(o,qp,Fc(o,1),void 0),1,xi,Os()),a.floatEmbedding=o.slice()):(l=new Uint8Array(0),a.quantizedEmbedding=((h=(c=te(o,SE,Fc(o,2),void 0))==null?void 0:c.na())==null?void 0:h.h())??l),a})),timestampMs:k1(we(r,2,void 0,void 0,fl)??Sg)}})(i),gt(this,s)})),this.g.attachEmptyPacketListener("embeddings_out",(i=>{gt(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};bn.cosineSimilarity=function(n,t){if(n.floatEmbedding&&t.floatEmbedding)n=Qp(n.floatEmbedding,t.floatEmbedding);else{if(!n.quantizedEmbedding||!t.quantizedEmbedding)throw Error("Cannot compute cosine similarity between quantized and float embeddings.");n=Qp(Jp(n.quantizedEmbedding),Jp(t.quantizedEmbedding))}return n},bn.prototype.embedForVideo=bn.prototype.Aa,bn.prototype.embed=bn.prototype.za,bn.prototype.setOptions=bn.prototype.o,bn.createFromModelPath=function(n,t){return Jt(bn,n,{baseOptions:{modelAssetPath:t}})},bn.createFromModelBuffer=function(n,t){return Jt(bn,n,{baseOptions:{modelAssetBuffer:t}})},bn.createFromOptions=function(n,t){return Jt(bn,n,t)};var bu=class{constructor(n,t,e){this.confidenceMasks=n,this.categoryMask=t,this.qualityScores=e}close(){var n,t;(n=this.confidenceMasks)==null||n.forEach((e=>{e.close()})),(t=this.categoryMask)==null||t.close()}};function XE(n){var e,i;const t=(function(s){return $i(s,vn,1)})(n.ca()).filter((s=>(Ke(we(s,1))??"").includes("mediapipe.tasks.TensorsToSegmentationCalculator")));if(n.u=[],t.length>1)throw Error("The graph has more than one mediapipe.tasks.TensorsToSegmentationCalculator.");t.length===1&&(((i=(e=te(t[0],Dn,7))==null?void 0:e.j())==null?void 0:i.g())??new Map).forEach(((s,r)=>{n.u[Number(r)]=Ke(we(s,1))??""}))}function mm(n){n.categoryMask=void 0,n.confidenceMasks=void 0,n.qualityScores=void 0}function gm(n){try{const t=new bu(n.confidenceMasks,n.categoryMask,n.qualityScores);if(!n.j)return t;n.j(t)}finally{jl(n)}}bu.prototype.close=bu.prototype.close;var fn=class extends In{constructor(n,t){super(new ai(n,t),"image_in","norm_rect",!1),this.u=[],this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new Cd,this.A=new R1,Pt(this.h,0,3,this.A),Pt(n=this.h,0,1,t=new Re)}get baseOptions(){return te(this.h,Re,1)}set baseOptions(n){Pt(this.h,0,1,n)}o(n){return n.displayNamesLocale!==void 0?le(this.h,2,aa(n.displayNamesLocale)):"displayNamesLocale"in n&&le(this.h,2),"outputCategoryMask"in n&&(this.outputCategoryMask=n.outputCategoryMask??!1),"outputConfidenceMasks"in n&&(this.outputConfidenceMasks=n.outputConfidenceMasks??!0),super.l(n)}L(){XE(this)}segment(n,t,e){const i=typeof t!="function"?t:{};return this.j=typeof t=="function"?t:e,mm(this),li(this,n,i),gm(this)}La(n,t,e,i){const s=typeof e!="function"?e:{};return this.j=typeof e=="function"?e:i,mm(this),Ci(this,n,s,t),gm(this)}Da(){return this.u}m(){var n=new Fn;Ae(n,"image_in"),Ae(n,"norm_rect");const t=new Dn;Ti(t,I1,this.h);const e=new vn;Ln(e,2,"mediapipe.tasks.vision.image_segmenter.ImageSegmenterGraph"),Me(e,"IMAGE:image_in"),Me(e,"NORM_RECT:norm_rect"),e.o(t),jn(n,e),Yl(this,n),this.outputConfidenceMasks&&(ee(n,"confidence_masks"),Yt(e,"CONFIDENCE_MASKS:confidence_masks"),to(this,"confidence_masks"),this.g.aa("confidence_masks",((i,s)=>{this.confidenceMasks=i.map((r=>no(this,r,!0,!this.j))),gt(this,s)})),this.g.attachEmptyPacketListener("confidence_masks",(i=>{this.confidenceMasks=[],gt(this,i)}))),this.outputCategoryMask&&(ee(n,"category_mask"),Yt(e,"CATEGORY_MASK:category_mask"),to(this,"category_mask"),this.g.Z("category_mask",((i,s)=>{this.categoryMask=no(this,i,!1,!this.j),gt(this,s)})),this.g.attachEmptyPacketListener("category_mask",(i=>{this.categoryMask=void 0,gt(this,i)}))),ee(n,"quality_scores"),Yt(e,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",((i,s)=>{this.qualityScores=i,gt(this,s)})),this.g.attachEmptyPacketListener("quality_scores",(i=>{this.categoryMask=void 0,gt(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};fn.prototype.getLabels=fn.prototype.Da,fn.prototype.segmentForVideo=fn.prototype.La,fn.prototype.segment=fn.prototype.segment,fn.prototype.setOptions=fn.prototype.o,fn.createFromModelPath=function(n,t){return Jt(fn,n,{baseOptions:{modelAssetPath:t}})},fn.createFromModelBuffer=function(n,t){return Jt(fn,n,{baseOptions:{modelAssetBuffer:t}})},fn.createFromOptions=function(n,t){return Jt(fn,n,t)};var Eu=class{constructor(n,t,e){this.confidenceMasks=n,this.categoryMask=t,this.qualityScores=e}close(){var n,t;(n=this.confidenceMasks)==null||n.forEach((e=>{e.close()})),(t=this.categoryMask)==null||t.close()}};Eu.prototype.close=Eu.prototype.close;var di=class extends In{constructor(n,t){super(new ai(n,t),"image_in","norm_rect_in",!1),this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new Cd,this.u=new R1,Pt(this.h,0,3,this.u),Pt(n=this.h,0,1,t=new Re)}get baseOptions(){return te(this.h,Re,1)}set baseOptions(n){Pt(this.h,0,1,n)}o(n){return"outputCategoryMask"in n&&(this.outputCategoryMask=n.outputCategoryMask??!1),"outputConfidenceMasks"in n&&(this.outputConfidenceMasks=n.outputConfidenceMasks??!0),super.l(n)}segment(n,t,e,i){const s=typeof e!="function"?e:{};if(this.j=typeof e=="function"?e:i,this.qualityScores=this.categoryMask=this.confidenceMasks=void 0,e=this.C+1,i=new D1,t.keypoint&&t.scribble)throw Error("Cannot provide both keypoint and scribble.");if(t.keypoint){var r=new Bc;fs(r,3,Zo(!0),!1),fs(r,1,Bo(t.keypoint.x),0),fs(r,2,Bo(t.keypoint.y),0),Ho(i,1,vu,r)}else{if(!t.scribble)throw Error("Must provide either a keypoint or a scribble.");{const a=new UE;for(r of t.scribble)fs(t=new Bc,3,Zo(!0),!1),fs(t,1,Bo(r.x),0),fs(t,2,Bo(r.y),0),od(a,1,Bc,t);Ho(i,2,vu,a)}}this.g.addProtoToStream(i.g(),"mediapipe.tasks.vision.interactive_segmenter.proto.RegionOfInterest","roi_in",e),li(this,n,s);t:{try{const a=new Eu(this.confidenceMasks,this.categoryMask,this.qualityScores);if(!this.j){var o=a;break t}this.j(a)}finally{jl(this)}o=void 0}return o}m(){var n=new Fn;Ae(n,"image_in"),Ae(n,"roi_in"),Ae(n,"norm_rect_in");const t=new Dn;Ti(t,I1,this.h);const e=new vn;Ln(e,2,"mediapipe.tasks.vision.interactive_segmenter.InteractiveSegmenterGraphV2"),Me(e,"IMAGE:image_in"),Me(e,"ROI:roi_in"),Me(e,"NORM_RECT:norm_rect_in"),e.o(t),jn(n,e),Yl(this,n),this.outputConfidenceMasks&&(ee(n,"confidence_masks"),Yt(e,"CONFIDENCE_MASKS:confidence_masks"),to(this,"confidence_masks"),this.g.aa("confidence_masks",((i,s)=>{this.confidenceMasks=i.map((r=>no(this,r,!0,!this.j))),gt(this,s)})),this.g.attachEmptyPacketListener("confidence_masks",(i=>{this.confidenceMasks=[],gt(this,i)}))),this.outputCategoryMask&&(ee(n,"category_mask"),Yt(e,"CATEGORY_MASK:category_mask"),to(this,"category_mask"),this.g.Z("category_mask",((i,s)=>{this.categoryMask=no(this,i,!1,!this.j),gt(this,s)})),this.g.attachEmptyPacketListener("category_mask",(i=>{this.categoryMask=void 0,gt(this,i)}))),ee(n,"quality_scores"),Yt(e,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",((i,s)=>{this.qualityScores=i,gt(this,s)})),this.g.attachEmptyPacketListener("quality_scores",(i=>{this.categoryMask=void 0,gt(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};di.prototype.segment=di.prototype.segment,di.prototype.setOptions=di.prototype.o,di.createFromModelPath=function(n,t){return Jt(di,n,{baseOptions:{modelAssetPath:t}})},di.createFromModelBuffer=function(n,t){return Jt(di,n,{baseOptions:{modelAssetBuffer:t}})},di.createFromOptions=function(n,t){return Jt(di,n,t)};var Gn=class extends In{constructor(n,t){super(new ai(n,t),"input_frame_gpu","norm_rect",!1),this.j={detections:[]},Pt(n=this.h=new F1,0,1,t=new Re)}get baseOptions(){return te(this.h,Re,1)}set baseOptions(n){Pt(this.h,0,1,n)}o(n){return n.displayNamesLocale!==void 0?le(this.h,2,aa(n.displayNamesLocale)):"displayNamesLocale"in n&&le(this.h,2),n.maxResults!==void 0?Ki(this.h,3,n.maxResults):"maxResults"in n&&le(this.h,3),n.scoreThreshold!==void 0?Ct(this.h,4,n.scoreThreshold):"scoreThreshold"in n&&le(this.h,4),n.categoryAllowlist!==void 0?ml(this.h,5,n.categoryAllowlist):"categoryAllowlist"in n&&le(this.h,5),n.categoryDenylist!==void 0?ml(this.h,6,n.categoryDenylist):"categoryDenylist"in n&&le(this.h,6),this.l(n)}F(n,t){return this.j={detections:[]},li(this,n,t),this.j}G(n,t,e){return this.j={detections:[]},Ci(this,n,e,t),this.j}m(){var n=new Fn;Ae(n,"input_frame_gpu"),Ae(n,"norm_rect"),ee(n,"detections");const t=new Dn;Ti(t,kE,this.h);const e=new vn;Ln(e,2,"mediapipe.tasks.vision.ObjectDetectorGraph"),Me(e,"IMAGE:input_frame_gpu"),Me(e,"NORM_RECT:norm_rect"),Yt(e,"DETECTIONS:detections"),e.o(t),jn(n,e),this.g.attachProtoVectorListener("detections",((i,s)=>{for(const r of i)i=u1(r),this.j.detections.push(N1(i));gt(this,s)})),this.g.attachEmptyPacketListener("detections",(i=>{gt(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};Gn.prototype.detectForVideo=Gn.prototype.G,Gn.prototype.detect=Gn.prototype.F,Gn.prototype.setOptions=Gn.prototype.o,Gn.createFromModelPath=async function(n,t){return Jt(Gn,n,{baseOptions:{modelAssetPath:t}})},Gn.createFromModelBuffer=function(n,t){return Jt(Gn,n,{baseOptions:{modelAssetBuffer:t}})},Gn.createFromOptions=function(n,t){return Jt(Gn,n,t)};var wu=class{constructor(n,t,e){this.landmarks=n,this.worldLandmarks=t,this.segmentationMasks=e}close(){var n;(n=this.segmentationMasks)==null||n.forEach((t=>{t.close()}))}};function _m(n){n.landmarks=[],n.worldLandmarks=[],n.segmentationMasks=void 0}function vm(n){try{const t=new wu(n.landmarks,n.worldLandmarks,n.segmentationMasks);if(!n.u)return t;n.u(t)}finally{jl(n)}}wu.prototype.close=wu.prototype.close;var En=class extends In{constructor(n,t){super(new ai(n,t),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.outputSegmentationMasks=!1,Pt(n=this.h=new U1,0,1,t=new Re),this.A=new T1,Pt(this.h,0,3,this.A),this.j=new w1,Pt(this.h,0,2,this.j),Ki(this.j,4,1),Ct(this.j,2,.5),Ct(this.A,2,.5),Ct(this.h,4,.5)}get baseOptions(){return te(this.h,Re,1)}set baseOptions(n){Pt(this.h,0,1,n)}o(n){return"numPoses"in n&&Ki(this.j,4,n.numPoses??1),"minPoseDetectionConfidence"in n&&Ct(this.j,2,n.minPoseDetectionConfidence??.5),"minTrackingConfidence"in n&&Ct(this.h,4,n.minTrackingConfidence??.5),"minPosePresenceConfidence"in n&&Ct(this.A,2,n.minPosePresenceConfidence??.5),"outputSegmentationMasks"in n&&(this.outputSegmentationMasks=n.outputSegmentationMasks??!1),this.l(n)}F(n,t,e){const i=typeof t!="function"?t:{};return this.u=typeof t=="function"?t:e,_m(this),li(this,n,i),vm(this)}G(n,t,e,i){const s=typeof e!="function"?e:{};return this.u=typeof e=="function"?e:i,_m(this),Ci(this,n,s,t),vm(this)}m(){var n=new Fn;Ae(n,"image_in"),Ae(n,"norm_rect"),ee(n,"normalized_landmarks"),ee(n,"world_landmarks"),ee(n,"segmentation_masks");const t=new Dn;Ti(t,NE,this.h);const e=new vn;Ln(e,2,"mediapipe.tasks.vision.pose_landmarker.PoseLandmarkerGraph"),Me(e,"IMAGE:image_in"),Me(e,"NORM_RECT:norm_rect"),Yt(e,"NORM_LANDMARKS:normalized_landmarks"),Yt(e,"WORLD_LANDMARKS:world_landmarks"),e.o(t),jn(n,e),Yl(this,n),this.g.attachProtoVectorListener("normalized_landmarks",((i,s)=>{this.landmarks=[];for(const r of i)i=ha(r),this.landmarks.push(ql(i));gt(this,s)})),this.g.attachEmptyPacketListener("normalized_landmarks",(i=>{this.landmarks=[],gt(this,i)})),this.g.attachProtoVectorListener("world_landmarks",((i,s)=>{this.worldLandmarks=[];for(const r of i)i=Br(r),this.worldLandmarks.push(Xo(i));gt(this,s)})),this.g.attachEmptyPacketListener("world_landmarks",(i=>{this.worldLandmarks=[],gt(this,i)})),this.outputSegmentationMasks&&(Yt(e,"SEGMENTATION_MASK:segmentation_masks"),to(this,"segmentation_masks"),this.g.aa("segmentation_masks",((i,s)=>{this.segmentationMasks=i.map((r=>no(this,r,!0,!this.u))),gt(this,s)})),this.g.attachEmptyPacketListener("segmentation_masks",(i=>{this.segmentationMasks=[],gt(this,i)}))),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};En.prototype.detectForVideo=En.prototype.G,En.prototype.detect=En.prototype.F,En.prototype.setOptions=En.prototype.o,En.createFromModelPath=function(n,t){return Jt(En,n,{baseOptions:{modelAssetPath:t}})},En.createFromModelBuffer=function(n,t){return Jt(En,n,{baseOptions:{modelAssetBuffer:t}})},En.createFromOptions=function(n,t){return Jt(En,n,t)},En.POSE_CONNECTIONS=J1;const qE="galaxy-tree-mediapipe-",Q1="galaxy-tree-mediapipe-v0.10.35",ym="./mediapipe/wasm",YE="./mediapipe/hand_landmarker.task",zc={"vision_wasm_internal.js":322044,"vision_wasm_internal.wasm":11153617,"vision_wasm_nosimd_internal.js":321847,"vision_wasm_nosimd_internal.wasm":10481398,"hand_landmarker.task":7819105},Gc={loader:5e4,wasm:1e6,model:1e6};async function jE(n){if(!(!(n!=null&&n.keys)||!(n!=null&&n.delete)))try{const t=await n.keys();await Promise.all(t.filter(e=>e.startsWith(qE)&&e!==Q1).map(e=>n.delete(e)))}catch{}}async function $E(n,t){if(!(n!=null&&n.open))return null;t.cleaned||(t.cleaned=!0,await jE(n));try{return await n.open(Q1)}catch{return null}}async function KE(n,{expectedBytes:t=0,onChunk:e}={}){var h,u,d;const i=Number((u=(h=n==null?void 0:n.headers)==null?void 0:h.get)==null?void 0:u.call(h,"content-length"))||0,s=Math.max(i,t||0);if(!((d=n==null?void 0:n.body)!=null&&d.getReader)){const f=new Uint8Array(await n.arrayBuffer()),g=Math.max(s,f.byteLength);return e==null||e(f.byteLength,g),f}const r=n.body.getReader(),o=[];let a=0;for(;;){const{done:f,value:g}=await r.read();if(f)break;if(g!=null&&g.byteLength){o.push(g),a+=g.byteLength;const _=Math.max(s,a);e==null||e(Math.min(a,_),_)}}const l=new Uint8Array(a);let c=0;for(const f of o)l.set(f,c),c+=f.byteLength;return l}async function ZE(n,{fetchFn:t,timeoutMs:e=25e3,expectedBytes:i=0,minBytes:s=1,onChunk:r}){var l,c,h,u,d,f;if(typeof t!="function")throw new Error("当前环境不支持网络请求");const o=new AbortController,a=setTimeout(()=>o.abort(new Error("Request timeout")),e);try{const g=await t(n,{signal:o.signal}),_=(((c=(l=g==null?void 0:g.headers)==null?void 0:l.get)==null?void 0:c.call(l,"content-type"))||"").toLowerCase();if(!(g!=null&&g.ok)||_.includes("text/html"))throw(f=(u=(h=g==null?void 0:g.body)==null?void 0:h.cancel)==null?void 0:(d=u.call(h)).catch)==null||f.call(d,()=>{}),new Error(`无效资源响应 (${(g==null?void 0:g.status)||0}): ${n}`);const m=await KE(g,{expectedBytes:i,onChunk:r});if(m.byteLength<s)throw new Error(`模型文件大小异常 (${m.byteLength})`);return m}finally{clearTimeout(a)}}function JE({fetchFn:n=(i=>(i=globalThis.fetch)==null?void 0:i.bind(globalThis))(),cacheStorage:t=globalThis.caches,timeoutMs:e=25e3}={}){const s=new Map,r=new Map,o={cleaned:!1};async function a({cacheKey:c,url:h,expectedBytes:u=0,minBytes:d=1,contentType:f="application/octet-stream",onProgress:g}){if(s.has(c)){const p=s.get(c);return g==null||g(p.byteLength,p.byteLength),p}if(r.has(c)){const p=r.get(c);return g&&(p.listeners.add(g),p.loaded>0&&g(p.loaded,p.total)),p.promise}const _={loaded:0,total:u||d,listeners:new Set(g?[g]:[]),promise:null},m=(p,S)=>{_.loaded=p,_.total=S;for(const x of _.listeners)x(p,S)};_.promise=(async()=>{const p=`./mediapipe-cache/${c}`,S=await $E(t,o);if(S)try{const v=await S.match(p);if(v){const R=new Uint8Array(await v.arrayBuffer());if(R.byteLength>=d)return s.set(c,R),m(R.byteLength,R.byteLength),R}}catch{}const x=await ZE(h,{fetchFn:n,timeoutMs:e,expectedBytes:u,minBytes:d,onChunk:m});if(s.set(c,x),S&&typeof Response<"u")try{await S.put(p,new Response(x,{headers:{"Content-Type":f,"Content-Length":String(x.byteLength)}}))}catch{}return m(x.byteLength,x.byteLength),x})(),r.set(c,_);try{return await _.promise}finally{r.delete(c),_.listeners.clear()}}async function l({loaderFile:c="vision_wasm_internal.js",wasmFile:h="vision_wasm_internal.wasm",onProgress:u}={}){const d=[{loaded:0,total:zc[c]||322044},{loaded:0,total:zc[h]||11153617},{loaded:0,total:zc["hand_landmarker.task"]}];let f=0,g=-1;const _=()=>{if(!u)return;const R=d.reduce((P,M)=>P+M.loaded,0),b=Math.max(1,d.reduce((P,M)=>P+M.total,0));let w=Math.floor(R/b*100);w=f<d.length?Math.min(99,Math.max(0,w)):100,w!==g&&(g=w,u(w))},m=(R,b)=>b.then(w=>(d[R].loaded=w.byteLength,d[R].total=w.byteLength,f++,_(),w)),p=R=>(b,w)=>{d[R].loaded=b,d[R].total=Math.max(d[R].total,w),_()},[S,x,v]=await Promise.all([m(0,a({cacheKey:c,url:`${ym}/${c}`,expectedBytes:d[0].total,minBytes:Gc.loader,contentType:"application/javascript",onProgress:p(0)})),m(1,a({cacheKey:h,url:`${ym}/${h}`,expectedBytes:d[1].total,minBytes:Gc.wasm,contentType:"application/wasm",onProgress:p(1)})),m(2,a({cacheKey:"hand_landmarker.task",url:YE,expectedBytes:d[2].total,minBytes:Gc.model,contentType:"application/octet-stream",onProgress:p(2)}))]);return{loaderBytes:S,wasmBytes:x,modelBytes:v}}return{loadAsset:a,loadBundle:l}}const xm=JE(),Ka=[3,2,1],QE=140,tw=2200,ew=[[0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[17,18],[18,19],[19,20],[0,17]];class nw{constructor(t={}){var e;this.video=t.video,this.previewCanvas=t.previewCanvas,this.previewCtx=((e=this.previewCanvas)==null?void 0:e.getContext("2d"))||null,this.onStateChange=t.onStateChange||(()=>{}),this.onGestureLabel=t.onGestureLabel||(()=>{}),this.onModeCommand=t.onModeCommand||(()=>{}),this.onFireworksGesture=t.onFireworksGesture||(()=>{}),this.onPinchSpark=t.onPinchSpark||(()=>{}),this.onPinchGrab=t.onPinchGrab||(()=>{}),this.onPinchRelease=t.onPinchRelease||(()=>{}),this.hasPhotos=t.hasPhotos||(()=>!1),this.onFrame=t.onFrame||(()=>{}),this.handLandmarker=null,this.stream=null,this.enabled=!1,this.loading=!1,this.preloadScheduled=!1,this.resolvedWasmFiles=null,this.rafId=0,this.lastVideoTime=-1,this.lastDetectTs=0,this.lastFrameTs=0,this.pendingMode=null,this.pendingSince=0,this.fireworksGesture=null,this.lastPinchBurstTs=0,this.isPinching=!1,this.pinchReleaseSince=0,this.smoothedPalmSpan=null,this.hadSkeleton=!1,this.lastLabelText="",this.lastLabelDetected=null,this.previewVisible=!0,this.handState={detected:!1,x:0,y:0,pointerX:.5,pointerY:.5,ndcX:0,ndcY:0,pinching:!1,aimFrozen:!1,zoomFactor:null},this.mobile=window.matchMedia("(pointer: coarse)").matches||Math.min(window.innerWidth,window.innerHeight)<650,this.adaptiveInterval=this.mobile?70:40}setPreviewVisible(t){this.previewVisible=!!t,!this.previewVisible&&this.hadSkeleton&&this.previewCanvas&&this.previewCtx&&(this.previewCtx.clearRect(0,0,this.previewCanvas.width,this.previewCanvas.height),this.hadSkeleton=!1)}async toggle(){return this.loading?this.enabled:this.enabled?(this.stop(),!1):(await this.start(),this.enabled)}async start(){var t;if(!(this.enabled||this.loading)){this.loading=!0,this.onStateChange({active:!1,loading:!0,message:"请求摄像头权限…"});try{if(!((t=navigator.mediaDevices)!=null&&t.getUserMedia))throw new Error("当前浏览器或非 HTTPS/Localhost 环境不支持摄像头调用");this.stream=await navigator.mediaDevices.getUserMedia({video:{width:{ideal:160,max:200},height:{ideal:120,max:160},frameRate:{ideal:12,max:15},facingMode:"user"},audio:!1}),this.video.srcObject=this.stream,await this.video.play(),this.handLandmarker||(this.onStateChange({active:!1,loading:!0,progress:2,message:"加载模型 0%…"}),this.handLandmarker=await this._createLandmarker(e=>{this.onStateChange({active:!1,loading:!0,progress:e,message:e>=100?"初始化手势引擎…":`加载模型 ${e}%…`})})),this.enabled=!0,this.loading=!1,this.lastVideoTime=-1,this.lastFrameTs=performance.now(),this.onStateChange({active:!0,loading:!1,progress:null,message:"摄像头已开启"}),this._emitLabel("等待手势…",!1),this._loop()}catch(e){this.stop(),this.loading=!1;const i=this._friendlyError(e);this.onStateChange({active:!1,loading:!1,progress:null,error:i})}}}async _resolveWasmFilenames(){if(this.resolvedWasmFiles)return this.resolvedWasmFiles;try{const t=await Cr.forVisionTasks(""),e=((t==null?void 0:t.wasmLoaderPath)||"").replace(/^\/+/,"")||"vision_wasm_internal.js",i=((t==null?void 0:t.wasmBinaryPath)||"").replace(/^\/+/,"")||"vision_wasm_internal.wasm";this.resolvedWasmFiles={loaderFile:e,wasmFile:i}}catch{this.resolvedWasmFiles={loaderFile:"vision_wasm_internal.js",wasmFile:"vision_wasm_internal.wasm"}}return this.resolvedWasmFiles}schedulePreload(){var e;if(this.preloadScheduled||this.handLandmarker||(e=navigator.connection)!=null&&e.saveData)return;this.preloadScheduled=!0;const t=async()=>{if(!this.handLandmarker)try{const{loaderFile:i,wasmFile:s}=await this._resolveWasmFilenames();await xm.loadBundle({loaderFile:i,wasmFile:s})}catch{}};typeof requestIdleCallback=="function"?requestIdleCallback(()=>{t()},{timeout:2500}):setTimeout(t,1200)}async _createLandmarker(t){const{loaderFile:e,wasmFile:i}=await this._resolveWasmFilenames(),{loaderBytes:s,wasmBytes:r,modelBytes:o}=await xm.loadBundle({loaderFile:e,wasmFile:i,onProgress:t}),a=URL.createObjectURL(new Blob([s],{type:"text/javascript"})),l=URL.createObjectURL(new Blob([r],{type:"application/wasm"})),c={wasmLoaderPath:a,wasmBinaryPath:l},h=u=>({baseOptions:{modelAssetBuffer:o.slice(),delegate:u},runningMode:"VIDEO",numHands:1,minHandDetectionConfidence:.55,minHandPresenceConfidence:.55,minTrackingConfidence:.55});try{try{return await ln.createFromOptions(c,h("GPU"))}catch{return await ln.createFromOptions(c,h("CPU"))}}finally{URL.revokeObjectURL(a),URL.revokeObjectURL(l)}}_friendlyError(t){const e=(t==null?void 0:t.name)||"";return e==="NotAllowedError"||e==="PermissionDeniedError"?"未获得摄像头权限，请在浏览器地址栏允许访问后重试。":e==="NotFoundError"||e==="DevicesNotFoundError"?"未检测到可用摄像头设备，仍可直接使用鼠标/触控交互。":e==="NotReadableError"?"摄像头正被其他程序占用，请关闭占用后重试。":(t==null?void 0:t.message)||"无法启动手势识别，请检查网络或浏览器权限。"}_emitLabel(t,e){t===this.lastLabelText&&e===this.lastLabelDetected||(this.lastLabelText=t,this.lastLabelDetected=e,this.onGestureLabel(t,e))}_loop(){var s;if(!this.enabled)return;this.rafId=requestAnimationFrame(()=>this._loop());const t=performance.now(),e=this.handState.detected,i=this.lastFrameTs?Math.min((t-this.lastFrameTs)/1e3,.08):.016;if(this.lastFrameTs=t,this.video.readyState>=2&&this.handLandmarker&&this.video.currentTime!==this.lastVideoTime&&t-this.lastDetectTs>=this.adaptiveInterval){this.lastDetectTs=t,this.lastVideoTime=this.video.currentTime;try{const r=performance.now(),o=this.handLandmarker.detectForVideo(this.video,t),a=performance.now()-r,l=this.mobile?70:40;this.adaptiveInterval=Math.min(180,Math.max(l,a*2.2));const c=((s=o==null?void 0:o.landmarks)==null?void 0:s[0])||null;this._processLandmarks(c,t),this.previewVisible&&this._drawSkeleton(c)}catch(r){console.warn("Hand detection error:",r)}}(this.handState.detected||e)&&this.onFrame(this.handState,i)}_processLandmarks(t,e){var P,M;if(!t){this.handState.detected=!1,this.handState.pinching=!1,this.handState.aimFrozen=!1,this.handState.zoomFactor=null,this.smoothedPalmSpan=null,this.pendingMode=null,this.fireworksGesture=null,this.isPinching=!1,this.pinchReleaseSince=0,this._emitLabel("未检测到手掌",!1);return}const i=(.5-t[9].x)*2,s=(t[9].y-.5)*2,r=this.handState.detected;r?(this.handState.x+=(i-this.handState.x)*.82,this.handState.y+=(s-this.handState.y)*.82):(this.handState.x=i,this.handState.y=s),this.handState.detected=!0;const o=t[0],a=Math.max(.05,Math.hypot(t[9].x-o.x,t[9].y-o.y)),l=[8,12,16,20];let c=0,h=0;for(const[y,C]of l.entries()){const I=Math.hypot(t[C].x-o.x,t[C].y-o.y);c+=I;const F=t[C-2],z=Math.hypot(F.x-o.x,F.y-o.y);I-z>a*.2&&(h|=1<<y)}const u=c/(4*a),d=Math.hypot(t[4].x-t[8].x,t[4].y-t[8].y)/a,f=h===7?3:h===3?2:h===1?1:0,g=this._trackFireworksGesture(d>=.36&&!this.isPinching?f:0,e),_=(t[4].x+t[8].x)*.5,m=(t[4].y+t[8].y)*.5,p=Math.max(0,Math.min(1,(1-_-.1)/.8)),S=Math.max(0,Math.min(1,(m-.1)/.8));(!r||d>=.44)&&(this.handState.pointerX=p,this.handState.pointerY=S),this.handState.ndcX=this.handState.pointerX*2-1,this.handState.ndcY=1-this.handState.pointerY*2;const x=(P=this.video)!=null&&P.videoWidth&&((M=this.video)!=null&&M.videoHeight)?this.video.videoWidth/this.video.videoHeight:4/3,v=Math.hypot((t[9].x-o.x)*x,t[9].y-o.y),R=Math.hypot((t[5].x-t[17].x)*x,t[5].y-t[17].y),b=Math.max(v,R*1.15);this.smoothedPalmSpan===null?this.smoothedPalmSpan=b:Math.abs(b-this.smoothedPalmSpan)>.008&&(this.smoothedPalmSpan+=(b-this.smoothedPalmSpan)*.22),this.handState.zoomFactor=Math.max(0,Math.min(1,(this.smoothedPalmSpan-.12)/(.4-.12)));let w="移手旋转 · 远近缩放";if(d<.36){this.pinchReleaseSince=0;const y=!this.isPinching;this.isPinching=!0;const C=this.handState.ndcX,I=this.handState.ndcY;this.hasPhotos()?(w="捏合 · 聚焦照片",y&&this.onPinchGrab(C,I)):(w="捏合 · 撒落星光",e-this.lastPinchBurstTs>650&&(this.lastPinchBurstTs=e,this.onPinchSpark(C,I))),this.pendingMode=null}else this.isPinching&&(d>.56?this.pinchReleaseSince?e-this.pinchReleaseSince>=180&&(this.isPinching=!1,this.pinchReleaseSince=0,this.onPinchRelease()):this.pinchReleaseSince=e:this.pinchReleaseSince=0),this.isPinching?this.pendingMode=null:g||f===3?(w=g||"稳住三指 · 准备烟花",this.pendingMode=null):u>1.72?(w="张掌 · 星愿星海",this._debounceMode("SCATTER",e)):u<1.18?(w="握拳 · 聚成蛋糕",this._debounceMode("TREE",e)):this.pendingMode=null;this.handState.pinching=this.isPinching,this.handState.aimFrozen=d<.44||this.isPinching,this._emitLabel(w,!0)}_trackFireworksGesture(t,e){const i=this.fireworksGesture??(this.fireworksGesture={candidate:0,since:0,pose:0,step:0,deadline:0});if(e>i.deadline&&(i.step=0),t!==i.candidate)i.candidate=t,i.since=e;else if(t!==i.pose&&e-i.since>=QE&&(i.pose=t,t===Ka[i.step]?i.step++:i.step=t===Ka[0]?1:0,i.deadline=e+tw,i.step===Ka.length))return i.step=0,this.onFireworksGesture(),"3 · 2 · 1 · 烟花秀";return i.step?`烟花手势 · 请比 ${Ka[i.step]}`:""}_debounceMode(t,e){if(this.pendingMode!==t){this.pendingMode=t,this.pendingSince=e;return}e-this.pendingSince>=220&&(this.onModeCommand(t),this.pendingSince=e+900)}_drawSkeleton(t){const e=this.previewCanvas,i=this.previewCtx;if(!(!e||!i)){if(!t){this.hadSkeleton&&(i.clearRect(0,0,e.width,e.height),this.hadSkeleton=!1);return}i.clearRect(0,0,e.width,e.height),i.strokeStyle="rgba(249, 221, 160, 0.88)",i.lineWidth=1.6,i.beginPath();for(const[s,r]of ew){const o=(1-t[s].x)*e.width,a=t[s].y*e.height,l=(1-t[r].x)*e.width,c=t[r].y*e.height;i.moveTo(o,a),i.lineTo(l,c)}i.stroke();for(let s=0;s<t.length;s++){const r=(1-t[s].x)*e.width,o=t[s].y*e.height;i.fillStyle=s===4||s===8?"#ff9ee2":"#fff6dc",i.beginPath(),i.arc(r,o,s===4||s===8?3:2,0,Math.PI*2),i.fill()}this.hadSkeleton=!0}}stop(){if(this.enabled=!1,this.fireworksGesture=null,cancelAnimationFrame(this.rafId),this.handState.detected=!1,this.handState.pinching=!1,this.handState.aimFrozen=!1,this.handState.zoomFactor=null,this.smoothedPalmSpan=null,this.isPinching=!1,this.pinchReleaseSince=0,this.hadSkeleton=!1,this.lastLabelText="",this.lastLabelDetected=null,this.adaptiveInterval=this.mobile?70:40,this.stream){for(const t of this.stream.getTracks())t.stop();this.stream=null}this.video&&(this.video.srcObject=null),this.previewCanvas&&this.previewCtx&&this.previewCtx.clearRect(0,0,this.previewCanvas.width,this.previewCanvas.height),this.onFrame(this.handState,0),this.onStateChange({active:!1,loading:!1,message:"摄像头已关闭"})}dispose(){var t,e;this.stop(),(e=(t=this.handLandmarker)==null?void 0:t.close)==null||e.call(t),this.handLandmarker=null}}const iw="GalaxyTreePhotosDB",fi="photos",sw=1;function Od(n,{maxSide:t=1536,quality:e=.92,maxBytes:i=1/0}={}){return new Promise((s,r)=>{const o=new FileReader;o.onerror=()=>r(new Error("读取图片文件失败")),o.onload=()=>{const a=new Image;a.onerror=()=>r(new Error("图片解码失败")),a.onload=()=>{const l=Math.min(1,t/Math.max(a.width,a.height,1));let c=Math.max(1,Math.round(a.width*l)),h=Math.max(1,Math.round(a.height*l));const u=document.createElement("canvas"),d=u.getContext("2d",{colorSpace:"srgb"})||u.getContext("2d");if(!d){r(new Error("无法创建图片画布"));return}for(;;){u.width=c,u.height=h,d.imageSmoothingEnabled=!0,d.imageSmoothingQuality="high",d.fillStyle="#09070c",d.fillRect(0,0,c,h),d.drawImage(a,0,0,c,h);const f=u.toDataURL("image/jpeg",e),g=f.endsWith("==")?2:f.endsWith("=")?1:0,_=(f.length-23)*3/4-g;if(f.startsWith("data:image/jpeg;base64,")&&_<=i){s({dataUrl:f,width:c,height:h});return}if(Math.max(c,h)<=64){r(new Error("无法将照片压缩到分享大小"));return}c=Math.max(1,Math.floor(c*.8)),h=Math.max(1,Math.floor(h*.8))}},a.src=o.result},o.readAsDataURL(n)})}class rw{constructor(){this.db=null,this.memory=[]}async init(){if("indexedDB"in window)try{this.db=await new Promise((t,e)=>{const i=indexedDB.open(iw,sw);i.onupgradeneeded=s=>{const r=s.target.result;r.objectStoreNames.contains(fi)||r.createObjectStore(fi,{keyPath:"id"})},i.onsuccess=()=>t(i.result),i.onerror=()=>e(i.error)})}catch(t){console.warn("IndexedDB unavailable, using in-memory store:",t),this.db=null}}async getAll(){return this.db?new Promise(t=>{try{const i=this.db.transaction(fi,"readonly").objectStore(fi).getAll();i.onsuccess=()=>t(i.result||[]),i.onerror=()=>t([...this.memory])}catch{t([...this.memory])}}):[...this.memory]}async add(t){if(this.memory.push(t),!!this.db)return new Promise(e=>{try{const i=this.db.transaction(fi,"readwrite");i.objectStore(fi).put(t),i.oncomplete=()=>e(),i.onerror=()=>e()}catch{e()}})}async remove(t){if(this.memory=this.memory.filter(e=>e.id!==t),!!this.db)return new Promise(e=>{try{const i=this.db.transaction(fi,"readwrite");i.objectStore(fi).delete(t),i.oncomplete=()=>e(),i.onerror=()=>e()}catch{e()}})}async clear(){if(this.memory=[],!!this.db)return new Promise(t=>{try{const e=this.db.transaction(fi,"readwrite");e.objectStore(fi).clear(),e.oncomplete=()=>t(),e.onerror=()=>t()}catch{t()}})}}const ow="https://rvrwokcjwldzauyaemrf.supabase.co",aw="sb_publishable_nXitMOjAlB8ocGUIebIB-w_QRGGpi4K",en=25,t_="galaxy_tree_share_identity",zd=/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i,e_=/^[a-f0-9]{64}$/,n_=n=>Array.from(n,t=>t.toString(16).padStart(2,"0")).join(""),Sm=()=>n_(crypto.getRandomValues(new Uint8Array(32))),Mm=async n=>n_(new Uint8Array(await crypto.subtle.digest("SHA-256",n)));function i_(n,t){try{return JSON.parse(n.getItem(t))}catch{return null}}function bm(n,t,e){try{n.setItem(t,JSON.stringify(e))}catch{throw new Error("浏览器无法保存分享凭证，请允许使用本地存储后重试")}}function s_(n=localStorage){const t=i_(n,t_);return zd.test(t==null?void 0:t.browserId)&&e_.test(t==null?void 0:t.browserKey)?t:null}async function xl(n){const t=new AbortController,e=setTimeout(()=>t.abort(),45e3);try{const i=await fetch(ow+"/functions/v1/tree-share",{method:"POST",headers:{"Content-Type":"application/json",apikey:aw},body:JSON.stringify({protocolVersion:1,...n}),signal:t.signal}),s=await i.json().catch(()=>({}));if(!i.ok)throw new Error(s.error||"分享服务暂时不可用，请稍后重试");return s}catch(i){throw t.signal.aborted?new Error("分享请求超时，请重试"):i instanceof TypeError?new Error("无法连接分享服务，请检查网络后重试"):i}finally{clearTimeout(e)}}function $l(n,t=location.href){const e=new URL(t);return e.search="",e.hash="",n&&e.searchParams.set("s",n),e.href}async function lw(n,{request:t=xl}={}){if(!zd.test(n))throw new Error("分享链接无效，请扫描完整的二维码");const{snapshot:e}=await t({action:"read",shareId:n});if(!Array.isArray(e==null?void 0:e.photos)||e.photos.some(i=>!i.url))throw new Error("这份分享的照片暂时无法读取");return e}async function cw(n){const t=await(await fetch(n)).blob(),{dataUrl:e}=await Od(t,{maxSide:900,quality:.7,maxBytes:300*1024});return e}async function r_({greeting:n,blessing:t,themeId:e,letter:i=null,photos:s=[]},{storage:r=localStorage,compress:o=cw,request:a=xl,onProgress:l=()=>{}}={}){if(!Array.isArray(s)||s.length>en)throw new Error(`最多选择 ${en} 张照片`);const c=i&&typeof i=="object"?i:null,h=c?String(c.body||"").replace(/\r\n/g,`
`).trim().slice(0,2e3):"",u=h?{to:String(c.to||"").slice(0,40),body:h,sender:String(c.sender||"").slice(0,16)}:null,d={greeting:n,blessing:t,themeId:e,...u?{letter:u}:{},photos:[],files:[]},f=new Map;for(const[x,v]of s.entries()){l("正在整理照片 "+(x+1)+" / "+s.length+"…");const R=await o(v),b=Uint8Array.from(atob(R.split(",")[1]),M=>M.charCodeAt(0)),w=await Mm(b);let P=f.get(w);if(!P){const M={fileId:"photo-"+(f.size+1),bytes:b.length,sha256:w};P={file:M,dataUrl:R},f.set(w,P),d.files.push(M)}d.photos.push({fileId:P.file.fileId})}let g=s_(r);g||(g={browserId:crypto.randomUUID(),browserKey:Sm()},bm(r,t_,g));const _=await Mm(new TextEncoder().encode(JSON.stringify(d))),m="galaxy_tree_share_pending:"+g.browserId+":"+_;let p=i_(r,m);(!zd.test(p==null?void 0:p.shareId)||!e_.test(p==null?void 0:p.managementKey))&&(p={shareId:crypto.randomUUID(),managementKey:Sm()},bm(r,m,p));const S={...g,...p};try{l("正在检查云端空间…");const{uploadedIds:x}=await a({action:"begin",...S,manifest:d}),v=new Set(x);for(const{file:b,dataUrl:w}of f.values())v.has(b.fileId)||(l("正在上传照片 "+(v.size+1)+" / "+f.size+"…"),await a({action:"upload",...S,fileId:b.fileId,dataUrl:w}),v.add(b.fileId));l("正在发布生日蛋糕…");const{shareId:R}=await a({action:"finish",...S});return r.removeItem(m),R}catch(x){throw["上传会话已关闭","此分享链接已失效，请重新分享"].includes(x.message)&&r.removeItem(m),x}}function hw(n){return n&&n.__esModule&&Object.prototype.hasOwnProperty.call(n,"default")?n.default:n}var Mr={},Vc,Em;function uw(){return Em||(Em=1,Vc=function(){return typeof Promise=="function"&&Promise.prototype&&Promise.prototype.then}),Vc}var Hc={},ls={},wm;function er(){if(wm)return ls;wm=1;let n;const t=[0,26,44,70,100,134,172,196,242,292,346,404,466,532,581,655,733,815,901,991,1085,1156,1258,1364,1474,1588,1706,1828,1921,2051,2185,2323,2465,2611,2761,2876,3034,3196,3362,3532,3706];return ls.getSymbolSize=function(i){if(!i)throw new Error('"version" cannot be null or undefined');if(i<1||i>40)throw new Error('"version" should be in range from 1 to 40');return i*4+17},ls.getSymbolTotalCodewords=function(i){return t[i]},ls.getBCHDigit=function(e){let i=0;for(;e!==0;)i++,e>>>=1;return i},ls.setToSJISFunction=function(i){if(typeof i!="function")throw new Error('"toSJISFunc" is not a valid function.');n=i},ls.isKanjiModeEnabled=function(){return typeof n<"u"},ls.toSJIS=function(i){return n(i)},ls}var Wc={},Tm;function Gd(){return Tm||(Tm=1,(function(n){n.L={bit:1},n.M={bit:0},n.Q={bit:3},n.H={bit:2};function t(e){if(typeof e!="string")throw new Error("Param is not a string");switch(e.toLowerCase()){case"l":case"low":return n.L;case"m":case"medium":return n.M;case"q":case"quartile":return n.Q;case"h":case"high":return n.H;default:throw new Error("Unknown EC Level: "+e)}}n.isValid=function(i){return i&&typeof i.bit<"u"&&i.bit>=0&&i.bit<4},n.from=function(i,s){if(n.isValid(i))return i;try{return t(i)}catch{return s}}})(Wc)),Wc}var Xc,Am;function dw(){if(Am)return Xc;Am=1;function n(){this.buffer=[],this.length=0}return n.prototype={get:function(t){const e=Math.floor(t/8);return(this.buffer[e]>>>7-t%8&1)===1},put:function(t,e){for(let i=0;i<e;i++)this.putBit((t>>>e-i-1&1)===1)},getLengthInBits:function(){return this.length},putBit:function(t){const e=Math.floor(this.length/8);this.buffer.length<=e&&this.buffer.push(0),t&&(this.buffer[e]|=128>>>this.length%8),this.length++}},Xc=n,Xc}var qc,Cm;function fw(){if(Cm)return qc;Cm=1;function n(t){if(!t||t<1)throw new Error("BitMatrix size must be defined and greater than 0");this.size=t,this.data=new Uint8Array(t*t),this.reservedBit=new Uint8Array(t*t)}return n.prototype.set=function(t,e,i,s){const r=t*this.size+e;this.data[r]=i,s&&(this.reservedBit[r]=!0)},n.prototype.get=function(t,e){return this.data[t*this.size+e]},n.prototype.xor=function(t,e,i){this.data[t*this.size+e]^=i},n.prototype.isReserved=function(t,e){return this.reservedBit[t*this.size+e]},qc=n,qc}var Yc={},Pm;function pw(){return Pm||(Pm=1,(function(n){const t=er().getSymbolSize;n.getRowColCoords=function(i){if(i===1)return[];const s=Math.floor(i/7)+2,r=t(i),o=r===145?26:Math.ceil((r-13)/(2*s-2))*2,a=[r-7];for(let l=1;l<s-1;l++)a[l]=a[l-1]-o;return a.push(6),a.reverse()},n.getPositions=function(i){const s=[],r=n.getRowColCoords(i),o=r.length;for(let a=0;a<o;a++)for(let l=0;l<o;l++)a===0&&l===0||a===0&&l===o-1||a===o-1&&l===0||s.push([r[a],r[l]]);return s}})(Yc)),Yc}var jc={},Rm;function mw(){if(Rm)return jc;Rm=1;const n=er().getSymbolSize,t=7;return jc.getPositions=function(i){const s=n(i);return[[0,0],[s-t,0],[0,s-t]]},jc}var $c={},Lm;function gw(){return Lm||(Lm=1,(function(n){n.Patterns={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7};const t={N1:3,N2:3,N3:40,N4:10};n.isValid=function(s){return s!=null&&s!==""&&!isNaN(s)&&s>=0&&s<=7},n.from=function(s){return n.isValid(s)?parseInt(s,10):void 0},n.getPenaltyN1=function(s){const r=s.size;let o=0,a=0,l=0,c=null,h=null;for(let u=0;u<r;u++){a=l=0,c=h=null;for(let d=0;d<r;d++){let f=s.get(u,d);f===c?a++:(a>=5&&(o+=t.N1+(a-5)),c=f,a=1),f=s.get(d,u),f===h?l++:(l>=5&&(o+=t.N1+(l-5)),h=f,l=1)}a>=5&&(o+=t.N1+(a-5)),l>=5&&(o+=t.N1+(l-5))}return o},n.getPenaltyN2=function(s){const r=s.size;let o=0;for(let a=0;a<r-1;a++)for(let l=0;l<r-1;l++){const c=s.get(a,l)+s.get(a,l+1)+s.get(a+1,l)+s.get(a+1,l+1);(c===4||c===0)&&o++}return o*t.N2},n.getPenaltyN3=function(s){const r=s.size;let o=0,a=0,l=0;for(let c=0;c<r;c++){a=l=0;for(let h=0;h<r;h++)a=a<<1&2047|s.get(c,h),h>=10&&(a===1488||a===93)&&o++,l=l<<1&2047|s.get(h,c),h>=10&&(l===1488||l===93)&&o++}return o*t.N3},n.getPenaltyN4=function(s){let r=0;const o=s.data.length;for(let l=0;l<o;l++)r+=s.data[l];return Math.abs(Math.ceil(r*100/o/5)-10)*t.N4};function e(i,s,r){switch(i){case n.Patterns.PATTERN000:return(s+r)%2===0;case n.Patterns.PATTERN001:return s%2===0;case n.Patterns.PATTERN010:return r%3===0;case n.Patterns.PATTERN011:return(s+r)%3===0;case n.Patterns.PATTERN100:return(Math.floor(s/2)+Math.floor(r/3))%2===0;case n.Patterns.PATTERN101:return s*r%2+s*r%3===0;case n.Patterns.PATTERN110:return(s*r%2+s*r%3)%2===0;case n.Patterns.PATTERN111:return(s*r%3+(s+r)%2)%2===0;default:throw new Error("bad maskPattern:"+i)}}n.applyMask=function(s,r){const o=r.size;for(let a=0;a<o;a++)for(let l=0;l<o;l++)r.isReserved(l,a)||r.xor(l,a,e(s,l,a))},n.getBestMask=function(s,r){const o=Object.keys(n.Patterns).length;let a=0,l=1/0;for(let c=0;c<o;c++){r(c),n.applyMask(c,s);const h=n.getPenaltyN1(s)+n.getPenaltyN2(s)+n.getPenaltyN3(s)+n.getPenaltyN4(s);n.applyMask(c,s),h<l&&(l=h,a=c)}return a}})($c)),$c}var Za={},Im;function o_(){if(Im)return Za;Im=1;const n=Gd(),t=[1,1,1,1,1,1,1,1,1,1,2,2,1,2,2,4,1,2,4,4,2,4,4,4,2,4,6,5,2,4,6,6,2,5,8,8,4,5,8,8,4,5,8,11,4,8,10,11,4,9,12,16,4,9,16,16,6,10,12,18,6,10,17,16,6,11,16,19,6,13,18,21,7,14,21,25,8,16,20,25,8,17,23,25,9,17,23,34,9,18,25,30,10,20,27,32,12,21,29,35,12,23,34,37,12,25,34,40,13,26,35,42,14,28,38,45,15,29,40,48,16,31,43,51,17,33,45,54,18,35,48,57,19,37,51,60,19,38,53,63,20,40,56,66,21,43,59,70,22,45,62,74,24,47,65,77,25,49,68,81],e=[7,10,13,17,10,16,22,28,15,26,36,44,20,36,52,64,26,48,72,88,36,64,96,112,40,72,108,130,48,88,132,156,60,110,160,192,72,130,192,224,80,150,224,264,96,176,260,308,104,198,288,352,120,216,320,384,132,240,360,432,144,280,408,480,168,308,448,532,180,338,504,588,196,364,546,650,224,416,600,700,224,442,644,750,252,476,690,816,270,504,750,900,300,560,810,960,312,588,870,1050,336,644,952,1110,360,700,1020,1200,390,728,1050,1260,420,784,1140,1350,450,812,1200,1440,480,868,1290,1530,510,924,1350,1620,540,980,1440,1710,570,1036,1530,1800,570,1064,1590,1890,600,1120,1680,1980,630,1204,1770,2100,660,1260,1860,2220,720,1316,1950,2310,750,1372,2040,2430];return Za.getBlocksCount=function(s,r){switch(r){case n.L:return t[(s-1)*4+0];case n.M:return t[(s-1)*4+1];case n.Q:return t[(s-1)*4+2];case n.H:return t[(s-1)*4+3];default:return}},Za.getTotalCodewordsCount=function(s,r){switch(r){case n.L:return e[(s-1)*4+0];case n.M:return e[(s-1)*4+1];case n.Q:return e[(s-1)*4+2];case n.H:return e[(s-1)*4+3];default:return}},Za}var Kc={},Lo={},Dm;function _w(){if(Dm)return Lo;Dm=1;const n=new Uint8Array(512),t=new Uint8Array(256);return(function(){let i=1;for(let s=0;s<255;s++)n[s]=i,t[i]=s,i<<=1,i&256&&(i^=285);for(let s=255;s<512;s++)n[s]=n[s-255]})(),Lo.log=function(i){if(i<1)throw new Error("log("+i+")");return t[i]},Lo.exp=function(i){return n[i]},Lo.mul=function(i,s){return i===0||s===0?0:n[t[i]+t[s]]},Lo}var Fm;function vw(){return Fm||(Fm=1,(function(n){const t=_w();n.mul=function(i,s){const r=new Uint8Array(i.length+s.length-1);for(let o=0;o<i.length;o++)for(let a=0;a<s.length;a++)r[o+a]^=t.mul(i[o],s[a]);return r},n.mod=function(i,s){let r=new Uint8Array(i);for(;r.length-s.length>=0;){const o=r[0];for(let l=0;l<s.length;l++)r[l]^=t.mul(s[l],o);let a=0;for(;a<r.length&&r[a]===0;)a++;r=r.slice(a)}return r},n.generateECPolynomial=function(i){let s=new Uint8Array([1]);for(let r=0;r<i;r++)s=n.mul(s,new Uint8Array([1,t.exp(r)]));return s}})(Kc)),Kc}var Zc,Um;function yw(){if(Um)return Zc;Um=1;const n=vw();function t(e){this.genPoly=void 0,this.degree=e,this.degree&&this.initialize(this.degree)}return t.prototype.initialize=function(i){this.degree=i,this.genPoly=n.generateECPolynomial(this.degree)},t.prototype.encode=function(i){if(!this.genPoly)throw new Error("Encoder not initialized");const s=new Uint8Array(i.length+this.degree);s.set(i);const r=n.mod(s,this.genPoly),o=this.degree-r.length;if(o>0){const a=new Uint8Array(this.degree);return a.set(r,o),a}return r},Zc=t,Zc}var Jc={},Qc={},th={},km;function a_(){return km||(km=1,th.isValid=function(t){return!isNaN(t)&&t>=1&&t<=40}),th}var pi={},Nm;function l_(){if(Nm)return pi;Nm=1;const n="[0-9]+",t="[A-Z $%*+\\-./:]+";let e="(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";e=e.replace(/u/g,"\\u");const i="(?:(?![A-Z0-9 $%*+\\-./:]|"+e+`)(?:.|[\r
]))+`;pi.KANJI=new RegExp(e,"g"),pi.BYTE_KANJI=new RegExp("[^A-Z0-9 $%*+\\-./:]+","g"),pi.BYTE=new RegExp(i,"g"),pi.NUMERIC=new RegExp(n,"g"),pi.ALPHANUMERIC=new RegExp(t,"g");const s=new RegExp("^"+e+"$"),r=new RegExp("^"+n+"$"),o=new RegExp("^[A-Z0-9 $%*+\\-./:]+$");return pi.testKanji=function(l){return s.test(l)},pi.testNumeric=function(l){return r.test(l)},pi.testAlphanumeric=function(l){return o.test(l)},pi}var Bm;function nr(){return Bm||(Bm=1,(function(n){const t=a_(),e=l_();n.NUMERIC={id:"Numeric",bit:1,ccBits:[10,12,14]},n.ALPHANUMERIC={id:"Alphanumeric",bit:2,ccBits:[9,11,13]},n.BYTE={id:"Byte",bit:4,ccBits:[8,16,16]},n.KANJI={id:"Kanji",bit:8,ccBits:[8,10,12]},n.MIXED={bit:-1},n.getCharCountIndicator=function(r,o){if(!r.ccBits)throw new Error("Invalid mode: "+r);if(!t.isValid(o))throw new Error("Invalid version: "+o);return o>=1&&o<10?r.ccBits[0]:o<27?r.ccBits[1]:r.ccBits[2]},n.getBestModeForData=function(r){return e.testNumeric(r)?n.NUMERIC:e.testAlphanumeric(r)?n.ALPHANUMERIC:e.testKanji(r)?n.KANJI:n.BYTE},n.toString=function(r){if(r&&r.id)return r.id;throw new Error("Invalid mode")},n.isValid=function(r){return r&&r.bit&&r.ccBits};function i(s){if(typeof s!="string")throw new Error("Param is not a string");switch(s.toLowerCase()){case"numeric":return n.NUMERIC;case"alphanumeric":return n.ALPHANUMERIC;case"kanji":return n.KANJI;case"byte":return n.BYTE;default:throw new Error("Unknown mode: "+s)}}n.from=function(r,o){if(n.isValid(r))return r;try{return i(r)}catch{return o}}})(Qc)),Qc}var Om;function xw(){return Om||(Om=1,(function(n){const t=er(),e=o_(),i=Gd(),s=nr(),r=a_(),o=7973,a=t.getBCHDigit(o);function l(d,f,g){for(let _=1;_<=40;_++)if(f<=n.getCapacity(_,g,d))return _}function c(d,f){return s.getCharCountIndicator(d,f)+4}function h(d,f){let g=0;return d.forEach(function(_){const m=c(_.mode,f);g+=m+_.getBitsLength()}),g}function u(d,f){for(let g=1;g<=40;g++)if(h(d,g)<=n.getCapacity(g,f,s.MIXED))return g}n.from=function(f,g){return r.isValid(f)?parseInt(f,10):g},n.getCapacity=function(f,g,_){if(!r.isValid(f))throw new Error("Invalid QR Code version");typeof _>"u"&&(_=s.BYTE);const m=t.getSymbolTotalCodewords(f),p=e.getTotalCodewordsCount(f,g),S=(m-p)*8;if(_===s.MIXED)return S;const x=S-c(_,f);switch(_){case s.NUMERIC:return Math.floor(x/10*3);case s.ALPHANUMERIC:return Math.floor(x/11*2);case s.KANJI:return Math.floor(x/13);case s.BYTE:default:return Math.floor(x/8)}},n.getBestVersionForData=function(f,g){let _;const m=i.from(g,i.M);if(Array.isArray(f)){if(f.length>1)return u(f,m);if(f.length===0)return 1;_=f[0]}else _=f;return l(_.mode,_.getLength(),m)},n.getEncodedBits=function(f){if(!r.isValid(f)||f<7)throw new Error("Invalid QR Code version");let g=f<<12;for(;t.getBCHDigit(g)-a>=0;)g^=o<<t.getBCHDigit(g)-a;return f<<12|g}})(Jc)),Jc}var eh={},zm;function Sw(){if(zm)return eh;zm=1;const n=er(),t=1335,e=21522,i=n.getBCHDigit(t);return eh.getEncodedBits=function(r,o){const a=r.bit<<3|o;let l=a<<10;for(;n.getBCHDigit(l)-i>=0;)l^=t<<n.getBCHDigit(l)-i;return(a<<10|l)^e},eh}var nh={},ih,Gm;function Mw(){if(Gm)return ih;Gm=1;const n=nr();function t(e){this.mode=n.NUMERIC,this.data=e.toString()}return t.getBitsLength=function(i){return 10*Math.floor(i/3)+(i%3?i%3*3+1:0)},t.prototype.getLength=function(){return this.data.length},t.prototype.getBitsLength=function(){return t.getBitsLength(this.data.length)},t.prototype.write=function(i){let s,r,o;for(s=0;s+3<=this.data.length;s+=3)r=this.data.substr(s,3),o=parseInt(r,10),i.put(o,10);const a=this.data.length-s;a>0&&(r=this.data.substr(s),o=parseInt(r,10),i.put(o,a*3+1))},ih=t,ih}var sh,Vm;function bw(){if(Vm)return sh;Vm=1;const n=nr(),t=["0","1","2","3","4","5","6","7","8","9","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"," ","$","%","*","+","-",".","/",":"];function e(i){this.mode=n.ALPHANUMERIC,this.data=i}return e.getBitsLength=function(s){return 11*Math.floor(s/2)+6*(s%2)},e.prototype.getLength=function(){return this.data.length},e.prototype.getBitsLength=function(){return e.getBitsLength(this.data.length)},e.prototype.write=function(s){let r;for(r=0;r+2<=this.data.length;r+=2){let o=t.indexOf(this.data[r])*45;o+=t.indexOf(this.data[r+1]),s.put(o,11)}this.data.length%2&&s.put(t.indexOf(this.data[r]),6)},sh=e,sh}var rh,Hm;function Ew(){if(Hm)return rh;Hm=1;const n=nr();function t(e){this.mode=n.BYTE,typeof e=="string"?this.data=new TextEncoder().encode(e):this.data=new Uint8Array(e)}return t.getBitsLength=function(i){return i*8},t.prototype.getLength=function(){return this.data.length},t.prototype.getBitsLength=function(){return t.getBitsLength(this.data.length)},t.prototype.write=function(e){for(let i=0,s=this.data.length;i<s;i++)e.put(this.data[i],8)},rh=t,rh}var oh,Wm;function ww(){if(Wm)return oh;Wm=1;const n=nr(),t=er();function e(i){this.mode=n.KANJI,this.data=i}return e.getBitsLength=function(s){return s*13},e.prototype.getLength=function(){return this.data.length},e.prototype.getBitsLength=function(){return e.getBitsLength(this.data.length)},e.prototype.write=function(i){let s;for(s=0;s<this.data.length;s++){let r=t.toSJIS(this.data[s]);if(r>=33088&&r<=40956)r-=33088;else if(r>=57408&&r<=60351)r-=49472;else throw new Error("Invalid SJIS character: "+this.data[s]+`
Make sure your charset is UTF-8`);r=(r>>>8&255)*192+(r&255),i.put(r,13)}},oh=e,oh}var ah={exports:{}},Xm;function Tw(){return Xm||(Xm=1,(function(n){var t={single_source_shortest_paths:function(e,i,s){var r={},o={};o[i]=0;var a=t.PriorityQueue.make();a.push(i,0);for(var l,c,h,u,d,f,g,_,m;!a.empty();){l=a.pop(),c=l.value,u=l.cost,d=e[c]||{};for(h in d)d.hasOwnProperty(h)&&(f=d[h],g=u+f,_=o[h],m=typeof o[h]>"u",(m||_>g)&&(o[h]=g,a.push(h,g),r[h]=c))}if(typeof s<"u"&&typeof o[s]>"u"){var p=["Could not find a path from ",i," to ",s,"."].join("");throw new Error(p)}return r},extract_shortest_path_from_predecessor_list:function(e,i){for(var s=[],r=i;r;)s.push(r),e[r],r=e[r];return s.reverse(),s},find_path:function(e,i,s){var r=t.single_source_shortest_paths(e,i,s);return t.extract_shortest_path_from_predecessor_list(r,s)},PriorityQueue:{make:function(e){var i=t.PriorityQueue,s={},r;e=e||{};for(r in i)i.hasOwnProperty(r)&&(s[r]=i[r]);return s.queue=[],s.sorter=e.sorter||i.default_sorter,s},default_sorter:function(e,i){return e.cost-i.cost},push:function(e,i){var s={value:e,cost:i};this.queue.push(s),this.queue.sort(this.sorter)},pop:function(){return this.queue.shift()},empty:function(){return this.queue.length===0}}};n.exports=t})(ah)),ah.exports}var qm;function Aw(){return qm||(qm=1,(function(n){const t=nr(),e=Mw(),i=bw(),s=Ew(),r=ww(),o=l_(),a=er(),l=Tw();function c(p){return unescape(encodeURIComponent(p)).length}function h(p,S,x){const v=[];let R;for(;(R=p.exec(x))!==null;)v.push({data:R[0],index:R.index,mode:S,length:R[0].length});return v}function u(p){const S=h(o.NUMERIC,t.NUMERIC,p),x=h(o.ALPHANUMERIC,t.ALPHANUMERIC,p);let v,R;return a.isKanjiModeEnabled()?(v=h(o.BYTE,t.BYTE,p),R=h(o.KANJI,t.KANJI,p)):(v=h(o.BYTE_KANJI,t.BYTE,p),R=[]),S.concat(x,v,R).sort(function(w,P){return w.index-P.index}).map(function(w){return{data:w.data,mode:w.mode,length:w.length}})}function d(p,S){switch(S){case t.NUMERIC:return e.getBitsLength(p);case t.ALPHANUMERIC:return i.getBitsLength(p);case t.KANJI:return r.getBitsLength(p);case t.BYTE:return s.getBitsLength(p)}}function f(p){return p.reduce(function(S,x){const v=S.length-1>=0?S[S.length-1]:null;return v&&v.mode===x.mode?(S[S.length-1].data+=x.data,S):(S.push(x),S)},[])}function g(p){const S=[];for(let x=0;x<p.length;x++){const v=p[x];switch(v.mode){case t.NUMERIC:S.push([v,{data:v.data,mode:t.ALPHANUMERIC,length:v.length},{data:v.data,mode:t.BYTE,length:v.length}]);break;case t.ALPHANUMERIC:S.push([v,{data:v.data,mode:t.BYTE,length:v.length}]);break;case t.KANJI:S.push([v,{data:v.data,mode:t.BYTE,length:c(v.data)}]);break;case t.BYTE:S.push([{data:v.data,mode:t.BYTE,length:c(v.data)}])}}return S}function _(p,S){const x={},v={start:{}};let R=["start"];for(let b=0;b<p.length;b++){const w=p[b],P=[];for(let M=0;M<w.length;M++){const y=w[M],C=""+b+M;P.push(C),x[C]={node:y,lastCount:0},v[C]={};for(let I=0;I<R.length;I++){const F=R[I];x[F]&&x[F].node.mode===y.mode?(v[F][C]=d(x[F].lastCount+y.length,y.mode)-d(x[F].lastCount,y.mode),x[F].lastCount+=y.length):(x[F]&&(x[F].lastCount=y.length),v[F][C]=d(y.length,y.mode)+4+t.getCharCountIndicator(y.mode,S))}}R=P}for(let b=0;b<R.length;b++)v[R[b]].end=0;return{map:v,table:x}}function m(p,S){let x;const v=t.getBestModeForData(p);if(x=t.from(S,v),x!==t.BYTE&&x.bit<v.bit)throw new Error('"'+p+'" cannot be encoded with mode '+t.toString(x)+`.
 Suggested mode is: `+t.toString(v));switch(x===t.KANJI&&!a.isKanjiModeEnabled()&&(x=t.BYTE),x){case t.NUMERIC:return new e(p);case t.ALPHANUMERIC:return new i(p);case t.KANJI:return new r(p);case t.BYTE:return new s(p)}}n.fromArray=function(S){return S.reduce(function(x,v){return typeof v=="string"?x.push(m(v,null)):v.data&&x.push(m(v.data,v.mode)),x},[])},n.fromString=function(S,x){const v=u(S,a.isKanjiModeEnabled()),R=g(v),b=_(R,x),w=l.find_path(b.map,"start","end"),P=[];for(let M=1;M<w.length-1;M++)P.push(b.table[w[M]].node);return n.fromArray(f(P))},n.rawSplit=function(S){return n.fromArray(u(S,a.isKanjiModeEnabled()))}})(nh)),nh}var Ym;function Cw(){if(Ym)return Hc;Ym=1;const n=er(),t=Gd(),e=dw(),i=fw(),s=pw(),r=mw(),o=gw(),a=o_(),l=yw(),c=xw(),h=Sw(),u=nr(),d=Aw();function f(b,w){const P=b.size,M=r.getPositions(w);for(let y=0;y<M.length;y++){const C=M[y][0],I=M[y][1];for(let F=-1;F<=7;F++)if(!(C+F<=-1||P<=C+F))for(let z=-1;z<=7;z++)I+z<=-1||P<=I+z||(F>=0&&F<=6&&(z===0||z===6)||z>=0&&z<=6&&(F===0||F===6)||F>=2&&F<=4&&z>=2&&z<=4?b.set(C+F,I+z,!0,!0):b.set(C+F,I+z,!1,!0))}}function g(b){const w=b.size;for(let P=8;P<w-8;P++){const M=P%2===0;b.set(P,6,M,!0),b.set(6,P,M,!0)}}function _(b,w){const P=s.getPositions(w);for(let M=0;M<P.length;M++){const y=P[M][0],C=P[M][1];for(let I=-2;I<=2;I++)for(let F=-2;F<=2;F++)I===-2||I===2||F===-2||F===2||I===0&&F===0?b.set(y+I,C+F,!0,!0):b.set(y+I,C+F,!1,!0)}}function m(b,w){const P=b.size,M=c.getEncodedBits(w);let y,C,I;for(let F=0;F<18;F++)y=Math.floor(F/3),C=F%3+P-8-3,I=(M>>F&1)===1,b.set(y,C,I,!0),b.set(C,y,I,!0)}function p(b,w,P){const M=b.size,y=h.getEncodedBits(w,P);let C,I;for(C=0;C<15;C++)I=(y>>C&1)===1,C<6?b.set(C,8,I,!0):C<8?b.set(C+1,8,I,!0):b.set(M-15+C,8,I,!0),C<8?b.set(8,M-C-1,I,!0):C<9?b.set(8,15-C-1+1,I,!0):b.set(8,15-C-1,I,!0);b.set(M-8,8,1,!0)}function S(b,w){const P=b.size;let M=-1,y=P-1,C=7,I=0;for(let F=P-1;F>0;F-=2)for(F===6&&F--;;){for(let z=0;z<2;z++)if(!b.isReserved(y,F-z)){let j=!1;I<w.length&&(j=(w[I]>>>C&1)===1),b.set(y,F-z,j),C--,C===-1&&(I++,C=7)}if(y+=M,y<0||P<=y){y-=M,M=-M;break}}}function x(b,w,P){const M=new e;P.forEach(function(z){M.put(z.mode.bit,4),M.put(z.getLength(),u.getCharCountIndicator(z.mode,b)),z.write(M)});const y=n.getSymbolTotalCodewords(b),C=a.getTotalCodewordsCount(b,w),I=(y-C)*8;for(M.getLengthInBits()+4<=I&&M.put(0,4);M.getLengthInBits()%8!==0;)M.putBit(0);const F=(I-M.getLengthInBits())/8;for(let z=0;z<F;z++)M.put(z%2?17:236,8);return v(M,b,w)}function v(b,w,P){const M=n.getSymbolTotalCodewords(w),y=a.getTotalCodewordsCount(w,P),C=M-y,I=a.getBlocksCount(w,P),F=M%I,z=I-F,j=Math.floor(M/I),X=Math.floor(C/I),D=X+1,A=j-X,G=new l(A);let V=0;const Z=new Array(I),ot=new Array(I);let pt=0;const q=new Uint8Array(b.buffer);for(let wt=0;wt<I;wt++){const Ut=wt<z?X:D;Z[wt]=q.slice(V,V+Ut),ot[wt]=G.encode(Z[wt]),V+=Ut,pt=Math.max(pt,Ut)}const J=new Uint8Array(M);let it=0,et,ct;for(et=0;et<pt;et++)for(ct=0;ct<I;ct++)et<Z[ct].length&&(J[it++]=Z[ct][et]);for(et=0;et<A;et++)for(ct=0;ct<I;ct++)J[it++]=ot[ct][et];return J}function R(b,w,P,M){let y;if(Array.isArray(b))y=d.fromArray(b);else if(typeof b=="string"){let j=w;if(!j){const X=d.rawSplit(b);j=c.getBestVersionForData(X,P)}y=d.fromString(b,j||40)}else throw new Error("Invalid data");const C=c.getBestVersionForData(y,P);if(!C)throw new Error("The amount of data is too big to be stored in a QR Code");if(!w)w=C;else if(w<C)throw new Error(`
The chosen QR Code version cannot contain this amount of data.
Minimum version required to store current data is: `+C+`.
`);const I=x(w,P,y),F=n.getSymbolSize(w),z=new i(F);return f(z,w),g(z),_(z,w),p(z,P,0),w>=7&&m(z,w),S(z,I),isNaN(M)&&(M=o.getBestMask(z,p.bind(null,z,P))),o.applyMask(M,z),p(z,P,M),{modules:z,version:w,errorCorrectionLevel:P,maskPattern:M,segments:y}}return Hc.create=function(w,P){if(typeof w>"u"||w==="")throw new Error("No input text");let M=t.M,y,C;return typeof P<"u"&&(M=t.from(P.errorCorrectionLevel,t.M),y=c.from(P.version),C=o.from(P.maskPattern),P.toSJISFunc&&n.setToSJISFunction(P.toSJISFunc)),R(w,y,M,C)},Hc}var lh={},ch={},jm;function c_(){return jm||(jm=1,(function(n){function t(e){if(typeof e=="number"&&(e=e.toString()),typeof e!="string")throw new Error("Color should be defined as hex string");let i=e.slice().replace("#","").split("");if(i.length<3||i.length===5||i.length>8)throw new Error("Invalid hex color: "+e);(i.length===3||i.length===4)&&(i=Array.prototype.concat.apply([],i.map(function(r){return[r,r]}))),i.length===6&&i.push("F","F");const s=parseInt(i.join(""),16);return{r:s>>24&255,g:s>>16&255,b:s>>8&255,a:s&255,hex:"#"+i.slice(0,6).join("")}}n.getOptions=function(i){i||(i={}),i.color||(i.color={});const s=typeof i.margin>"u"||i.margin===null||i.margin<0?4:i.margin,r=i.width&&i.width>=21?i.width:void 0,o=i.scale||4;return{width:r,scale:r?4:o,margin:s,color:{dark:t(i.color.dark||"#000000ff"),light:t(i.color.light||"#ffffffff")},type:i.type,rendererOpts:i.rendererOpts||{}}},n.getScale=function(i,s){return s.width&&s.width>=i+s.margin*2?s.width/(i+s.margin*2):s.scale},n.getImageWidth=function(i,s){const r=n.getScale(i,s);return Math.floor((i+s.margin*2)*r)},n.qrToImageData=function(i,s,r){const o=s.modules.size,a=s.modules.data,l=n.getScale(o,r),c=Math.floor((o+r.margin*2)*l),h=r.margin*l,u=[r.color.light,r.color.dark];for(let d=0;d<c;d++)for(let f=0;f<c;f++){let g=(d*c+f)*4,_=r.color.light;if(d>=h&&f>=h&&d<c-h&&f<c-h){const m=Math.floor((d-h)/l),p=Math.floor((f-h)/l);_=u[a[m*o+p]?1:0]}i[g++]=_.r,i[g++]=_.g,i[g++]=_.b,i[g]=_.a}}})(ch)),ch}var $m;function Pw(){return $m||($m=1,(function(n){const t=c_();function e(s,r,o){s.clearRect(0,0,r.width,r.height),r.style||(r.style={}),r.height=o,r.width=o,r.style.height=o+"px",r.style.width=o+"px"}function i(){try{return document.createElement("canvas")}catch{throw new Error("You need to specify a canvas element")}}n.render=function(r,o,a){let l=a,c=o;typeof l>"u"&&(!o||!o.getContext)&&(l=o,o=void 0),o||(c=i()),l=t.getOptions(l);const h=t.getImageWidth(r.modules.size,l),u=c.getContext("2d"),d=u.createImageData(h,h);return t.qrToImageData(d.data,r,l),e(u,c,h),u.putImageData(d,0,0),c},n.renderToDataURL=function(r,o,a){let l=a;typeof l>"u"&&(!o||!o.getContext)&&(l=o,o=void 0),l||(l={});const c=n.render(r,o,l),h=l.type||"image/png",u=l.rendererOpts||{};return c.toDataURL(h,u.quality)}})(lh)),lh}var hh={},Km;function Rw(){if(Km)return hh;Km=1;const n=c_();function t(s,r){const o=s.a/255,a=r+'="'+s.hex+'"';return o<1?a+" "+r+'-opacity="'+o.toFixed(2).slice(1)+'"':a}function e(s,r,o){let a=s+r;return typeof o<"u"&&(a+=" "+o),a}function i(s,r,o){let a="",l=0,c=!1,h=0;for(let u=0;u<s.length;u++){const d=Math.floor(u%r),f=Math.floor(u/r);!d&&!c&&(c=!0),s[u]?(h++,u>0&&d>0&&s[u-1]||(a+=c?e("M",d+o,.5+f+o):e("m",l,0),l=0,c=!1),d+1<r&&s[u+1]||(a+=e("h",h),h=0)):l++}return a}return hh.render=function(r,o,a){const l=n.getOptions(o),c=r.modules.size,h=r.modules.data,u=c+l.margin*2,d=l.color.light.a?"<path "+t(l.color.light,"fill")+' d="M0 0h'+u+"v"+u+'H0z"/>':"",f="<path "+t(l.color.dark,"stroke")+' d="'+i(h,c,l.margin)+'"/>',g='viewBox="0 0 '+u+" "+u+'"',m='<svg xmlns="http://www.w3.org/2000/svg" '+(l.width?'width="'+l.width+'" height="'+l.width+'" ':"")+g+' shape-rendering="crispEdges">'+d+f+`</svg>
`;return typeof a=="function"&&a(null,m),m},hh}var Zm;function Lw(){if(Zm)return Mr;Zm=1;const n=uw(),t=Cw(),e=Pw(),i=Rw();function s(r,o,a,l,c){const h=[].slice.call(arguments,1),u=h.length,d=typeof h[u-1]=="function";if(!d&&!n())throw new Error("Callback required as last argument");if(d){if(u<2)throw new Error("Too few arguments provided");u===2?(c=a,a=o,o=l=void 0):u===3&&(o.getContext&&typeof c>"u"?(c=l,l=void 0):(c=l,l=a,a=o,o=void 0))}else{if(u<1)throw new Error("Too few arguments provided");return u===1?(a=o,o=l=void 0):u===2&&!o.getContext&&(l=a,a=o,o=void 0),new Promise(function(f,g){try{const _=t.create(a,l);f(r(_,o,l))}catch(_){g(_)}})}try{const f=t.create(a,l);c(null,r(f,o,l))}catch(f){c(f)}}return Mr.create=t.create,Mr.toCanvas=s.bind(null,e.render),Mr.toDataURL=s.bind(null,e.renderToDataURL),Mr.toString=s.bind(null,function(r,o,a){return i.render(r,a)}),Mr}var Iw=Lw();const Dw=hw(Iw);function Io(n,t,e,i,s,r){const o=Math.min(r,i/2,s/2);n.beginPath(),n.moveTo(t+o,e),n.arcTo(t+i,e,t+i,e+s,o),n.arcTo(t+i,e+s,t,e+s,o),n.arcTo(t,e+s,t,e,o),n.arcTo(t,e,t+i,e,o),n.closePath()}function Fw(n,t=1,e=1){const i=Math.min(255,Math.round(((n==null?void 0:n[0])??.03)*255*t)),s=Math.min(255,Math.round(((n==null?void 0:n[1])??.02)*255*t)),r=Math.min(255,Math.round(((n==null?void 0:n[2])??.04)*255*t));return`rgba(${i}, ${s}, ${r}, ${e})`}async function Uw({treeCanvas:n,greeting:t="Happy Birthday",blessing:e={to:"",lines:[]},sharerName:i="",themeId:s="classicEmerald",photoCount:r=0,shareUrl:o}){var M;if(!o)throw new Error("缺少分享链接，无法生成海报二维码");(M=document.fonts)!=null&&M.ready&&await Promise.race([document.fonts.ready,new Promise(y=>setTimeout(y,2e3))]).catch(()=>{});const a=si[s]||si.classicEmerald,l=a.accent||"#f9dda0",c=a.textColor||"#f7e4f0",h=String(i||"").trim(),u=String(t||"").trim()||"Happy Birthday",d=1080,f=1440,g=document.createElement("canvas");g.width=d,g.height=f;const _=g.getContext("2d",{colorSpace:"srgb"})||g.getContext("2d");if(!_)throw new Error("无法创建海报画布");const m=_.createLinearGradient(0,0,0,f);m.addColorStop(0,"#080510"),m.addColorStop(.5,Fw(a.skyGlow,2.2,1)),m.addColorStop(1,"#05030a"),_.fillStyle=m,_.fillRect(0,0,d,f);const p=_.createRadialGradient(d*.5,520,40,d*.5,520,560);p.addColorStop(0,a.accentSoft||"rgba(249, 221, 160, 0.22)"),p.addColorStop(1,"rgba(8, 5, 14, 0)"),_.fillStyle=p,_.fillRect(0,0,d,f);for(let y=0;y<64;y++){const C=(Math.sin((y+1)*91.37)*43758.5453%1+1)%1,I=(Math.sin((y+1)*37.19)*29183.123%1+1)%1;_.fillStyle=y%3===0?l:"#fff6ee",_.globalAlpha=.16+y%5*.09,_.beginPath(),_.arc(C*d,I*f,1+y%3*.8,0,Math.PI*2),_.fill()}_.globalAlpha=1,_.strokeStyle=l,_.globalAlpha=.42,_.lineWidth=2,Io(_,28,28,d-56,f-56,28),_.stroke(),_.globalAlpha=.18,_.lineWidth=1,Io(_,38,38,d-76,f-76,22),_.stroke(),_.globalAlpha=1;const S=68,x=68,v=d-136,R=960;if(_.save(),Io(_,S,x,v,R,28),_.clip(),_.fillStyle="#07050c",_.fillRect(S,x,v,R),n&&n.width&&n.height){const y=Math.max(v/n.width,R/n.height),C=n.width*y,I=n.height*y;_.drawImage(n,S+(v-C)/2,x+(R-I)/2,C,I)}const b=_.createLinearGradient(0,x,0,x+250);b.addColorStop(0,"rgba(6, 4, 12, 0.78)"),b.addColorStop(1,"rgba(6, 4, 12, 0)"),_.fillStyle=b,_.fillRect(S,x,v,250),_.restore(),_.strokeStyle="rgba(255, 232, 204, 0.28)",_.lineWidth=2,Io(_,S,x,v,R,28),_.stroke(),_.textAlign="center",_.fillStyle=l,_.font='600 21px system-ui, "PingFang SC", "Microsoft YaHei", sans-serif',_.fillText("✦  GALAXY BIRTHDAY CAKE  ✦",d/2,x+44),_.save(),_.shadowColor=l,_.shadowBlur=22,_.fillStyle=c,_.font='italic 64px Georgia, "Times New Roman", "PingFang SC", serif',_.fillText(u,d/2,x+112,v-96),_.restore();const w=String((e==null?void 0:e.to)||"").trim();w&&(_.save(),_.shadowColor=l,_.shadowBlur=12,_.fillStyle="rgba(255, 246, 238, 0.94)",_.font='italic 40px Georgia, "STKaiti", "KaiTi", serif',_.fillText(w,d/2,x+172,v-120),_.restore());const P=document.createElement("canvas");return await Dw.toCanvas(P,o,{width:244,margin:0,errorCorrectionLevel:"M",color:{dark:"#100c18",light:"#ffffff"}}),_.fillStyle="#ffffff",Io(_,68,1072,284,284,20),_.fill(),_.drawImage(P,88,1092,244,244),_.textAlign="left",_.fillStyle=l,_.font='bold 42px system-ui, "PingFang SC", "Microsoft YaHei", sans-serif',_.fillText("微信扫码",396,1152),_.fillStyle="#fff6ee",_.font='600 32px system-ui, "PingFang SC", "Microsoft YaHei", sans-serif',_.fillText(h?`查收「${h}」的生日蛋糕`:"点亮专属星河生日蛋糕",396,1218,d-456),_.fillStyle="rgba(246, 232, 218, 0.78)",_.font='24px system-ui, "PingFang SC", "Microsoft YaHei", sans-serif',_.fillText(r>0?"旋转赏蛋糕 · 星愿星海看照片 · 读生日祝福":"旋转赏蛋糕 · 赏星河粒子 · 读生日祝福",396,1276,d-456),_.fillStyle="rgba(246, 232, 218, 0.56)",_.font='21px system-ui, "PingFang SC", "Microsoft YaHei", sans-serif',_.fillText(r>0?`${a.name} · 共 ${r} 张星河照片`:`${a.name} · 专属生日祝福`,396,1324,d-456),g}const Tu="galaxy_tree_sharer_name";function Gt(n,t,e){const i=document.createElement(n);return t&&(i.textContent=t),e&&(i.className=e),i}function kw(){const n=Gt("div","","tree-share-uploading-card"),t=Gt("div","","tree-share-uploading-head"),e=Gt("span","","tree-share-spinner");e.setAttribute("aria-hidden","true");const i=Gt("span","正在准备上传…","tree-share-uploading-progress");t.append(e,i);const s=Gt("section","","tree-share-notice");s.append(Gt("strong","开源说明与版权声明","tree-share-notice-title"),Gt("p","欢迎大家体验和使用本开源项目！如果喜欢这个项目，欢迎点一个 Star ⭐ 支持一下！"));const r=Gt("p");r.append("想查看项目演示效果和详细使用教程，欢迎关注我的抖音号：",Gt("strong","Vvxxx1223","tree-share-notice-accent"),"，抖音里有详细使用教程。");const o=Gt("p");o.append(Gt("strong","原创声明：","tree-share-notice-accent"),"本项目代码与视觉/交互设计均为个人倾心打造。如需基于本项目进行二次创作、转载、视频展示或用于其他场景，请务必明确标注原创来源与作者信息（本 GitHub 仓库及抖音号 Vvxxx1223）；未经授权严禁抹除署名、倒卖或违规商用，侵权必究。");const a=Gt("p","生日蛋糕版：基于 zwxll/galaxy-christmas-tree 二次创作（抖音 Vvxxx1223）");return s.append(r,o,a),n.append(t,s),{card:n,progress:i}}function br(n,t,e="tool-btn"){const i=Gt("button",n,e);return i.type="button",i.addEventListener("click",t),i}function Jm(){try{return localStorage.getItem(Tu)||""}catch{return""}}function Nw(n){try{n?localStorage.setItem(Tu,n):localStorage.removeItem(Tu)}catch{}}function h_(n=globalThis.window,t=globalThis.navigator){var i,s;const e=(t==null?void 0:t.userAgent)||"";return/Android|iPhone|iPad|iPod|Mobile|MicroMessenger/i.test(e)?!0:!!((s=(i=n==null?void 0:n.matchMedia)==null?void 0:i.call(n,"(pointer: coarse)"))!=null&&s.matches)}function Bw(n,t,e){return n!=null&&n.toBlob?new Promise(i=>{n.toBlob(s=>i(s||null),t,e)}):Promise.resolve(null)}function u_(n,t=globalThis.navigator){if(!n||typeof(t==null?void 0:t.share)!="function")return!1;if(typeof t.canShare!="function")return!0;try{return!!t.canShare({files:[n]})}catch{return!1}}function Ow({blob:n,file:t,filename:e,mobile:i=h_(),nav:s=globalThis.navigator,doc:r=globalThis.document,urlApi:o=globalThis.URL}){if(i){if(u_(t,s)){const c=s.share({files:[t]});return Promise.resolve(c).then(()=>({outcome:"shared",message:"已调起系统保存，请在相册中查看海报照片。"}),h=>(h==null?void 0:h.name)==="AbortError"?{outcome:"cancelled",message:"已取消系统保存，也可直接长按上方海报选择「存储到照片」。"}:{outcome:"long-press",message:"当前浏览器不支持一键存相册，请直接长按上方海报选择「存储到照片 / 保存图片」。"})}return Promise.resolve({outcome:"long-press",message:"请直接长按上方海报照片，选择「保存到相册 / 存储到照片」。"})}if(!n)return Promise.resolve({outcome:"error",message:"海报导出失败，请右键海报保存"});const a=o.createObjectURL(n),l=r.createElement("a");return l.href=a,l.download=e,r.body.append(l),l.click(),l.remove(),setTimeout(()=>o.revokeObjectURL(a),15e3),Promise.resolve({outcome:"downloaded",message:"海报已开始下载。"})}class zw{constructor(t){this.getTree=t,this.dialog=document.getElementById("tree-share-dialog"),this.title=document.getElementById("tree-share-title"),this.content=document.getElementById("tree-share-content"),this.status=document.getElementById("tree-share-status"),this.closeButton=document.getElementById("tree-share-close"),this.dialog.addEventListener("cancel",e=>{this.closeButton.disabled&&e.preventDefault()}),document.getElementById("btn-tree-share").addEventListener("click",()=>this.selectPhotos()),document.getElementById("btn-tree-share-manage").addEventListener("click",()=>{this.open("管理分享"),this.manage()})}open(t){this.title.textContent=t,this.content.replaceChildren(),this.status.textContent="",this.dialog.open||this.dialog.showModal()}selectPhotos(){this.open("分享生日蛋糕");const t=this.getTree(),e=Gt("p","当前主题、祝福语和选中的照片（可选）将一起生成分享海报。拿到链接或二维码的人都能查看。","photo-modal-tip"),i=Gt("label","","blessing-field");i.append(Gt("span","分享者署名（选填，将印在海报上）"));const s=Gt("input","","blessing-input");s.type="text",s.maxLength=24,s.placeholder="例如：你的名字 / 小星",s.value=Jm(),i.append(s);const r=Gt("label","","share-photo-optin"),o=Gt("input");o.type="checkbox",o.checked=!1,r.append(o,Gt("span","分享时上传照片到云端（默认不上传：只分享蛋糕、祝福与信件；勾选后照片会压缩上传到私有云存储，拿到链接的人可见）"));const a=Gt("div","","photo-grid tree-share-selection"),l=t.photos.map((f,g)=>{const _=Gt("label","","photo-thumb-card"),m=Gt("input");m.type="checkbox",m.setAttribute("aria-label","选择第 "+(g+1)+" 张照片"),m.checked=g<en;const p=Gt("img");return p.src=f,p.alt="",p.loading="lazy",_.append(p,m),a.append(_),m}),c=Gt("div","","tree-share-form"),h=Gt("div","","photo-modal-actions"),u=br("上传并生成分享海报",async()=>{var p;const f=o.checked?t.photos.filter((S,x)=>l[x].checked):[],g=s.value.trim();Nw(g),u.disabled=this.closeButton.disabled=s.disabled=!0,l.forEach(S=>{S.disabled=!0});const{card:_,progress:m}=kw();c.classList.add("hidden"),this.content.append(_),this.status.textContent="";try{const S=(p=t.captureTree)==null?void 0:p.call(t),x=await r_({...t,photos:f},{onProgress:v=>{m.textContent=v}});await this.showLink(x,{greeting:t.greeting,blessing:t.blessing,sharerName:g,themeId:t.themeId,photoCount:f.length,treeCanvas:S})}catch(S){_.remove(),c.classList.remove("hidden"),this.status.textContent=S.message}finally{this.closeButton.disabled=s.disabled=!1,l.forEach(S=>{S.disabled=!1}),u.disabled=!1}},"tool-btn active"),d=()=>{const f=l.filter(g=>g.checked).length;t.photos.length?o.checked?f?this.status.textContent="已选 "+f+" 张 · 每份最多 "+en+" 张":this.status.textContent="已选 0 张照片 · 将仅分享生日蛋糕与祝福":this.status.textContent="默认不上传照片 · 只分享蛋糕、祝福与信件（勾选上方才会分享照片）":this.status.textContent="当前未上传照片 · 可直接分享生日蛋糕与祝福",u.textContent=o.checked&&f>0?"上传并生成分享海报":"生成分享海报",u.disabled=o.checked&&f>en};a.addEventListener("change",d),o.addEventListener("change",d),h.append(u),t.photos.length?c.append(e,i,r,a,h):c.append(e,i,h),this.content.append(c),d()}async showLink(t,e={}){var l;this.open("生日蛋糕分享海报");const i=$l(t),s=Gt("p","保存海报后发送到微信，好友扫码即可观赏生日蛋糕与照片。","photo-modal-tip"),r=Gt("input","","blessing-input tree-share-link");r.readOnly=!0,r.value=i,r.setAttribute("aria-label","分享链接"),r.addEventListener("focus",()=>r.select());const o=Gt("div","","photo-modal-actions"),a=Gt("a","打开分享","tool-btn");a.href=i,a.target="_blank",a.rel="noopener",o.append(br("复制链接",async()=>{try{await navigator.clipboard.writeText(i),this.status.textContent="链接已复制"}catch{r.focus(),this.status.textContent="请手动复制选中的链接"}}),a),this.content.append(s,r,o),this.status.textContent="正在合成分享海报…";try{const c=this.getTree(),h=await Uw({treeCanvas:e.treeCanvas??((l=c.captureTree)==null?void 0:l.call(c)),greeting:e.greeting??c.greeting,blessing:e.blessing??c.blessing,sharerName:e.sharerName??Jm(),themeId:e.themeId??c.themeId,photoCount:e.photoCount??c.photos.length,shareUrl:i}),u=h_(),d=u?"image/jpeg":"image/png",f=u?.95:void 0,g=u?"星河生日蛋糕分享海报.jpg":"星河生日蛋糕分享海报.png",_=Gt("img","","tree-share-poster");_.src=h.toDataURL(d,f),_.alt="星河生日蛋糕分享海报";const m=await Bw(h,d,f),p=m&&typeof File<"u"?new File([m],g,{type:d}):null,S=u&&u_(p),v=br(u?S?"保存到相册":"长按海报存相册":"保存海报",async()=>{var b;const R=await Ow({blob:m,file:p,filename:g,mobile:u});this.status.textContent=R.message,R.outcome==="long-press"&&((b=_.scrollIntoView)==null||b.call(_,{behavior:"smooth",block:"center"}))},"tool-btn active");s.after(_),o.prepend(v),u?(s.textContent=S?"点击「保存到相册」后在系统弹窗中选择「存储图像」，或长按海报保存为照片。":"请直接长按上方海报照片，选择「保存到相册 / 存储到照片」。",this.status.textContent=S?"海报照片已生成，点击「保存到相册」或长按图片即可存入相册。":"海报照片已生成，请长按上方图片保存到相册。"):this.status.textContent="分享海报已生成，保存后发给好友扫码即可观赏。"}catch{this.status.textContent="海报生成失败，仍可复制下方链接分享。"}}async manage(){const t=s_();if(!t){this.status.textContent="此浏览器还没有可管理的分享。";return}this.status.textContent="正在读取分享记录…",this.closeButton.disabled=!0;try{const e=await xl({action:"list",...t}),i=Gt("div","","tree-share-history"),s=Gt("div","","photo-modal-actions"),r=async(o,a)=>{if(!(o==="revoke"&&!window.confirm("撤销这份分享或草稿？原二维码将失效。"))){[...i.querySelectorAll("button"),...s.querySelectorAll("button")].forEach(l=>{l.disabled=!0}),this.closeButton.disabled=!0;try{await xl({action:o,...t,shareId:a}),await this.manage()}catch(l){this.status.textContent=l.message,[...i.querySelectorAll("button"),...s.querySelectorAll("button")].forEach(c=>{c.disabled=!1})}finally{this.closeButton.disabled=!1}}};for(const o of e.shares){const a=Gt("section","","tree-share-history-row"),l=Gt("div","","photo-modal-actions"),c=o.kind==="published";a.append(Gt("strong",o.greeting),Gt("p",(c?"已发布":"上传草稿")+" · "+o.photoCount+" 张 · "+new Date(o.updatedAt).toLocaleString(),"photo-modal-tip")),c&&l.append(br("查看海报",()=>this.showLink(o.shareId,{greeting:o.greeting,themeId:o.themeId,photoCount:o.photoCount}))),l.append(br(c?"撤销分享":"删除草稿",()=>r("revoke",o.shareId))),a.append(l),i.append(a)}e.cleanupPending&&s.append(br("重试清理",()=>r("retry-cleanup"))),this.content.replaceChildren(i,s),this.status.textContent=e.shares.length?"":"此浏览器没有可管理的分享。"}catch(e){this.status.textContent=e.message}finally{this.closeButton.disabled=!1}}}const Qm="galaxy_tree_batch_friends_v1",Gw={maxSide:900,quality:.7,maxBytes:300*1024};function se(n,t,e){const i=document.createElement(n);return t&&(i.textContent=t),e&&(i.className=e),i}function Ds(n,t,e="tool-btn"){const i=se("button",n,e);return i.type="button",i.addEventListener("click",t),i}function cs(n,t,e=!1){const i=se("label","","blessing-field"+(e?" wide":""));return i.append(se("span",n),t),i}function Ja(n,t,e){const i=se("input","","blessing-input");return i.type="text",e&&(i.maxLength=e),t&&(i.placeholder=t),i.value=n||"",i}class Vw{constructor(t=()=>({})){var e;this.getDefaults=t,this.dialog=document.getElementById("batch-share-dialog"),this.content=document.getElementById("batch-share-content"),this.status=document.getElementById("batch-share-status"),this.closeButton=document.getElementById("batch-share-close"),this.running=!1,this.results=[],this.includePhotos=!1,this.friends=this._loadFriends(),this.dialog.addEventListener("cancel",i=>{this.running&&i.preventDefault()}),(e=document.getElementById("btn-batch-share"))==null||e.addEventListener("click",()=>this.open())}_blank(){var i,s,r;const t=this.getDefaults()||{},e=Array.isArray((i=t.blessing)==null?void 0:i.lines)?t.blessing.lines.join(`
`):"";return{to:"",greeting:t.greeting||"Happy Birthday",lines:e,letterBody:"",sender:((s=t.blessing)==null?void 0:s.sender)||"",fireworkText:((r=t.blessing)==null?void 0:r.fireworkText)||"",themeId:si[t.themeId]?t.themeId:"classicEmerald",files:[]}}_loadFriends(){try{const t=JSON.parse(localStorage.getItem(Qm));if(Array.isArray(t)&&t.length)return t.map(e=>({...this._blank(),...e&&typeof e=="object"?e:{},files:[]}))}catch{}return null}_save(){try{const t=this.friends.map(({files:e,...i})=>i);localStorage.setItem(Qm,JSON.stringify(t))}catch{}}open(){var t;this.running||((t=this.friends)!=null&&t.length||(this.friends=[this._blank()]),this.dialog.open||this.dialog.showModal(),this.results.length?this._renderResults(this.results):this._renderForm())}_renderForm(){this.status.textContent="",this.content.replaceChildren();const t=se("p","给每位朋友填一份：每份都会单独生成一条链接（照片、祝福、主题互不影响）。文案会自动记住，照片刷新后需重新选择。每天最多生成 20 份，此浏览器累计最多保存 25 张不同照片（共 20MB），超了可去「管理分享」撤销旧的再生成。","photo-modal-tip"),e=se("label","","share-photo-optin"),i=se("input");i.type="checkbox",i.checked=!!this.includePhotos,i.addEventListener("change",()=>{this.includePhotos=i.checked}),e.append(i,se("span","分享时上传照片到云端（默认不上传：照片只留本地，链接只展示蛋糕、祝福与信件；勾选后才会把所选照片压缩上传到私有云存储，拿到链接的人可见）"));const s=se("div","","batch-friend-list");this.friends.forEach((o,a)=>{var R;const l=se("section","","batch-friend-card"),c=se("div","","batch-friend-head");c.append(se("strong","朋友 "+(a+1))),c.append(Ds("删除",()=>{this.running||(this.friends.splice(a,1),this.friends.length||this.friends.push(this._blank()),this._save(),this._renderForm())})),l.append(c);const h=se("div","","batch-friend-grid"),u=Ja(o.to,"TO: 小明（抬头称呼）",40);u.addEventListener("input",()=>{o.to=u.value,this._save()});const d=Ja(o.greeting,"Happy Birthday",40);d.addEventListener("input",()=>{o.greeting=d.value,this._save()}),h.append(cs("称呼 / 抬头",u),cs("左上角标题",d));const f=se("textarea","","blessing-textarea");f.rows=3,f.placeholder="每行一句祝福语…",f.value=o.lines||"",f.addEventListener("input",()=>{o.lines=f.value,this._save()}),h.append(cs("祝福正文（每行一句）",f,!0));const g=se("textarea","","blessing-textarea");g.rows=4,g.placeholder="选填：写给 TA 的一封信，每行一段…",g.maxLength=2e3,g.value=o.letterBody||"",g.addEventListener("input",()=>{o.letterBody=g.value,this._save()}),h.append(cs("信件正文（选填，会生成对应「拆开信」）",g,!0));const _=Ja(o.sender,"你的名字（选填）",16);_.addEventListener("input",()=>{o.sender=_.value,this._save()});const m=Ja(o.fireworkText,"烟花文字，如：生日快乐",24);m.addEventListener("input",()=>{o.fireworkText=m.value,this._save()}),h.append(cs("落款（选填）",_),cs("烟花文字",m));const p=se("select","","blessing-input");for(const b of O0){const w=se("option",((R=si[b])==null?void 0:R.name)||b);w.value=b,p.append(w)}p.value=si[o.themeId]?o.themeId:"classicEmerald",p.addEventListener("change",()=>{o.themeId=p.value,this._save()});const S=se("div","","batch-friend-photos"),x=se("input");x.type="file",x.accept="image/*",x.multiple=!0;const v=se("span",o.files.length?"已选 "+o.files.length+" 张":"未选照片（只分享蛋糕和祝福）");x.addEventListener("change",()=>{o.files=Array.from(x.files||[]).slice(0,en),v.textContent=o.files.length?"已选 "+o.files.length+" 张":"未选照片（只分享蛋糕和祝福）"}),S.append(x,v),h.append(cs("照片（选填，最多 "+en+" 张）",S,!0),cs("主题",p)),l.append(h),s.append(l)});const r=se("div","","photo-modal-actions");r.append(Ds("＋ 添加朋友",()=>{this.running||(this.friends.push(this._blank()),this._save(),this._renderForm())}),Ds("一键生成全部链接",()=>this._generate(),"tool-btn active")),this.content.append(t,e,s,r)}async _generate(){if(this.running)return;const t=this.friends;if(!t.length)return;this.running=!0,this.closeButton.disabled=!0,[...this.content.querySelectorAll("button, input, textarea, select")].forEach(s=>{s.disabled=!0});const e=t.length,i=[];for(let s=0;s<e;s++){const r=t[s],o=(r.to||"").replace(/^TO\s*[:：]\s*/i,"").trim()||"朋友 "+(s+1);try{this.status.textContent="正在生成 "+o+"（"+(s+1)+"/"+e+"）…";const a=[];if(!!this.includePhotos)for(let f=0;f<r.files.length;f++){this.status.textContent="正在生成 "+o+"（"+(s+1)+"/"+e+"）· 处理照片 "+(f+1)+"/"+r.files.length+"…";const{dataUrl:g}=await Od(r.files[f],Gw);a.push(g)}const c={to:(r.to||"").trim(),lines:(r.lines||"").split(/\r?\n/).map(f=>f.trim()).filter(Boolean),sender:(r.sender||"").trim(),fireworkText:(r.fireworkText||"").trim()},h=String(r.letterBody||"").replace(/\r\n/g,`
`).trim(),u=h?{to:c.to,body:h,sender:c.sender}:null,d=await r_({greeting:(r.greeting||"").trim()||"Happy Birthday",blessing:c,letter:u,themeId:si[r.themeId]?r.themeId:"classicEmerald",photos:a},{compress:async f=>f,onProgress:f=>{this.status.textContent="正在生成 "+o+"（"+(s+1)+"/"+e+"）· "+f}});i.push({label:o,url:$l(d),shareId:d})}catch(a){i.push({label:o,error:(a==null?void 0:a.message)||"生成失败"})}}this.running=!1,this.closeButton.disabled=!1,this.results=i,this._renderResults(i)}_renderResults(t){this.content.replaceChildren();const e=t.filter(l=>l.url).length,i=t.length-e;this.status.textContent="完成：成功 "+e+" 份"+(i?"，失败 "+i+" 份":"");const s=se("p","把对应的链接分别发给每位朋友即可（打开 `?s=` 链接看到的就是这份专属内容）。","photo-modal-tip"),r=se("div","","batch-result-list");for(const l of t){const c=se("section","","batch-result-row");if(c.append(se("strong",l.label)),l.error)c.append(se("p","生成失败："+l.error,"batch-result-error"));else{const h=se("input","","blessing-input tree-share-link");h.readOnly=!0,h.value=l.url,h.setAttribute("aria-label",l.label+" 的分享链接"),h.addEventListener("focus",()=>h.select());const u=se("div","","photo-modal-actions");u.append(Ds("复制链接",async()=>{try{await navigator.clipboard.writeText(l.url),this.status.textContent="已复制「"+l.label+"」的链接"}catch{h.focus(),this.status.textContent="请手动复制选中的链接"}},"tool-btn active"));const d=se("a","打开","tool-btn");d.href=l.url,d.target="_blank",d.rel="noopener",u.append(d),c.append(h,u)}r.append(c)}const o=se("div","","photo-modal-actions"),a=t.filter(l=>l.url);a.length>1&&o.append(Ds("复制全部链接",async()=>{const l=a.map(c=>c.label+"："+c.url).join(`
`);try{await navigator.clipboard.writeText(l),this.status.textContent="已复制全部链接"}catch{this.status.textContent="复制失败，请逐个复制"}},"tool-btn active")),o.append(Ds("返回修改",()=>{this.results=[],this._renderForm()}),Ds("再填一批",()=>{this.results=[],this.friends=[this._blank()],this._save(),this._renderForm()})),this.content.append(s,r,o)}}const Vd=1.7,Au=4,Hw=2.36,uh="#ffd082",Ww="#fff7e2",Cu={center:{textCenterY:.49,textSizeScale:1,burstYMin:.19,burstYMax:.56,centerBurstY:.49,upper:!1},upper:{textCenterY:.225,textSizeScale:.82,burstYMin:.1,burstYMax:.3,centerBurstY:.175,upper:!0}},io=n=>Math.max(0,Math.min(1,n)),Xw=n=>1-(1-io(n))**3,t0=(n,t)=>Array.from((n||"").trim().replace(/\s+/g," ")).slice(0,t).join("");function Do(n){const t=document.createElement("canvas");t.width=t.height=48;const e=t.getContext("2d"),i=e.createRadialGradient(24,24,0,24,24,24);return i.addColorStop(0,"#fff"),i.addColorStop(.1,Ww),i.addColorStop(.23,n),i.addColorStop(.43,n+"38"),i.addColorStop(1,n+"00"),e.fillStyle=i,e.fillRect(0,0,48,48),t}function qo(n,t,e,i,s){n.drawImage(t,e-s,i-s,s*2,s*2)}const Pu=n=>"400 "+n+'px "Long Cang", "STKaiti", "Kaiti SC", "KaiTi", "Songti SC", "Noto Serif SC", Georgia, serif';function qw(n,t,e,i){if(i(n)<=t*1.18)return[n];const s=Array.from(n);let r=[n],o=1/0;for(let a=1;a<s.length;a++){const l=s.slice(0,a).join("").trim(),c=s.slice(a).join("").trim();if(!l||!c)continue;const h=/^[，、。！？；：,.!?;:]/.test(c)||/[a-z0-9]$/i.test(s[a-1])&&/^[a-z0-9]/i.test(s[a]),u=Math.max(i(l),i(c))+(h?e*1.35:0);u<o&&(o=u,r=[l,c])}return r}function Yw(n,t,e,i,s){const r=i*1.18,o=r*e.length;n.width=Math.ceil(s+16),n.height=Math.ceil(o+i*.36+16),t.font=Pu(i),t.textAlign="center",t.textBaseline="middle",t.lineWidth=Math.max(.65,i*.009),t.lineJoin="round",e.forEach((h,u)=>{const d=n.height/2+(u-(e.length-1)/2)*r;t.fillText(h,n.width/2,d),t.strokeText(h,n.width/2,d)});const a=t.getImageData(0,0,n.width,n.height).data,l=[],c=Math.max(1,Math.sqrt(n.width*n.height/36e3));for(let h=0;h<n.height;h+=c)for(let u=0;u<n.width;u+=c)a[(Math.floor(h)*n.width+Math.floor(u))*4+3]>120&&l.push([u-n.width/2+(Math.random()-.5)*c,h-n.height/2+(Math.random()-.5)*c,Math.random()]);return{points:l,height:o}}function jw(n,t,e,i,s=Cu.center){const r=document.createElement("canvas"),o=r.getContext("2d",{willReadFrequently:!0}),a=R=>o.measureText(R).width,l=(s==null?void 0:s.textSizeScale)??1,c=Math.min(e*(e>=820?.076:.125),i*.132,118)*l,h=e*.86;o.font=Pu(c);const u=[n,t].filter(Boolean).map(R=>qw(R,h,c,a)),d=Math.max(...u.flat().map(a)),f=u.reduce((R,b)=>R+b.length,0),g=Math.min(c,c*h/d,i*.65/(1.18*f+.3));o.font=Pu(g);const _=u.map(R=>Math.max(...R.map(a))),m=u.map((R,b)=>Yw(r,o,R,g,_[b])),p=m.length>1?g*.3:0,S=f*g*1.18+p;let v=i*((s==null?void 0:s.textCenterY)??.49)-S/2;for(const R of m)R.y=v+R.height/2,v+=R.height+p;return m}function gi(n,t,e,i,s,r,o=104){const a=Math.round(o*.52),l=Array.from({length:o+a},(c,h)=>{const u=h>=o,d=u?a:o,f=(h%o+Math.random())*(2*Math.PI/d),g=Math.random(),_=u?.27+g*.44:.75+g*.35;return{vx:Math.cos(f)*_,vy:Math.sin(f)*_,life:.8+Math.random()*(Vd-.8),size:u?2.5+g*2.5:4+g*3.5,seed:g,core:u}});return{x:n,y:t,start:e,color:i,sprite:s,scale:r,sparks:l}}function $w(n,t){const e=["left","left","right","left","right","right","right","left","right","left"];return e.slice(0,t?8:e.length).map((i,s)=>{const r=s*29%53/53,o=s*19%47/47,a=t?.24+.1*r:.18+.16*r,l=i==="left"?a:1-a,c=.19+.37*o,h=.48+.5*s,[u,d]=n[(s*3+Math.floor(s/4))%n.length],f=(t?.72:.86)+.31*o;return gi(l,c,h,u,d,f,t?42:62)})}function Kw(n,t){const e=["left","left","right","left","right","right","right","left"];return e.slice(0,t?6:e.length).map((i,s)=>{const r=s*29%53/53,o=s*19%47/47,a=t?.14+.1*r:.12+.16*r,l=i==="left"?a:1-a,c=.1+.2*o,h=.25+.3*s,[u,d]=n[(s*3+Math.floor(s/4))%n.length],f=(t?.62:.72)+.26*o;return gi(l,c,h,u,d,f,t?38:54)})}const Zw=(n,t,e)=>Math.min(t*.46,e*.34,325)*n.scale,e0=(n,t)=>(1-Math.exp(-Math.max(0,t)*3.1))*n;function Jw(n,t,e,i,s,r,o){const a=Xw(1+t/.56),l=Math.min(s*.38,285),c=i+(1-a)*l;n.strokeStyle=r,n.lineWidth=1.35,n.globalAlpha=.8*a,n.beginPath(),n.moveTo(e-11*(1-a),c),n.lineTo(e-14*(1-a),c+20*a),n.stroke();for(let h=4;h>=0;h--)n.globalAlpha=(1-h*.18)*a,qo(n,o,e-11*(1-a),c+h*5,7-h*.8)}function n0(n,t,e,i,s,r=Zw(t,i,s)){const o=e-t.start;if(o<-.56||o>=Vd)return;const a=t.x*i,l=t.y*s;if(n.strokeStyle=t.color,n.lineWidth=1.35,o<0){Jw(n,o,a,l,s,t.color,t.sprite);return}const c=e0(r,o),h=e0(r,o-.11),u=o*o*44,d=1-io(o/.21);d>0&&(n.globalAlpha=d*.9,qo(n,t.sprite,a,l,20+42*(1-d)));for(const f of t.sparks){if(o>=f.life)continue;const g=a+f.vx*c,_=l+f.vy*c+u,m=io((f.life-o)/.53)*(.74+.26*Math.cos(f.seed*32+o*24));n.globalAlpha=m*.53,n.beginPath(),n.moveTo(a+f.vx*h,l+f.vy*h+u-o*9),n.lineTo(g,_),n.stroke(),n.globalAlpha=m,qo(n,t.sprite,g,_,f.size),f.core&&f.seed>.65&&o>.27&&(n.globalAlpha=m*.7,qo(n,t.sprite,g+f.vx*8,_+9+o*10,2.8))}}function Qw(n,t,e,i,s,r,o,a){const l=r?0:io((i-Au+1.05)/1.05),c=r?0:Math.exp(-i*5),h=1-.16*c,u=(t[0].y-t[0].height/2+t.at(-1).y+t.at(-1).height/2)/2;for(let d=0;d<t.length;d++){const f=t[d];n.fillStyle=t.length>1&&d===0?"#ffd0e4":"#ff9fc6";for(const[g,_,m]of f.points){const p=m*Math.PI*2,S=e/2+g*h+Math.cos(p)*l*38,x=u+(f.y+_-u)*h+(16+Math.sin(p)*31)*l,v=.9+m*.8,R=r?.94:.72+.27*Math.cos(i*5+m*31);n.globalAlpha=Math.min(1,s*R*(1+.26*c)),n.fillRect(S-v*.5,x-v*.5,v,v),m>.93&&qo(n,a,S,x,3.8+c*2)}}}function i0(n,t,e,i){const s=t-n.start;if(s<-.56||s>=Vd)return;const r=Math.max(-.75,Math.min(.75,(n.x-.5)*1.5));n.launched||(n.launched=!0,i("launch",{pan:r,big:e})),s>=0&&!n.bursted&&(n.bursted=!0,i("burst",{pan:r,big:e}))}class tT{constructor(t,e,i=()=>{}){this.canvas=t,this.getTheme=e,this.onSound=i,this.frame=0}cancel(){cancelAnimationFrame(this.frame),this.frame=0,this.canvas.hidden=!0}play(t,e,{standalone:i=!1,placement:s="center"}={}){var F;this.cancel();const r=this.canvas.getContext("2d");if(!r){e();return}const o=Cu[s]||Cu.center,a=!!o.upper,l=t0(t.to,40),c=t0(t.fireworkText,24)||"生日快乐";this.canvas.setAttribute("aria-label",[l,c].filter(Boolean).join(" · ")),this.canvas.hidden=!1;const h=window.matchMedia("(prefers-reduced-motion: reduce)").matches,u=Do("#ffb54b"),d=Do("#ff826f"),f=Do("#a2bbff"),g=Do("#e9a9ff"),_=[["#ffc877",u],["#ffad92",d],["#b9caff",f],["#f2bdff",g]],m=(this.canvas.clientWidth||window.innerWidth)<=820,p=h?[]:a?Kw(_,m):i?$w(_,m):[gi(.17,.25,.54,"#ffc877",u,1.03),gi(.8,.21,.72,"#b9caff",f,.94),gi(.31,.4,.94,"#ffad92",d,.85),gi(.71,.43,1.14,uh,u,1.06),gi(.105,.51,1.47,"#b9caff",f,.69),gi(.89,.55,1.67,"#f2bdff",g,.81)],S=h?null:a?gi(.5,o.centerBurstY,(((F=p.at(-1))==null?void 0:F.start)??.6)+.55,uh,u,1,250):gi(.5,.49,i?p.at(-1).start+.95:Hw,uh,u,1,304),x=S?S.start+.3:0;let v=0,R=0,b,w,P,M,y=0,C=!1;const I=z=>{if(w!==void 0&&(y+=Math.min(.12,(z-w)/1e3)),w=z,y>=x+Au){this.cancel(),e();return}const j=this.canvas.clientWidth||window.innerWidth,X=this.canvas.clientHeight||window.innerHeight;if(j!==v||X!==R){v=j,R=X;const G=Math.min(window.devicePixelRatio||1,1.5);this.canvas.width=Math.round(j*G),this.canvas.height=Math.round(X*G),r.setTransform(G,0,0,G,0,0),b=jw(l,c,j,X,o)}const D=this.getTheme();D!==P&&(P=D,M=Do(P.accent),S&&(S.color=P.accent,S.sprite=M)),r.globalAlpha=1,r.clearRect(0,0,v,R);const A=y-x;if(r.globalCompositeOperation=h?"source-over":"lighter",S){for(const V of p)i0(V,y,!1,this.onSound),n0(r,V,y,v,R);const G=a?Math.min(v*.32,R*.215,280):Math.min(v*.47,R*.59,460);i0(S,y,!0,this.onSound),n0(r,S,y,v,R,G)}if(A>=0){C||(C=!0,this.onSound("chime"));const V=(h?1:.48+.52*io(A/.22))*io((Au-A)/1.05);Qw(r,b,v,A,V,h,P,M)}this.frame=requestAnimationFrame(I)};this.frame=requestAnimationFrame(I)}}const eT={timeoutMs:1600,requireMs:200,threshold:.055,fftSize:512};class nT{constructor(t={}){this.options={...eT,...t},this._settled=!1,this._stopped=!1,this._stream=null,this._ctx=null,this._analyser=null,this._buffer=null,this._timer=0,this._raf=0,this._loopTimer=0,this._resolve=null,this.lastRms=0}cancel(){this._finish({detected:!1,reason:"cancelled"})}listen(){return new Promise(t=>{if(this._resolve=t,this._stopped){this._settle({detected:!1,reason:"cancelled"});return}const e=globalThis.navigator,i=e==null?void 0:e.mediaDevices,s=globalThis.AudioContext||globalThis.webkitAudioContext||null;if(!i||typeof i.getUserMedia!="function"||!s){this._finish({detected:!1,reason:"unsupported"});return}this._timer=setTimeout(()=>this._finish({detected:!1,reason:"timeout"}),this.options.timeoutMs);let r;try{r=i.getUserMedia({audio:{echoCancellation:!1,noiseSuppression:!1,autoGainControl:!1}})}catch{this._finish({detected:!1,reason:"error"});return}Promise.resolve(r).then(o=>{if(this._stream=o,this._stopped||this._settled){this._stopStream(),this._finish({detected:!1,reason:"cancelled"});return}try{const a=new s;this._ctx=a;const l=a.createMediaStreamSource(o),c=a.createAnalyser();c.fftSize=this.options.fftSize,l.connect(c),this._analyser=c,this._buffer=new Float32Array(c.fftSize),a.state==="suspended"&&typeof a.resume=="function"&&Promise.resolve(a.resume()).catch(()=>{}),this._startLoop()}catch{this._finish({detected:!1,reason:"error"})}},()=>{this._finish({detected:!1,reason:"denied"})})})}_startLoop(){const t=this.options.requireMs,e=this.options.threshold;let i=0;const s=r=>{if(this._stopped||this._settled)return;let o=0;try{this._analyser.getFloatTimeDomainData(this._buffer);let c=0;for(let h=0;h<this._buffer.length;h++)c+=this._buffer[h]*this._buffer[h];o=Math.sqrt(c/this._buffer.length)}catch{this._finish({detected:!1,reason:"error"});return}this.lastRms=o;const a=typeof r=="number"?r:Date.now();if(o>=e){if(i||(i=a),a-i>=t){this._finish({detected:!0,reason:"blow",rms:o});return}}else i=0;const l=globalThis.requestAnimationFrame;typeof l=="function"?this._raf=l(s):this._loopTimer=setTimeout(()=>s(Date.now()),16)};typeof globalThis.requestAnimationFrame=="function"?this._raf=globalThis.requestAnimationFrame(s):this._loopTimer=setTimeout(()=>s(Date.now()),16)}_stopStream(){var t,e;if(this._stream){try{for(const i of((e=(t=this._stream).getTracks)==null?void 0:e.call(t))||[])i.stop()}catch{}this._stream=null}}_cleanup(){if(this._stopped=!0,clearTimeout(this._timer),clearTimeout(this._loopTimer),this._timer=0,this._loopTimer=0,this._raf&&typeof globalThis.cancelAnimationFrame=="function")try{globalThis.cancelAnimationFrame(this._raf)}catch{}if(this._raf=0,this._stopStream(),this._ctx&&typeof this._ctx.close=="function")try{const t=this._ctx.close();t&&typeof t.catch=="function"&&t.catch(()=>{})}catch{}this._ctx=null,this._analyser=null,this._buffer=null}_finish(t){this._settled||(this._settled=!0,this._cleanup(),this._settle(t))}_settle(t){const e=this._resolve;this._resolve=null,e==null||e(t)}}const s0="galaxy_tree_greeting",r0="galaxy_tree_blessing",o0="galaxy_tree_letter",Qa="Happy Birthday",Ni={to:"TO: 亲爱的你",lines:["生日快乐！","愿你眼里有星辰，心中有暖阳，","所行皆坦途，所愿皆成真，","岁岁常欢愉，年年皆胜意。"]},iT="生日快乐";function sT(n,t){const e=String(n??"").trim(),i=String(t??"").trim();return e&&i?`${e} · 来自 ${i}`:e||(i?`来自 ${i}`:"")}class rT{constructor({experience:t,handController:e,photoStore:i,sharedTree:s,sound:r=null,onOpeningPlaybackChange:o}){var a,l,c,h,u;if(this.experience=t,this.handController=e,this.photoStore=i,this.sound=r,this.shared=!!s,this.openingPlaying=!1,this.onOpeningPlaybackChange=o,this.greetingEl=document.getElementById("greeting"),this.greetingSub=document.getElementById("greeting-sub"),this.btnRotate=document.getElementById("btn-rotate"),this.btnReplay=document.getElementById("btn-replay"),this.btnMode=document.getElementById("btn-mode"),this.btnPhotoFireworks=document.getElementById("btn-photo-fireworks"),this.modeLabel=document.getElementById("mode-label"),this.themeGroup=document.getElementById("theme-group"),this.selectQuality=document.getElementById("select-quality"),this.btnCam=document.getElementById("btn-cam"),this.btnPhotos=document.getElementById("btn-photos"),this.photoBadge=document.getElementById("photo-badge"),this.btnBlessing=document.getElementById("btn-blessing"),this.btnBlow=document.getElementById("btn-blow"),this.btnCut=document.getElementById("btn-cut"),this.btnRelight=document.getElementById("btn-relight"),this.btnRestore=document.getElementById("btn-restore-cake"),this.wishBanner=document.getElementById("wish-banner"),this.wishesEl=document.getElementById("birthday-wishes"),this._bannerTimer=0,this._blowDetector=null,this._blowDirect=!1,this._lastBlowVia="",this.poetryShowing=!1,this.finaleActive=!1,this.tapFireworksActive=!1,this.tapFireworksCount=0,this.btnReset=document.getElementById("btn-reset"),this.btnFull=document.getElementById("btn-full"),this.btnToolbarHide=document.getElementById("btn-toolbar-hide"),this.btnToolbarShow=document.getElementById("btn-toolbar-show"),this.btnSound=document.getElementById("btn-sound"),this.btnMusicNext=document.getElementById("btn-music-next"),this.toolbarHidden=!1,this.photoInput=document.getElementById("photo-input"),this.photoModal=document.getElementById("photo-modal"),this.photoModalTitle=document.getElementById("photo-modal-title"),this.photoModalStatus=document.getElementById("photo-modal-status"),this.btnPhotoClose=document.getElementById("btn-photo-close"),this.btnPhotoUpload=document.getElementById("btn-photo-upload"),this.btnPhotoClear=document.getElementById("btn-photo-clear"),this.photoGrid=document.getElementById("photo-grid"),this.camHud=document.getElementById("cam-hud"),this.handReticle=document.getElementById("hand-reticle"),this.btnCamCollapse=document.getElementById("btn-cam-collapse"),this.btnCamClose=document.getElementById("btn-cam-close"),this.camCollapsed=!1,this._lastReticle={visible:!1,px:-1,py:-1,locked:!1,pinching:!1},this.gestureBadge=document.getElementById("gesture-badge"),this.camProgress=document.getElementById("cam-progress"),this.camProgressBar=document.getElementById("cam-progress-bar"),this.camError=document.getElementById("cam-error"),this.statusEl=document.getElementById("status"),this.hintEl=document.getElementById("hint"),this.introPoetry=document.getElementById("intro-poetry"),this.poetryLetter=document.getElementById("poetry-letter"),this.poetryToEl=document.getElementById("poetry-to"),this.poetryLinesEl=document.getElementById("poetry-lines"),this.poetryTimers=[],this.poetryRunId=0,this.finale=new tT(document.getElementById("blessing-finale"),()=>this.experience.targetTheme,(d,f)=>{var g;return(g=this.sound)==null?void 0:g.playFireworkEvent(d,f)}),this.plainFireworksActive=!1,this._fontPreloadKey="",this._fontPreloadPromise=null,this.blessingModal=document.getElementById("blessing-modal"),this.btnBlessingClose=document.getElementById("btn-blessing-close"),this.inputBlessingTo=document.getElementById("input-blessing-to"),this.inputBlessingBody=document.getElementById("input-blessing-body"),this.inputBlessingSender=document.getElementById("input-blessing-sender"),this.inputBlessingFirework=document.getElementById("input-blessing-firework"),this.btnBlessingSave=document.getElementById("btn-blessing-save"),this.btnBlessingReset=document.getElementById("btn-blessing-reset"),this.btnBlessingCancel=document.getElementById("btn-blessing-cancel"),this.btnLetter=document.getElementById("btn-letter"),this.letterModal=document.getElementById("letter-modal"),this.btnLetterClose=document.getElementById("btn-letter-close"),this.inputLetterTo=document.getElementById("input-letter-to"),this.inputLetterBody=document.getElementById("input-letter-body"),this.inputLetterSender=document.getElementById("input-letter-sender"),this.btnLetterSave=document.getElementById("btn-letter-save"),this.btnLetterReset=document.getElementById("btn-letter-reset"),this.btnLetterCancel=document.getElementById("btn-letter-cancel"),this.letterEntry=document.getElementById("letter-entry"),this.letterReadModal=document.getElementById("letter-read-modal"),this.btnLetterReadClose=document.getElementById("btn-letter-read-close"),this.btnLetterEdit=document.getElementById("btn-letter-edit"),this.letterReadTo=document.getElementById("letter-read-to"),this.letterReadBody=document.getElementById("letter-read-body"),this.letterReadSender=document.getElementById("letter-read-sender"),this.blessing=s?s.blessing:this._loadBlessing(),this._preloadBlessingFonts(this.blessing),this.letter=s?this._normalizeLetter(s.letter):this._loadLetter(),this.themeButtons=new Map,this.editingGreeting=!1,this.savedGreeting=(s?s.greeting:localStorage.getItem(s0))||Qa,this._initGreeting(),this._updateGreetingSub(),this._initThemeDots(),this._initHintText(),this._initBirthdayWishes(),this._bindEvents(),this.applyThemeUI(this.experience.themeId),this.syncRotateUI(),this.syncModeUI(),this.syncFullscreenUI(),this.syncSoundUI(),this.syncCakeUI(),this.refreshLetterEntry(),(l=(a=this.sound)==null?void 0:a.setOnChange)==null||l.call(a,()=>this.syncSoundUI()),(h=(c=this.sound)==null?void 0:c.setNoticeHandler)==null||h.call(c,d=>this._showToast(d,2400)),s){if(document.body.classList.add("shared-mode"),this.experience.setTheme(s.themeId),this.applyThemeUI(this.experience.themeId),this.btnBlessing.classList.add("hidden"),(u=this.btnLetter)==null||u.classList.add("hidden"),this.greetingEl.removeAttribute("title"),this.greetingEl.removeAttribute("aria-label"),this.poetryLetter.removeAttribute("title"),document.getElementById("photo-edit-actions").classList.add("hidden"),!s.personal){const d=document.getElementById("make-own-tree");d.href=$l(),d.classList.remove("hidden")}for(const d of s.photos)this.experience.photoWall.addPhoto({id:d.id,dataUrl:d.url});this.refreshPhotoUI()}else this.storedPhotosReady=this._loadStoredPhotos(),new zw(()=>({greeting:this.savedGreeting,blessing:this.blessing,letter:this.letter,themeId:this.experience.themeId,photos:this.experience.photoWall.items.map(d=>d.dataUrl),captureTree:()=>this.experience.captureTreePosterFrame()})),new Vw(()=>({greeting:this.savedGreeting,blessing:this.blessing,themeId:this.experience.themeId}));this.setToolbarHidden(!0)}_loadBlessing(){try{const t=localStorage.getItem(r0);if(t){const e=JSON.parse(t),i=typeof(e==null?void 0:e.to)=="string"?e.to:Ni.to,s=Array.isArray(e==null?void 0:e.lines)?e.lines.filter(r=>typeof r=="string"):Ni.lines;if(i||s.length)return{to:i,lines:s,sender:typeof e.sender=="string"?e.sender:"",fireworkText:typeof e.fireworkText=="string"?e.fireworkText:""}}}catch{}return{to:Ni.to,lines:[...Ni.lines]}}_hasCustomBlessing(){var l;const t=(l=this.savedGreeting)==null?void 0:l.trim(),{to:e,lines:i,sender:s,fireworkText:r}=this.blessing,o=e.trim(),a=i.map(c=>c.trim()).filter(Boolean).join(`
`);return!!(s!=null&&s.trim()||r!=null&&r.trim()||t&&t!==Qa||o&&o!==Ni.to||a&&a!==Ni.lines.join(`
`))}openBlessingModal(){this.shared||(this.cancelIntroPoetry(),this.inputBlessingTo.value=this.blessing.to,this.inputBlessingBody.value=this.blessing.lines.join(`
`),this.inputBlessingSender.value=this.blessing.sender||"",this.inputBlessingFirework.value=this.blessing.fireworkText||"",this.blessingModal.classList.remove("hidden"),this.inputBlessingBody.focus())}closeBlessingModal(){this.blessingModal.classList.add("hidden")}_normalizeLetter(t){return!t||typeof t!="object"?{to:"",body:"",sender:""}:{to:String(t.to??"").slice(0,40),body:String(t.body??"").slice(0,2e3),sender:String(t.sender??"").slice(0,16)}}_loadLetter(){try{const t=localStorage.getItem(o0);if(t)return this._normalizeLetter(JSON.parse(t))}catch{}return{to:"",body:"",sender:""}}_hasLetter(){return!!(this.letter&&String(this.letter.body||"").trim())}refreshLetterEntry(){var e;if(!this.letterEntry)return;const t=this._hasLetter()&&!!((e=this.experience)!=null&&e.introCompleted);this.letterEntry.classList.toggle("hidden",!t)}openLetterModal(){var t,e,i,s,r;this.shared||(this.inputLetterTo.value=((t=this.letter)==null?void 0:t.to)||"",this.inputLetterBody.value=((e=this.letter)==null?void 0:e.body)||"",this.inputLetterSender.value=((i=this.letter)==null?void 0:i.sender)||"",(s=this.letterModal)==null||s.classList.remove("hidden"),(r=this.inputLetterBody)==null||r.focus())}closeLetterModal(){var t;(t=this.letterModal)==null||t.classList.add("hidden")}openLetterRead(){var i,s;if(!this._hasLetter())return;const t=String(this.letter.to||"").trim(),e=String(this.letter.sender||"").trim();this.letterReadTo.textContent=t?/^(TO|致|给)/i.test(t)?t:`致 ${t}`:"致亲爱的你",this.letterReadBody.textContent=String(this.letter.body||"").trim(),this.letterReadSender.textContent=e?`—— ${e}`:"",(i=this.btnLetterEdit)==null||i.classList.toggle("hidden",!!this.shared),(s=this.letterReadModal)==null||s.classList.remove("hidden")}closeLetterRead(){var t;(t=this.letterReadModal)==null||t.classList.add("hidden")}_getBlessingChars(t=this.blessing){const e=[t==null?void 0:t.to,...(t==null?void 0:t.lines)||[],t==null?void 0:t.sender,(t==null?void 0:t.fireworkText)||iT].join("").replace(/\s+/g,"");return Array.from(new Set(e))}_preloadBlessingFonts(t=this.blessing){var r;const e=this._getBlessingChars(t),i=e.join("");if(!i||!((r=document.fonts)!=null&&r.load))return Promise.resolve(!1);if(this._fontPreloadKey===i&&this._fontPreloadPromise)return this._fontPreloadPromise;const s=Promise.all(e.map(o=>document.fonts.load('400 24px "Long Cang"',o))).then(o=>{const a=new Set;for(const c of o)for(const h of c||[])a.add(h);const l=a.size>0&&Array.from(a).every(c=>c.status==="loaded");return!l&&this._fontPreloadPromise===s&&(this._fontPreloadKey="",this._fontPreloadPromise=null),l}).catch(()=>(this._fontPreloadPromise===s&&(this._fontPreloadKey="",this._fontPreloadPromise=null),!1));return this._fontPreloadKey=i,this._fontPreloadPromise=s,s}_waitForBlessingFonts(t,e=2200){const i=this._preloadBlessingFonts(t);return new Promise(s=>{let r=!1;const o=setTimeout(()=>{r||(r=!0,s(!1))},e);i.then(a=>{r||(r=!0,clearTimeout(o),s(a))})})}cancelIntroPoetry(){!this.plainFireworksActive&&!this.tapFireworksActive&&(this.finale.cancel(),this._setFinaleActive(!1)),this.experience.fireworkCountdown||this.experience.cancelCountdown(),this._clearIntroPoetry(),this._setOpeningPlaying(!1)}_clearIntroPoetry(){var t;this.poetryRunId+=1;for(const e of this.poetryTimers)clearTimeout(e);this.poetryTimers=[],this.poetryShowing=!1,(t=this._refreshWishesMute)==null||t.call(this),this.introPoetry&&(this.introPoetry.classList.add("hidden"),this.introPoetry.classList.remove("is-visible","is-fading"),this.poetryToEl.textContent="",this.poetryLinesEl.innerHTML="")}_setOpeningPlaying(t){var e;!!this.openingPlaying!==t&&(this.openingPlaying=t,(e=this.onOpeningPlaybackChange)==null||e.call(this))}async playIntroPoetry(){if(!this.introPoetry||this.experience.mode!=="TREE"||this.experience.photoFireworks.playing||!this.blessingModal.classList.contains("hidden"))return;this.cancelIntroPoetry(),this._setOpeningPlaying(!0),this.poetryShowing=!0,this._refreshWishesMute();const t=this.poetryRunId,e=this._preloadBlessingFonts(this.blessing),i=await this._waitForBlessingFonts(this.blessing,2200);if(t!==this.poetryRunId||!this.introPoetry)return;this.introPoetry.classList.toggle("poetry-font-ready",i),i||e.then(c=>{c&&t===this.poetryRunId&&this.introPoetry&&!this.introPoetry.classList.contains("hidden")&&!this.introPoetry.classList.contains("is-fading")&&this.introPoetry.classList.add("poetry-font-ready")});const s=(c,h)=>{const u=setTimeout(c,h);return this.poetryTimers.push(u),u};this.introPoetry.classList.remove("hidden","is-fading"),requestAnimationFrame(()=>{t===this.poetryRunId&&this.introPoetry.classList.add("is-visible")});const r=document.createElement("span");r.className="typing-cursor";let o=80,a=o;const l=Array.from(this.blessing.to||"");l.length&&(l.forEach((c,h)=>{s(()=>{this.poetryToEl.textContent=l.slice(0,h+1).join(""),this.poetryToEl.appendChild(r)},o),o+=36}),a=o-36,o+=160),(this.blessing.lines||[]).forEach(c=>{const h=document.createElement("div");h.className="poetry-line",this.poetryLinesEl.appendChild(h);const u=Array.from(c);if(!u.length){o+=90;return}u.forEach((d,f)=>{s(()=>{h.textContent=u.slice(0,f+1).join(""),h.appendChild(r)},o),o+=38}),a=o-38,o+=120}),s(()=>{r.remove(),this.introPoetry.classList.add("is-fading"),this.introPoetry.classList.remove("is-visible"),s(async()=>{if(this._clearIntroPoetry(),!this._hasCustomBlessing()){const c=this.poetryRunId;if(await this.storedPhotosReady,c!==this.poetryRunId)return;if(this.experience.mode!=="TREE"||!this.experience.photoWall.items.some(h=>h.dataUrl)){this._setOpeningPlaying(!1);return}}this._setFinaleActive(!0),this.finale.play(this.blessing,()=>{this._setFinaleActive(!1),this.experience.mode==="TREE"&&this.experience.startPhotoFireworks(),this._setOpeningPlaying(!1)})},3e3)},a)}_initGreeting(){this.greetingEl.textContent=this.savedGreeting}_updateGreetingSub(){var e,i;if(!this.greetingSub)return;const t=sT((e=this.blessing)==null?void 0:e.to,(i=this.blessing)==null?void 0:i.sender);this.greetingSub.textContent=t,this.greetingSub.classList.toggle("hidden",!t),this.greetingSub.dataset.state=t?"visible":"empty"}_refreshWishesMute(){var t;(t=this.wishesEl)==null||t.classList.toggle("is-poetry-muted",!!(this.poetryShowing||this.finaleActive))}_setFinaleActive(t){this.finaleActive=!!t,this._refreshWishesMute()}_initThemeDots(){this.themeGroup.innerHTML="";for(const t of O0){const e=si[t],i=document.createElement("button");i.type="button",i.className="theme-dot",i.style.background=e.swatch,i.title=e.name,i.setAttribute("aria-label",`切换${e.name}主题`),i.dataset.themeId=t,i.addEventListener("click",()=>{var s;this.experience.setTheme(t),this.applyThemeUI(t),(s=this.sound)==null||s.playSfx("theme")}),this.themeGroup.appendChild(i),this.themeButtons.set(t,i)}}_initHintText(){this._hintTipTimer=0,this._autoplayHintActive=!1,this._updateHintText=()=>{if(this.viewportW=this.experience.canvas.clientWidth||window.innerWidth,this.viewportH=this.experience.canvas.clientHeight||window.innerHeight,!this.hintEl||this.hintEl.classList.contains("is-toast"))return;this.experience.mobile||this.viewportW<=820?this.hintEl.textContent=this.shared?"单指旋转 · 双指缩放 · 点击撒星光/照片":"单指旋转 · 双指缩放 · 点击撒星光 · 点击文字改祝福":this.hintEl.textContent="拖拽旋转 · 滚轮缩放 · 点击撒星光/照片 · 连点蛋糕5次放烟花 · B 吹蜡烛 · C 切蛋糕 · U 复原"},this._updateHintText(),window.addEventListener("resize",this._updateHintText)}_initBirthdayWishes(){this.wishesEl&&(this.wishesEl.replaceChildren(),OS.forEach((t,e)=>{const i=document.createElement("span");i.className="birthday-wish",t.size&&i.classList.add(`is-${t.size}`),i.textContent=t.text,i.style.setProperty("--wx",String(t.x??.5)),i.style.setProperty("--wy",String(t.y??.5)),i.style.setProperty("--wish-delay",`${t.delay??e*.3}s`),i.style.setProperty("--wish-duration",`${t.duration??6.6}s`),this.wishesEl.appendChild(i)}))}showBirthdayWishes(){var t;(t=this.wishesEl)==null||t.classList.add("is-visible")}hideBirthdayWishes(){var t;(t=this.wishesEl)==null||t.classList.remove("is-visible")}_showBanner(t,e=3200){this.wishBanner&&(clearTimeout(this._bannerTimer),this.wishBanner.textContent=t,this.wishBanner.classList.add("is-visible"),e>0&&(this._bannerTimer=setTimeout(()=>this._hideBanner(),e)))}_hideBanner(){var t;clearTimeout(this._bannerTimer),(t=this.wishBanner)==null||t.classList.remove("is-visible")}syncCakeUI(){var a;const t=this.experience,e=(t==null?void 0:t.candleState)||"lit",i=!!(t!=null&&t.sliceAnim),s=!!(t!=null&&t.restoreAnim),r=(t==null?void 0:t.cutCount)??0,o=((a=t==null?void 0:t.sliceOrder)==null?void 0:a.length)??5;if(this.btnBlow&&(this.btnBlow.disabled=e!=="lit",this.btnBlow.classList.toggle("is-blowing",e==="blowing"),this.btnBlow.setAttribute("aria-disabled",String(e!=="lit")),this.btnBlow.textContent=e==="lit"?"吹蜡烛":e==="blowing"?"吹气中…":"已吹灭",this.btnBlow.dataset.state=e),this.btnCut){const l=e==="out"&&!i&&!s&&r<o;this.btnCut.classList.toggle("is-locked",!l),this.btnCut.classList.toggle("is-ready",l),this.btnCut.setAttribute("aria-disabled",String(!l)),this.btnCut.dataset.state=s?"restoring":i?"slicing":l?"ready":e!=="out"?"need-blow":"done",this.btnCut.title=s?"蛋糕正在复原… (C)":e!=="out"?"先吹灭蜡烛再切蛋糕 (C)":`切下一块蛋糕（已切 ${r}/${o} 块） (C)`}if(this.btnRestore){const l=r>0||s,c=s||i;this.btnRestore.classList.toggle("hidden",!l),this.btnRestore.classList.toggle("is-busy",s),this.btnRestore.classList.toggle("is-locked",i&&!s),this.btnRestore.setAttribute("aria-disabled",String(c)),this.btnRestore.textContent=s?"复原中…":"复原蛋糕",this.btnRestore.title=s?"蛋糕正在复原回整块…":i?"等这一块切好再复原蛋糕 (U)":"把已切出的蛋糕块复原回整块蛋糕 (U)",this.btnRestore.dataset.state=s?"restoring":i?"slicing-locked":r>0?"ready":"hidden"}this.btnRelight&&(this.btnRelight.classList.toggle("hidden",e==="lit"),this.btnRelight.disabled=e==="lit",this.btnRelight.dataset.state=e),document.body.dataset.cakeCandles=e,document.body.dataset.cakeCuts=String(r),document.body.dataset.cakeSlicing=String(i),document.body.dataset.cakeRestoring=String(s)}handleCandleState(t){var e;this.syncCakeUI(),t==="blowing"?this._hideBanner():t==="out"?(this._showBanner(HS,3600),(e=this.sound)==null||e.playFireworkEvent("chime")):t==="lit"&&this._hideBanner()}handleSliceStart(t,e){this.syncCakeUI(),this._hideBanner(),this._showToast(`正在切第 ${e} 块蛋糕…`,1500)}handleSliceComplete(t,e){var s,r,o,a,l;this.syncCakeUI(),(s=this.sound)==null||s.playSfx("theme"),!!((o=(r=this.experience.photoWall)==null?void 0:r.items)!=null&&o.some(c=>c.dataUrl)&&((l=(a=this.experience.photoWall)==null?void 0:a.hasVisiblePhotos)!=null&&l.call(a)))&&this.experience.mode==="TREE"&&!this.experience.photoFireworks.playing?(this._showBanner(`切下第 ${t} 块蛋糕 · 照片烟花为你绽放`,3e3),this._showToast("切下蛋糕 · 照片烟花秀开始啦",2600),this.startFireworks()):this._showBanner(`切下第 ${t} 块蛋糕 · 分你一块甜`,3e3)}async _onBlowClick(){const t=this.experience;if(t.candleState!=="lit"){this._showToast(t.candleState==="out"?"蜡烛已经吹灭啦，可以切蛋糕了":"蜡烛正在熄灭…",1800);return}if(this._blowDetector){this._blowDirect=!0,this._blowDetector.cancel();return}const e=new nT({timeoutMs:1500,requireMs:200,threshold:.055});this._blowDetector=e,this._blowDirect=!1,this._showToast("对着麦克风吹气，或再点一次「吹蜡烛」直接吹灭",2200);let i;try{i=await e.listen()}catch{i={detected:!1,reason:"error"}}if(this._blowDetector=null,t.candleState!=="lit")return;const s=this._blowDirect;this._blowDirect=!1,this._triggerBlowOut(i!=null&&i.detected?"mic-blow":s?"button-double-click":`fallback:${(i==null?void 0:i.reason)||"unknown"}`)}_triggerBlowOut(t="button"){var i;const e=this.experience.blowCandles();return e!=null&&e.started?(this._lastBlowVia=t,this._showToast("正在吹蜡烛…",1e3),(i=this.sound)==null||i.playSfx("blow"),this.syncCakeUI(),!0):!1}blowCandlesNow(){return this.experience.candleState!=="lit"?!1:this._triggerBlowOut("direct")}_onCutClick(){var i,s;const t=this.experience;if(this.tapFireworksActive)return this._showToast("烟花绽放中，稍后再切蛋糕吧",1800),!1;if(t.photoFireworks.playing||t.fireworkCountdown)return this._showToast("烟花秀结束后再切蛋糕吧",1800),!1;if(t.restoreAnim)return this._showToast("正在复原蛋糕…",1400),!1;if(t.mode!=="TREE")return this._showToast("回到生日蛋糕形态再切蛋糕哦",1800),!1;if(t.candleState!=="out")return this._showToast("先吹灭蜡烛，再切蛋糕哦",2e3),!1;if(t.sliceAnim)return this._showToast("正在切蛋糕…",1200),!1;if(t.slicesStarted>=(((i=t.sliceOrder)==null?void 0:i.length)??5))return this._showToast("蛋糕已经全部分享完啦",1800),!1;const e=t.cutCake();return e!=null&&e.ok&&((s=this.sound)==null||s.playSfx("cut"),this.syncCakeUI()),!!(e!=null&&e.ok)}tryCutCake(){return this._onCutClick()}_onRelightClick(){var t;return this.experience.relightCandles()?((t=this.sound)==null||t.playSfx("theme"),this._hideBanner(),this._showToast("蜡烛重新点亮啦",1800),this.syncCakeUI(),!0):!1}relightCandlesNow(){return this._onRelightClick()}getLastBlowVia(){return this._lastBlowVia}handleRestoreStart(){this._hideBanner(),this.syncCakeUI()}handleCakeRestored(){var t;this.syncCakeUI(),this._showBanner("蛋糕已复原",2200),this._showToast("蛋糕已复原",2e3),(t=this.sound)==null||t.playSfx("theme")}_onRestoreClick(){var i;const t=this.experience;if(this.tapFireworksActive)return this._showToast("烟花绽放中，稍后再复原蛋糕吧",1800),!1;if(t.photoFireworks.playing||t.fireworkCountdown)return this._showToast("烟花秀结束后再复原蛋糕吧",1800),!1;if(t.mode!=="TREE")return this._showToast("回到生日蛋糕形态再复原蛋糕哦",1800),!1;if(t.restoreAnim)return this._showToast("正在复原蛋糕…",1200),!1;if(t.sliceAnim)return this._showToast("等这一块切好再复原蛋糕哦",1600),!1;if((t.cutCount??0)<=0)return this._showToast("还没有切出的蛋糕块",1600),!1;const e=t.restoreCake();return e!=null&&e.ok?(this._showToast("正在复原蛋糕…",1200),(i=this.sound)==null||i.playSfx("gather"),this.syncCakeUI(),!0):!1}restoreCakeNow(){return this._onRestoreClick()}handleTapProgress(t){if(!t||t.triggered||t.cooling)return;const e=t.remaining??0;t.count>=3&&e>0&&this._showToast(`再点 ${e} 次，触发蛋糕烟花秀`,1100)}handleTapFireworks(){const t=this.experience;return this.tapFireworksActive?(this._showToast("烟花正在绽放，稍后再连点蛋糕吧",1600),!1):t.photoFireworks.playing||t.fireworkCountdown?(this._showToast("烟花秀进行中，结束后再连点蛋糕试试吧",2e3),!1):t.sliceAnim||t.restoreAnim?(this._showToast("等蛋糕切好再连点放烟花吧",1600),!1):!t.introCompleted||this.openingPlaying||this.poetryShowing?(this._showToast("稍等，开场祝福播放完再连点蛋糕放烟花吧",1800),!1):this._startTapFireworks()}_startTapFireworks(){var e,i;const t=this.experience;return t.mode!=="TREE"&&(t.setMode("TREE"),this.syncModeUI(),(e=this.sound)==null||e.playSfx("gather")),this.tapFireworksActive=!0,this.tapFireworksCount=(this.tapFireworksCount||0)+1,this._setFinaleActive(!0),this._showToast("连点成功 · 许愿烟花绽放！",1600),(i=this.sound)==null||i.playSfx("theme"),this.finale.play(this.blessing,()=>{this.tapFireworksActive=!1,this._setFinaleActive(!1),this._hideBanner()},{standalone:!0,placement:"upper"}),!0}_cancelTapFireworks(){this.tapFireworksActive&&(this.tapFireworksActive=!1,this.finale.cancel(),this._setFinaleActive(!1))}cancelTapFireworks(){this._cancelTapFireworks()}triggerTapFireworks(){return this.handleTapFireworks()}_showToast(t,e=2600){!this.hintEl||!t||(clearTimeout(this._hintTipTimer),this._autoplayHintActive=!1,this.hintEl.textContent=t,this.hintEl.classList.add("is-toast"),this._hintTipTimer=setTimeout(()=>{var i;this._autoplayHintActive=!1,this.hintEl.classList.remove("is-toast"),(i=this._updateHintText)==null||i.call(this)},e))}showAutoplayHint(){var t;(t=this.sound)!=null&&t.isPendingUnlock&&(this._showToast("音乐已默认开启 · 点击任意处开始播放",4200),this._autoplayHintActive=!0)}_showFullscreenFallbackTip(){const t=(navigator==null?void 0:navigator.userAgent)||"",e=/MicroMessenger/i.test(t)?"微信内不支持网页全屏，请点右上角「···」用浏览器打开":/iPhone|iPod/i.test(t)?"iPhone 浏览器不支持按钮全屏，可「添加到主屏幕」或隐藏工具栏":"当前浏览器不支持网页全屏";this._showToast(e,4500)}applyThemeUI(t){const e=si[t];if(!e)return;const i=document.documentElement.style;i.setProperty("--accent",e.accent),i.setProperty("--accent-soft",e.accentSoft),i.setProperty("--greeting-color",e.textColor),i.setProperty("--greeting-shadow",e.textShadow);for(const[s,r]of this.themeButtons)r.classList.toggle("active",s===t)}syncRotateUI(){const t=this.experience.autoRotate;this.btnRotate.textContent=t?"❚❚":"▶",this.btnRotate.setAttribute("aria-label",t?"暂停自动旋转":"继续自动旋转")}syncModeUI(){const t=this.experience.mode==="SCATTER",e=this.experience.mode==="FOCUS",i=t||e;this._syncGreetingVisibility(),i&&this.openingPlaying&&this.cancelIntroPoetry(),this.modeLabel.textContent=t?"聚成蛋糕":"星愿星海",this.btnMode.classList.toggle("active",i)}_syncGreetingVisibility(){var e,i;const t=this.experience.mode!=="TREE"||this.experience.photoFireworks.hasPhotos;t&&this.editingGreeting&&this._finishEditGreeting(!0),this.greetingEl.inert=t,this.greetingEl.classList.toggle("greeting-hidden",t),(e=this.greetingSub)==null||e.classList.toggle("greeting-hidden",t),(i=this.wishesEl)==null||i.classList.toggle("is-hidden",t)}updateStatus({count:t,ms:e,mode:i,theme:s,fps:r}){const o=i==="SCATTER"?"星愿星海":i==="FOCUS"?"照片聚焦":"生日蛋糕",a=r?` · ${r} FPS`:"",l=e!==void 0?` · ${e} ms`:"";this.statusEl.textContent=`${t.toLocaleString()} 粒子 · ${s} · ${o}${a}${l}`}syncPhotoFireworksUI(t,e){this.btnPhotoFireworks.classList.toggle("active",t),this.btnPhotoFireworks.setAttribute("aria-pressed",String(t)),this.btnPhotoFireworks.textContent=t?"停止烟花":"烟花秀",t&&this._cancelTapFireworks(),this._syncGreetingVisibility(),!t&&this.plainFireworksActive&&(this.plainFireworksActive=!1,this.finale.cancel(),this._setFinaleActive(!1)),e&&(this.openPhotoModal(),this._setPhotoModalStatus("这些照片暂时无法读取，烟花秀没有播放。"))}playFireworksWithoutPhotos(t){var e;this.plainFireworksActive=!0,(e=this._setFinaleActive)==null||e.call(this,!0),this.finale.play(this.blessing,()=>{var i;(i=this._setFinaleActive)==null||i.call(this,!1),t==null||t()},{standalone:!0})}async _loadStoredPhotos(){if(!this.photoStore)return;await this.photoStore.init();const t=await this.photoStore.getAll();for(const e of t)this.experience.photoWall.addPhoto(e);this.refreshPhotoUI()}_setPhotoModalStatus(t){this.photoModalStatus&&(this.photoModalStatus.textContent=t||"",this.photoModalStatus.classList.toggle("hidden",!t))}refreshPhotoUI(){var i,s,r;const t=this.experience.photoWall.items,e=t.length;if(this.photoBadge.textContent=String(e),this.photoBadge.classList.toggle("hidden",e===0),this.photoModalTitle&&(this.photoModalTitle.textContent=this.shared?"星河照片挂件":`星河照片挂件（${e} / ${en}）`),this.shared||(this.btnPhotoUpload&&(this.btnPhotoUpload.disabled=e>=en),e>=en&&!((i=this.photoModalStatus)!=null&&i.textContent)?this._setPhotoModalStatus(`每位用户最多上传 ${en} 张照片，如需更换请先删除已有照片。`):e<en&&((r=(s=this.photoModalStatus)==null?void 0:s.textContent)!=null&&r.includes("如需更换请先删除"))&&this._setPhotoModalStatus("")),this.photoGrid.innerHTML="",!e){const o=document.createElement("div");o.className="photo-empty",o.textContent="暂无挂件照片，点击「上传照片」即可添加到生日蛋糕。",this.photoGrid.appendChild(o);return}for(const o of t){const a=document.createElement("div");a.className="photo-thumb-card",a.title="点击在 3D 场景中聚焦观赏";const l=document.createElement("img");l.src=o.dataUrl,l.alt="照片挂件";const c=document.createElement("button");c.type="button",c.className="photo-thumb-del",c.textContent="×",c.title="删除照片",c.addEventListener("click",async h=>{var u;h.stopPropagation(),await((u=this.photoStore)==null?void 0:u.remove(o.id)),this.experience.photoWall.removePhoto(o.id),this.experience.focusedPhotoId===o.id&&this.experience.exitFocus(),this.refreshPhotoUI()}),a.addEventListener("click",()=>{this.experience.photoWall.visible||this.experience.photoWall.setVisible(!0),this.closePhotoModal(),this.experience.focusPhoto(o.id),this.syncModeUI()}),a.appendChild(l),this.shared||a.appendChild(c),this.photoGrid.appendChild(a)}}openPhotoModal(){this._setPhotoModalStatus(""),this.refreshPhotoUI(),this.photoModal.classList.remove("hidden")}closePhotoModal(){this.photoModal.classList.add("hidden")}setCamCollapsed(t){var e,i;this.camCollapsed=!!t,(e=this.camHud)==null||e.classList.toggle("is-collapsed",this.camCollapsed),(i=this.handController)==null||i.setPreviewVisible(!this.camCollapsed),this.btnCamCollapse&&(this.btnCamCollapse.textContent=this.camCollapsed?"展开":"收起",this.btnCamCollapse.setAttribute("aria-label",this.camCollapsed?"展开摄像头画面":"收起摄像头画面"))}handleCamState({active:t,loading:e,message:i,error:s,progress:r}){var a;const o=!!t;this.btnCam.classList.toggle("active",o),document.body.classList.toggle("gesture-active",o),this.experience.setGesturePerformanceMode(o),o?(a=this.handController)==null||a.setPreviewVisible(!this.camCollapsed):this.updateReticle({visible:!1}),t||e||s?this.camHud.classList.remove("hidden"):this.camHud.classList.add("hidden"),this.camProgress&&this.camProgressBar&&(e&&typeof r=="number"?(this.camProgress.classList.remove("hidden"),this.camProgressBar.style.width=`${Math.max(4,Math.min(100,r))}%`):(this.camProgress.classList.add("hidden"),this.camProgressBar.style.width="0%")),s?(this.setCamCollapsed(!1),this.camError.textContent=s,this.camError.classList.remove("hidden"),this.gestureBadge.textContent="手势不可用",this.gestureBadge.classList.remove("active")):(this.camError.classList.add("hidden"),i&&(this.gestureBadge.textContent=i))}handleGestureLabel(t,e){this.gestureBadge.textContent=t,this.gestureBadge.classList.toggle("active",!!e),e||this.updateReticle({visible:!1})}updateReticle({visible:t,x:e=.5,y:i=.5,locked:s=!1,pinching:r=!1}){if(!this.handReticle)return;const o=this._lastReticle;if(!t){if(!o.visible)return;o.visible=!1,o.locked=!1,o.pinching=!1,this.handReticle.classList.add("hidden"),this.handReticle.classList.remove("is-locked","is-pinching");return}o.visible||this.handReticle.classList.remove("hidden");const a=!!s;a!==o.locked&&(this.handReticle.classList.toggle("is-locked",a),o.locked=a);const l=!!r;l!==o.pinching&&(this.handReticle.classList.toggle("is-pinching",l),o.pinching=l);const c=(e*this.viewportW).toFixed(1),h=(i*this.viewportH).toFixed(1);(!o.visible||c!==o.px||h!==o.py)&&(this.handReticle.style.translate=`calc(${c}px - 50%) calc(${h}px - 50%)`,o.px=c,o.py=h),o.visible=!0}_beginEditGreeting(){if(this.shared||this.editingGreeting)return;this.editingGreeting=!0,this.savedGreeting=this.greetingEl.textContent.trim()||Qa,this.greetingEl.contentEditable="true",this.greetingEl.focus();const t=window.getSelection(),e=document.createRange();e.selectNodeContents(this.greetingEl),t.removeAllRanges(),t.addRange(e)}_finishEditGreeting(t){if(this.editingGreeting)if(this.editingGreeting=!1,this.greetingEl.contentEditable="false",t){const e=this.greetingEl.textContent.replace(/\s+/g," ").trim();this.savedGreeting=e||Qa,this.greetingEl.textContent=this.savedGreeting,localStorage.setItem(s0,this.savedGreeting)}else this.greetingEl.textContent=this.savedGreeting}syncFullscreenUI(){if(!this.btnFull)return;const t=!!Xr();this.btnFull.classList.toggle("active",t),this.btnFull.textContent=t?"退出全屏":"全屏",this.btnFull.setAttribute("aria-label",t?"退出全屏":"切换全屏")}syncSoundUI(){var r,o,a,l,c,h;const t=!!((r=this.sound)!=null&&r.isPlaying),e=!!((o=this.sound)!=null&&o.isPendingUnlock),i=t||e,s=((l=(a=this.sound)==null?void 0:a.currentTrack)==null?void 0:l.name)||"";this.btnSound&&(this.btnSound.classList.toggle("active",t),this.btnSound.classList.toggle("pending",e),this.btnSound.setAttribute("aria-pressed",String(i)),this.btnSound.setAttribute("aria-label",t?"关闭音乐与音效":e?"音乐已默认开启，点击开始播放":"开启音乐与音效"),this.btnSound.title=e?`音乐已默认开启，点击开始播放${s?` · ${s}`:""} (M)`:`${t?"关闭":"开启"}音乐与音效${s?` · ${s}`:""} (M)`),t&&this._autoplayHintActive&&((c=this.hintEl)!=null&&c.classList.contains("is-toast"))&&(this._autoplayHintActive=!1,clearTimeout(this._hintTipTimer),this.hintEl.classList.remove("is-toast"),(h=this._updateHintText)==null||h.call(this)),this.btnMusicNext&&(this.btnMusicNext.title=`切换内置生日曲目${s?`：${s}`:""} (N)`)}async _switchTrack(){var t;await((t=this.sound)==null?void 0:t.nextTrack())}_toggleFullscreen(){if(Xr()){K0();return}if(!j0()){this._showFullscreenFallbackTip();return}$0().then(t=>{t||this._showFullscreenFallbackTip()})}setToolbarHidden(t){const e=this.btnToolbarHide.closest(".toolbar"),i=t?e.contains(document.activeElement):document.activeElement===this.btnToolbarShow;this.toolbarHidden=!!t,e.inert=this.toolbarHidden,document.body.classList.toggle("toolbar-hidden",this.toolbarHidden),this.btnToolbarShow.classList.toggle("hidden",!this.toolbarHidden),i&&(t?this.btnToolbarShow:this.btnRotate).focus({preventScroll:!0})}startFireworks(){this.experience.photoFireworks.playing||(this._cancelTapFireworks(),this.experience.startPhotoFireworks()&&(this.cancelIntroPoetry(),(this.experience.mobile||this.viewportW<=820)&&this.setToolbarHidden(!0)))}_bindEvents(){var t,e,i,s,r,o,a,l,c,h,u,d,f,g,_,m,p,S,x,v,R,b,w,P,M,y,C,I,F,z,j,X,D;this.btnRotate.addEventListener("click",()=>{this.experience.setAutoRotate(!this.experience.autoRotate),this.syncRotateUI()}),(t=this.btnReplay)==null||t.addEventListener("click",()=>{this._cancelTapFireworks(),this.experience.replayIntro(),this.syncModeUI()}),this.btnMode.addEventListener("click",()=>{var G;const A=this.experience.mode==="TREE"?"SCATTER":"TREE";this._cancelTapFireworks(),this.experience.setMode(A),this.syncModeUI(),(G=this.sound)==null||G.playSfx(A==="SCATTER"?"explode":"gather")}),this.btnPhotoFireworks.addEventListener("click",()=>{if(this.experience.photoFireworks.playing){this.experience.photoFireworks.stop();return}this.startFireworks()}),(e=this.btnBlow)==null||e.addEventListener("click",()=>this._onBlowClick()),(i=this.btnCut)==null||i.addEventListener("click",()=>this._onCutClick()),(s=this.btnRestore)==null||s.addEventListener("click",()=>this._onRestoreClick()),(r=this.btnRelight)==null||r.addEventListener("click",()=>this._onRelightClick()),this.selectQuality.addEventListener("change",A=>{this.experience.setQuality(A.target.value)}),this.btnCam.addEventListener("click",()=>{this.handController.toggle()}),(o=this.btnCamCollapse)==null||o.addEventListener("click",()=>{this.setCamCollapsed(!this.camCollapsed)}),this.btnCamClose.addEventListener("click",()=>{this.handController.stop()}),(a=this.btnPhotos)==null||a.addEventListener("click",()=>this.openPhotoModal()),(l=this.btnBlessing)==null||l.addEventListener("click",()=>this.openBlessingModal()),(c=this.poetryLetter)==null||c.addEventListener("click",()=>this.openBlessingModal()),(h=this.btnBlessingClose)==null||h.addEventListener("click",()=>this.closeBlessingModal()),(u=this.btnBlessingCancel)==null||u.addEventListener("click",()=>this.closeBlessingModal()),(d=this.blessingModal)==null||d.addEventListener("click",A=>{A.target===this.blessingModal&&this.closeBlessingModal()}),(f=this.btnBlessingReset)==null||f.addEventListener("click",()=>{this.inputBlessingTo.value=Ni.to,this.inputBlessingBody.value=Ni.lines.join(`
`),this.inputBlessingSender.value="",this.inputBlessingFirework.value=""}),(g=this.btnBlessingSave)==null||g.addEventListener("click",()=>{const A=this.inputBlessingTo.value.trim(),G=this.inputBlessingBody.value.split(/\r?\n/).map(V=>V.trim()).filter(Boolean);this.blessing={...A||G.length?{to:A,lines:G}:Ni,sender:this.inputBlessingSender.value.trim(),fireworkText:this.inputBlessingFirework.value.trim()},localStorage.setItem(r0,JSON.stringify(this.blessing)),this._updateGreetingSub(),this.closeBlessingModal(),this.experience.mode!=="TREE"&&this.experience.setMode("TREE"),this.experience.introCompleted&&this.playIntroPoetry()}),(_=this.btnLetter)==null||_.addEventListener("click",()=>{this._hasLetter()?this.openLetterRead():this.openLetterModal()}),(m=this.btnLetterEdit)==null||m.addEventListener("click",()=>{this.closeLetterRead(),this.openLetterModal()}),(p=this.btnLetterClose)==null||p.addEventListener("click",()=>this.closeLetterModal()),(S=this.btnLetterCancel)==null||S.addEventListener("click",()=>this.closeLetterModal()),(x=this.letterModal)==null||x.addEventListener("click",A=>{A.target===this.letterModal&&this.closeLetterModal()}),(v=this.btnLetterReset)==null||v.addEventListener("click",()=>{var A;this.inputLetterTo.value="",this.inputLetterBody.value="",this.inputLetterSender.value="",(A=this.inputLetterBody)==null||A.focus()}),(R=this.btnLetterSave)==null||R.addEventListener("click",()=>{this.letter=this._normalizeLetter({to:this.inputLetterTo.value.trim(),body:this.inputLetterBody.value.replace(/\r\n/g,`
`).trim(),sender:this.inputLetterSender.value.trim()});try{localStorage.setItem(o0,JSON.stringify(this.letter))}catch{}this.closeLetterModal(),this.refreshLetterEntry(),this._showToast(this._hasLetter()?"信已写好，点右下角「拆开信」看看":"信件已清空",2200)}),(b=this.letterEntry)==null||b.addEventListener("click",()=>this.openLetterRead()),(w=this.btnLetterReadClose)==null||w.addEventListener("click",()=>this.closeLetterRead()),(P=this.letterReadModal)==null||P.addEventListener("click",A=>{A.target===this.letterReadModal&&this.closeLetterRead()}),(M=this.btnPhotoClose)==null||M.addEventListener("click",()=>this.closePhotoModal()),(y=this.photoModal)==null||y.addEventListener("click",A=>{A.target===this.photoModal&&this.closePhotoModal()}),(C=this.btnPhotoUpload)==null||C.addEventListener("click",()=>this.photoInput.click()),(I=this.photoInput)==null||I.addEventListener("change",async A=>{var q;const G=Array.from(A.target.files||[]);if(A.target.value="",!G.length)return;const V=Math.max(0,en-this.experience.photoWall.items.length);if(V<=0){this._setPhotoModalStatus(`每位用户最多上传 ${en} 张照片，请先删除部分照片后再上传。`),this.refreshPhotoUI();return}const Z=G.slice(0,V),ot=G.length-Z.length;let pt=0;for(const J of Z){if(this.experience.photoWall.items.length>=en)break;try{const it=await Od(J),et={id:`photo-${Date.now()}-${Math.random().toString(36).slice(2,7)}`,...it};await((q=this.photoStore)==null?void 0:q.add(et)),this.experience.photoWall.addPhoto(et),pt++}catch(it){console.warn("Upload photo skipped:",it)}}ot>0?this._setPhotoModalStatus(`每位用户最多上传 ${en} 张照片，已添加前 ${pt} 张（超出 ${ot} 张未导入）。`):this._setPhotoModalStatus(""),this.experience.photoWall.visible||this.experience.photoWall.setVisible(!0),this.refreshPhotoUI()}),(F=this.btnPhotoClear)==null||F.addEventListener("click",async()=>{var A;await((A=this.photoStore)==null?void 0:A.clear()),this.experience.photoWall.clear(),this.experience.mode==="FOCUS"&&this.experience.exitFocus(),this._setPhotoModalStatus(""),this.refreshPhotoUI()}),this.btnReset.addEventListener("click",()=>{var G;const A=this.experience.mode;this.experience.resetView(),this.syncModeUI(),A!=="TREE"&&((G=this.sound)==null||G.playSfx("gather"))}),this.btnFull.addEventListener("click",()=>this._toggleFullscreen()),document.addEventListener("fullscreenchange",()=>this.syncFullscreenUI()),document.addEventListener("webkitfullscreenchange",()=>this.syncFullscreenUI()),(z=this.btnToolbarHide)==null||z.addEventListener("click",()=>this.setToolbarHidden(!0)),(j=this.btnToolbarShow)==null||j.addEventListener("click",()=>this.setToolbarHidden(!1)),(X=this.btnSound)==null||X.addEventListener("click",()=>{var A;return(A=this.sound)==null?void 0:A.toggle()}),(D=this.btnMusicNext)==null||D.addEventListener("click",()=>this._switchTrack()),this.greetingEl.addEventListener("click",()=>this._beginEditGreeting()),this.greetingEl.addEventListener("blur",()=>this._finishEditGreeting(!0)),this.greetingEl.addEventListener("keydown",A=>{A.key==="Enter"?(A.preventDefault(),this._finishEditGreeting(!0)):A.key==="Escape"&&(A.preventDefault(),this._finishEditGreeting(!1))}),document.addEventListener("keydown",A=>{var Z,ot,pt,q,J;if(this.editingGreeting||document.getElementById("tree-share-dialog").open)return;if(A.key==="Escape"){if(this.blessingModal&&!this.blessingModal.classList.contains("hidden")){this.closeBlessingModal();return}if(!this.photoModal.classList.contains("hidden")){this.closePhotoModal();return}if(this.experience.photoFireworks.playing){this.experience.photoFireworks.stop();return}this.experience.mode==="FOCUS"&&(this.experience.exitFocus(),this.syncModeUI());return}const G=(Z=document.activeElement)==null?void 0:Z.tagName;if(["INPUT","TEXTAREA","SELECT"].includes(G))return;const V=A.key.toLowerCase();if(A.code==="Space"){if(G==="BUTTON"&&document.activeElement.matches(":focus-visible"))return;A.preventDefault(),this.experience.setAutoRotate(!this.experience.autoRotate),this.syncRotateUI()}else if(V==="x"||V==="2"){const it=this.experience.mode==="TREE"?"SCATTER":"TREE";this._cancelTapFireworks(),this.experience.setMode(it),this.syncModeUI(),(ot=this.sound)==null||ot.playSfx(it==="SCATTER"?"explode":"gather")}else if(V==="t"||V==="1"){const it=this.experience.mode;this._cancelTapFireworks(),this.experience.setMode("TREE"),this.syncModeUI(),it!=="TREE"&&((pt=this.sound)==null||pt.playSfx("gather"))}else if(V==="r"){const it=this.experience.mode;this._cancelTapFireworks(),this.experience.resetView(),this.syncModeUI(),it!=="TREE"&&((q=this.sound)==null||q.playSfx("gather"))}else V==="i"?(this._cancelTapFireworks(),this.experience.replayIntro(),this.syncModeUI()):V==="u"?this._onRestoreClick():V==="g"?this.experience.photoWall.hasVisiblePhotos()?(this.experience.grabNearestPhoto(0,0),this.syncModeUI()):this.openPhotoModal():V==="b"?this._onBlowClick():V==="c"?this._onCutClick():V==="l"?this._onRelightClick():V==="f"?this._toggleFullscreen():V==="h"?this.setToolbarHidden(!this.toolbarHidden):V==="m"?(J=this.sound)==null||J.toggle():V==="n"&&this._switchTrack()})}}const oT=[{id:"housemenSummer",name:"🌾 十个勤天 - 后陡门的夏",file:"./audio/music/housemen-summer.mp3"},{id:"easonZuijiasunyou",name:"🎤 陈奕迅 - 最佳损友",file:"./audio/music/eason-zuijiasunyou.mp3"},{id:"easonShiNian",name:"🎤 陈奕迅 - 十年",file:"./audio/music/eason-shinian.mp3"},{id:"easonRenwoxing",name:"🎤 陈奕迅 - 任我行",file:"./audio/music/eason-renwoxing.mp3"},{id:"easonDagenv",name:"🎤 陈奕迅 - 大个女",file:"./audio/music/eason-dagenv.mp3"}],aT=[{id:"happyBirthdayMusicBox",name:"🎂 Happy Birthday Music Box",tempoMs:240,sleighBell:!0,melody:[523.25,523.25,587.33,0,523.25,0,698.46,0,659.25,0,0,0,0,0,523.25,523.25,587.33,0,523.25,0,783.99,0,0,0,698.46,0,0,0,0,0,523.25,523.25,1046.5,0,880,0,698.46,0,659.25,0,587.33,0,0,0,0,0,932.33,932.33,880,0,698.46,0,783.99,0,0,0,698.46,0,0,0,0,0,0,0],chords:[[349.23,440,523.25],[349.23,440,523.25],[261.63,329.63,392],[349.23,440,523.25],[349.23,440,523.25],[261.63,329.63,392],[233.08,293.66,349.23],[349.23,440,523.25]],bass:[174.61,174.61,130.81,174.61,174.61,130.81,116.54,174.61]}],Fs=[...oT,...aT],lT="./audio/fireworks/",cT={lift:["lift1.mp3","lift2.mp3","lift3.mp3"],burst:["burst1.mp3","burst2.mp3"],burstSmall:["burst-sm-1.mp3","burst-sm-2.mp3"],crackle:["crackle1.mp3"],crackleSmall:["crackle-sm-1.mp3"]},dh=(n,t,e)=>Math.max(t,Math.min(e,n)),hT="data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQQAAAAAAAAA";function uT(n,t){return new Promise((e,i)=>{const s=n.decodeAudioData(t,e,i);s&&typeof s.then=="function"&&s.then(e,i)})}class dT{constructor(t={}){this.onChange=t.onChange||(()=>{}),this.enabled=!0,this.readyToPlay=!t.deferStart,this.currentTrackIdx=0,this.noteStep=0,this.musicTimer=0,this.suspendedByPage=!1,this.ctx=null,this.masterGain=null,this.musicGain=null,this.sfxGain=null,this.noiseBuffer=null,this.samples={lift:[],burst:[],burstSmall:[],crackle:[],crackleSmall:[]},this._samplesPromise=null,this._preloadTimer=0,this._duckRestoreTimer=0,this._lastLiftMs=0,this.lastSparkMs=0,this.sparkIndex=0,this._iosHtmlAudio=null,this.fileAudio=null,this.fileAudioSource=null,this.fileAudioTrack="",this.noticeHandler=null,this.noticeLog=[],this.lastNotice="",this._fileTrackFailed=new Set,this._announceNextTrack=!1,this._filePlayToken=0,this._skipGuard=!1,this._fileBlobUrls=new Map,this._fileBlobPending=new Map,this._fileStartingTrack=null,this._prefetchScheduledFor=null}setNoticeHandler(t){this.noticeHandler=typeof t=="function"?t:null}get failedFileTrackIds(){return[...this._fileTrackFailed]}_notify(t,e=null){var i;if(t){this.lastNotice=t,this.noticeLog.push(t),this.noticeLog.length>30&&this.noticeLog.shift();try{(i=this.noticeHandler)==null||i.call(this,t,e)}catch{}}}_fileNoticeName(t){const i=String((t==null?void 0:t.file)||"").split("/").pop()||"歌曲",s=String((t==null?void 0:t.name)||"").replace(/^[^\u4e00-\u9fa5A-Za-z0-9]+/,"").replace(/^陈奕迅\s*[-－—]\s*/,"").trim();return s&&/[\u4e00-\u9fa5]/.test(s)?`${s}.mp3`:i}_announceTrackStart(t){this._announceNextTrack&&(this._announceNextTrack=!1,this._notify(`正在播放：${t.name}`,t))}_resolveFileUrl(t){var i,s;const e=((i=globalThis.document)==null?void 0:i.baseURI)||((s=globalThis.location)==null?void 0:s.href)||"http://localhost/";try{return new URL(t.file,e).href}catch{return t.file}}_handleFileAudioFailure(t,e=""){t!=null&&t.file&&(this._fileTrackFailed.has(t.id)||this.currentTrack===t&&(this._fileTrackFailed.add(t.id),this.stopMusicPlayback(),this._notify(`未找到 ${this._fileNoticeName(t)}，已跳过`,t),this._skipToPlayableAfter()))}_skipToPlayableAfter(){if(!this._skipGuard){this._skipGuard=!0;try{const t=Fs.length;let e=this.currentTrackIdx;for(let i=1;i<=t;i++){e=(e+1)%t;const s=Fs[e];if(!(s.file&&this._fileTrackFailed.has(s.id))){this.currentTrackIdx=e,this.noteStep=0,this._skipGuard=!1,this.startMusicPlayback();return}}this.currentTrackIdx=0,this.noteStep=0,this._skipGuard=!1,this.startMusicPlayback()}finally{this._skipGuard=!1}}}get isPlaying(){const t=!!(this.musicTimer||this.fileAudio&&!this.fileAudio.paused);return!!(this.enabled&&this.ctx&&this.ctx.state==="running"&&!this.suspendedByPage&&t)}get isPendingUnlock(){return!!(this.enabled&&!this.suspendedByPage&&!this.isPlaying)}get currentTrack(){return Fs[this.currentTrackIdx]||Fs[0]}setOnChange(t){this.onChange=t||(()=>{})}_emitChange(){this.onChange(this.isPlaying)}_getAudioContextCtor(){return globalThis.AudioContext||globalThis.webkitAudioContext||null}_isIOS(){const t=globalThis.navigator;if(!t)return!1;const e=t.userAgent||"";return/iPhone|iPad|iPod/i.test(e)||t.platform==="MacIntel"&&(t.maxTouchPoints||0)>1}_configureAudioSession(){var t;try{const e=(t=globalThis.navigator)==null?void 0:t.audioSession;e&&e.type!=="playback"&&(e.type="playback")}catch{}}_primeIOSAudio(t){var e,i,s,r,o;if(!((e=globalThis.navigator)!=null&&e.audioSession)&&typeof globalThis.Audio=="function")try{if(!this._iosHtmlAudio){const l=new globalThis.Audio(hT);l.playsInline=!0,(i=l.setAttribute)==null||i.call(l,"playsinline",""),(s=l.setAttribute)==null||s.call(l,"webkit-playsinline",""),this._iosHtmlAudio=l}const a=(o=(r=this._iosHtmlAudio).play)==null?void 0:o.call(r);a&&typeof a.catch=="function"&&a.catch(()=>{})}catch{}if(t&&typeof t.createBuffer=="function"&&typeof t.createBufferSource=="function")try{const a=t.createBuffer(1,1,22050),l=t.createBufferSource();l.buffer=a,l.connect(t.destination),l.start(0)}catch{}}ensureAudio(){var t;if(!this.ctx){const e=this._getAudioContextCtor();if(!e)return null;this._configureAudioSession();const i=new e;this.ctx=i,(t=i.addEventListener)==null||t.call(i,"statechange",()=>{this.enabled&&this.readyToPlay&&i.state==="running"&&!this.suspendedByPage&&!this.musicTimer?this.startMusicPlayback():this._emitChange()}),this.masterGain=i.createGain(),this.masterGain.gain.value=.85,this.masterGain.connect(i.destination),this.musicGain=i.createGain(),this.musicGain.gain.value=.9,this.musicGain.connect(this.masterGain);const s=typeof i.createDynamicsCompressor=="function"?(()=>{const c=i.createDynamicsCompressor();return c.threshold.value=-10,c.knee.value=16,c.ratio.value=4,c.attack.value=.003,c.release.value=.18,c.connect(this.masterGain),c})():this.masterGain;this.sfxGain=i.createGain(),this.sfxGain.gain.value=.95,this.sfxGain.connect(s);const r=i.sampleRate||44100,o=Math.max(1,Math.floor(r*.2)),a=i.createBuffer(1,o,r),l=a.getChannelData(0);for(let c=0;c<o;c++)l[c]=Math.random()*2-1;this.noiseBuffer=a}return this.ctx}_scheduleFireworkPreload(){this._samplesPromise||this._preloadTimer||(this._preloadTimer=globalThis.setTimeout(()=>{this._preloadTimer=0,this.preloadFireworkSamples()},600))}preloadFireworkSamples(){if(this._samplesPromise)return this._samplesPromise;const t=this.ctx;if(!t||typeof t.decodeAudioData!="function"||typeof globalThis.fetch!="function")return Promise.resolve(this.samples);const e=[];for(const[i,s]of Object.entries(cT))for(const r of s)e.push(globalThis.fetch(lT+r).then(o=>o.ok?o.arrayBuffer():null).then(o=>o&&this.ctx?uT(this.ctx,o):null).then(o=>{o&&this.samples[i].push(o)}).catch(()=>{}));return this._samplesPromise=Promise.all(e).then(()=>this.samples),this._samplesPromise}_playSample(t,{pan:e=0,volume:i=.75,rateMin:s=.92,rateMax:r=1.1,delay:o=0}={}){const a=this.ctx,l=this.samples[t];if(!a||!this.sfxGain||!(l!=null&&l.length))return!1;const c=l[Math.floor(Math.random()*l.length)],h=a.createBufferSource();h.buffer=c,h.playbackRate&&(h.playbackRate.value=s+Math.random()*(r-s));const u=a.createGain();if(u.gain.value=i,h.connect(u),e&&typeof a.createStereoPanner=="function"){const d=a.createStereoPanner();d.pan.value=dh(e,-.85,.85),u.connect(d),d.connect(this.sfxGain)}else u.connect(this.sfxGain);return h.start(a.currentTime+o),!0}_duckMusic(){}playBellNote(t,e=.45,i=.14,s=0,r=this.musicGain,o=0){const a=this.ctx;if(!a||!t||!r)return[];const l=a.currentTime+s,c=a.createGain();if(c.gain.setValueAtTime(1e-4,l),c.gain.linearRampToValueAtTime(i,l+.008),c.gain.exponentialRampToValueAtTime(1e-4,l+e),o&&typeof a.createStereoPanner=="function"){const f=a.createStereoPanner();f.pan.value=dh(o,-.85,.85),c.connect(f),f.connect(r)}else c.connect(r);const h=a.createOscillator();h.type="sine",h.frequency.setValueAtTime(t,l),h.connect(c),h.start(l),h.stop(l+e+.02);const u=a.createOscillator();u.type="triangle",u.frequency.setValueAtTime(t*2,l);const d=a.createGain();return d.gain.value=.24,u.connect(d),d.connect(c),u.start(l),u.stop(l+e+.02),[h,u]}playWarmPad(t,e=1.9,i=.045){const s=this.ctx;if(!s||!this.musicGain||!(t!=null&&t.length))return;const r=s.currentTime,o=s.createBiquadFilter();o.type="lowpass",o.frequency.setValueAtTime(950,r);const a=s.createGain();a.gain.setValueAtTime(1e-4,r),a.gain.linearRampToValueAtTime(i,r+Math.min(.28,e*.2)),a.gain.exponentialRampToValueAtTime(1e-4,r+e),o.connect(a),a.connect(this.musicGain);for(const l of t){const c=s.createOscillator();c.type="triangle",c.frequency.setValueAtTime(l,r),c.connect(o),c.start(r),c.stop(r+e+.03)}}playSleighShaker(t=.065,e=.045){const i=this.ctx;if(!i||!this.musicGain||!this.noiseBuffer)return;const s=i.currentTime,r=i.createBufferSource();r.buffer=this.noiseBuffer;const o=i.createBiquadFilter();o.type="highpass",o.frequency.setValueAtTime(5800,s);const a=i.createGain();a.gain.setValueAtTime(e,s),a.gain.exponentialRampToValueAtTime(1e-4,s+t),r.connect(o),o.connect(a),a.connect(this.musicGain),r.start(s),r.stop(s+t+.01)}_canBlobBuffer(){var t;return typeof globalThis.window<"u"&&typeof globalThis.fetch=="function"&&typeof((t=globalThis.URL)==null?void 0:t.createObjectURL)=="function"}_fetchTrackBlob(t){const e=this._resolveFileUrl(t);if(this._fileBlobUrls.has(e))return Promise.resolve(this._fileBlobUrls.get(e));if(this._fileBlobPending.has(e))return this._fileBlobPending.get(e);const i=globalThis.fetch(e).then(s=>{if(!s.ok){const r=new Error("missing audio file");throw r.name="NotSupportedError",r}return s.blob()}).then(s=>{const r=globalThis.URL.createObjectURL(s);return this._fileBlobUrls.set(e,r),this._fileBlobPending.delete(e),r}).catch(s=>{throw this._fileBlobPending.delete(e),s});return this._fileBlobPending.set(e,i),i}_prefetchNextFileTrack(t){var i,s;if(!this._canBlobBuffer()||(s=(i=globalThis.navigator)==null?void 0:i.connection)!=null&&s.saveData)return;const e=Fs.length;for(let r=1;r<=e;r++){const o=Fs[(this.currentTrackIdx+r)%e];if(!(o!=null&&o.file))return;if(this._fileTrackFailed.has(o.id))continue;const a=this._resolveFileUrl(o);if(this._fileBlobUrls.has(a)||this._fileBlobPending.has(a))return;this._fetchTrackBlob(o).catch(()=>{});return}}_playFileTrackBuffered(t){var l;const e=++this._filePlayToken,i=this._resolveFileUrl(t);this._fileStartingTrack=t.id;const s=this._ensureFileAudio(t);if(!s){this._fileStartingTrack=null;return}const o=this._fileBlobUrls.get(i)||i;if(s.src!==o){this.fileAudioTrack=i,s.src=o;try{s.currentTime=0}catch{}}let a;try{a=(l=s.play)==null?void 0:l.call(s)}catch(c){a=Promise.reject(c)}a&&typeof a.then=="function"?a.then(()=>{e!==this._filePlayToken||this.currentTrack!==t||(this._fileStartingTrack=null,this._emitChange(),this._announceTrackStart(t),this._maybePrefetchNext(s))},c=>{if(!(e!==this._filePlayToken||this.currentTrack!==t)){if(this._fileStartingTrack=null,(c==null?void 0:c.name)==="NotAllowedError"){this._emitChange();return}this._handleFileAudioFailure(t,(c==null?void 0:c.name)||"play-rejected")}}):(this._fileStartingTrack=null,this._emitChange(),this._announceTrackStart(t),this._maybePrefetchNext(s))}_ensureFileAudio(t){var i,s,r,o,a,l,c;if(!this.ctx||typeof globalThis.Audio!="function")return null;if(!this.fileAudio){const h=new globalThis.Audio;h.loop=!1,h.preload="auto",h.playsInline=!0,h.volume=.9,(i=h.setAttribute)==null||i.call(h,"playsinline",""),(s=h.addEventListener)==null||s.call(h,"error",()=>{if(this.fileAudio!==h)return;const d=this.currentTrack;d!=null&&d.file&&this.fileAudioTrack===this._resolveFileUrl(d)&&this._handleFileAudioFailure(d,"media-error")}),(r=h.addEventListener)==null||r.call(h,"ended",()=>{if(this.fileAudio!==h)return;const d=this.currentTrack;d!=null&&d.file&&this.fileAudioTrack===this._resolveFileUrl(d)&&this.enabled&&this.nextTrack()});const u=()=>this._maybePrefetchNext(h);(o=h.addEventListener)==null||o.call(h,"progress",u),(a=h.addEventListener)==null||a.call(h,"canplaythrough",u),(l=h.addEventListener)==null||l.call(h,"timeupdate",u),(c=h.addEventListener)==null||c.call(h,"loadedmetadata",u),this.fileAudio=h}return this.fileAudio}_maybePrefetchNext(t=this.fileAudio){const e=this.currentTrack;if(!(e!=null&&e.file)||!t||this._prefetchScheduledFor===e.id)return;let i=0;try{const a=t.buffered;a&&a.length&&(i=a.end(a.length-1))}catch{}const s=Number(t.duration),r=Number.isFinite(s)&&s>0?i>=s-1.2:!1;(this._fileBlobUrls.has(this._resolveFileUrl(e))||r)&&(this._prefetchScheduledFor=e.id,this._prefetchNextFileTrack(e))}startMusicPlayback(){var i;if(this.stopMusicPlayback(),!this.enabled||!this.readyToPlay||this.suspendedByPage||!this.ctx||this.ctx.state!=="running")return;const t=this.currentTrack;if(t.file){if(this._fileTrackFailed.has(t.id)){this._skipToPlayableAfter();return}if(this._canBlobBuffer()){this._playFileTrackBuffered(t),this._scheduleFireworkPreload();return}const s=this._ensureFileAudio(t);if(s){const r=this._resolveFileUrl(t);if(this.fileAudioTrack!==r){this.fileAudioTrack=r,s.src=r;try{s.currentTime=0}catch{}}const o=++this._filePlayToken;let a;try{a=(i=s.play)==null?void 0:i.call(s)}catch(l){a=Promise.reject(l)}a&&typeof a.then=="function"?a.then(()=>{o!==this._filePlayToken||this.currentTrack!==t||(this._emitChange(),this._announceTrackStart(t))},l=>{if(!(o!==this._filePlayToken||this.currentTrack!==t)){if((l==null?void 0:l.name)==="NotAllowedError"){this._emitChange();return}this._handleFileAudioFailure(t,(l==null?void 0:l.name)||"play-rejected")}}):(this._emitChange(),this._announceTrackStart(t)),this._scheduleFireworkPreload();return}if(!Array.isArray(t.melody)||!t.melody.length)return}const e=()=>{if(!this.enabled||this.suspendedByPage||!this.ctx||this.ctx.state!=="running")return;const s=t.melody[this.noteStep%t.melody.length];if(s>0&&this.playBellNote(s,t.tempoMs/1e3*1.9,.14),this.noteStep%8===0){const r=Math.floor(this.noteStep%t.melody.length/8);this.playWarmPad(t.chords[r%t.chords.length],t.tempoMs*8/1e3,.045),this.playBellNote(t.bass[r%t.bass.length],t.tempoMs*6/1e3,.075)}t.sleighBell&&this.noteStep%2===0&&this.playSleighShaker(),this.noteStep++,this.noteStep>=t.melody.length&&(globalThis.clearInterval(this.musicTimer),this.musicTimer=0,globalThis.setTimeout(()=>{this.enabled&&!this.suspendedByPage&&this.currentTrack===t&&this.nextTrack()},Math.min(180,t.tempoMs)))};e(),this.musicTimer=globalThis.setInterval(e,t.tempoMs),this._scheduleFireworkPreload(),this._emitChange(),this._announceTrackStart(t)}stopMusicPlayback(){if(this._filePlayToken=(this._filePlayToken||0)+1,this._fileStartingTrack=null,this._prefetchScheduledFor=null,this.musicTimer&&(globalThis.clearInterval(this.musicTimer),this.musicTimer=0),this.fileAudio&&!this.fileAudio.paused)try{this.fileAudio.pause()}catch{}}playFireworkLaunch({pan:t=0,big:e=!1}={}){var r,o;if(!this.enabled||this.suspendedByPage||!this.ctx||this.ctx.state!=="running")return!1;this._samplesPromise||this.preloadFireworkSamples();const i=((o=(r=globalThis.performance)==null?void 0:r.now)==null?void 0:o.call(r))??Date.now();if(i-this._lastLiftMs<45)return!1;this._lastLiftMs=i;const s=this._playSample("lift",{pan:t,volume:e?.56:.42,rateMin:.9,rateMax:1.12});return s&&this._duckMusic(2.2),s}playFireworkBurst({pan:t=0,big:e=!1}={}){if(!this.enabled||this.suspendedByPage||!this.ctx||this.ctx.state!=="running")return!1;this._samplesPromise||this.preloadFireworkSamples();const i=e?"burst":"burstSmall",s=e?"burstSmall":"burst";if(this._playSample(i,{pan:t,volume:e?.95:.72,rateMin:.88,rateMax:1.1})||this._playSample(s,{pan:t,volume:e?.95:.72,rateMin:.88,rateMax:1.1})){if(this._duckMusic(2.6),e||Math.random()<.65){const o=e?"crackle":"crackleSmall",a=e?"crackleSmall":"crackle",l={pan:dh(t+(Math.random()-.5)*.35,-.85,.85),volume:e?.52:.34,rateMin:.92,rateMax:1.08,delay:.14+Math.random()*.12};this._playSample(o,l)||this._playSample(a,l)}return!0}return this.playSfx("firework"),!1}playSfx(t){if(!this.enabled||this.suspendedByPage)return;const e=this.ctx;if(!(!e||e.state!=="running"||!this.sfxGain)){if(t==="flip")this.playBellNote(1046.5,.24,.12,0,this.sfxGain),this.playBellNote(1318.5,.3,.12,.07,this.sfxGain);else if(t==="explode")[659.3,783.99,1046.5,1318.5,2093].forEach((i,s)=>{this.playBellNote(i,.42,.12,s*.055,this.sfxGain)});else if(t==="gather")[1568,1318.5,1046.5,659.3].forEach((i,s)=>{this.playBellNote(i,.38,.12,s*.06,this.sfxGain)});else if(t==="theme")[784,1046.5,1318.5,1568].forEach((i,s)=>{this.playBellNote(i,.35,.11,s*.055,this.sfxGain)});else if(t==="blow"){if(!this.noiseBuffer)return;const i=e.currentTime,s=e.createBufferSource();s.buffer=this.noiseBuffer;const r=e.createBiquadFilter();r.type="bandpass",r.frequency.setValueAtTime(1100,i),r.frequency.exponentialRampToValueAtTime(340,i+.5),r.Q.value=.8;const o=e.createGain();o.gain.setValueAtTime(1e-4,i),o.gain.linearRampToValueAtTime(.2,i+.08),o.gain.exponentialRampToValueAtTime(1e-4,i+.55),s.connect(r),r.connect(o),o.connect(this.sfxGain),s.start(i),s.stop(i+.6)}else if(t==="cut")[987.77,1174.66,1318.51,1567.98].forEach((i,s)=>{this.playBellNote(i,.28,.11,s*.045,this.sfxGain)});else if(t==="firework"){const i=e.currentTime,s=e.createOscillator();s.type="sine",s.frequency.setValueAtTime(210,i),s.frequency.exponentialRampToValueAtTime(48,i+.22);const r=e.createGain();r.gain.setValueAtTime(.24,i),r.gain.exponentialRampToValueAtTime(1e-4,i+.24),s.connect(r),r.connect(this.sfxGain),s.start(i),s.stop(i+.25),[1568,1975.5,2349.3].forEach((o,a)=>{this.playBellNote(o,.42,.12,.04+a*.055,this.sfxGain)})}}}playFireworkEvent(t,e={}){t==="launch"?this.playFireworkLaunch(e):t==="burst"?this.playFireworkBurst(e):t==="chime"&&this.playSfx("theme")}playSpark(){var i,s;if(!this.enabled||this.suspendedByPage||!this.ctx||this.ctx.state!=="running")return;const t=((s=(i=globalThis.performance)==null?void 0:i.now)==null?void 0:s.call(i))??Date.now();if(t-this.lastSparkMs<75)return;this.lastSparkMs=t;const e=[1046.5,1174.66,1318.51,1567.98,1760];this.playBellNote(e[this.sparkIndex++%e.length],.28,.08,0,this.sfxGain)}markSceneReady(){var t;if(!this.readyToPlay&&(this.readyToPlay=!0,!(!this.enabled||this.suspendedByPage))){if(((t=this.ctx)==null?void 0:t.state)==="running"){this.musicTimer||this.startMusicPlayback();return}this.unlock({fromGesture:!1})}}async unlock({fromGesture:t=!0}={}){if(!this.enabled||this.suspendedByPage)return!1;if(this.isPlaying)return!0;const e=this._isIOS();if(e&&!t&&!this.ctx)return!1;this._configureAudioSession();const i=this.ensureAudio();if(e&&t&&i&&i.state!=="running"&&this._primeIOSAudio(i),i&&i.state!=="running"&&i.state!=="closed"&&typeof i.resume=="function")try{await i.resume()}catch{}return!this.enabled||this.suspendedByPage?!1:(this.readyToPlay&&(i==null?void 0:i.state)==="running"&&!this.musicTimer&&this.startMusicPlayback(),this._emitChange(),this.isPlaying)}async nextTrack(){var t;if(this.fileAudio)try{this.fileAudio.currentTime=0}catch{}return this.currentTrackIdx=(this.currentTrackIdx+1)%Fs.length,this.noteStep=0,this.enabled=!0,this.readyToPlay=!0,this._announceNextTrack=!0,this.stopMusicPlayback(),await this.unlock({fromGesture:!0}),this.enabled&&((t=this.ctx)==null?void 0:t.state)==="running"&&!this.musicTimer&&this._fileStartingTrack!==this.currentTrack.id&&this.startMusicPlayback(),this._emitChange(),this.currentTrack}async toggle(){return this.isPlaying?(this.enabled=!1,this.stopMusicPlayback(),this._emitChange(),!1):(this.enabled=!0,this.readyToPlay=!0,await this.unlock({fromGesture:!0}),this.isPlaying)}async setPageHidden(t){var e,i;if(this.suspendedByPage=!!t,this.suspendedByPage){if(this.stopMusicPlayback(),((e=this.ctx)==null?void 0:e.state)==="running"&&typeof this.ctx.suspend=="function")try{await this.ctx.suspend()}catch{}this._emitChange();return}if(this.enabled){if(this._configureAudioSession(),this.ctx&&this.ctx.state!=="running"&&this.ctx.state!=="closed"&&typeof this.ctx.resume=="function")try{await this.ctx.resume()}catch{}this.readyToPlay&&((i=this.ctx)==null?void 0:i.state)==="running"&&this.startMusicPlayback()}this._emitChange()}dispose(){var t,e,i,s,r,o;if(this._announceNextTrack=!1,this.noticeHandler=null,this.stopMusicPlayback(),this._iosHtmlAudio=null,this.fileAudio)try{this.fileAudio.pause(),(e=(t=this.fileAudio).removeAttribute)==null||e.call(t,"src"),(s=(i=this.fileAudio).load)==null||s.call(i)}catch{}try{(o=(r=this.fileAudioSource)==null?void 0:r.disconnect)==null||o.call(r)}catch{}if(this.fileAudio=null,this.fileAudioSource=null,this.fileAudioTrack="",globalThis.clearTimeout(this._preloadTimer),this._preloadTimer=0,globalThis.clearTimeout(this._duckRestoreTimer),this.ctx&&typeof this.ctx.close=="function")try{this.ctx.close()}catch{}this.ctx=null}}const Er={themeId:"classicEmerald",greeting:"Happy Birthday",letter:{to:"",body:"",sender:""},blessing:{to:"TO: 亲爱的你",lines:["生日快乐！","愿你眼里有星辰，心中有暖阳，","所行皆坦途，所愿皆成真，","岁岁常欢愉，年年皆胜意。"],sender:"",fireworkText:"生日快乐"}},fT=Object.assign({}),pT=Object.entries(fT).sort(([n],[t])=>n.localeCompare(t,"zh-CN",{numeric:!0})).map(([,n])=>n),mT=document.getElementById("scene"),Ru=document.getElementById("webgl-error"),d_=document.getElementById("webgl-error-title"),f_=document.getElementById("webgl-error-text"),Lu=new URL(location.href).searchParams.get("s");let Vn;function gT(){const n=pT.slice(0,25);if(!(n.length>0))return null;const e=Er.letter&&String(Er.letter.body||"").trim()?Er.letter:null;return{personal:!0,greeting:Er.greeting,blessing:Er.blessing,letter:e,themeId:Er.themeId,photos:n.map((i,s)=>({id:`personal-${s+1}`,url:i}))}}function p_(n){var i,s;if(f_.textContent=n,Ru.classList.remove("hidden"),Lu===null)return;const t=document.getElementById("share-fallback");t.classList.remove("hidden");const e=document.createElement("a");if(e.href=$l(),e.className="tool-btn",e.textContent="制作我的生日蛋糕",d_.textContent=(Vn==null?void 0:Vn.greeting)||"无法打开生日蛋糕分享",t.replaceChildren(),Vn){const r=document.createElement("p");r.textContent=[(i=Vn.blessing)==null?void 0:i.to,...((s=Vn.blessing)==null?void 0:s.lines)||[]].filter(Boolean).join(`
`);const o=document.createElement("div");o.className="photo-grid";for(const a of Vn.photos){const l=document.createElement("a");l.className="photo-thumb-card",l.href=a.url;const c=document.createElement("img");c.src=a.url,c.alt="查看分享照片",c.loading="lazy",l.append(c),o.append(l)}t.append(r,o)}t.append(e)}async function _T(){var c;const n=new dT({deferStart:!0}),t=h=>{var u,d;(d=(u=h.target)==null?void 0:u.closest)!=null&&d.call(u,"#btn-sound, #btn-music-next")||n.unlock({fromGesture:!0})};for(const h of["pointerdown","mousedown","touchstart","touchend","click","keydown"])window.addEventListener(h,t,{capture:!0,passive:!0});const e=()=>n.unlock({fromGesture:!0});typeof((c=window.WeixinJSBridge)==null?void 0:c.invoke)=="function"?window.WeixinJSBridge.invoke("getNetworkType",{},e):document.addEventListener("WeixinJSBridgeReady",e,{once:!0}),Lu!==null?(d_.textContent="正在打开生日蛋糕分享",f_.textContent="正在读取照片和祝福…",Ru.classList.remove("hidden"),Vn=await lw(Lu),Ru.classList.add("hidden")):(Vn=gT(),Vn&&document.body.classList.add("personal-mode"));let i=null,s;const r=()=>s==null?void 0:s.setPlaying(!a.introCompleted||!!(i!=null&&i.openingPlaying)||a.photoFireworks.playing),o=Vn?null:new rw,a=new lb(mT,{onStatus:h=>i==null?void 0:i.updateStatus(h),onError:h=>p_(h),onSpark:()=>{var h;return n.playSpark((((h=a._ndc)==null?void 0:h.x)||0)*.65)},onFireworkSound:(h,u)=>n.playFireworkEvent(h,u),onFirstFrame:()=>{n.markSceneReady(),setTimeout(()=>{n.isPendingUnlock&&(i==null||i.showAutoplayHint())},180)},onIntroStart:()=>{var h;document.body.classList.add("intro-pending"),i==null||i.cancelIntroPoetry(),i==null||i.hideBirthdayWishes(),(h=i==null?void 0:i.refreshLetterEntry)==null||h.call(i),r()},onIntroReveal:()=>document.body.classList.remove("intro-pending"),onIntroComplete:()=>{var h;i==null||i.playIntroPoetry(),i==null||i.showBirthdayWishes(),(h=i==null?void 0:i.refreshLetterEntry)==null||h.call(i),r(),l.schedulePreload()},onCandleStateChange:h=>i==null?void 0:i.handleCandleState(h),onSliceStart:(h,u)=>i==null?void 0:i.handleSliceStart(h,u),onSliceComplete:(h,u)=>i==null?void 0:i.handleSliceComplete(h,u),onCakeReset:()=>i==null?void 0:i.syncCakeUI(),onRestoreStart:()=>i==null?void 0:i.handleRestoreStart(),onCakeRestored:()=>i==null?void 0:i.handleCakeRestored(),onTapProgress:h=>i==null?void 0:i.handleTapProgress(h),onTapFireworks:()=>(i==null?void 0:i.handleTapFireworks())??!1,onFocusChange:h=>{i==null||i.syncModeUI(),h&&n.playSfx("flip")},onReticleUpdate:h=>i==null?void 0:i.updateReticle(h),onCanvasTap:()=>s==null?void 0:s.toggleControls(),onPhotoFireworksChange:(h,u)=>{i==null||i.syncPhotoFireworksUI(h,u),r()},playFireworksWithoutPhotos:h=>i.playFireworksWithoutPhotos(h)}),l=new nw({video:document.getElementById("webcam-video"),previewCanvas:document.getElementById("webcam-canvas"),onStateChange:h=>i==null?void 0:i.handleCamState(h),onGestureLabel:(h,u)=>i==null?void 0:i.handleGestureLabel(h,u),onFireworksGesture:()=>i==null?void 0:i.startFireworks(),onModeCommand:h=>{var u;a.photoFireworks.playing||h==="SCATTER"&&a.mode==="FOCUS"||a.mode!==h&&((u=i==null?void 0:i.cancelTapFireworks)==null||u.call(i),a.setMode(h),i==null||i.syncModeUI(),n.playSfx(h==="SCATTER"?"explode":"gather"))},hasPhotos:()=>a.photoWall.hasVisiblePhotos()&&(a.mode==="SCATTER"||a.mode==="FOCUS"),onPinchGrab:(h,u)=>{a.grabNearestPhoto(h,u,!0)},onPinchRelease:()=>a.releasePinchedPhoto(),onPinchSpark:(h,u)=>{a.triggerSparkAtNDC(h,u)},onFrame:(h,u)=>{a.applyHandInput(h,u)}});i=new rT({experience:a,handController:l,photoStore:o,sharedTree:Vn,sound:n,onOpeningPlaybackChange:r}),s=ib(document.getElementById("btn-landscape"),document.getElementById("btn-toolbar-landscape"),a.mobile,()=>i.setToolbarHidden(!0)),r(),i.updateStatus({count:a.treeParticles.particleCount,mode:a.mode,theme:a.targetTheme.name}),window.__birthdayCake={getState:()=>{var h,u,d,f,g,_,m,p,S,x,v;return{...a.getCakeState(),mode:a.mode,introCompleted:a.introCompleted,introProgress:Number(a.introProgress.toFixed(3)),fps:a.currentFps,wishBanner:((h=document.getElementById("wish-banner"))==null?void 0:h.textContent)||"",wishBannerVisible:!!((u=document.getElementById("wish-banner"))!=null&&u.classList.contains("is-visible")),wishesVisible:!!((d=document.getElementById("birthday-wishes"))!=null&&d.classList.contains("is-visible")),blowVia:i.getLastBlowVia(),track:((f=n.currentTrack)==null?void 0:f.name)||"",toolbarHidden:i.toolbarHidden,particles:a.treeParticles.particleCount,solidTriangles:((g=a.solidCake)==null?void 0:g.triangleCount)??0,solidSlices:((m=(_=a.solidCake)==null?void 0:_.getSliceProgress)==null?void 0:m.call(_))??[],petals:((p=a.petals)==null?void 0:p.petalCount)??0,renderScatter:Number((a.scatterFactor??0).toFixed(3)),tapCount:a.tapCount||0,tapCooldownMs:((S=a.getTapState)==null?void 0:S.call(a).cooldownMs)??0,tapFireworksCount:i.tapFireworksCount||0,tapFireworksActive:!!i.tapFireworksActive,lastTapAccepted:a.lastTapAccepted,notices:n.noticeLog?[...n.noticeLog]:[],lastNotice:n.lastNotice||"",failedFileTracks:n.failedFileTrackIds||[],greetingSub:((x=document.getElementById("greeting-sub"))==null?void 0:x.textContent)||"",greetingSubVisible:!!(document.getElementById("greeting-sub")&&!document.getElementById("greeting-sub").classList.contains("hidden")),poetryShowing:!!i.poetryShowing,openingPlaying:!!i.openingPlaying,wishesMuted:!!((v=document.getElementById("birthday-wishes"))!=null&&v.classList.contains("is-poetry-muted")),wishesOpacity:(()=>{const R=document.querySelector(".birthday-wish");return R?Number(getComputedStyle(R).opacity):0})()}},showToolbar:()=>i.setToolbarHidden(!1),hideToolbar:()=>i.setToolbarHidden(!0),blowNow:()=>i.blowCandlesNow(),cutNow:()=>i.tryCutCake(),restoreCake:()=>i.restoreCakeNow(),relightNow:()=>i.relightCandlesNow(),triggerTapFireworks:()=>i.triggerTapFireworks(),resetTapCombo:()=>{a.resetTapCombo()},cancelOpening:()=>i.cancelIntroPoetry(),replay:()=>{var h;(h=i.cancelTapFireworks)==null||h.call(i),a.replayIntro(),i.syncModeUI()}}}_T().catch(n=>{console.error(n),p_((n==null?void 0:n.message)||"初始化 WebGL 渲染环境失败，请检查浏览器硬件加速设置。")});
