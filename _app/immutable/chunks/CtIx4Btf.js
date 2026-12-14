const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./CtGdgIW6.js","./qRqWV0WC.js"])))=>i.map(i=>d[i]);
import{t as e}from"./BbbETgeG.js";import{t}from"./BDBLVTY4.js";import{$t as n,Bo as r,Ga as i,Gs as a,Js as o,Ls as s,Ms as c,Ps as l,Qt as u,Ro as d,Ws as f,Ys as p,a as m,ao as h,at as g,c as _,f as v,gt as y,p as b,s as x,st as S,zo as C,zs as w}from"./wzXXRVJD.js";import{A as ee,At as T,B as E,Ct as te,D as ne,F as re,G as D,J as O,K as ie,Mt as k,Nt as ae,O as A,Ot as oe,R as j,T as se,W as ce,Z as le,_ as ue,at as M,bt as de,ct as N,d as fe,dt as P,et as F,g as pe,ht as me,i as he,jt as I,kt as L,lt as ge,ot as _e,st as ve,t as ye,tt as be,ut as R,wt as z,yt as xe,z as Se}from"./qRqWV0WC.js";import{$ as Ce,P as we,Q as Te,T as Ee,at as De,bt as Oe,ct as ke,et as Ae,g as je,h as Me,j as Ne,ln as Pe,n as Fe,o as Ie,ot as B,r as Le,rn as Re,rt as ze}from"./4mQ7E_bZ.js";import{y as Be}from"./D4nsckEK.js";import"./xihTtKlq.js";import{t as Ve}from"./C6QD_2ZZ.js";import{c as He}from"./BsdyoNOT.js";import{$t as Ue,At as We,B as V,C as Ge,Ct as Ke,D as qe,Dt as Je,Et as Ye,F as Xe,Ft as Ze,Gt as Qe,H as $e,Ht as et,It as tt,J as nt,K as rt,Lt as it,Mt as at,N as ot,Nt as st,O as ct,Ot as lt,P as ut,Rt as dt,S as ft,Tt as pt,V as mt,Vt as ht,Y as gt,Zt as _t,_ as vt,an as yt,at as bt,b as xt,bt as St,d as Ct,dt as wt,en as Tt,et as Et,ft as Dt,g as Ot,gt as kt,in as At,it as jt,jt as Mt,k as Nt,lt as Pt,mt as H,nn as Ft,on as It,ot as Lt,rn as U,rt as Rt,st as zt,tn as Bt,tt as Vt,vt as Ht,wt as Ut,x as Wt,y as Gt,yt as Kt,zt as qt}from"./Dwj4kYui.js";import{n as Jt}from"./55p-Ma6J.js";import{i as W,n as Yt,r as Xt,t as Zt}from"./C-cRqPDl.js";import{t as Qt}from"./CwEafPLU.js";var $t=`praiamob.galeria.`,en=e=>`galeria.${e}`,tn=360,nn={png:`image/png`,jpg:`image/jpeg`};function rn(){return x().filter(e=>e.startsWith($t)).map(e=>v(e)).filter(e=>!!e&&typeof e.id==`string`&&typeof e.thumb==`string`).sort((e,t)=>t.at-e.at)}async function an(e,t){let n=await createImageBitmap(e),r=t===null?1:Math.min(1,t/Math.max(n.width,n.height)),i=document.createElement(`canvas`);i.width=Math.max(1,Math.round(n.width*r)),i.height=Math.max(1,Math.round(n.height*r));let a=i.getContext(`2d`);return a.fillStyle=`#ffffff`,a.fillRect(0,0,i.width,i.height),a.drawImage(n,0,0,i.width,i.height),n.close(),i}var on=(e,t)=>new Promise(n=>e.toBlob(n,nn[t],.92)),sn=new WeakMap,cn=new class{constructor(){k(this,sn,P(ge(rn())))}get items(){return O(L(sn,this))}set items(e){R(L(sn,this),e,!0)}async add(e,t,n,r,i,a=!1,o){let s=`${Date.now().toString(36)}${Math.random().toString(36).slice(2,6)}`,c=(await an(e,tn)).toDataURL(`image/jpeg`,.8),l={id:s,project:t,...o&&{view:o},at:Date.now(),width:r,height:i,format:n,thumb:c,...a&&{panorama:!0}};return await m(en(s),new Uint8Array(await e.arrayBuffer())),_($t+s,JSON.stringify(l),!0),this.items=[l,...this.items],l}async picture(e,t=e.format){let n=await b(en(e.id));if(!n)return null;let r=new Blob([n],{type:nn[e.format]});return t===e.format?r:on(await an(r,null),t)}fileName(e,t=e.format){let n=new Date(e.at),r=e=>String(e).padStart(2,`0`),i=`${n.getFullYear()}-${r(n.getMonth()+1)}-${r(n.getDate())} ${r(n.getHours())}h${r(n.getMinutes())}`;return He(`${e.project||`Render`}${e.view?` ${e.view}`:``} ${i}`).replace(/\.[^.]+$/,`.${t}`)}async download(e,t=e.format){let n=await this.picture(e,t);n&&S(n,this.fileName(e,t))}async share(e){var t,n;let r=await this.picture(e,`jpg`);if(!r)return`none`;let i=new File([r],this.fileName(e,`jpg`),{type:`image/jpeg`});if((t=(n=navigator).canShare)!=null&&t.call(n,{files:[i]}))try{return await navigator.share({files:[i],title:e.project}),`shared`}catch(e){if(e instanceof DOMException&&e.name===`AbortError`)return`none`}try{let t=await this.picture(e,`png`);if(!t)return`none`;await navigator.clipboard.write([new ClipboardItem({"image/png":t})])}catch{return`none`}return window.open(`https://web.whatsapp.com/`,`_blank`,`noopener`),`copied`}async restore(e,t){await m(en(e.id),new Uint8Array(await t.arrayBuffer())),_($t+e.id,JSON.stringify(e),!0),this.items=[...this.items,e].sort((e,t)=>t.at-e.at)}remove(e){this.items=this.items.filter(t=>t.id!==e.id),_($t+e.id,null,!0),m(en(e.id),null)}},ln=`praiamob.renderJob`;function un(e,t,n){return{doc:JSON.parse(JSON.stringify(e)),title:t,camera:dn(n.camera),hidden:[...n.hidden],openness:[...n.openness]}}function dn(e){return{position:[e.position.x,e.position.y,e.position.z],quaternion:[e.quaternion.x,e.quaternion.y,e.quaternion.z,e.quaternion.w],fov:e.fov,aspect:e.aspect,near:e.near,far:e.far}}function fn(e){let{position:t,quaternion:n,fov:r,aspect:i,near:a,far:o}=e.camera,s=new Ht(r,i,a,o);return s.position.set(...t),s.quaternion.set(...n),s.updateProjectionMatrix(),s.updateMatrixWorld(),{camera:s,hidden:new Set(e.hidden),openness:new Map(e.openness)}}function pn(){var e;return typeof window<`u`&&!!((e=window.desktop)!=null&&e.windowDo)&&!t&&typeof BroadcastChannel<`u`}var mn=new Map,hn=null;function gn(e){let t=Math.random().toString(36).slice(2,10);e&&(mn.set(t,e),hn||(hn=new BroadcastChannel(ln),hn.addEventListener(`message`,e=>{var t;let n=(t=e.data)==null?void 0:t.ask,r=n?mn.get(n):void 0;r&&(hn==null||hn.postMessage({id:n,job:r}))})));let n=Math.min(1280,screen.availWidth-80),r=Math.min(840,screen.availHeight-80),i=Math.round((screen.availWidth-n)/2),a=Math.round((screen.availHeight-r)/2);window.open(`/render?${e?`job=${t}`:`galeria=1`}`,`render-${t}`,`popup,noopener,width=${n},height=${r},left=${i},top=${a}`)}function _n(e,t=15e3){return new Promise(n=>{let r=new BroadcastChannel(ln),i=()=>r.postMessage({ask:e}),a=setInterval(i,400),o=e=>{clearInterval(a),clearTimeout(s),r.close(),n(e)},s=setTimeout(()=>o(null),t);r.addEventListener(`message`,t=>{var n;((n=t.data)==null?void 0:n.id)===e&&t.data.job&&o(t.data.job)}),i()})}var vn=1.25,yn=65535,bn=-65536,xn=2**-24,Sn=Symbol(`SKIP_GENERATION`),Cn={strategy:0,maxDepth:40,targetLeafSize:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null,[Sn]:!1};function G(e,t,n){return n.min.x=t[e],n.min.y=t[e+1],n.min.z=t[e+2],n.max.x=t[e+3],n.max.y=t[e+4],n.max.z=t[e+5],n}function wn(e){let t=-1,n=-1/0;for(let r=0;r<3;r++){let i=e[r+3]-e[r];i>n&&(n=i,t=r)}return t}function Tn(e,t){t.set(e)}function En(e,t,n){let r,i;for(let a=0;a<3;a++){let o=a+3;r=e[a],i=t[a],n[a]=r<i?r:i,r=e[o],i=t[o],n[o]=r>i?r:i}}function Dn(e,t,n){for(let r=0;r<3;r++){let i=t[e+2*r],a=t[e+2*r+1],o=i-a,s=i+a;o<n[r]&&(n[r]=o),s>n[r+3]&&(n[r+3]=s)}}function On(e){let t=e[3]-e[0],n=e[4]-e[1],r=e[5]-e[2];return 2*(t*n+n*r+r*t)}function K(e,t){return t[e+15]===yn}function q(e,t){return t[e+6]}function kn(e,t){return t[e+14]}function J(e){return e+8}function Y(e,t){return e+t[e+6]*8}function An(e,t){return t[e+7]}function X(e){return e}function jn(e,t,n,r,i){let a=1/0,o=1/0,s=1/0,c=-1/0,l=-1/0,u=-1/0,d=1/0,f=1/0,p=1/0,m=-1/0,h=-1/0,g=-1/0,_=e.offset||0;for(let r=(t-_)*6,i=(t+n-_)*6;r<i;r+=6){let t=e[r+0],n=e[r+1],i=t-n,_=t+n;i<a&&(a=i),_>c&&(c=_),t<d&&(d=t),t>m&&(m=t);let v=e[r+2],y=e[r+3],b=v-y,x=v+y;b<o&&(o=b),x>l&&(l=x),v<f&&(f=v),v>h&&(h=v);let S=e[r+4],C=e[r+5],w=S-C,ee=S+C;w<s&&(s=w),ee>u&&(u=ee),S<p&&(p=S),S>g&&(g=S)}r[0]=a,r[1]=o,r[2]=s,r[3]=c,r[4]=l,r[5]=u,i[0]=d,i[1]=f,i[2]=p,i[3]=m,i[4]=h,i[5]=g}var Mn=32,Nn=(e,t)=>e.candidate-t.candidate,Pn=Array(Mn).fill().map(()=>({count:0,bounds:new Float32Array(6),rightCacheBounds:new Float32Array(6),leftCacheBounds:new Float32Array(6),candidate:0})),Fn=new Float32Array(6);function In(e,t,n,r,i,a){let o=-1,s=0;if(a===0)o=wn(t),o!==-1&&(s=(t[o]+t[o+3])/2);else if(a===1)o=wn(e),o!==-1&&(s=Ln(n,r,i,o));else if(a===2){let a=On(e),c=vn*i,l=n.offset||0,u=(r-l)*6,d=(r+i-l)*6;for(let e=0;e<3;e++){let r=t[e],l=(t[e+3]-r)/Mn;if(i<Mn/4){let t=[...Pn];t.length=i;let r=0;for(let i=u;i<d;i+=6,r++){let a=t[r];a.candidate=n[i+2*e],a.count=0;let{bounds:o,leftCacheBounds:s,rightCacheBounds:c}=a;for(let e=0;e<3;e++)c[e]=1/0,c[e+3]=-1/0,s[e]=1/0,s[e+3]=-1/0,o[e]=1/0,o[e+3]=-1/0;Dn(i,n,o)}t.sort(Nn);let l=i;for(let e=0;e<l;e++){let n=t[e];for(;e+1<l&&t[e+1].candidate===n.candidate;)t.splice(e+1,1),l--}for(let r=u;r<d;r+=6){let i=n[r+2*e];for(let e=0;e<l;e++){let a=t[e];i>=a.candidate?Dn(r,n,a.rightCacheBounds):(Dn(r,n,a.leftCacheBounds),a.count++)}}for(let n=0;n<l;n++){let r=t[n],l=r.count,u=i-r.count,d=r.leftCacheBounds,f=r.rightCacheBounds,p=0;l!==0&&(p=On(d)/a);let m=0;u!==0&&(m=On(f)/a);let h=1+vn*(p*l+m*u);h<c&&(o=e,c=h,s=r.candidate)}}else{for(let e=0;e<Mn;e++){let t=Pn[e];t.count=0,t.candidate=r+l+e*l;let n=t.bounds;for(let e=0;e<3;e++)n[e]=1/0,n[e+3]=-1/0}for(let t=u;t<d;t+=6){let i=~~((n[t+2*e]-r)/l);i>=Mn&&(i=31);let a=Pn[i];a.count++,Dn(t,n,a.bounds)}let t=Pn[31];Tn(t.bounds,t.rightCacheBounds);for(let e=30;e>=0;e--){let t=Pn[e],n=Pn[e+1];En(t.bounds,n.rightCacheBounds,t.rightCacheBounds)}let f=0;for(let t=0;t<31;t++){let n=Pn[t],r=n.count,l=n.bounds,u=Pn[t+1].rightCacheBounds;r!==0&&(f===0?Tn(l,Fn):En(l,Fn,Fn)),f+=r;let d=0,p=0;f!==0&&(d=On(Fn)/a);let m=i-f;m!==0&&(p=On(u)/a);let h=1+vn*(d*f+p*m);h<c&&(o=e,c=h,s=n.candidate)}}}}else console.warn(`BVH: Invalid build strategy value ${a} used.`);return{axis:o,pos:s}}function Ln(e,t,n,r){let i=0,a=e.offset;for(let o=t,s=t+n;o<s;o++)i+=e[(o-a)*6+r*2];return i/n}var Rn=class{constructor(){this.boundingData=new Float32Array(6)}};function zn(e,t,n,r,i,a){let o=r,s=r+i-1,c=a.pos,l=a.axis*2,u=n.offset||0;for(;;){for(;o<=s&&n[(o-u)*6+l]<c;)o++;for(;o<=s&&n[(s-u)*6+l]>=c;)s--;if(o<s){for(let n=0;n<t;n++){let r=e[o*t+n];e[o*t+n]=e[s*t+n],e[s*t+n]=r}for(let e=0;e<6;e++){let t=o-u,r=s-u,i=n[t*6+e];n[t*6+e]=n[r*6+e],n[r*6+e]=i}o++,s--}else return o}}var Bn,Vn,Hn,Un,Wn=2**32;function Gn(e){return`count`in e?1:1+Gn(e.left)+Gn(e.right)}function Kn(e,t,n){return Bn=new Float32Array(n),Vn=new Uint32Array(n),Hn=new Uint16Array(n),Un=new Uint8Array(n),qn(e,t)}function qn(e,t){let n=e/4,r=e/2,i=`count`in t,a=t.boundingData;for(let e=0;e<6;e++)Bn[n+e]=a[e];if(i)return t.buffer?(Un.set(new Uint8Array(t.buffer),e),e+t.buffer.byteLength):(Vn[n+6]=t.offset,Hn[r+14]=t.count,Hn[r+15]=yn,e+32);{let{left:r,right:i,splitAxis:a}=t,o=qn(e+32,r),s=e/32,c=o/32-s;if(c>Wn)throw Error(`MeshBVH: Cannot store relative child node offset greater than 32 bits.`);return Vn[n+6]=c,Vn[n+7]=a,qn(o,i)}}function Jn(e,t,n,r,i,a){let{maxDepth:o,verbose:s,targetLeafSize:c,_strictLeafSize:l=1/0,strategy:u,onProgress:d}=i,f=e.primitiveBuffer,p=e.primitiveBufferStride,m=new Float32Array(6),h=!1,g=new Rn;return jn(t,n,r,g.boundingData,m),v(g,n,r,m),g;function _(e){d&&d((e-a.offset)/a.count)}function v(e,n,r,i=null,a=0){!h&&a>=o&&(h=!0,s&&console.warn(`BVH: Max depth of ${o} reached when generating BVH. Consider increasing maxDepth.`));let d=r>l;if(r<=c&&!d||a>=o)return _(n+r),e.offset=n,e.count=r,e;let g=In(e.boundingData,i,t,n,r,u),y=g.axis===-1?-1:zn(f,p,t,n,r,g);if(g.axis===-1||y===n||y===n+r){if(!d)return _(n+r),e.offset=n,e.count=r,e;g.axis=Math.max(0,wn(e.boundingData)),y=n+Math.max(1,Math.floor(r/2))}e.splitAxis=g.axis;let b=new Rn,x=n,S=y-n;e.left=b,jn(t,x,S,b.boundingData,m),v(b,x,S,m,a+1);let C=new Rn,w=y,ee=r-S;return e.right=C,jn(t,w,ee,C.boundingData,m),v(C,w,ee,m,a+1),e}}function Yn(e,t){let n=t.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,r=e.getRootRanges(t.range),i=r[0],a=r[r.length-1],o={offset:i.offset,count:a.offset+a.count-i.offset},s=new Float32Array(6*o.count);s.offset=o.offset,e.computePrimitiveBounds(o.offset,o.count,s),e._roots=r.map(r=>{let i=Jn(e,s,r.offset,r.count,t,o),a=Gn(i),c=new n(32*a);return Kn(0,i,c),c})}var Xn=class{constructor(e){this._getNewPrimitive=e,this._primitives=[]}getPrimitive(){let e=this._primitives;return e.length===0?this._getNewPrimitive():e.pop()}releasePrimitive(e){this._primitives.push(e)}},Z=new class{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;let e=[],t=null;this.setBuffer=n=>{t&&e.push(t),t=n,this.float32Array=new Float32Array(n),this.uint16Array=new Uint16Array(n),this.uint32Array=new Uint32Array(n)},this.clearBuffer=()=>{t=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,e.length!==0&&this.setBuffer(e.pop())}}},Zn,Qn,$n=[],er=new Xn(()=>new vt);function tr(e,t,n,r,i,a){Zn=er.getPrimitive(),Qn=er.getPrimitive(),$n.push(Zn,Qn),Z.setBuffer(e._roots[t]);let o=nr(0,e.geometry,n,r,i,a);Z.clearBuffer(),er.releasePrimitive(Zn),er.releasePrimitive(Qn),$n.pop(),$n.pop();let s=$n.length;return s>0&&(Qn=$n[s-1],Zn=$n[s-2]),o}function nr(e,t,n,r,i=null,a=0,o=0){let{float32Array:s,uint16Array:c,uint32Array:l}=Z,u=e*2;if(K(u,c)){let t=q(e,l),n=kn(u,c);return G(X(e),s,Zn),r(t,n,!1,o,a+e/8,Zn)}{let u=J(e),d=Y(e,l),f=u,p=d,m,h,g,_;if(i&&(g=Zn,_=Qn,G(X(f),s,g),G(X(p),s,_),m=i(g),h=i(_),h<m)){f=d,p=u;let e=m;m=h,h=e,g=_}g||(g=Zn,G(X(f),s,g));let v=K(f*2,c),y=n(g,v,m,o+1,a+f/8),b;if(y===2){let e=w(f);b=r(e,ee(f)-e,!0,o+1,a+f/8,g)}else b=y&&nr(f,t,n,r,i,a,o+1);if(b)return!0;_=Qn,G(X(p),s,_);let x=K(p*2,c),S=n(_,x,h,o+1,a+p/8),C;if(S===2){let e=w(p);C=r(e,ee(p)-e,!0,o+1,a+p/8,_)}else C=S&&nr(p,t,n,r,i,a,o+1);return!!C;function w(e){let{uint16Array:t,uint32Array:n}=Z,r=e*2;for(;!K(r,t);)e=J(e),r=e*2;return q(e,n)}function ee(e){let{uint16Array:t,uint32Array:n}=Z,r=e*2;for(;!K(r,t);)e=Y(e,n),r=e*2;return q(e,n)+kn(r,t)}}}var rr=new Z.constructor,ir=new Z.constructor,ar=new Xn(()=>new vt),or=new vt,sr=new vt,cr=new vt,lr=new vt,ur=!1;function dr(e,t,n,r){if(ur)throw Error(`MeshBVH: Recursive calls to bvhcast not supported.`);ur=!0;let i=e._roots,a=t._roots,o,s=0,c=0,l=new bt().copy(n).invert();for(let e=0,t=i.length;e<t;e++){rr.setBuffer(i[e]),c=0;let t=ar.getPrimitive();G(X(0),rr.float32Array,t),t.applyMatrix4(l);for(let e=0,i=a.length;e<i&&(ir.setBuffer(a[e]),o=fr(0,0,n,l,r,s,c,0,0,t),ir.clearBuffer(),c+=a[e].byteLength/32,!o);e++);if(ar.releasePrimitive(t),rr.clearBuffer(),s+=i[e].byteLength/32,o)break}return ur=!1,o}function fr(e,t,n,r,i,a=0,o=0,s=0,c=0,l=null,u=!1){let d,f;u?(d=ir,f=rr):(d=rr,f=ir);let p=d.float32Array,m=d.uint32Array,h=d.uint16Array,g=f.float32Array,_=f.uint32Array,v=f.uint16Array,y=e*2,b=t*2,x=K(y,h),S=K(b,v),C=!1;if(S&&x)C=u?i(q(t,_),kn(t*2,v),q(e,m),kn(e*2,h),c,o+t/8,s,a+e/8):i(q(e,m),kn(e*2,h),q(t,_),kn(t*2,v),s,a+e/8,c,o+t/8);else if(S){let l=ar.getPrimitive();G(X(t),g,l),l.applyMatrix4(n);let d=J(e),f=Y(e,m);G(X(d),p,or),G(X(f),p,sr);let h=l.intersectsBox(or),_=l.intersectsBox(sr);C=h&&fr(t,d,r,n,i,o,a,c,s+1,l,!u)||_&&fr(t,f,r,n,i,o,a,c,s+1,l,!u),ar.releasePrimitive(l)}else{let d=J(t),f=Y(t,_);G(X(d),g,cr),G(X(f),g,lr);let h=l.intersectsBox(cr),v=l.intersectsBox(lr);if(h&&v)C=fr(e,d,n,r,i,a,o,s,c+1,l,u)||fr(e,f,n,r,i,a,o,s,c+1,l,u);else if(h){if(x)C=fr(e,d,n,r,i,a,o,s,c+1,l,u);else{let t=ar.getPrimitive();t.copy(cr).applyMatrix4(n);let l=J(e),f=Y(e,m);G(X(l),p,or),G(X(f),p,sr);let h=t.intersectsBox(or),g=t.intersectsBox(sr);C=h&&fr(d,l,r,n,i,o,a,c,s+1,t,!u)||g&&fr(d,f,r,n,i,o,a,c,s+1,t,!u),ar.releasePrimitive(t)}}else if(v){if(x)C=fr(e,f,n,r,i,a,o,s,c+1,l,u);else{let t=ar.getPrimitive();t.copy(lr).applyMatrix4(n);let l=J(e),d=Y(e,m);G(X(l),p,or),G(X(d),p,sr);let h=t.intersectsBox(or),g=t.intersectsBox(sr);C=h&&fr(f,l,r,n,i,o,a,c,s+1,t,!u)||g&&fr(f,d,r,n,i,o,a,c,s+1,t,!u),ar.releasePrimitive(t)}}}return C}var pr=new class{constructor(){let e=null,t=null,n=null,r=!1;this.root=null,this.buffer=null,this.uint32Array=null,this.uint16Array=null,this.setBVH=(i,a)=>{if(r)throw Error(`BVHTraversalHelper: cannot call setBVH during an active traversal.`);this.root=a,this.buffer=e=i._roots[a],this.uint16Array=n=new Uint16Array(e),this.uint32Array=t=new Uint32Array(e)},this.reset=()=>{this.root=null,this.buffer=e=null,this.uint16Array=n=null,this.uint32Array=t=null},this.getRangeStart=e=>{let r=e*2;for(;!K(r,n);)e=J(e),r=e*2;return q(e,t)},this.getRangeEnd=e=>{let r=e*2;for(;!K(r,n);)e=Y(e,t),r=e*2;return q(e,t)+kn(r,n)};let i=(e,r,a)=>{let o=K(r*2,n);if(!e(a,o,r)&&!o){let n=J(r),o=Y(r,t);i(e,n,a+1),i(e,o,a+1)}};this.traverseBuffer=e=>{if(r)throw Error(`BVHTraversalHelper: cannot start a traversal during an active traversal.`);r=!0;try{i(e,0,0)}finally{r=!1}},this.traverse=r=>{this.traverseBuffer((i,a,o)=>{if(a){let s=o*2,c=t[o+6],l=n[s+14];return r(i,a,new Float32Array(e,o*4,6),c,l)}{let n=An(o,t);return r(i,a,new Float32Array(e,o*4,6),n)}})}}},mr=new vt,hr=new Float32Array(6),gr=class{constructor(){this._roots=null,this.primitiveBuffer=null,this.primitiveBufferStride=null}init(e){e={...Cn,...e},`maxLeafSize`in e&&(console.warn(`BVH: "maxLeafSize" option has been deprecated. Use "targetLeafSize", instead.`),e={...e,targetLeafSize:e.maxLeafSize}),Yn(this,e)}getRootRanges(){throw Error(`BVH: getRootRanges() not implemented`)}writePrimitiveBounds(){throw Error(`BVH: writePrimitiveBounds() not implemented`)}writePrimitiveRangeBounds(e,t,n,r){let i=1/0,a=1/0,o=1/0,s=-1/0,c=-1/0,l=-1/0;for(let n=e,r=e+t;n<r;n++){this.writePrimitiveBounds(n,hr,0);let[e,t,r,u,d,f]=hr;e<i&&(i=e),u>s&&(s=u),t<a&&(a=t),d>c&&(c=d),r<o&&(o=r),f>l&&(l=f)}return n[r+0]=i,n[r+1]=a,n[r+2]=o,n[r+3]=s,n[r+4]=c,n[r+5]=l,n}computePrimitiveBounds(e,t,n){let r=n.offset||0;for(let i=e,a=e+t;i<a;i++){this.writePrimitiveBounds(i,hr,0);let[e,t,a,o,s,c]=hr,l=(e+o)/2,u=(t+s)/2,d=(a+c)/2,f=(o-e)/2,p=(s-t)/2,m=(c-a)/2,h=(i-r)*6;n[h+0]=l,n[h+1]=f+(Math.abs(l)+f)*xn,n[h+2]=u,n[h+3]=p+(Math.abs(u)+p)*xn,n[h+4]=d,n[h+5]=m+(Math.abs(d)+m)*xn}return n}shiftPrimitiveOffsets(e){let t=this._indirectBuffer;if(t)for(let n=0,r=t.length;n<r;n++)t[n]+=e;else{let t=this._roots;for(let n=0;n<t.length;n++){let r=t[n],i=new Uint32Array(r),a=new Uint16Array(r),o=r.byteLength/32;for(let t=0;t<o;t++){let n=8*t;K(2*n,a)&&(i[n+6]+=e)}}}}traverse(e,t=0){pr.setBVH(this,t),pr.traverse(e),pr.reset()}refit(){let e=this._roots;for(let t=0,n=e.length;t<n;t++){let n=e[t],r=new Uint32Array(n),i=new Uint16Array(n),a=new Float32Array(n),o=n.byteLength/32;for(let e=o-1;e>=0;e--){let t=e*8,n=t*2;if(K(n,i)){let e=q(t,r),o=kn(n,i);this.writePrimitiveRangeBounds(e,o,hr,0),a.set(hr,t)}else{let e=J(t),n=Y(t,r);for(let r=0;r<3;r++){let i=a[e+r],o=a[e+r+3],s=a[n+r],c=a[n+r+3];a[t+r]=i<s?i:s,a[t+r+3]=o>c?o:c}}}}}getBoundingBox(e){return e.makeEmpty(),this._roots.forEach(t=>{G(0,new Float32Array(t),mr),e.union(mr)}),e}shapecast(e){let{boundsTraverseOrder:t,intersectsBounds:n,intersectsRange:r,intersectsPrimitive:i,scratchPrimitive:a,iterate:o}=e;if(r&&i){let e=r;r=(t,n,r,s,c)=>e(t,n,r,s,c)?!0:o(t,n,this,i,r,s,a)}else r||=i?(e,t,n,r)=>o(e,t,this,i,n,r,a):(e,t,n)=>n;let s=!1,c=0,l=this._roots;for(let e=0,i=l.length;e<i;e++){let i=l[e];if(s=tr(this,e,n,r,t,c),s)break;c+=i.byteLength/32}return s}bvhcast(e,t,n){let{intersectsRanges:r}=n;return dr(this,e,t,r)}};function _r(){return typeof SharedArrayBuffer<`u`}function vr(e){return e.index?e.index.count:e.attributes.position.count}function yr(e){return vr(e)/3}function br(e,t=ArrayBuffer){return e>65535?new Uint32Array(new t(4*e)):new Uint16Array(new t(2*e))}function xr(e,t){if(!e.index){let n=e.attributes.position.count,r=br(n,t.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer);e.setIndex(new Gt(r,1));for(let e=0;e<n;e++)r[e]=e}}function Sr(e,t,n){let r=vr(e)/n,i=t||e.drawRange,a=i.start/n,o=(i.start+i.count)/n,s=Math.max(0,a),c=Math.min(r,o)-s;return{offset:Math.floor(s),count:Math.floor(c)}}function Cr(e,t){return e.groups.map(e=>({offset:e.start/t,count:e.count/t}))}function wr(e,t,n){let r=Sr(e,t,n),i=Cr(e,n);if(!i.length)return[r];let a=[],o=r.offset,s=r.offset+r.count,c=vr(e)/n,l=[];for(let e of i){let{offset:t,count:n}=e,r=t,i=t+(isFinite(n)?n:c-t);r<s&&i>o&&(l.push({pos:Math.max(o,r),isStart:!0}),l.push({pos:Math.min(s,i),isStart:!1}))}l.sort((e,t)=>e.pos===t.pos?e.type===`end`?-1:1:e.pos-t.pos);let u=0,d=null;for(let e of l){let t=e.pos;u!==0&&t!==d&&a.push({offset:d,count:t-d}),u+=e.isStart?1:-1,d=t}return a}function Tr(e,t){let n=e[e.length-1],r=n.offset+n.count>2**16,i=e.reduce((e,t)=>e+t.count,0),a=r?4:2,o=t?new SharedArrayBuffer(i*a):new ArrayBuffer(i*a),s=r?new Uint32Array(o):new Uint16Array(o),c=0;for(let t=0;t<e.length;t++){let{offset:n,count:r}=e[t];for(let e=0;e<r;e++)s[c+e]=n+e;c+=r}return s}var Er=class extends gr{get indirect(){return!!this._indirectBuffer}get primitiveStride(){return null}get primitiveBufferStride(){return this.indirect?1:this.primitiveStride}set primitiveBufferStride(e){}get primitiveBuffer(){return this.indirect?this._indirectBuffer:this.geometry.index.array}set primitiveBuffer(e){}constructor(e,t={}){if(!e.isBufferGeometry)throw Error(`BVH: Only BufferGeometries are supported.`);if(e.index&&e.index.isInterleavedBufferAttribute)throw Error(`BVH: InterleavedBufferAttribute is not supported for the index attribute.`);if(t.useSharedArrayBuffer&&!_r())throw Error(`BVH: SharedArrayBuffer is not available.`);super(),this.geometry=e,this.resolvePrimitiveIndex=t.indirect?e=>this._indirectBuffer[e]:e=>e,this.primitiveBuffer=null,this.primitiveBufferStride=null,this._indirectBuffer=null,t={...Cn,...t},t[Sn]||this.init(t)}init(e){let{geometry:t,primitiveStride:n}=this;if(e.indirect){let r=Tr(wr(t,e.range,n),e.useSharedArrayBuffer);this._indirectBuffer=r}else xr(t,e);super.init(e),!t.boundingBox&&e.setBoundingBox&&(t.boundingBox=this.getBoundingBox(new vt))}getRootRanges(e){return this.indirect?[{offset:0,count:this._indirectBuffer.length}]:wr(this.geometry,e,this.primitiveStride)}raycastObject3D(){throw Error(`BVH: raycastObject3D() not implemented`)}},Dr=class{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(e,t){let n=1/0,r=-1/0;for(let i=0,a=e.length;i<a;i++){let a=e[i][t];n=a<n?a:n,r=a>r?a:r}this.min=n,this.max=r}setFromPoints(e,t){let n=1/0,r=-1/0;for(let i=0,a=t.length;i<a;i++){let a=t[i],o=e.dot(a);n=o<n?o:n,r=o>r?o:r}this.min=n,this.max=r}isSeparated(e){return this.min>e.max||e.min>this.max}};Dr.prototype.setFromBox=(function(){let e=new U;return function(t,n){let r=n.min,i=n.max,a=1/0,o=-1/0;for(let n=0;n<=1;n++)for(let s=0;s<=1;s++)for(let c=0;c<=1;c++){e.x=r.x*n+i.x*(1-n),e.y=r.y*s+i.y*(1-s),e.z=r.z*c+i.z*(1-c);let l=t.dot(e);a=Math.min(l,a),o=Math.max(l,o)}this.min=a,this.max=o}})();var Or=(function(){let e=new U,t=new U,n=new U;return function(r,i,a){let o=r.start,s=e,c=i.start,l=t;n.subVectors(o,c),e.subVectors(r.end,r.start),t.subVectors(i.end,i.start);let u=n.dot(l),d=l.dot(s),f=l.dot(l),p=n.dot(s),m=s.dot(s)*f-d*d,h,g;h=m===0?0:(u*d-p*f)/m,g=(u+h*d)/f,a.x=h,a.y=g}})(),kr=(function(){let e=new Ft,t=new U,n=new U;return function(r,i,a,o){Or(r,i,e);let s=e.x,c=e.y;if(s>=0&&s<=1&&c>=0&&c<=1)r.at(s,a),i.at(c,o);else if(s>=0&&s<=1)c<0?i.at(0,o):i.at(1,o),r.closestPointToPoint(o,!0,a);else if(c>=0&&c<=1)s<0?r.at(0,a):r.at(1,a),i.closestPointToPoint(a,!0,o);else{let e;e=s<0?r.start:r.end;let l;l=c<0?i.start:i.end;let u=t,d=n;if(r.closestPointToPoint(l,!0,t),i.closestPointToPoint(e,!0,n),u.distanceToSquared(l)<=d.distanceToSquared(e)){a.copy(u),o.copy(l);return}a.copy(e),o.copy(d);return}}})(),Ar=(function(){let e=new U,t=new U,n=new Kt,r=new gt;return function(i,a){let{radius:o,center:s}=i,{a:c,b:l,c:u}=a;if(r.start=c,r.end=l,r.closestPointToPoint(s,!0,e).distanceTo(s)<=o||(r.start=c,r.end=u,r.closestPointToPoint(s,!0,e).distanceTo(s)<=o)||(r.start=l,r.end=u,r.closestPointToPoint(s,!0,e).distanceTo(s)<=o))return!0;let d=a.getPlane(n);if(Math.abs(d.distanceToPoint(s))<=o){let e=d.projectPoint(s,t);if(a.containsPoint(e))return!0}return!1}})(),jr=[`x`,`y`,`z`],Mr=1e-15,Nr=Mr*Mr;function Pr(e){return Math.abs(e)<Mr}var Fr=class extends _t{constructor(...e){super(...e),this.isExtendedTriangle=!0,this.satAxes=[,,,,].fill().map(()=>new U),this.satBounds=[,,,,].fill().map(()=>new Dr),this.points=[this.a,this.b,this.c],this.plane=new Kt,this.isDegenerateIntoSegment=!1,this.isDegenerateIntoPoint=!1,this.degenerateSegment=new gt,this.needsUpdate=!0}intersectsSphere(e){return Ar(e,this)}update(){let e=this.a,t=this.b,n=this.c,r=this.points,i=this.satAxes,a=this.satBounds,o=i[0],s=a[0];this.getNormal(o),s.setFromPoints(o,r);let c=i[1],l=a[1];c.subVectors(e,t),l.setFromPoints(c,r);let u=i[2],d=a[2];u.subVectors(t,n),d.setFromPoints(u,r);let f=i[3],p=a[3];f.subVectors(n,e),p.setFromPoints(f,r);let m=c.length(),h=u.length(),g=f.length();this.isDegenerateIntoPoint=!1,this.isDegenerateIntoSegment=!1,m<Mr?h<Mr||g<Mr?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(e),this.degenerateSegment.end.copy(n)):h<Mr?g<Mr?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(t),this.degenerateSegment.end.copy(e)):g<Mr&&(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(n),this.degenerateSegment.end.copy(t)),this.plane.setFromNormalAndCoplanarPoint(o,e),this.needsUpdate=!1}};Fr.prototype.closestPointToSegment=(function(){let e=new U,t=new U,n=new gt;return function(r,i=null,a=null){let{start:o,end:s}=r,c=this.points,l,u=1/0;for(let o=0;o<3;o++){let s=(o+1)%3;n.start.copy(c[o]),n.end.copy(c[s]),kr(n,r,e,t),l=e.distanceToSquared(t),l<u&&(u=l,i&&i.copy(e),a&&a.copy(t))}return this.closestPointToPoint(o,e),l=o.distanceToSquared(e),l<u&&(u=l,i&&i.copy(e),a&&a.copy(o)),this.closestPointToPoint(s,e),l=s.distanceToSquared(e),l<u&&(u=l,i&&i.copy(e),a&&a.copy(s)),Math.sqrt(u)}})(),Fr.prototype.intersectsTriangle=(function(){let e=new Fr,t=new Dr,n=new Dr,r=new U,i=new U,a=new U,o=new U,s=new gt,c=new gt,l=new U,u=new Ft,d=new Ft;function f(e,i,a,s){let c=r;!e.isDegenerateIntoPoint&&!e.isDegenerateIntoSegment?c.copy(e.plane.normal):c.copy(i.plane.normal);let l=e.satBounds,u=e.satAxes;for(let r=1;r<4;r++){let a=l[r],s=u[r];if(t.setFromPoints(s,i.points),a.isSeparated(t)||(o.copy(c).cross(s),t.setFromPoints(o,e.points),n.setFromPoints(o,i.points),t.isSeparated(n)))return!1}let d=i.satBounds,f=i.satAxes;for(let r=1;r<4;r++){let a=d[r],s=f[r];if(t.setFromPoints(s,e.points),a.isSeparated(t)||(o.crossVectors(c,s),t.setFromPoints(o,e.points),n.setFromPoints(o,i.points),t.isSeparated(n)))return!1}return a&&(s||console.warn(`ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0.`),a.start.set(0,0,0),a.end.set(0,0,0)),!0}function p(e,t,n,r,i,a,o,s,c,l,u){let d=o/(o-s);l.x=r+(i-r)*d,u.start.subVectors(t,e).multiplyScalar(d).add(e),d=o/(o-c),l.y=r+(a-r)*d,u.end.subVectors(n,e).multiplyScalar(d).add(e)}function m(e,t,n,r,i,a,o,s,c,l,u){if(i>0)p(e.c,e.a,e.b,r,t,n,c,o,s,l,u);else if(a>0)p(e.b,e.a,e.c,n,t,r,s,o,c,l,u);else if(s*c>0||o!=0)p(e.a,e.b,e.c,t,n,r,o,s,c,l,u);else if(s!=0)p(e.b,e.a,e.c,n,t,r,s,o,c,l,u);else if(c!=0)p(e.c,e.a,e.b,r,t,n,c,o,s,l,u);else return!0;return!1}function h(e,t,n,i){let a=t.degenerateSegment,o=e.plane.distanceToPoint(a.start),s=e.plane.distanceToPoint(a.end);return Pr(o)?Pr(s)?f(e,t,n,i):(n&&(n.start.copy(a.start),n.end.copy(a.start)),e.containsPoint(a.start)):Pr(s)?(n&&(n.start.copy(a.end),n.end.copy(a.end)),e.containsPoint(a.end)):e.plane.intersectLine(a,r)!=null&&(n&&(n.start.copy(r),n.end.copy(r)),e.containsPoint(r))}function g(e,t,n){let r=t.a;return Pr(e.plane.distanceToPoint(r))&&e.containsPoint(r)?(n&&(n.start.copy(r),n.end.copy(r)),!0):!1}function _(e,t,n){let i=e.degenerateSegment,a=t.a;return i.closestPointToPoint(a,!0,r),a.distanceToSquared(r)<Nr&&(n&&(n.start.copy(a),n.end.copy(a)),!0)}function v(e,t,n,o){if(e.isDegenerateIntoSegment){if(t.isDegenerateIntoSegment){let o=e.degenerateSegment,s=t.degenerateSegment,c=i,l=a;o.delta(c),s.delta(l);let u=r.subVectors(s.start,o.start),d=c.x*l.y-c.y*l.x;if(Pr(d))return!1;let f=(u.x*l.y-u.y*l.x)/d,p=-(c.x*u.y-c.y*u.x)/d;return f<0||f>1||p<0||p>1?!1:Pr(o.start.z+c.z*f-(s.start.z+l.z*p))?(n&&(n.start.copy(o.start).addScaledVector(c,f),n.end.copy(o.start).addScaledVector(c,f)),!0):!1}return t.isDegenerateIntoPoint?_(e,t,n):h(t,e,n,o)}if(e.isDegenerateIntoPoint)return t.isDegenerateIntoPoint?t.a.distanceToSquared(e.a)<Nr&&(n&&(n.start.copy(e.a),n.end.copy(e.a)),!0):t.isDegenerateIntoSegment?_(t,e,n):g(t,e,n);if(t.isDegenerateIntoPoint)return g(e,t,n);if(t.isDegenerateIntoSegment)return h(e,t,n,o)}return function(t,n=null,r=!1){this.needsUpdate&&this.update(),t.isExtendedTriangle?t.needsUpdate&&t.update():(e.copy(t),e.update(),t=e);let o=v(this,t,n,r);if(o!==void 0)return o;let p=this.plane,h=t.plane,g=h.distanceToPoint(this.a),_=h.distanceToPoint(this.b),y=h.distanceToPoint(this.c);Pr(g)&&(g=0),Pr(_)&&(_=0),Pr(y)&&(y=0);let b=g*_,x=g*y;if(b>0&&x>0)return!1;let S=p.distanceToPoint(t.a),C=p.distanceToPoint(t.b),w=p.distanceToPoint(t.c);Pr(S)&&(S=0),Pr(C)&&(C=0),Pr(w)&&(w=0);let ee=S*C,T=S*w;if(ee>0&&T>0)return!1;i.copy(p.normal),a.copy(h.normal);let E=i.cross(a),te=0,ne=Math.abs(E.x),re=Math.abs(E.y);re>ne&&(ne=re,te=1),Math.abs(E.z)>ne&&(te=2);let D=jr[te],O=this.a[D],ie=this.b[D],k=this.c[D],ae=t.a[D],A=t.b[D],oe=t.c[D];if(m(this,O,ie,k,b,x,g,_,y,u,s)||m(t,ae,A,oe,ee,T,S,C,w,d,c))return f(this,t,n,r);if(u.y<u.x){let e=u.y;u.y=u.x,u.x=e,l.copy(s.start),s.start.copy(s.end),s.end.copy(l)}if(d.y<d.x){let e=d.y;d.y=d.x,d.x=e,l.copy(c.start),c.start.copy(c.end),c.end.copy(l)}return u.y<d.x||d.y<u.x?!1:(n&&(d.x>u.x?n.start.copy(c.start):n.start.copy(s.start),d.y<u.y?n.end.copy(c.end):n.end.copy(s.end)),!0)}})(),Fr.prototype.distanceToPoint=(function(){let e=new U;return function(t){return this.closestPointToPoint(t,e),t.distanceTo(e)}})(),Fr.prototype.distanceToTriangle=(function(){let e=new U,t=new U,n=[`a`,`b`,`c`],r=new gt,i=new gt;return function(a,o=null,s=null){let c=o||s?r:null;if(this.intersectsTriangle(a,c,!0))return(o||s)&&(o&&c.getCenter(o),s&&c.getCenter(s)),0;let l=1/0;for(let t=0;t<3;t++){let r,i=n[t],c=a[i];this.closestPointToPoint(c,e),r=c.distanceToSquared(e),r<l&&(l=r,o&&o.copy(e),s&&s.copy(c));let u=this[i];a.closestPointToPoint(u,e),r=u.distanceToSquared(e),r<l&&(l=r,o&&o.copy(u),s&&s.copy(e))}for(let c=0;c<3;c++){let u=n[c],d=n[(c+1)%3];r.set(this[u],this[d]);for(let c=0;c<3;c++){let u=n[c],d=n[(c+1)%3];i.set(a[u],a[d]),kr(r,i,e,t);let f=e.distanceToSquared(t);f<l&&(l=f,o&&o.copy(e),s&&s.copy(t))}}return Math.sqrt(l)}})();var Ir=class{constructor(e,t,n){this.isOrientedBox=!0,this.min=new U,this.max=new U,this.matrix=new bt,this.invMatrix=new bt,this.points=Array(8).fill().map(()=>new U),this.satAxes=[,,,].fill().map(()=>new U),this.satBounds=[,,,].fill().map(()=>new Dr),this.alignedSatBounds=[,,,].fill().map(()=>new Dr),this.needsUpdate=!1,e&&this.min.copy(e),t&&this.max.copy(t),n&&this.matrix.copy(n)}set(e,t,n){this.min.copy(e),this.max.copy(t),this.matrix.copy(n),this.needsUpdate=!0}copy(e){this.min.copy(e.min),this.max.copy(e.max),this.matrix.copy(e.matrix),this.needsUpdate=!0}};Ir.prototype.update=(function(){return function(){let e=this.matrix,t=this.min,n=this.max,r=this.points;for(let i=0;i<=1;i++)for(let a=0;a<=1;a++)for(let o=0;o<=1;o++){let s=r[1*i|2*a|4*o];s.x=i?n.x:t.x,s.y=a?n.y:t.y,s.z=o?n.z:t.z,s.applyMatrix4(e)}let i=this.satBounds,a=this.satAxes,o=r[0];for(let e=0;e<3;e++){let t=a[e],n=i[e],s=r[1<<e];t.subVectors(o,s),n.setFromPoints(t,r)}let s=this.alignedSatBounds;s[0].setFromPointsField(r,`x`),s[1].setFromPointsField(r,`y`),s[2].setFromPointsField(r,`z`),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}})(),Ir.prototype.intersectsBox=(function(){let e=new Dr;return function(t){this.needsUpdate&&this.update();let n=t.min,r=t.max,i=this.satBounds,a=this.satAxes,o=this.alignedSatBounds;if(e.min=n.x,e.max=r.x,o[0].isSeparated(e)||(e.min=n.y,e.max=r.y,o[1].isSeparated(e))||(e.min=n.z,e.max=r.z,o[2].isSeparated(e)))return!1;for(let n=0;n<3;n++){let r=a[n],o=i[n];if(e.setFromBox(r,t),o.isSeparated(e))return!1}return!0}})(),Ir.prototype.intersectsTriangle=(function(){let e=new Fr,t=[,,,],n=new Dr,r=new Dr,i=new U;return function(a){this.needsUpdate&&this.update(),a.isExtendedTriangle?a.needsUpdate&&a.update():(e.copy(a),e.update(),a=e);let o=this.satBounds,s=this.satAxes;t[0]=a.a,t[1]=a.b,t[2]=a.c;for(let e=0;e<3;e++){let r=o[e],i=s[e];if(n.setFromPoints(i,t),r.isSeparated(n))return!1}let c=a.satBounds,l=a.satAxes,u=this.points;for(let e=0;e<3;e++){let t=c[e],r=l[e];if(n.setFromPoints(r,u),t.isSeparated(n))return!1}for(let e=0;e<3;e++){let a=s[e];for(let e=0;e<4;e++){let o=l[e];if(i.crossVectors(a,o),n.setFromPoints(i,t),r.setFromPoints(i,u),n.isSeparated(r))return!1}}return!0}})(),Ir.prototype.closestPointToPoint=(function(){return function(e,t){return this.needsUpdate&&this.update(),t.copy(e).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),t}})(),Ir.prototype.distanceToPoint=(function(){let e=new U;return function(t){return this.closestPointToPoint(t,e),t.distanceTo(e)}})(),Ir.prototype.distanceToBox=(function(){let e=[`x`,`y`,`z`],t=Array(12).fill().map(()=>new gt),n=Array(12).fill().map(()=>new gt),r=new U,i=new U;return function(a,o=0,s=null,c=null){if(this.needsUpdate&&this.update(),this.intersectsBox(a))return(s||c)&&(a.getCenter(i),this.closestPointToPoint(i,r),a.closestPointToPoint(r,i),s&&s.copy(r),c&&c.copy(i)),0;let l=o*o,u=a.min,d=a.max,f=this.points,p=1/0;for(let e=0;e<8;e++){let t=f[e];i.copy(t).clamp(u,d);let n=t.distanceToSquared(i);if(n<p&&(p=n,s&&s.copy(t),c&&c.copy(i),n<l))return Math.sqrt(n)}let m=0;for(let r=0;r<3;r++)for(let i=0;i<=1;i++)for(let a=0;a<=1;a++){let o=(r+1)%3,s=(r+2)%3,c=i<<o|a<<s,l=1<<r|i<<o|a<<s,p=f[c],h=f[l];t[m].set(p,h);let g=e[r],_=e[o],v=e[s],y=n[m],b=y.start,x=y.end;b[g]=u[g],b[_]=i?u[_]:d[_],b[v]=a?u[v]:d[_],x[g]=d[g],x[_]=i?u[_]:d[_],x[v]=a?u[v]:d[_],m++}for(let e=0;e<=1;e++)for(let t=0;t<=1;t++)for(let n=0;n<=1;n++){i.x=e?d.x:u.x,i.y=t?d.y:u.y,i.z=n?d.z:u.z,this.closestPointToPoint(i,r);let a=i.distanceToSquared(r);if(a<p&&(p=a,s&&s.copy(r),c&&c.copy(i),a<l))return Math.sqrt(a)}for(let e=0;e<12;e++){let a=t[e];for(let e=0;e<12;e++){let t=n[e];kr(a,t,r,i);let o=r.distanceToSquared(i);if(o<p&&(p=o,s&&s.copy(r),c&&c.copy(i),o<l))return Math.sqrt(o)}}return Math.sqrt(p)}})();var Lr=new class extends Xn{constructor(){super(()=>new Fr)}},Rr=new U,zr=new U;function Br(e,t,n={},r=0,i=1/0){let a=r*r,o=i*i,s=1/0,c=null;if(e.shapecast({boundsTraverseOrder:e=>(Rr.copy(t).clamp(e.min,e.max),Rr.distanceToSquared(t)),intersectsBounds:(e,t,n)=>n<s&&n<o,intersectsTriangle:(e,n)=>{e.closestPointToPoint(t,Rr);let r=t.distanceToSquared(Rr);return r<s&&(zr.copy(Rr),s=r,c=n),r<a}}),s===1/0)return null;let l=Math.sqrt(s);return n.point?n.point.copy(zr):n.point=zr.clone(),n.distance=l,n.faceIndex=c,n}var Vr=!0,Hr=new U,Ur=new U,Wr=new U,Gr=new Ft,Kr=new Ft,qr=new Ft,Jr=new U,Yr=new U,Xr=new U,Zr=new U;function Qr(e,t,n,r,i,a,o,s){let c;if(c=a===1?e.intersectTriangle(r,n,t,!0,i):e.intersectTriangle(t,n,r,a!==2,i),c===null)return null;let l=e.origin.distanceTo(i);return l<o||l>s?null:{distance:l,point:i.clone()}}function $r(e,t,n,r,i,a,o,s,c,l,u){Hr.fromBufferAttribute(t,a),Ur.fromBufferAttribute(t,o),Wr.fromBufferAttribute(t,s);let d=Qr(e,Hr,Ur,Wr,Zr,c,l,u);if(d){if(r){Gr.fromBufferAttribute(r,a),Kr.fromBufferAttribute(r,o),qr.fromBufferAttribute(r,s),d.uv=new Ft;let e=_t.getInterpolation(Zr,Hr,Ur,Wr,Gr,Kr,qr,d.uv);Vr||(d.uv=e)}if(i){Gr.fromBufferAttribute(i,a),Kr.fromBufferAttribute(i,o),qr.fromBufferAttribute(i,s),d.uv1=new Ft;let e=_t.getInterpolation(Zr,Hr,Ur,Wr,Gr,Kr,qr,d.uv1);Vr||(d.uv1=e)}if(n){Jr.fromBufferAttribute(n,a),Yr.fromBufferAttribute(n,o),Xr.fromBufferAttribute(n,s),d.normal=new U;let t=_t.getInterpolation(Zr,Hr,Ur,Wr,Jr,Yr,Xr,d.normal);d.normal.dot(e.direction)>0&&d.normal.multiplyScalar(-1),Vr||(d.normal=t)}let t={a,b:o,c:s,normal:new U,materialIndex:0};if(_t.getNormal(Hr,Ur,Wr,t.normal),d.face=t,d.faceIndex=a,Vr){let e=new U;_t.getBarycoord(Zr,Hr,Ur,Wr,e),d.barycoord=e}}return d}function ei(e){return e&&e.isMaterial?e.side:e}function ti(e,t,n,r,i,a,o){let s=r*3,c=s+0,l=s+1,u=s+2,{index:d,groups:f}=e;e.index&&(c=d.getX(c),l=d.getX(l),u=d.getX(u));let{position:p,normal:m,uv:h,uv1:g}=e.attributes;if(Array.isArray(t)){let e=r*3;for(let s=0,d=f.length;s<d;s++){let{start:d,count:_,materialIndex:v}=f[s];if(e>=d&&e<d+_){let e=ei(t[v]),s=$r(n,p,m,h,g,c,l,u,e,a,o);if(s){if(s.faceIndex=r,s.face.materialIndex=v,i)i.push(s);else return s}}}}else{let e=ei(t),s=$r(n,p,m,h,g,c,l,u,e,a,o);if(s){if(s.faceIndex=r,s.face.materialIndex=0,i)i.push(s);else return s}}return null}function Q(e,t,n,r){let i=e.a,a=e.b,o=e.c,s=t,c=t+1,l=t+2;n&&(s=n.getX(s),c=n.getX(c),l=n.getX(l)),i.x=r.getX(s),i.y=r.getY(s),i.z=r.getZ(s),a.x=r.getX(c),a.y=r.getY(c),a.z=r.getZ(c),o.x=r.getX(l),o.y=r.getY(l),o.z=r.getZ(l)}function ni(e,t,n,r,i,a,o,s){let{geometry:c,_indirectBuffer:l}=e;for(let e=r,l=r+i;e<l;e++)ti(c,t,n,e,a,o,s)}function ri(e,t,n,r,i,a,o){let{geometry:s,_indirectBuffer:c}=e,l=1/0,u=null;for(let e=r,c=r+i;e<c;e++){let r;r=ti(s,t,n,e,null,a,o),r&&r.distance<l&&(u=r,l=r.distance)}return u}function ii(e,t,n,r,i,a,o){let{geometry:s}=n,{index:c}=s,l=s.attributes.position;for(let n=e,s=t+e;n<s;n++){let e;if(e=n,Q(o,e*3,c,l),o.needsUpdate=!0,r(o,e,i,a))return!0}return!1}function ai(e,t=null){t&&Array.isArray(t)&&(t=new Set(t));let n=e.geometry,r=n.index?n.index.array:null,i=n.attributes.position,a,o,s,c,l=0,u=e._roots;for(let e=0,t=u.length;e<t;e++)a=u[e],o=new Uint32Array(a),s=new Uint16Array(a),c=new Float32Array(a),d(0,l),l+=a.byteLength;function d(e,n,a=!1){let l=e*2;if(K(l,s)){let t=q(e,o),n=kn(l,s),a=1/0,u=1/0,d=1/0,f=-1/0,p=-1/0,m=-1/0;for(let e=3*t,o=3*(t+n);e<o;e++){let t=r[e],n=i.getX(t),o=i.getY(t),s=i.getZ(t);n<a&&(a=n),n>f&&(f=n),o<u&&(u=o),o>p&&(p=o),s<d&&(d=s),s>m&&(m=s)}return c[e+0]!==a||c[e+1]!==u||c[e+2]!==d||c[e+3]!==f||c[e+4]!==p||c[e+5]!==m?(c[e+0]=a,c[e+1]=u,c[e+2]=d,c[e+3]=f,c[e+4]=p,c[e+5]=m,!0):!1}{let r=J(e),i=Y(e,o),s=a,l=!1,u=!1;if(t){if(!s){let e=r/8+n/32,a=i/8+n/32;l=t.has(e),u=t.has(a),s=!l&&!u}}else l=!0,u=!0;let f=s||l,p=s||u,m=!1;f&&(m=d(r,n,s));let h=!1;p&&(h=d(i,n,s));let g=m||h;if(g)for(let t=0;t<3;t++){let n=r+t,a=i+t,o=c[n],s=c[n+3],l=c[a],u=c[a+3];c[e+t]=o<l?o:l,c[e+t+3]=s>u?s:u}return g}}}function oi(e,t,n,r,i){let a,o,s,c,l,u,d=1/n.direction.x,f=1/n.direction.y,p=1/n.direction.z,m=n.origin.x,h=n.origin.y,g=n.origin.z,_=t[e],v=t[e+3],y=t[e+1],b=t[e+3+1],x=t[e+2],S=t[e+3+2];return d>=0?(a=(_-m)*d,o=(v-m)*d):(a=(v-m)*d,o=(_-m)*d),f>=0?(s=(y-h)*f,c=(b-h)*f):(s=(b-h)*f,c=(y-h)*f),a>c||s>o||((s>a||isNaN(a))&&(a=s),(c<o||isNaN(o))&&(o=c),p>=0?(l=(x-g)*p,u=(S-g)*p):(l=(S-g)*p,u=(x-g)*p),a>u||l>o)?!1:((l>a||a!==a)&&(a=l),(u<o||o!==o)&&(o=u),a<=i&&o>=r)}function si(e,t,n,r,i,a,o,s){let{geometry:c,_indirectBuffer:l}=e;for(let e=r,u=r+i;e<u;e++)ti(c,t,n,l?l[e]:e,a,o,s)}function ci(e,t,n,r,i,a,o){let{geometry:s,_indirectBuffer:c}=e,l=1/0,u=null;for(let e=r,d=r+i;e<d;e++){let r;r=ti(s,t,n,c?c[e]:e,null,a,o),r&&r.distance<l&&(u=r,l=r.distance)}return u}function li(e,t,n,r,i,a,o){let{geometry:s}=n,{index:c}=s,l=s.attributes.position;for(let s=e,u=t+e;s<u;s++){let e;if(e=n.resolveTriangleIndex(s),Q(o,e*3,c,l),o.needsUpdate=!0,r(o,e,i,a))return!0}return!1}function ui(e,t,n,r,i,a,o){Z.setBuffer(e._roots[t]),di(0,e,n,r,i,a,o),Z.clearBuffer()}function di(e,t,n,r,i,a,o){let{float32Array:s,uint16Array:c,uint32Array:l}=Z,u=e*2;if(K(u,c))ni(t,n,r,q(e,l),kn(u,c),i,a,o);else{let c=J(e);oi(c,s,r,a,o)&&di(c,t,n,r,i,a,o);let u=Y(e,l);oi(u,s,r,a,o)&&di(u,t,n,r,i,a,o)}}var fi=[`x`,`y`,`z`];function pi(e,t,n,r,i,a){Z.setBuffer(e._roots[t]);let o=mi(0,e,n,r,i,a);return Z.clearBuffer(),o}function mi(e,t,n,r,i,a){let{float32Array:o,uint16Array:s,uint32Array:c}=Z,l=e*2;if(K(l,s))return ri(t,n,r,q(e,c),kn(l,s),i,a);{let s=An(e,c),l=fi[s],u=r.direction[l]>=0,d,f;u?(d=J(e),f=Y(e,c)):(d=Y(e,c),f=J(e));let p=oi(d,o,r,i,a)?mi(d,t,n,r,i,a):null;if(p){let e=p.point[l];if(u?e<=o[f+s]:e>=o[f+s+3])return p}let m=oi(f,o,r,i,a)?mi(f,t,n,r,i,a):null;return p&&m?p.distance<=m.distance?p:m:p||m||null}}var hi=new vt,gi=new Fr,_i=new Fr,vi=new bt,yi=new Ir,bi=new Ir;function xi(e,t,n,r){Z.setBuffer(e._roots[t]);let i=Si(0,e,n,r);return Z.clearBuffer(),i}function Si(e,t,n,r,i=null){let{float32Array:a,uint16Array:o,uint32Array:s}=Z,c=e*2;if(i===null&&(n.boundingBox||n.computeBoundingBox(),yi.set(n.boundingBox.min,n.boundingBox.max,r),i=yi),K(c,o)){let i=t.geometry,l=i.index,u=i.attributes.position,d=n.index,f=n.attributes.position,p=q(e,s),m=kn(c,o);if(vi.copy(r).invert(),n.boundsTree)return G(X(e),a,bi),bi.matrix.copy(vi),bi.needsUpdate=!0,n.boundsTree.shapecast({intersectsBounds:e=>bi.intersectsBox(e),intersectsTriangle:e=>{e.a.applyMatrix4(r),e.b.applyMatrix4(r),e.c.applyMatrix4(r),e.needsUpdate=!0;for(let t=p*3,n=(m+p)*3;t<n;t+=3)if(Q(_i,t,l,u),_i.needsUpdate=!0,e.intersectsTriangle(_i))return!0;return!1}});{let e=yr(n);for(let t=p*3,n=(m+p)*3;t<n;t+=3){Q(gi,t,l,u),gi.a.applyMatrix4(vi),gi.b.applyMatrix4(vi),gi.c.applyMatrix4(vi),gi.needsUpdate=!0;for(let t=0,n=e*3;t<n;t+=3)if(Q(_i,t,d,f),_i.needsUpdate=!0,gi.intersectsTriangle(_i))return!0}}}else{let o=J(e),c=Y(e,s);return G(X(o),a,hi),!!(i.intersectsBox(hi)&&Si(o,t,n,r,i)||(G(X(c),a,hi),i.intersectsBox(hi)&&Si(c,t,n,r,i)))}}var Ci=new bt,wi=new Ir,Ti=new Ir,Ei=new U,Di=new U,Oi=new U,ki=new U;function Ai(e,t,n,r={},i={},a=0,o=1/0){t.boundingBox||t.computeBoundingBox(),wi.set(t.boundingBox.min,t.boundingBox.max,n),wi.needsUpdate=!0;let s=e.geometry,c=s.attributes.position,l=s.index,u=t.attributes.position,d=t.index,f=Lr.getPrimitive(),p=Lr.getPrimitive(),m=Ei,h=Di,g=null,_=null;i&&(g=Oi,_=ki);let v=1/0,y=null,b=null;return Ci.copy(n).invert(),Ti.matrix.copy(Ci),e.shapecast({boundsTraverseOrder:e=>wi.distanceToBox(e),intersectsBounds:(e,t,n)=>n<v&&n<o&&(t&&(Ti.min.copy(e.min),Ti.max.copy(e.max),Ti.needsUpdate=!0),!0),intersectsRange:(e,r)=>{if(t.boundsTree)return t.boundsTree.shapecast({boundsTraverseOrder:e=>Ti.distanceToBox(e),intersectsBounds:(e,t,n)=>n<v&&n<o,intersectsRange:(t,i)=>{for(let o=t,s=t+i;o<s;o++){Q(p,3*o,d,u),p.a.applyMatrix4(n),p.b.applyMatrix4(n),p.c.applyMatrix4(n),p.needsUpdate=!0;for(let t=e,n=e+r;t<n;t++){Q(f,3*t,l,c),f.needsUpdate=!0;let e=f.distanceToTriangle(p,m,g);if(e<v&&(h.copy(m),_&&_.copy(g),v=e,y=t,b=o),e<a)return!0}}}});{let i=yr(t);for(let t=0,o=i;t<o;t++){Q(p,3*t,d,u),p.a.applyMatrix4(n),p.b.applyMatrix4(n),p.c.applyMatrix4(n),p.needsUpdate=!0;for(let n=e,i=e+r;n<i;n++){Q(f,3*n,l,c),f.needsUpdate=!0;let e=f.distanceToTriangle(p,m,g);if(e<v&&(h.copy(m),_&&_.copy(g),v=e,y=n,b=t),e<a)return!0}}}}}),Lr.releasePrimitive(f),Lr.releasePrimitive(p),v===1/0?null:(r.point?r.point.copy(h):r.point=h.clone(),r.distance=v,r.faceIndex=y,i&&(i.point?i.point.copy(_):i.point=_.clone(),i.point.applyMatrix4(Ci),h.applyMatrix4(Ci),i.distance=h.sub(i.point).length(),i.faceIndex=b),r)}function ji(e,t=null){t&&Array.isArray(t)&&(t=new Set(t));let n=e.geometry,r=n.index?n.index.array:null,i=n.attributes.position,a,o,s,c,l=0,u=e._roots;for(let e=0,t=u.length;e<t;e++)a=u[e],o=new Uint32Array(a),s=new Uint16Array(a),c=new Float32Array(a),d(0,l),l+=a.byteLength;function d(n,a,l=!1){let u=n*2;if(K(u,s)){let t=q(n,o),a=kn(u,s),l=1/0,d=1/0,f=1/0,p=-1/0,m=-1/0,h=-1/0;for(let n=t,o=t+a;n<o;n++){let t=3*e.resolveTriangleIndex(n);for(let e=0;e<3;e++){let n=t+e;n=r?r[n]:n;let a=i.getX(n),o=i.getY(n),s=i.getZ(n);a<l&&(l=a),a>p&&(p=a),o<d&&(d=o),o>m&&(m=o),s<f&&(f=s),s>h&&(h=s)}}return c[n+0]!==l||c[n+1]!==d||c[n+2]!==f||c[n+3]!==p||c[n+4]!==m||c[n+5]!==h?(c[n+0]=l,c[n+1]=d,c[n+2]=f,c[n+3]=p,c[n+4]=m,c[n+5]=h,!0):!1}{let e=J(n),r=Y(n,o),i=l,s=!1,u=!1;if(t){if(!i){let n=e/8+a/32,o=r/8+a/32;s=t.has(n),u=t.has(o),i=!s&&!u}}else s=!0,u=!0;let f=i||s,p=i||u,m=!1;f&&(m=d(e,a,i));let h=!1;p&&(h=d(r,a,i));let g=m||h;if(g)for(let t=0;t<3;t++){let i=e+t,a=r+t,o=c[i],s=c[i+3],l=c[a],u=c[a+3];c[n+t]=o<l?o:l,c[n+t+3]=s>u?s:u}return g}}}function Mi(e,t,n,r,i,a,o){Z.setBuffer(e._roots[t]),Ni(0,e,n,r,i,a,o),Z.clearBuffer()}function Ni(e,t,n,r,i,a,o){let{float32Array:s,uint16Array:c,uint32Array:l}=Z,u=e*2;if(K(u,c))si(t,n,r,q(e,l),kn(u,c),i,a,o);else{let c=J(e);oi(c,s,r,a,o)&&Ni(c,t,n,r,i,a,o);let u=Y(e,l);oi(u,s,r,a,o)&&Ni(u,t,n,r,i,a,o)}}var Pi=[`x`,`y`,`z`];function Fi(e,t,n,r,i,a){Z.setBuffer(e._roots[t]);let o=Ii(0,e,n,r,i,a);return Z.clearBuffer(),o}function Ii(e,t,n,r,i,a){let{float32Array:o,uint16Array:s,uint32Array:c}=Z,l=e*2;if(K(l,s))return ci(t,n,r,q(e,c),kn(l,s),i,a);{let s=An(e,c),l=Pi[s],u=r.direction[l]>=0,d,f;u?(d=J(e),f=Y(e,c)):(d=Y(e,c),f=J(e));let p=oi(d,o,r,i,a)?Ii(d,t,n,r,i,a):null;if(p){let e=p.point[l];if(u?e<=o[f+s]:e>=o[f+s+3])return p}let m=oi(f,o,r,i,a)?Ii(f,t,n,r,i,a):null;return p&&m?p.distance<=m.distance?p:m:p||m||null}}var Li=new vt,Ri=new Fr,zi=new Fr,Bi=new bt,Vi=new Ir,Hi=new Ir;function Ui(e,t,n,r){Z.setBuffer(e._roots[t]);let i=Wi(0,e,n,r);return Z.clearBuffer(),i}function Wi(e,t,n,r,i=null){let{float32Array:a,uint16Array:o,uint32Array:s}=Z,c=e*2;if(i===null&&(n.boundingBox||n.computeBoundingBox(),Vi.set(n.boundingBox.min,n.boundingBox.max,r),i=Vi),K(c,o)){let i=t.geometry,l=i.index,u=i.attributes.position,d=n.index,f=n.attributes.position,p=q(e,s),m=kn(c,o);if(Bi.copy(r).invert(),n.boundsTree)return G(X(e),a,Hi),Hi.matrix.copy(Bi),Hi.needsUpdate=!0,n.boundsTree.shapecast({intersectsBounds:e=>Hi.intersectsBox(e),intersectsTriangle:e=>{e.a.applyMatrix4(r),e.b.applyMatrix4(r),e.c.applyMatrix4(r),e.needsUpdate=!0;for(let n=p,r=m+p;n<r;n++)if(Q(zi,3*t.resolveTriangleIndex(n),l,u),zi.needsUpdate=!0,e.intersectsTriangle(zi))return!0;return!1}});{let e=yr(n);for(let n=p,r=m+p;n<r;n++){Q(Ri,3*t.resolveTriangleIndex(n),l,u),Ri.a.applyMatrix4(Bi),Ri.b.applyMatrix4(Bi),Ri.c.applyMatrix4(Bi),Ri.needsUpdate=!0;for(let t=0,n=e*3;t<n;t+=3)if(Q(zi,t,d,f),zi.needsUpdate=!0,Ri.intersectsTriangle(zi))return!0}}}else{let o=J(e),c=Y(e,s);return G(X(o),a,Li),!!(i.intersectsBox(Li)&&Wi(o,t,n,r,i)||(G(X(c),a,Li),i.intersectsBox(Li)&&Wi(c,t,n,r,i)))}}var Gi=new bt,Ki=new Ir,qi=new Ir,Ji=new U,Yi=new U,Xi=new U,Zi=new U;function Qi(e,t,n,r={},i={},a=0,o=1/0){t.boundingBox||t.computeBoundingBox(),Ki.set(t.boundingBox.min,t.boundingBox.max,n),Ki.needsUpdate=!0;let s=e.geometry,c=s.attributes.position,l=s.index,u=t.attributes.position,d=t.index,f=Lr.getPrimitive(),p=Lr.getPrimitive(),m=Ji,h=Yi,g=null,_=null;i&&(g=Xi,_=Zi);let v=1/0,y=null,b=null;return Gi.copy(n).invert(),qi.matrix.copy(Gi),e.shapecast({boundsTraverseOrder:e=>Ki.distanceToBox(e),intersectsBounds:(e,t,n)=>n<v&&n<o&&(t&&(qi.min.copy(e.min),qi.max.copy(e.max),qi.needsUpdate=!0),!0),intersectsRange:(r,i)=>{if(t.boundsTree){let s=t.boundsTree;return s.shapecast({boundsTraverseOrder:e=>qi.distanceToBox(e),intersectsBounds:(e,t,n)=>n<v&&n<o,intersectsRange:(t,o)=>{for(let x=t,S=t+o;x<S;x++){let t=s.resolveTriangleIndex(x);Q(p,3*t,d,u),p.a.applyMatrix4(n),p.b.applyMatrix4(n),p.c.applyMatrix4(n),p.needsUpdate=!0;for(let t=r,n=r+i;t<n;t++){let n=e.resolveTriangleIndex(t);Q(f,3*n,l,c),f.needsUpdate=!0;let r=f.distanceToTriangle(p,m,g);if(r<v&&(h.copy(m),_&&_.copy(g),v=r,y=t,b=x),r<a)return!0}}}})}{let o=yr(t);for(let t=0,s=o;t<s;t++){Q(p,3*t,d,u),p.a.applyMatrix4(n),p.b.applyMatrix4(n),p.c.applyMatrix4(n),p.needsUpdate=!0;for(let n=r,o=r+i;n<o;n++){let r=e.resolveTriangleIndex(n);Q(f,3*r,l,c),f.needsUpdate=!0;let i=f.distanceToTriangle(p,m,g);if(i<v&&(h.copy(m),_&&_.copy(g),v=i,y=n,b=t),i<a)return!0}}}}}),Lr.releasePrimitive(f),Lr.releasePrimitive(p),v===1/0?null:(r.point?r.point.copy(h):r.point=h.clone(),r.distance=v,r.faceIndex=y,i&&(i.point?i.point.copy(_):i.point=_.clone(),i.point.applyMatrix4(Gi),h.applyMatrix4(Gi),i.distance=h.sub(i.point).length(),i.faceIndex=b),r)}function $i(e,t,n){return e===null?null:(e.point.applyMatrix4(t.matrixWorld),e.distance=e.point.distanceTo(n.ray.origin),e.object=t,e)}var ea=new Ir,ta=new lt,na=new U,ra=new bt,ia=new U,aa=[`getX`,`getY`,`getZ`],oa=class e extends Er{static serialize(e,t={}){t={cloneBuffers:!0,...t};let n=e.geometry,r=e._roots,i=e._indirectBuffer,a=n.getIndex(),o={version:1,roots:null,index:null,indirectBuffer:null};return t.cloneBuffers?(o.roots=r.map(e=>e.slice()),o.index=a?a.array.slice():null,o.indirectBuffer=i?i.slice():null):(o.roots=r,o.index=a?a.array:null,o.indirectBuffer=i),o}static deserialize(t,n,r={}){r={setIndex:!0,indirect:!!t.indirectBuffer,...r};let{index:i,roots:a,indirectBuffer:o}=t;t.version||(console.warn(`MeshBVH.deserialize: Serialization format has been changed and will be fixed up. It is recommended to regenerate any stored serialized data.`),c(a));let s=new e(n,{...r,[Sn]:!0});if(s._roots=a,s._indirectBuffer=o||null,r.setIndex){let e=n.getIndex();if(e===null){let e=new Gt(t.index,1,!1);n.setIndex(e)}else e.array!==i&&(e.array.set(i),e.needsUpdate=!0)}return s;function c(e){for(let t=0;t<e.length;t++){let n=e[t],r=new Uint32Array(n),i=new Uint16Array(n);for(let e=0,t=n.byteLength/32;e<t;e++){let t=8*e;K(2*t,i)||(r[t+6]=r[t+6]/8-e)}}}}get primitiveStride(){return 3}get resolveTriangleIndex(){return this.resolvePrimitiveIndex}constructor(e,t={}){t.maxLeafTris&&(console.warn(`MeshBVH: "maxLeafTris" option has been deprecated. Use "targetLeafSize", instead.`),t={...t,targetLeafSize:t.maxLeafTris}),super(e,t)}shiftTriangleOffsets(e){return super.shiftPrimitiveOffsets(e)}writePrimitiveBounds(e,t,n){let r=this.geometry,i=this._indirectBuffer,a=r.attributes.position,o=r.index?r.index.array:null,s=(i?i[e]:e)*3,c=s+0,l=s+1,u=s+2;o&&(c=o[c],l=o[l],u=o[u]);for(let e=0;e<3;e++){let r=a[aa[e]](c),i=a[aa[e]](l),o=a[aa[e]](u),s=r;i<s&&(s=i),o<s&&(s=o);let d=r;i>d&&(d=i),o>d&&(d=o),t[n+e]=s,t[n+e+3]=d}return t}computePrimitiveBounds(e,t,n){let r=this.geometry,i=this._indirectBuffer,a=r.attributes.position,o=r.index?r.index.array:null,s=a.normalized;if(e<0||t+e-n.offset>n.length/6)throw Error(`MeshBVH: compute triangle bounds range is invalid.`);let c=a.array,l=a.offset||0,u=3;a.isInterleavedBufferAttribute&&(u=a.data.stride);let d=[`getX`,`getY`,`getZ`],f=n.offset;for(let r=e,p=e+t;r<p;r++){let e=(i?i[r]:r)*3,t=(r-f)*6,p=e+0,m=e+1,h=e+2;o&&(p=o[p],m=o[m],h=o[h]),s||(p=p*u+l,m=m*u+l,h=h*u+l);for(let e=0;e<3;e++){let r,i,o;s?(r=a[d[e]](p),i=a[d[e]](m),o=a[d[e]](h)):(r=c[p+e],i=c[m+e],o=c[h+e]);let l=r;i<l&&(l=i),o<l&&(l=o);let u=r;i>u&&(u=i),o>u&&(u=o);let f=(u-l)/2,g=e*2;n[t+g+0]=l+f,n[t+g+1]=f+(Math.abs(l)+f)*xn}}return n}raycastObject3D(e,t,n=[]){let{material:r}=e;if(r===void 0)return;ra.copy(e.matrixWorld).invert(),ta.copy(t.ray).applyMatrix4(ra),ia.setFromMatrixScale(e.matrixWorld),na.copy(ta.direction).multiply(ia);let i=na.length(),a=t.near/i,o=t.far/i;if(t.firstHitOnly===!0){let i=this.raycastFirst(ta,r,a,o);i=$i(i,e,t),i&&n.push(i)}else{let i=this.raycast(ta,r,a,o);for(let r=0,a=i.length;r<a;r++){let a=$i(i[r],e,t);a&&n.push(a)}}return n}refit(e=null){return(this.indirect?ji:ai)(this,e)}raycast(e,t=0,n=0,r=1/0){let i=this._roots,a=[],o=this.indirect?Mi:ui;for(let s=0,c=i.length;s<c;s++)o(this,s,t,e,a,n,r);return a}raycastFirst(e,t=0,n=0,r=1/0){let i=this._roots,a=null,o=this.indirect?Fi:pi;for(let s=0,c=i.length;s<c;s++){let i=o(this,s,t,e,n,r);i!=null&&(a==null||i.distance<a.distance)&&(a=i)}return a}intersectsGeometry(e,t){let n=!1,r=this._roots,i=this.indirect?Ui:xi;for(let a=0,o=r.length;a<o&&(n=i(this,a,e,t),!n);a++);return n}shapecast(e){let t=Lr.getPrimitive(),n=super.shapecast({...e,intersectsPrimitive:e.intersectsTriangle,scratchPrimitive:t,iterate:this.indirect?li:ii});return Lr.releasePrimitive(t),n}bvhcast(t,n,r){let{intersectsRanges:i,intersectsTriangles:a}=r,o=Lr.getPrimitive(),s=this.geometry.index,c=this.geometry.attributes.position,l=this.indirect?e=>{let t=this.resolveTriangleIndex(e);Q(o,t*3,s,c)}:e=>{Q(o,e*3,s,c)},u=Lr.getPrimitive(),d=t.geometry.index,f=t.geometry.attributes.position,p=t.indirect?e=>{let n=t.resolveTriangleIndex(e);Q(u,n*3,d,f)}:e=>{Q(u,e*3,d,f)};if(a){if(!(t instanceof e))throw Error(`MeshBVH: "intersectsTriangles" callback can only be used with another MeshBVH.`);let r=(e,t,r,i,s,c,d,f)=>{for(let m=r,h=r+i;m<h;m++){p(m),u.a.applyMatrix4(n),u.b.applyMatrix4(n),u.c.applyMatrix4(n),u.needsUpdate=!0;for(let n=e,r=e+t;n<r;n++)if(l(n),o.needsUpdate=!0,a(o,u,n,m,s,c,d,f))return!0}return!1};if(i){let e=i;i=function(t,n,i,a,o,s,c,l){return e(t,n,i,a,o,s,c,l)?!0:r(t,n,i,a,o,s,c,l)}}else i=r}return super.bvhcast(t,n,{intersectsRanges:i})}intersectsBox(e,t){return ea.set(e.min,e.max,t),ea.needsUpdate=!0,this.shapecast({intersectsBounds:e=>ea.intersectsBox(e),intersectsTriangle:e=>ea.intersectsTriangle(e)})}intersectsSphere(e){return this.shapecast({intersectsBounds:t=>e.intersectsBox(t),intersectsTriangle:t=>t.intersectsSphere(e)})}closestPointToGeometry(e,t,n={},r={},i=0,a=1/0){return(this.indirect?Qi:Ai)(this,e,t,n,r,i,a)}closestPointToPoint(e,t={},n=0,r=1/0){return Br(this,e,t,n,r)}};function sa(e){switch(e){case 1:return`R`;case 2:return`RG`;case 3:return`RGBA`;case 4:return`RGBA`}throw Error()}function ca(e){switch(e){case 1:return Mt;case 2:return Ye;case 3:return Ut;case 4:return Ut}}function la(e){switch(e){case 1:return at;case 2:return Je;case 3:return pt;case 4:return pt}}var ua=class extends ut{constructor(){super(),this.minFilter=H,this.magFilter=H,this.generateMipmaps=!1,this.overrideItemSize=null,this._forcedType=null}updateFrom(e){let t=this.overrideItemSize,n=e.itemSize,r=e.count;if(t!==null){if(n*r%t!==0)throw Error(`VertexAttributeTexture: overrideItemSize must divide evenly into buffer length.`);e.itemSize=t,e.count=r*n/t}let i=e.itemSize,a=e.count,o=e.normalized,s=e.array.constructor,c=s.BYTES_PER_ELEMENT,l=this._forcedType,u=i;if(l===null)switch(s){case Float32Array:l=V;break;case Uint8Array:case Uint16Array:case Uint32Array:l=Tt;break;case Int8Array:case Int16Array:case Int32Array:l=rt}let d,f,p,m,h=sa(i);switch(l){case V:p=1,f=ca(i),o&&c===1?(m=s,h+=`8`,s===Uint8Array?d=Ue:(d=Wt,h+=`_SNORM`)):(m=Float32Array,h+=`32F`,d=V);break;case rt:h+=c*8+`I`,p=o?2**(s.BYTES_PER_ELEMENT*8-1):1,f=la(i),c===1?(m=Int8Array,d=Wt):c===2?(m=Int16Array,d=ht):(m=Int32Array,d=rt);break;case Tt:h+=c*8+`UI`,p=o?2**(s.BYTES_PER_ELEMENT*8-1):1,f=la(i),c===1?(m=Uint8Array,d=Ue):c===2?(m=Uint16Array,d=Bt):(m=Uint32Array,d=Tt)}u===3&&(f===1023||f===1033)&&(u=4);let g=Math.ceil(Math.sqrt(a))||1,_=u*g*g,v=new m(_),y=e.normalized;e.normalized=!1;for(let t=0;t<a;t++){let n=u*t;v[n]=e.getX(t)/p,i>=2&&(v[n+1]=e.getY(t)/p),i>=3&&(v[n+2]=e.getZ(t)/p,u===4&&(v[n+3]=1)),i>=4&&(v[n+3]=e.getW(t)/p)}e.normalized=y,this.internalFormat=h,this.format=f,this.type=d,this.image.width=g,this.image.height=g,this.image.data=v,this.needsUpdate=!0,this.dispose(),e.itemSize=n,e.count=r}},da=class extends ua{constructor(){super(),this._forcedType=Tt}},fa=class extends ua{constructor(){super(),this._forcedType=V}},pa=class{constructor(){this.index=new da,this.position=new fa,this.bvhBounds=new ut,this.bvhContents=new ut,this._cachedIndexAttr=null,this.index.overrideItemSize=3}updateFrom(e){let{geometry:t}=e;if(ha(e,this.bvhBounds,this.bvhContents),this.position.updateFrom(t.attributes.position),e.indirect){let n=e._indirectBuffer;if(this._cachedIndexAttr===null||this._cachedIndexAttr.count!==n.length){if(t.index)this._cachedIndexAttr=t.index.clone();else{let e=br(vr(t));this._cachedIndexAttr=new Gt(e,1,!1)}}ma(t,n,this._cachedIndexAttr),this.index.updateFrom(this._cachedIndexAttr)}else this.index.updateFrom(t.index)}dispose(){let{index:e,position:t,bvhBounds:n,bvhContents:r}=this;e&&e.dispose(),t&&t.dispose(),n&&n.dispose(),r&&r.dispose()}};function ma(e,t,n){let r=n.array,i=e.index?e.index.array:null;for(let e=0,n=t.length;e<n;e++){let n=3*e,a=3*t[e];for(let e=0;e<3;e++)r[n+e]=i?i[a+e]:a+e}}function ha(e,t,n){let r=e._roots;if(r.length!==1)throw Error(`MeshBVHUniformStruct: Multi-root BVHs not supported.`);let i=r[0],a=new Uint16Array(i),o=new Uint32Array(i),s=new Float32Array(i),c=i.byteLength/32,l=2*Math.ceil(Math.sqrt(c/2)),u=new Float32Array(4*l*l),d=Math.ceil(Math.sqrt(c)),f=new Uint32Array(2*d*d);for(let e=0;e<c;e++){let t=e*32/4,n=t*2,r=X(t);for(let t=0;t<3;t++)u[8*e+0+t]=s[r+0+t],u[8*e+4+t]=s[r+3+t];if(K(n,a)){let r=kn(n,a),i=q(t,o),s=bn|r;f[e*2+0]=s,f[e*2+1]=i}else{let n=o[t+6],r=An(t,o);f[e*2+0]=r,f[e*2+1]=n}}t.image.data=u,t.image.width=l,t.image.height=l,t.format=Ut,t.type=V,t.internalFormat=`RGBA32F`,t.minFilter=H,t.magFilter=H,t.generateMipmaps=!1,t.needsUpdate=!0,t.dispose(),n.image.data=f,n.image.width=d,n.image.height=d,n.format=Je,n.type=Tt,n.internalFormat=`RG32UI`,n.minFilter=H,n.magFilter=H,n.generateMipmaps=!1,n.needsUpdate=!0,n.dispose()}var ga=`

// A stack of uint32 indices can can store the indices for
// a perfectly balanced tree with a depth up to 31. Lower stack
// depth gets higher performance.
//
// However not all trees are balanced. Best value to set this to
// is the trees max depth.
#ifndef BVH_STACK_DEPTH
#define BVH_STACK_DEPTH 60
#endif

#ifndef INFINITY
#define INFINITY 1e20
#endif

// Utilities
uvec4 uTexelFetch1D( usampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

ivec4 iTexelFetch1D( isampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

vec4 texelFetch1D( sampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

vec4 textureSampleBarycoord( sampler2D tex, vec3 barycoord, uvec3 faceIndices ) {

	return
		barycoord.x * texelFetch1D( tex, faceIndices.x ) +
		barycoord.y * texelFetch1D( tex, faceIndices.y ) +
		barycoord.z * texelFetch1D( tex, faceIndices.z );

}

void ndcToCameraRay(
	vec2 coord, mat4 cameraWorld, mat4 invProjectionMatrix,
	out vec3 rayOrigin, out vec3 rayDirection
) {

	// get camera look direction and near plane for camera clipping
	vec4 lookDirection = cameraWorld * vec4( 0.0, 0.0, - 1.0, 0.0 );
	vec4 nearVector = invProjectionMatrix * vec4( 0.0, 0.0, - 1.0, 1.0 );
	float near = abs( nearVector.z / nearVector.w );

	// get the camera direction and position from camera matrices
	vec4 origin = cameraWorld * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec4 direction = invProjectionMatrix * vec4( coord, 0.5, 1.0 );
	direction /= direction.w;
	direction = cameraWorld * direction - origin;

	// slide the origin along the ray until it sits at the near clip plane position
	origin.xyz += direction.xyz * near / dot( direction, lookDirection );

	rayOrigin = origin.xyz;
	rayDirection = direction.xyz;

}
`,_a=`

#ifndef TRI_INTERSECT_EPSILON
#define TRI_INTERSECT_EPSILON 1e-5
#endif

// Raycasting
bool intersectsBounds( vec3 rayOrigin, vec3 rayDirection, vec3 boundsMin, vec3 boundsMax, out float dist ) {

	// https://www.reddit.com/r/opengl/comments/8ntzz5/fast_glsl_ray_box_intersection/
	// https://tavianator.com/2011/ray_box.html
	vec3 invDir = 1.0 / rayDirection;

	// find intersection distances for each plane
	vec3 tMinPlane = invDir * ( boundsMin - rayOrigin );
	vec3 tMaxPlane = invDir * ( boundsMax - rayOrigin );

	// get the min and max distances from each intersection
	vec3 tMinHit = min( tMaxPlane, tMinPlane );
	vec3 tMaxHit = max( tMaxPlane, tMinPlane );

	// get the furthest hit distance
	vec2 t = max( tMinHit.xx, tMinHit.yz );
	float t0 = max( t.x, t.y );

	// get the minimum hit distance
	t = min( tMaxHit.xx, tMaxHit.yz );
	float t1 = min( t.x, t.y );

	// set distance to 0.0 if the ray starts inside the box
	dist = max( t0, 0.0 );

	return t1 >= dist;

}

bool intersectsTriangle(
	vec3 rayOrigin, vec3 rayDirection, vec3 a, vec3 b, vec3 c,
	out vec3 barycoord, out vec3 norm, out float dist, out float side
) {

	// https://stackoverflow.com/questions/42740765/intersection-between-line-and-triangle-in-3d
	vec3 edge1 = b - a;
	vec3 edge2 = c - a;
	norm = cross( edge1, edge2 );

	float det = - dot( rayDirection, norm );
	float invdet = 1.0 / det;

	vec3 AO = rayOrigin - a;
	vec3 DAO = cross( AO, rayDirection );

	vec4 uvt;
	uvt.x = dot( edge2, DAO ) * invdet;
	uvt.y = - dot( edge1, DAO ) * invdet;
	uvt.z = dot( AO, norm ) * invdet;
	uvt.w = 1.0 - uvt.x - uvt.y;

	// set the hit information
	barycoord = uvt.wxy; // arranged in A, B, C order
	dist = uvt.z;
	side = sign( det );
	norm = side * normalize( norm );

	// add an epsilon to avoid misses between triangles
	uvt += vec4( TRI_INTERSECT_EPSILON );

	return all( greaterThanEqual( uvt, vec4( 0.0 ) ) );

}

bool intersectTriangles(
	// geometry info and triangle range
	sampler2D positionAttr, usampler2D indexAttr, uint offset, uint count,

	// ray
	vec3 rayOrigin, vec3 rayDirection,

	// outputs
	inout float minDistance, inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord,
	inout float side, inout float dist
) {

	bool found = false;
	vec3 localBarycoord, localNormal;
	float localDist, localSide;
	for ( uint i = offset, l = offset + count; i < l; i ++ ) {

		uvec3 indices = uTexelFetch1D( indexAttr, i ).xyz;
		vec3 a = texelFetch1D( positionAttr, indices.x ).rgb;
		vec3 b = texelFetch1D( positionAttr, indices.y ).rgb;
		vec3 c = texelFetch1D( positionAttr, indices.z ).rgb;

		if (
			intersectsTriangle( rayOrigin, rayDirection, a, b, c, localBarycoord, localNormal, localDist, localSide )
			&& localDist < minDistance
		) {

			found = true;
			minDistance = localDist;

			faceIndices = uvec4( indices.xyz, i );
			faceNormal = localNormal;

			side = localSide;
			barycoord = localBarycoord;
			dist = localDist;

		}

	}

	return found;

}

bool intersectsBVHNodeBounds( vec3 rayOrigin, vec3 rayDirection, sampler2D bvhBounds, uint currNodeIndex, out float dist ) {

	uint cni2 = currNodeIndex * 2u;
	vec3 boundsMin = texelFetch1D( bvhBounds, cni2 ).xyz;
	vec3 boundsMax = texelFetch1D( bvhBounds, cni2 + 1u ).xyz;
	return intersectsBounds( rayOrigin, rayDirection, boundsMin, boundsMax, dist );

}

// use a macro to hide the fact that we need to expand the struct into separate fields
#define	bvhIntersectFirstHit(		bvh,		rayOrigin, rayDirection, faceIndices, faceNormal, barycoord, side, dist	)	_bvhIntersectFirstHit(		bvh.position, bvh.index, bvh.bvhBounds, bvh.bvhContents,		rayOrigin, rayDirection, faceIndices, faceNormal, barycoord, side, dist	)

bool _bvhIntersectFirstHit(
	// bvh info
	sampler2D bvh_position, usampler2D bvh_index, sampler2D bvh_bvhBounds, usampler2D bvh_bvhContents,

	// ray
	vec3 rayOrigin, vec3 rayDirection,

	// output variables split into separate variables due to output precision
	inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord,
	inout float side, inout float dist
) {

	// stack needs to be twice as long as the deepest tree we expect because
	// we push both the left and right child onto the stack every traversal
	int pointer = 0;
	uint stack[ BVH_STACK_DEPTH ];
	stack[ 0 ] = 0u;

	float triangleDistance = INFINITY;
	bool found = false;
	while ( pointer > - 1 && pointer < BVH_STACK_DEPTH ) {

		uint currNodeIndex = stack[ pointer ];
		pointer --;

		// check if we intersect the current bounds
		float boundsHitDistance;
		if (
			! intersectsBVHNodeBounds( rayOrigin, rayDirection, bvh_bvhBounds, currNodeIndex, boundsHitDistance )
			|| boundsHitDistance > triangleDistance
		) {

			continue;

		}

		uvec2 boundsInfo = uTexelFetch1D( bvh_bvhContents, currNodeIndex ).xy;
		bool isLeaf = bool( boundsInfo.x & 0xffff0000u );

		if ( isLeaf ) {

			uint count = boundsInfo.x & 0x0000ffffu;
			uint offset = boundsInfo.y;

			found = intersectTriangles(
				bvh_position, bvh_index, offset, count,
				rayOrigin, rayDirection, triangleDistance,
				faceIndices, faceNormal, barycoord, side, dist
			) || found;

		} else {

			uint leftIndex = currNodeIndex + 1u;
			uint splitAxis = boundsInfo.x & 0x0000ffffu;
			uint rightIndex = currNodeIndex + boundsInfo.y;

			bool leftToRight = rayDirection[ splitAxis ] >= 0.0;
			uint c1 = leftToRight ? leftIndex : rightIndex;
			uint c2 = leftToRight ? rightIndex : leftIndex;

			// set c2 in the stack so we traverse it later. We need to keep track of a pointer in
			// the stack while we traverse. The second pointer added is the one that will be
			// traversed first
			pointer ++;
			stack[ pointer ] = c2;

			pointer ++;
			stack[ pointer ] = c1;

		}

	}

	return found;

}
`,va=`
struct BVH {

	usampler2D index;
	sampler2D position;

	sampler2D bvhBounds;
	usampler2D bvhContents;

};
`;function ya(e,t,n=0){if(e.isInterleavedBufferAttribute){let r=e.itemSize;for(let i=0,a=e.count;i<a;i++){let a=i+n;t.setX(a,e.getX(i)),r>=2&&t.setY(a,e.getY(i)),r>=3&&t.setZ(a,e.getZ(i)),r>=4&&t.setW(a,e.getW(i))}}else{let r=t.array,i=r.constructor,a=r.BYTES_PER_ELEMENT*e.itemSize*n;new i(r.buffer,a,e.array.length).set(e.array)}}function ba(e,t=null){let n=e.array.constructor,r=e.normalized,i=e.itemSize,a=t===null?e.count:t;return new Gt(new n(i*a),i,r)}function xa(e,t){if(!e&&!t)return!0;if(!!e!=!!t)return!1;let n=e.count===t.count,r=e.normalized===t.normalized,i=e.array.constructor===t.array.constructor,a=e.itemSize===t.itemSize;return!(!n||!r||!i||!a)}function Sa(e){let t=e[0].index!==null,n=new Set(Object.keys(e[0].attributes));if(!e[0].getAttribute(`position`))throw Error(`StaticGeometryGenerator: position attribute is required.`);for(let r=0;r<e.length;++r){let i=e[r],a=0;if(t!==(i.index!==null))throw Error(`StaticGeometryGenerator: All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`);for(let e in i.attributes){if(!n.has(e))throw Error(`StaticGeometryGenerator: All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`);a++}if(a!==n.size)throw Error(`StaticGeometryGenerator: All geometries must have the same number of attributes.`)}}function Ca(e){let t=0;for(let n=0,r=e.length;n<r;n++)t+=e[n].getIndex().count;return t}function wa(e){let t=0;for(let n=0,r=e.length;n<r;n++)t+=e[n].getAttribute(`position`).count;return t}function Ta(e,t,n){e.index&&e.index.count!==t&&e.setIndex(null);let r=e.attributes;for(let t in r)r[t].count!==n&&e.deleteAttribute(t)}function Ea(e,t={},n=new xt){let{useGroups:r=!1,forceUpdate:i=!1,skipAssigningAttributes:a=[],overwriteIndex:o=!0}=t;Sa(e);let s=e[0].index!==null,c=s?Ca(e):-1,l=wa(e);if(Ta(n,c,l),r){let t=0;for(let r=0,i=e.length;r<i;r++){let i=e[r],a;a=s?i.getIndex().count:i.getAttribute(`position`).count,n.addGroup(t,a,r),t+=a}}if(s){let t=!1;if(n.index||(n.setIndex(new Gt(new Uint32Array(c),1,!1)),t=!0),t||o){let r=0,o=0,s=n.getIndex();for(let n=0,c=e.length;n<c;n++){let c=e[n],l=c.getIndex();if(i||t||!a[n])for(let e=0;e<l.count;++e)s.setX(r+e,l.getX(e)+o);r+=l.count,o+=c.getAttribute(`position`).count}}}let u=Object.keys(e[0].attributes);for(let t=0,r=u.length;t<r;t++){let r=!1,o=u[t];if(!n.getAttribute(o)){let t=e[0].getAttribute(o);n.setAttribute(o,ba(t,l)),r=!0}let s=0,c=n.getAttribute(o);for(let t=0,n=e.length;t<n;t++){let n=e[t],l=!i&&!r&&a[t],u=n.getAttribute(o);if(!l){if(o===`color`&&c.itemSize!==u.itemSize)for(let e=s,t=u.count;e<t;e++)u.setXYZW(e,c.getX(e),c.getY(e),c.getZ(e),1);else ya(u,c,s)}s+=u.count}}}function Da(e,t,n){let r=e.index,i=e.attributes.position.count,a=r?r.count:i,o=e.groups;o.length===0&&(o=[{count:a,start:0,materialIndex:0}]);let s=e.getAttribute(`materialIndex`);if(!s||s.count!==i){let t;t=n.length<=255?new Uint8Array(i):new Uint16Array(i),s=new Gt(t,1,!1),e.deleteAttribute(`materialIndex`),e.setAttribute(`materialIndex`,s)}let c=s.array;for(let e=0;e<o.length;e++){let i=o[e],s=i.start,l=i.count,u=Math.min(l,a-s),d=Array.isArray(t)?t[i.materialIndex]:t,f=n.indexOf(d);for(let e=0;e<u;e++){let t=s+e;r&&(t=r.getX(t)),c[t]=f}}}function Oa(e,t){if(!e.index){let t=e.attributes.position.count,n=Array(t);for(let e=0;e<t;e++)n[e]=e;e.setIndex(n)}if(!e.attributes.normal&&t&&t.includes(`normal`)&&e.computeVertexNormals(),!e.attributes.uv&&t&&t.includes(`uv`)){let t=e.attributes.position.count;e.setAttribute(`uv`,new Gt(new Float32Array(t*2),2,!1))}if(!e.attributes.uv2&&t&&t.includes(`uv2`)){let t=e.attributes.position.count;e.setAttribute(`uv2`,new Gt(new Float32Array(t*2),2,!1))}if(!e.attributes.tangent&&t&&t.includes(`tangent`)){if(e.attributes.uv&&e.attributes.normal)e.computeTangents();else{let t=e.attributes.position.count;e.setAttribute(`tangent`,new Gt(new Float32Array(t*4),4,!1))}}if(!e.attributes.color&&t&&t.includes(`color`)){let t=e.attributes.position.count,n=new Float32Array(t*4);n.fill(1),e.setAttribute(`color`,new Gt(n,4))}}function ka(e){let t=0;if(e.byteLength!==0){let n=new Uint8Array(e);for(let r=0;r<e.byteLength;r++){let e=n[r];t=(t<<5)-t+e,t|=0}}return t}function Aa(e){let t=e.uuid,n=Object.values(e.attributes);e.index&&(n.push(e.index),t+=`index|${e.index.version}`);let r=Object.keys(n).sort();for(let e of r){let r=n[e];t+=`${e}_${r.version}|`}return t}function ja(e){let t=e.skeleton;return t?(t.boneTexture||t.computeBoneTexture(),`${ka(t.boneTexture.image.data.buffer)}_${t.boneTexture.uuid}`):null}var Ma=class{constructor(e=null){this.matrixWorld=new bt,this.geometryHash=null,this.skeletonHash=null,this.primitiveCount=-1,e!==null&&this.updateFrom(e)}updateFrom(e){let t=e.geometry,n=(t.index?t.index.count:t.attributes.position.count)/3;this.matrixWorld.copy(e.matrixWorld),this.geometryHash=Aa(t),this.primitiveCount=n,this.skeletonHash=ja(e)}didChange(e){let t=e.geometry,n=(t.index?t.index.count:t.attributes.position.count)/3;return!(this.matrixWorld.equals(e.matrixWorld)&&this.geometryHash===Aa(t)&&this.skeletonHash===ja(e)&&this.primitiveCount===n)}},Na=new U,Pa=new U,Fa=new U,Ia=new At,La=new U,Ra=new U,za=new At,Ba=new At,Va=new bt,Ha=new bt;function Ua(e,t,n){let r=e.skeleton,i=e.geometry,a=r.bones,o=r.boneInverses;za.fromBufferAttribute(i.attributes.skinIndex,t),Ba.fromBufferAttribute(i.attributes.skinWeight,t),Va.elements.fill(0);for(let e=0;e<4;e++){let t=Ba.getComponent(e);if(t!==0){let n=za.getComponent(e);Ha.multiplyMatrices(a[n].matrixWorld,o[n]),Ga(Va,Ha,t)}}return Va.multiply(e.bindMatrix).premultiply(e.bindMatrixInverse),n.transformDirection(Va),n}function Wa(e,t,n,r,i){La.set(0,0,0);for(let a=0,o=e.length;a<o;a++){let o=t[a],s=e[a];o!==0&&(Ra.fromBufferAttribute(s,r),n?La.addScaledVector(Ra,o):La.addScaledVector(Ra.sub(i),o))}i.add(La)}function Ga(e,t,n){let r=e.elements,i=t.elements;for(let e=0,t=i.length;e<t;e++)r[e]+=i[e]*n}function Ka(e){let{index:t,attributes:n}=e;if(t)for(let e=0,n=t.count;e<n;e+=3){let n=t.getX(e),r=t.getX(e+2);t.setX(e,r),t.setX(e+2,n)}else for(let e in n){let t=n[e],r=t.itemSize;for(let e=0,n=t.count;e<n;e+=3)for(let n=0;n<r;n++){let r=t.getComponent(e,n),i=t.getComponent(e+2,n);t.setComponent(e,n,i),t.setComponent(e+2,n,r)}}return e}function qa(e,t={},n=new xt){t={applyWorldTransforms:!0,attributes:[],...t};let r=e.geometry,i=t.applyWorldTransforms,a=t.attributes.includes(`normal`),o=t.attributes.includes(`tangent`),s=r.attributes,c=n.attributes;for(let e in n.attributes)(!t.attributes.includes(e)||!(e in r.attributes))&&n.deleteAttribute(e);!n.index&&r.index&&(n.index=r.index.clone()),c.position||n.setAttribute(`position`,ba(s.position)),a&&!c.normal&&s.normal&&n.setAttribute(`normal`,ba(s.normal)),o&&!c.tangent&&s.tangent&&n.setAttribute(`tangent`,ba(s.tangent)),xa(r.index,n.index),xa(s.position,c.position),a&&xa(s.normal,c.normal),o&&xa(s.tangent,c.tangent);let l=s.position,u=a?s.normal:null,d=o?s.tangent:null,f=r.morphAttributes.position,p=r.morphAttributes.normal,m=r.morphAttributes.tangent,h=r.morphTargetsRelative,g=e.morphTargetInfluences,_=new jt;_.getNormalMatrix(e.matrixWorld),r.index&&n.index.array.set(r.index.array);for(let t=0,n=s.position.count;t<n;t++)Na.fromBufferAttribute(l,t),u&&Pa.fromBufferAttribute(u,t),d&&(Ia.fromBufferAttribute(d,t),Fa.fromBufferAttribute(d,t)),g&&(f&&Wa(f,g,h,t,Na),p&&Wa(p,g,h,t,Pa),m&&Wa(m,g,h,t,Fa)),e.isSkinnedMesh&&(e.applyBoneTransform(t,Na),u&&Ua(e,t,Pa),d&&Ua(e,t,Fa)),i&&Na.applyMatrix4(e.matrixWorld),c.position.setXYZ(t,Na.x,Na.y,Na.z),u&&(i&&Pa.applyNormalMatrix(_),c.normal.setXYZ(t,Pa.x,Pa.y,Pa.z)),d&&(i&&Fa.transformDirection(e.matrixWorld),c.tangent.setXYZW(t,Fa.x,Fa.y,Fa.z,Ia.w));for(let e in t.attributes){let r=t.attributes[e];r!==`position`&&r!==`tangent`&&r!==`normal`&&r in s&&(c[r]||n.setAttribute(r,ba(s[r])),xa(s[r],c[r]),ya(s[r],c[r]))}return e.matrixWorld.determinant()<0&&Ka(n),n}var Ja=class extends xt{constructor(){super(),this.version=0,this.hash=null,this._diff=new Ma}isCompatible(e,t){let n=e.geometry;for(let e=0;e<t.length;e++){let r=t[e],i=n.attributes[r],a=this.attributes[r];if(i&&!xa(i,a))return!1}return!0}updateFrom(e,t){let n=this._diff;return n.didChange(e)?(qa(e,t,this),n.updateFrom(e),this.version++,this.hash=`${this.uuid}_${this.version}`,!0):!1}};function Ya(e,t){for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(e=>{e.isMesh&&t(e)})}function Xa(e){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];Array.isArray(r.material)?t.push(...r.material):t.push(r.material)}return t}function Za(e,t,n){if(e.length===0){t.setIndex(null);let e=t.attributes;for(let n in e)t.deleteAttribute(n);for(let e in n.attributes)t.setAttribute(n.attributes[e],new Gt(new Float32Array,4,!1))}else Ea(e,n,t);for(let e in t.attributes)t.attributes[e].needsUpdate=!0}var Qa=class{constructor(e){this.objects=null,this.useGroups=!0,this.applyWorldTransforms=!0,this.generateMissingAttributes=!0,this.overwriteIndex=!0,this.attributes=[`position`,`normal`,`color`,`tangent`,`uv`,`uv2`],this._intermediateGeometry=new Map,this._geometryMergeSets=new WeakMap,this._mergeOrder=[],this._dummyMesh=null,this.setObjects(e||[])}_getDummyMesh(){if(!this._dummyMesh){let e=new zt,t=new xt;t.setAttribute(`position`,new Gt(new Float32Array(9),3)),this._dummyMesh=new Lt(t,e)}return this._dummyMesh}_getMeshes(){let e=[];return Ya(this.objects,t=>{e.push(t)}),e.sort((e,t)=>e.uuid>t.uuid?1:e.uuid<t.uuid?-1:0),e.length===0&&e.push(this._getDummyMesh()),e}_updateIntermediateGeometries(){let{_intermediateGeometry:e}=this,t=this._getMeshes(),n=new Set(e.keys()),r={attributes:this.attributes,applyWorldTransforms:this.applyWorldTransforms};for(let i=0,a=t.length;i<a;i++){let a=t[i],o=a.uuid;n.delete(o);let s=e.get(o);(!s||!s.isCompatible(a,this.attributes))&&(s&&s.dispose(),s=new Ja,e.set(o,s)),s.updateFrom(a,r)&&this.generateMissingAttributes&&Oa(s,this.attributes)}n.forEach(t=>{e.delete(t)})}setObjects(e){this.objects=Array.isArray(e)?[...e]:[e]}generate(e=new xt){let{useGroups:t,overwriteIndex:n,_intermediateGeometry:r,_geometryMergeSets:i}=this,a=this._getMeshes(),o=[],s=[],c=i.get(e)||[];this._updateIntermediateGeometries();let l=!1;a.length!==c.length&&(l=!0);for(let e=0,t=a.length;e<t;e++){let t=a[e],n=r.get(t.uuid);s.push(n);let i=c[e];!i||i.uuid!==n.uuid?(o.push(!1),l=!0):i.version===n.version?o.push(!0):o.push(!1)}Za(s,e,{useGroups:t,forceUpdate:l,skipAssigningAttributes:o,overwriteIndex:n}),l&&e.dispose(),i.set(e,s.map(e=>({version:e.version,uuid:e.uuid})));let u=0;return l?u=2:o.includes(!1)&&(u=1),{changeType:u,materials:Xa(a),geometry:e}}};function $a(e){let t=new Set;for(let n=0,r=e.length;n<r;n++){let r=e[n];for(let e in r){let n=r[e];n&&n.isTexture&&t.add(n)}}return Array.from(t)}function eo(e){let t=[],n=new Set;for(let r=0,i=e.length;r<i;r++)e[r].traverse(e=>{e.visible&&(e.isRectAreaLight||e.isSpotLight||e.isPointLight||e.isDirectionalLight)&&(t.push(e),e.iesMap&&n.add(e.iesMap))});return{lights:t,iesTextures:Array.from(n).sort((e,t)=>e.uuid<t.uuid?1:e.uuid>t.uuid?-1:0)}}var to=class{get initialized(){return!!this.bvh}constructor(e){this.bvhOptions={},this.attributes=[`position`,`normal`,`tangent`,`color`,`uv`,`uv2`],this.generateBVH=!0,this.bvh=null,this.geometry=new xt,this.staticGeometryGenerator=new Qa(e),this._bvhWorker=null,this._pendingGenerate=null,this._buildAsync=!1,this._materialUuids=null}setObjects(e){this.staticGeometryGenerator.setObjects(e)}setBVHWorker(e){this._bvhWorker=e}async generateAsync(e=null){if(!this._bvhWorker)throw Error(`PathTracingSceneGenerator: "setBVHWorker" must be called before "generateAsync" can be called.`);if(this.bvh instanceof Promise)return this._pendingGenerate||=new Promise(async()=>(await this.bvh,this._pendingGenerate=null,this.generateAsync(e))),this._pendingGenerate;{this._buildAsync=!0;let t=this.generate(e);return this._buildAsync=!1,t.bvh=this.bvh=await t.bvh,t}}generate(e=null){let{staticGeometryGenerator:t,geometry:n,attributes:r}=this,i=t.objects;t.attributes=r,i.forEach(e=>{e.traverse(e=>{e.isSkinnedMesh&&e.skeleton&&e.skeleton.update()})});let a=t.generate(n),o=a.materials,s=a.changeType!==0||this._materialUuids===null||this._materialUuids.length!==length;if(!s){for(let e=0,t=o.length;e<t;e++)if(o[e].uuid!==this._materialUuids[e]){s=!0;break}}let c=$a(o),{lights:l,iesTextures:u}=eo(i);if(s&&(Da(n,o,o),this._materialUuids=o.map(e=>e.uuid)),this.generateBVH){if(this.bvh instanceof Promise)throw Error(`PathTracingSceneGenerator: BVH is already building asynchronously.`);if(a.changeType===2){let t={strategy:2,maxLeafTris:1,indirect:!0,onProgress:e,...this.bvhOptions};this.bvh=this._buildAsync?this._bvhWorker.generate(n,t):new oa(n,t)}else a.changeType===1&&this.bvh.refit()}return{bvhChanged:a.changeType!==0,bvh:this.bvh,needsMaterialIndexUpdate:s,lights:l,iesTextures:u,geometry:n,materials:o,textures:c,objects:i}}},no=class extends it{set needsUpdate(e){super.needsUpdate=!0,this.dispatchEvent({type:`recompilation`})}constructor(e){super(e);for(let e in this.uniforms)Object.defineProperty(this,e,{get(){return this.uniforms[e].value},set(t){this.uniforms[e].value=t}})}setDefine(e,t=void 0){if(t==null){if(e in this.defines)return delete this.defines[e],this.needsUpdate=!0,!0}else if(this.defines[e]!==t)return this.defines[e]=t,this.needsUpdate=!0,!0;return!1}},ro=class extends no{constructor(e){super({blending:0,uniforms:{target1:{value:null},target2:{value:null},opacity:{value:1}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				uniform float opacity;

				uniform sampler2D target1;
				uniform sampler2D target2;

				varying vec2 vUv;

				void main() {

					vec4 color1 = texture2D( target1, vUv );
					vec4 color2 = texture2D( target2, vUv );

					float invOpacity = 1.0 - opacity;
					float totalAlpha = color1.a * invOpacity + color2.a * opacity;

					if ( color1.a != 0.0 || color2.a != 0.0 ) {

						gl_FragColor.rgb = color1.rgb * ( invOpacity * color1.a / totalAlpha ) + color2.rgb * ( opacity * color2.a / totalAlpha );
						gl_FragColor.a = totalAlpha;

					} else {

						gl_FragColor = vec4( 0.0 );

					}

				}`}),this.setValues(e)}};function io(e=1){let t=`uint`;return e>1&&(t=`uvec`+e),`
		${t} sobolReverseBits( ${t} x ) {

			x = ( ( ( x & 0xaaaaaaaau ) >> 1 ) | ( ( x & 0x55555555u ) << 1 ) );
			x = ( ( ( x & 0xccccccccu ) >> 2 ) | ( ( x & 0x33333333u ) << 2 ) );
			x = ( ( ( x & 0xf0f0f0f0u ) >> 4 ) | ( ( x & 0x0f0f0f0fu ) << 4 ) );
			x = ( ( ( x & 0xff00ff00u ) >> 8 ) | ( ( x & 0x00ff00ffu ) << 8 ) );
			return ( ( x >> 16 ) | ( x << 16 ) );

		}

		${t} sobolHashCombine( uint seed, ${t} v ) {

			return seed ^ ( v + ${t}( ( seed << 6 ) + ( seed >> 2 ) ) );

		}

		${t} sobolLaineKarrasPermutation( ${t} x, ${t} seed ) {

			x += seed;
			x ^= x * 0x6c50b47cu;
			x ^= x * 0xb82f1e52u;
			x ^= x * 0xc7afe638u;
			x ^= x * 0x8d22f6e6u;
			return x;

		}

		${t} nestedUniformScrambleBase2( ${t} x, ${t} seed ) {

			x = sobolLaineKarrasPermutation( x, seed );
			x = sobolReverseBits( x );
			return x;

		}
	`}function ao(e=1){let t=`uint`,n=`float`,r=``,i=`.r`,a=`1u`;return e>1&&(t=`uvec`+e,n=`vec`+e,r=e+``,e===2?(i=`.rg`,a=`uvec2( 1u, 2u )`):e===3?(i=`.rgb`,a=`uvec3( 1u, 2u, 3u )`):(i=``,a=`uvec4( 1u, 2u, 3u, 4u )`)),`

		${n} sobol${r}( int effect ) {

			uint seed = sobolGetSeed( sobolBounceIndex, uint( effect ) );
			uint index = sobolPathIndex;

			uint shuffle_seed = sobolHashCombine( seed, 0u );
			uint shuffled_index = nestedUniformScrambleBase2( sobolReverseBits( index ), shuffle_seed );
			${n} sobol_pt = sobolGetTexturePoint( shuffled_index )${i};
			${t} result = ${t}( sobol_pt * 16777216.0 );

			${t} seed2 = sobolHashCombine( seed, ${a} );
			result = nestedUniformScrambleBase2( result, seed2 );

			return SOBOL_FACTOR * ${n}( result >> 8 );

		}
	`}var oo=`

	// Utils
	const float SOBOL_FACTOR = 1.0 / 16777216.0;
	const uint SOBOL_MAX_POINTS = 256u * 256u;

	${io(1)}
	${io(2)}
	${io(3)}
	${io(4)}

	uint sobolHash( uint x ) {

		// finalizer from murmurhash3
		x ^= x >> 16;
		x *= 0x85ebca6bu;
		x ^= x >> 13;
		x *= 0xc2b2ae35u;
		x ^= x >> 16;
		return x;

	}

`,so=`

	const uint SOBOL_DIRECTIONS_1[ 32 ] = uint[ 32 ](
		0x80000000u, 0xc0000000u, 0xa0000000u, 0xf0000000u,
		0x88000000u, 0xcc000000u, 0xaa000000u, 0xff000000u,
		0x80800000u, 0xc0c00000u, 0xa0a00000u, 0xf0f00000u,
		0x88880000u, 0xcccc0000u, 0xaaaa0000u, 0xffff0000u,
		0x80008000u, 0xc000c000u, 0xa000a000u, 0xf000f000u,
		0x88008800u, 0xcc00cc00u, 0xaa00aa00u, 0xff00ff00u,
		0x80808080u, 0xc0c0c0c0u, 0xa0a0a0a0u, 0xf0f0f0f0u,
		0x88888888u, 0xccccccccu, 0xaaaaaaaau, 0xffffffffu
	);

	const uint SOBOL_DIRECTIONS_2[ 32 ] = uint[ 32 ](
		0x80000000u, 0xc0000000u, 0x60000000u, 0x90000000u,
		0xe8000000u, 0x5c000000u, 0x8e000000u, 0xc5000000u,
		0x68800000u, 0x9cc00000u, 0xee600000u, 0x55900000u,
		0x80680000u, 0xc09c0000u, 0x60ee0000u, 0x90550000u,
		0xe8808000u, 0x5cc0c000u, 0x8e606000u, 0xc5909000u,
		0x6868e800u, 0x9c9c5c00u, 0xeeee8e00u, 0x5555c500u,
		0x8000e880u, 0xc0005cc0u, 0x60008e60u, 0x9000c590u,
		0xe8006868u, 0x5c009c9cu, 0x8e00eeeeu, 0xc5005555u
	);

	const uint SOBOL_DIRECTIONS_3[ 32 ] = uint[ 32 ](
		0x80000000u, 0xc0000000u, 0x20000000u, 0x50000000u,
		0xf8000000u, 0x74000000u, 0xa2000000u, 0x93000000u,
		0xd8800000u, 0x25400000u, 0x59e00000u, 0xe6d00000u,
		0x78080000u, 0xb40c0000u, 0x82020000u, 0xc3050000u,
		0x208f8000u, 0x51474000u, 0xfbea2000u, 0x75d93000u,
		0xa0858800u, 0x914e5400u, 0xdbe79e00u, 0x25db6d00u,
		0x58800080u, 0xe54000c0u, 0x79e00020u, 0xb6d00050u,
		0x800800f8u, 0xc00c0074u, 0x200200a2u, 0x50050093u
	);

	const uint SOBOL_DIRECTIONS_4[ 32 ] = uint[ 32 ](
		0x80000000u, 0x40000000u, 0x20000000u, 0xb0000000u,
		0xf8000000u, 0xdc000000u, 0x7a000000u, 0x9d000000u,
		0x5a800000u, 0x2fc00000u, 0xa1600000u, 0xf0b00000u,
		0xda880000u, 0x6fc40000u, 0x81620000u, 0x40bb0000u,
		0x22878000u, 0xb3c9c000u, 0xfb65a000u, 0xddb2d000u,
		0x78022800u, 0x9c0b3c00u, 0x5a0fb600u, 0x2d0ddb00u,
		0xa2878080u, 0xf3c9c040u, 0xdb65a020u, 0x6db2d0b0u,
		0x800228f8u, 0x400b3cdcu, 0x200fb67au, 0xb00ddb9du
	);

	uint getMaskedSobol( uint index, uint directions[ 32 ] ) {

		uint X = 0u;
		for ( int bit = 0; bit < 32; bit ++ ) {

			uint mask = ( index >> bit ) & 1u;
			X ^= mask * directions[ bit ];

		}
		return X;

	}

	vec4 generateSobolPoint( uint index ) {

		if ( index >= SOBOL_MAX_POINTS ) {

			return vec4( 0.0 );

		}

		// NOTE: this sobol "direction" is also available but we can't write out 5 components
		// uint x = index & 0x00ffffffu;
		uint x = sobolReverseBits( getMaskedSobol( index, SOBOL_DIRECTIONS_1 ) ) & 0x00ffffffu;
		uint y = sobolReverseBits( getMaskedSobol( index, SOBOL_DIRECTIONS_2 ) ) & 0x00ffffffu;
		uint z = sobolReverseBits( getMaskedSobol( index, SOBOL_DIRECTIONS_3 ) ) & 0x00ffffffu;
		uint w = sobolReverseBits( getMaskedSobol( index, SOBOL_DIRECTIONS_4 ) ) & 0x00ffffffu;

		return vec4( x, y, z, w ) * SOBOL_FACTOR;

	}

`,co=`

	// Seeds
	uniform sampler2D sobolTexture;
	uint sobolPixelIndex = 0u;
	uint sobolPathIndex = 0u;
	uint sobolBounceIndex = 0u;

	uint sobolGetSeed( uint bounce, uint effect ) {

		return sobolHash(
			sobolHashCombine(
				sobolHashCombine(
					sobolHash( bounce ),
					sobolPixelIndex
				),
				effect
			)
		);

	}

	vec4 sobolGetTexturePoint( uint index ) {

		if ( index >= SOBOL_MAX_POINTS ) {

			index = index % SOBOL_MAX_POINTS;

		}

		uvec2 dim = uvec2( textureSize( sobolTexture, 0 ).xy );
		uint y = index / dim.x;
		uint x = index - y * dim.x;
		vec2 uv = vec2( x, y ) / vec2( dim );
		return texture( sobolTexture, uv );

	}

	${ao(1)}
	${ao(2)}
	${ao(3)}
	${ao(4)}

`,lo=class extends no{constructor(){super({blending:0,uniforms:{resolution:{value:new Ft}},vertexShader:`

				varying vec2 vUv;
				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}
			`,fragmentShader:`

				${oo}
				${so}

				varying vec2 vUv;
				uniform vec2 resolution;
				void main() {

					uint index = uint( gl_FragCoord.y ) * uint( resolution.x ) + uint( gl_FragCoord.x );
					gl_FragColor = generateSobolPoint( index );

				}
			`})}},uo=class{generate(e,t=256){let n=new It(t,t,{type:V,format:Ut,minFilter:H,magFilter:H,generateMipmaps:!1}),r=e.getRenderTarget();e.setRenderTarget(n);let i=new Ct(new lo);return i.material.resolution.set(t,t),i.render(e),e.setRenderTarget(r),i.dispose(),n}},fo=class extends Ht{set bokehSize(e){this.fStop=this.getFocalLength()/e}get bokehSize(){return this.getFocalLength()/this.fStop}constructor(...e){super(...e),this.fStop=1.4,this.apertureBlades=0,this.apertureRotation=0,this.focusDistance=25,this.anamorphicRatio=1}copy(e,t){return super.copy(e,t),this.fStop=e.fStop,this.apertureBlades=e.apertureBlades,this.apertureRotation=e.apertureRotation,this.focusDistance=e.focusDistance,this.anamorphicRatio=e.anamorphicRatio,this}},po=class{constructor(){this.bokehSize=0,this.apertureBlades=0,this.apertureRotation=0,this.focusDistance=10,this.anamorphicRatio=1}updateFrom(e){e instanceof fo?(this.bokehSize=e.bokehSize,this.apertureBlades=e.apertureBlades,this.apertureRotation=e.apertureRotation,this.focusDistance=e.focusDistance,this.anamorphicRatio=e.anamorphicRatio):(this.bokehSize=0,this.apertureRotation=0,this.apertureBlades=0,this.focusDistance=10,this.anamorphicRatio=1)}};function mo(e){let t=new Uint16Array(e.length);for(let n=0,r=e.length;n<r;++n)t[n]=Xe.toHalfFloat(e[n]);return t}function ho(e,t,n=0,r=e.length){let i=n,a=n+r-1;for(;i<a;){let n=i+a>>1;e[n]<t?i=n+1:a=n}return i-n}function go(e,t,n){return .2126*e+.7152*t+.0722*n}function _o(e,t=$e){let n=e.clone();n.source=new et({...n.image});let{width:r,height:i,data:a}=n.image,o=a;if(n.type!==t){o=t===1016?new Uint16Array(a.length):new Float32Array(a.length);let e;e=a instanceof Int8Array||a instanceof Int16Array||a instanceof Int32Array?2**(8*a.BYTES_PER_ELEMENT-1)-1:2**(8*a.BYTES_PER_ELEMENT)-1;for(let r=0,i=a.length;r<i;r++){let i=a[r];n.type===1016&&(i=Xe.fromHalfFloat(a[r])),n.type!==1015&&n.type!==1016&&(i/=e),t===1016&&(o[r]=Xe.toHalfFloat(i))}n.image.data=o,n.type=t}if(n.flipY){let e=o;o=o.slice();for(let t=0;t<i;t++)for(let n=0;n<r;n++){let a=i-t-1,s=4*(t*r+n),c=4*(a*r+n);o[c+0]=e[s+0],o[c+1]=e[s+1],o[c+2]=e[s+2],o[c+3]=e[s+3]}n.flipY=!1,n.image.data=o}return n}var vo=class{constructor(){let e=new ut(mo(new Float32Array([0,0,0,0])),1,1);e.type=$e,e.format=Ut,e.minFilter=Et,e.magFilter=Et,e.wrapS=st,e.wrapT=st,e.generateMipmaps=!1,e.needsUpdate=!0;let t=new ut(mo(new Float32Array([0,1])),1,2);t.type=$e,t.format=Mt,t.minFilter=Et,t.magFilter=Et,t.generateMipmaps=!1,t.needsUpdate=!0;let n=new ut(mo(new Float32Array([0,0,1,1])),2,2);n.type=$e,n.format=Mt,n.minFilter=Et,n.magFilter=Et,n.generateMipmaps=!1,n.needsUpdate=!0,this.map=e,this.marginalWeights=t,this.conditionalWeights=n,this.totalSum=0}getPixelWeight(e,t,n){return go(e,t,n)}dispose(){this.marginalWeights.dispose(),this.conditionalWeights.dispose(),this.map.dispose()}updateFrom(e){let t=_o(e);t.wrapS=st,t.wrapT=qe;let{width:n,height:r,data:i}=t.image,a=new Float32Array(n*r),o=new Float32Array(n*r),s=new Float32Array(r),c=new Float32Array(r),l=0,u=0;for(let e=0;e<r;e++){let t=0;for(let s=0;s<n;s++){let c=e*n+s,u=Xe.fromHalfFloat(i[4*c+0]),d=Xe.fromHalfFloat(i[4*c+1]),f=Xe.fromHalfFloat(i[4*c+2]),p=this.getPixelWeight(u,d,f,e,r);t+=p,l+=p,a[c]=p,o[c]=t}if(t!==0)for(let r=e*n,i=e*n+n;r<i;r++)a[r]/=t,o[r]/=t;u+=t,s[e]=t,c[e]=u}if(u!==0)for(let e=0,t=s.length;e<t;e++)s[e]/=u,c[e]/=u;let d=new Uint16Array(r),f=new Uint16Array(n*r);for(let e=0;e<r;e++){let t=ho(c,(e+1)/r);d[e]=Xe.toHalfFloat((t+.5)/r)}for(let e=0;e<r;e++)for(let t=0;t<n;t++){let r=e*n+t,i=ho(o,(t+1)/n,e*n,n);f[r]=Xe.toHalfFloat((i+.5)/n)}this.dispose();let{marginalWeights:p,conditionalWeights:m}=this;p.image={width:r,height:1,data:d},p.needsUpdate=!0,m.image={width:n,height:r,data:f},m.needsUpdate=!0,this.totalSum=l,this.map=t}},yo=6,bo=11,xo=0,So=1,Co=2,wo=3,To=4,Eo=new U,Do=new U,Oo=new bt,ko=new Ke,Ao=new U,jo=new U,Mo=new U(0,1,0),No=class{constructor(){let e=new ut(new Float32Array(4),1,1);e.format=Ut,e.type=V,e.wrapS=qe,e.wrapT=qe,e.generateMipmaps=!1,e.minFilter=H,e.magFilter=H,this.tex=e,this.count=0}updateFrom(e,t=[]){let n=this.tex,r=Math.max(e.length*yo,1),i=Math.ceil(Math.sqrt(r));n.image.width!==i&&(n.dispose(),n.image.data=new Float32Array(i*i*4),n.image.width=i,n.image.height=i);let a=n.image.data;for(let n=0,r=e.length;n<r;n++){let r=e[n],i=n*yo*4,o=0;for(let e=0;e<24;e++)a[i+e]=0;r.getWorldPosition(Do),a[i+o++]=Do.x,a[i+o++]=Do.y,a[i+o++]=Do.z;let s=xo;if(r.isRectAreaLight&&r.isCircular?s=So:r.isSpotLight?s=Co:r.isDirectionalLight||r.isSunLight?s=wo:r.isPointLight&&(s=To),a[i+o++]=s,a[i+o++]=r.color.r,a[i+o++]=r.color.g,a[i+o++]=r.color.b,a[i+o++]=r.intensity,r.getWorldQuaternion(ko),r.isRectAreaLight)Eo.set(r.width,0,0).applyQuaternion(ko),a[i+o++]=Eo.x,a[i+o++]=Eo.y,a[i+o++]=Eo.z,o++,Do.set(0,r.height,0).applyQuaternion(ko),a[i+o++]=Do.x,a[i+o++]=Do.y,a[i+o++]=Do.z,a[i+o++]=Eo.cross(Do).length()*(r.isCircular?Math.PI/4:1);else if(r.isSpotLight){let e=r.radius||0;Ao.setFromMatrixPosition(r.matrixWorld),jo.setFromMatrixPosition(r.target.matrixWorld),Oo.lookAt(Ao,jo,Mo),ko.setFromRotationMatrix(Oo),Eo.set(1,0,0).applyQuaternion(ko),a[i+o++]=Eo.x,a[i+o++]=Eo.y,a[i+o++]=Eo.z,o++,Do.set(0,1,0).applyQuaternion(ko),a[i+o++]=Do.x,a[i+o++]=Do.y,a[i+o++]=Do.z,a[i+o++]=Math.PI*e*e,a[i+o++]=e,a[i+o++]=r.decay,a[i+o++]=r.distance,a[i+o++]=Math.cos(r.angle),a[i+o++]=Math.cos(r.angle*(1-r.penumbra)),a[i+o++]=r.iesMap?t.indexOf(r.iesMap):-1}else if(r.isPointLight){let e=Eo.setFromMatrixPosition(r.matrixWorld);a[i+o++]=e.x,a[i+o++]=e.y,a[i+o++]=e.z,o++,o+=4,o+=1,a[i+o++]=r.decay,a[i+o++]=r.distance}else if(r.isDirectionalLight){let e=Eo.setFromMatrixPosition(r.matrixWorld),t=Do.setFromMatrixPosition(r.target.matrixWorld);jo.subVectors(e,t).normalize(),a[i+o++]=jo.x,a[i+o++]=jo.y,a[i+o++]=jo.z}else r.isSunLight&&(jo.setFromMatrixPosition(r.matrixWorld).normalize(),a[i+o++]=jo.x,a[i+o++]=jo.y,a[i+o++]=jo.z);a[i+bo]=+!!r.visibleToCameraRays}this.count=e.length;let o=ka(a.buffer);return this.hash!==o&&(this.hash=o,n.needsUpdate=!0,!0)}};function Po(e,t,n,r,i){if(t>r)throw Error();let a=e.length/t,o=e.constructor.BYTES_PER_ELEMENT*8,s=1;switch(e.constructor){case Uint8Array:case Uint16Array:case Uint32Array:s=2**o-1;break;case Int8Array:case Int16Array:case Int32Array:s=2**(o-1)-1}for(let o=0;o<a;o++){let a=4*o,c=t*o;for(let o=0;o<r;o++)n[i+a+o]=t>=o+1?e[c+o]/s:0}}var Fo=class extends ot{constructor(){super(),this._textures=[],this.type=V,this.format=Ut,this.internalFormat=`RGBA32F`}updateAttribute(e,t){let n=this._textures[e];n.updateFrom(t);let r=n.image,i=this.image;if(r.width!==i.width||r.height!==i.height)throw Error(`FloatAttributeTextureArray: Attribute must be the same dimensions when updating single layer.`);let{width:a,height:o,data:s}=i,c=a*o*4*e,l=t.itemSize;l===3&&(l=4),Po(n.image.data,l,s,4,c),this.dispose(),this.needsUpdate=!0}setAttributes(e){let t=e[0].count,n=e.length;for(let r=0,i=n;r<i;r++)if(e[r].count!==t)throw Error(`FloatAttributeTextureArray: All attributes must have the same item count.`);let r=this._textures;for(;r.length<n;){let e=new fa;r.push(e)}for(;r.length>n;)r.pop();for(let t=0,i=n;t<i;t++)r[t].updateFrom(e[t]);let i=r[0].image,a=this.image;(i.width!==a.width||i.height!==a.height||i.depth!==n)&&(a.width=i.width,a.height=i.height,a.depth=n,a.data=new Float32Array(a.width*a.height*a.depth*4));let{data:o,width:s,height:c}=a;for(let t=0,i=n;t<i;t++){let n=r[t],i=s*c*4*t,a=e[t].itemSize;a===3&&(a=4),Po(n.image.data,a,o,4,i)}this.dispose(),this.needsUpdate=!0}},Io=class extends Fo{updateNormalAttribute(e){this.updateAttribute(0,e)}updateTangentAttribute(e){this.updateAttribute(1,e)}updateUvAttribute(e){this.updateAttribute(2,e)}updateColorAttribute(e){this.updateAttribute(3,e)}updateFrom(e,t,n,r){this.setAttributes([e,t,n,r])}};function Lo(e,t){return e.uuid<t.uuid?1:e.uuid>t.uuid?-1:0}function Ro(e){return`${e.source.uuid}:${e.colorSpace}`}function zo(e){let t=new Set,n=[];for(let r=0,i=e.length;r<i;r++){let i=e[r],a=Ro(i);t.has(a)||(t.add(a),n.push(i))}return n}function Bo(e){let t=e.map(e=>e.iesMap||null).filter(e=>e),n=new Set(t);return Array.from(n).sort(Lo)}function Vo(e){let t=new Set;for(let n=0,r=e.length;n<r;n++){let r=e[n];for(let e in r){let n=r[e];n&&n.isTexture&&t.add(n)}}return zo(Array.from(t)).sort(Lo)}function Ho(e){let t=[];return e.traverseVisible(e=>{(e.isRectAreaLight||e.isSpotLight||e.isPointLight||e.isDirectionalLight||e.isSunLight)&&t.push(e)}),t.sort(Lo)}var Uo=188,Wo=class{constructor(){this._features={}}isUsed(e){return e in this._features}setUsed(e,t=!0){t===!1?delete this._features[e]:this._features[e]=!0}reset(){this._features={}}},Go=class extends ut{constructor(){super(new Float32Array(4),1,1),this.format=Ut,this.type=V,this.wrapS=qe,this.wrapT=qe,this.minFilter=H,this.magFilter=H,this.generateMipmaps=!1,this.features=new Wo}updateFrom(e,t){function n(e,t,n=-1){if(t in e&&e[t]){let n=Ro(e[t]);return u[n]}return n}function r(e,t,n){return t in e?e[t]:n}function i(e,t,n,r){let i=e[t]&&e[t].isTexture?e[t]:null;if(i){i.matrixAutoUpdate&&i.updateMatrix();let e=i.matrix.elements,t=0;n[r+t++]=e[0],n[r+t++]=e[3],n[r+t++]=e[6],t++,n[r+t++]=e[1],n[r+t++]=e[4],n[r+t++]=e[7],t++}return 8}let a=0,o=e.length*47,s=Math.ceil(Math.sqrt(o))||1,{image:c,features:l}=this,u={};for(let e=0,n=t.length;e<n;e++)u[Ro(t[e])]=e;c.width!==s&&(this.dispose(),c.data=new Float32Array(s*s*4),c.width=s,c.height=s);let d=c.data;l.reset();for(let t=0,o=e.length;t<o;t++){let o=e[t];if(o.isFogVolumeMaterial){l.setUsed(`FOG`);for(let e=0;e<Uo;e++)d[a+e]=0;d[a+0+0]=o.color.r,d[a+0+1]=o.color.g,d[a+0+2]=o.color.b,d[a+8+3]=r(o,`emissiveIntensity`,0),d[a+12+0]=o.emissive.r,d[a+12+1]=o.emissive.g,d[a+12+2]=o.emissive.b,d[a+52+1]=o.density,d[a+52+3]=0,d[a+56+2]=4,a+=Uo;continue}d[a++]=o.color.r,d[a++]=o.color.g,d[a++]=o.color.b,d[a++]=n(o,`map`),d[a++]=r(o,`metalness`,0),d[a++]=n(o,`metalnessMap`),d[a++]=r(o,`roughness`,0),d[a++]=n(o,`roughnessMap`),d[a++]=r(o,`ior`,1.5),d[a++]=r(o,`transmission`,0),d[a++]=n(o,`transmissionMap`),d[a++]=r(o,`emissiveIntensity`,0),`emissive`in o?(d[a++]=o.emissive.r,d[a++]=o.emissive.g,d[a++]=o.emissive.b):(d[a++]=0,d[a++]=0,d[a++]=0),d[a++]=n(o,`emissiveMap`),d[a++]=n(o,`normalMap`),`normalScale`in o?(d[a++]=o.normalScale.x,d[a++]=o.normalScale.y):(d[a++]=1,d[a++]=1),d[a++]=r(o,`clearcoat`,0),d[a++]=n(o,`clearcoatMap`),d[a++]=r(o,`clearcoatRoughness`,0),d[a++]=n(o,`clearcoatRoughnessMap`),d[a++]=n(o,`clearcoatNormalMap`),`clearcoatNormalScale`in o?(d[a++]=o.clearcoatNormalScale.x,d[a++]=o.clearcoatNormalScale.y):(d[a++]=1,d[a++]=1),a++,d[a++]=r(o,`sheen`,0),`sheenColor`in o?(d[a++]=o.sheenColor.r,d[a++]=o.sheenColor.g,d[a++]=o.sheenColor.b):(d[a++]=0,d[a++]=0,d[a++]=0),d[a++]=n(o,`sheenColorMap`),d[a++]=r(o,`sheenRoughness`,0),d[a++]=n(o,`sheenRoughnessMap`),d[a++]=n(o,`iridescenceMap`),d[a++]=n(o,`iridescenceThicknessMap`),d[a++]=r(o,`iridescence`,0),d[a++]=r(o,`iridescenceIOR`,1.3);let s=r(o,`iridescenceThicknessRange`,[100,400]);d[a++]=s[0],d[a++]=s[1],`specularColor`in o?(d[a++]=o.specularColor.r,d[a++]=o.specularColor.g,d[a++]=o.specularColor.b):(d[a++]=1,d[a++]=1,d[a++]=1),d[a++]=n(o,`specularColorMap`),d[a++]=r(o,`specularIntensity`,1),d[a++]=n(o,`specularIntensityMap`);let c=r(o,`thickness`,0)===0&&r(o,`attenuationDistance`,1/0)===1/0;if(d[a++]=Number(c),a++,`attenuationColor`in o?(d[a++]=o.attenuationColor.r,d[a++]=o.attenuationColor.g,d[a++]=o.attenuationColor.b):(d[a++]=1,d[a++]=1,d[a++]=1),d[a++]=r(o,`attenuationDistance`,1/0),d[a++]=n(o,`alphaMap`),d[a++]=o.opacity,d[a++]=o.alphaTest,!c&&o.transmission>0)d[a++]=0;else switch(o.side){case 0:d[a++]=1;break;case 1:d[a++]=-1;break;case 2:d[a++]=0}d[a++]=Number(r(o,`matte`,!1)),d[a++]=Number(r(o,`castShadow`,!0)),d[a++]=Number(o.vertexColors)|Number(o.flatShading)<<1,d[a++]=Number(o.transparent),a+=i(o,`map`,d,a),a+=i(o,`metalnessMap`,d,a),a+=i(o,`roughnessMap`,d,a),a+=i(o,`transmissionMap`,d,a),a+=i(o,`emissiveMap`,d,a),a+=i(o,`normalMap`,d,a),a+=i(o,`clearcoatMap`,d,a),a+=i(o,`clearcoatNormalMap`,d,a),a+=i(o,`clearcoatRoughnessMap`,d,a),a+=i(o,`sheenColorMap`,d,a),a+=i(o,`sheenRoughnessMap`,d,a),a+=i(o,`iridescenceMap`,d,a),a+=i(o,`iridescenceThicknessMap`,d,a),a+=i(o,`specularColorMap`,d,a),a+=i(o,`specularIntensityMap`,d,a),a+=i(o,`alphaMap`,d,a)}let f=ka(d.buffer);return this.hash!==f&&(this.hash=f,this.needsUpdate=!0,!0)}},Ko=new Nt;function qo(e){return e?`${e.uuid}:${e.version}`:null}function Jo(e,t){for(let n in t)n in e&&(e[n]=t[n])}var Yo=class extends yt{constructor(e,t,n){let r={format:Ut,type:Ue,minFilter:Et,magFilter:Et,wrapS:st,wrapT:st,generateMipmaps:!1,...n};super(e,t,1,r),Jo(this.texture,r),this.texture.setTextures=(...e)=>{this.setTextures(...e)},this.hashes=[null];let i=new Ct(new Xo);this.fsQuad=i}setTextures(e,t,n=this.width,r=this.height){let i=e.getRenderTarget(),a=e.toneMapping,o=e.getClearAlpha();e.getClearColor(Ko);let s=t.length||1;(n!==this.width||r!==this.height||this.depth!==s)&&(this.setSize(n,r,s),this.hashes=Array(s).fill(null)),e.setClearColor(0,0),e.toneMapping=0;let c=this.fsQuad,l=this.hashes,u=!1;for(let n=0,r=s;n<r;n++){let r=t[n],i=qo(r);r&&(l[n]!==i||r.isWebGLRenderTarget)&&(r.matrixAutoUpdate=!1,r.matrix.identity(),c.material.map=r,e.setRenderTarget(this,n),c.render(e),r.updateMatrix(),r.matrixAutoUpdate=!0,l[n]=i,u=!0)}return c.material.map=null,e.setClearColor(Ko,o),e.setRenderTarget(i),e.toneMapping=a,u}dispose(){super.dispose(),this.fsQuad.dispose()}},Xo=class extends it{get map(){return this.uniforms.map.value}set map(e){this.uniforms.map.value=e}constructor(){super({uniforms:{map:{value:null}},vertexShader:`
				varying vec2 vUv;
				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}
			`,fragmentShader:`
				uniform sampler2D map;
				varying vec2 vUv;
				void main() {

					gl_FragColor = texture2D( map, vUv );

				}
			`})}};function Zo(e,t=Math.random()){for(let n=e.length-1;n>0;n--){let r=Math.floor(t()*(n+1)),i=e[n];e[n]=e[r],e[r]=i}return e}var Qo=class{constructor(e,t,n=Math.random){let r=e**t,i=new Uint16Array(r),a=r;for(let e=0;e<r;e++)i[e]=e;this.samples=new Float32Array(t),this.strataCount=e,this.reset=function(){for(let e=0;e<r;e++)i[e]=e;a=0},this.reshuffle=function(){a=0},this.next=function(){let{samples:r}=this;a>=i.length&&(Zo(i,n),this.reshuffle());let o=i[a++];for(let i=0;i<t;i++)r[i]=(o%e+n())/e,o=Math.floor(o/e);return r}}},$o=class{constructor(e,t,n=Math.random){let r=0;for(let e of t)r+=e;let i=new Float32Array(r),a=[],o=0;for(let r of t){let t=new Qo(e,r,n);t.samples=new Float32Array(i.buffer,o,t.samples.length),o+=t.samples.length*4,a.push(t)}this.samples=i,this.strataCount=e,this.next=function(){for(let e of a)e.next();return i},this.reshuffle=function(){for(let e of a)e.reshuffle()},this.reset=function(){for(let e of a)e.reset()}}},es=class{constructor(e=0){this.m=2147483648,this.a=1103515245,this.c=12345,this.seed=e}nextInt(){return this.seed=(this.a*this.seed+this.c)%this.m,this.seed}nextFloat(){return this.nextInt()/(this.m-1)}},ts=class extends ut{constructor(e=1,t=1,n=8){super(new Float32Array(1),1,1,Ut,V),this.minFilter=H,this.magFilter=H,this.strata=n,this.sampler=null,this.generator=new es,this.stableNoise=!1,this.random=()=>this.stableNoise?this.generator.nextFloat():Math.random(),this.init(e,t,n)}init(e=this.image.height,t=this.image.width,n=this.strata){let{image:r}=this;if(r.width===t&&r.height===e&&this.sampler!==null)return;let i=new $o(n,Array(e*t).fill(4),this.random);r.width=t,r.height=e,r.data=i.samples,this.sampler=i,this.dispose(),this.next()}next(){this.sampler.next(),this.needsUpdate=!0}reset(){this.sampler.reset(),this.generator.seed=0}};function ns(e,t=Math.random){for(let n=e.length-1;n>0;n--){let r=~~((t()-1e-6)*n),i=e[n];e[n]=e[r],e[r]=i}}function rs(e,t){e.fill(0);for(let n=0;n<t;n++)e[n]=1}var is=class{constructor(e){this.count=0,this.size=-1,this.sigma=-1,this.radius=-1,this.lookupTable=null,this.score=null,this.binaryPattern=null,this.resize(e),this.setSigma(1.5)}findVoid(){let{score:e,binaryPattern:t}=this,n=1/0,r=-1;for(let i=0,a=t.length;i<a;i++){if(t[i]!==0)continue;let a=e[i];a<n&&(n=a,r=i)}return r}findCluster(){let{score:e,binaryPattern:t}=this,n=-1/0,r=-1;for(let i=0,a=t.length;i<a;i++){if(t[i]!==1)continue;let a=e[i];a>n&&(n=a,r=i)}return r}setSigma(e){if(e===this.sigma)return;let t=~~(Math.sqrt(20*e**2)+1),n=2*t+1,r=new Float32Array(n*n),i=e*e;for(let e=-t;e<=t;e++)for(let a=-t;a<=t;a++){let o=(t+a)*n+e+t,s=e*e+a*a;r[o]=Math.E**(-s/(2*i))}this.lookupTable=r,this.sigma=e,this.radius=t}resize(e){this.size!==e&&(this.size=e,this.score=new Float32Array(e*e),this.binaryPattern=new Uint8Array(e*e))}invert(){let{binaryPattern:e,score:t,size:n}=this;t.fill(0);for(let t=0,r=e.length;t<r;t++)if(e[t]===0){let r=~~(t/n),i=t-r*n;this.updateScore(i,r,1),e[t]=1}else e[t]=0}updateScore(e,t,n){let{size:r,score:i,lookupTable:a}=this,o=this.radius,s=2*o+1;for(let c=-o;c<=o;c++)for(let l=-o;l<=o;l++){let u=a[(o+l)*s+c+o],d=e+c;d=d<0?r+d:d%r;let f=t+l;f=f<0?r+f:f%r;let p=f*r+d;i[p]+=n*u}}addPointIndex(e){this.binaryPattern[e]=1;let t=this.size,n=~~(e/t),r=e-n*t;this.updateScore(r,n,1),this.count++}removePointIndex(e){this.binaryPattern[e]=0;let t=this.size,n=~~(e/t),r=e-n*t;this.updateScore(r,n,-1),this.count--}copy(e){this.resize(e.size),this.score.set(e.score),this.binaryPattern.set(e.binaryPattern),this.setSigma(e.sigma),this.count=e.count}},as=class{constructor(){this.random=Math.random,this.sigma=1.5,this.size=64,this.majorityPointsRatio=.1,this.samples=new is(1),this.savedSamples=new is(1)}generate(){let{samples:e,savedSamples:t,sigma:n,majorityPointsRatio:r,size:i}=this;e.resize(i),e.setSigma(n);let a=Math.floor(i*i*r),o=e.binaryPattern;rs(o,a),ns(o,this.random);for(let t=0,n=o.length;t<n;t++)o[t]===1&&e.addPointIndex(t);for(;;){let t=e.findCluster();e.removePointIndex(t);let n=e.findVoid();if(t===n){e.addPointIndex(t);break}e.addPointIndex(n)}let s=new Uint32Array(i*i);t.copy(e);let c;for(c=e.count-1;c>=0;){let t=e.findCluster();e.removePointIndex(t),s[t]=c,c--}let l=i*i;for(c=t.count;c<l/2;){let e=t.findVoid();t.addPointIndex(e),s[e]=c,c++}for(t.invert();c<l;){let e=t.findCluster();t.removePointIndex(e),s[e]=c,c++}return{data:s,maxValue:l}}};function os(e){return e>=3?4:e}function ss(e){switch(e){case 1:return Mt;case 2:return Ye;default:return Ut}}var cs=class extends ut{constructor(e=64,t=1){super(new Float32Array(4),1,1,Ut,V),this.minFilter=H,this.magFilter=H,this.size=e,this.channels=t,this.update()}update(){let e=this.channels,t=this.size,n=new as;n.channels=e,n.size=t;let r=os(e),i=ss(r);(this.image.width!==t||i!==this.format)&&(this.image.width=t,this.image.height=t,this.image.data=new Float32Array(t**2*r),this.format=i,this.dispose());let a=this.image.data;for(let t=0,i=e;t<i;t++){let e=n.generate(),i=e.data,o=e.maxValue;for(let e=0,n=i.length;e<n;e++){let n=i[e]/o;a[e*r+t]=n}}this.needsUpdate=!0}},ls=`

	struct PhysicalCamera {

		float focusDistance;
		float anamorphicRatio;
		float bokehSize;
		int apertureBlades;
		float apertureRotation;

	};

`,us=`

	struct EquirectHdrInfo {

		sampler2D marginalWeights;
		sampler2D conditionalWeights;
		sampler2D map;

		float totalSum;

	};

`,ds=`

	#define RECT_AREA_LIGHT_TYPE 0
	#define CIRC_AREA_LIGHT_TYPE 1
	#define SPOT_LIGHT_TYPE 2
	#define DIR_LIGHT_TYPE 3
	#define POINT_LIGHT_TYPE 4

	struct LightsInfo {

		sampler2D tex;
		uint count;

	};

	struct Light {

		vec3 position;
		int type;

		vec3 color;
		float intensity;

		vec3 u;
		vec3 v;
		float area;

		// spot light fields
		float radius;
		float near;
		float decay;
		float distance;
		float coneCos;
		float penumbraCos;
		int iesProfile;

	};

	Light readLightInfo( sampler2D tex, uint index ) {

		uint i = index * 6u;

		vec4 s0 = texelFetch1D( tex, i + 0u );
		vec4 s1 = texelFetch1D( tex, i + 1u );
		vec4 s2 = texelFetch1D( tex, i + 2u );
		vec4 s3 = texelFetch1D( tex, i + 3u );

		Light l;
		l.position = s0.rgb;
		l.type = int( round( s0.a ) );

		l.color = s1.rgb;
		l.intensity = s1.a;

		l.u = s2.rgb;
		l.v = s3.rgb;
		l.area = s3.a;

		if ( l.type == SPOT_LIGHT_TYPE || l.type == POINT_LIGHT_TYPE ) {

			vec4 s4 = texelFetch1D( tex, i + 4u );
			vec4 s5 = texelFetch1D( tex, i + 5u );
			l.radius = s4.r;
			l.decay = s4.g;
			l.distance = s4.b;
			l.coneCos = s4.a;

			l.penumbraCos = s5.r;
			l.iesProfile = int( round( s5.g ) );

		} else {

			l.radius = 0.0;
			l.decay = 0.0;
			l.distance = 0.0;

			l.coneCos = 0.0;
			l.penumbraCos = 0.0;
			l.iesProfile = - 1;

		}

		return l;

	}

`,fs=`

	struct Material {

		vec3 color;
		int map;

		float metalness;
		int metalnessMap;

		float roughness;
		int roughnessMap;

		float ior;
		float transmission;
		int transmissionMap;

		float emissiveIntensity;
		vec3 emissive;
		int emissiveMap;

		int normalMap;
		vec2 normalScale;

		float clearcoat;
		int clearcoatMap;
		int clearcoatNormalMap;
		vec2 clearcoatNormalScale;
		float clearcoatRoughness;
		int clearcoatRoughnessMap;

		int iridescenceMap;
		int iridescenceThicknessMap;
		float iridescence;
		float iridescenceIor;
		float iridescenceThicknessMinimum;
		float iridescenceThicknessMaximum;

		vec3 specularColor;
		int specularColorMap;

		float specularIntensity;
		int specularIntensityMap;
		bool thinFilm;

		vec3 attenuationColor;
		float attenuationDistance;

		int alphaMap;

		bool castShadow;
		float opacity;
		float alphaTest;

		float side;
		bool matte;

		float sheen;
		vec3 sheenColor;
		int sheenColorMap;
		float sheenRoughness;
		int sheenRoughnessMap;

		bool vertexColors;
		bool flatShading;
		bool transparent;
		bool fogVolume;

		mat3 mapTransform;
		mat3 metalnessMapTransform;
		mat3 roughnessMapTransform;
		mat3 transmissionMapTransform;
		mat3 emissiveMapTransform;
		mat3 normalMapTransform;
		mat3 clearcoatMapTransform;
		mat3 clearcoatNormalMapTransform;
		mat3 clearcoatRoughnessMapTransform;
		mat3 sheenColorMapTransform;
		mat3 sheenRoughnessMapTransform;
		mat3 iridescenceMapTransform;
		mat3 iridescenceThicknessMapTransform;
		mat3 specularColorMapTransform;
		mat3 specularIntensityMapTransform;
		mat3 alphaMapTransform;

	};

	mat3 readTextureTransform( sampler2D tex, uint index ) {

		mat3 textureTransform;

		vec4 row1 = texelFetch1D( tex, index );
		vec4 row2 = texelFetch1D( tex, index + 1u );

		textureTransform[0] = vec3(row1.r, row2.r, 0.0);
		textureTransform[1] = vec3(row1.g, row2.g, 0.0);
		textureTransform[2] = vec3(row1.b, row2.b, 1.0);

		return textureTransform;

	}

	Material readMaterialInfo( sampler2D tex, uint index ) {

		uint i = index * uint( MATERIAL_PIXELS );

		vec4 s0 = texelFetch1D( tex, i + 0u );
		vec4 s1 = texelFetch1D( tex, i + 1u );
		vec4 s2 = texelFetch1D( tex, i + 2u );
		vec4 s3 = texelFetch1D( tex, i + 3u );
		vec4 s4 = texelFetch1D( tex, i + 4u );
		vec4 s5 = texelFetch1D( tex, i + 5u );
		vec4 s6 = texelFetch1D( tex, i + 6u );
		vec4 s7 = texelFetch1D( tex, i + 7u );
		vec4 s8 = texelFetch1D( tex, i + 8u );
		vec4 s9 = texelFetch1D( tex, i + 9u );
		vec4 s10 = texelFetch1D( tex, i + 10u );
		vec4 s11 = texelFetch1D( tex, i + 11u );
		vec4 s12 = texelFetch1D( tex, i + 12u );
		vec4 s13 = texelFetch1D( tex, i + 13u );
		vec4 s14 = texelFetch1D( tex, i + 14u );

		Material m;
		m.color = s0.rgb;
		m.map = int( round( s0.a ) );

		m.metalness = s1.r;
		m.metalnessMap = int( round( s1.g ) );
		m.roughness = s1.b;
		m.roughnessMap = int( round( s1.a ) );

		m.ior = s2.r;
		m.transmission = s2.g;
		m.transmissionMap = int( round( s2.b ) );
		m.emissiveIntensity = s2.a;

		m.emissive = s3.rgb;
		m.emissiveMap = int( round( s3.a ) );

		m.normalMap = int( round( s4.r ) );
		m.normalScale = s4.gb;

		m.clearcoat = s4.a;
		m.clearcoatMap = int( round( s5.r ) );
		m.clearcoatRoughness = s5.g;
		m.clearcoatRoughnessMap = int( round( s5.b ) );
		m.clearcoatNormalMap = int( round( s5.a ) );
		m.clearcoatNormalScale = s6.rg;

		m.sheen = s6.a;
		m.sheenColor = s7.rgb;
		m.sheenColorMap = int( round( s7.a ) );
		m.sheenRoughness = s8.r;
		m.sheenRoughnessMap = int( round( s8.g ) );

		m.iridescenceMap = int( round( s8.b ) );
		m.iridescenceThicknessMap = int( round( s8.a ) );
		m.iridescence = s9.r;
		m.iridescenceIor = s9.g;
		m.iridescenceThicknessMinimum = s9.b;
		m.iridescenceThicknessMaximum = s9.a;

		m.specularColor = s10.rgb;
		m.specularColorMap = int( round( s10.a ) );

		m.specularIntensity = s11.r;
		m.specularIntensityMap = int( round( s11.g ) );
		m.thinFilm = bool( s11.b );

		m.attenuationColor = s12.rgb;
		m.attenuationDistance = s12.a;

		m.alphaMap = int( round( s13.r ) );

		m.opacity = s13.g;
		m.alphaTest = s13.b;
		m.side = s13.a;

		m.matte = bool( s14.r );
		m.castShadow = bool( s14.g );
		m.vertexColors = bool( int( s14.b ) & 1 );
		m.flatShading = bool( int( s14.b ) & 2 );
		m.fogVolume = bool( int( s14.b ) & 4 );
		m.transparent = bool( s14.a );

		uint firstTextureTransformIdx = i + 15u;

		// mat3( 1.0 ) is an identity matrix
		m.mapTransform = m.map == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx );
		m.metalnessMapTransform = m.metalnessMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 2u );
		m.roughnessMapTransform = m.roughnessMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 4u );
		m.transmissionMapTransform = m.transmissionMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 6u );
		m.emissiveMapTransform = m.emissiveMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 8u );
		m.normalMapTransform = m.normalMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 10u );
		m.clearcoatMapTransform = m.clearcoatMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 12u );
		m.clearcoatNormalMapTransform = m.clearcoatNormalMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 14u );
		m.clearcoatRoughnessMapTransform = m.clearcoatRoughnessMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 16u );
		m.sheenColorMapTransform = m.sheenColorMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 18u );
		m.sheenRoughnessMapTransform = m.sheenRoughnessMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 20u );
		m.iridescenceMapTransform = m.iridescenceMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 22u );
		m.iridescenceThicknessMapTransform = m.iridescenceThicknessMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 24u );
		m.specularColorMapTransform = m.specularColorMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 26u );
		m.specularIntensityMapTransform = m.specularIntensityMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 28u );
		m.alphaMapTransform = m.alphaMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 30u );

		return m;

	}

`,ps=`

	struct SurfaceRecord {

		// surface type
		bool volumeParticle;

		// geometry
		vec3 faceNormal;
		bool frontFace;
		vec3 normal;
		mat3 normalBasis;
		mat3 normalInvBasis;

		// cached properties
		float eta;
		float f0;

		// material
		float roughness;
		float filteredRoughness;
		float metalness;
		vec3 color;
		vec3 emission;

		// transmission
		float ior;
		float transmission;
		bool thinFilm;
		vec3 attenuationColor;
		float attenuationDistance;

		// clearcoat
		vec3 clearcoatNormal;
		mat3 clearcoatBasis;
		mat3 clearcoatInvBasis;
		float clearcoat;
		float clearcoatRoughness;
		float filteredClearcoatRoughness;

		// sheen
		float sheen;
		vec3 sheenColor;
		float sheenRoughness;

		// iridescence
		float iridescence;
		float iridescenceIor;
		float iridescenceThickness;

		// specular
		vec3 specularColor;
		float specularIntensity;
	};

	struct ScatterRecord {
		float specularPdf;
		float pdf;
		vec3 direction;
		vec3 color;
	};

`,ms=`

	// samples the the given environment map in the given direction
	vec3 sampleEquirectColor( sampler2D envMap, vec3 direction ) {

		return texture2D( envMap, equirectDirectionToUv( direction ) ).rgb;

	}

	// gets the pdf of the given direction to sample
	float equirectDirectionPdf( vec3 direction ) {

		vec2 uv = equirectDirectionToUv( direction );
		float theta = uv.y * PI;
		float sinTheta = sin( theta );
		if ( sinTheta == 0.0 ) {

			return 0.0;

		}

		return 1.0 / ( 2.0 * PI * PI * sinTheta );

	}

	// samples the color given env map with CDF and returns the pdf of the direction
	float sampleEquirect( vec3 direction, inout vec3 color ) {

		float totalSum = envMapInfo.totalSum;
		if ( totalSum == 0.0 ) {

			color = vec3( 0.0 );
			return 1.0;

		}

		vec2 uv = equirectDirectionToUv( direction );
		color = texture2D( envMapInfo.map, uv ).rgb;

		float lum = luminance( color );
		ivec2 resolution = textureSize( envMapInfo.map, 0 );
		float pdf = lum / totalSum;

		return float( resolution.x * resolution.y ) * pdf * equirectDirectionPdf( direction );

	}

	// samples a direction of the envmap with color and retrieves pdf
	float sampleEquirectProbability( vec2 r, inout vec3 color, inout vec3 direction ) {

		// sample env map cdf
		float v = texture2D( envMapInfo.marginalWeights, vec2( r.x, 0.0 ) ).x;
		float u = texture2D( envMapInfo.conditionalWeights, vec2( r.y, v ) ).x;
		vec2 uv = vec2( u, v );

		vec3 derivedDirection = equirectUvToDirection( uv );
		direction = derivedDirection;
		color = texture2D( envMapInfo.map, uv ).rgb;

		float totalSum = envMapInfo.totalSum;
		float lum = luminance( color );
		ivec2 resolution = textureSize( envMapInfo.map, 0 );
		float pdf = lum / totalSum;

		return float( resolution.x * resolution.y ) * pdf * equirectDirectionPdf( direction );

	}
`,hs=`

	float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {

		return smoothstep( coneCosine, penumbraCosine, angleCosine );

	}

	float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {

		// based upon Frostbite 3 Moving to Physically-based Rendering
		// page 32, equation 26: E[window1]
		// https://seblagarde.files.wordpress.com/2015/07/course_notes_moving_frostbite_to_pbr_v32.pdf
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), EPSILON );

		if ( cutoffDistance > 0.0 ) {

			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );

		}

		return distanceFalloff;

	}

	float getPhotometricAttenuation( sampler2DArray iesProfiles, int iesProfile, vec3 posToLight, vec3 lightDir, vec3 u, vec3 v ) {

		float cosTheta = dot( posToLight, lightDir );
		float angle = acos( cosTheta ) / PI;

		return texture2D( iesProfiles, vec3( angle, 0.0, iesProfile ) ).r;

	}

	struct LightRecord {

		float dist;
		vec3 direction;
		float pdf;
		vec3 emission;
		int type;

	};

	bool intersectLightAtIndex( sampler2D lights, vec3 rayOrigin, vec3 rayDirection, uint l, inout LightRecord lightRec ) {

		bool didHit = false;
		Light light = readLightInfo( lights, l );

		vec3 u = light.u;
		vec3 v = light.v;

		// check for backface
		vec3 normal = normalize( cross( u, v ) );
		if ( dot( normal, rayDirection ) > 0.0 ) {

			u *= 1.0 / dot( u, u );
			v *= 1.0 / dot( v, v );

			float dist;

			// MIS / light intersection is not supported for punctual lights.
			if(
				( light.type == RECT_AREA_LIGHT_TYPE && intersectsRectangle( light.position, normal, u, v, rayOrigin, rayDirection, dist ) ) ||
				( light.type == CIRC_AREA_LIGHT_TYPE && intersectsCircle( light.position, normal, u, v, rayOrigin, rayDirection, dist ) )
			) {

				float cosTheta = dot( rayDirection, normal );
				didHit = true;
				lightRec.dist = dist;
				lightRec.pdf = ( dist * dist ) / ( light.area * cosTheta );
				lightRec.emission = light.color * light.intensity;
				lightRec.direction = rayDirection;
				lightRec.type = light.type;

			}

		}

		return didHit;

	}

	LightRecord randomAreaLightSample( Light light, vec3 rayOrigin, vec2 ruv ) {

		vec3 randomPos;
		if( light.type == RECT_AREA_LIGHT_TYPE ) {

			// rectangular area light
			randomPos = light.position + light.u * ( ruv.x - 0.5 ) + light.v * ( ruv.y - 0.5 );

		} else if( light.type == CIRC_AREA_LIGHT_TYPE ) {

			// circular area light
			float r = 0.5 * sqrt( ruv.x );
			float theta = ruv.y * 2.0 * PI;
			float x = r * cos( theta );
			float y = r * sin( theta );

			randomPos = light.position + light.u * x + light.v * y;

		}

		vec3 toLight = randomPos - rayOrigin;
		float lightDistSq = dot( toLight, toLight );
		float dist = sqrt( lightDistSq );
		vec3 direction = toLight / dist;
		vec3 lightNormal = normalize( cross( light.u, light.v ) );

		LightRecord lightRec;
		lightRec.type = light.type;
		lightRec.emission = light.color * light.intensity;
		lightRec.dist = dist;
		lightRec.direction = direction;

		// TODO: the denominator is potentially zero
		lightRec.pdf = lightDistSq / ( light.area * dot( direction, lightNormal ) );

		return lightRec;

	}

	LightRecord randomSpotLightSample( Light light, sampler2DArray iesProfiles, vec3 rayOrigin, vec2 ruv ) {

		float radius = light.radius * sqrt( ruv.x );
		float theta = ruv.y * 2.0 * PI;
		float x = radius * cos( theta );
		float y = radius * sin( theta );

		vec3 u = light.u;
		vec3 v = light.v;
		vec3 normal = normalize( cross( u, v ) );

		float angle = acos( light.coneCos );
		float angleTan = tan( angle );
		float startDistance = light.radius / max( angleTan, EPSILON );

		vec3 randomPos = light.position - normal * startDistance + u * x + v * y;
		vec3 toLight = randomPos - rayOrigin;
		float lightDistSq = dot( toLight, toLight );
		float dist = sqrt( lightDistSq );

		vec3 direction = toLight / max( dist, EPSILON );
		float cosTheta = dot( direction, normal );

		float spotAttenuation = light.iesProfile != - 1 ?
			getPhotometricAttenuation( iesProfiles, light.iesProfile, direction, normal, u, v ) :
			getSpotAttenuation( light.coneCos, light.penumbraCos, cosTheta );

		float distanceAttenuation = getDistanceAttenuation( dist, light.distance, light.decay );
		LightRecord lightRec;
		lightRec.type = light.type;
		lightRec.dist = dist;
		lightRec.direction = direction;
		lightRec.emission = light.color * light.intensity * distanceAttenuation * spotAttenuation;
		lightRec.pdf = 1.0;

		return lightRec;

	}

	LightRecord randomLightSample( sampler2D lights, sampler2DArray iesProfiles, uint lightCount, vec3 rayOrigin, vec3 ruv ) {

		LightRecord result;

		// pick a random light
		uint l = uint( ruv.x * float( lightCount ) );
		Light light = readLightInfo( lights, l );

		if ( light.type == SPOT_LIGHT_TYPE ) {

			result = randomSpotLightSample( light, iesProfiles, rayOrigin, ruv.yz );

		} else if ( light.type == POINT_LIGHT_TYPE ) {

			vec3 lightRay = light.u - rayOrigin;
			float lightDist = length( lightRay );
			float cutoffDistance = light.distance;
			float distanceFalloff = 1.0 / max( pow( lightDist, light.decay ), 0.01 );
			if ( cutoffDistance > 0.0 ) {

				distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDist / cutoffDistance ) ) );

			}

			LightRecord rec;
			rec.direction = normalize( lightRay );
			rec.dist = length( lightRay );
			rec.pdf = 1.0;
			rec.emission = light.color * light.intensity * distanceFalloff;
			rec.type = light.type;
			result = rec;

		} else if ( light.type == DIR_LIGHT_TYPE ) {

			LightRecord rec;
			rec.dist = 1e10;
			rec.direction = light.u;
			rec.pdf = 1.0;
			rec.emission = light.color * light.intensity;
			rec.type = light.type;

			result = rec;

		} else {

			// sample the light
			result = randomAreaLightSample( light, rayOrigin, ruv.yz );

		}

		return result;

	}

`,gs=`

	vec3 sampleHemisphere( vec3 n, vec2 uv ) {

		// https://www.rorydriscoll.com/2009/01/07/better-sampling/
		// https://graphics.pixar.com/library/OrthonormalB/paper.pdf
		float sign = n.z == 0.0 ? 1.0 : sign( n.z );
		float a = - 1.0 / ( sign + n.z );
		float b = n.x * n.y * a;
		vec3 b1 = vec3( 1.0 + sign * n.x * n.x * a, sign * b, - sign * n.x );
		vec3 b2 = vec3( b, sign + n.y * n.y * a, - n.y );

		float r = sqrt( uv.x );
		float theta = 2.0 * PI * uv.y;
		float x = r * cos( theta );
		float y = r * sin( theta );
		return x * b1 + y * b2 + sqrt( 1.0 - uv.x ) * n;

	}

	vec2 sampleTriangle( vec2 a, vec2 b, vec2 c, vec2 r ) {

		// get the edges of the triangle and the diagonal across the
		// center of the parallelogram
		vec2 e1 = a - b;
		vec2 e2 = c - b;
		vec2 diag = normalize( e1 + e2 );

		// pick the point in the parallelogram
		if ( r.x + r.y > 1.0 ) {

			r = vec2( 1.0 ) - r;

		}

		return e1 * r.x + e2 * r.y;

	}

	vec2 sampleCircle( vec2 uv ) {

		float angle = 2.0 * PI * uv.x;
		float radius = sqrt( uv.y );
		return vec2( cos( angle ), sin( angle ) ) * radius;

	}

	vec3 sampleSphere( vec2 uv ) {

		float u = ( uv.x - 0.5 ) * 2.0;
		float t = uv.y * PI * 2.0;
		float f = sqrt( 1.0 - u * u );

		return vec3( f * cos( t ), f * sin( t ), u );

	}

	vec2 sampleRegularPolygon( int sides, vec3 uvw ) {

		sides = max( sides, 3 );

		vec3 r = uvw;
		float anglePerSegment = 2.0 * PI / float( sides );
		float segment = floor( float( sides ) * r.x );

		float angle1 = anglePerSegment * segment;
		float angle2 = angle1 + anglePerSegment;
		vec2 a = vec2( sin( angle1 ), cos( angle1 ) );
		vec2 b = vec2( 0.0, 0.0 );
		vec2 c = vec2( sin( angle2 ), cos( angle2 ) );

		return sampleTriangle( a, b, c, r.yz );

	}

	// samples an aperture shape with the given number of sides. 0 means circle
	vec2 sampleAperture( int blades, vec3 uvw ) {

		return blades == 0 ?
			sampleCircle( uvw.xy ) :
			sampleRegularPolygon( blades, uvw );

	}


`,_s=`

	bool totalInternalReflection( float cosTheta, float eta ) {

		float sinTheta = sqrt( 1.0 - cosTheta * cosTheta );
		return eta * sinTheta > 1.0;

	}

	// https://google.github.io/filament/Filament.md.html#materialsystem/diffusebrdf
	float schlickFresnel( float cosine, float f0 ) {

		return f0 + ( 1.0 - f0 ) * pow( 1.0 - cosine, 5.0 );

	}

	vec3 schlickFresnel( float cosine, vec3 f0 ) {

		return f0 + ( 1.0 - f0 ) * pow( 1.0 - cosine, 5.0 );

	}

	vec3 schlickFresnel( float cosine, vec3 f0, vec3 f90 ) {

		return f0 + ( f90 - f0 ) * pow( 1.0 - cosine, 5.0 );

	}

	float dielectricFresnel( float cosThetaI, float eta ) {

		// https://schuttejoe.github.io/post/disneybsdf/
		float ni = eta;
		float nt = 1.0;

		// Check for total internal reflection
		float sinThetaISq = 1.0f - cosThetaI * cosThetaI;
		float sinThetaTSq = eta * eta * sinThetaISq;
		if( sinThetaTSq >= 1.0 ) {

			return 1.0;

		}

		float sinThetaT = sqrt( sinThetaTSq );

		float cosThetaT = sqrt( max( 0.0, 1.0f - sinThetaT * sinThetaT ) );
		float rParallel = ( ( nt * cosThetaI ) - ( ni * cosThetaT ) ) / ( ( nt * cosThetaI ) + ( ni * cosThetaT ) );
		float rPerpendicular = ( ( ni * cosThetaI ) - ( nt * cosThetaT ) ) / ( ( ni * cosThetaI ) + ( nt * cosThetaT ) );
		return ( rParallel * rParallel + rPerpendicular * rPerpendicular ) / 2.0;

	}

	// https://raytracing.github.io/books/RayTracingInOneWeekend.html#dielectrics/schlickapproximation
	float iorRatioToF0( float eta ) {

		return pow( ( 1.0 - eta ) / ( 1.0 + eta ), 2.0 );

	}

	vec3 evaluateFresnel( float cosTheta, float eta, vec3 f0, vec3 f90 ) {

		if ( totalInternalReflection( cosTheta, eta ) ) {

			return f90;

		}

		return schlickFresnel( cosTheta, f0, f90 );

	}

	// TODO: disney fresnel was removed and replaced with this fresnel function to better align with
	// the glTF but is causing blown out pixels. Should be revisited
	// float evaluateFresnelWeight( float cosTheta, float eta, float f0 ) {

	// 	if ( totalInternalReflection( cosTheta, eta ) ) {

	// 		return 1.0;

	// 	}

	// 	return schlickFresnel( cosTheta, f0 );

	// }

	// https://schuttejoe.github.io/post/disneybsdf/
	float disneyFresnel( vec3 wo, vec3 wi, vec3 wh, float f0, float eta, float metalness ) {

		float dotHV = dot( wo, wh );
		if ( totalInternalReflection( dotHV, eta ) ) {

			return 1.0;

		}

		float dotHL = dot( wi, wh );
		float dielectricFresnel = dielectricFresnel( abs( dotHV ), eta );
		float metallicFresnel = schlickFresnel( dotHL, f0 );

		return mix( dielectricFresnel, metallicFresnel, metalness );

	}

`,vs=`

	// Fast arccos approximation used to remove banding artifacts caused by numerical errors in acos.
	// This is a cubic Lagrange interpolating polynomial for x = [-1, -1/2, 0, 1/2, 1].
	// For more information see: https://github.com/gkjohnson/three-gpu-pathtracer/pull/171#issuecomment-1152275248
	float acosApprox( float x ) {

		x = clamp( x, -1.0, 1.0 );
		return ( - 0.69813170079773212 * x * x - 0.87266462599716477 ) * x + 1.5707963267948966;

	}

	// An acos with input values bound to the range [-1, 1].
	float acosSafe( float x ) {

		return acos( clamp( x, -1.0, 1.0 ) );

	}

	float saturateCos( float val ) {

		return clamp( val, 0.001, 1.0 );

	}

	float square( float t ) {

		return t * t;

	}

	vec2 square( vec2 t ) {

		return t * t;

	}

	vec3 square( vec3 t ) {

		return t * t;

	}

	vec4 square( vec4 t ) {

		return t * t;

	}

	vec2 rotateVector( vec2 v, float t ) {

		float ac = cos( t );
		float as = sin( t );
		return vec2(
			v.x * ac - v.y * as,
			v.x * as + v.y * ac
		);

	}

	// forms a basis with the normal vector as Z
	mat3 getBasisFromNormal( vec3 normal ) {

		vec3 other;
		if ( abs( normal.x ) > 0.5 ) {

			other = vec3( 0.0, 1.0, 0.0 );

		} else {

			other = vec3( 1.0, 0.0, 0.0 );

		}

		vec3 ortho = normalize( cross( normal, other ) );
		vec3 ortho2 = normalize( cross( normal, ortho ) );
		return mat3( ortho2, ortho, normal );

	}

`,ys=`

	// Finds the point where the ray intersects the plane defined by u and v and checks if this point
	// falls in the bounds of the rectangle on that same plane.
	// Plane intersection: https://lousodrome.net/blog/light/2020/07/03/intersection-of-a-ray-and-a-plane/
	bool intersectsRectangle( vec3 center, vec3 normal, vec3 u, vec3 v, vec3 rayOrigin, vec3 rayDirection, inout float dist ) {

		float t = dot( center - rayOrigin, normal ) / dot( rayDirection, normal );

		if ( t > EPSILON ) {

			vec3 p = rayOrigin + rayDirection * t;
			vec3 vi = p - center;

			// check if p falls inside the rectangle
			float a1 = dot( u, vi );
			if ( abs( a1 ) <= 0.5 ) {

				float a2 = dot( v, vi );
				if ( abs( a2 ) <= 0.5 ) {

					dist = t;
					return true;

				}

			}

		}

		return false;

	}

	// Finds the point where the ray intersects the plane defined by u and v and checks if this point
	// falls in the bounds of the circle on that same plane. See above URL for a description of the plane intersection algorithm.
	bool intersectsCircle( vec3 position, vec3 normal, vec3 u, vec3 v, vec3 rayOrigin, vec3 rayDirection, inout float dist ) {

		float t = dot( position - rayOrigin, normal ) / dot( rayDirection, normal );

		if ( t > EPSILON ) {

			vec3 hit = rayOrigin + rayDirection * t;
			vec3 vi = hit - position;

			float a1 = dot( u, vi );
			float a2 = dot( v, vi );

			if( length( vec2( a1, a2 ) ) <= 0.5 ) {

				dist = t;
				return true;

			}

		}

		return false;

	}

`,bs=`

	// add texel fetch functions for texture arrays
	vec4 texelFetch1D( sampler2DArray tex, int layer, uint index ) {

		uint width = uint( textureSize( tex, 0 ).x );
		uvec2 uv;
		uv.x = index % width;
		uv.y = index / width;

		return texelFetch( tex, ivec3( uv, layer ), 0 );

	}

	vec4 textureSampleBarycoord( sampler2DArray tex, int layer, vec3 barycoord, uvec3 faceIndices ) {

		return
			barycoord.x * texelFetch1D( tex, layer, faceIndices.x ) +
			barycoord.y * texelFetch1D( tex, layer, faceIndices.y ) +
			barycoord.z * texelFetch1D( tex, layer, faceIndices.z );

	}

`,xs=`

	// TODO: possibly this should be renamed something related to material or path tracing logic

	#ifndef RAY_OFFSET
	#define RAY_OFFSET 1e-4
	#endif

	// adjust the hit point by the surface normal by a factor of some offset and the
	// maximum component-wise value of the current point to accommodate floating point
	// error as values increase.
	vec3 stepRayOrigin( vec3 rayOrigin, vec3 rayDirection, vec3 offset, float dist ) {

		vec3 point = rayOrigin + rayDirection * dist;
		vec3 absPoint = abs( point );
		float maxPoint = max( absPoint.x, max( absPoint.y, absPoint.z ) );
		return point + offset * ( maxPoint + 1.0 ) * RAY_OFFSET;

	}

	// https://github.com/KhronosGroup/glTF/blob/main/extensions/2.0/Khronos/KHR_materials_volume/README.md#attenuation
	vec3 transmissionAttenuation( float dist, vec3 attColor, float attDist ) {

		vec3 ot = - log( attColor ) / attDist;
		return exp( - ot * dist );

	}

	vec3 getHalfVector( vec3 wi, vec3 wo, float eta ) {

		// get the half vector - assuming if the light incident vector is on the other side
		// of the that it's transmissive.
		vec3 h;
		if ( wi.z > 0.0 ) {

			h = normalize( wi + wo );

		} else {

			// Scale by the ior ratio to retrieve the appropriate half vector
			// From Section 2.2 on computing the transmission half vector:
			// https://blog.selfshadow.com/publications/s2015-shading-course/burley/s2015_pbs_disney_bsdf_notes.pdf
			h = normalize( wi + wo * eta );

		}

		h *= sign( h.z );
		return h;

	}

	vec3 getHalfVector( vec3 a, vec3 b ) {

		return normalize( a + b );

	}

	// The discrepancy between interpolated surface normal and geometry normal can cause issues when a ray
	// is cast that is on the top side of the geometry normal plane but below the surface normal plane. If
	// we find a ray like that we ignore it to avoid artifacts.
	// This function returns if the direction is on the same side of both planes.
	bool isDirectionValid( vec3 direction, vec3 surfaceNormal, vec3 geometryNormal ) {

		bool aboveSurfaceNormal = dot( direction, surfaceNormal ) > 0.0;
		bool aboveGeometryNormal = dot( direction, geometryNormal ) > 0.0;
		return aboveSurfaceNormal == aboveGeometryNormal;

	}

	// ray sampling x and z are swapped to align with expected background view
	vec2 equirectDirectionToUv( vec3 direction ) {

		// from Spherical.setFromCartesianCoords
		vec2 uv = vec2( atan( direction.z, direction.x ), acos( direction.y ) );
		uv /= vec2( 2.0 * PI, PI );

		// apply adjustments to get values in range [0, 1] and y right side up
		uv.x += 0.5;
		uv.y = 1.0 - uv.y;
		return uv;

	}

	vec3 equirectUvToDirection( vec2 uv ) {

		// undo above adjustments
		uv.x -= 0.5;
		uv.y = 1.0 - uv.y;

		// from Vector3.setFromSphericalCoords
		float theta = uv.x * 2.0 * PI;
		float phi = uv.y * PI;

		float sinPhi = sin( phi );

		return vec3( sinPhi * cos( theta ), cos( phi ), sinPhi * sin( theta ) );

	}

	// power heuristic for multiple importance sampling
	float misHeuristic( float a, float b ) {

		float aa = a * a;
		float bb = b * b;
		return aa / ( aa + bb );

	}

	// tentFilter from Peter Shirley's 'Realistic Ray Tracing (2nd Edition)' book, pg. 60
	// erichlof/THREE.js-PathTracing-Renderer/
	float tentFilter( float x ) {

		return x < 0.5 ? sqrt( 2.0 * x ) - 1.0 : 1.0 - sqrt( 2.0 - ( 2.0 * x ) );

	}
`,Ss=`

	// https://www.shadertoy.com/view/wltcRS
	uvec4 WHITE_NOISE_SEED;

	void rng_initialize( vec2 p, int frame ) {

		// white noise seed
		WHITE_NOISE_SEED = uvec4( p, uint( frame ), uint( p.x ) + uint( p.y ) );

	}

	// https://www.pcg-random.org/
	void pcg4d( inout uvec4 v ) {

		v = v * 1664525u + 1013904223u;
		v.x += v.y * v.w;
		v.y += v.z * v.x;
		v.z += v.x * v.y;
		v.w += v.y * v.z;
		v = v ^ ( v >> 16u );
		v.x += v.y*v.w;
		v.y += v.z*v.x;
		v.z += v.x*v.y;
		v.w += v.y*v.z;

	}

	// returns [ 0, 1 ]
	float pcgRand() {

		pcg4d( WHITE_NOISE_SEED );
		return float( WHITE_NOISE_SEED.x ) / float( 0xffffffffu );

	}

	vec2 pcgRand2() {

		pcg4d( WHITE_NOISE_SEED );
		return vec2( WHITE_NOISE_SEED.xy ) / float(0xffffffffu);

	}

	vec3 pcgRand3() {

		pcg4d( WHITE_NOISE_SEED );
		return vec3( WHITE_NOISE_SEED.xyz ) / float( 0xffffffffu );

	}

	vec4 pcgRand4() {

		pcg4d( WHITE_NOISE_SEED );
		return vec4( WHITE_NOISE_SEED ) / float( 0xffffffffu );

	}
`,Cs=`

	uniform sampler2D stratifiedTexture;
	uniform sampler2D stratifiedOffsetTexture;

	uint sobolPixelIndex = 0u;
	uint sobolPathIndex = 0u;
	uint sobolBounceIndex = 0u;
	vec4 pixelSeed = vec4( 0 );

	vec4 rand4( int v ) {

		ivec2 uv = ivec2( v, sobolBounceIndex );
		vec4 stratifiedSample = texelFetch( stratifiedTexture, uv, 0 );
		return fract( stratifiedSample + pixelSeed.r ); // blue noise + stratified samples

	}

	vec3 rand3( int v ) {

		return rand4( v ).xyz;

	}

	vec2 rand2( int v ) {

		return rand4( v ).xy;

	}

	float rand( int v ) {

		return rand4( v ).x;

	}

	void rng_initialize( vec2 screenCoord, int frame ) {

		// tile the small noise texture across the entire screen
		ivec2 noiseSize = ivec2( textureSize( stratifiedOffsetTexture, 0 ) );
		ivec2 pixel = ivec2( screenCoord.xy ) % noiseSize;
		vec2 pixelWidth = 1.0 / vec2( noiseSize );
		vec2 uv = vec2( pixel ) * pixelWidth + pixelWidth * 0.5;

		// note that using "texelFetch" here seems to break Android for some reason
		pixelSeed = texture( stratifiedOffsetTexture, uv );

	}

`,ws=`

	// diffuse
	float diffuseEval( vec3 wo, vec3 wi, vec3 wh, SurfaceRecord surf, inout vec3 color ) {

		// https://schuttejoe.github.io/post/disneybsdf/
		float fl = schlickFresnel( wi.z, 0.0 );
		float fv = schlickFresnel( wo.z, 0.0 );

		float metalFactor = ( 1.0 - surf.metalness );
		float transFactor = ( 1.0 - surf.transmission );
		float rr = 0.5 + 2.0 * surf.roughness * fl * fl;
		float retro = rr * ( fl + fv + fl * fv * ( rr - 1.0f ) );
		float lambert = ( 1.0f - 0.5f * fl ) * ( 1.0f - 0.5f * fv );

		// TODO: subsurface approx?

		// float F = evaluateFresnelWeight( dot( wo, wh ), surf.eta, surf.f0 );
		float F = disneyFresnel( wo, wi, wh, surf.f0, surf.eta, surf.metalness );
		color = ( 1.0 - F ) * transFactor * metalFactor * wi.z * surf.color * ( retro + lambert ) / PI;

		return wi.z / PI;

	}

	vec3 diffuseDirection( vec3 wo, SurfaceRecord surf ) {

		vec3 lightDirection = sampleSphere( rand2( 11 ) );
		lightDirection.z += 1.0;
		lightDirection = normalize( lightDirection );

		return lightDirection;

	}

	// specular
	float specularEval( vec3 wo, vec3 wi, vec3 wh, SurfaceRecord surf, inout vec3 color ) {

		// if roughness is set to 0 then D === NaN which results in black pixels
		float metalness = surf.metalness;
		float roughness = surf.filteredRoughness;

		float eta = surf.eta;
		float f0 = surf.f0;

		vec3 f0Color = mix( f0 * surf.specularColor * surf.specularIntensity, surf.color, surf.metalness );
		vec3 f90Color = vec3( mix( surf.specularIntensity, 1.0, surf.metalness ) );
		vec3 F = evaluateFresnel( dot( wo, wh ), eta, f0Color, f90Color );

		vec3 iridescenceF = evalIridescence( 1.0, surf.iridescenceIor, dot( wi, wh ), surf.iridescenceThickness, f0Color );
		F = mix( F, iridescenceF,  surf.iridescence );

		// PDF
		// See 14.1.1 Microfacet BxDFs in https://www.pbr-book.org/
		float incidentTheta = acos( wo.z );
		float G = ggxShadowMaskG2( wi, wo, roughness );
		float D = ggxDistribution( wh, roughness );
		float G1 = ggxShadowMaskG1( incidentTheta, roughness );
		float ggxPdf = D * G1 * max( 0.0, abs( dot( wo, wh ) ) ) / abs ( wo.z );

		color = wi.z * F * G * D / ( 4.0 * abs( wi.z * wo.z ) );
		return ggxPdf / ( 4.0 * dot( wo, wh ) );

	}

	vec3 specularDirection( vec3 wo, SurfaceRecord surf ) {

		// sample ggx vndf distribution which gives a new normal
		float roughness = surf.filteredRoughness;
		vec3 halfVector = ggxDirection(
			wo,
			vec2( roughness ),
			rand2( 12 )
		);

		// apply to new ray by reflecting off the new normal
		return - reflect( wo, halfVector );

	}


	// transmission
	/*
	float transmissionEval( vec3 wo, vec3 wi, vec3 wh, SurfaceRecord surf, inout vec3 color ) {

		// See section 4.2 in https://www.cs.cornell.edu/~srm/publications/EGSR07-btdf.pdf

		float filteredRoughness = surf.filteredRoughness;
		float eta = surf.eta;
		bool frontFace = surf.frontFace;
		bool thinFilm = surf.thinFilm;

		color = surf.transmission * surf.color;

		float denom = pow( eta * dot( wi, wh ) + dot( wo, wh ), 2.0 );
		return ggxPDF( wo, wh, filteredRoughness ) / denom;

	}

	vec3 transmissionDirection( vec3 wo, SurfaceRecord surf ) {

		float filteredRoughness = surf.filteredRoughness;
		float eta = surf.eta;
		bool frontFace = surf.frontFace;

		// sample ggx vndf distribution which gives a new normal
		vec3 halfVector = ggxDirection(
			wo,
			vec2( filteredRoughness ),
			rand2( 13 )
		);

		vec3 lightDirection = refract( normalize( - wo ), halfVector, eta );
		if ( surf.thinFilm ) {

			lightDirection = - refract( normalize( - lightDirection ), - vec3( 0.0, 0.0, 1.0 ), 1.0 / eta );

		}

		return normalize( lightDirection );

	}
	*/

	// TODO: This is just using a basic cosine-weighted specular distribution with an
	// incorrect PDF value at the moment. Update it to correctly use a GGX distribution
	float transmissionEval( vec3 wo, vec3 wi, vec3 wh, SurfaceRecord surf, inout vec3 color ) {

		color = surf.transmission * surf.color;

		// PDF
		// float F = evaluateFresnelWeight( dot( wo, wh ), surf.eta, surf.f0 );
		// float F = disneyFresnel( wo, wi, wh, surf.f0, surf.eta, surf.metalness );
		// if ( F >= 1.0 ) {

		// 	return 0.0;

		// }

		// return 1.0 / ( 1.0 - F );

		// reverted to previous to transmission. The above was causing black pixels
		float eta = surf.eta;
		float f0 = surf.f0;
		float cosTheta = min( wo.z, 1.0 );
		float sinTheta = sqrt( 1.0 - cosTheta * cosTheta );
		float reflectance = schlickFresnel( cosTheta, f0 );
		bool cannotRefract = eta * sinTheta > 1.0;
		if ( cannotRefract ) {

			return 0.0;

		}

		return 1.0 / ( 1.0 - reflectance );

	}

	vec3 transmissionDirection( vec3 wo, SurfaceRecord surf ) {

		float roughness = surf.filteredRoughness;
		float eta = surf.eta;
		vec3 halfVector = normalize( vec3( 0.0, 0.0, 1.0 ) + sampleSphere( rand2( 13 ) ) * roughness );
		vec3 lightDirection = refract( normalize( - wo ), halfVector, eta );

		if ( surf.thinFilm ) {

			lightDirection = - refract( normalize( - lightDirection ), - vec3( 0.0, 0.0, 1.0 ), 1.0 / eta );

		}
		return normalize( lightDirection );

	}

	// clearcoat
	float clearcoatEval( vec3 wo, vec3 wi, vec3 wh, SurfaceRecord surf, inout vec3 color ) {

		float ior = 1.5;
		float f0 = iorRatioToF0( ior );
		bool frontFace = surf.frontFace;
		float roughness = surf.filteredClearcoatRoughness;

		float eta = frontFace ? 1.0 / ior : ior;
		float G = ggxShadowMaskG2( wi, wo, roughness );
		float D = ggxDistribution( wh, roughness );
		float F = schlickFresnel( dot( wi, wh ), f0 );

		float fClearcoat = F * D * G / ( 4.0 * abs( wi.z * wo.z ) );
		color = color * ( 1.0 - surf.clearcoat * F ) + fClearcoat * surf.clearcoat * wi.z;

		// PDF
		// See equation (27) in http://jcgt.org/published/0003/02/03/
		return ggxPDF( wo, wh, roughness ) / ( 4.0 * dot( wi, wh ) );

	}

	vec3 clearcoatDirection( vec3 wo, SurfaceRecord surf ) {

		// sample ggx vndf distribution which gives a new normal
		float roughness = surf.filteredClearcoatRoughness;
		vec3 halfVector = ggxDirection(
			wo,
			vec2( roughness ),
			rand2( 14 )
		);

		// apply to new ray by reflecting off the new normal
		return - reflect( wo, halfVector );

	}

	// sheen
	vec3 sheenColor( vec3 wo, vec3 wi, vec3 wh, SurfaceRecord surf ) {

		float cosThetaO = saturateCos( wo.z );
		float cosThetaI = saturateCos( wi.z );
		float cosThetaH = wh.z;

		float D = velvetD( cosThetaH, surf.sheenRoughness );
		float G = velvetG( cosThetaO, cosThetaI, surf.sheenRoughness );

		// See equation (1) in http://www.aconty.com/pdf/s2017_pbs_imageworks_sheen.pdf
		vec3 color = surf.sheenColor;
		color *= D * G / ( 4.0 * abs( cosThetaO * cosThetaI ) );

		return color;

	}

	// bsdf
	void getLobeWeights(
		vec3 wo, vec3 wi, vec3 wh, vec3 clearcoatWo, SurfaceRecord surf,
		inout float diffuseWeight, inout float specularWeight, inout float transmissionWeight, inout float clearcoatWeight
	) {

		float metalness = surf.metalness;
		float transmission = surf.transmission;
		// float fEstimate = evaluateFresnelWeight( dot( wo, wh ), surf.eta, surf.f0 );
		float fEstimate = disneyFresnel( wo, wi, wh, surf.f0, surf.eta, surf.metalness );

		float transSpecularProb = mix( max( 0.25, fEstimate ), 1.0, metalness );
		float diffSpecularProb = 0.5 + 0.5 * metalness;

		diffuseWeight = ( 1.0 - transmission ) * ( 1.0 - diffSpecularProb );
		specularWeight = transmission * transSpecularProb + ( 1.0 - transmission ) * diffSpecularProb;
		transmissionWeight = transmission * ( 1.0 - transSpecularProb );
		clearcoatWeight = surf.clearcoat * schlickFresnel( clearcoatWo.z, 0.04 );

		float totalWeight = diffuseWeight + specularWeight + transmissionWeight + clearcoatWeight;
		diffuseWeight /= totalWeight;
		specularWeight /= totalWeight;
		transmissionWeight /= totalWeight;
		clearcoatWeight /= totalWeight;
	}

	float bsdfEval(
		vec3 wo, vec3 clearcoatWo, vec3 wi, vec3 clearcoatWi, SurfaceRecord surf,
		float diffuseWeight, float specularWeight, float transmissionWeight, float clearcoatWeight, inout float specularPdf, inout vec3 color
	) {

		float metalness = surf.metalness;
		float transmission = surf.transmission;

		float spdf = 0.0;
		float dpdf = 0.0;
		float tpdf = 0.0;
		float cpdf = 0.0;
		color = vec3( 0.0 );

		vec3 halfVector = getHalfVector( wi, wo, surf.eta );

		// diffuse
		if ( diffuseWeight > 0.0 && wi.z > 0.0 ) {

			dpdf = diffuseEval( wo, wi, halfVector, surf, color );
			color *= 1.0 - surf.transmission;

		}

		// ggx specular
		if ( specularWeight > 0.0 && wi.z > 0.0 ) {

			vec3 outColor;
			spdf = specularEval( wo, wi, getHalfVector( wi, wo ), surf, outColor );
			color += outColor;

		}

		// transmission
		if ( transmissionWeight > 0.0 && wi.z < 0.0 ) {

			tpdf = transmissionEval( wo, wi, halfVector, surf, color );

		}

		// sheen
		color *= mix( 1.0, sheenAlbedoScaling( wo, wi, surf ), surf.sheen );
		color += sheenColor( wo, wi, halfVector, surf ) * surf.sheen;

		// clearcoat
		if ( clearcoatWi.z >= 0.0 && clearcoatWeight > 0.0 ) {

			vec3 clearcoatHalfVector = getHalfVector( clearcoatWo, clearcoatWi );
			cpdf = clearcoatEval( clearcoatWo, clearcoatWi, clearcoatHalfVector, surf, color );

		}

		float pdf =
			dpdf * diffuseWeight
			+ spdf * specularWeight
			+ tpdf * transmissionWeight
			+ cpdf * clearcoatWeight;

		// retrieve specular rays for the shadows flag
		specularPdf = spdf * specularWeight + cpdf * clearcoatWeight;

		return pdf;

	}

	float bsdfResult( vec3 worldWo, vec3 worldWi, SurfaceRecord surf, inout vec3 color ) {

		if ( surf.volumeParticle ) {

			color = surf.color / ( 4.0 * PI );
			return 1.0 / ( 4.0 * PI );

		}

		vec3 wo = normalize( surf.normalInvBasis * worldWo );
		vec3 wi = normalize( surf.normalInvBasis * worldWi );

		vec3 clearcoatWo = normalize( surf.clearcoatInvBasis * worldWo );
		vec3 clearcoatWi = normalize( surf.clearcoatInvBasis * worldWi );

		vec3 wh = getHalfVector( wo, wi, surf.eta );
		float diffuseWeight;
		float specularWeight;
		float transmissionWeight;
		float clearcoatWeight;
		getLobeWeights( wo, wi, wh, clearcoatWo, surf, diffuseWeight, specularWeight, transmissionWeight, clearcoatWeight );

		float specularPdf;
		return bsdfEval( wo, clearcoatWo, wi, clearcoatWi, surf, diffuseWeight, specularWeight, transmissionWeight, clearcoatWeight, specularPdf, color );

	}

	ScatterRecord bsdfSample( vec3 worldWo, SurfaceRecord surf ) {

		if ( surf.volumeParticle ) {

			ScatterRecord sampleRec;
			sampleRec.specularPdf = 0.0;
			sampleRec.pdf = 1.0 / ( 4.0 * PI );
			sampleRec.direction = sampleSphere( rand2( 16 ) );
			sampleRec.color = surf.color / ( 4.0 * PI );
			return sampleRec;

		}

		vec3 wo = normalize( surf.normalInvBasis * worldWo );
		vec3 clearcoatWo = normalize( surf.clearcoatInvBasis * worldWo );
		mat3 normalBasis = surf.normalBasis;
		mat3 invBasis = surf.normalInvBasis;
		mat3 clearcoatNormalBasis = surf.clearcoatBasis;
		mat3 clearcoatInvBasis = surf.clearcoatInvBasis;

		float diffuseWeight;
		float specularWeight;
		float transmissionWeight;
		float clearcoatWeight;
		// using normal and basically-reflected ray since we don't have proper half vector here
		getLobeWeights( wo, wo, vec3( 0, 0, 1 ), clearcoatWo, surf, diffuseWeight, specularWeight, transmissionWeight, clearcoatWeight );

		float pdf[4];
		pdf[0] = diffuseWeight;
		pdf[1] = specularWeight;
		pdf[2] = transmissionWeight;
		pdf[3] = clearcoatWeight;

		float cdf[4];
		cdf[0] = pdf[0];
		cdf[1] = pdf[1] + cdf[0];
		cdf[2] = pdf[2] + cdf[1];
		cdf[3] = pdf[3] + cdf[2];

		if( cdf[3] != 0.0 ) {

			float invMaxCdf = 1.0 / cdf[3];
			cdf[0] *= invMaxCdf;
			cdf[1] *= invMaxCdf;
			cdf[2] *= invMaxCdf;
			cdf[3] *= invMaxCdf;

		} else {

			cdf[0] = 1.0;
			cdf[1] = 0.0;
			cdf[2] = 0.0;
			cdf[3] = 0.0;

		}

		vec3 wi;
		vec3 clearcoatWi;

		float r = rand( 15 );
		if ( r <= cdf[0] ) { // diffuse

			wi = diffuseDirection( wo, surf );
			clearcoatWi = normalize( clearcoatInvBasis * normalize( normalBasis * wi ) );

		} else if ( r <= cdf[1] ) { // specular

			wi = specularDirection( wo, surf );
			clearcoatWi = normalize( clearcoatInvBasis * normalize( normalBasis * wi ) );

		} else if ( r <= cdf[2] ) { // transmission / refraction

			wi = transmissionDirection( wo, surf );
			clearcoatWi = normalize( clearcoatInvBasis * normalize( normalBasis * wi ) );

		} else if ( r <= cdf[3] ) { // clearcoat

			clearcoatWi = clearcoatDirection( clearcoatWo, surf );
			wi = normalize( invBasis * normalize( clearcoatNormalBasis * clearcoatWi ) );

		}

		ScatterRecord result;
		result.pdf = bsdfEval( wo, clearcoatWo, wi, clearcoatWi, surf, diffuseWeight, specularWeight, transmissionWeight, clearcoatWeight, result.specularPdf, result.color );
		result.direction = normalize( surf.normalBasis * wi );

		return result;

	}

`,Ts=`

	// returns the hit distance given the material density
	float intersectFogVolume( Material material, float u ) {

		// https://raytracing.github.io/books/RayTracingTheNextWeek.html#volumes/constantdensitymediums
		return material.opacity == 0.0 ? INFINITY : ( - 1.0 / material.opacity ) * log( u );

	}

	ScatterRecord sampleFogVolume( SurfaceRecord surf, vec2 uv ) {

		ScatterRecord sampleRec;
		sampleRec.specularPdf = 0.0;
		sampleRec.pdf = 1.0 / ( 2.0 * PI );
		sampleRec.direction = sampleSphere( uv );
		sampleRec.color = surf.color;
		return sampleRec;

	}

`,Es=`

	// The GGX functions provide sampling and distribution information for normals as output so
	// in order to get probability of scatter direction the half vector must be computed and provided.
	// [0] https://www.cs.cornell.edu/~srm/publications/EGSR07-btdf.pdf
	// [1] https://hal.archives-ouvertes.fr/hal-01509746/document
	// [2] http://jcgt.org/published/0007/04/01/
	// [4] http://jcgt.org/published/0003/02/03/

	// trowbridge-reitz === GGX === GTR

	vec3 ggxDirection( vec3 incidentDir, vec2 roughness, vec2 uv ) {

		// TODO: try GGXVNDF implementation from reference [2], here. Needs to update ggxDistribution
		// function below, as well

		// Implementation from reference [1]
		// stretch view
		vec3 V = normalize( vec3( roughness * incidentDir.xy, incidentDir.z ) );

		// orthonormal basis
		vec3 T1 = ( V.z < 0.9999 ) ? normalize( cross( V, vec3( 0.0, 0.0, 1.0 ) ) ) : vec3( 1.0, 0.0, 0.0 );
		vec3 T2 = cross( T1, V );

		// sample point with polar coordinates (r, phi)
		float a = 1.0 / ( 1.0 + V.z );
		float r = sqrt( uv.x );
		float phi = ( uv.y < a ) ? uv.y / a * PI : PI + ( uv.y - a ) / ( 1.0 - a ) * PI;
		float P1 = r * cos( phi );
		float P2 = r * sin( phi ) * ( ( uv.y < a ) ? 1.0 : V.z );

		// compute normal
		vec3 N = P1 * T1 + P2 * T2 + V * sqrt( max( 0.0, 1.0 - P1 * P1 - P2 * P2 ) );

		// unstretch
		N = normalize( vec3( roughness * N.xy, max( 0.0, N.z ) ) );

		return N;

	}

	// Below are PDF and related functions for use in a Monte Carlo path tracer
	// as specified in Appendix B of the following paper
	// See equation (34) from reference [0]
	float ggxLamda( float theta, float roughness ) {

		float tanTheta = tan( theta );
		float tanTheta2 = tanTheta * tanTheta;
		float alpha2 = roughness * roughness;

		float numerator = - 1.0 + sqrt( 1.0 + alpha2 * tanTheta2 );
		return numerator / 2.0;

	}

	// See equation (34) from reference [0]
	float ggxShadowMaskG1( float theta, float roughness ) {

		return 1.0 / ( 1.0 + ggxLamda( theta, roughness ) );

	}

	// See equation (125) from reference [4]
	float ggxShadowMaskG2( vec3 wi, vec3 wo, float roughness ) {

		float incidentTheta = acos( wi.z );
		float scatterTheta = acos( wo.z );
		return 1.0 / ( 1.0 + ggxLamda( incidentTheta, roughness ) + ggxLamda( scatterTheta, roughness ) );

	}

	// See equation (33) from reference [0]
	float ggxDistribution( vec3 halfVector, float roughness ) {

		float a2 = roughness * roughness;
		a2 = max( EPSILON, a2 );
		float cosTheta = halfVector.z;
		float cosTheta4 = pow( cosTheta, 4.0 );

		if ( cosTheta == 0.0 ) return 0.0;

		float theta = acosSafe( halfVector.z );
		float tanTheta = tan( theta );
		float tanTheta2 = pow( tanTheta, 2.0 );

		float denom = PI * cosTheta4 * pow( a2 + tanTheta2, 2.0 );
		return ( a2 / denom );

	}

	// See equation (3) from reference [2]
	float ggxPDF( vec3 wi, vec3 halfVector, float roughness ) {

		float incidentTheta = acos( wi.z );
		float D = ggxDistribution( halfVector, roughness );
		float G1 = ggxShadowMaskG1( incidentTheta, roughness );

		return D * G1 * max( 0.0, dot( wi, halfVector ) ) / wi.z;

	}

`,Ds=`

	// XYZ to sRGB color space
	const mat3 XYZ_TO_REC709 = mat3(
		3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);

	vec3 fresnel0ToIor( vec3 fresnel0 ) {

		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );

	}

	// Conversion FO/IOR
	vec3 iorToFresnel0( vec3 transmittedIor, float incidentIor ) {

		return square( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );

	}

	// ior is a value between 1.0 and 3.0. 1.0 is air interface
	float iorToFresnel0( float transmittedIor, float incidentIor ) {

		return square( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ) );

	}

	// Fresnel equations for dielectric/dielectric interfaces. See https://belcour.github.io/blog/research/2017/05/01/brdf-thin-film.html
	vec3 evalSensitivity( float OPD, vec3 shift ) {

		float phase = 2.0 * PI * OPD * 1.0e-9;

		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );

		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - square( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * square( phase ) );
		xyz /= 1.0685e-7;

		vec3 srgb = XYZ_TO_REC709 * xyz;
		return srgb;

	}

	// See Section 4. Analytic Spectral Integration, A Practical Extension to Microfacet Theory for the Modeling of Varying Iridescence, https://hal.archives-ouvertes.fr/hal-01518344/document
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {

		vec3 I;

		// Force iridescenceIor -> outsideIOR when thinFilmThickness -> 0.0
		float iridescenceIor = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );

		// Evaluate the cosTheta on the base layer (Snell law)
		float sinTheta2Sq = square( outsideIOR / iridescenceIor ) * ( 1.0 - square( cosTheta1 ) );

		// Handle TIR:
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {

			return vec3( 1.0 );

		}

		float cosTheta2 = sqrt( cosTheta2Sq );

		// First interface
		float R0 = iorToFresnel0( iridescenceIor, outsideIOR );
		float R12 = schlickFresnel( cosTheta1, R0 );
		float R21 = R12;
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIor < outsideIOR ) {

			phi12 = PI;

		}

		float phi21 = PI - phi12;

		// Second interface
		vec3 baseIOR = fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) ); // guard against 1.0
		vec3 R1 = iorToFresnel0( baseIOR, iridescenceIor );
		vec3 R23 = schlickFresnel( cosTheta2, R1 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[0] < iridescenceIor ) {

			phi23[ 0 ] = PI;

		}

		if ( baseIOR[1] < iridescenceIor ) {

			phi23[ 1 ] = PI;

		}

		if ( baseIOR[2] < iridescenceIor ) {

			phi23[ 2 ] = PI;

		}

		// Phase shift
		float OPD = 2.0 * iridescenceIor * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;

		// Compound terms
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = square( T121 ) * R23 / ( vec3( 1.0 ) - R123 );

		// Reflectance term for m = 0 (DC term amplitude)
		vec3 C0 = R12 + Rs;
		I = C0;

		// Reflectance term for m > 0 (pairs of diracs)
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {

			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;

		}

		// Since out of gamut colors might be produced, negative color values are clamped to 0.
		return max( I, vec3( 0.0 ) );

	}

`,Os=`

	// See equation (2) in http://www.aconty.com/pdf/s2017_pbs_imageworks_sheen.pdf
	float velvetD( float cosThetaH, float roughness ) {

		float alpha = max( roughness, 0.07 );
		alpha = alpha * alpha;

		float invAlpha = 1.0 / alpha;

		float sqrCosThetaH = cosThetaH * cosThetaH;
		float sinThetaH = max( 1.0 - sqrCosThetaH, 0.001 );

		return ( 2.0 + invAlpha ) * pow( sinThetaH, 0.5 * invAlpha ) / ( 2.0 * PI );

	}

	float velvetParamsInterpolate( int i, float oneMinusAlphaSquared ) {

		const float p0[5] = float[5]( 25.3245, 3.32435, 0.16801, -1.27393, -4.85967 );
		const float p1[5] = float[5]( 21.5473, 3.82987, 0.19823, -1.97760, -4.32054 );

		return mix( p1[i], p0[i], oneMinusAlphaSquared );

	}

	float velvetL( float x, float alpha ) {

		float oneMinusAlpha = 1.0 - alpha;
		float oneMinusAlphaSquared = oneMinusAlpha * oneMinusAlpha;

		float a = velvetParamsInterpolate( 0, oneMinusAlphaSquared );
		float b = velvetParamsInterpolate( 1, oneMinusAlphaSquared );
		float c = velvetParamsInterpolate( 2, oneMinusAlphaSquared );
		float d = velvetParamsInterpolate( 3, oneMinusAlphaSquared );
		float e = velvetParamsInterpolate( 4, oneMinusAlphaSquared );

		return a / ( 1.0 + b * pow( abs( x ), c ) ) + d * x + e;

	}

	// See equation (3) in http://www.aconty.com/pdf/s2017_pbs_imageworks_sheen.pdf
	float velvetLambda( float cosTheta, float alpha ) {

		return abs( cosTheta ) < 0.5 ? exp( velvetL( cosTheta, alpha ) ) : exp( 2.0 * velvetL( 0.5, alpha ) - velvetL( 1.0 - cosTheta, alpha ) );

	}

	// See Section 3, Shadowing Term, in http://www.aconty.com/pdf/s2017_pbs_imageworks_sheen.pdf
	float velvetG( float cosThetaO, float cosThetaI, float roughness ) {

		float alpha = max( roughness, 0.07 );
		alpha = alpha * alpha;

		return 1.0 / ( 1.0 + velvetLambda( cosThetaO, alpha ) + velvetLambda( cosThetaI, alpha ) );

	}

	float directionalAlbedoSheen( float cosTheta, float alpha ) {

		cosTheta = saturate( cosTheta );

		float c = 1.0 - cosTheta;
		float c3 = c * c * c;

		return 0.65584461 * c3 + 1.0 / ( 4.16526551 + exp( -7.97291361 * sqrt( alpha ) + 6.33516894 ) );

	}

	float sheenAlbedoScaling( vec3 wo, vec3 wi, SurfaceRecord surf ) {

		float alpha = max( surf.sheenRoughness, 0.07 );
		alpha = alpha * alpha;

		float maxSheenColor = max( max( surf.sheenColor.r, surf.sheenColor.g ), surf.sheenColor.b );

		float eWo = directionalAlbedoSheen( saturateCos( wo.z ), alpha );
		float eWi = directionalAlbedoSheen( saturateCos( wi.z ), alpha );

		return min( 1.0 - maxSheenColor * eWo, 1.0 - maxSheenColor * eWi );

	}

	// See Section 5, Layering, in http://www.aconty.com/pdf/s2017_pbs_imageworks_sheen.pdf
	float sheenAlbedoScaling( vec3 wo, SurfaceRecord surf ) {

		float alpha = max( surf.sheenRoughness, 0.07 );
		alpha = alpha * alpha;

		float maxSheenColor = max( max( surf.sheenColor.r, surf.sheenColor.g ), surf.sheenColor.b );

		float eWo = directionalAlbedoSheen( saturateCos( wo.z ), alpha );

		return 1.0 - maxSheenColor * eWo;

	}

`,ks=`

#ifndef FOG_CHECK_ITERATIONS
#define FOG_CHECK_ITERATIONS 30
#endif

// returns whether the given material is a fog material or not
bool isMaterialFogVolume( sampler2D materials, uint materialIndex ) {

	uint i = materialIndex * uint( MATERIAL_PIXELS );
	vec4 s14 = texelFetch1D( materials, i + 14u );
	return bool( int( s14.b ) & 4 );

}

// returns true if we're within the first fog volume we hit
bool bvhIntersectFogVolumeHit(
	vec3 rayOrigin, vec3 rayDirection,
	usampler2D materialIndexAttribute, sampler2D materials,
	inout Material material
) {

	material.fogVolume = false;

	for ( int i = 0; i < FOG_CHECK_ITERATIONS; i ++ ) {

		// find nearest hit
		uvec4 faceIndices = uvec4( 0u );
		vec3 faceNormal = vec3( 0.0, 0.0, 1.0 );
		vec3 barycoord = vec3( 0.0 );
		float side = 1.0;
		float dist = 0.0;
		bool hit = bvhIntersectFirstHit( bvh, rayOrigin, rayDirection, faceIndices, faceNormal, barycoord, side, dist );
		if ( hit ) {

			// if it's a fog volume return whether we hit the front or back face
			uint materialIndex = uTexelFetch1D( materialIndexAttribute, faceIndices.x ).r;
			if ( isMaterialFogVolume( materials, materialIndex ) ) {

				material = readMaterialInfo( materials, materialIndex );
				return side == - 1.0;

			} else {

				// move the ray forward
				rayOrigin = stepRayOrigin( rayOrigin, rayDirection, - faceNormal, dist );

			}

		} else {

			return false;

		}

	}

	return false;

}

`,As=`

	// step through multiple surface hits and accumulate color attenuation based on transmissive surfaces
	// returns true if a solid surface was hit
	bool attenuateHit(
		RenderState state,
		Ray ray, float rayDist,
		out vec3 color
	) {

		// store the original bounce index so we can reset it after
		uint originalBounceIndex = sobolBounceIndex;

		int traversals = state.traversals;
		int transmissiveTraversals = state.transmissiveTraversals;
		bool isShadowRay = state.isShadowRay;
		Material fogMaterial = state.fogMaterial;

		vec3 startPoint = ray.origin;

		// hit results
		SurfaceHit surfaceHit;

		color = vec3( 1.0 );

		bool result = true;
		for ( int i = 0; i < traversals; i ++ ) {

			sobolBounceIndex ++;

			int hitType = traceScene( ray, fogMaterial, surfaceHit );

			if ( hitType == FOG_HIT ) {

				result = true;
				break;

			} else if ( hitType == SURFACE_HIT ) {

				float totalDist = distance( startPoint, ray.origin + ray.direction * surfaceHit.dist );
				if ( totalDist > rayDist ) {

					result = false;
					break;

				}

				// TODO: attenuate the contribution based on the PDF of the resulting ray including refraction values
				// Should be able to work using the material BSDF functions which will take into account specularity, etc.
				// TODO: should we account for emissive surfaces here?

				uint materialIndex = uTexelFetch1D( materialIndexAttribute, surfaceHit.faceIndices.x ).r;
				Material material = readMaterialInfo( materials, materialIndex );

				// adjust the ray to the new surface
				bool isEntering = surfaceHit.side == 1.0;
				ray.origin = stepRayOrigin( ray.origin, ray.direction, - surfaceHit.faceNormal, surfaceHit.dist );

				#if FEATURE_FOG

				if ( material.fogVolume ) {

					fogMaterial = material;
					fogMaterial.fogVolume = surfaceHit.side == 1.0;
					i -= sign( transmissiveTraversals );
					transmissiveTraversals --;
					continue;

				}

				#endif

				if ( ! material.castShadow && isShadowRay ) {

					continue;

				}

				vec2 uv = textureSampleBarycoord( attributesArray, ATTR_UV, surfaceHit.barycoord, surfaceHit.faceIndices.xyz ).xy;
				vec4 vertexColor = textureSampleBarycoord( attributesArray, ATTR_COLOR, surfaceHit.barycoord, surfaceHit.faceIndices.xyz );

				// albedo
				vec4 albedo = vec4( material.color, material.opacity );
				if ( material.map != - 1 ) {

					vec3 uvPrime = material.mapTransform * vec3( uv, 1 );
					albedo *= texture2D( textures, vec3( uvPrime.xy, material.map ) );

				}

				if ( material.vertexColors ) {

					albedo *= vertexColor;

				}

				// alphaMap
				if ( material.alphaMap != - 1 ) {

					vec3 uvPrime = material.alphaMapTransform * vec3( uv, 1 );
					albedo.a *= texture2D( textures, vec3( uvPrime.xy, material.alphaMap ) ).x;

				}

				// transmission
				float transmission = material.transmission;
				if ( material.transmissionMap != - 1 ) {

					vec3 uvPrime = material.transmissionMapTransform * vec3( uv, 1 );
					transmission *= texture2D( textures, vec3( uvPrime.xy, material.transmissionMap ) ).r;

				}

				// metalness
				float metalness = material.metalness;
				if ( material.metalnessMap != - 1 ) {

					vec3 uvPrime = material.metalnessMapTransform * vec3( uv, 1 );
					metalness *= texture2D( textures, vec3( uvPrime.xy, material.metalnessMap ) ).b;

				}

				float alphaTest = material.alphaTest;
				bool useAlphaTest = alphaTest != 0.0;
				float transmissionFactor = ( 1.0 - metalness ) * transmission;
				if (
					transmissionFactor < rand( 9 ) && ! (
						// material sidedness
						material.side != 0.0 && surfaceHit.side == material.side

						// alpha test
						|| useAlphaTest && albedo.a < alphaTest

						// opacity
						|| material.transparent && ! useAlphaTest && albedo.a < rand( 10 )
					)
				) {

					result = true;
					break;

				}

				if ( surfaceHit.side == 1.0 && isEntering ) {

					// only attenuate by surface color on the way in
					color *= mix( vec3( 1.0 ), albedo.rgb, transmissionFactor );

				} else if ( surfaceHit.side == - 1.0 ) {

					// attenuate by medium once we hit the opposite side of the model
					color *= transmissionAttenuation( surfaceHit.dist, material.attenuationColor, material.attenuationDistance );

				}

				bool isTransmissiveRay = dot( ray.direction, surfaceHit.faceNormal * surfaceHit.side ) < 0.0;
				if ( ( isTransmissiveRay || isEntering ) && transmissiveTraversals > 0 ) {

					i -= sign( transmissiveTraversals );
					transmissiveTraversals --;

				}

			} else {

				result = false;
				break;

			}

		}

		// reset the bounce index
		sobolBounceIndex = originalBounceIndex;
		return result;

	}

`,js=`

	vec3 ndcToRayOrigin( vec2 coord ) {

		vec4 rayOrigin4 = cameraWorldMatrix * invProjectionMatrix * vec4( coord, - 1.0, 1.0 );
		return rayOrigin4.xyz / rayOrigin4.w;
	}

	Ray getCameraRay() {

		vec2 ssd = vec2( 1.0 ) / resolution;

		// Jitter the camera ray by finding a uv coordinate at a random sample
		// around this pixel's UV coordinate for AA
		vec2 ruv = rand2( 0 );
		vec2 jitteredUv = vUv + vec2( tentFilter( ruv.x ) * ssd.x, tentFilter( ruv.y ) * ssd.y );
		Ray ray;

		#if CAMERA_TYPE == 2

			// Equirectangular projection
			vec4 rayDirection4 = vec4( equirectUvToDirection( jitteredUv ), 0.0 );
			vec4 rayOrigin4 = vec4( 0.0, 0.0, 0.0, 1.0 );

			rayDirection4 = cameraWorldMatrix * rayDirection4;
			rayOrigin4 = cameraWorldMatrix * rayOrigin4;

			ray.direction = normalize( rayDirection4.xyz );
			ray.origin = rayOrigin4.xyz / rayOrigin4.w;

		#else

			// get [- 1, 1] normalized device coordinates
			vec2 ndc = 2.0 * jitteredUv - vec2( 1.0 );
			ray.origin = ndcToRayOrigin( ndc );

			#if CAMERA_TYPE == 1

				// Orthographic projection
				ray.direction = ( cameraWorldMatrix * vec4( 0.0, 0.0, - 1.0, 0.0 ) ).xyz;
				ray.direction = normalize( ray.direction );

			#else

				// Perspective projection
				ray.direction = normalize( mat3( cameraWorldMatrix ) * ( invProjectionMatrix * vec4( ndc, 0.0, 1.0 ) ).xyz );

			#endif

		#endif

		#if FEATURE_DOF
		{

			// depth of field
			vec3 focalPoint = ray.origin + normalize( ray.direction ) * physicalCamera.focusDistance;

			// get the aperture sample
			// if blades === 0 then we assume a circle
			vec3 shapeUVW= rand3( 1 );
			int blades = physicalCamera.apertureBlades;
			float anamorphicRatio = physicalCamera.anamorphicRatio;
			vec2 apertureSample = sampleAperture( blades, shapeUVW );
			apertureSample *= physicalCamera.bokehSize * 0.5 * 1e-3;

			// rotate the aperture shape
			apertureSample =
				rotateVector( apertureSample, physicalCamera.apertureRotation ) *
				saturate( vec2( anamorphicRatio, 1.0 / anamorphicRatio ) );

			// create the new ray
			ray.origin += ( cameraWorldMatrix * vec4( apertureSample, 0.0, 0.0 ) ).xyz;
			ray.direction = focalPoint - ray.origin;

		}
		#endif

		ray.direction = normalize( ray.direction );

		return ray;

	}

`,Ms=`

	vec3 directLightContribution( vec3 worldWo, SurfaceRecord surf, RenderState state, vec3 rayOrigin ) {

		vec3 result = vec3( 0.0 );

		// uniformly pick a light or environment map
		if( lightsDenom != 0.0 && rand( 5 ) < float( lights.count ) / lightsDenom ) {

			// sample a light or environment
			LightRecord lightRec = randomLightSample( lights.tex, iesProfiles, lights.count, rayOrigin, rand3( 6 ) );

			bool isSampleBelowSurface = ! surf.volumeParticle && dot( surf.faceNormal, lightRec.direction ) < 0.0;
			if ( isSampleBelowSurface ) {

				lightRec.pdf = 0.0;

			}

			// check if a ray could even reach the light area
			Ray lightRay;
			lightRay.origin = rayOrigin;
			lightRay.direction = lightRec.direction;
			vec3 attenuatedColor;
			if (
				lightRec.pdf > 0.0 &&
				isDirectionValid( lightRec.direction, surf.normal, surf.faceNormal ) &&
				! attenuateHit( state, lightRay, lightRec.dist, attenuatedColor )
			) {

				// get the material pdf
				vec3 sampleColor;
				float lightMaterialPdf = bsdfResult( worldWo, lightRec.direction, surf, sampleColor );
				bool isValidSampleColor = all( greaterThanEqual( sampleColor, vec3( 0.0 ) ) );
				if ( lightMaterialPdf > 0.0 && isValidSampleColor ) {

					// weight the direct light contribution
					float lightPdf = lightRec.pdf / lightsDenom;
					float misWeight = lightRec.type == SPOT_LIGHT_TYPE || lightRec.type == DIR_LIGHT_TYPE || lightRec.type == POINT_LIGHT_TYPE ? 1.0 : misHeuristic( lightPdf, lightMaterialPdf );
					result = attenuatedColor * lightRec.emission * state.throughputColor * sampleColor * misWeight / lightPdf;

				}

			}

		} else if ( envMapInfo.totalSum != 0.0 && environmentIntensity != 0.0 ) {

			// find a sample in the environment map to include in the contribution
			vec3 envColor, envDirection;
			float envPdf = sampleEquirectProbability( rand2( 7 ), envColor, envDirection );
			envDirection = invEnvRotation3x3 * envDirection;

			// this env sampling is not set up for transmissive sampling and yields overly bright
			// results so we ignore the sample in this case.
			// TODO: this should be improved but how? The env samples could traverse a few layers?
			bool isSampleBelowSurface = ! surf.volumeParticle && dot( surf.faceNormal, envDirection ) < 0.0;
			if ( isSampleBelowSurface ) {

				envPdf = 0.0;

			}

			// check if a ray could even reach the surface
			Ray envRay;
			envRay.origin = rayOrigin;
			envRay.direction = envDirection;
			vec3 attenuatedColor;
			if (
				envPdf > 0.0 &&
				isDirectionValid( envDirection, surf.normal, surf.faceNormal ) &&
				! attenuateHit( state, envRay, INFINITY, attenuatedColor )
			) {

				// get the material pdf
				vec3 sampleColor;
				float envMaterialPdf = bsdfResult( worldWo, envDirection, surf, sampleColor );
				bool isValidSampleColor = all( greaterThanEqual( sampleColor, vec3( 0.0 ) ) );
				if ( envMaterialPdf > 0.0 && isValidSampleColor ) {

					// weight the direct light contribution
					envPdf /= lightsDenom;
					float misWeight = misHeuristic( envPdf, envMaterialPdf );
					result = attenuatedColor * environmentIntensity * envColor * state.throughputColor * sampleColor * misWeight / envPdf;

				}

			}

		}

		// Function changed to have a single return statement to potentially help with crashes on Mac OS.
		// See issue #470
		return result;

	}

`,Ns=`

	#define SKIP_SURFACE 0
	#define HIT_SURFACE 1
	int getSurfaceRecord(
		Material material, SurfaceHit surfaceHit, sampler2DArray attributesArray,
		float accumulatedRoughness,
		inout SurfaceRecord surf
	) {

		if ( material.fogVolume ) {

			vec3 normal = vec3( 0, 0, 1 );

			SurfaceRecord fogSurface;
			fogSurface.volumeParticle = true;
			fogSurface.color = material.color;
			fogSurface.emission = material.emissiveIntensity * material.emissive;
			fogSurface.normal = normal;
			fogSurface.faceNormal = normal;
			fogSurface.clearcoatNormal = normal;

			surf = fogSurface;
			return HIT_SURFACE;

		}

		// uv coord for textures
		vec2 uv = textureSampleBarycoord( attributesArray, ATTR_UV, surfaceHit.barycoord, surfaceHit.faceIndices.xyz ).xy;
		vec4 vertexColor = textureSampleBarycoord( attributesArray, ATTR_COLOR, surfaceHit.barycoord, surfaceHit.faceIndices.xyz );

		// albedo
		vec4 albedo = vec4( material.color, material.opacity );
		if ( material.map != - 1 ) {

			vec3 uvPrime = material.mapTransform * vec3( uv, 1 );
			albedo *= texture2D( textures, vec3( uvPrime.xy, material.map ) );

		}

		if ( material.vertexColors ) {

			albedo *= vertexColor;

		}

		// alphaMap
		if ( material.alphaMap != - 1 ) {

			vec3 uvPrime = material.alphaMapTransform * vec3( uv, 1 );
			albedo.a *= texture2D( textures, vec3( uvPrime.xy, material.alphaMap ) ).x;

		}

		// possibly skip this sample if it's transparent, alpha test is enabled, or we hit the wrong material side
		// and it's single sided.
		// - alpha test is disabled when it === 0
		// - the material sidedness test is complicated because we want light to pass through the back side but still
		// be able to see the front side. This boolean checks if the side we hit is the front side on the first ray
		// and we're rendering the other then we skip it. Do the opposite on subsequent bounces to get incoming light.
		float alphaTest = material.alphaTest;
		bool useAlphaTest = alphaTest != 0.0;
		if (
			// material sidedness
			material.side != 0.0 && surfaceHit.side != material.side

			// alpha test
			|| useAlphaTest && albedo.a < alphaTest

			// opacity
			|| material.transparent && ! useAlphaTest && albedo.a < rand( 3 )
		) {

			return SKIP_SURFACE;

		}

		// fetch the interpolated smooth normal
		vec3 normal = normalize( textureSampleBarycoord(
			attributesArray,
			ATTR_NORMAL,
			surfaceHit.barycoord,
			surfaceHit.faceIndices.xyz
		).xyz );

		// roughness
		float roughness = material.roughness;
		if ( material.roughnessMap != - 1 ) {

			vec3 uvPrime = material.roughnessMapTransform * vec3( uv, 1 );
			roughness *= texture2D( textures, vec3( uvPrime.xy, material.roughnessMap ) ).g;

		}

		// metalness
		float metalness = material.metalness;
		if ( material.metalnessMap != - 1 ) {

			vec3 uvPrime = material.metalnessMapTransform * vec3( uv, 1 );
			metalness *= texture2D( textures, vec3( uvPrime.xy, material.metalnessMap ) ).b;

		}

		// emission
		vec3 emission = material.emissiveIntensity * material.emissive;
		if ( material.emissiveMap != - 1 ) {

			vec3 uvPrime = material.emissiveMapTransform * vec3( uv, 1 );
			emission *= texture2D( textures, vec3( uvPrime.xy, material.emissiveMap ) ).xyz;

		}

		// transmission
		float transmission = material.transmission;
		if ( material.transmissionMap != - 1 ) {

			vec3 uvPrime = material.transmissionMapTransform * vec3( uv, 1 );
			transmission *= texture2D( textures, vec3( uvPrime.xy, material.transmissionMap ) ).r;

		}

		// normal
		if ( material.flatShading ) {

			// if we're rendering a flat shaded object then use the face normals - the face normal
			// is provided based on the side the ray hits the mesh so flip it to align with the
			// interpolated vertex normals.
			normal = surfaceHit.faceNormal * surfaceHit.side;

		}

		vec3 baseNormal = normal;
		if ( material.normalMap != - 1 ) {

			vec4 tangentSample = textureSampleBarycoord(
				attributesArray,
				ATTR_TANGENT,
				surfaceHit.barycoord,
				surfaceHit.faceIndices.xyz
			);

			// some provided tangents can be malformed (0, 0, 0) causing the normal to be degenerate
			// resulting in NaNs and slow path tracing.
			if ( length( tangentSample.xyz ) > 0.0 ) {

				vec3 tangent = normalize( tangentSample.xyz );
				vec3 bitangent = normalize( cross( normal, tangent ) * tangentSample.w );
				mat3 vTBN = mat3( tangent, bitangent, normal );

				vec3 uvPrime = material.normalMapTransform * vec3( uv, 1 );
				vec3 texNormal = texture2D( textures, vec3( uvPrime.xy, material.normalMap ) ).xyz * 2.0 - 1.0;
				texNormal.xy *= material.normalScale;
				normal = vTBN * texNormal;

			}

		}

		normal *= surfaceHit.side;

		// clearcoat
		float clearcoat = material.clearcoat;
		if ( material.clearcoatMap != - 1 ) {

			vec3 uvPrime = material.clearcoatMapTransform * vec3( uv, 1 );
			clearcoat *= texture2D( textures, vec3( uvPrime.xy, material.clearcoatMap ) ).r;

		}

		// clearcoatRoughness
		float clearcoatRoughness = material.clearcoatRoughness;
		if ( material.clearcoatRoughnessMap != - 1 ) {

			vec3 uvPrime = material.clearcoatRoughnessMapTransform * vec3( uv, 1 );
			clearcoatRoughness *= texture2D( textures, vec3( uvPrime.xy, material.clearcoatRoughnessMap ) ).g;

		}

		// clearcoatNormal
		vec3 clearcoatNormal = baseNormal;
		if ( material.clearcoatNormalMap != - 1 ) {

			vec4 tangentSample = textureSampleBarycoord(
				attributesArray,
				ATTR_TANGENT,
				surfaceHit.barycoord,
				surfaceHit.faceIndices.xyz
			);

			// some provided tangents can be malformed (0, 0, 0) causing the normal to be degenerate
			// resulting in NaNs and slow path tracing.
			if ( length( tangentSample.xyz ) > 0.0 ) {

				vec3 tangent = normalize( tangentSample.xyz );
				vec3 bitangent = normalize( cross( clearcoatNormal, tangent ) * tangentSample.w );
				mat3 vTBN = mat3( tangent, bitangent, clearcoatNormal );

				vec3 uvPrime = material.clearcoatNormalMapTransform * vec3( uv, 1 );
				vec3 texNormal = texture2D( textures, vec3( uvPrime.xy, material.clearcoatNormalMap ) ).xyz * 2.0 - 1.0;
				texNormal.xy *= material.clearcoatNormalScale;
				clearcoatNormal = vTBN * texNormal;

			}

		}

		clearcoatNormal *= surfaceHit.side;

		// sheenColor
		vec3 sheenColor = material.sheenColor;
		if ( material.sheenColorMap != - 1 ) {

			vec3 uvPrime = material.sheenColorMapTransform * vec3( uv, 1 );
			sheenColor *= texture2D( textures, vec3( uvPrime.xy, material.sheenColorMap ) ).rgb;

		}

		// sheenRoughness
		float sheenRoughness = material.sheenRoughness;
		if ( material.sheenRoughnessMap != - 1 ) {

			vec3 uvPrime = material.sheenRoughnessMapTransform * vec3( uv, 1 );
			sheenRoughness *= texture2D( textures, vec3( uvPrime.xy, material.sheenRoughnessMap ) ).a;

		}

		// iridescence
		float iridescence = material.iridescence;
		if ( material.iridescenceMap != - 1 ) {

			vec3 uvPrime = material.iridescenceMapTransform * vec3( uv, 1 );
			iridescence *= texture2D( textures, vec3( uvPrime.xy, material.iridescenceMap ) ).r;

		}

		// iridescence thickness
		float iridescenceThickness = material.iridescenceThicknessMaximum;
		if ( material.iridescenceThicknessMap != - 1 ) {

			vec3 uvPrime = material.iridescenceThicknessMapTransform * vec3( uv, 1 );
			float iridescenceThicknessSampled = texture2D( textures, vec3( uvPrime.xy, material.iridescenceThicknessMap ) ).g;
			iridescenceThickness = mix( material.iridescenceThicknessMinimum, material.iridescenceThicknessMaximum, iridescenceThicknessSampled );

		}

		iridescence = iridescenceThickness == 0.0 ? 0.0 : iridescence;

		// specular color
		vec3 specularColor = material.specularColor;
		if ( material.specularColorMap != - 1 ) {

			vec3 uvPrime = material.specularColorMapTransform * vec3( uv, 1 );
			specularColor *= texture2D( textures, vec3( uvPrime.xy, material.specularColorMap ) ).rgb;

		}

		// specular intensity
		float specularIntensity = material.specularIntensity;
		if ( material.specularIntensityMap != - 1 ) {

			vec3 uvPrime = material.specularIntensityMapTransform * vec3( uv, 1 );
			specularIntensity *= texture2D( textures, vec3( uvPrime.xy, material.specularIntensityMap ) ).a;

		}

		surf.volumeParticle = false;

		surf.faceNormal = surfaceHit.faceNormal;
		surf.normal = normal;

		surf.metalness = metalness;
		surf.color = albedo.rgb;
		surf.emission = emission;

		surf.ior = material.ior;
		surf.transmission = transmission;
		surf.thinFilm = material.thinFilm;
		surf.attenuationColor = material.attenuationColor;
		surf.attenuationDistance = material.attenuationDistance;

		surf.clearcoatNormal = clearcoatNormal;
		surf.clearcoat = clearcoat;

		surf.sheen = material.sheen;
		surf.sheenColor = sheenColor;

		surf.iridescence = iridescence;
		surf.iridescenceIor = material.iridescenceIor;
		surf.iridescenceThickness = iridescenceThickness;

		surf.specularColor = specularColor;
		surf.specularIntensity = specularIntensity;

		// apply perceptual roughness factor from gltf. sheen perceptual roughness is
		// applied by its brdf function
		// https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html#microfacet-surfaces
		surf.roughness = roughness * roughness;
		surf.clearcoatRoughness = clearcoatRoughness * clearcoatRoughness;
		surf.sheenRoughness = sheenRoughness;

		// frontFace is used to determine transmissive properties and PDF. If no transmission is used
		// then we can just always assume this is a front face.
		surf.frontFace = surfaceHit.side == 1.0 || transmission == 0.0;
		surf.eta = material.thinFilm || surf.frontFace ? 1.0 / material.ior : material.ior;
		surf.f0 = iorRatioToF0( surf.eta );

		// Compute the filtered roughness value to use during specular reflection computations.
		// The accumulated roughness value is scaled by a user setting and a "magic value" of 5.0.
		// If we're exiting something transmissive then scale the factor down significantly so we can retain
		// sharp internal reflections
		surf.filteredRoughness = applyFilteredGlossy( surf.roughness, accumulatedRoughness );
		surf.filteredClearcoatRoughness = applyFilteredGlossy( surf.clearcoatRoughness, accumulatedRoughness );

		// get the normal frames
		surf.normalBasis = getBasisFromNormal( surf.normal );
		surf.normalInvBasis = inverse( surf.normalBasis );

		surf.clearcoatBasis = getBasisFromNormal( surf.clearcoatNormal );
		surf.clearcoatInvBasis = inverse( surf.clearcoatBasis );

		return HIT_SURFACE;

	}
`,Ps=`

	struct Ray {

		vec3 origin;
		vec3 direction;

	};

	struct SurfaceHit {

		uvec4 faceIndices;
		vec3 barycoord;
		vec3 faceNormal;
		float side;
		float dist;

	};

	struct RenderState {

		bool firstRay;
		bool transmissiveRay;
		bool isShadowRay;
		float accumulatedRoughness;
		int transmissiveTraversals;
		int traversals;
		uint depth;
		vec3 throughputColor;
		Material fogMaterial;

	};

	RenderState initRenderState() {

		RenderState result;
		result.firstRay = true;
		result.transmissiveRay = true;
		result.isShadowRay = false;
		result.accumulatedRoughness = 0.0;
		result.transmissiveTraversals = 0;
		result.traversals = 0;
		result.throughputColor = vec3( 1.0 );
		result.depth = 0u;
		result.fogMaterial.fogVolume = false;
		return result;

	}

`,Fs=`

	#define NO_HIT 0
	#define SURFACE_HIT 1
	#define LIGHT_HIT 2
	#define FOG_HIT 3

	// Passing the global variable 'lights' into this function caused shader program errors.
	// So global variables like 'lights' and 'bvh' were moved out of the function parameters.
	// For more information, refer to: https://github.com/gkjohnson/three-gpu-pathtracer/pull/457
	int traceScene(
		Ray ray, Material fogMaterial, inout SurfaceHit surfaceHit
	) {

		int result = NO_HIT;
		bool hit = bvhIntersectFirstHit( bvh, ray.origin, ray.direction, surfaceHit.faceIndices, surfaceHit.faceNormal, surfaceHit.barycoord, surfaceHit.side, surfaceHit.dist );

		#if FEATURE_FOG

		if ( fogMaterial.fogVolume ) {

			// offset the distance so we don't run into issues with particles on the same surface
			// as other objects
			float particleDist = intersectFogVolume( fogMaterial, rand( 1 ) );
			if ( particleDist + RAY_OFFSET < surfaceHit.dist ) {

				surfaceHit.side = 1.0;
				surfaceHit.faceNormal = normalize( - ray.direction );
				surfaceHit.dist = particleDist;
				return FOG_HIT;

			}

		}

		#endif

		if ( hit ) {

			result = SURFACE_HIT;

		}

		return result;

	}

`,Is=class extends no{onBeforeRender(){this.setDefine(`FEATURE_DOF`,this.physicalCamera.bokehSize===0?0:1),this.setDefine(`FEATURE_BACKGROUND_MAP`,+!!this.backgroundMap),this.setDefine(`FEATURE_FOG`,+!!this.materials.features.isUsed(`FOG`))}constructor(e){super({transparent:!0,depthWrite:!1,defines:{FEATURE_MIS:1,FEATURE_RUSSIAN_ROULETTE:1,FEATURE_DOF:1,FEATURE_BACKGROUND_MAP:0,FEATURE_FOG:1,RANDOM_TYPE:2,CAMERA_TYPE:0,DEBUG_MODE:0,ATTR_NORMAL:0,ATTR_TANGENT:1,ATTR_UV:2,ATTR_COLOR:3,MATERIAL_PIXELS:47},uniforms:{resolution:{value:new Ft},opacity:{value:1},bounces:{value:10},transmissiveBounces:{value:10},filterGlossyFactor:{value:0},physicalCamera:{value:new po},cameraWorldMatrix:{value:new bt},invProjectionMatrix:{value:new bt},bvh:{value:new pa},attributesArray:{value:new Io},materialIndexAttribute:{value:new da},materials:{value:new Go},textures:{value:new Yo().texture},lights:{value:new No},iesProfiles:{value:new Yo(360,180,{type:$e,wrapS:qe,wrapT:qe}).texture},environmentIntensity:{value:1},environmentRotation:{value:new bt},envMapInfo:{value:new vo},backgroundBlur:{value:0},backgroundMap:{value:null},backgroundAlpha:{value:1},backgroundIntensity:{value:1},backgroundRotation:{value:new bt},seed:{value:0},sobolTexture:{value:null},stratifiedTexture:{value:new ts},stratifiedOffsetTexture:{value:new cs(64,1)}},vertexShader:`

				varying vec2 vUv;
				void main() {

					vec4 mvPosition = vec4( position, 1.0 );
					mvPosition = modelViewMatrix * mvPosition;
					gl_Position = projectionMatrix * mvPosition;

					vUv = uv;

				}

			`,fragmentShader:`
				#define RAY_OFFSET 1e-4
				#define INFINITY 1e20

				precision highp isampler2D;
				precision highp usampler2D;
				precision highp sampler2DArray;
				vec4 envMapTexelToLinear( vec4 a ) { return a; }
				#include <common>

				// bvh intersection
				${ga}
				${va}
				${_a}

				// uniform structs
				${ls}
				${ds}
				${us}
				${fs}
				${ps}

				// random
				#if RANDOM_TYPE == 2 	// Stratified List

					${Cs}

				#elif RANDOM_TYPE == 1 	// Sobol

					${Ss}
					${oo}
					${co}

					#define rand(v) sobol(v)
					#define rand2(v) sobol2(v)
					#define rand3(v) sobol3(v)
					#define rand4(v) sobol4(v)

				#else 					// PCG

				${Ss}

					// Using the sobol functions seems to break the the compiler on MacOS
					// - specifically the "sobolReverseBits" function.
					uint sobolPixelIndex = 0u;
					uint sobolPathIndex = 0u;
					uint sobolBounceIndex = 0u;

					#define rand(v) pcgRand()
					#define rand2(v) pcgRand2()
					#define rand3(v) pcgRand3()
					#define rand4(v) pcgRand4()

				#endif

				// common
				${bs}
				${_s}
				${xs}
				${vs}
				${ys}

				// environment
				uniform EquirectHdrInfo envMapInfo;
				uniform mat4 environmentRotation;
				uniform float environmentIntensity;

				// lighting
				uniform sampler2DArray iesProfiles;
				uniform LightsInfo lights;

				// background
				uniform float backgroundBlur;
				uniform float backgroundAlpha;
				#if FEATURE_BACKGROUND_MAP

				uniform sampler2D backgroundMap;
				uniform mat4 backgroundRotation;
				uniform float backgroundIntensity;

				#endif

				// camera
				uniform mat4 cameraWorldMatrix;
				uniform mat4 invProjectionMatrix;
				#if FEATURE_DOF

				uniform PhysicalCamera physicalCamera;

				#endif

				// geometry
				uniform sampler2DArray attributesArray;
				uniform usampler2D materialIndexAttribute;
				uniform sampler2D materials;
				uniform sampler2DArray textures;
				uniform BVH bvh;

				// path tracer
				uniform int bounces;
				uniform int transmissiveBounces;
				uniform float filterGlossyFactor;
				uniform int seed;

				// image
				uniform vec2 resolution;
				uniform float opacity;

				varying vec2 vUv;

				// globals
				mat3 envRotation3x3;
				mat3 invEnvRotation3x3;
				float lightsDenom;

				// sampling
				${gs}
				${ms}
				${hs}

				${ks}
				${Es}
				${Os}
				${Ds}
				${Ts}
				${ws}

				float applyFilteredGlossy( float roughness, float accumulatedRoughness ) {

					return clamp(
						max(
							roughness,
							accumulatedRoughness * filterGlossyFactor * 5.0 ),
						0.0,
						1.0
					);

				}

				vec3 sampleBackground( vec3 direction, vec2 uv ) {

					vec3 sampleDir = sampleHemisphere( direction, uv ) * 0.5 * backgroundBlur;

					#if FEATURE_BACKGROUND_MAP

					sampleDir = normalize( mat3( backgroundRotation ) * direction + sampleDir );
					return backgroundIntensity * sampleEquirectColor( backgroundMap, sampleDir );

					#else

					sampleDir = normalize( envRotation3x3 * direction + sampleDir );
					return environmentIntensity * sampleEquirectColor( envMapInfo.map, sampleDir );

					#endif

				}

				${Ps}
				${js}
				${Fs}
				${As}
				${Ms}
				${Ns}

				void main() {

					// init
					rng_initialize( gl_FragCoord.xy, seed );
					sobolPixelIndex = ( uint( gl_FragCoord.x ) << 16 ) | uint( gl_FragCoord.y );
					sobolPathIndex = uint( seed );

					// get camera ray
					Ray ray = getCameraRay();

					// inverse environment rotation
					envRotation3x3 = mat3( environmentRotation );
					invEnvRotation3x3 = inverse( envRotation3x3 );
					lightsDenom =
						( environmentIntensity == 0.0 || envMapInfo.totalSum == 0.0 ) && lights.count != 0u ?
							float( lights.count ) :
							float( lights.count + 1u );

					// final color
					gl_FragColor = vec4( 0, 0, 0, 1 );

					// surface results
					SurfaceHit surfaceHit;
					ScatterRecord scatterRec;

					// path tracing state
					RenderState state = initRenderState();
					state.transmissiveTraversals = transmissiveBounces;
					#if FEATURE_FOG

					state.fogMaterial.fogVolume = bvhIntersectFogVolumeHit(
						ray.origin, - ray.direction,
						materialIndexAttribute, materials,
						state.fogMaterial
					);

					#endif

					for ( int i = 0; i < bounces; i ++ ) {

						sobolBounceIndex ++;

						state.depth ++;
						state.traversals = bounces - i;
						state.firstRay = i == 0 && state.transmissiveTraversals == transmissiveBounces;

						int hitType = traceScene( ray, state.fogMaterial, surfaceHit );

						// check if we intersect any lights and accumulate the light contribution
						// TODO: we can add support for light surface rendering in the else condition if we
						// add the ability to toggle visibility of the the light
						if ( ! state.firstRay && ! state.transmissiveRay ) {

							LightRecord lightRec;
							float lightDist = hitType == NO_HIT ? INFINITY : surfaceHit.dist;
							for ( uint i = 0u; i < lights.count; i ++ ) {

								if (
									intersectLightAtIndex( lights.tex, ray.origin, ray.direction, i, lightRec ) &&
									lightRec.dist < lightDist
								) {

									#if FEATURE_MIS

									// weight the contribution
									// NOTE: Only area lights are supported for forward sampling and can be hit
									float misWeight = misHeuristic( scatterRec.pdf, lightRec.pdf / lightsDenom );
									gl_FragColor.rgb += lightRec.emission * state.throughputColor * misWeight;

									#else

									gl_FragColor.rgb += lightRec.emission * state.throughputColor;

									#endif

								}

							}

						}

						if ( hitType == NO_HIT ) {

							if ( state.firstRay || state.transmissiveRay ) {

								gl_FragColor.rgb += sampleBackground( ray.direction, rand2( 2 ) ) * state.throughputColor;
								gl_FragColor.a = backgroundAlpha;

							} else {

								#if FEATURE_MIS

								// get the PDF of the hit envmap point
								vec3 envColor;
								float envPdf = sampleEquirect( envRotation3x3 * ray.direction, envColor );
								envPdf /= lightsDenom;

								// and weight the contribution
								float misWeight = misHeuristic( scatterRec.pdf, envPdf );
								gl_FragColor.rgb += environmentIntensity * envColor * state.throughputColor * misWeight;

								#else

								gl_FragColor.rgb +=
									environmentIntensity *
									sampleEquirectColor( envMapInfo.map, envRotation3x3 * ray.direction ) *
									state.throughputColor;

								#endif

							}
							break;

						}

						uint materialIndex = uTexelFetch1D( materialIndexAttribute, surfaceHit.faceIndices.x ).r;
						Material material = readMaterialInfo( materials, materialIndex );

						#if FEATURE_FOG

						if ( hitType == FOG_HIT ) {

							material = state.fogMaterial;
							state.accumulatedRoughness += 0.2;

						} else if ( material.fogVolume ) {

							state.fogMaterial = material;
							state.fogMaterial.fogVolume = surfaceHit.side == 1.0;

							ray.origin = stepRayOrigin( ray.origin, ray.direction, - surfaceHit.faceNormal, surfaceHit.dist );

							i -= sign( state.transmissiveTraversals );
							state.transmissiveTraversals -= sign( state.transmissiveTraversals );
							continue;

						}

						#endif

						// early out if this is a matte material
						if ( material.matte && state.firstRay ) {

							gl_FragColor = vec4( 0.0 );
							break;

						}

						// if we've determined that this is a shadow ray and we've hit an item with no shadow casting
						// then skip it
						if ( ! material.castShadow && state.isShadowRay ) {

							ray.origin = stepRayOrigin( ray.origin, ray.direction, - surfaceHit.faceNormal, surfaceHit.dist );
							continue;

						}

						SurfaceRecord surf;
						if (
							getSurfaceRecord(
								material, surfaceHit, attributesArray, state.accumulatedRoughness,
								surf
							) == SKIP_SURFACE
						) {

							// only allow a limited number of transparency discards otherwise we could
							// crash the context with too long a loop.
							i -= sign( state.transmissiveTraversals );
							state.transmissiveTraversals -= sign( state.transmissiveTraversals );

							ray.origin = stepRayOrigin( ray.origin, ray.direction, - surfaceHit.faceNormal, surfaceHit.dist );
							continue;

						}

						scatterRec = bsdfSample( - ray.direction, surf );
						state.isShadowRay = scatterRec.specularPdf < rand( 4 );

						bool isBelowSurface = ! surf.volumeParticle && dot( scatterRec.direction, surf.faceNormal ) < 0.0;
						vec3 hitPoint = stepRayOrigin( ray.origin, ray.direction, isBelowSurface ? - surf.faceNormal : surf.faceNormal, surfaceHit.dist );

						// next event estimation
						#if FEATURE_MIS

						gl_FragColor.rgb += directLightContribution( - ray.direction, surf, state, hitPoint );

						#endif

						// accumulate a roughness value to offset diffuse, specular, diffuse rays that have high contribution
						// to a single pixel resulting in fireflies
						// TODO: handle transmissive surfaces
						if ( ! surf.volumeParticle && ! isBelowSurface ) {

							// determine if this is a rough normal or not by checking how far off straight up it is
							vec3 halfVector = normalize( - ray.direction + scatterRec.direction );
							state.accumulatedRoughness += max(
								sin( acosApprox( dot( halfVector, surf.normal ) ) ),
								sin( acosApprox( dot( halfVector, surf.clearcoatNormal ) ) )
							);

							state.transmissiveRay = false;

						}

						// accumulate emissive color
						gl_FragColor.rgb += ( surf.emission * state.throughputColor );

						// skip the sample if our PDF or ray is impossible
						if ( scatterRec.pdf <= 0.0 || ! isDirectionValid( scatterRec.direction, surf.normal, surf.faceNormal ) ) {

							break;

						}

						// if we're bouncing around the inside a transmissive material then decrement
						// perform this separate from a bounce
						bool isTransmissiveRay = ! surf.volumeParticle && dot( scatterRec.direction, surf.faceNormal * surfaceHit.side ) < 0.0;
						if ( ( isTransmissiveRay || isBelowSurface ) && state.transmissiveTraversals > 0 ) {

							state.transmissiveTraversals --;
							i --;

						}

						//

						// handle throughput color transformation
						// attenuate the throughput color by the medium color
						if ( ! surf.frontFace ) {

							state.throughputColor *= transmissionAttenuation( surfaceHit.dist, surf.attenuationColor, surf.attenuationDistance );

						}

						#if FEATURE_RUSSIAN_ROULETTE

						// russian roulette path termination
						// https://www.arnoldrenderer.com/research/physically_based_shader_design_in_arnold.pdf
						uint minBounces = 3u;
						float depthProb = float( state.depth < minBounces );

						float rrProb = luminance( state.throughputColor * scatterRec.color / scatterRec.pdf );
						rrProb /= luminance( state.throughputColor );
						rrProb = sqrt( rrProb );
						rrProb = max( rrProb, depthProb );
						rrProb = min( rrProb, 1.0 );
						if ( rand( 8 ) > rrProb ) {

							break;

						}

						// perform sample clamping here to avoid bright pixels
						state.throughputColor *= min( 1.0 / rrProb, 20.0 );

						#endif

						// adjust the throughput and discard and exit if we find discard the sample if there are any NaNs
						state.throughputColor *= scatterRec.color / scatterRec.pdf;
						if ( any( isnan( state.throughputColor ) ) || any( isinf( state.throughputColor ) ) ) {

							break;

						}

						//

						// prepare for next ray
						ray.direction = scatterRec.direction;
						ray.origin = hitPoint;

					}

					gl_FragColor.a *= opacity;

					#if DEBUG_MODE == 1

					// output the number of rays checked in the path and number of
					// transmissive rays encountered.
					gl_FragColor.rgb = vec3(
						float( state.depth ),
						transmissiveBounces - state.transmissiveTraversals,
						0.0
					);
					gl_FragColor.a = 1.0;

					#endif

				}

			`}),this.setValues(e)}};function*Ls(){let{_renderer:e,_fsQuad:t,_blendQuad:n,_primaryTarget:r,_blendTargets:i,_sobolTarget:a,_subframe:o,alpha:s,material:c}=this,l=new At,u=new At,d=n.material,[f,p]=i;for(;;){s?(d.opacity=this._opacityFactor/(this.samples+1),c.blending=0,c.opacity=1):(c.opacity=this._opacityFactor/(this.samples+1),c.blending=1);let[i,m,h,g]=o,_=r.width,v=r.height;c.resolution.set(_*h,v*g),c.sobolTexture=a.texture,c.stratifiedTexture.init(20,c.bounces+c.transmissiveBounces+5),c.stratifiedTexture.next(),c.seed++;let y=this.tiles.x||1,b=this.tiles.y||1,x=y*b,S=Math.ceil(_*h),C=Math.ceil(v*g),w=Math.floor(i*_),ee=Math.floor(m*v),T=Math.ceil(S/y),E=Math.ceil(C/b);for(let i=0;i<b;i++)for(let a=0;a<y;a++){let o=e.getRenderTarget(),c=e.autoClear,m=e.getScissorTest();e.getScissor(l),e.getViewport(u);let h=a,g=i;if(!this.stableTiles){let e=this._currentTile%(y*b);h=e%y,g=~~(e/y),this._currentTile=e+1}let _=b-g-1;r.scissor.set(w+h*T,ee+_*E,Math.min(T,S-h*T),Math.min(E,C-_*E)),r.viewport.set(w,ee,S,C),e.setRenderTarget(r),e.setScissorTest(!0),e.autoClear=!1,t.render(e),e.setViewport(u),e.setScissor(l),e.setScissorTest(m),e.setRenderTarget(o),e.autoClear=c,s&&(d.target1=f.texture,d.target2=r.texture,e.setRenderTarget(p),n.render(e),e.setRenderTarget(o)),this.samples+=1/x,a===y-1&&i===b-1&&(this.samples=Math.round(this.samples)),yield}[f,p]=[p,f]}}var Rs=new Nt,zs=class{get material(){return this._fsQuad.material}set material(e){this._fsQuad.material.removeEventListener(`recompilation`,this._compileFunction),e.addEventListener(`recompilation`,this._compileFunction),this._fsQuad.material=e}get target(){return this._alpha?this._blendTargets[1]:this._primaryTarget}set alpha(e){this._alpha!==e&&(e||(this._blendTargets[0].dispose(),this._blendTargets[1].dispose()),this._alpha=e,this.reset())}get alpha(){return this._alpha}get isCompiling(){return!!this._compilePromise}constructor(e){this.camera=null,this.tiles=new Ft(3,3),this.stableNoise=!1,this.stableTiles=!0,this.samples=0,this._subframe=new At(0,0,1,1),this._opacityFactor=1,this._renderer=e,this._alpha=!1,this._fsQuad=new Ct(new Is),this._blendQuad=new Ct(new ro),this._task=null,this._currentTile=0,this._compilePromise=null,this._sobolTarget=new uo().generate(e),this._primaryTarget=new It(1,1,{format:Ut,type:V,magFilter:H,minFilter:H}),this._blendTargets=[new It(1,1,{format:Ut,type:V,magFilter:H,minFilter:H}),new It(1,1,{format:Ut,type:V,magFilter:H,minFilter:H})],this._compileFunction=()=>{let e=this.compileMaterial(this._fsQuad._mesh);e.then(()=>{this._compilePromise===e&&(this._compilePromise=null)}),this._compilePromise=e},this.material.addEventListener(`recompilation`,this._compileFunction)}compileMaterial(){return this._renderer.compileAsync(this._fsQuad._mesh)}setCamera(e){let{material:t}=this;t.cameraWorldMatrix.copy(e.matrixWorld),t.invProjectionMatrix.copy(e.projectionMatrixInverse),t.physicalCamera.updateFrom(e);let n=0;e.projectionMatrix.elements[15]>0&&(n=1),e.isEquirectCamera&&(n=2),t.setDefine(`CAMERA_TYPE`,n),this.camera=e}setSize(e,t){e=Math.ceil(e),t=Math.ceil(t),(this._primaryTarget.width!==e||this._primaryTarget.height!==t)&&(this._primaryTarget.setSize(e,t),this._blendTargets[0].setSize(e,t),this._blendTargets[1].setSize(e,t),this.reset())}getSize(e){e.x=this._primaryTarget.width,e.y=this._primaryTarget.height}dispose(){this._primaryTarget.dispose(),this._blendTargets[0].dispose(),this._blendTargets[1].dispose(),this._sobolTarget.dispose(),this._fsQuad.dispose(),this._blendQuad.dispose(),this._task=null}reset(){let{_renderer:e,_primaryTarget:t,_blendTargets:n}=this,r=e.getRenderTarget(),i=e.getClearAlpha();e.getClearColor(Rs),e.setRenderTarget(t),e.setClearColor(0,0),e.clearColor(),e.setRenderTarget(n[0]),e.setClearColor(0,0),e.clearColor(),e.setRenderTarget(n[1]),e.setClearColor(0,0),e.clearColor(),e.setClearColor(Rs,i),e.setRenderTarget(r),this.samples=0,this._task=null,this.material.stratifiedTexture.stableNoise=this.stableNoise,this.stableNoise&&(this.material.seed=0,this.material.stratifiedTexture.reset())}update(){this.material.onBeforeRender(),!this.isCompiling&&(this._task||=Ls.call(this),this._task.next())}},Bs=new Ft,Vs=new Ft,Hs=new Qe,Us=new Nt,Ws=class extends ut{constructor(e=512,t=512){super(new Uint16Array(e*t*4),e,t,Ut,$e,303,st,qe,Et,Et),this.generationCallback=null}update(){this.dispose(),this.needsUpdate=!0;let{data:e,width:t,height:n}=this.image;for(let r=0;r<t;r++)for(let i=0;i<n;i++){Vs.set(t,n),Bs.set(r/t,i/n),Bs.x-=.5,Bs.y=1-Bs.y,Hs.theta=Bs.x*2*Math.PI,Hs.phi=Bs.y*Math.PI,Hs.radius=1,this.generationCallback(Hs,Bs,Vs,Us);let a=4*(i*t+r);e[a+0]=Xe.toHalfFloat(Us.r),e[a+1]=Xe.toHalfFloat(Us.g),e[a+2]=Xe.toHalfFloat(Us.b),e[a+3]=Xe.toHalfFloat(1)}}copy(e){return super.copy(e),this.generationCallback=e.generationCallback,this}},Gs=new U,Ks=class extends Ws{constructor(e=512){super(e,e),this.topColor=new Nt().set(16777215),this.bottomColor=new Nt().set(0),this.exponent=2,this.generationCallback=(e,t,n,r)=>{Gs.setFromSpherical(e);let i=Gs.y*.5+.5;r.lerpColors(this.bottomColor,this.topColor,i**this.exponent)}}copy(e){return super.copy(e),this.topColor.copy(e.topColor),this.bottomColor.copy(e.bottomColor),this}},qs=class extends it{get map(){return this.uniforms.map.value}set map(e){this.uniforms.map.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}constructor(e){super({uniforms:{map:{value:null},opacity:{value:1}},vertexShader:`
				varying vec2 vUv;
				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}
			`,fragmentShader:`
				uniform sampler2D map;
				uniform float opacity;
				varying vec2 vUv;

				vec4 clampedTexelFatch( sampler2D map, ivec2 px, int lod ) {

					vec4 res = texelFetch( map, ivec2( px.x, px.y ), 0 );

					#if defined( TONE_MAPPING )

					res.xyz = toneMapping( res.xyz );

					#endif

			  		return linearToOutputTexel( res );

				}

				void main() {

					vec2 size = vec2( textureSize( map, 0 ) );
					vec2 pxUv = vUv * size;
					vec2 pxCurr = floor( pxUv );
					vec2 pxFrac = fract( pxUv ) - 0.5;
					vec2 pxOffset;
					pxOffset.x = pxFrac.x > 0.0 ? 1.0 : - 1.0;
					pxOffset.y = pxFrac.y > 0.0 ? 1.0 : - 1.0;

					vec2 pxNext = clamp( pxOffset + pxCurr, vec2( 0.0 ), size - 1.0 );
					vec2 alpha = abs( pxFrac );

					vec4 p1 = mix(
						clampedTexelFatch( map, ivec2( pxCurr.x, pxCurr.y ), 0 ),
						clampedTexelFatch( map, ivec2( pxNext.x, pxCurr.y ), 0 ),
						alpha.x
					);

					vec4 p2 = mix(
						clampedTexelFatch( map, ivec2( pxCurr.x, pxNext.y ), 0 ),
						clampedTexelFatch( map, ivec2( pxNext.x, pxNext.y ), 0 ),
						alpha.x
					);

					gl_FragColor = mix( p1, p2, alpha.y );
					gl_FragColor.a *= opacity;
					#include <premultiplied_alpha_fragment>

				}
			`}),this.setValues(e)}},Js=class extends it{constructor(){super({uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:`
				varying vec2 vUv;
				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`
				#define ENVMAP_TYPE_CUBE_UV

				uniform samplerCube envMap;
				uniform float flipEnvMap;
				varying vec2 vUv;

				#include <common>
				#include <cube_uv_reflection_fragment>

				${xs}

				void main() {

					vec3 rayDirection = equirectUvToDirection( vUv );
					rayDirection.x *= flipEnvMap;
					gl_FragColor = textureCube( envMap, rayDirection );

				}`}),this.depthWrite=!1,this.depthTest=!1}},Ys=class{constructor(e){this._renderer=e,this._quad=new Ct(new Js)}generate(e,t=null,n=null){if(!e.isCubeTexture)throw Error(`CubeToEquirectMaterial: Source can only be cube textures.`);let r=e.images[0],i=this._renderer,a=this._quad;t===null&&(t=4*r.height),n===null&&(n=2*r.height);let o=new It(t,n,{type:V,colorSpace:r.colorSpace}),s=r.height,c=Math.log2(s)-2,l=1/s,u=1/(3*Math.max(2**c,112));a.material.defines.CUBEUV_MAX_MIP=`${c}.0`,a.material.defines.CUBEUV_TEXEL_WIDTH=u,a.material.defines.CUBEUV_TEXEL_HEIGHT=l,a.material.uniforms.envMap.value=e,a.material.uniforms.flipEnvMap.value=e.isRenderTargetTexture?1:-1,a.material.needsUpdate=!0;let d=i.getRenderTarget(),f=i.autoClear;i.autoClear=!0,i.setRenderTarget(o),a.render(i),i.setRenderTarget(d),i.autoClear=f;let p=new Uint16Array(t*n*4),m=new Float32Array(t*n*4);i.readRenderTargetPixels(o,0,0,t,n,m),o.dispose();for(let e=0,t=m.length;e<t;e++)p[e]=Xe.toHalfFloat(m[e]);let h=new ut(p,t,n,Ut,$e);return h.minFilter=Vt,h.magFilter=Et,h.wrapS=st,h.wrapT=st,h.mapping=303,h.needsUpdate=!0,h}dispose(){this._quad.dispose()}};function Xs(e){return e.extensions.get(`EXT_float_blend`)}var Zs=new Ft,Qs=class{get multipleImportanceSampling(){return!!this._pathTracer.material.defines.FEATURE_MIS}set multipleImportanceSampling(e){this._pathTracer.material.setDefine(`FEATURE_MIS`,+!!e)}get transmissiveBounces(){return this._pathTracer.material.transmissiveBounces}set transmissiveBounces(e){this._pathTracer.material.transmissiveBounces=e}get bounces(){return this._pathTracer.material.bounces}set bounces(e){this._pathTracer.material.bounces=e}get filterGlossyFactor(){return this._pathTracer.material.filterGlossyFactor}set filterGlossyFactor(e){this._pathTracer.material.filterGlossyFactor=e}get samples(){return this._pathTracer.samples}get target(){return this._pathTracer.target}get tiles(){return this._pathTracer.tiles}get stableNoise(){return this._pathTracer.stableNoise}set stableNoise(e){this._pathTracer.stableNoise=e}get isCompiling(){return!!this._pathTracer.isCompiling}constructor(e){console.warn(`WebGLPathTracer: This class has been deprecated and will be removed in a future release. Use "WebGPUPathTracer" instead.`),this._renderer=e,this._generator=new to,this._pathTracer=new zs(e),this._queueReset=!1,this._clock=new ct,this._compilePromise=null,this._lowResPathTracer=new zs(e),this._lowResPathTracer.tiles.set(1,1),this._quad=new Ct(new qs({map:null,transparent:!0,blending:0,premultipliedAlpha:e.getContextAttributes().premultipliedAlpha})),this._materials=null,this._previousEnvironment=null,this._previousBackground=null,this._internalBackground=null,this.renderDelay=100,this.minSamples=5,this.fadeDuration=500,this.enablePathTracing=!0,this.pausePathTracing=!1,this.dynamicLowRes=!1,this.lowResScale=.25,this.renderScale=1,this.synchronizeRenderSize=!0,this.rasterizeScene=!0,this.renderToCanvas=!0,this.textureSize=new Ft(1024,1024),this.rasterizeSceneCallback=(e,t)=>{this._renderer.render(e,t)},this.renderToCanvasCallback=(e,t,n)=>{let r=t.autoClear;t.autoClear=!1,n.render(t),t.autoClear=r},this.setScene(new tt,new Ht)}setBVHWorker(e){this._generator.setBVHWorker(e)}setScene(e,t,n={}){e.updateMatrixWorld(!0),t.updateMatrixWorld();let r=this._generator;if(r.setObjects(e),this._buildAsync)return r.generateAsync(n.onProgress).then(n=>this._updateFromResults(e,t,n));{let n=r.generate();return this._updateFromResults(e,t,n)}}setSceneAsync(...e){this._buildAsync=!0;let t=this.setScene(...e);return this._buildAsync=!1,t}setCamera(e){this.camera=e,this.updateCamera()}updateCamera(){let e=this.camera;e.updateMatrixWorld(),this._pathTracer.setCamera(e),this._lowResPathTracer.setCamera(e),this.reset()}updateMaterials(){let e=this._pathTracer.material,t=this._renderer,n=this._materials,r=this.textureSize,i=Vo(n);e.textures.setTextures(t,i,r.x,r.y),e.materials.updateFrom(n,i),this.reset()}updateLights(){let e=this.scene,t=this._renderer,n=this._pathTracer.material,r=Ho(e),i=Bo(r);n.lights.updateFrom(r,i),n.iesProfiles.setTextures(t,i),this.reset()}updateEnvironment(){let e=this.scene,t=this._pathTracer.material;if(this._internalBackground&&=(this._internalBackground.dispose(),null),t.backgroundBlur=e.backgroundBlurriness,t.backgroundIntensity=e.backgroundIntensity??1,t.backgroundRotation.makeRotationFromEuler(e.backgroundRotation).invert(),e.background===null)t.backgroundMap=null,t.backgroundAlpha=0;else if(e.background.isColor){this._colorBackground=this._colorBackground||new Ks(16);let n=this._colorBackground;n.topColor.equals(e.background)||(n.topColor.set(e.background),n.bottomColor.set(e.background),n.update()),t.backgroundMap=n,t.backgroundAlpha=1}else if(e.background.isCubeTexture){if(e.background!==this._previousBackground){let n=new Ys(this._renderer).generate(e.background);this._internalBackground=n,t.backgroundMap=n,t.backgroundAlpha=1}}else t.backgroundMap=e.background,t.backgroundAlpha=1;if(t.environmentIntensity=e.environment===null?0:e.environmentIntensity??1,t.environmentRotation.makeRotationFromEuler(e.environmentRotation).invert(),this._previousEnvironment!==e.environment&&e.environment!==null){if(e.environment.isCubeTexture){let n=new Ys(this._renderer).generate(e.environment);t.envMapInfo.updateFrom(n)}else t.envMapInfo.updateFrom(e.environment)}this._previousEnvironment=e.environment,this._previousBackground=e.background,this.reset()}_updateFromResults(e,t,n){let{materials:r,geometry:i,bvh:a,bvhChanged:o,needsMaterialIndexUpdate:s}=n;this._materials=r;let c=this._pathTracer.material;return o&&(c.bvh.updateFrom(a),c.attributesArray.updateFrom(i.attributes.normal,i.attributes.tangent,i.attributes.uv,i.attributes.color)),s&&c.materialIndexAttribute.updateFrom(i.attributes.materialIndex),this._previousScene=e,this.scene=e,this.camera=t,this.updateCamera(),this.updateMaterials(),this.updateEnvironment(),this.updateLights(),n}renderSample(){let e=this._lowResPathTracer,t=this._pathTracer,n=this._renderer,r=this._clock,i=this._quad;this._updateScale(),this._queueReset&&(t.reset(),e.reset(),this._queueReset=!1,i.material.opacity=0,r.start());let a=r.getDelta()*1e3,o=r.getElapsedTime()*1e3;if(!this.pausePathTracing&&this.enablePathTracing&&this.renderDelay<=o&&!this.isCompiling&&t.update(),t.alpha=t.material.backgroundAlpha!==1||!Xs(n),e.alpha=t.alpha,this.renderToCanvas){let n=this._renderer,r=this.minSamples;if(o>=this.renderDelay&&this.samples>=this.minSamples&&(this.fadeDuration===0?i.material.opacity=1:i.material.opacity=Math.min(i.material.opacity+a/this.fadeDuration,1)),!this.enablePathTracing||this.samples<r||i.material.opacity<1){if(this.dynamicLowRes&&!this.isCompiling){e.samples<1&&(e.material=t.material,e.update());let r=i.material.opacity;i.material.opacity=1-i.material.opacity,i.material.map=e.target.texture,i.render(n),i.material.opacity=r}(!this.dynamicLowRes&&this.rasterizeScene||this.dynamicLowRes&&this.isCompiling)&&this.rasterizeSceneCallback(this.scene,this.camera)}this.enablePathTracing&&i.material.opacity>0&&(i.material.opacity<1&&(i.material.blending=this.dynamicLowRes?2:1),i.material.map=t.target.texture,this.renderToCanvasCallback(t.target,n,i),i.material.blending=0)}}reset(){this._queueReset=!0,this._pathTracer.samples=0}dispose(){this._quad.dispose(),this._quad.material.dispose(),this._pathTracer.dispose()}_updateScale(){if(this.synchronizeRenderSize){this._renderer.getDrawingBufferSize(Zs);let e=Math.floor(this.renderScale*Zs.x),t=Math.floor(this.renderScale*Zs.y);if(this._pathTracer.getSize(Zs),Zs.x!==e||Zs.y!==t){let n=this.lowResScale;this._pathTracer.setSize(e,t),this._lowResPathTracer.setSize(Math.floor(e*n),Math.floor(t*n))}}}getRenderTime(){return this._clock.getElapsedTime()*1e3}},$s=class extends ft{constructor(){super(),this.isEquirectCamera=!0}},ec=class extends We{constructor(...e){super(...e),this.isCircular=!1}copy(e,t){return super.copy(e,t),this.isCircular=e.isCircular,this}},tc=class extends no{constructor(e){super({blending:0,transparent:!1,depthWrite:!1,depthTest:!1,defines:{USE_SLIDER:0},uniforms:{sigma:{value:5},threshold:{value:.03},kSigma:{value:1},map:{value:null},opacity:{value:1}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}

			`,fragmentShader:`

				//~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
				//  Copyright (c) 2018-2019 Michele Morrone
				//  All rights reserved.
				//
				//  https://michelemorrone.eu - https://BrutPitt.com
				//
				//  me@michelemorrone.eu - brutpitt@gmail.com
				//  twitter: @BrutPitt - github: BrutPitt
				//
				//  https://github.com/BrutPitt/glslSmartDeNoise/
				//
				//  This software is distributed under the terms of the BSD 2-Clause license
				//~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

				uniform sampler2D map;

				uniform float sigma;
				uniform float threshold;
				uniform float kSigma;
				uniform float opacity;

				varying vec2 vUv;

				#define INV_SQRT_OF_2PI 0.39894228040143267793994605993439
				#define INV_PI 0.31830988618379067153776752674503

				// Parameters:
				//	 sampler2D tex	 - sampler image / texture
				//	 vec2 uv		   - actual fragment coord
				//	 float sigma  >  0 - sigma Standard Deviation
				//	 float kSigma >= 0 - sigma coefficient
				//		 kSigma * sigma  -->  radius of the circular kernel
				//	 float threshold   - edge sharpening threshold
				vec4 smartDeNoise( sampler2D tex, vec2 uv, float sigma, float kSigma, float threshold ) {

					float radius = round( kSigma * sigma );
					float radQ = radius * radius;

					float invSigmaQx2 = 0.5 / ( sigma * sigma );
					float invSigmaQx2PI = INV_PI * invSigmaQx2;

					float invThresholdSqx2 = 0.5 / ( threshold * threshold );
					float invThresholdSqrt2PI = INV_SQRT_OF_2PI / threshold;

					vec4 centrPx = texture2D( tex, uv );
					centrPx.rgb *= centrPx.a;

					float zBuff = 0.0;
					vec4 aBuff = vec4( 0.0 );
					vec2 size = vec2( textureSize( tex, 0 ) );

					vec2 d;
					for ( d.x = - radius; d.x <= radius; d.x ++ ) {

						float pt = sqrt( radQ - d.x * d.x );

						for ( d.y = - pt; d.y <= pt; d.y ++ ) {

							float blurFactor = exp( - dot( d, d ) * invSigmaQx2 ) * invSigmaQx2PI;

							vec4 walkPx = texture2D( tex, uv + d / size );
							walkPx.rgb *= walkPx.a;

							vec4 dC = walkPx - centrPx;
							float deltaFactor = exp( - dot( dC.rgba, dC.rgba ) * invThresholdSqx2 ) * invThresholdSqrt2PI * blurFactor;

							zBuff += deltaFactor;
							aBuff += deltaFactor * walkPx;

						}

					}

					return aBuff / zBuff;

				}

				void main() {

					gl_FragColor = smartDeNoise( map, vec2( vUv.x, vUv.y ), sigma, kSigma, threshold );
					#include <tonemapping_fragment>
					#include <colorspace_fragment>
					#include <premultiplied_alpha_fragment>

					gl_FragColor.a *= opacity;

				}

			`}),this.setValues(e)}},nc=.001,rc=1e-4,ic={spot:{...y.spot,power:450},pendente:{...y.pendant,power:800},plafon:{kind:`ambient`,power:1600,temperature:3e3},arandela:{kind:`pendant`,power:400,temperature:2700},"fita-led":{kind:`linear`,power:400,temperature:3e3},abajur:{kind:`pendant`,power:300,temperature:2700},"luminaria-piso":{kind:`pendant`,power:600,temperature:2700},"pendente-mesa":{...y.pendant,power:900,temperature:2700}},ac=new Set([`abajur`,`luminaria-piso`]),oc={"ceiling-light":{kind:`ambient`,power:1600,temperature:3e3},spot:{...y.spot,power:450},pendant:{...y.pendant,power:800},"wall-light":{kind:`pendant`,power:400,temperature:2700},"led-strip":{kind:`linear`,power:400,temperature:3e3}};function sc(e){let t=e.block;return t?t.light?t.light:t.appliance&&Be.has(t.appliance)?ic[t.appliance]??null:null:null}function cc(e){return e.service===`light`?e.light??oc[u(e)]??null:null}function lc(e){let t=Math.min(Math.max(e,1e3),4e4)/100,n=t<=66?255:329.698727446*(t-60)**-.1332047592,r=t<=66?99.4708025861*Math.log(t)-161.1195681661:288.1221695283*(t-60)**-.0755148492,i=t>=66?255:t<=19?0:138.5177312231*Math.log(t-10)-305.0447927307,a=e=>Math.min(Math.max(e,0),255)/255;return new Nt().setRGB(a(n),a(r),a(i),Ze)}function uc(e,t,n){let r=Math.max(t*n*(e.kind===`linear`?1:Math.PI/4),1e-5),i=e.power*rc/r,a=lc(e.temperature);if(e.kind===`linear`)return new We(a,i,t,n);let o=new ec(a,i,t,n);return o.isCircular=!0,o}function dc(e,t){let r=new mt;for(let n of d(e,`cabinet`)){var a;if(t.has(n.id))continue;let o=sc(n);if(!o||o.off)continue;let{pose:s,base:c}=i(e,n),l=new mt;Ne(l,s,n.depth,c);let u=Oe(n,o),d=uc(o,Math.max(u.size.x,20)*nc,Math.max(u.size.y,20)*nc);d.position.copy(u.at),ac.has(((a=n.block)==null?void 0:a.appliance)??``)&&(d.position.z=n.height*.8),l.add(d),r.add(l)}for(let i of d(e,`point`)){if(t.has(i.id))continue;let a=cc(i),o=a&&!a.off?n(e,i):null;if(!a||!o)continue;let[s,c]={spot:[70,70],pendant:[120,120],linear:[1e3,12],ambient:[300,300]}[a.kind],l=uc(a,s*nc,c*nc);l.position.set(o.at.x+o.facing.x*40,o.at.y+o.facing.y*40,o.at.z+o.facing.z*40),r.add(l)}return r}var fc=class{constructor(e){this.name=`WorkerBase`,this.running=!1,this.worker=e,this.worker.onerror=e=>{throw e.message?Error(`${this.name}: Could not create Web Worker with error "${e.message}"`):Error(`${this.name}: Could not create Web Worker.`)}}runTask(){}generate(...e){if(this.running)throw Error(`GenerateMeshBVHWorker: Already running job.`);if(this.worker===null)throw Error(`GenerateMeshBVHWorker: Worker has been disposed.`);this.running=!0;let t=this.runTask(this.worker,...e);return t.finally(()=>{this.running=!1}),t}dispose(){this.worker.terminate(),this.worker=null}},pc=class extends fc{constructor(){let e=new Worker(new URL(new URL(`../workers/generateMeshBVH.worker-NUE2Pzjb.js`,import.meta.url).href,``+import.meta.url),{type:`module`});super(e),this.name=`GenerateMeshBVHWorker`}runTask(e,t,n={}){return new Promise((r,i)=>{if(t.getAttribute(`position`).isInterleavedBufferAttribute||t.index&&t.index.isInterleavedBufferAttribute)throw Error(`GenerateMeshBVHWorker: InterleavedBufferAttribute are not supported for the geometry attributes.`);e.onerror=e=>{i(Error(`GenerateMeshBVHWorker: ${e.message}`))},e.onmessage=a=>{let{data:o}=a;if(o.error)i(Error(o.error)),e.onmessage=null;else if(o.serialized){let{serialized:i,position:a}=o,s=oa.deserialize(i,t,{setIndex:!1}),c=Object.assign({setBoundingBox:!0},n);if(t.attributes.position.array=a,i.index){if(t.index)t.index.array=i.index;else{let e=new Gt(i.index,1,!1);t.setIndex(e)}}c.setBoundingBox&&(t.boundingBox=s.getBoundingBox(new vt)),n.onProgress&&n.onProgress(o.progress),r(s),e.onmessage=null}else n.onProgress&&n.onProgress(o.progress)};let a=t.index?t.index.array:null,o=t.attributes.position.array,s=[o];a&&s.push(a),e.postMessage({index:a,position:o,options:{...n,onProgress:null,includedProgressCallback:!!n.onProgress,groups:[...t.groups]}},s.map(e=>e.buffer).filter(e=>typeof SharedArrayBuffer>`u`||!(e instanceof SharedArrayBuffer)))})}},mc=`/oidn/rt_hdr_alb_nrm.tza`,hc;function gc(){return typeof navigator<`u`&&`gpu`in navigator}function _c(){return hc??=gc()?e(async()=>{let{initUNetFromURL:e}=await import(`./CtGdgIW6.js`);return{initUNetFromURL:e}},__vite__mapDeps([0,1]),import.meta.url).then(async({initUNetFromURL:e})=>e(await g(mc)??mc,void 0,{aux:!0,hdr:!0})).catch(e=>(console.warn(e),null)):Promise.resolve(null),hc}function vc(e,t){let{width:n,height:r}=t,i=()=>{};return{result:new Promise((a,o)=>{i=e.tileExecute({color:{data:t.color,width:n,height:r},albedo:new ImageData(t.albedo,n,r),normal:new ImageData(t.normal,n,r),done:e=>a(e.data),error:o})}),abort:i}}var yc=.001,bc=5,xc=8,Sc=Rt.degToRad(52),Cc=.2,wc=13,Tc={horizon:.26,overhead:.18,ground:.13},Ec=[{side:3840,passes:600},{side:2560,passes:600},{side:1920,passes:600},{side:1600,passes:600},{side:1280,passes:400},{side:1024,passes:300},{side:800,passes:200},{side:640,passes:150},{side:512,passes:100}],Dc=120,Oc=[{side:3840,passes:128},{side:2560,passes:128},{side:1920,passes:128},{side:1600,passes:128},{side:1280,passes:128},{side:1024,passes:96},{side:800,passes:64},{side:640,passes:48},{side:512,passes:32}],kc=[8,32],Ac={side:640,passes:3},jc=60,Mc=10,Nc={sigma:2,kSigma:1.5,threshold:.06},Pc={early:1.4,most:.3,young:64,youngSigma:3},Fc=16184559,Ic=.86,Lc={spacing:1400,clear:700,size:250,glow:.03,color:16774632},Rc={glow:.58,under:60,inset:60,color:16775924},zc={width:30,front:60,glow:4.5,color:16772827},Bc={glow:1.5,color:15003135,clear:20},Vc={back:700,up:350,width:1.6,height:1,glow:.55,color:16775665,margin:200,ahead:2500},Hc=24,Uc={height:Rt.degToRad(38),turn:Rt.degToRad(28),spread:.03,glow:900},Wc=.42,Gc=.12,Kc=[1,4,16,48],qc=32,Jc={room:2,open:1.5,share:.95,white:1,darkest:.1,brightest:.5,least:.02,most:40},Yc=.75,Xc=.15,Zc=.12,Qc={share:.4,most:1.5,side:64,blur:4},$c=[`uniform sampler2D raw;`,`uniform vec2 cell;`,`uniform vec3 backdrop;`,`uniform float middleLog;`,`varying vec2 vUv;`,`void main() {`,`	float sum = 0.0;`,`	for (int i = 0; i < 4; i++) {`,`		for (int j = 0; j < 4; j++) {`,`			vec3 light = texture2D(raw, vUv + (vec2(float(i), float(j)) - 1.5) * cell * 0.25).rgb;`,`			bool empty = all(lessThan(abs(light - backdrop), vec3(0.0005)));`,`			sum += empty ? middleLog : log2(max(dot(max(light, 0.0), vec3(0.2126, 0.7152, 0.0722)), 1e-4));`,`		}`,`	}`,`	gl_FragColor = vec4(sum / 16.0, 0.0, 0.0, 1.0);`,`}`].join(`
`),el=[`uniform sampler2D map;`,`uniform vec2 way;`,`varying vec2 vUv;`,`void main() {`,`	float sum = 0.0;`,`	float weight = 0.0;`,`	for (int i = -8; i <= 8; i++) {`,`		float w = exp(-float(i * i) / ${(2*Qc.blur*Qc.blur).toFixed(1)});`,`		sum += texture2D(map, vUv + way * float(i)).r * w;`,`		weight += w;`,`	}`,`	gl_FragColor = vec4(sum / weight, 0.0, 0.0, 1.0);`,`}`].join(`
`),tl=`varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,nl=[`uniform sampler2D map;`,`uniform float exposure;`,`uniform sampler2D local;`,`uniform float middleLog;`,`uniform float balance;`,`uniform float most;`,`uniform sampler2D raw;`,`uniform vec3 backdrop;`,`uniform vec3 backdropShown;`,`uniform sampler2D smoothedMap;`,`uniform float patched;`,`varying vec2 vUv;`,`vec3 develop(vec3 color) {`,`	const float knee = ${Yc.toFixed(3)};`,`	const float pale = ${Xc.toFixed(3)};`,`	const float toe = ${(Zc*Zc).toFixed(5)};`,`	float least = max(min(color.r, min(color.g, color.b)), 0.0);`,`	color -= least * toe / (least * least + toe);`,`	float peak = max(color.r, max(color.g, color.b));`,`	if (peak < knee) return color;`,`	float d = 1.0 - knee;`,`	float top = 1.0 - d * d / (peak + d - knee);`,`	color *= top / peak;`,`	float g = 1.0 - 1.0 / (pale * (peak - top) + 1.0);`,`	return mix(color, vec3(top), g);`,`}`,`void main() {`,`	vec3 light = texture2D(map, vUv).rgb;`,`	vec3 seen = texture2D(raw, vUv).rgb;`,`	if (patched > 0.5 && max(light.r, max(light.g, light.b)) <= 1e-6 && seen.r + seen.g + seen.b > 3e-3) light = texture2D(smoothedMap, vUv).rgb;`,`	if (all(lessThan(abs(seen - backdrop), vec3(0.0005)))) {`,`		gl_FragColor = vec4(backdropShown, 1.0);`,`		#include <colorspace_fragment>`,`		return;`,`	}`,`	float lift = clamp(-balance * (texture2D(local, vUv).r - middleLog), -most, most);`,`	gl_FragColor = vec4(clamp(develop(max(light, 0.0) * exposure * exp2(lift)), 0.0, 1.0), 1.0);`,`	#include <colorspace_fragment>`,`}`].join(`
`);function rl(e,t){let n=d(e,`wall`);if(n.length===0)return null;let r=Math.max(...n.map(e=>e.height));return t.camera.position.y<r?r:null}var il=1600;function al(e,t){let n=t.camera.position,r=Pe(e);if(r.length===0)return n.clone();let i=d(e,`wall`),a=i.length>0?Math.max(...i.map(e=>e.height)):1/0,o={x:n.x,y:-n.z};if(n.y>0&&n.y<a&&r.some(e=>w(o,e)))return n.clone();let s=t.camera.getWorldDirection(new U),c=s.y<-.001?-n.y/s.y:0,l={x:n.x+s.x*c,y:-(n.z+s.z*c)},u=null,f=1/0;for(let e of r){let t=ol([e]),n=Math.hypot(t.x-l.x,t.y-l.y);n<f&&(f=n,u=t)}return u?new U(u.x,Math.min(il,a*.6),-u.y):n.clone()}function ol(e){let t=e.flat(),n=t.reduce((e,t)=>c(e,t),{x:0,y:0});return o(n,1/Math.max(t.length,1))}function sl(e,t,n){let r=h(e),i=c(e.start,o(r,t.offset+t.width/2));return s(p(n,i),a(r))>0}function cl(e,t){let n=[];for(let r of d(e,`opening`)){let i=C(e,r.wallId,`wall`);i&&r.type===`window`&&!t.hidden.has(r.id)&&n.push({opening:r,wall:i})}return n.sort((e,t)=>t.opening.width*t.opening.height-e.opening.width*e.opening.height)}function ll(e,t,n){let[r]=cl(e,t);if(!r)return null;let i=h(r.wall),o=sl(r.wall,r.opening,n)?f(i):a(i),s=t.camera.getWorldDirection(new U),c={x:s.x,y:-s.z},u=l(o)*(Math.PI/180),d=e=>-(Math.cos(u+e)*c.x+Math.sin(u+e)*c.y),p=u+(d(Uc.turn)>=d(-Uc.turn)?Uc.turn:-Uc.turn),m=Math.cos(Uc.height);return new U(Math.cos(p)*m,Math.sin(Uc.height),-Math.sin(p)*m)}function ul(e,t,n){let r=d(e,`wall`).filter(e=>!t.hidden.has(e.id));if(r.length<3||n.length===0)return!1;let i=(e,t,n)=>{let r=p(n.end,n.start),i=Math.hypot(r.x,r.y),a=t.x*r.y-t.y*r.x;if(i<1||Math.abs(a)<1e-9)return!1;let o=p(n.start,e),s=(o.x*r.y-o.y*r.x)/a,c=(o.x*t.y-o.y*t.x)/a,l=n.thickness/i;return s>0&&c>=-l&&c<=1+l};return n.every(e=>{let t=ol([e]);if(!w(t,e))return!1;for(let e=0;e<Hc;e++){let n=e/Hc*2*Math.PI+.01,a={x:Math.cos(n),y:Math.sin(n)};if(!r.some(e=>i(t,a,e)))return!1}return!0})}function dl(e,t,n){let r={x:e.position.x,y:-e.position.z,z:e.position.y},i=e.getWorldDirection(new U),a=new U(i.x,-i.z,i.y),s=t.find(e=>w(r,e));if(!s)return null;let l=Math.hypot(a.x,a.y),u=l>1e-6?{x:-a.x/l,y:-a.y/l}:{x:0,y:0},d=e=>[[0,0],[1,0],[-1,0],[0,1],[0,-1]].every(([t,n])=>w({x:e.x+t*Vc.margin,y:e.y+n*Vc.margin},s)),f=r;for(let e of[1,.75,.5,.25]){let t=c(r,o(u,Vc.back*e));if(d(t)){f=t;break}}let p=Math.max(Math.min(r.z+Vc.up,n-200),Math.min(900,n-200)),m=new ec(Vc.color,Vc.glow,Vc.width,Vc.height);m.position.set(f.x,f.y,p);let h=new U(r.x,r.y,r.z).addScaledVector(a.normalize(),Vc.ahead).sub(m.position).normalize();return m.quaternion.setFromUnitVectors(new U(0,0,-1),h),m}function fl(e,t,n,r){let a=new mt;for(let e of n){let t=e.map(e=>e.x),n=e.map(e=>e.y),[i,o]=[Math.min(...t),Math.min(...n)],[s,c]=[Math.max(...t)-i,Math.max(...n)-o],l={x:Math.max(s-2*Rc.inset,200),y:Math.max(c-2*Rc.inset,200)},u=new ec(Rc.color,Rc.glow*s*c/(l.x*l.y),l.x*yc,l.y*yc);u.position.set(i+s/2,o+c/2,r-Rc.under),u.rotation.x=Math.PI,a.add(u);let d={x:Math.max(s-2*Lc.clear,0),y:Math.max(c-2*Lc.clear,0)},f=Math.max(1,Math.round(d.x/Lc.spacing)+1),p=Math.max(1,Math.round(d.y/Lc.spacing)+1),m={x:f>1?d.x/(f-1):0,y:p>1?d.y/(p-1):0},h={x:i+(f>1?Lc.clear:s/2),y:o+(p>1?Lc.clear:c/2)},g=Lc.size*yc,_=Lc.glow*s*c*yc*yc/(f*p*(Math.PI/4)*g*g);for(let t=0;t<f;t++)for(let n=0;n<p;n++){let i={x:h.x+t*m.x,y:h.y+n*m.y};if(!w(i,e))continue;let o=new ec(Lc.color,_,g,g);o.isCircular=!0,o.position.set(i.x,i.y,r-3),a.add(o)}}for(let n of d(e,`cabinet`)){if(n.type!==`upper`||n.block||t.hidden.has(n.id))continue;let{pose:r,base:o}=i(e,n),s=new mt;Ne(s,r,n.depth,o);let c=new We(zc.color,zc.glow,Math.max(n.width-80,100)*yc,zc.width*yc);c.position.set(n.width/2,Math.min(zc.front,n.depth/2),-3),s.add(c),a.add(s)}{let r=ol(n);for(let{opening:n,wall:i}of cl(e,t)){let e=h(i),t=c(i.start,o(e,n.offset)),s=new mt;s.position.set(t.x,t.y,n.sill),s.rotation.z=Rt.degToRad(l(e));let u=new We(Bc.color,Bc.glow,n.width*yc,n.height*yc),d=sl(i,n,r);u.position.set(n.width/2,d?i.thickness+Bc.clear:-Bc.clear,n.height/2),u.rotation.x=d?-Math.PI/2:Math.PI/2,s.add(u),a.add(s)}}return a}function pl(e){let t=[];e.traverse(e=>{e instanceof Lt&&Array.isArray(e.material)&&t.push(e)});for(let e of t){let t=e.material,i=e.geometry,a=i.index?i.index.count:i.attributes.position.count,o=i.groups.length>0?i.groups:[{start:0,count:a,materialIndex:0}];for(let r of o){var n;let o=t[r.materialIndex??0];if(!o)continue;let s=Math.min(r.start+r.count,a);if(s<=r.start)continue;let c=new Uint32Array(s-r.start);for(let e=r.start;e<s;e++)c[e-r.start]=i.index?i.index.getX(e):e;let l=new xt;for(let[e,t]of Object.entries(i.attributes))l.setAttribute(e,t);l.setIndex(new Gt(c,1));let u=new Lt(l,o);u.userData.ownsGeometry=!0,u.position.copy(e.position),u.quaternion.copy(e.quaternion),u.scale.copy(e.scale),(n=e.parent)==null||n.add(u)}e.updateMatrix();for(let t of[...e.children]){var r;t.applyMatrix4(e.matrix),(r=e.parent)==null||r.add(t)}e.removeFromParent(),e.userData.ownsGeometry&&i.dispose()}}function ml(e,t,n,r){let i=new mt;i.rotation.x=-Math.PI/2,i.scale.setScalar(yc);for(let r of Object.values(e.entities)){if(t.hidden.has(r.id)||!Ie(r)||r.kind===`point`)continue;let a=Fe(e,r,n),o=t.openness.get(r.id);o&&we(a,o),i.add(a)}for(let t of Le(e,n))i.add(t);let a=Pe(e);if(r!==null){let e=new wt({color:Fc,...Re(1)});for(let t of a){let n=new Lt(new qt(new dt(t.map(e=>new Ft(e.x,e.y)))),e);n.position.z=r,n.userData.ownsGeometry=!0,i.add(n)}i.userData.plaster=e}let o=new wt({color:16777215,roughness:0,transmission:1,ior:1.5,thickness:1}),s=[],c=new Map,l=new Map;i.traverse(e=>{if(!(e instanceof Lt))e instanceof nt&&s.push(e);else{if(e.material===n.unseen)s.push(e);else if(e.material===n.glass)e.material=o;else if(typeof e.userData.glass==`string`){let t=e.userData.glass,n=c.get(t);n||(n=new wt({color:t,roughness:.02,transmission:.85,ior:1.5,thickness:1}),c.set(t,n)),e.material=n}else{let t=e=>{if(!(e instanceof Dt)||!e.userData.render)return e;let t=l.get(e);if(!t){let n=e.clone();if(Object.assign(n,e.userData.render),!n.map){let e=Math.max(n.color.r,n.color.g,n.color.b);e>Ic&&n.color.multiplyScalar(Ic/e)}t=n,l.set(e,t)}return t};e.material=Array.isArray(e.material)?e.material.map(t):t(e.material)}for(let t of[e.material].flat())t.side=2}});for(let e of s)e.removeFromParent(),Ee(e);return pl(i),n.metal.metalness=n.steel.metalness=1,n.metal.roughness=.28,n.steel.roughness=.32,i.userData.own=[o,...c.values(),...l.values(),...i.userData.plaster?[i.userData.plaster]:[]],i}function hl(e,t){let n=t;for(let t of[n._pathTracer,n._lowResPathTracer])t.compileMaterial=()=>{let n=e.getRenderTarget();e.setRenderTarget(t._primaryTarget);let r=e.compileAsync(t._fsQuad._mesh,new ft);return e.setRenderTarget(n),r}}var gl=2048,_l=2048;function vl(e,t){e.traverse(e=>{if(e instanceof Lt)for(let n of[e.material].flat()){if(!(n instanceof Dt))continue;let e=n.map;if(!e||e.wrapS!==1002)continue;let r=e.image;if(!(r!=null&&r.width)||!r.height)continue;let i=t.get(e.source.uuid);if(!i){let n=Math.min(1,gl/Math.max(r.width,r.height)),[a,o]=[Math.round(r.width*n),Math.round(r.height*n)],s=document.createElement(`canvas`);s.width=2*a,s.height=2*o;let c=s.getContext(`2d`);if(!c)continue;for(let[e,t]of[[1,1],[-1,1],[1,-1],[-1,-1]])c.setTransform(e,0,0,t,e<0?2*a:0,t<0?2*o:0),c.drawImage(r,0,o,a,o);i=new Ge(s),i.colorSpace=e.colorSpace,i.wrapS=i.wrapT=st,t.set(e.source.uuid,i)}let a=`${e.source.uuid}|${e.rotation}`,o=t.get(a);o||(o=i.clone(),o.repeat.copy(e.repeat).multiplyScalar(.5),o.offset.copy(e.offset).multiplyScalar(.5),o.center.copy(e.center),o.rotation=e.rotation,o.needsUpdate=!0,t.set(a,o)),n.map=o}})}function yl(e,t){let n=e.getWorldDirection(new U).setY(0);n.lengthSq()<1e-6&&n.copy(e.up).applyQuaternion(e.quaternion).setY(0),n.normalize();let r=new U(n.z,0,-n.x),i=n.clone().multiplyScalar(-.45).addScaledVector(r,.9).normalize().multiplyScalar(Math.cos(Sc)).setY(Math.sin(Sc)),a=new Ws(512,256),o=new U;return a.generationCallback=(e,n,r,a)=>{let s=n.x*2*Math.PI,c=(.5-n.y)*Math.PI;if(o.set(Math.cos(c)*Math.cos(s),Math.sin(c),Math.cos(c)*Math.sin(s)),t){let e=t.enclosed?Gc:Wc,n=t.sun?Uc.glow*Math.exp(-(1-o.dot(t.sun))/(Uc.spread*Uc.spread)):0;a.setRGB(e+n,e+n*.95,e+n*.86);return}let l=o.y>0?Tc.horizon+Tc.overhead*o.y:Tc.ground,u=wc*Math.exp(-(1-o.dot(i))/(Cc*Cc));a.setRGB(l*.93+u,l*.97+u*.96,l+u*.9)},a.update(),a}function bl(e){let t=Ec.map(e=>e.side).sort((e,t)=>e-t);return t.find(t=>t>=e)??t[t.length-1]}var xl=3e4;async function Sl(e,t,n,r=new je){let i=performance.now()+xl;for(;;){let a=ml(e,t,r,rl(e,t));Ee(a);for(let e of a.userData.own)e.dispose();let o=r.awaiting+ +!ze()+ +!ke();if(n(o),o===0||performance.now()>=i)return r;let[s,c,l]=[r.awaiting,Ae(),B()],u=()=>r.awaiting===s&&Ae()===c&&B()===l&&!(r.awaiting===0&&ze()&&ke())&&performance.now()<i;for(;u();)await Cl(r,i-performance.now())}}function Cl(e,t){return new Promise(n=>{let r=e.onArrival,i=[],a=()=>{for(let e of i)e();e.onArrival===o&&(e.onArrival=r),n()},o=()=>{r==null||r(),a()};e.onArrival=o,i.push(Te(a),Ce(a),De(a));let s=setTimeout(a,Math.max(0,t));i.push(()=>clearTimeout(s))})}var wl=32;function Tl(e,t,n,r){for(let i=0;i<r;i+=wl)for(let a=0;a<n;a+=wl){let[o,s]=[Math.min(a+wl,n),Math.min(i+wl,r)],c=0,l=0;for(let r=i;r<s;r++)for(let i=a;i<o;i++){let a=(r*n+i)*4,[o,s,u]=[e[a],e[a+1],e[a+2]];if(!(Number.isFinite(o)&&Number.isFinite(s)&&Number.isFinite(u)))return!0;c=Math.max(c,o,s,u),l+=t[a]+t[a+1]+t[a+2]}if(!(c>1e-6||l/((o-a)*(s-i))<.001))return!0}return!1}function El(e){for(let t=0;t<e.length;t+=4)Number.isFinite(e[t])&&Number.isFinite(e[t+1])&&Number.isFinite(e[t+2])||e.fill(0,t,t+4)}var Dl=new WeakMap,Ol=new WeakMap,kl=new WeakMap,Al=new WeakMap,jl=new WeakMap,Ml=new WeakMap,Nl=new WeakMap,Pl=new WeakMap,Fl=new WeakMap,Il=new WeakMap,Ll=new WeakMap,Rl=new WeakMap,zl=new WeakMap,Bl=new WeakMap,Vl=new WeakMap,Hl=new WeakMap,Ul=new WeakMap,Wl=new WeakMap,Gl=new WeakMap,Kl=new WeakMap,ql=new WeakMap,Jl=new WeakMap,Yl=new WeakMap,Xl=new WeakMap,Zl=new WeakMap,Ql=new WeakMap,$l=new WeakMap,eu=new WeakMap,tu=new WeakMap,nu=new WeakMap,ru=new WeakMap,iu=new WeakMap,au=new WeakMap,ou=new WeakMap,su=new WeakMap,cu=new WeakMap,lu=new WeakMap,uu=new WeakMap,du=new WeakMap,fu=new WeakMap,pu=new WeakMap,mu=new WeakMap,hu=new WeakMap,gu=new WeakMap,_u=new WeakMap,vu=new WeakMap,$=new WeakSet,yu=class{constructor(e,t,n,i=null,a=1,o={}){var s;oe(this,$),ae(this,`canvas`,void 0),k(this,Dl,void 0),k(this,Ol,void 0),k(this,kl,new tt),k(this,Al,void 0),k(this,jl,void 0),k(this,Ml,void 0),k(this,Nl,0),ae(this,`metered`,null),k(this,Pl,void 0),k(this,Fl,1),k(this,Il,void 0),k(this,Ll,new Lt(new St(2,2),new tc(Nc))),k(this,Rl,new It(1,1,{type:$e,depthBuffer:!1,magFilter:H,minFilter:H})),k(this,zl,0),k(this,Bl,!1),k(this,Vl,!1),k(this,Hl,[0,1].map(()=>new It(1,1,{type:$e,depthBuffer:!1,magFilter:Et,minFilter:Et}))),k(this,Ul,new Lt(new St(2,2),new it({uniforms:{raw:{value:null},cell:{value:new Ft},backdrop:{value:new Nt(Me.background)},middleLog:{value:0}},vertexShader:tl,fragmentShader:$c,depthTest:!1,depthWrite:!1,toneMapped:!1}))),k(this,Wl,new Lt(new St(2,2),new it({uniforms:{map:{value:null},way:{value:new Ft}},vertexShader:tl,fragmentShader:el,depthTest:!1,depthWrite:!1,toneMapped:!1}))),k(this,Gl,void 0),k(this,Kl,null),k(this,ql,null),k(this,Jl,{passes:0,at:0}),k(this,Yl,0),k(this,Xl,0),k(this,Zl,0),k(this,Ql,!1),k(this,$l,void 0),k(this,eu,new kt(-1,1,1,-1,0,1)),k(this,tu,gc()),k(this,nu,null),k(this,ru,null),k(this,iu,null),k(this,au,new Lt(new St(2,2),new it({uniforms:{map:{value:null},raw:{value:null},exposure:{value:1},local:{value:null},middleLog:{value:0},balance:{value:0},most:{value:Qc.most},smoothedMap:{value:null},patched:{value:0},backdrop:{value:new Nt(Me.background)},backdropShown:{value:new Nt(Me.background)}},vertexShader:`varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:nl,depthTest:!1,depthWrite:!1,toneMapped:!1}))),k(this,ou,0),k(this,su,null),k(this,cu,!1),k(this,lu,!1),k(this,uu,!1),k(this,du,!1),k(this,fu,new Map),k(this,pu,!1),k(this,mu,!1),k(this,hu,null),k(this,gu,void 0),k(this,_u,void 0),k(this,vu,void 0),T(Fl,this,2**(o.brightness??0)),T(gu,this,i),T(_u,this,a),T(vu,this,o.budget??Dc),T(Al,this,o.assets??new je);let c=new Ot({antialias:!1,preserveDrawingBuffer:!0});if(T(Dl,this,c),this.canvas=c.domElement,this.canvas.addEventListener(`webglcontextlost`,()=>T(Ql,this,!0)),!c.extensions.has(`EXT_color_buffer_float`))throw c.dispose(),Error(`This device cannot keep the light of a picture as it adds up`);c.setPixelRatio(1),c.toneMapping=7,T(Gl,this,n);for(let e of L(Hl,this))e.setSize(Qc.side,Math.max(4,Math.round(Qc.side/n)));I($,this,Cu).call(this,Ac.side);let l;if(o.panorama){let n=new $s;n.position.copy(al(e,t)).multiplyScalar(yc);let r=t.camera.getWorldDirection(new U);n.rotation.set(0,Math.atan2(-r.z,r.x),0),n.updateMatrixWorld(),l=n}else{let e=o.region,r=e?n*e.height/e.width:n,i=new Ht(t.camera.fov,r,.05,700);if(e){let t=1e3;i.setViewOffset(t*r,t,e.x*t*r,e.y*t,e.width*t*r,e.height*t)}i.position.copy(t.camera.position).multiplyScalar(yc),i.quaternion.copy(t.camera.quaternion),i.updateMatrixWorld(),l=i}T($l,this,l),o.panorama?I($,this,Ou).call(this):_c().then(e=>{T(nu,this,e),e||I($,this,Ou).call(this)});let u=rl(e,t),d=Pe(e),f=ul(e,t,d);if(T(jl,this,ml(e,t,L(Al,this),u)),vl(L(jl,this),L(fu,this)),L(Al,this).onArrival=()=>T(pu,this,!0),T(Ml,this,yl(l,u===null?null:{enclosed:f,sun:ll(e,t,ol(d))})),u!==null&&((s=r(e).lighting)==null?void 0:s.auto)!==!1){L(jl,this).add(fl(e,t,d,u));let n=dl(t.camera,d,u);n&&L(jl,this).add(n)}L(jl,this).add(dc(e,t.hidden)),L(kl,this).add(L(jl,this)),L(kl,this).environment=L(Ml,this);let p=new Nt(Me.background);L(kl,this).background=p,T(Il,this,.2126*p.r+.7152*p.g+.0722*p.b),T(Pl,this,u===null?Jc.open:Jc.room),o.measured&&(T(Pl,this,o.measured.exposure),T(zl,this,o.measured.middleLog),T(Bl,this,!0),T(Vl,this,!0)),c.toneMappingExposure=L(Pl,this)*L(Fl,this);let m=new Qs(c);hl(c,m),m.bounces=o.bounces??bc,m.transmissiveBounces=xc,m.filterGlossyFactor=.5,m.tiles.set(2,2),m.renderDelay=0,m.fadeDuration=0,m.minSamples=1,m.dynamicLowRes=!0,m.rasterizeScene=!1,m.textureSize.set(_l,_l),m.renderToCanvasCallback=e=>{let{width:t,height:n}=this.canvas;(L(Rl,this).width!==t||L(Rl,this).height!==n)&&L(Rl,this).setSize(t,n),L(Ll,this).material.map=e.texture,c.setRenderTarget(L(Rl,this)),c.render(L(Ll,this),L(eu,this)),I($,this,Au).call(this)},T(Ol,this,m),I($,this,bu).call(this,l)}get passes(){return Math.floor(L(Ol,this).samples)}get wanted(){var e;return((e=L(ql,this))==null?void 0:e.passes)??0}get done(){return L(lu,this)&&!L(du,this)}get stage(){return this.done?`done`:L(ql,this)?L(cu,this)?`cleaning`:`tracing`:`timing`}get size(){return{width:this.canvas.width,height:this.canvas.height}}get remaining(){return!L(ql,this)||L(Zl,this)===0?null:Math.max(L(ql,this).passes-this.passes,0)*L(Zl,this)/1e3}get lost(){return L(Ql,this)}get measured(){return L(Bl,this)?{exposure:L(Pl,this),middleLog:L(zl,this)}:null}get brightness(){return Math.log2(L(Fl,this))}set brightness(e){let t=2**e;t!==L(Fl,this)&&(T(Fl,this,t),this.passes>0&&!L(Ql,this)&&I($,this,Au).call(this))}step(){if(L(Ql,this)||!L(mu,this)||(L(pu,this)&&(T(pu,this,!1),vl(L(jl,this),L(fu,this)),L(Ol,this).updateMaterials(),L(ql,this)||T(Yl,this,0),L(Xl,this)!==null&&T(Xl,this,0),T(Jl,this,{passes:0,at:performance.now()}),T(Nl,this,0),I($,this,Eu).call(this)),L(lu,this)||!I($,this,Pu).call(this)))return;if(I($,this,Fu).call(this),xu.call(I($,this))){L(tu,this)?L(cu,this)||I($,this,Mu).call(this,!0):T(lu,this,!0);return}L(Ol,this).renderSample();let e=L(Dl,this).getContext();T(Kl,this,e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0)),e.flush()}toBlob(e=`image/png`){return new Promise(t=>this.canvas.toBlob(t,e,.92))}dispose(){var e,t,n;T(uu,this,!0),L(Kl,this)&&L(Dl,this).getContext().deleteSync(L(Kl,this)),T(Kl,this,null),(e=L(ru,this))==null||e.abort(),(t=L(hu,this))==null||t.dispose(),T(hu,this,null),(n=L(iu,this))==null||n.dispose(),L(au,this).geometry.dispose(),L(au,this).material.dispose(),L(Al,this).onArrival=null;for(let e of L(fu,this).values())e.dispose();L(Ol,this).dispose(),L(Ll,this).geometry.dispose(),L(Ll,this).material.dispose(),L(Rl,this).dispose();for(let e of L(Hl,this))e.dispose();for(let e of[L(Ul,this),L(Wl,this)])e.geometry.dispose(),e.material.dispose();Ee(L(jl,this));for(let e of L(jl,this).userData.own)e.dispose();L(Al,this).dispose(),L(Ml,this).dispose(),L(Dl,this).dispose(),L(Dl,this).forceContextLoss()}};function bu(e){let t=L(Ol,this),n=()=>{t.setScene(L(kl,this),e),T(mu,this,!0)};if(typeof Worker>`u`)return n();let r=()=>{var e;(e=L(hu,this))==null||e.dispose(),T(hu,this,null)};try{T(hu,this,new pc),t.setBVHWorker(L(hu,this)),t.setSceneAsync(L(kl,this),e).then(()=>{r(),L(uu,this)||T(mu,this,!0)}).catch(e=>{r(),console.warn(`A cena do render foi preparada na própria janela`,e),L(uu,this)||n()})}catch(e){r(),console.warn(`A cena do render foi preparada na própria janela`,e),n()}}function xu(){return L(ql,this)!==null&&this.passes>=L(ql,this).passes}function Su(){return L(tu,this)?Oc:Ec}function Cu(e){let t=L(Gl,this)>=1;L(Dl,this).setSize(Math.round(t?e:e*L(Gl,this)),Math.round(t?e/L(Gl,this):e),!1)}function wu(e,t){let n=Su.call(I($,this)),r=L(gu,this)===null?void 0:n.find(e=>e.side===L(gu,this));if(r)return I($,this,Du).call(this,r);let i=n.find(n=>e*(n.side/t)**2*n.passes*L(_u,this)<=L(vu,this)*1e3);return I($,this,Du).call(this,i??n[n.length-1])}function Tu(e,t,n){T(ql,this,e),T(Zl,this,t);let r=Rt.clamp(Math.ceil(Math.sqrt(t/jc)),1,Mc);L(Ol,this).tiles.set(r,r),I($,this,Cu).call(this,e.side),L(Ol,this).reset(),T(Jl,this,{passes:0,at:n}),I($,this,Eu).call(this)}function Eu(){var e,t,n;T(ou,this,(e=L(ou,this),e++,e)),(t=L(ru,this))==null||t.abort(),T(ru,this,null),(n=L(iu,this))==null||n.dispose(),T(iu,this,null),T(cu,this,!1),T(lu,this,!1)}function Du(e){return{side:e.side,passes:Math.max(8,Math.round(e.passes*L(_u,this)))}}function Ou(){var e;T(tu,this,!1),T(ru,this,null);let t=(e=L(ql,this))==null?void 0:e.side,n=t===void 0?void 0:Ec.find(e=>e.side===t);n&&T(ql,this,I($,this,Du).call(this,n))}function ku(){let e=L(Dl,this),[t,n]=L(Hl,this),r=L(Ul,this).material.uniforms;r.raw.value=L(Ol,this).target.texture,r.cell.value.set(1/t.width,1/t.height),r.middleLog.value=L(zl,this),e.setRenderTarget(t),e.render(L(Ul,this),L(eu,this));let i=L(Wl,this).material.uniforms;return i.map.value=t.texture,i.way.value.set(1/t.width,0),e.setRenderTarget(n),e.render(L(Wl,this),L(eu,this)),i.map.value=n.texture,i.way.value.set(0,1/t.height),e.setRenderTarget(t),e.render(L(Wl,this),L(eu,this)),e.setRenderTarget(null),t}function Au(){let e=L(Pl,this)*L(Fl,this),t=L(au,this).material.uniforms;t.map.value=L(iu,this)??L(Rl,this).texture,t.smoothedMap.value=L(Rl,this).texture,t.patched.value=+!!L(iu,this),t.raw.value=L(Ol,this).target.texture,t.exposure.value=e,t.balance.value=L(Bl,this)?Qc.share:0,t.local.value=L(Bl,this)?I($,this,ku).call(this).texture:null,t.middleLog.value=L(zl,this),L(Dl,this).toneMappingExposure=e,L(Dl,this).setRenderTarget(null),L(Dl,this).render(L(au,this),L(eu,this))}function ju(e,t){var n;if(((n=L(su,this))==null?void 0:n.begun)===L(ou,this))return L(su,this);let r=L(Dl,this),i=new It(e,t),a=()=>{let n=new Uint8Array(e*t*4);return r.setRenderTarget(i),r.setClearColor(0,1),r.clear(),r.render(L(kl,this),L($l,this)),r.readRenderTargetPixels(i,0,0,e,t,n),new Uint8ClampedArray(n.buffer)},o=L(kl,this).background;L(kl,this).background=null;let s={color:r.getClearColor(new Nt),alpha:r.getClearAlpha()},c=new Map,l=e=>{let t=c.get(e);if(!t){let n=e;t=new zt({color:n.color,map:n.map??null,side:2}),c.set(e,t)}return t},u=[];L(jl,this).traverse(e=>{if(!(e instanceof Lt))return;let t=e.material;u.push([e,t]),e.material=Array.isArray(t)?t.map(l):l(t)});let d=a();for(let[e,t]of u)e.material=t;for(let e of c.values())e.dispose();let f=new Pt({side:2});L(kl,this).overrideMaterial=f;let p=a();return L(kl,this).overrideMaterial=null,f.dispose(),L(kl,this).background=o,r.setClearColor(s.color,s.alpha),r.setRenderTarget(null),i.dispose(),T(su,this,{begun:L(ou,this),albedo:d,normal:p}),L(su,this)}function Mu(e,t=2){let n=L(nu,this);if(!n||L(ru,this))return;let r=L(Ol,this).target,{width:i,height:a}=r,o=new Float32Array(i*a*4);L(Dl,this).readRenderTargetPixels(r,0,0,i,a,o);let{albedo:s,normal:c}=I($,this,ju).call(this,i,a),l=L(ou,this),u=vc(n,{width:i,height:a,color:o,albedo:s,normal:c});T(ru,this,u),e&&T(cu,this,!0),u.result.then(n=>{var r;L(uu,this)||l!==L(ou,this)||(T(ru,this,null),t>0&&Tl(n,o,i,a)?(T(cu,this,!1),I($,this,Mu).call(this,e,t-1)):(El(n),(r=L(iu,this))==null||r.dispose(),T(iu,this,new ut(n,i,a,Ut,V)),L(iu,this).needsUpdate=!0,I($,this,Au).call(this),e&&T(lu,this,!0)))},e=>{L(uu,this)||l!==L(ou,this)||(console.warn(e),T(cu,this,!1),I($,this,Ou).call(this))})}function Nu(e){let t=performance.now();if(!L(ql,this)){if(e===1&&L(Yl,this)===0&&T(Yl,this,t),e<1+Ac.passes||L(Yl,this)===0)return;let n=(t-L(Yl,this))/Ac.passes,r=I($,this,wu).call(this,n,Ac.side);r&&I($,this,Tu).call(this,r,n*(r.side/Ac.side)**2,t);return}if(L(Xl,this)!==null&&(e===1&&L(Xl,this)===0&&T(Xl,this,t),e>=5&&L(Xl,this)!==0)){let n=(t-L(Xl,this))/(e-1),r=I($,this,wu).call(this,n,L(ql,this).side);if(T(Xl,this,null),r&&r.side!==L(ql,this).side){I($,this,Tu).call(this,r,n*(r.side/L(ql,this).side)**2,t);return}T(Zl,this,n)}let{passes:n,at:r}=L(Jl,this);e>n&&n>0&&T(Zl,this,L(Zl,this)+((t-r)/(e-n)-L(Zl,this))*.2),e!==n&&T(Jl,this,{passes:e,at:t})}function Pu(){let e=L(Kl,this);if(!e)return!0;let t=L(Dl,this).getContext();return t.clientWaitSync(e,0,0)!==t.TIMEOUT_EXPIRED&&(t.deleteSync(e),T(Kl,this,null),!0)}function Fu(){let e=this.passes;if(e===L(Nl,this))return;if(T(Nl,this,e),I($,this,Nu).call(this,e),this.passes!==e){T(Nl,this,0);return}let t=L(Ll,this).material;t.threshold=Rt.clamp(Pc.early/Math.sqrt(Math.max(e,1)),Nc.threshold,Pc.most),t.sigma=e<Pc.young?Pc.youngSigma:Nc.sigma,L(ql,this)&&Kc.includes(e)&&!L(Vl,this)&&I($,this,Iu).call(this),L(ql,this)&&kc.includes(e)&&e<L(ql,this).passes&&I($,this,Mu).call(this,!1)}function Iu(){L(du,this)||(T(du,this,!0),I($,this,Lu).call(this).catch(e=>console.warn(e)).finally(()=>T(du,this,!1)))}async function Lu(){let e=L(Ol,this).target,{width:t,height:n}=e,r=L(ou,this),i=await Promise.all(Array.from({length:qc},async(r,i)=>{let a=Math.floor((i+.5)*n/qc),o=new Float32Array(t*4);return await L(Dl,this).readRenderTargetPixelsAsync(e,0,a,t,1,o),{y:a,row:o}}));if(L(uu,this)||r!==L(ou,this)||L(Ol,this).target!==e||e.width!==t||e.height!==n)return;let a=[],o=0;for(let{y:e,row:r}of i)for(let i=0;i<r.length;i+=16){let[s,c,l]=[r[i]??0,r[i+1]??0,r[i+2]??0],u=.2126*s+.7152*c+.0722*l;if(!(Math.abs(u-L(Il,this))>.002)||!Number.isFinite(u))continue;let d=Math.log2(Math.max(u,1e-4)),f=Math.log2(Math.max(s,c,l,1e-4));a.push({stops:d,strongest:f,u:(i/4+.5)/t,v:(e+.5)/n}),o+=d}if(a.length<200)return;T(zl,this,o/a.length);let s=I($,this,Ru).call(this,a),c=(e,t)=>Rt.clamp(-Qc.share*(s(e,t)-L(zl,this)),-Qc.most,Qc.most),l=a.map(({stops:e,u:t,v:n})=>e+c(t,n)),u=a.map(({strongest:e,u:t,v:n})=>e+c(t,n)).sort((e,t)=>e-t),d=2**(l.reduce((e,t)=>e+t,0)/l.length),f=2**(u[Math.floor((u.length-1)*Jc.share)]??-40);if(!(d>0)||!(f>0))return;T(Bl,this,!0);let p=Rt.clamp(Jc.white/f,Jc.darkest/d,Jc.brightest/d);T(Pl,this,Rt.clamp(p,Jc.least,Jc.most)),I($,this,Au).call(this)}function Ru(e){let[t,n]=[L(Hl,this)[0].width,L(Hl,this)[0].height],r=new Float64Array(t*n),i=new Float64Array(t*n);for(let{stops:a,u:o,v:s}of e){let e=Math.min(n-1,Math.floor(s*n))*t+Math.min(t-1,Math.floor(o*t));r[e]=r[e]+a,i[e]=i[e]+1}let a=Array.from({length:17},(e,t)=>Math.exp(-((t-8)**2)/(2*Qc.blur*Qc.blur))),o=(e,r)=>{let i=new Float64Array(e.length);for(let o=0;o<n;o++)for(let s=0;s<t;s++){let c=0;for(let i=-8;i<=8;i++){let[l,u]=r?[Math.min(t-1,Math.max(0,s+i)),o]:[s,Math.min(n-1,Math.max(0,o+i))];c+=e[u*t+l]*a[i+8]}i[o*t+s]=c}return i},s=o(o(r,!0),!1),c=o(o(i,!0),!1);return(e,r)=>{let i=Math.min(n-1,Math.max(0,Math.floor(r*n)))*t+Math.min(t-1,Math.max(0,Math.floor(e*t)));return c[i]>1e-6?s[i]/c[i]:L(zl,this)}}var zu=E(`<div class="round svelte-qhkvja"><!></div>`),Bu=E(`<img class="whole svelte-qhkvja" alt=""/>`),Vu=E(`<!> <div class="part svelte-qhkvja"></div>`,1),Hu=E(`<em class="svelte-qhkvja"> </em>`),Uu=E(`<li><span class="mark svelte-qhkvja" aria-hidden="true"><!></span> <!></li>`),Wu=E(`<div class="steps svelte-qhkvja" role="status"><span class="spinner svelte-qhkvja" aria-hidden="true"></span> <ol class="svelte-qhkvja"></ol></div>`),Gu=E(`<p class="note svelte-qhkvja"> </p>`),Ku=E(`<img class="svelte-qhkvja"/>`),qu=E(`<img alt="" class="svelte-qhkvja"/> <!>`,1),Ju=E(`<button type="button" class="back svelte-qhkvja"><!> Voltar ao render</button>`),Yu=E(`<div class="viewing svelte-qhkvja"><!> <!></div>`),Xu=E(`<div class="chip svelte-qhkvja" role="status"><span class="pulse svelte-qhkvja" aria-hidden="true"></span> <span class="bar svelte-qhkvja"><span class="svelte-qhkvja"></span></span></div>`),Zu=E(`<span class="drawn svelte-qhkvja"></span>`),Qu=E(`<div class="drawer svelte-qhkvja" role="presentation"><!></div>`),$u=E(`<button type="button" class="back svelte-qhkvja"><!> Imagem inteira</button>`),ed=E(`<button type="button" class="svelte-qhkvja">Desfazer</button>`),td=E(`<div class="said svelte-qhkvja" role="status"> <!></div>`),nd=E(`<div class="seg svelte-qhkvja" role="group" aria-label="Região"><button type="button" title="Renderizar só uma parte da imagem: arraste sobre ela">Região</button></div>`),rd=E(`<button type="button"> </button>`),id=E(`<span class="status svelte-qhkvja"> </span>`),ad=E(`<footer class="svelte-qhkvja"><div class="seg svelte-qhkvja" role="group" aria-label="Tipo"><button type="button">Foto</button> <button type="button" title="Panorama 360° em volta de onde a câmera está: olha-se em volta arrastando">360°</button></div> <!> <div class="seg svelte-qhkvja" role="group" aria-label="Qualidade"></div> <div class="seg svelte-qhkvja" role="group" aria-label="Resolução"></div> <div class="seg svelte-qhkvja" role="group" aria-label="Formato"></div> <span class="grow svelte-qhkvja"></span> <!> <button class="btn primary svelte-qhkvja" type="button"> </button></footer>`),od=E(`<p class="empty svelte-qhkvja">Os renders salvos ficam aqui.</p>`),sd=E(`<li><button type="button" class="thumb svelte-qhkvja" title="Ver"><img class="svelte-qhkvja"/></button> <div class="about svelte-qhkvja"><span class="when svelte-qhkvja"> </span> <span class="actions svelte-qhkvja"><button type="button" aria-label="Baixar" class="svelte-qhkvja"><!></button> <button type="button" class="svelte-qhkvja"><!></button> <button type="button" title="Compartilhar no WhatsApp" aria-label="Compartilhar no WhatsApp" class="svelte-qhkvja"><!></button> <button type="button" class="drop svelte-qhkvja" title="Excluir" aria-label="Excluir"><!></button></span></div></li>`),cd=E(`<aside class="gallery svelte-qhkvja" aria-label="Renders salvos"><h3 class="svelte-qhkvja">Galeria</h3> <!> <ul class="svelte-qhkvja"></ul></aside>`),ld=E(`<div><div class="main svelte-qhkvja"><div class="stage svelte-qhkvja"><canvas width="96" height="54" aria-hidden="true"></canvas> <!> <!> <!> <!> <!> <!> <!> <!></div> <!></div> <!></div>`);function ud(e,t){de(t,!0);let n=ye(t,`bare`,3,!1),r=me(()=>{var e;return(e=t.job)!=null&&e.queue&&t.job.queue.length>0?t.job.queue:null}),i=P(0),a=me(()=>{var e;if(!t.job)return null;let n=(e=O(r))==null?void 0:e[O(i)];return n?{...t.job,camera:n.camera,hidden:n.hidden}:t.job}),o=P(null),s=P(null),c=P(!1),l=P(null),u=P(void 0),d=P(ge({width:0,height:0})),f=[{id:`gather`,label:`Carregando acabamentos e modelos`},{id:`build`,label:`Montando a cena`},{id:`timing`,label:Jt.touch?`Medindo este aparelho`:`Medindo este computador`},{id:`tracing`,label:`Aprimorando a imagem`}],p,m,h=0;function g(e){var t;let n=performance.now();!m||n-h<700||(h=n,(t=m.getContext(`2d`))==null||t.drawImage(e,0,0,m.width,m.height))}let _=null,v=P(`gather`),y=P(0),b=P(0),x=P(0),S=P(null),C=P(ge({width:0,height:0})),w=P(-1),T=null,E=P(!1),k=P(null);le(()=>t.job)||R(k,cn.items[0]??null,!0);let ae=P(null);be(()=>{let e=O(k);if(!e)return;let t=null,n=!1;return cn.picture(e).then(e=>{!n&&e&&(t=URL.createObjectURL(e),R(ae,t,!0))}),()=>{n=!0,R(ae,null),t&&URL.revokeObjectURL(t)}});let oe=P(null),ce,I=P(null),L=me(()=>t.job!==null&&O(v)!==`done`&&O(v)!==`failed`);be(()=>{var e;return(e=t.onbusy)==null?void 0:e.call(t,O(L))});let Ce=me(()=>O(S)===null||O(S)<1?``:O(S)<90?`${Math.ceil(O(S)/5)*5} s`:`${Math.round(O(S)/60)} min`),we=me(()=>{var e;return O(r)?`${((e=O(r)[O(i)])==null?void 0:e.name)??``} · ${O(i)+1} de ${O(r).length}`:``}),Te=me(()=>O(r)!==null&&O(i)===O(r).length-1&&O(v)===`done`&&O(b)>0&&O(w)===O(b)),Ee=me(()=>{switch(O(v)){case`gather`:return O(y)>0?`Carregando acabamentos e modelos · faltam ${O(y)}`:`Carregando acabamentos e modelos`;case`build`:return`Montando a cena para o render`;case`timing`:return Jt.touch?`Medindo a velocidade deste aparelho`:`Medindo a velocidade deste computador`;case`tracing`:return`Aprimorando a imagem · passo ${O(b)} de ${O(x)}${O(Ce)?` · ${O(Ce)}`:``}`;case`cleaning`:return`Removendo o ruído`;case`done`:var e,t;return O(Te)?`Fila pronta · ${((e=O(r))==null?void 0:e.length)??0} ${((t=O(r))==null?void 0:t.length)===1?`render salvo`:`renders salvos`} na galeria`:`Pronto · ${O(C).width} × ${O(C).height}${O(o)?` · região`:``}`;case`failed`:return Jt.touch?`Render indisponível neste aparelho`:`Render indisponível neste computador`}}),De=me(()=>O(we)&&!O(Te)?`${O(we)} · ${O(Ee)}`:O(Ee)),Oe=me(()=>f.findIndex(e=>e.id===O(v)));function ke(e){if(!document.hidden){let t=!1,n=()=>{t||(t=!0,cancelAnimationFrame(r),clearTimeout(i),e())},r=requestAnimationFrame(n),i=setTimeout(n,40);return()=>{t=!0,cancelAnimationFrame(r),clearTimeout(i)}}let t=new MessageChannel;return t.port1.onmessage=()=>{t.port1.close(),e()},t.port2.postMessage(0),()=>t.port1.close()}function Ae(e,t){clearTimeout(ce),R(oe,{text:e,undo:t},!0),ce=setTimeout(()=>R(oe,null),t?6e3:3500)}let je=me(()=>W.long),Me=me(()=>W.quality),Ne=me(()=>W.aspect),Pe=me(()=>W.panorama);be(()=>{if(!O(a))return;let e=O(je),t=Yt.find(e=>e.id===O(Me))??Yt[2],n=O(Ne),r=O(Pe),i=O(a),c=O(o),l=le(()=>O(s)),d=()=>{},f=null,m=!1;le(()=>{R(v,`gather`),R(y,0),R(b,0),R(x,0),R(S,null),R(w,-1)});let ee=()=>{f&&!m&&(f.step(),R(b,f.passes,!0),R(x,f.wanted,!0),R(S,f.remaining,!0),R(C,f.size,!0),R(v,f.lost?O(b)===0?`failed`:`done`:f.stage,!0),O(b)>0&&!c&&(f.done&&(h=0),g(f.canvas)),!f.lost&&!f.done&&(d=ke(ee)))},T=async()=>{let a=fn(i),o=r?2:n??a.camera.aspect;if(!r&&o>a.camera.aspect){let e=Math.atan(Math.tan(a.camera.fov*Math.PI/360)*(a.camera.aspect/o));a.camera.fov=e*360/Math.PI,a.camera.updateProjectionMatrix()}let s=c?o*c.width/c.height:o,h=e??(l==null?void 0:l.long)??null,g=c&&h!==null?bl(Math.max(c.width*(o>=1?h:h*o),c.height*(o>=1?h/o:h))):e,b=await Sl(i.doc,a,e=>R(y,e,!0));if(m)b.dispose();else if(R(v,`build`),await new Promise(e=>ke(()=>setTimeout(e,0))),m)b.dispose();else{try{let e=le(()=>W.brightness);f=new yu(i.doc,a,s,g,t.factor,{budget:t.budget,bounces:t.bounces,assets:b,brightness:e,...r&&{panorama:!0},...c&&{region:c},...c&&(l==null?void 0:l.measured)&&{measured:l.measured}})}catch(e){console.error(e),b.dispose(),R(v,`failed`);return}_=f,(c&&O(u)?O(u):p).append(f.canvas),R(v,`timing`),d=ke(ee)}};return d=ke(()=>d=ke(()=>void T())),()=>{m=!0,d(),_=null,f==null||f.canvas.remove(),f==null||f.dispose(),f=null}}),be(()=>{W.brightness!==0&&W.set({brightness:0})});let Fe=P(null),Ie=0;be(()=>{let e=W.panorama,t=O(b),n=O(v)===`done`;if(!e||t===0||!_){R(Fe,null);return}let r=Date.now();!n&&r-Ie<1500||(Ie=r,R(Fe,_.canvas.toDataURL(`image/jpeg`,.85),!0))}),ee(()=>clearTimeout(ce)),be(()=>{if(O(v)!==`done`||O(b)===0||O(E))return;let e=O(i),t=()=>{O(r)&&O(i)===e&&e+1<O(r).length&&R(i,e+1)};le(()=>{O(w)===O(b)?t():Ge().catch(e=>console.error(e)).then(t)})}),be(()=>{let e=p,t=new ResizeObserver(()=>R(d,{width:e.clientWidth,height:e.clientHeight},!0));return t.observe(e),()=>t.disconnect()});let B=me(()=>{var e;let t=((e=O(s))==null?void 0:e.aspect)??(O(C).height>0?O(C).width/O(C).height:0);if(!(t>0)||O(d).width===0||O(d).height===0)return null;let n=Math.min(O(d).height,O(d).width/t),r=n*t;return{left:(O(d).width-r)/2,top:(O(d).height-n)/2,width:r,height:n}});function Le(e){if(!O(s)){if(!_||O(C).width===0||O(C).height===0)return;R(s,{url:_.canvas.toDataURL(`image/jpeg`,.9),aspect:O(C).width/O(C).height,long:Math.max(O(C).width,O(C).height),measured:_.measured},!0)}R(o,e,!0)}function Re(){R(o,null),R(s,null),R(c,!1),R(l,null)}let ze=!1;be(()=>{O(Ne),O(Pe),ze?le(Re):ze=!0});function Be(e){let t=e.currentTarget.getBoundingClientRect(),n=e=>Math.min(1,Math.max(0,e));return{x:n((e.clientX-t.left)/t.width),y:n((e.clientY-t.top)/t.height)}}let He=null;function Ue(e){e.currentTarget.setPointerCapture(e.pointerId),He=Be(e),R(l,{...He,width:0,height:0},!0)}function We(e){if(!He)return;let t=Be(e);R(l,{x:Math.min(He.x,t.x),y:Math.min(He.y,t.y),width:Math.abs(t.x-He.x),height:Math.abs(t.y-He.y)},!0)}function V(){let e=O(l);He=null,R(l,null),R(c,!1),e&&e.width>.03&&e.height>.03&&Le(e)}async function Ge(){if(_&&t.job&&!O(E)){R(E,!0);try{var e,n;let a=W.format,o=O(b),s=await _.toBlob(a===`jpg`?`image/jpeg`:`image/png`);if(!s)return;let c=await cn.add(s,t.job.title,a,O(C).width,O(C).height,W.panorama,(e=O(r))==null||(e=e[O(i)])==null?void 0:e.name);R(w,o,!0),T=c.id,R(I,c.id,!0),(n=t.onsaved)==null||n.call(t,c),setTimeout(()=>{O(I)===c.id&&R(I,null)},1600),Ae(`Render salvo na galeria`)}finally{R(E,!1)}}}let Ke=e=>e===`png`?`jpg`:`png`;async function qe(e){await cn.share(e)===`copied`&&Ae(`Imagem copiada · cole na conversa do WhatsApp (Ctrl+V)`)}async function Je(e){var n;let r=await cn.picture(e);cn.remove(e),((n=O(k))==null?void 0:n.id)===e.id&&R(k,t.job?null:cn.items[0]??null,!0),T===e.id&&R(w,-1),r&&Ae(`Render excluído`,()=>void cn.restore(e,r))}let Ye=e=>new Date(e).toLocaleString(`pt-BR`,{day:`2-digit`,month:`2-digit`,hour:`2-digit`,minute:`2-digit`});var Xe=ld();let Ze;var Qe=M(Xe),$e=M(Qe),et=M($e);let tt;he(et,e=>m=e,()=>m);var nt=N(et,2),rt=e=>{var t=zu(),n=M(t);Qt(n,{get src(){return O(Fe)},spin:!0}),z(t),j(e,t)};A(nt,e=>{O(Fe)&&!O(k)&&e(rt)});var it=N(nt,2),at=e=>{var t=Vu(),n=_e(t),r=e=>{var t=Bu();let n;F(()=>{fe(t,`src`,O(s).url),n=pe(t,``,n,{left:`${O(B).left??``}px`,top:`${O(B).top??``}px`,width:`${O(B).width??``}px`,height:`${O(B).height??``}px`})}),j(e,t)};A(n,e=>{O(B)&&e(r)});var i=N(n,2);let a;he(i,e=>R(u,e),()=>O(u)),F(()=>a=pe(i,``,a,{left:`${O(B)?O(B).left+O(o).x*O(B).width:0}px`,top:`${O(B)?O(B).top+O(o).y*O(B).height:0}px`,width:`${O(B)?O(o).width*O(B).width:0}px`,height:`${O(B)?O(o).height*O(B).height:0}px`})),j(e,t)};A(it,e=>{O(o)&&O(s)&&e(at)});var ot=N(it,2),st=e=>{var t=Wu(),n=N(M(t),2);se(n,23,()=>f,e=>e.id,(e,t,n)=>{var r=Uu();let i;var a=M(r),o=M(a),s=e=>{Ve(e,{name:`check`,size:12})};A(o,e=>{O(n)<O(Oe)&&e(s)}),z(a);var c=N(a),l=N(c),u=e=>{var t=Hu(),n=ve(t);F(()=>re(n,`· faltam ${O(y)??``}`)),j(e,t)};A(l,e=>{O(t).id===`gather`&&O(n)===O(Oe)&&O(y)>0&&e(u)}),z(r),F(()=>{i=ue(r,1,`svelte-qhkvja`,null,i,{done:O(n)<O(Oe),now:O(n)===O(Oe)}),re(c,` ${O(t).label??``}`)}),j(e,r)}),z(n),z(t),j(e,t)},ct=e=>{var t=Gu(),n=ve(t);F(()=>re(n,`Render indisponível neste ${Jt.touch?`aparelho`:`computador`}.`)),j(e,t)},lt=e=>{var t=Gu(),n=ve(t,!0);F(()=>re(n,cn.items.length>0?`Escolha um render na galeria.`:`Nenhum render salvo ainda.`)),j(e,t)};A(ot,e=>{t.job&&O(v)!==`failed`&&O(b)===0?e(st):O(v)===`failed`?e(ct,1):!t.job&&!O(k)&&e(lt,2)});var ut=N(ot,2),dt=e=>{var n=Yu(),r=M(n),i=e=>{var t=Se(),n=_e(t);ne(n,()=>O(ae),e=>{Qt(e,{get src(){return O(ae)}})}),j(e,t)},a=e=>{var t=qu(),n=_e(t),r=N(n,2),i=e=>{var t=Ku();F(()=>{fe(t,`src`,O(ae)),fe(t,`alt`,`Render salvo de ${O(k).project??``}`)}),j(e,t)};A(r,e=>{O(ae)&&e(i)}),F(()=>fe(n,`src`,O(k).thumb)),j(e,t)};A(r,e=>{O(k).panorama&&O(ae)?e(i):e(a,-1)});var o=N(r,2),s=e=>{var t=Ju(),n=M(t);Ve(n,{name:`left`,size:14}),te(),z(t),D(`click`,t,()=>R(k,null)),j(e,t)};A(o,e=>{t.job&&e(s)}),z(n),j(e,n)};A(ut,e=>{O(k)&&e(dt)});var ft=N(ut,2),pt=e=>{var t=Xu(),n=N(M(t)),r=N(n),i=M(r);let a;z(r),z(t),F(e=>{re(n,` ${O(De)??``} `),a=pe(i,``,a,{width:e})},[()=>`${O(x)?Math.min(100,O(b)/O(x)*100):0}%`]),j(e,t)};A(ft,e=>{t.job&&O(b)>0&&!O(k)&&O(v)!==`done`&&e(pt)});var mt=N(ft,2),ht=e=>{var t=Qu();let n;var r=M(t),i=e=>{var t=Zu();let n;F(()=>n=pe(t,``,n,{left:`${O(l).x*100}%`,top:`${O(l).y*100}%`,width:`${O(l).width*100}%`,height:`${O(l).height*100}%`})),j(e,t)};A(r,e=>{O(l)&&e(i)}),z(t),F(()=>n=pe(t,``,n,{left:`${O(B).left??``}px`,top:`${O(B).top??``}px`,width:`${O(B).width??``}px`,height:`${O(B).height??``}px`})),D(`pointerdown`,t,Ue),D(`pointermove`,t,We),D(`pointerup`,t,V),ie(`pointercancel`,t,V),j(e,t)};A(mt,e=>{O(c)&&O(B)&&!O(k)&&e(ht)});var gt=N(mt,2),_t=e=>{var t=$u(),n=M(t);Ve(n,{name:`left`,size:14}),te(),z(t),D(`click`,t,Re),j(e,t)};A(gt,e=>{O(o)&&!O(k)&&e(_t)});var vt=N(gt,2),yt=e=>{var t=td(),n=M(t),r=N(n),i=e=>{var t=ed();D(`click`,t,()=>{var e,t;return(e=O(oe))==null||(t=e.undo)==null||t.call(e),R(oe,null)}),j(e,t)};A(r,e=>{O(oe).undo&&e(i)}),z(t),F(()=>re(n,`${O(oe).text??``} `)),j(e,t)};A(vt,e=>{O(oe)&&e(yt)}),z($e),he($e,e=>p=e,()=>p);var bt=N($e,2),xt=e=>{var t=ad(),n=M(t),i=M(n);let a;var s=N(i,2);let l;z(n);var u=N(n,2),d=e=>{var t=nd(),n=M(t);let r;z(t),F(()=>{n.disabled=!O(o)&&O(b)===0,r=ue(n,1,`svelte-qhkvja`,null,r,{on:O(c)||O(o)!==null})}),D(`click`,n,()=>R(c,!O(c))),j(e,t)};A(u,e=>{!W.panorama&&!O(r)&&e(d)});var f=N(u,2);se(f,21,()=>Yt,e=>e.id,(e,t)=>{var n=rd();let r;var i=ve(n,!0);F(()=>{r=ue(n,1,`svelte-qhkvja`,null,r,{on:W.quality===O(t).id}),re(i,O(t).label)}),D(`click`,n,()=>W.set({quality:O(t).id})),j(e,n)}),z(f);var p=N(f,2);se(p,21,()=>Xt,e=>e.id,(e,t)=>{var n=rd();let r;var i=ve(n,!0);F(()=>{fe(n,`title`,O(t).long===null?`A melhor imagem que este computador termina no tempo da qualidade`:`${O(t).long} pontos no lado maior`),r=ue(n,1,`svelte-qhkvja`,null,r,{on:W.size===O(t).id}),re(i,O(t).label)}),D(`click`,n,()=>W.set({size:O(t).id})),j(e,n)}),z(p);var m=N(p,2);se(m,21,()=>Zt,e=>e.id,(e,t)=>{var n=rd();let r;var i=ve(n,!0);F(()=>{r=ue(n,1,`svelte-qhkvja`,null,r,{on:W.format===O(t).id}),re(i,O(t).label)}),D(`click`,n,()=>W.set({format:O(t).id})),j(e,n)}),z(m);var h=N(m,4),g=e=>{var t=id(),n=ve(t,!0);F(()=>re(n,O(De))),j(e,t)};A(h,e=>{(O(b)===0||O(v)===`done`||O(v)===`failed`)&&e(g)});var _=N(h,2),y=ve(_,!0);z(t),F(()=>{a=ue(i,1,`svelte-qhkvja`,null,a,{on:!W.panorama}),l=ue(s,1,`svelte-qhkvja`,null,l,{on:W.panorama}),_.disabled=O(b)===0||O(E)||O(w)===O(b),re(y,O(E)?`Salvando…`:O(w)===O(b)&&O(b)>0?`Salvo`:`Salvar`)}),D(`click`,i,()=>W.set({panorama:!1})),D(`click`,s,()=>W.set({panorama:!0})),D(`click`,_,Ge),j(e,t)};A(bt,e=>{t.job&&!n()&&e(xt)}),z(Qe);var St=N(Qe,2),Ct=e=>{var n=cd(),r=N(M(n),2),i=e=>{var t=od();j(e,t)};A(r,e=>{cn.items.length===0&&e(i)});var a=N(r,2);se(a,21,()=>cn.items,e=>e.id,(e,n)=>{var r=sd();let i;var a=M(r),o=ve(a),s=N(a,2),c=M(s),l=ve(c),u=N(c,2),d=M(u),f=M(d);Ve(f,{name:`download`,size:15}),z(d);var p=N(d,2),m=M(p);Ve(m,{name:`export`,size:15}),z(p);var h=N(p,2),g=M(h);Ve(g,{name:`share`,size:15}),z(h);var _=N(h,2),v=M(_);Ve(v,{name:`trash`,size:15}),z(_),z(u),z(s),z(r),F((e,t,a,s,u)=>{var f;i=ue(r,1,`svelte-qhkvja`,null,i,{on:((f=O(k))==null?void 0:f.id)===O(n).id,fresh:O(I)===O(n).id}),fe(o,`src`,O(n).thumb),fe(o,`alt`,`Render de ${O(n).project??``}`),fe(c,`title`,O(n).view),re(l,`${O(n).view?`${O(n).view} · `:``}${e??``} · ${t??``}`),fe(d,`title`,`Baixar (${a??``})`),fe(p,`title`,`Exportar como ${s??``}`),fe(p,`aria-label`,`Exportar como ${u??``}`)},[()=>Ye(O(n).at),()=>O(n).format.toUpperCase(),()=>O(n).format.toUpperCase(),()=>Ke(O(n).format).toUpperCase(),()=>Ke(O(n).format).toUpperCase()]),D(`click`,a,()=>{var e;return R(k,t.job&&((e=O(k))==null?void 0:e.id)===O(n).id?null:O(n),!0)}),D(`click`,d,()=>cn.download(O(n))),D(`click`,p,()=>cn.download(O(n),Ke(O(n).format))),D(`click`,h,()=>qe(O(n))),D(`click`,_,()=>Je(O(n))),j(e,r)}),z(a),z(n),j(e,n)};A(St,e=>{n()||e(Ct)}),z(Xe),F(()=>{Ze=ue(Xe,1,`studio svelte-qhkvja`,null,Ze,{bare:n()}),tt=ue(et,1,`backdrop svelte-qhkvja`,null,tt,{shown:t.job!==null&&O(b)>0&&!O(k)})}),j(e,Xe),xe()}ce([`click`,`pointerdown`,`pointermove`,`pointerup`]);export{_n as a,gn as c,lc as i,pn as l,sc as n,dn as o,cc as r,un as s,ud as t,cn as u};