(()=>{var mf=0,Rh=1,gf=2;var Hu=1,Fl=2,ei=3,Ei=0,Ge=1,Rn=2,bi=0,Ts=1,Ch=2,Ih=3,Ph=4,xf=5,Vi=100,_f=101,vf=102,yf=103,Mf=104,bf=200,Sf=201,Ef=202,wf=203,uc=204,dc=205,Tf=206,Af=207,Rf=208,Cf=209,If=210,Pf=211,Lf=212,Df=213,Uf=214,fc=0,pc=1,mc=2,Is=3,gc=4,xc=5,_c=6,vc=7,Vu=0,Nf=1,Ff=2,Si=0,kf=1,Of=2,zf=3,Fr=4,Bf=5,Hf=6,Vf=7;var Gu=300,Ps=301,Ls=302,yc=303,Mc=304,ro=306,wr=1e3,Wi=1001,bc=1002,dn=1003,Gf=1004;var Yr=1005;var kn=1006,Po=1007;var ii=1008;var ai=1009,Wu=1010,Xu=1011,Tr=1012,kl=1013,Xi=1014,On=1015,kr=1016,Ol=1017,zl=1018,Ds=1020,qu=35902,Yu=1021,$u=1022,In=1023,Zu=1024,Ju=1025,As=1026,Us=1027,Bl=1028,Hl=1029,Ku=1030,Vl=1031;var Gl=1033,Ea=33776,wa=33777,Ta=33778,Aa=33779,Sc=35840,Ec=35841,wc=35842,Tc=35843,Ac=36196,Rc=37492,Cc=37496,Ic=37808,Pc=37809,Lc=37810,Dc=37811,Uc=37812,Nc=37813,Fc=37814,kc=37815,Oc=37816,zc=37817,Bc=37818,Hc=37819,Vc=37820,Gc=37821,Ra=36492,Wc=36494,Xc=36495,ju=36283,qc=36284,Yc=36285,$c=36286;var Ca=2300,Zc=2301,Lo=2302,Lh=2400,Dh=2401,Uh=2402;var Wf=3200,Xf=3201;var Qu=0,qf=1,yi="",Ie="srgb",Gs="srgb-linear",ao="linear",ge="srgb";var rs=7680;var Nh=519,Yf=512,$f=513,Zf=514,td=515,Jf=516,Kf=517,jf=518,Qf=519,Jc=35044;var Fh="300 es",si=2e3,Ia=2001,wi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},$e=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],kh=1234567,vr=Math.PI/180,Ns=180/Math.PI;function zn(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return($e[i&255]+$e[i>>8&255]+$e[i>>16&255]+$e[i>>24&255]+"-"+$e[t&255]+$e[t>>8&255]+"-"+$e[t>>16&15|64]+$e[t>>24&255]+"-"+$e[e&63|128]+$e[e>>8&255]+"-"+$e[e>>16&255]+$e[e>>24&255]+$e[n&255]+$e[n>>8&255]+$e[n>>16&255]+$e[n>>24&255]).toLowerCase()}function ze(i,t,e){return Math.max(t,Math.min(e,i))}function Wl(i,t){return(i%t+t)%t}function tp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function ep(i,t,e){return i!==t?(e-i)/(t-i):0}function yr(i,t,e){return(1-e)*i+e*t}function np(i,t,e,n){return yr(i,t,1-Math.exp(-e*n))}function ip(i,t=1){return t-Math.abs(Wl(i,t*2)-t)}function sp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function rp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function ap(i,t){return i+Math.floor(Math.random()*(t-i+1))}function op(i,t){return i+Math.random()*(t-i)}function cp(i){return i*(.5-Math.random())}function lp(i){i!==void 0&&(kh=i);let t=kh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function hp(i){return i*vr}function up(i){return i*Ns}function dp(i){return(i&i-1)===0&&i!==0}function fp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function pp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function mp(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+n)/2),h=a((t+n)/2),d=r((t-n)/2),f=a((t-n)/2),m=r((n-t)/2),g=a((n-t)/2);switch(s){case"XYX":i.set(o*h,c*d,c*f,o*l);break;case"YZY":i.set(c*f,o*h,c*d,o*l);break;case"ZXZ":i.set(c*d,c*f,o*h,o*l);break;case"XZX":i.set(o*h,c*g,c*m,o*l);break;case"YXY":i.set(c*m,o*h,c*g,o*l);break;case"ZYZ":i.set(c*g,c*m,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Cn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function pe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Xl={DEG2RAD:vr,RAD2DEG:Ns,generateUUID:zn,clamp:ze,euclideanModulo:Wl,mapLinear:tp,inverseLerp:ep,lerp:yr,damp:np,pingpong:ip,smoothstep:sp,smootherstep:rp,randInt:ap,randFloat:op,randFloatSpread:cp,seededRandom:lp,degToRad:hp,radToDeg:up,isPowerOfTwo:dp,ceilPowerOfTwo:fp,floorPowerOfTwo:pp,setQuaternionFromProperEuler:mp,normalize:pe,denormalize:Cn},ut=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ze(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Kt=class i{constructor(t,e,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],d=n[7],f=n[2],m=n[5],g=n[8],x=s[0],p=s[3],u=s[6],v=s[1],_=s[4],y=s[7],A=s[2],C=s[5],R=s[8];return r[0]=a*x+o*v+c*A,r[3]=a*p+o*_+c*C,r[6]=a*u+o*y+c*R,r[1]=l*x+h*v+d*A,r[4]=l*p+h*_+d*C,r[7]=l*u+h*y+d*R,r[2]=f*x+m*v+g*A,r[5]=f*p+m*_+g*C,r[8]=f*u+m*y+g*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=h*a-o*l,f=o*c-h*r,m=l*r-a*c,g=e*d+n*f+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=d*x,t[1]=(s*l-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=f*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-o*e)*x,t[6]=m*x,t[7]=(n*c-l*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Do.makeScale(t,e)),this}rotate(t){return this.premultiply(Do.makeRotation(-t)),this}translate(t,e){return this.premultiply(Do.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Do=new Kt;function ed(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Pa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function gp(){let i=Pa("canvas");return i.style.display="block",i}var Oh={};function xr(i){i in Oh||(Oh[i]=!0,console.warn(i))}function xp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function _p(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function vp(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ae={enabled:!0,workingColorSpace:Gs,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ge&&(i.r=ri(i.r),i.g=ri(i.g),i.b=ri(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ge&&(i.r=Rs(i.r),i.g=Rs(i.g),i.b=Rs(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===yi?ao:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function ri(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Rs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var zh=[.64,.33,.3,.6,.15,.06],Bh=[.2126,.7152,.0722],Hh=[.3127,.329],Vh=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gh=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ae.define({[Gs]:{primaries:zh,whitePoint:Hh,transfer:ao,toXYZ:Vh,fromXYZ:Gh,luminanceCoefficients:Bh,workingColorSpaceConfig:{unpackColorSpace:Ie},outputColorSpaceConfig:{drawingBufferColorSpace:Ie}},[Ie]:{primaries:zh,whitePoint:Hh,transfer:ge,toXYZ:Vh,fromXYZ:Gh,luminanceCoefficients:Bh,outputColorSpaceConfig:{drawingBufferColorSpace:Ie}}});var as,Kc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{as===void 0&&(as=Pa("canvas")),as.width=t.width,as.height=t.height;let n=as.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=as}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Pa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ri(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ri(e[n]/255)*255):e[n]=ri(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},yp=0,La=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=zn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Uo(s[a].image)):r.push(Uo(s[a]))}else r=Uo(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Uo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Kc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Mp=0,sn=class i extends wi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Wi,s=Wi,r=kn,a=ii,o=In,c=ai,l=i.DEFAULT_ANISOTROPY,h=yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=zn(),this.name="",this.source=new La(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Gu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case wr:t.x=t.x-Math.floor(t.x);break;case Wi:t.x=t.x<0?0:1;break;case bc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case wr:t.y=t.y-Math.floor(t.y);break;case Wi:t.y=t.y<0?0:1;break;case bc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=Gu;sn.DEFAULT_ANISOTROPY=1;var xe=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],d=c[8],f=c[1],m=c[5],g=c[9],x=c[2],p=c[6],u=c[10];if(Math.abs(h-f)<.01&&Math.abs(d-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+x)<.1&&Math.abs(g+p)<.1&&Math.abs(l+m+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(l+1)/2,y=(m+1)/2,A=(u+1)/2,C=(h+f)/4,R=(d+x)/4,I=(g+p)/4;return _>y&&_>A?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=C/n,r=R/n):y>A?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=C/s,r=I/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=R/r,s=I/r),this.set(n,s,r,e),this}let v=Math.sqrt((p-g)*(p-g)+(d-x)*(d-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(d-x)/v,this.z=(f-h)/v,this.w=Math.acos((l+m+u-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},jc=class extends wi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new xe(0,0,t,e),this.scissorTest=!1,this.viewport=new xe(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new sn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new La(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},oi=class extends jc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Da=class extends sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Qc=class extends sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _n=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3],f=r[a+0],m=r[a+1],g=r[a+2],x=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(o===1){t[e+0]=f,t[e+1]=m,t[e+2]=g,t[e+3]=x;return}if(d!==x||c!==f||l!==m||h!==g){let p=1-o,u=c*f+l*m+h*g+d*x,v=u>=0?1:-1,_=1-u*u;if(_>Number.EPSILON){let A=Math.sqrt(_),C=Math.atan2(A,u*v);p=Math.sin(p*C)/A,o=Math.sin(o*C)/A}let y=o*v;if(c=c*p+f*y,l=l*p+m*y,h=h*p+g*y,d=d*p+x*y,p===1-o){let A=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=A,l*=A,h*=A,d*=A}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=r[a],f=r[a+1],m=r[a+2],g=r[a+3];return t[e]=o*g+h*d+c*m-l*f,t[e+1]=c*g+h*f+l*d-o*m,t[e+2]=l*g+h*m+o*f-c*d,t[e+3]=h*g-o*d-c*f-l*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),d=o(r/2),f=c(n/2),m=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=f*h*d+l*m*g,this._y=l*m*d-f*h*g,this._z=l*h*g+f*m*d,this._w=l*h*d-f*m*g;break;case"YXZ":this._x=f*h*d+l*m*g,this._y=l*m*d-f*h*g,this._z=l*h*g-f*m*d,this._w=l*h*d+f*m*g;break;case"ZXY":this._x=f*h*d-l*m*g,this._y=l*m*d+f*h*g,this._z=l*h*g+f*m*d,this._w=l*h*d-f*m*g;break;case"ZYX":this._x=f*h*d-l*m*g,this._y=l*m*d+f*h*g,this._z=l*h*g-f*m*d,this._w=l*h*d+f*m*g;break;case"YZX":this._x=f*h*d+l*m*g,this._y=l*m*d+f*h*g,this._z=l*h*g-f*m*d,this._w=l*h*d-f*m*g;break;case"XZY":this._x=f*h*d-l*m*g,this._y=l*m*d-f*h*g,this._z=l*h*g+f*m*d,this._w=l*h*d+f*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],d=e[10],f=n+o+d;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(h-c)*m,this._y=(r-l)*m,this._z=(a-s)*m}else if(n>o&&n>d){let m=2*Math.sqrt(1+n-o-d);this._w=(h-c)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+l)/m}else if(o>d){let m=2*Math.sqrt(1+o-n-d);this._w=(r-l)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(c+h)/m}else{let m=2*Math.sqrt(1+d-n-o);this._w=(a-s)/m,this._x=(r+l)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ze(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let m=1-e;return this._w=m*a+e*this._w,this._x=m*n+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),d=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=a*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Wh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Wh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+c*l+a*d-o*h,this.y=n+c*h+o*l-r*d,this.z=s+c*d+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return No.copy(this).projectOnVector(t),this.sub(No)}reflect(t){return this.sub(No.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ze(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},No=new U,Wh=new _n,fn=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(wn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(wn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=wn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,wn):wn.fromBufferAttribute(r,a),wn.applyMatrix4(t.matrixWorld),this.expandByPoint(wn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),$r.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),$r.copy(n.boundingBox)),$r.applyMatrix4(t.matrixWorld),this.union($r)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,wn),wn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(or),Zr.subVectors(this.max,or),os.subVectors(t.a,or),cs.subVectors(t.b,or),ls.subVectors(t.c,or),pi.subVectors(cs,os),mi.subVectors(ls,cs),Ni.subVectors(os,ls);let e=[0,-pi.z,pi.y,0,-mi.z,mi.y,0,-Ni.z,Ni.y,pi.z,0,-pi.x,mi.z,0,-mi.x,Ni.z,0,-Ni.x,-pi.y,pi.x,0,-mi.y,mi.x,0,-Ni.y,Ni.x,0];return!Fo(e,os,cs,ls,Zr)||(e=[1,0,0,0,1,0,0,0,1],!Fo(e,os,cs,ls,Zr))?!1:(Jr.crossVectors(pi,mi),e=[Jr.x,Jr.y,Jr.z],Fo(e,os,cs,ls,Zr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,wn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(wn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Jn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Jn=[new U,new U,new U,new U,new U,new U,new U,new U],wn=new U,$r=new fn,os=new U,cs=new U,ls=new U,pi=new U,mi=new U,Ni=new U,or=new U,Zr=new U,Jr=new U,Fi=new U;function Fo(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Fi.fromArray(i,r);let o=s.x*Math.abs(Fi.x)+s.y*Math.abs(Fi.y)+s.z*Math.abs(Fi.z),c=t.dot(Fi),l=e.dot(Fi),h=n.dot(Fi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var bp=new fn,cr=new U,ko=new U,Ti=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):bp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;cr.subVectors(t,this.center);let e=cr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(cr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ko.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(cr.copy(t.center).add(ko)),this.expandByPoint(cr.copy(t.center).sub(ko))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Kn=new U,Oo=new U,Kr=new U,gi=new U,zo=new U,jr=new U,Bo=new U,Ua=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Kn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Kn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Kn.copy(this.origin).addScaledVector(this.direction,e),Kn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Oo.copy(t).add(e).multiplyScalar(.5),Kr.copy(e).sub(t).normalize(),gi.copy(this.origin).sub(Oo);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Kr),o=gi.dot(this.direction),c=-gi.dot(Kr),l=gi.lengthSq(),h=Math.abs(1-a*a),d,f,m,g;if(h>0)if(d=a*c-o,f=a*o-c,g=r*h,d>=0)if(f>=-g)if(f<=g){let x=1/h;d*=x,f*=x,m=d*(d+a*f+2*o)+f*(a*d+f+2*c)+l}else f=r,d=Math.max(0,-(a*f+o)),m=-d*d+f*(f+2*c)+l;else f=-r,d=Math.max(0,-(a*f+o)),m=-d*d+f*(f+2*c)+l;else f<=-g?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-c),r),m=-d*d+f*(f+2*c)+l):f<=g?(d=0,f=Math.min(Math.max(-r,-c),r),m=f*(f+2*c)+l):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-c),r),m=-d*d+f*(f+2*c)+l);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),m=-d*d+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Oo).addScaledVector(Kr,f),m}intersectSphere(t,e){Kn.subVectors(t.center,this.origin);let n=Kn.dot(this.direction),s=Kn.dot(Kn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-f.z)*d,c=(t.max.z-f.z)*d):(o=(t.max.z-f.z)*d,c=(t.min.z-f.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Kn)!==null}intersectTriangle(t,e,n,s,r){zo.subVectors(e,t),jr.subVectors(n,t),Bo.crossVectors(zo,jr);let a=this.direction.dot(Bo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;gi.subVectors(this.origin,t);let c=o*this.direction.dot(jr.crossVectors(gi,jr));if(c<0)return null;let l=o*this.direction.dot(zo.cross(gi));if(l<0||c+l>a)return null;let h=-o*gi.dot(Bo);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},oe=class i{constructor(t,e,n,s,r,a,o,c,l,h,d,f,m,g,x,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,d,f,m,g,x,p)}set(t,e,n,s,r,a,o,c,l,h,d,f,m,g,x,p){let u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=s,u[1]=r,u[5]=a,u[9]=o,u[13]=c,u[2]=l,u[6]=h,u[10]=d,u[14]=f,u[3]=m,u[7]=g,u[11]=x,u[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/hs.setFromMatrixColumn(t,0).length(),r=1/hs.setFromMatrixColumn(t,1).length(),a=1/hs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=a*h,m=a*d,g=o*h,x=o*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=m+g*l,e[5]=f-x*l,e[9]=-o*c,e[2]=x-f*l,e[6]=g+m*l,e[10]=a*c}else if(t.order==="YXZ"){let f=c*h,m=c*d,g=l*h,x=l*d;e[0]=f+x*o,e[4]=g*o-m,e[8]=a*l,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=m*o-g,e[6]=x+f*o,e[10]=a*c}else if(t.order==="ZXY"){let f=c*h,m=c*d,g=l*h,x=l*d;e[0]=f-x*o,e[4]=-a*d,e[8]=g+m*o,e[1]=m+g*o,e[5]=a*h,e[9]=x-f*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let f=a*h,m=a*d,g=o*h,x=o*d;e[0]=c*h,e[4]=g*l-m,e[8]=f*l+x,e[1]=c*d,e[5]=x*l+f,e[9]=m*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let f=a*c,m=a*l,g=o*c,x=o*l;e[0]=c*h,e[4]=x-f*d,e[8]=g*d+m,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=m*d+g,e[10]=f-x*d}else if(t.order==="XZY"){let f=a*c,m=a*l,g=o*c,x=o*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=f*d+x,e[5]=a*h,e[9]=m*d-g,e[2]=g*d-m,e[6]=o*h,e[10]=x*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Sp,t,Ep)}lookAt(t,e,n){let s=this.elements;return hn.subVectors(t,e),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),xi.crossVectors(n,hn),xi.lengthSq()===0&&(Math.abs(n.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),xi.crossVectors(n,hn)),xi.normalize(),Qr.crossVectors(hn,xi),s[0]=xi.x,s[4]=Qr.x,s[8]=hn.x,s[1]=xi.y,s[5]=Qr.y,s[9]=hn.y,s[2]=xi.z,s[6]=Qr.z,s[10]=hn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],d=n[5],f=n[9],m=n[13],g=n[2],x=n[6],p=n[10],u=n[14],v=n[3],_=n[7],y=n[11],A=n[15],C=s[0],R=s[4],I=s[8],S=s[12],M=s[1],T=s[5],F=s[9],O=s[13],k=s[2],Y=s[6],W=s[10],G=s[14],D=s[3],j=s[7],ht=s[11],gt=s[15];return r[0]=a*C+o*M+c*k+l*D,r[4]=a*R+o*T+c*Y+l*j,r[8]=a*I+o*F+c*W+l*ht,r[12]=a*S+o*O+c*G+l*gt,r[1]=h*C+d*M+f*k+m*D,r[5]=h*R+d*T+f*Y+m*j,r[9]=h*I+d*F+f*W+m*ht,r[13]=h*S+d*O+f*G+m*gt,r[2]=g*C+x*M+p*k+u*D,r[6]=g*R+x*T+p*Y+u*j,r[10]=g*I+x*F+p*W+u*ht,r[14]=g*S+x*O+p*G+u*gt,r[3]=v*C+_*M+y*k+A*D,r[7]=v*R+_*T+y*Y+A*j,r[11]=v*I+_*F+y*W+A*ht,r[15]=v*S+_*O+y*G+A*gt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],d=t[6],f=t[10],m=t[14],g=t[3],x=t[7],p=t[11],u=t[15];return g*(+r*c*d-s*l*d-r*o*f+n*l*f+s*o*m-n*c*m)+x*(+e*c*m-e*l*f+r*a*f-s*a*m+s*l*h-r*c*h)+p*(+e*l*d-e*o*m-r*a*d+n*a*m+r*o*h-n*l*h)+u*(-s*o*h-e*c*d+e*o*f+s*a*d-n*a*f+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=t[9],f=t[10],m=t[11],g=t[12],x=t[13],p=t[14],u=t[15],v=d*p*l-x*f*l+x*c*m-o*p*m-d*c*u+o*f*u,_=g*f*l-h*p*l-g*c*m+a*p*m+h*c*u-a*f*u,y=h*x*l-g*d*l+g*o*m-a*x*m-h*o*u+a*d*u,A=g*d*c-h*x*c-g*o*f+a*x*f+h*o*p-a*d*p,C=e*v+n*_+s*y+r*A;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/C;return t[0]=v*R,t[1]=(x*f*r-d*p*r-x*s*m+n*p*m+d*s*u-n*f*u)*R,t[2]=(o*p*r-x*c*r+x*s*l-n*p*l-o*s*u+n*c*u)*R,t[3]=(d*c*r-o*f*r-d*s*l+n*f*l+o*s*m-n*c*m)*R,t[4]=_*R,t[5]=(h*p*r-g*f*r+g*s*m-e*p*m-h*s*u+e*f*u)*R,t[6]=(g*c*r-a*p*r-g*s*l+e*p*l+a*s*u-e*c*u)*R,t[7]=(a*f*r-h*c*r+h*s*l-e*f*l-a*s*m+e*c*m)*R,t[8]=y*R,t[9]=(g*d*r-h*x*r-g*n*m+e*x*m+h*n*u-e*d*u)*R,t[10]=(a*x*r-g*o*r+g*n*l-e*x*l-a*n*u+e*o*u)*R,t[11]=(h*o*r-a*d*r-h*n*l+e*d*l+a*n*m-e*o*m)*R,t[12]=A*R,t[13]=(h*x*s-g*d*s+g*n*f-e*x*f-h*n*p+e*d*p)*R,t[14]=(g*o*s-a*x*s-g*n*c+e*x*c+a*n*p-e*o*p)*R,t[15]=(a*d*s-h*o*s+h*n*c-e*d*c-a*n*f+e*o*f)*R,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,d=o+o,f=r*l,m=r*h,g=r*d,x=a*h,p=a*d,u=o*d,v=c*l,_=c*h,y=c*d,A=n.x,C=n.y,R=n.z;return s[0]=(1-(x+u))*A,s[1]=(m+y)*A,s[2]=(g-_)*A,s[3]=0,s[4]=(m-y)*C,s[5]=(1-(f+u))*C,s[6]=(p+v)*C,s[7]=0,s[8]=(g+_)*R,s[9]=(p-v)*R,s[10]=(1-(f+x))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=hs.set(s[0],s[1],s[2]).length(),a=hs.set(s[4],s[5],s[6]).length(),o=hs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Tn.copy(this);let l=1/r,h=1/a,d=1/o;return Tn.elements[0]*=l,Tn.elements[1]*=l,Tn.elements[2]*=l,Tn.elements[4]*=h,Tn.elements[5]*=h,Tn.elements[6]*=h,Tn.elements[8]*=d,Tn.elements[9]*=d,Tn.elements[10]*=d,e.setFromRotationMatrix(Tn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=si){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),m,g;if(o===si)m=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Ia)m=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=si){let c=this.elements,l=1/(e-t),h=1/(n-s),d=1/(a-r),f=(e+t)*l,m=(n+s)*h,g,x;if(o===si)g=(a+r)*d,x=-2*d;else if(o===Ia)g=r*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},hs=new U,Tn=new oe,Sp=new U(0,0,0),Ep=new U(1,1,1),xi=new U,Qr=new U,hn=new U,Xh=new oe,qh=new _n,Bn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],d=s[2],f=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ze(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ze(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ze(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Xh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Xh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return qh.setFromEuler(this),this.setFromQuaternion(qh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Bn.DEFAULT_ORDER="XYZ";var Na=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},wp=0,Yh=new U,us=new _n,jn=new oe,ta=new U,lr=new U,Tp=new U,Ap=new _n,$h=new U(1,0,0),Zh=new U(0,1,0),Jh=new U(0,0,1),Kh={type:"added"},Rp={type:"removed"},ds={type:"childadded",child:null},Ho={type:"childremoved",child:null},le=class i extends wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=zn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new U,e=new Bn,n=new _n,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new oe},normalMatrix:{value:new Kt}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Na,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return us.setFromAxisAngle(t,e),this.quaternion.multiply(us),this}rotateOnWorldAxis(t,e){return us.setFromAxisAngle(t,e),this.quaternion.premultiply(us),this}rotateX(t){return this.rotateOnAxis($h,t)}rotateY(t){return this.rotateOnAxis(Zh,t)}rotateZ(t){return this.rotateOnAxis(Jh,t)}translateOnAxis(t,e){return Yh.copy(t).applyQuaternion(this.quaternion),this.position.add(Yh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis($h,t)}translateY(t){return this.translateOnAxis(Zh,t)}translateZ(t){return this.translateOnAxis(Jh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(jn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ta.copy(t):ta.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),lr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?jn.lookAt(lr,ta,this.up):jn.lookAt(ta,lr,this.up),this.quaternion.setFromRotationMatrix(jn),s&&(jn.extractRotation(s.matrixWorld),us.setFromRotationMatrix(jn),this.quaternion.premultiply(us.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Kh),ds.child=t,this.dispatchEvent(ds),ds.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Rp),Ho.child=t,this.dispatchEvent(Ho),Ho.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),jn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),jn.multiply(t.parent.matrixWorld)),t.applyMatrix4(jn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Kh),ds.child=t,this.dispatchEvent(ds),ds.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,t,Tp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,Ap,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),d=a(t.shapes),f=a(t.skeletons),m=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};le.DEFAULT_UP=new U(0,1,0);le.DEFAULT_MATRIX_AUTO_UPDATE=!0;le.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var An=new U,Qn=new U,Vo=new U,ti=new U,fs=new U,ps=new U,jh=new U,Go=new U,Wo=new U,Xo=new U,qo=new xe,Yo=new xe,$o=new xe,Mi=class i{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),An.subVectors(t,e),s.cross(An);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){An.subVectors(s,e),Qn.subVectors(n,e),Vo.subVectors(t,e);let a=An.dot(An),o=An.dot(Qn),c=An.dot(Vo),l=Qn.dot(Qn),h=Qn.dot(Vo),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let f=1/d,m=(l*c-o*h)*f,g=(a*h-o*c)*f;return r.set(1-m-g,g,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ti)===null?!1:ti.x>=0&&ti.y>=0&&ti.x+ti.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,ti)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ti.x),c.addScaledVector(a,ti.y),c.addScaledVector(o,ti.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return qo.setScalar(0),Yo.setScalar(0),$o.setScalar(0),qo.fromBufferAttribute(t,e),Yo.fromBufferAttribute(t,n),$o.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(qo,r.x),a.addScaledVector(Yo,r.y),a.addScaledVector($o,r.z),a}static isFrontFacing(t,e,n,s){return An.subVectors(n,e),Qn.subVectors(t,e),An.cross(Qn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return An.subVectors(this.c,this.b),Qn.subVectors(this.a,this.b),An.cross(Qn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;fs.subVectors(s,n),ps.subVectors(r,n),Go.subVectors(t,n);let c=fs.dot(Go),l=ps.dot(Go);if(c<=0&&l<=0)return e.copy(n);Wo.subVectors(t,s);let h=fs.dot(Wo),d=ps.dot(Wo);if(h>=0&&d<=h)return e.copy(s);let f=c*d-h*l;if(f<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(fs,a);Xo.subVectors(t,r);let m=fs.dot(Xo),g=ps.dot(Xo);if(g>=0&&m<=g)return e.copy(r);let x=m*l-c*g;if(x<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(n).addScaledVector(ps,o);let p=h*g-m*d;if(p<=0&&d-h>=0&&m-g>=0)return jh.subVectors(r,s),o=(d-h)/(d-h+(m-g)),e.copy(s).addScaledVector(jh,o);let u=1/(p+x+f);return a=x*u,o=f*u,e.copy(n).addScaledVector(fs,a).addScaledVector(ps,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},nd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_i={h:0,s:0,l:0},ea={h:0,s:0,l:0};function Zo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Bt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ie){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,ae.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ae.workingColorSpace){if(t=Wl(t,1),e=ze(e,0,1),n=ze(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Zo(a,r,t+1/3),this.g=Zo(a,r,t),this.b=Zo(a,r,t-1/3)}return ae.toWorkingColorSpace(this,s),this}setStyle(t,e=Ie){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ie){let n=nd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ri(t.r),this.g=ri(t.g),this.b=ri(t.b),this}copyLinearToSRGB(t){return this.r=Rs(t.r),this.g=Rs(t.g),this.b=Rs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ie){return ae.fromWorkingColorSpace(Ze.copy(this),t),Math.round(ze(Ze.r*255,0,255))*65536+Math.round(ze(Ze.g*255,0,255))*256+Math.round(ze(Ze.b*255,0,255))}getHexString(t=Ie){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.fromWorkingColorSpace(Ze.copy(this),e);let n=Ze.r,s=Ze.g,r=Ze.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ae.workingColorSpace){return ae.fromWorkingColorSpace(Ze.copy(this),e),t.r=Ze.r,t.g=Ze.g,t.b=Ze.b,t}getStyle(t=Ie){ae.fromWorkingColorSpace(Ze.copy(this),t);let e=Ze.r,n=Ze.g,s=Ze.b;return t!==Ie?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(_i),this.setHSL(_i.h+t,_i.s+e,_i.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(_i),t.getHSL(ea);let n=yr(_i.h,ea.h,e),s=yr(_i.s,ea.s,e),r=yr(_i.l,ea.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ze=new Bt;Bt.NAMES=nd;var Cp=0,ci=class extends wi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cp++}),this.uuid=zn(),this.name="",this.blending=Ts,this.side=Ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=uc,this.blendDst=dc,this.blendEquation=Vi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=Is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Nh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rs,this.stencilZFail=rs,this.stencilZPass=rs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ts&&(n.blending=this.blending),this.side!==Ei&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==uc&&(n.blendSrc=this.blendSrc),this.blendDst!==dc&&(n.blendDst=this.blendDst),this.blendEquation!==Vi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Is&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Nh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==rs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==rs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==rs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Hn=class extends ci{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.combine=Vu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ue=new U,na=new ut,We=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Jc,this.updateRanges=[],this.gpuType=On,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)na.fromBufferAttribute(this,e),na.applyMatrix3(t),this.setXY(e,na.x,na.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix3(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix4(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyNormalMatrix(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.transformDirection(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Cn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=pe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Cn(e,this.array)),e}setX(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Cn(e,this.array)),e}setY(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Cn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Cn(e,this.array)),e}setW(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),s=pe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),s=pe(s,this.array),r=pe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Jc&&(t.usage=this.usage),t}};var Fa=class extends We{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ka=class extends We{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var te=class extends We{constructor(t,e,n){super(new Float32Array(t),e,n)}},Ip=0,xn=new oe,Jo=new le,ms=new U,un=new fn,hr=new fn,Ve=new U,Pe=class i extends wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=zn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ed(t)?ka:Fa)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Kt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return xn.makeRotationFromQuaternion(t),this.applyMatrix4(xn),this}rotateX(t){return xn.makeRotationX(t),this.applyMatrix4(xn),this}rotateY(t){return xn.makeRotationY(t),this.applyMatrix4(xn),this}rotateZ(t){return xn.makeRotationZ(t),this.applyMatrix4(xn),this}translate(t,e,n){return xn.makeTranslation(t,e,n),this.applyMatrix4(xn),this}scale(t,e,n){return xn.makeScale(t,e,n),this.applyMatrix4(xn),this}lookAt(t){return Jo.lookAt(t),Jo.updateMatrix(),this.applyMatrix4(Jo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ms).negate(),this.translate(ms.x,ms.y,ms.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new te(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];un.setFromBufferAttribute(r),this.morphTargetsRelative?(Ve.addVectors(this.boundingBox.min,un.min),this.boundingBox.expandByPoint(Ve),Ve.addVectors(this.boundingBox.max,un.max),this.boundingBox.expandByPoint(Ve)):(this.boundingBox.expandByPoint(un.min),this.boundingBox.expandByPoint(un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if(un.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];hr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ve.addVectors(un.min,hr.min),un.expandByPoint(Ve),Ve.addVectors(un.max,hr.max),un.expandByPoint(Ve)):(un.expandByPoint(hr.min),un.expandByPoint(hr.max))}un.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ve.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ve));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Ve.fromBufferAttribute(o,l),c&&(ms.fromBufferAttribute(t,l),Ve.add(ms)),s=Math.max(s,n.distanceToSquared(Ve))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new We(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let I=0;I<n.count;I++)o[I]=new U,c[I]=new U;let l=new U,h=new U,d=new U,f=new ut,m=new ut,g=new ut,x=new U,p=new U;function u(I,S,M){l.fromBufferAttribute(n,I),h.fromBufferAttribute(n,S),d.fromBufferAttribute(n,M),f.fromBufferAttribute(r,I),m.fromBufferAttribute(r,S),g.fromBufferAttribute(r,M),h.sub(l),d.sub(l),m.sub(f),g.sub(f);let T=1/(m.x*g.y-g.x*m.y);isFinite(T)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(d,-m.y).multiplyScalar(T),p.copy(d).multiplyScalar(m.x).addScaledVector(h,-g.x).multiplyScalar(T),o[I].add(x),o[S].add(x),o[M].add(x),c[I].add(p),c[S].add(p),c[M].add(p))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let I=0,S=v.length;I<S;++I){let M=v[I],T=M.start,F=M.count;for(let O=T,k=T+F;O<k;O+=3)u(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let _=new U,y=new U,A=new U,C=new U;function R(I){A.fromBufferAttribute(s,I),C.copy(A);let S=o[I];_.copy(S),_.sub(A.multiplyScalar(A.dot(S))).normalize(),y.crossVectors(C,S);let T=y.dot(c[I])<0?-1:1;a.setXYZW(I,_.x,_.y,_.z,T)}for(let I=0,S=v.length;I<S;++I){let M=v[I],T=M.start,F=M.count;for(let O=T,k=T+F;O<k;O+=3)R(t.getX(O+0)),R(t.getX(O+1)),R(t.getX(O+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new We(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);let s=new U,r=new U,a=new U,o=new U,c=new U,l=new U,h=new U,d=new U;if(t)for(let f=0,m=t.count;f<m;f+=3){let g=t.getX(f+0),x=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,p),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,p),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,m=e.count;f<m;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ve.fromBufferAttribute(t,e),Ve.normalize(),t.setXYZ(e,Ve.x,Ve.y,Ve.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,d=o.normalized,f=new l.constructor(c.length*h),m=0,g=0;for(let x=0,p=c.length;x<p;x++){o.isInterleavedBufferAttribute?m=c[x]*o.data.stride+o.offset:m=c[x]*h;for(let u=0;u<h;u++)f[g++]=l[m++]}return new We(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,d=l.length;h<d;h++){let f=l[h],m=t(f,n);c.push(m)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,f=l.length;d<f;d++){let m=l[d];h.push(m.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],d=r[l];for(let f=0,m=d.length;f<m;f++)h.push(d[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qh=new oe,ki=new Ua,ia=new Ti,tu=new U,sa=new U,ra=new U,aa=new U,Ko=new U,oa=new U,eu=new U,ca=new U,it=class extends le{constructor(t=new Pe,e=new Hn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){oa.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],d=r[c];h!==0&&(Ko.fromBufferAttribute(d,t),a?oa.addScaledVector(Ko,h):oa.addScaledVector(Ko.sub(e),h))}e.add(oa)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ia.copy(n.boundingSphere),ia.applyMatrix4(r),ki.copy(t.ray).recast(t.near),!(ia.containsPoint(ki.origin)===!1&&(ki.intersectSphere(ia,tu)===null||ki.origin.distanceToSquared(tu)>(t.far-t.near)**2))&&(Qh.copy(r).invert(),ki.copy(t.ray).applyMatrix4(Qh),!(n.boundingBox!==null&&ki.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ki)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let p=f[g],u=a[p.materialIndex],v=Math.max(p.start,m.start),_=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let y=v,A=_;y<A;y+=3){let C=o.getX(y),R=o.getX(y+1),I=o.getX(y+2);s=la(this,u,t,n,l,h,d,C,R,I),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),x=Math.min(o.count,m.start+m.count);for(let p=g,u=x;p<u;p+=3){let v=o.getX(p),_=o.getX(p+1),y=o.getX(p+2);s=la(this,a,t,n,l,h,d,v,_,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let p=f[g],u=a[p.materialIndex],v=Math.max(p.start,m.start),_=Math.min(c.count,Math.min(p.start+p.count,m.start+m.count));for(let y=v,A=_;y<A;y+=3){let C=y,R=y+1,I=y+2;s=la(this,u,t,n,l,h,d,C,R,I),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),x=Math.min(c.count,m.start+m.count);for(let p=g,u=x;p<u;p+=3){let v=p,_=p+1,y=p+2;s=la(this,a,t,n,l,h,d,v,_,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Pp(i,t,e,n,s,r,a,o){let c;if(t.side===Ge?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===Ei,o),c===null)return null;ca.copy(o),ca.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(ca);return l<e.near||l>e.far?null:{distance:l,point:ca.clone(),object:i}}function la(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,sa),i.getVertexPosition(c,ra),i.getVertexPosition(l,aa);let h=Pp(i,t,e,n,sa,ra,aa,eu);if(h){let d=new U;Mi.getBarycoord(eu,sa,ra,aa,d),s&&(h.uv=Mi.getInterpolatedAttribute(s,o,c,l,d,new ut)),r&&(h.uv1=Mi.getInterpolatedAttribute(r,o,c,l,d,new ut)),a&&(h.normal=Mi.getInterpolatedAttribute(a,o,c,l,d,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new U,materialIndex:0};Mi.getNormal(sa,ra,aa,f.normal),h.face=f,h.barycoord=d}return h}var de=class i extends Pe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],d=[],f=0,m=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new te(l,3)),this.setAttribute("normal",new te(h,3)),this.setAttribute("uv",new te(d,2));function g(x,p,u,v,_,y,A,C,R,I,S){let M=y/R,T=A/I,F=y/2,O=A/2,k=C/2,Y=R+1,W=I+1,G=0,D=0,j=new U;for(let ht=0;ht<W;ht++){let gt=ht*T-O;for(let Ut=0;Ut<Y;Ut++){let $t=Ut*M-F;j[x]=$t*v,j[p]=gt*_,j[u]=k,l.push(j.x,j.y,j.z),j[x]=0,j[p]=0,j[u]=C>0?1:-1,h.push(j.x,j.y,j.z),d.push(Ut/R),d.push(1-ht/I),G+=1}}for(let ht=0;ht<I;ht++)for(let gt=0;gt<R;gt++){let Ut=f+gt+Y*ht,$t=f+gt+Y*(ht+1),K=f+(gt+1)+Y*(ht+1),Q=f+(gt+1)+Y*ht;c.push(Ut,$t,Q),c.push($t,K,Q),D+=6}o.addGroup(m,D,S),m+=D,f+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Fs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function je(i){let t={};for(let e=0;e<i.length;e++){let n=Fs(i[e]);for(let s in n)t[s]=n[s]}return t}function Lp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function id(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}var ql={clone:Fs,merge:je},Dp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Up=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,vn=class extends ci{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Dp,this.fragmentShader=Up,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Fs(t.uniforms),this.uniformsGroups=Lp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Oa=class extends le{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=si}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},vi=new U,nu=new ut,iu=new ut,De=class extends Oa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ns*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(vr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ns*2*Math.atan(Math.tan(vr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(vi.x,vi.y).multiplyScalar(-t/vi.z),vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(vi.x,vi.y).multiplyScalar(-t/vi.z)}getViewSize(t,e){return this.getViewBounds(t,nu,iu),e.subVectors(iu,nu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(vr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},gs=-90,xs=1,tl=class extends le{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new De(gs,xs,t,e);s.layers=this.layers,this.add(s);let r=new De(gs,xs,t,e);r.layers=this.layers,this.add(r);let a=new De(gs,xs,t,e);a.layers=this.layers,this.add(a);let o=new De(gs,xs,t,e);o.layers=this.layers,this.add(o);let c=new De(gs,xs,t,e);c.layers=this.layers,this.add(c);let l=new De(gs,xs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===si)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ia)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,f,m),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},za=class extends sn{constructor(t,e,n,s,r,a,o,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Ps,super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},el=class extends oi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new za(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:kn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new de(5,5,5),r=new vn({name:"CubemapFromEquirect",uniforms:Fs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ge,blending:bi});r.uniforms.tEquirect.value=e;let a=new it(s,r),o=e.minFilter;return e.minFilter===ii&&(e.minFilter=kn),new tl(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},jo=new U,Np=new U,Fp=new Kt,ni=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=jo.subVectors(n,e).cross(Np.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(jo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Fp.getNormalMatrix(t),s=this.coplanarPoint(jo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Oi=new Ti,ha=new U,Ar=class{constructor(t=new ni,e=new ni,n=new ni,s=new ni,r=new ni,a=new ni){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=si){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],d=s[6],f=s[7],m=s[8],g=s[9],x=s[10],p=s[11],u=s[12],v=s[13],_=s[14],y=s[15];if(n[0].setComponents(c-r,f-l,p-m,y-u).normalize(),n[1].setComponents(c+r,f+l,p+m,y+u).normalize(),n[2].setComponents(c+a,f+h,p+g,y+v).normalize(),n[3].setComponents(c-a,f-h,p-g,y-v).normalize(),n[4].setComponents(c-o,f-d,p-x,y-_).normalize(),e===si)n[5].setComponents(c+o,f+d,p+x,y+_).normalize();else if(e===Ia)n[5].setComponents(o,d,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Oi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Oi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Oi)}intersectsSprite(t){return Oi.center.set(0,0,0),Oi.radius=.7071067811865476,Oi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Oi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ha.x=s.normal.x>0?t.max.x:t.min.x,ha.y=s.normal.y>0?t.max.y:t.min.y,ha.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ha)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function sd(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function kp(i){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,d=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),o.onUploadCallback();let m;if(l instanceof Float32Array)m=i.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=i.SHORT;else if(l instanceof Uint32Array)m=i.UNSIGNED_INT;else if(l instanceof Int32Array)m=i.INT;else if(l instanceof Int8Array)m=i.BYTE;else if(l instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,l){let h=c.array,d=c.updateRanges;if(i.bindBuffer(l,o),d.length===0)i.bufferSubData(l,0,h);else{d.sort((m,g)=>m.start-g.start);let f=0;for(let m=1;m<d.length;m++){let g=d[f],x=d[m];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,d[f]=x)}d.length=f+1;for(let m=0,g=d.length;m<g;m++){let x=d[m];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var yn=class i extends Pe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,d=t/o,f=e/c,m=[],g=[],x=[],p=[];for(let u=0;u<h;u++){let v=u*f-a;for(let _=0;_<l;_++){let y=_*d-r;g.push(y,-v,0),x.push(0,0,1),p.push(_/o),p.push(1-u/c)}}for(let u=0;u<c;u++)for(let v=0;v<o;v++){let _=v+l*u,y=v+l*(u+1),A=v+1+l*(u+1),C=v+1+l*u;m.push(_,y,C),m.push(y,A,C)}this.setIndex(m),this.setAttribute("position",new te(g,3)),this.setAttribute("normal",new te(x,3)),this.setAttribute("uv",new te(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Op=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zp=`#ifdef USE_ALPHAHASH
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
#endif`,Bp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hp=`#ifdef USE_ALPHAMAP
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
#endif`,Wp=`#ifdef USE_AOMAP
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
#endif`,Xp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qp=`#ifdef USE_BATCHING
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
#endif`,Yp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$p=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Jp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Kp=`#ifdef USE_IRIDESCENCE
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
#endif`,jp=`#ifdef USE_BUMPMAP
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
#endif`,Qp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,t0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,e0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,n0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,i0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,s0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,r0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,a0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,o0=`#define PI 3.141592653589793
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
} // validated`,c0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,l0=`vec3 transformedNormal = objectNormal;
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
#endif`,h0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,u0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,d0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,f0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,p0="gl_FragColor = linearToOutputTexel( gl_FragColor );",m0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,g0=`#ifdef USE_ENVMAP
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
#endif`,x0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,_0=`#ifdef USE_ENVMAP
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
#endif`,v0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,y0=`#ifdef USE_ENVMAP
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
#endif`,M0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,b0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,S0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,E0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,w0=`#ifdef USE_GRADIENTMAP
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
}`,T0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,A0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,R0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,C0=`uniform bool receiveShadow;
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
#endif`,I0=`#ifdef USE_ENVMAP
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
#endif`,P0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,L0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,D0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,U0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,N0=`PhysicalMaterial material;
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
#endif`,F0=`struct PhysicalMaterial {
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
}`,k0=`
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
#endif`,O0=`#if defined( RE_IndirectDiffuse )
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
#endif`,z0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,B0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,H0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,V0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,G0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,W0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,X0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,q0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Y0=`#if defined( USE_POINTS_UV )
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
#endif`,$0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Z0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,J0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,K0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,j0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Q0=`#ifdef USE_MORPHTARGETS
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
#endif`,tm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,em=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,nm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,im=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,am=`#ifdef USE_NORMALMAP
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
#endif`,om=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,lm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,um=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,dm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,fm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,pm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,mm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_m=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ym=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,bm=`float getShadowMask() {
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
}`,Sm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Em=`#ifdef USE_SKINNING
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
#endif`,wm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tm=`#ifdef USE_SKINNING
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
#endif`,Am=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Rm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Cm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Im=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Pm=`#ifdef USE_TRANSMISSION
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
#endif`,Lm=`#ifdef USE_TRANSMISSION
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
#endif`,Dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Um=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,km=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Om=`uniform sampler2D t2D;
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
}`,zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Hm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gm=`#include <common>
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
}`,Wm=`#if DEPTH_PACKING == 3200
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
}`,Xm=`#define DISTANCE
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
}`,qm=`#define DISTANCE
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
}`,Ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$m=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zm=`uniform float scale;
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
}`,Jm=`uniform vec3 diffuse;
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
}`,Km=`#include <common>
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
}`,jm=`uniform vec3 diffuse;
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
}`,Qm=`#define LAMBERT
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
}`,tg=`#define LAMBERT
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
}`,eg=`#define MATCAP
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
}`,ng=`#define MATCAP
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
}`,ig=`#define NORMAL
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
}`,sg=`#define NORMAL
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
}`,rg=`#define PHONG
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
}`,ag=`#define PHONG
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
}`,og=`#define STANDARD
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
}`,cg=`#define STANDARD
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
}`,lg=`#define TOON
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
}`,hg=`#define TOON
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
}`,ug=`uniform float size;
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
}`,dg=`uniform vec3 diffuse;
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
}`,fg=`#include <common>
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
}`,pg=`uniform vec3 color;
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
}`,mg=`uniform float rotation;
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
}`,gg=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:Op,alphahash_pars_fragment:zp,alphamap_fragment:Bp,alphamap_pars_fragment:Hp,alphatest_fragment:Vp,alphatest_pars_fragment:Gp,aomap_fragment:Wp,aomap_pars_fragment:Xp,batching_pars_vertex:qp,batching_vertex:Yp,begin_vertex:$p,beginnormal_vertex:Zp,bsdfs:Jp,iridescence_fragment:Kp,bumpmap_pars_fragment:jp,clipping_planes_fragment:Qp,clipping_planes_pars_fragment:t0,clipping_planes_pars_vertex:e0,clipping_planes_vertex:n0,color_fragment:i0,color_pars_fragment:s0,color_pars_vertex:r0,color_vertex:a0,common:o0,cube_uv_reflection_fragment:c0,defaultnormal_vertex:l0,displacementmap_pars_vertex:h0,displacementmap_vertex:u0,emissivemap_fragment:d0,emissivemap_pars_fragment:f0,colorspace_fragment:p0,colorspace_pars_fragment:m0,envmap_fragment:g0,envmap_common_pars_fragment:x0,envmap_pars_fragment:_0,envmap_pars_vertex:v0,envmap_physical_pars_fragment:I0,envmap_vertex:y0,fog_vertex:M0,fog_pars_vertex:b0,fog_fragment:S0,fog_pars_fragment:E0,gradientmap_pars_fragment:w0,lightmap_pars_fragment:T0,lights_lambert_fragment:A0,lights_lambert_pars_fragment:R0,lights_pars_begin:C0,lights_toon_fragment:P0,lights_toon_pars_fragment:L0,lights_phong_fragment:D0,lights_phong_pars_fragment:U0,lights_physical_fragment:N0,lights_physical_pars_fragment:F0,lights_fragment_begin:k0,lights_fragment_maps:O0,lights_fragment_end:z0,logdepthbuf_fragment:B0,logdepthbuf_pars_fragment:H0,logdepthbuf_pars_vertex:V0,logdepthbuf_vertex:G0,map_fragment:W0,map_pars_fragment:X0,map_particle_fragment:q0,map_particle_pars_fragment:Y0,metalnessmap_fragment:$0,metalnessmap_pars_fragment:Z0,morphinstance_vertex:J0,morphcolor_vertex:K0,morphnormal_vertex:j0,morphtarget_pars_vertex:Q0,morphtarget_vertex:tm,normal_fragment_begin:em,normal_fragment_maps:nm,normal_pars_fragment:im,normal_pars_vertex:sm,normal_vertex:rm,normalmap_pars_fragment:am,clearcoat_normal_fragment_begin:om,clearcoat_normal_fragment_maps:cm,clearcoat_pars_fragment:lm,iridescence_pars_fragment:hm,opaque_fragment:um,packing:dm,premultiplied_alpha_fragment:fm,project_vertex:pm,dithering_fragment:mm,dithering_pars_fragment:gm,roughnessmap_fragment:xm,roughnessmap_pars_fragment:_m,shadowmap_pars_fragment:vm,shadowmap_pars_vertex:ym,shadowmap_vertex:Mm,shadowmask_pars_fragment:bm,skinbase_vertex:Sm,skinning_pars_vertex:Em,skinning_vertex:wm,skinnormal_vertex:Tm,specularmap_fragment:Am,specularmap_pars_fragment:Rm,tonemapping_fragment:Cm,tonemapping_pars_fragment:Im,transmission_fragment:Pm,transmission_pars_fragment:Lm,uv_pars_fragment:Dm,uv_pars_vertex:Um,uv_vertex:Nm,worldpos_vertex:Fm,background_vert:km,background_frag:Om,backgroundCube_vert:zm,backgroundCube_frag:Bm,cube_vert:Hm,cube_frag:Vm,depth_vert:Gm,depth_frag:Wm,distanceRGBA_vert:Xm,distanceRGBA_frag:qm,equirect_vert:Ym,equirect_frag:$m,linedashed_vert:Zm,linedashed_frag:Jm,meshbasic_vert:Km,meshbasic_frag:jm,meshlambert_vert:Qm,meshlambert_frag:tg,meshmatcap_vert:eg,meshmatcap_frag:ng,meshnormal_vert:ig,meshnormal_frag:sg,meshphong_vert:rg,meshphong_frag:ag,meshphysical_vert:og,meshphysical_frag:cg,meshtoon_vert:lg,meshtoon_frag:hg,points_vert:ug,points_frag:dg,shadow_vert:fg,shadow_frag:pg,sprite_vert:mg,sprite_frag:gg},St={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},Fn={basic:{uniforms:je([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:je([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Bt(0)}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:je([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:je([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:je([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new Bt(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:je([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:je([St.points,St.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:je([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:je([St.common,St.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:je([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:je([St.sprite,St.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distanceRGBA:{uniforms:je([St.common,St.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distanceRGBA_vert,fragmentShader:Qt.distanceRGBA_frag},shadow:{uniforms:je([St.lights,St.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};Fn.physical={uniforms:je([Fn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};var ua={r:0,b:0,g:0},zi=new Bn,xg=new oe;function _g(i,t,e,n,s,r,a){let o=new Bt(0),c=r===!0?0:1,l,h,d=null,f=0,m=null;function g(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?e:t).get(_)),_}function x(v){let _=!1,y=g(v);y===null?u(o,c):y&&y.isColor&&(u(y,1),_=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(v,_){let y=g(_);y&&(y.isCubeTexture||y.mapping===ro)?(h===void 0&&(h=new it(new de(1,1,1),new vn({name:"BackgroundCubeMaterial",uniforms:Fs(Fn.backgroundCube.uniforms),vertexShader:Fn.backgroundCube.vertexShader,fragmentShader:Fn.backgroundCube.fragmentShader,side:Ge,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),zi.copy(_.backgroundRotation),zi.x*=-1,zi.y*=-1,zi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(zi.y*=-1,zi.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(xg.makeRotationFromEuler(zi)),h.material.toneMapped=ae.getTransfer(y.colorSpace)!==ge,(d!==y||f!==y.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,d=y,f=y.version,m=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new it(new yn(2,2),new vn({name:"BackgroundMaterial",uniforms:Fs(Fn.background.uniforms),vertexShader:Fn.background.vertexShader,fragmentShader:Fn.background.fragmentShader,side:Ei,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=ae.getTransfer(y.colorSpace)!==ge,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(d!==y||f!==y.version||m!==i.toneMapping)&&(l.material.needsUpdate=!0,d=y,f=y.version,m=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function u(v,_){v.getRGB(ua,id(i)),n.buffers.color.setClear(ua.r,ua.g,ua.b,_,a)}return{getClearColor:function(){return o},setClearColor:function(v,_=1){o.set(v),c=_,u(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,u(o,c)},render:x,addToRenderList:p}}function vg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(M,T,F,O,k){let Y=!1,W=d(O,F,T);r!==W&&(r=W,l(r.object)),Y=m(M,O,F,k),Y&&g(M,O,F,k),k!==null&&t.update(k,i.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,y(M,T,F,O),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function d(M,T,F){let O=F.wireframe===!0,k=n[M.id];k===void 0&&(k={},n[M.id]=k);let Y=k[T.id];Y===void 0&&(Y={},k[T.id]=Y);let W=Y[O];return W===void 0&&(W=f(c()),Y[O]=W),W}function f(M){let T=[],F=[],O=[];for(let k=0;k<e;k++)T[k]=0,F[k]=0,O[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:F,attributeDivisors:O,object:M,attributes:{},index:null}}function m(M,T,F,O){let k=r.attributes,Y=T.attributes,W=0,G=F.getAttributes();for(let D in G)if(G[D].location>=0){let ht=k[D],gt=Y[D];if(gt===void 0&&(D==="instanceMatrix"&&M.instanceMatrix&&(gt=M.instanceMatrix),D==="instanceColor"&&M.instanceColor&&(gt=M.instanceColor)),ht===void 0||ht.attribute!==gt||gt&&ht.data!==gt.data)return!0;W++}return r.attributesNum!==W||r.index!==O}function g(M,T,F,O){let k={},Y=T.attributes,W=0,G=F.getAttributes();for(let D in G)if(G[D].location>=0){let ht=Y[D];ht===void 0&&(D==="instanceMatrix"&&M.instanceMatrix&&(ht=M.instanceMatrix),D==="instanceColor"&&M.instanceColor&&(ht=M.instanceColor));let gt={};gt.attribute=ht,ht&&ht.data&&(gt.data=ht.data),k[D]=gt,W++}r.attributes=k,r.attributesNum=W,r.index=O}function x(){let M=r.newAttributes;for(let T=0,F=M.length;T<F;T++)M[T]=0}function p(M){u(M,0)}function u(M,T){let F=r.newAttributes,O=r.enabledAttributes,k=r.attributeDivisors;F[M]=1,O[M]===0&&(i.enableVertexAttribArray(M),O[M]=1),k[M]!==T&&(i.vertexAttribDivisor(M,T),k[M]=T)}function v(){let M=r.newAttributes,T=r.enabledAttributes;for(let F=0,O=T.length;F<O;F++)T[F]!==M[F]&&(i.disableVertexAttribArray(F),T[F]=0)}function _(M,T,F,O,k,Y,W){W===!0?i.vertexAttribIPointer(M,T,F,k,Y):i.vertexAttribPointer(M,T,F,O,k,Y)}function y(M,T,F,O){x();let k=O.attributes,Y=F.getAttributes(),W=T.defaultAttributeValues;for(let G in Y){let D=Y[G];if(D.location>=0){let j=k[G];if(j===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(j=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(j=M.instanceColor)),j!==void 0){let ht=j.normalized,gt=j.itemSize,Ut=t.get(j);if(Ut===void 0)continue;let $t=Ut.buffer,K=Ut.type,Q=Ut.bytesPerElement,xt=K===i.INT||K===i.UNSIGNED_INT||j.gpuType===kl;if(j.isInterleavedBufferAttribute){let dt=j.data,N=dt.stride,Z=j.offset;if(dt.isInstancedInterleavedBuffer){for(let at=0;at<D.locationSize;at++)u(D.location+at,dt.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let at=0;at<D.locationSize;at++)p(D.location+at);i.bindBuffer(i.ARRAY_BUFFER,$t);for(let at=0;at<D.locationSize;at++)_(D.location+at,gt/D.locationSize,K,ht,N*Q,(Z+gt/D.locationSize*at)*Q,xt)}else{if(j.isInstancedBufferAttribute){for(let dt=0;dt<D.locationSize;dt++)u(D.location+dt,j.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let dt=0;dt<D.locationSize;dt++)p(D.location+dt);i.bindBuffer(i.ARRAY_BUFFER,$t);for(let dt=0;dt<D.locationSize;dt++)_(D.location+dt,gt/D.locationSize,K,ht,gt*Q,gt/D.locationSize*dt*Q,xt)}}else if(W!==void 0){let ht=W[G];if(ht!==void 0)switch(ht.length){case 2:i.vertexAttrib2fv(D.location,ht);break;case 3:i.vertexAttrib3fv(D.location,ht);break;case 4:i.vertexAttrib4fv(D.location,ht);break;default:i.vertexAttrib1fv(D.location,ht)}}}}v()}function A(){I();for(let M in n){let T=n[M];for(let F in T){let O=T[F];for(let k in O)h(O[k].object),delete O[k];delete T[F]}delete n[M]}}function C(M){if(n[M.id]===void 0)return;let T=n[M.id];for(let F in T){let O=T[F];for(let k in O)h(O[k].object),delete O[k];delete T[F]}delete n[M.id]}function R(M){for(let T in n){let F=n[T];if(F[M.id]===void 0)continue;let O=F[M.id];for(let k in O)h(O[k].object),delete O[k];delete F[M.id]}}function I(){S(),a=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:S,dispose:A,releaseStatesOfGeometry:C,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:p,disableUnusedAttributes:v}}function yg(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,d){d!==0&&(i.drawArraysInstanced(n,l,h,d),e.update(h,n,d))}function o(l,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let m=0;for(let g=0;g<d;g++)m+=h[g];e.update(m,n,1)}function c(l,h,d,f){if(d===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<l.length;g++)a(l[g],h[g],f[g]);else{m.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,d);let g=0;for(let x=0;x<d;x++)g+=h[x]*f[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Mg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==In&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){let I=R===kr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==ai&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==On&&!I)}function c(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:m,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:u,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:A,maxSamples:C}}function bg(i){let t=this,e=null,n=0,s=!1,r=!1,a=new ni,o=new Kt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let m=d.length!==0||f||n!==0||s;return s=f,n=d.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,m){let g=d.clippingPlanes,x=d.clipIntersection,p=d.clipShadows,u=i.get(d);if(!s||g===null||g.length===0||r&&!p)r?h(null):l();else{let v=r?0:n,_=v*4,y=u.clippingState||null;c.value=y,y=h(g,f,_,m);for(let A=0;A!==_;++A)y[A]=e[A];u.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,f,m,g){let x=d!==null?d.length:0,p=null;if(x!==0){if(p=c.value,g!==!0||p===null){let u=m+x*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<u)&&(p=new Float32Array(u));for(let _=0,y=m;_!==x;++_,y+=4)a.copy(d[_]).applyMatrix4(v,o),a.normal.toArray(p,y),p[y+3]=a.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}function Sg(i){let t=new WeakMap;function e(a,o){return o===yc?a.mapping=Ps:o===Mc&&(a.mapping=Ls),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===yc||o===Mc)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new el(c.height);return l.fromEquirectangularTexture(i,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Ba=class extends Oa{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Es=4,su=[.125,.215,.35,.446,.526,.582],Gi=20,Qo=new Ba,ru=new Bt,tc=null,ec=0,nc=0,ic=!1,Hi=(1+Math.sqrt(5))/2,_s=1/Hi,au=[new U(-Hi,_s,0),new U(Hi,_s,0),new U(-_s,0,Hi),new U(_s,0,Hi),new U(0,Hi,-_s),new U(0,Hi,_s),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],Vn=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){tc=this._renderer.getRenderTarget(),ec=this._renderer.getActiveCubeFace(),nc=this._renderer.getActiveMipmapLevel(),ic=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(tc,ec,nc),this._renderer.xr.enabled=ic,t.scissorTest=!1,da(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ps||t.mapping===Ls?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),tc=this._renderer.getRenderTarget(),ec=this._renderer.getActiveCubeFace(),nc=this._renderer.getActiveMipmapLevel(),ic=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:kn,minFilter:kn,generateMipmaps:!1,type:kr,format:In,colorSpace:Gs,depthBuffer:!1},s=ou(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ou(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Eg(r)),this._blurMaterial=wg(r,t,e)}return s}_compileMaterial(t){let e=new it(this._lodPlanes[0],t);this._renderer.compile(e,Qo)}_sceneToCubeUV(t,e,n,s){let o=new De(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(ru),h.toneMapping=Si,h.autoClear=!1;let m=new Hn({name:"PMREM.Background",side:Ge,depthWrite:!1,depthTest:!1}),g=new it(new de,m),x=!1,p=t.background;p?p.isColor&&(m.color.copy(p),t.background=null,x=!0):(m.color.copy(ru),x=!0);for(let u=0;u<6;u++){let v=u%3;v===0?(o.up.set(0,c[u],0),o.lookAt(l[u],0,0)):v===1?(o.up.set(0,0,c[u]),o.lookAt(0,l[u],0)):(o.up.set(0,c[u],0),o.lookAt(0,0,l[u]));let _=this._cubeSize;da(s,v*_,u>2?_:0,_,_),h.setRenderTarget(s),x&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=d,t.background=p}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ps||t.mapping===Ls;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=lu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=cu());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new it(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;da(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,Qo)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=au[(s-r-1)%au.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new it(this._lodPlanes[s],l),f=l.uniforms,m=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Gi-1),x=r/g,p=isFinite(r)?1+Math.floor(h*x):Gi;p>Gi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Gi}`);let u=[],v=0;for(let R=0;R<Gi;++R){let I=R/x,S=Math.exp(-I*I/2);u.push(S),R===0?v+=S:R<p&&(v+=2*S)}for(let R=0;R<u.length;R++)u[R]=u[R]/v;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=u,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:_}=this;f.dTheta.value=g,f.mipInt.value=_-n;let y=this._sizeLods[s],A=3*y*(s>_-Es?s-_+Es:0),C=4*(this._cubeSize-y);da(e,A,C,3*y,2*y),c.setRenderTarget(e),c.render(d,Qo)}};function Eg(i){let t=[],e=[],n=[],s=i,r=i-Es+1+su.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>i-Es?c=su[a-i+Es-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,d=1+l,f=[h,h,d,h,d,d,h,h,d,d,h,d],m=6,g=6,x=3,p=2,u=1,v=new Float32Array(x*g*m),_=new Float32Array(p*g*m),y=new Float32Array(u*g*m);for(let C=0;C<m;C++){let R=C%3*2/3-1,I=C>2?0:-1,S=[R,I,0,R+2/3,I,0,R+2/3,I+1,0,R,I,0,R+2/3,I+1,0,R,I+1,0];v.set(S,x*g*C),_.set(f,p*g*C);let M=[C,C,C,C,C,C];y.set(M,u*g*C)}let A=new Pe;A.setAttribute("position",new We(v,x)),A.setAttribute("uv",new We(_,p)),A.setAttribute("faceIndex",new We(y,u)),t.push(A),s>Es&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function ou(i,t,e){let n=new oi(i,t,e);return n.texture.mapping=ro,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function da(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function wg(i,t,e){let n=new Float32Array(Gi),s=new U(0,1,0);return new vn({name:"SphericalGaussianBlur",defines:{n:Gi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Yl(),fragmentShader:`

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
		`,blending:bi,depthTest:!1,depthWrite:!1})}function cu(){return new vn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Yl(),fragmentShader:`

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
		`,blending:bi,depthTest:!1,depthWrite:!1})}function lu(){return new vn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Yl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:bi,depthTest:!1,depthWrite:!1})}function Yl(){return`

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
	`}function Tg(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===yc||c===Mc,h=c===Ps||c===Ls;if(l||h){let d=t.get(o),f=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new Vn(i)),d=l?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{let m=o.image;return l&&m&&m.height>0||h&&m&&s(m)?(e===null&&(e=new Vn(i)),d=l?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Ag(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&xr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Rg(i,t,e,n){let s={},r=new WeakMap;function a(d){let f=d.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);for(let g in f.morphAttributes){let x=f.morphAttributes[g];for(let p=0,u=x.length;p<u;p++)t.remove(x[p])}f.removeEventListener("dispose",a),delete s[f.id];let m=r.get(f);m&&(t.remove(m),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(d,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function c(d){let f=d.attributes;for(let g in f)t.update(f[g],i.ARRAY_BUFFER);let m=d.morphAttributes;for(let g in m){let x=m[g];for(let p=0,u=x.length;p<u;p++)t.update(x[p],i.ARRAY_BUFFER)}}function l(d){let f=[],m=d.index,g=d.attributes.position,x=0;if(m!==null){let v=m.array;x=m.version;for(let _=0,y=v.length;_<y;_+=3){let A=v[_+0],C=v[_+1],R=v[_+2];f.push(A,C,C,R,R,A)}}else if(g!==void 0){let v=g.array;x=g.version;for(let _=0,y=v.length/3-1;_<y;_+=3){let A=_+0,C=_+1,R=_+2;f.push(A,C,C,R,R,A)}}else return;let p=new(ed(f)?ka:Fa)(f,1);p.version=x;let u=r.get(d);u&&t.remove(u),r.set(d,p)}function h(d){let f=r.get(d);if(f){let m=d.index;m!==null&&f.version<m.version&&l(d)}else l(d);return r.get(d)}return{get:o,update:c,getWireframeAttribute:h}}function Cg(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,m){i.drawElements(n,m,r,f*a),e.update(m,n,1)}function l(f,m,g){g!==0&&(i.drawElementsInstanced(n,m,r,f*a,g),e.update(m,n,g))}function h(f,m,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,f,0,g);let p=0;for(let u=0;u<g;u++)p+=m[u];e.update(p,n,1)}function d(f,m,g,x){if(g===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let u=0;u<f.length;u++)l(f[u]/a,m[u],x[u]);else{p.multiDrawElementsInstancedWEBGL(n,m,0,r,f,0,x,0,g);let u=0;for(let v=0;v<g;v++)u+=m[v]*x[v];e.update(u,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Ig(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Pg(i,t,e){let n=new WeakMap,s=new xe;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==d){let S=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let m=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],u=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],_=0;m===!0&&(_=1),g===!0&&(_=2),x===!0&&(_=3);let y=o.attributes.position.count*_,A=1;y>t.maxTextureSize&&(A=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let C=new Float32Array(y*A*4*d),R=new Da(C,y,A,d);R.type=On,R.needsUpdate=!0;let I=_*4;for(let M=0;M<d;M++){let T=p[M],F=u[M],O=v[M],k=y*A*4*M;for(let Y=0;Y<T.count;Y++){let W=Y*I;m===!0&&(s.fromBufferAttribute(T,Y),C[k+W+0]=s.x,C[k+W+1]=s.y,C[k+W+2]=s.z,C[k+W+3]=0),g===!0&&(s.fromBufferAttribute(F,Y),C[k+W+4]=s.x,C[k+W+5]=s.y,C[k+W+6]=s.z,C[k+W+7]=0),x===!0&&(s.fromBufferAttribute(O,Y),C[k+W+8]=s.x,C[k+W+9]=s.y,C[k+W+10]=s.z,C[k+W+11]=O.itemSize===4?s.w:1)}}f={count:d,texture:R,size:new ut(y,A)},n.set(o,f),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let x=0;x<l.length;x++)m+=l[x];let g=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Lg(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,d=t.get(c,h);if(s.get(d)!==l&&(t.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return d}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}var Ha=class extends sn{constructor(t,e,n,s,r,a,o,c,l,h=As){if(h!==As&&h!==Us)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===As&&(n=Xi),n===void 0&&h===Us&&(n=Ds),super(null,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:dn,this.minFilter=c!==void 0?c:dn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},rd=new sn,hu=new Ha(1,1),ad=new Da,od=new Qc,cd=new za,uu=[],du=[],fu=new Float32Array(16),pu=new Float32Array(9),mu=new Float32Array(4);function Ws(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=uu[s];if(r===void 0&&(r=new Float32Array(s),uu[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Be(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function He(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function oo(i,t){let e=du[t];e===void 0&&(e=new Int32Array(t),du[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Dg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Ug(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;i.uniform2fv(this.addr,t),He(e,t)}}function Ng(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Be(e,t))return;i.uniform3fv(this.addr,t),He(e,t)}}function Fg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;i.uniform4fv(this.addr,t),He(e,t)}}function kg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),He(e,t)}else{if(Be(e,n))return;mu.set(n),i.uniformMatrix2fv(this.addr,!1,mu),He(e,n)}}function Og(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),He(e,t)}else{if(Be(e,n))return;pu.set(n),i.uniformMatrix3fv(this.addr,!1,pu),He(e,n)}}function zg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),He(e,t)}else{if(Be(e,n))return;fu.set(n),i.uniformMatrix4fv(this.addr,!1,fu),He(e,n)}}function Bg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Hg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;i.uniform2iv(this.addr,t),He(e,t)}}function Vg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;i.uniform3iv(this.addr,t),He(e,t)}}function Gg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;i.uniform4iv(this.addr,t),He(e,t)}}function Wg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Xg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;i.uniform2uiv(this.addr,t),He(e,t)}}function qg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;i.uniform3uiv(this.addr,t),He(e,t)}}function Yg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;i.uniform4uiv(this.addr,t),He(e,t)}}function $g(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(hu.compareFunction=td,r=hu):r=rd,e.setTexture2D(t||r,s)}function Zg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||od,s)}function Jg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||cd,s)}function Kg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ad,s)}function jg(i){switch(i){case 5126:return Dg;case 35664:return Ug;case 35665:return Ng;case 35666:return Fg;case 35674:return kg;case 35675:return Og;case 35676:return zg;case 5124:case 35670:return Bg;case 35667:case 35671:return Hg;case 35668:case 35672:return Vg;case 35669:case 35673:return Gg;case 5125:return Wg;case 36294:return Xg;case 36295:return qg;case 36296:return Yg;case 35678:case 36198:case 36298:case 36306:case 35682:return $g;case 35679:case 36299:case 36307:return Zg;case 35680:case 36300:case 36308:case 36293:return Jg;case 36289:case 36303:case 36311:case 36292:return Kg}}function Qg(i,t){i.uniform1fv(this.addr,t)}function tx(i,t){let e=Ws(t,this.size,2);i.uniform2fv(this.addr,e)}function ex(i,t){let e=Ws(t,this.size,3);i.uniform3fv(this.addr,e)}function nx(i,t){let e=Ws(t,this.size,4);i.uniform4fv(this.addr,e)}function ix(i,t){let e=Ws(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function sx(i,t){let e=Ws(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function rx(i,t){let e=Ws(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function ax(i,t){i.uniform1iv(this.addr,t)}function ox(i,t){i.uniform2iv(this.addr,t)}function cx(i,t){i.uniform3iv(this.addr,t)}function lx(i,t){i.uniform4iv(this.addr,t)}function hx(i,t){i.uniform1uiv(this.addr,t)}function ux(i,t){i.uniform2uiv(this.addr,t)}function dx(i,t){i.uniform3uiv(this.addr,t)}function fx(i,t){i.uniform4uiv(this.addr,t)}function px(i,t,e){let n=this.cache,s=t.length,r=oo(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||rd,r[a])}function mx(i,t,e){let n=this.cache,s=t.length,r=oo(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||od,r[a])}function gx(i,t,e){let n=this.cache,s=t.length,r=oo(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||cd,r[a])}function xx(i,t,e){let n=this.cache,s=t.length,r=oo(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||ad,r[a])}function _x(i){switch(i){case 5126:return Qg;case 35664:return tx;case 35665:return ex;case 35666:return nx;case 35674:return ix;case 35675:return sx;case 35676:return rx;case 5124:case 35670:return ax;case 35667:case 35671:return ox;case 35668:case 35672:return cx;case 35669:case 35673:return lx;case 5125:return hx;case 36294:return ux;case 36295:return dx;case 36296:return fx;case 35678:case 36198:case 36298:case 36306:case 35682:return px;case 35679:case 36299:case 36307:return mx;case 35680:case 36300:case 36308:case 36293:return gx;case 36289:case 36303:case 36311:case 36292:return xx}}var nl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=jg(e.type)}},il=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=_x(e.type)}},sl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},sc=/(\w+)(\])?(\[|\.)?/g;function gu(i,t){i.seq.push(t),i.map[t.id]=t}function vx(i,t,e){let n=i.name,s=n.length;for(sc.lastIndex=0;;){let r=sc.exec(n),a=sc.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){gu(e,l===void 0?new nl(o,i,t):new il(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new sl(o),gu(e,d)),e=d}}}var Cs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);vx(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function xu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var yx=37297,Mx=0;function bx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var _u=new Kt;function Sx(i){ae._getMatrix(_u,ae.workingColorSpace,i);let t=`mat3( ${_u.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(i)){case ao:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function vu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+bx(i.getShaderSource(t),a)}else return s}function Ex(i,t){let e=Sx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function wx(i,t){let e;switch(t){case kf:e="Linear";break;case Of:e="Reinhard";break;case zf:e="Cineon";break;case Fr:e="ACESFilmic";break;case Hf:e="AgX";break;case Vf:e="Neutral";break;case Bf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var fa=new U;function Tx(){ae.getLuminanceCoefficients(fa);let i=fa.x.toFixed(4),t=fa.y.toFixed(4),e=fa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ax(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_r).join(`
`)}function Rx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Cx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function _r(i){return i!==""}function yu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Mu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ix=/^[ \t]*#include +<([\w\d./]+)>/gm;function rl(i){return i.replace(Ix,Lx)}var Px=new Map;function Lx(i,t){let e=Qt[t];if(e===void 0){let n=Px.get(t);if(n!==void 0)e=Qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return rl(e)}var Dx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bu(i){return i.replace(Dx,Ux)}function Ux(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Su(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Nx(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Hu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Fl?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ei&&(t="SHADOWMAP_TYPE_VSM"),t}function Fx(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ps:case Ls:t="ENVMAP_TYPE_CUBE";break;case ro:t="ENVMAP_TYPE_CUBE_UV";break}return t}function kx(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ls&&(t="ENVMAP_MODE_REFRACTION"),t}function Ox(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Vu:t="ENVMAP_BLENDING_MULTIPLY";break;case Nf:t="ENVMAP_BLENDING_MIX";break;case Ff:t="ENVMAP_BLENDING_ADD";break}return t}function zx(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Bx(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=Nx(e),l=Fx(e),h=kx(e),d=Ox(e),f=zx(e),m=Ax(e),g=Rx(r),x=s.createProgram(),p,u,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(_r).join(`
`),p.length>0&&(p+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(_r).join(`
`),u.length>0&&(u+=`
`)):(p=[Su(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_r).join(`
`),u=[Su(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Si?"#define TONE_MAPPING":"",e.toneMapping!==Si?Qt.tonemapping_pars_fragment:"",e.toneMapping!==Si?wx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,Ex("linearToOutputTexel",e.outputColorSpace),Tx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(_r).join(`
`)),a=rl(a),a=yu(a,e),a=Mu(a,e),o=rl(o),o=yu(o,e),o=Mu(o,e),a=bu(a),o=bu(o),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,u=["#define varying in",e.glslVersion===Fh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Fh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let _=v+p+a,y=v+u+o,A=xu(s,s.VERTEX_SHADER,_),C=xu(s,s.FRAGMENT_SHADER,y);s.attachShader(x,A),s.attachShader(x,C),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function R(T){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(x).trim(),O=s.getShaderInfoLog(A).trim(),k=s.getShaderInfoLog(C).trim(),Y=!0,W=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,A,C);else{let G=vu(s,A,"vertex"),D=vu(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+F+`
`+G+`
`+D)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(O===""||k==="")&&(W=!1);W&&(T.diagnostics={runnable:Y,programLog:F,vertexShader:{log:O,prefix:p},fragmentShader:{log:k,prefix:u}})}s.deleteShader(A),s.deleteShader(C),I=new Cs(s,x),S=Cx(s,x)}let I;this.getUniforms=function(){return I===void 0&&R(this),I};let S;this.getAttributes=function(){return S===void 0&&R(this),S};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,yx)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Mx++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=C,this}var Hx=0,al=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ol(t),e.set(t,n)),n}},ol=class{constructor(t){this.id=Hx++,this.code=t,this.usedTimes=0}};function Vx(i,t,e,n,s,r,a){let o=new Na,c=new al,l=new Set,h=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures,m=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return l.add(S),S===0?"uv":`uv${S}`}function p(S,M,T,F,O){let k=F.fog,Y=O.geometry,W=S.isMeshStandardMaterial?F.environment:null,G=(S.isMeshStandardMaterial?e:t).get(S.envMap||W),D=G&&G.mapping===ro?G.image.height:null,j=g[S.type];S.precision!==null&&(m=s.getMaxPrecision(S.precision),m!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",m,"instead."));let ht=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,gt=ht!==void 0?ht.length:0,Ut=0;Y.morphAttributes.position!==void 0&&(Ut=1),Y.morphAttributes.normal!==void 0&&(Ut=2),Y.morphAttributes.color!==void 0&&(Ut=3);let $t,K,Q,xt;if(j){let fe=Fn[j];$t=fe.vertexShader,K=fe.fragmentShader}else $t=S.vertexShader,K=S.fragmentShader,c.update(S),Q=c.getVertexShaderID(S),xt=c.getFragmentShaderID(S);let dt=i.getRenderTarget(),N=i.state.buffers.depth.getReversed(),Z=O.isInstancedMesh===!0,at=O.isBatchedMesh===!0,pt=!!S.map,$=!!S.matcap,st=!!G,L=!!S.aoMap,Et=!!S.lightMap,ot=!!S.bumpMap,bt=!!S.normalMap,vt=!!S.displacementMap,Ht=!!S.emissiveMap,wt=!!S.metalnessMap,P=!!S.roughnessMap,E=S.anisotropy>0,V=S.clearcoat>0,tt=S.dispersion>0,rt=S.iridescence>0,J=S.sheen>0,Tt=S.transmission>0,Mt=E&&!!S.anisotropyMap,It=V&&!!S.clearcoatMap,ie=V&&!!S.clearcoatNormalMap,ft=V&&!!S.clearcoatRoughnessMap,Lt=rt&&!!S.iridescenceMap,Gt=rt&&!!S.iridescenceThicknessMap,Xt=J&&!!S.sheenColorMap,Dt=J&&!!S.sheenRoughnessMap,re=!!S.specularMap,jt=!!S.specularColorMap,ye=!!S.specularIntensityMap,z=Tt&&!!S.transmissionMap,At=Tt&&!!S.thicknessMap,et=!!S.gradientMap,ct=!!S.alphaMap,Pt=S.alphaTest>0,Rt=!!S.alphaHash,Zt=!!S.extensions,Ce=Si;S.toneMapped&&(dt===null||dt.isXRRenderTarget===!0)&&(Ce=i.toneMapping);let Ye={shaderID:j,shaderType:S.type,shaderName:S.name,vertexShader:$t,fragmentShader:K,defines:S.defines,customVertexShaderID:Q,customFragmentShaderID:xt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:m,batching:at,batchingColor:at&&O._colorsTexture!==null,instancing:Z,instancingColor:Z&&O.instanceColor!==null,instancingMorph:Z&&O.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:dt===null?i.outputColorSpace:dt.isXRRenderTarget===!0?dt.texture.colorSpace:Gs,alphaToCoverage:!!S.alphaToCoverage,map:pt,matcap:$,envMap:st,envMapMode:st&&G.mapping,envMapCubeUVHeight:D,aoMap:L,lightMap:Et,bumpMap:ot,normalMap:bt,displacementMap:f&&vt,emissiveMap:Ht,normalMapObjectSpace:bt&&S.normalMapType===qf,normalMapTangentSpace:bt&&S.normalMapType===Qu,metalnessMap:wt,roughnessMap:P,anisotropy:E,anisotropyMap:Mt,clearcoat:V,clearcoatMap:It,clearcoatNormalMap:ie,clearcoatRoughnessMap:ft,dispersion:tt,iridescence:rt,iridescenceMap:Lt,iridescenceThicknessMap:Gt,sheen:J,sheenColorMap:Xt,sheenRoughnessMap:Dt,specularMap:re,specularColorMap:jt,specularIntensityMap:ye,transmission:Tt,transmissionMap:z,thicknessMap:At,gradientMap:et,opaque:S.transparent===!1&&S.blending===Ts&&S.alphaToCoverage===!1,alphaMap:ct,alphaTest:Pt,alphaHash:Rt,combine:S.combine,mapUv:pt&&x(S.map.channel),aoMapUv:L&&x(S.aoMap.channel),lightMapUv:Et&&x(S.lightMap.channel),bumpMapUv:ot&&x(S.bumpMap.channel),normalMapUv:bt&&x(S.normalMap.channel),displacementMapUv:vt&&x(S.displacementMap.channel),emissiveMapUv:Ht&&x(S.emissiveMap.channel),metalnessMapUv:wt&&x(S.metalnessMap.channel),roughnessMapUv:P&&x(S.roughnessMap.channel),anisotropyMapUv:Mt&&x(S.anisotropyMap.channel),clearcoatMapUv:It&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:ie&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ft&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Lt&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:Gt&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Xt&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Dt&&x(S.sheenRoughnessMap.channel),specularMapUv:re&&x(S.specularMap.channel),specularColorMapUv:jt&&x(S.specularColorMap.channel),specularIntensityMapUv:ye&&x(S.specularIntensityMap.channel),transmissionMapUv:z&&x(S.transmissionMap.channel),thicknessMapUv:At&&x(S.thicknessMap.channel),alphaMapUv:ct&&x(S.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(bt||E),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!Y.attributes.uv&&(pt||ct),fog:!!k,useFog:S.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:N,skinning:O.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:gt,morphTextureStride:Ut,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ce,decodeVideoTexture:pt&&S.map.isVideoTexture===!0&&ae.getTransfer(S.map.colorSpace)===ge,decodeVideoTextureEmissive:Ht&&S.emissiveMap.isVideoTexture===!0&&ae.getTransfer(S.emissiveMap.colorSpace)===ge,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Rn,flipSided:S.side===Ge,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Zt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&S.extensions.multiDraw===!0||at)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ye.vertexUv1s=l.has(1),Ye.vertexUv2s=l.has(2),Ye.vertexUv3s=l.has(3),l.clear(),Ye}function u(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let T in S.defines)M.push(T),M.push(S.defines[T]);return S.isRawShaderMaterial===!1&&(v(M,S),_(M,S),M.push(i.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function v(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function _(S,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),S.push(o.mask)}function y(S){let M=g[S.type],T;if(M){let F=Fn[M];T=ql.clone(F.uniforms)}else T=S.uniforms;return T}function A(S,M){let T;for(let F=0,O=h.length;F<O;F++){let k=h[F];if(k.cacheKey===M){T=k,++T.usedTimes;break}}return T===void 0&&(T=new Bx(i,M,S,r),h.push(T)),T}function C(S){if(--S.usedTimes===0){let M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function R(S){c.remove(S)}function I(){c.dispose()}return{getParameters:p,getProgramCacheKey:u,getUniforms:y,acquireProgram:A,releaseProgram:C,releaseShaderCache:R,programs:h,dispose:I}}function Gx(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Wx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Eu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function wu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d,f,m,g,x,p){let u=i[t];return u===void 0?(u={id:d.id,object:d,geometry:f,material:m,groupOrder:g,renderOrder:d.renderOrder,z:x,group:p},i[t]=u):(u.id=d.id,u.object=d,u.geometry=f,u.material=m,u.groupOrder=g,u.renderOrder=d.renderOrder,u.z=x,u.group=p),t++,u}function o(d,f,m,g,x,p){let u=a(d,f,m,g,x,p);m.transmission>0?n.push(u):m.transparent===!0?s.push(u):e.push(u)}function c(d,f,m,g,x,p){let u=a(d,f,m,g,x,p);m.transmission>0?n.unshift(u):m.transparent===!0?s.unshift(u):e.unshift(u)}function l(d,f){e.length>1&&e.sort(d||Wx),n.length>1&&n.sort(f||Eu),s.length>1&&s.sort(f||Eu)}function h(){for(let d=t,f=i.length;d<f;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function Xx(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new wu,i.set(n,[a])):s>=r.length?(a=new wu,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function qx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new Bt};break;case"SpotLight":e={position:new U,direction:new U,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":e={color:new Bt,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function Yx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var $x=0;function Zx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Jx(i){let t=new qx,e=Yx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new U);let s=new U,r=new oe,a=new oe;function o(l){let h=0,d=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let m=0,g=0,x=0,p=0,u=0,v=0,_=0,y=0,A=0,C=0,R=0;l.sort(Zx);for(let S=0,M=l.length;S<M;S++){let T=l[S],F=T.color,O=T.intensity,k=T.distance,Y=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)h+=F.r*O,d+=F.g*O,f+=F.b*O;else if(T.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(T.sh.coefficients[W],O);R++}else if(T.isDirectionalLight){let W=t.get(T);if(W.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let G=T.shadow,D=e.get(T);D.shadowIntensity=G.intensity,D.shadowBias=G.bias,D.shadowNormalBias=G.normalBias,D.shadowRadius=G.radius,D.shadowMapSize=G.mapSize,n.directionalShadow[m]=D,n.directionalShadowMap[m]=Y,n.directionalShadowMatrix[m]=T.shadow.matrix,v++}n.directional[m]=W,m++}else if(T.isSpotLight){let W=t.get(T);W.position.setFromMatrixPosition(T.matrixWorld),W.color.copy(F).multiplyScalar(O),W.distance=k,W.coneCos=Math.cos(T.angle),W.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),W.decay=T.decay,n.spot[x]=W;let G=T.shadow;if(T.map&&(n.spotLightMap[A]=T.map,A++,G.updateMatrices(T),T.castShadow&&C++),n.spotLightMatrix[x]=G.matrix,T.castShadow){let D=e.get(T);D.shadowIntensity=G.intensity,D.shadowBias=G.bias,D.shadowNormalBias=G.normalBias,D.shadowRadius=G.radius,D.shadowMapSize=G.mapSize,n.spotShadow[x]=D,n.spotShadowMap[x]=Y,y++}x++}else if(T.isRectAreaLight){let W=t.get(T);W.color.copy(F).multiplyScalar(O),W.halfWidth.set(T.width*.5,0,0),W.halfHeight.set(0,T.height*.5,0),n.rectArea[p]=W,p++}else if(T.isPointLight){let W=t.get(T);if(W.color.copy(T.color).multiplyScalar(T.intensity),W.distance=T.distance,W.decay=T.decay,T.castShadow){let G=T.shadow,D=e.get(T);D.shadowIntensity=G.intensity,D.shadowBias=G.bias,D.shadowNormalBias=G.normalBias,D.shadowRadius=G.radius,D.shadowMapSize=G.mapSize,D.shadowCameraNear=G.camera.near,D.shadowCameraFar=G.camera.far,n.pointShadow[g]=D,n.pointShadowMap[g]=Y,n.pointShadowMatrix[g]=T.shadow.matrix,_++}n.point[g]=W,g++}else if(T.isHemisphereLight){let W=t.get(T);W.skyColor.copy(T.color).multiplyScalar(O),W.groundColor.copy(T.groundColor).multiplyScalar(O),n.hemi[u]=W,u++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=St.LTC_FLOAT_1,n.rectAreaLTC2=St.LTC_FLOAT_2):(n.rectAreaLTC1=St.LTC_HALF_1,n.rectAreaLTC2=St.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;let I=n.hash;(I.directionalLength!==m||I.pointLength!==g||I.spotLength!==x||I.rectAreaLength!==p||I.hemiLength!==u||I.numDirectionalShadows!==v||I.numPointShadows!==_||I.numSpotShadows!==y||I.numSpotMaps!==A||I.numLightProbes!==R)&&(n.directional.length=m,n.spot.length=x,n.rectArea.length=p,n.point.length=g,n.hemi.length=u,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=y+A-C,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=R,I.directionalLength=m,I.pointLength=g,I.spotLength=x,I.rectAreaLength=p,I.hemiLength=u,I.numDirectionalShadows=v,I.numPointShadows=_,I.numSpotShadows=y,I.numSpotMaps=A,I.numLightProbes=R,n.version=$x++)}function c(l,h){let d=0,f=0,m=0,g=0,x=0,p=h.matrixWorldInverse;for(let u=0,v=l.length;u<v;u++){let _=l[u];if(_.isDirectionalLight){let y=n.directional[d];y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(p),d++}else if(_.isSpotLight){let y=n.spot[m];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(p),y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(p),m++}else if(_.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(p),a.identity(),r.copy(_.matrixWorld),r.premultiply(p),a.extractRotation(r),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),g++}else if(_.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(p),f++}else if(_.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(p),x++}}}return{setup:o,setupView:c,state:n}}function Tu(i){let t=new Jx(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Kx(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Tu(i),t.set(s,[o])):r>=a.length?(o=new Tu(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var cl=class extends ci{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Wf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ll=class extends ci{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},jx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Qx=`uniform sampler2D shadow_pass;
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
}`;function t_(i,t,e){let n=new Ar,s=new ut,r=new ut,a=new xe,o=new cl({depthPacking:Xf}),c=new ll,l={},h=e.maxTextureSize,d={[Ei]:Ge,[Ge]:Ei,[Rn]:Rn},f=new vn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:jx,fragmentShader:Qx}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let g=new Pe;g.setAttribute("position",new We(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new it(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hu;let u=this.type;this.render=function(C,R,I){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||C.length===0)return;let S=i.getRenderTarget(),M=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),F=i.state;F.setBlending(bi),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let O=u!==ei&&this.type===ei,k=u===ei&&this.type!==ei;for(let Y=0,W=C.length;Y<W;Y++){let G=C[Y],D=G.shadow;if(D===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let j=D.getFrameExtents();if(s.multiply(j),r.copy(D.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/j.x),s.x=r.x*j.x,D.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/j.y),s.y=r.y*j.y,D.mapSize.y=r.y)),D.map===null||O===!0||k===!0){let gt=this.type!==ei?{minFilter:dn,magFilter:dn}:{};D.map!==null&&D.map.dispose(),D.map=new oi(s.x,s.y,gt),D.map.texture.name=G.name+".shadowMap",D.camera.updateProjectionMatrix()}i.setRenderTarget(D.map),i.clear();let ht=D.getViewportCount();for(let gt=0;gt<ht;gt++){let Ut=D.getViewport(gt);a.set(r.x*Ut.x,r.y*Ut.y,r.x*Ut.z,r.y*Ut.w),F.viewport(a),D.updateMatrices(G,gt),n=D.getFrustum(),y(R,I,D.camera,G,this.type)}D.isPointLightShadow!==!0&&this.type===ei&&v(D,I),D.needsUpdate=!1}u=this.type,p.needsUpdate=!1,i.setRenderTarget(S,M,T)};function v(C,R){let I=t.update(x);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,m.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new oi(s.x,s.y)),f.uniforms.shadow_pass.value=C.map.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(R,null,I,f,x,null),m.uniforms.shadow_pass.value=C.mapPass.texture,m.uniforms.resolution.value=C.mapSize,m.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(R,null,I,m,x,null)}function _(C,R,I,S){let M=null,T=I.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(T!==void 0)M=T;else if(M=I.isPointLight===!0?c:o,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let F=M.uuid,O=R.uuid,k=l[F];k===void 0&&(k={},l[F]=k);let Y=k[O];Y===void 0&&(Y=M.clone(),k[O]=Y,R.addEventListener("dispose",A)),M=Y}if(M.visible=R.visible,M.wireframe=R.wireframe,S===ei?M.side=R.shadowSide!==null?R.shadowSide:R.side:M.side=R.shadowSide!==null?R.shadowSide:d[R.side],M.alphaMap=R.alphaMap,M.alphaTest=R.alphaTest,M.map=R.map,M.clipShadows=R.clipShadows,M.clippingPlanes=R.clippingPlanes,M.clipIntersection=R.clipIntersection,M.displacementMap=R.displacementMap,M.displacementScale=R.displacementScale,M.displacementBias=R.displacementBias,M.wireframeLinewidth=R.wireframeLinewidth,M.linewidth=R.linewidth,I.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let F=i.properties.get(M);F.light=I}return M}function y(C,R,I,S,M){if(C.visible===!1)return;if(C.layers.test(R.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&M===ei)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,C.matrixWorld);let O=t.update(C),k=C.material;if(Array.isArray(k)){let Y=O.groups;for(let W=0,G=Y.length;W<G;W++){let D=Y[W],j=k[D.materialIndex];if(j&&j.visible){let ht=_(C,j,S,M);C.onBeforeShadow(i,C,R,I,O,ht,D),i.renderBufferDirect(I,null,O,ht,C,D),C.onAfterShadow(i,C,R,I,O,ht,D)}}}else if(k.visible){let Y=_(C,k,S,M);C.onBeforeShadow(i,C,R,I,O,Y,null),i.renderBufferDirect(I,null,O,Y,C,null),C.onAfterShadow(i,C,R,I,O,Y,null)}}let F=C.children;for(let O=0,k=F.length;O<k;O++)y(F[O],R,I,S,M)}function A(C){C.target.removeEventListener("dispose",A);for(let I in l){let S=l[I],M=C.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}var e_={[fc]:pc,[mc]:_c,[gc]:vc,[Is]:xc,[pc]:fc,[_c]:mc,[vc]:gc,[xc]:Is};function n_(i,t){function e(){let z=!1,At=new xe,et=null,ct=new xe(0,0,0,0);return{setMask:function(Pt){et!==Pt&&!z&&(i.colorMask(Pt,Pt,Pt,Pt),et=Pt)},setLocked:function(Pt){z=Pt},setClear:function(Pt,Rt,Zt,Ce,Ye){Ye===!0&&(Pt*=Ce,Rt*=Ce,Zt*=Ce),At.set(Pt,Rt,Zt,Ce),ct.equals(At)===!1&&(i.clearColor(Pt,Rt,Zt,Ce),ct.copy(At))},reset:function(){z=!1,et=null,ct.set(-1,0,0,0)}}}function n(){let z=!1,At=!1,et=null,ct=null,Pt=null;return{setReversed:function(Rt){if(At!==Rt){let Zt=t.get("EXT_clip_control");At?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT);let Ce=Pt;Pt=null,this.setClear(Ce)}At=Rt},getReversed:function(){return At},setTest:function(Rt){Rt?dt(i.DEPTH_TEST):N(i.DEPTH_TEST)},setMask:function(Rt){et!==Rt&&!z&&(i.depthMask(Rt),et=Rt)},setFunc:function(Rt){if(At&&(Rt=e_[Rt]),ct!==Rt){switch(Rt){case fc:i.depthFunc(i.NEVER);break;case pc:i.depthFunc(i.ALWAYS);break;case mc:i.depthFunc(i.LESS);break;case Is:i.depthFunc(i.LEQUAL);break;case gc:i.depthFunc(i.EQUAL);break;case xc:i.depthFunc(i.GEQUAL);break;case _c:i.depthFunc(i.GREATER);break;case vc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ct=Rt}},setLocked:function(Rt){z=Rt},setClear:function(Rt){Pt!==Rt&&(At&&(Rt=1-Rt),i.clearDepth(Rt),Pt=Rt)},reset:function(){z=!1,et=null,ct=null,Pt=null,At=!1}}}function s(){let z=!1,At=null,et=null,ct=null,Pt=null,Rt=null,Zt=null,Ce=null,Ye=null;return{setTest:function(fe){z||(fe?dt(i.STENCIL_TEST):N(i.STENCIL_TEST))},setMask:function(fe){At!==fe&&!z&&(i.stencilMask(fe),At=fe)},setFunc:function(fe,Sn,$n){(et!==fe||ct!==Sn||Pt!==$n)&&(i.stencilFunc(fe,Sn,$n),et=fe,ct=Sn,Pt=$n)},setOp:function(fe,Sn,$n){(Rt!==fe||Zt!==Sn||Ce!==$n)&&(i.stencilOp(fe,Sn,$n),Rt=fe,Zt=Sn,Ce=$n)},setLocked:function(fe){z=fe},setClear:function(fe){Ye!==fe&&(i.clearStencil(fe),Ye=fe)},reset:function(){z=!1,At=null,et=null,ct=null,Pt=null,Rt=null,Zt=null,Ce=null,Ye=null}}}let r=new e,a=new n,o=new s,c=new WeakMap,l=new WeakMap,h={},d={},f=new WeakMap,m=[],g=null,x=!1,p=null,u=null,v=null,_=null,y=null,A=null,C=null,R=new Bt(0,0,0),I=0,S=!1,M=null,T=null,F=null,O=null,k=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,G=0,D=i.getParameter(i.VERSION);D.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(D)[1]),W=G>=1):D.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),W=G>=2);let j=null,ht={},gt=i.getParameter(i.SCISSOR_BOX),Ut=i.getParameter(i.VIEWPORT),$t=new xe().fromArray(gt),K=new xe().fromArray(Ut);function Q(z,At,et,ct){let Pt=new Uint8Array(4),Rt=i.createTexture();i.bindTexture(z,Rt),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Zt=0;Zt<et;Zt++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(At,0,i.RGBA,1,1,ct,0,i.RGBA,i.UNSIGNED_BYTE,Pt):i.texImage2D(At+Zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Pt);return Rt}let xt={};xt[i.TEXTURE_2D]=Q(i.TEXTURE_2D,i.TEXTURE_2D,1),xt[i.TEXTURE_CUBE_MAP]=Q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),xt[i.TEXTURE_2D_ARRAY]=Q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),xt[i.TEXTURE_3D]=Q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),dt(i.DEPTH_TEST),a.setFunc(Is),ot(!1),bt(Rh),dt(i.CULL_FACE),L(bi);function dt(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function N(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function Z(z,At){return d[z]!==At?(i.bindFramebuffer(z,At),d[z]=At,z===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=At),z===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=At),!0):!1}function at(z,At){let et=m,ct=!1;if(z){et=f.get(At),et===void 0&&(et=[],f.set(At,et));let Pt=z.textures;if(et.length!==Pt.length||et[0]!==i.COLOR_ATTACHMENT0){for(let Rt=0,Zt=Pt.length;Rt<Zt;Rt++)et[Rt]=i.COLOR_ATTACHMENT0+Rt;et.length=Pt.length,ct=!0}}else et[0]!==i.BACK&&(et[0]=i.BACK,ct=!0);ct&&i.drawBuffers(et)}function pt(z){return g!==z?(i.useProgram(z),g=z,!0):!1}let $={[Vi]:i.FUNC_ADD,[_f]:i.FUNC_SUBTRACT,[vf]:i.FUNC_REVERSE_SUBTRACT};$[yf]=i.MIN,$[Mf]=i.MAX;let st={[bf]:i.ZERO,[Sf]:i.ONE,[Ef]:i.SRC_COLOR,[uc]:i.SRC_ALPHA,[If]:i.SRC_ALPHA_SATURATE,[Rf]:i.DST_COLOR,[Tf]:i.DST_ALPHA,[wf]:i.ONE_MINUS_SRC_COLOR,[dc]:i.ONE_MINUS_SRC_ALPHA,[Cf]:i.ONE_MINUS_DST_COLOR,[Af]:i.ONE_MINUS_DST_ALPHA,[Pf]:i.CONSTANT_COLOR,[Lf]:i.ONE_MINUS_CONSTANT_COLOR,[Df]:i.CONSTANT_ALPHA,[Uf]:i.ONE_MINUS_CONSTANT_ALPHA};function L(z,At,et,ct,Pt,Rt,Zt,Ce,Ye,fe){if(z===bi){x===!0&&(N(i.BLEND),x=!1);return}if(x===!1&&(dt(i.BLEND),x=!0),z!==xf){if(z!==p||fe!==S){if((u!==Vi||y!==Vi)&&(i.blendEquation(i.FUNC_ADD),u=Vi,y=Vi),fe)switch(z){case Ts:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ch:i.blendFunc(i.ONE,i.ONE);break;case Ih:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ph:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Ts:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ch:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Ih:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ph:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}v=null,_=null,A=null,C=null,R.set(0,0,0),I=0,p=z,S=fe}return}Pt=Pt||At,Rt=Rt||et,Zt=Zt||ct,(At!==u||Pt!==y)&&(i.blendEquationSeparate($[At],$[Pt]),u=At,y=Pt),(et!==v||ct!==_||Rt!==A||Zt!==C)&&(i.blendFuncSeparate(st[et],st[ct],st[Rt],st[Zt]),v=et,_=ct,A=Rt,C=Zt),(Ce.equals(R)===!1||Ye!==I)&&(i.blendColor(Ce.r,Ce.g,Ce.b,Ye),R.copy(Ce),I=Ye),p=z,S=!1}function Et(z,At){z.side===Rn?N(i.CULL_FACE):dt(i.CULL_FACE);let et=z.side===Ge;At&&(et=!et),ot(et),z.blending===Ts&&z.transparent===!1?L(bi):L(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),r.setMask(z.colorWrite);let ct=z.stencilWrite;o.setTest(ct),ct&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Ht(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?dt(i.SAMPLE_ALPHA_TO_COVERAGE):N(i.SAMPLE_ALPHA_TO_COVERAGE)}function ot(z){M!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),M=z)}function bt(z){z!==mf?(dt(i.CULL_FACE),z!==T&&(z===Rh?i.cullFace(i.BACK):z===gf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):N(i.CULL_FACE),T=z}function vt(z){z!==F&&(W&&i.lineWidth(z),F=z)}function Ht(z,At,et){z?(dt(i.POLYGON_OFFSET_FILL),(O!==At||k!==et)&&(i.polygonOffset(At,et),O=At,k=et)):N(i.POLYGON_OFFSET_FILL)}function wt(z){z?dt(i.SCISSOR_TEST):N(i.SCISSOR_TEST)}function P(z){z===void 0&&(z=i.TEXTURE0+Y-1),j!==z&&(i.activeTexture(z),j=z)}function E(z,At,et){et===void 0&&(j===null?et=i.TEXTURE0+Y-1:et=j);let ct=ht[et];ct===void 0&&(ct={type:void 0,texture:void 0},ht[et]=ct),(ct.type!==z||ct.texture!==At)&&(j!==et&&(i.activeTexture(et),j=et),i.bindTexture(z,At||xt[z]),ct.type=z,ct.texture=At)}function V(){let z=ht[j];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function tt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function rt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function J(){try{i.texSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Tt(){try{i.texSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Mt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function It(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ie(){try{i.texStorage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ft(){try{i.texStorage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Lt(){try{i.texImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Gt(){try{i.texImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Xt(z){$t.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),$t.copy(z))}function Dt(z){K.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),K.copy(z))}function re(z,At){let et=l.get(At);et===void 0&&(et=new WeakMap,l.set(At,et));let ct=et.get(z);ct===void 0&&(ct=i.getUniformBlockIndex(At,z.name),et.set(z,ct))}function jt(z,At){let ct=l.get(At).get(z);c.get(At)!==ct&&(i.uniformBlockBinding(At,ct,z.__bindingPointIndex),c.set(At,ct))}function ye(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},j=null,ht={},d={},f=new WeakMap,m=[],g=null,x=!1,p=null,u=null,v=null,_=null,y=null,A=null,C=null,R=new Bt(0,0,0),I=0,S=!1,M=null,T=null,F=null,O=null,k=null,$t.set(0,0,i.canvas.width,i.canvas.height),K.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:dt,disable:N,bindFramebuffer:Z,drawBuffers:at,useProgram:pt,setBlending:L,setMaterial:Et,setFlipSided:ot,setCullFace:bt,setLineWidth:vt,setPolygonOffset:Ht,setScissorTest:wt,activeTexture:P,bindTexture:E,unbindTexture:V,compressedTexImage2D:tt,compressedTexImage3D:rt,texImage2D:Lt,texImage3D:Gt,updateUBOMapping:re,uniformBlockBinding:jt,texStorage2D:ie,texStorage3D:ft,texSubImage2D:J,texSubImage3D:Tt,compressedTexSubImage2D:Mt,compressedTexSubImage3D:It,scissor:Xt,viewport:Dt,reset:ye}}function Au(i,t,e,n){let s=i_(n);switch(e){case Yu:return i*t;case Zu:return i*t;case Ju:return i*t*2;case Bl:return i*t/s.components*s.byteLength;case Hl:return i*t/s.components*s.byteLength;case Ku:return i*t*2/s.components*s.byteLength;case Vl:return i*t*2/s.components*s.byteLength;case $u:return i*t*3/s.components*s.byteLength;case In:return i*t*4/s.components*s.byteLength;case Gl:return i*t*4/s.components*s.byteLength;case Ea:case wa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ta:case Aa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ec:case Tc:return Math.max(i,16)*Math.max(t,8)/4;case Sc:case wc:return Math.max(i,8)*Math.max(t,8)/2;case Ac:case Rc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Cc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ic:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Pc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Lc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Dc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Uc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Nc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Fc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case kc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Oc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case zc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Bc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Hc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Vc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Gc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ra:case Wc:case Xc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ju:case qc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Yc:case $c:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function i_(i){switch(i){case ai:case Wu:return{byteLength:1,components:1};case Tr:case Xu:case kr:return{byteLength:2,components:1};case Ol:case zl:return{byteLength:2,components:4};case Xi:case kl:case On:return{byteLength:4,components:1};case qu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function s_(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ut,h=new WeakMap,d,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,E){return m?new OffscreenCanvas(P,E):Pa("canvas")}function x(P,E,V){let tt=1,rt=wt(P);if((rt.width>V||rt.height>V)&&(tt=V/Math.max(rt.width,rt.height)),tt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let J=Math.floor(tt*rt.width),Tt=Math.floor(tt*rt.height);d===void 0&&(d=g(J,Tt));let Mt=E?g(J,Tt):d;return Mt.width=J,Mt.height=Tt,Mt.getContext("2d").drawImage(P,0,0,J,Tt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+J+"x"+Tt+")."),Mt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),P;return P}function p(P){return P.generateMipmaps}function u(P){i.generateMipmap(P)}function v(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(P,E,V,tt,rt=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let J=E;if(E===i.RED&&(V===i.FLOAT&&(J=i.R32F),V===i.HALF_FLOAT&&(J=i.R16F),V===i.UNSIGNED_BYTE&&(J=i.R8)),E===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.R8UI),V===i.UNSIGNED_SHORT&&(J=i.R16UI),V===i.UNSIGNED_INT&&(J=i.R32UI),V===i.BYTE&&(J=i.R8I),V===i.SHORT&&(J=i.R16I),V===i.INT&&(J=i.R32I)),E===i.RG&&(V===i.FLOAT&&(J=i.RG32F),V===i.HALF_FLOAT&&(J=i.RG16F),V===i.UNSIGNED_BYTE&&(J=i.RG8)),E===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RG8UI),V===i.UNSIGNED_SHORT&&(J=i.RG16UI),V===i.UNSIGNED_INT&&(J=i.RG32UI),V===i.BYTE&&(J=i.RG8I),V===i.SHORT&&(J=i.RG16I),V===i.INT&&(J=i.RG32I)),E===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RGB8UI),V===i.UNSIGNED_SHORT&&(J=i.RGB16UI),V===i.UNSIGNED_INT&&(J=i.RGB32UI),V===i.BYTE&&(J=i.RGB8I),V===i.SHORT&&(J=i.RGB16I),V===i.INT&&(J=i.RGB32I)),E===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),V===i.UNSIGNED_INT&&(J=i.RGBA32UI),V===i.BYTE&&(J=i.RGBA8I),V===i.SHORT&&(J=i.RGBA16I),V===i.INT&&(J=i.RGBA32I)),E===i.RGB&&V===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),E===i.RGBA){let Tt=rt?ao:ae.getTransfer(tt);V===i.FLOAT&&(J=i.RGBA32F),V===i.HALF_FLOAT&&(J=i.RGBA16F),V===i.UNSIGNED_BYTE&&(J=Tt===ge?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function y(P,E){let V;return P?E===null||E===Xi||E===Ds?V=i.DEPTH24_STENCIL8:E===On?V=i.DEPTH32F_STENCIL8:E===Tr&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Xi||E===Ds?V=i.DEPTH_COMPONENT24:E===On?V=i.DEPTH_COMPONENT32F:E===Tr&&(V=i.DEPTH_COMPONENT16),V}function A(P,E){return p(P)===!0||P.isFramebufferTexture&&P.minFilter!==dn&&P.minFilter!==kn?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function C(P){let E=P.target;E.removeEventListener("dispose",C),I(E),E.isVideoTexture&&h.delete(E)}function R(P){let E=P.target;E.removeEventListener("dispose",R),M(E)}function I(P){let E=n.get(P);if(E.__webglInit===void 0)return;let V=P.source,tt=f.get(V);if(tt){let rt=tt[E.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&S(P),Object.keys(tt).length===0&&f.delete(V)}n.remove(P)}function S(P){let E=n.get(P);i.deleteTexture(E.__webglTexture);let V=P.source,tt=f.get(V);delete tt[E.__cacheKey],a.memory.textures--}function M(P){let E=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(E.__webglFramebuffer[tt]))for(let rt=0;rt<E.__webglFramebuffer[tt].length;rt++)i.deleteFramebuffer(E.__webglFramebuffer[tt][rt]);else i.deleteFramebuffer(E.__webglFramebuffer[tt]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[tt])}else{if(Array.isArray(E.__webglFramebuffer))for(let tt=0;tt<E.__webglFramebuffer.length;tt++)i.deleteFramebuffer(E.__webglFramebuffer[tt]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let tt=0;tt<E.__webglColorRenderbuffer.length;tt++)E.__webglColorRenderbuffer[tt]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[tt]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let V=P.textures;for(let tt=0,rt=V.length;tt<rt;tt++){let J=n.get(V[tt]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),a.memory.textures--),n.remove(V[tt])}n.remove(P)}let T=0;function F(){T=0}function O(){let P=T;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),T+=1,P}function k(P){let E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function Y(P,E){let V=n.get(P);if(P.isVideoTexture&&vt(P),P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){let tt=P.image;if(tt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(V,P,E);return}}e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+E)}function W(P,E){let V=n.get(P);if(P.version>0&&V.__version!==P.version){K(V,P,E);return}e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+E)}function G(P,E){let V=n.get(P);if(P.version>0&&V.__version!==P.version){K(V,P,E);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+E)}function D(P,E){let V=n.get(P);if(P.version>0&&V.__version!==P.version){Q(V,P,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+E)}let j={[wr]:i.REPEAT,[Wi]:i.CLAMP_TO_EDGE,[bc]:i.MIRRORED_REPEAT},ht={[dn]:i.NEAREST,[Gf]:i.NEAREST_MIPMAP_NEAREST,[Yr]:i.NEAREST_MIPMAP_LINEAR,[kn]:i.LINEAR,[Po]:i.LINEAR_MIPMAP_NEAREST,[ii]:i.LINEAR_MIPMAP_LINEAR},gt={[Yf]:i.NEVER,[Qf]:i.ALWAYS,[$f]:i.LESS,[td]:i.LEQUAL,[Zf]:i.EQUAL,[jf]:i.GEQUAL,[Jf]:i.GREATER,[Kf]:i.NOTEQUAL};function Ut(P,E){if(E.type===On&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===kn||E.magFilter===Po||E.magFilter===Yr||E.magFilter===ii||E.minFilter===kn||E.minFilter===Po||E.minFilter===Yr||E.minFilter===ii)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,j[E.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,j[E.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,j[E.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,ht[E.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,ht[E.minFilter]),E.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,gt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===dn||E.minFilter!==Yr&&E.minFilter!==ii||E.type===On&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function $t(P,E){let V=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",C));let tt=E.source,rt=f.get(tt);rt===void 0&&(rt={},f.set(tt,rt));let J=k(E);if(J!==P.__cacheKey){rt[J]===void 0&&(rt[J]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),rt[J].usedTimes++;let Tt=rt[P.__cacheKey];Tt!==void 0&&(rt[P.__cacheKey].usedTimes--,Tt.usedTimes===0&&S(E)),P.__cacheKey=J,P.__webglTexture=rt[J].texture}return V}function K(P,E,V){let tt=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(tt=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(tt=i.TEXTURE_3D);let rt=$t(P,E),J=E.source;e.bindTexture(tt,P.__webglTexture,i.TEXTURE0+V);let Tt=n.get(J);if(J.version!==Tt.__version||rt===!0){e.activeTexture(i.TEXTURE0+V);let Mt=ae.getPrimaries(ae.workingColorSpace),It=E.colorSpace===yi?null:ae.getPrimaries(E.colorSpace),ie=E.colorSpace===yi||Mt===It?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let ft=x(E.image,!1,s.maxTextureSize);ft=Ht(E,ft);let Lt=r.convert(E.format,E.colorSpace),Gt=r.convert(E.type),Xt=_(E.internalFormat,Lt,Gt,E.colorSpace,E.isVideoTexture);Ut(tt,E);let Dt,re=E.mipmaps,jt=E.isVideoTexture!==!0,ye=Tt.__version===void 0||rt===!0,z=J.dataReady,At=A(E,ft);if(E.isDepthTexture)Xt=y(E.format===Us,E.type),ye&&(jt?e.texStorage2D(i.TEXTURE_2D,1,Xt,ft.width,ft.height):e.texImage2D(i.TEXTURE_2D,0,Xt,ft.width,ft.height,0,Lt,Gt,null));else if(E.isDataTexture)if(re.length>0){jt&&ye&&e.texStorage2D(i.TEXTURE_2D,At,Xt,re[0].width,re[0].height);for(let et=0,ct=re.length;et<ct;et++)Dt=re[et],jt?z&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,Dt.width,Dt.height,Lt,Gt,Dt.data):e.texImage2D(i.TEXTURE_2D,et,Xt,Dt.width,Dt.height,0,Lt,Gt,Dt.data);E.generateMipmaps=!1}else jt?(ye&&e.texStorage2D(i.TEXTURE_2D,At,Xt,ft.width,ft.height),z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ft.width,ft.height,Lt,Gt,ft.data)):e.texImage2D(i.TEXTURE_2D,0,Xt,ft.width,ft.height,0,Lt,Gt,ft.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){jt&&ye&&e.texStorage3D(i.TEXTURE_2D_ARRAY,At,Xt,re[0].width,re[0].height,ft.depth);for(let et=0,ct=re.length;et<ct;et++)if(Dt=re[et],E.format!==In)if(Lt!==null)if(jt){if(z)if(E.layerUpdates.size>0){let Pt=Au(Dt.width,Dt.height,E.format,E.type);for(let Rt of E.layerUpdates){let Zt=Dt.data.subarray(Rt*Pt/Dt.data.BYTES_PER_ELEMENT,(Rt+1)*Pt/Dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,Rt,Dt.width,Dt.height,1,Lt,Zt)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,Dt.width,Dt.height,ft.depth,Lt,Dt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,et,Xt,Dt.width,Dt.height,ft.depth,0,Dt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else jt?z&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,Dt.width,Dt.height,ft.depth,Lt,Gt,Dt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,et,Xt,Dt.width,Dt.height,ft.depth,0,Lt,Gt,Dt.data)}else{jt&&ye&&e.texStorage2D(i.TEXTURE_2D,At,Xt,re[0].width,re[0].height);for(let et=0,ct=re.length;et<ct;et++)Dt=re[et],E.format!==In?Lt!==null?jt?z&&e.compressedTexSubImage2D(i.TEXTURE_2D,et,0,0,Dt.width,Dt.height,Lt,Dt.data):e.compressedTexImage2D(i.TEXTURE_2D,et,Xt,Dt.width,Dt.height,0,Dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):jt?z&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,Dt.width,Dt.height,Lt,Gt,Dt.data):e.texImage2D(i.TEXTURE_2D,et,Xt,Dt.width,Dt.height,0,Lt,Gt,Dt.data)}else if(E.isDataArrayTexture)if(jt){if(ye&&e.texStorage3D(i.TEXTURE_2D_ARRAY,At,Xt,ft.width,ft.height,ft.depth),z)if(E.layerUpdates.size>0){let et=Au(ft.width,ft.height,E.format,E.type);for(let ct of E.layerUpdates){let Pt=ft.data.subarray(ct*et/ft.data.BYTES_PER_ELEMENT,(ct+1)*et/ft.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ct,ft.width,ft.height,1,Lt,Gt,Pt)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ft.width,ft.height,ft.depth,Lt,Gt,ft.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Xt,ft.width,ft.height,ft.depth,0,Lt,Gt,ft.data);else if(E.isData3DTexture)jt?(ye&&e.texStorage3D(i.TEXTURE_3D,At,Xt,ft.width,ft.height,ft.depth),z&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ft.width,ft.height,ft.depth,Lt,Gt,ft.data)):e.texImage3D(i.TEXTURE_3D,0,Xt,ft.width,ft.height,ft.depth,0,Lt,Gt,ft.data);else if(E.isFramebufferTexture){if(ye)if(jt)e.texStorage2D(i.TEXTURE_2D,At,Xt,ft.width,ft.height);else{let et=ft.width,ct=ft.height;for(let Pt=0;Pt<At;Pt++)e.texImage2D(i.TEXTURE_2D,Pt,Xt,et,ct,0,Lt,Gt,null),et>>=1,ct>>=1}}else if(re.length>0){if(jt&&ye){let et=wt(re[0]);e.texStorage2D(i.TEXTURE_2D,At,Xt,et.width,et.height)}for(let et=0,ct=re.length;et<ct;et++)Dt=re[et],jt?z&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,Lt,Gt,Dt):e.texImage2D(i.TEXTURE_2D,et,Xt,Lt,Gt,Dt);E.generateMipmaps=!1}else if(jt){if(ye){let et=wt(ft);e.texStorage2D(i.TEXTURE_2D,At,Xt,et.width,et.height)}z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Lt,Gt,ft)}else e.texImage2D(i.TEXTURE_2D,0,Xt,Lt,Gt,ft);p(E)&&u(tt),Tt.__version=J.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function Q(P,E,V){if(E.image.length!==6)return;let tt=$t(P,E),rt=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+V);let J=n.get(rt);if(rt.version!==J.__version||tt===!0){e.activeTexture(i.TEXTURE0+V);let Tt=ae.getPrimaries(ae.workingColorSpace),Mt=E.colorSpace===yi?null:ae.getPrimaries(E.colorSpace),It=E.colorSpace===yi||Tt===Mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);let ie=E.isCompressedTexture||E.image[0].isCompressedTexture,ft=E.image[0]&&E.image[0].isDataTexture,Lt=[];for(let ct=0;ct<6;ct++)!ie&&!ft?Lt[ct]=x(E.image[ct],!0,s.maxCubemapSize):Lt[ct]=ft?E.image[ct].image:E.image[ct],Lt[ct]=Ht(E,Lt[ct]);let Gt=Lt[0],Xt=r.convert(E.format,E.colorSpace),Dt=r.convert(E.type),re=_(E.internalFormat,Xt,Dt,E.colorSpace),jt=E.isVideoTexture!==!0,ye=J.__version===void 0||tt===!0,z=rt.dataReady,At=A(E,Gt);Ut(i.TEXTURE_CUBE_MAP,E);let et;if(ie){jt&&ye&&e.texStorage2D(i.TEXTURE_CUBE_MAP,At,re,Gt.width,Gt.height);for(let ct=0;ct<6;ct++){et=Lt[ct].mipmaps;for(let Pt=0;Pt<et.length;Pt++){let Rt=et[Pt];E.format!==In?Xt!==null?jt?z&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Pt,0,0,Rt.width,Rt.height,Xt,Rt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Pt,re,Rt.width,Rt.height,0,Rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):jt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Pt,0,0,Rt.width,Rt.height,Xt,Dt,Rt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Pt,re,Rt.width,Rt.height,0,Xt,Dt,Rt.data)}}}else{if(et=E.mipmaps,jt&&ye){et.length>0&&At++;let ct=wt(Lt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,At,re,ct.width,ct.height)}for(let ct=0;ct<6;ct++)if(ft){jt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,Lt[ct].width,Lt[ct].height,Xt,Dt,Lt[ct].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,re,Lt[ct].width,Lt[ct].height,0,Xt,Dt,Lt[ct].data);for(let Pt=0;Pt<et.length;Pt++){let Zt=et[Pt].image[ct].image;jt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Pt+1,0,0,Zt.width,Zt.height,Xt,Dt,Zt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Pt+1,re,Zt.width,Zt.height,0,Xt,Dt,Zt.data)}}else{jt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,Xt,Dt,Lt[ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,re,Xt,Dt,Lt[ct]);for(let Pt=0;Pt<et.length;Pt++){let Rt=et[Pt];jt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Pt+1,0,0,Xt,Dt,Rt.image[ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Pt+1,re,Xt,Dt,Rt.image[ct])}}}p(E)&&u(i.TEXTURE_CUBE_MAP),J.__version=rt.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function xt(P,E,V,tt,rt,J){let Tt=r.convert(V.format,V.colorSpace),Mt=r.convert(V.type),It=_(V.internalFormat,Tt,Mt,V.colorSpace),ie=n.get(E),ft=n.get(V);if(ft.__renderTarget=E,!ie.__hasExternalTextures){let Lt=Math.max(1,E.width>>J),Gt=Math.max(1,E.height>>J);rt===i.TEXTURE_3D||rt===i.TEXTURE_2D_ARRAY?e.texImage3D(rt,J,It,Lt,Gt,E.depth,0,Tt,Mt,null):e.texImage2D(rt,J,It,Lt,Gt,0,Tt,Mt,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),bt(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,rt,ft.__webglTexture,0,ot(E)):(rt===i.TEXTURE_2D||rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,tt,rt,ft.__webglTexture,J),e.bindFramebuffer(i.FRAMEBUFFER,null)}function dt(P,E,V){if(i.bindRenderbuffer(i.RENDERBUFFER,P),E.depthBuffer){let tt=E.depthTexture,rt=tt&&tt.isDepthTexture?tt.type:null,J=y(E.stencilBuffer,rt),Tt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=ot(E);bt(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Mt,J,E.width,E.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Mt,J,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,J,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Tt,i.RENDERBUFFER,P)}else{let tt=E.textures;for(let rt=0;rt<tt.length;rt++){let J=tt[rt],Tt=r.convert(J.format,J.colorSpace),Mt=r.convert(J.type),It=_(J.internalFormat,Tt,Mt,J.colorSpace),ie=ot(E);V&&bt(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ie,It,E.width,E.height):bt(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ie,It,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,It,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function N(P,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let tt=n.get(E.depthTexture);tt.__renderTarget=E,(!tt.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),Y(E.depthTexture,0);let rt=tt.__webglTexture,J=ot(E);if(E.depthTexture.format===As)bt(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0);else if(E.depthTexture.format===Us)bt(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function Z(P){let E=n.get(P),V=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){let tt=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),tt){let rt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,tt.removeEventListener("dispose",rt)};tt.addEventListener("dispose",rt),E.__depthDisposeCallback=rt}E.__boundDepthTexture=tt}if(P.depthTexture&&!E.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");N(E.__webglFramebuffer,P)}else if(V){E.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[tt]),E.__webglDepthbuffer[tt]===void 0)E.__webglDepthbuffer[tt]=i.createRenderbuffer(),dt(E.__webglDepthbuffer[tt],P,!1);else{let rt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=E.__webglDepthbuffer[tt];i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,J)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),dt(E.__webglDepthbuffer,P,!1);else{let tt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,rt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function at(P,E,V){let tt=n.get(P);E!==void 0&&xt(tt.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Z(P)}function pt(P){let E=P.texture,V=n.get(P),tt=n.get(E);P.addEventListener("dispose",R);let rt=P.textures,J=P.isWebGLCubeRenderTarget===!0,Tt=rt.length>1;if(Tt||(tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture()),tt.__version=E.version,a.memory.textures++),J){V.__webglFramebuffer=[];for(let Mt=0;Mt<6;Mt++)if(E.mipmaps&&E.mipmaps.length>0){V.__webglFramebuffer[Mt]=[];for(let It=0;It<E.mipmaps.length;It++)V.__webglFramebuffer[Mt][It]=i.createFramebuffer()}else V.__webglFramebuffer[Mt]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){V.__webglFramebuffer=[];for(let Mt=0;Mt<E.mipmaps.length;Mt++)V.__webglFramebuffer[Mt]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Tt)for(let Mt=0,It=rt.length;Mt<It;Mt++){let ie=n.get(rt[Mt]);ie.__webglTexture===void 0&&(ie.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&bt(P)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let Mt=0;Mt<rt.length;Mt++){let It=rt[Mt];V.__webglColorRenderbuffer[Mt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[Mt]);let ie=r.convert(It.format,It.colorSpace),ft=r.convert(It.type),Lt=_(It.internalFormat,ie,ft,It.colorSpace,P.isXRRenderTarget===!0),Gt=ot(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Gt,Lt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,V.__webglColorRenderbuffer[Mt])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),dt(V.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(J){e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture),Ut(i.TEXTURE_CUBE_MAP,E);for(let Mt=0;Mt<6;Mt++)if(E.mipmaps&&E.mipmaps.length>0)for(let It=0;It<E.mipmaps.length;It++)xt(V.__webglFramebuffer[Mt][It],P,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,It);else xt(V.__webglFramebuffer[Mt],P,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0);p(E)&&u(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Tt){for(let Mt=0,It=rt.length;Mt<It;Mt++){let ie=rt[Mt],ft=n.get(ie);e.bindTexture(i.TEXTURE_2D,ft.__webglTexture),Ut(i.TEXTURE_2D,ie),xt(V.__webglFramebuffer,P,ie,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,0),p(ie)&&u(i.TEXTURE_2D)}e.unbindTexture()}else{let Mt=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Mt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Mt,tt.__webglTexture),Ut(Mt,E),E.mipmaps&&E.mipmaps.length>0)for(let It=0;It<E.mipmaps.length;It++)xt(V.__webglFramebuffer[It],P,E,i.COLOR_ATTACHMENT0,Mt,It);else xt(V.__webglFramebuffer,P,E,i.COLOR_ATTACHMENT0,Mt,0);p(E)&&u(Mt),e.unbindTexture()}P.depthBuffer&&Z(P)}function $(P){let E=P.textures;for(let V=0,tt=E.length;V<tt;V++){let rt=E[V];if(p(rt)){let J=v(P),Tt=n.get(rt).__webglTexture;e.bindTexture(J,Tt),u(J),e.unbindTexture()}}}let st=[],L=[];function Et(P){if(P.samples>0){if(bt(P)===!1){let E=P.textures,V=P.width,tt=P.height,rt=i.COLOR_BUFFER_BIT,J=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=n.get(P),Mt=E.length>1;if(Mt)for(let It=0;It<E.length;It++)e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let It=0;It<E.length;It++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(rt|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(rt|=i.STENCIL_BUFFER_BIT)),Mt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[It]);let ie=n.get(E[It]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ie,0)}i.blitFramebuffer(0,0,V,tt,0,0,V,tt,rt,i.NEAREST),c===!0&&(st.length=0,L.length=0,st.push(i.COLOR_ATTACHMENT0+It),P.depthBuffer&&P.resolveDepthBuffer===!1&&(st.push(J),L.push(J),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,L)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,st))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Mt)for(let It=0;It<E.length;It++){e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[It]);let ie=n.get(E[It]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,ie,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){let E=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function ot(P){return Math.min(s.maxSamples,P.samples)}function bt(P){let E=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function vt(P){let E=a.render.frame;h.get(P)!==E&&(h.set(P,E),P.update())}function Ht(P,E){let V=P.colorSpace,tt=P.format,rt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||V!==Gs&&V!==yi&&(ae.getTransfer(V)===ge?(tt!==In||rt!==ai)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),E}function wt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=F,this.setTexture2D=Y,this.setTexture2DArray=W,this.setTexture3D=G,this.setTextureCube=D,this.rebindTextures=at,this.setupRenderTarget=pt,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=Et,this.setupDepthRenderbuffer=Z,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=bt}function r_(i,t){function e(n,s=yi){let r,a=ae.getTransfer(s);if(n===ai)return i.UNSIGNED_BYTE;if(n===Ol)return i.UNSIGNED_SHORT_4_4_4_4;if(n===zl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===qu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Wu)return i.BYTE;if(n===Xu)return i.SHORT;if(n===Tr)return i.UNSIGNED_SHORT;if(n===kl)return i.INT;if(n===Xi)return i.UNSIGNED_INT;if(n===On)return i.FLOAT;if(n===kr)return i.HALF_FLOAT;if(n===Yu)return i.ALPHA;if(n===$u)return i.RGB;if(n===In)return i.RGBA;if(n===Zu)return i.LUMINANCE;if(n===Ju)return i.LUMINANCE_ALPHA;if(n===As)return i.DEPTH_COMPONENT;if(n===Us)return i.DEPTH_STENCIL;if(n===Bl)return i.RED;if(n===Hl)return i.RED_INTEGER;if(n===Ku)return i.RG;if(n===Vl)return i.RG_INTEGER;if(n===Gl)return i.RGBA_INTEGER;if(n===Ea||n===wa||n===Ta||n===Aa)if(a===ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ea)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ea)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===wa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ta)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Aa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Sc||n===Ec||n===wc||n===Tc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Sc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ec)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===wc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Tc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ac||n===Rc||n===Cc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ac||n===Rc)return a===ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Cc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ic||n===Pc||n===Lc||n===Dc||n===Uc||n===Nc||n===Fc||n===kc||n===Oc||n===zc||n===Bc||n===Hc||n===Vc||n===Gc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ic)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Pc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Lc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Dc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Uc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Nc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Fc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===kc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Oc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===zc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Bc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Hc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Vc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Gc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ra||n===Wc||n===Xc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ra)return a===ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Xc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ju||n===qc||n===Yc||n===$c)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ra)return r.COMPRESSED_RED_RGTC1_EXT;if(n===qc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Yc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===$c)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ds?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var hl=class extends De{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},zt=class extends le{constructor(){super(),this.isGroup=!0,this.type="Group"}},a_={type:"move"},Mr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,n),u=this._getHandJoint(l,x);p!==null&&(u.matrix.fromArray(p.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=p.radius),u.visible=p!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=h.position.distanceTo(d.position),m=.02,g=.005;l.inputState.pinching&&f>m+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=m-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(a_)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new zt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},o_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,c_=`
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

}`,ul=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new sn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new vn({vertexShader:o_,fragmentShader:c_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new it(new yn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},dl=class extends wi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,f=null,m=null,g=null,x=new ul,p=e.getContextAttributes(),u=null,v=null,_=[],y=[],A=new ut,C=null,R=new De;R.viewport=new xe;let I=new De;I.viewport=new xe;let S=[R,I],M=new hl,T=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let Q=_[K];return Q===void 0&&(Q=new Mr,_[K]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(K){let Q=_[K];return Q===void 0&&(Q=new Mr,_[K]=Q),Q.getGripSpace()},this.getHand=function(K){let Q=_[K];return Q===void 0&&(Q=new Mr,_[K]=Q),Q.getHandSpace()};function O(K){let Q=y.indexOf(K.inputSource);if(Q===-1)return;let xt=_[Q];xt!==void 0&&(xt.update(K.inputSource,K.frame,l||a),xt.dispatchEvent({type:K.type,data:K.inputSource}))}function k(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",Y);for(let K=0;K<_.length;K++){let Q=y[K];Q!==null&&(y[K]=null,_[K].disconnect(Q))}T=null,F=null,x.reset(),t.setRenderTarget(u),m=null,f=null,d=null,s=null,v=null,$t.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(u=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",k),s.addEventListener("inputsourceschange",Y),p.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(A),s.renderState.layers===void 0){let Q={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,Q),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),v=new oi(m.framebufferWidth,m.framebufferHeight,{format:In,type:ai,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let Q=null,xt=null,dt=null;p.depth&&(dt=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Q=p.stencil?Us:As,xt=p.stencil?Ds:Xi);let N={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:r};d=new XRWebGLBinding(s,e),f=d.createProjectionLayer(N),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new oi(f.textureWidth,f.textureHeight,{format:In,type:ai,depthTexture:new Ha(f.textureWidth,f.textureHeight,xt,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),$t.setContext(s),$t.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Y(K){for(let Q=0;Q<K.removed.length;Q++){let xt=K.removed[Q],dt=y.indexOf(xt);dt>=0&&(y[dt]=null,_[dt].disconnect(xt))}for(let Q=0;Q<K.added.length;Q++){let xt=K.added[Q],dt=y.indexOf(xt);if(dt===-1){for(let Z=0;Z<_.length;Z++)if(Z>=y.length){y.push(xt),dt=Z;break}else if(y[Z]===null){y[Z]=xt,dt=Z;break}if(dt===-1)break}let N=_[dt];N&&N.connect(xt)}}let W=new U,G=new U;function D(K,Q,xt){W.setFromMatrixPosition(Q.matrixWorld),G.setFromMatrixPosition(xt.matrixWorld);let dt=W.distanceTo(G),N=Q.projectionMatrix.elements,Z=xt.projectionMatrix.elements,at=N[14]/(N[10]-1),pt=N[14]/(N[10]+1),$=(N[9]+1)/N[5],st=(N[9]-1)/N[5],L=(N[8]-1)/N[0],Et=(Z[8]+1)/Z[0],ot=at*L,bt=at*Et,vt=dt/(-L+Et),Ht=vt*-L;if(Q.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Ht),K.translateZ(vt),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),N[10]===-1)K.projectionMatrix.copy(Q.projectionMatrix),K.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{let wt=at+vt,P=pt+vt,E=ot-Ht,V=bt+(dt-Ht),tt=$*pt/P*wt,rt=st*pt/P*wt;K.projectionMatrix.makePerspective(E,V,tt,rt,wt,P),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function j(K,Q){Q===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(Q.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let Q=K.near,xt=K.far;x.texture!==null&&(x.depthNear>0&&(Q=x.depthNear),x.depthFar>0&&(xt=x.depthFar)),M.near=I.near=R.near=Q,M.far=I.far=R.far=xt,(T!==M.near||F!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),T=M.near,F=M.far),R.layers.mask=K.layers.mask|2,I.layers.mask=K.layers.mask|4,M.layers.mask=R.layers.mask|I.layers.mask;let dt=K.parent,N=M.cameras;j(M,dt);for(let Z=0;Z<N.length;Z++)j(N[Z],dt);N.length===2?D(M,R,I):M.projectionMatrix.copy(R.projectionMatrix),ht(K,M,dt)};function ht(K,Q,xt){xt===null?K.matrix.copy(Q.matrixWorld):(K.matrix.copy(xt.matrixWorld),K.matrix.invert(),K.matrix.multiply(Q.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(Q.projectionMatrix),K.projectionMatrixInverse.copy(Q.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Ns*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&m===null))return c},this.setFoveation=function(K){c=K,f!==null&&(f.fixedFoveation=K),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=K)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let gt=null;function Ut(K,Q){if(h=Q.getViewerPose(l||a),g=Q,h!==null){let xt=h.views;m!==null&&(t.setRenderTargetFramebuffer(v,m.framebuffer),t.setRenderTarget(v));let dt=!1;xt.length!==M.cameras.length&&(M.cameras.length=0,dt=!0);for(let Z=0;Z<xt.length;Z++){let at=xt[Z],pt=null;if(m!==null)pt=m.getViewport(at);else{let st=d.getViewSubImage(f,at);pt=st.viewport,Z===0&&(t.setRenderTargetTextures(v,st.colorTexture,f.ignoreDepthValues?void 0:st.depthStencilTexture),t.setRenderTarget(v))}let $=S[Z];$===void 0&&($=new De,$.layers.enable(Z),$.viewport=new xe,S[Z]=$),$.matrix.fromArray(at.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(at.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(pt.x,pt.y,pt.width,pt.height),Z===0&&(M.matrix.copy($.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),dt===!0&&M.cameras.push($)}let N=s.enabledFeatures;if(N&&N.includes("depth-sensing")){let Z=d.getDepthInformation(xt[0]);Z&&Z.isValid&&Z.texture&&x.init(t,Z,s.renderState)}}for(let xt=0;xt<_.length;xt++){let dt=y[xt],N=_[xt];dt!==null&&N!==void 0&&N.update(dt,Q,l||a)}gt&&gt(K,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),g=null}let $t=new sd;$t.setAnimationLoop(Ut),this.setAnimationLoop=function(K){gt=K},this.dispose=function(){}}},Bi=new Bn,l_=new oe;function h_(i,t){function e(p,u){p.matrixAutoUpdate===!0&&p.updateMatrix(),u.value.copy(p.matrix)}function n(p,u){u.color.getRGB(p.fogColor.value,id(i)),u.isFog?(p.fogNear.value=u.near,p.fogFar.value=u.far):u.isFogExp2&&(p.fogDensity.value=u.density)}function s(p,u,v,_,y){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(p,u):u.isMeshToonMaterial?(r(p,u),d(p,u)):u.isMeshPhongMaterial?(r(p,u),h(p,u)):u.isMeshStandardMaterial?(r(p,u),f(p,u),u.isMeshPhysicalMaterial&&m(p,u,y)):u.isMeshMatcapMaterial?(r(p,u),g(p,u)):u.isMeshDepthMaterial?r(p,u):u.isMeshDistanceMaterial?(r(p,u),x(p,u)):u.isMeshNormalMaterial?r(p,u):u.isLineBasicMaterial?(a(p,u),u.isLineDashedMaterial&&o(p,u)):u.isPointsMaterial?c(p,u,v,_):u.isSpriteMaterial?l(p,u):u.isShadowMaterial?(p.color.value.copy(u.color),p.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(p,u){p.opacity.value=u.opacity,u.color&&p.diffuse.value.copy(u.color),u.emissive&&p.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(p.map.value=u.map,e(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,e(u.alphaMap,p.alphaMapTransform)),u.bumpMap&&(p.bumpMap.value=u.bumpMap,e(u.bumpMap,p.bumpMapTransform),p.bumpScale.value=u.bumpScale,u.side===Ge&&(p.bumpScale.value*=-1)),u.normalMap&&(p.normalMap.value=u.normalMap,e(u.normalMap,p.normalMapTransform),p.normalScale.value.copy(u.normalScale),u.side===Ge&&p.normalScale.value.negate()),u.displacementMap&&(p.displacementMap.value=u.displacementMap,e(u.displacementMap,p.displacementMapTransform),p.displacementScale.value=u.displacementScale,p.displacementBias.value=u.displacementBias),u.emissiveMap&&(p.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,p.emissiveMapTransform)),u.specularMap&&(p.specularMap.value=u.specularMap,e(u.specularMap,p.specularMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest);let v=t.get(u),_=v.envMap,y=v.envMapRotation;_&&(p.envMap.value=_,Bi.copy(y),Bi.x*=-1,Bi.y*=-1,Bi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Bi.y*=-1,Bi.z*=-1),p.envMapRotation.value.setFromMatrix4(l_.makeRotationFromEuler(Bi)),p.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=u.reflectivity,p.ior.value=u.ior,p.refractionRatio.value=u.refractionRatio),u.lightMap&&(p.lightMap.value=u.lightMap,p.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,p.lightMapTransform)),u.aoMap&&(p.aoMap.value=u.aoMap,p.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,p.aoMapTransform))}function a(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,u.map&&(p.map.value=u.map,e(u.map,p.mapTransform))}function o(p,u){p.dashSize.value=u.dashSize,p.totalSize.value=u.dashSize+u.gapSize,p.scale.value=u.scale}function c(p,u,v,_){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.size.value=u.size*v,p.scale.value=_*.5,u.map&&(p.map.value=u.map,e(u.map,p.uvTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,e(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function l(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.rotation.value=u.rotation,u.map&&(p.map.value=u.map,e(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,e(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function h(p,u){p.specular.value.copy(u.specular),p.shininess.value=Math.max(u.shininess,1e-4)}function d(p,u){u.gradientMap&&(p.gradientMap.value=u.gradientMap)}function f(p,u){p.metalness.value=u.metalness,u.metalnessMap&&(p.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,p.metalnessMapTransform)),p.roughness.value=u.roughness,u.roughnessMap&&(p.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,p.roughnessMapTransform)),u.envMap&&(p.envMapIntensity.value=u.envMapIntensity)}function m(p,u,v){p.ior.value=u.ior,u.sheen>0&&(p.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),p.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(p.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,p.sheenColorMapTransform)),u.sheenRoughnessMap&&(p.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,p.sheenRoughnessMapTransform))),u.clearcoat>0&&(p.clearcoat.value=u.clearcoat,p.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(p.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,p.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(p.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Ge&&p.clearcoatNormalScale.value.negate())),u.dispersion>0&&(p.dispersion.value=u.dispersion),u.iridescence>0&&(p.iridescence.value=u.iridescence,p.iridescenceIOR.value=u.iridescenceIOR,p.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(p.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,p.iridescenceMapTransform)),u.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),u.transmission>0&&(p.transmission.value=u.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),u.transmissionMap&&(p.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,p.transmissionMapTransform)),p.thickness.value=u.thickness,u.thicknessMap&&(p.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=u.attenuationDistance,p.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(p.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(p.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=u.specularIntensity,p.specularColor.value.copy(u.specularColor),u.specularColorMap&&(p.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,p.specularColorMapTransform)),u.specularIntensityMap&&(p.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,u){u.matcap&&(p.matcap.value=u.matcap)}function x(p,u){let v=t.get(u).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function u_(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,_){let y=_.program;n.uniformBlockBinding(v,y)}function l(v,_){let y=s[v.id];y===void 0&&(g(v),y=h(v),s[v.id]=y,v.addEventListener("dispose",p));let A=_.program;n.updateUBOMapping(v,A);let C=t.render.frame;r[v.id]!==C&&(f(v),r[v.id]=C)}function h(v){let _=d();v.__bindingPointIndex=_;let y=i.createBuffer(),A=v.__size,C=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,A,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,y),y}function d(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let _=s[v.id],y=v.uniforms,A=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let C=0,R=y.length;C<R;C++){let I=Array.isArray(y[C])?y[C]:[y[C]];for(let S=0,M=I.length;S<M;S++){let T=I[S];if(m(T,C,S,A)===!0){let F=T.__offset,O=Array.isArray(T.value)?T.value:[T.value],k=0;for(let Y=0;Y<O.length;Y++){let W=O[Y],G=x(W);typeof W=="number"||typeof W=="boolean"?(T.__data[0]=W,i.bufferSubData(i.UNIFORM_BUFFER,F+k,T.__data)):W.isMatrix3?(T.__data[0]=W.elements[0],T.__data[1]=W.elements[1],T.__data[2]=W.elements[2],T.__data[3]=0,T.__data[4]=W.elements[3],T.__data[5]=W.elements[4],T.__data[6]=W.elements[5],T.__data[7]=0,T.__data[8]=W.elements[6],T.__data[9]=W.elements[7],T.__data[10]=W.elements[8],T.__data[11]=0):(W.toArray(T.__data,k),k+=G.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,T.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(v,_,y,A){let C=v.value,R=_+"_"+y;if(A[R]===void 0)return typeof C=="number"||typeof C=="boolean"?A[R]=C:A[R]=C.clone(),!0;{let I=A[R];if(typeof C=="number"||typeof C=="boolean"){if(I!==C)return A[R]=C,!0}else if(I.equals(C)===!1)return I.copy(C),!0}return!1}function g(v){let _=v.uniforms,y=0,A=16;for(let R=0,I=_.length;R<I;R++){let S=Array.isArray(_[R])?_[R]:[_[R]];for(let M=0,T=S.length;M<T;M++){let F=S[M],O=Array.isArray(F.value)?F.value:[F.value];for(let k=0,Y=O.length;k<Y;k++){let W=O[k],G=x(W),D=y%A,j=D%G.boundary,ht=D+j;y+=j,ht!==0&&A-ht<G.storage&&(y+=A-ht),F.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=y,y+=G.storage}}}let C=y%A;return C>0&&(y+=A-C),v.__size=y,v.__cache={},this}function x(v){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=48,_.storage=48):v.isMatrix4?(_.boundary=64,_.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),_}function p(v){let _=v.target;_.removeEventListener("dispose",p);let y=a.indexOf(_.__bindingPointIndex);a.splice(y,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function u(){for(let v in s)i.deleteBuffer(s[v]);a=[],s={},r={}}return{bind:c,update:l,dispose:u}}var ks=class{constructor(t={}){let{canvas:e=gp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let g=new Uint32Array(4),x=new Int32Array(4),p=null,u=null,v=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ie,this.toneMapping=Si,this.toneMappingExposure=1;let y=this,A=!1,C=0,R=0,I=null,S=-1,M=null,T=new xe,F=new xe,O=null,k=new Bt(0),Y=0,W=e.width,G=e.height,D=1,j=null,ht=null,gt=new xe(0,0,W,G),Ut=new xe(0,0,W,G),$t=!1,K=new Ar,Q=!1,xt=!1,dt=new oe,N=new oe,Z=new U,at=new xe,pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$=!1;function st(){return I===null?D:1}let L=n;function Et(w,B){return e.getContext(w,B)}try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",ct,!1),e.addEventListener("webglcontextrestored",Pt,!1),e.addEventListener("webglcontextcreationerror",Rt,!1),L===null){let B="webgl2";if(L=Et(B,w),L===null)throw Et(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let ot,bt,vt,Ht,wt,P,E,V,tt,rt,J,Tt,Mt,It,ie,ft,Lt,Gt,Xt,Dt,re,jt,ye,z;function At(){ot=new Ag(L),ot.init(),jt=new r_(L,ot),bt=new Mg(L,ot,t,jt),vt=new n_(L,ot),bt.reverseDepthBuffer&&f&&vt.buffers.depth.setReversed(!0),Ht=new Ig(L),wt=new Gx,P=new s_(L,ot,vt,wt,bt,jt,Ht),E=new Sg(y),V=new Tg(y),tt=new kp(L),ye=new vg(L,tt),rt=new Rg(L,tt,Ht,ye),J=new Lg(L,rt,tt,Ht),Xt=new Pg(L,bt,P),ft=new bg(wt),Tt=new Vx(y,E,V,ot,bt,ye,ft),Mt=new h_(y,wt),It=new Xx,ie=new Kx(ot),Gt=new _g(y,E,V,vt,J,m,c),Lt=new t_(y,J,bt),z=new u_(L,Ht,bt,vt),Dt=new yg(L,ot,Ht),re=new Cg(L,ot,Ht),Ht.programs=Tt.programs,y.capabilities=bt,y.extensions=ot,y.properties=wt,y.renderLists=It,y.shadowMap=Lt,y.state=vt,y.info=Ht}At();let et=new dl(y,L);this.xr=et,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let w=ot.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=ot.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(w){w!==void 0&&(D=w,this.setSize(W,G,!1))},this.getSize=function(w){return w.set(W,G)},this.setSize=function(w,B,X=!0){if(et.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=w,G=B,e.width=Math.floor(w*D),e.height=Math.floor(B*D),X===!0&&(e.style.width=w+"px",e.style.height=B+"px"),this.setViewport(0,0,w,B)},this.getDrawingBufferSize=function(w){return w.set(W*D,G*D).floor()},this.setDrawingBufferSize=function(w,B,X){W=w,G=B,D=X,e.width=Math.floor(w*X),e.height=Math.floor(B*X),this.setViewport(0,0,w,B)},this.getCurrentViewport=function(w){return w.copy(T)},this.getViewport=function(w){return w.copy(gt)},this.setViewport=function(w,B,X,q){w.isVector4?gt.set(w.x,w.y,w.z,w.w):gt.set(w,B,X,q),vt.viewport(T.copy(gt).multiplyScalar(D).round())},this.getScissor=function(w){return w.copy(Ut)},this.setScissor=function(w,B,X,q){w.isVector4?Ut.set(w.x,w.y,w.z,w.w):Ut.set(w,B,X,q),vt.scissor(F.copy(Ut).multiplyScalar(D).round())},this.getScissorTest=function(){return $t},this.setScissorTest=function(w){vt.setScissorTest($t=w)},this.setOpaqueSort=function(w){j=w},this.setTransparentSort=function(w){ht=w},this.getClearColor=function(w){return w.copy(Gt.getClearColor())},this.setClearColor=function(){Gt.setClearColor.apply(Gt,arguments)},this.getClearAlpha=function(){return Gt.getClearAlpha()},this.setClearAlpha=function(){Gt.setClearAlpha.apply(Gt,arguments)},this.clear=function(w=!0,B=!0,X=!0){let q=0;if(w){let H=!1;if(I!==null){let _t=I.texture.format;H=_t===Gl||_t===Vl||_t===Hl}if(H){let _t=I.texture.type,Ct=_t===ai||_t===Xi||_t===Tr||_t===Ds||_t===Ol||_t===zl,Nt=Gt.getClearColor(),Ft=Gt.getClearAlpha(),qt=Nt.r,Jt=Nt.g,kt=Nt.b;Ct?(g[0]=qt,g[1]=Jt,g[2]=kt,g[3]=Ft,L.clearBufferuiv(L.COLOR,0,g)):(x[0]=qt,x[1]=Jt,x[2]=kt,x[3]=Ft,L.clearBufferiv(L.COLOR,0,x))}else q|=L.COLOR_BUFFER_BIT}B&&(q|=L.DEPTH_BUFFER_BIT),X&&(q|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ct,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),It.dispose(),ie.dispose(),wt.dispose(),E.dispose(),V.dispose(),J.dispose(),ye.dispose(),z.dispose(),Tt.dispose(),et.dispose(),et.removeEventListener("sessionstart",yh),et.removeEventListener("sessionend",Mh),Ui.stop()};function ct(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Pt(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let w=Ht.autoReset,B=Lt.enabled,X=Lt.autoUpdate,q=Lt.needsUpdate,H=Lt.type;At(),Ht.autoReset=w,Lt.enabled=B,Lt.autoUpdate=X,Lt.needsUpdate=q,Lt.type=H}function Rt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Zt(w){let B=w.target;B.removeEventListener("dispose",Zt),Ce(B)}function Ce(w){Ye(w),wt.remove(w)}function Ye(w){let B=wt.get(w).programs;B!==void 0&&(B.forEach(function(X){Tt.releaseProgram(X)}),w.isShaderMaterial&&Tt.releaseShaderCache(w))}this.renderBufferDirect=function(w,B,X,q,H,_t){B===null&&(B=pt);let Ct=H.isMesh&&H.matrixWorld.determinant()<0,Nt=df(w,B,X,q,H);vt.setMaterial(q,Ct);let Ft=X.index,qt=1;if(q.wireframe===!0){if(Ft=rt.getWireframeAttribute(X),Ft===void 0)return;qt=2}let Jt=X.drawRange,kt=X.attributes.position,ce=Jt.start*qt,Me=(Jt.start+Jt.count)*qt;_t!==null&&(ce=Math.max(ce,_t.start*qt),Me=Math.min(Me,(_t.start+_t.count)*qt)),Ft!==null?(ce=Math.max(ce,0),Me=Math.min(Me,Ft.count)):kt!=null&&(ce=Math.max(ce,0),Me=Math.min(Me,kt.count));let Se=Me-ce;if(Se<0||Se===1/0)return;ye.setup(H,q,Nt,X,Ft);let nn,he=Dt;if(Ft!==null&&(nn=tt.get(Ft),he=re,he.setIndex(nn)),H.isMesh)q.wireframe===!0?(vt.setLineWidth(q.wireframeLinewidth*st()),he.setMode(L.LINES)):he.setMode(L.TRIANGLES);else if(H.isLine){let Ot=q.linewidth;Ot===void 0&&(Ot=1),vt.setLineWidth(Ot*st()),H.isLineSegments?he.setMode(L.LINES):H.isLineLoop?he.setMode(L.LINE_LOOP):he.setMode(L.LINE_STRIP)}else H.isPoints?he.setMode(L.POINTS):H.isSprite&&he.setMode(L.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)he.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(ot.get("WEBGL_multi_draw"))he.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Ot=H._multiDrawStarts,Zn=H._multiDrawCounts,ue=H._multiDrawCount,En=Ft?tt.get(Ft).bytesPerElement:1,ss=wt.get(q).currentProgram.getUniforms();for(let ln=0;ln<ue;ln++)ss.setValue(L,"_gl_DrawID",ln),he.render(Ot[ln]/En,Zn[ln])}else if(H.isInstancedMesh)he.renderInstances(ce,Se,H.count);else if(X.isInstancedBufferGeometry){let Ot=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Zn=Math.min(X.instanceCount,Ot);he.renderInstances(ce,Se,Zn)}else he.render(ce,Se)};function fe(w,B,X){w.transparent===!0&&w.side===Rn&&w.forceSinglePass===!1?(w.side=Ge,w.needsUpdate=!0,qr(w,B,X),w.side=Ei,w.needsUpdate=!0,qr(w,B,X),w.side=Rn):qr(w,B,X)}this.compile=function(w,B,X=null){X===null&&(X=w),u=ie.get(X),u.init(B),_.push(u),X.traverseVisible(function(H){H.isLight&&H.layers.test(B.layers)&&(u.pushLight(H),H.castShadow&&u.pushShadow(H))}),w!==X&&w.traverseVisible(function(H){H.isLight&&H.layers.test(B.layers)&&(u.pushLight(H),H.castShadow&&u.pushShadow(H))}),u.setupLights();let q=new Set;return w.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let _t=H.material;if(_t)if(Array.isArray(_t))for(let Ct=0;Ct<_t.length;Ct++){let Nt=_t[Ct];fe(Nt,X,H),q.add(Nt)}else fe(_t,X,H),q.add(_t)}),_.pop(),u=null,q},this.compileAsync=function(w,B,X=null){let q=this.compile(w,B,X);return new Promise(H=>{function _t(){if(q.forEach(function(Ct){wt.get(Ct).currentProgram.isReady()&&q.delete(Ct)}),q.size===0){H(w);return}setTimeout(_t,10)}ot.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let Sn=null;function $n(w){Sn&&Sn(w)}function yh(){Ui.stop()}function Mh(){Ui.start()}let Ui=new sd;Ui.setAnimationLoop($n),typeof self<"u"&&Ui.setContext(self),this.setAnimationLoop=function(w){Sn=w,et.setAnimationLoop(w),w===null?Ui.stop():Ui.start()},et.addEventListener("sessionstart",yh),et.addEventListener("sessionend",Mh),this.render=function(w,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(et.cameraAutoUpdate===!0&&et.updateCamera(B),B=et.getCamera()),w.isScene===!0&&w.onBeforeRender(y,w,B,I),u=ie.get(w,_.length),u.init(B),_.push(u),N.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),K.setFromProjectionMatrix(N),xt=this.localClippingEnabled,Q=ft.init(this.clippingPlanes,xt),p=It.get(w,v.length),p.init(),v.push(p),et.enabled===!0&&et.isPresenting===!0){let _t=y.xr.getDepthSensingMesh();_t!==null&&Io(_t,B,-1/0,y.sortObjects)}Io(w,B,0,y.sortObjects),p.finish(),y.sortObjects===!0&&p.sort(j,ht),$=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,$&&Gt.addToRenderList(p,w),this.info.render.frame++,Q===!0&&ft.beginShadows();let X=u.state.shadowsArray;Lt.render(X,w,B),Q===!0&&ft.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=p.opaque,H=p.transmissive;if(u.setupLights(),B.isArrayCamera){let _t=B.cameras;if(H.length>0)for(let Ct=0,Nt=_t.length;Ct<Nt;Ct++){let Ft=_t[Ct];Sh(q,H,w,Ft)}$&&Gt.render(w);for(let Ct=0,Nt=_t.length;Ct<Nt;Ct++){let Ft=_t[Ct];bh(p,w,Ft,Ft.viewport)}}else H.length>0&&Sh(q,H,w,B),$&&Gt.render(w),bh(p,w,B);I!==null&&(P.updateMultisampleRenderTarget(I),P.updateRenderTargetMipmap(I)),w.isScene===!0&&w.onAfterRender(y,w,B),ye.resetDefaultState(),S=-1,M=null,_.pop(),_.length>0?(u=_[_.length-1],Q===!0&&ft.setGlobalState(y.clippingPlanes,u.state.camera)):u=null,v.pop(),v.length>0?p=v[v.length-1]:p=null};function Io(w,B,X,q){if(w.visible===!1)return;if(w.layers.test(B.layers)){if(w.isGroup)X=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(B);else if(w.isLight)u.pushLight(w),w.castShadow&&u.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||K.intersectsSprite(w)){q&&at.setFromMatrixPosition(w.matrixWorld).applyMatrix4(N);let Ct=J.update(w),Nt=w.material;Nt.visible&&p.push(w,Ct,Nt,X,at.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||K.intersectsObject(w))){let Ct=J.update(w),Nt=w.material;if(q&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),at.copy(w.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),at.copy(Ct.boundingSphere.center)),at.applyMatrix4(w.matrixWorld).applyMatrix4(N)),Array.isArray(Nt)){let Ft=Ct.groups;for(let qt=0,Jt=Ft.length;qt<Jt;qt++){let kt=Ft[qt],ce=Nt[kt.materialIndex];ce&&ce.visible&&p.push(w,Ct,ce,X,at.z,kt)}}else Nt.visible&&p.push(w,Ct,Nt,X,at.z,null)}}let _t=w.children;for(let Ct=0,Nt=_t.length;Ct<Nt;Ct++)Io(_t[Ct],B,X,q)}function bh(w,B,X,q){let H=w.opaque,_t=w.transmissive,Ct=w.transparent;u.setupLightsView(X),Q===!0&&ft.setGlobalState(y.clippingPlanes,X),q&&vt.viewport(T.copy(q)),H.length>0&&Xr(H,B,X),_t.length>0&&Xr(_t,B,X),Ct.length>0&&Xr(Ct,B,X),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function Sh(w,B,X,q){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[q.id]===void 0&&(u.state.transmissionRenderTarget[q.id]=new oi(1,1,{generateMipmaps:!0,type:ot.has("EXT_color_buffer_half_float")||ot.has("EXT_color_buffer_float")?kr:ai,minFilter:ii,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ae.workingColorSpace}));let _t=u.state.transmissionRenderTarget[q.id],Ct=q.viewport||T;_t.setSize(Ct.z,Ct.w);let Nt=y.getRenderTarget();y.setRenderTarget(_t),y.getClearColor(k),Y=y.getClearAlpha(),Y<1&&y.setClearColor(16777215,.5),y.clear(),$&&Gt.render(X);let Ft=y.toneMapping;y.toneMapping=Si;let qt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),u.setupLightsView(q),Q===!0&&ft.setGlobalState(y.clippingPlanes,q),Xr(w,X,q),P.updateMultisampleRenderTarget(_t),P.updateRenderTargetMipmap(_t),ot.has("WEBGL_multisampled_render_to_texture")===!1){let Jt=!1;for(let kt=0,ce=B.length;kt<ce;kt++){let Me=B[kt],Se=Me.object,nn=Me.geometry,he=Me.material,Ot=Me.group;if(he.side===Rn&&Se.layers.test(q.layers)){let Zn=he.side;he.side=Ge,he.needsUpdate=!0,Eh(Se,X,q,nn,he,Ot),he.side=Zn,he.needsUpdate=!0,Jt=!0}}Jt===!0&&(P.updateMultisampleRenderTarget(_t),P.updateRenderTargetMipmap(_t))}y.setRenderTarget(Nt),y.setClearColor(k,Y),qt!==void 0&&(q.viewport=qt),y.toneMapping=Ft}function Xr(w,B,X){let q=B.isScene===!0?B.overrideMaterial:null;for(let H=0,_t=w.length;H<_t;H++){let Ct=w[H],Nt=Ct.object,Ft=Ct.geometry,qt=q===null?Ct.material:q,Jt=Ct.group;Nt.layers.test(X.layers)&&Eh(Nt,B,X,Ft,qt,Jt)}}function Eh(w,B,X,q,H,_t){w.onBeforeRender(y,B,X,q,H,_t),w.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),H.onBeforeRender(y,B,X,q,w,_t),H.transparent===!0&&H.side===Rn&&H.forceSinglePass===!1?(H.side=Ge,H.needsUpdate=!0,y.renderBufferDirect(X,B,q,H,w,_t),H.side=Ei,H.needsUpdate=!0,y.renderBufferDirect(X,B,q,H,w,_t),H.side=Rn):y.renderBufferDirect(X,B,q,H,w,_t),w.onAfterRender(y,B,X,q,H,_t)}function qr(w,B,X){B.isScene!==!0&&(B=pt);let q=wt.get(w),H=u.state.lights,_t=u.state.shadowsArray,Ct=H.state.version,Nt=Tt.getParameters(w,H.state,_t,B,X),Ft=Tt.getProgramCacheKey(Nt),qt=q.programs;q.environment=w.isMeshStandardMaterial?B.environment:null,q.fog=B.fog,q.envMap=(w.isMeshStandardMaterial?V:E).get(w.envMap||q.environment),q.envMapRotation=q.environment!==null&&w.envMap===null?B.environmentRotation:w.envMapRotation,qt===void 0&&(w.addEventListener("dispose",Zt),qt=new Map,q.programs=qt);let Jt=qt.get(Ft);if(Jt!==void 0){if(q.currentProgram===Jt&&q.lightsStateVersion===Ct)return Th(w,Nt),Jt}else Nt.uniforms=Tt.getUniforms(w),w.onBeforeCompile(Nt,y),Jt=Tt.acquireProgram(Nt,Ft),qt.set(Ft,Jt),q.uniforms=Nt.uniforms;let kt=q.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(kt.clippingPlanes=ft.uniform),Th(w,Nt),q.needsLights=pf(w),q.lightsStateVersion=Ct,q.needsLights&&(kt.ambientLightColor.value=H.state.ambient,kt.lightProbe.value=H.state.probe,kt.directionalLights.value=H.state.directional,kt.directionalLightShadows.value=H.state.directionalShadow,kt.spotLights.value=H.state.spot,kt.spotLightShadows.value=H.state.spotShadow,kt.rectAreaLights.value=H.state.rectArea,kt.ltc_1.value=H.state.rectAreaLTC1,kt.ltc_2.value=H.state.rectAreaLTC2,kt.pointLights.value=H.state.point,kt.pointLightShadows.value=H.state.pointShadow,kt.hemisphereLights.value=H.state.hemi,kt.directionalShadowMap.value=H.state.directionalShadowMap,kt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,kt.spotShadowMap.value=H.state.spotShadowMap,kt.spotLightMatrix.value=H.state.spotLightMatrix,kt.spotLightMap.value=H.state.spotLightMap,kt.pointShadowMap.value=H.state.pointShadowMap,kt.pointShadowMatrix.value=H.state.pointShadowMatrix),q.currentProgram=Jt,q.uniformsList=null,Jt}function wh(w){if(w.uniformsList===null){let B=w.currentProgram.getUniforms();w.uniformsList=Cs.seqWithValue(B.seq,w.uniforms)}return w.uniformsList}function Th(w,B){let X=wt.get(w);X.outputColorSpace=B.outputColorSpace,X.batching=B.batching,X.batchingColor=B.batchingColor,X.instancing=B.instancing,X.instancingColor=B.instancingColor,X.instancingMorph=B.instancingMorph,X.skinning=B.skinning,X.morphTargets=B.morphTargets,X.morphNormals=B.morphNormals,X.morphColors=B.morphColors,X.morphTargetsCount=B.morphTargetsCount,X.numClippingPlanes=B.numClippingPlanes,X.numIntersection=B.numClipIntersection,X.vertexAlphas=B.vertexAlphas,X.vertexTangents=B.vertexTangents,X.toneMapping=B.toneMapping}function df(w,B,X,q,H){B.isScene!==!0&&(B=pt),P.resetTextureUnits();let _t=B.fog,Ct=q.isMeshStandardMaterial?B.environment:null,Nt=I===null?y.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Gs,Ft=(q.isMeshStandardMaterial?V:E).get(q.envMap||Ct),qt=q.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Jt=!!X.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),kt=!!X.morphAttributes.position,ce=!!X.morphAttributes.normal,Me=!!X.morphAttributes.color,Se=Si;q.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Se=y.toneMapping);let nn=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,he=nn!==void 0?nn.length:0,Ot=wt.get(q),Zn=u.state.lights;if(Q===!0&&(xt===!0||w!==M)){let gn=w===M&&q.id===S;ft.setState(q,w,gn)}let ue=!1;q.version===Ot.__version?(Ot.needsLights&&Ot.lightsStateVersion!==Zn.state.version||Ot.outputColorSpace!==Nt||H.isBatchedMesh&&Ot.batching===!1||!H.isBatchedMesh&&Ot.batching===!0||H.isBatchedMesh&&Ot.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Ot.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Ot.instancing===!1||!H.isInstancedMesh&&Ot.instancing===!0||H.isSkinnedMesh&&Ot.skinning===!1||!H.isSkinnedMesh&&Ot.skinning===!0||H.isInstancedMesh&&Ot.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ot.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ot.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ot.instancingMorph===!1&&H.morphTexture!==null||Ot.envMap!==Ft||q.fog===!0&&Ot.fog!==_t||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==ft.numPlanes||Ot.numIntersection!==ft.numIntersection)||Ot.vertexAlphas!==qt||Ot.vertexTangents!==Jt||Ot.morphTargets!==kt||Ot.morphNormals!==ce||Ot.morphColors!==Me||Ot.toneMapping!==Se||Ot.morphTargetsCount!==he)&&(ue=!0):(ue=!0,Ot.__version=q.version);let En=Ot.currentProgram;ue===!0&&(En=qr(q,B,H));let ss=!1,ln=!1,rr=!1,Ee=En.getUniforms(),Nn=Ot.uniforms;if(vt.useProgram(En.program)&&(ss=!0,ln=!0,rr=!0),q.id!==S&&(S=q.id,ln=!0),ss||M!==w){vt.buffers.depth.getReversed()?(dt.copy(w.projectionMatrix),_p(dt),vp(dt),Ee.setValue(L,"projectionMatrix",dt)):Ee.setValue(L,"projectionMatrix",w.projectionMatrix),Ee.setValue(L,"viewMatrix",w.matrixWorldInverse);let di=Ee.map.cameraPosition;di!==void 0&&di.setValue(L,Z.setFromMatrixPosition(w.matrixWorld)),bt.logarithmicDepthBuffer&&Ee.setValue(L,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Ee.setValue(L,"isOrthographic",w.isOrthographicCamera===!0),M!==w&&(M=w,ln=!0,rr=!0)}if(H.isSkinnedMesh){Ee.setOptional(L,H,"bindMatrix"),Ee.setOptional(L,H,"bindMatrixInverse");let gn=H.skeleton;gn&&(gn.boneTexture===null&&gn.computeBoneTexture(),Ee.setValue(L,"boneTexture",gn.boneTexture,P))}H.isBatchedMesh&&(Ee.setOptional(L,H,"batchingTexture"),Ee.setValue(L,"batchingTexture",H._matricesTexture,P),Ee.setOptional(L,H,"batchingIdTexture"),Ee.setValue(L,"batchingIdTexture",H._indirectTexture,P),Ee.setOptional(L,H,"batchingColorTexture"),H._colorsTexture!==null&&Ee.setValue(L,"batchingColorTexture",H._colorsTexture,P));let ar=X.morphAttributes;if((ar.position!==void 0||ar.normal!==void 0||ar.color!==void 0)&&Xt.update(H,X,En),(ln||Ot.receiveShadow!==H.receiveShadow)&&(Ot.receiveShadow=H.receiveShadow,Ee.setValue(L,"receiveShadow",H.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(Nn.envMap.value=Ft,Nn.flipEnvMap.value=Ft.isCubeTexture&&Ft.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&B.environment!==null&&(Nn.envMapIntensity.value=B.environmentIntensity),ln&&(Ee.setValue(L,"toneMappingExposure",y.toneMappingExposure),Ot.needsLights&&ff(Nn,rr),_t&&q.fog===!0&&Mt.refreshFogUniforms(Nn,_t),Mt.refreshMaterialUniforms(Nn,q,D,G,u.state.transmissionRenderTarget[w.id]),Cs.upload(L,wh(Ot),Nn,P)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Cs.upload(L,wh(Ot),Nn,P),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Ee.setValue(L,"center",H.center),Ee.setValue(L,"modelViewMatrix",H.modelViewMatrix),Ee.setValue(L,"normalMatrix",H.normalMatrix),Ee.setValue(L,"modelMatrix",H.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let gn=q.uniformsGroups;for(let di=0,fi=gn.length;di<fi;di++){let Ah=gn[di];z.update(Ah,En),z.bind(Ah,En)}}return En}function ff(w,B){w.ambientLightColor.needsUpdate=B,w.lightProbe.needsUpdate=B,w.directionalLights.needsUpdate=B,w.directionalLightShadows.needsUpdate=B,w.pointLights.needsUpdate=B,w.pointLightShadows.needsUpdate=B,w.spotLights.needsUpdate=B,w.spotLightShadows.needsUpdate=B,w.rectAreaLights.needsUpdate=B,w.hemisphereLights.needsUpdate=B}function pf(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(w,B,X){wt.get(w.texture).__webglTexture=B,wt.get(w.depthTexture).__webglTexture=X;let q=wt.get(w);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=X===void 0,q.__autoAllocateDepthBuffer||ot.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,B){let X=wt.get(w);X.__webglFramebuffer=B,X.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(w,B=0,X=0){I=w,C=B,R=X;let q=!0,H=null,_t=!1,Ct=!1;if(w){let Ft=wt.get(w);if(Ft.__useDefaultFramebuffer!==void 0)vt.bindFramebuffer(L.FRAMEBUFFER,null),q=!1;else if(Ft.__webglFramebuffer===void 0)P.setupRenderTarget(w);else if(Ft.__hasExternalTextures)P.rebindTextures(w,wt.get(w.texture).__webglTexture,wt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let kt=w.depthTexture;if(Ft.__boundDepthTexture!==kt){if(kt!==null&&wt.has(kt)&&(w.width!==kt.image.width||w.height!==kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(w)}}let qt=w.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(Ct=!0);let Jt=wt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Jt[B])?H=Jt[B][X]:H=Jt[B],_t=!0):w.samples>0&&P.useMultisampledRTT(w)===!1?H=wt.get(w).__webglMultisampledFramebuffer:Array.isArray(Jt)?H=Jt[X]:H=Jt,T.copy(w.viewport),F.copy(w.scissor),O=w.scissorTest}else T.copy(gt).multiplyScalar(D).floor(),F.copy(Ut).multiplyScalar(D).floor(),O=$t;if(vt.bindFramebuffer(L.FRAMEBUFFER,H)&&q&&vt.drawBuffers(w,H),vt.viewport(T),vt.scissor(F),vt.setScissorTest(O),_t){let Ft=wt.get(w.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+B,Ft.__webglTexture,X)}else if(Ct){let Ft=wt.get(w.texture),qt=B||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ft.__webglTexture,X||0,qt)}S=-1},this.readRenderTargetPixels=function(w,B,X,q,H,_t,Ct){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=wt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ct!==void 0&&(Nt=Nt[Ct]),Nt){vt.bindFramebuffer(L.FRAMEBUFFER,Nt);try{let Ft=w.texture,qt=Ft.format,Jt=Ft.type;if(!bt.textureFormatReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!bt.textureTypeReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=w.width-q&&X>=0&&X<=w.height-H&&L.readPixels(B,X,q,H,jt.convert(qt),jt.convert(Jt),_t)}finally{let Ft=I!==null?wt.get(I).__webglFramebuffer:null;vt.bindFramebuffer(L.FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(w,B,X,q,H,_t,Ct){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=wt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ct!==void 0&&(Nt=Nt[Ct]),Nt){let Ft=w.texture,qt=Ft.format,Jt=Ft.type;if(!bt.textureFormatReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!bt.textureTypeReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=w.width-q&&X>=0&&X<=w.height-H){vt.bindFramebuffer(L.FRAMEBUFFER,Nt);let kt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,kt),L.bufferData(L.PIXEL_PACK_BUFFER,_t.byteLength,L.STREAM_READ),L.readPixels(B,X,q,H,jt.convert(qt),jt.convert(Jt),0);let ce=I!==null?wt.get(I).__webglFramebuffer:null;vt.bindFramebuffer(L.FRAMEBUFFER,ce);let Me=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await xp(L,Me,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,kt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,_t),L.deleteBuffer(kt),L.deleteSync(Me),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,B=null,X=0){w.isTexture!==!0&&(xr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,w=arguments[1]);let q=Math.pow(2,-X),H=Math.floor(w.image.width*q),_t=Math.floor(w.image.height*q),Ct=B!==null?B.x:0,Nt=B!==null?B.y:0;P.setTexture2D(w,0),L.copyTexSubImage2D(L.TEXTURE_2D,X,0,0,Ct,Nt,H,_t),vt.unbindTexture()},this.copyTextureToTexture=function(w,B,X=null,q=null,H=0){w.isTexture!==!0&&(xr("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,w=arguments[1],B=arguments[2],H=arguments[3]||0,X=null);let _t,Ct,Nt,Ft,qt,Jt,kt,ce,Me,Se=w.isCompressedTexture?w.mipmaps[H]:w.image;X!==null?(_t=X.max.x-X.min.x,Ct=X.max.y-X.min.y,Nt=X.isBox3?X.max.z-X.min.z:1,Ft=X.min.x,qt=X.min.y,Jt=X.isBox3?X.min.z:0):(_t=Se.width,Ct=Se.height,Nt=Se.depth||1,Ft=0,qt=0,Jt=0),q!==null?(kt=q.x,ce=q.y,Me=q.z):(kt=0,ce=0,Me=0);let nn=jt.convert(B.format),he=jt.convert(B.type),Ot;B.isData3DTexture?(P.setTexture3D(B,0),Ot=L.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(P.setTexture2DArray(B,0),Ot=L.TEXTURE_2D_ARRAY):(P.setTexture2D(B,0),Ot=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,B.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,B.unpackAlignment);let Zn=L.getParameter(L.UNPACK_ROW_LENGTH),ue=L.getParameter(L.UNPACK_IMAGE_HEIGHT),En=L.getParameter(L.UNPACK_SKIP_PIXELS),ss=L.getParameter(L.UNPACK_SKIP_ROWS),ln=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Se.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Se.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ft),L.pixelStorei(L.UNPACK_SKIP_ROWS,qt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Jt);let rr=w.isDataArrayTexture||w.isData3DTexture,Ee=B.isDataArrayTexture||B.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){let Nn=wt.get(w),ar=wt.get(B),gn=wt.get(Nn.__renderTarget),di=wt.get(ar.__renderTarget);vt.bindFramebuffer(L.READ_FRAMEBUFFER,gn.__webglFramebuffer),vt.bindFramebuffer(L.DRAW_FRAMEBUFFER,di.__webglFramebuffer);for(let fi=0;fi<Nt;fi++)rr&&L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,wt.get(w).__webglTexture,H,Jt+fi),w.isDepthTexture?(Ee&&L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,wt.get(B).__webglTexture,H,Me+fi),L.blitFramebuffer(Ft,qt,_t,Ct,kt,ce,_t,Ct,L.DEPTH_BUFFER_BIT,L.NEAREST)):Ee?L.copyTexSubImage3D(Ot,H,kt,ce,Me+fi,Ft,qt,_t,Ct):L.copyTexSubImage2D(Ot,H,kt,ce,Me+fi,Ft,qt,_t,Ct);vt.bindFramebuffer(L.READ_FRAMEBUFFER,null),vt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Ee?w.isDataTexture||w.isData3DTexture?L.texSubImage3D(Ot,H,kt,ce,Me,_t,Ct,Nt,nn,he,Se.data):B.isCompressedArrayTexture?L.compressedTexSubImage3D(Ot,H,kt,ce,Me,_t,Ct,Nt,nn,Se.data):L.texSubImage3D(Ot,H,kt,ce,Me,_t,Ct,Nt,nn,he,Se):w.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,H,kt,ce,_t,Ct,nn,he,Se.data):w.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,H,kt,ce,Se.width,Se.height,nn,Se.data):L.texSubImage2D(L.TEXTURE_2D,H,kt,ce,_t,Ct,nn,he,Se);L.pixelStorei(L.UNPACK_ROW_LENGTH,Zn),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ue),L.pixelStorei(L.UNPACK_SKIP_PIXELS,En),L.pixelStorei(L.UNPACK_SKIP_ROWS,ss),L.pixelStorei(L.UNPACK_SKIP_IMAGES,ln),H===0&&B.generateMipmaps&&L.generateMipmap(Ot),vt.unbindTexture()},this.copyTextureToTexture3D=function(w,B,X=null,q=null,H=0){return w.isTexture!==!0&&(xr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,q=arguments[1]||null,w=arguments[2],B=arguments[3],H=arguments[4]||0),xr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,B,X,q,H)},this.initRenderTarget=function(w){wt.get(w).__webglFramebuffer===void 0&&P.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?P.setTextureCube(w,0):w.isData3DTexture?P.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?P.setTexture2DArray(w,0):P.setTexture2D(w,0),vt.unbindTexture()},this.resetState=function(){C=0,R=0,I=null,vt.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}},Va=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Bt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Ga=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Bt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Pn=class extends le{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bn,this.environmentIntensity=1,this.environmentRotation=new Bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},fl=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Jc,this.updateRanges=[],this.version=0,this.uuid=zn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ke=new U,Wa=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix4(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyNormalMatrix(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.transformDirection(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Cn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=pe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Cn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Cn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Cn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Cn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),s=pe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),s=pe(s,this.array),r=pe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new We(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Rr=class extends ci{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},vs,ur=new U,ys=new U,Ms=new U,bs=new ut,dr=new ut,ld=new oe,pa=new U,fr=new U,ma=new U,Ru=new ut,rc=new ut,Cu=new ut,Xa=class extends le{constructor(t=new Rr){if(super(),this.isSprite=!0,this.type="Sprite",vs===void 0){vs=new Pe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new fl(e,5);vs.setIndex([0,1,2,0,2,3]),vs.setAttribute("position",new Wa(n,3,0,!1)),vs.setAttribute("uv",new Wa(n,2,3,!1))}this.geometry=vs,this.material=t,this.center=new ut(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ys.setFromMatrixScale(this.matrixWorld),ld.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ms.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ys.multiplyScalar(-Ms.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;ga(pa.set(-.5,-.5,0),Ms,a,ys,s,r),ga(fr.set(.5,-.5,0),Ms,a,ys,s,r),ga(ma.set(.5,.5,0),Ms,a,ys,s,r),Ru.set(0,0),rc.set(1,0),Cu.set(1,1);let o=t.ray.intersectTriangle(pa,fr,ma,!1,ur);if(o===null&&(ga(fr.set(-.5,.5,0),Ms,a,ys,s,r),rc.set(0,1),o=t.ray.intersectTriangle(pa,ma,fr,!1,ur),o===null))return;let c=t.ray.origin.distanceTo(ur);c<t.near||c>t.far||e.push({distance:c,point:ur.clone(),uv:Mi.getInterpolation(ur,pa,fr,ma,Ru,rc,Cu,new ut),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function ga(i,t,e,n,s,r){bs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(dr.x=r*bs.x-s*bs.y,dr.y=s*bs.x+r*bs.y):dr.copy(bs),i.copy(t),i.x+=dr.x,i.y+=dr.y,i.applyMatrix4(ld)}var pl=class extends sn{constructor(t=null,e=1,n=1,s,r,a,o,c,l=dn,h=dn,d,f){super(null,a,o,c,l,h,s,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var qa=class extends We{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ss=new oe,Iu=new oe,xa=[],Pu=new fn,d_=new oe,pr=new it,mr=new Ti,li=class extends it{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new qa(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,d_)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new fn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ss),Pu.copy(t.boundingBox).applyMatrix4(Ss),this.boundingBox.union(Pu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ti),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ss),mr.copy(t.boundingSphere).applyMatrix4(Ss),this.boundingSphere.union(mr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(pr.geometry=this.geometry,pr.material=this.material,pr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mr.copy(this.boundingSphere),mr.applyMatrix4(n),t.ray.intersectsSphere(mr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ss),Iu.multiplyMatrices(n,Ss),pr.matrixWorld=Iu,pr.raycast(t,xa);for(let a=0,o=xa.length;a<o;a++){let c=xa[a];c.instanceId=r,c.object=this,e.push(c)}xa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new qa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new pl(new Float32Array(s*this.count),s,this.count,Bl,On));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Cr=class extends ci{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Lu=new oe,ml=new Ua,_a=new Ti,va=new U,Ya=class extends le{constructor(t=new Pe,e=new Cr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_a.copy(n.boundingSphere),_a.applyMatrix4(s),_a.radius+=r,t.ray.intersectsSphere(_a)===!1)return;Lu.copy(s).invert(),ml.copy(t.ray).applyMatrix4(Lu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,d=n.attributes.position;if(l!==null){let f=Math.max(0,a.start),m=Math.min(l.count,a.start+a.count);for(let g=f,x=m;g<x;g++){let p=l.getX(g);va.fromBufferAttribute(d,p),Du(va,p,c,s,t,e,this)}}else{let f=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let g=f,x=m;g<x;g++)va.fromBufferAttribute(d,g),Du(va,g,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Du(i,t,e,n,s,r,a){let o=ml.distanceSqToPoint(i);if(o<e){let c=new U;ml.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Ai=class extends sn{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Mn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,m=(a-h)/f;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new ut:new U);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new U,s=[],r=[],a=[],o=new U,c=new oe;for(let m=0;m<=t;m++){let g=m/t;s[m]=this.getTangentAt(g,new U)}r[0]=new U,a[0]=new U;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(s[m-1],s[m]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(ze(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(c.makeRotationAxis(o,g))}a[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(ze(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(m=-m);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],m*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Ir=class extends Mn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new ut){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=c-this.aX,m=l-this.aY;c=f*h-m*d+this.aX,l=f*d+m*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},gl=class extends Ir{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function $l(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,d){let f=(a-r)/l-(o-r)/(l+h)+(o-a)/h,m=(o-a)/h-(c-a)/(h+d)+(c-o)/d;f*=h,m*=h,s(a,o,f,m)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var ya=new U,ac=new $l,oc=new $l,cc=new $l,Gn=class extends Mn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new U){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(ya.subVectors(s[0],s[1]).add(s[0]),l=ya);let d=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(ya.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ya),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(d),m),x=Math.pow(d.distanceToSquared(f),m),p=Math.pow(f.distanceToSquared(h),m);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),ac.initNonuniformCatmullRom(l.x,d.x,f.x,h.x,g,x,p),oc.initNonuniformCatmullRom(l.y,d.y,f.y,h.y,g,x,p),cc.initNonuniformCatmullRom(l.z,d.z,f.z,h.z,g,x,p)}else this.curveType==="catmullrom"&&(ac.initCatmullRom(l.x,d.x,f.x,h.x,this.tension),oc.initCatmullRom(l.y,d.y,f.y,h.y,this.tension),cc.initCatmullRom(l.z,d.z,f.z,h.z,this.tension));return n.set(ac.calc(c),oc.calc(c),cc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Uu(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function f_(i,t){let e=1-i;return e*e*t}function p_(i,t){return 2*(1-i)*i*t}function m_(i,t){return i*i*t}function br(i,t,e,n){return f_(i,t)+p_(i,e)+m_(i,n)}function g_(i,t){let e=1-i;return e*e*e*t}function x_(i,t){let e=1-i;return 3*e*e*i*t}function __(i,t){return 3*(1-i)*i*i*t}function v_(i,t){return i*i*i*t}function Sr(i,t,e,n,s){return g_(i,t)+x_(i,e)+__(i,n)+v_(i,s)}var $a=class extends Mn{constructor(t=new ut,e=new ut,n=new ut,s=new ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ut){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Sr(t,s.x,r.x,a.x,o.x),Sr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},xl=class extends Mn{constructor(t=new U,e=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Sr(t,s.x,r.x,a.x,o.x),Sr(t,s.y,r.y,a.y,o.y),Sr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Za=class extends Mn{constructor(t=new ut,e=new ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ut){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_l=class extends Mn{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ja=class extends Mn{constructor(t=new ut,e=new ut,n=new ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ut){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(br(t,s.x,r.x,a.x),br(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ka=class extends Mn{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(br(t,s.x,r.x,a.x),br(t,s.y,r.y,a.y),br(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ja=class extends Mn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ut){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(Uu(o,c.x,l.x,h.x,d.x),Uu(o,c.y,l.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ut().fromArray(s))}return this}},Qa=Object.freeze({__proto__:null,ArcCurve:gl,CatmullRomCurve3:Gn,CubicBezierCurve:$a,CubicBezierCurve3:xl,EllipseCurve:Ir,LineCurve:Za,LineCurve3:_l,QuadraticBezierCurve:Ja,QuadraticBezierCurve3:Ka,SplineCurve:ja}),vl=class extends Mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Qa[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Qa[s.type]().fromJSON(s))}return this}},qi=class extends vl{constructor(t){super(),this.type="Path",this.currentPoint=new ut,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Za(this.currentPoint.clone(),new ut(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Ja(this.currentPoint.clone(),new ut(t,e),new ut(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new $a(this.currentPoint.clone(),new ut(t,e),new ut(n,s),new ut(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ja(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){let l=new Ir(t,e,n,s,r,a,o,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},yl=class i extends Pe{constructor(t=[new ut(0,-.5),new ut(.5,0),new ut(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ze(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],h=1/e,d=new U,f=new ut,m=new U,g=new U,x=new U,p=0,u=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:p=t[v+1].x-t[v].x,u=t[v+1].y-t[v].y,m.x=u*1,m.y=-p,m.z=u*0,x.copy(m),m.normalize(),c.push(m.x,m.y,m.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:p=t[v+1].x-t[v].x,u=t[v+1].y-t[v].y,m.x=u*1,m.y=-p,m.z=u*0,g.copy(m),m.x+=x.x,m.y+=x.y,m.z+=x.z,m.normalize(),c.push(m.x,m.y,m.z),x.copy(g)}for(let v=0;v<=e;v++){let _=n+v*h*s,y=Math.sin(_),A=Math.cos(_);for(let C=0;C<=t.length-1;C++){d.x=t[C].x*y,d.y=t[C].y,d.z=t[C].x*A,a.push(d.x,d.y,d.z),f.x=v/e,f.y=C/(t.length-1),o.push(f.x,f.y);let R=c[3*C+0]*y,I=c[3*C+1],S=c[3*C+0]*A;l.push(R,I,S)}}for(let v=0;v<e;v++)for(let _=0;_<t.length-1;_++){let y=_+v*t.length,A=y,C=y+t.length,R=y+t.length+1,I=y+1;r.push(A,C,I),r.push(R,I,C)}this.setIndex(r),this.setAttribute("position",new te(a,3)),this.setAttribute("uv",new te(o,2)),this.setAttribute("normal",new te(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},Xe=class i extends yl{constructor(t=1,e=1,n=4,s=8){let r=new qi;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new i(t.radius,t.length,t.capSegments,t.radialSegments)}},rn=class i extends Pe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],c=[],l=new U,h=new ut;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){let m=n+d/e*s;l.x=t*Math.cos(m),l.y=t*Math.sin(m),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,c.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new te(a,3)),this.setAttribute("normal",new te(o,3)),this.setAttribute("uv",new te(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ne=class i extends Pe{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],f=[],m=[],g=0,x=[],p=n/2,u=0;v(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new te(d,3)),this.setAttribute("normal",new te(f,3)),this.setAttribute("uv",new te(m,2));function v(){let y=new U,A=new U,C=0,R=(e-t)/n;for(let I=0;I<=r;I++){let S=[],M=I/r,T=M*(e-t)+t;for(let F=0;F<=s;F++){let O=F/s,k=O*c+o,Y=Math.sin(k),W=Math.cos(k);A.x=T*Y,A.y=-M*n+p,A.z=T*W,d.push(A.x,A.y,A.z),y.set(Y,R,W).normalize(),f.push(y.x,y.y,y.z),m.push(O,1-M),S.push(g++)}x.push(S)}for(let I=0;I<s;I++)for(let S=0;S<r;S++){let M=x[S][I],T=x[S+1][I],F=x[S+1][I+1],O=x[S][I+1];(t>0||S!==0)&&(h.push(M,T,O),C+=3),(e>0||S!==r-1)&&(h.push(T,F,O),C+=3)}l.addGroup(u,C,0),u+=C}function _(y){let A=g,C=new ut,R=new U,I=0,S=y===!0?t:e,M=y===!0?1:-1;for(let F=1;F<=s;F++)d.push(0,p*M,0),f.push(0,M,0),m.push(.5,.5),g++;let T=g;for(let F=0;F<=s;F++){let k=F/s*c+o,Y=Math.cos(k),W=Math.sin(k);R.x=S*W,R.y=p*M,R.z=S*Y,d.push(R.x,R.y,R.z),f.push(0,M,0),C.x=Y*.5+.5,C.y=W*.5*M+.5,m.push(C.x,C.y),g++}for(let F=0;F<s;F++){let O=A+F,k=T+F;y===!0?h.push(k,k+1,O):h.push(k+1,k,O),I+=3}l.addGroup(u,I,y===!0?1:2),u+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Os=class i extends ne{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},to=class i extends Pe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new te(r,3)),this.setAttribute("normal",new te(r.slice(),3)),this.setAttribute("uv",new te(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let _=new U,y=new U,A=new U;for(let C=0;C<e.length;C+=3)m(e[C+0],_),m(e[C+1],y),m(e[C+2],A),c(_,y,A,v)}function c(v,_,y,A){let C=A+1,R=[];for(let I=0;I<=C;I++){R[I]=[];let S=v.clone().lerp(y,I/C),M=_.clone().lerp(y,I/C),T=C-I;for(let F=0;F<=T;F++)F===0&&I===C?R[I][F]=S:R[I][F]=S.clone().lerp(M,F/T)}for(let I=0;I<C;I++)for(let S=0;S<2*(C-I)-1;S++){let M=Math.floor(S/2);S%2===0?(f(R[I][M+1]),f(R[I+1][M]),f(R[I][M])):(f(R[I][M+1]),f(R[I+1][M+1]),f(R[I+1][M]))}}function l(v){let _=new U;for(let y=0;y<r.length;y+=3)_.x=r[y+0],_.y=r[y+1],_.z=r[y+2],_.normalize().multiplyScalar(v),r[y+0]=_.x,r[y+1]=_.y,r[y+2]=_.z}function h(){let v=new U;for(let _=0;_<r.length;_+=3){v.x=r[_+0],v.y=r[_+1],v.z=r[_+2];let y=p(v)/2/Math.PI+.5,A=u(v)/Math.PI+.5;a.push(y,1-A)}g(),d()}function d(){for(let v=0;v<a.length;v+=6){let _=a[v+0],y=a[v+2],A=a[v+4],C=Math.max(_,y,A),R=Math.min(_,y,A);C>.9&&R<.1&&(_<.2&&(a[v+0]+=1),y<.2&&(a[v+2]+=1),A<.2&&(a[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function m(v,_){let y=v*3;_.x=t[y+0],_.y=t[y+1],_.z=t[y+2]}function g(){let v=new U,_=new U,y=new U,A=new U,C=new ut,R=new ut,I=new ut;for(let S=0,M=0;S<r.length;S+=9,M+=6){v.set(r[S+0],r[S+1],r[S+2]),_.set(r[S+3],r[S+4],r[S+5]),y.set(r[S+6],r[S+7],r[S+8]),C.set(a[M+0],a[M+1]),R.set(a[M+2],a[M+3]),I.set(a[M+4],a[M+5]),A.copy(v).add(_).add(y).divideScalar(3);let T=p(A);x(C,M+0,v,T),x(R,M+2,_,T),x(I,M+4,y,T)}}function x(v,_,y,A){A<0&&v.x===1&&(a[_]=v.x-1),y.x===0&&y.z===0&&(a[_]=A/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function u(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},eo=class i extends to{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Ri=class extends qi{constructor(t){super(t),this.uuid=zn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new qi().fromJSON(s))}return this}},y_={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=hd(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l,h,d,f,m;if(n&&(r=w_(i,t,r,e)),i.length>80*e){o=l=i[0],c=h=i[1];for(let g=e;g<s;g+=e)d=i[g],f=i[g+1],d<o&&(o=d),f<c&&(c=f),d>l&&(l=d),f>h&&(h=f);m=Math.max(l-o,h-c),m=m!==0?32767/m:0}return Pr(r,a,e,o,c,m,0),a}};function hd(i,t,e,n,s){let r,a;if(s===F_(i,t,e,n)>0)for(r=t;r<e;r+=n)a=Nu(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=Nu(r,i[r],i[r+1],a);return a&&co(a,a.next)&&(Dr(a),a=a.next),a}function Yi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(co(e,e.next)||Ae(e.prev,e,e.next)===0)){if(Dr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Pr(i,t,e,n,s,r,a){if(!i)return;!a&&r&&I_(i,n,s,r);let o=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?b_(i,n,s,r):M_(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),Dr(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=S_(Yi(i),t,e),Pr(i,t,e,n,s,r,2)):a===2&&E_(i,t,e,n,s,r):Pr(Yi(i),t,e,n,s,r,1);break}}}function M_(i){let t=i.prev,e=i,n=i.next;if(Ae(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,c=e.y,l=n.y,h=s<r?s<a?s:a:r<a?r:a,d=o<c?o<l?o:l:c<l?c:l,f=s>r?s>a?s:a:r>a?r:a,m=o>c?o>l?o:l:c>l?c:l,g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=d&&g.y<=m&&ws(s,o,r,c,a,l,g.x,g.y)&&Ae(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function b_(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Ae(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,d=r.y,f=a.y,m=o<c?o<l?o:l:c<l?c:l,g=h<d?h<f?h:f:d<f?d:f,x=o>c?o>l?o:l:c>l?c:l,p=h>d?h>f?h:f:d>f?d:f,u=Ml(m,g,t,e,n),v=Ml(x,p,t,e,n),_=i.prevZ,y=i.nextZ;for(;_&&_.z>=u&&y&&y.z<=v;){if(_.x>=m&&_.x<=x&&_.y>=g&&_.y<=p&&_!==s&&_!==a&&ws(o,h,c,d,l,f,_.x,_.y)&&Ae(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=m&&y.x<=x&&y.y>=g&&y.y<=p&&y!==s&&y!==a&&ws(o,h,c,d,l,f,y.x,y.y)&&Ae(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=u;){if(_.x>=m&&_.x<=x&&_.y>=g&&_.y<=p&&_!==s&&_!==a&&ws(o,h,c,d,l,f,_.x,_.y)&&Ae(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=v;){if(y.x>=m&&y.x<=x&&y.y>=g&&y.y<=p&&y!==s&&y!==a&&ws(o,h,c,d,l,f,y.x,y.y)&&Ae(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function S_(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!co(s,r)&&ud(s,n,n.next,r)&&Lr(s,r)&&Lr(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Dr(n),Dr(n.next),n=i=r),n=n.next}while(n!==i);return Yi(n)}function E_(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&D_(a,o)){let c=dd(a,o);a=Yi(a,a.next),c=Yi(c,c.next),Pr(a,t,e,n,s,r,0),Pr(c,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function w_(i,t,e,n){let s=[],r,a,o,c,l;for(r=0,a=t.length;r<a;r++)o=t[r]*n,c=r<a-1?t[r+1]*n:i.length,l=hd(i,o,c,n,!1),l===l.next&&(l.steiner=!0),s.push(L_(l));for(s.sort(T_),r=0;r<s.length;r++)e=A_(s[r],e);return e}function T_(i,t){return i.x-t.x}function A_(i,t){let e=R_(i,t);if(!e)return t;let n=dd(e,i);return Yi(n,n.next),Yi(e,e.next)}function R_(i,t){let e=t,n=-1/0,s,r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let f=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>n&&(n=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,c=s.x,l=s.y,h=1/0,d;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&ws(a<l?r:n,a,c,l,a<l?n:r,a,e.x,e.y)&&(d=Math.abs(a-e.y)/(r-e.x),Lr(e,i)&&(d<h||d===h&&(e.x>s.x||e.x===s.x&&C_(s,e)))&&(s=e,h=d)),e=e.next;while(e!==o);return s}function C_(i,t){return Ae(i.prev,i,t.prev)<0&&Ae(t.next,i,i.next)<0}function I_(i,t,e,n){let s=i;do s.z===0&&(s.z=Ml(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,P_(s)}function P_(i){let t,e,n,s,r,a,o,c,l=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<l&&(o++,n=n.nextZ,!!n);t++);for(c=l;o>0||c>0&&n;)o!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(a>1);return i}function Ml(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function L_(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function ws(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function D_(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!U_(i,t)&&(Lr(i,t)&&Lr(t,i)&&N_(i,t)&&(Ae(i.prev,i,t.prev)||Ae(i,t.prev,t))||co(i,t)&&Ae(i.prev,i,i.next)>0&&Ae(t.prev,t,t.next)>0)}function Ae(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function co(i,t){return i.x===t.x&&i.y===t.y}function ud(i,t,e,n){let s=ba(Ae(i,t,e)),r=ba(Ae(i,t,n)),a=ba(Ae(e,n,i)),o=ba(Ae(e,n,t));return!!(s!==r&&a!==o||s===0&&Ma(i,e,t)||r===0&&Ma(i,n,t)||a===0&&Ma(e,i,n)||o===0&&Ma(e,t,n))}function Ma(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ba(i){return i>0?1:i<0?-1:0}function U_(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&ud(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Lr(i,t){return Ae(i.prev,i,i.next)<0?Ae(i,t,i.next)>=0&&Ae(i,i.prev,t)>=0:Ae(i,t,i.prev)<0||Ae(i,i.next,t)<0}function N_(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function dd(i,t){let e=new bl(i.i,i.x,i.y),n=new bl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Nu(i,t,e,n){let s=new bl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Dr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function bl(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function F_(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Er=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Fu(t),ku(n,t);let a=t.length;e.forEach(Fu);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,ku(n,e[c]);let o=y_.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Fu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function ku(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var zs=class i extends Pe{constructor(t=new Ri([new ut(.5,.5),new ut(-.5,.5),new ut(-.5,-.5),new ut(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,c=t.length;o<c;o++){let l=t[o];a(l)}this.setAttribute("position",new te(s,3)),this.setAttribute("uv",new te(r,2)),this.computeVertexNormals();function a(o){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,m=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:m-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,u=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:k_,_,y=!1,A,C,R,I;u&&(_=u.getSpacedPoints(h),y=!0,f=!1,A=u.computeFrenetFrames(h,!1),C=new U,R=new U,I=new U),f||(p=0,m=0,g=0,x=0);let S=o.extractPoints(l),M=S.shape,T=S.holes;if(!Er.isClockWise(M)){M=M.reverse();for(let $=0,st=T.length;$<st;$++){let L=T[$];Er.isClockWise(L)&&(T[$]=L.reverse())}}let O=Er.triangulateShape(M,T),k=M;for(let $=0,st=T.length;$<st;$++){let L=T[$];M=M.concat(L)}function Y($,st,L){return st||console.error("THREE.ExtrudeGeometry: vec does not exist"),$.clone().addScaledVector(st,L)}let W=M.length,G=O.length;function D($,st,L){let Et,ot,bt,vt=$.x-st.x,Ht=$.y-st.y,wt=L.x-$.x,P=L.y-$.y,E=vt*vt+Ht*Ht,V=vt*P-Ht*wt;if(Math.abs(V)>Number.EPSILON){let tt=Math.sqrt(E),rt=Math.sqrt(wt*wt+P*P),J=st.x-Ht/tt,Tt=st.y+vt/tt,Mt=L.x-P/rt,It=L.y+wt/rt,ie=((Mt-J)*P-(It-Tt)*wt)/(vt*P-Ht*wt);Et=J+vt*ie-$.x,ot=Tt+Ht*ie-$.y;let ft=Et*Et+ot*ot;if(ft<=2)return new ut(Et,ot);bt=Math.sqrt(ft/2)}else{let tt=!1;vt>Number.EPSILON?wt>Number.EPSILON&&(tt=!0):vt<-Number.EPSILON?wt<-Number.EPSILON&&(tt=!0):Math.sign(Ht)===Math.sign(P)&&(tt=!0),tt?(Et=-Ht,ot=vt,bt=Math.sqrt(E)):(Et=vt,ot=Ht,bt=Math.sqrt(E/2))}return new ut(Et/bt,ot/bt)}let j=[];for(let $=0,st=k.length,L=st-1,Et=$+1;$<st;$++,L++,Et++)L===st&&(L=0),Et===st&&(Et=0),j[$]=D(k[$],k[L],k[Et]);let ht=[],gt,Ut=j.concat();for(let $=0,st=T.length;$<st;$++){let L=T[$];gt=[];for(let Et=0,ot=L.length,bt=ot-1,vt=Et+1;Et<ot;Et++,bt++,vt++)bt===ot&&(bt=0),vt===ot&&(vt=0),gt[Et]=D(L[Et],L[bt],L[vt]);ht.push(gt),Ut=Ut.concat(gt)}for(let $=0;$<p;$++){let st=$/p,L=m*Math.cos(st*Math.PI/2),Et=g*Math.sin(st*Math.PI/2)+x;for(let ot=0,bt=k.length;ot<bt;ot++){let vt=Y(k[ot],j[ot],Et);dt(vt.x,vt.y,-L)}for(let ot=0,bt=T.length;ot<bt;ot++){let vt=T[ot];gt=ht[ot];for(let Ht=0,wt=vt.length;Ht<wt;Ht++){let P=Y(vt[Ht],gt[Ht],Et);dt(P.x,P.y,-L)}}}let $t=g+x;for(let $=0;$<W;$++){let st=f?Y(M[$],Ut[$],$t):M[$];y?(R.copy(A.normals[0]).multiplyScalar(st.x),C.copy(A.binormals[0]).multiplyScalar(st.y),I.copy(_[0]).add(R).add(C),dt(I.x,I.y,I.z)):dt(st.x,st.y,0)}for(let $=1;$<=h;$++)for(let st=0;st<W;st++){let L=f?Y(M[st],Ut[st],$t):M[st];y?(R.copy(A.normals[$]).multiplyScalar(L.x),C.copy(A.binormals[$]).multiplyScalar(L.y),I.copy(_[$]).add(R).add(C),dt(I.x,I.y,I.z)):dt(L.x,L.y,d/h*$)}for(let $=p-1;$>=0;$--){let st=$/p,L=m*Math.cos(st*Math.PI/2),Et=g*Math.sin(st*Math.PI/2)+x;for(let ot=0,bt=k.length;ot<bt;ot++){let vt=Y(k[ot],j[ot],Et);dt(vt.x,vt.y,d+L)}for(let ot=0,bt=T.length;ot<bt;ot++){let vt=T[ot];gt=ht[ot];for(let Ht=0,wt=vt.length;Ht<wt;Ht++){let P=Y(vt[Ht],gt[Ht],Et);y?dt(P.x,P.y+_[h-1].y,_[h-1].x+L):dt(P.x,P.y,d+L)}}}K(),Q();function K(){let $=s.length/3;if(f){let st=0,L=W*st;for(let Et=0;Et<G;Et++){let ot=O[Et];N(ot[2]+L,ot[1]+L,ot[0]+L)}st=h+p*2,L=W*st;for(let Et=0;Et<G;Et++){let ot=O[Et];N(ot[0]+L,ot[1]+L,ot[2]+L)}}else{for(let st=0;st<G;st++){let L=O[st];N(L[2],L[1],L[0])}for(let st=0;st<G;st++){let L=O[st];N(L[0]+W*h,L[1]+W*h,L[2]+W*h)}}n.addGroup($,s.length/3-$,0)}function Q(){let $=s.length/3,st=0;xt(k,st),st+=k.length;for(let L=0,Et=T.length;L<Et;L++){let ot=T[L];xt(ot,st),st+=ot.length}n.addGroup($,s.length/3-$,1)}function xt($,st){let L=$.length;for(;--L>=0;){let Et=L,ot=L-1;ot<0&&(ot=$.length-1);for(let bt=0,vt=h+p*2;bt<vt;bt++){let Ht=W*bt,wt=W*(bt+1),P=st+Et+Ht,E=st+ot+Ht,V=st+ot+wt,tt=st+Et+wt;Z(P,E,V,tt)}}}function dt($,st,L){c.push($),c.push(st),c.push(L)}function N($,st,L){at($),at(st),at(L);let Et=s.length/3,ot=v.generateTopUV(n,s,Et-3,Et-2,Et-1);pt(ot[0]),pt(ot[1]),pt(ot[2])}function Z($,st,L,Et){at($),at(st),at(Et),at(st),at(L),at(Et);let ot=s.length/3,bt=v.generateSideWallUV(n,s,ot-6,ot-3,ot-2,ot-1);pt(bt[0]),pt(bt[1]),pt(bt[3]),pt(bt[1]),pt(bt[2]),pt(bt[3])}function at($){s.push(c[$*3+0]),s.push(c[$*3+1]),s.push(c[$*3+2])}function pt($){r.push($.x),r.push($.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return O_(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Qa[s.type]().fromJSON(s)),new i(n,t.options)}},k_={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new ut(r,a),new ut(o,c),new ut(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],d=t[n*3+2],f=t[s*3],m=t[s*3+1],g=t[s*3+2],x=t[r*3],p=t[r*3+1],u=t[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new ut(a,1-c),new ut(l,1-d),new ut(f,1-g),new ut(x,1-u)]:[new ut(o,1-c),new ut(h,1-d),new ut(m,1-g),new ut(p,1-u)]}};function O_(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var no=class i extends to{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Bs=class i extends Pe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],d=new U,f=new U,m=[],g=[],x=[],p=[];for(let u=0;u<=n;u++){let v=[],_=u/n,y=0;u===0&&a===0?y=.5/e:u===n&&c===Math.PI&&(y=-.5/e);for(let A=0;A<=e;A++){let C=A/e;d.x=-t*Math.cos(s+C*r)*Math.sin(a+_*o),d.y=t*Math.cos(a+_*o),d.z=t*Math.sin(s+C*r)*Math.sin(a+_*o),g.push(d.x,d.y,d.z),f.copy(d).normalize(),x.push(f.x,f.y,f.z),p.push(C+y,1-_),v.push(l++)}h.push(v)}for(let u=0;u<n;u++)for(let v=0;v<e;v++){let _=h[u][v+1],y=h[u][v],A=h[u+1][v],C=h[u+1][v+1];(u!==0||a>0)&&m.push(_,y,C),(u!==n-1||c<Math.PI)&&m.push(y,A,C)}this.setIndex(m),this.setAttribute("position",new te(g,3)),this.setAttribute("normal",new te(x,3)),this.setAttribute("uv",new te(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var an=class i extends Pe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],c=[],l=[],h=new U,d=new U,f=new U;for(let m=0;m<=n;m++)for(let g=0;g<=s;g++){let x=g/s*r,p=m/n*Math.PI*2;d.x=(t+e*Math.cos(p))*Math.cos(x),d.y=(t+e*Math.cos(p))*Math.sin(x),d.z=e*Math.sin(p),o.push(d.x,d.y,d.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),f.subVectors(d,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(m/n)}for(let m=1;m<=n;m++)for(let g=1;g<=s;g++){let x=(s+1)*m+g-1,p=(s+1)*(m-1)+g-1,u=(s+1)*(m-1)+g,v=(s+1)*m+g;a.push(x,p,v),a.push(p,u,v)}this.setIndex(a),this.setAttribute("position",new te(o,3)),this.setAttribute("normal",new te(c,3)),this.setAttribute("uv",new te(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Ur=class i extends Pe{constructor(t=new Ka(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new U,c=new U,l=new ut,h=new U,d=[],f=[],m=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new te(d,3)),this.setAttribute("normal",new te(f,3)),this.setAttribute("uv",new te(m,2));function x(){for(let _=0;_<e;_++)p(_);p(r===!1?e:0),v(),u()}function p(_){h=t.getPointAt(_/e,h);let y=a.normals[_],A=a.binormals[_];for(let C=0;C<=s;C++){let R=C/s*Math.PI*2,I=Math.sin(R),S=-Math.cos(R);c.x=S*y.x+I*A.x,c.y=S*y.y+I*A.y,c.z=S*y.z+I*A.z,c.normalize(),f.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,d.push(o.x,o.y,o.z)}}function u(){for(let _=1;_<=e;_++)for(let y=1;y<=s;y++){let A=(s+1)*(_-1)+(y-1),C=(s+1)*_+(y-1),R=(s+1)*_+y,I=(s+1)*(_-1)+y;g.push(A,C,I),g.push(C,R,I)}}function v(){for(let _=0;_<=e;_++)for(let y=0;y<=s;y++)l.x=_/e,l.y=y/s,m.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Qa[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Yt=class extends ci{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qu,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ne=class extends Yt{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ut(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ze(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Bt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Bt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Bt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function Sa(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function z_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Hs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Sl=class extends Hs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Lh,endingEnd:Lh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Dh:r=t,o=2*e-n;break;case Uh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Dh:a=t,c=2*n-e;break;case Uh:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,m=this._weightNext,g=(n-e)/(s-e),x=g*g,p=x*g,u=-f*p+2*f*x-f*g,v=(1+f)*p+(-1.5-2*f)*x+(-.5+f)*g+1,_=(-1-m)*p+(1.5+m)*x+.5*g,y=m*p-m*x;for(let A=0;A!==o;++A)r[A]=u*a[h+A]+v*a[l+A]+_*a[c+A]+y*a[d+A];return r}},El=class extends Hs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),d=1-h;for(let f=0;f!==o;++f)r[f]=a[l+f]*d+a[c+f]*h;return r}},wl=class extends Hs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ln=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Sa(e,this.TimeBufferType),this.values=Sa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Sa(t.times,Array),values:Sa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new wl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new El(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Sl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ca:e=this.InterpolantFactoryMethodDiscrete;break;case Zc:e=this.InterpolantFactoryMethodLinear;break;case Lo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ca;case this.InterpolantFactoryMethodLinear:return Zc;case this.InterpolantFactoryMethodSmooth:return Lo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&z_(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Lo,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let d=o*n,f=d-n,m=d+n;for(let g=0;g!==n;++g){let x=e[d+g];if(x!==e[f+g]||x!==e[m+g]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let d=o*n,f=a*n;for(let m=0;m!==n;++m)e[f+m]=e[d+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Ln.prototype.TimeBufferType=Float32Array;Ln.prototype.ValueBufferType=Float32Array;Ln.prototype.DefaultInterpolation=Zc;var $i=class extends Ln{constructor(t,e,n){super(t,e,n)}};$i.prototype.ValueTypeName="bool";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=Ca;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var Tl=class extends Ln{};Tl.prototype.ValueTypeName="color";var Al=class extends Ln{};Al.prototype.ValueTypeName="number";var Rl=class extends Hs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)_n.slerpFlat(r,0,a,l-o,a,l,c);return r}},io=class extends Ln{InterpolantFactoryMethodLinear(t){return new Rl(this.times,this.values,this.getValueSize(),t)}};io.prototype.ValueTypeName="quaternion";io.prototype.InterpolantFactoryMethodSmooth=void 0;var Zi=class extends Ln{constructor(t,e,n){super(t,e,n)}};Zi.prototype.ValueTypeName="string";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=Ca;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Cl=class extends Ln{};Cl.prototype.ValueTypeName="vector";var Il=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=l.length;d<f;d+=2){let m=l[d],g=l[d+1];if(m.global&&(m.lastIndex=0),m.test(h))return g}return null}}},B_=new Il,Pl=class{constructor(t){this.manager=t!==void 0?t:B_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Pl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ji=class extends le{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Bt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Ci=class extends Ji{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(le.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},lc=new oe,Ou=new U,zu=new U,Nr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ut(512,512),this.map=null,this.mapPass=null,this.matrix=new oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ar,this._frameExtents=new ut(1,1),this._viewportCount=1,this._viewports=[new xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Ou.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ou),zu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(zu),e.updateMatrixWorld(),lc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(lc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(lc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ll=class extends Nr{constructor(){super(new De(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=Ns*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},Ii=class extends Ji{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(le.DEFAULT_UP),this.updateMatrix(),this.target=new le,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Ll}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Bu=new oe,gr=new U,hc=new U,Dl=class extends Nr{constructor(){super(new De(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ut(4,2),this._viewportCount=6,this._viewports=[new xe(2,1,1,1),new xe(0,1,1,1),new xe(3,1,1,1),new xe(1,1,1,1),new xe(3,0,1,1),new xe(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),gr.setFromMatrixPosition(t.matrixWorld),n.position.copy(gr),hc.copy(n.position),hc.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(hc),n.updateMatrixWorld(),s.makeTranslation(-gr.x,-gr.y,-gr.z),Bu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Bu)}},Pi=class extends Ji{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Dl}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Ul=class extends Nr{constructor(){super(new Ba(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Vs=class extends Ji{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(le.DEFAULT_UP),this.updateMatrix(),this.target=new le,this.shadow=new Ul}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var so=class extends Ji{constructor(t,e,n=10,s=10){super(t,e),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=s}get power(){return this.intensity*this.width*this.height*Math.PI}set power(t){this.intensity=t/(this.width*this.height*Math.PI)}copy(t){return super.copy(t),this.width=t.width,this.height=t.height,this}toJSON(t){let e=super.toJSON(t);return e.object.width=this.width,e.object.height=this.height,e}};var Zl="\\[\\]\\.:\\/",H_=new RegExp("["+Zl+"]","g"),Jl="[^"+Zl+"]",V_="[^"+Zl.replace("\\.","")+"]",G_=/((?:WC+[\/:])*)/.source.replace("WC",Jl),W_=/(WCOD+)?/.source.replace("WCOD",V_),X_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Jl),q_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Jl),Y_=new RegExp("^"+G_+W_+X_+q_+"$"),$_=["material","materials","bones","map"],Nl=class{constructor(t,e,n){let s=n||we.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},we=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(H_,"")}static parseTrackName(t){let e=Y_.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);$_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};we.Composite=Nl;we.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};we.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};we.prototype.GetterByBindingType=[we.prototype._getValue_direct,we.prototype._getValue_array,we.prototype._getValue_arrayElement,we.prototype._getValue_toArray];we.prototype.SetterByBindingTypeAndVersioning=[[we.prototype._setValue_direct,we.prototype._setValue_direct_setNeedsUpdate,we.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[we.prototype._setValue_array,we.prototype._setValue_array_setNeedsUpdate,we.prototype._setValue_array_setMatrixWorldNeedsUpdate],[we.prototype._setValue_arrayElement,we.prototype._setValue_arrayElement_setNeedsUpdate,we.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[we.prototype._setValue_fromArray,we.prototype._setValue_fromArray_setNeedsUpdate,we.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var xv=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function Te(i){let t=i>>>0;return function(){t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var tn=(i,t,e)=>i<t?t:i>e?e:i,Qe=(i,t,e)=>i+(t-i)*e,Dn=(i,t,e)=>{let n=tn((e-i)/(t-i),0,1);return n*n*(3-2*n)},_e=(i,t,e,n)=>Qe(i,t,1-Math.exp(-e*n));function Fe(i){return Math.floor(i).toLocaleString("de-DE")}function qe(i){if(!isFinite(i))return"--:--.---";let t=Math.floor(i/60),e=i-t*60;return`${t}:${e.toFixed(3).padStart(6,"0")}`}function Kl(i){let t=Te(i),e=new Uint8Array(512),n=new Float32Array(256);for(let a=0;a<256;a++)e[a]=a,n[a]=t();for(let a=255;a>0;a--){let o=Math.floor(t()*(a+1));[e[a],e[o]]=[e[o],e[a]]}for(let a=0;a<256;a++)e[a+256]=e[a];let s=a=>a*a*(3-2*a);function r(a,o){let c=Math.floor(a),l=Math.floor(o),h=a-c,d=o-l,f=c&255,m=l&255,g=n[e[f+e[m]]],x=n[e[f+1+e[m]]],p=n[e[f+e[m+1]]],u=n[e[f+1+e[m+1]]],v=s(h),_=s(d);return Qe(Qe(g,x,v),Qe(p,u,v),_)}return function(o,c,l=5){let h=0,d=.5,f=1,m=0;for(let g=0;g<l;g++)h+=r(o*f,c*f)*d,m+=d,d*=.5,f*=2.03;return h/m}}var jl=[{id:"scooter",name:"Roller",count:8,ps:[5,38],kg:[95,195],top:[50,155],cc:[50,560],price:[0,6500],lean:44,grip:1,brake:7.5,offroad:.15,wheelbase:1.32,series:["Citta","Vento","Piazza","Urbano"]},{id:"naked",name:"Naked Bike",count:10,ps:[15,210],kg:[140,205],top:[115,290],cc:[125,1300],price:[1200,62e3],lean:54,grip:1.12,brake:9.6,offroad:.1,wheelbase:1.42,series:["Street","Duke","Raw","Fury","Brawler"]},{id:"sport",name:"Sport",count:9,ps:[40,165],kg:[165,200],top:[170,275],cc:[300,1e3],price:[3500,42e3],lean:56,grip:1.15,brake:9.8,offroad:.05,wheelbase:1.4,series:["RS","GT-R","Corsa","Spirit"]},{id:"supersport",name:"Supersport",count:9,ps:[120,235],kg:[168,200],top:[255,320],cc:[600,1300],price:[24e3,125e3],lean:59,grip:1.25,brake:10.4,offroad:.03,wheelbase:1.41,series:["RR","Apex","Superleggera","Factory"]},{id:"cruiser",name:"Cruiser",count:8,ps:[50,130],kg:[230,340],top:[155,220],cc:[650,1900],price:[5500,46e3],lean:36,grip:1,brake:8.6,offroad:.08,wheelbase:1.66,series:["Highway","Boulevard","Legend","Low Rider"]},{id:"chopper",name:"Chopper",count:8,ps:[60,150],kg:[260,380],top:[150,215],cc:[900,2300],price:[8e3,64e3],lean:32,grip:.95,brake:8,offroad:.05,wheelbase:1.88,series:["Outlaw","Easy","Iron Horse","Sunset"]},{id:"enduro",name:"Enduro / Adventure",count:9,ps:[25,145],kg:[120,250],top:[120,225],cc:[250,1300],price:[2800,38e3],lean:48,grip:1.02,brake:8.8,offroad:.85,wheelbase:1.52,series:["Trail","Adventure","Rally","Explorer"]},{id:"motocross",name:"Motocross",count:8,ps:[25,64],kg:[82,112],top:[100,145],cc:[85,450],price:[2200,21e3],lean:50,grip:.95,brake:8.5,offroad:1,wheelbase:1.48,series:["MX","SX","Dirt","Holeshot"]},{id:"touring",name:"Touring",count:8,ps:[90,205],kg:[280,410],top:[200,260],cc:[1e3,1900],price:[14e3,72e3],lean:45,grip:1.08,brake:9.2,offroad:.1,wheelbase:1.62,series:["Grand Tour","Voyager","Continental","Atlas"]},{id:"cafe",name:"Caf\xE9 Racer",count:8,ps:[30,125],kg:[150,215],top:[150,240],cc:[400,1200],price:[3200,31e3],lean:50,grip:1.08,brake:9,offroad:.05,wheelbase:1.44,series:["Caf\xE9","Classic","Ton-Up","Bobber"]},{id:"scrambler",name:"Scrambler",count:7,ps:[30,110],kg:[150,215],top:[140,210],cc:[400,1200],price:[2900,26e3],lean:47,grip:1.03,brake:8.8,offroad:.6,wheelbase:1.46,series:["Scrambler","Desert","Sled","Flat Track"]},{id:"hyper",name:"Hyperbike",count:8,ps:[220,360],kg:[175,230],top:[320,420],cc:[1e3,1500],price:[13e4,48e4],lean:60,grip:1.3,brake:10.8,offroad:.02,wheelbase:1.45,series:["Hyper","Tempest","Leviathan","Zenith"]},{id:"supermoto",name:"Supermoto",count:10,ps:[28,78],kg:[105,150],top:[120,195],cc:[125,700],price:[2600,27e3],lean:55,grip:1.1,brake:9.4,offroad:.5,wheelbase:1.45,series:["SM","Motard","Slide","Drift"]},{id:"electric",name:"Elektro-Motorrad",count:10,ps:[15,240],kg:[100,250],top:[95,300],cc:[0,0],price:[2400,15e4],lean:54,grip:1.15,brake:9.6,offroad:.1,wheelbase:1.45,series:["Volt","Spark","Ion","Surge"]}],fd=["Velox","Nordvik","Strada","Ironhoof","Raptora","Tenzo","Aurion","Falcor","Brannigan","Kestrel","Montero","Sakura"],en=[["Rennrot",13111342],["Lava Orange",16734738],["Racing Gr\xFCn",2062906],["Limette",8049920],["Kobaltblau",1328840],["Himmelblau",3054566],["Perlwei\xDF",15921902],["Mattschwarz",1315860],["Gunmetal",4935768],["Silber",12106946],["Sonnengelb",16106240],["Bordeaux",7147295],["Violett",5974694],["Petrol",945012],["Sand",13083755],["Olivgr\xFCn",5595194],["Kupfer",11821359],["T\xFCrkis",1095590],["Pink",14824314],["Mitternacht",1120826]];function Z_(i){return Math.round(i/50)*50}function J_(){let i=Te(20261204),t=[],e=0;return jl.forEach((n,s)=>{for(let r=0;r<n.count;r++){let a=n.count===1?1:r/(n.count-1),o=()=>.94+i()*.12,c=Math.round(Qe(n.ps[0],n.ps[1],Math.pow(a,1.1))*(r===0?1:o())),l=Math.round(Qe(n.kg[0],n.kg[1],a*.7+i()*.3)),h=Math.round(Math.min(n.top[1]*1.03,Qe(n.top[0],n.top[1],Math.pow(a,.9))*(r===0?1:o()))),d=Math.round(Qe(n.cc[0],n.cc[1],a)/5)*5,f=Z_(Qe(n.price[0],n.price[1],Math.pow(a,1.55))*(r===0?1:o()));e===0&&(f=0);let m=fd[(s*5+r*7)%fd.length],g=n.series[r%n.series.length],x=n.id==="electric",p=x?`${m} ${g} ${Math.round(c*.7355)}`:`${m} ${g} ${d}`,u=en[Math.floor(i()*en.length)],v=en[Math.floor(i()*en.length)];v[1]===u[1]&&(v=en[(en.indexOf(u)+7)%en.length]);let _=x?0:n.id==="scooter"||n.id==="supermoto"||n.id==="motocross"?1:n.id==="cruiser"||n.id==="chopper"||n.id==="cafe"||n.id==="scrambler"||d<500?2:n.id==="touring"&&i()<.5?6:4,y=n.id==="cruiser"||n.id==="chopper"?5800+i()*800:n.id==="scooter"?8e3+i()*1500:n.id==="supersport"||n.id==="hyper"?13500+i()*1500:9500+i()*2500;t.push({id:e,classId:n.id,className:n.name,brand:m,name:p,cc:d,ps:c,kg:l,top:h,price:f,color:u[1],colorName:u[0],accent:v[1],lean:n.lean+(i()-.5)*4+a*2,grip:n.grip+a*.05,brake:n.brake+a*.4,offroad:n.offroad,wheelbase:n.wheelbase+(i()-.5)*.06,cylinders:_,redline:Math.round(y/100)*100,type:"moto",electric:x,sound:x?"electric":"engine",gears:n.id==="scooter"||x?1:n.id==="motocross"?5:6,wire:["motocross","supermoto","enduro","scrambler","cafe","chopper"].includes(n.id)?i()<.85:i()<.08,variant:Math.floor(i()*3)}),e++}}),t}var Ql=J_();var eh=[{id:"moto",name:"Motorr\xE4der",icon:"\u{1F3CD}\uFE0F"},{id:"car",name:"Autos",icon:"\u{1F697}"},{id:"escooter",name:"E-Scooter",icon:"\u{1F6F4}"},{id:"bicycle",name:"Fahrr\xE4der",icon:"\u{1F6B2}"}],pd=[{type:"escooter",id:"kick",name:"E-Scooter",count:8,ps:[.45,2.2],kg:[12,30],top:[20,45],price:[100,2400],lean:38,grip:.9,brake:6,offroad:.15,wheelbase:.9,brands:["Flitz","Zoomo","Voltra","Kurvo"],series:["City","Go","Air","Max"]},{type:"escooter",id:"kickpro",name:"Power-E-Scooter",count:7,ps:[3,9],kg:[32,62],top:[55,100],price:[3e3,16e3],lean:42,grip:.95,brake:7.5,offroad:.45,wheelbase:1.05,brands:["Voltra","Thundr","Kurvo"],series:["Dual","Beast","Rocket"]},{type:"bicycle",id:"city",name:"Fahrrad",count:5,ps:[.32,.4],kg:[13,18],top:[30,37],price:[50,600],lean:40,grip:.9,brake:5.5,offroad:.3,wheelbase:1.08,brands:["Pedalo","Rheinrad"],series:["Comfort","Tour","Urban"],style:"city"},{type:"bicycle",id:"mtb",name:"Mountainbike",count:8,ps:[.36,.46],kg:[10,15],top:[36,46],price:[300,4500],lean:46,grip:.95,brake:7,offroad:.95,wheelbase:1.16,brands:["Trailwerk","Gipfelst\xFCrmer","Kestrel"],series:["Trail","Enduro","Downhill","XC"],style:"mtb"},{type:"bicycle",id:"road",name:"Rennrad",count:5,ps:[.42,.52],kg:[6.8,9],top:[50,62],price:[800,9e3],lean:48,grip:1,brake:6.5,offroad:.05,wheelbase:1,brands:["Velox","Aerofix"],series:["Aero","Climb","Sprint"],style:"road"},{type:"bicycle",id:"ebike",name:"E-Mountainbike",count:6,ps:[.8,1.5],kg:[20,25],top:[45,58],price:[2200,13e3],lean:45,grip:.95,brake:7.5,offroad:.95,wheelbase:1.2,brands:["Trailwerk","Voltra"],series:["E-Trail","Boost","Power"],style:"mtb",electric:!0},{type:"bicycle",id:"bmx",name:"BMX",count:4,ps:[.3,.36],kg:[9,11],top:[30,35],price:[150,1300],lean:44,grip:.95,brake:6,offroad:.5,wheelbase:.95,brands:["Kurvo","Flitz"],series:["Street","Park","Dirt"],style:"bmx"},{type:"car",id:"compact",name:"Kleinwagen",count:5,ps:[60,135],kg:[950,1200],top:[155,210],price:[2e3,16e3],grip:.95,brake:8.5,offroad:.2,wheelbase:2.45,series:["Mini","Polo","City","Spark"],cyl:[3,4]},{type:"car",id:"sedan",name:"Limousine",count:5,ps:[120,420],kg:[1400,1900],top:[200,280],price:[8e3,65e3],grip:1,brake:9.2,offroad:.15,wheelbase:2.85,series:["Avant","Executive","Sedan","Prestige"],cyl:[4,8]},{type:"car",id:"suv",name:"SUV",count:5,ps:[150,620],kg:[1800,2500],top:[190,290],price:[12e3,95e3],grip:.95,brake:9,offroad:.7,wheelbase:2.9,series:["Terra","Summit","Ranger","Atlas"],cyl:[4,8]},{type:"car",id:"pickup",name:"Pickup",count:5,ps:[200,460],kg:[2e3,2700],top:[170,220],price:[1e4,58e3],grip:.9,brake:8.5,offroad:.8,wheelbase:3.2,series:["Hauler","Workhorse","Raptor","Canyon"],cyl:[6,8]},{type:"car",id:"muscle",name:"Muscle Car",count:5,ps:[300,820],kg:[1600,1950],top:[230,320],price:[2e4,115e3],grip:1,brake:9.2,offroad:.05,wheelbase:2.8,series:["Charger","Stallion","Thunder","Hellcat"],cyl:[8,8]},{type:"car",id:"sports",name:"Sportwagen",count:5,ps:[250,640],kg:[1300,1600],top:[250,325],price:[3e4,17e4],grip:1.18,brake:10.5,offroad:.03,wheelbase:2.5,series:["GT","Spyder","Coup\xE9","RS"],cyl:[6,8]},{type:"car",id:"super",name:"Supersportwagen",count:5,ps:[620,1600],kg:[1250,1700],top:[320,440],price:[16e4,95e4],grip:1.35,brake:11.5,offroad:.02,wheelbase:2.7,series:["Veloce","Hyperion","Apex","Chiron"],cyl:[8,16]},{type:"car",id:"rally",name:"Rallye",count:5,ps:[250,390],kg:[1200,1350],top:[200,240],price:[25e3,125e3],grip:1.05,brake:9.5,offroad:.92,wheelbase:2.5,series:["WRC","Gravel","Stage","Dakar"],cyl:[4,4]},{type:"car",id:"classic",name:"Oldtimer",count:5,ps:[40,300],kg:[700,1400],top:[120,250],price:[5e3,85e3],grip:.85,brake:7.5,offroad:.15,wheelbase:2.4,series:["K\xE4fer","Classic","Heritage","Vintage"],cyl:[4,12]},{type:"car",id:"ev",name:"Elektroauto",count:5,ps:[130,1100],kg:[1500,2300],top:[160,320],price:[1e4,26e4],grip:1.05,brake:9.5,offroad:.1,wheelbase:2.9,series:["e-Go","Volt","Plaid","Ion"],cyl:[0,0],electric:!0},{type:"car",id:"formula",name:"Formelwagen",count:5,ps:[600,1e3],kg:[740,800],top:[330,370],price:[3e5,12e5],grip:1.7,brake:13,offroad:0,wheelbase:3.4,series:["F1","Formula","Open Wheel"],cyl:[6,6]}],K_=["Aurion","Montero","Velox","Kestrel","Nordvik","Strada","Brannigan","Sakura","Falcor","Tenzo"];function j_(i){return Math.round(i/50)*50}function Q_(i){let t=Te(7771),e=[],n=i;for(let s of pd)for(let r=0;r<s.count;r++){let a=s.count===1?1:r/(s.count-1),o=()=>.95+t()*.1,c=Math.round(Qe(s.ps[0],s.ps[1],a)*o()*100)/100,l=Math.round(Qe(s.kg[0],s.kg[1],a*.6+t()*.4)),h=Math.round(Qe(s.top[0],s.top[1],a)*(r===0?1:o())),d=j_(Qe(s.price[0],s.price[1],Math.pow(a,1.5))*(r===0?1:o())),f=s.brands||K_,m=f[(r*3+s.id.length)%f.length],g=s.series[r%s.series.length],x=s.type==="car"?[""," S"," GT"," R"," X"][r]:" "+(100+r*100+Math.round(a*50)),p=en[Math.floor(t()*en.length)],u=en[Math.floor(t()*en.length)];u[1]===p[1]&&(u=en[(en.indexOf(p)+7)%en.length]);let v=!!s.electric||s.type==="escooter",_=s.cyl?s.cyl[0]===s.cyl[1]?s.cyl[0]:[s.cyl[0],s.cyl[1]][a>.5?1:0]:0,y=s.type==="car";e.push({id:n,type:s.type,classId:s.id,className:s.name,brand:m,name:`${m} ${g}${x}`,cc:0,ps:c,kg:l,top:h,price:n===i?100:d,color:p[1],colorName:p[0],accent:u[1],lean:(s.lean||0)+a*2,grip:s.grip+a*.06,brake:s.brake+a*.5,offroad:s.offroad,wheelbase:s.wheelbase+(t()-.5)*.08,cylinders:_,electric:v,sound:s.type==="bicycle"&&!s.electric?"pedal":v?"electric":"engine",redline:y?s.id==="formula"?15e3:s.id==="super"||s.id==="sports"?8e3:s.id==="muscle"||s.id==="pickup"?6200:6800:9e3,gears:v||!y?1:s.id==="formula"?8:s.id==="classic"?4:6,style:s.style||null,variant:Math.floor(t()*3)}),n++}return e}var be=[...Ql,...Q_(Ql.length)],md=[...jl.map(i=>({id:i.id,name:i.name,type:"moto"})),...pd.map(i=>({id:i.id,name:i.name,type:i.type}))],th=9.81;function lo(i){let t=i.type==="car"?75:i.type==="moto"?80:75,e=i.kg+t,n=i.ps*735.5*.9,s=i.top/3.6,r=i.type==="bicycle"?.006:i.type==="car"?.012:.015,a=Math.max(.05,(n-r*e*th*s)/(.5*1.2*s**3)),o=i.type==="car"?.62:.78;return{m:e,P:n,vmax:s,crr:r,cda:a,tractionShare:o}}function nh(i){let t=lo(i);if(t.vmax<27.8)return null;let e=0,n=0,s=.02;for(;e<27.78&&n<60;){let r=Math.min(t.P/Math.max(e,2.5),i.grip*th*t.m*t.tractionShare)-.6*t.cda*e*e-t.crr*t.m*th;e+=r/t.m*s,n+=s}return n+(i.type==="car"&&i.gears>1?.4:.15)}function gd(i){let t=nh(i),e=t===null?Math.min(30,i.ps/(i.kg+75)*4e3):Math.max(5,Math.min(100,(15-t)/12.8*100)),n=Math.min(100,i.top/440*100),s=i.type==="car"?Math.min(100,(i.grip-.8)/.95*85+(1-(i.kg-700)/2e3)*15):Math.min(100,(i.lean-28)/34*70+(1-Math.min(1,(i.kg-10)/400))*30),r=Math.min(100,Math.max(5,(i.brake-5)/8*100));return{accel:e,speed:n,handling:s,brakes:r,offroad:i.offroad*100}}function ih(i){return i.type==="bicycle"&&!i.electric?[Math.round(i.ps*735.5)+" W","Beinkraft"]:i.ps<10&&i.type!=="moto"?[Math.round(i.ps*735.5)+" W","Motor"]:[Math.round(i.ps),"PS"]}function sh(i){return i.type==="bicycle"?i.electric?"E-Motor":"Muskelkraft":i.electric?"Elektro":i.cc?i.cc+" ccm":i.cylinders+" Zylinder"}var ho=i=>eh.find(t=>t.id===i.type)?.icon||"";var Ki=[{id:"alpenring",name:"Alpenring",theme:"alpine",R:270,a2:70,a3:40,jit:60,seed:42,n:20,desc:"Gr\xFCne T\xE4ler und Berge"},{id:"stadtkurs",name:"Stadtkurs",theme:"city",R:215,a2:60,a3:35,jit:50,seed:7,n:16,desc:"Zwischen Hochh\xE4usern"},{id:"wueste",name:"W\xFCsten-Rallye",theme:"desert",R:320,a2:90,a3:50,jit:70,seed:99,n:20,desc:"Sand, Kakteen, rote Felsen"},{id:"wald",name:"Waldweg",theme:"forest",R:190,a2:45,a3:35,jit:45,seed:5,n:18,desc:"Kurvig durch dichten Wald"},{id:"schnee",name:"Schneepass",theme:"snow",R:240,a2:60,a3:40,jit:55,seed:12,n:20,desc:"Rutschig! Wenig Grip"},{id:"kart",name:"Kartbahn",theme:"park",R:115,a2:30,a3:20,jit:22,seed:3,n:14,desc:"Kurz und eng"},{id:"canyon",name:"Canyon-Run",theme:"desert",R:200,a2:40,a3:45,a4:25,jit:40,seed:314,n:18,desc:"Schnelle Kurven zwischen Felsen"},{id:"hafen",name:"Hafenstadt",theme:"city",R:160,a2:35,a3:30,a4:18,jit:35,seed:77,n:16,desc:"Enge Stadtkurven"},{id:"gletscher",name:"Gletscher",theme:"snow",R:150,a2:30,a3:35,a4:15,jit:35,seed:808,n:16,desc:"Kurz, glatt und gef\xE4hrlich"},{id:"huegel",name:"H\xFCgelland",theme:"alpine",R:175,a2:50,a3:25,a4:20,jit:40,seed:2024,n:18,desc:"Auf und ab durchs Gr\xFCne"},{id:"seen",name:"Seenrunde",theme:"park",R:135,a2:25,a3:30,a4:12,jit:30,seed:55,n:15,desc:"Gem\xFCtlich im Park"}],Wn=30,xd=["park","alpine","forest","city","desert","snow"],_d=["day","day","sunset","day","day","night"],tv={park:"Park",alpine:"Alpen",forest:"Wald",city:"Stadt",desert:"W\xFCste",snow:"Schnee"};function uo(i){i=Math.max(1,Math.min(Wn,i|0));let t=(i-1)/(Wn-1),e=xd[(i-1)%xd.length],n=Math.round(95+t*170);return{id:"level-"+i,level:i,name:`Level ${i}`,theme:e,time:_d[Math.floor((i-1)/2)%_d.length],R:n,a2:Math.round(n*(.14+.1*Math.sin(i*1.7)**2)),a3:Math.round(n*(.08+.1*t)),a4:Math.round(n*.07*t),jit:Math.round(n*(.12+.12*t)),seed:1e3+i*97,n:12+Math.round(t*10),desc:`${tv[e]} \xB7 ${i<8?"leicht":i<18?"mittel":i<26?"schwer":"extrem"}`}}var vd=i=>typeof i=="string"&&i.startsWith("level-")?uo(+i.slice(6)):Ki.find(t=>t.id===i)||Ki[0],yd={alpine:{ground:"grass",tint:[.8,.85,.75],rock:[.75,.7,.62],peak:[1.6,1.6,1.65],mtn:1,trees:1,pine:.55,village:!0,grip:1},park:{ground:"grass",tint:[.85,.9,.75],rock:[.75,.7,.62],peak:[1.6,1.6,1.65],mtn:.6,trees:.7,pine:.3,village:!1,grip:1,sidewalk:!0},forest:{ground:"grass",tint:[.6,.72,.55],rock:[.62,.6,.52],peak:[1.4,1.4,1.45],mtn:1.1,trees:2.3,pine:.8,village:!1,grip:1,fogMul:1.8,fogDay:11452356},desert:{ground:"sand",tint:[1,1,1],rock:[1,.62,.42],peak:[1.05,.72,.5],mtn:.75,trees:.45,flora:"desert",village:!1,grip:.95,fogDay:15127475},snow:{ground:"snow",tint:[1,1,1],rock:[.72,.72,.78],peak:[1.1,1.1,1.15],mtn:1.3,trees:1.2,pine:.92,snowy:!0,village:!1,grip:.78,fogDay:14542575},city:{ground:"grass",tint:[.68,.78,.62],rock:[.7,.7,.68],peak:[1.4,1.4,1.45],mtn:.5,trees:.3,pine:.1,city:!0,village:!1,grip:1,sidewalk:!0}};var on=(i,t=0)=>typeof i=="number"&&Number.isFinite(i)?i:t,Or=(i,t=16)=>typeof i=="string"?i.replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u2028-\u202e\u2060-\u206f\ufeff]/g,"").slice(0,t):"",Md=new Set(Ki.map(i=>i.id)),fo=class{constructor(){this.room=null,this.server=null,this.serverName=null,this.joinedAt=0,this.status="connecting",this.listeners=new Set,this.lastRaceId=null,this.me={n:"",v:0,st:"lobby"},this.cfg=null,this._cache=new WeakMap,this._init()}async _init(){try{for(let e=0;e<30&&!window.claude?.use;e++)await new Promise(n=>setTimeout(n,100));if(!window.claude?.use)throw new Error("kein claude");let t=await window.claude.use("room");if(!t)throw new Error("kein room");this.room=t,t.onConnection(e=>{this.connected=e,this.status!=="offline"&&(this.status="online"),this._emit()},()=>{this.status="offline",this._emit()}),t.onPeers(()=>this._emit(),()=>{this.status="offline",this._emit()}),this.status="online",this._pushLobby()}catch{this.status="offline"}this._emit()}onChange(t){return this.listeners.add(t),()=>this.listeners.delete(t)}_emit(){for(let t of this.listeners)try{t()}catch(e){console.error(e)}}setMe(t){Object.assign(this.me,t),this._pushLobby(),this._pushServer(t)}_pushLobby(){this.room&&this.room.presence({n:this.me.n,v:this.me.v,st:this.me.st,srv:this.serverName?this.serverName==="public"?"public":"private":null}).catch(()=>{})}_pushServer(t){this.server&&this.server.presence(t).catch(()=>{})}lobbyPeers(){return this.room?this.room.peers().filter(t=>t.kind==="viewer").map(t=>({peer:t.peer,me:t.sameTab,name:Or(t.presence.n)||"Fahrer",v:on(t.presence.v),st:Or(t.presence.st,8),srv:Or(t.presence.srv,8)})):[]}async join(t){if(!this.room)throw new Error("Online ist hier nicht verf\xFCgbar.");await this.leave();let e=t==="public"?"srv-public":"priv-"+t.toLowerCase(),n=await this.room.join(e);this.server=n,this.serverName=t==="public"?"public":t.toUpperCase(),this.joinedAt=Date.now(),this.cfg=null,n.onPeers(()=>this._onServerPeers(),()=>{this.server===n&&(this.server=null,this.serverName=null,this._emit())}),await n.presence({...this.me,j:this.joinedAt,cfg:null}),this._firstPeers=!0,this._pushLobby(),this._emit()}async leave(){if(!this.server)return;let t=this.server;this.server=null,this.serverName=null,this.cfg=null,this.lastRaceId=null,this._lastCfg=null;try{await t.leave()}catch{}this._pushLobby(),this._emit()}serverPeers(){return this.server?this.server.peers().filter(t=>t.kind==="viewer").map(t=>{let e=t.presence||{},n=this._cache.get(e);if(n&&n.peer===t.peer)return n;let s=Math.floor(on(e.v)),r={peer:t.peer,me:t.sameTab,guest:t.guest,name:Or(e.n)||"Fahrer",v:be[s]?s:0,j:on(e.j,1/0),st:Or(e.st,8),trk:Md.has(e.trk)?e.trk:null,x:on(e.x),z:on(e.z),h:on(e.h),l:on(e.l),p:on(e.p),s:on(e.s),st2:on(e.st2),prog:on(e.prog,-1e9),fin:e.fin===null||e.fin===void 0?null:on(e.fin,null),raceId:typeof e.raceId=="string"?e.raceId.slice(0,20):null,cfg:e.cfg&&typeof e.cfg=="object"?e.cfg:null};return this._cache.set(e,r),r}):[]}host(){let t=this.serverPeers();return t.length?t.slice().sort((e,n)=>e.j-n.j||(e.peer<n.peer?-1:1))[0]:null}isHost(){let t=this.host();return!!t&&t.me}serverCfg(){let t=this.host();t?.cfg&&(this._lastCfg=t.cfg);let e=t?.cfg||this._lastCfg||{};return{track:Md.has(e.track)?e.track:"kart",time:["day","sunset","night"].includes(e.time)?e.time:"day",laps:Math.max(1,Math.min(10,Math.floor(on(e.laps,3)))),raceId:typeof e.raceId=="string"?e.raceId.slice(0,20):null,startAt:on(e.startAt)}}setCfg(t){if(!this.isHost())return;let n={...this.serverCfg(),...t};this.me.cfg=n,this._pushServer({cfg:n}),this._emit()}startRace(){this.isHost()&&(this.setCfg({raceId:Date.now().toString(36)+Math.floor(Math.random()*1e4).toString(36),startAt:Date.now()}),this._ignoreUntil=0,this._onServerPeers())}_onServerPeers(){let t=this.serverCfg();if(this._firstPeers&&(this._firstPeers=!1,this.lastRaceId=t.raceId,this._ignoreUntil=Date.now()+1500),Date.now()<(this._ignoreUntil||0)&&(this.lastRaceId=t.raceId),t.raceId&&t.raceId!==this.lastRaceId){this.lastRaceId=t.raceId;let e=this.serverPeers().sort((s,r)=>s.j-r.j||(s.peer<r.peer?-1:1)),n=Math.max(0,e.findIndex(s=>s.me));this.onRaceStart?.({...t,slot:n,total:e.length})}this._emit()}sendRide(t){if(!this.server)return;let e=performance.now();e-(this._lastSend||0)<66||(this._lastSend=e,this.server.presence(t).catch(()=>{}))}remotes(){return this.serverPeers().filter(t=>!t.me)}};function bd(){let i="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",t="";for(let e=0;e<5;e++)t+=i[Math.floor(Math.random()*i.length)];return t}var qs=class extends Pn{constructor(){super();let t=new de;t.deleteAttribute("uv");let e=new Yt({side:Ge}),n=new Yt,s=new Pi(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new it(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new it(t,n);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);let o=new it(t,n);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);let c=new it(t,n);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);let l=new it(t,n);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);let h=new it(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let d=new it(t,n);d.position.set(-2.193,-.369,-5.547),d.rotation.set(0,.516,0),d.scale.set(3.875,3.487,2.986),this.add(d);let f=new it(t,Xs(50));f.position.set(-16.116,14.37,8.208),f.scale.set(.1,2.428,2.739),this.add(f);let m=new it(t,Xs(50));m.position.set(-16.109,18.021,-8.207),m.scale.set(.1,2.425,2.751),this.add(m);let g=new it(t,Xs(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let x=new it(t,Xs(43));x.position.set(-.462,8.89,14.52),x.scale.set(4.38,5.441,.088),this.add(x);let p=new it(t,Xs(20));p.position.set(3.235,11.486,-12.541),p.scale.set(2.5,2,.1),this.add(p);let u=new it(t,Xs(100));u.position.set(0,20,0),u.scale.set(1,.1,1),this.add(u)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Xs(i){let t=new Hn;return t.color.setScalar(i),t}var b=(i,t,e)=>new U(i,t,e),rh=b(0,1,0),Sd=Math.PI/180,ke={};function ji(){if(ke.chrome)return ke;let i=t=>{let e=new Ne(t);return e.userData.shared=!0,e};return ke.chrome=i({color:15263980,metalness:1,roughness:.08}),ke.alu=i({color:11119794,metalness:.9,roughness:.32}),ke.darkMetal=i({color:2500652,metalness:.75,roughness:.42}),ke.engine=i({color:3816512,metalness:.7,roughness:.5}),ke.black=i({color:986896,metalness:.2,roughness:.55,clearcoat:.4}),ke.rubber=i({color:1184274,metalness:0,roughness:.92}),ke.leather=i({color:1776153,metalness:0,roughness:.62,sheen:.4,sheenColor:3355443}),ke.brownLeather=i({color:4860438,metalness:0,roughness:.6,sheen:.4,sheenColor:6702131}),ke.disc=i({color:9277590,metalness:1,roughness:.25}),ke.glass=i({color:10466248,metalness:0,roughness:.02,transparent:!0,opacity:.35,clearcoat:1}),ke.tinted=i({color:1712688,metalness:.2,roughness:.05,transparent:!0,opacity:.6,clearcoat:1}),ke.lightLens=i({color:16777215,emissive:16774358,emissiveIntensity:2.2,roughness:.05}),ke.tailLens=i({color:5570560,emissive:16715792,emissiveIntensity:1.6,roughness:.1}),ke.suit=i({color:1842207,metalness:0,roughness:.65,sheen:.5,sheenColor:4473924}),ke.visor=i({color:328965,metalness:.9,roughness:.05,clearcoat:1}),ke.white=i({color:16053492,roughness:.4,clearcoat:.5}),ke.spring=i({color:16757504,metalness:.5,roughness:.35}),ke}function cn(i,t=!1){return new Ne({color:i,metalness:t?.1:.45,roughness:t?.55:.28,clearcoat:t?.1:1,clearcoatRoughness:.05})}function Wt(i,t,e,n,s){return e&&t.position.copy(e),n&&t.rotation.set(n[0],n[1],n[2]),s&&t.scale.set(s[0],s[1],s[2]),t.castShadow=!0,t.receiveShadow=!0,i.add(t),t}function mt(i,t,e,n,s,r=10,a){let o=e.clone().sub(t),c=o.length(),l=new it(new ne(a??n,n,c,r),s);return l.position.copy(t).add(e).multiplyScalar(.5),l.quaternion.setFromUnitVectors(rh,o.normalize()),Wt(i,l)}function Un(i,t,e,n,s){let r=e.clone().sub(t),a=Math.max(.01,r.length()),o=new it(new Xe(n,Math.max(.01,a),6,12),s);return o.position.copy(t).add(e).multiplyScalar(.5),o.quaternion.setFromUnitVectors(rh,r.normalize()),Wt(i,o)}function yt(i,t,e,n,s,r,a){return Wt(i,new it(new de(t,e,n),s),r,a)}function se(i,t,e,n,s,r,a,o=28){let c=new it(new Bs(1,o,Math.round(o*.65)),s);return Wt(i,c,r,a,[t,e,n])}function pn(i,t,e,n,s=.045,r={}){let a;if(r.sharp)a=new Ri(t.map(([l,h])=>new ut(l,h)));else{let l=new Gn(t.map(([h,d])=>new U(h,d,0)),!0,"catmullrom",.5);a=new Ri(l.getPoints(72).map(h=>new ut(h.x,h.y)))}for(let[l,h,d]of r.holes||[]){let f=new qi;f.absarc(l,h,d,0,Math.PI*2,!0),a.holes.push(f)}let o=Math.max(.01,e-s*2),c=new zs(a,{depth:o,bevelEnabled:s>0,bevelThickness:s,bevelSize:s*.6,bevelSegments:r.bevelSegments??6,curveSegments:24});return c.translate(0,0,-o/2),c.rotateY(-Math.PI/2),c.computeVertexNormals(),Wt(i,new it(c,n))}function zr(i,t,e,n,s,r){let a=new zt,o=new it(new an(i-t,t,18,56),n.rubber);o.rotation.y=Math.PI/2,o.scale.set(1,1,1),Wt(a,o);let c=i-t*1.85,l=new it(new an(c,.012,8,48),e?n.alu:s.rim);l.rotation.y=Math.PI/2,Wt(a,l);let h=l.clone();h.scale.set(1,1,1),h.position.x=t*.5,Wt(a,h);let d=l.clone();d.position.x=-t*.5,Wt(a,d);let f=new it(new ne(.045,.045,t*2.4,16),n.alu);if(f.rotation.z=Math.PI/2,Wt(a,f),e)for(let p=0;p<32;p++){let u=p/32*Math.PI*2,v=p%2?1:-1,_=u+.25;mt(a,b(v*t*.9,Math.sin(u)*.04,Math.cos(u)*.04),b(v*.004,Math.sin(_)*c,Math.cos(_)*c),.0035,n.chrome,4)}else for(let p=0;p<5;p++){let u=p/5*Math.PI*2;for(let v of[-.12,.12])mt(a,b(0,Math.sin(u)*.05,Math.cos(u)*.05),b(0,Math.sin(u+v)*c,Math.cos(u+v)*c),.011,s.rim,6,.016)}let m=Math.min(i*.62,.16),g=r?[-1,1]:[1];for(let x of g){let p=new it(new ne(m,m,.006,32,1,!1),n.disc);p.rotation.z=Math.PI/2,p.position.x=x*(t+.02),Wt(a,p)}return a}function ev(i){let t=i.variant,e={Rf:.31,Rr:.32,twf:.06,twr:.085,rake:24,forkLen:.78,seatY:.82,seatLen:.42,bars:"flat",fairing:"none",exhaust:t===1?"under":"side",torso:25,tank:"normal",light:"round",tail:"sport",pegs:"mid",frame:"trellis"};switch(i.classId){case"scooter":return{...e,Rf:.27,Rr:.27,twf:.055,twr:.065,rake:27,forkLen:.6,seatY:.78,seatLen:.55,bars:"scooter",fairing:"scooter",exhaust:"scooter",torso:2,tank:"none",light:"shield",tail:"scooter",pegs:"floor",frame:"none"};case"naked":return{...e,light:t===2?"twin":"round",torso:22,frame:t===0?"trellis":"spar"};case"sport":return{...e,bars:"clip",fairing:"full",torso:40,light:"fairing",pegs:"high",frame:"spar"};case"supersport":return{...e,twr:.095,seatY:.84,bars:"clip",fairing:"full",torso:50,light:"fairing",pegs:"high",frame:"spar",exhaust:t===2?"under":"side"};case"hyper":return{...e,twr:.1,seatY:.83,bars:"clip",fairing:"hyper",torso:54,light:"fairing",pegs:"high",frame:"spar",exhaust:"side"};case"cruiser":return{...e,Rf:.33,Rr:.32,twf:.065,twr:.09,rake:31,forkLen:.86,seatY:.68,seatLen:.4,bars:"high",fairing:t===2?"batwing":"none",exhaust:"shotgun",torso:-2,tank:"tear",tail:"fender",pegs:"forward",frame:"cradle"};case"chopper":return{...e,Rf:.36,Rr:.31,twf:.045,twr:.105,rake:40,forkLen:1.15,seatY:.62,seatLen:.32,bars:"ape",exhaust:"shotgun",torso:-8,tank:"peanut",tail:"fender",pegs:"forward",frame:"cradle"};case"enduro":return{...e,Rf:.37,Rr:.34,twf:.055,twr:.075,rake:27,forkLen:.95,seatY:.9,seatLen:.5,bars:"mx",fairing:t===0?"nose":"adv",exhaust:"high",torso:10,tank:"adv",light:"adv",tail:"mx",frame:"cradle"};case"motocross":return{...e,Rf:.37,Rr:.34,twf:.05,twr:.07,rake:26,forkLen:1,seatY:.96,seatLen:.62,bars:"mx",fairing:"mx",exhaust:"mx",torso:16,tank:"mx",light:"none",tail:"mx",frame:"cradle"};case"touring":return{...e,Rf:.32,Rr:.32,twf:.065,twr:.09,rake:27,forkLen:.8,seatY:.8,seatLen:.55,bars:"flat",fairing:"touring",exhaust:"twin",torso:6,light:"fairing",tail:"touring",frame:"spar"};case"cafe":return{...e,twf:.055,twr:.075,rake:25,seatY:.8,bars:"clip",fairing:t===0?"bikini":"none",exhaust:"twin",torso:36,tank:"long",tail:"cafe",frame:"cradle"};case"supermoto":return{...e,Rf:.31,Rr:.31,twf:.06,twr:.085,rake:26,forkLen:.95,seatY:.92,seatLen:.6,bars:"mx",fairing:"mx",exhaust:"mx",torso:14,tank:"mx",light:"adv",tail:"mx",frame:"cradle"};case"electric":return{...e,light:t===1?"round":"twin",torso:t===2?40:22,bars:t===2?"clip":"flat",fairing:t===2?"full":"none",exhaust:"none",frame:"spar"};case"scrambler":return{...e,Rf:.35,Rr:.33,twf:.06,twr:.078,rake:26,forkLen:.86,seatY:.83,seatLen:.5,bars:"wide",exhaust:"high",torso:8,tank:"normal",tail:"flat",frame:"cradle"}}return e}function Ed(i,t={}){let e=ji(),n=ev(i),s=i.wheelbase,r=i.colorName==="Mattschwarz"||i.colorName==="Olivgr\xFCn",a={main:cn(i.color,r),accent:cn(i.accent),rim:new Ne({color:i.variant===1?i.accent:1710618,metalness:.6,roughness:.3,clearcoat:.6}),frame:i.variant===2?cn(i.accent):n.frame==="trellis"?cn(11866651):e.darkMetal};n.frame==="trellis"&&i.variant!==2&&(a.frame=cn(i.color===13111342?2236962:11866651));let o=new zt;o.name="bike";let c=new zt;o.add(c);let l=n.Rf,h=n.Rr,d=n.rake*Sd,f=n.forkLen,m=b(0,l,s/2),g=b(0,h,-s/2),x=b(0,l+f*Math.cos(d),s/2-f*Math.sin(d)),p=b(0,Math.max(h+.12,.42),-s/2+s*.4),u=b(0,Math.max(.36,h+.08),(p.z+x.z)/2+.04),v=p.z+(n.tank==="none"?.35:.14),_=n.seatY,y=new zt;y.position.copy(x),y.rotation.x=-d,c.add(y);let A=new zt;y.add(A);let C=["motocross","enduro","supersport","hyper"].includes(i.classId)?new Ne({color:13214247,metalness:1,roughness:.18}):e.chrome,R=n.twf+.05;for(let N of[-1,1])mt(A,b(N*R,-f,0),b(N*R,-f*.45,0),.026,e.darkMetal,12),mt(A,b(N*R,-f*.5,0),b(N*R,.08,0),.02,C,12);yt(A,R*2+.07,.035,.08,e.alu,b(0,.06,-.01)),yt(A,R*2+.07,.035,.08,e.alu,b(0,-.12,-.01));for(let N of[-1,1])yt(A,.03,.09,.05,i.classId==="hyper"||i.classId==="supersport"?new Ne({color:13934615,metalness:.6,roughness:.3}):e.darkMetal,b(N*(n.twf+.025),-f+.12,-.1));let I=zr(l,n.twf,i.wire,e,a,!0);I.position.set(0,-f,0),I.rotation.x=0;let S=new zt;if(S.position.set(0,-f,0),S.rotation.x=d,A.add(S),I.position.set(0,0,0),S.add(I),n.fairing==="mx"||i.classId==="enduro")se(A,.07,.02,.32,i.classId==="motocross"?a.main:e.white,b(0,0,.12),[d*.6,0,0]).position.set(0,-.12+.03,.14);else if(n.fairing!=="scooter"){let N=new it(new an(l+.03,n.twf+.012,6,24,Math.PI*.55),n.tail==="fender"||i.variant===0?a.main:e.black);N.rotation.set(0,Math.PI/2,0),N.scale.set(1,1,.9);let Z=new zt;Z.position.set(0,-f,0),Z.rotation.x=d+.35,Z.add(N),N.rotation.set(0,Math.PI/2,Math.PI*.22),Wt(Z,N),A.add(Z)}let M=.12,T=b(.32,0,0),F=n.bars==="ape"||n.bars==="high"?e.chrome:e.darkMetal;switch(n.bars){case"clip":for(let N of[-1,1])mt(A,b(N*R,0,0),b(N*.3,-.02,-.06),.013,F);T=b(.3,-.02,-.06);break;case"ape":for(let N of[-1,1])mt(A,b(N*.06,M,0),b(N*.2,M+.42,-.05),.014,F),mt(A,b(N*.2,M+.42,-.05),b(N*.36,M+.42,-.18),.014,F);T=b(.36,M+.42,-.18);break;case"high":mt(A,b(-.06,M,0),b(.06,M,0),.016,F);for(let N of[-1,1])mt(A,b(N*.06,M,0),b(N*.24,M+.14,-.1),.014,F),mt(A,b(N*.24,M+.14,-.1),b(N*.38,M+.12,-.22),.014,F);T=b(.38,M+.12,-.22);break;case"scooter":yt(A,.5,.08,.12,a.main,b(0,M+.05,-.02)),se(A,.1,.05,.06,e.lightLens,b(0,M+.06,.06)),T=b(.3,M+.05,-.04);for(let N of[-1,1])mt(A,b(N*.24,M+.05,-.04),b(N*.33,M+.05,-.04),.017,e.rubber);break;case"mx":case"wide":mt(A,b(-.42,M+.08,-.05),b(.42,M+.08,-.05),.014,n.bars==="mx"?e.alu:e.darkMetal),yt(A,.16,.025,.03,e.alu,b(0,M+.1,-.05)),T=b(.4,M+.08,-.05);break;default:mt(A,b(-.36,M+.06,-.06),b(.36,M+.06,-.06),.014,F),mt(A,b(-.06,M,0),b(-.1,M+.06,-.06),.016,e.alu),mt(A,b(.06,M,0),b(.1,M+.06,-.06),.016,e.alu),T=b(.36,M+.06,-.06)}if(n.bars!=="scooter"){for(let N of[-1,1])mt(A,b(N*(T.x-.11),T.y,T.z),b(N*(T.x+.01),T.y,T.z),.018,e.rubber),mt(A,b(N*(T.x-.12),T.y+.01,T.z+.03),b(N*(T.x-.02),T.y+0,T.z+.07),.005,e.alu);if(!["motocross"].includes(i.classId)&&n.fairing!=="full"&&n.fairing!=="hyper"&&n.fairing!=="touring")for(let N of[-1,1]){let Z=b(N*(T.x-.12),T.y+.02,T.z+.02),at=b(N*(T.x-.06),T.y+.26,T.z+.05);mt(A,Z,at,.006,e.chrome),se(A,.05,.035,.012,e.black,at.clone().add(b(N*.02,.01,0)))}}if(n.light==="round"||n.light==="adv"){let N=n.light==="adv"?.08:.095,Z=new it(new ne(N,N*.8,.12,24),i.classId==="cruiser"||i.classId==="chopper"?e.chrome:e.black);Z.rotation.x=Math.PI/2-d,Wt(A,Z,b(0,-.06,.16));let at=new it(new rn(N*.92,24),e.lightLens);at.rotation.x=-d,at.position.set(0,-.06+Math.sin(d)*0,.16+.062),A.add(at)}else if(n.light==="twin")for(let N of[-1,1]){se(A,.05,.06,.05,e.black,b(N*.06,-.05,.14));let Z=new it(new rn(.042,18),e.lightLens);Z.position.set(N*.06,-.05,.19),A.add(Z)}let O=new le;O.position.set(0,-.06,.25),A.add(O);let k=a.frame;if(n.frame==="spar")for(let N of[-1,1]){let Z=b(N*.09,x.y-.04,x.z-.02),at=b(N*.13,p.y+.08,p.z+.04);mt(c,Z,at,.04,e.alu,6).scale.set(.6,1,1.6),mt(c,b(N*.12,p.y+.12,p.z+.02),b(N*.12,p.y-.1,p.z),.035,e.alu,8)}else if(n.frame==="trellis")for(let N of[-1,1]){let Z=[b(N*.08,x.y-.03,x.z-.02),b(N*.12,_-.12,v+.05),b(N*.12,p.y+.1,p.z)],at=[b(N*.08,x.y-.17,x.z+.02),b(N*.13,u.y+.08,u.z+.12),b(N*.12,p.y-.08,p.z)];for(let pt=0;pt<2;pt++)mt(c,Z[pt],Z[pt+1],.013,k,6),mt(c,at[pt],at[pt+1],.013,k,6),mt(c,Z[pt],at[pt+1],.01,k,6);mt(c,Z[0],at[0],.012,k,6)}else if(n.frame==="cradle")for(let N of[-1,1])mt(c,b(N*.02,x.y-.02,x.z),b(N*.06,_-.1,p.z+.12),.022,k,8),mt(c,b(N*.03,x.y-.12,x.z+.02),b(N*.09,u.y-.18,u.z+.18),.02,k,8),mt(c,b(N*.09,u.y-.18,u.z+.18),b(N*.09,u.y-.2,p.z),.02,k,8),mt(c,b(N*.09,u.y-.2,p.z),b(N*.08,_-.1,p.z+.1),.02,k,8);mt(c,x.clone().add(b(0,.06*Math.cos(d),-.06*Math.sin(d))),x.clone().add(b(0,-.18*Math.cos(d),.18*Math.sin(d))),.035,n.frame==="spar"?e.alu:k,12);let Y=v-n.seatLen-.12;if(n.frame!=="none")for(let N of[-1,1])mt(c,b(N*.08,p.y+.05,p.z+.02),b(N*.07,_-.06,Y+.1),.012,e.darkMetal,6);if(i.electric){let N=yt(c,.3,.32,.5,e.engine,b(0,u.y+.02,u.z-.02));N.rotation.x=.1,yt(c,.32,.03,.46,a.accent,b(0,u.y+.12,u.z-.02));let Z=new it(new ne(.11,.11,.22,24),e.alu);Z.rotation.z=Math.PI/2,Wt(c,Z,b(0,u.y-.12,p.z+.08))}else if(i.classId!=="scooter"){let N=i.cylinders>=4?.34:i.cylinders===2?.26:.2;yt(c,N,.24,.36,e.engine,b(0,u.y-.04,u.z));for(let Z of[-1,1]){let at=new it(new ne(.1,.1,.04,24),e.alu);at.rotation.z=Math.PI/2,Wt(c,at,b(Z*(N/2+.01),u.y-.06,u.z+(Z>0?.06:-.04)))}if((i.classId==="cruiser"||i.classId==="chopper")&&i.cylinders===2)for(let[Z,at]of[[.5,.08],[-.5,-.08]]){let pt=new zt;pt.position.set(0,u.y+.06,u.z+at),pt.rotation.x=Z,c.add(pt);for(let $=0;$<7;$++){let st=new it(new ne(.075,.075,.012,20),$===6?e.chrome:e.alu);Wt(pt,st,b(0,.04+$*.03,0))}se(pt,.07,.04,.07,e.chrome,b(0,.25,0))}else{let Z=i.cylinders>=4?4:i.cylinders,at=i.classId==="cafe"||i.classId==="scrambler"?e.alu:e.engine,pt=new zt;pt.position.set(0,u.y+.08,u.z+.08),pt.rotation.x=.35,c.add(pt);for(let $=0;$<4;$++)yt(pt,N-.02,.012,.2,at,b(0,.02+$*.028,0));yt(pt,N-.04,.06,.18,e.darkMetal,b(0,.14,0));for(let $=0;$<Z;$++){let st=Z===1?0:-N/2+.04+$*(N-.08)/(Z-1);mt(c,b(st,u.y+.1,u.z+.2),b(st*.7,u.y-.12,u.z+.26),.016,i.classId==="cafe"?e.chrome:e.alu,8)}}["sport","supersport","hyper","naked","touring","enduro","motocross"].includes(i.classId)&&yt(c,N+.08,.26,.04,e.darkMetal,b(0,u.y+.18,u.z+.24),[-.25,0,0])}for(let N of[-1,1]){let Z=N*(n.twr+.04);mt(c,b(Z,p.y,p.z),b(Z,h,g.z),.024,i.classId==="hyper"||i.classId==="supersport"?e.alu:e.darkMetal,8).scale.set(.8,1,1.5)}if(["cruiser","cafe","scrambler","chopper"].includes(i.classId))for(let N of[-1,1])mt(c,b(N*(n.twr+.05),h+.02,g.z+.08),b(N*.1,_-.08,g.z+.2),.022,e.chrome,8);else mt(c,b(0,p.y+.02,p.z-.08),b(0,_-.1,p.z+.05),.032,e.spring,10);let W=zr(h,n.twr,i.wire,e,a,!1);W.position.copy(g),c.add(W),yt(c,.012,.05,Math.abs(g.z-u.z),e.darkMetal,b(-(n.twr+.07),(h+u.y-.05)/2,(g.z+u.z)/2));let G=_+.1,D=(x.z+v)/2-.02,j=(x.z-v)/2+.04;switch(n.tank){case"normal":se(c,.17,.12,j,a.main,b(0,G-.08,D));break;case"long":se(c,.15,.11,j*1.08,a.main,b(0,G-.07,D)),yt(c,.02,.012,j*1.6,a.accent,b(0,G+.04,D));break;case"tear":se(c,.16,.11,j,a.main,b(0,G-.12,D+.02));break;case"peanut":se(c,.11,.1,j*.9,a.main,b(0,x.y-.12,x.z-j*.9),[-.12,0,0]);break;case"adv":se(c,.2,.13,j,a.main,b(0,G-.06,D)),yt(c,.42,.14,.24,a.accent,b(0,G-.16,D+.06));break;case"mx":yt(c,.2,.14,j*1.6,a.main,b(0,_-.04,D+.02),[-.18,0,0]);for(let N of[-1,1])yt(c,.02,.2,.36,a.accent,b(N*.13,_-.1,D+.06),[.3,0,0]);break}if(n.tank!=="none"&&n.tank!=="mx"&&n.tank!=="peanut"){let N=new it(new ne(.03,.03,.012,16),e.alu);Wt(c,N,b(0,G+.04,D+.04))}let ht=i.classId==="cafe"||i.classId==="scrambler"||i.classId==="chopper"?e.brownLeather:e.leather,gt=v-n.seatLen/2;if(n.tank==="mx")yt(c,.2,.08,n.seatLen,ht,b(0,_,gt+.05));else if(i.classId==="cruiser"||i.classId==="chopper")se(c,.16,.05,n.seatLen/2,ht,b(0,_,gt+.04)),se(c,.12,.08,.06,ht,b(0,_+.05,gt-n.seatLen/2+.08));else{let N=new it(new Xe(.08,n.seatLen-.1,6,16),ht);N.rotation.x=Math.PI/2-.08,Wt(c,N,b(0,_-.02,gt),null,[1.55,1,.5]),N.rotation.set(Math.PI/2-.08,0,0)}["naked","scrambler","enduro","cafe","sport","supersport","hyper"].includes(i.classId)&&pn(c,[[v+.04,_-.05],[v-n.seatLen*.75,_-.02],[v-n.seatLen*.6,_-.15],[v+.02,_-.22]],.27,i.variant===1?a.accent:a.main,.03);let Ut=i.variant===1?a.accent:a.main,$t=N=>yt(c,.12,.03,.03,e.tailLens,N);switch(n.tail){case"sport":{let N=v-n.seatLen-.2;pn(c,[[v-.08,_-.04],[N+.12,_+.09],[N-.02,_+.13],[N+.02,_+.04],[v-.18,_-.17]],.22,Ut,.03),$t(b(0,_+.08,v-n.seatLen-.235)),yt(c,.17,.12,.005,e.white,b(0,h+.28,g.z-.05),[.5,0,0]),mt(c,b(0,_-.08,v-n.seatLen-.1),b(0,h+.33,g.z-.03),.01,e.black);break}case"fender":{let N=new it(new an(h+.03,n.twr+.02,8,24,Math.PI*.6),a.main);N.rotation.set(0,Math.PI/2,0);let Z=new zt;Z.position.copy(g),Z.rotation.x=.4,Z.add(N),c.add(Z),N.castShadow=!0,$t(b(0,h+h*.75,g.z-h*.75));break}case"cafe":{se(c,.13,.08,.16,Ut,b(0,_+.03,v-n.seatLen-.02)),$t(b(0,_+0,v-n.seatLen-.17));break}case"flat":yt(c,.16,.03,.3,e.black,b(0,_-.06,v-n.seatLen-.1)),$t(b(0,_-.08,v-n.seatLen-.26));break;case"mx":yt(c,.22,.03,.42,Ut,b(0,_-.02,v-n.seatLen+0),[-.25,0,0]);for(let N of[-1,1])yt(c,.015,.16,.3,e.white,b(N*.12,_-.12,v-n.seatLen+.15));i.classId==="enduro"&&$t(b(0,_+0,v-n.seatLen-.2));break;case"touring":yt(c,.2,.1,.4,Ut,b(0,_-.02,v-n.seatLen-.05));for(let N of[-1,1]){let Z=yt(c,.2,.34,.5,a.main,b(N*.27,h+.27,g.z+.12));yt(c,.005,.04,.4,e.chrome,b(N*.375,h+.33,g.z+.12)),Z.geometry=new de(.2,.34,.5)}yt(c,.42,.3,.38,a.main,b(0,_+.16,v-n.seatLen-.18)),yt(c,.36,.04,.03,e.tailLens,b(0,_+.14,v-n.seatLen-.38));break;case"scooter":break}switch(n.fairing){case"full":case"hyper":{let N=x.z,Z=x.y;pn(c,[[N+.42,Z-.15],[N+.3,Z-.01],[N+.1,Z+.07],[N-.1,Z+0],[N-.2,u.y+.2],[p.z+.12,u.y+.04],[p.z+.15,u.y-.2],[u.z+.05,u.y-.3],[u.z+.2,u.y-.14],[N+.22,Z-.3]],.4,a.main),pn(c,[[u.z+.18,u.y-.13],[u.z+.02,u.y-.29],[p.z+.16,u.y-.21],[p.z+.15,u.y-.12],[u.z+.05,u.y-.1]],.42,a.accent,.025);for(let pt of[-1,1]){let $=yt(c,.09,.035,.012,e.lightLens,b(pt*.085,Z-.12,N+.43),[.45,pt*-.45,0]);$.castShadow=!1}yt(c,.08,.06,.02,e.black,b(0,Z-.2,N+.425),[.4,0,0]);let at=pn(c,[[N+.3,Z+0],[N+.12,Z+.17],[N-.04,Z+.17],[N+.06,Z+.06]],.28,e.tinted,.02);if(at.castShadow=!1,n.fairing==="hyper")for(let pt of[-1,1])yt(c,.12,.012,.12,e.black,b(pt*.26,Z-.16,N+.2),[0,0,pt*-.25]);break}case"touring":{let N=x.z,Z=x.y;pn(c,[[N+.42,Z-.18],[N+.32,Z+.08],[N+.05,Z+.14],[N-.15,Z+0],[N-.25,u.y+.15],[p.z+.1,u.y-0],[p.z+.14,u.y-.14],[u.z+.16,u.y-.1],[N+.22,Z-.34]],.48,a.main);let at=pn(c,[[N+.3,Z+.08],[N+.1,Z+.36],[N+0,Z+.35],[N+.1,Z+.1]],.4,e.glass,.02);at.castShadow=!1;for(let pt of[-1,1])yt(c,.12,.04,.012,e.lightLens,b(pt*.12,Z-.1,N+.42),[.3,pt*-.3,0]);break}case"batwing":{let N=se(A,.38,.2,.14,a.main,b(0,0,.08)),Z=se(A,.3,.16,.04,e.glass,b(0,.2,.04),[-.2,0,0]);Z.castShadow=!1,N.castShadow=!0;let at=new it(new rn(.08,20),e.lightLens);at.position.set(0,-.02,.22),A.add(at);break}case"bikini":case"nose":{se(A,.17,.15,.13,a.main,b(0,-.03,.12));let N=se(A,.13,.12,.03,e.tinted,b(0,.1,.1),[-.4,0,0]);if(N.castShadow=!1,n.light!=="round"&&n.light!=="adv"){let Z=new it(new rn(.07,20),e.lightLens);Z.position.set(0,-.04,.25),A.add(Z)}break}case"adv":{se(c,.2,.16,.22,a.main,b(0,x.y-.06,x.z+.12),[.3,0,0]);let N=se(c,.16,.2,.05,e.glass,b(0,x.y+.18,x.z+.06),[-.35,0,0]);N.castShadow=!1;for(let Z of[-1,1])yt(c,.07,.05,.01,e.lightLens,b(Z*.06,x.y-.1,x.z+.33),[.3,0,0]);for(let Z of[-1,1])mt(c,b(Z*.2,u.y+.15,u.z+.15),b(Z*.22,u.y-.1,u.z+.12),.012,e.black);break}case"mx":{yt(A,.24,.22,.02,e.white,b(0,-.08,.1),[-.1,0,0]);let N=nv(i.id%99+1,i.color);N.position.set(0,-.08,.112),N.rotation.x=-.1,A.add(N);break}case"scooter":{se(c,.24,.42,.1,a.main,b(0,.58,s/2-.25),[-.35,0,0]),yt(c,.32,.06,.5,e.black,b(0,.3,.02)),se(c,.26,.26,.5,a.main,b(0,.52,-s/2+.22)),yt(c,.26,.04,.12,e.tailLens,b(0,.62,-s/2-.25)),yt(c,.12,.16,.5,e.engine,b(-.1,h,-s/2+.18)),se(A,.09,.05,.22,a.main,b(0,-f+l+.06,.05),[d,0,0]);break}}let K=i.classId==="cruiser"||i.classId==="chopper"||i.classId==="cafe"||i.classId==="touring"?e.chrome:i.variant===0?new Ne({color:5922666,metalness:1,roughness:.2,iridescence:.6}):e.alu,Q=(N,Z,at)=>{mt(c,N,Z,at,K,18);let pt=new it(new rn(at*.7,16),e.black);pt.position.copy(Z),pt.lookAt(Z.clone().add(Z.clone().sub(N))),c.add(pt)},xt=n.twr+.1;switch(n.exhaust){case"side":mt(c,b(.08,u.y-.16,u.z+.2),b(.12,u.y-.18,p.z),.022,K,8),mt(c,b(.12,u.y-.18,p.z),b(xt,h+.1,p.z-.12),.024,K,8),Q(b(xt,h+.1,p.z-.12),b(xt+.01,h+.24,g.z+.18),.055);break;case"under":mt(c,b(0,u.y-.16,u.z+.2),b(0,u.y-.2,u.z),.024,K,8),yt(c,.26,.1,.24,K,b(0,u.y-.24,p.z+.12));break;case"twin":for(let N of[-1,1])mt(c,b(N*.08,u.y-.14,u.z+.22),b(N*.14,u.y-.2,p.z+.05),.022,K,8),Q(b(N*.14,u.y-.2,p.z+.05),b(N*xt,h+.08,g.z+.05),.05);break;case"shotgun":for(let N of[0,.09])mt(c,b(.12,u.y+.1+N,u.z+.05-N),b(.16,u.y-.12+N,u.z-.05),.024,K,10),Q(b(.16,u.y-.12+N,u.z-.05),b(xt+.04,h-.05+N*1.4,g.z-.12),.034);break;case"high":case"mx":mt(c,b(.05,u.y+.1,u.z+.22),b(.1,u.y-.12,u.z+.1),.022,K,8),mt(c,b(.1,u.y-.12,u.z+.1),b(.15,_-.2,p.z),.024,K,8),Q(b(.15,_-.2,p.z),b(.16,_-.06,g.z+.15),.048);break;case"scooter":Q(b(.14,h+.02,-s/2+.28),b(.16,h+.12,-s/2-.12),.05);break}let dt=null;if(t.rider!==!1){let N=new Ne({color:i.accent===15921902?14540253:i.accent,roughness:.55,sheen:.6,sheenColor:8947848,clearcoat:.2}),Z=new Ne({color:i.color,metalness:.3,roughness:.2,clearcoat:1,clearcoatRoughness:.03}),at=new zt;c.add(at);let pt=b(0,_+.1,gt+(n.tank==="none"?.05:.04)+(n.torso>35?.06:0)),$=n.torso*Sd,st=.5,L=b(0,Math.cos($),Math.sin($)),Et=pt.clone().add(L.clone().multiplyScalar(st)),ot=new it(new Xe(.15,st-.12,6,16),N);ot.position.copy(pt).add(L.clone().multiplyScalar(st*.5)),ot.quaternion.setFromUnitVectors(rh,L),Wt(at,ot,null,null,[1.15,1,.75]),ot.scale.set(1.15,1,.75),se(at,.17,.11,.14,e.suit,pt.clone().add(b(0,.02,0)));let bt=Et.clone().add(L.clone().multiplyScalar(.06)),vt=b(0,Math.cos($*.45),Math.sin($*.45)),Ht=bt.clone().add(vt.clone().multiplyScalar(.13)).add(b(0,0,n.torso>30?.06:.02)),wt=new zt;wt.position.copy(Ht),at.add(wt),se(wt,.135,.14,.155,Z,b(0,0,0)),se(wt,.11,.06,.08,e.visor,b(0,0,.09)).scale.set(.115,.06,.085),yt(wt,.02,.02,.2,e.white,b(0,.13,-.02)),dt=wt;let E=T.clone(),V=J=>{let Tt=J.clone();return Tt.applyAxisAngle(b(1,0,0),-d),Tt.add(x)};for(let J of[-1,1]){let Tt=Et.clone().add(b(J*.19,-.04,0)),Mt=V(b(J*(E.x-.05),E.y,E.z)),It=Tt.clone().lerp(Mt,.5).add(b(J*.09,-.07,0));Un(at,Tt,It,.05,N),Un(at,It,Mt,.045,e.suit),se(at,.045,.04,.06,e.black,Mt),se(at,.07,.06,.07,N,Tt)}let tt,rt;for(let J of[-1,1]){let Tt=pt.clone().add(b(J*.11,-.02,0));n.pegs==="forward"?(tt=b(J*.24,.3,u.z+.42),rt=b(J*.24,_+.12,(Tt.z+tt.z)/2+.1)):n.pegs==="high"?(tt=b(J*.17,.36,p.z+.08),rt=b(J*.21,_+.04,Tt.z+.36)):n.pegs==="floor"?(tt=b(J*.12,.36,.2),rt=b(J*.17,_+.16,Tt.z+.38)):(tt=b(J*.17,.33,p.z+.14),rt=b(J*.2,_+.06,Tt.z+.36)),Un(at,Tt,rt,.075,(J>0,e.suit)),Un(at,rt,tt.clone().add(b(0,.06,0)),.06,e.suit),yt(at,.08,.1,.24,e.black,tt.clone().add(b(0,.04,.06))),n.pegs!=="floor"&&mt(c,b(J*.08,tt.y-.02,tt.z),b(J*.21,tt.y-.02,tt.z),.01,e.alu)}}return o.traverse(N=>{N.isMesh&&(N.castShadow=N.castShadow!==!1,N.receiveShadow=!0)}),{group:o,steer:A,frontWheel:I,rearWheel:W,headlightAnchor:O,riderHead:dt,dims:{W:s,Rf:l,Rr:h,seatY:_,H:x},dispose(){Ys(o)}}}function nv(i,t){let e=document.createElement("canvas");e.width=128,e.height=128;let n=e.getContext("2d");n.fillStyle="#fafafa",n.fillRect(0,0,128,128),n.fillStyle="#"+new Bt(t).getHexString(),n.font="bold 84px Arial",n.textAlign="center",n.textBaseline="middle",n.fillText(String(i),64,70);let s=new Ai(e);return s.colorSpace=Ie,new it(new yn(.2,.18),new Yt({map:s,roughness:.5}))}function Ys(i){i.traverse(t=>{if(t.isMesh){t.geometry?.dispose();let e=Array.isArray(t.material)?t.material:[t.material];for(let n of e)!n||n.userData.shared||(n.map?.dispose(),n.dispose())}})}var Id=new U(0,1,0),ah=Math.PI/180;function $s(i,t={}){switch(i.type){case"car":return i.classId==="formula"?av(i,t):rv(i,t);case"escooter":return iv(i,t);case"bicycle":return sv(i,t);default:return Ed(i,t)}}function wd(i,t,e){let n=e.clone().sub(t);i.position.copy(t).add(e).multiplyScalar(.5),i.quaternion.setFromUnitVectors(Id,n.normalize())}function mo(i,t,e,n,s){let r=t.clone().sub(i),a=r.length();a=Math.min(a,e+n-.001);let o=(e*e-n*n+a*a)/(2*a),c=Math.sqrt(Math.max(0,e*e-o*o)),l=r.normalize(),h=s.clone().sub(l.clone().multiplyScalar(s.dot(l))).normalize();return i.clone().add(l.multiplyScalar(o)).add(h.multiplyScalar(c))}function go(i){let t=ji();return{suitMain:new Ne({color:i.accent===15921902?14540253:i.accent,roughness:.6,sheen:.5,sheenColor:8947848}),pants:t.suit,helmet:new Ne({color:i.color,metalness:.2,roughness:.25,clearcoat:1}),skin:new Yt({color:14263171,roughness:.7})}}function xo(i,t,e,n,s=!1){let r=new zt;return r.position.copy(t),i.add(r),se(r,s?.125:.13,s?.11:.135,s?.14:.15,e.helmet,b(0,s?.03:0,0)),s?se(r,.09,.1,.1,e.skin,b(0,-.04,.03)):se(r,.11,.06,.08,n.visor,b(0,0,.09)).scale.set(.11,.06,.085),r}function po(i,t,e,n,s,r,a,o){let c=new Ri,l=-t/2,h=-e/2;c.moveTo(l+s,h),c.lineTo(l+t-s,h),c.quadraticCurveTo(l+t,h,l+t,h+s),c.lineTo(l+t,h+e-s),c.quadraticCurveTo(l+t,h+e,l+t-s,h+e),c.lineTo(l+s,h+e),c.quadraticCurveTo(l,h+e,l,h+e-s),c.lineTo(l,h+s),c.quadraticCurveTo(l,h,l+s,h);let d=Math.min(.012,n*.3),f=new zs(c,{depth:n-d*2,bevelEnabled:!0,bevelThickness:d,bevelSize:d,bevelSegments:3,curveSegments:8});return f.rotateX(-Math.PI/2),f.translate(0,o-n+d,a),Wt(i,new it(f,r))}function Td(i,t,e,n,s,r,a){let o=new ne(t,t,e,24,1,!0,n,s-n);return o.rotateZ(Math.PI/2),Wt(i,new it(o,r),a)}function Ad(i,t,e,n,s,r,a){let o=new zt,c=new it(new an(i-t,t,14,48),e.rubber);c.rotation.y=Math.PI/2,Wt(o,c);let l=new it(new an(i-.002,.004,4,48),e.black);l.rotation.y=Math.PI/2,Wt(o,l);let h=i-t*1.7,d=new it(new ne(h,h,t*1.7,28),n);d.rotation.z=Math.PI/2,Wt(o,d);for(let x of[-1,1]){let p=new it(new ne(h*.82,h*.82,.004,28),e.black);p.rotation.z=Math.PI/2,Wt(o,p,b(x*t*.86,0,0));for(let u=0;u<5;u++){let v=u/5*Math.PI*2,_=yt(o,.006,h*.78,.022,n,b(x*t*.88,Math.sin(v)*h*.42,Math.cos(v)*h*.42));_.rotation.x=-v}}let f=r?Math.min(.06,h*.7):.025,m=new it(new ne(f,f,t*2.1,24),r?e.engine:e.alu);m.rotation.z=Math.PI/2,Wt(o,m);let g=new it(new ne(f*.45,f*.45,t*2.3,16),s);if(g.rotation.z=Math.PI/2,Wt(o,g),a){let x=new it(new ne(i*.55,i*.55,.004,32),e.disc);x.rotation.z=Math.PI/2,Wt(o,x,b(t+.012,0,0));for(let p=0;p<8;p++){let u=p/8*Math.PI*2;yt(o,.006,.008,.008,e.black,b(t+.013,Math.sin(u)*i*.42,Math.cos(u)*i*.42))}}return o}function iv(i,t){let e=ji(),n=i.classId==="kickpro",s={main:cn(i.color),accent:cn(i.accent),body:new Ne({color:n?1908515:2895668,metalness:.55,roughness:.42,clearcoat:.3}),grip:new Yt({color:1315860,roughness:.98}),rim:new Ne({color:n?2763310:10132899,metalness:.8,roughness:.35}),screen:new Yt({color:0,emissive:8381439,emissiveIntensity:1.4,roughness:.2}),led:new Yt({color:0,emissive:i.accent===15921902?6737151:i.accent,emissiveIntensity:2.2})};s.main.side=Rn;let r=i.wheelbase,a=n?.135:.11,o=n?.04:.027,c=new zt,l=new zt;c.add(l);let h=n?.23:.17,d=n?.075:.055,f=n?.23:.155,m=-r/2+a*.55,g=r/2-a-.09,x=g-m,p=(g+m)/2;po(l,f,x,d,.05,s.body,p,h),po(l,f-.03,x-.06,.006,.04,s.grip,p-.01,h+.004);for(let Q of[-1,1])yt(l,.004,.012,x*.8,n?s.led:s.accent,b(Q*(f/2+.001),h-d*.45,p));po(l,f-.04,x-.1,.02,.03,e.black,p,h-d+.005);for(let Q of[-1,1])mt(l,b(Q*(o+.016),h-d*.5,m+.08),b(Q*(o+.016),a,-r/2),n?.016:.011,s.body,8),n&&mt(l,b(Q*(o+.02),h+.02,m+.02),b(Q*(o+.02),a+.06,-r/2+.02),.022,e.spring,10);let u=Ad(a,o,e,s.rim,s.accent,n,!0);u.position.set(0,a,-r/2),l.add(u),Td(l,a+.018,o*2+.03,.75,2.75,s.main,b(0,a,-r/2));let v=new U(0,a+Math.sin(2.7)*(a+.02),-r/2+Math.cos(2.7)*(a+.02));yt(l,o*2+.02,.018,.02,e.tailLens,v),mt(l,b(-f/2+.01,h-d,p-.05),b(-f/2-.01,h-d-.02,p-.22),.007,e.darkMetal,6);let _=(n?17:14)*ah,y=b(0,a,r/2),C=(h+(n?.13:.11)-a)/Math.cos(_),R=y.clone().add(b(0,Math.cos(_)*C,-Math.sin(_)*C)),I=new Gn([b(0,h-d*.5,g-.06),b(0,h-.005,g+.02),b(0,(h+R.y)/2+.01,(g+R.z)/2+.01),R.clone().add(b(0,-.03,-.02))]);Wt(l,new it(new Ur(I,16,n?.04:.03,12),s.body));let S=mt(l,R.clone().add(b(0,-.06*Math.cos(_),.06*Math.sin(_))),R.clone().add(b(0,.06*Math.cos(_),-.06*Math.sin(_))),n?.04:.032,s.body,16),M=new zt;M.position.copy(R),M.rotation.x=-_,l.add(M);let T=new zt;M.add(T);let F=(1.12-R.y)/Math.cos(_),O=-C;for(let Q of[-1,1])mt(T,b(Q*(o+.014),O,0),b(Q*(o+.014),-.05,0),n?.018:.012,n?e.alu:s.body,10),n&&mt(T,b(Q*(o+.014),O+a*.9,0),b(Q*(o+.014),O+a*.9+.12,0),.024,e.spring,10);yt(T,o*2+.05,.03,.05,s.body,b(0,-.05,0)),yt(T,.06,.08,.07,s.body,b(0,.1,0)),yt(T,.014,.1,.022,s.accent,b(.036,.1,.02),[.25,0,0]);let k=n?.026:.019;if(mt(T,b(0,.13,0),b(0,F-.02,0),k,s.main,16),n)for(let Q of[-1,1])mt(T,b(Q*.03,.15,-.01),b(Q*.03,F-.08,-.01),.012,s.main,10);let Y=n?.31:.26,W=new Gn([b(-Y,F+.01,-.01),b(-.06,F,0),b(.06,F,0),b(Y,F+.01,-.01)]);Wt(T,new it(new Ur(W,12,.012,8),e.darkMetal));for(let Q of[-1,1]){let xt=mt(T,b(Q*(Y-.11),F+.008,-.008),b(Q*(Y+.005),F+.011,-.01),.018,e.rubber,12);se(T,.02,.02,.02,e.rubber,b(Q*(Y+.006),F+.011,-.01),null,10),Q<0?mt(T,b(-Y+.14,F+.01,.02),b(-Y+.03,F-.005,.07),.006,e.alu,6):yt(T,.03,.035,.012,e.black,b(Y-.13,F+.005,.03),[-.4,0,0])}po(T,.1,.07,.022,.015,e.black,0,F+.028);let G=new it(new yn(.06,.04),s.screen);G.rotation.x=-Math.PI/2+.25,G.position.set(0,F+.031,.002),T.add(G);let D=new it(new ne(.018,.02,.012,16),e.chrome);Wt(T,D,b(-Y+.17,F+.022,0));let j=n?.42:F-.14,ht=n?[-.035,.035]:[0];for(let Q of ht){let xt=new it(new ne(.03,.026,.035,16),e.black);xt.rotation.x=Math.PI/2,Wt(T,xt,b(Q,j,k+.015));let dt=new it(new rn(.026,16),e.lightLens);dt.position.set(Q,j,k+.034),T.add(dt)}let gt=new le;gt.position.set(0,j,k+.05),T.add(gt);let Ut=new zt;Ut.position.set(0,O,0),Ut.rotation.x=_,T.add(Ut);let $t=Ad(a,o,e,s.rim,s.accent,!n||!0,n);Ut.add($t),Td(Ut,a+.016,o*2+.024,.15,1.9,s.main,b(0,0,0));let K=null;if(t.rider!==!1){let Q=go(i),xt=new zt;l.add(xt);let dt=L=>{let Et=b(L,F+.01,-.01);return Et.applyAxisAngle(b(1,0,0),-_),Et.add(R)},N=b(.035,h+.05,g-.12),Z=b(-.035,h+.05,m+.14),at=b(0,h+.9,(N.z+Z.z)/2-.02);for(let[L,Et]of[[1,N],[-1,Z]]){let ot=at.clone().add(b(L*.1,0,0)),bt=mo(ot,Et,.45,.45,b(0,0,1));Un(xt,ot,bt,.07,Q.pants),Un(xt,bt,Et.clone().add(b(0,.04,0)),.055,Q.pants),yt(xt,.09,.08,.24,e.white,Et.clone().add(b(0,0,.05)))}let pt=12*ah,$=at.clone().add(b(0,Math.cos(pt)*.5,Math.sin(pt)*.5)),st=new it(new Xe(.15,.36,6,14),Q.suitMain);st.position.copy(at).lerp($,.5),st.rotation.x=pt,Wt(xt,st,null,null,[1.1,1,.75]),se(xt,.16,.1,.12,Q.pants,at);for(let L of[-1,1]){let Et=$.clone().add(b(L*.19,-.04,0)),ot=dt(L*(Y-.05)),bt=mo(Et,ot,.3,.3,b(L*.6,-.6,-.4));Un(xt,Et,bt,.045,Q.suitMain),Un(xt,bt,ot,.04,Q.skin)}K=xo(xt,$.clone().add(b(0,.22,.04)),Q,e)}return c.traverse(Q=>{Q.isMesh&&(Q.castShadow=!0,Q.receiveShadow=!0)}),{group:c,steer:T,frontWheel:$t,rearWheel:u,headlightAnchor:gt,riderHead:K,dims:{W:r,Rf:a,Rr:a,seatY:1},dispose(){Ys(c)}}}function sv(i,t){let e=ji(),n=i.style,s={main:cn(i.color),accent:cn(i.accent),rim:e.darkMetal},r=i.wheelbase,a=n==="bmx"?.255:n==="road"?.34:n==="mtb"?.37:.35,o=n==="mtb"?.032:n==="bmx"?.028:n==="road"?.013:.02,c=new zt,l=new zt;c.add(l);let h=b(0,a,-r/2),d=b(0,a,r/2),f=b(0,.3,-r/2+(n==="bmx"?.37:.43)),m=n==="bmx"?.3:.52,g=b(0,f.y+m,f.z-.15),x=(n==="mtb"?24:18)*ah,p=b(0,n==="bmx"?.78:n==="road"?.9:.95,r/2-(n==="mtb"?.36:.26)),u=p.clone().add(b(0,-.14*Math.cos(x),.14*Math.sin(x))),v=n==="mtb"?.024:n==="road"?.017:.019,_=s.main;n==="city"?(mt(l,f,b(0,.55,u.z-.15),v,_),mt(l,b(0,.55,u.z-.15),u,v,_),mt(l,f.clone().add(b(0,.02,.05)),b(0,.62,u.z-.1),v*.8,_)):(mt(l,g.clone().add(b(0,-.05,0)),p,v,_),mt(l,f,u,v*1.25,_)),mt(l,f,g,v,_);for(let D of[-1,1])mt(l,f.clone().add(b(D*.03,0,0)),h.clone().add(b(D*(o+.03),0,0)),v*.6,_),mt(l,g.clone().add(b(D*.02,-.04,0)),h.clone().add(b(D*(o+.03),0,0)),v*.55,_);if(mt(l,u,p.clone().add(b(0,.04,-.02)),v*1.3,e.darkMetal),n==="mtb"&&mt(l,g.clone().lerp(f,.45).add(b(0,0,.02)),f.clone().lerp(u,.35),.022,e.spring),i.electric){yt(l,.09,.09,.42,e.engine,f.clone().lerp(u,.5).add(b(0,.05,0))).quaternion.setFromUnitVectors(b(0,0,1),u.clone().sub(f).normalize());let j=new it(new ne(.08,.08,.12,20),e.engine);j.rotation.z=Math.PI/2,Wt(l,j,f.clone().add(b(0,.02,.02)))}let y=g.clone().add(b(0,n==="bmx"?.05:.17,-.06));mt(l,g,y,.013,e.alu),se(l,.075,.03,.14,e.leather,y.clone().add(b(0,.02,.02)));let A=zr(a,o,!0,e,s,!1);A.position.copy(h),l.add(A);let C=new zt;C.position.copy(f),l.add(C);let R=new it(new ne(.1,.1,.008,28),e.alu);R.rotation.z=Math.PI/2,R.position.x=.07,C.add(R);let I=[];for(let D of[1,-1]){let j=new zt;j.rotation.x=D>0?0:Math.PI,C.add(j),mt(j,b(D*.08,0,0),b(D*.08,-.17,0),.012,e.alu),yt(j,.1,.02,.07,e.black,b(D*.13,-.17,0));let ht=new le;ht.position.set(D*.13,-.17,0),j.add(ht),I.push(ht)}yt(l,.006,.01,Math.abs(h.z-f.z),e.darkMetal,b(.07,(h.y+f.y)/2+.05,(h.z+f.z)/2));let S=new zt;S.position.copy(p),S.rotation.x=-x,l.add(S);let M=new zt;S.add(M);let T=(p.y-a)/Math.cos(x);for(let D of[-1,1])mt(M,b(D*(o+.025),-T,0),b(D*.03,-.12,0),n==="mtb"?.02:.012,n==="mtb"?e.alu:_);if(n==="mtb")for(let D of[-1,1])mt(M,b(D*.035,-.12,0),b(D*.035,-T*.45,0),.025,e.darkMetal);let F=new zt;F.position.set(0,-T,0),F.rotation.x=x,M.add(F);let O=zr(a,o,!0,e,s,!1);F.add(O),mt(M,b(0,-.05,0),b(0,.12,-.02),.014,e.alu);let k;if(n==="road"){mt(M,b(-.21,.12,.05),b(.21,.12,.05),.013,e.white);for(let D of[-1,1])mt(M,b(D*.21,.12,.05),b(D*.21,0,.12),.013,e.white),mt(M,b(D*.21,0,.12),b(D*.21,-.06,.02),.013,e.white);k=b(.21,.12,.08)}else if(n==="city"){for(let D of[-1,1])mt(M,b(0,.16,0),b(D*.3,.2,-.16),.013,e.chrome);k=b(.28,.2,-.15)}else if(n==="bmx"){for(let D of[-1,1])mt(M,b(D*.08,.1,0),b(D*.12,.32,-.03),.012,e.chrome);mt(M,b(-.3,.32,-.03),b(.3,.32,-.03),.012,e.chrome),mt(M,b(-.1,.22,-.02),b(.1,.22,-.02),.01,e.chrome),k=b(.27,.32,-.03)}else mt(M,b(-.38,.14,.02),b(.38,.14,.02),.014,e.darkMetal),k=b(.34,.14,.02);for(let D of[-1,1])mt(M,b(D*(k.x-.06),k.y,k.z),b(D*(k.x+.05),k.y,k.z),.017,e.rubber);let Y=new le;if(Y.position.set(0,.05,.08),M.add(Y),n==="city"||i.electric){let D=new it(new ne(.04,.035,.06,16),e.black);D.rotation.x=Math.PI/2-x,Wt(M,D,b(0,.02,.08));let j=new it(new rn(.035,16),e.lightLens);j.position.set(0,.02,.112),j.rotation.x=-x,M.add(j)}let W=null,G=null;if(t.rider!==!1){let D=go(i),j=new zt;l.add(j);let ht=n==="bmx",gt=y.clone().add(b(0,ht?.38:.08,ht?.12:0)),Ut=at=>{let pt=b(at,k.y,k.z);return pt.applyAxisAngle(b(1,0,0),-x),pt.add(p)},$t=Ut(.3),K=gt.clone().lerp(b(0,$t.y,$t.z),.62).add(b(0,.22,0)),Q=K.clone().sub(gt).normalize(),xt=new it(new Xe(.14,Math.max(.1,K.distanceTo(gt)-.18),6,14),D.suitMain);xt.position.copy(gt).lerp(K,.5),xt.quaternion.setFromUnitVectors(Id,Q),Wt(j,xt,null,null,[1.1,1,.75]),se(j,.15,.1,.12,D.pants,gt);for(let at of[-1,1]){let pt=K.clone().add(b(at*.18,-.03,0)),$=Ut(at*(k.x-.01)),st=mo(pt,$,.3,.32,b(at*.5,-.7,-.3));Un(j,pt,st,.045,D.suitMain),Un(j,st,$,.04,D.skin)}W=xo(j,K.clone().add(Q.clone().multiplyScalar(.1)).add(b(0,.15,.08)),D,e);let dt=[1,-1].map(at=>{let pt=Wt(j,new it(new Xe(.065,.36,6,12),D.pants)),$=Wt(j,new it(new Xe(.05,.38,6,12),D.pants)),st=Wt(j,new it(new de(.08,.07,.22),e.black));return{s:at,th:pt,sh:$,shoe:st}}),N=new U,Z=.6;G=(at,pt,$)=>{$>.05&&pt>.3&&(Z+=pt/a*at*.42),C.rotation.x=Z,C.updateMatrixWorld(!0),j.updateMatrixWorld(!0),dt.forEach((st,L)=>{N.setFromMatrixPosition(I[L].matrixWorld);let Et=j.worldToLocal(N.clone()).add(b(0,.05,0)),ot=gt.clone().add(b(st.s*.1,-.02,0)),bt=mo(ot,Et,.46,.46,b(0,.3,1));wd(st.th,ot,bt),wd(st.sh,bt,Et),st.shoe.position.copy(Et).add(b(0,-.02,.04))})},G(0,0,0)}return c.traverse(D=>{D.isMesh&&(D.castShadow=!0,D.receiveShadow=!0)}),{group:c,steer:M,frontWheel:O,rearWheel:A,headlightAnchor:Y,riderHead:W,animate:G,dims:{W:r,Rf:a,Rr:a,seatY:y.y},dispose(){Ys(c)}}}var Rd={compact:{L:3.9,Wd:1.75,H:1.48,gc:.14,nb:.45,hb:.88,ws:.95,rf:1.6,rr:.55,bk:.12,tb:.98,R:.31,tw:.2},sedan:{L:4.85,Wd:1.85,H:1.45,gc:.14,nb:.5,hb:.9,ws:1.4,rf:2.05,rr:1.35,bk:.75,tb:.98,R:.33,tw:.24},suv:{L:4.8,Wd:1.95,H:1.75,gc:.22,nb:.6,hb:1.08,ws:1.25,rf:1.85,rr:.4,bk:.12,tb:1.15,R:.38,tw:.26},pickup:{L:5.5,Wd:2,H:1.85,gc:.26,nb:.7,hb:1.15,ws:1.55,rf:2.1,rr:3,bk:3.08,tb:1.15,R:.4,tw:.28,bed:!0},muscle:{L:4.9,Wd:1.92,H:1.36,gc:.13,nb:.55,hb:.9,ws:1.85,rf:2.4,rr:1.5,bk:.6,tb:.95,R:.35,tw:.28},sports:{L:4.5,Wd:1.9,H:1.28,gc:.11,nb:.38,hb:.75,ws:1.5,rf:2.1,rr:1.3,bk:.35,tb:.9,R:.34,tw:.27,wing:1},super:{L:4.6,Wd:2,H:1.15,gc:.1,nb:.32,hb:.68,ws:1.25,rf:1.95,rr:1.75,bk:.4,tb:.9,R:.35,tw:.3,wing:2},rally:{L:4.1,Wd:1.85,H:1.45,gc:.2,nb:.5,hb:.92,ws:1,rf:1.65,rr:.55,bk:.12,tb:1.02,R:.33,tw:.22,wing:3},classic:{L:4,Wd:1.62,H:1.5,gc:.18,nb:.55,hb:.86,ws:1.4,rf:1.85,rr:1.05,bk:.5,tb:.9,R:.33,tw:.17,chrome:!0},ev:{L:4.7,Wd:1.9,H:1.45,gc:.15,nb:.48,hb:.88,ws:1.15,rf:1.9,rr:.9,bk:.25,tb:.98,R:.34,tw:.24,ev:!0}};function Pd(i,t,e,n,s){let r=new zt,a=new it(new ne(i,i,t,36),e.rubber);a.rotation.z=Math.PI/2,Wt(r,a);for(let f of[-1,1]){let m=new it(new an(i-.04,.04,8,36),e.rubber);m.rotation.y=Math.PI/2,m.position.x=f*(t/2-.01),Wt(r,m)}let o=new it(new ne(i*.66,i*.66,t+.01,30),n);o.rotation.z=Math.PI/2,Wt(r,o);let c=new zt;c.position.x=s*(t/2+.008),r.add(c);let l=5;for(let f=0;f<l;f++){let m=f/l*Math.PI*2,g=new it(new de(.02,i*.56,.06),n);g.position.set(0,Math.cos(m)*i*.3,Math.sin(m)*i*.3),g.rotation.x=-m,Wt(c,g)}let h=new it(new ne(i*.14,i*.14,.03,16),e.darkMetal);h.rotation.z=Math.PI/2,Wt(c,h);let d=new it(new ne(i*.55,i*.55,.02,28),e.disc);return d.rotation.z=Math.PI/2,d.position.x=-s*.02,Wt(r,d),r}function Cd(i){return i[0][0]<i[i.length-1][0]?i:i.slice().reverse()}function rv(i,t){let e=ji(),n=Rd[i.classId]||Rd.sedan,s=n.L,r=n.Wd,a=Math.min(i.wheelbase,s-2*n.R-.5),o=cn(i.color),c=cn(i.accent),l=e.black,h=new Ne({color:725014,metalness:.6,roughness:.04,clearcoat:1}),d=i.variant===1?e.darkMetal:n.chrome?e.chrome:e.alu,f=new zt,m=new zt;f.add(m);let g=s/2,x=-s/2,p=g-n.ws,u=g-n.rf,v=n.bed?g-n.rr:x+n.rr,_=n.bed?g-n.bk:x+n.bk,y=G=>{let D=n.R+.07,j=[[G+D,n.gc]];for(let ht=0;ht<=10;ht++){let gt=ht/10*Math.PI;j.push([G+Math.cos(gt)*D,n.R+.02+Math.sin(gt)*D])}return j.push([G-D,n.gc]),j},A=G=>n.hb-.05-(n.hb-.05-(n.nb+.1))*Math.pow(G,2.2),R=[[g-.04,n.gc+.05],[g,n.nb-.06],[g-.01,n.nb+.03],[g-.05,n.nb+.09],[g-.2,A(.75)],[g-.45,A(.45)],[p+.25,A(.12)],[p,n.hb],[_,n.tb],[x+.25,n.tb],[x+.08,n.tb-.04],[x,n.tb-.16],[x+.01,n.gc+.1],[x+.08,n.gc]].concat(Cd(y(-a/2)),Cd(y(a/2)),[[g-.15,n.gc]]);pn(m,R,r,o,.06,{sharp:!0,bevelSegments:4}),yt(m,r-.5,n.hb-n.gc-.1,s-.6,e.black,b(0,(n.hb+n.gc)/2,0));let I=r*(i.classId==="super"||i.classId==="sports"?.78:.86),S=[[p+.02,n.hb-.02],[u,n.H-.04],[v,n.H-.04],[_-.02,n.tb-.02]],M=pn(m,S,I,h,.04,{sharp:!0,bevelSegments:3});M.castShadow=!0;let T=pn(m,[[u-.02,n.H-.07],[u-.06,n.H+.005],[v+.06,n.H+.005],[v+.02,n.H-.07]],I-.02,o,.04,{sharp:!0,bevelSegments:3});T.castShadow=!0;for(let G of[-1,1]){let D=G*(I/2-.02);mt(m,b(D,n.hb,p+.02),b(D*.97,n.H-.04,u-.03),.045,o,8),mt(m,b(D,n.tb,_-.04),b(D*.97,n.H-.04,v+.05),n.bed?.05:.09,o,8)}if(n.bed){for(let G of[-1,1])yt(m,.06,.38,_-x-.1,o,b(G*(r/2-.04),n.tb+.19,(_+x)/2));yt(m,r,.38,.06,o,b(0,n.tb+.19,x+.06)),yt(m,r-.12,.02,_-x-.1,e.black,b(0,n.tb+.01,(_+x)/2))}n.ev?yt(m,r*.7,.025,.02,e.lightLens,b(0,n.nb+.16,g-.06)):yt(m,r*.45,.16,.04,i.classId==="classic"?e.chrome:l,b(0,n.nb+.02,g-.005));for(let G of[-1,1]){if(n.chrome){let D=new it(new rn(.085,20),e.lightLens);D.position.set(G*(r/2-.25),n.nb+.12,g+.005),m.add(D)}else yt(m,.32,.07,.03,e.lightLens,b(G*(r/2-.27),n.nb+.11,g-.07),[-.5,0,0]);yt(m,.3,.07,.03,e.tailLens,b(G*(r/2-.26),n.tb-.1,x+.005)),yt(m,.16,.09,.1,o,b(G*(I/2+.1),n.hb+.12,p-.15))}n.ev&&yt(m,r*.8,.03,.02,e.tailLens,b(0,n.tb-.1,x+.01)),yt(m,r+.02,.1,.12,n.chrome?e.chrome:l,b(0,n.gc+.12,g-.06)),yt(m,r+.02,.1,.12,n.chrome?e.chrome:l,b(0,n.gc+.12,x+.06));for(let G of[-1,1])yt(m,.04,.07,a-2*n.R-.15,l,b(G*(r/2+.01),n.gc+.06,0));if(i.variant===0&&["muscle","sports","rally","super"].includes(i.classId))for(let G of[-.12,.12])yt(m,.12,.006,g-p-.2,c,b(G,n.hb+.02-(n.hb-n.nb)*.25,(g+p)/2)),yt(m,.12,.006,u-v,c,b(G,n.H+.051,(u+v)/2));if(n.wing&&(i.variant!==2||n.wing===3)){let G=x+.25;for(let D of[-1,1])yt(m,.04,.22,.1,l,b(D*r*.3,n.tb+.1,G));yt(m,r*.9,.03,.3,n.wing===2?e.darkMetal:c,b(0,n.tb+.22,G-.02),[-.08,0,0])}if(i.classId==="rally")for(let G of[-1,1])yt(m,.24,.2,.01,e.rubber,b(G*(r/2-.2),n.gc+.08,-a/2-n.R-.1));if(i.classId==="suv"||i.classId==="pickup")for(let G of[-1,1])yt(m,.04,.03,(u-v)*.9,e.alu,b(G*I*.38,n.H+.06,(u+v)/2));let F=[],O=[],k=r/2-n.tw/2-.05;for(let G of[!0,!1])for(let D of[-1,1]){let j=new zt;j.position.set(D*k,n.R,G?a/2:-a/2),m.add(j);let ht=Pd(n.R,n.tw,e,d,D);j.add(ht),F.push({mesh:ht,front:G,R:n.R}),G&&O.push(j)}let Y=null;if(t.rider!==!1){let G=go(i),D=(u+v)/2+.05,j=-I*.22;se(m,.2,.24,.13,G.suitMain,b(j,n.hb+.08,D-.08)),Y=xo(m,b(j,Math.min(n.H-.2,n.hb+.42),D-.05),G,e,!["rally","super"].includes(i.classId));let ht=new it(new an(.17,.018,8,24),e.black);ht.position.set(j,n.hb+.12,D+.42),ht.rotation.x=-.4,m.add(ht)}let W=new le;return W.position.set(0,n.nb+.1,g),m.add(W),f.traverse(G=>{G.isMesh&&(G.castShadow=!0,G.receiveShadow=!0)}),{group:f,steer:new le,wheels:F,steerGroups:O,headlightAnchor:W,riderHead:Y,isCar:!0,dims:{W:a,Rf:n.R,Rr:n.R,L:s,width:r,H:n.H},dispose(){Ys(f)}}}function av(i,t){let e=ji(),n=cn(i.color),s=cn(i.accent),r=3.4,a=5.4,o=a/2,c=-a/2,l=new zt,h=new zt;l.add(h),pn(h,[[o,.2],[o-.1,.27],[1,.45],[.2,.62],[-.6,.62],[-1.2,.95],[-1.6,.95],[-2.2,.55],[c+.2,.42],[c+.2,.15],[-.4,.08],[o-.4,.12]],.5,n,.06,{bevelSegments:4});for(let x of[-1,1]){let p=pn(h,[[.3,.12],[.2,.52],[-1.4,.5],[-1.9,.25],[-1.5,.1]],.42,s,.05,{bevelSegments:3});p.position.x=x*.42}yt(h,.36,.05,.6,e.black,b(0,.64,-.2)),mt(h,b(-.2,.68,-.5),b(0,.86,-.05),.02,e.darkMetal),mt(h,b(.2,.68,-.5),b(0,.86,-.05),.02,e.darkMetal),mt(h,b(0,.86,-.05),b(0,.6,.35),.022,e.darkMetal),yt(h,1.9,.03,.4,e.black,b(0,.1,o-.15));for(let x of[-1,1])yt(h,.03,.22,.5,s,b(x*.95,.18,o-.18));yt(h,1.1,.04,.4,s,b(0,1.02,c+.3),[-.15,0,0]),yt(h,1.1,.03,.3,e.black,b(0,.86,c+.25),[-.1,0,0]);for(let x of[-1,1])yt(h,.03,.55,.55,n,b(x*.56,.8,c+.3));for(let x of[-1,1])yt(h,.08,.04,.03,e.tailLens,b(0,.5,c+.03));let d=[],f=[];for(let x of[!0,!1])for(let p of[-1,1]){let u=x?.33:.34,v=x?.3:.38,_=x?r/2:-r/2,y=p*(x?.82:.78),A=new zt;A.position.set(y,u,_),h.add(A);let C=Pd(u,v,e,e.darkMetal,p);A.add(C),d.push({mesh:C,front:x,R:u}),x&&f.push(A);for(let R of[-.05,.08])mt(h,b(p*.22,.3+R,_+.1),b(y-p*v/2,u+R,_),.012,e.darkMetal);mt(h,b(p*.22,.32,_-.15),b(y-p*v/2,u,_),.012,e.darkMetal)}let m=null;if(t.rider!==!1){let x=go(i);m=xo(h,b(0,.78,-.35),x,e)}let g=new le;return g.position.set(0,.3,o),h.add(g),l.traverse(x=>{x.isMesh&&(x.castShadow=!0,x.receiveShadow=!0)}),{group:l,steer:new le,wheels:d,steerGroups:f,headlightAnchor:g,riderHead:m,isCar:!0,dims:{W:r,Rf:.33,Rr:.34,L:a,width:2,H:1},dispose(){Ys(l)}}}function Xn(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]}function qn(i,t,e=!0,n=!0){let s=new Ai(i);return n&&(s.colorSpace=Ie),e&&(s.wrapS=s.wrapT=wr),s.anisotropy=t?t.capabilities.getMaxAnisotropy():8,s.generateMipmaps=!0,s.minFilter=ii,s}function Zs(i,t,e,n,s,r,a=[1,2]){for(let o=0;o<n;o++){i.fillStyle=s[Math.floor(r()*s.length)];let c=a[0]+r()*(a[1]-a[0]);i.fillRect(r()*t,r()*e,c,c)}}function Ld(i){let t=Te(7),e=512,n=1024,[s,r]=Xn(e,n);r.fillStyle="#3b3d40",r.fillRect(0,0,e,n),Zs(r,e,n,6e4,["#2c2e31","#46484b","#505256","#333538","#5c5d60"],t,[1,2.5]);for(let a of[.25,.75]){let o=r.createLinearGradient(e*(a-.12),0,e*(a+.12),0);o.addColorStop(0,"rgba(20,20,22,0)"),o.addColorStop(.5,"rgba(20,20,22,0.22)"),o.addColorStop(1,"rgba(20,20,22,0)"),r.fillStyle=o,r.fillRect(e*(a-.12),0,e*.24,n)}r.strokeStyle="rgba(20,20,20,0.5)";for(let a=0;a<12;a++){r.lineWidth=1+t(),r.beginPath();let o=t()*e,c=t()*n;r.moveTo(o,c);for(let l=0;l<8;l++)o+=(t()-.5)*30,c+=t()*25,r.lineTo(o,c);r.stroke()}r.fillStyle="#e9e9e4",r.fillRect(e*.03,0,e*.018,n),r.fillRect(e*.952,0,e*.018,n);for(let a=0;a<2;a++)r.fillRect(e*.492,a*n/2+n*.04,e*.016,n*.21);return Zs(r,e,n,9e3,["rgba(60,60,60,0.5)","rgba(40,40,40,0.4)"],t,[1,2]),qn(s,i)}function Dd(i){let[t,e]=Xn(64,256);for(let n=0;n<4;n++)e.fillStyle=n%2?"#f3f3f0":"#c8161d",e.fillRect(0,n*64,64,64);return qn(t,i)}function Ud(i){let t=Te(11),e=512,[n,s]=Xn(e,e);s.fillStyle="#4f7a2c",s.fillRect(0,0,e,e);for(let r=0;r<120;r++){let a=t()*e,o=t()*e,c=20+t()*60,l=s.createRadialGradient(a,o,0,a,o,c),h=t()<.5?"rgba(90,130,50,0.35)":"rgba(55,85,30,0.35)";l.addColorStop(0,h),l.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=l;for(let d of[-e,0,e])for(let f of[-e,0,e])s.save(),s.translate(d,f),s.fillRect(a-c,o-c,c*2,c*2),s.restore()}for(let r=0;r<26e3;r++){let a=t()*e,o=t()*e,c=2+t()*5,l=70+t()*40,h=22+t()*28;s.strokeStyle=`hsla(${l},55%,${h}%,0.8)`,s.lineWidth=1,s.beginPath(),s.moveTo(a,o),s.lineTo(a+(t()-.5)*2,o-c),s.stroke()}return qn(n,i)}function Nd(i){let t=Te(5),e=256,[n,s]=Xn(e,e);return s.fillStyle="#7a6244",s.fillRect(0,0,e,e),Zs(s,e,e,14e3,["#6b5538","#8a7150","#5d4930","#9a8260"],t,[1,3]),qn(n,i)}function Fd(i){let t=Te(3),e=1024,[n,s]=Xn(e,e);s.fillStyle="#2a2b2e",s.fillRect(0,0,e,e),Zs(s,e,e,3e4,["#25262a","#303135","#28292c"],t,[1,3]),s.strokeStyle="rgba(0,0,0,0.6)",s.lineWidth=3;for(let r=0;r<=4;r++)s.beginPath(),s.moveTo(r*e/4,0),s.lineTo(r*e/4,e),s.stroke(),s.beginPath(),s.moveTo(0,r*e/4),s.lineTo(e,r*e/4),s.stroke();return qn(n,i)}function kd(i){let[t,e]=Xn(256,256),n=e.createRadialGradient(110,100,10,128,128,128);return n.addColorStop(0,"#fff3a0"),n.addColorStop(.6,"#f2b705"),n.addColorStop(1,"#a86d00"),e.fillStyle=n,e.beginPath(),e.arc(128,128,126,0,Math.PI*2),e.fill(),e.strokeStyle="#a86d00",e.lineWidth=10,e.beginPath(),e.arc(128,128,100,0,Math.PI*2),e.stroke(),e.fillStyle="#9c6200",e.font="bold 120px Arial",e.textAlign="center",e.textBaseline="middle",e.fillText("M",128,136),qn(t,i,!1)}function _o(i,t,e="#111",n="#fff"){let[s,r]=Xn(1024,128);r.fillStyle=e,r.fillRect(0,0,1024,128);for(let a=0;a<16;a++)for(let o=0;o<2;o++)r.fillStyle=(a+o)%2?"#fff":"#000",r.fillRect(a*16,o*64,16,64),r.fillRect(768+a*16,o*64,16,64);return r.fillStyle=n,r.font="bold 80px Arial",r.textAlign="center",r.textBaseline="middle",r.fillText(t,512,68),qn(s,i,!1)}function Od(i){let t=Te(21),e=512,[n,s]=Xn(e,e);s.fillStyle="#d8b884",s.fillRect(0,0,e,e);for(let r=0;r<e;r+=6){s.strokeStyle=`rgba(150,110,60,${.05+t()*.08})`,s.lineWidth=2,s.beginPath();for(let a=0;a<=e;a+=16)s.lineTo(a,r+Math.sin(a*.05+r)*2);s.stroke()}return Zs(s,e,e,3e4,["#cfae78","#e3c896","#b89462","#ecd6a8"],t,[1,2]),qn(n,i)}function zd(i){let t=Te(22),e=512,[n,s]=Xn(e,e);return s.fillStyle="#eef3f8",s.fillRect(0,0,e,e),Zs(s,e,e,2e4,["#e1e9f2","#ffffff","#d6e0ec","#f6f9fc"],t,[1,3]),qn(n,i)}function oh(i,t){let e=Te(t?31:30),[n,s]=Xn(256,256);s.fillStyle=t?"#000":"#8d9198",s.fillRect(0,0,256,256);for(let r=0;r<4;r++)for(let a=0;a<4;a++){let o=r*64,c=a*64;if(t)s.fillStyle=e()<.45?`hsl(${35+e()*15},90%,${50+e()*25}%)`:"#000";else{let l=25+e()*25;s.fillStyle=`rgb(${l},${l+10},${l+22})`}s.fillRect(o+12,c+14,40,38),t||(s.fillStyle="rgba(255,255,255,0.12)",s.fillRect(o+12,c+14,40,6))}return qn(n,i)}var vo=class{constructor(t){this.renderer=t;let e=this.scene=new Pn;e.background=new Bt(723984),e.fog=new Ga(723984,22,48);let n=new Vn(t);this.envRT=n.fromScene(new qs,.04),e.environment=this.envRT.texture,e.environmentIntensity=.55,n.dispose(),this.camera=new De(36,innerWidth/innerHeight,.1,100);let s=Fd(t);s.repeat.set(6,6);let r=new it(new rn(30,64),new Ne({map:s,roughness:.32,metalness:.2,clearcoat:.6,clearcoatRoughness:.2}));r.rotation.x=-Math.PI/2,r.receiveShadow=!0,e.add(r),this.turntable=new zt,e.add(this.turntable);let a=new it(new ne(2.1,2.2,.12,96),new Ne({color:1710879,metalness:.8,roughness:.25,clearcoat:1}));a.position.y=.06,a.receiveShadow=!0,a.castShadow=!0,this.turntable.add(a);let o=new it(new an(2.17,.018,8,128),new Yt({color:0,emissive:16738842,emissiveIntensity:3}));o.rotation.x=Math.PI/2,o.position.y=.1,e.add(o),this.ring=o;let c=new Yt({color:1250329,roughness:.7,metalness:.2}),l=new Yt({color:0,emissive:16777215,emissiveIntensity:1.6});for(let g=0;g<10;g++){let x=g/10*Math.PI*2,p=new it(new de(12.2,9,.3),c);p.position.set(Math.sin(x)*19,4.5,Math.cos(x)*19),p.lookAt(0,4.5,0),e.add(p);let u=new it(new de(.1,8,.05),l);u.position.copy(p.position).multiplyScalar(.985),u.position.y=4.5,u.lookAt(0,4.5,0),u.translateX(6),e.add(u)}e.add(new Ci(12109055,1709072,.5));let h=new Ii(16777215,240,34,.78,.5,1.5);h.position.set(3.5,7.5,4.5),h.castShadow=!0,h.shadow.mapSize.set(2048,2048),h.shadow.bias=-2e-4,h.shadow.normalBias=.02,h.shadow.radius=4,e.add(h,h.target);let d=new Ii(16747068,140,25,.6,.6,1.5);d.position.set(-5,4,-4),e.add(d,d.target);let f=new Ii(3967743,110,25,.6,.6,1.5);f.position.set(5,3,-5),e.add(f,f.target);let m=(new so,null);this.bike=null,this.spin=.25,this.angle=-.7,this.drag=null,this.camT=0,this.zoom=1,this.target=new U(0,.75,0),this._bind(t.domElement)}_bind(t){this._pd=e=>{this.active&&(this.drag={x:e.clientX,a:this.angle},this.spin=0)},this._pm=e=>{this.drag&&(this.angle=this.drag.a+(e.clientX-this.drag.x)*.008)},this._pu=()=>{this.drag&&(this.drag=null,this.spinResume=2.5)},this._wh=e=>{this.active&&(this.zoom=Math.min(1.5,Math.max(.65,this.zoom+e.deltaY*8e-4)))},t.addEventListener("pointerdown",this._pd),addEventListener("pointermove",this._pm),addEventListener("pointerup",this._pu),t.addEventListener("wheel",this._wh,{passive:!0})}setBike(t){this.bike&&(this.turntable.remove(this.bike.group),this.bike.dispose()),this.bike=$s(t,{rider:!1}),this.bike.group.position.y=.12,this.turntable.add(this.bike.group);let e=new fn().setFromObject(this.bike.group).getSize(new U);this.fit=Math.max(.75,Math.max(e.z,e.x,e.y*1.3)/2.3),this.turntable.scale.setScalar(Math.max(1,e.z/3.8)),this.target.y=Math.min(1.1,e.y*.5),this.ring.material.emissive.setHex(t.color===1315860?16738842:t.color),this.pop=0}update(t){if(this.spinResume&&(this.spinResume-=t,this.spinResume<=0&&(this.spinResume=0,this.spin=.25)),this.angle+=this.spin*t,this.turntable.rotation.y=this.angle,this.camT+=t,this.bike){this.pop=Math.min(1,(this.pop??1)+t*3);let a=.9+.1*(1-Math.pow(1-this.pop,3));this.bike.group.scale.setScalar(a)}let e=innerWidth<900,n=Math.min(16,(e?8:6.6)*this.zoom*(this.fit||1)),s=.35+Math.sin(this.camT*.15)*.08;this.camera.position.set(Math.sin(s)*n,1.6*Math.sqrt(this.fit||1)+Math.sin(this.camT*.2)*.08,Math.cos(s)*n);let r=this.target.clone();e&&(r.y=.2),this.camera.lookAt(r)}render(){this.renderer.toneMappingExposure=1,this.renderer.render(this.scene,this.camera)}resize(t,e){this.camera.aspect=t/e,this.camera.updateProjectionMatrix()}};var Js=class i extends it{constructor(){let t=i.SkyShader,e=new vn({name:t.name,uniforms:ql.clone(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:Ge,depthWrite:!1});super(new de(1,1,1),e),this.isSky=!0}};Js.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new U},up:{value:new U(0,1,0)}},vertexShader:`
		uniform vec3 sunPosition;
		uniform float rayleigh;
		uniform float turbidity;
		uniform float mieCoefficient;
		uniform vec3 up;

		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		// constants for atmospheric scattering
		const float e = 2.71828182845904523536028747135266249775724709369995957;
		const float pi = 3.141592653589793238462643383279502884197169;

		// wavelength of used primaries, according to preetham
		const vec3 lambda = vec3( 680E-9, 550E-9, 450E-9 );
		// this pre-calcuation replaces older TotalRayleigh(vec3 lambda) function:
		// (8.0 * pow(pi, 3.0) * pow(pow(n, 2.0) - 1.0, 2.0) * (6.0 + 3.0 * pn)) / (3.0 * N * pow(lambda, vec3(4.0)) * (6.0 - 7.0 * pn))
		const vec3 totalRayleigh = vec3( 5.804542996261093E-6, 1.3562911419845635E-5, 3.0265902468824876E-5 );

		// mie stuff
		// K coefficient for the primaries
		const float v = 4.0;
		const vec3 K = vec3( 0.686, 0.678, 0.666 );
		// MieConst = pi * pow( ( 2.0 * pi ) / lambda, vec3( v - 2.0 ) ) * K
		const vec3 MieConst = vec3( 1.8399918514433978E14, 2.7798023919660528E14, 4.0790479543861094E14 );

		// earth shadow hack
		// cutoffAngle = pi / 1.95;
		const float cutoffAngle = 1.6110731556870734;
		const float steepness = 1.5;
		const float EE = 1000.0;

		float sunIntensity( float zenithAngleCos ) {
			zenithAngleCos = clamp( zenithAngleCos, -1.0, 1.0 );
			return EE * max( 0.0, 1.0 - pow( e, -( ( cutoffAngle - acos( zenithAngleCos ) ) / steepness ) ) );
		}

		vec3 totalMie( float T ) {
			float c = ( 0.2 * T ) * 10E-18;
			return 0.434 * c * MieConst;
		}

		void main() {

			vec4 worldPosition = modelMatrix * vec4( position, 1.0 );
			vWorldPosition = worldPosition.xyz;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			gl_Position.z = gl_Position.w; // set z to camera.far

			vSunDirection = normalize( sunPosition );

			vSunE = sunIntensity( dot( vSunDirection, up ) );

			vSunfade = 1.0 - clamp( 1.0 - exp( ( sunPosition.y / 450000.0 ) ), 0.0, 1.0 );

			float rayleighCoefficient = rayleigh - ( 1.0 * ( 1.0 - vSunfade ) );

			// extinction (absorbtion + out scattering)
			// rayleigh coefficients
			vBetaR = totalRayleigh * rayleighCoefficient;

			// mie coefficients
			vBetaM = totalMie( turbidity ) * mieCoefficient;

		}`,fragmentShader:`
		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		uniform float mieDirectionalG;
		uniform vec3 up;

		// constants for atmospheric scattering
		const float pi = 3.141592653589793238462643383279502884197169;

		const float n = 1.0003; // refractive index of air
		const float N = 2.545E25; // number of molecules per unit volume for air at 288.15K and 1013mb (sea level -45 celsius)

		// optical length at zenith for molecules
		const float rayleighZenithLength = 8.4E3;
		const float mieZenithLength = 1.25E3;
		// 66 arc seconds -> degrees, and the cosine of that
		const float sunAngularDiameterCos = 0.999956676946448443553574619906976478926848692873900859324;

		// 3.0 / ( 16.0 * pi )
		const float THREE_OVER_SIXTEENPI = 0.05968310365946075;
		// 1.0 / ( 4.0 * pi )
		const float ONE_OVER_FOURPI = 0.07957747154594767;

		float rayleighPhase( float cosTheta ) {
			return THREE_OVER_SIXTEENPI * ( 1.0 + pow( cosTheta, 2.0 ) );
		}

		float hgPhase( float cosTheta, float g ) {
			float g2 = pow( g, 2.0 );
			float inverse = 1.0 / pow( 1.0 - 2.0 * g * cosTheta + g2, 1.5 );
			return ONE_OVER_FOURPI * ( ( 1.0 - g2 ) * inverse );
		}

		void main() {

			vec3 direction = normalize( vWorldPosition - cameraPosition );

			// optical length
			// cutoff angle at 90 to avoid singularity in next formula.
			float zenithAngle = acos( max( 0.0, dot( up, direction ) ) );
			float inverse = 1.0 / ( cos( zenithAngle ) + 0.15 * pow( 93.885 - ( ( zenithAngle * 180.0 ) / pi ), -1.253 ) );
			float sR = rayleighZenithLength * inverse;
			float sM = mieZenithLength * inverse;

			// combined extinction factor
			vec3 Fex = exp( -( vBetaR * sR + vBetaM * sM ) );

			// in scattering
			float cosTheta = dot( direction, vSunDirection );

			float rPhase = rayleighPhase( cosTheta * 0.5 + 0.5 );
			vec3 betaRTheta = vBetaR * rPhase;

			float mPhase = hgPhase( cosTheta, mieDirectionalG );
			vec3 betaMTheta = vBetaM * mPhase;

			vec3 Lin = pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * ( 1.0 - Fex ), vec3( 1.5 ) );
			Lin *= mix( vec3( 1.0 ), pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * Fex, vec3( 1.0 / 2.0 ) ), clamp( pow( 1.0 - dot( up, vSunDirection ), 5.0 ), 0.0, 1.0 ) );

			// nightsky
			float theta = acos( direction.y ); // elevation --> y-axis, [-pi/2, pi/2]
			float phi = atan( direction.z, direction.x ); // azimuth --> x-axis [-pi/2, pi/2]
			vec2 uv = vec2( phi, theta ) / vec2( 2.0 * pi, pi ) + vec2( 0.5, 0.0 );
			vec3 L0 = vec3( 0.1 ) * Fex;

			// composition + solar disc
			float sundisk = smoothstep( sunAngularDiameterCos, sunAngularDiameterCos + 0.00002, cosTheta );
			L0 += ( vSunE * 19000.0 * Fex ) * sundisk;

			vec3 texColor = ( Lin + L0 ) * 0.04 + vec3( 0.0, 0.0003, 0.00075 );

			vec3 retColor = pow( texColor, vec3( 1.0 / ( 1.2 + ( 1.2 * vSunfade ) ) ) );

			gl_FragColor = vec4( retColor, 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var ve=7,Bd={day:{elev:42,azi:150,turb:2.5,rayleigh:1.2,exposure:.62,sun:3.2,hemi:.75,fog:12374242,fogD:35e-5,env:1},sunset:{elev:3.5,azi:250,turb:6,rayleigh:2.8,exposure:.5,sun:2.6,hemi:.45,fog:14064236,fogD:4e-4,env:.8},night:{elev:-6,azi:200,turb:1,rayleigh:.3,exposure:.75,sun:.55,hemi:.32,fog:658968,fogD:.0012,env:.2}},yo=class{constructor(t,e="day",n="high",s="alpenring"){this.renderer=t,this.def=vd(s),this.trackId=this.def.id,this.theme=yd[this.def.theme],this.gripMul=this.theme.grip,this.time=e,this.quality=n,this.scene=new Pn,this.obstacles=new Map,this.cell=20,this.disposables=[];let r={...Bd[e]||Bd.day};this.theme.fogMul&&(r.fogD*=this.theme.fogMul),this.theme.fogDay&&e==="day"&&(r.fog=this.theme.fogDay),this.T=r,this._buildTrack(),this._buildSky(r),this._buildLights(r),this._buildGround(),this._buildRoad(),this._buildStartArea(),this._buildLamps(),this.theme.city&&this._buildCity(),this.theme.flora==="desert"?this._buildDesert():this._buildTrees(),this.theme.village&&this._buildVillage(),this._buildCoins()}_buildTrack(){let t=this.def,e=Te(t.seed),n=[],s=t.n,r=e()*6;for(let v=0;v<s;v++){let _=v/s*Math.PI*2,y=t.R+t.a2*Math.sin(2*_+r)+t.a3*Math.cos(3*_+r*.5)+(t.a4||0)*Math.sin(4*_+r*1.3),A=y+(e()-.5)*t.jit;(v===0||v===1||v===s-1)&&(A=y),n.push(new U(Math.cos(_)*A,0,Math.sin(_)*A))}let a=new Gn(n,!0,"centripetal",.5),o=a.getLength(),c=Math.round(o/2),l=a.getSpacedPoints(c);l.pop();let h=new Float32Array(c),d=new Float32Array(c),f=new Float32Array(c),m=new Float32Array(c),g=new Float32Array(c),x=new Float32Array(c);for(let v=0;v<c;v++)h[v]=l[v].x,d[v]=l[v].z;let p=0;for(let v=0;v<c;v++){let _=(v+1)%c,y=(v-1+c)%c,A=h[_]-h[y],C=d[_]-d[y],R=Math.hypot(A,C);f[v]=A/R,m[v]=C/R,g[v]=p,p+=Math.hypot(h[_]-h[v],d[_]-d[v])}for(let v=0;v<c;v++){let _=(v+2)%c,y=(v-2+c)%c,A=f[y]*m[_]-m[y]*f[_];x[v]=A/8}this.track={px:h,pz:d,tx:f,tz:m,s:g,curv:x,N:c,length:p};let u=0;for(let v=0;v<c;v++)u=Math.max(u,Math.hypot(h[v],d[v]));this.flatR=u+230,this.worldR=this.flatR-12}nearest(t,e,n=-1){let{px:s,pz:r,N:a}=this.track,o=-1,c=1/0;if(n>=0){for(let l=-60;l<=60;l++){let h=(n+l+a)%a,d=(s[h]-t)**2+(r[h]-e)**2;d<c&&(c=d,o=h)}if(c<1600)return this._lat(o,t,e)}for(let l=0;l<a;l+=2){let h=(s[l]-t)**2+(r[l]-e)**2;h<c&&(c=h,o=l)}return this._lat(o,t,e)}_lat(t,e,n){let{px:s,pz:r,tx:a,tz:o}=this.track,c=e-s[t],l=n-r[t],h=c*-o[t]+l*a[t];return{index:t,lateral:h,dist:Math.abs(h)}}_buildSky(t){let e=new Js;e.scale.setScalar(2e4);let n=e.material.uniforms;n.turbidity.value=t.turb,n.rayleigh.value=t.rayleigh,n.mieCoefficient.value=.005,n.mieDirectionalG.value=.8;let s=Xl.degToRad(90-t.elev),r=Xl.degToRad(t.azi);this.sunDir=new U().setFromSphericalCoords(1,s,r),n.sunPosition.value.copy(this.sunDir),this.scene.add(e),this.sky=e;let a=new Vn(this.renderer),o=new Pn,c=new Js;c.scale.setScalar(1e3),Object.assign(c.material.uniforms.turbidity,{value:t.turb}),c.material.uniforms.rayleigh.value=t.rayleigh,c.material.uniforms.sunPosition.value.copy(this.sunDir),o.add(c),this.time==="night"&&(o.background=new Bt(725024),o.remove(c));let l=a.fromScene(o,0,1,2e3);if(this.scene.environment=l.texture,this.scene.environmentIntensity=t.env,this.disposables.push(l,a),this.time==="night"){this.scene.background=new Bt(329485),this.scene.remove(e);let h=Te(9),d=3e3,f=new Float32Array(d*3);for(let p=0;p<d;p++){let u=h()*Math.PI*2,v=Math.acos(h()*.95);f.set([Math.sin(v)*Math.cos(u)*9e3,Math.cos(v)*9e3,Math.sin(v)*Math.sin(u)*9e3],p*3)}let m=new Pe;m.setAttribute("position",new We(f,3));let g=new Ya(m,new Cr({color:16777215,size:2.2,sizeAttenuation:!1,fog:!1}));this.scene.add(g);let x=new it(new Bs(180,24,16),new Hn({color:16052704,fog:!1}));x.position.set(-3e3,3500,-6e3),this.scene.add(x)}this.scene.fog=new Va(t.fog,t.fogD)}_buildLights(t){let e=new Ci(this.time==="night"?3359846:13624319,this.time==="night"?657936:4872754,t.hemi);this.scene.add(e);let n=this.time==="sunset"?16752736:this.time==="night"?9414911:16773855,s=new Vs(n,t.sun),r=this.time==="night"?new U(-.4,.7,-.6).normalize():this.sunDir.clone();this.time==="sunset"&&(r.y=Math.max(r.y,.12)),this.lightDir=r.normalize(),s.castShadow=this.quality!=="low";let a=this.quality==="high"?4096:2048;s.shadow.mapSize.set(a,a);let o=s.shadow.camera;if(o.left=-70,o.right=70,o.top=70,o.bottom=-70,o.near=1,o.far=600,s.shadow.bias=-4e-4,s.shadow.normalBias=.04,this.scene.add(s,s.target),this.sun=s,this.exposure=t.exposure,this.lampLights=[],this.time==="night")for(let c=0;c<6;c++){let l=new Pi(16761975,60,45,1.6);this.scene.add(l),this.lampLights.push(l)}}heightAt(t,e){let n=Math.hypot(t,e),s=this.flatR;if(n<s)return 0;let r=this.noise(t*.0016,e*.0016),a=1-Math.abs(r*2-1),o=this.theme.mtn;if(this.theme.flora==="desert"){let c=Dn(.52,.58,r)*260+Dn(.3,.6,r)*40;return Dn(s,s+500,n)*c*o+Dn(s+300,s+2500,n)*200}return Dn(s,s+800,n)*(Math.pow(a,1.6)*480+r*130)*o+Dn(s+400,s+2400,n)*240*o}_buildGround(){this.noise=Kl(123);let t=9e3,e=this.quality==="low"?160:260,n=new yn(t,t,e,e);n.rotateX(-Math.PI/2);let s=n.attributes.position,r=new Float32Array(s.count*3),a=new Bt,o=Kl(77);for(let f=0;f<s.count;f++){let m=s.getX(f),g=s.getZ(f),x=this.heightAt(m,g);s.setY(f,x);let p=o(m*.004,g*.004),u=this.theme;x>360*u.mtn||u.snowy&&x>60?a.setRGB(...u.peak):x>120*u.mtn?a.setRGB(u.rock[0]+p*.2,u.rock[1]+p*.2,u.rock[2]+p*.2):a.setRGB(u.tint[0]+p*.45,u.tint[1]+p*.35,u.tint[2]+p*.25),r.set([a.r,a.g,a.b],f*3)}n.setAttribute("color",new We(r,3)),n.computeVertexNormals();let c=this.theme.ground,l=c==="sand"?Od(this.renderer):c==="snow"?zd(this.renderer):Ud(this.renderer);l.repeat.set(t/9,t/9);let h=new Yt({map:l,vertexColors:!0,roughness:.95,metalness:0}),d=new it(n,h);d.receiveShadow=!0,this.scene.add(d)}_buildRoad(){let{px:t,pz:e,tx:n,tz:s,s:r,curv:a,N:o,length:c}=this.track,l=[],h=[],d=[],g=Math.round(c/28)/c;for(let O=0;O<=o;O++){let k=O%o,Y=-s[k],W=n[k],G=(O===o?c:r[k])*g;if(l.push(t[k]+Y*ve,.03,e[k]+W*ve,t[k]-Y*ve,.03,e[k]-W*ve),h.push(0,G,1,G),O<o){let D=O*2;d.push(D,D+2,D+1,D+1,D+2,D+3)}}let x=new Pe;x.setAttribute("position",new te(l,3)),x.setAttribute("uv",new te(h,2)),x.setIndex(d),x.computeVertexNormals();let p=Ld(this.renderer),u=new it(x,new Yt({map:p,roughness:this.time==="night"?.6:.82,metalness:0,polygonOffset:!0,polygonOffsetFactor:-2}));u.receiveShadow=!0,this.scene.add(u);let v=[],_=[],y=[],A=[],C=[],R=[];for(let O=0;O<=o;O++){let k=O%o,Y=-s[k],W=n[k],G=O===o?c:r[k];for(let D of[1,-1]){let j=ve,ht=ve+3.5;v.push(t[k]+Y*j*D,.015,e[k]+W*j*D,t[k]+Y*ht*D,.01,e[k]+W*ht*D),_.push(0,G/6,.6,G/6);let gt=ve-.05,Ut=ve+1.1;A.push(t[k]+Y*gt*D,.05,e[k]+W*gt*D,t[k]+Y*Ut*D,.035,e[k]+W*Ut*D),C.push(0,G/8,1,G/8)}if(O<o){let D=O*4;y.push(D,D+4,D+1,D+1,D+4,D+5,D+2,D+3,D+6,D+3,D+7,D+6),Math.abs(a[k])>1/170&&R.push(D,D+4,D+1,D+1,D+4,D+5,D+2,D+3,D+6,D+3,D+7,D+6)}}let I=new Pe;I.setAttribute("position",new te(v,3)),I.setAttribute("uv",new te(_,2)),I.setIndex(y),I.computeVertexNormals();let S=Nd(this.renderer),M=new it(I,new Yt({map:S,color:this.theme.sidewalk?10132122:this.theme.snowy?14212838:16777215,roughness:1,polygonOffset:!0,polygonOffsetFactor:-1}));M.receiveShadow=!0,this.scene.add(M);let T=new Pe;T.setAttribute("position",new te(A,3)),T.setAttribute("uv",new te(C,2)),T.setIndex(R),T.computeVertexNormals();let F=new it(T,new Yt({map:Dd(this.renderer),roughness:.6,polygonOffset:!0,polygonOffsetFactor:-3}));F.receiveShadow=!0,this.scene.add(F)}_addObstacle(t,e,n){let s=`${Math.floor(t/this.cell)},${Math.floor(e/this.cell)}`;this.obstacles.has(s)||this.obstacles.set(s,[]),this.obstacles.get(s).push({x:t,z:e,r:n})}collide(t,e,n){let s=Math.floor(t/this.cell),r=Math.floor(e/this.cell);for(let a=-1;a<=1;a++)for(let o=-1;o<=1;o++){let c=this.obstacles.get(`${s+a},${r+o}`);if(c)for(let l of c){let h=Math.hypot(t-l.x,e-l.z);if(h<l.r+n)return{...l,d:h}}}return null}_farFromRoad(t,e,n){let{px:s,pz:r,N:a}=this.track,o=n*n;for(let c=0;c<a;c+=3)if((s[c]-t)**2+(r[c]-e)**2<o)return!1;return!0}_buildTrees(){let t=Te(99),e=Math.round((this.quality==="low"?1100:2400)*this.theme.trees),n=this.flatR*1.75,s=[],r=[],a=0;for(;s.length+r.length<e&&a<e*6;){a++;let R=t()*Math.PI*2,I=Math.sqrt(t())*n,S=Math.cos(R)*I,M=Math.sin(R)*I;if(this.theme.trees<2&&this.noise(S*.004+3,M*.004)<.42&&t()<.75||Math.hypot(S-this.startPos.x,M-this.startPos.z)<90||this.theme.village&&Math.hypot(S,M)<160||this.collide(S,M,3)||!this._farFromRoad(S,M,16))continue;let T=this.heightAt(S,M);if(T>300)continue;let F=.7+t()*.8,O={x:S,y:T,z:M,sc:F,rot:t()*Math.PI*2,tint:t()};(t()<this.theme.pine?s:r).push(O),I<this.flatR&&this._addObstacle(S,M,.6*F)}let o=new oe,c=new _n,l=new U,h=new U,d=new Bt,f=new ne(.18,.3,4,7);f.translate(0,2,0);let m=new Yt({color:4863014,roughness:1}),g=[];for(let R=0;R<3;R++){let I=new Os(2.6-R*.6,4.2-R*.6,9);I.translate(0,3.6+R*2.4,0),g.push(I)}let x=new Yt({color:2902566,roughness:.9,flatShading:!0}),p=(R,I,S,M)=>{let T=new li(R,I,S.length);return S.forEach((F,O)=>{c.setFromAxisAngle(new U(0,1,0),F.rot),o.compose(l.set(F.x,F.y,F.z),c,h.set(F.sc,F.sc*(.9+F.tint*.3),F.sc)),T.setMatrixAt(O,o),M&&(M(F,d),T.setColorAt(O,d))}),T.castShadow=!0,T.receiveShadow=!0,this.scene.add(T),T};p(f,m,s);let u=this.theme.snowy;for(let R of g)p(R,x,s,(I,S)=>u?S.setHSL(.55,.15,1.6+I.tint*.4):S.setHSL(.3+I.tint*.06,.45,.5+I.tint*.25));let v=new ne(.2,.32,3.2,7);v.translate(0,1.6,0),p(v,m,r);let _=new no(2.6,1),y=Te(4),A=_.attributes.position;for(let R=0;R<A.count;R++){let I=.82+y()*.36;A.setXYZ(R,A.getX(R)*I,A.getY(R)*I*.9,A.getZ(R)*I)}_.computeVertexNormals(),_.translate(0,4.6,0);let C=new Yt({color:5208622,roughness:.85,flatShading:!0});p(_,C,r,(R,I)=>u?I.setHSL(.55,.1,1.5):I.setHSL(.22+R.tint*.08,.5,.55+R.tint*.25))}_buildDesert(){let t=Te(55),e=[],n=[],s=this.flatR*1.6;for(let A=0;A<2600&&e.length+n.length<1100;A++){let C=t()*Math.PI*2,R=Math.sqrt(t())*s,I=Math.cos(C)*R,S=Math.sin(C)*R;if(Math.hypot(I-this.startPos.x,S-this.startPos.z)<90||!this._farFromRoad(I,S,15)||this.collide(I,S,3))continue;let M=this.heightAt(I,S),T={x:I,y:M,z:S,sc:.6+t()*.9,rot:t()*6.28,tint:t()};t()<.55?(e.push(T),R<this.flatR&&this._addObstacle(I,S,.5*T.sc)):(T.sc*=1.8,n.push(T),R<this.flatR&&this._addObstacle(I,S,1.4*T.sc))}let r=new oe,a=new _n,o=new U,c=new U,l=new Bt,h=(A,C,R,I)=>{let S=new li(A,C,R.length);R.forEach((M,T)=>{a.setFromAxisAngle(new U(0,1,0),M.rot),r.compose(o.set(M.x,M.y,M.z),a,c.setScalar(M.sc)),S.setMatrixAt(T,r),I&&(I(M,l),S.setColorAt(T,l))}),S.castShadow=S.receiveShadow=!0,this.scene.add(S)},d=new Yt({color:5209402,roughness:.8}),f=new Xe(.35,3.2,4,10);f.translate(0,1.95,0);let m=new Xe(.22,1.1,4,8);m.translate(-.75,2.2,0);let g=new Xe(.2,.5,4,8);g.rotateZ(Math.PI/2),g.translate(-.45,1.65,0);let x=new Xe(.2,.9,4,8);x.translate(.7,2.7,0);let p=new Xe(.18,.45,4,8);p.rotateZ(Math.PI/2),p.translate(.42,2.25,0);let u=(A,C)=>C.setHSL(.28+A.tint*.05,.4,.45+A.tint*.2);for(let A of[f,m,g,x,p])h(A,d,e,u);let v=new eo(1,0),_=v.attributes.position,y=Te(8);for(let A=0;A<_.count;A++)_.setXYZ(A,_.getX(A)*(.8+y()*.5),_.getY(A)*(.5+y()*.3),_.getZ(A)*(.8+y()*.5));v.computeVertexNormals(),h(v,new Yt({color:11823682,roughness:.95,flatShading:!0}),n,(A,C)=>C.setHSL(.05+A.tint*.04,.45,.45+A.tint*.2))}_buildCity(){let t=Te(77),{px:e,pz:n,tx:s,tz:r,N:a}=this.track,o=oh(this.renderer,!1),c=oh(this.renderer,!0),l=this.time==="night",h=this.time==="sunset",f=[13223099,12172998,14273458,10134445,14867923,9407108].map(p=>new Yt({color:p,map:o,emissive:16777215,emissiveMap:c,emissiveIntensity:l?1.4:h?.5:0,roughness:.75,metalness:.1})),m=new Yt({color:3816512,roughness:.9}),g=[],x=(p,u,v,_,y,A)=>{let C=Math.max(v,_)/2;if(Math.hypot(p-this.startPos.x,u-this.startPos.z)<70+C||!this._farFromRoad(p,u,ve+5+C))return;for(let F of g)if(Math.hypot(F.x-p,F.z-u)<F.hs+C+3)return;g.push({x:p,z:u,hs:C});let R=new de(v,y,_),I=R.attributes.uv,S=[[_,y],[_,y],[v,_],[v,_],[v,y],[v,y]];for(let F=0;F<6;F++)for(let O=0;O<4;O++){let k=F*4+O;I.setXY(k,I.getX(k)*S[F][0]/16,I.getY(k)*S[F][1]/14)}let M=f[g.length%f.length],T=new it(R,[M,M,m,m,M,M]);T.position.set(p,y/2,u),T.rotation.y=A,T.castShadow=T.receiveShadow=!0,this.scene.add(T);for(let F=-1;F<=1;F++)this._addObstacle(p+Math.sin(A)*F*_*.3,u+Math.cos(A)*F*_*.3,C*.75)};for(let p=0;p<a;p+=9)for(let u of[1,-1]){let v=12+t()*14,_=12+t()*14,y=8+Math.pow(t(),1.6)*55,A=ve+7+Math.max(v,_)/2+t()*6,C=-r[p]*u,R=s[p]*u;x(e[p]+C*A,n[p]+R*A,v,_,y,Math.atan2(s[p],r[p]));let I=A+30+t()*10;x(e[p]+C*I,n[p]+R*I,v,_,y*1.5+10,Math.atan2(s[p],r[p]))}}_buildLamps(){let{px:t,pz:e,tx:n,tz:s,N:r}=this.track,a=[];for(let g=0;g<r;g+=30){let x=g/30%2?1:-1,p=-s[g]*x,u=n[g]*x,v=t[g]+p*(ve+4.2),_=e[g]+u*(ve+4.2);a.push({x:v,z:_,nx:p,nz:u}),this._addObstacle(v,_,.25)}this.lamps=a;let o=new ne(.09,.13,8,8);o.translate(0,4,0);let c=new de(.1,.1,2.2);c.translate(0,7.9,1);let l=new de(.5,.18,.9);l.translate(0,7.8,2);let h=new Yt({color:7041143,metalness:.8,roughness:.4}),d=new Yt({color:2236962,emissive:16765066,emissiveIntensity:this.time==="night"?4:.05}),f=[new li(o,h,a.length),new li(c,h,a.length),new li(l,d,a.length)],m=new oe;a.forEach((g,x)=>{let p=Math.atan2(-g.nx,-g.nz);m.makeRotationY(p).setPosition(g.x,0,g.z),f.forEach(u=>u.setMatrixAt(x,m)),g.lx=g.x-g.nx*2,g.lz=g.z-g.nz*2}),f.forEach(g=>{g.castShadow=!0,this.scene.add(g)})}_buildStartArea(){let{px:t,pz:e,tx:n,tz:s}=this.track,r=0,a=-s[r],o=n[r];this.startPos=new U(t[r]-n[r]*30,0,e[r]-s[r]*30),this.startHeading=Math.atan2(n[r],s[r]);let c=Math.atan2(n[r],s[r]),l=new zt;l.position.set(t[r],0,e[r]),l.rotation.y=c,this.scene.add(l);let h=new Yt({color:2829875,metalness:.7,roughness:.35});for(let _ of[-1,1]){let y=new it(new de(.8,8,.8),h);y.position.set(_*(ve+1.5),4,0),y.castShadow=!0,l.add(y),this._addObstacle(t[r]+a*_*(ve+1.5),e[r]+o*_*(ve+1.5),.7)}let d=new it(new de(ve*2+4,1.6,.4),[h,h,h,h,new Yt({map:_o(this.renderer,"START / ZIEL"),emissive:16777215,emissiveIntensity:this.time==="night"?.5:0,emissiveMap:null,roughness:.6}),new Yt({map:_o(this.renderer,"MOTO SIM"),roughness:.6})]);d.position.set(0,7.4,0),d.rotation.y=Math.PI,d.castShadow=!0,l.add(d);let f=new it(new yn(ve*2,1.2),new Yt({map:_o(this.renderer,""),roughness:.8,polygonOffset:!0,polygonOffsetFactor:-4}));f.rotation.x=-Math.PI/2,f.position.y=.04,l.add(f);let m=new zt;m.position.set(t[r]+a*-(ve+16),0,e[r]+o*-(ve+16)),m.rotation.y=c,this.scene.add(m);let g=new Yt({color:10986911,roughness:.9}),x=[13777450,2777810,15909424];for(let _=0;_<8;_++){let y=new it(new de(2,.6+_*.8,70),g);y.position.set(_*2+1,(.6+_*.8)/2,0),y.castShadow=y.receiveShadow=!0,m.add(y);let A=new it(new de(.6,.4,69),new Yt({color:x[_%3],roughness:.6}));A.position.set(_*2+1.4,.6+_*.8+.2,0),m.add(A)}let p=new it(new de(20,.4,74),h);p.position.set(9,12.5,0),p.rotation.z=.08,p.castShadow=!0,m.add(p);for(let _ of[-35,0,35]){let y=new it(new ne(.3,.3,12),h);y.position.set(17,6,_),y.castShadow=!0,m.add(y)}for(let _=-35;_<=35;_+=1){let y=t[r]+a*-(ve+16)-n[r]*_,A=e[r]+o*-(ve+16)-s[r]*_;_%3===0&&this._addObstacle(y+a*-8,A+o*-8,9)}let u=new it(new de(12,7,60),new Yt({color:15263976,roughness:.5}));u.position.set(t[r]+a*(ve+20),3.5,e[r]+o*(ve+20)),u.rotation.y=c,u.castShadow=u.receiveShadow=!0,this.scene.add(u);let v=new it(new de(12.2,2,58),new Yt({color:2241348,metalness:.9,roughness:.05,emissive:2241348,emissiveIntensity:this.time==="night"?1.5:0}));v.position.copy(u.position).setY(5),v.rotation.y=c,this.scene.add(v);for(let _=-28;_<=28;_+=7)this._addObstacle(u.position.x-n[r]*_,u.position.z-s[r]*_,6.5)}_buildVillage(){let t=Te(31),e=[15854040,15325109,14141095,16052714,13219482],n=new Yt({color:9386790,roughness:.8}),s=new Yt({color:1713200,emissive:16760944,emissiveIntensity:this.time==="night"?1.2:0,roughness:.2,metalness:.4});for(let r=0;r<26;r++){let a=t()*Math.PI*2,o=20+t()*120,c=Math.cos(a)*o,l=Math.sin(a)*o;if(this.collide(c,l,9))continue;let h=7+t()*5,d=8+t()*6,f=4+t()*3,m=new zt;m.position.set(c,0,l),m.rotation.y=t()*Math.PI;let g=new it(new de(h,f,d),new Yt({color:e[r%e.length],roughness:.9}));g.position.y=f/2,g.castShadow=g.receiveShadow=!0,m.add(g);let x=new ne(.01,h*.75,3.2,4,1);x.rotateY(Math.PI/4);let p=new it(x,n);p.scale.set(1,1,d/h),p.position.y=f+1.6,p.castShadow=!0,m.add(p);for(let u of[-1,1])for(let v=-1;v<=1;v++){let _=new it(new yn(1.1,1.3),s);_.position.set(u*(h/2+.02),f*.55,v*d*.28),_.rotation.y=u*Math.PI/2,m.add(_)}this.scene.add(m),this._addObstacle(c,l,Math.max(h,d)*.62)}}_buildCoins(){let{px:t,pz:e,tx:n,tz:s,N:r}=this.track,a=[];for(let d=20;d<r;d+=14){let f=Math.sin(d*.05)*(ve-2);a.push({x:t[d]-s[d]*f,z:e[d]+n[d]*f,active:!0,respawn:0})}this.coins=a;let o=new ne(.55,.55,.1,32);o.rotateX(Math.PI/2);let c=kd(this.renderer),l=new Yt({color:14723072,metalness:1,roughness:.25,emissive:6964480,emissiveIntensity:.4}),h=new Yt({map:c,metalness:.9,roughness:.25,emissive:6964480,emissiveIntensity:.35,emissiveMap:c});this.coinMesh=new li(o,[l,h,h],a.length),this.coinMesh.castShadow=!0,this.coinMesh.frustumCulled=!1,this.scene.add(this.coinMesh),this._m=new oe,this._q=new _n,this._v=new U,this._s=new U,this._up=new U(0,1,0)}updateCoins(t,e,n,s){let r=0,a=this._m;for(let o=0;o<this.coins.length;o++){let c=this.coins[o];c.active?(c.x-n)**2+(c.z-s)**2<2.4*2.4&&(c.active=!1,c.respawn=45,r++):(c.respawn-=t,c.respawn<=0&&(c.active=!0));let l=c.active?1:1e-4;this._q.setFromAxisAngle(this._up,e*2.2+o),a.compose(this._v.set(c.x,1.1+Math.sin(e*3+o)*.12,c.z),this._q,this._s.set(l,l,l)),this.coinMesh.setMatrixAt(o,a)}return this.coinMesh.instanceMatrix.needsUpdate=!0,r}follow(t,e){let n=this.lightDir;if(this.sun.position.set(t+n.x*250,n.y*250,e+n.z*250),this.sun.target.position.set(t,0,e),this.lampLights.length){let s=this.lamps.map(r=>({l:r,d:(r.lx-t)**2+(r.lz-e)**2})).sort((r,a)=>r.d-a.d);this.lampLights.forEach((r,a)=>{let o=s[a].l;r.position.set(o.lx,7.4,o.lz)})}}dispose(){this.scene.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&(Array.isArray(t.material)?t.material:[t.material]).forEach(n=>{n.userData?.shared||(n.map?.dispose(),n.dispose())})}),this.disposables.forEach(t=>t.dispose())}};var Mo=class{constructor(t){let e=window.AudioContext||window.webkitAudioContext;this.ctx=new e;let n=this.ctx;this.cyl=t.cylinders||2,this.mode=t.sound||"engine",this.master=n.createGain(),this.master.gain.value=0,this.master.connect(n.destination),this.master.gain.linearRampToValueAtTime(.9,n.currentTime+.6),this.o1=n.createOscillator(),this.o1.type="sawtooth",this.o2=n.createOscillator(),this.o2.type="square",this.o3=n.createOscillator(),this.o3.type="triangle",this.g1=n.createGain(),this.g1.gain.value=.5,this.g2=n.createGain(),this.g2.gain.value=.35,this.g3=n.createGain(),this.g3.gain.value=.25;let s=n.createWaveShaper(),r=new Float32Array(1024);for(let d=0;d<1024;d++){let f=d/1023*2-1;r[d]=Math.tanh(f*2.6)}s.curve=r,this.filter=n.createBiquadFilter(),this.filter.type="lowpass",this.filter.Q.value=3,this.engineGain=n.createGain(),this.engineGain.gain.value=this.mode==="engine"?.15:0,this.lfo=n.createOscillator(),this.lfo.type="square",this.lfoGain=n.createGain(),this.lfoGain.gain.value=.06,this.lfo.connect(this.lfoGain),this.lfoGain.connect(this.engineGain.gain),this.o1.connect(this.g1),this.o2.connect(this.g2),this.o3.connect(this.g3),this.g1.connect(s),this.g2.connect(s),this.g3.connect(s),s.connect(this.filter),this.filter.connect(this.engineGain),this.engineGain.connect(this.master);let a=n.sampleRate*2,o=n.createBuffer(1,a,n.sampleRate),c=o.getChannelData(0),l=0;for(let d=0;d<a;d++){let f=Math.random()*2-1;l=(l+.02*f)/1.02,c[d]=l*3.5}this.noise=n.createBufferSource(),this.noise.buffer=o,this.noise.loop=!0,this.windFilter=n.createBiquadFilter(),this.windFilter.type="bandpass",this.windFilter.frequency.value=600,this.windFilter.Q.value=.5,this.windGain=n.createGain(),this.windGain.gain.value=0,this.noise.connect(this.windFilter),this.windFilter.connect(this.windGain),this.windGain.connect(this.master),this.gravelFilter=n.createBiquadFilter(),this.gravelFilter.type="highpass",this.gravelFilter.frequency.value=1500,this.gravelGain=n.createGain(),this.gravelGain.gain.value=0,this.noise.connect(this.gravelFilter),this.gravelFilter.connect(this.gravelGain),this.gravelGain.connect(this.master),this.e1=n.createOscillator(),this.e1.type="sine",this.e2=n.createOscillator(),this.e2.type="triangle",this.eGain=n.createGain(),this.eGain.gain.value=0;let h=n.createGain();h.gain.value=.35,this.e1.connect(this.eGain),this.e2.connect(h),h.connect(this.eGain),this.eGain.connect(this.master),this.clickT=0,[this.o1,this.o2,this.o3,this.lfo,this.noise,this.e1,this.e2].forEach(d=>d.start()),this.muted=!1}update(t,e,n,s){let r=this.ctx.currentTime;if(this.mode!=="engine"){let l=this.mode==="electric";this.e1.frequency.setTargetAtTime(120+n*38,r,.05),this.e2.frequency.setTargetAtTime(240+n*76,r,.05),this.eGain.gain.setTargetAtTime(l?.03+e*.05+Math.min(.04,n*.002):0,r,.08),this.windGain.gain.setTargetAtTime(Math.min(.5,n*n*16e-5),r,.1),this.windFilter.frequency.setTargetAtTime(400+n*18,r,.1),this.gravelGain.gain.setTargetAtTime(s?Math.min(.25,n*.015):0,r,.08),!l&&e<.1&&n>2&&r>this.clickT&&(this.clickT=r+Math.max(.035,.6/n),this._tick(.012));return}let a=t/60*(this.cyl/2),o=Math.max(18,a),c=.03;this.o1.frequency.setTargetAtTime(o,r,c),this.o2.frequency.setTargetAtTime(o*.5,r,c),this.o3.frequency.setTargetAtTime(o*2.01,r,c),this.lfo.frequency.setTargetAtTime(Math.max(4,t/60/2),r,c),this.filter.frequency.setTargetAtTime(300+e*1800+t*.18,r,.05),this.engineGain.gain.setTargetAtTime(.1+e*.14,r,.05),this.windGain.gain.setTargetAtTime(Math.min(.5,n*n*12e-5),r,.1),this.windFilter.frequency.setTargetAtTime(400+n*18,r,.1),this.gravelGain.gain.setTargetAtTime(s?Math.min(.25,n*.012):0,r,.08)}coin(){let t=this.ctx,e=t.currentTime,n=t.createOscillator(),s=t.createGain();n.type="square",n.frequency.setValueAtTime(988,e),n.frequency.setValueAtTime(1319,e+.07),s.gain.setValueAtTime(.08,e),s.gain.exponentialRampToValueAtTime(.001,e+.3),n.connect(s),s.connect(this.master),n.start(e),n.stop(e+.32)}_tick(t){let e=this.ctx,n=e.currentTime,s=e.createOscillator(),r=e.createGain();s.type="square",s.frequency.value=3200,r.gain.setValueAtTime(t,n),r.gain.exponentialRampToValueAtTime(1e-4,n+.015),s.connect(r),r.connect(this.master),s.start(n),s.stop(n+.02)}beep(t){let e=this.ctx,n=e.currentTime,s=e.createOscillator(),r=e.createGain();s.type="square",s.frequency.value=t,r.gain.setValueAtTime(.1,n),r.gain.exponentialRampToValueAtTime(.001,n+(t>600?.6:.25)),s.connect(r),r.connect(this.master),s.start(n),s.stop(n+.65)}crash(){let t=this.ctx,e=t.currentTime,n=t.createBufferSource();n.buffer=this.noise.buffer;let s=t.createGain();s.gain.setValueAtTime(.9,e),s.gain.exponentialRampToValueAtTime(.001,e+.8);let r=t.createBiquadFilter();r.type="lowpass",r.frequency.value=900,n.connect(r),r.connect(s),s.connect(this.master),n.start(e),n.stop(e+.85)}setMuted(t){this.muted=t,this.master.gain.setTargetAtTime(t?0:.9,this.ctx.currentTime,.05)}stop(){try{this.ctx.close()}catch{}}};var Yn=9.81,Vt=i=>document.getElementById(i),cv=["Blitz-Bernd","Turbo-Tina","Kurven-Kalle","Rasante Rita","Drift-Dieter","Speedy Sven","Nitro-Nina","Vollgas-Volker","Pedal-Paula","Zack-Zoe"],lv=[600,350,200];function ch(i,t){let e=$s(i),n=new zt,s=new zt,r=new zt,a=!!e.isCar;if(a||(r.position.z=-e.dims.W/2,e.group.position.z=e.dims.W/2),n.add(s),s.add(r),r.add(e.group),t){let o=new Ii(16773590,a?320:220,90,.45,.45,1.4),c=new le;c.position.set(0,-2.2,20),e.headlightAnchor.add(o,c),o.target=c}return{spec:i,model:e,root:n,leanG:s,pitchG:r,isCar:a}}function lh(i,t,e,n,s,r,a,o,c,l){i.root.position.set(t,0,e),i.root.rotation.y=n,i.leanG.rotation.z=s,i.pitchG.rotation.x=-r;let h=i.model;if(i.isCar){for(let d of h.wheels)d.mesh.rotation.x+=o*c/d.R;for(let d of h.steerGroups)d.rotation.y=-a}else h.steer.rotation.y=-a,h.frontWheel.rotation.x+=o*c/h.dims.Rf,h.rearWheel.rotation.x+=o*c/h.dims.Rr,h.animate?.(c,o,l)}function Hd(i,t="#ffffff"){let e=document.createElement("canvas");e.width=512,e.height=96;let n=e.getContext("2d");n.font="bold 54px Segoe UI, Arial, sans-serif";let s=Math.min(500,n.measureText(i).width+50);n.fillStyle="rgba(10,12,18,0.72)",n.beginPath(),n.roundRect((512-s)/2,10,s,76,38),n.fill(),n.fillStyle=t,n.textAlign="center",n.textBaseline="middle",n.fillText(i,256,50);let r=new Ai(e);r.colorSpace=Ie;let a=new Xa(new Rr({map:r,depthWrite:!1,transparent:!0,fog:!1}));return a.scale.set(2.6,.49,1),a.renderOrder=10,a}var bo=class{constructor(t,e,n,s){this.renderer=t,this.spec=e,this.settings=n,this.cb=s,this.night=n.time==="night",this.world=new yo(t,n.time,n.quality,n.track),this.trackId=this.world.trackId,this.scene=this.world.scene,this.camera=new De(62,innerWidth/innerHeight,.1,25e3),t.toneMappingExposure=this.world.exposure,this.rig=ch(e,this.night),this.model=this.rig.model,this.isCar=this.rig.isCar,this.root=this.rig.root,this.leanG=this.rig.leanG,this.pitchG=this.rig.pitchG,this.scene.add(this.root),this.night&&this.model.headlightAnchor.add(new Pi(16769712,4,6,2));let r=lo(e);this.phys={...r,gearTop:Array.from({length:e.gears},(a,o)=>r.vmax*1.02*Math.pow((o+1)/e.gears,.75)),maxLean:(e.lean||45)*Math.PI/180,leanRate:tn(7.5-e.kg/70,2.4,6.5)},this.state={x:0,z:0,heading:0,v:0,lean:0,steer:0,pitch:0,pitchV:0,rpm:1200,gear:1,shiftT:0,throttle:0,idx:0,lateral:0,offroad:!1,crashT:0,acc:0,yaw:0},this.resetToTrack(!0),this.input={gas:0,brake:0,steer:0,rear:0,wheelie:0},this.keys=new Set,this.camMode=n.camera??0,this.orbit={yaw:0,pitch:0,zoom:1,idle:0,world:!1},this.baseFog=this.scene.fog?.density,this.beacon=new it(new Os(1,2.4,20),new Hn({color:16738842,fog:!1})),this.beacon.rotation.x=Math.PI,this.beacon.visible=!1,this.scene.add(this.beacon),this.camPos=new U,this.camInit=!1,this.fov=62,this.earned=0,this.distance=0,this.distAcc=0,this.speedAcc=0,this.wheelieAcc=0,this.lap={start:null,best:n.bestLap??1/0,cps:new Set,count:0,last:1/0},this.time=0,this.paused=!1,this.topSpeed=0,this.locked=!1,this.bots=[],this.remotes=new Map,this.race=null;try{this.audio=new Mo(e),n.muted&&this.audio.setMuted(!0)}catch{this.audio=null}this._bindInput(),this._buildMinimap(),this._hudTick=0,Vt("hud-bike").textContent=e.name,Vt("hud-best").textContent=qe(this.lap.best),Vt("hud-race").classList.add("hidden"),Vt("race-results").classList.add("hidden"),Vt("hud-countdown").textContent="",n.mode==="level"?this.startRace({laps:1,bots:0,level:this.world.def.level||1}):n.mode==="race"?this.startRace({laps:n.laps||3,bots:n.bots??5}):this.toast(`${this.world.def.name}: Fahr los! Sammle M\xFCnzen \u{1FA99} und fahr schnelle Runden.`,3500)}gridPos(t){let e=this.world.track,n=Math.floor(t/2),s=t%2?1:-1,r=12+n*11,a=(e.N-Math.round(r/(e.length/e.N)))%e.N,o=s*3;return{x:e.px[a]-e.tz[a]*o,z:e.pz[a]+e.tx[a]*o,h:Math.atan2(e.tx[a],e.tz[a]),idx:a,D:-r,lat:o}}resetToTrack(t=!1){let e=this.world,n=this.state,s=e.track;if(t)n.x=e.startPos.x,n.z=e.startPos.z,n.heading=e.startHeading,n.idx=s.N-15;else{let r=e.nearest(n.x,n.z,n.idx);n.x=s.px[r.index],n.z=s.pz[r.index],n.heading=Math.atan2(s.tx[r.index],s.tz[r.index]),n.idx=r.index}n.v=0,n.lean=0,n.pitch=0,n.pitchV=0,n.gear=1,n.steer=0,n.yaw=0}startRace({laps:t=3,bots:e=0,slot:n=null,total:s=null,raceId:r=null,online:a=!1,level:o=null}){for(let g of this.bots)this.scene.remove(g.rig.root);this.bots=[];let c=n??e,l=this.gridPos(c),h=this.state;h.x=l.x,h.z=l.z,h.heading=l.h,h.idx=l.idx,h.v=0,h.lean=0,h.pitch=0,h.crashT=0,this.prevIdx=l.idx,this.lap.start=null,this.lap.cps.clear(),this.lap.count=0,this.lap.last=1/0,this.camInit=!1;let d=Te(Date.now()&65535),f=be.filter(g=>g.type===this.spec.type&&g.id!==this.spec.id).sort((g,x)=>Math.abs(g.ps-this.spec.ps)-Math.abs(x.ps-this.spec.ps)).slice(0,14),m=cv.slice().sort(()=>d()-.5);for(let g=0;g<e;g++){let x=f[Math.floor(d()*f.length)]||this.spec,p=this.gridPos(g),u=ch(x,!1),v=Hd(m[g%m.length]);v.position.y=u.isCar?2.3:2.4,u.root.add(v),this.scene.add(u.root),this.bots.push({name:m[g%m.length],spec:x,rig:u,phys:lo(x),D:p.D,lat:p.lat,laneT:p.lat,v:0,skill:.88+d()*.1,finished:null,steer:0,lean:0,x:p.x,z:p.z,h:p.h})}if(this.race={laps:t,phase:"countdown",countdown:4.2,t0:null,finished:null,place:null,online:a,raceId:r,total:s??e+1,paid:!1,level:o},o){let g=this.phys.vmax,x=Math.min(g*.55,9+g*.3)*(this.world.gripMul<.9?.85:1);this.race.limit=Math.round(this.world.track.length/x*1.45+12)}this.locked=!0,Vt("hud-race").classList.remove("hidden"),Vt("race-results").classList.add("hidden"),Vt("hud-pos-l").textContent=o?"Level":"Platz",Vt("hud-lap-l").textContent=o?"Zeit":"Runde",this.toast(o?`\u{1F3AF} Level ${o}: Schaffe eine Runde in ${qe(this.race.limit).replace(/\.\d+$/,"")}!`:`\u{1F3C1} Rennen: ${t} Runden \u2013 mach dich bereit!`,3e3)}_raceUpdate(t){let e=this.race;if(e){if(e.phase==="countdown"){e.countdown-=t;let n=Math.ceil(e.countdown-.2),s=Vt("hud-countdown"),r=n>3?"":n>0?String(n):"LOS!";s.textContent!==r&&(s.textContent=r,s.classList.remove("pop"),s.offsetWidth,s.classList.add("pop"),r&&this.audio?.beep(n>0?440:880)),e.countdown<=.2&&(e.phase="running",e.t0=this.time,this.locked=!1);return}if(e.phase==="running"&&e.countdown>-1&&(e.countdown-=t,e.countdown<=-1&&(Vt("hud-countdown").textContent="")),e.level&&e.finished===null&&!e.failed&&this.time-e.t0>e.limit){e.failed=!0,this.locked=!0,this.audio?.beep(220),this._showLevel(!1);return}if(e.level&&e.finished===null&&this.lap.count>=1){e.finished=this.lap.last;let n=e.finished,s=e.limit;e.stars=n<s*.62?3:n<s*.8?2:1;let r=this.addCoins(60+e.level*25+e.stars*50);e.prize=r,this.cb.onLevelDone?.({level:e.level,time:n,stars:e.stars}),this._showLevel(!0);return}if(!e.level){if(e.finished===null&&this.lap.count>=e.laps){e.finished=this.time-e.t0;let n=this.standings();e.place=n.findIndex(r=>r.me)+1;let s=lv[e.place-1]??100;if(!e.paid){e.paid=!0;let r=this.addCoins(e.total>1?s:100);this.toast(`\u{1F3C6} Platz ${e.place}! +${Fe(r)} \u{1FA99}`,4e3)}this.cb.onRaceFinished?.({place:e.place,time:e.finished,total:n.length}),this._showResults()}e.finished!==null&&this._showResults(!0)}}}myProgress(){let t=this.world.track,e=t.s[this.state.idx];return this.lap.start===null?e-t.length:this.lap.count*t.length+e}standings(){let t=this.race,e=this.world.track.length,n=[{name:this.cb.playerName?.()||"Du",me:!0,prog:this.myProgress(),fin:t?.finished??null}];for(let s of this.bots)n.push({name:s.name,prog:s.D,fin:s.finished});for(let s of this.remotes.values())t?.online&&s.data.raceId===t.raceId&&n.push({name:s.name,prog:s.data.prog??-e,fin:s.data.fin??null});return n.sort((s,r)=>s.fin!==null&&r.fin!==null?s.fin-r.fin:s.fin!==null?-1:r.fin!==null?1:r.prog-s.prog),n}_showLevel(t){let e=this.race;Vt("race-results").classList.remove("hidden"),Vt("race-results-title").textContent=t?`\u{1F389} Level ${e.level} geschafft!`:"\u23F1\uFE0F Zeit abgelaufen!",Vt("race-results-list").innerHTML=t?`<div class="stars">${"\u2605".repeat(e.stars)}<span>${"\u2605".repeat(3-e.stars)}</span></div>
         <div class="rr"><span>\u23F1\uFE0F</span><b>Deine Zeit</b><em>${qe(e.finished)}</em></div>
         <div class="rr"><span>\u{1F3AF}</span><b>Zeitlimit</b><em>${qe(e.limit)}</em></div>
         <div class="rr me"><span>\u{1FA99}</span><b>Belohnung</b><em>+${Fe(e.prize)}</em></div>`:`<p class="muted">Du hattest ${qe(e.limit)} f\xFCr eine Runde. Versuch's nochmal \u2013 oder nimm ein schnelleres Fahrzeug!</p>`,Vt("rr-next").classList.toggle("hidden",!t||!this.cb.hasNextLevel?.(e.level)),Vt("rr-retry").classList.remove("hidden"),Vt("rr-continue").classList.add("hidden")}_showResults(t=!1){let e=Vt("race-results");if(t||(e.classList.remove("hidden"),Vt("rr-next").classList.add("hidden"),Vt("rr-retry").classList.add("hidden"),Vt("rr-continue").classList.remove("hidden")),t&&(this._resT=(this._resT||0)+1)%15)return;let n=this.standings();Vt("race-results-list").innerHTML=n.map((s,r)=>`<div class="rr ${s.me?"me":""}"><span>${r+1}.</span><b></b><em>${s.fin!==null?qe(s.fin):"f\xE4hrt noch \u2026"}</em></div>`).join(""),[...Vt("race-results-list").querySelectorAll("b")].forEach((s,r)=>{s.textContent=n[r].name}),Vt("race-results-title").textContent=this.race.place?`Platz ${this.race.place} von ${n.length}`:"Ergebnis"}_bots(t){if(!this.bots.length)return;let e=this.world.track,n=e.length,s=e.N,r=this.race,a=r&&r.phase!=="countdown";for(let o of this.bots){let c=o.phys,l=o.spec,d=(o.D%n+n)%n/n*s,f=Math.floor(d)%s,m=(f+1)%s,g=d-Math.floor(d),x=Math.ceil((o.v*1.6+25)/(n/s)),p=1e-4;for(let T=0;T<x;T+=2)p=Math.max(p,Math.abs(e.curv[(f+T)%s]));let u=Math.min(l.grip*this.world.gripMul,l.type==="car"?9:Math.tan((l.lean||45)*Math.PI/180))*.9*o.skill,v=Math.sqrt(u*Yn/p),_=Math.min(c.vmax*o.skill,v);o.finished!==null&&(_*=.6),a||(_=0);let y;o.v<_?y=Math.min(c.P/(c.m*Math.max(o.v,3)),l.grip*Yn*.7)-.6*c.cda*o.v*o.v/c.m:y=-Math.min(l.brake*.85,(o.v-_)*3+.5),o.v=Math.max(0,o.v+y*t),o.D+=o.v*t,r&&o.finished===null&&o.D>=r.laps*n&&(o.finished=this.time-r.t0),Math.random()<t*.15&&(o.laneT=(Math.random()-.5)*(ve*1.1)),o.lat=_e(o.lat,o.laneT,.6,t);let A=e.px[f]+(e.px[m]-e.px[f])*g,C=e.pz[f]+(e.pz[m]-e.pz[f])*g,R=e.tx[f]+(e.tx[m]-e.tx[f])*g,I=e.tz[f]+(e.tz[m]-e.tz[f])*g;o.x=A-I*o.lat,o.z=C+R*o.lat,o.h=Math.atan2(R,I);let S=e.curv[f],M=o.rig.isCar?-tn(o.v*o.v*S/Yn,-1,1)*.05:Math.atan(o.v*o.v*S/Yn);o.lean=_e(o.lean,M,6,t),o.steer=_e(o.steer,tn(S*(o.rig.isCar?3:1.5),-.5,.5),6,t),lh(o.rig,o.x,o.z,o.h,o.lean,0,o.steer,o.v,t,_>o.v?1:0)}}setRemotes(t){let e=new Set;for(let n of t){if(n.trk!==this.trackId||n.st!=="ride")continue;let s=be[n.v];if(!s)continue;e.add(n.peer);let r=this.remotes.get(n.peer);if(r&&r.spec.id!==s.id&&(this.scene.remove(r.rig.root),r.rig.model.dispose(),r=null),!r){let a=ch(s,!1),o=Hd(n.name,"#ffd34d");o.position.y=a.isCar?2.3:2.4,a.root.add(o),this.scene.add(a.root),r={peer:n.peer,spec:s,rig:a,name:n.name,x:n.x,z:n.z,h:n.h,lean:0,data:n,recv:performance.now()},this.remotes.set(n.peer,r)}r.data!==n&&(r.data=n,r.recv=performance.now()),r.name=n.name}for(let[n,s]of this.remotes)e.has(n)||(this.scene.remove(s.rig.root),s.rig.model.dispose(),this.remotes.delete(n))}_remotes(t){let e=performance.now();for(let n of this.remotes.values()){let s=n.data,r=Math.min(.5,(e-n.recv)/1e3),a=s.x+Math.sin(s.h)*s.s*r,o=s.z+Math.cos(s.h)*s.s*r;Math.hypot(a-n.x,o-n.z)>30&&(n.x=a,n.z=o,n.h=s.h),n.x=_e(n.x,a,12,t),n.z=_e(n.z,o,12,t);let c=s.h-n.h;for(;c>Math.PI;)c-=2*Math.PI;for(;c<-Math.PI;)c+=2*Math.PI;n.h+=c*Math.min(1,t*12),n.lean=_e(n.lean,s.l||0,10,t),lh(n.rig,n.x,n.z,n.h,n.lean,s.p||0,s.st2||0,s.s||0,t,1)}}publicState(){let t=this.state,e=this.race,n=s=>Math.round(s*100)/100;return{x:n(t.x),z:n(t.z),h:n(t.heading),l:n(this.leanG.rotation.z),p:n(t.pitch),s:n(t.v),st2:n(t.steer),trk:this.trackId,prog:Math.round(this.myProgress()),raceId:e?.online?e.raceId:null,fin:e?.online&&e.finished!==null?n(e.finished):null}}_bindInput(){this._kd=e=>{["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(e.code)&&e.preventDefault(),!e.repeat&&e.target?.tagName!=="INPUT"&&(this.keys.add(e.code),e.code==="KeyC"&&this.cycleCamera(),e.code==="KeyV"&&this.toggleWorldView(),e.code==="KeyX"&&this.resetView(),e.code==="KeyR"&&!this.locked&&(this.resetToTrack(),this.toast("Zur\xFCck auf die Strecke")),e.code==="KeyM"&&this.toggleMute(),(e.code==="Escape"||e.code==="KeyP")&&this.cb.onPause?.())},this._ku=e=>this.keys.delete(e.code),addEventListener("keydown",this._kd),addEventListener("keyup",this._ku),this._blur=()=>this.keys.clear(),addEventListener("blur",this._blur);let t=this.renderer.domElement;this._drag=null,this._pd=e=>{e.button!==void 0&&e.button>2||(this._drag={x:e.clientX,y:e.clientY,id:e.pointerId})},this._pm=e=>{let n=this._drag;if(!n||n.id!==e.pointerId)return;let s=this.orbit;s.yaw-=(e.clientX-n.x)*.006,s.pitch=tn(s.pitch+(e.clientY-n.y)*.005,-.35,1.45),s.idle=0,n.x=e.clientX,n.y=e.clientY},this._pu=e=>{this._drag&&this._drag.id===e.pointerId&&(this._drag=null)},this._wh=e=>{e.preventDefault();let n=this.orbit;n.zoom=tn(n.zoom*Math.exp(e.deltaY*.0012),.45,n.world?4:80),n.idle=0},t.addEventListener("pointerdown",this._pd),addEventListener("pointermove",this._pm),addEventListener("pointerup",this._pu),addEventListener("pointercancel",this._pu),t.addEventListener("wheel",this._wh,{passive:!1}),this.touch={},this._touchHandlers=[],document.querySelectorAll("[data-touch]").forEach(e=>{let n=e.dataset.touch,s=a=>{a.preventDefault(),this.touch[n]=1,e.classList.add("on")},r=a=>{a.preventDefault(),this.touch[n]=0,e.classList.remove("on")};e.addEventListener("pointerdown",s),e.addEventListener("pointerup",r),e.addEventListener("pointerleave",r),e.addEventListener("pointercancel",r),this._touchHandlers.push([e,s,r])})}_readInput(t){let e=this.keys,n=this.touch,s=e.has("KeyW")||e.has("ArrowUp")||n.gas?1:0,r=e.has("KeyS")||e.has("ArrowDown")||n.brake?1:0,a=(e.has("KeyD")||e.has("ArrowRight")||n.right?1:0)-(e.has("KeyA")||e.has("ArrowLeft")||n.left?1:0),o=e.has("Space")?1:0,c=e.has("ShiftLeft")||e.has("ShiftRight")||n.wheelie?1:0,l=navigator.getGamepads?.()[0];if(l){let d=l.axes[0]||0;Math.abs(d)>.12&&(a=d),s=Math.max(s,l.buttons[7]?.value||0,l.buttons[0]?.pressed?1:0),r=Math.max(r,l.buttons[6]?.value||0),l.buttons[1]?.pressed&&(o=1),l.buttons[5]?.pressed&&(c=1)}this.locked&&(s=0,r=1,a=0);let h=this.input;h.gas=_e(h.gas,s,10,t),h.brake=_e(h.brake,r,12,t),h.steer=_e(h.steer,a,a===0?7:this.isCar?3.5:4.5,t),h.rear=o,h.wheelie=c}toggleWorldView(){let t=this.orbit;t.world=!t.world,t.zoom=1,t.pitch=0,t.yaw=0,this.toast(t.world?"\u{1F30D} Weltansicht \u2013 ziehen zum Drehen, Mausrad zum Zoomen (V zur\xFCck)":"Fahransicht",2500)}resetView(){let t=this.orbit;t.yaw=0,t.pitch=0,t.zoom=1,t.world=!1,this.toast("Kamera zur\xFCckgesetzt")}cycleCamera(){this.orbit.yaw=0,this.orbit.pitch=0,this.orbit.zoom=1,this.orbit.world=!1,this.camMode=(this.camMode+1)%3,this.cb.onSetting?.("camera",this.camMode),this.toast(["Kamera: Verfolger","Kamera: Nah",this.isCar?"Kamera: Cockpit":"Kamera: Helm"][this.camMode])}toggleMute(){this.audio&&(this.audio.setMuted(!this.audio.muted),this.cb.onSetting?.("muted",this.audio.muted),this.toast(this.audio.muted?"Ton aus":"Ton an"))}_physics(t){let e=this.state,n=this.phys,s=this.input,r=this.spec,a=this.world;e.crashT>0&&(e.crashT-=t,e.v=_e(e.v,0,3,t),e.crashT<=0&&this.resetToTrack(),s.gas=0);let o=a.nearest(e.x,e.z,e.idx);e.idx=o.index,e.lateral=o.lateral,e.offroad=o.dist>ve+1.1;let c=e.offroad?.55+r.offroad*.45:1-r.offroad*.12,l=r.grip*c*a.gripMul;e.shiftT=Math.max(0,e.shiftT-t);let h=e.v,d=e.shiftT>0?.1:s.gas;e.throttle=d;let f=0;h>=-.1&&(f+=Math.min(n.P*d/Math.max(h,2.5),l*Yn*n.m*n.tractionShare));let m=e.offroad?(1-r.offroad)*.09+.02:0;f-=Math.sign(h)*(.5*1.2*n.cda*h*h+(n.crr+m)*n.m*Yn),d<.05&&(f-=Math.sign(h)*n.m*(r.type==="bicycle"?.05:.55));let g=s.brake*r.brake*Math.min(1,l)+s.rear*(this.isCar?3:4.2),x=f/n.m;if(h>.2?x-=g:s.brake>.5&&s.gas<.1&&!this.locked?x=(-(this.isCar?5:2.2)-h)*2:h<0&&s.brake<.5&&s.gas<.1&&(x=-h*3),e.offroad){let M=(55+r.offroad*110)/3.6*(r.type==="bicycle"?.5:1);e.v>M&&(x=Math.min(x,-(2+(e.v-M)*.35)*(1-r.offroad*.5)))}e.acc=_e(e.acc,x,4,t),e.v+=x*t,s.brake>.5&&s.gas<.1?e.v=Math.max(e.v,this.isCar?-5:-2.2):e.v<0&&h>=0&&(e.v=0),(this.locked||Math.abs(e.v)<1e-4)&&(e.v=this.locked||e.v<0&&s.gas>.1?0:e.v);let p=n.gearTop,u=r.classId==="cruiser"||r.classId==="chopper"?900:1100;if(r.gears===1){e.gear=1;let M=u+(r.redline-u)*tn(.3+Math.abs(e.v)/n.vmax*.6+d*.15,0,1);e.rpm=_e(e.rpm,M,6,t)}else{e.gear<r.gears&&e.v>p[e.gear-1]*.96?(e.gear++,e.shiftT=this.isCar?.15:.12):e.gear>1&&e.v<p[e.gear-2]*.62&&(e.gear--,e.shiftT=.08);let M=tn(Math.abs(e.v)/p[e.gear-1],0,1.02),T=u+(r.redline-u)*M;e.gear===1&&e.v<4&&(T=Math.max(T,u+d*(r.redline-u)*.45)),e.rpm=_e(e.rpm,T,14,t)}let v=Math.abs(e.v);if(this.isCar){let M=.6/(1+v*v/300);e.steer=_e(e.steer,s.steer*M,8,t);let T=e.v*Math.tan(e.steer)/this.model.dims.W,F=l*Yn*(s.rear?.75:1)/Math.max(v,1),O=Math.abs(T)>F;O&&(T=Math.sign(T)*F),s.rear&&v>8&&(T*=1.35),e.yaw=_e(e.yaw,T,9,t),e.heading-=e.yaw*t;let k=e.v*e.yaw;e.lean=_e(e.lean,tn(-k/Yn,-1.2,1.2)*.06,6,t),e.pitch=_e(e.pitch,tn(e.acc/Yn,-1,1)*.025,6,t),e.drift=O||s.rear&&v>8}else{let M=Math.atan(l*1.05),T=Math.min(n.maxLean,M)*Dn(.5,9,v);e.lean=_e(e.lean,s.steer*T,n.leanRate,t);let F=Yn*Math.tan(e.lean)/Math.max(v,3),O=s.steer*.55*(1-Dn(2,12,v)),k=e.v*Math.tan(O)/this.model.dims.W;e.heading-=(F*Dn(.5,6,v)+k)*t,e.steer=_e(e.steer,O+s.steer*.05,10,t);let Y=r.ps/(r.kg+80),W=e.v>.8&&e.crashT<=0,G=-6*e.pitch-2.6*e.pitchV;if(s.wheelie&&W){let D=.34+Math.min(.22,Y*.6)+s.gas*.12;G+=9*D+(e.pitch<.05?4:0)}s.brake>.5&&(G-=6),e.pitchV+=G*t,e.pitch+=e.pitchV*t,e.pitch<0&&(e.pitch=0,e.pitchV=Math.max(0,e.pitchV)),e.pitch>.95&&(e.pitch=.95,e.pitchV=Math.min(0,e.pitchV)),e.wheelieT=e.pitch>.22?(e.wheelieT||0)+t:0,e.offroad&&v>16&&Math.abs(e.lean)>M*.98&&r.offroad<.5&&Math.random()<t*.6&&this.crash()}let _=Math.sin(e.heading),y=Math.cos(e.heading),A=e.x+_*e.v*t,C=e.z+y*e.v*t,R=this.isCar?1.1:.6,I=a.collide(A,C,R);if(I)if(Math.abs(e.v)>9)this.crash();else{e.v*=-.25;let M=e.x-I.x,T=e.z-I.z,F=Math.hypot(M,T)||1;e.x=I.x+M/F*(I.r+R+.02),e.z=I.z+T/F*(I.r+R+.02)}else e.x=A,e.z=C;let S=Math.hypot(e.x,e.z);S>a.worldR&&(e.x*=a.worldR/S,e.z*=a.worldR/S,e.v*=.5,this.toast("Ende der Welt \u2013 dreh um!")),this.distance+=Math.abs(e.v)*t,this.topSpeed=Math.max(this.topSpeed,e.v*3.6)}crash(){this.state.crashT>0||(this.state.crashT=this.isCar?1.2:1.6,this.state.v*=this.isCar?-.15:.3,this.audio?.crash(),this.toast(this.isCar?"\u{1F4A5} Crash! Zur\xFCck auf die Strecke \u2026":"\u{1F4A5} Sturz! Zur\xFCck auf die Strecke \u2026",1600))}_scoring(t){let e=this.state,n=this.world,s=n.updateCoins(t,this.time,e.x,e.z);if(s){let o=this.addCoins(s*10);this.audio?.coin(),this.popup(`+${o} \u{1FA99}`)}e.crashT<=0&&(this.distAcc+=Math.abs(e.v)*t,this.distAcc>=100&&(this.distAcc-=100,this.addCoins(2)),e.v*3.6>150&&(this.speedAcc+=t*(e.v*3.6>250?2:1),this.speedAcc>=1&&(this.speedAcc-=1,this.addCoins(1))),e.pitch>.22&&(this.wheelieAcc+=t,this.wheelieAcc>=1&&(this.wheelieAcc-=1,this.popup(`Wheelie! +${this.addCoins(3)} \u{1FA99}`))),this.isCar&&e.drift&&Math.abs(e.v)>12&&(this.wheelieAcc+=t,this.wheelieAcc>=1&&(this.wheelieAcc-=1,this.popup(`Drift! +${this.addCoins(3)} \u{1FA99}`))));let r=n.track.N,a=Math.floor(e.idx/r*4);if(this.lap.start!==null&&a>0&&this.lap.cps.add(a),this.prevIdx!==void 0&&this.prevIdx>r*.9&&e.idx<r*.1&&e.v>0){if(this.lap.start!==null&&this.lap.cps.size>=3){let c=this.time-this.lap.start;this.lap.count++,this.lap.last=c;let l=150,h=`Runde ${this.lap.count}: ${qe(c)}`;c<this.lap.best&&(this.lap.best=c,l+=250,h+=" \u2013 Bestzeit!",this.cb.onBestLap?.(c,this.trackId)),l=this.addCoins(l),this.toast(`\u{1F3C1} ${h}  +${l} \u{1FA99}`,3e3)}(this.lap.start===null||this.lap.cps.size>=3)&&(this.lap.start=this.time,this.lap.cps.clear())}this.prevIdx=e.idx}addCoins(t){return t=Math.round(t*(this.settings.coinMult||1)),this.earned+=t,this.cb.onCoins?.(t),t}_camera(t){let e=this.state,n=this.camera,s=this.orbit,r=Math.sin(e.heading),a=Math.cos(e.heading),o=tn(Math.abs(e.v)/70,0,1);s.idle+=t,!this._drag&&!s.world&&s.idle>2.5&&Math.abs(e.v)>2&&(s.yaw=_e(s.yaw,0,1.6,t),s.pitch=_e(s.pitch,0,1.6,t)),this.keys.has("KeyQ")&&(s.yaw+=t*1.8,s.idle=0),this.keys.has("KeyE")&&(s.yaw-=t*1.8,s.idle=0);let c=this.model.riderHead,l=this.scene.fog;if(s.world){c&&(c.visible=!0);let C=this.world.flatR*1.25*s.zoom,R=tn(.95+s.pitch*.6,.25,1.5),I=s.yaw+Math.PI*.25;n.fov=_e(n.fov,55,4,t),n.updateProjectionMatrix(),n.position.set(Math.sin(I)*Math.cos(R)*C,Math.sin(R)*C+20,Math.cos(I)*Math.cos(R)*C),n.lookAt(0,0,0),l&&this.baseFog&&(l.density=this.baseFog*.15);let S=C*.012;this.beacon.visible=!0,this.beacon.scale.setScalar(S),this.beacon.position.set(e.x,3+S*1.4+Math.sin(this.time*4)*S*.3,e.z),this.camInit=!1;return}if(this.beacon.visible=!1,l&&this.baseFog&&(l.density=this.baseFog/Math.max(1,Math.sqrt(s.zoom))),this.fov=_e(this.fov,(this.camMode===2?70:60)+o*16,3,t),n.fov=this.fov,n.updateProjectionMatrix(),this.camMode===2&&c){this.root.updateMatrixWorld(!0);let y=new U(0,this.isCar?.02:.05,this.isCar?.05:.1);c.localToWorld(y),n.position.copy(y),n.rotation.set(-.08+e.pitch*.8-s.pitch*.8,e.heading+Math.PI+s.yaw,e.lean*(this.isCar?.5:.75),"YXZ"),c.visible=!1;return}c&&(c.visible=!0);let h=this.isCar?this.model.dims.L||4.5:0,d=this.camMode===0?(this.isCar?4+h:5.6)+o*1.4:(this.isCar?2.5+h*.75:3.6)+o*.6,f=this.camMode===0?this.isCar?2.7:2.1:this.isCar?2:1.55,m=(this.isCar?1.1:.95)+e.pitch*.6;if(Math.abs(s.yaw)>.02||Math.abs(s.pitch)>.02||Math.abs(s.zoom-1)>.02){let y=Math.hypot(d,f-m)*s.zoom,A=tn(Math.atan2(f-m,d)+s.pitch,-.12,1.5),C=e.heading+Math.PI+s.yaw;n.position.set(e.x+Math.sin(C)*Math.cos(A)*y,m+Math.sin(A)*y,e.z+Math.cos(C)*Math.cos(A)*y);let R=this.world.heightAt(n.position.x,n.position.z)+.6;n.position.y<R&&(n.position.y=R),n.lookAt(e.x,m,e.z),this.camPos.copy(n.position);return}let x=new U(e.x-r*d,f,e.z-a*d);this.camInit||(this.camPos.copy(x),this.camInit=!0),this.camPos.x=_e(this.camPos.x,x.x,6,t),this.camPos.z=_e(this.camPos.z,x.z,6,t),this.camPos.y=_e(this.camPos.y,x.y,4,t);let p=this.camPos.x-e.x,u=this.camPos.z-e.z,v=Math.hypot(p,u);v>d*1.3&&(this.camPos.x=e.x+p/v*d*1.3,this.camPos.z=e.z+u/v*d*1.3),n.position.copy(this.camPos);let _=(e.offroad?.03*(1-this.spec.offroad*.7)*Math.min(1,Math.abs(e.v)/15):0)+o*o*.006;n.position.x+=(Math.random()-.5)*_,n.position.y+=(Math.random()-.5)*_,n.lookAt(e.x+r*2.5,m,e.z+a*2.5),this.isCar||n.rotateZ(e.lean*.18)}_visual(t){let e=this.state;lh(this.rig,e.x,e.z,e.heading,e.lean,e.pitch,e.steer,e.v,t,e.throttle),e.offroad&&Math.abs(e.v)>2&&(this.root.position.y=Math.sin(this.time*40)*.012*(1-this.spec.offroad*.6)),e.crashT>0&&!this.isCar&&(this.leanG.rotation.z=Math.sign(e.lean||1)*Math.min(1.25,(1.6-e.crashT)*3)),this.world.follow(e.x+Math.sin(e.heading)*20,e.z+Math.cos(e.heading)*20)}_hud(t){if(this._hudTick+=t,this._hudTick<1/20)return;this._hudTick=0;let e=this.state,n=this.spec,s=Math.abs(e.v)*3.6;Vt("hud-speed").textContent=Math.round(s);let r=n.electric||n.type==="bicycle";Vt("hud-gear").textContent=e.v<-.3?"R":n.type==="bicycle"&&!n.electric?"\u{1F6B2}":r?"E":n.gears===1?"A":s<2&&e.throttle<.05?"N":e.gear;let a=r?e.throttle:tn(e.rpm/n.redline,0,1);if(Vt("hud-rpm-fill").style.width=(a*100).toFixed(1)+"%",Vt("hud-rpm-fill").classList.toggle("red",a>.9),Vt("hud-rpm").textContent=r?Math.round(e.throttle*100)+" %":Math.round(e.rpm/100)*100+" U/min",Vt("hud-coins").textContent="+"+Fe(this.earned),Vt("hud-lap").textContent=this.lap.start!==null?qe(this.time-this.lap.start):"--:--.---",Vt("hud-best").textContent=qe(this.lap.best),Vt("hud-last").textContent=qe(this.lap.last),Vt("hud-dist").textContent=(this.distance/1e3).toFixed(2)+" km",Vt("hud-lean").textContent=this.isCar?e.drift?"Drift!":"\u2013":Math.round(Math.abs(e.lean)*180/Math.PI)+"\xB0",Vt("hud-lean-label").textContent=this.isCar?"Grip":"Schr\xE4glage",Vt("hud-surface").textContent=e.offroad?"Gel\xE4nde":"Asphalt",Vt("hud-surface").classList.toggle("warn",e.offroad),this.race?.level){let o=this.race;Vt("hud-pos").textContent=o.level;let c=o.t0===null?o.limit:o.finished!==null?o.limit-o.finished:Math.max(0,o.limit-(this.time-o.t0));Vt("hud-racelap").textContent=qe(c).replace(/\d\d$/,""),Vt("hud-racelap").classList.toggle("warn",c<10),Vt("hud-standings").innerHTML=`<div><span>\u2605</span><b>${qe(o.limit*.62)}</b></div><div><span>\u2605\u2605</span><b>${qe(o.limit*.8)}</b></div>`}else if(this.race){let o=this.standings(),c=o.findIndex(h=>h.me);Vt("hud-pos").textContent=`${c+1}/${o.length}`,Vt("hud-racelap").textContent=`${Math.min(this.race.laps,this.lap.count+(this.lap.start!==null?1:0))}/${this.race.laps}`;let l=Vt("hud-standings");l.innerHTML=o.slice(0,8).map((h,d)=>`<div class="${h.me?"me":""}"><span>${d+1}</span><b></b>${h.fin!==null?"\u{1F3C1}":""}</div>`).join(""),[...l.querySelectorAll("b")].forEach((h,d)=>{h.textContent=o[d].name})}this._drawMinimap()}_buildMinimap(){let e=Vt("minimap").width,n=this.world.track,s=1/0,r=-1/0,a=1/0,o=-1/0;for(let x=0;x<n.N;x++)s=Math.min(s,n.px[x]),r=Math.max(r,n.px[x]),a=Math.min(a,n.pz[x]),o=Math.max(o,n.pz[x]);let c=16,l=(e-c*2)/Math.max(r-s,o-a);this.mm={sc:l,ox:c-s*l+(e-c*2-(r-s)*l)/2,oz:c-a*l+(e-c*2-(o-a)*l)/2};let h=document.createElement("canvas");h.width=h.height=e;let d=h.getContext("2d");d.lineJoin="round";let f=()=>{d.beginPath();for(let x=0;x<=n.N;x++){let p=x%n.N,u=n.px[p]*l+this.mm.ox,v=n.pz[p]*l+this.mm.oz;x?d.lineTo(u,v):d.moveTo(u,v)}};f(),d.strokeStyle="rgba(0,0,0,0.6)",d.lineWidth=8,d.stroke(),f(),d.strokeStyle="#e8e8e8",d.lineWidth=4,d.stroke();let m=n.px[0]*l+this.mm.ox,g=n.pz[0]*l+this.mm.oz;d.fillStyle="#ff6a1a",d.fillRect(m-4,g-4,8,8),this.mmBg=h}_drawMinimap(){let t=Vt("minimap"),e=t.getContext("2d"),n=this.state,s=this.mm;e.clearRect(0,0,t.width,t.height),e.drawImage(this.mmBg,0,0),e.fillStyle="#f5c300";for(let c of this.world.coins)c.active&&e.fillRect(c.x*s.sc+s.ox-1,c.z*s.sc+s.oz-1,2,2);let r=(c,l,h)=>{e.fillStyle=h,e.beginPath(),e.arc(c*s.sc+s.ox,l*s.sc+s.oz,4,0,7),e.fill(),e.strokeStyle="#000",e.lineWidth=1,e.stroke()};for(let c of this.bots)r(c.x,c.z,"#4da3ff");for(let c of this.remotes.values())r(c.x,c.z,"#ffd34d");let a=n.x*s.sc+s.ox,o=n.z*s.sc+s.oz;e.save(),e.translate(a,o),e.rotate(-n.heading+Math.PI),e.fillStyle="#ff3b30",e.strokeStyle="#fff",e.lineWidth=1.5,e.beginPath(),e.moveTo(0,-8),e.lineTo(5.5,6),e.lineTo(0,3),e.lineTo(-5.5,6),e.closePath(),e.fill(),e.stroke(),e.restore()}toast(t,e=1800){let n=Vt("hud-toast");n.textContent=t,n.classList.add("show"),clearTimeout(this._toastT),this._toastT=setTimeout(()=>n.classList.remove("show"),e)}popup(t){let e=document.createElement("div");e.className="coin-pop",e.textContent=t,Vt("hud").appendChild(e),setTimeout(()=>e.remove(),1100)}update(t){if(this.paused){this.audio?.update(this.state.rpm*.5,0,0,!1);return}this.time+=t,this._readInput(t);let e=Math.ceil(t/(1/120));for(let n=0;n<e;n++)this._physics(t/e);this._raceUpdate(t),this._scoring(t),this._visual(t),this._bots(t),this._remotes(t),this._camera(t),this._hud(t),this.audio?.update(this.state.rpm,this.state.throttle,Math.abs(this.state.v),this.state.offroad)}render(){this.renderer.render(this.scene,this.camera)}resize(t,e){this.camera.aspect=t/e,this.camera.updateProjectionMatrix()}summary(){return{earned:this.earned,distance:this.distance,laps:this.lap.count,best:this.lap.best,topSpeed:this.topSpeed,race:this.race&&this.race.place?{place:this.race.place,total:this.standings().length}:null}}dispose(){removeEventListener("keydown",this._kd),removeEventListener("keyup",this._ku),removeEventListener("blur",this._blur);let t=this.renderer.domElement;t.removeEventListener("pointerdown",this._pd),t.removeEventListener("wheel",this._wh),removeEventListener("pointermove",this._pm),removeEventListener("pointerup",this._pu),removeEventListener("pointercancel",this._pu),this._touchHandlers.forEach(([e,n,s])=>{e.removeEventListener("pointerdown",n),e.removeEventListener("pointerup",s),e.removeEventListener("pointerleave",s),e.removeEventListener("pointercancel",s),e.classList.remove("on")}),clearTimeout(this._toastT),Vt("hud-countdown").textContent="",this.audio?.stop(),this.world.dispose()}};var hi,Qi,Ks,Br=new Map,hh=[],uh=!1;function hv(){hi=new ks({antialias:!0,alpha:!0,preserveDrawingBuffer:!0}),hi.setSize(360,225,!1),hi.setPixelRatio(1),hi.toneMapping=Fr,hi.outputColorSpace=Ie,Qi=new Pn;let i=new Vn(hi);Qi.environment=i.fromScene(new qs,.04).texture,Qi.environmentIntensity=.8;let t=new Vs(16777215,2.2);t.position.set(3,5,4),Qi.add(t,new Ci(16777215,3355443,.6)),Ks=new De(30,360/225,.1,50),Ks.position.set(3.6,1.45,3.2),Ks.lookAt(0,.62,0)}function Vd(i,t){if(Br.has(i.id)){t(Br.get(i.id));return}hh.push({spec:i,cb:t}),uh||(uh=!0,setTimeout(dh,30))}function dh(){if(!hh.length){uh=!1;return}hi||hv();let{spec:i,cb:t}=hh.shift();if(Br.has(i.id)){t(Br.get(i.id)),setTimeout(dh,0);return}let e=$s(i,{rider:!1});e.group.rotation.y=-.15;let n=new fn().setFromObject(e.group),s=n.getCenter(new U);e.group.position.x-=s.x*.5,e.group.position.z-=s.z;let r=n.getSize(new U),a=Math.max(1,Math.max(r.z,r.y*1.6)/2.2);Ks.position.set(3.6*a,1.45*a,3.2*a),Ks.lookAt(0,r.y*.45,0),Qi.add(e.group),hi.render(Qi,Ks);let o=hi.domElement.toDataURL("image/png");Qi.remove(e.group),e.dispose(),Br.set(i.id,o),t(o),setTimeout(dh,16)}var Gd="motosim.v1";function uv(){try{return JSON.parse(localStorage.getItem(Gd))||{users:{},session:null}}catch{return{users:{},session:null}}}var Oe=uv();function js(){try{localStorage.setItem(Gd,JSON.stringify(Oe))}catch{}}async function dv(i,t){let e=new TextEncoder().encode(t+":"+i);if(crypto?.subtle){let r=await crypto.subtle.digest("SHA-256",e);return[...new Uint8Array(r)].map(a=>a.toString(16).padStart(2,"0")).join("")}let n=3735928559,s=1103547991;for(let r of e)n=Math.imul(n^r,2654435761),s=Math.imul(s^r,1597334677);return(s>>>0).toString(16)+(n>>>0).toString(16)}var fh=()=>new Date().toISOString().slice(0,10),Wd=i=>i.trim().toLowerCase(),So="lassepro",fv=["0f2437acaea9488cb2fbb68d50be08a2eddd7cc392e6ba833f6f1c96771748c7","91d67cde94f4ac3e"];function Xd(i){return{name:i,coins:Oe.config?.startCoins??1500,owned:[0],selected:0,lastBonus:fh(),created:Date.now(),stats:{distance:0,earned:0,rides:0,topSpeed:0,bestLap:null},settings:{time:"day",quality:"high",camera:0,muted:!1}}}async function qd(i,t){if(i=i.trim(),i.length<1||i.length>16)throw new Error("Der Name muss 1\u201316 Zeichen lang sein.");let e=Wd(i);if(e===So&&!fv.includes(await dv(t,"motosim-admin")))throw new Error("Falsches Passwort f\xFCr dieses Konto.");let n=!1;Oe.users[e]||(Oe.users[e]=Xd(e===So?"Lassepro":i),n=!0);let s=Oe.users[e];Oe.session=e;let r=n?0:Jd(s);return js(),{user:s,bonus:r,isNew:n}}var Qs=i=>!!i&&Wd(i.name)===So;function tr(){return Oe.config??={coinMult:1,startCoins:1500},Oe.config}function Yd(){return Object.entries(Oe.users).map(([i,t])=>({key:i,...t}))}function ph(i){return Oe.users[i]}function $d(i){i!==So&&(delete Oe.users[i],Oe.session===i&&(Oe.session=null),js())}function Zd(i){let t=Oe.users[i];t&&(Oe.users[i]={...Xd(t.name),coins:tr().startCoins},js())}function Jd(i){return i.lastBonus!==fh()?(i.lastBonus=fh(),i.coins+=500,500):0}function Kd(){let i=Oe.session&&Oe.users[Oe.session];if(!i)return null;let t=Jd(i);return js(),{user:i,bonus:t}}function jd(){Oe.session=null,js()}function bn(){js()}function Qd(){return Object.values(Oe.users).map(i=>i.name)}var nt=i=>document.getElementById(i),Le=(i,t=!0)=>nt(i).classList.toggle("show",t),Je=new ks({antialias:!0,powerPreference:"high-performance"});Je.setPixelRatio(Math.min(devicePixelRatio,2));Je.setSize(innerWidth,innerHeight);Je.shadowMap.enabled=!0;Je.shadowMap.type=Fl;Je.toneMapping=Fr;Je.outputColorSpace=Ie;nt("app").appendChild(Je.domElement);var mn=new vo(Je);mn.active=!0;var me=null,is="login",lt=null,ns="garage",Di=0,Gr="all",ts="all",er=be.length,ee=new fo,es=i=>String(i).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Vr=!1;function Re(i,t=2200){let e=nt("toast");e.textContent=i,e.classList.add("show"),clearTimeout(Re.t),Re.t=setTimeout(()=>e.classList.remove("show"),t)}var tf=0;function Hr(){clearTimeout(tf),tf=setTimeout(bn,800)}function mh(){let i=nt("lobby-coins");i.textContent="\u{1FA99} "+Fe(lt.coins),i.classList.remove("bump"),i.offsetWidth,i.classList.add("bump")}nt("login-form").addEventListener("submit",async i=>{i.preventDefault();let t=nt("login-name").value,e=nt("login-pass").value;nt("login-error").textContent="";try{let n=await qd(t,e);Qs(n.user)?Re(`Willkommen, ${n.user.name}! Admin-Panel ist freigeschaltet. \u{1F6E0}\uFE0F`,3500):n.isNew?Re(`Willkommen, ${n.user.name}! Du hast ${Fe(n.user.coins)} \u{1FA99} Startguthaben.`,3500):Re(n.bonus?`Willkommen zur\xFCck! Tagesbonus: +${n.bonus} \u{1FA99}`:`Willkommen zur\xFCck, ${n.user.name}!`,3e3),gh(n.user)}catch(n){nt("login-error").textContent=n.message}});function sf(){is="login",lt=null,Le("lobby",!1),Le("hud",!1),Le("login"),nt("login-pass").value="";let i=Qd();i.length&&!nt("login-name").value&&(nt("login-name").value=i[i.length-1]),mn.setBike(be[Math.floor(Math.random()*be.length)])}nt("logout").addEventListener("click",()=>{jd(),sf()});function gh(i){lt=i,is="lobby",Le("login",!1),Le("hud",!1),Le("lobby"),nt("lobby-name").textContent=lt.name,nt("admin-btn").classList.toggle("hidden",!Qs(lt)),mh(),Di=lt.selected,mn.setBike(be[Di]),Je.setPixelRatio(Math.min(devicePixelRatio,2)),Je.setSize(innerWidth,innerHeight),lt.settings.track??="kart",lt.settings.mode??="level",lt.level??=1,lt.levelStars??={},lt.settings.levelSel??=lt.level,lt.stats.bestLaps??={},To("opt-time",lt.settings.time),To("opt-quality",lt.settings.quality),To("opt-mode",lt.settings.mode),nt("opt-track").value=lt.settings.track,xh(),ee.setMe({n:lt.name,v:lt.selected,st:"lobby"}),rf(ns),ir()}function To(i,t){nt(i).querySelectorAll("button").forEach(e=>e.classList.toggle("active",e.dataset.v===t))}for(let i of Ki){let t=document.createElement("option");t.value=i.id,t.textContent=`${i.name} \u2013 ${i.desc}`,nt("opt-track").appendChild(t),nt("net-track").appendChild(t.cloneNode(!0))}nt("opt-track").addEventListener("change",()=>{lt.settings.track=nt("opt-track").value,bn()});nt("opt-level").addEventListener("change",()=>{lt.settings.levelSel=+nt("opt-level").value,bn()});function xh(){let i=nt("opt-level");i.innerHTML="";for(let e=1;e<=Wn;e++){let n=uo(e),s=lt.levelStars[e]||0,r=document.createElement("option");r.value=e,r.disabled=e>lt.level,r.textContent=e>lt.level?`\u{1F512} Level ${e}`:`Level ${e} \u2013 ${n.desc} ${s?"\u2605".repeat(s)+"\u2606".repeat(3-s):""}`,i.appendChild(r)}lt.settings.levelSel=Math.min(lt.settings.levelSel||1,lt.level),i.value=lt.settings.levelSel;let t=lt.settings.mode==="level";i.classList.toggle("hidden",!t),nt("opt-track").classList.toggle("hidden",t),nt("opt-track-l").textContent=t?"Level":"Strecke"}for(let[i,t]of[["opt-time","time"],["opt-quality","quality"],["opt-mode","mode"]])nt(i).addEventListener("click",e=>{let n=e.target.closest("button");n&&(lt.settings[t]=n.dataset.v,To(i,n.dataset.v),bn(),t==="mode"&&xh())});document.querySelectorAll(".navbtn").forEach(i=>i.addEventListener("click",()=>rf(i.dataset.view)));function rf(i){if(!i||!lt)return;ns=i,document.querySelectorAll(".navbtn[data-view]").forEach(e=>e.classList.toggle("active",e.dataset.view===i)),nt("list-title").textContent=i==="garage"?`Deine Garage (${lt.owned.length}/${er})`:i==="shop"?"Fahrzeug-H\xE4ndler":i==="online"?"Online spielen":"Profil & Statistik";let t=i==="garage"||i==="shop";nt("shop-filters").classList.toggle("hidden",i!=="shop"),nt("class-chips").classList.toggle("hidden",!t),nt("cat-tabs").classList.toggle("hidden",!t),nt("bike-grid").classList.toggle("hidden",!t),nt("stats-view").classList.toggle("hidden",i!=="stats"),nt("online-view").classList.toggle("hidden",i!=="online"),i==="stats"?lf():i==="online"?Co():ui()}var Eo=nt("class-chips");function af(){if(Eo.innerHTML="",Eo.classList.toggle("none",ts==="all"),ts==="all")return;let i=[{id:"all",name:"Alle"},...md.filter(t=>ts==="all"||t.type===ts)];for(let t of i){let e=document.createElement("button");e.className="chip"+(t.id===Gr?" active":""),e.textContent=t.name,e.onclick=()=>{Gr=t.id,Eo.querySelectorAll(".chip").forEach(n=>n.classList.toggle("active",n===e)),ui()},Eo.appendChild(e)}}[{id:"all",name:"Alle",icon:"\u2728"},...eh].forEach(i=>{let t=document.createElement("button");t.className="cat"+(i.id==="all"?" active":""),t.textContent=`${i.icon} ${i.name}`,t.title=i.name,t.onclick=()=>{ts=i.id,Gr="all",nt("cat-tabs").querySelectorAll(".cat").forEach(e=>e.classList.toggle("active",e===t)),af(),ui()},nt("cat-tabs").appendChild(t)});af();nt("shop-search").addEventListener("input",()=>ui());nt("shop-sort").addEventListener("change",()=>ui());nt("shop-afford").addEventListener("change",()=>ui());var of=new IntersectionObserver(i=>{for(let t of i){if(!t.isIntersecting)continue;let e=t.target;of.unobserve(e);let n=be[+e.dataset.id];Vd(n,s=>{e.innerHTML=`<img alt="" src="${s}">`})}},{root:nt("bike-grid"),rootMargin:"200px"});function ui(){let i=nt("bike-grid");i.innerHTML="";let t=ns==="garage"?lt.owned.map(e=>be[e]):be.slice();if(ts!=="all"&&(t=t.filter(e=>e.type===ts)),Gr!=="all"&&(t=t.filter(e=>e.classId===Gr)),ns==="shop"){let e=nt("shop-search").value.trim().toLowerCase();e&&(t=t.filter(r=>(r.name+" "+r.className).toLowerCase().includes(e))),nt("shop-afford").checked&&(t=t.filter(r=>r.price<=lt.coins||lt.owned.includes(r.id)));let n=nt("shop-sort").value,s={price:(r,a)=>r.price-a.price,"price-d":(r,a)=>a.price-r.price,ps:(r,a)=>a.ps-r.ps,top:(r,a)=>a.top-r.top,name:(r,a)=>r.name.localeCompare(a.name)}[n];t.sort(s)}if(!t.length){i.innerHTML=`<div class="empty">${ns==="garage"?"Keine Fahrzeuge in dieser Klasse. Schau beim H\xE4ndler vorbei!":"Nichts gefunden."}</div>`;return}for(let e of t){let n=lt.owned.includes(e.id),s=document.createElement("div");s.className="card"+(e.id===Di?" sel":""),s.innerHTML=`
      ${n?`<div class="badge ${e.id===lt.selected?"on":""}">${e.id===lt.selected?"AKTIV":"IN BESITZ"}</div>`:""}
      <div class="thumb" data-id="${e.id}"><div class="ph"></div></div>
      <div class="info">
        <div class="nm">${e.name}</div>
        <div class="cl">${ho(e)} ${e.className} \xB7 ${ih(e).join(" ")} \xB7 ${e.top} km/h</div>
        <div class="meta"><span>${sh(e)}</span>${n?"<span>\u2713</span>":`<span class="price ${e.price>lt.coins?"no":""}">${e.price?Fe(e.price)+" \u{1FA99}":"Gratis"}</span>`}</div>
      </div>`,s.onclick=()=>{Di=e.id,Vr=!1,mn.setBike(e),i.querySelectorAll(".card").forEach(r=>r.classList.toggle("sel",r===s)),ir()},s.ondblclick=()=>{n&&cf(e.id)},i.appendChild(s),of.observe(s.querySelector(".thumb"))}}function ir(){let i=be[Di],t=lt.owned.includes(i.id);nt("d-class").textContent=`${ho(i)} ${i.className} \xB7 #${i.id+1} von ${er}`,nt("d-name").textContent=i.name,nt("d-swatch").style.background="#"+new Bt(i.color).getHexString(),nt("d-colorname").textContent=i.colorName;let e=nh(i),n=i.type==="bicycle"?i.electric?"mit E-Motor":"Muskelkraft":i.electric?"Elektro":i.gears===1?"Automatik":i.gears+" G\xE4nge";nt("d-specs").innerHTML=[ih(i),[i.top,"km/h max"],[e===null?"\u2013":e.toFixed(1)+" s","0\u2013100 km/h"],[i.kg,"kg"],[sh(i),i.type==="car"?"Motor":"Antrieb"],[i.type==="car"||!i.cylinders?i.electric?"\u26A1":i.gears===1?"A":i.gears:i.cylinders+" Zyl.",n]].map(([a,o])=>`<div class="spec"><b>${a}</b><span>${o}</span></div>`).join("");let s=gd(i);nt("d-bars").innerHTML=[["Beschleunigung",s.accel],["Topspeed",s.speed],["Handling",s.handling],["Bremsen",s.brakes],["Gel\xE4nde",s.offroad]].map(([a,o])=>`<div class="bar"><span>${a}</span><div class="track"><div class="fill" style="width:${o.toFixed(0)}%"></div></div><b>${o.toFixed(0)}</b></div>`).join("");let r=nt("d-action");r.disabled=!1,r.classList.remove("confirm"),nt("d-note").textContent="",t?i.id===lt.selected?(r.textContent="\u2713 Ausgew\xE4hlt",r.disabled=!0,nt("d-note").textContent="Mit diesem Fahrzeug f\xE4hrst du los."):r.textContent="Dieses Fahrzeug fahren":i.price>lt.coins?(r.textContent=`Kaufen \u2013 ${Fe(i.price)} \u{1FA99}`,r.disabled=!0,nt("d-note").textContent=`Dir fehlen noch ${Fe(i.price-lt.coins)} \u{1FA99} \u2013 fahr Runden und sammle M\xFCnzen!`):Vr?(r.textContent=`Ja, f\xFCr ${Fe(i.price)} \u{1FA99} kaufen!`,r.classList.add("confirm"),nt("d-note").textContent=`Danach hast du noch ${Fe(lt.coins-i.price)} \u{1FA99}.`):r.textContent=`Kaufen \u2013 ${Fe(i.price)} \u{1FA99}`,nt("go-bike").textContent="mit "+be[lt.selected].name}nt("d-action").addEventListener("click",()=>{let i=be[Di];if(lt.owned.includes(i.id)){cf(i.id);return}if(!(i.price>lt.coins)){if(!Vr){Vr=!0,ir();return}lt.coins-=i.price,lt.owned.push(i.id),lt.selected=i.id,ee.setMe({v:i.id}),Vr=!1,bn(),mh(),Re(`\u{1F389} Gl\xFCckwunsch! Die ${i.name} geh\xF6rt jetzt dir.`,3e3),ir(),ui()}});function cf(i){lt.selected=i,bn(),ee.setMe({v:i}),Re(`${be[i].name} ausgew\xE4hlt`),ir(),ui()}function lf(){let i=lt.stats,t=lt.owned.reduce((e,n)=>e+be[n].price,0);nt("stats-view").innerHTML=`
    <div class="stat-grid">
      <div class="spec"><b>${Fe(lt.coins)}</b><span>M\xFCnzen</span></div>
      <div class="spec"><b>${lt.owned.length} / ${er}</b><span>Fahrzeuge</span></div>
      <div class="spec"><b>${(i.distance/1e3).toFixed(1)} km</b><span>Gefahren</span></div>
      <div class="spec"><b>${i.rides}</b><span>Fahrten</span></div>
      <div class="spec"><b>${Math.round(i.topSpeed)} km/h</b><span>H\xF6chstgeschwindigkeit</span></div>
      <div class="spec"><b>${i.wins||0}</b><span>Rennsiege</span></div>
      <div class="spec"><b>${Math.min(lt.level,Wn)} / ${Wn}</b><span>Level erreicht</span></div>
      <div class="spec"><b>${Object.values(lt.levelStars||{}).reduce((e,n)=>e+n,0)} \u2605</b><span>Sterne (max. ${Wn*3})</span></div>
      <div class="spec"><b>${Fe(i.earned)}</b><span>M\xFCnzen verdient</span></div>
      <div class="spec"><b>${Fe(t)}</b><span>Wert der Garage</span></div>
    </div>
    <div class="progress"><span style="font-size:13px;color:var(--muted)">Sammlung: ${Math.round(lt.owned.length/er*100)}%</span><div class="track"><div class="fill" style="width:${lt.owned.length/er*100}%"></div></div></div>
    <div class="howto"><b>Bestzeiten</b><br>${Ki.map(e=>`${e.name}: <b>${i.bestLaps?.[e.id]?qe(i.bestLaps[e.id]):"\u2013"}</b>`).join("<br>")}</div>
    <div class="howto">
      <b>So verdienst du M\xFCnzen</b><br>
      \u{1FA99} M\xFCnzen auf der Strecke: <b>+10</b><br>
      \u{1F3C1} Runde fahren: <b>+150</b>, neue Bestzeit: <b>+250 extra</b><br>
      \u{1F3AF} Level geschafft: <b>+85 bis +960</b> (je nach Level und Sternen)<br>
      \u{1F3C6} Rennen: Platz 1 <b>+600</b>, Platz 2 <b>+350</b>, Platz 3 <b>+200</b>, sonst <b>+100</b><br>
      \u{1F6E3}\uFE0F Alle 100 m: <b>+2</b> \xB7 \xFCber 150 km/h: <b>+1/s</b> (\xFCber 250: +2/s)<br>
      \u{1F938} Wheelie (Shift + Gas) oder Drift mit dem Auto (Leertaste): <b>+3/s</b><br>
      \u{1F4C5} T\xE4glicher Login-Bonus: <b>+500</b><br><br>
      <b>Steuerung</b><br>
      W/\u2191 Gas \xB7 S/\u2193 Bremse (im Stand: r\xFCckw\xE4rts) \xB7 A/D bzw. \u2190/\u2192 Lenken<br>
      Leertaste Hinterradbremse/Handbremse \xB7 Shift Wheelie (Motorrad, E-Scooter, Fahrrad \u2013 nicht Auto) \xB7 C Kamera \xB7 R zur\xFCck auf die Strecke \xB7 M Ton \xB7 Esc Pause<br>
      \u{1F3A5} Maus ziehen (oder Finger ziehen) bzw. Q/E: Kamera drehen \xB7 Mausrad: zoomen \xB7 V: Weltansicht \xB7 X: Kamera zur\xFCcksetzen<br>
      Gamepad wird auch unterst\xFCtzt (RT Gas, LT Bremse, linker Stick Lenken).
    </div>`}var nr=null;function _h(){let i=tr();nt("admin-coins").value=Math.floor(lt.coins),nt("admin-mult").value=String(i.coinMult),nt("admin-start").value=i.startCoins;let t=Yd().sort((e,n)=>n.coins-e.coins);nt("admin-count").textContent=`(${t.length} auf diesem Ger\xE4t)`,nt("admin-users").innerHTML=t.map(e=>`<tr>
      <td>${es(e.name)}${Qs(e)?'<span class="tag">ADMIN</span>':""}</td>
      <td class="num">${Fe(e.coins)}</td>
      <td class="num">${e.owned.length}</td>
      <td class="num">${(e.stats.distance/1e3).toFixed(1)} km</td>
      <td class="act">
        <button class="btn" data-ukey="${es(e.key)}" data-act="give">+10.000</button>
        <button class="btn" data-ukey="${es(e.key)}" data-act="reset">Reset</button>
        ${Qs(e)?"":`<button class="btn danger ${nr===e.key?"sure":""}" data-ukey="${es(e.key)}" data-act="del">${nr===e.key?"Wirklich?":"L\xF6schen"}</button>`}
      </td></tr>`).join("")}function Wr(){bn(),mh(),ir(),ns==="stats"?lf():ui(),_h()}nt("admin-btn").addEventListener("click",()=>{Qs(lt)&&(nr=null,_h(),Le("admin"))});nt("admin-close").addEventListener("click",()=>Le("admin",!1));nt("admin").addEventListener("click",i=>{i.target.id==="admin"&&Le("admin",!1)});nt("admin-setcoins").addEventListener("click",()=>{let i=Math.max(0,Math.floor(+nt("admin-coins").value||0));lt.coins=i,Wr(),Re(`M\xFCnzen auf ${Fe(i)} gesetzt`)});document.querySelectorAll("#admin [data-add]").forEach(i=>i.addEventListener("click",()=>{lt.coins+=+i.dataset.add,Wr(),Re(`+${Fe(+i.dataset.add)} \u{1FA99}`)}));nt("admin-unlock").addEventListener("click",()=>{lt.owned=be.map(i=>i.id),lt.level=Wn,xh(),Wr(),Re(`Alle ${er} Fahrzeuge freigeschaltet \u{1F3C1}`)});nt("admin-lock").addEventListener("click",()=>{lt.owned=[0],lt.selected=0,Di=0,mn.setBike(be[0]),Wr(),Re("Garage zur\xFCckgesetzt")});nt("admin-mult").addEventListener("change",()=>{tr().coinMult=+nt("admin-mult").value,bn(),Re(`M\xFCnz-Multiplikator: ${nt("admin-mult").value}\xD7`)});nt("admin-start").addEventListener("change",()=>{tr().startCoins=Math.max(0,Math.floor(+nt("admin-start").value||0)),bn(),Re("Startguthaben gespeichert")});nt("admin-users").addEventListener("click",i=>{let t=i.target.closest("button[data-act]");if(!t)return;let e=t.dataset.ukey,n=t.dataset.act,s=ph(e);if(s){if(n==="give")s.coins+=1e4,Re(`${s.name}: +10.000 \u{1FA99}`);else if(n==="reset")Zd(e),s===lt&&(lt=ph(e),Di=0,mn.setBike(be[0])),Re(`${s.name} zur\xFCckgesetzt`);else if(n==="del"){if(nr!==e){nr=e,_h();return}$d(e),Re(`${s.name} gel\xF6scht`)}nr=null,Wr()}});nt("go").addEventListener("click",()=>sr());function mv(i){let t=i==="high"?Math.min(devicePixelRatio,2):i==="medium"?Math.min(devicePixelRatio,1.25):Math.min(devicePixelRatio,.85);Je.setPixelRatio(t),Je.setSize(innerWidth,innerHeight),Je.shadowMap.enabled=i!=="low"}var Ao={};function sr(i={}){lt&&(me&&(me.dispose(),me=null),nt("loading-text").textContent="Strecke wird aufgebaut \u2026",Le("loading"),Le("summary",!1),Le("pause",!1),Le("admin",!1),setTimeout(()=>{let t=be[lt.selected];mv(lt.settings.quality),mn.active=!1,Ao=i;let e=i.online||null,n=e?"online":i.mode||lt.settings.mode||"free",s=n==="level"?Math.min(i.level||lt.settings.levelSel||1,lt.level):null,r=s?"level-"+s:i.track||lt.settings.track||"kart";s&&(i={...i,mode:"level",level:s,time:uo(s).time},Ao=i),me=new bo(Je,t,{...lt.settings,time:i.time||lt.settings.time,track:r,mode:n==="race"||n==="level"?n:"free",laps:3,bots:5,coinMult:tr().coinMult,bestLap:lt.stats.bestLaps?.[r]??1/0},{onCoins:a=>{lt.coins+=a,lt.stats.earned+=a,Hr()},onBestLap:(a,o)=>{let c=lt.stats.bestLaps??={};(!c[o]||a<c[o])&&(c[o]=a),(!lt.stats.bestLap||a<lt.stats.bestLap)&&(lt.stats.bestLap=a),Hr()},onSetting:(a,o)=>{lt.settings[a]=o,Hr()},onPause:()=>Ro(),onLevelDone:a=>{let o=lt.levelStars;o[a.level]=Math.max(o[a.level]||0,a.stars),a.level>=lt.level&&a.level<Wn&&(lt.level=a.level+1,Re(`\u{1F513} Level ${lt.level} freigeschaltet!`,2500)),lt.settings.levelSel=Math.min(a.level+1,lt.level),Hr()},hasNextLevel:a=>a<Wn&&a<lt.level,onRaceFinished:a=>{a.place===1&&a.total>1&&(lt.stats.wins=(lt.stats.wins||0)+1,Hr())},playerName:()=>lt.name}),e&&me.startRace({laps:e.laps,bots:0,slot:e.slot,total:e.total,raceId:e.raceId,online:!0}),ee.setMe({st:"ride",trk:r,v:lt.selected}),me.update(.016),Je.compile(me.scene,me.camera),is="ride",Le("lobby",!1),Le("hud"),Le("loading",!1)},60))}function Ro(i){if(!me)return;let t=i??!me.paused;me.paused=t,Le("pause",t)}nt("hud-pause").addEventListener("click",()=>Ro(!0));nt("hud-world").addEventListener("click",i=>{i.currentTarget.blur(),me?.toggleWorldView()});nt("p-resume").addEventListener("click",()=>Ro(!1));nt("p-camera").addEventListener("click",()=>me?.cycleCamera());nt("p-mute").addEventListener("click",()=>me?.toggleMute());nt("p-lobby").addEventListener("click",hf);function hf(){if(!me)return;let i=me.summary(),t=lt.stats;t.distance+=i.distance,t.rides++,t.topSpeed=Math.max(t.topSpeed,i.topSpeed),i.race&&i.race.place===1&&i.race.total>1,bn(),me.dispose(),me=null,ee.setMe({st:"lobby",trk:null,raceId:null,fin:null}),Le("pause",!1),Le("hud",!1),nt("sum-coins").textContent=`+${Fe(i.earned)} \u{1FA99}`,nt("sum-grid").innerHTML=[[(i.distance/1e3).toFixed(2)+" km","Strecke"],[i.laps,"Runden"],[Math.round(i.topSpeed)+" km/h","Topspeed"],[isFinite(i.best)?qe(i.best):"\u2013","Bestzeit"],...i.race?[[`${i.race.place}. von ${i.race.total}`,"Rennen"]]:[]].map(([e,n])=>`<div class="spec"><b>${e}</b><span>${n}</span></div>`).join(""),Le("summary"),gh(lt),mn.active=!0}nt("sum-ok").addEventListener("click",()=>Le("summary",!1));nt("rr-continue").addEventListener("click",()=>nt("race-results").classList.add("hidden"));nt("rr-lobby").addEventListener("click",hf);nt("rr-retry").addEventListener("click",()=>sr(Ao));nt("rr-next").addEventListener("click",()=>sr({mode:"level",level:(Ao.level||1)+1}));function gv(i){return be[i]?.name||"?"}function ef(i,t=""){return`<div class="pl ${i.me?"me":""}"><span>${ho(be[i.v]||be[0])}</span><b>${es(i.name)}${i.me?" (du)":""}</b>${t}<small>${es(gv(i.v))}</small></div>`}function Co(){let i=nt("net-status"),t=ee.lobbyPeers();if(nt("nav-online").textContent=t.length,nt("nav-online").classList.toggle("hidden",ee.status!=="online"),ns!=="online"||is!=="lobby")return;ee.status==="connecting"?(i.textContent="\u23F3 Verbinde mit dem Online-Server \u2026",i.className="net-status"):ee.status==="offline"?(i.textContent="\u26A0\uFE0F Offline: Online-Spiel geht nur, wenn das Spiel als geteiltes Claude-Artefakt ge\xF6ffnet ist (und du bei Claude angemeldet bist). Du kannst trotzdem gegen KI-Gegner fahren.",i.className="net-status off"):(i.textContent=`\u{1F7E2} Online \u2013 ${t.length} Spieler haben das Spiel gerade offen`,i.className="net-status on");let e=ee.status!=="online";if(["net-join-public","net-create","net-join-code"].forEach(c=>{nt(c).disabled=e}),nt("net-lobby").classList.toggle("hidden",!!ee.server),nt("net-server").classList.toggle("hidden",!ee.server),!ee.server){nt("net-public-count").textContent=t.filter(c=>c.srv==="public").length,nt("net-online-count").textContent=`(${t.length})`,nt("net-online-list").innerHTML=t.map(c=>ef(c,`<small>${c.st==="ride"?"\u{1F3C1} f\xE4hrt":"\u{1F3E0} Lobby"}${c.srv?" \xB7 "+(c.srv==="public"?"\xF6ffentl.":"privat"):""}</small>`)).join("")||'<div class="muted small">Noch niemand da.</div>';return}let n=ee.serverPeers().sort((c,l)=>c.j-l.j),s=ee.host(),r=ee.serverCfg(),a=ee.serverName==="public";nt("net-srv-title").innerHTML=a?"\u{1F30D} \xD6ffentlicher Server":`\u{1F512} Privat \xB7 Code: <span class="srv-code">${es(ee.serverName)}</span>`,nt("net-srv-sub").textContent=a?"Alle k\xF6nnen hier beitreten.":"Schick deinen Freunden diesen Code. Sie \xF6ffnen das Spiel \xFCber deinen Link, gehen auf \u201EOnline\u201C und geben den Code ein.",nt("net-srv-list").innerHTML=n.map(c=>ef(c,`${c===s?'<small class="host">\u{1F451} Host</small>':""}<small>${c.st==="ride"?"\u{1F3C1}":"\u{1F3E0}"}</small>`)).join("");let o=ee.isHost();for(let c of["net-track","net-laps","net-time"])nt(c).disabled=!o;document.activeElement?.tagName!=="SELECT"&&(nt("net-track").value=r.track,nt("net-laps").value=String(r.laps),nt("net-time").value=r.time),nt("net-race").classList.toggle("hidden",!o),nt("net-host-note").textContent=o?`Du bist Host \u{1F451} \u2013 du w\xE4hlst die Strecke und startest das Rennen f\xFCr alle (${n.length} Spieler).`:`Der Host ${s?s.name:""} w\xE4hlt die Strecke und startet das Rennen. Warte hier oder fahr schon frei.`}ee.onChange(()=>{Co(),is==="ride"&&me&&ee.server&&me.setRemotes(ee.remotes())});ee.onRaceStart=i=>{!lt||is==="login"||(Re("\u{1F3C1} Der Host startet ein Rennen!",2500),sr({track:i.track,time:i.time,online:{raceId:i.raceId,slot:i.slot,total:i.total,laps:i.laps}}))};async function vh(i){try{await ee.join(i),(ee.isHost()||ee.serverPeers().length<=1)&&ee.setCfg({track:lt.settings.track||"kart",time:lt.settings.time,laps:3}),Re(i==="public"?"\xD6ffentlichem Server beigetreten":`Server ${i} beigetreten`)}catch(t){Re("Beitreten hat nicht geklappt: "+(t?.message||t?.code||"Fehler"),3500)}Co()}nt("net-join-public").addEventListener("click",()=>vh("public"));nt("net-create").addEventListener("click",()=>vh(bd()));nt("net-join-code").addEventListener("click",()=>{let i=nt("net-code").value.trim().toUpperCase().replace(/[^A-Z0-9]/g,"");if(i.length<4){Re("Gib den Code deines Freundes ein (5 Zeichen).");return}vh(i)});nt("net-code").addEventListener("keydown",i=>{i.key==="Enter"&&nt("net-join-code").click()});nt("net-leave").addEventListener("click",()=>ee.leave());nt("net-track").addEventListener("change",()=>ee.setCfg({track:nt("net-track").value}));nt("net-laps").addEventListener("change",()=>ee.setCfg({laps:+nt("net-laps").value}));nt("net-time").addEventListener("change",()=>ee.setCfg({time:nt("net-time").value}));nt("net-race").addEventListener("click",()=>{ee.serverPeers().length<2&&Re("Du bist allein auf dem Server \u2013 das Rennen startet trotzdem.",2500),ee.startRace()});nt("net-free").addEventListener("click",()=>{let i=ee.serverCfg();sr({track:i.track,time:i.time,mode:"free"})});setInterval(Co,2e3);var nf=performance.now();function uf(i){requestAnimationFrame(uf);let t=Math.min(.05,(i-nf)/1e3);nf=i,is==="ride"&&me?(ee.server&&(me.setRemotes(ee.remotes()),ee.sendRide(me.publicState())),me.update(t),me.render()):(mn.update(t),mn.render())}addEventListener("resize",()=>{Je.setSize(innerWidth,innerHeight),mn.resize(innerWidth,innerHeight),me?.resize(innerWidth,innerHeight)});addEventListener("beforeunload",()=>{lt&&bn()});document.addEventListener("visibilitychange",()=>{document.hidden&&me&&!me.paused&&Ro(!0)});window.motoDebug={showroom:mn,BIKES:be,net:ee,startRide:sr,get ride(){return me}};mn.resize(innerWidth,innerHeight);var wo=Kd();wo?(gh(wo.user),wo.bonus&&Re(`Tagesbonus: +${wo.bonus} \u{1FA99}`,3e3)):sf();requestAnimationFrame(uf);setTimeout(()=>Le("loading",!1),300);})();
/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
