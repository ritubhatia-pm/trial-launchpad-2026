import{a as e,f as t,i as n,l as r,n as i,r as a,s as o,t as s,u as c}from"./jsx-runtime-CVKsFo_p.js";import{a as l,d as u,f as d,h as f,m as p,p as m}from"./StyledBaseIcon-C3jGMBjN.js";import{t as h}from"./ThemeProvider-BIdks3qc.js";import{t as g}from"./getLineHeight-BlAB3TMh.js";import{C as _,H as v,I as y,R as b,S as x,V as S,Z as C,at as w,b as T,c as E,ct as D,d as O,et as k,f as A,g as j,h as M,it as N,l as ee,lt as P,nt as te,o as ne,ot as re,r as ie,rt as ae,s as oe,st as se,t as ce,u as le,v as ue,x as de,y as fe,z as pe}from"./LaunchpadMainContent-C5fZFDgU.js";import{a as me,i as he,n as ge,r as F}from"./index.esm-DnxeEmPZ.js";import{t as _e}from"./check-double-stroke-XUYoqgrk.js";import{t as ve}from"./trial-welcome-hero-DCUOBP_g.js";import{o as ye}from"./prototypeCatalog-Bl8-L7d8.js";import{a as be,i as xe,n as Se,o as Ce,r as we,s as Te,t as Ee}from"./v2-launchpad-illustration-D7giCdGy.js";import{t as De}from"./v5-idle-visual-D0IxTKWz.js";import{t as Oe}from"./v5-copilot-visual-BUOu_D33.js";import{n as ke,t as Ae}from"./v6-ai-glow-open-BvWGDslq.js";import{t as je}from"./check-sm-stroke-5l6eM1Kp.js";var Me={top:`bottom`,"top-start":`bottom-left`,"top-end":`bottom-right`,right:`left`,"right-start":`left-top`,"right-end":`left-bottom`,bottom:`top`,"bottom-start":`top-left`,"bottom-end":`top-right`,left:`right`,"left-start":`right-top`,"left-end":`right-bottom`},Ne={"bottom-left":`bottom-right`,"bottom-right":`bottom-left`,"top-left":`top-right`,"top-right":`top-left`},Pe=(e,t)=>{let n=Me[t];return e.rtl&&(n=Ne[n]||n),n},Fe={end:`right`,"end-top":`right-start`,"end-bottom":`right-end`,start:`left`,"start-top":`left-start`,"start-bottom":`left-end`},Ie={left:`right`,"left-start":`right-start`,"left-end":`right-end`,right:`left`,"right-start":`left-start`,"right-end":`left-end`},Le=(e,t)=>{let n=Fe[e]||e;return t.rtl&&(n=Ie[n]||n),n},Re={top:[`top-start`,`top`,`top-end`],right:[`right-start`,`right`,`right-end`],bottom:[`bottom-start`,`bottom`,`bottom-end`],left:[`left-start`,`left`,`left-end`]},ze={top:`bottom`,right:`left`,bottom:`top`,left:`right`},Be=(e,t,n)=>{if(Array.isArray(n)&&n.length>0)return n.map(e=>Le(e,t));let r=e.split(`-`)[0],i=[...Re[r]],a=Re[ze[r]];return i.splice(i.indexOf(e),1),[...i,...a]},Ve=(e,t,n)=>{let r=Le(t,e);return[r,Be(r,e,n)]},He=(e,t)=>{let r=e.split(`-`)[0],a=i([`0%,66%{`,`:2px;border:transparent;}`],r);return n([`&`,`::before,&`,`::after{animation:0.3s ease-in-out `,`;}`],t,t,a)},Ue=(e,t,r,i)=>{let a=t/-2,o=Math.round((a+r+.3)*100)/100,s=`${a}px`,c=`${o}px`,l=`${t+i}px`,u=i===0?`50%`:`calc(50% + ${i}px)`,d,f;return e.startsWith(`top`)?(f=`rotate(-135deg)`,d=n([`top:`,`;right:`,`;left:`,`;margin-left:`,`;`],c,e===`top-right`&&l,e===`top`?u:e===`top-left`&&l,e===`top`&&s)):e.startsWith(`right`)?(f=`rotate(-45deg)`,d=n([`top:`,`;right:`,`;bottom:`,`;margin-top:`,`;`],e===`right`?u:e===`right-top`&&l,c,e===`right-bottom`&&l,e===`right`&&s)):e.startsWith(`bottom`)?(f=`rotate(45deg)`,d=n([`right:`,`;bottom:`,`;left:`,`;margin-left:`,`;`],e===`bottom-right`&&l,c,e===`bottom`?u:e===`bottom-left`&&l,e===`bottom`&&s)):e.startsWith(`left`)&&(f=`rotate(135deg)`,d=n([`top:`,`;bottom:`,`;left:`,`;margin-top:`,`;`],e===`left`?u:e===`left-top`&&l,l,c,e===`left`&&s)),n([`&::before,&::after{transform:`,`;`,`;}`],f,d)};function We(e,t={}){let r=u(t.inset||`0`),i=u(t.size||`6`),a=u(t.shift||`0`),o=i*2/Math.sqrt(2)+2,s=Math.round(o*100)/100,c=`${s}px`;return n([`position:relative;&::before,&::after{position:absolute;border-width:inherit;border-style:inherit;background-color:inherit;width:`,`;height:`,`;content:'';box-sizing:inherit;}&::before{border-color:inherit;clip-path:polygon(100% `,`px,`,`px 100%,100% 100%);}&::after{border-color:transparent;background-clip:content-box;clip-path:polygon(100% `,`px,`,`px 100%,100% 100%);}`,`;`,`;`],c,c,2,2,0,0,Ue(e,s,r,a),t.animationModifier&&He(e,t.animationModifier))}var Ge=[`top`,`top-start`,`top-end`,`bottom`,`bottom-start`,`bottom-end`,`end`,`end-top`,`end-bottom`,`start`,`start-top`,`start-bottom`],I=t(c(),1),Ke=t(r(),1),L=t(f()),qe=[`top`,`right`,`bottom`,`left`],Je=[`start`,`end`],Ye=qe.reduce((e,t)=>e.concat(t,t+`-`+Je[0],t+`-`+Je[1]),[]),Xe=Math.min,Ze=Math.max,Qe=Math.round,$e=Math.floor,R=e=>({x:e,y:e}),et={left:`right`,right:`left`,bottom:`top`,top:`bottom`};function tt(e,t){return typeof e==`function`?e(t):e}function nt(e){return e.split(`-`)[0]}function rt(e){return e.split(`-`)[1]}function it(e){return e===`x`?`y`:`x`}function at(e){return e===`y`?`height`:`width`}function ot(e){let t=e[0];return t===`t`||t===`b`?`y`:`x`}function st(e){return it(ot(e))}function ct(e,t,n){n===void 0&&(n=!1);let r=rt(e),i=st(e),a=at(i),o=i===`x`?r===(n?`end`:`start`)?`right`:`left`:r===`start`?`bottom`:`top`;return t.reference[a]>t.floating[a]&&(o=_t(o)),[o,_t(o)]}function lt(e){let t=_t(e);return[ut(e),t,ut(t)]}function ut(e){return e.includes(`start`)?e.replace(`start`,`end`):e.replace(`end`,`start`)}var dt=[`left`,`right`],ft=[`right`,`left`],pt=[`top`,`bottom`],mt=[`bottom`,`top`];function ht(e,t,n){switch(e){case`top`:case`bottom`:return n?t?ft:dt:t?dt:ft;case`left`:case`right`:return t?pt:mt;default:return[]}}function gt(e,t,n,r){let i=rt(e),a=ht(nt(e),n===`start`,r);return i&&(a=a.map(e=>e+`-`+i),t&&(a=a.concat(a.map(ut)))),a}function _t(e){let t=nt(e);return et[t]+e.slice(t.length)}function vt(e){return{top:e.top??0,right:e.right??0,bottom:e.bottom??0,left:e.left??0}}function yt(e){return typeof e==`number`?{top:e,right:e,bottom:e,left:e}:vt(e)}function bt(e){let{x:t,y:n,width:r,height:i}=e;return{width:r,height:i,top:n,left:t,right:t+r,bottom:n+i,x:t,y:n}}function xt(e,t,n){let{reference:r,floating:i}=e,a=ot(t),o=st(t),s=at(o),c=nt(t),l=a===`y`,u=r.x+r.width/2-i.width/2,d=r.y+r.height/2-i.height/2,f=r[s]/2-i[s]/2,p;switch(c){case`top`:p={x:u,y:r.y-i.height};break;case`bottom`:p={x:u,y:r.y+r.height};break;case`right`:p={x:r.x+r.width,y:d};break;case`left`:p={x:r.x-i.width,y:d};break;default:p={x:r.x,y:r.y}}let m=rt(t);return m&&(p[o]+=f*(m===`end`?1:-1)*(n&&l?-1:1)),p}async function St(e,t){t===void 0&&(t={});let{x:n,y:r,platform:i,rects:a,elements:o,strategy:s}=e,{boundary:c=`clippingAncestors`,rootBoundary:l=`viewport`,elementContext:u=`floating`,altBoundary:d=!1,padding:f=0}=tt(t,e),p=yt(f),m=o[d?u===`floating`?`reference`:`floating`:u],h=bt(await i.getClippingRect({element:await(i.isElement==null?void 0:i.isElement(m))??!0?m:m.contextElement||await(i.getDocumentElement==null?void 0:i.getDocumentElement(o.floating)),boundary:c,rootBoundary:l,strategy:s})),g=u===`floating`?{x:n,y:r,width:a.floating.width,height:a.floating.height}:a.reference,_=await(i.getOffsetParent==null?void 0:i.getOffsetParent(o.floating)),v=await(i.isElement==null?void 0:i.isElement(_))&&await(i.getScale==null?void 0:i.getScale(_))||{x:1,y:1},y=bt(i.convertOffsetParentRelativeRectToViewportRelativeRect?await i.convertOffsetParentRelativeRectToViewportRelativeRect({elements:o,rect:g,offsetParent:_,strategy:s}):g);return{top:(h.top-y.top+p.top)/v.y,bottom:(y.bottom-h.bottom+p.bottom)/v.y,left:(h.left-y.left+p.left)/v.x,right:(y.right-h.right+p.right)/v.x}}var Ct=50,wt=async(e,t,n)=>{let{placement:r=`bottom`,strategy:i=`absolute`,middleware:a=[],platform:o}=n,s=o.detectOverflow?o:{...o,detectOverflow:St},c=await(o.isRTL==null?void 0:o.isRTL(t)),l=await o.getElementRects({reference:e,floating:t,strategy:i}),{x:u,y:d}=xt(l,r,c),f=r,p=0,m={};for(let n=0;n<a.length;n++){let h=a[n];if(!h)continue;let{name:g,fn:_}=h,{x:v,y,data:b,reset:x}=await _({x:u,y:d,initialPlacement:r,placement:f,strategy:i,middlewareData:m,rects:l,platform:s,elements:{reference:e,floating:t}});u=v??u,d=y??d,m[g]={...m[g],...b},x&&p<Ct&&(p++,typeof x==`object`&&(x.placement&&(f=x.placement),x.rects&&(l=x.rects===!0?await o.getElementRects({reference:e,floating:t,strategy:i}):x.rects),{x:u,y:d}=xt(l,f,c)),n=-1)}return{x:u,y:d,placement:f,strategy:i,middlewareData:m}};function Tt(e,t,n){return(e?[...n.filter(t=>rt(t)===e),...n.filter(t=>rt(t)!==e)]:n.filter(e=>nt(e)===e)).filter(n=>!e||rt(n)===e||(t?ut(n)!==n:!1))}var Et=function(e){return e===void 0&&(e={}),{name:`autoPlacement`,options:e,async fn(t){let{rects:n,middlewareData:r,placement:i,platform:a,elements:o}=t,{crossAxis:s=!1,alignment:c,allowedPlacements:l=Ye,autoAlignment:u=!0,...d}=tt(e,t),f=c!==void 0||l===Ye?Tt(c||null,u,l):l,p=r.autoPlacement?.index||0,m=f[p];if(m==null)return{};if(i!==m)return{reset:{placement:f[0]}};let h=await a.detectOverflow(t,d),g=ct(m,n,await(a.isRTL==null?void 0:a.isRTL(o.floating))),_=[h[nt(m)],h[g[0]],h[g[1]]],v=[...r.autoPlacement?.overflows||[],{placement:m,overflows:_}],y=f[p+1];if(y)return{data:{index:p+1,overflows:v},reset:{placement:y}};let b=v.map(e=>{let t=rt(e.placement);return[e.placement,t&&s?e.overflows.slice(0,2).reduce((e,t)=>e+t,0):e.overflows[0],e.overflows]}).sort((e,t)=>e[1]-t[1]),x=b.filter(e=>e[2].slice(0,rt(e[0])?2:3).every(e=>e<=0))[0]?.[0]||b[0][0];return x===i?{}:{data:{index:p+1,overflows:v},reset:{placement:x}}}}},Dt=function(e){return e===void 0&&(e={}),{name:`flip`,options:e,async fn(t){var n;let{placement:r,middlewareData:i,rects:a,initialPlacement:o,platform:s,elements:c}=t,{mainAxis:l=!0,crossAxis:u=!0,fallbackPlacements:d,fallbackStrategy:f=`bestFit`,fallbackAxisSideDirection:p=`none`,flipAlignment:m=!0,...h}=tt(e,t);if((n=i.arrow)!=null&&n.alignmentOffset)return{};let g=nt(r),_=ot(o),v=nt(o)===o,y=await(s.isRTL==null?void 0:s.isRTL(c.floating)),b=d||(v||!m?[_t(o)]:lt(o)),x=p!==`none`;!d&&x&&b.push(...gt(o,m,p,y));let S=[o,...b],C=await s.detectOverflow(t,h),w=[],T=i.flip?.overflows||[];if(l&&w.push(C[g]),u){let e=ct(r,a,y);w.push(C[e[0]],C[e[1]])}if(T=[...T,{placement:r,overflows:w}],!w.every(e=>e<=0)){let e=(i.flip?.index||0)+1,t=S[e];if(t&&(u!==`alignment`||_===ot(t)||T.every(e=>ot(e.placement)!==_||e.overflows[0]>0)))return{data:{index:e,overflows:T},reset:{placement:t}};let n=T.filter(e=>e.overflows[0]<=0).sort((e,t)=>e.overflows[1]-t.overflows[1])[0]?.placement;if(!n)switch(f){case`bestFit`:{let e=T.filter(e=>{if(x){let t=ot(e.placement);return t===_||t===`y`}return!0}).map(e=>[e.placement,e.overflows.filter(e=>e>0).reduce((e,t)=>e+t,0)]).sort((e,t)=>e[1]-t[1])[0]?.[0];e&&(n=e);break}case`initialPlacement`:n=o}if(r!==n)return{reset:{placement:n}}}return{}}}};function Ot(){return typeof window<`u`}function kt(e){return At(e)?(e.nodeName||``).toLowerCase():`#document`}function z(e){var t;return(e==null||(t=e.ownerDocument)==null?void 0:t.defaultView)||window}function B(e){return((At(e)?e.ownerDocument:e.document)||window.document)?.documentElement}function At(e){return Ot()?e instanceof Node||e instanceof z(e).Node:!1}function V(e){return Ot()?e instanceof Element||e instanceof z(e).Element:!1}function jt(e){return Ot()?e instanceof HTMLElement||e instanceof z(e).HTMLElement:!1}function Mt(e){return!Ot()||typeof ShadowRoot>`u`?!1:e instanceof ShadowRoot||e instanceof z(e).ShadowRoot}function Nt(e){let{overflow:t,overflowX:n,overflowY:r,display:i}=H(e);return/auto|scroll|overlay|hidden|clip/.test(t+r+n)&&i!==`inline`&&i!==`contents`}function Pt(e){return/^(table|td|th)$/.test(kt(e))}function Ft(e){try{if(e.matches(`:popover-open`))return!0}catch{}try{return e.matches(`:modal`)}catch{return!1}}var It=/transform|translate|scale|rotate|perspective|filter/,Lt=/paint|layout|strict|content/,Rt=e=>!!e&&e!==`none`,zt;function Bt(e){let t=V(e)?H(e):e;return Rt(t.transform)||Rt(t.translate)||Rt(t.scale)||Rt(t.rotate)||Rt(t.perspective)||!Ht()&&(Rt(t.backdropFilter)||Rt(t.filter))||It.test(t.willChange||``)||Lt.test(t.contain||``)}function Vt(e){let t=Gt(e);for(;jt(t)&&!Ut(t);){if(Bt(t))return t;if(Ft(t))return null;t=Gt(t)}return null}function Ht(){return zt??=typeof CSS<`u`&&CSS.supports&&CSS.supports(`-webkit-backdrop-filter`,`none`),zt}function Ut(e){return/^(html|body|#document)$/.test(kt(e))}function H(e){return z(e).getComputedStyle(e)}function Wt(e){return V(e)?{scrollLeft:e.scrollLeft,scrollTop:e.scrollTop}:{scrollLeft:e.scrollX,scrollTop:e.scrollY}}function Gt(e){if(kt(e)===`html`)return e;let t=e.assignedSlot||e.parentNode||Mt(e)&&e.host||B(e);return Mt(t)?t.host:t}function Kt(e){let t=Gt(e);return Ut(t)?(e.ownerDocument||e).body:jt(t)&&Nt(t)?t:Kt(t)}function qt(e,t,n){t===void 0&&(t=[]),n===void 0&&(n=!0);let r=Kt(e),i=r===e.ownerDocument?.body,a=z(r);if(i){let e=Jt(a);return t.concat(a,a.visualViewport||[],Nt(r)?r:[],e&&n?qt(e):[])}return t.concat(r,qt(r,[],n))}function Jt(e){return e.parent&&Object.getPrototypeOf(e.parent)?e.frameElement:null}function Yt(e){let t=H(e),n=parseFloat(t.width)||0,r=parseFloat(t.height)||0,i=jt(e),a=i?e.offsetWidth:n,o=i?e.offsetHeight:r,s=Qe(n)!==a||Qe(r)!==o;return s&&(n=a,r=o),{width:n,height:r,$:s}}function Xt(e){return V(e)?e:e.contextElement}function Zt(e){let t=Xt(e);if(!jt(t))return R(1);let n=t.getBoundingClientRect(),{width:r,height:i,$:a}=Yt(t),o=(a?Qe(n.width):n.width)/r,s=(a?Qe(n.height):n.height)/i;return(!o||!Number.isFinite(o))&&(o=1),(!s||!Number.isFinite(s))&&(s=1),{x:o,y:s}}var Qt=R(0);function $t(e){let t=z(e);return!Ht()||!t.visualViewport?Qt:{x:t.visualViewport.offsetLeft,y:t.visualViewport.offsetTop}}function en(e,t,n){return t===void 0&&(t=!1),!!n&&t&&n===z(e)}function tn(e,t,n,r){t===void 0&&(t=!1),n===void 0&&(n=!1);let i=e.getBoundingClientRect(),a=Xt(e),o=R(1);t&&(r?V(r)&&(o=Zt(r)):o=Zt(e));let s=en(a,n,r)?$t(a):R(0),c=(i.left+s.x)/o.x,l=(i.top+s.y)/o.y,u=i.width/o.x,d=i.height/o.y;if(a&&r){let e=z(a),t=V(r)?z(r):r,n=e,i=Jt(n);for(;i&&t!==n;){let e=Zt(i),t=i.getBoundingClientRect(),r=H(i),a=t.left+(i.clientLeft+parseFloat(r.paddingLeft))*e.x,o=t.top+(i.clientTop+parseFloat(r.paddingTop))*e.y;c*=e.x,l*=e.y,u*=e.x,d*=e.y,c+=a,l+=o,n=z(i),i=Jt(n)}}return bt({width:u,height:d,x:c,y:l})}function nn(e,t){let n=Wt(e).scrollLeft;return t?t.left+n:tn(B(e)).left+n}function rn(e,t){let n=e.getBoundingClientRect();return{x:n.left+t.scrollLeft-nn(e,n),y:n.top+t.scrollTop}}function an(e){let{elements:t,rect:n,offsetParent:r,strategy:i}=e,a=i===`fixed`,o=B(r),s=t?Ft(t.floating):!1;if(r===o||s&&a)return n;let c={scrollLeft:0,scrollTop:0},l=R(1),u=R(0),d=jt(r);if((d||!a)&&((kt(r)!==`body`||Nt(o))&&(c=Wt(r)),d)){let e=tn(r);l=Zt(r),u.x=e.x+r.clientLeft,u.y=e.y+r.clientTop}let f=o&&!d&&!a?rn(o,c):R(0);return{width:n.width*l.x,height:n.height*l.y,x:n.x*l.x-c.scrollLeft*l.x+u.x+f.x,y:n.y*l.y-c.scrollTop*l.y+u.y+f.y}}function on(e){return e.getClientRects?Array.from(e.getClientRects()):[]}function sn(e){let t=Wt(e),n=e.ownerDocument.body,r=Ze(e.scrollWidth,e.clientWidth,n.scrollWidth,n.clientWidth),i=Ze(e.scrollHeight,e.clientHeight,n.scrollHeight,n.clientHeight),a=-t.scrollLeft+nn(e),o=-t.scrollTop;return H(n).direction===`rtl`&&(a+=Ze(e.clientWidth,n.clientWidth)-r),{width:r,height:i,x:a,y:o}}var cn=25;function ln(e,t,n){n===void 0&&(n=`viewport`);let r=n===`layoutViewport`,i=z(e),a=B(e),o=i.visualViewport,s=a.clientWidth,c=a.clientHeight,l=0,u=0;if(o){let e=!Ht()||t===`fixed`;r?e||(l=-o.offsetLeft,u=-o.offsetTop):(s=o.width,c=o.height,e&&(l=o.offsetLeft,u=o.offsetTop))}if(nn(a)<=0){let e=a.ownerDocument,t=e.body,n=getComputedStyle(t),r=e.compatMode===`CSS1Compat`&&parseFloat(n.marginLeft)+parseFloat(n.marginRight)||0,i=Math.abs(a.clientWidth-t.clientWidth-r),o=getComputedStyle(a).scrollbarGutter===`stable both-edges`?i/2:i;o<=cn&&(s-=o)}return{width:s,height:c,x:l,y:u}}function un(e,t){let n=tn(e,!0,t===`fixed`),r=n.top+e.clientTop,i=n.left+e.clientLeft,a=Zt(e);return{width:e.clientWidth*a.x,height:e.clientHeight*a.y,x:i*a.x,y:r*a.y}}function dn(e,t,n){let r;if(t===`viewport`||t===`layoutViewport`)r=ln(e,n,t);else if(t===`document`)r=sn(B(e));else if(V(t))r=un(t,n);else{let n=$t(e);r={x:t.x-n.x,y:t.y-n.y,width:t.width,height:t.height}}return bt(r)}function fn(e,t){let n=t.get(e);if(n)return n;let r=qt(e,[],!1).filter(e=>V(e)&&kt(e)!==`body`),i=null,a=H(e).position===`fixed`,o=a?Gt(e):e;for(;V(o)&&!Ut(o);){let e=H(o),t=Bt(o),n=i?i.position:a?`fixed`:``;!t&&(n===`fixed`||n===`absolute`&&e.position===`static`)?r=r.filter(e=>e!==o):i=e,o=Gt(o)}return t.set(e,r),r}function pn(e){let{element:t,boundary:n,rootBoundary:r,strategy:i}=e,a=[...n===`clippingAncestors`?Ft(t)?[]:fn(t,this._c):[].concat(n),r],o=dn(t,a[0],i),s=o.top,c=o.right,l=o.bottom,u=o.left;for(let e=1;e<a.length;e++){let n=dn(t,a[e],i);s=Ze(n.top,s),c=Xe(n.right,c),l=Xe(n.bottom,l),u=Ze(n.left,u)}return{width:c-u,height:l-s,x:u,y:s}}function mn(e){let{width:t,height:n}=Yt(e);return{width:t,height:n}}function hn(e,t,n){let r=jt(t),i=B(t),a=n===`fixed`,o=tn(e,!0,a,t),s={scrollLeft:0,scrollTop:0},c=R(0);if((r||!a)&&((kt(t)!==`body`||Nt(i))&&(s=Wt(t)),r)){let e=tn(t,!0,a,t);c.x=e.x+t.clientLeft,c.y=e.y+t.clientTop}!r&&i&&(c.x=nn(i));let l=i&&!r&&!a?rn(i,s):R(0);return{x:o.left+s.scrollLeft-c.x-l.x,y:o.top+s.scrollTop-c.y-l.y,width:o.width,height:o.height}}function gn(e){return H(e).position===`static`}function _n(e,t){if(!jt(e)||H(e).position===`fixed`)return null;if(t)return t(e);let n=e.offsetParent;return B(e)===n&&(n=n.ownerDocument.body),n}function vn(e,t){let n=z(e);if(Ft(e))return n;if(!jt(e)){let t=Gt(e);for(;t&&!Ut(t);){if(V(t)&&!gn(t))return t;t=Gt(t)}return n}let r=_n(e,t);for(;r&&Pt(r)&&gn(r);)r=_n(r,t);return r&&Ut(r)&&gn(r)&&!Bt(r)?n:r||Vt(e)||n}var yn=async function(e){let t=this.getOffsetParent||vn,n=this.getDimensions,r=await n(e.floating);return{reference:hn(e.reference,await t(e.floating),e.strategy),floating:{x:0,y:0,width:r.width,height:r.height}}};function bn(e){return H(e).direction===`rtl`}var xn={convertOffsetParentRelativeRectToViewportRelativeRect:an,getDocumentElement:B,getClippingRect:pn,getOffsetParent:vn,getElementRects:yn,getClientRects:on,getDimensions:mn,getScale:Zt,isElement:V,isRTL:bn};function Sn(e,t){return e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height}function Cn(e,t,n){let r=null,i,a=B(e);function o(){var e;clearTimeout(i),(e=r)==null||e.disconnect(),r=null}function s(n,c){n===void 0&&(n=!1),c===void 0&&(c=1),o();let l=e.getBoundingClientRect(),{left:u,top:d,width:f,height:p}=l;if(n||t(),!f||!p)return;let m=$e(d),h=$e(a.clientWidth-(u+f)),g=$e(a.clientHeight-(d+p)),_=$e(u),v={rootMargin:-m+`px `+-h+`px `+-g+`px `+-_+`px`,threshold:Ze(0,Xe(1,c))||1},y=!0;function b(t){let n=t[0].intersectionRatio;if(!Sn(l,e.getBoundingClientRect()))return s();if(n!==c){if(!y)return s();n?s(!1,n):i=setTimeout(()=>{s(!1,1e-7)},1e3)}y=!1}try{r=new IntersectionObserver(b,{...v,root:a.ownerDocument})}catch{r=new IntersectionObserver(b,v)}r.observe(e)}let c=z(e),l=()=>s(n);return c.addEventListener(`resize`,l),s(!0),()=>{c.removeEventListener(`resize`,l),o()}}function wn(e,t,n,r){r===void 0&&(r={});let{ancestorScroll:i=!0,ancestorResize:a=!0,elementResize:o=typeof ResizeObserver==`function`,layoutShift:s=typeof IntersectionObserver==`function`,animationFrame:c=!1}=r,l=Xt(e),u=i||a?[...l?qt(l):[],...t?qt(t):[]]:[];u.forEach(e=>{i&&e.addEventListener(`scroll`,n),a&&e.addEventListener(`resize`,n)});let d=l&&s?Cn(l,n,a):null,f=-1,p=null;o&&(p=new ResizeObserver(e=>{let[r]=e;r&&r.target===l&&p&&t&&(p.unobserve(t),cancelAnimationFrame(f),f=requestAnimationFrame(()=>{var e;(e=p)==null||e.observe(t)})),n()}),l&&!c&&p.observe(l),t&&p.observe(t));let m,h=c?tn(e):null;c&&g();function g(){let t=tn(e);h&&!Sn(h,t)&&n(),h=t,m=requestAnimationFrame(g)}return n(),()=>{var e;u.forEach(e=>{i&&e.removeEventListener(`scroll`,n),a&&e.removeEventListener(`resize`,n)}),d?.(),(e=p)==null||e.disconnect(),p=null,c&&cancelAnimationFrame(m)}}var Tn=Et,En=Dt,Dn=(e,t,n)=>{let r=new Map,i=n??{},a={...xn,...i.platform,_c:r};return wt(e,t,{...i,platform:a})},On=typeof document<`u`?I.useLayoutEffect:function(){};function kn(e,t){if(e===t)return!0;if(typeof e!=typeof t)return!1;if(typeof e==`function`&&e.toString()===t.toString())return!0;let n,r,i;if(e&&t&&typeof e==`object`){if(Array.isArray(e)){if(n=e.length,n!==t.length)return!1;for(r=n;r--!==0;)if(!kn(e[r],t[r]))return!1;return!0}if(i=Object.keys(e),n=i.length,n!==Object.keys(t).length)return!1;for(r=n;r--!==0;)if(!{}.hasOwnProperty.call(t,i[r]))return!1;for(r=n;r--!==0;){let n=i[r];if(!(n===`_owner`&&e.$$typeof)&&!kn(e[n],t[n]))return!1}return!0}return e!==e&&t!==t}function An(e){return typeof window>`u`?1:(e.ownerDocument.defaultView||window).devicePixelRatio||1}function jn(e,t){let n=An(e);return Math.round(t*n)/n}function Mn(e){let t=I.useRef(e);return On(()=>{t.current=e}),t}function Nn(e){e===void 0&&(e={});let{placement:t=`bottom`,strategy:n=`absolute`,middleware:r=[],platform:i,elements:{reference:a,floating:o}={},transform:s=!0,whileElementsMounted:c,open:l}=e,[u,d]=I.useState({x:0,y:0,strategy:n,placement:t,middlewareData:{},isPositioned:!1}),[f,p]=I.useState(r);kn(f,r)||p(r);let[m,h]=I.useState(null),[g,_]=I.useState(null),v=I.useCallback(e=>{e!==S.current&&(S.current=e,h(e))},[]),y=I.useCallback(e=>{e!==C.current&&(C.current=e,_(e))},[]),b=a||m,x=o||g,S=I.useRef(null),C=I.useRef(null),w=I.useRef(u),T=c!=null,E=Mn(c),D=Mn(i),O=Mn(l),k=I.useCallback(()=>{if(!S.current||!C.current)return;let e={placement:t,strategy:n,middleware:f};D.current&&(e.platform=D.current),Dn(S.current,C.current,e).then(e=>{let t={...e,isPositioned:O.current!==!1};A.current&&!kn(w.current,t)&&(w.current=t,Ke.flushSync(()=>{d(t)}))})},[f,t,n,D,O]);On(()=>{l===!1&&w.current.isPositioned&&(w.current.isPositioned=!1,d(e=>({...e,isPositioned:!1})))},[l]);let A=I.useRef(!1);On(()=>(A.current=!0,()=>{A.current=!1}),[]),On(()=>{if(b&&(S.current=b),x&&(C.current=x),b&&x){if(E.current)return E.current(b,x,k);k()}},[b,x,k,E,T]);let j=I.useMemo(()=>({reference:S,floating:C,setReference:v,setFloating:y}),[v,y]),M=I.useMemo(()=>({reference:b,floating:x}),[b,x]),N=I.useMemo(()=>{let e={position:n,left:0,top:0};if(!M.floating)return e;let t=jn(M.floating,u.x),r=jn(M.floating,u.y);return s?{...e,transform:`translate(`+t+`px, `+r+`px)`,...An(M.floating)>=1.5&&{willChange:`transform`}}:{position:n,left:t,top:r}},[n,s,M.floating,u.x,u.y]);return I.useMemo(()=>({...u,update:k,refs:j,elements:M,floatingStyles:N}),[u,k,j,M,N])}var Pn=(e,t)=>{let n=En(e);return{name:n.name,fn:n.fn,options:[e,t]}},Fn=(e,t)=>{let n=Tn(e);return{name:n.name,fn:n.fn,options:[e,t]}},In=e.p.attrs({"data-garden-id":`tooltip.paragraph`,"data-garden-version":`9.16.1`}).withConfig({displayName:`StyledParagraph`,componentId:`sc-wuqkfc-0`})([`margin:0;`,`;`],d),Ln=e.strong.attrs({"data-garden-id":`tooltip.title`,"data-garden-version":`9.16.1`}).withConfig({displayName:`StyledTitle`,componentId:`sc-vnjcvz-0`})([`display:none;margin:0;font-weight:`,`;`,`;`],e=>e.theme.fontWeights.semibold,d),Rn=e.div.attrs({"data-garden-id":`tooltip.tooltip`,"data-garden-version":`9.16.1`}).withConfig({displayName:`StyledTooltip`,componentId:`sc-gzzjq4-0`})([`display:inline-block;border:`,`;box-sizing:border-box;direction:`,`;text-align:`,`;font-weight:`,`;`,`;&[aria-hidden='true']{display:none;}`,`;`,`;`],e=>e.theme.borders.sm,e=>e.theme.rtl&&`rtl`,e=>e.theme.rtl?`right`:`left`,e=>e.theme.fontWeights.regular,({theme:e,$hasArrow:t,$placement:r,$size:i})=>{let a=`${e.space.base*1.5}px`,o=e.borderRadii.sm,s=`0 1em`,c,l,u=`nowrap`,d=g(e.space.base*5,e.fontSizes.sm),f=e.fontSizes.sm,p,m,h;i!==`small`&&(o=e.borderRadii.md,l=`break-word`,u=`normal`,h=`break-word`),i===`extra-large`?(s=`${e.space.base*10}px`,c=`460px`,d=g(e.space.base*5,e.fontSizes.md),m=`${e.space.base*2.5}px`):i===`large`?(s=`${e.space.base*5}px`,c=`270px`,d=g(e.space.base*5,e.fontSizes.md),m=`${e.space.base*2}px`):i===`medium`&&(s=`1em`,c=`140px`,d=g(e.space.base*4,e.fontSizes.sm)),(i===`extra-large`||i===`large`)&&(f=e.fontSizes.md,p=`block`);let _,v;return t&&(i===`small`?(_=a,v=[`left-start`,`left-end`,`right-start`,`right-end`].includes(r)?`-${e.borderRadii.md}px`:`0`):i===`medium`?_=a:i===`large`?(a=`${e.space.base*2}px`,_=a):i===`extra-large`&&(a=`${e.space.base*3}px`,_=`${e.space.base*2.5}px`)),n([`margin:`,`;border-radius:`,`;padding:`,`;max-width:`,`;line-height:`,`;word-wrap:`,`;white-space:`,`;font-size:`,`;overflow-wrap:`,`;`,`;`,`{margin-top:`,`;}`,`{display:`,`;}`],a,o,s,c,d,h,u,f,l,t&&We(Pe(e,r),{size:_,shift:v}),In,m,Ln,p)},({theme:e,$type:t})=>{let r,i,a,o,s;return t===`light`?(a=l({theme:e,variable:`background.raised`}),r=l({theme:e,variable:`border.default`}),i=e.shadows.lg(`${e.space.base*(e.colors.base===`dark`?4:5)}px`,`${e.space.base*(e.colors.base===`dark`?6:7)}px`,l({variable:`shadow.medium`,theme:e})),o=l({theme:e,variable:`foreground.subtle`}),s=l({theme:e,variable:`foreground.default`})):(a=l({theme:e,hue:`neutralHue`,light:{shade:900},dark:{shade:700}}),r=a,i=e.shadows.lg(`${e.space.base}px`,`${e.space.base*2}px`,l({variable:`shadow.small`,theme:e})),o=l({theme:e,hue:`white`})),n([`border-color:`,`;box-shadow:`,`;background-color:`,`;color:`,`;`,`{color:`,`;}`],r,i,a,o,Ln,s)},d),zn=e.div.withConfig({displayName:`StyledTooltipWrapper`,componentId:`sc-1b7q9q6-0`})([`position:absolute;top:0;left:0;transition:opacity 10ms;opacity:1;z-index:`,`;&[aria-hidden='true']{visibility:hidden;opacity:0;}`],e=>e.$zIndex),Bn=(0,I.forwardRef)((e,t)=>I.createElement(In,Object.assign({ref:t},e)));Bn.displayName=`Tooltip.Paragraph`;var Vn=(0,I.forwardRef)((e,t)=>I.createElement(Ln,Object.assign({ref:t},e)));Vn.displayName=`Tooltip.Title`;function Hn(e){return t=>{e.forEach(e=>{typeof e==`function`?e(t):e!=null&&(e.current=t)})}}var Un=({delayMilliseconds:e=500,id:t,isLabel:n,isVisible:r,triggerRef:i})=>{let a=me(t),[o,s]=(0,I.useState)(r),c=(0,I.useRef)(!1),l=(0,I.useRef)(),u=(0,I.useRef)(),d=(0,I.useRef)(!1),f=(0,I.useCallback)((t=e)=>{if(d.current)return;clearTimeout(u.current);let n=setTimeout(()=>{c.current&&!d.current&&s(!0)},t);l.current=Number(n)},[e]),p=(0,I.useCallback)((t=e)=>{clearTimeout(l.current);let n=setTimeout(()=>{c.current&&s(!1)},t);u.current=Number(n)},[e]);(0,I.useEffect)(()=>(c.current=!0,()=>{c.current=!1}),[]),(0,I.useEffect)(()=>()=>{clearTimeout(l.current),clearTimeout(u.current)},[u,l]),(0,I.useEffect)(()=>{let e=i?.current?.getAttribute(`aria-haspopup`)===`true`?i.current:null,t=()=>{let t=e?.getAttribute(`aria-expanded`)===`true`;e&&t&&s(!1),d.current=t},n=new MutationObserver(t);return e&&n.observe(e,{attributes:!0,attributeFilter:[`aria-expanded`]}),t(),()=>n.disconnect()},[i]);let m=(0,I.useCallback)(({tabIndex:e=0,onMouseEnter:t,onMouseLeave:r,onFocus:s,onBlur:c,onKeyDown:l,...u}={})=>({tabIndex:e,onMouseEnter:F(t,()=>f()),onMouseLeave:F(r,()=>p()),onFocus:F(s,e=>{e.currentTarget.matches(`:focus-visible`)&&f()}),onBlur:F(c,()=>p(0)),onKeyDown:F(l,e=>{e.key===ge.ESCAPE&&o&&p(0)}),[n?`aria-labelledby`:`aria-describedby`]:a,"data-garden-container-id":`containers.tooltip`,"data-garden-container-version":`2.2.2`,ref:i,...u}),[a,n,p,f,i,o]),h=(0,I.useCallback)(({role:e=`tooltip`,onMouseEnter:t,onMouseLeave:n,...r}={})=>({role:e,onMouseEnter:F(t,()=>f()),onMouseLeave:F(n,()=>p()),"aria-hidden":!o,id:a,...r}),[a,p,f,o]);return(0,I.useMemo)(()=>({isVisible:o,getTooltipProps:h,getTriggerProps:m,openTooltip:f,closeTooltip:p}),[p,h,m,f,o])};L.default.func,L.default.func,L.default.number,L.default.string,L.default.bool,L.default.bool,L.default.any.isRequired;var Wn=[`auto`,...Ge],Gn=[`small`,`medium`,`large`,`extra-large`],Kn=[`light`,`dark`],qn=(e,t)=>{let n=e;return n===void 0&&(n=t===`dark`?`small`:`large`),n},Jn=({id:e,delayMS:t=500,isLabel:n,isInitialVisible:r,content:i,refKey:a=`ref`,placement:s=`top`,fallbackPlacements:c,children:l,hasArrow:u=!0,size:d,type:f=`dark`,appendToNode:p,zIndex:h,isVisible:g,onFocus:_,onBlur:v,...y})=>{let b=(0,I.useContext)(o)||m,x=(0,I.useRef)(null),S=(0,I.useRef)(null),{isVisible:C,getTooltipProps:w,getTriggerProps:T,openTooltip:E,closeTooltip:D}=Un({id:e,delayMilliseconds:t,isVisible:r,isLabel:n,triggerRef:x}),O=he(g,C),[k,A]=Ve(b,s===`auto`?`top`:s,c),{refs:j,placement:M,update:N,floatingStyles:{transform:ee}}=Nn({platform:{...xn,isRTL:()=>b.rtl},elements:{reference:x?.current,floating:S?.current},placement:k,middleware:s===`auto`?[Fn()]:[Pn({fallbackPlacements:A})]});(0,I.useEffect)(()=>{let e;return O&&j.reference.current&&j.floating.current&&(e=wn(j.reference.current,j.floating.current,N,{elementResize:typeof ResizeObserver==`function`})),()=>e&&e()},[O,j.reference,j.floating,N]);let P=I.Children.only(l),te=I.createElement(zn,{ref:S,style:{transform:ee},$zIndex:h,"aria-hidden":!O},I.createElement(Rn,Object.assign({$hasArrow:u,$placement:M,$size:qn(d,f),$type:f},w({"aria-hidden":!O,onBlur:F(v,()=>D(0)),onFocus:F(_,E),...y})),i));return I.createElement(I.Fragment,null,(0,I.cloneElement)(P,T({...P.props,[a]:Hn([x,P.ref?P.ref:null])})),p?(0,Ke.createPortal)(te,p):te)};Jn.displayName=`Tooltip`,Jn.propTypes={appendToNode:L.default.any,hasArrow:L.default.bool,delayMS:L.default.number,id:L.default.string,content:L.default.node.isRequired,placement:L.default.oneOf(Wn),fallbackPlacements:L.default.arrayOf(L.default.oneOf(Wn.filter(e=>e!==`auto`))),size:L.default.oneOf(Gn),type:L.default.oneOf(Kn),zIndex:L.default.oneOfType([L.default.number,L.default.string]),isInitialVisible:L.default.bool,isLabel:L.default.bool,refKey:L.default.string};var Yn=Jn;Yn.Paragraph=Bn,Yn.Title=Vn;var U=s(),Xn=(0,I.forwardRef)(({title:e,titleId:t,...n},r)=>(0,U.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:16,height:16,focusable:`false`,viewBox:`0 0 16 16`,ref:r,"aria-labelledby":t,...n,children:[e?(0,U.jsx)(`title`,{id:t,children:e}):null,(0,U.jsxs)(`g`,{fill:`currentColor`,children:[(0,U.jsx)(`rect`,{width:7,height:7,rx:1,ry:1}),(0,U.jsx)(`rect`,{width:7,height:7,y:9,rx:1,ry:1}),(0,U.jsx)(`rect`,{width:7,height:7,x:9,rx:1,ry:1}),(0,U.jsx)(`rect`,{width:7,height:7,x:9,y:9,rx:1,ry:1})]})]})),Zn=(0,I.forwardRef)(({title:e,titleId:t,...n},r)=>(0,U.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:16,height:16,focusable:`false`,viewBox:`0 0 16 16`,ref:r,"aria-labelledby":t,...n,children:[e?(0,U.jsx)(`title`,{id:t,children:e}):null,(0,U.jsx)(`path`,{fill:`none`,stroke:`currentColor`,strokeLinecap:`round`,d:`M6.5 2.5V1c0-.3.2-.5.5-.5h2c.3 0 .5.2.5.5v1.5M3 2.5h10m-6.5 11v-8m3 8v-8m-6-1V15c0 .3.2.5.5.5h8c.3 0 .5-.2.5-.5V4.5`})]})),Qn=(0,I.forwardRef)(({title:e,titleId:t,...n},r)=>(0,U.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:16,height:16,focusable:`false`,viewBox:`0 0 16 16`,ref:r,"aria-labelledby":t,...n,children:[e?(0,U.jsx)(`title`,{id:t,children:e}):null,(0,U.jsx)(`path`,{fill:`currentColor`,d:`M5.5 13a1.5 1.5 0 110 3 1.5 1.5 0 010-3zm8 0a1.5 1.5 0 110 3 1.5 1.5 0 010-3zm-8 .9a.6.6 0 100 1.2.6.6 0 000-1.2zm8 0a.6.6 0 100 1.2.6.6 0 000-1.2zM15 2a1 1 0 01.965 1.262l-.037.11-2 5a1 1 0 01-.807.62L13 9H6c-.053 0-.105-.004-.156-.012L5.04 11h9.46a.5.5 0 01.09.992L14.5 12H5.039a1 1 0 01-.969-1.25l.04-.121.853-2.135L2.152.999.5 1A.5.5 0 01.008.59L0 .5A.5.5 0 01.41.008L.5 0h2a.5.5 0 01.43.245l.038.08L3.597 2H15zm0 1H4l2 5h7l2-5z`})]})),$n=p,W={titleFg:`#2f3941`,emphasis:`#2f3130`,primary:`#406cc4`,cardBorder:`#d8dcde`,buttonBorder:`#999b97`,blueBg:`#f3f6fb`,agentBubbleFg:`#16140c`,agentAvatarBg:`#16140c`,agentLabelFg:`rgba(0, 0, 0, 0.65)`,inputFocusBorder:`#1f73b7`,inputPlaceholderFg:`#68737d`,questionBorder:`#c2c8cc`},er={title:`See it handle a return`,subtitle:`Try asking it about a return, a refund, or an exchange.`,questions:[`Where is my refund?`,`Why is my refund smaller than my order total?`]},tr=i`
  from { opacity: 0; transform: translateY(14px) scale(0.96); }
  to { opacity: 1; transform: translateY(0) scale(1); }
`,nr=i`
  from { opacity: 0; transform: translateY(10px) scale(0.96); }
  to { opacity: 1; transform: translateY(0) scale(1); }
`,rr=i`
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
`,ir=e.div`
  position: relative;
  display: flex;
  flex-direction: column;
  width: 544px;
  max-width: calc(100vw - 48px);
  max-height: calc(100vh - 48px);
  background: ${W.blueBg};
  border-radius: 16px;
  box-shadow: 0 20px 28px rgba(10, 13, 14, 0.16);
  overflow: hidden;
  animation: ${tr} 0.24s cubic-bezier(0.16, 1, 0.3, 1) both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,ar=e.button`
  position: absolute;
  top: 8px;
  right: 8px;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border: none;
  border-radius: 24px;
  background: transparent;
  color: ${$n.grey[600]};
  cursor: pointer;

  &:hover {
    background: rgba(100, 104, 100, 0.1);
  }

  svg {
    width: 16px;
    height: 16px;
  }
`,or=e.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 20px 32px;
  background: ${W.blueBg};
  border-bottom: 1px solid ${W.cardBorder};
`,sr=e.h2`
  margin: 0;
  font-size: 22px;
  line-height: 28px;
  font-weight: 600;
  letter-spacing: 0.352px;
  color: ${W.titleFg};
`,cr=e.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${W.titleFg};
`,lr=e.div`
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  gap: 20px;
  min-height: 380px;
  padding: 32px;
  overflow-y: auto;
`,ur=e.div`
  display: flex;
  align-items: flex-end;
  gap: 8px;
  align-self: flex-start;
  max-width: min(320px, 100%);
  animation: ${nr} 0.42s cubic-bezier(0.16, 1, 0.3, 1) both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,dr=e.div`
  position: relative;
  flex-shrink: 0;
  width: 40px;
  height: 40px;
  border-radius: 12px;
  background: ${W.agentAvatarBg};

  &::before,
  &::after {
    content: '';
    position: absolute;
    top: 50%;
    width: 5px;
    height: 5px;
    border-radius: 50%;
    background: ${$n.white};
    transform: translateY(-50%);
  }

  &::before {
    left: 13px;
  }

  &::after {
    right: 13px;
  }
`,fr=e.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
`,pr=e.span`
  font-size: 12px;
  line-height: 16px;
  letter-spacing: -0.0004px;
  color: ${W.agentLabelFg};
`,mr=e.div`
  padding: 10px 12px;
  border-radius: 20px;
  background: ${$n.white};
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${W.agentBubbleFg};
`,hr=e.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8px;
  margin-top: auto;
`,gr=e.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 32px;
  max-width: 100%;
  padding: 6px 16px;
  border: 1px solid ${W.questionBorder};
  border-radius: 99px;
  background: transparent;
  color: ${W.titleFg};
  font-family: inherit;
  font-size: 14px;
  line-height: 20px;
  font-style: italic;
  letter-spacing: -0.154px;
  cursor: pointer;
  animation: ${rr} 0.36s ease-out both;
  animation-delay: ${({$index:e})=>320+e*90}ms;

  &:hover {
    background: rgba(47, 49, 48, 0.05);
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,_r=e.div`
  display: flex;
  align-items: center;
  gap: 12px;
`,vr=e.div`
  display: flex;
  flex: 1 1 0;
  min-width: 0;
  align-items: center;
  padding: 12px 24px;
  border: 2px solid ${W.inputFocusBorder};
  border-radius: 30px;
  background: ${$n.white};
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${W.inputPlaceholderFg};
`,yr=e.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  height: 48px;
  padding: 14px 20px;
  border: none;
  border-radius: 99px;
  background: ${W.emphasis};
  color: ${$n.white};
  font-family: inherit;
  font-size: 14px;
  font-weight: 600;
  letter-spacing: -0.154px;
  cursor: pointer;
`,br=e.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 20px;
  background: ${W.blueBg};
`,xr=e.div`
  display: flex;
  align-items: center;
  gap: 12px;
`,Sr=e.button`
  border: none;
  background: transparent;
  color: ${W.primary};
  font-family: inherit;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  cursor: pointer;

  &:hover {
    text-decoration: underline;
  }
`,Cr=e.button`
  height: 32px;
  padding: 0 12px;
  border: none;
  border-radius: 99px;
  background: transparent;
  color: ${W.emphasis};
  font-family: inherit;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: -0.0004px;
  cursor: pointer;

  &:hover {
    background: rgba(100, 104, 100, 0.08);
  }
`,wr=e.button`
  height: 32px;
  padding: 0 12px;
  border: 1px solid ${W.buttonBorder};
  border-radius: 99px;
  background: ${$n.white};
  color: ${W.emphasis};
  font-family: inherit;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: -0.0004px;
  cursor: pointer;

  &:hover {
    background: rgba(100, 104, 100, 0.08);
  }
`;function Tr({test:e=er,onClose:t,onDoneForNow:n,onBackToWorkflow:r,onBuildNextWorkflow:i}){return(0,U.jsxs)(ir,{role:`dialog`,"aria-labelledby":`retail-test-agent-title`,onMouseDown:e=>e.stopPropagation(),children:[(0,U.jsx)(ar,{type:`button`,onClick:t,"aria-label":`Close`,children:(0,U.jsx)(S,{})}),(0,U.jsxs)(or,{children:[(0,U.jsx)(sr,{id:`retail-test-agent-title`,children:e.title}),(0,U.jsx)(cr,{children:e.subtitle})]}),(0,U.jsxs)(lr,{children:[(0,U.jsxs)(ur,{children:[(0,U.jsx)(dr,{"aria-hidden":`true`}),(0,U.jsxs)(fr,{children:[(0,U.jsx)(pr,{children:`AI agent`}),(0,U.jsx)(mr,{children:`Hi there. Got a question? I’m here to help.`})]})]}),(0,U.jsx)(hr,{children:e.questions.map((e,t)=>(0,U.jsx)(gr,{type:`button`,$index:t,children:e},e))}),(0,U.jsxs)(_r,{children:[(0,U.jsx)(vr,{children:`Ask AI agent a question`}),(0,U.jsx)(yr,{type:`button`,children:`Send`})]})]}),(0,U.jsxs)(br,{children:[(0,U.jsx)(Sr,{type:`button`,onClick:n||t,children:`I’m done for now`}),(0,U.jsxs)(xr,{children:[(0,U.jsx)(Cr,{type:`button`,onClick:r,children:`Back`}),(0,U.jsx)(wr,{type:`button`,onClick:i,children:`Add more retail skills`})]})]})]})}var Er=1;function Dr(e){Er=e}function Or(e){return Math.round(e*Er)}var G=p,K={titleFg:`#2f3941`,bodyFg:`#68737d`,emphasis:`#2f3130`,primary:`#406cc4`,subtleBorder:`#eae9e8`,cardBorder:`#d8dcde`,headerBg:`#f7f7f7`,iconBg:`#e9ebed`,purpleBg:`#eee7f3`,tagBg:`#8d59b1`,success:`#4b7d04`,blueCard:`#edf7ff`,blueBorder:`#cce0f1`,dropBorder:`#8b8e89`,disabledFg:`#8b8e89`,disabledBg:`rgba(100, 104, 100, 0.08)`},kr=[{id:`returns`,title:`Returns, refunds, and exchanges`,preview:[{heading:`Eligibility & calculation`,steps:[{text:`Check return eligibility using store policies and item status. Show the customer financial outcomes after returns or exchanges.`},{enhanced:!0,addon:`revenue`,text:`If the customer would rather cancel than return, check whether the order can still be canceled and offer that first.`}]},{heading:`Exchanges`,steps:[{text:`Identify replacement items, verify availability, and calculate price or shipping differences.`,documentEnhanced:!0},{enhanced:!0,addon:`revenue`,text:`Offer an exchange or store credit before issuing a refund to the original payment method.`}]},{heading:`Refunds`,steps:[{text:`Confirm the refund destination, like store credit or original payment. Share deadlines, labels, and drop-off steps.`}]},{heading:`Replacement & escalation`,steps:[{enhanced:!0,addon:`photo-analysis`,text:`For damaged item claims, ask the customer for a photo and verify the damage before approving a replacement.`},{text:`Ship free replacements when appropriate. Create replacement orders, confirm shipping addresses, or escalate.`},{enhanced:!0,addon:`recurring-issues`,text:`Log the issue against the product and flag it when the same complaint keeps coming up.`}]},{heading:`Refund status`,steps:[{text:`Check whether the return shipped or arrived and if the refund is on time. Share the refund date and escalate overdue refunds.`}]}]},{id:`orders`,title:`Shopping Assistant`,description:`Let your AI agent help shoppers find the right products and buy with confidence. Start with the standard process and build on it with your own policies.`,doc:`updated-policy.docx`,hideArchive:!0,hideRelatedWorkflows:!0,test:{title:`See it handle order changes`,subtitle:`Try asking it about changing or canceling an order.`,questions:[`Show me eco-friendly trail running shoes`,`Is this blender dishwasher safe?`,`What accessories work best with this camera?`]},preview:[{heading:`Proactive engagement`,body:`Monitor a shopper’s behavioral signals—such as extended dwell time, checkout hesitation, or zero search results—and initiate a contextual conversation before the buyer drops off.`},{heading:`Intent discovery`,body:`Understand what the customer is looking for`},{heading:`Product discovery`,body:`Products are surfaced based on the intent discovery step or based on the interest displayed by the customers in particular product pages.`},{heading:`Product comparison`,body:`This comparison is based on the information provided in the product description.`},{heading:`Product Q&A`,body:`Answer product specification questions.`},{heading:`Cart hesitation`,body:`Remove friction before checkout by answering questions regarding your products and policies, such as shipping, returns, cancellation, and payment.`},{heading:`Cross-sell`,body:`Only triggered after the customer has added products to cart. The products in the cart are used as context to surface complementary products for cross-selling opportunities.`}]},{id:`tracking`,title:`Order tracking and status`},{id:`fulfillment`,title:`Fulfillment and delivery issues`},{id:`billing`,title:`Billing and payments`},{id:`promos`,title:`Promotions and discounts`},{id:`technical`,title:`Software and technical support`},{id:`account`,title:`Account management`}],Ar=`Let your AI agent check eligibility, process exchanges, and track refunds. Start with the standard process and build on it with your own policies.`,jr=[{id:`revenue`,title:`Revenue protection`,description:`Add how it handles customers who want to cancel instead of return.`},{id:`photo-analysis`,title:`Damaged product photo analysis`,description:`Add photo verification for damaged item claims.`},{id:`recurring-issues`,title:`Recurring issues workflow`,description:`Add tracking for recurring complaints about the same product.`}],Mr=`Refunds_SOP.docx`,Nr=6e4,Pr=1e4,Fr=i`
  from { opacity: 0; }
  to { opacity: 1; }
`,Ir=i`
  from { opacity: 0; transform: translateY(14px) scale(0.96); }
  to { opacity: 1; transform: translateY(0) scale(1); }
`,Lr=e.div`
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: rgba(23, 26, 28, 0.45);
  backdrop-filter: blur(6px);
  animation: ${Fr} 0.24s ease-out both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Rr=e.div`
  position: relative;
  display: flex;
  flex-direction: column;
  width: 987px;
  max-width: calc(100vw - 48px);
  height: 708px;
  max-height: calc(100vh - 48px);
  background: ${G.white};
  border-radius: 8px;
  box-shadow: 0 20px 28px rgba(10, 13, 14, 0.16);
  overflow: hidden;
  animation: ${Ir} 0.24s cubic-bezier(0.16, 1, 0.3, 1) both;

  @media (max-width: 860px) {
    height: auto;
    max-height: calc(100vh - 32px);
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,zr=e.div`
  display: flex;
  flex: 1;
  min-height: 0;

  @media (max-width: 860px) {
    flex-direction: column;
    overflow-y: auto;
  }
`,Br=e.div`
  display: flex;
  flex-direction: column;
  flex: 0 0 457px;
  min-width: 0;
  background: ${G.white};

  @media (max-width: 860px) {
    flex: 1 1 auto;
  }
`,Vr=e.div`
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 40px 40px 24px;
`,Hr=e.p`
  margin: 0 0 12px;
  font-size: 12px;
  line-height: 16px;
  letter-spacing: -0.0004px;
  color: ${K.titleFg};
`,Ur=e.h2`
  margin: 0 0 12px;
  font-size: 22px;
  line-height: 28px;
  font-weight: 600;
  letter-spacing: 0.352px;
  color: ${K.titleFg};
`,Wr=e.p`
  margin: 0 0 20px;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${K.titleFg};
`,Gr=e.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`,Kr=e.button`
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  padding: 12px 12px 12px 20px;
  border: ${({$selected:e})=>e?`2px solid ${K.primary}`:`1px solid ${K.subtleBorder}`};
  border-radius: 8px;
  background: ${G.white};
  text-align: left;
  cursor: pointer;
`,qr=e.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background: ${({$added:e})=>e?`#d9ecfc`:K.iconBg};
  color: ${K.emphasis};
  flex-shrink: 0;

  svg {
    width: 16px;
    height: 16px;
  }
`,Jr=e.span`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  line-height: 16px;
  color: #293239;

  &::before {
    content: '';
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background: #038153;
  }
`,Yr=e.span`
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
`,Xr=e.span`
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${K.emphasis};
`,Zr=e.p`
  margin: 0 0 12px;
  font-size: 14px;
  line-height: 20px;
  font-weight: 700;
  letter-spacing: -0.154px;
  color: ${K.titleFg};
`,Qr=e.p`
  margin: -8px 0 16px;
  font-size: 12px;
  line-height: 16px;
  color: ${K.bodyFg};
`,$r=e.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  min-height: 64px;
  margin-bottom: 20px;
  padding: 16px;
  border: 1px dashed ${({$active:e})=>e?K.primary:K.dropBorder};
  border-radius: 8px;
  background: ${({$active:e})=>e?`#f3f6fb`:G.white};
  color: #646864;
  font-family: inherit;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  text-align: center;
  cursor: pointer;
`,ei=i`
  0%, 80%, 100% { opacity: 0.28; transform: translateY(0); }
  40% { opacity: 1; transform: translateY(-2px); }
`,ti=e.div`
  display: flex;
  align-items: flex-start;
  gap: 16px;
  width: 100%;
  margin-bottom: 20px;
  pointer-events: none;
`,ni=e.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 3px;
  width: 16px;
  height: 16px;
  margin-top: 2px;
  flex-shrink: 0;
`,ri=e.span`
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: ${K.emphasis};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    opacity: 0.85;
  }

  animation: ${ei} 1s ease-in-out infinite;

  &:nth-child(1) { animation-delay: 0ms; }
  &:nth-child(2) { animation-delay: 160ms; }
  &:nth-child(3) { animation-delay: 320ms; }
`,ii=e.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${K.titleFg};
`,ai=e.div`
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  height: 40px;
  margin-bottom: 20px;
  padding: 0 12px;
  border: 1px solid ${K.subtleBorder};
  border-radius: 8px;
  background: ${G.white};
`,oi=e.span`
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${K.titleFg};
`,si=e.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  padding: 0;
  border: none;
  background: transparent;
  color: ${K.emphasis};
  cursor: pointer;

  svg {
    width: 16px;
    height: 16px;
  }
`,ci=e.div`
  position: relative;
  z-index: 1;
  pointer-events: auto;
`,li=e.div`
  display: flex;
  align-items: flex-start;
  gap: 12px;
  width: 100%;
  margin-bottom: 8px;
  padding: 12px;
  border: 1px solid ${K.blueBorder};
  border-radius: 8px;
  background: ${K.blueCard};
  cursor: pointer;
`,ui=e.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 16px;
  height: 16px;
  margin-top: 2px;
  border: 1.5px solid ${({$checked:e})=>e?K.primary:`#68737d`};
  border-radius: 4px;
  background: ${({$checked:e})=>e?K.primary:G.white};
  box-sizing: border-box;
  color: ${G.white};

  svg {
    width: 10px;
    height: 10px;
  }
`,di=e.span`
  display: block;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${K.titleFg};
`,fi=e.span`
  display: block;
  margin-top: 4px;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${K.titleFg};
`,pi=e.div`
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex: 0 0 80px;
  gap: 12px;
  height: 80px;
  padding: 0 40px;
  border-top: 1px solid ${K.subtleBorder};
  background: ${G.white};
`,mi=e.div`
  display: flex;
  align-items: center;
  gap: 12px;
`,hi=e.button`
  height: 40px;
  padding: 0 16px;
  border: none;
  border-radius: 99px;
  background: transparent;
  color: ${K.emphasis};
  font-family: inherit;
  font-size: 14px;
  font-weight: 600;
  letter-spacing: -0.154px;
  cursor: pointer;

  &:hover {
    background: rgba(100, 104, 100, 0.08);
  }
`,gi=e.button`
  height: 40px;
  padding: 0 16px;
  border: none;
  border-radius: 99px;
  background: ${K.emphasis};
  color: ${G.white};
  font-family: inherit;
  font-size: 14px;
  font-weight: 600;
  letter-spacing: -0.154px;
  cursor: pointer;
`,_i=e.button`
  height: 40px;
  padding: 0 16px;
  border: 1px solid #999b97;
  border-radius: 99px;
  background: ${G.white};
  color: ${K.emphasis};
  font-family: inherit;
  font-size: 14px;
  font-weight: 600;
  letter-spacing: -0.154px;
  cursor: pointer;

  &:hover {
    background: rgba(100, 104, 100, 0.08);
  }
`,vi=e.button`
  height: 40px;
  padding: 0 16px;
  border: none;
  border-radius: 99px;
  background: ${K.disabledBg};
  color: ${K.disabledFg};
  font-family: inherit;
  font-size: 14px;
  font-weight: 600;
  letter-spacing: -0.154px;
  cursor: default;
  pointer-events: none;
`,yi=e.span`
  display: inline-flex;
`,bi=e.div`
  position: relative;
  display: flex;
  flex-direction: column;
  flex: 1;
  min-width: 0;
  padding: 32px;
  background: ${K.purpleBg};
`,xi=e.button`
  position: absolute;
  top: 8px;
  right: 8px;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border: none;
  border-radius: 24px;
  background: transparent;
  color: ${G.grey[600]};
  cursor: pointer;

  &:hover {
    background: rgba(100, 104, 100, 0.1);
  }

  svg {
    width: 16px;
    height: 16px;
  }
`,Si=e.span`
  align-self: flex-start;
  height: 20px;
  padding: 2px 8px;
  border-radius: 99px;
  background: ${K.tagBg};
  color: ${G.white};
  font-size: 12px;
  line-height: 16px;
  font-weight: 600;
  letter-spacing: -0.0004px;
`,Ci=e.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  min-height: 0;
  margin-top: 20px;
  background: ${G.white};
  border: 1px solid ${K.cardBorder};
  border-radius: 16px;
  overflow: hidden;
`,wi=e.div`
  padding: 12px 24px;
  background: ${K.headerBg};
  border-bottom: 1px solid ${K.cardBorder};
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${K.titleFg};
`,Ti=e.div`
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 24px 40px 32px;
`,Ei=e.div`
  & + & {
    margin-top: 28px;
  }
`,Di=e.h3`
  margin: 0 0 4px;
  font-size: 14px;
  line-height: 20px;
  font-weight: 700;
  color: #293239;
`,Oi=e.p`
  margin: 0;
  color: #293239;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
`,ki=e.ul`
  margin: 0;
  padding-left: 20px;
  color: #293239;
  font-size: 14px;
  line-height: 25px;
  letter-spacing: -0.154px;

  strong {
    font-weight: 700;
  }
`,Ai=i`
  from { opacity: 0; transform: translateY(-4px); }
  to { opacity: 1; transform: translateY(0); }
`,ji=e.li`
  color: ${({$enhanced:e})=>e?K.success:`#293239`};

  ${({$enhanced:e})=>e&&n`
      animation: ${Ai} 0.28s cubic-bezier(0.16, 1, 0.3, 1) both;

      @media (prefers-reduced-motion: reduce) {
        animation: none;
      }
    `}
`,Mi=e.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
  background: ${K.headerBg};
  border-top: 1px solid ${K.subtleBorder};
`,Ni=e.button`
  height: 32px;
  padding: 0 12px;
  border: none;
  border-radius: 99px;
  background: transparent;
  color: ${K.emphasis};
  font-family: inherit;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
`,Pi=e.span`
  color: #228f67;
`,Fi=e.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 88px;
  height: 32px;
  padding: 0 12px;
  border: none;
  border-radius: 99px;
  background: ${({$inactive:e})=>e?K.disabledBg:K.success};
  color: ${({$inactive:e})=>e?K.disabledFg:G.white};
  font-family: inherit;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: -0.0004px;
  cursor: ${({$loading:e,$inactive:t})=>e?`progress`:t?`default`:`pointer`};

  &:disabled {
    cursor: ${({$loading:e})=>e?`progress`:`default`};
  }
`,Ii=e.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  width: 24px;
  height: 16px;
`,Li=e.span`
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: ${G.white};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    opacity: 0.85;
  }

  animation: ${ei} 1s ease-in-out infinite;

  &:nth-child(1) { animation-delay: 0ms; }
  &:nth-child(2) { animation-delay: 160ms; }
  &:nth-child(3) { animation-delay: 320ms; }
`;function Ri({workflow:e,addons:t,docState:n,onPublish:r,isPublishing:i,isPublished:a}){let o=e.preview||[{heading:e.title,steps:[{text:`This retail workflow is ready to customize.`}]}];return(0,U.jsxs)(Ci,{children:[(0,U.jsx)(wi,{children:e.title}),(0,U.jsx)(Ti,{children:o.map(e=>{let r=e.steps?.filter(e=>!e.enhanced||t?.[e.addon]);return(0,U.jsxs)(Ei,{children:[(0,U.jsx)(Di,{children:e.heading}),e.body?(0,U.jsx)(Oi,{children:e.body}):(0,U.jsx)(ki,{children:r.map(t=>(0,U.jsxs)(ji,{$enhanced:!!t.enhanced,children:[t.text,t.documentEnhanced&&n===`ready`?(0,U.jsxs)(Pi,{children:[` `,`{Added from uploaded document crawl.}`]}):null]},`${e.heading}-${e.steps.indexOf(t)}`))})]},e.heading)})}),(0,U.jsxs)(Mi,{children:[(0,U.jsx)(Ni,{type:`button`,style:e.hideArchive?{visibility:`hidden`}:void 0,children:`Archive`}),(0,U.jsx)(Fi,{type:`button`,onClick:r,disabled:i||a,$loading:i,$inactive:a,"aria-busy":i,"aria-label":i?`Saving`:a?`Saved`:`Save`,children:i?(0,U.jsxs)(Ii,{"aria-hidden":`true`,children:[(0,U.jsx)(Li,{}),(0,U.jsx)(Li,{}),(0,U.jsx)(Li,{})]}):`Save`})]})]})}function zi({docName:e,docState:t,isDragOver:n,onPopulate:r,onClear:i,onDragOver:a,onDragLeave:o,onDrop:s}){return t===`processing`?(0,U.jsxs)(ti,{role:`status`,"aria-live":`polite`,children:[(0,U.jsxs)(ni,{"aria-hidden":`true`,children:[(0,U.jsx)(ri,{}),(0,U.jsx)(ri,{}),(0,U.jsx)(ri,{})]}),(0,U.jsx)(ii,{children:`This may take a few minutes. You can keep building out your agent.`})]}):t===`ready`?(0,U.jsxs)(ai,{children:[(0,U.jsx)(v,{"aria-hidden":`true`}),(0,U.jsx)(oi,{children:e}),(0,U.jsx)(si,{type:`button`,onClick:i,"aria-label":`Remove ${e}`,children:(0,U.jsx)(Zn,{})})]}):(0,U.jsx)($r,{type:`button`,$active:n,onClick:r,onDragOver:a,onDragLeave:o,onDrop:s,children:`Drag and drop policies here.`})}function Bi({onClose:e,onComplete:t,onDoneForNow:n}){let[r,i]=(0,I.useState)(1),[a,o]=(0,I.useState)(kr[0].id),[s,c]=(0,I.useState)({}),[l,u]=(0,I.useState)({}),[d,f]=(0,I.useState)(!1),[p,m]=(0,I.useState)([]),[h,g]=(0,I.useState)([]),[_,b]=(0,I.useState)(`workflows`),[x,C]=(0,I.useState)(!1),w=(0,I.useRef)([]),T=(0,I.useRef)(()=>{}),E=kr.find(e=>e.id===a)||kr[0],D=E.addOns||jr,O=s[a]||{},k=l[a]||`empty`,A=p.includes(a),j=h.includes(a),M=(e,t)=>u(n=>({...n,[e]:t})),N=()=>{x?t?.():e?.()};T.current=N,(0,I.useEffect)(()=>{let e=e=>{e.key===`Escape`&&T.current()};return document.addEventListener(`keydown`,e),()=>document.removeEventListener(`keydown`,e)},[]),(0,I.useEffect)(()=>()=>{w.current.forEach(e=>window.clearTimeout(e))},[]);let ee=e=>{c(t=>{let n=t[a]||{};return{...t,[a]:{...n,[e]:!n[e]}}})},P=()=>{let e=a;f(!1),M(e,`processing`);let t=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches?800:Or(Nr),n=window.setTimeout(()=>{u(t=>t[e]===`processing`?{...t,[e]:`ready`}:t)},t);w.current.push(n)};return(0,Ke.createPortal)((0,U.jsx)(Lr,{onMouseDown:N,children:_===`test`?(0,U.jsx)(Tr,{test:E.test,onClose:N,onDoneForNow:()=>{n?n():N()},onBackToWorkflow:()=>b(`workflows`),onBuildNextWorkflow:()=>{let e=a;C(!0),m(t=>t.includes(e)?t:[...t,e]);let t=kr.findIndex(t=>t.id===e);o(kr[Math.min(t+1,kr.length-1)].id),i(1),b(`workflows`)}}):(0,U.jsxs)(Rr,{role:`dialog`,"aria-labelledby":`retail-workflows-title`,onMouseDown:e=>e.stopPropagation(),children:[(0,U.jsxs)(zr,{children:[(0,U.jsx)(Br,{children:(0,U.jsxs)(Vr,{children:[(0,U.jsxs)(Hr,{children:[`Step `,r,` of 2`]}),r===1?(0,U.jsxs)(U.Fragment,{children:[(0,U.jsx)(Ur,{id:`retail-workflows-title`,children:`Give it some retail skills`}),(0,U.jsx)(Wr,{children:`Show your AI agent how to handle your most common retail requests.`}),(0,U.jsx)(Gr,{children:kr.map(e=>{let t=p.includes(e.id);return(0,U.jsxs)(Kr,{type:`button`,$selected:e.id===a,onClick:()=>{o(e.id),e.preview&&i(2)},children:[(0,U.jsx)(qr,{"aria-hidden":`true`,$added:t,children:t?(0,U.jsx)(Qn,{}):(0,U.jsx)(v,{})}),(0,U.jsxs)(Yr,{children:[(0,U.jsx)(Xr,{children:e.title}),t?(0,U.jsx)(Jr,{children:`Added`}):null]})]},e.id)})})]}):(0,U.jsxs)(U.Fragment,{children:[(0,U.jsx)(Ur,{id:`retail-workflows-title`,children:E.stepTitle||E.title}),(0,U.jsx)(Wr,{children:E.description||Ar}),(0,U.jsx)(Zr,{children:`Add your policies (optional)`}),(0,U.jsx)(Qr,{children:`Give it existing documentation so it does it your way.`}),(0,U.jsx)(zi,{docName:E.doc||Mr,docState:k,isDragOver:d,onPopulate:P,onClear:()=>{M(a,`empty`)},onDragOver:e=>{e.preventDefault(),f(!0)},onDragLeave:()=>f(!1),onDrop:e=>{e.preventDefault(),P()}}),E.hideRelatedWorkflows?null:(0,U.jsxs)(ci,{children:[(0,U.jsx)(Zr,{children:`Add related workflows (optional)`}),(0,U.jsx)(Wr,{children:`Get your AI agent to handle more.`}),D.map(e=>{let t=!!O[e.id];return(0,U.jsxs)(li,{role:`checkbox`,"aria-checked":t,tabIndex:0,onClick:()=>ee(e.id),onKeyDown:t=>{(t.key===` `||t.key===`Enter`)&&(t.preventDefault(),ee(e.id))},children:[(0,U.jsx)(ui,{$checked:t,"aria-hidden":`true`,children:t?(0,U.jsx)(y,{}):null}),(0,U.jsxs)(`span`,{children:[(0,U.jsx)(di,{children:e.title}),(0,U.jsx)(fi,{children:e.description})]})]},e.id)})]})]})]})}),(0,U.jsxs)(bi,{children:[(0,U.jsx)(xi,{type:`button`,onClick:N,"aria-label":`Close`,children:(0,U.jsx)(S,{})}),(0,U.jsx)(Si,{children:`Retail workflow`}),(0,U.jsx)(Ri,{workflow:E,addons:O,docState:k,onPublish:()=>{if(p.includes(a)||h.includes(a))return;let e=a;g(t=>t.includes(e)?t:[...t,e]);let t=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches?800:Or(Pr),n=window.setTimeout(()=>{m(t=>t.includes(e)?t:[...t,e]),g(t=>t.filter(t=>t!==e))},t);w.current.push(n)},isPublishing:j,isPublished:A})]})]}),(0,U.jsxs)(pi,{children:[(0,U.jsx)(hi,{type:`button`,onClick:N,children:`Close`}),(0,U.jsx)(mi,{children:r===1?(0,U.jsx)(gi,{type:`button`,onClick:()=>i(2),children:`Next`}):(0,U.jsxs)(U.Fragment,{children:[(0,U.jsx)(hi,{type:`button`,onClick:()=>i(1),children:`Back`}),A?(0,U.jsx)(_i,{type:`button`,onClick:()=>{C(!0),b(`test`)},children:`Test your AI agent again`}):(0,U.jsx)(Yn,{content:`Please save before testing in your AI agent.`,placement:`top`,type:`dark`,zIndex:1100,children:(0,U.jsx)(yi,{children:(0,U.jsx)(vi,{type:`button`,disabled:!0,children:`Test your AI agent again`})})})]})})]})]})}),document.body)}var Vi=(0,I.forwardRef)(({title:e,titleId:t,...n},r)=>(0,U.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:16,height:16,focusable:`false`,viewBox:`0 0 16 16`,ref:r,"aria-labelledby":t,...n,children:[e?(0,U.jsx)(`title`,{id:t,children:e}):null,(0,U.jsx)(`path`,{fill:`none`,stroke:`currentColor`,strokeLinecap:`round`,d:`M1.74 3.86c.56-.84 1.28-1.56 2.12-2.12M.65 9.51C.55 9.02.5 8.52.5 8c0-.51.05-1.01.15-1.5m3.21 7.75a7.474 7.474 0 01-2.11-2.12m7.76 3.22c-.49.1-.99.15-1.51.15-.51 0-1.02-.05-1.5-.15m7.76-3.21c-.56.84-1.28 1.56-2.12 2.12m3.21-7.76c.1.48.15.99.15 1.5s-.05 1.02-.15 1.5m-3.22-7.76c.84.56 1.57 1.28 2.13 2.12M6.5.65C6.98.55 7.49.5 8 .5s1.02.05 1.5.15`})]})),Hi=new URL(`retail-done-illustration-C1JnXxge.png`,import.meta.url).href,Ui=[`Set up support channels`,`Added automated refund workflows`,`Added order management and tracking`,`Added returns and exchanges workflows`],Wi=[`Expand knowledge base`,`Add more automated retail workflows`],Gi=i`
  from { opacity: 0; }
  to { opacity: 1; }
`,Ki=i`
  from { opacity: 0; transform: translateY(14px) scale(0.96); }
  to { opacity: 1; transform: translateY(0) scale(1); }
`,qi=e.div`
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: rgba(23, 26, 28, 0.45);
  backdrop-filter: blur(6px);
  animation: ${Gi} 0.24s ease-out both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Ji=e.div`
  display: flex;
  flex-direction: column;
  width: 1020px;
  max-width: calc(100vw - 48px);
  max-height: calc(100vh - 48px);
  background: #fff;
  border: 1px solid #dcdcda;
  border-radius: 8px;
  box-shadow: 0 20px 28px rgba(10, 13, 14, 0.16);
  overflow: hidden;
  animation: ${Ki} 0.24s cubic-bezier(0.16, 1, 0.3, 1) both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Yi=e.div`
  position: relative;
  display: flex;
  align-items: center;
  min-height: 448px;
  background: #eff9e6;
  overflow: hidden;
`,Xi=e.div`
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 410px;
  max-width: 100%;
  padding: 48px 40px;
  flex-shrink: 0;
`,Zi=e.h2`
  margin: 0;
  font-size: 22px;
  line-height: 28px;
  font-weight: 600;
  letter-spacing: 0.352px;
  color: #2f3941;
`,Qi=e.p`
  margin: 0 0 32px;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: #2f3941;
`,$i=e.ul`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
`,ea=e.li`
  display: flex;
  align-items: flex-start;
  gap: 11px;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  font-weight: ${({$done:e})=>e?600:400};
  color: #2f3941;
`,ta=e.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: #038153;
  color: #fff;

  svg {
    width: 16px;
    height: 16px;
  }
`,na=e.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 20px;
  height: 20px;
  color: #87929d;

  svg {
    width: 20px;
    height: 20px;
  }
`,ra=e.img`
  position: absolute;
  top: 52px;
  left: 400px;
  width: 590px;
  height: auto;
  pointer-events: none;
  user-select: none;

  @media (max-width: 900px) {
    display: none;
  }
`,ia=e.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 12px;
  padding: 24px 48px 24px 40px;
  background: #fff;
`,aa=e.div`
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  gap: 4px;
  max-width: 562px;
  margin-right: auto;
`,oa=e.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: #2f3941;
`,sa=e.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: #2f3941;
`,ca=e.button`
  flex-shrink: 0;
  height: 40px;
  padding: 0 16px;
  border: 1px solid #999b97;
  border-radius: 99px;
  background: #fff;
  color: #2f3130;
  font-family: inherit;
  font-size: 14px;
  font-weight: 600;
  letter-spacing: -0.154px;
  white-space: nowrap;
  cursor: pointer;

  &:hover {
    background: rgba(100, 104, 100, 0.08);
  }
`,la=e.button`
  flex-shrink: 0;
  height: 40px;
  padding: 0 16px;
  border: none;
  border-radius: 99px;
  background: #2f3130;
  color: #fff;
  font-family: inherit;
  font-size: 14px;
  font-weight: 600;
  letter-spacing: -0.154px;
  white-space: nowrap;
  cursor: pointer;

  &:hover {
    background: #1f2120;
  }
`;function ua({onSeePlans:e,onKeepExploring:t,onClose:n}){let r=(0,I.useRef)(n);return r.current=n,(0,I.useEffect)(()=>{let e=e=>{e.key===`Escape`&&r.current?.()};return document.addEventListener(`keydown`,e),()=>document.removeEventListener(`keydown`,e)},[]),(0,Ke.createPortal)((0,U.jsx)(qi,{onMouseDown:n,children:(0,U.jsxs)(Ji,{role:`dialog`,"aria-labelledby":`retail-done-title`,onMouseDown:e=>e.stopPropagation(),children:[(0,U.jsxs)(Yi,{children:[(0,U.jsxs)(Xi,{children:[(0,U.jsx)(Zi,{id:`retail-done-title`,children:`Look at that, you built an AI agent`}),(0,U.jsx)(Qi,{children:`See how quick that was? You can always change things in the Admin Center later on.`}),(0,U.jsxs)($i,{children:[Ui.map(e=>(0,U.jsxs)(ea,{$done:!0,children:[(0,U.jsx)(ta,{"aria-hidden":`true`,children:(0,U.jsx)(je,{})}),e]},e)),Wi.map(e=>(0,U.jsxs)(ea,{children:[(0,U.jsx)(na,{"aria-hidden":`true`,children:(0,U.jsx)(Vi,{})}),e]},e))]})]}),(0,U.jsx)(ra,{src:Hi,alt:``})]}),(0,U.jsxs)(ia,{children:[(0,U.jsxs)(aa,{children:[(0,U.jsx)(oa,{children:`Great progress, there’s more to see ahead`}),(0,U.jsx)(sa,{children:`Everything you’ve done is safely saved. You can go forth and explore Zendesk and when you’re ready to improve your AI agent, jumping back in will be smooth and easy.`})]}),(0,U.jsx)(ca,{type:`button`,onClick:e,children:`See plan options`}),(0,U.jsx)(la,{type:`button`,onClick:t,children:`Keep exploring Zendesk`})]})]})}),document.body)}var q=p,J={defaultFg:`#2f3941`,descFg:`#68737d`,eyebrowFg:`#646864`,cardBorder:`#dcdcda`,cardBorderSubtle:`#eae9e8`,visualBorder:`#d8dcde`,inputBorder:`#b7b7b3`,blue100:`#f3f6fb`,blue200:`#e4eaf6`,green100:`#f0f3e3`,linkFg:`#406cc4`,blue600:`#698cd3`,emphasis:`#2f3130`,successFg:`#4b7d04`,kaleBg:`#ecf9f9`,accent:`#8d59b1`,subtleBg:`#f8f9f9`},da=q.white,fa=q.white;q.white,q.white;var Y=`cubic-bezier(0.16, 1, 0.3, 1)`,pa=`cubic-bezier(0.33, 0, 0.2, 1)`,X=360,ma=720,ha=1e3,ga=216,_a=392,va=`100%`,ya=a`
  [data-v6-accordion] [data-accordion-chrome]:not([data-accordion-control]),
  [data-v6-accordion] [data-accordion-chrome]:not([data-accordion-control]):hover,
  [data-v6-accordion] [data-accordion-chrome]:not([data-accordion-control]):focus,
  [data-v6-accordion] [data-accordion-chrome]:not([data-accordion-control]):focus-visible,
  [data-v6-accordion] [data-accordion-chrome]:not([data-accordion-control]):active {
    background: transparent !important;
    background-color: transparent !important;
    box-shadow: none !important;
    outline: none !important;
  }

  [data-v6-accordion] [data-accordion-action][data-variant='primary']:hover {
    background: #1f2120 !important;
  }

  [data-v6-accordion] [data-accordion-action][data-variant='basic']:hover {
    background: rgba(47, 49, 48, 0.08) !important;
  }

  [data-v6-accordion] [data-accordion-action][data-variant='share-email']:hover {
    background: rgba(47, 49, 48, 0.04) !important;
  }

  [data-v6-accordion] [data-accordion-action][data-variant='purple-glow']:hover::before {
    opacity: 1 !important;
  }

  [data-v6-accordion] [data-accordion-action][data-variant='copilot-prompt']:hover::before {
    opacity: 1 !important;
  }
`;i`
  from {
    clip-path: inset(0 0 0 100%);
    opacity: 0.45;
  }
  to {
    clip-path: inset(0 0 0 0);
    opacity: 1;
  }
`;var ba=i`
  from {
    clip-path: inset(0 0 0 0);
    opacity: 1;
  }
  to {
    clip-path: inset(0 100% 0 0);
    opacity: 1;
  }
`,xa=i`
  from {
    opacity: 0;
    transform: translateY(-8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,Sa=560,Ca=i`
  from {
    opacity: 0;
    transform: translateX(28px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`,wa=i`
  from {
    opacity: 0;
    transform: translateX(-28px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`,Ta=i`
  from {
    opacity: 1;
    transform: translateX(0);
  }
  to {
    opacity: 0;
    transform: translateX(-28px);
  }
`,Ea=i`
  from {
    opacity: 1;
    transform: translateX(0);
  }
  to {
    opacity: 0;
    transform: translateX(28px);
  }
`,Da=i`
  from {
    opacity: 0;
    transform: scale(0.82);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
`,Oa=e.div`
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px;
  box-sizing: border-box;
  background: ${q.white};

  @media (max-width: 1024px) {
    padding: 32px;
  }

  @media (max-width: 768px) {
    padding: 24px;
  }

  @media (max-width: 480px) {
    padding: 16px;
  }
`,ka=e.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-bottom: 32px;
`,Aa=e.section`
  margin-bottom: 40px;
`,ja=e.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 16px;
`,Ma=e(C)`
  width: 18px;
  height: 18px;
  color: ${J.accent};
  flex-shrink: 0;
`,Na=e.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`,Pa=e.button`
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 40px;
  padding: 0 16px;
  border: none;
  border-radius: 99px;
  background: rgba(100, 104, 100, 0.08);
  color: ${J.emphasis};
  font-family: inherit;
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
  letter-spacing: -0.154px;
  cursor: pointer;
  overflow: hidden;
  isolation: isolate;
  transition: background-color 0.15s ease;

  /* Cursor-following purple glow, revealed on hover (defaults to pill center). */
  &::before {
    content: '';
    position: absolute;
    inset: 0;
    z-index: -1;
    border-radius: inherit;
    background: radial-gradient(
      120px circle at var(--glow-x, 50%) var(--glow-y, 50%),
      rgba(141, 89, 177, 0.32),
      rgba(169, 192, 240, 0.16) 45%,
      rgba(141, 89, 177, 0) 70%
    );
    opacity: 0;
    transition: opacity 0.2s ease;
    pointer-events: none;
  }

  &:hover {
    background: rgba(100, 104, 100, 0.14);
  }

  &:hover::before {
    opacity: 1;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;

    &::before {
      transition: none;
    }
  }
`;function Fa(){return e=>{let t=e.currentTarget.getBoundingClientRect(),n=(e.clientX-t.left)/t.width*100,r=(e.clientY-t.top)/t.height*100;e.currentTarget.style.setProperty(`--glow-x`,`${n}%`),e.currentTarget.style.setProperty(`--glow-y`,`${r}%`)}}function Ia({children:e}){let t=Fa();return(0,U.jsx)(Pa,{type:`button`,onMouseMove:t,children:e})}var La=e.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 16px;
  height: 16px;
  flex-shrink: 0;
  color: ${J.accent};

  svg {
    width: 16px;
    height: 16px;
  }
`;function Ra({children:e,icon:t,...n}){let r=Fa();return(0,U.jsxs)(Pa,{type:`button`,onMouseMove:r,...n,children:[t&&(0,U.jsx)(La,{children:(0,U.jsx)(t,{"aria-hidden":`true`})}),e]})}var za=e.button`
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 40px;
  padding: 0 16px;
  border: none;
  border-radius: 99px;
  background: rgba(141, 89, 177, 0.96);
  color: ${q.white};
  font-family: inherit;
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
  letter-spacing: -0.154px;
  cursor: pointer;
  overflow: hidden;
  isolation: isolate;
  transition: background-color 0.15s ease;

  svg {
    width: 16px;
    height: 16px;
    flex-shrink: 0;
  }

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    z-index: -1;
    border-radius: inherit;
    background: radial-gradient(
      120px circle at var(--glow-x, 50%) var(--glow-y, 50%),
      rgba(255, 255, 255, 0.32),
      rgba(169, 192, 240, 0.22) 45%,
      rgba(141, 89, 177, 0) 70%
    );
    opacity: 0;
    transition: opacity 0.2s ease;
    pointer-events: none;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;

    &::before {
      transition: none;
    }
  }
`;function Ba({children:e,icon:t,...n}){return(0,U.jsxs)(za,{type:`button`,onMouseMove:e=>{let t=e.currentTarget.getBoundingClientRect(),n=(e.clientX-t.left)/t.width*100,r=(e.clientY-t.top)/t.height*100;e.currentTarget.style.setProperty(`--glow-x`,`${n}%`),e.currentTarget.style.setProperty(`--glow-y`,`${r}%`)},...n,children:[t&&(0,U.jsx)(t,{"aria-hidden":`true`}),e]})}var Va=e.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  margin-bottom: 20px;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }
`,Ha=e.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`,Ua=e.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8px;
  flex-shrink: 0;

  @media (max-width: 768px) {
    align-items: flex-start;
    width: 100%;
  }
`,Wa=e.div`
  width: 300px;
  height: 12px;
  background: rgba(100, 104, 100, 0.16);
  border-radius: 6px;
  overflow: hidden;

  @media (max-width: 768px) {
    width: 100%;
    max-width: 300px;
  }
`,Ga=e.div`
  height: 100%;
  background: ${J.successFg};
  border-radius: 6px;
  transition: width 0.4s cubic-bezier(0.16, 1, 0.3, 1);

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,Ka=e(P)`
  && {
    margin: 0;
    color: ${J.descFg};
    font-size: 12px;
    line-height: 16px;
    letter-spacing: -0.0004px;
    white-space: nowrap;
  }
`,qa=e.div`
  display: flex;
  align-items: stretch;
  gap: 0;
  width: 100%;
  background: ${q.white};
  border-radius: 16px;
  /* Allow AI glow blobs to extend past the left card edge. */
  overflow: visible;

  @media (max-width: 1024px) {
    flex-direction: column;
  }
`,Ja=e.div`
  position: relative;
  flex: 1 1 0;
  min-width: 0;
  display: flex;
  flex-direction: column;
  border: 1px solid ${J.cardBorder};
  border-right: none;
  border-radius: 16px 0 0 16px;
  background: ${q.white};
  /* Glow sits at the left edge; don't clip horizontally. */
  overflow-x: visible;
  overflow-y: hidden;

  @media (max-width: 1024px) {
    border-radius: 16px 16px 0 0;
    border-right: 1px solid ${J.cardBorder};
    border-bottom: none;
  }
`,Ya=e.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  min-width: 0;
  position: relative;
`,Xa=e.div`
  position: absolute;
  left: 0;
  width: ${va};
  top: ${({$top:e})=>e}px;
  height: ${({$height:e})=>e}px;
  background: ${({$done:e,$wiping:t})=>e&&!t?fa:da};
  pointer-events: none;
  z-index: 0;
  transition:
    top ${X}ms ${Y},
    height ${X}ms ${Y};

  ${({$wiping:e})=>e&&n`
      animation: ${ba} ${ma}ms ${pa} forwards;
    `}

  @media (max-width: 1024px) {
    width: 100%;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
    animation: none !important;
  }
`,Za=e.div`
  display: flex;
  flex-direction: column;
  gap: ${({$open:e})=>e?`32px`:`0`};
  position: relative;
  overflow: visible;
  padding: ${({$open:e})=>e?`24px 20px 32px`:`20px`};
  min-height: ${({$open:e})=>`auto`};
  box-sizing: border-box;
  justify-content: ${({$open:e})=>e?`flex-start`:`center`};
  border-bottom: 1px solid
    ${({$open:e})=>e?J.inputBorder:J.cardBorder};
  background: transparent;

  /* Row fill sits below card-level AI glow overlay. */
  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background: ${q.white};
    z-index: 0;
    pointer-events: none;
  }

  & > * {
    position: relative;
    z-index: 2;
  }

  opacity: ${({$hidden:e})=>+!e};

  &:last-child {
    border-bottom: none;
  }

  @media (max-width: 480px) {
    padding: 16px;
    min-height: auto;
  }
`,Qa=e.div`
  position: absolute;
  left: 0;
  top: ${({$top:e,$height:t})=>e+t/2}px;
  transform: translate(-50%, -50%);
  width: ${ga}px;
  height: ${ga}px;
  pointer-events: none;
  z-index: 1;
  opacity: 1;

  img {
    display: block;
    width: 100%;
    height: 100%;
    max-width: none;
  }
`,$a=e.button`
  display: inline-flex;
  align-items: center;
  padding: 0;
  margin: 0;
  border: none;
  background: transparent;
  color: ${J.linkFg};
  font-family: inherit;
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
  letter-spacing: -0.154px;
  text-decoration: underline;
  text-underline-offset: 2px;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;

  &:hover {
    color: #305aa8;
  }
`,eo=e.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  width: 100%;
  padding-left: 52px;
  box-sizing: border-box;
  animation: ${xa} ${X}ms ${Y} both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,to=e.div`
  display: grid;
  grid-template-rows: ${({$open:e})=>e?`1fr`:`0fr`};
  transition: grid-template-rows ${X}ms ${Y};

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,no=e.div`
  overflow: hidden;
  min-height: 0;
  display: flex;
  flex-direction: column;
  gap: 32px;
`,ro=e.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  width: 100%;
  padding-left: 52px;
  box-sizing: border-box;
  animation: ${xa} ${X}ms ${Y} both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,io=e.span`
  display: inline-flex;
  transition: transform ${X}ms ${Y};
  transform: rotate(${({$open:e})=>e?`180deg`:`0deg`});

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,ao=e.div`
  display: flex;
  flex-direction: row;
  align-items: ${({$open:e})=>e?`flex-start`:`center`};
  gap: 12px;
  width: 100%;

  ${({$interactive:e})=>e&&n`
      cursor: pointer;
      -webkit-tap-highlight-color: transparent;
    `}
`,oo=e.div`
  display: flex;
  flex: 1 1 0;
  flex-direction: column;
  gap: 0;
  min-width: 0;
  max-width: 690px;
  padding-top: ${({$open:e})=>e?`8px`:`0`};
  pointer-events: none;
  justify-content: center;
`,so=e.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  min-width: 40px;
  min-height: 40px;
  padding: 0;
  border: none;
  border-radius: 99px;
  background: transparent;
  cursor: pointer;
  flex-shrink: 0;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 0.15s ease;

  svg {
    width: 20px;
    height: 20px;
    color: ${({$done:e})=>e?J.successFg:q.grey[600]};
  }

  ${({$done:e})=>e&&n`
      animation: ${Da} 0.32s ${Y} both;
    `}

  &:hover {
    background: rgba(47, 49, 48, 0.08);
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    transition: none;
  }
`,co=e.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  min-width: 40px;
  min-height: 40px;
  margin-left: auto;
  flex-shrink: 0;
  padding: 0;
  border: none;
  border-radius: 99px;
  background: transparent;
  color: ${q.grey[600]};
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 0.15s ease;

  svg {
    width: 16px;
    height: 16px;
  }

  &:hover {
    background: rgba(10, 13, 14, 0.06);
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,lo=e.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: 40px;
  padding: 0 20px;
  border: none;
  border-radius: 99px;
  font-family: inherit;
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
  letter-spacing: -0.154px;
  cursor: pointer;
  transition: background-color 0.15s ease, color 0.15s ease, box-shadow 0.15s ease;

  svg {
    width: 16px;
    height: 16px;
    flex-shrink: 0;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,uo=e(lo)`
  height: 40px;
  padding: 10px 16px;
  background: ${J.emphasis};
  color: ${q.white};
`,fo=e(lo)`
  background: transparent;
  color: ${J.emphasis};
`,po=e.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 40px;
  padding: 10px 16px;
  border: none;
  border-radius: 99px;
  background: ${q.white};
  cursor: pointer;
  font-family: inherit;
  transition: background-color 0.15s ease;

  svg {
    width: 16px;
    height: 16px;
    flex-shrink: 0;
    color: ${J.emphasis};
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,mo=e.span`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  text-align: left;
`,ho=e.span`
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${J.emphasis};
  white-space: nowrap;
`,go=e.span`
  font-size: 12px;
  font-weight: 400;
  line-height: 16px;
  letter-spacing: -0.0004px;
  color: ${J.eyebrowFg};
  white-space: nowrap;
`,_o=i`
  from {
    opacity: 0;
    transform: translateX(16px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`,vo=i`
  from {
    opacity: 1;
    transform: translateX(0);
  }
  to {
    opacity: 0;
    transform: translateX(16px);
  }
`,yo=e.div`
  position: fixed;
  top: 24px;
  right: 24px;
  z-index: 10000;
  display: flex;
  align-items: flex-start;
  gap: 8px;
  width: min(360px, calc(100vw - 48px));
  padding: 16px 40px 16px 12px;
  border: 1px solid #dcdcda;
  border-radius: 16px;
  background: ${q.white};
  box-shadow: 0 16px 12px rgba(12, 12, 13, 0.16);
  animation: ${({$closing:e})=>e?n`
          ${vo} 0.22s ease-in both
        `:n`
          ${_o} 0.3s cubic-bezier(0.16, 1, 0.3, 1) both
        `};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,bo=e.span`
  display: inline-flex;
  flex-shrink: 0;
  color: ${J.successFg};

  svg {
    width: 20px;
    height: 20px;
  }
`,xo=e.div`
  flex: 1 1 0;
  min-width: 0;
`,So=e.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${J.successFg};
`,Co=e.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 400;
  letter-spacing: -0.154px;
  color: ${J.emphasis};
`,wo=e.button`
  position: absolute;
  top: 7px;
  right: 7px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  padding: 0;
  border: none;
  border-radius: 8px;
  background: transparent;
  color: ${q.grey[600]};
  cursor: pointer;
  transition: background-color 0.15s ease;

  &:hover {
    background: rgba(100, 104, 100, 0.1);
  }

  svg {
    width: 14px;
    height: 14px;
  }
`,To=3200,Eo=220;function Do({onDismiss:e}){let[t,n]=(0,I.useState)(!1);return(0,I.useEffect)(()=>{let e=window.setTimeout(()=>n(!0),To);return()=>window.clearTimeout(e)},[]),(0,I.useEffect)(()=>{if(!t)return;let n=window.setTimeout(e,Eo);return()=>window.clearTimeout(n)},[t,e]),(0,U.jsxs)(yo,{$closing:t,role:`status`,"aria-live":`polite`,children:[(0,U.jsx)(bo,{"aria-hidden":`true`,children:(0,U.jsx)(b,{})}),(0,U.jsxs)(xo,{children:[(0,U.jsx)(So,{children:`Copied email to clipboard`}),(0,U.jsx)(Co,{children:`Send an email to see how your support is shaping up`})]}),(0,U.jsx)(wo,{type:`button`,"aria-label":`Dismiss`,onClick:()=>n(!0),children:(0,U.jsx)(S,{})})]})}var Oo={primary:uo,basic:fo};function ko(e){let t={"data-accordion-action":!0,"data-variant":e.variant};if(e.variant===`purple-glow`)return(0,U.jsx)(Ba,{icon:e.icon,...t,children:e.label},e.label);if(e.variant===`copilot-prompt`)return(0,U.jsx)(Ra,{icon:e.icon,...t,children:e.label},e.label);if(e.variant===`share-email`)return(0,U.jsxs)(po,{type:`button`,onClick:e.onClick,...t,children:[(0,U.jsx)(Se,{"aria-hidden":`true`}),(0,U.jsxs)(mo,{children:[(0,U.jsx)(ho,{children:e.label}),(0,U.jsx)(go,{children:e.sublabel})]})]},e.label);let n=Oo[e.variant];if(!n)return null;let r=e.icon,i=e.iconEnd;return(0,U.jsxs)(n,{type:`button`,onClick:e.onClick,...t,children:[r&&(0,U.jsx)(r,{"aria-hidden":`true`}),e.label,i&&(0,U.jsx)(i,{"aria-hidden":`true`})]},e.label)}function Ao(e){let t=e.find(e=>e.column===`admin`),n=e.find(e=>e.column===`team`);return(0,U.jsxs)(Mo,{children:[t&&(0,U.jsxs)(No,{children:[(0,U.jsx)(Po,{children:`For admins like you`}),ko(t)]}),n&&(0,U.jsxs)(No,{children:[(0,U.jsx)(Po,{children:`For your team`}),ko(n)]})]})}var jo=(0,I.forwardRef)(function({taskId:e,open:t,done:n,wiping:r,hidden:i=!1,title:a,description:o,actions:s=[],actionsLayout:c,onToggle:l,onToggleDone:u},d){let f=e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),l())},p=(e,t)=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),t(e))},m=(0,U.jsxs)(oo,{"data-accordion-chrome":!0,$open:t,children:[t?(0,U.jsx)(se,{isBold:!0,style:{margin:0,color:`#293239`,fontSize:`18px`,lineHeight:`24px`,letterSpacing:`-0.45px`},children:a}):(0,U.jsx)(D,{style:{margin:0,color:J.eyebrowFg,fontWeight:400,fontSize:`14px`,lineHeight:`20px`,letterSpacing:`-0.154px`},children:a}),t&&(0,U.jsx)(P,{style:{margin:0,color:J.descFg,fontSize:`14px`,lineHeight:`20px`,letterSpacing:`-0.154px`},children:o})]});return(0,U.jsxs)(Za,{ref:d,"data-v6-accordion-item":!0,"data-task-id":e,$open:t,$done:n,$wiping:r,$hidden:i,children:[(0,U.jsxs)(ao,{"data-accordion-chrome":!0,$open:t,$interactive:!t,role:t?void 0:`button`,tabIndex:t?void 0:0,onClick:t?void 0:l,onKeyDown:t?void 0:f,"aria-expanded":t?void 0:!1,children:[(0,U.jsx)(so,{"data-accordion-control":!0,$done:n,role:`button`,tabIndex:0,onClick:e=>{e.stopPropagation(),n?t?u(e):l():u(e)},onKeyDown:e=>p(e,e=>{n?t?u(e):l():u(e)}),"aria-label":n?t?`Mark as not done`:`Expand`:`Mark as done`,children:n?(0,U.jsx)(pe,{"aria-hidden":`true`}):(0,U.jsx)(we,{"aria-hidden":`true`})}),m,(0,U.jsx)(co,{"data-accordion-control":!0,role:`button`,tabIndex:0,onClick:e=>{e.stopPropagation(),l()},onKeyDown:e=>p(e,()=>l()),"aria-expanded":t,"aria-label":t?`Collapse`:`Expand`,children:(0,U.jsx)(io,{$open:t,"aria-hidden":`true`,children:(0,U.jsx)(k,{})})})]}),(0,U.jsx)(to,{$open:t,children:(0,U.jsxs)(no,{children:[t&&s.length>0&&(0,U.jsx)(ro,{children:c===`copilot-columns`?Ao(s):s.map(e=>ko(e))}),t&&(0,U.jsx)(eo,{children:(0,U.jsx)($a,{type:`button`,onClick:u,children:n?`Mark as not done`:`Mark as done`})})]})})]})}),Mo=e.div`
  display: flex;
  flex-wrap: wrap;
  gap: 32px;
  align-items: flex-start;
  width: 100%;
`,No=e.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: flex-start;
`,Po=e.span`
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${J.emphasis};
`,Fo=e.div`
  position: relative;
  flex: 0 0 ${_a}px;
  width: ${_a}px;
  min-width: ${_a}px;
  align-self: stretch;
  padding: 0;
  box-sizing: border-box;
  border: 1px solid ${J.visualBorder};
  border-left: none;
  border-radius: 0 16px 16px 0;
  overflow: hidden;

  @media (max-width: 1024px) {
    flex: none;
    width: 100%;
    min-width: 0;
    border-radius: 0 0 16px 16px;
    border-left: 1px solid ${J.visualBorder};
    border-top: none;
    min-height: 280px;
  }

  @media (max-width: 640px) {
    display: none;
  }
`,Io=e.div`
  position: absolute;
  inset: 0;
  background: ${({$color:e})=>e};
  transition: ${({$animate:e})=>e?`background-color ${Sa}ms ${Y}`:`none`};

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,Lo=e.div`
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  min-height: 200px;
`,Ro=e.img`
  position: ${({$layered:e})=>e?`absolute`:`relative`};
  display: block;
  max-height: 100%;
  max-width: ${({$idleVisual:e,$copilotVisual:t,$knowledgeVisual:n})=>e?`min(100%, 300px)`:t?`228px`:n?`200px`:`250px`};
  width: auto;
  height: auto;
  object-fit: contain;
  pointer-events: none;
  animation: ${({$animation:e})=>e?n`${e} ${X}ms ${Y} both`:`none`};

  @media (max-width: 1024px) {
    max-width: min(420px, 100%);
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;function zo(e,t){return e&&t?J.green100:J.blue200}var Bo=[`What can admin copilot do?`,`Help me get started`,`Show me examples`],Vo={"ai-agent":E,knowledge:le,"retail-workflows":A,copilot:Oe,default:Ee},Ho={"ai-agent":oe,knowledge:ee,"retail-workflows":O,copilot:`Copilot knowledge illustration`},Uo=`support@joescoffee.zendesk.com`;function Wo(e){return e?[{label:`Ask AI agent customer questions`,icon:Te,variant:`primary`}]:[{label:`Create an AI agent`,icon:Te,variant:`primary`}]}function Go(e){return e?`Ask your AI agent a few questions and see how it handles them.`:`Deliver instant, 24/7 answers to common requests. Get started in a few clicks—no training or scripting needed.`}function Ko(e){return e?`Your AI agent can handle retail requests from start to finish.`:`Show your AI agent how to handle returns, orders, deliveries, and more.`}function qo(e,t=!1){return e.id===`ai-agent`?Go(t):e.id===`retail-workflows`?Ko(t):e.description}var Z=[{id:`ai-agent`,title:`Let AI take the easy ones`,description:`Deliver instant, 24/7 answers to common requests. Get started in a few clicks—no training or scripting needed.`,actions:[{label:`Create an AI agent`,icon:Te,variant:`primary`}]},{id:`knowledge`,title:`Power your AI agent`,description:`The more content you add, the more your AI agent can answer.`,actions:[{label:`Review knowledge`,icon:Ce,variant:`primary`},{label:`Add knowledge`,variant:`basic`}]},{id:`retail-workflows`,title:`Give it some retail skills`,description:`Show your AI agent how to handle returns, orders, deliveries, and more.`,actions:[{label:`Add retail workflows`,icon:Xn,variant:`primary`}]},{id:`ticket`,title:`Try a real ticket`,description:`Bring in a customer email and see how it works in Zendesk.`,actions:[{label:`Connect external email`,icon:be,variant:`primary`},{label:`Share support email`,sublabel:Uo,variant:`share-email`}]},{id:`team`,title:`Bring in your team`,description:`Invite your teammates to jump in and try it for themselves.`,actions:[{label:`Invite team`,icon:xe,variant:`primary`}]}],Jo=Z.length;function Yo(e){return e?Z.findIndex(t=>t.id===e):-1}function Xo(e){return e===`knowledge`}function Zo(e){return e===`copilot`}var Qo=`idle`;function $o(e,t){return e&&t?t:Qo}function es(e){return e===Qo?De:Vo[e]||Vo.default}function ts(e,t){let n=es(e);return e!==`retail-workflows`||!n||!t?n:`${n}${n.includes(`?`)?`&`:`?`}play=${t}`}function ns(e,t){if(!e)return{openRowGradient:null,aiGlowOpen:null};let n=e.getBoundingClientRect(),r=null,i=null;if(t){let a=e.querySelector(`[data-v6-accordion-item][data-task-id="${t}"]`);if(a){let e=a.getBoundingClientRect(),t=e.top-n.top,o=e.height;r={top:t,height:o},i={top:t,height:o}}}return{openRowGradient:r,aiGlowOpen:i}}function rs({aiGlowOpen:e,openRowDone:t}){return e?(0,U.jsx)(Qa,{$top:e.top,$height:e.height,"aria-hidden":`true`,children:(0,U.jsx)(`img`,{src:t?ke:Ae,alt:``})}):null}function is({taskId:e,active:t,done:n}){let r=$o(t,e),i=(0,I.useRef)(r),a=(0,I.useRef)(!0),o=(0,I.useRef)(+(r===`retail-workflows`)),s=(0,I.useRef)(r);r===`retail-workflows`&&s.current!==r&&(o.current+=1),s.current=r;let[c,l]=(0,I.useState)(!1),[u,d]=(0,I.useState)({outgoingVisualKey:null,incomingVisualKey:r,direction:1,animateEnter:!1});(0,I.useEffect)(()=>{l(!0)},[]),(0,I.useLayoutEffect)(()=>{if(a.current){a.current=!1,i.current=r;return}let e=i.current;if(e===r)return;let t=Yo(e===Qo?null:e),n=Yo(r===Qo?null:r),o=1;t<0&&n>=0?o=1:n<0&&t>=0?o=-1:n>t?o=1:n<t&&(o=-1),d({outgoingVisualKey:e||null,incomingVisualKey:r,direction:o,animateEnter:e===Qo});let s=window.setTimeout(()=>{d({outgoingVisualKey:null,incomingVisualKey:r,direction:1,animateEnter:!1}),i.current=r},X);return()=>window.clearTimeout(s)},[r]);let f=zo(t,n),p=u.incomingVisualKey??r,m=p===Qo,h=Xo(p),g=Zo(p),_=u.direction>0?Ca:wa,v=u.direction>0?Ta:Ea;return(0,U.jsxs)(Fo,{"aria-hidden":`true`,children:[(0,U.jsx)(Io,{$color:f,$animate:c}),(0,U.jsxs)(Lo,{children:[u.outgoingVisualKey&&(0,U.jsx)(Ro,{$layered:!0,$idleVisual:u.outgoingVisualKey===Qo,$copilotVisual:Zo(u.outgoingVisualKey),$knowledgeVisual:Xo(u.outgoingVisualKey),$animation:v,src:ts(u.outgoingVisualKey,o.current),alt:``},u.outgoingVisualKey),p&&(0,U.jsx)(Ro,{$layered:!!u.outgoingVisualKey,$idleVisual:m,$copilotVisual:g,$knowledgeVisual:h,$animation:u.outgoingVisualKey||u.animateEnter?_:void 0,src:ts(p,o.current),alt:m?``:Ho[p]??``},p===`retail-workflows`?`${p}-${o.current}`:p)]})]})}function as(){let e=Z[0];return(0,U.jsx)(jo,{taskId:e.id,open:!1,done:!0,wiping:!1,title:e.title,description:qo(e,!0),actions:[],onToggle:()=>{},onToggleDone:()=>{}})}function os({dropInKey:e=0,topSectionReady:t=!0,firstSlotRef:n,welcomeActive:r=!1}){let i=e>(0,I.useRef)(e).current,a=r&&!i,[o,s]=(0,I.useState)(()=>r?null:Z[0].id),[c,l]=(0,I.useState)({}),[u,d]=(0,I.useState)(null),[f,p]=(0,I.useState)(null),[m,h]=(0,I.useState)(!1),g=(0,I.useRef)(c),_=(0,I.useRef)(0),v=(0,I.useRef)(null),[y,b]=(0,I.useState)(null),[S,C]=(0,I.useState)(null),w=(0,I.useCallback)(e=>e===`ai-agent`?i||!!c[`ai-agent`]:!!c[e],[i,c]),E=(0,I.useCallback)(()=>{let e=v.current,{openRowGradient:t,aiGlowOpen:n}=ns(e,o);b(t),C(n)},[o]);(0,I.useEffect)(()=>{g.current=c},[c]),(0,I.useEffect)(()=>()=>window.clearTimeout(_.current),[]),(0,I.useEffect)(()=>{if(!u)return;let e=window.setTimeout(()=>d(null),ma);return()=>window.clearTimeout(e)},[u]),(0,I.useEffect)(()=>{i&&t&&(l(e=>({...e,"ai-agent":!0})),s(`knowledge`))},[i,t]);let O=o?w(o):!1,k=e=>{s(t=>t===e?null:e)},A=(0,I.useCallback)(e=>{g.current[e]||(s(e),d(e),l(t=>({...t,[e]:!0})),window.clearTimeout(_.current),_.current=window.setTimeout(()=>{let t=g.current,n=Z.findIndex(t=>t.id===e),r=[...Z.slice(n+1),...Z.slice(0,n)].find(e=>!t[e.id]);r&&s(r.id)},ha))},[]),N=(e,t)=>{t.stopPropagation(),c[e]?(window.clearTimeout(_.current),d(null),l(t=>({...t,[e]:!1})),s(e)):A(e)},ee=()=>p(null),P=()=>{p(null),A(`retail-workflows`)},te=()=>{p(null),ce(!0)},ne=Z.reduce((e,t)=>t.id===`ai-agent`?e+(i||c[`ai-agent`]?1:0):e+ +!!c[t.id],0),re=ne===Jo,[ie,ae]=(0,I.useState)(!1),[oe,ce]=(0,I.useState)(!1),[le,pe]=(0,I.useState)(null),[me,he]=(0,I.useState)(!1),[ge,F]=(0,I.useState)(!1),_e=(0,I.useRef)(!1);(0,I.useEffect)(()=>{re&&!_e.current&&(_e.current=!0,ae(!0))},[re]);let ve=(0,I.useCallback)(()=>{ae(!1),pe(`success`),he(!0)},[]),ye=(0,I.useCallback)(()=>{ce(!1),pe(`retail`),he(!0)},[]),be=(0,I.useCallback)(()=>{ce(!1),A(`retail-workflows`)},[A]),xe=(0,I.useCallback)(()=>{ae(!1),F(!0)},[]),Se=(0,I.useCallback)(()=>{he(!1),le===`retail`?ce(!0):ae(!0),pe(null)},[le]),Ce=(0,I.useCallback)(()=>{he(!1),F(!0)},[]);(0,I.useLayoutEffect)(()=>{E();let e=v.current;if(!e)return;let t=o?e.querySelector(`[data-v6-accordion-item][data-task-id="${o}"]`):null,n=new ResizeObserver(E);return n.observe(e),t&&n.observe(t),window.addEventListener(`resize`,E),()=>{n.disconnect(),window.removeEventListener(`resize`,E)}},[o,E,i,t,u,c]);let we=(0,I.useCallback)(async()=>{try{await navigator.clipboard.writeText(Uo)}catch{let e=document.createElement(`textarea`);e.value=Uo,e.setAttribute(`readonly`,``),e.style.position=`fixed`,e.style.opacity=`0`,document.body.appendChild(e),e.select(),document.execCommand(`copy`),document.body.removeChild(e)}h(!0)},[]),Te=(0,I.useCallback)(()=>h(!1),[]),Ee=(e,t=!1)=>(e.id===`ai-agent`?Wo(t):e.actions).map(t=>e.id===`ai-agent`&&(t.label===`Create an AI agent`||t.label===`Ask AI agent customer questions`)?{...t,onClick:()=>p(`ask-agent`)}:e.id===`knowledge`&&t.label===`Add knowledge`?{...t,onClick:()=>p(`add`)}:e.id===`knowledge`&&t.label===`Review knowledge`?{...t,onClick:()=>p(`articles`)}:e.id===`retail-workflows`&&t.label===`Add retail workflows`?{...t,onClick:()=>p(`retail-workflows`)}:e.id===`ticket`&&t.label===`Connect external email`?{...t,onClick:()=>p(`connect-email`)}:e.id===`ticket`&&t.variant===`share-email`?{...t,onClick:we}:e.id===`team`&&t.label===`Invite team`?{...t,onClick:()=>p(`invite-team`)}:t),De=e=>{let s=e.id===`ai-agent`;if(s&&r&&!i)return(0,U.jsx)(jo,{taskId:e.id,open:o===e.id,done:!1,wiping:!1,title:e.title,description:qo(e,!1),actions:Ee(e,!1),actionsLayout:e.layout,onToggle:()=>k(e.id),onToggleDone:t=>N(e.id,t)},e.id);if(s&&i)return(0,U.jsx)(jo,{taskId:e.id,ref:n,hidden:!t,open:o===e.id,done:!0,wiping:!1,title:e.title,description:qo(e,!0),actions:Ee(e,!0),actionsLayout:e.layout,onToggle:()=>k(e.id),onToggleDone:t=>N(e.id,t)},e.id);let l=!a&&o===e.id,d=e.id===`ai-agent`?w(`ai-agent`):!!c[e.id];return(0,U.jsx)(jo,{taskId:e.id,open:l,done:d,wiping:u===e.id,title:e.title,description:qo(e,d),actions:Ee(e,d),actionsLayout:e.layout,onToggle:()=>k(e.id),onToggleDone:t=>N(e.id,t)},e.id)},Oe=a&&o===`ai-agent`,ke=Oe?`ai-agent`:o,Ae=Oe||!a&&!!o,je=Oe?!1:ke?w(ke):!1;return ge?(0,U.jsx)(zs,{}):(0,U.jsxs)(Oa,{"aria-label":`Launchpad`,children:[(0,U.jsx)(ya,{}),(0,U.jsx)(us,{}),(0,U.jsx)(ds,{}),(0,U.jsxs)(`section`,{children:[(0,U.jsxs)(Va,{children:[(0,U.jsxs)(Ha,{children:[(0,U.jsx)(se,{tag:`h2`,style:{margin:0,color:J.defaultFg},children:`Set up your trial essentials`}),(0,U.jsx)(D,{style:{margin:0,color:J.descFg},children:`Your trial is taking shape with content pulled from your website. Keep going to see what Zendesk can do.            `})]}),(0,U.jsxs)(Ua,{children:[(0,U.jsxs)(Ka,{children:[ne,` of `,Jo,` completed`]}),(0,U.jsx)(Wa,{children:(0,U.jsx)(Ga,{style:{width:`${ne/Jo*100}%`}})})]})]}),(0,U.jsxs)(qa,{children:[(0,U.jsxs)(Ja,{ref:v,children:[(0,U.jsx)(rs,{aiGlowOpen:S,openRowDone:O}),y&&u===o&&(0,U.jsx)(Xa,{$top:y.top,$height:y.height,$done:!1,$wiping:!0,"aria-hidden":`true`}),(0,U.jsx)(Ya,{"data-v6-accordion":!0,children:Z.map(e=>De(e))})]}),(0,U.jsx)(is,{taskId:ke,active:Ae,done:je})]})]}),f===`articles`&&(0,U.jsx)(de,{variant:`knowledge`,includeCrawlerFirst:!0,onClose:()=>p(null),onResolved:()=>p(null)}),f===`add`&&(0,U.jsx)(M,{onClose:()=>p(null)}),f===`retail-workflows`&&(0,U.jsx)(Bi,{onClose:ee,onComplete:P,onDoneForNow:te}),f===`ask-agent`&&(0,U.jsx)(j,{onClose:()=>p(null)}),f===`connect-email`&&(0,U.jsx)(ue,{onClose:()=>p(null)}),f===`invite-team`&&(0,U.jsx)(fe,{onClose:()=>p(null)}),oe&&!me&&(0,U.jsx)(ua,{onSeePlans:ye,onKeepExploring:be,onClose:()=>ce(!1)}),ie&&!me&&(0,U.jsx)(x,{onSeePlans:ve,onKeepExploring:xe,onClose:()=>ae(!1)}),me&&(0,U.jsx)(T,{onNotNow:Ce,onClose:Se}),m&&(0,Ke.createPortal)((0,U.jsx)(Do,{onDismiss:Te}),document.body)]})}var ss=()=>Object.fromEntries(Z.map(e=>[e.id,!0]));function cs(){let[e,t]=(0,I.useState)(null),[n,r]=(0,I.useState)(ss),[i,a]=(0,I.useState)(null),[o,s]=(0,I.useState)(null),[c,l]=(0,I.useState)(!1),u=(0,I.useRef)(null),[d,f]=(0,I.useState)(null),[p,m]=(0,I.useState)(null),h=(0,I.useCallback)(()=>{let t=u.current,{openRowGradient:n,aiGlowOpen:r}=ns(t,e);f(n),m(r)},[e]),g=e?!!n[e]:!1;(0,I.useEffect)(()=>{if(!i)return;let e=window.setTimeout(()=>a(null),ma);return()=>window.clearTimeout(e)},[i]),(0,I.useLayoutEffect)(()=>{h();let t=u.current;if(!t)return;let n=e?t.querySelector(`[data-v6-accordion-item][data-task-id="${e}"]`):null,r=new ResizeObserver(h);return r.observe(t),n&&r.observe(n),window.addEventListener(`resize`,h),()=>{r.disconnect(),window.removeEventListener(`resize`,h)}},[e,h,i,n]);let _=e=>{t(t=>t===e?null:e)},v=(e,i)=>{i.stopPropagation(),n[e]?(a(null),r(t=>({...t,[e]:!1})),t(e)):(a(e),r(t=>({...t,[e]:!0})))},y=(0,I.useCallback)(async()=>{try{await navigator.clipboard.writeText(Uo)}catch{let e=document.createElement(`textarea`);e.value=Uo,e.setAttribute(`readonly`,``),e.style.position=`fixed`,e.style.opacity=`0`,document.body.appendChild(e),e.select(),document.execCommand(`copy`),document.body.removeChild(e)}l(!0)},[]),b=(0,I.useCallback)(()=>l(!1),[]),x=(e,t=!1)=>(e.id===`ai-agent`?Wo(t):e.actions).map(t=>e.id===`ai-agent`&&(t.label===`Create an AI agent`||t.label===`Ask AI agent customer questions`)?{...t,onClick:()=>s(`ask-agent`)}:e.id===`knowledge`&&t.label===`Add knowledge`?{...t,onClick:()=>s(`add`)}:e.id===`knowledge`&&t.label===`Review knowledge`?{...t,onClick:()=>s(`articles`)}:e.id===`retail-workflows`&&t.label===`Add retail workflows`?{...t,onClick:()=>s(`retail-workflows`)}:e.id===`ticket`&&t.label===`Connect external email`?{...t,onClick:()=>s(`connect-email`)}:e.id===`ticket`&&t.variant===`share-email`?{...t,onClick:y}:e.id===`team`&&t.label===`Invite team`?{...t,onClick:()=>s(`invite-team`)}:t);return(0,U.jsxs)(U.Fragment,{children:[(0,U.jsx)(ya,{}),(0,U.jsxs)(qa,{children:[(0,U.jsxs)(Ja,{ref:u,children:[(0,U.jsx)(rs,{aiGlowOpen:p,openRowDone:g}),d&&i===e&&(0,U.jsx)(Xa,{$top:d.top,$height:d.height,$done:!1,$wiping:!0,"aria-hidden":`true`}),(0,U.jsx)(Ya,{"data-v6-accordion":!0,children:Z.map(t=>{let r=!!n[t.id];return(0,U.jsx)(jo,{taskId:t.id,open:e===t.id,done:r,wiping:i===t.id,title:t.title,description:qo(t,r),actions:x(t,r),actionsLayout:t.layout,onToggle:()=>_(t.id),onToggleDone:e=>v(t.id,e)},t.id)})})]}),(0,U.jsx)(is,{taskId:e,active:!!e,done:e?!!n[e]:!1})]}),o===`articles`&&(0,U.jsx)(de,{variant:`knowledge`,includeCrawlerFirst:!0,onClose:()=>s(null),onResolved:()=>s(null)}),o===`add`&&(0,U.jsx)(M,{onClose:()=>s(null)}),o===`retail-workflows`&&(0,U.jsx)(Bi,{onClose:()=>s(null)}),o===`ask-agent`&&(0,U.jsx)(j,{onClose:()=>s(null)}),o===`connect-email`&&(0,U.jsx)(ue,{onClose:()=>s(null)}),o===`invite-team`&&(0,U.jsx)(fe,{onClose:()=>s(null)}),c&&(0,Ke.createPortal)((0,U.jsx)(Do,{onDismiss:b}),document.body)]})}var ls=Oa;function us(){return(0,U.jsxs)(ka,{children:[(0,U.jsx)(P,{style:{margin:0,color:J.eyebrowFg},children:`Launchpad`}),(0,U.jsx)(re,{tag:`h1`,style:{margin:0,fontSize:`26px`,lineHeight:`32px`,color:J.defaultFg},children:`Unlock the full potential of Zendesk`})]})}function ds(){return(0,U.jsxs)(Aa,{children:[(0,U.jsxs)(ja,{children:[(0,U.jsx)(se,{style:{margin:0,color:J.defaultFg},children:`Get help from admin copilot`}),(0,U.jsx)(Ma,{"aria-hidden":`true`})]}),(0,U.jsx)(Na,{children:Bo.map(e=>(0,U.jsx)(Ia,{children:e},e))})]})}var fs=p,Q={defaultFg:`#2f3941`,descFg:`#68737d`,eyebrowFg:`#646864`,cardBorder:`#dcdcda`,linkFg:`#406cc4`,emphasis:`#2f3130`,placeholderFg:`#eae9e8`,visualBorder:`#d8dcde`,green100:`#f0f3e3`},ps=1800,ms=110,hs=`cubic-bezier(0.16, 1, 0.3, 1)`,gs=392,_s=i`
  from {
    opacity: 0;
    transform: translateY(16px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,vs=e.section`
  animation: ${_s} 0.55s ${hs} both;
  animation-delay: ${({$index:e=0})=>e*ms}ms;
  will-change: transform, opacity;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,ys=e.div`
  display: flex;
  flex-direction: column;
  gap: 48px;
`,bs=e.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`,xs=e.div`
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 32px 40px;
  border: 1px solid ${Q.cardBorder};
  border-radius: 16px;
  background: ${fs.white};

  @media (max-width: 640px) {
    flex-direction: column;
    align-items: flex-start;
    padding: 24px;
  }
`,Ss=e.div`
  flex-shrink: 0;
  width: 130px;
  height: 111px;

  svg {
    display: block;
    width: 100%;
    height: 100%;
  }
`,Cs=e.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`,ws=e.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  width: 100%;

  @media (max-width: 640px) {
    flex-direction: column;
    gap: 8px;
  }
`,Ts=e.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`,Es=e.div`
  display: flex;
  border-bottom: 1px solid ${Q.cardBorder};
`,Ds=e.button`
  position: relative;
  padding: 10px 28px 9px;
  border: none;
  background: transparent;
  font-family: inherit;
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${({$active:e})=>e?Q.linkFg:Q.emphasis};
  cursor: pointer;
  border-bottom: 3px solid ${({$active:e})=>e?Q.linkFg:`transparent`};
  margin-bottom: -1px;
  transition: color 0.15s ease, border-color 0.15s ease;

  &:hover {
    color: ${Q.defaultFg};
  }
`,Os=e.div`
  display: flex;
  align-items: stretch;
  gap: 0;
  width: 100%;
  background: ${fs.white};
  border-radius: 16px;
  overflow: hidden;

  @media (max-width: 1024px) {
    flex-direction: column;
  }
`,ks=e.div`
  flex: 1 1 0;
  min-width: 0;
  display: flex;
  flex-direction: column;
  border: 1px solid ${Q.cardBorder};
  border-right: none;
  border-radius: 16px 0 0 16px;
  background: ${fs.white};
  overflow: hidden;

  @media (max-width: 1024px) {
    border-radius: 16px 16px 0 0;
    border-right: 1px solid ${Q.cardBorder};
    border-bottom: none;
  }
`,As=e.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 20px;
  border-bottom: 1px solid ${Q.cardBorder};

  &:last-child {
    border-bottom: none;
  }
`,js=e.div`
  display: flex;
  flex: 1 1 0;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
  max-width: 690px;
`,Ms=e(P)`
  && {
    margin: 0;
    color: ${Q.placeholderFg};
    font-size: 12px;
    line-height: 16px;
    letter-spacing: -0.0004px;
  }
`,Ns=e.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  min-width: 40px;
  min-height: 40px;
  padding: 0;
  border: none;
  border-radius: 99px;
  background: transparent;
  color: ${fs.grey[600]};
  cursor: pointer;
  flex-shrink: 0;
  transition: background-color 0.15s ease;

  svg {
    width: 16px;
    height: 16px;
  }

  &:hover {
    background: rgba(10, 13, 14, 0.06);
  }
`,Ps=e.div`
  flex: 0 0 ${gs}px;
  width: ${gs}px;
  min-width: ${gs}px;
  align-self: stretch;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 32px 24px;
  box-sizing: border-box;
  background: ${Q.green100};
  border: 1px solid ${Q.visualBorder};
  border-left: none;
  border-radius: 0 16px 16px 0;
  overflow: hidden;

  img {
    display: block;
    max-height: 100%;
    max-width: 200px;
    width: auto;
    height: auto;
    object-fit: contain;
    pointer-events: none;
  }

  @media (max-width: 1024px) {
    flex: none;
    width: 100%;
    min-width: 0;
    border-radius: 0 0 16px 16px;
    border-left: 1px solid ${Q.visualBorder};
    border-top: none;
    min-height: 280px;
  }

  @media (max-width: 640px) {
    display: none;
  }
`,Fs=[`{More stuff}`,`Trial essentials`];Fs[0];var Is=Fs[1],Ls=[{id:`copilot`,title:`Keep talking to admin copilot`,subtitle:`The more content you add, the more your AI agent can answer.`},{id:`workflows`,title:`Personalize workflows`,subtitle:`The more content you add, the more your AI agent can answer.`},{id:`channels`,title:`Explore channels`,subtitle:`The more content you add, the more your AI agent can answer.`},{id:`help-center`,title:`Customize your help center`,subtitle:`The more content you add, the more your AI agent can answer.`},{id:`ai-tools`,title:`More AI tools`,subtitle:`The more content you add, the more your AI agent can answer.`}];function Rs(){let[e,t]=(0,I.useState)(Fs[0]);return(0,U.jsxs)(ls,{"aria-label":`Launchpad`,children:[(0,U.jsx)(vs,{$index:0,children:(0,U.jsx)(us,{})}),(0,U.jsxs)(ys,{children:[(0,U.jsx)(vs,{$index:1,children:(0,U.jsx)(ds,{})}),(0,U.jsx)(vs,{$index:2,children:(0,U.jsxs)(bs,{children:[(0,U.jsx)(se,{tag:`h2`,style:{margin:0,color:Q.defaultFg},children:`Team performance`}),(0,U.jsxs)(xs,{children:[(0,U.jsx)(Ss,{children:(0,U.jsx)(ne,{"aria-hidden":`true`})}),(0,U.jsxs)(Cs,{children:[(0,U.jsx)(D,{isBold:!0,style:{margin:0,color:Q.emphasis,fontSize:`18px`,lineHeight:`24px`},children:`When you start solving tickets, you’ll see performance metrics here`}),(0,U.jsx)(D,{style:{margin:0,color:Q.descFg},children:`Track first-reply time, resolution speed, and one-touch rates to identify bottlenecks and improve team performance.`})]})]})]})}),(0,U.jsx)(vs,{$index:3,children:(0,U.jsxs)(bs,{children:[(0,U.jsx)(ws,{children:(0,U.jsxs)(Ts,{children:[(0,U.jsx)(se,{tag:`h2`,style:{margin:0,color:Q.defaultFg},children:`Keep exploring`}),(0,U.jsx)(P,{style:{margin:0,color:Q.descFg},children:`Get the most out of your x-day trial`})]})}),(0,U.jsx)(Es,{role:`tablist`,children:Fs.map(n=>(0,U.jsx)(Ds,{type:`button`,role:`tab`,"aria-selected":e===n,$active:e===n,onClick:()=>t(n),children:n},n))}),e===Is?(0,U.jsx)(cs,{}):(0,U.jsxs)(Os,{children:[(0,U.jsx)(ks,{children:Ls.map(e=>(0,U.jsxs)(As,{children:[(0,U.jsxs)(js,{children:[(0,U.jsx)(D,{style:{margin:0,color:Q.defaultFg},children:e.title}),(0,U.jsx)(Ms,{children:e.subtitle})]}),(0,U.jsx)(Ns,{type:`button`,"aria-label":`Expand ${e.title}`,children:(0,U.jsx)(k,{"aria-hidden":`true`})})]},e.id))}),(0,U.jsx)(Ps,{"aria-hidden":`true`,children:(0,U.jsx)(`img`,{src:Ee,alt:``})})]})]})})]})]})}function zs(){let[e,t]=(0,I.useState)(!1);return(0,I.useEffect)(()=>{let e=window.setTimeout(()=>t(!0),ps);return()=>window.clearTimeout(e)},[]),e?(0,U.jsx)(Rs,{}):(0,U.jsx)(ie,{})}var Bs=p,$={titleFg:`#2f3941`,descFg:`#5c6970`,labelFg:`#2f3941`,linkFg:`#1f73b7`,emphasis:`#2f3130`,inputBorder:`#d8dcde`,inputFocusBorder:`#1f73b7`,placeholderFg:`#68737d`,footerBorder:`#e8eaec`,logoFg:`#03363d`,successFg:`#037f52`,spinnerTrack:`rgba(41, 50, 57, 0.16)`,heroGradient:`linear-gradient(138deg, #f5f5f2 2.6%, #afd0ee 56.8%, #4081bc 141.7%)`},Vs=i`
  from { opacity: 0; }
  to { opacity: 1; }
`,Hs=i`
  from {
    opacity: 0;
    transform: translateY(14px) scale(0.96);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
`,Us=e.div`
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  padding: 40px;
  background: rgba(23, 26, 28, 0.45);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  overflow-y: auto;
  animation: ${Vs} 0.24s ease-out both;

  @media (max-width: 768px) {
    padding: 24px;
  }

  @media (max-width: 480px) {
    padding: 16px;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Ws=e.div`
  display: flex;
  width: 100%;
  max-width: 880px;
  min-height: 560px;
  flex-shrink: 0;
  box-sizing: border-box;
  background: ${Bs.white};
  border-radius: 16px;
  box-shadow: 0 20px 28px rgba(10, 13, 14, 0.16);
  overflow: hidden;
  animation: ${Hs} 0.26s cubic-bezier(0.16, 1, 0.3, 1) both;

  @media (max-width: 860px) {
    flex-direction: column;
    min-height: 0;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Gs=e.div`
  display: flex;
  flex-direction: column;
  flex: 1 1 48%;
  min-width: 0;

  @media (max-width: 860px) {
    flex: 1 1 auto;
  }
`,Ks=e.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  justify-content: center;
  gap: 24px;
  padding: 48px 40px 32px;
  overflow-y: auto;

  @media (max-width: 480px) {
    gap: 16px;
    padding: 24px 20px 16px;
  }
`,qs=e.div`
  display: flex;
  flex-direction: column;
  gap: 8px;

  @media (max-width: 860px) {
    gap: 10px;
  }
`,Js=e.h1`
  margin: 0;
  font-size: 22px;
  line-height: 28px;
  font-weight: 600;
  letter-spacing: 0.352px;
  color: ${$.titleFg};
`,Ys=e.p`
  margin: 0;
  max-width: 340px;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${$.descFg};
`,Xs=e.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 8px;
`,Zs=e.label`
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${$.labelFg};
`,Qs=e.input`
  width: 100%;
  box-sizing: border-box;
  height: 40px;
  padding: 10px 12px;
  border: 1px solid ${$.inputBorder};
  border-radius: 4px;
  background: ${Bs.white};
  color: ${$.titleFg};
  font-family: inherit;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  outline: none;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;

  &::placeholder {
    color: ${$.placeholderFg};
  }

  &:hover {
    border-color: #c2c8cc;
  }

  &:focus {
    border-color: ${$.inputFocusBorder};
    box-shadow: 0 0 0 3px rgba(31, 115, 183, 0.2);
  }

  &:disabled {
    color: ${$.placeholderFg};
    cursor: default;
  }
`,$s=e.button`
  align-self: flex-start;
  margin-top: 4px;
  padding: 0;
  border: none;
  background: transparent;
  color: ${$.linkFg};
  font-family: inherit;
  font-size: 12px;
  line-height: 16px;
  font-weight: 600;
  letter-spacing: -0.0004px;
  cursor: pointer;

  &:hover {
    text-decoration: underline;
  }

  &:disabled {
    cursor: default;
    opacity: 0.55;
    text-decoration: none;
  }
`,ec=e.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  padding: 16px 20px;
  border-top: 1px solid ${$.footerBorder};
`,tc=e.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 40px;
  padding: 0 16px;
  border: none;
  border-radius: 99px;
  background: transparent;
  color: ${$.linkFg};
  font-family: inherit;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  cursor: pointer;
  transition: background-color 0.15s ease;

  &:hover {
    background: rgba(31, 115, 183, 0.08);
  }

  &:disabled {
    cursor: default;
    opacity: 0.55;
    background: transparent;
  }
`,nc=e.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 64px;
  height: 40px;
  padding: 0 20px;
  border: none;
  border-radius: 99px;
  background: ${$.emphasis};
  color: ${Bs.white};
  font-family: inherit;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  cursor: ${({$loading:e})=>e?`progress`:`pointer`};
  transition: background-color 0.15s ease;

  &:hover {
    background: ${({$loading:e})=>e?$.emphasis:`#1f2120`};
  }

  &:disabled {
    cursor: progress;
  }
`,rc=i`
  0%, 80%, 100% { opacity: 0.28; transform: translateY(0); }
  40% { opacity: 1; transform: translateY(-2px); }
`,ic=e.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  width: 24px;
  height: 24px;
`,ac=e.span`
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: ${Bs.white};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    opacity: 0.85;
  }

  animation: ${rc} 1s ease-in-out infinite;

  &:nth-child(1) { animation-delay: 0ms; }
  &:nth-child(2) { animation-delay: 160ms; }
  &:nth-child(3) { animation-delay: 320ms; }
`,oc=e(ec)`
  gap: 12px;
`,sc=e.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 1 1 52%;
  min-width: 0;
  padding: 30px;
  background: ${$.heroGradient};

  @media (max-width: 860px) {
    display: none;
  }
`,cc=e.div`
  width: 100%;
  max-width: 370px;
  aspect-ratio: 370 / 494;
  border-radius: 24px;
  overflow: hidden;
  box-shadow: 0 8px 24px rgba(10, 13, 14, 0.16);

  @media (max-width: 860px) {
    max-width: 320px;
    aspect-ratio: 16 / 10;
  }
`,lc=e(cc)`
  display: none;

  @media (max-width: 860px) {
    display: block;
    max-width: none;
    width: 100%;
    max-height: 140px;
    aspect-ratio: 2 / 1;
    border-radius: 12px;
  }
`,uc=e.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
`,dc=e.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
  width: 100%;
  max-width: 600px;
  box-sizing: border-box;
  padding: 32px 40px 40px;
  background: ${Bs.white};
  border-radius: 8px;
  box-shadow: 0 20px 28px rgba(10, 13, 14, 0.16);
  animation: ${Hs} 0.26s cubic-bezier(0.16, 1, 0.3, 1) both;

  @media (max-width: 480px) {
    padding: 24px;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,fc=e.h1`
  margin: 0;
  font-size: 22px;
  line-height: 28px;
  font-weight: 600;
  letter-spacing: 0.352px;
  color: ${Bs.black};
`,pc=e.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 21px;
`,mc=i`
  from {
    opacity: 0;
    transform: translateY(6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,hc=e.li`
  display: flex;
  align-items: center;
  gap: 12px;
  animation: ${mc} 0.32s cubic-bezier(0.16, 1, 0.3, 1) both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,gc=e.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 18px;
  height: 16px;
`,_c=i`
  to { transform: rotate(360deg); }
`,vc=e.span`
  box-sizing: border-box;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  border: 2px solid ${$.spinnerTrack};
  border-top-color: ${$.successFg};
  animation: ${_c} 0.7s linear infinite;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,yc=e.span`
  display: inline-flex;
  color: ${$.successFg};

  svg {
    width: 16px;
    height: 16px;
  }
`,bc=e.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${$.titleFg};

  strong {
    font-weight: 700;
  }
`,xc=e.ul`
  list-style: none;
  margin: 4px 0 0;
  padding: 8px 0 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
`,Sc=e.li`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  font-style: italic;
  color: ${$.descFg};
  animation: ${mc} 0.32s cubic-bezier(0.16, 1, 0.3, 1) both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Cc=3e4,wc=[`Commerce agent`,`“Where is my order” agent`,`Returns, refunds, and exchanges`];function Tc({onComplete:e}){let t=[`Setting up support channels for your customers`,`Creating views and ticket fields related to your business`,(0,U.jsxs)(U.Fragment,{children:[`Creating starter `,(0,U.jsx)(`strong`,{children:`retail`}),` workflows to automate 35% of your contacts`]})],[n,r]=(0,I.useState)(()=>t.map(()=>`hidden`)),[i,a]=(0,I.useState)(0),o=(0,I.useRef)(e);return(0,I.useEffect)(()=>{o.current=e}),(0,I.useEffect)(()=>{let e=typeof window<`u`&&window.matchMedia&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,n=e?800:Or(Cc),i=e?120:Or(5e3),s=e?20:Or(400),c=e?640:Or(26e3),l=s+3*i,u=i;r(t.map(()=>`hidden`)),a(0);let d=[];return t.forEach((e,n)=>{let a=s+n*i,o=n===t.length-1?c:a+i;d.push(setTimeout(()=>{r(e=>{let t=[...e];return t[n]=`loading`,t})},a)),d.push(setTimeout(()=>{r(e=>{let t=[...e];return t[n]=`done`,t})},o))}),wc.forEach((e,t)=>{d.push(setTimeout(()=>{a(e=>Math.max(e,t+1))},l+t*u))}),d.push(setTimeout(()=>{o.current?.()},n)),()=>d.forEach(clearTimeout)},[]),(0,U.jsxs)(dc,{role:`dialog`,"aria-labelledby":`retail-loading-title`,"aria-busy":`true`,children:[(0,U.jsx)(fc,{id:`retail-loading-title`,children:`Setting up your Zendesk trial`}),(0,U.jsx)(pc,{children:t.map((e,t)=>n[t]===`hidden`?null:(0,U.jsxs)(hc,{style:{alignItems:`flex-start`,flexWrap:`wrap`},children:[(0,U.jsx)(gc,{"aria-hidden":`true`,children:n[t]===`done`?(0,U.jsx)(yc,{children:(0,U.jsx)(_e,{})}):(0,U.jsx)(vc,{})}),(0,U.jsxs)(`div`,{children:[(0,U.jsx)(bc,{children:e}),t===2&&i>0&&(0,U.jsx)(xc,{children:wc.slice(0,i).map(e=>(0,U.jsx)(Sc,{children:e},e))})]})]},t))})]})}var Ec=5e3;function Dc(){return(0,U.jsxs)(ic,{"aria-hidden":`true`,children:[(0,U.jsx)(ac,{}),(0,U.jsx)(ac,{}),(0,U.jsx)(ac,{})]})}function Oc({onComplete:e,onSkip:t}){let[n,r]=(0,I.useState)(`https://www.forgeathletics.com`),[i,a]=(0,I.useState)(`welcome`),[o,s]=(0,I.useState)(!1);(0,I.useEffect)(()=>{if(!o)return;let e=typeof window<`u`&&window.matchMedia&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches?400:Or(Ec),t=setTimeout(()=>{s(!1),a(`retail`)},e);return()=>clearTimeout(t)},[o]);let c=()=>{n.trim()&&!o&&s(!0)};if(i===`loading`)return(0,Ke.createPortal)((0,U.jsx)(Us,{children:(0,U.jsx)(Tc,{onComplete:e})}),document.body);let l=i===`retail`;return(0,Ke.createPortal)((0,U.jsx)(Us,{children:(0,U.jsxs)(Ws,{role:`dialog`,"aria-labelledby":l?`trial-retail-title`:`trial-welcome-title`,"aria-busy":o,children:[(0,U.jsxs)(Gs,{children:[(0,U.jsx)(Ks,{children:l?(0,U.jsxs)(qs,{children:[(0,U.jsx)(Js,{id:`trial-retail-title`,children:`Based on your website, your business is in B2C Retail. Does this look right?`}),(0,U.jsx)(lc,{children:(0,U.jsx)(uc,{src:ve,alt:`Two people smiling while looking at a phone together`})}),(0,U.jsx)(Ys,{children:`We’ll set you up with best-practice workflows for businesses in your industry.`})]}):(0,U.jsxs)(U.Fragment,{children:[(0,U.jsxs)(qs,{children:[(0,U.jsx)(Js,{id:`trial-welcome-title`,children:`Let’s get your Zendesk ready`}),(0,U.jsx)(lc,{children:(0,U.jsx)(uc,{src:ve,alt:`Two people smiling while looking at a phone together`})}),(0,U.jsx)(Ys,{children:`Just add your website and we’ll customize your trial with tickets and info that match what you do.`})]}),(0,U.jsxs)(Xs,{children:[(0,U.jsx)(Zs,{htmlFor:`trial-welcome-url`,children:`Website URL`}),(0,U.jsx)(Qs,{id:`trial-welcome-url`,type:`url`,placeholder:`https://www.forgeathletics.com`,value:n,onChange:e=>r(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),c())},disabled:o,autoFocus:!0}),(0,U.jsx)($s,{type:`button`,disabled:o,children:`Add content manually`})]})]})}),l?(0,U.jsxs)(oc,{children:[(0,U.jsx)(tc,{type:`button`,onClick:t,children:`No, skip retail setup`}),(0,U.jsx)(nc,{type:`button`,onClick:()=>a(`loading`),children:`Yes, that’s correct`})]}):(0,U.jsxs)(ec,{children:[(0,U.jsx)(tc,{type:`button`,onClick:t,disabled:o,children:`Skip`}),(0,U.jsx)(nc,{type:`button`,onClick:c,$loading:o,disabled:o,"aria-label":o?`Looking up your website`:`Next`,children:o?(0,U.jsx)(Dc,{}):`Next`})]})]}),(0,U.jsx)(sc,{children:(0,U.jsx)(cc,{children:(0,U.jsx)(uc,{src:ve,alt:`Two people smiling while looking at a phone together`})})})]})}),document.body)}var kc={...m,borderRadii:{...m.borderRadii,sm:`4px`,md:`8px`,lg:`16px`}};function Ac(){return typeof window<`u`&&typeof window.matchMedia==`function`&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches}var jc=a`
  #root {
    margin: 0;
    padding: 0;
    width: 100%;
    height: 100vh;
  }
`,Mc=e.div`
  display: flex;
  flex-direction: column;
  height: 100vh;
  width: 100vw;
  overflow: hidden;
  background-color: #ffffff;
  position: relative;
  isolation: isolate;
`,Nc=e.div`
  display: flex;
  flex: 1;
  min-height: 0;
  width: 100%;
  z-index: 1;

  @media (max-width: 768px) {
    flex-direction: column;
  }
`,Pc=e.div`
  display: flex;
`,Fc=e.main`
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 0;
  margin-top: 4px;
  isolation: isolate;
  background: #ffffff;
  box-shadow: 0 0 4px rgba(10, 13, 14, 0.16);
  border-radius: 8px 0 0 0;
  flex: 1;
  align-self: stretch;
  min-height: 0;
  min-width: 0;
  overflow-x: hidden;
  overflow-y: auto;

  @media (max-width: 768px) {
    margin-top: 0;
    border-radius: 0;
  }
`;function Ic({initialScreen:e=`welcome`}){let[t,n]=(0,I.useState)(0),[r,i]=(0,I.useState)(`admin-center`),[a,o]=(0,I.useState)(!1),[s,c]=ye(e),[l,u]=(0,I.useState)(0),[d,f]=(0,I.useState)(!1),[p,m]=(0,I.useState)(0),[g,v]=(0,I.useState)(null),[y,b]=(0,I.useState)(!0),[x,S]=(0,I.useState)(!1),C=(0,I.useRef)(null),T=(0,I.useRef)(null),E=e=>{i(e),n(0),o(!1)},D=()=>{f(!1),c(`launchpad`),u(e=>e+1)},O=()=>{c(`launchpad`),f(!0)},k=()=>{f(!1)},A=()=>{m(e=>e+1),b(!1),S(!0)};(0,I.useLayoutEffect)(()=>{if(!x)return;S(!1);let e=C.current,t=T.current;if(!e||!t||Ac()){f(!1),b(!0);return}let n=e.getBoundingClientRect(),r=t.getBoundingClientRect();v({source:n,target:r}),f(!1)},[x]);let j=(0,I.useCallback)(()=>{v(null),b(!0)},[]);return(0,U.jsxs)(h,{theme:kc,children:[(0,U.jsx)(jc,{}),(0,U.jsxs)(Mc,{children:[(0,U.jsx)(w,{currentProduct:r,onProductChange:E}),(0,U.jsxs)(Nc,{children:[(0,U.jsxs)(Pc,{children:[(0,U.jsx)(te,{currentProduct:r,activeNavItem:t,setActiveNavItem:n,isSubnavExpanded:a,setIsSubnavExpanded:o}),r===`knowledge`&&a&&(0,U.jsx)(ae,{}),r===`ai-agents`&&a&&(0,U.jsx)(N,{})]}),(0,U.jsx)(Fc,{children:(()=>{switch(s){case`welcome`:return(0,U.jsx)(Oc,{onComplete:O,onSkip:D},l);case`post-trial`:return(0,U.jsx)(zs,{},l);default:return(0,U.jsx)(os,{dropInKey:p,topSectionReady:y,firstSlotRef:T,welcomeActive:d},l)}})()})]}),d&&(0,U.jsx)(_,{onClose:k,onComplete:A,cardRef:C,doneCard:as,doneWidth:732}),g&&(0,U.jsx)(ce,{source:g.source,target:g.target,onDone:j,children:(0,U.jsx)(as,{})})]})]})}export{Dr as n,Ic as t};