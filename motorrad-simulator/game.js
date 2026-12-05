(()=>{var rf=0,bh=1,af=2;var Nu=1,Il=2,Kn=3,Mi=0,Ge=1,Qn=2,vi=0,Es=1,Sh=2,Eh=3,wh=4,of=5,zi=100,cf=101,lf=102,hf=103,uf=104,df=200,ff=201,pf=202,mf=203,ic=204,sc=205,gf=206,xf=207,_f=208,vf=209,yf=210,Mf=211,bf=212,Sf=213,Ef=214,rc=0,ac=1,oc=2,Rs=3,cc=4,lc=5,hc=6,uc=7,Fu=0,wf=1,Tf=2,yi=0,Af=1,Rf=2,Cf=3,Pr=4,If=5,Pf=6,Lf=7;var ku=300,Cs=301,Is=302,dc=303,fc=304,Qa=306,Mr=1e3,Hi=1001,pc=1002,hn=1003,Df=1004;var Hr=1005;var Un=1006,So=1007;var ti=1008;var ii=1009,Ou=1010,zu=1011,br=1012,Pl=1013,Vi=1014,Nn=1015,Lr=1016,Ll=1017,Dl=1018,Ps=1020,Bu=35902,Hu=1021,Vu=1022,wn=1023,Gu=1024,Wu=1025,ws=1026,Ls=1027,Ul=1028,Nl=1029,Xu=1030,Fl=1031;var kl=1033,_a=33776,va=33777,ya=33778,Ma=33779,mc=35840,gc=35841,xc=35842,_c=35843,vc=36196,yc=37492,Mc=37496,bc=37808,Sc=37809,Ec=37810,wc=37811,Tc=37812,Ac=37813,Rc=37814,Cc=37815,Ic=37816,Pc=37817,Lc=37818,Dc=37819,Uc=37820,Nc=37821,ba=36492,Fc=36494,kc=36495,qu=36283,Oc=36284,zc=36285,Bc=36286;var Sa=2300,Hc=2301,Eo=2302,Th=2400,Ah=2401,Rh=2402;var Uf=3200,Nf=3201;var Yu=0,Ff=1,xi="",Ce="srgb",Bs="srgb-linear",to="linear",me="srgb";var is=7680;var Ch=519,kf=512,Of=513,zf=514,$u=515,Bf=516,Hf=517,Vf=518,Gf=519,Vc=35044;var Ih="300 es",ei=2e3,Ea=2001,bi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ye=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ph=1234567,mr=Math.PI/180,Ds=180/Math.PI;function Fn(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ye[i&255]+Ye[i>>8&255]+Ye[i>>16&255]+Ye[i>>24&255]+"-"+Ye[t&255]+Ye[t>>8&255]+"-"+Ye[t>>16&15|64]+Ye[t>>24&255]+"-"+Ye[e&63|128]+Ye[e>>8&255]+"-"+Ye[e>>16&255]+Ye[e>>24&255]+Ye[n&255]+Ye[n>>8&255]+Ye[n>>16&255]+Ye[n>>24&255]).toLowerCase()}function ke(i,t,e){return Math.max(t,Math.min(e,i))}function Ol(i,t){return(i%t+t)%t}function Wf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Xf(i,t,e){return i!==t?(e-i)/(t-i):0}function gr(i,t,e){return(1-e)*i+e*t}function qf(i,t,e,n){return gr(i,t,1-Math.exp(-e*n))}function Yf(i,t=1){return t-Math.abs(Ol(i,t*2)-t)}function $f(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Zf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Jf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Kf(i,t){return i+Math.random()*(t-i)}function jf(i){return i*(.5-Math.random())}function Qf(i){i!==void 0&&(Ph=i);let t=Ph+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function tp(i){return i*mr}function ep(i){return i*Ds}function np(i){return(i&i-1)===0&&i!==0}function ip(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function sp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function rp(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+n)/2),h=a((t+n)/2),d=r((t-n)/2),f=a((t-n)/2),p=r((n-t)/2),g=a((n-t)/2);switch(s){case"XYX":i.set(o*h,c*d,c*f,o*l);break;case"YZY":i.set(c*f,o*h,c*d,o*l);break;case"ZXZ":i.set(c*d,c*f,o*h,o*l);break;case"XZX":i.set(o*h,c*g,c*p,o*l);break;case"YXY":i.set(c*p,o*h,c*g,o*l);break;case"ZYZ":i.set(c*g,c*p,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function En(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function fe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var zl={DEG2RAD:mr,RAD2DEG:Ds,generateUUID:Fn,clamp:ke,euclideanModulo:Ol,mapLinear:Wf,inverseLerp:Xf,lerp:gr,damp:qf,pingpong:Yf,smoothstep:$f,smootherstep:Zf,randInt:Jf,randFloat:Kf,randFloatSpread:jf,seededRandom:Qf,degToRad:tp,radToDeg:ep,isPowerOfTwo:np,ceilPowerOfTwo:ip,floorPowerOfTwo:sp,setQuaternionFromProperEuler:rp,normalize:fe,denormalize:En},ht=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ke(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Yt=class i{constructor(t,e,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],d=n[7],f=n[2],p=n[5],g=n[8],x=s[0],m=s[3],u=s[6],v=s[1],_=s[4],M=s[7],T=s[2],C=s[5],R=s[8];return r[0]=a*x+o*v+c*T,r[3]=a*m+o*_+c*C,r[6]=a*u+o*M+c*R,r[1]=l*x+h*v+d*T,r[4]=l*m+h*_+d*C,r[7]=l*u+h*M+d*R,r[2]=f*x+p*v+g*T,r[5]=f*m+p*_+g*C,r[8]=f*u+p*M+g*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=h*a-o*l,f=o*c-h*r,p=l*r-a*c,g=e*d+n*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=d*x,t[1]=(s*l-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=f*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-o*e)*x,t[6]=p*x,t[7]=(n*c-l*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(wo.makeScale(t,e)),this}rotate(t){return this.premultiply(wo.makeRotation(-t)),this}translate(t,e){return this.premultiply(wo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},wo=new Yt;function Zu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function wa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ap(){let i=wa("canvas");return i.style.display="block",i}var Lh={};function fr(i){i in Lh||(Lh[i]=!0,console.warn(i))}function op(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function cp(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function lp(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var se={enabled:!0,workingColorSpace:Bs,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===me&&(i.r=ni(i.r),i.g=ni(i.g),i.b=ni(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===me&&(i.r=Ts(i.r),i.g=Ts(i.g),i.b=Ts(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===xi?to:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function ni(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ts(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Dh=[.64,.33,.3,.6,.15,.06],Uh=[.2126,.7152,.0722],Nh=[.3127,.329],Fh=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kh=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);se.define({[Bs]:{primaries:Dh,whitePoint:Nh,transfer:to,toXYZ:Fh,fromXYZ:kh,luminanceCoefficients:Uh,workingColorSpaceConfig:{unpackColorSpace:Ce},outputColorSpaceConfig:{drawingBufferColorSpace:Ce}},[Ce]:{primaries:Dh,whitePoint:Nh,transfer:me,toXYZ:Fh,fromXYZ:kh,luminanceCoefficients:Uh,outputColorSpaceConfig:{drawingBufferColorSpace:Ce}}});var ss,Gc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ss===void 0&&(ss=wa("canvas")),ss.width=t.width,ss.height=t.height;let n=ss.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ss}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=wa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ni(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ni(e[n]/255)*255):e[n]=ni(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},hp=0,Ta=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=Fn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(To(s[a].image)):r.push(To(s[a]))}else r=To(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function To(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Gc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var up=0,en=class i extends bi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Hi,s=Hi,r=Un,a=ti,o=wn,c=ii,l=i.DEFAULT_ANISOTROPY,h=xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=Fn(),this.name="",this.source=new Ta(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ku)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Mr:t.x=t.x-Math.floor(t.x);break;case Hi:t.x=t.x<0?0:1;break;case pc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Mr:t.y=t.y-Math.floor(t.y);break;case Hi:t.y=t.y<0?0:1;break;case pc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=ku;en.DEFAULT_ANISOTROPY=1;var ge=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],d=c[8],f=c[1],p=c[5],g=c[9],x=c[2],m=c[6],u=c[10];if(Math.abs(h-f)<.01&&Math.abs(d-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(l+1)/2,M=(p+1)/2,T=(u+1)/2,C=(h+f)/4,R=(d+x)/4,P=(g+m)/4;return _>M&&_>T?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=C/n,r=R/n):M>T?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=C/s,r=P/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=R/r,s=P/r),this.set(n,s,r,e),this}let v=Math.sqrt((m-g)*(m-g)+(d-x)*(d-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(d-x)/v,this.z=(f-h)/v,this.w=Math.acos((l+p+u-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Wc=class extends bi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ge(0,0,t,e),this.scissorTest=!1,this.viewport=new ge(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Un,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new en(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Ta(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},si=class extends Wc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Aa=class extends en{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=Hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Xc=class extends en{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=Hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var gn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3],f=r[a+0],p=r[a+1],g=r[a+2],x=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(o===1){t[e+0]=f,t[e+1]=p,t[e+2]=g,t[e+3]=x;return}if(d!==x||c!==f||l!==p||h!==g){let m=1-o,u=c*f+l*p+h*g+d*x,v=u>=0?1:-1,_=1-u*u;if(_>Number.EPSILON){let T=Math.sqrt(_),C=Math.atan2(T,u*v);m=Math.sin(m*C)/T,o=Math.sin(o*C)/T}let M=o*v;if(c=c*m+f*M,l=l*m+p*M,h=h*m+g*M,d=d*m+x*M,m===1-o){let T=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=T,l*=T,h*=T,d*=T}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=r[a],f=r[a+1],p=r[a+2],g=r[a+3];return t[e]=o*g+h*d+c*p-l*f,t[e+1]=c*g+h*f+l*d-o*p,t[e+2]=l*g+h*p+o*f-c*d,t[e+3]=h*g-o*d-c*f-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),d=o(r/2),f=c(n/2),p=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=f*h*d+l*p*g,this._y=l*p*d-f*h*g,this._z=l*h*g+f*p*d,this._w=l*h*d-f*p*g;break;case"YXZ":this._x=f*h*d+l*p*g,this._y=l*p*d-f*h*g,this._z=l*h*g-f*p*d,this._w=l*h*d+f*p*g;break;case"ZXY":this._x=f*h*d-l*p*g,this._y=l*p*d+f*h*g,this._z=l*h*g+f*p*d,this._w=l*h*d-f*p*g;break;case"ZYX":this._x=f*h*d-l*p*g,this._y=l*p*d+f*h*g,this._z=l*h*g-f*p*d,this._w=l*h*d+f*p*g;break;case"YZX":this._x=f*h*d+l*p*g,this._y=l*p*d+f*h*g,this._z=l*h*g-f*p*d,this._w=l*h*d-f*p*g;break;case"XZY":this._x=f*h*d-l*p*g,this._y=l*p*d-f*h*g,this._z=l*h*g+f*p*d,this._w=l*h*d+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],d=e[10],f=n+o+d;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(n>o&&n>d){let p=2*Math.sqrt(1+n-o-d);this._w=(h-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>d){let p=2*Math.sqrt(1+o-n-d);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+d-n-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ke(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-e;return this._w=p*a+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),d=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=a*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Oh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Oh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+c*l+a*d-o*h,this.y=n+c*h+o*l-r*d,this.z=s+c*d+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ao.copy(this).projectOnVector(t),this.sub(Ao)}reflect(t){return this.sub(Ao.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ke(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ao=new U,Oh=new gn,un=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Mn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Mn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Mn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Mn):Mn.fromBufferAttribute(r,a),Mn.applyMatrix4(t.matrixWorld),this.expandByPoint(Mn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Vr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Vr.copy(n.boundingBox)),Vr.applyMatrix4(t.matrixWorld),this.union(Vr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Mn),Mn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ir),Gr.subVectors(this.max,ir),rs.subVectors(t.a,ir),as.subVectors(t.b,ir),os.subVectors(t.c,ir),ui.subVectors(as,rs),di.subVectors(os,as),Li.subVectors(rs,os);let e=[0,-ui.z,ui.y,0,-di.z,di.y,0,-Li.z,Li.y,ui.z,0,-ui.x,di.z,0,-di.x,Li.z,0,-Li.x,-ui.y,ui.x,0,-di.y,di.x,0,-Li.y,Li.x,0];return!Ro(e,rs,as,os,Gr)||(e=[1,0,0,0,1,0,0,0,1],!Ro(e,rs,as,os,Gr))?!1:(Wr.crossVectors(ui,di),e=[Wr.x,Wr.y,Wr.z],Ro(e,rs,as,os,Gr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Mn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Mn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(qn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},qn=[new U,new U,new U,new U,new U,new U,new U,new U],Mn=new U,Vr=new un,rs=new U,as=new U,os=new U,ui=new U,di=new U,Li=new U,ir=new U,Gr=new U,Wr=new U,Di=new U;function Ro(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Di.fromArray(i,r);let o=s.x*Math.abs(Di.x)+s.y*Math.abs(Di.y)+s.z*Math.abs(Di.z),c=t.dot(Di),l=e.dot(Di),h=n.dot(Di);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var dp=new un,sr=new U,Co=new U,Si=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):dp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;sr.subVectors(t,this.center);let e=sr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(sr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Co.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(sr.copy(t.center).add(Co)),this.expandByPoint(sr.copy(t.center).sub(Co))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Yn=new U,Io=new U,Xr=new U,fi=new U,Po=new U,qr=new U,Lo=new U,Ra=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Yn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Yn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Yn.copy(this.origin).addScaledVector(this.direction,e),Yn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Io.copy(t).add(e).multiplyScalar(.5),Xr.copy(e).sub(t).normalize(),fi.copy(this.origin).sub(Io);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Xr),o=fi.dot(this.direction),c=-fi.dot(Xr),l=fi.lengthSq(),h=Math.abs(1-a*a),d,f,p,g;if(h>0)if(d=a*c-o,f=a*o-c,g=r*h,d>=0)if(f>=-g)if(f<=g){let x=1/h;d*=x,f*=x,p=d*(d+a*f+2*o)+f*(a*d+f+2*c)+l}else f=r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*c)+l;else f=-r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*c)+l;else f<=-g?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-c),r),p=-d*d+f*(f+2*c)+l):f<=g?(d=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+l):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-c),r),p=-d*d+f*(f+2*c)+l);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Io).addScaledVector(Xr,f),p}intersectSphere(t,e){Yn.subVectors(t.center,this.origin);let n=Yn.dot(this.direction),s=Yn.dot(Yn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-f.z)*d,c=(t.max.z-f.z)*d):(o=(t.max.z-f.z)*d,c=(t.min.z-f.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Yn)!==null}intersectTriangle(t,e,n,s,r){Po.subVectors(e,t),qr.subVectors(n,t),Lo.crossVectors(Po,qr);let a=this.direction.dot(Lo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;fi.subVectors(this.origin,t);let c=o*this.direction.dot(qr.crossVectors(fi,qr));if(c<0)return null;let l=o*this.direction.dot(Po.cross(fi));if(l<0||c+l>a)return null;let h=-o*fi.dot(Lo);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},re=class i{constructor(t,e,n,s,r,a,o,c,l,h,d,f,p,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,d,f,p,g,x,m)}set(t,e,n,s,r,a,o,c,l,h,d,f,p,g,x,m){let u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=s,u[1]=r,u[5]=a,u[9]=o,u[13]=c,u[2]=l,u[6]=h,u[10]=d,u[14]=f,u[3]=p,u[7]=g,u[11]=x,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/cs.setFromMatrixColumn(t,0).length(),r=1/cs.setFromMatrixColumn(t,1).length(),a=1/cs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=a*h,p=a*d,g=o*h,x=o*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=p+g*l,e[5]=f-x*l,e[9]=-o*c,e[2]=x-f*l,e[6]=g+p*l,e[10]=a*c}else if(t.order==="YXZ"){let f=c*h,p=c*d,g=l*h,x=l*d;e[0]=f+x*o,e[4]=g*o-p,e[8]=a*l,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=p*o-g,e[6]=x+f*o,e[10]=a*c}else if(t.order==="ZXY"){let f=c*h,p=c*d,g=l*h,x=l*d;e[0]=f-x*o,e[4]=-a*d,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*h,e[9]=x-f*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let f=a*h,p=a*d,g=o*h,x=o*d;e[0]=c*h,e[4]=g*l-p,e[8]=f*l+x,e[1]=c*d,e[5]=x*l+f,e[9]=p*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let f=a*c,p=a*l,g=o*c,x=o*l;e[0]=c*h,e[4]=x-f*d,e[8]=g*d+p,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=p*d+g,e[10]=f-x*d}else if(t.order==="XZY"){let f=a*c,p=a*l,g=o*c,x=o*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=f*d+x,e[5]=a*h,e[9]=p*d-g,e[2]=g*d-p,e[6]=o*h,e[10]=x*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(fp,t,pp)}lookAt(t,e,n){let s=this.elements;return cn.subVectors(t,e),cn.lengthSq()===0&&(cn.z=1),cn.normalize(),pi.crossVectors(n,cn),pi.lengthSq()===0&&(Math.abs(n.z)===1?cn.x+=1e-4:cn.z+=1e-4,cn.normalize(),pi.crossVectors(n,cn)),pi.normalize(),Yr.crossVectors(cn,pi),s[0]=pi.x,s[4]=Yr.x,s[8]=cn.x,s[1]=pi.y,s[5]=Yr.y,s[9]=cn.y,s[2]=pi.z,s[6]=Yr.z,s[10]=cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],d=n[5],f=n[9],p=n[13],g=n[2],x=n[6],m=n[10],u=n[14],v=n[3],_=n[7],M=n[11],T=n[15],C=s[0],R=s[4],P=s[8],b=s[12],y=s[1],A=s[5],F=s[9],O=s[13],k=s[2],K=s[6],V=s[10],W=s[14],L=s[3],Y=s[7],at=s[11],dt=s[15];return r[0]=a*C+o*y+c*k+l*L,r[4]=a*R+o*A+c*K+l*Y,r[8]=a*P+o*F+c*V+l*at,r[12]=a*b+o*O+c*W+l*dt,r[1]=h*C+d*y+f*k+p*L,r[5]=h*R+d*A+f*K+p*Y,r[9]=h*P+d*F+f*V+p*at,r[13]=h*b+d*O+f*W+p*dt,r[2]=g*C+x*y+m*k+u*L,r[6]=g*R+x*A+m*K+u*Y,r[10]=g*P+x*F+m*V+u*at,r[14]=g*b+x*O+m*W+u*dt,r[3]=v*C+_*y+M*k+T*L,r[7]=v*R+_*A+M*K+T*Y,r[11]=v*P+_*F+M*V+T*at,r[15]=v*b+_*O+M*W+T*dt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],d=t[6],f=t[10],p=t[14],g=t[3],x=t[7],m=t[11],u=t[15];return g*(+r*c*d-s*l*d-r*o*f+n*l*f+s*o*p-n*c*p)+x*(+e*c*p-e*l*f+r*a*f-s*a*p+s*l*h-r*c*h)+m*(+e*l*d-e*o*p-r*a*d+n*a*p+r*o*h-n*l*h)+u*(-s*o*h-e*c*d+e*o*f+s*a*d-n*a*f+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=t[9],f=t[10],p=t[11],g=t[12],x=t[13],m=t[14],u=t[15],v=d*m*l-x*f*l+x*c*p-o*m*p-d*c*u+o*f*u,_=g*f*l-h*m*l-g*c*p+a*m*p+h*c*u-a*f*u,M=h*x*l-g*d*l+g*o*p-a*x*p-h*o*u+a*d*u,T=g*d*c-h*x*c-g*o*f+a*x*f+h*o*m-a*d*m,C=e*v+n*_+s*M+r*T;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/C;return t[0]=v*R,t[1]=(x*f*r-d*m*r-x*s*p+n*m*p+d*s*u-n*f*u)*R,t[2]=(o*m*r-x*c*r+x*s*l-n*m*l-o*s*u+n*c*u)*R,t[3]=(d*c*r-o*f*r-d*s*l+n*f*l+o*s*p-n*c*p)*R,t[4]=_*R,t[5]=(h*m*r-g*f*r+g*s*p-e*m*p-h*s*u+e*f*u)*R,t[6]=(g*c*r-a*m*r-g*s*l+e*m*l+a*s*u-e*c*u)*R,t[7]=(a*f*r-h*c*r+h*s*l-e*f*l-a*s*p+e*c*p)*R,t[8]=M*R,t[9]=(g*d*r-h*x*r-g*n*p+e*x*p+h*n*u-e*d*u)*R,t[10]=(a*x*r-g*o*r+g*n*l-e*x*l-a*n*u+e*o*u)*R,t[11]=(h*o*r-a*d*r-h*n*l+e*d*l+a*n*p-e*o*p)*R,t[12]=T*R,t[13]=(h*x*s-g*d*s+g*n*f-e*x*f-h*n*m+e*d*m)*R,t[14]=(g*o*s-a*x*s-g*n*c+e*x*c+a*n*m-e*o*m)*R,t[15]=(a*d*s-h*o*s+h*n*c-e*d*c-a*n*f+e*o*f)*R,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,d=o+o,f=r*l,p=r*h,g=r*d,x=a*h,m=a*d,u=o*d,v=c*l,_=c*h,M=c*d,T=n.x,C=n.y,R=n.z;return s[0]=(1-(x+u))*T,s[1]=(p+M)*T,s[2]=(g-_)*T,s[3]=0,s[4]=(p-M)*C,s[5]=(1-(f+u))*C,s[6]=(m+v)*C,s[7]=0,s[8]=(g+_)*R,s[9]=(m-v)*R,s[10]=(1-(f+x))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=cs.set(s[0],s[1],s[2]).length(),a=cs.set(s[4],s[5],s[6]).length(),o=cs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],bn.copy(this);let l=1/r,h=1/a,d=1/o;return bn.elements[0]*=l,bn.elements[1]*=l,bn.elements[2]*=l,bn.elements[4]*=h,bn.elements[5]*=h,bn.elements[6]*=h,bn.elements[8]*=d,bn.elements[9]*=d,bn.elements[10]*=d,e.setFromRotationMatrix(bn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=ei){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),p,g;if(o===ei)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Ea)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=ei){let c=this.elements,l=1/(e-t),h=1/(n-s),d=1/(a-r),f=(e+t)*l,p=(n+s)*h,g,x;if(o===ei)g=(a+r)*d,x=-2*d;else if(o===Ea)g=r*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},cs=new U,bn=new re,fp=new U(0,0,0),pp=new U(1,1,1),pi=new U,Yr=new U,cn=new U,zh=new re,Bh=new gn,kn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],d=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ke(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ke(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ke(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ke(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return zh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(zh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Bh.setFromEuler(this),this.setFromQuaternion(Bh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};kn.DEFAULT_ORDER="XYZ";var Ca=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},mp=0,Hh=new U,ls=new gn,$n=new re,$r=new U,rr=new U,gp=new U,xp=new gn,Vh=new U(1,0,0),Gh=new U(0,1,0),Wh=new U(0,0,1),Xh={type:"added"},_p={type:"removed"},hs={type:"childadded",child:null},Do={type:"childremoved",child:null},ce=class i extends bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=Fn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new U,e=new kn,n=new gn,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new re},normalMatrix:{value:new Yt}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ca,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ls.setFromAxisAngle(t,e),this.quaternion.multiply(ls),this}rotateOnWorldAxis(t,e){return ls.setFromAxisAngle(t,e),this.quaternion.premultiply(ls),this}rotateX(t){return this.rotateOnAxis(Vh,t)}rotateY(t){return this.rotateOnAxis(Gh,t)}rotateZ(t){return this.rotateOnAxis(Wh,t)}translateOnAxis(t,e){return Hh.copy(t).applyQuaternion(this.quaternion),this.position.add(Hh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Vh,t)}translateY(t){return this.translateOnAxis(Gh,t)}translateZ(t){return this.translateOnAxis(Wh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4($n.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?$r.copy(t):$r.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),rr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$n.lookAt(rr,$r,this.up):$n.lookAt($r,rr,this.up),this.quaternion.setFromRotationMatrix($n),s&&($n.extractRotation(s.matrixWorld),ls.setFromRotationMatrix($n),this.quaternion.premultiply(ls.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Xh),hs.child=t,this.dispatchEvent(hs),hs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(_p),Do.child=t,this.dispatchEvent(Do),Do.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),$n.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),$n.multiply(t.parent.matrixWorld)),t.applyMatrix4($n),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Xh),hs.child=t,this.dispatchEvent(hs),hs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rr,t,gp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rr,xp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),d=a(t.shapes),f=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};ce.DEFAULT_UP=new U(0,1,0);ce.DEFAULT_MATRIX_AUTO_UPDATE=!0;ce.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Sn=new U,Zn=new U,Uo=new U,Jn=new U,us=new U,ds=new U,qh=new U,No=new U,Fo=new U,ko=new U,Oo=new ge,zo=new ge,Bo=new ge,_i=class i{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Sn.subVectors(t,e),s.cross(Sn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Sn.subVectors(s,e),Zn.subVectors(n,e),Uo.subVectors(t,e);let a=Sn.dot(Sn),o=Sn.dot(Zn),c=Sn.dot(Uo),l=Zn.dot(Zn),h=Zn.dot(Uo),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let f=1/d,p=(l*c-o*h)*f,g=(a*h-o*c)*f;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Jn)===null?!1:Jn.x>=0&&Jn.y>=0&&Jn.x+Jn.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,Jn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Jn.x),c.addScaledVector(a,Jn.y),c.addScaledVector(o,Jn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return Oo.setScalar(0),zo.setScalar(0),Bo.setScalar(0),Oo.fromBufferAttribute(t,e),zo.fromBufferAttribute(t,n),Bo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Oo,r.x),a.addScaledVector(zo,r.y),a.addScaledVector(Bo,r.z),a}static isFrontFacing(t,e,n,s){return Sn.subVectors(n,e),Zn.subVectors(t,e),Sn.cross(Zn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Sn.subVectors(this.c,this.b),Zn.subVectors(this.a,this.b),Sn.cross(Zn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;us.subVectors(s,n),ds.subVectors(r,n),No.subVectors(t,n);let c=us.dot(No),l=ds.dot(No);if(c<=0&&l<=0)return e.copy(n);Fo.subVectors(t,s);let h=us.dot(Fo),d=ds.dot(Fo);if(h>=0&&d<=h)return e.copy(s);let f=c*d-h*l;if(f<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(us,a);ko.subVectors(t,r);let p=us.dot(ko),g=ds.dot(ko);if(g>=0&&p<=g)return e.copy(r);let x=p*l-c*g;if(x<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(n).addScaledVector(ds,o);let m=h*g-p*d;if(m<=0&&d-h>=0&&p-g>=0)return qh.subVectors(r,s),o=(d-h)/(d-h+(p-g)),e.copy(s).addScaledVector(qh,o);let u=1/(m+x+f);return a=x*u,o=f*u,e.copy(n).addScaledVector(us,a).addScaledVector(ds,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ju={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mi={h:0,s:0,l:0},Zr={h:0,s:0,l:0};function Ho(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Bt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ce){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=se.workingColorSpace){return this.r=t,this.g=e,this.b=n,se.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=se.workingColorSpace){if(t=Ol(t,1),e=ke(e,0,1),n=ke(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ho(a,r,t+1/3),this.g=Ho(a,r,t),this.b=Ho(a,r,t-1/3)}return se.toWorkingColorSpace(this,s),this}setStyle(t,e=Ce){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ce){let n=Ju[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ni(t.r),this.g=ni(t.g),this.b=ni(t.b),this}copyLinearToSRGB(t){return this.r=Ts(t.r),this.g=Ts(t.g),this.b=Ts(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ce){return se.fromWorkingColorSpace($e.copy(this),t),Math.round(ke($e.r*255,0,255))*65536+Math.round(ke($e.g*255,0,255))*256+Math.round(ke($e.b*255,0,255))}getHexString(t=Ce){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.fromWorkingColorSpace($e.copy(this),e);let n=$e.r,s=$e.g,r=$e.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=se.workingColorSpace){return se.fromWorkingColorSpace($e.copy(this),e),t.r=$e.r,t.g=$e.g,t.b=$e.b,t}getStyle(t=Ce){se.fromWorkingColorSpace($e.copy(this),t);let e=$e.r,n=$e.g,s=$e.b;return t!==Ce?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(mi),this.setHSL(mi.h+t,mi.s+e,mi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(mi),t.getHSL(Zr);let n=gr(mi.h,Zr.h,e),s=gr(mi.s,Zr.s,e),r=gr(mi.l,Zr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$e=new Bt;Bt.NAMES=Ju;var vp=0,ri=class extends bi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=Fn(),this.name="",this.blending=Es,this.side=Mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ic,this.blendDst=sc,this.blendEquation=zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=Rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ch,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=is,this.stencilZFail=is,this.stencilZPass=is,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Es&&(n.blending=this.blending),this.side!==Mi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ic&&(n.blendSrc=this.blendSrc),this.blendDst!==sc&&(n.blendDst=this.blendDst),this.blendEquation!==zi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Rs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ch&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==is&&(n.stencilFail=this.stencilFail),this.stencilZFail!==is&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==is&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ei=class extends ri{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=Fu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ue=new U,Jr=new ht,We=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Vc,this.updateRanges=[],this.gpuType=Nn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Jr.fromBufferAttribute(this,e),Jr.applyMatrix3(t),this.setXY(e,Jr.x,Jr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix3(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix4(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyNormalMatrix(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.transformDirection(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=En(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=fe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=En(e,this.array)),e}setX(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=En(e,this.array)),e}setY(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=En(e,this.array)),e}setZ(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=En(e,this.array)),e}setW(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),s=fe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),s=fe(s,this.array),r=fe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Vc&&(t.usage=this.usage),t}};var Ia=class extends We{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Pa=class extends We{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var te=class extends We{constructor(t,e,n){super(new Float32Array(t),e,n)}},yp=0,mn=new re,Vo=new ce,fs=new U,ln=new un,ar=new un,Ve=new U,De=class i extends bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=Fn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Zu(t)?Pa:Ia)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Yt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return mn.makeRotationFromQuaternion(t),this.applyMatrix4(mn),this}rotateX(t){return mn.makeRotationX(t),this.applyMatrix4(mn),this}rotateY(t){return mn.makeRotationY(t),this.applyMatrix4(mn),this}rotateZ(t){return mn.makeRotationZ(t),this.applyMatrix4(mn),this}translate(t,e,n){return mn.makeTranslation(t,e,n),this.applyMatrix4(mn),this}scale(t,e,n){return mn.makeScale(t,e,n),this.applyMatrix4(mn),this}lookAt(t){return Vo.lookAt(t),Vo.updateMatrix(),this.applyMatrix4(Vo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fs).negate(),this.translate(fs.x,fs.y,fs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new te(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new un);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ln.setFromBufferAttribute(r),this.morphTargetsRelative?(Ve.addVectors(this.boundingBox.min,ln.min),this.boundingBox.expandByPoint(Ve),Ve.addVectors(this.boundingBox.max,ln.max),this.boundingBox.expandByPoint(Ve)):(this.boundingBox.expandByPoint(ln.min),this.boundingBox.expandByPoint(ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if(ln.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ar.setFromBufferAttribute(o),this.morphTargetsRelative?(Ve.addVectors(ln.min,ar.min),ln.expandByPoint(Ve),Ve.addVectors(ln.max,ar.max),ln.expandByPoint(Ve)):(ln.expandByPoint(ar.min),ln.expandByPoint(ar.max))}ln.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ve.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ve));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Ve.fromBufferAttribute(o,l),c&&(fs.fromBufferAttribute(t,l),Ve.add(fs)),s=Math.max(s,n.distanceToSquared(Ve))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new We(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let P=0;P<n.count;P++)o[P]=new U,c[P]=new U;let l=new U,h=new U,d=new U,f=new ht,p=new ht,g=new ht,x=new U,m=new U;function u(P,b,y){l.fromBufferAttribute(n,P),h.fromBufferAttribute(n,b),d.fromBufferAttribute(n,y),f.fromBufferAttribute(r,P),p.fromBufferAttribute(r,b),g.fromBufferAttribute(r,y),h.sub(l),d.sub(l),p.sub(f),g.sub(f);let A=1/(p.x*g.y-g.x*p.y);isFinite(A)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(A),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(A),o[P].add(x),o[b].add(x),o[y].add(x),c[P].add(m),c[b].add(m),c[y].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let P=0,b=v.length;P<b;++P){let y=v[P],A=y.start,F=y.count;for(let O=A,k=A+F;O<k;O+=3)u(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let _=new U,M=new U,T=new U,C=new U;function R(P){T.fromBufferAttribute(s,P),C.copy(T);let b=o[P];_.copy(b),_.sub(T.multiplyScalar(T.dot(b))).normalize(),M.crossVectors(C,b);let A=M.dot(c[P])<0?-1:1;a.setXYZW(P,_.x,_.y,_.z,A)}for(let P=0,b=v.length;P<b;++P){let y=v[P],A=y.start,F=y.count;for(let O=A,k=A+F;O<k;O+=3)R(t.getX(O+0)),R(t.getX(O+1)),R(t.getX(O+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new We(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new U,r=new U,a=new U,o=new U,c=new U,l=new U,h=new U,d=new U;if(t)for(let f=0,p=t.count;f<p;f+=3){let g=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ve.fromBufferAttribute(t,e),Ve.normalize(),t.setXYZ(e,Ve.x,Ve.y,Ve.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,d=o.normalized,f=new l.constructor(c.length*h),p=0,g=0;for(let x=0,m=c.length;x<m;x++){o.isInterleavedBufferAttribute?p=c[x]*o.data.stride+o.offset:p=c[x]*h;for(let u=0;u<h;u++)f[g++]=l[p++]}return new We(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,d=l.length;h<d;h++){let f=l[h],p=t(f,n);c.push(p)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,f=l.length;d<f;d++){let p=l[d];h.push(p.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],d=r[l];for(let f=0,p=d.length;f<p;f++)h.push(d[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yh=new re,Ui=new Ra,Kr=new Si,$h=new U,jr=new U,Qr=new U,ta=new U,Go=new U,ea=new U,Zh=new U,na=new U,ct=class extends ce{constructor(t=new De,e=new Ei){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){ea.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],d=r[c];h!==0&&(Go.fromBufferAttribute(d,t),a?ea.addScaledVector(Go,h):ea.addScaledVector(Go.sub(e),h))}e.add(ea)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Kr.copy(n.boundingSphere),Kr.applyMatrix4(r),Ui.copy(t.ray).recast(t.near),!(Kr.containsPoint(Ui.origin)===!1&&(Ui.intersectSphere(Kr,$h)===null||Ui.origin.distanceToSquared($h)>(t.far-t.near)**2))&&(Yh.copy(r).invert(),Ui.copy(t.ray).applyMatrix4(Yh),!(n.boundingBox!==null&&Ui.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ui)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let m=f[g],u=a[m.materialIndex],v=Math.max(m.start,p.start),_=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let M=v,T=_;M<T;M+=3){let C=o.getX(M),R=o.getX(M+1),P=o.getX(M+2);s=ia(this,u,t,n,l,h,d,C,R,P),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let m=g,u=x;m<u;m+=3){let v=o.getX(m),_=o.getX(m+1),M=o.getX(m+2);s=ia(this,a,t,n,l,h,d,v,_,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let m=f[g],u=a[m.materialIndex],v=Math.max(m.start,p.start),_=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let M=v,T=_;M<T;M+=3){let C=M,R=M+1,P=M+2;s=ia(this,u,t,n,l,h,d,C,R,P),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let m=g,u=x;m<u;m+=3){let v=m,_=m+1,M=m+2;s=ia(this,a,t,n,l,h,d,v,_,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Mp(i,t,e,n,s,r,a,o){let c;if(t.side===Ge?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===Mi,o),c===null)return null;na.copy(o),na.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(na);return l<e.near||l>e.far?null:{distance:l,point:na.clone(),object:i}}function ia(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,jr),i.getVertexPosition(c,Qr),i.getVertexPosition(l,ta);let h=Mp(i,t,e,n,jr,Qr,ta,Zh);if(h){let d=new U;_i.getBarycoord(Zh,jr,Qr,ta,d),s&&(h.uv=_i.getInterpolatedAttribute(s,o,c,l,d,new ht)),r&&(h.uv1=_i.getInterpolatedAttribute(r,o,c,l,d,new ht)),a&&(h.normal=_i.getInterpolatedAttribute(a,o,c,l,d,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new U,materialIndex:0};_i.getNormal(jr,Qr,ta,f.normal),h.face=f,h.barycoord=d}return h}var ue=class i extends De{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],d=[],f=0,p=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new te(l,3)),this.setAttribute("normal",new te(h,3)),this.setAttribute("uv",new te(d,2));function g(x,m,u,v,_,M,T,C,R,P,b){let y=M/R,A=T/P,F=M/2,O=T/2,k=C/2,K=R+1,V=P+1,W=0,L=0,Y=new U;for(let at=0;at<V;at++){let dt=at*A-O;for(let zt=0;zt<K;zt++){let Kt=zt*y-F;Y[x]=Kt*v,Y[m]=dt*_,Y[u]=k,l.push(Y.x,Y.y,Y.z),Y[x]=0,Y[m]=0,Y[u]=C>0?1:-1,h.push(Y.x,Y.y,Y.z),d.push(zt/R),d.push(1-at/P),W+=1}}for(let at=0;at<P;at++)for(let dt=0;dt<R;dt++){let zt=f+dt+K*at,Kt=f+dt+K*(at+1),j=f+(dt+1)+K*(at+1),lt=f+(dt+1)+K*at;c.push(zt,Kt,lt),c.push(Kt,j,lt),L+=6}o.addGroup(p,L,b),p+=L,f+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Us(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ke(i){let t={};for(let e=0;e<i.length;e++){let n=Us(i[e]);for(let s in n)t[s]=n[s]}return t}function bp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ku(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}var Bl={clone:Us,merge:Ke},Sp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ep=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xn=class extends ri{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sp,this.fragmentShader=Ep,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Us(t.uniforms),this.uniformsGroups=bp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},La=class extends ce{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=ei}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},gi=new U,Jh=new ht,Kh=new ht,Le=class extends La{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ds*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(mr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ds*2*Math.atan(Math.tan(mr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(gi.x,gi.y).multiplyScalar(-t/gi.z),gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gi.x,gi.y).multiplyScalar(-t/gi.z)}getViewSize(t,e){return this.getViewBounds(t,Jh,Kh),e.subVectors(Kh,Jh)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(mr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ps=-90,ms=1,qc=class extends ce{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Le(ps,ms,t,e);s.layers=this.layers,this.add(s);let r=new Le(ps,ms,t,e);r.layers=this.layers,this.add(r);let a=new Le(ps,ms,t,e);a.layers=this.layers,this.add(a);let o=new Le(ps,ms,t,e);o.layers=this.layers,this.add(o);let c=new Le(ps,ms,t,e);c.layers=this.layers,this.add(c);let l=new Le(ps,ms,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===ei)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ea)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,f,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Da=class extends en{constructor(t,e,n,s,r,a,o,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Cs,super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Yc=class extends si{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Da(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Un}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ue(5,5,5),r=new xn({name:"CubemapFromEquirect",uniforms:Us(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ge,blending:vi});r.uniforms.tEquirect.value=e;let a=new ct(s,r),o=e.minFilter;return e.minFilter===ti&&(e.minFilter=Un),new qc(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Wo=new U,wp=new U,Tp=new Yt,jn=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Wo.subVectors(n,e).cross(wp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Wo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Tp.getNormalMatrix(t),s=this.coplanarPoint(Wo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ni=new Si,sa=new U,Sr=class{constructor(t=new jn,e=new jn,n=new jn,s=new jn,r=new jn,a=new jn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ei){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],d=s[6],f=s[7],p=s[8],g=s[9],x=s[10],m=s[11],u=s[12],v=s[13],_=s[14],M=s[15];if(n[0].setComponents(c-r,f-l,m-p,M-u).normalize(),n[1].setComponents(c+r,f+l,m+p,M+u).normalize(),n[2].setComponents(c+a,f+h,m+g,M+v).normalize(),n[3].setComponents(c-a,f-h,m-g,M-v).normalize(),n[4].setComponents(c-o,f-d,m-x,M-_).normalize(),e===ei)n[5].setComponents(c+o,f+d,m+x,M+_).normalize();else if(e===Ea)n[5].setComponents(o,d,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ni.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ni.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ni)}intersectsSprite(t){return Ni.center.set(0,0,0),Ni.radius=.7071067811865476,Ni.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ni)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(sa.x=s.normal.x>0?t.max.x:t.min.x,sa.y=s.normal.y>0?t.max.y:t.min.y,sa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(sa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function ju(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Ap(i){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,d=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),o.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,l){let h=c.array,d=c.updateRanges;if(i.bindBuffer(l,o),d.length===0)i.bufferSubData(l,0,h);else{d.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<d.length;p++){let g=d[f],x=d[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,d[f]=x)}d.length=f+1;for(let p=0,g=d.length;p<g;p++){let x=d[p];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var On=class i extends De{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,d=t/o,f=e/c,p=[],g=[],x=[],m=[];for(let u=0;u<h;u++){let v=u*f-a;for(let _=0;_<l;_++){let M=_*d-r;g.push(M,-v,0),x.push(0,0,1),m.push(_/o),m.push(1-u/c)}}for(let u=0;u<c;u++)for(let v=0;v<o;v++){let _=v+l*u,M=v+l*(u+1),T=v+1+l*(u+1),C=v+1+l*u;p.push(_,M,C),p.push(M,T,C)}this.setIndex(p),this.setAttribute("position",new te(g,3)),this.setAttribute("normal",new te(x,3)),this.setAttribute("uv",new te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Rp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Cp=`#ifdef USE_ALPHAHASH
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
#endif`,Ip=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Pp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Lp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Dp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Up=`#ifdef USE_AOMAP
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
#endif`,Np=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Fp=`#ifdef USE_BATCHING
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
#endif`,kp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Op=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Hp=`#ifdef USE_IRIDESCENCE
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
#endif`,Vp=`#ifdef USE_BUMPMAP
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
#endif`,Gp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Wp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Xp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Yp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,$p=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Zp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Jp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Kp=`#define PI 3.141592653589793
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
} // validated`,jp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Qp=`vec3 transformedNormal = objectNormal;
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
#endif`,t0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,e0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,n0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,i0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,s0="gl_FragColor = linearToOutputTexel( gl_FragColor );",r0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,a0=`#ifdef USE_ENVMAP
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
#endif`,o0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,c0=`#ifdef USE_ENVMAP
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
#endif`,l0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,h0=`#ifdef USE_ENVMAP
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
#endif`,u0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,d0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,f0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,p0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,m0=`#ifdef USE_GRADIENTMAP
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
}`,g0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,x0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,v0=`uniform bool receiveShadow;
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
#endif`,y0=`#ifdef USE_ENVMAP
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
#endif`,M0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,b0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,S0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,E0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,w0=`PhysicalMaterial material;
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
#endif`,T0=`struct PhysicalMaterial {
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
}`,A0=`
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
#endif`,R0=`#if defined( RE_IndirectDiffuse )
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
#endif`,C0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,I0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,P0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,L0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,D0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,U0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,N0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,F0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,k0=`#if defined( USE_POINTS_UV )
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
#endif`,O0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,z0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,B0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,H0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,V0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,G0=`#ifdef USE_MORPHTARGETS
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
#endif`,W0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,X0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,q0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Y0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Z0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,J0=`#ifdef USE_NORMALMAP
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
#endif`,K0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,j0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Q0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,em=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,nm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,im=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,am=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,om=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,um=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,dm=`float getShadowMask() {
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
}`,fm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,pm=`#ifdef USE_SKINNING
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
#endif`,mm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gm=`#ifdef USE_SKINNING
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
#endif`,xm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_m=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ym=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Mm=`#ifdef USE_TRANSMISSION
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
#endif`,bm=`#ifdef USE_TRANSMISSION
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
#endif`,Sm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Em=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Am=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Rm=`uniform sampler2D t2D;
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
}`,Cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Im=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Pm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dm=`#include <common>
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
}`,Um=`#if DEPTH_PACKING == 3200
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
}`,Nm=`#define DISTANCE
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
}`,Fm=`#define DISTANCE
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
}`,km=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Om=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zm=`uniform float scale;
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
}`,Bm=`uniform vec3 diffuse;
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
}`,Hm=`#include <common>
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
}`,Vm=`uniform vec3 diffuse;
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
}`,Gm=`#define LAMBERT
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
}`,Wm=`#define LAMBERT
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
}`,Xm=`#define MATCAP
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
}`,qm=`#define MATCAP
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
}`,Ym=`#define NORMAL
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
}`,$m=`#define NORMAL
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
}`,Zm=`#define PHONG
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
}`,Jm=`#define PHONG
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
}`,Km=`#define STANDARD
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
}`,jm=`#define STANDARD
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
}`,Qm=`#define TOON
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
}`,tg=`#define TOON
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
}`,eg=`uniform float size;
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
}`,ng=`uniform vec3 diffuse;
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
}`,ig=`#include <common>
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
}`,sg=`uniform vec3 color;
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
}`,rg=`uniform float rotation;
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
}`,ag=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:Rp,alphahash_pars_fragment:Cp,alphamap_fragment:Ip,alphamap_pars_fragment:Pp,alphatest_fragment:Lp,alphatest_pars_fragment:Dp,aomap_fragment:Up,aomap_pars_fragment:Np,batching_pars_vertex:Fp,batching_vertex:kp,begin_vertex:Op,beginnormal_vertex:zp,bsdfs:Bp,iridescence_fragment:Hp,bumpmap_pars_fragment:Vp,clipping_planes_fragment:Gp,clipping_planes_pars_fragment:Wp,clipping_planes_pars_vertex:Xp,clipping_planes_vertex:qp,color_fragment:Yp,color_pars_fragment:$p,color_pars_vertex:Zp,color_vertex:Jp,common:Kp,cube_uv_reflection_fragment:jp,defaultnormal_vertex:Qp,displacementmap_pars_vertex:t0,displacementmap_vertex:e0,emissivemap_fragment:n0,emissivemap_pars_fragment:i0,colorspace_fragment:s0,colorspace_pars_fragment:r0,envmap_fragment:a0,envmap_common_pars_fragment:o0,envmap_pars_fragment:c0,envmap_pars_vertex:l0,envmap_physical_pars_fragment:y0,envmap_vertex:h0,fog_vertex:u0,fog_pars_vertex:d0,fog_fragment:f0,fog_pars_fragment:p0,gradientmap_pars_fragment:m0,lightmap_pars_fragment:g0,lights_lambert_fragment:x0,lights_lambert_pars_fragment:_0,lights_pars_begin:v0,lights_toon_fragment:M0,lights_toon_pars_fragment:b0,lights_phong_fragment:S0,lights_phong_pars_fragment:E0,lights_physical_fragment:w0,lights_physical_pars_fragment:T0,lights_fragment_begin:A0,lights_fragment_maps:R0,lights_fragment_end:C0,logdepthbuf_fragment:I0,logdepthbuf_pars_fragment:P0,logdepthbuf_pars_vertex:L0,logdepthbuf_vertex:D0,map_fragment:U0,map_pars_fragment:N0,map_particle_fragment:F0,map_particle_pars_fragment:k0,metalnessmap_fragment:O0,metalnessmap_pars_fragment:z0,morphinstance_vertex:B0,morphcolor_vertex:H0,morphnormal_vertex:V0,morphtarget_pars_vertex:G0,morphtarget_vertex:W0,normal_fragment_begin:X0,normal_fragment_maps:q0,normal_pars_fragment:Y0,normal_pars_vertex:$0,normal_vertex:Z0,normalmap_pars_fragment:J0,clearcoat_normal_fragment_begin:K0,clearcoat_normal_fragment_maps:j0,clearcoat_pars_fragment:Q0,iridescence_pars_fragment:tm,opaque_fragment:em,packing:nm,premultiplied_alpha_fragment:im,project_vertex:sm,dithering_fragment:rm,dithering_pars_fragment:am,roughnessmap_fragment:om,roughnessmap_pars_fragment:cm,shadowmap_pars_fragment:lm,shadowmap_pars_vertex:hm,shadowmap_vertex:um,shadowmask_pars_fragment:dm,skinbase_vertex:fm,skinning_pars_vertex:pm,skinning_vertex:mm,skinnormal_vertex:gm,specularmap_fragment:xm,specularmap_pars_fragment:_m,tonemapping_fragment:vm,tonemapping_pars_fragment:ym,transmission_fragment:Mm,transmission_pars_fragment:bm,uv_pars_fragment:Sm,uv_pars_vertex:Em,uv_vertex:wm,worldpos_vertex:Tm,background_vert:Am,background_frag:Rm,backgroundCube_vert:Cm,backgroundCube_frag:Im,cube_vert:Pm,cube_frag:Lm,depth_vert:Dm,depth_frag:Um,distanceRGBA_vert:Nm,distanceRGBA_frag:Fm,equirect_vert:km,equirect_frag:Om,linedashed_vert:zm,linedashed_frag:Bm,meshbasic_vert:Hm,meshbasic_frag:Vm,meshlambert_vert:Gm,meshlambert_frag:Wm,meshmatcap_vert:Xm,meshmatcap_frag:qm,meshnormal_vert:Ym,meshnormal_frag:$m,meshphong_vert:Zm,meshphong_frag:Jm,meshphysical_vert:Km,meshphysical_frag:jm,meshtoon_vert:Qm,meshtoon_frag:tg,points_vert:eg,points_frag:ng,shadow_vert:ig,shadow_frag:sg,sprite_vert:rg,sprite_frag:ag},yt={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},Dn={basic:{uniforms:Ke([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:Ke([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Bt(0)}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:Ke([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:Ke([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:Ke([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new Bt(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:Ke([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:Ke([yt.points,yt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:Ke([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:Ke([yt.common,yt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:Ke([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:Ke([yt.sprite,yt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distanceRGBA:{uniforms:Ke([yt.common,yt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distanceRGBA_vert,fragmentShader:Jt.distanceRGBA_frag},shadow:{uniforms:Ke([yt.lights,yt.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};Dn.physical={uniforms:Ke([Dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};var ra={r:0,b:0,g:0},Fi=new kn,og=new re;function cg(i,t,e,n,s,r,a){let o=new Bt(0),c=r===!0?0:1,l,h,d=null,f=0,p=null;function g(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?e:t).get(_)),_}function x(v){let _=!1,M=g(v);M===null?u(o,c):M&&M.isColor&&(u(M,1),_=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(v,_){let M=g(_);M&&(M.isCubeTexture||M.mapping===Qa)?(h===void 0&&(h=new ct(new ue(1,1,1),new xn({name:"BackgroundCubeMaterial",uniforms:Us(Dn.backgroundCube.uniforms),vertexShader:Dn.backgroundCube.vertexShader,fragmentShader:Dn.backgroundCube.fragmentShader,side:Ge,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Fi.copy(_.backgroundRotation),Fi.x*=-1,Fi.y*=-1,Fi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Fi.y*=-1,Fi.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(og.makeRotationFromEuler(Fi)),h.material.toneMapped=se.getTransfer(M.colorSpace)!==me,(d!==M||f!==M.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,d=M,f=M.version,p=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new ct(new On(2,2),new xn({name:"BackgroundMaterial",uniforms:Us(Dn.background.uniforms),vertexShader:Dn.background.vertexShader,fragmentShader:Dn.background.fragmentShader,side:Mi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=se.getTransfer(M.colorSpace)!==me,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(d!==M||f!==M.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,d=M,f=M.version,p=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function u(v,_){v.getRGB(ra,Ku(i)),n.buffers.color.setClear(ra.r,ra.g,ra.b,_,a)}return{getClearColor:function(){return o},setClearColor:function(v,_=1){o.set(v),c=_,u(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,u(o,c)},render:x,addToRenderList:m}}function lg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(y,A,F,O,k){let K=!1,V=d(O,F,A);r!==V&&(r=V,l(r.object)),K=p(y,O,F,k),K&&g(y,O,F,k),k!==null&&t.update(k,i.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,M(y,A,F,O),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function c(){return i.createVertexArray()}function l(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function d(y,A,F){let O=F.wireframe===!0,k=n[y.id];k===void 0&&(k={},n[y.id]=k);let K=k[A.id];K===void 0&&(K={},k[A.id]=K);let V=K[O];return V===void 0&&(V=f(c()),K[O]=V),V}function f(y){let A=[],F=[],O=[];for(let k=0;k<e;k++)A[k]=0,F[k]=0,O[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:F,attributeDivisors:O,object:y,attributes:{},index:null}}function p(y,A,F,O){let k=r.attributes,K=A.attributes,V=0,W=F.getAttributes();for(let L in W)if(W[L].location>=0){let at=k[L],dt=K[L];if(dt===void 0&&(L==="instanceMatrix"&&y.instanceMatrix&&(dt=y.instanceMatrix),L==="instanceColor"&&y.instanceColor&&(dt=y.instanceColor)),at===void 0||at.attribute!==dt||dt&&at.data!==dt.data)return!0;V++}return r.attributesNum!==V||r.index!==O}function g(y,A,F,O){let k={},K=A.attributes,V=0,W=F.getAttributes();for(let L in W)if(W[L].location>=0){let at=K[L];at===void 0&&(L==="instanceMatrix"&&y.instanceMatrix&&(at=y.instanceMatrix),L==="instanceColor"&&y.instanceColor&&(at=y.instanceColor));let dt={};dt.attribute=at,at&&at.data&&(dt.data=at.data),k[L]=dt,V++}r.attributes=k,r.attributesNum=V,r.index=O}function x(){let y=r.newAttributes;for(let A=0,F=y.length;A<F;A++)y[A]=0}function m(y){u(y,0)}function u(y,A){let F=r.newAttributes,O=r.enabledAttributes,k=r.attributeDivisors;F[y]=1,O[y]===0&&(i.enableVertexAttribArray(y),O[y]=1),k[y]!==A&&(i.vertexAttribDivisor(y,A),k[y]=A)}function v(){let y=r.newAttributes,A=r.enabledAttributes;for(let F=0,O=A.length;F<O;F++)A[F]!==y[F]&&(i.disableVertexAttribArray(F),A[F]=0)}function _(y,A,F,O,k,K,V){V===!0?i.vertexAttribIPointer(y,A,F,k,K):i.vertexAttribPointer(y,A,F,O,k,K)}function M(y,A,F,O){x();let k=O.attributes,K=F.getAttributes(),V=A.defaultAttributeValues;for(let W in K){let L=K[W];if(L.location>=0){let Y=k[W];if(Y===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&(Y=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&(Y=y.instanceColor)),Y!==void 0){let at=Y.normalized,dt=Y.itemSize,zt=t.get(Y);if(zt===void 0)continue;let Kt=zt.buffer,j=zt.type,lt=zt.bytesPerElement,wt=j===i.INT||j===i.UNSIGNED_INT||Y.gpuType===Pl;if(Y.isInterleavedBufferAttribute){let ft=Y.data,N=ft.stride,Z=Y.offset;if(ft.isInstancedInterleavedBuffer){for(let rt=0;rt<L.locationSize;rt++)u(L.location+rt,ft.meshPerAttribute);y.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let rt=0;rt<L.locationSize;rt++)m(L.location+rt);i.bindBuffer(i.ARRAY_BUFFER,Kt);for(let rt=0;rt<L.locationSize;rt++)_(L.location+rt,dt/L.locationSize,j,at,N*lt,(Z+dt/L.locationSize*rt)*lt,wt)}else{if(Y.isInstancedBufferAttribute){for(let ft=0;ft<L.locationSize;ft++)u(L.location+ft,Y.meshPerAttribute);y.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let ft=0;ft<L.locationSize;ft++)m(L.location+ft);i.bindBuffer(i.ARRAY_BUFFER,Kt);for(let ft=0;ft<L.locationSize;ft++)_(L.location+ft,dt/L.locationSize,j,at,dt*lt,dt/L.locationSize*ft*lt,wt)}}else if(V!==void 0){let at=V[W];if(at!==void 0)switch(at.length){case 2:i.vertexAttrib2fv(L.location,at);break;case 3:i.vertexAttrib3fv(L.location,at);break;case 4:i.vertexAttrib4fv(L.location,at);break;default:i.vertexAttrib1fv(L.location,at)}}}}v()}function T(){P();for(let y in n){let A=n[y];for(let F in A){let O=A[F];for(let k in O)h(O[k].object),delete O[k];delete A[F]}delete n[y]}}function C(y){if(n[y.id]===void 0)return;let A=n[y.id];for(let F in A){let O=A[F];for(let k in O)h(O[k].object),delete O[k];delete A[F]}delete n[y.id]}function R(y){for(let A in n){let F=n[A];if(F[y.id]===void 0)continue;let O=F[y.id];for(let k in O)h(O[k].object),delete O[k];delete F[y.id]}}function P(){b(),a=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:b,dispose:T,releaseStatesOfGeometry:C,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function hg(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,d){d!==0&&(i.drawArraysInstanced(n,l,h,d),e.update(h,n,d))}function o(l,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let p=0;for(let g=0;g<d;g++)p+=h[g];e.update(p,n,1)}function c(l,h,d,f){if(d===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)a(l[g],h[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,d);let g=0;for(let x=0;x<d;x++)g+=h[x]*f[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function ug(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==wn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){let P=R===Lr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==ii&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Nn&&!P)}function c(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:M,vertexTextures:T,maxSamples:C}}function dg(i){let t=this,e=null,n=0,s=!1,r=!1,a=new jn,o=new Yt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let p=d.length!==0||f||n!==0||s;return s=f,n=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,p){let g=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,u=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let v=r?0:n,_=v*4,M=u.clippingState||null;c.value=M,M=h(g,f,_,p);for(let T=0;T!==_;++T)M[T]=e[T];u.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,f,p,g){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let u=p+x*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<u)&&(m=new Float32Array(u));for(let _=0,M=p;_!==x;++_,M+=4)a.copy(d[_]).applyMatrix4(v,o),a.normal.toArray(m,M),m[M+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function fg(i){let t=new WeakMap;function e(a,o){return o===dc?a.mapping=Cs:o===fc&&(a.mapping=Is),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===dc||o===fc)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Yc(c.height);return l.fromEquirectangularTexture(i,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Ua=class extends La{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},bs=4,jh=[.125,.215,.35,.446,.526,.582],Bi=20,Xo=new Ua,Qh=new Bt,qo=null,Yo=0,$o=0,Zo=!1,Oi=(1+Math.sqrt(5))/2,gs=1/Oi,tu=[new U(-Oi,gs,0),new U(Oi,gs,0),new U(-gs,0,Oi),new U(gs,0,Oi),new U(0,Oi,-gs),new U(0,Oi,gs),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],zn=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){qo=this._renderer.getRenderTarget(),Yo=this._renderer.getActiveCubeFace(),$o=this._renderer.getActiveMipmapLevel(),Zo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=iu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(qo,Yo,$o),this._renderer.xr.enabled=Zo,t.scissorTest=!1,aa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Cs||t.mapping===Is?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),qo=this._renderer.getRenderTarget(),Yo=this._renderer.getActiveCubeFace(),$o=this._renderer.getActiveMipmapLevel(),Zo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Un,minFilter:Un,generateMipmaps:!1,type:Lr,format:wn,colorSpace:Bs,depthBuffer:!1},s=eu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=eu(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=pg(r)),this._blurMaterial=mg(r,t,e)}return s}_compileMaterial(t){let e=new ct(this._lodPlanes[0],t);this._renderer.compile(e,Xo)}_sceneToCubeUV(t,e,n,s){let o=new Le(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(Qh),h.toneMapping=yi,h.autoClear=!1;let p=new Ei({name:"PMREM.Background",side:Ge,depthWrite:!1,depthTest:!1}),g=new ct(new ue,p),x=!1,m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,x=!0):(p.color.copy(Qh),x=!0);for(let u=0;u<6;u++){let v=u%3;v===0?(o.up.set(0,c[u],0),o.lookAt(l[u],0,0)):v===1?(o.up.set(0,0,c[u]),o.lookAt(0,l[u],0)):(o.up.set(0,c[u],0),o.lookAt(0,0,l[u]));let _=this._cubeSize;aa(s,v*_,u>2?_:0,_,_),h.setRenderTarget(s),x&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=d,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Cs||t.mapping===Is;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=iu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=nu());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new ct(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;aa(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,Xo)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=tu[(s-r-1)%tu.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new ct(this._lodPlanes[s],l),f=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Bi-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Bi;m>Bi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Bi}`);let u=[],v=0;for(let R=0;R<Bi;++R){let P=R/x,b=Math.exp(-P*P/2);u.push(b),R===0?v+=b:R<m&&(v+=2*b)}for(let R=0;R<u.length;R++)u[R]=u[R]/v;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=u,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:_}=this;f.dTheta.value=g,f.mipInt.value=_-n;let M=this._sizeLods[s],T=3*M*(s>_-bs?s-_+bs:0),C=4*(this._cubeSize-M);aa(e,T,C,3*M,2*M),c.setRenderTarget(e),c.render(d,Xo)}};function pg(i){let t=[],e=[],n=[],s=i,r=i-bs+1+jh.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>i-bs?c=jh[a-i+bs-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,d=1+l,f=[h,h,d,h,d,d,h,h,d,d,h,d],p=6,g=6,x=3,m=2,u=1,v=new Float32Array(x*g*p),_=new Float32Array(m*g*p),M=new Float32Array(u*g*p);for(let C=0;C<p;C++){let R=C%3*2/3-1,P=C>2?0:-1,b=[R,P,0,R+2/3,P,0,R+2/3,P+1,0,R,P,0,R+2/3,P+1,0,R,P+1,0];v.set(b,x*g*C),_.set(f,m*g*C);let y=[C,C,C,C,C,C];M.set(y,u*g*C)}let T=new De;T.setAttribute("position",new We(v,x)),T.setAttribute("uv",new We(_,m)),T.setAttribute("faceIndex",new We(M,u)),t.push(T),s>bs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function eu(i,t,e){let n=new si(i,t,e);return n.texture.mapping=Qa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function aa(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function mg(i,t,e){let n=new Float32Array(Bi),s=new U(0,1,0);return new xn({name:"SphericalGaussianBlur",defines:{n:Bi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Hl(),fragmentShader:`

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
		`,blending:vi,depthTest:!1,depthWrite:!1})}function nu(){return new xn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Hl(),fragmentShader:`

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
		`,blending:vi,depthTest:!1,depthWrite:!1})}function iu(){return new xn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Hl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:vi,depthTest:!1,depthWrite:!1})}function Hl(){return`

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
	`}function gg(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===dc||c===fc,h=c===Cs||c===Is;if(l||h){let d=t.get(o),f=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new zn(i)),d=l?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{let p=o.image;return l&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new zn(i)),d=l?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function xg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&fr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function _g(i,t,e,n){let s={},r=new WeakMap;function a(d){let f=d.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);for(let g in f.morphAttributes){let x=f.morphAttributes[g];for(let m=0,u=x.length;m<u;m++)t.remove(x[m])}f.removeEventListener("dispose",a),delete s[f.id];let p=r.get(f);p&&(t.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(d,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function c(d){let f=d.attributes;for(let g in f)t.update(f[g],i.ARRAY_BUFFER);let p=d.morphAttributes;for(let g in p){let x=p[g];for(let m=0,u=x.length;m<u;m++)t.update(x[m],i.ARRAY_BUFFER)}}function l(d){let f=[],p=d.index,g=d.attributes.position,x=0;if(p!==null){let v=p.array;x=p.version;for(let _=0,M=v.length;_<M;_+=3){let T=v[_+0],C=v[_+1],R=v[_+2];f.push(T,C,C,R,R,T)}}else if(g!==void 0){let v=g.array;x=g.version;for(let _=0,M=v.length/3-1;_<M;_+=3){let T=_+0,C=_+1,R=_+2;f.push(T,C,C,R,R,T)}}else return;let m=new(Zu(f)?Pa:Ia)(f,1);m.version=x;let u=r.get(d);u&&t.remove(u),r.set(d,m)}function h(d){let f=r.get(d);if(f){let p=d.index;p!==null&&f.version<p.version&&l(d)}else l(d);return r.get(d)}return{get:o,update:c,getWireframeAttribute:h}}function vg(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,p){i.drawElements(n,p,r,f*a),e.update(p,n,1)}function l(f,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,f*a,g),e.update(p,n,g))}function h(f,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,g);let m=0;for(let u=0;u<g;u++)m+=p[u];e.update(m,n,1)}function d(f,p,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let u=0;u<f.length;u++)l(f[u]/a,p[u],x[u]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,x,0,g);let u=0;for(let v=0;v<g;v++)u+=p[v]*x[v];e.update(u,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function yg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Mg(i,t,e){let n=new WeakMap,s=new ge;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==d){let b=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],u=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],_=0;p===!0&&(_=1),g===!0&&(_=2),x===!0&&(_=3);let M=o.attributes.position.count*_,T=1;M>t.maxTextureSize&&(T=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let C=new Float32Array(M*T*4*d),R=new Aa(C,M,T,d);R.type=Nn,R.needsUpdate=!0;let P=_*4;for(let y=0;y<d;y++){let A=m[y],F=u[y],O=v[y],k=M*T*4*y;for(let K=0;K<A.count;K++){let V=K*P;p===!0&&(s.fromBufferAttribute(A,K),C[k+V+0]=s.x,C[k+V+1]=s.y,C[k+V+2]=s.z,C[k+V+3]=0),g===!0&&(s.fromBufferAttribute(F,K),C[k+V+4]=s.x,C[k+V+5]=s.y,C[k+V+6]=s.z,C[k+V+7]=0),x===!0&&(s.fromBufferAttribute(O,K),C[k+V+8]=s.x,C[k+V+9]=s.y,C[k+V+10]=s.z,C[k+V+11]=O.itemSize===4?s.w:1)}}f={count:d,texture:R,size:new ht(M,T)},n.set(o,f),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let x=0;x<l.length;x++)p+=l[x];let g=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function bg(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,d=t.get(c,h);if(s.get(d)!==l&&(t.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return d}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}var Na=class extends en{constructor(t,e,n,s,r,a,o,c,l,h=ws){if(h!==ws&&h!==Ls)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ws&&(n=Vi),n===void 0&&h===Ls&&(n=Ps),super(null,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:hn,this.minFilter=c!==void 0?c:hn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Qu=new en,su=new Na(1,1),td=new Aa,ed=new Xc,nd=new Da,ru=[],au=[],ou=new Float32Array(16),cu=new Float32Array(9),lu=new Float32Array(4);function Hs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=ru[s];if(r===void 0&&(r=new Float32Array(s),ru[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Oe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ze(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function eo(i,t){let e=au[t];e===void 0&&(e=new Int32Array(t),au[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Sg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Eg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2fv(this.addr,t),ze(e,t)}}function wg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Oe(e,t))return;i.uniform3fv(this.addr,t),ze(e,t)}}function Tg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4fv(this.addr,t),ze(e,t)}}function Ag(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ze(e,t)}else{if(Oe(e,n))return;lu.set(n),i.uniformMatrix2fv(this.addr,!1,lu),ze(e,n)}}function Rg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ze(e,t)}else{if(Oe(e,n))return;cu.set(n),i.uniformMatrix3fv(this.addr,!1,cu),ze(e,n)}}function Cg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ze(e,t)}else{if(Oe(e,n))return;ou.set(n),i.uniformMatrix4fv(this.addr,!1,ou),ze(e,n)}}function Ig(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Pg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2iv(this.addr,t),ze(e,t)}}function Lg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3iv(this.addr,t),ze(e,t)}}function Dg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4iv(this.addr,t),ze(e,t)}}function Ug(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Ng(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2uiv(this.addr,t),ze(e,t)}}function Fg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3uiv(this.addr,t),ze(e,t)}}function kg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4uiv(this.addr,t),ze(e,t)}}function Og(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(su.compareFunction=$u,r=su):r=Qu,e.setTexture2D(t||r,s)}function zg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ed,s)}function Bg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||nd,s)}function Hg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||td,s)}function Vg(i){switch(i){case 5126:return Sg;case 35664:return Eg;case 35665:return wg;case 35666:return Tg;case 35674:return Ag;case 35675:return Rg;case 35676:return Cg;case 5124:case 35670:return Ig;case 35667:case 35671:return Pg;case 35668:case 35672:return Lg;case 35669:case 35673:return Dg;case 5125:return Ug;case 36294:return Ng;case 36295:return Fg;case 36296:return kg;case 35678:case 36198:case 36298:case 36306:case 35682:return Og;case 35679:case 36299:case 36307:return zg;case 35680:case 36300:case 36308:case 36293:return Bg;case 36289:case 36303:case 36311:case 36292:return Hg}}function Gg(i,t){i.uniform1fv(this.addr,t)}function Wg(i,t){let e=Hs(t,this.size,2);i.uniform2fv(this.addr,e)}function Xg(i,t){let e=Hs(t,this.size,3);i.uniform3fv(this.addr,e)}function qg(i,t){let e=Hs(t,this.size,4);i.uniform4fv(this.addr,e)}function Yg(i,t){let e=Hs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function $g(i,t){let e=Hs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Zg(i,t){let e=Hs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Jg(i,t){i.uniform1iv(this.addr,t)}function Kg(i,t){i.uniform2iv(this.addr,t)}function jg(i,t){i.uniform3iv(this.addr,t)}function Qg(i,t){i.uniform4iv(this.addr,t)}function tx(i,t){i.uniform1uiv(this.addr,t)}function ex(i,t){i.uniform2uiv(this.addr,t)}function nx(i,t){i.uniform3uiv(this.addr,t)}function ix(i,t){i.uniform4uiv(this.addr,t)}function sx(i,t,e){let n=this.cache,s=t.length,r=eo(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Qu,r[a])}function rx(i,t,e){let n=this.cache,s=t.length,r=eo(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||ed,r[a])}function ax(i,t,e){let n=this.cache,s=t.length,r=eo(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||nd,r[a])}function ox(i,t,e){let n=this.cache,s=t.length,r=eo(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||td,r[a])}function cx(i){switch(i){case 5126:return Gg;case 35664:return Wg;case 35665:return Xg;case 35666:return qg;case 35674:return Yg;case 35675:return $g;case 35676:return Zg;case 5124:case 35670:return Jg;case 35667:case 35671:return Kg;case 35668:case 35672:return jg;case 35669:case 35673:return Qg;case 5125:return tx;case 36294:return ex;case 36295:return nx;case 36296:return ix;case 35678:case 36198:case 36298:case 36306:case 35682:return sx;case 35679:case 36299:case 36307:return rx;case 35680:case 36300:case 36308:case 36293:return ax;case 36289:case 36303:case 36311:case 36292:return ox}}var $c=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Vg(e.type)}},Zc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=cx(e.type)}},Jc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Jo=/(\w+)(\])?(\[|\.)?/g;function hu(i,t){i.seq.push(t),i.map[t.id]=t}function lx(i,t,e){let n=i.name,s=n.length;for(Jo.lastIndex=0;;){let r=Jo.exec(n),a=Jo.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){hu(e,l===void 0?new $c(o,i,t):new Zc(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new Jc(o),hu(e,d)),e=d}}}var As=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);lx(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function uu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var hx=37297,ux=0;function dx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var du=new Yt;function fx(i){se._getMatrix(du,se.workingColorSpace,i);let t=`mat3( ${du.elements.map(e=>e.toFixed(4))} )`;switch(se.getTransfer(i)){case to:return[t,"LinearTransferOETF"];case me:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function fu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+dx(i.getShaderSource(t),a)}else return s}function px(i,t){let e=fx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function mx(i,t){let e;switch(t){case Af:e="Linear";break;case Rf:e="Reinhard";break;case Cf:e="Cineon";break;case Pr:e="ACESFilmic";break;case Pf:e="AgX";break;case Lf:e="Neutral";break;case If:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var oa=new U;function gx(){se.getLuminanceCoefficients(oa);let i=oa.x.toFixed(4),t=oa.y.toFixed(4),e=oa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(pr).join(`
`)}function _x(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function vx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function pr(i){return i!==""}function pu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function mu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var yx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Kc(i){return i.replace(yx,bx)}var Mx=new Map;function bx(i,t){let e=Jt[t];if(e===void 0){let n=Mx.get(t);if(n!==void 0)e=Jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Kc(e)}var Sx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gu(i){return i.replace(Sx,Ex)}function Ex(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function xu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function wx(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Nu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Il?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Kn&&(t="SHADOWMAP_TYPE_VSM"),t}function Tx(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Cs:case Is:t="ENVMAP_TYPE_CUBE";break;case Qa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Ax(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Is&&(t="ENVMAP_MODE_REFRACTION"),t}function Rx(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Fu:t="ENVMAP_BLENDING_MULTIPLY";break;case wf:t="ENVMAP_BLENDING_MIX";break;case Tf:t="ENVMAP_BLENDING_ADD";break}return t}function Cx(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Ix(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=wx(e),l=Tx(e),h=Ax(e),d=Rx(e),f=Cx(e),p=xx(e),g=_x(r),x=s.createProgram(),m,u,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(pr).join(`
`),m.length>0&&(m+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(pr).join(`
`),u.length>0&&(u+=`
`)):(m=[xu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(pr).join(`
`),u=[xu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==yi?"#define TONE_MAPPING":"",e.toneMapping!==yi?Jt.tonemapping_pars_fragment:"",e.toneMapping!==yi?mx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,px("linearToOutputTexel",e.outputColorSpace),gx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(pr).join(`
`)),a=Kc(a),a=pu(a,e),a=mu(a,e),o=Kc(o),o=pu(o,e),o=mu(o,e),a=gu(a),o=gu(o),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,u=["#define varying in",e.glslVersion===Ih?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ih?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let _=v+m+a,M=v+u+o,T=uu(s,s.VERTEX_SHADER,_),C=uu(s,s.FRAGMENT_SHADER,M);s.attachShader(x,T),s.attachShader(x,C),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function R(A){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(x).trim(),O=s.getShaderInfoLog(T).trim(),k=s.getShaderInfoLog(C).trim(),K=!0,V=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(K=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,T,C);else{let W=fu(s,T,"vertex"),L=fu(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+F+`
`+W+`
`+L)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(O===""||k==="")&&(V=!1);V&&(A.diagnostics={runnable:K,programLog:F,vertexShader:{log:O,prefix:m},fragmentShader:{log:k,prefix:u}})}s.deleteShader(T),s.deleteShader(C),P=new As(s,x),b=vx(s,x)}let P;this.getUniforms=function(){return P===void 0&&R(this),P};let b;this.getAttributes=function(){return b===void 0&&R(this),b};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(x,hx)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ux++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=C,this}var Px=0,jc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Qc(t),e.set(t,n)),n}},Qc=class{constructor(t){this.id=Px++,this.code=t,this.usedTimes=0}};function Lx(i,t,e,n,s,r,a){let o=new Ca,c=new jc,l=new Set,h=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return l.add(b),b===0?"uv":`uv${b}`}function m(b,y,A,F,O){let k=F.fog,K=O.geometry,V=b.isMeshStandardMaterial?F.environment:null,W=(b.isMeshStandardMaterial?e:t).get(b.envMap||V),L=W&&W.mapping===Qa?W.image.height:null,Y=g[b.type];b.precision!==null&&(p=s.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));let at=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,dt=at!==void 0?at.length:0,zt=0;K.morphAttributes.position!==void 0&&(zt=1),K.morphAttributes.normal!==void 0&&(zt=2),K.morphAttributes.color!==void 0&&(zt=3);let Kt,j,lt,wt;if(Y){let de=Dn[Y];Kt=de.vertexShader,j=de.fragmentShader}else Kt=b.vertexShader,j=b.fragmentShader,c.update(b),lt=c.getVertexShaderID(b),wt=c.getFragmentShaderID(b);let ft=i.getRenderTarget(),N=i.state.buffers.depth.getReversed(),Z=O.isInstancedMesh===!0,rt=O.isBatchedMesh===!0,mt=!!b.map,J=!!b.matcap,st=!!W,D=!!b.aoMap,Pt=!!b.lightMap,ot=!!b.bumpMap,Tt=!!b.normalMap,gt=!!b.displacementMap,Ht=!!b.emissiveMap,Mt=!!b.metalnessMap,I=!!b.roughnessMap,S=b.anisotropy>0,G=b.clearcoat>0,Q=b.dispersion>0,nt=b.iridescence>0,$=b.sheen>0,St=b.transmission>0,vt=S&&!!b.anisotropyMap,Ct=G&&!!b.clearcoatMap,Qt=G&&!!b.clearcoatNormalMap,ut=G&&!!b.clearcoatRoughnessMap,Lt=nt&&!!b.iridescenceMap,Vt=nt&&!!b.iridescenceThicknessMap,Gt=$&&!!b.sheenColorMap,Dt=$&&!!b.sheenRoughnessMap,ie=!!b.specularMap,Zt=!!b.specularColorMap,ve=!!b.specularIntensityMap,z=St&&!!b.transmissionMap,Et=St&&!!b.thicknessMap,tt=!!b.gradientMap,it=!!b.alphaMap,It=b.alphaTest>0,At=!!b.alphaHash,Xt=!!b.extensions,Re=yi;b.toneMapped&&(ft===null||ft.isXRRenderTarget===!0)&&(Re=i.toneMapping);let qe={shaderID:Y,shaderType:b.type,shaderName:b.name,vertexShader:Kt,fragmentShader:j,defines:b.defines,customVertexShaderID:lt,customFragmentShaderID:wt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:rt,batchingColor:rt&&O._colorsTexture!==null,instancing:Z,instancingColor:Z&&O.instanceColor!==null,instancingMorph:Z&&O.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ft===null?i.outputColorSpace:ft.isXRRenderTarget===!0?ft.texture.colorSpace:Bs,alphaToCoverage:!!b.alphaToCoverage,map:mt,matcap:J,envMap:st,envMapMode:st&&W.mapping,envMapCubeUVHeight:L,aoMap:D,lightMap:Pt,bumpMap:ot,normalMap:Tt,displacementMap:f&&gt,emissiveMap:Ht,normalMapObjectSpace:Tt&&b.normalMapType===Ff,normalMapTangentSpace:Tt&&b.normalMapType===Yu,metalnessMap:Mt,roughnessMap:I,anisotropy:S,anisotropyMap:vt,clearcoat:G,clearcoatMap:Ct,clearcoatNormalMap:Qt,clearcoatRoughnessMap:ut,dispersion:Q,iridescence:nt,iridescenceMap:Lt,iridescenceThicknessMap:Vt,sheen:$,sheenColorMap:Gt,sheenRoughnessMap:Dt,specularMap:ie,specularColorMap:Zt,specularIntensityMap:ve,transmission:St,transmissionMap:z,thicknessMap:Et,gradientMap:tt,opaque:b.transparent===!1&&b.blending===Es&&b.alphaToCoverage===!1,alphaMap:it,alphaTest:It,alphaHash:At,combine:b.combine,mapUv:mt&&x(b.map.channel),aoMapUv:D&&x(b.aoMap.channel),lightMapUv:Pt&&x(b.lightMap.channel),bumpMapUv:ot&&x(b.bumpMap.channel),normalMapUv:Tt&&x(b.normalMap.channel),displacementMapUv:gt&&x(b.displacementMap.channel),emissiveMapUv:Ht&&x(b.emissiveMap.channel),metalnessMapUv:Mt&&x(b.metalnessMap.channel),roughnessMapUv:I&&x(b.roughnessMap.channel),anisotropyMapUv:vt&&x(b.anisotropyMap.channel),clearcoatMapUv:Ct&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:Qt&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ut&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Lt&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:Vt&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:Gt&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Dt&&x(b.sheenRoughnessMap.channel),specularMapUv:ie&&x(b.specularMap.channel),specularColorMapUv:Zt&&x(b.specularColorMap.channel),specularIntensityMapUv:ve&&x(b.specularIntensityMap.channel),transmissionMapUv:z&&x(b.transmissionMap.channel),thicknessMapUv:Et&&x(b.thicknessMap.channel),alphaMapUv:it&&x(b.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(Tt||S),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!K.attributes.uv&&(mt||it),fog:!!k,useFog:b.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:N,skinning:O.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:dt,morphTextureStride:zt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:Re,decodeVideoTexture:mt&&b.map.isVideoTexture===!0&&se.getTransfer(b.map.colorSpace)===me,decodeVideoTextureEmissive:Ht&&b.emissiveMap.isVideoTexture===!0&&se.getTransfer(b.emissiveMap.colorSpace)===me,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Qn,flipSided:b.side===Ge,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Xt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xt&&b.extensions.multiDraw===!0||rt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return qe.vertexUv1s=l.has(1),qe.vertexUv2s=l.has(2),qe.vertexUv3s=l.has(3),l.clear(),qe}function u(b){let y=[];if(b.shaderID?y.push(b.shaderID):(y.push(b.customVertexShaderID),y.push(b.customFragmentShaderID)),b.defines!==void 0)for(let A in b.defines)y.push(A),y.push(b.defines[A]);return b.isRawShaderMaterial===!1&&(v(y,b),_(y,b),y.push(i.outputColorSpace)),y.push(b.customProgramCacheKey),y.join()}function v(b,y){b.push(y.precision),b.push(y.outputColorSpace),b.push(y.envMapMode),b.push(y.envMapCubeUVHeight),b.push(y.mapUv),b.push(y.alphaMapUv),b.push(y.lightMapUv),b.push(y.aoMapUv),b.push(y.bumpMapUv),b.push(y.normalMapUv),b.push(y.displacementMapUv),b.push(y.emissiveMapUv),b.push(y.metalnessMapUv),b.push(y.roughnessMapUv),b.push(y.anisotropyMapUv),b.push(y.clearcoatMapUv),b.push(y.clearcoatNormalMapUv),b.push(y.clearcoatRoughnessMapUv),b.push(y.iridescenceMapUv),b.push(y.iridescenceThicknessMapUv),b.push(y.sheenColorMapUv),b.push(y.sheenRoughnessMapUv),b.push(y.specularMapUv),b.push(y.specularColorMapUv),b.push(y.specularIntensityMapUv),b.push(y.transmissionMapUv),b.push(y.thicknessMapUv),b.push(y.combine),b.push(y.fogExp2),b.push(y.sizeAttenuation),b.push(y.morphTargetsCount),b.push(y.morphAttributeCount),b.push(y.numDirLights),b.push(y.numPointLights),b.push(y.numSpotLights),b.push(y.numSpotLightMaps),b.push(y.numHemiLights),b.push(y.numRectAreaLights),b.push(y.numDirLightShadows),b.push(y.numPointLightShadows),b.push(y.numSpotLightShadows),b.push(y.numSpotLightShadowsWithMaps),b.push(y.numLightProbes),b.push(y.shadowMapType),b.push(y.toneMapping),b.push(y.numClippingPlanes),b.push(y.numClipIntersection),b.push(y.depthPacking)}function _(b,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),b.push(o.mask)}function M(b){let y=g[b.type],A;if(y){let F=Dn[y];A=Bl.clone(F.uniforms)}else A=b.uniforms;return A}function T(b,y){let A;for(let F=0,O=h.length;F<O;F++){let k=h[F];if(k.cacheKey===y){A=k,++A.usedTimes;break}}return A===void 0&&(A=new Ix(i,y,b,r),h.push(A)),A}function C(b){if(--b.usedTimes===0){let y=h.indexOf(b);h[y]=h[h.length-1],h.pop(),b.destroy()}}function R(b){c.remove(b)}function P(){c.dispose()}return{getParameters:m,getProgramCacheKey:u,getUniforms:M,acquireProgram:T,releaseProgram:C,releaseShaderCache:R,programs:h,dispose:P}}function Dx(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Ux(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function _u(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function vu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d,f,p,g,x,m){let u=i[t];return u===void 0?(u={id:d.id,object:d,geometry:f,material:p,groupOrder:g,renderOrder:d.renderOrder,z:x,group:m},i[t]=u):(u.id=d.id,u.object=d,u.geometry=f,u.material=p,u.groupOrder=g,u.renderOrder=d.renderOrder,u.z=x,u.group=m),t++,u}function o(d,f,p,g,x,m){let u=a(d,f,p,g,x,m);p.transmission>0?n.push(u):p.transparent===!0?s.push(u):e.push(u)}function c(d,f,p,g,x,m){let u=a(d,f,p,g,x,m);p.transmission>0?n.unshift(u):p.transparent===!0?s.unshift(u):e.unshift(u)}function l(d,f){e.length>1&&e.sort(d||Ux),n.length>1&&n.sort(f||_u),s.length>1&&s.sort(f||_u)}function h(){for(let d=t,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function Nx(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new vu,i.set(n,[a])):s>=r.length?(a=new vu,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Fx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new Bt};break;case"SpotLight":e={position:new U,direction:new U,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":e={color:new Bt,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function kx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Ox=0;function zx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Bx(i){let t=new Fx,e=kx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new U);let s=new U,r=new re,a=new re;function o(l){let h=0,d=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let p=0,g=0,x=0,m=0,u=0,v=0,_=0,M=0,T=0,C=0,R=0;l.sort(zx);for(let b=0,y=l.length;b<y;b++){let A=l[b],F=A.color,O=A.intensity,k=A.distance,K=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=F.r*O,d+=F.g*O,f+=F.b*O;else if(A.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(A.sh.coefficients[V],O);R++}else if(A.isDirectionalLight){let V=t.get(A);if(V.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let W=A.shadow,L=e.get(A);L.shadowIntensity=W.intensity,L.shadowBias=W.bias,L.shadowNormalBias=W.normalBias,L.shadowRadius=W.radius,L.shadowMapSize=W.mapSize,n.directionalShadow[p]=L,n.directionalShadowMap[p]=K,n.directionalShadowMatrix[p]=A.shadow.matrix,v++}n.directional[p]=V,p++}else if(A.isSpotLight){let V=t.get(A);V.position.setFromMatrixPosition(A.matrixWorld),V.color.copy(F).multiplyScalar(O),V.distance=k,V.coneCos=Math.cos(A.angle),V.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),V.decay=A.decay,n.spot[x]=V;let W=A.shadow;if(A.map&&(n.spotLightMap[T]=A.map,T++,W.updateMatrices(A),A.castShadow&&C++),n.spotLightMatrix[x]=W.matrix,A.castShadow){let L=e.get(A);L.shadowIntensity=W.intensity,L.shadowBias=W.bias,L.shadowNormalBias=W.normalBias,L.shadowRadius=W.radius,L.shadowMapSize=W.mapSize,n.spotShadow[x]=L,n.spotShadowMap[x]=K,M++}x++}else if(A.isRectAreaLight){let V=t.get(A);V.color.copy(F).multiplyScalar(O),V.halfWidth.set(A.width*.5,0,0),V.halfHeight.set(0,A.height*.5,0),n.rectArea[m]=V,m++}else if(A.isPointLight){let V=t.get(A);if(V.color.copy(A.color).multiplyScalar(A.intensity),V.distance=A.distance,V.decay=A.decay,A.castShadow){let W=A.shadow,L=e.get(A);L.shadowIntensity=W.intensity,L.shadowBias=W.bias,L.shadowNormalBias=W.normalBias,L.shadowRadius=W.radius,L.shadowMapSize=W.mapSize,L.shadowCameraNear=W.camera.near,L.shadowCameraFar=W.camera.far,n.pointShadow[g]=L,n.pointShadowMap[g]=K,n.pointShadowMatrix[g]=A.shadow.matrix,_++}n.point[g]=V,g++}else if(A.isHemisphereLight){let V=t.get(A);V.skyColor.copy(A.color).multiplyScalar(O),V.groundColor.copy(A.groundColor).multiplyScalar(O),n.hemi[u]=V,u++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=yt.LTC_FLOAT_1,n.rectAreaLTC2=yt.LTC_FLOAT_2):(n.rectAreaLTC1=yt.LTC_HALF_1,n.rectAreaLTC2=yt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;let P=n.hash;(P.directionalLength!==p||P.pointLength!==g||P.spotLength!==x||P.rectAreaLength!==m||P.hemiLength!==u||P.numDirectionalShadows!==v||P.numPointShadows!==_||P.numSpotShadows!==M||P.numSpotMaps!==T||P.numLightProbes!==R)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=u,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=M+T-C,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=R,P.directionalLength=p,P.pointLength=g,P.spotLength=x,P.rectAreaLength=m,P.hemiLength=u,P.numDirectionalShadows=v,P.numPointShadows=_,P.numSpotShadows=M,P.numSpotMaps=T,P.numLightProbes=R,n.version=Ox++)}function c(l,h){let d=0,f=0,p=0,g=0,x=0,m=h.matrixWorldInverse;for(let u=0,v=l.length;u<v;u++){let _=l[u];if(_.isDirectionalLight){let M=n.directional[d];M.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),d++}else if(_.isSpotLight){let M=n.spot[p];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),p++}else if(_.isRectAreaLight){let M=n.rectArea[g];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(m),a.identity(),r.copy(_.matrixWorld),r.premultiply(m),a.extractRotation(r),M.halfWidth.set(_.width*.5,0,0),M.halfHeight.set(0,_.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),g++}else if(_.isPointLight){let M=n.point[f];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){let M=n.hemi[x];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(m),x++}}}return{setup:o,setupView:c,state:n}}function yu(i){let t=new Bx(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Hx(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new yu(i),t.set(s,[o])):r>=a.length?(o=new yu(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var tl=class extends ri{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Uf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},el=class extends ri{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Vx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Gx=`uniform sampler2D shadow_pass;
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
}`;function Wx(i,t,e){let n=new Sr,s=new ht,r=new ht,a=new ge,o=new tl({depthPacking:Nf}),c=new el,l={},h=e.maxTextureSize,d={[Mi]:Ge,[Ge]:Mi,[Qn]:Qn},f=new xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:Vx,fragmentShader:Gx}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new De;g.setAttribute("position",new We(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ct(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Nu;let u=this.type;this.render=function(C,R,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;let b=i.getRenderTarget(),y=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),F=i.state;F.setBlending(vi),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let O=u!==Kn&&this.type===Kn,k=u===Kn&&this.type!==Kn;for(let K=0,V=C.length;K<V;K++){let W=C[K],L=W.shadow;if(L===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;s.copy(L.mapSize);let Y=L.getFrameExtents();if(s.multiply(Y),r.copy(L.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Y.x),s.x=r.x*Y.x,L.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Y.y),s.y=r.y*Y.y,L.mapSize.y=r.y)),L.map===null||O===!0||k===!0){let dt=this.type!==Kn?{minFilter:hn,magFilter:hn}:{};L.map!==null&&L.map.dispose(),L.map=new si(s.x,s.y,dt),L.map.texture.name=W.name+".shadowMap",L.camera.updateProjectionMatrix()}i.setRenderTarget(L.map),i.clear();let at=L.getViewportCount();for(let dt=0;dt<at;dt++){let zt=L.getViewport(dt);a.set(r.x*zt.x,r.y*zt.y,r.x*zt.z,r.y*zt.w),F.viewport(a),L.updateMatrices(W,dt),n=L.getFrustum(),M(R,P,L.camera,W,this.type)}L.isPointLightShadow!==!0&&this.type===Kn&&v(L,P),L.needsUpdate=!1}u=this.type,m.needsUpdate=!1,i.setRenderTarget(b,y,A)};function v(C,R){let P=t.update(x);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,p.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new si(s.x,s.y)),f.uniforms.shadow_pass.value=C.map.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(R,null,P,f,x,null),p.uniforms.shadow_pass.value=C.mapPass.texture,p.uniforms.resolution.value=C.mapSize,p.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(R,null,P,p,x,null)}function _(C,R,P,b){let y=null,A=P.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(A!==void 0)y=A;else if(y=P.isPointLight===!0?c:o,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let F=y.uuid,O=R.uuid,k=l[F];k===void 0&&(k={},l[F]=k);let K=k[O];K===void 0&&(K=y.clone(),k[O]=K,R.addEventListener("dispose",T)),y=K}if(y.visible=R.visible,y.wireframe=R.wireframe,b===Kn?y.side=R.shadowSide!==null?R.shadowSide:R.side:y.side=R.shadowSide!==null?R.shadowSide:d[R.side],y.alphaMap=R.alphaMap,y.alphaTest=R.alphaTest,y.map=R.map,y.clipShadows=R.clipShadows,y.clippingPlanes=R.clippingPlanes,y.clipIntersection=R.clipIntersection,y.displacementMap=R.displacementMap,y.displacementScale=R.displacementScale,y.displacementBias=R.displacementBias,y.wireframeLinewidth=R.wireframeLinewidth,y.linewidth=R.linewidth,P.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let F=i.properties.get(y);F.light=P}return y}function M(C,R,P,b,y){if(C.visible===!1)return;if(C.layers.test(R.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&y===Kn)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,C.matrixWorld);let O=t.update(C),k=C.material;if(Array.isArray(k)){let K=O.groups;for(let V=0,W=K.length;V<W;V++){let L=K[V],Y=k[L.materialIndex];if(Y&&Y.visible){let at=_(C,Y,b,y);C.onBeforeShadow(i,C,R,P,O,at,L),i.renderBufferDirect(P,null,O,at,C,L),C.onAfterShadow(i,C,R,P,O,at,L)}}}else if(k.visible){let K=_(C,k,b,y);C.onBeforeShadow(i,C,R,P,O,K,null),i.renderBufferDirect(P,null,O,K,C,null),C.onAfterShadow(i,C,R,P,O,K,null)}}let F=C.children;for(let O=0,k=F.length;O<k;O++)M(F[O],R,P,b,y)}function T(C){C.target.removeEventListener("dispose",T);for(let P in l){let b=l[P],y=C.target.uuid;y in b&&(b[y].dispose(),delete b[y])}}}var Xx={[rc]:ac,[oc]:hc,[cc]:uc,[Rs]:lc,[ac]:rc,[hc]:oc,[uc]:cc,[lc]:Rs};function qx(i,t){function e(){let z=!1,Et=new ge,tt=null,it=new ge(0,0,0,0);return{setMask:function(It){tt!==It&&!z&&(i.colorMask(It,It,It,It),tt=It)},setLocked:function(It){z=It},setClear:function(It,At,Xt,Re,qe){qe===!0&&(It*=Re,At*=Re,Xt*=Re),Et.set(It,At,Xt,Re),it.equals(Et)===!1&&(i.clearColor(It,At,Xt,Re),it.copy(Et))},reset:function(){z=!1,tt=null,it.set(-1,0,0,0)}}}function n(){let z=!1,Et=!1,tt=null,it=null,It=null;return{setReversed:function(At){if(Et!==At){let Xt=t.get("EXT_clip_control");Et?Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT):Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT);let Re=It;It=null,this.setClear(Re)}Et=At},getReversed:function(){return Et},setTest:function(At){At?ft(i.DEPTH_TEST):N(i.DEPTH_TEST)},setMask:function(At){tt!==At&&!z&&(i.depthMask(At),tt=At)},setFunc:function(At){if(Et&&(At=Xx[At]),it!==At){switch(At){case rc:i.depthFunc(i.NEVER);break;case ac:i.depthFunc(i.ALWAYS);break;case oc:i.depthFunc(i.LESS);break;case Rs:i.depthFunc(i.LEQUAL);break;case cc:i.depthFunc(i.EQUAL);break;case lc:i.depthFunc(i.GEQUAL);break;case hc:i.depthFunc(i.GREATER);break;case uc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}it=At}},setLocked:function(At){z=At},setClear:function(At){It!==At&&(Et&&(At=1-At),i.clearDepth(At),It=At)},reset:function(){z=!1,tt=null,it=null,It=null,Et=!1}}}function s(){let z=!1,Et=null,tt=null,it=null,It=null,At=null,Xt=null,Re=null,qe=null;return{setTest:function(de){z||(de?ft(i.STENCIL_TEST):N(i.STENCIL_TEST))},setMask:function(de){Et!==de&&!z&&(i.stencilMask(de),Et=de)},setFunc:function(de,vn,Wn){(tt!==de||it!==vn||It!==Wn)&&(i.stencilFunc(de,vn,Wn),tt=de,it=vn,It=Wn)},setOp:function(de,vn,Wn){(At!==de||Xt!==vn||Re!==Wn)&&(i.stencilOp(de,vn,Wn),At=de,Xt=vn,Re=Wn)},setLocked:function(de){z=de},setClear:function(de){qe!==de&&(i.clearStencil(de),qe=de)},reset:function(){z=!1,Et=null,tt=null,it=null,It=null,At=null,Xt=null,Re=null,qe=null}}}let r=new e,a=new n,o=new s,c=new WeakMap,l=new WeakMap,h={},d={},f=new WeakMap,p=[],g=null,x=!1,m=null,u=null,v=null,_=null,M=null,T=null,C=null,R=new Bt(0,0,0),P=0,b=!1,y=null,A=null,F=null,O=null,k=null,K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,W=0,L=i.getParameter(i.VERSION);L.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(L)[1]),V=W>=1):L.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),V=W>=2);let Y=null,at={},dt=i.getParameter(i.SCISSOR_BOX),zt=i.getParameter(i.VIEWPORT),Kt=new ge().fromArray(dt),j=new ge().fromArray(zt);function lt(z,Et,tt,it){let It=new Uint8Array(4),At=i.createTexture();i.bindTexture(z,At),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xt=0;Xt<tt;Xt++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(Et,0,i.RGBA,1,1,it,0,i.RGBA,i.UNSIGNED_BYTE,It):i.texImage2D(Et+Xt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,It);return At}let wt={};wt[i.TEXTURE_2D]=lt(i.TEXTURE_2D,i.TEXTURE_2D,1),wt[i.TEXTURE_CUBE_MAP]=lt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),wt[i.TEXTURE_2D_ARRAY]=lt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),wt[i.TEXTURE_3D]=lt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ft(i.DEPTH_TEST),a.setFunc(Rs),ot(!1),Tt(bh),ft(i.CULL_FACE),D(vi);function ft(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function N(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function Z(z,Et){return d[z]!==Et?(i.bindFramebuffer(z,Et),d[z]=Et,z===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Et),z===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Et),!0):!1}function rt(z,Et){let tt=p,it=!1;if(z){tt=f.get(Et),tt===void 0&&(tt=[],f.set(Et,tt));let It=z.textures;if(tt.length!==It.length||tt[0]!==i.COLOR_ATTACHMENT0){for(let At=0,Xt=It.length;At<Xt;At++)tt[At]=i.COLOR_ATTACHMENT0+At;tt.length=It.length,it=!0}}else tt[0]!==i.BACK&&(tt[0]=i.BACK,it=!0);it&&i.drawBuffers(tt)}function mt(z){return g!==z?(i.useProgram(z),g=z,!0):!1}let J={[zi]:i.FUNC_ADD,[cf]:i.FUNC_SUBTRACT,[lf]:i.FUNC_REVERSE_SUBTRACT};J[hf]=i.MIN,J[uf]=i.MAX;let st={[df]:i.ZERO,[ff]:i.ONE,[pf]:i.SRC_COLOR,[ic]:i.SRC_ALPHA,[yf]:i.SRC_ALPHA_SATURATE,[_f]:i.DST_COLOR,[gf]:i.DST_ALPHA,[mf]:i.ONE_MINUS_SRC_COLOR,[sc]:i.ONE_MINUS_SRC_ALPHA,[vf]:i.ONE_MINUS_DST_COLOR,[xf]:i.ONE_MINUS_DST_ALPHA,[Mf]:i.CONSTANT_COLOR,[bf]:i.ONE_MINUS_CONSTANT_COLOR,[Sf]:i.CONSTANT_ALPHA,[Ef]:i.ONE_MINUS_CONSTANT_ALPHA};function D(z,Et,tt,it,It,At,Xt,Re,qe,de){if(z===vi){x===!0&&(N(i.BLEND),x=!1);return}if(x===!1&&(ft(i.BLEND),x=!0),z!==of){if(z!==m||de!==b){if((u!==zi||M!==zi)&&(i.blendEquation(i.FUNC_ADD),u=zi,M=zi),de)switch(z){case Es:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sh:i.blendFunc(i.ONE,i.ONE);break;case Eh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case wh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Es:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sh:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Eh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case wh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}v=null,_=null,T=null,C=null,R.set(0,0,0),P=0,m=z,b=de}return}It=It||Et,At=At||tt,Xt=Xt||it,(Et!==u||It!==M)&&(i.blendEquationSeparate(J[Et],J[It]),u=Et,M=It),(tt!==v||it!==_||At!==T||Xt!==C)&&(i.blendFuncSeparate(st[tt],st[it],st[At],st[Xt]),v=tt,_=it,T=At,C=Xt),(Re.equals(R)===!1||qe!==P)&&(i.blendColor(Re.r,Re.g,Re.b,qe),R.copy(Re),P=qe),m=z,b=!1}function Pt(z,Et){z.side===Qn?N(i.CULL_FACE):ft(i.CULL_FACE);let tt=z.side===Ge;Et&&(tt=!tt),ot(tt),z.blending===Es&&z.transparent===!1?D(vi):D(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),r.setMask(z.colorWrite);let it=z.stencilWrite;o.setTest(it),it&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Ht(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?ft(i.SAMPLE_ALPHA_TO_COVERAGE):N(i.SAMPLE_ALPHA_TO_COVERAGE)}function ot(z){y!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),y=z)}function Tt(z){z!==rf?(ft(i.CULL_FACE),z!==A&&(z===bh?i.cullFace(i.BACK):z===af?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):N(i.CULL_FACE),A=z}function gt(z){z!==F&&(V&&i.lineWidth(z),F=z)}function Ht(z,Et,tt){z?(ft(i.POLYGON_OFFSET_FILL),(O!==Et||k!==tt)&&(i.polygonOffset(Et,tt),O=Et,k=tt)):N(i.POLYGON_OFFSET_FILL)}function Mt(z){z?ft(i.SCISSOR_TEST):N(i.SCISSOR_TEST)}function I(z){z===void 0&&(z=i.TEXTURE0+K-1),Y!==z&&(i.activeTexture(z),Y=z)}function S(z,Et,tt){tt===void 0&&(Y===null?tt=i.TEXTURE0+K-1:tt=Y);let it=at[tt];it===void 0&&(it={type:void 0,texture:void 0},at[tt]=it),(it.type!==z||it.texture!==Et)&&(Y!==tt&&(i.activeTexture(tt),Y=tt),i.bindTexture(z,Et||wt[z]),it.type=z,it.texture=Et)}function G(){let z=at[Y];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function Q(){try{i.compressedTexImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function nt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function $(){try{i.texSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function St(){try{i.texSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function vt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ct(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Qt(){try{i.texStorage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ut(){try{i.texStorage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Lt(){try{i.texImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Vt(){try{i.texImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Gt(z){Kt.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),Kt.copy(z))}function Dt(z){j.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),j.copy(z))}function ie(z,Et){let tt=l.get(Et);tt===void 0&&(tt=new WeakMap,l.set(Et,tt));let it=tt.get(z);it===void 0&&(it=i.getUniformBlockIndex(Et,z.name),tt.set(z,it))}function Zt(z,Et){let it=l.get(Et).get(z);c.get(Et)!==it&&(i.uniformBlockBinding(Et,it,z.__bindingPointIndex),c.set(Et,it))}function ve(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Y=null,at={},d={},f=new WeakMap,p=[],g=null,x=!1,m=null,u=null,v=null,_=null,M=null,T=null,C=null,R=new Bt(0,0,0),P=0,b=!1,y=null,A=null,F=null,O=null,k=null,Kt.set(0,0,i.canvas.width,i.canvas.height),j.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ft,disable:N,bindFramebuffer:Z,drawBuffers:rt,useProgram:mt,setBlending:D,setMaterial:Pt,setFlipSided:ot,setCullFace:Tt,setLineWidth:gt,setPolygonOffset:Ht,setScissorTest:Mt,activeTexture:I,bindTexture:S,unbindTexture:G,compressedTexImage2D:Q,compressedTexImage3D:nt,texImage2D:Lt,texImage3D:Vt,updateUBOMapping:ie,uniformBlockBinding:Zt,texStorage2D:Qt,texStorage3D:ut,texSubImage2D:$,texSubImage3D:St,compressedTexSubImage2D:vt,compressedTexSubImage3D:Ct,scissor:Gt,viewport:Dt,reset:ve}}function Mu(i,t,e,n){let s=Yx(n);switch(e){case Hu:return i*t;case Gu:return i*t;case Wu:return i*t*2;case Ul:return i*t/s.components*s.byteLength;case Nl:return i*t/s.components*s.byteLength;case Xu:return i*t*2/s.components*s.byteLength;case Fl:return i*t*2/s.components*s.byteLength;case Vu:return i*t*3/s.components*s.byteLength;case wn:return i*t*4/s.components*s.byteLength;case kl:return i*t*4/s.components*s.byteLength;case _a:case va:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ya:case Ma:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case gc:case _c:return Math.max(i,16)*Math.max(t,8)/4;case mc:case xc:return Math.max(i,8)*Math.max(t,8)/2;case vc:case yc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Mc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case bc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Sc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ec:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case wc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Tc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ac:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Rc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Cc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ic:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Pc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Lc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Dc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Uc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Nc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ba:case Fc:case kc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case qu:case Oc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case zc:case Bc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Yx(i){switch(i){case ii:case Ou:return{byteLength:1,components:1};case br:case zu:case Lr:return{byteLength:2,components:1};case Ll:case Dl:return{byteLength:2,components:4};case Vi:case Pl:case Nn:return{byteLength:4,components:1};case Bu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function $x(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ht,h=new WeakMap,d,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,S){return p?new OffscreenCanvas(I,S):wa("canvas")}function x(I,S,G){let Q=1,nt=Mt(I);if((nt.width>G||nt.height>G)&&(Q=G/Math.max(nt.width,nt.height)),Q<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let $=Math.floor(Q*nt.width),St=Math.floor(Q*nt.height);d===void 0&&(d=g($,St));let vt=S?g($,St):d;return vt.width=$,vt.height=St,vt.getContext("2d").drawImage(I,0,0,$,St),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+$+"x"+St+")."),vt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),I;return I}function m(I){return I.generateMipmaps}function u(I){i.generateMipmap(I)}function v(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(I,S,G,Q,nt=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let $=S;if(S===i.RED&&(G===i.FLOAT&&($=i.R32F),G===i.HALF_FLOAT&&($=i.R16F),G===i.UNSIGNED_BYTE&&($=i.R8)),S===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&($=i.R8UI),G===i.UNSIGNED_SHORT&&($=i.R16UI),G===i.UNSIGNED_INT&&($=i.R32UI),G===i.BYTE&&($=i.R8I),G===i.SHORT&&($=i.R16I),G===i.INT&&($=i.R32I)),S===i.RG&&(G===i.FLOAT&&($=i.RG32F),G===i.HALF_FLOAT&&($=i.RG16F),G===i.UNSIGNED_BYTE&&($=i.RG8)),S===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&($=i.RG8UI),G===i.UNSIGNED_SHORT&&($=i.RG16UI),G===i.UNSIGNED_INT&&($=i.RG32UI),G===i.BYTE&&($=i.RG8I),G===i.SHORT&&($=i.RG16I),G===i.INT&&($=i.RG32I)),S===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&($=i.RGB8UI),G===i.UNSIGNED_SHORT&&($=i.RGB16UI),G===i.UNSIGNED_INT&&($=i.RGB32UI),G===i.BYTE&&($=i.RGB8I),G===i.SHORT&&($=i.RGB16I),G===i.INT&&($=i.RGB32I)),S===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&($=i.RGBA8UI),G===i.UNSIGNED_SHORT&&($=i.RGBA16UI),G===i.UNSIGNED_INT&&($=i.RGBA32UI),G===i.BYTE&&($=i.RGBA8I),G===i.SHORT&&($=i.RGBA16I),G===i.INT&&($=i.RGBA32I)),S===i.RGB&&G===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),S===i.RGBA){let St=nt?to:se.getTransfer(Q);G===i.FLOAT&&($=i.RGBA32F),G===i.HALF_FLOAT&&($=i.RGBA16F),G===i.UNSIGNED_BYTE&&($=St===me?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function M(I,S){let G;return I?S===null||S===Vi||S===Ps?G=i.DEPTH24_STENCIL8:S===Nn?G=i.DEPTH32F_STENCIL8:S===br&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Vi||S===Ps?G=i.DEPTH_COMPONENT24:S===Nn?G=i.DEPTH_COMPONENT32F:S===br&&(G=i.DEPTH_COMPONENT16),G}function T(I,S){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==hn&&I.minFilter!==Un?Math.log2(Math.max(S.width,S.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?S.mipmaps.length:1}function C(I){let S=I.target;S.removeEventListener("dispose",C),P(S),S.isVideoTexture&&h.delete(S)}function R(I){let S=I.target;S.removeEventListener("dispose",R),y(S)}function P(I){let S=n.get(I);if(S.__webglInit===void 0)return;let G=I.source,Q=f.get(G);if(Q){let nt=Q[S.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&b(I),Object.keys(Q).length===0&&f.delete(G)}n.remove(I)}function b(I){let S=n.get(I);i.deleteTexture(S.__webglTexture);let G=I.source,Q=f.get(G);delete Q[S.__cacheKey],a.memory.textures--}function y(I){let S=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(S.__webglFramebuffer[Q]))for(let nt=0;nt<S.__webglFramebuffer[Q].length;nt++)i.deleteFramebuffer(S.__webglFramebuffer[Q][nt]);else i.deleteFramebuffer(S.__webglFramebuffer[Q]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[Q])}else{if(Array.isArray(S.__webglFramebuffer))for(let Q=0;Q<S.__webglFramebuffer.length;Q++)i.deleteFramebuffer(S.__webglFramebuffer[Q]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Q=0;Q<S.__webglColorRenderbuffer.length;Q++)S.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[Q]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let G=I.textures;for(let Q=0,nt=G.length;Q<nt;Q++){let $=n.get(G[Q]);$.__webglTexture&&(i.deleteTexture($.__webglTexture),a.memory.textures--),n.remove(G[Q])}n.remove(I)}let A=0;function F(){A=0}function O(){let I=A;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),A+=1,I}function k(I){let S=[];return S.push(I.wrapS),S.push(I.wrapT),S.push(I.wrapR||0),S.push(I.magFilter),S.push(I.minFilter),S.push(I.anisotropy),S.push(I.internalFormat),S.push(I.format),S.push(I.type),S.push(I.generateMipmaps),S.push(I.premultiplyAlpha),S.push(I.flipY),S.push(I.unpackAlignment),S.push(I.colorSpace),S.join()}function K(I,S){let G=n.get(I);if(I.isVideoTexture&&gt(I),I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){let Q=I.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(G,I,S);return}}e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+S)}function V(I,S){let G=n.get(I);if(I.version>0&&G.__version!==I.version){j(G,I,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+S)}function W(I,S){let G=n.get(I);if(I.version>0&&G.__version!==I.version){j(G,I,S);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+S)}function L(I,S){let G=n.get(I);if(I.version>0&&G.__version!==I.version){lt(G,I,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+S)}let Y={[Mr]:i.REPEAT,[Hi]:i.CLAMP_TO_EDGE,[pc]:i.MIRRORED_REPEAT},at={[hn]:i.NEAREST,[Df]:i.NEAREST_MIPMAP_NEAREST,[Hr]:i.NEAREST_MIPMAP_LINEAR,[Un]:i.LINEAR,[So]:i.LINEAR_MIPMAP_NEAREST,[ti]:i.LINEAR_MIPMAP_LINEAR},dt={[kf]:i.NEVER,[Gf]:i.ALWAYS,[Of]:i.LESS,[$u]:i.LEQUAL,[zf]:i.EQUAL,[Vf]:i.GEQUAL,[Bf]:i.GREATER,[Hf]:i.NOTEQUAL};function zt(I,S){if(S.type===Nn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Un||S.magFilter===So||S.magFilter===Hr||S.magFilter===ti||S.minFilter===Un||S.minFilter===So||S.minFilter===Hr||S.minFilter===ti)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,Y[S.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,Y[S.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,Y[S.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,at[S.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,at[S.minFilter]),S.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,dt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===hn||S.minFilter!==Hr&&S.minFilter!==ti||S.type===Nn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Kt(I,S){let G=!1;I.__webglInit===void 0&&(I.__webglInit=!0,S.addEventListener("dispose",C));let Q=S.source,nt=f.get(Q);nt===void 0&&(nt={},f.set(Q,nt));let $=k(S);if($!==I.__cacheKey){nt[$]===void 0&&(nt[$]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),nt[$].usedTimes++;let St=nt[I.__cacheKey];St!==void 0&&(nt[I.__cacheKey].usedTimes--,St.usedTimes===0&&b(S)),I.__cacheKey=$,I.__webglTexture=nt[$].texture}return G}function j(I,S,G){let Q=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Q=i.TEXTURE_3D);let nt=Kt(I,S),$=S.source;e.bindTexture(Q,I.__webglTexture,i.TEXTURE0+G);let St=n.get($);if($.version!==St.__version||nt===!0){e.activeTexture(i.TEXTURE0+G);let vt=se.getPrimaries(se.workingColorSpace),Ct=S.colorSpace===xi?null:se.getPrimaries(S.colorSpace),Qt=S.colorSpace===xi||vt===Ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt);let ut=x(S.image,!1,s.maxTextureSize);ut=Ht(S,ut);let Lt=r.convert(S.format,S.colorSpace),Vt=r.convert(S.type),Gt=_(S.internalFormat,Lt,Vt,S.colorSpace,S.isVideoTexture);zt(Q,S);let Dt,ie=S.mipmaps,Zt=S.isVideoTexture!==!0,ve=St.__version===void 0||nt===!0,z=$.dataReady,Et=T(S,ut);if(S.isDepthTexture)Gt=M(S.format===Ls,S.type),ve&&(Zt?e.texStorage2D(i.TEXTURE_2D,1,Gt,ut.width,ut.height):e.texImage2D(i.TEXTURE_2D,0,Gt,ut.width,ut.height,0,Lt,Vt,null));else if(S.isDataTexture)if(ie.length>0){Zt&&ve&&e.texStorage2D(i.TEXTURE_2D,Et,Gt,ie[0].width,ie[0].height);for(let tt=0,it=ie.length;tt<it;tt++)Dt=ie[tt],Zt?z&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,Dt.width,Dt.height,Lt,Vt,Dt.data):e.texImage2D(i.TEXTURE_2D,tt,Gt,Dt.width,Dt.height,0,Lt,Vt,Dt.data);S.generateMipmaps=!1}else Zt?(ve&&e.texStorage2D(i.TEXTURE_2D,Et,Gt,ut.width,ut.height),z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ut.width,ut.height,Lt,Vt,ut.data)):e.texImage2D(i.TEXTURE_2D,0,Gt,ut.width,ut.height,0,Lt,Vt,ut.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Zt&&ve&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Et,Gt,ie[0].width,ie[0].height,ut.depth);for(let tt=0,it=ie.length;tt<it;tt++)if(Dt=ie[tt],S.format!==wn)if(Lt!==null)if(Zt){if(z)if(S.layerUpdates.size>0){let It=Mu(Dt.width,Dt.height,S.format,S.type);for(let At of S.layerUpdates){let Xt=Dt.data.subarray(At*It/Dt.data.BYTES_PER_ELEMENT,(At+1)*It/Dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,At,Dt.width,Dt.height,1,Lt,Xt)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,0,Dt.width,Dt.height,ut.depth,Lt,Dt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,tt,Gt,Dt.width,Dt.height,ut.depth,0,Dt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Zt?z&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,0,Dt.width,Dt.height,ut.depth,Lt,Vt,Dt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,tt,Gt,Dt.width,Dt.height,ut.depth,0,Lt,Vt,Dt.data)}else{Zt&&ve&&e.texStorage2D(i.TEXTURE_2D,Et,Gt,ie[0].width,ie[0].height);for(let tt=0,it=ie.length;tt<it;tt++)Dt=ie[tt],S.format!==wn?Lt!==null?Zt?z&&e.compressedTexSubImage2D(i.TEXTURE_2D,tt,0,0,Dt.width,Dt.height,Lt,Dt.data):e.compressedTexImage2D(i.TEXTURE_2D,tt,Gt,Dt.width,Dt.height,0,Dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Zt?z&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,Dt.width,Dt.height,Lt,Vt,Dt.data):e.texImage2D(i.TEXTURE_2D,tt,Gt,Dt.width,Dt.height,0,Lt,Vt,Dt.data)}else if(S.isDataArrayTexture)if(Zt){if(ve&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Et,Gt,ut.width,ut.height,ut.depth),z)if(S.layerUpdates.size>0){let tt=Mu(ut.width,ut.height,S.format,S.type);for(let it of S.layerUpdates){let It=ut.data.subarray(it*tt/ut.data.BYTES_PER_ELEMENT,(it+1)*tt/ut.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,it,ut.width,ut.height,1,Lt,Vt,It)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,Lt,Vt,ut.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Gt,ut.width,ut.height,ut.depth,0,Lt,Vt,ut.data);else if(S.isData3DTexture)Zt?(ve&&e.texStorage3D(i.TEXTURE_3D,Et,Gt,ut.width,ut.height,ut.depth),z&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,Lt,Vt,ut.data)):e.texImage3D(i.TEXTURE_3D,0,Gt,ut.width,ut.height,ut.depth,0,Lt,Vt,ut.data);else if(S.isFramebufferTexture){if(ve)if(Zt)e.texStorage2D(i.TEXTURE_2D,Et,Gt,ut.width,ut.height);else{let tt=ut.width,it=ut.height;for(let It=0;It<Et;It++)e.texImage2D(i.TEXTURE_2D,It,Gt,tt,it,0,Lt,Vt,null),tt>>=1,it>>=1}}else if(ie.length>0){if(Zt&&ve){let tt=Mt(ie[0]);e.texStorage2D(i.TEXTURE_2D,Et,Gt,tt.width,tt.height)}for(let tt=0,it=ie.length;tt<it;tt++)Dt=ie[tt],Zt?z&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,Lt,Vt,Dt):e.texImage2D(i.TEXTURE_2D,tt,Gt,Lt,Vt,Dt);S.generateMipmaps=!1}else if(Zt){if(ve){let tt=Mt(ut);e.texStorage2D(i.TEXTURE_2D,Et,Gt,tt.width,tt.height)}z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Lt,Vt,ut)}else e.texImage2D(i.TEXTURE_2D,0,Gt,Lt,Vt,ut);m(S)&&u(Q),St.__version=$.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function lt(I,S,G){if(S.image.length!==6)return;let Q=Kt(I,S),nt=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+G);let $=n.get(nt);if(nt.version!==$.__version||Q===!0){e.activeTexture(i.TEXTURE0+G);let St=se.getPrimaries(se.workingColorSpace),vt=S.colorSpace===xi?null:se.getPrimaries(S.colorSpace),Ct=S.colorSpace===xi||St===vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);let Qt=S.isCompressedTexture||S.image[0].isCompressedTexture,ut=S.image[0]&&S.image[0].isDataTexture,Lt=[];for(let it=0;it<6;it++)!Qt&&!ut?Lt[it]=x(S.image[it],!0,s.maxCubemapSize):Lt[it]=ut?S.image[it].image:S.image[it],Lt[it]=Ht(S,Lt[it]);let Vt=Lt[0],Gt=r.convert(S.format,S.colorSpace),Dt=r.convert(S.type),ie=_(S.internalFormat,Gt,Dt,S.colorSpace),Zt=S.isVideoTexture!==!0,ve=$.__version===void 0||Q===!0,z=nt.dataReady,Et=T(S,Vt);zt(i.TEXTURE_CUBE_MAP,S);let tt;if(Qt){Zt&&ve&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Et,ie,Vt.width,Vt.height);for(let it=0;it<6;it++){tt=Lt[it].mipmaps;for(let It=0;It<tt.length;It++){let At=tt[It];S.format!==wn?Gt!==null?Zt?z&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,It,0,0,At.width,At.height,Gt,At.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,It,ie,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Zt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,It,0,0,At.width,At.height,Gt,Dt,At.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,It,ie,At.width,At.height,0,Gt,Dt,At.data)}}}else{if(tt=S.mipmaps,Zt&&ve){tt.length>0&&Et++;let it=Mt(Lt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Et,ie,it.width,it.height)}for(let it=0;it<6;it++)if(ut){Zt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,Lt[it].width,Lt[it].height,Gt,Dt,Lt[it].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,ie,Lt[it].width,Lt[it].height,0,Gt,Dt,Lt[it].data);for(let It=0;It<tt.length;It++){let Xt=tt[It].image[it].image;Zt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,It+1,0,0,Xt.width,Xt.height,Gt,Dt,Xt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,It+1,ie,Xt.width,Xt.height,0,Gt,Dt,Xt.data)}}else{Zt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,Gt,Dt,Lt[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,ie,Gt,Dt,Lt[it]);for(let It=0;It<tt.length;It++){let At=tt[It];Zt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,It+1,0,0,Gt,Dt,At.image[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,It+1,ie,Gt,Dt,At.image[it])}}}m(S)&&u(i.TEXTURE_CUBE_MAP),$.__version=nt.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function wt(I,S,G,Q,nt,$){let St=r.convert(G.format,G.colorSpace),vt=r.convert(G.type),Ct=_(G.internalFormat,St,vt,G.colorSpace),Qt=n.get(S),ut=n.get(G);if(ut.__renderTarget=S,!Qt.__hasExternalTextures){let Lt=Math.max(1,S.width>>$),Vt=Math.max(1,S.height>>$);nt===i.TEXTURE_3D||nt===i.TEXTURE_2D_ARRAY?e.texImage3D(nt,$,Ct,Lt,Vt,S.depth,0,St,vt,null):e.texImage2D(nt,$,Ct,Lt,Vt,0,St,vt,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),Tt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,nt,ut.__webglTexture,0,ot(S)):(nt===i.TEXTURE_2D||nt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,nt,ut.__webglTexture,$),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ft(I,S,G){if(i.bindRenderbuffer(i.RENDERBUFFER,I),S.depthBuffer){let Q=S.depthTexture,nt=Q&&Q.isDepthTexture?Q.type:null,$=M(S.stencilBuffer,nt),St=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=ot(S);Tt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,vt,$,S.width,S.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,vt,$,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,$,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,St,i.RENDERBUFFER,I)}else{let Q=S.textures;for(let nt=0;nt<Q.length;nt++){let $=Q[nt],St=r.convert($.format,$.colorSpace),vt=r.convert($.type),Ct=_($.internalFormat,St,vt,$.colorSpace),Qt=ot(S);G&&Tt(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Qt,Ct,S.width,S.height):Tt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Qt,Ct,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Ct,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function N(I,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=n.get(S.depthTexture);Q.__renderTarget=S,(!Q.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),K(S.depthTexture,0);let nt=Q.__webglTexture,$=ot(S);if(S.depthTexture.format===ws)Tt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,nt,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,nt,0);else if(S.depthTexture.format===Ls)Tt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,nt,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function Z(I){let S=n.get(I),G=I.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==I.depthTexture){let Q=I.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Q){let nt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Q.removeEventListener("dispose",nt)};Q.addEventListener("dispose",nt),S.__depthDisposeCallback=nt}S.__boundDepthTexture=Q}if(I.depthTexture&&!S.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");N(S.__webglFramebuffer,I)}else if(G){S.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[Q]),S.__webglDepthbuffer[Q]===void 0)S.__webglDepthbuffer[Q]=i.createRenderbuffer(),ft(S.__webglDepthbuffer[Q],I,!1);else{let nt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=S.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,$)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),ft(S.__webglDepthbuffer,I,!1);else{let Q=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,nt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function rt(I,S,G){let Q=n.get(I);S!==void 0&&wt(Q.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&Z(I)}function mt(I){let S=I.texture,G=n.get(I),Q=n.get(S);I.addEventListener("dispose",R);let nt=I.textures,$=I.isWebGLCubeRenderTarget===!0,St=nt.length>1;if(St||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=S.version,a.memory.textures++),$){G.__webglFramebuffer=[];for(let vt=0;vt<6;vt++)if(S.mipmaps&&S.mipmaps.length>0){G.__webglFramebuffer[vt]=[];for(let Ct=0;Ct<S.mipmaps.length;Ct++)G.__webglFramebuffer[vt][Ct]=i.createFramebuffer()}else G.__webglFramebuffer[vt]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){G.__webglFramebuffer=[];for(let vt=0;vt<S.mipmaps.length;vt++)G.__webglFramebuffer[vt]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(St)for(let vt=0,Ct=nt.length;vt<Ct;vt++){let Qt=n.get(nt[vt]);Qt.__webglTexture===void 0&&(Qt.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&Tt(I)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let vt=0;vt<nt.length;vt++){let Ct=nt[vt];G.__webglColorRenderbuffer[vt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[vt]);let Qt=r.convert(Ct.format,Ct.colorSpace),ut=r.convert(Ct.type),Lt=_(Ct.internalFormat,Qt,ut,Ct.colorSpace,I.isXRRenderTarget===!0),Vt=ot(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Vt,Lt,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,G.__webglColorRenderbuffer[vt])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),ft(G.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if($){e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),zt(i.TEXTURE_CUBE_MAP,S);for(let vt=0;vt<6;vt++)if(S.mipmaps&&S.mipmaps.length>0)for(let Ct=0;Ct<S.mipmaps.length;Ct++)wt(G.__webglFramebuffer[vt][Ct],I,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ct);else wt(G.__webglFramebuffer[vt],I,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0);m(S)&&u(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(St){for(let vt=0,Ct=nt.length;vt<Ct;vt++){let Qt=nt[vt],ut=n.get(Qt);e.bindTexture(i.TEXTURE_2D,ut.__webglTexture),zt(i.TEXTURE_2D,Qt),wt(G.__webglFramebuffer,I,Qt,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,0),m(Qt)&&u(i.TEXTURE_2D)}e.unbindTexture()}else{let vt=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(vt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(vt,Q.__webglTexture),zt(vt,S),S.mipmaps&&S.mipmaps.length>0)for(let Ct=0;Ct<S.mipmaps.length;Ct++)wt(G.__webglFramebuffer[Ct],I,S,i.COLOR_ATTACHMENT0,vt,Ct);else wt(G.__webglFramebuffer,I,S,i.COLOR_ATTACHMENT0,vt,0);m(S)&&u(vt),e.unbindTexture()}I.depthBuffer&&Z(I)}function J(I){let S=I.textures;for(let G=0,Q=S.length;G<Q;G++){let nt=S[G];if(m(nt)){let $=v(I),St=n.get(nt).__webglTexture;e.bindTexture($,St),u($),e.unbindTexture()}}}let st=[],D=[];function Pt(I){if(I.samples>0){if(Tt(I)===!1){let S=I.textures,G=I.width,Q=I.height,nt=i.COLOR_BUFFER_BIT,$=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=n.get(I),vt=S.length>1;if(vt)for(let Ct=0;Ct<S.length;Ct++)e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let Ct=0;Ct<S.length;Ct++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(nt|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(nt|=i.STENCIL_BUFFER_BIT)),vt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,St.__webglColorRenderbuffer[Ct]);let Qt=n.get(S[Ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Qt,0)}i.blitFramebuffer(0,0,G,Q,0,0,G,Q,nt,i.NEAREST),c===!0&&(st.length=0,D.length=0,st.push(i.COLOR_ATTACHMENT0+Ct),I.depthBuffer&&I.resolveDepthBuffer===!1&&(st.push($),D.push($),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,D)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,st))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),vt)for(let Ct=0;Ct<S.length;Ct++){e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,St.__webglColorRenderbuffer[Ct]);let Qt=n.get(S[Ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,Qt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let S=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function ot(I){return Math.min(s.maxSamples,I.samples)}function Tt(I){let S=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function gt(I){let S=a.render.frame;h.get(I)!==S&&(h.set(I,S),I.update())}function Ht(I,S){let G=I.colorSpace,Q=I.format,nt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||G!==Bs&&G!==xi&&(se.getTransfer(G)===me?(Q!==wn||nt!==ii)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),S}function Mt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=F,this.setTexture2D=K,this.setTexture2DArray=V,this.setTexture3D=W,this.setTextureCube=L,this.rebindTextures=rt,this.setupRenderTarget=mt,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=Pt,this.setupDepthRenderbuffer=Z,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=Tt}function Zx(i,t){function e(n,s=xi){let r,a=se.getTransfer(s);if(n===ii)return i.UNSIGNED_BYTE;if(n===Ll)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Dl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Bu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ou)return i.BYTE;if(n===zu)return i.SHORT;if(n===br)return i.UNSIGNED_SHORT;if(n===Pl)return i.INT;if(n===Vi)return i.UNSIGNED_INT;if(n===Nn)return i.FLOAT;if(n===Lr)return i.HALF_FLOAT;if(n===Hu)return i.ALPHA;if(n===Vu)return i.RGB;if(n===wn)return i.RGBA;if(n===Gu)return i.LUMINANCE;if(n===Wu)return i.LUMINANCE_ALPHA;if(n===ws)return i.DEPTH_COMPONENT;if(n===Ls)return i.DEPTH_STENCIL;if(n===Ul)return i.RED;if(n===Nl)return i.RED_INTEGER;if(n===Xu)return i.RG;if(n===Fl)return i.RG_INTEGER;if(n===kl)return i.RGBA_INTEGER;if(n===_a||n===va||n===ya||n===Ma)if(a===me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===_a)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===_a)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===va)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ya)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ma)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===mc||n===gc||n===xc||n===_c)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===mc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===gc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===xc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===_c)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===vc||n===yc||n===Mc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===vc||n===yc)return a===me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Mc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===bc||n===Sc||n===Ec||n===wc||n===Tc||n===Ac||n===Rc||n===Cc||n===Ic||n===Pc||n===Lc||n===Dc||n===Uc||n===Nc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===bc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Sc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ec)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===wc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Tc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ac)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Rc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Cc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ic)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Pc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Lc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Dc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Uc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Nc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ba||n===Fc||n===kc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ba)return a===me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Fc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===kc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===qu||n===Oc||n===zc||n===Bc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ba)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Oc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===zc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Bc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ps?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var nl=class extends Le{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ot=class extends ce{constructor(){super(),this.isGroup=!0,this.type="Group"}},Jx={type:"move"},xr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ot,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ot,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ot,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),u=this._getHandJoint(l,x);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=h.position.distanceTo(d.position),p=.02,g=.005;l.inputState.pinching&&f>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Jx)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ot;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Kx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,jx=`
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

}`,il=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new en,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new xn({vertexShader:Kx,fragmentShader:jx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ct(new On(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},sl=class extends bi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,f=null,p=null,g=null,x=new il,m=e.getContextAttributes(),u=null,v=null,_=[],M=[],T=new ht,C=null,R=new Le;R.viewport=new ge;let P=new Le;P.viewport=new ge;let b=[R,P],y=new nl,A=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let lt=_[j];return lt===void 0&&(lt=new xr,_[j]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(j){let lt=_[j];return lt===void 0&&(lt=new xr,_[j]=lt),lt.getGripSpace()},this.getHand=function(j){let lt=_[j];return lt===void 0&&(lt=new xr,_[j]=lt),lt.getHandSpace()};function O(j){let lt=M.indexOf(j.inputSource);if(lt===-1)return;let wt=_[lt];wt!==void 0&&(wt.update(j.inputSource,j.frame,l||a),wt.dispatchEvent({type:j.type,data:j.inputSource}))}function k(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",K);for(let j=0;j<_.length;j++){let lt=M[j];lt!==null&&(M[j]=null,_[j].disconnect(lt))}A=null,F=null,x.reset(),t.setRenderTarget(u),p=null,f=null,d=null,s=null,v=null,Kt.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(u=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",k),s.addEventListener("inputsourceschange",K),m.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(T),s.renderState.layers===void 0){let lt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,lt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new si(p.framebufferWidth,p.framebufferHeight,{format:wn,type:ii,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let lt=null,wt=null,ft=null;m.depth&&(ft=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,lt=m.stencil?Ls:ws,wt=m.stencil?Ps:Vi);let N={colorFormat:e.RGBA8,depthFormat:ft,scaleFactor:r};d=new XRWebGLBinding(s,e),f=d.createProjectionLayer(N),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new si(f.textureWidth,f.textureHeight,{format:wn,type:ii,depthTexture:new Na(f.textureWidth,f.textureHeight,wt,void 0,void 0,void 0,void 0,void 0,void 0,lt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Kt.setContext(s),Kt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function K(j){for(let lt=0;lt<j.removed.length;lt++){let wt=j.removed[lt],ft=M.indexOf(wt);ft>=0&&(M[ft]=null,_[ft].disconnect(wt))}for(let lt=0;lt<j.added.length;lt++){let wt=j.added[lt],ft=M.indexOf(wt);if(ft===-1){for(let Z=0;Z<_.length;Z++)if(Z>=M.length){M.push(wt),ft=Z;break}else if(M[Z]===null){M[Z]=wt,ft=Z;break}if(ft===-1)break}let N=_[ft];N&&N.connect(wt)}}let V=new U,W=new U;function L(j,lt,wt){V.setFromMatrixPosition(lt.matrixWorld),W.setFromMatrixPosition(wt.matrixWorld);let ft=V.distanceTo(W),N=lt.projectionMatrix.elements,Z=wt.projectionMatrix.elements,rt=N[14]/(N[10]-1),mt=N[14]/(N[10]+1),J=(N[9]+1)/N[5],st=(N[9]-1)/N[5],D=(N[8]-1)/N[0],Pt=(Z[8]+1)/Z[0],ot=rt*D,Tt=rt*Pt,gt=ft/(-D+Pt),Ht=gt*-D;if(lt.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Ht),j.translateZ(gt),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),N[10]===-1)j.projectionMatrix.copy(lt.projectionMatrix),j.projectionMatrixInverse.copy(lt.projectionMatrixInverse);else{let Mt=rt+gt,I=mt+gt,S=ot-Ht,G=Tt+(ft-Ht),Q=J*mt/I*Mt,nt=st*mt/I*Mt;j.projectionMatrix.makePerspective(S,G,Q,nt,Mt,I),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function Y(j,lt){lt===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(lt.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let lt=j.near,wt=j.far;x.texture!==null&&(x.depthNear>0&&(lt=x.depthNear),x.depthFar>0&&(wt=x.depthFar)),y.near=P.near=R.near=lt,y.far=P.far=R.far=wt,(A!==y.near||F!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),A=y.near,F=y.far),R.layers.mask=j.layers.mask|2,P.layers.mask=j.layers.mask|4,y.layers.mask=R.layers.mask|P.layers.mask;let ft=j.parent,N=y.cameras;Y(y,ft);for(let Z=0;Z<N.length;Z++)Y(N[Z],ft);N.length===2?L(y,R,P):y.projectionMatrix.copy(R.projectionMatrix),at(j,y,ft)};function at(j,lt,wt){wt===null?j.matrix.copy(lt.matrixWorld):(j.matrix.copy(wt.matrixWorld),j.matrix.invert(),j.matrix.multiply(lt.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(lt.projectionMatrix),j.projectionMatrixInverse.copy(lt.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Ds*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(j){c=j,f!==null&&(f.fixedFoveation=j),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=j)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(y)};let dt=null;function zt(j,lt){if(h=lt.getViewerPose(l||a),g=lt,h!==null){let wt=h.views;p!==null&&(t.setRenderTargetFramebuffer(v,p.framebuffer),t.setRenderTarget(v));let ft=!1;wt.length!==y.cameras.length&&(y.cameras.length=0,ft=!0);for(let Z=0;Z<wt.length;Z++){let rt=wt[Z],mt=null;if(p!==null)mt=p.getViewport(rt);else{let st=d.getViewSubImage(f,rt);mt=st.viewport,Z===0&&(t.setRenderTargetTextures(v,st.colorTexture,f.ignoreDepthValues?void 0:st.depthStencilTexture),t.setRenderTarget(v))}let J=b[Z];J===void 0&&(J=new Le,J.layers.enable(Z),J.viewport=new ge,b[Z]=J),J.matrix.fromArray(rt.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(rt.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(mt.x,mt.y,mt.width,mt.height),Z===0&&(y.matrix.copy(J.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),ft===!0&&y.cameras.push(J)}let N=s.enabledFeatures;if(N&&N.includes("depth-sensing")){let Z=d.getDepthInformation(wt[0]);Z&&Z.isValid&&Z.texture&&x.init(t,Z,s.renderState)}}for(let wt=0;wt<_.length;wt++){let ft=M[wt],N=_[wt];ft!==null&&N!==void 0&&N.update(ft,lt,l||a)}dt&&dt(j,lt),lt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:lt}),g=null}let Kt=new ju;Kt.setAnimationLoop(zt),this.setAnimationLoop=function(j){dt=j},this.dispose=function(){}}},ki=new kn,Qx=new re;function t_(i,t){function e(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function n(m,u){u.color.getRGB(m.fogColor.value,Ku(i)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function s(m,u,v,_,M){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(m,u):u.isMeshToonMaterial?(r(m,u),d(m,u)):u.isMeshPhongMaterial?(r(m,u),h(m,u)):u.isMeshStandardMaterial?(r(m,u),f(m,u),u.isMeshPhysicalMaterial&&p(m,u,M)):u.isMeshMatcapMaterial?(r(m,u),g(m,u)):u.isMeshDepthMaterial?r(m,u):u.isMeshDistanceMaterial?(r(m,u),x(m,u)):u.isMeshNormalMaterial?r(m,u):u.isLineBasicMaterial?(a(m,u),u.isLineDashedMaterial&&o(m,u)):u.isPointsMaterial?c(m,u,v,_):u.isSpriteMaterial?l(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,e(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===Ge&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,e(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===Ge&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,e(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,e(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);let v=t.get(u),_=v.envMap,M=v.envMapRotation;_&&(m.envMap.value=_,ki.copy(M),ki.x*=-1,ki.y*=-1,ki.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ki.y*=-1,ki.z*=-1),m.envMapRotation.value.setFromMatrix4(Qx.makeRotationFromEuler(ki)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,m.aoMapTransform))}function a(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform))}function o(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function c(m,u,v,_){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*v,m.scale.value=_*.5,u.map&&(m.map.value=u.map,e(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function l(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function h(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function d(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function f(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function p(m,u,v){m.ior.value=u.ior,u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Ge&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,u){u.matcap&&(m.matcap.value=u.matcap)}function x(m,u){let v=t.get(u).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function e_(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,_){let M=_.program;n.uniformBlockBinding(v,M)}function l(v,_){let M=s[v.id];M===void 0&&(g(v),M=h(v),s[v.id]=M,v.addEventListener("dispose",m));let T=_.program;n.updateUBOMapping(v,T);let C=t.render.frame;r[v.id]!==C&&(f(v),r[v.id]=C)}function h(v){let _=d();v.__bindingPointIndex=_;let M=i.createBuffer(),T=v.__size,C=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,T,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,M),M}function d(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let _=s[v.id],M=v.uniforms,T=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let C=0,R=M.length;C<R;C++){let P=Array.isArray(M[C])?M[C]:[M[C]];for(let b=0,y=P.length;b<y;b++){let A=P[b];if(p(A,C,b,T)===!0){let F=A.__offset,O=Array.isArray(A.value)?A.value:[A.value],k=0;for(let K=0;K<O.length;K++){let V=O[K],W=x(V);typeof V=="number"||typeof V=="boolean"?(A.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,F+k,A.__data)):V.isMatrix3?(A.__data[0]=V.elements[0],A.__data[1]=V.elements[1],A.__data[2]=V.elements[2],A.__data[3]=0,A.__data[4]=V.elements[3],A.__data[5]=V.elements[4],A.__data[6]=V.elements[5],A.__data[7]=0,A.__data[8]=V.elements[6],A.__data[9]=V.elements[7],A.__data[10]=V.elements[8],A.__data[11]=0):(V.toArray(A.__data,k),k+=W.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(v,_,M,T){let C=v.value,R=_+"_"+M;if(T[R]===void 0)return typeof C=="number"||typeof C=="boolean"?T[R]=C:T[R]=C.clone(),!0;{let P=T[R];if(typeof C=="number"||typeof C=="boolean"){if(P!==C)return T[R]=C,!0}else if(P.equals(C)===!1)return P.copy(C),!0}return!1}function g(v){let _=v.uniforms,M=0,T=16;for(let R=0,P=_.length;R<P;R++){let b=Array.isArray(_[R])?_[R]:[_[R]];for(let y=0,A=b.length;y<A;y++){let F=b[y],O=Array.isArray(F.value)?F.value:[F.value];for(let k=0,K=O.length;k<K;k++){let V=O[k],W=x(V),L=M%T,Y=L%W.boundary,at=L+Y;M+=Y,at!==0&&T-at<W.storage&&(M+=T-at),F.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=M,M+=W.storage}}}let C=M%T;return C>0&&(M+=T-C),v.__size=M,v.__cache={},this}function x(v){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=48,_.storage=48):v.isMatrix4?(_.boundary=64,_.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),_}function m(v){let _=v.target;_.removeEventListener("dispose",m);let M=a.indexOf(_.__bindingPointIndex);a.splice(M,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function u(){for(let v in s)i.deleteBuffer(s[v]);a=[],s={},r={}}return{bind:c,update:l,dispose:u}}var Ns=class{constructor(t={}){let{canvas:e=ap(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),x=new Int32Array(4),m=null,u=null,v=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ce,this.toneMapping=yi,this.toneMappingExposure=1;let M=this,T=!1,C=0,R=0,P=null,b=-1,y=null,A=new ge,F=new ge,O=null,k=new Bt(0),K=0,V=e.width,W=e.height,L=1,Y=null,at=null,dt=new ge(0,0,V,W),zt=new ge(0,0,V,W),Kt=!1,j=new Sr,lt=!1,wt=!1,ft=new re,N=new re,Z=new U,rt=new ge,mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},J=!1;function st(){return P===null?L:1}let D=n;function Pt(w,B){return e.getContext(w,B)}try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",it,!1),e.addEventListener("webglcontextrestored",It,!1),e.addEventListener("webglcontextcreationerror",At,!1),D===null){let B="webgl2";if(D=Pt(B,w),D===null)throw Pt(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let ot,Tt,gt,Ht,Mt,I,S,G,Q,nt,$,St,vt,Ct,Qt,ut,Lt,Vt,Gt,Dt,ie,Zt,ve,z;function Et(){ot=new xg(D),ot.init(),Zt=new Zx(D,ot),Tt=new ug(D,ot,t,Zt),gt=new qx(D,ot),Tt.reverseDepthBuffer&&f&&gt.buffers.depth.setReversed(!0),Ht=new yg(D),Mt=new Dx,I=new $x(D,ot,gt,Mt,Tt,Zt,Ht),S=new fg(M),G=new gg(M),Q=new Ap(D),ve=new lg(D,Q),nt=new _g(D,Q,Ht,ve),$=new bg(D,nt,Q,Ht),Gt=new Mg(D,Tt,I),ut=new dg(Mt),St=new Lx(M,S,G,ot,Tt,ve,ut),vt=new t_(M,Mt),Ct=new Nx,Qt=new Hx(ot),Vt=new cg(M,S,G,gt,$,p,c),Lt=new Wx(M,$,Tt),z=new e_(D,Ht,Tt,gt),Dt=new hg(D,ot,Ht),ie=new vg(D,ot,Ht),Ht.programs=St.programs,M.capabilities=Tt,M.extensions=ot,M.properties=Mt,M.renderLists=Ct,M.shadowMap=Lt,M.state=gt,M.info=Ht}Et();let tt=new sl(M,D);this.xr=tt,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let w=ot.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=ot.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return L},this.setPixelRatio=function(w){w!==void 0&&(L=w,this.setSize(V,W,!1))},this.getSize=function(w){return w.set(V,W)},this.setSize=function(w,B,X=!0){if(tt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=w,W=B,e.width=Math.floor(w*L),e.height=Math.floor(B*L),X===!0&&(e.style.width=w+"px",e.style.height=B+"px"),this.setViewport(0,0,w,B)},this.getDrawingBufferSize=function(w){return w.set(V*L,W*L).floor()},this.setDrawingBufferSize=function(w,B,X){V=w,W=B,L=X,e.width=Math.floor(w*X),e.height=Math.floor(B*X),this.setViewport(0,0,w,B)},this.getCurrentViewport=function(w){return w.copy(A)},this.getViewport=function(w){return w.copy(dt)},this.setViewport=function(w,B,X,q){w.isVector4?dt.set(w.x,w.y,w.z,w.w):dt.set(w,B,X,q),gt.viewport(A.copy(dt).multiplyScalar(L).round())},this.getScissor=function(w){return w.copy(zt)},this.setScissor=function(w,B,X,q){w.isVector4?zt.set(w.x,w.y,w.z,w.w):zt.set(w,B,X,q),gt.scissor(F.copy(zt).multiplyScalar(L).round())},this.getScissorTest=function(){return Kt},this.setScissorTest=function(w){gt.setScissorTest(Kt=w)},this.setOpaqueSort=function(w){Y=w},this.setTransparentSort=function(w){at=w},this.getClearColor=function(w){return w.copy(Vt.getClearColor())},this.setClearColor=function(){Vt.setClearColor.apply(Vt,arguments)},this.getClearAlpha=function(){return Vt.getClearAlpha()},this.setClearAlpha=function(){Vt.setClearAlpha.apply(Vt,arguments)},this.clear=function(w=!0,B=!0,X=!0){let q=0;if(w){let H=!1;if(P!==null){let pt=P.texture.format;H=pt===kl||pt===Fl||pt===Nl}if(H){let pt=P.texture.type,Rt=pt===ii||pt===Vi||pt===br||pt===Ps||pt===Ll||pt===Dl,Ut=Vt.getClearColor(),Nt=Vt.getClearAlpha(),Wt=Ut.r,qt=Ut.g,Ft=Ut.b;Rt?(g[0]=Wt,g[1]=qt,g[2]=Ft,g[3]=Nt,D.clearBufferuiv(D.COLOR,0,g)):(x[0]=Wt,x[1]=qt,x[2]=Ft,x[3]=Nt,D.clearBufferiv(D.COLOR,0,x))}else q|=D.COLOR_BUFFER_BIT}B&&(q|=D.DEPTH_BUFFER_BIT),X&&(q|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",it,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",At,!1),Ct.dispose(),Qt.dispose(),Mt.dispose(),S.dispose(),G.dispose(),$.dispose(),ve.dispose(),z.dispose(),St.dispose(),tt.dispose(),tt.removeEventListener("sessionstart",ph),tt.removeEventListener("sessionend",mh),Pi.stop()};function it(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function It(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let w=Ht.autoReset,B=Lt.enabled,X=Lt.autoUpdate,q=Lt.needsUpdate,H=Lt.type;Et(),Ht.autoReset=w,Lt.enabled=B,Lt.autoUpdate=X,Lt.needsUpdate=q,Lt.type=H}function At(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Xt(w){let B=w.target;B.removeEventListener("dispose",Xt),Re(B)}function Re(w){qe(w),Mt.remove(w)}function qe(w){let B=Mt.get(w).programs;B!==void 0&&(B.forEach(function(X){St.releaseProgram(X)}),w.isShaderMaterial&&St.releaseShaderCache(w))}this.renderBufferDirect=function(w,B,X,q,H,pt){B===null&&(B=mt);let Rt=H.isMesh&&H.matrixWorld.determinant()<0,Ut=ef(w,B,X,q,H);gt.setMaterial(q,Rt);let Nt=X.index,Wt=1;if(q.wireframe===!0){if(Nt=nt.getWireframeAttribute(X),Nt===void 0)return;Wt=2}let qt=X.drawRange,Ft=X.attributes.position,oe=qt.start*Wt,ye=(qt.start+qt.count)*Wt;pt!==null&&(oe=Math.max(oe,pt.start*Wt),ye=Math.min(ye,(pt.start+pt.count)*Wt)),Nt!==null?(oe=Math.max(oe,0),ye=Math.min(ye,Nt.count)):Ft!=null&&(oe=Math.max(oe,0),ye=Math.min(ye,Ft.count));let be=ye-oe;if(be<0||be===1/0)return;ve.setup(H,q,Ut,X,Nt);let tn,le=Dt;if(Nt!==null&&(tn=Q.get(Nt),le=ie,le.setIndex(tn)),H.isMesh)q.wireframe===!0?(gt.setLineWidth(q.wireframeLinewidth*st()),le.setMode(D.LINES)):le.setMode(D.TRIANGLES);else if(H.isLine){let kt=q.linewidth;kt===void 0&&(kt=1),gt.setLineWidth(kt*st()),H.isLineSegments?le.setMode(D.LINES):H.isLineLoop?le.setMode(D.LINE_LOOP):le.setMode(D.LINE_STRIP)}else H.isPoints?le.setMode(D.POINTS):H.isSprite&&le.setMode(D.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)le.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(ot.get("WEBGL_multi_draw"))le.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let kt=H._multiDrawStarts,Xn=H._multiDrawCounts,he=H._multiDrawCount,yn=Nt?Q.get(Nt).bytesPerElement:1,ns=Mt.get(q).currentProgram.getUniforms();for(let on=0;on<he;on++)ns.setValue(D,"_gl_DrawID",on),le.render(kt[on]/yn,Xn[on])}else if(H.isInstancedMesh)le.renderInstances(oe,be,H.count);else if(X.isInstancedBufferGeometry){let kt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Xn=Math.min(X.instanceCount,kt);le.renderInstances(oe,be,Xn)}else le.render(oe,be)};function de(w,B,X){w.transparent===!0&&w.side===Qn&&w.forceSinglePass===!1?(w.side=Ge,w.needsUpdate=!0,Br(w,B,X),w.side=Mi,w.needsUpdate=!0,Br(w,B,X),w.side=Qn):Br(w,B,X)}this.compile=function(w,B,X=null){X===null&&(X=w),u=Qt.get(X),u.init(B),_.push(u),X.traverseVisible(function(H){H.isLight&&H.layers.test(B.layers)&&(u.pushLight(H),H.castShadow&&u.pushShadow(H))}),w!==X&&w.traverseVisible(function(H){H.isLight&&H.layers.test(B.layers)&&(u.pushLight(H),H.castShadow&&u.pushShadow(H))}),u.setupLights();let q=new Set;return w.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let pt=H.material;if(pt)if(Array.isArray(pt))for(let Rt=0;Rt<pt.length;Rt++){let Ut=pt[Rt];de(Ut,X,H),q.add(Ut)}else de(pt,X,H),q.add(pt)}),_.pop(),u=null,q},this.compileAsync=function(w,B,X=null){let q=this.compile(w,B,X);return new Promise(H=>{function pt(){if(q.forEach(function(Rt){Mt.get(Rt).currentProgram.isReady()&&q.delete(Rt)}),q.size===0){H(w);return}setTimeout(pt,10)}ot.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let vn=null;function Wn(w){vn&&vn(w)}function ph(){Pi.stop()}function mh(){Pi.start()}let Pi=new ju;Pi.setAnimationLoop(Wn),typeof self<"u"&&Pi.setContext(self),this.setAnimationLoop=function(w){vn=w,tt.setAnimationLoop(w),w===null?Pi.stop():Pi.start()},tt.addEventListener("sessionstart",ph),tt.addEventListener("sessionend",mh),this.render=function(w,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),tt.enabled===!0&&tt.isPresenting===!0&&(tt.cameraAutoUpdate===!0&&tt.updateCamera(B),B=tt.getCamera()),w.isScene===!0&&w.onBeforeRender(M,w,B,P),u=Qt.get(w,_.length),u.init(B),_.push(u),N.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),j.setFromProjectionMatrix(N),wt=this.localClippingEnabled,lt=ut.init(this.clippingPlanes,wt),m=Ct.get(w,v.length),m.init(),v.push(m),tt.enabled===!0&&tt.isPresenting===!0){let pt=M.xr.getDepthSensingMesh();pt!==null&&bo(pt,B,-1/0,M.sortObjects)}bo(w,B,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(Y,at),J=tt.enabled===!1||tt.isPresenting===!1||tt.hasDepthSensing()===!1,J&&Vt.addToRenderList(m,w),this.info.render.frame++,lt===!0&&ut.beginShadows();let X=u.state.shadowsArray;Lt.render(X,w,B),lt===!0&&ut.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=m.opaque,H=m.transmissive;if(u.setupLights(),B.isArrayCamera){let pt=B.cameras;if(H.length>0)for(let Rt=0,Ut=pt.length;Rt<Ut;Rt++){let Nt=pt[Rt];xh(q,H,w,Nt)}J&&Vt.render(w);for(let Rt=0,Ut=pt.length;Rt<Ut;Rt++){let Nt=pt[Rt];gh(m,w,Nt,Nt.viewport)}}else H.length>0&&xh(q,H,w,B),J&&Vt.render(w),gh(m,w,B);P!==null&&(I.updateMultisampleRenderTarget(P),I.updateRenderTargetMipmap(P)),w.isScene===!0&&w.onAfterRender(M,w,B),ve.resetDefaultState(),b=-1,y=null,_.pop(),_.length>0?(u=_[_.length-1],lt===!0&&ut.setGlobalState(M.clippingPlanes,u.state.camera)):u=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function bo(w,B,X,q){if(w.visible===!1)return;if(w.layers.test(B.layers)){if(w.isGroup)X=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(B);else if(w.isLight)u.pushLight(w),w.castShadow&&u.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||j.intersectsSprite(w)){q&&rt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(N);let Rt=$.update(w),Ut=w.material;Ut.visible&&m.push(w,Rt,Ut,X,rt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||j.intersectsObject(w))){let Rt=$.update(w),Ut=w.material;if(q&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),rt.copy(w.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),rt.copy(Rt.boundingSphere.center)),rt.applyMatrix4(w.matrixWorld).applyMatrix4(N)),Array.isArray(Ut)){let Nt=Rt.groups;for(let Wt=0,qt=Nt.length;Wt<qt;Wt++){let Ft=Nt[Wt],oe=Ut[Ft.materialIndex];oe&&oe.visible&&m.push(w,Rt,oe,X,rt.z,Ft)}}else Ut.visible&&m.push(w,Rt,Ut,X,rt.z,null)}}let pt=w.children;for(let Rt=0,Ut=pt.length;Rt<Ut;Rt++)bo(pt[Rt],B,X,q)}function gh(w,B,X,q){let H=w.opaque,pt=w.transmissive,Rt=w.transparent;u.setupLightsView(X),lt===!0&&ut.setGlobalState(M.clippingPlanes,X),q&&gt.viewport(A.copy(q)),H.length>0&&zr(H,B,X),pt.length>0&&zr(pt,B,X),Rt.length>0&&zr(Rt,B,X),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function xh(w,B,X,q){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[q.id]===void 0&&(u.state.transmissionRenderTarget[q.id]=new si(1,1,{generateMipmaps:!0,type:ot.has("EXT_color_buffer_half_float")||ot.has("EXT_color_buffer_float")?Lr:ii,minFilter:ti,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:se.workingColorSpace}));let pt=u.state.transmissionRenderTarget[q.id],Rt=q.viewport||A;pt.setSize(Rt.z,Rt.w);let Ut=M.getRenderTarget();M.setRenderTarget(pt),M.getClearColor(k),K=M.getClearAlpha(),K<1&&M.setClearColor(16777215,.5),M.clear(),J&&Vt.render(X);let Nt=M.toneMapping;M.toneMapping=yi;let Wt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),u.setupLightsView(q),lt===!0&&ut.setGlobalState(M.clippingPlanes,q),zr(w,X,q),I.updateMultisampleRenderTarget(pt),I.updateRenderTargetMipmap(pt),ot.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let Ft=0,oe=B.length;Ft<oe;Ft++){let ye=B[Ft],be=ye.object,tn=ye.geometry,le=ye.material,kt=ye.group;if(le.side===Qn&&be.layers.test(q.layers)){let Xn=le.side;le.side=Ge,le.needsUpdate=!0,_h(be,X,q,tn,le,kt),le.side=Xn,le.needsUpdate=!0,qt=!0}}qt===!0&&(I.updateMultisampleRenderTarget(pt),I.updateRenderTargetMipmap(pt))}M.setRenderTarget(Ut),M.setClearColor(k,K),Wt!==void 0&&(q.viewport=Wt),M.toneMapping=Nt}function zr(w,B,X){let q=B.isScene===!0?B.overrideMaterial:null;for(let H=0,pt=w.length;H<pt;H++){let Rt=w[H],Ut=Rt.object,Nt=Rt.geometry,Wt=q===null?Rt.material:q,qt=Rt.group;Ut.layers.test(X.layers)&&_h(Ut,B,X,Nt,Wt,qt)}}function _h(w,B,X,q,H,pt){w.onBeforeRender(M,B,X,q,H,pt),w.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),H.onBeforeRender(M,B,X,q,w,pt),H.transparent===!0&&H.side===Qn&&H.forceSinglePass===!1?(H.side=Ge,H.needsUpdate=!0,M.renderBufferDirect(X,B,q,H,w,pt),H.side=Mi,H.needsUpdate=!0,M.renderBufferDirect(X,B,q,H,w,pt),H.side=Qn):M.renderBufferDirect(X,B,q,H,w,pt),w.onAfterRender(M,B,X,q,H,pt)}function Br(w,B,X){B.isScene!==!0&&(B=mt);let q=Mt.get(w),H=u.state.lights,pt=u.state.shadowsArray,Rt=H.state.version,Ut=St.getParameters(w,H.state,pt,B,X),Nt=St.getProgramCacheKey(Ut),Wt=q.programs;q.environment=w.isMeshStandardMaterial?B.environment:null,q.fog=B.fog,q.envMap=(w.isMeshStandardMaterial?G:S).get(w.envMap||q.environment),q.envMapRotation=q.environment!==null&&w.envMap===null?B.environmentRotation:w.envMapRotation,Wt===void 0&&(w.addEventListener("dispose",Xt),Wt=new Map,q.programs=Wt);let qt=Wt.get(Nt);if(qt!==void 0){if(q.currentProgram===qt&&q.lightsStateVersion===Rt)return yh(w,Ut),qt}else Ut.uniforms=St.getUniforms(w),w.onBeforeCompile(Ut,M),qt=St.acquireProgram(Ut,Nt),Wt.set(Nt,qt),q.uniforms=Ut.uniforms;let Ft=q.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ft.clippingPlanes=ut.uniform),yh(w,Ut),q.needsLights=sf(w),q.lightsStateVersion=Rt,q.needsLights&&(Ft.ambientLightColor.value=H.state.ambient,Ft.lightProbe.value=H.state.probe,Ft.directionalLights.value=H.state.directional,Ft.directionalLightShadows.value=H.state.directionalShadow,Ft.spotLights.value=H.state.spot,Ft.spotLightShadows.value=H.state.spotShadow,Ft.rectAreaLights.value=H.state.rectArea,Ft.ltc_1.value=H.state.rectAreaLTC1,Ft.ltc_2.value=H.state.rectAreaLTC2,Ft.pointLights.value=H.state.point,Ft.pointLightShadows.value=H.state.pointShadow,Ft.hemisphereLights.value=H.state.hemi,Ft.directionalShadowMap.value=H.state.directionalShadowMap,Ft.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ft.spotShadowMap.value=H.state.spotShadowMap,Ft.spotLightMatrix.value=H.state.spotLightMatrix,Ft.spotLightMap.value=H.state.spotLightMap,Ft.pointShadowMap.value=H.state.pointShadowMap,Ft.pointShadowMatrix.value=H.state.pointShadowMatrix),q.currentProgram=qt,q.uniformsList=null,qt}function vh(w){if(w.uniformsList===null){let B=w.currentProgram.getUniforms();w.uniformsList=As.seqWithValue(B.seq,w.uniforms)}return w.uniformsList}function yh(w,B){let X=Mt.get(w);X.outputColorSpace=B.outputColorSpace,X.batching=B.batching,X.batchingColor=B.batchingColor,X.instancing=B.instancing,X.instancingColor=B.instancingColor,X.instancingMorph=B.instancingMorph,X.skinning=B.skinning,X.morphTargets=B.morphTargets,X.morphNormals=B.morphNormals,X.morphColors=B.morphColors,X.morphTargetsCount=B.morphTargetsCount,X.numClippingPlanes=B.numClippingPlanes,X.numIntersection=B.numClipIntersection,X.vertexAlphas=B.vertexAlphas,X.vertexTangents=B.vertexTangents,X.toneMapping=B.toneMapping}function ef(w,B,X,q,H){B.isScene!==!0&&(B=mt),I.resetTextureUnits();let pt=B.fog,Rt=q.isMeshStandardMaterial?B.environment:null,Ut=P===null?M.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Bs,Nt=(q.isMeshStandardMaterial?G:S).get(q.envMap||Rt),Wt=q.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,qt=!!X.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ft=!!X.morphAttributes.position,oe=!!X.morphAttributes.normal,ye=!!X.morphAttributes.color,be=yi;q.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(be=M.toneMapping);let tn=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,le=tn!==void 0?tn.length:0,kt=Mt.get(q),Xn=u.state.lights;if(lt===!0&&(wt===!0||w!==y)){let pn=w===y&&q.id===b;ut.setState(q,w,pn)}let he=!1;q.version===kt.__version?(kt.needsLights&&kt.lightsStateVersion!==Xn.state.version||kt.outputColorSpace!==Ut||H.isBatchedMesh&&kt.batching===!1||!H.isBatchedMesh&&kt.batching===!0||H.isBatchedMesh&&kt.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&kt.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&kt.instancing===!1||!H.isInstancedMesh&&kt.instancing===!0||H.isSkinnedMesh&&kt.skinning===!1||!H.isSkinnedMesh&&kt.skinning===!0||H.isInstancedMesh&&kt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&kt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&kt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&kt.instancingMorph===!1&&H.morphTexture!==null||kt.envMap!==Nt||q.fog===!0&&kt.fog!==pt||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==ut.numPlanes||kt.numIntersection!==ut.numIntersection)||kt.vertexAlphas!==Wt||kt.vertexTangents!==qt||kt.morphTargets!==Ft||kt.morphNormals!==oe||kt.morphColors!==ye||kt.toneMapping!==be||kt.morphTargetsCount!==le)&&(he=!0):(he=!0,kt.__version=q.version);let yn=kt.currentProgram;he===!0&&(yn=Br(q,B,H));let ns=!1,on=!1,er=!1,Se=yn.getUniforms(),Ln=kt.uniforms;if(gt.useProgram(yn.program)&&(ns=!0,on=!0,er=!0),q.id!==b&&(b=q.id,on=!0),ns||y!==w){gt.buffers.depth.getReversed()?(ft.copy(w.projectionMatrix),cp(ft),lp(ft),Se.setValue(D,"projectionMatrix",ft)):Se.setValue(D,"projectionMatrix",w.projectionMatrix),Se.setValue(D,"viewMatrix",w.matrixWorldInverse);let li=Se.map.cameraPosition;li!==void 0&&li.setValue(D,Z.setFromMatrixPosition(w.matrixWorld)),Tt.logarithmicDepthBuffer&&Se.setValue(D,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Se.setValue(D,"isOrthographic",w.isOrthographicCamera===!0),y!==w&&(y=w,on=!0,er=!0)}if(H.isSkinnedMesh){Se.setOptional(D,H,"bindMatrix"),Se.setOptional(D,H,"bindMatrixInverse");let pn=H.skeleton;pn&&(pn.boneTexture===null&&pn.computeBoneTexture(),Se.setValue(D,"boneTexture",pn.boneTexture,I))}H.isBatchedMesh&&(Se.setOptional(D,H,"batchingTexture"),Se.setValue(D,"batchingTexture",H._matricesTexture,I),Se.setOptional(D,H,"batchingIdTexture"),Se.setValue(D,"batchingIdTexture",H._indirectTexture,I),Se.setOptional(D,H,"batchingColorTexture"),H._colorsTexture!==null&&Se.setValue(D,"batchingColorTexture",H._colorsTexture,I));let nr=X.morphAttributes;if((nr.position!==void 0||nr.normal!==void 0||nr.color!==void 0)&&Gt.update(H,X,yn),(on||kt.receiveShadow!==H.receiveShadow)&&(kt.receiveShadow=H.receiveShadow,Se.setValue(D,"receiveShadow",H.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(Ln.envMap.value=Nt,Ln.flipEnvMap.value=Nt.isCubeTexture&&Nt.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&B.environment!==null&&(Ln.envMapIntensity.value=B.environmentIntensity),on&&(Se.setValue(D,"toneMappingExposure",M.toneMappingExposure),kt.needsLights&&nf(Ln,er),pt&&q.fog===!0&&vt.refreshFogUniforms(Ln,pt),vt.refreshMaterialUniforms(Ln,q,L,W,u.state.transmissionRenderTarget[w.id]),As.upload(D,vh(kt),Ln,I)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(As.upload(D,vh(kt),Ln,I),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Se.setValue(D,"center",H.center),Se.setValue(D,"modelViewMatrix",H.modelViewMatrix),Se.setValue(D,"normalMatrix",H.normalMatrix),Se.setValue(D,"modelMatrix",H.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let pn=q.uniformsGroups;for(let li=0,hi=pn.length;li<hi;li++){let Mh=pn[li];z.update(Mh,yn),z.bind(Mh,yn)}}return yn}function nf(w,B){w.ambientLightColor.needsUpdate=B,w.lightProbe.needsUpdate=B,w.directionalLights.needsUpdate=B,w.directionalLightShadows.needsUpdate=B,w.pointLights.needsUpdate=B,w.pointLightShadows.needsUpdate=B,w.spotLights.needsUpdate=B,w.spotLightShadows.needsUpdate=B,w.rectAreaLights.needsUpdate=B,w.hemisphereLights.needsUpdate=B}function sf(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(w,B,X){Mt.get(w.texture).__webglTexture=B,Mt.get(w.depthTexture).__webglTexture=X;let q=Mt.get(w);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=X===void 0,q.__autoAllocateDepthBuffer||ot.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,B){let X=Mt.get(w);X.__webglFramebuffer=B,X.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(w,B=0,X=0){P=w,C=B,R=X;let q=!0,H=null,pt=!1,Rt=!1;if(w){let Nt=Mt.get(w);if(Nt.__useDefaultFramebuffer!==void 0)gt.bindFramebuffer(D.FRAMEBUFFER,null),q=!1;else if(Nt.__webglFramebuffer===void 0)I.setupRenderTarget(w);else if(Nt.__hasExternalTextures)I.rebindTextures(w,Mt.get(w.texture).__webglTexture,Mt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Ft=w.depthTexture;if(Nt.__boundDepthTexture!==Ft){if(Ft!==null&&Mt.has(Ft)&&(w.width!==Ft.image.width||w.height!==Ft.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(w)}}let Wt=w.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(Rt=!0);let qt=Mt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(qt[B])?H=qt[B][X]:H=qt[B],pt=!0):w.samples>0&&I.useMultisampledRTT(w)===!1?H=Mt.get(w).__webglMultisampledFramebuffer:Array.isArray(qt)?H=qt[X]:H=qt,A.copy(w.viewport),F.copy(w.scissor),O=w.scissorTest}else A.copy(dt).multiplyScalar(L).floor(),F.copy(zt).multiplyScalar(L).floor(),O=Kt;if(gt.bindFramebuffer(D.FRAMEBUFFER,H)&&q&&gt.drawBuffers(w,H),gt.viewport(A),gt.scissor(F),gt.setScissorTest(O),pt){let Nt=Mt.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+B,Nt.__webglTexture,X)}else if(Rt){let Nt=Mt.get(w.texture),Wt=B||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Nt.__webglTexture,X||0,Wt)}b=-1},this.readRenderTargetPixels=function(w,B,X,q,H,pt,Rt){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=Mt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Rt!==void 0&&(Ut=Ut[Rt]),Ut){gt.bindFramebuffer(D.FRAMEBUFFER,Ut);try{let Nt=w.texture,Wt=Nt.format,qt=Nt.type;if(!Tt.textureFormatReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Tt.textureTypeReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=w.width-q&&X>=0&&X<=w.height-H&&D.readPixels(B,X,q,H,Zt.convert(Wt),Zt.convert(qt),pt)}finally{let Nt=P!==null?Mt.get(P).__webglFramebuffer:null;gt.bindFramebuffer(D.FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(w,B,X,q,H,pt,Rt){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=Mt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Rt!==void 0&&(Ut=Ut[Rt]),Ut){let Nt=w.texture,Wt=Nt.format,qt=Nt.type;if(!Tt.textureFormatReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Tt.textureTypeReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=w.width-q&&X>=0&&X<=w.height-H){gt.bindFramebuffer(D.FRAMEBUFFER,Ut);let Ft=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Ft),D.bufferData(D.PIXEL_PACK_BUFFER,pt.byteLength,D.STREAM_READ),D.readPixels(B,X,q,H,Zt.convert(Wt),Zt.convert(qt),0);let oe=P!==null?Mt.get(P).__webglFramebuffer:null;gt.bindFramebuffer(D.FRAMEBUFFER,oe);let ye=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await op(D,ye,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Ft),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,pt),D.deleteBuffer(Ft),D.deleteSync(ye),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,B=null,X=0){w.isTexture!==!0&&(fr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,w=arguments[1]);let q=Math.pow(2,-X),H=Math.floor(w.image.width*q),pt=Math.floor(w.image.height*q),Rt=B!==null?B.x:0,Ut=B!==null?B.y:0;I.setTexture2D(w,0),D.copyTexSubImage2D(D.TEXTURE_2D,X,0,0,Rt,Ut,H,pt),gt.unbindTexture()},this.copyTextureToTexture=function(w,B,X=null,q=null,H=0){w.isTexture!==!0&&(fr("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,w=arguments[1],B=arguments[2],H=arguments[3]||0,X=null);let pt,Rt,Ut,Nt,Wt,qt,Ft,oe,ye,be=w.isCompressedTexture?w.mipmaps[H]:w.image;X!==null?(pt=X.max.x-X.min.x,Rt=X.max.y-X.min.y,Ut=X.isBox3?X.max.z-X.min.z:1,Nt=X.min.x,Wt=X.min.y,qt=X.isBox3?X.min.z:0):(pt=be.width,Rt=be.height,Ut=be.depth||1,Nt=0,Wt=0,qt=0),q!==null?(Ft=q.x,oe=q.y,ye=q.z):(Ft=0,oe=0,ye=0);let tn=Zt.convert(B.format),le=Zt.convert(B.type),kt;B.isData3DTexture?(I.setTexture3D(B,0),kt=D.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(I.setTexture2DArray(B,0),kt=D.TEXTURE_2D_ARRAY):(I.setTexture2D(B,0),kt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,B.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,B.unpackAlignment);let Xn=D.getParameter(D.UNPACK_ROW_LENGTH),he=D.getParameter(D.UNPACK_IMAGE_HEIGHT),yn=D.getParameter(D.UNPACK_SKIP_PIXELS),ns=D.getParameter(D.UNPACK_SKIP_ROWS),on=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,be.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,be.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Nt),D.pixelStorei(D.UNPACK_SKIP_ROWS,Wt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,qt);let er=w.isDataArrayTexture||w.isData3DTexture,Se=B.isDataArrayTexture||B.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){let Ln=Mt.get(w),nr=Mt.get(B),pn=Mt.get(Ln.__renderTarget),li=Mt.get(nr.__renderTarget);gt.bindFramebuffer(D.READ_FRAMEBUFFER,pn.__webglFramebuffer),gt.bindFramebuffer(D.DRAW_FRAMEBUFFER,li.__webglFramebuffer);for(let hi=0;hi<Ut;hi++)er&&D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Mt.get(w).__webglTexture,H,qt+hi),w.isDepthTexture?(Se&&D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Mt.get(B).__webglTexture,H,ye+hi),D.blitFramebuffer(Nt,Wt,pt,Rt,Ft,oe,pt,Rt,D.DEPTH_BUFFER_BIT,D.NEAREST)):Se?D.copyTexSubImage3D(kt,H,Ft,oe,ye+hi,Nt,Wt,pt,Rt):D.copyTexSubImage2D(kt,H,Ft,oe,ye+hi,Nt,Wt,pt,Rt);gt.bindFramebuffer(D.READ_FRAMEBUFFER,null),gt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Se?w.isDataTexture||w.isData3DTexture?D.texSubImage3D(kt,H,Ft,oe,ye,pt,Rt,Ut,tn,le,be.data):B.isCompressedArrayTexture?D.compressedTexSubImage3D(kt,H,Ft,oe,ye,pt,Rt,Ut,tn,be.data):D.texSubImage3D(kt,H,Ft,oe,ye,pt,Rt,Ut,tn,le,be):w.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,H,Ft,oe,pt,Rt,tn,le,be.data):w.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,H,Ft,oe,be.width,be.height,tn,be.data):D.texSubImage2D(D.TEXTURE_2D,H,Ft,oe,pt,Rt,tn,le,be);D.pixelStorei(D.UNPACK_ROW_LENGTH,Xn),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,he),D.pixelStorei(D.UNPACK_SKIP_PIXELS,yn),D.pixelStorei(D.UNPACK_SKIP_ROWS,ns),D.pixelStorei(D.UNPACK_SKIP_IMAGES,on),H===0&&B.generateMipmaps&&D.generateMipmap(kt),gt.unbindTexture()},this.copyTextureToTexture3D=function(w,B,X=null,q=null,H=0){return w.isTexture!==!0&&(fr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,q=arguments[1]||null,w=arguments[2],B=arguments[3],H=arguments[4]||0),fr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,B,X,q,H)},this.initRenderTarget=function(w){Mt.get(w).__webglFramebuffer===void 0&&I.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?I.setTextureCube(w,0):w.isData3DTexture?I.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?I.setTexture2DArray(w,0):I.setTexture2D(w,0),gt.unbindTexture()},this.resetState=function(){C=0,R=0,P=null,gt.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=se._getDrawingBufferColorSpace(t),e.unpackColorSpace=se._getUnpackColorSpace()}},Fa=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Bt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},ka=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Bt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Tn=class extends ce{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new kn,this.environmentIntensity=1,this.environmentRotation=new kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},rl=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Vc,this.updateRanges=[],this.version=0,this.uuid=Fn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Je=new U,Oa=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix4(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyNormalMatrix(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.transformDirection(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=En(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=fe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=En(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=En(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=En(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=En(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),s=fe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),s=fe(s,this.array),r=fe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new We(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Er=class extends ri{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},xs,or=new U,_s=new U,vs=new U,ys=new ht,cr=new ht,id=new re,ca=new U,lr=new U,la=new U,bu=new ht,Ko=new ht,Su=new ht,za=class extends ce{constructor(t=new Er){if(super(),this.isSprite=!0,this.type="Sprite",xs===void 0){xs=new De;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new rl(e,5);xs.setIndex([0,1,2,0,2,3]),xs.setAttribute("position",new Oa(n,3,0,!1)),xs.setAttribute("uv",new Oa(n,2,3,!1))}this.geometry=xs,this.material=t,this.center=new ht(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),_s.setFromMatrixScale(this.matrixWorld),id.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),vs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&_s.multiplyScalar(-vs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;ha(ca.set(-.5,-.5,0),vs,a,_s,s,r),ha(lr.set(.5,-.5,0),vs,a,_s,s,r),ha(la.set(.5,.5,0),vs,a,_s,s,r),bu.set(0,0),Ko.set(1,0),Su.set(1,1);let o=t.ray.intersectTriangle(ca,lr,la,!1,or);if(o===null&&(ha(lr.set(-.5,.5,0),vs,a,_s,s,r),Ko.set(0,1),o=t.ray.intersectTriangle(ca,la,lr,!1,or),o===null))return;let c=t.ray.origin.distanceTo(or);c<t.near||c>t.far||e.push({distance:c,point:or.clone(),uv:_i.getInterpolation(or,ca,lr,la,bu,Ko,Su,new ht),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function ha(i,t,e,n,s,r){ys.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(cr.x=r*ys.x-s*ys.y,cr.y=s*ys.x+r*ys.y):cr.copy(ys),i.copy(t),i.x+=cr.x,i.y+=cr.y,i.applyMatrix4(id)}var al=class extends en{constructor(t=null,e=1,n=1,s,r,a,o,c,l=hn,h=hn,d,f){super(null,a,o,c,l,h,s,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ba=class extends We{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ms=new re,Eu=new re,ua=[],wu=new un,n_=new re,hr=new ct,ur=new Si,ai=class extends ct{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ba(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,n_)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new un),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ms),wu.copy(t.boundingBox).applyMatrix4(Ms),this.boundingBox.union(wu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Si),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ms),ur.copy(t.boundingSphere).applyMatrix4(Ms),this.boundingSphere.union(ur)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(hr.geometry=this.geometry,hr.material=this.material,hr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ur.copy(this.boundingSphere),ur.applyMatrix4(n),t.ray.intersectsSphere(ur)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ms),Eu.multiplyMatrices(n,Ms),hr.matrixWorld=Eu,hr.raycast(t,ua);for(let a=0,o=ua.length;a<o;a++){let c=ua[a];c.instanceId=r,c.object=this,e.push(c)}ua.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ba(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new al(new Float32Array(s*this.count),s,this.count,Ul,Nn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var wr=class extends ri{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Tu=new re,ol=new Ra,da=new Si,fa=new U,Ha=class extends ce{constructor(t=new De,e=new wr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),da.copy(n.boundingSphere),da.applyMatrix4(s),da.radius+=r,t.ray.intersectsSphere(da)===!1)return;Tu.copy(s).invert(),ol.copy(t.ray).applyMatrix4(Tu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,d=n.attributes.position;if(l!==null){let f=Math.max(0,a.start),p=Math.min(l.count,a.start+a.count);for(let g=f,x=p;g<x;g++){let m=l.getX(g);fa.fromBufferAttribute(d,m),Au(fa,m,c,s,t,e,this)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let g=f,x=p;g<x;g++)fa.fromBufferAttribute(d,g),Au(fa,g,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Au(i,t,e,n,s,r,a){let o=ol.distanceSqToPoint(i);if(o<e){let c=new U;ol.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var wi=class extends en{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},_n=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,p=(a-h)/f;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new ht:new U);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new U,s=[],r=[],a=[],o=new U,c=new re;for(let p=0;p<=t;p++){let g=p/t;s[p]=this.getTangentAt(g,new U)}r[0]=new U,a[0]=new U;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(ke(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(ke(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Tr=class extends _n{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new ht){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=c-this.aX,p=l-this.aY;c=f*h-p*d+this.aX,l=f*d+p*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},cl=class extends Tr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Vl(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,d){let f=(a-r)/l-(o-r)/(l+h)+(o-a)/h,p=(o-a)/h-(c-a)/(h+d)+(c-o)/d;f*=h,p*=h,s(a,o,f,p)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var pa=new U,jo=new Vl,Qo=new Vl,tc=new Vl,Gi=class extends _n{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new U){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(pa.subVectors(s[0],s[1]).add(s[0]),l=pa);let d=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(pa.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=pa),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(d),p),x=Math.pow(d.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),jo.initNonuniformCatmullRom(l.x,d.x,f.x,h.x,g,x,m),Qo.initNonuniformCatmullRom(l.y,d.y,f.y,h.y,g,x,m),tc.initNonuniformCatmullRom(l.z,d.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(jo.initCatmullRom(l.x,d.x,f.x,h.x,this.tension),Qo.initCatmullRom(l.y,d.y,f.y,h.y,this.tension),tc.initCatmullRom(l.z,d.z,f.z,h.z,this.tension));return n.set(jo.calc(c),Qo.calc(c),tc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Ru(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function i_(i,t){let e=1-i;return e*e*t}function s_(i,t){return 2*(1-i)*i*t}function r_(i,t){return i*i*t}function _r(i,t,e,n){return i_(i,t)+s_(i,e)+r_(i,n)}function a_(i,t){let e=1-i;return e*e*e*t}function o_(i,t){let e=1-i;return 3*e*e*i*t}function c_(i,t){return 3*(1-i)*i*i*t}function l_(i,t){return i*i*i*t}function vr(i,t,e,n,s){return a_(i,t)+o_(i,e)+c_(i,n)+l_(i,s)}var Va=class extends _n{constructor(t=new ht,e=new ht,n=new ht,s=new ht){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ht){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(vr(t,s.x,r.x,a.x,o.x),vr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ll=class extends _n{constructor(t=new U,e=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(vr(t,s.x,r.x,a.x,o.x),vr(t,s.y,r.y,a.y,o.y),vr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ga=class extends _n{constructor(t=new ht,e=new ht){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ht){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ht){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},hl=class extends _n{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wa=class extends _n{constructor(t=new ht,e=new ht,n=new ht){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ht){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(_r(t,s.x,r.x,a.x),_r(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ul=class extends _n{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(_r(t,s.x,r.x,a.x),_r(t,s.y,r.y,a.y),_r(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xa=class extends _n{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ht){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(Ru(o,c.x,l.x,h.x,d.x),Ru(o,c.y,l.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ht().fromArray(s))}return this}},dl=Object.freeze({__proto__:null,ArcCurve:cl,CatmullRomCurve3:Gi,CubicBezierCurve:Va,CubicBezierCurve3:ll,EllipseCurve:Tr,LineCurve:Ga,LineCurve3:hl,QuadraticBezierCurve:Wa,QuadraticBezierCurve3:ul,SplineCurve:Xa}),fl=class extends _n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new dl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new dl[s.type]().fromJSON(s))}return this}},Wi=class extends fl{constructor(t){super(),this.type="Path",this.currentPoint=new ht,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ga(this.currentPoint.clone(),new ht(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Wa(this.currentPoint.clone(),new ht(t,e),new ht(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Va(this.currentPoint.clone(),new ht(t,e),new ht(n,s),new ht(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Xa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){let l=new Tr(t,e,n,s,r,a,o,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},pl=class i extends De{constructor(t=[new ht(0,-.5),new ht(.5,0),new ht(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ke(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],h=1/e,d=new U,f=new ht,p=new U,g=new U,x=new U,m=0,u=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,u=t[v+1].y-t[v].y,p.x=u*1,p.y=-m,p.z=u*0,x.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:m=t[v+1].x-t[v].x,u=t[v+1].y-t[v].y,p.x=u*1,p.y=-m,p.z=u*0,g.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),c.push(p.x,p.y,p.z),x.copy(g)}for(let v=0;v<=e;v++){let _=n+v*h*s,M=Math.sin(_),T=Math.cos(_);for(let C=0;C<=t.length-1;C++){d.x=t[C].x*M,d.y=t[C].y,d.z=t[C].x*T,a.push(d.x,d.y,d.z),f.x=v/e,f.y=C/(t.length-1),o.push(f.x,f.y);let R=c[3*C+0]*M,P=c[3*C+1],b=c[3*C+0]*T;l.push(R,P,b)}}for(let v=0;v<e;v++)for(let _=0;_<t.length-1;_++){let M=_+v*t.length,T=M,C=M+t.length,R=M+t.length+1,P=M+1;r.push(T,C,P),r.push(R,P,C)}this.setIndex(r),this.setAttribute("position",new te(a,3)),this.setAttribute("uv",new te(o,2)),this.setAttribute("normal",new te(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},Xe=class i extends pl{constructor(t=1,e=1,n=4,s=8){let r=new Wi;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new i(t.radius,t.length,t.capSegments,t.radialSegments)}},nn=class i extends De{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],c=[],l=new U,h=new ht;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){let p=n+d/e*s;l.x=t*Math.cos(p),l.y=t*Math.sin(p),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,c.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new te(a,3)),this.setAttribute("normal",new te(o,3)),this.setAttribute("uv",new te(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},pe=class i extends De{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],f=[],p=[],g=0,x=[],m=n/2,u=0;v(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new te(d,3)),this.setAttribute("normal",new te(f,3)),this.setAttribute("uv",new te(p,2));function v(){let M=new U,T=new U,C=0,R=(e-t)/n;for(let P=0;P<=r;P++){let b=[],y=P/r,A=y*(e-t)+t;for(let F=0;F<=s;F++){let O=F/s,k=O*c+o,K=Math.sin(k),V=Math.cos(k);T.x=A*K,T.y=-y*n+m,T.z=A*V,d.push(T.x,T.y,T.z),M.set(K,R,V).normalize(),f.push(M.x,M.y,M.z),p.push(O,1-y),b.push(g++)}x.push(b)}for(let P=0;P<s;P++)for(let b=0;b<r;b++){let y=x[b][P],A=x[b+1][P],F=x[b+1][P+1],O=x[b][P+1];(t>0||b!==0)&&(h.push(y,A,O),C+=3),(e>0||b!==r-1)&&(h.push(A,F,O),C+=3)}l.addGroup(u,C,0),u+=C}function _(M){let T=g,C=new ht,R=new U,P=0,b=M===!0?t:e,y=M===!0?1:-1;for(let F=1;F<=s;F++)d.push(0,m*y,0),f.push(0,y,0),p.push(.5,.5),g++;let A=g;for(let F=0;F<=s;F++){let k=F/s*c+o,K=Math.cos(k),V=Math.sin(k);R.x=b*V,R.y=m*y,R.z=b*K,d.push(R.x,R.y,R.z),f.push(0,y,0),C.x=K*.5+.5,C.y=V*.5*y+.5,p.push(C.x,C.y),g++}for(let F=0;F<s;F++){let O=T+F,k=A+F;M===!0?h.push(k,k+1,O):h.push(k+1,k,O),P+=3}l.addGroup(u,P,M===!0?1:2),u+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},qa=class i extends pe{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ya=class i extends De{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new te(r,3)),this.setAttribute("normal",new te(r.slice(),3)),this.setAttribute("uv",new te(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let _=new U,M=new U,T=new U;for(let C=0;C<e.length;C+=3)p(e[C+0],_),p(e[C+1],M),p(e[C+2],T),c(_,M,T,v)}function c(v,_,M,T){let C=T+1,R=[];for(let P=0;P<=C;P++){R[P]=[];let b=v.clone().lerp(M,P/C),y=_.clone().lerp(M,P/C),A=C-P;for(let F=0;F<=A;F++)F===0&&P===C?R[P][F]=b:R[P][F]=b.clone().lerp(y,F/A)}for(let P=0;P<C;P++)for(let b=0;b<2*(C-P)-1;b++){let y=Math.floor(b/2);b%2===0?(f(R[P][y+1]),f(R[P+1][y]),f(R[P][y])):(f(R[P][y+1]),f(R[P+1][y+1]),f(R[P+1][y]))}}function l(v){let _=new U;for(let M=0;M<r.length;M+=3)_.x=r[M+0],_.y=r[M+1],_.z=r[M+2],_.normalize().multiplyScalar(v),r[M+0]=_.x,r[M+1]=_.y,r[M+2]=_.z}function h(){let v=new U;for(let _=0;_<r.length;_+=3){v.x=r[_+0],v.y=r[_+1],v.z=r[_+2];let M=m(v)/2/Math.PI+.5,T=u(v)/Math.PI+.5;a.push(M,1-T)}g(),d()}function d(){for(let v=0;v<a.length;v+=6){let _=a[v+0],M=a[v+2],T=a[v+4],C=Math.max(_,M,T),R=Math.min(_,M,T);C>.9&&R<.1&&(_<.2&&(a[v+0]+=1),M<.2&&(a[v+2]+=1),T<.2&&(a[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function p(v,_){let M=v*3;_.x=t[M+0],_.y=t[M+1],_.z=t[M+2]}function g(){let v=new U,_=new U,M=new U,T=new U,C=new ht,R=new ht,P=new ht;for(let b=0,y=0;b<r.length;b+=9,y+=6){v.set(r[b+0],r[b+1],r[b+2]),_.set(r[b+3],r[b+4],r[b+5]),M.set(r[b+6],r[b+7],r[b+8]),C.set(a[y+0],a[y+1]),R.set(a[y+2],a[y+3]),P.set(a[y+4],a[y+5]),T.copy(v).add(_).add(M).divideScalar(3);let A=m(T);x(C,y+0,v,A),x(R,y+2,_,A),x(P,y+4,M,A)}}function x(v,_,M,T){T<0&&v.x===1&&(a[_]=v.x-1),M.x===0&&M.z===0&&(a[_]=T/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function u(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},$a=class i extends Ya{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Fs=class extends Wi{constructor(t){super(t),this.uuid=Fn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Wi().fromJSON(s))}return this}},h_={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=sd(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l,h,d,f,p;if(n&&(r=m_(i,t,r,e)),i.length>80*e){o=l=i[0],c=h=i[1];for(let g=e;g<s;g+=e)d=i[g],f=i[g+1],d<o&&(o=d),f<c&&(c=f),d>l&&(l=d),f>h&&(h=f);p=Math.max(l-o,h-c),p=p!==0?32767/p:0}return Ar(r,a,e,o,c,p,0),a}};function sd(i,t,e,n,s){let r,a;if(s===T_(i,t,e,n)>0)for(r=t;r<e;r+=n)a=Cu(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=Cu(r,i[r],i[r+1],a);return a&&no(a,a.next)&&(Cr(a),a=a.next),a}function Xi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(no(e,e.next)||Ae(e.prev,e,e.next)===0)){if(Cr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ar(i,t,e,n,s,r,a){if(!i)return;!a&&r&&y_(i,n,s,r);let o=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?d_(i,n,s,r):u_(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),Cr(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=f_(Xi(i),t,e),Ar(i,t,e,n,s,r,2)):a===2&&p_(i,t,e,n,s,r):Ar(Xi(i),t,e,n,s,r,1);break}}}function u_(i){let t=i.prev,e=i,n=i.next;if(Ae(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,c=e.y,l=n.y,h=s<r?s<a?s:a:r<a?r:a,d=o<c?o<l?o:l:c<l?c:l,f=s>r?s>a?s:a:r>a?r:a,p=o>c?o>l?o:l:c>l?c:l,g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=d&&g.y<=p&&Ss(s,o,r,c,a,l,g.x,g.y)&&Ae(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function d_(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Ae(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,d=r.y,f=a.y,p=o<c?o<l?o:l:c<l?c:l,g=h<d?h<f?h:f:d<f?d:f,x=o>c?o>l?o:l:c>l?c:l,m=h>d?h>f?h:f:d>f?d:f,u=ml(p,g,t,e,n),v=ml(x,m,t,e,n),_=i.prevZ,M=i.nextZ;for(;_&&_.z>=u&&M&&M.z<=v;){if(_.x>=p&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&Ss(o,h,c,d,l,f,_.x,_.y)&&Ae(_.prev,_,_.next)>=0||(_=_.prevZ,M.x>=p&&M.x<=x&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&Ss(o,h,c,d,l,f,M.x,M.y)&&Ae(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;_&&_.z>=u;){if(_.x>=p&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&Ss(o,h,c,d,l,f,_.x,_.y)&&Ae(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;M&&M.z<=v;){if(M.x>=p&&M.x<=x&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&Ss(o,h,c,d,l,f,M.x,M.y)&&Ae(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function f_(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!no(s,r)&&rd(s,n,n.next,r)&&Rr(s,r)&&Rr(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Cr(n),Cr(n.next),n=i=r),n=n.next}while(n!==i);return Xi(n)}function p_(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&S_(a,o)){let c=ad(a,o);a=Xi(a,a.next),c=Xi(c,c.next),Ar(a,t,e,n,s,r,0),Ar(c,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function m_(i,t,e,n){let s=[],r,a,o,c,l;for(r=0,a=t.length;r<a;r++)o=t[r]*n,c=r<a-1?t[r+1]*n:i.length,l=sd(i,o,c,n,!1),l===l.next&&(l.steiner=!0),s.push(b_(l));for(s.sort(g_),r=0;r<s.length;r++)e=x_(s[r],e);return e}function g_(i,t){return i.x-t.x}function x_(i,t){let e=__(i,t);if(!e)return t;let n=ad(e,i);return Xi(n,n.next),Xi(e,e.next)}function __(i,t){let e=t,n=-1/0,s,r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let f=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>n&&(n=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,c=s.x,l=s.y,h=1/0,d;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&Ss(a<l?r:n,a,c,l,a<l?n:r,a,e.x,e.y)&&(d=Math.abs(a-e.y)/(r-e.x),Rr(e,i)&&(d<h||d===h&&(e.x>s.x||e.x===s.x&&v_(s,e)))&&(s=e,h=d)),e=e.next;while(e!==o);return s}function v_(i,t){return Ae(i.prev,i,t.prev)<0&&Ae(t.next,i,i.next)<0}function y_(i,t,e,n){let s=i;do s.z===0&&(s.z=ml(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,M_(s)}function M_(i){let t,e,n,s,r,a,o,c,l=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<l&&(o++,n=n.nextZ,!!n);t++);for(c=l;o>0||c>0&&n;)o!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(a>1);return i}function ml(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function b_(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ss(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function S_(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!E_(i,t)&&(Rr(i,t)&&Rr(t,i)&&w_(i,t)&&(Ae(i.prev,i,t.prev)||Ae(i,t.prev,t))||no(i,t)&&Ae(i.prev,i,i.next)>0&&Ae(t.prev,t,t.next)>0)}function Ae(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function no(i,t){return i.x===t.x&&i.y===t.y}function rd(i,t,e,n){let s=ga(Ae(i,t,e)),r=ga(Ae(i,t,n)),a=ga(Ae(e,n,i)),o=ga(Ae(e,n,t));return!!(s!==r&&a!==o||s===0&&ma(i,e,t)||r===0&&ma(i,n,t)||a===0&&ma(e,i,n)||o===0&&ma(e,t,n))}function ma(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ga(i){return i>0?1:i<0?-1:0}function E_(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&rd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Rr(i,t){return Ae(i.prev,i,i.next)<0?Ae(i,t,i.next)>=0&&Ae(i,i.prev,t)>=0:Ae(i,t,i.prev)<0||Ae(i,i.next,t)<0}function w_(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function ad(i,t){let e=new gl(i.i,i.x,i.y),n=new gl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Cu(i,t,e,n){let s=new gl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Cr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function gl(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function T_(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var yr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Iu(t),Pu(n,t);let a=t.length;e.forEach(Iu);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,Pu(n,e[c]);let o=h_.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Iu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Pu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Za=class i extends De{constructor(t=new Fs([new ht(.5,.5),new ht(-.5,.5),new ht(-.5,-.5),new ht(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,c=t.length;o<c;o++){let l=t[o];a(l)}this.setAttribute("position",new te(s,3)),this.setAttribute("uv",new te(r,2)),this.computeVertexNormals();function a(o){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:p-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,u=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:A_,_,M=!1,T,C,R,P;u&&(_=u.getSpacedPoints(h),M=!0,f=!1,T=u.computeFrenetFrames(h,!1),C=new U,R=new U,P=new U),f||(m=0,p=0,g=0,x=0);let b=o.extractPoints(l),y=b.shape,A=b.holes;if(!yr.isClockWise(y)){y=y.reverse();for(let J=0,st=A.length;J<st;J++){let D=A[J];yr.isClockWise(D)&&(A[J]=D.reverse())}}let O=yr.triangulateShape(y,A),k=y;for(let J=0,st=A.length;J<st;J++){let D=A[J];y=y.concat(D)}function K(J,st,D){return st||console.error("THREE.ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(st,D)}let V=y.length,W=O.length;function L(J,st,D){let Pt,ot,Tt,gt=J.x-st.x,Ht=J.y-st.y,Mt=D.x-J.x,I=D.y-J.y,S=gt*gt+Ht*Ht,G=gt*I-Ht*Mt;if(Math.abs(G)>Number.EPSILON){let Q=Math.sqrt(S),nt=Math.sqrt(Mt*Mt+I*I),$=st.x-Ht/Q,St=st.y+gt/Q,vt=D.x-I/nt,Ct=D.y+Mt/nt,Qt=((vt-$)*I-(Ct-St)*Mt)/(gt*I-Ht*Mt);Pt=$+gt*Qt-J.x,ot=St+Ht*Qt-J.y;let ut=Pt*Pt+ot*ot;if(ut<=2)return new ht(Pt,ot);Tt=Math.sqrt(ut/2)}else{let Q=!1;gt>Number.EPSILON?Mt>Number.EPSILON&&(Q=!0):gt<-Number.EPSILON?Mt<-Number.EPSILON&&(Q=!0):Math.sign(Ht)===Math.sign(I)&&(Q=!0),Q?(Pt=-Ht,ot=gt,Tt=Math.sqrt(S)):(Pt=gt,ot=Ht,Tt=Math.sqrt(S/2))}return new ht(Pt/Tt,ot/Tt)}let Y=[];for(let J=0,st=k.length,D=st-1,Pt=J+1;J<st;J++,D++,Pt++)D===st&&(D=0),Pt===st&&(Pt=0),Y[J]=L(k[J],k[D],k[Pt]);let at=[],dt,zt=Y.concat();for(let J=0,st=A.length;J<st;J++){let D=A[J];dt=[];for(let Pt=0,ot=D.length,Tt=ot-1,gt=Pt+1;Pt<ot;Pt++,Tt++,gt++)Tt===ot&&(Tt=0),gt===ot&&(gt=0),dt[Pt]=L(D[Pt],D[Tt],D[gt]);at.push(dt),zt=zt.concat(dt)}for(let J=0;J<m;J++){let st=J/m,D=p*Math.cos(st*Math.PI/2),Pt=g*Math.sin(st*Math.PI/2)+x;for(let ot=0,Tt=k.length;ot<Tt;ot++){let gt=K(k[ot],Y[ot],Pt);ft(gt.x,gt.y,-D)}for(let ot=0,Tt=A.length;ot<Tt;ot++){let gt=A[ot];dt=at[ot];for(let Ht=0,Mt=gt.length;Ht<Mt;Ht++){let I=K(gt[Ht],dt[Ht],Pt);ft(I.x,I.y,-D)}}}let Kt=g+x;for(let J=0;J<V;J++){let st=f?K(y[J],zt[J],Kt):y[J];M?(R.copy(T.normals[0]).multiplyScalar(st.x),C.copy(T.binormals[0]).multiplyScalar(st.y),P.copy(_[0]).add(R).add(C),ft(P.x,P.y,P.z)):ft(st.x,st.y,0)}for(let J=1;J<=h;J++)for(let st=0;st<V;st++){let D=f?K(y[st],zt[st],Kt):y[st];M?(R.copy(T.normals[J]).multiplyScalar(D.x),C.copy(T.binormals[J]).multiplyScalar(D.y),P.copy(_[J]).add(R).add(C),ft(P.x,P.y,P.z)):ft(D.x,D.y,d/h*J)}for(let J=m-1;J>=0;J--){let st=J/m,D=p*Math.cos(st*Math.PI/2),Pt=g*Math.sin(st*Math.PI/2)+x;for(let ot=0,Tt=k.length;ot<Tt;ot++){let gt=K(k[ot],Y[ot],Pt);ft(gt.x,gt.y,d+D)}for(let ot=0,Tt=A.length;ot<Tt;ot++){let gt=A[ot];dt=at[ot];for(let Ht=0,Mt=gt.length;Ht<Mt;Ht++){let I=K(gt[Ht],dt[Ht],Pt);M?ft(I.x,I.y+_[h-1].y,_[h-1].x+D):ft(I.x,I.y,d+D)}}}j(),lt();function j(){let J=s.length/3;if(f){let st=0,D=V*st;for(let Pt=0;Pt<W;Pt++){let ot=O[Pt];N(ot[2]+D,ot[1]+D,ot[0]+D)}st=h+m*2,D=V*st;for(let Pt=0;Pt<W;Pt++){let ot=O[Pt];N(ot[0]+D,ot[1]+D,ot[2]+D)}}else{for(let st=0;st<W;st++){let D=O[st];N(D[2],D[1],D[0])}for(let st=0;st<W;st++){let D=O[st];N(D[0]+V*h,D[1]+V*h,D[2]+V*h)}}n.addGroup(J,s.length/3-J,0)}function lt(){let J=s.length/3,st=0;wt(k,st),st+=k.length;for(let D=0,Pt=A.length;D<Pt;D++){let ot=A[D];wt(ot,st),st+=ot.length}n.addGroup(J,s.length/3-J,1)}function wt(J,st){let D=J.length;for(;--D>=0;){let Pt=D,ot=D-1;ot<0&&(ot=J.length-1);for(let Tt=0,gt=h+m*2;Tt<gt;Tt++){let Ht=V*Tt,Mt=V*(Tt+1),I=st+Pt+Ht,S=st+ot+Ht,G=st+ot+Mt,Q=st+Pt+Mt;Z(I,S,G,Q)}}}function ft(J,st,D){c.push(J),c.push(st),c.push(D)}function N(J,st,D){rt(J),rt(st),rt(D);let Pt=s.length/3,ot=v.generateTopUV(n,s,Pt-3,Pt-2,Pt-1);mt(ot[0]),mt(ot[1]),mt(ot[2])}function Z(J,st,D,Pt){rt(J),rt(st),rt(Pt),rt(st),rt(D),rt(Pt);let ot=s.length/3,Tt=v.generateSideWallUV(n,s,ot-6,ot-3,ot-2,ot-1);mt(Tt[0]),mt(Tt[1]),mt(Tt[3]),mt(Tt[1]),mt(Tt[2]),mt(Tt[3])}function rt(J){s.push(c[J*3+0]),s.push(c[J*3+1]),s.push(c[J*3+2])}function mt(J){r.push(J.x),r.push(J.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return R_(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new dl[s.type]().fromJSON(s)),new i(n,t.options)}},A_={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new ht(r,a),new ht(o,c),new ht(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],d=t[n*3+2],f=t[s*3],p=t[s*3+1],g=t[s*3+2],x=t[r*3],m=t[r*3+1],u=t[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new ht(a,1-c),new ht(l,1-d),new ht(f,1-g),new ht(x,1-u)]:[new ht(o,1-c),new ht(h,1-d),new ht(p,1-g),new ht(m,1-u)]}};function R_(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ja=class i extends Ya{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var ks=class i extends De{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],d=new U,f=new U,p=[],g=[],x=[],m=[];for(let u=0;u<=n;u++){let v=[],_=u/n,M=0;u===0&&a===0?M=.5/e:u===n&&c===Math.PI&&(M=-.5/e);for(let T=0;T<=e;T++){let C=T/e;d.x=-t*Math.cos(s+C*r)*Math.sin(a+_*o),d.y=t*Math.cos(a+_*o),d.z=t*Math.sin(s+C*r)*Math.sin(a+_*o),g.push(d.x,d.y,d.z),f.copy(d).normalize(),x.push(f.x,f.y,f.z),m.push(C+M,1-_),v.push(l++)}h.push(v)}for(let u=0;u<n;u++)for(let v=0;v<e;v++){let _=h[u][v+1],M=h[u][v],T=h[u+1][v],C=h[u+1][v+1];(u!==0||a>0)&&p.push(_,M,C),(u!==n-1||c<Math.PI)&&p.push(M,T,C)}this.setIndex(p),this.setAttribute("position",new te(g,3)),this.setAttribute("normal",new te(x,3)),this.setAttribute("uv",new te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var dn=class i extends De{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],c=[],l=[],h=new U,d=new U,f=new U;for(let p=0;p<=n;p++)for(let g=0;g<=s;g++){let x=g/s*r,m=p/n*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(x),d.y=(t+e*Math.cos(m))*Math.sin(x),d.z=e*Math.sin(m),o.push(d.x,d.y,d.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),f.subVectors(d,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=s;g++){let x=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,u=(s+1)*(p-1)+g,v=(s+1)*p+g;a.push(x,m,v),a.push(m,u,v)}this.setIndex(a),this.setAttribute("position",new te(o,3)),this.setAttribute("normal",new te(c,3)),this.setAttribute("uv",new te(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var $t=class extends ri{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yu,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Be=class extends $t{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ht(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ke(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Bt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Bt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Bt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function xa(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function C_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Os=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},xl=class extends Os{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Th,endingEnd:Th}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ah:r=t,o=2*e-n;break;case Rh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ah:a=t,c=2*n-e;break;case Rh:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(n-e)/(s-e),x=g*g,m=x*g,u=-f*m+2*f*x-f*g,v=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,_=(-1-p)*m+(1.5+p)*x+.5*g,M=p*m-p*x;for(let T=0;T!==o;++T)r[T]=u*a[h+T]+v*a[l+T]+_*a[c+T]+M*a[d+T];return r}},_l=class extends Os{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),d=1-h;for(let f=0;f!==o;++f)r[f]=a[l+f]*d+a[c+f]*h;return r}},vl=class extends Os{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},An=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=xa(e,this.TimeBufferType),this.values=xa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:xa(t.times,Array),values:xa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new vl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new _l(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new xl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Sa:e=this.InterpolantFactoryMethodDiscrete;break;case Hc:e=this.InterpolantFactoryMethodLinear;break;case Eo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Sa;case this.InterpolantFactoryMethodLinear:return Hc;case this.InterpolantFactoryMethodSmooth:return Eo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&C_(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Eo,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let d=o*n,f=d-n,p=d+n;for(let g=0;g!==n;++g){let x=e[d+g];if(x!==e[f+g]||x!==e[p+g]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let d=o*n,f=a*n;for(let p=0;p!==n;++p)e[f+p]=e[d+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};An.prototype.TimeBufferType=Float32Array;An.prototype.ValueBufferType=Float32Array;An.prototype.DefaultInterpolation=Hc;var qi=class extends An{constructor(t,e,n){super(t,e,n)}};qi.prototype.ValueTypeName="bool";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=Sa;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;var yl=class extends An{};yl.prototype.ValueTypeName="color";var Ml=class extends An{};Ml.prototype.ValueTypeName="number";var bl=class extends Os{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)gn.slerpFlat(r,0,a,l-o,a,l,c);return r}},Ka=class extends An{InterpolantFactoryMethodLinear(t){return new bl(this.times,this.values,this.getValueSize(),t)}};Ka.prototype.ValueTypeName="quaternion";Ka.prototype.InterpolantFactoryMethodSmooth=void 0;var Yi=class extends An{constructor(t,e,n){super(t,e,n)}};Yi.prototype.ValueTypeName="string";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=Sa;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var Sl=class extends An{};Sl.prototype.ValueTypeName="vector";var El=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=l.length;d<f;d+=2){let p=l[d],g=l[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},I_=new El,wl=class{constructor(t){this.manager=t!==void 0?t:I_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};wl.DEFAULT_MATERIAL_NAME="__DEFAULT";var $i=class extends ce{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Bt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Ti=class extends $i{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ce.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},ec=new re,Lu=new U,Du=new U,Ir=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ht(512,512),this.map=null,this.mapPass=null,this.matrix=new re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Sr,this._frameExtents=new ht(1,1),this._viewportCount=1,this._viewports=[new ge(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Lu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Lu),Du.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Du),e.updateMatrixWorld(),ec.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ec),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ec)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Tl=class extends Ir{constructor(){super(new Le(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=Ds*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},Ai=class extends $i{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ce.DEFAULT_UP),this.updateMatrix(),this.target=new ce,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Tl}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Uu=new re,dr=new U,nc=new U,Al=class extends Ir{constructor(){super(new Le(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ht(4,2),this._viewportCount=6,this._viewports=[new ge(2,1,1,1),new ge(0,1,1,1),new ge(3,1,1,1),new ge(1,1,1,1),new ge(3,0,1,1),new ge(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),dr.setFromMatrixPosition(t.matrixWorld),n.position.copy(dr),nc.copy(n.position),nc.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(nc),n.updateMatrixWorld(),s.makeTranslation(-dr.x,-dr.y,-dr.z),Uu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Uu)}},Ri=class extends $i{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Al}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Rl=class extends Ir{constructor(){super(new Ua(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},zs=class extends $i{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ce.DEFAULT_UP),this.updateMatrix(),this.target=new ce,this.shadow=new Rl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var ja=class extends $i{constructor(t,e,n=10,s=10){super(t,e),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=s}get power(){return this.intensity*this.width*this.height*Math.PI}set power(t){this.intensity=t/(this.width*this.height*Math.PI)}copy(t){return super.copy(t),this.width=t.width,this.height=t.height,this}toJSON(t){let e=super.toJSON(t);return e.object.width=this.width,e.object.height=this.height,e}};var Gl="\\[\\]\\.:\\/",P_=new RegExp("["+Gl+"]","g"),Wl="[^"+Gl+"]",L_="[^"+Gl.replace("\\.","")+"]",D_=/((?:WC+[\/:])*)/.source.replace("WC",Wl),U_=/(WCOD+)?/.source.replace("WCOD",L_),N_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wl),F_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wl),k_=new RegExp("^"+D_+U_+N_+F_+"$"),O_=["material","materials","bones","map"],Cl=class{constructor(t,e,n){let s=n||Ee.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ee=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(P_,"")}static parseTrackName(t){let e=k_.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);O_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ee.Composite=Cl;Ee.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ee.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ee.prototype.GetterByBindingType=[Ee.prototype._getValue_direct,Ee.prototype._getValue_array,Ee.prototype._getValue_arrayElement,Ee.prototype._getValue_toArray];Ee.prototype.SetterByBindingTypeAndVersioning=[[Ee.prototype._setValue_direct,Ee.prototype._setValue_direct_setNeedsUpdate,Ee.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_array,Ee.prototype._setValue_array_setNeedsUpdate,Ee.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_arrayElement,Ee.prototype._setValue_arrayElement_setNeedsUpdate,Ee.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_fromArray,Ee.prototype._setValue_fromArray_setNeedsUpdate,Ee.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var av=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function we(i){let t=i>>>0;return function(){t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var Rn=(i,t,e)=>i<t?t:i>e?e:i,je=(i,t,e)=>i+(t-i)*e,Cn=(i,t,e)=>{let n=Rn((e-i)/(t-i),0,1);return n*n*(3-2*n)},Te=(i,t,e,n)=>je(i,t,1-Math.exp(-e*n));function He(i){return Math.floor(i).toLocaleString("de-DE")}function Bn(i){if(!isFinite(i))return"--:--.---";let t=Math.floor(i/60),e=i-t*60;return`${t}:${e.toFixed(3).padStart(6,"0")}`}function Xl(i){let t=we(i),e=new Uint8Array(512),n=new Float32Array(256);for(let a=0;a<256;a++)e[a]=a,n[a]=t();for(let a=255;a>0;a--){let o=Math.floor(t()*(a+1));[e[a],e[o]]=[e[o],e[a]]}for(let a=0;a<256;a++)e[a+256]=e[a];let s=a=>a*a*(3-2*a);function r(a,o){let c=Math.floor(a),l=Math.floor(o),h=a-c,d=o-l,f=c&255,p=l&255,g=n[e[f+e[p]]],x=n[e[f+1+e[p]]],m=n[e[f+e[p+1]]],u=n[e[f+1+e[p+1]]],v=s(h),_=s(d);return je(je(g,x,v),je(m,u,v),_)}return function(o,c,l=5){let h=0,d=.5,f=1,p=0;for(let g=0;g<l;g++)h+=r(o*f,c*f)*d,p+=d,d*=.5,f*=2.03;return h/p}}var ql=[{id:"scooter",name:"Roller",count:8,ps:[5,38],kg:[95,195],top:[50,155],cc:[50,560],price:[0,6500],lean:44,grip:1,brake:7.5,offroad:.15,wheelbase:1.32,series:["Citta","Vento","Piazza","Urbano"]},{id:"naked",name:"Naked Bike",count:10,ps:[15,210],kg:[140,205],top:[115,290],cc:[125,1300],price:[1200,62e3],lean:54,grip:1.12,brake:9.6,offroad:.1,wheelbase:1.42,series:["Street","Duke","Raw","Fury","Brawler"]},{id:"sport",name:"Sport",count:9,ps:[40,165],kg:[165,200],top:[170,275],cc:[300,1e3],price:[3500,42e3],lean:56,grip:1.15,brake:9.8,offroad:.05,wheelbase:1.4,series:["RS","GT-R","Corsa","Spirit"]},{id:"supersport",name:"Supersport",count:9,ps:[120,235],kg:[168,200],top:[255,320],cc:[600,1300],price:[24e3,125e3],lean:59,grip:1.25,brake:10.4,offroad:.03,wheelbase:1.41,series:["RR","Apex","Superleggera","Factory"]},{id:"cruiser",name:"Cruiser",count:8,ps:[50,130],kg:[230,340],top:[155,220],cc:[650,1900],price:[5500,46e3],lean:36,grip:1,brake:8.6,offroad:.08,wheelbase:1.66,series:["Highway","Boulevard","Legend","Low Rider"]},{id:"chopper",name:"Chopper",count:8,ps:[60,150],kg:[260,380],top:[150,215],cc:[900,2300],price:[8e3,64e3],lean:32,grip:.95,brake:8,offroad:.05,wheelbase:1.88,series:["Outlaw","Easy","Iron Horse","Sunset"]},{id:"enduro",name:"Enduro / Adventure",count:9,ps:[25,145],kg:[120,250],top:[120,225],cc:[250,1300],price:[2800,38e3],lean:48,grip:1.02,brake:8.8,offroad:.85,wheelbase:1.52,series:["Trail","Adventure","Rally","Explorer"]},{id:"motocross",name:"Motocross",count:8,ps:[25,64],kg:[82,112],top:[100,145],cc:[85,450],price:[2200,21e3],lean:50,grip:.95,brake:8.5,offroad:1,wheelbase:1.48,series:["MX","SX","Dirt","Holeshot"]},{id:"touring",name:"Touring",count:8,ps:[90,205],kg:[280,410],top:[200,260],cc:[1e3,1900],price:[14e3,72e3],lean:45,grip:1.08,brake:9.2,offroad:.1,wheelbase:1.62,series:["Grand Tour","Voyager","Continental","Atlas"]},{id:"cafe",name:"Caf\xE9 Racer",count:8,ps:[30,125],kg:[150,215],top:[150,240],cc:[400,1200],price:[3200,31e3],lean:50,grip:1.08,brake:9,offroad:.05,wheelbase:1.44,series:["Caf\xE9","Classic","Ton-Up","Bobber"]},{id:"scrambler",name:"Scrambler",count:7,ps:[30,110],kg:[150,215],top:[140,210],cc:[400,1200],price:[2900,26e3],lean:47,grip:1.03,brake:8.8,offroad:.6,wheelbase:1.46,series:["Scrambler","Desert","Sled","Flat Track"]},{id:"hyper",name:"Hyperbike",count:8,ps:[220,360],kg:[175,230],top:[320,420],cc:[1e3,1500],price:[13e4,48e4],lean:60,grip:1.3,brake:10.8,offroad:.02,wheelbase:1.45,series:["Hyper","Tempest","Leviathan","Zenith"]},{id:"supermoto",name:"Supermoto",count:10,ps:[28,78],kg:[105,150],top:[120,195],cc:[125,700],price:[2600,27e3],lean:55,grip:1.1,brake:9.4,offroad:.5,wheelbase:1.45,series:["SM","Motard","Slide","Drift"]},{id:"electric",name:"Elektro-Motorrad",count:10,ps:[15,240],kg:[100,250],top:[95,300],cc:[0,0],price:[2400,15e4],lean:54,grip:1.15,brake:9.6,offroad:.1,wheelbase:1.45,series:["Volt","Spark","Ion","Surge"]}],od=["Velox","Nordvik","Strada","Ironhoof","Raptora","Tenzo","Aurion","Falcor","Brannigan","Kestrel","Montero","Sakura"],Qe=[["Rennrot",13111342],["Lava Orange",16734738],["Racing Gr\xFCn",2062906],["Limette",8049920],["Kobaltblau",1328840],["Himmelblau",3054566],["Perlwei\xDF",15921902],["Mattschwarz",1315860],["Gunmetal",4935768],["Silber",12106946],["Sonnengelb",16106240],["Bordeaux",7147295],["Violett",5974694],["Petrol",945012],["Sand",13083755],["Olivgr\xFCn",5595194],["Kupfer",11821359],["T\xFCrkis",1095590],["Pink",14824314],["Mitternacht",1120826]];function z_(i){return Math.round(i/50)*50}function B_(){let i=we(20261204),t=[],e=0;return ql.forEach((n,s)=>{for(let r=0;r<n.count;r++){let a=n.count===1?1:r/(n.count-1),o=()=>.94+i()*.12,c=Math.round(je(n.ps[0],n.ps[1],Math.pow(a,1.1))*(r===0?1:o())),l=Math.round(je(n.kg[0],n.kg[1],a*.7+i()*.3)),h=Math.round(Math.min(n.top[1]*1.03,je(n.top[0],n.top[1],Math.pow(a,.9))*(r===0?1:o()))),d=Math.round(je(n.cc[0],n.cc[1],a)/5)*5,f=z_(je(n.price[0],n.price[1],Math.pow(a,1.55))*(r===0?1:o()));e===0&&(f=0);let p=od[(s*5+r*7)%od.length],g=n.series[r%n.series.length],x=n.id==="electric",m=x?`${p} ${g} ${Math.round(c*.7355)}`:`${p} ${g} ${d}`,u=Qe[Math.floor(i()*Qe.length)],v=Qe[Math.floor(i()*Qe.length)];v[1]===u[1]&&(v=Qe[(Qe.indexOf(u)+7)%Qe.length]);let _=x?0:n.id==="scooter"||n.id==="supermoto"||n.id==="motocross"?1:n.id==="cruiser"||n.id==="chopper"||n.id==="cafe"||n.id==="scrambler"||d<500?2:n.id==="touring"&&i()<.5?6:4,M=n.id==="cruiser"||n.id==="chopper"?5800+i()*800:n.id==="scooter"?8e3+i()*1500:n.id==="supersport"||n.id==="hyper"?13500+i()*1500:9500+i()*2500;t.push({id:e,classId:n.id,className:n.name,brand:p,name:m,cc:d,ps:c,kg:l,top:h,price:f,color:u[1],colorName:u[0],accent:v[1],lean:n.lean+(i()-.5)*4+a*2,grip:n.grip+a*.05,brake:n.brake+a*.4,offroad:n.offroad,wheelbase:n.wheelbase+(i()-.5)*.06,cylinders:_,redline:Math.round(M/100)*100,type:"moto",electric:x,sound:x?"electric":"engine",gears:n.id==="scooter"||x?1:n.id==="motocross"?5:6,wire:["motocross","supermoto","enduro","scrambler","cafe","chopper"].includes(n.id)?i()<.85:i()<.08,variant:Math.floor(i()*3)}),e++}}),t}var Yl=B_();var Zl=[{id:"moto",name:"Motorr\xE4der",icon:"\u{1F3CD}\uFE0F"},{id:"car",name:"Autos",icon:"\u{1F697}"},{id:"escooter",name:"E-Scooter",icon:"\u{1F6F4}"},{id:"bicycle",name:"Fahrr\xE4der",icon:"\u{1F6B2}"}],cd=[{type:"escooter",id:"kick",name:"E-Scooter",count:8,ps:[.45,2.2],kg:[12,30],top:[20,45],price:[100,2400],lean:38,grip:.9,brake:6,offroad:.15,wheelbase:.9,brands:["Flitz","Zoomo","Voltra","Kurvo"],series:["City","Go","Air","Max"]},{type:"escooter",id:"kickpro",name:"Power-E-Scooter",count:7,ps:[3,9],kg:[32,62],top:[55,100],price:[3e3,16e3],lean:42,grip:.95,brake:7.5,offroad:.45,wheelbase:1.05,brands:["Voltra","Thundr","Kurvo"],series:["Dual","Beast","Rocket"]},{type:"bicycle",id:"city",name:"Fahrrad",count:5,ps:[.32,.4],kg:[13,18],top:[30,37],price:[50,600],lean:40,grip:.9,brake:5.5,offroad:.3,wheelbase:1.08,brands:["Pedalo","Rheinrad"],series:["Comfort","Tour","Urban"],style:"city"},{type:"bicycle",id:"mtb",name:"Mountainbike",count:8,ps:[.36,.46],kg:[10,15],top:[36,46],price:[300,4500],lean:46,grip:.95,brake:7,offroad:.95,wheelbase:1.16,brands:["Trailwerk","Gipfelst\xFCrmer","Kestrel"],series:["Trail","Enduro","Downhill","XC"],style:"mtb"},{type:"bicycle",id:"road",name:"Rennrad",count:5,ps:[.42,.52],kg:[6.8,9],top:[50,62],price:[800,9e3],lean:48,grip:1,brake:6.5,offroad:.05,wheelbase:1,brands:["Velox","Aerofix"],series:["Aero","Climb","Sprint"],style:"road"},{type:"bicycle",id:"ebike",name:"E-Mountainbike",count:6,ps:[.8,1.5],kg:[20,25],top:[45,58],price:[2200,13e3],lean:45,grip:.95,brake:7.5,offroad:.95,wheelbase:1.2,brands:["Trailwerk","Voltra"],series:["E-Trail","Boost","Power"],style:"mtb",electric:!0},{type:"bicycle",id:"bmx",name:"BMX",count:4,ps:[.3,.36],kg:[9,11],top:[30,35],price:[150,1300],lean:44,grip:.95,brake:6,offroad:.5,wheelbase:.95,brands:["Kurvo","Flitz"],series:["Street","Park","Dirt"],style:"bmx"},{type:"car",id:"compact",name:"Kleinwagen",count:5,ps:[60,135],kg:[950,1200],top:[155,210],price:[2e3,16e3],grip:.95,brake:8.5,offroad:.2,wheelbase:2.45,series:["Mini","Polo","City","Spark"],cyl:[3,4]},{type:"car",id:"sedan",name:"Limousine",count:5,ps:[120,420],kg:[1400,1900],top:[200,280],price:[8e3,65e3],grip:1,brake:9.2,offroad:.15,wheelbase:2.85,series:["Avant","Executive","Sedan","Prestige"],cyl:[4,8]},{type:"car",id:"suv",name:"SUV",count:5,ps:[150,620],kg:[1800,2500],top:[190,290],price:[12e3,95e3],grip:.95,brake:9,offroad:.7,wheelbase:2.9,series:["Terra","Summit","Ranger","Atlas"],cyl:[4,8]},{type:"car",id:"pickup",name:"Pickup",count:5,ps:[200,460],kg:[2e3,2700],top:[170,220],price:[1e4,58e3],grip:.9,brake:8.5,offroad:.8,wheelbase:3.2,series:["Hauler","Workhorse","Raptor","Canyon"],cyl:[6,8]},{type:"car",id:"muscle",name:"Muscle Car",count:5,ps:[300,820],kg:[1600,1950],top:[230,320],price:[2e4,115e3],grip:1,brake:9.2,offroad:.05,wheelbase:2.8,series:["Charger","Stallion","Thunder","Hellcat"],cyl:[8,8]},{type:"car",id:"sports",name:"Sportwagen",count:5,ps:[250,640],kg:[1300,1600],top:[250,325],price:[3e4,17e4],grip:1.18,brake:10.5,offroad:.03,wheelbase:2.5,series:["GT","Spyder","Coup\xE9","RS"],cyl:[6,8]},{type:"car",id:"super",name:"Supersportwagen",count:5,ps:[620,1600],kg:[1250,1700],top:[320,440],price:[16e4,95e4],grip:1.35,brake:11.5,offroad:.02,wheelbase:2.7,series:["Veloce","Hyperion","Apex","Chiron"],cyl:[8,16]},{type:"car",id:"rally",name:"Rallye",count:5,ps:[250,390],kg:[1200,1350],top:[200,240],price:[25e3,125e3],grip:1.05,brake:9.5,offroad:.92,wheelbase:2.5,series:["WRC","Gravel","Stage","Dakar"],cyl:[4,4]},{type:"car",id:"classic",name:"Oldtimer",count:5,ps:[40,300],kg:[700,1400],top:[120,250],price:[5e3,85e3],grip:.85,brake:7.5,offroad:.15,wheelbase:2.4,series:["K\xE4fer","Classic","Heritage","Vintage"],cyl:[4,12]},{type:"car",id:"ev",name:"Elektroauto",count:5,ps:[130,1100],kg:[1500,2300],top:[160,320],price:[1e4,26e4],grip:1.05,brake:9.5,offroad:.1,wheelbase:2.9,series:["e-Go","Volt","Plaid","Ion"],cyl:[0,0],electric:!0},{type:"car",id:"formula",name:"Formelwagen",count:5,ps:[600,1e3],kg:[740,800],top:[330,370],price:[3e5,12e5],grip:1.7,brake:13,offroad:0,wheelbase:3.4,series:["F1","Formula","Open Wheel"],cyl:[6,6]}],H_=["Aurion","Montero","Velox","Kestrel","Nordvik","Strada","Brannigan","Sakura","Falcor","Tenzo"];function V_(i){return Math.round(i/50)*50}function G_(i){let t=we(7771),e=[],n=i;for(let s of cd)for(let r=0;r<s.count;r++){let a=s.count===1?1:r/(s.count-1),o=()=>.95+t()*.1,c=Math.round(je(s.ps[0],s.ps[1],a)*o()*100)/100,l=Math.round(je(s.kg[0],s.kg[1],a*.6+t()*.4)),h=Math.round(je(s.top[0],s.top[1],a)*(r===0?1:o())),d=V_(je(s.price[0],s.price[1],Math.pow(a,1.5))*(r===0?1:o())),f=s.brands||H_,p=f[(r*3+s.id.length)%f.length],g=s.series[r%s.series.length],x=s.type==="car"?[""," S"," GT"," R"," X"][r]:" "+(100+r*100+Math.round(a*50)),m=Qe[Math.floor(t()*Qe.length)],u=Qe[Math.floor(t()*Qe.length)];u[1]===m[1]&&(u=Qe[(Qe.indexOf(m)+7)%Qe.length]);let v=!!s.electric||s.type==="escooter",_=s.cyl?s.cyl[0]===s.cyl[1]?s.cyl[0]:[s.cyl[0],s.cyl[1]][a>.5?1:0]:0,M=s.type==="car";e.push({id:n,type:s.type,classId:s.id,className:s.name,brand:p,name:`${p} ${g}${x}`,cc:0,ps:c,kg:l,top:h,price:n===i?100:d,color:m[1],colorName:m[0],accent:u[1],lean:(s.lean||0)+a*2,grip:s.grip+a*.06,brake:s.brake+a*.5,offroad:s.offroad,wheelbase:s.wheelbase+(t()-.5)*.08,cylinders:_,electric:v,sound:s.type==="bicycle"&&!s.electric?"pedal":v?"electric":"engine",redline:M?s.id==="formula"?15e3:s.id==="super"||s.id==="sports"?8e3:s.id==="muscle"||s.id==="pickup"?6200:6800:9e3,gears:v||!M?1:s.id==="formula"?8:s.id==="classic"?4:6,style:s.style||null,variant:Math.floor(t()*3)}),n++}return e}var Me=[...Yl,...G_(Yl.length)],ld=[...ql.map(i=>({id:i.id,name:i.name,type:"moto"})),...cd.map(i=>({id:i.id,name:i.name,type:i.type}))],$l=9.81;function io(i){let t=i.type==="car"?75:i.type==="moto"?80:75,e=i.kg+t,n=i.ps*735.5*.9,s=i.top/3.6,r=i.type==="bicycle"?.006:i.type==="car"?.012:.015,a=Math.max(.05,(n-r*e*$l*s)/(.5*1.2*s**3)),o=i.type==="car"?.62:.78;return{m:e,P:n,vmax:s,crr:r,cda:a,tractionShare:o}}function Jl(i){let t=io(i);if(t.vmax<27.8)return null;let e=0,n=0,s=.02;for(;e<27.78&&n<60;){let r=Math.min(t.P/Math.max(e,2.5),i.grip*$l*t.m*t.tractionShare)-.6*t.cda*e*e-t.crr*t.m*$l;e+=r/t.m*s,n+=s}return n+(i.type==="car"&&i.gears>1?.4:.15)}function hd(i){let t=Jl(i),e=t===null?Math.min(30,i.ps/(i.kg+75)*4e3):Math.max(5,Math.min(100,(15-t)/12.8*100)),n=Math.min(100,i.top/440*100),s=i.type==="car"?Math.min(100,(i.grip-.8)/.95*85+(1-(i.kg-700)/2e3)*15):Math.min(100,(i.lean-28)/34*70+(1-Math.min(1,(i.kg-10)/400))*30),r=Math.min(100,Math.max(5,(i.brake-5)/8*100));return{accel:e,speed:n,handling:s,brakes:r,offroad:i.offroad*100}}function Kl(i){return i.type==="bicycle"&&!i.electric?[Math.round(i.ps*735.5)+" W","Beinkraft"]:i.ps<10?[Math.round(i.ps*735.5)+" W","Motor"]:[Math.round(i.ps),"PS"]}function jl(i){return i.type==="bicycle"?i.electric?"E-Motor":"Muskelkraft":i.electric?"Elektro":i.cc?i.cc+" ccm":i.cylinders+" Zylinder"}var so=i=>Zl.find(t=>t.id===i.type)?.icon||"";var Zi=[{id:"alpenring",name:"Alpenring",theme:"alpine",R:270,a2:70,a3:40,jit:60,seed:42,n:20,desc:"Gr\xFCne T\xE4ler und Berge"},{id:"stadtkurs",name:"Stadtkurs",theme:"city",R:215,a2:60,a3:35,jit:50,seed:7,n:16,desc:"Zwischen Hochh\xE4usern"},{id:"wueste",name:"W\xFCsten-Rallye",theme:"desert",R:320,a2:90,a3:50,jit:70,seed:99,n:20,desc:"Sand, Kakteen, rote Felsen"},{id:"wald",name:"Waldweg",theme:"forest",R:190,a2:45,a3:35,jit:45,seed:5,n:18,desc:"Kurvig durch dichten Wald"},{id:"schnee",name:"Schneepass",theme:"snow",R:240,a2:60,a3:40,jit:55,seed:12,n:20,desc:"Rutschig! Wenig Grip"},{id:"kart",name:"Kartbahn",theme:"park",R:115,a2:30,a3:20,jit:22,seed:3,n:14,desc:"Kurz und eng"}],ud=i=>Zi.find(t=>t.id===i)||Zi[0],dd={alpine:{ground:"grass",tint:[.8,.85,.75],rock:[.75,.7,.62],peak:[1.6,1.6,1.65],mtn:1,trees:1,pine:.55,village:!0,grip:1},park:{ground:"grass",tint:[.85,.9,.75],rock:[.75,.7,.62],peak:[1.6,1.6,1.65],mtn:.6,trees:.7,pine:.3,village:!1,grip:1,sidewalk:!0},forest:{ground:"grass",tint:[.6,.72,.55],rock:[.62,.6,.52],peak:[1.4,1.4,1.45],mtn:1.1,trees:2.3,pine:.8,village:!1,grip:1,fogMul:1.8,fogDay:11452356},desert:{ground:"sand",tint:[1,1,1],rock:[1,.62,.42],peak:[1.05,.72,.5],mtn:.75,trees:.45,flora:"desert",village:!1,grip:.95,fogDay:15127475},snow:{ground:"snow",tint:[1,1,1],rock:[.72,.72,.78],peak:[1.1,1.1,1.15],mtn:1.3,trees:1.2,pine:.92,snowy:!0,village:!1,grip:.78,fogDay:14542575},city:{ground:"grass",tint:[.68,.78,.62],rock:[.7,.7,.68],peak:[1.4,1.4,1.45],mtn:.5,trees:.3,pine:.1,city:!0,village:!1,grip:1,sidewalk:!0}};var sn=(i,t=0)=>typeof i=="number"&&Number.isFinite(i)?i:t,Dr=(i,t=16)=>typeof i=="string"?i.replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u2028-\u202e\u2060-\u206f\ufeff]/g,"").slice(0,t):"",fd=new Set(Zi.map(i=>i.id)),ro=class{constructor(){this.room=null,this.server=null,this.serverName=null,this.joinedAt=0,this.status="connecting",this.listeners=new Set,this.lastRaceId=null,this.me={n:"",v:0,st:"lobby"},this.cfg=null,this._cache=new WeakMap,this._init()}async _init(){try{for(let e=0;e<30&&!window.claude?.use;e++)await new Promise(n=>setTimeout(n,100));if(!window.claude?.use)throw new Error("kein claude");let t=await window.claude.use("room");if(!t)throw new Error("kein room");this.room=t,t.onConnection(e=>{this.connected=e,this.status!=="offline"&&(this.status="online"),this._emit()},()=>{this.status="offline",this._emit()}),t.onPeers(()=>this._emit(),()=>{this.status="offline",this._emit()}),this.status="online",this._pushLobby()}catch{this.status="offline"}this._emit()}onChange(t){return this.listeners.add(t),()=>this.listeners.delete(t)}_emit(){for(let t of this.listeners)try{t()}catch(e){console.error(e)}}setMe(t){Object.assign(this.me,t),this._pushLobby(),this._pushServer(t)}_pushLobby(){this.room&&this.room.presence({n:this.me.n,v:this.me.v,st:this.me.st,srv:this.serverName?this.serverName==="public"?"public":"private":null}).catch(()=>{})}_pushServer(t){this.server&&this.server.presence(t).catch(()=>{})}lobbyPeers(){return this.room?this.room.peers().filter(t=>t.kind==="viewer").map(t=>({peer:t.peer,me:t.sameTab,name:Dr(t.presence.n)||"Fahrer",v:sn(t.presence.v),st:Dr(t.presence.st,8),srv:Dr(t.presence.srv,8)})):[]}async join(t){if(!this.room)throw new Error("Online ist hier nicht verf\xFCgbar.");await this.leave();let e=t==="public"?"srv-public":"priv-"+t.toLowerCase(),n=await this.room.join(e);this.server=n,this.serverName=t==="public"?"public":t.toUpperCase(),this.joinedAt=Date.now(),this.cfg=null,n.onPeers(()=>this._onServerPeers(),()=>{this.server===n&&(this.server=null,this.serverName=null,this._emit())}),await n.presence({...this.me,j:this.joinedAt,cfg:null}),this._firstPeers=!0,this._pushLobby(),this._emit()}async leave(){if(!this.server)return;let t=this.server;this.server=null,this.serverName=null,this.cfg=null,this.lastRaceId=null,this._lastCfg=null;try{await t.leave()}catch{}this._pushLobby(),this._emit()}serverPeers(){return this.server?this.server.peers().filter(t=>t.kind==="viewer").map(t=>{let e=t.presence||{},n=this._cache.get(e);if(n&&n.peer===t.peer)return n;let s=Math.floor(sn(e.v)),r={peer:t.peer,me:t.sameTab,guest:t.guest,name:Dr(e.n)||"Fahrer",v:Me[s]?s:0,j:sn(e.j,1/0),st:Dr(e.st,8),trk:fd.has(e.trk)?e.trk:null,x:sn(e.x),z:sn(e.z),h:sn(e.h),l:sn(e.l),p:sn(e.p),s:sn(e.s),st2:sn(e.st2),prog:sn(e.prog,-1e9),fin:e.fin===null||e.fin===void 0?null:sn(e.fin,null),raceId:typeof e.raceId=="string"?e.raceId.slice(0,20):null,cfg:e.cfg&&typeof e.cfg=="object"?e.cfg:null};return this._cache.set(e,r),r}):[]}host(){let t=this.serverPeers();return t.length?t.slice().sort((e,n)=>e.j-n.j||(e.peer<n.peer?-1:1))[0]:null}isHost(){let t=this.host();return!!t&&t.me}serverCfg(){let t=this.host();t?.cfg&&(this._lastCfg=t.cfg);let e=t?.cfg||this._lastCfg||{};return{track:fd.has(e.track)?e.track:"kart",time:["day","sunset","night"].includes(e.time)?e.time:"day",laps:Math.max(1,Math.min(10,Math.floor(sn(e.laps,3)))),raceId:typeof e.raceId=="string"?e.raceId.slice(0,20):null,startAt:sn(e.startAt)}}setCfg(t){if(!this.isHost())return;let n={...this.serverCfg(),...t};this.me.cfg=n,this._pushServer({cfg:n}),this._emit()}startRace(){this.isHost()&&(this.setCfg({raceId:Date.now().toString(36)+Math.floor(Math.random()*1e4).toString(36),startAt:Date.now()}),this._ignoreUntil=0,this._onServerPeers())}_onServerPeers(){let t=this.serverCfg();if(this._firstPeers&&(this._firstPeers=!1,this.lastRaceId=t.raceId,this._ignoreUntil=Date.now()+1500),Date.now()<(this._ignoreUntil||0)&&(this.lastRaceId=t.raceId),t.raceId&&t.raceId!==this.lastRaceId){this.lastRaceId=t.raceId;let e=this.serverPeers().sort((s,r)=>s.j-r.j||(s.peer<r.peer?-1:1)),n=Math.max(0,e.findIndex(s=>s.me));this.onRaceStart?.({...t,slot:n,total:e.length})}this._emit()}sendRide(t){if(!this.server)return;let e=performance.now();e-(this._lastSend||0)<66||(this._lastSend=e,this.server.presence(t).catch(()=>{}))}remotes(){return this.serverPeers().filter(t=>!t.me)}};function pd(){let i="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",t="";for(let e=0;e<5;e++)t+=i[Math.floor(Math.random()*i.length)];return t}var Gs=class extends Tn{constructor(){super();let t=new ue;t.deleteAttribute("uv");let e=new $t({side:Ge}),n=new $t,s=new Ri(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new ct(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new ct(t,n);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);let o=new ct(t,n);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);let c=new ct(t,n);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);let l=new ct(t,n);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);let h=new ct(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let d=new ct(t,n);d.position.set(-2.193,-.369,-5.547),d.rotation.set(0,.516,0),d.scale.set(3.875,3.487,2.986),this.add(d);let f=new ct(t,Vs(50));f.position.set(-16.116,14.37,8.208),f.scale.set(.1,2.428,2.739),this.add(f);let p=new ct(t,Vs(50));p.position.set(-16.109,18.021,-8.207),p.scale.set(.1,2.425,2.751),this.add(p);let g=new ct(t,Vs(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let x=new ct(t,Vs(43));x.position.set(-.462,8.89,14.52),x.scale.set(4.38,5.441,.088),this.add(x);let m=new ct(t,Vs(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let u=new ct(t,Vs(100));u.position.set(0,20,0),u.scale.set(1,.1,1),this.add(u)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Vs(i){let t=new Ei;return t.color.setScalar(i),t}var E=(i,t,e)=>new U(i,t,e),Ql=E(0,1,0),md=Math.PI/180,Ne={};function Ki(){if(Ne.chrome)return Ne;let i=t=>{let e=new Be(t);return e.userData.shared=!0,e};return Ne.chrome=i({color:15263980,metalness:1,roughness:.08}),Ne.alu=i({color:11119794,metalness:.9,roughness:.32}),Ne.darkMetal=i({color:2500652,metalness:.75,roughness:.42}),Ne.engine=i({color:3816512,metalness:.7,roughness:.5}),Ne.black=i({color:986896,metalness:.2,roughness:.55,clearcoat:.4}),Ne.rubber=i({color:1184274,metalness:0,roughness:.92}),Ne.leather=i({color:1776153,metalness:0,roughness:.62,sheen:.4,sheenColor:3355443}),Ne.brownLeather=i({color:4860438,metalness:0,roughness:.6,sheen:.4,sheenColor:6702131}),Ne.disc=i({color:9277590,metalness:1,roughness:.25}),Ne.glass=i({color:10466248,metalness:0,roughness:.02,transparent:!0,opacity:.35,clearcoat:1}),Ne.tinted=i({color:1712688,metalness:.2,roughness:.05,transparent:!0,opacity:.6,clearcoat:1}),Ne.lightLens=i({color:16777215,emissive:16774358,emissiveIntensity:2.2,roughness:.05}),Ne.tailLens=i({color:5570560,emissive:16715792,emissiveIntensity:1.6,roughness:.1}),Ne.suit=i({color:1842207,metalness:0,roughness:.65,sheen:.5,sheenColor:4473924}),Ne.visor=i({color:328965,metalness:.9,roughness:.05,clearcoat:1}),Ne.white=i({color:16053492,roughness:.4,clearcoat:.5}),Ne.spring=i({color:16757504,metalness:.5,roughness:.35}),Ne}function an(i,t=!1){return new Be({color:i,metalness:t?.1:.45,roughness:t?.55:.28,clearcoat:t?.1:1,clearcoatRoughness:.05})}function ae(i,t,e,n,s){return e&&t.position.copy(e),n&&t.rotation.set(n[0],n[1],n[2]),s&&t.scale.set(s[0],s[1],s[2]),t.castShadow=!0,t.receiveShadow=!0,i.add(t),t}function xt(i,t,e,n,s,r=10,a){let o=e.clone().sub(t),c=o.length(),l=new ct(new pe(a??n,n,c,r),s);return l.position.copy(t).add(e).multiplyScalar(.5),l.quaternion.setFromUnitVectors(Ql,o.normalize()),ae(i,l)}function In(i,t,e,n,s){let r=e.clone().sub(t),a=Math.max(.01,r.length()),o=new ct(new Xe(n,Math.max(.01,a),6,12),s);return o.position.copy(t).add(e).multiplyScalar(.5),o.quaternion.setFromUnitVectors(Ql,r.normalize()),ae(i,o)}function bt(i,t,e,n,s,r,a){return ae(i,new ct(new ue(t,e,n),s),r,a)}function ee(i,t,e,n,s,r,a,o=28){let c=new ct(new ks(1,o,Math.round(o*.65)),s);return ae(i,c,r,a,[t,e,n])}function rn(i,t,e,n,s=.045,r={}){let a;if(r.sharp)a=new Fs(t.map(([l,h])=>new ht(l,h)));else{let l=new Gi(t.map(([h,d])=>new U(h,d,0)),!0,"catmullrom",.5);a=new Fs(l.getPoints(72).map(h=>new ht(h.x,h.y)))}for(let[l,h,d]of r.holes||[]){let f=new Wi;f.absarc(l,h,d,0,Math.PI*2,!0),a.holes.push(f)}let o=Math.max(.01,e-s*2),c=new Za(a,{depth:o,bevelEnabled:s>0,bevelThickness:s,bevelSize:s*.6,bevelSegments:r.bevelSegments??6,curveSegments:24});return c.translate(0,0,-o/2),c.rotateY(-Math.PI/2),c.computeVertexNormals(),ae(i,new ct(c,n))}function Ji(i,t,e,n,s,r){let a=new Ot,o=new ct(new dn(i-t,t,18,56),n.rubber);o.rotation.y=Math.PI/2,o.scale.set(1,1,1),ae(a,o);let c=i-t*1.85,l=new ct(new dn(c,.012,8,48),e?n.alu:s.rim);l.rotation.y=Math.PI/2,ae(a,l);let h=l.clone();h.scale.set(1,1,1),h.position.x=t*.5,ae(a,h);let d=l.clone();d.position.x=-t*.5,ae(a,d);let f=new ct(new pe(.045,.045,t*2.4,16),n.alu);if(f.rotation.z=Math.PI/2,ae(a,f),e)for(let m=0;m<32;m++){let u=m/32*Math.PI*2,v=m%2?1:-1,_=u+.25;xt(a,E(v*t*.9,Math.sin(u)*.04,Math.cos(u)*.04),E(v*.004,Math.sin(_)*c,Math.cos(_)*c),.0035,n.chrome,4)}else for(let m=0;m<5;m++){let u=m/5*Math.PI*2;for(let v of[-.12,.12])xt(a,E(0,Math.sin(u)*.05,Math.cos(u)*.05),E(0,Math.sin(u+v)*c,Math.cos(u+v)*c),.011,s.rim,6,.016)}let p=Math.min(i*.62,.16),g=r?[-1,1]:[1];for(let x of g){let m=new ct(new pe(p,p,.006,32,1,!1),n.disc);m.rotation.z=Math.PI/2,m.position.x=x*(t+.02),ae(a,m)}return a}function W_(i){let t=i.variant,e={Rf:.31,Rr:.32,twf:.06,twr:.085,rake:24,forkLen:.78,seatY:.82,seatLen:.42,bars:"flat",fairing:"none",exhaust:t===1?"under":"side",torso:25,tank:"normal",light:"round",tail:"sport",pegs:"mid",frame:"trellis"};switch(i.classId){case"scooter":return{...e,Rf:.27,Rr:.27,twf:.055,twr:.065,rake:27,forkLen:.6,seatY:.78,seatLen:.55,bars:"scooter",fairing:"scooter",exhaust:"scooter",torso:2,tank:"none",light:"shield",tail:"scooter",pegs:"floor",frame:"none"};case"naked":return{...e,light:t===2?"twin":"round",torso:22,frame:t===0?"trellis":"spar"};case"sport":return{...e,bars:"clip",fairing:"full",torso:40,light:"fairing",pegs:"high",frame:"spar"};case"supersport":return{...e,twr:.095,seatY:.84,bars:"clip",fairing:"full",torso:50,light:"fairing",pegs:"high",frame:"spar",exhaust:t===2?"under":"side"};case"hyper":return{...e,twr:.1,seatY:.83,bars:"clip",fairing:"hyper",torso:54,light:"fairing",pegs:"high",frame:"spar",exhaust:"side"};case"cruiser":return{...e,Rf:.33,Rr:.32,twf:.065,twr:.09,rake:31,forkLen:.86,seatY:.68,seatLen:.4,bars:"high",fairing:t===2?"batwing":"none",exhaust:"shotgun",torso:-2,tank:"tear",tail:"fender",pegs:"forward",frame:"cradle"};case"chopper":return{...e,Rf:.36,Rr:.31,twf:.045,twr:.105,rake:40,forkLen:1.15,seatY:.62,seatLen:.32,bars:"ape",exhaust:"shotgun",torso:-8,tank:"peanut",tail:"fender",pegs:"forward",frame:"cradle"};case"enduro":return{...e,Rf:.37,Rr:.34,twf:.055,twr:.075,rake:27,forkLen:.95,seatY:.9,seatLen:.5,bars:"mx",fairing:t===0?"nose":"adv",exhaust:"high",torso:10,tank:"adv",light:"adv",tail:"mx",frame:"cradle"};case"motocross":return{...e,Rf:.37,Rr:.34,twf:.05,twr:.07,rake:26,forkLen:1,seatY:.96,seatLen:.62,bars:"mx",fairing:"mx",exhaust:"mx",torso:16,tank:"mx",light:"none",tail:"mx",frame:"cradle"};case"touring":return{...e,Rf:.32,Rr:.32,twf:.065,twr:.09,rake:27,forkLen:.8,seatY:.8,seatLen:.55,bars:"flat",fairing:"touring",exhaust:"twin",torso:6,light:"fairing",tail:"touring",frame:"spar"};case"cafe":return{...e,twf:.055,twr:.075,rake:25,seatY:.8,bars:"clip",fairing:t===0?"bikini":"none",exhaust:"twin",torso:36,tank:"long",tail:"cafe",frame:"cradle"};case"supermoto":return{...e,Rf:.31,Rr:.31,twf:.06,twr:.085,rake:26,forkLen:.95,seatY:.92,seatLen:.6,bars:"mx",fairing:"mx",exhaust:"mx",torso:14,tank:"mx",light:"adv",tail:"mx",frame:"cradle"};case"electric":return{...e,light:t===1?"round":"twin",torso:t===2?40:22,bars:t===2?"clip":"flat",fairing:t===2?"full":"none",exhaust:"none",frame:"spar"};case"scrambler":return{...e,Rf:.35,Rr:.33,twf:.06,twr:.078,rake:26,forkLen:.86,seatY:.83,seatLen:.5,bars:"wide",exhaust:"high",torso:8,tank:"normal",tail:"flat",frame:"cradle"}}return e}function gd(i,t={}){let e=Ki(),n=W_(i),s=i.wheelbase,r=i.colorName==="Mattschwarz"||i.colorName==="Olivgr\xFCn",a={main:an(i.color,r),accent:an(i.accent),rim:new Be({color:i.variant===1?i.accent:1710618,metalness:.6,roughness:.3,clearcoat:.6}),frame:i.variant===2?an(i.accent):n.frame==="trellis"?an(11866651):e.darkMetal};n.frame==="trellis"&&i.variant!==2&&(a.frame=an(i.color===13111342?2236962:11866651));let o=new Ot;o.name="bike";let c=new Ot;o.add(c);let l=n.Rf,h=n.Rr,d=n.rake*md,f=n.forkLen,p=E(0,l,s/2),g=E(0,h,-s/2),x=E(0,l+f*Math.cos(d),s/2-f*Math.sin(d)),m=E(0,Math.max(h+.12,.42),-s/2+s*.4),u=E(0,Math.max(.36,h+.08),(m.z+x.z)/2+.04),v=m.z+(n.tank==="none"?.35:.14),_=n.seatY,M=new Ot;M.position.copy(x),M.rotation.x=-d,c.add(M);let T=new Ot;M.add(T);let C=["motocross","enduro","supersport","hyper"].includes(i.classId)?new Be({color:13214247,metalness:1,roughness:.18}):e.chrome,R=n.twf+.05;for(let N of[-1,1])xt(T,E(N*R,-f,0),E(N*R,-f*.45,0),.026,e.darkMetal,12),xt(T,E(N*R,-f*.5,0),E(N*R,.08,0),.02,C,12);bt(T,R*2+.07,.035,.08,e.alu,E(0,.06,-.01)),bt(T,R*2+.07,.035,.08,e.alu,E(0,-.12,-.01));for(let N of[-1,1])bt(T,.03,.09,.05,i.classId==="hyper"||i.classId==="supersport"?new Be({color:13934615,metalness:.6,roughness:.3}):e.darkMetal,E(N*(n.twf+.025),-f+.12,-.1));let P=Ji(l,n.twf,i.wire,e,a,!0);P.position.set(0,-f,0),P.rotation.x=0;let b=new Ot;if(b.position.set(0,-f,0),b.rotation.x=d,T.add(b),P.position.set(0,0,0),b.add(P),n.fairing==="mx"||i.classId==="enduro")ee(T,.07,.02,.32,i.classId==="motocross"?a.main:e.white,E(0,0,.12),[d*.6,0,0]).position.set(0,-.12+.03,.14);else if(n.fairing!=="scooter"){let N=new ct(new dn(l+.03,n.twf+.012,6,24,Math.PI*.55),n.tail==="fender"||i.variant===0?a.main:e.black);N.rotation.set(0,Math.PI/2,0),N.scale.set(1,1,.9);let Z=new Ot;Z.position.set(0,-f,0),Z.rotation.x=d+.35,Z.add(N),N.rotation.set(0,Math.PI/2,Math.PI*.22),ae(Z,N),T.add(Z)}let y=.12,A=E(.32,0,0),F=n.bars==="ape"||n.bars==="high"?e.chrome:e.darkMetal;switch(n.bars){case"clip":for(let N of[-1,1])xt(T,E(N*R,0,0),E(N*.3,-.02,-.06),.013,F);A=E(.3,-.02,-.06);break;case"ape":for(let N of[-1,1])xt(T,E(N*.06,y,0),E(N*.2,y+.42,-.05),.014,F),xt(T,E(N*.2,y+.42,-.05),E(N*.36,y+.42,-.18),.014,F);A=E(.36,y+.42,-.18);break;case"high":xt(T,E(-.06,y,0),E(.06,y,0),.016,F);for(let N of[-1,1])xt(T,E(N*.06,y,0),E(N*.24,y+.14,-.1),.014,F),xt(T,E(N*.24,y+.14,-.1),E(N*.38,y+.12,-.22),.014,F);A=E(.38,y+.12,-.22);break;case"scooter":bt(T,.5,.08,.12,a.main,E(0,y+.05,-.02)),ee(T,.1,.05,.06,e.lightLens,E(0,y+.06,.06)),A=E(.3,y+.05,-.04);for(let N of[-1,1])xt(T,E(N*.24,y+.05,-.04),E(N*.33,y+.05,-.04),.017,e.rubber);break;case"mx":case"wide":xt(T,E(-.42,y+.08,-.05),E(.42,y+.08,-.05),.014,n.bars==="mx"?e.alu:e.darkMetal),bt(T,.16,.025,.03,e.alu,E(0,y+.1,-.05)),A=E(.4,y+.08,-.05);break;default:xt(T,E(-.36,y+.06,-.06),E(.36,y+.06,-.06),.014,F),xt(T,E(-.06,y,0),E(-.1,y+.06,-.06),.016,e.alu),xt(T,E(.06,y,0),E(.1,y+.06,-.06),.016,e.alu),A=E(.36,y+.06,-.06)}if(n.bars!=="scooter"){for(let N of[-1,1])xt(T,E(N*(A.x-.11),A.y,A.z),E(N*(A.x+.01),A.y,A.z),.018,e.rubber),xt(T,E(N*(A.x-.12),A.y+.01,A.z+.03),E(N*(A.x-.02),A.y+0,A.z+.07),.005,e.alu);if(!["motocross"].includes(i.classId)&&n.fairing!=="full"&&n.fairing!=="hyper"&&n.fairing!=="touring")for(let N of[-1,1]){let Z=E(N*(A.x-.12),A.y+.02,A.z+.02),rt=E(N*(A.x-.06),A.y+.26,A.z+.05);xt(T,Z,rt,.006,e.chrome),ee(T,.05,.035,.012,e.black,rt.clone().add(E(N*.02,.01,0)))}}if(n.light==="round"||n.light==="adv"){let N=n.light==="adv"?.08:.095,Z=new ct(new pe(N,N*.8,.12,24),i.classId==="cruiser"||i.classId==="chopper"?e.chrome:e.black);Z.rotation.x=Math.PI/2-d,ae(T,Z,E(0,-.06,.16));let rt=new ct(new nn(N*.92,24),e.lightLens);rt.rotation.x=-d,rt.position.set(0,-.06+Math.sin(d)*0,.16+.062),T.add(rt)}else if(n.light==="twin")for(let N of[-1,1]){ee(T,.05,.06,.05,e.black,E(N*.06,-.05,.14));let Z=new ct(new nn(.042,18),e.lightLens);Z.position.set(N*.06,-.05,.19),T.add(Z)}let O=new ce;O.position.set(0,-.06,.25),T.add(O);let k=a.frame;if(n.frame==="spar")for(let N of[-1,1]){let Z=E(N*.09,x.y-.04,x.z-.02),rt=E(N*.13,m.y+.08,m.z+.04);xt(c,Z,rt,.04,e.alu,6).scale.set(.6,1,1.6),xt(c,E(N*.12,m.y+.12,m.z+.02),E(N*.12,m.y-.1,m.z),.035,e.alu,8)}else if(n.frame==="trellis")for(let N of[-1,1]){let Z=[E(N*.08,x.y-.03,x.z-.02),E(N*.12,_-.12,v+.05),E(N*.12,m.y+.1,m.z)],rt=[E(N*.08,x.y-.17,x.z+.02),E(N*.13,u.y+.08,u.z+.12),E(N*.12,m.y-.08,m.z)];for(let mt=0;mt<2;mt++)xt(c,Z[mt],Z[mt+1],.013,k,6),xt(c,rt[mt],rt[mt+1],.013,k,6),xt(c,Z[mt],rt[mt+1],.01,k,6);xt(c,Z[0],rt[0],.012,k,6)}else if(n.frame==="cradle")for(let N of[-1,1])xt(c,E(N*.02,x.y-.02,x.z),E(N*.06,_-.1,m.z+.12),.022,k,8),xt(c,E(N*.03,x.y-.12,x.z+.02),E(N*.09,u.y-.18,u.z+.18),.02,k,8),xt(c,E(N*.09,u.y-.18,u.z+.18),E(N*.09,u.y-.2,m.z),.02,k,8),xt(c,E(N*.09,u.y-.2,m.z),E(N*.08,_-.1,m.z+.1),.02,k,8);xt(c,x.clone().add(E(0,.06*Math.cos(d),-.06*Math.sin(d))),x.clone().add(E(0,-.18*Math.cos(d),.18*Math.sin(d))),.035,n.frame==="spar"?e.alu:k,12);let K=v-n.seatLen-.12;if(n.frame!=="none")for(let N of[-1,1])xt(c,E(N*.08,m.y+.05,m.z+.02),E(N*.07,_-.06,K+.1),.012,e.darkMetal,6);if(i.electric){let N=bt(c,.3,.32,.5,e.engine,E(0,u.y+.02,u.z-.02));N.rotation.x=.1,bt(c,.32,.03,.46,a.accent,E(0,u.y+.12,u.z-.02));let Z=new ct(new pe(.11,.11,.22,24),e.alu);Z.rotation.z=Math.PI/2,ae(c,Z,E(0,u.y-.12,m.z+.08))}else if(i.classId!=="scooter"){let N=i.cylinders>=4?.34:i.cylinders===2?.26:.2;bt(c,N,.24,.36,e.engine,E(0,u.y-.04,u.z));for(let Z of[-1,1]){let rt=new ct(new pe(.1,.1,.04,24),e.alu);rt.rotation.z=Math.PI/2,ae(c,rt,E(Z*(N/2+.01),u.y-.06,u.z+(Z>0?.06:-.04)))}if((i.classId==="cruiser"||i.classId==="chopper")&&i.cylinders===2)for(let[Z,rt]of[[.5,.08],[-.5,-.08]]){let mt=new Ot;mt.position.set(0,u.y+.06,u.z+rt),mt.rotation.x=Z,c.add(mt);for(let J=0;J<7;J++){let st=new ct(new pe(.075,.075,.012,20),J===6?e.chrome:e.alu);ae(mt,st,E(0,.04+J*.03,0))}ee(mt,.07,.04,.07,e.chrome,E(0,.25,0))}else{let Z=i.cylinders>=4?4:i.cylinders,rt=i.classId==="cafe"||i.classId==="scrambler"?e.alu:e.engine,mt=new Ot;mt.position.set(0,u.y+.08,u.z+.08),mt.rotation.x=.35,c.add(mt);for(let J=0;J<4;J++)bt(mt,N-.02,.012,.2,rt,E(0,.02+J*.028,0));bt(mt,N-.04,.06,.18,e.darkMetal,E(0,.14,0));for(let J=0;J<Z;J++){let st=Z===1?0:-N/2+.04+J*(N-.08)/(Z-1);xt(c,E(st,u.y+.1,u.z+.2),E(st*.7,u.y-.12,u.z+.26),.016,i.classId==="cafe"?e.chrome:e.alu,8)}}["sport","supersport","hyper","naked","touring","enduro","motocross"].includes(i.classId)&&bt(c,N+.08,.26,.04,e.darkMetal,E(0,u.y+.18,u.z+.24),[-.25,0,0])}for(let N of[-1,1]){let Z=N*(n.twr+.04);xt(c,E(Z,m.y,m.z),E(Z,h,g.z),.024,i.classId==="hyper"||i.classId==="supersport"?e.alu:e.darkMetal,8).scale.set(.8,1,1.5)}if(["cruiser","cafe","scrambler","chopper"].includes(i.classId))for(let N of[-1,1])xt(c,E(N*(n.twr+.05),h+.02,g.z+.08),E(N*.1,_-.08,g.z+.2),.022,e.chrome,8);else xt(c,E(0,m.y+.02,m.z-.08),E(0,_-.1,m.z+.05),.032,e.spring,10);let V=Ji(h,n.twr,i.wire,e,a,!1);V.position.copy(g),c.add(V),bt(c,.012,.05,Math.abs(g.z-u.z),e.darkMetal,E(-(n.twr+.07),(h+u.y-.05)/2,(g.z+u.z)/2));let W=_+.1,L=(x.z+v)/2-.02,Y=(x.z-v)/2+.04;switch(n.tank){case"normal":ee(c,.17,.12,Y,a.main,E(0,W-.08,L));break;case"long":ee(c,.15,.11,Y*1.08,a.main,E(0,W-.07,L)),bt(c,.02,.012,Y*1.6,a.accent,E(0,W+.04,L));break;case"tear":ee(c,.16,.11,Y,a.main,E(0,W-.12,L+.02));break;case"peanut":ee(c,.11,.1,Y*.9,a.main,E(0,x.y-.12,x.z-Y*.9),[-.12,0,0]);break;case"adv":ee(c,.2,.13,Y,a.main,E(0,W-.06,L)),bt(c,.42,.14,.24,a.accent,E(0,W-.16,L+.06));break;case"mx":bt(c,.2,.14,Y*1.6,a.main,E(0,_-.04,L+.02),[-.18,0,0]);for(let N of[-1,1])bt(c,.02,.2,.36,a.accent,E(N*.13,_-.1,L+.06),[.3,0,0]);break}if(n.tank!=="none"&&n.tank!=="mx"&&n.tank!=="peanut"){let N=new ct(new pe(.03,.03,.012,16),e.alu);ae(c,N,E(0,W+.04,L+.04))}let at=i.classId==="cafe"||i.classId==="scrambler"||i.classId==="chopper"?e.brownLeather:e.leather,dt=v-n.seatLen/2;if(n.tank==="mx")bt(c,.2,.08,n.seatLen,at,E(0,_,dt+.05));else if(i.classId==="cruiser"||i.classId==="chopper")ee(c,.16,.05,n.seatLen/2,at,E(0,_,dt+.04)),ee(c,.12,.08,.06,at,E(0,_+.05,dt-n.seatLen/2+.08));else{let N=new ct(new Xe(.08,n.seatLen-.1,6,16),at);N.rotation.x=Math.PI/2-.08,ae(c,N,E(0,_-.02,dt),null,[1.55,1,.5]),N.rotation.set(Math.PI/2-.08,0,0)}["naked","scrambler","enduro","cafe","sport","supersport","hyper"].includes(i.classId)&&rn(c,[[v+.04,_-.05],[v-n.seatLen*.75,_-.02],[v-n.seatLen*.6,_-.15],[v+.02,_-.22]],.27,i.variant===1?a.accent:a.main,.03);let zt=i.variant===1?a.accent:a.main,Kt=N=>bt(c,.12,.03,.03,e.tailLens,N);switch(n.tail){case"sport":{let N=v-n.seatLen-.2;rn(c,[[v-.08,_-.04],[N+.12,_+.09],[N-.02,_+.13],[N+.02,_+.04],[v-.18,_-.17]],.22,zt,.03),Kt(E(0,_+.08,v-n.seatLen-.235)),bt(c,.17,.12,.005,e.white,E(0,h+.28,g.z-.05),[.5,0,0]),xt(c,E(0,_-.08,v-n.seatLen-.1),E(0,h+.33,g.z-.03),.01,e.black);break}case"fender":{let N=new ct(new dn(h+.03,n.twr+.02,8,24,Math.PI*.6),a.main);N.rotation.set(0,Math.PI/2,0);let Z=new Ot;Z.position.copy(g),Z.rotation.x=.4,Z.add(N),c.add(Z),N.castShadow=!0,Kt(E(0,h+h*.75,g.z-h*.75));break}case"cafe":{ee(c,.13,.08,.16,zt,E(0,_+.03,v-n.seatLen-.02)),Kt(E(0,_+0,v-n.seatLen-.17));break}case"flat":bt(c,.16,.03,.3,e.black,E(0,_-.06,v-n.seatLen-.1)),Kt(E(0,_-.08,v-n.seatLen-.26));break;case"mx":bt(c,.22,.03,.42,zt,E(0,_-.02,v-n.seatLen+0),[-.25,0,0]);for(let N of[-1,1])bt(c,.015,.16,.3,e.white,E(N*.12,_-.12,v-n.seatLen+.15));i.classId==="enduro"&&Kt(E(0,_+0,v-n.seatLen-.2));break;case"touring":bt(c,.2,.1,.4,zt,E(0,_-.02,v-n.seatLen-.05));for(let N of[-1,1]){let Z=bt(c,.2,.34,.5,a.main,E(N*.27,h+.27,g.z+.12));bt(c,.005,.04,.4,e.chrome,E(N*.375,h+.33,g.z+.12)),Z.geometry=new ue(.2,.34,.5)}bt(c,.42,.3,.38,a.main,E(0,_+.16,v-n.seatLen-.18)),bt(c,.36,.04,.03,e.tailLens,E(0,_+.14,v-n.seatLen-.38));break;case"scooter":break}switch(n.fairing){case"full":case"hyper":{let N=x.z,Z=x.y;rn(c,[[N+.42,Z-.15],[N+.3,Z-.01],[N+.1,Z+.07],[N-.1,Z+0],[N-.2,u.y+.2],[m.z+.12,u.y+.04],[m.z+.15,u.y-.2],[u.z+.05,u.y-.3],[u.z+.2,u.y-.14],[N+.22,Z-.3]],.4,a.main),rn(c,[[u.z+.18,u.y-.13],[u.z+.02,u.y-.29],[m.z+.16,u.y-.21],[m.z+.15,u.y-.12],[u.z+.05,u.y-.1]],.42,a.accent,.025);for(let mt of[-1,1]){let J=bt(c,.09,.035,.012,e.lightLens,E(mt*.085,Z-.12,N+.43),[.45,mt*-.45,0]);J.castShadow=!1}bt(c,.08,.06,.02,e.black,E(0,Z-.2,N+.425),[.4,0,0]);let rt=rn(c,[[N+.3,Z+0],[N+.12,Z+.17],[N-.04,Z+.17],[N+.06,Z+.06]],.28,e.tinted,.02);if(rt.castShadow=!1,n.fairing==="hyper")for(let mt of[-1,1])bt(c,.12,.012,.12,e.black,E(mt*.26,Z-.16,N+.2),[0,0,mt*-.25]);break}case"touring":{let N=x.z,Z=x.y;rn(c,[[N+.42,Z-.18],[N+.32,Z+.08],[N+.05,Z+.14],[N-.15,Z+0],[N-.25,u.y+.15],[m.z+.1,u.y-0],[m.z+.14,u.y-.14],[u.z+.16,u.y-.1],[N+.22,Z-.34]],.48,a.main);let rt=rn(c,[[N+.3,Z+.08],[N+.1,Z+.36],[N+0,Z+.35],[N+.1,Z+.1]],.4,e.glass,.02);rt.castShadow=!1;for(let mt of[-1,1])bt(c,.12,.04,.012,e.lightLens,E(mt*.12,Z-.1,N+.42),[.3,mt*-.3,0]);break}case"batwing":{let N=ee(T,.38,.2,.14,a.main,E(0,0,.08)),Z=ee(T,.3,.16,.04,e.glass,E(0,.2,.04),[-.2,0,0]);Z.castShadow=!1,N.castShadow=!0;let rt=new ct(new nn(.08,20),e.lightLens);rt.position.set(0,-.02,.22),T.add(rt);break}case"bikini":case"nose":{ee(T,.17,.15,.13,a.main,E(0,-.03,.12));let N=ee(T,.13,.12,.03,e.tinted,E(0,.1,.1),[-.4,0,0]);if(N.castShadow=!1,n.light!=="round"&&n.light!=="adv"){let Z=new ct(new nn(.07,20),e.lightLens);Z.position.set(0,-.04,.25),T.add(Z)}break}case"adv":{ee(c,.2,.16,.22,a.main,E(0,x.y-.06,x.z+.12),[.3,0,0]);let N=ee(c,.16,.2,.05,e.glass,E(0,x.y+.18,x.z+.06),[-.35,0,0]);N.castShadow=!1;for(let Z of[-1,1])bt(c,.07,.05,.01,e.lightLens,E(Z*.06,x.y-.1,x.z+.33),[.3,0,0]);for(let Z of[-1,1])xt(c,E(Z*.2,u.y+.15,u.z+.15),E(Z*.22,u.y-.1,u.z+.12),.012,e.black);break}case"mx":{bt(T,.24,.22,.02,e.white,E(0,-.08,.1),[-.1,0,0]);let N=X_(i.id%99+1,i.color);N.position.set(0,-.08,.112),N.rotation.x=-.1,T.add(N);break}case"scooter":{ee(c,.24,.42,.1,a.main,E(0,.58,s/2-.25),[-.35,0,0]),bt(c,.32,.06,.5,e.black,E(0,.3,.02)),ee(c,.26,.26,.5,a.main,E(0,.52,-s/2+.22)),bt(c,.26,.04,.12,e.tailLens,E(0,.62,-s/2-.25)),bt(c,.12,.16,.5,e.engine,E(-.1,h,-s/2+.18)),ee(T,.09,.05,.22,a.main,E(0,-f+l+.06,.05),[d,0,0]);break}}let j=i.classId==="cruiser"||i.classId==="chopper"||i.classId==="cafe"||i.classId==="touring"?e.chrome:i.variant===0?new Be({color:5922666,metalness:1,roughness:.2,iridescence:.6}):e.alu,lt=(N,Z,rt)=>{xt(c,N,Z,rt,j,18);let mt=new ct(new nn(rt*.7,16),e.black);mt.position.copy(Z),mt.lookAt(Z.clone().add(Z.clone().sub(N))),c.add(mt)},wt=n.twr+.1;switch(n.exhaust){case"side":xt(c,E(.08,u.y-.16,u.z+.2),E(.12,u.y-.18,m.z),.022,j,8),xt(c,E(.12,u.y-.18,m.z),E(wt,h+.1,m.z-.12),.024,j,8),lt(E(wt,h+.1,m.z-.12),E(wt+.01,h+.24,g.z+.18),.055);break;case"under":xt(c,E(0,u.y-.16,u.z+.2),E(0,u.y-.2,u.z),.024,j,8),bt(c,.26,.1,.24,j,E(0,u.y-.24,m.z+.12));break;case"twin":for(let N of[-1,1])xt(c,E(N*.08,u.y-.14,u.z+.22),E(N*.14,u.y-.2,m.z+.05),.022,j,8),lt(E(N*.14,u.y-.2,m.z+.05),E(N*wt,h+.08,g.z+.05),.05);break;case"shotgun":for(let N of[0,.09])xt(c,E(.12,u.y+.1+N,u.z+.05-N),E(.16,u.y-.12+N,u.z-.05),.024,j,10),lt(E(.16,u.y-.12+N,u.z-.05),E(wt+.04,h-.05+N*1.4,g.z-.12),.034);break;case"high":case"mx":xt(c,E(.05,u.y+.1,u.z+.22),E(.1,u.y-.12,u.z+.1),.022,j,8),xt(c,E(.1,u.y-.12,u.z+.1),E(.15,_-.2,m.z),.024,j,8),lt(E(.15,_-.2,m.z),E(.16,_-.06,g.z+.15),.048);break;case"scooter":lt(E(.14,h+.02,-s/2+.28),E(.16,h+.12,-s/2-.12),.05);break}let ft=null;if(t.rider!==!1){let N=new Be({color:i.accent===15921902?14540253:i.accent,roughness:.55,sheen:.6,sheenColor:8947848,clearcoat:.2}),Z=new Be({color:i.color,metalness:.3,roughness:.2,clearcoat:1,clearcoatRoughness:.03}),rt=new Ot;c.add(rt);let mt=E(0,_+.1,dt+(n.tank==="none"?.05:.04)+(n.torso>35?.06:0)),J=n.torso*md,st=.5,D=E(0,Math.cos(J),Math.sin(J)),Pt=mt.clone().add(D.clone().multiplyScalar(st)),ot=new ct(new Xe(.15,st-.12,6,16),N);ot.position.copy(mt).add(D.clone().multiplyScalar(st*.5)),ot.quaternion.setFromUnitVectors(Ql,D),ae(rt,ot,null,null,[1.15,1,.75]),ot.scale.set(1.15,1,.75),ee(rt,.17,.11,.14,e.suit,mt.clone().add(E(0,.02,0)));let Tt=Pt.clone().add(D.clone().multiplyScalar(.06)),gt=E(0,Math.cos(J*.45),Math.sin(J*.45)),Ht=Tt.clone().add(gt.clone().multiplyScalar(.13)).add(E(0,0,n.torso>30?.06:.02)),Mt=new Ot;Mt.position.copy(Ht),rt.add(Mt),ee(Mt,.135,.14,.155,Z,E(0,0,0)),ee(Mt,.11,.06,.08,e.visor,E(0,0,.09)).scale.set(.115,.06,.085),bt(Mt,.02,.02,.2,e.white,E(0,.13,-.02)),ft=Mt;let S=A.clone(),G=$=>{let St=$.clone();return St.applyAxisAngle(E(1,0,0),-d),St.add(x)};for(let $ of[-1,1]){let St=Pt.clone().add(E($*.19,-.04,0)),vt=G(E($*(S.x-.05),S.y,S.z)),Ct=St.clone().lerp(vt,.5).add(E($*.09,-.07,0));In(rt,St,Ct,.05,N),In(rt,Ct,vt,.045,e.suit),ee(rt,.045,.04,.06,e.black,vt),ee(rt,.07,.06,.07,N,St)}let Q,nt;for(let $ of[-1,1]){let St=mt.clone().add(E($*.11,-.02,0));n.pegs==="forward"?(Q=E($*.24,.3,u.z+.42),nt=E($*.24,_+.12,(St.z+Q.z)/2+.1)):n.pegs==="high"?(Q=E($*.17,.36,m.z+.08),nt=E($*.21,_+.04,St.z+.36)):n.pegs==="floor"?(Q=E($*.12,.36,.2),nt=E($*.17,_+.16,St.z+.38)):(Q=E($*.17,.33,m.z+.14),nt=E($*.2,_+.06,St.z+.36)),In(rt,St,nt,.075,($>0,e.suit)),In(rt,nt,Q.clone().add(E(0,.06,0)),.06,e.suit),bt(rt,.08,.1,.24,e.black,Q.clone().add(E(0,.04,.06))),n.pegs!=="floor"&&xt(c,E($*.08,Q.y-.02,Q.z),E($*.21,Q.y-.02,Q.z),.01,e.alu)}}return o.traverse(N=>{N.isMesh&&(N.castShadow=N.castShadow!==!1,N.receiveShadow=!0)}),{group:o,steer:T,frontWheel:P,rearWheel:V,headlightAnchor:O,riderHead:ft,dims:{W:s,Rf:l,Rr:h,seatY:_,H:x},dispose(){Ws(o)}}}function X_(i,t){let e=document.createElement("canvas");e.width=128,e.height=128;let n=e.getContext("2d");n.fillStyle="#fafafa",n.fillRect(0,0,128,128),n.fillStyle="#"+new Bt(t).getHexString(),n.font="bold 84px Arial",n.textAlign="center",n.textBaseline="middle",n.fillText(String(i),64,70);let s=new wi(e);return s.colorSpace=Ce,new ct(new On(.2,.18),new $t({map:s,roughness:.5}))}function Ws(i){i.traverse(t=>{if(t.isMesh){t.geometry?.dispose();let e=Array.isArray(t.material)?t.material:[t.material];for(let n of e)!n||n.userData.shared||(n.map?.dispose(),n.dispose())}})}var yd=new U(0,1,0),th=Math.PI/180;function Xs(i,t={}){switch(i.type){case"car":return i.classId==="formula"?Z_(i,t):$_(i,t);case"escooter":return q_(i,t);case"bicycle":return Y_(i,t);default:return gd(i,t)}}function xd(i,t,e){let n=e.clone().sub(t);i.position.copy(t).add(e).multiplyScalar(.5),i.quaternion.setFromUnitVectors(yd,n.normalize())}function ao(i,t,e,n,s){let r=t.clone().sub(i),a=r.length();a=Math.min(a,e+n-.001);let o=(e*e-n*n+a*a)/(2*a),c=Math.sqrt(Math.max(0,e*e-o*o)),l=r.normalize(),h=s.clone().sub(l.clone().multiplyScalar(s.dot(l))).normalize();return i.clone().add(l.multiplyScalar(o)).add(h.multiplyScalar(c))}function oo(i){let t=Ki();return{suitMain:new Be({color:i.accent===15921902?14540253:i.accent,roughness:.6,sheen:.5,sheenColor:8947848}),pants:t.suit,helmet:new Be({color:i.color,metalness:.2,roughness:.25,clearcoat:1}),skin:new $t({color:14263171,roughness:.7})}}function co(i,t,e,n,s=!1){let r=new Ot;return r.position.copy(t),i.add(r),ee(r,s?.125:.13,s?.11:.135,s?.14:.15,e.helmet,E(0,s?.03:0,0)),s?ee(r,.09,.1,.1,e.skin,E(0,-.04,.03)):ee(r,.11,.06,.08,n.visor,E(0,0,.09)).scale.set(.11,.06,.085),r}function q_(i,t){let e=Ki(),n={main:an(i.color),accent:an(i.accent),rim:new Be({color:1710618,metalness:.6,roughness:.3})},s=i.classId==="kickpro",r=i.wheelbase,a=s?.15:.11,o=s?.05:.03,c=new Ot,l=new Ot;c.add(l);let h=a+(s?.06:.03);rn(l,[[r/2-.12,h+.03],[-r/2+.1,h+.03],[-r/2+.05,h-.02],[r/2-.1,h-.04]],s?.24:.16,n.main,.02,{sharp:!0}),bt(l,s?.2:.13,.006,r-.35,e.rubber,E(0,h+.053,-.02));let d=Ji(a,o,!1,e,n,!1);d.position.set(0,a,-r/2),l.add(d);let f=new ct(new dn(a+.02,o+.015,6,16,Math.PI*.6),n.accent);f.rotation.set(0,Math.PI/2,0);let p=new Ot;p.position.set(0,a,-r/2),p.rotation.x=.3,p.add(f),l.add(p),bt(l,.1,.025,.02,e.tailLens,E(0,a+.12,-r/2-a+.02));let g=14*th,x=s?1.05:1,m=E(0,h+.08,r/2-.08),u=new Ot;u.position.copy(m),u.rotation.x=-g,l.add(u);let v=new Ot;u.add(v);let _=(m.y-a)/Math.cos(g);for(let b of s?[-1,1]:[0])xt(v,E(b*(o+.03),-_,0),E(b*.04,x,0),s?.022:.018,b?e.darkMetal:n.main,12);s||xt(v,E(0,-_,0),E(0,.05,0),.02,e.darkMetal),xt(v,E(-.27,x,0),E(.27,x,0),.014,e.darkMetal);for(let b of[-1,1])xt(v,E(b*.19,x,0),E(b*.28,x,0),.02,e.rubber);bt(v,.09,.03,.05,e.black,E(0,x-.03,.02));let M=new ct(new nn(.035,16),e.lightLens);M.position.set(0,x-.25,.04),v.add(M);let T=new Ot;T.position.set(0,-_,0),T.rotation.x=g,v.add(T);let C=Ji(a,o,!1,e,n,!1);T.add(C);let R=new ce;R.position.set(0,x-.25,.08),v.add(R);let P=null;if(t.rider!==!1){let b=oo(i),y=new Ot;l.add(y);let A=L=>{let Y=E(L,x,0);return Y.applyAxisAngle(E(1,0,0),-g),Y.add(m)},F=E(.05,h+.08,.12),O=E(-.06,h+.08,-.2),k=E(0,h+.9,-.08);for(let[L,Y]of[[1,F],[-1,O]]){let at=k.clone().add(E(L*.1,0,0)),dt=ao(at,Y,.45,.45,E(0,0,1));In(y,at,dt,.07,b.pants),In(y,dt,Y.clone().add(E(0,.04,0)),.055,b.pants),bt(y,.09,.08,.24,e.white,Y.clone().add(E(0,0,.05)))}let K=12*th,V=k.clone().add(E(0,Math.cos(K)*.5,Math.sin(K)*.5)),W=new ct(new Xe(.15,.36,6,14),b.suitMain);W.position.copy(k).lerp(V,.5),W.rotation.x=K,ae(y,W,null,null,[1.1,1,.75]),ee(y,.16,.1,.12,b.pants,k);for(let L of[-1,1]){let Y=V.clone().add(E(L*.19,-.04,0)),at=A(L*.24),dt=ao(Y,at,.3,.3,E(L*.6,-.6,-.4));In(y,Y,dt,.045,b.suitMain),In(y,dt,at,.04,b.skin)}P=co(y,V.clone().add(E(0,.22,.04)),b,e)}return c.traverse(b=>{b.isMesh&&(b.castShadow=!0,b.receiveShadow=!0)}),{group:c,steer:v,frontWheel:C,rearWheel:d,headlightAnchor:R,riderHead:P,dims:{W:r,Rf:a,Rr:a,seatY:1},dispose(){Ws(c)}}}function Y_(i,t){let e=Ki(),n=i.style,s={main:an(i.color),accent:an(i.accent),rim:e.darkMetal},r=i.wheelbase,a=n==="bmx"?.255:n==="road"?.34:n==="mtb"?.37:.35,o=n==="mtb"?.032:n==="bmx"?.028:n==="road"?.013:.02,c=new Ot,l=new Ot;c.add(l);let h=E(0,a,-r/2),d=E(0,a,r/2),f=E(0,.3,-r/2+(n==="bmx"?.37:.43)),p=n==="bmx"?.3:.52,g=E(0,f.y+p,f.z-.15),x=(n==="mtb"?24:18)*th,m=E(0,n==="bmx"?.78:n==="road"?.9:.95,r/2-(n==="mtb"?.36:.26)),u=m.clone().add(E(0,-.14*Math.cos(x),.14*Math.sin(x))),v=n==="mtb"?.024:n==="road"?.017:.019,_=s.main;n==="city"?(xt(l,f,E(0,.55,u.z-.15),v,_),xt(l,E(0,.55,u.z-.15),u,v,_),xt(l,f.clone().add(E(0,.02,.05)),E(0,.62,u.z-.1),v*.8,_)):(xt(l,g.clone().add(E(0,-.05,0)),m,v,_),xt(l,f,u,v*1.25,_)),xt(l,f,g,v,_);for(let L of[-1,1])xt(l,f.clone().add(E(L*.03,0,0)),h.clone().add(E(L*(o+.03),0,0)),v*.6,_),xt(l,g.clone().add(E(L*.02,-.04,0)),h.clone().add(E(L*(o+.03),0,0)),v*.55,_);if(xt(l,u,m.clone().add(E(0,.04,-.02)),v*1.3,e.darkMetal),n==="mtb"&&xt(l,g.clone().lerp(f,.45).add(E(0,0,.02)),f.clone().lerp(u,.35),.022,e.spring),i.electric){bt(l,.09,.09,.42,e.engine,f.clone().lerp(u,.5).add(E(0,.05,0))).quaternion.setFromUnitVectors(E(0,0,1),u.clone().sub(f).normalize());let Y=new ct(new pe(.08,.08,.12,20),e.engine);Y.rotation.z=Math.PI/2,ae(l,Y,f.clone().add(E(0,.02,.02)))}let M=g.clone().add(E(0,n==="bmx"?.05:.17,-.06));xt(l,g,M,.013,e.alu),ee(l,.075,.03,.14,e.leather,M.clone().add(E(0,.02,.02)));let T=Ji(a,o,!0,e,s,!1);T.position.copy(h),l.add(T);let C=new Ot;C.position.copy(f),l.add(C);let R=new ct(new pe(.1,.1,.008,28),e.alu);R.rotation.z=Math.PI/2,R.position.x=.07,C.add(R);let P=[];for(let L of[1,-1]){let Y=new Ot;Y.rotation.x=L>0?0:Math.PI,C.add(Y),xt(Y,E(L*.08,0,0),E(L*.08,-.17,0),.012,e.alu),bt(Y,.1,.02,.07,e.black,E(L*.13,-.17,0));let at=new ce;at.position.set(L*.13,-.17,0),Y.add(at),P.push(at)}bt(l,.006,.01,Math.abs(h.z-f.z),e.darkMetal,E(.07,(h.y+f.y)/2+.05,(h.z+f.z)/2));let b=new Ot;b.position.copy(m),b.rotation.x=-x,l.add(b);let y=new Ot;b.add(y);let A=(m.y-a)/Math.cos(x);for(let L of[-1,1])xt(y,E(L*(o+.025),-A,0),E(L*.03,-.12,0),n==="mtb"?.02:.012,n==="mtb"?e.alu:_);if(n==="mtb")for(let L of[-1,1])xt(y,E(L*.035,-.12,0),E(L*.035,-A*.45,0),.025,e.darkMetal);let F=new Ot;F.position.set(0,-A,0),F.rotation.x=x,y.add(F);let O=Ji(a,o,!0,e,s,!1);F.add(O),xt(y,E(0,-.05,0),E(0,.12,-.02),.014,e.alu);let k;if(n==="road"){xt(y,E(-.21,.12,.05),E(.21,.12,.05),.013,e.white);for(let L of[-1,1])xt(y,E(L*.21,.12,.05),E(L*.21,0,.12),.013,e.white),xt(y,E(L*.21,0,.12),E(L*.21,-.06,.02),.013,e.white);k=E(.21,.12,.08)}else if(n==="city"){for(let L of[-1,1])xt(y,E(0,.16,0),E(L*.3,.2,-.16),.013,e.chrome);k=E(.28,.2,-.15)}else if(n==="bmx"){for(let L of[-1,1])xt(y,E(L*.08,.1,0),E(L*.12,.32,-.03),.012,e.chrome);xt(y,E(-.3,.32,-.03),E(.3,.32,-.03),.012,e.chrome),xt(y,E(-.1,.22,-.02),E(.1,.22,-.02),.01,e.chrome),k=E(.27,.32,-.03)}else xt(y,E(-.38,.14,.02),E(.38,.14,.02),.014,e.darkMetal),k=E(.34,.14,.02);for(let L of[-1,1])xt(y,E(L*(k.x-.06),k.y,k.z),E(L*(k.x+.05),k.y,k.z),.017,e.rubber);let K=new ce;if(K.position.set(0,.05,.08),y.add(K),n==="city"||i.electric){let L=new ct(new pe(.04,.035,.06,16),e.black);L.rotation.x=Math.PI/2-x,ae(y,L,E(0,.02,.08));let Y=new ct(new nn(.035,16),e.lightLens);Y.position.set(0,.02,.112),Y.rotation.x=-x,y.add(Y)}let V=null,W=null;if(t.rider!==!1){let L=oo(i),Y=new Ot;l.add(Y);let at=n==="bmx",dt=M.clone().add(E(0,at?.38:.08,at?.12:0)),zt=rt=>{let mt=E(rt,k.y,k.z);return mt.applyAxisAngle(E(1,0,0),-x),mt.add(m)},Kt=zt(.3),j=dt.clone().lerp(E(0,Kt.y,Kt.z),.62).add(E(0,.22,0)),lt=j.clone().sub(dt).normalize(),wt=new ct(new Xe(.14,Math.max(.1,j.distanceTo(dt)-.18),6,14),L.suitMain);wt.position.copy(dt).lerp(j,.5),wt.quaternion.setFromUnitVectors(yd,lt),ae(Y,wt,null,null,[1.1,1,.75]),ee(Y,.15,.1,.12,L.pants,dt);for(let rt of[-1,1]){let mt=j.clone().add(E(rt*.18,-.03,0)),J=zt(rt*(k.x-.01)),st=ao(mt,J,.3,.32,E(rt*.5,-.7,-.3));In(Y,mt,st,.045,L.suitMain),In(Y,st,J,.04,L.skin)}V=co(Y,j.clone().add(lt.clone().multiplyScalar(.1)).add(E(0,.15,.08)),L,e);let ft=[1,-1].map(rt=>{let mt=ae(Y,new ct(new Xe(.065,.36,6,12),L.pants)),J=ae(Y,new ct(new Xe(.05,.38,6,12),L.pants)),st=ae(Y,new ct(new ue(.08,.07,.22),e.black));return{s:rt,th:mt,sh:J,shoe:st}}),N=new U,Z=.6;W=(rt,mt,J)=>{J>.05&&mt>.3&&(Z+=mt/a*rt*.42),C.rotation.x=Z,C.updateMatrixWorld(!0),Y.updateMatrixWorld(!0),ft.forEach((st,D)=>{N.setFromMatrixPosition(P[D].matrixWorld);let Pt=Y.worldToLocal(N.clone()).add(E(0,.05,0)),ot=dt.clone().add(E(st.s*.1,-.02,0)),Tt=ao(ot,Pt,.46,.46,E(0,.3,1));xd(st.th,ot,Tt),xd(st.sh,Tt,Pt),st.shoe.position.copy(Pt).add(E(0,-.02,.04))})},W(0,0,0)}return c.traverse(L=>{L.isMesh&&(L.castShadow=!0,L.receiveShadow=!0)}),{group:c,steer:y,frontWheel:O,rearWheel:T,headlightAnchor:K,riderHead:V,animate:W,dims:{W:r,Rf:a,Rr:a,seatY:M.y},dispose(){Ws(c)}}}var _d={compact:{L:3.9,Wd:1.75,H:1.48,gc:.14,nb:.45,hb:.88,ws:.95,rf:1.6,rr:.55,bk:.12,tb:.98,R:.31,tw:.2},sedan:{L:4.85,Wd:1.85,H:1.45,gc:.14,nb:.5,hb:.9,ws:1.4,rf:2.05,rr:1.35,bk:.75,tb:.98,R:.33,tw:.24},suv:{L:4.8,Wd:1.95,H:1.75,gc:.22,nb:.6,hb:1.08,ws:1.25,rf:1.85,rr:.4,bk:.12,tb:1.15,R:.38,tw:.26},pickup:{L:5.5,Wd:2,H:1.85,gc:.26,nb:.7,hb:1.15,ws:1.55,rf:2.1,rr:3,bk:3.08,tb:1.15,R:.4,tw:.28,bed:!0},muscle:{L:4.9,Wd:1.92,H:1.36,gc:.13,nb:.55,hb:.9,ws:1.85,rf:2.4,rr:1.5,bk:.6,tb:.95,R:.35,tw:.28},sports:{L:4.5,Wd:1.9,H:1.28,gc:.11,nb:.38,hb:.75,ws:1.5,rf:2.1,rr:1.3,bk:.35,tb:.9,R:.34,tw:.27,wing:1},super:{L:4.6,Wd:2,H:1.15,gc:.1,nb:.32,hb:.68,ws:1.25,rf:1.95,rr:1.75,bk:.4,tb:.9,R:.35,tw:.3,wing:2},rally:{L:4.1,Wd:1.85,H:1.45,gc:.2,nb:.5,hb:.92,ws:1,rf:1.65,rr:.55,bk:.12,tb:1.02,R:.33,tw:.22,wing:3},classic:{L:4,Wd:1.62,H:1.5,gc:.18,nb:.55,hb:.86,ws:1.4,rf:1.85,rr:1.05,bk:.5,tb:.9,R:.33,tw:.17,chrome:!0},ev:{L:4.7,Wd:1.9,H:1.45,gc:.15,nb:.48,hb:.88,ws:1.15,rf:1.9,rr:.9,bk:.25,tb:.98,R:.34,tw:.24,ev:!0}};function Md(i,t,e,n,s){let r=new Ot,a=new ct(new pe(i,i,t,36),e.rubber);a.rotation.z=Math.PI/2,ae(r,a);for(let f of[-1,1]){let p=new ct(new dn(i-.04,.04,8,36),e.rubber);p.rotation.y=Math.PI/2,p.position.x=f*(t/2-.01),ae(r,p)}let o=new ct(new pe(i*.66,i*.66,t+.01,30),n);o.rotation.z=Math.PI/2,ae(r,o);let c=new Ot;c.position.x=s*(t/2+.008),r.add(c);let l=5;for(let f=0;f<l;f++){let p=f/l*Math.PI*2,g=new ct(new ue(.02,i*.56,.06),n);g.position.set(0,Math.cos(p)*i*.3,Math.sin(p)*i*.3),g.rotation.x=-p,ae(c,g)}let h=new ct(new pe(i*.14,i*.14,.03,16),e.darkMetal);h.rotation.z=Math.PI/2,ae(c,h);let d=new ct(new pe(i*.55,i*.55,.02,28),e.disc);return d.rotation.z=Math.PI/2,d.position.x=-s*.02,ae(r,d),r}function vd(i){return i[0][0]<i[i.length-1][0]?i:i.slice().reverse()}function $_(i,t){let e=Ki(),n=_d[i.classId]||_d.sedan,s=n.L,r=n.Wd,a=Math.min(i.wheelbase,s-2*n.R-.5),o=an(i.color),c=an(i.accent),l=e.black,h=new Be({color:725014,metalness:.6,roughness:.04,clearcoat:1}),d=i.variant===1?e.darkMetal:n.chrome?e.chrome:e.alu,f=new Ot,p=new Ot;f.add(p);let g=s/2,x=-s/2,m=g-n.ws,u=g-n.rf,v=n.bed?g-n.rr:x+n.rr,_=n.bed?g-n.bk:x+n.bk,M=W=>{let L=n.R+.07,Y=[[W+L,n.gc]];for(let at=0;at<=10;at++){let dt=at/10*Math.PI;Y.push([W+Math.cos(dt)*L,n.R+.02+Math.sin(dt)*L])}return Y.push([W-L,n.gc]),Y},T=W=>n.hb-.05-(n.hb-.05-(n.nb+.1))*Math.pow(W,2.2),R=[[g-.04,n.gc+.05],[g,n.nb-.06],[g-.01,n.nb+.03],[g-.05,n.nb+.09],[g-.2,T(.75)],[g-.45,T(.45)],[m+.25,T(.12)],[m,n.hb],[_,n.tb],[x+.25,n.tb],[x+.08,n.tb-.04],[x,n.tb-.16],[x+.01,n.gc+.1],[x+.08,n.gc]].concat(vd(M(-a/2)),vd(M(a/2)),[[g-.15,n.gc]]);rn(p,R,r,o,.06,{sharp:!0,bevelSegments:4}),bt(p,r-.5,n.hb-n.gc-.1,s-.6,e.black,E(0,(n.hb+n.gc)/2,0));let P=r*(i.classId==="super"||i.classId==="sports"?.78:.86),b=[[m+.02,n.hb-.02],[u,n.H-.04],[v,n.H-.04],[_-.02,n.tb-.02]],y=rn(p,b,P,h,.04,{sharp:!0,bevelSegments:3});y.castShadow=!0;let A=rn(p,[[u-.02,n.H-.07],[u-.06,n.H+.005],[v+.06,n.H+.005],[v+.02,n.H-.07]],P-.02,o,.04,{sharp:!0,bevelSegments:3});A.castShadow=!0;for(let W of[-1,1]){let L=W*(P/2-.02);xt(p,E(L,n.hb,m+.02),E(L*.97,n.H-.04,u-.03),.045,o,8),xt(p,E(L,n.tb,_-.04),E(L*.97,n.H-.04,v+.05),n.bed?.05:.09,o,8)}if(n.bed){for(let W of[-1,1])bt(p,.06,.38,_-x-.1,o,E(W*(r/2-.04),n.tb+.19,(_+x)/2));bt(p,r,.38,.06,o,E(0,n.tb+.19,x+.06)),bt(p,r-.12,.02,_-x-.1,e.black,E(0,n.tb+.01,(_+x)/2))}n.ev?bt(p,r*.7,.025,.02,e.lightLens,E(0,n.nb+.16,g-.06)):bt(p,r*.45,.16,.04,i.classId==="classic"?e.chrome:l,E(0,n.nb+.02,g-.005));for(let W of[-1,1]){if(n.chrome){let L=new ct(new nn(.085,20),e.lightLens);L.position.set(W*(r/2-.25),n.nb+.12,g+.005),p.add(L)}else bt(p,.32,.07,.03,e.lightLens,E(W*(r/2-.27),n.nb+.11,g-.07),[-.5,0,0]);bt(p,.3,.07,.03,e.tailLens,E(W*(r/2-.26),n.tb-.1,x+.005)),bt(p,.16,.09,.1,o,E(W*(P/2+.1),n.hb+.12,m-.15))}n.ev&&bt(p,r*.8,.03,.02,e.tailLens,E(0,n.tb-.1,x+.01)),bt(p,r+.02,.1,.12,n.chrome?e.chrome:l,E(0,n.gc+.12,g-.06)),bt(p,r+.02,.1,.12,n.chrome?e.chrome:l,E(0,n.gc+.12,x+.06));for(let W of[-1,1])bt(p,.04,.07,a-2*n.R-.15,l,E(W*(r/2+.01),n.gc+.06,0));if(i.variant===0&&["muscle","sports","rally","super"].includes(i.classId))for(let W of[-.12,.12])bt(p,.12,.006,g-m-.2,c,E(W,n.hb+.02-(n.hb-n.nb)*.25,(g+m)/2)),bt(p,.12,.006,u-v,c,E(W,n.H+.051,(u+v)/2));if(n.wing&&(i.variant!==2||n.wing===3)){let W=x+.25;for(let L of[-1,1])bt(p,.04,.22,.1,l,E(L*r*.3,n.tb+.1,W));bt(p,r*.9,.03,.3,n.wing===2?e.darkMetal:c,E(0,n.tb+.22,W-.02),[-.08,0,0])}if(i.classId==="rally")for(let W of[-1,1])bt(p,.24,.2,.01,e.rubber,E(W*(r/2-.2),n.gc+.08,-a/2-n.R-.1));if(i.classId==="suv"||i.classId==="pickup")for(let W of[-1,1])bt(p,.04,.03,(u-v)*.9,e.alu,E(W*P*.38,n.H+.06,(u+v)/2));let F=[],O=[],k=r/2-n.tw/2-.05;for(let W of[!0,!1])for(let L of[-1,1]){let Y=new Ot;Y.position.set(L*k,n.R,W?a/2:-a/2),p.add(Y);let at=Md(n.R,n.tw,e,d,L);Y.add(at),F.push({mesh:at,front:W,R:n.R}),W&&O.push(Y)}let K=null;if(t.rider!==!1){let W=oo(i),L=(u+v)/2+.05,Y=-P*.22;ee(p,.2,.24,.13,W.suitMain,E(Y,n.hb+.08,L-.08)),K=co(p,E(Y,Math.min(n.H-.2,n.hb+.42),L-.05),W,e,!["rally","super"].includes(i.classId));let at=new ct(new dn(.17,.018,8,24),e.black);at.position.set(Y,n.hb+.12,L+.42),at.rotation.x=-.4,p.add(at)}let V=new ce;return V.position.set(0,n.nb+.1,g),p.add(V),f.traverse(W=>{W.isMesh&&(W.castShadow=!0,W.receiveShadow=!0)}),{group:f,steer:new ce,wheels:F,steerGroups:O,headlightAnchor:V,riderHead:K,isCar:!0,dims:{W:a,Rf:n.R,Rr:n.R,L:s,width:r,H:n.H},dispose(){Ws(f)}}}function Z_(i,t){let e=Ki(),n=an(i.color),s=an(i.accent),r=3.4,a=5.4,o=a/2,c=-a/2,l=new Ot,h=new Ot;l.add(h),rn(h,[[o,.2],[o-.1,.27],[1,.45],[.2,.62],[-.6,.62],[-1.2,.95],[-1.6,.95],[-2.2,.55],[c+.2,.42],[c+.2,.15],[-.4,.08],[o-.4,.12]],.5,n,.06,{bevelSegments:4});for(let x of[-1,1]){let m=rn(h,[[.3,.12],[.2,.52],[-1.4,.5],[-1.9,.25],[-1.5,.1]],.42,s,.05,{bevelSegments:3});m.position.x=x*.42}bt(h,.36,.05,.6,e.black,E(0,.64,-.2)),xt(h,E(-.2,.68,-.5),E(0,.86,-.05),.02,e.darkMetal),xt(h,E(.2,.68,-.5),E(0,.86,-.05),.02,e.darkMetal),xt(h,E(0,.86,-.05),E(0,.6,.35),.022,e.darkMetal),bt(h,1.9,.03,.4,e.black,E(0,.1,o-.15));for(let x of[-1,1])bt(h,.03,.22,.5,s,E(x*.95,.18,o-.18));bt(h,1.1,.04,.4,s,E(0,1.02,c+.3),[-.15,0,0]),bt(h,1.1,.03,.3,e.black,E(0,.86,c+.25),[-.1,0,0]);for(let x of[-1,1])bt(h,.03,.55,.55,n,E(x*.56,.8,c+.3));for(let x of[-1,1])bt(h,.08,.04,.03,e.tailLens,E(0,.5,c+.03));let d=[],f=[];for(let x of[!0,!1])for(let m of[-1,1]){let u=x?.33:.34,v=x?.3:.38,_=x?r/2:-r/2,M=m*(x?.82:.78),T=new Ot;T.position.set(M,u,_),h.add(T);let C=Md(u,v,e,e.darkMetal,m);T.add(C),d.push({mesh:C,front:x,R:u}),x&&f.push(T);for(let R of[-.05,.08])xt(h,E(m*.22,.3+R,_+.1),E(M-m*v/2,u+R,_),.012,e.darkMetal);xt(h,E(m*.22,.32,_-.15),E(M-m*v/2,u,_),.012,e.darkMetal)}let p=null;if(t.rider!==!1){let x=oo(i);p=co(h,E(0,.78,-.35),x,e)}let g=new ce;return g.position.set(0,.3,o),h.add(g),l.traverse(x=>{x.isMesh&&(x.castShadow=!0,x.receiveShadow=!0)}),{group:l,steer:new ce,wheels:d,steerGroups:f,headlightAnchor:g,riderHead:p,isCar:!0,dims:{W:r,Rf:.33,Rr:.34,L:a,width:2,H:1},dispose(){Ws(l)}}}function Hn(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]}function Vn(i,t,e=!0,n=!0){let s=new wi(i);return n&&(s.colorSpace=Ce),e&&(s.wrapS=s.wrapT=Mr),s.anisotropy=t?t.capabilities.getMaxAnisotropy():8,s.generateMipmaps=!0,s.minFilter=ti,s}function qs(i,t,e,n,s,r,a=[1,2]){for(let o=0;o<n;o++){i.fillStyle=s[Math.floor(r()*s.length)];let c=a[0]+r()*(a[1]-a[0]);i.fillRect(r()*t,r()*e,c,c)}}function bd(i){let t=we(7),e=512,n=1024,[s,r]=Hn(e,n);r.fillStyle="#3b3d40",r.fillRect(0,0,e,n),qs(r,e,n,6e4,["#2c2e31","#46484b","#505256","#333538","#5c5d60"],t,[1,2.5]);for(let a of[.25,.75]){let o=r.createLinearGradient(e*(a-.12),0,e*(a+.12),0);o.addColorStop(0,"rgba(20,20,22,0)"),o.addColorStop(.5,"rgba(20,20,22,0.22)"),o.addColorStop(1,"rgba(20,20,22,0)"),r.fillStyle=o,r.fillRect(e*(a-.12),0,e*.24,n)}r.strokeStyle="rgba(20,20,20,0.5)";for(let a=0;a<12;a++){r.lineWidth=1+t(),r.beginPath();let o=t()*e,c=t()*n;r.moveTo(o,c);for(let l=0;l<8;l++)o+=(t()-.5)*30,c+=t()*25,r.lineTo(o,c);r.stroke()}r.fillStyle="#e9e9e4",r.fillRect(e*.03,0,e*.018,n),r.fillRect(e*.952,0,e*.018,n);for(let a=0;a<2;a++)r.fillRect(e*.492,a*n/2+n*.04,e*.016,n*.21);return qs(r,e,n,9e3,["rgba(60,60,60,0.5)","rgba(40,40,40,0.4)"],t,[1,2]),Vn(s,i)}function Sd(i){let[t,e]=Hn(64,256);for(let n=0;n<4;n++)e.fillStyle=n%2?"#f3f3f0":"#c8161d",e.fillRect(0,n*64,64,64);return Vn(t,i)}function Ed(i){let t=we(11),e=512,[n,s]=Hn(e,e);s.fillStyle="#4f7a2c",s.fillRect(0,0,e,e);for(let r=0;r<120;r++){let a=t()*e,o=t()*e,c=20+t()*60,l=s.createRadialGradient(a,o,0,a,o,c),h=t()<.5?"rgba(90,130,50,0.35)":"rgba(55,85,30,0.35)";l.addColorStop(0,h),l.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=l;for(let d of[-e,0,e])for(let f of[-e,0,e])s.save(),s.translate(d,f),s.fillRect(a-c,o-c,c*2,c*2),s.restore()}for(let r=0;r<26e3;r++){let a=t()*e,o=t()*e,c=2+t()*5,l=70+t()*40,h=22+t()*28;s.strokeStyle=`hsla(${l},55%,${h}%,0.8)`,s.lineWidth=1,s.beginPath(),s.moveTo(a,o),s.lineTo(a+(t()-.5)*2,o-c),s.stroke()}return Vn(n,i)}function wd(i){let t=we(5),e=256,[n,s]=Hn(e,e);return s.fillStyle="#7a6244",s.fillRect(0,0,e,e),qs(s,e,e,14e3,["#6b5538","#8a7150","#5d4930","#9a8260"],t,[1,3]),Vn(n,i)}function Td(i){let t=we(3),e=1024,[n,s]=Hn(e,e);s.fillStyle="#2a2b2e",s.fillRect(0,0,e,e),qs(s,e,e,3e4,["#25262a","#303135","#28292c"],t,[1,3]),s.strokeStyle="rgba(0,0,0,0.6)",s.lineWidth=3;for(let r=0;r<=4;r++)s.beginPath(),s.moveTo(r*e/4,0),s.lineTo(r*e/4,e),s.stroke(),s.beginPath(),s.moveTo(0,r*e/4),s.lineTo(e,r*e/4),s.stroke();return Vn(n,i)}function Ad(i){let[t,e]=Hn(256,256),n=e.createRadialGradient(110,100,10,128,128,128);return n.addColorStop(0,"#fff3a0"),n.addColorStop(.6,"#f2b705"),n.addColorStop(1,"#a86d00"),e.fillStyle=n,e.beginPath(),e.arc(128,128,126,0,Math.PI*2),e.fill(),e.strokeStyle="#a86d00",e.lineWidth=10,e.beginPath(),e.arc(128,128,100,0,Math.PI*2),e.stroke(),e.fillStyle="#9c6200",e.font="bold 120px Arial",e.textAlign="center",e.textBaseline="middle",e.fillText("M",128,136),Vn(t,i,!1)}function lo(i,t,e="#111",n="#fff"){let[s,r]=Hn(1024,128);r.fillStyle=e,r.fillRect(0,0,1024,128);for(let a=0;a<16;a++)for(let o=0;o<2;o++)r.fillStyle=(a+o)%2?"#fff":"#000",r.fillRect(a*16,o*64,16,64),r.fillRect(768+a*16,o*64,16,64);return r.fillStyle=n,r.font="bold 80px Arial",r.textAlign="center",r.textBaseline="middle",r.fillText(t,512,68),Vn(s,i,!1)}function Rd(i){let t=we(21),e=512,[n,s]=Hn(e,e);s.fillStyle="#d8b884",s.fillRect(0,0,e,e);for(let r=0;r<e;r+=6){s.strokeStyle=`rgba(150,110,60,${.05+t()*.08})`,s.lineWidth=2,s.beginPath();for(let a=0;a<=e;a+=16)s.lineTo(a,r+Math.sin(a*.05+r)*2);s.stroke()}return qs(s,e,e,3e4,["#cfae78","#e3c896","#b89462","#ecd6a8"],t,[1,2]),Vn(n,i)}function Cd(i){let t=we(22),e=512,[n,s]=Hn(e,e);return s.fillStyle="#eef3f8",s.fillRect(0,0,e,e),qs(s,e,e,2e4,["#e1e9f2","#ffffff","#d6e0ec","#f6f9fc"],t,[1,3]),Vn(n,i)}function eh(i,t){let e=we(t?31:30),[n,s]=Hn(256,256);s.fillStyle=t?"#000":"#8d9198",s.fillRect(0,0,256,256);for(let r=0;r<4;r++)for(let a=0;a<4;a++){let o=r*64,c=a*64;if(t)s.fillStyle=e()<.45?`hsl(${35+e()*15},90%,${50+e()*25}%)`:"#000";else{let l=25+e()*25;s.fillStyle=`rgb(${l},${l+10},${l+22})`}s.fillRect(o+12,c+14,40,38),t||(s.fillStyle="rgba(255,255,255,0.12)",s.fillRect(o+12,c+14,40,6))}return Vn(n,i)}var ho=class{constructor(t){this.renderer=t;let e=this.scene=new Tn;e.background=new Bt(723984),e.fog=new ka(723984,22,48);let n=new zn(t);this.envRT=n.fromScene(new Gs,.04),e.environment=this.envRT.texture,e.environmentIntensity=.55,n.dispose(),this.camera=new Le(36,innerWidth/innerHeight,.1,100);let s=Td(t);s.repeat.set(6,6);let r=new ct(new nn(30,64),new Be({map:s,roughness:.32,metalness:.2,clearcoat:.6,clearcoatRoughness:.2}));r.rotation.x=-Math.PI/2,r.receiveShadow=!0,e.add(r),this.turntable=new Ot,e.add(this.turntable);let a=new ct(new pe(2.1,2.2,.12,96),new Be({color:1710879,metalness:.8,roughness:.25,clearcoat:1}));a.position.y=.06,a.receiveShadow=!0,a.castShadow=!0,this.turntable.add(a);let o=new ct(new dn(2.17,.018,8,128),new $t({color:0,emissive:16738842,emissiveIntensity:3}));o.rotation.x=Math.PI/2,o.position.y=.1,e.add(o),this.ring=o;let c=new $t({color:1250329,roughness:.7,metalness:.2}),l=new $t({color:0,emissive:16777215,emissiveIntensity:1.6});for(let g=0;g<10;g++){let x=g/10*Math.PI*2,m=new ct(new ue(12.2,9,.3),c);m.position.set(Math.sin(x)*19,4.5,Math.cos(x)*19),m.lookAt(0,4.5,0),e.add(m);let u=new ct(new ue(.1,8,.05),l);u.position.copy(m.position).multiplyScalar(.985),u.position.y=4.5,u.lookAt(0,4.5,0),u.translateX(6),e.add(u)}e.add(new Ti(12109055,1709072,.5));let h=new Ai(16777215,240,34,.78,.5,1.5);h.position.set(3.5,7.5,4.5),h.castShadow=!0,h.shadow.mapSize.set(2048,2048),h.shadow.bias=-2e-4,h.shadow.normalBias=.02,h.shadow.radius=4,e.add(h,h.target);let d=new Ai(16747068,140,25,.6,.6,1.5);d.position.set(-5,4,-4),e.add(d,d.target);let f=new Ai(3967743,110,25,.6,.6,1.5);f.position.set(5,3,-5),e.add(f,f.target);let p=(new ja,null);this.bike=null,this.spin=.25,this.angle=-.7,this.drag=null,this.camT=0,this.zoom=1,this.target=new U(0,.75,0),this._bind(t.domElement)}_bind(t){this._pd=e=>{this.active&&(this.drag={x:e.clientX,a:this.angle},this.spin=0)},this._pm=e=>{this.drag&&(this.angle=this.drag.a+(e.clientX-this.drag.x)*.008)},this._pu=()=>{this.drag&&(this.drag=null,this.spinResume=2.5)},this._wh=e=>{this.active&&(this.zoom=Math.min(1.5,Math.max(.65,this.zoom+e.deltaY*8e-4)))},t.addEventListener("pointerdown",this._pd),addEventListener("pointermove",this._pm),addEventListener("pointerup",this._pu),t.addEventListener("wheel",this._wh,{passive:!0})}setBike(t){this.bike&&(this.turntable.remove(this.bike.group),this.bike.dispose()),this.bike=Xs(t,{rider:!1}),this.bike.group.position.y=.12,this.turntable.add(this.bike.group);let e=new un().setFromObject(this.bike.group).getSize(new U);this.fit=Math.max(.75,Math.max(e.z,e.x,e.y*1.3)/2.3),this.turntable.scale.setScalar(Math.max(1,e.z/3.8)),this.target.y=Math.min(1.1,e.y*.5),this.ring.material.emissive.setHex(t.color===1315860?16738842:t.color),this.pop=0}update(t){if(this.spinResume&&(this.spinResume-=t,this.spinResume<=0&&(this.spinResume=0,this.spin=.25)),this.angle+=this.spin*t,this.turntable.rotation.y=this.angle,this.camT+=t,this.bike){this.pop=Math.min(1,(this.pop??1)+t*3);let a=.9+.1*(1-Math.pow(1-this.pop,3));this.bike.group.scale.setScalar(a)}let e=innerWidth<900,n=Math.min(16,(e?8:6.6)*this.zoom*(this.fit||1)),s=.35+Math.sin(this.camT*.15)*.08;this.camera.position.set(Math.sin(s)*n,1.6*Math.sqrt(this.fit||1)+Math.sin(this.camT*.2)*.08,Math.cos(s)*n);let r=this.target.clone();e&&(r.y=.2),this.camera.lookAt(r)}render(){this.renderer.toneMappingExposure=1,this.renderer.render(this.scene,this.camera)}resize(t,e){this.camera.aspect=t/e,this.camera.updateProjectionMatrix()}};var Ys=class i extends ct{constructor(){let t=i.SkyShader,e=new xn({name:t.name,uniforms:Bl.clone(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:Ge,depthWrite:!1});super(new ue(1,1,1),e),this.isSky=!0}};Ys.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new U},up:{value:new U(0,1,0)}},vertexShader:`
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

		}`};var _e=7,Id={day:{elev:42,azi:150,turb:2.5,rayleigh:1.2,exposure:.62,sun:3.2,hemi:.75,fog:12374242,fogD:35e-5,env:1},sunset:{elev:3.5,azi:250,turb:6,rayleigh:2.8,exposure:.5,sun:2.6,hemi:.45,fog:14064236,fogD:4e-4,env:.8},night:{elev:-6,azi:200,turb:1,rayleigh:.3,exposure:.75,sun:.55,hemi:.32,fog:658968,fogD:.0012,env:.2}},uo=class{constructor(t,e="day",n="high",s="alpenring"){this.renderer=t,this.def=ud(s),this.trackId=this.def.id,this.theme=dd[this.def.theme],this.gripMul=this.theme.grip,this.time=e,this.quality=n,this.scene=new Tn,this.obstacles=new Map,this.cell=20,this.disposables=[];let r={...Id[e]||Id.day};this.theme.fogMul&&(r.fogD*=this.theme.fogMul),this.theme.fogDay&&e==="day"&&(r.fog=this.theme.fogDay),this.T=r,this._buildTrack(),this._buildSky(r),this._buildLights(r),this._buildGround(),this._buildRoad(),this._buildStartArea(),this._buildLamps(),this.theme.city&&this._buildCity(),this.theme.flora==="desert"?this._buildDesert():this._buildTrees(),this.theme.village&&this._buildVillage(),this._buildCoins()}_buildTrack(){let t=this.def,e=we(t.seed),n=[],s=t.n,r=e()*6;for(let v=0;v<s;v++){let _=v/s*Math.PI*2,M=t.R+t.a2*Math.sin(2*_+r)+t.a3*Math.cos(3*_+r*.5),T=M+(e()-.5)*t.jit;(v===0||v===1||v===s-1)&&(T=M),n.push(new U(Math.cos(_)*T,0,Math.sin(_)*T))}let a=new Gi(n,!0,"centripetal",.5),o=a.getLength(),c=Math.round(o/2),l=a.getSpacedPoints(c);l.pop();let h=new Float32Array(c),d=new Float32Array(c),f=new Float32Array(c),p=new Float32Array(c),g=new Float32Array(c),x=new Float32Array(c);for(let v=0;v<c;v++)h[v]=l[v].x,d[v]=l[v].z;let m=0;for(let v=0;v<c;v++){let _=(v+1)%c,M=(v-1+c)%c,T=h[_]-h[M],C=d[_]-d[M],R=Math.hypot(T,C);f[v]=T/R,p[v]=C/R,g[v]=m,m+=Math.hypot(h[_]-h[v],d[_]-d[v])}for(let v=0;v<c;v++){let _=(v+2)%c,M=(v-2+c)%c,T=f[M]*p[_]-p[M]*f[_];x[v]=T/8}this.track={px:h,pz:d,tx:f,tz:p,s:g,curv:x,N:c,length:m};let u=0;for(let v=0;v<c;v++)u=Math.max(u,Math.hypot(h[v],d[v]));this.flatR=u+230,this.worldR=this.flatR-12}nearest(t,e,n=-1){let{px:s,pz:r,N:a}=this.track,o=-1,c=1/0;if(n>=0){for(let l=-60;l<=60;l++){let h=(n+l+a)%a,d=(s[h]-t)**2+(r[h]-e)**2;d<c&&(c=d,o=h)}if(c<1600)return this._lat(o,t,e)}for(let l=0;l<a;l+=2){let h=(s[l]-t)**2+(r[l]-e)**2;h<c&&(c=h,o=l)}return this._lat(o,t,e)}_lat(t,e,n){let{px:s,pz:r,tx:a,tz:o}=this.track,c=e-s[t],l=n-r[t],h=c*-o[t]+l*a[t];return{index:t,lateral:h,dist:Math.abs(h)}}_buildSky(t){let e=new Ys;e.scale.setScalar(2e4);let n=e.material.uniforms;n.turbidity.value=t.turb,n.rayleigh.value=t.rayleigh,n.mieCoefficient.value=.005,n.mieDirectionalG.value=.8;let s=zl.degToRad(90-t.elev),r=zl.degToRad(t.azi);this.sunDir=new U().setFromSphericalCoords(1,s,r),n.sunPosition.value.copy(this.sunDir),this.scene.add(e),this.sky=e;let a=new zn(this.renderer),o=new Tn,c=new Ys;c.scale.setScalar(1e3),Object.assign(c.material.uniforms.turbidity,{value:t.turb}),c.material.uniforms.rayleigh.value=t.rayleigh,c.material.uniforms.sunPosition.value.copy(this.sunDir),o.add(c),this.time==="night"&&(o.background=new Bt(725024),o.remove(c));let l=a.fromScene(o,0,1,2e3);if(this.scene.environment=l.texture,this.scene.environmentIntensity=t.env,this.disposables.push(l,a),this.time==="night"){this.scene.background=new Bt(329485),this.scene.remove(e);let h=we(9),d=3e3,f=new Float32Array(d*3);for(let m=0;m<d;m++){let u=h()*Math.PI*2,v=Math.acos(h()*.95);f.set([Math.sin(v)*Math.cos(u)*9e3,Math.cos(v)*9e3,Math.sin(v)*Math.sin(u)*9e3],m*3)}let p=new De;p.setAttribute("position",new We(f,3));let g=new Ha(p,new wr({color:16777215,size:2.2,sizeAttenuation:!1,fog:!1}));this.scene.add(g);let x=new ct(new ks(180,24,16),new Ei({color:16052704,fog:!1}));x.position.set(-3e3,3500,-6e3),this.scene.add(x)}this.scene.fog=new Fa(t.fog,t.fogD)}_buildLights(t){let e=new Ti(this.time==="night"?3359846:13624319,this.time==="night"?657936:4872754,t.hemi);this.scene.add(e);let n=this.time==="sunset"?16752736:this.time==="night"?9414911:16773855,s=new zs(n,t.sun),r=this.time==="night"?new U(-.4,.7,-.6).normalize():this.sunDir.clone();this.time==="sunset"&&(r.y=Math.max(r.y,.12)),this.lightDir=r.normalize(),s.castShadow=this.quality!=="low";let a=this.quality==="high"?4096:2048;s.shadow.mapSize.set(a,a);let o=s.shadow.camera;if(o.left=-70,o.right=70,o.top=70,o.bottom=-70,o.near=1,o.far=600,s.shadow.bias=-4e-4,s.shadow.normalBias=.04,this.scene.add(s,s.target),this.sun=s,this.exposure=t.exposure,this.lampLights=[],this.time==="night")for(let c=0;c<6;c++){let l=new Ri(16761975,60,45,1.6);this.scene.add(l),this.lampLights.push(l)}}heightAt(t,e){let n=Math.hypot(t,e),s=this.flatR;if(n<s)return 0;let r=this.noise(t*.0016,e*.0016),a=1-Math.abs(r*2-1),o=this.theme.mtn;if(this.theme.flora==="desert"){let c=Cn(.52,.58,r)*260+Cn(.3,.6,r)*40;return Cn(s,s+500,n)*c*o+Cn(s+300,s+2500,n)*200}return Cn(s,s+800,n)*(Math.pow(a,1.6)*480+r*130)*o+Cn(s+400,s+2400,n)*240*o}_buildGround(){this.noise=Xl(123);let t=9e3,e=this.quality==="low"?160:260,n=new On(t,t,e,e);n.rotateX(-Math.PI/2);let s=n.attributes.position,r=new Float32Array(s.count*3),a=new Bt,o=Xl(77);for(let f=0;f<s.count;f++){let p=s.getX(f),g=s.getZ(f),x=this.heightAt(p,g);s.setY(f,x);let m=o(p*.004,g*.004),u=this.theme;x>360*u.mtn||u.snowy&&x>60?a.setRGB(...u.peak):x>120*u.mtn?a.setRGB(u.rock[0]+m*.2,u.rock[1]+m*.2,u.rock[2]+m*.2):a.setRGB(u.tint[0]+m*.45,u.tint[1]+m*.35,u.tint[2]+m*.25),r.set([a.r,a.g,a.b],f*3)}n.setAttribute("color",new We(r,3)),n.computeVertexNormals();let c=this.theme.ground,l=c==="sand"?Rd(this.renderer):c==="snow"?Cd(this.renderer):Ed(this.renderer);l.repeat.set(t/9,t/9);let h=new $t({map:l,vertexColors:!0,roughness:.95,metalness:0}),d=new ct(n,h);d.receiveShadow=!0,this.scene.add(d)}_buildRoad(){let{px:t,pz:e,tx:n,tz:s,s:r,curv:a,N:o,length:c}=this.track,l=[],h=[],d=[],g=Math.round(c/28)/c;for(let O=0;O<=o;O++){let k=O%o,K=-s[k],V=n[k],W=(O===o?c:r[k])*g;if(l.push(t[k]+K*_e,.03,e[k]+V*_e,t[k]-K*_e,.03,e[k]-V*_e),h.push(0,W,1,W),O<o){let L=O*2;d.push(L,L+2,L+1,L+1,L+2,L+3)}}let x=new De;x.setAttribute("position",new te(l,3)),x.setAttribute("uv",new te(h,2)),x.setIndex(d),x.computeVertexNormals();let m=bd(this.renderer),u=new ct(x,new $t({map:m,roughness:this.time==="night"?.6:.82,metalness:0,polygonOffset:!0,polygonOffsetFactor:-2}));u.receiveShadow=!0,this.scene.add(u);let v=[],_=[],M=[],T=[],C=[],R=[];for(let O=0;O<=o;O++){let k=O%o,K=-s[k],V=n[k],W=O===o?c:r[k];for(let L of[1,-1]){let Y=_e,at=_e+3.5;v.push(t[k]+K*Y*L,.015,e[k]+V*Y*L,t[k]+K*at*L,.01,e[k]+V*at*L),_.push(0,W/6,.6,W/6);let dt=_e-.05,zt=_e+1.1;T.push(t[k]+K*dt*L,.05,e[k]+V*dt*L,t[k]+K*zt*L,.035,e[k]+V*zt*L),C.push(0,W/8,1,W/8)}if(O<o){let L=O*4;M.push(L,L+4,L+1,L+1,L+4,L+5,L+2,L+3,L+6,L+3,L+7,L+6),Math.abs(a[k])>1/170&&R.push(L,L+4,L+1,L+1,L+4,L+5,L+2,L+3,L+6,L+3,L+7,L+6)}}let P=new De;P.setAttribute("position",new te(v,3)),P.setAttribute("uv",new te(_,2)),P.setIndex(M),P.computeVertexNormals();let b=wd(this.renderer),y=new ct(P,new $t({map:b,color:this.theme.sidewalk?10132122:this.theme.snowy?14212838:16777215,roughness:1,polygonOffset:!0,polygonOffsetFactor:-1}));y.receiveShadow=!0,this.scene.add(y);let A=new De;A.setAttribute("position",new te(T,3)),A.setAttribute("uv",new te(C,2)),A.setIndex(R),A.computeVertexNormals();let F=new ct(A,new $t({map:Sd(this.renderer),roughness:.6,polygonOffset:!0,polygonOffsetFactor:-3}));F.receiveShadow=!0,this.scene.add(F)}_addObstacle(t,e,n){let s=`${Math.floor(t/this.cell)},${Math.floor(e/this.cell)}`;this.obstacles.has(s)||this.obstacles.set(s,[]),this.obstacles.get(s).push({x:t,z:e,r:n})}collide(t,e,n){let s=Math.floor(t/this.cell),r=Math.floor(e/this.cell);for(let a=-1;a<=1;a++)for(let o=-1;o<=1;o++){let c=this.obstacles.get(`${s+a},${r+o}`);if(c)for(let l of c){let h=Math.hypot(t-l.x,e-l.z);if(h<l.r+n)return{...l,d:h}}}return null}_farFromRoad(t,e,n){let{px:s,pz:r,N:a}=this.track,o=n*n;for(let c=0;c<a;c+=3)if((s[c]-t)**2+(r[c]-e)**2<o)return!1;return!0}_buildTrees(){let t=we(99),e=Math.round((this.quality==="low"?1100:2400)*this.theme.trees),n=this.flatR*1.75,s=[],r=[],a=0;for(;s.length+r.length<e&&a<e*6;){a++;let R=t()*Math.PI*2,P=Math.sqrt(t())*n,b=Math.cos(R)*P,y=Math.sin(R)*P;if(this.theme.trees<2&&this.noise(b*.004+3,y*.004)<.42&&t()<.75||Math.hypot(b-this.startPos.x,y-this.startPos.z)<90||this.theme.village&&Math.hypot(b,y)<160||this.collide(b,y,3)||!this._farFromRoad(b,y,16))continue;let A=this.heightAt(b,y);if(A>300)continue;let F=.7+t()*.8,O={x:b,y:A,z:y,sc:F,rot:t()*Math.PI*2,tint:t()};(t()<this.theme.pine?s:r).push(O),P<this.flatR&&this._addObstacle(b,y,.6*F)}let o=new re,c=new gn,l=new U,h=new U,d=new Bt,f=new pe(.18,.3,4,7);f.translate(0,2,0);let p=new $t({color:4863014,roughness:1}),g=[];for(let R=0;R<3;R++){let P=new qa(2.6-R*.6,4.2-R*.6,9);P.translate(0,3.6+R*2.4,0),g.push(P)}let x=new $t({color:2902566,roughness:.9,flatShading:!0}),m=(R,P,b,y)=>{let A=new ai(R,P,b.length);return b.forEach((F,O)=>{c.setFromAxisAngle(new U(0,1,0),F.rot),o.compose(l.set(F.x,F.y,F.z),c,h.set(F.sc,F.sc*(.9+F.tint*.3),F.sc)),A.setMatrixAt(O,o),y&&(y(F,d),A.setColorAt(O,d))}),A.castShadow=!0,A.receiveShadow=!0,this.scene.add(A),A};m(f,p,s);let u=this.theme.snowy;for(let R of g)m(R,x,s,(P,b)=>u?b.setHSL(.55,.15,1.6+P.tint*.4):b.setHSL(.3+P.tint*.06,.45,.5+P.tint*.25));let v=new pe(.2,.32,3.2,7);v.translate(0,1.6,0),m(v,p,r);let _=new Ja(2.6,1),M=we(4),T=_.attributes.position;for(let R=0;R<T.count;R++){let P=.82+M()*.36;T.setXYZ(R,T.getX(R)*P,T.getY(R)*P*.9,T.getZ(R)*P)}_.computeVertexNormals(),_.translate(0,4.6,0);let C=new $t({color:5208622,roughness:.85,flatShading:!0});m(_,C,r,(R,P)=>u?P.setHSL(.55,.1,1.5):P.setHSL(.22+R.tint*.08,.5,.55+R.tint*.25))}_buildDesert(){let t=we(55),e=[],n=[],s=this.flatR*1.6;for(let T=0;T<2600&&e.length+n.length<1100;T++){let C=t()*Math.PI*2,R=Math.sqrt(t())*s,P=Math.cos(C)*R,b=Math.sin(C)*R;if(Math.hypot(P-this.startPos.x,b-this.startPos.z)<90||!this._farFromRoad(P,b,15)||this.collide(P,b,3))continue;let y=this.heightAt(P,b),A={x:P,y,z:b,sc:.6+t()*.9,rot:t()*6.28,tint:t()};t()<.55?(e.push(A),R<this.flatR&&this._addObstacle(P,b,.5*A.sc)):(A.sc*=1.8,n.push(A),R<this.flatR&&this._addObstacle(P,b,1.4*A.sc))}let r=new re,a=new gn,o=new U,c=new U,l=new Bt,h=(T,C,R,P)=>{let b=new ai(T,C,R.length);R.forEach((y,A)=>{a.setFromAxisAngle(new U(0,1,0),y.rot),r.compose(o.set(y.x,y.y,y.z),a,c.setScalar(y.sc)),b.setMatrixAt(A,r),P&&(P(y,l),b.setColorAt(A,l))}),b.castShadow=b.receiveShadow=!0,this.scene.add(b)},d=new $t({color:5209402,roughness:.8}),f=new Xe(.35,3.2,4,10);f.translate(0,1.95,0);let p=new Xe(.22,1.1,4,8);p.translate(-.75,2.2,0);let g=new Xe(.2,.5,4,8);g.rotateZ(Math.PI/2),g.translate(-.45,1.65,0);let x=new Xe(.2,.9,4,8);x.translate(.7,2.7,0);let m=new Xe(.18,.45,4,8);m.rotateZ(Math.PI/2),m.translate(.42,2.25,0);let u=(T,C)=>C.setHSL(.28+T.tint*.05,.4,.45+T.tint*.2);for(let T of[f,p,g,x,m])h(T,d,e,u);let v=new $a(1,0),_=v.attributes.position,M=we(8);for(let T=0;T<_.count;T++)_.setXYZ(T,_.getX(T)*(.8+M()*.5),_.getY(T)*(.5+M()*.3),_.getZ(T)*(.8+M()*.5));v.computeVertexNormals(),h(v,new $t({color:11823682,roughness:.95,flatShading:!0}),n,(T,C)=>C.setHSL(.05+T.tint*.04,.45,.45+T.tint*.2))}_buildCity(){let t=we(77),{px:e,pz:n,tx:s,tz:r,N:a}=this.track,o=eh(this.renderer,!1),c=eh(this.renderer,!0),l=this.time==="night",h=this.time==="sunset",f=[13223099,12172998,14273458,10134445,14867923,9407108].map(m=>new $t({color:m,map:o,emissive:16777215,emissiveMap:c,emissiveIntensity:l?1.4:h?.5:0,roughness:.75,metalness:.1})),p=new $t({color:3816512,roughness:.9}),g=[],x=(m,u,v,_,M,T)=>{let C=Math.max(v,_)/2;if(Math.hypot(m-this.startPos.x,u-this.startPos.z)<70+C||!this._farFromRoad(m,u,_e+5+C))return;for(let F of g)if(Math.hypot(F.x-m,F.z-u)<F.hs+C+3)return;g.push({x:m,z:u,hs:C});let R=new ue(v,M,_),P=R.attributes.uv,b=[[_,M],[_,M],[v,_],[v,_],[v,M],[v,M]];for(let F=0;F<6;F++)for(let O=0;O<4;O++){let k=F*4+O;P.setXY(k,P.getX(k)*b[F][0]/16,P.getY(k)*b[F][1]/14)}let y=f[g.length%f.length],A=new ct(R,[y,y,p,p,y,y]);A.position.set(m,M/2,u),A.rotation.y=T,A.castShadow=A.receiveShadow=!0,this.scene.add(A);for(let F=-1;F<=1;F++)this._addObstacle(m+Math.sin(T)*F*_*.3,u+Math.cos(T)*F*_*.3,C*.75)};for(let m=0;m<a;m+=9)for(let u of[1,-1]){let v=12+t()*14,_=12+t()*14,M=8+Math.pow(t(),1.6)*55,T=_e+7+Math.max(v,_)/2+t()*6,C=-r[m]*u,R=s[m]*u;x(e[m]+C*T,n[m]+R*T,v,_,M,Math.atan2(s[m],r[m]));let P=T+30+t()*10;x(e[m]+C*P,n[m]+R*P,v,_,M*1.5+10,Math.atan2(s[m],r[m]))}}_buildLamps(){let{px:t,pz:e,tx:n,tz:s,N:r}=this.track,a=[];for(let g=0;g<r;g+=30){let x=g/30%2?1:-1,m=-s[g]*x,u=n[g]*x,v=t[g]+m*(_e+4.2),_=e[g]+u*(_e+4.2);a.push({x:v,z:_,nx:m,nz:u}),this._addObstacle(v,_,.25)}this.lamps=a;let o=new pe(.09,.13,8,8);o.translate(0,4,0);let c=new ue(.1,.1,2.2);c.translate(0,7.9,1);let l=new ue(.5,.18,.9);l.translate(0,7.8,2);let h=new $t({color:7041143,metalness:.8,roughness:.4}),d=new $t({color:2236962,emissive:16765066,emissiveIntensity:this.time==="night"?4:.05}),f=[new ai(o,h,a.length),new ai(c,h,a.length),new ai(l,d,a.length)],p=new re;a.forEach((g,x)=>{let m=Math.atan2(-g.nx,-g.nz);p.makeRotationY(m).setPosition(g.x,0,g.z),f.forEach(u=>u.setMatrixAt(x,p)),g.lx=g.x-g.nx*2,g.lz=g.z-g.nz*2}),f.forEach(g=>{g.castShadow=!0,this.scene.add(g)})}_buildStartArea(){let{px:t,pz:e,tx:n,tz:s}=this.track,r=0,a=-s[r],o=n[r];this.startPos=new U(t[r]-n[r]*30,0,e[r]-s[r]*30),this.startHeading=Math.atan2(n[r],s[r]);let c=Math.atan2(n[r],s[r]),l=new Ot;l.position.set(t[r],0,e[r]),l.rotation.y=c,this.scene.add(l);let h=new $t({color:2829875,metalness:.7,roughness:.35});for(let _ of[-1,1]){let M=new ct(new ue(.8,8,.8),h);M.position.set(_*(_e+1.5),4,0),M.castShadow=!0,l.add(M),this._addObstacle(t[r]+a*_*(_e+1.5),e[r]+o*_*(_e+1.5),.7)}let d=new ct(new ue(_e*2+4,1.6,.4),[h,h,h,h,new $t({map:lo(this.renderer,"START / ZIEL"),emissive:16777215,emissiveIntensity:this.time==="night"?.5:0,emissiveMap:null,roughness:.6}),new $t({map:lo(this.renderer,"MOTO SIM"),roughness:.6})]);d.position.set(0,7.4,0),d.rotation.y=Math.PI,d.castShadow=!0,l.add(d);let f=new ct(new On(_e*2,1.2),new $t({map:lo(this.renderer,""),roughness:.8,polygonOffset:!0,polygonOffsetFactor:-4}));f.rotation.x=-Math.PI/2,f.position.y=.04,l.add(f);let p=new Ot;p.position.set(t[r]+a*-(_e+16),0,e[r]+o*-(_e+16)),p.rotation.y=c,this.scene.add(p);let g=new $t({color:10986911,roughness:.9}),x=[13777450,2777810,15909424];for(let _=0;_<8;_++){let M=new ct(new ue(2,.6+_*.8,70),g);M.position.set(_*2+1,(.6+_*.8)/2,0),M.castShadow=M.receiveShadow=!0,p.add(M);let T=new ct(new ue(.6,.4,69),new $t({color:x[_%3],roughness:.6}));T.position.set(_*2+1.4,.6+_*.8+.2,0),p.add(T)}let m=new ct(new ue(20,.4,74),h);m.position.set(9,12.5,0),m.rotation.z=.08,m.castShadow=!0,p.add(m);for(let _ of[-35,0,35]){let M=new ct(new pe(.3,.3,12),h);M.position.set(17,6,_),M.castShadow=!0,p.add(M)}for(let _=-35;_<=35;_+=1){let M=t[r]+a*-(_e+16)-n[r]*_,T=e[r]+o*-(_e+16)-s[r]*_;_%3===0&&this._addObstacle(M+a*-8,T+o*-8,9)}let u=new ct(new ue(12,7,60),new $t({color:15263976,roughness:.5}));u.position.set(t[r]+a*(_e+20),3.5,e[r]+o*(_e+20)),u.rotation.y=c,u.castShadow=u.receiveShadow=!0,this.scene.add(u);let v=new ct(new ue(12.2,2,58),new $t({color:2241348,metalness:.9,roughness:.05,emissive:2241348,emissiveIntensity:this.time==="night"?1.5:0}));v.position.copy(u.position).setY(5),v.rotation.y=c,this.scene.add(v);for(let _=-28;_<=28;_+=7)this._addObstacle(u.position.x-n[r]*_,u.position.z-s[r]*_,6.5)}_buildVillage(){let t=we(31),e=[15854040,15325109,14141095,16052714,13219482],n=new $t({color:9386790,roughness:.8}),s=new $t({color:1713200,emissive:16760944,emissiveIntensity:this.time==="night"?1.2:0,roughness:.2,metalness:.4});for(let r=0;r<26;r++){let a=t()*Math.PI*2,o=20+t()*120,c=Math.cos(a)*o,l=Math.sin(a)*o;if(this.collide(c,l,9))continue;let h=7+t()*5,d=8+t()*6,f=4+t()*3,p=new Ot;p.position.set(c,0,l),p.rotation.y=t()*Math.PI;let g=new ct(new ue(h,f,d),new $t({color:e[r%e.length],roughness:.9}));g.position.y=f/2,g.castShadow=g.receiveShadow=!0,p.add(g);let x=new pe(.01,h*.75,3.2,4,1);x.rotateY(Math.PI/4);let m=new ct(x,n);m.scale.set(1,1,d/h),m.position.y=f+1.6,m.castShadow=!0,p.add(m);for(let u of[-1,1])for(let v=-1;v<=1;v++){let _=new ct(new On(1.1,1.3),s);_.position.set(u*(h/2+.02),f*.55,v*d*.28),_.rotation.y=u*Math.PI/2,p.add(_)}this.scene.add(p),this._addObstacle(c,l,Math.max(h,d)*.62)}}_buildCoins(){let{px:t,pz:e,tx:n,tz:s,N:r}=this.track,a=[];for(let d=20;d<r;d+=14){let f=Math.sin(d*.05)*(_e-2);a.push({x:t[d]-s[d]*f,z:e[d]+n[d]*f,active:!0,respawn:0})}this.coins=a;let o=new pe(.55,.55,.1,32);o.rotateX(Math.PI/2);let c=Ad(this.renderer),l=new $t({color:14723072,metalness:1,roughness:.25,emissive:6964480,emissiveIntensity:.4}),h=new $t({map:c,metalness:.9,roughness:.25,emissive:6964480,emissiveIntensity:.35,emissiveMap:c});this.coinMesh=new ai(o,[l,h,h],a.length),this.coinMesh.castShadow=!0,this.coinMesh.frustumCulled=!1,this.scene.add(this.coinMesh),this._m=new re,this._q=new gn,this._v=new U,this._s=new U,this._up=new U(0,1,0)}updateCoins(t,e,n,s){let r=0,a=this._m;for(let o=0;o<this.coins.length;o++){let c=this.coins[o];c.active?(c.x-n)**2+(c.z-s)**2<2.4*2.4&&(c.active=!1,c.respawn=45,r++):(c.respawn-=t,c.respawn<=0&&(c.active=!0));let l=c.active?1:1e-4;this._q.setFromAxisAngle(this._up,e*2.2+o),a.compose(this._v.set(c.x,1.1+Math.sin(e*3+o)*.12,c.z),this._q,this._s.set(l,l,l)),this.coinMesh.setMatrixAt(o,a)}return this.coinMesh.instanceMatrix.needsUpdate=!0,r}follow(t,e){let n=this.lightDir;if(this.sun.position.set(t+n.x*250,n.y*250,e+n.z*250),this.sun.target.position.set(t,0,e),this.lampLights.length){let s=this.lamps.map(r=>({l:r,d:(r.lx-t)**2+(r.lz-e)**2})).sort((r,a)=>r.d-a.d);this.lampLights.forEach((r,a)=>{let o=s[a].l;r.position.set(o.lx,7.4,o.lz)})}}dispose(){this.scene.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&(Array.isArray(t.material)?t.material:[t.material]).forEach(n=>{n.userData?.shared||(n.map?.dispose(),n.dispose())})}),this.disposables.forEach(t=>t.dispose())}};var fo=class{constructor(t){let e=window.AudioContext||window.webkitAudioContext;this.ctx=new e;let n=this.ctx;this.cyl=t.cylinders||2,this.mode=t.sound||"engine",this.master=n.createGain(),this.master.gain.value=0,this.master.connect(n.destination),this.master.gain.linearRampToValueAtTime(.9,n.currentTime+.6),this.o1=n.createOscillator(),this.o1.type="sawtooth",this.o2=n.createOscillator(),this.o2.type="square",this.o3=n.createOscillator(),this.o3.type="triangle",this.g1=n.createGain(),this.g1.gain.value=.5,this.g2=n.createGain(),this.g2.gain.value=.35,this.g3=n.createGain(),this.g3.gain.value=.25;let s=n.createWaveShaper(),r=new Float32Array(1024);for(let d=0;d<1024;d++){let f=d/1023*2-1;r[d]=Math.tanh(f*2.6)}s.curve=r,this.filter=n.createBiquadFilter(),this.filter.type="lowpass",this.filter.Q.value=3,this.engineGain=n.createGain(),this.engineGain.gain.value=this.mode==="engine"?.15:0,this.lfo=n.createOscillator(),this.lfo.type="square",this.lfoGain=n.createGain(),this.lfoGain.gain.value=.06,this.lfo.connect(this.lfoGain),this.lfoGain.connect(this.engineGain.gain),this.o1.connect(this.g1),this.o2.connect(this.g2),this.o3.connect(this.g3),this.g1.connect(s),this.g2.connect(s),this.g3.connect(s),s.connect(this.filter),this.filter.connect(this.engineGain),this.engineGain.connect(this.master);let a=n.sampleRate*2,o=n.createBuffer(1,a,n.sampleRate),c=o.getChannelData(0),l=0;for(let d=0;d<a;d++){let f=Math.random()*2-1;l=(l+.02*f)/1.02,c[d]=l*3.5}this.noise=n.createBufferSource(),this.noise.buffer=o,this.noise.loop=!0,this.windFilter=n.createBiquadFilter(),this.windFilter.type="bandpass",this.windFilter.frequency.value=600,this.windFilter.Q.value=.5,this.windGain=n.createGain(),this.windGain.gain.value=0,this.noise.connect(this.windFilter),this.windFilter.connect(this.windGain),this.windGain.connect(this.master),this.gravelFilter=n.createBiquadFilter(),this.gravelFilter.type="highpass",this.gravelFilter.frequency.value=1500,this.gravelGain=n.createGain(),this.gravelGain.gain.value=0,this.noise.connect(this.gravelFilter),this.gravelFilter.connect(this.gravelGain),this.gravelGain.connect(this.master),this.e1=n.createOscillator(),this.e1.type="sine",this.e2=n.createOscillator(),this.e2.type="triangle",this.eGain=n.createGain(),this.eGain.gain.value=0;let h=n.createGain();h.gain.value=.35,this.e1.connect(this.eGain),this.e2.connect(h),h.connect(this.eGain),this.eGain.connect(this.master),this.clickT=0,[this.o1,this.o2,this.o3,this.lfo,this.noise,this.e1,this.e2].forEach(d=>d.start()),this.muted=!1}update(t,e,n,s){let r=this.ctx.currentTime;if(this.mode!=="engine"){let l=this.mode==="electric";this.e1.frequency.setTargetAtTime(120+n*38,r,.05),this.e2.frequency.setTargetAtTime(240+n*76,r,.05),this.eGain.gain.setTargetAtTime(l?.03+e*.05+Math.min(.04,n*.002):0,r,.08),this.windGain.gain.setTargetAtTime(Math.min(.5,n*n*16e-5),r,.1),this.windFilter.frequency.setTargetAtTime(400+n*18,r,.1),this.gravelGain.gain.setTargetAtTime(s?Math.min(.25,n*.015):0,r,.08),!l&&e<.1&&n>2&&r>this.clickT&&(this.clickT=r+Math.max(.035,.6/n),this._tick(.012));return}let a=t/60*(this.cyl/2),o=Math.max(18,a),c=.03;this.o1.frequency.setTargetAtTime(o,r,c),this.o2.frequency.setTargetAtTime(o*.5,r,c),this.o3.frequency.setTargetAtTime(o*2.01,r,c),this.lfo.frequency.setTargetAtTime(Math.max(4,t/60/2),r,c),this.filter.frequency.setTargetAtTime(300+e*1800+t*.18,r,.05),this.engineGain.gain.setTargetAtTime(.1+e*.14,r,.05),this.windGain.gain.setTargetAtTime(Math.min(.5,n*n*12e-5),r,.1),this.windFilter.frequency.setTargetAtTime(400+n*18,r,.1),this.gravelGain.gain.setTargetAtTime(s?Math.min(.25,n*.012):0,r,.08)}coin(){let t=this.ctx,e=t.currentTime,n=t.createOscillator(),s=t.createGain();n.type="square",n.frequency.setValueAtTime(988,e),n.frequency.setValueAtTime(1319,e+.07),s.gain.setValueAtTime(.08,e),s.gain.exponentialRampToValueAtTime(.001,e+.3),n.connect(s),s.connect(this.master),n.start(e),n.stop(e+.32)}_tick(t){let e=this.ctx,n=e.currentTime,s=e.createOscillator(),r=e.createGain();s.type="square",s.frequency.value=3200,r.gain.setValueAtTime(t,n),r.gain.exponentialRampToValueAtTime(1e-4,n+.015),s.connect(r),r.connect(this.master),s.start(n),s.stop(n+.02)}beep(t){let e=this.ctx,n=e.currentTime,s=e.createOscillator(),r=e.createGain();s.type="square",s.frequency.value=t,r.gain.setValueAtTime(.1,n),r.gain.exponentialRampToValueAtTime(.001,n+(t>600?.6:.25)),s.connect(r),r.connect(this.master),s.start(n),s.stop(n+.65)}crash(){let t=this.ctx,e=t.currentTime,n=t.createBufferSource();n.buffer=this.noise.buffer;let s=t.createGain();s.gain.setValueAtTime(.9,e),s.gain.exponentialRampToValueAtTime(.001,e+.8);let r=t.createBiquadFilter();r.type="lowpass",r.frequency.value=900,n.connect(r),r.connect(s),s.connect(this.master),n.start(e),n.stop(e+.85)}setMuted(t){this.muted=t,this.master.gain.setTargetAtTime(t?0:.9,this.ctx.currentTime,.05)}stop(){try{this.ctx.close()}catch{}}};var Gn=9.81,ne=i=>document.getElementById(i),K_=["Blitz-Bernd","Turbo-Tina","Kurven-Kalle","Rasante Rita","Drift-Dieter","Speedy Sven","Nitro-Nina","Vollgas-Volker","Pedal-Paula","Zack-Zoe"],j_=[600,350,200];function nh(i,t){let e=Xs(i),n=new Ot,s=new Ot,r=new Ot,a=!!e.isCar;if(a||(r.position.z=-e.dims.W/2,e.group.position.z=e.dims.W/2),n.add(s),s.add(r),r.add(e.group),t){let o=new Ai(16773590,a?320:220,90,.45,.45,1.4),c=new ce;c.position.set(0,-2.2,20),e.headlightAnchor.add(o,c),o.target=c}return{spec:i,model:e,root:n,leanG:s,pitchG:r,isCar:a}}function ih(i,t,e,n,s,r,a,o,c,l){i.root.position.set(t,0,e),i.root.rotation.y=n,i.leanG.rotation.z=s,i.pitchG.rotation.x=-r;let h=i.model;if(i.isCar){for(let d of h.wheels)d.mesh.rotation.x+=o*c/d.R;for(let d of h.steerGroups)d.rotation.y=-a}else h.steer.rotation.y=-a,h.frontWheel.rotation.x+=o*c/h.dims.Rf,h.rearWheel.rotation.x+=o*c/h.dims.Rr,h.animate?.(c,o,l)}function Pd(i,t="#ffffff"){let e=document.createElement("canvas");e.width=512,e.height=96;let n=e.getContext("2d");n.font="bold 54px Segoe UI, Arial, sans-serif";let s=Math.min(500,n.measureText(i).width+50);n.fillStyle="rgba(10,12,18,0.72)",n.beginPath(),n.roundRect((512-s)/2,10,s,76,38),n.fill(),n.fillStyle=t,n.textAlign="center",n.textBaseline="middle",n.fillText(i,256,50);let r=new wi(e);r.colorSpace=Ce;let a=new za(new Er({map:r,depthWrite:!1,transparent:!0,fog:!1}));return a.scale.set(2.6,.49,1),a.renderOrder=10,a}var po=class{constructor(t,e,n,s){this.renderer=t,this.spec=e,this.settings=n,this.cb=s,this.night=n.time==="night",this.world=new uo(t,n.time,n.quality,n.track),this.trackId=this.world.trackId,this.scene=this.world.scene,this.camera=new Le(62,innerWidth/innerHeight,.1,25e3),t.toneMappingExposure=this.world.exposure,this.rig=nh(e,this.night),this.model=this.rig.model,this.isCar=this.rig.isCar,this.root=this.rig.root,this.leanG=this.rig.leanG,this.pitchG=this.rig.pitchG,this.scene.add(this.root),this.night&&this.model.headlightAnchor.add(new Ri(16769712,4,6,2));let r=io(e);this.phys={...r,gearTop:Array.from({length:e.gears},(a,o)=>r.vmax*1.02*Math.pow((o+1)/e.gears,.75)),maxLean:(e.lean||45)*Math.PI/180,leanRate:Rn(7.5-e.kg/70,2.4,6.5)},this.state={x:0,z:0,heading:0,v:0,lean:0,steer:0,pitch:0,pitchV:0,rpm:1200,gear:1,shiftT:0,throttle:0,idx:0,lateral:0,offroad:!1,crashT:0,acc:0,yaw:0},this.resetToTrack(!0),this.input={gas:0,brake:0,steer:0,rear:0,wheelie:0},this.keys=new Set,this.camMode=n.camera??0,this.camPos=new U,this.camInit=!1,this.fov=62,this.earned=0,this.distance=0,this.distAcc=0,this.speedAcc=0,this.wheelieAcc=0,this.lap={start:null,best:n.bestLap??1/0,cps:new Set,count:0,last:1/0},this.time=0,this.paused=!1,this.topSpeed=0,this.locked=!1,this.bots=[],this.remotes=new Map,this.race=null;try{this.audio=new fo(e),n.muted&&this.audio.setMuted(!0)}catch{this.audio=null}this._bindInput(),this._buildMinimap(),this._hudTick=0,ne("hud-bike").textContent=e.name,ne("hud-best").textContent=Bn(this.lap.best),ne("hud-race").classList.add("hidden"),ne("race-results").classList.add("hidden"),ne("hud-countdown").textContent="",n.mode==="race"?this.startRace({laps:n.laps||3,bots:n.bots??5}):this.toast(`${this.world.def.name}: Fahr los! Sammle M\xFCnzen \u{1FA99} und fahr schnelle Runden.`,3500)}gridPos(t){let e=this.world.track,n=Math.floor(t/2),s=t%2?1:-1,r=12+n*11,a=(e.N-Math.round(r/(e.length/e.N)))%e.N,o=s*3;return{x:e.px[a]-e.tz[a]*o,z:e.pz[a]+e.tx[a]*o,h:Math.atan2(e.tx[a],e.tz[a]),idx:a,D:-r,lat:o}}resetToTrack(t=!1){let e=this.world,n=this.state,s=e.track;if(t)n.x=e.startPos.x,n.z=e.startPos.z,n.heading=e.startHeading,n.idx=s.N-15;else{let r=e.nearest(n.x,n.z,n.idx);n.x=s.px[r.index],n.z=s.pz[r.index],n.heading=Math.atan2(s.tx[r.index],s.tz[r.index]),n.idx=r.index}n.v=0,n.lean=0,n.pitch=0,n.pitchV=0,n.gear=1,n.steer=0,n.yaw=0}startRace({laps:t=3,bots:e=0,slot:n=null,total:s=null,raceId:r=null,online:a=!1}){for(let p of this.bots)this.scene.remove(p.rig.root);this.bots=[];let o=n??e,c=this.gridPos(o),l=this.state;l.x=c.x,l.z=c.z,l.heading=c.h,l.idx=c.idx,l.v=0,l.lean=0,l.pitch=0,l.crashT=0,this.prevIdx=c.idx,this.lap.start=null,this.lap.cps.clear(),this.lap.count=0,this.lap.last=1/0,this.camInit=!1;let h=we(Date.now()&65535),d=Me.filter(p=>p.type===this.spec.type&&p.id!==this.spec.id).sort((p,g)=>Math.abs(p.ps-this.spec.ps)-Math.abs(g.ps-this.spec.ps)).slice(0,14),f=K_.slice().sort(()=>h()-.5);for(let p=0;p<e;p++){let g=d[Math.floor(h()*d.length)]||this.spec,x=this.gridPos(p),m=nh(g,!1),u=Pd(f[p%f.length]);u.position.y=m.isCar?2.3:2.4,m.root.add(u),this.scene.add(m.root),this.bots.push({name:f[p%f.length],spec:g,rig:m,phys:io(g),D:x.D,lat:x.lat,laneT:x.lat,v:0,skill:.88+h()*.1,finished:null,steer:0,lean:0,x:x.x,z:x.z,h:x.h})}this.race={laps:t,phase:"countdown",countdown:4.2,t0:null,finished:null,place:null,online:a,raceId:r,total:s??e+1,paid:!1},this.locked=!0,ne("hud-race").classList.remove("hidden"),ne("race-results").classList.add("hidden"),this.toast(`\u{1F3C1} Rennen: ${t} Runden \u2013 mach dich bereit!`,2500)}_raceUpdate(t){let e=this.race;if(e){if(e.phase==="countdown"){e.countdown-=t;let n=Math.ceil(e.countdown-.2),s=ne("hud-countdown"),r=n>3?"":n>0?String(n):"LOS!";s.textContent!==r&&(s.textContent=r,s.classList.remove("pop"),s.offsetWidth,s.classList.add("pop"),r&&this.audio?.beep(n>0?440:880)),e.countdown<=.2&&(e.phase="running",e.t0=this.time,this.locked=!1);return}if(e.phase==="running"&&e.countdown>-1&&(e.countdown-=t,e.countdown<=-1&&(ne("hud-countdown").textContent="")),e.finished===null&&this.lap.count>=e.laps){e.finished=this.time-e.t0;let n=this.standings();e.place=n.findIndex(r=>r.me)+1;let s=j_[e.place-1]??100;if(!e.paid){e.paid=!0;let r=this.addCoins(e.total>1?s:100);this.toast(`\u{1F3C6} Platz ${e.place}! +${He(r)} \u{1FA99}`,4e3)}this.cb.onRaceFinished?.({place:e.place,time:e.finished,total:n.length}),this._showResults()}e.finished!==null&&this._showResults(!0)}}myProgress(){let t=this.world.track,e=t.s[this.state.idx];return this.lap.start===null?e-t.length:this.lap.count*t.length+e}standings(){let t=this.race,e=this.world.track.length,n=[{name:this.cb.playerName?.()||"Du",me:!0,prog:this.myProgress(),fin:t?.finished??null}];for(let s of this.bots)n.push({name:s.name,prog:s.D,fin:s.finished});for(let s of this.remotes.values())t?.online&&s.data.raceId===t.raceId&&n.push({name:s.name,prog:s.data.prog??-e,fin:s.data.fin??null});return n.sort((s,r)=>s.fin!==null&&r.fin!==null?s.fin-r.fin:s.fin!==null?-1:r.fin!==null?1:r.prog-s.prog),n}_showResults(t=!1){let e=ne("race-results");if(t||e.classList.remove("hidden"),t&&(this._resT=(this._resT||0)+1)%15)return;let n=this.standings();ne("race-results-list").innerHTML=n.map((s,r)=>`<div class="rr ${s.me?"me":""}"><span>${r+1}.</span><b></b><em>${s.fin!==null?Bn(s.fin):"f\xE4hrt noch \u2026"}</em></div>`).join(""),[...ne("race-results-list").querySelectorAll("b")].forEach((s,r)=>{s.textContent=n[r].name}),ne("race-results-title").textContent=this.race.place?`Platz ${this.race.place} von ${n.length}`:"Ergebnis"}_bots(t){if(!this.bots.length)return;let e=this.world.track,n=e.length,s=e.N,r=this.race,a=r&&r.phase!=="countdown";for(let o of this.bots){let c=o.phys,l=o.spec,d=(o.D%n+n)%n/n*s,f=Math.floor(d)%s,p=(f+1)%s,g=d-Math.floor(d),x=Math.ceil((o.v*1.6+25)/(n/s)),m=1e-4;for(let A=0;A<x;A+=2)m=Math.max(m,Math.abs(e.curv[(f+A)%s]));let u=Math.min(l.grip*this.world.gripMul,l.type==="car"?9:Math.tan((l.lean||45)*Math.PI/180))*.9*o.skill,v=Math.sqrt(u*Gn/m),_=Math.min(c.vmax*o.skill,v);o.finished!==null&&(_*=.6),a||(_=0);let M;o.v<_?M=Math.min(c.P/(c.m*Math.max(o.v,3)),l.grip*Gn*.7)-.6*c.cda*o.v*o.v/c.m:M=-Math.min(l.brake*.85,(o.v-_)*3+.5),o.v=Math.max(0,o.v+M*t),o.D+=o.v*t,r&&o.finished===null&&o.D>=r.laps*n&&(o.finished=this.time-r.t0),Math.random()<t*.15&&(o.laneT=(Math.random()-.5)*(_e*1.1)),o.lat=Te(o.lat,o.laneT,.6,t);let T=e.px[f]+(e.px[p]-e.px[f])*g,C=e.pz[f]+(e.pz[p]-e.pz[f])*g,R=e.tx[f]+(e.tx[p]-e.tx[f])*g,P=e.tz[f]+(e.tz[p]-e.tz[f])*g;o.x=T-P*o.lat,o.z=C+R*o.lat,o.h=Math.atan2(R,P);let b=e.curv[f],y=o.rig.isCar?-Rn(o.v*o.v*b/Gn,-1,1)*.05:Math.atan(o.v*o.v*b/Gn);o.lean=Te(o.lean,y,6,t),o.steer=Te(o.steer,Rn(b*(o.rig.isCar?3:1.5),-.5,.5),6,t),ih(o.rig,o.x,o.z,o.h,o.lean,0,o.steer,o.v,t,_>o.v?1:0)}}setRemotes(t){let e=new Set;for(let n of t){if(n.trk!==this.trackId||n.st!=="ride")continue;let s=Me[n.v];if(!s)continue;e.add(n.peer);let r=this.remotes.get(n.peer);if(r&&r.spec.id!==s.id&&(this.scene.remove(r.rig.root),r.rig.model.dispose(),r=null),!r){let a=nh(s,!1),o=Pd(n.name,"#ffd34d");o.position.y=a.isCar?2.3:2.4,a.root.add(o),this.scene.add(a.root),r={peer:n.peer,spec:s,rig:a,name:n.name,x:n.x,z:n.z,h:n.h,lean:0,data:n,recv:performance.now()},this.remotes.set(n.peer,r)}r.data!==n&&(r.data=n,r.recv=performance.now()),r.name=n.name}for(let[n,s]of this.remotes)e.has(n)||(this.scene.remove(s.rig.root),s.rig.model.dispose(),this.remotes.delete(n))}_remotes(t){let e=performance.now();for(let n of this.remotes.values()){let s=n.data,r=Math.min(.5,(e-n.recv)/1e3),a=s.x+Math.sin(s.h)*s.s*r,o=s.z+Math.cos(s.h)*s.s*r;Math.hypot(a-n.x,o-n.z)>30&&(n.x=a,n.z=o,n.h=s.h),n.x=Te(n.x,a,12,t),n.z=Te(n.z,o,12,t);let c=s.h-n.h;for(;c>Math.PI;)c-=2*Math.PI;for(;c<-Math.PI;)c+=2*Math.PI;n.h+=c*Math.min(1,t*12),n.lean=Te(n.lean,s.l||0,10,t),ih(n.rig,n.x,n.z,n.h,n.lean,s.p||0,s.st2||0,s.s||0,t,1)}}publicState(){let t=this.state,e=this.race,n=s=>Math.round(s*100)/100;return{x:n(t.x),z:n(t.z),h:n(t.heading),l:n(this.leanG.rotation.z),p:n(t.pitch),s:n(t.v),st2:n(t.steer),trk:this.trackId,prog:Math.round(this.myProgress()),raceId:e?.online?e.raceId:null,fin:e?.online&&e.finished!==null?n(e.finished):null}}_bindInput(){this._kd=t=>{["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(t.code)&&t.preventDefault(),!t.repeat&&t.target?.tagName!=="INPUT"&&(this.keys.add(t.code),t.code==="KeyC"&&this.cycleCamera(),t.code==="KeyR"&&!this.locked&&(this.resetToTrack(),this.toast("Zur\xFCck auf die Strecke")),t.code==="KeyM"&&this.toggleMute(),(t.code==="Escape"||t.code==="KeyP")&&this.cb.onPause?.())},this._ku=t=>this.keys.delete(t.code),addEventListener("keydown",this._kd),addEventListener("keyup",this._ku),this._blur=()=>this.keys.clear(),addEventListener("blur",this._blur),this.touch={},this._touchHandlers=[],document.querySelectorAll("[data-touch]").forEach(t=>{let e=t.dataset.touch,n=r=>{r.preventDefault(),this.touch[e]=1,t.classList.add("on")},s=r=>{r.preventDefault(),this.touch[e]=0,t.classList.remove("on")};t.addEventListener("pointerdown",n),t.addEventListener("pointerup",s),t.addEventListener("pointerleave",s),t.addEventListener("pointercancel",s),this._touchHandlers.push([t,n,s])})}_readInput(t){let e=this.keys,n=this.touch,s=e.has("KeyW")||e.has("ArrowUp")||n.gas?1:0,r=e.has("KeyS")||e.has("ArrowDown")||n.brake?1:0,a=(e.has("KeyD")||e.has("ArrowRight")||n.right?1:0)-(e.has("KeyA")||e.has("ArrowLeft")||n.left?1:0),o=e.has("Space")?1:0,c=e.has("ShiftLeft")||e.has("ShiftRight")||n.wheelie?1:0,l=navigator.getGamepads?.()[0];if(l){let d=l.axes[0]||0;Math.abs(d)>.12&&(a=d),s=Math.max(s,l.buttons[7]?.value||0,l.buttons[0]?.pressed?1:0),r=Math.max(r,l.buttons[6]?.value||0),l.buttons[1]?.pressed&&(o=1),l.buttons[5]?.pressed&&(c=1)}this.locked&&(s=0,r=1,a=0);let h=this.input;h.gas=Te(h.gas,s,10,t),h.brake=Te(h.brake,r,12,t),h.steer=Te(h.steer,a,a===0?7:this.isCar?3.5:4.5,t),h.rear=o,h.wheelie=c}cycleCamera(){this.camMode=(this.camMode+1)%3,this.cb.onSetting?.("camera",this.camMode),this.toast(["Kamera: Verfolger","Kamera: Nah",this.isCar?"Kamera: Cockpit":"Kamera: Helm"][this.camMode])}toggleMute(){this.audio&&(this.audio.setMuted(!this.audio.muted),this.cb.onSetting?.("muted",this.audio.muted),this.toast(this.audio.muted?"Ton aus":"Ton an"))}_physics(t){let e=this.state,n=this.phys,s=this.input,r=this.spec,a=this.world;e.crashT>0&&(e.crashT-=t,e.v=Te(e.v,0,3,t),e.crashT<=0&&this.resetToTrack(),s.gas=0);let o=a.nearest(e.x,e.z,e.idx);e.idx=o.index,e.lateral=o.lateral,e.offroad=o.dist>_e+1.1;let c=e.offroad?.55+r.offroad*.45:1-r.offroad*.12,l=r.grip*c*a.gripMul;e.shiftT=Math.max(0,e.shiftT-t);let h=e.v,d=e.shiftT>0?.1:s.gas;e.throttle=d;let f=0;h>=-.1&&(f+=Math.min(n.P*d/Math.max(h,2.5),l*Gn*n.m*n.tractionShare));let p=e.offroad?(1-r.offroad)*.09+.02:0;f-=Math.sign(h)*(.5*1.2*n.cda*h*h+(n.crr+p)*n.m*Gn),d<.05&&(f-=Math.sign(h)*n.m*(r.type==="bicycle"?.05:.55));let g=s.brake*r.brake*Math.min(1,l)+s.rear*(this.isCar?3:4.2),x=f/n.m;if(h>.2?x-=g:s.brake>.5&&s.gas<.1&&!this.locked?x=(-(this.isCar?5:2.2)-h)*2:h<0&&s.brake<.5&&(x=-h*3),e.offroad){let y=(55+r.offroad*110)/3.6*(r.type==="bicycle"?.5:1);e.v>y&&(x=Math.min(x,-(2+(e.v-y)*.35)*(1-r.offroad*.5)))}e.acc=Te(e.acc,x,4,t),e.v+=x*t,s.brake>.5&&s.gas<.1?e.v=Math.max(e.v,this.isCar?-5:-2.2):e.v<0&&h>=0&&(e.v=0),this.locked&&(e.v=0);let m=n.gearTop,u=r.classId==="cruiser"||r.classId==="chopper"?900:1100;if(r.gears===1){e.gear=1;let y=u+(r.redline-u)*Rn(.3+Math.abs(e.v)/n.vmax*.6+d*.15,0,1);e.rpm=Te(e.rpm,y,6,t)}else{e.gear<r.gears&&e.v>m[e.gear-1]*.96?(e.gear++,e.shiftT=this.isCar?.15:.12):e.gear>1&&e.v<m[e.gear-2]*.62&&(e.gear--,e.shiftT=.08);let y=Rn(Math.abs(e.v)/m[e.gear-1],0,1.02),A=u+(r.redline-u)*y;e.gear===1&&e.v<4&&(A=Math.max(A,u+d*(r.redline-u)*.45)),e.rpm=Te(e.rpm,A,14,t)}let v=Math.abs(e.v);if(this.isCar){let y=.6/(1+v*v/300);e.steer=Te(e.steer,s.steer*y,8,t);let A=e.v*Math.tan(e.steer)/this.model.dims.W,F=l*Gn*(s.rear?.75:1)/Math.max(v,1),O=Math.abs(A)>F;O&&(A=Math.sign(A)*F),s.rear&&v>8&&(A*=1.35),e.yaw=Te(e.yaw,A,9,t),e.heading-=e.yaw*t;let k=e.v*e.yaw;e.lean=Te(e.lean,Rn(-k/Gn,-1.2,1.2)*.06,6,t),e.pitch=Te(e.pitch,Rn(e.acc/Gn,-1,1)*.025,6,t),e.drift=O||s.rear&&v>8}else{let y=Math.atan(l*1.05),A=Math.min(n.maxLean,y)*Cn(.5,9,v);e.lean=Te(e.lean,s.steer*A,n.leanRate,t);let F=Gn*Math.tan(e.lean)/Math.max(v,3),O=s.steer*.55*(1-Cn(2,12,v)),k=e.v*Math.tan(O)/this.model.dims.W;e.heading-=(F*Cn(.5,6,v)+k)*t,e.steer=Te(e.steer,O+s.steer*.05,10,t);let K=r.ps/(r.kg+80),V=(K>.12||r.style==="bmx"||r.style==="mtb")&&e.v>1&&e.v<n.vmax*.8,W=-6*e.pitch-2.6*e.pitchV;s.wheelie&&s.gas>.5&&V&&(W+=9*Math.min(1.6,Math.max(K*2.2,.75))),s.brake>.5&&(W-=6),e.pitchV+=W*t,e.pitch+=e.pitchV*t,e.pitch<0&&(e.pitch=0,e.pitchV=Math.max(0,e.pitchV)),e.pitch>.95&&(e.pitch=.95,e.pitchV=Math.min(0,e.pitchV)),e.offroad&&v>16&&Math.abs(e.lean)>y*.98&&r.offroad<.5&&Math.random()<t*.6&&this.crash()}let _=Math.sin(e.heading),M=Math.cos(e.heading),T=e.x+_*e.v*t,C=e.z+M*e.v*t,R=this.isCar?1.1:.6,P=a.collide(T,C,R);if(P)if(Math.abs(e.v)>9)this.crash();else{e.v*=-.25;let y=e.x-P.x,A=e.z-P.z,F=Math.hypot(y,A)||1;e.x=P.x+y/F*(P.r+R+.02),e.z=P.z+A/F*(P.r+R+.02)}else e.x=T,e.z=C;let b=Math.hypot(e.x,e.z);b>a.worldR&&(e.x*=a.worldR/b,e.z*=a.worldR/b,e.v*=.5,this.toast("Ende der Welt \u2013 dreh um!")),this.distance+=Math.abs(e.v)*t,this.topSpeed=Math.max(this.topSpeed,e.v*3.6)}crash(){this.state.crashT>0||(this.state.crashT=this.isCar?1.2:1.6,this.state.v*=this.isCar?-.15:.3,this.audio?.crash(),this.toast(this.isCar?"\u{1F4A5} Crash! Zur\xFCck auf die Strecke \u2026":"\u{1F4A5} Sturz! Zur\xFCck auf die Strecke \u2026",1600))}_scoring(t){let e=this.state,n=this.world,s=n.updateCoins(t,this.time,e.x,e.z);if(s){let o=this.addCoins(s*10);this.audio?.coin(),this.popup(`+${o} \u{1FA99}`)}e.crashT<=0&&(this.distAcc+=Math.abs(e.v)*t,this.distAcc>=100&&(this.distAcc-=100,this.addCoins(2)),e.v*3.6>150&&(this.speedAcc+=t*(e.v*3.6>250?2:1),this.speedAcc>=1&&(this.speedAcc-=1,this.addCoins(1))),e.pitch>.22&&(this.wheelieAcc+=t,this.wheelieAcc>=1&&(this.wheelieAcc-=1,this.popup(`Wheelie! +${this.addCoins(3)} \u{1FA99}`))),this.isCar&&e.drift&&Math.abs(e.v)>12&&(this.wheelieAcc+=t,this.wheelieAcc>=1&&(this.wheelieAcc-=1,this.popup(`Drift! +${this.addCoins(3)} \u{1FA99}`))));let r=n.track.N,a=Math.floor(e.idx/r*4);if(this.lap.start!==null&&a>0&&this.lap.cps.add(a),this.prevIdx!==void 0&&this.prevIdx>r*.9&&e.idx<r*.1&&e.v>0){if(this.lap.start!==null&&this.lap.cps.size>=3){let c=this.time-this.lap.start;this.lap.count++,this.lap.last=c;let l=150,h=`Runde ${this.lap.count}: ${Bn(c)}`;c<this.lap.best&&(this.lap.best=c,l+=250,h+=" \u2013 Bestzeit!",this.cb.onBestLap?.(c,this.trackId)),l=this.addCoins(l),this.toast(`\u{1F3C1} ${h}  +${l} \u{1FA99}`,3e3)}(this.lap.start===null||this.lap.cps.size>=3)&&(this.lap.start=this.time,this.lap.cps.clear())}this.prevIdx=e.idx}addCoins(t){return t=Math.round(t*(this.settings.coinMult||1)),this.earned+=t,this.cb.onCoins?.(t),t}_camera(t){let e=this.state,n=this.camera,s=Math.sin(e.heading),r=Math.cos(e.heading),a=Rn(Math.abs(e.v)/70,0,1);this.fov=Te(this.fov,(this.camMode===2?70:60)+a*16,3,t),n.fov=this.fov,n.updateProjectionMatrix();let o=this.model.riderHead;if(this.camMode===2&&o){this.root.updateMatrixWorld(!0);let m=new U(0,this.isCar?.02:.05,this.isCar?.05:.1);o.localToWorld(m),n.position.copy(m),n.rotation.set(-.08+e.pitch*.8,e.heading+Math.PI,e.lean*(this.isCar?.5:.75),"YXZ"),o.visible=!1;return}o&&(o.visible=!0);let c=this.isCar?this.model.dims.L||4.5:0,l=this.camMode===0?(this.isCar?4+c:5.6)+a*1.4:(this.isCar?2.5+c*.75:3.6)+a*.6,h=this.camMode===0?this.isCar?2.7:2.1:this.isCar?2:1.55,d=new U(e.x-s*l,h,e.z-r*l);this.camInit||(this.camPos.copy(d),this.camInit=!0),this.camPos.x=Te(this.camPos.x,d.x,6,t),this.camPos.z=Te(this.camPos.z,d.z,6,t),this.camPos.y=Te(this.camPos.y,d.y,4,t);let f=this.camPos.x-e.x,p=this.camPos.z-e.z,g=Math.hypot(f,p);g>l*1.3&&(this.camPos.x=e.x+f/g*l*1.3,this.camPos.z=e.z+p/g*l*1.3),n.position.copy(this.camPos);let x=(e.offroad?.03*(1-this.spec.offroad*.7)*Math.min(1,Math.abs(e.v)/15):0)+a*a*.006;n.position.x+=(Math.random()-.5)*x,n.position.y+=(Math.random()-.5)*x,n.lookAt(e.x+s*2.5,(this.isCar?1.1:.95)+e.pitch*.6,e.z+r*2.5),this.isCar||n.rotateZ(e.lean*.18)}_visual(t){let e=this.state;ih(this.rig,e.x,e.z,e.heading,e.lean,e.pitch,e.steer,e.v,t,e.throttle),e.offroad&&Math.abs(e.v)>2&&(this.root.position.y=Math.sin(this.time*40)*.012*(1-this.spec.offroad*.6)),e.crashT>0&&!this.isCar&&(this.leanG.rotation.z=Math.sign(e.lean||1)*Math.min(1.25,(1.6-e.crashT)*3)),this.world.follow(e.x+Math.sin(e.heading)*20,e.z+Math.cos(e.heading)*20)}_hud(t){if(this._hudTick+=t,this._hudTick<1/20)return;this._hudTick=0;let e=this.state,n=this.spec,s=Math.abs(e.v)*3.6;ne("hud-speed").textContent=Math.round(s);let r=n.electric||n.type==="bicycle";ne("hud-gear").textContent=e.v<-.3?"R":n.type==="bicycle"&&!n.electric?"\u{1F6B2}":r?"E":n.gears===1?"A":s<2&&e.throttle<.05?"N":e.gear;let a=r?e.throttle:Rn(e.rpm/n.redline,0,1);if(ne("hud-rpm-fill").style.width=(a*100).toFixed(1)+"%",ne("hud-rpm-fill").classList.toggle("red",a>.9),ne("hud-rpm").textContent=r?Math.round(e.throttle*100)+" %":Math.round(e.rpm/100)*100+" U/min",ne("hud-coins").textContent="+"+He(this.earned),ne("hud-lap").textContent=this.lap.start!==null?Bn(this.time-this.lap.start):"--:--.---",ne("hud-best").textContent=Bn(this.lap.best),ne("hud-last").textContent=Bn(this.lap.last),ne("hud-dist").textContent=(this.distance/1e3).toFixed(2)+" km",ne("hud-lean").textContent=this.isCar?e.drift?"Drift!":"\u2013":Math.round(Math.abs(e.lean)*180/Math.PI)+"\xB0",ne("hud-lean-label").textContent=this.isCar?"Grip":"Schr\xE4glage",ne("hud-surface").textContent=e.offroad?"Gel\xE4nde":"Asphalt",ne("hud-surface").classList.toggle("warn",e.offroad),this.race){let o=this.standings(),c=o.findIndex(h=>h.me);ne("hud-pos").textContent=`${c+1}/${o.length}`,ne("hud-racelap").textContent=`${Math.min(this.race.laps,this.lap.count+(this.lap.start!==null?1:0))}/${this.race.laps}`;let l=ne("hud-standings");l.innerHTML=o.slice(0,8).map((h,d)=>`<div class="${h.me?"me":""}"><span>${d+1}</span><b></b>${h.fin!==null?"\u{1F3C1}":""}</div>`).join(""),[...l.querySelectorAll("b")].forEach((h,d)=>{h.textContent=o[d].name})}this._drawMinimap()}_buildMinimap(){let e=ne("minimap").width,n=this.world.track,s=1/0,r=-1/0,a=1/0,o=-1/0;for(let x=0;x<n.N;x++)s=Math.min(s,n.px[x]),r=Math.max(r,n.px[x]),a=Math.min(a,n.pz[x]),o=Math.max(o,n.pz[x]);let c=16,l=(e-c*2)/Math.max(r-s,o-a);this.mm={sc:l,ox:c-s*l+(e-c*2-(r-s)*l)/2,oz:c-a*l+(e-c*2-(o-a)*l)/2};let h=document.createElement("canvas");h.width=h.height=e;let d=h.getContext("2d");d.lineJoin="round";let f=()=>{d.beginPath();for(let x=0;x<=n.N;x++){let m=x%n.N,u=n.px[m]*l+this.mm.ox,v=n.pz[m]*l+this.mm.oz;x?d.lineTo(u,v):d.moveTo(u,v)}};f(),d.strokeStyle="rgba(0,0,0,0.6)",d.lineWidth=8,d.stroke(),f(),d.strokeStyle="#e8e8e8",d.lineWidth=4,d.stroke();let p=n.px[0]*l+this.mm.ox,g=n.pz[0]*l+this.mm.oz;d.fillStyle="#ff6a1a",d.fillRect(p-4,g-4,8,8),this.mmBg=h}_drawMinimap(){let t=ne("minimap"),e=t.getContext("2d"),n=this.state,s=this.mm;e.clearRect(0,0,t.width,t.height),e.drawImage(this.mmBg,0,0),e.fillStyle="#f5c300";for(let c of this.world.coins)c.active&&e.fillRect(c.x*s.sc+s.ox-1,c.z*s.sc+s.oz-1,2,2);let r=(c,l,h)=>{e.fillStyle=h,e.beginPath(),e.arc(c*s.sc+s.ox,l*s.sc+s.oz,4,0,7),e.fill(),e.strokeStyle="#000",e.lineWidth=1,e.stroke()};for(let c of this.bots)r(c.x,c.z,"#4da3ff");for(let c of this.remotes.values())r(c.x,c.z,"#ffd34d");let a=n.x*s.sc+s.ox,o=n.z*s.sc+s.oz;e.save(),e.translate(a,o),e.rotate(-n.heading+Math.PI),e.fillStyle="#ff3b30",e.strokeStyle="#fff",e.lineWidth=1.5,e.beginPath(),e.moveTo(0,-8),e.lineTo(5.5,6),e.lineTo(0,3),e.lineTo(-5.5,6),e.closePath(),e.fill(),e.stroke(),e.restore()}toast(t,e=1800){let n=ne("hud-toast");n.textContent=t,n.classList.add("show"),clearTimeout(this._toastT),this._toastT=setTimeout(()=>n.classList.remove("show"),e)}popup(t){let e=document.createElement("div");e.className="coin-pop",e.textContent=t,ne("hud").appendChild(e),setTimeout(()=>e.remove(),1100)}update(t){if(this.paused){this.audio?.update(this.state.rpm*.5,0,0,!1);return}this.time+=t,this._readInput(t);let e=Math.ceil(t/(1/120));for(let n=0;n<e;n++)this._physics(t/e);this._raceUpdate(t),this._scoring(t),this._visual(t),this._bots(t),this._remotes(t),this._camera(t),this._hud(t),this.audio?.update(this.state.rpm,this.state.throttle,Math.abs(this.state.v),this.state.offroad)}render(){this.renderer.render(this.scene,this.camera)}resize(t,e){this.camera.aspect=t/e,this.camera.updateProjectionMatrix()}summary(){return{earned:this.earned,distance:this.distance,laps:this.lap.count,best:this.lap.best,topSpeed:this.topSpeed,race:this.race&&this.race.place?{place:this.race.place,total:this.standings().length}:null}}dispose(){removeEventListener("keydown",this._kd),removeEventListener("keyup",this._ku),removeEventListener("blur",this._blur),this._touchHandlers.forEach(([t,e,n])=>{t.removeEventListener("pointerdown",e),t.removeEventListener("pointerup",n),t.removeEventListener("pointerleave",n),t.removeEventListener("pointercancel",n),t.classList.remove("on")}),clearTimeout(this._toastT),ne("hud-countdown").textContent="",this.audio?.stop(),this.world.dispose()}};var oi,ji,$s,Ur=new Map,sh=[],rh=!1;function Q_(){oi=new Ns({antialias:!0,alpha:!0,preserveDrawingBuffer:!0}),oi.setSize(360,225,!1),oi.setPixelRatio(1),oi.toneMapping=Pr,oi.outputColorSpace=Ce,ji=new Tn;let i=new zn(oi);ji.environment=i.fromScene(new Gs,.04).texture,ji.environmentIntensity=.8;let t=new zs(16777215,2.2);t.position.set(3,5,4),ji.add(t,new Ti(16777215,3355443,.6)),$s=new Le(30,360/225,.1,50),$s.position.set(3.6,1.45,3.2),$s.lookAt(0,.62,0)}function Ld(i,t){if(Ur.has(i.id)){t(Ur.get(i.id));return}sh.push({spec:i,cb:t}),rh||(rh=!0,setTimeout(ah,30))}function ah(){if(!sh.length){rh=!1;return}oi||Q_();let{spec:i,cb:t}=sh.shift();if(Ur.has(i.id)){t(Ur.get(i.id)),setTimeout(ah,0);return}let e=Xs(i,{rider:!1});e.group.rotation.y=-.15;let n=new un().setFromObject(e.group),s=n.getCenter(new U);e.group.position.x-=s.x*.5,e.group.position.z-=s.z;let r=n.getSize(new U),a=Math.max(1,Math.max(r.z,r.y*1.6)/2.2);$s.position.set(3.6*a,1.45*a,3.2*a),$s.lookAt(0,r.y*.45,0),ji.add(e.group),oi.render(ji,$s);let o=oi.domElement.toDataURL("image/png");ji.remove(e.group),e.dispose(),Ur.set(i.id,o),t(o),setTimeout(ah,16)}var Dd="motosim.v1";function tv(){try{return JSON.parse(localStorage.getItem(Dd))||{users:{},session:null}}catch{return{users:{},session:null}}}var Fe=tv();function Zs(){try{localStorage.setItem(Dd,JSON.stringify(Fe))}catch{}}async function ev(i,t){let e=new TextEncoder().encode(t+":"+i);if(crypto?.subtle){let r=await crypto.subtle.digest("SHA-256",e);return[...new Uint8Array(r)].map(a=>a.toString(16).padStart(2,"0")).join("")}let n=3735928559,s=1103547991;for(let r of e)n=Math.imul(n^r,2654435761),s=Math.imul(s^r,1597334677);return(s>>>0).toString(16)+(n>>>0).toString(16)}var oh=()=>new Date().toISOString().slice(0,10),Ud=i=>i.trim().toLowerCase(),mo="lassepro",nv=["0f2437acaea9488cb2fbb68d50be08a2eddd7cc392e6ba833f6f1c96771748c7","91d67cde94f4ac3e"];function Nd(i){return{name:i,coins:Fe.config?.startCoins??1500,owned:[0],selected:0,lastBonus:oh(),created:Date.now(),stats:{distance:0,earned:0,rides:0,topSpeed:0,bestLap:null},settings:{time:"day",quality:"high",camera:0,muted:!1}}}async function Fd(i,t){if(i=i.trim(),i.length<1||i.length>16)throw new Error("Der Name muss 1\u201316 Zeichen lang sein.");let e=Ud(i);if(e===mo&&!nv.includes(await ev(t,"motosim-admin")))throw new Error("Falsches Passwort f\xFCr dieses Konto.");let n=!1;Fe.users[e]||(Fe.users[e]=Nd(e===mo?"Lassepro":i),n=!0);let s=Fe.users[e];Fe.session=e;let r=n?0:Bd(s);return Zs(),{user:s,bonus:r,isNew:n}}var Js=i=>!!i&&Ud(i.name)===mo;function Ks(){return Fe.config??={coinMult:1,startCoins:1500},Fe.config}function kd(){return Object.entries(Fe.users).map(([i,t])=>({key:i,...t}))}function ch(i){return Fe.users[i]}function Od(i){i!==mo&&(delete Fe.users[i],Fe.session===i&&(Fe.session=null),Zs())}function zd(i){let t=Fe.users[i];t&&(Fe.users[i]={...Nd(t.name),coins:Ks().startCoins},Zs())}function Bd(i){return i.lastBonus!==oh()?(i.lastBonus=oh(),i.coins+=500,500):0}function Hd(){let i=Fe.session&&Fe.users[Fe.session];if(!i)return null;let t=Bd(i);return Zs(),{user:i,bonus:t}}function Vd(){Fe.session=null,Zs()}function Pn(){Zs()}function Gd(){return Object.values(Fe.users).map(i=>i.name)}var et=i=>document.getElementById(i),Ie=(i,t=!0)=>et(i).classList.toggle("show",t),Ze=new Ns({antialias:!0,powerPreference:"high-performance"});Ze.setPixelRatio(Math.min(devicePixelRatio,2));Ze.setSize(innerWidth,innerHeight);Ze.shadowMap.enabled=!0;Ze.shadowMap.type=Il;Ze.toneMapping=Pr;Ze.outputColorSpace=Ce;et("app").appendChild(Ze.domElement);var fn=new ho(Ze);fn.active=!0;var xe=null,es="login",_t=null,ts="garage",Ii=0,Fr="all",kr="all",js=Me.length,jt=new ro,Qi=i=>String(i).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Nr=!1;function Pe(i,t=2200){let e=et("toast");e.textContent=i,e.classList.add("show"),clearTimeout(Pe.t),Pe.t=setTimeout(()=>e.classList.remove("show"),t)}var Wd=0;function go(){clearTimeout(Wd),Wd=setTimeout(Pn,800)}function hh(){let i=et("lobby-coins");i.textContent="\u{1FA99} "+He(_t.coins),i.classList.remove("bump"),i.offsetWidth,i.classList.add("bump")}et("login-form").addEventListener("submit",async i=>{i.preventDefault();let t=et("login-name").value,e=et("login-pass").value;et("login-error").textContent="";try{let n=await Fd(t,e);Js(n.user)?Pe(`Willkommen, ${n.user.name}! Admin-Panel ist freigeschaltet. \u{1F6E0}\uFE0F`,3500):n.isNew?Pe(`Willkommen, ${n.user.name}! Du hast ${He(n.user.coins)} \u{1FA99} Startguthaben.`,3500):Pe(n.bonus?`Willkommen zur\xFCck! Tagesbonus: +${n.bonus} \u{1FA99}`:`Willkommen zur\xFCck, ${n.user.name}!`,3e3),uh(n.user)}catch(n){et("login-error").textContent=n.message}});function Yd(){es="login",_t=null,Ie("lobby",!1),Ie("hud",!1),Ie("login"),et("login-pass").value="";let i=Gd();i.length&&!et("login-name").value&&(et("login-name").value=i[i.length-1]),fn.setBike(Me[Math.floor(Math.random()*Me.length)])}et("logout").addEventListener("click",()=>{Vd(),Yd()});function uh(i){_t=i,es="lobby",Ie("login",!1),Ie("hud",!1),Ie("lobby"),et("lobby-name").textContent=_t.name,et("admin-btn").classList.toggle("hidden",!Js(_t)),hh(),Ii=_t.selected,fn.setBike(Me[Ii]),Ze.setPixelRatio(Math.min(devicePixelRatio,2)),Ze.setSize(innerWidth,innerHeight),_t.settings.track??="kart",_t.settings.mode??="free",_t.stats.bestLaps??={},_o("opt-time",_t.settings.time),_o("opt-quality",_t.settings.quality),_o("opt-mode",_t.settings.mode),et("opt-track").value=_t.settings.track,jt.setMe({n:_t.name,v:_t.selected,st:"lobby"}),$d(ts),tr()}function _o(i,t){et(i).querySelectorAll("button").forEach(e=>e.classList.toggle("active",e.dataset.v===t))}for(let i of Zi){let t=document.createElement("option");t.value=i.id,t.textContent=`${i.name} \u2013 ${i.desc}`,et("opt-track").appendChild(t),et("net-track").appendChild(t.cloneNode(!0))}et("opt-track").addEventListener("change",()=>{_t.settings.track=et("opt-track").value,Pn()});for(let[i,t]of[["opt-time","time"],["opt-quality","quality"],["opt-mode","mode"]])et(i).addEventListener("click",e=>{let n=e.target.closest("button");n&&(_t.settings[t]=n.dataset.v,_o(i,n.dataset.v),Pn())});document.querySelectorAll(".navbtn").forEach(i=>i.addEventListener("click",()=>$d(i.dataset.view)));function $d(i){if(!i||!_t)return;ts=i,document.querySelectorAll(".navbtn[data-view]").forEach(e=>e.classList.toggle("active",e.dataset.view===i)),et("list-title").textContent=i==="garage"?`Deine Garage (${_t.owned.length}/${js})`:i==="shop"?"Fahrzeug-H\xE4ndler":i==="online"?"Online spielen":"Profil & Statistik";let t=i==="garage"||i==="shop";et("shop-filters").classList.toggle("hidden",i!=="shop"),et("class-chips").classList.toggle("hidden",!t),et("cat-tabs").classList.toggle("hidden",!t),et("bike-grid").classList.toggle("hidden",!t),et("stats-view").classList.toggle("hidden",i!=="stats"),et("online-view").classList.toggle("hidden",i!=="online"),i==="stats"?jd():i==="online"?Mo():ci()}var lh=et("class-chips");function Zd(){lh.innerHTML="";let i=[{id:"all",name:"Alle"},...ld.filter(t=>kr==="all"||t.type===kr)];for(let t of i){let e=document.createElement("button");e.className="chip"+(t.id===Fr?" active":""),e.textContent=t.name,e.onclick=()=>{Fr=t.id,lh.querySelectorAll(".chip").forEach(n=>n.classList.toggle("active",n===e)),ci()},lh.appendChild(e)}}[{id:"all",name:"Alle",icon:"\u2728"},...Zl].forEach(i=>{let t=document.createElement("button");t.className="cat"+(i.id==="all"?" active":""),t.textContent=`${i.icon} ${i.name}`,t.title=i.name,t.onclick=()=>{kr=i.id,Fr="all",et("cat-tabs").querySelectorAll(".cat").forEach(e=>e.classList.toggle("active",e===t)),Zd(),ci()},et("cat-tabs").appendChild(t)});Zd();et("shop-search").addEventListener("input",()=>ci());et("shop-sort").addEventListener("change",()=>ci());et("shop-afford").addEventListener("change",()=>ci());var Jd=new IntersectionObserver(i=>{for(let t of i){if(!t.isIntersecting)continue;let e=t.target;Jd.unobserve(e);let n=Me[+e.dataset.id];Ld(n,s=>{e.innerHTML=`<img alt="" src="${s}">`})}},{root:et("bike-grid"),rootMargin:"200px"});function ci(){let i=et("bike-grid");i.innerHTML="";let t=ts==="garage"?_t.owned.map(e=>Me[e]):Me.slice();if(kr!=="all"&&(t=t.filter(e=>e.type===kr)),Fr!=="all"&&(t=t.filter(e=>e.classId===Fr)),ts==="shop"){let e=et("shop-search").value.trim().toLowerCase();e&&(t=t.filter(r=>(r.name+" "+r.className).toLowerCase().includes(e))),et("shop-afford").checked&&(t=t.filter(r=>r.price<=_t.coins||_t.owned.includes(r.id)));let n=et("shop-sort").value,s={price:(r,a)=>r.price-a.price,"price-d":(r,a)=>a.price-r.price,ps:(r,a)=>a.ps-r.ps,top:(r,a)=>a.top-r.top,name:(r,a)=>r.name.localeCompare(a.name)}[n];t.sort(s)}if(!t.length){i.innerHTML=`<div class="empty">${ts==="garage"?"Keine Fahrzeuge in dieser Klasse. Schau beim H\xE4ndler vorbei!":"Nichts gefunden."}</div>`;return}for(let e of t){let n=_t.owned.includes(e.id),s=document.createElement("div");s.className="card"+(e.id===Ii?" sel":""),s.innerHTML=`
      ${n?`<div class="badge ${e.id===_t.selected?"on":""}">${e.id===_t.selected?"AKTIV":"IN BESITZ"}</div>`:""}
      <div class="thumb" data-id="${e.id}"><div class="ph"></div></div>
      <div class="info">
        <div class="nm">${e.name}</div>
        <div class="cl">${so(e)} ${e.className} \xB7 ${Kl(e).join(" ")} \xB7 ${e.top} km/h</div>
        <div class="meta"><span>${jl(e)}</span>${n?"<span>\u2713</span>":`<span class="price ${e.price>_t.coins?"no":""}">${e.price?He(e.price)+" \u{1FA99}":"Gratis"}</span>`}</div>
      </div>`,s.onclick=()=>{Ii=e.id,Nr=!1,fn.setBike(e),i.querySelectorAll(".card").forEach(r=>r.classList.toggle("sel",r===s)),tr()},s.ondblclick=()=>{n&&Kd(e.id)},i.appendChild(s),Jd.observe(s.querySelector(".thumb"))}}function tr(){let i=Me[Ii],t=_t.owned.includes(i.id);et("d-class").textContent=`${so(i)} ${i.className} \xB7 #${i.id+1} von ${js}`,et("d-name").textContent=i.name,et("d-swatch").style.background="#"+new Bt(i.color).getHexString(),et("d-colorname").textContent=i.colorName;let e=Jl(i),n=i.type==="bicycle"?i.electric?"mit E-Motor":"Muskelkraft":i.electric?"Elektro":i.gears===1?"Automatik":i.gears+" G\xE4nge";et("d-specs").innerHTML=[Kl(i),[i.top,"km/h max"],[e===null?"\u2013":e.toFixed(1)+" s","0\u2013100 km/h"],[i.kg,"kg"],[jl(i),i.type==="car"?"Motor":"Antrieb"],[i.type==="car"||!i.cylinders?i.electric?"\u26A1":i.gears===1?"A":i.gears:i.cylinders+" Zyl.",n]].map(([a,o])=>`<div class="spec"><b>${a}</b><span>${o}</span></div>`).join("");let s=hd(i);et("d-bars").innerHTML=[["Beschleunigung",s.accel],["Topspeed",s.speed],["Handling",s.handling],["Bremsen",s.brakes],["Gel\xE4nde",s.offroad]].map(([a,o])=>`<div class="bar"><span>${a}</span><div class="track"><div class="fill" style="width:${o.toFixed(0)}%"></div></div><b>${o.toFixed(0)}</b></div>`).join("");let r=et("d-action");r.disabled=!1,r.classList.remove("confirm"),et("d-note").textContent="",t?i.id===_t.selected?(r.textContent="\u2713 Ausgew\xE4hlt",r.disabled=!0,et("d-note").textContent="Mit diesem Fahrzeug f\xE4hrst du los."):r.textContent="Dieses Fahrzeug fahren":i.price>_t.coins?(r.textContent=`Kaufen \u2013 ${He(i.price)} \u{1FA99}`,r.disabled=!0,et("d-note").textContent=`Dir fehlen noch ${He(i.price-_t.coins)} \u{1FA99} \u2013 fahr Runden und sammle M\xFCnzen!`):Nr?(r.textContent=`Ja, f\xFCr ${He(i.price)} \u{1FA99} kaufen!`,r.classList.add("confirm"),et("d-note").textContent=`Danach hast du noch ${He(_t.coins-i.price)} \u{1FA99}.`):r.textContent=`Kaufen \u2013 ${He(i.price)} \u{1FA99}`,et("go-bike").textContent="mit "+Me[_t.selected].name}et("d-action").addEventListener("click",()=>{let i=Me[Ii];if(_t.owned.includes(i.id)){Kd(i.id);return}if(!(i.price>_t.coins)){if(!Nr){Nr=!0,tr();return}_t.coins-=i.price,_t.owned.push(i.id),_t.selected=i.id,jt.setMe({v:i.id}),Nr=!1,Pn(),hh(),Pe(`\u{1F389} Gl\xFCckwunsch! Die ${i.name} geh\xF6rt jetzt dir.`,3e3),tr(),ci()}});function Kd(i){_t.selected=i,Pn(),jt.setMe({v:i}),Pe(`${Me[i].name} ausgew\xE4hlt`),tr(),ci()}function jd(){let i=_t.stats,t=_t.owned.reduce((e,n)=>e+Me[n].price,0);et("stats-view").innerHTML=`
    <div class="stat-grid">
      <div class="spec"><b>${He(_t.coins)}</b><span>M\xFCnzen</span></div>
      <div class="spec"><b>${_t.owned.length} / ${js}</b><span>Fahrzeuge</span></div>
      <div class="spec"><b>${(i.distance/1e3).toFixed(1)} km</b><span>Gefahren</span></div>
      <div class="spec"><b>${i.rides}</b><span>Fahrten</span></div>
      <div class="spec"><b>${Math.round(i.topSpeed)} km/h</b><span>H\xF6chstgeschwindigkeit</span></div>
      <div class="spec"><b>${i.wins||0}</b><span>Rennsiege</span></div>
      <div class="spec"><b>${He(i.earned)}</b><span>M\xFCnzen verdient</span></div>
      <div class="spec"><b>${He(t)}</b><span>Wert der Garage</span></div>
    </div>
    <div class="progress"><span style="font-size:13px;color:var(--muted)">Sammlung: ${Math.round(_t.owned.length/js*100)}%</span><div class="track"><div class="fill" style="width:${_t.owned.length/js*100}%"></div></div></div>
    <div class="howto"><b>Bestzeiten</b><br>${Zi.map(e=>`${e.name}: <b>${i.bestLaps?.[e.id]?Bn(i.bestLaps[e.id]):"\u2013"}</b>`).join("<br>")}</div>
    <div class="howto">
      <b>So verdienst du M\xFCnzen</b><br>
      \u{1FA99} M\xFCnzen auf der Strecke: <b>+10</b><br>
      \u{1F3C1} Runde fahren: <b>+150</b>, neue Bestzeit: <b>+250 extra</b><br>
      \u{1F3C6} Rennen: Platz 1 <b>+600</b>, Platz 2 <b>+350</b>, Platz 3 <b>+200</b>, sonst <b>+100</b><br>
      \u{1F6E3}\uFE0F Alle 100 m: <b>+2</b> \xB7 \xFCber 150 km/h: <b>+1/s</b> (\xFCber 250: +2/s)<br>
      \u{1F938} Wheelie (Shift + Gas) oder Drift mit dem Auto (Leertaste): <b>+3/s</b><br>
      \u{1F4C5} T\xE4glicher Login-Bonus: <b>+500</b><br><br>
      <b>Steuerung</b><br>
      W/\u2191 Gas \xB7 S/\u2193 Bremse (im Stand: r\xFCckw\xE4rts) \xB7 A/D bzw. \u2190/\u2192 Lenken<br>
      Leertaste Hinterradbremse/Handbremse \xB7 Shift Wheelie \xB7 C Kamera \xB7 R zur\xFCck auf die Strecke \xB7 M Ton \xB7 Esc Pause<br>
      Gamepad wird auch unterst\xFCtzt (RT Gas, LT Bremse, linker Stick Lenken).
    </div>`}var Qs=null;function dh(){let i=Ks();et("admin-coins").value=Math.floor(_t.coins),et("admin-mult").value=String(i.coinMult),et("admin-start").value=i.startCoins;let t=kd().sort((e,n)=>n.coins-e.coins);et("admin-count").textContent=`(${t.length} auf diesem Ger\xE4t)`,et("admin-users").innerHTML=t.map(e=>`<tr>
      <td>${Qi(e.name)}${Js(e)?'<span class="tag">ADMIN</span>':""}</td>
      <td class="num">${He(e.coins)}</td>
      <td class="num">${e.owned.length}</td>
      <td class="num">${(e.stats.distance/1e3).toFixed(1)} km</td>
      <td class="act">
        <button class="btn" data-ukey="${Qi(e.key)}" data-act="give">+10.000</button>
        <button class="btn" data-ukey="${Qi(e.key)}" data-act="reset">Reset</button>
        ${Js(e)?"":`<button class="btn danger ${Qs===e.key?"sure":""}" data-ukey="${Qi(e.key)}" data-act="del">${Qs===e.key?"Wirklich?":"L\xF6schen"}</button>`}
      </td></tr>`).join("")}function Or(){Pn(),hh(),tr(),ts==="stats"?jd():ci(),dh()}et("admin-btn").addEventListener("click",()=>{Js(_t)&&(Qs=null,dh(),Ie("admin"))});et("admin-close").addEventListener("click",()=>Ie("admin",!1));et("admin").addEventListener("click",i=>{i.target.id==="admin"&&Ie("admin",!1)});et("admin-setcoins").addEventListener("click",()=>{let i=Math.max(0,Math.floor(+et("admin-coins").value||0));_t.coins=i,Or(),Pe(`M\xFCnzen auf ${He(i)} gesetzt`)});document.querySelectorAll("#admin [data-add]").forEach(i=>i.addEventListener("click",()=>{_t.coins+=+i.dataset.add,Or(),Pe(`+${He(+i.dataset.add)} \u{1FA99}`)}));et("admin-unlock").addEventListener("click",()=>{_t.owned=Me.map(i=>i.id),Or(),Pe(`Alle ${js} Fahrzeuge freigeschaltet \u{1F3C1}`)});et("admin-lock").addEventListener("click",()=>{_t.owned=[0],_t.selected=0,Ii=0,fn.setBike(Me[0]),Or(),Pe("Garage zur\xFCckgesetzt")});et("admin-mult").addEventListener("change",()=>{Ks().coinMult=+et("admin-mult").value,Pn(),Pe(`M\xFCnz-Multiplikator: ${et("admin-mult").value}\xD7`)});et("admin-start").addEventListener("change",()=>{Ks().startCoins=Math.max(0,Math.floor(+et("admin-start").value||0)),Pn(),Pe("Startguthaben gespeichert")});et("admin-users").addEventListener("click",i=>{let t=i.target.closest("button[data-act]");if(!t)return;let e=t.dataset.ukey,n=t.dataset.act,s=ch(e);if(s){if(n==="give")s.coins+=1e4,Pe(`${s.name}: +10.000 \u{1FA99}`);else if(n==="reset")zd(e),s===_t&&(_t=ch(e),Ii=0,fn.setBike(Me[0])),Pe(`${s.name} zur\xFCckgesetzt`);else if(n==="del"){if(Qs!==e){Qs=e,dh();return}Od(e),Pe(`${s.name} gel\xF6scht`)}Qs=null,Or()}});et("go").addEventListener("click",()=>vo());function sv(i){let t=i==="high"?Math.min(devicePixelRatio,2):i==="medium"?Math.min(devicePixelRatio,1.25):Math.min(devicePixelRatio,.85);Ze.setPixelRatio(t),Ze.setSize(innerWidth,innerHeight),Ze.shadowMap.enabled=i!=="low"}function vo(i={}){_t&&(xe&&(xe.dispose(),xe=null),et("loading-text").textContent="Strecke wird aufgebaut \u2026",Ie("loading"),Ie("summary",!1),Ie("pause",!1),Ie("admin",!1),setTimeout(()=>{let t=Me[_t.selected];sv(_t.settings.quality),fn.active=!1;let e=i.track||_t.settings.track||"kart",n=i.online||null,s=n?"online":i.mode||_t.settings.mode||"free";xe=new po(Ze,t,{..._t.settings,time:i.time||_t.settings.time,track:e,mode:s==="race"?"race":"free",laps:3,bots:5,coinMult:Ks().coinMult,bestLap:_t.stats.bestLaps?.[e]??1/0},{onCoins:r=>{_t.coins+=r,_t.stats.earned+=r,go()},onBestLap:(r,a)=>{let o=_t.stats.bestLaps??={};(!o[a]||r<o[a])&&(o[a]=r),(!_t.stats.bestLap||r<_t.stats.bestLap)&&(_t.stats.bestLap=r),go()},onSetting:(r,a)=>{_t.settings[r]=a,go()},onPause:()=>yo(),onRaceFinished:r=>{r.place===1&&r.total>1&&(_t.stats.wins=(_t.stats.wins||0)+1,go())},playerName:()=>_t.name}),n&&xe.startRace({laps:n.laps,bots:0,slot:n.slot,total:n.total,raceId:n.raceId,online:!0}),jt.setMe({st:"ride",trk:e,v:_t.selected}),xe.update(.016),Ze.compile(xe.scene,xe.camera),es="ride",Ie("lobby",!1),Ie("hud"),Ie("loading",!1)},60))}function yo(i){if(!xe)return;let t=i??!xe.paused;xe.paused=t,Ie("pause",t)}et("hud-pause").addEventListener("click",()=>yo(!0));et("p-resume").addEventListener("click",()=>yo(!1));et("p-camera").addEventListener("click",()=>xe?.cycleCamera());et("p-mute").addEventListener("click",()=>xe?.toggleMute());et("p-lobby").addEventListener("click",Qd);function Qd(){if(!xe)return;let i=xe.summary(),t=_t.stats;t.distance+=i.distance,t.rides++,t.topSpeed=Math.max(t.topSpeed,i.topSpeed),i.race&&i.race.place===1&&i.race.total>1,Pn(),xe.dispose(),xe=null,jt.setMe({st:"lobby",trk:null,raceId:null,fin:null}),Ie("pause",!1),Ie("hud",!1),et("sum-coins").textContent=`+${He(i.earned)} \u{1FA99}`,et("sum-grid").innerHTML=[[(i.distance/1e3).toFixed(2)+" km","Strecke"],[i.laps,"Runden"],[Math.round(i.topSpeed)+" km/h","Topspeed"],[isFinite(i.best)?Bn(i.best):"\u2013","Bestzeit"],...i.race?[[`${i.race.place}. von ${i.race.total}`,"Rennen"]]:[]].map(([e,n])=>`<div class="spec"><b>${e}</b><span>${n}</span></div>`).join(""),Ie("summary"),uh(_t),fn.active=!0}et("sum-ok").addEventListener("click",()=>Ie("summary",!1));et("rr-continue").addEventListener("click",()=>et("race-results").classList.add("hidden"));et("rr-lobby").addEventListener("click",Qd);function rv(i){return Me[i]?.name||"?"}function Xd(i,t=""){return`<div class="pl ${i.me?"me":""}"><span>${so(Me[i.v]||Me[0])}</span><b>${Qi(i.name)}${i.me?" (du)":""}</b>${t}<small>${Qi(rv(i.v))}</small></div>`}function Mo(){let i=et("net-status"),t=jt.lobbyPeers();if(et("nav-online").textContent=t.length,et("nav-online").classList.toggle("hidden",jt.status!=="online"),ts!=="online"||es!=="lobby")return;jt.status==="connecting"?(i.textContent="\u23F3 Verbinde mit dem Online-Server \u2026",i.className="net-status"):jt.status==="offline"?(i.textContent="\u26A0\uFE0F Offline: Online-Spiel geht nur, wenn das Spiel als geteiltes Claude-Artefakt ge\xF6ffnet ist (und du bei Claude angemeldet bist). Du kannst trotzdem gegen KI-Gegner fahren.",i.className="net-status off"):(i.textContent=`\u{1F7E2} Online \u2013 ${t.length} Spieler haben das Spiel gerade offen`,i.className="net-status on");let e=jt.status!=="online";if(["net-join-public","net-create","net-join-code"].forEach(c=>{et(c).disabled=e}),et("net-lobby").classList.toggle("hidden",!!jt.server),et("net-server").classList.toggle("hidden",!jt.server),!jt.server){et("net-public-count").textContent=t.filter(c=>c.srv==="public").length,et("net-online-count").textContent=`(${t.length})`,et("net-online-list").innerHTML=t.map(c=>Xd(c,`<small>${c.st==="ride"?"\u{1F3C1} f\xE4hrt":"\u{1F3E0} Lobby"}${c.srv?" \xB7 "+(c.srv==="public"?"\xF6ffentl.":"privat"):""}</small>`)).join("")||'<div class="muted small">Noch niemand da.</div>';return}let n=jt.serverPeers().sort((c,l)=>c.j-l.j),s=jt.host(),r=jt.serverCfg(),a=jt.serverName==="public";et("net-srv-title").innerHTML=a?"\u{1F30D} \xD6ffentlicher Server":`\u{1F512} Privat \xB7 Code: <span class="srv-code">${Qi(jt.serverName)}</span>`,et("net-srv-sub").textContent=a?"Alle k\xF6nnen hier beitreten.":"Schick deinen Freunden diesen Code. Sie \xF6ffnen das Spiel \xFCber deinen Link, gehen auf \u201EOnline\u201C und geben den Code ein.",et("net-srv-list").innerHTML=n.map(c=>Xd(c,`${c===s?'<small class="host">\u{1F451} Host</small>':""}<small>${c.st==="ride"?"\u{1F3C1}":"\u{1F3E0}"}</small>`)).join("");let o=jt.isHost();for(let c of["net-track","net-laps","net-time"])et(c).disabled=!o;document.activeElement?.tagName!=="SELECT"&&(et("net-track").value=r.track,et("net-laps").value=String(r.laps),et("net-time").value=r.time),et("net-race").classList.toggle("hidden",!o),et("net-host-note").textContent=o?`Du bist Host \u{1F451} \u2013 du w\xE4hlst die Strecke und startest das Rennen f\xFCr alle (${n.length} Spieler).`:`Der Host ${s?s.name:""} w\xE4hlt die Strecke und startet das Rennen. Warte hier oder fahr schon frei.`}jt.onChange(()=>{Mo(),es==="ride"&&xe&&jt.server&&xe.setRemotes(jt.remotes())});jt.onRaceStart=i=>{!_t||es==="login"||(Pe("\u{1F3C1} Der Host startet ein Rennen!",2500),vo({track:i.track,time:i.time,online:{raceId:i.raceId,slot:i.slot,total:i.total,laps:i.laps}}))};async function fh(i){try{await jt.join(i),(jt.isHost()||jt.serverPeers().length<=1)&&jt.setCfg({track:_t.settings.track||"kart",time:_t.settings.time,laps:3}),Pe(i==="public"?"\xD6ffentlichem Server beigetreten":`Server ${i} beigetreten`)}catch(t){Pe("Beitreten hat nicht geklappt: "+(t?.message||t?.code||"Fehler"),3500)}Mo()}et("net-join-public").addEventListener("click",()=>fh("public"));et("net-create").addEventListener("click",()=>fh(pd()));et("net-join-code").addEventListener("click",()=>{let i=et("net-code").value.trim().toUpperCase().replace(/[^A-Z0-9]/g,"");if(i.length<4){Pe("Gib den Code deines Freundes ein (5 Zeichen).");return}fh(i)});et("net-code").addEventListener("keydown",i=>{i.key==="Enter"&&et("net-join-code").click()});et("net-leave").addEventListener("click",()=>jt.leave());et("net-track").addEventListener("change",()=>jt.setCfg({track:et("net-track").value}));et("net-laps").addEventListener("change",()=>jt.setCfg({laps:+et("net-laps").value}));et("net-time").addEventListener("change",()=>jt.setCfg({time:et("net-time").value}));et("net-race").addEventListener("click",()=>{jt.serverPeers().length<2&&Pe("Du bist allein auf dem Server \u2013 das Rennen startet trotzdem.",2500),jt.startRace()});et("net-free").addEventListener("click",()=>{let i=jt.serverCfg();vo({track:i.track,time:i.time,mode:"free"})});setInterval(Mo,2e3);var qd=performance.now();function tf(i){requestAnimationFrame(tf);let t=Math.min(.05,(i-qd)/1e3);qd=i,es==="ride"&&xe?(jt.server&&(xe.setRemotes(jt.remotes()),jt.sendRide(xe.publicState())),xe.update(t),xe.render()):(fn.update(t),fn.render())}addEventListener("resize",()=>{Ze.setSize(innerWidth,innerHeight),fn.resize(innerWidth,innerHeight),xe?.resize(innerWidth,innerHeight)});addEventListener("beforeunload",()=>{_t&&Pn()});document.addEventListener("visibilitychange",()=>{document.hidden&&xe&&!xe.paused&&yo(!0)});window.motoDebug={showroom:fn,BIKES:Me,net:jt,startRide:vo,get ride(){return xe}};fn.resize(innerWidth,innerHeight);var xo=Hd();xo?(uh(xo.user),xo.bonus&&Pe(`Tagesbonus: +${xo.bonus} \u{1FA99}`,3e3)):Yd();requestAnimationFrame(tf);setTimeout(()=>Ie("loading",!1),300);})();
/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
