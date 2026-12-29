var lu=Object.defineProperty;var cu=(i,t,e)=>t in i?lu(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var C=(i,t,e)=>cu(i,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ba="170",hu=0,xl=1,uu=2,Yc=1,qc=2,En=3,jn=0,De=1,dn=2,In=0,fi=1,pi=2,yl=3,Ml=4,du=5,ci=100,fu=101,pu=102,mu=103,gu=104,vu=200,_u=201,xu=202,yu=203,zo=204,Ho=205,Mu=206,Su=207,bu=208,wu=209,Tu=210,Eu=211,Au=212,Ru=213,Cu=214,Go=0,Vo=1,Wo=2,qi=3,Xo=4,Yo=5,qo=6,$o=7,$c=0,Pu=1,Lu=2,Zn=0,Zc=1,Kc=2,jc=3,za=4,Du=5,Jc=6,Qc=7,th=300,$i=301,Zi=302,Zo=303,Ko=304,Gr=306,Ki=1e3,pn=1001,jo=1002,ln=1003,Iu=1004,Gs=1005,mn=1006,Kr=1007,ui=1008,kn=1009,eh=1010,nh=1011,Rs=1012,Ha=1013,mi=1014,Cn=1015,Un=1016,Ga=1017,Va=1018,ji=1020,ih=35902,sh=1021,rh=1022,an=1023,oh=1024,ah=1025,Wi=1026,Ji=1027,lh=1028,Wa=1029,ch=1030,Xa=1031,Ya=1033,br=33776,wr=33777,Tr=33778,Er=33779,Jo=35840,Qo=35841,ta=35842,ea=35843,na=36196,ia=37492,sa=37496,ra=37808,oa=37809,aa=37810,la=37811,ca=37812,ha=37813,ua=37814,da=37815,fa=37816,pa=37817,ma=37818,ga=37819,va=37820,_a=37821,Ar=36492,xa=36494,ya=36495,hh=36283,Ma=36284,Sa=36285,ba=36286,Uu=3200,Nu=3201,uh=0,Fu=1,Rn="",Be="srgb",es="srgb-linear",Vr="linear",ne="srgb",yi=7680,Sl=519,ku=512,Ou=513,Bu=514,dh=515,zu=516,Hu=517,Gu=518,Vu=519,wa=35044,bl="300 es",Pn=2e3,Ir=2001;class ns{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Ce=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],jr=Math.PI/180,Ta=180/Math.PI;function Nn(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ce[i&255]+Ce[i>>8&255]+Ce[i>>16&255]+Ce[i>>24&255]+"-"+Ce[t&255]+Ce[t>>8&255]+"-"+Ce[t>>16&15|64]+Ce[t>>24&255]+"-"+Ce[e&63|128]+Ce[e>>8&255]+"-"+Ce[e>>16&255]+Ce[e>>24&255]+Ce[n&255]+Ce[n>>8&255]+Ce[n>>16&255]+Ce[n>>24&255]).toLowerCase()}function Le(i,t,e){return Math.max(t,Math.min(e,i))}function Wu(i,t){return(i%t+t)%t}function Jr(i,t,e){return(1-e)*i+e*t}function fn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ie(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class tt{constructor(t=0,e=0){tt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Vt{constructor(t,e,n,s,r,o,a,l,c){Vt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],m=n[8],v=s[0],g=s[3],p=s[6],M=s[1],x=s[4],y=s[7],P=s[2],T=s[5],E=s[8];return r[0]=o*v+a*M+l*P,r[3]=o*g+a*x+l*T,r[6]=o*p+a*y+l*E,r[1]=c*v+h*M+d*P,r[4]=c*g+h*x+d*T,r[7]=c*p+h*y+d*E,r[2]=u*v+f*M+m*P,r[5]=u*g+f*x+m*T,r[8]=u*p+f*y+m*E,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,u=a*l-h*r,f=c*r-o*l,m=e*d+n*u+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return t[0]=d*v,t[1]=(s*c-h*n)*v,t[2]=(a*n-s*o)*v,t[3]=u*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=f*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Qr.makeScale(t,e)),this}rotate(t){return this.premultiply(Qr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Qr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Qr=new Vt;function fh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ur(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Xu(){const i=Ur("canvas");return i.style.display="block",i}const wl={};function vs(i){i in wl||(wl[i]=!0,console.warn(i))}function Yu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function qu(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function $u(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Zt={enabled:!0,workingColorSpace:es,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ne&&(i.r=Fn(i.r),i.g=Fn(i.g),i.b=Fn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ne&&(i.r=Xi(i.r),i.g=Xi(i.g),i.b=Xi(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Rn?Vr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Fn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Xi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const Tl=[.64,.33,.3,.6,.15,.06],El=[.2126,.7152,.0722],Al=[.3127,.329],Rl=new Vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cl=new Vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Zt.define({[es]:{primaries:Tl,whitePoint:Al,transfer:Vr,toXYZ:Rl,fromXYZ:Cl,luminanceCoefficients:El,workingColorSpaceConfig:{unpackColorSpace:Be},outputColorSpaceConfig:{drawingBufferColorSpace:Be}},[Be]:{primaries:Tl,whitePoint:Al,transfer:ne,toXYZ:Rl,fromXYZ:Cl,luminanceCoefficients:El,outputColorSpaceConfig:{drawingBufferColorSpace:Be}}});let Mi;class Zu{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Mi===void 0&&(Mi=Ur("canvas")),Mi.width=t.width,Mi.height=t.height;const n=Mi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Mi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ur("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Fn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Fn(e[n]/255)*255):e[n]=Fn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Ku=0;class ph{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ku++}),this.uuid=Nn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(to(s[o].image)):r.push(to(s[o]))}else r=to(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function to(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Zu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let ju=0;class ke extends ns{constructor(t=ke.DEFAULT_IMAGE,e=ke.DEFAULT_MAPPING,n=pn,s=pn,r=mn,o=ui,a=an,l=kn,c=ke.DEFAULT_ANISOTROPY,h=Rn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ju++}),this.uuid=Nn(),this.name="",this.source=new ph(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new tt(0,0),this.repeat=new tt(1,1),this.center=new tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==th)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ki:t.x=t.x-Math.floor(t.x);break;case pn:t.x=t.x<0?0:1;break;case jo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ki:t.y=t.y-Math.floor(t.y);break;case pn:t.y=t.y<0?0:1;break;case jo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ke.DEFAULT_IMAGE=null;ke.DEFAULT_MAPPING=th;ke.DEFAULT_ANISOTROPY=1;class se{constructor(t=0,e=0,n=0,s=1){se.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],m=l[9],v=l[2],g=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(c+1)/2,y=(f+1)/2,P=(p+1)/2,T=(h+u)/4,E=(d+v)/4,A=(m+g)/4;return x>y&&x>P?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=T/n,r=E/n):y>P?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=T/s,r=A/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=E/r,s=A/r),this.set(n,s,r,e),this}let M=Math.sqrt((g-m)*(g-m)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(g-m)/M,this.y=(d-v)/M,this.z=(u-h)/M,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ju extends ns{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new se(0,0,t,e),this.scissorTest=!1,this.viewport=new se(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new ke(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new ph(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class cn extends Ju{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class mh extends ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Qu extends ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Fs{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3];const u=r[o+0],f=r[o+1],m=r[o+2],v=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=u,t[e+1]=f,t[e+2]=m,t[e+3]=v;return}if(d!==v||l!==u||c!==f||h!==m){let g=1-a;const p=l*u+c*f+h*m+d*v,M=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const P=Math.sqrt(x),T=Math.atan2(P,p*M);g=Math.sin(g*T)/P,a=Math.sin(a*T)/P}const y=a*M;if(l=l*g+u*y,c=c*g+f*y,h=h*g+m*y,d=d*g+v*y,g===1-a){const P=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=P,c*=P,h*=P,d*=P}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],u=r[o+1],f=r[o+2],m=r[o+3];return t[e]=a*m+h*d+l*f-c*u,t[e+1]=l*m+h*u+c*d-a*f,t[e+2]=c*m+h*f+a*u-l*d,t[e+3]=h*m-a*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),u=l(n/2),f=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"YXZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"ZXY":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"ZYX":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"YZX":this._x=u*h*d+c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d-u*f*m;break;case"XZY":this._x=u*h*d-c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d+u*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>d){const f=2*Math.sqrt(1+n-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){const f=2*Math.sqrt(1+a-n-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Le(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=o*d+this._w*u,this._x=n*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(t=0,e=0,n=0){I.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Pl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Pl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return eo.copy(this).projectOnVector(t),this.sub(eo)}reflect(t){return this.sub(eo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const eo=new I,Pl=new Fs;class ks{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(tn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(tn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=tn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,tn):tn.fromBufferAttribute(r,o),tn.applyMatrix4(t.matrixWorld),this.expandByPoint(tn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Vs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Vs.copy(n.boundingBox)),Vs.applyMatrix4(t.matrixWorld),this.union(Vs)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,tn),tn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ls),Ws.subVectors(this.max,ls),Si.subVectors(t.a,ls),bi.subVectors(t.b,ls),wi.subVectors(t.c,ls),zn.subVectors(bi,Si),Hn.subVectors(wi,bi),ti.subVectors(Si,wi);let e=[0,-zn.z,zn.y,0,-Hn.z,Hn.y,0,-ti.z,ti.y,zn.z,0,-zn.x,Hn.z,0,-Hn.x,ti.z,0,-ti.x,-zn.y,zn.x,0,-Hn.y,Hn.x,0,-ti.y,ti.x,0];return!no(e,Si,bi,wi,Ws)||(e=[1,0,0,0,1,0,0,0,1],!no(e,Si,bi,wi,Ws))?!1:(Xs.crossVectors(zn,Hn),e=[Xs.x,Xs.y,Xs.z],no(e,Si,bi,wi,Ws))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,tn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(tn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(yn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),yn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),yn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),yn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),yn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),yn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),yn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),yn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(yn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const yn=[new I,new I,new I,new I,new I,new I,new I,new I],tn=new I,Vs=new ks,Si=new I,bi=new I,wi=new I,zn=new I,Hn=new I,ti=new I,ls=new I,Ws=new I,Xs=new I,ei=new I;function no(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ei.fromArray(i,r);const a=s.x*Math.abs(ei.x)+s.y*Math.abs(ei.y)+s.z*Math.abs(ei.z),l=t.dot(ei),c=e.dot(ei),h=n.dot(ei);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const td=new ks,cs=new I,io=new I;class Os{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):td.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;cs.subVectors(t,this.center);const e=cs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(cs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(io.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(cs.copy(t.center).add(io)),this.expandByPoint(cs.copy(t.center).sub(io))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Mn=new I,so=new I,Ys=new I,Gn=new I,ro=new I,qs=new I,oo=new I;class qa{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Mn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Mn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Mn.copy(this.origin).addScaledVector(this.direction,e),Mn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){so.copy(t).add(e).multiplyScalar(.5),Ys.copy(e).sub(t).normalize(),Gn.copy(this.origin).sub(so);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Ys),a=Gn.dot(this.direction),l=-Gn.dot(Ys),c=Gn.lengthSq(),h=Math.abs(1-o*o);let d,u,f,m;if(h>0)if(d=o*l-a,u=o*a-l,m=r*h,d>=0)if(u>=-m)if(u<=m){const v=1/h;d*=v,u*=v,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-m?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=m?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(so).addScaledVector(Ys,u),f}intersectSphere(t,e){Mn.subVectors(t.center,this.origin);const n=Mn.dot(this.direction),s=Mn.dot(Mn)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Mn)!==null}intersectTriangle(t,e,n,s,r){ro.subVectors(e,t),qs.subVectors(n,t),oo.crossVectors(ro,qs);let o=this.direction.dot(oo),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Gn.subVectors(this.origin,t);const l=a*this.direction.dot(qs.crossVectors(Gn,qs));if(l<0)return null;const c=a*this.direction.dot(ro.cross(Gn));if(c<0||l+c>o)return null;const h=-a*Gn.dot(oo);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class re{constructor(t,e,n,s,r,o,a,l,c,h,d,u,f,m,v,g){re.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,d,u,f,m,v,g)}set(t,e,n,s,r,o,a,l,c,h,d,u,f,m,v,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new re().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Ti.setFromMatrixColumn(t,0).length(),r=1/Ti.setFromMatrixColumn(t,1).length(),o=1/Ti.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const u=o*h,f=o*d,m=a*h,v=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+m*c,e[5]=u-v*c,e[9]=-a*l,e[2]=v-u*c,e[6]=m+f*c,e[10]=o*l}else if(t.order==="YXZ"){const u=l*h,f=l*d,m=c*h,v=c*d;e[0]=u+v*a,e[4]=m*a-f,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-m,e[6]=v+u*a,e[10]=o*l}else if(t.order==="ZXY"){const u=l*h,f=l*d,m=c*h,v=c*d;e[0]=u-v*a,e[4]=-o*d,e[8]=m+f*a,e[1]=f+m*a,e[5]=o*h,e[9]=v-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const u=o*h,f=o*d,m=a*h,v=a*d;e[0]=l*h,e[4]=m*c-f,e[8]=u*c+v,e[1]=l*d,e[5]=v*c+u,e[9]=f*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const u=o*l,f=o*c,m=a*l,v=a*c;e[0]=l*h,e[4]=v-u*d,e[8]=m*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*d+m,e[10]=u-v*d}else if(t.order==="XZY"){const u=o*l,f=o*c,m=a*l,v=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+v,e[5]=o*h,e[9]=f*d-m,e[2]=m*d-f,e[6]=a*h,e[10]=v*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ed,t,nd)}lookAt(t,e,n){const s=this.elements;return Ve.subVectors(t,e),Ve.lengthSq()===0&&(Ve.z=1),Ve.normalize(),Vn.crossVectors(n,Ve),Vn.lengthSq()===0&&(Math.abs(n.z)===1?Ve.x+=1e-4:Ve.z+=1e-4,Ve.normalize(),Vn.crossVectors(n,Ve)),Vn.normalize(),$s.crossVectors(Ve,Vn),s[0]=Vn.x,s[4]=$s.x,s[8]=Ve.x,s[1]=Vn.y,s[5]=$s.y,s[9]=Ve.y,s[2]=Vn.z,s[6]=$s.z,s[10]=Ve.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],m=n[2],v=n[6],g=n[10],p=n[14],M=n[3],x=n[7],y=n[11],P=n[15],T=s[0],E=s[4],A=s[8],S=s[12],_=s[1],L=s[5],U=s[9],F=s[13],V=s[2],z=s[6],k=s[10],Y=s[14],G=s[3],it=s[7],at=s[11],pt=s[15];return r[0]=o*T+a*_+l*V+c*G,r[4]=o*E+a*L+l*z+c*it,r[8]=o*A+a*U+l*k+c*at,r[12]=o*S+a*F+l*Y+c*pt,r[1]=h*T+d*_+u*V+f*G,r[5]=h*E+d*L+u*z+f*it,r[9]=h*A+d*U+u*k+f*at,r[13]=h*S+d*F+u*Y+f*pt,r[2]=m*T+v*_+g*V+p*G,r[6]=m*E+v*L+g*z+p*it,r[10]=m*A+v*U+g*k+p*at,r[14]=m*S+v*F+g*Y+p*pt,r[3]=M*T+x*_+y*V+P*G,r[7]=M*E+x*L+y*z+P*it,r[11]=M*A+x*U+y*k+P*at,r[15]=M*S+x*F+y*Y+P*pt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],m=t[3],v=t[7],g=t[11],p=t[15];return m*(+r*l*d-s*c*d-r*a*u+n*c*u+s*a*f-n*l*f)+v*(+e*l*f-e*c*u+r*o*u-s*o*f+s*c*h-r*l*h)+g*(+e*c*d-e*a*f-r*o*d+n*o*f+r*a*h-n*c*h)+p*(-s*a*h-e*l*d+e*a*u+s*o*d-n*o*u+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],m=t[12],v=t[13],g=t[14],p=t[15],M=d*g*c-v*u*c+v*l*f-a*g*f-d*l*p+a*u*p,x=m*u*c-h*g*c-m*l*f+o*g*f+h*l*p-o*u*p,y=h*v*c-m*d*c+m*a*f-o*v*f-h*a*p+o*d*p,P=m*d*l-h*v*l-m*a*u+o*v*u+h*a*g-o*d*g,T=e*M+n*x+s*y+r*P;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/T;return t[0]=M*E,t[1]=(v*u*r-d*g*r-v*s*f+n*g*f+d*s*p-n*u*p)*E,t[2]=(a*g*r-v*l*r+v*s*c-n*g*c-a*s*p+n*l*p)*E,t[3]=(d*l*r-a*u*r-d*s*c+n*u*c+a*s*f-n*l*f)*E,t[4]=x*E,t[5]=(h*g*r-m*u*r+m*s*f-e*g*f-h*s*p+e*u*p)*E,t[6]=(m*l*r-o*g*r-m*s*c+e*g*c+o*s*p-e*l*p)*E,t[7]=(o*u*r-h*l*r+h*s*c-e*u*c-o*s*f+e*l*f)*E,t[8]=y*E,t[9]=(m*d*r-h*v*r-m*n*f+e*v*f+h*n*p-e*d*p)*E,t[10]=(o*v*r-m*a*r+m*n*c-e*v*c-o*n*p+e*a*p)*E,t[11]=(h*a*r-o*d*r-h*n*c+e*d*c+o*n*f-e*a*f)*E,t[12]=P*E,t[13]=(h*v*s-m*d*s+m*n*u-e*v*u-h*n*g+e*d*g)*E,t[14]=(m*a*s-o*v*s-m*n*l+e*v*l+o*n*g-e*a*g)*E,t[15]=(o*d*s-h*a*s+h*n*l-e*d*l-o*n*u+e*a*u)*E,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,u=r*c,f=r*h,m=r*d,v=o*h,g=o*d,p=a*d,M=l*c,x=l*h,y=l*d,P=n.x,T=n.y,E=n.z;return s[0]=(1-(v+p))*P,s[1]=(f+y)*P,s[2]=(m-x)*P,s[3]=0,s[4]=(f-y)*T,s[5]=(1-(u+p))*T,s[6]=(g+M)*T,s[7]=0,s[8]=(m+x)*E,s[9]=(g-M)*E,s[10]=(1-(u+v))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Ti.set(s[0],s[1],s[2]).length();const o=Ti.set(s[4],s[5],s[6]).length(),a=Ti.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],en.copy(this);const c=1/r,h=1/o,d=1/a;return en.elements[0]*=c,en.elements[1]*=c,en.elements[2]*=c,en.elements[4]*=h,en.elements[5]*=h,en.elements[6]*=h,en.elements[8]*=d,en.elements[9]*=d,en.elements[10]*=d,e.setFromRotationMatrix(en),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Pn){const l=this.elements,c=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),u=(n+s)/(n-s);let f,m;if(a===Pn)f=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===Ir)f=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Pn){const l=this.elements,c=1/(e-t),h=1/(n-s),d=1/(o-r),u=(e+t)*c,f=(n+s)*h;let m,v;if(a===Pn)m=(o+r)*d,v=-2*d;else if(a===Ir)m=r*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ti=new I,en=new re,ed=new I(0,0,0),nd=new I(1,1,1),Vn=new I,$s=new I,Ve=new I,Ll=new re,Dl=new Fs;class gn{constructor(t=0,e=0,n=0,s=gn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Le(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Le(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Le(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Le(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ll.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ll,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Dl.setFromEuler(this),this.setFromQuaternion(Dl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}gn.DEFAULT_ORDER="XYZ";class gh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let id=0;const Il=new I,Ei=new Fs,Sn=new re,Zs=new I,hs=new I,sd=new I,rd=new Fs,Ul=new I(1,0,0),Nl=new I(0,1,0),Fl=new I(0,0,1),kl={type:"added"},od={type:"removed"},Ai={type:"childadded",child:null},ao={type:"childremoved",child:null};class _e extends ns{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:id++}),this.uuid=Nn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=_e.DEFAULT_UP.clone();const t=new I,e=new gn,n=new Fs,s=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new re},normalMatrix:{value:new Vt}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=_e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=_e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ei.setFromAxisAngle(t,e),this.quaternion.multiply(Ei),this}rotateOnWorldAxis(t,e){return Ei.setFromAxisAngle(t,e),this.quaternion.premultiply(Ei),this}rotateX(t){return this.rotateOnAxis(Ul,t)}rotateY(t){return this.rotateOnAxis(Nl,t)}rotateZ(t){return this.rotateOnAxis(Fl,t)}translateOnAxis(t,e){return Il.copy(t).applyQuaternion(this.quaternion),this.position.add(Il.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ul,t)}translateY(t){return this.translateOnAxis(Nl,t)}translateZ(t){return this.translateOnAxis(Fl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Sn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Zs.copy(t):Zs.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),hs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Sn.lookAt(hs,Zs,this.up):Sn.lookAt(Zs,hs,this.up),this.quaternion.setFromRotationMatrix(Sn),s&&(Sn.extractRotation(s.matrixWorld),Ei.setFromRotationMatrix(Sn),this.quaternion.premultiply(Ei.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(kl),Ai.child=t,this.dispatchEvent(Ai),Ai.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(od),ao.child=t,this.dispatchEvent(ao),ao.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Sn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Sn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Sn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(kl),Ai.child=t,this.dispatchEvent(Ai),Ai.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hs,t,sd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hs,rd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}_e.DEFAULT_UP=new I(0,1,0);_e.DEFAULT_MATRIX_AUTO_UPDATE=!0;_e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const nn=new I,bn=new I,lo=new I,wn=new I,Ri=new I,Ci=new I,Ol=new I,co=new I,ho=new I,uo=new I,fo=new se,po=new se,mo=new se;class je{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),nn.subVectors(t,e),s.cross(nn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){nn.subVectors(s,e),bn.subVectors(n,e),lo.subVectors(t,e);const o=nn.dot(nn),a=nn.dot(bn),l=nn.dot(lo),c=bn.dot(bn),h=bn.dot(lo),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;const u=1/d,f=(c*l-a*h)*u,m=(o*h-a*l)*u;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,wn)===null?!1:wn.x>=0&&wn.y>=0&&wn.x+wn.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,wn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,wn.x),l.addScaledVector(o,wn.y),l.addScaledVector(a,wn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return fo.setScalar(0),po.setScalar(0),mo.setScalar(0),fo.fromBufferAttribute(t,e),po.fromBufferAttribute(t,n),mo.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(fo,r.x),o.addScaledVector(po,r.y),o.addScaledVector(mo,r.z),o}static isFrontFacing(t,e,n,s){return nn.subVectors(n,e),bn.subVectors(t,e),nn.cross(bn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return nn.subVectors(this.c,this.b),bn.subVectors(this.a,this.b),nn.cross(bn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return je.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return je.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return je.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return je.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return je.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;Ri.subVectors(s,n),Ci.subVectors(r,n),co.subVectors(t,n);const l=Ri.dot(co),c=Ci.dot(co);if(l<=0&&c<=0)return e.copy(n);ho.subVectors(t,s);const h=Ri.dot(ho),d=Ci.dot(ho);if(h>=0&&d<=h)return e.copy(s);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Ri,o);uo.subVectors(t,r);const f=Ri.dot(uo),m=Ci.dot(uo);if(m>=0&&f<=m)return e.copy(r);const v=f*c-l*m;if(v<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(Ci,a);const g=h*m-f*d;if(g<=0&&d-h>=0&&f-m>=0)return Ol.subVectors(r,s),a=(d-h)/(d-h+(f-m)),e.copy(s).addScaledVector(Ol,a);const p=1/(g+v+u);return o=v*p,a=u*p,e.copy(n).addScaledVector(Ri,o).addScaledVector(Ci,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const vh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wn={h:0,s:0,l:0},Ks={h:0,s:0,l:0};function go(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class zt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Be){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Zt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Zt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Zt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Zt.workingColorSpace){if(t=Wu(t,1),e=Le(e,0,1),n=Le(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=go(o,r,t+1/3),this.g=go(o,r,t),this.b=go(o,r,t-1/3)}return Zt.toWorkingColorSpace(this,s),this}setStyle(t,e=Be){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Be){const n=vh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Fn(t.r),this.g=Fn(t.g),this.b=Fn(t.b),this}copyLinearToSRGB(t){return this.r=Xi(t.r),this.g=Xi(t.g),this.b=Xi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Be){return Zt.fromWorkingColorSpace(Pe.copy(this),t),Math.round(Le(Pe.r*255,0,255))*65536+Math.round(Le(Pe.g*255,0,255))*256+Math.round(Le(Pe.b*255,0,255))}getHexString(t=Be){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Zt.workingColorSpace){Zt.fromWorkingColorSpace(Pe.copy(this),e);const n=Pe.r,s=Pe.g,r=Pe.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Zt.workingColorSpace){return Zt.fromWorkingColorSpace(Pe.copy(this),e),t.r=Pe.r,t.g=Pe.g,t.b=Pe.b,t}getStyle(t=Be){Zt.fromWorkingColorSpace(Pe.copy(this),t);const e=Pe.r,n=Pe.g,s=Pe.b;return t!==Be?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Wn),this.setHSL(Wn.h+t,Wn.s+e,Wn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Wn),t.getHSL(Ks);const n=Jr(Wn.h,Ks.h,e),s=Jr(Wn.s,Ks.s,e),r=Jr(Wn.l,Ks.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Pe=new zt;zt.NAMES=vh;let ad=0;class Jn extends ns{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ad++}),this.uuid=Nn(),this.name="",this.blending=fi,this.side=jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zo,this.blendDst=Ho,this.blendEquation=ci,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=qi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yi,this.stencilZFail=yi,this.stencilZPass=yi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==fi&&(n.blending=this.blending),this.side!==jn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==zo&&(n.blendSrc=this.blendSrc),this.blendDst!==Ho&&(n.blendDst=this.blendDst),this.blendEquation!==ci&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==qi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Sl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==yi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==yi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==yi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Kn extends Jn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=$c,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const xe=new I,js=new tt;class ze{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=wa,this.updateRanges=[],this.gpuType=Cn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)js.fromBufferAttribute(this,e),js.applyMatrix3(t),this.setXY(e,js.x,js.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.applyMatrix3(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.applyMatrix4(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.applyNormalMatrix(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.transformDirection(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=fn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ie(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=fn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ie(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=fn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ie(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=fn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ie(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=fn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ie(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array),s=ie(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array),s=ie(s,this.array),r=ie(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==wa&&(t.usage=this.usage),t}}class _h extends ze{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class xh extends ze{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class de extends ze{constructor(t,e,n){super(new Float32Array(t),e,n)}}let ld=0;const Ze=new re,vo=new _e,Pi=new I,We=new ks,us=new ks,be=new I;class Te extends ns{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ld++}),this.uuid=Nn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(fh(t)?xh:_h)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Vt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ze.makeRotationFromQuaternion(t),this.applyMatrix4(Ze),this}rotateX(t){return Ze.makeRotationX(t),this.applyMatrix4(Ze),this}rotateY(t){return Ze.makeRotationY(t),this.applyMatrix4(Ze),this}rotateZ(t){return Ze.makeRotationZ(t),this.applyMatrix4(Ze),this}translate(t,e,n){return Ze.makeTranslation(t,e,n),this.applyMatrix4(Ze),this}scale(t,e,n){return Ze.makeScale(t,e,n),this.applyMatrix4(Ze),this}lookAt(t){return vo.lookAt(t),vo.updateMatrix(),this.applyMatrix4(vo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Pi).negate(),this.translate(Pi.x,Pi.y,Pi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new de(n,3))}else{for(let n=0,s=e.count;n<s;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ks);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];We.setFromBufferAttribute(r),this.morphTargetsRelative?(be.addVectors(this.boundingBox.min,We.min),this.boundingBox.expandByPoint(be),be.addVectors(this.boundingBox.max,We.max),this.boundingBox.expandByPoint(be)):(this.boundingBox.expandByPoint(We.min),this.boundingBox.expandByPoint(We.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Os);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){const n=this.boundingSphere.center;if(We.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];us.setFromBufferAttribute(a),this.morphTargetsRelative?(be.addVectors(We.min,us.min),We.expandByPoint(be),be.addVectors(We.max,us.max),We.expandByPoint(be)):(We.expandByPoint(us.min),We.expandByPoint(us.max))}We.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)be.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(be));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)be.fromBufferAttribute(a,c),l&&(Pi.fromBufferAttribute(t,c),be.add(Pi)),s=Math.max(s,n.distanceToSquared(be))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ze(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let A=0;A<n.count;A++)a[A]=new I,l[A]=new I;const c=new I,h=new I,d=new I,u=new tt,f=new tt,m=new tt,v=new I,g=new I;function p(A,S,_){c.fromBufferAttribute(n,A),h.fromBufferAttribute(n,S),d.fromBufferAttribute(n,_),u.fromBufferAttribute(r,A),f.fromBufferAttribute(r,S),m.fromBufferAttribute(r,_),h.sub(c),d.sub(c),f.sub(u),m.sub(u);const L=1/(f.x*m.y-m.x*f.y);isFinite(L)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(d,-f.y).multiplyScalar(L),g.copy(d).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(L),a[A].add(v),a[S].add(v),a[_].add(v),l[A].add(g),l[S].add(g),l[_].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let A=0,S=M.length;A<S;++A){const _=M[A],L=_.start,U=_.count;for(let F=L,V=L+U;F<V;F+=3)p(t.getX(F+0),t.getX(F+1),t.getX(F+2))}const x=new I,y=new I,P=new I,T=new I;function E(A){P.fromBufferAttribute(s,A),T.copy(P);const S=a[A];x.copy(S),x.sub(P.multiplyScalar(P.dot(S))).normalize(),y.crossVectors(T,S);const L=y.dot(l[A])<0?-1:1;o.setXYZW(A,x.x,x.y,x.z,L)}for(let A=0,S=M.length;A<S;++A){const _=M[A],L=_.start,U=_.count;for(let F=L,V=L+U;F<V;F+=3)E(t.getX(F+0)),E(t.getX(F+1)),E(t.getX(F+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ze(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const s=new I,r=new I,o=new I,a=new I,l=new I,c=new I,h=new I,d=new I;if(t)for(let u=0,f=t.count;u<f;u+=3){const m=t.getX(u+0),v=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,g),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)be.fromBufferAttribute(t,e),be.normalize(),t.setXYZ(e,be.x,be.y,be.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h);let f=0,m=0;for(let v=0,g=l.length;v<g;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*h;for(let p=0;p<h;p++)u[m++]=c[f++]}return new ze(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Te,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){const u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Bl=new re,ni=new qa,Js=new Os,zl=new I,Qs=new I,tr=new I,er=new I,_o=new I,nr=new I,Hl=new I,ir=new I;class ut extends _e{constructor(t=new Te,e=new Kn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){nr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],d=r[l];h!==0&&(_o.fromBufferAttribute(d,t),o?nr.addScaledVector(_o,h):nr.addScaledVector(_o.sub(e),h))}e.add(nr)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Js.copy(n.boundingSphere),Js.applyMatrix4(r),ni.copy(t.ray).recast(t.near),!(Js.containsPoint(ni.origin)===!1&&(ni.intersectSphere(Js,zl)===null||ni.origin.distanceToSquared(zl)>(t.far-t.near)**2))&&(Bl.copy(r).invert(),ni.copy(t.ray).applyMatrix4(Bl),!(n.boundingBox!==null&&ni.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ni)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,v=u.length;m<v;m++){const g=u[m],p=o[g.materialIndex],M=Math.max(g.start,f.start),x=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let y=M,P=x;y<P;y+=3){const T=a.getX(y),E=a.getX(y+1),A=a.getX(y+2);s=sr(this,p,t,n,c,h,d,T,E,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let g=m,p=v;g<p;g+=3){const M=a.getX(g),x=a.getX(g+1),y=a.getX(g+2);s=sr(this,o,t,n,c,h,d,M,x,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,v=u.length;m<v;m++){const g=u[m],p=o[g.materialIndex],M=Math.max(g.start,f.start),x=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let y=M,P=x;y<P;y+=3){const T=y,E=y+1,A=y+2;s=sr(this,p,t,n,c,h,d,T,E,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let g=m,p=v;g<p;g+=3){const M=g,x=g+1,y=g+2;s=sr(this,o,t,n,c,h,d,M,x,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function cd(i,t,e,n,s,r,o,a){let l;if(t.side===De?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===jn,a),l===null)return null;ir.copy(a),ir.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(ir);return c<e.near||c>e.far?null:{distance:c,point:ir.clone(),object:i}}function sr(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Qs),i.getVertexPosition(l,tr),i.getVertexPosition(c,er);const h=cd(i,t,e,n,Qs,tr,er,Hl);if(h){const d=new I;je.getBarycoord(Hl,Qs,tr,er,d),s&&(h.uv=je.getInterpolatedAttribute(s,a,l,c,d,new tt)),r&&(h.uv1=je.getInterpolatedAttribute(r,a,l,c,d,new tt)),o&&(h.normal=je.getInterpolatedAttribute(o,a,l,c,d,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new I,materialIndex:0};je.getNormal(Qs,tr,er,u.normal),h.face=u,h.barycoord=d}return h}class ee extends Te{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],d=[];let u=0,f=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new de(c,3)),this.setAttribute("normal",new de(h,3)),this.setAttribute("uv",new de(d,2));function m(v,g,p,M,x,y,P,T,E,A,S){const _=y/E,L=P/A,U=y/2,F=P/2,V=T/2,z=E+1,k=A+1;let Y=0,G=0;const it=new I;for(let at=0;at<k;at++){const pt=at*L-F;for(let Nt=0;Nt<z;Nt++){const Yt=Nt*_-U;it[v]=Yt*M,it[g]=pt*x,it[p]=V,c.push(it.x,it.y,it.z),it[v]=0,it[g]=0,it[p]=T>0?1:-1,h.push(it.x,it.y,it.z),d.push(Nt/E),d.push(1-at/A),Y+=1}}for(let at=0;at<A;at++)for(let pt=0;pt<E;pt++){const Nt=u+pt+z*at,Yt=u+pt+z*(at+1),$=u+(pt+1)+z*(at+1),st=u+(pt+1)+z*at;l.push(Nt,Yt,st),l.push(Yt,$,st),G+=6}a.addGroup(f,G,S),f+=G,u+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ee(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Qi(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ue(i){const t={};for(let e=0;e<i.length;e++){const n=Qi(i[e]);for(const s in n)t[s]=n[s]}return t}function hd(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function yh(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Zt.workingColorSpace}const Cs={clone:Qi,merge:Ue};var ud=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Fe extends Jn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ud,this.fragmentShader=dd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Qi(t.uniforms),this.uniformsGroups=hd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Mh extends _e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=Pn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Xn=new I,Gl=new tt,Vl=new tt;class qe extends Mh{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ta*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(jr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ta*2*Math.atan(Math.tan(jr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Xn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Xn.x,Xn.y).multiplyScalar(-t/Xn.z),Xn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xn.x,Xn.y).multiplyScalar(-t/Xn.z)}getViewSize(t,e){return this.getViewBounds(t,Gl,Vl),e.subVectors(Vl,Gl)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(jr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Li=-90,Di=1;class fd extends _e{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new qe(Li,Di,t,e);s.layers=this.layers,this.add(s);const r=new qe(Li,Di,t,e);r.layers=this.layers,this.add(r);const o=new qe(Li,Di,t,e);o.layers=this.layers,this.add(o);const a=new qe(Li,Di,t,e);a.layers=this.layers,this.add(a);const l=new qe(Li,Di,t,e);l.layers=this.layers,this.add(l);const c=new qe(Li,Di,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===Pn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ir)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Sh extends ke{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:$i,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class pd extends cn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Sh(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:mn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ee(5,5,5),r=new Fe({name:"CubemapFromEquirect",uniforms:Qi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:De,blending:In});r.uniforms.tEquirect.value=e;const o=new ut(s,r),a=e.minFilter;return e.minFilter===ui&&(e.minFilter=mn),new fd(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}const xo=new I,md=new I,gd=new Vt;class oi{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=xo.subVectors(n,e).cross(md.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(xo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||gd.getNormalMatrix(t),s=this.coplanarPoint(xo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ii=new Os,rr=new I;class $a{constructor(t=new oi,e=new oi,n=new oi,s=new oi,r=new oi,o=new oi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Pn){const n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],d=s[6],u=s[7],f=s[8],m=s[9],v=s[10],g=s[11],p=s[12],M=s[13],x=s[14],y=s[15];if(n[0].setComponents(l-r,u-c,g-f,y-p).normalize(),n[1].setComponents(l+r,u+c,g+f,y+p).normalize(),n[2].setComponents(l+o,u+h,g+m,y+M).normalize(),n[3].setComponents(l-o,u-h,g-m,y-M).normalize(),n[4].setComponents(l-a,u-d,g-v,y-x).normalize(),e===Pn)n[5].setComponents(l+a,u+d,g+v,y+x).normalize();else if(e===Ir)n[5].setComponents(a,d,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ii.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ii.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ii)}intersectsSprite(t){return ii.center.set(0,0,0),ii.radius=.7071067811865476,ii.applyMatrix4(t.matrixWorld),this.intersectsSphere(ii)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(rr.x=s.normal.x>0?t.max.x:t.min.x,rr.y=s.normal.y>0?t.max.y:t.min.y,rr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(rr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function bh(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function vd(i){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){const h=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,h);else{d.sort((f,m)=>f.start-m.start);let u=0;for(let f=1;f<d.length;f++){const m=d[u],v=d[f];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++u,d[u]=v)}d.length=u+1;for(let f=0,m=d.length;f<m;f++){const v=d[f];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}class gi extends Te{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=t/a,u=e/l,f=[],m=[],v=[],g=[];for(let p=0;p<h;p++){const M=p*u-o;for(let x=0;x<c;x++){const y=x*d-r;m.push(y,-M,0),v.push(0,0,1),g.push(x/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<a;M++){const x=M+c*p,y=M+c*(p+1),P=M+1+c*(p+1),T=M+1+c*p;f.push(x,y,T),f.push(y,P,T)}this.setIndex(f),this.setAttribute("position",new de(m,3)),this.setAttribute("normal",new de(v,3)),this.setAttribute("uv",new de(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gi(t.width,t.height,t.widthSegments,t.heightSegments)}}var _d=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xd=`#ifdef USE_ALPHAHASH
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
#endif`,yd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Md=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wd=`#ifdef USE_AOMAP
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
#endif`,Td=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ed=`#ifdef USE_BATCHING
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
#endif`,Ad=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Rd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Cd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Pd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ld=`#ifdef USE_IRIDESCENCE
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
#endif`,Dd=`#ifdef USE_BUMPMAP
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
#endif`,Id=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ud=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Nd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Od=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Bd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,zd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Hd=`#define PI 3.141592653589793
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
} // validated`,Gd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Vd=`vec3 transformedNormal = objectNormal;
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
#endif`,Wd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Yd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$d="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Kd=`#ifdef USE_ENVMAP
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
#endif`,jd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Jd=`#ifdef USE_ENVMAP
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
#endif`,Qd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,tf=`#ifdef USE_ENVMAP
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
#endif`,ef=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,nf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,rf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,of=`#ifdef USE_GRADIENTMAP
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
}`,af=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hf=`uniform bool receiveShadow;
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
#endif`,uf=`#ifdef USE_ENVMAP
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
#endif`,df=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ff=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,pf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,mf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gf=`PhysicalMaterial material;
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
#endif`,vf=`struct PhysicalMaterial {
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
}`,_f=`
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
#endif`,xf=`#if defined( RE_IndirectDiffuse )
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
#endif`,yf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Mf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Sf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Tf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ef=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Af=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Rf=`#if defined( USE_POINTS_UV )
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
#endif`,Cf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Pf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Lf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Df=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,If=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Uf=`#ifdef USE_MORPHTARGETS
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
#endif`,Nf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ff=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,kf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Of=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Hf=`#ifdef USE_NORMALMAP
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
#endif`,Gf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Vf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Yf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$f=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Kf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Qf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ep=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,np=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ip=`float getShadowMask() {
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
}`,sp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,rp=`#ifdef USE_SKINNING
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
#endif`,op=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ap=`#ifdef USE_SKINNING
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
#endif`,lp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,up=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,dp=`#ifdef USE_TRANSMISSION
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
#endif`,fp=`#ifdef USE_TRANSMISSION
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
#endif`,pp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const _p=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xp=`uniform sampler2D t2D;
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
}`,yp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Sp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wp=`#include <common>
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
}`,Tp=`#if DEPTH_PACKING == 3200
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
}`,Ep=`#define DISTANCE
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
}`,Ap=`#define DISTANCE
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
}`,Rp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pp=`uniform float scale;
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
}`,Lp=`uniform vec3 diffuse;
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
}`,Dp=`#include <common>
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
}`,Ip=`uniform vec3 diffuse;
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
}`,Up=`#define LAMBERT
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
}`,Np=`#define LAMBERT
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
}`,Fp=`#define MATCAP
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
}`,kp=`#define MATCAP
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
}`,Op=`#define NORMAL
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
}`,Bp=`#define NORMAL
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
}`,zp=`#define PHONG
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
}`,Hp=`#define PHONG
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
}`,Gp=`#define STANDARD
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
}`,Vp=`#define STANDARD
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
}`,Wp=`#define TOON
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
}`,Xp=`#define TOON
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
}`,Yp=`uniform float size;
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
}`,qp=`uniform vec3 diffuse;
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
}`,$p=`#include <common>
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
}`,Zp=`uniform vec3 color;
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
}`,Kp=`uniform float rotation;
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
}`,jp=`uniform vec3 diffuse;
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
}`,Xt={alphahash_fragment:_d,alphahash_pars_fragment:xd,alphamap_fragment:yd,alphamap_pars_fragment:Md,alphatest_fragment:Sd,alphatest_pars_fragment:bd,aomap_fragment:wd,aomap_pars_fragment:Td,batching_pars_vertex:Ed,batching_vertex:Ad,begin_vertex:Rd,beginnormal_vertex:Cd,bsdfs:Pd,iridescence_fragment:Ld,bumpmap_pars_fragment:Dd,clipping_planes_fragment:Id,clipping_planes_pars_fragment:Ud,clipping_planes_pars_vertex:Nd,clipping_planes_vertex:Fd,color_fragment:kd,color_pars_fragment:Od,color_pars_vertex:Bd,color_vertex:zd,common:Hd,cube_uv_reflection_fragment:Gd,defaultnormal_vertex:Vd,displacementmap_pars_vertex:Wd,displacementmap_vertex:Xd,emissivemap_fragment:Yd,emissivemap_pars_fragment:qd,colorspace_fragment:$d,colorspace_pars_fragment:Zd,envmap_fragment:Kd,envmap_common_pars_fragment:jd,envmap_pars_fragment:Jd,envmap_pars_vertex:Qd,envmap_physical_pars_fragment:uf,envmap_vertex:tf,fog_vertex:ef,fog_pars_vertex:nf,fog_fragment:sf,fog_pars_fragment:rf,gradientmap_pars_fragment:of,lightmap_pars_fragment:af,lights_lambert_fragment:lf,lights_lambert_pars_fragment:cf,lights_pars_begin:hf,lights_toon_fragment:df,lights_toon_pars_fragment:ff,lights_phong_fragment:pf,lights_phong_pars_fragment:mf,lights_physical_fragment:gf,lights_physical_pars_fragment:vf,lights_fragment_begin:_f,lights_fragment_maps:xf,lights_fragment_end:yf,logdepthbuf_fragment:Mf,logdepthbuf_pars_fragment:Sf,logdepthbuf_pars_vertex:bf,logdepthbuf_vertex:wf,map_fragment:Tf,map_pars_fragment:Ef,map_particle_fragment:Af,map_particle_pars_fragment:Rf,metalnessmap_fragment:Cf,metalnessmap_pars_fragment:Pf,morphinstance_vertex:Lf,morphcolor_vertex:Df,morphnormal_vertex:If,morphtarget_pars_vertex:Uf,morphtarget_vertex:Nf,normal_fragment_begin:Ff,normal_fragment_maps:kf,normal_pars_fragment:Of,normal_pars_vertex:Bf,normal_vertex:zf,normalmap_pars_fragment:Hf,clearcoat_normal_fragment_begin:Gf,clearcoat_normal_fragment_maps:Vf,clearcoat_pars_fragment:Wf,iridescence_pars_fragment:Xf,opaque_fragment:Yf,packing:qf,premultiplied_alpha_fragment:$f,project_vertex:Zf,dithering_fragment:Kf,dithering_pars_fragment:jf,roughnessmap_fragment:Jf,roughnessmap_pars_fragment:Qf,shadowmap_pars_fragment:tp,shadowmap_pars_vertex:ep,shadowmap_vertex:np,shadowmask_pars_fragment:ip,skinbase_vertex:sp,skinning_pars_vertex:rp,skinning_vertex:op,skinnormal_vertex:ap,specularmap_fragment:lp,specularmap_pars_fragment:cp,tonemapping_fragment:hp,tonemapping_pars_fragment:up,transmission_fragment:dp,transmission_pars_fragment:fp,uv_pars_fragment:pp,uv_pars_vertex:mp,uv_vertex:gp,worldpos_vertex:vp,background_vert:_p,background_frag:xp,backgroundCube_vert:yp,backgroundCube_frag:Mp,cube_vert:Sp,cube_frag:bp,depth_vert:wp,depth_frag:Tp,distanceRGBA_vert:Ep,distanceRGBA_frag:Ap,equirect_vert:Rp,equirect_frag:Cp,linedashed_vert:Pp,linedashed_frag:Lp,meshbasic_vert:Dp,meshbasic_frag:Ip,meshlambert_vert:Up,meshlambert_frag:Np,meshmatcap_vert:Fp,meshmatcap_frag:kp,meshnormal_vert:Op,meshnormal_frag:Bp,meshphong_vert:zp,meshphong_frag:Hp,meshphysical_vert:Gp,meshphysical_frag:Vp,meshtoon_vert:Wp,meshtoon_frag:Xp,points_vert:Yp,points_frag:qp,shadow_vert:$p,shadow_frag:Zp,sprite_vert:Kp,sprite_frag:jp},ht={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},un={basic:{uniforms:Ue([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.fog]),vertexShader:Xt.meshbasic_vert,fragmentShader:Xt.meshbasic_frag},lambert:{uniforms:Ue([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new zt(0)}}]),vertexShader:Xt.meshlambert_vert,fragmentShader:Xt.meshlambert_frag},phong:{uniforms:Ue([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30}}]),vertexShader:Xt.meshphong_vert,fragmentShader:Xt.meshphong_frag},standard:{uniforms:Ue([ht.common,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.roughnessmap,ht.metalnessmap,ht.fog,ht.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag},toon:{uniforms:Ue([ht.common,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.gradientmap,ht.fog,ht.lights,{emissive:{value:new zt(0)}}]),vertexShader:Xt.meshtoon_vert,fragmentShader:Xt.meshtoon_frag},matcap:{uniforms:Ue([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,{matcap:{value:null}}]),vertexShader:Xt.meshmatcap_vert,fragmentShader:Xt.meshmatcap_frag},points:{uniforms:Ue([ht.points,ht.fog]),vertexShader:Xt.points_vert,fragmentShader:Xt.points_frag},dashed:{uniforms:Ue([ht.common,ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xt.linedashed_vert,fragmentShader:Xt.linedashed_frag},depth:{uniforms:Ue([ht.common,ht.displacementmap]),vertexShader:Xt.depth_vert,fragmentShader:Xt.depth_frag},normal:{uniforms:Ue([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,{opacity:{value:1}}]),vertexShader:Xt.meshnormal_vert,fragmentShader:Xt.meshnormal_frag},sprite:{uniforms:Ue([ht.sprite,ht.fog]),vertexShader:Xt.sprite_vert,fragmentShader:Xt.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xt.background_vert,fragmentShader:Xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:Xt.backgroundCube_vert,fragmentShader:Xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xt.cube_vert,fragmentShader:Xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xt.equirect_vert,fragmentShader:Xt.equirect_frag},distanceRGBA:{uniforms:Ue([ht.common,ht.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xt.distanceRGBA_vert,fragmentShader:Xt.distanceRGBA_frag},shadow:{uniforms:Ue([ht.lights,ht.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:Xt.shadow_vert,fragmentShader:Xt.shadow_frag}};un.physical={uniforms:Ue([un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag};const or={r:0,b:0,g:0},si=new gn,Jp=new re;function Qp(i,t,e,n,s,r,o){const a=new zt(0);let l=r===!0?0:1,c,h,d=null,u=0,f=null;function m(M){let x=M.isScene===!0?M.background:null;return x&&x.isTexture&&(x=(M.backgroundBlurriness>0?e:t).get(x)),x}function v(M){let x=!1;const y=m(M);y===null?p(a,l):y&&y.isColor&&(p(y,1),x=!0);const P=i.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,o):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(M,x){const y=m(x);y&&(y.isCubeTexture||y.mapping===Gr)?(h===void 0&&(h=new ut(new ee(1,1,1),new Fe({name:"BackgroundCubeMaterial",uniforms:Qi(un.backgroundCube.uniforms),vertexShader:un.backgroundCube.vertexShader,fragmentShader:un.backgroundCube.fragmentShader,side:De,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,T,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),si.copy(x.backgroundRotation),si.x*=-1,si.y*=-1,si.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(si.y*=-1,si.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Jp.makeRotationFromEuler(si)),h.material.toneMapped=Zt.getTransfer(y.colorSpace)!==ne,(d!==y||u!==y.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,d=y,u=y.version,f=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new ut(new gi(2,2),new Fe({name:"BackgroundMaterial",uniforms:Qi(un.background.uniforms),vertexShader:un.background.vertexShader,fragmentShader:un.background.fragmentShader,side:jn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=Zt.getTransfer(y.colorSpace)!==ne,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(d!==y||u!==y.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,d=y,u=y.version,f=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,x){M.getRGB(or,yh(i)),n.buffers.color.setClear(or.r,or.g,or.b,x,o)}return{getClearColor:function(){return a},setClearColor:function(M,x=1){a.set(M),l=x,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(a,l)},render:v,addToRenderList:g}}function tm(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let r=s,o=!1;function a(_,L,U,F,V){let z=!1;const k=d(F,U,L);r!==k&&(r=k,c(r.object)),z=f(_,F,U,V),z&&m(_,F,U,V),V!==null&&t.update(V,i.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,y(_,L,U,F),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return i.createVertexArray()}function c(_){return i.bindVertexArray(_)}function h(_){return i.deleteVertexArray(_)}function d(_,L,U){const F=U.wireframe===!0;let V=n[_.id];V===void 0&&(V={},n[_.id]=V);let z=V[L.id];z===void 0&&(z={},V[L.id]=z);let k=z[F];return k===void 0&&(k=u(l()),z[F]=k),k}function u(_){const L=[],U=[],F=[];for(let V=0;V<e;V++)L[V]=0,U[V]=0,F[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:U,attributeDivisors:F,object:_,attributes:{},index:null}}function f(_,L,U,F){const V=r.attributes,z=L.attributes;let k=0;const Y=U.getAttributes();for(const G in Y)if(Y[G].location>=0){const at=V[G];let pt=z[G];if(pt===void 0&&(G==="instanceMatrix"&&_.instanceMatrix&&(pt=_.instanceMatrix),G==="instanceColor"&&_.instanceColor&&(pt=_.instanceColor)),at===void 0||at.attribute!==pt||pt&&at.data!==pt.data)return!0;k++}return r.attributesNum!==k||r.index!==F}function m(_,L,U,F){const V={},z=L.attributes;let k=0;const Y=U.getAttributes();for(const G in Y)if(Y[G].location>=0){let at=z[G];at===void 0&&(G==="instanceMatrix"&&_.instanceMatrix&&(at=_.instanceMatrix),G==="instanceColor"&&_.instanceColor&&(at=_.instanceColor));const pt={};pt.attribute=at,at&&at.data&&(pt.data=at.data),V[G]=pt,k++}r.attributes=V,r.attributesNum=k,r.index=F}function v(){const _=r.newAttributes;for(let L=0,U=_.length;L<U;L++)_[L]=0}function g(_){p(_,0)}function p(_,L){const U=r.newAttributes,F=r.enabledAttributes,V=r.attributeDivisors;U[_]=1,F[_]===0&&(i.enableVertexAttribArray(_),F[_]=1),V[_]!==L&&(i.vertexAttribDivisor(_,L),V[_]=L)}function M(){const _=r.newAttributes,L=r.enabledAttributes;for(let U=0,F=L.length;U<F;U++)L[U]!==_[U]&&(i.disableVertexAttribArray(U),L[U]=0)}function x(_,L,U,F,V,z,k){k===!0?i.vertexAttribIPointer(_,L,U,V,z):i.vertexAttribPointer(_,L,U,F,V,z)}function y(_,L,U,F){v();const V=F.attributes,z=U.getAttributes(),k=L.defaultAttributeValues;for(const Y in z){const G=z[Y];if(G.location>=0){let it=V[Y];if(it===void 0&&(Y==="instanceMatrix"&&_.instanceMatrix&&(it=_.instanceMatrix),Y==="instanceColor"&&_.instanceColor&&(it=_.instanceColor)),it!==void 0){const at=it.normalized,pt=it.itemSize,Nt=t.get(it);if(Nt===void 0)continue;const Yt=Nt.buffer,$=Nt.type,st=Nt.bytesPerElement,bt=$===i.INT||$===i.UNSIGNED_INT||it.gpuType===Ha;if(it.isInterleavedBufferAttribute){const lt=it.data,Dt=lt.stride,Ot=it.offset;if(lt.isInstancedInterleavedBuffer){for(let Ft=0;Ft<G.locationSize;Ft++)p(G.location+Ft,lt.meshPerAttribute);_.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Ft=0;Ft<G.locationSize;Ft++)g(G.location+Ft);i.bindBuffer(i.ARRAY_BUFFER,Yt);for(let Ft=0;Ft<G.locationSize;Ft++)x(G.location+Ft,pt/G.locationSize,$,at,Dt*st,(Ot+pt/G.locationSize*Ft)*st,bt)}else{if(it.isInstancedBufferAttribute){for(let lt=0;lt<G.locationSize;lt++)p(G.location+lt,it.meshPerAttribute);_.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let lt=0;lt<G.locationSize;lt++)g(G.location+lt);i.bindBuffer(i.ARRAY_BUFFER,Yt);for(let lt=0;lt<G.locationSize;lt++)x(G.location+lt,pt/G.locationSize,$,at,pt*st,pt/G.locationSize*lt*st,bt)}}else if(k!==void 0){const at=k[Y];if(at!==void 0)switch(at.length){case 2:i.vertexAttrib2fv(G.location,at);break;case 3:i.vertexAttrib3fv(G.location,at);break;case 4:i.vertexAttrib4fv(G.location,at);break;default:i.vertexAttrib1fv(G.location,at)}}}}M()}function P(){A();for(const _ in n){const L=n[_];for(const U in L){const F=L[U];for(const V in F)h(F[V].object),delete F[V];delete L[U]}delete n[_]}}function T(_){if(n[_.id]===void 0)return;const L=n[_.id];for(const U in L){const F=L[U];for(const V in F)h(F[V].object),delete F[V];delete L[U]}delete n[_.id]}function E(_){for(const L in n){const U=n[L];if(U[_.id]===void 0)continue;const F=U[_.id];for(const V in F)h(F[V].object),delete F[V];delete U[_.id]}}function A(){S(),o=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:S,dispose:P,releaseStatesOfGeometry:T,releaseStatesOfProgram:E,initAttributes:v,enableAttribute:g,disableUnusedAttributes:M}}function em(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,d){d!==0&&(i.drawArraysInstanced(n,c,h,d),e.update(h,n,d))}function a(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let f=0;for(let m=0;m<d;m++)f+=h[m];e.update(f,n,1)}function l(c,h,d,u){if(d===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)o(c[m],h[m],u[m]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,d);let m=0;for(let v=0;v<d;v++)m+=h[v]*u[v];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function nm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==an&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){const A=E===Un&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==kn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Cn&&!A)}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=m>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:M,maxVaryings:x,maxFragmentUniforms:y,vertexTextures:P,maxSamples:T}}function im(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new oi,a=new Vt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){const m=d.clippingPlanes,v=d.clipIntersection,g=d.clipShadows,p=i.get(d);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{const M=r?0:n,x=M*4;let y=p.clippingState||null;l.value=y,y=h(m,u,x,f);for(let P=0;P!==x;++P)y[P]=e[P];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,m){const v=d!==null?d.length:0;let g=null;if(v!==0){if(g=l.value,m!==!0||g===null){const p=f+v*4,M=u.matrixWorldInverse;a.getNormalMatrix(M),(g===null||g.length<p)&&(g=new Float32Array(p));for(let x=0,y=f;x!==v;++x,y+=4)o.copy(d[x]).applyMatrix4(M,a),o.normal.toArray(g,y),g[y+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function sm(i){let t=new WeakMap;function e(o,a){return a===Zo?o.mapping=$i:a===Ko&&(o.mapping=Zi),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Zo||a===Ko)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new pd(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class Za extends Mh{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const zi=4,Wl=[.125,.215,.35,.446,.526,.582],hi=20,yo=new Za,Xl=new zt;let Mo=null,So=0,bo=0,wo=!1;const ai=(1+Math.sqrt(5))/2,Ii=1/ai,Yl=[new I(-ai,Ii,0),new I(ai,Ii,0),new I(-Ii,0,ai),new I(Ii,0,ai),new I(0,ai,-Ii),new I(0,ai,Ii),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)];class Ea{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Mo=this._renderer.getRenderTarget(),So=this._renderer.getActiveCubeFace(),bo=this._renderer.getActiveMipmapLevel(),wo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$l(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Mo,So,bo),this._renderer.xr.enabled=wo,t.scissorTest=!1,ar(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===$i||t.mapping===Zi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Mo=this._renderer.getRenderTarget(),So=this._renderer.getActiveCubeFace(),bo=this._renderer.getActiveMipmapLevel(),wo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:mn,minFilter:mn,generateMipmaps:!1,type:Un,format:an,colorSpace:es,depthBuffer:!1},s=ql(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ql(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=rm(r)),this._blurMaterial=om(r,t,e)}return s}_compileMaterial(t){const e=new ut(this._lodPlanes[0],t);this._renderer.compile(e,yo)}_sceneToCubeUV(t,e,n,s){const a=new qe(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(Xl),h.toneMapping=Zn,h.autoClear=!1;const f=new Kn({name:"PMREM.Background",side:De,depthWrite:!1,depthTest:!1}),m=new ut(new ee,f);let v=!1;const g=t.background;g?g.isColor&&(f.color.copy(g),t.background=null,v=!0):(f.color.copy(Xl),v=!0);for(let p=0;p<6;p++){const M=p%3;M===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):M===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));const x=this._cubeSize;ar(s,M*x,p>2?x:0,x,x),h.setRenderTarget(s),v&&h.render(m,a),h.render(t,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=g}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===$i||t.mapping===Zi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$l());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new ut(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;ar(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,yo)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Yl[(s-r-1)%Yl.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new ut(this._lodPlanes[s],c),u=c.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*hi-1),v=r/m,g=isFinite(r)?1+Math.floor(h*v):hi;g>hi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${hi}`);const p=[];let M=0;for(let E=0;E<hi;++E){const A=E/v,S=Math.exp(-A*A/2);p.push(S),E===0?M+=S:E<g&&(M+=2*S)}for(let E=0;E<p.length;E++)p[E]=p[E]/M;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:x}=this;u.dTheta.value=m,u.mipInt.value=x-n;const y=this._sizeLods[s],P=3*y*(s>x-zi?s-x+zi:0),T=4*(this._cubeSize-y);ar(e,P,T,3*y,2*y),l.setRenderTarget(e),l.render(d,yo)}}function rm(i){const t=[],e=[],n=[];let s=i;const r=i-zi+1+Wl.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>i-zi?l=Wl[o-i+zi-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,m=6,v=3,g=2,p=1,M=new Float32Array(v*m*f),x=new Float32Array(g*m*f),y=new Float32Array(p*m*f);for(let T=0;T<f;T++){const E=T%3*2/3-1,A=T>2?0:-1,S=[E,A,0,E+2/3,A,0,E+2/3,A+1,0,E,A,0,E+2/3,A+1,0,E,A+1,0];M.set(S,v*m*T),x.set(u,g*m*T);const _=[T,T,T,T,T,T];y.set(_,p*m*T)}const P=new Te;P.setAttribute("position",new ze(M,v)),P.setAttribute("uv",new ze(x,g)),P.setAttribute("faceIndex",new ze(y,p)),t.push(P),s>zi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function ql(i,t,e){const n=new cn(i,t,e);return n.texture.mapping=Gr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ar(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function om(i,t,e){const n=new Float32Array(hi),s=new I(0,1,0);return new Fe({name:"SphericalGaussianBlur",defines:{n:hi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ka(),fragmentShader:`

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
		`,blending:In,depthTest:!1,depthWrite:!1})}function $l(){return new Fe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ka(),fragmentShader:`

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
		`,blending:In,depthTest:!1,depthWrite:!1})}function Zl(){return new Fe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ka(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:In,depthTest:!1,depthWrite:!1})}function Ka(){return`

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
	`}function am(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Zo||l===Ko,h=l===$i||l===Zi;if(c||h){let d=t.get(a);const u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new Ea(i)),d=c?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{const f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new Ea(i)),d=c?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function lm(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&vs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function cm(i,t,e,n){const s={},r=new WeakMap;function o(d){const u=d.target;u.index!==null&&t.remove(u.index);for(const m in u.attributes)t.remove(u.attributes[m]);for(const m in u.morphAttributes){const v=u.morphAttributes[m];for(let g=0,p=v.length;g<p;g++)t.remove(v[g])}u.removeEventListener("dispose",o),delete s[u.id];const f=r.get(u);f&&(t.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(d,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function l(d){const u=d.attributes;for(const m in u)t.update(u[m],i.ARRAY_BUFFER);const f=d.morphAttributes;for(const m in f){const v=f[m];for(let g=0,p=v.length;g<p;g++)t.update(v[g],i.ARRAY_BUFFER)}}function c(d){const u=[],f=d.index,m=d.attributes.position;let v=0;if(f!==null){const M=f.array;v=f.version;for(let x=0,y=M.length;x<y;x+=3){const P=M[x+0],T=M[x+1],E=M[x+2];u.push(P,T,T,E,E,P)}}else if(m!==void 0){const M=m.array;v=m.version;for(let x=0,y=M.length/3-1;x<y;x+=3){const P=x+0,T=x+1,E=x+2;u.push(P,T,T,E,E,P)}}else return;const g=new(fh(u)?xh:_h)(u,1);g.version=v;const p=r.get(d);p&&t.remove(p),r.set(d,g)}function h(d){const u=r.get(d);if(u){const f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function hm(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*o),e.update(f,n,1)}function c(u,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,u*o,m),e.update(f,n,m))}function h(u,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];e.update(g,n,1)}function d(u,f,m,v){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<u.length;p++)c(u[p]/o,f[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,u,0,v,0,m);let p=0;for(let M=0;M<m;M++)p+=f[M]*v[M];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function um(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function dm(i,t,e){const n=new WeakMap,s=new se;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(a);if(u===void 0||u.count!==d){let _=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",_)};var f=_;u!==void 0&&u.texture.dispose();const m=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],M=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let y=0;m===!0&&(y=1),v===!0&&(y=2),g===!0&&(y=3);let P=a.attributes.position.count*y,T=1;P>t.maxTextureSize&&(T=Math.ceil(P/t.maxTextureSize),P=t.maxTextureSize);const E=new Float32Array(P*T*4*d),A=new mh(E,P,T,d);A.type=Cn,A.needsUpdate=!0;const S=y*4;for(let L=0;L<d;L++){const U=p[L],F=M[L],V=x[L],z=P*T*4*L;for(let k=0;k<U.count;k++){const Y=k*S;m===!0&&(s.fromBufferAttribute(U,k),E[z+Y+0]=s.x,E[z+Y+1]=s.y,E[z+Y+2]=s.z,E[z+Y+3]=0),v===!0&&(s.fromBufferAttribute(F,k),E[z+Y+4]=s.x,E[z+Y+5]=s.y,E[z+Y+6]=s.z,E[z+Y+7]=0),g===!0&&(s.fromBufferAttribute(V,k),E[z+Y+8]=s.x,E[z+Y+9]=s.y,E[z+Y+10]=s.z,E[z+Y+11]=V.itemSize===4?s.w:1)}}u={count:d,texture:A,size:new tt(P,T)},n.set(a,u),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let m=0;for(let g=0;g<c.length;g++)m+=c[g];const v=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function fm(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,d=t.get(l,h);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return d}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}class wh extends ke{constructor(t,e,n,s,r,o,a,l,c,h=Wi){if(h!==Wi&&h!==Ji)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Wi&&(n=mi),n===void 0&&h===Ji&&(n=ji),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:ln,this.minFilter=l!==void 0?l:ln,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Th=new ke,Kl=new wh(1,1),Eh=new mh,Ah=new Qu,Rh=new Sh,jl=[],Jl=[],Ql=new Float32Array(16),tc=new Float32Array(9),ec=new Float32Array(4);function is(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=jl[s];if(r===void 0&&(r=new Float32Array(s),jl[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Me(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Se(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Wr(i,t){let e=Jl[t];e===void 0&&(e=new Int32Array(t),Jl[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function pm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function mm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;i.uniform2fv(this.addr,t),Se(e,t)}}function gm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Me(e,t))return;i.uniform3fv(this.addr,t),Se(e,t)}}function vm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;i.uniform4fv(this.addr,t),Se(e,t)}}function _m(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Se(e,t)}else{if(Me(e,n))return;ec.set(n),i.uniformMatrix2fv(this.addr,!1,ec),Se(e,n)}}function xm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Se(e,t)}else{if(Me(e,n))return;tc.set(n),i.uniformMatrix3fv(this.addr,!1,tc),Se(e,n)}}function ym(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Se(e,t)}else{if(Me(e,n))return;Ql.set(n),i.uniformMatrix4fv(this.addr,!1,Ql),Se(e,n)}}function Mm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Sm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;i.uniform2iv(this.addr,t),Se(e,t)}}function bm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Me(e,t))return;i.uniform3iv(this.addr,t),Se(e,t)}}function wm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;i.uniform4iv(this.addr,t),Se(e,t)}}function Tm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Em(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;i.uniform2uiv(this.addr,t),Se(e,t)}}function Am(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Me(e,t))return;i.uniform3uiv(this.addr,t),Se(e,t)}}function Rm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;i.uniform4uiv(this.addr,t),Se(e,t)}}function Cm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Kl.compareFunction=dh,r=Kl):r=Th,e.setTexture2D(t||r,s)}function Pm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Ah,s)}function Lm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Rh,s)}function Dm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Eh,s)}function Im(i){switch(i){case 5126:return pm;case 35664:return mm;case 35665:return gm;case 35666:return vm;case 35674:return _m;case 35675:return xm;case 35676:return ym;case 5124:case 35670:return Mm;case 35667:case 35671:return Sm;case 35668:case 35672:return bm;case 35669:case 35673:return wm;case 5125:return Tm;case 36294:return Em;case 36295:return Am;case 36296:return Rm;case 35678:case 36198:case 36298:case 36306:case 35682:return Cm;case 35679:case 36299:case 36307:return Pm;case 35680:case 36300:case 36308:case 36293:return Lm;case 36289:case 36303:case 36311:case 36292:return Dm}}function Um(i,t){i.uniform1fv(this.addr,t)}function Nm(i,t){const e=is(t,this.size,2);i.uniform2fv(this.addr,e)}function Fm(i,t){const e=is(t,this.size,3);i.uniform3fv(this.addr,e)}function km(i,t){const e=is(t,this.size,4);i.uniform4fv(this.addr,e)}function Om(i,t){const e=is(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Bm(i,t){const e=is(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function zm(i,t){const e=is(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Hm(i,t){i.uniform1iv(this.addr,t)}function Gm(i,t){i.uniform2iv(this.addr,t)}function Vm(i,t){i.uniform3iv(this.addr,t)}function Wm(i,t){i.uniform4iv(this.addr,t)}function Xm(i,t){i.uniform1uiv(this.addr,t)}function Ym(i,t){i.uniform2uiv(this.addr,t)}function qm(i,t){i.uniform3uiv(this.addr,t)}function $m(i,t){i.uniform4uiv(this.addr,t)}function Zm(i,t,e){const n=this.cache,s=t.length,r=Wr(e,s);Me(n,r)||(i.uniform1iv(this.addr,r),Se(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Th,r[o])}function Km(i,t,e){const n=this.cache,s=t.length,r=Wr(e,s);Me(n,r)||(i.uniform1iv(this.addr,r),Se(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Ah,r[o])}function jm(i,t,e){const n=this.cache,s=t.length,r=Wr(e,s);Me(n,r)||(i.uniform1iv(this.addr,r),Se(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Rh,r[o])}function Jm(i,t,e){const n=this.cache,s=t.length,r=Wr(e,s);Me(n,r)||(i.uniform1iv(this.addr,r),Se(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Eh,r[o])}function Qm(i){switch(i){case 5126:return Um;case 35664:return Nm;case 35665:return Fm;case 35666:return km;case 35674:return Om;case 35675:return Bm;case 35676:return zm;case 5124:case 35670:return Hm;case 35667:case 35671:return Gm;case 35668:case 35672:return Vm;case 35669:case 35673:return Wm;case 5125:return Xm;case 36294:return Ym;case 36295:return qm;case 36296:return $m;case 35678:case 36198:case 36298:case 36306:case 35682:return Zm;case 35679:case 36299:case 36307:return Km;case 35680:case 36300:case 36308:case 36293:return jm;case 36289:case 36303:case 36311:case 36292:return Jm}}class t0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Im(e.type)}}class e0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Qm(e.type)}}class n0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const To=/(\w+)(\])?(\[|\.)?/g;function nc(i,t){i.seq.push(t),i.map[t.id]=t}function i0(i,t,e){const n=i.name,s=n.length;for(To.lastIndex=0;;){const r=To.exec(n),o=To.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){nc(e,c===void 0?new t0(a,i,t):new e0(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new n0(a),nc(e,d)),e=d}}}class Rr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);i0(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function ic(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const s0=37297;let r0=0;function o0(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const sc=new Vt;function a0(i){Zt._getMatrix(sc,Zt.workingColorSpace,i);const t=`mat3( ${sc.elements.map(e=>e.toFixed(4))} )`;switch(Zt.getTransfer(i)){case Vr:return[t,"LinearTransferOETF"];case ne:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function rc(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+o0(i.getShaderSource(t),o)}else return s}function l0(i,t){const e=a0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function c0(i,t){let e;switch(t){case Zc:e="Linear";break;case Kc:e="Reinhard";break;case jc:e="Cineon";break;case za:e="ACESFilmic";break;case Jc:e="AgX";break;case Qc:e="Neutral";break;case Du:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const lr=new I;function h0(){Zt.getLuminanceCoefficients(lr);const i=lr.x.toFixed(4),t=lr.y.toFixed(4),e=lr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function u0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_s).join(`
`)}function d0(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function f0(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function _s(i){return i!==""}function oc(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ac(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const p0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Aa(i){return i.replace(p0,g0)}const m0=new Map;function g0(i,t){let e=Xt[t];if(e===void 0){const n=m0.get(t);if(n!==void 0)e=Xt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Aa(e)}const v0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lc(i){return i.replace(v0,_0)}function _0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function cc(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function x0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Yc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===qc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===En&&(t="SHADOWMAP_TYPE_VSM"),t}function y0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case $i:case Zi:t="ENVMAP_TYPE_CUBE";break;case Gr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function M0(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Zi:t="ENVMAP_MODE_REFRACTION";break}return t}function S0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case $c:t="ENVMAP_BLENDING_MULTIPLY";break;case Pu:t="ENVMAP_BLENDING_MIX";break;case Lu:t="ENVMAP_BLENDING_ADD";break}return t}function b0(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function w0(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=x0(e),c=y0(e),h=M0(e),d=S0(e),u=b0(e),f=u0(e),m=d0(r),v=s.createProgram();let g,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(_s).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(_s).join(`
`),p.length>0&&(p+=`
`)):(g=[cc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_s).join(`
`),p=[cc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Zn?"#define TONE_MAPPING":"",e.toneMapping!==Zn?Xt.tonemapping_pars_fragment:"",e.toneMapping!==Zn?c0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Xt.colorspace_pars_fragment,l0("linearToOutputTexel",e.outputColorSpace),h0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(_s).join(`
`)),o=Aa(o),o=oc(o,e),o=ac(o,e),a=Aa(a),a=oc(a,e),a=ac(a,e),o=lc(o),a=lc(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===bl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===bl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=M+g+o,y=M+p+a,P=ic(s,s.VERTEX_SHADER,x),T=ic(s,s.FRAGMENT_SHADER,y);s.attachShader(v,P),s.attachShader(v,T),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function E(L){if(i.debug.checkShaderErrors){const U=s.getProgramInfoLog(v).trim(),F=s.getShaderInfoLog(P).trim(),V=s.getShaderInfoLog(T).trim();let z=!0,k=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,P,T);else{const Y=rc(s,P,"vertex"),G=rc(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+U+`
`+Y+`
`+G)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(F===""||V==="")&&(k=!1);k&&(L.diagnostics={runnable:z,programLog:U,vertexShader:{log:F,prefix:g},fragmentShader:{log:V,prefix:p}})}s.deleteShader(P),s.deleteShader(T),A=new Rr(s,v),S=f0(s,v)}let A;this.getUniforms=function(){return A===void 0&&E(this),A};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(v,s0)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=r0++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=P,this.fragmentShader=T,this}let T0=0;class E0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new A0(t),e.set(t,n)),n}}class A0{constructor(t){this.id=T0++,this.code=t,this.usedTimes=0}}function R0(i,t,e,n,s,r,o){const a=new gh,l=new E0,c=new Set,h=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures;let f=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return c.add(S),S===0?"uv":`uv${S}`}function g(S,_,L,U,F){const V=U.fog,z=F.geometry,k=S.isMeshStandardMaterial?U.environment:null,Y=(S.isMeshStandardMaterial?e:t).get(S.envMap||k),G=Y&&Y.mapping===Gr?Y.image.height:null,it=m[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));const at=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,pt=at!==void 0?at.length:0;let Nt=0;z.morphAttributes.position!==void 0&&(Nt=1),z.morphAttributes.normal!==void 0&&(Nt=2),z.morphAttributes.color!==void 0&&(Nt=3);let Yt,$,st,bt;if(it){const te=un[it];Yt=te.vertexShader,$=te.fragmentShader}else Yt=S.vertexShader,$=S.fragmentShader,l.update(S),st=l.getVertexShaderID(S),bt=l.getFragmentShaderID(S);const lt=i.getRenderTarget(),Dt=i.state.buffers.depth.getReversed(),Ot=F.isInstancedMesh===!0,Ft=F.isBatchedMesh===!0,Kt=!!S.map,J=!!S.matcap,rt=!!Y,D=!!S.aoMap,Rt=!!S.lightMap,et=!!S.bumpMap,yt=!!S.normalMap,ct=!!S.displacementMap,It=!!S.emissiveMap,_t=!!S.metalnessMap,R=!!S.roughnessMap,b=S.anisotropy>0,H=S.clearcoat>0,Z=S.dispersion>0,Q=S.iridescence>0,K=S.sheen>0,wt=S.transmission>0,dt=b&&!!S.anisotropyMap,xt=H&&!!S.clearcoatMap,qt=H&&!!S.clearcoatNormalMap,nt=H&&!!S.clearcoatRoughnessMap,Mt=Q&&!!S.iridescenceMap,Ut=Q&&!!S.iridescenceThicknessMap,kt=K&&!!S.sheenColorMap,St=K&&!!S.sheenRoughnessMap,$t=!!S.specularMap,Wt=!!S.specularColorMap,oe=!!S.specularIntensityMap,N=wt&&!!S.transmissionMap,ft=wt&&!!S.thicknessMap,q=!!S.gradientMap,j=!!S.alphaMap,vt=S.alphaTest>0,mt=!!S.alphaHash,Ht=!!S.extensions;let pe=Zn;S.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(pe=i.toneMapping);const Re={shaderID:it,shaderType:S.type,shaderName:S.name,vertexShader:Yt,fragmentShader:$,defines:S.defines,customVertexShaderID:st,customFragmentShaderID:bt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:Ft,batchingColor:Ft&&F._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&F.instanceColor!==null,instancingMorph:Ot&&F.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:lt===null?i.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:es,alphaToCoverage:!!S.alphaToCoverage,map:Kt,matcap:J,envMap:rt,envMapMode:rt&&Y.mapping,envMapCubeUVHeight:G,aoMap:D,lightMap:Rt,bumpMap:et,normalMap:yt,displacementMap:u&&ct,emissiveMap:It,normalMapObjectSpace:yt&&S.normalMapType===Fu,normalMapTangentSpace:yt&&S.normalMapType===uh,metalnessMap:_t,roughnessMap:R,anisotropy:b,anisotropyMap:dt,clearcoat:H,clearcoatMap:xt,clearcoatNormalMap:qt,clearcoatRoughnessMap:nt,dispersion:Z,iridescence:Q,iridescenceMap:Mt,iridescenceThicknessMap:Ut,sheen:K,sheenColorMap:kt,sheenRoughnessMap:St,specularMap:$t,specularColorMap:Wt,specularIntensityMap:oe,transmission:wt,transmissionMap:N,thicknessMap:ft,gradientMap:q,opaque:S.transparent===!1&&S.blending===fi&&S.alphaToCoverage===!1,alphaMap:j,alphaTest:vt,alphaHash:mt,combine:S.combine,mapUv:Kt&&v(S.map.channel),aoMapUv:D&&v(S.aoMap.channel),lightMapUv:Rt&&v(S.lightMap.channel),bumpMapUv:et&&v(S.bumpMap.channel),normalMapUv:yt&&v(S.normalMap.channel),displacementMapUv:ct&&v(S.displacementMap.channel),emissiveMapUv:It&&v(S.emissiveMap.channel),metalnessMapUv:_t&&v(S.metalnessMap.channel),roughnessMapUv:R&&v(S.roughnessMap.channel),anisotropyMapUv:dt&&v(S.anisotropyMap.channel),clearcoatMapUv:xt&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:qt&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Mt&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:Ut&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:kt&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:St&&v(S.sheenRoughnessMap.channel),specularMapUv:$t&&v(S.specularMap.channel),specularColorMapUv:Wt&&v(S.specularColorMap.channel),specularIntensityMapUv:oe&&v(S.specularIntensityMap.channel),transmissionMapUv:N&&v(S.transmissionMap.channel),thicknessMapUv:ft&&v(S.thicknessMap.channel),alphaMapUv:j&&v(S.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(yt||b),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!z.attributes.uv&&(Kt||j),fog:!!V,useFog:S.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Dt,skinning:F.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:pt,morphTextureStride:Nt,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:pe,decodeVideoTexture:Kt&&S.map.isVideoTexture===!0&&Zt.getTransfer(S.map.colorSpace)===ne,decodeVideoTextureEmissive:It&&S.emissiveMap.isVideoTexture===!0&&Zt.getTransfer(S.emissiveMap.colorSpace)===ne,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===dn,flipSided:S.side===De,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ht&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ht&&S.extensions.multiDraw===!0||Ft)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Re.vertexUv1s=c.has(1),Re.vertexUv2s=c.has(2),Re.vertexUv3s=c.has(3),c.clear(),Re}function p(S){const _=[];if(S.shaderID?_.push(S.shaderID):(_.push(S.customVertexShaderID),_.push(S.customFragmentShaderID)),S.defines!==void 0)for(const L in S.defines)_.push(L),_.push(S.defines[L]);return S.isRawShaderMaterial===!1&&(M(_,S),x(_,S),_.push(i.outputColorSpace)),_.push(S.customProgramCacheKey),_.join()}function M(S,_){S.push(_.precision),S.push(_.outputColorSpace),S.push(_.envMapMode),S.push(_.envMapCubeUVHeight),S.push(_.mapUv),S.push(_.alphaMapUv),S.push(_.lightMapUv),S.push(_.aoMapUv),S.push(_.bumpMapUv),S.push(_.normalMapUv),S.push(_.displacementMapUv),S.push(_.emissiveMapUv),S.push(_.metalnessMapUv),S.push(_.roughnessMapUv),S.push(_.anisotropyMapUv),S.push(_.clearcoatMapUv),S.push(_.clearcoatNormalMapUv),S.push(_.clearcoatRoughnessMapUv),S.push(_.iridescenceMapUv),S.push(_.iridescenceThicknessMapUv),S.push(_.sheenColorMapUv),S.push(_.sheenRoughnessMapUv),S.push(_.specularMapUv),S.push(_.specularColorMapUv),S.push(_.specularIntensityMapUv),S.push(_.transmissionMapUv),S.push(_.thicknessMapUv),S.push(_.combine),S.push(_.fogExp2),S.push(_.sizeAttenuation),S.push(_.morphTargetsCount),S.push(_.morphAttributeCount),S.push(_.numDirLights),S.push(_.numPointLights),S.push(_.numSpotLights),S.push(_.numSpotLightMaps),S.push(_.numHemiLights),S.push(_.numRectAreaLights),S.push(_.numDirLightShadows),S.push(_.numPointLightShadows),S.push(_.numSpotLightShadows),S.push(_.numSpotLightShadowsWithMaps),S.push(_.numLightProbes),S.push(_.shadowMapType),S.push(_.toneMapping),S.push(_.numClippingPlanes),S.push(_.numClipIntersection),S.push(_.depthPacking)}function x(S,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reverseDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),S.push(a.mask)}function y(S){const _=m[S.type];let L;if(_){const U=un[_];L=Cs.clone(U.uniforms)}else L=S.uniforms;return L}function P(S,_){let L;for(let U=0,F=h.length;U<F;U++){const V=h[U];if(V.cacheKey===_){L=V,++L.usedTimes;break}}return L===void 0&&(L=new w0(i,_,S,r),h.push(L)),L}function T(S){if(--S.usedTimes===0){const _=h.indexOf(S);h[_]=h[h.length-1],h.pop(),S.destroy()}}function E(S){l.remove(S)}function A(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:P,releaseProgram:T,releaseShaderCache:E,programs:h,dispose:A}}function C0(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function P0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function hc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function uc(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d,u,f,m,v,g){let p=i[t];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:m,renderOrder:d.renderOrder,z:v,group:g},i[t]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=m,p.renderOrder=d.renderOrder,p.z=v,p.group=g),t++,p}function a(d,u,f,m,v,g){const p=o(d,u,f,m,v,g);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(d,u,f,m,v,g){const p=o(d,u,f,m,v,g);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(d,u){e.length>1&&e.sort(d||P0),n.length>1&&n.sort(u||hc),s.length>1&&s.sort(u||hc)}function h(){for(let d=t,u=i.length;d<u;d++){const f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function L0(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new uc,i.set(n,[o])):s>=r.length?(o=new uc,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function D0(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new zt};break;case"SpotLight":e={position:new I,direction:new I,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":e={color:new zt,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function I0(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let U0=0;function N0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function F0(i){const t=new D0,e=I0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);const s=new I,r=new re,o=new re;function a(c){let h=0,d=0,u=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,m=0,v=0,g=0,p=0,M=0,x=0,y=0,P=0,T=0,E=0;c.sort(N0);for(let S=0,_=c.length;S<_;S++){const L=c[S],U=L.color,F=L.intensity,V=L.distance,z=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=U.r*F,d+=U.g*F,u+=U.b*F;else if(L.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(L.sh.coefficients[k],F);E++}else if(L.isDirectionalLight){const k=t.get(L);if(k.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const Y=L.shadow,G=e.get(L);G.shadowIntensity=Y.intensity,G.shadowBias=Y.bias,G.shadowNormalBias=Y.normalBias,G.shadowRadius=Y.radius,G.shadowMapSize=Y.mapSize,n.directionalShadow[f]=G,n.directionalShadowMap[f]=z,n.directionalShadowMatrix[f]=L.shadow.matrix,M++}n.directional[f]=k,f++}else if(L.isSpotLight){const k=t.get(L);k.position.setFromMatrixPosition(L.matrixWorld),k.color.copy(U).multiplyScalar(F),k.distance=V,k.coneCos=Math.cos(L.angle),k.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),k.decay=L.decay,n.spot[v]=k;const Y=L.shadow;if(L.map&&(n.spotLightMap[P]=L.map,P++,Y.updateMatrices(L),L.castShadow&&T++),n.spotLightMatrix[v]=Y.matrix,L.castShadow){const G=e.get(L);G.shadowIntensity=Y.intensity,G.shadowBias=Y.bias,G.shadowNormalBias=Y.normalBias,G.shadowRadius=Y.radius,G.shadowMapSize=Y.mapSize,n.spotShadow[v]=G,n.spotShadowMap[v]=z,y++}v++}else if(L.isRectAreaLight){const k=t.get(L);k.color.copy(U).multiplyScalar(F),k.halfWidth.set(L.width*.5,0,0),k.halfHeight.set(0,L.height*.5,0),n.rectArea[g]=k,g++}else if(L.isPointLight){const k=t.get(L);if(k.color.copy(L.color).multiplyScalar(L.intensity),k.distance=L.distance,k.decay=L.decay,L.castShadow){const Y=L.shadow,G=e.get(L);G.shadowIntensity=Y.intensity,G.shadowBias=Y.bias,G.shadowNormalBias=Y.normalBias,G.shadowRadius=Y.radius,G.shadowMapSize=Y.mapSize,G.shadowCameraNear=Y.camera.near,G.shadowCameraFar=Y.camera.far,n.pointShadow[m]=G,n.pointShadowMap[m]=z,n.pointShadowMatrix[m]=L.shadow.matrix,x++}n.point[m]=k,m++}else if(L.isHemisphereLight){const k=t.get(L);k.skyColor.copy(L.color).multiplyScalar(F),k.groundColor.copy(L.groundColor).multiplyScalar(F),n.hemi[p]=k,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ht.LTC_FLOAT_1,n.rectAreaLTC2=ht.LTC_FLOAT_2):(n.rectAreaLTC1=ht.LTC_HALF_1,n.rectAreaLTC2=ht.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const A=n.hash;(A.directionalLength!==f||A.pointLength!==m||A.spotLength!==v||A.rectAreaLength!==g||A.hemiLength!==p||A.numDirectionalShadows!==M||A.numPointShadows!==x||A.numSpotShadows!==y||A.numSpotMaps!==P||A.numLightProbes!==E)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=y+P-T,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=E,A.directionalLength=f,A.pointLength=m,A.spotLength=v,A.rectAreaLength=g,A.hemiLength=p,A.numDirectionalShadows=M,A.numPointShadows=x,A.numSpotShadows=y,A.numSpotMaps=P,A.numLightProbes=E,n.version=U0++)}function l(c,h){let d=0,u=0,f=0,m=0,v=0;const g=h.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){const x=c[p];if(x.isDirectionalLight){const y=n.directional[d];y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),d++}else if(x.isSpotLight){const y=n.spot[f];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),f++}else if(x.isRectAreaLight){const y=n.rectArea[m];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(x.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(x.width*.5,0,0),y.halfHeight.set(0,x.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),m++}else if(x.isPointLight){const y=n.point[u];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(g),u++}else if(x.isHemisphereLight){const y=n.hemi[v];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(g),v++}}}return{setup:a,setupView:l,state:n}}function dc(i){const t=new F0(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function k0(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new dc(i),t.set(s,[a])):r>=o.length?(a=new dc(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class O0 extends Jn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Uu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class B0 extends Jn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const z0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,H0=`uniform sampler2D shadow_pass;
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
}`;function G0(i,t,e){let n=new $a;const s=new tt,r=new tt,o=new se,a=new O0({depthPacking:Nu}),l=new B0,c={},h=e.maxTextureSize,d={[jn]:De,[De]:jn,[dn]:dn},u=new Fe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new tt},radius:{value:4}},vertexShader:z0,fragmentShader:H0}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const m=new Te;m.setAttribute("position",new ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new ut(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yc;let p=this.type;this.render=function(T,E,A){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;const S=i.getRenderTarget(),_=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),U=i.state;U.setBlending(In),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const F=p!==En&&this.type===En,V=p===En&&this.type!==En;for(let z=0,k=T.length;z<k;z++){const Y=T[z],G=Y.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);const it=G.getFrameExtents();if(s.multiply(it),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/it.x),s.x=r.x*it.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/it.y),s.y=r.y*it.y,G.mapSize.y=r.y)),G.map===null||F===!0||V===!0){const pt=this.type!==En?{minFilter:ln,magFilter:ln}:{};G.map!==null&&G.map.dispose(),G.map=new cn(s.x,s.y,pt),G.map.texture.name=Y.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();const at=G.getViewportCount();for(let pt=0;pt<at;pt++){const Nt=G.getViewport(pt);o.set(r.x*Nt.x,r.y*Nt.y,r.x*Nt.z,r.y*Nt.w),U.viewport(o),G.updateMatrices(Y,pt),n=G.getFrustum(),y(E,A,G.camera,Y,this.type)}G.isPointLightShadow!==!0&&this.type===En&&M(G,A),G.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(S,_,L)};function M(T,E){const A=t.update(v);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new cn(s.x,s.y)),u.uniforms.shadow_pass.value=T.map.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(E,null,A,u,v,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(E,null,A,f,v,null)}function x(T,E,A,S){let _=null;const L=A.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)_=L;else if(_=A.isPointLight===!0?l:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){const U=_.uuid,F=E.uuid;let V=c[U];V===void 0&&(V={},c[U]=V);let z=V[F];z===void 0&&(z=_.clone(),V[F]=z,E.addEventListener("dispose",P)),_=z}if(_.visible=E.visible,_.wireframe=E.wireframe,S===En?_.side=E.shadowSide!==null?E.shadowSide:E.side:_.side=E.shadowSide!==null?E.shadowSide:d[E.side],_.alphaMap=E.alphaMap,_.alphaTest=E.alphaTest,_.map=E.map,_.clipShadows=E.clipShadows,_.clippingPlanes=E.clippingPlanes,_.clipIntersection=E.clipIntersection,_.displacementMap=E.displacementMap,_.displacementScale=E.displacementScale,_.displacementBias=E.displacementBias,_.wireframeLinewidth=E.wireframeLinewidth,_.linewidth=E.linewidth,A.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const U=i.properties.get(_);U.light=A}return _}function y(T,E,A,S,_){if(T.visible===!1)return;if(T.layers.test(E.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&_===En)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,T.matrixWorld);const F=t.update(T),V=T.material;if(Array.isArray(V)){const z=F.groups;for(let k=0,Y=z.length;k<Y;k++){const G=z[k],it=V[G.materialIndex];if(it&&it.visible){const at=x(T,it,S,_);T.onBeforeShadow(i,T,E,A,F,at,G),i.renderBufferDirect(A,null,F,at,T,G),T.onAfterShadow(i,T,E,A,F,at,G)}}}else if(V.visible){const z=x(T,V,S,_);T.onBeforeShadow(i,T,E,A,F,z,null),i.renderBufferDirect(A,null,F,z,T,null),T.onAfterShadow(i,T,E,A,F,z,null)}}const U=T.children;for(let F=0,V=U.length;F<V;F++)y(U[F],E,A,S,_)}function P(T){T.target.removeEventListener("dispose",P);for(const A in c){const S=c[A],_=T.target.uuid;_ in S&&(S[_].dispose(),delete S[_])}}}const V0={[Go]:Vo,[Wo]:qo,[Xo]:$o,[qi]:Yo,[Vo]:Go,[qo]:Wo,[$o]:Xo,[Yo]:qi};function W0(i,t){function e(){let N=!1;const ft=new se;let q=null;const j=new se(0,0,0,0);return{setMask:function(vt){q!==vt&&!N&&(i.colorMask(vt,vt,vt,vt),q=vt)},setLocked:function(vt){N=vt},setClear:function(vt,mt,Ht,pe,Re){Re===!0&&(vt*=pe,mt*=pe,Ht*=pe),ft.set(vt,mt,Ht,pe),j.equals(ft)===!1&&(i.clearColor(vt,mt,Ht,pe),j.copy(ft))},reset:function(){N=!1,q=null,j.set(-1,0,0,0)}}}function n(){let N=!1,ft=!1,q=null,j=null,vt=null;return{setReversed:function(mt){if(ft!==mt){const Ht=t.get("EXT_clip_control");ft?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT);const pe=vt;vt=null,this.setClear(pe)}ft=mt},getReversed:function(){return ft},setTest:function(mt){mt?lt(i.DEPTH_TEST):Dt(i.DEPTH_TEST)},setMask:function(mt){q!==mt&&!N&&(i.depthMask(mt),q=mt)},setFunc:function(mt){if(ft&&(mt=V0[mt]),j!==mt){switch(mt){case Go:i.depthFunc(i.NEVER);break;case Vo:i.depthFunc(i.ALWAYS);break;case Wo:i.depthFunc(i.LESS);break;case qi:i.depthFunc(i.LEQUAL);break;case Xo:i.depthFunc(i.EQUAL);break;case Yo:i.depthFunc(i.GEQUAL);break;case qo:i.depthFunc(i.GREATER);break;case $o:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}j=mt}},setLocked:function(mt){N=mt},setClear:function(mt){vt!==mt&&(ft&&(mt=1-mt),i.clearDepth(mt),vt=mt)},reset:function(){N=!1,q=null,j=null,vt=null,ft=!1}}}function s(){let N=!1,ft=null,q=null,j=null,vt=null,mt=null,Ht=null,pe=null,Re=null;return{setTest:function(te){N||(te?lt(i.STENCIL_TEST):Dt(i.STENCIL_TEST))},setMask:function(te){ft!==te&&!N&&(i.stencilMask(te),ft=te)},setFunc:function(te,Je,_n){(q!==te||j!==Je||vt!==_n)&&(i.stencilFunc(te,Je,_n),q=te,j=Je,vt=_n)},setOp:function(te,Je,_n){(mt!==te||Ht!==Je||pe!==_n)&&(i.stencilOp(te,Je,_n),mt=te,Ht=Je,pe=_n)},setLocked:function(te){N=te},setClear:function(te){Re!==te&&(i.clearStencil(te),Re=te)},reset:function(){N=!1,ft=null,q=null,j=null,vt=null,mt=null,Ht=null,pe=null,Re=null}}}const r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap;let h={},d={},u=new WeakMap,f=[],m=null,v=!1,g=null,p=null,M=null,x=null,y=null,P=null,T=null,E=new zt(0,0,0),A=0,S=!1,_=null,L=null,U=null,F=null,V=null;const z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,Y=0;const G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(G)[1]),k=Y>=1):G.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),k=Y>=2);let it=null,at={};const pt=i.getParameter(i.SCISSOR_BOX),Nt=i.getParameter(i.VIEWPORT),Yt=new se().fromArray(pt),$=new se().fromArray(Nt);function st(N,ft,q,j){const vt=new Uint8Array(4),mt=i.createTexture();i.bindTexture(N,mt),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ht=0;Ht<q;Ht++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(ft,0,i.RGBA,1,1,j,0,i.RGBA,i.UNSIGNED_BYTE,vt):i.texImage2D(ft+Ht,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,vt);return mt}const bt={};bt[i.TEXTURE_2D]=st(i.TEXTURE_2D,i.TEXTURE_2D,1),bt[i.TEXTURE_CUBE_MAP]=st(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),bt[i.TEXTURE_2D_ARRAY]=st(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),bt[i.TEXTURE_3D]=st(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),lt(i.DEPTH_TEST),o.setFunc(qi),et(!1),yt(xl),lt(i.CULL_FACE),D(In);function lt(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function Dt(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function Ot(N,ft){return d[N]!==ft?(i.bindFramebuffer(N,ft),d[N]=ft,N===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ft),N===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ft),!0):!1}function Ft(N,ft){let q=f,j=!1;if(N){q=u.get(ft),q===void 0&&(q=[],u.set(ft,q));const vt=N.textures;if(q.length!==vt.length||q[0]!==i.COLOR_ATTACHMENT0){for(let mt=0,Ht=vt.length;mt<Ht;mt++)q[mt]=i.COLOR_ATTACHMENT0+mt;q.length=vt.length,j=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,j=!0);j&&i.drawBuffers(q)}function Kt(N){return m!==N?(i.useProgram(N),m=N,!0):!1}const J={[ci]:i.FUNC_ADD,[fu]:i.FUNC_SUBTRACT,[pu]:i.FUNC_REVERSE_SUBTRACT};J[mu]=i.MIN,J[gu]=i.MAX;const rt={[vu]:i.ZERO,[_u]:i.ONE,[xu]:i.SRC_COLOR,[zo]:i.SRC_ALPHA,[Tu]:i.SRC_ALPHA_SATURATE,[bu]:i.DST_COLOR,[Mu]:i.DST_ALPHA,[yu]:i.ONE_MINUS_SRC_COLOR,[Ho]:i.ONE_MINUS_SRC_ALPHA,[wu]:i.ONE_MINUS_DST_COLOR,[Su]:i.ONE_MINUS_DST_ALPHA,[Eu]:i.CONSTANT_COLOR,[Au]:i.ONE_MINUS_CONSTANT_COLOR,[Ru]:i.CONSTANT_ALPHA,[Cu]:i.ONE_MINUS_CONSTANT_ALPHA};function D(N,ft,q,j,vt,mt,Ht,pe,Re,te){if(N===In){v===!0&&(Dt(i.BLEND),v=!1);return}if(v===!1&&(lt(i.BLEND),v=!0),N!==du){if(N!==g||te!==S){if((p!==ci||y!==ci)&&(i.blendEquation(i.FUNC_ADD),p=ci,y=ci),te)switch(N){case fi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case pi:i.blendFunc(i.ONE,i.ONE);break;case yl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ml:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case fi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case pi:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case yl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ml:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}M=null,x=null,P=null,T=null,E.set(0,0,0),A=0,g=N,S=te}return}vt=vt||ft,mt=mt||q,Ht=Ht||j,(ft!==p||vt!==y)&&(i.blendEquationSeparate(J[ft],J[vt]),p=ft,y=vt),(q!==M||j!==x||mt!==P||Ht!==T)&&(i.blendFuncSeparate(rt[q],rt[j],rt[mt],rt[Ht]),M=q,x=j,P=mt,T=Ht),(pe.equals(E)===!1||Re!==A)&&(i.blendColor(pe.r,pe.g,pe.b,Re),E.copy(pe),A=Re),g=N,S=!1}function Rt(N,ft){N.side===dn?Dt(i.CULL_FACE):lt(i.CULL_FACE);let q=N.side===De;ft&&(q=!q),et(q),N.blending===fi&&N.transparent===!1?D(In):D(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);const j=N.stencilWrite;a.setTest(j),j&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),It(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?lt(i.SAMPLE_ALPHA_TO_COVERAGE):Dt(i.SAMPLE_ALPHA_TO_COVERAGE)}function et(N){_!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),_=N)}function yt(N){N!==hu?(lt(i.CULL_FACE),N!==L&&(N===xl?i.cullFace(i.BACK):N===uu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Dt(i.CULL_FACE),L=N}function ct(N){N!==U&&(k&&i.lineWidth(N),U=N)}function It(N,ft,q){N?(lt(i.POLYGON_OFFSET_FILL),(F!==ft||V!==q)&&(i.polygonOffset(ft,q),F=ft,V=q)):Dt(i.POLYGON_OFFSET_FILL)}function _t(N){N?lt(i.SCISSOR_TEST):Dt(i.SCISSOR_TEST)}function R(N){N===void 0&&(N=i.TEXTURE0+z-1),it!==N&&(i.activeTexture(N),it=N)}function b(N,ft,q){q===void 0&&(it===null?q=i.TEXTURE0+z-1:q=it);let j=at[q];j===void 0&&(j={type:void 0,texture:void 0},at[q]=j),(j.type!==N||j.texture!==ft)&&(it!==q&&(i.activeTexture(q),it=q),i.bindTexture(N,ft||bt[N]),j.type=N,j.texture=ft)}function H(){const N=at[it];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Z(){try{i.compressedTexImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Q(){try{i.compressedTexImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function K(){try{i.texSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function wt(){try{i.texSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function dt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function xt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function qt(){try{i.texStorage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function nt(){try{i.texStorage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Mt(){try{i.texImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ut(){try{i.texImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function kt(N){Yt.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),Yt.copy(N))}function St(N){$.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),$.copy(N))}function $t(N,ft){let q=c.get(ft);q===void 0&&(q=new WeakMap,c.set(ft,q));let j=q.get(N);j===void 0&&(j=i.getUniformBlockIndex(ft,N.name),q.set(N,j))}function Wt(N,ft){const j=c.get(ft).get(N);l.get(ft)!==j&&(i.uniformBlockBinding(ft,j,N.__bindingPointIndex),l.set(ft,j))}function oe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},it=null,at={},d={},u=new WeakMap,f=[],m=null,v=!1,g=null,p=null,M=null,x=null,y=null,P=null,T=null,E=new zt(0,0,0),A=0,S=!1,_=null,L=null,U=null,F=null,V=null,Yt.set(0,0,i.canvas.width,i.canvas.height),$.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:lt,disable:Dt,bindFramebuffer:Ot,drawBuffers:Ft,useProgram:Kt,setBlending:D,setMaterial:Rt,setFlipSided:et,setCullFace:yt,setLineWidth:ct,setPolygonOffset:It,setScissorTest:_t,activeTexture:R,bindTexture:b,unbindTexture:H,compressedTexImage2D:Z,compressedTexImage3D:Q,texImage2D:Mt,texImage3D:Ut,updateUBOMapping:$t,uniformBlockBinding:Wt,texStorage2D:qt,texStorage3D:nt,texSubImage2D:K,texSubImage3D:wt,compressedTexSubImage2D:dt,compressedTexSubImage3D:xt,scissor:kt,viewport:St,reset:oe}}function fc(i,t,e,n){const s=X0(n);switch(e){case sh:return i*t;case oh:return i*t;case ah:return i*t*2;case lh:return i*t/s.components*s.byteLength;case Wa:return i*t/s.components*s.byteLength;case ch:return i*t*2/s.components*s.byteLength;case Xa:return i*t*2/s.components*s.byteLength;case rh:return i*t*3/s.components*s.byteLength;case an:return i*t*4/s.components*s.byteLength;case Ya:return i*t*4/s.components*s.byteLength;case br:case wr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Tr:case Er:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Qo:case ea:return Math.max(i,16)*Math.max(t,8)/4;case Jo:case ta:return Math.max(i,8)*Math.max(t,8)/2;case na:case ia:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case sa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ra:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case oa:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case aa:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case la:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ca:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ha:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ua:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case da:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case fa:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case pa:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ma:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ga:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case va:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case _a:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ar:case xa:case ya:return Math.ceil(i/4)*Math.ceil(t/4)*16;case hh:case Ma:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Sa:case ba:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function X0(i){switch(i){case kn:case eh:return{byteLength:1,components:1};case Rs:case nh:case Un:return{byteLength:2,components:1};case Ga:case Va:return{byteLength:2,components:4};case mi:case Ha:case Cn:return{byteLength:4,components:1};case ih:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Y0(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new tt,h=new WeakMap;let d;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,b){return f?new OffscreenCanvas(R,b):Ur("canvas")}function v(R,b,H){let Z=1;const Q=_t(R);if((Q.width>H||Q.height>H)&&(Z=H/Math.max(Q.width,Q.height)),Z<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const K=Math.floor(Z*Q.width),wt=Math.floor(Z*Q.height);d===void 0&&(d=m(K,wt));const dt=b?m(K,wt):d;return dt.width=K,dt.height=wt,dt.getContext("2d").drawImage(R,0,0,K,wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+K+"x"+wt+")."),dt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),R;return R}function g(R){return R.generateMipmaps}function p(R){i.generateMipmap(R)}function M(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(R,b,H,Z,Q=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let K=b;if(b===i.RED&&(H===i.FLOAT&&(K=i.R32F),H===i.HALF_FLOAT&&(K=i.R16F),H===i.UNSIGNED_BYTE&&(K=i.R8)),b===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.R8UI),H===i.UNSIGNED_SHORT&&(K=i.R16UI),H===i.UNSIGNED_INT&&(K=i.R32UI),H===i.BYTE&&(K=i.R8I),H===i.SHORT&&(K=i.R16I),H===i.INT&&(K=i.R32I)),b===i.RG&&(H===i.FLOAT&&(K=i.RG32F),H===i.HALF_FLOAT&&(K=i.RG16F),H===i.UNSIGNED_BYTE&&(K=i.RG8)),b===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.RG8UI),H===i.UNSIGNED_SHORT&&(K=i.RG16UI),H===i.UNSIGNED_INT&&(K=i.RG32UI),H===i.BYTE&&(K=i.RG8I),H===i.SHORT&&(K=i.RG16I),H===i.INT&&(K=i.RG32I)),b===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.RGB8UI),H===i.UNSIGNED_SHORT&&(K=i.RGB16UI),H===i.UNSIGNED_INT&&(K=i.RGB32UI),H===i.BYTE&&(K=i.RGB8I),H===i.SHORT&&(K=i.RGB16I),H===i.INT&&(K=i.RGB32I)),b===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),H===i.UNSIGNED_INT&&(K=i.RGBA32UI),H===i.BYTE&&(K=i.RGBA8I),H===i.SHORT&&(K=i.RGBA16I),H===i.INT&&(K=i.RGBA32I)),b===i.RGB&&H===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),b===i.RGBA){const wt=Q?Vr:Zt.getTransfer(Z);H===i.FLOAT&&(K=i.RGBA32F),H===i.HALF_FLOAT&&(K=i.RGBA16F),H===i.UNSIGNED_BYTE&&(K=wt===ne?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function y(R,b){let H;return R?b===null||b===mi||b===ji?H=i.DEPTH24_STENCIL8:b===Cn?H=i.DEPTH32F_STENCIL8:b===Rs&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===mi||b===ji?H=i.DEPTH_COMPONENT24:b===Cn?H=i.DEPTH_COMPONENT32F:b===Rs&&(H=i.DEPTH_COMPONENT16),H}function P(R,b){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==ln&&R.minFilter!==mn?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function T(R){const b=R.target;b.removeEventListener("dispose",T),A(b),b.isVideoTexture&&h.delete(b)}function E(R){const b=R.target;b.removeEventListener("dispose",E),_(b)}function A(R){const b=n.get(R);if(b.__webglInit===void 0)return;const H=R.source,Z=u.get(H);if(Z){const Q=Z[b.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&S(R),Object.keys(Z).length===0&&u.delete(H)}n.remove(R)}function S(R){const b=n.get(R);i.deleteTexture(b.__webglTexture);const H=R.source,Z=u.get(H);delete Z[b.__cacheKey],o.memory.textures--}function _(R){const b=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(b.__webglFramebuffer[Z]))for(let Q=0;Q<b.__webglFramebuffer[Z].length;Q++)i.deleteFramebuffer(b.__webglFramebuffer[Z][Q]);else i.deleteFramebuffer(b.__webglFramebuffer[Z]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[Z])}else{if(Array.isArray(b.__webglFramebuffer))for(let Z=0;Z<b.__webglFramebuffer.length;Z++)i.deleteFramebuffer(b.__webglFramebuffer[Z]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Z=0;Z<b.__webglColorRenderbuffer.length;Z++)b.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[Z]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const H=R.textures;for(let Z=0,Q=H.length;Z<Q;Z++){const K=n.get(H[Z]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),o.memory.textures--),n.remove(H[Z])}n.remove(R)}let L=0;function U(){L=0}function F(){const R=L;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),L+=1,R}function V(R){const b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function z(R,b){const H=n.get(R);if(R.isVideoTexture&&ct(R),R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){const Z=R.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(H,R,b);return}}e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+b)}function k(R,b){const H=n.get(R);if(R.version>0&&H.__version!==R.version){$(H,R,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+b)}function Y(R,b){const H=n.get(R);if(R.version>0&&H.__version!==R.version){$(H,R,b);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+b)}function G(R,b){const H=n.get(R);if(R.version>0&&H.__version!==R.version){st(H,R,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+b)}const it={[Ki]:i.REPEAT,[pn]:i.CLAMP_TO_EDGE,[jo]:i.MIRRORED_REPEAT},at={[ln]:i.NEAREST,[Iu]:i.NEAREST_MIPMAP_NEAREST,[Gs]:i.NEAREST_MIPMAP_LINEAR,[mn]:i.LINEAR,[Kr]:i.LINEAR_MIPMAP_NEAREST,[ui]:i.LINEAR_MIPMAP_LINEAR},pt={[ku]:i.NEVER,[Vu]:i.ALWAYS,[Ou]:i.LESS,[dh]:i.LEQUAL,[Bu]:i.EQUAL,[Gu]:i.GEQUAL,[zu]:i.GREATER,[Hu]:i.NOTEQUAL};function Nt(R,b){if(b.type===Cn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===mn||b.magFilter===Kr||b.magFilter===Gs||b.magFilter===ui||b.minFilter===mn||b.minFilter===Kr||b.minFilter===Gs||b.minFilter===ui)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,it[b.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,it[b.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,it[b.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,at[b.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,at[b.minFilter]),b.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,pt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===ln||b.minFilter!==Gs&&b.minFilter!==ui||b.type===Cn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const H=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Yt(R,b){let H=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",T));const Z=b.source;let Q=u.get(Z);Q===void 0&&(Q={},u.set(Z,Q));const K=V(b);if(K!==R.__cacheKey){Q[K]===void 0&&(Q[K]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,H=!0),Q[K].usedTimes++;const wt=Q[R.__cacheKey];wt!==void 0&&(Q[R.__cacheKey].usedTimes--,wt.usedTimes===0&&S(b)),R.__cacheKey=K,R.__webglTexture=Q[K].texture}return H}function $(R,b,H){let Z=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Z=i.TEXTURE_3D);const Q=Yt(R,b),K=b.source;e.bindTexture(Z,R.__webglTexture,i.TEXTURE0+H);const wt=n.get(K);if(K.version!==wt.__version||Q===!0){e.activeTexture(i.TEXTURE0+H);const dt=Zt.getPrimaries(Zt.workingColorSpace),xt=b.colorSpace===Rn?null:Zt.getPrimaries(b.colorSpace),qt=b.colorSpace===Rn||dt===xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt);let nt=v(b.image,!1,s.maxTextureSize);nt=It(b,nt);const Mt=r.convert(b.format,b.colorSpace),Ut=r.convert(b.type);let kt=x(b.internalFormat,Mt,Ut,b.colorSpace,b.isVideoTexture);Nt(Z,b);let St;const $t=b.mipmaps,Wt=b.isVideoTexture!==!0,oe=wt.__version===void 0||Q===!0,N=K.dataReady,ft=P(b,nt);if(b.isDepthTexture)kt=y(b.format===Ji,b.type),oe&&(Wt?e.texStorage2D(i.TEXTURE_2D,1,kt,nt.width,nt.height):e.texImage2D(i.TEXTURE_2D,0,kt,nt.width,nt.height,0,Mt,Ut,null));else if(b.isDataTexture)if($t.length>0){Wt&&oe&&e.texStorage2D(i.TEXTURE_2D,ft,kt,$t[0].width,$t[0].height);for(let q=0,j=$t.length;q<j;q++)St=$t[q],Wt?N&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,St.width,St.height,Mt,Ut,St.data):e.texImage2D(i.TEXTURE_2D,q,kt,St.width,St.height,0,Mt,Ut,St.data);b.generateMipmaps=!1}else Wt?(oe&&e.texStorage2D(i.TEXTURE_2D,ft,kt,nt.width,nt.height),N&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,nt.width,nt.height,Mt,Ut,nt.data)):e.texImage2D(i.TEXTURE_2D,0,kt,nt.width,nt.height,0,Mt,Ut,nt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Wt&&oe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ft,kt,$t[0].width,$t[0].height,nt.depth);for(let q=0,j=$t.length;q<j;q++)if(St=$t[q],b.format!==an)if(Mt!==null)if(Wt){if(N)if(b.layerUpdates.size>0){const vt=fc(St.width,St.height,b.format,b.type);for(const mt of b.layerUpdates){const Ht=St.data.subarray(mt*vt/St.data.BYTES_PER_ELEMENT,(mt+1)*vt/St.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,mt,St.width,St.height,1,Mt,Ht)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,St.width,St.height,nt.depth,Mt,St.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,q,kt,St.width,St.height,nt.depth,0,St.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Wt?N&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,St.width,St.height,nt.depth,Mt,Ut,St.data):e.texImage3D(i.TEXTURE_2D_ARRAY,q,kt,St.width,St.height,nt.depth,0,Mt,Ut,St.data)}else{Wt&&oe&&e.texStorage2D(i.TEXTURE_2D,ft,kt,$t[0].width,$t[0].height);for(let q=0,j=$t.length;q<j;q++)St=$t[q],b.format!==an?Mt!==null?Wt?N&&e.compressedTexSubImage2D(i.TEXTURE_2D,q,0,0,St.width,St.height,Mt,St.data):e.compressedTexImage2D(i.TEXTURE_2D,q,kt,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Wt?N&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,St.width,St.height,Mt,Ut,St.data):e.texImage2D(i.TEXTURE_2D,q,kt,St.width,St.height,0,Mt,Ut,St.data)}else if(b.isDataArrayTexture)if(Wt){if(oe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ft,kt,nt.width,nt.height,nt.depth),N)if(b.layerUpdates.size>0){const q=fc(nt.width,nt.height,b.format,b.type);for(const j of b.layerUpdates){const vt=nt.data.subarray(j*q/nt.data.BYTES_PER_ELEMENT,(j+1)*q/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,j,nt.width,nt.height,1,Mt,Ut,vt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,Mt,Ut,nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,kt,nt.width,nt.height,nt.depth,0,Mt,Ut,nt.data);else if(b.isData3DTexture)Wt?(oe&&e.texStorage3D(i.TEXTURE_3D,ft,kt,nt.width,nt.height,nt.depth),N&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,Mt,Ut,nt.data)):e.texImage3D(i.TEXTURE_3D,0,kt,nt.width,nt.height,nt.depth,0,Mt,Ut,nt.data);else if(b.isFramebufferTexture){if(oe)if(Wt)e.texStorage2D(i.TEXTURE_2D,ft,kt,nt.width,nt.height);else{let q=nt.width,j=nt.height;for(let vt=0;vt<ft;vt++)e.texImage2D(i.TEXTURE_2D,vt,kt,q,j,0,Mt,Ut,null),q>>=1,j>>=1}}else if($t.length>0){if(Wt&&oe){const q=_t($t[0]);e.texStorage2D(i.TEXTURE_2D,ft,kt,q.width,q.height)}for(let q=0,j=$t.length;q<j;q++)St=$t[q],Wt?N&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,Mt,Ut,St):e.texImage2D(i.TEXTURE_2D,q,kt,Mt,Ut,St);b.generateMipmaps=!1}else if(Wt){if(oe){const q=_t(nt);e.texStorage2D(i.TEXTURE_2D,ft,kt,q.width,q.height)}N&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Mt,Ut,nt)}else e.texImage2D(i.TEXTURE_2D,0,kt,Mt,Ut,nt);g(b)&&p(Z),wt.__version=K.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function st(R,b,H){if(b.image.length!==6)return;const Z=Yt(R,b),Q=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+H);const K=n.get(Q);if(Q.version!==K.__version||Z===!0){e.activeTexture(i.TEXTURE0+H);const wt=Zt.getPrimaries(Zt.workingColorSpace),dt=b.colorSpace===Rn?null:Zt.getPrimaries(b.colorSpace),xt=b.colorSpace===Rn||wt===dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);const qt=b.isCompressedTexture||b.image[0].isCompressedTexture,nt=b.image[0]&&b.image[0].isDataTexture,Mt=[];for(let j=0;j<6;j++)!qt&&!nt?Mt[j]=v(b.image[j],!0,s.maxCubemapSize):Mt[j]=nt?b.image[j].image:b.image[j],Mt[j]=It(b,Mt[j]);const Ut=Mt[0],kt=r.convert(b.format,b.colorSpace),St=r.convert(b.type),$t=x(b.internalFormat,kt,St,b.colorSpace),Wt=b.isVideoTexture!==!0,oe=K.__version===void 0||Z===!0,N=Q.dataReady;let ft=P(b,Ut);Nt(i.TEXTURE_CUBE_MAP,b);let q;if(qt){Wt&&oe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ft,$t,Ut.width,Ut.height);for(let j=0;j<6;j++){q=Mt[j].mipmaps;for(let vt=0;vt<q.length;vt++){const mt=q[vt];b.format!==an?kt!==null?Wt?N&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,vt,0,0,mt.width,mt.height,kt,mt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,vt,$t,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Wt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,vt,0,0,mt.width,mt.height,kt,St,mt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,vt,$t,mt.width,mt.height,0,kt,St,mt.data)}}}else{if(q=b.mipmaps,Wt&&oe){q.length>0&&ft++;const j=_t(Mt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ft,$t,j.width,j.height)}for(let j=0;j<6;j++)if(nt){Wt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Mt[j].width,Mt[j].height,kt,St,Mt[j].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,$t,Mt[j].width,Mt[j].height,0,kt,St,Mt[j].data);for(let vt=0;vt<q.length;vt++){const Ht=q[vt].image[j].image;Wt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,vt+1,0,0,Ht.width,Ht.height,kt,St,Ht.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,vt+1,$t,Ht.width,Ht.height,0,kt,St,Ht.data)}}else{Wt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,kt,St,Mt[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,$t,kt,St,Mt[j]);for(let vt=0;vt<q.length;vt++){const mt=q[vt];Wt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,vt+1,0,0,kt,St,mt.image[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,vt+1,$t,kt,St,mt.image[j])}}}g(b)&&p(i.TEXTURE_CUBE_MAP),K.__version=Q.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function bt(R,b,H,Z,Q,K){const wt=r.convert(H.format,H.colorSpace),dt=r.convert(H.type),xt=x(H.internalFormat,wt,dt,H.colorSpace),qt=n.get(b),nt=n.get(H);if(nt.__renderTarget=b,!qt.__hasExternalTextures){const Mt=Math.max(1,b.width>>K),Ut=Math.max(1,b.height>>K);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,K,xt,Mt,Ut,b.depth,0,wt,dt,null):e.texImage2D(Q,K,xt,Mt,Ut,0,wt,dt,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),yt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,Q,nt.__webglTexture,0,et(b)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,Q,nt.__webglTexture,K),e.bindFramebuffer(i.FRAMEBUFFER,null)}function lt(R,b,H){if(i.bindRenderbuffer(i.RENDERBUFFER,R),b.depthBuffer){const Z=b.depthTexture,Q=Z&&Z.isDepthTexture?Z.type:null,K=y(b.stencilBuffer,Q),wt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=et(b);yt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,dt,K,b.width,b.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,dt,K,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,K,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,R)}else{const Z=b.textures;for(let Q=0;Q<Z.length;Q++){const K=Z[Q],wt=r.convert(K.format,K.colorSpace),dt=r.convert(K.type),xt=x(K.internalFormat,wt,dt,K.colorSpace),qt=et(b);H&&yt(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,qt,xt,b.width,b.height):yt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,qt,xt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,xt,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Dt(R,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=n.get(b.depthTexture);Z.__renderTarget=b,(!Z.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),z(b.depthTexture,0);const Q=Z.__webglTexture,K=et(b);if(b.depthTexture.format===Wi)yt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(b.depthTexture.format===Ji)yt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Ot(R){const b=n.get(R),H=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){const Z=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),Z){const Q=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,Z.removeEventListener("dispose",Q)};Z.addEventListener("dispose",Q),b.__depthDisposeCallback=Q}b.__boundDepthTexture=Z}if(R.depthTexture&&!b.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");Dt(b.__webglFramebuffer,R)}else if(H){b.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[Z]),b.__webglDepthbuffer[Z]===void 0)b.__webglDepthbuffer[Z]=i.createRenderbuffer(),lt(b.__webglDepthbuffer[Z],R,!1);else{const Q=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=b.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,K)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),lt(b.__webglDepthbuffer,R,!1);else{const Z=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,Q)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ft(R,b,H){const Z=n.get(R);b!==void 0&&bt(Z.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&Ot(R)}function Kt(R){const b=R.texture,H=n.get(R),Z=n.get(b);R.addEventListener("dispose",E);const Q=R.textures,K=R.isWebGLCubeRenderTarget===!0,wt=Q.length>1;if(wt||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=b.version,o.memory.textures++),K){H.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(b.mipmaps&&b.mipmaps.length>0){H.__webglFramebuffer[dt]=[];for(let xt=0;xt<b.mipmaps.length;xt++)H.__webglFramebuffer[dt][xt]=i.createFramebuffer()}else H.__webglFramebuffer[dt]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){H.__webglFramebuffer=[];for(let dt=0;dt<b.mipmaps.length;dt++)H.__webglFramebuffer[dt]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(wt)for(let dt=0,xt=Q.length;dt<xt;dt++){const qt=n.get(Q[dt]);qt.__webglTexture===void 0&&(qt.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&yt(R)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let dt=0;dt<Q.length;dt++){const xt=Q[dt];H.__webglColorRenderbuffer[dt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[dt]);const qt=r.convert(xt.format,xt.colorSpace),nt=r.convert(xt.type),Mt=x(xt.internalFormat,qt,nt,xt.colorSpace,R.isXRRenderTarget===!0),Ut=et(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ut,Mt,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,H.__webglColorRenderbuffer[dt])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),lt(H.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),Nt(i.TEXTURE_CUBE_MAP,b);for(let dt=0;dt<6;dt++)if(b.mipmaps&&b.mipmaps.length>0)for(let xt=0;xt<b.mipmaps.length;xt++)bt(H.__webglFramebuffer[dt][xt],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,xt);else bt(H.__webglFramebuffer[dt],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);g(b)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(wt){for(let dt=0,xt=Q.length;dt<xt;dt++){const qt=Q[dt],nt=n.get(qt);e.bindTexture(i.TEXTURE_2D,nt.__webglTexture),Nt(i.TEXTURE_2D,qt),bt(H.__webglFramebuffer,R,qt,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,0),g(qt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let dt=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(dt=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(dt,Z.__webglTexture),Nt(dt,b),b.mipmaps&&b.mipmaps.length>0)for(let xt=0;xt<b.mipmaps.length;xt++)bt(H.__webglFramebuffer[xt],R,b,i.COLOR_ATTACHMENT0,dt,xt);else bt(H.__webglFramebuffer,R,b,i.COLOR_ATTACHMENT0,dt,0);g(b)&&p(dt),e.unbindTexture()}R.depthBuffer&&Ot(R)}function J(R){const b=R.textures;for(let H=0,Z=b.length;H<Z;H++){const Q=b[H];if(g(Q)){const K=M(R),wt=n.get(Q).__webglTexture;e.bindTexture(K,wt),p(K),e.unbindTexture()}}}const rt=[],D=[];function Rt(R){if(R.samples>0){if(yt(R)===!1){const b=R.textures,H=R.width,Z=R.height;let Q=i.COLOR_BUFFER_BIT;const K=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=n.get(R),dt=b.length>1;if(dt)for(let xt=0;xt<b.length;xt++)e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let xt=0;xt<b.length;xt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),dt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,wt.__webglColorRenderbuffer[xt]);const qt=n.get(b[xt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,qt,0)}i.blitFramebuffer(0,0,H,Z,0,0,H,Z,Q,i.NEAREST),l===!0&&(rt.length=0,D.length=0,rt.push(i.COLOR_ATTACHMENT0+xt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(rt.push(K),D.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,D)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,rt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),dt)for(let xt=0;xt<b.length;xt++){e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,wt.__webglColorRenderbuffer[xt]);const qt=n.get(b[xt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,qt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){const b=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function et(R){return Math.min(s.maxSamples,R.samples)}function yt(R){const b=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function ct(R){const b=o.render.frame;h.get(R)!==b&&(h.set(R,b),R.update())}function It(R,b){const H=R.colorSpace,Z=R.format,Q=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||H!==es&&H!==Rn&&(Zt.getTransfer(H)===ne?(Z!==an||Q!==kn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),b}function _t(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=U,this.setTexture2D=z,this.setTexture2DArray=k,this.setTexture3D=Y,this.setTextureCube=G,this.rebindTextures=Ft,this.setupRenderTarget=Kt,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=Rt,this.setupDepthRenderbuffer=Ot,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=yt}function q0(i,t){function e(n,s=Rn){let r;const o=Zt.getTransfer(s);if(n===kn)return i.UNSIGNED_BYTE;if(n===Ga)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Va)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ih)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===eh)return i.BYTE;if(n===nh)return i.SHORT;if(n===Rs)return i.UNSIGNED_SHORT;if(n===Ha)return i.INT;if(n===mi)return i.UNSIGNED_INT;if(n===Cn)return i.FLOAT;if(n===Un)return i.HALF_FLOAT;if(n===sh)return i.ALPHA;if(n===rh)return i.RGB;if(n===an)return i.RGBA;if(n===oh)return i.LUMINANCE;if(n===ah)return i.LUMINANCE_ALPHA;if(n===Wi)return i.DEPTH_COMPONENT;if(n===Ji)return i.DEPTH_STENCIL;if(n===lh)return i.RED;if(n===Wa)return i.RED_INTEGER;if(n===ch)return i.RG;if(n===Xa)return i.RG_INTEGER;if(n===Ya)return i.RGBA_INTEGER;if(n===br||n===wr||n===Tr||n===Er)if(o===ne)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===br)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===br)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===wr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Er)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Jo||n===Qo||n===ta||n===ea)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Jo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Qo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ta)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ea)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===na||n===ia||n===sa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===na||n===ia)return o===ne?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===sa)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ra||n===oa||n===aa||n===la||n===ca||n===ha||n===ua||n===da||n===fa||n===pa||n===ma||n===ga||n===va||n===_a)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ra)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===oa)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===aa)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===la)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ca)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ha)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ua)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===da)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===fa)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===pa)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ma)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ga)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===va)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===_a)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ar||n===xa||n===ya)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ar)return o===ne?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===xa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ya)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===hh||n===Ma||n===Sa||n===ba)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ar)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ma)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Sa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ba)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ji?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class $0 extends qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Ae extends _e{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Z0={type:"move"};class Eo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ae,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ae,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ae,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const v of t.hand.values()){const g=e.getJointPose(v,n),p=this._getHandJoint(c,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,m=.005;c.inputState.pinching&&u>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Z0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Ae;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const K0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,j0=`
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

}`;class J0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new ke,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Fe({vertexShader:K0,fragmentShader:j0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ut(new gi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Q0 extends ns{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,m=null;const v=new J0,g=e.getContextAttributes();let p=null,M=null;const x=[],y=[],P=new tt;let T=null;const E=new qe;E.viewport=new se;const A=new qe;A.viewport=new se;const S=[E,A],_=new $0;let L=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let st=x[$];return st===void 0&&(st=new Eo,x[$]=st),st.getTargetRaySpace()},this.getControllerGrip=function($){let st=x[$];return st===void 0&&(st=new Eo,x[$]=st),st.getGripSpace()},this.getHand=function($){let st=x[$];return st===void 0&&(st=new Eo,x[$]=st),st.getHandSpace()};function F($){const st=y.indexOf($.inputSource);if(st===-1)return;const bt=x[st];bt!==void 0&&(bt.update($.inputSource,$.frame,c||o),bt.dispatchEvent({type:$.type,data:$.inputSource}))}function V(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",z);for(let $=0;$<x.length;$++){const st=y[$];st!==null&&(y[$]=null,x[$].disconnect(st))}L=null,U=null,v.reset(),t.setRenderTarget(p),f=null,u=null,d=null,s=null,M=null,Yt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",V),s.addEventListener("inputsourceschange",z),g.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(P),s.renderState.layers===void 0){const st={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,st),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new cn(f.framebufferWidth,f.framebufferHeight,{format:an,type:kn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let st=null,bt=null,lt=null;g.depth&&(lt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=g.stencil?Ji:Wi,bt=g.stencil?ji:mi);const Dt={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:r};d=new XRWebGLBinding(s,e),u=d.createProjectionLayer(Dt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new cn(u.textureWidth,u.textureHeight,{format:an,type:kn,depthTexture:new wh(u.textureWidth,u.textureHeight,bt,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Yt.setContext(s),Yt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function z($){for(let st=0;st<$.removed.length;st++){const bt=$.removed[st],lt=y.indexOf(bt);lt>=0&&(y[lt]=null,x[lt].disconnect(bt))}for(let st=0;st<$.added.length;st++){const bt=$.added[st];let lt=y.indexOf(bt);if(lt===-1){for(let Ot=0;Ot<x.length;Ot++)if(Ot>=y.length){y.push(bt),lt=Ot;break}else if(y[Ot]===null){y[Ot]=bt,lt=Ot;break}if(lt===-1)break}const Dt=x[lt];Dt&&Dt.connect(bt)}}const k=new I,Y=new I;function G($,st,bt){k.setFromMatrixPosition(st.matrixWorld),Y.setFromMatrixPosition(bt.matrixWorld);const lt=k.distanceTo(Y),Dt=st.projectionMatrix.elements,Ot=bt.projectionMatrix.elements,Ft=Dt[14]/(Dt[10]-1),Kt=Dt[14]/(Dt[10]+1),J=(Dt[9]+1)/Dt[5],rt=(Dt[9]-1)/Dt[5],D=(Dt[8]-1)/Dt[0],Rt=(Ot[8]+1)/Ot[0],et=Ft*D,yt=Ft*Rt,ct=lt/(-D+Rt),It=ct*-D;if(st.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(It),$.translateZ(ct),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Dt[10]===-1)$.projectionMatrix.copy(st.projectionMatrix),$.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{const _t=Ft+ct,R=Kt+ct,b=et-It,H=yt+(lt-It),Z=J*Kt/R*_t,Q=rt*Kt/R*_t;$.projectionMatrix.makePerspective(b,H,Z,Q,_t,R),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function it($,st){st===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(st.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let st=$.near,bt=$.far;v.texture!==null&&(v.depthNear>0&&(st=v.depthNear),v.depthFar>0&&(bt=v.depthFar)),_.near=A.near=E.near=st,_.far=A.far=E.far=bt,(L!==_.near||U!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),L=_.near,U=_.far),E.layers.mask=$.layers.mask|2,A.layers.mask=$.layers.mask|4,_.layers.mask=E.layers.mask|A.layers.mask;const lt=$.parent,Dt=_.cameras;it(_,lt);for(let Ot=0;Ot<Dt.length;Ot++)it(Dt[Ot],lt);Dt.length===2?G(_,E,A):_.projectionMatrix.copy(E.projectionMatrix),at($,_,lt)};function at($,st,bt){bt===null?$.matrix.copy(st.matrixWorld):($.matrix.copy(bt.matrixWorld),$.matrix.invert(),$.matrix.multiply(st.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(st.projectionMatrix),$.projectionMatrixInverse.copy(st.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Ta*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function($){l=$,u!==null&&(u.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(_)};let pt=null;function Nt($,st){if(h=st.getViewerPose(c||o),m=st,h!==null){const bt=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let lt=!1;bt.length!==_.cameras.length&&(_.cameras.length=0,lt=!0);for(let Ot=0;Ot<bt.length;Ot++){const Ft=bt[Ot];let Kt=null;if(f!==null)Kt=f.getViewport(Ft);else{const rt=d.getViewSubImage(u,Ft);Kt=rt.viewport,Ot===0&&(t.setRenderTargetTextures(M,rt.colorTexture,u.ignoreDepthValues?void 0:rt.depthStencilTexture),t.setRenderTarget(M))}let J=S[Ot];J===void 0&&(J=new qe,J.layers.enable(Ot),J.viewport=new se,S[Ot]=J),J.matrix.fromArray(Ft.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(Ft.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(Kt.x,Kt.y,Kt.width,Kt.height),Ot===0&&(_.matrix.copy(J.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),lt===!0&&_.cameras.push(J)}const Dt=s.enabledFeatures;if(Dt&&Dt.includes("depth-sensing")){const Ot=d.getDepthInformation(bt[0]);Ot&&Ot.isValid&&Ot.texture&&v.init(t,Ot,s.renderState)}}for(let bt=0;bt<x.length;bt++){const lt=y[bt],Dt=x[bt];lt!==null&&Dt!==void 0&&Dt.update(lt,st,c||o)}pt&&pt($,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),m=null}const Yt=new bh;Yt.setAnimationLoop(Nt),this.setAnimationLoop=function($){pt=$},this.dispose=function(){}}}const ri=new gn,tg=new re;function eg(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,yh(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,M,x,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&f(g,p,y)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),v(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,M,x):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===De&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===De&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const M=t.get(p),x=M.envMap,y=M.envMapRotation;x&&(g.envMap.value=x,ri.copy(y),ri.x*=-1,ri.y*=-1,ri.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(ri.y*=-1,ri.z*=-1),g.envMapRotation.value.setFromMatrix4(tg.makeRotationFromEuler(ri)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,M,x){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*M,g.scale.value=x*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,M){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===De&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){const M=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ng(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,x){const y=x.program;n.uniformBlockBinding(M,y)}function c(M,x){let y=s[M.id];y===void 0&&(m(M),y=h(M),s[M.id]=y,M.addEventListener("dispose",g));const P=x.program;n.updateUBOMapping(M,P);const T=t.render.frame;r[M.id]!==T&&(u(M),r[M.id]=T)}function h(M){const x=d();M.__bindingPointIndex=x;const y=i.createBuffer(),P=M.__size,T=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,P,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,y),y}function d(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(M){const x=s[M.id],y=M.uniforms,P=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let T=0,E=y.length;T<E;T++){const A=Array.isArray(y[T])?y[T]:[y[T]];for(let S=0,_=A.length;S<_;S++){const L=A[S];if(f(L,T,S,P)===!0){const U=L.__offset,F=Array.isArray(L.value)?L.value:[L.value];let V=0;for(let z=0;z<F.length;z++){const k=F[z],Y=v(k);typeof k=="number"||typeof k=="boolean"?(L.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,U+V,L.__data)):k.isMatrix3?(L.__data[0]=k.elements[0],L.__data[1]=k.elements[1],L.__data[2]=k.elements[2],L.__data[3]=0,L.__data[4]=k.elements[3],L.__data[5]=k.elements[4],L.__data[6]=k.elements[5],L.__data[7]=0,L.__data[8]=k.elements[6],L.__data[9]=k.elements[7],L.__data[10]=k.elements[8],L.__data[11]=0):(k.toArray(L.__data,V),V+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(M,x,y,P){const T=M.value,E=x+"_"+y;if(P[E]===void 0)return typeof T=="number"||typeof T=="boolean"?P[E]=T:P[E]=T.clone(),!0;{const A=P[E];if(typeof T=="number"||typeof T=="boolean"){if(A!==T)return P[E]=T,!0}else if(A.equals(T)===!1)return A.copy(T),!0}return!1}function m(M){const x=M.uniforms;let y=0;const P=16;for(let E=0,A=x.length;E<A;E++){const S=Array.isArray(x[E])?x[E]:[x[E]];for(let _=0,L=S.length;_<L;_++){const U=S[_],F=Array.isArray(U.value)?U.value:[U.value];for(let V=0,z=F.length;V<z;V++){const k=F[V],Y=v(k),G=y%P,it=G%Y.boundary,at=G+it;y+=it,at!==0&&P-at<Y.storage&&(y+=P-at),U.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=y,y+=Y.storage}}}const T=y%P;return T>0&&(y+=P-T),M.__size=y,M.__cache={},this}function v(M){const x={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(x.boundary=4,x.storage=4):M.isVector2?(x.boundary=8,x.storage=8):M.isVector3||M.isColor?(x.boundary=16,x.storage=12):M.isVector4?(x.boundary=16,x.storage=16):M.isMatrix3?(x.boundary=48,x.storage=48):M.isMatrix4?(x.boundary=64,x.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),x}function g(M){const x=M.target;x.removeEventListener("dispose",g);const y=o.indexOf(x.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(const M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}class ig{constructor(t={}){const{canvas:e=Xu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const m=new Uint32Array(4),v=new Int32Array(4);let g=null,p=null;const M=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Be,this.toneMapping=Zn,this.toneMappingExposure=1;const y=this;let P=!1,T=0,E=0,A=null,S=-1,_=null;const L=new se,U=new se;let F=null;const V=new zt(0);let z=0,k=e.width,Y=e.height,G=1,it=null,at=null;const pt=new se(0,0,k,Y),Nt=new se(0,0,k,Y);let Yt=!1;const $=new $a;let st=!1,bt=!1;const lt=new re,Dt=new re,Ot=new I,Ft=new se,Kt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let J=!1;function rt(){return A===null?G:1}let D=n;function Rt(w,O){return e.getContext(w,O)}try{const w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ba}`),e.addEventListener("webglcontextlost",j,!1),e.addEventListener("webglcontextrestored",vt,!1),e.addEventListener("webglcontextcreationerror",mt,!1),D===null){const O="webgl2";if(D=Rt(O,w),D===null)throw Rt(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let et,yt,ct,It,_t,R,b,H,Z,Q,K,wt,dt,xt,qt,nt,Mt,Ut,kt,St,$t,Wt,oe,N;function ft(){et=new lm(D),et.init(),Wt=new q0(D,et),yt=new nm(D,et,t,Wt),ct=new W0(D,et),yt.reverseDepthBuffer&&u&&ct.buffers.depth.setReversed(!0),It=new um(D),_t=new C0,R=new Y0(D,et,ct,_t,yt,Wt,It),b=new sm(y),H=new am(y),Z=new vd(D),oe=new tm(D,Z),Q=new cm(D,Z,It,oe),K=new fm(D,Q,Z,It),kt=new dm(D,yt,R),nt=new im(_t),wt=new R0(y,b,H,et,yt,oe,nt),dt=new eg(y,_t),xt=new L0,qt=new k0(et),Ut=new Qp(y,b,H,ct,K,f,l),Mt=new G0(y,K,yt),N=new ng(D,It,yt,ct),St=new em(D,et,It),$t=new hm(D,et,It),It.programs=wt.programs,y.capabilities=yt,y.extensions=et,y.properties=_t,y.renderLists=xt,y.shadowMap=Mt,y.state=ct,y.info=It}ft();const q=new Q0(y,D);this.xr=q,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const w=et.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=et.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(w){w!==void 0&&(G=w,this.setSize(k,Y,!1))},this.getSize=function(w){return w.set(k,Y)},this.setSize=function(w,O,W=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=w,Y=O,e.width=Math.floor(w*G),e.height=Math.floor(O*G),W===!0&&(e.style.width=w+"px",e.style.height=O+"px"),this.setViewport(0,0,w,O)},this.getDrawingBufferSize=function(w){return w.set(k*G,Y*G).floor()},this.setDrawingBufferSize=function(w,O,W){k=w,Y=O,G=W,e.width=Math.floor(w*W),e.height=Math.floor(O*W),this.setViewport(0,0,w,O)},this.getCurrentViewport=function(w){return w.copy(L)},this.getViewport=function(w){return w.copy(pt)},this.setViewport=function(w,O,W,X){w.isVector4?pt.set(w.x,w.y,w.z,w.w):pt.set(w,O,W,X),ct.viewport(L.copy(pt).multiplyScalar(G).round())},this.getScissor=function(w){return w.copy(Nt)},this.setScissor=function(w,O,W,X){w.isVector4?Nt.set(w.x,w.y,w.z,w.w):Nt.set(w,O,W,X),ct.scissor(U.copy(Nt).multiplyScalar(G).round())},this.getScissorTest=function(){return Yt},this.setScissorTest=function(w){ct.setScissorTest(Yt=w)},this.setOpaqueSort=function(w){it=w},this.setTransparentSort=function(w){at=w},this.getClearColor=function(w){return w.copy(Ut.getClearColor())},this.setClearColor=function(){Ut.setClearColor.apply(Ut,arguments)},this.getClearAlpha=function(){return Ut.getClearAlpha()},this.setClearAlpha=function(){Ut.setClearAlpha.apply(Ut,arguments)},this.clear=function(w=!0,O=!0,W=!0){let X=0;if(w){let B=!1;if(A!==null){const ot=A.texture.format;B=ot===Ya||ot===Xa||ot===Wa}if(B){const ot=A.texture.type,gt=ot===kn||ot===mi||ot===Rs||ot===ji||ot===Ga||ot===Va,Tt=Ut.getClearColor(),Et=Ut.getClearAlpha(),Bt=Tt.r,Gt=Tt.g,At=Tt.b;gt?(m[0]=Bt,m[1]=Gt,m[2]=At,m[3]=Et,D.clearBufferuiv(D.COLOR,0,m)):(v[0]=Bt,v[1]=Gt,v[2]=At,v[3]=Et,D.clearBufferiv(D.COLOR,0,v))}else X|=D.COLOR_BUFFER_BIT}O&&(X|=D.DEPTH_BUFFER_BIT),W&&(X|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",j,!1),e.removeEventListener("webglcontextrestored",vt,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),xt.dispose(),qt.dispose(),_t.dispose(),b.dispose(),H.dispose(),K.dispose(),oe.dispose(),N.dispose(),wt.dispose(),q.dispose(),q.removeEventListener("sessionstart",ul),q.removeEventListener("sessionend",dl),Qn.stop()};function j(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function vt(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const w=It.autoReset,O=Mt.enabled,W=Mt.autoUpdate,X=Mt.needsUpdate,B=Mt.type;ft(),It.autoReset=w,Mt.enabled=O,Mt.autoUpdate=W,Mt.needsUpdate=X,Mt.type=B}function mt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Ht(w){const O=w.target;O.removeEventListener("dispose",Ht),pe(O)}function pe(w){Re(w),_t.remove(w)}function Re(w){const O=_t.get(w).programs;O!==void 0&&(O.forEach(function(W){wt.releaseProgram(W)}),w.isShaderMaterial&&wt.releaseShaderCache(w))}this.renderBufferDirect=function(w,O,W,X,B,ot){O===null&&(O=Kt);const gt=B.isMesh&&B.matrixWorld.determinant()<0,Tt=ru(w,O,W,X,B);ct.setMaterial(X,gt);let Et=W.index,Bt=1;if(X.wireframe===!0){if(Et=Q.getWireframeAttribute(W),Et===void 0)return;Bt=2}const Gt=W.drawRange,At=W.attributes.position;let jt=Gt.start*Bt,ae=(Gt.start+Gt.count)*Bt;ot!==null&&(jt=Math.max(jt,ot.start*Bt),ae=Math.min(ae,(ot.start+ot.count)*Bt)),Et!==null?(jt=Math.max(jt,0),ae=Math.min(ae,Et.count)):At!=null&&(jt=Math.max(jt,0),ae=Math.min(ae,At.count));const le=ae-jt;if(le<0||le===1/0)return;oe.setup(B,X,Tt,W,Et);let Oe,Jt=St;if(Et!==null&&(Oe=Z.get(Et),Jt=$t,Jt.setIndex(Oe)),B.isMesh)X.wireframe===!0?(ct.setLineWidth(X.wireframeLinewidth*rt()),Jt.setMode(D.LINES)):Jt.setMode(D.TRIANGLES);else if(B.isLine){let Pt=X.linewidth;Pt===void 0&&(Pt=1),ct.setLineWidth(Pt*rt()),B.isLineSegments?Jt.setMode(D.LINES):B.isLineLoop?Jt.setMode(D.LINE_LOOP):Jt.setMode(D.LINE_STRIP)}else B.isPoints?Jt.setMode(D.POINTS):B.isSprite&&Jt.setMode(D.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)Jt.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(et.get("WEBGL_multi_draw"))Jt.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const Pt=B._multiDrawStarts,xn=B._multiDrawCounts,Qt=B._multiDrawCount,Qe=Et?Z.get(Et).bytesPerElement:1,xi=_t.get(X).currentProgram.getUniforms();for(let Ge=0;Ge<Qt;Ge++)xi.setValue(D,"_gl_DrawID",Ge),Jt.render(Pt[Ge]/Qe,xn[Ge])}else if(B.isInstancedMesh)Jt.renderInstances(jt,le,B.count);else if(W.isInstancedBufferGeometry){const Pt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,xn=Math.min(W.instanceCount,Pt);Jt.renderInstances(jt,le,xn)}else Jt.render(jt,le)};function te(w,O,W){w.transparent===!0&&w.side===dn&&w.forceSinglePass===!1?(w.side=De,w.needsUpdate=!0,Hs(w,O,W),w.side=jn,w.needsUpdate=!0,Hs(w,O,W),w.side=dn):Hs(w,O,W)}this.compile=function(w,O,W=null){W===null&&(W=w),p=qt.get(W),p.init(O),x.push(p),W.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),w!==W&&w.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();const X=new Set;return w.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const ot=B.material;if(ot)if(Array.isArray(ot))for(let gt=0;gt<ot.length;gt++){const Tt=ot[gt];te(Tt,W,B),X.add(Tt)}else te(ot,W,B),X.add(ot)}),x.pop(),p=null,X},this.compileAsync=function(w,O,W=null){const X=this.compile(w,O,W);return new Promise(B=>{function ot(){if(X.forEach(function(gt){_t.get(gt).currentProgram.isReady()&&X.delete(gt)}),X.size===0){B(w);return}setTimeout(ot,10)}et.get("KHR_parallel_shader_compile")!==null?ot():setTimeout(ot,10)})};let Je=null;function _n(w){Je&&Je(w)}function ul(){Qn.stop()}function dl(){Qn.start()}const Qn=new bh;Qn.setAnimationLoop(_n),typeof self<"u"&&Qn.setContext(self),this.setAnimationLoop=function(w){Je=w,q.setAnimationLoop(w),w===null?Qn.stop():Qn.start()},q.addEventListener("sessionstart",ul),q.addEventListener("sessionend",dl),this.render=function(w,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(O),O=q.getCamera()),w.isScene===!0&&w.onBeforeRender(y,w,O,A),p=qt.get(w,x.length),p.init(O),x.push(p),Dt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),$.setFromProjectionMatrix(Dt),bt=this.localClippingEnabled,st=nt.init(this.clippingPlanes,bt),g=xt.get(w,M.length),g.init(),M.push(g),q.enabled===!0&&q.isPresenting===!0){const ot=y.xr.getDepthSensingMesh();ot!==null&&Zr(ot,O,-1/0,y.sortObjects)}Zr(w,O,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(it,at),J=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,J&&Ut.addToRenderList(g,w),this.info.render.frame++,st===!0&&nt.beginShadows();const W=p.state.shadowsArray;Mt.render(W,w,O),st===!0&&nt.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=g.opaque,B=g.transmissive;if(p.setupLights(),O.isArrayCamera){const ot=O.cameras;if(B.length>0)for(let gt=0,Tt=ot.length;gt<Tt;gt++){const Et=ot[gt];pl(X,B,w,Et)}J&&Ut.render(w);for(let gt=0,Tt=ot.length;gt<Tt;gt++){const Et=ot[gt];fl(g,w,Et,Et.viewport)}}else B.length>0&&pl(X,B,w,O),J&&Ut.render(w),fl(g,w,O);A!==null&&(R.updateMultisampleRenderTarget(A),R.updateRenderTargetMipmap(A)),w.isScene===!0&&w.onAfterRender(y,w,O),oe.resetDefaultState(),S=-1,_=null,x.pop(),x.length>0?(p=x[x.length-1],st===!0&&nt.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function Zr(w,O,W,X){if(w.visible===!1)return;if(w.layers.test(O.layers)){if(w.isGroup)W=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(O);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||$.intersectsSprite(w)){X&&Ft.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Dt);const gt=K.update(w),Tt=w.material;Tt.visible&&g.push(w,gt,Tt,W,Ft.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||$.intersectsObject(w))){const gt=K.update(w),Tt=w.material;if(X&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ft.copy(w.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),Ft.copy(gt.boundingSphere.center)),Ft.applyMatrix4(w.matrixWorld).applyMatrix4(Dt)),Array.isArray(Tt)){const Et=gt.groups;for(let Bt=0,Gt=Et.length;Bt<Gt;Bt++){const At=Et[Bt],jt=Tt[At.materialIndex];jt&&jt.visible&&g.push(w,gt,jt,W,Ft.z,At)}}else Tt.visible&&g.push(w,gt,Tt,W,Ft.z,null)}}const ot=w.children;for(let gt=0,Tt=ot.length;gt<Tt;gt++)Zr(ot[gt],O,W,X)}function fl(w,O,W,X){const B=w.opaque,ot=w.transmissive,gt=w.transparent;p.setupLightsView(W),st===!0&&nt.setGlobalState(y.clippingPlanes,W),X&&ct.viewport(L.copy(X)),B.length>0&&zs(B,O,W),ot.length>0&&zs(ot,O,W),gt.length>0&&zs(gt,O,W),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function pl(w,O,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new cn(1,1,{generateMipmaps:!0,type:et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float")?Un:kn,minFilter:ui,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Zt.workingColorSpace}));const ot=p.state.transmissionRenderTarget[X.id],gt=X.viewport||L;ot.setSize(gt.z,gt.w);const Tt=y.getRenderTarget();y.setRenderTarget(ot),y.getClearColor(V),z=y.getClearAlpha(),z<1&&y.setClearColor(16777215,.5),y.clear(),J&&Ut.render(W);const Et=y.toneMapping;y.toneMapping=Zn;const Bt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),st===!0&&nt.setGlobalState(y.clippingPlanes,X),zs(w,W,X),R.updateMultisampleRenderTarget(ot),R.updateRenderTargetMipmap(ot),et.has("WEBGL_multisampled_render_to_texture")===!1){let Gt=!1;for(let At=0,jt=O.length;At<jt;At++){const ae=O[At],le=ae.object,Oe=ae.geometry,Jt=ae.material,Pt=ae.group;if(Jt.side===dn&&le.layers.test(X.layers)){const xn=Jt.side;Jt.side=De,Jt.needsUpdate=!0,ml(le,W,X,Oe,Jt,Pt),Jt.side=xn,Jt.needsUpdate=!0,Gt=!0}}Gt===!0&&(R.updateMultisampleRenderTarget(ot),R.updateRenderTargetMipmap(ot))}y.setRenderTarget(Tt),y.setClearColor(V,z),Bt!==void 0&&(X.viewport=Bt),y.toneMapping=Et}function zs(w,O,W){const X=O.isScene===!0?O.overrideMaterial:null;for(let B=0,ot=w.length;B<ot;B++){const gt=w[B],Tt=gt.object,Et=gt.geometry,Bt=X===null?gt.material:X,Gt=gt.group;Tt.layers.test(W.layers)&&ml(Tt,O,W,Et,Bt,Gt)}}function ml(w,O,W,X,B,ot){w.onBeforeRender(y,O,W,X,B,ot),w.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),B.onBeforeRender(y,O,W,X,w,ot),B.transparent===!0&&B.side===dn&&B.forceSinglePass===!1?(B.side=De,B.needsUpdate=!0,y.renderBufferDirect(W,O,X,B,w,ot),B.side=jn,B.needsUpdate=!0,y.renderBufferDirect(W,O,X,B,w,ot),B.side=dn):y.renderBufferDirect(W,O,X,B,w,ot),w.onAfterRender(y,O,W,X,B,ot)}function Hs(w,O,W){O.isScene!==!0&&(O=Kt);const X=_t.get(w),B=p.state.lights,ot=p.state.shadowsArray,gt=B.state.version,Tt=wt.getParameters(w,B.state,ot,O,W),Et=wt.getProgramCacheKey(Tt);let Bt=X.programs;X.environment=w.isMeshStandardMaterial?O.environment:null,X.fog=O.fog,X.envMap=(w.isMeshStandardMaterial?H:b).get(w.envMap||X.environment),X.envMapRotation=X.environment!==null&&w.envMap===null?O.environmentRotation:w.envMapRotation,Bt===void 0&&(w.addEventListener("dispose",Ht),Bt=new Map,X.programs=Bt);let Gt=Bt.get(Et);if(Gt!==void 0){if(X.currentProgram===Gt&&X.lightsStateVersion===gt)return vl(w,Tt),Gt}else Tt.uniforms=wt.getUniforms(w),w.onBeforeCompile(Tt,y),Gt=wt.acquireProgram(Tt,Et),Bt.set(Et,Gt),X.uniforms=Tt.uniforms;const At=X.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(At.clippingPlanes=nt.uniform),vl(w,Tt),X.needsLights=au(w),X.lightsStateVersion=gt,X.needsLights&&(At.ambientLightColor.value=B.state.ambient,At.lightProbe.value=B.state.probe,At.directionalLights.value=B.state.directional,At.directionalLightShadows.value=B.state.directionalShadow,At.spotLights.value=B.state.spot,At.spotLightShadows.value=B.state.spotShadow,At.rectAreaLights.value=B.state.rectArea,At.ltc_1.value=B.state.rectAreaLTC1,At.ltc_2.value=B.state.rectAreaLTC2,At.pointLights.value=B.state.point,At.pointLightShadows.value=B.state.pointShadow,At.hemisphereLights.value=B.state.hemi,At.directionalShadowMap.value=B.state.directionalShadowMap,At.directionalShadowMatrix.value=B.state.directionalShadowMatrix,At.spotShadowMap.value=B.state.spotShadowMap,At.spotLightMatrix.value=B.state.spotLightMatrix,At.spotLightMap.value=B.state.spotLightMap,At.pointShadowMap.value=B.state.pointShadowMap,At.pointShadowMatrix.value=B.state.pointShadowMatrix),X.currentProgram=Gt,X.uniformsList=null,Gt}function gl(w){if(w.uniformsList===null){const O=w.currentProgram.getUniforms();w.uniformsList=Rr.seqWithValue(O.seq,w.uniforms)}return w.uniformsList}function vl(w,O){const W=_t.get(w);W.outputColorSpace=O.outputColorSpace,W.batching=O.batching,W.batchingColor=O.batchingColor,W.instancing=O.instancing,W.instancingColor=O.instancingColor,W.instancingMorph=O.instancingMorph,W.skinning=O.skinning,W.morphTargets=O.morphTargets,W.morphNormals=O.morphNormals,W.morphColors=O.morphColors,W.morphTargetsCount=O.morphTargetsCount,W.numClippingPlanes=O.numClippingPlanes,W.numIntersection=O.numClipIntersection,W.vertexAlphas=O.vertexAlphas,W.vertexTangents=O.vertexTangents,W.toneMapping=O.toneMapping}function ru(w,O,W,X,B){O.isScene!==!0&&(O=Kt),R.resetTextureUnits();const ot=O.fog,gt=X.isMeshStandardMaterial?O.environment:null,Tt=A===null?y.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:es,Et=(X.isMeshStandardMaterial?H:b).get(X.envMap||gt),Bt=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Gt=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),At=!!W.morphAttributes.position,jt=!!W.morphAttributes.normal,ae=!!W.morphAttributes.color;let le=Zn;X.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(le=y.toneMapping);const Oe=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Jt=Oe!==void 0?Oe.length:0,Pt=_t.get(X),xn=p.state.lights;if(st===!0&&(bt===!0||w!==_)){const $e=w===_&&X.id===S;nt.setState(X,w,$e)}let Qt=!1;X.version===Pt.__version?(Pt.needsLights&&Pt.lightsStateVersion!==xn.state.version||Pt.outputColorSpace!==Tt||B.isBatchedMesh&&Pt.batching===!1||!B.isBatchedMesh&&Pt.batching===!0||B.isBatchedMesh&&Pt.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Pt.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Pt.instancing===!1||!B.isInstancedMesh&&Pt.instancing===!0||B.isSkinnedMesh&&Pt.skinning===!1||!B.isSkinnedMesh&&Pt.skinning===!0||B.isInstancedMesh&&Pt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Pt.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Pt.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Pt.instancingMorph===!1&&B.morphTexture!==null||Pt.envMap!==Et||X.fog===!0&&Pt.fog!==ot||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==nt.numPlanes||Pt.numIntersection!==nt.numIntersection)||Pt.vertexAlphas!==Bt||Pt.vertexTangents!==Gt||Pt.morphTargets!==At||Pt.morphNormals!==jt||Pt.morphColors!==ae||Pt.toneMapping!==le||Pt.morphTargetsCount!==Jt)&&(Qt=!0):(Qt=!0,Pt.__version=X.version);let Qe=Pt.currentProgram;Qt===!0&&(Qe=Hs(X,O,B));let xi=!1,Ge=!1,os=!1;const ce=Qe.getUniforms(),hn=Pt.uniforms;if(ct.useProgram(Qe.program)&&(xi=!0,Ge=!0,os=!0),X.id!==S&&(S=X.id,Ge=!0),xi||_!==w){ct.buffers.depth.getReversed()?(lt.copy(w.projectionMatrix),qu(lt),$u(lt),ce.setValue(D,"projectionMatrix",lt)):ce.setValue(D,"projectionMatrix",w.projectionMatrix),ce.setValue(D,"viewMatrix",w.matrixWorldInverse);const On=ce.map.cameraPosition;On!==void 0&&On.setValue(D,Ot.setFromMatrixPosition(w.matrixWorld)),yt.logarithmicDepthBuffer&&ce.setValue(D,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&ce.setValue(D,"isOrthographic",w.isOrthographicCamera===!0),_!==w&&(_=w,Ge=!0,os=!0)}if(B.isSkinnedMesh){ce.setOptional(D,B,"bindMatrix"),ce.setOptional(D,B,"bindMatrixInverse");const $e=B.skeleton;$e&&($e.boneTexture===null&&$e.computeBoneTexture(),ce.setValue(D,"boneTexture",$e.boneTexture,R))}B.isBatchedMesh&&(ce.setOptional(D,B,"batchingTexture"),ce.setValue(D,"batchingTexture",B._matricesTexture,R),ce.setOptional(D,B,"batchingIdTexture"),ce.setValue(D,"batchingIdTexture",B._indirectTexture,R),ce.setOptional(D,B,"batchingColorTexture"),B._colorsTexture!==null&&ce.setValue(D,"batchingColorTexture",B._colorsTexture,R));const as=W.morphAttributes;if((as.position!==void 0||as.normal!==void 0||as.color!==void 0)&&kt.update(B,W,Qe),(Ge||Pt.receiveShadow!==B.receiveShadow)&&(Pt.receiveShadow=B.receiveShadow,ce.setValue(D,"receiveShadow",B.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(hn.envMap.value=Et,hn.flipEnvMap.value=Et.isCubeTexture&&Et.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&O.environment!==null&&(hn.envMapIntensity.value=O.environmentIntensity),Ge&&(ce.setValue(D,"toneMappingExposure",y.toneMappingExposure),Pt.needsLights&&ou(hn,os),ot&&X.fog===!0&&dt.refreshFogUniforms(hn,ot),dt.refreshMaterialUniforms(hn,X,G,Y,p.state.transmissionRenderTarget[w.id]),Rr.upload(D,gl(Pt),hn,R)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Rr.upload(D,gl(Pt),hn,R),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&ce.setValue(D,"center",B.center),ce.setValue(D,"modelViewMatrix",B.modelViewMatrix),ce.setValue(D,"normalMatrix",B.normalMatrix),ce.setValue(D,"modelMatrix",B.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const $e=X.uniformsGroups;for(let On=0,Bn=$e.length;On<Bn;On++){const _l=$e[On];N.update(_l,Qe),N.bind(_l,Qe)}}return Qe}function ou(w,O){w.ambientLightColor.needsUpdate=O,w.lightProbe.needsUpdate=O,w.directionalLights.needsUpdate=O,w.directionalLightShadows.needsUpdate=O,w.pointLights.needsUpdate=O,w.pointLightShadows.needsUpdate=O,w.spotLights.needsUpdate=O,w.spotLightShadows.needsUpdate=O,w.rectAreaLights.needsUpdate=O,w.hemisphereLights.needsUpdate=O}function au(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(w,O,W){_t.get(w.texture).__webglTexture=O,_t.get(w.depthTexture).__webglTexture=W;const X=_t.get(w);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=W===void 0,X.__autoAllocateDepthBuffer||et.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,O){const W=_t.get(w);W.__webglFramebuffer=O,W.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(w,O=0,W=0){A=w,T=O,E=W;let X=!0,B=null,ot=!1,gt=!1;if(w){const Et=_t.get(w);if(Et.__useDefaultFramebuffer!==void 0)ct.bindFramebuffer(D.FRAMEBUFFER,null),X=!1;else if(Et.__webglFramebuffer===void 0)R.setupRenderTarget(w);else if(Et.__hasExternalTextures)R.rebindTextures(w,_t.get(w.texture).__webglTexture,_t.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const At=w.depthTexture;if(Et.__boundDepthTexture!==At){if(At!==null&&_t.has(At)&&(w.width!==At.image.width||w.height!==At.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(w)}}const Bt=w.texture;(Bt.isData3DTexture||Bt.isDataArrayTexture||Bt.isCompressedArrayTexture)&&(gt=!0);const Gt=_t.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Gt[O])?B=Gt[O][W]:B=Gt[O],ot=!0):w.samples>0&&R.useMultisampledRTT(w)===!1?B=_t.get(w).__webglMultisampledFramebuffer:Array.isArray(Gt)?B=Gt[W]:B=Gt,L.copy(w.viewport),U.copy(w.scissor),F=w.scissorTest}else L.copy(pt).multiplyScalar(G).floor(),U.copy(Nt).multiplyScalar(G).floor(),F=Yt;if(ct.bindFramebuffer(D.FRAMEBUFFER,B)&&X&&ct.drawBuffers(w,B),ct.viewport(L),ct.scissor(U),ct.setScissorTest(F),ot){const Et=_t.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+O,Et.__webglTexture,W)}else if(gt){const Et=_t.get(w.texture),Bt=O||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Et.__webglTexture,W||0,Bt)}S=-1},this.readRenderTargetPixels=function(w,O,W,X,B,ot,gt){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=_t.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&gt!==void 0&&(Tt=Tt[gt]),Tt){ct.bindFramebuffer(D.FRAMEBUFFER,Tt);try{const Et=w.texture,Bt=Et.format,Gt=Et.type;if(!yt.textureFormatReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!yt.textureTypeReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=w.width-X&&W>=0&&W<=w.height-B&&D.readPixels(O,W,X,B,Wt.convert(Bt),Wt.convert(Gt),ot)}finally{const Et=A!==null?_t.get(A).__webglFramebuffer:null;ct.bindFramebuffer(D.FRAMEBUFFER,Et)}}},this.readRenderTargetPixelsAsync=async function(w,O,W,X,B,ot,gt){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=_t.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&gt!==void 0&&(Tt=Tt[gt]),Tt){const Et=w.texture,Bt=Et.format,Gt=Et.type;if(!yt.textureFormatReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!yt.textureTypeReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=w.width-X&&W>=0&&W<=w.height-B){ct.bindFramebuffer(D.FRAMEBUFFER,Tt);const At=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,At),D.bufferData(D.PIXEL_PACK_BUFFER,ot.byteLength,D.STREAM_READ),D.readPixels(O,W,X,B,Wt.convert(Bt),Wt.convert(Gt),0);const jt=A!==null?_t.get(A).__webglFramebuffer:null;ct.bindFramebuffer(D.FRAMEBUFFER,jt);const ae=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Yu(D,ae,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,At),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ot),D.deleteBuffer(At),D.deleteSync(ae),ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,O=null,W=0){w.isTexture!==!0&&(vs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,w=arguments[1]);const X=Math.pow(2,-W),B=Math.floor(w.image.width*X),ot=Math.floor(w.image.height*X),gt=O!==null?O.x:0,Tt=O!==null?O.y:0;R.setTexture2D(w,0),D.copyTexSubImage2D(D.TEXTURE_2D,W,0,0,gt,Tt,B,ot),ct.unbindTexture()},this.copyTextureToTexture=function(w,O,W=null,X=null,B=0){w.isTexture!==!0&&(vs("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,w=arguments[1],O=arguments[2],B=arguments[3]||0,W=null);let ot,gt,Tt,Et,Bt,Gt,At,jt,ae;const le=w.isCompressedTexture?w.mipmaps[B]:w.image;W!==null?(ot=W.max.x-W.min.x,gt=W.max.y-W.min.y,Tt=W.isBox3?W.max.z-W.min.z:1,Et=W.min.x,Bt=W.min.y,Gt=W.isBox3?W.min.z:0):(ot=le.width,gt=le.height,Tt=le.depth||1,Et=0,Bt=0,Gt=0),X!==null?(At=X.x,jt=X.y,ae=X.z):(At=0,jt=0,ae=0);const Oe=Wt.convert(O.format),Jt=Wt.convert(O.type);let Pt;O.isData3DTexture?(R.setTexture3D(O,0),Pt=D.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(R.setTexture2DArray(O,0),Pt=D.TEXTURE_2D_ARRAY):(R.setTexture2D(O,0),Pt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,O.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,O.unpackAlignment);const xn=D.getParameter(D.UNPACK_ROW_LENGTH),Qt=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Qe=D.getParameter(D.UNPACK_SKIP_PIXELS),xi=D.getParameter(D.UNPACK_SKIP_ROWS),Ge=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,le.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,le.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Et),D.pixelStorei(D.UNPACK_SKIP_ROWS,Bt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Gt);const os=w.isDataArrayTexture||w.isData3DTexture,ce=O.isDataArrayTexture||O.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){const hn=_t.get(w),as=_t.get(O),$e=_t.get(hn.__renderTarget),On=_t.get(as.__renderTarget);ct.bindFramebuffer(D.READ_FRAMEBUFFER,$e.__webglFramebuffer),ct.bindFramebuffer(D.DRAW_FRAMEBUFFER,On.__webglFramebuffer);for(let Bn=0;Bn<Tt;Bn++)os&&D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,_t.get(w).__webglTexture,B,Gt+Bn),w.isDepthTexture?(ce&&D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,_t.get(O).__webglTexture,B,ae+Bn),D.blitFramebuffer(Et,Bt,ot,gt,At,jt,ot,gt,D.DEPTH_BUFFER_BIT,D.NEAREST)):ce?D.copyTexSubImage3D(Pt,B,At,jt,ae+Bn,Et,Bt,ot,gt):D.copyTexSubImage2D(Pt,B,At,jt,ae+Bn,Et,Bt,ot,gt);ct.bindFramebuffer(D.READ_FRAMEBUFFER,null),ct.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else ce?w.isDataTexture||w.isData3DTexture?D.texSubImage3D(Pt,B,At,jt,ae,ot,gt,Tt,Oe,Jt,le.data):O.isCompressedArrayTexture?D.compressedTexSubImage3D(Pt,B,At,jt,ae,ot,gt,Tt,Oe,le.data):D.texSubImage3D(Pt,B,At,jt,ae,ot,gt,Tt,Oe,Jt,le):w.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,B,At,jt,ot,gt,Oe,Jt,le.data):w.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,B,At,jt,le.width,le.height,Oe,le.data):D.texSubImage2D(D.TEXTURE_2D,B,At,jt,ot,gt,Oe,Jt,le);D.pixelStorei(D.UNPACK_ROW_LENGTH,xn),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Qt),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Qe),D.pixelStorei(D.UNPACK_SKIP_ROWS,xi),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ge),B===0&&O.generateMipmaps&&D.generateMipmap(Pt),ct.unbindTexture()},this.copyTextureToTexture3D=function(w,O,W=null,X=null,B=0){return w.isTexture!==!0&&(vs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,X=arguments[1]||null,w=arguments[2],O=arguments[3],B=arguments[4]||0),vs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,O,W,X,B)},this.initRenderTarget=function(w){_t.get(w).__webglFramebuffer===void 0&&R.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?R.setTextureCube(w,0):w.isData3DTexture?R.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?R.setTexture2DArray(w,0):R.setTexture2D(w,0),ct.unbindTexture()},this.resetState=function(){T=0,E=0,A=null,ct.reset(),oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Zt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Zt._getUnpackColorSpace()}}class ja{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new zt(t),this.density=e}clone(){return new ja(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Ch extends _e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gn,this.environmentIntensity=1,this.environmentRotation=new gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class sg{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=wa,this.updateRanges=[],this.version=0,this.uuid=Nn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Nn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Nn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ie=new I;class Nr{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix4(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyNormalMatrix(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.transformDirection(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=fn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ie(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ie(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ie(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ie(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ie(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=fn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=fn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=fn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=fn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array),s=ie(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array),s=ie(s,this.array),r=ie(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ze(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Nr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Ja extends Jn{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new zt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Ui;const ds=new I,Ni=new I,Fi=new I,ki=new tt,fs=new tt,Ph=new re,cr=new I,ps=new I,hr=new I,pc=new tt,Ao=new tt,mc=new tt;class Lh extends _e{constructor(t=new Ja){if(super(),this.isSprite=!0,this.type="Sprite",Ui===void 0){Ui=new Te;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new sg(e,5);Ui.setIndex([0,1,2,0,2,3]),Ui.setAttribute("position",new Nr(n,3,0,!1)),Ui.setAttribute("uv",new Nr(n,2,3,!1))}this.geometry=Ui,this.material=t,this.center=new tt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ni.setFromMatrixScale(this.matrixWorld),Ph.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Fi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ni.multiplyScalar(-Fi.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;ur(cr.set(-.5,-.5,0),Fi,o,Ni,s,r),ur(ps.set(.5,-.5,0),Fi,o,Ni,s,r),ur(hr.set(.5,.5,0),Fi,o,Ni,s,r),pc.set(0,0),Ao.set(1,0),mc.set(1,1);let a=t.ray.intersectTriangle(cr,ps,hr,!1,ds);if(a===null&&(ur(ps.set(-.5,.5,0),Fi,o,Ni,s,r),Ao.set(0,1),a=t.ray.intersectTriangle(cr,hr,ps,!1,ds),a===null))return;const l=t.ray.origin.distanceTo(ds);l<t.near||l>t.far||e.push({distance:l,point:ds.clone(),uv:je.getInterpolation(ds,cr,ps,hr,pc,Ao,mc,new tt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function ur(i,t,e,n,s,r){ki.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(fs.x=r*ki.x-s*ki.y,fs.y=s*ki.x+r*ki.y):fs.copy(ki),i.copy(t),i.x+=fs.x,i.y+=fs.y,i.applyMatrix4(Ph)}class Dh extends Jn{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new zt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Fr=new I,kr=new I,gc=new re,ms=new qa,dr=new Os,Ro=new I,vc=new I;class rg extends _e{constructor(t=new Te,e=new Dh){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Fr.fromBufferAttribute(e,s-1),kr.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Fr.distanceTo(kr);t.setAttribute("lineDistance",new de(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),dr.copy(n.boundingSphere),dr.applyMatrix4(s),dr.radius+=r,t.ray.intersectsSphere(dr)===!1)return;gc.copy(s).invert(),ms.copy(t.ray).applyMatrix4(gc);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){const f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let v=f,g=m-1;v<g;v+=c){const p=h.getX(v),M=h.getX(v+1),x=fr(this,t,ms,l,p,M);x&&e.push(x)}if(this.isLineLoop){const v=h.getX(m-1),g=h.getX(f),p=fr(this,t,ms,l,v,g);p&&e.push(p)}}else{const f=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let v=f,g=m-1;v<g;v+=c){const p=fr(this,t,ms,l,v,v+1);p&&e.push(p)}if(this.isLineLoop){const v=fr(this,t,ms,l,m-1,f);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function fr(i,t,e,n,s,r){const o=i.geometry.attributes.position;if(Fr.fromBufferAttribute(o,s),kr.fromBufferAttribute(o,r),e.distanceSqToSegment(Fr,kr,Ro,vc)>n)return;Ro.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Ro);if(!(l<t.near||l>t.far))return{distance:l,point:vc.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const _c=new I,xc=new I;class og extends rg{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)_c.fromBufferAttribute(e,s),xc.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+_c.distanceTo(xc);t.setAttribute("lineDistance",new de(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Ih extends Jn{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const yc=new re,Ra=new qa,pr=new Os,mr=new I;class ag extends _e{constructor(t=new Te,e=new Ih){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),pr.copy(n.boundingSphere),pr.applyMatrix4(s),pr.radius+=r,t.ray.intersectsSphere(pr)===!1)return;yc.copy(s).invert(),Ra.copy(t.ray).applyMatrix4(yc);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){const u=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let m=u,v=f;m<v;m++){const g=c.getX(m);mr.fromBufferAttribute(d,g),Mc(mr,g,l,s,t,e,this)}}else{const u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let m=u,v=f;m<v;m++)mr.fromBufferAttribute(d,m),Mc(mr,m,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Mc(i,t,e,n,s,r,o){const a=Ra.distanceSqToPoint(i);if(a<e){const l=new I;Ra.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class lg extends ke{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class vn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);const h=n[s],u=n[s+1]-h,f=(o-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new tt:new I);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new I,s=[],r=[],o=[],a=new I,l=new re;for(let f=0;f<=t;f++){const m=f/t;s[f]=this.getTangentAt(m,new I)}r[0]=new I,o[0]=new I;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(Le(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,m))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Le(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Qa extends vn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new tt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class cg extends Qa{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function tl(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,f*=h,s(o,a,u,f)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const gr=new I,Co=new tl,Po=new tl,Lo=new tl;class hg extends vn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new I){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(gr.subVectors(s[0],s[1]).add(s[0]),c=gr);const d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(gr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=gr),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(h),f);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),Co.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,m,v,g),Po.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,m,v,g),Lo.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,m,v,g)}else this.curveType==="catmullrom"&&(Co.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Po.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Lo.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(Co.calc(l),Po.calc(l),Lo.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Sc(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function ug(i,t){const e=1-i;return e*e*t}function dg(i,t){return 2*(1-i)*i*t}function fg(i,t){return i*i*t}function ws(i,t,e,n){return ug(i,t)+dg(i,e)+fg(i,n)}function pg(i,t){const e=1-i;return e*e*e*t}function mg(i,t){const e=1-i;return 3*e*e*i*t}function gg(i,t){return 3*(1-i)*i*i*t}function vg(i,t){return i*i*i*t}function Ts(i,t,e,n,s){return pg(i,t)+mg(i,e)+gg(i,n)+vg(i,s)}class Uh extends vn{constructor(t=new tt,e=new tt,n=new tt,s=new tt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new tt){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ts(t,s.x,r.x,o.x,a.x),Ts(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class _g extends vn{constructor(t=new I,e=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new I){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ts(t,s.x,r.x,o.x,a.x),Ts(t,s.y,r.y,o.y,a.y),Ts(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Nh extends vn{constructor(t=new tt,e=new tt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new tt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new tt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class xg extends vn{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Fh extends vn{constructor(t=new tt,e=new tt,n=new tt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new tt){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ws(t,s.x,r.x,o.x),ws(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class yg extends vn{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ws(t,s.x,r.x,o.x),ws(t,s.y,r.y,o.y),ws(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class kh extends vn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new tt){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(Sc(a,l.x,c.x,h.x,d.x),Sc(a,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new tt().fromArray(s))}return this}}var Ca=Object.freeze({__proto__:null,ArcCurve:cg,CatmullRomCurve3:hg,CubicBezierCurve:Uh,CubicBezierCurve3:_g,EllipseCurve:Qa,LineCurve:Nh,LineCurve3:xg,QuadraticBezierCurve:Fh,QuadraticBezierCurve3:yg,SplineCurve:kh});class Mg extends vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ca[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Ca[s.type]().fromJSON(s))}return this}}class bc extends Mg{constructor(t){super(),this.type="Path",this.currentPoint=new tt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Nh(this.currentPoint.clone(),new tt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new Fh(this.currentPoint.clone(),new tt(t,e),new tt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new Uh(this.currentPoint.clone(),new tt(t,e),new tt(n,s),new tt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new kh(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){const c=new Qa(t,e,n,s,r,o,a,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Ln extends Te{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],d=[],u=[],f=[];let m=0;const v=[],g=n/2;let p=0;M(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new de(d,3)),this.setAttribute("normal",new de(u,3)),this.setAttribute("uv",new de(f,2));function M(){const y=new I,P=new I;let T=0;const E=(e-t)/n;for(let A=0;A<=r;A++){const S=[],_=A/r,L=_*(e-t)+t;for(let U=0;U<=s;U++){const F=U/s,V=F*l+a,z=Math.sin(V),k=Math.cos(V);P.x=L*z,P.y=-_*n+g,P.z=L*k,d.push(P.x,P.y,P.z),y.set(z,E,k).normalize(),u.push(y.x,y.y,y.z),f.push(F,1-_),S.push(m++)}v.push(S)}for(let A=0;A<s;A++)for(let S=0;S<r;S++){const _=v[S][A],L=v[S+1][A],U=v[S+1][A+1],F=v[S][A+1];(t>0||S!==0)&&(h.push(_,L,F),T+=3),(e>0||S!==r-1)&&(h.push(L,U,F),T+=3)}c.addGroup(p,T,0),p+=T}function x(y){const P=m,T=new tt,E=new I;let A=0;const S=y===!0?t:e,_=y===!0?1:-1;for(let U=1;U<=s;U++)d.push(0,g*_,0),u.push(0,_,0),f.push(.5,.5),m++;const L=m;for(let U=0;U<=s;U++){const V=U/s*l+a,z=Math.cos(V),k=Math.sin(V);E.x=S*k,E.y=g*_,E.z=S*z,d.push(E.x,E.y,E.z),u.push(0,_,0),T.x=z*.5+.5,T.y=k*.5*_+.5,f.push(T.x,T.y),m++}for(let U=0;U<s;U++){const F=P+U,V=L+U;y===!0?h.push(V,V+1,F):h.push(V+1,V,F),A+=3}c.addGroup(p,A,y===!0?1:2),p+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ln(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class el extends Te{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new de(r,3)),this.setAttribute("normal",new de(r.slice(),3)),this.setAttribute("uv",new de(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){const x=new I,y=new I,P=new I;for(let T=0;T<e.length;T+=3)f(e[T+0],x),f(e[T+1],y),f(e[T+2],P),l(x,y,P,M)}function l(M,x,y,P){const T=P+1,E=[];for(let A=0;A<=T;A++){E[A]=[];const S=M.clone().lerp(y,A/T),_=x.clone().lerp(y,A/T),L=T-A;for(let U=0;U<=L;U++)U===0&&A===T?E[A][U]=S:E[A][U]=S.clone().lerp(_,U/L)}for(let A=0;A<T;A++)for(let S=0;S<2*(T-A)-1;S++){const _=Math.floor(S/2);S%2===0?(u(E[A][_+1]),u(E[A+1][_]),u(E[A][_])):(u(E[A][_+1]),u(E[A+1][_+1]),u(E[A+1][_]))}}function c(M){const x=new I;for(let y=0;y<r.length;y+=3)x.x=r[y+0],x.y=r[y+1],x.z=r[y+2],x.normalize().multiplyScalar(M),r[y+0]=x.x,r[y+1]=x.y,r[y+2]=x.z}function h(){const M=new I;for(let x=0;x<r.length;x+=3){M.x=r[x+0],M.y=r[x+1],M.z=r[x+2];const y=g(M)/2/Math.PI+.5,P=p(M)/Math.PI+.5;o.push(y,1-P)}m(),d()}function d(){for(let M=0;M<o.length;M+=6){const x=o[M+0],y=o[M+2],P=o[M+4],T=Math.max(x,y,P),E=Math.min(x,y,P);T>.9&&E<.1&&(x<.2&&(o[M+0]+=1),y<.2&&(o[M+2]+=1),P<.2&&(o[M+4]+=1))}}function u(M){r.push(M.x,M.y,M.z)}function f(M,x){const y=M*3;x.x=t[y+0],x.y=t[y+1],x.z=t[y+2]}function m(){const M=new I,x=new I,y=new I,P=new I,T=new tt,E=new tt,A=new tt;for(let S=0,_=0;S<r.length;S+=9,_+=6){M.set(r[S+0],r[S+1],r[S+2]),x.set(r[S+3],r[S+4],r[S+5]),y.set(r[S+6],r[S+7],r[S+8]),T.set(o[_+0],o[_+1]),E.set(o[_+2],o[_+3]),A.set(o[_+4],o[_+5]),P.copy(M).add(x).add(y).divideScalar(3);const L=g(P);v(T,_+0,M,L),v(E,_+2,x,L),v(A,_+4,y,L)}}function v(M,x,y,P){P<0&&M.x===1&&(o[x]=M.x-1),y.x===0&&y.z===0&&(o[x]=P/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new el(t.vertices,t.indices,t.radius,t.details)}}class Oh extends bc{constructor(t){super(t),this.uuid=Nn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new bc().fromJSON(s))}return this}}const Sg={triangulate:function(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=Bh(i,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,d,u,f;if(n&&(r=Ag(i,t,r,e)),i.length>80*e){a=c=i[0],l=h=i[1];for(let m=e;m<s;m+=e)d=i[m],u=i[m+1],d<a&&(a=d),u<l&&(l=u),d>c&&(c=d),u>h&&(h=u);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return Ps(r,o,e,a,l,f,0),o}};function Bh(i,t,e,n,s){let r,o;if(s===Og(i,t,e,n)>0)for(r=t;r<e;r+=n)o=wc(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=wc(r,i[r],i[r+1],o);return o&&Xr(o,o.next)&&(Ds(o),o=o.next),o}function vi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Xr(e,e.next)||fe(e.prev,e,e.next)===0)){if(Ds(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ps(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Dg(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?wg(i,n,s,r):bg(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),Ds(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Tg(vi(i),t,e),Ps(i,t,e,n,s,r,2)):o===2&&Eg(i,t,e,n,s,r):Ps(vi(i),t,e,n,s,r,1);break}}}function bg(i){const t=i.prev,e=i,n=i.next;if(fe(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,d=a<l?a<c?a:c:l<c?l:c,u=s>r?s>o?s:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c;let m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=u&&m.y>=d&&m.y<=f&&Hi(s,a,r,l,o,c,m.x,m.y)&&fe(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function wg(i,t,e,n){const s=i.prev,r=i,o=i.next;if(fe(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,u=o.y,f=a<l?a<c?a:c:l<c?l:c,m=h<d?h<u?h:u:d<u?d:u,v=a>l?a>c?a:c:l>c?l:c,g=h>d?h>u?h:u:d>u?d:u,p=Pa(f,m,t,e,n),M=Pa(v,g,t,e,n);let x=i.prevZ,y=i.nextZ;for(;x&&x.z>=p&&y&&y.z<=M;){if(x.x>=f&&x.x<=v&&x.y>=m&&x.y<=g&&x!==s&&x!==o&&Hi(a,h,l,d,c,u,x.x,x.y)&&fe(x.prev,x,x.next)>=0||(x=x.prevZ,y.x>=f&&y.x<=v&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&Hi(a,h,l,d,c,u,y.x,y.y)&&fe(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;x&&x.z>=p;){if(x.x>=f&&x.x<=v&&x.y>=m&&x.y<=g&&x!==s&&x!==o&&Hi(a,h,l,d,c,u,x.x,x.y)&&fe(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;y&&y.z<=M;){if(y.x>=f&&y.x<=v&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&Hi(a,h,l,d,c,u,y.x,y.y)&&fe(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Tg(i,t,e){let n=i;do{const s=n.prev,r=n.next.next;!Xr(s,r)&&zh(s,n,n.next,r)&&Ls(s,r)&&Ls(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Ds(n),Ds(n.next),n=i=r),n=n.next}while(n!==i);return vi(n)}function Eg(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Ng(o,a)){let l=Hh(o,a);o=vi(o,o.next),l=vi(l,l.next),Ps(o,t,e,n,s,r,0),Ps(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Ag(i,t,e,n){const s=[];let r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Bh(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(Ug(c));for(s.sort(Rg),r=0;r<s.length;r++)e=Cg(s[r],e);return e}function Rg(i,t){return i.x-t.x}function Cg(i,t){const e=Pg(i,t);if(!e)return t;const n=Hh(e,i);return vi(n,n.next),vi(e,e.next)}function Pg(i,t){let e=t,n=-1/0,s;const r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const u=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>n&&(n=u,s=e.x<e.next.x?e:e.next,u===r))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,l=s.x,c=s.y;let h=1/0,d;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Hi(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(d=Math.abs(o-e.y)/(r-e.x),Ls(e,i)&&(d<h||d===h&&(e.x>s.x||e.x===s.x&&Lg(s,e)))&&(s=e,h=d)),e=e.next;while(e!==a);return s}function Lg(i,t){return fe(i.prev,i,t.prev)<0&&fe(t.next,i,i.next)<0}function Dg(i,t,e,n){let s=i;do s.z===0&&(s.z=Pa(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Ig(s)}function Ig(i){let t,e,n,s,r,o,a,l,c=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(o>1);return i}function Pa(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Ug(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Hi(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Ng(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Fg(i,t)&&(Ls(i,t)&&Ls(t,i)&&kg(i,t)&&(fe(i.prev,i,t.prev)||fe(i,t.prev,t))||Xr(i,t)&&fe(i.prev,i,i.next)>0&&fe(t.prev,t,t.next)>0)}function fe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Xr(i,t){return i.x===t.x&&i.y===t.y}function zh(i,t,e,n){const s=_r(fe(i,t,e)),r=_r(fe(i,t,n)),o=_r(fe(e,n,i)),a=_r(fe(e,n,t));return!!(s!==r&&o!==a||s===0&&vr(i,e,t)||r===0&&vr(i,n,t)||o===0&&vr(e,i,n)||a===0&&vr(e,t,n))}function vr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function _r(i){return i>0?1:i<0?-1:0}function Fg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&zh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ls(i,t){return fe(i.prev,i,i.next)<0?fe(i,t,i.next)>=0&&fe(i,i.prev,t)>=0:fe(i,t,i.prev)<0||fe(i,i.next,t)<0}function kg(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Hh(i,t){const e=new La(i.i,i.x,i.y),n=new La(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function wc(i,t,e,n){const s=new La(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ds(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function La(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Og(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class Es{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Es.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];Tc(t),Ec(n,t);let o=t.length;e.forEach(Tc);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Ec(n,e[l]);const a=Sg.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function Tc(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Ec(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class nl extends Te{constructor(t=new Oh([new tt(.5,.5),new tt(-.5,.5),new tt(-.5,-.5),new tt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new de(s,3)),this.setAttribute("uv",new de(r,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1;let u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:Bg;let x,y=!1,P,T,E,A;p&&(x=p.getSpacedPoints(h),y=!0,u=!1,P=p.computeFrenetFrames(h,!1),T=new I,E=new I,A=new I),u||(g=0,f=0,m=0,v=0);const S=a.extractPoints(c);let _=S.shape;const L=S.holes;if(!Es.isClockWise(_)){_=_.reverse();for(let J=0,rt=L.length;J<rt;J++){const D=L[J];Es.isClockWise(D)&&(L[J]=D.reverse())}}const F=Es.triangulateShape(_,L),V=_;for(let J=0,rt=L.length;J<rt;J++){const D=L[J];_=_.concat(D)}function z(J,rt,D){return rt||console.error("THREE.ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(rt,D)}const k=_.length,Y=F.length;function G(J,rt,D){let Rt,et,yt;const ct=J.x-rt.x,It=J.y-rt.y,_t=D.x-J.x,R=D.y-J.y,b=ct*ct+It*It,H=ct*R-It*_t;if(Math.abs(H)>Number.EPSILON){const Z=Math.sqrt(b),Q=Math.sqrt(_t*_t+R*R),K=rt.x-It/Z,wt=rt.y+ct/Z,dt=D.x-R/Q,xt=D.y+_t/Q,qt=((dt-K)*R-(xt-wt)*_t)/(ct*R-It*_t);Rt=K+ct*qt-J.x,et=wt+It*qt-J.y;const nt=Rt*Rt+et*et;if(nt<=2)return new tt(Rt,et);yt=Math.sqrt(nt/2)}else{let Z=!1;ct>Number.EPSILON?_t>Number.EPSILON&&(Z=!0):ct<-Number.EPSILON?_t<-Number.EPSILON&&(Z=!0):Math.sign(It)===Math.sign(R)&&(Z=!0),Z?(Rt=-It,et=ct,yt=Math.sqrt(b)):(Rt=ct,et=It,yt=Math.sqrt(b/2))}return new tt(Rt/yt,et/yt)}const it=[];for(let J=0,rt=V.length,D=rt-1,Rt=J+1;J<rt;J++,D++,Rt++)D===rt&&(D=0),Rt===rt&&(Rt=0),it[J]=G(V[J],V[D],V[Rt]);const at=[];let pt,Nt=it.concat();for(let J=0,rt=L.length;J<rt;J++){const D=L[J];pt=[];for(let Rt=0,et=D.length,yt=et-1,ct=Rt+1;Rt<et;Rt++,yt++,ct++)yt===et&&(yt=0),ct===et&&(ct=0),pt[Rt]=G(D[Rt],D[yt],D[ct]);at.push(pt),Nt=Nt.concat(pt)}for(let J=0;J<g;J++){const rt=J/g,D=f*Math.cos(rt*Math.PI/2),Rt=m*Math.sin(rt*Math.PI/2)+v;for(let et=0,yt=V.length;et<yt;et++){const ct=z(V[et],it[et],Rt);lt(ct.x,ct.y,-D)}for(let et=0,yt=L.length;et<yt;et++){const ct=L[et];pt=at[et];for(let It=0,_t=ct.length;It<_t;It++){const R=z(ct[It],pt[It],Rt);lt(R.x,R.y,-D)}}}const Yt=m+v;for(let J=0;J<k;J++){const rt=u?z(_[J],Nt[J],Yt):_[J];y?(E.copy(P.normals[0]).multiplyScalar(rt.x),T.copy(P.binormals[0]).multiplyScalar(rt.y),A.copy(x[0]).add(E).add(T),lt(A.x,A.y,A.z)):lt(rt.x,rt.y,0)}for(let J=1;J<=h;J++)for(let rt=0;rt<k;rt++){const D=u?z(_[rt],Nt[rt],Yt):_[rt];y?(E.copy(P.normals[J]).multiplyScalar(D.x),T.copy(P.binormals[J]).multiplyScalar(D.y),A.copy(x[J]).add(E).add(T),lt(A.x,A.y,A.z)):lt(D.x,D.y,d/h*J)}for(let J=g-1;J>=0;J--){const rt=J/g,D=f*Math.cos(rt*Math.PI/2),Rt=m*Math.sin(rt*Math.PI/2)+v;for(let et=0,yt=V.length;et<yt;et++){const ct=z(V[et],it[et],Rt);lt(ct.x,ct.y,d+D)}for(let et=0,yt=L.length;et<yt;et++){const ct=L[et];pt=at[et];for(let It=0,_t=ct.length;It<_t;It++){const R=z(ct[It],pt[It],Rt);y?lt(R.x,R.y+x[h-1].y,x[h-1].x+D):lt(R.x,R.y,d+D)}}}$(),st();function $(){const J=s.length/3;if(u){let rt=0,D=k*rt;for(let Rt=0;Rt<Y;Rt++){const et=F[Rt];Dt(et[2]+D,et[1]+D,et[0]+D)}rt=h+g*2,D=k*rt;for(let Rt=0;Rt<Y;Rt++){const et=F[Rt];Dt(et[0]+D,et[1]+D,et[2]+D)}}else{for(let rt=0;rt<Y;rt++){const D=F[rt];Dt(D[2],D[1],D[0])}for(let rt=0;rt<Y;rt++){const D=F[rt];Dt(D[0]+k*h,D[1]+k*h,D[2]+k*h)}}n.addGroup(J,s.length/3-J,0)}function st(){const J=s.length/3;let rt=0;bt(V,rt),rt+=V.length;for(let D=0,Rt=L.length;D<Rt;D++){const et=L[D];bt(et,rt),rt+=et.length}n.addGroup(J,s.length/3-J,1)}function bt(J,rt){let D=J.length;for(;--D>=0;){const Rt=D;let et=D-1;et<0&&(et=J.length-1);for(let yt=0,ct=h+g*2;yt<ct;yt++){const It=k*yt,_t=k*(yt+1),R=rt+Rt+It,b=rt+et+It,H=rt+et+_t,Z=rt+Rt+_t;Ot(R,b,H,Z)}}}function lt(J,rt,D){l.push(J),l.push(rt),l.push(D)}function Dt(J,rt,D){Ft(J),Ft(rt),Ft(D);const Rt=s.length/3,et=M.generateTopUV(n,s,Rt-3,Rt-2,Rt-1);Kt(et[0]),Kt(et[1]),Kt(et[2])}function Ot(J,rt,D,Rt){Ft(J),Ft(rt),Ft(Rt),Ft(rt),Ft(D),Ft(Rt);const et=s.length/3,yt=M.generateSideWallUV(n,s,et-6,et-3,et-2,et-1);Kt(yt[0]),Kt(yt[1]),Kt(yt[3]),Kt(yt[1]),Kt(yt[2]),Kt(yt[3])}function Ft(J){s.push(l[J*3+0]),s.push(l[J*3+1]),s.push(l[J*3+2])}function Kt(J){r.push(J.x),r.push(J.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return zg(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ca[s.type]().fromJSON(s)),new nl(n,t.options)}}const Bg={generateTopUV:function(i,t,e,n,s){const r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new tt(r,o),new tt(a,l),new tt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[s*3],f=t[s*3+1],m=t[s*3+2],v=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new tt(o,1-l),new tt(c,1-d),new tt(u,1-m),new tt(v,1-p)]:[new tt(a,1-l),new tt(h,1-d),new tt(f,1-m),new tt(g,1-p)]}};function zg(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class il extends el{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new il(t.radius,t.detail)}}class sl extends Te{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],l=[],c=[],h=[];let d=t;const u=(e-t)/s,f=new I,m=new tt;for(let v=0;v<=s;v++){for(let g=0;g<=n;g++){const p=r+g/n*o;f.x=d*Math.cos(p),f.y=d*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,h.push(m.x,m.y)}d+=u}for(let v=0;v<s;v++){const g=v*(n+1);for(let p=0;p<n;p++){const M=p+g,x=M,y=M+n+1,P=M+n+2,T=M+1;a.push(x,y,T),a.push(y,P,T)}}this.setIndex(a),this.setAttribute("position",new de(l,3)),this.setAttribute("normal",new de(c,3)),this.setAttribute("uv",new de(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sl(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Bs extends Te{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],d=new I,u=new I,f=[],m=[],v=[],g=[];for(let p=0;p<=n;p++){const M=[],x=p/n;let y=0;p===0&&o===0?y=.5/e:p===n&&l===Math.PI&&(y=-.5/e);for(let P=0;P<=e;P++){const T=P/e;d.x=-t*Math.cos(s+T*r)*Math.sin(o+x*a),d.y=t*Math.cos(o+x*a),d.z=t*Math.sin(s+T*r)*Math.sin(o+x*a),m.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),g.push(T+y,1-x),M.push(c++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<e;M++){const x=h[p][M+1],y=h[p][M],P=h[p+1][M],T=h[p+1][M+1];(p!==0||o>0)&&f.push(x,y,T),(p!==n-1||l<Math.PI)&&f.push(y,P,T)}this.setIndex(f),this.setAttribute("position",new de(m,3)),this.setAttribute("normal",new de(v,3)),this.setAttribute("uv",new de(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bs(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Hg extends Fe{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}}class ue extends Jn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=uh,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class rl extends _e{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Gg extends rl{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.groundColor=new zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Do=new re,Ac=new I,Rc=new I;class Gh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new tt(512,512),this.map=null,this.mapPass=null,this.matrix=new re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $a,this._frameExtents=new tt(1,1),this._viewportCount=1,this._viewports=[new se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Ac.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ac),Rc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Rc),e.updateMatrixWorld(),Do.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Do),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Do)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Cc=new re,gs=new I,Io=new I;class Vg extends Gh{constructor(){super(new qe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new tt(4,2),this._viewportCount=6,this._viewports=[new se(2,1,1,1),new se(0,1,1,1),new se(3,1,1,1),new se(1,1,1,1),new se(3,0,1,1),new se(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),gs.setFromMatrixPosition(t.matrixWorld),n.position.copy(gs),Io.copy(n.position),Io.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Io),n.updateMatrixWorld(),s.makeTranslation(-gs.x,-gs.y,-gs.z),Cc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Cc)}}class Or extends rl{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Vg}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Wg extends Gh{constructor(){super(new Za(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Xg extends rl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.target=new _e,this.shadow=new Wg}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Yg{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Pc(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Pc();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Pc(){return performance.now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ba}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ba);const Vh={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class ss{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const qg=new Za(-1,1,1,-1,0,1);class $g extends Te{constructor(){super(),this.setAttribute("position",new de([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new de([0,2,0,0,2,0],2))}}const Zg=new $g;class ol{constructor(t){this._mesh=new ut(Zg,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,qg)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Kg extends ss{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Fe?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Cs.clone(t.uniforms),this.material=new Fe({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new ol(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Lc extends ss{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class jg extends ss{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class Jg{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new tt);this._width=n.width,this._height=n.height,e=new cn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Un}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Kg(Vh),this.copyPass.material.blending=In,this.clock=new Yg}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Lc!==void 0&&(o instanceof Lc?n=!0:o instanceof jg&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new tt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Qg extends ss{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new zt}render(t,e,n){const s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}}const tv={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new zt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class ts extends ss{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new tt(t.x,t.y):new tt(256,256),this.clearColor=new zt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new cn(r,o,{type:Un}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){const u=new cn(r,o,{type:Un});u.texture.name="UnrealBloomPass.h"+d,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const f=new cn(r,o,{type:Un});f.texture.name="UnrealBloomPass.v"+d,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}const a=tv;this.highPassUniforms=Cs.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Fe({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new tt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=Vh;this.copyUniforms=Cs.clone(h.uniforms),this.blendMaterial=new Fe({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:pi,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new zt,this.oldClearAlpha=1,this.basic=new Kn,this.fsQuad=new ol(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new tt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=ts.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=ts.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Fe({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new tt(.5,.5)},direction:{value:new tt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new Fe({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}ts.BlurDirectionX=new tt(1,0);ts.BlurDirectionY=new tt(0,1);const ev={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class nv extends ss{constructor(){super();const t=ev;this.uniforms=Cs.clone(t.uniforms),this.material=new Hg({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new ol(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Zt.getTransfer(this._outputColorSpace)===ne&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Zc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Kc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===jc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===za?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Jc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Qc&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const xs=["NIGHTJAR","EMBER"],iv=60,An=1/iv,sv=.2,Uo=12,Ye={killsToWin:60,durationSec:480,respawnSec:3,deploySec:3,spawnProtectionSec:1.5,assistWindowSec:5,assistMinDamage:25,hitstopSec:.04},ve={maxHp:100,radius:.38,height:1.8,walkSpeed:4.6,sprintSpeed:6.6,crouchSpeed:2.5,jumpVel:5.8,gravity:19,stepHeight:.55,groundAccel:14,airAccel:2.4,regenDelay:5,regenRate:22,sprintOutDelay:.12,landShakeVel:7.5},Yn={maxPitch:2.6*Math.PI/180,maxYaw:1.9*Math.PI/180,decay:9,holdSec:.12,perDamage:.045},sn={frag:{fuseSec:1.5,radius:6,maxDamage:130,minDamage:12,bounce:.42,friction:.55,throwSpeed:13.5,upBoost:.2,gravity:16,startFuseSec:1.5},flash:{fuseSec:1.15,radius:10,durationSec:2.5,holdRatio:.55,lookDot:.3,sideFactor:.35,backFactor:.15,dimFactor:.45,throwSpeed:14.5,upBoost:.24,gravity:16,bounce:.35,friction:.5}},Ke={kill:100,headshotBonus:25,assist:50,uavThreshold:500,skyeyeThreshold:900,uavDuration:8,uavSweepInterval:2,uavSweepReveal:1.25,skyeyeDuration:10},No={sprint:12,walk:5,shot:28},rv={rookie:{reaction:.6,aimSigmaDeg:4.4,trackSigmaDeg:2.6,turnRateDeg:150,burstMin:2,burstMax:4,burstPause:.5,headBias:.04,moveSpeed:2.9,patrolSpeed:3.3,chaseSpeed:3.9,botSpreadDeg:1.3,retreatHp:30,repathCooldown:.75,perceptionInterval:5,hearingMul:.8,blindMul:2.1},regular:{reaction:.36,aimSigmaDeg:2.9,trackSigmaDeg:1.6,turnRateDeg:235,burstMin:4,burstMax:6,burstPause:.32,headBias:.1,moveSpeed:3.2,patrolSpeed:3.7,chaseSpeed:4.3,botSpreadDeg:.9,retreatHp:38,repathCooldown:.5,perceptionInterval:4,hearingMul:1,blindMul:1.65},veteran:{reaction:.21,aimSigmaDeg:1.8,trackSigmaDeg:.85,turnRateDeg:330,burstMin:5,burstMax:8,burstPause:.22,headBias:.2,moveSpeed:3.4,patrolSpeed:3.9,chaseSpeed:4.6,botSpreadDeg:.6,retreatHp:45,repathCooldown:.35,perceptionInterval:3,hearingMul:1.15,blindMul:1.4}},_i={min:70,max:110,default:85},Is={min:.2,max:3,default:1},ov={maxVoices:28},ys={low:{dprCap:1,shadows:!1,shadowMap:512,bloom:!1,rain:160,env:!1},medium:{dprCap:1.5,shadows:!0,shadowMap:1024,bloom:!1,rain:420,env:!0},high:{dprCap:2,shadows:!0,shadowMap:2048,bloom:!0,rain:640,env:!0}},av=["ROOK","HALO","MOTH"],lv=["VULTURE","CINDER","BRICK","TALON"],Da=Math.PI*2,Cr=Math.PI/180,cv=180/Math.PI;function Lt(i,t,e){return i<t?t:i>e?e:i}function Tn(i,t,e){return i+(t-i)*e}function Ne(i,t,e,n){return t+(i-t)*Math.exp(-e*n)}function hv(i,t,e){const n=Lt((e-i)/(t-i),0,1);return n*n*(3-2*n)}function Ia(i){for(;i>Math.PI;)i-=Da;for(;i<-Math.PI;)i+=Da;return i}function Gi(i,t){return Ia(t-i)}function Vi(i,t,e,n){const s=i-e,r=t-n;return Math.sqrt(s*s+r*r)}function xr(i,t){const e=Math.cos(t);return{x:-Math.sin(i)*e,y:Math.sin(t),z:-Math.cos(i)*e}}class Wh{constructor(t=2654435769){C(this,"s");this.s=t>>>0}reseed(t){this.s=t>>>0}next(){let t=this.s=this.s+1831565813|0,e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}range(t,e){return t+(e-t)*this.next()}int(t,e){return Math.floor(this.range(t,e+1))}sign(){return this.next()<.5?-1:1}chance(t){return this.next()<t}pick(t){return t[Math.floor(this.next()*t.length)%t.length]}gauss(){let t=0,e=0;for(;t===0;)t=this.next();for(;e===0;)e=this.next();return Math.sqrt(-2*Math.log(t))*Math.cos(Da*e)}}function Ua(i){const t=Math.max(0,Math.ceil(i)),e=Math.floor(t/60),n=t%60;return`${e}:${n<10?"0":""}${n}`}const me={ar:{id:"ar",name:"VK-7 CARBINE",cls:"ASSAULT RIFLE",auto:!0,rpm:600,mag:30,reserve:120,reloadTime:2.1,adsTime:.2,damage:25,rangeStart:32,rangeEnd:56,minDamage:18,headMult:1.5,spreadHip:1.7,spreadAds:.22,spreadMove:.6,spreadAir:1.5,bloomPerShot:.24,bloomMax:2.6,bloomRecover:4.5,recoilPitch:.74,recoilYaw:[.06,-.14,.2,-.08,.24,-.2,.1,-.16,.26,-.06],recoilAdsScale:.72,recoilRecover:7,kickBack:.045,kickRot:.03,shake:.07,zoom:.7,adsMove:.62,points:2,sfx:"ar",desc:"4-shot kill to 32m. 600rpm, controllable climb. The all-rounder."},smg:{id:"smg",name:"P-9 WASP",cls:"SUBMACHINE GUN",auto:!0,rpm:900,mag:30,reserve:150,reloadTime:1.8,adsTime:.14,damage:20,rangeStart:12,rangeEnd:28,minDamage:9,headMult:1.5,spreadHip:1.15,spreadAds:.32,spreadMove:.5,spreadAir:1.2,bloomPerShot:.26,bloomMax:2.8,bloomRecover:5,recoilPitch:.52,recoilYaw:[-.1,.26,-.2,.3,-.28,.18,-.12,.24,-.22,.1],recoilAdsScale:.78,recoilRecover:7.5,kickBack:.035,kickRot:.024,shake:.055,zoom:.82,adsMove:.72,points:2,sfx:"smg",desc:"5-shot kill inside 12m, steep falloff past 20m. 900rpm, fast ADS."},pistol:{id:"pistol",name:"M12 SIDEARM",cls:"SEMI-AUTO PISTOL",auto:!1,rpm:460,mag:15,reserve:60,reloadTime:1.35,adsTime:.12,damage:34,rangeStart:18,rangeEnd:40,minDamage:22,headMult:1.5,spreadHip:.9,spreadAds:.18,spreadMove:.45,spreadAir:1.3,bloomPerShot:.5,bloomMax:2,bloomRecover:6,recoilPitch:1.5,recoilYaw:[.12,-.2,.22,-.12],recoilAdsScale:.8,recoilRecover:8,kickBack:.05,kickRot:.05,shake:.08,zoom:.8,adsMove:.85,points:1,sfx:"pistol",desc:"3-shot body, 2-shot headshot. 15-round magazine, stays out of sprint."}},uv=["ar","smg"];function Xh(i){return 60/i.rpm}function Yh(i,t){if(t<=i.rangeStart)return i.damage;if(t>=i.rangeEnd)return i.minDamage;const e=(t-i.rangeStart)/(i.rangeEnd-i.rangeStart);return i.damage+(i.minDamage-i.damage)*e}function Pr(i,t,e,n=100){const s=Yh(i,t)*(e?i.headMult:1);return Math.max(1,Math.ceil(n/s-1e-9))}function Dc(i,t,e,n=100){const s=Pr(i,t,e,n);return Math.round((s-1)*Xh(i)*1e3*100)/100}function qh(i,t,e,n,s){const r=i.spreadHip+(i.spreadAds-i.spreadHip)*t,o=e*i.spreadMove*(1-.55*t),a=n?0:i.spreadAir*(1-.5*t);return Math.max(.02,r+o+a+Math.min(s,i.bloomMax))}function dv(i,t,e){const n=(1-(1-i.recoilAdsScale)*e)*(Math.PI/180),s=i.recoilPitch*(t<4?1:.78),r=i.recoilYaw[t%i.recoilYaw.length];return{pitch:s*n,yaw:r*n}}function fv(i){return i==="uav"?Ke.uavDuration:Ke.skyeyeDuration}function Na(i){return i==="uav"?"UAV · ARGUS":"SKYEYE"}class pv{constructor(){C(this,"points",0);C(this,"earnedUav",!1);C(this,"earnedSkyeye",!1);C(this,"queue",[]);C(this,"active",null);C(this,"revealUntil",-1);C(this,"totalEarned",[])}addKill(t){return this.addPoints(Ke.kill+(t?Ke.headshotBonus:0))}addAssist(){return this.addPoints(Ke.assist)}addPoints(t){const e=[];return this.points+=t,!this.earnedUav&&this.points>=Ke.uavThreshold&&(this.earnedUav=!0,this.queue.push("uav"),this.totalEarned.push("uav"),e.push("uav")),!this.earnedSkyeye&&this.points>=Ke.skyeyeThreshold&&(this.earnedSkyeye=!0,this.queue.push("skyeye"),this.totalEarned.push("skyeye"),e.push("skyeye")),e}onDeath(){this.points=0,this.earnedUav=!1,this.earnedSkyeye=!1}canActivate(){return this.active===null&&this.queue.length>0}activate(t){if(!this.canActivate())return null;const e=this.queue.shift(),n=fv(e);return this.active={id:e,startedAt:t,endsAt:t+n,nextSweepAt:e==="uav"?t+Ke.uavSweepInterval:1/0},e==="skyeye"&&(this.revealUntil=t+n),e}tick(t){const e={sweep:!1,ended:null},n=this.active;return n&&(n.id==="uav"&&t>=n.nextSweepAt&&t<n.endsAt&&(e.sweep=!0,n.nextSweepAt+=Ke.uavSweepInterval,this.revealUntil=Math.max(this.revealUntil,t+Ke.uavSweepReveal)),t>=n.endsAt&&(e.ended=n.id,this.active=null)),e}progressTo(t){const e=t==="uav"?Ke.uavThreshold:Ke.skyeyeThreshold;return Math.min(1,this.points/e)}reset(){this.points=0,this.earnedUav=!1,this.earnedSkyeye=!1,this.queue=[],this.active=null,this.revealUntil=-1,this.totalEarned=[]}}const ge={sizeX:70,sizeZ:46,halfX:35,halfZ:23,catwalkY:3.2,navRadius:.3},yr={minX:12,maxX:16,minZ:-14,maxZ:14},Dn=[{minX:12,maxX:16,minZ:14,maxZ:20,yMinZ:3.2,yMaxZ:0},{minX:12,maxX:16,minZ:-20,maxZ:-14,yMinZ:0,yMaxZ:3.2}];function mv(i,t,e,n,s,r,o){return{minX:i,maxX:t,minY:s,maxY:r,minZ:e,maxZ:n,mat:o}}function gv(){const i=[],t=(e,n,s,r,o,a,l)=>{i.push(mv(e,n,s,r,o,a,l))};t(-35.6,-35,-23.6,23.6,0,1.25,"wall"),t(35,35.6,-23.6,23.6,0,1.25,"wall"),t(-35.6,35.6,-23.6,-23,0,1.25,"wall"),t(-35.6,35.6,23,23.6,0,1.25,"wall"),t(-6,-1.6,4.6,5,0,3.2,"concrete"),t(1.6,6,4.6,5,0,3.2,"concrete"),t(-1.6,1.6,4.6,5,2.4,3.2,"lintel"),t(-6,-1.6,-5,-4.6,0,3.2,"concrete"),t(1.6,6,-5,-4.6,0,3.2,"concrete"),t(-1.6,1.6,-5,-4.6,2.4,3.2,"lintel"),t(-6,-5.6,-5,-1,0,3.2,"concrete"),t(-6,-5.6,1,5,0,3.2,"concrete"),t(-6,-5.6,-1,1,2.4,3.2,"lintel"),t(5.6,6,-5,5,0,3.2,"concrete"),t(-6.2,6.2,-5.2,5.2,3,3.4,"roof"),t(-.9,.9,-.6,.6,0,.95,"table"),t(-5.3,-4.7,-4.4,-3.2,0,1.9,"rack"),t(-5.3,-4.7,2.6,4.2,0,1.1,"console"),t(4.7,5.3,-4.2,-2.6,0,1.9,"rack"),t(4.7,5.3,1.6,3.4,0,1.1,"console"),t(12,16,-14,14,2.95,3.2,"deck");for(const e of[-13.8,-4.67,4.67,13.8])t(12.05,12.35,e-.15,e+.15,0,2.95,"leg"),t(15.65,15.95,e-.15,e+.15,0,2.95,"leg");return t(13.9,15.1,-6.3,-5.7,3.2,4.1,"catbarrier"),t(13.9,15.1,5.7,6.3,3.2,4.1,"catbarrier"),t(-30,-24,-13,-10.4,0,2.6,"container"),t(-30,-24,1,3.6,0,2.6,"containerDark"),t(-21.6,-19,-6,0,0,2.6,"containerRust"),t(-15.4,-12.8,-14.6,-8.6,0,2.6,"container"),t(-32.2,-30.8,-6,-4.6,0,1.3,"crate"),t(-32,-30.8,6,7.2,0,1,"crate"),t(22,28,-12,-8,0,2.2,"pump"),t(24,29,7,11,0,2,"pump"),t(19.2,19.8,-1.6,1.6,0,1.15,"barrier"),t(29.6,31.2,-3,-1.4,0,1.4,"crate"),t(30,31.2,2.6,3.8,0,1,"crate"),t(30,33,14,17,0,3.4,"tank"),t(29.5,33,-17.5,-14.5,0,2.8,"pump"),t(-5.2,-1.2,-11.9,-11.3,0,1.05,"barrier"),t(1.2,5.2,11.3,11.9,0,1.05,"barrier"),t(-10.4,-7.6,-15.4,-14.8,0,1.05,"barrier"),t(7.6,10.4,14.8,15.4,0,1.05,"barrier"),t(-10.4,-7.6,14.8,15.4,0,1.05,"barrier"),t(7.6,10.4,-15.4,-14.8,0,1.05,"barrier"),t(8.7,9.9,-7.4,-4.8,0,1.1,"barrier"),t(-17.5,-14.5,8.6,9.2,0,1.05,"barrier"),t(-17.5,-14.5,-9.2,-8.6,0,1.05,"barrier"),t(-13,-11.4,-5.4,-3.8,0,1.2,"crate"),t(8.9,10.5,4.9,6.5,0,1.2,"crate"),t(-10.5,-8.9,4.4,6,0,1.2,"crate"),t(8.9,10.5,-3.4,-1.8,0,1.2,"crate"),i}const Br=gv(),Mr=[[{x:0,z:19.5,yaw:0},{x:-3.5,z:19.5,yaw:0},{x:3.5,z:19.5,yaw:0},{x:-6.5,z:19.8,yaw:.2},{x:6.5,z:19.8,yaw:-.2},{x:0,z:17.2,yaw:0}],[{x:0,z:-19.5,yaw:Math.PI},{x:-3.5,z:-19.5,yaw:Math.PI},{x:3.5,z:-19.5,yaw:Math.PI},{x:-6.5,z:-19.8,yaw:Math.PI-.2},{x:6.5,z:-19.8,yaw:Math.PI+.2},{x:0,z:-17.2,yaw:Math.PI}]],vv={assault:[{x:-.5,z:-8.5,layer:0},{x:-.5,z:8.5,layer:0},{x:.5,z:-12.5,layer:0},{x:.5,z:12.5,layer:0}],flank:[{x:-27,z:-8,layer:0},{x:-27,z:6,layer:0},{x:-32.5,z:.5,layer:0},{x:-22.5,z:8.5,layer:0}],east:[{x:18.5,z:-10,layer:0},{x:18.5,z:10,layer:0},{x:25.5,z:.5,layer:0},{x:18.5,z:.5,layer:0}],overwatch:[{x:14.5,z:-10.5,layer:1},{x:13.5,z:.5,layer:1},{x:14.5,z:10.5,layer:1}]},Ic=[["assault","flank","overwatch"],["assault","flank","east","overwatch"]],Xe=Br,di=ge.sizeX,As=ge.sizeZ,$h=2,li=di*As;function $n(i,t,e){return e*li+t*di+i}function Us(i){return-35+i+.5}function Yr(i){return-23+i+.5}function zr(i,t){const e=Math.max(0,Math.min(di-1,Math.floor(i+ge.halfX))),n=Math.max(0,Math.min(As-1,Math.floor(t+ge.halfZ)));return{i:e,j:n}}function _v(i){return i===1?ge.catwalkY:0}function xv(i){const t=new Uint8Array(di*As*$h),e=ge.navRadius,n=(o,a,l,c,h)=>o.maxY<=c||o.minY>=h?!1:a>=o.minX-e&&a<=o.maxX+e&&l>=o.minZ-e&&l<=o.maxZ+e;for(let o=0;o<As;o++)for(let a=0;a<di;a++){const l=Us(a),c=Yr(o);let h=!1;for(const d of Dn)if(l>=d.minX-e&&l<=d.maxX+e&&c>=d.minZ-e&&c<=d.maxZ+e&&c>d.minZ&&c<d.maxZ){h=!0;break}if(!h){for(const d of i)if(n(d,l,c,.35,1.75)){h=!0;break}}if(h||(t[$n(a,o,0)]=1),l>=yr.minX&&l<=yr.maxX&&c>=yr.minZ&&c<=yr.maxZ){let d=!1;for(const u of i)if(n(u,l,c,ge.catwalkY+.35,ge.catwalkY+1.75)){d=!0;break}d||(t[$n(a,o,1)]=1)}}const s=new Map,r=(o,a,l)=>{if(!t[o]||!t[a])return;const c=s.get(o);c?c.push({to:a,cost:l}):s.set(o,[{to:a,cost:l}]);const h=s.get(a);h?h.push({to:o,cost:l}):s.set(a,[{to:o,cost:l}])};for(const o of Dn){const a=o.yMaxZ<o.yMinZ,l=a?o.maxZ+.5:o.minZ-.5,c=a?o.minZ-.5:o.maxZ+.5;for(let h=0;h<di;h++){const d=Us(h);if(d<o.minX||d>o.maxX)continue;const u=zr(d,l),f=zr(d,c),m=$n(u.i,u.j,0),v=$n(f.i,f.j,1);r(m,v,7.6)}}return{w:di,h:As,walk:t,portals:s}}function Yi(i,t,e,n){return t<0||e<0||t>=i.w||e>=i.h?!1:i.walk[$n(t,e,n)]===1}function Uc(i,t,e,n,s=8){const r=zr(t,e);if(Yi(i,r.i,r.j,n))return r;let o=null,a=1/0;for(let l=1;l<=s;l++){for(let c=-l;c<=l;c++)for(let h=-l;h<=l;h++){if(Math.max(Math.abs(h),Math.abs(c))!==l)continue;const d=r.i+h,u=r.j+c;if(!Yi(i,d,u,n))continue;const f=Us(d)-t,m=Yr(u)-e,v=f*f+m*m;v<a&&(a=v,o={i:d,j:u})}if(o)return o}return null}class yv{constructor(){C(this,"ids",[]);C(this,"fs",[])}get size(){return this.ids.length}clear(){this.ids.length=0,this.fs.length=0}push(t,e){const n=this.ids,s=this.fs;let r=n.length;for(n.push(t),s.push(e);r>0;){const o=r-1>>1;if(s[o]<=s[r])break;const a=n[o];n[o]=n[r],n[r]=a;const l=s[o];s[o]=s[r],s[r]=l,r=o}}pop(){const t=this.ids,e=this.fs,n=t[0],s=t.pop(),r=e.pop();if(t.length>0){t[0]=s,e[0]=r;let o=0;const a=t.length;for(;;){const l=o*2+1,c=l+1;let h=o;if(l<a&&e[l]<e[h]&&(h=l),c<a&&e[c]<e[h]&&(h=c),h===o)break;const d=t[h];t[h]=t[o],t[o]=d;const u=e[h];e[h]=e[o],e[o]=u,o=h}}return n}}function Fo(i,t,e,n,s,r){const o=Math.abs(i-n),a=Math.abs(t-s);return Math.max(o,a)+(Math.SQRT2-1)*Math.min(o,a)+Math.abs(e-r)*5}const Mv=[[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,Math.SQRT2],[1,-1,Math.SQRT2],[-1,1,Math.SQRT2],[-1,-1,Math.SQRT2]];function Sv(i,t,e,n,s,r,o){const a=Uc(i,t,e,n),l=Uc(i,s,r,o);if(!a||!l)return null;const c=$n(a.i,a.j,n),h=$n(l.i,l.j,o),d=i.w*i.h*$h,u=new Float32Array(d).fill(1/0),f=new Int32Array(d).fill(-1),m=new Uint8Array(d),v=new yv;u[c]=0,v.push(c,Fo(a.i,a.j,n,l.i,l.j,o));let g=c===h;for(;v.size>0&&!g;){const P=v.pop();if(m[P])continue;if(m[P]=1,P===h){g=!0;break}const T=Math.floor(P/li),E=P-T*li,A=Math.floor(E/i.w),S=E-A*i.w,_=u[P];for(const[U,F,V]of Mv){const z=S+U,k=A+F;if(!Yi(i,z,k,T)||U!==0&&F!==0&&(!Yi(i,S+U,A,T)||!Yi(i,S,A+F,T)))continue;const Y=$n(z,k,T);if(m[Y])continue;const G=_+V;G<u[Y]&&(u[Y]=G,f[Y]=P,v.push(Y,G+Fo(z,k,T,l.i,l.j,o)))}const L=i.portals.get(P);if(L)for(const U of L){if(m[U.to])continue;const F=_+U.cost;if(F<u[U.to]){u[U.to]=F,f[U.to]=P;const V=Math.floor(U.to/li),z=U.to-V*li,k=Math.floor(z/i.w),Y=z-k*i.w;v.push(U.to,F+Fo(Y,k,V,l.i,l.j,o))}}}if(!g)return null;const p=[];let M=h,x=0;for(;M!==-1&&x++<d&&(p.push(M),M!==c);)M=f[M];p.reverse(),p.length>0&&p[0]===c&&p.shift();const y=[];for(const P of p){const T=Math.floor(P/li),E=P-T*li,A=Math.floor(E/i.w),S=E-A*i.w;y.push({i:S,j:A,layer:T,x:Us(S),z:Yr(A),y:_v(T)})}return y}function He(i,t){const e=document.createElement("canvas");e.width=i,e.height=t;const n=e.getContext("2d");return{c:e,g:n}}function we(i,t={}){const e=new lg(i);return e.wrapS=t.repeat===!1?pn:Ki,e.wrapT=t.repeat===!1?pn:Ki,e.colorSpace=t.srgb===!1?Rn:Be,e.anisotropy=t.aniso??4,e.needsUpdate=!0,e}function rs(i,t,e,n,s,r=.14){const o=i.getImageData(0,0,t,e),a=o.data;for(let l=0;l<a.length;l+=4){const c=(n.next()-.5)*s;a[l]=Math.max(0,Math.min(255,a[l]+c)),a[l+1]=Math.max(0,Math.min(255,a[l+1]+c)),a[l+2]=Math.max(0,Math.min(255,a[l+2]+c)),r<.14&&(a[l+3]=Math.max(0,Math.min(255,a[l+3]+c)))}i.putImageData(o,0,0)}function Zh(i,t,e,n,s,r,o=2.5){for(let a=0;a<s;a++){i.fillStyle=n.pick(r);const l=n.range(.4,o);i.beginPath(),i.arc(n.range(0,t),n.range(0,e),l,0,Math.PI*2),i.fill()}}function qr(i,t,e,n,s,r,o){for(let a=0;a<s;a++){const l=n.range(0,t),c=n.range(0,e*.5),h=n.range(e*.15,e*.6),d=n.range(1,5),u=i.createLinearGradient(0,c,0,c+h);u.addColorStop(0,r.replace("ALPHA",String(o))),u.addColorStop(1,r.replace("ALPHA","0")),i.fillStyle=u,i.fillRect(l,c,d,h)}}function Nc(i,t,e=256){const{c:n,g:s}=He(e,e);s.fillStyle=`rgb(${t[0]},${t[1]},${t[2]})`,s.fillRect(0,0,e,e);for(let r=0;r<26;r++){const o=i.range(20,70),a=s.createRadialGradient(i.range(0,e),i.range(0,e),0,0,0,o),l=i.range(-16,14);a.addColorStop(0,`rgba(${t[0]+l},${t[1]+l},${t[2]+l},0.35)`),a.addColorStop(1,"rgba(0,0,0,0)");const c=i.range(0,e),h=i.range(0,e),d=s.createRadialGradient(c,h,0,c,h,o);d.addColorStop(0,`rgba(${t[0]+l},${t[1]+l},${t[2]+l},0.32)`),d.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=d,s.fillRect(c-o,h-o,o*2,o*2)}return rs(s,e,e,i,22),Zh(s,e,e,i,260,["rgba(12,14,16,0.35)","rgba(140,146,150,0.18)","rgba(60,64,68,0.4)"],2.2),qr(s,e,e,i,12,"rgba(10,12,14,ALPHA)",.32),s.strokeStyle="rgba(10,12,14,0.5)",s.lineWidth=2,s.beginPath(),s.moveTo(0,e*.52),s.lineTo(e,e*.52),s.stroke(),s.strokeStyle="rgba(160,166,170,0.08)",s.beginPath(),s.moveTo(0,e*.52+2),s.lineTo(e,e*.52+2),s.stroke(),n}function bv(i,t=256){const{c:e,g:n}=He(t,t);n.fillStyle="#39434b",n.fillRect(0,0,t,t),rs(n,t,t,i,18),n.strokeStyle="rgba(8,10,12,0.75)",n.lineWidth=3;for(let s=0;s<2;s++){const r=(s+.5)*(t/2);n.beginPath(),n.moveTo(0,r),n.lineTo(t,r),n.stroke(),n.beginPath(),n.moveTo(r,0),n.lineTo(r,t),n.stroke()}n.strokeStyle="rgba(120,130,138,0.14)",n.lineWidth=1;for(let s=0;s<2;s++){const r=(s+.5)*(t/2)+2;n.beginPath(),n.moveTo(0,r),n.lineTo(t,r),n.stroke(),n.beginPath(),n.moveTo(r,0),n.lineTo(r,t),n.stroke()}n.fillStyle="rgba(10,12,14,0.8)";for(let s=10;s<t;s+=32)for(let r=10;r<t;r+=32)n.beginPath(),n.arc(s,r,1.7,0,Math.PI*2),n.fill(),n.fillStyle="rgba(150,158,164,0.25)",n.beginPath(),n.arc(s-.6,r-.6,.8,0,Math.PI*2),n.fill(),n.fillStyle="rgba(10,12,14,0.8)";Zh(n,t,t,i,90,["rgba(10,12,14,0.35)","rgba(120,126,130,0.12)"],3),n.strokeStyle="rgba(150,156,160,0.10)";for(let s=0;s<18;s++){n.lineWidth=i.range(.5,1.4),n.beginPath();const r=i.range(0,t),o=i.range(0,t);n.moveTo(r,o),n.lineTo(r+i.range(-30,30),o+i.range(-8,8)),n.stroke()}return e}function ko(i,t,e=256){const{c:n,g:s}=He(e,e),r=e/8;for(let o=0;o<e;o++){const a=o%r/r,l=.78+.28*Math.sin(a*Math.PI);s.fillStyle=`rgb(${Math.round(t[0]*l)},${Math.round(t[1]*l)},${Math.round(t[2]*l)})`,s.fillRect(o,0,1,e)}s.fillStyle="rgba(10,12,14,0.45)",s.fillRect(0,0,e,10),s.fillRect(0,e-12,e,12),s.fillStyle="rgba(180,186,190,0.08)",s.fillRect(0,10,e,3),rs(s,e,e,i,16);for(let o=0;o<9;o++){const a=i.range(0,e),l=i.range(e*.4,e),c=i.range(8,34),h=s.createRadialGradient(a,l,0,a,l,c);h.addColorStop(0,"rgba(112,62,34,0.42)"),h.addColorStop(1,"rgba(112,62,34,0)"),s.fillStyle=h,s.fillRect(a-c,l-c,c*2,c*2)}return qr(s,e,e,i,8,"rgba(90,48,26,ALPHA)",.35),s.fillStyle="rgba(210,206,190,0.6)",s.font="bold 22px monospace",s.fillText(`VX-${i.int(10,89)}`,e*.56,e*.3),s.font="bold 11px monospace",s.fillText("RIG 07 / KEEP CLEAR",e*.56,e*.36),n}function wv(i,t=256){const{c:e,g:n}=He(t,t);n.fillStyle="#5c6357",n.fillRect(0,0,t,t),rs(n,t,t,i,24),n.strokeStyle="rgba(16,20,18,0.7)",n.lineWidth=14,n.strokeRect(7,7,t-14,t-14),n.strokeStyle="rgba(150,156,140,0.12)",n.lineWidth=2,n.strokeRect(16,16,t-32,t-32),n.strokeStyle="rgba(20,24,22,0.5)",n.lineWidth=10,n.beginPath(),n.moveTo(18,18),n.lineTo(t-18,t-18),n.stroke(),n.fillStyle="#b98a2e",n.fillRect(18,t-52,t-36,14),n.fillStyle="rgba(14,16,16,0.85)";for(let s=18;s<t-40;s+=22)n.beginPath(),n.moveTo(s,t-38),n.lineTo(s+10,t-52),n.lineTo(s+20,t-52),n.lineTo(s+10,t-38),n.closePath(),n.fill();return n.fillStyle="rgba(214,208,188,0.72)",n.font="bold 34px monospace",n.fillText("RIG 07",30,74),n.font="bold 16px monospace",n.fillText("MUNITIONS",30,98),n.fillText(`LOT ${i.int(100,999)}`,30,120),n.strokeStyle="rgba(214,208,188,0.5)",n.lineWidth=3,n.beginPath(),n.moveTo(190,52),n.lineTo(190,96),n.moveTo(180,66),n.lineTo(190,50),n.lineTo(200,66),n.stroke(),qr(n,t,t,i,6,"rgba(12,14,12,ALPHA)",.3),e}function Tv(){const{c:i,g:t}=He(128,32);t.fillStyle="#a67c2a",t.fillRect(0,0,128,32),t.fillStyle="#15181a";for(let e=-32;e<160;e+=32)t.beginPath(),t.moveTo(e,32),t.lineTo(e+16,0),t.lineTo(e+32,0),t.lineTo(e+16,32),t.closePath(),t.fill();return i}function Oo(i,t,e=256){const{c:n,g:s}=He(e,e);s.fillStyle=`rgb(${t[0]},${t[1]},${t[2]})`,s.fillRect(0,0,e,e),rs(s,e,e,i,14);for(let r=0;r<140;r++){s.strokeStyle=i.chance(.5)?"rgba(200,210,216,0.05)":"rgba(8,10,12,0.12)",s.lineWidth=1;const o=i.range(0,e);s.beginPath(),s.moveTo(i.range(0,e),o),s.lineTo(i.range(0,e),o+i.range(-2,2)),s.stroke()}s.strokeStyle="rgba(8,10,12,0.6)",s.lineWidth=2,s.strokeRect(4,4,e-8,e-8),s.beginPath(),s.moveTo(0,e/2),s.lineTo(e,e/2),s.stroke(),s.fillStyle="rgba(12,14,16,0.85)";for(const[r,o]of[[14,14],[e-14,14],[14,e-14],[e-14,e-14]])s.beginPath(),s.arc(r,o,3,0,Math.PI*2),s.fill();return qr(s,e,e,i,10,"rgba(96,52,28,ALPHA)",.28),n}function Ev(i,t=256){const{c:e,g:n}=He(t,t);n.fillStyle="rgb(205,205,205)",n.fillRect(0,0,t,t);for(let s=0;s<46;s++){const r=i.range(0,t),o=i.range(0,t),a=i.range(12,58),l=a*i.range(.4,1),c=n.createRadialGradient(r,o,a*.15,r,o,a);c.addColorStop(0,"rgba(70,70,70,0.85)"),c.addColorStop(.7,"rgba(110,110,110,0.55)"),c.addColorStop(1,"rgba(205,205,205,0)"),n.save(),n.translate(r,o),n.scale(1,l/a),n.translate(-r,-o),n.fillStyle=c,n.fillRect(r-a,o-a,a*2,a*2),n.restore()}return rs(n,t,t,i,20),e}function Av(i,t=128){const{c:e,g:n}=He(t,t);n.fillStyle="rgb(215,215,215)",n.fillRect(0,0,t,t);for(let s=0;s<30;s++){const r=i.range(0,t),o=i.range(0,t),a=i.range(8,36),l=n.createRadialGradient(r,o,0,r,o,a);l.addColorStop(0,"rgba(120,120,120,0.6)"),l.addColorStop(1,"rgba(215,215,215,0)"),n.fillStyle=l,n.fillRect(r-a,o-a,a*2,a*2)}return e}function Rv(i,t=2.2){const e=i.width,n=i.height,r=i.getContext("2d").getImageData(0,0,e,n).data,{c:o,g:a}=He(e,n),l=a.createImageData(e,n),c=(h,d)=>{const u=(h+e)%e,f=(d+n)%n;return r[(f*e+u)*4]/255};for(let h=0;h<n;h++)for(let d=0;d<e;d++){const u=(c(d-1,h)-c(d+1,h))*t,f=(c(d,h-1)-c(d,h+1))*t,m=Math.sqrt(u*u+f*f+1),v=(h*e+d)*4;l.data[v]=Math.round((u/m*.5+.5)*255),l.data[v+1]=Math.round((f/m*.5+.5)*255),l.data[v+2]=Math.round((1/m*.5+.5)*255),l.data[v+3]=255}return a.putImageData(l,0,0),o}function Cv(i,t=128){const{c:e,g:n}=He(t,t);n.fillStyle="rgb(128,128,128)",n.fillRect(0,0,t,t);for(let s=0;s<420;s++){const r=Math.round(i.range(70,190));n.fillStyle=`rgb(${r},${r},${r})`;const o=i.range(1,6);n.beginPath(),n.arc(i.range(0,t),i.range(0,t),o,0,Math.PI*2),n.fill()}return e}function Pv(){const{c:i,g:t}=He(64,64),e=t.createRadialGradient(32,32,2,32,32,30);return e.addColorStop(0,"rgba(6,7,8,0.95)"),e.addColorStop(.35,"rgba(10,11,12,0.75)"),e.addColorStop(.7,"rgba(14,15,16,0.28)"),e.addColorStop(1,"rgba(16,17,18,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),t.fillStyle="rgba(4,5,6,0.9)",t.beginPath(),t.arc(32,32,5,0,Math.PI*2),t.fill(),i}function Lv(i=64){const{c:t,g:e}=He(i,i),n=e.createRadialGradient(i/2,i/2,0,i/2,i/2,i/2);return n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.25,"rgba(255,236,190,0.9)"),n.addColorStop(.55,"rgba(255,170,70,0.35)"),n.addColorStop(1,"rgba(255,120,30,0)"),e.fillStyle=n,e.fillRect(0,0,i,i),t}function Dv(i){const{c:n,g:s}=He(1024,512),r=s.createLinearGradient(0,0,0,512);r.addColorStop(0,"#0c131b"),r.addColorStop(.3,"#1d2935"),r.addColorStop(.5,"#384957"),r.addColorStop(.6,"#5f6b75"),r.addColorStop(.66,"#3b4650"),r.addColorStop(.8,"#1a222a"),r.addColorStop(1,"#0b1014"),s.fillStyle=r,s.fillRect(0,0,1024,512);for(let a=0;a<90;a++){const l=i.range(0,1024),c=i.range(512*.12,512*.58),h=i.range(60,230),d=i.range(8,34),u=i.chance(.6),f=s.createRadialGradient(l,c,0,l,c,h);f.addColorStop(0,u?"rgba(6,9,12,0.5)":"rgba(96,108,120,0.16)"),f.addColorStop(1,"rgba(0,0,0,0)"),s.save(),s.translate(l,c),s.scale(1,d/h),s.translate(-l,-c),s.fillStyle=f,s.fillRect(l-h,c-h,h*2,h*2),s.restore()}const o=s.createRadialGradient(1024*.68,512*.6,0,1024*.68,512*.6,1024*.3);return o.addColorStop(0,"rgba(196,120,62,0.34)"),o.addColorStop(.5,"rgba(150,86,48,0.14)"),o.addColorStop(1,"rgba(120,70,40,0)"),s.fillStyle=o,s.fillRect(0,0,1024,512),n}function Iv(i,t,e=256,n=64){const{c:s,g:r}=He(e,n);return r.clearRect(0,0,e,n),r.font='600 34px "Barlow Condensed", "Arial Narrow", sans-serif',r.textAlign="center",r.textBaseline="middle",r.fillStyle="rgba(6,8,10,0.55)",r.fillText(i,e/2+2,n/2+3),r.fillStyle=t,r.fillText(i,e/2,n/2),s}function Uv(i){const t=new Wh(11643969),e=Cv(t,128),n=Rv(e,2.4),s=Tv(),r=we(s,{aniso:i});return r.wrapS=Ki,r.wrapT=pn,{concrete:we(Nc(t,[98,106,114]),{aniso:i}),concreteDark:we(Nc(t,[74,82,90]),{aniso:i}),plate:we(bv(t),{aniso:i}),ribs:we(ko(t,[90,112,124]),{aniso:i}),ribsDark:we(ko(t,[72,86,96]),{aniso:i}),ribsRust:we(ko(t,[134,82,56]),{aniso:i}),crate:we(wv(t),{aniso:i}),hazard:r,metal:we(Oo(t,[96,110,120]),{aniso:i}),metalDark:we(Oo(t,[64,74,82]),{aniso:i}),tank:we(Oo(t,[140,144,138]),{aniso:i}),wetRough:we(Ev(t),{srgb:!1,aniso:i}),grimeRough:we(Av(t),{srgb:!1,aniso:i}),normal:we(n,{srgb:!1,aniso:i}),decal:we(Pv(),{srgb:!0,repeat:!1,aniso:i}),glow:we(Lv(),{srgb:!0,repeat:!1,aniso:i}),sky:we(Dv(t),{srgb:!0,repeat:!1,aniso:2})}}function Nv(i,t){return we(Iv(i,t),{srgb:!0,repeat:!1,aniso:2})}function Fv(i,t,e){const n=new Oh;return n.moveTo(-i+e,-t),n.lineTo(i-e,-t),n.quadraticCurveTo(i,-t,i,-t+e),n.lineTo(i,t-e),n.quadraticCurveTo(i,t,i-e,t),n.lineTo(-i+e,t),n.quadraticCurveTo(-i,t,-i,t-e),n.lineTo(-i,-t+e),n.quadraticCurveTo(-i,-t,-i+e,-t),n}function kv(i,t,e,n=.05,s=.45,r=!0){const o=Math.min(n,i*.3,t*.3,e*.3);if(o<.004||!r)return Kh(i,t,e,s);const a=i/2-o,l=t/2-o,c=Fv(a,l,Math.min(o,a,l)),h=Math.max(.001,e-o*2),d=new nl(c,{depth:h,bevelEnabled:!0,bevelThickness:o,bevelSize:o,bevelSegments:1,curveSegments:2,steps:1});d.translate(0,0,-(h/2));const u=d.attributes.uv;for(let f=0;f<u.count;f++)u.setXY(f,u.getX(f)*s,u.getY(f)*s);return d.computeVertexNormals(),d}function Kh(i,t,e,n=.4){const s=new ee(i,t,e),r=s.attributes.uv,o=[[e,t],[e,t],[i,e],[i,e],[i,t],[i,t]];for(let a=0;a<6;a++){const[l,c]=o[a];for(let h=0;h<4;h++){const d=a*4+h;r.setXY(d,r.getX(d)*l*n,r.getY(d)*c*n)}}return r.needsUpdate=!0,s}const Ov={container:.07,containerDark:.07,containerRust:.07,crate:.06,barrier:.08,catbarrier:.06,pump:.1,console:.05,rack:.05,table:.07,tank:.16,leg:.035};function Bv(i){const t=o=>new ue(o),e=o=>new tt(o,o),n=o=>{switch(o){case"wall":return t({map:i.concreteDark,color:13818592,roughnessMap:i.grimeRough,roughness:.92,metalness:.05,normalMap:i.normal,normalScale:e(.5)});case"concrete":case"roof":return t({map:i.concrete,color:14870507,roughnessMap:i.grimeRough,roughness:.9,metalness:.05,normalMap:i.normal,normalScale:e(.6)});case"lintel":return t({map:i.concreteDark,color:14212834,roughnessMap:i.grimeRough,roughness:.9,metalness:.08,normalMap:i.normal,normalScale:e(.5)});case"container":return t({map:i.ribs,color:15922679,roughnessMap:i.grimeRough,roughness:.66,metalness:.4,normalMap:i.normal,normalScale:e(.8)});case"containerDark":return t({map:i.ribsDark,color:15791093,roughnessMap:i.grimeRough,roughness:.66,metalness:.4,normalMap:i.normal,normalScale:e(.8)});case"containerRust":return t({map:i.ribsRust,color:15787740,roughnessMap:i.grimeRough,roughness:.78,metalness:.28,normalMap:i.normal,normalScale:e(.8)});case"crate":return t({map:i.crate,color:15790568,roughnessMap:i.grimeRough,roughness:.82,metalness:.12,normalMap:i.normal,normalScale:e(.7)});case"barrier":case"catbarrier":return t({map:i.concreteDark,color:15133159,roughnessMap:i.grimeRough,roughness:.86,metalness:.08,normalMap:i.normal,normalScale:e(.7)});case"pump":return t({map:i.metal,color:14739694,roughnessMap:i.grimeRough,roughness:.55,metalness:.55,normalMap:i.normal,normalScale:e(.4)});case"console":case"rack":return t({map:i.metalDark,color:14213092,roughness:.5,metalness:.5,normalMap:i.normal,normalScale:e(.3)});case"table":return t({map:i.metalDark,color:12897748,roughness:.42,metalness:.6,normalMap:i.normal,normalScale:e(.3)});case"leg":return t({map:i.metalDark,color:12568525,roughness:.58,metalness:.6});case"deck":return t({map:i.plate,color:14278885,roughnessMap:i.wetRough,roughness:.6,metalness:.45,normalMap:i.normal,normalScale:e(.5)});case"tank":return t({map:i.tank,color:14870242,roughnessMap:i.grimeRough,roughness:.6,metalness:.4,normalMap:i.normal,normalScale:e(.5)});default:return t({color:5594210,roughness:.9})}},s={},r=["wall","concrete","container","containerDark","containerRust","crate","barrier","pump","console","rack","table","leg","deck","roof","lintel","catbarrier","tank"];for(const o of r)s[o]=n(o);return s}class zv{constructor(t){C(this,"scene",new Ch);C(this,"nav");C(this,"tex");C(this,"mats");C(this,"sun");C(this,"hemi");C(this,"sky");C(this,"rain");C(this,"rainPos");C(this,"rainCount",0);C(this,"sunBase",2.9);C(this,"lightningWait",9);C(this,"lightningT",0);C(this,"skyFlash",0);C(this,"quality");C(this,"emissives",[]);this.quality=t,this.tex=Uv(4),this.mats=Bv(this.tex),this.nav=xv(Br);const e=this.scene;e.fog=new ja(1778992,.0105),e.background=new zt(856857);const n=new Bs(380,32,20),s=new Kn({map:this.tex.sky,side:De,fog:!1,depthWrite:!1});this.sky=new ut(n,s),this.sky.renderOrder=-10,e.add(this.sky),this.hemi=new Gg(9413560,1909804,1.4),e.add(this.hemi),this.sun=new Xg(13622248,this.sunBase),this.sun.position.set(-26,36,20),this.sun.target.position.set(0,0,0),this.sun.castShadow=!0,e.add(this.sun),e.add(this.sun.target),this.configureShadow();const r=new ut(new gi(900,900),new ue({color:660507,roughness:.24,metalness:.72}));r.rotation.x=-Math.PI/2,r.position.y=-3.6,e.add(r);const o=new ue({map:this.tex.concreteDark,color:8160652,roughness:.95}),a=new ut(new ee(ge.sizeX+2.4,3.6,ge.sizeZ+2.4),o);a.position.set(0,-1.8,0),e.add(a);const l=this.tex.plate.clone();l.repeat.set(ge.sizeX/2,ge.sizeZ/2),l.needsUpdate=!0;const c=this.tex.wetRough.clone();c.repeat.set(ge.sizeX/9,ge.sizeZ/9),c.needsUpdate=!0;const h=this.tex.normal.clone();h.repeat.set(ge.sizeX/2.5,ge.sizeZ/2.5),h.needsUpdate=!0;const d=new ut(new gi(ge.sizeX,ge.sizeZ),new ue({map:l,roughnessMap:c,roughness:.58,metalness:.45,normalMap:h,normalScale:new tt(.45,.45),color:14081506}));d.rotation.x=-Math.PI/2,d.position.y=.002,d.receiveShadow=!0,e.add(d),this.buildMapMeshes(),this.buildDecorations(),this.buildPracticals();const u=ys.high.rain;this.rainPos=new Float32Array(u*6);const f=new Te,m=new Float32Array(u*6);for(let v=0;v<u;v++){const g=(Math.random()-.5)*44,p=Math.random()*16,M=(Math.random()-.5)*44;m[v*6]=g,m[v*6+1]=p,m[v*6+2]=M,m[v*6+3]=g-.16,m[v*6+4]=p-.9,m[v*6+5]=M-.05}f.setAttribute("position",new ze(m,3)),this.rainPos.set(m),this.rain=new og(f,new Dh({color:9611194,transparent:!0,opacity:.26,depthWrite:!1})),this.rain.frustumCulled=!1,e.add(this.rain),this.setRainCount(ys[t].rain)}configureShadow(){const t=ys[this.quality];this.sun.castShadow=t.shadows,this.sun.shadow.mapSize.set(t.shadowMap,t.shadowMap);const e=this.sun.shadow.camera;e.left=-42,e.right=42,e.top=34,e.bottom=-34,e.near=1,e.far=120,e.updateProjectionMatrix(),this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.035,this.sun.shadow.map&&(this.sun.shadow.map.dispose(),this.sun.shadow.map=null)}applyQuality(t){this.quality=t;const e=ys[t];this.sun.castShadow=e.shadows,this.sun.shadow.mapSize.set(e.shadowMap,e.shadowMap),this.sun.shadow.map&&(this.sun.shadow.map.dispose(),this.sun.shadow.map=null),this.setRainCount(e.rain)}setRainCount(t){this.rainCount=Math.min(t,this.rainPos.length/6),this.rain.geometry.setDrawRange(0,this.rainCount*2)}buildMapMeshes(){const t=new Ae;t.name="rig07";for(const e of Br){const n=e.maxX-e.minX,s=e.maxY-e.minY,r=e.maxZ-e.minZ,o=Ov[e.mat],a=this.mats[e.mat];let l;o!==void 0?l=kv(n,s,r,o,e.mat==="container"||e.mat==="containerDark"||e.mat==="containerRust"?.28:.5,e.mat==="crate"||e.mat==="barrier"||e.mat==="catbarrier"):l=Kh(n,s,r,e.mat==="deck"?.6:.36);const c=new ut(l,a);c.position.set((e.minX+e.maxX)/2,(e.minY+e.maxY)/2,(e.minZ+e.maxZ)/2);const h=e.mat==="deck"||e.mat==="roof";c.castShadow=!h&&e.mat!=="leg",c.receiveShadow=!0,t.add(c)}this.scene.add(t)}addEmissiveBox(t,e,n,s,r,o,a,l=16748086,c=2.6){const h=new ue({color:1382169,emissive:l,emissiveIntensity:c,roughness:.6,metalness:.2});this.emissives.push(h);const d=new ut(new ee(e,n,s),h);d.position.set(r,o,a),t.add(d)}buildDecorations(){const t=new Ae;t.name="decor";const e=new ue({color:1777700,roughness:.6,metalness:.6}),n=new ue({color:2765368,roughness:.55,metalness:.65}),s=new ee(.09,1,.09),r=(T,E)=>{const A=new ut(s,e);A.position.set(T,1.72,E),t.add(A)};for(let T=-34;T<=34;T+=4)r(T,22.8),r(T,-22.8);for(let T=-22;T<=22;T+=4)r(34.8,T),r(-34.8,T);const o=new ue({color:3818572,roughness:.5,metalness:.7}),a=new ee(69.6,.035,.035);for(const T of[22.8,-22.8])for(const E of[2,2.16]){const A=new ut(a,o);A.position.set(0,E,T),t.add(A)}const l=new ee(.035,.035,45.6);for(const T of[34.8,-34.8])for(const E of[2,2.16]){const A=new ut(l,o);A.position.set(T,E,0),t.add(A)}const c=new ee(.06,.95,.06);for(const T of[12.08,15.92]){for(let E=-13.5;E<=13.5;E+=2.25){const A=new ut(c,n);A.position.set(T,3.2+.475,E),t.add(A)}for(const E of[3.68,4.12]){const A=new ut(new ee(.045,.045,27.4),n);A.position.set(T,E,0),t.add(A)}}for(const T of[{z0:14,z1:20,y0:3.2,y1:0},{z0:-20,z1:-14,y0:0,y1:3.2}]){const E=Math.hypot(T.z1-T.z0,T.y1-T.y0),A=Math.atan2(T.y1-T.y0,T.z1-T.z0),S=new ee(4,.16,E),_=(T.z0+T.z1)/2,L=(T.y0+T.y1)/2-.08,U=new ut(S,this.mats.deck);U.position.set(14,L,_),U.rotation.x=-A,U.castShadow=!0,U.receiveShadow=!0,t.add(U);for(const F of[12.06,15.94]){const V=new ut(new ee(.08,.7,E),n);V.position.set(F,L+.12,_),V.rotation.x=-A,t.add(V);const z=new ut(new ee(.05,.05,E),n);z.position.set(F,L+1,_),z.rotation.x=-A,t.add(z)}}const h=new ue({color:2304560,roughness:.7,metalness:.5}),d=new ut(new ee(1.4,17,1.4),h);d.position.set(-38.6,4.5,17),t.add(d);const u=new ut(new ee(26,.9,.9),h);u.position.set(-27.5,12.6,17),t.add(u);const f=new ut(new ee(.35,.35,9),h);f.position.set(-34,15.6,17),f.rotation.z=.62,t.add(f);const m=new ut(new ee(2.2,1.8,2.2),h);m.position.set(-36.8,10.6,17),t.add(m),this.addEmissiveBox(t,.35,.35,.35,-38.6,13.2,17,16734760,3.2),this.addEmissiveBox(t,.3,.3,.3,-15.4,12,17,16734760,3);const v=new ut(new ee(.5,12,.5),h);v.position.set(38.4,2,-19),t.add(v);const g=new ut(new Ln(1.1,1.1,.25,12),h);g.rotation.x=Math.PI/2.3,g.position.set(38,7.4,-19),t.add(g),this.addEmissiveBox(t,.28,.28,.28,38.4,8.2,-19,16734760,3.2);for(const[T,E]of[[-38,-25],[38,24],[-38,24],[38,-25]]){const A=new ut(new ee(.35,9,.35),h);A.position.set(T,1,E),t.add(A);const S=new ut(new ee(1.6,.35,.8),e);S.position.set(T,5.6,E),S.lookAt(0,0,0),t.add(S),this.addEmissiveBox(t,1.1,.12,.5,T,5.38,E,16773328,3)}for(const[T,E,A,S,_,L]of[[-5,1.92,-3.8,.07,.05,1],[5,1.92,-3.4,.07,.05,1.2],[-5,1.13,3.4,.07,.04,1.3],[5,1.13,2.5,.07,.04,1.4],[0,.97,.55,1.6,.03,.05],[0,.97,-.55,1.6,.03,.05],[.9,.97,0,.05,.03,1],[-.9,.97,0,.05,.03,1],[0,2.42,4.85,2.6,.06,.05],[0,2.42,-4.85,2.6,.06,.05]])this.addEmissiveBox(t,S,_,L,T,E,A,16748086,2.2);this.addEmissiveBox(t,.12,.12,.12,12.1,4.2,13.9,16738858,3),this.addEmissiveBox(t,.12,.12,.12,15.9,4.2,13.9,16738858,3),this.addEmissiveBox(t,.12,.12,.12,12.1,4.2,-13.9,16738858,3),this.addEmissiveBox(t,.12,.12,.12,15.9,4.2,-13.9,16738858,3);const p=new ue({color:3489606,roughness:.45,metalness:.7});for(const T of[-.3,.3]){const E=new ut(new Ln(.09,.09,10.4,6),p);E.rotation.z=Math.PI/2,E.rotation.y=0,E.position.set(0,3.62,2.2+T),t.add(E)}const M=new ut(new ee(1.4,.7,1),e);M.position.set(-3.4,3.75,-2.6),t.add(M);const x=new ut(new ee(1,.5,1),e);x.position.set(3.2,3.65,2.4),t.add(x);const y=new Ln(.03,.03,1,4),P=(T,E)=>{const A=new ut(y,e),S=T.distanceTo(E);A.scale.y=S,A.position.copy(T).add(E).multiplyScalar(.5),A.quaternion.setFromUnitVectors(new I(0,1,0),E.clone().sub(T).normalize()),t.add(A)};P(new I(6.2,3.2,-4.6),new I(12,3.2,-5)),P(new I(6.2,3.2,4.6),new I(12,3.2,5)),P(new I(-6.2,3.3,-4.4),new I(-19,2.6,-5.2)),P(new I(-6.2,3.3,4.4),new I(-19,2.6,5.2));for(const[T,E,A,S]of[[22,1.6,-8.2,6],[24,1.2,11.2,7],[28.2,1.8,-10,4]]){const _=new ut(new Ln(.12,.12,S,6),p);_.rotation.z=Math.PI/2,_.position.set(T,E,A),t.add(_)}this.scene.add(t)}buildPracticals(){const t=new Or(16749632,7,13,2);t.position.set(0,2.55,0),this.scene.add(t);const e=new Or(16742966,4,9,2);e.position.set(14,4.6,6.8),this.scene.add(e)}update(t,e){const n=this.rainPos,s=this.rain.geometry.getAttribute("position"),r=21*t,o=1.4*t;for(let c=0;c<this.rainCount;c++){const h=c*6;let d=n[h]-o,u=n[h+1]-r,f=n[h+2];u<.1&&(u+=17),d<e.x-22?d+=44:d>e.x+22&&(d-=44),f<e.z-22?f+=44:f>e.z+22&&(f-=44),n[h]=d,n[h+1]=u,n[h+2]=f,n[h+3]=d-.16,n[h+4]=u-.92,n[h+5]=f-.05}s.needsUpdate=!0,this.lightningWait-=t,this.lightningWait<=0&&(this.lightningWait=9+Math.random()*12,this.lightningT=.42,this.skyFlash=1);let a=0;if(this.lightningT>0){this.lightningT-=t;const c=Math.max(0,this.lightningT);a=Math.max(0,Math.sin(c*58)*.6+.4)*(c/.42),this.skyFlash=a}this.sun.intensity=this.sunBase+a*2.4,this.hemi.intensity=1.4+a*.8,this.sky.material.color.setScalar(1+this.skyFlash*.9)}}function Hv(i,t,e){if(t<i.minX||t>i.maxX||e<i.minZ||e>i.maxZ)return null;const n=(e-i.minZ)/(i.maxZ-i.minZ);return i.yMinZ+(i.yMaxZ-i.yMinZ)*n}function Ns(i,t,e,n,s,r=.55,o=.24){let a=0;for(const l of s){if(i<l.minX-o||i>l.maxX+o||t<l.minZ||t>l.maxZ)continue;const c=Math.max(l.minX,Math.min(l.maxX,i)),h=Hv(l,c,t);h!==null&&h<=e+r+.02&&h>a&&(a=h)}for(const l of n){const c=l.maxY;c>e+r+.02||c<=a||i>l.minX-o&&i<l.maxX+o&&t>l.minZ-o&&t<l.maxZ+o&&(a=c)}return a}function Fc(i,t,e,n,s,r,o,a,l,c){const h={x:i,z:e,hitX:!1,hitZ:!1},d=t+a+.02,u=t+o,f=(p,M)=>{for(const x of l)if(!(x.maxY<=d||x.minY>=u)&&p>x.minX-r&&p<x.maxX+r&&M>x.minZ-r&&M<x.maxZ+r)return!0;for(const x of c){if(p<x.minX||p>x.maxX||M<x.minZ||M>x.maxZ)continue;const y=(M-x.minZ)/(x.maxZ-x.minZ),P=x.yMinZ+(x.yMaxZ-x.yMinZ)*y;if(d<P)return!0}return!1},m=(p,M,x)=>{if(M===0)return{pos:p,hit:!1};const y=Math.max(1,Math.ceil(Math.abs(M)/.08)),P=M/y;let T=p;for(let E=0;E<y;E++){if(x(T+P))return{pos:T,hit:!0};T+=P}return{pos:T,hit:!1}},v=m(i,n,p=>f(p,e));h.x=v.pos,h.hitX=v.hit;const g=m(e,s,p=>f(h.x,p));return h.z=g.pos,h.hitZ=g.hit,h}function kc(i,t,e,n){let s=i,r=t;for(let o=0;o<3;o++)for(const a of n){const l=s>a.minX-e&&s<a.maxX+e,c=r>a.minZ-e&&r<a.maxZ+e;if(!l||!c)continue;const h=s-(a.minX-e),d=a.maxX+e-s,u=r-(a.minZ-e),f=a.maxZ+e-r,m=Math.min(h,d,u,f);m===h?s=a.minX-e:m===d?s=a.maxX+e:m===u?r=a.minZ-e:r=a.maxZ+e}return{x:s,z:r}}class Oc{constructor(t,e,n,s,r,o){C(this,"points");C(this,"pos");C(this,"col");C(this,"vel");C(this,"life");C(this,"maxLife");C(this,"base");C(this,"grav");C(this,"drag");C(this,"cursor",0);C(this,"n");this.n=e,this.pos=new Float32Array(e*3).fill(-999),this.col=new Float32Array(e*3),this.vel=new Float32Array(e*3),this.life=new Float32Array(e),this.maxLife=new Float32Array(e).fill(1),this.base=new Float32Array(e*3),this.grav=new Float32Array(e),this.drag=new Float32Array(e);const a=new Te;a.setAttribute("position",new ze(this.pos,3)),a.setAttribute("color",new ze(this.col,3));const l=new Ih({size:n,map:s??void 0,vertexColors:!0,transparent:!0,opacity:o,blending:r?pi:fi,depthWrite:!1,sizeAttenuation:!0});this.points=new ag(a,l),this.points.frustumCulled=!1,t.add(this.points)}spawn(t,e,n,s,r,o,a,l,c,h,d=9,u=.8){const f=this.cursor;this.cursor=(this.cursor+1)%this.n;const m=f*3;this.pos[m]=t,this.pos[m+1]=e,this.pos[m+2]=n,this.vel[m]=s,this.vel[m+1]=r,this.vel[m+2]=o,this.base[m]=a,this.base[m+1]=l,this.base[m+2]=c,this.col[m]=a,this.col[m+1]=l,this.col[m+2]=c,this.life[f]=h,this.maxLife[f]=h,this.grav[f]=d,this.drag[f]=u}update(t){let e=!1;for(let n=0;n<this.n;n++){if(this.life[n]<=0)continue;e=!0,this.life[n]-=t;const s=n*3;if(this.life[n]<=0){this.pos[s+1]=-999,this.col[s]=0,this.col[s+1]=0,this.col[s+2]=0;continue}const r=Math.max(0,1-this.drag[n]*t);this.vel[s]*=r,this.vel[s+1]=this.vel[s+1]*r-this.grav[n]*t,this.vel[s+2]*=r,this.pos[s]+=this.vel[s]*t,this.pos[s+1]+=this.vel[s+1]*t,this.pos[s+2]+=this.vel[s+2]*t,this.pos[s+1]<.02&&(this.pos[s+1]=.02,this.vel[s+1]*=-.3);const o=Math.min(1,this.life[n]/this.maxLife[n]*1.8);this.col[s]=this.base[s]*o,this.col[s+1]=this.base[s+1]*o,this.col[s+2]=this.base[s+2]*o}e&&(this.points.geometry.getAttribute("position").needsUpdate=!0,this.points.geometry.getAttribute("color").needsUpdate=!0)}reset(){this.life.fill(0);for(let t=0;t<this.n;t++)this.pos[t*3]=0,this.pos[t*3+1]=-999,this.pos[t*3+2]=0,this.col[t*3]=0,this.col[t*3+1]=0,this.col[t*3+2]=0;this.points.geometry.getAttribute("position").needsUpdate=!0,this.points.geometry.getAttribute("color").needsUpdate=!0}dispose(){this.points.geometry.dispose(),this.points.material.dispose()}}const Gv=new I(0,1,0);class Vv{constructor(t,e,n){C(this,"sparks");C(this,"dust");C(this,"tracers",[]);C(this,"decals",[]);C(this,"decalCursor",0);C(this,"shells",[]);C(this,"flashes",[]);C(this,"flashCursor",0);C(this,"rings",[]);C(this,"flashLight");C(this,"flashLightT",0);C(this,"flashLightPower",0);C(this,"low");this.scene=t,this.low=n==="low",this.sparks=new Oc(t,560,.06,e.glow,!0,1),this.dust=new Oc(t,160,.55,e.glow,!0,.5);const s=new Ln(.011,.011,1,5,1,!0);for(let h=0;h<24;h++){const d=new Kn({color:16765578,transparent:!0,opacity:.9,blending:pi,depthWrite:!1}),u=new ut(s,d);u.visible=!1,u.frustumCulled=!1,t.add(u),this.tracers.push({mesh:u,life:0})}const r=new gi(.16,.16),o=new Kn({map:e.decal,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4});for(let h=0;h<44;h++){const d=new ut(r,o);d.visible=!1,t.add(d),this.decals.push(d)}const a=new ee(.02,.02,.055),l=new ue({color:11570240,metalness:.85,roughness:.35});for(let h=0;h<20;h++){const d=new ut(a,l);d.visible=!1,t.add(d),this.shells.push({mesh:d,active:!1,life:0,vx:0,vy:0,vz:0,rx:0,ry:0,rz:0,bounces:0})}for(let h=0;h<6;h++){const d=new Ja({map:e.glow,color:16767392,transparent:!0,blending:pi,depthWrite:!1}),u=new Lh(d);u.visible=!1,t.add(u),this.flashes.push({sprite:u,life:0})}const c=new sl(.6,.9,28);for(let h=0;h<3;h++){const d=new Kn({color:16763024,transparent:!0,opacity:.6,blending:pi,depthWrite:!1,side:dn}),u=new ut(c,d);u.rotation.x=-Math.PI/2,u.visible=!1,t.add(u),this.rings.push({mesh:u,life:0,max:.4,radius:6})}this.flashLight=new Or(16761466,0,11,2),t.add(this.flashLight)}setLow(t){this.low=t}sparksBurst(t,e,n,s,r,o,a,l=!0,c=4.2){for(let h=0;h<a;h++){const d=c*(.35+Math.random()),u=s*d+(Math.random()-.5)*c*1.4,f=r*d+(Math.random()-.3)*c*1.2,m=o*d+(Math.random()-.5)*c*1.4;l?this.sparks.spawn(t,e,n,u,f,m,1.6,1.15,.55,.2+Math.random()*.28,11,1.6):this.dust.spawn(t,e,n,u*.3,f*.25+.3,m*.3,.32,.34,.38,.45+Math.random()*.4,-.2,2.2)}}impact(t,e,n,s,r,o,a="world"){if(a==="flesh"){this.sparksBurst(t,e,n,s,r,o,5,!0,2.6),this.dust.spawn(t,e,n,s*.5,.4,o*.5,.35,.12,.1,.22,2,1.5);return}this.sparksBurst(t,e,n,s,r,o,a==="metal"?7:4,a==="metal",a==="metal"?5:3.2),this.dust.spawn(t+s*.05,e+r*.05,n+o*.05,s*.6+(Math.random()-.5)*.5,.5,o*.6+(Math.random()-.5)*.5,.3,.32,.35,.4+Math.random()*.25,-.1,2.4),this.decal(t,e,n,s,r,o)}decal(t,e,n,s,r,o){const a=this.decals[this.decalCursor];this.decalCursor=(this.decalCursor+1)%this.decals.length,a.position.set(t+s*.012,e+r*.012,n+o*.012),a.lookAt(t+s,e+r,n+o),a.rotation.z=Math.random()*Math.PI*2,a.visible=!0}tracer(t,e,n,s,r,o,a=16765578){let l=s-t,c=r-e,h=o-n;const d=Math.sqrt(l*l+c*c+h*h);if(d<.4)return;l/=d,c/=d,h/=d;let u=this.tracers[0];for(const p of this.tracers)if(p.life<=0){u=p;break}u.life=.065;const f=u.mesh;f.visible=!0;const m=Math.min(d,2.6),v=Math.min(d-m,14);f.position.set(t+l*(m+v/2),e+c*(m+v/2),n+h*(m+v/2)),f.quaternion.setFromUnitVectors(Gv,new I(l,c,h)),f.scale.set(1,Math.max(.1,v),1);const g=f.material;g.color.setHex(a),g.opacity=.9}muzzleFlash(t,e,n,s=.42){const r=this.flashes[this.flashCursor];this.flashCursor=(this.flashCursor+1)%this.flashes.length,r.life=.05,r.sprite.visible=!0,r.sprite.position.set(t,e,n),r.sprite.scale.setScalar(s*(.8+Math.random()*.5)),r.sprite.material.rotation=Math.random()*Math.PI*2,this.flashLight.position.set(t,e,n),this.flashLightPower=this.low?0:10,this.flashLightT=.055}shell(t,e,n,s,r,o){let a=this.shells[0];for(const l of this.shells)if(!l.active){a=l;break}a.active=!0,a.life=1.3,a.bounces=0,a.mesh.visible=!0,a.mesh.position.set(t,e,n),a.mesh.rotation.set(Math.random()*3,Math.random()*3,Math.random()*3),a.vx=s*2.1+(Math.random()-.5)*.6,a.vy=1.7+Math.random()*.7,a.vz=o*2.1+(Math.random()-.5)*.6,a.rx=12+Math.random()*8,a.ry=8+Math.random()*8,a.rz=6+Math.random()*6}explosion(t,e,n,s){for(let o=0;o<26;o++){const a=Math.random()*Math.PI*2,l=2+Math.random()*7;this.sparks.spawn(t,e+.2,n,Math.cos(a)*l,1+Math.random()*5,Math.sin(a)*l,1.8,1.05,.45,.3+Math.random()*.5,10,1.4)}for(let o=0;o<14;o++){const a=Math.random()*Math.PI*2,l=1+Math.random()*3;this.dust.spawn(t,e+.3,n,Math.cos(a)*l,.8+Math.random()*2,Math.sin(a)*l,.45,.42,.38,.7+Math.random()*.6,-.4,1.8)}let r=this.rings[0];for(const o of this.rings)if(o.life<=0){r=o;break}r.life=.42,r.max=.42,r.radius=s,r.mesh.visible=!0,r.mesh.position.set(t,Math.max(.08,e-.8),n),r.mesh.scale.setScalar(.4),this.flashLight.position.set(t,e+.6,n),this.flashLightPower=this.low?0:42,this.flashLightT=.24}flashBurst(t,e,n){for(let s=0;s<16;s++){const r=Math.random()*Math.PI*2,o=3+Math.random()*6;this.sparks.spawn(t,e,n,Math.cos(r)*o,(Math.random()-.2)*4,Math.sin(r)*o,2.2,2.2,2.4,.22+Math.random()*.2,2,2.2)}this.flashLight.position.set(t,e,n),this.flashLightPower=this.low?0:60,this.flashLightT=.18}update(t){this.sparks.update(t),this.dust.update(t);for(const e of this.tracers){if(e.life<=0)continue;e.life-=t;const n=e.mesh.material;n.opacity=Math.max(0,e.life/.065)*.9,e.life<=0&&(e.mesh.visible=!1)}for(const e of this.flashes)e.life<=0||(e.life-=t,e.life<=0&&(e.sprite.visible=!1));for(const e of this.shells){if(!e.active)continue;if(e.life-=t,e.life<=0){e.active=!1,e.mesh.visible=!1;continue}e.vy-=14*t;const n=e.mesh.position.x+e.vx*t,s=e.mesh.position.y+e.vy*t,r=e.mesh.position.z+e.vz*t,o=Ns(n,r,s,Xe,Dn,.2)+.012;s<=o&&e.vy<0?(e.mesh.position.set(n,o,r),e.vy=-e.vy*.32,e.vx*=.6,e.vz*=.6,e.bounces++,e.bounces>2&&(e.vy=0,e.vx=0,e.vz=0,e.rx=0,e.ry=0,e.rz=0)):e.mesh.position.set(n,s,r),e.life<.9&&e.bounces>0&&(e.mesh.rotation.x+=e.rx*t,e.mesh.rotation.y+=e.ry*t,e.mesh.rotation.z+=e.rz*t)}for(const e of this.rings){if(e.life<=0)continue;e.life-=t;const n=1-e.life/e.max;e.mesh.scale.setScalar(.4+n*e.radius*1.1),e.mesh.material.opacity=Math.max(0,.6*(1-n)),e.life<=0&&(e.mesh.visible=!1)}this.flashLightT>0?(this.flashLightT-=t,this.flashLight.intensity=this.flashLightT>0?this.flashLightPower*Math.min(1,this.flashLightT/.05):0):this.flashLight.intensity!==0&&(this.flashLight.intensity=0)}reset(){this.sparks.reset(),this.dust.reset();for(const t of this.tracers)t.life=0,t.mesh.visible=!1;for(const t of this.decals)t.visible=!1;for(const t of this.shells)t.active=!1,t.mesh.visible=!1;for(const t of this.flashes)t.life=0,t.sprite.visible=!1;for(const t of this.rings)t.life=0,t.mesh.visible=!1;this.flashLight.intensity=0,this.flashLightT=0}dispose(){this.sparks.dispose(),this.dust.dispose();for(const t of this.tracers)t.mesh.material.dispose();this.scene.remove(this.flashLight)}}const Wv={ar:{body:880,thump:128,dur:.085,tail:.32,band:1050},smg:{body:1220,thump:160,dur:.06,tail:.22,band:1500},pistol:{body:760,thump:110,dur:.075,tail:.28,band:900}};function qn(i){return 440*Math.pow(2,(i-69)/12)}class Xv{constructor(){C(this,"ctx",null);C(this,"master",null);C(this,"sfxBus",null);C(this,"musicBus",null);C(this,"revIn",null);C(this,"noise",null);C(this,"voices",0);C(this,"listener",{x:0,y:1.6,z:0});C(this,"listenerYaw",0);C(this,"volumes",{master:.8,music:.5,sfx:.85});C(this,"musicDuck",0);C(this,"musicMode","off");C(this,"musicTimer",null);C(this,"nextNote",0);C(this,"step",0);C(this,"ambienceNodes",null);C(this,"ambienceGain",null);C(this,"tensionOsc",null);C(this,"tensionGain",null);C(this,"tensionTarget",0)}get ready(){return this.ctx!==null&&this.ctx.state==="running"}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}try{const t=window.AudioContext||window.webkitAudioContext;if(!t)return;const e=new t;this.ctx=e;const n=e.createDynamicsCompressor();n.threshold.value=-14,n.knee.value=22,n.ratio.value=5,n.attack.value=.004,n.release.value=.18,n.connect(e.destination);const s=e.createGain();s.gain.value=this.volumes.master,s.connect(n),this.master=s;const r=e.createGain();r.gain.value=this.volumes.sfx,r.connect(s),this.sfxBus=r;const o=e.createGain();o.gain.value=this.volumes.music,o.connect(s),this.musicBus=o;const a=Math.floor(e.sampleRate*1.9),l=e.createBuffer(2,a,e.sampleRate);for(let v=0;v<2;v++){const g=l.getChannelData(v);let p=0;for(let M=0;M<a;M++){const x=M/a,y=Math.random()*2-1;p=p*.62+y*.38,g[M]=p*Math.pow(1-x,2.6)*(x<.015?x/.015:1)}}const c=e.createConvolver();c.buffer=l;const h=e.createGain();h.gain.value=.55;const d=e.createGain();d.gain.value=.5,h.connect(c),c.connect(d),d.connect(s),this.revIn=h;const u=Math.floor(e.sampleRate*2),f=e.createBuffer(1,u,e.sampleRate),m=f.getChannelData(0);for(let v=0;v<u;v++)m[v]=Math.random()*2-1;this.noise=f,e.state==="suspended"&&e.resume()}catch{this.ctx=null}}setVolumes(t){this.volumes={...t},this.ctx&&(this.master.gain.value=t.master,this.sfxBus.gain.value=t.sfx,this.applyMusicGain())}setListener(t,e){this.listener={x:t.x,y:t.y,z:t.z},this.listenerYaw=e}spatial(t){const e=t.x-this.listener.x,n=t.y-this.listener.y,s=t.z-this.listener.z,r=Math.sqrt(e*e+n*n+s*s);if(r>65)return{gain:0,pan:0};const o=Math.cos(this.listenerYaw),a=-Math.sin(this.listenerYaw),l=r>.01?Lt((e*o+s*a)/r,-1,1)*.82:0;return{gain:1/(1+Math.max(0,r-2.5)*.085),pan:l}}reserveVoice(t=!1){return!this.ctx||!t&&this.voices>=ov.maxVoices?!1:(this.voices++,window.setTimeout(()=>{this.voices=Math.max(0,this.voices-1)},260),!0)}out(t,e=0){const n=this.ctx;if(!n||!this.sfxBus)return null;let s=t.gain??1,r=0;if(t.pos){const l=this.spatial(t.pos);s*=l.gain,r=l.pan}if(s<=.001)return null;const o=n.createGain();o.gain.value=s;let a=o;if(r!==0){const l=n.createStereoPanner();l.pan.value=r,o.connect(l),a=l}if(a.connect(this.sfxBus),e>0&&this.revIn){const l=n.createGain();l.gain.value=e*s,o.connect(l),l.connect(this.revIn)}return{node:o,gain:1}}noiseSource(t,e,n=1){const r=this.ctx.createBufferSource();return r.buffer=this.noise,r.loop=!0,r.playbackRate.value=n,r.start(t,Math.random()*1.5,e+.05),r}envelope(t,e,n,s,r,o=0){t.gain.cancelScheduledValues(e),t.gain.setValueAtTime(1e-4,e),t.gain.linearRampToValueAtTime(Math.max(2e-4,s),e+n),t.gain.exponentialRampToValueAtTime(Math.max(1e-4,o||1e-4),e+n+r)}burst(t,e,n,s,r,o,a,l=1,c){const h=this.ctx,d=this.noiseSource(t,e,l),u=h.createBiquadFilter();u.type=n,u.frequency.setValueAtTime(s,t),c&&u.frequency.exponentialRampToValueAtTime(Math.max(20,c),t+e),u.Q.value=r;const f=h.createGain();this.envelope(f,t,.003,o,e),d.connect(u),u.connect(f),f.connect(a)}tone(t,e,n,s,r,o,a,l=.003){const c=this.ctx,h=c.createOscillator();h.type=e,h.frequency.setValueAtTime(n,t),h.frequency.exponentialRampToValueAtTime(Math.max(20,s),t+r);const d=c.createGain();this.envelope(d,t,l,o,r),h.connect(d),d.connect(a),h.start(t),h.stop(t+r+.05)}play(t,e={}){const n=this.ctx;if(!n||n.state!=="running")return;const s=e.important??["hit","headshot","kill","ui","ui_confirm","uav_ready","uav_beep","skyeye_on","dry"].includes(t);if(!this.reserveVoice(s))return;const r=n.currentTime+.004,o=e.rate??1;try{switch(t){case"ar":case"smg":case"pistol":{const a=Wv[t],l=this.out(e,.35);if(!l)return;const c=l.node;this.burst(r,.018,"highpass",2600,.7,.9,c,o),this.burst(r,a.dur,"bandpass",a.band,.8,1,c,o,a.band*.4),this.tone(r,"sine",a.thump*1.6,a.thump*.55,.1,.95,c,.002),this.burst(r+.01,a.tail,"lowpass",820,.5,.26,c,o,200);break}case"dry":{const a=this.out(e);a&&(this.burst(r,.025,"highpass",3200,1,.4,a.node),this.tone(r,"square",900,600,.02,.12,a.node));break}case"swap":{const a=this.out(e);a&&(this.burst(r,.05,"bandpass",1600,1.2,.3,a.node),this.burst(r+.09,.05,"bandpass",1100,1.2,.35,a.node));break}case"reload":{const a=this.out(e,.1);if(!a)return;const l=a.node;this.burst(r+.05,.05,"bandpass",2200,1.2,.5,l),this.tone(r+.07,"square",320,200,.03,.15,l),this.burst(r+.26,.08,"bandpass",900,1,.55,l,.8),this.burst(r+.52,.07,"bandpass",1300,1.3,.6,l,1.1),this.tone(r+.54,"square",180,120,.04,.22,l),this.burst(r+.74,.05,"highpass",2600,1,.5,l),this.burst(r+.82,.05,"highpass",3e3,1,.45,l);break}case"hit":{const a=this.out(e);a&&(this.tone(r,"square",1500,1180,.035,.32,a.node),this.burst(r,.02,"highpass",3400,1,.25,a.node))}break;case"hit_armor":{const a=this.out(e);a&&this.tone(r,"triangle",720,520,.04,.3,a.node)}break;case"headshot":{const a=this.out(e);a&&(this.tone(r,"triangle",2350,2200,.07,.4,a.node),this.tone(r+.03,"sine",3100,3e3,.08,.25,a.node))}break;case"kill":{const a=this.out(e);a&&(this.tone(r,"triangle",780,780,.07,.42,a.node),this.tone(r+.07,"triangle",1170,1170,.12,.42,a.node))}break;case"step":{const a=this.out(e);a&&(this.burst(r,.06,"lowpass",340,.7,.55,a.node,o),this.burst(r,.025,"bandpass",1300,1,.12,a.node));break}case"jump":{const a=this.out(e);a&&this.burst(r,.07,"lowpass",420,.7,.4,a.node);break}case"land":{const a=this.out(e);a&&(this.burst(r,.12,"lowpass",260,.7,.7,a.node),this.tone(r,"sine",95,55,.1,.5,a.node));break}case"hurt":{const a=this.out(e);a&&(this.burst(r,.08,"lowpass",500,.8,.6,a.node),this.tone(r,"sine",140,80,.09,.35,a.node));break}case"uav_ready":{const a=this.out(e,.2);a&&(this.tone(r,"triangle",660,660,.09,.35,a.node),this.tone(r+.1,"triangle",990,990,.16,.35,a.node));break}case"uav_beep":{const a=this.out(e,.1);a&&(this.tone(r,"sine",1180,1180,.09,.32,a.node),this.tone(r+.14,"sine",1180,1180,.09,.26,a.node));break}case"skyeye_on":{const a=this.out(e,.25);a&&(this.tone(r,"sawtooth",220,880,.5,.18,a.node,.05),this.tone(r+.5,"triangle",1320,1320,.2,.3,a.node));break}case"streak_end":{const a=this.out(e,.15);a&&this.tone(r,"triangle",880,440,.22,.22,a.node);break}case"explosion":{const a=this.out(e,.8);if(!a)return;const l=a.node;this.tone(r,"sine",90,32,.55,1,l,.004),this.burst(r,.5,"lowpass",1400,.6,1,l,.7,120),this.burst(r,.09,"highpass",1800,.7,.7,l);break}case"flash_pop":{const a=this.out(e,.5);if(!a)return;const l=a.node;this.burst(r,.06,"highpass",1400,.7,1,l),this.tone(r,"sine",95,40,.2,.8,l),this.tone(r+.03,"sine",3600,2400,1.1,.12,l,.05);break}case"pin":{const a=this.out(e);a&&(this.burst(r,.08,"bandpass",1800,2,.25,a.node,1.4),this.tone(r,"sine",500,900,.12,.08,a.node));break}case"bounce":{const a=this.out(e);a&&(this.tone(r,"square",420,300,.035,.2,a.node),this.burst(r,.03,"bandpass",1700,1.5,.2,a.node));break}case"ui":{const a=this.out(e);a&&this.tone(r,"triangle",720,660,.045,.2,a.node);break}case"ui_confirm":{const a=this.out(e);a&&(this.tone(r,"triangle",520,520,.06,.24,a.node),this.tone(r+.07,"triangle",780,780,.1,.24,a.node));break}case"deploy":{const a=this.out(e,.5);if(!a)return;const l=a.node;this.tone(r,"sawtooth",73,73,1.1,.22,l,.08),this.tone(r,"sawtooth",110,110,1.1,.14,l,.1),this.tone(r+.15,"sine",440,880,.5,.12,l,.05);break}case"victory":case"defeat":{const a=this.out(e,.6);if(!a)return;const l=a.node;(t==="victory"?[50,57,62,66,69]:[57,53,50,45]).forEach((h,d)=>{this.tone(r+d*.16,"triangle",qn(h),qn(h),.3,.26,l,.02),this.tone(r+d*.16,"sawtooth",qn(h-12),qn(h-12),.36,.1,l,.03)});break}}}catch{}}startAmbience(){const t=this.ctx;if(!t||this.ambienceNodes)return;const e=t.createGain();e.gain.value=0,e.gain.linearRampToValueAtTime(.22,t.currentTime+2),e.connect(this.sfxBus);const n=t.createBufferSource();n.buffer=this.noise,n.loop=!0;const s=t.createBiquadFilter();s.type="lowpass",s.frequency.value=380,s.Q.value=.4;const r=t.createOscillator();r.frequency.value=.09;const o=t.createGain();o.gain.value=.09,r.connect(o),o.connect(e.gain);const a=t.createBufferSource();a.buffer=this.noise,a.loop=!0;const l=t.createBiquadFilter();l.type="highpass",l.frequency.value=3200;const c=t.createGain();c.gain.value=.028,n.connect(s),s.connect(e),a.connect(l),l.connect(c),c.connect(this.sfxBus),n.start(),a.start(),r.start(),this.ambienceNodes=[n,a,r,s,l,c,e],this.ambienceGain=e}stopAmbience(){if(this.ambienceNodes){try{for(const t of this.ambienceNodes)if(t instanceof AudioBufferSourceNode||t instanceof OscillatorNode)try{t.stop()}catch{}}catch{}this.ambienceNodes=null,this.ambienceGain=null}}setTension(t){this.tensionTarget=Lt(t,0,1);const e=this.ctx;if(!(!e||!this.sfxBus)){if(!this.tensionOsc){const n=e.createOscillator();n.type="sawtooth",n.frequency.value=55;const s=e.createBiquadFilter();s.type="lowpass",s.frequency.value=170;const r=e.createGain();r.gain.value=0,n.connect(s),s.connect(r),r.connect(this.sfxBus),n.start(),this.tensionOsc=n,this.tensionGain=r}this.tensionGain&&this.tensionGain.gain.setTargetAtTime(.025+this.tensionTarget*.075,e.currentTime,.4)}}stopTension(){if(this.tensionOsc){try{this.tensionOsc.stop()}catch{}this.tensionOsc=null,this.tensionGain=null}}duckMusic(t=1,e=.5){this.musicDuck=Math.max(this.musicDuck,t*e)}applyMusicGain(){if(!this.musicBus||!this.ctx)return;const t=1-.6*Lt(this.musicDuck/.5,0,1);this.musicBus.gain.setTargetAtTime(this.volumes.music*t*.9,this.ctx.currentTime,.05)}startMusic(t){this.musicMode=t;const e=this.ctx;if(!(!e||!this.musicBus)){if(t==="off"){this.stopMusic();return}this.step=0,this.nextNote=e.currentTime+.1,this.musicTimer===null&&(this.musicTimer=window.setInterval(()=>this.scheduleMusic(),70))}}stopMusic(){this.musicMode="off",this.musicTimer!==null&&(window.clearInterval(this.musicTimer),this.musicTimer=null)}scheduleMusic(){const t=this.ctx;if(!t||t.state!=="running"||!this.musicBus)return;const e=this.musicMode==="match"?.125:.2;let n=0;for(;this.nextNote<t.currentTime+.22&&n++<8;)this.scheduleStep(this.nextNote,this.step,e),this.nextNote+=e,this.step=(this.step+1)%32}scheduleStep(t,e,n){const s=this.musicBus,r=this.musicMode==="match",a=(r?[38,38,41,38,36,38,43,41,38,38,41,45,43,41,38,36]:[38,0,0,0,41,0,0,0,36,0,0,0,43,0,0,0])[e%16];if(a>0){const l=this.ctx.createOscillator();l.type="sawtooth",l.frequency.value=qn(a);const c=this.ctx.createBiquadFilter();c.type="lowpass",c.frequency.setValueAtTime(r?420:260,t),c.frequency.exponentialRampToValueAtTime(120,t+n*.9);const h=this.ctx.createGain();this.envelope(h,t,.01,r?.3:.22,n*1.6),l.connect(c),c.connect(h),h.connect(s),l.start(t),l.stop(t+n*2)}if(e%8===0){const l=r?[50,57,63]:[50,57,62,65];for(const c of l){const h=this.ctx.createOscillator();h.type="triangle",h.frequency.value=qn(c),h.detune.value=(Math.random()-.5)*10;const d=this.ctx.createGain();this.envelope(d,t,n*1.4,.055,n*6),h.connect(d),d.connect(s),h.start(t),h.stop(t+n*8)}}r?(e%4===0&&this.tone(t,"sine",130,42,.16,.55,s,.002),e%8===4&&(this.burst(t,.1,"bandpass",1900,.9,.26,s),this.tone(t,"sine",190,120,.08,.2,s)),e%2===0&&this.burst(t,.025,"highpass",7200,.8,.07,s,1.1),e%16===12&&this.tone(t,"triangle",qn(74),qn(74),.18,.09,s,.01)):e%16===0&&this.tone(t,"sine",70,40,.5,.22,s,.01)}update(t){this.musicDuck>0&&(this.musicDuck=Math.max(0,this.musicDuck-t),this.applyMusicGain())}suspend(){this.ctx&&this.ctx.state==="running"&&this.ctx.suspend()}resume(){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume()}}const he={maxPoints:10,primaryPoints:2,pistolPoints:1,fragPoints:1,flashPoints:1,perkPoints:2,fastReloadMult:.7,quietHearingMult:.5,extraAmmoMult:1.5,regenDelaySec:3},Lr=[{id:"fastReload",name:"QUICK HANDS",desc:"Reload 30% faster."},{id:"quiet",name:"SILENT TREAD",desc:"Footsteps are half as loud to enemy bots."},{id:"extraAmmo",name:"BANDOLIER",desc:"Start with 50% more reserve ammunition."},{id:"regen",name:"STIM PREP",desc:"Health regen begins after 3s instead of 5s."}];Lr.map(i=>i.id);function al(i){return i==="fastReload"||i==="quiet"||i==="extraAmmo"||i==="regen"}function Fa(i){let t=0;return(i.primary==="ar"||i.primary==="smg")&&(t+=he.primaryPoints),i.pistol&&(t+=he.pistolPoints),i.frag&&(t+=he.fragPoints),i.flash&&(t+=he.flashPoints),t+=new Set(i.perks).size*he.perkPoints,t}function ll(i){const t=[];i.primary!=="ar"&&i.primary!=="smg"&&t.push("Choose a primary weapon."),Array.from(new Set(i.perks)).some(s=>!al(s))&&t.push("Unknown perk.");const n=Fa(i);return n>he.maxPoints&&t.push(`Over budget by ${n-he.maxPoints}.`),{ok:t.length===0,cost:n,errors:t}}function Hr(i){const t=new Set(i.perks.filter(al));return{reloadMult:t.has("fastReload")?he.fastReloadMult:1,hearingMult:t.has("quiet")?he.quietHearingMult:1,ammoMult:t.has("extraAmmo")?he.extraAmmoMult:1,regenDelay:t.has("regen")?he.regenDelaySec:ve.regenDelay,perkSet:t}}const Dr={primary:"ar",pistol:!0,frag:!0,flash:!0,perks:["fastReload","extraAmmo"]};function Yv(i){const t=i&&typeof i=="object"?i:{},n={primary:t.primary==="smg"?"smg":"ar",pistol:t.pistol!==!1,frag:t.frag!==!1,flash:t.flash!==!1,perks:Array.isArray(t.perks)?Array.from(new Set(t.perks.filter(al))).slice(0,4):[...Dr.perks]};return ll(n).ok?n:{...Dr,perks:[...Dr.perks]}}function Bc(i,t){return i===0?["smg","ar","smg"][t%3]:["ar","smg","ar","smg"][t%4]}const qv={forward:"Move forward",back:"Move back",left:"Strafe left",right:"Strafe right",jump:"Jump",sprint:"Sprint",crouch:"Crouch",reload:"Reload",swap:"Swap weapon",frag:"Throw frag",flash:"Throw flash",streak:"Activate scorestreak",scoreboard:"Scoreboard"},cl={forward:"KeyW",back:"KeyS",left:"KeyA",right:"KeyD",jump:"Space",sprint:"ShiftLeft",crouch:"KeyC",reload:"KeyR",swap:"KeyQ",frag:"KeyG",flash:"KeyF",streak:"KeyX",scoreboard:"Tab"},ka=["forward","back","left","right","jump","sprint","crouch","reload","swap","frag","flash","streak","scoreboard"];function $v(i){return i.startsWith("Key")?i.slice(3):i.startsWith("Digit")?i.slice(5):{Space:"SPACE",ShiftLeft:"L-SHIFT",ShiftRight:"R-SHIFT",ControlLeft:"L-CTRL",ControlRight:"R-CTRL",Tab:"TAB",Escape:"ESC",AltLeft:"L-ALT",CapsLock:"CAPS",ArrowUp:"UP",ArrowDown:"DOWN",ArrowLeft:"LEFT",ArrowRight:"RIGHT"}[i]??i.toUpperCase()}function Zv(){try{if(window.matchMedia("(pointer: coarse)").matches)return"low"}catch{}return"high"}function jh(){return{sensitivity:Is.default,fov:_i.default,master:.8,music:.45,sfx:.85,quality:Zv(),reduceShake:!1,reduceFlash:!1,invertY:!1,autoFire:!1,touchOpacity:.72,difficulty:"regular",showFps:!1}}const Jh="blackline.settings.v1",Qh="blackline.keybinds.v1",tu="blackline.loadout.v1",Kv="blackline.touch.v1";function hl(i){try{const t=localStorage.getItem(i);return t?JSON.parse(t):null}catch{return null}}function $r(i,t){try{localStorage.setItem(i,JSON.stringify(t))}catch{}}function jv(){const i=jh(),t=hl(Jh);if(!t||typeof t!="object")return i;const e=(n,s,r,o)=>typeof n=="number"&&Number.isFinite(n)?Math.min(r,Math.max(s,n)):o;return{sensitivity:e(t.sensitivity,Is.min,Is.max,i.sensitivity),fov:e(t.fov,_i.min,_i.max,i.fov),master:e(t.master,0,1,i.master),music:e(t.music,0,1,i.music),sfx:e(t.sfx,0,1,i.sfx),quality:t.quality==="low"||t.quality==="medium"||t.quality==="high"?t.quality:i.quality,reduceShake:typeof t.reduceShake=="boolean"?t.reduceShake:i.reduceShake,reduceFlash:typeof t.reduceFlash=="boolean"?t.reduceFlash:i.reduceFlash,invertY:typeof t.invertY=="boolean"?t.invertY:i.invertY,autoFire:typeof t.autoFire=="boolean"?t.autoFire:i.autoFire,touchOpacity:e(t.touchOpacity,.25,1,i.touchOpacity),difficulty:t.difficulty==="rookie"||t.difficulty==="regular"||t.difficulty==="veteran"?t.difficulty:i.difficulty,showFps:typeof t.showFps=="boolean"?t.showFps:i.showFps}}function Jv(i){$r(Jh,i)}function Qv(){const i=hl(Qh),t={...cl};if(i&&typeof i=="object")for(const e of ka){const n=i[e];typeof n=="string"&&n.length>0&&n.length<32&&(t[e]=n)}return t}function t_(i){$r(Qh,i)}function e_(){return Yv(hl(tu))}function n_(i){$r(tu,ll(i).ok?i:Dr)}const zc={stickX:0,stickY:0,fireX:0,fireY:0,scale:1};function i_(i){$r(Kv,i)}class s_{constructor(){C(this,"keys",new Set);C(this,"pressed",new Set);C(this,"mouseFireHeld",!1);C(this,"mouseAdsHeld",!1);C(this,"touch",{active:!1,moveX:0,moveZ:0,lookDX:0,lookDY:0,fireHeld:!1,adsHeld:!1});C(this,"touchMode",!1);C(this,"pointerLocked",!1);C(this,"dragMode",!1);C(this,"lookDX",0);C(this,"lookDY",0);C(this,"enabled",!1);C(this,"keybinds",{...cl});C(this,"onGesture",null);C(this,"onPointerUnlock",null);C(this,"canvas",null);C(this,"dragging",!1);C(this,"lastX",0);C(this,"lastY",0);C(this,"hadLock",!1);C(this,"bound",!1);C(this,"onContext",t=>{t.preventDefault()});C(this,"onBlur",()=>{this.keys.clear(),this.mouseFireHeld=!1,this.mouseAdsHeld=!1,this.dragging=!1,this.touch.fireHeld=!1,this.touch.adsHeld=!1,this.touch.moveX=0,this.touch.moveZ=0});C(this,"onKeyDown",t=>{this.onGesture?.();const e=t.target;if(!!e&&(e.tagName==="INPUT"||e.tagName==="TEXTAREA"||e.tagName==="SELECT"))return;if(["Tab","Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(t.code)&&this.enabled&&t.preventDefault(),t.code==="Escape"){this.pressed.add("pause");return}if(this.keys.add(t.code),t.repeat)return;const s=this.actionForCode(t.code);s&&this.pressed.add(s)});C(this,"onKeyUp",t=>{this.keys.delete(t.code)});C(this,"onMouseDown",t=>{this.onGesture?.(),!t.target?.closest?.(".screen.active, .touch-ui, .ui-block")&&(t.button===0?(this.mouseFireHeld=!0,!this.pointerLocked&&!this.touchMode&&(!this.dragMode&&this.enabled&&this.requestPointerLock(),this.pointerLocked||(this.dragging=!0,this.lastX=t.clientX,this.lastY=t.clientY))):t.button===2&&(this.mouseAdsHeld=!0))});C(this,"onMouseUp",t=>{t.button===0?(this.mouseFireHeld=!1,this.dragging=!1):t.button===2&&(this.mouseAdsHeld=!1)});C(this,"onMouseMove",t=>{this.touchMode||(this.pointerLocked?(this.lookDX+=t.movementX||0,this.lookDY+=t.movementY||0):this.dragging&&(this.lookDX+=t.clientX-this.lastX,this.lookDY+=t.clientY-this.lastY,this.lastX=t.clientX,this.lastY=t.clientY))});C(this,"onLockChange",()=>{const t=this.canvas!==null&&document.pointerLockElement===this.canvas,e=this.pointerLocked;this.pointerLocked=t,t&&(this.hadLock=!0),e&&!t&&(this.mouseFireHeld=!1,this.mouseAdsHeld=!1,this.onPointerUnlock?.())});C(this,"onLockError",()=>{this.dragMode=!0,this.pointerLocked=!1})}attach(t){this.canvas=t,!this.bound&&(this.bound=!0,window.addEventListener("keydown",this.onKeyDown,{passive:!1}),window.addEventListener("keyup",this.onKeyUp),window.addEventListener("blur",this.onBlur),t.addEventListener("mousedown",this.onMouseDown),window.addEventListener("mouseup",this.onMouseUp),window.addEventListener("mousemove",this.onMouseMove),t.addEventListener("contextmenu",this.onContext),document.addEventListener("pointerlockchange",this.onLockChange),document.addEventListener("pointerlockerror",this.onLockError))}detach(){this.bound&&(this.bound=!1,window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keyup",this.onKeyUp),window.removeEventListener("blur",this.onBlur),this.canvas?.removeEventListener("mousedown",this.onMouseDown),window.removeEventListener("mouseup",this.onMouseUp),window.removeEventListener("mousemove",this.onMouseMove),this.canvas?.removeEventListener("contextmenu",this.onContext),document.removeEventListener("pointerlockchange",this.onLockChange),document.removeEventListener("pointerlockerror",this.onLockError))}actionForCode(t){const e=this.keybinds;return t===e.jump?"jump":t===e.crouch?"crouch":t===e.reload?"reload":t===e.swap?"swap":t===e.frag?"frag":t===e.flash?"flash":t===e.streak?"streak":t===e.scoreboard?"scoreboard":t==="Escape"||t==="KeyP"?"pause":t==="Digit1"||t==="Digit2"?"swap":null}requestPointerLock(){const t=this.canvas;if(!(!t||this.touchMode)&&document.pointerLockElement!==t)try{const e=t.requestPointerLock();e&&typeof e.catch=="function"&&e.catch(()=>{this.dragMode=!0})}catch{this.dragMode=!0}}exitPointerLock(){if(document.pointerLockElement)try{document.exitPointerLock()}catch{}this.pointerLocked=!1}consumeLook(){const t=this.lookDX+this.touch.lookDX,e=this.lookDY+this.touch.lookDY;return this.lookDX=0,this.lookDY=0,this.touch.lookDX=0,this.touch.lookDY=0,{dx:t,dy:e}}press(t){this.pressed.add(t)}consumePressed(){const t=new Set(this.pressed);return this.pressed.clear(),t}clear(){this.keys.clear(),this.pressed.clear(),this.mouseFireHeld=!1,this.mouseAdsHeld=!1,this.dragging=!1,this.lookDX=0,this.lookDY=0,this.touch.moveX=0,this.touch.moveZ=0,this.touch.lookDX=0,this.touch.lookDY=0,this.touch.fireHeld=!1,this.touch.adsHeld=!1}get fireHeld(){return this.mouseFireHeld||this.touch.fireHeld}get adsHeld(){return this.mouseAdsHeld||this.touch.adsHeld}}function r_(i=9077864){return{metal:new ue({color:3818057,roughness:.42,metalness:.72}),dark:new ue({color:1909287,roughness:.55,metalness:.55}),poly:new ue({color:3817799,roughness:.82,metalness:.15}),accent:new ue({color:i,roughness:.7,metalness:.25}),lens:new ue({color:1708552,emissive:16751164,emissiveIntensity:1.1,roughness:.3})}}function Ct(i,t,e,n,s,r,o=0,a=0,l=0){const c=new ut(t,e);return c.position.set(n,s,r),c.rotation.set(o,a,l),i.add(c),c}function eu(i,t){const e=r_(t),n=new Ae;n.name=`weapon_${i}`;const s=(h,d,u)=>new ee(h,d,u),r=(h,d,u=8)=>new Ln(h,h,d,u),o=new Ae,a=new _e;let l=null;const c={x:0,y:.075,z:.03};if(i==="ar"){Ct(n,s(.052,.072,.32),e.metal,0,.005,-.03),Ct(n,s(.03,.012,.36),e.dark,0,.047,-.07);for(let h=0;h<7;h++)Ct(n,s(.034,.006,.014),e.dark,0,.055,-.22+h*.05);Ct(n,s(.046,.052,.25),e.poly,0,0,-.33);for(let h=0;h<4;h++)Ct(n,s(.05,.014,.02),e.dark,0,-.012,-.26-h*.05);Ct(n,r(.0105,.13),e.dark,0,.004,-.515,Math.PI/2),Ct(n,s(.03,.03,.065),e.metal,0,.004,-.6),Ct(n,s(.044,.07,.035),e.dark,0,.004,-.6),Ct(n,s(.04,.05,.2),e.poly,0,-.004,.2),Ct(n,s(.046,.105,.03),e.poly,0,-.02,.305),Ct(n,s(.036,.075,.06),e.accent,0,-.038,.11),Ct(n,s(.034,.105,.05),e.poly,0,-.08,.055,.28),Ct(n,s(.012,.008,.07),e.dark,0,-.055,-.01),Ct(n,s(.008,.03,.008),e.dark,0,-.04,.02),Ct(o,s(.03,.13,.058),e.dark,0,-.065,0,.14),Ct(o,s(.032,.02,.06),e.accent,0,-.128,.012,.14),o.position.set(0,-.03,-.095),n.add(o),Ct(n,s(.03,.03,.022),e.dark,0,.066,.085),Ct(n,s(.012,.022,.012),e.dark,0,.078,.032),Ct(n,s(.006,.05,.008),e.dark,-.014,.07,.032),Ct(n,s(.006,.05,.008),e.dark,.014,.07,.032),Ct(n,s(.006,.04,.008),e.dark,0,.07,-.445),Ct(n,s(.026,.02,.02),e.dark,0,.056,-.445),Ct(n,s(.02,.012,.03),e.lens,.032,.03,-.12,0,0,0),a.position.set(0,.004,-.64),c.y=.078,c.z=.032}else if(i==="smg"){Ct(n,s(.054,.078,.25),e.metal,0,.004,-.02),Ct(n,s(.03,.012,.2),e.dark,0,.047,-.05),Ct(n,s(.05,.06,.13),e.poly,0,-.002,-.21);for(let h=0;h<4;h++)Ct(n,s(.054,.016,.016),e.dark,0,-.005,-.17-h*.028);Ct(n,r(.011,.11),e.dark,0,.004,-.33,Math.PI/2),Ct(n,s(.028,.028,.05),e.metal,0,.004,-.4),Ct(n,s(.012,.012,.24),e.dark,.03,0,.12),Ct(n,s(.012,.012,.24),e.dark,-.03,0,.12),Ct(n,s(.075,.07,.016),e.poly,0,-.01,.245),Ct(n,s(.034,.1,.048),e.poly,0,-.075,.05,.24),Ct(n,s(.012,.008,.065),e.dark,0,-.052,-.005),Ct(o,s(.028,.19,.042),e.dark,0,-.1,0),Ct(o,s(.03,.02,.046),e.accent,0,-.195,0),o.position.set(0,-.028,-.085),n.add(o),Ct(n,s(.034,.024,.06),e.dark,0,.062,.02),Ct(n,s(.006,.03,.008),e.dark,-.017,.08,-.005),Ct(n,s(.006,.03,.008),e.dark,.017,.08,-.005),Ct(n,s(.006,.03,.008),e.dark,-.017,.08,.045),Ct(n,s(.006,.03,.008),e.dark,.017,.08,.045),Ct(n,s(.03,.005,.006),e.dark,0,.096,-.005),Ct(n,s(.03,.005,.006),e.dark,0,.096,.045),Ct(n,s(.004,.004,.004),e.lens,0,.08,.02),Ct(n,s(.006,.035,.008),e.dark,0,.065,-.25),a.position.set(0,.004,-.43),c.y=.08,c.z=.02}else{Ct(n,s(.03,.036,.2),e.metal,0,.03,-.03),Ct(n,s(.028,.026,.16),e.dark,0,-.002,-.02),Ct(n,r(.009,.035),e.dark,0,.03,-.14,Math.PI/2),Ct(n,s(.03,.1,.048),e.poly,0,-.065,.045,.22),Ct(n,s(.032,.016,.052),e.accent,0,-.112,.06,.22),Ct(n,s(.01,.008,.06),e.dark,0,-.04,-.01),Ct(n,s(.028,.008,.012),e.dark,0,.052,.06),Ct(n,s(.005,.016,.008),e.dark,-.011,.055,.06),Ct(n,s(.005,.016,.008),e.dark,.011,.055,.06),Ct(n,s(.005,.014,.008),e.dark,0,.055,-.12),Ct(n,s(.005,.005,.004),e.lens,0,.058,.058);for(let h=0;h<5;h++)Ct(n,s(.032,.014,.006),e.dark,0,.035,.03-h*.014);o.position.set(0,-.03,.045),l=new Ae,n.add(l),a.position.set(0,.03,-.17),c.y=.058,c.z=.06}return n.add(a),{group:n,muzzle:a,sight:c,mag:i==="pistol"?null:o,slide:l}}const Bo=new I(.14,.38,-.17),o_=new I(.07,.56,-.13);class Hc{constructor(t,e,n,s,r){C(this,"group",new Ae);C(this,"torso",new Ae);C(this,"legL",new Ae);C(this,"legR",new Ae);C(this,"gunPivot",new Ae);C(this,"head",new Ae);C(this,"label",null);C(this,"phase",0);C(this,"deathT",0);C(this,"wasAlive",!0);C(this,"kick",0);C(this,"team");C(this,"reloadT",0);C(this,"parts",[]);C(this,"reloadParts");C(this,"crouchT",0);C(this,"tmpA",new I);this.team=e;const o=e===0?2568763:3813160,a=e===0?1910317:2760988,l=e===0?7317437:13787706,c=new ue({color:o,roughness:.86,metalness:.08}),h=new ue({color:a,roughness:.62,metalness:.3}),d=new ue({color:l,roughness:.65,metalness:.2}),u=new ue({color:790290,emissive:e===0?8376554:16747068,emissiveIntensity:e===0?1.1:1.8,roughness:.3}),f=new ue({color:1382427,roughness:.8,metalness:.15}),m=(z,k,Y)=>new ee(z,k,Y);this.group.rotation.order="YXZ";for(const[z,k]of[[this.legL,-1],[this.legR,1]]){z.position.set(k*.115,.94,0);const Y=new ut(m(.155,.9,.175),c);Y.position.set(0,-.45,0),z.add(Y);const G=new ut(m(.13,.3,.15),h);G.position.set(0,-.28,-.02),z.add(G);const it=new ut(m(.155,.11,.27),f);it.position.set(0,-.885,-.045),z.add(it);const at=new ut(m(.14,.12,.06),h);at.position.set(0,-.48,-.1),z.add(at),this.group.add(z)}this.torso.position.set(0,.94,0);const v=new ut(m(.4,.52,.23),c);v.position.set(0,.28,0),this.torso.add(v);const g=new ut(m(.45,.3,.29),h);g.position.set(0,.35,0),this.torso.add(g);const p=new ut(m(.43,.08,.27),f);p.position.set(0,.06,0),this.torso.add(p);const M=new ut(m(.1,.26,.3),d);M.position.set(0,.36,-.005),this.torso.add(M);const x=e===1?.22:.17,y=e===1?.17:.13;for(const z of[-1,1]){const k=new ut(m(x,y,.24),h);if(k.position.set(z*.3,.5,0),this.torso.add(k),e===1){const Y=new ut(m(.1,.05,.2),d);Y.position.set(z*.35,.585,0),this.torso.add(Y)}}const P=new ut(m(.28,.32,.12),h);P.position.set(0,.34,.18),this.torso.add(P);const T=new ut(m(.05,.03,.02),u);T.position.set(.08,.46,.245),this.torso.add(T),this.head.position.set(0,.68,0);const E=new ut(new Ln(.06,.07,.1,8),c);if(E.position.set(0,-.06,0),this.head.add(E),e===0){const z=new ut(new Bs(.135,12,10),h);z.scale.set(.95,1.05,1.08),z.position.set(0,.05,0),this.head.add(z);const k=new ut(m(.3,.2,.12),c);k.position.set(0,0,.1),this.head.add(k);const Y=new ut(m(.17,.1,.08),f);Y.position.set(0,0,-.085),this.head.add(Y);const G=new ut(m(.19,.04,.05),u);G.position.set(0,.035,-.115),this.head.add(G)}else{const z=new ut(m(.25,.24,.27),h);z.position.set(0,.06,0),this.head.add(z);const k=new ut(m(.06,.07,.3),d);k.position.set(0,.19,0),this.head.add(k);const Y=new ut(m(.2,.12,.08),f);Y.position.set(0,-.03,-.12),this.head.add(Y);const G=new ut(m(.21,.055,.05),u);G.position.set(0,.05,-.13),this.head.add(G)}this.torso.add(this.head),this.gunPivot.position.copy(Bo),this.torso.add(this.gunPivot);const A=eu(n,l);A.group.position.set(0,-.02,-.1),this.gunPivot.add(A.group);const S=c,_=f,L=new ut(m(.09,.09,.36),S);L.position.set(.06,-.09,.18),L.rotation.x=-.5,this.gunPivot.add(L);const U=new ut(m(.08,.095,.1),_);U.position.set(0,-.075,.02),this.gunPivot.add(U);const F=new ut(m(.085,.085,.42),S);F.position.set(-.12,-.07,-.26),F.rotation.set(.28,.55,0),this.gunPivot.add(F);const V=new ut(m(.08,.075,.11),_);if(V.position.set(-.01,-.05,-.42),this.gunPivot.add(V),this.reloadParts={mag:A.mag,lArm:F,lHand:V},this.group.add(this.torso),r){const z=Nv(s,e===0?"#9fd4e8":"#f08a5e"),k=new Ja({map:z,transparent:!0,depthWrite:!1,opacity:.95});this.label=new Lh(k),this.label.position.set(0,2.06,0),this.label.scale.set(1.15,.29,1),this.label.renderOrder=5,this.group.add(this.label)}this.group.traverse(z=>{const k=z;k.isMesh&&(k.castShadow=!0,k.receiveShadow=!1)}),this.parts.push(this.group),t.add(this.group)}update(t,e){const n=this.group;if(n.position.set(t.x,t.y,t.z),n.rotation.y=t.yaw,!t.alive){this.wasAlive&&(this.wasAlive=!1,this.deathT=0),this.deathT+=e;const f=Lt(this.deathT/.42,0,1),m=f*f;n.rotation.x=-1.5*m,n.position.y=t.y+.12*m,this.deathT>2.2&&(n.position.y-=(this.deathT-2.2)*.9),this.label&&(this.label.visible=!1),this.gunPivot.rotation.set(.5*m,0,.4*m),this.gunPivot.position.copy(Bo).add(new I(.05,-.1,.02).multiplyScalar(m));return}this.wasAlive||(this.wasAlive=!0,this.deathT=0),n.rotation.x=0,this.label&&(this.label.visible=!0);const s=t.crouch?1:0;this.crouchT+=(s-this.crouchT)*Math.min(1,e*12);const r=this.crouchT;this.torso.position.y=.94-r*.36,this.legL.rotation.x=r*1.15,this.legR.rotation.x=-r*.35,this.legL.position.y=.94-r*.14,this.legR.position.y=.94-r*.14;const o=Lt(t.speed/4.6,0,1.7);if(t.airborne)this.phase=Math.min(this.phase,.2),this.legL.rotation.x=.45*(1-r),this.legR.rotation.x=-.3*(1-r);else{this.phase+=t.speed*e*2.35;const f=Math.sin(this.phase)*.62*Math.min(1,o);this.legL.rotation.x=f*(1-r)+r*1.15,this.legR.rotation.x=-f*(1-r)-r*.35}this.torso.rotation.x=t.sprinting?.13:.02*o,this.torso.position.y+=Math.abs(Math.sin(this.phase))*.025*Math.min(1,o),this.kick=Math.max(0,this.kick-e*9),t.fireKick>this.kick&&(this.kick=t.fireKick);const a=t.adsT,l=this.tmpA.copy(Bo).lerp(o_,a);t.sprinting&&l.set(.17,.26,-.12),this.gunPivot.position.lerp(l,Math.min(1,e*16));let c=t.pitch*.85,h=0,d=0;t.sprinting&&(c+=.35,d=.55,h=.25),this.reloadT=t.reloading?Math.min(1,this.reloadT+e*1.6):Math.max(0,this.reloadT-e*5);const u=this.reloadT;if(u>0){const f=Math.sin(Math.min(1,u)*Math.PI);c+=.32*f,h+=.5*f,l.y-=.07*f,this.reloadParts.mag&&(this.reloadParts.mag.position.y=-.03-Math.sin(Lt(u*1.4-.2,0,1)*Math.PI)*.16),this.reloadParts.lArm.position.y=-.07-.12*f}else this.reloadParts.mag&&(this.reloadParts.mag.position.y=-.03,this.reloadParts.lArm.position.y=-.07);c-=this.kick*.09,this.gunPivot.rotation.set(c,d,h)}dispose(t){if(t.remove(this.group),this.group.traverse(e=>{const n=e;if(n.geometry&&n.geometry.dispose(),n.material){const s=Array.isArray(n.material)?n.material:[n.material];for(const r of s)r.dispose()}}),this.label){const e=this.label.material;e.map?.dispose(),e.dispose()}}}class a_{constructor(t){C(this,"root",new Ae);C(this,"holders",new Map);C(this,"current","ar");C(this,"swayX",0);C(this,"swayY",0);C(this,"bobT",0);C(this,"kickBack",0);C(this,"kickRot",0);C(this,"kickSide",0);C(this,"sprintT",0);C(this,"tmp",new I);C(this,"muzzleWorldPos",new I);this.camera=t,this.root.name="viewmodel",t.add(this.root),this.root.add(new Or(12899040,.3,2.2,2).translateY(.15))}buildHolder(t,e){const n=new Ae,s=eu(t,e);n.add(s.group);const r=new ue({color:2239027,roughness:.92,metalness:.04}),o=new ue({color:1382685,roughness:.8,metalness:.1}),a=new ue({color:3032403,roughness:.78,metalness:.15}),l=(P,T,E)=>new ee(P,T,E),c=t==="pistol"?.045:.055,h=t==="ar"?-.33:t==="smg"?-.21:.02,d=t==="pistol"?-.02:0,u=t==="pistol"?-.125:-.115,f=new ut(l(.066,.066,.2),r);f.position.set(.128,-.162,.07),f.rotation.set(-.55,.16,.3),n.add(f);const m=new ut(l(.072,.072,.04),a);m.position.set(.074,-.11,.03),m.rotation.set(-.55,.16,.3),n.add(m);const v=new ut(l(.068,.08,.09),o);v.position.set(.004,-.06,c+.006),v.rotation.x=.2,n.add(v);const g=new ut(l(.055,.055,.26),r);g.position.set(-.058,u,h+.2),g.rotation.set(.52,.4,-.3),n.add(g);const p=new ut(l(.061,.061,.035),a);p.position.set(-.031,u+.027,h+.095),p.rotation.set(.52,.4,-.3),n.add(p);const M=new ut(l(.066,.06,.086),o);M.position.set(t==="pistol"?-.016:-.002,d-.05,h),M.rotation.set(.4,.28,-.34),n.add(M),n.traverse(P=>{P.isMesh&&(P.frustumCulled=!1)});const x=t==="pistol"?new I(.165,-.185,-.4):new I(.185,-.2,-.45),y=new I(-s.sight.x,-s.sight.y,-.21-s.sight.z);return{group:n,weapon:s,lArm:g,lHand:M,rArm:f,rHand:v,hip:x,ads:y,sightZ:s.sight.z,supportY:d}}setWeapon(t,e=7317437){this.current=t;let n=this.holders.get(t);n||(n=this.buildHolder(t,e),this.holders.set(t,n),this.root.add(n.group));for(const[s,r]of this.holders)r.group.visible=s===t}get weaponId(){return this.current}fire(t,e,n){this.kickBack=Math.min(.09,this.kickBack+t),this.kickRot=Math.min(.16,this.kickRot+e),this.kickSide=Lt(this.kickSide+n,-.06,.06)}getMuzzleWorld(){const t=this.holders.get(this.current);return t?(this.root.updateWorldMatrix(!0,!0),t.weapon.muzzle.getWorldPosition(this.muzzleWorldPos),this.muzzleWorldPos):this.muzzleWorldPos.set(0,0,0)}reset(){this.swayX=0,this.swayY=0,this.bobT=0,this.kickBack=0,this.kickRot=0,this.kickSide=0,this.sprintT=0}update(t,e){const n=this.holders.get(this.current);if(!n||(this.root.visible=e.visible&&e.alive,!e.visible||!e.alive))return;const s=Lt(-e.lookDX*1.6,-.035,.035),r=Lt(e.lookDY*1.6,-.03,.03);this.swayX=Ne(this.swayX,0,14,t)+s*.5,this.swayY=Ne(this.swayY,0,14,t)+r*.5,this.sprintT=Ne(this.sprintT,e.sprinting?1:0,11,t),this.kickBack=Ne(this.kickBack,0,15,t),this.kickRot=Ne(this.kickRot,0,13,t),this.kickSide=Ne(this.kickSide,0,13,t);const o=hv(0,1,e.adsT),a=this.tmp.copy(n.hip).lerp(n.ads,o);if(this.sprintT>.001){const p=this.sprintT*(1-o*.7);a.x+=.05*p,a.y-=.1*p,a.z+=.04*p}const l=Lt(e.speed/5.6,0,1.25);e.grounded&&(this.bobT+=t*(5.2+l*4.2)*Math.min(1,l*3));const c=l*(e.grounded?1:.25)*(1-o*.82);a.x+=Math.sin(this.bobT)*.0125*c,a.y+=-Math.abs(Math.cos(this.bobT))*.0125*c+Math.sin(this.bobT*.5)*.004*c,a.y+=Math.sin(performance.now()*.0011)*.0022*(1-o*.6),a.y-=e.landDip*.09+e.switchT*.22,a.z+=this.kickBack,a.x+=this.swayX*(1-o*.75);let h=.015+this.swayY*(1-o*.7)+this.kickRot+e.switchT*.7,d=.045*(1-o)+this.swayX*.6+this.sprintT*.55*(1-o),u=.02*(1-o)+this.kickSide+this.sprintT*.2*(1-o);h+=this.sprintT*.26*(1-o);const f=n.weapon.mag;let m=0,v=0;if(e.reloading&&e.reloadFrac>=0){const p=Lt(e.reloadFrac,0,1),M=Math.sin(Math.min(1,p*1.15)*Math.PI);if(h+=.3*M,u+=.62*M,d+=.22*M,a.y-=.075*M,a.x-=.03*M,m=Math.sin(Lt((p-.16)/.5,0,1)*Math.PI),v=Math.sin(Lt((p-.12)/.58,0,1)*Math.PI),p>.72){const x=Math.sin(Lt((p-.72)/.2,0,1)*Math.PI);u-=.12*x,h+=.08*x,a.z+=.03*x}}f&&(f.position.y=(this.current==="ar"?-.03:-.028)-m*.2);const g=this.current==="pistol"?-.125:-.115;n.lArm.position.y=g-v*.22,n.lHand.position.y=-.05+n.supportY-v*.24,n.lArm.position.z=(this.current==="ar"?-.13:this.current==="smg"?-.01:.22)-v*.08,n.lHand.position.z=(this.current==="ar"?-.33:this.current==="smg"?-.21:.02)-v*.1,n.group.position.copy(a),n.group.rotation.set(h,d,u,"YXZ"),n.group.visible=e.visible&&e.alive}dispose(){this.camera.remove(this.root);for(const t of this.holders.values())t.group.traverse(e=>{const n=e;if(n.geometry&&n.geometry.dispose(),n.material){const s=Array.isArray(n.material)?n.material:[n.material];for(const r of s)r.dispose()}});this.holders.clear()}}function nu(i,t,e,n,s,r,o,a){let l=0,c=a,h=-1,d=0;if(Math.abs(n)<1e-9){if(i<o.minX||i>o.maxX)return null}else{const u=1/n;let f=(o.minX-i)*u,m=(o.maxX-i)*u,v=-1;if(f>m){const g=f;f=m,m=g,v=1}if(f>l&&(l=f,h=0,d=v),m<c&&(c=m),l>c)return null}if(Math.abs(s)<1e-9){if(t<o.minY||t>o.maxY)return null}else{const u=1/s;let f=(o.minY-t)*u,m=(o.maxY-t)*u,v=-1;if(f>m){const g=f;f=m,m=g,v=1}if(f>l&&(l=f,h=1,d=v),m<c&&(c=m),l>c)return null}if(Math.abs(r)<1e-9){if(e<o.minZ||e>o.maxZ)return null}else{const u=1/r;let f=(o.minZ-e)*u,m=(o.maxZ-e)*u,v=-1;if(f>m){const g=f;f=m,m=g,v=1}if(f>l&&(l=f,h=2,d=v),m<c&&(c=m),l>c)return null}return l>a?null:{t:l,nx:h===0?d:0,ny:h===1?d:0,nz:h===2?d:0,index:-1}}function l_(i,t,e,n,s,r,o,a){let l=null,c=a;for(let h=0;h<o.length;h++){const d=nu(i,t,e,n,s,r,o[h],c);d&&d.t<=c&&(l===null||d.t<c||l.index===-1)&&(l={t:d.t,nx:d.nx,ny:d.ny,nz:d.nz,index:h},c=d.t)}return l}function Oa(i,t,e,n,s,r,o,a,l,c,h){const d=i-o,u=t-a,f=e-l,m=d*n+u*s+f*r,v=d*d+u*u+f*f-c*c;if(v>0&&m>0)return-1;const g=m*m-v;if(g<0)return-1;let p=-m-Math.sqrt(g);return p<0&&(p=0),p<=h?p:-1}function c_(i,t,e,n,s,r,o,a,l,c,h,d,u,f){let m=-1;const v=Oa(i,t,e,n,s,r,o,a,l,u,f),g=Oa(i,t,e,n,s,r,c,h,d,u,f);v>=0&&(m=v),g>=0&&(m<0||g<m)&&(m=g);let p=c-o,M=h-a,x=d-l;const y=Math.sqrt(p*p+M*M+x*x);if(y>1e-6){p/=y,M/=y,x/=y;const P=n*p+s*M+r*x,T=n-p*P,E=s-M*P,A=r-x*P,S=i-o,_=t-a,L=e-l,U=S*p+_*M+L*x,F=S-p*U,V=_-M*U,z=L-x*U,k=T*T+E*E+A*A,Y=2*(F*T+V*E+z*A),G=F*F+V*V+z*z-u*u;if(k>1e-9){const it=Y*Y-4*k*G;if(it>=0){const at=Math.sqrt(it),pt=(-Y-at)/(2*k),Nt=(-Y+at)/(2*k);for(const Yt of[pt,Nt]){if(Yt<0||Yt>f)continue;const $=U+Yt*P;$>=0&&$<=y&&(m<0||Yt<m)&&(m=Yt)}}}}return m}const h_=(i,t,e,n)=>({kind:"none",t:i,x:t,y:e,z:n,nx:0,ny:1,nz:0,targetId:-1,head:!1});function u_(i,t,e,n,s,r,o,a,l,c,h){const d=l_(i,t,e,n,s,r,a,o);let u=d?{kind:"world",t:d.t,x:i+n*d.t,y:t+s*d.t,z:e+r*d.t,nx:d.nx,ny:d.ny,nz:d.nz,targetId:-1,head:!1}:h_(o,i+n*o,t+s*o,e+r*o),f=d?d.t:o;for(const m of l){if(!m.alive||m.id===h||m.team===c)continue;const v=Oa(i,t,e,n,s,r,m.x,m.y+m.headY,m.z,m.headR,f),g=c_(i,t,e,n,s,r,m.x,m.y+.32,m.z,m.x,m.y+m.bodyTop,m.z,m.bodyR,f);let p=-1,M=!1;v>=0&&g>=0?v<=g+.02?(p=v,M=!0):p=g:v>=0?(p=v,M=!0):g>=0&&(p=g),!(p<0)&&p<f&&(f=p,u={kind:"actor",t:p,x:i+n*p,y:t+s*p,z:e+r*p,nx:-n,ny:-s,nz:-r,targetId:m.id,head:M})}return u}function Sr(i,t,e,n,s,r,o,a=0){let l=n-i,c=s-t,h=r-e;const d=Math.sqrt(l*l+c*c+h*h);if(d<1e-6)return!0;l/=d,c/=d,h/=d;for(const u of o){const f=a===0?u:{minX:u.minX-a,maxX:u.maxX+a,minY:u.minY-a,maxY:u.maxY+a,minZ:u.minZ-a,maxZ:u.maxZ+a},m=nu(i,t,e,l,c,h,f,d);if(m&&m.t<d-.02)return!1}return!0}class d_{constructor(t={}){C(this,"killsToWin");C(this,"durationSec");C(this,"opts");C(this,"phase","deploy");C(this,"countdown");C(this,"timeLeft");C(this,"elapsed",0);C(this,"scores",[0,0]);C(this,"winner",null);C(this,"combatants",[]);C(this,"recentKills",[]);this.opts={killsToWin:t.killsToWin??Ye.killsToWin,durationSec:t.durationSec??Ye.durationSec,deploySec:t.deploySec??Ye.deploySec},this.killsToWin=this.opts.killsToWin,this.durationSec=this.opts.durationSec,this.countdown=this.opts.deploySec,this.timeLeft=this.opts.durationSec}addCombatant(t){const e={...t,kills:0,deaths:0,assists:0,score:0};return this.combatants.push(e),e}byId(t){return this.combatants.find(e=>e.id===t)}tick(t){const e={started:!1,ended:null};return this.phase==="deploy"?(this.countdown-=t,this.countdown<=0&&(this.countdown=0,this.phase="playing",e.started=!0),e):(this.phase==="playing"&&(this.elapsed+=t,this.timeLeft-=t,this.timeLeft<=0&&(this.timeLeft=0,this.finish(this.scores[0]===this.scores[1]?null:this.scores[0]>this.scores[1]?0:1),e.ended=this.winner)),e)}finish(t){this.phase="ended",this.winner=t}recordKill(t,e,n,s){const r=this.byId(e);if(!r||this.phase==="ended")return null;r.deaths++;const o=t===null?void 0:this.byId(t);let a=null;return o&&o.team!==r.team&&(o.kills++,o.score+=100+(n?25:0),a=o.team,this.scores[o.team]++,this.recentKills.push({killerId:o.id,killerName:o.name,victimId:r.id,victimName:r.name,killerTeam:a,victimTeam:r.team,headshot:n,weapon:s,time:this.elapsed}),this.recentKills.length>6&&this.recentKills.shift(),this.scores[o.team]>=this.killsToWin)?(this.finish(o.team),o.team):null}recordAssist(t){const e=this.byId(t);e&&(e.assists++,e.score+=50)}board(t){return this.combatants.filter(e=>e.team===t).slice().sort((e,n)=>n.score-e.score||n.kills-e.kills)}}function iu(i){return i.crouchT>.5?1.24:1.62}function Ms(i){return i.y+1.62-i.crouchT*.5}function Gc(i,t,e,n,s){const r=rv[e],a=vv[t].map(l=>({x:t==="overwatch"?l.x:l.x+s.range(-.8,.8),z:t==="overwatch"?l.z:l.z+s.range(-.8,.8),layer:l.layer}));return{role:t,slot:n,tuning:r,waypoints:a,wpIndex:n%a.length,state:"patrol",path:null,pathIdx:0,goal:null,needsPath:!0,nextRepathAt:0,nextPerceiveAt:s.range(0,.08),targetId:null,lastSeen:null,heard:null,reactionUntil:0,burstLeft:0,nextBurstAt:0,nextJitterAt:0,errYaw:0,errPitch:0,aimHead:!1,strafeDir:s.chance(.5)?1:-1,strafeIn:0,nextStrafeAt:0,trackTime:0,blindUntil:0,coverGoal:null,coverUntil:0,holdUntil:0,nextGrenadeAt:0,lastLayer:i.y>2.4?1:0,stuckTimer:0,stuckCount:0,lastCheckX:i.x,lastCheckZ:i.z,wantX:0,wantZ:0,wantSpeed:0,wantSprint:!1}}function Vc(i,t){return i>11.7&&i<16.3&&(t>13.7&&t<20.3||t>-20.3&&t<-13.7)}function f_(i,t,e){const n=i.bot;if(!n)return;const s=n.tuning,r=t.now,o=t.rng;if(n.wantX=0,n.wantZ=0,n.wantSpeed=0,n.wantSprint=!1,!i.alive){n.path=null,n.pathIdx=0,n.goal=null,n.targetId=null,n.lastSeen=null,n.heard=null,n.needsPath=!1,n.state="patrol",n.blindUntil=0,n.coverGoal=null,n.stuckCount=0,n.stuckTimer=0;return}const a=Ms(i),l=i.y>2.4?1:0;n.lastLayer!==l&&(n.lastLayer=l,Vc(i.x,i.z)||(n.path=null,n.needsPath=!0,n.nextRepathAt=0));const c=n.waypoints[n.wpIndex],h=n.role==="overwatch"&&c.layer===1&&l===0,d=h?9:n.role==="overwatch"?24:27;if(r>=n.nextPerceiveAt){n.nextPerceiveAt=r+s.perceptionInterval*An;let x=null,y=1/0;for(const P of t.actors){if(!P.alive||P.team===i.team)continue;const T=P.x-i.x,E=P.z-i.z,A=Math.hypot(T,E);if(A>d)continue;const S=Math.atan2(-T,-E),_=Math.abs(Gi(i.yaw,S)),L=r-P.lastFiredAt<.8&&_<2.3&&A<38;if(!(_<1.2||A<4.5||L)||!t.canSee(i.x,a+.12,i.z,P.x,P.y+(P.crouchT>.5?1:1.28),P.z))continue;let U=A+_*5;P.id===n.targetId&&(U-=9),U<y&&(y=U,x=P)}if(x)x.id!==n.targetId&&(n.targetId=x.id,n.reactionUntil=r+s.reaction*o.range(.85,1.2),n.burstLeft=0,n.nextBurstAt=r+o.range(.02,.1),n.trackTime=0,n.nextJitterAt=0,n.nextStrafeAt=r+o.range(.15,.5)),n.lastSeen={x:x.x,z:x.z,t:r};else if(n.targetId!==null){const P=t.actors.find(T=>T.id===n.targetId);(!P||!P.alive||!n.lastSeen||r-n.lastSeen.t>.95)&&(n.targetId=null,n.trackTime=0)}if(!x&&r-i.lastAttackerAt<1){const P=t.actors.find(T=>T.id===i.lastAttackerId);P&&P.alive&&(n.heard={x:P.x+o.range(-1,1),z:P.z+o.range(-1,1),t:r})}}const u=n.targetId!==null?t.actors.find(x=>x.id===n.targetId&&x.alive)??null:null,f=n.blindUntil>r,m=n.state,v=i.reloading||i.hp<52;if(f?n.state="cover":u?n.state=i.reloading||i.hp<s.retreatHp?"cover":"engage":v?n.state="cover":n.lastSeen&&r-n.lastSeen.t<5.5?n.state="chase":n.heard&&r-n.heard.t<4.5&&!h?n.state="investigate":n.state="patrol",n.state!==m)if(n.stuckCount=0,n.stuckTimer=0,n.path=null,n.pathIdx=0,n.needsPath=!0,n.nextRepathAt=0,n.goal=null,n.state==="cover"){const x=u?u.x:n.lastSeen?.x??i.x+2,y=u?u.z:n.lastSeen?.z??i.z+2;n.coverGoal=t.pickCover(i,x,y,u?8:6,l),n.coverUntil=r+o.range(2.2,3.8)}else n.coverGoal=null;if(!i.reloading&&i.switchingTo===null&&(i.mag<=0||n.state==="cover"&&i.mag<=8&&i.reserve>0)&&t.reload(i),u&&!f){const x=u.x-i.x,y=u.z-i.z,P=Math.hypot(x,y)||1,E=u.y+(u.crouchT>.5?.95:n.aimHead?iu(u):1.12)-(a+.08),A=Math.atan2(-x,-y),S=Math.atan2(E,P);if(r>=n.nextJitterAt){n.nextJitterAt=r+o.range(.28,.62);const k=Lt(n.trackTime/2.2,0,1),Y=(s.aimSigmaDeg+(s.trackSigmaDeg-s.aimSigmaDeg)*k)*Cr;n.errYaw=o.gauss()*Y,n.errPitch=o.gauss()*Y*.55}n.trackTime+=e;const _=A+n.errYaw+(u.sprinting?.004*o.sign():0),L=Lt(S+n.errPitch,-1.1,1.1),U=s.turnRateDeg*Cr*e;i.yaw+=Lt(Gi(i.yaw,_),-U,U),i.pitch+=Lt(L-i.pitch,-U*.75,U*.75),i.adsHeld=!0;const F=Math.abs(Gi(i.yaw,A)),V=.07+Math.atan2(.45,Math.max(3,P));r>=n.reactionUntil&&!i.reloading&&i.switchingTo===null&&i.mag>0&&F<V&&i.grounded&&(n.burstLeft<=0?r>=n.nextBurstAt&&(n.burstLeft=o.int(s.burstMin,s.burstMax),n.aimHead=o.chance(s.headBias)):t.fire(i,u)&&(n.burstLeft--,n.burstLeft<=0&&(n.nextBurstAt=r+s.burstPause*o.range(.85,1.4)))),i.frags>0&&r>=n.nextGrenadeAt&&P>8&&P<16&&r>n.reactionUntil&&(n.nextGrenadeAt=r+o.range(9,16),o.chance(.55)&&t.throwGrenade(i,"frag",u.x,u.z))}else i.adsHeld=!1,i.pitch=Ne(i.pitch,0,3.5,e),n.burstLeft=0,u||(n.trackTime=0);if(n.state==="engage"&&u&&!f){const x=u.x-i.x,y=u.z-i.z,P=Math.hypot(x,y)||1,T=x/P,E=y/P;let A=0,S=0;if(P>17?(A=T,S=E):P<4.2?(A=-T,S=-E):(r>=n.nextStrafeAt&&(n.nextStrafeAt=r+o.range(.5,1.35),o.chance(.65)&&(n.strafeDir=-n.strafeDir),n.strafeIn=o.range(-.35,.6)),A=-E*n.strafeDir+T*n.strafeIn,S=T*n.strafeDir+E*n.strafeIn),l===1&&(A!==0||S!==0)){const L=Math.hypot(A,S)||1,U=i.x+A/L*1,F=i.z+S/L*1;if(Ns(U,F,i.y,t.boxes,Dn)<i.y-.7){n.strafeDir=-n.strafeDir,A=-E*n.strafeDir+T*.2,S=T*n.strafeDir+E*.2;const z=Math.hypot(A,S)||1;Ns(i.x+A/z*1,i.z+S/z*1,i.y,t.boxes,Dn)<i.y-.7&&(A=0,S=0)}}const _=Math.hypot(A,S);_>.01&&(n.wantX=A/_,n.wantZ=S/_,n.wantSpeed=P>17?s.chaseSpeed:s.moveSpeed);return}let g=null;if(n.state==="cover")n.coverGoal&&r<n.coverUntil?g=n.coverGoal:n.coverGoal&&(u||i.reloading||i.hp<70)?(n.coverUntil=r+.6,g=n.coverGoal):!u&&!i.reloading&&i.hp>=52&&(n.coverGoal=null,n.state=n.lastSeen&&r-n.lastSeen.t<5.5?"chase":"patrol",g=null);else if(n.state==="chase"&&n.lastSeen)g={x:n.lastSeen.x,z:n.lastSeen.z,layer:l};else if(n.state==="investigate"&&n.heard)g={x:n.heard.x,z:n.heard.z,layer:l};else if(n.state==="patrol"){const x=n.waypoints[n.wpIndex];r>=n.holdUntil&&(g={x:x.x,z:x.z,layer:x.layer})}const p=n.state==="chase"?s.chaseSpeed:n.state==="patrol"?s.patrolSpeed:s.moveSpeed;let M=!1;if(g)if((!n.goal||n.goal.x!==g.x||n.goal.z!==g.z||n.goal.layer!==g.layer)&&(n.goal={...g},n.path=null,n.pathIdx=0,n.needsPath=!0,n.nextRepathAt=0),(!n.path||n.needsPath)&&r>=n.nextRepathAt&&(!Vc(i.x,i.z)||!n.path)&&(t.queueRepath(i,g)==="wait"?n.needsPath=!0:(n.needsPath=!1,n.nextRepathAt=r+s.repathCooldown,n.pathIdx=0)),n.path&&n.pathIdx<n.path.length){const x=n.path[n.pathIdx],y=x.x-i.x,P=x.z-i.z,T=Math.hypot(y,P),E=x.layer===l||Math.abs(i.y-x.y)<.9;if(T<.5&&E)n.pathIdx++,n.pathIdx>=n.path.length&&(n.path=null,M=!0);else{const A=T||1;n.wantX=y/A,n.wantZ=P/A,n.wantSpeed=p;const S=Math.atan2(-y,-P),_=s.turnRateDeg*Cr*.55*e;i.yaw+=Lt(Gi(i.yaw,S),-_,_)}}else n.path?(n.path=null,M=!0):!n.needsPath&&r>=n.nextRepathAt&&(M=!0);if(M&&(n.state==="patrol"?r>=n.holdUntil&&(n.wpIndex=(n.wpIndex+1)%n.waypoints.length,n.goal=null,n.holdUntil=r+(n.role==="overwatch"?o.range(1.8,4.2):o.range(.25,1.1))):n.state==="chase"?(n.lastSeen&&Vi(i.x,i.z,n.lastSeen.x,n.lastSeen.z)<2.2&&(n.lastSeen=null),n.goal=null):n.state==="investigate"&&(n.heard=null,n.goal=null)),n.stuckTimer+=e,n.stuckTimer>=.6){const x=Vi(i.x,i.z,n.lastCheckX,n.lastCheckZ);(n.wantX!==0||n.wantZ!==0)&&x<.22?(n.stuckCount++,n.path=null,n.needsPath=!0,n.nextRepathAt=0,n.stuckCount>=3&&(n.stuckCount=0,n.wpIndex=(n.wpIndex+1)%n.waypoints.length,n.goal=null,n.coverGoal=null,n.lastSeen=null,n.heard=null)):n.stuckCount=0,n.stuckTimer=0,n.lastCheckX=i.x,n.lastCheckZ=i.z}}function p_(i,t,e){const n=i.bot;n&&(t>n.blindUntil&&(n.blindUntil=t),n.burstLeft=0,e>.45&&(n.targetId=null,n.trackTime=0))}class m_{constructor(t){C(this,"actors",[]);C(this,"bots",[]);C(this,"player");C(this,"match");C(this,"rng");C(this,"now",0);C(this,"endedEmitted",!1);C(this,"hitstopT",0);C(this,"trauma",0);C(this,"blindUntil",0);C(this,"blindStart",0);C(this,"blindStrength",0);C(this,"blindTotal",.001);C(this,"damageDirs",[]);C(this,"lookRadX",0);C(this,"lookRadY",0);C(this,"prevFireHeld",!1);C(this,"repathBudget",0);C(this,"projectiles",[]);C(this,"botCtx");C(this,"tmpColor",new zt);C(this,"lastFov",0);C(this,"playerLoadout");C(this,"botCount");this.deps=t;const{world:e,settings:n,input:s,viewmodel:r}=t;this.rng=new Wh(t.seed),this.playerLoadout=t.loadout,this.match=new d_({deploySec:t.deploySec??Ye.deploySec,killsToWin:t.killsToWin??Ye.killsToWin,durationSec:t.durationSec??Ye.durationSec});const o=Hr(t.loadout),a=this.makeActor(0,0,!0,"NIGHTJAR-1",t.loadout.primary,o,t.loadout);this.player=a,this.actors.push(a);const l=Ic[0];for(let f=0;f<l.length;f++){const m=1+f,v=Mr[0][f+1],g=Bc(0,f),p=this.makeActor(m,0,!1,av[f],g,null,null);this.placeAtSpawn(p,v.x,v.z,v.yaw),p.bot=Gc(p,l[f],t.difficulty,f,this.rng),p.view=new Hc(e.scene,0,g,p.name,!0),this.actors.push(p),this.bots.push(p)}const c=Ic[1];for(let f=0;f<c.length;f++){const m=4+f,v=Mr[1][f],g=Bc(1,f),p=this.makeActor(m,1,!1,lv[f],g,null,null);this.placeAtSpawn(p,v.x,v.z,v.yaw),p.bot=Gc(p,c[f],t.difficulty,f,this.rng),p.view=new Hc(e.scene,1,g,p.name,!1),this.actors.push(p),this.bots.push(p)}this.botCount=this.bots.length;const h=Mr[0][0];this.placeAtSpawn(a,h.x,h.z,h.yaw),a.altWeapon=t.loadout.pistol?"pistol":null,a.altMag=t.loadout.pistol?me.pistol.mag:0,a.altReserve=t.loadout.pistol?Math.round(me.pistol.reserve*o.ammoMult):0;for(const f of this.actors)this.match.addCombatant({id:f.id,name:f.name,team:f.team,isPlayer:f.isPlayer});const d=new il(.075,1);for(let f=0;f<6;f++){const m=new ue({color:1843494,roughness:.5,metalness:.6}),v=new ut(d,m);v.visible=!1,v.castShadow=!1,e.scene.add(v),this.projectiles.push({active:!1,kind:"frag",ownerId:-1,team:0,x:0,y:0,z:0,vx:0,vy:0,vz:0,fuseAt:0,bounceAt:0,mesh:v})}const u=this;this.botCtx={get now(){return u.now},get rng(){return u.rng},get actors(){return u.actors},boxes:Xe,canSee:(f,m,v,g,p,M)=>Sr(f,m,v,g,p,M,Xe),queueRepath:(f,m)=>u.queueRepath(f,m),fire:f=>u.tryFire(f),reload:f=>u.startReload(f),throwGrenade:(f,m,v,g)=>u.throwGrenade(f,m,v,g),pickCover:(f,m,v,g,p)=>u.pickCover(f,m,v,g,p)}}makeActor(t,e,n,s,r,o,a){const l=me[r],c=Math.round(l.reserve*(o?.ammoMult??1));return{id:t,team:e,isPlayer:n,name:s,x:0,y:0,z:0,prevX:0,prevY:0,prevZ:0,yaw:0,pitch:0,prevYaw:0,prevPitch:0,vx:0,vy:0,vz:0,grounded:!0,crouch:!1,sprinting:!1,crouchT:0,hp:ve.maxHp,alive:!0,respawnAt:0,protectedUntil:0,lastDamageAt:-100,lastShotAt:-100,lastFiredAt:-100,lastStepAt:0,weapon:r,mag:l.mag,reserve:c,altWeapon:null,altMag:0,altReserve:0,reloading:!1,reloadStart:0,reloadEnd:0,nextFireAt:0,shotIndex:0,lastShotClock:-100,adsHeld:!1,adsT:0,bloom:0,recoilPitch:0,recoilYaw:0,recoilLastAt:-100,flinchPitch:0,flinchYaw:0,flinchHoldUntil:0,frags:a?a.frag?1:0:1,flashes:a&&a.flash?1:0,nextGrenadeAt:0,switchingTo:null,switchEnd:0,switchT:0,kills:0,deaths:0,assists:0,streak:new pv,damageLog:new Map,pingedUntil:0,radius:n?ve.radius:.34,height:ve.height,stepHeight:ve.stepHeight,view:null,bot:null,landDip:0,fireKick:0,deadT:0,reloadMult:o?.reloadMult??1,hearingMult:o?.hearingMult??1,regenDelay:o?.regenDelay??ve.regenDelay,lastAttackerId:-1,lastAttackerAt:-100,stepDist:0,voicePitch:.9+t%5*.05}}placeAtSpawn(t,e,n,s){t.x=e,t.z=n,t.y=0,t.prevX=e,t.prevY=0,t.prevZ=n,t.yaw=s,t.pitch=0,t.prevYaw=s,t.prevPitch=0,t.vx=0,t.vy=0,t.vz=0,t.grounded=!0,t.crouch=!1,t.crouchT=0,t.sprinting=!1,t.hp=ve.maxHp,t.alive=!0,t.deadT=0,t.damageLog.clear(),t.reloading=!1,t.switchingTo=null,t.switchT=0,t.recoilPitch=0,t.recoilYaw=0,t.flinchPitch=0,t.flinchYaw=0,t.bloom=0,t.adsT=0,t.adsHeld=!1,t.shotIndex=0,t.landDip=0,t.fireKick=0,t.nextFireAt=this.now+.25,t.lastDamageAt=this.now-100}activateStreak(t){const e=t.streak.activate(this.now);return e?(this.deps.hooks.onStreak({actor:t,kind:"activated",id:e}),e):null}queueRepath(t,e){if(this.repathBudget<=0)return"wait";this.repathBudget--;const n=t.y>2.4?1:0,s=Sv(this.deps.world.nav,t.x,t.z,n,e.x,e.z,e.layer),r=t.bot;return r&&(r.path=s,r.pathIdx=0),"done"}pickCover(t,e,n,s,r){const o=this.deps.world.nav,a=zr(t.x,t.z),l=Math.ceil(s),c=r===1?3.2:0;let h=null,d=1/0;for(let u=-l;u<=l;u++)for(let f=-l;f<=l;f++){if(f*f+u*u>l*l)continue;const m=a.i+f,v=a.j+u;if(!Yi(o,m,v,r))continue;const g=Us(m),p=Yr(v),M=Vi(g,p,t.x,t.z);if(M>s)continue;const x=Sr(e,c+1.55,n,g,c+1.05,p,Xe),y=M+(x?16:0)-(f===0&&u===0?4:0);y<d&&(d=y,h={x:g,z:p,layer:r})}return h}endedNow(){return this.match.phase==="ended"}step(t){if(this.endedNow()){this.endedEmitted||(this.endedEmitted=!0,this.deps.hooks.onEnded(this.match.winner));return}if(this.now+=t,this.repathBudget=1,this.match.tick(t).started){for(const n of this.actors)n.protectedUntil=this.now+Ye.spawnProtectionSec;this.deps.hooks.onStarted()}if(this.match.phase==="deploy"){this.lookOnlyPlayer();return}if(this.endedNow()){this.endedEmitted||(this.endedEmitted=!0,this.deps.hooks.onEnded(this.match.winner));return}for(const n of this.actors)n.prevX=n.x,n.prevY=n.y,n.prevZ=n.z,n.prevYaw=n.yaw,n.prevPitch=n.pitch;this.stepPlayer(t);for(const n of this.bots)this.stepBot(n,t);this.updateProjectiles(t),this.updateRespawns(),this.trauma=Math.max(0,this.trauma-1.7*t),this.damageDirs.length>0&&this.now-this.damageDirs[0].t>1.7&&(this.damageDirs=this.damageDirs.filter(n=>this.now-n.t<=1.7)),this.endedNow()&&!this.endedEmitted&&(this.endedEmitted=!0,this.deps.hooks.onEnded(this.match.winner))}lookOnlyPlayer(){const t=this.player;me[t.weapon];const e=this.deps.input.consumeLook(),n=.0022*this.deps.settings.sensitivity*(this.deps.settings.fov/85);t.yaw=Ia(t.yaw-e.dx*n),t.pitch=Lt(t.pitch-e.dy*n*(this.deps.settings.invertY?-1:1),-1.45,1.45),this.lookRadX=0,this.lookRadY=0,this.deps.input.consumePressed(),this.prevFireHeld=this.deps.input.fireHeld}stepPlayer(t){const e=this.player,n=this.deps.input,s=this.deps.settings,r=me[e.weapon],o=n.consumeLook(),a=.0022*s.sensitivity*Tn(1,r.zoom,e.adsT)*(s.fov/85),l=s.invertY?-1:1;e.yaw=Ia(e.yaw-o.dx*a),e.pitch=Lt(e.pitch-o.dy*a*l,-1.45,1.45),this.lookRadX=-o.dx*a,this.lookRadY=-o.dy*a*l;const c=n.consumePressed();if(!e.alive){this.updateTimers(e,t),this.prevFireHeld=n.fireHeld,e.adsHeld=!1;return}let h=!1;c.has("jump")&&(h=!0),c.has("crouch")&&(e.crouch=!e.crouch),c.has("reload")&&this.startReload(e),c.has("swap")&&this.startSwitch(e),c.has("frag")&&this.throwGrenade(e,"frag"),c.has("flash")&&this.throwGrenade(e,"flash"),c.has("streak")&&this.activateStreak(e);const d=n.keybinds;let u=0,f=0;n.keys.has(d.forward)&&(u+=1),n.keys.has(d.back)&&(u-=1),n.keys.has(d.left)&&(f-=1),n.keys.has(d.right)&&(f+=1);const m=n.touch;m.active&&(u+=m.moveZ,f+=m.moveX);const v=Math.hypot(u,f);v>1&&(u/=v,f/=v);const g=-Math.sin(e.yaw),p=-Math.cos(e.yaw),M=Math.cos(e.yaw),x=-Math.sin(e.yaw),y=g*u+M*f,P=p*u+x*f;e.adsHeld=n.adsHeld;const T=n.keys.has(d.sprint),E=Math.hypot(m.moveX,m.moveZ),A=u>.5&&v>.1&&(T||n.touchMode&&m.active&&E>.92)&&!e.crouch&&e.adsT<.25&&!e.reloading&&e.switchingTo===null,_=(e.crouch?ve.crouchSpeed:A?ve.sprintSpeed:ve.walkSpeed)*Tn(1,r.adsMove,e.adsT);this.updateTimers(e,t),this.moveActor(e,v>.02?y:0,v>.02?P:0,_,A,h,t);const L=n.fireHeld,U=r.auto?L:L&&!this.prevFireHeld||s.autoFire&&L;this.prevFireHeld=L,U&&this.tryFire(e),this.botCount}stepBot(t,e){const n=t.bot;n&&(t.alive&&f_(t,this.botCtx,e),this.updateTimers(t,e),t.alive&&(n.wantSpeed>0&&(n.wantX!==0||n.wantZ!==0)?this.moveActor(t,n.wantX,n.wantZ,n.wantSpeed,!1,!1,e):this.moveActor(t,0,0,0,!1,!1,e)))}updateTimers(t,e){const n=this.now,s=me[t.weapon];if(!t.alive){t.deadT+=e,t.reloading=!1,t.adsHeld=!1;return}t.hp<ve.maxHp&&n-t.lastDamageAt>=t.regenDelay&&(t.hp=Math.min(ve.maxHp,t.hp+ve.regenRate*e));const r=t.crouch?1:0,o=e*8;t.crouchT=t.crouchT<r?Math.min(r,t.crouchT+o):Math.max(r,t.crouchT-o),n>=t.flinchHoldUntil&&(t.flinchPitch=Ne(t.flinchPitch,0,Yn.decay,e),t.flinchYaw=Ne(t.flinchYaw,0,Yn.decay,e)),n-t.recoilLastAt>.1&&(t.recoilPitch=Ne(t.recoilPitch,0,s.recoilRecover,e),t.recoilYaw=Ne(t.recoilYaw,0,s.recoilRecover,e)),t.bloom=Math.max(0,t.bloom-s.bloomRecover*e);const a=t.adsHeld&&!t.reloading&&!t.sprinting&&t.switchingTo===null&&t.grounded,l=e/Math.max(.05,s.adsTime);if(t.adsT=a?Math.min(1,t.adsT+l):Math.max(0,t.adsT-l*1.35),t.reloading&&n>=t.reloadEnd){const h=s.mag-t.mag,d=Math.min(h,t.reserve);t.mag+=d,t.reserve-=d,t.reloading=!1}t.switchingTo!==null&&n>=t.switchEnd&&this.completeSwitch(t),t.switchT=t.switchingTo!==null?Math.max(0,(t.switchEnd-n)/.32):0,t.shotIndex>0&&n-t.lastShotClock>.35&&(t.shotIndex=0),t.fireKick=Ne(t.fireKick,0,14,e),t.landDip=Ne(t.landDip,0,9,e);const c=t.streak.tick(n);t.isPlayer&&(c.sweep&&(this.deps.hooks.onStreak({actor:t,kind:"sweep",id:t.streak.active?.id}),this.deps.audio.play("uav_beep")),c.ended&&(this.deps.hooks.onStreak({actor:t,kind:"ended",id:c.ended}),this.deps.audio.play("streak_end")))}moveActor(t,e,n,s,r,o,a){const l=s>.01&&(e!==0||n!==0),c=r&&t.grounded&&!t.crouch&&l&&t.alive;t.sprinting=c;const h=l?e*s:0,d=l?n*s:0,u=t.grounded?ve.groundAccel:ve.airAccel;t.vx=Ne(t.vx,h,u,a),t.vz=Ne(t.vz,d,u,a),!l&&Math.abs(t.vx)<.02&&(t.vx=0),!l&&Math.abs(t.vz)<.02&&(t.vz=0);const f=Fc(t.x,t.y,t.z,t.vx*a,t.vz*a,t.radius,t.height,t.stepHeight,Xe,Dn);f.hitX&&(t.vx=0),f.hitZ&&(t.vz=0),t.x=f.x,t.z=f.z;const m=Ns(t.x,t.z,t.y,Xe,Dn,t.stepHeight,.24);if(t.grounded&&(m>=t.y-.45?(t.y=m,t.vy=0):(t.grounded=!1,t.vy=0),o&&t.alive&&(t.vy=ve.jumpVel,t.grounded=!1,t.y+=.03,t.isPlayer&&this.deps.audio.play("jump",{gain:.5}))),!t.grounded){t.vy-=ve.gravity*a;const v=t.y+t.vy*a;if(v<=m){const g=-t.vy;if(t.y=m,t.vy=0,t.grounded=!0,g>ve.landShakeVel){const p=Lt(g/15,0,1);t.isPlayer&&(this.deps.audio.play("land",{gain:.55}),t.landDip=Math.max(t.landDip,p),this.addTrauma(p*.2))}}else t.y=v}if(t.grounded&&t.alive){const v=Math.hypot(t.vx,t.vz);if(v>1.2){t.stepDist+=v*a;const g=t.sprinting?2.5:t.crouch?1.9:2;if(t.stepDist>=g)if(t.stepDist=0,t.lastStepAt=this.now,t.isPlayer){this.deps.audio.play("step",{gain:t.sprinting?.5:t.crouch?.2:.34,rate:.9+this.rng.next()*.2});const p=(t.sprinting?No.sprint:t.crouch?2.4:No.walk)*t.hearingMult;this.emitNoise(t.x,t.z,p,t.id)}else this.deps.audio.play("step",{pos:{x:t.x,y:t.y+.1,z:t.z},gain:.85,rate:.85+this.rng.next()*.25})}}}emitNoise(t,e,n,s){if(n<=0)return;const r=this.actors.find(o=>o.id===s);if(r)for(const o of this.actors)!o.alive||!o.bot||o.team===r.team||o.bot.targetId!==null||Vi(o.x,o.z,t,e)>n*o.bot.tuning.hearingMul||(o.bot.heard={x:t+this.rng.range(-1.5,1.5),z:e+this.rng.range(-1.5,1.5),t:this.now})}startReload(t){const e=me[t.weapon];!t.alive||t.reloading||t.switchingTo!==null||t.mag>=e.mag||t.reserve<=0||(t.reloading=!0,t.reloadStart=this.now,t.reloadEnd=this.now+e.reloadTime*t.reloadMult,t.isPlayer?this.deps.audio.play("reload",{gain:.75}):this.deps.audio.play("reload",{pos:{x:t.x,y:t.y+1.2,z:t.z},gain:.65,rate:1.25}))}startSwitch(t){t.switchingTo!==null||!t.altWeapon||!t.alive||(t.switchingTo=t.altWeapon,t.switchEnd=this.now+.32,t.reloading=!1,t.adsHeld=!1,t.isPlayer&&this.deps.audio.play("swap"))}completeSwitch(t){const e=t.switchingTo;if(!e){t.switchingTo=null;return}const n=t.weapon,s=t.mag,r=t.reserve;t.weapon=e,t.altWeapon=n,t.mag=t.altMag,t.reserve=t.altReserve,t.altMag=s,t.altReserve=r,t.shotIndex=0,t.bloom=0,t.recoilPitch=0,t.recoilYaw=0,t.switchingTo=null,t.switchT=0,t.nextFireAt=this.now+.06}tryFire(t){me[t.weapon];const e=this.now;return!t.alive||t.switchingTo!==null||t.reloading||e<t.nextFireAt?!1:t.mag<=0?(t.nextFireAt=e+.22,this.deps.audio.play("dry",t.isPlayer?{gain:.6}:{pos:{x:t.x,y:t.y+1.3,z:t.z},gain:.5}),t.reserve>0&&this.startReload(t),!1):t.sprinting?(t.sprinting=!1,t.nextFireAt=e+ve.sprintOutDelay,!1):(this.performShot(t),!0)}toShotTargets(){const t=[];for(const e of this.actors)e.alive&&t.push({id:e.id,team:e.team,x:e.x,y:e.y,z:e.z,headY:iu(e),bodyTop:1.25-e.crouchT*.42,bodyR:.3,headR:.155,alive:e.alive});return t}muzzlePos(t){const e=Ms(t),n=t.yaw+t.recoilYaw+t.flinchYaw,s=t.pitch+t.recoilPitch+t.flinchPitch,r=xr(n,s),o=Math.cos(n),a=-Math.sin(n);if(t.isPlayer){const l=this.deps.viewmodel.getMuzzleWorld();if(Number.isFinite(l.x)&&l.lengthSq()>1e-4)return{x:l.x,y:l.y,z:l.z}}return{x:t.x+r.x*.62+o*.13,y:e+r.y*.62-.13,z:t.z+r.z*.62+a*.13}}performShot(t){const e=me[t.weapon],n=this.now,s=!t.isPlayer,r=Ms(t),o=t.yaw+t.recoilYaw+t.flinchYaw,a=Lt(t.pitch+t.recoilPitch+t.flinchPitch,-1.5,1.5),l=Math.hypot(t.vx,t.vz),c=Lt(l/ve.sprintSpeed,0,1),h=s&&t.bot?t.bot.tuning.botSpreadDeg:0,d=qh(e,t.adsT,c,t.grounded,t.bloom)+h,u=xr(o,a),f=d*Cr;if(f>1e-5){const p=Math.sqrt(this.rng.next())*f,M=this.rng.next()*Math.PI*2,x=Math.cos(o),y=-Math.sin(o),P=Math.cos(o)*Math.sin(a)*1,T=Math.cos(a),E=-Math.sin(o)*Math.sin(a),A=Math.cos(p),S=Math.sin(p),_=u.x,L=u.y,U=u.z,F=P,V=T,z=E,k=x,Y=0,G=y,it=Math.cos(M),at=Math.sin(M);u.x=_*A+(k*it+F*at)*S,u.y=L*A+(Y*it+V*at)*S,u.z=U*A+(G*it+z*at)*S;const pt=Math.hypot(u.x,u.y,u.z)||1;u.x/=pt,u.y/=pt,u.z/=pt}const m=u_(t.x,r,t.z,u.x,u.y,u.z,140,Xe,this.toShotTargets(),t.team,t.id);t.mag--,t.shotIndex++,t.lastShotAt=n,t.lastFiredAt=n,t.lastShotClock=n,t.pingedUntil=n+1.6;const v=dv(e,t.shotIndex-1,t.adsT);t.recoilPitch+=v.pitch,t.recoilYaw+=v.yaw*(s?.55:1),t.recoilLastAt=n,t.bloom=Math.min(e.bloomMax,t.bloom+e.bloomPerShot),t.nextFireAt=n+Xh(e)*(s?1.08:1)+(s?this.rng.range(0,.012):0),t.fireKick=1;const g=this.muzzlePos(t);if(this.deps.effects.muzzleFlash(g.x,g.y,g.z,t.isPlayer?.3:.5),this.deps.effects.tracer(g.x,g.y,g.z,m.x,m.y,m.z,t.isPlayer?16769710:16757358),this.deps.audio.play(e.sfx,t.isPlayer?{gain:.82,rate:1+(this.rng.next()-.5)*.04}:{pos:{x:t.x,y:r,z:t.z},gain:.7,rate:.96+this.rng.next()*.08}),this.emitNoise(t.x,t.z,No.shot,t.id),t.isPlayer){this.addTrauma(e.shake),this.deps.viewmodel.fire(e.kickBack,e.kickRot,(this.rng.next()-.5)*e.kickRot*1.2);const p=Math.cos(t.yaw),M=-Math.sin(t.yaw),x=-Math.sin(t.yaw),y=-Math.cos(t.yaw);this.deps.effects.shell(g.x-x*.12+p*.06,r-.1,g.z-y*.12+M*.06,p,0,M)}if(m.kind==="world")this.deps.effects.impact(m.x,m.y,m.z,m.nx,m.ny,m.nz,"world");else if(m.kind==="actor"){const p=this.actors.find(M=>M.id===m.targetId);if(p){this.deps.effects.impact(m.x,m.y,m.z,m.nx,m.ny,m.nz,"flesh");const M=Yh(e,m.t)*(m.head?e.headMult:1);this.applyDamage(p,M,t,e.name,m.head)}}}addTrauma(t){const e=t*(this.deps.settings.reduceShake?.35:1);this.trauma=Math.min(1,this.trauma+e)}applyDamage(t,e,n,s,r){if(!t.alive||this.match.phase==="ended")return;const o=this.now;if(o<t.protectedUntil){n?.isPlayer&&(this.deps.audio.play("hit_armor"),this.deps.hooks.onLocalHit({target:t,head:r,killed:!1,armor:!0}));return}const a=Math.max(1,Math.round(e));if(t.hp-=a,t.lastDamageAt=o,n&&n.id!==t.id){t.lastAttackerId=n.id,t.lastAttackerAt=o;const c=t.damageLog.get(n.id);t.damageLog.set(n.id,{amount:(c?.amount??0)+a,time:o});const h=n.x-t.x,d=n.z-t.z,u=h*Math.cos(t.yaw)+d*-Math.sin(t.yaw),f=Math.min(.03,Yn.perDamage*a*.35)+(r?.012:0);t.flinchYaw=Lt(t.flinchYaw+u*f,-Yn.maxYaw,Yn.maxYaw),t.flinchPitch=Lt(t.flinchPitch+f,-Yn.maxPitch,Yn.maxPitch),t.flinchHoldUntil=o+Yn.holdSec}const l=t.hp<=0;if(t.isPlayer){const c=n?n.x-t.x:0,h=n?n.z-t.z:0;this.damageDirs.push({dx:c,dz:h,t:o}),this.damageDirs.length>6&&this.damageDirs.shift(),this.addTrauma(.16+Math.min(.3,a*.004)),this.deps.audio.play("hurt",{gain:.6}),this.deps.hooks.onPlayerDamaged({attacker:n,amount:a,dirX:c,dirZ:h,head:r})}else n?.isPlayer&&(this.deps.audio.play(l?"kill":r?"headshot":"hit",{important:!0}),this.deps.hooks.onLocalHit({target:t,head:r,killed:l,armor:!1}),l&&(this.hitstopT=Math.min(Ye.hitstopSec,.036)),this.deps.audio.duckMusic(.5,.35));l?this.killActor(t,n,s,r):n?.isPlayer}killActor(t,e,n,s){const r=this.now;t.alive=!1,t.hp=0,t.respawnAt=r+Ye.respawnSec,t.deadT=0,t.sprinting=!1,t.adsHeld=!1,t.adsT=0,t.reloading=!1,t.vx=0,t.vz=0,t.streak.onDeath(),t.bot&&(t.bot.targetId=null,t.bot.path=null,t.bot.burstLeft=0);let o=null;e&&e.team!==t.team?o=this.match.recordKill(e.id,t.id,s,n):this.match.recordKill(null,t.id,s,n);for(const[a,l]of t.damageLog){if(e&&a===e.id||r-l.time>Ye.assistWindowSec||l.amount<Ye.assistMinDamage)continue;const c=this.actors.find(d=>d.id===a);if(!c||c.team===t.team)continue;this.match.recordAssist(a);const h=c.streak.addAssist();c.isPlayer&&(this.deps.hooks.onAssist(c),this.deps.audio.play("hit",{gain:.6})),h.length&&this.onStreakEarned(c,h)}if(t.damageLog.clear(),e&&e.team!==t.team){const a=e.streak.addKill(s);a.length&&this.onStreakEarned(e,a)}for(const a of this.actors){const l=this.match.byId(a.id);l&&(a.kills=l.kills,a.deaths=l.deaths,a.assists=l.assists)}this.deps.hooks.onKill({killer:e,victim:t,headshot:s,weapon:n,winner:o}),t.isPlayer&&this.deps.hooks.onPlayerDied(e)}onStreakEarned(t,e){this.deps.hooks.onStreak({actor:t,kind:"earned",ids:e}),t.isPlayer&&this.deps.audio.play("uav_ready")}pickSpawn(t){const e=Mr[t];let n=e[0],s=-1/0;for(const o of e){let a=45,l=12;for(const h of this.actors){if(!h.alive)continue;const d=Vi(o.x,o.z,h.x,h.z);h.team===t?l=Math.min(l,d):a=Math.min(a,d)}const c=Math.min(a,40)+Math.min(l,7)*.7+this.rng.next()*1.5;c>s&&(s=c,n=o)}const r=kc(n.x,n.z,.38,Xe);return{x:r.x,z:r.z,yaw:n.yaw}}updateRespawns(){for(const t of this.actors)t.alive||this.now<t.respawnAt||this.respawn(t)}respawn(t){const e=this.pickSpawn(t.team);if(this.placeAtSpawn(t,e.x,e.z,e.yaw),t.protectedUntil=this.now+Ye.spawnProtectionSec,t.streak.onDeath(),t.isPlayer){const n=Hr(this.playerLoadout),s=me[this.playerLoadout.primary];t.weapon=this.playerLoadout.primary,t.mag=s.mag,t.reserve=Math.round(s.reserve*n.ammoMult),t.altWeapon=this.playerLoadout.pistol?"pistol":null,t.altMag=this.playerLoadout.pistol?me.pistol.mag:0,t.altReserve=this.playerLoadout.pistol?Math.round(me.pistol.reserve*n.ammoMult):0,t.frags=this.playerLoadout.frag?1:0,t.flashes=this.playerLoadout.flash?1:0,t.reloadMult=n.reloadMult,t.hearingMult=n.hearingMult,t.regenDelay=n.regenDelay,this.prevFireHeld=this.deps.input.fireHeld,this.blindUntil=0,this.blindStrength=0,this.trauma=0,this.deps.hooks.onPlayerRespawn()}else{const n=me[t.weapon];t.mag=n.mag,t.reserve=n.reserve,t.frags=1,t.flashes=0,t.bot&&(t.bot.wpIndex=t.bot.slot%t.bot.waypoints.length,t.bot.state="patrol",t.bot.blindUntil=0)}}throwGrenade(t,e,n,s){const r=this.now;if(!t.alive||r<t.nextGrenadeAt||!t.grounded||e==="frag"&&t.frags<=0||e==="flash"&&t.flashes<=0)return;const o=this.projectiles.find(v=>!v.active);if(!o)return;t.nextGrenadeAt=r+.9,e==="frag"?t.frags--:t.flashes--;const a=sn[e],l=Ms(t),c=n!==void 0&&s!==void 0;let h,d;c?(h=Math.atan2(-(n-t.x),-(s-t.z)),d=.52):(h=t.yaw+t.recoilYaw,d=Lt(t.pitch+.16,-1.1,.95));const u=xr(h,d),f=Math.cos(h),m=-Math.sin(h);o.active=!0,o.kind=e,o.ownerId=t.id,o.team=t.team,o.x=t.x+u.x*.45+f*.18,o.y=l-.12+u.y*.3,o.z=t.z+u.z*.45+m*.18,o.vx=u.x*a.throwSpeed,o.vy=u.y*a.throwSpeed+.9,o.vz=u.z*a.throwSpeed,o.fuseAt=r+a.fuseSec,o.bounceAt=0,o.mesh.position.set(o.x,o.y,o.z),o.mesh.visible=!0,o.mesh.material.color.setHex(e==="frag"?1777701:10133666),o.mesh.material.emissive.setHex(e==="flash"?3356216:1707524),this.deps.audio.play("pin",t.isPlayer?{gain:.6}:{pos:{x:t.x,y:l,z:t.z},gain:.5})}updateProjectiles(t){for(const e of this.projectiles){if(!e.active)continue;sn[e.kind];const n=e.kind==="frag";e.vy-=(n?sn.frag.gravity:sn.flash.gravity)*t;const s=Fc(e.x,e.y-.07,e.z,e.vx*t,e.vz*t,.1,.14,.02,Xe,Dn);s.hitX&&(e.vx*=-.45,e.bounceAt=this.now+.1),s.hitZ&&(e.vz*=-.45,e.bounceAt=this.now+.1),e.x=s.x,e.z=s.z;const r=Ns(e.x,e.z,e.y,Xe,Dn,.3)+.075;let o=e.y+e.vy*t;if(o<=r){o=r;const a=Math.abs(e.vy);a>1.2?(e.vy=a*(n?sn.frag.bounce:sn.flash.bounce),this.now>=e.bounceAt&&(e.bounceAt=this.now+.12,this.deps.audio.play("bounce",{pos:{x:e.x,y:e.y,z:e.z},gain:Math.min(.9,.25+a*.06)}))):e.vy=0;const l=n?sn.frag.friction:sn.flash.friction;e.vx*=l*.92,e.vz*=l*.92}e.y=o,e.mesh.position.set(e.x,e.y,e.z),e.mesh.rotation.x+=t*6,e.mesh.rotation.z+=t*4,this.now>=e.fuseAt&&(e.active=!1,e.mesh.visible=!1,n?this.detonateFrag(e):this.detonateFlash(e))}}detonateFrag(t){const e=sn.frag,n=this.actors.find(l=>l.id===t.ownerId)??null,s=t.x,r=t.y+.1,o=t.z;this.deps.effects.explosion(s,r,o,e.radius),this.deps.audio.play("explosion",{pos:{x:s,y:r,z:o},gain:1.1});const a=Vi(this.player.x,this.player.z,s,o);a<22&&this.addTrauma(Lt(1-a/22,0,1)*.55);for(const l of this.actors){if(!l.alive)continue;const c=l.x,h=l.y+.9-l.crouchT*.3,d=l.z,u=Math.sqrt((c-s)**2+(h-r)**2+(d-o)**2);if(u>e.radius||!Sr(s,r+.2,o,c,h,d,Xe))continue;const f=Lt(1-u/e.radius,0,1);let m=Math.max(e.minDamage,e.maxDamage*Math.pow(f,1.15));n&&l.id===n.id&&(m*=.65),this.applyDamage(l,m,n,"FRAG",!1)}}detonateFlash(t){const e=sn.flash;this.actors.find(o=>o.id===t.ownerId);const n=t.x,s=t.y+.1,r=t.z;this.deps.effects.flashBurst(n,s+.2,r),this.deps.audio.play("flash_pop",{pos:{x:n,y:s,z:r},gain:1});for(const o of this.actors){if(!o.alive)continue;const a=Ms(o),l=n-o.x,c=s-a,h=r-o.z,d=Math.sqrt(l*l+c*c+h*h);if(d>e.radius||!Sr(o.x,a,o.z,n,s+.15,r,Xe))continue;const u=o.yaw+o.recoilYaw+o.flinchYaw,f=o.pitch+o.recoilPitch+o.flinchPitch,m=xr(u,f),v=1/Math.max(.001,d),g=(m.x*l+m.y*c+m.z*h)*v,p=g>e.lookDot?1:g>0?e.sideFactor:e.backFactor;let M=Lt((1-d/e.radius*.72)*p,0,1);if(!(M<=.02))if(o.isPlayer){this.deps.settings.reduceFlash&&(M*=e.dimFactor);const x=e.durationSec*Math.max(.25,M);this.now+x*.5>this.blindUntil&&(this.blindUntil=this.now+x,this.blindStart=this.now,this.blindTotal=x,this.blindStrength=M),this.deps.hooks.onFlashLocal(M,x)}else{const x=e.durationSec*Math.max(.2,M)*.85;p_(o,this.now+x,M)}}}playerBlindAlpha(){if(this.now>=this.blindUntil)return 0;const t=this.now-this.blindStart,e=this.blindTotal*sn.flash.holdRatio;if(t<=e)return Lt(this.blindStrength,0,1);const n=1-(t-e)/Math.max(.001,this.blindTotal-e);return Lt(this.blindStrength*n,0,1)}revealUntil(){return this.player.streak.revealUntil}activeStreakId(){return this.player.streak.active?.id??null}syncVisual(t,e,n,s){const r=Lt(e,0,1),o=this.hitstopT>0;o&&(this.hitstopT=Math.max(0,this.hitstopT-t));const a=t*(o?.25:1);for(const _ of this.actors){if(!_.view)continue;const L=Tn(_.prevX,_.x,r),U=Tn(_.prevY,_.y,r),F=Tn(_.prevZ,_.z,r),V=_.prevYaw+Gi(_.prevYaw,_.yaw)*r,z=_.pitch+_.recoilPitch+_.flinchPitch,k=Math.hypot(_.vx,_.vz);_.view.update({x:L,y:U,z:F,yaw:V,pitch:z,alive:_.alive,speed:k,adsT:_.adsT,crouch:_.crouchT>.5,reloading:_.reloading,sprinting:_.sprinting,fireKick:_.fireKick,airborne:!_.grounded},a)}const l=this.player;this.deps.viewmodel.weaponId!==l.weapon&&this.deps.viewmodel.setWeapon(l.weapon);const c=me[l.weapon],h=l.reloading?Lt((this.now-l.reloadStart)/Math.max(.05,l.reloadEnd-l.reloadStart),0,1):-1;this.deps.viewmodel.update(a,{adsT:l.adsT,sprinting:l.sprinting,reloading:l.reloading,reloadFrac:h,speed:Math.hypot(l.vx,l.vz),grounded:l.grounded,lookDX:this.lookRadX,lookDY:this.lookRadY,landDip:l.landDip,alive:l.alive&&this.match.phase!=="ended",switchT:l.switchT,visible:this.match.phase!=="ended"}),this.lookRadX=0,this.lookRadY=0;const d=1.62-l.crouchT*.5;let u=Tn(l.prevX,l.x,r),f=Tn(l.prevY,l.y,r)+d,m=Tn(l.prevZ,l.z,r);if(!l.alive){const _=Lt(l.deadT/.6,0,1);f-=_*.95}const v=this.trauma*this.trauma*(this.deps.settings.reduceShake?.4:1),g=n,p=Math.sin(g*37.1+1.3)*.6+Math.sin(g*61.7)*.4,M=Math.sin(g*43.3+.4)*.6+Math.sin(g*53.9+2.1)*.4,x=Math.sin(g*29.3+2.6)*.7+Math.sin(g*47.1)*.3;s.position.set(u+v*.035*p,f+v*.03*M,m),s.rotation.order="YXZ";const y=l.prevYaw+Gi(l.prevYaw,l.yaw)*r,P=l.prevPitch+(l.pitch-l.prevPitch)*r,T=y+l.recoilYaw+l.flinchYaw+v*.016*p,E=Lt(P+l.recoilPitch+l.flinchPitch+v*.016*M,-1.55,1.55),A=(l.alive?0:-.42*Lt(l.deadT/.5,0,1))+v*.02*x;s.rotation.set(E,T,A);const S=this.deps.settings.fov*Tn(1,c.zoom,l.adsT);Math.abs(S-this.lastFov)>.02&&(s.fov=S,s.updateProjectionMatrix(),this.lastFov=S)}debugTeleport(t,e,n=0){const s=this.player,r=kc(t,e,s.radius,Xe);s.x=r.x,s.z=r.z,s.y=n===1?3.2:0,s.prevX=s.x,s.prevY=s.y,s.prevZ=s.z,s.vx=0,s.vy=0,s.vz=0,s.grounded=!0}debugDamage(t,e,n={}){const s=t==="player"?this.player:this.actors.find(a=>a.id===t);if(!s||!s.alive)return;const r=n.killer!==void 0?this.actors.find(a=>a.id===n.killer)??null:s.isPlayer?this.actors.find(a=>a.team!==s.team&&a.alive)??null:this.player;s.protectedUntil=Math.min(s.protectedUntil,this.now);const o=e*(n.head?me.ar.headMult:1);this.applyDamage(s,o,r&&r.id!==s.id?r:null,"DEBUG",!!n.head)}debugScore(t,e){if(this.match.phase!=="playing")return;const n=Math.max(0,Math.floor(e));this.match.scores[t]=Math.min(this.match.killsToWin,this.match.scores[t]+n);const s=this.match.combatants.find(r=>r.team===t);s&&(s.kills+=n,s.score+=n*100),this.match.scores[t]>=this.match.killsToWin&&(this.match.phase="ended",this.match.winner=t);for(const r of this.actors){const o=this.match.byId(r.id);o&&(r.kills=o.kills,r.deaths=o.deaths,r.assists=o.assists)}}debugFinish(){if(this.match.phase==="playing"){const t=this.match.scores[0]>=this.match.scores[1]?0:1;this.match.scores[t]=Math.max(this.match.scores[t],this.match.killsToWin),this.match.finish(t)}}dispose(){const t=this.deps.world.scene;for(const e of this.actors)e.view&&(e.view.dispose(t),e.view=null);for(const e of this.projectiles)t.remove(e.mesh),e.mesh.material.dispose();this.projectiles[0]?.mesh.geometry.dispose(),this.projectiles=[]}}const Ss=336,bs=221,Oi=Ss/ge.sizeX,Bi=bs/ge.sizeZ,g_={wall:"#3a444c",concrete:"#3d474f",lintel:"#3d474f",roof:"#222c34",container:"#33464f",containerDark:"#2c3a42",containerRust:"#5a3a2b",crate:"#41473f",barrier:"#566068",catbarrier:"#566068",pump:"#31414a",console:"#2a343b",rack:"#2a343b",table:"#2a343b",leg:"#2a343b",deck:"#2f4049",tank:"#3c4a50"};function rn(i){return(i+ge.halfX)*Oi}function on(i){return(i+ge.halfZ)*Bi}class v_{constructor(t){C(this,"ctx");C(this,"bg");this.canvas=t,this.ctx=t.getContext("2d"),this.bg=document.createElement("canvas"),this.bg.width=Ss,this.bg.height=bs,this.paintStatic()}paintStatic(){const t=this.bg.getContext("2d");t.fillStyle="#081014",t.fillRect(0,0,Ss,bs),t.fillStyle="#10191f",t.fillRect(rn(-35),on(-23),70*Oi,46*Bi),t.strokeStyle="rgba(255,255,255,0.035)",t.lineWidth=1;for(let e=-30;e<=30;e+=10)t.beginPath(),t.moveTo(rn(e),on(-23)),t.lineTo(rn(e),on(23)),t.stroke();for(let e=-20;e<=20;e+=10)t.beginPath(),t.moveTo(rn(-35),on(e)),t.lineTo(rn(35),on(e)),t.stroke();t.fillStyle="rgba(90,120,134,0.35)",t.fillRect(rn(12),on(14),4*Oi,6*Bi),t.fillRect(rn(12),on(-20),4*Oi,6*Bi);for(const e of Br){if(e.mat==="roof"||e.mat==="lintel"||e.mat==="leg")continue;const n=rn(e.minX),s=on(e.minZ),r=Math.max(1.5,(e.maxX-e.minX)*Oi),o=Math.max(1.5,(e.maxZ-e.minZ)*Bi);t.fillStyle=g_[e.mat]??"#33444d",t.fillRect(n,s,r,o),(e.mat==="container"||e.mat==="containerDark"||e.mat==="containerRust"||e.mat==="crate"||e.mat==="barrier"||e.mat==="pump"||e.mat==="catbarrier"||e.mat==="tank")&&(t.strokeStyle="rgba(0,0,0,0.45)",t.lineWidth=1,t.strokeRect(n+.5,s+.5,r-1,o-1))}t.strokeStyle="rgba(240,166,58,0.55)",t.lineWidth=1.5,t.strokeRect(rn(-6),on(-5),12*Oi,10*Bi)}blip(t,e){return{px:rn(t),pz:on(e)}}draw(t){const e=this.ctx;e.clearRect(0,0,Ss,bs),e.drawImage(this.bg,0,0);const n=t.now,s=t.player,r=t.revealUntil()>n,o=s.streak.active;if(o&&o.id==="uav"){const l=n*2.4%(Math.PI*2),c=rn(s.x),h=on(s.z);e.save(),e.beginPath(),e.moveTo(c,h),e.arc(c,h,260,l,l+.5),e.closePath();const d=e.createRadialGradient(c,h,10,c,h,260);d.addColorStop(0,"rgba(127,180,201,0.28)"),d.addColorStop(1,"rgba(127,180,201,0)"),e.fillStyle=d,e.fill(),e.restore()}r&&(e.strokeStyle="rgba(127,180,201,0.55)",e.lineWidth=2,e.strokeRect(2,2,Ss-4,bs-4));for(const l of t.actors){if(!l.alive||l.isPlayer)continue;const{px:c,pz:h}=this.blip(l.x,l.z);if(l.team===s.team)e.fillStyle="#7fb4c9",e.beginPath(),e.arc(c,h,3.6,0,Math.PI*2),e.fill();else{const d=n<l.pingedUntil,u=n-s.lastAttackerAt<1.4&&s.lastAttackerId===l.id;if(!r&&!d&&!u)continue;const f=r?1:d?Math.max(.25,(l.pingedUntil-n)/1.6):.85;e.globalAlpha=f,e.fillStyle="#e0663a",e.save(),e.translate(c,h),e.rotate(Math.PI/4),e.fillRect(-3.6,-3.6,7.2,7.2),e.restore(),r&&(e.strokeStyle="rgba(224,102,58,0.7)",e.lineWidth=1.5,e.beginPath(),e.arc(c,h,7+Math.sin(n*6+l.id)*1.5,0,Math.PI*2),e.stroke()),e.globalAlpha=1}}const a=this.blip(s.x,s.z);e.save(),e.translate(a.px,a.pz),e.rotate(-s.yaw),e.fillStyle="rgba(240,166,58,0.16)",e.beginPath(),e.moveTo(0,0),e.arc(0,0,36,-Math.PI/2-.5,-Math.PI/2+.5),e.closePath(),e.fill(),e.fillStyle="#f4efe2",e.strokeStyle="rgba(0,0,0,0.7)",e.lineWidth=1.5,e.beginPath(),e.moveTo(0,-8),e.lineTo(5.6,6),e.lineTo(0,3.2),e.lineTo(-5.6,6),e.closePath(),e.fill(),e.stroke(),e.restore()}}function su(i,t){const e=n=>{const s=i.board(n).map(r=>`
      <tr class="${r.id===t?"me":""}">
        <td class="name">${r.isPlayer?"NIGHTJAR-1":r.name}</td>
        <td>${r.kills}</td><td>${r.deaths}</td><td>${r.assists}</td><td>${r.score}</td>
      </tr>`).join("");return`
      <div class="sb-team">
        <div class="sb-team-title ${n===0?"friendly":"hostile"}">${xs[n]} — ${i.scores[n]}</div>
        <table class="sb">
          <thead><tr><th style="text-align:left">OPERATOR</th><th>K</th><th>D</th><th>A</th><th>PTS</th></tr></thead>
          <tbody>${s}</tbody>
        </table>
      </div>`};return`<div class="sb-teams">${e(0)}${e(1)}</div>`}function Ee(i){return document.getElementById(i)}class __{constructor(){C(this,"root",Ee("hud"));C(this,"minimap");C(this,"cache",new Map);C(this,"bannerEl",Ee("banner"));C(this,"bannerTimer",0);C(this,"ddEls",[]);C(this,"hitmarkerEl",Ee("hitmarker"));C(this,"hitTimer",0);C(this,"popups",Ee("popups"));C(this,"feed",Ee("killfeed"));C(this,"scoreboardEl",Ee("scoreboard"));C(this,"sbBody",Ee("sb-body"));C(this,"sbTimer",Ee("sb-timer"));C(this,"sbKey","");C(this,"sbRefreshAt",0);C(this,"streakBtn",Ee("streak-btn"));C(this,"streakQueueEl",Ee("streak-queue"));C(this,"lastQueueKey","");C(this,"crosshair",Ee("crosshair"));C(this,"onStreakClick",null);C(this,"visible",!1);this.minimap=new v_(Ee("minimap"));for(let t=0;t<4;t++){const e=document.createElement("div");e.className="dd",Ee("damage-dirs").appendChild(e),this.ddEls.push(e)}this.streakBtn.addEventListener("click",t=>{t.preventDefault(),this.onStreakClick?.()})}show(t){this.visible=t,this.root.classList.toggle("hidden",!t),t||(this.setScoreboard(!1),this.feed.innerHTML="",this.popups.innerHTML="",this.bannerEl.classList.add("hidden"))}setText(t,e){this.cache.get(t)!==e&&(this.cache.set(t,e),Ee(t).textContent=e)}setClass(t,e,n){const s=`${t}:${e}`,r=n?"1":"0";this.cache.get(s)!==r&&(this.cache.set(s,r),Ee(t).classList.toggle(e,n))}setStyle(t,e,n){const s=`${t}:${e}`;this.cache.get(s)!==n&&(this.cache.set(s,n),Ee(t).style.setProperty(e,n))}addKill(t){if(!this.visible)return;const e=document.createElement("div"),s=(t.killer?.team??null)===1,r=t.killer?.isPlayer||t.victim.isPlayer;e.className=`kf-row${s?" inv":""}${r?" me":""}`;const o=document.createElement("span");o.className="kf-k",o.textContent=t.killer?t.killer.name:"RIG";const a=document.createElement("b");a.textContent=t.headshot?"⌖":"›",a.title=t.weapon;const l=document.createElement("span");for(l.className="kf-v",l.textContent=t.victim.name,e.append(o,a,l),this.feed.prepend(e);this.feed.children.length>5;)this.feed.lastElementChild?.remove();window.setTimeout(()=>{e.remove()},5200)}hitmarker(t,e,n=!1){const s=this.hitmarkerEl;s.classList.remove("show","kill","head","armor"),s.offsetWidth,e&&s.classList.add("kill"),t&&s.classList.add("head"),n&&s.classList.add("armor"),s.classList.add("show"),window.clearTimeout(this.hitTimer),this.hitTimer=window.setTimeout(()=>s.classList.remove("show"),190)}popup(t,e=""){if(!this.visible)return;const n=document.createElement("div");for(n.className=`popup ${e}`,n.innerHTML=t,this.popups.appendChild(n);this.popups.children.length>5;)this.popups.firstElementChild?.remove();window.setTimeout(()=>n.remove(),1250)}showBanner(t,e=2.2){this.bannerEl.textContent=t,this.bannerEl.classList.remove("hidden"),this.bannerTimer=e}update(t,e,n,s,r){if(!this.visible)return;const o=t.player,a=t.match,l=t.now;this.bannerTimer>0&&(this.bannerTimer-=e,this.bannerTimer<=0&&this.bannerEl.classList.add("hidden")),this.setText("score-0",String(a.scores[0])),this.setText("score-1",String(a.scores[1])),this.setText("match-timer",Ua(a.timeLeft)),this.setText("kill-limit",`FIRST TO ${a.killsToWin}`);const c=Math.max(0,Math.round(o.hp));this.setText("hp-num",String(c)),this.setStyle("hp-fill","width",`${Lt(c,0,100)}%`),this.setClass("hp-fill","low",c<35),this.setClass("hp-fill","mid",c>=35&&c<70);const h=o.alive&&c<100&&l-o.lastDamageAt>=o.regenDelay;this.setClass("regen-hint","show",h),h&&this.setText("regen-hint","REGENERATING");let d=o.alive?Math.pow(Lt(1-c/60,0,1),1.25)*.9:0;o.alive&&l-o.lastDamageAt<.22&&(d=Math.max(d,.5)),o.alive&&c<35&&(d*=.86+.14*Math.sin(r*.007)),this.setStyle("damage-vignette","opacity",Lt(d,0,.95).toFixed(3)),this.setStyle("flash-overlay","opacity",t.playerBlindAlpha().toFixed(3));const u=me[o.weapon];this.setText("weapon-name",u.name),this.setText("weapon-cls",u.cls),this.setText("ammo-mag",String(o.mag)),this.setText("ammo-reserve",String(o.reserve)),this.setClass("ammo-mag","low",o.mag<=Math.max(3,Math.floor(u.mag*.2)));let f="";o.reloading?f="RELOADING":o.mag===0&&o.reserve===0?f="NO AMMO — SWAP":(o.mag<=Math.floor(u.mag*.25)&&o.reserve>0||o.mag===0)&&(f="RELOAD [R]"),this.setClass("reload-hint","show",f!==""),f&&this.setText("reload-hint",f),this.setText("gear-frag",`FRAG ×${o.frags} G`),this.setText("gear-flash",`FLASH ×${o.flashes} F`),this.setText("gear-side",o.altWeapon?"M12 Q":"NO SIDEARM"),this.setClass("gear-frag","empty",o.frags<=0),this.setClass("gear-flash","empty",o.flashes<=0),this.setClass("gear-side","empty",!o.altWeapon);const m=Math.hypot(o.vx,o.vz),g=3+qh(u,o.adsT,Lt(m/ve.sprintSpeed,0,1),o.grounded,o.bloom)*7.2;this.setStyle("crosshair","--gap",`${g.toFixed(1)}px`),this.setStyle("crosshair","--ch-op",String(Lt(1-o.adsT*1.35,0,1).toFixed(2)));const p=o.alive?"visible":"hidden";this.cache.get("ch:disp")!==p&&(this.cache.set("ch:disp",p),this.crosshair.style.visibility=p);const M=o.streak,x=Math.round(M.progressTo("uav")*100),y=Math.round(M.progressTo("skyeye")*100);this.setStyle("streak-uav-fill","width",`${x}%`),this.setStyle("streak-sky-fill","width",`${y}%`),this.setClass("streak-uav-fill","ready",M.earnedUav&&!M.queue.includes("uav")&&M.active?.id!=="uav"),this.setClass("streak-uav-fill","hot",M.active?.id==="uav"),this.setClass("streak-sky-fill","ready",M.earnedSkyeye&&!M.queue.includes("skyeye")&&M.active?.id!=="skyeye"),this.setClass("streak-sky-fill","hot",M.active?.id==="skyeye");let P="";M.active&&(P=`${Na(M.active.id)} · ${Math.max(0,M.active.endsAt-l).toFixed(1)}s`),this.setText("streak-active",P);const T=M.queue.join(",");T!==this.lastQueueKey&&(this.lastQueueKey=T,this.streakQueueEl.innerHTML=M.queue.map(k=>`<span class="streak-chip">${k==="uav"?"UAV":"SKYEYE"}</span>`).join(""));const E=M.canActivate();this.streakBtn.disabled=!E,this.setText("streak-btn",M.queue.length>0?E?`DEPLOY ${M.queue[0]==="uav"?"UAV":"SKYEYE"} [X]`:`${M.queue.length} QUEUED`:"NO STREAK READY"),M.revealUntil>l?this.setText("mm-status",M.active?.id==="skyeye"?"SKYEYE LIVE":"UAV SWEEP"):M.queue.length>0?this.setText("mm-status","STREAK READY [X]"):this.setText("mm-status","UAV STANDBY");const A=t.damageDirs,S=-Math.sin(o.yaw),_=-Math.cos(o.yaw),L=Math.cos(o.yaw),U=-Math.sin(o.yaw);for(let k=0;k<this.ddEls.length;k++){const Y=this.ddEls[k],G=A[A.length-1-k];if(!G||!o.alive){Y.style.opacity="0";continue}const it=l-G.t,at=Math.hypot(G.dx,G.dz)||1,pt=G.dx/at,Nt=G.dz/at,Yt=pt*S+Nt*_,$=pt*L+Nt*U,st=Math.atan2($,Yt)*cv,bt=Lt(1-it/1.7,0,1);Y.style.opacity=bt.toFixed(2),Y.style.transform=`rotate(${st.toFixed(1)}deg)`}const F=!o.alive&&a.phase==="playing";if(this.setClass("respawn-overlay","hidden",!F),F){this.setText("respawn-count",Math.max(0,o.respawnAt-l).toFixed(1));const k=t.actors.find(Y=>Y.id===o.lastAttackerId);this.setText("respawn-killer",k&&l-o.lastAttackerAt<10?`KILLED BY ${k.name}`:"KILLED IN ACTION")}const V=a.phase==="deploy";this.setClass("countdown-overlay","hidden",!V),V&&this.setText("countdown-big",String(Math.max(1,Math.ceil(a.countdown)))),this.minimap.draw(t);const z=Ee("fps");if(s?(s!==this.cache.get("fps")&&(this.cache.set("fps",s),z.textContent=s),z.classList.contains("hidden")&&z.classList.remove("hidden")):z.classList.contains("hidden")||z.classList.add("hidden"),this.setScoreboard(n),n&&r>=this.sbRefreshAt){this.sbRefreshAt=r+400;const k=su(a,o.id);k!==this.sbKey&&(this.sbKey=k,this.sbBody.innerHTML=k),this.sbTimer.textContent=`${Ua(a.timeLeft)} · FIRST TO ${a.killsToWin}`}}setScoreboard(t){t!==!this.scoreboardEl.classList.contains("hidden")&&(this.scoreboardEl.classList.toggle("hidden",!t),t&&(this.sbRefreshAt=0))}resetMatch(){this.cache.clear(),this.feed.innerHTML="",this.popups.innerHTML="",this.lastQueueKey="",this.sbKey="",this.bannerTimer=0,this.bannerEl.classList.add("hidden"),this.scoreboardEl.classList.add("hidden")}}function ye(i){return document.getElementById(i)}const Wc=[{key:"sensitivity",label:"Look sensitivity",sub:"Mouse and touch look speed",kind:"range",min:Is.min,max:Is.max,step:.05,fmt:i=>`×${i.toFixed(2)}`},{key:"fov",label:"Field of view",sub:"Vertical base FOV before ADS zoom",kind:"range",min:_i.min,max:_i.max,step:1,fmt:i=>`${Math.round(i)}°`},{key:"master",label:"Master volume",sub:"All game audio",kind:"range",min:0,max:1,step:.01,fmt:i=>`${Math.round(i*100)}`},{key:"music",label:"Music volume",sub:"Menu and match score",kind:"range",min:0,max:1,step:.01,fmt:i=>`${Math.round(i*100)}`},{key:"sfx",label:"Effects volume",sub:"Weapons, foley, ambience",kind:"range",min:0,max:1,step:.01,fmt:i=>`${Math.round(i*100)}`},{key:"quality",label:"Render quality",sub:"Shadows, bloom, resolution cap and rain density",kind:"segment"},{key:"reduceShake",label:"Reduce screen shake",sub:"Scales all recoil and impact trauma",kind:"toggle"},{key:"reduceFlash",label:"Reduce flash intensity",sub:"Dim mode for flashbangs",kind:"toggle"},{key:"invertY",label:"Invert look Y",sub:"Push forward to look down",kind:"toggle"},{key:"autoFire",label:"Auto-fire on hold",sub:"Holding fire repeats semi-auto weapons (touch)",kind:"toggle"},{key:"touchOpacity",label:"Touch control opacity",sub:"Virtual stick and buttons",kind:"range",min:.25,max:1,step:.01,fmt:i=>`${Math.round(i*100)}`},{key:"showFps",label:"Performance overlay",sub:"FPS, frame time, draw calls",kind:"toggle"}],x_=[{value:"low",label:"LOW"},{value:"medium",label:"MED"},{value:"high",label:"HIGH"}];class y_{constructor(t){C(this,"screens",{});C(this,"current","title");C(this,"returnTo","title");C(this,"listeningAction",null);C(this,"loadoutMsg","");C(this,"loadoutMsgErr",!1);C(this,"onKeyCapture",t=>{if(!this.listeningAction||this.current!=="controls")return;t.preventDefault(),t.stopPropagation();const e=this.listeningAction;if(this.listeningAction=null,t.code==="Escape"){this.renderControls();return}const n={...this.host.keybinds},s=n[e];for(const r of ka)r!==e&&n[r]===t.code&&(n[r]=s);n[e]=t.code,this.host.setKeybinds(n),this.renderControls(),this.host.onUiSound("ui_confirm")});this.host=t;for(const e of Array.from(document.querySelectorAll(".screen"))){const n=e.dataset.screen;n&&(this.screens[n]=e)}this.wireNav(),window.addEventListener("keydown",this.onKeyCapture,!0),this.refreshTitle()}show(t){this.current=t??"title";for(const[e,n]of Object.entries(this.screens))n.classList.toggle("active",e===this.current);this.listeningAction&&(this.listeningAction=null)}hideAll(){for(const t of Object.values(this.screens))t.classList.remove("active")}wireNav(){const t=(e,n)=>{ye(e).addEventListener("click",s=>{s.preventDefault(),this.host.onUiSound("ui"),n()})};t("btn-deploy",()=>{this.host.onUiSound("ui_confirm"),this.host.onDeploy()}),t("btn-loadout",()=>{this.renderLoadout(),this.show("loadout")}),t("btn-settings",()=>{this.returnTo="title",this.renderSettings(),this.show("settings")}),t("btn-controls",()=>{this.returnTo="title",this.renderControls(),this.show("controls")}),t("loadout-back",()=>{this.refreshTitle(),this.show("title")}),t("loadout-deploy",()=>{this.host.onUiSound("ui_confirm"),this.host.onDeploy()}),t("settings-back",()=>{this.host.onSettingsChanged(!0),this.returnTo==="pause"?(this.refreshPause(),this.show("pause")):(this.refreshTitle(),this.show("title"))}),t("settings-reset",()=>{this.host.resetSettings(),this.renderSettings(),this.host.onSettingsChanged(!0)}),t("controls-back",()=>{this.returnTo==="pause"?(this.refreshPause(),this.show("pause")):(this.refreshTitle(),this.show("title"))}),t("controls-reset",()=>{this.host.setKeybinds({...cl}),this.renderControls()}),t("btn-resume",()=>{this.host.onUiSound("ui_confirm"),this.host.onResume()}),t("btn-pause-settings",()=>{this.returnTo="pause",this.renderSettings(),this.show("settings")}),t("btn-pause-controls",()=>{this.returnTo="pause",this.renderControls(),this.show("controls")}),t("btn-quit",()=>{this.host.onQuit()}),t("btn-rematch",()=>{this.host.onUiSound("ui_confirm"),this.host.onRematch()}),t("btn-menu",()=>{this.host.onQuit()}),ye("diff-segment").addEventListener("click",e=>{const n=e.target.closest("button[data-diff]");n&&(this.host.settings.difficulty=n.dataset.diff,this.host.onSettingsChanged(!0),this.host.onUiSound("ui"),this.refreshTitle())}),ye("loadout-list").addEventListener("click",e=>{const n=e.target.closest("[data-kind]");n&&this.onLoadoutClick(n.dataset.kind,n.dataset.id)})}refreshTitle(){const t=this.host.settings;for(const a of Array.from(ye("diff-segment").querySelectorAll("button[data-diff]")))a.classList.toggle("active",a.dataset.diff===t.difficulty);const e=this.host.getLoadout(),n=Hr(e),s=me[e.primary],r=Lr.filter(a=>e.perks.includes(a.id)).map(a=>a.name),o=[`<b>${s.name}</b>`,e.pistol?"M12 SIDEARM":null,e.frag?"FRAG":null,e.flash?"FLASH":null,r.length?r.join(" + "):"NO PERKS"].filter(Boolean).join(" · ");ye("title-loadout-summary").innerHTML=`${o} — <b>${Fa(e)}/${he.maxPoints} PTS</b> · DIFFICULTY <b>${t.difficulty.toUpperCase()}</b> · ${n.regenDelay}s REGEN`}onLoadoutClick(t,e){const n=this.host.getLoadout(),s={...n,perks:[...n.perks]};if(t==="primary"){if(e!=="ar"&&e!=="smg")return;s.primary=e}else if(t==="pistol")s.pistol=!s.pistol;else if(t==="frag")s.frag=!s.frag;else if(t==="flash")s.flash=!s.flash;else if(t==="perk"){const o=e;s.perks.includes(o)?s.perks=s.perks.filter(a=>a!==o):s.perks.length<4&&s.perks.push(o)}const r=ll(s);if(!r.ok){this.loadoutMsg=r.errors.join(" "),this.loadoutMsgErr=!0,this.host.onUiSound("ui"),this.renderLoadout();return}this.host.setLoadout(s),this.loadoutMsgErr=!1,this.loadoutMsg=r.cost<he.maxPoints?`${he.maxPoints-r.cost} POINT${he.maxPoints-r.cost===1?"":"S"} UNSPENT — ALLOWED`:"FULL KIT — 10 / 10 POINTS",this.host.onUiSound("ui_confirm"),this.host.onSettingsChanged(!0),this.renderLoadout()}renderLoadout(){const t=this.host.getLoadout(),e=Fa(t),n=Hr(t),s=[];for(let u=0;u<he.maxPoints;u++)s.push(`<span class="budget-pip ${u<e?u<he.maxPoints?"on":"over":""}"></span>`);ye("loadout-budget-bar").innerHTML=s.join(""),ye("loadout-budget-text").textContent=`${e} / ${he.maxPoints}`,ye("loadout-budget-text").style.color=e>he.maxPoints?"var(--danger)":"var(--ink)";const r=ye("loadout-msg");r.textContent=this.loadoutMsg||"PICK OPTIONS AGAINST A 10-POINT BUDGET. UNSPENT POINTS ARE ALLOWED.",r.style.color=this.loadoutMsgErr?"var(--danger)":"var(--muted)";const o=(u,f,m,v,g,p)=>`
      <button type="button" class="lo-opt${p?" selected":""}" data-kind="${u}" data-id="${f}">
        <span><span class="lo-name">${m}</span><span class="lo-sub">${v}</span></span>
        <span class="lo-cost">${g}</span>
      </button>`,a=uv.map(u=>{const f=me[u];return o("primary",u,f.name,`${f.cls} · ${f.rpm} RPM · ${Pr(f,10,!1)}-shot body`,`${he.primaryPoints} PTS`,t.primary===u)}).join(""),l=Lr.map(u=>o("perk",u.id,u.name,u.desc,`${he.perkPoints} PTS`,t.perks.includes(u.id))).join("");ye("loadout-list").innerHTML=`
      <div class="lo-section">
        <div class="lo-section-head"><span>PRIMARY</span><span>${he.primaryPoints} PTS · PICK ONE</span></div>
        <div class="lo-options">${a}</div>
      </div>
      <div class="lo-section">
        <div class="lo-section-head"><span>SECONDARY</span><span>${he.pistolPoints} PT</span></div>
        <div class="lo-options">${o("pistol","pistol",me.pistol.name,`${me.pistol.cls} · 15-round mag · 120ms ADS`,`${he.pistolPoints} PT`,t.pistol)}</div>
      </div>
      <div class="lo-section">
        <div class="lo-section-head"><span>LETHAL &amp; TACTICAL</span><span>1 PT EACH</span></div>
        <div class="lo-options">
          ${o("frag","frag","FRAG GRENADE","1.5s fuse · bounce · 6m lethal falloff","1 PT",t.frag)}
          ${o("flash","flash","FLASHBANG","2.5s peak blind · look-away falloff","1 PT",t.flash)}
        </div>
      </div>
      <div class="lo-section">
        <div class="lo-section-head"><span>PERKS</span><span>${he.perkPoints} PTS EACH</span></div>
        <div class="lo-options">${l}</div>
      </div>`;const c=me[t.primary],h=[["DAMAGE",`${c.damage} → ${c.minDamage}`],["HEADSHOT",`×${c.headMult} (${(c.damage*c.headMult).toFixed(1)})`],["BODY TTK · SHOTS",`${Dc(c,10,!1)} ms · ${Pr(c,10,!1)}`],["HEADSHOT TTK · SHOTS",`${Dc(c,10,!0)} ms · ${Pr(c,10,!0)}`],["FIRE RATE",`${c.rpm} RPM${c.auto?"":" · SEMI"}`],["FALLOFF RANGE",`${c.rangeStart}–${c.rangeEnd} m`],["MAGAZINE · RESERVE",`${c.mag} · ${Math.round(c.reserve*n.ammoMult)}`],["RELOAD",`${(c.reloadTime*n.reloadMult).toFixed(2)} s`],["ADS · ZOOM · MOVE",`${Math.round(c.adsTime*1e3)} ms · ×${c.zoom} · ${Math.round(c.adsMove*100)}%`]];ye("loadout-stats").innerHTML=h.map(([u,f])=>`<div class="stat-row"><span>${u}</span><b>${f}</b></div>`).join("")+`<div class="stat-desc">${c.desc}</div>`;const d=Lr.filter(u=>t.perks.includes(u.id));ye("loadout-perks").innerHTML=d.length?d.map(u=>`<div class="pk"><b>${u.name}</b><span>${u.desc}</span></div>`).join(""):'<div class="pk"><b>NO PERKS</b><span>2 points each — stack up to four.</span></div>'}renderSettings(){const t=this.host.settings,e=[];for(const s of Wc){let r="";if(s.kind==="range"){const o=t[s.key];r=`<input type="range" data-set-range="${s.key}" min="${s.min}" max="${s.max}" step="${s.step}" value="${o}" aria-label="${s.label}" />
          <span class="set-val" data-set-val="${s.key}">${s.fmt?s.fmt(o):o}</span>`}else if(s.kind==="toggle"){const o=t[s.key];r=`<button type="button" class="toggle${o?" on":""}" data-set-toggle="${s.key}" aria-pressed="${o}" aria-label="${s.label}"><i></i></button>`}else r=`<div class="segment segment-sm" role="group" aria-label="${s.label}">${x_.map(o=>`<button type="button" data-set-quality="${o.value}" class="${t.quality===o.value?"active":""}">${o.label}</button>`).join("")}</div>`;e.push(`<div class="set-row"><div><span class="set-label">${s.label}</span><span class="set-sub">${s.sub}</span></div><div class="set-control">${r}</div></div>`)}const n=ye("settings-list");n.innerHTML=e.join("");for(const s of Array.from(n.querySelectorAll("input[data-set-range]")))s.addEventListener("input",()=>{const r=s.dataset.setRange,o=parseFloat(s.value);t[r]=o;const a=Wc.find(c=>c.key===r),l=n.querySelector(`[data-set-val="${r}"]`);l&&a?.fmt&&(l.textContent=a.fmt(o)),this.host.onSettingsChanged(!0)});for(const s of Array.from(n.querySelectorAll("button[data-set-toggle]")))s.addEventListener("click",()=>{const r=s.dataset.setToggle;t[r]=!t[r],s.classList.toggle("on",t[r]),s.setAttribute("aria-pressed",String(t[r])),this.host.onUiSound("ui"),this.host.onSettingsChanged(!0)});for(const s of Array.from(n.querySelectorAll("button[data-set-quality]")))s.addEventListener("click",()=>{t.quality=s.dataset.setQuality;for(const r of Array.from(n.querySelectorAll("button[data-set-quality]")))r.classList.toggle("active",r===s);this.host.onUiSound("ui"),this.host.onSettingsChanged(!0)})}renderControls(){const t=this.host.keybinds,e=ka.map(s=>`
      <button type="button" class="kb-row${this.listeningAction===s?" listening":""}" data-bind="${s}">
        <span>${qv[s]}</span>
        <span class="key">${this.listeningAction===s?"PRESS…":$v(t[s])}</span>
      </button>`).join(""),n=ye("keybind-list");n.innerHTML=e;for(const s of Array.from(n.querySelectorAll("[data-bind]")))s.addEventListener("click",()=>{this.listeningAction=s.dataset.bind,this.host.onUiSound("ui"),this.renderControls()})}refreshPause(t){const e=ye("pause-score");if(!t){e.textContent="—";return}e.textContent=`${xs[0]} ${t.scores[0]} — ${t.scores[1]} ${xs[1]} · ${Ua(t.timeLeft)} REMAINING · FIRST TO ${t.killsToWin}`}refreshResult(t,e){const n=ye("result-title"),s=ye("result-eyebrow"),r=t.winner===null,o=t.winner===0;n.textContent=r?"DRAW":o?"VICTORY":"DEFEAT",n.className=r?"draw":o?"win":"lose",s.textContent=r?"OPERATION COMPLETE // STALEMATE ON RIG 07":o?`OPERATION COMPLETE // ${xs[0]} HOLDS RIG 07`:`OPERATION COMPLETE // ${xs[1]} TAKES RIG 07`,ye("result-score").textContent=`${t.scores[0]} — ${t.scores[1]}`,ye("result-tables").innerHTML=su(t,e)}}class M_{constructor(t,e){C(this,"stick",document.getElementById("touch-stick"));C(this,"knob",document.getElementById("touch-stick-knob"));C(this,"look",document.getElementById("touch-look"));C(this,"root",document.getElementById("touch-ui"));C(this,"fireBtn",document.getElementById("t-fire"));C(this,"adsBtn",document.getElementById("t-ads"));C(this,"crouchBtn",document.getElementById("t-crouch"));C(this,"streakBtn",document.getElementById("t-streak"));C(this,"scoreBtn",document.getElementById("t-score"));C(this,"stickId",null);C(this,"stickCX",0);C(this,"stickCY",0);C(this,"lookId",null);C(this,"lookX",0);C(this,"lookY",0);C(this,"fireId",null);C(this,"fireLastX",0);C(this,"fireLastY",0);C(this,"adsOn",!1);C(this,"scoreOn",!1);C(this,"layout",{...zc});C(this,"onPause",null);C(this,"onScoreToggle",null);this.input=t,this.getSettings=e,this.bindStick(),this.bindLook(),this.bindFire(),this.bindButtons(),this.applyOpacity(this.getSettings().touchOpacity)}applyOpacity(t){this.root.style.setProperty("--t-op",String(t))}resetOpacity(){const t=this.getSettings();t.touchOpacity=.72,this.applyOpacity(t.touchOpacity),Object.assign(this.layout,zc),i_(this.layout)}setVisible(t){this.root.classList.toggle("hidden",!t),t||this.releaseAll()}releaseAll(){this.stickId=null,this.lookId=null,this.fireId=null,this.input.touch.moveX=0,this.input.touch.moveZ=0,this.input.touch.fireHeld=!1,this.input.touch.active=!1,this.input.touch.lookDX=0,this.input.touch.lookDY=0,this.knob.style.transform="translate(0px, 0px)",this.adsOn=!1,this.input.touch.adsHeld=!1,this.adsBtn.classList.remove("on"),this.fireBtn.classList.remove("pressed"),this.scoreOn=!1,this.scoreBtn.classList.remove("on")}touch(t){(t.pointerType==="touch"||t.pointerType==="pen")&&(this.input.touchMode=!0,this.input.touch.active=!0)}bindStick(){const t=this.stick,e=44;t.addEventListener("pointerdown",s=>{if(s.preventDefault(),this.touch(s),this.stickId!==null)return;this.stickId=s.pointerId;try{t.setPointerCapture(s.pointerId)}catch{}const r=t.getBoundingClientRect();this.stickCX=r.left+r.width/2,this.stickCY=r.top+r.height/2,t.classList.add("pressed"),this.updateStick(s.clientX,s.clientY,e)}),t.addEventListener("pointermove",s=>{s.pointerId===this.stickId&&(s.preventDefault(),this.updateStick(s.clientX,s.clientY,e))});const n=s=>{s.pointerId===this.stickId&&(this.stickId=null,this.input.touch.moveX=0,this.input.touch.moveZ=0,this.knob.style.transform="translate(0px, 0px)",t.classList.remove("pressed"),this.checkActive())};t.addEventListener("pointerup",n),t.addEventListener("pointercancel",n),t.addEventListener("lostpointercapture",n)}updateStick(t,e,n){let s=t-this.stickCX,r=e-this.stickCY;const o=Math.hypot(s,r);o>n&&(s=s/o*n,r=r/o*n),this.knob.style.transform=`translate(${s.toFixed(1)}px, ${r.toFixed(1)}px)`;const a=s/n,l=r/n,c=Math.hypot(a,l);if(c<.14)this.input.touch.moveX=0,this.input.touch.moveZ=0;else{const h=Math.min(1,(c-.14)/.78);this.input.touch.moveX=a/c*h,this.input.touch.moveZ=-l/c*h}}bindLook(){const t=this.look;t.addEventListener("pointerdown",n=>{if(n.preventDefault(),this.touch(n),this.lookId===null){this.lookId=n.pointerId,this.lookX=n.clientX,this.lookY=n.clientY;try{t.setPointerCapture(n.pointerId)}catch{}}}),t.addEventListener("pointermove",n=>{n.pointerId===this.lookId&&(n.preventDefault(),this.input.touch.lookDX+=(n.clientX-this.lookX)*1.15,this.input.touch.lookDY+=(n.clientY-this.lookY)*1.15,this.lookX=n.clientX,this.lookY=n.clientY)});const e=n=>{n.pointerId===this.lookId&&(this.lookId=null,this.checkActive())};t.addEventListener("pointerup",e),t.addEventListener("pointercancel",e),t.addEventListener("lostpointercapture",e)}bindFire(){const t=this.fireBtn;t.addEventListener("pointerdown",n=>{if(n.preventDefault(),this.touch(n),this.fireId===null){this.fireId=n.pointerId,this.fireLastX=n.clientX,this.fireLastY=n.clientY;try{t.setPointerCapture(n.pointerId)}catch{}this.input.touch.fireHeld=!0,t.classList.add("pressed")}}),t.addEventListener("pointermove",n=>{n.pointerId===this.fireId&&(n.preventDefault(),this.input.touch.lookDX+=(n.clientX-this.fireLastX)*1.05,this.input.touch.lookDY+=(n.clientY-this.fireLastY)*1.05,this.fireLastX=n.clientX,this.fireLastY=n.clientY)});const e=n=>{n.pointerId===this.fireId&&(this.fireId=null,this.input.touch.fireHeld=!1,t.classList.remove("pressed"),this.checkActive())};t.addEventListener("pointerup",e),t.addEventListener("pointercancel",e),t.addEventListener("lostpointercapture",e)}tapHold(t,e,n){t.addEventListener("pointerdown",r=>{r.preventDefault(),this.touch(r),t.classList.add("pressed"),e()});const s=()=>{t.classList.remove("pressed"),n?.()};t.addEventListener("pointerup",s),t.addEventListener("pointercancel",s),t.addEventListener("pointerleave",s)}bindButtons(){const t=e=>document.getElementById(e);this.tapHold(t("t-jump"),()=>this.input.press("jump")),this.tapHold(t("t-crouch"),()=>{this.input.press("crouch"),this.crouchBtn.classList.toggle("on")}),this.tapHold(t("t-reload"),()=>this.input.press("reload")),this.tapHold(t("t-swap"),()=>this.input.press("swap")),this.tapHold(t("t-frag"),()=>this.input.press("frag")),this.tapHold(t("t-flash"),()=>this.input.press("flash")),this.tapHold(t("t-streak"),()=>this.input.press("streak")),this.tapHold(t("t-pause"),()=>this.onPause?.()),this.adsBtn.addEventListener("pointerdown",e=>{e.preventDefault(),this.touch(e),this.adsOn=!this.adsOn,this.input.touch.adsHeld=this.adsOn,this.adsBtn.classList.toggle("on",this.adsOn)}),this.scoreBtn.addEventListener("pointerdown",e=>{e.preventDefault(),this.touch(e),this.scoreOn=!this.scoreOn,this.scoreBtn.classList.toggle("on",this.scoreOn),this.onScoreToggle?.(this.scoreOn)})}setStreakReady(t,e){this.streakBtn.classList.toggle("ready",t),this.streakBtn.textContent=e>0?`★${e}`:"STREAK"}checkActive(){const t=this.stickId!==null||this.lookId!==null||this.fireId!==null;this.input.touch.active=t||this.input.touch.active}}function S_(i){const t={version:"1.0.0",start(e){return i.debugStart(e??{})},teleport(e,n,s=0){return i.debugTeleport(e,n,s)},damage(e,n,s){return i.debugDamage(e,n,s??{})},score(e,n){return i.debugScore(e,n),i.getState()},finish(){return i.debugFinish()},tick(e=1){return i.debugTick(e)},setSeed(e){return i.setSeed(e),i.getSeed()},getState(){return i.getState()},pause(){i.pause()},resume(){i.resume()}};window.__BLACKLINE=t,document.documentElement.dataset.debug="1"}class b_{constructor(){C(this,"debugEnabled");C(this,"renderer");C(this,"camera");C(this,"world");C(this,"effects");C(this,"audio",new Xv);C(this,"input",new s_);C(this,"viewmodel");C(this,"hud");C(this,"ui");C(this,"touch");C(this,"match",null);C(this,"settings");C(this,"keybinds");C(this,"loopStyleLoadout");C(this,"state","menu");C(this,"composer",null);C(this,"bloomPass",null);C(this,"useBloom",!1);C(this,"envTex",null);C(this,"accumulator",0);C(this,"lastFrame",0);C(this,"menuAngle",1.2);C(this,"ending",!1);C(this,"endTimer",0);C(this,"pendingWinner",null);C(this,"touchScoreOn",!1);C(this,"seedBase",1337);C(this,"matchCounter",0);C(this,"musicStarted",!1);C(this,"tensionAt",0);C(this,"perfFrames",0);C(this,"perfTime",0);C(this,"perfText",null);C(this,"lastQuality","");C(this,"forceTouch");C(this,"frames",0);C(this,"frame",t=>{requestAnimationFrame(this.frame);const e=(t-this.lastFrame)/1e3;this.lastFrame=t;const n=Lt(Number.isFinite(e)?e:0,0,sv);if(this.perfFrames++,this.perfTime+=n,this.perfTime>=.5){const s=this.perfFrames/this.perfTime,r=this.renderer.info.render;this.perfText=`${s.toFixed(0)} FPS · ${(this.perfTime*1e3/this.perfFrames).toFixed(1)} ms
${r.calls} calls · ${(r.triangles/1e3).toFixed(1)}k tris
${this.settings.quality.toUpperCase()} · ${this.state}${this.match?` · ${this.match.match.phase}`:""}`,this.perfFrames=0,this.perfTime=0}this.update(n,t),this.render(n,t)});const t=new URLSearchParams(location.search);this.debugEnabled=t.get("debug")==="1"||!1,this.forceTouch=t.get("touch")==="1",this.settings=jv(),this.keybinds=Qv(),this.loopStyleLoadout=e_()}get loadout(){return this.loopStyleLoadout}getLoadout(){return this.loopStyleLoadout}setLoadout(t){this.loopStyleLoadout=t,n_(t)}setKeybinds(t){this.keybinds={...t},this.input.keybinds=this.keybinds,t_(this.keybinds)}resetSettings(){Object.assign(this.settings,jh())}onSettingsChanged(t=!0){this.applySettings(t)}onUiSound(t){this.audio.init(),this.audio.play(t)}boot(){const t=document.getElementById("stage"),e=new ig({antialias:this.settings.quality!=="low",powerPreference:"high-performance",alpha:!1,stencil:!1});this.renderer=e,e.info.autoReset=!1,e.domElement.id="gl",e.domElement.setAttribute("aria-label","BLACKLINE game view"),t.appendChild(e.domElement),e.toneMapping=za,e.toneMappingExposure=1.28,e.outputColorSpace=Be,e.shadowMap.type=qc,this.camera=new qe(48,window.innerWidth/Math.max(1,window.innerHeight),.06,460),this.world=new zv(this.settings.quality),this.world.scene.add(this.camera),this.effects=new Vv(this.world.scene,this.world.tex,this.settings.quality),this.viewmodel=new a_(this.camera),this.viewmodel.setWeapon("ar"),this.viewmodel.root.visible=!1,this.buildEnvironment(),this.input.attach(e.domElement),this.input.keybinds=this.keybinds,this.input.onGesture=()=>this.onFirstGesture(),this.input.onPointerUnlock=()=>{this.state==="playing"&&this.match&&!this.ending&&!this.input.touchMode&&this.pause()},this.hud=new __,this.ui=new y_(this),this.touch=new M_(this.input,()=>this.settings),this.touch.onPause=()=>{this.state==="playing"&&!this.ending&&this.pause()},this.touch.onScoreToggle=n=>{this.touchScoreOn=n},this.hud.onStreakClick=()=>{this.match&&this.state==="playing"&&this.match.match.phase==="playing"&&this.match.activateStreak(this.match.player)},window.addEventListener("resize",()=>this.onResize()),document.addEventListener("visibilitychange",()=>{document.hidden&&this.state==="playing"&&!this.ending&&this.pause()}),window.addEventListener("pointerdown",()=>this.onFirstGesture(),{passive:!0}),window.addEventListener("keydown",()=>this.onFirstGesture()),this.applySettings(!1),this.onResize(),this.ui.refreshTitle(),this.ui.show("title"),this.debugEnabled&&S_(this),this.lastFrame=performance.now(),requestAnimationFrame(this.frame)}buildEnvironment(){try{const t=new Ea(this.renderer),e=new Ch,n=new ut(new Bs(60,20,12),new Kn({map:this.world.tex.sky,side:De}));e.add(n);const s=t.fromScene(e,.04);this.envTex=s.texture,n.geometry.dispose(),n.material.dispose(),t.dispose()}catch{this.envTex=null}this.world.scene.environmentIntensity=.55}onFirstGesture(){this.audio.init(),this.audio.resume(),!this.musicStarted&&this.audio.ready&&(this.musicStarted=!0,this.audio.startMusic(this.state==="menu"?"menu":"match"),this.audio.startAmbience()),this.applyAudio()}applyAudio(){this.audio.setVolumes({master:this.settings.master,music:this.settings.music,sfx:this.settings.sfx})}applySettings(t=!0){const e=this.settings;e.sensitivity=Lt(e.sensitivity,.2,3),e.fov=Lt(e.fov,_i.min,_i.max),e.master=Lt(e.master,0,1),e.music=Lt(e.music,0,1),e.sfx=Lt(e.sfx,0,1),e.touchOpacity=Lt(e.touchOpacity,.25,1),t&&Jv(e),this.input.keybinds=this.keybinds,this.input.enabled=this.state==="playing",this.applyAudio(),this.touch?.applyOpacity(e.touchOpacity),this.renderer&&this.world&&this.applyQuality()}applyQuality(){const t=this.settings.quality,e=ys[t];this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,e.dprCap)),this.renderer.shadowMap.enabled=e.shadows,this.world.applyQuality(t),this.effects.setLow(t==="low"),this.world.scene.environment=e.env?this.envTex:null,this.useBloom=e.bloom,e.bloom&&(this.composer||(this.composer=new Jg(this.renderer),this.composer.addPass(new Qg(this.world.scene,this.camera)),this.bloomPass=new ts(new tt(window.innerWidth,window.innerHeight),.32,.55,1),this.composer.addPass(this.bloomPass),this.composer.addPass(new nv))),this.lastQuality=t,this.onResize()}onResize(){const t=window.innerWidth,e=window.innerHeight;this.renderer.setSize(t,e),this.composer&&this.composer.setSize(t,e),this.camera.aspect=t/Math.max(1,e),this.camera.updateProjectionMatrix()}makeHooks(){return{onStarted:()=>{this.hud.showBanner("ENGAGE",1.5),this.audio.play("deploy",{gain:.55})},onEnded:t=>{this.pendingWinner=t,this.endTimer=1.25,this.ending=!0,this.input.exitPointerLock(),this.audio.stopTension(),this.touch.setVisible(!1),this.touchScoreOn=!1},onKill:t=>{if(this.hud.addKill(t),t.killer?.isPlayer){const e=t.headshot?125:100;this.hud.popup(`+${e} <b>${t.headshot?"HEADSHOT ELIMINATION":"ELIMINATION"}</b>`,t.headshot?"head":"")}t.victim.isPlayer&&this.audio.duckMusic(.9,1)},onAssist:()=>{this.hud.popup("+50 <b>ASSIST</b>","assist")},onLocalHit:t=>{this.hud.hitmarker(t.head,t.killed,t.armor)},onPlayerDamaged:()=>{},onPlayerDied:()=>{},onPlayerRespawn:()=>{this.hud.showBanner("REDEPLOYED",1.1)},onStreak:t=>this.onStreakEvent(t),onFlashLocal:()=>{}}}onStreakEvent(t){if(t.actor.isPlayer)if(t.kind==="earned"&&t.ids?.length){const e=t.ids.map(n=>n==="uav"?"UAV":"SKYEYE").join(" + ");this.hud.showBanner(`${e} READY — PRESS [X]`,2.2)}else t.kind==="activated"&&t.id?(this.hud.showBanner(`${Na(t.id)} ONLINE`,2),t.id==="skyeye"&&this.audio.play("skyeye_on"),this.audio.duckMusic(.8,.9)):t.kind==="ended"&&t.id&&this.hud.showBanner(`${Na(t.id)} OFFLINE`,1.3)}touchWanted(){return this.forceTouch||this.input.touchMode||this.isTouchDevice()}isTouchDevice(){try{return window.matchMedia("(pointer: coarse)").matches||(navigator.maxTouchPoints??0)>0||"ontouchstart"in window}catch{return!1}}startMatch(t={}){this.onFirstGesture(),this.match&&(this.match.dispose(),this.match=null),this.effects.reset(),this.input.clear(),this.hud.resetMatch(),this.ending=!1,this.endTimer=0,this.pendingWinner=null,this.touchScoreOn=!1;const e=t.seed??this.seedBase+this.matchCounter++*7919,n=t.difficulty??this.settings.difficulty,s=t.loadout??this.loopStyleLoadout;this.match=new m_({world:this.world,effects:this.effects,audio:this.audio,input:this.input,viewmodel:this.viewmodel,settings:this.settings,hooks:this.makeHooks(),difficulty:n,loadout:s,seed:e,deploySec:t.skipCountdown?.2:Ye.deploySec,killsToWin:t.killsToWin,durationSec:t.durationSec}),this.state="playing",this.accumulator=0,this.lastFrame=performance.now(),this.viewmodel.setWeapon(s.primary),this.viewmodel.reset(),this.input.enabled=!0,this.hud.show(!0),this.ui.hideAll();const r=this.touchWanted();document.body.classList.toggle("touch-mode",r),this.touch.setVisible(r),this.audio.startMusic("match"),this.audio.startAmbience(),this.audio.setTension(.2),this.audio.play("deploy",{gain:.7}),r||this.input.requestPointerLock()}onDeploy(){this.startMatch({})}onRematch(){this.startMatch({})}onQuit(){this.quitToTitle()}pause(){this.state!=="playing"||!this.match||this.match.match.phase!=="ended"&&(this.state="paused",this.input.enabled=!1,this.input.clear(),this.touch.setVisible(!1),this.input.exitPointerLock(),this.ui.refreshPause(this.match.match),this.ui.show("pause"),this.audio.duckMusic(.6,.8))}onResume(){this.resume()}resume(){this.state!=="paused"||!this.match||(this.state="playing",this.accumulator=0,this.lastFrame=performance.now(),this.ui.hideAll(),this.input.enabled=!0,this.input.clear(),this.touch.setVisible(this.touchWanted()),this.audio.resume(),this.input.requestPointerLock())}quitToTitle(){this.match&&(this.match.dispose(),this.match=null),this.ending=!1,this.endTimer=0,this.pendingWinner=null,this.effects.reset(),this.state="menu",this.input.enabled=!1,this.input.clear(),this.input.exitPointerLock(),this.hud.show(!1),this.touch.setVisible(!1),this.viewmodel.root.visible=!1,document.body.classList.remove("touch-mode"),this.ui.refreshTitle(),this.ui.show("title"),this.camera.fov=48,this.camera.updateProjectionMatrix(),this.audio.startMusic("menu"),this.audio.setTension(0),this.audio.stopAmbience()}showResult(){if(!this.match)return;this.state="result",this.input.enabled=!1,this.input.clear(),this.touch.setVisible(!1),this.hud.show(!1),this.ui.refreshResult(this.match.match,0),this.ui.show("result");const t=this.match.match.winner;this.audio.play(t===0?"victory":"defeat",{gain:.9}),this.audio.duckMusic(1,1.6)}update(t,e){this.audio.update(t);const n=this.match;if(n){if(this.state==="playing"&&this.input.pressed.has("pause")&&(this.input.pressed.delete("pause"),!this.ending)){this.pause();return}if(this.state==="playing"&&!this.ending){this.accumulator+=t;let s=0;for(;this.accumulator>=An&&s<Uo&&(n.step(An),this.accumulator-=An,s++,!this.ending););if(s>=Uo&&(this.accumulator=0),e-this.tensionAt>400){this.tensionAt=e;const r=n.match,o=Math.max(1,r.scores[0]+r.scores[1]),a=1-Math.abs(r.scores[0]-r.scores[1])/o,l=1-Lt(r.timeLeft/r.durationSec,0,1);this.audio.setTension(Lt(.25+a*.45+l*.3,0,1))}this.match&&this.match.player.streak.queue.length>0?this.touch.setStreakReady(this.match.player.streak.canActivate(),this.match.player.streak.queue.length):this.touch.setStreakReady(!1,0)}if(this.ending&&this.state==="playing"){this.accumulator+=t;let s=0;for(;this.accumulator>=An&&s<Uo;)n.step(An),this.accumulator-=An,s++;this.endTimer-=t,this.endTimer<=0&&this.showResult()}}}render(t,e){const n=this.camera,s=this.match,r=e*.001;if(s&&this.state!=="menu"){const o=this.state==="playing"?Lt(this.accumulator/An,0,1):1;s.syncVisual(t,o,r,n);const a=s.player;if(this.effects.update(t),this.world.update(t,n.position),this.audio.setListener(n.position,a.yaw),this.state==="playing"){const l=this.keybinds,c=(this.input.keys.has(l.scoreboard)||this.touchScoreOn)&&!this.ending,h=this.settings.showFps||this.debugEnabled?this.perfText:null;this.hud.update(s,t,c,h,e)}}else{this.menuAngle+=t*.055;const o=25.5+Math.sin(this.menuAngle*.7)*2.5;n.position.set(Math.cos(this.menuAngle)*o,8.4+Math.sin(this.menuAngle*.5)*1.2,Math.sin(this.menuAngle)*o*.84),n.lookAt(0,1.7,0),Math.abs(n.fov-48)>.01&&(n.fov=48,n.updateProjectionMatrix()),this.world.update(t,n.position),this.effects.update(0),this.audio.setListener(n.position,0)}this.renderer.info.reset(),this.useBloom&&this.composer?this.composer.render():this.renderer.render(this.world.scene,n),this.frames++,this.pendingWinner,this.lastQuality}debugStart(t){return this.startMatch(t),this.getState()}debugTeleport(t,e,n=0){return this.match?(this.match.debugTeleport(t,e,n),!0):!1}debugDamage(t,e,n={}){return this.match?(this.match.debugDamage(t,e,n),!0):!1}debugScore(t,e){this.match?.debugScore(t,e)}debugFinish(){return this.match?(this.match.debugFinish(),!0):!1}debugTick(t){const e=performance.now();if(!this.match)return this.update(1/60,e+t*1e3),this.render(1/60,e+t*1e3),this.getState();const n=Math.max(1,Math.min(60*240,Math.floor(t*60)));for(let s=0;s<n&&(this.update(An,e+s*16.6),this.state==="playing");s++);return this.render(1/60,e+n*16.6),this.getState()}setSeed(t){this.seedBase=Math.floor(t)>>>0,this.matchCounter=0}getSeed(){return this.seedBase}getState(){const t=this.match,e=this.renderer?this.renderer.info.render:{calls:0,triangles:0},n={ready:!0,state:this.state,debug:this.debugEnabled,quality:this.settings.quality,touchMode:this.touchWanted(),pointerLocked:this.input.pointerLocked,dragMode:this.input.dragMode,fps:this.perfText?parseFloat(this.perfText):null,drawCalls:e.calls,triangles:e.triangles,frames:this.frames};if(!t)return{...n,matchPhase:"none"};const s=t.player,r=me[s.weapon];return{...n,matchPhase:t.match.phase,winner:t.match.winner,scores:[t.match.scores[0],t.match.scores[1]],killsToWin:t.match.killsToWin,timeLeft:t.match.timeLeft,countdown:t.match.countdown,simTime:t.now,hitstop:t.hitstopT,ending:this.ending,player:{x:s.x,y:s.y,z:s.z,layer:s.y>2.4?1:0,yaw:s.yaw,pitch:s.pitch,hp:s.hp,alive:s.alive,grounded:s.grounded,crouch:s.crouch,sprinting:s.sprinting,ads:s.adsT>.5,weapon:s.weapon,weaponName:r.name,mag:s.mag,reserve:s.reserve,reloading:s.reloading,frags:s.frags,flashes:s.flashes,altWeapon:s.altWeapon,kills:s.kills,deaths:s.deaths,assists:s.assists,protected:t.now<s.protectedUntil,respawnIn:s.alive?0:Math.max(0,s.respawnAt-t.now),blind:t.playerBlindAlpha(),streak:{points:s.streak.points,progressUav:s.streak.progressTo("uav"),progressSkyeye:s.streak.progressTo("skyeye"),queue:[...s.streak.queue],active:s.streak.active?{id:s.streak.active.id,remaining:Math.max(0,s.streak.active.endsAt-t.now)}:null,revealUntil:s.streak.revealUntil}},bots:t.actors.filter(o=>!o.isPlayer).map(o=>({id:o.id,name:o.name,team:o.team,alive:o.alive,hp:o.hp,x:o.x,y:o.y,z:o.z,layer:o.y>2.4?1:0,state:o.bot?.state??"none",role:o.bot?.role??"none",targetId:o.bot?.targetId??null,pathLen:o.bot?.path?.length??0,kills:o.kills,deaths:o.deaths,blocked:t.now<(o.bot?.blindUntil??0)})),combatants:t.match.combatants.map(o=>({...o})),board:[t.match.board(0).map(o=>({...o})),t.match.board(1).map(o=>({...o}))],recentKills:t.match.recentKills.map(o=>({...o})),actorsWithViews:t.actors.filter(o=>o.view).length,pendingShots:t.actors.reduce((o,a)=>o+a.mag,0),damageDirs:t.damageDirs.length}}}const Xc=document.getElementById("app");try{new b_().boot(),Xc.dataset.boot="ok"}catch(i){Xc.dataset.boot="error";const t=document.createElement("pre");throw t.style.cssText="position:fixed;inset:0;z-index:9999;background:#07090b;color:#e9e5db;padding:24px;font:14px monospace;white-space:pre-wrap;",t.textContent=`BLACKLINE failed to boot.
${String(i)}
${i instanceof Error?i.stack??"":""}`,document.body.appendChild(t),i}
